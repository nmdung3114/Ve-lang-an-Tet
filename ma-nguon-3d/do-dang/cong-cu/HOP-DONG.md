# Hợp đồng chung của các nhóm (đợt 3, 31/12/2026)

Game: "Về làng ăn Tết", three.js r170, chơi chủ yếu trên **điện thoại xoay ngang 844x390**. Người dùng là chủ dự án, sống ở làng thật, đã duyệt hết các việc.
Đọc trước: `HUONG-DAN.md` trong thư mục của nhóm (đường dẫn `/home/dungnguyen/...` trong đó đã cũ; tư liệu thật ở `/home/hieulc/DungMN/Ve-lang-an-Tet/`, chỉ đọc).

## Chỗ làm
- `W=/home/hieulc/.cache/ve-lang-an-tet-tam`. Mỗi nhóm một git worktree `$W/n-<nhóm>`, nhánh `<nhóm>`. **Chỉ sửa trong đó.** Không đụng `$W/kho`, worktree của nhóm khác, `/home/hieulc/DungMN`, `/home/hieulc/Hieulc_HiNET`.
- Xong thì `git add -A && git commit` trong worktree của mình (tin nhắn kết bằng dòng `Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>`). Không push. Không publish ở đâu.
- Đóng gói `bash dong.sh` (dưới 1 giây) → `index.html`.
- Chụp thử: `mkdir -p $W/anh/<nhóm> && cd $W/anh/<nhóm> && $W/chup.sh $W/n-<nhóm> 844x390 "&dt" "ten|js" ...`. js là thân hàm async, có `L`(window.LANG), `D`, `q(id)`, `cho(ms)`; tên bắt đầu `_` thì không chụp, chỉ in giá trị trả về; mỗi lượt tối đa 170 giây, tự xếp hàng (3 trình duyệt cho cả 9 nhóm). Gộp nhiều cảnh vào một lượt. Đọc ảnh PNG để tự xem, ghép nhiều ảnh thành một tấm cho nhanh.
- Mẫu: `"_v|q('dao').click();await cho(1500);return 1" "a|L.den1(5100,0,0);await cho(1200)"`. `L.den1(s,d,yawĐộ)` dịch chuyển, `L.mo(N)` mở chương, `L.DTD.S` vị trí, `L.GN.dat(1|3)` góc nhìn, `L.KHU` các khu, `L.ren.info` số tam giác / lượt vẽ.
- Chỉ dừng tiến trình do chính mình mở. Máy 12 luồng, RAM 14 GB dùng chung: không tự mở trình duyệt ngoài `chup.sh`.
- Mạng: được tra cứu (WebSearch) khi việc cần, và chụp thêm bản đồ/vệ tinh Google bằng `$W/bd/quet.mjs`, `$W/bd/tim.mjs` (đọc mã để biết cách gọi; dùng qua `cd $W/bd`). Street View không trả ảnh cho trình duyệt tự động: đừng thử lách. Không gửi tên, email, thông tin người dùng đi đâu.

