// Hướng dẫn trước khi vào chơi: ảnh chụp thật có đánh số, hai mục Điện thoại và Máy tính; lần đầu tự hiện, sau mở lại từ màn đầu
import{cuon}from'./cuon.js'
import aDi from'./hd_di.webp'
import aNut from'./hd_nut.webp'
import aChon from'./hd_chon.webp'
import aBanDo from'./hd_bando.webp'
import aToan from'./hd_toan.webp'
import aXe from'./hd_xe.webp'
import aHai from'./hd_hai.webp'
import aBong from'./hd_bong.webp'
import aRuoc from'./hd_ruoc.webp'
import aBC from'./hd_bc.webp'
import aGoc from'./hd_goc.webp'
const KEY='lang-gao-hd2',$=i=>document.getElementById(i)
// ảnh có số: so=[[ngang %, dọc %],...]; ngon=[ngang, dọc, kiểu] là ngón tay chạy mẫu
const anh=(a,so=[],ngon)=>`<div class=khung><img src="${a}" alt="">${so.map(([x,y],i)=>`<i class=so style="left:${x}%;top:${y}%">${i+1}</i>`).join('')}${ngon?ngon.map(([x,y,k])=>`<i class="ngon ${k}" style="left:${x}%;top:${y}%"></i>`).join(''):''}</div>`
const CAM=`<svg viewBox="0 0 320 170" aria-hidden="true"><g class=hdxoay><rect x="70" y="42" width="180" height="86" rx="14" fill="#1a0c07" stroke="#e0b264" stroke-width="4"/><rect x="82" y="50" width="156" height="70" rx="6" fill="#b9c4c9"/><path d="M82 88h156v26q0 6-6 6H88q-6 0-6-6z" fill="#a99f8d"/><path d="M146 120l11-32h6l11 32z" fill="#7b776f"/><path d="M82 88V72l16-9 16 9v16zM206 88V70l14-8 18 9v17z" fill="#d8b676"/><path d="M80 73l18-12 20 12zM203 71l17-11 18 10v4z" fill="#a8432e"/></g><path d="M34 60q-14 26 2 52M28 104l8 9 8-9M286 110q14-26-2-52M292 66l-8-9-8 9" fill="none" stroke="#ffd98a" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`
// mỗi trang: [tên, hình, các dòng, true nếu dòng có số khớp với ảnh]
const NUT=[[5.4,24],[12.8,20.5],[95.7,20.5],[87.9,43.6],[87.9,58],[94.4,88.5],[76.4,60.3],[9.7,78.5]],GOM=[[58,24.6],[97.9,24.6],[58,38.5],[97.9,38.5],[58,52.3],[97.9,52.3]],XE=[[9.7,78.5],[87.7,73.6],[87.9,43.6]]
const TROHAI=['<b>Cầu kiều:</b> người ngả bên nào thì giữ nút bên kia. Ra giật cờ rồi quay về bờ mới thắng.','<b>Đua thuyền:</b> bấm trái, phải luân phiên cho đều.','<b>Đu tre:</b> nút nào sáng thì bấm nút đó.','<b>Bắt vịt, bắt lợn, đập niêu:</b> hai nút để quay người, nút giữa để vồ hoặc đập.','<b>Đá gà:</b> giữ “Đá” dồn sức, nút đỏ cam thì thả. Nút “Né” sáng thì bấm né.']
const MACH=['Bấm <b>Về làng</b> để chơi từ đầu: 28 Tết, chợ, giăng đèn, mời các cụ, chiều 30, đêm 30, chùa Gạo, mùng 1, Phố Mới, rước kiệu mùng 6, hội làng.','Hết mỗi đoạn có nút sang đoạn sau. Ở màn đầu, chọn thẳng đoạn nào cũng được.','<b>Đêm 30:</b> bấm “Nhận đuốc” rồi đi theo đoàn. Nút “Theo đoàn” để tự đi, “Tới đền luôn” để đi tắt.','Muốn thong thả thì bấm <b>Đi dạo trong làng</b>: không có việc bắt buộc, có xe Wave để chạy.']
const DIENTHOAI=[
 ['Cầm máy, bật tiếng',CAM,['<b>Xoay ngang</b> điện thoại, cầm bằng hai tay.','<b>Tăng âm lượng</b> để nghe tiếng làng, tiếng trống. Muốn tắt thì bấm nút ba gạch, chọn Tắt tiếng.','<b>iPhone:</b> mở bằng Safari, bấm Chia sẻ, chọn “Thêm vào MH chính”, rồi mở từ biểu tượng mới để kín màn hình.','<b>Android:</b> vào chơi là tự kín màn hình.','Mở từ Zalo bị chật thì mở lại link bằng Safari hoặc Chrome.']],
 ['Các nút trên màn hình',anh(aNut,NUT),['<b>Bản đồ:</b> chọn nơi muốn tới','<b>Quay lại:</b> lùi một việc vừa làm','<b>Ba gạch:</b> các nút ít dùng','<b>Xe:</b> gọi xe, lên xe','<b>Vòng chọn:</b> đồ cầm tay, vẫy chào, ngồi, chụp ảnh. Chạm để mở, hoặc giữ rồi kéo tới món muốn chọn','<b>Nhảy</b>','<b>Nút vàng:</b> việc làm được ở chỗ này','<b>Cần đi:</b> đặt ngón trái vào đây'],1,1],
 ['Nút ba gạch',anh(aGoc,GOM),['<b>Tự đi:</b> đi dọc đường, rảnh tay','<b>Toàn cảnh:</b> ngắm làng từ trên cao','<b>Ban đêm:</b> đổi ngày, đêm','<b>Góc nhìn:</b> từ mắt mình, hoặc từ sau lưng','<b>Tắt tiếng</b>','<b>Cài đặt:</b> cỡ nút, tay thuận, độ nhanh khi vuốt, độ nét','Để yên một lúc thì các nút mờ đi, chạm màn hình là rõ lại.'],1,1],
 ['Đi lại bằng ngón trái',anh(aDi,[],[[9.7,78.5,'len']]),['Đặt <b>ngón trái</b> ở nửa trái màn hình, đẩy về phía nào thì đi về phía đó. Đẩy càng xa đi càng nhanh.','<b>Khóa chạy:</b> đẩy thẳng lên tới hình người rồi thả tay, nhân vật tự chạy tiếp.','<b>Dừng:</b> chạm lại vào cần.','<b>Tự đi</b> trong nút ba gạch đưa bạn đi dọc đường, rảnh tay để ngắm.']],
 ['Nhìn quanh bằng ngón phải',anh(aDi,[],[[62,60,'ngang'],[9.7,78.5,'yen']]),['Đặt <b>ngón phải</b> ở nửa phải màn hình rồi vuốt. Vuốt sang phải thì nhìn sang phải, vuốt lên thì nhìn lên.','Dùng <b>hai ngón cùng lúc</b> để vừa đi vừa nhìn.','Thấy xoay nhanh hay chậm quá thì mở <b>Cài đặt</b> trong nút ba gạch để đổi.']],
 ['Nói chuyện, làm việc',anh(aChon,[[34,73.5],[8,82]]),['Có câu hỏi thì <b>đọc câu ở giữa</b> màn hình.','<b>Chạm một câu</b> để trả lời. Chọn câu nào cũng chơi tiếp được, mỗi câu có lời đáp riêng.','Tới gần người quen, hàng quán thì <b>nút vàng</b> hiện ở bên phải. Chạm để nói chuyện, mua hàng, thắp hương.'],1],
 ['Bản đồ: tới thẳng một nơi',anh(aBanDo,[[25,28],[50.3,31],[50.3,90],[64.5,8]]),['Mở bằng cách chạm bản đồ tròn. <b>Mũi tên đỏ</b> là chỗ bạn đứng.','<b>Vuốt danh sách</b> lên xuống, chạm nơi muốn tới.','Chạm <b>nút dưới cùng</b> để đi.','<b>Cài đặt:</b> độ nhanh khi vuốt nhìn, góc nhìn, độ nét.'],1],
 ['Toàn cảnh và Quay lại',anh(aToan,[[17.5,8.5],[84.5,50],[84.5,87.5]]),['<b>Quay lại</b> để trở về chỗ đang đứng. Lúc chơi, nút này lùi một việc vừa làm.','<b>Phóng to, thu nhỏ</b>, hoặc chụm hai ngón tay. Một ngón kéo để di chuyển, xoay hai ngón để đổi hướng.','Đổi <b>ngày, đêm</b> để ngắm làng lên đèn.'],1],
 ['Chạy xe',anh(aXe,XE),['Đẩy <b>cần</b> lên để chạy, gạt ngang để rẽ, kéo xuống để phanh, giữ tiếp thì quay đầu.','<b>Bấm còi</b>, người đi đường nép vào.','<b>Xuống xe.</b> Xe đứng chờ ở đó, đi xa thì bấm lại nút này để gọi xe tới. Xe chỉ có khi Đi dạo trong làng.','?Giữ nút xe để đổi xe khác.'],1],
 ['Trò chơi có hai nút',anh(aHai,[],[[11,69.5,'nhip'],[88,69.5,'nhip2']]),['Bấm hai nút vàng, hoặc <b>giữ nửa trái, nửa phải</b> màn hình cũng được.',...TROHAI]],
 ['Trò chơi chạm và chọn',anh(aBC),['<b>Bầu cua:</b> chạm con mình thích để đặt xu. Tiền là <b>xu trong trò chơi</b>, không phải tiền thật.','<b>Cờ đèn:</b> chạm đèn đỏ để chọn quân, chạm chấm xanh để đi.','<b>Ô ăn quan:</b> chạm một ô có sỏi bên mình, rồi chọn rải trái hay phải.','<b>Ném vòng:</b> canh vệt vàng thẳng cổ chai rồi chạm nút.']],
 ['Đá bóng',anh(aBong,[[10.4,77],[74.5,70],[88,62]]),['<b>Cần trái</b> để chạy. Đội mình áo đỏ, người đang điều khiển có vòng vàng dưới chân.','Có bóng thì <b>Chuyền</b> theo hướng đẩy cần, không có bóng thì <b>Đổi người</b>.','Giữ <b>Sút</b> để dồn lực rồi thả. Không có bóng thì nút này là <b>Giành bóng</b>.'],1],
 ['Chơi theo mạch chuyện',anh(aRuoc),MACH]]
