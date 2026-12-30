// Chương 14: sân bóng đối diện ủy ban. Đá giao hữu, sút phạt đền, xem văn nghệ. Không có ô ở màn đầu
import*as D from'./main.js'
import{P,XC,SKZ}from'./san_bong.js'
import{H,W}from'./san_tran.js'
import{taoNut}from'./c14_nut.js'
import{taoTiengSan}from'./c14_tieng.js'
import{taoDen}from'./c14_den.js'
import{taoDien}from'./c14_dien.js'
const{T,V,PI}=D,GIAY=150,kep=(x,a,b)=>Math.max(a,Math.min(b,x))
export const tao=k=>{let san,nut,tieng,den,dien,che='',con=0,luc={sut:0,chuyen:0},cu=0,cz=0,fv=50,vong=null,mui=null,t=0,nhac=0,batDau=0
const fov=v=>{if(Math.abs(k.cam.fov-v)>.02){k.cam.fov=v;k.cam.updateProjectionMatrix()}}
const dung=()=>{san=k.san;nut=taoNut();tieng=taoTiengSan(k);const chung={k,san,tieng,nut,V,P};den=taoDen({...chung,xong:hetDen});dien=taoDien(chung)
 const m=new T.MeshBasicMaterial({color:'#ffe14d',transparent:true,opacity:.95,depthWrite:false,side:2});vong=new T.Mesh(new T.RingGeometry(.5,.66,28).rotateX(-PI/2),m);vong.renderOrder=3;mui=new T.Mesh(new T.ConeGeometry(.2,.32,4).rotateX(PI),new T.MeshBasicMaterial({color:'#ffe14d'}));san.G.add(vong,mui);vong.visible=mui.visible=false}
const don=()=>{nut.bat('');nut.so(null);nut.to('');den.tat();dien.tat();vong.visible=mui.visible=false;san.nghe(null);san.tran.cam=-1;san.veGan(true);k.viec('');k.noi('');k.dongChon()}
// ----- chọn trò
const sanh=()=>{const doiMan=che!=='sanh';don();che='sanh';san.giu=false;san.mua=0;if(doiMan&&san.tran.pha==='den'||san.tran.cam>=0)san.tran.moi();if(san.tran.pha==='den')san.tran.moi();k.gio('');let g=0;k.may=dt=>{g+=dt;k.cam.position.copy(P(4.5+Math.sin(g*.1)*1.5,7.2,24+Math.sin(g*.13)*5));k.cam.lookAt(P(36,.4,15+Math.sin(g*.09)*5));fov(52)}
 k.chon('Ra sân bóng, mình làm gì trước?',[{nhan:'Đá giao hữu',phu:'Một trận ngắn, áo đỏ là đội mình'},{nhan:'Sút phạt đền',phu:'Năm quả sút, năm quả bắt'},{nhan:'Xem văn nghệ',phu:'Ngồi trước sân khấu Tết'},k.truocLa()?{nhan:'Chơi lại đoạn trước',phu:'Từ đầu đoạn'}:{nhan:'Về chỗ cũ',phu:'Đi dạo tiếp'}],i=>{if(i===0)k.man(trandau,500);else if(i===1)k.man(phatDen,500);else if(i===2)chonDien();else k.man(()=>k.veTruoc(),500)})}
const chonDien=()=>k.chon('Trên sân khấu có hai tiết mục.',[{nhan:'Múa quạt',phu:'Đàn, sáo dìu dặt'},{nhan:'Trống hội',phu:'Năm tay trống'},{nhan:'Thôi',phu:'Xem trò khác'}],i=>{if(i===2)sanh();else k.man(()=>vaoDien(i+1),500)})
const vaoDien=m=>{if(che==='')return;don();che='dien';nut.bat('an');san.giu=false;dien.vao(m,tron=>{dien.tat();if(!tron)return k.man(sanh,500);che='ket';k.viec('');k.ket('Vỗ tay thật to!','Tiết mục khép lại, người lớn trẻ con còn nán lại trước sân khấu.',[[m===1?'Xem trống hội':'Xem múa quạt',()=>k.man(()=>vaoDien(3-m),500)],['Ra sân bóng',()=>k.man(sanh,500)],[k.truocLa()?'Chơi lại đoạn trước':'Đi dạo tiếp',()=>k.man(()=>k.veTruoc(),500)]])})}
const phatDen=()=>{if(che==='')return;don();che='den';san.giu=true;san.nghe(null);den.batDau()}
const hetDen=(a,b)=>{che='ketden';san.reo(4);tieng.voTay(3,.08);k.ket(`Sút vào ${a} quả, bắt được ${b} quả`,a+b>=7?'Cả sân vỗ tay rần rần, bọn trẻ đòi mình ở lại dạy sút.':a+b>=4?'Chân còn dẻo lắm, đầu năm thế là đẹp.':'Vui là chính, ai cũng cười đau cả bụng.',[['Sút lượt nữa',()=>k.man(phatDen,500)],['Đá giao hữu',()=>k.man(trandau,500)],['Trò khác',()=>k.man(sanh,500)]])}
// ----- trận giao hữu
const ti=()=>{const s=san.tran,g=Math.max(0,Math.ceil(con));nut.so([{mau:san.AO[0][0]},{chu:`${s.ti[0]} - ${s.ti[1]}`},{mau:san.AO[1][0]},{phu:`${g/60|0}:${String(g%60).padStart(2,'0')}`}])}
const trandau=()=>{if(che==='')return;don();che='tran';const s=san.tran;san.giu=true;san.veGan(false);for(const p of s.P)p.an=0;s.moi();s.cam=6;s.de=.95;s.tp=1.9;con=GIAY;luc.sut=luc.chuyen=0;cu=0;cz=0;fv=50;batDau=0;nhac=0
 nut.bat('tran',(n,x)=>{if(che!=='tran')return;const co=s.B.chu===s.cam;if(x){if(co||n==='sut'&&(s.B.nhan>=0&&s.B.nhan<7))luc[n]=1e-4;else s.bam(n,0)}else if(luc[n]>0){const v=kep(luc[n]/(n==='sut'?.75:.8),0,1);luc[n]=0;nut.luc(n,0);if(s.B.chu===s.cam)s.bam(n,v);else s.cho=n==='sut'?{n,v,t:.35}:null}})
 san.nghe((e,p)=>{if(e==='da'||e==='sut')tieng.da(e==='sut'?.3:.16);else if(e==='chuyen')tieng.da(.15);else if(e==='nay')tieng.nay();else if(e==='luoi')tieng.luoi();else if(e==='cot'){tieng.cot();tieng.o(.12);nut.to('Trúng cột!',1)}else if(e==='cuu'){tieng.da(.12);if(s.B.lan&&p.t===1&&Math.abs(s.B.u)>H-5)tieng.o(.09);else tieng.voTay(1,.05)}else if(e==='ban'){tieng.luoi();tieng.coi(1);tieng.reo(.14,2.4);tieng.voTay(3,.08);nut.to(p.t===0?'Đội mình ghi bàn!':'Đội bạn ghi bàn!',2);luc.sut=luc.chuyen=0;nut.luc('sut',0);nut.luc('chuyen',0)}})
 tieng.coi(1);k.noi('Áo đỏ là đội mình, sút về khung thành bên phải.',5)
 k.may=dt=>{const b=s.B,m=s.pha==='ban'&&s.tp>1.2&&s.tp<3.5?s.P[s.ren]:null,e=1-Math.exp(-dt*(m?3:3.6));const mu=m?m.u:kep(b.u+kep(b.vu*.35,-4,4),-H+7.5,H-7.5);cu+=(mu-cu)*e;cz+=((m?m.v:b.v*.42)-cz)*e;fv+=((m?30:50)-fv)*e;k.cam.position.copy(P(XC-cu*.94,10.6,-W-8.2));k.cam.lookAt(P(XC-cu,m?1:0,cz+.2));fov(fv)}}
const buocTran=dt=>{const s=san.tran,j=nut.huong();s.vao.x=j.x;s.vao.y=j.y;batDau+=dt;for(const n of['sut','chuyen'])if(luc[n]>0){luc[n]+=dt;nut.luc(n,Math.min(1,luc[n]/(n==='sut'?.75:.8)))}
 if(s.cho){s.cho.t-=dt;if(s.B.chu===s.cam){s.bam(s.cho.n,s.cho.v);s.cho=null}else if(s.cho.t<=0)s.cho=null}
 s.de=kep(.95+.16*(s.ti[0]-s.ti[1]),.7,1.5);s.buoc(dt);if(s.pha==='choi')con-=dt;const co=s.B.chu===s.cam||s.B.nhan>=0&&s.B.nhan<7;nut.chu(co?'Chuyền':'Đổi người',co?'Sút':'Giành bóng');ti()
 if(nhac===0&&batDau>7){nhac=1;k.noi('Giữ nút Sút để dồn lực. Chuyền theo hướng đang đẩy cần.',6)}
 const p=s.P[s.cam];if(p){vong.visible=mui.visible=true;vong.position.set(XC-p.u,.1,p.v);mui.position.set(XC-p.u,2.35+.08*Math.sin(t*6),p.v);mui.rotation.y=t*2}
 if(con<=0&&s.pha==='choi'){che='ket';const[a,b]=s.ti;vong.visible=mui.visible=false;nut.bat('');nut.so(null);tieng.coi(3);tieng.voTay(4,.09);tieng.reo(.12,3);san.reo(6);s.cam=-1;san.giu=false;for(const p of s.P)p.tay=0
  k.ket(a>b?`Đội mình thắng ${a} - ${b}`:a<b?`Đội bạn thắng ${b} - ${a}`:`Hoà ${a} - ${b}, vui cả làng`,a>b?'Cả đội khoác vai nhau ra hàng nước, ai cũng tranh trả tiền.':a<b?'Bắt tay nhau cười xoà, hẹn chiều mai đá lại.':'Hai đội chụp chung tấm ảnh đầu xuân giữa sân.',[['Đá trận nữa',()=>k.man(trandau,500)],['Sút phạt đền',()=>k.man(phatDen,500)],['Trò khác',()=>k.man(sanh,500)]])}}
return{ten:'Sân bóng',mota:'Đá giao hữu, sút phạt đền, văn nghệ',anDan:false,
 bat(){if(!san)dung();t=0;k.khoa=true;k.diToi(1384,3,-90);k.moi={cho:.85,im:true,nuoc:0,den:0};sanh()},
 buoc(dt){t+=dt;if(che==='tran')buocTran(dt);else if(che==='den')den.buoc(dt);else if(che==='dien')dien.buoc(dt)},
 lui(){if(che==='den'&&den.lui())return true;if(che==='ketden'){che='den';return den.lui()}if(che==='sanh'){if(document.querySelectorAll('#chon button').length===3){sanh();return true}return false}sanh();return true},
 tat(){if(!san)return;don();che='';san.giu=false;san.mua=0;san.anBong(false);for(const p of san.tran.P){p.an=0;p.nga=null;p.tay=0}san.tran.moi()},
 // cho lúc thử: đang ở trò nào
 xem:()=>({che,con,ti:san&&san.tran.ti,den:den&&den.xem(),san,nut})}}
