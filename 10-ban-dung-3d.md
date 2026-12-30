# Bản dựng 3D "Về làng ăn Tết"

- **Tệp chạy: `ve-lang-an-tet.html`** (một tệp, không cần mạng). Mã nguồn: `ma-nguon-3d/duong-chinh/`, đóng gói bằng `dong.sh` (cần `three`, `esbuild`). Cách viết chương: `HUONG-DAN.md` trong đó.
- **Ưu tiên điện thoại xoay ngang.** Chế độ nhẹ tự bật; thử trên máy tính bằng cách thêm `?dt` vào địa chỉ.

## Bảy đoạn (chốt 29/12/2026, đã dựng đủ)
| Đoạn | Nội dung | Tệp |
|---|---|---|
| 1. Về làng | Từ trường cấp 3 đi vào, gặp người quen, đi nhờ xe | c1.js, c1_nguoi.js |
| 2. Chợ Tết | Chọn đào/quất, lá dong, một món thêm | c2.js |
| 3. Giăng đèn | Giữ thang, treo lồng đèn, bật đôi rồng | c3.js, c3_chung.js |
| 4. Chiều 30 | Quét sân, bánh chưng, cơm tất niên, Táo quân | c4.js, c4_nha.js |
| 5. Đêm 30 | Rước đuốc, xoay kiệu, giao thừa, pháo hoa | dem30.js |
| 6. Mùng 6 | Rước kiệu, múa lân, ba con rồng | c6*.js |
| 7. Hội làng | Đua thuyền, cầu kiều, đu tre, hát trống quân | c7*.js |
Thêm: đi dạo tự do, toàn cảnh làng phóng to thu nhỏ, tự bắn pháo hoa.

## Quy định
- **Không đưa lên claude.ai. Không bật chia sẻ trong mạng công ty.** Muốn đặt ở đâu phải hỏi trước.

## Tự thêm, không phải tư liệu của làng (chờ người làng duyệt)
- Tên nhân vật và lời thoại ở mọi đoạn; ba người chờ châm đuốc; nhạc rước là nhạc tự sinh.
- Giăng đèn: tấm cầu dao trên cột điện, bàn chè. Chiều 30: nội thất nhà, vùi khoai.
- Mùng 6: rồng múa vòng ở Đám Hát, ba kiệu, thứ tự đoàn theo báo 2016.
- Hội: dáng Đình Đụn (báo chỉ có kích thước) và vị trí đặt ở bến ao; người trao cờ đứng trên bè.

## Người làng đã xác nhận (29/12/2026)
Lân đi đầu đoàn đêm 30; trang phục khiêng kiệu, khiêng trống theo ảnh; mùng 6 có xoay kiệu và có người cầm cầu ngọc; tối giăng đèn bật luôn đôi rồng; cầu kiều theo ảnh; thêm bịt mắt bắt lợn, bịt mắt đập niêu, bắt vịt ở ao vuông.

## Còn cần hỏi
Đêm 30 có đội cầm cờ không, đi ở đâu; Đình Đụn thật trông thế nào; thứ tự đoàn mùng 6 (lân, rồng vàng và xanh, rồng mây, cờ, đao kiếm, trống, kiệu) đúng chưa.

## Cờ đèn trên ao (29/12/2026)
- Vào: đoạn Hội làng → Chọn trò chơi → Cờ đèn trên ao. Mã: `c7_co_luat.js` (luật cờ, máy đánh), `c7_co.js` (cảnh và cách chơi).
- Theo báo: bàn cờ chăng dây trên mặt nước, quân là đèn giấy, chơi ban đêm, chèo thuyền nhấc quân, xướng nước đi.
- Phần tự thêm: hai màu đỏ, xanh; hai thuyền mỗi bên một chiếc; vị trí trước Đám Hát; bốn thế cờ (không phải thế cờ cổ của làng); pháo hoa khi thắng.
- Có hai kiểu: thế cờ chiếu hết trong hai nước, và cả ván 32 quân đánh với máy. Có đi lại, chèo nhanh, ngồi trên thuyền.
- Đã thử: chọn quân, đi quân, bắt quân, chiếu hết ở thế "Hai xe sang sông", nghỉ chơi về sân. Chưa thử: điện thoại thật, âm thanh, đánh hết cả ván 32 quân.