const doi=(i,c)=>[DIENTHOAI[i][0],DIENTHOAI[i][1],c||DIENTHOAI[i][2]]
const MAYTINH=[
 ['Đi lại và nhìn quanh',anh(aDi),['<b>W A S D</b> hoặc phím mũi tên để đi, giữ <b>Shift</b> để đi nhanh.','<b>Giữ chuột rồi kéo</b> để nhìn quanh.','Phím <b>T</b> để tự đi dọc đường, phím <b>N</b> để đổi ngày, đêm.','<b>Phím cách</b> để nhảy, <b>V</b> đổi góc nhìn, <b>Q</b> mở vòng chọn, <b>M</b> mở bản đồ, <b>C</b> toàn cảnh.','Nút <b>ba gạch</b> để tắt tiếng, mở cài đặt.']],
 ['Các nút trên màn hình',anh(aNut,NUT.filter((_,j)=>j!==7)),DIENTHOAI[1][2].filter((_,j)=>j!==7),1,1],
 [...DIENTHOAI[2].slice(0,2),DIENTHOAI[2][2].map(x=>x.replace('chạm màn hình','đưa chuột')),1,1],
 ['Nói chuyện, làm việc',anh(aChon,[[34,73.5],[8,82]]),['Có câu hỏi thì <b>đọc câu ở giữa</b> màn hình.','<b>Bấm chuột</b> vào một câu để trả lời. Câu nào cũng chơi tiếp được.','Tới gần người quen, hàng quán thì <b>nút vàng</b> hiện ở bên phải. Bấm chuột hoặc phím <b>E</b>, <b>Enter</b>.'],1],
 ['Bản đồ: tới thẳng một nơi',anh(aBanDo,[[25,28],[50.3,31],[50.3,90]]),['Mở bằng cách bấm bản đồ tròn. <b>Mũi tên đỏ</b> là chỗ bạn đứng.','<b>Lăn chuột</b> để xem hết danh sách, bấm nơi muốn tới.','Bấm <b>nút dưới cùng</b> để đi.'],1],
 ['Toàn cảnh và Quay lại',anh(aToan,[[17.5,8.5],[84.5,50],[84.5,87.5]]),['<b>Quay lại</b> để trở về chỗ đang đứng. Lúc chơi, nút này lùi một việc vừa làm.','<b>Phóng to, thu nhỏ</b>, hoặc lăn chuột. Kéo chuột để di chuyển, giữ chuột phải để xoay.','Đổi <b>ngày, đêm</b> để ngắm làng lên đèn.'],1],
 ['Chạy xe',anh(aXe),['Bấm <b>Lên xe</b> hoặc phím <b>X</b>. Bấm lại để xuống.','<b>W</b> chạy, <b>A D</b> lái, <b>S</b> phanh, giữ tiếp thì quay đầu.','<b>H</b> bấm còi, <b>V</b> đổi góc nhìn.','Xe chỉ có khi Đi dạo trong làng. Đi xa thì bấm lại nút xe để gọi xe tới.','?Giữ nút xe hoặc phím <b>U</b> để đổi xe khác.']],
 ['Trò chơi có hai nút',anh(aHai),['Phím <b>A</b> hoặc mũi tên trái là nút trái, <b>D</b> hoặc mũi tên phải là nút phải.',...TROHAI]],
 doi(10,DIENTHOAI[10][2].map(x=>x.replace(/chạm/g,'bấm'))),
 ['Đá bóng',anh(aBong,[[10.4,77],[74.5,70],[88,62]]),['<b>W A S D</b> hoặc mũi tên để chạy. Đội mình áo đỏ, người đang điều khiển có vòng vàng dưới chân.','Phím <b>J</b>: có bóng thì chuyền theo hướng đang chạy, không có bóng thì đổi người.','Phím <b>K</b> hoặc <b>phím cách</b>: giữ để dồn lực rồi thả để sút. Không có bóng thì giành bóng.'],1],
 doi(12)]
