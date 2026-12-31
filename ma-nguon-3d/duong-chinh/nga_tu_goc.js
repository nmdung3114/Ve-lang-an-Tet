// Bốn góc ngã tư chợ Gạo và 30 m đầu bốn nhánh: mặt đường, vỉa hè bo góc, mặt hông các nhà góc, sạp hàng, xe đỗ.
// Căn cứ: mặt bằng bản đồ, ảnh vệ tinh, ảnh choP-00-trai (nhìn từ đường làng ra), 15-cho-truoc. Mặt hông nhà, sạp ở góc tây bắc và đầu nhánh bắc là đoán.
// Đo theo tuyến: tuyến 2 (s 1000+) chạy tây - đông, tuyến 1 vào từ phía nam, tuyến 6 (5000+) ra phía bắc.
import * as D from './main.js'
import { khungNha } from './nha_cho.js'
import { bienCho, taoSo, NHE } from './bo_dung_cho.js'
const { T, PI, V, K, at, pt, add, box, limb, ball, ins, TM, nguoi, xe, xd, hat, vong, tube, coDo, nheo, DAYDIEN } = D
const { r, rg, ch } = taoSo(9127), KHO = 27, GOC = new T.Matrix4()

// ---------- mặt đường và vỉa hè ----------
// giao của hai đường thẳng trên mặt đất: p + u.t và q + v.k
const giao = (p, u, q, v) => { const m = u.x * v.z - u.z * v.x, t = ((q.x - p.x) * v.z - (q.z - p.z) * v.x) / m; return V(p.x + u.x * t, 0, p.z + u.z * t) }
// một góc: mép đường A (s từ a0 tới gần ngã tư a1, lệch da) nối bo tròn sang mép đường B (từ b1 ra b0, lệch db)
const GOC4 = [
  { A: [1612, 1625, -3.7, -10], B: [5009, 5031, -3, -10], R: 3.4 },   // tây bắc
  { A: [5031, 5010, 3, 10], B: [1643, 1668, -3.7, -12], R: 3 },       // đông bắc
  { A: [1668, 1643, 3.7, 10], B: [722, 712, 2.45, 9], R: 2.6 },       // đông nam
  { A: [712, 722, -2.45, -9], B: [1624, 1612, 3.7, 10], R: 3.2 },     // tây nam
]
const phang = (k, P, y, c) => { const g = new T.ShapeGeometry(new T.Shape(P.map(p => new T.Vector2(p.x, -p.z)))).rotateX(-PI / 2).translate(0, y, 0); add(k, g, c) }
const CONG = []
K(GOC, KHO, () => {
  for (const { A, B, R } of GOC4) {
    const huong = ([a, b]) => at(b)[1].clone().multiplyScalar(Math.sign(b - a)) // chiều đi từ a sang b
    const uA = huong(A), uB = huong(B), I = giao(pt(A[1], A[2]), uA, pt(B[0], B[2]), uB)
    const J = giao(pt(A[1], A[3]), uA, pt(B[0], B[3]), uB), p0 = I.clone().addScaledVector(uA, -R), p1 = I.clone().addScaledVector(uB, R), cong = []
    for (let i = 0; i <= 8; i++) { const t = i / 8; cong.push(p0.clone().multiplyScalar((1 - t) ** 2).addScaledVector(I, 2 * t * (1 - t)).addScaledVector(p1, t * t)) }
    const mep = ([a, b, d]) => { const l = []; for (let i = 0; i <= 5; i++) { const q = pt(a + (b - a) * i / 5, d); if (q.distanceTo(I) > R + .3) l.push(q) } return l }
    phang('via', [...mep(A), ...cong, ...mep(B), pt(B[1], B[3]), J, pt(A[0], A[3])], .055, '#e4dfd3')
    for (let i = 0; i < 8; i++) limb('cu', cong[i].clone().setY(.03), cong[i + 1].clone().setY(.03), .045, .045, '#b9b2a4', 4) // gờ bó vỉa
    CONG.push(...cong)
  }
  phang('nhua', CONG, .021, '#f2f2f2')
})

