// Nghĩa trang liệt sĩ cạnh sân bóng, đối diện ủy ban. Vị trí đo trên ve-tinh-8, ve-tinh-9; mặt cổng, đài, tường theo ảnh choT-03, choT-04.
// Khung riêng N: gốc ở tim cổng, +x theo chiều s tăng (đông), +z đi vào trong. Trên bia và mộ không ghi tên ai.
import * as D from './main.js'
import { NHE, taoSo, oAnh, danO, dongChu, bienCho, maiDao, gBuiTron, gTung, gCuc, gopMau, nhanBan, khoetAo, nuocAo } from './bo_dung_cho.js'
import { NEN, NUOC, CHAN, KHONG_CHAN, NOI_THEM } from './dang_ky.js'
const { T, PI, V, pt, K, add, box, limb, ball, ins, TM, M } = D
const { r, rg, ch } = taoSo(2707)

// ---------- khung toạ độ ----------
const GOC = pt(1306, 15), DAY = pt(1309.6, 58)
const TZ = DAY.clone().sub(GOC).normalize(), TX = V(TZ.z, 0, -TZ.x)
export const MN = new T.Matrix4().makeBasis(TX, V(0, 1, 0), TZ).setPosition(GOC)
const NGUOC = MN.clone().invert()
export const N = (x, y, z) => V(x, y, z).applyMatrix4(MN)
const vao = (x, z) => V(x, 0, z).applyMatrix4(NGUOC)
const hinh = P => P.map(([x, z]) => { const p = N(x, 0, z); return [p.x, p.z] })
const dat = (x, y, z, ry = 0, s = 1) => TM(V(x, y, z), ry, s).premultiply(MN)

// ---------- số đo ----------
const TUONG_Z = -.8 // tường mặt trước
const TAY = -24.8, DONG = 26 // hai tường bên
const DAI_Z = 55.5 // tim đài
const AO_T = [[-18.6, 1.2], [-2.5, 1.2], [-2.5, 24], [-20.4, 24]], AO_D = [[2.5, 1.2], [19.9, 1.9], [19.6, 24.4], [2.5, 24]]
const KHU = [{ x0: -17, x1: -4.4, z0: 51.2, hang: 13, cot: 9 }, { x0: 7.4, x1: 20, z0: 49.4, hang: 14, cot: 9 }] // hai khu mộ
const XI = '#aca794', XI2 = '#8f8a7c', VANGCU = '#c9b684', GACHDO = '#a3604e', DO = '#6d1c1f', VANG = '#dda53f', XAM = '#8fa3b0'

export const AO_NT = [hinh(AO_T), hinh(AO_D)]
khoetAo(AO_NT)
window.AO_THEM = [...(window.AO_THEM || []), ...AO_NT.map(a => a.map(([x, z]) => ({ x, z })))] // cho bản đồ nhỏ
for (const a of AO_NT) { nuocAo(a, -.85); NUOC.push({ hinh: a }) }

// một đoạn tường/diềm chạy từ a tới b
const doan = (a, b, day, cao, y, k, c) => {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]), g = new T.BoxGeometry(day, cao, l).rotateY(Math.atan2(b[0] - a[0], b[1] - a[1])).translate((a[0] + b[0]) / 2, y + cao / 2, (a[1] + b[1]) / 2)
  add(k, g, c)
}
// rải các điểm cách đều nhau trên đoạn a-b
const rai = (a, b, buoc, f) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(l / buoc)); for (let i = 0; i <= n; i++) f(a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n, i, n) }

