// Cồn Chùa, phần hình: mặt gò, lối đi, lô có tường bao, gần năm trăm ngôi mộ bảy kiểu, cây cỏ, lăng thờ họ. Dùng chung cho lúc đi dạo (khu dựng theo khoảng cách) và chương 8.
// Dáng mộ đá, lăng ba tầng mái: theo ảnh bạn gửi. Mộ ốp gạch men, mái che, vòm vàng, lăng tám cạnh, tường bao: đọc từ vệ tinh, chi tiết là phỏng đoán.
// Bia không khắc tên, không chữ: chỉ có nét gợn.
import * as D from './main.js'
import { dangKy } from './khu_vuc.js'
import { mMin } from './c3_chung.js'
import { xay } from './c4_nha.js'
import { langTho, moBen, moDaHo, cucVaTung, rauLuong, BEN } from './c8_dong.js'
import * as S from './con_chua_so.js'
import { NOI_THEM } from './dang_ky.js'
const { T, PI, V, tex, box, M } = D, kep = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x))
let hat = 29
const rn = () => (hat = hat * 16807 % 2147483647) / 2147483647, rg = (a, b) => a + (b - a) * rn(), lay = a => a[rn() * a.length | 0]

// ===== tấm vân chung 4x4 ô =====
const veVan = (c, w) => {
  const o = w / 4, R = (x, y, a, b, m) => { c.fillStyle = m; c.fillRect(x, y, a, b) }
  const o_ = (i, f) => { c.save(); c.translate(i % 4 * o, (i / 4 | 0) * o); c.beginPath(); c.rect(0, 0, o, o); c.clip(); f(); c.restore() }
  const lam = (n, ds, s, al = 1) => { c.globalAlpha = al; for (let i = 0; i < n; i++) R(rn() * o, rn() * o, rg(1, s), rg(1, s), lay(ds)); c.globalAlpha = 1 }
  const o_gach = (n, m, nen, mach = 2, le = 0) => { R(0, 0, o, o, m); const q = o / n; for (let j = 0; j < n; j++) for (let i = -1; i < n; i++) { const v = rg(-12, 12); c.fillStyle = nen(v); c.fillRect(i * q + (le && j % 2 ? q / 2 : 0) + mach / 2, j * q + mach / 2, q - mach, q - mach) } }
  // 0 đá xanh xám có vân
  o_(0, () => { R(0, 0, o, o, '#c4cfd3'); lam(2600, ['#aebbc0', '#d6dfe2', '#98a7ad', '#e2e8e8'], 3, .5); c.strokeStyle = 'rgba(120,138,146,.35)'; for (let i = 0; i < 9; i++) { c.lineWidth = rg(.6, 2); c.beginPath(); let x = rn() * o, y = 0; c.moveTo(x, y); while (y < o) { x += rg(-14, 14); y += 18; c.lineTo(x, y) } c.stroke() } })
  // 1 gạch men trắng, mạch xám, vài viên ố
  o_(1, () => { o_gach(8, '#9a9a92', v => `rgb(${240 + v | 0},${241 + v | 0},${236 + v | 0})`); for (let i = 0; i < 8; i++) R((rn() * 8 | 0) * o / 8 + 1, (rn() * 8 | 0) * o / 8 + 1, o / 8 - 2, o / 8 - 2, 'rgba(150,140,110,.16)') })
  // 2 gạch đất nung đỏ
  o_(2, () => { o_gach(6, '#6e4a3c', v => `rgb(${172 + v | 0},${104 + v * .8 | 0},${84 + v * .7 | 0})`, 3); lam(500, ['#8a4634', '#d08a6e', '#5e4438'], 4, .3) })
  // 3 mái ngói
  o_(3, () => { R(0, 0, o, o, '#5a2c22'); const q = o / 8; for (let j = 0; j < 9; j++) for (let i = -1; i < 9; i++) { const v = rg(-18, 18), x = i * q + (j % 2) * q / 2; c.fillStyle = `rgb(${160 + v | 0},${84 + v * .7 | 0},${64 + v * .6 | 0})`; c.beginPath(); c.moveTo(x + 1, j * q - q * .4); c.lineTo(x + q - 1, j * q - q * .4); c.lineTo(x + q - 1, j * q + q * .3); c.quadraticCurveTo(x + q / 2, j * q + q * .95, x + 1, j * q + q * .3); c.fill() } })
  // 4 xi măng rêu mốc
  o_(4, () => { R(0, 0, o, o, '#bdb9ac'); lam(2200, ['#a8a496', '#cfccc0', '#918e80'], 4, .4); for (let i = 0; i < 26; i++) { const x = rn() * o, g = c.createLinearGradient(0, 0, 0, o * rg(.4, 1)); g.addColorStop(0, `rgba(70,72,58,${rg(.14, .38)})`); g.addColorStop(1, 'rgba(70,72,58,0)'); c.fillStyle = g; c.fillRect(x, 0, rg(3, 16), o) } lam(160, ['#6f7f4a', '#86935c'], 7, .35) })
  // 5 đá hoa cương đánh bóng (màu theo từng ngôi)
  o_(5, () => { R(0, 0, o, o, '#e2dedc'); lam(4200, ['#ffffff', '#b8b2b0', '#8f8a8a', '#f2e8e4'], 3, .55); const g = c.createLinearGradient(0, 0, o, o); g.addColorStop(.35, 'rgba(255,255,255,0)'); g.addColorStop(.5, 'rgba(255,255,255,.35)'); g.addColorStop(.65, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, o, o) })
  // 6 ô hoa văn chữ thọ vuông cách điệu, đối xứng
  o_(6, () => { R(0, 0, o, o, '#eef0ec'); const k = o / 128; c.scale(k, k); c.strokeStyle = '#64777f'; c.lineWidth = 5; c.strokeRect(8, 8, 112, 112); c.lineWidth = 6; const v = (...p) => { for (const s of [-1, 1]) { c.beginPath(); p.forEach(([x, y], i) => i ? c.lineTo(64 + s * x, y) : c.moveTo(64 + s * x, y)); c.stroke() } }; v([0, 20], [0, 108]); v([0, 30], [34, 30], [34, 46], [14, 46]); v([0, 58], [42, 58]); v([24, 58], [24, 72], [42, 72]); v([0, 84], [34, 84], [34, 100], [14, 100], [14, 94]); v([42, 24], [42, 40]); v([42, 88], [42, 106]) })
  // 7 bia đá xám, 13 bia đen nét vàng: chỉ là nét gợn
  const bia = (nen, vien, net) => { R(0, 0, o, o, nen); lam(700, ['#ffffff', '#000000'], 3, .07); c.strokeStyle = vien; c.lineWidth = o * .022; c.strokeRect(o * .07, o * .05, o * .86, o * .9); c.lineWidth = o * .017; for (let j = 0; j < 5; j++) { c.strokeStyle = net; c.globalAlpha = .75 - .07 * j; c.beginPath(); const y = o * (.24 + j * .14), a = o * (.2 + (j % 2) * .08); c.moveTo(a, y); for (let x = a; x < o - a; x += 4) c.lineTo(x, y + Math.sin(x * .28 + j) * o * .013 * (.5 + .5 * Math.sin(x * .11))); c.stroke() } c.globalAlpha = 1 }
  o_(7, () => bia('#8f9896', '#dccb96', '#e6d9ae')); o_(13, () => bia('#26262b', '#d8b04a', '#e0bd62'))
  // 8 cỏ úa phủ đất
  o_(8, () => { R(0, 0, o, o, '#7d7a4c'); for (let i = 0; i < 2600; i++) { c.strokeStyle = lay(['#8f9a55', '#6d7a3e', '#a59c62', '#7a6a46', '#94a35a']); c.lineWidth = 1.4; c.beginPath(); const x = rn() * o, y = rn() * o; c.moveTo(x, y); c.lineTo(x + rg(-4, 4), y - rg(4, 11)); c.stroke() } })
  // 9 gạch men hoa xanh ngọc
  o_(9, () => { o_gach(4, '#6f8f8a', () => '#e6f0ea', 3); const q = o / 4; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const x = (i + .5) * q, y = (j + .5) * q; c.fillStyle = '#4f9a94'; for (let k = 0; k < 8; k++) { const a = k * PI / 4; c.beginPath(); c.ellipse(x + Math.cos(a) * q * .2, y + Math.sin(a) * q * .2, q * .15, q * .06, a, 0, 7); c.fill() } c.fillStyle = '#c9604a'; c.beginPath(); c.arc(x, y, q * .07, 0, 7); c.fill() } })
  // 10 gỗ, chân hương đỏ; 11 trắng trơn; 12 vôi vàng ố; 14 cửa tối có song; 15 lá, hoa
  o_(10, () => { R(0, 0, o, o, '#9a4436'); lam(500, ['#7c3228', '#b85c48'], 5, .5) }); o_(11, () => R(0, 0, o, o, '#fff'))
  o_(12, () => { R(0, 0, o, o, '#e6c266'); lam(1500, ['#d8b050', '#f0d488', '#c9a048'], 5, .35); for (let i = 0; i < 16; i++) { const g = c.createLinearGradient(0, 0, 0, o * .8); g.addColorStop(0, `rgba(110,92,50,${rg(.1, .3)})`); g.addColorStop(1, 'rgba(110,92,50,0)'); c.fillStyle = g; c.fillRect(rn() * o, 0, rg(4, 18), o) } })
  o_(14, () => { R(0, 0, o, o, '#2a2624'); c.fillStyle = '#c9a24a'; for (let i = 0; i < 5; i++) c.fillRect(o * (.12 + i * .185), 0, o * .03, o); c.fillRect(0, o * .3, o, o * .03); c.fillRect(0, o * .7, o, o * .03) })
  o_(15, () => R(0, 0, o, o, '#fff'))
}

