// Hình khối cho đoạn Mùng 1: ba ngôi nhà đi chúc Tết, sân có xác pháo giấy, bàn ô ăn quan, đồ chơi ném vòng
import*as D from'./main.js'
import{Khoi,dungKhoi,mMin,mBong}from'./c3_chung.js'
import{xay,khoi}from'./c4_nha.js'
import*as DV from'./do_vat.js'
const{dat,mem}=DV
const{T,PI,V,box,limb,ball,add,rr,pick,tex}=D
const GO='#5f3019',GO2='#7d4526',GO3='#40200f',VANG='#d9a63a'
// ===== ấm chén, khay mứt =====
export const amChen=(q,x,y,z,c='#f1ece0',v='#3d62a0')=>dat(q,k=>DV.boAmChen(k,c,v,GO3),x,y,z)
const chenCon=(q,x,y,z,c='#f3efe3',v='#3d62a0')=>dat(q,k=>DV.chenTra(k,c,v),x,y,z)
export const chenTay=()=>dungKhoi(q=>chenCon(q,0,-.02,0),mBong)
// vẫn rút 264 số như bản cũ để các chỗ rải ngẫu nhiên sau đó không xê dịch
export const khayMut=(q,x,y,z,r=.17)=>{for(let i=0;i<264;i++)D.R();dat(q,k=>{DV.khaySau(k,r,'#b3241d',VANG);DV.rotMut(k,r)},x,y,z)}
export const mutTay=c=>dungKhoi(q=>q.o(0,0,0,.02,c,[1.3,.7,.9],9).o(.012,.006,.004,.012,'#fff6df',[1,.5,1],6),mBong)
const cuc=(q,x,y,z,k,m1,m2)=>dat(q,b=>DV.chauCuc(b,m1,m2,x>0?1:2),x,y,z,x,k*.94)
const binh=(q,x,y,z,k,c,v)=>dat(q,b=>DV.lucBinh(b,k,c,v),x,y,z)
// tranh vẽ tay lên canvas rồi treo
const treo=(g,w,h,x,y,z,ry,W,H,f,khung=GO3)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:tex(W,H,f),roughness:.85})),o=new T.Group();m.position.z=.018;o.add(dungKhoi(q=>q.hop(w+.06,h+.06,.03,0,0,0,khung)),m);o.position.set(x,y,z);o.rotation.y=ry;g.add(o);return o}
const canhHoa=(c,x,y,r,m,n='#ffe08a')=>{c.fillStyle=m;for(let i=0;i<5;i++){c.beginPath();c.arc(x+r*.7*Math.cos(i*1.257-1.57),y+r*.7*Math.sin(i*1.257-1.57),r*.55,0,7);c.fill()}c.fillStyle=n;c.beginPath();c.arc(x,y,r*.28,0,7);c.fill()}
const veDao=(nen,mau)=>(c,w,h)=>{c.fillStyle=nen;c.fillRect(0,0,w,h);c.strokeStyle='#4a3126';c.lineCap='round';const n=(x,y,a,l,d)=>{const X=x+l*Math.cos(a),Y=y+l*Math.sin(a);c.lineWidth=d*2.2;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke();if(d>1)for(const s of[-.5,.35])n(X,Y,a+s,l*.74,d-1);else canhHoa(c,X,Y,7,mau)};n(w*.15,h*.95,-1.1,h*.27,4);for(let i=0;i<7;i++)canhHoa(c,w*(.3+.09*i),h*(.75-.07*(i%4)),6,mau)}
// ===== khung cảnh ngoài cửa sổ, dùng chung ba nhà =====
export const ngoai=()=>{const g=new T.Group();g.add(xay(()=>{box('gach',70,.1,70,0,-.07,0,'#b9a48a');box('cu',26,1.7,.2,0,.85,-7.5,'#c8bb98');box('cu',.2,1.7,24,-9,.85,0,'#c8bb98');box('cu',.2,1.7,24,9,.85,0,'#c8bb98');for(const[x,z,w,h,c]of[[-16,-4,7,3.4,'#e3d3a8'],[16,-2,7,6,'#d6dcd2'],[-4,-15,9,3.6,'#ecd7a8'],[8,-16,8,6.4,'#e6ddc8']]){box('tuong',w,h,7,x,h/2,z,c);box('ngoi',w+.6,.3,7.6,x,h+.15,z,'#a8543e')}}));const cay=(k,l)=>{const[[la,go],m]=D.CAY[k];for(const[q,mm]of[[la,m],[go,D.MV]]){const n=new T.InstancedMesh(q,mm,l.length);l.forEach(([x,z,s],i)=>n.setMatrixAt(i,new T.Matrix4().compose(V(x,0,z),new T.Quaternion().setFromAxisAngle(V(0,1,0),i*2.1+x),V(s,s,s))));n.castShadow=true;n.computeBoundingSphere();g.add(n)}};cay('bui',[[-5.2,-4.8,1],[-6.4,-1,1.1],[5.4,-4.6,1],[6.3,.4,1],[-1.5,-6.4,1],[2.4,-6.3,.9]]);cay('xoai',[[-11.5,-6,1],[11.6,-7,1],[1.5,-11,1.1],[-11,5,1]]);return g}
// khung phòng: nền, bốn tường chừa cửa lớn phía trước (z dương) và cửa sổ hai bên; gốc ở giữa nền
const phong=({w=6.4,z0=-3.4,z1=2.4,h=3.1,nen,nenM='gach',tuong,chan,tran='#efe6d2',so=1,cuaSau=0})=>{const d=z1-z0,zc=(z0+z1)/2,W=w/2;box(nenM,w+.3,.12,d+.3,0,-.06,zc,nen);box('tuong',w,h,.18,0,h/2,z0-.09,tuong)
 // tường bên có cửa sổ
 for(const s of[-1,1]){const x=s*(W+.09),a=-1.9,b=-.5;if(s*so<0||so===2){box('tuong',.18,h,a-z0,x,h/2,(z0+a)/2,tuong);box('tuong',.18,h,z1-b,x,h/2,(z1+b)/2,tuong);box('tuong',.18,1.0,b-a,x,.5,(a+b)/2,tuong);box('tuong',.18,h-2.35,b-a,x,(h+2.35)/2,(a+b)/2,tuong);for(const z of[a,b])box('tron',.24,1.42,.07,x,1.68,z,GO2);for(const y of[1.0,2.36])box('tron',.26,.07,b-a+.07,x,y,(a+b)/2,GO2);for(let i=1;i<7;i++)limb('tron',V(x,1.02,a+(b-a)*i/7),V(x,2.34,a+(b-a)*i/7),.012,.012,GO2,6)}else box('tuong',.18,h,d,x,h/2,zc,tuong);if(chan){box('tuong',.02,.9,d-(0),s*(W-.012),.45,zc,chan);box('cu',.035,.05,d,s*(W-.02),.92,zc,new T.Color(chan).multiplyScalar(.7))}}
 if(chan){box('tuong',w,.9,.02,0,.45,z0+.012,chan);box('cu',w,.05,.035,0,.92,z0+.02,new T.Color(chan).multiplyScalar(.7))}
 for(const s of[-1,1])box('tuong',W-1.5,h,.18,s*(W+1.5)/2,h/2,z1+.09,tuong);box('tuong',3,h-2.6,.18,0,(h+2.6)/2,z1+.09,tuong);box('tuong',w+.36,.14,d+.36,0,h+.07,zc,tran);box('cu',5,.12,1.6,0,-.08,z1+.9,'#b3a996')}
