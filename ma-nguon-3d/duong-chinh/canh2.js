import * as D from './main.js'
import './nghia_trang_ls.js'
import './uy_ban.js'
import './nha_cho.js'
import { dungHo, dungCong, dungTuong } from './den_dong.js'
import { raoLeLoi, congLeLoi, oCay, vuonRau, raoTHPT, bangDen, bachTan, xongTruong, lumVenDuong } from './truong_hoc.js'
const{T,R,rr,pick,PI,V,at,pt,L,LF,K,add,hot,box,tam,limb,ball,tube,vong,ins,TM,long,nheo,coDo,hat,bien,ron,NG,NGC,nha,lan,coTo,tuongRao,raoSat,cay,cau,nguoi,xe,xd,ghe,chau,quat,dao,khoiNha,congDen,DT,DH,san,dien,maiCong,tru,congSat,sc,M,DAYDIEN,DENDUONG,DEN2,dai,LEN2,LEN3,tex,I,px,ganDuong,led,setKho}=D
const cr=()=>L.cur,VANG='#efcf82',TR='#f1eee6',KEM='#efe0b4'
const A=1000,B3=2000
// ===== mặt đường tuyến 2 và 3 =====
dai(-3.7,3.7,.018,A,A+LEN2,'nhua','#f2f2f2');dai(-3.7,3.7,.016,B3+4,B3+LEN3,'nhua','#f2f2f2')
for(let s=A+4;s<A+LEN2;s+=6)L(s,()=>box('tron',.13,.012,2.4,0,.026,0,'#d9b44a'));for(let s=B3+10;s<B3+LEN3;s+=6)L(s,()=>box('tron',.13,.012,2.4,0,.026,0,'#d9b44a'))
dai(3.7,5.75,.03,A+434,A+476,'via','#bdb6a6');dai(3.6,8.2,.012,A+474,A+514,'nhua','#e6e6e6');dai(3.6,8.5,.012,B3+7,B3+22.8,'nhua','#e6e6e6');dai(-5.7,-3.7,.06,A+432,A+LEN2,'via','#e9e4d8');dai(3.7,5.7,.06,A+520,A+LEN2,'via','#e9e4d8')
dai(3.7,4.4,.05,B3+20,B3+48,'via','#d0c8b8');dai(3.7,6.2,.09,B3+48,B3+130,'gach','#c99a8f');dai(3.7,8.2,.08,B3+130,B3+167,'gach','#c99a8f');dai(8.2,10.8,.07,B3+130,B3+167,'via','#cfc8ba');dai(-5.4,-3.7,.06,B3+8,B3+LEN3,'via','#e0d9ca');dai(3.7,5.4,.06,B3+130,B3+LEN3,'via','#e0d9ca')
// ===== nền ruộng: thảm màu =====
const mang=(s0,s1,d0,d1,y,k,c)=>dai(d0,d1,y,s0,s1,k,c)
M.lua=new T.MeshStandardMaterial({vertexColors:true,side:2,roughness:.55,map:tex(512,512,(c,w,h)=>{c.fillStyle='#8a8a68';c.fillRect(0,0,w,h);for(let j=0;j<32;j++)for(let i=0;i<32;i++){const x=i*16+rr(3,12),y=j*16+rr(4,11);for(let q=0;q<5;q++){c.strokeStyle=pick(['#6fae3a','#83c247','#5c9a34','#98cf5a']);c.lineWidth=rr(1.5,3);c.beginPath();c.moveTo(x,y);c.lineTo(x+rr(-7,7),y+rr(-7,7));c.stroke()}}})});M.lua.userData.sz=4
M.rau=new T.MeshStandardMaterial({vertexColors:true,side:2,roughness:.95,map:tex(512,512,(c,w,h)=>{c.fillStyle='#8c7350';c.fillRect(0,0,w,h);for(let j=0;j<8;j++){const co=pick(['#4f8436','#6b9d42','#3f7336','#86ad52']);for(let i=0;i<140;i++){c.fillStyle=co;c.globalAlpha=rr(.5,1);c.beginPath();c.arc(R()*w,j*64+rr(8,46),rr(3,8),0,7);c.fill()}}c.globalAlpha=1})});M.rau.userData.sz=9
// lúa bên phải (nam), rau màu bên trái (bắc)
mang(A+186,A+279,7,150,-.02,'lua','#ffffff');mang(A+48,A+318,-120,-6.5,-.02,'rau','#ffffff');mang(A,A+48,-60,-6.5,-.02,'rau','#eef0e0')
const buiCo=(s0,s1,d,n)=>{for(let i=0;i<n;i++){const s=rr(s0,s1);L(s,()=>{const x=d+rr(-.7,.7);for(let j=0;j<5;j++)ins('ma',TM(V(x+rr(-.25,.25),0,rr(-.3,.3)),R()*6,rr(1,2.1)).premultiply(cr()))})}}
buiCo(A,A+320,-5.4,240);buiCo(A,A+130,5.3,90);buiCo(A+180,A+279,5.3,90)
for(let s=A+188;s<A+278;s+=.62)for(let d=7.4;d<30;d+=.62*(1+(d-7)/22))ins('ma',TM(pt(s+rr(-.12,.12),d+rr(-.12,.12)),R()*6,rr(.8,1.25)))
for(const d of[36,68,102])mang(A+186,A+279,d,d+.7,.12,'dat','#c9d0a0');for(const s of[A+186,A+230,A+278])for(let d=7;d<150;d+=12)L(s,()=>box('dat',12,.16,.7,d+6,.02,0,'#c2cc98'))
// cò trắng, người ra đồng
for(const[s,d]of[[212,16],[217,20],[252,27],[268,14]])L(A+s,()=>{ball('tron',V(d,.55,0),.13,'#fbfbf8',[.8,.8,1.5],7);tube('tron',[V(d,.6,.12),V(d,.82,.26),V(d,.95,.2),V(d,.98,.32)],.025,'#fbfbf8',8,5);limb('tron',V(d,.98,.32),V(d,.95,.48),.014,.003,'#e2a93a',5);for(const q of[-.04,.04])limb('tron',V(d+q,0,0),V(d+q,.48,0),.009,.009,'#3a3a34',4)})
L(A+240,()=>{nguoi(18,0,.6,{non:1,ao:'#7a4a6d',hd:[[-.2,.5,.45],[.2,.5,.45]]});nguoi(21,1.4,.9,{non:1,ao:'#35507a'})})
// lùm cây ven đường ruộng
lumVenDuong(A+2,A+320,-5.6,DT?230:420);lumVenDuong(A+2,A+66,6,DT?50:90);lumVenDuong(A+86,A+124,6,DT?22:40);lumVenDuong(A+184,A+278,5.7,DT?50:90)
// chuối
const chuoi=(s,d,h=1)=>L(s,()=>{for(let c=0;c<3;c++){const x=d+rr(-1,1),z=rr(-1,1),H=rr(1.7,2.6)*h;limb('tron',V(x,0,z),V(x,H,z),.13,.09,'#8f9a5a',7);for(let i=0;i<7;i++){const a=i*.9+c,l=rr(1.5,2.1)*h,P=[];const g=new T.PlaneGeometry(.52,l,2,6),p=g.attributes.position;for(let j=0;j<p.count;j++){const t=p.getY(j)/l+.5,w=p.getX(j)*Math.sin(PI*Math.min(1,.12+t*.92))*1.1;p.setXYZ(j,w,H+.75*l*Math.sin(t*1.9)*.62-t*t*.55*l,t*l*.86)}add('tron',g.rotateY(a).translate(x,0,z),pick(['#6fa340','#7fb34a','#5d9138','#94bd58']));void P}}})
for(const[s,d]of[[8,-9],[16,-10],[24,-8.5],[33,-10],[41,-9],[12,9],[22,10],[52,9.5],[60,11],[300,-10],[70,-12],[86,-10],[112,-8],[121,-9],[137,-8.5],[160,-9],[178,-8],[205,-8.5],[229,-9],[262,-8.5],[288,-8]])chuoi(A+s,d)
// ===== hàng cây hai bên đường ruộng =====
for(let s=30;s<322;s+=rr(13,19)){cay(pick(['nho','bang','xoai','phuong']),A+s,-rr(6,7),rr(.8,1.1))}
for(const s of[194,212,231,250,271])cay(pick(['phuong','nho','bang']),A+s,rr(6,6.8),rr(.75,1))
for(let i=0;i<40;i++)cay(pick(['lon','xoai','bang']),A+rr(0,320),-rr(125,170),rr(.9,1.3));for(let i=0;i<46;i++)cay(pick(['lon','xoai']),A+rr(180,330),rr(152,185),rr(.9,1.3))
for(let s=0;s<330;s+=9){L(A+s,()=>khoiNha(-rr(150,175),0));if(s>180)L(A+s,()=>khoiNha(rr(165,190),0))}
// mấy nhà trước khi tới trường
nha(A+70,8,{S:1,tr:8,mau:TR,tang:2,mai:'ngoi',cuaKieu:'xep'});nha(A+80,8,{S:1,tr:8,mau:KEM,tang:3,cuaKieu:'hang',hien:'#4a4d50',bien:['QUÁN CỔNG TRƯỜNG','#1f6f8a','#ffe26a','Nước mía, trà đá, xôi']});nha(A+30,9,{S:1,tr:9,cu:1,mau:'#c9bfa8',tang:2,cuaKieu:'go'});nha(A+40,8,{S:1,tr:9,mau:'#b9c6c9',tang:2,cuaKieu:'xep'})
// ===== nhà trường, công sở: dãy có hành lang, mặt quay +x =====
const day=(x,z,w,tg,c,o={})=>{const h=3.5,dd=8,H=tg*h;box('tuong',dd,H,w,x-dd/2,H/2,z,c);box('tuong',.5,.6,w+.3,x+1.9,H+.1,z,c);maiDoc4(x-dd/2+1,z,w+.8,dd+3.4,H+.35,1.7,o.mai||NG);const n=Math.round(w/3.7);for(let t=0;t<tg;t++){const y=t*h;box('tuong',2.2,.16,w,x+1,y+(t?0:.05),z,'#d8d0bd');for(let i=0;i<=n;i++){const q=z-w/2+.18+(w-.36)*i/n;box('tuong',.3,h,.3,x+1.95,y+h/2,q,o.cot||'#f3ead0')}for(let i=0;i<n;i++){const q=z-w/2+w*(i+.5)/n;tam('chop',1.05,2.2,x+.03,y+1.2,q-.9,1,o.cua||'#3f7fa0');tam('chop',1.2,1.3,x+.03,y+1.65,q+.6,1,o.cua||'#3f7fa0')}if(t||o.lanTret){box('tuong',.12,.09,w,x+1.95,y+1,z,'#e6dcc0');for(let q=z-w/2+.3;q<z+w/2;q+=.42)box('tuong',.07,.85,.07,x+1.95,y+.52,q,'#e6dcc0')}}}
const maiDoc4=(x,z,w,d,y,h,c)=>{for(const s of[-1,1]){const l=Math.hypot(d/2,h),p=new T.PlaneGeometry(l,w);p.rotateX(-PI/2).rotateZ(-s*Math.atan2(h,d/2)).translate(x+s*d/4,y+h/2,z);add('ngoi',p,c);const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([x-d/2,y,z+s*w/2*.99,x+d/2,y,z+s*w/2*.99,x,y+h,z+s*w/2*.99],3));add('tuong',g,'#e3cf9a')}box('cu',.3,.2,w,x,y+h,z,'#8a5040')}
const rao=(x,z0,z1,c,h=1.5)=>{box('cu',.22,.55,z1-z0,x,.27,(z0+z1)/2,c);box('tuong',.26,.1,z1-z0,x,h,(z0+z1)/2,c);const n=Math.round((z1-z0)/3);for(let i=0;i<=n;i++){const z=z0+(z1-z0)*i/n;box('cu',.4,h+.2,.4,x,(h+.2)/2,z,c);box('tuong',.5,.12,.5,x,h+.25,z,'#e8dcb8')}for(let z=z0+.3;z<z1;z+=.26)ins('tien',TM(V(x,.55,z),0,[1.1,(h-.6)/.72,1.1]).premultiply(cr()))}
// ===== TRƯỜNG THPT NGUYỄN ĐỨC THUẬN: cổng s = 1153, lùi 20 m =====
LF(A+153,()=>{const VG='#e9cb84';dai0(-20,-3.6,-5.5,5.5);for(const s of[-1,1]){box('tuong',2.2,3.7,1,-20,1.85,s*3.6,VG);box('tuong',2.2,3.7,1,-20,1.85,s*6.4,VG);box('tuong',2.4,.5,4.2,-20,3.9,s*5,VG);maiDoc4(-20,s*5,4.8,3.6,4.1,1,'#c8553c')}box('tuong',1.8,.7,6.4,-20,4.3,0,VG);maiDoc4(-20,0,7.4,3.4,5.1,1.1,'#c8553c');box('tuong',1.9,.5,6.6,-20,4.85,0,VG);bien(-19.05,4.35,0,6.2,.95,1,'TRƯỜNG THPT NGUYỄN ĐỨC THUẬN','#1b2a66','#ffe34d','CHÚC MỪNG NĂM MỚI');congSat(-20,0,3,1.7,'#8f979c','#c9b48a');for(const s of[-1,1])long(V(-18.6,3.5,s*3.6),1.3)
 raoTHPT(-20.5,7.6,44);raoTHPT(-20.5,-32,-7.6);bangDen(-18.98)
 bachTan(-24,-13,1);bachTan(-30,13,.9);bachTan(-23,40,.85)
 // bãi cỏ trước cổng
 for(const[z0,z1]of[[7,40],[-26,-7]]){box('co'in M?'co':'dat',12.5,.1,z1-z0,-13,.0,(z0+z1)/2,'#a8a86c');for(let i=0;i<620;i++)ins('ma',TM(V(rr(-19,-7),.04,rr(z0,z1)),R()*6,rr(.35,.6)).premultiply(cr()))}
 // nhà xe mái tôn xanh, dãy lớp học, sân
 san(-62,-21,-32,44,'#cfc8b6','via');for(let z=10;z<42;z+=4)for(const x of[-23,-26.5])limb('kim',V(x,0,z),V(x,2.6,z),.05,.05,'#a9b0b4',5);{const g=new T.PlaneGeometry(4.6,33).rotateX(-PI/2).rotateZ(.08).translate(-24.7,2.7,26);add('ton',g,'#5d8fc4')}for(let z=11;z<41;z+=1.15)R()<.75&&xeDung(-24.7+rr(-.3,.3),z,PI/2)
 day(-38,24,34,3,VG);day(-58,-4,42,3,'#ecd291');for(let i=0;i<5;i++)cayT('phuong',-32,-22+i*9,.75);limb('kim',V(-34,0,0),V(-34,10,0),.07,.05,'#c9cfd2');ins('co',TM(V(-33.1,9.2,0),0,1.7).premultiply(cr()));for(let i=0;i<8;i++)nheo(V(-34,8.6,0),V(-34+15*Math.cos(i*.785),3.6,15*Math.sin(i*.785)),.7,18)
 cayT('phuong',-12.5,10,1.05);cayT('phuong',-13,20,1);cayT('phuong',-12,31,.95);cayT('lon',-17,-11,.9);cayT('phuong',-13,-19,.95)
 ghe(-6.2,-9,0);quat(-18.2,2.3,1.3);quat(-18.2,-2.3,1.3);dao(-18,7.4,1.2);for(let i=0;i<3;i++)nguoi(-10+i*.8,3+i*.3,1+i,{ao:'#f4f4f2',quan:'#1f2b48',dai:i%2});for(let i=0;i<3;i++)nguoi(-14,-1.4+i*.9,1.6,{ao:'#f4f4f2',quan:'#1f2b48',dai:i===1})})
