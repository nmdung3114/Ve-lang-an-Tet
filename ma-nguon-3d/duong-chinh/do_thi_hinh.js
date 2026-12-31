// Gom hình cho khu đô thị: mỗi vật liệu một khối, có chỉ số, nén còn 28 byte một đỉnh.
import * as D from './main.js'
import { Gom } from './canh3.js'
import { ra, trongNha } from './do_thi_so.js'
const { T, PI, V } = D
export const TRANG = [2036, 1012, 8, 8]
// khung đặt công trình: +x ra đường, +z dọc mặt tiền
export const khungNha = q => {
  const [a, b] = ra(...trongNha(q, 0, 0)), [c, d] = ra(...trongNha(q, 1, 0)), [e, f] = ra(...trongNha(q, 0, 1))
  return new T.Matrix4().makeBasis(V(c - a, 0, d - b), V(0, 1, 0), V(e - a, 0, f - b)).setPosition(a, 0, b)
}
export const khungUV = new T.Matrix4().makeBasis(V(ra(1, 0)[0] - ra(0, 0)[0], 0, ra(1, 0)[1] - ra(0, 0)[1]), V(0, 1, 0), V(ra(0, 1)[0] - ra(0, 0)[0], 0, ra(0, 1)[1] - ra(0, 0)[1])).setPosition(ra(0, 0)[0], 0, ra(0, 0)[1])
// Gom thêm ống, bi, tấm hai mặt
export class Gom2 extends Gom {
  constructor(trang = TRANG) { super(); this.tr = trang }
  xong() { return this } // mauNhaPho trả thẳng khối gom, nén sau
  h(x0, x1, y0, y1, z0, z1, m, f, bo = '') { return this.hop(x0, x1, y0, y1, z0, z1, this.tr, m, f, bo) }
  ong(a, b, r1, r2, m, n = 6, f, day = false) {
    const A = V(...a), d = V(...b).sub(A), k = d.clone().normalize(), u = Math.abs(k.y) > .9 ? V(1, 0, 0) : V(0, 1, 0); u.cross(k).normalize(); const w = k.clone().cross(u), p = (i, r, t) => { const g = i / n * 2 * PI, c = Math.cos(g) * r, s = Math.sin(g) * r; return [A.x + d.x * t + u.x * c + w.x * s, A.y + d.y * t + u.y * c + w.y * s, A.z + d.z * t + u.z * c + w.z * s] }
    for (let i = 0; i < n; i++) { this.mat([p(i, r1, 0), p(i + 1, r1, 0), p(i + 1, r2, 1), p(i, r2, 1)], this.tr, m, f); if (day) this.mat([p(i, r2, 1), p(i + 1, r2, 1), b, b], this.tr, m, f) }
    return this
  }
  cau(x, y, z, r, m, f, n = 7, k = 5, sy = 1) {
    const p = (i, j) => { const a = i / n * 2 * PI, b = -PI / 2 + j / k * PI; return [x + r * Math.cos(b) * Math.cos(a), y + r * sy * Math.sin(b), z - r * Math.cos(b) * Math.sin(a)] }
    for (let j = 0; j < k; j++) for (let i = 0; i < n; i++) this.mat(j ? [p(i, j), p(i + 1, j), p(i + 1, j + 1), p(i, j + 1)] : [p(i, 0), p(i + 1, 1), p(i, 1), p(i, 1)], this.tr, m, f)
    return this
  }
  // tấm hai mặt
  hai(P, r, m, f) { this.mat(P, r, m, f); return this.mat([P[1], P[0], P[3], P[2]], r, m, f) }
}
// khối nén: nhận các Gom kèm khung đặt và màu nhuộm
const X = new T.Vector3(), CC = new T.Color()
export class Nen {
  constructor(w = 2048, h = 1024) { this.p = []; this.n = []; this.c = []; this.u = []; this.k = []; this.i = []; this.w = w; this.hh = h }
  nhan(g, mt, nhuom) {
    const e = mt ? mt.elements : null, t = nhuom ? CC.set(nhuom) : null, tr = t && t.r, tg = t && t.g, tb = t && t.b
    for (let i = 0; i < g.p.length / 3; i += 6) {
      const o = this.p.length / 3
      for (const j of [0, 1, 2, 5]) {
        const a = i + j, x = g.p[a * 3], y = g.p[a * 3 + 1], z = g.p[a * 3 + 2], l = g.n[a * 3], m = g.n[a * 3 + 1], n = g.n[a * 3 + 2]
        if (e) { this.p.push(e[0] * x + e[4] * y + e[8] * z + e[12], e[1] * x + e[5] * y + e[9] * z + e[13], e[2] * x + e[6] * y + e[10] * z + e[14]); this.n.push(e[0] * l + e[4] * m + e[8] * n, e[1] * l + e[5] * m + e[9] * n, e[2] * l + e[6] * m + e[10] * n) } else { this.p.push(x, y, z); this.n.push(l, m, n) }
        const q = t && g.k[a * 3 + 1] ? 1 : 0; this.c.push(g.c[a * 3] * (q ? tr : 1), g.c[a * 3 + 1] * (q ? tg : 1), g.c[a * 3 + 2] * (q ? tb : 1))
        this.u.push(g.u[a * 2], g.u[a * 2 + 1]); this.k.push(g.k[a * 3], 0, g.k[a * 3 + 2])
      }
      this.i.push(o, o + 1, o + 2); const P = this.p, s = (o + 2) * 3; if (P[s] !== P[s + 3] || P[s + 1] !== P[s + 4] || P[s + 2] !== P[s + 5]) this.i.push(o, o + 2, o + 3)
    }
    return this
  }
  // tk: có dữ liệu sáng đêm; lap: vân lặp (toạ độ vân ngoài 0..1)
  hinh(vl, { tk = 1, lap = 0, bong = true, nua = 0 } = {}) {
    const n = this.p.length / 3, g = new T.BufferGeometry(), N = new Int8Array(n * 4), C = new Uint8Array(n * 4), kep = v => Math.max(0, Math.min(255, Math.round(v * 255)))
    if (!n) return null
    for (let i = 0; i < n; i++) { for (let j = 0; j < 3; j++) { N[i * 4 + j] = Math.max(-127, Math.min(127, this.n[i * 3 + j] * 127)); C[i * 4 + j] = kep(this.c[i * 3 + j] * (nua ? .5 : 1)) } C[i * 4 + 3] = 255 }
    g.setAttribute('position', new T.BufferAttribute(new Float32Array(this.p), 3)); g.setAttribute('normal', new T.BufferAttribute(N, 4, true)); g.setAttribute('color', new T.BufferAttribute(C, 4, true))
    if (lap) g.setAttribute('uv', new T.BufferAttribute(new Float32Array(this.u), 2)); else { const U = new Uint16Array(n * 2); for (let i = 0; i < U.length; i++) U[i] = Math.max(0, Math.min(65535, this.u[i] * 65535)); g.setAttribute('uv', new T.BufferAttribute(U, 2, true)) }
    if (tk) { const K = new Uint8Array(n * 4); for (let i = 0; i < n; i++) for (let j = 0; j < 3; j++) K[i * 4 + j] = kep(this.k[i * 3 + j]); g.setAttribute('kt', new T.BufferAttribute(K, 4, true)) }
    g.setIndex(n > 65535 ? new T.Uint32BufferAttribute(this.i, 1) : new T.Uint16BufferAttribute(this.i, 1)); g.computeBoundingSphere()
    const m = new T.Mesh(g, vl); m.castShadow = bong; m.receiveShadow = true; m.userData.khongChan = true; this.p = this.n = this.c = this.u = this.k = this.i = null; return m
  }
}
// mặt đất và gờ: vân lặp theo mét
export class Nen2 extends Nen {
  constructor(sz) { super(); this.sz = sz }
  // đa giác lồi nằm ngang, [[u,v],...] trong khung khu
  phang(P, y, m) {
    const c = CC.set(m), o = this.p.length / 3, r = c.r, g = c.g, b = c.b
    for (const [u, v] of P) { const [x, z] = ra(u, v); this.p.push(x, y, z); this.n.push(0, 1, 0); this.c.push(r, g, b); this.u.push(u / this.sz, v / this.sz); this.k.push(0, 0, 0) }
    let dt = 0; for (let i = 0; i < P.length; i++) { const a = P[i], q = P[(i + 1) % P.length]; dt += a[0] * q[1] - q[0] * a[1] }
    for (let i = 1; i + 1 < P.length; i++) dt > 0 ? this.i.push(o, o + i + 1, o + i) : this.i.push(o, o + i, o + i + 1)
    return this
  }
  o(u0, v0, u1, v1, y, m) { return this.phang([[u0, v0], [u1, v0], [u1, v1], [u0, v1]], y, m) }
  // mặt đứng từ (u0,v0) tới (u1,v1), quay về bên phải hướng đi khi nhìn từ trên
  dung(u0, v0, u1, v1, y0, y1, m, u2 = u0, v2 = v0, u3 = u1, v3 = v1) {
    const c = CC.set(m), o = this.p.length / 3, l = Math.hypot(u1 - u0, v1 - v0), P = [[u0, v0, y0, 0], [u1, v1, y0, l], [u3, v3, y1, l], [u2, v2, y1, 0]].map(([u, v, y, k]) => { const [x, z] = ra(u, v); return [x, y, z, k] })
    const a = V(P[1][0] - P[0][0], P[1][1] - P[0][1], P[1][2] - P[0][2]), b = V(P[3][0] - P[0][0], P[3][1] - P[0][1], P[3][2] - P[0][2]), n = a.cross(b).normalize()
    for (const q of P) { this.p.push(q[0], q[1], q[2]); this.n.push(n.x, n.y, n.z); this.c.push(c.r, c.g, c.b); this.u.push(q[3] / this.sz, q[1] / this.sz); this.k.push(0, 0, 0) }
    this.i.push(o, o + 1, o + 2, o, o + 2, o + 3); return this
  }
}
export const maTran = (x, y, z, ry = 0, s = 1) => new T.Matrix4().compose(V(x, y, z), new T.Quaternion().setFromAxisAngle(V(0, 1, 0), ry), V(s, s, s))