// ===== khối có toạ độ vân trong tấm chung; ô -1 là ô riêng của từng ngôi =====
class Kh {
  constructor() { this.p = []; this.n = []; this.u = []; this.c = [] }
  // bốn góc theo chiều ngược kim đồng hồ khi nhìn từ ngoài; a,b phần ô được dùng
  mat(A, B, C, E, o, m, a = 1, b = 1) {
    const x = B[0] - A[0], y = B[1] - A[1], z = B[2] - A[2], X = C[0] - A[0], Y = C[1] - A[1], Z = C[2] - A[2], N = [y * Z - z * Y, z * X - x * Z, x * Y - y * X], l = Math.hypot(...N) || 1
    const rieng = o < 0, i = rieng ? 0 : o % 4, j = rieng ? 0 : o / 4 | 0, q = .006, U = t => (i / 4 + q + t * (.25 - 2 * q)) + (rieng ? 2 : 0), W = t => 1 - (j / 4 + q + (1 - t) * (.25 - 2 * q)), k = new T.Color(m)
    for (const [P, s, t] of [[A, 0, 0], [B, a, 0], [C, a, b], [A, 0, 0], [C, a, b], [E, 0, b]]) { this.p.push(...P); this.n.push(N[0] / l, N[1] / l, N[2] / l); this.u.push(U(s), W(t)); this.c.push(k.r, k.g, k.b) }
    return this
  }
  // hộp không đáy, y là mặt dưới; o ô bốn mặt bên, o2 ô mặt trên
  hop(w, h, d, x, y, z, o, m = '#fff', o2 = o, m2 = m) {
    const a = x - w / 2, b = x + w / 2, c = z - d / 2, e = z + d / 2, t = y + h, k = v => Math.min(1, v / 1.5)
    this.mat([a, y, e], [b, y, e], [b, t, e], [a, t, e], o, m, k(w), k(h)); this.mat([b, y, c], [a, y, c], [a, t, c], [b, t, c], o, m, k(w), k(h))
    this.mat([b, y, e], [b, y, c], [b, t, c], [b, t, e], o, m, k(d), k(h)); this.mat([a, y, c], [a, y, e], [a, t, e], [a, t, c], o, m, k(d), k(h))
    return this.mat([a, t, e], [b, t, e], [b, t, c], [a, t, c], o2, m2, k(w), k(d))
  }
  // tấm dựng đứng quay ra trước
  bien(w, h, x, y, z, o, m = '#fff') { return this.mat([x - w / 2, y, z], [x + w / 2, y, z], [x + w / 2, y + h, z], [x - w / 2, y + h, z], o, m) }
  // khối tròn xoay n cạnh, P = [[r, y], ...]
  tron(P, x, y, z, n, o, m = '#fff', le = 0) { for (let i = 0; i < n; i++) { const a = (i + le) / n * 2 * PI, b = (i + 1 + le) / n * 2 * PI; for (let j = 0; j + 1 < P.length; j++) { const [r, h] = P[j], [R, H] = P[j + 1], f = (q, s, g) => [x + q * Math.sin(s), y + g, z + q * Math.cos(s)]; this.mat(f(r, a, h), f(r, b, h), f(R, b, H), f(R, a, H), o, m, Math.min(1, 1.6 / n), 1 / (P.length - 1)) } } return this }
  // mái cong bốn mặt, góc hếch
  mai(w, l, y, h, thu = .72, x = 0, z = 0, m = '#fff', n = 4) {
    const f = (sg, st, u, t) => { const r = .2 * Math.abs(u) ** 3 * (1 - t), k = 1 - t * thu, s = t * (2 - t) * .55 + t * .45; return sg ? [x + sg * w / 2 * k, y + h * s + r, z + u * l / 2 * k] : [x + u * w / 2 * k, y + h * s + r, z + st * l / 2 * k] }
    for (const [sg, st] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) for (let a = 0; a < n; a++) { const u = a / n * 2 - 1, v = (a + 1) / n * 2 - 1, d = sg > 0 || st < 0 ? -1 : 1; this.mat(f(sg, st, d * u, 0), f(sg, st, d * v, 0), f(sg, st, d * v, 1), f(sg, st, d * u, 1), 3, m, .5, Math.min(1, h * 1.4)) }
    return this.hop(w * (1 - thu) + .02, .09, l * (1 - thu) + .02, x, y + h - .02, z, 12, '#c9835c')
  }
  bup(x, y, z, r, o = -1, m = '#e8eef0') { return this.tron([[r * .7, 0], [r, r], [0, r * 2.6]], x, y, z, 4, o, m, .5) }
  xong() { const g = new T.BufferGeometry(), a = (t, v, n) => g.setAttribute(t, new T.Float32BufferAttribute(v, n)); a('position', this.p, 3); a('uv', this.u, 2); g.setAttribute('normal', new T.BufferAttribute(Int8Array.from(this.n, v => v * 127), 3, true)); g.setAttribute('color', new T.BufferAttribute(Uint8Array.from(this.c, v => kep(v) * 255), 3, true)); return g }
}
// bia đầu tròn có đế
const bia = (q, w, h, y, z, o = 7, than = -1, m = '#dfe5e6') => {
  q.hop(w + .1, .1, .22, 0, y, z, than, m); const Y = y + .1, d = .045, H = h - w * .3
  q.hop(w, H, d * 2, 0, Y, z, than, m).bien(w * .86, H * .98, 0, Y + .01, z + d + .006, o)
  for (let i = 0; i < 4; i++) { const f = t => [w / 2 * Math.cos(t * PI / 4), Y + H + w * .3 * Math.sin(t * PI / 4)], [a, b] = f(i), [c, e] = f(i + 1); q.mat([a, b, z + d], [c, e, z + d], [0, Y + H, z + d], [0, Y + H, z + d], than, m, .3, .3).mat([c, e, z + d], [a, b, z + d], [a, b, z - d], [c, e, z - d], than, m, .2, .1).mat([c, e, z - d], [a, b, z - d], [0, Y + H, z - d], [0, Y + H, z - d], than, m, .3, .3) }
}
const KHUON = [
  q => { q.hop(1.1, .09, 1.8, 0, 0, 0, -1, '#a9b2b4').hop(.98, .06, 1.68, 0, .09, 0, -1, '#e4eaea').hop(.84, .46, 1.54, 0, .15, 0, -1).hop(.94, .05, 1.64, 0, .58, 0, -1, '#e4eaea').hop(1.06, .1, 1.76, 0, .63, 0, -1); q.bien(.42, .4, 0, .17, .776, 6); for (const s of [-1, 1]) for (const z of [-.5, 0, .5]) { const x = s * .423, a = z - s * .19, b = z + s * .19; q.mat([x, .24, b], [x, .24, a], [x, .5, a], [x, .5, b], -1, '#8d989c', .3, .2) } bia(q, .46, .66, .73, -.68); for (const s of [-1, 1]) for (const z of [-.78, .78]) q.bup(s * .44, .73, z, .05) },
  q => { q.hop(1.24, .16, 2.04, 0, 0, 0, 4, '#e8e4da').hop(1.04, .36, 1.78, 0, .16, 0, -1).hop(1.1, .05, 1.84, 0, .5, 0, 4, '#f4f0e6').hop(.72, .17, 1.24, 0, .55, .14, -1).hop(.78, .04, 1.3, 0, .71, .14, 5, '#8a4a40'); q.hop(1.02, .78, .15, 0, .55, -.78, -1); for (const s of [-1, 1]) q.hop(.17, .92, .2, s * .52, .55, -.78, -1, '#f0ece2').bup(s * .52, 1.47, -.78, .07, 2, '#fff'); for (let i = 0; i < 6; i++) { const f = t => [(.44 - t * .1467) , 1.33 + .24 * Math.sin(t / 6 * PI) ** .7], [a, b] = f(i), [c, e] = f(i + 1); q.mat([a, b, -.71], [c, e, -.71], [c, 1.3, -.71], [a, 1.3, -.71], -1, '#fff', .2, .2).mat([c, e, -.71], [a, b, -.71], [a, b, -.85], [c, e, -.85], -1, '#ddd', .2, .1).mat([c, e, -.85], [a, b, -.85], [a, 1.3, -.85], [c, 1.3, -.85], -1, '#ddd', .2, .2) } q.bien(.5, .58, 0, .68, -.7, 13) },
  q => { q.hop(1.76, .2, 2.1, 0, 0, 0, 4, '#e4e0d4', 2).hop(.9, .3, 1.5, 0, .2, 0, -1).hop(1, .06, 1.6, 0, .5, 0, 5, '#9a5a4c'); for (const s of [-1, 1]) for (const z of [-.88, .88]) q.hop(.22, .12, .22, s * .74, .2, z, 4).hop(.13, 1.34, .13, s * .74, .32, z, 12, '#fff4dc'); q.hop(1.72, .12, 2, 0, 1.62, 0, 12, '#f4e2b8').mai(2.1, 2.42, 1.72, .5); bia(q, .44, .6, .56, -.56, 13, 5, '#7a6a68') },
  q => { q.hop(1.56, .2, 2.2, 0, 0, 0, 4, '#dcd6c4').hop(1.26, .62, 1.84, 0, .2, 0, -1).hop(1.38, .07, 1.96, 0, .8, 0, 2, '#e8b088'); const n = 8; for (let i = 0; i < n; i++) { const a = i / n * PI, b = (i + 1) / n * PI, r = .6, Y = .86, A = [r * Math.cos(a), Y + r * .92 * Math.sin(a)], B = [r * Math.cos(b), Y + r * .92 * Math.sin(b)]; q.mat([A[0], A[1], .86], [A[0], A[1], -.86], [B[0], B[1], -.86], [B[0], B[1], .86], -1, '#fff', 1, .2); for (const s of [1, -1]) q.mat(s > 0 ? [A[0], A[1], .86] : [B[0], B[1], -.86], s > 0 ? [B[0], B[1], .86] : [A[0], A[1], -.86], [0, Y, s * .86], [0, Y, s * .86], -1, '#f4ecd8', .3, .3) } q.bien(.5, .6, 0, .74, .925, 13).bien(.62, .74, 0, .68, .918, 2, '#ffd9b8'); for (const s of [-1, 1]) q.hop(.12, .8, .12, s * .58, .2, .96, 12, '#e0a070').bup(s * .58, 1, .96, .075, 12, '#fff'); q.bup(0, 1.42, .72, .08, 2, '#fff') },
  q => { const n = 9, P = [[.66, 1.02, -.04], [.56, .88, .22], [.33, .52, .4], [0, 0, .46]]; for (let i = 0; i < n; i++) for (let j = 0; j < 3; j++) { const f = (k, t) => { const a = t / n * 2 * PI, e = 1 + .09 * Math.sin(t * 5.1 % 9 + k); return [P[k][0] * e * Math.sin(a), P[k][2] * (1 + .1 * Math.sin(t * 3.3 % 9)), P[k][1] * e * Math.cos(a)] }; q.mat(f(j, i % n), f(j, (i + 1) % n), f(j + 1, (i + 1) % n), f(j + 1, i % n), 8, j ? '#fff' : '#cfae88', .45, .4) } q.hop(.36, .46, .1, .02, 0, -1.04, 4, '#f0ece0').hop(.44, .06, .3, 0, 0, 1.12, 2) },
  q => { q.hop(1.94, .34, 2.06, 0, 0, 0, 4, '#e4e0d4', 2).hop(1.62, .1, 1.76, 0, .34, -.04, -1, '#d8dee0').hop(1.3, 1.16, 1, 0, .44, -.24, -1).bien(.62, .8, 0, .46, .266, 14).bien(.86, .16, 0, 1.36, .268, 13); for (const s of [-1, 1]) q.hop(.14, 1.16, .14, s * .68, .44, .66, 12, '#f0d8a0').bien(.24, .74, s * .5, .5, .268, 13).hop(.2, .1, .2, s * .68, .4, .66, 4); q.hop(1.6, .1, 1.6, 0, 1.58, .06, 12, '#e8c890').mai(2.05, 2.05, 1.66, .46, .6, 0, .06).hop(.72, .34, .72, 0, 2.06, .06, -1).mai(1.22, 1.22, 2.36, .44, .8, 0, .06); q.bup(0, 2.8, .06, .1, 12, '#fff'); for (let i = 0; i < 2; i++) q.hop(.7, .17 * (2 - i), .24, 0, 0, 1.12 + i * .22, 2) },
  q => { q.tron([[1.42, 0], [1.42, .2], [1.24, .2], [1.24, .4], [.0, .4]], 0, 0, 0, 8, 2, '#fff', .5); for (let i = 0; i < 8; i++) { const a = (i + .5) * PI / 4, x = 1.06 * Math.sin(a), z = 1.06 * Math.cos(a); q.hop(.13, 1.36, .13, x, .4, z, -1, '#fff') } q.tron([[1.2, 1.76], [1.2, 1.88], [.9, 1.88]], 0, 0, 0, 8, 12, '#f0d8a0', .5).tron([[1.5, 1.86], [1.02, 2.1], [.56, 2.42]], 0, 0, 0, 8, 3, '#fff', .5).tron([[.52, 2.38], [.52, 2.62]], 0, 0, 0, 8, -1, '#fff', .5).tron([[.82, 2.6], [.42, 2.86], [.08, 3.2]], 0, 0, 0, 8, 3, '#fff', .5).bup(0, 3.18, 0, .11, 12, '#fff'); q.hop(.72, .4, .72, 0, .4, 0, -1).hop(.84, .07, .84, 0, .8, 0, 5, '#8a4a40'); bia(q, .4, .6, .87, -.16, 13, 5, '#7a6a68') }]
