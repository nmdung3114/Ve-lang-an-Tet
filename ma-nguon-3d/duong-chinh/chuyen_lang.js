// Trang "Chuyện làng": đọc về làng Gạo, mỗi mục ghi rõ nguồn. Mở từ màn đầu và từ menu trong game.
// Sửa chữ thì sửa ở BAI; thêm nguồn thì thêm vào NGUON. Bản tổng hợp đầy đủ: 18-chuyen-lang-nguon.md
import { CAI_DAT, VONG } from './dang_ky.js'
import { cuon } from './cuon.js'
const $ = i => document.getElementById(i)

// nguồn: [tên bài, nơi đăng, địa chỉ]
const NGUON = {
  ke: ['Lời người làng Gạo kể cho nhóm làm trò chơi, tháng 12/2026'],
  bnd12: ['Đặc sắc nét văn hoá dân gian trong hội làng Quả Linh', 'Báo Nam Định, 2/2012', 'baonamdinh.vn/channel/5093/201202/dac-sac-net-van-hoa-dan-gian-trong-hoi-lang-Qua-Linh-2152655/'],
  bnd19: ['Bảo tồn, phát huy nghệ thuật múa tứ linh trong các hoạt động văn hóa cộng đồng ở Vụ Bản', 'Báo Nam Định, 1/2019', 'baonamdinh.vn/channel/5087/201901/bao-ton-phat-huy-nghe-thuat-mua-tu-linh-trong-cac-hoat-dong-van-hoa-cong-dong-o-vu-ban-2528468/'],
  bnd20: ['Thành Lợi bảo tồn, phát huy giá trị văn hoá truyền thống', 'Báo Nam Định, 2/2020', 'baonamdinh.vn/channel/5087/202002/thanh-loi-bao-ton-phat-huy-gia-tri-van-hoa-truyen-thong-2535582/'],
  bnd23: ['Lễ hội Thái bình xướng ca, nơi hội tụ những giá trị văn hóa truyền thống', 'Báo Nam Định, 3/2023; Sở Văn hóa, Thể thao và Du lịch Nam Định đăng lại', 'baonamdinh.vn/van-hoa-nghe-thuat/202303/le-hoi-thai-binh-xuong-ca-noi-hoi-tu-nhunggia-trivan-hoa-truyen-thong-bfc3449/'],
  tet25: ['Đặc sắc lễ chạp Tổ, xông Đền đêm Giao thừa ở làng Gạo', 'Báo Nam Định, 1/2025', 'baonamdinh.vn/bao-tet-nam-dinh-online/202501/dac-sac-le-chap-to-xong-den-dem-giao-thua-o-lang-gao-6364997/'],
  bnd25: ['Sắc màu văn hóa lễ hội Thái bình xướng ca', 'Báo Nam Định, 4/2025', 'baonamdinh.vn/van-hoa-nghe-thuat/202504/sac-mau-van-hoa-le-hoi-thai-binh-xuong-ca-c6b364b/'],
  hnm: ['Tục “xông đền, xông điện, xông nhà thờ họ, xông nhà” làng Gạo được công nhận là Di sản văn hóa phi vật thể quốc gia', 'Hà Nội Mới, 18/12/2024', 'hanoimoi.vn/tuc-xong-den-xong-dien-xong-nha-tho-ho-xong-nha-lang-gao-duoc-cong-nhan-la-di-san-van-hoa-phi-vat-the-quoc-gia-687817.html'],
  ktdt25: ['Nam Định: Lễ đón nhận Di sản văn hoá phi vật thể quốc gia tục “xông đền, xông điện, xông nhà thờ họ, xông nhà” đêm giao thừa', 'Kinh tế & Đô thị, 6/4/2025', 'kinhtedothi.vn/nam-dinh-le-don-nhan-di-san-van-hoa-phi-vat-the-quoc-gia-tuc-xong-den-xong-dien-xong-nha-tho-ho.664006.html'],
  ktdt24: ['Tục xông đền, xông nhà đêm giao thừa: di sản văn hóa độc đáo Nam Định', 'Kinh tế & Đô thị, 18/12/2024', 'kinhtedothi.vn/tuc-xong-den-xong-nha-dem-giao-thua-di-san-van-hoa-doc-dao-nam-dinh.html'],
  nd25: ['Sau sắp xếp, Nam Định có 57 đơn vị hành chính cấp xã', 'Nhân Dân, 28/4/2025', 'nhandan.vn/sau-sap-xep-nam-dinh-co-57-don-vi-hanh-chinh-cap-xa-post875787.html'],
  dddn: ['Nam Định: Nâng cao thương hiệu làng nghề', 'Diễn đàn Doanh nghiệp, 10/4/2023', 'diendandoanhnghiep.vn/nam-dinh-nang-cao-thuong-hieu-lang-nghe-10046431.html'],
}

