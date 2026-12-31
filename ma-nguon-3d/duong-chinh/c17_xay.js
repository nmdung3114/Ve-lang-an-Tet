// Chương 17, chợ Viềng: tấm vân chung và bộ dựng khối gộp, ánh đèn nướng sẵn vào từng đỉnh (không thêm đèn thật).
// Biển hiệu chỉ ghi mặt hàng, không ghi tên quán thật.
import * as T from 'three'
const PI = Math.PI
// ô trên tấm vân 1024: [x, y, rộng, cao]
const O = {
  trang: [4, 4, 24, 24], dan: [32, 0, 96, 96], sockx: [128, 0, 128, 96], go: [256, 0, 96, 96], thit: [352, 0, 96, 96], da: [448, 0, 96, 96], keo: [544, 0, 160, 96], nha: [704, 0, 160, 96], lua: [864, 0, 160, 96],
  dao: [0, 100, 320, 156], kim: [320, 100, 320, 156], ruc: [640, 100, 384, 156],
  la: [0, 260, 192, 192], quat: [192, 260, 192, 192], hoa: [384, 260, 192, 192], lan: [576, 260, 192, 192], re: [768, 260, 128, 192], dat: [896, 260, 128, 128],
  b0: [0, 456, 768, 120], b1: [0, 578, 512, 84], b2: [512, 578, 512, 84], b3: [0, 664, 512, 84], b4: [512, 664, 512, 84], b5: [0, 750, 512, 84], b6: [512, 750, 512, 84], b7: [0, 836, 512, 84], b8: [512, 836, 512, 84], b9: [0, 922, 512, 84], b10: [512, 922, 512, 84], coc: [768, 456, 128, 120], xe: [896, 392, 128, 184]
}
export const BIEN = { cong: 'b0', kinh: 'b1', bo: 'b2', cay: 'b3', keo: 'b4', nong: 'b5', dong: 'b6', che: 'b7', xe: 'b8', dan: 'b9', an: 'b10' }
let anh = null, vl = null
const veAnh = () => {
  const c = document.createElement('canvas'); c.width = c.height = 1024; const g = c.getContext('2d')
  let h = 77; const R = () => (h = h * 16807 % 2147483647) / 2147483647, r = (a, b) => a + (b - a) * R()
  const o = (t, f) => { const [x, y, w, k] = O[t]; g.save(); g.beginPath(); g.rect(x, y, w, k); g.clip(); g.translate(x, y); f(w, k); g.restore() }, nen = (m, w, k) => { g.fillStyle = m; g.fillRect(0, 0, w, k) }
  g.clearRect(0, 0, 1024, 1024); g.fillStyle = '#fff'; g.fillRect(0, 0, 32, 32)
  o('dan', (w, k) => { nen('#6b4a18', w, k); for (let j = 0; j < 12; j++) for (let i = 0; i < 12; i++) { g.fillStyle = (i + j) % 2 ? '#e8b850' : '#c8923a'; (i + j) % 2 ? g.fillRect(i * 8, j * 8 + 1, 8, 6) : g.fillRect(i * 8 + 1, j * 8, 6, 8) } })
  o('sockx', (w, k) => { for (let i = 0; i < 8; i++) { g.fillStyle = ['#2f62b8', '#f2f2ee', '#c93636', '#f2f2ee'][i % 4]; g.fillRect(i * 16, 0, 16, k) } g.fillStyle = '#00000022'; for (let i = 0; i < 40; i++) g.fillRect(r(0, w), 0, 1, k) })
  o('go', (w, k) => { nen('#8a6238', w, k); for (let i = 0; i < 60; i++) { g.fillStyle = R() < .5 ? '#6b4826' : '#a47a4a'; g.fillRect(0, r(0, k), w, r(.5, 2)) } g.fillStyle = '#3f2a14'; for (let i = 1; i < 4; i++) g.fillRect(0, i * 24, w, 2) })
  o('thit', (w, k) => { nen('#9c2a26', w, k); for (let i = 0; i < 46; i++) { g.strokeStyle = R() < .5 ? '#e8b8a4' : '#6e1614'; g.lineWidth = r(1, 4); g.beginPath(); const x = r(0, w), y = r(0, k); g.moveTo(x, y); g.quadraticCurveTo(x + r(-30, 30), y + r(-10, 10), x + r(-40, 40), y + r(-20, 20)); g.stroke() } })
  o('da', (w, k) => { const q = g.createLinearGradient(0, 0, 0, k); q.addColorStop(0, '#b8702a'); q.addColorStop(.5, '#dc9a40'); q.addColorStop(1, '#8c4a1a'); g.fillStyle = q; g.fillRect(0, 0, w, k); for (let i = 0; i < 70; i++) { g.fillStyle = R() < .5 ? '#5e2c1050' : '#f0bc6060'; g.beginPath(); g.ellipse(r(0, w), r(0, k), r(2, 9), r(1, 4), r(0, 3), 0, 7); g.fill() } })
  o('keo', (w, k) => { nen('#fff', w, k); const M = ['#e23b46', '#f2c21c', '#e87a2a', '#3f9a50', '#e85a8a', '#f7ead0', '#3b6fc0']; for (let j = 0; j < 4; j++) for (let i = 0; i < 8; i++) { g.fillStyle = M[R() * 7 | 0]; g.fillRect(i * 20 + 1, j * 24 + 1, 18, 22); g.fillStyle = '#ffffffc8'; g.fillRect(i * 20 + 4, j * 24 + 7, 12, 4); g.fillStyle = '#c8202a'; g.fillRect(i * 20 + 5, j * 24 + 14, 10, 3) } })
  o('nha', (w, k) => { nen('#8c8672', w, k); for (const x of [14, 62, 110]) { g.fillStyle = '#ffd98a'; g.fillRect(x, 26, 34, 44); g.fillStyle = '#5a3a1a'; g.fillRect(x + 15, 26, 3, 44); g.fillRect(x, 46, 34, 3) } g.fillStyle = '#6a6452'; g.fillRect(0, 86, w, 10) })
  o('lua', (w, k) => { nen('#241a12', w, k); for (let i = 0; i < 90; i++) { g.fillStyle = ['#ff7a20', '#ffb040', '#a02808'][R() * 3 | 0]; g.beginPath(); g.arc(r(0, w), r(0, k), r(1, 6), 0, 7); g.fill() } })
  // mặt bàn dao rựa, liềm; mặt bàn kìm kéo
  o('dao', (w, k) => { nen('#d9481f', w, k); for (let j = 0; j < 3; j++) for (let i = 0; i < 13; i++) { g.save(); g.translate(12 + i * 24 + r(-2, 2), 6 + j * 51); g.rotate(r(-.12, .12)); if (j === 1) { g.strokeStyle = '#c9ced2'; g.lineWidth = 4.5; g.beginPath(); g.arc(4, 16, 11, -2.6, 1.1); g.stroke(); g.fillStyle = '#8a5a2a'; g.fillRect(4, 26, 5, 18) } else { g.fillStyle = '#d4d9dc'; g.beginPath(); g.moveTo(0, 0); g.lineTo(12, 3); g.lineTo(12, 27); g.lineTo(3, 27); g.fill(); g.fillStyle = '#7d858b'; g.fillRect(3, 3, 2, 23); g.fillStyle = i % 3 ? '#4a2e18' : '#17181a'; g.fillRect(4, 27, 7, 16) } g.restore() } })
  o('kim', (w, k) => { nen('#d94a22', w, k); for (let j = 0; j < 3; j++) for (let i = 0; i < 16; i++) { const m = ['#e2b020', '#c8202a', '#2a2c30', '#c8202a'][(i >> 2) % 4]; g.save(); g.translate(10 + i * 20 + r(-2, 2), 4 + j * 51); g.rotate(r(-.1, .1)); g.strokeStyle = m; g.lineWidth = 4; g.beginPath(); g.moveTo(0, 44); g.quadraticCurveTo(-3, 28, 4, 18); g.moveTo(10, 44); g.quadraticCurveTo(13, 28, 6, 18); g.stroke(); g.fillStyle = '#cdd3d7'; g.beginPath(); g.moveTo(1, 18); g.lineTo(5, 1); g.lineTo(9, 18); g.fill(); g.restore() } })
  // tấm bạt bày đồ linh tinh: đồng xu, vòng, chuông nhỏ
  o('ruc', (w, k) => { nen('#c9521f', w, k); for (let i = 0; i < 260; i++) { const x = r(4, w - 4), y = r(4, k - 4), q = r(3, 8); g.fillStyle = ['#7a8a5a', '#4f6a58', '#b08a3a', '#3a4640', '#caa24a'][R() * 5 | 0]; g.beginPath(); g.arc(x, y, q, 0, 7); g.fill(); g.fillStyle = '#1b211c90'; g.fillRect(x - q * .3, y - q * .3, q * .6, q * .6) } })
  // tán lá: nền trong suốt
  const cum = (t, n, ml, them) => o(t, (w, k) => { g.strokeStyle = '#4a3520'; g.lineWidth = 3; const N = []; for (let i = 0; i < 13; i++) { const a = -PI / 2 + (i - 6) * .27 + r(-.12, .12), l = r(.55, .93), x = w / 2 + Math.cos(a) * w * .47 * l, y = k * .78 + Math.sin(a) * k * .76 * l; N.push([x, y]); g.beginPath(); g.moveTo(w / 2, k); g.quadraticCurveTo(w / 2 + (x - w / 2) * .25, k * .7, x, y); g.stroke() } for (let i = 0; i < n; i++) { const c = N[R() * 13 | 0], u = Math.sqrt(R()) * .62, a = r(0, 6.3), q = Math.sqrt(R()) * w * .115, x = c[0] + (w / 2 - c[0]) * u + q * Math.cos(a), y = c[1] + (k * .8 - c[1]) * u + q * Math.sin(a); g.save(); g.translate(x, y); g.rotate(r(0, 6.3)); g.fillStyle = ml[R() * ml.length | 0]; g.beginPath(); g.ellipse(0, 0, r(6, 11), r(2.6, 4.6), 0, 0, 7); g.fill(); g.restore() } them && them(w, k) })
  const cham = (n, m, a, b) => (w, k) => { for (let i = 0; i < n; i++) { const u = r(0, 6.3), q = Math.sqrt(R()) * w * .4, x = w / 2 + q * Math.cos(u), y = k * .46 + q * Math.sin(u) * .9, z = r(a, b); g.fillStyle = m[R() * m.length | 0]; g.beginPath(); g.arc(x, y, z, 0, 7); g.fill(); g.fillStyle = '#ffffff70'; g.beginPath(); g.arc(x - z * .3, y - z * .3, z * .3, 0, 7); g.fill() } }
  cum('la', 420, ['#2f6a2c', '#4a8a38', '#1f4c22', '#6aa648', '#3a7a34'])
  cum('quat', 380, ['#2a5f2a', '#1d4a22', '#3f7c34'], cham(30, ['#ff9a1e', '#ffb030', '#f08010'], 6, 9))
  cum('hoa', 330, ['#255a2a', '#1d4522', '#38702f'], cham(26, ['#e83a5a', '#ff5a78', '#d02848'], 7, 11))
  o('lan', (w, k) => { for (let i = 0; i < 9; i++) { const x0 = w / 2 + r(-20, 20), x1 = r(14, w - 14), y1 = r(14, 60); g.strokeStyle = '#4f7a3a'; g.lineWidth = 2; g.beginPath(); g.moveTo(x0, k); g.quadraticCurveTo(x0, 60, x1, y1); g.stroke(); for (let j = 0; j < 9; j++) { const u = .35 + j * .075, x = (1 - u) * (1 - u) * x0 + 2 * u * (1 - u) * x0 + u * u * x1, y = (1 - u) * (1 - u) * k + 2 * u * (1 - u) * 60 + u * u * y1; g.fillStyle = ['#e070c8', '#f0a0dc', '#c850b0'][R() * 3 | 0]; for (let q = 0; q < 5; q++) { g.beginPath(); g.ellipse(x + 5 * Math.cos(q * 1.26), y + 5 * Math.sin(q * 1.26), 5, 3.4, q * 1.26, 0, 7); g.fill() } g.fillStyle = '#fff2b0'; g.fillRect(x - 1.5, y - 1.5, 3, 3) } } g.fillStyle = '#3a6a30'; for (let i = 0; i < 7; i++) { g.save(); g.translate(w / 2, k); g.rotate(r(-1.1, 1.1)); g.beginPath(); g.ellipse(0, -26, 7, 28, 0, 0, 7); g.fill(); g.restore() } })
  // rọ đan thưa: thấy khe hở
  o('re', (w, k) => { g.strokeStyle = '#e0a83c'; g.lineWidth = 4; for (let i = 0; i <= 10; i++) { g.beginPath(); g.moveTo(i * 12.8, 0); g.lineTo(i * 12.8, k); g.stroke() } g.lineWidth = 6; g.strokeStyle = '#c88a2c'; for (let j = 0; j <= 6; j++) { g.beginPath(); g.moveTo(0, j * 31 + 3); g.lineTo(w, j * 31 + 3); g.stroke() } })
  o('dat', (w, k) => { nen('#a89c84', w, k); for (let i = 0; i < 700; i++) { g.fillStyle = ['#8f8468', '#c2b698', '#77705a', '#9aa070'][R() * 4 | 0]; g.fillRect(r(0, w), r(0, k), r(1, 4), r(1, 3)) } for (let i = 0; i < 9; i++) { g.fillStyle = ['#e8e4da', '#c84a3a', '#d8c060'][R() * 3 | 0]; g.fillRect(r(0, w), r(0, k), r(2, 5), r(2, 4)) } })
  o('coc', (w, k) => { nen('#d8d2c2', w, k); for (let i = 0; i < 12; i++) { g.fillStyle = i % 2 ? '#c8202a' : '#e8c040'; g.beginPath(); g.arc(18 + i % 4 * 30, 22 + (i / 4 | 0) * 38, 11, 0, 7); g.fill() } })
  o('xe', (w, k) => { nen('#e9e4d4', w, k); g.fillStyle = '#c8202a'; g.fillRect(0, 0, w, 14); g.fillRect(0, k - 14, w, 14) })
  // biển chữ
  const bien = (t, chu, nenM, m, co, phu) => o(t, (w, k) => { nen(nenM, w, k); g.strokeStyle = m; g.lineWidth = 4; g.strokeRect(5, 5, w - 10, k - 10); g.fillStyle = m; g.textAlign = 'center'; g.textBaseline = 'middle'; let s = co; do { g.font = '900 ' + s + 'px "Noto Sans",sans-serif'; s -= 2 } while (g.measureText(chu).width > w - 34); g.fillText(chu, w / 2, phu ? k * .4 : k * .54); if (phu) { g.font = '700 ' + (co * .4 | 0) + 'px "Noto Sans",sans-serif'; g.fillStyle = '#fff'; g.fillText(phu, w / 2, k * .8) } })
  bien('b0', 'CHỢ VIỀNG XUÂN ĐINH MÙI', '#c8161e', '#ffd83a', 58, 'Đêm mùng 7 rạng mùng 8 tháng Giêng')
  bien('b1', 'KÍNH CHÀO QUÝ KHÁCH VỀ CHỢ VIỀNG', '#c8161e', '#ffe04a', 34); bien('b2', 'THỊT BÒ - BÊ THUI', '#f4c81e', '#b5141c', 50); bien('b3', 'CÂY GIỐNG - CÂY CẢNH', '#157a4c', '#fff', 44); bien('b4', 'KẸO LẠC - KẸO DỒI', '#e8562a', '#fff', 46); bien('b5', 'DAO KÉO - NÔNG CỤ', '#1f4fa0', '#ffe26a', 46)
  bien('b6', 'ĐỒ ĐỒNG - ĐỒ XƯA', '#4a2a14', '#f2c860', 46); bien('b7', 'NƯỚC CHÈ NÓNG', '#f2ead2', '#8a2a14', 50); bien('b8', 'TRÔNG XE', '#f4c81e', '#1c1c1c', 60); bien('b9', 'ĐỒ MÂY TRE ĐAN', '#f6e7b8', '#8a3a10', 48); bien('b10', 'NGÔ NƯỚNG - NEM RÁN', '#c8202a', '#fff', 42)
  return c
}
// tấm vân và vật liệu dùng chung hai khu; boVan() khi rời chương
export const van = () => {
  if (vl) return vl
  anh = new T.CanvasTexture(veAnh()); anh.colorSpace = T.SRGBColorSpace; anh.anisotropy = 4; anh.userData.chung = true
  const m = new T.MeshStandardMaterial({ map: anh, vertexColors: true, roughness: .85, side: 2, alphaTest: .42 })
  m.onBeforeCompile = s => { s.vertexShader = 'attribute vec3 sg;varying vec3 vSg;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvSg=sg;'); s.fragmentShader = 'varying vec3 vSg;\n' + s.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*vSg*3.;') }
  m.customProgramCacheKey = () => 'cho-vieng'
  const s = new T.MeshBasicMaterial({ vertexColors: true, side: 2 }); m.userData.chung = s.userData.chung = true
  return vl = { m, s }
}
export const boVan = () => { if (!vl) return; anh.dispose(); vl.m.dispose(); vl.s.dispose(); anh = vl = null }

