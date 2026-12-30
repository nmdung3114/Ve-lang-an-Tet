// Ảnh vân cho rồng múa: mọi hoạ tiết vẽ bằng canvas, mỗi con hai ảnh (thân và đầu)
import { tex, PI } from './main.js'
const TAU = PI * 2
// vùng trong ảnh thân 1024x1024: x0,y0,x1,y1
export const OT = {
  vay: [6, 6, 250, 314], bung: [262, 6, 506, 250], vay2: [6, 326, 250, 634],
  lua: [518, 6, 762, 506], diem: [6, 646, 1018, 1018], soi: [774, 6, 1018, 506], trang: [300, 300, 340, 340], bang: [262, 390, 506, 630]
}
// vùng trong ảnh đầu 1024x1024
export const OD = {
  mat: [6, 6, 250, 250], soi: [262, 6, 506, 506], lua: [518, 6, 762, 506], trang: [100, 300, 140, 340], luoi: [774, 6, 1018, 250],
  mieng: [774, 262, 1018, 506], mat_na: [6, 518, 1018, 1018]
}
// vẽ trong một ô, gốc dời về góc ô; tràn 5 điểm ảnh để không lem khi thu nhỏ
const o = (c, v, f) => { const [a, b, e, d] = v; c.save(); c.beginPath(); c.rect(a - 5, b - 5, e - a + 10, d - b + 10); c.clip(); c.translate(a, b); f(e - a, d - b); c.restore() }
let hat = 11
const R = () => (hat = hat * 16807 % 2147483647) / 2147483647, rr = (a, b) => a + (b - a) * R()
const xoay = (c, x, y, r0, r1, vong, chieu = 1, goc = 0) => { c.beginPath(); for (let i = 0; i <= 40; i++) { const t = i / 40, a = goc + t * vong * TAU * chieu, r = r0 + (r1 - r0) * t; c.lineTo(x + r * Math.cos(a), y + r * Math.sin(a)) } c.stroke() }
// sợi lông: kênh đỏ là độ sáng, kênh lục là độ đặc (giống cách làm ở con lân)
const veSoi = (la) => (w, h, c) => {
  c.fillStyle = 'rgb(185,0,0)'; c.fillRect(-6, -6, w + 12, h + 12)
  if (la) { // lá dừa: phiến dài nhọn, gân giữa
    for (let i = 0; i < 4; i++) {
      const x = (i + .5) / 4 * w, b = w * .105, l = h * rr(.9, .98), v = 175 + 60 * (i % 2)
      for (const s of [-1, 1]) { c.fillStyle = `rgb(${v - (s > 0 ? 35 : 0)},255,0)`; c.beginPath(); c.moveTo(x, -6); c.lineTo(x + s * b * .8, -6); c.quadraticCurveTo(x + s * b * 1.25, l * .5, x + s * 2, l); c.lineTo(x, l); c.fill() }
      c.fillStyle = 'rgb(255,255,0)'; c.fillRect(x - 2, -6, 4, l * .95)
    }
    return
  }
  for (let i = 0; i < 40; i++) {
    const x = ((i * 17) % 40 + .5) / 40 * w, l = h * rr(.58, .98), d = rr(-.09, .09) * w, b = rr(6.5, 10), v = rr(140, 255) | 0
    c.fillStyle = `rgb(${v},255,0)`; c.beginPath(); c.moveTo(x - b, -6); c.quadraticCurveTo(x - b * .7 + d * .3, l * .6, x + d, l); c.quadraticCurveTo(x + b * .7 + d * .3, l * .6, x + b, -6); c.fill()
  }
}
// vây hình ngọn lửa: gốc ở cạnh trên của ô, ngọn ở cạnh dưới; ba lưỡi lửa, gân vàng, viền kim tuyến
const veLua = (k) => (w, h, c) => {
  c.clearRect(-6, -6, w + 12, h + 12)
  const hinh = m => { c.beginPath(); c.moveTo(w * (.04 + m), -8); c.bezierCurveTo(-w * .06 + m * w, h * .2, w * (.1 + m), h * .36, w * (.02 + m), h * (.6 - m)); c.bezierCurveTo(w * (.22 + m * .4), h * .56, w * .3, h * .46, w * .33, h * .42); c.bezierCurveTo(w * .3, h * .62, w * .5, h * .8, w * .4, h * (.985 - m)); c.bezierCurveTo(w * .74 - m * w, h * .84, w * .78 - m * w, h * .62, w * .7, h * .48); c.bezierCurveTo(w * .8, h * .52, w * .86, h * .62, w * (.96 - m), h * (.72 - m)); c.bezierCurveTo(w * (1.02 - m), h * .46, w * (.9 - m), h * .22, w * (.96 - m), -8); c.closePath() }
  hinh(0); c.fillStyle = k.kim; c.fill()
  const g = c.createLinearGradient(0, 0, 0, h * .98); g.addColorStop(0, k.a); g.addColorStop(.45, k.b); g.addColorStop(1, k.c); hinh(.035); c.fillStyle = g; c.fill()
  c.save(); hinh(.035); c.clip(); c.lineCap = 'round'
  // gân xoè từ gốc
  for (const [x, y, d] of [[.1, .5, 5], [.24, .5, 4], [.4, .92, 7], [.52, .8, 5], [.62, .7, 4], [.88, .62, 5], [.76, .5, 4]]) { c.strokeStyle = k.net; c.lineWidth = d + 5; c.beginPath(); c.moveTo(w * (.3 + x * .4), -4); c.quadraticCurveTo(w * (.35 * .5 + x * .6), h * y * .5, w * x, h * y); c.stroke(); c.strokeStyle = k.sang; c.lineWidth = d; c.stroke() }
  // chấm kim sa
  for (let i = 0; i < 46; i++) { c.fillStyle = i % 3 ? k.sang : '#fff'; c.beginPath(); c.arc(rr(.1, .9) * w, rr(.04, .7) * h, rr(1.6, 3.6), 0, TAU); c.fill() }
  c.restore()
}
// một chiếc vảy may bằng vải óng: viền kim tuyến, giữa sẫm dần về gốc
const veVay = (k, giua) => (w, h, c) => {
  c.clearRect(-6, -6, w + 12, h + 12)
  const hinh = (m, d = 0) => { c.beginPath(); c.moveTo(-8 + m, -8); c.lineTo(-8 + m, h * .5 - d); c.bezierCurveTo(m, h * .82 - m, w * .3, h * .97 - m, w * .5, h * .985 - m); c.bezierCurveTo(w * .7, h * .97 - m, w - m, h * .82 - m, w + 8 - m, h * .5 - d); c.lineTo(w + 8 - m, -8); c.closePath() }
  hinh(0); c.fillStyle = k.net; c.fill(); hinh(7); c.fillStyle = k.kim; c.fill(); hinh(26); c.fillStyle = k.net; c.fill()
  const g = c.createLinearGradient(0, h * .1, 0, h * .9); g.addColorStop(0, k.toi); g.addColorStop(.45, k.nen); g.addColorStop(1, k.sang); hinh(31); c.fillStyle = g; c.fill()
  c.save(); hinh(31); c.clip()
  // vệt bóng lệch một bên, gân giữa, nan quạt
  c.strokeStyle = k.net; c.globalAlpha = .35; c.lineWidth = 4; for (let i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(w * .5 + i * 6, h * .2); c.quadraticCurveTo(w * .5 + i * 16, h * .6, w * .5 + i * 31, h); c.stroke() } c.globalAlpha = 1
  c.fillStyle = 'rgba(255,255,255,.34)'; c.beginPath(); c.ellipse(w * .32, h * .6, w * .075, h * .17, .22, 0, TAU); c.fill()
  if (giua) { c.fillStyle = k.net; c.beginPath(); c.arc(w * .5, h * .67, w * .135, 0, TAU); c.fill(); c.fillStyle = k.nhan; c.beginPath(); c.arc(w * .5, h * .67, w * .105, 0, TAU); c.fill(); c.fillStyle = 'rgba(255,255,255,.75)'; c.beginPath(); c.arc(w * .46, h * .645, w * .035, 0, TAU); c.fill() }
  c.restore()
  // hạt cườm dọc viền
  for (let i = 0; i < 17; i++) { const t = i / 16, a = PI * (1 - t), x = w * .5 + (w * .5 - 13) * Math.cos(a), y = h * .5 + (h * .455) * Math.pow(Math.sin(a), .75); c.fillStyle = i % 2 ? '#fff6cf' : k.net; c.beginPath(); c.arc(x, y, 3.4, 0, TAU); c.fill() }
}
// thân rồng mây: nan mây đan lóng đôi, dây thừng bện ở mép dưới mỗi khúc
const veDan = () => (w, h, c) => {
  c.fillStyle = '#4f3415'; c.fillRect(-6, -6, w + 12, h + 12)
  const M = ['#c08a40', '#d8a758', '#a9742f', '#e4b970', '#b98138'], n = 6, m = 7, a = w / n, b = h * .84 / m
  for (let i = -1; i <= n; i++) for (let j = -1; j <= m; j++) {
    const k = ((i + j) % 2 + 2) % 2, x = i * a, y = j * b, q = M[((i * 7 + j * 3) % 5 + 5) % 5], g = k ? c.createLinearGradient(x, y, x + a, y) : c.createLinearGradient(x, y, x, y + b)
    g.addColorStop(0, '#5f4018'); g.addColorStop(.28, q); g.addColorStop(.55, '#efcf90'); g.addColorStop(.75, q); g.addColorStop(1, '#5f4018'); c.fillStyle = g
    if (k) c.fillRect(x + 3, y - b * .2, a - 6, b * 1.4); else c.fillRect(x - a * .2, y + 3, a * 1.4, b - 6)
  }
  c.fillStyle = '#4b3012'; c.fillRect(-6, h * .84, w + 12, h * .2)
  for (let i = -1; i < 9; i++) { const x = i * w / 8, g = c.createLinearGradient(x, h * .86, x + w / 8, h); g.addColorStop(0, '#f0d9a4'); g.addColorStop(.5, '#cda45e'); g.addColorStop(1, '#7a5422'); c.fillStyle = g; c.beginPath(); c.moveTo(x, h * .86); c.lineTo(x + w / 8 * .85, h * .86); c.lineTo(x + w / 8 * 1.75, h * .995); c.lineTo(x + w / 8 * .9, h * .995); c.fill() }
}
// diềm hai bên: dải lụa thêu mây, viền kim tuyến hình cánh sen, dưới là tua
const veDiem = (k) => (w, h, c) => {
  c.clearRect(-6, -6, w + 12, h + 12)
  const n = 4, a = w / n
  // tua chỉ
  for (let i = 0; i < 76; i++) { const x = (i + .5) / 76 * w, u = (x / a) % 1, y0 = h * (.44 + .2 * Math.sin(PI * u)), y1 = Math.min(h * .99, y0 + h * rr(.33, .37)); c.fillStyle = i % 2 ? k.tua : k.tua2; c.fillRect(x - 5.2, y0 - 30, 10.4, y1 - y0 + 30); c.fillStyle = 'rgba(255,255,255,.28)'; c.fillRect(x - 3, y0, 2.4, y1 - y0); c.fillStyle = 'rgba(60,0,0,.35)'; c.fillRect(x - 5.2, y1 - 4, 10.4, 4) }
  // cánh sen
  for (let i = 0; i < n; i++) {
    const hinh = m => { c.beginPath(); c.moveTo(i * a - 6, -8); c.lineTo(i * a + m * .3, h * .43 - m); c.bezierCurveTo(i * a + a * .16, h * .52 - m, i * a + a * .3, h * .66 - m, i * a + a * .5, h * .7 - m); c.bezierCurveTo(i * a + a * .7, h * .66 - m, i * a + a * .84, h * .52 - m, (i + 1) * a - m * .3, h * .43 - m); c.lineTo((i + 1) * a + 6, -8); c.closePath() }
    hinh(0); c.fillStyle = k.kim; c.fill(); hinh(13); c.fillStyle = k.net; c.fill()
    const g = c.createLinearGradient(0, 0, 0, h * .68); g.addColorStop(0, k.dam); g.addColorStop(.35, k.nen); g.addColorStop(1, k.dam); hinh(18); c.fillStyle = g; c.fill()
    // mây cuộn thêu nổi
    const x = i * a + a * .5; c.lineCap = 'round'
    for (const [m, d] of [[k.net, 11], [k.theu, 6.5]]) { c.strokeStyle = m; c.lineWidth = d; for (const s of [-1, 1]) { xoay(c, x + s * a * .15, h * .33, 4, a * .115, 1.35, s, s > 0 ? PI : 0); c.beginPath(); c.moveTo(x + s * a * .27, h * .3); c.quadraticCurveTo(x + s * a * .4, h * .2, x + s * a * .43, h * .29); c.stroke() } c.beginPath(); c.moveTo(x, h * .46); c.lineTo(x, h * .57); c.stroke() }
    c.fillStyle = k.nhan; c.beginPath(); c.arc(x, h * .23, 11, 0, TAU); c.fill(); c.strokeStyle = k.kim; c.lineWidth = 5; c.stroke()
  }
  // dây kim tuyến và hàng cườm trên cùng
  c.fillStyle = k.kim; c.fillRect(-6, -8, w + 12, 34); c.fillStyle = k.net; c.fillRect(-6, 26, w + 12, 5); for (let i = 0; i < 44; i++) { c.fillStyle = i % 2 ? '#fff8dc' : k.nhan; c.beginPath(); c.arc((i + .5) / 44 * w, 11, 7.5, 0, TAU); c.fill() }
}
// diềm rồng mây: lá dừa và lá mây rủ
const veRemLa = () => (w, h, c) => {
  c.clearRect(-6, -6, w + 12, h + 12); const Q = ['#7f8f3a', '#98a64c', '#6a7a2c', '#b7a957', '#8a9642', '#5c6a26']
  for (let l = 0; l < 2; l++) for (let i = 0; i < 26; i++) {
    const x = (i + l * .5) / 26 * w, y1 = h * (l ? rr(.72, .97) : rr(.55, .8)), b = w / 26 * .62, d = rr(-12, 12)
    for (const e of [0, x < 40 ? w : x > w - 40 ? -w : 0]) { c.fillStyle = Q[(i * 5 + l) % 6]; c.beginPath(); c.moveTo(x + e - b * .5, -8); c.quadraticCurveTo(x + e - b, y1 * .5, x + e + d, y1); c.quadraticCurveTo(x + e + b, y1 * .5, x + e + b * .5, -8); c.fill(); c.strokeStyle = 'rgba(240,232,160,.65)'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(x + e, -8); c.lineTo(x + e + d, y1); c.stroke() }
  }
  c.fillStyle = '#6a4519'; c.fillRect(-6, -8, w + 12, 40); for (let i = 0; i < 40; i++) { c.fillStyle = i % 2 ? '#d8ad62' : '#b98540'; c.beginPath(); c.ellipse((i + .5) / 40 * w, 14, w / 76, 15, .5, 0, TAU); c.fill() }
}
// bụng: khoanh ngang phồng, chỉ đỏ hai mép
const veBung = (k) => (w, h, c) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, k.bung2); g.addColorStop(.2, k.bung); g.addColorStop(.7, k.bung); g.addColorStop(1, k.bung3); c.fillStyle = g; c.fillRect(-6, -6, w + 12, h + 12); c.fillStyle = k.net; c.fillRect(-6, h * .93, w + 12, h * .1); c.fillStyle = k.kim; c.fillRect(-6, h * .82, w + 12, h * .1); c.strokeStyle = 'rgba(120,60,10,.22)'; c.lineWidth = 4; for (let i = 1; i < 8; i++) { c.beginPath(); c.moveTo(i * w / 8, h * .1); c.lineTo(i * w / 8, h * .8); c.stroke() } }
// băng vải nối giữa hai khúc
const veBang = (k) => (w, h, c) => { c.fillStyle = k.dam; c.fillRect(-6, -6, w + 12, h + 12); c.fillStyle = k.kim; for (const y of [0, .84]) c.fillRect(-6, h * y - 6, w + 12, h * .16 + 6); c.fillStyle = k.nen; c.fillRect(-6, h * .22, w + 12, h * .56); for (let i = 0; i < 4; i++) { const x = (i + .5) * w / 4; c.fillStyle = k.kim; c.beginPath(); c.moveTo(x, h * .27); c.lineTo(x + w * .1, h * .5); c.lineTo(x, h * .73); c.lineTo(x - w * .1, h * .5); c.fill(); c.fillStyle = k.nhan; c.beginPath(); c.arc(x, h * .5, w * .035, 0, TAU); c.fill() } }
export const anhThan = k => tex(1024, 1024, c => {
  hat = 11; c.clearRect(0, 0, 1024, 1024)
  o(c, OT.trang, (w, h) => { c.fillStyle = '#fff'; c.fillRect(-30, -30, w + 60, h + 60) })
  const f = (v, g) => o(c, v, (w, h) => g(w, h, c))
  f(OT.vay, k.la ? veDan() : veVay(k.vay)); f(OT.vay2, k.la ? veDan() : veVay(k.vay2, 1)); f(OT.bung, veBung(k.bung)); f(OT.lua, veLua(k.lua)); f(OT.diem, k.la ? veRemLa() : veDiem(k.diem)); f(OT.soi, veSoi(k.la)); f(OT.bang, veBang(k.diem))
})
// ----- ảnh đầu
// mắt: lòng trắng viền đỏ, tròng vàng cam, đồng tử đen, hai đốm sáng
const veMat = (w, h, c) => {
  const v = (r, m) => { c.beginPath(); c.arc(w / 2, w / 2, w * r, 0, TAU); c.fillStyle = m; c.fill() }
  c.fillStyle = '#fffdf6'; c.fillRect(-6, -6, w + 12, w + 12)
  const g = c.createRadialGradient(w / 2, w / 2, w * .3, w / 2, w / 2, w * .55); g.addColorStop(0, '#ffffff'); g.addColorStop(.7, '#fff3e2'); g.addColorStop(1, '#f08a6a'); c.fillStyle = g; c.fillRect(-6, -6, w + 12, w + 12)
  c.strokeStyle = 'rgba(214,40,24,.55)'; c.lineWidth = 2.4; for (let i = 0; i < 16; i++) { const a = i / 16 * TAU + .1, b = a + rr(-.12, .12); c.beginPath(); c.moveTo(w / 2 + w * .5 * Math.cos(a), w / 2 + w * .5 * Math.sin(a)); c.lineTo(w / 2 + w * .39 * Math.cos(b), w / 2 + w * .39 * Math.sin(b)); c.stroke() }
  v(.335, '#1a0d08'); v(.31, '#f6a21a')
  for (let i = 0; i < 44; i++) { const a = i / 44 * TAU; c.strokeStyle = i % 2 ? '#ffd75a' : '#c8500c'; c.lineWidth = 5; c.beginPath(); c.moveTo(w / 2 + w * .19 * Math.cos(a), w / 2 + w * .19 * Math.sin(a)); c.lineTo(w / 2 + w * .295 * Math.cos(a), w / 2 + w * .295 * Math.sin(a)); c.stroke() }
  v(.2, '#0c0605'); c.beginPath(); c.arc(w * .41, w * .37, w * .068, 0, TAU); c.fillStyle = '#fff'; c.fill(); c.beginPath(); c.arc(w * .6, w * .6, w * .03, 0, TAU); c.fill()
}
const veLuoi = (w, h, c) => { const g = c.createLinearGradient(0, 0, w, 0); g.addColorStop(0, '#b01522'); g.addColorStop(.5, '#ff5a5e'); g.addColorStop(1, '#b01522'); c.fillStyle = g; c.fillRect(-6, -6, w + 12, h + 12); c.strokeStyle = '#8a0f1a'; c.lineWidth = 9; c.beginPath(); c.moveTo(w / 2, -6); c.lineTo(w / 2, h); c.stroke(); c.fillStyle = 'rgba(255,210,200,.5)'; for (let i = 0; i < 60; i++) { c.beginPath(); c.arc(rr(.06, .94) * w, rr(0, 1) * h, 3.4, 0, TAU); c.fill() } }
const veMieng = (w, h, c) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#5a0a0c'); g.addColorStop(1, '#b0201e'); c.fillStyle = g; c.fillRect(-6, -6, w + 12, h + 12); c.strokeStyle = 'rgba(255,130,110,.55)'; c.lineWidth = 10; for (let j = 1; j < 8; j++) { c.beginPath(); c.moveTo(w * .08, h * (j / 8 - .05)); c.quadraticCurveTo(w / 2, h * (j / 8 + .07), w * .92, h * (j / 8 - .05)); c.stroke() } }
// mặt nạ giấy bồi: ngang là vòng quanh đầu (trái: đỉnh đầu, phải: mép miệng), dọc từ gáy (trên) ra mũi (dưới)
const veMatNa = (k) => (w, h, c) => {
  const g = c.createLinearGradient(0, 0, w, 0); g.addColorStop(0, k.sang); g.addColorStop(.4, k.nen); g.addColorStop(.8, k.dam); g.addColorStop(1, k.moi); c.fillStyle = g; c.fillRect(-6, -6, w + 12, h + 12)
  if (k.la) { // tàu dừa ốp lớp trên khung tre
    const Q = ['#7f8d38', '#96a24a', '#6b7a2c', '#a99a48', '#59682a', '#b9a75a']; for (let j = 0; j < 15; j++) for (let i = -1; i < 15; i++) { const x = (i + (j % 2) * .5) / 14 * w, y = j / 14 * h, a = w / 14, b = h / 14 * 1.9; c.fillStyle = Q[(i * 5 + j * 7 + 40) % 6]; c.strokeStyle = 'rgba(40,46,14,.75)'; c.lineWidth = 3; c.beginPath(); c.moveTo(x, y + b); c.quadraticCurveTo(x - a * .1, y + b * .4, x + a * .5, y); c.quadraticCurveTo(x + a * 1.1, y + b * .4, x + a, y + b); c.fill(); c.stroke(); c.strokeStyle = 'rgba(236,228,150,.6)'; c.beginPath(); c.moveTo(x + a * .5, y); c.lineTo(x + a * .5, y + b); c.stroke() }
    c.strokeStyle = '#7a4f1c'; for (const [m, d] of [['#6a4418', 26], ['#d2a358', 16]]) { c.strokeStyle = m; c.lineWidth = d; for (const y of [.12, .42, .7]) { c.beginPath(); c.moveTo(-6, h * y); c.lineTo(w, h * (y + .03)); c.stroke() } for (const x of [.004, .36, .7]) { c.beginPath(); c.moveTo(w * x, 0); c.lineTo(w * x, h); c.stroke() } }
    return
  }
  // vảy vẽ sau gáy và má
  for (let j = 0; j < 9; j++) for (let i = 0; i < 13; i++) { const x = (i + (j % 2) * .5) / 12 * w, y = (j + .4) / 17 * h, r = w / 23, gg = c.createRadialGradient(x, y - r * .3, 2, x, y, r); gg.addColorStop(0, k.dam); gg.addColorStop(1, k.sang); c.globalAlpha = Math.max(0, 1 - j / 8.5); c.fillStyle = gg; c.strokeStyle = k.net; c.lineWidth = 3; c.beginPath(); c.arc(x, y, r, 0, PI); c.fill(); c.stroke(); c.strokeStyle = k.kim; c.beginPath(); c.arc(x, y, r - 6, .2, PI - .2); c.stroke() } c.globalAlpha = 1
  // vằn trên trán và sống mũi
  c.lineCap = 'round'; for (const [m, d] of [[k.net, 15], [k.kim, 8]]) { c.strokeStyle = m; c.lineWidth = d; for (let i = 0; i < 5; i++) { const y = h * (.6 + i * .062); c.beginPath(); c.moveTo(-6, y); c.quadraticCurveTo(w * .13, y - h * .01, w * (.24 - i * .012), y + h * .045); c.stroke() } }
  // mây cuộn ở má và cạnh mũi
  for (const [m, d] of [[k.net, 21], [k.trang, 14], [k.do, 6]]) { c.strokeStyle = m; c.lineWidth = d; xoay(c, w * .66, h * .47, 5, w * .062, 1.6, 1, 0); xoay(c, w * .5, h * .56, 4, w * .045, 1.5, -1, PI); xoay(c, w * .6, h * .74, 4, w * .05, 1.5, 1, PI); xoay(c, w * .42, h * .84, 4, w * .036, 1.4, -1, 0); c.beginPath(); c.moveTo(w * .74, h * .5); c.quadraticCurveTo(w * .8, h * .66, w * .7, h * .8); c.stroke() }
  // viền môi
  const q = c.createLinearGradient(w * .8, 0, w, 0); q.addColorStop(0, 'rgba(0,0,0,0)'); q.addColorStop(.6, k.moi); c.fillStyle = q; c.fillRect(w * .8, h * .3, w * .22, h * .72); c.strokeStyle = k.kim; c.lineWidth = 7; c.beginPath(); for (let i = 0; i <= 20; i++) c.lineTo(w * (.86 + .02 * Math.sin(i * 1.57)), h * (.3 + i * .036)); c.stroke()
  // chấm trắng dọc gò má
  c.fillStyle = k.trang; for (let i = 0; i < 9; i++) { c.beginPath(); c.arc(w * (.36 + .012 * Math.sin(i)), h * (.36 + i * .058), 7 - i * .3, 0, TAU); c.fill() }
}
export const anhDau = k => tex(1024, 1024, c => {
  hat = 23; c.clearRect(0, 0, 1024, 1024); const f = (v, g) => o(c, v, (w, h) => g(w, h, c))
  o(c, OD.trang, (w, h) => { c.fillStyle = '#fff'; c.fillRect(-30, -30, w + 60, h + 60) })
  f(OD.mat, veMat); f(OD.soi, veSoi(k.la)); f(OD.lua, veLua(k.lua)); f(OD.luoi, veLuoi); f(OD.mieng, veMieng); f(OD.mat_na, veMatNa({ ...k.mat, la: k.la }))
})
