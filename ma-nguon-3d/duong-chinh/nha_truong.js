// Bộ dựng nhà trường dùng chung: gom khối gọn, một tấm ảnh vân chung, dãy lớp có hành lang và cầu thang,
// lối đi nhiều tầng (sàn, tường theo từng tầng). Ảnh vân chỉ tồn tại khi có khu trường đang dựng.
// Tự thêm: mẫu cửa, lan can, hoạ tiết gạch và chữ trên bảng, vì ảnh thật chỉ chụp từ ngoài đường.
import * as T from 'three'
import * as D from './main.js'
import { NEN } from './dang_ky.js'
const V = (x, y, z) => new T.Vector3(x, y, z)

// ===== ảnh vân chung 1024 x 1024: tên ô -> [x, y, rộng, cao] =====
export const O = {
  voi: [2, 2, 124, 124], voiCu: [130, 2, 252, 252], song: [0, 128, 128, 128], so: [384, 0, 128, 128], kinh: [384, 128, 128, 128],
  cua: [512, 0, 96, 208], lan: [608, 0, 128, 64], rao: [608, 64, 128, 128], cong: [736, 0, 128, 128], gach: [866, 2, 124, 124],
  trang: [1002, 6, 8, 8], co: [864, 128, 96, 64], dongho: [960, 128, 64, 64], bang12: [0, 256, 512, 184], bang1: [512, 256, 512, 184],
  bienCong: [0, 440, 512, 84], led: [0, 524, 512, 52], xanh: [0, 576, 512, 60], tienhoc: [512, 440, 512, 44], thidua: [512, 484, 512, 44],
  tet: [512, 528, 512, 60], sach: [0, 636, 256, 64], sach2: [256, 636, 256, 64], man: [0, 868, 96, 64], phim: [96, 868, 96, 32],
  trong: [192, 868, 64, 64], tin: [256, 868, 256, 128], doi1: [512, 868, 40, 156], doi2: [552, 868, 40, 156], chieu: [592, 868, 128, 128],
  go: [722, 870, 124, 124], la: [848, 868, 128, 128], ong: [976, 868, 48, 128], ten: i => [512 + i % 4 * 128, 588 + (i >> 2) * 36, 128, 36],
  tranh: i => [i * 96, 700, 96, 72], anh: i => [i * 128, 772, 128, 96]
}
export const TEN = ['LỚP 12A', 'LỚP 10A', 'PHÒNG TIN HỌC', 'THƯ VIỆN', 'PHÒNG ĐOÀN', 'LỚP 1A', 'LỚP 2B', 'LỚP 5A', 'MỸ THUẬT', 'VĂN PHÒNG', 'BẢO VỆ', 'LỚP 11B']
const veVan = c => {
  let h = 77; const r = () => (h = h * 16807 % 2147483647) / 2147483647, rr = (a, b) => a + (b - a) * r(), ch = a => a[r() * a.length | 0]
  const o = (k, f) => { const [x, y, w, z] = k; c.save(); c.beginPath(); c.rect(x, y, w, z); c.clip(); c.translate(x, y); f(w, z); c.restore() }
  const nen = (m, w, z) => { c.fillStyle = m; c.fillRect(0, 0, w, z) }
  const chu = (t, x, y, rong, co, m, kieu = '800', ho = '"Noto Sans",sans-serif') => { c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = m; let f = co; do { c.font = `${kieu} ${f}px ${ho}`; f -= 1 } while (c.measureText(t).width > rong && f > 6); c.fillText(t, x, y) }
  const vien = (m, d, w, z) => { c.strokeStyle = m; c.lineWidth = d; c.strokeRect(d / 2, d / 2, w - d, z - d) }
  c.clearRect(0, 0, 1024, 1024)
  // vữa quét vôi: mới và cũ
  o([0, 0, 128, 128], (w, z) => { nen('#f3efe6', w, z); for (let i = 0; i < 260; i++) { const v = rr(214, 252) | 0; c.fillStyle = `rgba(${v},${v - 3},${v - 10},.35)`; c.fillRect(r() * w, r() * z, rr(3, 12), rr(2, 9)) } })
  o([128, 0, 256, 256], (w, z) => { nen('#e2dac8', w, z); for (let i = 0; i < 900; i++) { const v = rr(130, 235) | 0; c.fillStyle = `rgba(${v},${v - 6},${v - 18},.24)`; c.fillRect(r() * w, r() * z, rr(3, 14), rr(2, 10)) } for (let i = 0; i < 46; i++) { const x = r() * w, l = rr(40, 220), g = c.createLinearGradient(0, 0, 0, l); g.addColorStop(0, `rgba(74,66,52,${rr(.06, .24)})`); g.addColorStop(1, 'rgba(62,56,46,0)'); c.fillStyle = g; c.fillRect(x, 0, rr(2, 12), l) } const g = c.createLinearGradient(0, z, 0, z * .7); g.addColorStop(0, 'rgba(78,72,54,.34)'); g.addColorStop(1, 'rgba(70,66,50,0)'); c.fillStyle = g; c.fillRect(0, z * .7, w, z * .3) })
  // cửa sổ có song (nền trong suốt), cửa sổ chớp đóng, cửa sổ kính tối
  o(O.song, (w, z) => { c.fillStyle = '#d9d9d4'; for (const x of [0, 60, 120]) c.fillRect(x, 0, 8, z); for (const y of [0, 38, 120]) c.fillRect(0, y, w, 8); c.fillStyle = '#7d858a'; for (let x = 14; x < 124; x += 11) c.fillRect(x, 0, 3.4, z) })
  o(O.so, (w, z) => { nen('#f2f2ee', w, z); c.fillStyle = 'rgba(0,0,0,.5)'; c.fillRect(62, 0, 4, z); for (const x of [10, 72]) for (let y = 12; y < 116; y += 9) { c.fillStyle = 'rgba(0,0,0,.34)'; c.fillRect(x, y, 46, 4) } vien('rgba(0,0,0,.45)', 5, w, z) })
  o(O.kinh, (w, z) => { const g = c.createLinearGradient(0, 0, 0, z); g.addColorStop(0, '#5d6a70'); g.addColorStop(1, '#262b2e'); c.fillStyle = g; c.fillRect(0, 0, w, z); c.fillStyle = 'rgba(255,255,255,.13)'; c.beginPath(); c.moveTo(20, 0); c.lineTo(56, 0); c.lineTo(6, z); c.lineTo(-30, z); c.fill(); c.fillStyle = '#8d8272'; for (let x = 12; x < 128; x += 13) c.fillRect(x, 0, 3, z); c.fillStyle = '#6d4f38'; c.fillRect(60, 0, 8, z); c.fillRect(0, 36, w, 6); vien('#6d4f38', 8, w, z) })
  o(O.cua, (w, z) => { nen('#f0f0ec', w, z); for (const x of [6, 52]) { for (const [y, a] of [[8, 66], [82, 52], [142, 58]]) { c.fillStyle = 'rgba(0,0,0,.16)'; c.fillRect(x, y, 38, a); c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(x + 3, y + 3, 32, a - 6); if (y === 8) { c.fillStyle = '#3c474c'; c.fillRect(x + 4, y + 4, 30, a - 8) } } } c.fillStyle = 'rgba(0,0,0,.55)'; c.fillRect(46, 0, 4, z); c.fillStyle = '#c8a24a'; c.fillRect(40, 104, 5, 12); c.fillRect(51, 104, 5, 12); vien('rgba(0,0,0,.4)', 4, w, z) })
  // lan can con tiện, song rào, cánh cổng sắt (nền trong suốt)
  o(O.lan, (w, z) => { for (let x = 4; x < w; x += 16) { c.fillStyle = '#f0eadb'; c.beginPath(); for (const [a, y] of [[4, 0], [4, 8], [2.4, 14], [5.2, 34], [5, 44], [2.4, 54], [4, 58], [4, 64]]) c.lineTo(x + 4 - a, y); for (const [a, y] of [[4, 64], [4, 58], [2.4, 54], [5, 44], [5.2, 34], [2.4, 14], [4, 8], [4, 0]]) c.lineTo(x + 4 + a, y); c.fill(); c.fillStyle = 'rgba(80,70,50,.25)'; c.fillRect(x + 5, 0, 3, z) } })
  o(O.rao, (w, z) => { c.fillStyle = '#e8ecea'; for (let x = 3; x < w; x += 10.6) { c.fillRect(x, 10, 3.2, z); c.beginPath(); c.moveTo(x - 2, 12); c.lineTo(x + 1.6, 0); c.lineTo(x + 5.2, 12); c.fill() } for (const y of [22, 74, 116]) c.fillRect(0, y, w, 5) })
  o(O.cong, (w, z) => { c.fillStyle = '#eef0f0'; for (let x = 0; x < w; x += 11.4) c.fillRect(x, 6, 3.6, z); c.fillRect(0, 6, 6, z); c.fillRect(w - 6, 6, 6, z); for (const y of [6, 44, 82, 122]) c.fillRect(0, y, w, 5); c.fillRect(0, 86, w, 34); c.strokeStyle = '#eef0f0'; c.lineWidth = 3.6; for (const x of [22, 64, 106]) { c.beginPath(); c.arc(x, 65, 15, 0, 7); c.stroke() } })
  o([864, 0, 128, 128], (w, z) => { nen('#8f867a', w, z); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const v = (i + j) % 2 ? 216 : 238; c.fillStyle = `rgb(${v + rr(-5, 5) | 0},${v - 8},${v - 22})`; c.fillRect(i * 32 + 1, j * 32 + 1, 30, 30) } })
  c.fillStyle = '#fff'; c.fillRect(996, 0, 28, 28)
  const sao = (x, y, R, m) => { c.fillStyle = m; c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? R * .39 : R; c.lineTo(x + q * Math.cos(a), y + q * Math.sin(a)) } c.fill() }
  o(O.co, (w, z) => { nen('#d5161c', w, z); sao(w / 2, z / 2, 20, '#ffe11a') })
  o(O.dongho, (w, z) => { nen('#fff', w, z); c.fillStyle = '#b8202a'; c.beginPath(); c.arc(32, 32, 31, 0, 7); c.fill(); c.fillStyle = '#fdfcf6'; c.beginPath(); c.arc(32, 32, 26, 0, 7); c.fill(); c.fillStyle = '#222'; for (let i = 0; i < 12; i++) c.fillRect(31 + 22 * Math.sin(i * Math.PI / 6), 31 - 22 * Math.cos(i * Math.PI / 6), 2.4, 2.4); c.strokeStyle = '#222'; c.lineCap = 'round'; c.lineWidth = 3; c.beginPath(); c.moveTo(22, 26); c.lineTo(32, 32); c.lineTo(40, 14); c.stroke() })
  // hoa đào phấn: cành và bông
  const canh = (x, y, a, l, n) => { c.strokeStyle = '#d9c9a8'; c.lineWidth = n; c.beginPath(); c.moveTo(x, y); const u = x + l * Math.cos(a), v = y + l * Math.sin(a); c.lineTo(u, v); c.stroke(); for (let i = 0; i < 4; i++) { const t = rr(.3, 1), p = x + (u - x) * t + rr(-6, 6), q = y + (v - y) * t + rr(-6, 6); c.fillStyle = ch(['#ff9fbe', '#ffc4d6', '#ff7ea8']); for (let j = 0; j < 5; j++) { c.beginPath(); c.arc(p + 3.4 * Math.cos(j * 1.26), q + 3.4 * Math.sin(j * 1.26), 2.8, 0, 7); c.fill() } } if (n > 1.2) { canh(u, v, a + rr(.2, .7), l * .66, n * .6); canh(u, v, a - rr(.2, .7), l * .7, n * .6) } }
  const phan = (w, z, m) => { nen(m, w, z); for (let i = 0; i < 70; i++) { c.fillStyle = `rgba(230,240,230,${rr(.01, .05)})`; c.fillRect(r() * w, r() * z, rr(20, 120), rr(3, 12)) } }
  const NET = '"Dancing Script","Noto Serif",cursive'
  o(O.bang12, (w, z) => { phan(w, z, '#1f4a3a'); canh(8, 176, -.75, 48, 4); canh(504, 176, -2.4, 48, 4); chu('Chúc mừng năm mới', w / 2, 52, 330, 44, '#ffe9a8', 'italic 700', '"Noto Serif",serif'); chu('Đinh Mùi 2027', w / 2, 96, 260, 30, '#ffc4d6', '700', '"Noto Serif",serif'); chu('Cả lớp ăn Tết vui, ra Giêng gặp lại!', w / 2, 134, 300, 19, '#f4f6f0', 'italic 500', '"Noto Serif",serif'); vien('#8a5f3a', 9, w, z) })
  o(O.bang1, (w, z) => { phan(w, z, '#214f3e'); c.strokeStyle = 'rgba(255,255,255,.13)'; c.lineWidth = 1; for (let x = 16; x < w; x += 16) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, z); c.stroke() } for (let y = 12; y < z; y += 16) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke() } chu('Tập đọc: Tết đến rồi', w / 2, 34, 300, 26, '#fff', '600', '"Noto Serif",serif'); chu('Em chúc ông bà mạnh khoẻ,', w / 2, 78, 320, 22, '#ffe9a8', 'italic 600', '"Noto Serif",serif'); chu('em chúc bố mẹ vui vẻ.', w / 2, 108, 320, 22, '#ffe9a8', 'italic 600', '"Noto Serif",serif'); // bánh chưng, con dê
    c.fillStyle = '#5f9a4a'; c.fillRect(40, 112, 46, 46); c.strokeStyle = '#f4e9c0'; c.lineWidth = 2.4; for (const q of [55, 71]) { c.beginPath(); c.moveTo(q, 112); c.lineTo(q, 158); c.moveTo(40, q + 72); c.lineTo(86, q + 72); c.stroke() }
    c.strokeStyle = '#fff'; c.lineWidth = 2.6; c.beginPath(); c.ellipse(440, 136, 24, 13, 0, 0, 7); c.moveTo(426, 146); c.lineTo(426, 164); c.moveTo(452, 146); c.lineTo(452, 164); c.moveTo(464, 128); c.lineTo(474, 112); c.ellipse(478, 112, 10, 7, .3, 3.1, 9.4); c.moveTo(476, 105); c.quadraticCurveTo(468, 92, 460, 98); c.moveTo(482, 119); c.lineTo(482, 128); c.stroke(); vien('#9a6b3f', 9, w, z) })
  // chữ cổng, bảng điện tử, băng xanh, khẩu hiệu, băng Tết
  o(O.bienCong, (w, z) => { nen('#ead6ab', w, z); chu('SỞ GIÁO DỤC VÀ ĐÀO TẠO', w / 2, 17, 300, 15, '#8a2a22', '700'); chu('TRƯỜNG THPT NGUYỄN ĐỨC THUẬN', w / 2, 53, 486, 40, '#b8281f', '800') })
  o(O.led, (w, z) => { nen('#0b0e12', w, z); chu('CHÚC MỪNG NĂM MỚI', w / 2, 15, 480, 22, '#48e86c'); chu('XUÂN ĐINH MÙI 2027', w / 2, 38, 480, 21, '#5a8cff'); c.fillStyle = 'rgba(0,0,0,.38)'; for (let x = 0; x < w; x += 3) c.fillRect(x, 0, 1, z); for (let y = 0; y < z; y += 3) c.fillRect(0, y, w, 1) })
  o(O.xanh, (w, z) => { nen('#1f6fc0', w, z); chu('THẦY CÔ VÀ HỌC SINH CHÀO XUÂN ĐINH MÙI', w / 2, 32, 480, 34, '#ffffff'); vien('#d9e8f6', 4, w, z) })
  o(O.tienhoc, (w, z) => { nen('#c4161c', w, z); chu('TIÊN HỌC LỄ  -  HẬU HỌC VĂN', w / 2, 24, 480, 32, '#ffe14d') })
  o(O.thidua, (w, z) => { nen('#c4161c', w, z); chu('THI ĐUA DẠY TỐT  -  HỌC TỐT', w / 2, 24, 480, 32, '#ffe14d') })
  o(O.tet, (w, z) => { const g = c.createLinearGradient(0, 0, w, 0); g.addColorStop(0, '#b80f18'); g.addColorStop(.5, '#e8252b'); g.addColorStop(1, '#b80f18'); c.fillStyle = g; c.fillRect(0, 0, w, z); for (let i = 0; i < 26; i++) { const x = i % 2 ? w - r() * 80 : r() * 80, y = r() * z; c.fillStyle = i % 3 ? '#ffb3cb' : '#ffd23f'; for (let j = 0; j < 5; j++) { c.beginPath(); c.arc(x + 5 * Math.cos(j * 1.26), y + 5 * Math.sin(j * 1.26), 3.6, 0, 7); c.fill() } } chu('MỪNG XUÂN ĐINH MÙI 2027', w / 2, 32, 340, 32, '#ffe25a') })
  // gáy sách
  for (const k of [O.sach, O.sach2]) o(k, (w, z) => { nen('#3a2a1c', w, z); let x = 2; while (x < w - 4) { const a = rr(4, 11), b = rr(40, 60); c.fillStyle = `hsl(${ch([4, 18, 40, 120, 160, 205, 220, 280, 345])},${rr(35, 75)}%,${rr(32, 66)}%)`; c.fillRect(x, z - b, a, b); c.fillStyle = 'rgba(255,255,255,.6)'; c.fillRect(x + 1.5, z - b + 7, a - 3, 3); c.fillRect(x + 1.5, z - 14, a - 3, 2); x += a + .8; if (r() < .06) x += 9 } })
  TEN.forEach((t, i) => o(O.ten(i), (w, z) => { nen('#1f5fa8', w, z); chu(t, w / 2, 19, 114, 20, '#ffffff'); vien('#e8eef6', 3, w, z) }))
  // tranh học sinh vẽ: tám bức
  const T8 = [['#bfe4f5', () => { c.fillStyle = '#7dbb58'; c.fillRect(0, 50, 96, 22); c.fillStyle = '#e8543a'; c.beginPath(); c.moveTo(24, 38); c.lineTo(44, 20); c.lineTo(64, 38); c.fill(); c.fillStyle = '#f6d98a'; c.fillRect(28, 38, 32, 22); c.fillStyle = '#7a4a2a'; c.fillRect(40, 46, 9, 14); c.fillStyle = '#ffcf30'; c.beginPath(); c.arc(80, 14, 9, 0, 7); c.fill() }],
    ['#fdf0f3', () => { c.strokeStyle = '#6a4630'; c.lineWidth = 3; c.beginPath(); c.moveTo(48, 70); c.lineTo(46, 40); c.lineTo(24, 18); c.moveTo(46, 40); c.lineTo(72, 14); c.moveTo(46, 48); c.lineTo(70, 36); c.stroke(); for (let i = 0; i < 26; i++) { c.fillStyle = ch(['#ff7ea8', '#ff9fbe', '#f2557f']); c.beginPath(); c.arc(rr(16, 80), rr(6, 44), 3.4, 0, 7); c.fill() } }],
    ['#fff6d8', () => { c.fillStyle = '#4f9a48'; c.fillRect(26, 18, 40, 40); c.strokeStyle = '#d9e8a0'; c.lineWidth = 3; for (const q of [39, 53]) { c.beginPath(); c.moveTo(q, 18); c.lineTo(q, 58); c.moveTo(26, q - 8); c.lineTo(66, q - 8); c.stroke() } c.fillStyle = '#d8322a'; c.fillRect(72, 28, 14, 30) }],
    ['#cfeaf8', () => { c.fillStyle = '#5f9fd0'; c.fillRect(0, 46, 96, 26); c.fillStyle = '#8a5a34'; c.beginPath(); c.moveTo(18, 44); c.lineTo(78, 44); c.lineTo(66, 56); c.lineTo(30, 56); c.fill(); for (let i = 0; i < 5; i++) { c.fillStyle = ch(['#d8322a', '#f2b020', '#3f7fd0']); c.beginPath(); c.arc(30 + i * 9, 34, 4, 0, 7); c.fill(); c.fillRect(27 + i * 9, 37, 6, 8) } }],
    ['#e8f6d8', () => { c.fillStyle = '#fff'; c.beginPath(); c.ellipse(46, 40, 22, 14, 0, 0, 7); c.fill(); c.beginPath(); c.arc(70, 28, 9, 0, 7); c.fill(); c.strokeStyle = '#555'; c.lineWidth = 2; c.stroke(); c.beginPath(); c.moveTo(70, 19); c.quadraticCurveTo(60, 6, 54, 14); c.moveTo(34, 52); c.lineTo(34, 66); c.moveTo(56, 52); c.lineTo(56, 66); c.stroke() }],
    ['#2a2a5a', () => { for (let i = 0; i < 3; i++) { const x = 20 + i * 28, y = 18 + i % 2 * 12; for (let j = 0; j < 14; j++) { c.strokeStyle = ch(['#ffd23f', '#ff6a5a', '#6ae08a', '#7ac0ff']); c.lineWidth = 1.8; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 13 * Math.cos(j * .45), y + 13 * Math.sin(j * .45)); c.stroke() } } c.fillStyle = '#e8b030'; c.fillRect(8, 56, 80, 12) }],
    ['#fbe6c8', () => { for (let i = 0; i < 4; i++) { const x = 16 + i * 21, k = i < 2 ? 1 : .7; c.fillStyle = '#e8b890'; c.beginPath(); c.arc(x, 62 - 40 * k, 7 * k, 0, 7); c.fill(); c.fillStyle = ['#c22a3a', '#2f7f5a', '#e8a020', '#3f6fc0'][i]; c.beginPath(); c.moveTo(x, 62 - 34 * k); c.lineTo(x + 10 * k, 66); c.lineTo(x - 10 * k, 66); c.fill() } }],
    ['#d8f0f0', () => { c.fillStyle = '#58a848'; c.fillRect(0, 44, 96, 28); c.fillStyle = '#5a5046'; c.beginPath(); c.ellipse(46, 42, 20, 11, 0, 0, 7); c.fill(); c.beginPath(); c.arc(70, 36, 7, 0, 7); c.fill(); c.strokeStyle = '#3a3028'; c.lineWidth = 3; c.beginPath(); c.arc(70, 26, 9, .4, 2.7); c.moveTo(34, 50); c.lineTo(34, 64); c.moveTo(58, 50); c.lineTo(58, 64); c.stroke() }]]
  T8.forEach(([m, f], i) => o(O.tranh(i), (w, z) => { nen(m, w, z); f(); vien('#fff', 5, w, z) }))
  // tám tấm treo tường
  const dong = (n, y, m, a = 14, b = 100) => { c.fillStyle = m; for (let i = 0; i < n; i++) c.fillRect(a, y + i * 8, rr(b * .6, b), 2.6) }
  const A8 = [w => { nen('#f2f5fa', w, 96); chu('BẢNG TUẦN HOÀN', 64, 10, 110, 11, '#1f3f7a'); for (let i = 0; i < 18; i++) for (let j = 0; j < 7; j++) if (j > 2 || i < 2 || i > 12 || j === 0 && i === 17) { c.fillStyle = `hsl(${i * 19},55%,68%)`; c.fillRect(6 + i * 6.5, 20 + j * 10, 5.6, 9) } },
    w => { nen('#fff8e2', w, 96); chu('ENGLISH CORNER', 64, 12, 110, 12, '#b8281f'); dong(8, 26, '#3f6fb0') },
    w => { nen('#eef7ee', w, 96); chu('CÔNG THỨC TOÁN', 64, 12, 110, 12, '#1f6a3a'); chu('a² + b² = c²', 64, 34, 90, 14, '#333', '600'); c.strokeStyle = '#1f6a3a'; c.lineWidth = 2; c.beginPath(); c.moveTo(20, 84); c.lineTo(20, 50); c.lineTo(66, 84); c.closePath(); c.arc(96, 68, 15, 0, 7); c.stroke() },
    w => { nen('#fdf6ea', w, 96); chu('NỘI QUY LỚP HỌC', 64, 12, 112, 12, '#b8281f'); dong(8, 26, '#555') },
    w => { nen('#c4161c', w, 96); chu('NĂM ĐIỀU BÁC HỒ DẠY', 64, 14, 114, 11, '#ffe14d'); dong(5, 32, '#ffe9a8'); dong(2, 76, '#ffe9a8', 30, 60) },
    w => { nen('#fffdf0', w, 96); 'AĂÂBCDĐEÊGHIKLMNOÔƠPQRSTUƯVXY'.split('').forEach((t, i) => chu(t, 12 + i % 7 * 17.4, 14 + (i / 7 | 0) * 18, 16, 15, ['#d8322a', '#2f7fd0', '#3f9a48', '#e08a20'][i % 4])) },
    w => { nen('#e8f4fc', w, 96); for (let i = 0; i < 10; i++) chu(String(i + 1), 16 + i % 5 * 24, 26 + (i / 5 | 0) * 42, 22, 26, ['#d8322a', '#2f7fd0', '#3f9a48', '#e08a20', '#8a4ac0'][i % 5]) },
    w => { nen('#fff', w, 96); c.fillStyle = '#c4161c'; c.fillRect(0, 0, w, 24); chu('THÁNG CHẠP', 64, 12, 110, 14, '#ffe14d'); chu('28', 64, 58, 90, 48, '#c4161c'); chu('TẾT ĐINH MÙI', 64, 88, 100, 10, '#333') }]
  A8.forEach((f, i) => o(O.anh(i), (w, z) => { f(w); vien('rgba(80,60,40,.6)', 3, w, z) }))
  o(O.man, (w, z) => { nen('#15181c', w, z); const g = c.createLinearGradient(0, 0, w, z); g.addColorStop(0, '#28465f'); g.addColorStop(1, '#101820'); c.fillStyle = g; c.fillRect(4, 4, w - 8, z - 10); c.fillStyle = 'rgba(255,255,255,.12)'; c.beginPath(); c.moveTo(60, 4); c.lineTo(84, 4); c.lineTo(44, 58); c.lineTo(20, 58); c.fill() })
  o(O.phim, (w, z) => { nen('#2a2d31', w, z); c.fillStyle = '#4b5057'; for (let j = 0; j < 4; j++) for (let i = 0; i < 15; i++) c.fillRect(3 + i * 6, 3 + j * 7, 5, 5.4) })
  o(O.trong, (w, z) => { nen('#8a2a1c', w, z); c.fillStyle = '#ead9b4'; c.beginPath(); c.arc(32, 32, 29, 0, 7); c.fill(); c.strokeStyle = 'rgba(120,80,40,.5)'; c.lineWidth = 2; for (const q of [10, 20]) { c.beginPath(); c.arc(32, 32, q, 0, 7); c.stroke() } c.fillStyle = 'rgba(110,80,50,.35)'; c.beginPath(); c.arc(32, 32, 9, 0, 7); c.fill() })
  o(O.tin, (w, z) => { nen('#2f6f4f', w, z); chu('BẢNG TIN', w / 2, 14, 200, 18, '#ffe14d'); for (let i = 0; i < 8; i++) { const x = 12 + i % 4 * 60, y = 30 + (i >> 2) * 47; c.fillStyle = ch(['#fffdf4', '#fff3d0', '#e8f2fc', '#fde8ea']); c.fillRect(x, y, 50, 40); c.fillStyle = '#b8281f'; c.fillRect(x + 6, y + 5, 38, 4); c.fillStyle = '#777'; for (let j = 0; j < 4; j++) c.fillRect(x + 6, y + 13 + j * 6, rr(20, 38), 2) } vien('#caa24a', 5, w, z) })
  for (const [k, L] of [[O.doi1, ['Xuân', 'về', 'trường', 'thắm', 'sắc', 'hoa']], [O.doi2, ['Tết', 'đến', 'thầy', 'trò', 'vui', 'vẻ']]]) o(k, (w, z) => { nen('#c4161c', w, z); L.forEach((t, i) => chu(t, w / 2, 18 + i * 24, 34, 15, '#ffe25a', '700', '"Noto Serif",serif')); vien('#f2b830', 3, w, z) })
  o(O.chieu, (w, z) => { nen('#d9b878', w, z); for (let i = 0; i < 32; i++) { c.fillStyle = i % 2 ? 'rgba(150,110,50,.22)' : 'rgba(255,240,200,.2)'; c.fillRect(0, i * 4, w, 2) } c.strokeStyle = '#b8322a'; c.lineWidth = 5; c.strokeRect(8, 8, w - 16, z - 16); c.fillStyle = '#b8322a'; for (const [x, y] of [[34, 34], [94, 34], [34, 94], [94, 94], [64, 64]]) for (let j = 0; j < 6; j++) { c.beginPath(); c.arc(x + 8 * Math.cos(j * 1.05), y + 8 * Math.sin(j * 1.05), 4.4, 0, 7); c.fill() } })
  o([720, 868, 128, 128], (w, z) => { nen('#e9ddc8', w, z); for (let i = 0; i < 46; i++) { c.strokeStyle = `rgba(120,80,40,${rr(.06, .22)})`; c.lineWidth = rr(1, 3.4); const y = r() * z; c.beginPath(); c.moveTo(0, y); c.bezierCurveTo(40, y + rr(-6, 6), 90, y + rr(-6, 6), w, y + rr(-5, 5)); c.stroke() } })
  o(O.la, (w, z) => { for (let i = 0; i < 90; i++) { const a = r() * 7, q = Math.sqrt(r()) * 44; c.save(); c.translate(64 + q * Math.cos(a), 64 + q * Math.sin(a)); c.rotate(a + rr(-.6, .6)); c.fillStyle = ch(['#e4f0d0', '#c6dba8', '#a9c98a', '#f0f6e0']); c.beginPath(); c.ellipse(0, 0, 13, 5, 0, 0, 7); c.fill(); c.restore() } })
  o(O.ong, (w, z) => { for (let i = 0; i < w; i++) { const v = 190 + 50 * Math.sin(i / w * 12 * Math.PI) | 0; c.fillStyle = `rgb(${v},${v},${v})`; c.fillRect(i, 0, 1, z) } })
}
// vật liệu dùng tấm ảnh trên; kênh alpha của màu đỉnh ghi độ tự sáng ban đêm. Đếm số khu đang mượn, hết thì bỏ ảnh
export const uDemT = { value: 0 }
let vl = null, muon = 0
export const muonVan = () => {
  muon++
  if (vl) return vl
  const c = document.createElement('canvas'); c.width = c.height = 1024; veVan(c.getContext('2d'))
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; t.userData.chung = true
  t.onUpdate = () => { c.width = c.height = 1 } // đã chuyển sang card hình thì bỏ bản vẽ trong máy
  vl = new T.MeshStandardMaterial({ map: t, vertexColors: true, roughness: .84, side: 2, alphaTest: .5 }); vl.color.setScalar(2); vl.userData.chung = true
  vl.onBeforeCompile = s => { s.uniforms.uDemT = uDemT; s.fragmentShader = 'uniform float uDemT;\n' + s.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance+=diffuseColor.rgb*(1.-vColor.a)*2.5*uDemT;') }
  return vl
}
export const traVan = () => { if (--muon > 0 || !vl) return; muon = 0; vl.map.dispose(); vl.dispose(); vl = null }

// ===== gom khối: mỗi vật liệu một lưới có chỉ số =====
const MAU = new Map(), mau = m => { let c = MAU.get(m); if (!c) MAU.set(m, c = new T.Color(m)); return c }
const _p = V(0, 0, 0), _a = V(0, 0, 0), _b = V(0, 0, 0), _n = V(0, 0, 0)
export class Xay {
  constructor() { this.K = {}; this.M = new T.Matrix4(); this.N = new T.Matrix3() }
  dat(m) { this.M = m.clone(); this.N.getNormalMatrix(this.M); return this }
  kho(k) { return this.K[k] || (this.K[k] = { p: [], n: [], c: [], u: [], i: [] }) }
  dinh(o, p, n, c, u, v, s) { _p.set(p[0], p[1], p[2]).applyMatrix4(this.M); o.p.push(_p.x, _p.y, _p.z); o.n.push(n.x, n.y, n.z); o.c.push(c.r, c.g, c.b, 1 - s * .4); o.u.push(u, v); return o.p.length / 3 - 1 }
  // mặt bốn góc: trái dưới, phải dưới, phải trên, trái trên khi nhìn từ phía trước; k = 'at' thì lấy ô ảnh o, còn lại là vật liệu làng trải theo mét
  q(k, a, b, c, d, m = '#ffffff', o = O.trang, s = 0) {
    const g = this.kho(k), co = mau(m)
    _a.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]); _b.set(d[0] - a[0], d[1] - a[1], d[2] - a[2]); if (_b.lengthSq() < 1e-9) _b.set(c[0] - a[0], c[1] - a[1], c[2] - a[2])
    _n.crossVectors(_a, _b).normalize(); const n = _n.clone().applyMatrix3(this.N).normalize(), P = [a, b, c, d]; let U
    if (k === 'at') { const e = .5, x0 = (o[0] + e) / 1024, x1 = (o[0] + o[2] - e) / 1024, y0 = 1 - (o[1] + o[3] - e) / 1024, y1 = 1 - (o[1] + e) / 1024; U = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]] }
    else { const z = 1 / (D.M[k].userData.sz || 1), x = _a.clone().normalize(), y = V(0, 0, 0).crossVectors(_n, x); U = P.map(p => [(p[0] * x.x + p[1] * x.y + p[2] * x.z) * z, (p[0] * y.x + p[1] * y.y + p[2] * y.z) * z]) }
    const i = P.map((p, j) => this.dinh(g, p, n, co, U[j][0], U[j][1], s)); g.i.push(i[0], i[1], i[2], i[0], i[2], i[3])
  }
  // khối hộp; bo: mặt bỏ đi trong t(+z) s(-z) p(+x) q(-x) n(trên) d(dưới)
  hop(k, x0, x1, y0, y1, z0, z1, m, { o, bo = '', s = 0 } = {}) {
    const f = (e, a, b, c, d) => bo.includes(e) || this.q(k, a, b, c, d, m, o, s)
    f('t', [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); f('s', [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0])
    f('p', [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); f('q', [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0])
    f('n', [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); f('d', [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1])
  }
  // tấm dán: mặt quay về h = '+z' '-z' '+x' '-x' '+y'
  tam(o, h, x, y, z, w, c, m = '#ffffff', s = 0, k = 'at') {
    const a = w / 2, b = c / 2
    if (h === '+z') this.q(k, [x - a, y - b, z], [x + a, y - b, z], [x + a, y + b, z], [x - a, y + b, z], m, o, s)
    else if (h === '-z') this.q(k, [x + a, y - b, z], [x - a, y - b, z], [x - a, y + b, z], [x + a, y + b, z], m, o, s)
    else if (h === '+x') this.q(k, [x, y - b, z + a], [x, y - b, z - a], [x, y + b, z - a], [x, y + b, z + a], m, o, s)
    else if (h === '-x') this.q(k, [x, y - b, z - a], [x, y - b, z + a], [x, y + b, z + a], [x, y + b, z - a], m, o, s)
    else this.q(k, [x - a, y, z + b], [x + a, y, z + b], [x + a, y, z - b], [x - a, y, z - b], m, o, s)
  }
  // ống tròn, mặt mượt
  ong(k, A, B, r1, r2, m, n = 6, s = 0, nap = true) {
    const g = this.kho(k), co = mau(m), a = V(...A), b = V(...B), d = b.clone().sub(a).normalize(), x = Math.abs(d.y) > .9 ? V(1, 0, 0) : V(0, 1, 0), e = V(0, 0, 0).crossVectors(d, x).normalize(), f = V(0, 0, 0).crossVectors(d, e), w = (O.trang[0] + 4) / 1024, h = 1 - (O.trang[1] + 4) / 1024, t = []
    for (let i = 0; i <= n; i++) { const q = i / n * 2 * Math.PI, u = e.clone().multiplyScalar(Math.cos(q)).addScaledVector(f, Math.sin(q)), nn = u.clone().applyMatrix3(this.N).normalize(); t.push([this.dinh(g, [a.x + u.x * r1, a.y + u.y * r1, a.z + u.z * r1], nn, co, w, h, s), this.dinh(g, [b.x + u.x * r2, b.y + u.y * r2, b.z + u.z * r2], nn, co, w, h, s)]) }
    for (let i = 0; i < n; i++) g.i.push(t[i][0], t[i][1], t[i + 1][1], t[i][0], t[i + 1][1], t[i + 1][0])
    if (nap && r2 > .02) { const nn = d.clone().applyMatrix3(this.N).normalize(), c = this.dinh(g, B, nn, co, w, h, s), v = []; for (let i = 0; i <= n; i++) { const q = i / n * 2 * Math.PI; v.push(this.dinh(g, [b.x + (e.x * Math.cos(q) + f.x * Math.sin(q)) * r2, b.y + (e.y * Math.cos(q) + f.y * Math.sin(q)) * r2, b.z + (e.z * Math.cos(q) + f.z * Math.sin(q)) * r2], nn, co, w, h, s)) } for (let i = 0; i < n; i++) g.i.push(c, v[i + 1], v[i]) }
  }
  // mái bốn dốc (hoi: hai đầu hồi đứng) phủ chữ nhật x0..x1, z0..z1, chân mái cao y, đỉnh cao thêm h
  mai(k, x0, x1, z0, z1, y, h, m, hoi, mHoi) {
    const zm = (z0 + z1) / 2, dai = x1 - x0 >= z1 - z0, u = hoi ? 0 : Math.min((z1 - z0) / 2, (x1 - x0) / 2)
    if (dai) { const a = x0 + u, b = x1 - u, t = y + h; this.q(k, [x0, y, z1], [x1, y, z1], [b, t, zm], [a, t, zm], m); this.q(k, [x1, y, z0], [x0, y, z0], [a, t, zm], [b, t, zm], m)
      if (hoi) { this.q('at', [x1, y, z1], [x1, y, z0], [x1, t, zm], [x1, t, zm], mHoi, O.voi); this.q('at', [x0, y, z0], [x0, y, z1], [x0, t, zm], [x0, t, zm], mHoi, O.voi) } else { this.q(k, [x1, y, z1], [x1, y, z0], [b, t, zm], [b, t, zm], m); this.q(k, [x0, y, z0], [x0, y, z1], [a, t, zm], [a, t, zm], m) } }
    else { const xm = (x0 + x1) / 2, a = z0 + u, b = z1 - u, t = y + h; this.q(k, [x1, y, z1], [x1, y, z0], [xm, t, a], [xm, t, b], m); this.q(k, [x0, y, z0], [x0, y, z1], [xm, t, b], [xm, t, a], m)
      if (hoi) { this.q('at', [x0, y, z1], [x1, y, z1], [xm, t, z1], [xm, t, z1], mHoi, O.voi); this.q('at', [x1, y, z0], [x0, y, z0], [xm, t, z0], [xm, t, z0], mHoi, O.voi) } else { this.q(k, [x0, y, z1], [x1, y, z1], [xm, t, b], [xm, t, b], m); this.q(k, [x1, y, z0], [x0, y, z0], [xm, t, a], [xm, t, a], m) } }
  }
  hinh(k) {
    const o = this.K[k], n = o.p.length / 3, g = new T.BufferGeometry(), N = new Int8Array(n * 4), C = new Uint16Array(n * 4)
    for (let i = 0; i < n; i++) { for (let j = 0; j < 3; j++) { N[i * 4 + j] = o.n[i * 3 + j] * 127; C[i * 4 + j] = Math.min(65535, o.c[i * 4 + j] * .5 * 65535) } C[i * 4 + 3] = o.c[i * 4 + 3] * 65535 }
    g.setAttribute('position', new T.BufferAttribute(new Float32Array(o.p), 3)); g.setAttribute('normal', new T.BufferAttribute(N, 4, true)); g.setAttribute('color', new T.BufferAttribute(C, 4, true)); g.setAttribute('uv', new T.BufferAttribute(new Float32Array(o.u), 2))
    g.setIndex(new T.BufferAttribute(n > 65535 ? new Uint32Array(o.i) : new Uint16Array(o.i), 1)); g.computeBoundingSphere(); this.K[k] = null
    return g
  }
  // đưa hết vào nhóm G; at: vật liệu ảnh chung
  ra(G, at, bong = true) {
    for (const k of Object.keys(this.K)) {
      if (!this.K[k]) continue
      const g = this.hinh(k), m = new T.Mesh(g, k === 'at' ? at : D.M[k])
      for (const a of [...Object.values(g.attributes), g.index]) a.onUpload(function () { this.array = null })
      m.castShadow = bong; m.receiveShadow = true; m.userData.khongChan = true; m.matrixAutoUpdate = false; G.add(m)
    }
    this.K = {}
  }
}
// nhân bản một hình ở nhiều chỗ
export const nhanRa = (G, g, m, L, { bong = false, mau: mu = false } = {}) => {
  if (!L.length) return null
  const n = new T.InstancedMesh(g, m, L.length); L.forEach((x, i) => { n.setMatrixAt(i, x); if (mu) n.setColorAt(i, x.mau || mau('#ffffff')) })
  n.computeBoundingSphere(); n.castShadow = bong; n.receiveShadow = true; n.userData.khongChan = true; G.add(n); return n
}

// ===== lối đi nhiều tầng: S là khung của trường (x, z cục bộ), hop = [x0, z0, x1, z1] cục bộ =====
const BK = .3
export class LoiDi {
  constructor(S, hop) { this.S = S; this.N = S.clone().invert(); this.hop = hop; this.sanDs = []; this.o = new Map(); this.may = []; this.nguong = 9e9; this.xong = false; this.ten = null }
  // dựng lại từ đầu mỗi lần khu hiện lại
  xoa() { this.sanDs = []; this.o.clear(); this.may = [] }
  // vật khai trong lúc this.ten đang đặt thì gỡ được riêng
  bo(ten) { for (const [k, l] of this.o) this.o.set(k, l.filter(r => r[5] !== ten)) }
  // tầng đang đứng suy từ độ cao chân
  tang() { const D0 = window.LANG && window.LANG.DTD; return D0 && D0.S.y > this.nguong ? 1 : 0 }
  ve(x, z) { const e = this.N.elements; return [e[0] * x + e[8] * z + e[12], e[2] * x + e[10] * z + e[14]] }
  khung4(m, x0, z0, x1, z1) { const a = V(x0, 0, z0).applyMatrix4(m), b = V(x1, 0, z1).applyMatrix4(m); return [Math.min(a.x, b.x), Math.min(a.z, b.z), Math.max(a.x, b.x), Math.max(a.z, b.z)] }
  // vật chặn: tầng t (-1 mọi tầng)
  can(t, m, x0, z0, x1, z1) { const r = this.khung4(m, x0, z0, x1, z1); r.push(t, this.ten); for (let i = Math.floor((r[0] - BK) / 4); i <= (r[2] + BK) / 4; i++) for (let j = Math.floor((r[1] - BK) / 4); j <= (r[3] + BK) / 4; j++) { const k = i * 1000 + j; this.o.has(k) || this.o.set(k, []); this.o.get(k).push(r) } }
  tron(x, z, r) { this.can(-1, new T.Matrix4(), x - r * .8, z - r * .8, x + r * .8, z + r * .8) }
  // sàn: cao(x, z cục bộ của m, tầng) trả độ cao; khai sau thắng khai trước
  san(m, x0, z0, x1, z1, cao) { this.sanDs.push({ r: this.khung4(m, x0, z0, x1, z1), n: m.clone().invert(), cao: typeof cao === 'function' ? cao : () => cao }) }
  // vách chặn máy quay phía sau lưng
  vach(m, x0, z0, x1, z1) { this.may.push([V(x0, 0, z0).applyMatrix4(m).applyMatrix4(this.S), V(x1, 0, z1).applyMatrix4(m).applyMatrix4(this.S)]) }
  cao(x, z) {
    const [a, b] = this.ve(x, z)
    for (let i = this.sanDs.length - 1; i >= 0; i--) { const { r, n, cao } = this.sanDs[i]; if (a < r[0] || a > r[2] || b < r[1] || b > r[3]) continue; const e = n.elements; return cao(e[0] * a + e[8] * b + e[12], e[2] * a + e[10] * b + e[14], this.tang()) }
    return null
  }
  cam(x, z) {
    const [a, b] = this.ve(x, z), h = this.hop; if (a < h[0] || a > h[2] || b < h[1] || b > h[3]) return false
    const l = this.o.get(Math.floor(a / 4) * 1000 + Math.floor(b / 4)); if (!l) return false
    const t = this.tang()
    for (const r of l) { if (r[4] >= 0 && r[4] !== t) continue; const dx = Math.max(r[0] - a, 0, a - r[2]), dz = Math.max(r[1] - b, 0, b - r[3]); if (dx * dx + dz * dz < BK * BK) return true }
    return false
  }
  bao() { const h = this.hop, P = [[h[0], h[1]], [h[2], h[1]], [h[2], h[3]], [h[0], h[3]]].map(([x, z]) => V(x, 0, z).applyMatrix4(this.S)); return [Math.min(...P.map(p => p.x)), Math.min(...P.map(p => p.z)), Math.max(...P.map(p => p.x)), Math.max(...P.map(p => p.z))] }
  // khai sàn ngay lúc nạp; tường và vách máy quay khai khi khu dựng lần đầu
  khaiSan() { const [x0, z0, x1, z1] = this.bao(); NEN.push({ x0, z0, x1, z1, loai: 'gach', cao: (x, z) => this.cao(x, z) }) }
  khaiTuong() {
    if (this.xong) return; this.xong = true
    const DT = window.LANG.DTD; DT.CAM.push((x, z) => this.cam(x, z))
    const p = []; for (const [a, b] of this.may) { const y0 = 2.25, y1 = 2.9; p.push(a.x, y0, a.z, b.x, y0, b.z, b.x, y1, b.z, a.x, y0, a.z, b.x, y1, b.z, a.x, y1, a.z) }
    if (p.length) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); DT.quetHinh(new T.Mesh(g)) } this.may = []
  }
}

