// Chỉ dùng khi chạy thử (?co): đưa các hàm âm thanh, pháo hoa ra window.AMT để đo
import * as T from 'three'
import { BO, taoTong, layKenh, themMau, buocChan, layLoa } from './tieng_chung.js'
import { taoBan, DANHSACH } from './nhac.js'
import { taoAm, khucO, ngheThu } from './am.js'
import * as GIONG from './giong_noi.js'
import { taoDoc } from './giong_gia.js'
import * as PHAO from './phao_hoa.js'
import * as BANG from './bang_am.js'
import { CH, datCH } from './cau_hinh_am.js'

// Dựng một đoạn tiếng ra bộ đệm rồi trả về mẫu 24 kHz gộp hai kênh và đỉnh thật của từng kênh
// sr khác 48000 thì trả thêm lr: hai kênh xen nhau đúng tần số đó, để xuất tệp nghe thử
const ghi = async (giay, lam, tong = true, sr = 48000) => {
  const ac = new OfflineAudioContext(2, giay * sr, sr), ra = ac.createGain()
  ra.gain.value = .9
  const cuoi = tong ? taoTong(ac, ra) : ra
  cuoi.connect(ac.destination)
  const K = BO(ac)
  await lam({ ac, ra, K, kenh: layKenh(ac, ra) })
  const b = await ac.startRendering(), a = b.getChannelData(0), c = b.getChannelData(1), z = new Float32Array(a.length >> 1)
  let dinh = 0
  for (let i = 0; i < a.length; i++) dinh = Math.max(dinh, Math.abs(a[i]), Math.abs(c[i]))
  if (sr !== 48000) { const lr = new Float32Array(a.length * 2); for (let i = 0; i < a.length; i++) { lr[i * 2] = a[i]; lr[i * 2 + 1] = c[i] } return { lr, dinh } }
  for (let i = 0; i < z.length; i++) z[i] = (a[i * 2] + c[i * 2] + a[i * 2 + 1] + c[i * 2 + 1]) / 4
  return { z, dinh }
}
// Dựng một bản nhạc: xếp nốt dần từng nửa giây như lúc chơi thật; trả thêm hệ số thời gian máy cần cho một giây nhạc
const ghiNhac = async (ma, giay, tong = true, sr) => {
  let t0 = 0, dai = 0
  const r = await ghi(giay, async ({ ac, kenh, K }) => {
    const b = taoBan(ac, kenh.nhac, ma, K, .1)
    dai = b.dai; if (b.san) b.san()
    b.buoc(0)
    for (let t = .5; t < giay - .2; t += .5) ac.suspend(t).then(() => { b.buoc(t); ac.resume() })
    t0 = performance.now()
  }, tong, sr)
  return { ...r, dai, tai: (performance.now() - t0) / 1000 / giay }
}
// Dựng tiếng một đoạn màn pháo hoa (giây q0 tới q1) nghe từ cửa đền, kèm nhạc giao thừa nếu có tên bản
// ds: tự xếp [giây, cách xa, kiểu, cao] thay cho màn giao thừa
const ghiMan = async (q0, q1, ban, sr, ds) => {
  let so = 0
  const cu = PHAO.PHAO.v, r = await ghi(q1 - q0, async ({ ac, ra, K, kenh }) => {
    const cam = new T.PerspectiveCamera(60, 2, .1, 500), gio = { value: 0 }, sc = new T.Scene()
    cam.position.set(0, 1.6, 0); cam.lookAt(-60, 40, 0); cam.updateMatrixWorld()
    for (const t of ['pphong', 'prit1', 'prit2', 'prit3', 'pno1', 'pno2', 'pno3', 'pxa', 'plach', 'psoi']) K.lay(t)
    const l = { ac, ra }, PH = PHAO.taoPhaoHoa({ T, sc, cam, DT: true, gio, loa: () => l }), M = PHAO.taoManGiaoThua({ PH, dl: (x, z) => new T.Vector3(x, 0, z), rai: () => 0 })
    const b = ban && taoBan(ac, kenh.nhac, ban, K, .1), no = K.no
    if (b && b.san) b.san()
    K.no = (...a) => { if (a[0][0] === 'p') so++; return no(...a) }
    for (let t = .05; t < q1 - q0 - .1; t += .05) ac.suspend(t).then(() => { gio.value = t; if (ds) { while (ds.length && ds[0][0] <= t) { const [, x, kieu, h] = ds.shift(); PH.ban(new T.Vector3(-x, 0, x * .15), { kieu, cao: h, co: 1.1, dich: [0, 0] }) } } else M.buoc(q0 + t); PH.buoc(.05); if (b) b.buoc(t); ac.resume() })
  }, true, sr)
  PHAO.PHAO.v = cu
  return { ...r, so }
}
// Một câu bằng tiếng giả, đúng mức như lúc chơi
const ghiCau = (chu, o, nhac, sr, giay = 6) => ghi(giay, async ({ ac, kenh, K }) => {
  const d = taoDoc(chu, o, 7); while (!d.lam(50)) { /* tính hết */ }
  const b = ac.createBuffer(1, d.z.length, 24000), s = ac.createBufferSource(), v = ac.createGain()
  b.copyToChannel(d.z, 0); s.buffer = b; v.gain.value = .62; s.connect(v).connect(kenh.noi); s.start(.3)
  if (nhac) { const g = ac.createGain(); g.gain.value = .45; g.connect(kenh.nhac); const n = taoBan(ac, g, nhac, K, .1); if (n.san) n.san(); for (let t = .5; t < 5.8; t += .5) ac.suspend(t).then(() => { n.buoc(t); ac.resume() }); n.buoc(0) }
}, true, sr)
// mẫu thành chuỗi base64 16 bit để đưa ra ngoài
const chuoi = z => { const b = new Uint8Array(z.length * 2), v = new DataView(b.buffer); for (let i = 0; i < z.length; i++) v.setInt16(i * 2, Math.max(-1, Math.min(1, z[i])) * 32767, true); let s = ''; for (let i = 0; i < b.length; i += 8192) s += String.fromCharCode(...b.subarray(i, i + 8192)); return btoa(s) }
if (/[?&]co\b/.test(location.search)) window.AMT = { BO, taoTong, layKenh, buocChan, layLoa, taoBan, DANHSACH, taoAm, khucO, ngheThu, GIONG, taoDoc, PHAO, BANG, CH, datCH, ghi, ghiNhac, ghiMan, ghiCau, chuoi }
