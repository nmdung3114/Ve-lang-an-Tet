import * as D from './main.js'
const{T,R,rr,pick,PI,V,at,pt,SMAX,L,add,hot,box,tam,limb,ball,tube,vong,ins,TM,long,led,nheo,coDo,hat,bien,ron,NG,NGC,nha,lan,coTo,tuongRao,raoSat,cay,cau,nguoi,xe,xd,ghe,chau,quat,dao,khoiNha,RB,RE,WY,cauS,S1,S2,congDen,DT,DH,san,dien,maiCong,rong,batQuai,tru,congSat,sc,M,DAYDIEN,DENDUONG}=D
const KEM='#efe0b4',VANG='#f0cf7c',XANH='#a9bccb',NGOC='#a8cdbf',HONG='#e6b9a6',TR='#f1eee6',XI='#b3afa6',DO='#a8443a',LAM='#3f6fa8',LUC='#3c7a64'
// ===== DÃY TRÁI, từ cuối làng lên chợ (s tính bằng mét dọc đường) =====
const T1=[
[-14,9,{cu:1,mau:'#c9bfa8',mai:'ngoi',cuaKieu:'go',cua:'#4a7fb0',tr:6}],
[4,9,{cu:1,mau:TR,tang:2,cuaKieu:'go',cua:'#4e8a80',bancong:0,mauLan:'#b5583f'}],
[19,8,{cu:1,mau:'#d6cdb8',mai:'hoi',hien:DO,cuaKieu:'xep'}],
[31,8,{mau:VANG,tang:2,mai:'ngoi',mauLan:'#5f8fc0',tr:7,cuaKieu:'go'}],
[42,8,{cu:1,mau:XI,mai:'ngoi',cuaKieu:'go',cua:'#8a5b3c',tr:5.5}],
[54,6.4,{mau:TR,tang:2,hien:DO,cuaKieu:'kinh',co:1,den:2}],
// Đền Tây ở 88–114
[121,7,{cu:1,mau:XI,mai:'hoi',ton:1,mauMai:'#8a8c8a',cuaKieu:'xep',hien:'#8b8f8e'}],
[129.5,7,{mau:KEM,tang:2,hien:'#a35a45',mauLan:'#eee',cuaKieu:'xep'}],
[140,8,{cu:1,mau:'#cfc6b0',mai:'ngoi',cuaKieu:'go',cua:'#7a5a44'}],
[153,8,{mau:VANG,mai:'ngoi',mauMai:'#a8372f',hien:DO,cuaKieu:'go',co:1,den:2}],
[162,6.5,{cu:1,mau:TR,mai:'hoi',ton:1,mauMai:'#77797a',cuaKieu:'go',cua:'#6b5a4a',cao:2.7}],
[169,6,{cu:1,mau:'#d8d4ca',cuaKieu:'xep',cao:3}],
// nơi thờ có hồ nhỏ 178–192
[197,6.4,{mau:TR,hien:DO,cuaKieu:'hang',mai:'hoi',ton:1,mauMai:DO,bien:['TẠP HOÁ','#fff4d8','#c22a22']}],
[204,6,{cu:1,mau:XI,cuaKieu:'xep',cua:'#4c7a64',cao:4}],
[212,8.5,{cu:1,mau:'#cdbf9f',mai:'ngoi',cuaKieu:'go',cua:'#75604a',cao:2.7}],
[221,7,{cu:1,mau:'#c4bba6',mai:'ngoi',cuaKieu:'go',cao:2.6,hien:'#8b8f8e'}],
// nhà văn hoá xóm Cuối 227–240
[245,7,{cu:1,mau:'#cbbd9c',mai:'ngoi',cuaKieu:'go'}],
[261.5,6.5,{mau:XANH,tang:2,cuaKieu:'xep',cua:'#4f9a7a',mauLan:'#c3d0da',co:1}],
[269,6,{cu:1,mau:VANG,hien:LAM,cuaKieu:'xep'}],
// vườn 274–296
// ao sen 297–309
[314,8,{mau:NGOC,tang:2,cuaKieu:'xep',bien:['CƯỚI HỎI TRỌN GÓI','#f0a81e','#b5201c'],hien:LAM,mauLan:'#e9c9a8'}],
[322.5,6,{mau:TR,hien:LAM,cuaKieu:'hang',bien:['BÁNH CHƯNG','#1f7a48','#fff']}],
[330,7,{mau:TR,tang:3,hien:'#4a4d50',cuaKieu:'kinh',den:2,mauLan:'#dcdcdc'}],
[338,6.5,{mau:KEM,tang:2,hien:'#4a4d50',cuaKieu:'xep',den:2}],
[345.5,6,{mau:HONG,tang:2,hien:LUC,cuaKieu:'hang',den:2,bien:['CÀ PHÊ','#3a2a20','#ffd98a']}],
[353,7,{mau:'#e08a5a',tang:2,cuaKieu:'go',cua:'#6d3f28',den:2}],
[361,6.5,{mau:KEM,tang:2,cuaKieu:'xep',hien:DO,den:2,mauLan:'#b9d3cf'}],
[368.5,6.5,{mau:XANH,tang:3,hien:DO,cuaKieu:'hang',den:2,bien:['GAS - BẾP','#1b4f9c','#fff']}],
// nhà văn hoá xóm Hát 374–387
[391,6,{mau:TR,tang:3,cuaKieu:'cuon'}],
[398.5,7,{cu:1,mau:XI,cuaKieu:'xep',hien:'#2f7a66',cao:3.6}],
[407,7,{mau:'#d8dcdc',tang:2,hien:'#2f7a66',cuaKieu:'kinh'}],
[415,6.5,{mau:TR,tang:2,mai:'ngoi',cuaKieu:'xep',hien:DO,co:1}],
[423,7,{mau:TR,tang:1,cuaKieu:'hang',hien:DO,cao:4.2,den:2,bien:['HIỆU THUỐC','#1a8a55','#fff']}],
[431,6.5,{mau:'#bcd6a4',tang:2,hien:DO,cuaKieu:'xep',mauLan:'#9cc48a'}],
[438.5,6.5,{mau:XANH,tang:3,hien:LAM,cuaKieu:'kinh'}],
[446,6.5,{mau:KEM,tang:2,hien:LUC,cuaKieu:'hang',bien:['BIA HƠI','#f7e9b8','#c4241f'],den:2}],
[453.5,6.5,{mau:NGOC,tang:2,hien:DO,cuaKieu:'hang',bien:['HOA QUẢ TƯƠI','#2f8a3e','#fff27a'],den:2}],
// Đám Hát 460–494
[499,6.5,{mau:TR,tang:2,hien:DO,cuaKieu:'hang',bien:['ĐIỆN MÁY','#0f8a4a','#fff'],den:2}],
[506.5,6.5,{mau:XANH,tang:2,hien:LAM,cuaKieu:'xep'}],
[514,6.5,{cu:1,mau:TR,tang:2,cuaKieu:'cuon',hien:'#9ab0a0',bien:['GIÒ CHẢ','#f4f8ff','#1d4fa0']}],
[521.5,6,{mau:KEM,cuaKieu:'kinh',hien:LAM,cao:3.8,bien:['CẮT TÓC NAM','#22262c','#f4f4f4']}],
// miếu nhỏ lan can đá 526–541
[545.5,7,{cu:1,mau:'#cdc3a8',mai:'hoi',cuaKieu:'go',cao:2.8}],
[553,6.5,{mau:XANH,tang:2,cuaKieu:'xep',hien:DO,den:2}],
[560.5,6.5,{mau:NGOC,tang:2,hien:DO,cuaKieu:'xep',den:2}],
[568,6.5,{cu:1,mau:XI,tang:2,hien:LAM,cuaKieu:'hang',bien:['GAS - BẾP','#1b4f9c','#fff']}],
[579,6.5,{cu:1,mau:TR,tang:2,cuaKieu:'xep',den:1}],
[587,8,{cu:1,mau:'#c7bda6',mai:'hoi',cuaKieu:'go',cua:'#4f8f80',cao:3.4}],
// từ đường sau hàng rào 592–606
[611,7,{mau:VANG,tang:2,mai:'ngoi',cuaKieu:'xep',hien:LAM}],
[619,7,{cu:1,mau:TR,mai:'ngoi',mauMai:'#7e5a48',hien:'#7d9a80',cuaKieu:'hang'}],
[634,6.5,{mau:XANH,tang:3,hien:DO,cuaKieu:'xep',den:2,mauLan:'#7fa6c9'}],
[641.5,6.5,{mau:LAM,tang:2,hien:DO,cuaKieu:'cuon',mauLan:'#cfd8e2'}],
[649,6.5,{cu:1,mau:TR,tang:2,hien:DO,cuaKieu:'xep',den:2}],
[657,6.5,{mau:KEM,tang:2,hien:DO,cuaKieu:'hang',den:2,bien:['MAY ĐO ÁO DÀI','#8d1f3f','#ffe2b8']}],
// sân chùa Gạo 663–681
[686,6.5,{cu:1,mau:'#e2c48a',tang:2,cuaKieu:'xep',cua:'#a59a5e',den:2}],
[693.5,6.5,{mau:'#b85a48',tang:2,cuaKieu:'go',cua:'#5a2f24',den:2}],
[701,6.5,{mau:TR,tang:2,hien:LAM,cuaKieu:'hang',bien:['TẠP HOÁ','#d4202a','#fff']}],
[708.5,6.5,{mau:KEM,tang:2,hien:LAM,cuaKieu:'hang',bien:['BÁNH KẸO TẾT','#f2b71c','#b01c1c'],den:2}],
[716,6.5,{mau:HONG,tang:3,hien:'#5a6a78',cuaKieu:'hang',bien:['SỮA - BỈM','#d43a86','#fff'],den:2}],
[724,7,{mau:TR,tang:3,hien:'#5a6a78',cuaKieu:'kinh',bien:['THỜI TRANG','#222','#ffd54a'],den:2}]]
T1.forEach(([s,w,o])=>nha(s,w,o))
// ===== DÃY PHẢI sau khi hết ao (557 trở lên) =====
;[[563,8,{mau:TR,tang:3,cuaKieu:'kinh',bien:['ÁO DÀI - TRANG ĐIỂM','#c71d24','#fff'],hien:'#c71d24'}],[571,6.5,{mau:TR,tang:2,cuaKieu:'hang',bien:['HOA TƯƠI','#e76a9a','#fff']}],[578.5,6.5,{mau:HONG,tang:2,cuaKieu:'xep',hien:LAM}],[586,6.5,{mau:'#e2a56a',tang:3,cuaKieu:'go',mauLan:'#e8c9a0'}],[593.5,6.5,{mau:NGOC,tang:2,cuaKieu:'cuon',hien:LUC,den:2,bien:['CƠ SỞ Y TẾ','#0f7a4a','#fff']}],[601,6.5,{mau:'#e0a25c',tang:2,cuaKieu:'xep',den:2}],[609,7,{cu:1,mau:'#c9bfa9',mai:'ngoi',cuaKieu:'go',cua:'#a5483a'}],[617,7,{cu:1,mau:'#d2c8b0',mai:'ngoi',cuaKieu:'xep',cua:'#9a7a4a'}],
[628,7.5,{cu:1,mau:'#cfc4aa',mai:'ngoi',cuaKieu:'go',cua:'#a5483a',cao:2.8}],[636.5,7,{mau:'#e9b98a',tang:2,cuaKieu:'xep',hien:'#7d5a48',mauLan:'#e8d7b0'}],[644,6.5,{mau:HONG,tang:2,hien:DO,cuaKieu:'hang',bien:['GIÒ - CHẢ - NEM','#f6faff','#1e54a8'],den:2}],[651.5,6.5,{cu:1,mau:TR,mai:'hoi',ton:1,mauMai:'#77797a',cuaKieu:'go'}],[659,6.5,{cu:1,mau:XI,tang:2,cuaKieu:'xep',den:2}],[666.5,6.5,{mau:XANH,tang:2,hien:LUC,cuaKieu:'hang',bien:['ĐỒ THỜ - HƯƠNG','#b3261e','#ffe08a']}],[674,6.5,{mau:'#d9b98a',tang:2,cuaKieu:'go',cua:'#6b3d28',den:2}],
[687,6.5,{mau:TR,tang:2,cuaKieu:'kinh',den:2,hien:LAM}],[694.5,6.5,{mau:'#e7c79a',tang:2,cuaKieu:'hang',hien:LAM,bien:['BÚN - PHỞ','#c8281e','#fff3b0']}],[702,6.5,{mau:KEM,tang:2,cuaKieu:'hang',bien:['BIA - RƯỢU - NƯỚC','#1c55a8','#fff'],hien:DO}],[709.5,6.5,{mau:VANG,tang:2,cuaKieu:'xep',den:2}],[717,6.5,{mau:TR,tang:2,hien:'#5a6a78',cuaKieu:'hang',bien:['GIÀY DÉP','#15171a','#e6f04a'],den:2}],[725,7,{mau:'#ef7a3a',tang:2,cuaKieu:'kinh',den:2,bien:['MẸ VÀ BÉ','#f26a1e','#fff']}]].forEach(([s,w,o])=>nha(s,w,{...o,S:1,tr:4.7}))
// ===== ĐỀN TÂY: tâm cổng s = 101 =====
L(101,()=>{san(-26,-4.4,-9,9,'#c06a4c');congDen(-6.2,DT,1,{t2:'德大安民'});dien(-20,-.5,13,7);for(const[z0,z1]of[[5.6,10.5],[-10.5,-5.6]]){box('da',.26,1.25,z1-z0,-6.2,.62,(z0+z1)/2,DT[0]);box('da',.4,.1,z1-z0,-6.2,1.28,(z0+z1)/2,DT[1])}limb('kim',V(-8.4,0,-3.6),V(-8.4,9,-3.6),.06,.04,'#a9afb3');ins('co',TM(V(-7.7,8.4,-3.6),0,1.5).premultiply(D_cur()));quat(-6.9,-.9+3.1,1);dao(-7.2,-2.4,1);chau(-5.1,-6.1,1.1);for(let i=0;i<60;i++)ball('tron',V(-5.1+rr(-.5,.5),rr(.2,1.1),-7.8+rr(-1.1,1.1)),.13,R()<.25?'#ff6a2a':pick(['#3f6d33','#4f8040']),[1,.8,1],5);xe(-4.4,3.6,2.4,'#b3242a');rong(1,-3.6-0,'#ffc21f','#ffe98a','#ff4a26');rong(-1,3.6,'#35ff62','#b8ff4a','#ffd23a');batQuai();ghe(3.9,-3,-PI/2);ghe(3.9,2.4,-PI/2);bien(4.55,1.45,10.5,1.7,1.05,-1,'THÔNG TIN DI SẢN','#1d2f7c','#ffe25a','Lễ hội Thái bình xướng ca');for(const z of[9.7,11.3])limb('kim',V(4.6,0,z),V(4.6,2,z),.03,.03,'#8d9196')})
function D_cur(){return D.L.cur}
cau(96.5,-9.6);cau(94.8,-10.8,1.12);cau(109,-9.4)
// hồ nhỏ cạnh Đền Tây 70–86 và ao sen 297–309: mặt nước nông có thành bao
const ho=(s,w,d0,d1,sen,l=0)=>L(s,()=>{const x=(d0+d1)/2,W=d1-d0;box('kim',W-.3,.06,w-.3,x,.09,0,l?'#4b5d45':'#3b4c42');for(const z of[-w/2,w/2])box('cu',W,.34,.26,x,.17,z,'#a39c8d');for(const q of[d0,d1])box('cu',.26,.34,w,q,.17,0,'#a39c8d');for(let i=0;i<sen;i++){const g=new T.CircleGeometry(rr(.14,.42),10,.3,5.7).rotateX(-PI/2).rotateY(rr(0,6)).translate(rr(d0+.4,d1-.4),.13+R()*.02,rr(-w/2+.4,w/2-.4));add('tron',g,pick(['#4f7a45','#6a9850','#43683d','#7ba65a']))}if(l)for(let i=0;i<16;i++){const p=V(rr(d0+.6,d1-.6),0,rr(-w/2+.6,w/2-.6));limb('tron',p,V(p.x,.55,p.z),.012,.012,'#5d7f45',4);for(let j=0;j<6;j++)ball('tron',V(p.x+.07*Math.cos(j),.62,p.z+.07*Math.sin(j)),.075,'#e885a8',[.7,1.2,.7],5)}})
ho(78,15,-24,-6,40);ho(303,11,-26,-5.2,260,1)
// ===== nơi thờ có hồ nhỏ, lan can đá (185) =====
L(185,()=>{san(-24,-4.6,-7,7,'#b9b2a4','da');box('kim',4.4,.06,8,-8.4,.12,0,'#51624a');const rao=(x0,z0,x1,z1)=>{const l=Math.hypot(x1-x0,z1-z0),n=Math.max(1,Math.round(l/1.5));for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,z=z0+(z1-z0)*i/n;box('da',.26,1.15,.26,x,.57,z,DH[2]);ball('da',V(x,1.25,z),.13,DH[0],[1,1.3,1],7);if(i<n){const X=x+(x1-x0)/n/2,Z=z+(z1-z0)/n/2;box('da',Math.max(.1,Math.abs(x1-x0)/n-.26),.72,Math.max(.1,Math.abs(z1-z0)/n-.26),X,.5,Z,DH[0])}}};rao(-6,-4.4,-6,4.4);rao(-10.8,-4.4,-10.8,4.4);rao(-10.8,-4.4,-6,-4.4);rao(-10.8,4.4,-6,4.4);dien(-19,0,10,6,{cot:5});nheo(V(-6,3.4,-6),V(-6,3.4,6),.4,16);limb('kim',V(-5.4,0,5.6),V(-5.4,8,5.6),.05,.04,'#a9afb3')})
// ===== nhà văn hoá xóm Cuối (233) và xóm Hát (381) =====
const nvh=(s,x,ten)=>L(s,()=>{san(-15,-4.6,-6,6,'#c4bca9','via');box('tuong',7,3.8,10,-18.4,1.9,0,VANG);box('tuong',7.4,.7,10.4,-18.4,4.1,0,'#e9dcb4');for(const z of[-3.6,-1.2,1.2,3.6])box('tuong',.36,3.6,.36,-13.9,1.8,z,TR);box('tuong',1.9,.24,10.4,-14.2,3.72,0,'#e9dcb4');tam('go2'in M?'go2':'chop',1.9,2.5,-14.87,1.3,0,1,'#5f8a7a');for(const z of[-3,3])tam('chop',1.3,1.5,-14.87,1.7,z,1,'#5f8a7a');bien(-14.6,4.75,0,3.6,.8,1,'NHÀ VĂN HOÁ','#c8281e','#ffe070',ten);for(const z of[-2.6,2.6])box('da',.5,2.5,.5,-5,1.25,z,'#93a7b3');ron(-4.7,3,0,5.7,1.3,1,ten);raoSat(-5,2.9,5.9,1.6,'#8d979d','#a8b4bb');raoSat(-5,-5.9,-2.9,1.6,'#8d979d','#a8b4bb');for(const z of[-4.2,4.2])long(V(-13.6,3.2,z),1.1);limb('kim',V(-7,0,-4.6),V(-7,7,-4.6),.05,.04,'#b5babd');ins('co',TM(V(-6.4,6.5,-4.6),0,1.2).premultiply(D.L.cur));dao(-12.6,2.4,1.1);quat(-12.6,-2.4,1.1);nguoi(-9,1,1.2,{ngoi:0,toc:'#cfccc6'});nguoi(-8.2,1.4,-1.9,{dai:1})})
nvh(233.5,0,'TỔ DÂN PHỐ XÓM CUỐI');nvh(380.5,0,'TỔ DÂN PHỐ XÓM HÁT')
// ===== từ đường 253, vườn cây 285, từ đường 599, miếu 533 =====
L(253,()=>{san(-20,-5,-5,5,'#bd6a50');raoSat(-5,1.7,5,1.9,'#a39c8d','#93a4b0');raoSat(-5,-5,-1.7,1.9,'#a39c8d','#93a4b0');for(const z of[-1.6,1.6])box('da',.45,2.7,.45,-5,1.35,z,DH[0]);congSat(-5,0,1.4,1.7,'#a39c8d','#c9c2b2');dien(-16,0,9,6,{cot:5});quat(-8,2.8,.9)})
for(let i=0;i<4;i++)cay('xoai',277+i*5.4,-rr(8,11),rr(.85,1.1));L(285,()=>{raoSat(-4.9,-10,10,1.35,'#a34a3c','#a34a3c');box('tuong',7,3.4,11,-19,1.7,0,KEM);dien(-18,0,9,5,{cot:4,tuong:KEM,mauCot:TR,mai:NGC});for(let i=0;i<60;i++){const a=rr(-1,1),b=V(-5+rr(-.4,.4),1.3,rr(-3,3));limb('tron',b,b.clone().add(V(rr(.2,.7),rr(-.5,.6),a)),.05,.03,'#6f9a48',4)}});cau(281,-13)
L(599,()=>{san(-20,-5,-7,7,'#b7afa0','via');raoSat(-5.1,-7,-1.9,1.9,'#8d8578','#6f7478');raoSat(-5.1,1.9,7,1.9,'#8d8578','#6f7478');for(const z of[-7,-1.9,1.9,7])box('cu',.7,2.6,.7,-5.1,1.3,z,'#70757a');congSat(-5.1,0,1.6,1.8,'#8d8578','#c9b48a');dien(-16,0,11,6,{cot:5})})
L(533.5,()=>{san(-20,-5,-7,7,'#b9b0a0','da');for(let i=0;i<=8;i++){const z=-6.6+i*1.65;box('da',.28,1.25,.28,-5,.62,z,DT[1]);if(i<8)box('da',.12,.75,1.4,-5,.52,z+.82,DT[0])}tru(-5.2,-6.9,3.4,.42,1,DT);dien(-15,0,8,5,{cot:4});dao(-9,3,1.1);for(let i=0;i<4;i++)chau(-7,-4+i*2.4,.9,'#e44a7a')})
// ===== ĐÁM HÁT 477 và bến ra ao =====
L(477,()=>{san(-27,-4.6,-14,14,'#b5674e');congDen(-6.4,DH,1.08);for(const s of[-1,1]){const z0=s*6,z1=s*14;box('da',.24,.95,8,-6.4,.47,(z0+z1)/2,DH[0]);box('da',.36,.1,8,-6.4,1,(z0+z1)/2,DH[1]);for(let i=0;i<9;i++)box('da',.3,1.2,.3,-6.4,.6,z0+s*i*1,DH[2])}dien(-19,0,17,9,{tang2:1,cot:7,mauCot:'#c68a2e',tuong:'#8c5a32'});nheo(V(-6.4,5.2,-6),V(-6.4,5.2,6),.5,18);for(const z of[-9,9])limb('kim',V(-9,0,z),V(-9,9,z),.06,.04,'#b5babd'),ins('co',TM(V(-8.3,8.4,z),0,1.4).premultiply(D.L.cur));quat(-8.4,2.6,1.3);quat(-8.4,-2.6,1.3);dao(-9.4,4.6,1.3)
 // bến: sàn nhô ra ao, lan can trắng, bể cảnh
 box('via',11,1.5,21,9.6,-.72,0,'#cbc4b4');lan(14.9,.02,-10.3,10.3,'#e4e8e8');const ngang=(z)=>{const n=44;box('tuong',9.6,.08,.16,10.1,.82,z,'#e4e8e8');box('tuong',9.6,.08,.16,10.1,.07,z,'#e4e8e8');for(let i=0;i<=n;i++)ins('tien',TM(V(5.4+9.4*i/n,.1,z)).premultiply(D.L.cur))};ngang(-10.3);ngang(10.3)
 for(const[a,b,r]of[[0,0,1.9],[-1.7,0,1.2],[1.7,0,1.2],[0,-1.9,1.2],[0,1.9,1.2]]){add('da',new T.CylinderGeometry(r,r,.55,24).translate(9.8+a,.28,b*1.2),'#b5492f');add('kim',new T.CylinderGeometry(r-.2,r-.2,.02,24).translate(9.8+a,.57,b*1.2),'#4f6350')}for(let i=0;i<8;i++)ball('cu',V(9.8+rr(-.7,.7),.8,rr(-.7,.7)),rr(.25,.5),'#7f7c72',[1,1.4,1],6)
 for(const z of[-7,-3.4,3.4,7]){limb('da',V(5.6,0,z),V(5.6,.85,z),.13,.1,'#dfe3e3',8);ball('da',V(5.6,.93,z),.14,'#eef0f0',[1,.7,1],8)}
 nguoi(8,-6.6,.5,{ngoi:0,toc:'#d5d2cc'});nguoi(8.8,-6.2,-2,{});nguoi(12.8,4,1.6,{dai:1,ao:'#c0304a'});nguoi(12.7,4.7,1.5,{k:.62,ao:'#ffcf3a'})})