// tường mặt trước: xây thấp quét vôi vàng đã ố, mỗi khoang chừa một ô con tiện xi măng
const tuongTruoc = (x0, x1) => {
  const n = Math.max(1, Math.round((x1 - x0) / 3.2)), w = (x1 - x0) / n
  for (let i = 0; i < n; i++) {
    const x = x0 + w * (i + .5), z = TUONG_Z, c = ch(['#cdbb8c', '#c2b184', '#b9b3a2', '#cbb77f'])
    box('cu', w, .42, .2, x, .21, z, c)
    box('cu', w, .34, .2, x, 1.08, z, c)
    box('cu', w, .12, .34, x, 1.31, z, '#77736a')
    for (const s of [-1, 1]) box('cu', w * .2, .5, .2, x + s * w * .4, .66, z, c)
    for (let q = -w * .28; q <= w * .281; q += .2) box('cu', .09, .5, .1, x + q, .66, z, '#b5ac94')
    box('cu', .34, 1.5, .34, x - w / 2, .75, z, '#a8a290')
  }
  box('cu', .34, 1.5, .34, x1, .75, TUONG_Z, '#a8a290')
}
// tường bên giáp ruộng: tấm xi măng xám, trụ dày
const tuongBen = (x, z0, z1) => {
  const n = Math.round((z1 - z0) / 3.4), w = (z1 - z0) / n
  for (let i = 0; i < n; i++) {
    const z = z0 + w * (i + .5)
    box('cu', .14, 1.35, w, x, .67, z, ch(['#a59f90', '#9c978a', '#aea796']))
    box('cu', .26, .1, w, x, 1.4, z, '#7d786d')
    box('cu', .3, 1.62, .3, x, .81, z0 + w * i, '#8f8a7e')
  }
  CHAN.push({ hinh: hinh([[x - .2, z0], [x + .2, z0], [x + .2, z1], [x - .2, z1]]) })
}

// ---------- cổng tam quan ----------
// cột và mảng tường nâu đỏ, ô trắng dọc, hai tầng mái ngói đỏ diềm xanh xám, đôi rồng chầu trên nóc
const cong = () => {
  const z = TUONG_Z
  for (const s of [-1, 1]) {
    // trụ giữa
    box('da', .72, .3, .82, s * 1.75, .15, z, '#a9b3b9')
    box('tuong', .52, 2.75, .62, s * 1.75, 1.52, z, DO)
    for (const f of [-1, 1]) box('tuong', .3, 2.3, .03, s * 1.75, 1.55, z + f * .325, '#e9e4d6')
    // mảng tường ngoài và trụ biên
    box('tuong', .95, 2.5, .5, s * 3.72, 1.25, z, DO)
    box('tuong', .3, 2.6, .66, s * 3.2, 1.3, z, '#e9e4d6')
    box('tuong', .22, 2.6, .66, s * 4.25, 1.3, z, '#e9e4d6')
    box('da', 1.35, .22, .8, s * 3.75, .11, z, '#a9b3b9')
    box('tuong', 1.5, .3, .56, s * 2.6, 2.5, z, DO)
    // mái cổng phụ
    maiDao(s * 3.15, 2.78, z, 3.1, 2.3, .62, { up: .32, noc: .45 })
    // diềm răng cưa dưới mái
    for (let i = 0; i < 7; i++) box('da', .2, .1, .7, s * 3.1 + (i - 3) * .34, 2.68, z, i % 2 ? '#c8d2d8' : XAM)
    CHAN.push({ hinh: hinh([[s * 3.1, z - .4], [s * 4.4, z - .4], [s * 4.4, z + .4], [s * 3.1, z + .4]]) }, { hinh: hinh([[s * 1.45, z - .4], [s * 2.05, z - .4], [s * 2.05, z + .4], [s * 1.45, z + .4]]) })
  }
  // đà ngang, biển chữ hai mặt
  box('tuong', 4.1, .3, .6, 0, 3.0, z, DO)
  box('tuong', 4.3, .95, .5, 0, 3.72, z, '#d9d2c0')
  const o = oAnh(3.9, .78, (c, a, b) => {
    c.fillStyle = '#c0141a'
    c.fillRect(0, 0, a, b)
    c.strokeStyle = '#f4c92f'
    c.lineWidth = b * .05
    c.strokeRect(b * .07, b * .07, a - b * .14, b * .86)
    dongChu(c, 'NGHĨA TRANG LIỆT SĨ', a / 2, b * .53, a * .88, b * .62, '#ffdf3a')
  }, 1.6)
  danO(o, 3.9, .78, 0, 3.72, z - .27, PI)
  danO(o, 3.9, .78, 0, 3.72, z + .27, 0)
  for (let i = 0; i < 12; i++) box('da', .2, .12, .74, (i - 5.5) * .38, 4.24, z, i % 2 ? '#c8d2d8' : XAM)
  maiDao(0, 4.36, z, 5.9, 3.0, 1.12, { up: .5, noc: .56, rong: true })
  // hai cánh cổng sắt mở vào trong
  for (const s of [-1, 1]) for (let i = 0; i <= 8; i++) {
    const zz = z + .35 + i * .16
    limb('kim', V(s * 1.45, .1, zz), V(s * 1.45, 1.9 + .25 * Math.sin(i / 8 * PI), zz), .018, .016, '#3c4b50', 4)
    if (i % 4 === 0) box('kim', .03, .05, 1.3, s * 1.45, .3 + i * .19, z + 1, '#3c4b50')
  }
  // bậc thềm gạch trước cổng, hai cây cờ
  box('gach', 9.4, .1, 2.2, 0, .02, z - .2, '#c0705a')
  for (const s of [-1, 1]) {
    limb('kim', V(s * 5.2, 0, z - .5), V(s * 5.2, 5.6, z - .5), .045, .035, '#c6ccd0', 6)
    ins('co', dat(s * 5.2 + .5, 5.2, z - .5, 0, 1))
  }
}

