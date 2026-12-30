// Hai bên đường đoạn trước ủy ban (s 1318-1432): trụ sở phường, ngân hàng, hàng rào, cờ, pa nô, bồn cây, nhà mái xanh cạnh sân bóng.
// Theo ảnh choT-04, choT-05 và ve-tinh-9. Khung L: +x là bên phải đường (nam), -z là chiều s tăng.
import * as D from './main.js'
import { NHE, taoSo, oAnh, danO, dongChu, bienCho, gBuiTron, gopMau, nhanBan, khoetAo, nuocAo } from './bo_dung_cho.js'
import { CHAN, NUOC } from './dang_ky.js'
const { T, PI, V, pt, at, L, add, box, limb, ball, tam, ins, TM, M } = D
const { r, rg, ch } = taoSo(8191)
const A = 1000, KEM = '#ecdfb8', OLIU = '#77775a', DEN_SAT = '#33383c', DO = '#a8322b'

// ma trận thế giới của một vật đặt ở (s, d), quay ry so với chiều đường
const o = (s, d, y = 0, ry = 0, k = 1) => { const [, t] = at(s), p = pt(s, d); p.y = y; return TM(p, Math.atan2(-t.x, -t.z) + ry, k) }

// ---------- hàng rào song sắt: mỗi tấm 2 m, nhân bản ----------
const gRao = (() => {
  const ds = [], n = 13
  for (let i = 0; i < n; i++) {
    const z = -1 + (i + .5) * 2 / n
    ds.push([new T.CylinderGeometry(.013, .013, 1.38, 3, 1, true).translate(0, .72, z), '#ffffff'], [new T.ConeGeometry(.03, .14, 4, 1, true).translate(0, 1.48, z), '#ffffff'])
  }
  for (const y of [.12, 1.12, 1.34]) ds.push([new T.BoxGeometry(.04, .045, 2).translate(0, y, 0), '#ffffff'])
  if (!NHE) for (let i = 0; i < n - 1; i++) ds.push([new T.TorusGeometry(.065, .011, 4, 8).rotateY(PI / 2).translate(0, 1.23, -1 + (i + 1) * 2 / n), '#ffffff'])
  return gopMau(ds)
})()
const RAO = []
// rào từ s0 tới s1 ở lề d; tru: kiểu trụ 'gach' | 'sat' | 'do'; be: chiều cao bệ
const rao = (s0, s1, d, mau, tru, be = .25, mauBe = '#9a948a') => {
  const n = Math.round((s1 - s0) / 2), w = (s1 - s0) / n
  for (let i = 0; i < n; i++) RAO.push(Object.assign(o(s0 + w * (i + .5), d, be, 0, [1, 1, w / 2]), { mau: new T.Color(mau) }))
  for (let s = s0; s < s1 - 1; s += 6) L(Math.min(s + 3, (s + s1) / 2), () => box('gach', .26, be, Math.min(6, s1 - s), d, be / 2, 0, mauBe))
  for (let i = 0; i <= n; i += tru === 'gach' ? 3 : 2) L(s0 + w * Math.min(i, n), () => {
    if (tru === 'gach') { box('cu', .42, 1.95, .42, d, .97, 0, '#a5665a'); for (let y = .2; y < 1.9; y += .24) box('da', .44, .02, .44, d, y, 0, '#cfc4b4'); box('da', .54, .1, .54, d, 1.99, 0, '#8d877c') } else if (tru === 'sat') { for (const a of [-.1, .1]) for (const b of [-.1, .1]) box('kim', .035, 1.85, .035, d + a, .95, b, mau); for (let y = .4; y < 1.8; y += .28) box('kim', .2, .03, .2, d, y, 0, mau); box('kim', .32, .06, .32, d, 1.9, 0, mau) } else box('tuong', .3, 1.9, .3, d, .95, 0, DEN_SAT)
  })
  for (let s = s0; s < s1; s += 8) { const e = Math.min(s1, s + 8); CHAN.push({ hinh: [[s, d - .15], [e, d - .15], [e, d + .15], [s, d + .15]].map(([a, b]) => { const p = pt(a, b); return [p.x, p.z] }) }) }
}

