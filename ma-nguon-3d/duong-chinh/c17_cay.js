// Chợ Viềng: các món mua được, hình cây cầm về, chỗ đặt cây trong làng, hình nhỏ trong tủ đồ.
// Giá là xu trong trò chơi. Cây đặt ở vệ đường xóm Cuối trước ngõ nhà mình: chỗ này tự chọn, không có trong tư liệu.
import * as T from 'three'
import * as D from './main.js'
import { Khoi, mMin } from './c3_chung.js'
import { dangKy, boKhu } from './khu_vuc.js'
import { VE } from './kho_do.js'
import { ngau } from './c17_xay.js'
const PI = Math.PI, KHOA = 'lang-gao-cho-vieng'
export const NOI = 'Chợ Viềng'
export const CAY = [
  { ma: 'vieng-quat', hinh: 'vieng-quat', ten: 'Cây quất giống', gia: 10, phu: '10 xu, đang sai quả', loi: 'Quất này quả vàng, lá còn xanh nguyên. Về đánh xuống vườn là bén.' },
  { ma: 'vieng-hai-duong', hinh: 'vieng-hai-duong', ten: 'Cây hải đường', gia: 12, phu: '12 xu, hoa đỏ đầy nụ', loi: 'Hải đường nụ còn nhiều, chơi được hết tháng Giêng.' },
  { ma: 'vieng-sung', hinh: 'vieng-sung', ten: 'Cây sung thế', gia: 25, phu: '25 xu, uốn đã lâu năm', loi: 'Cây này bác uốn từ hồi thằng lớn nhà bác đi học đấy.' },
  { ma: 'vieng-khe', hinh: 'vieng-khe', ten: 'Cây khế con', gia: 2, phu: '2 xu, bó bầu nhỏ', loi: 'Khế ngọt. Bé thế thôi mà vài năm là có quả.' }]
export const BO = [
  { ma: 'vieng-be-thui', hinh: 'vieng-bo', ten: 'Bê thui', gia: 15, phu: '15 xu, thui rơm vàng da' },
  { ma: 'vieng-thit-bo', hinh: 'vieng-bo', ten: 'Thịt bò', gia: 12, phu: '12 xu, bắp hoa mới xẻ' },
  { ma: 'vieng-thit-bo-it', hinh: 'vieng-bo', ten: 'Gói thịt bò nhỏ', gia: 4, phu: '4 xu, đủ bát phở sáng mai' }]
export const MAY = [
  { ma: 'vieng-do-tre', hinh: 'vieng-do', ten: 'Cái đó tre buộc nơ đỏ', gia: 5, phu: '5 xu, về treo trong nhà', loi: 'Đó này đơm được cá thật đấy. Treo trong nhà thì cầu cho đầy.' },
  { ma: 'vieng-gio-con', hinh: 'vieng-gio', ten: 'Cái giỏ con', gia: 1, phu: '1 xu, nhỏ bằng nắm tay', loi: 'Nhỏ thế thôi mà ai đi Viềng cũng cầm về một cái.' },
  { ma: 'vieng-liem', hinh: 'vieng-liem', ten: 'Cái liềm cũ', gia: 2, phu: '2 xu, đã mòn lưỡi', loi: 'Liềm này gặt mấy vụ rồi. Bác bán cái rủi, cháu mua cái may nhé.' },
  { ma: 'vieng-xau-xu', hinh: 'vieng-xau', ten: 'Xâu năm đồng tiền', gia: 4, phu: '4 xu, xỏ dây đỏ', loi: 'Năm đồng, đếm sinh lão bệnh tử rồi lại về sinh.' }]
export const THEM = [
  { ma: 'vieng-keo-lac', hinh: 'vieng-keo', ten: 'Gói kẹo lạc', gia: 3, phu: '3 xu, bẻ ra còn giòn' },
  { ma: 'vieng-to-he', hinh: 'vieng-to-he', ten: 'Con tò he', gia: 2, phu: '2 xu, nặn hình con dê' }]

