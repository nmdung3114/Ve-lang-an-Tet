// Mức máy và phòng văng. Nạp trước mọi tệp khác vì cỡ ảnh vân được chọn ngay lúc dựng làng.
// NHE: 0 bình thường; 1 giảm nét màn và bóng; 2 thêm ảnh vân nhỏ, bỏ khử răng cưa. Lên một nấc mỗi lần phiên trước bị văng, xuống dần khi chơi yên.
// Đang chơi thì cứ vài giây ghi lại chương và chỗ đứng; rời trang bình thường thì xoá. Mở lên mà còn thấy bản ghi tức là đã bị văng: vào lại đúng chỗ.
const KD = 'lang-gao-dang-choi', KN = 'lang-gao-nhe', MOI = 30 * 60e3
const Q = new URLSearchParams(location.search), doc = k => { try { return localStorage.getItem(k) } catch (e) { return null } }, ghi = (k, v) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v) } catch (e) {} }
let nhe = Math.max(0, Math.min(2, +doc(KN) || 0)), cu = null, lan = 0
const thu = Q.has('co') && !Q.has('vaolai') // chạy thử: không tính văng, không vào lại
try { cu = JSON.parse(doc(KD) || 'null') } catch (e) {}
if (thu || cu && !(Date.now() - cu.t < MOI)) cu = null
if (cu) {
  lan = (cu.lan || 0) + 1
  // máy tự dọn trang đang nằm nền thì không phải tại game nặng
  if (!cu.an) { nhe = Math.min(2, nhe + 1); ghi(KN, nhe) }
  if (lan > 2) cu = null // vào lại hai lần vẫn văng: về màn đầu
}
if (!thu) ghi(KD, null)
if (Q.has('nhe')) nhe = +Q.get('nhe') || 0
const ram = navigator.deviceMemory || 0
if (!Q.has('nhe') && !thu && ram && ram <= 3) nhe = Math.max(nhe, 1)
export const NHE = nhe
export const TRAN_NET = [2, 1.5, 1.2][nhe]  // trần điểm ảnh mỗi chấm
export const vaoLai = cu                     // {doan, s, d, y, dem} hoặc null
let dang = null, xoa = false
const luu = () => { if (dang) ghi(KD, JSON.stringify(dang)) }
// gọi vài giây một lần lúc đang chơi; o = null khi đã về màn đầu
export const ghiCho = o => {
  if (thu || xoa) return
  if (!o) { if (dang) { dang = null; ghi(KD, null) } return }
  const t0 = dang ? dang.t0 : Date.now(); dang = { ...o, t: Date.now(), t0, an: document.hidden ? 1 : 0, lan: Date.now() - t0 > 60e3 ? 0 : lan }; luu()
  if (nhe && Date.now() - t0 > 12 * 60e3 && +doc(KN) === nhe) ghi(KN, nhe - 1)
}
// mất ngữ cảnh vẽ: giữ bản ghi để tải lại xong vào đúng chỗ, và tính như một lần văng
export const giuCho = () => { if (dang) { dang.an = 0; dang.t = Date.now(); luu() } xoa = true }
addEventListener('pagehide', () => { if (!xoa && !thu) { ghi(KD, null); dang && (dang.t0 = Date.now()) } })
document.addEventListener('visibilitychange', () => { if (dang && !xoa) { dang.an = document.hidden ? 1 : 0; dang.t = Date.now(); luu() } })
// gọi mỗi khung: lay() trả chỗ đang chơi, null khi không chơi
let hen = 0
export const nhipGhi = (t, lay) => { if (thu || t < hen) return; hen = t + 3000; const o = lay(); if (o) ghiCho(o) }
// trang nằm nền: thu khung vẽ lại cho nhẹ (nét gấp đôi có khử răng cưa nặng hơn 50 MB), quay lại thì mở ra như cũ
export const thuKhiAn = (ren, moLai) => document.addEventListener('visibilitychange', () => { if (document.hidden) ren.setPixelRatio(.1); else moLai() })