// ---------- giỏ sắt trắng cắm cờ đỏ ----------
const gGio = (() => {
  const ds = [], n = NHE ? 9 : 14
  for (let i = 0; i < n; i++) { const a = i / n * 2 * PI; ds.push([new T.CylinderGeometry(.012, .012, .5, 3, 1, true).rotateX(.34).translate(0, .27, .38).rotateY(a), '#e9ebe6'], [new T.CylinderGeometry(.012, .012, .42, 3, 1, true).rotateX(-.3).translate(0, .7, .4).rotateY(a), '#e9ebe6']) }
  for (const [y, q] of [[.04, .46], [.5, .3], [.9, .47]]) ds.push([new T.TorusGeometry(q, .014, 3, 14).rotateX(PI / 2).translate(0, y, 0), '#e9ebe6'])
  for (let i = 0; i < 11; i++) {
    const a = i / 11 * 2 * PI, g = new T.BufferGeometry()
    g.setAttribute('position', new T.Float32BufferAttribute([.0, 2.1, 0, .05, .85, .05, .62, 1.0, .1, 0, 2.1, 0, .62, 1.0, .1, .5, 1.75, -.06], 3))
    ds.push([new T.CylinderGeometry(.012, .012, 1.7, 3, 1, true).translate(0, 1.25, 0).rotateZ(-.16).translate(.12, 0, 0).rotateY(a), '#d8c9a0'], [g.rotateZ(-.16).translate(.14, 0, 0).rotateY(a), i % 2 ? '#e0251c' : '#c91a16'])
  }
  return gopMau(ds)
})()
nhanBan(gGio, [[326.5, -5.6], [347.5, -5.5], [370, -5.6], [387, -5.6]].map(([s, d]) => o(A + s, d, .04, r() * 6)))

// ---------- pa nô chào xuân tự vẽ ----------
const hoa5 = (c, x, y, k, m, nhi = '#fff2b0') => { c.fillStyle = m; for (let j = 0; j < 5; j++) { c.beginPath(); c.arc(x + k * Math.cos(j * 1.257 - 1.57), y + k * Math.sin(j * 1.257 - 1.57), k * .72, 0, 7); c.fill() } c.fillStyle = nhi; c.beginPath(); c.arc(x, y, k * .42, 0, 7); c.fill() }
const pano = (w, h, nen, nen2, d1, d2, kieu) => oAnh(w, h, (c, a, b) => {
  const g = c.createLinearGradient(0, 0, 0, b)
  g.addColorStop(0, nen)
  g.addColorStop(1, nen2)
  c.fillStyle = g
  c.fillRect(0, 0, a, b)
  if (kieu === 'dao') for (let i = 0; i < 22; i++) { const t = r(), s = i % 2; hoa5(c, s ? a - t * t * a * .16 : t * t * a * .16, r() * b, b * rg(.025, .05), i % 3 ? '#ffa6c4' : '#ffd23f') }
  if (kieu === 'sen') for (const [x, k] of [[.3, 1], [.7, .8], [.5, 1.2]]) for (let j = -3; j < 4; j++) { c.fillStyle = j % 2 ? '#ffb3cd' : '#ff8fb5'; c.save(); c.translate(a * x, b * .94); c.rotate(j * .32); c.beginPath(); c.ellipse(0, -b * .13 * k, b * .045 * k, b * .13 * k, 0, 0, 7); c.fill(); c.restore() }
  if (kieu === 'cauvong') { ['#e8433a', '#f59a2a', '#ffe04a', '#58c060', '#3a9ae0'].forEach((m, i) => { c.strokeStyle = m; c.lineWidth = b * .05; c.beginPath(); c.arc(a / 2, b * 1.02, a * .4 - i * b * .05, PI, 0); c.stroke() }); for (let i = 0; i < 9; i++) { const x = a * (.12 + i * .095); c.fillStyle = ['#e8433a', '#f2c61f', '#3a7ad0', '#58a050'][i % 4]; c.fillRect(x - b * .035, b * .78, b * .07, b * .22); c.fillStyle = '#e0ac84'; c.beginPath(); c.arc(x, b * .74, b * .035, 0, 7); c.fill() } }
  if (kieu === 'canh') { c.fillStyle = '#ffd34a'; for (let i = 0; i < 12; i++) { const x = a * (i + .5) / 12; c.fillRect(x, b * (.82 - .1 * (i % 3)), a / 16, b) } for (let i = 0; i < 8; i++) { c.strokeStyle = i % 2 ? '#fff0a0' : '#ffb0a0'; c.lineWidth = b * .008; const x = a * (.15 + .1 * i), y = b * (.12 + .06 * (i % 3)); for (let j = 0; j < 9; j++) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + b * .06 * Math.cos(j * .7), y + b * .06 * Math.sin(j * .7)); c.stroke() } } }
  dongChu(c, d1, a / 2, b * (d2 ? .32 : .4), a * .8, b * .2, '#ffe14d')
  d2 && dongChu(c, d2, a / 2, b * .54, a * .8, b * .19, '#ffffff')
})
const PN = { dao: pano(3, 2.9, '#e2261f', '#f2761f', 'MỪNG XUÂN', 'ĐINH MÙI', 'canh'), xuan: pano(3, 2, '#d81f22', '#a8121a', 'CHÚC MỪNG', 'NĂM MỚI', 'dao'), sen: pano(3.4, 2.2, '#d9201e', '#b8141a', 'XUÂN QUÊ HƯƠNG', '', 'sen'), cv: pano(3, 1.9, '#bfe2f4', '#eaf4e0', '', '', 'cauvong'), xanh: pano(2.6, 1.2, '#1d5fae', '#174a8c', 'LÀNG XÓM', 'SẠCH ĐẸP', '') }
// ry: PI/2 quay mặt sang +x (nhìn từ lề trái), -PI/2 quay sang -x
const treo = (s, d, y, loai, w, h, ry) => L(A + s, () => { danO(PN[loai], w, h, d, y, 0, ry); const q = d - Math.sign(Math.sin(ry)) * .05; for (const z of [-w * .42, w * .42]) limb('kim', V(q, 0, z), V(q, y + h / 2, z), .03, .03, '#8a9095', 4) })
treo(343, -6.7, 1.95, 'dao', 3, 2.9, PI / 2)
treo(338.6, -6.85, 1.1, 'xanh', 1.5, .8, PI / 2)
treo(382, -6.7, 1.9, 'xuan', 3, 2, PI / 2)
// bảng hình thoi đỏ treo trên rào phía sân bóng
const THOI = ['MỪNG ĐẢNG|MỪNG XUÂN', 'ĐI CHẬM|CÓ TRẺ EM', 'GIỮ LÀNG|SẠCH ĐẸP', 'AN TOÀN|GIAO THÔNG'].map(t => oAnh(1.3, 1.3, (c, a, b) => {
  c.fillStyle = '#c91a16'
  c.fillRect(0, 0, a, b)
  c.strokeStyle = '#ffffff'
  c.lineWidth = a * .05
  c.strokeRect(a * .05, a * .05, a * .9, b * .9)
  c.translate(a / 2, b / 2)
  c.rotate(PI / 4)
  t.split('|').forEach((x, i) => dongChu(c, x, 0, (i - .5) * a * .24, a * .92, a * .19, '#ffe14d'))
}))
const thoi = (s, d, i) => L(A + s, () => {
  const g = new T.PlaneGeometry(1.15, 1.15), u = g.attributes.uv, q = THOI[i % 4]
  for (let j = 0; j < 4; j++) u.setXY(j, q[0] + (q[2] - q[0]) * u.getX(j), q[1] + (q[3] - q[1]) * u.getY(j))
  add('biencho', g.rotateZ(PI / 4).rotateY(-PI / 2).translate(d, 2.05, 0), '#ffffff', 1)
})