// ---------- hai nhà nhỏ bên hồ: hai tầng mái đỏ, tường vàng, cửa vòm xanh xám ----------
const nhaNho = (x, z) => {
  box('da', 3.5, .3, 3.1, x, .15, z, '#b9b4a4')
  box('tuong', 2.5, 2.5, 2.1, x, 1.55, z, '#e0b45a')
  for (const a of [-1, 1]) for (const b of [-1, 1]) box('tuong', .3, 2.6, .3, x + a * 1.3, 1.6, z + b * 1.1, '#cfd6d8')
  box('tuong', 1.3, 1.75, .06, x, 1.18, z - 1.07, '#8c98a4')
  add('tuong', new T.CircleGeometry(.65, 14, 0, PI).rotateY(PI).translate(x, 2.05, z - 1.105), '#8c98a4')
  box('tuong', .05, 2, .05, x, 1.35, z - 1.12, '#6f7b86')
  maiDao(x, 2.95, z, 4.1, 3.5, .62, { up: .3, noc: .6 })
  box('tuong', 2.0, .62, 1.5, x, 3.7, z, '#d9a548')
  box('tuong', 1.3, .4, 1.54, x, 3.7, z, '#8f2f25')
  maiDao(x, 4.05, z, 3.1, 2.5, .8, { up: .32, noc: .5 })
  CHAN.push({ hinh: hinh([[x - 1.7, z - 1.5], [x + 1.7, z - 1.5], [x + 1.7, z + 1.5], [x - 1.7, z + 1.5]]) })
}

