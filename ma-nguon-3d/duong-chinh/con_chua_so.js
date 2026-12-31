// Cồn Chùa, phần số: khung riêng, thế đất cao thấp, chỗ từng ngôi mộ, tường bao, lối đi. Không dựng hình ở đây (hình: con_chua.js).
// Vị trí cả khu [Bạn kể] và vệ tinh Google (20.3580, 106.1332): đất nằm giữa đường đất có mương và xưởng may, mộ dày, chia lô có tường bao.
// Chỗ từng ngôi, màu từng ngôi là tự xếp cho giống mật độ trên vệ tinh, không theo mộ thật của nhà nào.
import { NEN, CHAN } from './dang_ky.js'
export const GX = -355, GZ = 272, GY = .36 // gốc khung, trùng với chương 8
const C = Math.SQRT1_2
// khung cồn (x,z) <-> thế giới: +z ra đồng, +x về phía xưởng may
export const ra = (x, z) => [GX - C * x - C * z, GZ + C * x - C * z]
export const vao = (X, Z) => [-C * (X - GX) + C * (Z - GZ), -C * (X - GX) - C * (Z - GZ)]
export const YP = .5 // nền gạch khu mộ nhà
// các mảnh đất của cồn; ruộng nằm ngoài
export const DAT = [[-48, 86, -14, 21.4], [-48, 53, -44, -13], [-48, -4, 20, 58]]
export const HOP = [-48, -44, 86, 58]
const kep = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), muot = (a, b, x) => { x = kep((x - a) / (b - a)); return x * x * (3 - 2 * x) }
// cách mép đất bao xa (dương là ở trong)
export const mep = (x, z) => { let m = -99; for (const [a, b, c, d] of DAT) m = Math.max(m, Math.min(x - a, b - x, z - c, d - z)); return m }
// lối xe đi: nối đoạn đường đất có sẵn ở đầu làng, vòng sau khu mộ nhà, ra đường bờ ruộng
export const LANE = [[-1.6, -44], [-2, -36], [-7, -29.5], [-17, -24.5], [-24, -15], [-24.6, 0], [-24.4, 16], [-24.6, 34], [-25, 57]]
export const NGANG = [[[-23, 19.5], [86, 19.5]], [[-1, -31], [20, -28.5], [52, -28.5]], [[27.5, -40], [27.5, -14], [27.5, 18.5]], [[54, -12], [54, 18.5]], [[11.4, -14.2], [11.6, 18.5]], [[-10.8, -13.8], [-10.8, 18.5]], [[-10.8, -13.9], [11.4, -14]], [[-24, 39], [-5, 39]], [[-26, 4], [-46, 4]]]
const canhDuong = (L, x, z) => { let m = 1e9; for (let i = 1; i < L.length; i++) { const [a, b] = L[i - 1], u = L[i][0] - a, v = L[i][1] - b, t = kep(((x - a) * u + (z - b) * v) / (u * u + v * v)); m = Math.min(m, Math.hypot(x - a - u * t, z - b - v * t)) } return m }
export const cachXe = (x, z) => canhDuong(LANE, x, z), cachLoi = (x, z) => { let m = 1e9; for (const L of NGANG) m = Math.min(m, canhDuong(L, x, z)); return m }
// gò cao thấp; quanh khu mộ nhà, đường bờ ruộng thì phẳng cho hợp với chương 8
const GO = [[36, -36, 9, .85], [15, -22, 8, .5], [44, -20, 8, .6], [40, 6, 9, .55], [68, 2, 10, .7], [78, 12, 7, -.12], [-38, -8, 8, .6], [-38, 14, 8, .4], [-14, 30, 8, .5], [-36, 44, 10, .9], [-13, 50, 8, .6]]
export const go = (x, z) => {
  let h = .07 * Math.sin(x * .31 + z * .17) + .06 * Math.sin(z * .43 - x * .12)
  for (const [a, b, r, c] of GO) { const q = ((x - a) ** 2 + (z - b) ** 2) / (r * r); if (q < 5) h += c * Math.exp(-q) }
  const nha = Math.max(muot(20, 26, Math.abs(x)), muot(-15, -19, z), muot(22, 27, z)), duong = x > -22 && z > 12 ? 1 - muot(12.5, 16.5, z) * (1 - muot(21, 26, z)) : 1
  return h * nha * duong * (.35 + .65 * muot(1.2, 3.4, cachXe(x, z)))
}