// ---------- nhà công sở ----------
// mái dốc bốn phía thường (không cong), noc: bề dài bờ nóc
const maiHong = (x, z, w, d, y, h, noc, c) => {
  const a = w / 2, b = d / 2, n = noc / 2, doc = w > d
  const P = doc ? [[-n, 0], [n, 0]] : [[0, -n], [0, n]], G = [[-a, -b], [a, -b], [a, b], [-a, b]]
  const mat = (i, j, ...tren) => { const p = [], [p0, p1] = [G[i], G[j]], t = tren.map(k => P[k]); const A0 = [p0[0], 0, p0[1]], B0 = [p1[0], 0, p1[1]]; if (t.length === 1) p.push(...A0, ...B0, t[0][0], h, t[0][1]); else p.push(...A0, ...B0, t[1][0], h, t[1][1], ...A0, t[1][0], h, t[1][1], t[0][0], h, t[0][1]); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); add('ngoi', g.translate(x, y, z), c) }
  if (doc) { mat(0, 1, 0, 1); mat(1, 2, 1); mat(2, 3, 1, 0); mat(3, 0, 0) } else { mat(0, 1, 0); mat(1, 2, 0, 1); mat(2, 3, 1); mat(3, 0, 1, 0) }
  box('tuong', w, .16, d, x, y - .06, z, '#d8cda8')
}
// cửa sổ chớp nâu trên tường: huong 'x+','x-','z+','z-'
const cuaSo = (huong, x, y, z, w, h, c, vien = '#e9dfc0') => {
  const doc = huong[0] === 'x', s = huong[1] === '+' ? 1 : -1, g = new T.PlaneGeometry(w, h), ry = doc ? s * PI / 2 : s > 0 ? 0 : PI
  add('chop', g.rotateY(ry).translate(x + (doc ? s * .04 : 0), y, z + (doc ? 0 : s * .04)), c, 1)
  doc ? box('tuong', .22, .1, w + .3, x + s * .1, y + h / 2 + .1, z, vien) : box('tuong', w + .3, .1, .22, x, y + h / 2 + .1, z + s * .1, vien)
  doc ? box('tuong', .14, .07, w + .2, x + s * .06, y - h / 2 - .04, z, vien) : box('tuong', w + .2, .07, .14, x, y - h / 2 - .04, z + s * .06, vien)
}
const mayLanh = (x, y, z, ngang) => { box('kim', ngang ? .8 : .32, .56, ngang ? .32 : .8, x, y, z, '#e4e5e0'); box('tron', ngang ? .5 : .04, .4, ngang ? .04 : .5, x + (ngang ? 0 : .17), y, z + (ngang ? .17 : 0), '#8b8f8e') }

