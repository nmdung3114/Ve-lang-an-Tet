// Mặt trước Đền Đông và dãy tường xám dọc đường: hồ bán nguyệt xây chìm, hai bậc đá xuống nước, bình phong đá chạm,
// bốn trụ biểu, hai cổng phụ, hai nhà bia mái đao. Theo ảnh 17-cho-truoc, choT-06, choT-07-sau và ảnh người làng gửi.
// Khung của đền (window.MDEN): cửa giữa ở gốc, +x quay ra ngã ba. Giữ nguyên chỗ cửa, mép hồ x = 5 vì chương đêm 30 dùng tới.
import * as D from './main.js'
import { NHE, taoSo, oAnh, danO, maiDao, khoetAo, nuocAo } from './bo_dung_cho.js'
import { NUOC, CHAN } from './dang_ky.js'
const { T, PI, V, K, L, LF, pt, add, box, limb, ball, tube, ins, TM, tru, cay, M } = D
const { r, rg, ch } = taoSo(2203)
const A = 1000
export const XANH = ['#8ea6bb', '#b3c5d4', '#6f879b', '#e8c14a'] // màu trụ, gờ, hõm, chữ
const DA = '#8b969e', DAS = '#a3adb4', DAT = '#6d7880'

// ---------- hoạ tiết chạm đá: vẽ nét sáng và nét tối lệch nhau cho ra khối ----------
const net = (c, ve, d) => { c.save(); c.translate(d, d); c.strokeStyle = 'rgba(38,46,54,.75)'; ve(); c.stroke(); c.restore(); c.save(); c.translate(-d * .6, -d * .6); c.strokeStyle = 'rgba(222,230,236,.8)'; ve(); c.stroke(); c.restore() }
const xoan = (c, x, y, R, ch1) => { c.beginPath(); for (let i = 0; i < 34; i++) { const a = i * .33 * ch1, q = R * (1 - i / 38); c.lineTo(x + q * Math.cos(a), y + q * Math.sin(a)) } }
const nenDa = (c, a, b, m) => { c.fillStyle = m; c.fillRect(0, 0, a, b); for (let i = 0; i < 260; i++) { c.fillStyle = r() < .5 ? 'rgba(40,48,56,.13)' : 'rgba(230,236,240,.13)'; c.fillRect(r() * a, r() * b, rg(1, 4), rg(1, 4)) } }
// ô lan can: khung hình thoi bo, giữa là bông sen, hai bên cuộn mây
const O_LC = [0, 1].map(k => oAnh(1.5, .62, (c, a, b) => {
  nenDa(c, a, b, '#74808a')
  c.lineWidth = Math.max(1.5, b * .05)
  net(c, () => { c.beginPath(); c.rect(a * .04, b * .1, a * .92, b * .8) }, 1.2)
  net(c, () => { c.beginPath(); c.ellipse(a / 2, b / 2, a * .36, b * .32, 0, 0, 7) }, 1.2)
  c.lineWidth = Math.max(1.2, b * .035)
  for (const s of [-1, 1]) { net(c, () => xoan(c, a / 2 + s * a * .22, b * .52, b * .17, s), 1); net(c, () => xoan(c, a / 2 + s * a * .42, b * .24, b * .1, -s), 1); net(c, () => xoan(c, a / 2 + s * a * .42, b * .76, b * .1, s), 1) }
  for (let j = -2; j <= 2; j++) net(c, () => { c.beginPath(); c.ellipse(a / 2 + j * b * .09, b * .52 + Math.abs(j) * b * .03, b * .055, b * .17, j * .35 + k * .1, 0, 7) }, 1)
}, 1.5))
// mặt bình phong: mây cuộn, mặt nguyệt ở giữa
const W_BP = 4.5, H_BP = 2.05
const O_BP = oAnh(W_BP, H_BP, (c, a, b) => {
  nenDa(c, a, b, '#7f8b95')
  c.lineWidth = Math.max(2, b * .025)
  net(c, () => { c.beginPath(); c.arc(a / 2, b * .56, b * .15, 0, 7) }, 1.6)
  net(c, () => { c.beginPath(); c.arc(a / 2, b * .56, b * .09, 0, 7) }, 1.4)
  for (let i = 0; i < 12; i++) { const g = i / 12 * 2 * PI; net(c, () => { c.beginPath(); c.moveTo(a / 2 + b * .17 * Math.cos(g), b * .56 + b * .17 * Math.sin(g)); c.lineTo(a / 2 + b * .22 * Math.cos(g + .2), b * .56 + b * .22 * Math.sin(g + .2)) }, 1.2) }
  for (const s of [-1, 1]) {
    net(c, () => { c.beginPath(); for (let i = 0; i <= 40; i++) { const t = i / 40; c.lineTo(a / 2 + s * a * (.12 + t * .33), b * (.62 + .13 * Math.sin(t * 9) + t * .12)) } }, 1.6)
    for (const [x, y, q] of [[.16, .34, .1], [.25, .5, .09], [.33, .66, .1], [.2, .8, .09], [.4, .84, .08], [.09, .86, .07], [.08, .2, .07], [.3, .88, .06], [.42, .68, .05]]) net(c, () => xoan(c, a / 2 + s * a * x, b * y, b * q, s), 1.3)
  }
}, NHE ? 1.2 : 1.4)

