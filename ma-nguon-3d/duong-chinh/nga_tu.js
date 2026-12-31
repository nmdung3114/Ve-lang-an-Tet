// Góc đông bắc ngã tư chợ Gạo: tạp hóa Trang Đương ở đúng góc, hàng rau và quán nước vỉa hè, rồi phở Đăng ở dãy mái tôn đỏ bên phải (nhìn từ đường vào)
// Phần dựng cảnh tĩnh chạy ngay khi nạp tệp; phần sống (người ăn, khói, mợ Thương) do taoNgaTu lo
import*as D from'./main.js'
import{taoDo}from'./c1_nguoi.js'
import{gheNhua,banNhua,cocNuoc,voiMuc}from'./do_vat.js'
import{Khoi,mMin}from'./c3_chung.js'
// bàn ghế nhựa, cốc nước dựng chi tiết, gộp một khối
const DOQ=new Khoi(),datQ=(f,x,y,z,xoay=0,cao=1,F=FP)=>{const q=new Khoi();voiMuc(1,()=>f(q));DOQ.g.push(q.gop().applyMatrix4(new T.Matrix4().compose(V(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(0,xoay,0)),V(1,cao,1))).applyMatrix4(F))}
const{T,PI,V,at,K,add,hot,box,tam,limb,ball,tube,vong,long,lan,led,hat,bien,nguoi,xe,tex,sc,M,DAYDIEN,SHOP,mau1,mergeGeometries}=D
// bộ ngẫu nhiên riêng, để các phần khác của làng giữ nguyên hình
let sd=4111;const R=()=>(sd=(sd*16807)%2147483647)/2147483647,rr=(a,b)=>a+(b-a)*R(),pick=a=>a[R()*a.length|0]
// khung đặt ở lề tuyến 2 (d<0 là phía bắc): +x quay ra đường, +z là bên trái khi đứng ngoài đường nhìn vào, goc xoay thêm
const khung=(s,d,goc=0)=>{const[p,t]=at(s),S=d<0?-1:1;return new T.Matrix4().makeBasis(V(S*t.z,0,-S*t.x),V(0,1,0),V(S*t.x,0,S*t.z)).setPosition(p.x-t.z*d,0,p.z+t.x*d).multiply(new T.Matrix4().makeRotationY(goc))}
export const S_PHO=1660.5,D_PHO=-10.3,S_TAP=1644.1,D_TAP=-8.2,G_TAP=0
// khoảng giữa hai quán: cột điện, hàng rau, quán nước
const FM=khung(1654.4,-9.9)
export const FP=khung(S_PHO,D_PHO),FT=khung(S_TAP,D_TAP,G_TAP),yawF=F=>{const e=F.elements;return Math.atan2(e[8],e[10])}
const KHO=27,DTG=0
// ===== bao bì: 16 ô màu, chỉ chữ chung chung =====
const O4=256,ATLAS=tex(1024,1024,c=>{const o=(i,f)=>{c.save();c.beginPath();c.rect((i%4)*O4,(i>>2)*O4,O4,O4);c.clip();c.translate((i%4)*O4,(i>>2)*O4);f();c.restore()},nen=(a,b)=>{const g=c.createLinearGradient(0,0,O4,O4);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,O4,O4)},tr=(x,y,r,m)=>{c.fillStyle=m;c.beginPath();c.arc(x,y,r,0,7);c.fill()},chu=(t,y,f,m,v)=>{c.textAlign='center';c.textBaseline='middle';do{c.font=`800 ${f}px "Noto Sans",sans-serif`;f-=2}while(c.measureText(t).width>220);if(v){c.lineWidth=9;c.lineJoin='round';c.strokeStyle=v;c.strokeText(t,128,y)}c.fillStyle=m;c.fillText(t,128,y)},mep=()=>{c.fillStyle='rgba(255,255,255,.35)';c.fillRect(0,0,O4,13);c.fillRect(0,243,O4,13);c.fillStyle='rgba(0,0,0,.12)';for(let i=0;i<32;i++)c.fillRect(i*8,0,3,13),c.fillRect(i*8,243,3,13)}
 const tui=(i,a,b,ten,m,v,ve)=>o(i,()=>{nen(a,b);ve();chu(ten,72,56,m,v);mep()})
 tui(0,'#f0461f','#ffb01f','BIM BIM','#fff','#8a1408',()=>{for(let k=0;k<7;k++){c.save();c.translate(50+k*27,176+(k%2)*22);c.rotate(k);c.fillStyle='#ffd866';c.beginPath();c.ellipse(0,0,30,17,0,0,7);c.fill();c.fillStyle='#eeb23a';c.beginPath();c.ellipse(4,3,20,9,0,0,7);c.fill();c.restore()}})
 tui(1,'#f7d233','#ef9a14','HƯỚNG DƯƠNG','#5a2a08','#fff3c0',()=>{for(let k=0;k<14;k++){c.save();c.translate(128,172);c.rotate(k*.449);c.fillStyle='#ffef7a';c.beginPath();c.ellipse(0,-46,12,26,0,0,7);c.fill();c.restore()}tr(128,172,33,'#4a2a12')})
 tui(2,'#d81f52','#ff7aa2','KẸO','#fff','#8e0f36',()=>{for(let k=0;k<5;k++)tr(50+k*39,178+(k%2)*20,20,['#fff','#ffe14a','#7ad0ff','#a4ea6a','#ffb0d0'][k])})
 tui(3,'#1f7fc8','#66c8f2','BÁNH GẠO','#fff','#0c3f72',()=>{for(let k=0;k<3;k++){tr(64+k*64,176,32,'#f8ecd0');tr(64+k*64,176,23,'#fff9ea')}})
 tui(4,'#1f9a4a','#a5dc3a','RONG BIỂN','#fff','#0b5224',()=>{for(let k=0;k<4;k++){c.fillStyle='#0f4a28';c.fillRect(34+k*50,140+(k%2)*16,36,66)}})
 tui(5,'#7a2ea8','#e07ae0','KHOAI LANG','#fff','#451066',()=>{for(let k=0;k<6;k++){c.save();c.translate(46+k*33,176);c.rotate(k*.6);c.fillStyle='#c78af0';c.fillRect(-9,-38,18,76);c.restore()}})
 tui(6,'#c4121c','#f0382a','MỨT TẾT','#ffe066','#7a0610',()=>{for(let k=0;k<5;k++)for(let j=0;j<5;j++){const a=j*1.257+k;tr(48+k*40+13*Math.cos(a),178+(k%2)*18+13*Math.sin(a),10,'#ffc4d4')}})
 tui(7,'#f5efe0','#e4c78a','KẸO LẠC','#a3261a','#fff',()=>{for(let k=0;k<4;k++){c.fillStyle='#c98436';c.fillRect(28+k*52,142,44,66);for(let j=0;j<6;j++)tr(38+k*52+(j%2)*22,152+j*9,7,'#f0d6a0')}})
 const thung=(i,ten,m)=>o(i,()=>{c.fillStyle='#c39a62';c.fillRect(0,0,O4,O4);c.fillStyle='#b0874f';c.fillRect(0,120,O4,3);c.fillStyle='#e6d9b8';c.fillRect(108,0,40,O4);c.fillStyle=m;c.fillRect(20,60,216,136);chu(ten,128,70,'#fff')})
 thung(8,'MÌ TÔM','#c8281e');thung(9,'SỮA CHUA','#2f6fb8');thung(10,'NƯỚC NGỌT','#d8641a')
 o(11,()=>{nen('#b5121b','#e8402a');c.strokeStyle='#ffd65a';c.lineWidth=8;c.strokeRect(14,14,228,228);chu('BÁNH QUY',62,44,'#ffe27a');for(let k=0;k<3;k++){tr(66+k*62,150,28,'#d99a48');tr(66+k*62,150,18,'#f0c476')}chu('HỘP QUÀ TẾT',212,26,'#ffe27a')})
 o(12,()=>{nen('#e2181f','#ff5a2a');c.fillStyle='#fff';c.fillRect(0,96,O4,70);chu('NƯỚC CAM',131,44,'#e2681a')});o(13,()=>{nen('#0f8a4a','#4fc46a');c.fillStyle='#fff';c.fillRect(0,96,O4,70);chu('TRÀ CHANH',131,44,'#0f7a3f')})
 o(14,()=>{c.fillStyle='#d9281f';c.fillRect(0,0,O4,O4);c.fillStyle='rgba(0,0,0,.35)';for(let i=0;i<8;i++)for(let j=0;j<6;j++)c.fillRect(i*32+7,j*42+10,18,24)});o(15,()=>{nen('#ffe27a','#ffb52e');chu('ĐẬU PHỘNG',70,44,'#7a2a08');for(let k=0;k<9;k++)tr(40+k*22,150+(k%3)*26,17,'#c98a4a')})})
