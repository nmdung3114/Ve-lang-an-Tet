// Ba công trình dựng riêng của khu đô thị: MTA Building, Laptop NT (vào xem được), bi-a C4 (tầng 1 để xe, tầng 2 chơi).
// Theo ảnh: mặt tiền MTA (kính xanh, trụ hai bên, trán cong, cổng sắt, nhà phụ mái đỏ), mặt tiền Laptop NT (bậc thang bên phải, hộp biển tối, hai vách nhọn).
// Đoán: bên trong Laptop NT, phần sau các nhà, và toàn bộ quán C4 (chỉ biết tầng 1 để xe, tầng 2 đánh bi-a).
import * as D from './main.js'
import { NEN, CHAN } from './dang_ky.js'
import { mMin } from './c3_chung.js'
import { Gom2, Nen, khungNha, maTran } from './do_thi_hinh.js'
import { mKhu, mNha, layAnh, O } from './do_thi_ve.js'
import { MTA, NT, C4, ra, vao, vaoNha, trongNha } from './do_thi_so.js'
const { T, PI, V, K, box, SHOP, DENDUONG } = D
const mM = khungNha(MTA), mN = khungNha(NT), mC = khungNha(C4), KHO = 103
const chan = (mt, x0, x1, z0, z1) => CHAN.push({ hinh: [[x0, z0], [x1, z0], [x1, z1], [x0, z1]].map(([x, z]) => { const p = V(x, 0, z).applyMatrix4(mt); return [p.x, p.z] }) })
const hopBao = (mt, x0, x1, z0, z1) => { const P = [[x0, z0], [x1, z0], [x1, z1], [x0, z1]].map(([x, z]) => V(x, 0, z).applyMatrix4(mt)), X = P.map(p => p.x), Z = P.map(p => p.z); return { x0: Math.min(...X), x1: Math.max(...X), z0: Math.min(...Z), z1: Math.max(...Z) } }
const S_ = () => window.LANG && window.LANG.DTD ? window.LANG.DTD.S : null
const trongNguoi = (q, x, z) => vaoNha(q, ...vao(x, z))