// dãy hai tầng phía tây: đầu hồi quay ra đường, thân chạy sâu vào trong
L(A + 330, () => {
  const x0 = -15, dai = 48, x = x0 - dai / 2, w = 12, H = 7.4
  box('tuong', dai, H, w, x, H / 2, 0, KEM)
  box('cu', dai + .1, .5, w + .1, x, .25, 0, '#a69a80')
  box('tuong', dai + .9, .5, w + .9, x, H + .2, 0, '#e3d6ae')
  box('tuong', dai + .3, .14, w + .3, x, 3.75, 0, '#dccd9f')
  maiHong(x, 0, dai - 1, w - 1, H + .5, 1.9, dai - 12, '#b5533d')
  for (const y of [1.75, 5.35]) {
    for (const z of [-3.7, 0, 3.7]) cuaSo('x+', x0, y, z, 1.5, 1.9, '#6b4a38')
    for (let i = 0; i < 11; i++) for (const s of [-1, 1]) cuaSo(s > 0 ? 'z+' : 'z-', x0 - 3 - i * 4.2, y, s * 6, 1.5, 1.9, '#6b4a38')
  }
  for (const z of [-1.7, 2]) mayLanh(x0 + .25, 4.1, z)
  for (let i = 0; i < 4; i++) mayLanh(x0 - 5 - i * 8.4, 4.1, -6.2, 1)
})
// nhà chính: hội trường, sảnh giữa cao hơn, băng đỏ, cờ trên nóc
L(A + 366, () => {
  const x = -58, H = 7
  box('tuong', 12, H, 44, x - 6, H / 2, 0, '#eadba8')
  box('tuong', 12.8, .4, 44.8, x - 6, H + .1, 0, '#d9c793')
  maiHong(x - 6, 0, 12.4, 44.2, H + .3, 2.6, 33, '#b5533d')
  for (const y of [1.8, 5.2]) for (let i = 0; i < 12; i++) { const z = -20.2 + i * 3.67; if (Math.abs(z) > 5.4) cuaSo('x+', x, y, z, 1.7, 1.8, '#6b4a38') }
  for (let i = 0; i <= 12; i++) { const z = -22 + i * 3.67; if (Math.abs(z) > 5) box('tuong', .3, H, .36, x + .12, H / 2, z, '#f3e8c4') }
  box('tuong', 4, 8.6, 11, x + .6, 4.3, 0, '#efe3ba')
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute([x + 2.7, 8.6, 5.9, x + 2.7, 8.6, -5.9, x + 2.7, 11, 0], 3))
  add('tuong', g, '#efe3ba')
  for (const s of [-1, 1]) add('ngoi', new T.PlaneGeometry(6.5, 5.6).rotateX(-PI / 2).rotateX(s * .39).translate(x - .1, 9.85, s * 2.95), '#b5533d')
  add('tron', new T.CylinderGeometry(.62, .62, .1, 20).rotateZ(PI / 2).translate(x + 2.75, 9.35, 0), '#c4161c')
  { const p = []; for (let i = 0; i < 10; i++) { const f = j => { const a = PI / 2 + j * PI / 5, q = j % 2 ? .2 : .5; return [x + 2.82, 9.35 + q * Math.sin(a), q * Math.cos(a)] }; p.push(x + 2.86, 9.35, 0, ...f(i), ...f(i + 1)) } const s = new T.BufferGeometry(); s.setAttribute('position', new T.Float32BufferAttribute(p, 3)); add('tron', s, '#ffd92e') }
  bienCho(x + 2.65, 7.55, 0, 10, 1.1, PI / 2, { nen: '#c4161c', chu: 'UBND PHƯỜNG TRƯỜNG THI', mau: '#ffe14d', vien: '#ffe14d' })
  box('tuong', 3, .3, 9, x + 4.2, 3.7, 0, '#f4ecd0')
  for (const z of [-4, -1.5, 1.5, 4]) box('tuong', .42, 3.6, .42, x + 5.3, 1.8, z, '#f7f1dc')
  for (let i = 0; i < 3; i++) box('da', .5, .16 * (3 - i), 9, x + 6 + i * .45, .08 * (3 - i), 0, '#b9b3a4')
  tam('kinh', 6, 2.8, x + 2.64, 1.8, 0, 1, '#c9d6da')
  tam('kinh', 7.6, 2, x + 2.64, 5.4, 0, 1, '#c9d6da')
  for (const z of [-4.6, -2.3, 0, 2.3, 4.6]) { limb('kim', V(x + 2.6, 8.5, z), V(x + 2.6, 11.4 + (z ? 0 : 1.6), z), .03, .02, '#d5d8d6', 4); ins('co', TM(V(x + 2.6, 11.1 + (z ? 0 : 1.6), z + .45), PI / 2, .85).premultiply(L.cur)) }
})
// sân gạch, bồn hoa bầu dục, cột cờ
L(A + 371, () => {
  box('via', 48, .1, 56, -33, .0, 0, '#d8d0bf')
  const g = new T.CircleGeometry(1, 30).rotateX(-PI / 2).scale(4.6, 1, 6.4).translate(-40, .34, 0)
  add('co', g, '#bccf98')
  add('da', new T.CylinderGeometry(1, 1.04, .34, 30, 1, true).scale(4.7, 1, 6.5).translate(-40, .17, 0), '#b05a48')
  for (let i = 0; i < (NHE ? 70 : 130); i++) { const a = i * 2.4, q = Math.sqrt((i + .5) / 130) * .92; ball('tron', V(-40 + 4.4 * q * Math.cos(a), .45, 6.1 * q * Math.sin(a)), .2, q > .75 ? '#e8b51e' : q > .4 ? '#d3303a' : '#f3e6d0', [1, .7, 1], 5) }
  limb('kim', V(-40, .3, 0), V(-40, 11, 0), .08, .05, '#cfd4d6', 7)
  ins('co', TM(V(-40, 10, -1.2), PI / 2, 2.2).premultiply(L.cur))
})
// chòi bảo vệ mái bằng, cổng chính
L(A + 352.6, () => {
  box('tuong', 3.2, 2.7, 3.4, -9.4, 1.35, 0, '#e6dcc0')
  box('tuong', 4.4, .3, 4.6, -9.2, 2.85, 0, '#8c3a30')
  tam('kinh', 1.6, 1.2, -7.76, 1.6, 0, 1, '#b9c8cc')
  bienCho(-6.96, 2.88, 0, 4.3, .5, PI / 2, { nen: '#c4161c', chu: 'CHÚC MỪNG NĂM MỚI', mau: '#ffe14d' })
})
for (const s of [355.4, 366]) L(A + s, () => { box('cu', .7, 2.7, .7, -7.4, 1.35, 0, '#a5594b'); box('da', .9, .16, .9, -7.4, 2.76, 0, '#d6cdbb'); ball('da', V(-7.4, 3.05, 0), .26, '#d6cdbb', [1, 1, 1], 9) })
for (const s of [356.8, 364.6]) L(A + s, () => D.dao(-5.7, 0, 1.25))
treo(367.8, -6.75, 1.7, 'xuan', 2.4, 1.6, PI / 2)

