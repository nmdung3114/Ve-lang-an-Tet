// Kho ảnh chụp trong máy: IndexedDB, ba ngăn (muc: thông tin, nho: ảnh nhỏ, to: ảnh lớn) để mở danh sách không phải nạp ảnh lớn.
// Trình duyệt chặn lưu (ẩn danh, hết chỗ) thì giữ bản nén trong bộ nhớ cho hết lượt chơi. Ảnh không rời khỏi máy.
const TEN = 'lang-gao-anh', NGAN = ['muc', 'nho', 'to']
export const TRAN = 60
let db = null, mo = null, chan = false, ds = []
const RAM = new Map() // id -> {nho, to}: chỉ ảnh chưa ghi được xuống máy

const moDB = () => new Promise((xong, loi) => {
  const hen = window.setTimeout(() => loi(new Error('IndexedDB không trả lời')), 4000)
  const r = indexedDB.open(TEN, 1)
  r.onupgradeneeded = () => { for (const n of NGAN) if (!r.result.objectStoreNames.contains(n)) r.result.createObjectStore(n) }
  r.onsuccess = () => { window.clearTimeout(hen); const d = r.result; d.onclose = d.onversionchange = () => { try { d.close() } catch (e) {} if (db === d) db = null }; xong(d) }
  r.onerror = r.onblocked = () => { window.clearTimeout(hen); loi(r.error || new Error('IndexedDB bị chặn')) }
})
// một giao dịch; mất nối (iPhone hay ngắt khi trang nằm nền) thì nối lại một lần
const lam = async (kieu, f, lai = true) => {
  try {
    if (!db) db = await moDB()
    return await new Promise((xong, loi) => { const t = db.transaction(NGAN, kieu); let r; t.oncomplete = () => xong(r && r.result); t.onerror = t.onabort = () => loi(t.error || new Error('Giao dịch hỏng')); r = f(t) })
  } catch (e) { db = null; if (lai && !(e && e.name === 'QuotaExceededError')) return lam(kieu, f, false); throw e }
}
const sangBo = b => new Response(b).arrayBuffer()

// mở kho, đọc danh sách; gọi nhiều lần vẫn chỉ mở một lần
export const sanKho = () => mo ||= (async () => {
  try { const l = await lam('readonly', t => t.objectStore('muc').getAll()); ds = [...ds, ...l.filter(m => m && m.id && !ds.some(x => x.id === m.id))].sort((a, b) => b.luc - a.luc) } catch (e) { chan = true }
})()
export const biChan = () => chan
export const danhSach = () => ds
// cất một ảnh; trả về mục đã cất, muc.tam = true là chỉ còn trong lượt chơi này
export const cat = async (m, to, nho) => {
  await sanKho()
  const muc = { ...m, id: m.luc.toString(36) + Math.random().toString(36).slice(2, 6), nang: to.size }
  if (!chan) try {
    const [a, b] = await Promise.all([sangBo(to), sangBo(nho)])
    await lam('readwrite', t => { t.objectStore('nho').put(b, muc.id); t.objectStore('to').put(a, muc.id); t.objectStore('muc').put(muc, muc.id) })
  } catch (e) { muc.tam = true }
  if (chan || muc.tam) { muc.tam = true; RAM.set(muc.id, { to, nho }) }
  ds = [muc, ...ds]; return muc
}
// ngan: 'nho' hoặc 'to'; không còn thì trả null
export const lay = async (id, ngan) => {
  const r = RAM.get(id); if (r) return r[ngan]
  try { const b = await lam('readonly', t => t.objectStore(ngan).get(id)); return b ? new Blob([b], { type: 'image/jpeg' }) : null } catch (e) { return null }
}
export const xoa = async id => {
  ds = ds.filter(m => m.id !== id); if (RAM.delete(id)) return
  try { await lam('readwrite', t => { for (const n of NGAN) t.objectStore(n).delete(id) }) } catch (e) { /* lần sau mở lại vẫn thấy thì xoá lại */ }
}