function dai0(x0,x1,z0,z1){box('nhua',x1-x0,.05,z1-z0,(x0+x1)/2,.0,(z0+z1)/2,'#e6e6e6')}
function cayT(k,x,z,s){ins('cay_'+k,TM(V(x,0,z),R()*7,s).premultiply(cr()))}
function xeDung(x,z,r){ins('xedung',Object.assign(TM(V(x,0,z),r).premultiply(cr()),{mau:new T.Color(pick(['#b3242a','#23262b','#2c4a86','#d8d8d4','#6a6a68']))}))}
// hàng cau vua dọc tường trường, giáp ruộng
for(let i=0;i<9;i++)ins('cau',TM(pt(A+184,22+i*7),R()*6,[1.7,1.25,1.7]));LF(A+184,()=>{for(let i=0;i<14;i++)box('cu',4.6,1.7,.2,-22-i*4.6,.85,0,'#c9b98e')})
// ===== ĐỀN ĐÔNG: tâm cổng đo trên ảnh vệ tinh, quay mặt về đông nam =====
const PDD=px(737,220),MDD=new T.Matrix4().makeRotationY(-.36).setPosition(PDD[0],0,PDD[1]+3)
const DDM=['#8ea6bb','#b3c5d4','#6f879b','#e8c14a']
K(MDD,24,()=>{dungHo(MDD);dungCong()
 ron2(.45,5.3,0,5.4,.85,'ĐỀN ĐÔNG','DI TÍCH LỊCH SỬ - VĂN HOÁ QUỐC GIA')
 // cờ hội ngũ sắc, cột đèn pháo hoa
 for(const[x,z]of[[3.4,-3.2],[3.4,3.2]]){limb('kim',V(x,0,z),V(x,11,z),.07,.05,'#c4cace');ins('cohoi',TM(V(x+.05,8.6,z+1),PI/2,2).premultiply(cr()))}
 for(const[x,z]of[[13.6,-8],[13.6,7.4]]){limb('kim',V(x,0,z),V(x,6.6,z),.07,.05,'#c4cace');const c=V(x,7,z);for(let i=0;i<46;i++){const u=R()*2-1,a=R()*6.28,q=Math.sqrt(1-u*u),d=V(q*Math.cos(a),u,q*Math.sin(a));limb('kim',c,c.clone().addScaledVector(d,1.5),.009,.006,'#cfd4d6',3);const co=pick(['#ff5a3a','#ffd34a','#58e070','#55b8ff','#ff7ad0']);for(let j=1;j<6;j++)led.push([c.clone().addScaledVector(d,j*.3).applyMatrix4(cr()),new T.Color(co),.026])}}
 // tiền đường, hậu cung
 dien(-15,-.5,17,8,{cot:7,tang2:0,mai:'#a4553f'});dien(-29,-.5,14,7,{cot:6,mai:'#a4553f'});{const s=1;box('tuong',11,3,5,-20,1.5,s*11.3-.5,'#d9cdb0');maiDoc4B(-20,s*11.3-.5,11.8,6,3,1.5)}
 for(const z of[-6.4,6.4])ins('cau',TM(V(-5.6,0,z),1,[1.2,1.35,1.2]).premultiply(cr()));cayT('lon',-7,-10.5,1.15);cayT('si',-37,9,1);cayT('phuong',-8.5,9.6,.9);cayT('lon',-34,-10,1)
 quat(-2.4,2.7,1.5);quat(-2.4,-2.7,1.5);dao(-4.4,4.6,1.5);dao(-4.4,-4.6,1.5);for(const z of[-3.4,-1.2,1.2,3.4])long(V(-9.4,4.4,z*1.5),1.35)
 for(let i=0;i<4;i++)nheo(V(0,5.9,-3+i*2),V(-10,5,-7+i*4.6),.7,14)
 // lư hương trước tiền đường
 limb('da',V(-7.4,0,0),V(-7.4,.5,0),.5,.34,'#8f9aa3',10);limb('da',V(-7.4,.5,0),V(-7.4,1.05,0),.34,.52,'#a3aeb6',12);add('dat',new T.CircleGeometry(.44,16).rotateX(-PI/2).translate(-7.4,1.06,0),'#b9a584')
 // các cụ lo việc đền
 nguoi(-6.4,4.4,1.4,{toc:'#d9d6d0',ao:'#1f2a52'});nguoi(-6.2,-4.6,1.7,{toc:'#cfccc6',ao:'#1f2a52'});nguoi(-7.4,6,.2,{ao:'#b5402f'})})