// chỗ đặt bát hương, lọ hoa trên từng kiểu: [y, z, thu nhỏ]
const CHO_LE = [[.73, -.3, .9], [.75, .14, .8], [.56, -.14, .85], [.2, 1.02, .75], [.06, 1.12, .7], [.44, .72, .9], [.87, .2, .8]]
const leVat = q => { // bát hương men, chân hương, hai lọ cúc, hai chén; phần ô -1 nhuộm theo màu hoa của ngôi
  q.tron([[.05, 0], [.088, .05], [.082, .12], [0, .11]], 0, 0, 0, 7, 11, '#e2e6ea').tron([[.091, .062], [.091, .082]], 0, 0, 0, 7, 11, '#4a6a9a')
  for (let i = 0; i < 7; i++) { const a = i * 2.4, r = .045 * Math.sqrt(i / 7), x = r * Math.sin(a), z = r * Math.cos(a), h = .2 + .05 * (i % 3), w = .004; q.mat([x - w, .1, z], [x + w, .1, z], [x * 1.6 + w, h, z * 1.6], [x * 1.6 - w, h, z * 1.6], 11, i % 3 ? '#b8323a' : '#8a6a3c').mat([x, .1, z - w], [x, .1, z + w], [x * 1.6, h, z * 1.6 + w], [x * 1.6, h, z * 1.6 - w], 11, '#a82c34') }
  for (const s of [-1, 1]) {
    q.tron([[.035, 0], [.056, .07], [.026, .15], [.042, .19]], s * .3, 0, -.06, 6, 11, '#dfe6ee')
    for (let i = 0; i < 6; i++) { const a = i * 1.05 + s, r = i ? .1 : 0, y = .34 + .05 * (i % 3), x = s * .3 + r * Math.sin(a), z = -.06 + r * Math.cos(a); q.tron([[.012, -.02], [.05, 0], [.032, .03], [0, .034]], x, y, z, 5, -1).mat([s * .3 - .004, .17, -.06], [s * .3 + .004, .17, -.06], [x + .004, y, z], [x - .004, y, z], 11, '#4f8038').mat([x - .05, y - .09, z], [x + .05, y - .07, z + .02], [x + .03, y - .03, z], [x - .03, y - .03, z], 11, '#5f8f45') }
    q.tron([[.012, 0], [.024, .035], [0, .02]], s * .07, 0, .17, 5, 11, '#f4f0e6')
  }
}
const XA_HOP = q => { q.hop(1.04, .56, 1.76, 0, 0, 0, -1).hop(.5, .62, .12, 0, .56, -.7, -1, '#aab2b4') }, XA_MAI = q => { q.hop(1.3, 1.4, 1.5, 0, 0, 0, -1, '#8f8a80').tron([[1.42, 1.5], [.1, 2.1]], 0, 0, 0, 4, 3, '#fff', .5) }