## Toạ độ
- x đông, z nam, mét. Ngã tư chợ = lat 20.362869, lng 106.137833 ↔ (128.9, -266.7). `x = 128.9 + (lng-106.137833)*104500`; `z = -266.7 + (20.362869-lat)*110700`.
- Ảnh `$W/bd/*.png` 1500x1000, tâm (750,500) là toạ độ lúc chụp; m/px: z17 1.1196; vệ tinh `k-*` .559; z19 .2799; z20 .13995. Bản đồ z20 có mặt bằng từng nhà (nền #e8eaed).
- Tuyến: 1 đường làng s 0..731; 2 Chợ Gạo 1000+; 3 cạnh Đền Đông 2000+; 4 Phố Mới 3000+; 5 cuối làng 4000+; **6 lên trường cấp 2: 5000+ (ngã tư → THCS)**; **7 vòng khu đô thị: 6000+** (nối tuyến 4 tại (694.2,-13.9) và (550,-58.7)). `d<0` bên trái, `d>0` bên phải theo chiều s tăng. `D.at(s)` trả [điểm, tiếp tuyến], `pt(s,d,y)`.

## Khu dựng theo khoảng cách (bắt buộc với cảnh mới)
`khu_vuc.js`: `dangKy({ma, hop:[x0,z0,x1,z1], gan, xa, dung(khu)})`. Đọc chú thích đầu tệp. Gần mới dựng, xa thì bỏ hẳn khỏi bộ nhớ. `dung` nên là `function*`, mỗi bước ≤ 4 ms. Khai tệp mới bằng một dòng `import './tệp.js'` trong `canh3.js` hoặc `chay.js`.
Nhà nhìn thấy từ xa ngoài `gan`: để một bản khối rất nhẹ thường trực (InstancedMesh hoặc gộp, dưới 3 nghìn tam giác cả khu) nếu mất đi sẽ lộ.

## Trần bộ nhớ và tốc độ (đang bị văng trên điện thoại vì hết bộ nhớ)
Hiện nay: JS heap ~300 MB, hình khối ~130 MB, ảnh vân ~80 MB. Mục tiêu sau đợt này thấp hơn nhiều dù thêm cảnh. Vì vậy:
- Mỗi khu khi đã dựng: ≤ 90 nghìn tam giác, ≤ 25 lượt vẽ, ≤ 6 MB hình khối, ảnh vân ≤ một tấm 1024x1024 cộng biển hiệu gộp một tấm. Lặp lại thì InstancedMesh. Gộp theo vật liệu, dùng `vertexColors`.
- Không tạo canvas/ảnh vân mới mỗi khung; không giữ mảng JS lớn sau khi dựng; không tạo đối tượng trong vòng lặp mỗi khung.
- Không bóng đổ thêm đèn thật; đèn dùng đèn sẵn có hoặc vật liệu phát sáng (`uDem`).
- ≥ 55 khung/giây ở 844x390 `&dt` (đo nhiễu khi máy bận: so với cùng chỗ ở bản gốc).

## Nội dung
- `[Bạn kể]` (lời người dùng) thắng ảnh, ảnh thắng bản đồ. Phần nào đoán hoặc tự thêm thì ghi rõ trong báo cáo và chú thích một dòng ở đầu tệp.
- Tên cửa hàng thật chỉ được dùng: Trang Đương, phở Đăng, Phố Mới, Karaoke Hoa Hồng Nhung, Mặt Trời Đỏ, Điện thoại Thanh Tùng, Laptop NT, MTA Building, bida C4. Quán khác dùng tên tự nghĩ. Không số điện thoại, không logo hãng, không mặt người thật, không tên trên bia mộ, không bịa chữ Hán, không nhạc/lời bài hát có bản quyền.
- Chữ trên màn hình: tiếng Việt có dấu, ngắn, tự nhiên, không giảng giải, không emoji.
- Hình phải chi tiết và giống thật: nhà mái, cửa cuốn, biển, dây điện, vỉa hè, bậc, cây, xe đỗ... Xem ảnh thật trước khi dựng, chụp lại rồi đặt cạnh ảnh thật mà so.
- Người chơi phải đi vào được chỗ cần vào, không xuyên tường, không kẹt (dò tự động trong `di_tu_do.js`; khai thêm ở `dang_ky.js`).

## Tệp dùng chung
Chỉ thêm ít dòng, đúng chỗ, không xếp lại, không đổi định dạng: `chay.js`, `main.js`, `canh3.js`, `dang_ky.js`, `HUONG-DAN.md`. Phần của nhóm để trong tệp riêng. Cần đổi lớn trong tệp nhóm khác giữ thì ghi vào báo cáo.

## Báo cáo cuối (≤ 350 chữ)
Đã làm gì; tệp mới/sửa; đã thử những gì và số đo (nói rõ cái chưa thử); chỗ đoán hoặc tự thêm; dòng nào cần người ghép để ý; đường dẫn 2–4 ảnh chụp tốt nhất. Báo trung thực, không nói đạt khi chưa thử.

# Bổ sung (đợt 3b, chiều 31/12)
- Bản nền giờ là nhánh `master` ($W/kho) đã gộp tám nhóm trước. Nhóm `toiuu` đang làm bộ nhớ (`bo_nho.js`, `khu_vuc.js`, `toancanh*.js`, `vat_xa.js`): đừng sửa mấy tệp đó.
- **Chỉ mở trình duyệt qua `$W/chup.sh`** (tối đa 2 cái, chờ RAM trống > 3,5 GB; trả mã 75 thì đợi rồi gọi lại, đặt timeout Bash 600000). Kịch bản riêng: `CHUP=/đường/dẫn/kịch-bản.mjs $W/chup.sh tham số...`.
- `kho_do.js`: đồ mua, nhận được. Nhóm `choviang`, `hangquan` gọi `them({ma,ten,noi,hinh})` và khai hình nhỏ `VE[hinh]`; nhóm `sokyniem` bày ra trong tủ đồ. Không đổi giao diện tệp này.
- Nút trên màn hình theo cách bố trí mới (`giao_dien.js`, đọc phần nói về nó trong `HUONG-DAN.md`); xong thì chạy `kiem_giao_dien.sh` cho trạng thái mới của mình ở ít nhất 844x390 và 667x375.
- Xu chỉ là tiền trong trò chơi: giá hợp lý, hết xu vẫn chơi được, không nạp tiền, không nhắc tiền thật.
- Kiểm nhân vật: Thuỷ, Vân, Ngọc (nếu có) xem giới tính trong `ban_be.js`; Hoàng là thanh niên nam.