// ---------- hồ ----------
const RZ = 7, RX = 8.2, X0 = 5, N = NHE ? 14 : 16
const VONG = Array.from({ length: N + 1 }, (_, i) => { const a = -PI / 2 + i * PI / N; return [X0 + RX * Math.cos(a), RZ * Math.sin(a)] })
const YN = -1.3
export const dungHo = MD => {
  const gioi = P => P.map(([x, z]) => { const v = V(x, 0, z).applyMatrix4(MD); return [v.x, v.z] })
  const ho = gioi(VONG)
  khoetAo([ho])
  const bien = gioi([[X0 - .3, -RZ - .3], ...VONG.map(([x, z]) => [X0 + (x - X0) * 1.04, z * 1.04]), [X0 - .3, RZ + .3]])
  NUOC.push({ hinh: bien })
  window.AO_THEM = [...(window.AO_THEM || []), bien.map(([x, z]) => ({ x, z }))] // cho bản đồ nhỏ
  nuocAo(gioi([[X0 - .05, -RZ], ...VONG.map(([x, z]) => [x + .05, z * 1.01]), [X0 - .05, RZ]]), YN, 0x34482a)
  // sân nhựa trước cổng (có lỗ hồ), sân lát đá bên trong
  const s = new T.Shape([[.4, -12.6], [15, -13.4], [15, 12], [.4, 12]].map(([x, z]) => new T.Vector2(x, -z)))
  s.holes.push(new T.Path(VONG.map(([x, z]) => new T.Vector2(x, -z))))
  add('nhua', new T.ShapeGeometry(s).rotateX(-PI / 2).translate(0, .03, 0), '#e2e2e2')
  box('da', 44.6, .12, 24.5, -21.9, 0, -.75, '#b9b0a0')
  // vách hồ
  const vach = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); add('cu', new T.PlaneGeometry(l + .02, 2.1).rotateY(Math.atan2(-(b[1] - a[1]), b[0] - a[0])).translate((a[0] + b[0]) / 2, -1.02, (a[1] + b[1]) / 2), '#a59c86') }
  for (let i = 0; i < N; i++) vach(VONG[i], VONG[i + 1])
  vach([X0, -RZ], [X0, RZ])
  // vệt rêu sát mặt nước
  box('tron', .03, .12, RZ * 2, X0 + .02, YN + .05, 0, '#4c5a34')
  // cột lan can đầu búp sen
  const cot = (x, z, h = 1.02) => {
    box('da', .3, h, .3, x, h / 2, z, DA)
    box('da', .36, .1, .36, x, .05, z, DAT)
    box('da', .37, .07, .37, x, h + .03, z, DAS)
    box('da', .2, .08, .2, x, h + .1, z, DAT)
    ball('da', V(x, h + .25, z), .14, DAS, [1, 1.05, 1], 8)
    limb('da', V(x, h + .33, z), V(x, h + .52, z), .09, .012, DAS, 7)
  }
  // một nhịp lan can giữa hai cột
  const nhip = (a, b, i) => {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) - .28, ry = Math.atan2(b[0] - a[0], b[1] - a[1]), x = (a[0] + b[0]) / 2, z = (a[1] + b[1]) / 2
    const pan = (w, h, y, t, c) => add('da', new T.BoxGeometry(t, h, w).rotateY(ry).translate(x, y, z), c)
    pan(l + .1, .16, .08, .28, DAT)
    pan(l, .58, .42, .1, DA)
    pan(l + .05, .13, .92, .2, DAS)
    for (const q of [-.3, 0, .3]) { const f = q * l; add('da', new T.SphereGeometry(.09, 6, 4).scale(.7, .8, 1.5).rotateY(ry).translate(x + Math.sin(ry) * f, .78, z + Math.cos(ry) * f), DAS) }
    for (const f of [1, -1]) danO(O_LC[i % 2], l - .04, .56, x + Math.cos(ry) * .056 * f, .42, z - Math.sin(ry) * .056 * f, ry + f * PI / 2)
  }
  for (let i = 0; i <= N; i++) cot(...VONG[i])
  for (let i = 0; i < N; i++) nhip(VONG[i], VONG[i + 1], i)
  // gờ đá quanh chân hồ phía ngoài
  for (let i = 0; i < N; i++) { const [a, b] = [VONG[i], VONG[i + 1]], ry = Math.atan2(b[0] - a[0], b[1] - a[1]), l = Math.hypot(b[0] - a[0], b[1] - a[1]); add('cu', new T.BoxGeometry(.5, .14, l + .2).rotateY(ry).translate((a[0] + b[0]) / 2 + .12, .05, (a[1] + b[1]) / 2), '#7f8a7c') }
  // cạnh thẳng: hai lối bậc đá ở hai đầu, bình phong ở giữa
  for (const q of [-1, 1]) {
    cot(X0, q * 5.5); cot(X0, q * 3.85)
    nhip([X0, q * RZ], [X0, q * 5.5], 0)
    nhip([X0, q * 3.85], [X0, q * 2.35], 1)
    const zg = q * 4.68, n = 6
    for (let i = 0; i < n; i++) box('da', .42, .16, 1.36, X0 + .2 + i * .4, -.1 - i * .235, zg, i % 2 ? '#a9afb0' : '#b4b9b8')
    for (let i = 0; i < n; i++) box('cu', .4, 1.7, 1.36, X0 + .2 + i * .4, -1.05 - i * .235, zg, '#8f897b')
    for (const e of [-1, 1]) { // thành bậc uốn, đuôi cuộn
      const z = zg + e * .75, g = new T.Shape([[0, .62], [.5, .5], [1.1, .1], [1.7, -.42], [2.3, -.72], [2.75, -.72], [2.75, -1.6], [0, -1.6]].map(([x, y]) => new T.Vector2(x, y)))
      add('da', new T.ExtrudeGeometry(g, { depth: .16, bevelEnabled: false }).translate(X0 + .1, 0, z - .08), DA)
      for (const [x, y, R1] of [[.45, .3, .17], [1.15, -.16, .16], [1.85, -.66, .15], [2.55, -.92, .19]]) for (const f of [-1, 1]) add('da', new T.TorusGeometry(R1, .035, 5, 12).translate(X0 + .1 + x, y, z + f * .09), DAS)
    }
  }
  // bình phong đá
  box('da', .62, .3, 4.9, X0 - .1, .15, 0, DAT)
  box('da', .5, .16, 4.7, X0 - .1, .38, 0, DAS)
  const vien = [[-2.25, 0], [-2.25, .55], [-2.02, .72], [-2.05, .95], [-1.75, 1.02], [-1.62, 1.28], [-1.3, 1.24], [-1.12, 1.5], [-.82, 1.48], [-.66, 1.74], [-.38, 1.74], [-.24, 1.94], [0, 2.05]]
  const D2 = [...vien, ...vien.slice(0, -1).reverse().map(([x, y]) => [-x, y])].map(([x, y]) => new T.Vector2(x, y)), hinh = new T.Shape(D2)
  add('da', new T.ExtrudeGeometry(hinh, { depth: .22, bevelEnabled: false }).translate(0, .46, -.11).rotateY(PI / 2).translate(X0 - .1, 0, 0), DA)
  for (const f of [1, -1]) {
    const g = new T.ShapeGeometry(hinh), u = g.attributes.uv, p = g.attributes.position
    for (let i = 0; i < p.count; i++) u.setXY(i, O_BP[0] + (O_BP[2] - O_BP[0]) * (p.getX(i) / W_BP + .5), O_BP[1] + (O_BP[3] - O_BP[1]) * p.getY(i) / H_BP)
    add('biencho', g.translate(0, .46, .118).rotateY(f * PI / 2).translate(X0 - .1, 0, 0), '#ffffff', 1)
  }
  for (const q of [-1, 1]) { // hai cột đèn đá hai bên
    const z = q * 2.45
    box('da', .5, .3, .5, X0 - .1, .15, z, DAT); box('da', .34, 1.3, .34, X0 - .1, .9, z, DA); box('da', .46, .09, .46, X0 - .1, 1.58, z, DAS)
    box('da', .3, .34, .3, X0 - .1, 1.79, z, DA); box('tron', .31, .2, .16, X0 - .1, 1.79, z, '#33393e')
    add('da', new T.ConeGeometry(.36, .24, 4).rotateY(PI / 4).translate(X0 - .1, 2.08, z), DAS); ball('da', V(X0 - .1, 2.26, z), .07, DAS)
  }
  CHAN.push({ hinh: gioi([[X0 - .6, -2.8], [X0 + .4, -2.8], [X0 + .4, 2.8], [X0 - .6, 2.8]]) })
}