// các mục: t tên mục, c các đoạn (chuỗi là đoạn văn, mảng là câu ca từng dòng), n nguồn
const BAI = [
  { t: 'Làng ở đâu', c: [
    'Làng Gạo, tên chữ là Quả Linh, trước thuộc xã Thành Lợi, huyện Vụ Bản, tỉnh Nam Định. Từ năm 2025, xã Thành Lợi nhập vào phường Trường Thi, nay thuộc tỉnh Ninh Bình.',
    'Xã nằm ở miền hạ huyện Vụ Bản, có quốc lộ 10 và đường sắt chạy qua. Một con ngòi chảy suốt làng, phình ra thành ao Đồng Đoài trước Đám Hát.',
    'Theo người làng, đi từ đầu làng vào thì gặp Đền Đông và trường cấp 1, tới ngã tư chợ, rồi chùa Gạo, Đám Hát ở giữa làng, và Đền Tây ở cuối làng, nhìn ra con ngòi.',
  ], n: ['ke', 'ktdt25', 'nd25', 'bnd23'] },
  { t: 'Tên làng', c: [
    'Xưa làng gọi là Kẻ Gạo, tên chữ là Cảo Linh, sau đổi thành Quả Linh. Người làng vẫn quen gọi là làng Gạo.',
    'Vì sao là “Gạo”, có hai cách kể. Theo Báo Nam Định, làng có chợ bán nhiều gạo. Lại có tương truyền rằng nơi đây xưa là kho lương của nhà Trần, gọi là “đụn gạo”.',
  ], n: ['hnm', 'bnd12', 'bnd23'] },
  { t: 'Lịch sử', c: [
    'Tương truyền từ thời Hùng Vương, mười tám dòng họ từ nhiều nơi về đây khai đất lập làng. Người làng gọi các cụ là “thập bát gia tiên”.',
    'Tương truyền thời Đinh, Tiền Lê đến thời Trần, triều đình đặt kho lương ở làng. Làng có đội thuyền nan chở thóc theo đường sông vào hành cung Thiên Trường, góp sức cho quân dân nhà Trần ba lần thắng giặc Nguyên Mông.',
    ['Cả làng chuyển thóc nhà Vua', 'Đủ cho quân sĩ bốn mùa lương ăn'],
    'Xưa làng có bốn giáp, mười chín ngõ, mỗi ngõ một điếm canh. Điếm vừa để canh gác, vừa là chỗ họp bàn, đánh cờ, vui chơi. Bài báo năm 2012 ghi còn mười một điếm.',
    'Những năm chiến tranh, hội làng không mở được đều. Đến năm 1992 hội được khôi phục và giữ tới nay.',
  ], n: ['bnd12', 'bnd23', 'bnd25', 'tet25'] },
  { t: 'Đền Đông, Đền Tây', c: [
    'Đền Đông, còn gọi là Đền Gạo, ở đầu làng. Đền thờ Đô Thiên tôn thần, vị thần nông nghiệp lúa nước, và mười tám cụ tổ lập làng. Đền được xếp hạng di tích quốc gia năm 1993. Bài báo năm 2012 lại ghi nơi được công nhận là Đình Hát, năm 1992.',
    'Đền Tây ở cuối làng, cạnh trường mầm non, nhìn ra con ngòi. Đền từng bị chiến tranh phá. Người làng cho biết đền đã dựng lại từ lâu.',
    'Đám Hát ở giữa làng, trước mặt là ao Đồng Đoài, cao chừng mười mét, tám mái, mười sáu cột. Ở đây thờ Đức Thánh Trần, mười tám cụ tổ và các vị thần bản cảnh. Hội làng mở ở sân này.',
    'Làng còn có chùa Gạo, điện thờ và từ đường của các dòng họ.',
  ], n: ['ke', 'bnd23', 'bnd25', 'bnd12'] },
  { t: 'Lễ hội', c: [
    'Hội Thái bình xướng ca mở ba năm một lần, vào năm Dần, Thân, Tỵ, Hợi, nay từ mùng 9 đến 11 tháng Ba âm lịch. Tương truyền sau trận Bạch Đằng năm 1288, vua Trần cho làng mở hội ca hát mừng thắng trận.',
    ['Vua Trần có lệnh tuyển binh', 'Chống giặc Nguyên thắng, thái bình xướng ca', 'Ba năm một lệ làng ta', 'Dần, Thân, Tỵ, Hợi múa ca tưng bừng'],
    'Phần lễ có rước kiệu Thánh từ Đền Đông, Đền Tây và nhang án mười tám họ về Đám Hát. Phần hội có đua thuyền tải lương, dệt vải trên hồ, cờ đèn dưới nước, hát trống quân, tổ tôm điếm, chơi đu, đi cầu kiều, bắt vịt, đấu vật.',
    'Trò dựng Đình Đụn thì cả làng góp sức: đình dài mười lăm mét, cao tám mét, vật liệu lo trước hàng tháng, dựng lên trong một ngày. Ngày hội xưa mỗi bài báo ghi một khác, nên ở đây chỉ ghi ngày hội bây giờ.',
    'Hội được ghi danh di sản văn hóa phi vật thể quốc gia ngày 2/2/2023, theo Quyết định 155/QĐ-BVHTTDL.',
    'Mỗi năm, mùng 6 tháng Giêng là hội chính của làng. Buổi sáng, làng rước kiệu từ Đền Đông về Đền Tây, có rồng vàng, rồng xanh, rồng mây. Rồng vàng tượng trưng cho vua Trần, rồng xanh tượng trưng cho nhân dân.',
  ], n: ['ke', 'bnd23', 'bnd25', 'bnd12'] },
  { t: 'Nghề', c: [
    'Làng Gạo có nghề dệt vải. Trong hội, mỗi xóm cử một người ngồi khung cửi trên bè giữa ao, dệt thi một vuông vải; rơi thoi là thua. Trên bờ bà con hát bài “Làng Gạo dệt vải” theo điệu trống quân.',
    ['Ai về làng Gạo quê em', 'Có nghề dệt vải, quẫy quàng thoi đưa', 'Nghề dệt mẹ cha ngày xưa', 'Cú kêu chân dận, thoi đưa nhịp nhàng', 'Đưa thoi, tua suốt rộng ngang', 'Dệt ra tấm vải, công chàng công em', 'Trẻ, già, trai, gái nghề quen', 'Có nghề dệt vải quê em đẹp giàu'],
    'Chợ Gạo là nơi buôn bán lớn trong vùng.',
    'Xóm Bến có nghề làm rồng mây, tức là rồng bện bằng cây mây. Mây hiếm dần, nên nay chủ yếu múa đôi rồng vải vàng và xanh.',
  ], n: ['bnd23', 'bnd25', 'bnd20', 'bnd19', 'ktdt25', 'dddn'] },
  { t: 'Phong tục Tết', c: [
    'Rằm tháng Chạp là ngày chạp làng. Từ mùng 8 đến 25 tháng Chạp, các họ lần lượt chạp họ. Con cháu về thắp hương, nghe các cụ kể chuyện tổ tiên, trẻ mới sinh được làm lễ vào họ. Dịp này làng và các họ chọn người xông đền, xông nhà thờ.',
    'Giáp Tết, thanh niên rủ nhau giăng đèn lồng, đèn led dọc đường làng. Nhà nào cũng dọn dẹp, mua đào quất, gói bánh chưng.',
    'Ba mươi Tết, cả nhà ăn cơm tất niên, xem Táo quân rồi ra đường xem xông đền. Khoảng 23 giờ, đoàn rước đuốc đi từ Đền Tây, qua giữa làng, tới Đền Đông. Sau đó các dòng họ rước về nhà thờ họ.',
    'Theo Báo Nam Định, người xông đền phải từ sáu mươi tuổi, khỏe mạnh, đức độ, con cháu đề huề. Người xông đền mặc áo đỏ, người xông nhà thờ họ mặc áo xanh. Ngọn đuốc đi đầu là để soi đường cho mười tám cụ tổ về lập làng.',
    'Đang rước, người khiêng có thể xoay kiệu nhiều vòng ngay trên đường, bà con chạy vào đỡ, rồi lại rước tiếp.',
    'Trống điểm sang canh, người xông mở cửa đền, chúc năm mới. Xong lễ ở Đền Đông, đoàn còn đi thắp hương ở Đám Hát, Đền Tây và chùa Gạo.',
    'Tục xông đền, xông điện, xông nhà thờ họ, xông nhà của làng là di sản văn hóa phi vật thể quốc gia, theo Quyết định 3990/QĐ-BVHTTDL ngày 10/12/2024.',
    'Mùng 3 Tết, làng làm lễ động thổ ở Đền Đông.',
  ], n: ['ke', 'tet25', 'hnm', 'ktdt24'] },
  { t: 'Câu ca', c: [
    'Nhắc nhau về chạp Tổ:',
    ['Dù ai đi đâu, về đâu', 'Nhớ ngày chạp Tổ rủ nhau cùng về'],
    'Lịch chơi Tết của làng:',
    ['Mùng một chơi Tết ở nhà', 'Mùng hai chơi điếm, mùng ba chơi đình', 'Mùng bốn chơi chợ Quả Linh', 'Mùng năm chợ Trình, mùng sáu chợ Gôi', 'Đến ngày mùng bảy thì thôi', 'Mùng tám sắm sửa đi chơi chợ Viềng'],
    'Hôm dựng Đình Đụn:',
    ['Trong làng bốn giáp thôn dân', 'Dựng kèo, kéo cột âm thầm vui thay', 'Đồng tâm kéo có một ngày', 'Kéo lên Đình Đụn cao ngây nhất trời', 'Tiếng đồn đã khắp mọi nơi', 'Cảo Linh vào đám ngất trời là cao'],
  ], n: ['tet25', 'bnd20', 'bnd23'] },
]