let VL = null
// vật liệu mộ: ô vân và màu riêng từng ngôi, tạo lúc dựng khu, bỏ khi rời khu
const vatLieu = () => {
  const map = tex(1024, 1024, veVan); map.wrapS = map.wrapT = T.ClampToEdgeWrapping; map.anisotropy = 4
  const m = new T.MeshStandardMaterial({ map, vertexColors: true, roughness: .72, side: 2 })
  m.onBeforeCompile = s => { s.vertexShader = 'attribute vec2 ovan;\n' + s.vertexShader.replace('#include <uv_vertex>', '#include <uv_vertex>\n if(uv.x>1.5)vMapUv=vec2(uv.x-2.,uv.y)+ovan;').replace('#include <color_vertex>', '#include <color_vertex>\n if(uv.x<1.5)vColor.rgb=color.rgb;') }
  m.customProgramCacheKey = () => 'mocon'
  return m
}
const HOA = ['#f2c21f', '#f7b51c', '#fff4d8', '#e0483a', '#f07ab0', '#f2c21f'].map(c => new T.Color(c))

// ----- dàn mộ ba mức: gần (đủ hoa hương), vừa, xa. Mỗi lần máy quay dời hơn 2 m hoặc quay hơn 12 độ thì xếp lại
export const taoDanMo = (DT, DS) => {
  const g = new T.Group(), n = DS.length, vl = vatLieu(), MT = new Float32Array(n * 16), MAU = new Float32Array(n * 3), OV = new Float32Array(n * 2), X = new T.Matrix4(), Q = new T.Quaternion(), U = V(0, 1, 0), c = new T.Color()
  DS.forEach((m, i) => { X.compose(V(m.x, m.y - (m.k === 4 ? .02 : .06), m.z), Q.setFromAxisAngle(U, m.r), V(m.s, m.s, m.s)).toArray(MT, i * 16); c.set(m.mau).toArray(MAU, i * 3); OV[i * 2] = m.o % 4 / 4; OV[i * 2 + 1] = -(m.o / 4 | 0) / 4 })
  const lop = (f, sl, bong) => { const q = new Kh(); f(q); const h = q.xong(), a = new T.InstancedBufferAttribute(new Float32Array(sl * 2), 2); a.setUsage(T.DynamicDrawUsage); h.setAttribute('ovan', a); const o = new T.InstancedMesh(h, vl, sl); o.instanceColor = new T.InstancedBufferAttribute(new Float32Array(sl * 3), 3); o.instanceMatrix.setUsage(T.DynamicDrawUsage); o.instanceColor.setUsage(T.DynamicDrawUsage); o.frustumCulled = false; o.castShadow = !!bong; o.receiveShadow = true; o.count = 0; o.userData.khongChan = true; g.add(o); return o }
  const dem = KHUON.map((_, k) => DS.filter(m => m.k === k).length), vua = KHUON.map((f, k) => lop(f, Math.max(1, dem[k]), 1)), xa = [lop(XA_HOP, n), lop(XA_MAI, n)], le = lop(leVat, 40)
  const LE = new T.Matrix4(), B = new T.Matrix4(), cu = V(1e9, 0, 0); let huong = 9
  const dat = (o, i, m) => { const j = o.count++; if (m) m.toArray(o.instanceMatrix.array, j * 16); else for (let e = 0; e < 16; e++) o.instanceMatrix.array[j * 16 + e] = MT[i * 16 + e]; return j }
  const vatMau = (o, j, i) => { for (let e = 0; e < 3; e++) o.instanceColor.array[j * 3 + e] = MAU[i * 3 + e]; o.geometry.attributes.ovan.array[j * 2] = OV[i * 2]; o.geometry.attributes.ovan.array[j * 2 + 1] = OV[i * 2 + 1] }
  const GAN = DT ? 13 : 18, VUA = DT ? 40 : 62
  // x, z: chỗ máy quay trong khung cồn; hx, hz: hướng nhìn; cao: máy bay cao thì vẽ cả sau lưng
  g.xep = (x, z, hx, hz, ep) => {
    const h = Math.atan2(hx, hz); if (!ep && Math.hypot(x - cu.x, z - cu.z) < 2 && Math.abs(Math.atan2(Math.sin(h - huong), Math.cos(h - huong))) < .2) return
    cu.set(x, 0, z); huong = h; for (const o of g.children) o.count = 0
    for (let i = 0; i < n; i++) {
      const m = DS[i], X_ = m.x - x, Z_ = m.z - z, l = Math.hypot(X_, Z_)
      if (l > 14 && (X_ * hx + Z_ * hz) / l < .28) continue // ngoài tầm nhìn (góc ngang chừng 74 độ mỗi bên)
      const o = l < VUA || m.k === 4 ? vua[m.k] : xa[m.k === 2 || m.k > 4 ? 1 : 0]; if (m.k === 4 && l > 75) continue
      vatMau(o, dat(o, i), i)
      if (m.le && l < GAN && le.count < 40) { const [a, b, s] = CHO_LE[m.k]; B.fromArray(MT, i * 16); LE.makeScale(s, s, s).setPosition(0, a, b).premultiply(B); const j = dat(le, i, LE); HOA[i % 6].toArray(le.instanceColor.array, j * 3); le.geometry.attributes.ovan.array[j * 2] = .75; le.geometry.attributes.ovan.array[j * 2 + 1] = -.5 }
    }
    for (const o of g.children) { o.instanceMatrix.needsUpdate = o.instanceColor.needsUpdate = o.geometry.attributes.ovan.needsUpdate = true; o.visible = o.count > 0 }
  }
  return g
}