// ---------- sân hành lễ: mái tôn trắng, đài Tổ quốc ghi công, lư hương ----------
export const LU = N(0, 0, DAI_Z - 5.6) // lư hương đá trước đài
const maiTon = () => {
  const z0 = 36.6, z1 = 46.8, w = 2.9
  for (let i = 0; i < 4; i++) for (const s of [-1, 1]) limb('kim', V(s * w, 0, z0 + .4 + i * (z1 - z0 - .8) / 3), V(s * w, 3.25, z0 + .4 + i * (z1 - z0 - .8) / 3), .06, .06, '#a9b4ba', 7)
  for (const s of [-1, 1]) {
    box('kim', .08, .12, z1 - z0, s * w, 3.25, (z0 + z1) / 2, '#9aa5ab')
    const g = new T.PlaneGeometry(Math.hypot(w + .45, .95), z1 - z0 + .5, 1, 1).rotateX(-PI / 2).rotateZ(-s * Math.atan2(.95, w + .45)).translate(s * (w + .45) / 2, 3.72, (z0 + z1) / 2)
    add('ton', g, '#eef2f4')
    CHAN.push(...[0, 1, 2, 3].map(i => { const p = N(s * w, 0, z0 + .4 + i * (z1 - z0 - .8) / 3); return { x: p.x, z: p.z, r: .12 } }))
  }
  for (let i = 0; i < 4; i++) { const z = z0 + .4 + i * (z1 - z0 - .8) / 3; box('kim', 2 * w, .08, .08, 0, 3.27, z, '#9aa5ab'); for (const s of [-1, 1]) limb('kim', V(s * w, 3.3, z), V(0, 4.15, z), .035, .035, '#9aa5ab', 4) }
}
const sao5 = (R, y, z, x = 0) => { // ngôi sao vàng nổi, quay mặt ra cổng
  const c = V(x, y, z - R * .22), p = []
  for (let i = 0; i < 10; i++) { const f = j => { const a = PI / 2 + j * PI / 5, q = j % 2 ? R * .4 : R; return V(x + q * Math.cos(a), y + q * Math.sin(a), z) }; for (const v of [c, f(i), f(i + 1)]) p.push(v.x, v.y, v.z) }
  return new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(p, 3))
}
const dai = () => {
  const z = DAI_Z
  // ba cấp nền đá, mặt gạch đỏ
  for (const [w, d, y] of [[11, 8.4, .18], [9.6, 7, .36], [8.2, 5.6, .54]]) { box('da', w, .18, d, 0, y - .09, z, '#a7adb0'); box('gach', w - .3, .02, d - .3, 0, y + .005, z, '#a86c5c') }
  // thân đài và hai cánh
  box('da', 3.5, 1.1, 3.1, 0, 1.09, z, '#9ea6aa')
  box('tuong', 2.7, 10, 2.4, 0, 6.6, z, VANG)
  for (const a of [-1, 1]) for (const b of [-1, 1]) box('tuong', .34, 10, .34, a * 1.3, 6.6, z + b * 1.15, '#eec264')
  for (const s of [-1, 1]) {
    box('da', 2.4, .9, 2.6, s * 2.6, .99, z, '#9ea6aa')
    box('tuong', 1.7, 6.6, 1.9, s * 2.3, 4.7, z, '#e0ae4a')
    box('tuong', .9, 4.2, .05, s * 2.35, 4.6, z - .97, '#a02622')
    box('tuong', 1.05, 4.4, .03, s * 2.35, 4.6, z - .955, '#f0cf83')
    box('da', 2.1, .16, 2.3, s * 2.35, 7.95, z, XAM)
    maiDao(s * 2.35, 8.15, z, 3.1, 3.3, .85, { up: .42, noc: .45 })
  }
  // tấm đỏ dọc và dòng chữ vàng
  const o = oAnh(1.7, 6.9, (c, a, b) => {
    c.fillStyle = '#b3161b'
    c.fillRect(0, 0, a, b)
    c.strokeStyle = '#f2c230'
    c.lineWidth = a * .035
    c.strokeRect(a * .06, a * .06, a * .88, b - a * .12)
    c.fillStyle = '#ffd92e'
    c.beginPath()
    for (let i = 0; i < 10; i++) { const g = -PI / 2 + i * PI / 5, q = (i % 2 ? .13 : .32) * a; c.lineTo(a / 2 + q * Math.cos(g), a * .52 + q * Math.sin(g)) }
    c.fill();
    ['TỔ', 'QUỐC', 'GHI', 'CÔNG'].forEach((t, i) => dongChu(c, t, a / 2, b * (.33 + i * .185), a * .9, a * .29, '#ffdc3c'))
  }, 1.5)
  box('tuong', 1.9, 7.1, .06, 0, 6.5, z - 1.22, '#f0cf83')
  danO(o, 1.7, 6.9, 0, 6.5, z - 1.27, PI)
  box('da', 3.2, .2, 2.9, 0, 11.55, z, XAM)
  for (let i = 0; i < 9; i++) for (const f of [-1, 1]) box('da', .16, .16, .2, (i - 4) * .33, 11.38, z + f * 1.3, i % 2 ? '#c8d2d8' : XAM)
  maiDao(0, 11.75, z, 4.7, 4.2, 1.35, { up: .6, noc: .42, rong: true })
  // án đá, lọ cúc trước đài
  box('da', 2.6, .12, .8, 0, 1.42, z - 2.35, '#b4bcc0')
  for (const s of [-1, 1]) box('da', .3, .82, .6, s * .95, .95, z - 2.35, '#9aa3a8')
  for (const s of [-1, 1]) { limb('da', V(s * 1, 1.48, z - 2.35), V(s * 1, 1.92, z - 2.35), .09, .14, '#e6ebee', 9); for (let i = 0; i < 16; i++) { const a = i * 2.4, q = .26 * Math.sqrt(i / 16); ball('tron', V(s * 1 + q * Math.cos(a), 2.02 + .3 * (1 - q * q * 9), z - 2.35 + q * Math.sin(a)), .095, i % 3 ? '#f2bd1c' : '#fff3d0', [1, .8, 1], 6) } }
  // lư hương đá ba chân ngoài sân
  const L0 = V(0, 0, z - 5.6)
  box('da', 1.5, .16, 1.5, 0, .08, L0.z, '#9aa3a8')
  for (let i = 0; i < 3; i++) { const a = i * 2.1 + .5; limb('da', V(.34 * Math.cos(a), .16, L0.z + .34 * Math.sin(a)), V(.28 * Math.cos(a), .5, L0.z + .28 * Math.sin(a)), .07, .1, '#848f95', 7) }
  limb('da', V(0, .45, L0.z), V(0, .72, L0.z), .3, .5, '#8f9aa0', 14)
  limb('da', V(0, .72, L0.z), V(0, 1.0, L0.z), .5, .46, '#98a3a9', 14)
  limb('da', V(0, 1.0, L0.z), V(0, 1.08, L0.z), .54, .54, '#a9b3b8', 14)
  add('dat', new T.CircleGeometry(.44, 16).rotateX(-PI / 2).translate(0, 1.085, L0.z), '#b9a584')
  for (const s of [-1, 1]) limb('da', V(s * .5, .85, L0.z), V(s * .68, 1.2, L0.z), .05, .06, '#8f9aa0', 6)
  for (let i = 0; i < (NHE ? 9 : 16); i++) { const a = i * 2.4, q = .33 * Math.sqrt((i + 1) / 17), h = .26 + .2 * r(); limb('tron', V(q * Math.cos(a), 1.07, L0.z + q * Math.sin(a)), V(q * 1.1 * Math.cos(a), 1.07 + h, L0.z + q * 1.1 * Math.sin(a)), .007, .006, '#a8323a', 3) }
  CHAN.push({ hinh: hinh([[-3.7, z - 1.6], [3.7, z - 1.6], [3.7, z + 1.6], [-3.7, z + 1.6]]) }, { hinh: hinh([[-1.4, z - 2.8], [1.4, z - 2.8], [1.4, z - 1.9], [-1.4, z - 1.9]]) }, { x: LU.x, z: LU.z, r: .75 })
  // nền ba cấp để bước lên được
  const g = [[-5.5, z - 4.2], [5.5, z - 4.2], [5.5, z + 4.2], [-5.5, z + 4.2]].map(([a, b]) => N(a, 0, b)), X = g.map(p => p.x), Z = g.map(p => p.z)
  NEN.push({
    x0: Math.min(...X), x1: Math.max(...X), z0: Math.min(...Z), z1: Math.max(...Z),
    cao: (a, b) => { const p = vao(a, b), u = Math.abs(p.x), v = Math.abs(p.z - z); return u < 4.1 && v < 2.8 ? .55 : u < 4.8 && v < 3.5 ? .37 : u < 5.5 && v < 4.2 ? .19 : null }
  })
}

