// Đường làng Gạo, tuyến 1 (s 0 → 731). Nhà cửa ở lang_trai.js, lang_phai.js, lang_bo_kia.js; bảng căn cứ ảnh: BANG-NHA.md.
import * as D from './main.js'
import{themNuoc,xongNuoc,thaBeo,matDuong}from'./mat_nuoc.js'
import'./cay_lang.js'
import'./lang_trai.js'
import'./lang_phai.js'
import'./lang_bo_kia.js'
import'./di_lai.js'
import{C,MO,nenSan,tuongThap,tuongDoc,chauCay,hangBay,gheNhua,cayTai,khung,hop,ong,tu,tuong,rao,canhCong,maiVong,bienHieu,DO,cau as cauTron,o1,tonSong,nhaThat,tuongTru,datCay,mayHien}from'./do_lang.js'
import{tru as truCong}from'./nha_that.js'
import{gieo,N,ng,chon,oLuoi,oCua}from'./van_nha.js'
const{T,R,rr,pick,PI,V,pt,SMAX,L,add,hot,box,limb,ball,tube,vong,ins,TM,long,nheo,coDo,hat,bien,lan,coTo,cay,cau,nguoi,xe,xd,ghe,chau,quat,dao,khoiNha,RB,RE,WY,cauS,S1,congDen,DT,DH,san,dien,rong,batQuai,tru,DAYDIEN,DENDUONG}=D

// ===== AO, MƯƠNG: mương cắt ngang đầu làng, ao cạnh trường mầm non, ao sen, hồ bán nguyệt trước nơi thờ =====
themNuoc([[1,-4.9],[4.5,-4.9],[4.7,-20],[5,-38],[1.4,-38],[1.2,-20]],'#8a8478')
themNuoc([[63.6,-7],[86,-6.6],[86.4,-25],[74,-26.5],[63.2,-25]],'#99907c')
themNuoc([[298,-5.7],[307.4,-5.7],[307.4,-20],[307.2,-39],[298.2,-39],[298,-20]],'#a56a54')
themNuoc([[182.8,-6.6],[191.2,-6.6],[191.2,-10.8],[182.8,-10.8]],'#8f98a0')
xongNuoc();matDuong()
gieo(31)
thaBeo(70,-14,5,6,DTn(120),'sung');thaBeo(81,-19,4,5,DTn(150),'beo');thaBeo(302.8,-13,4.2,6.6,DTn(120),'sen');thaBeo(302.8,-26,4.2,7,DTn(170),'sen');thaBeo(302.8,-34,4,4,DTn(60),'sung');thaBeo(187,-8.7,3.6,1.6,DTn(26),'sung');thaBeo(2.8,-16,1.2,7,DTn(60),'beo')
function DTn(n){return D.Q.has('dt')?Math.round(n*.75):n}
for(const s of[104,112,128,160,172,188,206,224,238,262,290,300,322,350])thaBeo(s,ng(7.6,14),2.6,1.7,34,N()<.3?'beo':'sung')
thaBeo(389,12,4,3,60,'sung');thaBeo(505,13,4,2.5,46,'sung')

// ===== ĐỀN TÂY: tâm cổng s = 101 =====
L(101,()=>{san(-26,-4.4,-9,9,'#c06a4c');congDen(-6.2,DT,1,{t2:'德大安民'});dien(-20,-.5,13,7);for(const[z0,z1]of[[5.6,10.5],[-10.5,-5.6]]){box('da',.26,1.25,z1-z0,-6.2,.62,(z0+z1)/2,DT[0]);box('da',.4,.1,z1-z0,-6.2,1.28,(z0+z1)/2,DT[1])}limb('kim',V(-8.4,0,-3.6),V(-8.4,9,-3.6),.06,.04,'#a9afb3');ins('co',TM(V(-7.7,8.4,-3.6),0,1.5).premultiply(D.L.cur));quat(-6.9,-.9+3.1,1);dao(-7.2,-2.4,1);chau(-5.1,-6.1,1.1);xe(-4.4,3.6,2.4,'#b3242a');rong(1,-3.6-0,'#ffc21f','#ffe98a','#ff4a26');rong(-1,3.6,'#35ff62','#b8ff4a','#ffd23a');batQuai();ghe(3.9,-3,-PI/2);ghe(3.9,2.4,-PI/2);bien(4.55,1.45,10.5,1.7,1.05,-1,'THÔNG TIN DI SẢN','#1d2f7c','#ffe25a','Lễ hội Thái bình xướng ca');for(const z of[9.7,11.3])limb('kim',V(4.6,0,z),V(4.6,2,z),.03,.03,'#8d9196')})
khung(101,-1,4.8,()=>{datCay('hoagiay',-.35,.7,-7.8,.8);tuongDoc(9.4,-21,-1.4,1.7,'#93a4ae','son');tuongDoc(-9.4,-21,-11,1.7,'#93a4ae','son');tuongThap(-21.5,-9.4,9.4,1.9,'#a9a498')})
khung(91.6,-1,5.6,()=>rao(0,0,10.2,{h:1.75,be:['son','#93a4ae',.6],c:'#a9b4ba',k:'mac',d:.17,tru:{c:'#93a4ae',mu:'bup',cm:'#b5c0c6'},nt:2.6}),PI/2)
cau(96.5,-9.6);cau(94.8,-10.8,1.12);cau(109,-9.4)

// ===== nơi thờ có hồ nhỏ, lan can đá (185) =====
L(187,()=>{san(-24,-10.8,-7,7,'#b9b2a4','da');san(-6.6,-4.6,-7,7,'#b9b2a4','da');for(const e of[-1,1])san(-10.8,-6.6,e>0?4.2:-7,e>0?7:-4.2,'#b9b2a4','da')
  const raoDa=(x0,z0,x1,z1)=>{const l=Math.hypot(x1-x0,z1-z0),n=Math.max(1,Math.round(l/1.5));for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,z=z0+(z1-z0)*i/n;box('da',.26,1.15,.26,x,.57,z,DH[2]);ball('da',V(x,1.25,z),.13,DH[0],[1,1.3,1],7);if(i<n){const X=x+(x1-x0)/n/2,Z=z+(z1-z0)/n/2;box('da',Math.max(.1,Math.abs(x1-x0)/n-.26),.72,Math.max(.1,Math.abs(z1-z0)/n-.26),X,.5,Z,DH[0])}}};raoDa(-6,-4.4,-6,4.4);raoDa(-11,-4.4,-11,4.4);raoDa(-11,-4.4,-6,-4.4);raoDa(-11,4.4,-6,4.4);dien(-19,0,10,6,{cot:5});limb('kim',V(-5.4,0,5.6),V(-5.4,8,5.6),.05,.04,'#a9afb3')})
khung(187,-1,4.85,()=>{// tường, trụ đá chạm ngoài mặt đường
  for(const[a,b]of[[-6.6,-4.9],[4.9,6.6]]){tuong('dabia',0,a,0,b,0,1.7,'#d5dade');tuong('dabia',-.2,b,-.2,a,0,1.7,'#c5cace');hop('ximang',-.28,.08,1.7,1.85,a-.05,b+.05,'#a9b1b6','')}
  for(const u of[-6.6,-4.9,4.9,6.6])truCong(-.1,u,.2,2.3,{k:'dabia',c:'#dfe3e6',mu:'bup',cm:'#b5bdc2'});for(const u of[-6.9,6.9])tuongDoc(u,-19,-1,1.6,'#b5bbbf','son')})

