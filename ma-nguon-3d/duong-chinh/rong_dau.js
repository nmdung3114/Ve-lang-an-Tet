// Đầu rồng múa: giấy bồi trên khung tre, dựng một lần thành hai khối (sọ và hàm dưới).
// Gốc toạ độ ở cổ, mặt nhìn +z. Mắt chớp, tai vẫy, râu và lông rung tính trong shader (rong_vl.js) theo thuộc tính dv.
import { T, V, PI } from './main.js'
import { OD } from './rong_ve.js'
const TAU = PI * 2, kep = (x, a, b) => Math.max(a, Math.min(b, x)), em = (a, b, x) => { const t = kep((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t) }
// chỗ xoay của từng bộ phận cử động, dùng chung với shader
export const MAT = [.225, .345, .475], TAI = [.4, .3, -.02], LUOI = [0, .02, .08]
export const PHAN = { yen: 0, mi: 1, tai: 2, rau: 3, luoi: 4, mat: 5 }
// ===== bộ gom đỉnh: vị trí, pháp tuyến, vân, màu (kèm loại bề mặt) và dv = (bộ phận, độ rung, pha, phụ)
export class Gom {
  constructor(DT, anh = 1024) { this.DT = DT; this.anh = anh; this.P = []; this.N = []; this.U = []; this.C = []; this.D = []; this.phan = 0; this.pha = 0; this.phu = 0; this.hat = 20261230; this.mau = new Map() }
  R() { this.hat = (this.hat * 1664525 + 1013904223) >>> 0; return this.hat / 4294967296 }
  rr(a, b) { return a + (b - a) * this.R() }
  m(c) { if (c.isColor) return c; let q = this.mau.get(c); if (!q) this.mau.set(c, q = new T.Color(c)); return q }
  // u, v tính theo điểm ảnh; loai: 0 thường, .5 lông, 1 bóng kim
  dinh(p, n, u, v, c, sang = 1, rung = 0, loai = 0) { const q = this.m(c); this.P.push(p.x, p.y, p.z); this.N.push(n.x, n.y, n.z); this.U.push(u / this.anh, 1 - v / this.anh); this.C.push(Math.min(1, q.r * sang), Math.min(1, q.g * sang), Math.min(1, q.b * sang), loai); this.D.push(this.phan, rung, this.pha, this.phu) }
  // ghép một khối three.js vào; o là vùng ảnh, thiếu thì dùng ô trắng
  khoi(g, c, { o, loai = 0, sang = 1, rung = 0 } = {}) {
    if (g.index) g = g.toNonIndexed(); const p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv, a = new T.Vector3(), b = new T.Vector3(), w = this.trang
    for (let i = 0; i < p.count; i++) { a.fromBufferAttribute(p, i); b.fromBufferAttribute(n, i); const x = o ? o[0] + (o[2] - o[0]) * u.getX(i) : w[0], y = o ? o[3] - (o[3] - o[1]) * u.getY(i) : w[1]; this.dinh(a, b, x, y, typeof c === 'function' ? c(a) : c, typeof sang === 'function' ? sang(a) : sang, typeof rung === 'function' ? rung(a) : rung, loai) }
  }
  cau(p, r, c, s = [1, 1, 1], n = 10, k = {}) { if (this.DT) n = Math.max(5, Math.round(n * .8)); this.khoi(new T.SphereGeometry(r, n, Math.max(4, n * .7 | 0)).scale(...s).applyQuaternion(k.q || new T.Quaternion()).translate(...p), c, k) }
  vanh(p, r, d, c, h, n = 18, k = {}) { const g = new T.TorusGeometry(r, d, this.DT ? 4 : 6, this.DT ? Math.ceil(n * .75) : n); g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0, 0, 1), V(...h).normalize())); this.khoi(g.translate(...p), c, { loai: 1, ...k }) }
  // ống thuôn chạy theo đường cong, bán kính r(t), màu c(t)
  ong(A, r, c, n = 14, m = 7, { loai = 0, rung, o } = {}) {
    const cv = A.getPointAt ? A : new T.CatmullRomCurve3(A.map(a => a.isVector3 ? a : V(...a)), false, 'centripetal'), F = cv.computeFrenetFrames(n), H = []
    for (let i = 0; i <= n; i++) { const p = cv.getPointAt(i / n), t = i / n, k = r(t), q = []; for (let j = 0; j <= m; j++) { const a = j / m * TAU, h = F.normals[i].clone().multiplyScalar(Math.cos(a)).addScaledVector(F.binormals[i], Math.sin(a)); q.push([p.clone().addScaledVector(h, k), h]) } H.push([q, typeof c === 'function' ? c(t) : c, rung ? rung(t) : 0, t]) }
    const w = this.trang; for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) for (const [a, b] of [[i, j], [i, j + 1], [i + 1, j + 1], [i, j], [i + 1, j + 1], [i + 1, j]]) { const h = H[a], q = h[0][b]; this.dinh(q[0], q[1], o ? o[0] + (o[2] - o[0]) * b / m : w[0], o ? o[1] + (o[3] - o[1]) * h[3] : w[1], h[1], 1, h[2], loai) }
  }
  // một chỏm lông: phiến nhọn dán vân sợi, pháp tuyến mượn của khối nền nên nhìn mềm
  chom(g, h, dai, rong, n, c1, c2, sang, rung) {
    const c = V(this.rr(-1, 1), this.rr(-1, 1), this.rr(-1, 1)).cross(h).normalize().multiplyScalar(rong / 2), a = g.clone().add(c), b = g.clone().sub(c), t = g.clone().addScaledVector(h, dai), d = t.clone().addScaledVector(c, 1.1), e = t.addScaledVector(c, -1.1), s = this.soi, W = s[2] - s[0], u0 = s[0] + this.rr(0, .5) * W, u1 = u0 + .5 * W
    for (const [p, u, v] of [[a, u0, 0], [b, u1, 0], [e, u1, 1], [a, u0, 0], [e, u1, 1], [d, u0, 1]]) this.dinh(p, n, u, v ? s[3] : s[1], v ? c2 : c1, sang * (v ? 1.05 : .62), v * rung, .5)
  }
  // dải lông xù theo đường f(t); ra(t,p) là hướng quay ra ngoài
  dai(f, ra, sl, r, L, { c1, c2, goc = [-1.9, 1.9], xuoi = [0, -.35, 0], rung = .014, co = () => 1, C = this.DT ? 4 : 6, m = this.DT ? 8 : 14, rong = 1 } = {}) {
    const xu = V(...xuoi), kh = t => { const p = f(t), e = f(Math.min(1, t + .02)).sub(f(Math.max(0, t - .02))).normalize(), h = ra(t, p).clone(); h.addScaledVector(e, -h.dot(e)).normalize(); return [p, e, h, e.clone().cross(h)] }
    let tr = null; for (let i = 0; i <= m; i++) { const [p, , h, b] = kh(i / m), q = [], k = co(i / m) * r; for (let j = 0; j <= C; j++) { const a = j / C * TAU, n = h.clone().multiplyScalar(Math.cos(a)).addScaledVector(b, Math.sin(a)); q.push([p.clone().addScaledVector(n, k), n]) } if (tr) for (let j = 0; j < C; j++) for (const [u, v, x] of [[tr, j, 0], [tr, j + 1, 0], [q, j + 1, 1], [tr, j, 0], [q, j + 1, 1], [q, j, 1]]) this.dinh(u[v][0], u[v][1], this.soi[0] + (j % 3 * .3 + x * .35) * (this.soi[2] - this.soi[0]), this.soi[1] + (v - j ? .3 : .02) * (this.soi[3] - this.soi[1]), c1, .72, 0, .5); tr = q }
    sl = Math.round(sl * (this.DT ? .42 : .85)); for (let i = 0; i < sl; i++) { const t = (i + this.R()) / sl, [p, e, h, b] = kh(t), a = this.rr(goc[0], goc[1]), n = h.clone().multiplyScalar(Math.cos(a)).addScaledVector(b, Math.sin(a)), k = co(t), d = n.clone().addScaledVector(e, this.rr(-.75, .75)).addScaledVector(b, this.rr(-.35, .35)).add(xu).normalize(); this.chom(p.clone().addScaledVector(n, r * .7 * k), d, L * this.rr(.7, 1.25) * k, this.rr(.08, .12) * (.6 + .4 * k) * rong, n.clone().addScaledVector(d, .35).normalize(), c1, c2, this.rr(.86, 1.12), rung) }
  }
  // quả bông
  bong(p, r, c1, c2, sl, rung = .01) { this.cau(p, r * .72, c1, [1, 1, 1], 7); sl = Math.round(sl * (this.DT ? .5 : .8)); for (let i = 0; i < sl; i++) { const z = 1 - 2 * (i + .5) / sl, a = i * 2.4, q = Math.sqrt(1 - z * z), n = V(q * Math.cos(a), z, q * Math.sin(a)); this.chom(V(...p).addScaledVector(n, r * .5), n.clone().add(V(this.rr(-.3, .3), this.rr(-.3, .3), this.rr(-.3, .3))).normalize(), r * .75, r * 1.1, n, c1, c2, this.rr(.9, 1.1), rung) } }
  // lọn lông dài: dải mềm theo đường cong, gốc rộng, ngọn nhọn
  lon(A, rong, c1, c2, ngang, rung, n = this.DT ? 4 : 6) {
    const cv = new T.CatmullRomCurve3(A), s = this.soi, W = s[2] - s[0], u0 = s[0] + this.rr(0, .55) * W, sg = this.rr(.88, 1.12), q = [], no = V(), e = V(); this.phan = PHAN.rau; this.pha = this.rr(0, 6)
    for (let i = 0; i <= n; i++) { const t = i / n, p = cv.getPoint(t); cv.getTangent(t, e); const b = e.clone().cross(ngang).normalize(); no.copy(b).cross(e).normalize(); if (no.dot(ngang) < 0) no.negate(); b.multiplyScalar(rong * (.55 + .45 * Math.sin(PI * Math.min(1, t * 1.3 + .15)))); q.push([p.clone().add(b), p.clone().sub(b), no.clone(), t]) }
    for (let i = 0; i < n; i++) for (const [a, k] of [[q[i], 0], [q[i], 1], [q[i + 1], 1], [q[i], 0], [q[i + 1], 1], [q[i + 1], 0]]) this.dinh(a[k], a[2], u0 + k * .45 * W, s[1] + (s[3] - s[1]) * (.03 + .95 * a[3]), a[3] > .45 ? c2 : c1, sg * (.7 + .4 * a[3]), rung * a[3] ** 1.5, .5)
    this.phan = this.pha = 0
  }
  // vây ngọn lửa: gốc g, hướng h, mặt quay về n
  vay(g, h, n, dai, rong, { cong = 0, rung = .03, c = '#ffffff', lat = 1 } = {}) {
    const e = h.clone().normalize(), b = e.clone().cross(n).normalize(), N = b.clone().cross(e).normalize(), o = this.lua, q = []; for (let i = 0; i <= 3; i++) { const t = i / 3; q.push([-1, 0, 1].map(s => [g.clone().addScaledVector(e, dai * t).addScaledVector(b, s * rong / 2 * (1 - .12 * t)).addScaledVector(N, cong * t * t + (s ? 0 : rong * .13 * (1 - t))), N.clone().addScaledVector(b, s * .45).normalize(), lat > 0 ? (s + 1) / 2 : (1 - s) / 2, t])) }
    for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) for (const [a, k] of [[i, j], [i, j + 1], [i + 1, j + 1], [i, j], [i + 1, j + 1], [i + 1, j]]) { const d = q[a][k]; this.dinh(d[0], d[1], o[0] + (o[2] - o[0]) * d[2], o[1] + (o[3] - o[1]) * d[3], c, 1, rung * d[3] * d[3]) }
  }
  xuat() {
    const n = this.P.length / 3, g = new T.BufferGeometry(), nn = new Int8Array(n * 4), cc = new Uint8Array(n * 4)
    for (let i = 0; i < n; i++) { const l = Math.hypot(this.N[i * 3], this.N[i * 3 + 1], this.N[i * 3 + 2]) || 1; for (let j = 0; j < 3; j++) nn[i * 4 + j] = Math.round(this.N[i * 3 + j] / l * 127); for (let j = 0; j < 4; j++) cc[i * 4 + j] = Math.round(this.C[i * 4 + j] * 255) }
    g.setAttribute('position', new T.Float32BufferAttribute(this.P, 3)); g.setAttribute('normal', new T.BufferAttribute(nn, 4, true)); g.setAttribute('uv', new T.Float32BufferAttribute(this.U, 2)); g.setAttribute('color', new T.BufferAttribute(cc, 4, true)); g.setAttribute('dv', new T.Float32BufferAttribute(this.D, 4)); g.computeBoundingSphere(); g.boundingSphere.radius += .3
    this.P = this.N = this.U = this.C = this.D = null; return g
  }
}
// ===== mặt sọ: các mặt cắt dọc theo z [z, nửa rộng, đỉnh, giữa, đáy], nội suy mượt
const CAT = [[-.36, .29, .29, .02, -.24], [-.15, .385, .41, .04, -.3], [.08, .43, .47, .04, -.3], [.28, .405, .475, .03, -.24], [.42, .36, .41, .03, -.13], [.56, .3, .285, .05, -.07], [.72, .272, .225, .05, -.05], [.88, .278, .215, .06, -.045], [1.0, .262, .25, .08, -.03], [1.09, .205, .235, .09, .0], [1.15, .05, .15, .095, .05]]
const noi = (B, z, k) => { let i = 0; while (i < B.length - 2 && z > B[i + 1][0]) i++; const t = kep((z - B[i][0]) / (B[i + 1][0] - B[i][0]), 0, 1), a = B[Math.max(0, i - 1)][k], b = B[i][k], c = B[i + 1][k], d = B[Math.min(B.length - 1, i + 2)][k]; return .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t) }
const GO = [[.2, .43, .4, .13, .05, 0, 1, .3], [0, .47, .22, .2, .055, 0, 1, .3], [.41, -.02, .18, .17, .055, 1, 0, .2], [.16, .16, 1.0, .1, .05, .9, .3, .2], [.3, .1, .62, .13, .02, 1, .2, 0]] // các gò nổi: x,y,z, tầm, cao, hướng
const mat = (z, a) => {
  const w = noi(CAT, z, 1), dn = noi(CAT, z, 2), g = noi(CAT, z, 3), day = noi(CAT, z, 4), s = Math.sin(a), c = Math.cos(a), pv = z > .4 ? .45 : .8, p = V(w * Math.sign(s) * Math.abs(s) ** .82, c >= 0 ? g + (dn - g) * c ** .92 : g - (g - day) * (-c) ** pv, z)
  for (const [x, y, zz, r, h, X, Y, Z] of GO) for (const e of x ? [-1, 1] : [1]) { const k = Math.exp(-((p.x - e * x) ** 2 + (p.y - y) ** 2 + (z - zz) ** 2) / (r * r)) * h; p.x += e * X * k; p.y += Y * k; p.z += Z * k }
  p.y += .013 * Math.sin(z * 58) * Math.exp(-p.x * p.x / .02) * em(.55, .63, z) * (1 - em(.86, .95, z)) * (c > 0 ? 1 : 0)
  return p
}
const phap = (z, a) => mat(z, a + .05).sub(mat(z, a - .05)).cross(mat(Math.min(1.15, z + .02), a).sub(mat(Math.max(-.36, z - .02), a))).normalize().negate()
// ===== đầu trên
const dungSo = (k, DT) => {
  const b = new Gom(DT), { long: [L1, L2, L3, L4], vang: KV, sung, tai, do: DO } = k.dau; b.trang = [120, 320]; b.soi = OD.soi; b.lua = OD.lua
  // mặt nạ
  {
    const nz = DT ? 26 : 40, na = DT ? 26 : 40, o = OD.mat_na, m = OD.mieng, A = [], B = []; for (let i = 0; i <= nz; i++) { const z = -.36 + 1.51 * i / nz, h = [], n = []; for (let j = 0; j <= na; j++) { const a = -PI + TAU * j / na; h.push(mat(z, a)); n.push(phap(z, a)) } A.push(h); B.push(n) }
    for (let i = 0; i < nz; i++) for (let j = 0; j < na; j++) { const g = Math.abs(-PI + TAU * (j + .5) / na), z = -.36 + 1.51 * (i + .5) / nz, trong = z > .3 && g > 1.98; for (const [x, y] of [[i, j], [i + 1, j], [i + 1, j + 1], [i, j], [i + 1, j + 1], [i, j + 1]]) { const p = A[x][y], n = B[x][y], v = x / nz; if (trong) b.dinh(p, V(0, -1, 0), m[0] + (m[2] - m[0]) * (.5 + p.x / .7), m[1] + (m[3] - m[1]) * kep((p.z - .3) / .85, 0, 1), '#ffffff', .9); else b.dinh(p, n, o[0] + (o[2] - o[0]) * kep(Math.abs(-PI + TAU * y / na) / 1.98, 0, .995), o[1] + (o[3] - o[1]) * v, '#ffffff', z < -.1 ? .75 : 1) } }
  }
  const td = (z, a, d = 0) => mat(z, a).addScaledVector(phap(z, a), d)
  // môi trên: dải đỏ phồng, chỉ kim tuyến chạy trên
  const moi = s => t => { const z = .26 + .87 * t; return V(s * (noi(CAT, z, 1) * .985 + .01) * (t > .9 ? Math.max(0, 1 - ((t - .9) / .1) ** 2) : 1), -.03 + .055 * em(.55, 1, t) - .1 * (1 - em(0, .3, t)), z + .02 * em(.8, 1, t)) }
  for (const s of [-1, 1]) { const f = moi(s), P = [...Array(20)].map((_, i) => f(i / 19)); b.ong(P, t => .042 - .006 * t, DO, DT ? 14 : 22, DT ? 6 : 9, { loai: .3 }); b.ong(P.map((p, i) => p.clone().add(V(s * .02, .04, 0))), () => .0125, KV, DT ? 10 : 18, 4, { loai: 1 }) }
  // dây kim tuyến uốn mây trên má và cạnh mũi
  const cuon = (z0, a0, r0, r1, v, c, g0, d) => { for (const s of [-1, 1]) { const P = []; for (let i = 0; i <= 18; i++) { const t = i / 18, g = g0 + t * v * TAU, r = r1 + (r0 - r1) * t; P.push(td(z0 + r * Math.cos(g), s * (a0 + r * Math.sin(g) / .36), .008)) } b.ong(P, () => d, c, DT ? 16 : 30, 4, { loai: 1 }) } }
  cuon(.12, 1.62, .13, .02, 1.5, KV, 1.2, .012); cuon(.74, 1.28, .085, .012, 1.4, KV, 3.4, .0095); cuon(-.12, 1.25, .1, .015, 1.4, KV, 4, .01)
  // mũi sư tử: cánh mũi nở, lỗ mũi, viền kim
  for (const s of [-1, 1]) { b.cau([s * .105, .19, 1.055], .098, k.mat.sang, [1.08, .92, .95], 14, { loai: .3 }); b.cau([s * .118, .185, 1.128], .046, '#3a0a08', [1, .85, .55], 10); b.vanh([s * .118, .187, 1.13], .05, .012, KV, [s * .35, .1, 1], 16); b.vanh([s * .105, .2, 1.05], .102, .011, DO, [s * .9, .35, .25], 18, { loai: .3 }); b.bong([s * .235, .115, 1.03], .048, L3, L4, 46) }
  b.cau([0, .245, 1.1], .06, DO, [1.25, .8, .8], 10, { loai: 1 }); b.cau([0, .155, 1.15], .045, k.mat.sang, [1, .8, .7], 8); for (let i = 0; i < 5; i++) { const p = td(.62 + i * .072, 0, .012); b.cau([p.x, p.y, p.z], .034 - .003 * i, i % 2 ? DO : KV, [1.2, .5, .75], 8, { loai: 1 }) }
  for (const s of [-1, 1]) {
    // mắt lồi, vành kim, quầng đỏ, mí chớp
    const h = V(s * .34, .1, 1).normalize(), q = new T.Quaternion().setFromUnitVectors(V(0, 0, 1), h), x = s * MAT[0], y = MAT[1], z = MAT[2]
    if (k.la) { // rồng mây: hai đèn pin làm mắt
      const d = V(x, y, z), a = d.clone().addScaledVector(h, -.2), e = d.clone().addScaledVector(h, .06); b.ong([a, a.clone().lerp(e, .5), e], t => .085 + .03 * em(.6, .8, t), t => t > .55 ? '#c7ccd2' : '#8a9097', 8, 14, { loai: 1 }); b.vanh(e.toArray(), .112, .017, '#e2e5e8', h.toArray(), 22); b.khoi(new T.SphereGeometry(.1, 14, 5, 0, TAU, 0, PI / 2).rotateX(PI / 2).scale(1, 1, .4).applyQuaternion(q).translate(e.x, e.y, e.z), '#fffbe0', { loai: 1 })
      for (let i = 0; i < 3; i++) b.vanh(a.clone().lerp(e, .12 + i * .16).toArray(), .092, .008, '#5c6268', h.toArray(), 14)
    } else {
      b.phan = PHAN.mat; const g = new T.SphereGeometry(.142, 18, 8, 0, TAU, 0, PI * .56).rotateX(PI / 2), p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, .5 + p.getX(i) / .284 * .98, .5 + p.getY(i) / .284 * .98); b.khoi(g.scale(1, 1, .92).applyQuaternion(q).translate(x, y, z), '#ffffff', { o: OD.mat, loai: .8 }); b.phan = 0
      b.cau([x - h.x * .05, y, z - .05], .158, DO, [1, 1, .72], 14, { q }); b.vanh([x - h.x * .01, y, z - .012], .155, .021, KV, h.toArray(), 24); b.vanh([x - h.x * .03, y, z - .03], .178, .014, k.mat.trang, h.toArray(), 24, { loai: 0 })
      b.phan = PHAN.mi; b.khoi(new T.SphereGeometry(.157, 14, 6, 0, TAU, 0, PI * .5).scale(1, 1, .95).applyQuaternion(q).translate(x, y, z), '#ffffff', { loai: .3, o: [150, 540, 420, 640] }); b.phan = 0
    }
    // lông mày rồng: hai lớp lông dày hất ngược ra sau, thêm vây lửa
    const my = [[s * .1, .37, .58], [s * .16, .485, .52], [s * .27, .545, .4], [s * .42, .47, .26], [s * .5, .4, .06]], cm = new T.CatmullRomCurve3(my.map(a => V(...a)), false, 'centripetal'), fm = t => cm.getPoint(t)
    b.dai(fm, () => V(s * .25, 1, .15), 210, .062, .14, { c1: L3, c2: L4, xuoi: [s * .15, .35, -.55], co: t => .5 + .72 * Math.sin(PI * Math.min(1, t * 1.05)) ** .8, m: DT ? 9 : 14, rung: .018 })
    for (let i = 0; i < (DT ? 4 : 5); i++) { const t = .2 + i * .19, p = fm(t); b.vay(p.clone().add(V(0, -.02, -.02)), V(s * (.2 + i * .16), 1 - i * .12, -.45 - i * .12), V(s * .1, .35, 1), .3 + .05 * Math.sin(i * 1.3), .15, { cong: .03, rung: .025, lat: s }) }
    // lông quanh hốc mắt dưới và gò má
    const ma = new T.CatmullRomCurve3([V(s * .12, .2, .6), V(s * .27, .165, .56), V(s * .4, .2, .42), V(s * .46, .33, .28)]); b.dai(t => ma.getPoint(t), () => V(s * .6, -.5, .8), 80, .026, .062, { c1: L1, c2: L2, xuoi: [s * .3, -.3, 0], m: 7, C: 3, rong: .7, co: t => .2 + .95 * Math.sin(PI * t) })
    // lông môi trên xoè về phía sau
    const mo = new T.CatmullRomCurve3([V(s * .28, -.055, .86), V(s * .32, -.07, .62), V(s * .41, -.13, .36), V(s * .47, -.2, .12), V(s * .46, -.22, -.1)]); b.dai(t => mo.getPoint(t), () => V(s, -.15, 0), 190, .052, .125, { c1: L3, c2: L4, xuoi: [s * .1, -.12, -.6], goc: [-1.6, 1.6], co: t => .55 + .7 * t, m: DT ? 8 : 12, rung: .016 })
    // vây má: năm ngọn lửa xoè quạt
    for (let i = 0; i < 5; i++) { const g = -.75 + i * .42; b.vay(V(s * .42, .02 + .19 * Math.sin(g), .02), V(s * (.75 + .1 * Math.cos(g)), .95 * Math.sin(g), -.62), V(s * .55, 0, .85), .46 + .1 * Math.cos(g * 1.2), .21, { cong: -.05, rung: .05, lat: g > 0 ? s : -s }) }
    // sừng gạc nai: thân cong ba nhánh, đốt vàng, đế bông
    if (k.sungMay) sungMay(b, k, s, DT); else {
      const cs = new T.Color(sung[0]), ct = new T.Color(sung[1]), mau = t => cs.clone().lerp(ct, em(.15, 1, t)), S = new T.CatmullRomCurve3([V(s * .165, .45, .12), V(s * .22, .68, .02), V(s * .35, .9, -.14), V(s * .39, 1.13, -.4), V(s * .31, 1.32, -.68)]), nh = (t, P, r) => { const g = S.getPoint(t); b.ong([g, ...P.map(p => g.clone().add(V(s * p[0], p[1], p[2])))], u => r * (1 - .82 * u), u => mau(t + (1 - t) * u * 1.1), DT ? 7 : 11, DT ? 6 : 8, { loai: .3 }) }
      b.ong(S, t => .068 * (1 - .74 * t) + .008 * Math.sin(t * 40) * (1 - t), mau, DT ? 16 : 28, DT ? 7 : 10, { loai: .3 }); nh(.24, [[.02, .13, .12], [.05, .3, .17], [.0, .44, .13]], .045); nh(.5, [[.14, .09, .02], [.25, .24, -.02], [.24, .4, -.1]], .042); nh(.74, [[.1, .1, -.02], [.14, .22, -.1]], .032)
      for (const t of [.1, .16, .33, .58]) { const p = S.getPoint(t), e = S.getTangent(t); b.vanh(p.toArray(), .068 * (1 - .74 * t) + .012, .012, t < .3 ? DO : KV, e.toArray(), 14) } b.dai(t => V(s * .165 + .085 * Math.cos(t * TAU), .47, .12 + .085 * Math.sin(t * TAU)), t => V(Math.cos(t * TAU), .5, Math.sin(t * TAU)), 46, .026, .06, { c1: L3, c2: L4, m: 7, C: 3, xuoi: [0, .2, 0], rong: .7 })
    }
    // tai: vành ngoài lá cong, lòng tai đỏ, viền lông
    b.phan = PHAN.tai; b.phu = s
    { const g = V(s * TAI[0], TAI[1], TAI[2]), e = V(s * .82, .5, -.35).normalize(), n = V(-s * .25, .1, 1).normalize(), c = e.clone().cross(n).normalize(), d = .36, H = []; for (let i = 0; i <= 7; i++) { const t = i / 7, w = .115 * Math.sin(PI * Math.min(1, t * .86 + .14)) ** .8 * (t > .99 ? .1 : 1), r = []; for (let j = 0; j <= 4; j++) { const u = j / 2 - 1; r.push([g.clone().addScaledVector(e, d * t).addScaledVector(c, w * u).addScaledVector(n, -.07 * (1 - u * u) * Math.sin(PI * t) + .03 * t * t), n.clone().addScaledVector(c, u * -.8).normalize()]) } H.push(r) }
      for (let i = 0; i < 7; i++) for (let j = 0; j < 4; j++) for (const [m, w] of [[tai[1], .006], [tai[0], -.006]]) for (const [x, y] of [[i, j], [i + 1, j], [i + 1, j + 1], [i, j], [i + 1, j + 1], [i, j + 1]]) { const p = H[x][y]; b.dinh(p[0].clone().addScaledVector(n, w), w > 0 ? p[1] : p[1].clone().negate(), 120, 320, m, w > 0 ? .75 + .35 * x / 7 : 1, 0, .2) }
      const vien = t => { const i = Math.abs(t * 2 - 1), q = H[Math.min(7, Math.round((1 - i) * 7))][t < .5 ? 0 : 4]; return q[0].clone().addScaledVector(n, .004) }, W = [...Array(15)].map((_, i) => vien(i / 14)), cw = new T.CatmullRomCurve3(W, false, 'centripetal'); b.dai(t => cw.getPoint(t), (t, p) => p.clone().sub(g.clone().addScaledVector(e, d * .5)), 90, .017, .06, { c1: L1, c2: L2, m: 10, C: 3, xuoi: [0, 0, 0], rong: .7 }) }
    b.phan = b.phu = 0
    // râu dài hai bên mép uốn cong, đầu râu có hạt bông
    b.phan = PHAN.rau; b.pha = s > 0 ? 0 : 2.2; const rd = [V(s * .2, .11, 1.06), V(s * .4, .28, 1.24), V(s * .68, .24, 1.27), V(s * .9, -.02, 1.13), V(s * .98, -.34, .92), V(s * 1.12, -.48, .72), V(s * 1.24, -.36, .56)]; b.ong(rd, t => .024 * (1 - .78 * t), t => new T.Color(DO).lerp(b.m(L4), em(.1, .8, t)), DT ? 26 : 40, DT ? 5 : 7, { loai: .3, rung: t => .17 * t * t }); b.phan = b.pha = 0
    for (let i = 0; i < 3; i++) b.lon([V(s * .24, .08 - i * .03, .98 - i * .06), V(s * (.36 + i * .03), .02 - i * .06, .95 - i * .1), V(s * (.5 + i * .02), -.16 - i * .08, .82 - i * .12), V(s * (.54 + i * .03), -.36 - i * .06, .66 - i * .12)], .03, L3, L4, V(s, .2, .4), .07)
  }
  // trán: gương tròn, cánh sen kim tuyến, viên ngọc đỏ trên bệ lửa
  { const h = V(0, .8, .75).normalize(), q = new T.Quaternion().setFromUnitVectors(V(0, 0, 1), h), p0 = V(0, .56, .405), T2 = (x, y, z) => V(x, y, z).applyQuaternion(q).add(p0); b.vanh(p0.toArray(), .098, .02, KV, h.toArray(), 22); b.cau(p0.toArray(), .1, DO, [1, 1, .3], 14, { q, loai: .3 }); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU, c = T2(.125 * Math.cos(a), .125 * Math.sin(a), -.005); b.cau(c.toArray(), .032, i % 2 ? KV : L4, [1, 1, .5], 7, { q, loai: 1 }) } b.cau(T2(0, 0, .035).toArray(), .072, k.ngoc, [1, 1, .95], 16, { loai: 1 }); b.cau(T2(-.022, .026, .1).toArray(), .013, '#ffffff', [1, 1, 1], 6, { loai: 1 })
    for (const [x, d, r] of [[0, .4, .22], [-.075, .29, .15], [.075, .29, .15]]) b.vay(T2(x, .07, -.04), V(x * 3, 1, -.12), V(0, .1, 1), d, r, { cong: -.04, rung: .02, lat: x < 0 ? -1 : 1 })
    for (let i = 0; i < 7; i++) { const a = (i - 3) * .3, p = td(.27 - Math.abs(i - 3) * .018, a, .012), n = phap(.27, a); b.cau(p.toArray(), .026, '#e6eef4', [1, 1, .4], 8, { q: new T.Quaternion().setFromUnitVectors(V(0, 0, 1), n), loai: 1 }); b.vanh(p.toArray(), .028, .007, KV, n.toArray(), 10) } }
  // răng hàm trên và nanh cong
  for (let i = 0; i < 11; i++) { const t = (i - 5) / 5, x = .205 * Math.sin(t * 1.45), z = .73 + .345 * Math.cos(t * 1.45); if (Math.abs(i - 5) === 3) continue; b.khoi(new T.ConeGeometry(.026, .085, DT ? 5 : 7).rotateX(PI).translate(x, -.065 + .03 * em(.9, 1.1, z), z), '#fffdf2', { loai: .3 }) }
  for (const s of [-1, 1]) { b.ong([V(s * .185, -.02, .945), V(s * .205, -.13, .975), V(s * .2, -.235, .945)], t => .036 * (1 - .9 * t), '#fffdf2', 6, 7, { loai: .3 }); b.ong([V(s * .23, -.05, .62), V(s * .25, -.13, .63), V(s * .24, -.2, .6)], t => .032 * (1 - .9 * t), '#fffdf2', 5, 6, { loai: .3 }); for (let i = 0; i < 3; i++) b.khoi(new T.ConeGeometry(.026, .08, 5).rotateX(PI).translate(s * (.232 + .012 * i), -.085 - i * .012, .53 - i * .075), '#fffdf2', { loai: .3 }) }
  // bờm: ba vành lông quanh gáy rồi lọn dài bay về sau
  for (const [z, r, sl, L, c1, c2] of [[-.02, 1.0, 210, .15, L1, L2], [-.2, 1.0, 230, .19, L3, L4], [-.36, .98, 220, .21, L1, L2]]) b.dai(t => { const a = -2.25 + 4.5 * t; return td(Math.max(-.35, z), a, .02).multiplyScalar(1).setZ(z) }, (t, p) => V(p.x, p.y - .04, .05), sl, .06, L * r, { c1, c2, xuoi: [0, -.05, -.75], m: DT ? 12 : 20, rung: .02 })
  const nl = DT ? 17 : 27; for (let l = 0; l < 3; l++) for (let i = 0; i < nl; i++) { const a = -2.3 + 4.6 * (i + (l % 2) * .5) / (nl - .5), x = Math.sin(a), y = Math.cos(a), r0 = .36 - l * .02, z0 = -.12 - l * .13, d = (.5 + .16 * Math.sin(i * 2.3 + l)) * (1 - .12 * l), g = V(x * r0, .04 + y * r0, z0); b.lon([g, g.clone().add(V(x * .17, y * .17 + .03, -.1)), g.clone().add(V(x * .27, y * .25 - .02, -d * .55)), g.clone().add(V(x * .24, y * .2 - .12, -d)), g.clone().add(V(x * .3, y * .24 - .14, -d * 1.3))], .062, l % 2 ? L3 : L1, l % 2 ? L4 : L2, V(x, y, .3), .075) }
  // mào dọc đỉnh đầu
  for (let i = 0; i < 5; i++) { const z = .22 - i * .13, p = td(Math.max(-.34, z), 0, -.01).setZ(z); b.vay(p, V(0, .85, -.55), V(1, 0, 0), .3 + .06 * Math.sin(i), .2, { rung: .04, lat: 1 }) }
  return b.xuat()
}
// sừng rồng mây: dây mây uốn cong, quấn lạt, lá mây hai bên
const sungMay = (b, k, s, DT) => {
  const S = new T.CatmullRomCurve3([V(s * .165, .44, .1), V(s * .25, .72, -.02), V(s * .37, .98, -.22), V(s * .4, 1.2, -.52), V(s * .33, 1.32, -.84)]), nhanh = [[.3, [[.0, .14, .12], [.03, .32, .16]]], [.55, [[.14, .1, .02], [.26, .28, -.04]]]]
  b.ong(S, t => .05 * (1 - .66 * t), t => t % .1 < .05 ? '#c99548' : '#b07c34', DT ? 18 : 30, 7, { loai: .3 }); for (const [t, P] of nhanh) { const g = S.getPoint(t); b.ong([g, ...P.map(p => g.clone().add(V(s * p[0], p[1], p[2])))], u => .034 * (1 - .75 * u), '#c08b40', 8, 6, { loai: .3 }) }
  for (let i = 0; i < 9; i++) { const t = .03 + i * .045, p = S.getPoint(t); b.vanh(p.toArray(), .053 * (1 - .6 * t), .009, i % 3 ? '#e4c07c' : '#7a5420', S.getTangent(t).toArray(), 10, { loai: 0 }) }
  const c = k.dau.long; for (let i = 0; i < 16; i++) { const t = .2 + i * .05, p = S.getPoint(Math.min(1, t)), e = S.getTangent(Math.min(1, t)); for (const q of [-1, 1]) b.chom(p, V(q * .75, .35, .1).addScaledVector(e, .7).normalize(), .24 * (1 - .4 * t), .055, V(0, .5, .8), c[0], c[1], b.rr(.9, 1.15), .015) }
}
// ===== hàm dưới: gốc ở khớp hàm, há ngậm bằng cách xoay quanh trục x
const CH = [[-.1, .23, .0, -.05, -.1], [.1, .245, .0, -.06, -.125], [.3, .225, .0, -.06, -.12], [.5, .19, .01, -.045, -.105], [.64, .145, .03, -.02, -.085], [.72, .05, .03, -.01, -.05]]
const dungHam = (k, DT) => {
  const b = new Gom(DT), { long: [L1, L2, L3, L4], vang: KV, do: DO, rau } = k.dau; b.trang = [120, 320]; b.soi = OD.soi; b.lua = OD.lua
  const f = (z, a) => { const w = noi(CH, z, 1), t = noi(CH, z, 2), g = noi(CH, z, 3), d = noi(CH, z, 4), s = Math.sin(a), c = Math.cos(a); return V(w * Math.sign(s) * Math.abs(s) ** .7, c >= 0 ? g + (t - g) * c ** .4 : g - (g - d) * (-c) ** .8, z) }, nz = DT ? 12 : 18, na = DT ? 16 : 22, o = OD.mat_na, m = OD.mieng
  for (let i = 0; i < nz; i++) for (let j = 0; j < na; j++) { const trong = Math.abs(-PI + TAU * (j + .5) / na) < 1.3; for (const [x, y] of [[i, j], [i + 1, j], [i + 1, j + 1], [i, j], [i + 1, j + 1], [i, j + 1]]) { const z = -.1 + .82 * x / nz, a = -PI + TAU * y / na, p = f(z, a), n = f(z, a + .05).sub(f(z, a - .05)).cross(f(Math.min(.72, z + .02), a).sub(f(Math.max(-.1, z - .02), a))).normalize().negate(); if (trong) b.dinh(p, V(0, 1, 0), m[0] + (m[2] - m[0]) * (.5 + p.x / .56), m[1] + (m[3] - m[1]) * x / nz, '#ffffff'); else b.dinh(p, n, o[0] + (o[2] - o[0]) * (.98 - .9 * Math.min(1, (Math.abs(a) - 1.3) / 1.84)), o[1] + (o[3] - o[1]) * (.35 + .6 * x / nz), '#ffffff') } }
  // môi dưới, dây kim tuyến
  const vi = (e, y) => [...Array(17)].map((_, i) => { const t = i / 16 * 2 - 1, a = t * PI * .5, z = .02 + .665 * Math.cos(a) ** .8; return V(Math.sign(t) * (noi(CH, Math.min(.66, z), 1) + e) * Math.min(1, Math.abs(Math.sin(a)) ** .45 * 1.02), y + .03 * em(.45, .7, z), z + e) }); b.ong(vi(.005, -.012), () => .034, DO, DT ? 22 : 34, DT ? 6 : 8, { loai: .3 }); b.ong(vi(.028, -.045), () => .012, KV, DT ? 22 : 34, 4, { loai: 1 })
  // răng dưới, nanh dưới
  for (let i = 0; i < 9; i++) { const t = (i - 4) / 4, x = .16 * Math.sin(t * 1.45), z = .38 + .27 * Math.cos(t * 1.45); if (Math.abs(i - 4) === 3) continue; b.khoi(new T.ConeGeometry(.023, .075, DT ? 5 : 7).translate(x, .045 + .02 * em(.5, .7, z), z), '#fffdf2', { loai: .3 }) } for (const s of [-1, 1]) { b.ong([V(s * .145, .0, .565), V(s * .165, .1, .59), V(s * .155, .185, .57)], t => .032 * (1 - .9 * t), '#fffdf2', 6, 7, { loai: .3 }); for (let i = 0; i < 3; i++) b.khoi(new T.ConeGeometry(.024, .07, 5).translate(s * (.19 + .008 * i), .035, .36 - i * .08), '#fffdf2', { loai: .3 }) }
  // lưỡi dài, đầu lưỡi cong lên, uốn lượn theo nhịp
  b.phan = PHAN.luoi; { const n = DT ? 9 : 14, H = [], c = new T.CatmullRomCurve3([V(0, .01, .06), V(0, .055, .28), V(0, .05, .5), V(0, .0, .7), V(0, .045, .84)]); for (let i = 0; i <= n; i++) { const t = i / n, p = c.getPoint(t), w = .1 * (1 - .15 * t) * (t > .82 ? Math.sqrt(Math.max(0, 1 - ((t - .82) / .185) ** 2)) : 1), r = []; for (let j = 0; j <= 6; j++) { const u = j / 3 - 1; r.push([V(p.x + w * u, p.y + .025 * (1 - u * u) - .012 * (1 - Math.abs(u)) ** 3, p.z), V(u * .5, 1, 0), j / 6, t]) } H.push(r) } const L = OD.luoi; for (const d of [0, -.022]) for (let i = 0; i < n; i++) for (let j = 0; j < 6; j++) for (const [x, y] of [[i, j], [i + 1, j], [i + 1, j + 1], [i, j], [i + 1, j + 1], [i, j + 1]]) { const q = H[x][y]; b.dinh(q[0].clone().add(V(0, d * (1 - Math.abs(y / 3 - 1)), 0)), d ? V(0, -1, 0) : q[1], L[0] + (L[2] - L[0]) * q[2], L[1] + (L[3] - L[1]) * q[3], '#ffffff', d ? .7 : 1, q[3] * q[3], .3) } } b.phan = 0
  // lông cằm, râu tua dài
  const cam = new T.CatmullRomCurve3([V(-.24, -.05, -.02), V(-.235, -.08, .25), V(-.16, -.09, .55), V(0, -.085, .68), V(.16, -.09, .55), V(.235, -.08, .25), V(.24, -.05, -.02)]); b.dai(t => cam.getPoint(t), (t, p) => V(p.x, -.25, p.z - .2), 210, .042, .1, { c1: L3, c2: L4, xuoi: [0, -.4, -.35], m: DT ? 12 : 20, rung: .014 })
  for (let l = 0; l < 3; l++) { const n = DT ? 9 : 13; for (let i = 0; i < n; i++) { const t = .22 + .56 * (i + b.rr(.3, .7)) / n, p = cam.getPoint(t).add(V(0, -.02, -l * .07)), d = (.62 - .5 * Math.abs(t - .5)) * b.rr(.8, 1.1), x = p.x * 1.2; b.lon([p, p.clone().add(V(x * .12, -d * .3, .07)), p.clone().add(V(x * .3, -d * .68, .05)), p.clone().add(V(x * .45, -d, -.05))], .036, rau[0], rau[1], V(p.x * .5, 0, 1), .08) } }
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) b.vay(V(s * .225, -.06, .06 + i * .13), V(s * .6, -.55, -.75), V(s * .8, 0, .5), .27, .13, { cong: -.03, rung: .03, lat: -s })
  return b.xuat()
}
export const KHOP = [0, -.13, .3]
export const dungDau = (k, DT) => ({ so: dungSo(k, DT), ham: dungHam(k, DT) })