const c0 = new T.Color(), A = new T.Vector3(), B = new T.Vector3(), N3 = new T.Vector3(), X3 = new T.Vector3(), Z3 = new T.Vector3()
// gom đỉnh vào một mảng; t: khung biến đổi hiện tại (đặt bằng vao/ra)
export class Xay {
  constructor() { this.p = []; this.n = []; this.u = []; this.c = []; this.ix = []; this.t = null }
  get tam3() { return this.ix.length / 3 }
  khung(m, f) { const c = this.t; this.t = c ? c.clone().multiply(m) : m; f(); this.t = c }
  // đặt cụm tại (x,y,z) xoay ry, cỡ s
  dat(x, y, z, ry, s, f) { this.khung(new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(0, ry, 0)), new T.Vector3(s, s, s)), f) }
  dinh(x, y, z, a, b, c, u, v, o, m) {
    A.set(x, y, z); N3.set(a, b, c); if (this.t) { A.applyMatrix4(this.t); N3.transformDirection(this.t) }
    const q = O[o]; this.p.push(A.x, A.y, A.z); this.n.push(N3.x, N3.y, N3.z); this.u.push((q[0] + 1 + u * (q[2] - 2)) / 1024, 1 - (q[1] + 1 + (1 - v) * (q[3] - 2)) / 1024)
    c0.set(m); this.c.push(c0.r, c0.g, c0.b); return this.p.length / 3 - 1
  }
  // tấm bốn góc a b c d (ngược kim đồng hồ), chữ đọc xuôi từ a sang b
  tam(a, b, c, d, m = '#fff', o = 'trang') {
    A.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]); B.set(d[0] - a[0], d[1] - a[1], d[2] - a[2]); const n = A.cross(B).normalize(), x = n.x, y = n.y, z = n.z
    const i = this.dinh(...a, x, y, z, 0, 0, o, m); this.dinh(...b, x, y, z, 1, 0, o, m); this.dinh(...c, x, y, z, 1, 1, o, m); this.dinh(...d, x, y, z, 0, 1, o, m); this.ix.push(i, i + 1, i + 2, i, i + 2, i + 3)
  }
  // hộp tâm (x,y,z); tren: ô vân riêng cho mặt trên; day: có mặt đáy
  hop(w, h, d, x, y, z, m = '#fff', o = 'trang', tren = o, day = false) {
    const a = x - w / 2, b = x + w / 2, e = y - h / 2, f = y + h / 2, g = z - d / 2, i = z + d / 2
    this.tam([a, e, i], [b, e, i], [b, f, i], [a, f, i], m, o); this.tam([b, e, g], [a, e, g], [a, f, g], [b, f, g], m, o); this.tam([b, e, i], [b, e, g], [b, f, g], [b, f, i], m, o); this.tam([a, e, g], [a, e, i], [a, f, i], [a, f, g], m, o)
    this.tam([a, f, i], [b, f, i], [b, f, g], [a, f, g], m, tren); if (day) this.tam([a, e, g], [b, e, g], [b, e, i], [a, e, i], m, o)
  }
  ong(a, b, r1, r2, m = '#fff', n = 6, o = 'trang') {
    A.set(...a); B.set(...b).sub(A).normalize(); X3.set(Math.abs(B.y) > .9 ? 1 : 0, Math.abs(B.y) > .9 ? 0 : 1, 0).cross(B).normalize(); Z3.copy(B).cross(X3); const x = X3.toArray(), z = Z3.toArray(), i0 = this.p.length / 3
    for (let j = 0; j <= n; j++) { const t = j / n * 2 * PI, c = Math.cos(t), s = Math.sin(t), q = [0, 1, 2].map(i => x[i] * c + z[i] * s); this.dinh(a[0] + q[0] * r1, a[1] + q[1] * r1, a[2] + q[2] * r1, ...q, j / n, 0, o, m); this.dinh(b[0] + q[0] * r2, b[1] + q[1] * r2, b[2] + q[2] * r2, ...q, j / n, 1, o, m) }
    for (let j = 0; j < n; j++) { const i = i0 + j * 2; this.ix.push(i, i + 2, i + 3, i, i + 3, i + 1) }
  }
  // tiện tròn: P=[[r,y],...] từ dưới lên
  tien(P, x, y, z, m = '#fff', n = 8, o = 'trang', s = 1, det = 1) {
    const i0 = this.p.length / 3, k = P.length
    for (let i = 0; i < k; i++) { const q = P[Math.max(0, i - 1)], r = P[Math.min(k - 1, i + 1)]; let a = r[1] - q[1], b = -(r[0] - q[0]); const l = Math.hypot(a, b) || 1; a /= l; b /= l; for (let j = 0; j <= n; j++) { const t = j / n * 2 * PI, c = Math.cos(t), e = Math.sin(t); this.dinh(x + P[i][0] * c * s, y + P[i][1] * s, z + P[i][0] * e * s * det, c * a, b, e * a, j / n, i / (k - 1), o, typeof m === 'function' ? m(i / (k - 1)) : m) } }
    for (let i = 0; i < k - 1; i++) for (let j = 0; j < n; j++) { const a = i0 + i * (n + 1) + j, b = a + n + 1; this.ix.push(a, b, b + 1, a, b + 1, a + 1) }
  }
  cau(x, y, z, r, m = '#fff', s = [1, 1, 1], n = 7, o = 'trang') { const h = Math.max(3, n * .6 | 0), i0 = this.p.length / 3; for (let i = 0; i <= h; i++) { const a = i / h * PI - PI / 2, y1 = Math.sin(a), c1 = Math.cos(a); for (let j = 0; j <= n; j++) { const t = j / n * 2 * PI, a1 = c1 * Math.cos(t), b1 = c1 * Math.sin(t); this.dinh(x + a1 * r * s[0], y + y1 * r * s[1], z + b1 * r * s[2], a1, y1, b1, j / n, i / h, o, m) } } for (let i = 0; i < h; i++) for (let j = 0; j < n; j++) { const a = i0 + i * (n + 1) + j, b = a + n + 1; this.ix.push(a, b, b + 1, a, b + 1, a + 1) } }
  // bó lá: n tấm chéo nhau, chân ở (x,y,z); pháp tuyến ngả lên cho sáng đều
  la(x, y, z, w, h, o, n = 2, m = '#fff', xoay = 0) { for (let i = 0; i < n; i++) { const t = xoay + i * PI / n, c = Math.cos(t) * w / 2, s = Math.sin(t) * w / 2, a = -Math.sin(t) * .5, b = Math.cos(t) * .5, j = this.dinh(x - c, y, z - s, a, .75, b, 0, 0, o, m); this.dinh(x + c, y, z + s, a, .75, b, 1, 0, o, m); this.dinh(x + c, y + h, z + s, a, .9, b, 1, 1, o, m); this.dinh(x - c, y + h, z - s, a, .9, b, 0, 1, o, m); this.ix.push(j, j + 1, j + 2, j, j + 2, j + 3) } }
  // bạt căng võng giữa: bốn góc, chia ô
  bat(a, b, c, d, m, o, nx = 4, nz = 2, vong = .22) { const i0 = this.p.length / 3; for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) { const u = i / nx, v = j / nz, q = k => (a[k] * (1 - u) + b[k] * u) * (1 - v) + (d[k] * (1 - u) + c[k] * u) * v; this.dinh(q(0), q(1) - vong * Math.sin(u * PI) * Math.sin(v * PI * .8 + .3), q(2), 0, 1, 0, u, v, o, m) } for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const k = i0 + j * (nx + 1) + i; this.ix.push(k, k + 1, k + nx + 2, k, k + nx + 2, k + nx + 1) } }
  // nướng ánh đèn: den=[[x,y,z,r,g,b,manh]]; trả hình khối đã đóng gói gọn
  gop(den, san = 0) {
    const n = this.p.length / 3, g = new T.BufferGeometry(), P = this.p, Nn = this.n, S = new Uint8Array(n * 3), C = new Uint8Array(n * 3), Q = new Int8Array(n * 4), U = new Uint16Array(n * 2)
    let a0 = 1e9, a1 = -1e9, b0 = 1e9, b1 = -1e9; for (let i = 0; i < n; i++) { const x = P[i * 3], z = P[i * 3 + 2]; a0 = Math.min(a0, x); a1 = Math.max(a1, x); b0 = Math.min(b0, z); b1 = Math.max(b1, z) }
    const D = den.filter(q => q[0] > a0 - 13 && q[0] < a1 + 13 && q[2] > b0 - 13 && q[2] < b1 + 13)
    for (let i = 0; i < n; i++) {
      const x = P[i * 3], y = P[i * 3 + 1], z = P[i * 3 + 2]; let r = san, v = san, b = san
      for (const q of D) { const X = q[0] - x, Y = q[1] - y, Z = q[2] - z, d = X * X + Y * Y + Z * Z; if (d > 150) continue; const l = Math.sqrt(d) || 1, c = .34 + .66 * Math.abs((X * Nn[i * 3] + Y * Nn[i * 3 + 1] + Z * Nn[i * 3 + 2]) / l), e = q[6] * c * (1 - d / 150) / (1 + .3 * d); r += q[3] * e; v += q[4] * e; b += q[5] * e }
      { const c = .62 / (1 + .16 * Math.max(r, v, b)); S[i * 3] = Math.min(255, r * 85 * c); S[i * 3 + 1] = Math.min(255, v * 85 * c); S[i * 3 + 2] = Math.min(255, b * 85 * c) } // nén chỗ quá sáng sát bóng đèn
      for (let k = 0; k < 3; k++) { C[i * 3 + k] = Math.min(255, this.c[i * 3 + k] * 255); Q[i * 4 + k] = Nn[i * 3 + k] * 127 } U[i * 2] = this.u[i * 2] * 65535; U[i * 2 + 1] = this.u[i * 2 + 1] * 65535
    }
    g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.BufferAttribute(Q, 4, true)); g.setAttribute('uv', new T.BufferAttribute(U, 2, true)); g.setAttribute('color', new T.BufferAttribute(C, 3, true)); g.setAttribute('sg', new T.BufferAttribute(S, 3, true))
    g.setIndex(n > 65535 ? new T.Uint32BufferAttribute(this.ix, 1) : new T.Uint16BufferAttribute(this.ix, 1)); g.computeBoundingSphere(); this.p = this.n = this.u = this.c = this.ix = []; return g
  }
}
// dãy ngẫu nhiên có hạt giống để hai lần dựng ra cùng một chợ
export const ngau = h => { const R = () => (h = h * 16807 % 2147483647) / 2147483647; R.r = (a, b) => a + (b - a) * R(); R.lay = a => a[R() * a.length | 0]; return R }
