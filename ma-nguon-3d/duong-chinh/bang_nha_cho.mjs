// Sinh BANG-NHA-CHO.md từ nha_cho_so.js: node bang_nha_cho.mjs
import { readFileSync, writeFileSync } from 'node:fs'
const ma = readFileSync(new URL('./nha_cho_so.js', import.meta.url), 'utf8')
const { NHA } = await import('data:text/javascript;charset=utf-8,' + encodeURIComponent(ma))
const CUA = { cuon: 'cửa cuốn', xep: 'cửa xếp', xepmo: 'cửa xếp mở', kinh: 'cửa kính', sach: 'cửa kính, kệ hàng', hang: 'sạp hàng mở', toi: 'gian mở', go: 'cửa gỗ', vai: 'kính, quần áo treo', tuong: 'tường', thong: 'tường ô thoáng', ton: 'cửa tôn' }
const MAI = { bang: 'mái bằng', ton: 'mái bằng, tôn trên nóc', hoi: 'đầu hồi quay ra đường', hoi2: 'hai đầu hồi nhỏ', ngoi: 'mái ngói', doc: 'mái tôn dốc' }
const HIEN = { ton: 'tôn', betong: 'bê tông', bat: 'bạt' }
const LC = { tien: 'con tiện', ngang: 'ống ngang', sat: 'song sắt', go: 'gỗ chéo', thoi: 'hình thoi', cong: 'uốn cong', gach: 'xây gạch' }
const dong = (n, i) => {
  const lau = n.lau || [], bc = lau.filter(l => l.bc).map(l => LC[l.bc.k] + ' ' + l.bc.m)
  return '| ' + [i + 1, `${n.s0} - ${n.s1}`, n.S < 0 ? 'trái' : 'phải', n.kieu && !n.cua ? '-' : lau.length + 1,
    n.mai ? MAI[n.mai] + (n.mm ? ' ' + n.mm : '') : '-', [n.mau, ...lau.map(l => l.mau)].join(' / '), n.bien ? n.bien.nen + (n.bien.trong ? ' (không chữ)' : ` "${n.bien.chu}"`) : 'không',
    (n.cua || []).map(c => CUA[c.t] + (c.m === '#ffffff' ? '' : ' ' + c.m)).join(', ') || '-', n.hien ? HIEN[n.hien.k] + ' ' + n.hien.m : 'không', [...new Set(bc)].join('; ') || 'không', n.ghi, n.anh].join(' | ') + ' |'
}
const dau = '| Số | Đoạn s | Bên | Tầng | Mái | Tường (trệt / tầng trên) | Biển | Cửa, trái sang phải | Mái hiên | Lan can | Ghi chú | Ảnh nguồn |\n|---|---|---|---|---|---|---|---|---|---|---|---|'
let ra = `# Bảng nhà phố Chợ Gạo

Sinh từ \`nha_cho_so.js\` bằng \`node bang_nha_cho.mjs\`; sửa số liệu thì sửa ở tệp đó rồi chạy lại.

- s là mét dọc đường, tăng theo chiều từ ủy ban vào chợ rồi ra Phố Mới; ngã tư ở s = 1634, ngã ba Đền Đông ở s = 1506.
- Đường cạnh Đền Đông đánh số s từ 2000, tăng theo chiều từ ngã ba ra cánh đồng.
- Trên phố Chợ Gạo, bên trái là phía bắc, bên phải là phía nam. Trái, phải tính theo chiều đi s tăng. Cửa ghi theo mắt người đứng ngoài đường nhìn vào.
- Bề ngang nhà ước theo ảnh đường làng và mái trên ảnh vệ tinh, sai số khoảng 1 m. Số tầng, màu, cửa đọc từ ảnh.
- Chữ trên biển là chữ chung chung tự nghĩ, giữ màu và cỡ biển như ảnh; không chép tên tiệm, số điện thoại, hãng.
- Tiệm Trang Đương và phở Đăng (bên trái, góc đông bắc ngã tư, s 1641 - 1664) dựng riêng ở \`nga_tu.js\`, không nằm trong bảng.
- Nhà ghi "không có ảnh chính diện" là đoán, chỉ đúng chỗ và cỡ mái.

`
for (const [ten, loc] of [['Bên trái, từ cầu mương tới ngã tư', n => n.S < 0 && n.s0 < 1634], ['Bên trái, qua ngã tư', n => n.S < 0 && n.s0 > 1634 && n.s0 < 2000], ['Bên phải, từ ngã ba Đền Đông tới ngã tư', n => n.S > 0 && n.s0 < 1634], ['Bên phải, qua ngã tư', n => n.S > 0 && n.s0 > 1634 && n.s0 < 2000], ['Đường cạnh Đền Đông (tuyến 3), bên trái', n => n.S < 0 && n.s0 > 2000 && n.s0 < 5000], ['Đường cạnh Đền Đông (tuyến 3), bên phải', n => n.S > 0 && n.s0 > 2000 && n.s0 < 5000], ['Đầu đường lên trường cấp 2 (tuyến 6)', n => n.s0 >= 5000]]) ra += `## ${ten}\n\n${dau}\n${NHA.filter(loc).map(dong).join('\n')}\n\n`
writeFileSync(new URL('./BANG-NHA-CHO.md', import.meta.url), ra)
console.log(NHA.length, 'nha')
