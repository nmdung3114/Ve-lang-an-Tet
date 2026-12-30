// Bộ dựng khối mịn dùng chung cho đồ vật và rồng đèn. Chỉ dựa vào three.js nên main.js gọi được ngay lúc nạp trang.
// Lớp Khoi ở đây cùng cách gọi với Khoi trong c3_chung.js, nên mỗi mẫu trong do_vat.js chạy được với cả hai.
import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

export const PI = Math.PI, TAU = PI * 2, V = (x, y, z) => new T.Vector3(x, y, z)
export const kep = (x, a, b) => Math.max(a, Math.min(b, x))
const MAU = new Map(), mauCua = c => { if (c.isColor) return c; let m = MAU.get(c); if (!m) MAU.set(c, m = new T.Color(c)); return m }
const xoay = r => new T.Matrix4().makeRotationFromEuler(new T.Euler(...r))

// Số ngẫu nhiên riêng của từng mẫu, không đụng dãy số chung của làng
export const xucXac = (hat = 7) => { let s = hat >>> 0; const R = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296 }; return { R, rr: (a, b) => a + (b - a) * R(), pick: a => a[R() * a.length | 0] } }

export class Khoi {
  constructor() { this.g = [] }
  // nhận một khối three.js, c là màu hoặc hàm màu theo toạ độ
  them(g, c) {
    if (!g.index) g.setIndex([...Array(g.attributes.position.count).keys()])
    const P = g.attributes.position, n = P.count, a = new Float32Array(n * 3), f = typeof c === 'function' ? c : null, m0 = f ? null : mauCua(c)
    for (let i = 0; i < n; i++) { const m = f ? mauCua(f(P.getX(i), P.getY(i), P.getZ(i))) : m0; a[i * 3] = m.r; a[i * 3 + 1] = m.g; a[i * 3 + 2] = m.b }
    g.setAttribute('color', new T.BufferAttribute(a, 3)); g.deleteAttribute('uv'); this.g.push(g); return this
  }
  o(x, y, z, r, c, s = [1, 1, 1], n = 12, rot) { const g = new T.SphereGeometry(r, n, Math.max(4, n * .7 | 0)).scale(...s); if (rot) g.applyMatrix4(xoay(rot)); return this.them(g.translate(x, y, z), c) }
  ong(a, b, r1, r2, c, n = 9, ho = false) { const A = V(...a), d = V(...b).sub(A), l = d.length(), g = new T.CylinderGeometry(r2, r1, l, n, 1, ho).translate(0, l / 2, 0); g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize())); return this.them(g.translate(A.x, A.y, A.z), c) }
  hop(w, h, d, x, y, z, c, rot) { const g = new T.BoxGeometry(w, h, d); if (rot) g.applyMatrix4(xoay(rot)); return this.them(g.translate(x, y, z), c) }
  tien(P, x, y, z, c, n = 16, s = [1, 1, 1]) { return this.them(new T.LatheGeometry(P.map(p => new T.Vector2(...p)), n).scale(...s).translate(x, y, z), c) }
  day(P, r, c, n = 16, m = 5) { return this.them(new T.TubeGeometry(new T.CatmullRomCurve3(P.map(p => p.isVector3 ? p : V(...p))), n, r, m), c) }
  vong(R, r, x, y, z, c, rot, n = 18, s = [1, 1, 1]) { const g = new T.TorusGeometry(R, r, 6, n).scale(...s); if (rot) g.applyMatrix4(xoay(rot)); return this.them(g.translate(x, y, z), c) }
  gop() { const g = mergeGeometries(this.g); this.g = []; return g }
}

// Lưới mịn từ nhiều hàng điểm H[i][j] = [x,y,z]; kin: hàng khép vòng
export const luoi = (H, kin = false) => {
  const m = H[0].length, P = [], I = [], w = kin ? m : m - 1
  for (const h of H) for (const p of h) P.push(p[0], p[1], p[2])
  for (let i = 0; i < H.length - 1; i++) for (let j = 0; j < w; j++) { const a = i * m + j, b = i * m + (j + 1) % m; I.push(a, b, b + m, a, b + m, a + m) }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g
}