export const mHang=new T.MeshStandardMaterial({map:ATLAS,roughness:.5,side:2,emissive:0xffffff,emissiveMap:ATLAS,emissiveIntensity:.1})
const oUV=(g,i)=>{const u=g.attributes.uv;for(let j=0;j<u.count;j++)u.setXY(j,(i%4+.02+u.getX(j)*.96)/4,1-((i>>2)+1-.02-u.getY(j)*.96)/4);return g}
// túi phồng và hộp, ô bao bì thứ i
export const tuiG=(w,h,i,n=3)=>{const l=[];for(const s of[1,-1]){const g=new T.PlaneGeometry(w,h,n,n),P=g.attributes.position;for(let j=0;j<P.count;j++){const a=P.getX(j)/w*2,b=P.getY(j)/h*2;P.setXYZ(j,P.getX(j)*(1-.07*(1-b*b)),P.getY(j),.2*w*Math.sqrt(Math.max(0,(1-a*a)*(1-b*b))))}oUV(g,i);if(s<0)g.rotateY(PI);g.computeVertexNormals();l.push(g)}return mergeGeometries(l)}
export const hopG=(w,h,d,i)=>oUV(new T.BoxGeometry(w,h,d),i)
export const lonG=(r,h,i)=>oUV(new T.CylinderGeometry(r,r,h,16,1,true).rotateY(PI),i)
const HG=[],KIN=[],dat=(F,g,x,y,z,ry=0,rx=0,rz=0)=>HG.push((g.index?g.toNonIndexed():g).applyMatrix4(new T.Matrix4().compose(V(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz,'YXZ')),V(1,1,1))).applyMatrix4(F)),kinh=(F,g)=>{g=(g.index?g.toNonIndexed():g).applyMatrix4(F);g.deleteAttribute('uv');KIN.push(g)}
const P2=PI/2,tonNgang=(w,l,x0,y0,x1,y1,z,c)=>{const g=new T.PlaneGeometry(Math.hypot(x1-x0,y1-y0),w).rotateX(-P2).rotateZ(Math.atan2(y1-y0,x1-x0)).translate((x0+x1)/2,(y0+y1)/2,z);add('ton',g,c)},vachX=(k,x0,x1,y0,y1,z,c)=>add(k,new T.PlaneGeometry(x1-x0,y1-y0).translate((x0+x1)/2,(y0+y1)/2,z),c,k==='hang'?1:0)