// ===== NHÀ VĂN HOÁ XÓM CUỐI (233.5): cột xanh xám, băng rôn đỏ, hội trường kem nhỏ cửa xanh, bảng đen treo rào =====
khung(233.5,-1,4.85,()=>{nenSan(-12,0,-6.4,6.4,'via','#c4bca9')
  for(const u of[-1.7,1.7])truCong(0,u,.27,2.75,{c:'#93a7b3',go:1,cm:'#a9bbc6'})
  bienHieu(.05,-2,2,2.95,3.85,'xomcuoi',{nen:'#c8202a',mau:'#ffe27a',vien:'#ffe27a',chu:'TỔ DÂN PHỐ XÓM CUỐI',phu:'Nhà văn hoá',mauPhu:'#fff'});for(const u of[-1.95,1.95])ong('kim',[-.05,2.7,u],[-.05,3.95,u],.03,'#8f979b',5)
  canhCong(0,-1.42,1.42,{k:'dung',c:'#8d979d',h:1.9,mo:1.2});for(const[a,b]of[[-6.4,-1.95],[1.95,6.4]])rao(0,a,b,{h:1.7,be:['son','#93a7b3',.55],c:'#98a3aa',k:'thang',d:.15,tru:{c:'#93a7b3',mu:'chop'},nt:2.2})
  hop('son',.1,.15,.75,1.6,3,4.6,'#6b4634','');o1('bangden',.16,3.07,4.53,.8,1.55);DO.co(-1.2,-4,3);chauCay(-1.2,2.6,1.3,'#ffb52e');cayTai('bang',-2.6,5.2,.75);gheNhua(-3,-2)})
nhaThat(233.5,9,{lui:14,sau:7,c:'#efe2bd',nen:.35,tang:[{h:3.5,cua:[C('goxanh',0,0,1.9,2.5,{vien:'#f7f0da',mc:'#a8e0c0'}),C('chopxanh',-2.8,.8,1.3,1.5,{vien:'#f7f0da'}),C('chopxanh',2.8,.8,1.3,1.5,{vien:'#f7f0da'})]}],mai:{k:'ngoi',vn:'ngoimoi',h:1.5},phu(){for(const u of[-4.2,-1.5,1.5,4.2])ong('son',[1.3,.3,u],[1.3,3.3,u],.13,'#f7f0da',8);hop('ximang',0,1.6,3.3,3.45,-4.5,4.5,'#e9dcb4','');bienHieu(1.62,-2,2,3.05,3.75,'nvh1',{nen:'#c8281e',mau:'#ffe070',vien:'#ffe070',chu:'NHÀ VĂN HOÁ'});DO.bac(-1.5,1.5,2,'#b9b0a0',1.6);DO.denLong(1.5,-2.8,2.7,1.1);DO.denLong(1.5,2.8,2.7,1.1)}})
nhaThat(228.2,3.4,{lui:12,sau:9,c:'#e6b3ab',tang:[{h:3.3,cua:[C('gonau',0,0,1.6,2.2)]},{h:3.2,cua:[C('nhomtrang',0,.6,1.6,1.5)]}],mai:{k:'bang',lc:'tien'}})
L(233.5,()=>{nguoi(-9,1,1.2,{ngoi:0,toc:'#cfccc6'});nguoi(-8.2,1.4,-1.9,{dai:1});dao(-12.4,2.4,1.1);quat(-12.4,-2.4,1.1)})

// ===== NHÀ VĂN HOÁ XÓM HÁT (380.5): vàng, diềm kem có mái vòm gắn sao, hàng cột, tường thấp mốc =====
khung(380.5,-1,4.85,()=>{nenSan(-10,0,-5.7,5.7,'via','#c4bca9')
  for(const u of[-1.6,1.6])truCong(0,u,.27,2.7,{k:'ximang',c:'#a9acac',go:1})
  for(const[a,b]of[[-5.6,-1.87],[1.87,5.6]]){tuongThap(0,a,b,.95,'#a9a597');for(let i=0;i<=2;i++)truCong(0,a+(b-a)*i/2,.15,1.25,{k:'moc',c:'#b5b1a4'})}
  bienHieu(.05,-1.9,1.9,2.85,3.7,'xomhat',{nen:'#c8202a',mau:'#ffe27a',vien:'#ffe27a',chu:'TỔ DÂN PHỐ XÓM HÁT',phu:'Chúc mừng năm mới',mauPhu:'#fff'});for(const u of[-1.85,1.85])ong('kim',[-.05,2.6,u],[-.05,3.8,u],.03,'#8f979b',5);canhCong(0,-1.33,1.33,{k:'dung',c:'#7f888d',h:1.8,mo:1.2});DO.co(-1.2,3.6,3);chauCay(-1,-3,1.3,'#e8432e')})
nhaThat(380.5,10.4,{lui:12.4,sau:9,c:'#efc987',nen:.4,tang:[{h:3.9,cua:[C('goxanh',0,0,2.1,2.7,{vien:'#f7efd6',mc:'#cfe8dc'}),C('nhomtrang',-3.2,.8,1.6,1.7,{vien:'#f7efd6'}),C('nhomtrang',3.2,.8,1.6,1.7,{vien:'#f7efd6'})]}],mai:{k:'bang',tt:.3},phu(){// hiên cột và diềm vòm
  for(const u of[-5,-2.5,2.5,5])hop('son',1.5,1.85,.3,4.1,u-.19,u+.19,'#f7efd6','');hop('ximang',0,1.95,4.1,4.28,-5.3,5.3,'#e9dcb4','');hop('moc',1.7,1.95,4.28,4.55,-5.3,5.3,'#e3dcc4','');for(let i=0;i<=12;i++){const u=-5.1+i*.85;hop('moc',1.7,1.95,4.55,5.05,u-.2,u+.2,'#e3dcc4','')}hop('moc',1.66,2.04,5.05,5.2,-5.4,5.4,'#cfc8b2','');hop('moc',1.62,2.06,4.24,4.32,-5.4,5.4,'#cfc8b2','')
  const n=14;for(let i=0;i<n;i++){const a=i/n*PI,b=(i+1)/n*PI,A=[1.96,5.1+1.35*Math.sin(a),1.9*Math.cos(a)],Q=[1.96,5.1+1.35*Math.sin(b),1.9*Math.cos(b)];tu('son',[1.96,5.1,A[2]],[1.96,5.1,Q[2]],Q,A,'#f3e6bf');tu('son',[1.7,5.1,Q[2]],[1.7,5.1,A[2]],[1.7,A[1],A[2]],[1.7,Q[1],Q[2]],'#e0d2a8');tu('son',Q,[1.7,Q[1],Q[2]],[1.7,A[1],A[2]],A,'#fbf4de')}
  const sao=[];for(let i=0;i<10;i++){const a=PI/2+i*PI/5,r=i%2?.19:.48;sao.push([1.99,5.95+r*.8*Math.sin(a),-r*Math.cos(a)])}for(let i=0;i<10;i++)tu('kim',[1.99,5.95,0],sao[i],sao[(i+1)%10],[1.99,5.95,0],'#d8241c')
  bienHieu(2,-1.35,1.35,5.12,5.5,'nvh2',{nen:'#eadfbd',mau:'#c4241f',vien:'#eadfbd',chu:'NHÀ VĂN HOÁ XÓM HÁT'});DO.bac(-2,2,3,'#b9b0a0',1.9);for(const u of[-3.6,3.6])DO.denLong(1.7,u,3.3,1.2)}})
L(380.5,()=>{nguoi(-9,1,1.2,{toc:'#cfccc6'});nguoi(-8.2,-1.4,-1.9,{dai:1});dao(-10.4,2.6,1.1);quat(-10.4,-2.6,1.1)})

