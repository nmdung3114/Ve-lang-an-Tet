// Câu nói vui quanh bàn sâm, theo tính từng người. Khoá là tình huống
import{THUY,VAN,NINH,HOANG}from'./ban_be.js'
export const LOI={
  [THUY]:{
    vao:['Ngồi gần vào, tớ chia bài nhé!','Đủ năm tay rồi, mở hàng nào!'],
    sam:['Báo sâm! Cả làng chuẩn bị xu đi!','Lần này thì chắc lắm, sâm!'],
    chanSam:['Khoan đã, chưa qua được tớ đâu!','Chặn! Suýt nữa thì cả làng đền.'],hutSam:['Trời ơi, thiếu đúng một lá!','Thôi tớ đền, ai bảo ham.'],
    hai:['Heo ra chuồng, ai bắt thì bắt!','Giữ mãi, đến lúc phải thả rồi.'],chan2:['Tứ quý đây, xin con heo nhé!'],bi2:['Ối, con heo Tết của tớ!'],
    mot:['Tớ còn một lá thôi nhé!','Báo một! Coi chừng đấy.'],thang:['Hết bài! Mùng hai mà đỏ thế này.','Tớ về trước nhé, cả nhà cứ ngồi chơi.'],
    thua:['Ván sau gỡ, còn sớm chán.','Không sao, vui là chính.'],cong:['Tớ chưa kịp đánh lá nào luôn!'],trang:['Chưa đánh đã thắng, lộc đầu năm!'],
    minhThang:['Đấy, về làng là đỏ ngay!','Đánh khéo thật, chịu cậu.'],minhThua:['Từ từ, ván sau tớ nương tay cho.'],minhSam:['Báo sâm cơ à? Để xem nào!'],
    cham:['Nghĩ kỹ thế, trà nguội mất.'],bo:['Qua, tớ chờ.','Thôi, bỏ.'],vay:['Cầm lấy mà chơi, năm sau trả cũng được.','Tớ cho vay, lãi là một buổi rửa bát.']},
  [VAN]:{
    vao:['Tớ ngồi đếm bài đấy, liệu mà đánh.','Chơi thì chơi, đừng ai khóc nhé.'],
    sam:['Tớ tính rồi. Sâm.','Sâm nhé. Đừng cố.'],
    chanSam:['Lá này tớ giữ từ nãy, chờ đúng cậu.','Chặn. Tính thiếu một bước rồi.'],hutSam:['Lạ nhỉ, lá ấy đáng ra ở nhà khác.','Tính trật một lá.'],
    hai:['Đến lúc dùng rồi.','Hai đây. Ai có tứ quý không?'],chan2:['Tứ quý. Cảm ơn con heo.'],bi2:['Tớ biết ngay còn tứ quý mà vẫn đánh.'],
    mot:['Một lá. Mời các cậu nghĩ.','Còn một. Nhà trên nhớ lá to nhất nhé.'],thang:['Xong. Đúng như tính.','Hết. Trả xu, không trả bằng hướng dương.'],
    thua:['Sai từ lá thứ ba. Ván sau khác.','Để tớ xem lại mình đánh gì.'],cong:['Mười lá nguyên vẹn, đẹp như mới.'],trang:['Bài này thì khỏi đánh.'],
    minhThang:['Đánh được. Ai dạy đấy?','Ván này cậu tính hơn tớ.'],minhThua:['Lá áp chót cậu nên giữ lại.'],minhSam:['Báo thật hay báo doạ đấy?'],
    cham:['Đếm đến ba nhé. Một, hai...'],bo:['Bỏ.','Để dành.'],vay:['Vay thì ghi sổ, tớ nhớ dai lắm.','Cho vay, lãi hai cái kẹo lạc một ngày.']},
  [NINH]:{
    vao:['Lâu lắm mới chơi, nhắc luật tớ với.','Khoan, 2 to nhất đúng không nhỉ?'],
    sam:['Hình như... sâm được này. Sâm!','Tớ báo sâm! Báo thế này đúng chưa?'],
    chanSam:['Ơ, tớ có lá này, chặn được không?','May quá, suýt quên mình có lá này.'],hutSam:['Ơ, tớ tưởng hết bài to rồi.','Đếm nhầm rồi, xin lỗi cả ví.'],
    hai:['Ơ hoá ra tớ có con 2.','Đánh luôn không lại quên.'],chan2:['Bốn lá giống nhau thì ăn được nhỉ?'],bi2:['Tớ quên mất là còn tứ quý.'],
    mot:['Tớ còn một lá... ơ, phải báo hả?','Một lá nhé, lần này nhớ báo rồi.'],thang:['Ơ, hết bài rồi. Tớ thắng à?','Thắng lúc nào không hay luôn.'],
    thua:['Đi làm xa về, tay nghề xuống hẳn.','Thua thì thua, còn bạn là được.'],cong:['Tớ quên không đánh lá nào thật.'],trang:['Thế này là thắng luôn à? Hay nhỉ!'],
    minhThang:['Giỏi thế, dạy tớ với.','Đỏ thật, cho tớ sờ tay lấy may.'],minhThua:['Đồng cảnh ngộ rồi, uống nước đi.'],minhSam:['Ấy, để tớ xem có gì chặn không đã.'],
    cham:['Cậu cũng quên lượt giống tớ à?'],bo:['Qua... tớ nghĩ là qua.','Thôi tớ nghỉ.'],vay:['Cầm đi, mai tớ cũng quên mất thôi.','Tớ vừa có thưởng Tết, vay thoải mái.']},
  [HOANG]:{
    vao:['Hôm nay tớ ăn sâm, nói trước rồi nhé!','Đàn vịt gửi mẹ trông rồi, chơi tới bến!'],
    sam:['SÂM! Đã bảo mà!','Liều ăn nhiều, sâm!'],
    chanSam:['Đứng lại! Qua ao nhà tớ phải nộp phí.','Chặn này! Sướng hơn cả thắng.'],hutSam:['Ai giữ lá ấy đấy? Ác thế!','Thôi, coi như lì xì cả làng.'],
    hai:['Heo đây, dám bắt không?','Đánh hẳn 2 cho nó sang!'],chan2:['Bắt được heo rồi, tối nay thịt!'],bi2:['Trả heo đây! Heo nhà tớ mà!'],
    mot:['Còn một lá, run chưa?','Báo một! Ai chặn được tớ gọi bằng cụ.'],thang:['Thấy chưa! Vịt không nuôi nổi thì có bài.','Về nhất! Chầu sau tớ mời... một cốc.'],
    thua:['Ván này nhường khách.','Bài gì mà toàn cây lẻ như vịt lạc.'],cong:['Mười lá ôm về nguyên, làm quạt.'],trang:['Trời cho! Cấm ai xin chia lại.'],
    minhThang:['Ăn gì mà đỏ thế, chia tớ một miếng.','Ghê nhỉ, ván sau tớ phục thù.'],minhThua:['Hì, tớ thua quen rồi, chỉ cho cách chịu.'],minhSam:['Chơi lớn thế! Tớ thích.'],
    cham:['Ngủ rồi à? Để tớ gọi vịt dậy hộ.'],bo:['Tha cho đấy.','Bỏ, để bọn khác đánh nhau.'],vay:['Cho vay luôn, trả bằng trứng vịt cũng nhận.','Vay đi, tớ nợ khắp làng còn cho vay được.']}}