window.MDEN=MDD
function maiDoc4B(x,z,w,d,y,h){for(const s of[-1,1]){const p=new T.PlaneGeometry(w,Math.hypot(d/2,h));p.rotateX(-PI/2).rotateX(s*Math.atan2(h,d/2)).translate(x,y+h/2,z+s*d/4);add('ngoi',p,'#a4553f')}}
function ron2(x,y,z,w,h,t,p){bien(x,y,z,w,h,1,t,'#c4161c','#ffd94a',p)}
for(const q of[[10,-11,5],[-8,0,4.6],[-20,0,3]])DENDUONG.push(V(q[0],q[2]+.6,q[1]).applyMatrix4(MDD))
// tường xám dọc đường, nhà cũ và cây trong vườn đền
dungTuong(MDD)
// ===== PHỐ CHỢ GẠO: hai dãy cửa hàng dựng trong nha_cho.js theo ảnh thật =====
for(let s=440;s<LEN2-8;s+=rr(9,12))for(const d of[-26,-40]){L(A+s,()=>khoiNha(d+rr(-3,2),0))}
// ===== điện, đèn, cờ của tuyến 2 và 3 =====
const luoi=(s0,s1,b,d,n=10)=>{const X=[];for(let s=s0;s<s1;s+=b)X.push(s);X.forEach(s=>L(s,()=>{limb('cu',V(d,0,0),V(d,8.4,0),.17,.12,'#a9a59b',8);box('kim',.09,.1,1.3,d,7.9,0,'#77736a');box('kim',1.5,.1,.09,d,7.5,0,'#77736a')}));for(let i=0;i<X.length-1;i++)for(let k=0;k<n;k++){const y=k<4?7.95:rr(5.6,7.3),o=k<4?-.55+k*.37:0,P=[];for(let j=0;j<=10;j++){const t=j/10,p=pt(X[i]+(X[i+1]-X[i])*t,d+o);p.y=y-4*t*(1-t)*(k<4?.35:.5+k*.03);P.push(p)}DAYDIEN.push([Math.floor(X[i]/60),P])}}
luoi(A+10,A+430,40,-5.6,6);luoi(A+436,A+LEN2,33,-5.3);luoi(B3+16,B3+LEN3,34,-5.0,8)
const denDg=(s,d)=>L(s,()=>{const S=Math.sign(d);limb('kim',V(d,0,0),V(d,6,0),.07,.05,'#8b9ba5',7);tube('kim',[V(d,6,0),V(d,6.6,0),V(d-S*.4,6.95,0),V(d-S*1.3,6.9,0)],.035,'#8b9ba5',10,5);box('kim',.5,.09,.2,d-S*1.4,6.87,0,'#c9ced1');box('den',.4,.03,.16,d-S*1.4,6.81,0,hot('#fff2d8',2));DENDUONG.push(V(d-S*1.4,6.6,0).applyMatrix4(cr()))})
for(let s=24;s<428;s+=32)denDg(A+s,-4.7);for(let s=446;s<LEN2;s+=28)Math.abs(s-634)>7&&denDg(A+s,-5.2);for(let s=22;s<LEN3;s+=26)denDg(B3+s,5.9)
for(let s=40;s<430;s+=16)(s<322||s===360||s>424)&&L(A+s,()=>{const d=-4.5;limb('kim',V(d,0,3),V(d,3.6,3),.03,.025,'#a9afb3',5);const g=new T.PlaneGeometry(.62,1.7).rotateY(0).translate(d+.36,2.7,3);add('tron',g,'#d5161c')})
for(let s=436;s<LEN2-6;s+=6.2){const k=Math.round(s/6.2);L(A+s,()=>{const a=V(-5.6,6,rr(-.8,.8)),b=V(5.6,6,rr(-.8,.8));k%3?coDo(a,b,.65,16,.42):nheo(a,b,.7,24);})}
// gần chợ cờ giăng dày hơn, hai tầng cao thấp như trong ảnh; quãng Đền Đông tới giữa phố xen cờ đuôi nheo
for(let s=497;s<560;s+=9.3)L(A+s,()=>nheo(V(-5.6,5.5,rr(-1,1)),V(5.6,5.7,rr(-1.5,1.5)),.6,26))
for(let s=551;s<628;s+=(DT?4.1:2.7))L(A+s,()=>coDo(V(-5.7,rr(5.2,6.3),rr(-.6,.6)),V(5.7,rr(5.2,6.3),rr(-.6,.6)),.5,15,.36))
for(let s=662;s<LEN2-8;s+=8)L(A+s,()=>nheo(V(-5.6,5.7,rr(-1,1)),V(5.6,5.6,rr(-1,1)),.6,24))
for(let s=16;s<150;s+=11)L(B3+s,()=>nheo(V(-5.2,5.8,0),V(5.9,5.8,rr(-1,1)),.6,22))
// ===== TRƯỜNG TIỂU HỌC LÊ LỢI: bên phải tuyến 3 =====
raoLeLoi(B3+49,B3+75.4);raoLeLoi(B3+86.6,B3+128);vuonRau(B3+23,B3+47)
LF(B3+81,()=>{congLeLoi()
 san(-66,-6.9,-32,44,'#cdc4ae','via');day(-56,-4,50,2,VANG,{cua:'#2f6fb0',cot:'#e8c878'});for(const[z,x,w]of[[-22,-31,32],[34,-32,31]])K(cr().clone().multiply(TM(V(x,0,z),z<0?-PI/2:PI/2)),34,()=>day(0,0,w,2,VANG,{cua:'#2f6fb0',cot:'#b5604a'}))
 for(const[x,z]of[[-12,-12],[-12.5,9],[-13,17],[-21,-14],[-24,12],[-33,-9],[-34,14],[-44,-12],[-44,4],[-45,20],[-11,26]])cayT(pick(['xoai','lon','lon','phuong']),x,z,rr(.8,1));limb('kim',V(-18,0,0),V(-18,9,0),.07,.05,'#c9cfd2');ins('co',TM(V(-17.2,8.3,0),0,1.5).premultiply(cr()));for(let i=0;i<8;i++)nheo(V(-18,7.8,0),V(-18+11*Math.cos(i*.785),3.4,11*Math.sin(i*.785)),.6,14)
 for(let i=0;i<6;i++)nguoi(-10-R()*8,rr(-5,5),R()*6,{k:.66,ao:'#f4f4f2',quan:'#23406e',dai:R()<.5})})
