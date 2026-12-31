// Đường đêm ra chợ Viềng: một quãng quốc lộ giữa đồng, nhà lác đác, quán ven đường, ánh chợ hắt lên ở cuối. Rút gọn, không theo từng khúc cua thật.
import * as T from 'three'
import * as D from './main.js'
import { dangKy, boKhu } from './khu_vuc.js'
import { Xay, van, BIEN, ngau } from './c17_xay.js'
import { DANG } from './c17_cho.js'
const PI = Math.PI, XA = 1392, XB = 912
// đường: l = 0 ở đầu xa (đông), l = dai ở cửa chợ (tây)
const diem = x => { const t = (x - XB) / (XA - XB); return 580 + 11 * (1 - Math.cos(2 * PI * t)) * (.5 + .5 * t) }
const MOC = []; { let l = 0, px = XA, pz = diem(XA); for (let x = XA; x >= XB; x -= 2) { const z = diem(x); l += Math.hypot(x - px, z - pz); MOC.push([l, x, z]); px = x; pz = z } }
const O_ = { x: 0, z: 0, w: 0 }
export const DEM = { dai: MOC[MOC.length - 1][0], rong: [-3.35, 3.35], tai(l) {
  const q = Math.max(0, Math.min(DEM.dai - .01, l)); let a = 0, b = MOC.length - 1; while (b - a > 1) { const m = a + b >> 1; if (MOC[m][0] <= q) a = m; else b = m }
  const A = MOC[a], B = MOC[b], u = (q - A[0]) / (B[0] - A[0] || 1), C = MOC[Math.min(MOC.length - 1, b + 2)], E = MOC[Math.max(0, a - 2)], dx = C[1] - E[1], dz = C[2] - E[2]
  O_.x = A[1] + (B[1] - A[1]) * u; O_.z = A[2] + (B[2] - A[2]) * u; O_.w = Math.atan2(-dx, -dz); return O_
} }
export const DEM_VE = { dai: DEM.dai, rong: DEM.rong, tai(l) { const q = DEM.tai(DEM.dai - l); q.w += PI; return q } }
// đường làng: đi theo tuyến 1 từ xóm Cuối về phía ngã tư
export const lang = (s0, s1) => ({ dai: Math.abs(s1 - s0), rong: [-1.7, 1.7], tai(l) { const h = s1 > s0 ? 1 : -1, [p, t] = D.at(s0 + h * l); O_.x = p.x; O_.z = p.z; O_.w = Math.atan2(-t.x * h, -t.z * h); return O_ } })