// ===== 1. nhà bác Cả: nhà gỗ, sập gụ, tủ chè =====
export const nhaBac=DD=>{const g=new T.Group(),z0=-3.4;g.add(xay(()=>{phong({nen:'#a9694c',tuong:'#efdfb4',tran:'#7d4a2a',h:3.25});
 // vách gỗ phía sau, cột, xà
 for(let i=0;i<8;i++){const x=-2.8+i*.8;box('tron',.74,2.3,.05,x,1.28,z0+.04,i%2?GO2:'#854c2b');box('tron',.56,.62,.03,x,.6,z0+.08,GO);box('tron',.56,1.1,.03,x,1.62,z0+.08,GO)}box('tron',6.4,.14,.14,0,2.48,z0+.07,GO3);box('tron',6.4,.12,.12,0,.07,z0+.06,GO3)
 for(const x of[-2.0,2.0]){for(const z of[-3.1,.9]){limb('tron',V(x,0,z),V(x,3.2,z),.115,.1,GO,14);limb('da',V(x,0,z),V(x,.1,z),.18,.16,'#b9b2a4',14)}box('tron',.13,.2,5.6,x,2.98,-.5,GO2)}for(let i=0;i<8;i++)box('tron',6.4,.08,.09,0,3.19,-3.1+i*.72,GO2)
 for(const s of[-1,1])for(const[w,a]of[[.56,s>0?-1.2:-PI+1.2]]){const m=new T.Matrix4().makeRotationY(a).setPosition(s*1.48,0,2.36);for(const[b,h,d,x,y,c]of[[w,2.4,.045,w/2,1.25,GO2],[w-.1,.8,.06,w/2,.55,GO],[w-.1,.95,.06,w/2,1.72,GO3]])add('tron',new T.BoxGeometry(b,h,d).translate(x,y,0).applyMatrix4(m),c)}
}));
 g.add(dungKhoi(q=>{
 // sập gụ chân quỳ, chiếu, gối xếp
 mem(q);const X=-1.05,Z=-2.1;dat(q,k=>DV.sapGu(k,2.1,1.45),X,0,Z);dat(q,k=>DV.goiXep(k,.38),X+.78,.497,Z-.1)
 // khay chè trên sập
 q.hop(.5,.05,.36,X-.55,.53,Z+.4,GO3);amChen(q,X-.55,.555,Z+.4,'#e9dfc8','#a8402c')
 // tủ chè khảm trai
 dat(q,k=>DV.tuChe(k,1.68),1,0,-3.1)
 binh(q,.35,1.045,-3.1,1.25,'#eef1f2','#2f58a0');binh(q,1.65,1.045,-3.1,1.25,'#eef1f2','#2f58a0');for(const x of[.35,1.65])dat(q,k=>DV.boHoa(k,.36,['#f2c21f','#e0483a'],10,x>1?3:6),x,1.565,-3.1)
 // đỉnh đồng
 dat(q,k=>DV.dinhDong(k),1,1.045,-3.08)
 // tràng kỷ và bàn
 const B=1.35,C=-1.25;dat(q,k=>DV.banNuoc(k,.95,.55,.5425,'#6a351c',GO3),B,0,C);khayMut(q,B+.2,.543,C-.02,.15);amChen(q,B-.2,.543,C+.03)
 const gh=(x,z,ry)=>dat(q,k=>DV.gheTua(k,GO2,GO3,VANG),x,0,z,ry);gh(2.35,-1.25,-PI/2);gh(1.35,-2.15,0)
 cuc(q,-2.6,0,.6,1.15,'#ffc21f','#f5a81a');cuc(q,2.65,0,.75,1.1,'#e0483a','#f0703a')},mBong))
 // bức chạm đào thọ, đôi liễn chỉ có hoa văn
 g.add(dungKhoi(q=>{q.hop(1.9,.52,.05,-1.05,2.55,-3.24,'#8e1f1a',[.16,0,0]);for(const[w,h,x,y]of[[1.96,.05,0,.27],[1.96,.05,0,-.27],[.05,.56,-.96,0],[.05,.56,.96,0]])q.hop(w,h,.07,-1.05+x,2.55+y,-3.22+y*.16,VANG,[.16,0,0]);for(const x of[-.5,0,.5]){for(const s of[-1,1])q.o(-1.05+x+s*.035,2.55,-3.2,.075,x?'#f0c860':'#f4d27a',[.85,1,.35],12,[0,0,s*.25]);for(const s of[-1,1])q.o(-1.05+x+s*.12,2.5,-3.2,.05,'#d9a63a',[1.6,.5,.3],8,[0,0,s*.5])}for(const s of[-1,1]){dat(q,k=>DV.cauDoi(k,.26,1.45,'#a3221b',VANG),-1.05+s*1.2,1.62,-3.3)}},mBong))
 if(DD){DD.position.set(2.35,0,-2.75);DD.scale.setScalar(1.15);g.add(DD)}return g}
