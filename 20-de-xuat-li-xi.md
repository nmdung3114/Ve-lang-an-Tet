# Đề xuất: chỗ để mã QR lì xì (31/12/2026)

**Đã chốt 31/12/2026:** đặt ở cả hai chỗ, dùng bản lời 2 (ngắn). Đã làm trên bản tạm, sẽ vào game cùng đợt 3.
**Chốt thêm:** không hiện tên chủ tài khoản; không thêm chỗ liên hệ, giữ nguyên lời.

## Đặt ở đâu
**Đề xuất: một trang riêng "Về người làm", mở từ màn đầu.**

| Chỗ | Nên không | Lý do |
|---|---|---|
| Nút nhỏ "Về người làm" ở màn đầu, cạnh Hướng dẫn, Tủ đồ | **Nên, là chỗ chính** | Ai muốn thì tự bấm, không chen vào lúc chơi |
| Một dòng chữ nhỏ ở màn đầu sau khi đã chơi hết các chương | **Nên, là chỗ phụ** | Chỉ hiện với người đã đi hết làng; chạm vào thì mở cùng trang trên |
| Tấm kết từng chương | Không | Có chương kết ở đền, chùa, khu mộ, dễ hiểu nhầm là công đức |
| Trong trang "Chuyện làng" | Không | Trang đó kể chuyện đền chùa, cùng lý do trên |
| Trong lúc đi dạo, trên bản đồ, trong hàng quán tiêu xu | Không | Dễ lẫn xu trong game với tiền thật |

Không bật bảng, không chấm đỏ, không nhắc lại. Lì xì hay không thì game vẫn y nguyên, không tặng xu, không mở khoá gì.

## Trang trông thế nào
Màn ngang, cùng kiểu giấy đỏ vàng của game. Lời bên trái, phong bao bên phải. Mã QR nằm trong phong bao, chạm mới mở ra.

```
+--------------------------------------------------------------+
| Về người làm                                          [Đóng] |
|                                                              |
| (3 đến 5 dòng lời của bạn)            +------------------+   |
|                                       |    phong bao     |   |
|                                       |  chạm để mở ra   |   |
| nmdung3114                            +------------------+   |
+--------------------------------------------------------------+

Sau khi chạm phong bao:
+--------------------------------------------------------------+
| Về người làm                                          [Đóng] |
|                                                              |
| BIDV                                    +--------------+     |
| 4860 8319 82                            |              |     |
|                                         |    mã QR     |     |
|                                         |              |     |
| [Chép số tài khoản]  [Lưu ảnh QR]       +--------------+     |
| Đang cầm một máy: lưu ảnh, mở app ngân hàng,                 |
| vào quét QR rồi chọn ảnh vừa lưu.                            |
+--------------------------------------------------------------+
```

## Lời gợi ý
Lời nên do chính bạn viết. Dưới đây chỉ là gợi ý để sửa.

**Bản 1**
> Mình là người làng Gạo. Làm cái này vì mỗi lần Tết đến lại nhớ đường làng, nhớ tiếng trống đêm 30.
> Bạn đi một vòng thấy vui là mình vui rồi.
> Ai muốn lì xì đầu năm cho mình thì mở phong bao bên cạnh. Không thì cứ chơi tiếp, làng vẫn mở cửa.

**Bản 2, ngắn**
> Làng này mình dựng theo trí nhớ và lời các bác kể. Có chỗ nào sai, nhắn mình sửa.
> Thích thì mời mình cốc trà đầu năm.

**Dòng nhỏ ở màn đầu khi đã chơi hết:** "Bạn đã đi hết làng rồi. Cảm ơn bạn nhé. Đôi lời của người làm"

Tránh các chữ: công đức, quyên góp, ủng hộ, donate, "giúp mình duy trì".

## Người chỉ có một điện thoại
1. **Lưu ảnh QR** là cách chính. Ảnh lưu ra to, nền trắng, có cả số tài khoản. Người gửi mở app ngân hàng, vào quét QR, chọn ảnh từ thư viện.
2. **Chép số tài khoản** là cách dự phòng. Bấm xong nút đổi thành "Đã chép". Máy không cho chép thì số được bôi đen sẵn để tự chép.
3. **Mở trong Zalo, Facebook:** trình duyệt của hai app này có thể chặn tải tệp. Vì vậy mã QR phải là ảnh thật để giữ ngón tay là lưu được, và luôn chụp màn hình được.
4. **Máy khác quét:** mã đủ to để người ngồi cạnh giơ máy lên quét.

**Chưa nên làm nút mở thẳng app ngân hàng.** Nút đó phải đi qua một trang trung gian bên ngoài và không chạy đều ở mọi ngân hàng, mọi máy. Tôi cũng chưa tìm được tài liệu chính thức cho BIDV. Game hiện không gọi mạng, nên giữ như vậy.

## Nặng thêm bao nhiêu
- Không nhúng ảnh. Chỉ nhúng 284 ký tự mô tả các ô đen trắng, lúc mở trang mới vẽ ra.
- Ước cả trang thêm khoảng 3 KB, trong khi `gui-len-mang/index.html` đang nặng 3,68 MB, tức chưa tới 0,1%.
- Đã thử trên máy tính: vẽ lại mã từ 284 ký tự đó rồi đọc ngược, nội dung khớp từng ký tự với mã QR bạn gửi. Chưa thử quét bằng app ngân hàng thật.
- Không chép logo VietQR, Napas, BIDV. Chỉ ghi chữ "BIDV".

## Cần biết trước
- Mã QR đọc ra: BIDV, số tài khoản 4860831982, không kèm số tiền, không kèm tên. Người gửi tự nhập số tiền; app của họ sẽ hiện tên chủ tài khoản.
- Khi đã đưa game lên mạng, ai có đường dẫn cũng thấy số tài khoản và tên. Nếu ngại, dùng một tài khoản riêng chỉ để nhận lì xì.
- Trước khi phát hành, quét thử bằng ít nhất hai app ngân hàng và chuyển thử một khoản nhỏ.

## Đã thử
- Ba cỡ màn 844x390, 667x375, 1280x720: không tràn, không đè nút.
- Đọc mã QR ngay trên ảnh chụp màn hình và trên ảnh lưu về: khớp với mã gốc.
- Chép số, tải ảnh, máy chặn chép, iPhone mở bảng chia sẻ rồi huỷ (giả lập): đều chạy.
- Qua tấm kết của đủ 13 chương kể chuyện thì dòng cảm ơn hiện ra (gọi thẳng tấm kết, chưa chơi trọn từng chương).
- **Chưa thử:** app ngân hàng thật, điện thoại thật, mở trong Zalo hay Facebook.