let i=0,may=0,T=[];const ve=()=>{const[t,h,c,s,luoi]=T[i],o=$('hd'),u=o.querySelector('.chu');o.querySelector('h2').textContent=t;u.innerHTML=(s?'<ol>':'<ul>')+c.filter(x=>x[0]!=='?'||window.moChonXe).map(x=>'<li>'+x.replace(/^\?/,'')+'</li>').join('')+(s?'</ol>':'</ul>');u.classList.toggle('luoi',!!luoi);u.scrollTop=0;o.querySelector('.hinh').innerHTML=h;o.querySelector('.dem').textContent=(i+1)+' / '+T.length;$('hdtiep').textContent=i===T.length-1?'Vào chơi':'Tiếp';$('hdlui').style.visibility=i?'visible':'hidden';$('hdt0').classList.toggle('co',!may);$('hdt1').classList.toggle('co',!!may)}
const chonMay=m=>{may=m;T=m?MAYTINH:DIENTHOAI;i=0;ve()}
const dong=()=>{$('hd').classList.remove('co');try{localStorage.setItem(KEY,'1')}catch(e){}}
export const moHuongDan=()=>{chonMay(document.body.classList.contains('dt')?0:1);$('hd').classList.add('co')}
export const lanDau=()=>{try{return!localStorage.getItem(KEY)}catch(e){return true}}
const sang=()=>{if(i<T.length-1){i++;ve()}},lui=()=>{if(i){i--;ve()}}
export const noiHuongDan=()=>{cuon($('hd').querySelector('.chu'));$('hdt0').onclick=()=>chonMay(0);$('hdt1').onclick=()=>chonMay(1);$('hdtiep').onclick=()=>{i<T.length-1?sang():dong()};$('hdlui').onclick=lui;$('hdbo').onclick=dong;$('hdmo').onclick=moHuongDan;let x0=null,y0=0;const o=$('hd');o.addEventListener('pointerdown',e=>{x0=e.target.closest('button')?null:e.clientX;y0=e.clientY});o.addEventListener('pointerup',e=>{if(x0===null)return;const d=e.clientX-x0,v=Math.abs(e.clientY-y0);x0=null;if(Math.abs(d)<50||v>Math.abs(d))return;d<0?sang():lui()});addEventListener('keydown',e=>{if(!o.classList.contains('co'))return;if(e.code==='ArrowRight')sang();else if(e.code==='ArrowLeft')lui();else if(e.code==='Escape')dong()})}