// ===== 2. nhà hàng xóm: nhà ống mới, sô pha, tivi, bóng bay =====
export const nhaXom=Q=>{const g=new T.Group(),z0=-3.4;g.add(xay(()=>{phong({nen:'#e9dfcb',tuong:'#cfe3dc',tran:'#f6f2ea',chan:'#f3efe4',so:-1})}));
 g.add(dungKhoi(q=>{mem(q);const sf='#a5452f',s2='#c25a3e';// sô pha dài và ghế đơn
 const S=(x,z,w,ry)=>{const m=new T.Matrix4().makeRotationY(ry).setPosition(x,0,z),k=new Khoi();k.hop(w,.24,.78,0,.2,0,sf);k.hop(w,.62,.2,0,.55,-.36,sf,[-.12,0,0]);const n=Math.round(w/.72);for(let i=0;i<n;i++){k.o((i-(n-1)/2)*w*.94/n,.38,.03,.36*w/n*1.35,s2,[1,.24,.98*n/w*.72],16);k.o((i-(n-1)/2)*w*.94/n,.66,-.25,.36*w/n*1.3,s2,[1,.62*n/w*.8,.24],14)}for(const s of[-1,1]){k.hop(.17,.36,.8,s*(w/2+.06),.4,0,sf);k.ong([s*(w/2+.06),.58,-.38],[s*(w/2+.06),.58,.4],.1,.1,s2,12)}for(const s of[-1,1])for(const t of[-1,1])k.ong([s*(w/2-.08),0,t*.3],[s*(w/2-.08),.1,t*.3],.025,.03,'#2b2320',7);q.g.push(k.gop().applyMatrix4(m))};S(-.5,-2.75,2.15,0);S(1.75,-1.75,.86,-PI/2+.25)
 for(const[x,c,r]of[[-1.35,'#f0c23a',.3],[.32,'#2f8f86',-.3]]){q.o(x,.62,-2.55,.19,c,[1,1,.36],12,[-.25,0,r]);q.vong(.05,.008,x,.62,-2.47,'#fff3d0',[-.25,0,0],12)}
 // thảm, bàn kính
 q.tien([[0,.006],[1.15,.006],[1.2,0]],.0,0,-1.45,'#d9b98e',36,[1.15,1,.75]);q.tien([[.85,.0075],[1.02,.0075]],0,0,-1.45,'#b0503a',36,[1.15,1,.75]);for(const s of[-1,1])for(const t of[-1,1])q.ong([s*.44,0,-1.45+t*.22],[s*.4,.4,-1.45+t*.2],.018,.018,'#c9ccd0',8);q.hop(.9,.02,.44,0,.16,-1.45,'#7a5a3c')
 khayMut(q,.12,.435,-1.47,.17);amChen(q,-.27,.435,-1.42,'#f8f5ee','#d0402f');for(let i=0;i<5;i++)q.ong([.4+.012*i,.436+.02*(i%2),-1.36+i*.03],[.46+.012*i,.44+.02*(i%2),-1.36+i*.03],.013,.013,['#e0483a','#f0b429','#3a9a6a'][i%3],7)
 // kệ, tivi, loa
 q.hop(.42,.5,1.9,-2.95,.27,-1.6,'#8a6a4c');q.hop(.46,.035,1.96,-2.95,.535,-1.6,'#5e432d');for(let i=0;i<3;i++)q.hop(.02,.38,.56,-2.735,.27,-2.2+i*.6,'#a5835f');dat(q,k=>DV.khungTivi(k,1.25,.72,.46),-2.97,.555,-1.6,PI/2);q.hop(.012,.65,1.18,-2.973,1.018,-1.6,'#33507a');for(let i=0;i<7;i++)q.o(-2.965,.88+.05*(i%4),-2.05+i*.15,.05+.02*(i%2),['#e8b23a','#d04a3a','#f4e8d0'][i%3],[.1,1,1],10);
 // giá dép, cây nước, khung cầu thang
 for(let i=0;i<6;i++)q.hop(1.0,.17,.3,2.85,.085+i*.17,-3.2+(i*.27),'#d8cbb4');for(let i=0;i<6;i++)q.ong([2.38,.17+i*.17,-3.2+i*.27],[2.38,1.0+i*.17,-3.2+i*.27],.013,.013,'#d9dde0',6);q.ong([2.38,1.0,-3.2],[2.38,1.9,-1.8],.026,.026,GO2,8)
 // đồng hồ, dây cờ nhỏ
 q.vong(.17,.018,.95,2.3,z0+.03,'#c23a30',[0,0,0],24);q.ong([.95,2.3,z0+.01],[.95,2.3,z0+.03],.16,.16,'#fbf8ef',24);q.hop(.01,.11,.008,.95,2.35,z0+.04,'#222',[0,0,.2]);q.hop(.01,.08,.008,.98,2.3,z0+.04,'#222',[0,0,1.5]);const y=x=>2.9-.25*Math.cos(x*.9)*0-.22*(1-(x/3)**2);q.day(Array.from({length:13},(_,i)=>[-3+i*.5,y(-3+i*.5),z0+.12]),.006,'#a33',30,4);for(let i=0;i<13;i++){const x=-2.9+i*.48;q.hop(.16,.2,.004,x,y(x)-.11,z0+.12,['#d3201c','#e8b33a'][i%2],[0,0,.03*(i%3-1)]);q.o(x,y(x)-.11,z0+.125,.035,i%2?'#d3201c':'#ffe39a',[1,1,.1],8)}
 // rèm cửa sổ
 for(let i=0;i<9;i++)for(const z of[-2.12,-.32])q.o(3.1,1.7,z+(i-4)*.035,.03,i%2?'#e9a34a':'#f0b968',[1.1,26,1],7)},mBong))
 // bóng bay
 g.add(dungKhoi(q=>{const L=[[0,0,0,'#e0352c'],[.2,.12,.05,'#f3c33a'],[-.19,.1,.06,'#3f9ad0'],[.07,.27,-.03,'#ef7aa4'],[-.1,.3,.08,'#5cb06a'],[.02,.1,.17,'#f28a2e']];for(const[x,y,z,c]of L){q.o(2.15+x,2.15+y,-2.95+z,.13,c,[.92,1.12,.92],14);q.day([[2.15+x,2.02+y,-2.95+z],[2.15+x*.3,1.6,-2.95],[2.15,1.15,-2.95]],.0025,'#eee',6,3)}},mBong))
 treo(g,.95,.62,-.55,1.85,z0+.02,0,192,128,(c,w,h)=>{const G=c.createLinearGradient(0,0,0,h);G.addColorStop(0,'#bfe0ee');G.addColorStop(1,'#f3e6b8');c.fillStyle=G;c.fillRect(0,0,w,h);c.fillStyle='#7fae6a';c.beginPath();c.moveTo(0,80);c.quadraticCurveTo(50,40,100,78);c.quadraticCurveTo(150,50,192,82);c.lineTo(192,128);c.lineTo(0,128);c.fill();c.fillStyle='#e8c23f';c.fillRect(0,96,w,32);c.fillStyle='#8a5a34';c.fillRect(120,74,26,18);c.fillStyle='#b84a34';c.beginPath();c.moveTo(114,76);c.lineTo(133,62);c.lineTo(152,76);c.fill()},'#e9e2d0')
 {const m=new T.Mesh(new T.BoxGeometry(1.0,.014,.56),new T.MeshStandardMaterial({color:0xcfe6df,transparent:true,opacity:.42,roughness:.08,metalness:.1}));m.position.set(0,.4275,-1.45);g.add(m)} // mặt kính bàn nước
 if(Q){Q.position.set(-2.55,0,-2.95);Q.scale.setScalar(1.15);g.add(Q);g.add(dungKhoi(q=>{for(let i=0;i<9;i++){const a=i*.7+.2,h=.62+.075*i,r=.37*Math.pow(Math.max(.05,1-(h/1.15-.36)/.88),.75)+.05;q.hop(.05,.085,.004,-2.55+1.15*r*Math.cos(a),h,-2.95+1.15*r*Math.sin(a),'#d3201c',[0,-a+PI/2,.1]);q.hop(.02,.02,.006,-2.55+1.15*r*Math.cos(a),h,-2.95+1.15*r*Math.sin(a),VANG,[0,-a+PI/2,.1])}},mBong))}return g}