// bó lá nhỏ bằng tấm thoi, đủ thưa để thấy cành
const la = (k, R, n, tam, r, mau, co = .05) => {
  const p = [], c = [], q = new T.Color(), a = new T.Vector3(), b = new T.Vector3()
  for (let i = 0; i < n; i++) {
    const t = R.r(0, 2 * PI), h = Math.acos(R.r(-1, 1)), l = Math.cbrt(R.r(.25, 1)), x = tam[0] + r[0] * l * Math.sin(h) * Math.cos(t), y = tam[1] + r[1] * l * Math.cos(h), z = tam[2] + r[2] * l * Math.sin(h) * Math.sin(t)
    a.set(R.r(-1, 1), R.r(-.4, .7), R.r(-1, 1)).normalize().multiplyScalar(co * R.r(.7, 1.2)); b.set(R.r(-1, 1), R.r(-.3, .3), R.r(-1, 1)).cross(a).normalize().multiplyScalar(co * .42); q.set(R.lay(mau))
    p.push(x - a.x, y - a.y, z - a.z, x + b.x, y + b.y, z + b.z, x + a.x, y + a.y, z + a.z, x - a.x, y - a.y, z - a.z, x + a.x, y + a.y, z + a.z, x - b.x, y - b.y, z - b.z); for (let j = 0; j < 6; j++) c.push(q.r, q.g, q.b)
  }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals()
  k.them(g, '#fff'); g.setAttribute('color', new T.Float32BufferAttribute(c, 3))
}
const XANH = ['#2f6a2c', '#4a8a38', '#23552a', '#5f9a44']
// hình một cây; goc: 'bau' bọc ni lông buộc dây đỏ (mang về), 'chau' trồng chậu đất
export const hinhCay = (i, goc = 'bau') => {
  const k = new Khoi(), R = ngau(31 + i * 7), y0 = i === 2 ? .17 : i === 3 ? .16 : .24
  if (goc === 'chau') { i === 2 ? k.tien([[0, 0], [.2, 0], [.27, .16], [.29, .17], [.25, .17], [0, .15]], 0, 0, 0, '#5a6f8a', 14, [1, 1, .72]) : k.tien([[0, 0], [.15, 0], [.21, .22], [.23, .25], [.19, .25], [0, .22]], 0, 0, 0, '#9a4a2c', 14); k.tien([[0, y0 + .01], [.18, y0 - .02]], 0, 0, 0, '#3a2a1c', 10) }
  else { const r = i === 3 ? .1 : .17; k.tien([[0, 0], [r * .85, .01], [r, y0 * .4], [r * .8, y0 * .85], [r * .3, y0 * 1.02], [r * .42, y0 * 1.16]], 0, 0, 0, (x, y) => y > y0 * .9 ? '#dfe4e2' : '#b9b4a2', 10); k.vong(r * .34, .008, 0, y0 * 1.02, 0, '#c8202a', [PI / 2, 0, 0], 10) }
  if (i === 0) { k.ong([0, y0, 0], [.02, .5, 0], .016, .012, '#5a4630', 6); for (let j = 0; j < 6; j++) { const a = j * 1.05; k.ong([.02, .42 + j * .02, 0], [.2 * Math.cos(a), .66 + .05 * (j % 3), .2 * Math.sin(a)], .008, .004, '#5a4630', 4) } la(k, R, 190, [0, .74, 0], [.29, .33, .29], XANH); for (let j = 0; j < 20; j++) { const a = R.r(0, 6.3), h = R.r(-.8, .8), l = Math.sqrt(1 - h * h); k.o(.27 * l * Math.cos(a), .73 + .28 * h, .27 * l * Math.sin(a), .026, R.lay(['#ff9a1e', '#ffb030', '#f28a14']), [1, 1, 1], 6) } }
  if (i === 1) { k.ong([0, y0, 0], [0, .5, 0], .018, .012, '#6a5a4a', 6); for (let j = 0; j < 5; j++) { const a = j * 1.26; k.ong([0, .4, 0], [.17 * Math.cos(a), .72, .17 * Math.sin(a)], .009, .004, '#6a5a4a', 4) } la(k, R, 170, [0, .74, 0], [.25, .36, .25], ['#1f4f28', '#2f6a34', '#183f20'], .06); for (let j = 0; j < 15; j++) { const a = R.r(0, 6.3), h = R.r(-.7, .9), l = Math.sqrt(1 - h * h), x = .25 * l * Math.cos(a), y = .75 + .32 * h, z = .25 * l * Math.sin(a); k.o(x, y, z, .034, R.lay(['#e0284a', '#f04864', '#c81e3c']), [1, .8, 1], 6); k.o(x, y + .018, z, .012, '#ffd84a', [1, 1, 1], 5) } }
  if (i === 2) { k.day([[-.03, y0 - .02, 0], [.08, y0 + .1, .02], [-.06, y0 + .24, -.02], [.05, y0 + .38, .01], [.02, y0 + .5, 0]], .026, '#7a6a54', 14, 6); k.ong([-.05, y0 + .22, 0], [-.24, y0 + .3, .04], .013, .007, '#7a6a54', 5); k.ong([.05, y0 + .34, 0], [.23, y0 + .4, -.05], .012, .006, '#7a6a54', 5); for (const [x, y, z, r] of [[-.25, .34, .04, .13], [.23, .44, -.05, .13], [.02, .55, 0, .17], [-.08, .2, .1, .07]]) la(k, R, 60, [x, y0 + y, z], [r, r * .45, r], XANH, .042); for (let j = 0; j < 9; j++) k.o(R.r(-.03, .05), y0 + R.r(.12, .4), .03, .014, '#a8562c', [1, 1, 1], 5) }
  if (i === 3) { k.ong([0, y0, 0], [.02, .56, .01], .008, .005, '#6a7a3a', 5); for (let j = 0; j < 5; j++) k.ong([.01, .3 + j * .06, 0], [.13 * Math.cos(j * 2.2), .37 + j * .065, .13 * Math.sin(j * 2.2)], .004, .002, '#6a7a3a', 3); la(k, R, 60, [.01, .5, 0], [.16, .2, .16], ['#6aa648', '#4f8f3c', '#86bc58'], .045); k.tien([[.02, 0], [.02, .012]], .01, .34, 0, '#c8202a', 6) }
  const m = new T.Mesh(k.gop(), mMin); m.castShadow = m.receiveShadow = true; return m
}
// cái may treo ghi đông: đó, giỏ, liềm, xâu tiền (cao chừng 30 cm, gốc ở chỗ treo)
export const hinhMay = i => {
  const k = new Khoi(), V = '#d29a38', T2 = '#b47a26'
  if (i === 0) { k.tien([[.02, -.36], [.075, -.3], [.095, -.2], [.07, -.08], [.035, -.03], [.055, 0]], 0, 0, 0, (x, y) => (Math.round(y * 60) % 2 ? V : T2), 12); for (const y of [-.3, -.19, -.07]) k.vong(y < -.25 ? .076 : y < -.1 ? .096 : .066, .005, 0, y, 0, '#8a5a1c', [PI / 2, 0, 0], 12) }
  if (i === 1) { k.tien([[0, -.17], [.06, -.17], [.075, -.12], [.05, -.05], [.058, -.03]], 0, 0, 0, (x, y) => (Math.round(y * 90) % 2 ? V : T2), 10); k.vong(.05, .005, 0, -.03, 0, '#8a5a1c', [0, 0, 0], 12) }
  if (i === 2) { k.day([[0, -.16, 0], [.05, -.24, 0], [.03, -.33, 0], [-.05, -.35, 0], [-.1, -.3, 0]], .007, '#9aa2a8', 12, 4); k.ong([0, -.16, 0], [0, -.03, 0], .012, .013, '#7a5228', 6) }
  if (i === 3) { for (let j = 0; j < 5; j++) k.vong(.017, .006, 0, -.06 - j * .042, 0, '#b8862c', [0, j * .3, 0], 8); k.ong([0, 0, 0], [0, -.27, 0], .003, .003, '#c8202a', 3) }
  for (const s of [-1, 1]) k.hop(.05, .022, .008, s * .03, -.012, .045, '#d8202a', [0, 0, s * .45]); k.o(0, -.012, .046, .013, '#b0141e', [1, 1, 1], 5)
  const m = new T.Mesh(k.gop(), mMin); m.castShadow = true; return m
}
// gói thịt bọc lá chuối, buộc lạt
export const hinhThit = () => { const k = new Khoi(); k.o(0, -.13, 0, .085, '#4f8a3a', [1.05, .75, .8], 9); k.day([[-.09, -.13, 0], [0, -.06, .02], [.09, -.13, 0]], .005, '#d8b25a', 8, 4); k.ong([0, -.07, 0], [0, 0, 0], .004, .004, '#d8b25a', 4); const m = new T.Mesh(k.gop(), mMin); m.castShadow = true; return m }

