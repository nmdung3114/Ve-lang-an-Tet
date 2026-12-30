// Trường tiểu học Lê Lợi (tuyến 3, bên phải) và mặt trước Trường THPT Nguyễn Đức Thuận (tuyến 2, bên phải).
// Theo ảnh chua-00, chua-01, choT-01 và ảnh vệ tinh.
import * as D from './main.js'
import { NHE, taoSo, oAnh, danO, dongChu, gopMau, nhanBan, gBuiTron } from './bo_dung_cho.js'
const { T, PI, V, L, LF, pt, add, box, limb, ball, ins, TM, congSat, nheo, long, cay, bien, sc } = D
const { r, rg, ch } = taoSo(6121)
const cur = () => D.L.cur
const VANG = '#e6c67c', GO = '#d8b978'

// cụm hoa giấy: lá xanh và hoa tím hồng
export const gHoaGiay = (() => {
  const ds = []
  for (let i = 0; i < (NHE ? 46 : 80); i++) { const a = r() * 7, q = Math.sqrt(r()) * .55, g = new T.CircleGeometry(rg(.06, .12), 4).scale(1, .7, 1).rotateX(rg(-2, .6)).rotateY(a); ds.push([g.translate(q * Math.cos(a), rg(-.4, .4), q * .7 * Math.sin(a)), i % 3 ? ch(['#c2389a', '#d95ab4', '#a92f86', '#e07ac4']) : ch(['#4b7a3a', '#3a6a2e'])]) }
  return gopMau(ds)
})()
// thông bách tán, tán xoè từng tầng
const gBachTan = (() => {
  const ds = [[new T.CylinderGeometry(.05, .2, 11, 6).translate(0, 5.5, 0), '#5c4a38']]
  for (let t = 0; t < 11; t++) { const y = 1.8 + t * .85, R = 2.3 * Math.pow(1 - t / 12, .8), n = NHE ? 5 : 7; for (let i = 0; i < n; i++) { const a = i / n * 2 * PI + t * .5, g = new T.PlaneGeometry(R, R * .34, 3, 1), p = g.attributes.position; for (let j = 0; j < p.count; j++) p.setZ(j, .16 * R * Math.pow(p.getX(j) / R + .5, 2)); ds.push([g.rotateX(-PI / 2).translate(R / 2, 0, 0).rotateY(a).translate(0, y, 0), ch(['#25492a', '#2f5630', '#1f4026'])]) } }
  return gopMau(ds)
})()
const HOA = [], TAN = []