const the = (loai, chu) => { const e = document.createElement(loai); if (chu) e.textContent = chu; return e }
let o = null
// dựng trang một lần, lần đầu mở
const dung = () => {
  o = the('div'); o.id = 'cl'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-label', 'Chuyện làng')
  const nav = the('nav'), bai = the('div'), nut = []
  bai.className = 'bai'; nav.append(the('h2', 'Chuyện làng'))
  BAI.forEach((b, i) => {
    const s = the('section'), ng = the('ul'), n = the('button', b.t)
    s.append(the('h3', b.t))
    for (const d of b.c) {
      if (typeof d === 'string') { s.append(the('p', d)); continue }
      const q = the('blockquote')
      d.forEach((x, j) => { if (j) q.append(the('br')); q.append(x) })
      s.append(q)
    }
    ng.className = 'ng'
    b.n.forEach((k, j) => {
      const [ten, noi, dc] = NGUON[k], l = the('li')
      l.append(the('b', j ? '' : 'Nguồn: '), noi ? ten + '. ' + noi + '. ' + dc : ten + '.')
      ng.append(l)
    })
    s.append(ng); bai.append(s); nav.append(n); nut.push(n)
    n.onclick = () => { bai.scrollTop = s.offsetTop - bai.offsetTop - (i ? 12 : 40) }
  })
  // tô mục đang đọc
  const danhDau = () => {
    const y = bai.scrollTop + bai.clientHeight * .3, S = [...bai.children]
    let j = 0
    S.forEach((s, i) => { if (s.offsetTop - bai.offsetTop <= y) j = i })
    if (bai.scrollTop + bai.clientHeight >= bai.scrollHeight - 4) j = S.length - 1
    nut.forEach((n, i) => n.classList.toggle('co', i === j))
  }
  bai.addEventListener('scroll', danhDau, { passive: true })
  const dong = the('button', 'Đóng'); dong.id = 'cldong'; dong.onclick = dongChuyen
  nav.append(dong); o.append(nav, bai); document.body.append(o)
  cuon(bai); cuon(nav)
  addEventListener('keydown', e => {
    if (!o.classList.contains('co')) return
    e.stopImmediatePropagation()
    const b = { ArrowDown: 60, ArrowUp: -60, PageDown: 260, PageUp: -260 }[e.code]
    if (e.code === 'Escape') dongChuyen(); else if (b) { bai.scrollTop += b; e.preventDefault() }
  }, true)
  o.addEventListener('wheel', e => e.stopPropagation(), { passive: true })
  danhDau()
}
const dongChuyen = () => o.classList.remove('co')
export const moChuyen = () => {
  const dau = !o
  if (dau) dung()
  o.classList.add('co')
  if (dau) o.querySelector('.bai').dispatchEvent(new Event('scroll'))
}

// biểu tượng cuốn sách cho vòng tùy chọn
const hinhSach = (c, w) => {
  const u = w / 24
  c.save(); c.scale(u, u); c.lineWidth = 1.8; c.lineJoin = c.lineCap = 'round'; c.strokeStyle = '#fff4dc'
  c.beginPath(); c.moveTo(12, 7); c.quadraticCurveTo(8, 4.4, 3, 5.4); c.lineTo(3, 18); c.quadraticCurveTo(8, 17, 12, 19.6)
  c.quadraticCurveTo(16, 17, 21, 18); c.lineTo(21, 5.4); c.quadraticCurveTo(16, 4.4, 12, 7); c.lineTo(12, 19.6); c.stroke(); c.restore()
}
CAI_DAT.push({ ma: 'chuyen-lang', ten: 'Chuyện làng', mo: moChuyen })
VONG.push({ ma: 'chuyen-lang', ten: 'Chuyện làng', nhom: 'khac', hinh: hinhSach, lam: moChuyen })
$('clmo').onclick = moChuyen