cay('bang',472,8.2,1);cay('bang',484,8.4,1.05)
// ===== CHÙA GẠO: sân trước cổng tam quan 672 =====
L(672,()=>{san(-24,-4.6,-9,9,'#c9c2b4','via');const x=-17,A=DT;for(const z of[-5.4,-2.3,2.3,5.4])box('da',.7,z*z>10?3.7:5,.7,x,z*z>10?1.85:2.5,z,A[1]);box('da',.8,1,4.4,x,4.3,0,A[1]);maiCong(x,0,6.2,2.4,5,.95,.55,NG);box('da',.7,.9,2.6,x,6.5,0,A[1]);maiCong(x,0,4.6,2,7,.95,.6,NG);for(const s of[-1,1]){box('da',.7,.7,3,x,3.3,s*3.9,A[1]);maiCong(x,s*3.9,3.9,1.9,3.8,.7,.4,NG)}bien(x+.45,4.3,0,3.6,.7,1,'CHÙA GẠO','#8a1f1a','#ffd98a');for(const[z,t]of[[-2.3,1],[2.3,1]])bien(x+.38,2.4,z,.55,2.9,1,'','#e8a21c','#b5201c');for(const z of[-3.9,0,3.9])long(V(x+.7,z?2.7:3.7,z),1.15);const b=bien(-15.6,1.9,7.2,3.6,2.2,1,'XUÂN TRONG','#fdf3ee','#d3242b','CỬA CHÙA');b;for(const q of[-1,1])long(V(-14.9,3,7.2+q*1.4),.7);dien(-32,0,14,8,{cot:6});for(let i=0;i<4;i++)nheo(V(-16,5.6,-6+i*4),V(-4.6,5.2,-8+i*5),.7,15);long(V(-6.2,4.4,5),2.2);limb('kim',V(-7.4,0,-3),V(-7.4,8.5,-3),.06,.05,'#b9bec1');box('da',1.4,.3,1.4,-7.4,.15,-3,'#aaa294');quat(-15.2,-3.2,1.3);quat(-15.2,3.2,1.3);nguoi(-10,1.4,1.4,{k:.66,di:1,ao:'#f2f2f0'});nguoi(-10.8,-1.2,.4,{k:.7,di:1,ao:'#d23a35'});ball('tron',V(-9.4,.12,.4),.12,'#f2f2f2');xe(-5.6,-5.6,1.9,'#23262b');nguoi(-13,-3.8,-1.5,{dai:1,ao:'#7a4a2a'})})
cay('lon',667,-21,.9);cay('phuong',679,-13,.8)
// ===== hai ngõ có băng rôn, ngõ nhỏ khác =====
const ngo=(s,S,r)=>L(s,()=>{const x=S*4.6;box('via',26,.06,2.1,S*17,.03,0,'#d6cfbf');for(const z of[-1.25,1.25]){box('cu',22,2.1,.2,S*16.5,1.05,z,pick(['#cfc5b0','#b9b2a4']));limb('kim',V(x,0,z),V(x,3.5,z),.045,.045,'#8f979b')}if(r)ron(x-S*.03,3.1,0,2.7,.95,-S);for(let i=0;i<3;i++)long(V(S*(6.4+i*4),2.7,0),.75)})
ngo(147,-1,1);ngo(574,-1,1);ngo(626.6,-1,0);ngo(622.4,1,0);ngo(680.6,1,1)
L(680.6,()=>{for(let i=0;i<150;i++){const p=V(4.9+rr(-.5,.7),rr(2.2,4.6),1.7+rr(-.5,1));ball('tron',p,.12,R()<.55?pick(['#e0418a','#f067a6','#c92f75']):'#4b7a3a',[1,.8,1],5)}})
// ===== CÂY VEN SÔNG và ven đường (theo ảnh từng chặng) =====
;[['phuong',14,4.6,1.05],['phuong',26,4.9,.8],['xoai',44,4.4,.9],['lon',57,4.2,.95],['lon',64,4.0,1.1],['nho',70,4.4,1],['xoai',76,4.3,1],['nho',84,4.5,.9],['si',116,4.1,1.05],['si',123,4.4,.9],['nho',131,4.4,1],['bang',140,4.3,1.05],['bang',159,4.2,1],['nho',174,4.4,1],['xoai',181,4.4,1.05],['bang',190,4.3,.9],['xoai',199,4.4,1],['si',209,4.6,.95],['nho',218,4.4,1.05],['nho',226,4.4,1],['phuong',236,4.6,.8],['bang',243,4.4,1],['lon',256,4.1,1.1],['lon',264,4.4,.95],['xoai',274,4.4,1],['phuong',286,4.5,.85],['xoai',296,4.4,.85],['si',303,4.5,.9],['nho',318,4.4,1],['xoai',326,4.4,.95],['nho',334,4.4,1.1],['nho',342,4.4,1],['bang',351,4.4,.95],['nho',359,4.4,1.1],['xoai',368,4.4,.9],['nho',377,4.4,1],['xoai',387,4.4,.95],['bang',398,4.4,.9],['lon',419,4.3,1.05],['nho',428,4.4,1],['bang',437,4.4,.95],['nho',446,4.4,1.1],['nho',455,4.4,1],['si',497,4.3,1],['lon',506,4.2,1],['bang',517,4.3,1.1],['nho',526,4.4,1],['bang',537,4.3,1.1],['bang',546,4.2,1]].forEach(a=>cay(...a))
;[['lon',68,-5.0,1.15],['phuong',61,-9,.8],['xoai',73,-5.4,.95],['phuong',84.5,-5.6,.8],['lon',116,-6.8,1],['xoai',114.5,-10,1],['bang',240.5,-5.2,.85],['xoai',310,-6.2,.8],['nho',516.5,-3.9,.8],['bang',607,-4.6,.7],['lon',110,-16,.9],['xoai',90,-16,1]].forEach(a=>cay(...a))
for(let s=-20;s<S1-8;s+=rr(5,8)){if(cauS.some(c=>Math.abs(c-s)<4))continue;cay(pick(['nho','xoai','bang','xoai','lon','bui']),s,RE+rr(.3,1.1),rr(.7,1))}
// cỏ, bụi mép nước
for(let s=-20;s<S1;s+=1.6){for(const d of[RB+.35,RE-.35])if(R()<.5){L(s,()=>{for(let i=0;i<5;i++)ball('tron',V(d+rr(-.3,.3),WY+rr(.05,.4),rr(-.7,.7)),rr(.12,.3),pick(['#4d7038','#5d8443','#6b8f4a','#3f6033']),[1.3,.7,1.3],5)})}}
// lá súng theo mảng
for(const s of[104,112,128,160,172,188,206,224,238,262,290,300,322,350])L(s,()=>{const c=rr(7.5,14);for(let i=0;i<34;i++){const g=new T.CircleGeometry(rr(.12,.34),10,.3,5.7).rotateX(-PI/2).rotateY(rr(0,6)).translate(c+rr(-1.6,1.6),WY+.03+R()*.015,rr(-2.6,2.6));add('tron',g,pick(['#4f7a45','#5f8a4c','#43683d','#769a58']))}})
// ===== bờ bên kia sông: tường bao và nhà =====
for(let s=-22;s<S1-10;s+=6){if(cauS.some(c=>Math.abs(c-s)<5))continue;tuongRao(s,RE+3.1,5.9,rr(1.4,1.9),pick(['#d8d3c6','#b7b1a4','#c9c3b4','#e3d3a2','#aab8c0']))}
for(let s=-20;s<S1-6;s+=rr(9.5,13))L(s,()=>khoiNha(RE+3.6+rr(5.5,8),0))
for(let s=-20;s<S1;s+=rr(12,16))L(s,()=>khoiNha(RE+rr(22,28),0))
// hậu cảnh sau dãy trái và hai bên đoạn chợ
for(let s=-20;s<SMAX;s+=rr(10,13))for(const d of[-25,-38,-52]){if([101,185,233,253,285,303,380,477,533,599,672].some(c=>Math.abs(c-s)<17)&&d>-37)continue;L(s,()=>khoiNha(d+rr(-3,2),0))}
for(let s=568;s<SMAX;s+=rr(10,13))for(const d of[24,37])L(s,()=>khoiNha(d+rr(-3,2),0))
for(let s=-15;s<SMAX;s+=rr(12,20))cay(pick(['xoai','lon','bang']),s,-rr(19,48),rr(.8,1.1))
for(let i=0;i<14;i++)cau(rr(0,SMAX),-rr(17,40),rr(.95,1.25))
// ===== điện, đèn đường, loa =====
const cotD=[];for(let s=6;s<SMAX;s+=33){const S=s>556?-1:1,d=S>0?4.75:-4.1;cotD.push([s,d]);L(s,()=>{limb('cu',V(d,0,0),V(d,8.2,0),.17,.12,'#a9a59b',8);box('kim',.09,.1,1.3,d,7.7,0,'#77736a');box('kim',1.5,.1,.09,d,7.3,0,'#77736a');box('kim',.34,.5,.42,d-S*.22,2.7,0,'#b9bdbe');box('kim',.34,.42,.4,d-S*.22,3.35,0,'#cfd2d2');for(let i=0;i<4;i++)add('tron',new T.TorusGeometry(rr(.2,.34),.014,4,14).rotateY(rr(0,3)).translate(d,rr(4.6,5.6),0),'#141416');if(Math.round(s/33)%3===0){limb('kim',V(d,5.9,0),V(d-S*.5,5.9,.1),.03,.03,'#888',5);add('kim',new T.ConeGeometry(.28,.5,12,1,true).rotateZ(S*PI/2).translate(d-S*.7,5.9,.1),'#b7bcbd')}})}
for(let i=0;i<cotD.length-1;i++){const[a,d]=cotD[i],[b,e]=cotD[i+1];for(let k=0;k<11;k++){const y=k<4?7.75:rr(5.2,7.2),o=k<4?-.55+k*.37:rr(-.15,.15),n=10,P=[];for(let j=0;j<=n;j++){const t=j/n,p=pt(a+(b-a)*t,d+(e-d)*t+o*(k<4?1:1));p.y=y-4*t*(1-t)*(k<4?.35:rr(.45,.5)+k*.04);P.push(p)}DAYDIEN.push([Math.floor(a/60),P])}}
for(let s=19;s<SMAX;s+=24){const S=s>556?1:1,d=s>556?4.5:4.55;L(s,()=>{limb('kim',V(d,0,0),V(d,5.6,0),.07,.05,'#8b9ba5',7);tube('kim',[V(d,5.6,0),V(d,6.2,0),V(d-.4,6.55,0),V(d-1.2,6.5,0)],.035,'#8b9ba5',10,5);box('kim',.5,.09,.2,d-1.3,6.47,0,'#c9ced1');box('den',.4,.03,.16,d-1.3,6.41,0,hot('#fff2d8',2));DENDUONG.push(V(d-1.3,6.2,0).applyMatrix4(D.L.cur))})}
// ===== CỜ, LỒNG ĐÈN NGANG ĐƯỜNG =====
for(let s=10;s<SMAX-4,s<SMAX;s+=s>655?4.2:8.2){const k=Math.round(s/8.2);if(Math.abs(s-672)<1)continue;L(s,()=>{const a=V(-4.35,s>655?5.3:5.7,rr(-.8,.8)),b=V(4.6,s>655?5.3:5.7,rr(-.8,.8));if(s>655){coDo(a,b,.55,13,.4)}else if(k%3===0){coDo(a,b,.65,12,.44)}else if(k%3===1)nheo(a,b,.65,20);else{const P=vong(a,b,.6),c=new T.CatmullRomCurve3(P);tube('tron',P,.01,'#1a1410',14,3);for(let i=0;i<7;i++){const p=c.getPoint((i+.5)/7);if(i%2===0)long(p,1);else ins('co',TM(V(p.x,p.y-.26,p.z),0,.62).premultiply(D.L.cur))}hat(P.map(p=>p.clone().add(V(0,.1,0))),'#ffd27a',80)}
 for(const q of[-4.35,4.6])if(R()<.8&&s<655)limb('tron',V(q,0,q<0?a.z:b.z),V(q,5.9,q<0?a.z:b.z),.035,.028,'#c9a262',5)})}