// cỏ mùa đông: xanh lẫn vàng úa, vân nhỏ lặp 3 m
const vanCo = () => { const t = tex(256, 256, (c, w) => { c.fillStyle = '#8d9460'; c.fillRect(0, 0, w, w); for (let i = 0; i < 5200; i++) { c.strokeStyle = lay(['#97a164', '#7f8a50', '#a8a274', '#9c9a68', '#86925a', '#b0a67c', '#76814a']); c.globalAlpha = .7; c.lineWidth = 1.2; const x = rn() * w, y = rn() * w, a = rg(-3, 3), b = rg(3, 8); for (const X of [0, x < 9 ? w : x > w - 9 ? -w : 0]) for (const Y of [0, y < 9 ? w : 0]) { c.beginPath(); c.moveTo(x + X, y + Y); c.lineTo(x + a + X, y - b + Y); c.stroke() } } }); t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 4; return t }
// ===== mặt gò: lưới 1,5 m, cỏ úa lẫn đất, lối đi mòn =====
const matDat = () => {
  const [x0, z0, x1, z1] = S.HOP, b = 1.5, nx = Math.round((x1 - x0 + 4) / b), nz = Math.round((z1 - z0 + 4) / b), P = [], C = [], U = [], ix = [], co = new Int32Array((nx + 1) * (nz + 1)).fill(-1), k = new T.Color(), a = new T.Color('#e9f0d2'), v = new T.Color('#f0e4c2'), d = new T.Color('#c9ab86'), e = 1 / 3
  const dinh = (i, j) => { const q = j * (nx + 1) + i; if (co[q] >= 0) return co[q]; const x = x0 - 2 + i * b, z = z0 - 2 + j * b, m = S.mep(x, z), y = m < 0 ? -S.GY - .06 : (S.GY + S.go(x, z)) * kep((m + .2) / 1.7) - S.GY; const t = .5 + .5 * Math.sin(x * .7 + Math.sin(z * .9) * 2) * Math.sin(z * .53 + x * .21); k.copy(a).lerp(v, t * .7).lerp(d, kep(1.5 - S.cachLoi(x, z) * 1.1) * .85); if (m < .2) k.lerp(d, .35); const w = rg(.86, 1); P.push(x, y, z); C.push(k.r * w, k.g * w, k.b * w); U.push(x * e, z * e); return co[q] = P.length / 3 - 1 }
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const x = x0 - 2 + (i + .5) * b, z = z0 - 2 + (j + .5) * b; if (S.mep(x, z) < -1.2) continue; if (Math.abs(x) < 7 && z > -10.6 && z < -2.4) continue; const A = dinh(i, j), B = dinh(i + 1, j), E = dinh(i + 1, j + 1), F = dinh(i, j + 1); ix.push(A, F, B, B, F, E) }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('color', new T.Float32BufferAttribute(C, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); g.setIndex(ix); g.computeVertexNormals()
  const m = new T.Mesh(g, new T.MeshStandardMaterial({ vertexColors: true, roughness: 1, map: vanCo() })); m.receiveShadow = true; m.userData.khongChan = true; return m
}
// dải lối đi men theo mặt gò
const daiLoi = ds => { const vl = 'dat'
  const P = [], U = [], C = [], e = 1 / (M[vl].userData.sz || 1)
  for (const [L, r, mau] of ds) { const c = new T.Color(mau).multiplyScalar(.5), cv = new T.CatmullRomCurve3(L.map(p => V(p[0], 0, p[1])), false, 'catmullrom', .3), l = cv.getLength(), n = Math.ceil(l / 1.4); let t0 = null
    for (let i = 0; i <= n; i++) { const p = cv.getPointAt(i / n), t = cv.getTangentAt(i / n), w = r * (1 + .07 * Math.sin(i * 1.7)), A = [p.x + t.z * w, p.z - t.x * w], B = [p.x - t.z * w, p.z + t.x * w], y = q => Math.max(-S.GY + .03, (S.GY + S.go(...q)) * kep((S.mep(...q) + .2) / 1.7) - S.GY + .03), Z = [[A[0], y(A), A[1]], [B[0], y(B), B[1]]]; if (t0) { const [a, b] = t0, v0 = l * (i - 1) / n * e, v1 = l * i / n * e, u = 2 * r * e; P.push(...a, ...b, ...Z[0], ...b, ...Z[1], ...Z[0]); U.push(0, v0, u, v0, 0, v1, u, v0, u, v1, 0, v1); for (let k = 0; k < 6; k++) C.push(c.r, c.g, c.b) } t0 = Z } }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); g.setAttribute('color', new T.Float32BufferAttribute(C, 3)); g.computeVertexNormals(); const N = g.attributes.normal; for (let i = 0; i < N.count; i++) if (N.getY(i) < 0) N.setXYZ(i, -N.getX(i), -N.getY(i), -N.getZ(i)); const m = new T.Mesh(g, M[vl]); m.receiveShadow = true; m.userData.khongChan = true; return m
}
// tường bao, nền gạch, trụ cổng của từng lô
const loMo = () => xay(() => {
  for (const l of S.LO) {
    const w = l.x1 - l.x0, d = l.z1 - l.z0, x = (l.x0 + l.x1) / 2, z = (l.z0 + l.z1) / 2, k = l.op ? 'gach' : 'cu', m = l.op ? '#a8604e' : l.tuong, H = l.cao, y = l.y, t = .16
    box('gach', w, 1, d, x, y - .5, z, l.san)
    const tg = (a, b, X, Z) => { box(k, a, H + .9, b, X, y + H / 2 - .45, Z, m); box('cu', a + .1, .06, b + .1, X, y + H + .02, Z, '#a8a294') }
    tg(w + t, t, x, l.z0); tg(t, d, l.x0, z); tg(t, d, l.x1, z); const c = (w - l.cua) / 2; for (const s of [-1, 1]) { tg(c, t, x + s * (l.cua / 2 + c / 2), l.z1); box(k, .3, H + .55, .3, x + s * (l.cua / 2 + .1), y + H / 2 + .1, l.z1, m); box('cu', .4, .08, .4, x + s * (l.cua / 2 + .1), y + H + .4, l.z1, '#b9b2a2'); box('cu', .16, .2, .16, x + s * (l.cua / 2 + .1), y + H + .52, l.z1, '#cfc8b6') }
    box('gach', l.cua, .5, .4, x, y - .34, l.z1 + .2, l.san)
  }
  // nền gạch khu mộ nhà, bậc lên, lối gạch thẳng vào, tường bao: giữ như ảnh bạn gửi
  const YP = S.YP; box('gach', 15.6, YP + .5, 9.6, 0, YP / 2 - .25, -6.4, '#b8644a'); box('cu', 15.8, .07, .16, 0, YP - .03, -1.62, '#a9543e'); for (let i = 0; i < 2; i++) box('gach', 2.2, YP / 3 * (2 - i), .34, 0, YP / 6 * (2 - i), -1.42 + i * .34, '#b8644a'); box('gach', 1.25, .07, 17.6, 0, .03, 9, '#c0694c')
  for (const s of [-1, 1]) for (let i = 0; i < 5; i++) box('dat', 6.6, .16, 1.9, s * 4.2, .03, 1.4 + i * 2.9, '#8a6a4a')
  box('cu', 18.2, .95, .18, 0, .37, -12.4, '#b9b4a6'); for (const s of [-1, 1]) box('cu', .18, .95, 11.4, s * 9.1, .37, -6.8, '#b9b4a6'); box('cu', 18.4, .07, .28, 0, .87, -12.4, '#9a958a'); for (const s of [-1, 1]) box('cu', .28, .07, 11.5, s * 9.1, .87, -6.8, '#9a958a')
})
// cỏ dại: khóm lá, tránh nền gạch và giữa lối
const khom = (n, h, w) => { const p = [], nn = [], cc = [], a = new T.Color('#9aa85a'), b = new T.Color('#c9c07a'); for (let i = 0; i < n; i++) { const g = i * 6.283 / n + .4 * (i % 2), c = Math.cos(g), s = Math.sin(g), H = h * (.7 + .13 * (i * 7 % 5)); p.push(-w * s, 0, w * c, w * s, 0, -w * c, c * H * .45, H, s * H * .45); nn.push(0, 1, 0, 0, 1, 0, 0, 1, 0); for (const k of [a, a, b]) cc.push(k.r, k.g, k.b) } const q = new T.BufferGeometry(); q.setAttribute('position', new T.Float32BufferAttribute(p, 3)); q.setAttribute('normal', new T.Float32BufferAttribute(nn, 3)); q.setAttribute('color', new T.Float32BufferAttribute(cc, 3)); return q }
const coDai = DT => {
  const n = DT ? 1500 : 3000, m = new T.InstancedMesh(khom(6, .3, .017), new T.MeshStandardMaterial({ vertexColors: true, side: 2, roughness: .85 }), n), X = new T.Matrix4(), Q = new T.Quaternion(), U = V(0, 1, 0), c = new T.Color(); let k = 0
  for (let t = 0; k < n && t < n * 8; t++) {
    let x = rg(S.HOP[0], S.HOP[2]), z = rg(S.HOP[1], S.HOP[3])
    if (t % 3 === 0) { const q = S.MO[rn() * S.MO.length | 0], [w, d] = S.KIEU[q.k]; if (rn() < .5) { x = q.x + (rn() < .5 ? -1 : 1) * (w + rg(.02, .25)); z = q.z + rg(-d, d) } else { x = q.x + rg(-w, w); z = q.z + (rn() < .5 ? -1 : 1) * (d + rg(.02, .3)) } }
    if (S.mep(x, z) < .5 || S.cachXe(x, z) < 1.5 || S.cachLoi(x, z) < .75 || Math.abs(x) < 9.4 && z > -12.6 && z < 17 || S.LO.some(l => x > l.x0 - .1 && x < l.x1 + .1 && z > l.z0 - .1 && z < l.z1 + .1)) continue
    const s = rg(.5, 1.3) * (rn() < .12 ? 1.7 : 1); m.setMatrixAt(k, X.compose(V(x, S.go(x, z) - .02, z), Q.setFromAxisAngle(U, rn() * 6.3), V(s, s, s))); m.setColorAt(k++, c.setHSL(rg(.14, .23), rg(.3, .55), rg(.42, .62)))
  }
  m.count = k; m.frustumCulled = false; m.receiveShadow = true; m.userData.khongChan = true; return m
}
// cây tung tháp nhỏ, cây bóng mát lấy mẫu sẵn của làng
const cayCoi = g => {
  const X = new T.Matrix4(), Q = new T.Quaternion(), U = V(0, 1, 0), nhan = (h, m, l) => { const o = new T.InstancedMesh(h, m, l.length); l.forEach(([, x, z, s], i) => o.setMatrixAt(i, X.compose(V(x, S.caoTai(x, z) - S.GY - .03, z), Q.setFromAxisAngle(U, i * 2.1), V(s, s, s)))); o.computeBoundingSphere(); o.castShadow = o.receiveShadow = true; o.userData.khongChan = true; g.add(o) }
  for (const k of ['nho', 'xoai']) { const l = S.CAY_.filter(c => c[0] === k); if (!l.length) continue; const [[a, b], m] = D.CAY[k]; for (const q of [a, b]) q.userData.chung = true; m.userData.chung = D.MV.userData.chung = true; if (m.map) m.map.userData.chung = true; nhan(a, m, l); nhan(b, D.MV, l) }
  const l = S.CAY_.filter(c => c[0] === 'tung'); if (l.length) { const p = []; for (let j = 0; j < 7; j++) { const y = .3 + j * .36, r = .52 * (1 - j / 7.6); p.push(new T.ConeGeometry(r, .62, 9, 1, true).rotateY(j).translate(0, y + .25, 0)) } p.push(new T.CylinderGeometry(.05, .07, .5, 5).translate(0, .2, 0)); const q = D.mergeGeometries(p.map(h => h.toNonIndexed())), n = q.attributes.position, c = new Float32Array(n.count * 3); for (let i = 0; i < n.count; i++) { const t = .75 + .5 * Math.abs(Math.sin(i * 12.9)); c.set([.055 * t, .14 * t, .06 * t], i * 3) } q.setAttribute('color', new T.BufferAttribute(c, 3)); nhan(q, new T.MeshStandardMaterial({ vertexColors: true, roughness: .95, side: 2 }), l) }
}

