// Sinh BANG-NHA-PHO-MOI.md từ pho_moi_so.js: node bang_nha_pho_moi.mjs
import { readFileSync, writeFileSync } from 'node:fs'
const { NHA, NHA_SAU } = await import('data:text/javascript;charset=utf-8,' + encodeURIComponent(readFileSync(new URL('./pho_moi_so.js', import.meta.url), 'utf8')))
const CUA = { cuon: 'cửa cuốn', xep: 'cửa xếp', kinh: 'cửa kính', sach: 'kính, kệ hàng', hang: 'sạp hàng mở', toi: 'gian mở', go: 'cửa gỗ', vai: 'kính, quần áo treo', tuong: 'tường', thong: 'tường ô thoáng', ton: 'cửa tôn' }
const MAI = { bang: 'mái bằng', ton: 'mái bằng, tôn trên nóc', hoi: 'đầu hồi quay ra đường', ngoi: 'mái ngói', doc: 'mái tôn dốc', thai: 'mái Thái', cheo: 'mái chéo dốc ra sau' }
const KIEU = { ngo: 'ngõ', vuon: 'vườn cây', rau: 'vườn rau', tre: 'bãi tre nứa', bai: 'bãi đất trống', xang: 'cây xăng', tramyte: 'trạm y tế', karaoke: 'karaoke', thanhtung: 'tiệm điện thoại', mattroido: 'cửa hàng', xuong: 'nhà xưởng' }
const TRONG = new Set(['ngo', 'vuon', 'rau', 'tre', 'bai'])
const dong = (n, i) => '| ' + [i + 1, `${n.s0} - ${n.s1}`, (n.s1 - n.s0).toFixed(1), n.tr || 6.3, TRONG.has(n.kieu) ? '-' : n.kieu === 'karaoke' ? 2 : n.lau.length + 1, TRONG.has(n.kieu) ? '-' : [n.mau, ...n.lau.map(l => l.mau)].filter((x, j, l) => l.indexOf(x) === j).join(' / '),
  n.kieu && !n.cua.length ? '-' : MAI[n.mai] + (n.mm ? ' ' + n.mm : ''), KIEU[n.kieu] || n.cua.map(c => CUA[c.t]).filter((x, j, l) => l.indexOf(x) === j).join(', '), n.bien ? `${n.bien.chu} (nền ${n.bien.nen})` : 'không', n.ghi || '-', n.anh].join(' | ') + ' |'
const dau = '| Số | Đoạn s | Ngang (m) | Cách tim đường (m) | Tầng | Tường | Mái | Mặt trệt | Biển | Ghi chú | Nguồn |\n|---|---|---|---|---|---|---|---|---|---|---|'
let ra = `# Bảng nhà phố Chợ Gạo ra Phố Mới, Cầu Gạo

Sinh từ \`pho_moi_so.js\` bằng \`node bang_nha_pho_moi.mjs\`; sửa số liệu thì sửa ở tệp đó rồi chạy lại.

- s là mét dọc đường: 1667 - 1731 là cuối tuyến chợ (x từ 160), từ 3000 là tuyến ra Phố Mới; quán Phố Mới ở s 3470, giữa Cầu Gạo ở s 3695, lối vào nghĩa trang Quả Linh ở s 3981.
- Bắc là bên trái, nam là bên phải khi đi từ chợ ra. Cửa ghi theo mắt người đứng ngoài đường nhìn vào.
- Nguồn P-01 đến P-04 là ảnh choP-01 đến choP-04: số tầng, màu, cửa, biển đọc từ ảnh. "Bản đồ": chỗ đứng, bề ngang, độ lùi và loại hàng lấy từ bản đồ; màu và số tầng là đoán. "Vệ tinh": lấy theo mái. "Đoán": chỉ có mặt bằng.
- Tên quán là tên tự nghĩ, trừ Karaoke Hoa Hồng Nhung, Điện thoại Thanh Tùng, Mặt Trời Đỏ. Mặt Trời Đỏ không có trên bản đồ, chỗ đặt là đoán.
- Đoạn x 170 - 262 đường trong game nằm lệch bắc so với đường thật tới khoảng 10 m, nên độ lùi ở đó tính theo đường trong game.
- Ảnh đường phố chỉ có tới s 3170. Từ đó ra Cầu Gạo không có ảnh mặt tiền.

`
for (const [t, f] of [['Phía bắc, cuối tuyến chợ', n => n.S < 0 && n.s0 < 2000], ['Phía bắc, ra Cầu Gạo', n => n.S < 0 && n.s0 > 2000], ['Phía nam, cuối tuyến chợ', n => n.S > 0 && n.s0 < 2000], ['Phía nam, ra Cầu Gạo', n => n.S > 0 && n.s0 > 2000]]) ra += `## ${t}\n\n${dau}\n${NHA.filter(f).sort((a, b) => a.s0 - b.s0).map(dong).join('\n')}\n\n`
ra += `## Nhà phía sau dãy mặt đường (theo mặt bằng, mái vệ tinh)\n\n| Bên | Đoạn s | Cách tim đường | Tầng | Tường | Mái |\n|---|---|---|---|---|---|\n${NHA_SAU.map(q => `| ${q[0] < 0 ? 'bắc' : 'nam'} | ${q[1]} - ${q[2]} | ${q[3]} - ${q[4]} | ${q[5]} | ${q[6]} | ${MAI[q[7]]} ${q[8]} |`).join('\n')}\n`
writeFileSync(new URL('./BANG-NHA-PHO-MOI.md', import.meta.url), ra)
const co = NHA.filter(n => /P-0/.test(n.anh)).length
console.log(NHA.length, 'mục,', co, 'theo ảnh')