## Yêu cầu mới của người dùng (29/12/2026)
1. Bản đồ nhỏ góc trên bên trái, chạm vào để chọn địa điểm muốn đến.
2. Trò bầu cua tôm cá gà hươu ở xóm Hát, ngồi ở bệ đường; có tiền (tiền chơi trong trò, không phải tiền thật), mỗi người một tài khoản.
3. Nút Quay lại chỉ lùi về việc ngay trước đó, không về từ đầu; các nút làm đẹp hơn.
4. Trò đá gà ở cùng chỗ bắt lợn.
5. Cầu kiều: đi ra phải quay lại được bờ mới tính thắng.
6. Thêm phần ra mộ mời các cụ về ăn Tết (tìm hiểu thêm).
7. Thêm phần mùng 1: đi chúc Tết, lì xì, có thêm trò chơi (yêu cầu 29/12/2026).
### Đã xong (29/12/2026)
- 1 Bản đồ (`bando.js`), 2 Bầu cua (`c7_bc.js`, ví `taikhoan.js`, khoảng sân cạnh Đám Hát, 100 xu ban đầu, hết xu được lì xì 50), 3 Nút Quay lại lùi từng việc và bộ nút mới.
- Nút Quay lại ở Giăng đèn và Chiều 30, đá gà, cầu kiều đi và về, ra mộ, mùng 1: đang làm.
- Tự thêm ở bầu cua: tên Bác Cả, Cô Hai, Cu Tí; bà cái lì xì khi hết xu. Ví lưu trên từng máy, không dùng chung giữa các máy.
- Đã thêm: 4 đá gà (`c7_ga.js`), 5 cầu kiều đi ra giật cờ rồi về bờ mới thắng. Đá gà: sới quây cót, ba con gà tía, ô, xám, hai hiệp có uống nước; cách chơi và dáng sới tự đặt, không cá cược.
- Đã thêm: 6 đoạn "Mời các cụ" ở Cồn Chùa (`c8.js`, `c8_dong.js`), nằm giữa Giăng đèn và Chiều 30, 16 chặng; nút Quay lại lùi từng việc cho Giăng đèn, Mời các cụ, Chiều 30.
- Tự thêm ở Cồn Chùa: lời ông kể chuyện nhà (không phải văn khấn), mộ không tên, đàn cò, tờ lịch số 29. Cần hỏi: mặt lăng quay hướng nào, đường vào cồn phía nào, có hóa vàng tại mộ không.
- Đang làm: con lân mới theo ảnh, đoạn mùng 1.
- Đã thêm: con lân mới theo ảnh mẫu người dùng gửi (`lan.js`), dùng ở Đêm 30 và Mùng 6, bốn màu lông, không còn hình người bên trong.
8. Nhân vật đi được bằng xe máy cho nhanh, xe Wave đen (yêu cầu 29/12/2026).
9. Ở đoạn nào cũng nhìn được toàn cảnh làng (yêu cầu 29/12/2026). Cảnh đang chơi tạm dừng trong lúc nhìn.
- Đã thêm: 8 xe Wave đen tự lái (`xe_may.js`; đi dạo, Về làng, Chợ Tết), 9 toàn cảnh ở mọi đoạn (cảnh đang chơi tạm dừng rồi về đúng chỗ). Đang làm: Phố Mới, chùa Gạo, hai quán ngã tư.
10. Toàn cảnh nhìn được cả ban ngày. 11. Đối diện ủy ban có sân bóng đá nhân tạo, khoảng đất rộng, một sân khấu, thường rất đông người ra chơi. 12. Có phần giới thiệu ở đầu và dấu ấn "nmdung3114" ở mọi nơi (người dùng xin đề xuất). (29/12/2026)
- Đã thêm: 10 toàn cảnh ban ngày; đoạn mở đầu bay vào làng (`dau.js`), chữ nmdung3114 chỉ ở góc màn hình; đường Chợ Gạo kéo dài qua Cầu Gạo tới nghĩa trang Quả Linh (`canh3.js`, tuyến s=3000+), quán Phố Mới hai tầng (`canh3_quan.js`), đoạn Phố Mới (`c10*.js`). Xe Wave chạy liền từ làng ra quán.
- Tự thêm ở Phố Mới: tên Linh, Tuấn, Hà, Đức, chị Hoa, bác Thịnh, lời thoại, giá xu, thực đơn, bài hát "Về Phố Mới". Toàn cảnh chưa có khu này.
- Đang làm: chùa Gạo, hai quán ngã tư, sân bóng.
- Đã thêm: 13 chùa Gạo có tháp và đoạn Về chùa Gạo. Đang làm: hai quán ngã tư, sân bóng.
- Đã thêm: 14 tạp hóa Trang Đương, phở Đăng; nút "Vào ngồi với bạn" khi đi dạo tới quán Phố Mới. Đang làm: sân bóng.
- Đã thêm: 11 sân bóng đối diện ủy ban (`san_bong.js`, `san_tran.js`, `c14*.js`): đá giao hữu, phạt đền, văn nghệ. Sân thật cách đường chừng 23 m, trong bản dựng 14 m; vị trí sân khấu là phỏng đoán. Đã bỏ đài tưởng niệm và ba pa nô ở chỗ đó, cần hỏi lại.
- 29/12/2026: chạy lại cả 14 đoạn trong một lần, không lỗi, 61 khung/giây trên máy này. Chưa thử điện thoại thật, chưa nghe tiếng.
- Toàn cảnh chưa có Phố Mới, sân bóng, Cồn Chùa.
- Đã thêm Phố Mới, Cầu Gạo, sân bóng, ủy ban, Cồn Chùa vào toàn cảnh (ngày và đêm).
## Tối ưu cho điện thoại (29/12/2026)
Đo bằng Chrome giả lập cảm ứng, bộ xử lý làm chậm 4 lần, card đồ họa vẫn là của máy tính (`thu/domay.mjs`).
| | Trước | Sau |
|---|---|---|
| Mở trang | 8,5–10,9 giây | 6,8–7,0 giây |
| Ảnh vân | 287 MB | 77 MB |
| Đền Tây ban ngày | 31 khung/giây, vẽ 1.423 vật | 76 khung/giây, 207 vật |
| Hội làng | 34 | 45 |
- Đã làm: mặt nước chỉ soi vật gần và trong tầm nhìn; ảnh vân thu nhỏ trên điện thoại; hàm dựng khối viết lại; giao diện cho máy 667x375 và 740x360.
- Chưa làm được: đo trên điện thoại thật (card đồ họa điện thoại yếu hơn nhiều), nghe tiếng.
### Tối ưu đợt 2 (29/12/2026), chỉ áp dụng trên điện thoại
- Vẽ ít hơn: người đi đường ngoài 125 m không vẽ, đồ nhỏ ở xa thôi vẽ, cây xa ít lá, tầm nhìn ban ngày 182 m (trước 230), bóng đổ lấy 5 mẫu thay 17.
- Nạp trước hình, vân, chương trình vẽ trong lúc mở đầu và ở màn đầu: lần khựng nặng nhất khi chạy xe dọc làng 673 → 95 mili giây.
- Tự giảm nét 4 nấc khi máy đuối, nhớ cho lần mở sau; màn 120 Hz chạy 60 khung; mở bản đồ hoặc ở màn đầu thì vẽ thưa; giữ màn hình sáng; máy lấy mất bộ nhớ đồ hoạ thì tự mở lại.
- Thử giả lập chậm 12 lần (máy rất yếu): mở 19 giây, vẫn lái xe được ở nét thấp nhất.
- Chưa thử trên điện thoại thật.
- 29/12/2026: người dùng muốn gửi link qua Netlify. Thư mục `gui-len-mang/` chỉ có `index.html`, đã xin công cụ tìm kiếm không liệt kê; người dùng tự đưa lên.
### Bản cho iPhone và link Netlify (29/12/2026)
- Người dùng đã đưa lên `nmdung-lang-gao.netlify.app`; iPhone chạy được. Thư mục đưa lên giờ có 3 tệp: `index.html`, `icon.png`, `manifest.webmanifest`.
- `vo.html` là trang ngoài: giữ game luôn nằm ngang, cầm dọc hay khoá xoay thì xoay cả khung 90 độ. `dong.sh` tạo `index.html` (để thử) và `phathanh.html` (để phát hành).
- Trò hai nút trái phải: giữ nửa màn hình hoặc vuốt ngang; vuốt lên là nút giữa (Vồ, …).
- Giao diện riêng cho màn thấp dưới 350 điểm (Safari còn thanh địa chỉ).
### Vuốt kiểu PUBG Mobile (29/12/2026)
- Ngón phải vuốt phải thì nhìn phải, vuốt lên thì ngẩng (trước đây ngược lại, kiểu kéo cảnh); vuốt nhanh xoay nhiều hơn; vuốt bắt đầu trên nút bên phải vẫn xoay được mà không bấm nhầm.
- Cần trái: đẩy mạnh lên tới hình người chạy rồi thả là khoá chạy, chạm lại vào cần để dừng.
- Bản đồ lớn: chụm phóng to tới 6 lần, kéo để dời, phóng to thì hiện tên các nơi. Nút "Vuốt nhìn: chậm/vừa/nhanh" ở bản đồ.
- Chuột trên máy tính giữ cách kéo cũ.
### Sửa theo thử thật trên iPhone, mở trong Zalo (29/12/2026)
- Cầm dọc: khung xoay ngược lại (nghiêng máy sang phải), để cú đẩy cần đi tới không trùng cú vuốt mép quay lại của Zalo.
- Danh sách tự cuộn bằng mã (`cuon.js`) vì iPhone không cuộn được trong khung bị xoay.
- Tên miền netlify.app thì chừa chỗ cho nhãn "Powered by Netlify"; không có nhãn thì tự trả chỗ.
- Độ nét: máy khoẻ (iPhone, Android từ 8 GB) vẽ ở 2,2 lần thay vì 1,25, ảnh vân và bóng đổ nét hơn; máy khác 1,5. Máy đuối thì tự giảm từng nấc và nhớ. Thử bằng `?manh` hoặc `?yeu`.
- Mở như ứng dụng trên iPhone (Thêm vào MH chính): iPhone báo thiếu 59 điểm chiều cao nên có dải đen; `vo.html` lấy theo cỡ màn hình thật. Đã thử bằng giả lập đúng lỗi, chưa thử máy thật.
### Góp ý sau khi chơi thật (29/12/2026, 18 giờ)
1. (Quan trọng nhất) Nhiều logic chưa hợp lý: đang ở chỗ này nhảy sang chỗ khác; đang đi xe máy vẫn bị gọi đi nhờ xe. 2. Thêm hướng dẫn trước khi vào, đọc hoặc bỏ qua được. 3. Nút góc phải bị nhãn Netlify che, đưa nút lên cao. 4. Không nghe thấy âm thanh.
- Đã sửa: xe Wave chỉ có khi đi dạo tự do (đoạn Về làng, Chợ Tết không có xe nên chú Toàn mời đi nhờ là hợp lý); sang đoạn khác, đi bằng bản đồ, nhảy xa trong đoạn đều có màn tối ghi ở đâu, lúc nào; hướng dẫn 6 trang (`huong_dan.js`), lần đầu tự hiện; nút góc dưới nâng cao 50 điểm trên điện thoại; mở khoá tiếng iPhone khi bật công tắc im lặng.
- Đang làm: rà logic cả 14 đoạn, làm lại âm thanh.

