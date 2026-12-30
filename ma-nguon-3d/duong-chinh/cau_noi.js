// Lối nối từ đầu xa của Cầu 1, Cầu 2 vào bờ bên kia (chỗ ấy ao rộng hơn cầu nên trước đây cầu cụt giữa nước).
import * as D from './main.js'
const { V, L, box, limb, RE, WY, cauS, PI } = D
// mặt đi được, tính theo khung đường tại s: dọc l0..l1 (cùng chiều s), ngang d0..d1, cao y
export const LOI = [
  { s: cauS[2], l0: -1.3, l1: 1.3, d0: RE + .9, d1: RE + 6, y: .11 },
  { s: cauS[3], l0: -1.5, l1: 1.5, d0: RE + .9, d1: RE + 4, y: .11 },
  { s: cauS[3], l0: 1.4, l1: 8.6, d0: RE + 1.3, d1: RE + 4, y: .11 }]
// tay vịn từ a tới b, cột cách nhau chừng 1,3 m
const tayVin = (a, b, mau) => {
  const n = Math.max(1, Math.round(a.distanceTo(b) / 1.3))
  for (let i = 0; i <= n; i++) { const p = a.clone().lerp(b, i / n); limb('tuong', p, V(p.x, p.y + .95, p.z), .07, .07, mau, 6) }
  for (const h of [.5, .88]) limb('tuong', V(a.x, a.y + h, a.z), V(b.x, b.y + h, b.z), .035, .035, mau, 6)
}
for (const q of LOI) L(q.s, () => {
  const w = q.d1 - q.d0, l = q.l1 - q.l0, x = (q.d0 + q.d1) / 2, z = -(q.l0 + q.l1) / 2
  box('via', w, .26, l, x, q.y - .13, z, '#d2ccbe')
  for (const u of [-.32, .32]) for (const v of [-.32, .32]) limb('cu', V(x + u * w, WY - 1, z + v * l), V(x + u * w, -.1, z + v * l), .15, .15, '#9a9484', 8)
})
L(cauS[2], () => { for (const e of [-1, 1]) tayVin(V(RE + 1, .1, e * 1.3), V(RE + 4.6, .1, e * 1.3), '#cdd3d6') })
L(cauS[3], () => {
  tayVin(V(RE + 1, .1, 1.5), V(RE + 4, .1, 1.5), '#d8dcdc')
  tayVin(V(RE + 4, .1, 1.5), V(RE + 4, .1, -5.8), '#d8dcdc')
  tayVin(V(RE + 1.3, .1, -1.6), V(RE + 1.3, .1, -5), '#d8dcdc')
})
// kè bờ cho những đoạn mép nước còn hở: đi ra phía sau nhà thì nhìn thấy, trước kia chỉ có dọc đường mới kè
const G0 = new D.T.Matrix4()
for (const l of window.NUOC) {
  let dt = 0; for (let i = 0; i < l.length; i++) { const p = l[i], q = l[(i + 1) % l.length]; dt += p.x * q.z - q.x * p.z }
  for (let i = 0; i < l.length; i++) {
    const p = l[i], q = l[(i + 1) % l.length], x = q.x - p.x, z = q.z - p.z, n = Math.hypot(x, z); if (n < .05) continue
    const e = Math.sign(dt), g = new D.T.PlaneGeometry(n + .1, 1.7); g.rotateY(Math.atan2(-z, x) + (e > 0 ? PI : 0))
    g.translate((p.x + q.x) / 2 + e * z / n * .05, WY - .75 + .85 + .1, (p.z + q.z) / 2 - e * x / n * .05)
    D.K(G0, 900 + Math.floor((p.x + 700) / 90), () => D.add('cu', g, '#8f8a7c'))
  }
}