for(let s=52;s<128;s+=8.6){if(Math.abs(s-81)<6)continue;cay('phuong',B3+s,5.1,rr(.55,.7));oCay(B3+s,5.1);L(B3+s,()=>limb('tron',V(5.1,.02,0),V(5.14,1.05,.02),.29,.225,'#f2f0ea',9))}
xongTruong()
{const gm=['#e8d23a','#e7a0b0','#3aa0c8','#7ac25a','#e88a3a'];for(let i=0;i<5;i++)L(B3+100+i*2,()=>{for(const[w,h,x,y]of[[1.5,.1,5.95,.46],[1.5,.44,6.15,.78]])box('da',w===1.5&&h<.2?.42:.09,h,1.5,x,y,0,gm[i]);for(const z of[-.55,.55])box('da',.36,.44,.12,5.95,.22,z,'#c9c2b4')})}
// dãy nhà đối diện trường (bên trái tuyến 3) và phần còn lại
for(let s=24;s<LEN3;s+=11)L(B3+s,()=>khoiNha(-28,0))
K(new T.Matrix4().setPosition(pt(A+507,6).x,0,pt(A+507,6).z),25,()=>add('nhua',new T.CircleGeometry(13,26).rotateX(-PI/2).translate(0,.008,0),'#ededed'))
for(let i=0;i<6;i++)L(B3+LEN3+0,()=>khoiNha(-20+i*8.5,-22));for(let i=0;i<8;i++)L(A+LEN2,()=>khoiNha(-28+i*8.5,-26))
for(const d of[-1,1])for(let i=0;i<6;i++)cay('lon',A+1+i*3,d*(9+i*5),1.1)