// ===== TẠP HÓA TRANG ĐƯƠNG =====
K(FT,KHO,()=>{const W=6.3,Z=W/2
 // nhà: tầng trệt mở, tầng trên quét vôi vàng, vách tôn đỏ bên hông
 box('via',8.2,.1,W+.1,-.95,.03,0,'#d8d0c0');box('da',1.9,.13,W-.1,1.05,.07,0,'#a8432f')
 box('tuong',.15,3.2,W,-4.6,1.6,0,'#d8cfb8');box('ton',4.6,3.3,.12,-2.3,1.65,-Z,'#a8362a');box('ton',4.6,3.3,.12,-2.3,1.65,Z,'#a8362a');box('tuong',4.7,.14,W,-2.35,3.25,0,'#e6ddc8')
 box('tuong',4.6,3,W,-2.4,4.85,0,'#efe0b4');box('cu',4.9,.16,W+.2,-2.4,6.42,0,'#b9b2a4');lan(-.02,6.5,-Z+.1,Z-.1,'#8fa9bb');lan(.95,3.95,-Z+.1,Z-.1,'#dfe6ea');box('tuong',1.1,.14,W,.5,3.88,0,'#d8d0be');for(const z of[-1.7,1.7]){tam('chop',1.15,1.95,-.07,5.1,z,1,'#7b5236');box('tuong',.12,.1,1.5,-.03,6.15,z,'#cfc6b2')}
 for(const[z,h]of[[-2.2,.9],[-.4,1.1],[.6,.8],[2.4,1]])ball('tron',V(.75,4.35,z),.3*h,pick(['#4e7a3b','#5f8a45','#d3467a']),[1,.9,1.2],7)
 // kệ hàng trong nhà, đèn tuýp
 tam('hang',W-.3,2.9,-4.5,1.6,0,1,'#ffffff');vachX('hang',-4.4,-.3,.15,2.95,-Z+.1,'#ffffff');vachX('hang',-4.4,-.3,.15,2.95,Z-.1,'#ffffff');for(const x of[-1.2,-3])box('den',.07,.05,1.3,x,3.12,0,hot('#fff6e0',2))
 for(let i=0;i<14;i++)dat(FT,tuiG(.26,.34,i%8),-1.2-.2*(i%2),2.55,-2.6+i*.4,P2)
 // bục hàng bậc thang hai bên, chừa lối cho mợ đứng
 for(const[z0,z1]of[[-3.05,-.75],[.95,3.05]]){const w=z1-z0,z=(z0+z1)/2;for(let t=0;t<3;t++){const x=.45+t*.55,y=1-t*.3;box('tron',.56,y,w,x,y/2,z,['#8a5a34','#9a6a40','#a8432f'][t]);const n=Math.floor(w/.25);for(let r=0;r<2;r++)for(let i=0;i<n;i++){const q=z0+.14+i*(w-.28)/(n-1);if(t===0&&r===0){if(i%3===1)dat(FT,hopG(.3,.36,.09,11),x-.14,y+.19,q,P2);else dat(FT,tuiG(.24,.36,(i*5+2)%8,2),x-.14,y+.2,q,P2+rr(-.15,.15),-.15);continue}dat(FT,tuiG(.23,.29,pick([0,1,2,3,4,5,6,7,15]),2),x-.12+r*.24,y+.12+(1-r)*.06,q+rr(-.02,.02),P2+rr(-.3,.3),-.55+rr(-.2,.15))}}}
 // thùng mì, két nước, rổ kẹo dưới đất
 for(const[z,n,o]of[[-2.75,2,8],[-2.2,1,10],[2.75,3,8],[2.2,2,9]])for(let j=0;j<n;j++)dat(FT,hopG(.42,.27,.5,o),2.25+rr(-.03,.03),.24+j*.275,z,rr(-.12,.12)+P2*(j%2));for(let j=0;j<3;j++)dat(FT,hopG(.38,.27,.44,10),2.7,.2,2.6-j*.02+(j?0:0),.3)
 for(const[z,c]of[[-1.6,'#d2342a'],[-1.05,'#2f7fc0'],[1.35,'#d2342a'],[1.78,'#e0a21c']]){limb('tron',V(2.2,.12,z),V(2.2,.38,z),.17,.23,c,12);for(let i=0;i<9;i++){const a=i*2.4,q=.05*Math.sqrt(i);dat(FT,tuiG(.13,.17,(i*3+2)%8,2),2.2+q*Math.cos(a),.42+R()*.05,z+q*Math.sin(a),a,-1.1)}}
 // dây túi treo thành chuỗi
 for(const[z,o,n]of[[-2.95,0,8],[-2.62,0,8],[-2.3,2,6],[-1.95,4,5],[2.98,0,8],[2.66,5,7],[2.33,1,6],[1.98,3,5]]){limb('tron',V(1.62,3,z),V(1.62,3-n*.21-.1,z),.004,.004,'#444',3);for(let j=0;j<n;j++)dat(FT,tuiG(.21,.25,o,2),1.62+rr(-.03,.03),2.82-j*.21,z+rr(-.03,.03),P2+rr(-.4,.4),0,rr(-.15,.15))}
 // giỏ quà Tết bọc giấy bóng, nơ đỏ
 for(const[z,k]of[[-2.6,1],[-1.35,.92],[1.5,.95],[2.62,1.05]]){const x=.42,y=1.36;limb('tron',V(x,y-.02,z),V(x,y+.13*k,z),.15*k,.19*k,'#c08a44',12);dat(FT,hopG(.2*k,.26*k,.08,11),x-.04,y+.27*k,z-.05,P2);dat(FT,lonG(.045*k,.26*k,12),x+.05,y+.25*k,z+.1);dat(FT,tuiG(.16*k,.2*k,6,2),x+.1,y+.2*k,z-.05,P2);kinh(FT,new T.ConeGeometry(.25*k,.62*k,12,1,true).translate(x,y+.4*k,z));for(const s of[-1,1])ball('tron',V(x+.03,y+.66*k,z+s*.06),.055*k,'#e0202a',[.7,.8,1.3],7);ball('tron',V(x+.03,y+.66*k,z),.03,'#ffd24a')}
 // tủ nước ngọt, ghế nhựa cho khách
 box('tron',.62,1.5,.7,-.4,.8,2.65,'#e9ecec');for(let j=0;j<3;j++)for(let i=0;i<5;i++)dat(FT,lonG(.045,.17,12+(i+j)%2),-.05,.4+j*.42,2.4+i*.125);kinh(FT,new T.BoxGeometry(.02,1.36,.62).translate(.02,.82,2.65))
 // mái hiên và biển: ô xanh dương tên quán trên nền xanh lá
 tonNgang(W+.3,0,-.1,3.35,2.15,2.95,0,'#7f8a90');for(const z of[-Z+.05,Z-.05])limb('kim',V(2.1,0,z),V(2.1,2.95,z),.03,.03,'#9aa0a4',6)
 const b=new T.Mesh(new T.PlaneGeometry(W+.2,1.15),new T.MeshStandardMaterial({roughness:.55,emissive:0xffffff,emissiveIntensity:.16,map:tex(1400,248,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,0);g.addColorStop(0,'#5fae2e');g.addColorStop(.6,'#86c93a');g.addColorStop(1,'#4f9c2a');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='rgba(255,255,255,.16)';for(let i=0;i<5;i++){c.beginPath();c.ellipse(760+i*150,h+30,120,150,.5,0,7);c.fill()}
  c.fillStyle='#173f94';c.fillRect(0,0,690,h);c.strokeStyle='#ffe25a';c.lineWidth=7;c.strokeRect(11,11,668,h-22);c.textAlign='center';c.textBaseline='middle';c.fillStyle='#fff';c.font='800 66px "Noto Sans",sans-serif';c.fillText('TẠP HÓA',345,66);let f=112;c.fillStyle='#ffe25a';do{c.font=`800 ${f}px "Noto Sans",sans-serif`;f-=2}while(c.measureText('TRANG ĐƯƠNG').width>630);c.fillText('TRANG ĐƯƠNG',345,164)
  c.fillStyle='#fff';c.font='800 62px "Noto Sans",sans-serif';c.fillText('BÁNH KẸO, NƯỚC NGỌT',1048,92,660);c.fillStyle='#fff7b0';c.font='700 50px "Noto Sans",sans-serif';c.fillText('Quà Tết các loại',1048,170,560)})}));b.material.emissiveMap=b.material.map;b.position.set(2.2,3.52,0);b.rotation.y=P2;b.applyMatrix4(FT);sc.add(b)
 box('kim',.05,1.13,W+.18,2.16,3.52,0,'#5f666a')
 // mặt hông trông ra nhánh bắc: ô bày hàng dưới mái che, biển thứ hai (tự thêm vì là nhà góc)
 {const q=Z+.07;add('hang',new T.PlaneGeometry(3.6,1.7).translate(-2.3,1.45,q+.02),'#ffffff',1);for(const x of[-4.2,-.4])box('kim',.1,2.5,.1,x,1.25,q+.04,'#8f9698');box('kim',3.9,.1,.1,-2.3,2.45,q+.04,'#8f9698');box('tron',3.6,.55,.5,-2.3,.28,q+.3,'#8a5a34');for(let i=0;i<14;i++)dat(FT,tuiG(.23,.29,pick([0,1,2,3,4,5,6,7,15]),2),-3.95+i*.255,.72,q+.32,rr(-.2,.2),-.5);{const g=new T.PlaneGeometry(4.3,1.25).rotateX(-P2).rotateX(.3).translate(-2.3,2.72,q+.6);add('ton',g,'#7f8a90')}
 const b2=new T.Mesh(new T.PlaneGeometry(4.4,.78),b.material);b2.position.set(-2.3,3.42,q+.12);b2.applyMatrix4(FT);sc.add(b2);box('kim',4.45,.82,.08,-2.3,3.42,q+.05,'#5f666a')}
 for(const z of[-2.2,2.2])long(V(2.35,2.8,z),.95);hat(vong(V(2.3,2.95,-Z),V(2.3,2.95,Z),.12),['#ffd34a','#ff5a3a','#58e070'],34,1.7);SHOP.push(V(1.9,2.4,0).applyMatrix4(FT))
 // khách quen: một cô đang chọn hàng, một cháu bé
 nguoi(2.95,-1.75,-P2,{ao:'#e6e2d6',quan:'#2a3350',dai:1,hd:[[-.2,.95,.42],[.2,1.02,.42]]});nguoi(2.95,-1.15,-P2-.3,{k:.62,ao:'#f0b52e',quan:'#35507a',hd:[[-.1,1.25,.4],[.24,.9,.1]]})})