// ===== gom cả khu; mỗi yield nhường một khung hình =====
export function* dungCon(g, DT, c8 = false) {
  mMin.userData.chung = true
  g.add(matDat()); yield
  g.add(daiLoi([[c8 ? S.LANE : S.LANE.slice(1), 1.55, '#e0d2b0'], [S.NGANG[0], .85, '#c9b28a'], ...S.NGANG.slice(1).map(L => [L, .55, '#d2cbbb'])])); yield
  { const l = loMo(); l.traverse(o => { o.userData.khongChan = true }); g.add(l) } yield
  { const l = new T.Group(); langTho(l); l.traverse(o => { o.userData.khongChan = true }); g.add(l) } yield
  g.add(coDai(DT)); yield
  cayCoi(g); yield
  { const l = cucVaTung(!c8); l.userData.khongChan = true; g.add(l) } yield
  if (c8) g.add(moDaHo()); else g.add(rauLuong(DT)); yield
  const m = taoDanMo(DT, c8 ? S.MO : [...S.MO, ...[-6.6, -5.25, -3.9, -2.55, 2.55, 3.9, 5.25, 6.6].map((x, i) => ({ x, z: -6.2, y: S.YP + .06, k: 0, o: S.O_DA, mau: '#c4d3d8', s: 1, r: 0, le: i !== 1 }))]); g.add(m); g.mo = m
  return g
}