// ---------- hàng rào trường Lê Lợi: tường thấp có ô lõm, trên là con tiện vàng, trụ vuông ----------
export const raoLeLoi = (s0, s1) => {
  const n = Math.round((s1 - s0) / 3), w = (s1 - s0) / n
  for (let i = 0; i < n; i++) LF(s0 + w * (i + .5), () => {
    const x = -6.4
    box('cu', .22, 1.02, w, x, .51, 0, VANG)
    box('tuong', .02, .58, w - .9, x + .12, .54, 0, '#eed795')
    for (const y of [.24, .84]) box('tuong', .04, .03, w - .84, x + .12, y, 0, '#b99a58')
    box('tuong', .32, .09, w, x, 1.06, 0, '#d9bd7c')
    box('tuong', .3, .1, w, x, 1.66, 0, '#d9bd7c')
    for (let z = -w / 2 + .35; z < w / 2 - .2; z += .24) ins('tien', TM(V(x, 1.1, z), 0, [1.05, .68, 1.05]).premultiply(cur()))
    box('cu', .42, 1.8, .42, x, .9, -w / 2, GO); box('tuong', .52, .1, .52, x, 1.84, -w / 2, '#e4cc90'); add('tuong', new T.ConeGeometry(.33, .18, 4).rotateY(PI / 4).translate(x, 1.98, -w / 2), '#d9bd7c')
  })
}
export const congLeLoi = () => {
  const x = -6.6, DO = '#8a3a30'
  for (const [z, w] of [[-4.6, .7], [-1.9, .75], [1.9, .75], [4.6, .7]]) box('cu', .75, 3.05, w, x, 1.52, z, DO)
  box('tuong', 1.7, .3, 11, x - .2, 4.55, 0, '#e4dcc4'); box('tuong', 1.9, .12, 11.3, x - .2, 4.76, 0, '#c9c0a8') // mái bê tông kem
  box('cu', .6, .5, 10, x, 3.25, 0, '#d8b080')
  bien(x + .42, 3.95, 0, 7.6, .95, 1, 'TRƯỜNG TIỂU HỌC LÊ LỢI', '#a8322b', '#f4d9a0')
  bien(x + .44, 3.18, 0, 7.6, .5, 1, 'MỪNG XUÂN ĐINH MÙI 2027', '#c5161c', '#ffe25a')
  for (const q of [-3.6, 3.6]) for (let i = 0; i < 2; i++) box('cu', .5, .9, .4, x, 3.95, q + (i - .5) * 1.4, '#e4dcc4')
  congSat(x, 0, 1.5, 1.75, '#a9b0b4', '#d8c48a')
  for (const z of [-3.25, 3.25]) congSat(x, z, .95, 1.6, '#a9b0b4', '#c9ced2')
  // cờ hội bay trên nóc cổng
  const M5 = ['#d8232c', '#f2c61f', '#3a3fa8', '#d8232c', '#2f9a4c', '#f2c61f', '#3a3fa8']
  M5.forEach((m, i) => { const z = -4.2 + i * 1.4; limb('kim', V(x, 4.8, z), V(x, 6.5, z), .02, .015, '#c9ced2', 4); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([x, 6.45, z, x, 5.25, z, x + .1, 5.35, z + .55, x, 6.45, z, x + .1, 5.35, z + .55, x + .08, 6.1, z + .5], 3)); add('tron', g, m) })
  for (let i = 0; i < 9; i++) long(V(x + .5, 2.75, -2.9 + i * .72), .42)
  // hoa giấy phủ rào bên trái cổng
  for (let i = 0; i < (NHE ? 22 : 34); i++) HOA.push(TM(V(x + .2 + rg(-.35, .35), rg(1.2, 2.6), 6 + r() * 8), r() * 7, rg(.8, 1.35)).premultiply(cur()))
}
// ô trồng cây sáu cạnh trên vỉa hè gạch hồng, thân quét vôi
export const oCay = (s, d) => L(s, () => {
  add('cu', new T.CylinderGeometry(1.0, 1.0, .2, 6, 1, true).translate(d, .14, 0), '#c4bcae')
  add('cu', new T.RingGeometry(.86, 1, 6).rotateX(-PI / 2).rotateY(PI / 6).translate(d, .24, 0), '#d0c8ba')
  add('dat', new T.CircleGeometry(.9, 6).rotateX(-PI / 2).translate(d, .2, 0), '#8a7a5c')
  for (let i = 0; i < 14; i++) { const a = i * 2.4, q = .22 + .13 * Math.sqrt(i); ball('tron', V(d + q * Math.cos(a), .27, q * Math.sin(a)), .14, ch(['#4c7a35', '#3a6a2e', '#5f9142']), [1, .7, 1], 5) }
})
// vườn rau, tường gạch cũ giữa đền và trường
export const vuonRau = (s0, s1) => {
  D.dai(4.6, 15, .03, s0, s1, 'rau', '#ffffff')
  for (let s = s0; s < s1; s += 4) LF(s + 2, () => { box('cu', .22, 1.4, 4.02, -4.4, .7, 0, '#8f8a80'); box('cu', .3, .08, 4.02, -4.4, 1.42, 0, '#a59f94') })
  for (const [k, s, d, q] of [['nho', 4, 7, .9], ['xoai', 10, 9.5, .85], ['nho', 16, 6.6, .8], ['xoai', 21, 11, .95], ['nho', 27, 7.5, .9]]) if (s0 + s < s1) cay(k, s0 + s, d, q)
  L(s0 + 6, () => { for (let i = 0; i < 9; i++) ball('tron', V(4.05 + rg(-.2, .2), rg(.3, 1.1), rg(-.8, .8)), rg(.14, .24), i % 3 ? '#3f7033' : '#d8322a', [1, .9, 1], 5) })
}
// ---------- mặt trước THPT ----------
export const raoTHPT = (x, z0, z1) => { // trụ xi măng cũ, song sắt sẫm
  const n = Math.round((z1 - z0) / 3), w = (z1 - z0) / n
  for (let i = 0; i <= n; i++) { box('cu', .45, 1.9, .45, x, .95, z0 + i * w, '#9a8f70'); box('cu', .56, .12, .56, x, 1.95, z0 + i * w, '#b5a987') }
  box('cu', .26, .45, z1 - z0, x, .22, (z0 + z1) / 2, '#9a8f70')
  for (let z = z0 + .2; z < z1; z += NHE ? .22 : .16) limb('kim', V(x, .45, z), V(x, 1.72, z), .013, .01, '#33383a', 4)
  for (const y of [.62, 1.55]) box('kim', .035, .045, z1 - z0, x, y, (z0 + z1) / 2, '#33383a')
}
export const bangDen = x => { // bảng chữ chạy trên cổng
  const o = oAnh(5.4, .62, (c, a, b) => { c.fillStyle = '#0c0f12'; c.fillRect(0, 0, a, b); dongChu(c, 'CHÀO XUÂN ĐINH MÙI', a * .5, b * .53, a * .9, b * .62, '#46e06a'); c.fillStyle = 'rgba(0,0,0,.35)'; for (let i = 0; i < a; i += 3) c.fillRect(i, 0, 1, b) })
  box('tron', .16, .74, 5.6, x, 5.0, 0, '#23272a')
  danO(o, 5.4, .62, x + .09, 5.0, 0, PI / 2, '#ffffff')
}
export const bachTan = (x, z, k = 1) => TAN.push(TM(V(x, 0, z), r() * 6, k).premultiply(cur()))
export const xongTruong = () => { nhanBan(gHoaGiay, HOA, { bong: false, xa: 120 }); nhanBan(gBachTan, TAN) }