let hat = 77
const rn = () => (hat = hat * 16807 % 2147483647) / 2147483647, rg = (a, b) => a + (b - a) * rn(), lay = a => a[rn() * a.length | 0]
// kiểu hình: 0 hộp đá, 1 hai bậc có đầu bia, 2 mái che bốn cột, 3 vòm, 4 đất đắp cỏ, 5 lăng nhỏ hai tầng mái, 6 lăng tám cạnh
export const KIEU = [[.55, .9], [.62, 1.02], [.88, 1.05], [.78, 1.1], [.6, .95], [.98, 1.05], [1.35, 1.35]] // nửa rộng, nửa dài
// ô vân cho thân mộ (cột, hàng trong tấm vân 4x4): đá xanh, men trắng, gạch đỏ, xi măng, hoa cương, men hoa xanh, vôi vàng
export const O_DA = 0, O_MEN = 1, O_GACH = 2, O_XM = 4, O_HC = 5, O_HOA = 9, O_VANG = 12
// mỗi ngôi: x, z, y, kiểu, ô vân, màu, tỉ lệ, xoay, có hoa hương
export const MO = []
export const LO = []  // lô có tường bao: {x0,x1,z0,z1,y,tuong,san,cua}
export const CAY_ = [] // cây trong khu: [kiểu, x, z, cỡ]
const TRANG = ['#ffffff', '#f3f6f4', '#fbf3e2'], BO_MAU = { 0: ['#b9cbd2', '#a9bcc4', '#c8d2d2'], 1: TRANG, 2: ['#ffffff', '#ffe6d8'], 4: ['#ffffff', '#e6ead8', '#ddd8cc'], 5: ['#b06a5c', '#5a5e66', '#8a4a44', '#6d6a72'], 9: ['#ffffff', '#e8f6f0'], 12: ['#ffffff', '#ffe9b0'] }
export const them = (x, z, k, o, le = 1, y = null, mau = null, s = 1, r = 0) => { const n = { x, z, y: y ?? go(x, z), k, o, mau: mau || lay(BO_MAU[o] || TRANG), s, r, le }; MO.push(n); return n }
// bốn ngôi có người dọn trong chương 8 giữ nguyên chỗ
them(-14.5, -5, 3, O_VANG, 1, 0); them(17.5, -7, 2, O_GACH, 1, 0); them(-19.5, 5, 0, O_DA, 1, 0); them(13.8, 6, 0, O_DA, 1, 0)
// chỗ chừa cho người trong chương 8 và mộ không tên
const CHUA = [[-17.2, -12.6, -6.6, -1.2], [15.2, 19.6, -9, -3.6], [-21, -18, 3.2, 7.6], [12.3, 15.6, 4.2, 9.2], [9.4, 13.2, -6, -.6], [-10.6, -7.4, 40, 43.6]]
const duocLo = (x0, x1, z0, z1) => {
  for (const [a, b, c, d] of CHUA) if (x1 > a && x0 < b && z1 > c && z0 < d) return false
  if (x1 > -10.2 && x0 < 10.2 && z1 > -13.4 && z0 < 18) return false
  for (let i = 0; i <= 8; i++) for (let j = 0; j <= 6; j++) { const x = x0 + (x1 - x0) * i / 8, z = z0 + (z1 - z0) * j / 6; if (mep(x, z) < 1.3 || cachXe(x, z) < 1.9 || cachLoi(x, z) < .85 || z > 17.2 && z < 21.8 && x > -23) return false }
  return true
}
// chọn vân và kiểu cho cả một lô: người một nhà thường xây giống nhau
const boNha = () => lay([[0, O_DA], [0, O_DA], [0, O_HC], [1, O_MEN], [1, O_MEN], [1, O_HOA], [1, O_GACH], [1, O_HC], [2, O_GACH], [2, O_MEN], [3, O_VANG], [1, O_XM]])
const xepHang = (x0, x1, z, y, bo, thua = 0) => {
  const [k, o] = bo, w = KIEU[k][0] * 2 + rg(.32, .5), n = Math.floor((x1 - x0 + .3) / w), m = lay(BO_MAU[o]); let c = 0
  for (let i = 0; i < n; i++) { if (rn() < thua) continue; them(x0 + (x1 - x0) * (i + .5) / n, z, k, o, rn() < .62 ? 1 : 0, y, m, 1, 0); c++ }
  return c
}
const loTuong = (x0, x1, z0, z1) => {
  const y = Math.max(go((x0 + x1) / 2, (z0 + z1) / 2), go(x0, z1), go(x1, z1)) + .08, w = x1 - x0, d = z1 - z0, bo = boNha(), lang = w > 5.4 && d > 6 && rn() < .5
  LO.push({ x0, x1, z0, z1, y, tuong: lay(['#d8d2c4', '#efe9da', '#c9b9a0', '#e6d7ae', '#b9b6ac']), op: rn() < .2, cao: rg(.5, .78), san: lay(['#a8604a', '#b0705a', '#b98a70', '#c9c4b6', '#a9a49a']), cua: rg(1.15, 1.5) })
  let z = z0 + 1.15
  if (lang) { them((x0 + x1) / 2, z0 + 1.35, 5, lay([O_DA, O_VANG, O_MEN]), 1, y); if (w > 6.6) for (const s of [-1, 1]) them((x0 + x1) / 2 + s * 2.1, z0 + 1.35, bo[0], bo[1], 1, y); z = z0 + 4.35 }
  for (; z < z1 - 1.75; z += KIEU[bo[0]][1] * 2 + .95) xepHang(x0 + .35, x1 - .35, z, y, bo, .12)
  if (rn() < .5) CAY_.push(['tung', x0 + .75, z1 - .75, rg(.55, .85)])
}
const loLe = (x0, x1, z0, z1) => { const mot = rn() < .45, b0 = boNha(); for (let z = z0 + 1.1; z < z1 - .9; z += 2.62 + rg(-.05, .2)) { let x = x0 + .3; while (x < x1 - .8) { const [k, o] = mot ? b0 : rn() < .2 ? [4, O_XM] : boNha(), w = KIEU[k][0]; if (x + w * 2 > x1) break; if (rn() > .06) them(x + w, z + rg(-.18, .18), k, o, rn() < .5 ? 1 : 0, null, null, rg(.9, 1.06), rg(-.05, .05)); x += w * 2 + rg(.28, .75) } } }
const loCo = (x0, x1, z0, z1) => { for (let i = 0; i < 8; i++) { const x = rg(x0 + .8, x1 - .8), z = rg(z0 + 1, z1 - 1); if (MO.some(m => Math.abs(m.x - x) < 1.6 && Math.abs(m.z - z) < 2.3)) continue; them(x, z, 4, O_XM, rn() < .4 ? 1 : 0, null, null, rg(.85, 1.15), rg(-.22, .22)) } if (rn() < .55) CAY_.push([lay(['nho', 'nho', 'xoai', 'nho']), rg(x0 + .6, x1 - .6), z0 + .4, rg(.6, 1)]) }
// rải lô theo từng dải song song mặt trước, giữa hai dải chừa lối 1,2 m
for (const [X0, X1, Z0, Z1] of [[10.8, 84.6, -12.8, 17], [-22.6, -10.8, -20, 17], [-46.6, -26.6, -22, 57], [-22.8, -5.4, 22.4, 57], [-1, 52, -43, -14.8], [-46.6, -9, -43, -24]]) {
  for (let z = Z0; z < Z1 - 4.5;) {
    const d = Math.min(rg(5.9, 8.8), Z1 - z); let x = X0 + rg(0, .8)
    while (x < X1 - 3) {
      let w = rg(4.6, 8.4), ok = false
      for (; w >= 3; w -= .7) if (x + w <= X1 && duocLo(x, x + w, z, z + d)) { ok = true; break }
      if (!ok) { // thử một nửa chiều sâu trước khi bỏ qua
        if (x + 3.4 <= X1 && duocLo(x, x + 3.4, z, z + d / 2)) { loLe(x, x + 3.4, z, z + d / 2); x += 3.9 } else if (x + 3.4 <= X1 && duocLo(x, x + 3.4, z + d / 2, z + d)) { loLe(x, x + 3.4, z + d / 2, z + d); x += 3.8 } else x += .5
        continue
      }
      const t = rn(); if (t < .46 && w > 4) loTuong(x, x + w, z, z + d); else if (t < .92) loLe(x, x + w, z, z + d); else loCo(x, x + w, z, z + d)
      x += w + rg(.6, .95)
    }
    z += d + .7
  }
}
// ba lăng tám cạnh đứng riêng ở chỗ thoáng, nhìn thấy từ xa
for (const [x0, z0] of [[33, 8], [38, -34], [-34, 30]]) for (let i = 0; i < 160; i++) {
  const x = x0 + (i % 13 - 6) * .8, z = z0 + (i / 13 | 0) * .8 - 5
  if (mep(x, z) < 3 || cachXe(x, z) < 3.4 || cachLoi(x, z) < 2.4 || LO.some(l => x > l.x0 - 1.8 && x < l.x1 + 1.8 && z > l.z0 - 1.8 && z < l.z1 + 1.8)) continue
  for (let j = MO.length - 1; j > 3; j--) if (Math.abs(MO[j].x - x) < 2.6 && Math.abs(MO[j].z - z) < 2.9) MO.splice(j, 1)
  them(x, z, 6, lay([O_DA, O_VANG]), 1); break
}