// ===== 3. nhà thầy giáo cũ: giá sách, bảng nhỏ, thuỷ tiên, lồng chim =====
export const nhaThay=()=>{const g=new T.Group(),z0=-3.4;g.add(xay(()=>{phong({nen:'#b8876a',tuong:'#f0e3bd',tran:'#f2ead6',chan:'#9fb7a0',so:2})}));
 g.add(dungKhoi(q=>{mem(q);let s=5;const r=()=>(s=s*16807%2147483647)/2147483647,MS=['#8c2f2a','#2f4f7a','#4a6b45','#c9a15a','#5a3a5c','#d8d0bc','#37474f','#a8572f'];
 // hai giá sách
 for(const X of[-2.35,1.0]){q.hop(1.35,.05,.34,X,2.3,-3.2,GO);for(const e of[-1,1])q.hop(.045,2.3,.32,X+e*.65,1.15,-3.2,GO);q.hop(1.3,2.25,.02,X,1.15,-3.35,GO3);for(let j=0;j<5;j++){const y=.1+j*.44;q.hop(1.28,.035,.3,X,y,-3.2,GO2);let x=X-.6;while(x<X+.52){const w=.025+r()*.035,h=.24+r()*.12;if(r()>.08){q.hop(w,h,.2+r()*.05,x+w/2,y+.02+h/2,-3.19,MS[r()*8|0],[0,0,r()>.93?.12:0]);if(r()>.5)q.hop(w*1.02,.012,.02,x+w/2,y+.02+h*.75,-3.075,VANG)}x+=w+.004}}}
 // bàn nước, ghế
 dat(q,k=>DV.banNuoc(k,1.15,.62,.5825,'#80492a',GO),-.55,0,-1.55);amChen(q,-.72,.583,-1.5,'#6b3a26','#c99a5a');khayMut(q,-.28,.583,-1.62,.14);const gh=(x,z,ry)=>dat(q,k=>DV.gheTua(k,GO2,GO,VANG,0),x,0,z,ry);gh(-1.15,-2.35,.25);gh(-.0,-2.4,-.15)
 // bàn viết: nghiên, bút, ống bút, chồng vở, đèn
 q.hop(1.5,.05,.7,2.15,.75,-1.15,GO2);for(const a of[-1,1])q.hop(.4,.7,.6,2.15+a*.5,.37,-1.15,GO);q.tien([[0,0],[.05,0],[.05,.13],[.045,.13],[.042,.01]],2.65,.775,-1.3,'#caa45c',16);for(let i=0;i<5;i++){q.ong([2.65+.01*i-.02,.8,-1.3],[2.65+.04*(i-2),1.04,-1.3+.02*(i%2)],.006,.006,['#8a5a2c','#b03028','#2f4f7a'][i%3],6);q.o(2.65+.042*(i-2),1.06,-1.3+.02*(i%2),.01,'#2a1c14',[1,2,1],6)}for(let i=0;i<6;i++)q.hop(.2,.018,.27,2.65+.01*Math.sin(i),.785+i*.018,-.95,['#dfe7ee','#f0dfae','#cfe2c4'][i%3],[0,.1*Math.sin(i*2),0]);q.tien([[0,0],[.08,0],[.08,.02],[.012,.03],[.012,.3]],1.65,.775,-1.35,'#3a5f4a',16);q.tien([[.03,.42],[.13,.28]],1.65,.775,-1.35,'#3a7a5a',18);q.hop(.13,.025,.09,2.0,.785,-1.0,'#22201f');q.hop(.1,.004,.06,2.0,.8,-1.0,'#101010')
 // hộp thơ cuộn giấy đỏ
 // thuỷ tiên trong bát
 q.tien([[0,0],[.08,0],[.15,.07],[.16,.085],[.145,.08],[.07,.015]],-.5,.583,-1.33,'#e9eef0',22);for(let i=0;i<5;i++)q.o(-.5+.06*Math.cos(i*1.26),.655,-1.33+.045*Math.sin(i*1.26),.034,'#e9dcb6',[1,1.2,1],9);for(let i=0;i<14;i++){const a=i*2.4,h=.14+.09*(i%3)/2,b=.05+.04*(i%2);q.ong([-.5+.03*Math.cos(a),.67,-1.33+.03*Math.sin(a)],[-.5+b*Math.cos(a),.67+h,-1.33+b*Math.sin(a)],.006,.003,'#5a9444',4);if(i%2)for(let j=0;j<6;j++)q.o(-.5+b*Math.cos(a)+.013*Math.cos(j*1.05),.675+h,-1.33+b*Math.sin(a)+.013*Math.sin(j*1.05),.009,j?'#ffffff':'#f5c33a',[1,.6,1],5)}
 cuc(q,-2.75,0,.7,1.1,'#f6e0ea','#ef9ac0');cuc(q,2.7,0,.6,1.1,'#ffc21f','#f5a81a')
 // lồng chim ngoài cửa sổ trái
 const lx=-2.75,ly=2.2,lz=-1.2;for(let i=0;i<14;i++){const a=i*PI/7;q.day([[lx+.14*Math.cos(a),ly-.15,lz+.14*Math.sin(a)],[lx+.145*Math.cos(a),ly+.05,lz+.145*Math.sin(a)],[lx+.08*Math.cos(a),ly+.16,lz+.08*Math.sin(a)],[lx,ly+.2,lz]],.003,'#c79a52',7,3)}for(const y of[-.15,0,.06])q.vong(.143,.005,lx,ly+y,lz,'#a87a3a',[PI/2,0,0],20);q.ong([lx,ly+.2,lz],[lx,3.1,lz],.004,.004,'#555',4);q.o(lx,ly-.03,lz,.035,'#6b5a34',[.9,.9,1.5],9);q.o(lx,ly+.02,lz+.045,.022,'#5a4a2c');q.ong([lx,ly+.018,lz+.06],[lx,ly+.012,lz+.083],.006,.001,'#d9a43a',5)},mBong))
 // bảng đen vẽ hình tròn, tam giác; ảnh lớp cũ vẽ bóng người
 treo(g,.95,.62,-.68,1.75,z0+.03,0,256,168,(c,w,h)=>{c.fillStyle='#24453a';c.fillRect(0,0,w,h);c.strokeStyle='#eef2e8';c.lineWidth=2.4;c.beginPath();c.arc(84,86,52,0,7);c.stroke();const P=[-1.57,.52,2.62].map(a=>[84+52*Math.cos(a),86+52*Math.sin(a)]);c.beginPath();P.forEach(p=>c.lineTo(...p));c.closePath();c.stroke();c.strokeStyle='#f3cf7a';c.setLineDash([5,4]);c.beginPath();c.moveTo(...P[0]);c.lineTo(84,112);c.stroke();c.setLineDash([]);c.strokeStyle='#ffc3cf';for(let i=0;i<4;i++){canhHoa(c,176+(i%2)*38,54+(i>>1)*50,13,'#f7b4c4')}},'#9a6a3c')
 for(const[x,y,n]of[[2.05,2.05,9],[2.75,1.95,11]])treo(g,.5,.36,x,y,z0+.02,0,160,116,(c,w,h)=>{c.fillStyle='#d9c79c';c.fillRect(0,0,w,h);c.fillStyle='#a89468';c.fillRect(0,0,w,40);c.fillStyle='#8c7a54';c.fillRect(24,10,112,36);for(let j=0;j<2;j++)for(let i=0;i<n;i++){const X=14+i*(w-28)/(n-1),Y=56+j*22;c.fillStyle=(i+j)%3?'#f4eedc':'#6a7a8a';c.fillRect(X-6,Y+7,12,24);c.fillStyle='#c99a74';c.beginPath();c.arc(X,Y,5.4,0,7);c.fill();c.fillStyle='#2a2018';c.beginPath();c.arc(X,Y-2,5.4,3.1,6.3);c.fill()}},'#6a4a2c')
 return g}