// ---------- mộ ----------
// mộ đá giống hệt nhau: đế, nắp vát, bia có ngôi sao vàng, bát hương, bó cúc
const gMo = (() => {
  const B = (w, h, d, x, y, z, c) => [new T.BoxGeometry(w, h, d).translate(x, y, z), c]
  const bia = new T.BoxGeometry(.5, .52, .1).rotateX(.22).translate(0, .66, .42)
  const ds = [B(.86, .1, 1.24, 0, .05, 0, '#8d979c'), B(.74, .3, 1.12, 0, .25, 0, '#aab4b8'), B(.82, .07, 1.2, 0, .43, 0, '#c3cbce'), [bia, '#b3bcc0'], [new T.BoxGeometry(.4, .4, .02).rotateX(.22).translate(0, .665, .365), '#8f2a26'],
    [sao5(.13, 0, 0).rotateX(.22).translate(0, .7, .35), '#ffd02e'], [new T.CylinderGeometry(.07, .05, .1, 7).translate(0, .51, .12), '#e9ecec'], [new T.CylinderGeometry(.045, .035, .14, 6).translate(.26, .53, .24), '#dfe4e6']]
  for (let i = 0; i < 5; i++) ds.push([new T.OctahedronGeometry(.055).scale(1, .7, 1).translate(.26 + .06 * Math.cos(i * 1.26), .66 + .02 * (i % 2), .24 + .06 * Math.sin(i * 1.26)), i % 2 ? '#ffd84a' : '#f0b416'])
  for (let i = 0; i < 3; i++) ds.push([new T.CylinderGeometry(.004, .004, .2, 3).translate((i - 1) * .02, .64, .12), '#a8323a'])
  return gopMau(ds)
})()
const khuMo = k => {
  const mo = [], bx = (k.x1 - k.x0) / k.cot, bz = 1.74
  const z1 = k.z0 + bz * k.hang
  box('gach', k.x1 - k.x0 + .8, .08, z1 - k.z0 + .5, (k.x0 + k.x1) / 2, .02, (k.z0 + z1) / 2 - .1, '#a5665a')
  for (const x of [k.x0 - .45, k.x1 + .45]) box('da', .14, .16, z1 - k.z0 + .5, x, .06, (k.z0 + z1) / 2 - .1, '#a9a596')
  for (let i = 0; i < k.hang; i++) {
    const z = k.z0 + bz * (i + .5)
    for (let j = 0; j < k.cot; j++) mo.push(dat(k.x0 + bx * (j + .5), .06, z))
    CHAN.push({ hinh: hinh([[k.x0, z - .55], [k.x1, z - .55], [k.x1, z + .55], [k.x0, z + .55]]) })
  }
  return mo
}