// ----- lúc đi dạo
const QG = new T.Quaternion().setFromAxisAngle(V(0, 1, 0), -PI * .75), DTM = /[?&]dt\b/.test(location.search) || typeof matchMedia !== 'undefined' && matchMedia('(pointer:coarse)').matches
export const KHU_CON = dangKy({
  ma: 'con-chua', hop: S.HOP_TG, gan: 95, xa: 150,
  *dung(k) {
    const g = new T.Group(); g.position.set(S.GX, S.GY, S.GZ); g.quaternion.copy(QG); k.G.add(g)
    yield* dungCon(g, DTM); yield
    const b = moBen(); b.position.set(BEN.x, 0, BEN.z); b.userData.khongChan = true; g.add(b)
    k.mo = g.mo; k.G.userData.con = g
    k.buoc = () => { const c = D3CAM(); if (!c) return; c.updateMatrixWorld(); const e = c.matrixWorld.elements, [x, z] = S.vao(e[12], e[14]), hx = -(-e[8] * Math.SQRT1_2 + e[10] * Math.SQRT1_2), hz = -(-e[8] * Math.SQRT1_2 - e[10] * Math.SQRT1_2), l = Math.hypot(hx, hz) || 1; g.mo.xep(x, z, hx / l, hz / l) }
  }
})
let cam = null
const D3CAM = () => cam || (window.LANG ? cam = window.LANG.KB.k.cam : null)
NOI_THEM.push({ ten: 'Cồn Chùa', s: 4010.08, d: 107, y: 90, nhom: 'Cuối làng' })