// Hộp bo cạnh: ba tấm vát, đủ mềm mà nhẹ (44 tam giác)
export const hopBo = (w, h, d, b = .01) => {
  const x = w / 2, y = h / 2, z = d / 2; b = Math.min(b, x * .9, y * .9, z * .9); const v = (X, Z, Y, c) => [[X - c, Y, -Z], [X, Y, -Z + c], [X, Y, Z - c], [X - c, Y, Z], [-X + c, Y, Z], [-X, Y, Z - c], [-X, Y, -Z + c], [-X + c, Y, -Z]]
  const H = [v(x - b, z - b, -y, b * .5), v(x, z, -y + b, b), v(x, z, y - b, b), v(x - b, z - b, y, b * .5)], P = [], I = []
  for (const r of H) for (const p of r) P.push(...p)
  for (let i = 0; i < 3; i++) for (let j = 0; j < 8; j++) { const a = i * 8 + j, c = i * 8 + (j + 1) % 8; I.push(a, a + 8, c, c, a + 8, c + 8) }
  for (let j = 1; j < 7; j++) { I.push(0, j, j + 1); I.push(24, 24 + j + 1, 24 + j) }
  let g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g = g.toNonIndexed(); g.computeVertexNormals(); return g
}

// Ống thuôn chạy theo đường cong, bán kính r(t); có bịt đầu bằng cách thu nhỏ
export const ongCong = (A, r, n = 12, m = 6, det = 1) => {
  const cv = new T.CatmullRomCurve3(A.map(a => a.isVector3 ? a : V(...a)), false, 'centripetal'), F = cv.computeFrenetFrames(n), H = [], f = typeof r === 'function' ? r : () => r
  for (let i = 0; i <= n; i++) { const p = cv.getPointAt(i / n), k = f(i / n), h = []; for (let j = 0; j < m; j++) { const a = -j / m * TAU, q = p.clone().addScaledVector(F.normals[i], Math.cos(a) * k).addScaledVector(F.binormals[i], Math.sin(a) * k * det); h.push([q.x, q.y, q.z]) } H.push(h) }
  return luoi(H, true)
}

// Phiến lá hay ngọn lửa: gốc g, hướng h, mặt quay về n; cong lên theo n
export const la = (g, h, n, dai, rong, { cong = 0, doan = 3, map = .5, long = .12, xoe = 0 } = {}) => {
  const e = h.clone().normalize(), b = e.clone().cross(n).normalize(), N = b.clone().cross(e).normalize(), H = []
  for (let i = 0; i <= doan; i++) { const t = i / doan, w = rong / 2 * Math.max(.02, Math.sin(PI * Math.pow(kep(t * .97 + .03, 0, 1), map))), p = g.clone().addScaledVector(e, dai * t).addScaledVector(N, cong * dai * t * t).addScaledVector(b, xoe * dai * t * t); H.push([-1, 0, 1].map(s => { const q = p.clone().addScaledVector(b, s * w).addScaledVector(N, s ? long * w : 0); return [q.x, q.y, q.z] })) }
  return luoi(H)
}

// Lá nhỏ bốn đỉnh gập đôi theo gân: chỉ hai tam giác, dùng khi cần rất nhiều lá
export const laNho = (g, h, n, dai, rong) => {
  const e = h.clone().normalize(), b = e.clone().cross(n).normalize(), N = b.clone().cross(e).normalize(), t = g.clone().addScaledVector(e, dai).addScaledVector(N, -dai * .16), m = g.clone().addScaledVector(e, dai * .45).addScaledVector(N, rong * .22), P = []
  for (const p of [g, m.clone().addScaledVector(b, rong / 2), t, g, t, m.clone().addScaledVector(b, -rong / 2)]) P.push(p.x, p.y, p.z)
  const q = new T.BufferGeometry(); q.setAttribute('position', new T.Float32BufferAttribute(P, 3)); q.computeVertexNormals(); return q
}