// ===== TỪ ĐƯỜNG 252: tường trắng xanh, vòng chữ thọ, cột lồng đèn, bảng điện, nhà gỗ đỏ sau sân =====
const thoTron=(x,y,u,r,c)=>{let p=null;for(let i=0;i<=18;i++){const a=i/18*2*PI,q=[x,y+r*Math.sin(a),u+r*Math.cos(a)];p&&ong('kim',p,q,r*.07,c,4);p=q}for(const t of[-.55,-.28,0,.28,.55])hop('kim',x-.02,x+.02,y+t*r-r*.055,y+t*r+r*.055,u-r*(.62-Math.abs(t)*.45),u+r*(.62-Math.abs(t)*.45),c,'');hop('kim',x-.02,x+.02,y-r*.72,y+r*.72,u-r*.05,u+r*.05,c,'')}
khung(252,-1,4.85,()=>{nenSan(-8,0,-5.8,5.8,'gach','#bd6a50');for(const[a,b]of[[-5.8,-1.75],[1.75,5.8]]){tuong('son',.1,a,.1,b,0,1.9,'#eef0ee');tuong('son',-.1,b,-.1,a,0,1.9,'#e2e6e6');hop('son',.1,.13,0,.35,a,b,'#7f9fc4','s');hop('son',-.2,.2,1.9,2.02,a,b,'#7f9fc4','');thoTron(.14,1.15,(a+b)/2,.55,'#3f6fa8');for(const e of[-1.35,1.35])hop('son',.1,.13,.55,1.75,(a+b)/2+e-.03,(a+b)/2+e+.03,'#7f9fc4','s')}
  for(const u of[-5.8,-1.75,1.75,5.8])truCong(0,u,.25,2.55,{c:'#eef0ee',go:1,cm:'#7f9fc4',mu:'den'});for(const u of[-1.75,1.75])DO.denLong(.45,u,2.3,1);canhCong(0,-1.48,1.48,{k:'cong',c:'#a8853e',h:2.3})
  hop('kim',-.12,.1,2.75,3.35,-1.9,1.9,'#1d1f22','');bienHieu(.12,-1.85,1.85,2.79,3.31,'led',{nen:'#160a08',mau:'#ff5a2a',vien:'#3a1a12',chu:'CHÚC MỪNG NĂM MỚI'});hop('kim',.1,.16,.9,1.5,-1.75-.2,-1.75+.2,'#c9a24a','s');chauCay(-1,-4,1.4,'#ffb52e');chauCay(-1,4,1.4,'#e0418a')})
L(252,()=>{san(-20,-12.8,-5.8,5.8,'#bd6a50');dien(-16,0,9.4,6,{cot:5});quat(-9,2.8,.9);dao(-9,-2.8,1)})
khung(252,-1,4.85,()=>{for(const u of[-5.7,5.7])tuongDoc(u,-15,-.3,2,'#dfe3e3','son')})

// ===== MIẾU 533.5: hàng rào đá chạm, cột cao, điện nhỏ =====
L(533.5,()=>{san(-20,-5,-5.6,5.6,'#b9b0a0','da');dien(-14,0,8,5,{cot:4});dao(-8.4,3,1.1);for(let i=0;i<4;i++)chau(-7,-4+i*2.4,.9,'#e44a7a')})
khung(533.5,-1,4.9,()=>{for(const[a,b]of[[-5.4,-1.5],[1.5,5.4]]){tuong('dabia',.09,a,.09,b,0,.95,'#dfe3e6');tuong('dabia',-.09,b,-.09,a,0,.95,'#cfd4d8');hop('ximang',-.15,.15,.95,1.07,a,b,'#aab2b7','');for(let i=0;i<=3;i++)truCong(0,a+(b-a)*i/3,.14,1.35,{k:'ximang',c:'#a9b1b6',mu:'bup',cm:'#c2c9cd'})}for(const u of[-1.5,1.5])truCong(0,u,.24,2.7,{k:'dabia',c:'#e3e6e9',mu:'bup',cm:'#c2c9cd',go:1});canhCong(0,-1.25,1.25,{k:'cong',c:'#7f7360',h:1.9});for(const u of[-5.6,5.6])tuongDoc(u,-15,-.3,1.7,'#b9bfc3','son');cayTai('nho',-2,-3.6,.9)})

// ===== TỪ ĐƯỜNG 599.5: cột đá đen, cổng sắt vòng tròn, rào inox, nhà ngang vàng mái tôn đỏ =====
khung(599.6,-1,4.9,()=>{nenSan(-9,0,-6.3,6.3,'via','#b7afa0');for(const u of[-6.2,-1.9,1.9,6.2])truCong(0,u,.36,2.6,{k:'gachthe',c:'#7e8894',go:1,cm:'#c9a57c',mu:'cau',cq:'#c9c4b6'});for(const[a,b]of[[-5.84,-2.26],[2.26,5.84]])rao(0,a,b,{h:1.95,be:['gachthe','#e6e6e6',.6],c:'#c5cbce',k:'mac',d:.13,cn:'#e2c26a'});canhCong(0,-1.54,1.54,{k:'cong',c:'#b9b9b4',h:2.4});thoTron(.05,1.4,0,.5,'#c9a24a');chauCay(-1,-3.6,1.5,'#ffb52e');chauCay(-1,3.6,1.5,'#ffb52e')})
L(599.6,()=>{san(-20,-13,-6.3,6.3,'#b7afa0','via');dien(-17,0,11,6,{cot:5})})
nhaThat(595.6,3.4,{lui:9,sau:8,c:'#e8c65c',tang:[{h:2.8,cua:[C('goxanh',0,0,1.4,2.1)]}],mai:{k:'tonhoi',h:.8,c:'#a8382f'}})
khung(599.6,-1,4.9,()=>{for(const u of[-6.4,6.4])tuongDoc(u,-16,-.4,1.8,'#b9b4a6')})

// ===== TỪ ĐƯỜNG 618: cổng xám mái ngói đỏ cong, cột xanh xám đội ngọn lửa men xanh, rào vàng đen =====
// cổng vòm mái ngói cong ở sát căn nhà vàng
const congVom=(s,mau)=>khung(s,-1,4.9,()=>{nenSan(-9,0,-2,2,'gach','#a8604a');for(const e of[-1,1]){tuongTru('ximang',0,e*1.5,.28,0,2.75,'#b2bec8');for(let i=0;i<6;i++)hop('ximang',.28,.31,1.5+i*.2,1.6+i*.2,e*1.5-.1+(i%2)*.06,e*1.5+.1+(i%2)*.06,'#7f8d98','')}
  // vòm cổng: các đốt xếp theo nửa vòng tròn, phần trên bịt kín
  for(let i=0;i<18;i++){const t=(i+.5)/18*PI,w=1.22;hop('ximang',-.12,.12,1.75+Math.sin(t)*.72,2.75,-Math.cos(i/18*PI)*w,-Math.cos((i+1)/18*PI)*w,'#a9b6c0','')}
  hop('ximang',-.4,.4,2.75,2.95,-2,2,'#8f9da8','');maiVong(0,-2.35,2.35,2.95,{d:.95,h:.7,up:.42,cd:'#77858f'});canhCong(-.05,-1.22,1.22,{k:'cong',c:mau,h:2.4});hop('ximang',-.25,.12,0,1.9,-2.9,-1.78,'#a5b1ba','s');datCay('leo',0,1.1,-2.4,[1,.9,1],0)})