// xe máy dừng mua, đỗ sát mép đường
K(khung(1645.2,-5.2),KHO,()=>{xe(0,0,0,'#b3242a',{ao:'#4a5a78',mu:'#2f6a8a'});xe(-.15,-2.1,.12,'#23262b',{ao:'#c9b48a',mu:'#c8322a'});nguoi(-.12,-2.75,.1,{ao:'#d86a8a',ngoi:1,y:.3,dai:1,hd:[[-.16,.8,.3],[.16,.8,.3]]})})

// ===== KHOẢNG GIỮA: cột điện, hàng rau, quán nước vỉa hè (khung FM, z 3.3..6), trước cửa tạp hóa nhỏ và bưu điện =====
K(FM,KHO,()=>{
 // cột điện to: bê tông, hòm công tơ, dây chằng chịt, cây leo
 const X=3.55,Zc=4.15;limb('cu',V(X,0,Zc),V(X,9,Zc),.27,.17,'#b0aba0',10);limb('cu',V(X-.45,0,Zc+.35),V(X-.42,7.4,Zc+.3),.1,.08,'#a39d90',7);for(const y of[8.6,8.1])box('kim',.1,.1,1.7,X,y,Zc,'#6f6b62');for(const[y,z,x]of[[2.55,.02,.26],[3.2,-.1,.24],[3.85,.05,.22],[4.45,-.05,.2]])box('kim',.26,.5,.44,X+x,y,Zc+z,pick(['#cfd2ce','#c2c6c2','#dadcd6']));box('tron',.02,.78,.5,X+.3,1.72,Zc,'#e9eef2');box('tron',.022,.14,.5,X+.302,2.04,Zc,'#2f6fb8');box('tron',.022,.07,.4,X+.302,1.8,Zc,'#c8322a');box('tron',.022,.07,.4,X+.302,1.62,Zc,'#c8322a');box('tron',.02,.3,.32,X+.29,1.1,Zc+.05,'#3a78c0')
 for(let i=0;i<9;i++){const a=i*.7,P=[];for(let j=0;j<=6;j++)P.push(V(X+.3*Math.cos(a+j*.25),1+j*(1+.08*i),Zc+.3*Math.sin(a+j*.25)));tube('tron',P,.018,'#1c1b1a',10,3)}for(let i=0;i<4;i++)add('tron',new T.TorusGeometry(rr(.25,.42),.018,4,14).rotateY(rr(0,3)).translate(X+.05,rr(4.9,6.6),Zc),'#1c1b1a')
 {const P=[V(X-.3,.1,Zc+.4),V(X-.1,1.6,Zc+.45),V(X-.4,3,Zc+.2),V(X+.1,4.4,Zc+.35),V(X-.2,5.8,Zc)];tube('tron',P,.03,'#6a5a3a',14,4);const c=new T.CatmullRomCurve3(P);for(let i=0;i<72;i++){const p=c.getPoint(R());ball('tron',p.add(V(rr(-.5,.35),rr(-.25,.25),rr(-.5,.6))),rr(.06,.13),pick(['#4d7a36','#5f8f40','#3f6a2e','#7aa850']),[1.3,.45,1],5)}}
 // hàng rau: bàn nhựa xanh, rổ, giỏ, chậu xanh, cân
 const ban=(x,z,w,d,h,c)=>{box('tron',d,.04,w,x,h,z,c);for(const a of[-1,1])for(const e of[-1,1])limb('tron',V(x+a*(d/2-.05),0,z+e*(w/2-.05)),V(x+a*(d/2-.06),h,z+e*(w/2-.06)),.025,.022,c,5)},mo=(x,y,z,r,n,cs,k=.05)=>{for(let i=0;i<n;i++){const a=i*2.4,q=r*Math.sqrt(i/n);ball('tron',V(x+q*Math.cos(a),y+rr(0,k),z+q*Math.sin(a)),k*rr(.9,1.4),pick(cs),[1.2,.75,1.2],5)}},ro=(x,z,r,c,cs,k)=>{limb('tron',V(x,.02,z),V(x,.17,z),r*.78,r,c,12);mo(x,.17,z,r*.85,DTG?14:20,cs,k)}
 ban(4.35,5.25,1.15,.62,.5,'#3f78c8');mo(4.35,.56,4.95,.2,16,['#4f8a3a','#6aa548','#8abf5a']);mo(4.4,.56,5.35,.18,12,['#e8432e','#f0563a']);mo(4.3,.56,5.68,.13,10,['#f2ead0','#e6dcc0'],.04)
 ro(4.75,4.35,.26,'#2f6fc0',['#3f7d34','#5f9a44','#7ab04a']);ro(4.95,4.95,.22,'#c08a44',['#e88a2a','#f0a040']);ro(4.95,5.5,.24,'#2f6fc0',['#5a9a3a','#8abf5a','#3f7a30']);ro(4.6,6.0,.22,'#c08a44',['#d9e6c0','#a8cf7a']);ro(4.15,6.1,.2,'#d2342a',['#c23a6a','#8a2f5a'])
 limb('tron',V(3.95,.0,5.9),V(3.95,.34,5.9),.13,.15,'#c4312a',10);nguoi(3.5,5.55,P2,{ngoi:1,non:1,ao:'#3f8a6a',quan:'#2a2a34',dai:1,hd:[[-.15,.68,.5],[.18,.72,.52]]});nguoi(5.35,5.35,-P2-.2,{ao:'#7a4a6d',quan:'#2b3040',dai:1,hd:[[-.2,.75,.4],[.26,.8,.2]]})
 // quán nước: tủ kính đỏ, nồi nước, ghế nhựa đỏ
 const TX=1.35,TZ=4.35;box('tron',.62,.75,1.2,TX,.375,TZ,'#c22a22');for(const a of[-1,1])for(const e of[-1,1])box('tron',.05,.95,.05,TX+a*.28,1.22,TZ+e*.57,'#d2342a');box('tron',.66,.08,1.26,TX,1.72,TZ,'#c22a22');box('tron',.58,.02,1.14,TX,1.2,TZ,'#e9dcc0');for(let i=0;i<6;i++)dat(FM,lonG(.04,.15,12+i%2),TX+.08,1.29,TZ-.45+i*.18);for(let i=0;i<5;i++)dat(FM,tuiG(.15,.2,(i*3)%8,2),TX+.12,.88,TZ-.42+i*.21,P2);kinh(FM,new T.BoxGeometry(.6,.94,1.16).translate(TX,1.22,TZ))
 limb('kim',V(2.35,.0,4.95),V(2.35,.3,4.95),.2,.2,'#5a4a40',10);limb('kim',V(2.35,.3,4.95),V(2.35,.66,4.95),.22,.23,'#c9ced0',14);limb('kim',V(2.35,.67,4.95),V(2.35,.72,4.95),.235,.05,'#dde1e2',14)
 for(const[x,z]of[[2.35,3.75],[2.9,5.4],[2.0,5.7]])datQ(q=>gheNhua(q,'#d2241f'),x,0,z,x*3,1.52,FM)
 nguoi(2.3,3.75,.35,{ngoi:1,ao:'#4a6a8a',toc:'#b9b4ac',hd:[[-.14,.66,.36],[.12,.8,.34]]});nguoi(2.0,5.7,2.6,{ngoi:1,ao:'#c98fa8',dai:1})})