// ---------- sạp hàng nhỏ, dù, bạt ----------
const QUA = [['#e8432e', '#f05a3a'], ['#f2a02c', '#f7b84a'], ['#69a83c', '#86bf52'], ['#f7d23a', '#ffe15a'], ['#c23a6a', '#8a2f5a'], ['#f2ead0', '#e6dcc0']]
const dong = (x, y, z, R1, n, cs, k = .055) => { for (let i = 0; i < n; i++) { const a = i * 2.4, q = R1 * Math.sqrt(i / n); ball('tron', V(x + q * Math.cos(a), y + rg(0, k), z + q * Math.sin(a)), k * rg(.9, 1.3), ch(cs), [1.1, .85, 1.1], 5) } }
const ro = (x, z, R1, mau, cs) => { limb('tron', V(x, .06, z), V(x, .22, z), R1 * .8, R1, mau, 12); dong(x, .23, z, R1 * .85, NHE ? 12 : 18, cs) }
const sap = (x, z, w, d) => { // bàn gỗ thấp có khay hoa quả
  box('tron', d, .05, w, x, .5, z, '#a58a63'); for (const a of [-1, 1]) for (const b of [-1, 1]) box('tron', .06, .46, .06, x + a * (d / 2 - .06), .26, z + b * (w / 2 - .06), '#7d6442')
  const n = Math.max(2, Math.round(w / .5)); for (let i = 0; i < n; i++) dong(x, .56, z - w / 2 + w * (i + .5) / n, .2, NHE ? 11 : 18, QUA[(i + (r() * 6 | 0)) % 6])
}
const du = (x, z, mau, h = 2.35) => { limb('kim', V(x, .05, z), V(x, h + .1, z), .025, .025, '#9aa0a4', 5); add('tron', new T.ConeGeometry(1.35, .5, 8, 1, true).translate(x, h, z), mau) }
const bat = (x0, x1, z0, z1, y0, y1, mau) => { // bạt căng hơi võng
  const g = new T.PlaneGeometry(1, 1, 5, 5).rotateX(-PI / 2), p = g.attributes.position
  for (let i = 0; i < p.count; i++) { const a = p.getX(i) + .5, b = p.getZ(i) + .5; p.setXYZ(i, x0 + (x1 - x0) * a, y0 + (y1 - y0) * a - .22 * Math.sin(a * PI) * Math.sin(b * PI), z0 + (z1 - z0) * b) }
  g.computeVertexNormals(); add('tron', g, mau)
}
// tấm phẳng trên mặt hông nhà, quay ra phía z (q = 1 hoặc -1)
const hong = (k, w, h, x, y, z, q, mau, ru = 1, rv = 1) => { const g = new T.PlaneGeometry(w, h), u = g.attributes.uv; for (let i = 0; i < 4; i++) u.setXY(i, u.getX(i) * ru, u.getY(i) * rv); add(k, g.rotateY(q > 0 ? 0 : PI).translate(x, y, z), mau, 1) }

// ---------- góc tây bắc: mặt hông tiệm sữa cam ----------
K(khungNha(1621.25, -1, 6.1), KHO, () => {
  const z = -6.37, C = '#ee5a20'
  box('tuong', 10.4, 3.9, .08, -5.2, 1.95, z, C)
  for (const x of [-1.9, -5]) { // hai ô kính nhìn vào kệ hàng
    box('kim', 2.6, 2.5, .06, x, 1.45, z - .03, '#d5dadb'); hong('hang', 2.4, 2.3, x, 1.45, z - .075, -1, '#ffffff', .8, 1)
    for (const q of [-.4, .4]) box('kim', .05, 2.3, .05, x + q, 1.45, z - .1, '#d5dadb')
    box('kim', 2.4, .05, .05, x, 2.15, z - .1, '#d5dadb')
  }
  hong('xep', 2, 2.5, -8.4, 1.3, z - .05, -1, '#c9ccc4', 1.1, 1)
  bienCho(-4, 3.3, z - .1, 7.4, 1, PI, { nen: '#f0601f', chu: 'THẾ GIỚI BỈM SỮA', mau: '#24308c', vien: '#ffffff' })
  for (const x of [-2.4, -6]) { hong('chop', 1.1, 1.3, x, 5.7, z + .19, -1, '#7a5a42'); box('tuong', 1.4, .08, .5, x, 6.5, z - .02, '#cfc8b8') }
  // vỉa hè góc: xe máy khách, thùng hàng, ghế nhựa
  for (let i = 0; i < 4; i++) xe(-1.2 - i * .85, z - 1.5, PI + rg(-.2, .2), ch(['#b3242a', '#23262b', '#2c4a86', '#d8d8d4']))
  for (let i = 0; i < 3; i++) box('tron', .5, .35, .42, -8.2 + (i % 2) * .1, .24 + i * .35, z - .5, ch(['#c49a64', '#b98d58']))
})