// ---------- hàng cổng: trụ biểu, cổng phụ, rào ----------
const tuongRaoSat = (z0, z1) => { // tường thấp xanh xám, song sắt đầu vàng
  const l = Math.abs(z1 - z0), z = (z0 + z1) / 2
  box('cu', .28, .95, l, 0, .47, z, XANH[0]); box('da', .4, .1, l, 0, .98, z, XANH[1]); box('da', .4, .18, l, 0, .09, z, XANH[2])
  for (const f of [-1, 1]) if (l > 1.4) box('da', .02, .5, l - .5, f * .15, .52, z, XANH[1])
  const n = Math.round(l / (NHE ? .2 : .15))
  for (let i = 0; i <= n; i++) { const q = z0 + (z1 - z0) * i / n; limb('kim', V(0, 1, q), V(0, 2.12, q), .015, .013, '#8a7a66', 4); limb('kim', V(0, 2.12, q), V(0, 2.3, q), .028, .003, '#c69a4e', 4) }
  for (const y of [1.18, 1.95]) box('kim', .035, .045, l, 0, y, z, '#8a7a66')
}
const congPhu = (z, dong) => {
  for (const e of [-1, 1]) { box('da', .62, 2.35, .5, 0, 1.17, z + e * .98, XANH[0]); box('da', .74, .16, .62, 0, .08, z + e * .98, XANH[2]); box('da', .68, .09, .56, 0, 2.3, z + e * .98, XANH[1]); for (const f of [-1, 1]) box('da', .02, 1.5, .3, f * .32, 1.25, z + e * .98, XANH[1]) }
  // vòm cuốn
  const g = new T.Shape([[-1.25, 0], [1.25, 0], [1.25, 1.1], [-1.25, 1.1]].map(([x, y]) => new T.Vector2(x, y))), v = new T.Path()
  v.absarc(0, -.05, .73, 0, PI, false)
  const h = new T.Shape([[-1.25, 0], ...Array.from({ length: 13 }, (_, i) => { const a = PI - i * PI / 12; return [.73 * Math.cos(a), .62 * Math.sin(a)] }), [1.25, 0], [1.25, 1.1], [-1.25, 1.1]].map(([x, y]) => new T.Vector2(x, y)))
  add('da', new T.ExtrudeGeometry(h, { depth: .5, bevelEnabled: false }).translate(0, 2.0, -.25).rotateY(PI / 2).translate(0, 0, z), XANH[0])
  box('da', .56, .34, 1.6, 0, 2.86, z, XANH[1]); box('da', .6, .2, 1.3, 0, 2.86, z, XANH[0])
  box('da', .8, .1, 2.7, 0, 3.14, z, XANH[1])
  maiDao(0, 3.2, z, 3, 1.25, .5, { ry: PI / 2, up: .22, noc: .7, mau: '#a8503c', vien: XANH[2] })
  if (dong) { for (let i = 0; i < 11; i++) { const q = z - .66 + i * .132, y = 2 + .58 * Math.sqrt(Math.max(0, 1 - ((q - z) / .73) ** 2)); limb('kim', V(-.05, .1, q), V(-.05, y, q), .014, .014, '#8a6e52', 4) } for (const y of [.3, 1.1, 1.9]) box('kim', .03, .05, 1.4, -.05, y, z, '#8a6e52') }
}
// nhà bia mái đao hai tầng, thấp sau rào
const nhaBia = (x, z) => {
  box('da', 4.6, .5, 4.6, x, .25, z, '#9aa0a0')
  for (const a of [-1, 1]) for (const b of [-1, 1]) limb('tron', V(x + a * 1.75, .5, z + b * 1.75), V(x + a * 1.75, 2.7, z + b * 1.75), .15, .14, '#6d3a2a', NHE ? 7 : 10)
  box('tuong', 2.4, 2.1, 2.4, x, 1.5, z, '#8f8576')
  box('tron', .06, 1.5, 1, x + 1.22, 1.4, z, '#4a3a30')
  maiDao(x, 2.6, z, 5.4, 5.4, 1.05, { up: .6, noc: .46, mau: '#7a5546', vien: '#8d8f8a' })
  box('tuong', 2.3, .75, 2.3, x, 3.85, z, '#b9ac94')
  for (let i = -3; i <= 3; i++) for (const e of [-1, 1]) { box('tron', .05, .5, .09, x + e * 1.17, 3.88, z + i * .3, '#7a4a34'); box('tron', .09, .5, .05, x + i * .3, 3.88, z + e * 1.17, '#7a4a34') }
  maiDao(x, 4.2, z, 3.7, 3.7, 1.15, { up: .55, noc: .4, mau: '#7a5546', vien: '#8d8f8a', rong: !NHE })
}
export const dungCong = () => {
  for (const q of [-1, 1]) { tru(0, q * 2.77, 7, .8, -q, XANH); tru(0, q * 11.5, 4.7, .74, q, XANH) }
  // ô phù điêu vàng trên đầu hai trụ cao
  for (const q of [-1, 1]) for (const f of [1, -1]) { box('kim', .03, .5, .5, f * .49, 6.25, q * 2.77, '#e3b93a'); add('kim', new T.TorusGeometry(.16, .04, 5, 14).rotateY(PI / 2).translate(f * .51, 6.25, q * 2.77), '#b98a1e') }
  for (const q of [-1, 1]) { tuongRaoSat(q * 3.35, q * 4.75); congPhu(q * 6, q < 0); tuongRaoSat(q * 7.25, q * 11.1); nhaBia(-4.6, q * 9.9) }
}