// ===== nhớ cây đã mang về, bày ở vệ đường trước ngõ =====
export const nhoCay = i => { try { localStorage.setItem(KHOA, JSON.stringify({ cay: i })) } catch (e) {} if (KC.G) boKhu(KC) }
export const cayDaMua = () => { try { const q = JSON.parse(localStorage.getItem(KHOA)); return q && CAY[q.cay] ? q.cay : -1 } catch (e) { return -1 } }
export const CHO_CAY = { s: 208.5, d: -4.1 }
const P0 = D.pt(CHO_CAY.s, CHO_CAY.d)
const KC = dangKy({ ma: 'cay-vieng', hop: [P0.x - .3, P0.z - .3, P0.x + .3, P0.z + .3], gan: 70, dung(khu) { const i = cayDaMua(); if (i < 0) return; const m = hinhCay(i, 'chau'); m.scale.setScalar(i === 2 ? 1.25 : 1.35); m.position.set(P0.x , 0, P0.z); m.rotation.y = .7; khu.G.add(m) } })

// ===== hình nhỏ trong tủ đồ =====
const khungVe = f => (g, w) => { g.save(); g.scale(w / 100, w / 100); g.lineCap = g.lineJoin = 'round'; f(g); g.restore() }
const tron = (g, x, y, r, m) => { g.fillStyle = m; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill() }, duong = (g, P, m, w) => { g.strokeStyle = m; g.lineWidth = w; g.beginPath(); P.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke() }
const bau = g => { g.fillStyle = '#cfc9b6'; g.beginPath(); g.moveTo(36, 70); g.quadraticCurveTo(28, 92, 40, 94); g.lineTo(60, 94); g.quadraticCurveTo(72, 92, 64, 70); g.fill(); duong(g, [[37, 72], [63, 72]], '#c8202a', 4) }
const tanLa = (g, m, x = 50, y = 38, r = 27) => { const R = ngau(9); for (let i = 0; i < 46; i++) { const a = R.r(0, 6.3), l = Math.sqrt(R()) * r; g.fillStyle = R.lay(m); g.beginPath(); g.ellipse(x + l * Math.cos(a), y + l * Math.sin(a), 8, 4, R.r(0, 3), 0, 7); g.fill() } }
const no = (g, x, y) => { g.fillStyle = '#d8202a'; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 15, y - 8); g.lineTo(x - 15, y + 8); g.fill(); g.beginPath(); g.moveTo(x, y); g.lineTo(x + 15, y - 8); g.lineTo(x + 15, y + 8); g.fill(); tron(g, x, y, 4, '#a0121c') }
const danVe = (g, P) => { g.save(); g.beginPath(); P.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fillStyle = '#d29a38'; g.fill(); g.clip(); for (let i = 0; i < 13; i++) { duong(g, [[i * 8, 0], [i * 8, 100]], '#a8701f', 1.6); duong(g, [[0, i * 8], [100, i * 8]], '#e8bc5c', 2) } g.restore() }
Object.assign(VE, {
  'vieng-quat': khungVe(g => { bau(g); duong(g, [[50, 72], [50, 46]], '#5a4630', 4); tanLa(g, XANH); for (const [x, y] of [[36, 30], [52, 22], [64, 36], [44, 46], [58, 52], [32, 44], [66, 24]]) tron(g, x, y, 5.5, '#ff9a1e') }),
  'vieng-hai-duong': khungVe(g => { bau(g); duong(g, [[50, 72], [50, 46]], '#6a5a4a', 4); tanLa(g, ['#1f4f28', '#2f6a34', '#183f20']); for (const [x, y] of [[36, 28], [54, 20], [64, 40], [44, 48]]) { tron(g, x, y, 8, '#e0284a'); tron(g, x, y, 3, '#ffd84a') } }),
  'vieng-sung': khungVe(g => { g.fillStyle = '#5a6f8a'; g.fillRect(22, 80, 56, 13); duong(g, [[46, 82], [58, 68], [42, 54], [54, 38]], '#7a6a54', 7); duong(g, [[44, 56], [26, 50]], '#7a6a54', 4); duong(g, [[54, 44], [74, 38]], '#7a6a54', 4); tanLa(g, XANH, 24, 44, 13); tanLa(g, XANH, 76, 32, 13); tanLa(g, XANH, 52, 24, 17) }),
  'vieng-khe': khungVe(g => { bau(g); duong(g, [[50, 72], [51, 20]], '#6a7a3a', 3.5); for (let i = 0; i < 9; i++) { const s = i % 2 ? 1 : -1; g.fillStyle = i % 3 ? '#6aa648' : '#86bc58'; g.beginPath(); g.ellipse(50 + s * 13, 22 + i * 5, 12, 4.5, s * -.4, 0, 7); g.fill() } }),
  'vieng-bo': khungVe(g => { g.fillStyle = '#4f8a3a'; g.beginPath(); g.ellipse(50, 60, 38, 26, 0, 0, 7); g.fill(); g.fillStyle = '#b8342c'; g.beginPath(); g.ellipse(50, 54, 28, 16, 0, 0, 7); g.fill(); for (const y of [48, 54, 60]) duong(g, [[30, y], [44, y - 4], [56, y + 2], [70, y - 3]], '#f0c8b4', 2.5); duong(g, [[14, 58], [50, 84], [86, 58]], '#d8b25a', 3) }),
  'vieng-do': khungVe(g => { danVe(g, [[44, 14], [56, 14], [54, 26], [68, 52], [62, 80], [50, 92], [38, 80], [32, 52], [46, 26]]); no(g, 50, 22) }),
  'vieng-gio': khungVe(g => { g.strokeStyle = '#8a5a1c'; g.lineWidth = 4; g.beginPath(); g.arc(50, 40, 20, Math.PI, 0); g.stroke(); danVe(g, [[30, 40], [70, 40], [78, 66], [68, 86], [32, 86], [22, 66]]); no(g, 50, 42) }),
  'vieng-liem': khungVe(g => { g.strokeStyle = '#a8b0b6'; g.lineWidth = 8; g.beginPath(); g.arc(46, 42, 27, -2.8, 1.15); g.stroke(); duong(g, [[57, 67], [72, 92]], '#7a5228', 9); no(g, 64, 78) }),
  'vieng-xau': khungVe(g => { duong(g, [[50, 6], [50, 96]], '#c8202a', 3); for (let i = 0; i < 5; i++) { tron(g, 50, 20 + i * 16, 10, '#c8962c'); tron(g, 50, 20 + i * 16, 7.5, '#e8bc4c'); g.fillStyle = '#7a4a14'; g.fillRect(47, 17 + i * 16, 6, 6) } }),
  'vieng-keo': khungVe(g => { g.fillStyle = '#c8202a'; g.fillRect(18, 34, 64, 40); g.fillStyle = '#d8a45a'; g.fillRect(26, 42, 48, 24); for (let i = 0; i < 12; i++) tron(g, 31 + i % 6 * 8, 49 + (i / 6 | 0) * 10, 3, '#f4dcae') }),
  'vieng-to-he': khungVe(g => { duong(g, [[50, 60], [50, 98]], '#c8a05a', 4); g.fillStyle = '#f2f2ee'; g.beginPath(); g.ellipse(50, 50, 22, 14, 0, 0, 7); g.fill(); tron(g, 72, 36, 10, '#f2f2ee'); duong(g, [[70, 27], [62, 18]], '#e0a82c', 4); duong(g, [[76, 27], [72, 16]], '#e0a82c', 4); for (const x of [36, 44, 56, 64]) duong(g, [[x, 60], [x, 72]], '#f2f2ee', 5); tron(g, 74, 35, 2, '#1a1a1a'); duong(g, [[62, 46], [76, 48]], '#e23b46', 4) })
})