congVom(613.8,'#3c4a48');congVom(624.9,'#a08a4a')
// tường hoa, bốn trụ đội ngọn lửa men xanh, cánh cổng hoa vàng, chữ thọ đỏ trong vòng tròn
khung(619.6,-1,4.9,()=>{nenSan(-9,0,-3.9,3.3,'gach','#a8604a')
  for(const u of[-2.2,2]){hop('ximang',-.4,.4,0,.45,u-.4,u+.4,'#8d9ba6','s');tuongTru('ximang',0,u,.3,.4,2.7,'#a5b4be');hop('ximang',-.38,.38,2.7,2.8,u-.38,u+.38,'#8d9ba6','');hop('son',-.33,.33,2.8,3.55,u-.33,u+.33,'#aebbc4','');for(let i=0;i<14;i++)for(const q of[0,1]){const y=ng(2.95,3.42),v=ng(-.2,.2),c=i%3?'#a8443c':'#3f8a62';q?cauTron('ximang',.34,y,u+v,.055,c,1,4):cauTron('ximang',v,y,u-.34,.055,c,1,4)}truCong(0,u,.3,3.55,{k:'son',c:'#a5b4be',go:1,mu:'lua',cm:'#8d9ba6'})}
  for(const u of[-3.8,-.25,1.55,3.1])truCong(0,u,.17,1.7,{k:'ximang',c:'#a5b4be',go:1,mu:'lua'})
  rao(0,-3.65,-2.55,{h:1.75,be:['ximang','#a5b4be',.6],c:'#2f3134',k:'mac',d:.12,cn:'#e2c26a'});rao(0,2.3,2.95,{h:1.75,be:['ximang','#a5b4be',.6],c:'#2f3134',k:'mac',d:.12,cn:'#e2c26a'})
  canhCong(0,-1.88,-.42,{k:'cong',c:'#c2a04a',h:1.75})
  for(let i=0;i<8;i++){const h=1.35-.35*Math.sin((i+.5)/8*PI);hop('ximang',-.12,.12,0,h,-.08+i*.19,.12+i*.19,'#a5b4be','');hop('ximang',-.17,.17,h,h+.08,-.08+i*.19,.12+i*.19,'#8d9ba6','')}
  thoTron(.15,.62,.68,.36,'#b5261e')
  // hòn non bộ
  for(let i=0;i<9;i++)hop('ximang',-1.6+ng(-.5,.5),-1.2+ng(-.3,.5),0,ng(.7,2),-3.6+ng(-.5,.5),-3.1+ng(-.4,.6),chon(['#7f7c72','#6f6c64','#8f8b80']),'')
  // căn nhà tường xanh dương, mái tôn xanh trong sân
  tuong('son',-6.5,-3.9,-6.5,4.6,0,2.5,'#4a6cc0');for(const u of[-2.4,2.6])tu('cua',[-6.48,.9,-u+.6],[-6.48,.9,-u-.6],[-6.48,2,-u-.6],[-6.48,2,-u+.6],'#ffffff',oCua('chopnau'));tonSong(-7.5,2.95,-5.6,2.55,-4,4.7,'#3f63b0')})
L(618.6,()=>{dien(-17.5,-.6,8,5.4,{cot:4})})
khung(618.6,-1,4.9,()=>{for(const u of[-6.6,5.6])tuongDoc(u,-15,-.3,1.9,'#b5bcc0','son')})

// ===== ĐÁM HÁT 477 và bến ra ao =====
L(477,()=>{san(-27,-6.6,-14,14,'#b5674e');san(-6.6,-4.6,-14,14,'#b9b4a8','via');congDen(-6.4,DH,1.08);for(const s of[-1,1]){const z0=s*6,z1=s*14;box('da',.24,.95,8,-6.4,.47,(z0+z1)/2,DH[0]);box('da',.36,.1,8,-6.4,1,(z0+z1)/2,DH[1]);for(let i=0;i<9;i++)box('da',.3,1.2,.3,-6.4,.6,z0+s*i*1,DH[2])}dien(-19,0,17,9,{tang2:1,cot:7,mauCot:'#c68a2e',tuong:'#8c5a32'});nheo(V(-6.4,5.2,-6),V(-6.4,5.2,6),.5,18);for(const z of[-9,9])limb('kim',V(-9,0,z),V(-9,9,z),.06,.04,'#b5babd'),ins('co',TM(V(-8.3,8.4,z),0,1.4).premultiply(D.L.cur));quat(-8.4,2.6,1.3);quat(-8.4,-2.6,1.3);dao(-9.4,4.6,1.3)
 // bến: sàn nhô ra ao, lan can trắng, bể cảnh hình bông hoa trên bệ gạch đỏ
 box('via',11,1.5,21,9.6,-.72,0,'#cbc4b4');lan(14.9,.02,-10.3,10.3,'#e4e8e8');const ngang=(z)=>{const n=44;box('tuong',9.6,.08,.16,10.1,.82,z,'#e4e8e8');box('tuong',9.6,.08,.16,10.1,.07,z,'#e4e8e8');for(let i=0;i<=n;i++)ins('tien',TM(V(5.4+9.4*i/n,.1,z)).premultiply(D.L.cur))};ngang(-10.3);ngang(10.3)
 for(const z of[-10.3,-5.2,0,5.2,10.3]){box('tuong',.36,1.3,.36,14.9,.65,z,'#eef0ee');box('tuong',.46,.1,.46,14.9,1.34,z,'#dfe3e3')}
 for(const[a,b,r]of[[0,0,1.9],[-1.7,0,1.2],[1.7,0,1.2],[0,-1.9,1.2],[0,1.9,1.2]]){add('da',new T.CylinderGeometry(r,r,.55,24).translate(9.8+a,.28,b*1.2),'#b5492f');add('kim',new T.CylinderGeometry(r-.2,r-.2,.02,24).translate(9.8+a,.57,b*1.2),'#4f6350')}for(let i=0;i<8;i++)ball('cu',V(9.8+rr(-.7,.7),.8,rr(-.7,.7)),rr(.25,.5),'#7f7c72',[1,1.4,1],6)
 for(const z of[-7,-3.4,3.4,7]){limb('da',V(5.6,0,z),V(5.6,.85,z),.13,.1,'#dfe3e3',8);ball('da',V(5.6,.93,z),.14,'#eef0f0',[1,.7,1],8)}
 nguoi(8,-6.6,.5,{ngoi:0,toc:'#d5d2cc'});nguoi(8.8,-6.2,-2,{});nguoi(12.8,4,1.6,{dai:1,ao:'#c0304a'});nguoi(12.7,4.7,1.5,{k:.62,ao:'#ffcf3a'})})
cay('bang',472,8.2,1);cay('bang',484,8.4,1.05)
khung(477,-1,6.4,()=>{for(const u of[-8.7,8.7,-14,14])truCong(0,u,.27,3.3,{k:'da',c:'#c3d0da',go:1,mu:'bup',cm:'#dfe7ec'});for(const u of[-13.2,-12.2,-11.2,-10.2,-7.5,7.5,10.2,11.2,12.2,13.2])for(let j=0;j<2;j++)thoVuong(u,j)})
khung(477,-1,4.8,()=>{for(const u of[-14.2,14.2])tuongDoc(u,-22,-1.5,1.9,'#c3ccd2','son')})
// ô chạm thủng hình trám trên tường thấp Đám Hát
function thoVuong(u,j){for(const e of[-1,1])ong('kim',[.14,.2+j*.32,u-e*.45],[.14,.52+j*.32,u+e*.45],.022,'#5f7484',3)}
// góc rẽ đầu cầu 4: sân xi măng rộng, xe dựng quanh gốc bàng như ảnh
L(550,()=>{san(2.45,5.2,-1,3.2,'#d6d0c2','via');san(2.45,9,-7.2,-1,'#d6d0c2','via')})
// ===== CHÙA GẠO: sân trước cổng tam quan 672 (hình chùa ở chua.js) =====
cay('lon',667,-21,.9);cay('phuong',679,-13,.8)
nhaThat(664.6,2.6,{lui:8.6,sau:9,k:'moc',c:'#d3d5d3',ben:[{p:1,x:-4,y:4.2,w:1,h:1.2,k:'song'},{p:1,x:-1.6,y:.2,w:1,h:2,k:'satduong'},{p:1,x:-6.5,y:.9,w:1.4,h:1.3,k:'song'}],tang:[{h:3.3,cua:[C('satduong',0,0,1.3,2.2)]},{h:3.1,cua:[C('chopnau',0,.7,1.1,1.3)]}],mai:{k:'bang',tt:.4}})