// dây điện từ cột ra hai cột có sẵn
{const c=V(3.55,0,4.15).applyMatrix4(FM),A=[D.pt(1626.4,-5.3),D.pt(732,-4.1),D.pt(1667,-5.3)];for(const[j,q]of A.entries())for(let i=0;i<6;i++){const y=i<4?8.55:rr(6,7.4),o=(i-1.5)*.3,P=[];for(let n=0;n<=8;n++){const t=n/8,p=c.clone().lerp(q,t);p.y=y-(j===2?.6:.35)*t-4*t*(1-t)*(.35+i*.06);p.x+=o*.6;p.z+=o*.5;P.push(p)}DAYDIEN.push([KHO,P])}}


// ===== PHỞ ĐĂNG =====
// bàn: tâm (x,z), hướng ngồi: các phía có người. Bàn số 4 là bàn của người chơi
export const BAN=[[3.8,-2.35],[3.8,-.9],[3.8,.5],[2.4,-2.35],[2.4,-.85],[2.4,.5],[1,-2.35],[1,-.9],[1,.5],[-1.1,-2.2],[-1.1,-.6],[-2.7,-2.2],[-2.7,-.6]],BC=.57,BANTA=4
const NGOI=[] // [x,z,ry] chỗ có người ăn
K(FP,KHO,()=>{const Z=3.1
 box('via',11,.08,2*Z,-.8,.02,0,'#cfc7b8');box('gach',5.2,.06,2*Z,-2.6,.05,0,'#d8c9b8')
 box('tuong',.14,3.2,2*Z,-5.1,1.6,0,'#ece2c4');for(const s of[-1,1]){box('tuong',5.1,3.2,.14,-2.55,1.6,s*Z,'#ece2c4');box('ton',5.2,3.4,.06,-2.55,1.7,s*(Z+.1),'#a83228');box('gach',5,1.1,.03,-2.55,.6,s*(Z-.09),'#8fbfae')}box('gach',.03,1.1,2*Z-.2,-5.01,.6,0,'#8fbfae');box('tuong',5.2,.12,2*Z,-2.55,3.2,0,'#e2dac4')
 // vách tôn đỏ hai bên cửa, cửa cuốn kéo lên, mái tôn xanh phía sau
 for(const s of[-1,1])box('ton',.12,3.1,.5,.02,1.55,s*(Z-.2),'#b23a2c');add('cuon',new T.PlaneGeometry(2*Z-.9,.55).rotateY(P2).translate(.05,2.85,0),'#b9bdbd');box('kim',.34,.3,2*Z-.8,-.05,3.02,0,'#8f9698');box('ton',.1,1.5,2*Z+.2,-.35,3.95,0,'#a83228');tonNgang(2*Z+.4,0,-.2,4.65,-5.3,3.6,0,'#4a78b0')
 for(const z of[-1.7,1.2])box('den',.07,.05,1.2,-1.6,3.1,z,hot('#fff2d8',2));for(const[x,z]of[[1.4,-1.6],[1.4,1.3],[3.5,-.2]]){limb('tron',V(x,2.85,z),V(x,2.42,z),.006,.006,'#222',3);ball('den',V(x,2.36,z),.055,hot('#ffdf9a',2.4),[1,1.2,1],7)}
 // mái tôn đỏ đua ra hè
 tonNgang(2*Z+.5,0,-.1,3.05,4.55,2.6,0,'#b8382c');box('kim',.05,.06,2*Z+.5,4.5,2.57,0,'#7d3a30');for(const z of[-Z,Z])limb('kim',V(4.45,0,z),V(4.45,2.6,z),.03,.03,'#8d9498',6);for(const x of[1.4,3])box('kim',.04,.05,2*Z+.4,x,2.9-.1*x,0,'#7d3a30')
 {const m=bien(4.62,3.08,-.35,4.7,.86,1,'PHỞ ĐĂNG','#c3161c','#ffe25a','TÁI - CHÍN - NẠM').material;m.emissive.set(0xffffff);m.emissiveMap=m.map;m.emissiveIntensity=.22}for(const z of[-2.8,2.75])long(V(4.7,2.45,z),.95);hat(vong(V(4.6,2.62,-Z),V(4.6,2.62,Z),.1),['#ffd34a','#ffb52e'],36,1.7);SHOP.push(V(2.6,2.3,-.4).applyMatrix4(FP),V(-1.8,2.6,0).applyMatrix4(FP))
 // quầy xanh dương, tủ kính treo thịt, thớt, nồi nước dùng
 box('tron',.72,.86,1.25,3.45,.43,2.5,'#2f62b0');box('kim',.8,.04,1.33,3.45,.88,2.5,'#c9ced0');for(const a of[-1,1])for(const e of[-1,1])box('tron',.035,.82,.035,3.62+a*.17,1.31,2.62+e*.42,'#c22a22');box('tron',.42,.06,.92,3.62,1.74,2.62,'#c22a22');limb('kim',V(3.62,1.62,2.2),V(3.62,1.62,3.04),.012,.012,'#aab0b2',5);kinh(FP,new T.BoxGeometry(.36,.8,.86).translate(3.62,1.31,2.62))
 // bảng giá phấn viết tay treo trước quầy
 const bg=new T.Mesh(new T.PlaneGeometry(.78,.56),new T.MeshStandardMaterial({roughness:.9,map:tex(780,560,(c,w,h)=>{c.fillStyle='#2b3a33';c.fillRect(0,0,w,h);for(let i=0;i<60;i++){c.fillStyle='rgba(255,255,255,.025)';c.fillRect(R()*w,R()*h,120,7)}c.strokeStyle='#9a6a3c';c.lineWidth=22;c.strokeRect(11,11,w-22,h-22);c.fillStyle='#f4efdc';c.textBaseline='middle';c.font='italic 700 62px "Noto Serif",Georgia,serif';[['Tái','15'],['Chín','15'],['Nạm','18'],['Quẩy','5']].forEach(([a,b],i)=>{c.textAlign='left';c.fillText(a,64,98+i*120);c.textAlign='right';c.fillText(b+' xu',w-64,98+i*120)});})}));bg.position.set(3.83,.52,2.5);bg.rotation.y=P2;bg.applyMatrix4(FP);sc.add(bg)
 for(let i=0;i<6;i++){const z=2.28+i*.135,l=rr(.3,.46);limb('tron',V(3.62,1.62,z),V(3.62,1.55,z),.005,.005,'#999',3);ball('tron',V(3.62,1.55-l/2,z),l/2,pick(['#a8483c','#8f5a48','#b8604e','#7d4a3c']),[.32,1,.26],8);ball('tron',V(3.65,1.5-l*.3,z),l*.2,'#ecd9bc',[.3,1.2,.3],6)}
 limb('tron',V(3.35,.9,2.12),V(3.35,.97,2.12),.19,.19,'#b98a58',14);for(let i=0;i<7;i++)box('tron',.07,.008,.045,3.32+.02*i-.06,.98+i*.003,2.12+rr(-.05,.05),pick(['#b86a5c','#a0705c','#c4837a']));box('kim',.03,.012,.2,3.5,1.0,2.12,'#d5dadb')
 for(let i=0;i<3;i++)for(let j=0;j<4;j++)limb('tron',V(3.2,.905+j*.03,2.5+i*.2),V(3.2,.935+j*.03,2.5+i*.2),.05,.085,j%2?'#f4f4f0':'#dfe6ea',10)
 limb('cu',V(3.3,.0,1.75-.02),V(3.3,.42,1.73),.27,.3,'#7a4a38',12);limb('kim',V(3.3,.42,1.73),V(3.3,1.0,1.73),.3,.31,'#ccd1d2',18);add('kim',new T.TorusGeometry(.31,.018,5,20).rotateX(P2).translate(3.3,1,1.73),'#e4e8e8');add('tron',new T.CircleGeometry(.29,18).rotateX(-P2).translate(3.3,.96,1.73),'#b98a4a');limb('kim',V(3.25,.95,1.7),V(3.05,1.28,1.6),.012,.012,'#b9bfc0',5)
 limb('cu',V(1.9,.0,2.75),V(1.9,.3,2.75),.24,.26,'#7a4a38',10);limb('kim',V(1.9,.3,2.75),V(1.9,.75,2.75),.25,.26,'#c4c9ca',14)
 const rau=['#3f8a34','#5aa544','#79bb52','#2f7230'];for(const[x,z]of[[2.6,3.0],[2.25,3.05]]){limb('tron',V(x,.62,z),V(x,.74,z),.15,.2,'#d2342a',10);for(let i=0;i<16;i++)ball('tron',V(x+rr(-.14,.14),.78+rr(0,.08),z+rr(-.14,.14)),.055,pick(rau),[1.3,.5,1],5)}box('tron',.75,.04,.5,2.42,.6,3.03,'#8a9aa8');for(const a of[-.32,.32])limb('tron',V(2.42+a,0,3.03),V(2.42+a,.6,3.03),.02,.02,'#7a8a98',4)
 // bàn nhựa thấp, bát, rổ rau, lọ gia vị, ghế
 const mauB=['#d2342a','#2f6fc0','#2f8a5a'];BAN.forEach(([x,z],n)=>{const c=mauB[n%3];datQ(q=>banNhua(q,c,.6,.5125),x,.05,z);datQ(q=>cocNuoc(q),x-.2,.5625,z+.16)
  const ta=n===BANTA,ph=ta?[[0,1],[0,-1]]:[[0,1],[0,-1],[1,0],[-1,0]];for(const[a,e]of ph){const sx=x+a*BC,sz=z+e*BC;if(sz>1.02&&x>-.5)continue;{const mg=pick(['#d2241f','#d2241f','#2f62b0']);datQ(q=>gheNhua(q,mg),sx,.05,sz,(sx-sz)*.4,1.29)}const bo=n===3&&e===1;if(ta||bo||R()<.2)continue;NGOI.push([sx,sz,Math.atan2(-a,-e)]);const bx=x+a*.17,bz=z+e*.17;limb('tron',V(bx,.565,bz),V(bx,.63,bz),.05,.1,'#f2f2ec',10);add('tron',new T.CircleGeometry(.09,10).rotateX(-P2).translate(bx,.622,bz),'#c99a56');for(let i=0;i<4;i++)ball('tron',V(bx+rr(-.05,.05),.627,bz+rr(-.05,.05)),.022,pick(['#f4ecd8','#8f5a48','#4f9a3c','#f4ecd8']),[1.4,.4,1],4)}
  if(!ta){limb('tron',V(x,.565,z),V(x,.6,z),.07,.09,'#d2342a',8);for(let i=0;i<5;i++)ball('tron',V(x+rr(-.05,.05),.61,z+rr(-.05,.05)),.035,pick(rau),[1.3,.6,1],4);limb('tron',V(x+.2,.565,z+.2),V(x+.2,.66,z+.2),.03,.03,'#e8c24a',6)}})
 // người đứng chờ
 nguoi(5.0,1.15,-1.9,{ao:'#35507a',quan:'#2a2a30'});nguoi(5.2,.55,-1.2,{ao:'#c8a24a',quan:'#3a3f55',dai:1});nguoi(4.95,3.35,-2.2,{ao:'#8a3f4a',quan:'#262b38',toc:'#b9b4ac'});nguoi(5.0,-3.0,-1.3,{ao:'#5c7f58',quan:'#3a3f55'});nguoi(5.05,-3.45,-1.0,{k:.64,ao:'#ffcf3a',quan:'#35507a'})})
{const m=new T.Mesh(DOQ.gop(),mMin);m.castShadow=m.receiveShadow=true;sc.add(m)}
{const g=mergeGeometries(HG);HG.length=0;const m=new T.Mesh(g,mHang);m.castShadow=m.receiveShadow=true;sc.add(m);for(const q of KIN)q.computeVertexNormals();const k=new T.Mesh(mergeGeometries(KIN),new T.MeshStandardMaterial({color:0xdcecf2,transparent:true,opacity:.22,roughness:.08,metalness:.1,side:2,depthWrite:false}));KIN.length=0;k.renderOrder=3;sc.add(k)}