// ---------- lùm cây ven đường ruộng (choT-00, choT-01): chuối, bụi rậm sát mép nhựa ----------
export const lumVenDuong = (s0, s1, d, n) => {
  const ds = []
  for (let i = 0; i < n; i++) { const s = rg(s0, s1), p = pt(s, d + Math.sign(d) * rg(0, 1.6)); ds.push(Object.assign(TM(p, r() * 6, [rg(.7, 1.35), rg(.65, 1.5), rg(.7, 1.35)]), { mau: new T.Color(ch(['#ffffff', '#d8ffb8', '#c8f0a0', '#f0ffc8'])) })) }
  nhanBan(gLum, ds, { mau: 1, bong: false, xa: NHE ? 100 : 180 })
}
const gLum = (() => { // bụi lá to, nhỏ lẫn nhau, không cắt tỉa
  const ds = []
  for (let i = 0; i < (NHE ? 40 : 110); i++) { const a = r() * 7, b = Math.acos(r()), q = rg(.6, 1), l = rg(.22, .5), g = new T.CircleGeometry(l, 5).scale(1, .45, 1).rotateX(rg(-1.5, .3)).rotateY(a); ds.push([g.translate(q * Math.sin(b) * Math.cos(a), q * Math.cos(b) * .95 + .08, q * Math.sin(b) * Math.sin(a)), ch(['#4b7a34', '#3c682b', '#5c8f3e', '#6fa048', '#2f5626'])]) }
  return gopMau(ds)
})()