// dây đèn lồng to treo cạnh sân chùa như ảnh
khung(666.9,-1,8.8,()=>{for(let i=0;i<6;i++)DO.denLong(-i*.95,0,3-Math.sin(i/5*PI)*.25,1.3);ong('kim',[.4,3.6,0],[-5.2,3.6,0],.012,'#5a5a56',3)})
// ===== hai ngõ có băng rôn, ngõ nhỏ khác =====
const ngo=(s,S,ma,b,o={})=>khung(s,S,4.6,()=>{const l=o.sau||22;nenSan(-l,.1,-1.1,1.1,'via','#b5b0a3',.05);tuongDoc(1.35,-l,o.x||-11.5,2,'#c5bfae');tuongDoc(-1.35,-l,o.x||-11.5,1.9,'#b9b4a6');if(ma)for(const[i,e]of[[0,-1.1],[1,1.1]]){ong('kim',[.1,0,e],[.1,3.6,e],.045,'#8f979b',6);void i}
  if(ma){bienHieu(.12,-1.12,1.12,2.75,3.5,ma,b);for(let i=0;i<3;i++)DO.denLong(-1.8-i*4,0,2.8,.75)}})
ngo(572.4,-1,'ngo572',{nen:'#c8202a',mau:'#ffe27a',vien:'#ffe27a',chu:'Chúc Mừng Năm Mới'})
ngo(354,-1);ngo(373.6,-1);ngo(137.7,-1);ngo(518.6,-1);ngo(581.3,-1);ngo(317.1,-1)
ngo(682.4,1,'ngo682',{nen:'#e8701e',mau:'#ffffff',vien:'#ffe27a',chu:'Chúc Mừng Năm Mới'},{sau:30})
khung(682.4,1,4.6,()=>{for(let i=0;i<24;i++)hop('kim',-.6-i*.45,-.4-i*.45,0,2.9,-1.42,-1.38,'#d9d0aa','');tuongDoc(-1.5,-11.4,-.3,2.9,'#dcd4b0','son');datCay('hoagiay',-.3,3.4,1.6,.8)})

// ===== ĐẦU LÀNG s -14 → 10: trạm biến áp trên hai cột chữ H, lán tôn xanh, mương cắt ngang, tấm bê tông trên ngòi =====
khung(-3.4,-1,5.2,()=>{for(const u of[-1.3,1.3])for(const e of[-.1,.1])hop('ximang',-.1,.12,0,8.6,u+e*1.6-.05,u+e*1.6+.05,'#a9a59b','');for(const u of[-1.3,1.3])for(let i=0;i<9;i++)hop('ximang',-.06,.08,.6+i*.85,.72+i*.85,u-.12,u+.12,'#a39f95','')
  hop('kim',-.8,.8,3.3,3.42,-1.7,1.7,'#8a8f92','');hop('kim',-.5,.5,3.42,4.75,-.75,.75,'#7f8a88','');for(let i=0;i<7;i++)hop('kim',.5,.62,3.5,4.6,-.65+i*.2,-.57+i*.2,'#6f7a78','');for(const u of[-.4,0,.4]){ong('ximang',[0,4.75,u],[0,5.15,u],.05,'#7a4a34',6);ong('kim',[0,5.15,u],[0,6.6,u*2.6],.012,'#222',3)}hop('kim',-.1,.1,6.6,6.72,-1.9,1.9,'#77736a','');hop('kim',-.1,.1,7.7,7.82,-1.9,1.9,'#77736a','')
  for(const u of[-1.3,1.3]){hop('kim',.12,.5,1.1,2.1,u-.35,u+.35,'#b9bdbe','');o1('congto',.505,u-.3,u+.3,1.15,2.05)}canhCong(.4,-1.9,1.9,{k:'mat',c:'#8f979b',h:1.5})})
khung(-9,-1,5.6,()=>{tonSong(-5,3.6,0,2.9,-4,3.6,'#3f73ae');for(const u of[-3.8,3.4])for(const x of[-.2,-4.8])ong('kim',[x,0,u],[x,x<-1?3.5:2.9,u],.05,'#7a8286',5);tuong('tontrang',-4.9,-4,-4.9,3.6,0,3.3,'#8fb0d4');for(const u of[-4,3.6])tuong('tontrang',-4.9,u,-.3,u,0,2.8,'#8fb0d4');hangBay(-2,-3,3,7);datCay('leo',.1,.5,-2.6,[1.2,1,1.3],0);datCay('leo',.1,.4,-.8,[1.2,1,1.3],0);cayTai('bui',.2,2.8,1.2)})
khung(2.8,-1,4.75,()=>{for(const e of[-2,1.95])for(let i=0;i<9;i++)hop('ximang',-1.2-i*3.6,-.95-i*3.6,0,.95,e-.07,e+.07,'#b5b0a4','');for(const e of[-2,1.95])for(const y of[.45,.88])ong('kim',[-1,y,e],[-31,y,e],.025,'#9aa4a6',5);hop('ximang',-.2,0,0,.28,-2.1,2.1,'#a8a295','');nenSan(-34,0,-3.9,-2.1,'via','#aaa596',.05);cayTai('nho',-5,-3.6,1);cayTai('bui',-9,2.8,1.4);cayTai('xoai',-15,3.8,.8)})
khung(0,1,5,()=>{hop('ximang',-11.6,-.25,-.35,.04,-1.6,14,'#a39e92','');hop('ximang',-11.6,-.25,-.35,.04,-13,-5.2,'#a39e92','');for(const u of[-1.7,-5.1])for(const y of[.4,.8]){ong('kim',[-11.5,y,u],[-.3,y,u],.03,'#9aa4a6',5)}for(const u of[-1.7,-5.1])for(let i=0;i<5;i++)hop('ximang',-.5-i*2.7,-.25-i*2.7,.04,.95,u-.08,u+.08,'#b5b0a4','');cayTai('xoai',-7,-9,.9);cayTai('bui',-3,-11.6,1.4);cayTai('nho',-8,-3.2+13,1)})
cay('phuong',9.5,5.6,1.05);L(9.5,()=>{for(let i=0;i<5;i++)coTo(5.4+(i%2)*.5,2.2+i*.55,(i-2)*.2,i%2?1:-1)})

