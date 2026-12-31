// Dữ liệu mở đầu từng chương: lời giới thiệu, cách chơi và các điểm máy quay lướt qua.
// Thêm chương mới: thêm một mục vào CHUONG, không phải sửa mo_chuong.js.
//   ten, khi (lúc nào, ở đâu), chuyen (chuyện gì), cach: [các dòng cách chơi]
//   canh: k => [cảnh...], mỗi cảnh như trong phim.js, thêm ten (tên trò hay chỗ) và viec (một dòng việc sẽ làm)
//   xong: k => {} việc làm thêm sau khi bấm Bắt đầu
// Vị trí lấy từ mã từng chương; đổi chỗ trò nào thì sửa số ở đây.
import * as D from './main.js'
import { SQ } from './canh3.js'
import { P as SAN } from './san_bong.js'
import { DU, td } from './du_tre.js'
import { FP, FT } from './nga_tu.js'

import { q as khungAo, E as EA } from './cuoi_lang_so.js'
const { V, pt } = D

const nha = (x, y, z) => V(x - 250, y, z + 700)                                              // nhà ở Chiều 30, Mùng 1
const con = (x, y, z) => V(-355 - .70711 * x - .70711 * z, y + .36, 272 + .70711 * x - .70711 * z) // Cồn Chùa
const den = (x, y, z) => V(x, y, z).applyMatrix4(window.MDEN)                                // Đền Đông, x dương ra trước cổng
const pmoi = (x, y, z) => V(549.88 + .3506 * x + .9365 * z, y, -64.84 - .9365 * x + .3506 * z) // quán Phố Mới, x dương ra đường
const chua = (x, y, z) => V(124.24 + .9852 * x - .1715 * z, y, -198.22 + .1715 * x + .9852 * z) // chùa Gạo, x dương ra đường
const pho = (x, y, z) => V(x, y, z).applyMatrix4(FP) // phở Đăng, x dương ra đường
const tap = (x, y, z) => V(x, y, z).applyMatrix4(FT) // tạp hóa Trang Đương, x dương ra đường
const ao = (a, b, y) => { const [x, z] = khungAo(a, b); return V(x, y, z) }                    // ao vuông cuối làng, b dương ra giữa ao

// cầu kiều ở ao vuông, cùng khung với c7_cau.js: u từ bờ ra ngoài, l ngang cầu
const kieu = (u, l, y) => { const [x, z] = khungAo(110.6, 9), { E1, E2 } = EA; return V(x - E1[0] * u + E2[0] * l, y, z - E1[1] * u + E2[1] * l) }

// vào lại chương ở nấc n (c3, c4, c8 đọc window.LGTHU lúc vào)
const nac = (k, n) => () => { window.LGTHU = n; k.vaoLai(); window.LGTHU = undefined; k.chuongNay().buoc(.02) }
// sang việc thứ i của chương (c9, c11)
const viec = (k, i) => () => { k.chuongNay().thu.chay(i) }
// mùng 6: đặt chỗ đứng của người xem để đoàn rước gần đó hiện ra
const gan6 = (k, s) => () => { const c = k.chuongNay(), st = c.st, U = c.us(s); st.soi = true; st.bo = 0; st.up = U; st.bp = st.u - U }

