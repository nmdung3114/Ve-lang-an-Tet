// Toàn cảnh, phần rút gọn: lấy chính các khối nhà đã dựng cho cảnh đi bộ (bảng B của main.js) rồi bỏ chi tiết nhỏ,
// giữ tường, mái, cửa, mặt đường. Nhờ vậy nhà nhìn từ trên cao luôn đúng chỗ, đúng số tầng, đúng màu, không phải chép số liệu.
import * as T from 'three'

// ngưỡng diện tích (m²): mảnh nhỏ hơn thì bỏ, trừ khi nó thuộc một mặt cong lớn như mái đền
const NHO_NHAT = .22, O_GOP = .7
// cửa kính, sạp hàng: đêm có đèn; số là độ sáng (tới .5: đèn vàng trong nhà)
const SANG = { kinh: .42, hang: .46, kinhtrong: .4, cuasang: .5, biencho: .2, bien: .2 }
const BO = new Set(['nuoc', 'luoi', 'cham'])
// mặt nằm: đường, sân (không cho nhà vườn đè lên) và cỏ, ruộng, vườn
const DUONG = new Set(['nhua', 'via', 'gach']), CO = new Set(['co', 'lua', 'rau', 'dat'])

// ảnh vân thu nhỏ để lấy màu tại một điểm; trả hàm (u,v,ra) ghi màu tuyến tính
export const docVan = m => {
  if (!m.map || !m.map.image) return null
  const n = 48, c = document.createElement('canvas'); c.width = c.height = n
  const g = c.getContext('2d', { willReadFrequently: true })
  g.drawImage(m.map.image, 0, 0, n, n)
  const d = g.getImageData(0, 0, n, n).data, t = new Float32Array(n * n * 3)
  for (let i = 0; i < n * n; i++) for (let j = 0; j < 3; j++) t[i * 3 + j] = Math.pow(d[i * 4 + j] / 255, 2.2)
  const tb = [0, 1, 2].map(j => { let s = 0; for (let i = j; i < t.length; i += 3) s += t[i]; return s / n / n })
  const lay = (u, v, ra) => {
    const x = Math.min(n - 1, (u - Math.floor(u)) * n | 0), y = Math.min(n - 1, (1 - (v - Math.floor(v))) * n | 0), i = (y * n + x) * 3
    ra[0] = t[i]; ra[1] = t[i + 1]; ra[2] = t[i + 2]
  }
  lay.tb = tb // màu trung bình cả tấm, dùng cho mảng tường, mái phủ nhiều lần vân
  return lay
}

// thùng chứa tam giác, tự nở
export class Thung {
  constructor(n = 3000) { this.p = new Float32Array(n * 9); this.c = new Uint8Array(n * 4); this.n = 0 }
  // thêm một tam giác: 9 số toạ độ, màu tuyến tính, độ sáng đêm
  them(a, i, j, k, r, g, b, s) {
    if ((this.n + 1) * 9 > this.p.length) {
      const p = new Float32Array(this.p.length * 2), c = new Uint8Array(this.c.length * 2)
      p.set(this.p); c.set(this.c); this.p = p; this.c = c
    }
    const o = this.n * 9, p = this.p, q = this.n * 4
    p[o] = a[i]; p[o + 1] = a[i + 1]; p[o + 2] = a[i + 2]; p[o + 3] = a[j]; p[o + 4] = a[j + 1]; p[o + 5] = a[j + 2]; p[o + 6] = a[k]; p[o + 7] = a[k + 1]; p[o + 8] = a[k + 2]
    // màu lưu dạng căn bậc hai cho đỡ mất nét ở vùng tối
    this.c[q] = Math.min(255, Math.sqrt(Math.max(0, r)) * 255); this.c[q + 1] = Math.min(255, Math.sqrt(Math.max(0, g)) * 255); this.c[q + 2] = Math.min(255, Math.sqrt(Math.max(0, b)) * 255); this.c[q + 3] = s * 255
    this.n++
  }
  // ra hình học: pháp tuyến phẳng 8 bit, màu 8 bit kèm độ sáng đêm
  hinh() {
    const n = this.n, p = this.p.slice(0, n * 9), N = new Int8Array(n * 12), C = new Uint8Array(n * 12), g = new T.BufferGeometry()
    for (let i = 0; i < n; i++) {
      const o = i * 9, ux = p[o + 3] - p[o], uy = p[o + 4] - p[o + 1], uz = p[o + 5] - p[o + 2], vx = p[o + 6] - p[o], vy = p[o + 7] - p[o + 1], vz = p[o + 8] - p[o + 2]
      const x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx, l = 127 / (Math.hypot(x, y, z) || 1)
      for (let j = 0; j < 3; j++) { const q = i * 12 + j * 4; N[q] = x * l; N[q + 1] = y * l; N[q + 2] = z * l; for (let e = 0; e < 4; e++) C[q + e] = this.c[i * 4 + e] }
    }
    g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setAttribute('normal', new T.BufferAttribute(N, 4, true)); g.setAttribute('color', new T.BufferAttribute(C, 4, true))
    g.computeBoundingSphere()
    return g
  }
}