// cuộn giấy đỏ buộc chỉ vàng, tờ thơ mở ra
export const cuonTho=()=>dungKhoi(q=>{q.ong([-.075,0,0],[.075,0,0],.014,.014,'#cf2a22',12);for(const s of[-1,1])q.ong([s*.0755,0,0],[s*.076,0,0],.01,.01,'#f4e2b8',10);q.vong(.0155,.003,0,0,0,VANG,[0,PI/2,0],12);for(const s of[-1,1])q.vong(.012,.0022,s*.003,.022,.004,VANG,[0,0,s*.5],10)},mBong)
export const khayTho=()=>dungKhoi(q=>{q.hop(.62,.02,.3,0,.01,0,GO3);for(const s of[-1,1]){q.hop(.62,.045,.014,0,.025,s*.15,GO2);q.hop(.014,.045,.3,s*.31,.025,0,GO2)}},mBong)
export const toTho=()=>{const c=document.createElement('canvas');c.width=768;c.height=420;const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const m=new T.Mesh(new T.PlaneGeometry(.5,.273),new T.MeshBasicMaterial({map:t,toneMapped:false,side:2}));m.ghi=L=>{const x=c.getContext('2d');x.fillStyle='#c9251d';x.fillRect(0,0,768,420);x.strokeStyle='#f0c050';x.lineWidth=6;x.strokeRect(16,16,736,388);x.lineWidth=2;x.strokeRect(28,28,712,364);for(const[a,b]of[[76,74],[692,346]]){canhHoa(x,a,b,25,'#ffc6d2');canhHoa(x,a+(a<99?40:-40),b+(b<99?-5:10),14,'#ffb0c2')}x.fillStyle='#ffe9b0';x.textAlign='center';x.textBaseline='middle';const f=z=>{x.font='italic 600 '+z+'px "Noto Serif",Georgia,serif'};f(40);const z=Math.min(40,40*650/Math.max(...L.map(s=>x.measureText(s).width)));f(z);L.forEach((s,i)=>x.fillText(s,384,210+(i-(L.length-1)/2)*74));t.needsUpdate=true};return m}
// ===== sân: xác pháo giấy, dây cờ, mưa phùn =====
export const xacPhao=(n,x0,x1,z0,z1)=>{const m=new T.InstancedMesh(new T.PlaneGeometry(.035,.02).rotateX(-PI/2),new T.MeshStandardMaterial({side:2,roughness:.7}),n),M=new T.Matrix4(),C=['#e0201a','#c81a18','#ff5a3a','#f0b83a','#ff8fb0','#e0201a'].map(c=>new T.Color(c));for(let i=0;i<n;i++){const u=i%3?1:.35,cx=[-1.4,2.2,.4][i%3],a=rr(0,6.3),r=Math.pow(Math.random(),.6);const x=u<1?rr(x0,x1):Math.max(x0,Math.min(x1,cx+r*2.6*Math.cos(a))),z=u<1?rr(z0,z1):Math.max(z0,Math.min(z1,(z0+z1)/2+r*2.4*Math.sin(a)));const kin=Math.abs(x-.6)<1.15&&Math.abs(z-5.7)<.62||Math.abs(x-3.2)<.75&&z>4.6&&z<6.1;M.compose(V(x,kin?-1:.012+.003*(i%4),z),new T.Quaternion().setFromEuler(new T.Euler(rr(-.25,.25),rr(0,6.3),rr(-.25,.25))),V(rr(.6,1.5),1,rr(.6,1.4)));m.setMatrixAt(i,M);m.setColorAt(i,C[i%6])}m.receiveShadow=true;m.computeBoundingSphere();return m}
export const muaPhun=(n,gio)=>{const p=new Float32Array(n*6),h=new Float32Array(n*2);for(let i=0;i<n;i++){const x=rr(-9,9),y=rr(0,6),z=rr(-9,9);p.set([x,y,z,x,y,z],i*6);h[i*2+1]=1}const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('h',new T.BufferAttribute(h,1));const m=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{gio,op:{value:1}},vertexShader:'attribute float h;uniform float gio;varying float a;void main(){vec3 p=position;p.y=mod(p.y-gio*2.1,6.);p.x+=sin(gio*.5+p.z)*.25+p.y*.12;p.y+=h*.085;p.x+=h*.012;vec4 q=modelViewMatrix*vec4(p,1.);a=smoothstep(.5,2.,-q.z)*(1.-smoothstep(6.,10.,-q.z));gl_Position=projectionMatrix*q;}',fragmentShader:'uniform float op;varying float a;void main(){gl_FragColor=vec4(.93,.95,1.,.42*a*op);}'}),o=new T.LineSegments(g,m);o.frustumCulled=false;o.renderOrder=6;return o}
// tờ lịch mùng 1
export const lich=()=>{const m=new T.Mesh(new T.PlaneGeometry(.36,.53),new T.MeshStandardMaterial({roughness:.8,map:tex(128,192,(c,w,h)=>{c.fillStyle='#c9221e';c.fillRect(0,0,w,h);for(let i=0;i<5;i++)canhHoa(c,24+i*20,30+(i%2)*22,11,'#ffc8d4');c.fillStyle='#fbf7ec';c.fillRect(18,82,92,98);c.fillStyle='#c9221e';c.font='800 74px "Noto Sans",sans-serif';c.textAlign='center';c.fillText('1',64,158)})}));m.position.set(2.35,2.3,-5.1);return m}
export const huong=()=>dungKhoi(q=>{for(const s of[-1,0,1]){q.ong([s*.004,-.16,0],[s*.012,.05,0],.0022,.0022,'#c0281f',5);q.ong([s*.012,.05,0],[s*.022,.2,0],.0026,.0026,'#8a6a3c',5)}})
// ===== bàn ô ăn quan kẻ gạch non trên sân =====
export const O=.27
export const tamO=i=>i===0?V(-3.05*O,0,0):i===6?V(3.05*O,0,0):i<6?V((i-3)*O,0,O/2):V((9-i)*O,0,-O/2)
export const banQuan=()=>{const W=3.7*O,H=1.35*O,c=tex(1024,374,(x,w,h)=>{x.clearRect(0,0,w,h);const k=w/(2*W),X=a=>w/2+a*k,Y=b=>h/2+b*k,R=()=>(Math.random()-.5)*2.4,net=(a,b,c,d)=>{for(let j=0;j<3;j++){x.strokeStyle='rgba(255,246,236,'+(.5+.14*j)+')';x.lineWidth=5.5-j*1.4;x.beginPath();x.moveTo(X(a)+R(),Y(b)+R());for(let i=1;i<=12;i++)x.lineTo(X(a+(c-a)*i/12)+R(),Y(b+(d-b)*i/12)+R());x.stroke()}};x.lineCap='round';for(const y of[-1,0,1])net(-2.5*O,y*O,2.5*O,y*O);for(let i=0;i<=5;i++)net((i-2.5)*O,-O,(i-2.5)*O,O);for(const s of[-1,1]){let p=null;for(let i=0;i<=14;i++){const a=-PI/2+i*PI/14,q=[s*(2.5*O+1.05*O*Math.cos(a)),O*Math.sin(a)];if(p)net(...p,...q);p=q}}}),m=new T.Mesh(new T.PlaneGeometry(2*W,2*H).rotateX(-PI/2),new T.MeshStandardMaterial({map:c,transparent:true,depthWrite:false,roughness:1,polygonOffset:true,polygonOffsetFactor:-3}));m.position.y=.006;m.receiveShadow=true;m.renderOrder=1;return m}
// ===== chai và vòng tre =====
export const chai=(c)=>dungKhoi(q=>{q.tien([[0,0],[.04,0],[.043,.02],[.043,.17],[.036,.21],[.016,.255],[.0145,.33],[.018,.335],[.018,.35],[.013,.352]],0,0,0,c,18);q.tien([[.0445,.06],[.0445,.14]],0,0,0,'#f3ead2',18);q.vong(.045,.003,0,.1,0,'#d3201c',[PI/2,0,0],18);q.o(0,.355,0,.013,'#d3201c',[1,.6,1],9)},mBong)
export const vongTre=()=>dungKhoi(q=>{q.vong(.088,.0065,0,0,0,'#c99a4a',[PI/2,0,0],26);for(let i=0;i<8;i++){const a=i*PI/4;q.vong(.0085,.0032,.088*Math.cos(a),0,.088*Math.sin(a),i%2?'#d3201c':'#f0c050',[0,-a,0],8)}},mBong)
export{khoi}
