// Số liệu khu đô thị sau quán Phố Mới, đo trên bản đồ và ảnh vệ tinh phóng 20 (31/12/2026).
// Hệ toạ độ khu (u,v): gốc là ngã tư cạnh hồ (656.6, 97.6); u dọc các phố ngang (đông nam), v dọc các phố dọc (nam tây nam); lệch 20,2 độ so với đông tây.
// Đoán: số tầng, màu tường, kiểu cửa các nhà không có ảnh mặt tiền; chỗ đặt quán bi-a C4 (không có trên bản đồ, đặt vào nhà mái xám lớn bên bờ nam hồ).
export const GX = 656.6, GZ = 97.6, NGHIENG = 20.2 * Math.PI / 180
const C = Math.cos(NGHIENG), S = Math.sin(NGHIENG)
export const ra = (u, v) => [GX + u * C - v * S, GZ + u * S + v * C]
export const vao = (x, z) => { const X = x - GX, Z = z - GZ; return [X * C + Z * S, -X * S + Z * C] }
// ----- phố: [u0, v0, u1, v1, nửa bề rộng]
export const VN = -60, VM = 0, VL = 53.4, VS = 110.5, UW = -152, UV = -90, NUA = 3.75, GIUA = 1.3, LAN = 7.2, MEP = GIUA + LAN
export const uKenh = v => 134.6 + .084 * v // tim đường ven kênh lớn
export const PHO = [
  [UW, VN, uKenh(VN), VN, NUA], [UW, VM, uKenh(VM), VM, NUA], [MEP - 1, VL, uKenh(VL), VL, NUA], [UW, VS, uKenh(VS), VS, NUA], // phố ngang
  [UW, -112, UW, 176, NUA], [UV, VM, UV, VS, NUA] // phố dọc
]
// ----- hồ hình bầu, theo chiều kim đồng hồ
export const HO = [[-50.8, 21.3], [-43.2, 19.6], [-37.5, 23.1], [-34.9, 28.8], [-34.8, 36.3], [-38.6, 42.4], [-39.2, 47.2], [-33.1, 51.3], [-27.4, 57.4], [-24.9, 65.4], [-25.3, 74.5], [-28.5, 81.9], [-33.5, 86.5], [-40.6, 89.7], [-48.6, 90.2], [-57.2, 87], [-64, 79.8], [-67.3, 70.6], [-66.6, 61.4], [-60.8, 54.8], [-57.2, 47.3], [-56.7, 39.8], [-58, 32.1], [-56.4, 25.5]]
// ----- nhà: [u mép trái, v mép trên, bề u, bề v, mặt quay (E W S N), tầng, kiểu mái, màu mái, {thêm}]
// mái: ton (tôn chống nóng), bang (bằng), thai (chóp ngói), ngoi (hai dốc)
export const NHA = [
  // ô A: giữa phố trên và phố hồ
  [-145, -41, 21, 6.6, 'W', 1, 'ton', '#8583a6', { cua: 'cuon' }],
  [-99.8, -53.4, 6.4, 20.6, 'N', 3, 'ton', '#3a3d44', { mau: '#e9e4d6' }],
  [-84, -28.6, 11, 13, 'S', 2, 'thai', '#34363f', { mau: '#f2efe8', hangRao: 1 }],
  [-73.5, -45.2, 6.4, 15, 'S', 2, 'ton', '#8a8aa8', { mau: '#e6d9b8', cua: 'kA', bien: 1 }],
  [-66.6, -51, 5.4, 19.6, 'S', 3, 'ton', '#c0683c', { mau: '#f4f1ea', cua: 'cuon' }],
  [-60.9, -50.2, 4.6, 18, 'S', 3, 'bang', '#8583a6', { mau: '#dfe4e2' }],
  [-37, -53.6, 21, 9.4, 'S', 2, 'ton', '#8486a4', { mau: '#eee9dc', cua: 'kB', bien: 2, dai: 3 }],
  // ô B: hàng nhà quay ra phố trên
  [-146, -84.6, 21, 9.4, 'W', 2, 'ton', '#2f5a5e', { mau: '#e8e2d2', cua: 'xep', dai: 3 }],
  [-144.4, -75, 21, 6.6, 'S', 2, 'ton', '#8d90ae', { mau: '#dcd7c8', cua: 'cuon', dai: 3 }],
  [-122.6, -84.5, 5.2, 17.8, 'S', 2, 'ton', '#a8483a', { mau: '#efe0c0', cua: 'xep' }],
  [-117.2, -84.5, 5.4, 17.8, 'S', 3, 'bang', '#9a9a96', { mau: '#d9dedb', cua: 'cuon' }],
  [-99, -83, 7.6, 14.6, 'S', 3, 'bang', '#8f9298', { mau: '#cdd6d8', cua: 'kC' }],
  [-69.6, -84, 6, 17, 'S', 2, 'ton', '#c4682f', { mau: '#f1e2bd', cua: 'cuon' }],
  [-51.4, -83.8, 7.4, 17.8, 'S', 3, 'bang', '#8b8e90', { mau: '#e4e0d4', cua: 'kC', bien: 3 }],
  [-43.4, -78, 4.6, 10.4, 'S', 1, 'ton', '#a5443a', { mau: '#e9e2d0', cua: 'xep' }],
  [-36.4, -78.6, 19.4, 10.8, 'S', 3, 'bang', '#8d8fae', { mau: '#f3f1ea', cua: 'kC', bien: 4, dai: 3, cong: 1 }],
  // ô NE
  [11.6, -88.4, 22.2, 6.2, 'W', 1, 'ton', '#a5392e', { mau: '#e2d8c4', cua: 'cuon' }],
  [38, -88.6, 7.8, 20.6, 'S', 2, 'ton', '#4f7a6c', { mau: '#e7e1cf', cua: 'kA', bien: 5 }],
  [49, -88.4, 7.4, 20.2, 'S', 3, 'ton', '#8b89ad', { mau: '#efece4', cua: 'cuon' }],
  // ô C
  [11.8, -53, 20.2, 7, 'W', 2, 'bang', '#a7a9a6', { mau: '#eceae2', cua: 'kA', bien: 6 }],
  [11.8, -28, 20.8, 6.2, 'W', 2, 'ton', '#4a4e57', { mau: '#e3ddcc', cua: 'cuon' }],
  [32.1, -54, 4.9, 21.6, 'N', 3, 'bang', '#3e4148', { mau: '#e2c9a6', cua: 'kA', bien: 7 }],
  [37, -54, 5, 21.6, 'N', 3, 'ton', '#b9bac4', { mau: '#f0ede4', cua: 'xep' }],
  [35, -31.2, 6, 20, 'S', 2, 'ton', '#8583ae', { mau: '#e9e4d8', cua: 'cuon' }],
  [59.4, -48.6, 6.4, 16, 'N', 2, 'ton', '#ad5038', { mau: '#efdcae', cua: 'xep' }],
  [66, -54, 5, 21.4, 'N', 3, 'ton', '#9a9cc0', { mau: '#e4e6e2', cua: 'cuon' }],
  [71.2, -54, 5, 21.4, 'N', 2, 'ton', '#b8b9bd', { mau: '#eadfc6', cua: 'cuon' }],
  [105, -44, 16, 10.6, 'E', 2, 'bang', '#d6d2c6', { mau: '#f3f0e6', cua: 'kB', bien: 8, dai: 2 }],
  [106, -88, 12, 15, 'E', 2, 'ton', '#7d7fae', { mau: '#eee6d2', cua: 'kB', bien: 9, dai: 2 }],
  // ô D
  [15, 6.8, 19.4, 5, 'W', 2, 'ton', '#30333d', { mau: '#e9e5da', cua: 'cuon' }],
  [63, 6.6, 9.6, 17.2, 'N', 2, 'ton', '#8f8fb4', { mau: '#e8e1ce', cua: 'xep' }],
  [98.4, 6.4, 8, 18, 'N', 3, 'ton', '#a7a6c4', { mau: '#f1eee6', cua: 'cuon' }],
  [106.8, 6.4, 17.4, 18, 'N', 2, 'ton', '#7f80aa', { mau: '#e6e0d0', cua: 'kC', bien: 10, dai: 3 }],
  // ô F
  [63.4, 60, 6.8, 20, 'N', 3, 'ton', '#8a89ac', { mau: '#efeadd', cua: 'cuon' }],
  [74.2, 60, 6, 19.6, 'N', 2, 'ton', '#868a90', { mau: '#e6d6b4', cua: 'xep' }],
  [60.4, 84.6, 5.6, 19.2, 'S', 2, 'ton', '#9598a0', { mau: '#dfe2dc', cua: 'cuon' }],
  [68.8, 83.4, 6.4, 20.4, 'S', 3, 'ton', '#8785ab', { mau: '#f0e8d4', cua: 'xep' }],
  [79.6, 84.4, 6, 19.4, 'S', 2, 'ton', '#8e9296', { mau: '#e4dfd2', cua: 'cuon' }],
  [92, 83.4, 6, 19.6, 'S', 3, 'ton', '#8583aa', { mau: '#f3f1ec', cua: 'kA', bien: 11 }],
  [98.2, 83.4, 6, 19.6, 'S', 3, 'ton', '#c5703a', { mau: '#f3f1ec', cua: 'cuon' }],
  [109.4, 84, 13, 18.4, 'S', 2, 'thai', '#3c3f46', { mau: '#f1eee4', hangRao: 1 }],
  [114.8, 60, 11.6, 20.4, 'E', 2, 'ton', '#8180aa', { mau: '#e5e3dc', cua: 'cuon', dai: 2 }],
  // ô G, H: nam phố hồ
  [33.6, 117, 6.6, 18, 'N', 3, 'ton', '#474b52', { mau: '#ece7da', cua: 'cuon' }],
  [35, 136.8, 6.8, 19, 'S', 2, 'ton', '#8786aa', { mau: '#e2dccb', cua: 'xep' }],
  [-34.6, 137.6, 19.6, 5, 'E', 1, 'bang', '#9b978a', { mau: '#cfc9b8', cua: 'cuon' }],
  [-143.4, 119.6, 21.6, 6.8, 'W', 2, 'ton', '#7f828c', { mau: '#e9e4d8', cua: 'xep' }],
  [-121.6, 119.6, 18, 17.6, 'N', 2, 'ton', '#8b8bab', { mau: '#e7e2d4', cua: 'kC', dai: 3 }],
  [-141.4, 141.4, 19.6, 6.4, 'W', 1, 'bang', '#d6d0c0', { mau: '#f2efe6', cua: 'kB', bien: 12 }],
  // ô I: tây hồ
  [-145.6, 11.4, 23.6, 5, 'W', 2, 'ton', '#7f9fc4', { mau: '#e9e5da', cua: 'cuon' }],
  [-145.6, 16.6, 23.6, 4.8, 'W', 1, 'ton', '#ab3f35', { mau: '#e3d6bc', cua: 'cuon' }],
  [-116.6, 28.6, 12.6, 9.4, 'E', 1, 'ton', '#4f7ba6', { mau: '#e6e0ce', cua: 'xep' }],
  [-116.2, 49, 15.4, 15.6, 'E', 2, 'thai', '#343843', { mau: '#f1ede2', hangRao: 1 }],
  [-118, 70.2, 14.4, 8.4, 'E', 1, 'ngoi', '#c26a35', { mau: '#efe6cf', hangRao: 1 }],
  [-118.4, 87.6, 22, 16.4, 'E', 2, 'ton', '#4b4e55', { mau: '#e4e1d8', cua: 'xep', dai: 3 }],
  [-145.6, 83, 22, 19, 'W', 1, 'ton', '#34585a', { mau: '#dcd6c4', cua: 'cuon', dai: 3 }],
  [-185, 40.6, 19, 8.4, 'S', 1, 'ngoi', '#cf6f3d', { mau: '#efe3c4', cua: 'go' }]
]
// biển hiệu: [chữ, nền, màu chữ] — tên tự đặt
export const BIEN = [
  ['MTA BUILDING', '#39414a', '#ffffff'], ['TẠP HOÁ HỒ XANH', '#f0c02a', '#a81c1c'], ['LẨU NƯỚNG BÊN HỒ', '#7a1d14', '#ffd86a'],
  ['XÂY DỰNG TÂN LẬP', '#1f4f8c', '#ffffff'], ['NHA KHOA NỤ CƯỜI', '#f3f8fa', '#0f7f9c'], ['XE ĐIỆN GIA BẢO', '#0f6e58', '#ffffff'],
  ['SIÊU THỊ MINI AN AN', '#c2242a', '#ffffff'], ['QUÁN NHỎ GÓC PHỐ', '#2c6b3c', '#fff2c0'], ['TRÀ SỮA MÂY', '#f6dfe8', '#a83466'],
  ['BUFFET LẨU SÂN VƯỜN', '#e06a1c', '#fff6d8'], ['NHÔM KÍNH HOÀ PHÁT TÀI', '#234a7c', '#ffffff'], ['TRẠM SẠC XE ĐIỆN', '#14805a', '#ffffff'],
  ['TIỆM NHÀ GỖ', '#4a2e1c', '#ffe3b0'], ['TRÀ ĐÁ VEN HỒ', '#1d5f7a', '#fff2c0'], ['BÁN LÔ ĐẤT', '#fdf6d8', '#b3201c']
]
// ba công trình dựng riêng: mặt tiền ở gốc, +x ra đường. [u, v, mặt quay, rộng, sâu]
export const MTA = [-116.5, -10.6, 'S', 19, 17], NT = [10.6, 37.4, 'W', 6.4, 22], C4 = [-79.8, 118.2, 'N', 16.8, 19]
export const HUONG = { E: [1, 0], W: [-1, 0], S: [0, 1], N: [0, -1] }
// đổi toạ độ công trình (x ra đường, z dọc mặt tiền) sang khu và ngược lại
export const trongNha = (q, x, z) => { const [ox, oz] = HUONG[q[2]]; return [q[0] + ox * x - oz * z, q[1] + oz * x + ox * z] }
export const vaoNha = (q, u, v) => { const [ox, oz] = HUONG[q[2]], a = u - q[0], b = v - q[1]; return [a * ox + b * oz, -a * oz + b * ox] }
// đèn quanh hồ [u, v], ghế đá [u, v, hướng nhìn u, v]
export const DENHO = [[-29.6, 45.4], [-20.4, 62], [-23.6, 85.4], [-40, 95], [-62.6, 91], [-72.6, 72], [-66, 50.6], [-62, 30], [-47, 13.8], [-29.4, 25]]
export const GHE = [[-31.6, 40.4], [-22, 57.6], [-20.6, 71.6], [-25.8, 87.4], [-47, 95], [-62.4, 87.4], [-71.6, 66], [-63.6, 46.6], [-62.6, 36], [-40.6, 14.9]]
// chỗ đã thuộc khu này: các dãy nhà, cây cũ của phố Chợ Gạo không đặt vào
export const trongO = (x, z) => { const [u, v] = vao(x, z); return u > -190 && u < 124 && v > -91 && v < 176 || v > -124 && v < 0 && (Math.abs(u) < 17 || Math.abs(u + 152) < 10) } // kèm hai miệng nối ra phố Chợ Gạo
