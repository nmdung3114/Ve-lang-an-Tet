# Việc còn lại cho đợt sau (ghi 31/12/2026)

Đọc tệp này trước khi làm tiếp. Kế hoạch và kết quả đợt 3 ở `19-ke-hoach-dot-3.md`.

## 1. Văng trên điện thoại: chưa chắc đã hết
**Đã có trong bản này:** hình và ảnh ở xa tự nén rồi nhả, chơi lâu không phình thêm. Mở 16 chương thì phần chạy từ 463 còn 218 MB, hình khối 233 còn 43, ảnh vân 153 còn 43. Lỡ văng thì mở lại trong 30 phút sẽ về đúng chỗ.

**Còn nặng:** lúc mở game. Cả làng dựng một lần nên bộ nhớ thật leo từ khoảng 30 lên 640 MB trong 6 giây, bấm đi dạo thì chạm 664 MB. Khi chơi ổn định còn 330–480 MB. Đích là không quá 420 MB.

**Hướng làm tiếp:**
- Gộp và nén theo từng loại vật liệu rồi thả mảng nguồn ngay, không giữ cả làng dạng rời tới cuối.
- Ảnh vân chỉ vẽ khi cần tới. Ở màn đầu đang giữ 112 MB ảnh chưa ai nhìn.
- Dựng theo đợt, nghỉ một nhịp giữa các đợt.
- Bớt số bản chuỗi mã 4 MB trong `vo.html` và `khung.html`.

**Mã làm dở:** `ma-nguon-3d/do-dang/giam-bo-nho.patch`, cũng là nhánh `toiuu-do-dang`, commit 5180bf3, trong kho tạm (xem mục 5). **Đừng gộp thẳng:** cảnh còn lệch vài tam giác, chưa kiểm xong.

**Cần thử trên máy thật:** điện thoại của bạn, Safari trên iPhone, mở trong Zalo.

## 2. Toàn cảnh
- Lúc vào còn khựng khoảng 0,3 giây, bấm sớm khi game vừa mở thì tới 0,56 giây. Đích là dưới 0,06.
- Mảng ruộng nước đè ngang kênh ở phía bắc Cầu Gạo.
- Ruộng phía đông còn lộ đường ghép.
- Chưa soi kỹ từ trên cao: ruộng bắt chuột, ngã tư, trường cấp 3, tiểu học.

## 3. Chưa thử
- Chơi lại chương 3, 4, 7, 10, 12, 13, 14, 15, 16, 17 trên bản đã gộp. Chương 10 lần trước dừng vì kịch bản thử thiếu tệp `c10_hat.js`, đã chép bù vào `thu-choi`, chưa chạy lại.
- Một lượt kiểm toàn bộ trên đúng bản giao.
- Mọi thứ trên điện thoại thật.
- Nghe tiếng ở chợ Viềng và các hàng quán.
- Quét mã QR bằng app ngân hàng thật, mở game trong Zalo và Facebook.
- Lái hết đường đêm ra chợ Viềng ở tốc độ thường; đi bằng ô tô, xe đạp.

**Video giới thiệu:** đã có nhạc, chưa có cảnh Phố Mới (quay nhầm cửa hàng nên đã cắt), toàn cảnh mới, Cồn Chùa, khu đô thị, bắt chuột, câu cá.

## 4. Cần bạn cho biết
- Bóng bay và que pháo bông miễn phí trong vòng chọn: giữ hay bỏ, vì giờ đã có hàng Chú Lượng bán?
- Mặt Trời Đỏ bán gì, ở đúng chỗ nào? Đang đặt đoán, sát phía tây Điện thoại Thanh Tùng.
- Bida C4 nằm cạnh quán nào?
- Chợ Viềng có chỗ nào chưa giống?
- Ảnh khu mộ nhà và lớp học cũ, nếu có.
- Có gộp nhánh `feature/nang-cap-lon` vào `main` không?
- Kho GitHub đang công khai, có ảnh người làng gửi. Nên chuyển sang riêng tư.

## 5. Chỗ để đồ nghề
Kho tạm: `/home/hieulc/.cache/ve-lang-an-tet-tam`. Đừng xoá trước khi làm xong đợt sau.

Bản sao các công cụ dưới đây nằm trong dự án, ở `ma-nguon-3d/do-dang/` và `ma-nguon-3d/do-dang/cong-cu/`. Đường dẫn trong đó đang trỏ về kho tạm, chạy ở máy khác thì sửa biến `W` ở đầu tệp.

| Cần gì | Ở đâu |
|---|---|
| Bản mã chung, có lịch sử | `kho`, nhánh `master` |
| Quy ước chung khi làm | `HOP-DONG.md` |
| Chạy thử, chụp ảnh | `chup.sh`, đọc phần đầu tệp |
| Máy tự chơi từng chương | `choithu/tatca.sh` |
| Đo bộ nhớ lúc mở game | `anh/ram/dinh.mjs`, `anh/ram/soi.mjs` |
| Quay video, phối nhạc cho video | `video/quay.mjs`, `video/nhac.mjs` |
| Kiểm sổ kỷ niệm | `kho/kiem_ky_niem.mjs` |