// ===== CÂY VEN NGÒI theo ảnh từng chặng =====
;[['phuong',26,4.9,.8],['xoai',44,4.4,.9],['lon',57,4.2,.85],['lon',64,4.0,.95],['nho',70,4.4,1],['xoai',76,4.3,.95],['nho',84,4.5,.9],['si',116,4.2,.92],['si',123,4.4,.8],['nho',131,4.4,1],['bang',140,4.3,1.05],['bang',159,4.2,1],['nho',174,4.4,1.05],['xoai',181,4.4,.95],['bang',190,4.3,.9],['xoai',199,4.4,.95],['si',209,4.6,.85],['nho',218,4.4,1.05],['nho',226,4.4,1],['phuong',236,4.6,.8],['bang',243,4.4,1],['lon',256,4.1,.95],['sua',264,4.4,.9],['xoai',274,4.4,.95],['phuong',286,4.5,.85],['xoai',296,4.4,.85],['si',303,4.5,.82],['nho',318,4.4,1],['nho',334,4.4,1.1],['nho',342,4.4,1],['bang',351,4.4,.95],['nho',359,4.4,1.1],['xoai',368,4.4,.9],['nho',377,4.4,1],['sua',387,4.4,.8],['bang',398,4.4,.9],['lon',419,4.3,.95],['nho',428,4.4,1],['bang',437,4.4,.95],['nho',446,4.4,1.1],['nho',455,4.4,1],['si',497,4.3,.88],['lon',506,4.2,.95],['bang',517,4.3,1.1],['nho',526,4.4,1],['bang',537,4.3,1.1],['bang',546,4.2,1],['bang',583.6,4.25,.72],['bang',240.5,-5.2,.7],['nho',22.6,-5,1]].forEach(a=>cay(...a))
for(const[s,d,k]of[[68,-26.8,'xoai'],[88,-24,'lon'],[84.6,-16,'nho'],[63,-16,'xoai'],[110,-17,'lon']])cay(k,s,d,.95)
// gốc cây quét vôi, bó gốc
for(const s of[57,64,181,209,256,274,303,419,506])L(s,()=>{const d=s===64?4:s===57?4.2:s===209?4.6:s===303?4.5:s===256?4.1:s===419?4.3:s===506?4.2:4.4;box('cu',1.5,.22,1.5,d,.14,0,'#a39c8d')})
// bờ kia: cây sát mép nước
gieo(61);for(let s=-20;s<S1-8;s+=ng(6,9.5)){if(cauS.some(c=>Math.abs(c-s)<4)||s>-15&&s<14)continue;cay(chon(['nho','xoai','bang','nho','bui','nho']),s,RE+ng(.5,1.2),ng(.65,.95))}
// cỏ, bụi mép nước
for(let s=-20;s<S1;s+=1.6){if(s>-15&&s<9)continue;for(const d of[RB+.35,RE-.35])if(N()<.5)L(s,()=>{for(let i=0;i<5;i++)ball('tron',V(d+ng(-.3,.3),WY+ng(.05,.4),ng(-.7,.7)),ng(.12,.3),chon(['#4d7038','#5d8443','#6b8f4a','#3f6033']),[1.3,.7,1.3],5)})}
// ===== đồ ven ngòi: cọc tiêu đỏ trắng, lan can ống, chậu cây, biển nhỏ =====
for(let s=24;s<548;s+=9.4){if(cauS.some(c=>Math.abs(c-s)<3)||s>92&&s<110||s>465&&s<489)continue;L(s,()=>{limb('tron',V(4.98,.16,0),V(4.98,.82,0),.07,.07,'#eeeae0',6);limb('tron',V(4.98,.6,0),V(4.98,.84,0),.073,.073,'#c4281f',6)})}
for(const[a,b]of[[160.5,162.6],[168,176],[186,203],[303.6,305.7],[311,330],[403,407],[411,424],[533,547]])for(let s=a;s<b;s+=2)L(s,()=>{limb('kim',V(5.15,.15,0),V(5.15,1.02,0),.03,.03,'#aab2b4',5);for(const y of[.58,1])limb('kim',V(5.15,y,.02),V(5.15,y,-2.02),.026,.026,'#b5bcbe',5)})
gieo(73);for(const s of[35,48,58,72,133,148,172,205,228,248,262,282,292,338,346,362,374,395,420,440,450,505,522,530])khung(s,1,4.75,()=>{const n=3+N()*3|0;for(let i=0;i<n;i++)chauCay(ng(-.15,.15),-1.4+i*.62,ng(.8,1.3),chon([0,'#e0418a','#ffb52e','#e8432e',0]))})
L(318.5,()=>{limb('kim',V(4.9,0,0),V(4.9,1.9,0),.025,.025,'#8d9196',5);bien(4.86,1.6,0,.95,.6,-1,'CẤM ĐỔ RÁC','#234a7a','#ffffff')})
// nhóm bàn ghế đá dưới gốc cây s 357
L(357,()=>{ghe(4.6,-2,-PI/2);ghe(4.6,2,-PI/2);limb('da',V(3.9,0,0),V(3.9,.6,0),.2,.25,'#b3aa98',8);add('da',new T.CylinderGeometry(.5,.5,.08,14).translate(3.9,.64,0),'#c8bfae')})

// ===== ĐIỆN, ĐÈN ĐƯỜNG, LOA =====
const cotD=[];for(let s=6;s<SMAX;s+=33){const S=s>556?-1:1,d=S>0?4.75:-4.35;cotD.push([s,d]);L(s,()=>{const cu=(s/33|0)%4===2
  // cột bê tông: đa số tròn thon, thỉnh thoảng cột chữ H cũ
  if(cu)for(const e of[-.09,.09])box('cu',.12,8.4,.07,d,4.2,e,'#9a958a');else limb('cu',V(d,0,0),V(d,8.4,0),.17,.11,'#aaa69c',8)
  if(cu)for(let i=0;i<8;i++)box('cu',.1,.1,.16,d,.8+i*.95,0,'#928d82')
  box('kim',.09,.1,1.5,d,7.7,0,'#77736a');box('kim',.09,.1,1.2,d,7.1,0,'#77736a');box('kim',1.5,.1,.09,d,7.3,0,'#77736a');for(let i=0;i<4;i++)limb('tron',V(d,7.75,-.6+i*.4),V(d,7.95,-.6+i*.4),.05,.03,'#8a4a34',5)
  const h=2+N()*2|0;for(let i=0;i<h;i++)box('kim',.3,.44,.4,d-S*.24,2.2+i*.55,(i%2)*.1-.05,i%2?'#cfd2d2':'#b9bdbe');limb('tron',V(d-S*.18,2,.05),V(d-S*.13,7,.05),.025,.025,'#24252a',4)
  for(let i=0;i<6;i++)add('tron',new T.TorusGeometry(ng(.2,.38),.016,4,12).rotateY(ng(0,3)).translate(d+ng(-.08,.08),ng(4.6,6),ng(-.1,.1)),'#141416')
  tamGiay(d-S*.175,1.5,S)
  if(Math.round(s/33)%3===0)loa(d,S)})}
function tamGiay(d,y,S){box('tron',.01,.42,.3,d,y,0,chon(['#e8e4d6','#f2d24a','#d9e6ec']));void S}
function loa(d,S){limb('kim',V(d,5.9,0),V(d-S*.5,5.9,.1),.03,.03,'#888',5);for(const e of[-.35,.35])add('kim',new T.ConeGeometry(.28,.5,12,1,true).rotateZ(S*PI/2).rotateY(e).translate(d-S*.62,5.9,e*.8),'#b7bcbd')}
for(let i=0;i<cotD.length-1;i++){const[a,d]=cotD[i],[b,e]=cotD[i+1];for(let k=0;k<14;k++){const y=k<4?7.85:k<7?7.12:ng(5.2,6.9),o=k<4?-.6+k*.4:k<7?-.5+(k-4)*.5:ng(-.15,.15),n=10,P=[];for(let j=0;j<=n;j++){const t=j/n,p=pt(a+(b-a)*t+o*0,d+(e-d)*t+o*.6);p.y=y-4*t*(1-t)*(k<7?.4:ng(.45,.5)+k*.05);P.push(p)}DAYDIEN.push([Math.floor(a/60),P])}
  // dây rẽ ngang sang nhà bên kia đường
  for(let k=0;k<3;k++){const s=a+k*.2,D2=d>0?-4.8:4.8,q=pt(a+ng(-9,9),D2),p0=pt(s,d),P=[];p0.y=ng(5.6,6.8);q.y=ng(3.4,4.6);for(let j=0;j<=8;j++){const t=j/8,p=p0.clone().lerp(q,t);p.y-=4*t*(1-t)*.4;P.push(p)}DAYDIEN.push([Math.floor(a/60),P])}}
