// Quanh Cầu Gạo và nghĩa trang Quả Linh, theo ảnh vệ tinh: đường ven kênh, lối bê tông dài vào cổng, nhà quản trang bên trái, khu mộ sau ruộng.
// Dáng từng ngôi mộ, nhà quản trang, cây trong nghĩa trang là đoán; bia để trống.
import * as D from './main.js'
import { dangKy } from './khu_vuc.js'
import { khungNha, tamR, tamDoc, toi, DS } from './nha_cho.js'
import * as X from './pho_moi_nha.js'
import { gopMau, NHE } from './bo_dung_cho.js'
import { gopKhu, doiNhe } from './pho_moi.js'
import { SC, SM, TAY, DONG } from './canh3.js'
const { T, PI, V, K, sc, pt, box, add, limb, ball, ins, TM } = D

// ---------- đường ven kênh hai bờ, thuyền nan ----------
{ const dai = (l, q) => { // dải đường song song mép kênh, cách mép 1,6 tới 5 m, quanh cầu khoảng 90 m
    const C = pt(SC, 0), P = [], U = []; let u = 0
    for (let i = 0; i < l.length - 1; i++) { const [a, b] = [l[i], l[i + 1]], L = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / L * q, nz = (b[0] - a[0]) / L * q
      for (let t = 0; t < L; t += 6) { const e = Math.min(L, t + 6), k = (v, o) => [a[0] + (b[0] - a[0]) * v / L + nx * o, a[1] + (b[1] - a[1]) * v / L + nz * o], m = k(t, 3); if (Math.hypot(m[0] - C.x, m[1] - C.z) > 95 || Math.hypot(m[0] - C.x, m[1] - C.z) < 7.5) continue; const A = k(t, 1.6), B1 = k(t, 5), A2 = k(e, 1.6), B2 = k(e, 5); for (const [p, x, y] of [[A, 0, 0], [B1, 1, 0], [B2, 1, 1], [A, 0, 0], [B2, 1, 1], [A2, 0, 1]]) { P.push(p[0], .02, p[1]); U.push(x * .8, (u + y * 6) / 4) } u += 6
        if ((i * 7 + t / 6 | 0) % 3 === 0) { const c = k(t, 1.2); K(new T.Matrix4(), 'kenh', () => { box('da', .22, .7, .22, c[0], .35, c[1], '#e6e2d6'); box('tron', .23, .16, .23, c[0], .6, c[1], '#c8202a') }) } } }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); K(new T.Matrix4(), 'kenh', () => add('via', g, '#cfc8b8', 1)) }
  dai(TAY, 1); dai(DONG, -1)
  const thuyen = (s, d, r) => { const p = pt(s, d); K(TM(V(p.x, -1.42, p.z), r), 'kenh', () => { const P = [], n = 8, H = i => { const t = i / n * 2 - 1; return [t * 2.4, .62 * Math.sqrt(1 - t * t * .96), .1 + .34 * t * t] }; for (let i = 0; i < n; i++) { const [a, b, c] = H(i), [e, f, g] = H(i + 1); for (const q of [-1, 1]) P.push(q * b, c + .22, a, q * f, g + .22, e, q * f * .55, g - .18, e, q * b, c + .22, a, q * f * .55, g - .18, e, q * b * .55, c - .18, a); P.push(-b * .55, c - .18, a, b * .55, c - .18, a, f * .55, g - .18, e, -b * .55, c - .18, a, f * .55, g - .18, e, -f * .55, g - .18, e) } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); add('tron', g, '#5a4632'); for (const z of [-1, .2, 1.2]) box('tron', .95, .04, .2, 0, .2, z, '#8a6c48'); limb('tron', V(.2, .3, -1.6), V(.7, .34, 1.4), .025, .025, '#a08a5a', 4) }) }
  thuyen(SC + 9.2, -13, .5); thuyen(SC - 9, 17, -.5)
}