// ===== tường có lỗ cửa: x0..x1, y0..y1, mặt ngoài ở z, dày d về phía -z =====
// lo: [{a,b,y0,y1}] xếp theo x; mn, mt: màu ngoài, trong; mc: màu chân tường trong tới cao yc
export const tuongLo = (X, x0, x1, y0, y1, z, d, lo, mn, mt, mc, yc, s = 0, on = O.voi) => {
  const manh = (a, b, c, e) => { if (b - a < .01 || e - c < .01) return; X.q('at', [a, c, z], [b, c, z], [b, e, z], [a, e, z], mn, on); const g = Math.max(c, Math.min(e, yc)); if (g > c) X.q('at', [b, c, z - d], [a, c, z - d], [a, g, z - d], [b, g, z - d], mc, O.voi, s); if (e > g) X.q('at', [b, g, z - d], [a, g, z - d], [a, e, z - d], [b, e, z - d], mt, O.voi, s) }
  let x = x0
  for (const l of lo) {
    manh(x, l.a, y0, y1); manh(l.a, l.b, y0, l.y0); manh(l.a, l.b, l.y1, y1); x = l.b
    X.q('at', [l.a, l.y0, z], [l.a, l.y0, z - d], [l.a, l.y1, z - d], [l.a, l.y1, z], mt, O.voi); X.q('at', [l.b, l.y0, z - d], [l.b, l.y0, z], [l.b, l.y1, z], [l.b, l.y1, z - d], mt, O.voi)
    X.q('at', [l.a, l.y1, z - d], [l.b, l.y1, z - d], [l.b, l.y1, z], [l.a, l.y1, z], mt, O.voi); if (l.y0 > y0 + .02) X.q('at', [l.a, l.y0, z], [l.b, l.y0, z], [l.b, l.y0, z - d], [l.a, l.y0, z - d], mt, O.voi)
  }
  manh(x, x1, y0, y1)
}