// ===== C4 =====
export const T2 = 3.7, RC = 8.2, SC = 18.8, THANG = { x0: -9, x1: -2.5, z0: -8.2, z1: -6.7 }
export const BAN_BIA = [[-4, .6], [-4, 4.8], [-4, -3.6], [-9, .6], [-9, 4.8], [-9, -3.6], [-14, .6], [-14, 4.8]], CAO_BAN = .8
const COT_C4 = [[-6.6, -1.5], [-11.6, -1.5]]
export const khungC4 = mC
export const voC4 = () => {
  const c = '#e9e3d4', t = '#4a4f55'
  K(mC, KHO, () => {
    for (const z of [-8.3, 8.3]) box('tuong', SC + .2, 7.4, .2, -SC / 2, 3.7, z, c)
    box('tuong', .2, 7.4, 16.8, -SC - .1, 3.7, 0, c)
    box('gach', SC, .16, 14.9, -SC / 2, T2 - .08, .75, '#b9bcbc'); box('gach', SC - 9, .16, 1.5, -(SC + 9) / 2, T2 - .08, -7.45, '#b9bcbc'); box('gach', 2.5, .16, 1.5, -1.25, T2 - .08, -7.45, '#b9bcbc')
    box('via', 1.35, .16, 16.8, .67, T2 - .08, 0, '#c9c4b8'); box('via', SC, .1, 16.4, -SC / 2, .02, 0, '#a9a69e')
    for (const [x, z] of COT_C4) box('tuong', .34, 7.3, .34, x, 3.65, z, '#d8d2c4')
    for (const z of [-8.1, -2.7, 2.7, 8.1]) box('tuong', .4, T2 - .1, .4, -.25, (T2 - .1) / 2, z, t)
    box('tuong', .18, 1.15, 16.6, -.09, 6.85, 0, t); box('tuong', .18, .85, 13.7, -.09, T2 + .42, -1.35, t); box('tuong', .18, .85, 1.3, -.09, T2 + .42, 7.55, t)
    box('ton', SC + 1.4, .1, 17.4, -SC / 2 + .3, 7.5, 0, '#454952')
  })
  SHOP.push(V(-6.5, T2 + 3, 2.7).applyMatrix4(mC), V(-11.5, T2 + 3, 1.4).applyMatrix4(mC), V(-3, 2.9, 2).applyMatrix4(mC), V(-16, T2 + 2, -4).applyMatrix4(mC))
  let nho = 0
  NEN.push({ ...hopBao(mC, -SC, 1.35, -RC, RC), loai: 'gach', cao: (x, z) => {
    const s = S_(); if (!s) return null
    const [a, b] = trongNguoi(C4, x, z); if (a < -SC || a > 1.35 || Math.abs(b) > RC + .1) return null
    if (a > THANG.x0 && a < THANG.x1 && b < THANG.z1 + .1) return T2 * (THANG.x1 - a) / (THANG.x1 - THANG.x0)
    return s.y > 2 ? T2 : null
  } })
  camC4.push((x, z) => {
    const s = S_(); if (!s) return false
    const [a, b] = trongNguoi(C4, x, z); if (a < -SC || a > 1.6 || Math.abs(b) > RC + .1) return false
    const h2 = s.y > 2
    if (a > THANG.x0 - .1 && a < THANG.x1 - (h2 || s.y > .3 ? -.4 : .9) && b > -6.95 && b < -6.2) return true
    if (s.y > 2.6 && a > THANG.x1 - .15 && a < THANG.x1 + .4 && b < -6.2) return true
    if (!h2) return XE_C4.some(q => Math.abs(q[0] - a) < 1.05 && Math.abs(q[1] - b) < .5) || a > THANG.x0 - .1 && a < -6.2 && b < -6.2 && s.y < .5
    if (a > -.42 && a < .3 && !(b > 5.75 && b < 6.65)) return true
    if (a > .95 || a > 0 && Math.abs(b) > 7.9) return true
    if (a < -15 && b < -2.7 && !(a > -15.9 && b > -7.9 && a > -15.3)) return true
    return BAN_BIA.some(q => Math.abs(q[0] - a) < 1.72 && Math.abs(q[1] - b) < 1.08)
  })
}
const camC4 = [], XE_C4 = []; for (let j = 0; j < 9; j++) XE_C4.push(j < 5 ? [-2.6, 1.2 + j * 1.35] : [-6.2, 1.6 + (j - 5) * 1.5])
export { XE_C4 }
// mặt tiền và tầng 1
export const bidaC4 = (P, S) => {
  const g = new Gom2(), t = '#3a3f45', y = T2
  // khung kính tầng 2, lan can ban công
  for (let z = -8.2; z <= 8.21; z += 1.36) g.h(-.12, 0, y + .85, 6.3, z - .035, z + .035, t); g.h(-.12, 0, y + 1.9, y + 1.96, -8.2, 5.5, t); g.h(-.16, .02, y + .82, y + .9, -8.2, 5.5, '#d8d2c4')
  g.h(-.1, 0, y, 6.3, 5.44, 5.52, t); g.h(-.1, 0, y, 6.3, 6.88, 6.96, t)
  for (const q of [.95, .55, .2]) g.h(1.24, 1.29, y + q, y + q + .05, -8.35, 8.35, '#c9ced2'); for (let z = -8.35; z <= 8.36; z += 1.19) g.h(1.23, 1.3, y, y + 1, z - .03, z + .03, '#c9ced2'); for (const z of [-8.35, 8.35]) for (const q of [.95, .55, .2]) g.h(0, 1.26, y + q, y + q + .05, z - .03, z + .03, '#c9ced2')
  // mái hiên tầng 1, bậc lên, trần đèn tầng 1
  g.h(0, .12, 3.05, 3.55, -8.4, 8.4, '#5b2018'); for (const z of [-5.4, 0, 5.4]) for (const x of [-3, -9]) { g.h(x - .6, x + .6, 3.46, 3.53, z - .07, z + .07, '#fff6e0', [1, 0, .35]) }
  for (let i = 0; i < 22; i++) { const x = THANG.x1 - i * .2955, h = T2 * (i + 1) / 22; g.h(x - .3, x, h - .17, h, THANG.z0, THANG.z1, i % 2 ? '#8d6a48' : '#94704c'); g.h(x - .3, x - .26, h - .2, h - .02, THANG.z0, THANG.z1, '#d8d0c0') }
  g.hai([[THANG.x1 + .05, .25, THANG.z1], [THANG.x0, T2 - .02, THANG.z1], [THANG.x0, T2 - .36, THANG.z1], [THANG.x1, 0, THANG.z1]], g.tr, '#4a4f55')
  for (let i = 0; i <= 11; i++) { const x = THANG.x1 - i * .59, h = T2 * i / 11; g.h(x - .018, x + .018, h, h + .92, THANG.z1 - .02, THANG.z1 + .02, '#c9ced2', undefined, 'dn') } g.ong([THANG.x1, .95, THANG.z1], [THANG.x0, T2 + .95, THANG.z1], .03, .03, '#8d3a24', 6)
  // vách kho cuối tầng 1, thùng chai, bảng nhắc
  g.h(-SC + .02, -SC + 3, 0, 3.4, -3.2, -3.05, '#d9d2c0'); g.h(-SC + 2.9, -SC + 3, 0, 3.4, -8.2, -3.05, '#d9d2c0'); for (let i = 0; i < 6; i++) g.h(-SC + .3 + (i % 3) * .62, -SC + .82 + (i % 3) * .62, (i / 3 | 0) * .34, (i / 3 | 0) * .34 + .3, -2.7, -2.3, ['#c8281c', '#e2b21c', '#2f62b4'][i % 3])
  P.nhan(g, mC)
  const q = new Gom2(O.trang); q.h(-.02, .1, 6.28, 7.42, -3.75, 3.75, '#15201c', undefined, 's'); q.tam(.11, 6.32, 7.38, -3.65, 3.65, O.c4, '#fff', [1, 0, .22]); q.tam(.13, 3.09, 3.51, -1.8, 1.8, O.c4, '#fff', [.8, 0, .1])
  { const z = -8.15, x0 = .15; q.h(x0, 1.5, 5.3, 5.34, z - .02, z + .02, '#444'); q.mat([[.35, 4.95, z + .04], [1.5, 4.95, z + .04], [1.5, 5.29, z + .04], [.35, 5.29, z + .04]], O.c4, '#fff', [.9, 0, .15]); q.mat([[1.5, 4.95, z - .04], [.35, 4.95, z - .04], [.35, 5.29, z - .04], [1.5, 5.29, z - .04]], O.c4, '#fff', [.9, 0, .15]) }
  for (const s of [-1, 1]) q.tam(-SC + .02, 1.3, 2.9, 3 + s * 2 - .55, 3 + s * 2 + .55, O.ao(s > 0 ? 0 : 5), '#fff', [.2, 0, 0])
  // kính tầng 2 nhìn từ xa: hắt sáng nhẹ khi tối
  S.nhan(q, mC)
}
// một bàn bi-a: mặt nỉ ở y = 0, dọc theo x
export const LEN_BAN = { ni: '#12805a', go: '#5a2f1a' }
const banBi = (g, ky) => {
  const A = 1.27, B = .635, go = LEN_BAN.go, ni = LEN_BAN.ni, y1 = .037, W1 = .16, lg = .078, lb = .064, d2 = '#0a0a0a'
  g.mat([[-A - .06, 0, B + .06], [A + .06, 0, B + .06], [A + .06, 0, -B - .06], [-A - .06, 0, -B - .06]], g.tr, ni, [.18, 0, 0])
  // băng: mép nỉ vát, mặt gỗ
  const bang = (ax, az, bx, bz, nx, nz) => { const c = .05, m = [[ax, y1 * .72, az], [bx, y1 * .72, bz], [bx + nx * c, y1, bz + nz * c], [ax + nx * c, y1, az + nz * c]], u = [[ax + nx * .012, 0, az + nz * .012], [bx + nx * .012, 0, bz + nz * .012], [bx, y1 * .72, bz], [ax, y1 * .72, az]]; g.mat(m, g.tr, '#17946a', [.18, 0, 0]); g.mat(u, g.tr, '#0c5c40', [.18, 0, 0]) }
  for (const s of [-1, 1]) { for (const [a, b] of [[-A + lg, -lb], [lb, A - lg]]) s > 0 ? bang(b, B, a, B, 0, 1) : bang(a, -B, b, -B, 0, -1); s > 0 ? bang(A, -B + lg, A, B - lg, 1, 0) : bang(-A, B - lg, -A, -B + lg, -1, 0) }
  for (const s of [-1, 1]) { for (const [a, b] of [[-A + .02, -.075], [.075, A - .02]]) g.h(a, b, -.1, y1 + .004, s > 0 ? B + .05 : -B - W1, s > 0 ? B + W1 : -B - .05, go, [.18, 0, 0]); g.h(s > 0 ? A + .05 : -A - W1, s > 0 ? A + W1 : -A - .05, -.1, y1 + .004, -B + .02, B - .02, go, [.18, 0, 0]) }
  g.h(-.08, .08, -.1, y1, B + .1, B + W1, '#c2a35a'); g.h(-.08, .08, -.1, y1, -B - W1, -B - .1, '#c2a35a')
  for (const i of [-1, 1]) for (const j of [-1, 1]) { g.h(i > 0 ? A + .09 : -A - W1, i > 0 ? A + W1 : -A - .09, -.1, y1, j > 0 ? B - .03 : -B - W1, j > 0 ? B + W1 : -B + .03, '#c2a35a'); g.h(i > 0 ? A - .03 : -A - W1, i > 0 ? A + W1 : -A + .03, -.1, y1, j > 0 ? B + .09 : -B - W1, j > 0 ? B + W1 : -B - .09, '#c2a35a') }
  const lo = (x, z, r) => { const n = ky ? 16 : 8; for (let i = 0; i < n; i++) { const a = i / n * 2 * PI, b = (i + 1) / n * 2 * PI, p = (t, k, y) => [x + Math.cos(t) * r * k, y, z - Math.sin(t) * r * k]; g.mat([[x, .003, z], p(a, 1, .003), p(b, 1, .003), p(b, 1, .003)], g.tr, d2); if (ky) { const xa = Math.cos((a + b) / 2) * (x ? Math.sign(x) : 0) - Math.sin((a + b) / 2) * Math.sign(z); if (xa > (x ? .1 : .25)) { g.mat([p(a, 1.02, .001), p(b, 1.02, .001), p(b, 1.02, y1 + .002), p(a, 1.02, y1 + .002)].reverse(), g.tr, '#1c1512'); g.mat([p(a, 1.02, y1 + .006), p(a, 1.3, y1 + .006), p(b, 1.3, y1 + .006), p(b, 1.02, y1 + .006)], g.tr, '#241c18') } } } }
  for (const i of [-1, 1]) for (const j of [-1, 1]) lo(i * (A + .021), j * (B + .021), .066); for (const j of [-1, 1]) lo(0, j * (B + .046), .06)
  if (ky) { for (const i of [-3, -2, -1, 1, 2, 3]) for (const j of [-1, 1]) g.h(i * A / 4 - .008, i * A / 4 + .008, y1 + .004, y1 + .0055, j * (B + .105) - .008, j * (B + .105) + .008, '#efe6cc', undefined, 'd'); for (const i of [-1, 0, 1]) for (const j of [-1, 1]) g.h(j * (A + .105) - .008, j * (A + .105) + .008, y1 + .004, y1 + .0055, i * B / 2 - .008, i * B / 2 + .008, '#efe6cc', undefined, 'd'); g.h(-A / 2 - .002, -A / 2 + .002, .0004, .001, -B, B, '#2f9a74', undefined, 'dpqts') }
  g.h(-A - .1, A + .1, -.3, -.1, -B - .1, B + .1, '#4a2614'); g.h(-A - .13, A + .13, -.13, -.1, -B - .13, B + .13, '#7a4a2a')
  for (const x of [-A + .12, A - .12]) for (const z of [-B + .08, B - .08]) { g.ong([x, -CAO_BAN + .06, z], [x, -.3, z], .055, .085, '#4a2614', ky ? 10 : 6); g.ong([x, -CAO_BAN, z], [x, -CAO_BAN + .06, z], .08, .07, '#c2a35a', ky ? 10 : 6) }
}
const MAUBI = ['#f8f6ee', '#f2c61f', '#2356b8', '#d0271d', '#4b2a7a', '#e8701c', '#1c7a3c', '#7a1d1d', '#141414']
export const trongC4 = function* (khu) {
  const P = new Nen, S = new Nen, y = T2 + CAO_BAN
  for (let i = 0; i < BAN_BIA.length; i++) {
    const [x, z] = BAN_BIA[i], g = new Gom2(); banBi(g, !i); const m = maTran(x, y, z)
    if (i) { let h = i * 37; const R = () => (h = h * 16807 % 2147483647) / 2147483647; for (let j = 0; j < (i === 5 || i === 6 ? 0 : 9); j++) g.cau(R() * 2.2 - 1.1, .0286, R() * 1.1 - .55, .0286, MAUBI[j], undefined, 7, 5) }
    P.nhan(g, m)
    // đèn thả ba chao
    const d = new Gom2(); d.h(-.82, .82, 1.12, 1.15, -.015, .015, '#c2a35a'); for (const s of [-.7, .7]) d.h(s - .008, s + .008, 1.15, 2.5, -.008, .008, '#2a2a2a', undefined, 'dn')
    for (const s of [-.62, 0, .62]) { d.ong([s, .86, 0], [s, 1.08, 0], .21, .06, '#0f5a40', i ? 9 : 14); d.ong([s, .865, 0], [s, 1.07, 0], .2, .05, '#fff2d0', i ? 9 : 14, [.7, 0, .5]); for (let k = 0; k < 8; k++) { const a = k * PI / 4, b = a + PI / 4; d.mat([[s, .9, 0], [s + Math.cos(b) * .19, .9, Math.sin(b) * .19], [s + Math.cos(a) * .19, .9, Math.sin(a) * .19], [s + Math.cos(a) * .19, .9, Math.sin(a) * .19]].reverse(), d.tr, '#fff6e0', [1, 0, 1]); d.mat([[s, .9, 0], [s + Math.cos(b) * .19, .9, Math.sin(b) * .19], [s + Math.cos(a) * .19, .9, Math.sin(a) * .19], [s + Math.cos(a) * .19, .9, Math.sin(a) * .19]], d.tr, '#fff6e0', [1, 0, 1]) } }
    if (i) P.nhan(d, m); else { const q = new Nen; q.nhan(d, m); khu.den = q.hinh(mNha); khu.den.applyMatrix4(mC) }
    yield
  }
  const g = new Gom2(), q = new Gom2(O.trang)
  // mặt sàn gạch tầng 2: sáng theo đèn thả khi trời tối
  { const y = T2 + .003, san = (x0, x1, z0, z1, c, h = 0) => g.mat([[x0, y + h, z1], [x1, y + h, z1], [x1, y + h, z0], [x0, y + h, z0]], g.tr, c, [.18, 0, 0]); san(-SC, 0, THANG.z1, RC, '#a9acad'); san(-SC, THANG.x0, -RC, THANG.z1, '#a9acad'); san(THANG.x1, 0, -RC, THANG.z1, '#a9acad'); for (let x = -SC + .6; x < 0; x += .6) san(x - .008, x + .008, x > THANG.x0 && x < THANG.x1 ? THANG.z1 : -RC, RC, '#7c8082', .002); for (let z = THANG.z1 + .3; z < RC; z += .6) san(-SC, 0, z - .008, z + .008, '#7c8082', .002) }
  // trần thạch cao, dải đèn, gờ chân tường, vách gỗ thấp
  g.mat([[-SC, 7.08, -RC], [0, 7.08, -RC], [0, 7.08, RC], [-SC, 7.08, RC]], g.tr, '#e6e2d8', [.12, 0, .3]); for (let i = 1; i < 9; i++) g.h(-SC + i * 2.1 - .02, -SC + i * 2.1 + .02, 7.05, 7.075, -RC, RC, '#c9c4b8', undefined, 'n'); for (const z of [-5.6, -1.4, 2.7, 7]) for (const x of [-4, -9.4, -14.6]) g.h(x - .6, x + .6, 7.03, 7.07, z - .06, z + .06, '#fff8ea', [1, 0, .8], 'n')
  for (const s of [-1, 1]) { g.h(-SC, 0, T2, T2 + 1.05, s > 0 ? RC - .05 : -RC, s > 0 ? RC : -RC + .05, '#5f3b22', undefined, s > 0 ? 'dp' : 'dq'); g.h(-SC, 0, T2 + 1.05, T2 + 1.11, s > 0 ? RC - .08 : -RC, s > 0 ? RC : -RC + .08, '#8a5a34') } g.h(-SC, -SC + .05, T2, T2 + 1.05, -RC, RC, '#5f3b22')
  // tường trong quét xanh rêu phía trên
  for (const s of [-1, 1]) { const z = s * (RC - .02), P4 = [[-SC, T2 + 1.11, z], [-.2, T2 + 1.11, z], [-.2, 7.08, z], [-SC, 7.08, z]]; g.mat(s < 0 ? P4 : [P4[1], P4[0], P4[3], P4[2]], g.tr, '#b9cdbb') } g.tam(-SC + .02, T2 + 1.11, 7.08, -RC, RC, g.tr, '#b9cdbb')
  // tay vịn quanh lỗ thang
  for (const h of [.5, .95]) { g.h(THANG.x0, THANG.x1 + .05, T2 + h, T2 + h + .045, THANG.z1 - .02, THANG.z1 + .03, '#8d3a24'); g.h(THANG.x1, THANG.x1 + .05, T2 + h, T2 + h + .045, THANG.z0, THANG.z1, '#8d3a24') } for (let i = 0; i <= 12; i++) { const x = THANG.x0 + i * .54; g.h(x - .015, x + .015, T2, T2 + .95, THANG.z1 - .01, THANG.z1 + .02, '#c9ced2', undefined, 'dn') }
  // giá cơ
  for (const x of [-3, -7, -12.5]) { const z = RC - .1; g.h(x - .7, x + .7, T2 + .55, T2 + .63, z - .16, z, '#6a3a1e'); g.h(x - .7, x + .7, T2 + 1.62, T2 + 1.7, z - .12, z, '#6a3a1e'); for (let j = 0; j < 8; j++) { const a = x - .56 + j * .16; g.ong([a, T2 + .6, z - .09], [a, T2 + 1.4, z - .06], .015, .011, ['#7a1d14', '#23262b', '#2a4a7a', '#5a3a1e'][j % 4], 5); g.ong([a, T2 + 1.4, z - .06], [a, T2 + 2.05, z - .05], .011, .006, '#e6c98f', 5) } }
  // quầy nước, tủ kính, ghế cao, ghế băng chờ
  g.h(-15.6, -15.1, T2, T2 + 1.08, -7.9, -3.2, '#6a3a1e'); g.h(-15.7, -15, T2 + 1.08, T2 + 1.14, -7.95, -3.15, '#d9d2c4'); g.h(-SC + .1, -15.6, T2 + 1.08, T2 + 1.14, -3.7, -3.15, '#d9d2c4'); g.h(-SC + .1, -15.6, T2, T2 + 1.08, -3.65, -3.2, '#6a3a1e'); g.h(-SC + .1, -SC + .75, T2, T2 + 2.05, -7.6, -4.4, '#2a3036'); q.tam(-SC + .77, T2 + .1, T2 + 1.95, -7.5, -4.5, O.tu, '#fff', [.6, 0, .55])
  for (const z of [-7, -5.9, -4.8]) { g.ong([-14.5, T2, z], [-14.5, T2 + .72, z], .03, .03, '#9aa0a4', 6); g.ong([-14.5, T2, z], [-14.5, T2 + .03, z], .19, .17, '#9aa0a4', 9, undefined, true); g.ong([-14.5, T2 + .72, z], [-14.5, T2 + .79, z], .18, .18, '#7a1d14', 10, undefined, true) }
  for (let i = 0; i < 5; i++) { const z = -7.6 + i * .33; g.ong([-15.35, T2 + 1.14, z], [-15.35, T2 + 1.34, z], .035, .035, ['#c8281c', '#e8861c', '#2f8a3c', '#5a2a14', '#d8c23a'][i], 7, undefined, true); g.ong([-15.35, T2 + 1.34, z], [-15.35, T2 + 1.4, z], .014, .014, '#e8e2d0', 5, undefined, true) } g.h(-15.5, -15.2, T2 + 1.14, T2 + 1.42, -4.3, -3.95, '#2b3036')
  for (const x of [-5.6, -10.8]) { g.h(x - .85, x + .85, T2 + .4, T2 + .47, RC - .55, RC - .12, '#7a1d14'); for (const a of [-.75, .75]) g.h(x + a - .03, x + a + .03, T2, T2 + .4, RC - .5, RC - .16, '#2a2a2a') }
  // bảng giá, bảng điểm, tranh, đồng hồ, điều hoà, đèn lồng Tết
  q.tam(-SC + .1, T2 + 2.25, T2 + 3.2, -6.7, -5.4, O.gia, '#fff', [.4, 0, .15]); const treo = (x, y0, w, h, s, r) => { const z = s * (RC - .06), P4 = s > 0 ? [[x + w / 2, y0, z], [x - w / 2, y0, z], [x - w / 2, y0 + h, z], [x + w / 2, y0 + h, z]] : [[x - w / 2, y0, z], [x + w / 2, y0, z], [x + w / 2, y0 + h, z], [x - w / 2, y0 + h, z]]; q.mat(P4, r, '#fff', [.25, 0, 0]) }
  treo(-5, T2 + 1.75, 1.1, .8, 1, O.diem); treo(-9.4, T2 + 1.75, 1.1, .8, 1, O.diem); treo(-14.6, T2 + 1.75, 1.1, .8, 1, O.diem); treo(-1.4, T2 + 1.5, .8, 1.15, 1, O.ao(1)); treo(-10.4, T2 + 1.6, .8, 1.15, -1, O.ao(0)); treo(-11.6, T2 + 1.6, .8, 1.15, -1, O.ao(3)); treo(-12.8, T2 + 1.6, .8, 1.15, -1, O.ao(4)); treo(-5.6, T2 + 1.9, .8, 1.15, -1, O.ao(2)); treo(-1.2, T2 + 1.6, .8, 1.15, -1, O.ao(5)); q.tam(-SC + .07, T2 + 2.4, T2 + 2.85, 1.2, 1.65, O.dong, '#fff', [.3, 0, 0]); q.tam(-SC + .07, T2 + 1.4, T2 + 3, 3, 4.2, O.ao(0), '#fff', [.25, 0, 0])
  for (const z of [-1, 6.4]) { g.h(-SC + .02, -SC + .3, T2 + 2.75, T2 + 3.08, z - .5, z + .5, '#f2f2ee'); g.h(-SC + .3, -SC + .31, T2 + 2.79, T2 + 2.83, z - .44, z + .44, '#8a9096') }
  for (const [x, z] of [[-6.5, -3.4], [-6.5, 2.8], [-11.6, 2.8], [-1.2, -5.4]]) { g.cau(x, 6.5, z, .2, '#d9241a', [.55, 0, .12], 9, 6, .86); g.ong([x, 6.68, z], [x, 7.08, z], .008, .008, '#c98d2a', 4); g.ong([x, 6.12, z], [x, 6.33, z], .02, .03, '#e8b23a', 5) }
  P.nhan(g, null); S.nhan(q, null); yield
  // khách: hai người đánh bàn bên, một người ngồi chờ, chủ quán
  const N = [[-10.9, 2.6, 2.6, 0, { ao: '#2c4a86', nam: 1 }], [-7.1, 3, -2.3, 0, { ao: '#7a2a22' }], [-10.9, 7.72, PI, 1, { ao: '#3a4a3a' }], [-5.4, 7.72, PI, 1, { nu: 1, ao: '#d8a23a' }], [-16.6, -5.4, PI / 2, 0, { nu: 1, ao: '#b8322c' }], [-14.3, -1.6, 2, 0, { ao: '#e2ddd0' }], [-11.9, -2.3, 1.2, 0, { ao: '#23262b' }]], ds = []
  for (const [x, z, w, ng, o] of N) for (const e of D.mau1Xa(() => D.nguoi(0, 0, 0, { ...o, ngoi: ng }))) { e.deleteAttribute('uv'); e.applyMatrix4(maTran(x, T2 + (ng ? .02 : 0), z, w)); ds.push(e) }
  mMin.userData.chung = true; const n = new T.Mesh(D.mergeGeometries(ds), mMin); n.userData.khongChan = true; n.castShadow = false
  // cơ dựng cạnh người
  yield; const G = new T.Group(); for (const m of [P.hinh(mNha, { bong: false }), S.hinh(mKhu(), { bong: false }), n]) G.add(m); G.applyMatrix4(mC); khu.G.add(G, khu.den); C4_KHU.v = khu; yield
}
export const C4_KHU = { v: null }