// ---------- ráp lại ----------
// phần trước: lối vào, cổng, tường, hồ
K(MN, 21, () => {
  // đường nhựa trước tường, rộng chừng 5 m, nối ra đường lớn
  box('nhua', 58, .06, 5.4, 3.5, .0, -4.0, '#e2e2de')
  box('nhua', 8.5, .06, 6.6, -5.6, .004, -8.6, '#e2e2de')
  box('nhua', 6, .06, 6, 29.6, .004, -7.6, '#e2e2de')
  tuongTruoc(TAY, -4.5)
  tuongTruoc(4.5, DONG)
  CHAN.push({ hinh: hinh([[TAY, -1], [-4.4, -1], [-4.4, -.6], [TAY, -.6]]) }, { hinh: hinh([[4.4, -1], [DONG, -1], [DONG, -.6], [4.4, -.6]]) })
  cong()
  // lối gạch đỏ giữa hai hồ, bờ thấp hai bên
  box('gach', 4.2, .1, 25, 0, .0, 12.5, GACHDO)
  box('gach', 3.6, .1, 12.5, 0, .0, 31, GACHDO)
  for (const s of [-1, 1]) {
    box('cu', .22, .36, 22.6, s * 2.32, .2, 12.6, XI)
    box('da', .34, .07, 22.6, s * 2.32, .41, 12.6, '#bdb8a6')
    for (let i = 0; i <= 6; i++) { const z = 1.4 + i * 3.73; box('cu', .34, .66, .34, s * 2.32, .33, z, XI2); ball('da', V(s * 2.32, .8, z), .16, '#c6c1b0', [1, 1.35, 1], 8) }
  }
  // kè hồ và hàng rào con tiện thấp phía trong
  for (const A of [AO_T, AO_D]) {
    for (let i = 0; i < 4; i++) {
      const a = A[i], b = A[(i + 1) % 4]
      const g = new T.BufferGeometry()
      g.setAttribute('position', new T.Float32BufferAttribute([a[0], -1.3, a[1], b[0], -1.3, b[1], b[0], .02, b[1], a[0], -1.3, a[1], b[0], .02, b[1], a[0], .02, a[1]], 3))
      add('cu', g, '#918c7e')
      doan(a, b, .34, .12, -.02, 'cu', '#b2ad9c')
    }
    const a = A[3], b = A[2]
    doan([a[0], a[1] + .5], [b[0], b[1] + .5], .2, .14, .0, 'cu', XI2)
    doan([a[0], a[1] + .5], [b[0], b[1] + .5], .18, .1, .78, 'cu', XI2)
    rai([a[0], a[1] + .5], [b[0], b[1] + .5], .42, (x, z, i) => i % 6 ? box('cu', .1, .68, .1, x, .45, z, XI) : box('cu', .24, 1, .24, x, .5, z, XI2))
  }
  // bờ cỏ quanh hồ
  for (const [x0, x1, z0, z1] of [[TAY, -18.8, -.6, 34], [20.1, DONG, -.6, 34], [-18.8, -2.4, 24.7, 34], [2.4, 20.1, 24.8, 34]]) box('co', x1 - x0, .05, z1 - z0, (x0 + x1) / 2, .0, (z0 + z1) / 2, '#c2d49c')
  // thềm cỏ đặt bụi dâm bụt sát đường lớn
  for (const [a, b] of [[-24, -10], [-1.4, 26.4]]) { box('co', b - a, .1, 3.6, (a + b) / 2, .02, -9.2, '#c2d49c'); box('da', b - a, .24, .24, (a + b) / 2, .11, -11, '#eceae2'); box('da', b - a, .24, .24, (a + b) / 2, .11, -7.35, '#eceae2'); for (const x of [a, b]) box('da', .24, .24, 3.6, x, .11, -9.2, '#eceae2') }
})
// phần trong: hai nhà nhỏ, sân lễ, đài, khu mộ, vườn sau
K(MN, 121, () => {
  for (const [x0, x1, z0, z1] of [[TAY, -4, 34, 49], [4, DONG, 34, 47.5], [TAY, -17.6, 49, 76], [20.8, DONG, 47.5, 76]]) box('co', x1 - x0, .05, z1 - z0, (x0 + x1) / 2, .0, (z0 + z1) / 2, '#c4d2a0')
  box('gach', 8, .1, 13, 0, .0, 40.5, '#a8705f')
  box('gach', 11.6, .1, 17, 1.4, .0, 55.3, '#a5665a')
  nhaNho(-12.1, 37.6)
  nhaNho(11.7, 36.1)
  box('gach', 6.5, .08, 1.5, -6.6, .0, 34.9, GACHDO)
  box('gach', 6.5, .08, 1.5, 6.6, .0, 33.9, GACHDO)
  maiTon()
  dai()
  tuongBen(TAY - .2, -.8, 46)
  tuongBen(DONG + .2, -.8, 46)
})
K(MN, 122, () => {
  tuongBen(TAY - .2, 46, 92)
  tuongBen(DONG + .2, 46, 92)
  // vườn rau sau khu mộ, mấy luống đất như trong ảnh vệ tinh
  for (let i = 0; i < 9; i++) box(i % 3 ? 'rau' in M ? 'rau' : 'co' : 'dat', 4.2, .06, 14, -17 + i * 4.6, .0, 84.5, i % 2 ? '#d9dfb8' : '#c3cd9c')
  box('dat', 51, .04, 17, .6, -.01, 84, '#c9bf9c')
  doan([TAY, 92], [DONG, 92], .16, 1.3, 0, 'cu', XI)
  CHAN.push({ hinh: hinh([[TAY, 91.8], [DONG, 91.8], [DONG, 92.2], [TAY, 92.2]]) })
  // hai cây cảnh thấp hai bên đài
})
nhanBan(gMo, [...khuMoTrong()], { bong: !NHE, o: 24 })
function khuMoTrong () { const l = []; K(MN, 122, () => { for (const k of KHU) l.push(...khuMo(k)) }); return l }