// đèn led và lồng đèn chạy dọc hai bên
for(let s=10;s<SMAX-9;s+=8.2)for(const d of[-4.3,4.6]){if(d<0&&Math.abs(s-101)<12)continue;const P=[];for(let i=0;i<=8;i++){const p=pt(s+8.2*i/8,d);p.y=4.75-4*(i/8)*(1-i/8)*.35;P.push(p)}D.setKho(Math.floor(s/60));tube('tron',P,.009,'#1a1410',10,3);hat(P,['#ff5a3a','#ffd34a','#58e070','#55b8ff'],54);if(s<655){const c=new T.CatmullRomCurve3(P);long(c.getPoint(.5),.78)}}
// dây cờ dọc sông
for(let s=20;s<390;s+=18)L(s,()=>{coTo(4.7,2.6,0,1)})
// ===== CỔNG CHÀO NGÃ TƯ CHỢ =====
L(722,()=>{for(const x of[-4.05,4.05]){box('tron',.7,6,.7,x,3,0,'#d5261d');bien(x,3,.37,.6,5,0,'','#d5261d','#ffd84a')}box('tron',9,1.15,.6,0,6.2,0,'#d5261d');const b=bien(0,6.2,.32,8.4,.95,0,'CHỢ GẠO CHÀO XUÂN ĐINH MÙI 2027','#d5261d','#ffe25a');b;for(let i=0;i<5;i++)ins('co',TM(V(-3.4+i*1.7,7.3,0),0,1).premultiply(D.L.cur));for(const x of[-2.6,0,2.6])long(V(x,5.6,.1),1.2)})
// ===== HÀNG CHỢ TẾT: 640–728 =====
const sap=(s,d,k)=>L(s,()=>{const f=d>0?-1:1;if(k==='dao'){for(let i=0;i<3;i++)dao(d,-1+i,rr(.9,1.2))}else if(k==='quat'){for(let i=0;i<3;i++)quat(d,-1+i,rr(.8,1.1))}else{box('tron',1,.5,2,d,.25,0,'#a58a63');const cs={hoa:['#e8432e','#f2a02c','#f7d23a','#69a83c','#e87a2a'],rau:['#4f8a3a','#6aa548','#8abf5a','#e8e4d2'],la:['#2f6a35','#3b7a3d'],keo:['#e23b57','#f2b41c','#3f8fd8','#8a4fc0','#f6f0e0'],cuc:['#ffcf1f','#ffb400','#ffe15a']}[k];for(let i=0;i<44;i++)k==='la'?box('tron',.5,.05,.3,d+rr(-.3,.3),.52+i*.012,rr(-.8,.8),pick(cs)):ball('tron',V(d+rr(-.42,.42),.58+R()*.16,rr(-.9,.9)),rr(.07,.12),pick(cs),[1,1,1],5)}
 if(R()<.6){const g=new T.ConeGeometry(1.5,.55,8,1,true).translate(d+f*.1,2.75,0);add('tron',g,pick(['#3f6fb5','#c23a3a','#4c8f63','#e2953a']));limb('kim',V(d+f*.1,0,1),V(d+f*.1,2.9,0),.025,.025,'#999',5)}nguoi(d-f*.75,rr(-.5,.5),f>0?-PI/2+PI:-PI/2,{ngoi:1,non:R()<.5,dai:1});if(R()<.8)nguoi(d+f*1.0,rr(-.6,.6),f>0?-PI/2:PI/2,{dai:R()<.5})})
