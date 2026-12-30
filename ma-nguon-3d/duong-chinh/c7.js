// Chương 7: Hội làng, hội Thái bình xướng ca
import * as D from './main.js'
import{taoDung}from'./c7_dung.js'
import{taoSan}from'./c7_san.js'
import{taoDua}from'./c7_dua.js'
import{taoCo}from'./c7_co.js'
import{taoBauCua,BC_S,BC_D}from'./c7_bc.js'
import{taoAo}from'./c7_ao.js'
import{taoTieng}from'./c7_tieng.js'
const{V,pt,PI}=D
export const tao=k=>{let H=null,phien=0,van=0,t=0,pha='',choi=new Set(),bat1=0
const $=i=>document.getElementById(i),TRO=[['Đua thuyền','Tải lương qua Đám Hát'],['Đi cầu kiều','Giữ thăng bằng, lấy cờ'],['Đu tre','Nhún cao ngang xà'],['Hát trống quân','Đối câu lục bát'],['Bắt lợn','Bịt mắt, nghe mách'],['Đập niêu','Bịt mắt, vung gậy'],['Bắt vịt','Lội ao đuổi vịt'],['Cờ đèn trên ao','Cờ tướng, chèo thuyền đi quân'],['Đá gà','Chọn gà, thả vào sới'],['Bầu cua','Tôm cua cá, gà bầu hươu']],AO=['','cau','du','','lon','nieu','vit','','ga','']
const dung=()=>{if(H)return;const S=taoDung(k),am=taoTieng(k),x={k,S,am,mat:V(0,0,0),sang:(b)=>{for(const[i,s]of[['ht',-1],['hp',1]])$(i).style.boxShadow=b===s?'0 0 0 5px #fff,0 0 26px 8px #ffd46a':''},t:()=>t,may:f=>{k.may=f},trongPhien:f=>{const p=phien,v=van;return(...a)=>p===phien&&v===van&&f(...a)}};x.den=(f,ms)=>{const p=phien,v=++van;k.viec('');k.dongChon();k.haiNut(null);k.thanh(null);x.sang(0);pha='';k.man(()=>{if(p===phien&&v===van){for(const o of['ten','can'])$(o).style.display='none';k.gio('');k.haiNut(null);k.thanh(null);k.viec('');x.sang(0);pha='';f()}},ms)};x.sau=(f,g)=>{const p=phien,v=van;setTimeout(()=>{if(p===phien&&v===van)f()},g*1000)};x.xong=i=>{choi.add(i);x.den(()=>AO[i]?veAo(AO[i]):veSan(i))};H={S,am,x,san:taoSan(x)};H.dua=taoDua(x,H.san);H.co=taoCo(x,H.san);H.bc=taoBauCua(x,H.san);H.ao=taoAo(x,H.san)}
const veSan=i=>{dc=-1;H.dua.nghi();H.co.nghi();H.bc.nghi();H.ao.an();H.san.hien(true);k.may=null;k.khoa=false;H.S.hung.value=.34;k.moi={ruoc:.55,cho:.8,nuoc:.35,im:true};const q=[[456,.5,-12],[456,-.3,-9],[456,-.3,-9],[474.5,1.6,-72],,,,,,[BC_S-4.5,-.8,-30]][i]||[456,-.3,-9];k.diToi(...q);pha='san';for(const o of['ten','can'])$(o).style.display='';k.gio('Hội làng, tháng Ba Mậu Thân');
 hoiTan()||k.noi(choi.size>=3?'Còn vui thì cứ chơi tiếp.':choi.size?'Bà con vẫn đang đông vui. Chơi thêm trò nữa nhé.':'',6)}
// ở ao vuông: đi dạo quanh ao, tới gần trò nào thì chơi trò ấy
const veAo=noi=>{dc=-1;H.dua.nghi();H.co.nghi();H.bc.nghi();H.ao.dao(noi);pha='ao';$('can').style.display='';k.gio('Ao vuông cuối làng');h0=null;hoiTan()||k.noi(noi==='dau'?'Đi dạo quanh ao, tới gần trò nào thì chơi trò ấy.':'Chơi trò khác, hoặc đi dạo quanh ao xem hội.',6)}
// đủ ba trò thì hỏi một lần: chơi tiếp hay tan hội
const hoiTan=()=>{if(choi.size<3||bat1)return false;bat1=1;const p0=pha;H.x.sau(()=>{if(pha!==p0||hoi)return;hoi=1;h0=null;k.viec('');k.chon('Đã chơi đủ ba trò rồi. Ở lại hay ra về?',[{nhan:'Chơi tiếp',phu:'Vẫn còn sớm'},{nhan:'Tan hội',phu:'Tiễn hội ra về'}],i=>{hoi=0;if(i)tan()})},1.6);return true}
let hoi=0,h0=null,dc=-1
const moTro=i=>{hoi=0;dc=i;H.x.den(()=>{if(i===0)H.dua.vao();else if(i===7)H.co.vao();else if(i===9)H.bc.vao();else if(i===3)H.san.hat();else H.ao.vao(AO[i])})}
const viTri=()=>{if(pha==='ao'){const w=H.ao.W;return w?[w.p.x,w.p.z]:[0,0]}const v=k.vt();return[v.s,v.d]}
const muc=i=>({nhan:TRO[i][0],phu:choi.has(i)?'Chơi lại':TRO[i][1],f:()=>moTro(i)}),TAN={nhan:'Tan hội',phu:'Tiễn hội ra về',f:()=>tan()}
const hoiChon=(cau,ds)=>{hoi=1;h0=viTri();k.viec('');k.noi('');k.chon(cau,ds,(i,m)=>{hoi=0;m.f()})}
const chonTro=()=>{const du=choi.size>=3?[TAN]:[];if(pha==='san')hoiChon('Bạn muốn đi đâu, chơi gì?',[muc(0),muc(3),muc(7),muc(9),{nhan:'Ra ao vuông',phu:'Nhiều trò dưới nước, trên đảo',f:()=>H.x.den(()=>veAo('dau'))},...du]);else hoiChon('Bạn muốn chơi trò nào?',[muc(1),muc(2),muc(6),{nhan:'Trò khác',phu:'Bắt lợn, đập niêu, đá gà',f:()=>hoiChon('Còn các trò này nữa',[muc(4),muc(5),muc(8),{nhan:'Về Đám Hát',phu:'Đua thuyền, trống quân',f:()=>H.x.den(()=>veSan(-1))},...du])}])}
const tan=()=>{H.x.den(()=>{pha='ket';H.san.hien(true);k.khoa=true;H.S.hung.value=1;H.am.reo(.16,5);const a=k.am();if(a)a.hoi();const t0=t;k.diToi(470,1,0);k.may=()=>{const u=t-t0,c=pt(477,8),q=pt(470-u*.25,40,7.5+u*.12);k.cam.position.copy(q);k.cam.lookAt(c.x,-3.5,c.z)};H.san.bongTai(pt(477,8));k.ket('Hẹn mùa hội sau','Ba năm làng mới mở hội một lần. Hẹn bà con hội sau, năm Tân Hợi 2031.',[['Ở lại chơi hội',()=>{H.x.den(()=>veSan(-1))}],['Về màn đầu',()=>k.veDau()]])})}
const moDau=()=>{const t0=t;pha='mo';$('can').style.display='none';k.khoa=true;const ve=()=>{if(pha!=='mo')return;pha='';H.x.den(()=>{veSan(-1);k.noi('Đi dạo sân hội, hoặc chọn một trò để chơi.',7)},600)};k.noi('Tháng Ba năm sau, Mậu Thân, làng Gạo mở hội Thái bình xướng ca.',6);H.x.sau(()=>pha==='mo'&&k.noi('Ba năm một lệ làng ta, Dần, Thân, Tỵ, Hợi múa ca tưng bừng.',6.5),6.2);k.viec('Vào hội',ve);H.x.sau(ve,14);const A=[pt(432,30,3.2),pt(452,31,7),pt(474,29,8.5),pt(492,22,6.5)],c=new D.T.CatmullRomCurve3(A),L0=pt(470,10,2.6),L1=pt(478,-4,4);k.may=()=>{const u=Math.min(1,(t-t0)/14.5),e=u*u*(3-2*u);k.cam.position.copy(c.getPoint(e));const q=L0.clone().lerp(L1,e);k.cam.lookAt(q)};const a=k.am();if(a)a.hoi();H.am.reo(.12,4)}
// lùi một nấc: đóng bảng chọn, rời trò về chỗ đứng, từ ao về Đám Hát
const lui=()=>{if(hoi){hoi=0;h0=null;k.dongChon();return true}if(pha==='mo'){return false}if(pha==='ket'){H.x.den(()=>veSan(-1));return true}if(dc>=0){if(dc===7&&H.co.lui()||dc===9&&H.bc.lui())return true;const i=dc;H.x.den(()=>AO[i]?veAo(AO[i]):veSan(i));return true}if(pha==='ao'){H.x.den(()=>veSan(-1));return true}return pha===''}
// tới thẳng một nơi từ bản đồ
const den=w=>{hoi=0;if(w==='co')moTro(7);else if(w==='bc')moTro(9);else H.x.den(()=>w==='ao'?veAo('dau'):veSan(-1))}
return{lui,den,ten:'Hội làng',mota:'Đua thuyền, cờ đèn, cầu kiều, bầu cua',anDan:true,
 bat(){phien++;t=0;choi=new Set();bat1=0;hoi=0;dc=-1;k.datDem(false);dung();H.san.vao();H.dua.nghi();H.co.nghi();H.bc.nghi();H.ao.an();H.san.hien(true);k.gio('Hội làng, tháng Ba Mậu Thân');k.moi={ruoc:.7,cho:.8,nuoc:.4,im:true};k.diToi(456,-.3,-9);H.S.hung.value=.75;H.san.bongTai(pt(474,8));moDau()},
 buoc(dt){t+=dt;H.san.buoc(dt);H.dua.buoc(dt);H.co.buoc(dt);H.bc.buoc(dt);H.ao.buoc(dt);H.S.nuocChay(dt);H.am.buoc(dt);
  if(k.may&&!k.may.boc){const f=k.may,g=d=>{f(d);H.x.mat.copy(k.cam.position);H.san.theo()};g.boc=1;k.may=g}else if(!k.may)H.x.mat.copy(k.cam.position);
 
  if(pha==='san'||pha==='ao'){if(hoi){const q=viTri();if(h0&&Math.hypot(q[0]-h0[0],q[1]-h0[1])>2.5){hoi=0;h0=null;k.dongChon()}}else if(pha==='ao'){const g=H.ao.gan(),i=AO.indexOf(g);if(g)k.viec({cau:'Đi cầu kiều',du:'Lên đu tre',lon:'Bắt lợn',nieu:'Đập niêu',vit:'Xuống bắt vịt',ga:'Đá gà'}[g],()=>moTro(i));else k.viec('Chọn trò chơi',chonTro)}
   else{const v=k.vt();if(v.s>469&&v.s<485&&v.d>2.7)k.viec('Hát trống quân',()=>moTro(3));else if(Math.abs(v.s-BC_S)<3.6&&v.d<-.6)k.viec('Ngồi chơi bầu cua',()=>moTro(9));else if(v.s<465&&v.d>2.7)k.viec('Xuống thuyền đua',()=>moTro(0));else k.viec('Chọn trò chơi',chonTro);H.san.chan(v)}}},
 tat(){phien++;pha='';if(!H)return;H.x.sang(0);for(const o of['ten','can'])$(o).style.display='';H.dua.tat();H.co.tat();H.bc.tat();H.ao.tat();H.san.tat();k.may=null;k.anhSang()},
 get trong(){return{H,pha,choi,t}}}}
