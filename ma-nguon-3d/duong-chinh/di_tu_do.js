// Đi tự do theo toạ độ thế giới (x,z): lưới chiếm chỗ dựng một lần lúc nạp, va chạm trượt dọc tường,
// độ cao chân trên cầu, suy ra (s,d) của tuyến gần nhất, và mấy cánh cổng sắt tự mở khi lại gần.
import { NEN, NUOC, CHAN, KHONG_CHAN, DI_XA } from './dang_ky.js'
import { LOI } from './cau_noi.js'
import * as CL from './cuoi_lang_so.js'
import { trongCon } from './con_chua_so.js'

const O = .25            // cỡ ô (m)
const KH = 64            // số ô một cạnh mảnh, mảnh 16 m
const X0 = -768, Z0 = -768, NX = 136, NZ = 96
const TUONG = 1, NUOC_ = 2, CAO = 4 // vật chặn người; nước; tường cao chặn máy quay
const BK = .38           // bán kính người, tính tới tâm ô
const XA_NHAT = 95       // đi xa đường làng nhất bấy nhiêu mét
const kep = (x, a, b) => Math.max(a, Math.min(b, x))

export const taoDiTuDo = c => {
const { T, D, sc, P4, GH, tuyen } = c, { V, at, pt, PI } = D
const manh = new Array(NX * NZ).fill(null)

// ===== đọc, ghi ô =====
const dong = (x, z, bit) => {
  const i = Math.floor((x - X0) / O), j = Math.floor((z - Z0) / O), a = i >> 6, b = j >> 6
  if (a < 0 || b < 0 || a >= NX || b >= NZ) return
  const m = manh[b * NX + a] || (manh[b * NX + a] = new Uint8Array(KH * KH))
  m[(j & 63) * KH + (i & 63)] |= bit
}
const xoa = (x, z, bit) => {
  const i = Math.floor((x - X0) / O), j = Math.floor((z - Z0) / O), a = i >> 6, b = j >> 6
  const m = a < 0 || b < 0 || a >= NX || b >= NZ ? null : manh[b * NX + a]
  if (m) m[(j & 63) * KH + (i & 63)] &= ~bit
}
const doc = (i, j) => {
  const a = i >> 6, b = j >> 6
  if (a < 0 || b < 0 || a >= NX || b >= NZ) return 0
  const m = manh[b * NX + a]
  return m ? m[(j & 63) * KH + (i & 63)] : 0
}
const o = (x, z) => doc(Math.floor((x - X0) / O), Math.floor((z - Z0) / O))

// ===== mặt đi được không nằm ở y=0 =====
// cầu cong bắc qua con ngòi: độ cong giống cauG2 trong main.js
const cauCong = (s, w) => {
  const [p, t] = at(s), a = D.RB - 1, b = D.RE + 1, r = w / 2 - .02, q = [pt(s, a - .3), pt(s, b + .3)]
  return { x0: Math.min(q[0].x, q[1].x) - 2, x1: Math.max(q[0].x, q[1].x) + 2, z0: Math.min(q[0].z, q[1].z) - 2, z1: Math.max(q[0].z, q[1].z) + 2,
    cao: (x, z) => {
      const X = x - p.x, Z = z - p.z, d = -X * t.z + Z * t.x, l = X * t.x + Z * t.z
      return Math.abs(l) > r || d < a - .3 || d > b + .3 ? null : .11 + .62 * Math.max(0, Math.sin(PI * kep((d - a) / (b - a), 0, 1)))
    } }
}
// sàn phẳng hình chữ nhật đặt theo khung đường: dọc l0..l1 tính từ s, ngang d0..d1
const sanPhang = (s, l0, l1, d0, d1, y = 0) => {
  const [p, t] = at(s), g = [[l0, d0], [l0, d1], [l1, d0], [l1, d1]].map(([l, d]) => [p.x + t.x * l - t.z * d, p.z + t.z * l + t.x * d])
  return { x0: Math.min(...g.map(q => q[0])), x1: Math.max(...g.map(q => q[0])), z0: Math.min(...g.map(q => q[1])), z1: Math.max(...g.map(q => q[1])),
    cao: (x, z) => {
      const X = x - p.x, Z = z - p.z, d = -X * t.z + Z * t.x, l = X * t.x + Z * t.z
      return l >= l0 && l <= l1 && d >= d0 && d <= d1 ? y : null
    } }
}
const SAN = [cauCong(D.cauS[0], 2.8), cauCong(D.cauS[1], 2.6), cauCong(D.cauS[2], 2.6), cauCong(D.cauS[3], 3),
  sanPhang(477, -10.4, 10.4, 4, 15), sanPhang(P4.SC, -18.5, 18.5, -5, 5), ...LOI.map(q => sanPhang(q.s, q.l0, q.l1, q.d0, q.d1, q.y))]
const tatCaNen = () => SAN.concat(NEN)
// độ cao sàn cao nhất tại (x,z), null khi không có sàn nào
const sanTai = (x, z) => {
  let y = null
  for (const n of SAN) if (x >= n.x0 && x <= n.x1 && z >= n.z0 && z <= n.z1) { const h = n.cao(x, z); if (h !== null && h !== undefined && (y === null || h > y)) y = h }
  for (const n of NEN) if (x >= n.x0 && x <= n.x1 && z >= n.z0 && z <= n.z1) { const h = n.cao(x, z); if (h !== null && h !== undefined && (y === null || h > y)) y = h }
  return y
}

// tên loại mặt dưới chân ('tre', 'go', 'gach'...) khi đang đứng trên sàn có khai loai, không thì undefined
const loai = () => {
  let y = -9, l; const { x, z } = S
  for (const n of SAN.concat(NEN)) if (x >= n.x0 && x <= n.x1 && z >= n.z0 && z <= n.z1) { const h = n.cao(x, z); if (h !== null && h !== undefined && h >= y) { y = h; l = n.loai || (SAN.includes(n) ? 'gach' : undefined) } }
  return l
}

// ===== đóng dấu hình khối =====
let P = new Float64Array(30), Q = new Float64Array(30)
// cắt đa giác bằng mặt phẳng ngang; dau=1 giữ phần trên y, -1 giữ phần dưới
const cat = (n, y, dau) => {
  let m = 0
  for (let i = 0; i < n; i++) {
    const a = i * 3, b = (i + 1) % n * 3, ya = (P[a + 1] - y) * dau, yb = (P[b + 1] - y) * dau
    if (ya >= 0) { Q[m * 3] = P[a]; Q[m * 3 + 1] = P[a + 1]; Q[m * 3 + 2] = P[a + 2]; m++ }
    if (ya * yb < 0) { const t = ya / (ya - yb); for (let k = 0; k < 3; k++) Q[m * 3 + k] = P[a + k] + (P[b + k] - P[a + k]) * t; m++ }
  }
  const t = P; P = Q; Q = t
  return m
}
// tô đa giác phẳng (n đỉnh trong P) lên lưới: viền trước, ruột sau
const to = (n, bit) => {
  let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9, dt = 0
  for (let i = 0; i < n; i++) {
    const a = i * 3, b = (i + 1) % n * 3, x = P[a], z = P[a + 2], dx = P[b] - x, dz = P[b + 2] - z
    if (x < x0) x0 = x; if (x > x1) x1 = x; if (z < z0) z0 = z; if (z > z1) z1 = z
    dt += x * P[b + 2] - P[b] * z
    const k = Math.ceil(Math.sqrt(dx * dx + dz * dz) / .2)
    for (let j = 0; j <= k; j++) dong(x + dx * j / (k || 1), z + dz * j / (k || 1), bit)
  }
  if (Math.abs(dt) < .12 || x1 - x0 < O || z1 - z0 < O) return
  for (let j = Math.floor((z0 - Z0) / O); j <= (z1 - Z0) / O; j++) {
    const z = Z0 + (j + .5) * O; let a = 1e9, b = -1e9
    for (let i = 0; i < n; i++) {
      const p = i * 3, q = (i + 1) % n * 3, za = P[p + 2], zb = P[q + 2]
      if (za > z !== zb > z) { const x = P[p] + (P[q] - P[p]) * (z - za) / (zb - za); if (x < a) a = x; if (x > b) b = x }
    }
    for (let x = a; x < b; x += O) dong(x, z, bit)
  }
}
const CO_SAN = new Set() // mảnh có sàn cao: phải so theo độ cao sàn tại chỗ
// một tam giác, toạ độ thế giới; lon: tường lớn thì chặn cả máy quay
const tamGiac = (ax, ay, az, bx, by, bz, cx, cy, cz, lon) => {
  let y = 0
  if (CO_SAN.size) {
    const x = (ax + bx + cx) / 3, z = (az + bz + cz) / 3
    if (CO_SAN.has((Math.floor((z - Z0) / 16)) * NX + Math.floor((x - X0) / 16))) y = sanTai(x, z) || 0
  }
  const thap = Math.min(ay, by, cy) - y, cao = Math.max(ay, by, cy) - y
  if (thap < 1.6 && cao > .42) {
    P[0] = ax; P[1] = ay; P[2] = az; P[3] = bx; P[4] = by; P[5] = bz; P[6] = cx; P[7] = cy; P[8] = cz
    let n = cat(3, y + .42, 1); if (n) n = cat(n, y + 1.6, -1); if (n) to(n, TUONG)
  }
  if (lon && thap < 2.5 && cao > 1.7) {
    P[0] = ax; P[1] = ay; P[2] = az; P[3] = bx; P[4] = by; P[5] = bz; P[6] = cx; P[7] = cy; P[8] = cz
    let n = cat(3, y + 1.7, 1); if (n) n = cat(n, y + 2.5, -1); if (n) to(n, CAO)
  }
}
const lonKhong = (a, i, j, k) => {
  const ux = a[j] - a[i], uy = a[j + 1] - a[i + 1], uz = a[j + 2] - a[i + 2], vx = a[k] - a[i], vy = a[k + 1] - a[i + 1], vz = a[k + 2] - a[i + 2]
  return (uy * vz - uz * vy) ** 2 + (uz * vx - ux * vz) ** 2 + (ux * vy - uy * vx) ** 2 > .5
}
// quét mảng tam giác rời đã ở toạ độ thế giới
const quetMang = p => {
  for (let i = 0; i < p.length; i += 9) {
    const a = p[i + 1], b = p[i + 4], d = p[i + 7]
    if (a > 3.6 && b > 3.6 && d > 3.6 || a < .42 && b < .42 && d < .42) continue
    tamGiac(p[i], a, p[i + 2], p[i + 3], b, p[i + 5], p[i + 6], d, p[i + 8], lonKhong(p, i, i + 3, i + 6))
  }
}
const M1 = new T.Matrix4(), tam = V(0, 0, 0)
// quét một hình (kể cả hình nhân bản) đặt ngoài B
const quetHinh = (m, nhanBan = true) => {
  if (!m.isMesh || m.userData.khongChan || !m.geometry.attributes.position || !m.geometry.attributes.position.array) return
  if (m.isInstancedMesh && !nhanBan) return
  m.updateWorldMatrix(true, false)
  const g = m.geometry, p = g.attributes.position.array, ix = g.index && g.index.array, n = ix ? ix.length : p.length / 3, sl = m.isInstancedMesh ? m.count : 1
  if (n * sl > 6e5) return
  const w = new Float32Array(9)
  for (let q = 0; q < sl; q++) {
    if (m.isInstancedMesh) { m.getMatrixAt(q, M1); M1.premultiply(m.matrixWorld) } else M1.copy(m.matrixWorld)
    for (let i = 0; i < n; i += 3) {
      for (let k = 0; k < 3; k++) { const v = (ix ? ix[i + k] : i + k) * 3; tam.set(p[v], p[v + 1], p[v + 2]).applyMatrix4(M1); w[k * 3] = tam.x; w[k * 3 + 1] = tam.y; w[k * 3 + 2] = tam.z }
      quetMang(w)
    }
  }
}
const quetNhom = (g, nhanBan = false) => { g.updateMatrixWorld(true); g.traverse(m => quetHinh(m, nhanBan)) }
// tô kín một đa giác [[x,z],...]
const toHinh = (H, f) => {
  let z0 = 1e9, z1 = -1e9; for (const h of H) { z0 = Math.min(z0, h[1]); z1 = Math.max(z1, h[1]) }
  for (let j = Math.floor((z0 - Z0) / O); j <= (z1 - Z0) / O; j++) {
    const z = Z0 + (j + .5) * O, X = []
    for (let i = 0, k = H.length - 1; i < H.length; k = i++) { const a = H[i], b = H[k]; if (a[1] > z !== b[1] > z) X.push(a[0] + (b[0] - a[0]) * (z - a[1]) / (b[1] - a[1])) }
    X.sort((a, b) => a - b)
    for (let i = 0; i + 1 < X.length; i += 2) for (let x = (Math.floor((X[i] - X0) / O) + .5) * O + X0; x < X[i + 1]; x += O) if (x >= X[i]) f(x, z)
  }
}
const toTron = (x, z, r, bit) => { for (let a = -r; a <= r; a += O * .9) for (let b = -r; b <= r; b += O * .9) if (a * a + b * b <= r * r) dong(x + a, z + b, bit) }

// ===== cổng sắt: rút hình cánh cổng ra khỏi khối chung, dựng thành hai cánh tự mở khi lại gần =====
const CONG = []
const khungL = (s, k) => { const [p, t] = at(s); return new T.Matrix4().makeBasis(V(-t.z * k, 0, t.x * k), V(0, 1, 0), V(-t.x * k, 0, -t.z * k)).setPosition(p.x, 0, p.z) }
const lapCong = B => {
  const mat = new T.MeshStandardMaterial({ vertexColors: true, roughness: .5, metalness: .3, side: 2 }); mat.color.setScalar(1)
  for (const [s, k, x, z, r] of [[101, 1, -6.2, 0, 2.02], [477, 1, -6.4, 0, 2.02 * 1.08], [253, 1, -5, 0, 1.4], [599, 1, -5.1, 0, 1.6], [2081, -1, -6.6, 0, 1.5]]) {
    const F = khungL(s, k), N = F.clone().invert(), hai = [[], []], g = V(x, 0, z).applyMatrix4(F)
    for (const [kk, l] of B) {
      if (!kk.startsWith('kim|')) continue
      for (let i = l.length - 1; i >= 0; i--) {
        const p = l[i].attributes.position.array
        if (Math.abs(p[0] - g.x) > 5 || Math.abs(p[2] - g.z) > 5) continue
        let trong = true, tb = 0
        for (let j = 0; j < p.length && trong; j += 3) { tam.set(p[j], p[j + 1], p[j + 2]).applyMatrix4(N); tb += tam.z; if (Math.abs(tam.x - x) > .22 || Math.abs(tam.z - z) > r + .06 || tam.y > 3.4) trong = false }
        if (!trong) continue
        const q = l[i].clone().applyMatrix4(N), a = q.attributes.position.array; l.splice(i, 1); tb /= p.length / 3
        q.deleteAttribute('uv')
        // thanh ngang chạy hết cả cổng thì cắt đôi cho hai cánh
        if (Math.abs(tb - z) < .05 && [...a].some((v, j) => j % 3 === 2 && Math.abs(v - z) > r * .5)) {
          for (const e of [-1, 1]) { const h = q.clone(), b = h.attributes.position.array; for (let j = 2; j < b.length; j += 3) if ((b[j] - z) * e < 0) b[j] = z + e * .02; hai[e < 0 ? 0 : 1].push(h) }
        } else hai[tb < z ? 0 : 1].push(q)
      }
    }
    if (!hai[0].length || !hai[1].length) continue
    const canh = hai.map((l, i) => {
      const e = i ? 1 : -1, n = D.mergeGeometries(l); n.translate(-x, 0, -(z + e * r))
      const m = new T.Mesh(n, mat), b = new T.Group(), u = new T.Group(); b.matrixAutoUpdate = false; b.matrix.copy(F); u.position.set(x, 0, z + e * r); m.castShadow = true
      u.add(m); b.add(u); sc.add(b); return { u, e }
    })
    CONG.push({ x: g.x, z: g.z, r: Math.max(3.4, r + 2), canh, mo: 0 })
  }
}
// chậu hoa của nhà bên đặt lấn giữa miệng ngõ thì bỏ đi cho có lối vào: [s, phía]
const NGO = [[147, -1], [574, -1], [626.6, -1], [622.4, 1], [680.6, 1]]
const donNgo = B => {
  const N = NGO.map(([s, k]) => { const [p, t] = at(s); return [p.x, p.z, t.x, t.z, k] })
  const trongNgo = (x, z) => N.some(([px, pz, tx, tz, k]) => { const X = x - px, Z = z - pz; return Math.abs(X * tx + Z * tz) < 1.02 && (-X * tz + Z * tx) * k > 2.3 && (-X * tz + Z * tx) * k < 6.5 })
  for (const l of B.values()) for (let i = l.length - 1; i >= 0; i--) {
    const p = l[i].attributes.position.array
    if (!trongNgo(p[0], p[2])) continue
    let cao = 0, x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9
    for (let j = 0; j < p.length; j += 3) { cao = Math.max(cao, p[j + 1]); x0 = Math.min(x0, p[j]); x1 = Math.max(x1, p[j]); z0 = Math.min(z0, p[j + 2]); z1 = Math.max(z1, p[j + 2]) }
    if (cao > .2 && cao < 1.9 && x1 - x0 < 1.3 && z1 - z0 < 1.3 && trongNgo((x0 + x1) / 2, (z0 + z1) / 2)) l.splice(i, 1)
  }
}
// cổng ở gần thì mở vào trong
const buocCong = (x, z, dt) => {
  for (const g of CONG) {
    const l = Math.hypot(g.x - x, g.z - z), dich = l < g.r + 1.4 ? 1 : 0
    if (l > 60 && g.mo === 0 || g.mo === dich) continue
    g.mo = kep(g.mo + Math.sign(dich - g.mo) * dt * 1.6, 0, 1); const u = g.mo * g.mo * (3 - 2 * g.mo)
    for (const k of g.canh) k.u.rotation.y = k.e * u * 1.5
  }
}

// ===== dựng lưới, gọi một lần trước khi gộp khối =====
let tNap = 0
const dung = (B, I) => {
  const t0 = performance.now()
  for (const n of tatCaNen()) for (let z = Math.floor((n.z0 - Z0) / 16); z <= (n.z1 - Z0) / 16; z++) for (let x = Math.floor((n.x0 - X0) / 16); x <= (n.x1 - X0) / 16; x++) CO_SAN.add(z * NX + x)
  lapCong(B); donNgo(B)
  for (const [k, l] of B) {
    if (k.startsWith('den|') || k.startsWith('nuoc|') || k.startsWith('nhua|') || k.includes('|v')) continue // '|v': vỏ nhìn xa của khu dựng sau
    for (const g of l) quetMang(g.attributes.position.array)
  }
  for (const m of sc.children) if (m.isMesh) quetHinh(m)
  // gốc cây, xe dựng
  const goc = { bui: .45, nho: .16, si: .5 }
  for (const k in I) {
    if (k.startsWith('cay_') || k === 'cau') { const r = k === 'cau' ? .16 : goc[k.slice(4)] || .3; for (const m of I[k]) { const e = m.elements, y = e[13]; if (y < 1) toTron(e[12], e[14], r * Math.max(.8, Math.hypot(e[0], e[1], e[2])), TUONG) } }
    if (k === 'xedung') for (const m of I[k]) { const e = m.elements; for (const u of [-.6, -.3, 0, .3, .6]) toTron(e[12] + e[8] * u, e[14] + e[10] * u, .2, TUONG) }
    if (k === 'tien') for (const m of I[k]) { const e = m.elements; if (e[13] < 1.2 && e[13] > -.3) dong(e[12], e[14], TUONG) }
  }
  napKhai()
  tNap = performance.now() - t0
}
// những gì các nhóm khai trong dang_ky.js, và nước
const napKhai = () => {
  const hinhS = (s, w, d0, d1) => [[-w / 2, d0], [w / 2, d0], [w / 2, d1], [-w / 2, d1]].map(([l, d]) => { const [p, t] = at(s); return [p.x + t.x * l - t.z * d, p.z + t.z * l + t.x * d] })
  const dai = (s0, s1, d0, d1) => { const a = [], b = []; for (let s = s0; s <= s1; s += 12) { const p = pt(s, d0), q = pt(s, d1); a.push([p.x, p.z]); b.unshift([q.x, q.z]) } return a.concat(b) }
  const DN = window.MDEN ? Array.from({ length: 15 }, (_, i) => { const a = -PI / 2 + i * PI / 14, p = V(5 + 8 * Math.cos(a), 0, 8 * Math.sin(a)).applyMatrix4(window.MDEN); return [p.x, p.z] }) : null
  const HO = P4.HO ? [[-7, -27], [6, -28], [14, -17], [13, -3], [17, 10], [13, 25], [1, 29], [-11, 23], [-13, 8], [-7, -5], [-13, -17]].map(p => [P4.HO[0] + p[0], P4.HO[1] + p[1]]) : null
  const L = [...(window.NUOC || []), ...(window.NUOC_MOI ? window.NUOC_MOI() : [])].map(l => l.map(p => [p.x, p.z]))
  L.push(hinhS(78, 15, -24, -6), hinhS(303, 11, -26, -5.2), dai(P4.A4 + 20, P4.SC - 27, -64, -46)); if (DN) L.push(DN); if (HO) L.push(HO)
  for (const n of NUOC) L.push(n.hinh)
  for (const h of L) toHinh(h, (x, z) => { if (CO_SAN.has(Math.floor((z - Z0) / 16) * NX + Math.floor((x - X0) / 16)) && sanTai(x, z) !== null) return; dong(x, z, NUOC_) })
  for (const v of CHAN) v.hinh ? toHinh(v.hinh, (x, z) => dong(x, z, TUONG)) : toTron(v.x, v.z, v.r, TUONG)
  for (const v of KHONG_CHAN) for (let x = v.x0; x <= v.x1; x += O * .5) for (let z = v.z0; z <= v.z1; z += O * .5) xoa(x, z, TUONG)
}

// ===== tuyến gần nhất =====
const MAU = GH.map(([a, b]) => { const l = [], n = Math.ceil((b - a) / 4); for (let i = 0; i <= n; i++) { const s = a + (b - a) * i / n, p = at(s)[0]; l.push([p.x, p.z, s]) } return l })
// chiếu xuống một tuyến: [s, d, khoảng cách thật, ở đầu mút]
const chieu = (k, x, z) => {
  let m = 1e18, s = 0; for (const p of MAU[k]) { const q = (p[0] - x) ** 2 + (p[1] - z) ** 2; if (q < m) { m = q; s = p[2] } }
  for (let i = 0; i < 3; i++) { const [p, t] = at(s); s = kep(s + (x - p.x) * t.x + (z - p.z) * t.z, GH[k][0], GH[k][1]) }
  const [p, t] = at(s), X = x - p.x, Zz = z - p.z
  return [s, -X * t.z + Zz * t.x, Math.hypot(X, Zz), s <= GH[k][0] || s >= GH[k][1]]
}
// đổi (x,z) ra (s,d); k0 là tuyến đang theo, chỉ đổi khi tuyến khác gần hơn hẳn
const suy = (x, z, k0) => {
  let a = chieu(k0, x, z), b = null
  for (let k = 0; k < GH.length; k++) {
    if (k === k0) continue
    let m = 1e18; for (const p of MAU[k]) { const q = (p[0] - x) ** 2 + (p[1] - z) ** 2; if (q < m) m = q }
    if (Math.sqrt(m) > a[2] + 3) continue
    const c2 = chieu(k, x, z); if (!b || c2[2] < b[2]) b = c2
  }
  if (b && (b[2] < a[2] - 1.5 || a[3] && b[2] < a[2] + .01)) a = b
  return { s: a[0], d: a[1], kc: a[2] }
}

// ===== va chạm =====
const DONG = [] // chỗ chặn lúc có lúc không: {x,z,r,khi()}
const CAM = []  // vùng cấm vào khai bằng hàm (x,z)->bool
// quanh ao vuông cuối làng: đất đã dựng đủ bốn bờ nên không tính khoảng cách tới đường
const quanhAo = (x, z) => { const [a, b] = CL.nguoc(x, z); return a > -24 && a < 146 && b > -16 && b < 104 || trongCon(x, z) }
// hai đầu cầu tre: đứng lệch mà đi về phía cầu thì hút nhẹ vào giữa lối; h là hướng đi vào cầu
const DAU_CAU = [[CL.q(CL.CAU.a, CL.CAU.b0), CL.E.E2], [CL.q(CL.CAU.a, CL.CAU.b1), CL.E.E2.map(v => -v)]]
const hutCau = (vx, vz) => {
  for (const [[px, pz], [hx, hz]] of DAU_CAU) {
    const X = S.x - px, Z = S.z - pz, u = X * hx + Z * hz; if (u < -2.6 || u > 1.6) continue
    const l = X * -hz + Z * hx, v = Math.hypot(vx, vz), t = vx * hx + vz * hz
    if (Math.abs(l) < .12 || Math.abs(l) > 2.4 || t < v * .75) continue
    // giữ nguyên tốc độ, chỉ đổi hướng về trục cầu
    const e = -Math.sign(l) * Math.min(.95, Math.abs(l) * 1.1) * v, f = Math.sqrt(Math.max(0, v * v - e * e)) * (u < -.3 && Math.abs(l) > .8 ? .5 : 1)
    return [hx * f - hz * e, hz * f + hx * e]
  }
  return [vx, vz]
}
// trong phạm vi có mặt đất: đất làng, đất Phố Mới, và quanh tuyến 5
const coDat = (x, z) => x > -634 && x < 426 && z > -752 && z < 426 || x > 400 && x < 1310 && z > -485 && z < 376 || quanhAo(x, z) || DI_XA.some(v => x > v.x0 && x < v.x1 && z > v.z0 && z < v.z1) || GH.length > 4 && suy(x, z, 4).kc < 60
// đứng được ở (x,z) không, y là độ cao chân hiện tại
const trong = (x, z, y = 0) => {
  const i0 = Math.floor((x - BK - X0) / O), i1 = Math.floor((x + BK - X0) / O), j0 = Math.floor((z - BK - Z0) / O), j1 = Math.floor((z + BK - Z0) / O)
  for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
    const v = doc(i, j); if (!(v & 3)) continue
    const dx = X0 + (i + .5) * O - x, dz = Z0 + (j + .5) * O - z
    if (dx * dx + dz * dz < BK * BK) return false
  }
  for (const q of DONG) if ((q.x - x) ** 2 + (q.z - z) ** 2 < q.r * q.r && q.khi()) return false
  for (const f of CAM) if (f(x, z)) return false
  if (!coDat(x, z)) return false
  return Math.abs((sanTai(x, z) || 0) - y) < .55 || (sanTai(x, z) || 0) < y
}
const S = { x: 0, z: 0, y: 0, ben: 1, thoat: null, kc: 0, lach: null } // lach: đường vòng đang đi dở {p: các điểm, w: hướng muốn đi}
// chỗ trống gần nhất, thiên về phía lòng đường
const choTrong = (x, z) => {
  const q = suy(x, z, tuyen(c.s())), p = pt(q.s, 0), l = Math.hypot(p.x - x, p.z - z) || 1, hx = (p.x - x) / l, hz = (p.z - z) / l
  let tot = null, m = 1e9
  for (let r = .25; r < 7; r += .25) {
    for (let i = 0; i < 24; i++) {
      const a = i * PI / 12, u = x + r * Math.cos(a), v = z + r * Math.sin(a); if (!trong(u, v, S.y)) continue
      const g = r - .45 * r * (Math.cos(a) * hx + Math.sin(a) * hz); if (g < m) { m = g; tot = [u, v] }
    }
    if (tot && r > m + .5) break
  }
  return tot || [p.x, p.z]
}
// tìm đường vòng qua vật nhỏ trước mặt theo hướng w: lùi chút, sang ngang chưa tới 0,9 m, rồi tiến; tường dài thì trả null
const timLach = w => {
  const hx = Math.cos(w), hz = Math.sin(w)
  for (const e of [S.ben, -S.ben]) for (const lu of [0, .15, .3]) {
    const x = S.x - hx * lu, z = S.z - hz * lu
    if (lu && !(trong(x, z, S.y) && trong(S.x - hx * lu / 2, S.z - hz * lu / 2, S.y))) break
    for (let r = .08; r < .9; r += .08) {
      const u = x - hz * e * r, v = z + hx * e * r; if (!trong(u, v, S.y)) break
      let thong = true; for (let k = .1; k < lu + .75; k += .1) if (!trong(u + hx * k, v + hz * k, S.y)) { thong = false; break }
      if (thong) { S.ben = e; return { w, p: [...(lu ? [[x, z]] : []), [u, v], [u + hx * (lu + .3), v + hz * (lu + .3)]] } }
    }
  }
  return null
}
// ép vào góc tường: đổi bên trái phải quá hai lần mà vẫn ở nguyên chỗ thì đứng yên, khỏi rung
const NEO = { x: 0, z: 0, w: 9, n: 0 }
const quanh = w => {
  if (Math.hypot(S.x - NEO.x, S.z - NEO.z) > .15 || Math.cos(w - NEO.w) < .99) { NEO.x = S.x; NEO.z = S.z; NEO.w = w; NEO.n = 0 }
  return ++NEO.n > 2
}
const GOC = [0, 12, 25, 38, 50, 62, 73, 81].map(a => a * PI / 180)
// đi một bước, vx vz là tốc độ mong muốn (m/s); trả quãng đường đi được
const di = (dt, vx, vz) => {
  if (!trong(S.x, S.z, S.y)) {
    // lỡ kẹt trong ô chặn: tự lách ra chỗ trống gần nhất
    if (!S.thoat) S.thoat = choTrong(S.x, S.z)
    const [x, z] = S.thoat, l = Math.hypot(x - S.x, z - S.z), q = Math.min(l, 5 * dt)
    if (l < .02) S.thoat = null; else { S.x += (x - S.x) / l * q; S.z += (z - S.z) / l * q }
    return q
  }
  S.thoat = null
  ;[vx, vz] = hutCau(vx, vz)
  const v = Math.hypot(vx, vz), n = Math.max(1, Math.ceil(v * dt / .11)), b = v * dt / n; let xa = 0, lan = 0
  if (v < 1e-4) return 0
  const w = Math.atan2(vz, vx)
  for (let i = 0; i < n; i++) {
    let di2 = false
    if (S.lach) {
      const [x1, z1] = S.lach.p[0], X = x1 - S.x, Z = z1 - S.z, l = Math.hypot(X, Z), k = Math.min(l, b), x = l ? S.x + X / l * k : x1, z = l ? S.z + Z / l * k : z1
      // đổi hướng đi hoặc có vật mới chắn thì bỏ đường vòng
      if (Math.cos(w - S.lach.w) < .8 || !trong(x, z, S.y)) S.lach = null
      else { S.x = x; S.z = z; xa += k; S.y = Math.max(S.y - .25, sanTai(x, z) || 0); if (l - k < .005) { S.lach.p.shift(); if (!S.lach.p.length) S.lach = null } continue }
    }
    for (const g of GOC) {
      for (const e of g ? [S.ben, -S.ben] : [1]) {
        const k = b * Math.cos(g), x = S.x + k * Math.cos(w + e * g), z = S.z + k * Math.sin(w + e * g)
        if (!trong(x, z, S.y)) continue
        // ra tới rìa vùng đã dựng thì không đi xa thêm
        if (S.kc > XA_NHAT && !quanhAo(x, z) && !DI_XA.some(v => x > v.x0 && x < v.x1 && z > v.z0 && z < v.z1)) { const p = suy(x, z, tuyen(c.s())); if (p.kc > S.kc) continue }
        if (g && e !== S.ben && quanh(w)) continue
        S.x = x; S.z = z; xa += k; if (g) S.ben = e; di2 = true; break
      }
      if (di2) break
    }
    // đâm thẳng vào vật nhỏ (gốc cây, cột): vòng qua bằng một đường ngắn
    if (!di2 && (S.lach = timLach(w))) { i--; if (++lan > 2) break; continue }
    if (!di2) break
    S.y = Math.max(S.y - .25, sanTai(S.x, S.z) || 0)
  }
  return xa
}
// máy quay lùi được bao xa từ (x,z) theo hướng (hx,hz) trước khi chạm tường
const lui = (x, z, hx, hz, xa) => { for (let l = .3; l <= xa; l += .12) if (o(x + hx * l, z + hz * l) & CAO) return Math.max(.2, l - .3); return xa }

return { loai, dung, quetNhom, quetHinh, suy, trong, di, S, sanTai, o, lui, buocCong, CONG, DONG, CAM, choTrong, XA_NHAT, get tNap() { return tNap },
  dat(x, z) { S.x = x; S.z = z; S.y = sanTai(x, z) || 0; S.thoat = S.lach = null } }
}
