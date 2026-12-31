// Tấm ảnh 1024x1024 của khu đô thị: biển hiệu, vách kính MTA, chữ Laptop NT, chữ C4, cờ, màn hình, bảng điểm. Dựng khi có khu đầu tiên hiện.
import * as D from './main.js'
import { uDem, mPho } from './canh3.js'
import { BIEN } from './do_thi_so.js'
const { T, PI } = D
const S = 1024
export const V_ = {
  bien: i => [(i % 3) * 340 + 1, (i / 3 | 0) * 68 + 1, 338, 66], mta: [1, 341, 510, 342], nt: [513, 341, 510, 98], c4: [513, 441, 510, 98], co: [513, 541, 96, 64],
  man: i => [613 + (i % 4) * 100, 541, 98, 62], phim: [513, 607, 98, 62], gia: [613, 607, 200, 150], diem: [815, 607, 208, 150], ao: i => [513 + i * 82, 759, 80, 118], kinh: [1, 685, 250, 338], cuaKinh: [253, 685, 258, 338],
  tu: [513, 879, 200, 144], dong: [715, 879, 70, 70], vong: [799, 891, 106, 106], trang: [1010, 1010, 8, 8], nut: [513, 671, 98, 84]
}
const uv = r => [r[0] * 2, r[1], r[2] * 2, r[3]] // Gom chia cho 2048x1024
export const O = new Proxy(V_, { get: (o, k) => typeof o[k] === 'function' ? (...a) => uv(o[k](...a)) : uv(o[k]) })
const ve = c => {
  let hat = 5; const R = () => (hat = hat * 16807 % 2147483647) / 2147483647, chu = (t, x, y, w, f, m, k = '800') => { let s = f; do { c.font = `${k} ${s}px "Noto Sans",sans-serif`; s -= 1.5 } while (c.measureText(t).width > w && s > 6); c.fillStyle = m; c.fillText(t, x, y) }
  c.fillStyle = '#fff'; c.fillRect(0, 0, S, S); c.textAlign = 'center'; c.textBaseline = 'middle'
  BIEN.forEach(([t, a, b], i) => { const [x, y, w, h] = V_.bien(i); c.fillStyle = a; c.fillRect(x, y, w, h); c.strokeStyle = b; c.lineWidth = 3; c.strokeRect(x + 5, y + 5, w - 10, h - 10); chu(t, x + w / 2, y + h / 2 + 2, w - 34, 42, b) })
  { // vách kính MTA: ô xanh so le, xen ô xám, nẹp đứng
    const [x, y, w, h] = V_.mta; c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.fillStyle = '#23323c'; c.fillRect(x, y, w, h); const n = 11, b = w / n
    for (let i = 0; i < n; i++) for (let j = -1, q = y - (i % 3) * 22; q < y + h; j++) { const a = 40 + R() * 38, xam = R() < .2, g = c.createLinearGradient(0, q, b * .4, q + a), v = R() * 26; if (xam) { g.addColorStop(0, '#77797b'); g.addColorStop(1, '#66686b') } else { g.addColorStop(0, `rgb(${74 + v},${150 + v},${190 + v * .8})`); g.addColorStop(1, `rgb(${36 + v},${108 + v},${156 + v})`) } c.fillStyle = g; c.fillRect(x + i * b + 2, q + 2, b - 4, a - 3); if (!xam) { c.fillStyle = 'rgba(255,255,255,.16)'; c.beginPath(); c.moveTo(x + i * b + 4, q + a * .5); c.lineTo(x + i * b + b * .7, q + 2); c.lineTo(x + i * b + b * .95, q + 2); c.lineTo(x + i * b + 4, q + a * .85); c.fill(); if (R() < .16) { c.fillStyle = 'rgba(240,250,255,.8)'; c.fillRect(x + i * b + 8, q + a * .4, b * .5, 3) } } q += a }
    c.fillStyle = '#c9ced2'; for (let i = 0; i <= n; i++) c.fillRect(x + i * b - 1.5, y, 3, h); c.restore()
  }
  { const [x, y, w, h] = V_.nt, g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#10141b'); g.addColorStop(1, '#0a0d13'); c.fillStyle = g; c.fillRect(x, y, w, h); c.shadowColor = '#fff'; c.shadowBlur = 7; c.textAlign = 'left'; c.font = '800 56px "Noto Sans",sans-serif'; c.fillStyle = '#fff'; let q = x + 34; for (const t of 'LAPTOP') { c.fillText(t, q, y + h / 2 + 4); q += c.measureText(t).width + 9 }
    c.strokeStyle = '#fff'; c.lineWidth = 9; c.lineJoin = 'miter'; q += 26; c.beginPath(); c.moveTo(q, y + 80); c.lineTo(q, y + 34); c.lineTo(q + 34, y + 74); c.lineTo(q + 34, y + 22); c.stroke(); c.beginPath(); c.moveTo(q + 24, y + 20); c.lineTo(q + 84, y + 20); c.moveTo(q + 58, y + 20); c.lineTo(q + 58, y + 66); c.stroke(); c.shadowBlur = 0; c.textAlign = 'center' }
  { const [x, y, w, h] = V_.c4; c.fillStyle = '#0b3d2c'; c.fillRect(x, y, w, h); c.strokeStyle = '#ffd86a'; c.lineWidth = 4; c.strokeRect(x + 6, y + 6, w - 12, h - 12); c.shadowColor = '#ffcf4a'; c.shadowBlur = 8; chu('BIDA C4', x + w / 2 + 42, y + h / 2 + 3, 350, 66, '#ffe9a8', '900'); c.shadowBlur = 0; const r = 27, p = x + 72, q = y + h / 2; c.fillStyle = '#111'; c.beginPath(); c.arc(p, q, r, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(p - 3, q - 4, 14, 0, 7); c.fill(); chu('8', p - 3, q - 3, 30, 23, '#111') }
  { const [x, y, w, h] = V_.co; c.fillStyle = '#d91414'; c.fillRect(x, y, w, h); c.fillStyle = '#ffe11a'; c.beginPath(); for (let i = 0; i < 10; i++) { const a = -PI / 2 + i * PI / 5, r = i % 2 ? 7.5 : 19; c.lineTo(x + w / 2 + r * Math.cos(a), y + h / 2 + r * Math.sin(a)) } c.fill() }
  for (let i = 0; i < 4; i++) { // màn hình máy tính
    const [x, y, w, h] = V_.man(i), g = c.createLinearGradient(x, y, x + w, y + h), m = [['#1c4fb0', '#6fc6f2'], ['#f08a3a', '#7a2a6a'], ['#0d6a5a', '#b8e06a'], ['#e8ecf2', '#c8d2e0']][i]; c.fillStyle = '#0a0a0c'; c.fillRect(x, y, w, h); g.addColorStop(0, m[0]); g.addColorStop(1, m[1]); c.fillStyle = g; c.fillRect(x + 4, y + 4, w - 8, h - 8)
    if (i === 3) { for (let j = 0; j < 6; j++) { c.fillStyle = j ? '#8a94a4' : '#2f6fc0'; c.fillRect(x + 10, y + 10 + j * 8, 30 + R() * 44, 3) } } else { c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.arc(x + 30 + i * 18, y + 26, 11, 0, 7); c.fill(); c.fillStyle = 'rgba(10,20,40,.35)'; c.beginPath(); c.moveTo(x + 4, y + h - 4); c.lineTo(x + 34, y + 34); c.lineTo(x + 58, y + 48); c.lineTo(x + 78, y + 30); c.lineTo(x + w - 4, y + h - 4); c.fill() } c.fillStyle = '#10141ccc'; c.fillRect(x + 4, y + h - 9, w - 8, 5)
  }
  { const [x, y, w, h] = V_.phim; c.fillStyle = '#b9bec4'; c.fillRect(x, y, w, h); c.fillStyle = '#23262b'; for (let j = 0; j < 5; j++) for (let i = 0; i < 13; i++) c.fillRect(x + 5 + i * 6.8, y + 5 + j * 7, 5.6, 5.6); c.fillStyle = '#a4aab0'; c.fillRect(x + 34, y + 43, 30, 16) }
  { const [x, y, w, h] = V_.gia; c.fillStyle = '#17352a'; c.fillRect(x, y, w, h); c.strokeStyle = '#d9b45a'; c.lineWidth = 4; c.strokeRect(x + 4, y + 4, w - 8, h - 8); chu('GIÁ GIỜ CHƠI', x + w / 2, y + 24, 170, 21, '#ffe0a0'); c.textAlign = 'left';[['Bàn lỗ', '50.000 đ/giờ'], ['Bàn phăng', '40.000 đ/giờ'], ['Trà đá', '5.000 đ'], ['Nước ngọt', '15.000 đ']].forEach(([a, b], i) => { chu(a, x + 16, y + 54 + i * 24, 80, 14, '#fff', '600'); c.textAlign = 'right'; chu(b, x + w - 16, y + 54 + i * 24, 100, 14, '#ffe9b8', '700'); c.textAlign = 'left' }); c.textAlign = 'center' }
  { const [x, y, w, h] = V_.diem; c.fillStyle = '#5a3218'; c.fillRect(x, y, w, h); c.fillStyle = '#f4ead0'; c.fillRect(x + 9, y + 9, w - 18, h - 18); chu('BẢNG ĐIỂM', x + w / 2, y + 26, 160, 17, '#7a1d14'); for (let r = 0; r < 2; r++) { c.strokeStyle = '#8a7a5a'; c.lineWidth = 2; const q = y + 58 + r * 46; c.beginPath(); c.moveTo(x + 18, q); c.lineTo(x + w - 18, q); c.stroke(); for (let i = 0; i < 16; i++) { c.fillStyle = i < 5 + r * 4 ? '#b3281c' : '#2f5a3a'; c.beginPath(); c.arc(x + 24 + i * 10.7, q, 4.4, 0, 7); c.fill() } for (let i = 0; i < 4; i++) chu(String(i * 5), x + 26 + i * 53, q + 17, 20, 11, '#4a3a2a') } }
  for (let i = 0; i < 6; i++) { // tranh treo tường
    const [x, y, w, h] = V_.ao(i); c.fillStyle = ['#1d2430', '#7a1d14', '#0f4a38', '#f4ead0', '#2b3a6a', '#3a2418'][i]; c.fillRect(x, y, w, h); const M = [['#f2c61f', '#2f62c4', '#d0271d'], ['#ffd86a', '#fff', '#ffd86a'], ['#fff', '#f07a22', '#1f7a3c'], ['#d6201c', '#1f7a3c', '#f2a52a'], ['#ffd23a', '#fff', '#e85a4a'], ['#e0b26a', '#fff', '#b3281c']][i]
    if (i === 3) { c.strokeStyle = '#5a3a22'; c.lineWidth = 4; c.beginPath(); c.moveTo(x + 14, y + 104); c.quadraticCurveTo(x + 36, y + 66, x + 60, y + 24); c.stroke(); for (let k = 0; k < 26; k++) { c.fillStyle = k % 3 ? '#e8558a' : '#ff9ab8'; c.beginPath(); c.arc(x + 14 + R() * 54, y + 14 + R() * 66, 4, 0, 7); c.fill() } chu('Chúc mừng năm mới', x + w / 2, y + 108, 74, 11, '#b3201c') } else { for (let k = 0; k < 3; k++) { c.fillStyle = M[k]; c.beginPath(); c.arc(x + 22 + k * 18, y + 46 + (k % 2) * 16, 13, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(x + 20 + k * 18, y + 44 + (k % 2) * 16, 5, 0, 7); c.fill() } c.strokeStyle = '#d9b07a'; c.lineWidth = 3; c.beginPath(); c.moveTo(x + 8, y + 104); c.lineTo(x + 70, y + 72); c.stroke(); chu(['8 BÓNG', 'BIDA', 'C4', '', 'GIẢI XUÂN', 'CƠ THỦ'][i], x + w / 2, y + 16, 68, 15, M[0]) }
  }
  const khungKinh = ([x, y, w, h], n, sang) => { const g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, sang ? '#ffe9c0' : '#8fa6b2'); g.addColorStop(1, sang ? '#c99a58' : '#3c4c56'); c.fillStyle = g; c.fillRect(x, y, w, h); if (sang) for (let i = 0; i < 9; i++) { c.fillStyle = `rgba(60,40,20,${.15 + R() * .2})`; c.fillRect(x + R() * w, y + h * (.55 + R() * .3), 14 + R() * 30, h * .4) } c.fillStyle = 'rgba(255,255,255,.18)'; c.beginPath(); c.moveTo(x + w * .2, y); c.lineTo(x + w * .5, y); c.lineTo(x + w * .15, y + h); c.lineTo(x - w * .15, y + h); c.fill(); c.fillStyle = '#2a2d31'; for (let i = 0; i <= n; i++) c.fillRect(x + i * (w - 6) / n, y, 6, h); c.fillRect(x, y, w, 6); c.fillRect(x, y + h - 6, w, 6); c.fillRect(x, y + h * .28, w, 4) }
  khungKinh(V_.kinh, 2, false); khungKinh(V_.cuaKinh, 2, true)
  { // tủ nước: các hàng chai
    const [x, y, w, h] = V_.tu; c.fillStyle = '#20262c'; c.fillRect(x, y, w, h); for (let j = 0; j < 4; j++) { c.fillStyle = '#dfe8ee'; c.fillRect(x + 6, y + 33 + j * 35, w - 12, 3); for (let i = 0; i < 16; i++) { c.fillStyle = ['#c8281c', '#2f8a3c', '#e8861c', '#2f62c4', '#e8e2d0', '#5a2a14'][(i / 3 | 0) + j * 2 & 7] || '#d8c23a'; const q = x + 9 + i * 11.6; c.fillRect(q, y + 14 + j * 35, 8, 19); c.fillRect(q + 2.5, y + 8 + j * 35, 3, 7) } } }
  { const [x, y, w] = V_.dong, r = w / 2; c.fillStyle = '#fff'; c.fillRect(x, y, w, w); c.strokeStyle = '#333'; c.lineWidth = 5; c.beginPath(); c.arc(x + r, y + r, r - 4, 0, 7); c.stroke(); c.lineWidth = 3; c.beginPath(); c.moveTo(x + r, y + r - 20); c.lineTo(x + r, y + r); c.lineTo(x + r + 14, y + r + 8); c.stroke() }
  { const [x, y, w] = V_.vong, r = w / 2, g = c.createRadialGradient(x + r, y + r, 3, x + r, y + r, r - 2); c.fillStyle = '#000'; c.fillRect(x - 12, y - 12, w + 24, w + 24); g.addColorStop(0, '#fff'); g.addColorStop(.35, '#7a7a7a'); g.addColorStop(1, '#000'); c.fillStyle = g; c.fillRect(x, y, w, w) }
  { const [x, y, w, h] = V_.nut; c.fillStyle = '#6a4a30'; c.fillRect(x, y, w, h); for (let i = 0; i < 7; i++) { c.fillStyle = `rgba(40,24,12,${.15 + R() * .2})`; c.fillRect(x, y + i * 12, w, 2) } }
  c.fillStyle = '#fff'; c.fillRect(1004, 1004, 20, 20)
}
let anh = null, vl = null
export const layAnh = () => {
  if (anh) return anh
  const c = document.createElement('canvas'); c.width = c.height = S; ve(c.getContext('2d')); anh = new T.CanvasTexture(c); anh.colorSpace = T.SRGBColorSpace; anh.anisotropy = 4; anh.userData.chung = true
  anh.onUpdate = () => { anh.onUpdate = null; c.width = c.height = 1 } // đã lên bộ nhớ hình thì bỏ bản vẽ
  return anh
}
// vật liệu dùng tấm ảnh trên: kt.x sáng khi tối trời, kt.z sáng cả ngày
export const mKhu = () => {
  if (vl) return vl
  vl = new T.MeshStandardMaterial({ vertexColors: true, map: layAnh(), roughness: .7 }); vl.userData.chung = true
  vl.onBeforeCompile = s => { s.uniforms.uDem = uDem; s.vertexShader = 'attribute vec3 kt;varying vec2 vS;\n' + s.vertexShader.replace('#include <uv_vertex>', '#include <uv_vertex>\nvS=kt.xz;'); s.fragmentShader = 'uniform float uDem;varying vec2 vS;\n' + s.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*max(vS.x*uDem,vS.y);') }
  return vl
}
// như mPho của phố Chợ Gạo (chung tấm ảnh cửa, tường, mái) nhưng kt.z sáng được cả ban ngày
export const mNha = new T.MeshStandardMaterial({ vertexColors: true, map: mPho.map, roughness: .86 }); mNha.userData.chung = mPho.map.userData.chung = true
mNha.onBeforeCompile = s => { s.uniforms.uDem = uDem; s.vertexShader = 'attribute vec3 kt;varying vec2 vS;\n' + s.vertexShader.replace('#include <uv_vertex>', '#include <uv_vertex>\nvS=kt.xz;'); s.fragmentShader = 'uniform float uDem;varying vec2 vS;\n' + s.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*max(vS.x*uDem,vS.y);') }