// ===== phần sống: người ăn, người bưng, khói, mợ Thương, chủ quán =====
export const taoNgaTu=k=>{let N=null,cu='',hen=0,goi=0,vayT=3
const tamG=V(0,0,0).applyMatrix4(khung(1652,-7)),dungCuc=()=>{const o=taoDo(k),{cam}=k,nhom=new T.Group();k.sc.add(nhom)
 // --- người ăn: một khuôn nam, một khuôn nữ, áo đổi màu từng người, cúi và gắp trong bộ đổ bóng
 const mAn=new T.MeshStandardMaterial({vertexColors:true,roughness:.85});mAn.onBeforeCompile=s=>{s.uniforms.gio=k.gioU;s.vertexShader='uniform float gio;attribute float kh;attribute float aoM;\n'+s.vertexShader.replace('#include <color_vertex>','vColor=color;\n#ifdef USE_INSTANCING_COLOR\n if(aoM>.5)vColor.xyz*=instanceColor.xyz;\n#endif').replace('#include <beginnormal_vertex>',`#include <beginnormal_vertex>
  float hs=fract(sin(instanceMatrix[3].x*12.9+instanceMatrix[3].z*78.2)*4375.5);float tt=gio*(1.1+hs*.5)+hs*40.;float gap=smoothstep(-.2,.8,sin(tt));float noiC=step(.72,hs);float ng=mix(.40+.10*sin(tt+1.),.08+.05*sin(gio*.9+hs*9.),noiC);float cg=cos(ng),sg=sin(ng);bool tren=position.y>.56&&position.z<.34||kh>2.5;if(tren)objectNormal.yz=vec2(objectNormal.y*cg-objectNormal.z*sg,objectNormal.y*sg+objectNormal.z*cg);`).replace('#include <begin_vertex>',`#include <begin_vertex>
  if(tren){if(kh>3.5){float w=clamp(distance(position,vec3(.18,.99,.03))/.42,0.,1.);transformed.y+=w*(gap*.17-.05)*(1.-noiC*.8);transformed.z-=w*gap*.05;}vec2 q=vec2(transformed.y-.5,transformed.z+.05);transformed.y=.5+q.x*cg-q.y*sg;transformed.z=-.05+q.x*sg+q.y*cg;}`)}
 const khuon=f=>{const l=mau1(()=>f()),tr=new T.Color('#ffffff');const g=mergeGeometries(l),C=g.attributes.color,a=new Float32Array(C.count);/* vải áo dựng bằng màu hồng tím làm dấu, đậm nhạt theo nếp; đổi về xám rồi nhân màu áo của từng người */for(let i=0;i<C.count;i++){const r=C.getX(i),b=C.getZ(i);if(C.getY(i)<.002*r&&Math.abs(r-b)<.01*r){a[i]=1;C.setXYZ(i,r,r,r)}}g.setAttribute('aoM',new T.BufferAttribute(a,1));void tr;return g}
 const dua=()=>{const g=mau1(()=>{for(const q of[-.008,.008])limb('tron',V(.12+q,.98,.24),V(.07+q,.8,.42),.005,.004,'#d9b27a',4)});return g.map(x=>{x.attributes.kh.array.fill(4);return x})},moi=o=>{const g=[khuon(()=>nguoi(0,0,0,{ngoi:1,ao:'#ff00ff',hd:[[-.13,.84,.27],[.13,.96,.25]],...o}))],d=dua();for(const x of d){x.setAttribute('aoM',new T.BufferAttribute(new Float32Array(x.attributes.position.count),1));g.push(x)}return mergeGeometries(g)}
 const MAUAO=['#35507a','#b5402f','#5c7f58','#e6e2d6','#7a4a6d','#c98b2f','#2f7f8a','#d86a8a','#8a2f36','#4a5568','#c8bfa8','#3f6a9a'].map(c=>new T.Color(c)),loai=[moi({quan:'#262b38'}),moi({quan:'#3a3f55',dai:1}),moi({quan:'#4a4238',toc:'#bdb8b0'})],X=new T.Matrix4(),an=[];loai.forEach((g,j)=>{const l=NGOI.filter((_,i)=>[0,1,0,1,2,0,1][i%7]===j),m=new T.InstancedMesh(g,mAn,l.length);l.forEach(([x,z,ry],i)=>{const s=.93+R()*.1;X.compose(V(x,.03,z),new T.Quaternion().setFromAxisAngle(V(0,1,0),ry+rr(-.12,.12)),V(s,s,s)).premultiply(FP);m.setMatrixAt(i,X);m.setColorAt(i,MAUAO[(i*5+j*3)%12])});m.computeBoundingSphere();m.receiveShadow=true;nhom.add(m);an.push(m)})
 // --- hai người bưng bát, đi dọc lối giữa
 const gB=mergeGeometries(mau1(()=>{nguoi(0,0,0,{ao:'#c8322a',quan:'#262b38',tay:1,hd:[[-.17,1.02,.36],[.17,1.02,.36]]});box('tron',.42,.02,.3,0,1.06,.42,'#8a5a34');for(const x of[-.1,.1]){limb('tron',V(x,1.07,.42),V(x,1.13,.42),.045,.085,'#f4f4ee',10);limb('tron',V(x,1.122,.42),V(x,1.127,.42),.078,.078,'#c99a56',9)}})),pB=new T.InstancedBufferAttribute(new Float32Array(2),1),mB=new T.InstancedMesh(gB,k.mDi,2);gB.setAttribute('pha',pB);mB.frustumCulled=false;mB.receiveShadow=true;nhom.add(mB);const di=[{u:0,h:1,d:0,v:.95},{u:5.5,h:-1,d:1.2,v:.85}]
 // --- khói: nồi, các bát, siêu nước
 const ng=[[3.3,1.02,1.73,.2,1.3,26],[1.9,.8,2.75,.14,.9,8],[2.35,.75,4.95,.1,.7,7,FM],...NGOI.map(([x,z])=>[x,.64,z,.05,.34,1])],sl=ng.reduce((a,q)=>a+q[5],0),P=new Float32Array(sl*3),A=new Float32Array(sl*3);let n=0;for(const[x,y,z,r,h,c,F]of ng)for(let i=0;i<c;i++){const p=V(x+rr(-r,r),y,z+rr(-r,r)).applyMatrix4(F||FP);P.set([p.x,p.y,p.z],n*3);A.set([R(),h,c>1?rr(.35,.6)*Math.min(1,h):.17],n*3);n++}
 const kg=new T.BufferGeometry();kg.setAttribute('position',new T.BufferAttribute(P,3));kg.setAttribute('a',new T.BufferAttribute(A,3));const mK=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{gio:k.gioU,tl:{value:400},sg:{value:1}},vertexShader:'attribute vec3 a;uniform float gio,tl;varying float v;void main(){float t=fract(a.x+gio*(.22+.12*a.x));vec3 p=position;p.y+=t*a.y;p.x+=sin(gio*.9+a.x*30.)*.12*t*a.y+t*.12*a.y;p.z+=cos(gio*.7+a.x*50.)*.1*t*a.y;v=sin(3.14*t)*(1.-t*.4);vec4 q=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=min(a.z*(.5+t)*tl/max(.4,-q.z),260.);}',fragmentShader:'uniform float sg;varying float v;void main(){float r=length(gl_PointCoord*2.-1.);float g=max(0.,1.-r);gl_FragColor=vec4(vec3(sg),g*g*.34*v);}'}),khoi=new T.Points(kg,mK);khoi.computeBoundingSphere?.();khoi.frustumCulled=false;khoi.renderOrder=6;nhom.add(khoi)
 // --- người có khuôn mặt
 const dung=(p,F,x,z,ry)=>{p.goc.position.copy(V(x,.06,z).applyMatrix4(F));p.ry0=ry+yawF(F);p.goc.rotation.y=p.ry0;p.ryN=null;nhom.add(p.goc);return p}
 const mo=dung(o.nguoi({nu:1,tuoi:2,ao:'phao',mauAo:'#b03a5a',tap:'#f3e3b8',kieu:'bui',tran:.6,khanCo:'#3f8a7a',quan:'#2a2a36',cao:.96}),FT,.95,.12,P2);mo.xoay=.9
 const chu=dung(o.nguoi({tuoi:2,ao:'so',mauAo:'#e9ecec',tap:'#2f62b0',mu:'ket',mauMu:'#e9e4d6',quan:'#2b3040',cao:1}),FP,2.6,1.98,P2);chu.xoay=1.1
 const bac=dung(o.nguoi({tuoi:3,ao:'khoac',mauAo:'#5a6b4a',mauAo2:'#2f3a28',toc:'#cfcac2',khanCo:'#8a3a34',ngoi:'ghe',khom:.1,cao:.97,quan:'#3a3630'}),FP,BAN[BANTA][0],BAN[BANTA][1]+BC,PI);bac.xoay=.5
 N={o,nhom,mo,chu,bac,mB,pB,di,mK,X,ct:null,ctT:0,TEN:[mo,chu,bac]}}