// ---------- khu mộ ----------
const F = khungNha(SM, 1, 0) // x = -d, z = s - SM
const C0 = 50, C1 = 146, Z0 = -72, Z1 = 92, LOI = [-76, -102, -126]
let h = 9; const r = () => (h = h * 16807 % 2147483647) / 2147483647, rg = (a, b) => a + (b - a) * r(), ch = l => l[r() * l.length | 0]
const b3 = (x, y, z, w, c, d) => { const g = new T.BoxGeometry(w, c, d), i = Array.from(g.index.array); i.splice(18, 6); g.setIndex(i); return g.translate(x, y, z) } // bỏ mặt đáy
const hop = [b3(0, .12, 0, 2.3, .24, 1.35), '#b9b4a8']
const mai2 = (y, w, d, k, c) => [-1, 1].map(q => [new T.PlaneGeometry(w, Math.hypot(d / 2, k)).rotateX(-PI / 2).rotateX(q * Math.atan2(k, d / 2)).translate(-.62, y + k / 2, q * d / 4), c])
const hoaLo = [[new T.CylinderGeometry(.07, .05, .2, 5, 1, true).translate(.78, .36, .4), '#e6e8ea'], [new T.OctahedronGeometry(.14, 0).translate(.78, .54, .4), '#f2c21c'], [new T.CylinderGeometry(.09, .06, .13, 5, 1, true).translate(.78, .33, 0), '#c9a04a']]
const MO = [ // hình các kiểu mộ, đầu mộ ở -x
  gopMau([hop, [b3(.05, .42, 0, 1.75, .4, .95), '#e2ded2'], [b3(-.98, .72, 0, .14, .95, .8), '#dcd7ca'], [b3(-.98, 1.24, 0, .24, .1, .95), '#8d9599'], ...hoaLo]), // trát vôi
  gopMau([hop, [b3(.05, .4, 0, 1.8, .36, 1), '#3a3d42'], [b3(.05, .6, 0, 1.6, .06, .85), '#55585e'], [b3(-.98, .8, 0, .12, 1.05, .82), '#2f3236'], [b3(-.98, 1.36, 0, .2, .08, .95), '#6a2f2a'], ...hoaLo]), // ốp đá tối
  gopMau([hop, [b3(.1, .4, 0, 1.6, .36, .95), '#c9a090'], ...[-.42, .42].map(z => [b3(-.42, .85, z, .1, 1.1, .1), '#e9e2d0']), ...[-.42, .42].map(z => [b3(-.95, .85, z, .1, 1.1, .1), '#e9e2d0']), [b3(-.98, .85, 0, .08, 1.1, .8), '#efe8d8'], ...mai2(1.42, 1.1, 1.35, .38, '#a8432f'), ...hoaLo]), // có mái ngói đỏ
  gopMau([[new T.SphereGeometry(1, NHE ? 8 : 12, 4, 0, 7, 0, PI / 2).scale(1.15, .55, .7), '#7f9a4f'], [b3(-1.05, .35, 0, .12, .7, .5), '#b9b4a8'], [new T.CylinderGeometry(.08, .06, .12, 6).translate(1, .1, 0), '#c9a04a']]) // mộ đất cỏ
]
export const TD = [[], [], [], []], LANG = [] // TD: ma trận từng ngôi theo kiểu mộ, toàn cảnh cũng đọc
for (let x = -C0 - 5; x > -C1; x -= 3.7) for (let z = Z0 + 3; z < Z1 - 2; z += 2.5) {
  if (Math.abs(z) < 2.6 || LOI.some(l => Math.abs(x - l) < 2.3) || Math.abs(z - 46) < 1.6 || Math.abs(z + 38) < 1.6) continue
  if (x > -C0 - 14 && z < -2 && z > -20) continue // chỗ nhà quản trang
  const xa = (Math.abs(z) / 90) ** 2 + ((-x - C0) / 120) ** 2; if (r() < .16 + xa * .32) continue
  const k = r(), i = k < .4 ? 0 : k < .62 ? 1 : k < .86 ? 2 : 3
  if (r() < .02 && LANG.length < 9) { LANG.push([x, z]); z += 2.6; continue }
  const m = TM(V(x + rg(-.15, .15), 0, z + rg(-.12, .12)), rg(-.05, .05), rg(.88, 1.06)).premultiply(F); m.mau = new T.Color(ch(['#ffffff', '#f2ece0', '#e6ece8', '#f6e6dc'])); TD[i].push(m)
}
const N = new X.Nhe(); N.m.copy(F)
for (const l of TD) for (const m of l) if (l !== TD[3] && (l === TD[2] || r() < .3)) { const p = V(0, 0, 0).setFromMatrixPosition(m).applyMatrix4(F.clone().invert()); if (l === TD[2]) N.mat([[p.x, 1.5, p.z + .7], [p.x, 1.5, p.z - .7], [p.x - 1.1, 1.7, p.z - .7], [p.x - 1.1, 1.7, p.z + .7]], '#a8432f'); N.tam(p.x + .9, 0, .75, p.z - .6, p.z + .6, l === TD[1] ? '#4a4d52' : '#d8d2c4') }
N.hop(-C0 - 12, -C0 - 5, 0, 3.4, -17.5, -7, '#e8dcb8', 'n'); N.mai(-C0 - 12.6, -C0 - 4.4, 3.3, 1.7, -18, -6.5, '#a8432f', '#e8dcb8')
for (const [a, b] of [[2.8, Z1], [Z0, -2.8]]) N.hop(-C0 - .12, -C0 + .12, 0, 1.3, a, b, '#c9c2ae')
for (const z of [Z0, Z1]) N.hop(-C1, -C0, 0, 1.2, z - .1, z + .1, '#c9c2ae'); N.hop(-C1 - .1, -C1 + .1, 0, 1.2, Z0, Z1, '#c9c2ae')
for (const q of [-1, 1]) N.hop(-C0 - .4, -C0 + .4, 0, 4.2, q * 3.1 - .4, q * 3.1 + .4, '#d9cfb4'); N.hop(-C0 - .3, -C0 + .3, 4.2, 5, -3.6, 3.6, '#d9cfb4')
const nheM = new T.Mesh(N.xong(), X.mNhe); nheM.receiveShadow = true; nheM.matrixAutoUpdate = false; sc.add(nheM)
// lối bê tông, lối trong: mặt phẳng thường trực
K(F, Math.floor(SM / 60), () => { const san = (x0, x1, z0, z1, c, y = .03, k = 'via') => add(k, new T.PlaneGeometry(Math.abs(x1 - x0), z1 - z0).rotateX(-PI / 2).translate((x0 + x1) / 2, y, (z0 + z1) / 2), c); san(-3.6, -C0, -2, 2, '#d8d2c2'); san(-C0, -C1 + 3, -1.7, 1.7, '#d0c9b8'); for (const l of LOI) san(l + 1.2, l - 1.2, Z0 + 1, Z1 - 1, '#cbc4b2', .025); for (const z of [46, -38]) san(-C0 - 2, -C1 + 2, z - 1, z + 1, '#cbc4b2', .02)
  for (const q of [-1, 1]) box('cu', C0 - 7, .3, .2, -C0 / 2 - 2, .1, q * 2.1, '#b5ae9f') })