// ===== khai cho bộ đi lại: mặt đất, mộ, tường =====
const bien4 = [[-48, -44], [86, -44], [86, 58], [-48, 58]].map(p => ra(...p)), X4 = bien4.map(p => p[0]), Z4 = bien4.map(p => p[1])
export const HOP_TG = [Math.min(...X4), Math.min(...Z4), Math.max(...X4), Math.max(...Z4)]
// độ cao chân trong khung cồn, tính từ mặt ruộng; null là ngoài cồn
export const caoTai = (x, z) => {
  const m = mep(x, z); if (m < -.2) return null
  const e = kep((m + .2) / 1.7)
  if (Math.abs(x) < 7.8 && z > -11.2 && z < -1.6) return GY + YP
  if (Math.abs(x) < 1.1 && z >= -1.6 && z < -.9) return GY + YP * (z < -1.25 ? .67 : .33)
  for (const l of LO) if (x > l.x0 && x < l.x1 && z > l.z0 && z < l.z1) return GY + l.y
  return (GY + go(x, z)) * e
}
NEN.push({ x0: HOP_TG[0], z0: HOP_TG[1], x1: HOP_TG[2], z1: HOP_TG[3], loai: 'dat', cao: (X, Z) => caoTai(...vao(X, Z)) })
// biên: lùi ra ngoài mép bao nhiêu mét vẫn tính là ở Cồn Chùa
export const trongCon = (X, Z, bien = 14) => { const [x, z] = vao(X, Z); return mep(x, z) > -bien && x < 90 }
const tuongCN = (x0, x1, z0, z1) => CHAN.push({ hinh: [[x0, z0], [x1, z0], [x1, z1], [x0, z1]].map(p => ra(...p)) })
for (const m of MO) { const [w, d] = KIEU[m.k]; tuongCN(m.x - w * m.s, m.x + w * m.s, m.z - d * m.s, m.z + d * m.s) }
for (const l of LO) { const t = .09, g = (l.x0 + l.x1) / 2, c = l.cua / 2; tuongCN(l.x0 - t, l.x1 + t, l.z0 - t, l.z0 + t); tuongCN(l.x0 - t, l.x0 + t, l.z0, l.z1); tuongCN(l.x1 - t, l.x1 + t, l.z0, l.z1); tuongCN(l.x0, g - c, l.z1 - t, l.z1 + t); tuongCN(g + c, l.x1, l.z1 - t, l.z1 + t) }
for (const c of CAY_) { const [x, z] = ra(c[1], c[2]); CHAN.push({ x, z, r: c[0] === 'bui' ? .4 : .2 }) }
// khu mộ nhà: tường bao, lăng thờ, bàn đá, tám ngôi mộ, hai chậu cúc
tuongCN(-9.2, 9.2, -12.5, -12.3); for (const s of [-1, 1]) { tuongCN(Math.min(s * 9, s * 9.2), Math.max(s * 9, s * 9.2), -12.5, -1.1); const [x, z] = ra(s * 1.75, -1); CHAN.push({ x, z, r: .3 }) }
tuongCN(-2.9, 2.9, -9.3, -6.9); tuongCN(-.9, .9, -6.1, -5.3); { const [x, z] = ra(-7.3, -11.2); CHAN.push({ x, z, r: .3 }) }
for (const x of [-6.6, -5.25, -3.9, -2.55, 2.55, 3.9, 5.25, 6.6]) tuongCN(x - .53, x + .53, -7.08, -5.32)
{ const [x, z] = ra(11.2, -3.6); CHAN.push({ x, z, r: .6 }) }