// ---------- góc tây nam: quầy thấp chái ra đường làng ----------
K(khungNha(1626.95, 1, 6.1), KHO, () => {
  const z = 2.45
  hong('hang', 2.7, 2, -1.6, 1.4, z + .03, 1, '#ffffff', .8, 1); box('kim', 2.9, .08, .1, -1.6, 2.45, z + .06, '#7f868a')
  const g = new T.PlaneGeometry(3.4, 1.7).rotateX(-PI / 2).rotateX(.24); add('ton', g.translate(-1.6, 2.6, z + .82), '#8a9298')
  for (const x of [-3.1, -.1]) limb('kim', V(x, .05, z + 1.55), V(x, 2.42, z + 1.55), .03, .03, '#9aa0a4', 5)
  sap(-1.6, z + .75, .9, 2.4); ro(.3, z + .9, .24, '#2f6fc0', QUA[2]); ro(.5, z + .35, .22, '#c08a44', QUA[1]); ro(.8, 1.4, .24, '#d2342a', QUA[0]); ro(.85, .8, .22, '#2f6fc0', QUA[5])
  nguoi(-.2, z + 1.35, -PI / 2, { ngoi: 1, non: 1, dai: 1, ao: '#7a4a6d', quan: '#2b2f3c' })
  for (let i = 0; i < 9; i++) hong('tron', .2, .24, -2.9 + i * .32, 2.1 - (i % 2) * .22, z + .1, 1, ch(['#e8432e', '#f2a02c', '#f7d23a', '#4a9a4c', '#3a7ac8', '#c23a8a']))
})

// ---------- góc đông nam: sạp hoa quả dưới bạt, cạnh cổng chào ----------
K(khungNha(1646, 1, 6.1), KHO, () => {
  const z = 2.62 // mặt hông trông ra đường làng
  hong('cu', 4.1, 2.9, -2.1, 1.45, z + .02, 1, '#b3a78e', 1, 1); hong('chop', .9, 2, -1.2, 1.05, z + .05, 1, '#6a5242'); hong('chop', 1, 1.1, -3, 1.55, z + .05, 1, '#5f6f66')
  bat(-3.4, .9, z, z + 2.3, 2.75, 2.55, '#6b6f70'); bat(.2, 1.9, -2.2, 2.2, 2.7, 2.35, '#8c8f8a')
  for (const [x, q] of [[-3.3, z + 2.2], [.85, z + 2.2], [1.85, 2.1], [1.85, -2.1]]) limb('tron', V(x, .05, q), V(x, 2.55, q), .035, .03, '#a58a5c', 5)
  sap(-2.6, z + 1.2, 1.2, .8); sap(-1.1, z + 1.25, 1.2, .8); sap(1.35, 1.1, 1.5, .7); sap(1.35, -.9, 1.5, .7)
  ro(.35, z + 1.6, .25, '#c08a44', QUA[1]); ro(.3, z + .95, .23, '#2f6fc0', QUA[2]); ro(-.3, z + 1.95, .22, '#d2342a', QUA[0])
  nguoi(-1.8, z + .5, 0, { ngoi: 1, non: 1, dai: 1, ao: '#3f8a6a', quan: '#2a2a34' }); nguoi(.55, .1, PI / 2, { ngoi: 1, dai: 1, ao: '#a8323a', quan: '#2b2f3c' })
  nguoi(-1.1, z + 2.5, PI, { ao: '#e0ddd2', quan: '#35507a', dai: 1, hd: [[-.16, .85, .4], [.16, .9, .4]] })
})