// ===== dãy lớp có hành lang =====
// Khung cục bộ của m: x dọc nhà 0..n*bw, mặt tường phòng ở z = 0 (phòng về -z), hành lang 0..hl về phía +z.
// c: {n,bw,sau,hl,h,tang,y0, tuong,cot,cua,san, vom, mai:'hoi'|'don'|'bang', mauMai,cMai, thang:[ô], mo:[{t,i,ten,trong(R)}], len:tầng đi được, cuLung, nho:[ô nhô ra], daNho}
export const matNha = (hx, hz, x, z) => new T.Matrix4().makeBasis(V(hz, 0, -hx), V(0, 1, 0), V(hx, 0, hz)).setPosition(x, 0, z)
export function* dayNha(X, L, m, c) {
  const { n, bw, sau, hl, h, tang, y0 } = c, D1 = n * bw, S = L.S.clone().multiply(m), tc = h - .14, mT = c.tuong, mC = c.cot, nho = new Set(c.nho || []), dn = c.daNho || 1.3, thang = new Set(c.thang || []), Y = t => y0 + t * h
  const mo = new Map(); for (const p of c.mo || []) mo.set(p.t + ',' + p.i, p)
  const trongMo = (t, i) => mo.get(t + ',' + i) || mo.get(t + ',' + (i - 1))
  const vach = (t, a, b, e, f) => L.can(t, m, a, b, e, f), len = c.len || 1
  X.dat(S)
  // sàn đi được và tường chặn chung
  L.san(m, 0, -sau, D1, hl, (x, z, t) => t && len > 1 ? Y(1) : y0)
  for (const i of nho) L.san(m, i * bw, hl, (i + 1) * bw, hl + dn, (x, z, t) => t && len > 1 ? Y(1) : y0)
  if (len > 1) L.nguong = Math.min(L.nguong, y0 + h * .7)
  vach(-1, 0, -sau, D1, -sau + .2); L.vach(m, 0, -sau, D1, -sau); L.vach(m, 0, -sau, 0, 0); L.vach(m, D1, -sau, D1, 0)
  for (let t = 0; t < tang; t++) {
    const y = Y(t), di = t < len
    // sàn hành lang
    if (t) X.hop('at', -.15, D1 + .15, y - .14, y, 0, hl + .06, c.san || '#d8d0bd', { o: O.trang, bo: 'sn' }); else { X.q('at', [0, 0, hl + .06], [D1, 0, hl + .06], [D1, y, hl + .06], [0, y, hl + .06], '#a65a48', O.trang); for (const q of [0, D1]) X.q('at', q ? [q, 0, hl] : [q, 0, -sau], q ? [q, 0, -sau] : [q, 0, hl], q ? [q, y, -sau] : [q, y, hl], q ? [q, y, hl] : [q, y, -sau], '#a65a48', O.trang); X.q('at', [0, 0, hl + .4], [D1, 0, hl + .4], [D1, y * .5, hl + .4], [0, y * .5, hl + .4], '#a65a48', O.trang); X.q('at', [0, y * .5, hl + .4], [D1, y * .5, hl + .4], [D1, y * .5, hl + .06], [0, y * .5, hl + .06], '#c08a74', O.trang) }
    for (let i = 0; i < n; i++) X.q('at', [i * bw, y + .005, hl], [(i + 1) * bw, y + .005, hl], [(i + 1) * bw, y + .005, 0], [i * bw, y + .005, 0], '#d9b9a0', O.gach)
    // cột, vòm, lan can
    const zc = hl - .16
    for (let i = 0; i <= n; i++) { X.hop('at', i * bw - .16, i * bw + .16, y, y + tc, zc - .16, zc + .16, mC, { o: O.voi, bo: 'nd' }); if (di) vach(t, i * bw - .16, zc - .16, i * bw + .16, zc + .16) }
    const vomBac = (a, b, z, mt = mC) => { // dầm hoặc vòm cung giữa hai cột
      if (!c.vom) { X.hop('at', a, b, y + tc - .34, y + tc, z - .12, z + .12, mt, { o: O.voi, bo: 'pq' }); return }
      const N = 8, ya = y + tc - 1.05, R = y + tc - .3, xm = (a + b) / 2, rx = (b - a) / 2, f = i => { const u = -1 + 2 * i / N; return [xm + rx * u, ya + (R - ya) * Math.sqrt(Math.max(0, 1 - u * u))] }
      for (let i = 0; i < N; i++) { const [p, q] = f(i), [r, s] = f(i + 1); X.q('at', [p, q, z + .13], [r, s, z + .13], [r, y + tc, z + .13], [p, y + tc, z + .13], mt, O.voi); X.q('at', [r, s, z - .13], [p, q, z - .13], [p, y + tc, z - .13], [r, y + tc, z - .13], mt, O.voi); X.q('at', [p, q, z - .13], [r, s, z - .13], [r, s, z + .13], [p, q, z + .13], c.san || '#d8d0bd', O.trang) }
    }
    const canDoc = (a, b, z) => { X.hop('at', a, b, y, y + .16, z - .07, z + .07, mT, { o: O.voi, bo: 'd' }); const k = Math.max(1, Math.round((b - a) / 1.9)); for (let j = 0; j < k; j++) X.q('at', [a + (b - a) * j / k, y + .16, z], [a + (b - a) * (j + 1) / k, y + .16, z], [a + (b - a) * (j + 1) / k, y + .86, z], [a + (b - a) * j / k, y + .86, z], c.lan || '#f1e6c8', O.lan); X.hop('at', a, b, y + .86, y + .97, z - .09, z + .09, c.lan || '#efe4c6', { o: O.trang }); if (di) vach(t, a, z - .06, b, z + .06) }
    const canNgang = (x, a, b) => { X.hop('at', x - .07, x + .07, y, y + .16, a, b, mT, { o: O.voi, bo: 'd' }); X.q('at', [x, y + .16, b], [x, y + .16, a], [x, y + .86, a], [x, y + .86, b], c.lan || '#f1e6c8', O.lan); X.hop('at', x - .09, x + .09, y + .86, y + .97, a, b, c.lan || '#efe4c6', { o: O.trang }); if (di) vach(t, x - .06, a, x + .06, b) }
    for (let i = 0; i < n; i++) {
      const a = i * bw + .16, b = (i + 1) * bw - .16
      if (nho.has(i)) { // ô nhô ra trước như tháp cầu thang
        const z2 = hl + dn - .2; for (const x of [i * bw, (i + 1) * bw]) { X.hop('at', x - .24, x + .24, t ? y : 0, y + tc + .14, z2 - .24, z2 + .24, mC, { o: O.voi, bo: 'nd' }); if (di) vach(t, x - .24, z2 - .24, x + .24, z2 + .24) }
        if (t) X.hop('at', i * bw - .2, (i + 1) * bw + .2, y - .14, y, hl, hl + dn, c.san || '#d8d0bd', { o: O.trang, bo: 's' }); else X.hop('at', i * bw - .2, (i + 1) * bw + .2, 0, y, hl, hl + dn, '#a65a48', { o: O.trang, bo: 'sd' })
        X.q('at', [i * bw, y + .006, hl + dn], [(i + 1) * bw, y + .006, hl + dn], [(i + 1) * bw, y + .006, hl], [i * bw, y + .006, hl], '#d9b9a0', O.gach)
        vomBac(i * bw + .24, (i + 1) * bw - .24, z2); if (t) { canDoc(i * bw + .24, (i + 1) * bw - .24, z2); canNgang(i * bw, hl, z2); canNgang((i + 1) * bw, hl, z2) }
        continue
      }
      vomBac(a, b, zc); if (t) canDoc(a, b, zc)
    }
    if (t) { canNgang(0, .05, zc); canNgang(D1, .05, zc) }
    // tường lưng, hai đầu hồi, cửa sổ lưng
    const mL = c.cuLung ? O.voiCu : O.voi
    for (let i = 0; i < n; i++) {
      const a = i * bw, b = a + bw
      if (!trongMo(t, i)) X.q('at', [b, t ? y - .14 : 0, -sau], [a, t ? y - .14 : 0, -sau], [a, y + tc, -sau], [b, y + tc, -sau], mT, mL)
      else if (t) X.q('at', [b, y - .14, -sau], [a, y - .14, -sau], [a, y, -sau], [b, y, -sau], mT, mL); else X.q('at', [b, 0, -sau], [a, 0, -sau], [a, y, -sau], [b, y, -sau], mT, mL)
      if (!trongMo(t, i)) { const k = c.soLung || 1; for (let j = 0; j < k; j++) { const x = a + bw * (j + .5) / k; X.tam(O.kinh, '-z', x, y + 1.75, -sau - .03, 1.45, 1.5, '#ffffff', .12); X.hop('at', x - .85, x + .85, y + 2.52, y + 2.6, -sau - .34, -sau, mC, { o: O.trang, bo: 't' }) } }
    }
    for (const [x, d] of [[0, '-x'], [D1, '+x']]) { const y1 = t ? y - .14 : 0; X.tam(mL, d, x, (y1 + y + tc) / 2, -sau / 2, sau, y + tc - y1, mT) }
    yield
    // mặt tường phía hành lang
    for (let i = 0; i < n; i++) {
      const a = i * bw, b = a + bw
      if (thang.has(i)) continue
      const p = trongMo(t, i)
      if (p) { if (p.i === i) yield* phongMo(X, L, m, c, p, y, a, S); continue }
      if (di) vach(t, a, -sau, b, 0)
      L.vach(m, a, 0, b, 0)
      X.q('at', [a, y, 0], [b, y, 0], [b, y + tc, 0], [a, y + tc, 0], mT, O.voi); X.q('at', [a, y, .012], [b, y, .012], [b, y + .5, .012], [a, y + .5, .012], c.chan || '#c9a25c', O.voi)
      if (i % 2 === 0) { X.tam(O.cua, '+z', a + 1.0, y + 1.2, .03, 1.15, 2.4, c.cua); X.tam(O.so, '+z', a + bw - 1.05, y + 1.7, .03, 1.35, 1.45, c.cua) } else for (const u of [.27, .73]) X.tam(O.so, '+z', a + bw * u, y + 1.7, .03, 1.35, 1.45, c.cua)
    }
    for (const i of thang) thangNha(X, L, m, c, i, t)
    // trần hành lang và tầng trên cùng
    if (t === tang - 1) X.q('at', [0, y + tc, -sau], [D1, y + tc, -sau], [D1, y + tc, hl], [0, y + tc, hl], '#ece6d6', O.trang)
    yield
  }
  // mái
  const yt = Y(tang), e = c.duMai ?? .55
  if (c.mai === 'bang') { X.hop('at', -e, D1 + e, yt - .14, yt + .12, -sau - e, hl + e, c.san || '#e6dcc4', { o: O.trang }); X.hop('at', -.1, D1 + .1, yt + .12, yt + .75, -sau, -sau + .14, mT, { o: O.voi, bo: 'd' }); X.hop('at', -.1, D1 + .1, yt + .12, yt + .75, hl - .14, hl, mT, { o: O.voi, bo: 'd' }); for (const x of [-.1, D1 - .04]) X.hop('at', x, x + .14, yt + .12, yt + .75, -sau, hl, mT, { o: O.voi, bo: 'd' }) }
  else {
    X.hop('at', -e, D1 + e, yt - .14, yt + .16, -sau - e, hl + e, c.gio || '#e3d3a6', { o: O.trang }) // sê nô
    X.mai('ngoi', -e + .1, D1 + e - .1, -sau - e + .1, hl + e - .1, yt + .16, c.cMai || 2.1, c.mauMai, c.mai === 'hoi', mT)
    for (const i of nho) { const a = i * bw - .5, b = (i + 1) * bw + .5, zf = hl + dn + .3; X.hop('at', a, b, yt - .14, yt + .5, hl, zf, mC, { o: O.voi }); X.q('ngoi', [b, yt + .5, zf], [b, yt + .5, hl - 1.6], [(a + b) / 2, yt + 1.7, hl - 1.6], [(a + b) / 2, yt + 1.7, zf], c.mauMai); X.q('ngoi', [a, yt + .5, hl - 1.6], [a, yt + .5, zf], [(a + b) / 2, yt + 1.7, zf], [(a + b) / 2, yt + 1.7, hl - 1.6], c.mauMai); X.q('at', [a, yt + .5, zf - .1], [b, yt + .5, zf - .1], [(a + b) / 2, yt + 1.7, zf - .1], [(a + b) / 2, yt + 1.7, zf - .1], mT, O.voi) }
    for (const x of c.chuong || []) { const z = -sau - e + 1.9, yy = yt + .16 + (c.cMai || 2.1) * .36; X.hop('at', x - .5, x + .5, yy - .3, yy + .35, z - .9, z + .6, '#c9a884', { o: O.voi, bo: 'nd' }); X.q('ngoi', [x + .75, yy + .3, z + .9], [x + .75, yy + .3, z - 1.05], [x, yy + .85, z - 1.05], [x, yy + .85, z + .9], c.mauMai); X.q('ngoi', [x - .75, yy + .3, z - 1.05], [x - .75, yy + .3, z + .9], [x, yy + .85, z + .9], [x, yy + .85, z - 1.05], c.mauMai) }
  }
  yield
}
// phòng mở cửa vào được, rộng hai ô: tường có lỗ cửa, sàn, trần, vách; đồ đạc do p.trong lo ở khu bên trong
export const CUA = { a: .75, b: 2.05, cao: 2.4 }
function* phongMo(X, L, m, c, p, y, x0, S) {
  const { bw, sau, h } = c, w = bw * 2, x1 = x0 + w, y1 = y + h - .14, t = p.t, mT = c.tuong, mt = p.mau || '#f3ecd4', mc = p.chan || '#8fb59a', s = .5, cw = Math.min(1.6, (w - 3.4) / 2)
  const so = [w - 2 * cw - .75, w - cw - .35].map(a => ({ a: x0 + a, b: x0 + a + cw, y0: y + .95, y1: y + 2.4 }))
  tuongLo(X, x0, x1, y, y1, 0, .2, [{ a: x0 + CUA.a, b: x0 + CUA.b, y0: y, y1: y + CUA.cao }, ...so], mT, mt, mc, y + .95, s)
  const sl = [.18, .5, .82].map(u => ({ a: x0 + w * u - .75, b: x0 + w * u + .75, y0: y + .95, y1: y + 2.4 }))
  X.dat(S.clone().multiply(new T.Matrix4().makeRotationY(Math.PI).setPosition(x0 + x1, 0, -sau))); tuongLo(X, x0, x1, y, y1, 0, .2, sl, mT, mt, mc, y + .95, s, c.cuLung ? O.voiCu : O.voi); X.dat(S)
  for (const l of so) { X.tam(O.song, '+z', (l.a + l.b) / 2, y + 1.675, -.1, l.b - l.a, 1.45, '#e8e6dc'); for (const [x, u] of [[l.a - .36, 1], [l.b + .36, -1]]) X.tam(O.so, '+z', x, y + 1.675, .05, .7, 1.45, c.cua) }
  for (const l of sl) { X.tam(O.song, '-z', (l.a + l.b) / 2, y + 1.675, -sau + .1, 1.5, 1.45, '#e8e6dc'); for (const x of [l.a - .3, l.b + .3]) X.tam(O.so, '-z', x, y + 1.675, -sau - .04, .56, 1.45, c.cua) }
  // vách hai bên, sàn, trần
  for (const [x, d] of [[x0 + .1, '+x'], [x1 - .1, '-x']]) { X.tam(O.voi, d, x, y + .475, -sau / 2, sau, .95, mc, s); X.tam(O.voi, d, x, (y + .95 + y1) / 2, -sau / 2, sau, y1 - y - .95, mt, s) }
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const a = x0 + w * i / 4, b = x0 + w * (i + 1) / 4, u = -sau * j / 4, v = -sau * (j + 1) / 4; X.q('at', [a, y + .006, u], [b, y + .006, u], [b, y + .006, v], [a, y + .006, v], '#e6d8c0', O.gach, .4) }
  X.q('at', [x0, y1, -sau], [x1, y1, -sau], [x1, y1, 0], [x0, y1, 0], '#f4f1e8', O.trang, s)
  // hai cánh cửa mở áp vào tường phía trong, biển tên phòng
  for (const x of [x0 + CUA.a - .32, x0 + CUA.b + .32]) X.tam([O.cua[0], O.cua[1], 48, 208], '-z', x, y + 1.19, -.225, .62, 2.36, c.cua)
  X.hop('at', x0 + (CUA.a + CUA.b) / 2 - .5, x0 + (CUA.a + CUA.b) / 2 + .5, y + 2.52, y + 2.8, .01, .05, '#1f5fa8', { bo: 's' }); X.tam(O.ten(p.ten), '+z', x0 + (CUA.a + CUA.b) / 2, y + 2.66, .055, .98, .26, '#ffffff', .3)
  const v = (a, b, e, f) => L.can(t, m, a, b, e, f)
  v(x0, -.2, x0 + CUA.a, 0); v(x0 + CUA.b, -.2, x1, 0); v(x0, -sau, x0 + .1, 0); v(x1 - .1, -sau, x1, 0)
  L.vach(m, x0, 0, x0 + CUA.a, 0); L.vach(m, x0 + CUA.b, 0, x1, 0); L.vach(m, x0, -sau, x0, 0); L.vach(m, x1, -sau, x1, 0)
  yield
}
// cầu thang hai vế trong ô i, từ tầng t lên t+1. Tầng cao nhất đi được thì vế lên tiếp có cửa xếp khoá
const THANG = { d: 1.1, ke: 1.5 }
const thangNha = (X, L, m, c, i, t) => {
  const { bw, sau, h, tang } = c, y = c.y0 + t * h, x0 = i * bw, x1 = x0 + bw, xm = (x0 + x1) / 2, z0 = -THANG.d, z1 = -(sau - THANG.ke), n = 11, len = c.len || 1, mT = '#f0e6c6', s = .3, y1 = y + h - .14
  // vách ô thang, sàn đầu thang, tường lưng phía trong
  for (const [x, d] of [[x0 + .08, '+x'], [x1 - .08, '-x']]) { X.tam(O.voi, d, x, y + .5, -sau / 2, sau, 1, '#8fb59a', s); X.tam(O.voi, d, x, (y + 1 + y + h) / 2, -sau / 2, sau, h - 1, mT, s) }
  X.tam(O.voi, '+z', xm, y + h / 2, -sau + .06, bw, h, mT, s); X.tam(O.kinh, '+z', xm, y + 2.9, -sau + .09, 1.5, 1.1, '#ffffff', .1)
  X.hop('at', x0, x0 + .1, y, y1, -.12, .02, c.cot, { o: O.voi, bo: 'nd' }); X.hop('at', x1 - .1, x1, y, y1, -.12, .02, c.cot, { o: O.voi, bo: 'nd' }); X.hop('at', x0, x1, y1 - .3, y1 + .14, -.12, .02, c.cot, { o: O.voi })
  if (t) X.hop('at', x0, x1, y - .14, y, z0, 0, '#d8d0bd', { o: O.trang, bo: 'n' }); X.q('at', [x0, y + .006, 0], [x1, y + .006, 0], [x1, y + .006, z0], [x0, y + .006, z0], '#d9b9a0', O.gach)
  if (t === tang - 1) { X.hop('at', x0 + .1, xm, y, y + .95, z0 - .06, z0 + .02, '#efe4c6', { o: O.trang }); if (t < len) L.can(t, m, x0, z0 - .08, xm, z0 + .02); return }
  const ve = (a, b, ya, zA, zB) => { // một vế thang từ zA lên zB
    const cz = (zB - zA) / n, cy = h / 2 / n, sg = Math.sign(cz)
    for (let k = 0; k < n; k++) { const u = zA + cz * k, v = u + cz, yk = ya + cy * k; if (sg < 0) { X.q('at', [a, yk, u], [b, yk, u], [b, yk + cy, u], [a, yk + cy, u], '#b9ae9a', O.trang, s * .6); X.q('at', [a, yk + cy, u], [b, yk + cy, u], [b, yk + cy, v], [a, yk + cy, v], '#d8cdb8', O.trang, s * .6) } else { X.q('at', [b, yk, u], [a, yk, u], [a, yk + cy, u], [b, yk + cy, u], '#b9ae9a', O.trang, s * .6); X.q('at', [a, yk + cy, v], [b, yk + cy, v], [b, yk + cy, u], [a, yk + cy, u], '#d8cdb8', O.trang, s * .6) } }
    X.q('at', [a, ya - .16, zA], [b, ya - .16, zA], [b, ya + h / 2 - .16, zB], [a, ya + h / 2 - .16, zB], '#efe8d6', O.trang, s * .5)
    for (const x of [a, b]) X.q('at', [x, ya - .16, zA], [x, ya + h / 2 - .16, zB], [x, ya + h / 2 + .04, zB], [x, ya + .04, zA], '#e2d6bc', O.trang)
    const xr = a < xm ? b : a, dy = h / 2; for (let k = 0; k < 2; k++) { const u = zA + (zB - zA) * k / 2, v = zA + (zB - zA) * (k + 1) / 2, p = ya + dy * k / 2, q = ya + dy * (k + 1) / 2; X.q('at', [xr, p + .1, u], [xr, q + .1, v], [xr, q + .9, v], [xr, p + .9, u], '#e9edf0', O.rao) } X.ong('at', [xr, ya + .93, zA], [xr, ya + dy + .93, zB], .035, .035, '#8a5a38', 5)
  }
  ve(x0 + .1, xm - .06, y, z0, z1); ve(xm + .06, x1 - .1, y + h / 2, z1, z0)
  X.hop('at', x0, x1, y + h / 2 - .16, y + h / 2, -sau, z1, '#dcd2bd', { o: O.trang }); X.q('at', [x0, y + h / 2 + .005, z1], [x1, y + h / 2 + .005, z1], [x1, y + h / 2 + .005, -sau], [x0, y + h / 2 + .005, -sau], '#d9b9a0', O.gach)
  if (t >= len - 1) { X.tam(O.rao, '+z', (x0 + xm) / 2, y + 1.05, z0 + .03, bw / 2 - .14, 2.1, '#9fb0a8'); L.can(t, m, x0, z0 - .08, xm, z0 + .02) } // cửa xếp khoá vế lên tiếp
  if (t) return
  X.hop('at', xm + .06, x1 - .1, y, y + 2.0, z0 - .5, z0 - .4, '#efe4c6', { o: O.voi, bo: 'd' }) // tủ kho dưới gầm thang
  if (len < 2) return
  L.san(m, x0, -sau, x1, z0, (x, z) => { const u = Math.max(0, Math.min(1, (z0 - z) / (z0 - z1))); return x < xm ? y + h / 2 * u : y + h - h / 2 * u })
  const v = (tt, a, b, e, f) => L.can(tt, m, a, b, e, f); v(-1, x0, -sau, x0 + .1, 0); v(-1, x1 - .1, -sau, x1, 0); v(-1, xm - .05, z1, xm + .05, z0); v(0, xm + .02, z0 - .5, x1, z0 - .35)
  L.vach(m, x0, -sau, x0, 0); L.vach(m, x1, -sau, x1, 0)
}