for (const [k, d, z, c] of [['nho', 12, -3.8, .75], ['nho', 24, 3.8, .8], ['nho', 36, -3.8, .75], ['nho', 46, 4, .8], ['lon', C0 + 5, -4.4, .85], ['phuong', C0 + 8, 8, .8], ['xoai', 74, -60, 1], ['lon', 90, 30, .9], ['nho', 100, -20, .9], ['lon', 118, -50, 1], ['nho', 112, 58, .9], ['xoai', 132, 20, .95], ['nho', 80, 64, .85], ['lon', 140, 80, 1], ['xoai', 142, -66, 1], ['nho', 128, -8, .85]]) ins('cay_' + k, TM(V(-d, 0, z), d, c).premultiply(F))

const m3 = new T.MeshStandardMaterial({ vertexColors: true, roughness: .7, side: 2 }); m3.userData.chung = true
{ const p = [[-C1, Z0], [-C1, Z1], [0, Z0], [0, Z1]].map(([x, z]) => V(x, 0, z).applyMatrix4(F))
  dangKy({ ma: 'qualinh', hop: [Math.min(...p.map(q => q.x)), Math.min(...p.map(q => q.z)), Math.max(...p.map(q => q.x)), Math.max(...p.map(q => q.z))], gan: 60, xa: 110,
    *dung(khu) {
      const kho = 'pmql'; for (const k in DS) DS[k].length = 0; X.moBang()
      K(F, kho, () => cong()); yield; K(F, kho, () => quanTrang()); yield
      for (const [x, z] of LANG) { K(F.clone().multiply(TM(V(x, 0, z), 0)), kho, langNho); yield }
      const b = X.lamBang(); if (b) khu.G.add(b); const c = X.lamChan(); if (c) khu.G.add(c); yield
      MO.forEach((g, i) => { g.userData.chung = true; const o = new Map(); for (const m of TD[i]) { const k = (m.elements[12] / 60 | 0) + ',' + (m.elements[14] / 60 | 0); o.has(k) || o.set(k, []); o.get(k).push(m) } void o; const n = new T.InstancedMesh(g, m3, TD[i].length); TD[i].forEach((m, j) => { n.setMatrixAt(j, m); n.setColorAt(j, m.mau) }); n.computeBoundingSphere(); n.receiveShadow = true; n.userData.khongChan = true; khu.G.add(n) }); yield
      yield* gopKhu(khu, kho)
    }, hienXong() { doiNhe([nheM], false) }, don() { doiNhe([nheM], true) } })
}
const cong = () => {
  const x = -C0, M = '#a8432f'
  for (const q of [-1, 1]) { box('tuong', .8, 4.2, .8, x, 2.1, q * 3.1, '#e6dcc0'); box('da', .9, .7, .9, x, .35, q * 3.1, '#a59c88'); for (const y of [1, 3.7]) box('tuong', .9, .12, .9, x, y, q * 3.1, '#d2c6a4'); box('ngoi', 1.3, .14, 1.3, x, 4.28, q * 3.1, M); ball('tuong', V(x, 4.6, q * 3.1), .2, '#e6dcc0', [1, 1, 1], 7) }
  box('tuong', .5, .9, 7, x, 4.6, 0, '#e9e0c6'); for (const q of [-1, 1]) tamDoc('ngoi', 7.8, x, 5.75, x + q * .8, 5.05, 0, M); box('cu', .22, .18, 7.8, x, 5.78, 0, '#7a3a2c')
  X.bienPho(x + .27, 4.6, 0, 6.2, .72, PI / 2, { nen: '#7a2018', chu: 'NGHĨA TRANG QUẢ LINH', mau: '#ffe6a0' })
  for (const q of [-1, 1]) { for (let i = 0; i < 12; i++) limb('kim', V(x - .4 - i * .19, .1, q * 2.62), V(x - .4 - i * .19, 2, q * 2.62), .015, .012, '#3f5a4a', 4); for (const y of [.2, 1, 1.9]) box('kim', 2.3, .05, .04, x - 1.45, y, q * 2.62, '#3f5a4a'); X.chan(x - 1.45, q * 2.62, 2.3, .08, 1.8) }
  // tường hoa thấp hai bên cổng
  for (const [a, b] of [[3.5, Z1], [Z0, -3.5]]) { box('cu', .24, .85, b === -3.5 ? -a - 3.5 : b - a, x, .42, (a + b) / 2, '#c9c2ae'); box('tuong', .34, .08, Math.abs(b - a), x, .9, (a + b) / 2, '#ded6c0'); for (let z = a + .3; z < b; z += .55) box('tuong', .1, .36, .1, x, 1.1, z, '#e6dfcb'); box('tuong', .26, .08, Math.abs(b - a), x, 1.32, (a + b) / 2, '#ded6c0'); for (let z = a + 3; z < b; z += 7) { box('tuong', .4, 1.55, .4, x, .78, z, '#ded6c0'); box('tuong', .54, .1, .54, x, 1.6, z, '#cfc6ac') } }
  // lư hương chung giữa lối
  add('da', new T.CylinderGeometry(.5, .62, .7, 10).translate(x - 8, .35, 0), '#9a958a'); add('da', new T.CylinderGeometry(.62, .42, .45, 10).translate(x - 8, .92, 0), '#8a857a'); for (let i = 0; i < 14; i++) limb('tron', V(x - 8 + .3 * Math.cos(i * 2.4), 1.1, .3 * Math.sin(i * 2.4)), V(x - 8 + .34 * Math.cos(i * 2.4), 1.55, .34 * Math.sin(i * 2.4)), .008, .008, i % 3 ? '#b03a30' : '#d9b04a', 3); X.chan(x - 8, 0, 1.2, 1.2, 1.3)
}
const quanTrang = () => {
  const x0 = -C0 - 5, x1 = -C0 - 12, z0 = -17.5, z1 = -7, zm = (z0 + z1) / 2, xm = (x0 + x1) / 2
  box('tuong', 7, 3.4, 10.5, xm, 1.7, zm, '#ecdfb8'); box('da', 7.06, .5, 10.56, xm, .25, zm, '#a59c88'); for (const q of [-1, 1]) tamDoc('ngoi', 11.5, xm, 5.1, xm + q * 4.2, 3.3, zm, '#a8432f'); for (const z of [z0, z1]) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([x0, 3.4, z, x1, 3.4, z, xm, 5, z], 3)); add('tuong', g, '#ecdfb8') } box('cu', .24, .2, 11.5, xm, 5.12, zm, '#7a3a2c')
  box('tuong', 1.7, .14, 11, x0 + .85, 3.1, zm, '#d9cfb0'); for (let i = 0; i < 5; i++) limb('tuong', V(x0 + 1.5, 0, z0 + .4 + i * 2.42), V(x0 + 1.5, 3.1, z0 + .4 + i * 2.42), .12, .12, '#f0e8d0', 7); box('gach', 2, .1, 11, x0 + .9, .05, zm, '#c09a84')
  for (const [z, k] of [[z0 + 2.2, 0], [zm, 1], [z1 - 2.2, 0]]) k ? tamR('chop', 1.5, 2.3, x0 + .03, 1.2, z, '#6a4a34') : (box('tuong', .08, 1.5, 1.6, x0 + .02, 1.7, z, '#d9cfb0'), tamR('chop', 1.4, 1.3, x0 + .07, 1.7, z, '#5f7a6a'))
  box('da', .5, .08, 1.6, x0 + 1.1, .48, z0 + 1.6, '#c8bfae'); for (const q of [-.55, .55]) box('da', .34, .44, .12, x0 + 1.1, .22, z0 + 1.6 + q, '#b3aa98')
}
const langNho = () => { // lăng nhỏ có mái cong giản lược, bốn cột
  box('da', 4, .3, 3.4, 0, .15, 0, '#b9b4a8'); box('da', 3.4, .2, 2.9, 0, .4, 0, '#cfcabd'); for (const a of [-1.3, 1.3]) for (const b of [-1.1, 1.1]) { limb('tuong', V(a, .5, b), V(a, 2.7, b), .13, .12, '#e9dfc4', 7); X.chan(a, b, .3, .3, 2) }
  box('da', 1.9, .5, 1, 0, .75, 0, '#4a3a38'); box('da', .16, 1.3, 1.1, -1, 1.15, 0, '#3a3032'); X.chan(0, 0, 2.2, 1.1, 1.3); for (const q of [-1, 1]) tamDoc('ngoi', 3.8, 0, 3.7, q * 2.2, 2.75, 0, '#a8432f'); box('cu', .2, .2, 3.8, 0, 3.74, 0, '#8a4032'); for (const q of [-1, 1]) for (const z of [-1.9, 1.9]) limb('cu', V(q * 2.1, 2.8, z), V(q * 2.45, 3.15, z), .08, .02, '#8a4032', 4)
}
void toi
