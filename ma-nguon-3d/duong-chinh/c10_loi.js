// Lời nói ở quán: câu ['Tên','lời',cười 0..2] hoặc {hoi,ds:[[mình nói,[...câu đáp]],...]}
export const DE=[
 {ten:'Đi làm xa',nguoi:'Tuấn',cau:[
  ['Tuấn','Năm nay tớ làm mãi Bình Dương. Vé tàu về Tết săn như săn vé ca nhạc!',1],
  {hoi:'Tuấn nhìn sang mình',ds:[
   ['Chỗ tớ tan làm toàn chín giờ tối',[['Hà','Chín giờ tối ở đây là gà ngủ được một giấc rồi đấy.',2],['Tuấn','Thế mà vẫn béo lên, tài thật.',1]]],
   ['Nhớ nhất là cơm mẹ nấu',[['Linh','Nghe mà thương. Nhưng ai hôm qua kêu ngán bánh chưng ấy nhỉ?',2],['Tuấn','Ngán là một chuyện, nhớ là chuyện khác.',0]]],
   ['Có lúc chỉ muốn về hẳn',[['Đức','Về đi! Mở quán cạnh nhà tớ, tớ uống chịu cả năm.',2],['Hà','Có khách như Đức thì đóng cửa sớm.',1]]]]},
  ['Đức','Tớ ở nhà chăn vịt mà mẹ vẫn hỏi bao giờ mới ổn định. Vịt nó ổn định lắm rồi!',2],
  {hoi:'Hà hỏi: ra Tết hôm nào đi?',ds:[
   ['Mùng tám tớ mới đi',[['Hà','Thế là còn kịp xem rước mùng sáu. Không ai được trốn nhé!',1]]],
   ['Chưa mua vé, kệ đã',[['Tuấn','Bản lĩnh! Năm ngoái tớ cũng kệ, xong đứng từ Nam Định vào.',2]]]]},
  ['Linh','Đi đâu thì đi, Tết phải ngồi đủ bàn này. Thiếu một người là phạt!',0]]},
 {ten:'Hồi đi học',nguoi:'Hà',cau:[
  ['Hà','Nhớ hồi lớp chín không? Đức ngủ gật, thầy gọi lên bảng, thưa: "Em mời cả nhà ăn cơm ạ".',2],
  ['Đức','Tại đói! Hôm đấy tiết năm mà.',1],
  {hoi:'Mình cũng góp một chuyện',ds:[
   ['Trốn ra bờ sông ăn me',[['Linh','Rồi về ai cũng ê răng, chào cô không nổi.',2],['Hà','Cô biết thừa, cô còn xin một quả.',1]]],
   ['Xe đạp tuột xích giữa mưa',[['Tuấn','Bốn đứa đẩy một xe, ướt như chuột lột mà cười suốt.',1],['Linh','Vui nhất là hôm đấy, chẳng hiểu sao.',0]]],
   ['Hồi đấy có người viết thư tay',[['Hà','Ơ kìa, sao tự nhiên Tuấn uống nước nhanh thế?',2],['Tuấn','Trà... trà hơi ngọt.',1],['Linh','Thư ấy sai ba lỗi chính tả, tớ vẫn giữ.',2]]]]},
  ['Linh','Hôm trước tớ đi qua trường, phượng vẫn đúng cây ấy, chỉ mình là cao hơn.',0],
  ['Đức','Tớ thì ngang hơn.',2]]},
 {ten:'Đi hội làng',nguoi:'Đức',cau:[
  ['Đức','Sang năm làng mở hội, tớ đăng ký đi cầu kiều rồi. Quyết không rơi xuống ao!',1],
  ['Hà','Hội trước cũng câu này, xong rơi ngay bước thứ hai.',2],
  {hoi:'Hội sang năm mình làm gì?',ds:[
   ['Tớ đi cầu với Đức',[['Đức','Thế mới là bạn! Có rơi thì rơi cả đôi.',2],['Linh','Để tớ mang sẵn hai cái khăn tắm.',1]]],
   ['Tớ đứng trên bờ cổ vũ',[['Đức','Cổ vũ thôi, đừng đọc tên tớ to quá, mẹ tớ đứng đấy.',2]]],
   ['Tớ xem rước kiệu đã',[['Linh','Mùng sáu này có rước luôn! Đi với tớ, đứng gần cổng đền là nhìn rõ nhất.',0],['Hà','Nhớ dậy sớm, đừng để cả bọn gọi cửa.',1]]]]},
  ['Tuấn','Còn đua thuyền, bơi bắt vịt nữa. Ai bắt được vịt thì tối nấu cháo.',1],
  ['Đức','Tớ chăn vịt mà hội nào cũng trượt, cay thật!',2]]},
 {ten:'Ai mới về làng',nguoi:'Linh',cau:[
  ['Linh','Biết tin gì chưa? Cái Ngân cuối xóm vừa về, tóc nhuộm màu khoai môn!',1],
  ['Hà','Bà nó nhìn mãi không ra, còn mời nó vào nhà uống nước.',2],
  {hoi:'Mình hỏi thêm',ds:[
   ['Còn thằng Mạnh lớp mình?',[['Tuấn','Mới về chiều nay, xách theo hẳn cái loa. Lát nó ra đây hát.',1],['Đức','Thế thì mình hát trước đi, đợi nó là hết đêm.',2]]],
   ['Thế ai sắp cưới không?',[['Linh','Có, mà không phải ai ngồi bàn này đâu.',2],['Hà','Tự nhiên cả bàn im lặng thế?',2]]]]},
  ['Tuấn','Tối nào quán cũng gặp người quen, đi mười mét chào năm câu.',0],
  {hoi:'Linh hỏi: thế về làng thấy khác gì?',ds:[
   ['Đường sáng đèn hơn hẳn',[['Linh','Ừ, ngày xưa tối om, đi học về là chạy.',1]]],
   ['Người thì vẫn thế, vui',[['Đức','Vẫn thế là vẫn đẹp trai đúng không?',2],['Hà','Không ai nói câu đấy cả.',2]]]]}]},
 {ten:'Đi đâu tiếp?',nguoi:'Linh',cau:[
  ['Linh','Còn sớm chán! Uống xong mình đi đâu nữa?',0],
  {hoi:'Mình rủ',ds:[
   ['Ra Cầu Gạo hóng gió',[['Hà','Duyệt! Buổi tối đứng đấy nhìn đèn dưới nước thích lắm.',1],['Đức','Nhớ mặc áo ấm, gió kênh thổi bay cả tóc giả.',2],['Hà','Đức đội tóc giả à?',2]]],
   ['Lên hát một bài đã',[['Tuấn','Ai hát trước? Đừng nhìn tớ, hàng xóm vừa mới ngủ.',2],['Linh','Loa của quán to lắm, hát sai cả phố biết!',2]]],
   ['Về ăn bánh chưng rán',[['Đức','Nhà tớ còn sáu cái! Ai ăn hộ tớ cảm ơn cả đời.',2],['Linh','Nhà nào cũng nói đúng câu ấy.',1]]]]},
  ['Tuấn','Uống nốt cốc này đã rồi đi, miễn đủ cả hội.',0]]}]
export const UONG=[['Hà','Uống chậm thôi, có ai giành đâu.',1],['Linh','Ngon không? Cho tớ thử một ngụm... thôi, đùa đấy.',1],['Đức','Trân châu ở đáy mới là phần thưởng.',1],['Tuấn','Hút kêu to thế, cả sân nhìn kìa!',2],['Linh','Cạn rồi! Gọi thêm cốc nữa không?',0]]
export const HAT=[['Đức','Hướng dương mà không có chuyện để kể thì phí.',1],['Hà','Cắn nhanh thế, để dành vỏ làm gì đấy?',2],['Tuấn','Mình thi xem ai nhiều vỏ hơn đi.',1],['Linh','Đĩa này là của chung nhé, đừng kéo về phía mình!',2]]