// ---------- tường xám dọc đường, nhà cũ sau tường ----------
const O_TUONG = [0, 1, 2].map(() => oAnh(3.3, .95, (c, a, b) => { // ô tường loang vôi, góc khoét lõm
  c.fillStyle = '#71828c'; c.fillRect(0, 0, a, b)
  const k = b * .17, P = [[k, 0], [a - k, 0], [a - k, k], [a, k], [a, b - k], [a - k, b - k], [a - k, b], [k, b], [k, b - k], [0, b - k], [0, k], [k, k]]
  const duong = m => { c.beginPath(); P.forEach(([x, y]) => c.lineTo(m + x * (a - 2 * m) / a, m + y * (b - 2 * m) / b)); c.closePath() }
  c.fillStyle = '#93a4ad'; duong(b * .03); c.fill()
  c.fillStyle = '#a9b9c2'; duong(b * .07); c.fill()
  c.save(); c.clip()
  for (let i = 0; i < 70; i++) { c.fillStyle = `rgba(${ch(['222,230,234', '134,150,160', '96,108,112'])},${rg(.05, .22)})`; c.beginPath(); c.ellipse(r() * a, r() * b, rg(4, a * .14), rg(3, b * .22), r() * 3, 0, 7); c.fill() }
  for (let i = 0; i < 26; i++) { const x = r() * a; c.fillStyle = `rgba(60,72,66,${rg(.05, .2)})`; c.fillRect(x, b * rg(.4, .8), rg(1, 5), b) }
  c.restore()
}, NHE ? .7 : 1))
const tuongXam = (s0, s1, d) => {
  const n = Math.round((s1 - s0) / 3.8), w = (s1 - s0) / n
  for (let i = 0; i < n; i++) LF(s0 + w * (i + .5), () => { // LF: +x quay về bên trái đường; tường ở x = -d, mặt quay ra +x
    box('cu', .2, 1.62, w, -d, .81, 0, '#7d8e98')
    danO(O_TUONG[i % 3], w - .62, 1.02, -d + .108, .86, 0, PI / 2)
    box('da', .34, .1, w, -d, 1.66, 0, '#a9b6bd')
    box('cu', .3, .3, w, -d, .13, 0, '#5f6d74')
    box('cu', .46, 1.9, .46, -d, .95, -w / 2, '#8596a0')
    box('da', .6, .1, .6, -d, 1.94, -w / 2, '#9fb0ba')
    add('da', new T.ConeGeometry(.36, .26, 4).rotateY(PI / 4).translate(-d, 2.12, -w / 2), '#8d9ea8')
  })
  for (let s = s0; s < s1; s += 8) { const e = Math.min(s1, s + 8); CHAN.push({ hinh: [[s, d - .2], [e, d - .2], [e, d + .2], [s, d + .2]].map(([a, b]) => { const p = pt(a, b); return [p.x, p.z] }) }) }
}
export const dungTuong = MD => {
  tuongXam(A + 436, A + 475, 5.9)
  // khúc rào nối từ tường xám ra trụ góc của đền
  const a = pt(A + 475, 5.9), b = V(0, 0, -11.5).applyMatrix4(MD), l = a.distanceTo(b)
  K(TM(a.clone().lerp(b, .5), Math.atan2(b.x - a.x, b.z - a.z)), 24, () => tuongRaoSat(-l / 2 + .2, l / 2 - .5))
  CHAN.push({ hinh: [[a.x - .2, a.z - .2], [b.x, b.z - .2], [b.x, b.z + .2], [a.x - .2, a.z + .2]] })
  K(MD, 24, () => {
    // dãy nhà ngói cũ rêu mốc áp sát tường
    box('cu', 12, 2.5, 4.4, -20, 1.25, -11.4, '#a08f78'); box('cu', 12.2, 3.1, .3, -20, 1.5, -9.3, '#8f8370')
    for (const q of [-1, 1]) add('ngoi', new T.PlaneGeometry(13, 3.1).rotateX(-PI / 2).rotateX(q * .62).translate(-20, 3.35, -11.4 + q * 1.24), '#77594a')
    box('cu', 13, .24, .3, -20, 4.28, -11.4, '#5f5145')
    for (const q of [-1, 1]) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([-20 + q * 6, 2.5, -13.6, -20 + q * 6, 2.5, -9.2, -20 + q * 6, 4.2, -11.4], 3)); add('cu', g, '#97866f'); box('gach', .3, 4.5, .35, -20 + q * 6.1, 2.2, -13.4, '#7d5242') }
    for (let i = 0; i < 4; i++) D.tam('chop', 1, 1.1, -24.5 + i * 3, 1.5, -13.62, 1, '#5a4436')
    // nhà đầu hồi xanh xám, lỗ thông gió tròn
    const x = -30.5, z = -10.6, w = 5.4, h = 3.9
    box('tuong', w, h, 4.6, x, h / 2, z, '#9db1c0'); box('tuong', 4, 3, 4, x - 4.8, 1.5, z, '#a8bac6')
    for (const e of [-2.31, 2.3]) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([x - w / 2, h, z + e, x + w / 2, h, z + e, x, h + 1.9, z + e], 3)); add('tuong', g, '#9db1c0') }
    for (const q of [-1, 1]) { const l2 = Math.hypot(w / 2 + .2, 1.9 * 1.07); add('ngoi', new T.PlaneGeometry(l2, 5).rotateX(-PI / 2).rotateZ(-q * Math.atan2(1.9, w / 2)).translate(x + q * w / 4, h + .97, z), '#a05444') }
    add('tron', new T.CircleGeometry(.34, 14).rotateY(PI).translate(x, h + .55, z - 2.34), '#55646f'); for (let i = -2; i < 3; i++) box('tuong', .5, .04, .04, x, h + .55 + i * .12, z - 2.36, '#c3d0d8')
  })
  for (const [k, s, d, q] of [['lon', 440, 9.5, 1.05], ['xoai', 447, 8.6, 1], ['lon', 452.5, 8.2, .95], ['nho', 457.5, 7.4, .85], ['nho', 463, 7.2, .7], ['lon', 479, 8.4, 1.1]]) cay(k, A + s, d, q)
  // biển tam giác nhường đường ở đầu phố
  LF(A + 463.5, () => {
    for (let i = 0; i < 6; i++) limb('kim', V(-5.3, i * .42, 0), V(-5.3, i * .42 + .42, 0), .045, .045, i % 2 ? '#e8e6e0' : '#d9641e', 7)
    const t = (k, x, c) => { const g = new T.BufferGeometry(), h = k * .5; g.setAttribute('position', new T.Float32BufferAttribute([0, 2.75 - h * .6, -h, 0, 2.75 - h * .6, h, 0, 2.75 + h * 1.15, 0], 3)); add('tron', g.translate(x, 0, 0), c) }
    for (const f of [-1, 1]) { t(1.05, -5.3 + f * .05, '#c9281e'); t(.74, -5.3 + f * .06, '#f2b41f'); box('tron', .01, .4, .07, -5.3 + f * .065, 2.74, 0, '#1d1e20'); box('tron', .01, .06, .2, -5.3 + f * .065, 2.74, .07, '#1d1e20') }
  })
}