// ---------- đầu nhánh bắc ----------
K(khungNha(5011, -1, 0), KHO, () => { // x là khoảng cách tới tim đường, âm vì khung quay mặt ra đường
  du(-6.6, .4, '#3f6fb5'); sap(-6.4, .6, 1.8, .9); ro(-5.5, -.7, .25, '#c08a44', QUA[1]); ro(-5.4, 1.9, .24, '#2f6fc0', QUA[2])
  nguoi(-7.2, .5, PI / 2, { ngoi: 1, non: 1, dai: 1, ao: '#c98b2f', quan: '#2a2a34' }); xd(-5.2, 3.2, .3, '#2c4a86')
})
K(khungNha(5010.5, 1, 0), KHO, () => {
  for (let i = 0; i < 3; i++) xe(-5.3 + rg(-.1, .1), -1.2 + i * .85, PI / 2 + rg(-.2, .2), ch(['#b3242a', '#23262b', '#6a6a68']))
})
// xe ba gác chở hàng đỗ sát vỉa hè phía bắc, như ảnh 15-cho-truoc
K(khungNha(1600.5, -1, 4.6), 26, () => {
  box('kim', 1.05, .08, 1.75, 0, .62, -.4, '#5a6066'); for (const x of [-.52, .52]) box('tron', .04, .36, 1.75, x, .82, -.4, '#3f5a78'); for (const q of [-1.27, .47]) box('tron', 1.05, .36, .04, 0, .82, q, '#3f5a78')
  const banh = (x, z) => add('tron', new T.TorusGeometry(.26, .07, 6, 14).rotateY(PI / 2).translate(x, .33, z), '#1d1e20')
  banh(-.58, -.6); banh(.58, -.6); banh(0, 1.45)
  limb('kim', V(0, .62, .4), V(0, .62, 1.2), .04, .04, '#6a2a24', 6); limb('kim', V(0, .33, 1.45), V(0, 1.12, 1.15), .03, .03, '#6a2a24', 6); limb('kim', V(-.34, 1.12, 1.12), V(.34, 1.12, 1.12), .018, .018, '#2a2c30', 5)
  box('tron', .3, .12, .5, 0, .84, .78, '#1f2124')
  for (let i = 0; i < 5; i++) box('tron', .42, .3, .36, i % 2 ? .24 : -.24, .8 + (i > 3 ? .3 : 0), -1 + (i >> 1) * .42, ch(['#c49a64', '#b98d58', '#d0a874']))
})
// dây cờ ngang đầu nhánh bắc, dây điện từ cột góc tây bắc lên nhánh bắc
for (const s of [5007, 5012.5, 5018, 5023.5, 5029]) K(khungNha(s, 1, 0), KHO, () => { const a = V(-5.2, rg(5.3, 5.9), 0), b = V(5.2, rg(5.3, 5.9), 0); s % 1 ? nheo(a, b, .6, 22) : coDo(a, b, .5, 14, .38) })
{ const p = pt(5029, -4.6); K(khungNha(5029, -1, 4.6), KHO, () => { limb('cu', V(0, 0, 0), V(0, 8.2, 0), .16, .11, '#a9a59b', 8); box('kim', .09, .1, 1.3, 0, 7.8, 0, '#77736a'); for (let i = 0; i < 2; i++) box('kim', .28, .44, .4, .22, 2.3 + i * .55, 0, '#cfd2d2') })
  const c = pt(1626.4, -5.3); for (let k = 0; k < 5; k++) { const P = [], o = (k - 2) * .3, y = k < 4 ? 7.8 : 6.6; for (let i = 0; i <= 8; i++) { const t = i / 8, q = c.clone().lerp(p, t); q.x += o * .8; q.z += o * .5; q.y = y - 4 * t * (1 - t) * (.4 + k * .06); P.push(q) } DAYDIEN.push([KHO, P]) } }