// ===== MTA Building =====
const HM = 19.5
{
  K(mM, KHO, () => { box('tuong', 17, HM, 18.6, -8.55, HM / 2, 0, '#c9c9c6'); box('ton', 13, 3.4, 15.6, -4, 1.7, 19.2, '#33363d'); box('tuong', 12.6, 3.1, 9, -4, 4.95, 22.4, '#e2dcc8') })
  chan(mM, 3.6, 4.1, -9.6, -2.7); chan(mM, 3.6, 4.1, 5.3, 9.8); chan(mM, 2, 4, 4.6, 5.2); for (const z of [7.9, -9.7]) chan(mM, 5.9, 7.1, z - .7, z + .7)
  DENDUONG.push(V(3, 4.6, 1).applyMatrix4(mM))
}
export const mta = (P, S, da) => {
  const g = new Gom2(), q = new Gom2(O.trang), X = '#c6c6c3', X2 = '#d3d3d0', D2 = '#4b4f55'
  // trụ hai bên có gờ, đầu cột
  for (const s of [-1, 1]) { const a = s * 7.35, b = s * 9.5, z0 = Math.min(a, b), z1 = Math.max(a, b); g.h(-.1, .5, 0, 18.6, z0, z1, X); g.h(.5, .56, 5.4, 18.2, z0 + .3, z1 - .3, X2); for (const e of [.55, 1.05, 1.55]) g.h(.56, .59, 5.8, 17.8, z0 + e - .02, z0 + e + .02, '#a9a9a6'); g.h(-.1, .66, 18.2, 18.36, z0 - .06, z1 + .06, X2); g.h(-.1, .76, 18.36, 18.6, z0 - .12, z1 + .12, '#deded9'); for (let e = 0; e < 5; e++) g.h(-17, -16.9, 0, .1, 0, .1, X) }
  // vách kính, nẹp đứng nhô ra
  q.tam(.06, 5.4, 18.5, -7.3, 7.3, O.mta, '#fff', [.16, 0, .05]); for (let i = 0; i <= 11; i++) { const z = -7.3 + i * 14.6 / 11; g.h(.06, .2, 5.4, 18.5, z - .035, z + .035, '#d3d8dc') } for (const [z, a, b] of [[-6, 7, 12], [-3.4, 9, 16], [-.6, 6, 13], [2, 10, 17], [4.6, 7, 14]]) g.h(.06, .16, a, b, z - .02, z + .02, '#d3d8dc')
  // diềm sọc đứng và trán cong
  g.h(-.1, .8, 18.6, 18.85, -9.6, 9.6, '#deded9'); g.h(-.1, .5, 18.85, 20.5, -9.45, 9.45, X); for (let z = -9.2; z < 9.3; z += .4) g.h(.5, .56, 18.95, 20.4, z - .05, z + .05, '#b3b3b0'); g.h(-.1, .8, 20.5, 20.68, -9.65, 9.65, '#deded9')
  const cong = z => 20.68 + 1.35 * (1 - (z / 9.6) ** 2); for (let i = 0; i < 20; i++) { const a = -9.6 + i * .96, b = a + .96; for (const [x, s] of [[.4, 1], [-.1, -1]]) { const p = [[x, 20.68, b], [x, 20.68, a], [x, cong(a), a], [x, cong(b), b]]; g.mat(s > 0 ? p : [p[1], p[0], p[3], p[2]], g.tr, X) } g.mat([[.62, cong(b), b], [.62, cong(a), a], [-.2, cong(a), a], [-.2, cong(b), b]], g.tr, '#e2e2de'); g.mat([[.62, cong(b) - .22, b], [.62, cong(a) - .22, a], [.62, cong(a), a], [.62, cong(b), b]], g.tr, '#e2e2de') }
  // hông và sau: lưới cửa sổ
  for (const s of [-1, 1]) for (let t = 0; t < 5; t++) for (let x = -14.6; x < -2; x += 3.2) { const z = s * 9.3, y = 5.9 + t * 2.7, a = s > 0 ? z : z - .04; g.h(x - .7, x + .7, y, y + 1.5, a, a + .04, '#4f6a78'); g.h(x - .78, x + .78, y - .1, y, s > 0 ? z : z - .12, s > 0 ? z + .12 : z, X2) }
  // tầng trệt: mái hiên tôn xám có thanh chống, cửa cuốn, cửa kính tối, cửa sổ vòm xanh
  g.h(0, .4, 4.75, 5.4, -7.35, 7.35, '#dededb'); g.mat([[2.1, 4.2, 7.6], [2.1, 4.2, -7.6], [0, 4.72, -7.6], [0, 4.72, 7.6]], g.tr, '#6d7177'); g.mat([[0, 4.68, 7.6], [0, 4.68, -7.6], [2.1, 4.16, -7.6], [2.1, 4.16, 7.6]], g.tr, '#54585e'); g.h(2.06, 2.14, 4.02, 4.24, -7.6, 7.6, '#7c8187'); for (const z of [-6, -3, 0, 3, 6]) g.ong([.4, 5.3, z], [1.7, 4.36, z], .025, .025, D2, 5)
  g.tam(.04, 0, 3.9, -7.3, 7.3, g.tr, '#a9aaa8'); g.h(.02, .1, 0, 3.4, .1, 5.3, '#16181c'); g.h(.1, .16, 2.3, 3.4, .1, 5.3, '#8c7c74'); for (let y = 2.36; y < 3.4; y += .13) g.h(.16, .17, y, y + .02, .1, 5.3, '#6f625c'); g.h(.1, .14, 0, 2.3, 2.6, 2.68, '#5a6066'); g.h(.1, .13, .05, 2.25, .3, 2.5, '#2d5470', [.5, 0, 0])
  for (const z of [-5.4, -2.2]) { g.h(.04, .1, 1, 2.5, z - .75, z + .75, '#1a1d22'); for (let i = 0; i < 6; i++) { const a = PI * i / 6, b = PI * (i + 1) / 6; g.mat([[.1, 2.5, z], [.1, 2.5 + .75 * Math.sin(a), z - .75 * Math.cos(a) * -1], [.1, 2.5 + .75 * Math.sin(b), z + .75 * Math.cos(b)], [.1, 2.5 + .75 * Math.sin(b), z + .75 * Math.cos(b)]], g.tr, '#1a1d22') } for (const s of [-1, 1]) g.h(.1, .15, 1, 2.45, z + s * .56 - .19, z + s * .56 + .19, '#1f5c8a'); for (let i = -4; i < 5; i++) g.h(.12, .15, 1, 3.1 - Math.abs(i) * .06, z + i * .16 - .012, z + i * .16 + .012, '#23262b') }
  // hàng rào: tường trắng thấp, song sắt, trụ đầu cột, cổng mở
  const tru = z => { g.h(3.55, 4.15, 0, .35, z - .36, z + .36, '#e6e4de'); g.h(3.62, 4.08, .35, 2.7, z - .29, z + .29, '#f0efea'); g.h(4.08, 4.1, .6, 2.4, z - .17, z + .17, '#dcdad3'); g.h(3.54, 4.16, 2.7, 2.82, z - .37, z + .37, '#f6f5f0'); g.h(3.48, 4.22, 2.82, 3, z - .43, z + .43, '#e6e4de'); g.h(3.6, 4.1, 3, 3.12, z - .3, z + .3, '#f0efea') }
  const song = (x0, z0, x1, z1, y0, y1, m = '#1f2226') => { const l = Math.hypot(x1 - x0, z1 - z0), n = Math.round(l / .15), dx = (x1 - x0) / l, dz = (z1 - z0) / l; for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, z = z0 + (z1 - z0) * i / n; g.h(x - .011, x + .011, y0, y1 + (i % 2 ? .1 : 0), z - .011, z + .011, m, undefined, 'dn') } for (const y of [y0 + .06, (y0 + y1) / 2, y1 - .08]) g.ong([x0, y, z0], [x1, y, z1], .02, .02, m, 4) }
  for (const z of [9.3, 5.6, -3, -9.2]) tru(z); g.h(3.74, 3.98, 0, .85, -8.9, -3.3, '#eceae4'); g.h(3.7, 4.02, .85, .92, -8.9, -3.3, '#dedcd5'); song(3.86, -8.8, 3.86, -3.4, .92, 2.4); g.h(3.74, 3.98, 0, .85, 5.9, 9, '#eceae4'); song(3.86, 5.9, 3.86, 9, .92, 2.4); song(3.86, 5.2, 2, 4.8, .12, 2.5); song(3.9, -2.6, 4.5, 1.1, .12, 2.7); g.ong([4.1, .12, -.6], [4.36, 2.2, .3], .02, .02, '#1f2226', 4)
  // bồn cây có cọc chống trắng
  for (const z of [7.9, -9.7]) { for (const [a, b, c, d] of [[5.75, 7.25, z - .85, z - .7], [5.75, 7.25, z + .7, z + .85], [5.75, 5.9, z - .7, z + .7], [7.1, 7.25, z - .7, z + .7]]) g.h(a, b, 0, .32, c, d, '#b9b3a6'); for (const [a, b] of [[-.85, -.8], [.85, -.8], [-.85, .8], [.85, .8]]) g.ong([6.5 + a, .05, z + b], [6.5, 2.5, z], .03, .025, '#eef0ee', 5) }
  // nhà phụ: tôn xám dưới, tường kem trên, sân thượng mái tôn đỏ, bồn nước
  for (let z = 11.5; z < 27; z += .5) g.h(2.5, 2.54, .1, 3.3, z - .03, z + .03, '#262930'); g.h(2.5, 2.7, 3.35, 3.5, 11.3, 27.1, '#dcd6c4'); g.h(2.5, 2.56, 0, 2.6, 18.6, 24.4, '#15171b'); song(2.66, 18.7, 2.66, 24.3, .1, 2.5, '#5d646b'); g.mat([[3.2, 6.3, 18.2], [3.2, 6.3, 11.2], [-10.4, 6.9, 11.2], [-10.4, 6.9, 18.2]], g.tr, '#a83a30'); g.mat([[-10.4, 6.86, 18.2], [-10.4, 6.86, 11.2], [3.2, 6.26, 11.2], [3.2, 6.26, 18.2]], g.tr, '#7a4038'); g.h(3.14, 3.24, 6.08, 6.32, 11.2, 18.2, '#a83a30'); for (const [x, z] of [[2.6, 11.6], [-9.8, 11.6]]) g.h(x - .12, x + .12, 3.4, 6.4, z - .12, z + .12, '#d6d0be'); g.h(2.3, 2.42, 3.5, 4.4, 11.5, 17.8, '#dcd6c4'); g.ong([1.2, 4.6, 12.6], [1.2, 4.6, 14.2], .5, .5, '#c4ccd1', 10, undefined, true); g.ong([1.2, 4.6, 14.2], [1.2, 4.6, 12.6], .5, .5, '#c4ccd1', 10, undefined, true)
  g.tam(2.52, 5, 6.1, 20, 22, g.tr, '#4f6a78'); g.tam(2.52, 5, 6.1, 24, 25.6, g.tr, '#4f6a78')
  for (const h of [6.1, 6.7, 7.6]) g.ong([5.2, h, 24], [5.2, h - .25, 0], .014, .014, '#15161a', 3).ong([5.2, h - .25, 0], [5.2, h, -20], .014, .014, '#15161a', 3)
  q.h(.5, .6, 4.86, 5.3, -2.5, 2.5, '#39414a'); q.tam(.61, 4.88, 5.28, -2.4, 2.4, O.bien(0), '#fff', [.9, 0, .1])
  P.nhan(g, mM); S.nhan(q, mM)
}