const A = [0, 0, 0], K = new Float32Array(9)
// rút gọn một khối: p toạ độ, c màu đỉnh, u toạ độ vân, sA độ sáng từng đỉnh (nếu có); ghi vào thùng th
export const rutKhoi = (th, p, c, u, van, he, sang, sA, boTo = 1e9) => {
  const n = p.length / 9
  let nho = 0, dtNho = 0, x0 = 1e9, y0 = 1e9, z0 = 1e9, x1 = -1e9, y1 = -1e9, z1 = -1e9
  for (let i = 0; i < p.length; i += 3) { const x = p[i], y = p[i + 1], z = p[i + 2]; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; if (z < z0) z0 = z; if (z > z1) z1 = z }
  if (Math.max(x1 - x0, y1 - y0, z1 - z0) < .85) return
  // số ngẫu nhiên theo chỗ đứng: cửa sổ nào sáng đèn ban đêm
  const q = Math.sin(x0 * 12.9 + z0 * 78.2 + y0 * 3.1) * 43758.5, may = q - Math.floor(q)
  const s = sang < 0 ? (may < -sang ? .3 + may * .5 : 0) : sang
  const mau = i => {
    let r = c ? c[i] : 1, g = c ? c[i + 1] : 1, b = c ? c[i + 2] : 1
    if (van && u) { const j = i / 3 * 2; if (Math.max(Math.abs(u[j] - u[j + 2]), Math.abs(u[j] - u[j + 4]), Math.abs(u[j + 1] - u[j + 3]), Math.abs(u[j + 1] - u[j + 5])) > .9) { A[0] = van.tb[0]; A[1] = van.tb[1]; A[2] = van.tb[2] } else van((u[j] + u[j + 2] + u[j + 4]) / 3, (u[j + 1] + u[j + 3] + u[j + 5]) / 3, A); r *= A[0] * he; g *= A[1] * he; b *= A[2] * he } else { r *= he; g *= he; b *= he }
    A[0] = r; A[1] = g; A[2] = b
  }
  const lon = new Uint8Array(n)
  for (let t = 0; t < n; t++) {
    const i = t * 9, ux = p[i + 3] - p[i], uy = p[i + 4] - p[i + 1], uz = p[i + 5] - p[i + 2], vx = p[i + 6] - p[i], vy = p[i + 7] - p[i + 1], vz = p[i + 8] - p[i + 2]
    const a = Math.hypot(uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx) / 2
    if (a > boTo) continue // tấm đất lớn: để ảnh đất vẽ sẵn lo
    if (a >= NHO_NHAT) { lon[t] = 1; mau(i); th.them(p, i, i + 3, i + 6, A[0], A[1], A[2], sA ? sA[i / 3] * .5 : s) } else { nho++; dtNho += a }
  }
  // mặt cong chia nhỏ (mái đền, tháp): dồn đỉnh về lưới ô rồi giữ các mảnh còn lại
  if (nho < 9 || dtNho < 2.2 || dtNho / nho < .006) return
  const co = new Set(), o = Math.min(1.1, Math.max(.45, O_GOP * Math.sqrt(dtNho / nho / .06))), lam = v => Math.round(v / o)
  for (let t = 0; t < n; t++) {
    if (lon[t]) continue
    const i = t * 9, k = []
    for (let j = 0; j < 3; j++) k.push(lam(p[i + j * 3]) + ',' + lam(p[i + j * 3 + 1]) + ',' + lam(p[i + j * 3 + 2]))
    if (k[0] === k[1] || k[1] === k[2] || k[0] === k[2]) continue
    const kh = k.slice().sort().join(';'); if (co.has(kh)) continue
    co.add(kh); mau(i)
    for (let j = 0; j < 9; j++) K[j] = lam(p[i + j]) * o
    th.them(K, 0, 3, 6, A[0], A[1], A[2], s)
  }
}

export const KHO = new Map()   // số đoạn đường -> {th: thùng tam giác, that: [lưới thật trong cảnh]}
let CHO = null
// Đọc bảng B ngay trước khi khung gộp khối. Nhớ luôn thứ tự để sau đó biết lưới thật nào thuộc đoạn nào.
export const gomXa = (B, D) => {
  const van = {}
  CHO = { khoa: [...B.keys()], dau: D.sc.children.length }
  for (const [k, L] of B) {
    const [m, kho] = k.split('|')
    let o = KHO.get(kho); if (!o) KHO.set(kho, o = { th: new Thung(), nen: new Thung(300), co: new Thung(300), that: [] })
    if (BO.has(m)) continue
    const vl = D.M[m]; if (!(m in van)) van[m] = docVan(vl)
    const he = m === 'den' ? .5 : 1, sang = m === 'den' ? 1 : m === 'cua' || m === 'chop' ? -.3 : SANG[m] || 0
    for (const g of L) { const a = g.attributes; rutKhoi(DUONG.has(m) ? o.nen : CO.has(m) ? o.co : o.th, a.position.array, a.color && a.color.array, a.uv && a.uv.array, van[m], he, sang, null, m === 'dat' ? 120 : 1e9) }
  }
}
// Ghép lưới thật vào từng đoạn; gọi sau khi cảnh đã dựng xong
export const ganLuoiThat = sc => {
  if (!CHO) return
  CHO.khoa.forEach((k, i) => { const o = sc.children[CHO.dau + i]; if (o && o.isMesh && !CO.has(k.split('|')[0])) KHO.get(k.split('|')[1]).that.push(o) })
  CHO = null
}
