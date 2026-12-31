// Vật lý bàn bi-a lỗ (thuần số, không vẽ): bi trượt rồi lăn, va nhau, va băng, xoáy, rơi lỗ.
// Gốc ở giữa mặt bàn, x dọc bàn, z ngang bàn, mét và giây. Đoán: hệ số nỉ, băng lấy theo bàn phổ thông.
export const DAI = 1.27, NGANG = .635, BK = .0286
const G = 9.81, TRUOT = .2, LAN = .0155, QUAY = .044, NAY = .94, BANG = .76
const LG = .078, LB = .064 // nửa miệng lỗ góc (đo dọc băng), lỗ giữa
export const LO = []
for (const i of [-1, 1]) for (const j of [-1, 1]) LO.push({ x: i * (DAI + .021), z: j * (NGANG + .021), r: .064, goc: 1, nx: i * .7071, nz: j * .7071 })
for (const j of [-1, 1]) LO.push({ x: 0, z: j * (NGANG + .046), r: .057, goc: 0, nx: 0, nz: j })
// ----- sáu thanh băng và mười hai má lỗ
export const DOAN = []
for (const j of [-1, 1]) for (const i of [-1, 1]) {
  DOAN.push([i * LB, j * NGANG, i * (DAI - LG), j * NGANG])
  DOAN.push([i * LB, j * NGANG, i * (LB - .014), j * (NGANG + .06)])
  DOAN.push([i * (DAI - LG), j * NGANG, i * (DAI - LG + .046), j * (NGANG + .058)])
  DOAN.push([i * DAI, j * (NGANG - LG), i * (DAI + .058), j * (NGANG - LG + .046)])
}
for (const i of [-1, 1]) DOAN.push([i * DAI, -NGANG + LG, i * DAI, NGANG - LG])
export const taoBi = so => ({ so, x: 0, z: 0, vx: 0, vz: 0, wx: 0, wy: 0, wz: 0, roi: false, lo: -1 })
export const taoBan = () => ({ bi: Array.from({ length: 16 }, (_, i) => taoBi(i)), t: 0, dau: -1, bang: 0, roi: [], nghe: null })
export const chep = b => ({ bi: b.bi.map(q => ({ ...q })), t: 0, dau: -1, bang: 0, roi: [], nghe: null })
// xếp tam giác: bi 8 ở giữa, hai góc đáy khác nhóm
export function xep(b, rnd = Math.random) {
  const con = [1, 2, 3, 4, 5, 6, 7, 9, 10, 11, 12, 13, 14, 15]
  for (let i = con.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [con[i], con[j]] = [con[j], con[i]] }
  const o = Array(15); o[4] = 8
  const a = con.findIndex(s => s < 8); o[10] = con.splice(a, 1)[0]; const c = con.findIndex(s => s > 8); o[14] = con.splice(c, 1)[0]
  for (let i = 0; i < 15; i++) if (!o[i]) o[i] = con.pop()
  let k = 0; const h = BK * 2.012
  for (let c2 = 0; c2 < 5; c2++) for (let d = 0; d <= c2; d++) { const q = b.bi[o[k++]]; dung(q); q.roi = false; q.lo = -1; q.x = DAI / 2 + c2 * h * .8661 + (rnd() - .5) * .0003; q.z = (d - c2 / 2) * h + (rnd() - .5) * .0003 }
  const q = b.bi[0]; dung(q); q.roi = false; q.lo = -1; q.x = -DAI / 2; q.z = 0
  b.t = 0; b.dau = -1; b.bang = 0; b.roi = []
  return b
}
const dung = q => { q.vx = q.vz = q.wx = q.wy = q.wz = 0 }
export const dangLan = q => !q.roi && (q.vx !== 0 || q.vz !== 0 || q.wx !== 0 || q.wz !== 0)
export const yen = b => { for (const q of b.bi) if (dangLan(q)) return false; return true }
export const nangLuong = b => { let e = 0; for (const q of b.bi) if (!q.roi) e += .5 * (q.vx * q.vx + q.vz * q.vz) + .2 * BK * BK * (q.wx * q.wx + q.wy * q.wy + q.wz * q.wz); return e }
// đánh bi cái: hướng (dx, dz), tốc độ, chấm xoáy ngang và dọc từ -1 đến 1
export function danh(b, dx, dz, v, xn = 0, xd = 0) {
  const q = b.bi[0], l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l
  q.vx = dx * v; q.vz = dz * v
  const w = 2.5 * v / BK * .5
  q.wx = dz * w * xd; q.wz = -dx * w * xd; q.wy = w * xn
  b.t = 0; b.dau = -1; b.bang = 0; b.roi = []
}
// một bi trong dt giây trên mặt nỉ
function truot(q, dt) {
  const ux = q.vx + q.wz * BK, uz = q.vz - q.wx * BK, u = Math.hypot(ux, uz), kc = 3.5 * TRUOT * G * dt
  if (u > kc && u > 1e-4) {
    const ax = -TRUOT * G * ux / u, az = -TRUOT * G * uz / u
    q.vx += ax * dt; q.vz += az * dt; q.wx -= 2.5 / BK * az * dt; q.wz += 2.5 / BK * ax * dt
  } else {
    if (u > 0) { q.vx -= ux * 2 / 7; q.vz -= uz * 2 / 7 }
    const v = Math.hypot(q.vx, q.vz), m = LAN * G * dt
    if (v <= m) { q.vx = q.vz = q.wx = q.wz = 0 } else { const f = 1 - m / v; q.vx *= f; q.vz *= f; q.wz = -q.vx / BK; q.wx = q.vz / BK }
  }
  const mw = 2.5 * QUAY * G / BK * dt * .5; q.wy = Math.abs(q.wy) <= mw ? 0 : q.wy - Math.sign(q.wy) * mw
}
function vaBang(b, q) {
  if (Math.abs(q.x) < DAI - BK && Math.abs(q.z) < NGANG - BK) return
  for (const d of DOAN) {
    const ex = d[2] - d[0], ez = d[3] - d[1]; let k = ((q.x - d[0]) * ex + (q.z - d[1]) * ez) / (ex * ex + ez * ez); k = k < 0 ? 0 : k > 1 ? 1 : k
    let nx = q.x - d[0] - ex * k, nz = q.z - d[1] - ez * k; const l = Math.hypot(nx, nz)
    if (l >= BK || l < 1e-9) continue
    nx /= l; nz /= l
    const vn = q.vx * nx + q.vz * nz
    q.x += nx * (BK - l); q.z += nz * (BK - l)
    if (vn >= 0) continue
    const e = BANG - .05 * Math.min(3, -vn), tx = -nz, tz = nx, vt = q.vx * tx + q.vz * tz
    // xoáy ngang cọ vào băng
    const ut = vt - q.wy * BK, j = Math.sign(ut) * Math.min(Math.abs(ut) * 2 / 7, .16 * (1 + e) * -vn)
    const vt2 = vt - j; q.wy += 2.5 * j / BK
    q.vx = nx * -e * vn + tx * vt2; q.vz = nz * -e * vn + tz * vt2
    q.wx *= .35; q.wz *= .35
    if (b.dau >= 0) b.bang++
    if (b.nghe) b.nghe('bang', -vn, q)
  }
}
function vaBi(b, p, q, dt) {
  let dx = q.x - p.x, dz = q.z - p.z, d2 = dx * dx + dz * dz
  if (d2 >= 4 * BK * BK) return
  const rx = q.vx - p.vx, rz = q.vz - p.vz
  if (dx * rx + dz * rz < 0) { // lùi về đúng lúc chạm rồi mới đổi vận tốc
    const A = rx * rx + rz * rz, B = dx * rx + dz * rz, D = B * B - A * (d2 - 4 * BK * BK)
    let t = A > 1e-9 && D > 0 ? (-B - Math.sqrt(D)) / A : 0; t = t < -dt ? -dt : t > 0 ? 0 : t
    p.x += p.vx * t; p.z += p.vz * t; q.x += q.vx * t; q.z += q.vz * t
    dx = q.x - p.x; dz = q.z - p.z; const d = Math.hypot(dx, dz) || 1e-9; dx /= d; dz /= d
    const vn = rx * dx + rz * dz
    if (vn < 0) {
      const j = -(1 + NAY) * vn / 2
      p.vx -= j * dx; p.vz -= j * dz; q.vx += j * dx; q.vz += j * dz
      if (b.dau < 0 && (p.so === 0 || q.so === 0)) b.dau = p.so || q.so
      if (b.nghe) b.nghe('bi', -vn, q)
    }
    p.x -= p.vx * t; p.z -= p.vz * t; q.x -= q.vx * t; q.z -= q.vz * t
    dx = q.x - p.x; dz = q.z - p.z; d2 = dx * dx + dz * dz
  }
  const d = Math.sqrt(d2) || 1e-9, h = (2 * BK - d) / 2
  if (h > 0) { dx /= d; dz /= d; p.x -= dx * h; p.z -= dz * h; q.x += dx * h; q.z += dz * h }
}
function roiLo(b, q) {
  if (Math.abs(q.z) < NGANG - .03) return
  let gan = -1, g = 9
  for (let i = 0; i < 6; i++) { const l = LO[i], d = Math.hypot(q.x - l.x, q.z - l.z) - l.r; if (d < g) { g = d; gan = i } }
  if (g < 0 || Math.abs(q.x) > DAI + .075 || Math.abs(q.z) > NGANG + .075) { q.roi = true; q.lo = gan; const v = Math.hypot(q.vx, q.vz); dung(q); b.roi.push(q.so); if (b.nghe) b.nghe('lo', v, q) }
}
export const BUOC = 1 / 600
export function buoc(b, dt = BUOC) {
  const B = b.bi
  for (const q of B) if (dangLan(q)) { truot(q, dt); q.x += q.vx * dt; q.z += q.vz * dt } else if (!q.roi && q.wy) q.wy *= .99
  for (let i = 0; i < 16; i++) if (dangLan(B[i])) for (let j = 0; j < 16; j++) if (i !== j && !B[j].roi && (j > i || !dangLan(B[j]))) vaBi(b, B[i], B[j], dt)
  for (const q of B) if (dangLan(q)) { vaBang(b, q); roiLo(b, q) }
  b.t += dt
}
// chạy tới khi mọi bi dừng
export function chayHet(b, dt = BUOC, het = 30) { while (!yen(b) && b.t < het) buoc(b, dt); return b }
// đường ngắm: bi cái đi thẳng theo hướng, gặp gì trước. Ghi vào ra (không tạo mới)
export function duDoan(b, dx, dz, ra) {
  const c = b.bi[0], l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l
  ra.bi = -1; let t = 9
  for (const q of b.bi) if (q.so && !q.roi) {
    const ex = q.x - c.x, ez = q.z - c.z, k = ex * dx + ez * dz; if (k <= 0) continue
    const h2 = ex * ex + ez * ez - k * k, R = 4 * BK * BK; if (h2 >= R) continue
    const s = k - Math.sqrt(R - h2); if (s < t && s > -.001) { t = s; ra.bi = q.so }
  }
  if (ra.bi < 0) {
    if (dx) t = Math.min(t, ((dx > 0 ? DAI - BK : -DAI + BK) - c.x) / dx)
    if (dz) t = Math.min(t, ((dz > 0 ? NGANG - BK : -NGANG + BK) - c.z) / dz)
  }
  t = Math.max(0, t); ra.x = c.x + dx * t; ra.z = c.z + dz * t
  if (ra.bi >= 0) {
    const q = b.bi[ra.bi]; let nx = q.x - ra.x, nz = q.z - ra.z; const n = Math.hypot(nx, nz) || 1; nx /= n; nz /= n
    ra.nx = nx; ra.nz = nz; const k = dx * nx + dz * nz; ra.day = k; ra.tx = dx - nx * k; ra.tz = dz - nz * k
  }
  return ra
}
// đặt được bi cái ở đây không
export const datDuoc = (b, x, z) => Math.abs(x) <= DAI - BK && Math.abs(z) <= NGANG - BK && b.bi.every(q => !q.so || q.roi || Math.hypot(q.x - x, q.z - z) > 2 * BK + .001)
