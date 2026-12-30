import{THUY,VAN,NINH,HOANG}from'./ban_be.js'
// Lời nói ở quán: câu ['Tên','lời',cười 0..2] hoặc {hoi,ds:[[mình nói,[...câu đáp]],...]}
export const DE=[
 {ten:'Đi làm xa',nguoi:NINH,cau:[
  [NINH,'Năm nay tớ làm mãi Bình Dương. Vé tàu về Tết săn như săn vé ca nhạc!',1],
  {hoi:NINH+' nhìn sang mình',ds:[
   ['Chỗ tớ tan làm toàn chín giờ tối',[[VAN,'Chín giờ tối ở đây là gà ngủ được một giấc rồi đấy.',2],[NINH,'Ừ, về làng mới biết trời có sao thật.',1]]],
   ['Nhớ nhất là cơm mẹ nấu',[[THUY,'Nghe mà thương. Nhưng ai hôm qua kêu ngán bánh chưng ấy nhỉ?',2],[NINH,'Ngán là một chuyện, nhớ là chuyện khác.',0]]],
   ['Có lúc chỉ muốn về hẳn',[[HOANG,'Về đi! Mở quán cạnh nhà tớ, tớ uống chịu cả năm.',2],[VAN,'Có khách như '+HOANG+' thì đóng cửa sớm.',1]]]]},
  [HOANG,'Tớ ở nhà chăn vịt mà mẹ vẫn hỏi bao giờ mới ổn định. Vịt nó ổn định lắm rồi!',2],
  {hoi:VAN+' hỏi: ra Tết hôm nào đi?',ds:[
   ['Mùng tám tớ mới đi',[[VAN,'Thế là còn kịp xem rước mùng sáu. Không ai được trốn nhé!',1]]],
   ['Chưa mua vé, kệ đã',[[NINH,'Bản lĩnh! Năm ngoái tớ cũng kệ, xong đứng từ Nam Định vào.',2]]]]},
  [THUY,'Đi đâu thì đi, Tết phải ngồi đủ bàn này. Thiếu một người là phạt!',0]]},
 {ten:'Hồi đi học',nguoi:VAN,cau:[
  [VAN,'Nhớ hồi lớp chín không? '+HOANG+' ngủ gật, thầy gọi lên bảng, thưa: "Em mời cả nhà ăn cơm ạ".',2],
  [HOANG,'Tại đói! Hôm đấy tiết năm mà.',1],
  {hoi:'Mình cũng góp một chuyện',ds:[
   ['Trốn ra bờ sông ăn me',[[THUY,'Rồi về ai cũng ê răng, chào cô không nổi.',2],[VAN,'Cô biết thừa, cô còn xin một quả.',1]]],
   ['Xe đạp tuột xích giữa mưa',[[NINH,'Bốn đứa đẩy một xe, ướt như chuột lột mà cười suốt.',1],[THUY,'Vui nhất là hôm đấy, chẳng hiểu sao.',0]]],
   ['Cả tổ chép chung một bài văn',[[VAN,'Bài ấy của tớ. Cô phê: hay, nhưng sao có tận năm bản?',2],[NINH,'Tớ còn chép luôn cả tên '+VAN+' vào.',2],[THUY,'Đúng '+NINH+' rồi, quên gì chứ quên đổi tên!',2]]]]},
  [THUY,'Hôm trước tớ đi qua trường, phượng vẫn đúng cây ấy, chỉ mình là cao hơn.',0],
  [HOANG,'Tớ đứng dưới gốc gọi, nó rụng cho hai bông làm quà.',2]]},
 {ten:'Đi hội làng',nguoi:HOANG,cau:[
  [HOANG,'Sang năm làng mở hội, tớ đăng ký đi cầu kiều rồi. Quyết không rơi xuống ao!',1],
  [VAN,'Hội trước cũng câu này, xong rơi ngay bước thứ hai.',2],
  {hoi:'Hội sang năm mình làm gì?',ds:[
   ['Tớ đi cầu với '+HOANG,[[HOANG,'Thế mới là bạn! Có rơi thì rơi cả đôi.',2],[THUY,'Để tớ mang sẵn hai cái khăn tắm.',1]]],
   ['Tớ đứng trên bờ cổ vũ',[[HOANG,'Cổ vũ thôi, đừng đọc tên tớ to quá, mẹ tớ đứng đấy.',2]]],
   ['Tớ xem rước kiệu đã',[[THUY,'Mùng sáu này có rước luôn! Đi với tớ, đứng gần cổng đền là nhìn rõ nhất.',0],[VAN,'Nhớ dậy sớm, đừng để cả bọn gọi cửa.',1]]]]},
  [NINH,'Còn đua thuyền, bơi bắt vịt nữa. Ai bắt được vịt thì tối nấu cháo.',1],
  [HOANG,'Tớ chăn vịt mà hội nào cũng trượt, cay thật!',2]]},
 {ten:'Ai mới về làng',nguoi:THUY,cau:[
  [THUY,'Biết tin gì chưa? Có đứa bạn cuối xóm vừa về, tóc nhuộm màu khoai môn!',1],
  [VAN,'Bà nó nhìn mãi không ra, còn mời nó vào nhà uống nước.',2],
  {hoi:'Mình hỏi thêm',ds:[
   ['Còn ai lớp mình về nữa?',[[NINH,'Bạn bàn cuối về chiều nay, xách theo hẳn cái loa. Lát ra đây hát đấy.',1],[HOANG,'Thế thì mình hát trước đi, đợi được loa là hết đêm.',2]]],
   ['Thế ai sắp cưới không?',[[THUY,'Có, mà không phải ai ngồi bàn này đâu.',2],[VAN,'Tự nhiên cả bàn im lặng thế?',2]]]]},
  [NINH,'Tối nào quán cũng gặp người quen, đi mười mét chào năm câu.',0],
  {hoi:THUY+' hỏi: thế về làng thấy khác gì?',ds:[
   ['Đường sáng đèn hơn hẳn',[[THUY,'Ừ, ngày xưa tối om, đi học về là chạy.',1]]],
   ['Người thì vẫn thế, vui',[[HOANG,'Vẫn thế là vẫn vui tính như tớ đúng không?',2],[VAN,'Không ai nói câu đấy cả.',2]]]]}]},
 {ten:'Đi đâu tiếp?',nguoi:THUY,cau:[
  [THUY,'Còn sớm chán! Uống xong mình đi đâu nữa?',0],
  {hoi:'Mình rủ',ds:[
   ['Ra Cầu Gạo hóng gió',[[VAN,'Duyệt! Buổi tối đứng đấy nhìn đèn dưới nước thích lắm.',1],[HOANG,'Nhớ mặc áo ấm, gió kênh thổi bay cả mũ len.',1],[VAN,'Năm ngoái '+HOANG+' mất mũ ở đấy còn gì.',2]]],
   ['Lên hát một bài đã',[[NINH,'Ai hát trước? Đừng nhìn tớ, hàng xóm vừa mới ngủ.',2],[THUY,'Loa của quán to lắm, hát sai cả phố biết!',2]]],
   ['Về ăn bánh chưng rán',[[HOANG,'Nhà tớ còn sáu cái! Ai ăn hộ tớ cảm ơn cả đời.',2],[THUY,'Nhà nào cũng nói đúng câu ấy.',1]]]]},
  [NINH,'Uống nốt cốc này đã rồi đi, miễn đủ cả hội.',0]]}]
export const UONG=[[VAN,'Uống chậm thôi, có ai giành đâu.',1],[THUY,'Ngon không? Cho tớ thử một ngụm... thôi, đùa đấy.',1],[HOANG,'Trân châu ở đáy mới là phần thưởng.',1],[NINH,'Hút kêu to thế, cả sân nhìn kìa!',2],[THUY,'Cạn rồi! Gọi thêm cốc nữa không?',0]]
export const HAT=[[HOANG,'Hướng dương mà không có chuyện để kể thì phí.',1],[VAN,'Cắn nhanh thế, để dành vỏ làm gì đấy?',2],[NINH,'Mình thi xem ai nhiều vỏ hơn đi.',1],[THUY,'Đĩa này là của chung nhé, đừng kéo về phía mình!',2]]