export const LUAT_CHU=[
  ['Mục tiêu','Mỗi người 10 lá, ai đánh hết trước thì ăn. Từ nhỏ tới lớn: 3 4 5 6 7 8 9 10 J Q K A 2. Chất không tính.'],
  ['Các bộ','Rác, đôi, ba lá, tứ quý, sảnh từ 3 lá liền nhau. A\u00a02\u00a03, A\u00a02\u00a03\u00a04\u00a05 là sảnh nhỏ nhất. Không có sảnh Q\u00a0K\u00a0A\u00a02.'],
  ['Chặn','Cùng loại, cùng số lá, lớn hơn. Tứ quý chặn được lá 2 và người bị chặn phải nộp phạt. Đã bỏ lượt thì nghỉ hết vòng.'],
  ['Báo sâm','Tin mình đánh một mạch không ai chặn được thì báo trước khi đánh. Được: mỗi nhà trả 20 lá. Có người chặn: đền 20 lá mỗi nhà.'],
  ['Báo một','Khi người ngồi sau còn một lá, đánh rác phải đánh lá to nhất, chặn được thì đừng bỏ. Để họ về là đền thay cả làng.'],
  ['Ăn trắng','Vừa chia đã có sảnh rồng 10 lá, tứ quý 2, mười lá cùng màu đỏ hoặc đen, hay năm đôi: mỗi nhà trả 20 lá.'],
  ['Tính tiền','Còn mấy lá trả mấy lá. Chưa đánh được lá nào là cóng. Còn lá 2 trên tay là thối 2. Người thắng đánh trước ván sau.'],
  ['Xu','Xu chỉ để chơi trong game, không đổi ra tiền.']]