// trạm biến áp cạnh cầu 3
L(405.6,()=>{for(const e of[-1.1,1.1])limb('cu',V(4.7,0,e),V(4.7,9,e),.16,.11,'#aaa69c',8);box('kim',1.3,.1,2.8,4.7,3.4,0,'#8a8f92');box('kim',.9,1.25,1.3,4.7,4.1,0,'#7f8a88');for(let i=0;i<6;i++)box('kim',.12,1,.07,4.2,4.1,-.5+i*.2,'#6f7a78');for(const e of[-.4,0,.4])limb('tron',V(4.7,4.75,e),V(4.7,5.15,e),.05,.04,'#7a4a34',6);for(const y of[6.7,7.8])box('kim',.1,.1,3.2,4.7,y,0,'#77736a');box('kim',.4,.9,.6,4.4,1.5,1.1,'#b9bdbe');for(let i=0;i<14;i++)box('cu',ng(.2,.5),ng(.1,.3),ng(.2,.5),4.4+ng(-.5,.5),.12,2.6+ng(-.7,.7),chon(['#a8a295','#a5563c','#8f897b']))})
for(let s=19;s<SMAX;s+=24){const d=s>556?4.5:4.55;L(s,()=>{limb('kim',V(d,0,0),V(d,5.6,0),.07,.05,'#8b9ba5',7);tube('kim',[V(d,5.6,0),V(d,6.2,0),V(d-.4,6.55,0),V(d-1.2,6.5,0)],.035,'#8b9ba5',10,5);box('kim',.5,.09,.2,d-1.3,6.47,0,'#c9ced1');box('den',.4,.03,.16,d-1.3,6.41,0,hot('#fff2d8',2));DENDUONG.push(V(d-1.3,6.2,0).applyMatrix4(D.L.cur))})}

// ===== CỜ, LỒNG ĐÈN NGANG ĐƯỜNG: 60–300 dây đuôi nheo dày; 180–310 xen cờ đỏ; 320–420 và 540–600 lồng đèn; đoạn chợ cờ đỏ dày =====
gieo(97)
for(let s=10,k=0;s<SMAX;k++){const cho=s>655,buoc=cho?4.2:s>60&&s<310?5.4:7.6;if(Math.abs(s-672)>=1&&Math.abs(s-92)>2.4)L(s,()=>{const y=cho?5.3:5.6,a=V(-4.35,y,ng(-.8,.8)),b=V(4.6,y,ng(-.8,.8)),lg=()=>{const P=vong(a,b,.6),c=new T.CatmullRomCurve3(P);tube('tron',P,.01,'#1a1410',14,3);for(let i=0;i<7;i++){const p=c.getPoint((i+.5)/7);if(i%2===0)long(p,1);else ins('co',TM(V(p.x,p.y-.26,p.z),0,.62).premultiply(D.L.cur))}hat(P.map(p=>p.clone().add(V(0,.1,0))),'#ffd27a',80)}
  if(cho)coDo(a,b,.55,13,.4)
  else if(s>60&&s<180)k%5===3?lg():nheo(a,b,.6,17)
  else if(s>=180&&s<310)k%4===1?coDo(a,b,.62,12,.44):k%6===4?lg():nheo(a,b,.6,17)
  else if(s>=310&&s<430||s>=530&&s<610)k%2?lg():k%4?coDo(a,b,.62,12,.44):nheo(a,b,.6,18)
  else k%3===0?coDo(a,b,.65,12,.44):k%3===1?nheo(a,b,.65,18):lg()
  if(!cho)for(const q of[-4.35,4.6])if(N()<.7&&!(q>0&&cauS.some(c=>Math.abs(c-s)<2)))limb('tron',V(q,0,q<0?a.z:b.z),V(q,5.8,q<0?a.z:b.z),.035,.028,'#c9a262',5)});s+=buoc}
// dây s = 92 phải đúng 4 lồng đèn xen 3 lá cờ: chương Giăng đèn (c3) tìm dây này để người chơi treo
L(92,()=>{const P=vong(V(-4.35,5.7,.1),V(4.6,5.7,-.1),.6),c=new T.CatmullRomCurve3(P);tube('tron',P,.01,'#1a1410',14,3);for(let i=0;i<7;i++){const p=c.getPoint((i+.5)/7);i%2?ins('co',TM(V(p.x,p.y-.26,p.z),0,.62).premultiply(D.L.cur)):long(p,1)}hat(P.map(p=>p.clone().add(V(0,.1,0))),'#ffd27a',80)})
// đèn led và lồng đèn chạy dọc hai bên
for(let s=10;s<SMAX-9;s+=8.2)for(const d of[-4.35,4.6]){if(d<0&&Math.abs(s-101)<12)continue;const P=[];for(let i=0;i<=8;i++){const p=pt(s+8.2*i/8,d);p.y=4.75-4*(i/8)*(1-i/8)*.35;P.push(p)}D.setKho(Math.floor(s/60));tube('tron',P,.009,'#1a1410',10,3);hat(P,['#ff5a3a','#ffd34a','#58e070','#55b8ff'],54);if(d>0&&s<655){const c=new T.CatmullRomCurve3(P);long(c.getPoint(.5),.78)}}
// cờ dọc ngòi
for(let s=20;s<390;s+=18)L(s,()=>{coTo(4.7,2.6,0,1)})
// lưới che nắng ngang đường đoạn chợ
for(const s of[694,703,712,719])khung(s,-1,0,()=>{const P=(x,u)=>[x,4.75-.35*Math.cos(x*.55)+N()*.1,u];for(let i=0;i<6;i++){const a=-4.3+i*1.45,b=a+1.45;for(const[u0,u1]of[[-2.2,0],[0,2.2]])luoiChe(P(a,u0),P(b,u0),P(b,u1),P(a,u1))}for(const u of[-2.2,2.2])ong('kim',[-4.4,4.75,u],[4.5,4.75,u],.012,'#33363a',3)})
// một mảnh lưới che bốn góc [x,y,u]
function luoiChe(a,b,c,d){const q=v=>[v[0],v[1],-v[2]];tu('luoi',q(a),q(b),q(c),q(d),'#33383a',oLuoi('che'))}