## 29/12/2026: sửa mạch chuyện sau khi chơi thật

- Đi dạo: xe Wave ở nguyên chỗ đã dựng, xa quá thì nút ghi "Gọi xe tới". Đang ngồi xe thì nút ghi "Dừng xe, vào ăn phở…". Xe chỉ có khi đi dạo; đoạn Về làng (gặp chú Toàn) không có.
- Mỗi lần sang đoạn hoặc nhảy xa có màn tối ghi giờ và tên nơi. Nút Quay lại hỏi trước khi về đoạn trước. Đoạn 1, 2 lùi được về đầu đoạn.
- Mùng 1: ông bà sang nhà bác cả với cụ từ sớm, cả nhà tới "bên nội, nhà bác cả" (phần tự thêm, chờ xác nhận).
- Hội Thái bình xướng ca: đặt tháng Ba năm sau, Mậu Thân 2028; hẹn hội sau Tân Hợi 2031 (chờ xác nhận).
- Hết mùng 1 có nút sang tối mùng 2 ở Phố Mới. Lời thoại các đoạn 1–11 sửa cho khớp ngày giờ và người.
- Đã chạy thử trên trình duyệt máy tính giả cỡ điện thoại: 14 đoạn mở được, không lỗi. Chưa thử bằng điện thoại thật.
- Hướng dẫn làm lại: hai mục Điện thoại (12 trang) và Máy tính (10 trang), ảnh chụp thật có đánh số (hd_*.webp), có cách chơi từng trò. Tự hiện lại một lần cho người đã xem bản cũ.
- Âm thanh làm lại: 7 khúc nhạc ngũ cung tự soạn (nhac.js), kho tiếng dùng chung (tieng_chung.js: bước chân, nút bấm, xu, lời bập bẹ theo dấu thanh, vỗ tay, reo). Mọi tiếng tổng hợp ngay trong máy, không gọi mạng. Đã đo có tiếng ở bản phát hành; chưa ai nghe bằng tai, chưa thử iPhone thật. Sân bóng chưa có nhạc nền.

## 30/12/2026: nâng cấp lớn
- 21 yêu cầu, cách làm và kết quả: `17-ke-hoach-nang-cap.md`. Chuyện làng dùng trong phim mở đầu, có nguồn: `18-chuyen-lang-nguon.md`.
- Giờ có 16 chương: thêm Ông Công ông Táo (`c15*.js`) và Câu cá ao làng (`c16*.js`). Mỗi chương có đoạn giới thiệu, máy quay lướt cảnh (`mo_chuong*.js`).
- Làng dựng lại theo ảnh từng nhà; thêm nghĩa trang liệt sĩ cạnh sân bóng, cuối làng, cầu tre, đảo đu.
- Đi tự do theo mọi hướng, góc nhìn thứ ba, tủ đồ, vòng tùy chọn, hút thuốc, bảng âm thanh, sâm lốc ở Phố Mới.
- Cấu trúc mã mới: phần "Bổ sung 30/12/2026" trong `ma-nguon-3d/duong-chinh/HUONG-DAN.md`.
- Các mục trong tài liệu này ghi "bảy đoạn", "14 đoạn" là của bản trước.