// cử chỉ của mợ Thương: vay, nanh (chống nạnh), xua, dui (dúi quà), cuoi (cười giòn)
const cuChi=(ten,g=2.4)=>{if(!N)return;N.ct=ten;N.ctT=g;if(ten==='vay')N.mo.vay=g;if(ten==='cuoi')N.mo.cuoi=g}
const chayMo=dt=>{const p=N.mo,t=p.t;N.ctT-=dt;if(N.ctT<=0)N.ct=null;const[a,b]=p.tay,c=N.ct;p.cui=0;a.giu=b.giu=c&&c!=='vay'?1:0
 if(c==='xua'){a.ve.set(-.165,.12,.1);b.ve.set(.16+.13*Math.sin(t*11),.3,.36)}else if(c==='dui'){a.ve.set(-.2,.03,.08);b.ve.set(.05,.2,.5);p.cui=.14}else if(c==='cuoi'){a.ve.set(-.04,.1,.2);b.ve.set(.1,.36,.2);p.cui=.05+.035*Math.sin(t*17)}else{a.ve.set(-.165,.12,.1);b.ve.set(.165,.12,.1)}}
return{get N(){return N},cuChi,
 // tuDo: đang đi dạo tự do, được hiện nút việc
 chuan(){if(!N){dungCuc();N.nhom.visible=false}},buoc(dt,tuDo,mo){const C=k.cam.position,xa=Math.hypot(C.x-tamG.x,C.z-tamG.z);if(xa<95&&!N)dungCuc();if(!N){return}N.nhom.visible=xa<100;const v=N.nhom.visible;if(v){for(const p of N.TEN)p.chay(dt);chayMo(dt);N.mK.uniforms.tl.value=k.ren.domElement.height/2/Math.tan(k.cam.fov*PI/360);N.mK.uniforms.sg.value=k.laDem()?.42:1
   N.di.forEach((a,i)=>{const L=6.6;if(a.d>0){a.d-=dt;N.pB.setX(i,-1)}else{a.u+=a.h*a.v*dt;N.pB.setX(i,N.pB.getX(i)<0?0:N.pB.getX(i)+dt*5.2*a.v);if(a.u>L||a.u<0){a.u=Math.max(0,Math.min(L,a.u));a.h*=-1;a.d=1.6}}const q=V(2.3-a.u,.06,1.22+i*.16-.05).applyMatrix4(FP),an=Math.hypot(q.x-C.x,q.z-C.z)<.9?0:1;N.mB.setMatrixAt(i,N.X.compose(q,new T.Quaternion().setFromAxisAngle(V(0,1,0),yawF(FP)+(a.h>0?-P2:P2)),V(an,an,an)))});N.mB.instanceMatrix.needsUpdate=true;N.pB.needsUpdate=true}
  if(hen>0&&(hen-=dt)<=0&&tuDo)k.noi('')
  if(!tuDo){if(cu){cu='';hen=0}return}
  const pT=N.mo.goc.position,lT=Math.hypot(pT.x-C.x,pT.z-C.z),pP=N.chu.goc.position,lP=Math.min(Math.hypot(pP.x-C.x,pP.z-C.z),Math.hypot(FP.elements[12]-C.x,FP.elements[14]-C.z)-3.2)
  if(lT<24&&(vayT-=dt)<0){vayT=6+R()*3;cuChi(lT<9&&R()<.4?'nanh':'vay',2.4);if(lT<14&&goi<=0&&cu!=='pho'&&lT<lP+3&&document.getElementById('goi').classList.contains('an')){goi=45;hen=4;k.noi('Mợ Thương: '+pick(['Cháu ơi, rẽ vào đây với mợ!','Cháu ơi, ra đây mợ bảo!','Vào đây cháu, mợ có kẹo ngon lắm!']))}}goi-=dt
  // nút việc theo quán gần hơn
  const hx=-Math.sin(k.vt().huong),hz=-Math.cos(k.vt().huong),nhin=(p,l)=>l+3*(1-((p.x-C.x)*hx+(p.z-C.z)*hz)/(l||1));let id='';const eT=lT<8.6?nhin(pT,lT):99,eP=lP<7?nhin(pP,lP+.5):99;if(Math.min(eT,eP)<14)id=eT<eP?'tap':'pho'
  if(id){cu=id;k.viec((k.trenXe&&k.trenXe()?'Dừng xe, ':'')+(id==='tap'?(k.trenXe&&k.trenXe()?'ghé mợ Thương':'Ghé mợ Thương'):(k.trenXe&&k.trenXe()?'vào ăn phở':'Vào ăn phở')),()=>{cu='';k.viec('');k.noi('');mo(id==='tap'?13:12)})}else if(cu){cu='';k.viec('')}}}}