// ngân hàng: hai tầng, trụ cam, mái ngói đỏ, sân gạch đỏ
L(A + 407.5, () => {
  const x = -29, H = 7.6, C = '#d9953a'
  box('tuong', 11, H, 22, x - 5.5, H / 2, 0, '#f3e8c6')
  box('da', 11.2, .9, 22.2, x - 5.5, .45, 0, '#b9a58c')
  for (const z of [-11, -7.4, -4, 4, 7.4, 11]) box('tuong', .5, H, .6, x + .1, H / 2, z, C)
  for (const s of [-1, 1]) for (const q of [-1.8, -5.5, -9.2]) box('tuong', .5, H, .3, x + q, H / 2, s * 11.05, C)
  box('tuong', 12, .55, 23, x - 5.5, H + .2, 0, '#f0dfae')
  box('tuong', 11.6, .5, 22.6, x - 5.5, H + .7, 0, C)
  maiHong(x - 5.5, 0, 11, 22, H + .95, 2.3, 12, '#a8432f')
  for (const y of [2, 5.7]) for (const z of [-9.2, -5.7, 5.7, 9.2]) { tam('kinh', 1.6, 2, x + .06, y, z, 1, '#aebcc2'); box('tuong', .14, .12, 1.9, x + .1, y + 1.1, z, '#fff6dc') }
  box('tuong', 2.6, .5, 8, x + 1.3, 4, 0, '#f0dfae')
  for (const z of [-3.6, -1.7, 1.7, 3.6]) limb('tuong', V(x + 2.3, .3, z), V(x + 2.3, 3.8, z), .26, .22, '#e8c98c', 9)
  for (let z = -3.7; z <= 3.7; z += .42) box('tuong', .1, .7, .12, x + 2.4, 4.6, z, '#fff6dc')
  box('tuong', .18, .12, 8, x + 2.4, 5, 0, '#fff6dc')
  tam('kinh', 5, 2.9, x + .06, 1.9, 0, 1, '#9fb0b8')
  tam('kinh', 5, 1.8, x + .06, 6, 0, 1, '#9fb0b8')
  bienCho(x + 2.62, 4.02, 0, 7.8, .62, PI / 2, { nen: '#a3182a', chu: 'NGÂN HÀNG', mau: '#ffffff' })
  bienCho(x + .7, H + 1.75, 0, 8, 1.2, PI / 2, { nen: '#a3182a', chu: 'NGÂN HÀNG CHỢ GẠO', mau: '#ffe9b0', vien: '#ffffff' })
  for (const z of [-3, -1, 1, 3]) { limb('kim', V(x + 2.4, 5, z), V(x + 2.9, 6.3, z), .02, .015, '#d5d8d6', 3); ins('co', TM(V(x + 2.9, 6.1, z + .3), PI / 2, .55).premultiply(L.cur)) }
  box('gach', 21, .1, 23, -18.4, .02, 0, '#a5604e')
  box('co', 12, .14, 6, -14, .04, 7.4, '#bccf98')
})
// tường thấp gạch đỏ song sắt đen, cổng trụ đỏ, chòi mái chóp
rao(A + 403.4, A + 411.4, -7.2, DEN_SAT, 'den', .85, '#b0573f')
rao(A + 418.6, A + 423, -7.2, DEN_SAT, 'den', .85, '#b0573f')
for (const s of [411.8, 416.6]) L(A + s, () => { box('tuong', .75, 2.7, .75, -7.2, 1.35, 0, '#a03028'); box('tuong', .95, .16, .95, -7.2, 2.75, 0, '#c4584a') })
RAO.push(Object.assign(o(A + 412.7, -8.1, .05, PI / 2 - .2), { mau: new T.Color(DEN_SAT) }), Object.assign(o(A + 415.8, -8.1, .05, PI / 2 + .2), { mau: new T.Color(DEN_SAT) }))
L(A + 420, () => {
  box('tuong', 3.4, 2.7, 4, -11, 1.35, 0, '#eadba8')
  maiHong(-11, 0, 4.8, 5.4, 2.75, 1.7, .1, '#c0503c')
  bienCho(-9.26, 2.2, 0, 2.6, .5, PI / 2, { nen: '#c4161c', chu: 'RÚT TIỀN', mau: '#ffffff' })
  tam('kinh', 1.2, 1.5, -9.27, 1.15, -.6, 1, '#b9c8cc')
})
// rào sắt màu rêu trước ủy ban, trụ gạch chỗ giáp ngân hàng
rao(A + 318, A + 350.6, -7.2, OLIU, 'sat')
rao(A + 367, A + 402.6, -7.2, OLIU, 'sat')
L(A + 403, () => { box('cu', .6, 2.2, .6, -7.2, 1.1, 0, '#b5786a'); for (let y = .2; y < 2.1; y += .24) box('da', .62, .02, .62, -7.2, y, 0, '#d9cfc0') })
// vỉa hè đất cỏ sát rào
for (let s = 320; s < 424; s += 8) if (s < 350 || s > 366) L(A + s, () => box('dat', 2.7, .08, 8, -5.6, .0, 0, '#efe9d2'))