// ===== CỔNG CHÀO NGÃ TƯ CHỢ =====
L(722,()=>{for(const x of[-4.05,4.05]){box('tron',.7,6,.7,x,3,0,'#d5261d');bien(x,3,.37,.6,5,0,'','#d5261d','#ffd84a')}box('tron',9,1.15,.6,0,6.2,0,'#d5261d');bien(0,6.2,.32,8.4,.95,0,'CHỢ GẠO CHÀO XUÂN ĐINH MÙI 2027','#d5261d','#ffe25a');for(let i=0;i<5;i++)ins('co',TM(V(-3.4+i*1.7,7.3,0),0,1).premultiply(D.L.cur));for(const x of[-2.6,0,2.6])long(V(x,5.6,.1),1.2)})
// ===== HÀNG CHỢ TẾT: 640–728 =====
const sap=(s,d,k)=>L(s,()=>{const f=d>0?-1:1;if(k==='dao'){for(let i=0;i<3;i++)dao(d,-1+i,rr(.9,1.2))}else if(k==='quat'){for(let i=0;i<3;i++)quat(d,-1+i,rr(.8,1.1))}else{box('tron',1,.5,2,d,.25,0,'#a58a63');const cs={hoa:['#e8432e','#f2a02c','#f7d23a','#69a83c','#e87a2a'],rau:['#4f8a3a','#6aa548','#8abf5a','#e8e4d2'],la:['#2f6a35','#3b7a3d'],keo:['#e23b57','#f2b41c','#3f8fd8','#8a4fc0','#f6f0e0'],cuc:['#ffcf1f','#ffb400','#ffe15a']}[k];for(let i=0;i<44;i++)k==='la'?box('tron',.5,.05,.3,d+rr(-.3,.3),.52+i*.012,rr(-.8,.8),pick(cs)):ball('tron',V(d+rr(-.42,.42),.58+R()*.16,rr(-.9,.9)),rr(.07,.12),pick(cs),[1,1,1],5)}
 if(R()<.6){const g=new T.ConeGeometry(1.5,.55,8,1,true).translate(d+f*.1,2.75,0);add('tron',g,pick(['#3f6fb5','#c23a3a','#4c8f63','#e2953a']));limb('kim',V(d+f*.1,0,1),V(d+f*.1,2.9,0),.025,.025,'#999',5)}nguoi(d-f*.75,rr(-.5,.5),f>0?-PI/2+PI:-PI/2,{ngoi:1,non:R()<.5,dai:1});if(R()<.8)nguoi(d+f*1.0,rr(-.6,.6),f>0?-PI/2:PI/2,{dai:R()<.5})})
const LO=['hoa','rau','la','keo','cuc','dao','quat'];let li=0;for(let s=643.6;s<718;s+=3.6){if(Math.abs(s-672)>9)sap(s,-3.35,LO[li++%7]);if(Math.abs(s-680.6)>2)sap(s+1.6,3.5,LO[(li+3)%7])}
for(const s of[156,262,336,455,502])L(s,()=>{quat(-3.9,0,.95);dao(-3.9,1.3,1)})
// ===== NGƯỜI, XE dọc đường =====
// thanh niên giăng đèn gần Đền Tây
L(88,()=>{const b=V(3.0,0,.6),t=V(4.35,5.0,0);for(const q of[-.22,.22])limb('tron',b.clone().add(V(0,0,q)),t.clone().add(V(0,0,q*.8)),.034,.027,'#d2ac68',6);for(let i=1;i<13;i++){const p=b.clone().lerp(t,i/13);limb('tron',p.clone().add(V(0,0,.21)),p.clone().add(V(0,0,-.21)),.018,.018,'#c39a55',5)}nguoi(3.25,.45,PI/2,{y:1.9,ao:'#c8372d',hd:[[-.1,1.95,.42],[.2,1.9,.45]]});nguoi(2.55,.9,1.4,{ao:'#2f6f8f',hd:[[-.16,1.45,.5],[.16,1.5,.5]]});nguoi(-1.6,-2,1.2,{ao:'#e0ddd2',hd:[[-.15,1.15,.42],[.2,1.3,.4]]});nguoi(1.0,-1.6,-1.6,{ao:'#4a8a55',hd:[[-.15,1.2,.42],[.2,1.1,.4]]});const P=vong(V(-1.2,1.2,-1.95),V(.6,1.15,-1.6),.3);tube('tron',P,.012,'#1a1410',12,3);hat(P,'#ffd27a',40);const c=new T.CatmullRomCurve3(P);for(const u of[.22,.5,.78])long(c.getPoint(u),.8);box('tron',.9,.42,.6,-2.7,.21,.6,'#a87b4a');for(const[a,e]of[[-.25,0],[.05,.1],[.28,-.1]])long(V(-2.7+a,1.12,.6+e),.8);nguoi(-1.95,1,-1.9,{ngoi:1,ao:'#d86a8a',dai:1})})
// nhóm ngồi dưới gốc cây, bàn nước
for(const[s,d]of[[60,4.0],[512,3.8]])L(s,()=>{box('tron',.9,.42,.6,d,.21,0,'#b0884f');for(let i=0;i<4;i++)limb('da',V(d-.25+i*.16,.42,rr(-.15,.15)),V(d-.25+i*.16,.52,rr(-.15,.15)),.035,.03,'#f2f2ee',6);limb('kim',V(d+.2,.42,.1),V(d+.2,.66,.1),.09,.06,'#c7ccce',8);for(let i=0;i<4;i++){const a=i*PI/2+.6;nguoi(d+Math.cos(a)*.95,Math.sin(a)*.95,-a-PI/2,{ngoi:1,toc:i%2?'#d2cfc9':undefined})}})
for(const s of[52,132,176,215,248,290,322,346,386,426,440,508,528])L(s,()=>ghe(4.1,rr(-1,1),-PI/2))
for(const s of[118,205,262,312,341,408,429,447,501,561,612,640,664,690,704,713])L(s,()=>{for(let i=0;i<pick([1,2]);i++)(R()<.7?xe:xd)(s>556&&R()<.5?3.9:-3.9,i*.85,PI/2+rr(-.3,.3),pick(['#b3242a','#23262b','#2c4a86','#d8d8d4','#6a6a68']))})
for(const[s,z]of[[306,0],[312.6,1],[546,1],[552.6,0],[163,0]])L(s,()=>{for(let i=0;i<2+z;i++)(i?xe:xd)(3.9,i*.8,PI/2+rr(-.2,.2),pick(['#b3242a','#23262b','#2c4a86','#8f9296']))})
// thuyền nan trên ao Đám Hát, bè
L(447,()=>{for(const[x,z,r]of[[10,-2,.4],[13.5,4,-.5]]){const g=new T.SphereGeometry(1,14,8,0,6.283,PI/2,PI/2).scale(2.1,.55,.62).rotateY(PI/2+r).translate(x,WY+.42,z);add('tron',g,'#8a6238');}nguoi(10,-2,.4,{ngoi:1,y:WY-.15+.2,non:1})})
L(505,()=>{for(let i=0;i<=3;i++){box('tron',5,.14,.2,10,WY+.12,-2+i*1.4,'#6d5f4c');box('tron',.2,.14,4.4,7.6+i*1.6,WY+.16,0,'#6d5f4c')}for(const[a,b]of[[7.6,-2],[12.4,-2],[7.6,2.2],[12.4,2.2]])limb('cu',V(a,WY-1,b),V(a,WY+1.9,b),.11,.1,'#8a857a',7)})
// cuối làng để trống lòng đường (đường nối dài ở cuoi_lang.js), phía chợ chặn tầm nhìn
for(let i=0;i<9;i++)L(752,()=>{const x=-34+i*8.5,n=D.DANHA.length;if(V(x,0,-6).applyMatrix4(D.L.cur).distanceTo(pt(5008,0))>40)khoiNha(x,-6);else{D.mau1(()=>khoiNha(x,-6));D.DANHA.length=n}/*ngã tư đã có nhà riêng*/})
for(let i=0;i<10;i++)cay(i%2?'lon':'xoai',-18-(i*7%5),(i<5?-1:1)*(15+(i%5)*4),1)
// trả bộ số ngẫu nhiên chung về đúng chỗ cũ để cảnh ở các tệp sau không xê dịch
D.datSo(1477873329)
void[MO,mayHien,hangBay,tru]