// ===== Laptop NT =====
export const SN_ = 1.75, SAU_NT = 13
export const voNT = () => {
  const c = '#ecebe6'
  K(mN, KHO + 1, () => {
    for (const z of [-3.12, 3.12]) box('tuong', SAU_NT, 4.9, .16, -SAU_NT / 2, 2.45, z, c)
    box('tuong', 9, 4.9, 6.4, -SAU_NT - 4.5, 2.45, 0, c); box('tuong', 20.2, 4.2, 6.4, -11.9, 7, 0, c); box('ton', 20.6, .1, 6.6, -11.9, 9.15, 0, '#8f949c')
  })
  chan(mN, -1, -.45, -.85, 3); chan(mN, -3.2, -.5, -1, -.8); chan(mN, -1.2, 0, -3.2, -3); chan(mN, .7, 1.2, .25, .75)
  SHOP.push(V(-4, 4.2, .5).applyMatrix4(mN), V(-9, 4.2, 0).applyMatrix4(mN)); DENDUONG.push(V(2.2, 5.2, 0).applyMatrix4(mN))
  NEN.push({ ...hopBao(mN, -SAU_NT, .02, -3.05, 3.05), loai: 'gach', cao: (x, z) => {
    const s = S_(); if (!s) return null
    const [a, b] = trongNguoi(NT, x, z); if (a < -SAU_NT || a > 0 || Math.abs(b) > 3.1) return null
    if (b < -.9 && a > -3) return Math.min(SN_, Math.ceil(-a / .3) * SN_ / 10)
    return s.y > .9 ? SN_ : null
  } })
  camNT.push((x, z) => {
    const s = S_(); if (!s) return false
    const [a, b] = trongNguoi(NT, x, z); if (a < -SAU_NT || a > .1 || Math.abs(b) > 3.1) return false
    if (s.y < .9) return b > -1.2 || a < -2.2
    if (a > -3.3 && a < -2.95 && b > -1.35 && b < -.6) return true
    if (a > -3 && b > -1.2 && b < -.5) return true
    if (a > -1.2 && b > -1) return true
    return a < -3.6 && a > -11 && b < -2.1 || b > 2 && a > -11 || a > -8.4 && a < -4.2 && Math.abs(b - .05) < .85 || a < -10.6 && a > -11.8 && b > -1.5 || a < -12.6
  })
}
const camNT = []
export const laptopNT = (P, S) => {
  const g = new Gom2(), q = new Gom2(O.trang), X = '#f2f1ec', H = 4.95, D2 = '#12161d'
  // bậc thang, thành bậc
  for (let i = 0; i < 10; i++) { const y = SN_ * (i + 1) / 10, x = -i * .3; g.h(x - .3, x, 0, y, -3.02, -.95, '#d9d6cd'); g.h(x - .03, x + .015, y - .035, y + .004, -3.02, -.95, '#4a4a48') } g.h(-3, .06, 0, SN_ + .02, -.95, -.72, X); g.h(-.6, .1, 0, 1.05, -.98, -.7, X)
  // gầm để xe
  g.h(-.62, .08, 1.42, SN_, -.72, 3.04, X); g.mat([[-5, 0, 3.04], [-5, 0, -.72], [-5, 1.42, -.72], [-5, 1.42, 3.04]], g.tr, '#5a4634'); g.mat([[-5, 1.41, -.72], [0, 1.41, -.72], [0, 1.41, 3.04], [-5, 1.41, 3.04]], g.tr, '#c9b89a', [.25, 0, 0]); g.mat([[-5, .06, 3.04], [0, .06, 3.04], [0, .06, -.72], [-5, .06, -.72]], g.tr, '#7a5a3e'); g.h(-4.98, -4.9, .7, 1.2, .5, 2, '#ffd9a0', [.8, 0, .3]); for (const z of [2.2]) { g.h(-3.9, -3.1, .06, .7, z - .3, z + .3, '#8a6a48') }
  // khung kính
  for (const z of [-.72, 1.15, 3.0]) g.h(-.6, -.54, SN_, H - .15, z - .03, z + .03, '#23262b'); g.h(-.62, -.5, SN_, SN_ + .07, -.72, 3.03, '#23262b'); g.h(-.62, -.5, H - .2, H - .1, -3.02, 3.03, '#23262b'); g.h(-3.05, -2.99, SN_, H - .1, -.99, -.93, '#23262b'); g.h(-3.05, -2.99, SN_ + 2.35, SN_ + 2.42, -3.02, -.95, '#23262b'); for (const z of [-2.99, -2, -1.02]) g.h(-3.04, -3, SN_, H - .1, z - .025, z + .025, '#23262b'); g.h(-2.99, -2.93, SN_ + .9, SN_ + 1.5, -1.92, -1.88, '#c9ced2'); g.h(-2.99, -2.93, SN_ + .9, SN_ + 1.5, -2.12, -2.08, '#c9ced2')
  // hộp biển, ba đèn rọi
  q.h(-.7, .42, H, 6.12, -3.2, 2.5, '#0e1218'); q.h(-.7, .42, H, 6.12, 2.5, 3.2, '#0e1218'); q.tam(.43, H + .02, 6.1, -2.9, 2.75, O.nt, '#fff', [1, 0, .3]); for (const z of [-2, 0, 2]) { q.ong([-.1, H - .1, z], [-.1, H, z], .09, .07, '#d8d8d4', 9); q.cau(-.1, H - .1, z, .065, '#ffcf9a', [1, 0, .4], 7, 4) }
  g.h(-.75, .5, 6.12, 6.42, -3.2, 3.2, '#f4f3ee')
  // hai vách nhọn tạo chữ V, đêm hắt xanh
  const la = (P5, x0, x1) => { for (const [x, s] of [[x1, 1], [x0, -1]]) for (let i = 1; i + 1 < P5.length; i++) { const a = [x, P5[0][1], P5[0][0]], b = [x, P5[i][1], P5[i][0]], c = [x, P5[i + 1][1], P5[i + 1][0]]; g.mat(s > 0 ? [a, b, c, c] : [b, a, c, c], g.tr, '#f3f4f5') } for (let i = 0; i < P5.length; i++) { const a = P5[i], b = P5[(i + 1) % P5.length]; g.hai([[x0, a[1], a[0]], [x1, a[1], a[0]], [x1, b[1], b[0]], [x0, b[1], b[0]]], g.tr, '#e6e8ea') } }
  la([[3.2, 6.42], [.55, 6.42], [.62, 7.35], [1, 8.1], [1.75, 11.1], [2.05, 11.35], [2.4, 11.35]], -.35, .1); la([[-2.3, 13.2], [-2.55, 13.4], [-2.95, 13.4], [-3.2, 6.42], [-1.35, 6.42], [-1.55, 8.6]], -.35, .1)
  for (let i = 0; i < 16; i++) { const a = i * PI / 8, b = a + PI / 8, p = (t, r) => [.115, 8.35 + r * Math.sin(t), 2.1 - r * Math.cos(t) * -1]; g.mat([p(b, .42), p(a, .42), p(a, .5), p(b, .5)], g.tr, '#23262b'); g.mat([p(a, .42), p(b, .42), p(b, .42), p(a, .42)], g.tr, '#23262b'); const c = [.112, 8.35, 2.1]; g.hai([c, p(b, .43), p(a, .43), p(a, .43)], g.tr, '#33485a', [.5, 0, 0]) } g.h(.1, .13, 7.93, 8.77, 2.08, 2.12, '#23262b')
  // ban công, cửa tầng trên
  g.h(-1.8, .3, 6.42, 6.58, -1.5, .7, X); for (let i = 0; i <= 13; i++) { const z = -1.42 + i * .155; g.h(.2, .225, 6.58, 7.5, z - .011, z + .011, '#2a3036', undefined, 'dn') } g.h(.18, .25, 7.5, 7.56, -1.5, .66, '#7a5a48'); g.h(-1.79, -1.74, 6.6, 8.9, -1.2, .3, '#22303c', [.35, 0, 0]); for (const z of [-1.2, -.45, .3]) g.h(-1.75, -1.7, 6.6, 8.9, z - .03, z + .03, '#e6e4de'); g.h(-1.6, .1, 9.1, 9.3, -3.1, 1.2, '#dcdcd8'); g.h(-.1, .1, 6.65, 6.95, .15, .5, '#b3281c')
  // hai tầng chậu cây bên bậc
  g.ong([.95, 0, .5], [.95, .62, .5], .17, .24, '#f0efe9', 10); g.ong([.95, .6, .5], [.95, 2.5, .5], .025, .015, '#5a4632', 5); for (const [y, r] of [[1.25, .42], [2.35, .4]]) for (let i = 0; i < 42; i++) { const a = i * 2.4, k = 1 - 2 * (i + .5) / 42, w = Math.sqrt(1 - k * k) * r, x = .95 + Math.cos(a) * w, z = .5 + Math.sin(a) * w, h = y + k * r * .85, c = Math.cos(a), s = Math.sin(a); g.hai([[x - s * .07, h, z + c * .07], [x + c * .1, h - .1, z + s * .1], [x + s * .07, h, z - c * .07], [x - c * .06, h + .1, z - s * .06]], g.tr, ['#2f6a2c', '#4a8a3a', '#3d7a34'][i % 3]) }
  // hông nhà
  for (const s of [-1, 1]) for (const y of [6.6]) for (const x of [-7, -12, -17]) g.h(x - .6, x + .6, y, y + 1.3, s > 0 ? 3.2 : -3.24, s > 0 ? 3.24 : -3.2, '#4f6a78')
  P.nhan(g, mN); S.nhan(q, mN)
}
// vệt đèn rọi xanh lên hai vách nhọn, chỉ hiện ban đêm
export const roiXanh = () => {
  const p = [], u = [], r = O.vong, d = (z0, z1, y0, y1) => { for (const [a, b] of [[0, 0], [1, 0], [1, 1], [0, 0], [1, 1], [0, 1]]) { p.push(.116, y0 + (y1 - y0) * b, z1 + (z0 - z1) * a); u.push((r[0] + a * r[2]) / 2048, 1 - (r[1] + (1 - b) * r[3]) / 1024) } }
  d(.2, 3.6, 5.8, 11); d(-3.7, -1, 5.8, 12); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(u, 2))
  // chỉ sáng nơi có vách: vẽ đè đúng độ sâu của vách
  const m = new T.Mesh(g, new T.MeshBasicMaterial({ map: layAnh(), color: 0x2f62ff, transparent: true, blending: T.AdditiveBlending, depthWrite: false })); m.applyMatrix4(mN); m.userData.khongChan = true; m.renderOrder = 3; return m
}
const mKinh = () => { const m = new T.MeshStandardMaterial({ color: 0xcfe2ea, transparent: true, opacity: .13, roughness: .08, metalness: .2, depthWrite: false, side: 2 }); return m }
const kinhP = (L, mt) => { const p = []; for (const [a, b, c, d] of L) p.push(...a, ...b, ...c, ...a, ...c, ...d); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.computeVertexNormals(); const m = new T.Mesh(g, mKinh()); m.applyMatrix4(mt); m.userData.khongChan = true; m.renderOrder = 4; return m }
export const trongNT = function* (khu) {
  const P = new Nen, S = new Nen, g = new Gom2(), q = new Gom2(O.trang), y = SN_, H = 4.85
  // sàn, trần, dải đèn, tường cuối
  g.mat([[-SAU_NT, y, 3.04], [-.55, y, 3.04], [-.55, y, -.75], [-SAU_NT, y, -.75]], g.tr, '#d9cdb8'); g.mat([[-SAU_NT, y, -.75], [-3, y, -.75], [-3, y, -3.04], [-SAU_NT, y, -3.04]], g.tr, '#d9cdb8'); for (let x = -SAU_NT; x < -.8; x += .8) g.h(x, x + .012, y, y + .003, -3, 3, '#b9ab94', undefined, 'dpqts'); for (let z = -2.4; z < 3; z += .8) g.h(-SAU_NT, z < -.75 ? -3 : -.6, y, y + .003, z, z + .012, '#b9ab94', undefined, 'dpqts')
  g.mat([[-SAU_NT, H, -3.04], [-.55, H, -3.04], [-.55, H, 3.04], [-SAU_NT, H, 3.04]], g.tr, '#f4f2ec', [.4, 0, .42]); for (const z of [-2.2, 0, 2.2]) g.h(-SAU_NT + .5, -1, H - .04, H - .005, z - .05, z + .05, '#fffaf0', [1, 0, 1], 'n'); for (let i = 0; i < 6; i++) for (const z of [-1.1, 1.1]) g.ong([-2.2 - i * 1.9, H - .03, z], [-2.2 - i * 1.9, H - .004, z], .07, .07, '#fff2d8', 8, [1, 0, 1], true).ong([-2.2 - i * 1.9, H, z], [-2.2 - i * 1.9, H - .032, z], .07, .07, '#fff2d8', 8, [1, 0, 1], true)
  g.tam(-SAU_NT + .02, y, H, -3.04, 3.04, g.tr, '#e9e6de'); g.h(-SAU_NT + .02, -SAU_NT + .06, y, y + 2.2, -2.6, -1.7, '#8a6240'); q.tam(-SAU_NT + .05, y + 1.75, y + 2.65, -1.3, 2.7, O.nt, '#fff', [.9, 0, .5])
  for (const s of [-1, 1]) { const z = s * 3.03, p = [[-SAU_NT, y, z], [s > 0 ? -.6 : -3, y, z], [s > 0 ? -.6 : -3, H, z], [-SAU_NT, H, z]]; g.mat(s < 0 ? p : [p[1], p[0], p[3], p[2]], g.tr, '#f0ede4') }
  yield
  // máy xách tay: đế, bàn phím, màn hình ngả
  const may = (x, y0, z, ry, i, s = 1) => { const a = new Gom2(O.trang), c = ['#b9bec4', '#2a2d32', '#c9b9a0', '#3a4658'][i % 4]; a.h(-.12, .12, 0, .016, -.17, .17, c); a.mat([[.115, .0165, .16], [.115, .0165, -.16], [-.1, .0165, -.16], [-.1, .0165, .16]], O.phim, i % 4 === 1 ? '#6a6e74' : '#fff'); const t = .3, dx = Math.sin(t) * .22, dy = Math.cos(t) * .22, F = (u, w, h) => [-.115 - dx * h + u * Math.cos(t), .016 + dy * h + u * Math.sin(t), w]; a.mat([F(0, .165, 0), F(0, -.165, 0), F(0, -.165, 1), F(0, .165, 1)], O.man(i), '#fff', [0, 0, .9]); a.mat([F(-.008, -.17, -.02), F(-.008, .17, -.02), F(-.008, .17, 1.02), F(-.008, -.17, 1.02)], a.tr, c); S.nhan(a, maTran(x, y0, z, ry, s)) }
  // kệ hai bên tường: ba tầng, tầng dưới tủ hộp
  let n = 0
  for (const s of [-1, 1]) { const z = s * 2.72, x0 = -10.8, x1 = s < 0 ? -3.7 : -1.6; g.h(x0, x1, y, y + .55, s > 0 ? 2.36 : -3, s > 0 ? 3 : -2.36, '#c9a67a'); g.h(x0 - .02, x1 + .02, y + .55, y + .6, s > 0 ? 2.3 : -3, s > 0 ? 3 : -2.3, '#f4f2ec'); for (let x = x0 + 1.2; x < x1 - .3; x += 1.2) g.h(x - .008, x + .008, y + .04, y + .52, s > 0 ? 2.35 : 2.35 * -1 - .005, s > 0 ? 2.355 : -2.345, '#7a5a3a'); for (const h of [1.25, 1.85]) { g.h(x0, x1, y + h, y + h + .035, s > 0 ? 2.62 : -3, s > 0 ? 3 : -2.62, '#c9a67a'); g.h(x0, x1, y + h - .012, y + h, s > 0 ? 2.64 : -2.68, s > 0 ? 2.68 : -2.64, '#fff4da', [1, 0, 1]) }
    for (const h of [.6, 1.285]) for (let x = x0 + .4; x < x1 - .2; x += .62) may(x, y + h, z + (h > 1 ? s * .09 : -s * .1), s > 0 ? PI / 2 : -PI / 2, n++); for (let x = x0 + .3, i = 0; x < x1 - .2; x += .42, i++) g.h(x - .16, x + .16, y + 1.885, y + 1.885 + [.26, .2, .3][i % 3], s > 0 ? 2.7 : -2.98, s > 0 ? 2.98 : -2.7, ['#d9d2c4', '#2f4f7a', '#e8e6df', '#b3402c'][i % 4]) }
  yield
  // bàn thử giữa nhà: sáu máy, ghế đẩu
  g.h(-7.9, -4.7, y + .72, y + .77, -.5, .6, '#f4f2ec'); g.h(-7.85, -4.75, y + .66, y + .72, -.45, .55, '#c9a67a'); for (const x of [-7.7, -4.9]) for (const z of [-.38, .48]) g.h(x - .035, x + .035, y, y + .66, z - .035, z + .035, '#2a2d32'); for (let i = 0; i < 6; i++) { const x = -7.35 + (i % 3) * 1.05, s = i < 3 ? 1 : -1; may(x, y + .77, .05 + s * .27, s > 0 ? -PI / 2 : PI / 2, i + 1, 1.05); g.h(x + .3, x + .36, y + .77, y + .79, .05 + s * .33, .05 + s * .4, '#1c1d20') }
  // quầy thu ngân, phụ kiện, bàn sửa máy, cây, đào Tết
  g.h(-11.5, -10.95, y, y + 1, -1.2, 2.4, '#c9a67a'); g.h(-11.6, -10.85, y + 1, y + 1.05, -1.25, 2.45, '#f4f2ec'); may(-11.3, y + 1.05, .3, 0, 0); g.h(-11.35, -11.15, y + 1.05, y + 1.25, 1.5, 1.75, '#23262b'); for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) g.h(-SAU_NT + .06, -SAU_NT + .1, y + .75 + j * .3, y + .95 + j * .3, 1 + i * .34, 1.2 + i * .34, ['#1f2a3a', '#b3402c', '#e8e6df', '#2f7a5a'][(i + j) % 4])
  g.ong([-1.1, y, 1.9], [-1.1, y + .4, 1.9], .15, .2, '#b8452e', 10); for (let i = 0; i < 26; i++) { const a = i * 2.4, r = .12 + .28 * (i / 26), h = y + .5 + i * .035; g.ong([-1.1, y + .4 + i * .02, 1.9], [-1.1 + Math.cos(a) * r, h + .15, 1.9 + Math.sin(a) * r], .008, .005, '#5a3a2a', 3); g.cau(-1.1 + Math.cos(a) * r, h + .17, 1.9 + Math.sin(a) * r, .045, i % 4 ? '#ef6f9a' : '#6a9a4a', undefined, 5, 3) }
  P.nhan(g); S.nhan(q); yield
  const ds = []; for (const [x, z, w, ng, o] of [[-11.95, .6, PI / 2, 0, { ao: '#1f2a3a' }], [-6.2, 1.5, PI, 0, { nu: 1, ao: '#c98b2f' }], [-3.4, 1.7, .1, 0, { ao: '#4a5a6a' }]]) for (const e of D.mau1Xa(() => D.nguoi(0, 0, 0, { ...o, ngoi: ng }))) { e.deleteAttribute('uv'); e.applyMatrix4(maTran(x, y, z, w)); ds.push(e) }
  mMin.userData.chung = true; const ng = new T.Mesh(D.mergeGeometries(ds), mMin); ng.userData.khongChan = true
  const G = new T.Group(); for (const m of [P.hinh(mNha, { bong: false }), S.hinh(mKhu(), { bong: false }), ng]) G.add(m); G.applyMatrix4(mN); khu.G.add(G, kinhP([[[-.57, y, 3], [-.57, y, -.72], [-.57, H, -.72], [-.57, H, 3]], [[-.57, y, -.84], [-3, y, -.84], [-3, H, -.84], [-.57, H, -.84]], [[-3.02, y, -2], [-3.02, y, -3], [-3.02, H, -3], [-3.02, H, -2]]], mN)); yield
}
// cửa kính bên phải của tiệm để mở nên chỉ dựng cánh trái; vùng cấm trong nhà gắn sau khi khung đi lại sẵn sàng
let gan = false
export const buocNha = () => { if (!gan && window.LANG && window.LANG.DTD) { gan = true; window.LANG.DTD.CAM.push(...camC4, ...camNT) } }