// ---------- phía sân bóng: bồn cây tròn, đường nhánh, rào trụ gạch ----------
const BUI = []
// bồn cỏ viền trắng có bụi dâm bụt từ s0 tới s1
const bon = (s0, s1, k) => {
  const n = Math.max(1, Math.round((s1 - s0 - 1.4) / 3.3))
  for (let i = 0; i <= n; i++) BUI.push(o(A + s0 + .9 + (s1 - s0 - 1.8) * i / n, 6.7, .02, r() * 6, [k * rg(.92, 1.06), k * rg(.88, 1), k * rg(.92, 1.06)]))
  for (let s = s0; s < s1; s += 6) { const l = Math.min(6, s1 - s); L(A + s + l / 2, () => { box('co', 3, .1, l, 6.6, .02, 0, '#c2d49c'); for (const d of [5.05, 8.2]) box('da', .24, .24, l, d, .11, 0, '#eceae2') }) }
  for (const s of [s0, s1]) L(A + s, () => box('da', 3.3, .24, .24, 6.62, .11, 0, '#eceae2'))
}
bon(338.4, 350.6, .82)
bon(367, 394.6, .84)
bon(398.4, 415, .95)
nhanBan(gBuiTron, BUI)
// đường nhánh rải nhựa giữa bồn cây và rào
for (let s = 333; s < 418; s += 6) L(A + s + 3, () => box('nhua', 5.4, .05, 6.05, 10.95, .0, 0, '#dcdcd8'))
for (const [a, b] of [[332.6, 338.2], [350.8, 366.8], [394.8, 398.2]]) L(A + (a + b) / 2, () => box('nhua', 4.8, .055, b - a, 6.1, .0, 0, '#dcdcd8'))
rao(A + 334, A + 350.4, 13.9, DEN_SAT, 'gach')
rao(A + 377.6, A + 416, 13.9, DEN_SAT, 'gach')
for (const [s, i] of [[336, 0], [341.6, 1], [347, 2], [379.6, 3], [391.4, 0], [405.6, 2], [410, 1], [414.4, 3]]) thoi(s, 13.7, i)
treo(344.3, 13.6, 2.2, 'xuan', 3, 2, -PI / 2)
treo(386, 13.6, 2.15, 'sen', 3.4, 2.2, -PI / 2)
treo(399.6, 13.6, 2.4, 'cv', 3, 1.9, -PI / 2)
treo(399.6, 13.55, .95, 'xanh', 2.8, 1, -PI / 2)
// nhà cấp bốn tường xi măng, mái tôn xanh, kho đồ của sân
L(A + 384, () => {
  box('cu', 8.6, 2.8, 9.6, 19.2, 1.4, 0, '#b3aea2')
  for (const s of [-1, 1]) add('ton', new T.PlaneGeometry(5.1, 10.6).rotateX(-PI / 2).rotateZ(-s * .2).translate(19.2 + s * 2.45, 3.3, 0), '#6d86b8')
  for (const s of [-1, 1]) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([14.9, 2.8, s * 4.8, 23.5, 2.8, s * 4.8, 19.2, 3.72, s * 4.8], 3)); add('cu', g, '#b3aea2') }
  cuaSo('x-', 14.9, 1.6, -2.4, 1.2, 1.1, '#7d6a50', '#a59f92')
  tam('chop', 1, 2, 14.86, 1, 1.8, -1, '#5f7f9a')
})
// mái che nhỏ cho người chơi nghỉ cạnh sân
L(A + 376.4, () => { for (const a of [-1.8, 1.8]) for (const b of [-.7, .7]) limb('kim', V(48 + a, 0, b), V(48 + a, 2.3, b), .04, .04, '#9aa5ab', 5); add('ton', new T.PlaneGeometry(4.4, 2).rotateX(-PI / 2).rotateX(-.12).translate(48, 2.42, 0), '#5d7fc0'); box('tuong', 3.4, .08, .4, 48, .46, .3, '#3f6fb0') })
// khán đài bậc xi măng cũ cuối bãi
L(A + 372, () => { for (let i = 0; i < 5; i++) box('cu', 1.5, .4 * (i + 1), 14, 83 + i * 1.5, .2 * (i + 1), 0, '#b8b1a0') })
// xe tải nhỏ thùng phủ bạt đỗ cạnh rào
L(A + 402.8, () => {
  const x = 12, X = '#2b69a8'
  box('kim', 1.7, .25, 5.2, x, .72, 0, '#2c3034')
  box('tuong', 1.75, 1.0, 3.5, x, 1.32, -.75, X)
  box('tuong', 1.78, .35, 3.4, x, 1.2, -.75, '#e8ecef')
  { const g = new T.CylinderGeometry(.95, .95, 3.5, 9, 1, false, 0, PI).rotateZ(PI / 2).rotateY(PI / 2).scale(.94, .75, 1); add('cu', g.translate(x, 1.8, -.75), '#4d5c42') }
  box('tuong', 1.7, 1.0, 1.5, x, 1.25, 1.85, X)
  box('tuong', 1.62, .75, 1.15, x, 2.05, 1.7, X)
  box('kinh', 1.5, .6, .06, x, 2.05, 2.3, '#8fa3ad')
  for (const s of [-1, 1]) { box('kinh', .05, .55, .8, x + s * .82, 2.05, 1.75, '#8fa3ad'); for (const z of [-1.8, 1.75]) add('tron', new T.CylinderGeometry(.42, .42, .28, 12).rotateZ(PI / 2).translate(x + s * .75, .42, z), '#1c1d1f'); box('den', .3, .2, .05, x + s * .55, 1.2, 2.62, '#fff2c8') }
  const p = pt(A + 402.8, 12)
  CHAN.push({ x: p.x, z: p.z, r: 1.9 })
})
nhanBan(gRao, RAO, { mau: 1, mat: new T.MeshStandardMaterial({ vertexColors: true, roughness: .55, metalness: .2, side: NHE ? 0 : 2 }), bong: false })