const tao = function* (khu) {
  const { m, s } = van(), R = ngau(611), S = new Xay(), DEN = [], KH = [], QS = []; let b = null
  const den = (x, y, z, mau, manh, r) => { DEN.push([x, y, z, ...mau, manh]); S.cau(x, y, z, r, new T.Color(...mau.map(v => Math.min(1, v * 1.15))), [1, .7, 1], 6); QS.push([x, y, z, ...mau, r > .1 ? 1.3 : .8, 0]) }
  const nhua = '#4a4c50', le = '#6e6a50'
  for (let i = 0; i < 6; i++) {
    b = new Xay(); KH.push(b); const l0 = i * DEM.dai / 6, l1 = (i + 1) * DEM.dai / 6, n = 20, P = []
    for (let j = 0; j <= n; j++) { const l = l0 + (l1 - l0) * j / n, q = DEM.tai(l), c = Math.cos(q.w), e = -Math.sin(q.w); P.push(r => [q0.x + c * r, 0, q0.z + e * r]); const q0 = { x: q.x, z: q.z } }
    const dai = (a, c, y, mau, o = 'trang') => { for (let j = 0; j < n; j++) { const A = P[j](a), B = P[j](c), E = P[j + 1](c), F = P[j + 1](a); for (const v of [A, B, E, F]) v[1] = y; b.tam(A, B, E, F, mau, o) } }
    for (const [a, c] of [[-4, -2], [-2, 0], [0, 2], [2, 4]]) dai(a, c, .025, nhua); dai(-6.2, -4, .015, le, 'dat'); dai(4, 6.2, .015, le, 'dat'); dai(-3.85, -3.72, .032, '#d8d8d0'); dai(3.72, 3.85, .032, '#d8d8d0')
    for (let l = l0; l < l1; l += 6) { const q = DEM.tai(l), dx = -Math.sin(q.w), dz = -Math.cos(q.w), rx = -dz, rz = dx, x = q.x, z = q.z; b.tam([x - rx * .07, .034, z - rz * .07], [x + rx * .07, .034, z + rz * .07], [x + rx * .07 + dx * 2.6, .034, z + rz * .07 + dz * 2.6], [x - rx * .07 + dx * 2.6, .034, z - rz * .07 + dz * 2.6], '#e8e0c0') }
    // ven đường: cột đèn, cột mốc, hàng cây, nhà sáng cửa
    const ven = (l, r) => { const q = DEM.tai(l); return [q.x + Math.cos(q.w) * r, q.z - Math.sin(q.w) * r, q.w] }
    for (let l = l0 + 18; l < l1; l += 40) { const e = Math.round(l / 40) % 2 ? 1 : -1, [x, z, w] = ven(l, e * 5.6); b.ong([x, 0, z], [x, 6.4, z], .1, .07, '#b8b4a8', 5); const [x2, z2] = ven(l, e * 4); b.ong([x, 6.3, z], [x2, 6.7, z2], .045, .04, '#b8b4a8', 4); if ((i * 3 + e) % 4 !== 0) den(x2, 6.6, z2, [1, .84, .6], 9, .13) }
    for (let l = l0 + 5; l < l1; l += R.r(8, 15)) for (const e of [-1, 1]) if (R() < .75) { const [x, z] = ven(l + R.r(-3, 3), e * R.r(7.5, 11)), h = R.r(3.4, 6.5); b.ong([x, 0, z], [x, h * .55, z], .13, .09, '#5a5046', 5); b.la(x, h * .34, z, h * .72, h * .74, 'la', 3, '#8a9a78', R.r(0, 1)) }
    const so = i < 2 ? 2 : i < 4 ? 3 : 5; for (let j = 0; j < so; j++) { const e = R() < .5 ? -1 : 1, [x, z, w] = ven(l0 + (j + R.r(.3, .7)) * (l1 - l0) / so, e * R.r(13, 24)), rw = R.r(5, 8), h = R.r(3, 6.4); b.dat(x, 0, z, w + (e > 0 ? PI / 2 : -PI / 2) + PI, 1, () => { b.hop(rw, h, 6, 0, h / 2, 0, R.lay(['#c8b890', '#a8b8b0', '#c8a080']), 'trang'); b.tam([-rw / 2 + .3, .2, 3.03], [rw / 2 - .3, .2, 3.03], [rw / 2 - .3, Math.min(h, 3) - .2, 3.03], [-rw / 2 + .3, Math.min(h, 3) - .2, 3.03], '#fff', 'nha'); b.tam([-rw / 2 - .2, h, 3.2], [rw / 2 + .2, h, 3.2], [rw / 2, h + 1.3, 0], [-rw / 2, h + 1.3, 0], '#8a4a34'); b.tam([rw / 2 + .2, h, -3.2], [-rw / 2 - .2, h, -3.2], [-rw / 2, h + 1.3, 0], [rw / 2, h + 1.3, 0], '#8a4a34') }); den(x, 2.6, z - e * 3.6, [1, .8, .5], 3, .08) }
    // gần chợ: quán ven đường, người bán đứng dọc lề
    if (i >= 4) for (let l = l0 + 6; l < l1 - 6; l += i > 4 ? 11 : 19) for (const e of [-1, 1]) { if (R() < .25) continue; const [x, z, w] = ven(l, e * 7.4); b.dat(x, 0, z, w + (e > 0 ? -PI / 2 : PI / 2), 1, () => { for (const p of [-2, 2]) b.ong([p, 0, .9], [p, 2.6, .9], .035, .03, '#8a7a58', 4); b.bat([-2.2, 2.65, 1.2], [2.2, 2.65, 1.2], [2.2, 2.2, -1.4], [-2.2, 2.2, -1.4], R.lay(['#e8701e', '#2f5fae', '#fff']), R() < .4 ? 'sockx' : 'trang', 3, 2, .2); b.hop(3.6, .7, .9, 0, .35, 0, '#c8202a'); for (let j = 0; j < 8; j++) R() < .5 ? b.tien([[.1, 0], [.15, .12], [.11, .26]], -1.5 + j * .43, .7, R.r(-.2, .2), '#d29a38', 6, 'dan') : b.hop(.26, .2, .26, -1.5 + j * .43, .8, R.r(-.2, .2), '#fff', 'keo') }); const [xd, zd] = ven(l, e * 7.1); den(xd, 2.25, zd, R() < .5 ? [1, .96, .86] : [1, .72, .36], 2.8, .08) }
    yield
  }
  // đồng hai bên: ruộng ô, bờ cỏ
  { b = new Xay(); KH.push(b); for (let x = 900; x < 1520; x += 26) for (let z = 440; z < 730; z += 26) b.tam([x, -.05, z + 26], [x + 26, -.05, z + 26], [x + 26, -.05, z], [x, -.05, z], R.lay(['#2c3426', '#343a28', '#262e26', '#3a3c2c']), 'dat'); yield }
  // băng chào mừng chăng ngang đường, cột mốc cây số
  { b = KH[4]; const q = DEM.tai(DEM.dai * .74), x = q.x, z = q.z; for (const e of [-1, 1]) b.ong([x, 0, z + e * 5.4], [x, 7, z + e * 5.4], .07, .05, '#b8b4a8', 5); for (const e of [1, -1]) b.tam([x + e * .03, 5.3, z + e * 5.2], [x + e * .03, 5.3, z - e * 5.2], [x + e * .03, 7, z - e * 5.2], [x + e * .03, 7, z + e * 5.2], '#fff', BIEN.kinh); DEN.push([x + 3, 6, z, 1, .8, .6, 7]) }
  for (const b2 of KH) { const o = new T.Mesh(b2.gop(DEN, .008), m); o.userData.khongChan = true; khu.G.add(o); yield }
  { const o = new T.Mesh(S.gop([], 0), s); o.userData.khongChan = true; khu.G.add(o) } khu.den = DEN; khu.quang = QS
}
export const KHU_DEM = dangKy({ ma: 'vieng-duong', hop: [930, 560, 1400, 612], gan: 60, xa: 160, *dung(khu) { if (!DANG.mo) return; yield* tao(khu) } })
export const boDem = () => { if (KHU_DEM.G) boKhu(KHU_DEM); KHU_DEM.den = KHU_DEM.quang = null }