const LO=['hoa','rau','la','keo','cuc','dao','quat'];let li=0;for(let s=640;s<718;s+=3.6){if(Math.abs(s-672)>9)sap(s,-3.35,LO[li++%7]);if(Math.abs(s-680.6)>2)sap(s+1.6,3.5,LO[(li+3)%7])}
sap(640-5,-3.3,'la');for(const s of[150,262,330,455,502])L(s,()=>{quat(-3.7,0,.95);dao(-3.7,1.3,1)})
// ===== NGƯỜI, XE dọc đường =====
// thanh niên giăng đèn gần Đền Tây
L(88,()=>{const b=V(3.0,0,.6),t=V(4.35,5.0,0);for(const q of[-.22,.22])limb('tron',b.clone().add(V(0,0,q)),t.clone().add(V(0,0,q*.8)),.034,.027,'#d2ac68',6);for(let i=1;i<13;i++){const p=b.clone().lerp(t,i/13);limb('tron',p.clone().add(V(0,0,.21)),p.clone().add(V(0,0,-.21)),.018,.018,'#c39a55',5)}nguoi(3.25,.45,PI/2,{y:1.9,ao:'#c8372d',hd:[[-.1,1.95,.42],[.2,1.9,.45]]});nguoi(2.55,.9,1.4,{ao:'#2f6f8f',hd:[[-.16,1.45,.5],[.16,1.5,.5]]});nguoi(-1.6,-2,1.2,{ao:'#e0ddd2',hd:[[-.15,1.15,.42],[.2,1.3,.4]]});nguoi(1.0,-1.6,-1.6,{ao:'#4a8a55',hd:[[-.15,1.2,.42],[.2,1.1,.4]]});const P=vong(V(-1.2,1.2,-1.95),V(.6,1.15,-1.6),.3);tube('tron',P,.012,'#1a1410',12,3);hat(P,'#ffd27a',40);const c=new T.CatmullRomCurve3(P);for(const u of[.22,.5,.78])long(c.getPoint(u),.8);box('tron',.9,.42,.6,-2.7,.21,.6,'#a87b4a');for(const[a,e]of[[-.25,0],[.05,.1],[.28,-.1]])long(V(-2.7+a,1.12,.6+e),.8);nguoi(-1.95,1,-1.9,{ngoi:1,ao:'#d86a8a',dai:1})})
// nhóm ngồi dưới gốc cây (chặng 1), bàn nước
for(const[s,d]of[[60,4.0],[318,-4.2],[512,3.8]])L(s,()=>{const S=Math.sign(d);box('tron',.9,.42,.6,d,.21,0,'#b0884f');for(let i=0;i<4;i++)limb('da',V(d-.25+i*.16,.42,rr(-.15,.15)),V(d-.25+i*.16,.52,rr(-.15,.15)),.035,.03,'#f2f2ee',6);limb('kim',V(d+.2,.42,.1),V(d+.2,.66,.1),.09,.06,'#c7ccce',8);for(let i=0;i<4;i++){const a=i*PI/2+.6;nguoi(d+Math.cos(a)*.95,Math.sin(a)*.95,-a-PI/2,{ngoi:1,toc:i%2?'#d2cfc9':undefined})}void S})
for(const s of[52,132,176,215,248,290,322,346,362,386,426,440,508,528])L(s,()=>ghe(4.0,rr(-1,1),-PI/2))
const AO=['#35507a','#b5402f','#5c7f58','#e6e2d6','#7a4a6d','#c98b2f','#2f7f8a','#d86a8a']
const DI=[];for(let s=24;s<SMAX-10;s+=s>630?4.5:12.5){const d=s>630?rr(-1.9,1.9):rr(-3.6,3.4),hg=R()<.5?0:PI;if(Math.abs(s-88)<7)continue;const k=R();L(s,()=>{if(k<.24&&s<700)xe(Math.abs(d)>2?d*.5:d,0,hg,pick(['#b3242a','#23262b','#2c4a86','#d8d8d4','#8a1f2a']),{ao:pick(AO),mu:pick(['#c8322a','#2b3b6b','#e6e6e2'])});else if(k<.42)xd(d*.7,0,hg,pick(['#d86a9a','#3b6fa8','#666','#3f8a6a']),{ao:pick(AO),non:R()<.4,dai:R()<.5});else if(k<.6){nguoi(d,0,hg,{di:1,dai:1,ao:pick(AO)});nguoi(d+.55,.1,hg,{di:1,k:.62,ao:pick(['#ffcf3a','#e2513f','#f2f2f0'])})}else{nguoi(d,0,hg,{di:1,ao:pick(AO),dai:R()<.5,non:R()<.2});if(R()<.5)nguoi(d+.6,.15,hg,{di:1,ao:pick(AO),dai:R()<.5})}})}
for(const s of[57,118,205,262,312,341,408,429,447,501,561,582,612,640,664,690,704,713])L(s,()=>{for(let i=0;i<pick([1,2,3]);i++)(R()<.7?xe:xd)(s>556&&R()<.5?3.9:-3.7,i*.85,PI/2+rr(-.3,.3),pick(['#b3242a','#23262b','#2c4a86','#d8d8d4','#6a6a68']))})
for(const s of[35,58,148,205,262,338,362,420,440,505,562,588,610,650,690])L(s,()=>{for(let i=0;i<3;i++)chau(-4.05,rr(-2.6,2.6),rr(.7,1.1),pick([0,'#e0418a','#ffb52e','#e8432e']))})
// thuyền nan trên ao Đám Hát, bè
L(447,()=>{for(const[x,z,r]of[[10,-2,.4],[13.5,4,-.5]]){const g=new T.SphereGeometry(1,14,8,0,6.283,PI/2,PI/2).scale(2.1,.55,.62).rotateY(PI/2+r).translate(x,WY+.42,z);add('tron',g,'#8a6238');}nguoi(10,-2,.4,{ngoi:1,y:WY-.15+.2,non:1});for(let i=0;i<4;i++)for(let j=0;j<4;j++){}},0)
L(505,()=>{for(let i=0;i<=3;i++){box('tron',5,.14,.2,10,WY+.12,-2+i*1.4,'#6d5f4c');box('tron',.2,.14,4.4,7.6+i*1.6,WY+.16,0,'#6d5f4c')}for(const[a,b]of[[7.6,-2],[12.4,-2],[7.6,2.2],[12.4,2.2]])limb('cu',V(a,WY-1,b),V(a,WY+1.9,b),.11,.1,'#8a857a',7)})
// cuối đường: chặn tầm nhìn
L(741,()=>{});for(let i=0;i<9;i++)L(752+0,()=>khoiNha(-34+i*8.5,-6));for(let i=0;i<7;i++)L(-24,()=>khoiNha(-30+i*8.5,18));for(let i=0;i<12;i++)cay(pick(['lon','xoai']),-18-R()*4,rr(-30,30),1)