// ---------- cây cối ----------
const cay = (k, x, z, s) => { ins('cay_' + k, TM(N(x, 0, z), r() * 7, [s, s * rg(.92, 1.1), s])); const p = N(x, 0, z); CHAN.push({ x: p.x, z: p.z, r: .28 }) }
for (const [k, x, z, s] of [['phuong', -15, -5.6, .85], ['xoai', -22.4, 3.4, .95], ['bang', -22.6, 13, .8], ['xoai', -22.4, 26, .9], ['lon', -8, 43.6, .72], ['lon', 7.4, 43, .78], ['nho', -15.6, 44.5, 1], ['xoai', 22.6, 9, .8], ['bang', 23, 20, .8], ['nho', 16.4, 42.5, 1], ['phuong', 10, -5.4, .72], ['phuong', 21, -5.2, .75]]) cay(k, x, z, s)
// vành cây phía đông, ngăn với khu sân bóng
for (let i = 0; i < 13; i++) cay(ch(['lon', 'xoai', 'lon', 'phuong']), rg(29.5, 33), 2 + i * 7.2, rg(.85, 1.1))
for (let i = 0; i < 5; i++) cay(ch(['lon', 'xoai']), -20 + i * 10, 97 + rg(-2, 2), rg(.9, 1.15))
// cau vua hai bên cổng
for (const [x, z] of [[-19.5, -9.2], [-15.5, -9], [-12.2, -9.3], [-22.8, -5.8], [8.6, -9.3], [13, -5.2]]) { ins('cau', TM(N(x, 0, z), r() * 6, [1.75, 1.3, 1.75])); const p = N(x, 0, z); CHAN.push({ x: p.x, z: p.z, r: .3 }) }
// hàng trắc bách diệp dọc tường tây, vài cây quanh đài và khu mộ
{
  const l = []
  for (let z = 6; z < 91; z += 3.1) l.push(dat(TAY + 1.5 + rg(-.2, .2), 0, z + rg(-.4, .4), r() * 6, [1, rg(.8, 1.15), 1]))
  for (const [x, z] of [[-6.4, 56], [6.3, 54.4], [-6.2, 62], [6.4, 62.5], [-3.6, 35.4], [3.6, 35.4]]) l.push(dat(x, 0, z, r() * 6, [.7, .62, .7]))
  for (let z = 52; z < 76; z += 4) l.push(dat(DONG - 1.6, 0, z, r() * 6, [.9, rg(.7, .95), .9]))
  nhanBan(gTung, l)
}
// bụi dâm bụt cắt tròn dọc đường, từ nghĩa trang qua hết cửa ủy ban
{
  const l = []
  for (const x of [-22, -19, -16, -13]) l.push([x, 1])
  for (let x = .8; x < 25; x += 3.35) l.push([x, rg(.92, 1.08)])
  nhanBan(gBuiTron, l.map(([x, s]) => dat(x, .02, -9.2, r() * 6, [s, s * rg(.9, 1.02), s])))
}
// chậu cúc vàng dọc lối đi và trước đài
{
  const l = []
  for (let i = 0; i < 9; i++) for (const s of [-1, 1]) l.push(dat(s * 1.8, .05, 1.6 + i * 3.9, r() * 6, 1.05))
  for (let i = 0; i < 5; i++) for (const s of [-1, 1]) l.push(dat(s * (2 + i * .62), .19, DAI_Z - 3.85, r() * 6, 1))
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) l.push(dat(s * (3.9 + i * .3), .37, DAI_Z - 1.4 + i * 1.3, r() * 6, 1.1))
  for (const m of [].concat(nhanBan(gCuc, l, { o: 40 }) || [])) m.userData.khongChan = true // chậu thấp sát bờ kè, đi lướt qua được
}