export const CHUONG = {
  15: {
    ten: 'Ông Công ông Táo', khi: 'Sáng 23 tháng Chạp, ở nhà rồi ra bến ngòi',
    chuyen: 'Năm nay bạn được nghỉ sớm, về kịp bày lễ tiễn ông Táo cùng mẹ và bé Na. Lễ xong thì mang ba con cá chép ra ngòi thả.',
    cach: ['Kéo từng món lễ vào vòng sáng, hoặc bấm nút vàng.', 'Ở bến: giữ nút để nghiêng chậu, buông thì chậu ngẩng lên. Vuốt dọc màn hình cũng được.', 'Giữ kim trong khoảng xanh cho cá trôi xuống. Mạnh tay là cá quẫy, quẫy ba lần thì cạn nước.'],
    canh: k => [
      { giay: 3.4, nhip: .6, sd: [1250, 0], canh: nac(k, 1), p: [nha(-6.3, 1.9, 3.6), nha(-7.2, 1.65, 2.9)], n: [nha(-9.2, 1.2, 2.3), nha(-9.2, 1.3, 2.4)], ten: 'Bếp nhà mình', viec: 'Bày mũ áo, mâm cỗ, thắp hương' },
      { giay: 3.2, nhip: 1, sd: [1250, 0], canh: nac(k, 2), p: [nha(-3.6, 1.7, 5.4), nha(-4.4, 1.2, 4.4)], n: [nha(-5.6, .9, 2.6), nha(-5.5, .75, 2.6)], ten: 'Ngoài sân', viec: 'Hoá mũ áo cho ông Táo' },
      { giay: 3.8, nhip: .8, sd: [222, -2.6], canh: nac(k, 4), p: [pt(218.4, 9.4, 1.3), pt(220.9, 8.9, .2)], n: [pt(222.8, 6.6, -.4), pt(223.3, 7.0, -.48)], ten: 'Bến ngòi', viec: 'Nghiêng chậu thả cá chép, đừng để cá quẫy' },
    ],
  },
  16: {
    ten: 'Câu cá ao làng', khi: 'Chiều 28 Tết, ao vuông cuối làng',
    chuyen: 'Chợ trưa đã vãn, nắng chiều vàng mặt ao. Rủ bố, ông hay bé Na ra bờ ao kiếm nồi cá kho Tết.',
    cach: ['Vuốt để ngắm, giữ nút rồi buông để quăng. Chỗ sủi tăm là có cá.', 'Phao nhấp nháy thì chờ, chìm hẳn mới giật.', 'Giữ nút để kéo, dây căng quá thì buông. Đủ năm con trước khi hết giun.'],
    canh: k => [
      { giay: 3.6, nhip: .8, sd: [4046, -4], canh: nac(k, 1), p: [ao(33.6, -4.6, 2.5), ao(36.3, -2.3, 1.55)], n: [ao(41, 12, .4), ao(40.3, 5, .2)], ten: 'Bờ ao vuông', viec: 'Ngồi câu cùng người nhà' },
      { giay: 3.4, nhip: .8, sd: [4046, -4], canh: nac(k, 1), p: [ao(43.2, 6.2, 1.0), ao(40.9, 3.4, .55)], n: [ao(38, -.8, .5), ao(38.4, -.5, .5)], ten: 'Mặt ao', viec: 'Diếc, rô, chép, trê, quả: mỗi loài một góc' },
    ],
  },
  17: {
    ten: 'Chợ Viềng', khi: 'Đêm mùng 7 rạng mùng 8 tháng Giêng',
    chuyen: 'Chợ mỗi năm họp một đêm. Bạn với Hoàng chạy xe từ làng ra, mua cây giống, thịt bò và một món nhỏ lấy may đầu năm.',
    cach: ['Đẩy cần để chạy xe, gạt ngang để lách. Xe trước chậm thì bóp còi.', 'Vào chợ đi bộ tự do, tới gần quầy là hiện nút xem hàng. Trả bằng xu trong ví, hết xu vẫn có quà mang về.', 'Mua xong ra bãi, buộc cây sau yên rồi chạy về.'],
    canh: k => { const thu = n => () => k.chuongNay().thu(n); return [
      { giay: 3.2, nhip: 1, canh: thu('duong'), p: [V(1096, 3.4, 590), V(1088, 2.2, 594)], n: [V(1060, 1.6, 596), V(1050, 2, 597)], ten: 'Đường ra chợ', viec: 'Chạy xe theo Hoàng, càng gần chợ càng đông' },
      { giay: 3.2, tha: 1, nhip: 1, canh: thu('cho'), p: [V(890, 3.4, 580.4), V(871, 2.35, 580.7)], n: [V(866, 3.2, 580), V(850, 2.3, 579.7)], ten: 'Phố hàng', viec: 'Đồ mây tre, dao kéo, bê thui, kẹo lạc' },
      { giay: 2.8, tha: 1, nhip: 1, canh: thu('cay'), p: [V(839.4, 2.1, 577), V(840, 1.7, 572.6)], n: [V(843.4, 1, 566), V(843.4, .9, 562)], ten: 'Vườn cây giống', viec: 'Chọn một cây mang về' },
      { giay: 3, tha: 1, nhip: 1, canh: thu('xua'), p: [V(808.7, 2, 587), V(808.3, 1.35, 592)], n: [V(806.6, .5, 599), V(805.6, .5, 603)], ten: 'Ngõ đồ xưa', viec: 'Đồ đồng, đồ cũ bày dưới đèn dầu' },
    ] },
  },
  1: {
    ten: 'Về làng', khi: 'Sáng 28 Tết, đường Chợ Gạo',
    chuyen: 'Xe khách thả bạn ở đầu đường. Đi bộ vào làng, gặp lại người quen sau một năm xa.',
    cach: ['Đẩy cần bên trái để đi, vuốt bên phải để nhìn quanh.', 'Tới gần ai thì nút vàng hiện ra: bấm để chào, rồi chọn một câu.', 'Mỏi chân thì đi nhờ xe chú Toàn.'],
    canh: () => [
      { giay: 3.4, sd: [1138, 0], nhip: 1, p: [pt(1128, 2.4, 3.6), pt(1139, .6, 2.3)], n: [pt(1149, 5, 2.2), pt(1147.2, 5, 1.2)], ten: 'Cổng trường cấp 3', viec: 'Chào bác bảo vệ đang quét lá' },
      { giay: 3, sd: [1150, 0], nhip: 1, p: [pt(1189, 1.6, 2.6), pt(1196.5, .4, 1.9)], n: [pt(1206, -3, 1.2), pt(1201, -3.1, 1.15)], ten: 'Đồng lúa đầu làng', viec: 'Hỏi thăm bà gánh rau' },
      { giay: 3, sd: [1484, 0], nhip: 1, p: [pt(1483, -1, 3), pt(1489.4, 1.4, 1.9)], n: [pt(1495, 6, 1.6), pt(1494, 5.2, .9)], ten: 'Trước Đền Đông', viec: 'Xem trẻ con đá cầu' },
      { giay: 3, sd: [1560, 0], nhip: 1, p: [pt(1559.5, 1.6, 2.4), pt(1565.4, -.8, 1.75)], n: [pt(1568, -4.6, 1.2), pt(1567, -4.9, .95)], ten: 'Hàng nước', viec: 'Ngồi uống chén chè, nghe chuyện làng' },
      { giay: 3.2, sd: [1612, -1], nhip: 1, p: [pt(1622, -3, 3.4), pt(1633, -3.4, 3)], n: [pt(724, 0, 4.6), pt(720, 0, 4.4)], ten: 'Ngã tư chợ Gạo', viec: 'Qua cổng chào là tới chợ' },
    ],
  },
  2: {
    ten: 'Chợ Tết', khi: 'Trưa 28 Tết, chợ Gạo',
    chuyen: 'Mẹ dặn mua một cây hoa, lá dong gói bánh và một thứ bạn thích.',
    cach: ['Đi giữa hai dãy hàng, tới gần hàng nào thì bấm nút vàng để ghé.', 'Chọn món để mua. Đủ ba thứ thì ra chỗ xe, bấm “Buộc đồ lên xe”.', 'Mua gì trước cũng được.'],
    canh: () => [
      { giay: 3.4, sd: [722, 0], nhip: 1, p: [pt(735, .2, 3.4), pt(714, .4, 2.9)], n: [pt(715, 0, 3.6), pt(690, 0, 1.4)], ten: 'Chợ Gạo ngày Tết', viec: 'Mua đủ ba thứ mang về' },
      { giay: 2.8, sd: [712, 0], nhip: 1, p: [pt(716.4, -.6, 2.1), pt(718.6, 1.2, 1.9)], n: [pt(720, 4.2, 1), pt(719.6, 4.2, 1)], ten: 'Hàng mứt Tết', viec: 'Mua một thứ bạn thích' },
      { giay: 2.8, sd: [688, 0], nhip: 1, p: [pt(684.5, -.4, 2.3), pt(681.6, 1.5, 1.9)], n: [pt(680.4, 4.4, .5), pt(680.5, 4.3, .5)], ten: 'Hàng lá dong', viec: 'Chọn lá gói bánh chưng' },
      { giay: 3, sd: [676, -4], nhip: 1, p: [pt(672, -5.2, 2.6), pt(674.6, -8.6, 2)], n: [pt(679, -10.4, 1.1), pt(678.4, -10.6, 1.1)], ten: 'Vườn đào quất', viec: 'Chọn cành đào hoặc cây quất' },
      { giay: 3, sd: [668, -3], nhip: 1, p: [pt(667.6, -2.2, 2.2), pt(666.6, -5.2, 1.75)], n: [pt(666.2, -8.4, 1.2), pt(666.4, -8, 1.15)], ten: 'Cụ đồ', viec: 'Xin một chữ đầu năm' },
    ],
  },
  3: {
    ten: 'Giăng đèn', khi: 'Tối 28 Tết, trước Đền Tây',
    chuyen: 'Thanh niên rủ nhau giăng đèn lồng, đèn led dọc đường làng. Xong việc thì bật đôi rồng dưới sông.',
    cach: ['Nút vàng để đưa đèn, móc đèn, uống chè.', 'Giữ thang: thang nghiêng bên nào thì bấm “Đẩy trái” hoặc “Đẩy phải” cho thẳng lại.', 'Cuối cùng đóng cầu dao cho cả đoạn đường sáng lên.'],
    canh: k => [
      { giay: 3.2, nhip: 1, p: [pt(76.5, -1.4, 2.6), pt(81.5, -.5, 2)], n: [pt(90, 1, 1.9), pt(88.4, 1.8, 1.9)], ten: 'Anh em đang chờ', viec: 'Lại gần, nhận việc' },
      { giay: 3, nhip: 1, p: [pt(83.6, -.4, 1.5), pt(85.6, .8, 1.5)], n: [pt(88.6, 2.8, 2.6), pt(88.4, 2.7, 3.4)], ten: 'Giữ thang, treo lồng đèn', viec: 'Giữ cho thang đứng thẳng, rồi trèo lên móc đèn' },
      { giay: 2.8, nhip: 1, p: [pt(81.8, .2, 2.2), pt(83.7, -.8, 1.8)], n: [pt(86.2, -2, .7), pt(86.2, -2, .6)], ten: 'Chén chè giữa buổi', viec: 'Nghỉ tay, chọn con rồng bật trước' },
      { giay: 3.4, nhip: 0, canh: nac(k, 9), p: [pt(88, -1.5, 3), pt(94, .2, 2.6)], n: [pt(104, 1, 4.4), pt(112, 0, 4)], ten: 'Đóng cầu dao', viec: 'Cả đoạn đường sáng đèn' },
      { giay: 3.6, nhip: 0, p: [pt(98.6, 1, 3), pt(101.6, 2.2, 2.4)], n: [pt(101, 11.6, 1.1), pt(101, 11.6, 1.2)], ten: 'Đôi rồng dưới sông', viec: 'Rồng vàng, rồng xanh chầu bát quái' },
    ],
  },
  8: {
    ten: 'Mời các cụ', khi: 'Chiều 29 Tết, Cồn Chùa',
    chuyen: 'Cả nhà ra Cồn Chùa dọn cỏ, thắp hương, mời các cụ về ăn Tết.',
    cach: ['Làm lần lượt theo nút vàng: nhổ cỏ, quét lá, lau bia, bày lễ.', 'Thắp hương ở lăng họ trước, rồi tới mộ nhà.', 'Xong thì hóa vàng, thắp một nén cho ngôi mộ không tên gần đó.'],
    canh: k => [
      { giay: 3.4, nhip: 0, p: [con(47, 3.4, 21.6), con(36, 2.4, 20.4)], n: [con(26, 1.6, 12), con(16, 1.4, 8)], ten: 'Đường ra Cồn Chùa', viec: 'Đi qua ruộng, vào khu mộ nhà mình' },
      { giay: 3, nhip: 0, p: [con(4.6, 2.3, -.6), con(3.5, 2, -2.6)], n: [con(3.2, .9, -5.8), con(3.2, .85, -5.7)], ten: 'Mộ nhà', viec: 'Nhổ cỏ, quét lá, lau bia' },
      { giay: 3.2, nhip: 0, canh: nac(k, 11), p: [con(.6, 2.3, 5.4), con(.2, 2.2, .6)], n: [con(0, 2.6, -7.6), con(0, 2.3, -7.2)], ten: 'Lăng họ', viec: 'Thắp ba nén hương, xin phép các cụ' },
      { giay: 3, nhip: 0, p: [con(5.4, 2.4, -1.7), con(4.6, 2.1, -2.6)], n: [con(3, 1.1, -5.9), con(2.9, 1.1, -5.8)], ten: 'Bày lễ, mời các cụ', viec: 'Hoa, quả, trầu rượu, cành đào' },
      { giay: 3, nhip: 0, p: [con(12.6, 2, 1.4), con(11.5, 1.6, -.4)], n: [con(11.2, .6, -3.6), con(11.2, .5, -3.6)], ten: 'Ngôi mộ không tên', viec: 'Thắp một nén cho người không ai nhận' },
    ],
  },
  4: {
    ten: 'Chiều 30', khi: 'Chiều Ba mươi, ở nhà',
    chuyen: 'Quét sân, trông nồi bánh, đặt gà cúng, rồi cả nhà quây quần ăn cơm tất niên.',
    cach: ['Mỗi việc một nút vàng, làm lần lượt trong sân rồi vào nhà.', 'Chọn chỗ đặt cây hoa Tết, chọn câu nói chuyện với cả nhà.', 'Xem Táo quân xong thì khoác áo ra ngõ.'],
    canh: k => [
      { giay: 3.2, nhip: 0, p: [nha(5.6, 2.8, 12), nha(3.4, 2.1, 10)], n: [nha(-1, 1.2, 1), nha(-1, 1, 2)], ten: 'Sân nhà', viec: 'Quét lá cho sạch sân' },
      { giay: 3, nhip: 0, p: [nha(-1.9, 1.9, 7.4), nha(-3.2, 1.3, 6.6)], n: [nha(-4.8, .6, 4.5), nha(-4.9, .5, 4.4)], ten: 'Nồi bánh chưng', viec: 'Thêm củi, ngồi trông nồi bánh' },
      { giay: 2.8, nhip: 0, canh: nac(k, 4), p: [nha(-.8, 2, 3), nha(-1.8, 1.8, 1.7)], n: [nha(-3.6, 1, .8), nha(-3.7, 1, .7)], ten: 'Gà cúng giao thừa', viec: 'Đặt gà lên mâm, cài bông hồng' },
      { giay: 2.8, nhip: 0, p: [nha(.9, 2.1, .9), nha(.5, 2, -.6)], n: [nha(.4, 1.3, -4.8), nha(.3, 1.2, -4.8)], ten: 'Bàn thờ, cây hoa Tết', viec: 'Chọn chỗ đặt cây, quấn đèn nháy' },
      { giay: 3, nhip: 0, p: [nha(-1.2, 1.8, -.4), nha(-1.8, 1.55, -1)], n: [nha(-3.5, .8, -2.1), nha(-3.6, .7, -2.1)], ten: 'Cơm tất niên, Táo quân', viec: 'Mời cả nhà xơi cơm, bật tivi' },
    ],
  },
  5: {
    ten: 'Đêm 30', khi: '23 giờ, trước Đền Tây',
    chuyen: 'Đoàn xông đền rước đuốc từ Đền Tây, đi giữa làng tới Đền Đông cho kịp giao thừa.',
    cach: ['Bấm “Nhận đuốc” rồi đi theo đoàn. Nút “Theo đoàn” để tự đi, rảnh tay ngắm.', 'Kiệu xoay thì bấm “Chạy vào đỡ kiệu”. Dọc đường châm đuốc giúp ba nhà.', 'Tới Đền Đông: đón giao thừa, thắp hương, bắn pháo hoa.'],
    canh: k => { const X = k.DT ? 175.4 : 183; let cho = 0; return [
      { giay: 3.6, nhip: 1, sd: [X - 8, 2.6], p: [pt(X + 13, 2.4, 3.6), pt(X + 6.5, 1.2, 2.2)], n: [pt(X - 6, 0, 1.6), pt(X - 5, 0, 1.5)], ten: 'Đội lân, hàng đuốc', viec: 'Nhận đuốc, đi cùng đoàn' },
      { giay: 3.2, nhip: 1, sd: [X - 40, 2.8], p: [pt(X - 31, 3.4, 2.8), pt(X - 35, 3.3, 2.3)], n: [pt(X - 39, 0, 1.7), pt(X - 41, 0, 1.7)], ten: 'Kiệu và trống chiêng', viec: 'Kiệu xoay thì chạy vào đỡ' },
      { giay: 2.8, nhip: 1, sd: [203, 0], p: [pt(202, .8, 2.4), pt(206.6, -.4, 1.8)], n: [pt(210, -3, 1.4), pt(210, -2.8, 1.3)], ten: 'Người chờ bên đường', viec: 'Châm đuốc giúp họ' },
      { giay: 3.2, nhip: 1, sd: [1500, 2], p: [den(22, 4.4, 4), den(15, 3, 1.6)], n: [den(0, 3, 0), den(-2, 3.2, 0)], ten: 'Cửa Đền Đông', viec: 'Chờ trống sang canh, vào thắp hương' },
      { giay: 4.2, nhip: 1, sd: [1500, 2], p: [den(25, 2.2, -5), den(24, 2.4, -4)], n: [den(2, 12, 0), den(-4, 17, 0)], ten: 'Giao thừa', viec: 'Bắn pháo hoa ở bất cứ đâu',
        moi: dt => { cho -= dt; if (cho <= 0) { cho = .38; const p = den(-26 - Math.random() * 20, 0, Math.random() * 44 - 22); k.D30.banLen(V(p.x, 0, p.z), 24 + Math.random() * 14, 1.3) } } },
    ] },
  },
  11: {
    ten: 'Về chùa Gạo', khi: 'Quá nửa đêm, mùng 1 Tết',
    chuyen: 'Lễ ở Đền Đông xong, bà con cầm đuốc về chùa thắp hương, xin lộc đầu năm.',
    cach: ['Đi theo dòng người vào cổng chùa, tới đâu bấm nút vàng ở đó.', 'Thỉnh chuông: đợi chày đưa đúng nhịp rồi bấm cho chuông ngân dài.', 'Sư ông lì xì và cho ba món lộc, giữ được sang các chương sau.'],
    canh: k => [
      { giay: 3.4, nhip: 1, canh: viec(k, 1), p: [chua(2.5, 2.2, .3), chua(-6.4, 2.1, 0)], n: [chua(-22, 4.4, 0), chua(-24, 4.6, 0)], ten: 'Cổng chùa', viec: 'Cắm đuốc, vái Quan Âm, đi quanh tháp' },
      { giay: 2.9, nhip: 1, canh: viec(k, 4), p: [V(86.2, 2.4, -204.8), V(84.8, 2.25, -205.1)], n: [V(81.3, 2, -205.7), V(81.2, 2.05, -205.7)], ten: 'Chính điện', viec: 'Để dép ngoài hiên, thắp ba nén hương' },
      { giay: 2.9, nhip: 1, canh: viec(k, 5), p: [V(85.8, 2.4, -203.5), V(84.9, 2.2, -203.4)], n: [V(83.1, 1.8, -203.2), V(83.1, 1.85, -203.2)], ten: 'Sư ông', viec: 'Chúc Tết, nhận lì xì và ba món lộc' },
      { giay: 2.9, nhip: 1, canh: viec(k, 9), p: [V(93, 1.8, -195.3), V(92.2, 1.65, -195.9)], n: [V(89.2, 1.8, -196.6), V(89.2, 1.7, -196.6)], ten: 'Lầu chuông', viec: 'Thỉnh ba tiếng chuông đầu năm' },
      { giay: 3.6, nhip: 1, canh: viec(k, 11), p: [V(103.6, 3.8, -192.6), V(103.2, 3.6, -193)], n: [V(97.4, 3.4, -202.6), V(97.4, 2.6, -202.4)], ten: 'Hoa đăng chân tháp', viec: 'Thắp nến, gửi một điều ước, rồi uống chè với các cụ' },
    ],
  },
  9: {
    ten: 'Mùng 1', khi: 'Sáng mùng Một Tết',
    chuyen: 'Thắp hương, chúc bố mẹ, rồi cả nhà đi bộ chúc Tết bên nội, bên ngoại.',
    cach: ['Chọn áo mới, rồi làm theo nút vàng. Tới nhà ai thì chọn câu chúc.', 'Ô ăn quan: chạm một ô có sỏi bên mình, chọn rải trái hay phải.', 'Ném vòng: canh vệt vàng thẳng cổ chai rồi bấm “Tung”.'],
    canh: k => [
      { giay: 2.9, nhip: 1, canh: viec(k, 0), p: [nha(4.8, 2.5, 12), nha(3.4, 2, 10.8)], n: [nha(0, 1.4, 1), nha(0, 1.4, 1)], ten: 'Sân nhà sáng mùng Một', viec: 'Chọn áo mới, vào nhà thắp hương' },
      { giay: 2.8, nhip: 1, canh: viec(k, 2), p: [nha(.6, 2.1, -.4), nha(.4, 1.9, -1.4)], n: [nha(.45, 1.5, -3.9), nha(.45, 1.5, -3.9)], ten: 'Chúc Tết bố mẹ', viec: 'Chọn câu chúc, nhận phong bao' },
      { giay: 2.8, nhip: 1, canh: viec(k, 5), p: [nha(0, 1.9, 2.3), nha(.2, 1.7, 1.5)], n: [nha(.6, 1.1, -2.2), nha(.6, 1.1, -2.2)], ten: 'Bên nội', viec: 'Mừng thọ cụ, uống chén chè' },
      { giay: 2.8, nhip: 1, canh: viec(k, 9), p: [nha(.6, 1.9, 2.4), nha(.2, 1.65, 1.7)], n: [nha(-.3, 1, -2.4), nha(-.3, 1, -2.4)], ten: 'Bên ngoại', viec: 'Lì xì cho các em, ăn miếng mứt' },
      { giay: 2.8, nhip: 1, canh: viec(k, 14), p: [nha(2, 2, 9.6), nha(1, 1.6, 7.6)], n: [nha(.7, .4, 5.4), nha(.6, .15, 5.4)], ten: 'Ô ăn quan', viec: 'Rải sỏi ăn quan với bọn trẻ' },
      { giay: 2.8, nhip: 1, canh: viec(k, 16), p: [nha(4.2, 1.8, 8.2), nha(3.3, 1.4, 7.2)], n: [nha(3.2, .4, 5.2), nha(3.2, .35, 5.2)], ten: 'Ném vòng cổ chai', viec: 'Canh cho trúng rồi tung' },
    ],
  },
  10: {
    ten: 'Phố Mới', khi: 'Tối mùng 2, quán gần Cầu Gạo',
    chuyen: 'Hẹn bạn cũ ra quán uống nước, chuyện trò, hát một bài rồi đi dạo ra cầu.',
    cach: ['Đi tới quán, gặp bạn trước cửa. Gọi nước ở quầy, lên sân tầng hai ngồi.', 'Đoán xu: nhìn theo cái cốc có đồng xu rồi chọn.', 'Karaoke: chữ chạy tới vạch thì bấm nút bên đó.'],
    canh: k => { const thu = n => () => { k.chuongNay().thu(n) }; return [
      { giay: 2.7, nhip: 1, sd: [SQ, 0], p: [pmoi(11, 3, -7.4), pmoi(8.6, 2.3, -4.4)], n: [pmoi(0, 3.6, 0), pmoi(0, 3, 0)], ten: 'Trước quán Phố Mới', viec: 'Bạn bè đợi ngoài cửa' },
      { giay: 2.1, tha: 1, nhip: 1, canh: thu('quay'), p: [V(546.8, 1.9, -58.4), V(547.8, 1.7, -57.8)], n: [V(550.9, 1.4, -56.7), V(550.8, 1.4, -56.8)], ten: 'Quầy nước', viec: 'Gọi trà sữa, cà phê, chè nóng' },
      { giay: 2.4, tha: 1, nhip: 1, canh: thu('ban'), p: [V(551.4, 6.4, -63.6), V(550, 5.4, -58.4)], n: [V(549.4, 4.2, -59.2), V(550, 4.3, -60)], ten: 'Bàn trên sân tầng hai', viec: 'Uống nước, chuyện trò, đoán xu' },
      { giay: 2.2, tha: 1, nhip: 1, p: [V(549.2, 5.8, -54.6), V(548.2, 5.5, -53.6)], n: [V(545.2, 5.3, -52.4), V(545.2, 5.35, -52.4)], ten: 'Karaoke', viec: 'Hát theo chữ chạy' },
      { giay: 2.1, tha: 1, nhip: 1, canh: thu('cay'), p: [V(547, 5.5, -61.2), V(546.2, 5.1, -60.2)], n: [V(545, 4.3, -58.2), V(545, 4.3, -58.2)], ten: 'Bàn các bác', viec: 'Xin chén chè, xem rít điếu cày' },
      { giay: 2.5, tha: 1, nhip: 1, canh: thu('cau'), p: [V(752, 2.8, -29.6), V(748.6, 1.9, -28.2)], n: [V(741.3, 1.4, -24.4), V(741.3, 1.2, -24.4)], ten: 'Cầu Gạo', viec: 'Đi dạo hóng gió rồi chào nhau ra về' },
    ] },
  },
  6: {
    ten: 'Mùng 6', khi: '8 giờ sáng, trước Đền Đông',
    chuyen: 'Cả làng rước kiệu từ Đền Đông về Đền Tây, có rồng vàng, rồng xanh và rồng mây.',
    cach: ['Đi theo đoàn, kéo nhìn quanh lúc nào cũng được.', 'Múa rồng: rồng lượn bên nào bấm “Trái”, “Phải” theo bên đó.', 'Kiệu xoay giữa đường thì chạy vào đỡ.'],
    canh: k => [
      { giay: 3, nhip: 1, sd: [1512, -2], moi: gan6(k, 1512), p: [pt(1531, -1.6, 3.2), pt(1524, -1.4, 2)], n: [pt(1512, 0, 1.6), pt(1514, 0, 1.3)], ten: 'Đội lân mở đường', viec: 'Đi theo đoàn từ Đền Đông' },
      { giay: 3.2, nhip: 1, sd: [1496, -2], moi: gan6(k, 1496), p: [pt(1508, -3, 3), pt(1504.5, -3.2, 2.6)], n: [pt(1498, .2, 2.2), pt(1493, .4, 2)], ten: 'Rồng vàng', viec: 'Vào cầm sào, múa cùng đội' },
      { giay: 3, nhip: 1, sd: [1440, -2], moi: gan6(k, 1440), p: [pt(1455, -1.6, 2.8), pt(1449, -2.6, 2.7)], n: [pt(1441, 0, 1.8), pt(1434, 0, 1.8)], ten: 'Rồng xanh, rồng mây', viec: 'Đứng xem cả đoàn đi qua' },
      { giay: 3, nhip: 1, sd: [1376, -2], moi: gan6(k, 1376), p: [pt(1386, -3.8, 2.8), pt(1381, -3.6, 2.2)], n: [pt(1375, 0, 1.8), pt(1374, 0, 1.7)], ten: 'Kiệu Thánh', viec: 'Chạy vào đỡ khi kiệu xoay' },
      { giay: 3.4, nhip: 1, sd: [90, 0], moi: gan6(k, 90), p: [pt(86, 3.4, 3.4), pt(94, 3.2, 2.9)], n: [pt(101, -6, 3), pt(101, -6.6, 3)], ten: 'Đền Tây', viec: 'Đón kiệu về, rồng chầu trước cổng' },
    ],
  },
  7: {
    ten: 'Hội làng', khi: 'Tháng Ba âm lịch, Đám Hát và ao vuông',
    chuyen: 'Ba năm một lần, làng Gạo mở hội Thái bình xướng ca, mừng đất nước thái bình.',
    cach: ['Đi dạo sân hội, tới gần trò nào thì bấm nút vàng. Hoặc bấm “Chọn trò chơi”.', 'Phần lớn trò dùng hai nút trái, phải; nút giữa để vồ, đập, chèo.', 'Sang ao vuông để đi cầu kiều, đu tre, bắt vịt. Chơi trò nào trước cũng được.'],
    xong: () => { const b = document.getElementById('viec'); if (b.classList.contains('co')) b.click() },
    canh: k => { const H = () => k.chuongNay().trong.H, ban = (x, y, z) => { const { M, O } = H().co.trong, q = O / 2.3; return V(x * q, y * q, z * q).applyMatrix4(M) }; return [
      { giay: 2.6, nhip: 1, p: [pt(422, 30, 2.4), pt(434, 31, 3.2), pt(448, 32, 4.2)], n: [pt(440, 20, 0), pt(452, 18, .4), pt(468, 15, 1.2)], ten: 'Sân hội Đám Hát', viec: 'Đua thuyền tải lương trên ao' },
      { giay: 1.8, nhip: 1, p: [V(24.6, 2.9, -32.6), V(26.8, 2.3, -31.2)], n: [V(32.1, 1.6, -27.7), V(32.1, 1.4, -27.7)], ten: 'Hát trống quân', viec: 'Chọn câu đối lại cho khớp vần' },
      { giay: 1.7, nhip: 1, p: [V(28, 3.1, -47), V(27.8, 2, -47.1)], n: [V(28.9, .3, -46.5), V(28.9, .2, -46.5)], ten: 'Chiếu bầu cua', viec: 'Đặt xu trong trò chơi, chờ mở bát' },
      { giay: 2.1, nhip: 1, canh: () => { const m = k.moi; H().ao.dao('dau'); k.moi = m }, p: [V(-236, 15, 446), V(-222, 8, 432)], n: [V(-238, 0, 402), V(-232, 0, 404)], ten: 'Ao vuông cuối làng', viec: 'Nhiều trò dưới nước, trên đảo' },
      { giay: 1.7, nhip: 1, p: [() => kieu(3, 10, 3.6), () => kieu(5, 8.4, 2.8)], n: [() => kieu(7, 0, 1.6), () => kieu(8, 0, 1.6)], ten: 'Đi cầu kiều', viec: 'Giữ thăng bằng, giật cờ rồi quay về bờ' },
      { giay: 1.7, nhip: 1, p: [() => td(9.5, 8.5, 2.7), () => td(8.4, 7.4, 2.3)], n: [() => V(DU.x, 3.3, DU.z), () => V(DU.x, 3.6, DU.z)], ten: 'Đu tre', viec: 'Nhún đúng nhịp cho bay cao' },
      { giay: 1.7, nhip: 1, p: [V(-283, 3.2, 384.4), V(-281, 2.6, 382.6)], n: [V(-271, -.6, 374), V(-270.6, -.7, 373.4)], ten: 'Bắt vịt', viec: 'Lội ao, tới gần thì vồ' },
      { giay: 1.7, nhip: 1, p: [V(-248, 4.2, 420.6), V(-248.6, 3, 419)], n: [V(-252, .4, 412.6), V(-251.4, .5, 414)], ten: 'Đá gà, bắt lợn, đập niêu', viec: 'Các trò trên đảo giữa ao' },
      { giay: 2.4, nhip: 1, canh: () => { const h = H(); h.ao.an(); h.san.hien(true); k.may = null; h.co.vao(); k.may = null },
p: [() => ban(0, 17, 21), () => ban(0, 13.4, 16.6)], n: [() => ban(0, 0, 3), () => ban(0, 0, 4)], ten: 'Cờ đèn trên ao', viec: 'Chạm quân để chọn, chạm chấm xanh để đi' },
    ] },
  },
  12: {
    ten: 'Phở Đăng', khi: 'Ngã tư chợ Gạo',
    chuyen: 'Quán quen, sáng tối đều đông. Vào làm một bát nóng.',
    cach: ['Gọi món ở quầy, tìm chỗ ngồi.', 'Vắt chanh, thêm ớt, thả rau rồi mới ăn.', 'Hai nút: “Húp nước” và “Gắp một đũa”. Ăn xong trả bằng xu trong ví.'],
    canh: () => [
      { giay: 2.8, nhip: 1, sd: [1660.5, -1], p: [pho(10.99, 3, -4.37), pho(8.83, 2.4, -0.86)], n: [pho(4.39, 2.8, -0.19), pho(4.21, 2.6, -0.10)], ten: 'Quán phở Đăng', viec: 'Vào quán, gọi một bát' },
      { giay: 2.8, nhip: 1, p: [pho(6.26, 1.95, 1.51), pho(5.28, 1.7, 1.60)], n: [pho(2.92, 1.2, 1.89), pho(2.83, 1.2, 1.94)], ten: 'Quầy phở', viec: 'Chọn tái, chín hay nạm, thêm quẩy' },
    ],
  },
  13: {
    ten: 'Tạp hóa Trang Đương', khi: 'Ngã tư chợ Gạo',
    chuyen: 'Mợ Thương bán hàng, vui tính nhất chợ. Ghé mua quà vặt, buôn dăm câu chuyện.',
    cach: ['Chọn “Mua quà vặt” hoặc “Buôn chuyện với mợ”.', 'Mua xong bóc ra ăn luôn hay bỏ vào túi đều được. Trả bằng xu trong ví.'],
    canh: () => [
      { giay: 2.8, nhip: 1, sd: [1644, -.6], p: [tap(10.49, 2.6, -1.12), tap(7.15, 2.2, -0.50)], n: [tap(1.93, 2.9, 0.04), tap(1.37, 2.4, 0.14)], ten: 'Tạp hóa Trang Đương', viec: 'Hàng bày tràn ra hè' },
      { giay: 2.8, nhip: 1, p: [tap(3.98, 1.9, 0.23), tap(3.03, 1.65, 0.19)], n: [tap(0.93, 1.35, 0.08), tap(0.93, 1.35, 0.08)], ten: 'Mợ Thương', viec: 'Mua quà vặt, buôn chuyện' },
    ],
  },
  14: {
    ten: 'Sân bóng', khi: 'Đối diện ủy ban',
    chuyen: 'Chiều nào sân cũng đông: người đá bóng, người xem văn nghệ.',
    cach: ['Đá giao hữu: cần trái để chạy, “Chuyền”, giữ “Sút” rồi thả.', 'Phạt đền: kéo để ngắm, giữ “Sút” lấy lực.', 'Mỏi chân thì ngồi xem múa quạt, trống hội.'],
    canh: k => [
      { giay: 3.2, nhip: 1, sd: [1384, 3], p: [SAN(38, 13, -26), SAN(38, 9.6, -20)], n: [SAN(38, 0, 2), SAN(38, 0, .4)], ten: 'Đá giao hữu', viec: 'Chạy, chuyền, sút cùng đội áo đỏ' },
      { giay: 2.8, nhip: 1, p: [V(-114.6, 3.2, -335.6), V(-112.8, 2.3, -338.2)], n: [V(-105, 1.2, -350.8), V(-105, 1.1, -350.9)], ten: 'Sút phạt đền', viec: 'Ngắm góc, dồn lực rồi sút' },
      { giay: 3, nhip: 1, canh: () => { k.san.mua = 1 }, p: [SAN(27, 3.2, 37), SAN(31.5, 2.2, 37)], n: [SAN(46, 2.9, 37), SAN(46, 2.7, 37)], ten: 'Xem văn nghệ', viec: 'Múa quạt, trống hội trên sân khấu' },
    ],
    xong: k => { k.san.mua = 0 },
  },
}