// ---------- mương nước cắt ngang dưới đường, lan can sơn đỏ trắng ----------
const kenh = (d0, d1) => [[1425.6, d0], [1429.6, d0], [1429.6, (d0 + d1) / 2], [1429.6, d1], [1425.6, d1], [1425.6, (d0 + d1) / 2]].map(([s, d]) => { const p = pt(s, d); return [p.x, p.z] })
for (const [a, b] of [[-7.5, -62], [7.5, 62]]) {
  const P = kenh(a, b)
  khoetAo([P])
  nuocAo(P, -.8, 0x3a3f30)
  NUOC.push({ hinh: P })
  D.setKho(23)
  for (let i = 0; i < P.length; i++) { const [x0, z0] = P[i], [x1, z1] = P[(i + 1) % P.length], g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([x0, -1.1, z0, x1, -1.1, z1, x1, .02, z1, x0, -1.1, z0, x1, .02, z1, x0, .02, z0], 3)); add('cu', g, '#8a8272') }
  L(1427.6, () => { const x = Math.sign(a) * 6.9; for (let i = 0; i < 6; i++) box('tuong', .22, .7, 1.0, x, .4, -2.5 + i, i % 2 ? '#f1efe8' : '#c9342c') })
}

// ---------- cây ----------
const cay = (k, s, d, z) => { ins('cay_' + k, TM(pt(A + s, d), r() * 7, [z, z * rg(.92, 1.1), z])); const p = pt(A + s, d); CHAN.push({ x: p.x, z: p.z, r: .28 }) }
for (const s of [333.6, 338, 342.4, 346.6, 369.4, 373.6, 378, 382.6, 387, 391.4, 396, 400]) { ins('cau', TM(pt(A + s, -8.7 - r() * .5), r() * 6, [1.8, rg(1.25, 1.42), 1.8])); const p = pt(A + s, -8.7); CHAN.push({ x: p.x, z: p.z, r: .3 }) }
for (const [k, s, d, z] of [['xoai', 321, -11.5, 1.25], ['lon', 337, -13, .8], ['lon', 340, -26, .9], ['xoai', 343, -38, .95], ['xoai', 379, -17, .8], ['lon', 386, -30, .9], ['lon', 391, -46, .9], ['xoai', 396.5, -18, .85], ['bang', 398, -34, .8], ['phuong', 412, 17.5, .95], ['lon', 406, 18, .85], ['xoai', 400, 17, .8], ['bang', 392.4, 18, .8], ['phuong', 346, 17, .75], ['lon', 418, 24, 1], ['xoai', 420, 36, 1], ['lon', 419, 50, 1], ['phuong', 420, 64, .95]]) cay(k, s, d, z)
// chuối, tùng cắt tròn trong vườn ngân hàng
for (const [s, d] of [[401.5, -13], [404.5, -14.5], [410, -22]]) L(A + s, () => { limb('tron', V(d, 0, 0), V(d, 1.2, 0), .1, .08, '#6b5a44', 6); for (const [y, q] of [[1.2, .85], [2, .62], [2.6, .4]]) ball('tron', V(d, y, 0), q, '#335c30', [1, .55, 1], 9) })
void NHE; void ch; void DO