// ---------- căn nhà cấp bốn cũ và ruộng ở góc tây ----------
K(MN, 21, () => {
  const x = -30, z = -7.2
  box('cu', 6.4, 2.5, 3.6, x, 1.25, z, '#b08f5c')
  box('cu', 7, .18, 4.3, x, 2.58, z, '#6f6a60')
  bienCho(x + .3, 1.75, z - 1.83, 2.6, 1.1, PI, { nen: '#16205c', chu: 'NỘI THẤT', phu: 'Giường tủ, bàn ghế, rèm cửa', mau: '#ffe03a', mau2: '#ffffff' })
  bienCho(x - 3.23, 1.75, z - .4, 2.2, 1.1, -PI / 2, { nen: '#16205c', chu: 'NỘI THẤT', phu: 'Giường tủ, bàn ghế, rèm cửa', mau: '#ffe03a', mau2: '#ffffff' })
  bienCho(x + 2.5, 1.5, z - 2.6, 1.7, 1.9, PI, { nen: '#e4e8ea', vach: '#4b78b0' })
  for (const s of [-1, 1]) limb('kim', V(x + 2.5 + s * .7, 0, z - 2.55), V(x + 2.5 + s * .7, 2.4, z - 2.55), .03, .03, '#7b8286', 4)
  add('chop', new T.PlaneGeometry(.8, .9).rotateY(PI).translate(x - 2.2, 1.5, z - 1.82), '#c9c2ae', 1)
})
KHONG_CHAN.push((() => { const p = N(0, 0, -.8); return { x0: p.x - 1.4, z0: p.z - 1.4, x1: p.x + 1.4, z1: p.z + 1.4 } })())
NOI_THEM.push({ ten: 'Nghĩa trang liệt sĩ', s: 1301.5, d: 4.2, y: -78, nhom: 'Đường Chợ Gạo' })
