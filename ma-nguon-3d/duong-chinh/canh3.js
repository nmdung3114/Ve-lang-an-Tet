// Tuyến 4: phố Chợ Gạo kéo dài từ sau ngã tư chợ ra quán Phố Mới, khu dân cư mới, Cầu Gạo, ruộng và nghĩa trang bên kia kênh.
// Nhà lặp bằng InstancedMesh theo ô 90 m, một vật liệu một tấm ảnh chung; ở xa tự bị cắt theo tầm nhìn.
import*as D from'./main.js'
const{T,PI,V,at,pt,L,K,box,limb,tube,add,ins,TM,long,nheo,coDo,coTo,hat,hot,dai,tex,sc,M,DAYDIEN,DENDUONG,SHOP,LEN4}=D
import{mauNhaPho,MAU_PHO}from'./nha_pho.js'
export const A4=3000
// dãy ngẫu nhiên riêng để không làm lệch cảnh cũ
let sd=71;const R=()=>(sd=sd*16807%2147483647)/2147483647,rr=(a,b)=>a+(b-a)*R(),pick=a=>a[R()*a.length|0]
// toạ độ trên ảnh vệ tinh Phố Mới (95 điểm ảnh = 100 m) -> thế giới
const W=(x,y)=>[131+(x-250)/.95,-265.6+(y-215)/.95]
const ganS=(x,z)=>{let b=A4,m=1e9;for(let s=A4;s<=A4+LEN4;s+=.5){const p=at(s)[0],d=(p.x-x)**2+(p.z-z)**2;if(d<m){m=d;b=s}}return b}
export const SQ=ganS(...W(648,405)),SC=ganS(...W(835,440)),SN=SQ+9,SM=SC+232 // quán, giữa Cầu Gạo, ngõ vào khu mới, cổng nghĩa trang
export const DQ=6.2,CUOI=A4+LEN4-36
export const laDem=()=>M.den.emissiveIntensity>1
// khung đặt vật ở lề: +x quay ra lòng đường, +z dọc đường (bên phải: theo chiều s tăng); gốc cách tâm đường d
export const khung=(s,d)=>{const[p,t]=at(s),k=d<0?1:-1;return new T.Matrix4().makeBasis(V(-t.z*k,0,t.x*k),V(0,1,0),V(-t.x*k,0,-t.z*k)).setPosition(p.x-t.z*d,0,p.z+t.x*d)}
// ===== tấm ảnh chung: cửa hàng, cửa sổ, tường, mái, biển =====
const HIEU=[['TRÀ SỮA - ĂN VẶT','#e8628f','#fff'],['SỬA XE MÁY','#1f4fa0','#ffe26a'],['TẠP HOÁ','#f2c21c','#b01c1c'],['CẮT TÓC NAM NỮ','#20242c','#7fe0ff'],['NHÀ THUỐC','#157a4c','#fff'],['ĐIỆN NƯỚC','#c8202a','#fff'],['VẬT LIỆU XÂY DỰNG','#d9601c','#fff'],['BÚN CHẢ - PHỞ','#a81e17','#ffe26a'],['BÁNH NGỌT','#fbe6ef','#b0305a'],['THỜI TRANG','#15171a','#ffd9e6'],['MÁY TÍNH - IN ẤN','#1b6f9c','#fff'],['HOA TƯƠI','#3f8a3a','#fffbd0'],['ỐC - NEM CHUA RÁN','#f4f0e2','#b8281f'],['GIẶT LÀ','#2a87b8','#fff'],['KÍNH MẮT','#f6f8fa','#1d4fa0'],['THỂ HÌNH','#26282e','#ffcf3a'],['ẢNH CƯỚI','#5a2a7a','#ffe0f0'],['SỮA CHUA - CHÈ','#fff3d0','#9a4a1a'],['ĐỒ GỖ','#6a3a1e','#ffe0a8'],['NƯỚC MÍA','#4f9a34','#fff']]
const ANH=tex(2048,1024,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h)
 const o=(i,j,f)=>{c.save();c.beginPath();c.rect(i*256,j*256,256,256);c.clip();c.translate(i*256,j*256);f();c.restore()},nen=(a,b)=>{const g=c.createLinearGradient(0,0,0,256);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,256,256)},vien=m=>{c.strokeStyle=m;c.lineWidth=9;c.strokeRect(4,4,248,252)}
 const ke=(n,mau)=>{for(let j=0;j<n;j++){const y=54+j*(190/n);c.fillStyle='#8a6a48';c.fillRect(10,y,236,4);let x=14;while(x<232){const a=8+R()*16,b=14+R()*(150/n);c.fillStyle=`hsl(${pick(mau)},${50+R()*35}%,${45+R()*28}%)`;c.fillRect(x,y-b,a,b);x+=a+2+R()*4}}}
 // cửa xếp, cửa cuốn, tạp hoá, quán kính, cửa gỗ, quần áo, quán ăn, cửa cuốn dán chữ
 o(0,0,()=>{nen('#6f8f7c','#5a7565');for(let i=0;i<20;i++){c.fillStyle='#00000040';c.fillRect(i*13,0,4,256);c.strokeStyle='#ffffff50';c.lineWidth=2;for(const y of[50,130,210]){c.beginPath();c.moveTo(i*13,y-20);c.lineTo(i*13+13,y+20);c.moveTo(i*13+13,y-20);c.lineTo(i*13,y+20);c.stroke()}}vien('#3c4a42')})
 const cuon=(a,b)=>{nen(a,b);for(let y=0;y<256;y+=11){c.fillStyle='#0000002e';c.fillRect(0,y,256,3);c.fillStyle='#ffffff30';c.fillRect(0,y+4,256,2)}vien('#6a7076')}
 o(1,0,()=>cuon('#aeb6ba','#8d969b'))
 o(2,0,()=>{nen('#ffeec4','#c79a5c');ke(4,[2,14,40,48,120,205,340]);c.fillStyle='#7a5230';c.fillRect(30,186,130,70);vien('#4a3a2c')})
 o(3,0,()=>{nen('#ffdf9c','#a8642c');for(let i=0;i<5;i++){c.fillStyle='#fff6d8';c.beginPath();c.arc(30+i*49,44,9,0,7);c.fill();c.fillStyle='#5a3a22';c.fillRect(29+i*49,0,2,36)}for(let i=0;i<4;i++){const x=22+i*56;c.fillStyle='#4a2c1c';c.fillRect(x,190,42,6);c.fillRect(x+18,196,6,44);c.fillStyle=pick(['#b8303a','#2f5fa0','#e8e2d2','#3f7a4a']);c.beginPath();c.arc(x+10,164,9,0,7);c.fill();c.fillRect(x+1,172,19,22)}c.fillStyle='#ffffff22';c.beginPath();c.moveTo(60,0);c.lineTo(130,0);c.lineTo(30,256);c.lineTo(-40,256);c.fill();c.fillStyle='#3a2a20';c.fillRect(125,0,6,256);vien('#3a2a20')})
 o(4,0,()=>{nen('#d9d0b8','#b5a98c');for(const[x,w1]of[[18,56],[86,84],[182,56]]){c.fillStyle='#4f7f78';const y=x===86?36:60,b=x===86?256:190;c.fillRect(x,y,w1,b-y);c.fillStyle='#0003';for(let q=y+8;q<b-8;q+=11)c.fillRect(x+6,q,w1-12,4);c.fillRect(x+w1/2-2,y,4,b-y)}})
 o(5,0,()=>{nen('#fff2dc','#d0a878');c.fillStyle='#555';c.fillRect(8,58,240,4);for(let i=0;i<13;i++){c.fillStyle=pick(['#c22a3a','#e8e0d0','#2f4a7a','#e0a0b0','#3a3a42','#5f8a5a','#d99a3a']);c.beginPath();c.moveTo(12+i*18,64);c.lineTo(28+i*18,64);c.lineTo(31+i*18,130+R()*24);c.lineTo(9+i*18,134+R()*20);c.fill()}for(const x of[56,190]){c.fillStyle='#e8c8a8';c.beginPath();c.arc(x,158,9,0,7);c.fill();c.fillStyle=pick(['#c2203a','#e6a02a']);c.fillRect(x-14,168,28,60)}c.fillStyle='#5a4a3c';c.fillRect(125,0,6,256);vien('#5a4a3c')})
 o(6,0,()=>{nen('#ffe6b0','#b87840');c.fillStyle='#c8cdd0';c.fillRect(12,130,90,80);c.fillStyle='#fff8';c.fillRect(16,96,82,34);for(let i=0;i<4;i++){c.fillStyle='#b8281f';c.fillRect(120+(i%2)*62,166+(i>>1)*42,48,7);c.fillStyle='#2f6fae';c.fillRect(122+(i%2)*62,186+(i>>1)*42,14,16);c.fillRect(150+(i%2)*62,186+(i>>1)*42,14,16)}c.fillStyle='#fff';c.fillRect(130,26,100,56);c.fillStyle='#b8281f';for(let i=0;i<4;i++)c.fillRect(138,34+i*12,40+R()*40,5);vien('#6a4a30')})
 o(7,0,()=>{cuon('#7fa08c','#668573');c.fillStyle='#d6201c';c.save();c.translate(128,120);c.rotate(PI/4);c.fillRect(-42,-42,84,84);c.restore();c.fillStyle='#ffe25a';c.font='700 34px "Noto Serif",serif';c.textAlign='center';c.textBaseline='middle';c.fillText('Tết',128,122)})
 // cửa sổ: chớp gỗ, kính tối, kính sáng đèn, cửa ban công
 const cs=(x,w1,y,h1,f)=>{c.fillStyle='#e9e2d0';c.fillRect(x-6,y-6,w1+12,h1+12);f(x,w1,y,h1)},chop=m=>(x,w1,y,h1)=>{c.fillStyle=m;c.fillRect(x,y,w1,h1);c.fillStyle='#0004';for(let q=y+6;q<y+h1-6;q+=9)c.fillRect(x+5,q,w1-10,3);c.fillRect(x+w1/2-2,y,4,h1)},kinh=(a,b)=>(x,w1,y,h1)=>{const g=c.createLinearGradient(0,y,0,y+h1);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(x,y,w1,h1);c.fillStyle='#4a3a30';c.fillRect(x+w1/2-2,y,4,h1);c.fillRect(x,y+h1*.3,w1,3)}
 o(0,1,()=>{cs(26,76,60,140,chop('#7b5236'));cs(154,76,60,140,chop('#7b5236'))});o(1,1,()=>{cs(26,76,60,140,kinh('#53636c','#2f3a42'));cs(150,84,40,214,kinh('#53636c','#2f3a42'))});o(2,1,()=>{cs(26,76,60,140,kinh('#ffe2a0','#e8a860'));cs(150,84,40,214,kinh('#ffdc94','#d89a50'))});o(3,1,()=>{cs(60,136,44,210,chop('#5f7f8a'))})
 const van=(n,a,k)=>{for(let i=0;i<n;i++){const v=a+R()*k|0;c.fillStyle=`rgba(${v},${v-4},${v-14},.28)`;c.fillRect(R()*256,R()*256,2+R()*9,2+R()*7)}},chay=(n,m)=>{for(let i=0;i<n;i++){const x=R()*256,l=40+R()*170,q=c.createLinearGradient(0,0,0,l);q.addColorStop(0,`rgba(70,64,54,${m*R()})`);q.addColorStop(1,'rgba(70,64,54,0)');c.fillStyle=q;c.fillRect(x,0,2+R()*12,l)}const g=c.createLinearGradient(0,256,0,200);g.addColorStop(0,`rgba(90,82,64,${m*1.4})`);g.addColorStop(1,'rgba(90,82,64,0)');c.fillStyle=g;c.fillRect(0,200,256,56)}
 o(4,1,()=>{c.fillStyle='#f3efe6';c.fillRect(0,0,256,256);van(500,200,50);chay(12,.16)});o(5,1,()=>{c.fillStyle='#dcd5c4';c.fillRect(0,0,256,256);van(1100,130,100);chay(34,.4)})
 o(6,1,()=>{c.fillStyle='#6a3a2a';c.fillRect(0,0,256,256);for(let j=0;j<12;j++)for(let i=-1;i<12;i++){const v=R()*50-25|0;c.fillStyle=`rgb(${182+v},${98+v},${72+v})`;c.fillRect(i*23+(j%2)*11+1,j*21.4,21,18)}});o(7,1,()=>{for(let i=0;i<256;i++){const v=200+44*Math.sin(i/256*16*2*PI);c.fillStyle=`rgb(${v},${v},${v})`;c.fillRect(i,0,1,256)}van(60,90,60)})
 HIEU.forEach(([t,a,b],i)=>{const x=(i%4)*512,y=512+(i>>2)*102;c.fillStyle=a;c.fillRect(x,y,512,102);c.strokeStyle=b;c.lineWidth=5;c.strokeRect(x+7,y+7,498,88);c.fillStyle=b;c.textAlign='center';c.textBaseline='middle';let f=62;do{c.font=`800 ${f}px "Noto Sans",sans-serif`;f-=3}while(c.measureText(t).width>455);c.fillText(t,x+256,y+54)})
 c.fillStyle='#fff';c.fillRect(2032,1008,16,16)});ANH.anisotropy=4
const o256=(i,j,m=5)=>[i*256+m,j*256+m,256-2*m,256-2*m],CUA=i=>o256(i,0,1),SO=i=>o256(i,1,1),VOI=o256(4,1),CU=o256(5,1),NGOI=o256(6,1),TON=o256(7,1),TRANG=[2036,1012,8,8],BIEN=[1,513,510,100]
// vật liệu chung: kt = (tự sáng khi tối, nhuộm màu nhà, là biển hiệu)
export const uDem={value:0};export const mPho=new T.MeshStandardMaterial({vertexColors:true,map:ANH,roughness:.86});mPho.onBeforeCompile=s=>{s.uniforms.uDem=uDem;s.vertexShader='attribute vec3 kt;\n#ifdef USE_INSTANCING\nattribute vec2 bo;\n#endif\nvarying float vS;\n'+s.vertexShader.replace('#include <uv_vertex>','#include <uv_vertex>\nvS=kt.x;\n#ifdef USE_INSTANCING\nvMapUv+=kt.z*bo;\n#endif').replace('#include <color_vertex>','vColor=color;\n#ifdef USE_INSTANCING_COLOR\nvColor*=mix(vec3(1.),instanceColor,kt.y);\n#endif');s.fragmentShader='uniform float uDem;varying float vS;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*vS*uDem;')}
// gom mặt phẳng: mỗi mặt lấy một vùng ảnh
export class Gom{constructor(){this.p=[];this.n=[];this.c=[];this.u=[];this.k=[]}
 mat(P,r,m='#fff',f=[0,0,0]){const a=V(...P[0]),n=V(...P[1]).sub(a).cross(V(...P[3]).sub(a)).normalize(),q=new T.Color(m),u=[[r[0],r[1]+r[3]],[r[0]+r[2],r[1]+r[3]],[r[0]+r[2],r[1]],[r[0],r[1]]];for(const i of[0,1,2,0,2,3]){this.p.push(...P[i]);this.n.push(n.x,n.y,n.z);this.c.push(q.r,q.g,q.b);this.u.push(u[i][0]/2048,1-u[i][1]/1024);this.k.push(...f)}return this}
 // khối hộp, bo = các mặt bỏ: t (trước +x) s (sau) p (+z) q (-z) n (trên) d (dưới)
 hop(x0,x1,y0,y1,z0,z1,r=TRANG,m='#fff',f,bo='d'){const h=(k,P)=>bo.includes(k)||this.mat(P,r,m,f);h('t',[[x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1]]);h('s',[[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0]]);h('p',[[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]]);h('q',[[x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0]]);h('n',[[x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0]]);h('d',[[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1]]);return this}
 // tấm đứng ở mặt tiền
 tam(x,y0,y1,z0,z1,r,m,f){return this.mat([[x,y0,z1],[x,y0,z0],[x,y1,z0],[x,y1,z1]],r,m,f)}
 lan(x,y,z0,z1,m){this.hop(x-.05,x+.05,y+.78,y+.86,z0,z1,TRANG,m);const n=Math.round((z1-z0)/.42);for(let i=0;i<=n;i++){const z=z0+(z1-z0)*i/n;this.hop(x-.03,x+.03,y,y+.78,z-.035,z+.035,TRANG,m,undefined,'dns')}return this}
 xong(){const g=new T.BufferGeometry();for(const[t,a,n]of[['position',this.p,3],['normal',this.n,3],['color',this.c,3],['uv',this.u,2],['kt',this.k,3]])g.setAttribute(t,new T.Float32BufferAttribute(a,n));return g}}
const TN=[0,1,0],BI=[.75,0,1]
// mẫu nhà: w rộng, d sâu, tg tầng, c kiểu cửa, s cửa sổ, hiên, biển, mái
const mauNha=(w,d,tg,c,s,o={})=>{const g=new Gom(),h=3.3,H=o.cao||tg*h,W2=w/2-.03,wl=o.cu?CU:VOI;g.hop(-d,0,0,H,-W2,W2,wl,'#fff',TN,'d'+(o.mai?'n':''));g.hop(-d-.01,.015,0,.34,-W2-.01,W2+.01,CU,'#8d877b',undefined,'dns')
 g.tam(.05,.02,2.62,-W2*.86,W2*.86,CUA(c),'#fff',[2,3,5,6].includes(c)?[1,0,0]:[0,0,0]);g.hop(0,.09,2.62,2.74,-W2*.9,W2*.9,TRANG,'#5a5048',undefined,'s')
 for(let t=1;t<tg;t++){const y=t*h;g.hop(0,1.1,y-.07,y+.07,-W2,W2,TRANG,'#d8d0be',undefined,'s');g.lan(1.03,y+.07,-W2+.05,W2-.05,o.lan||'#ece6d8');const q=Array.isArray(s)?s[t-1]:s;g.tam(.03,y+.05,y+3,-W2*.92,W2*.92,SO(q),'#fff',q===2?[.8,0,0]:[0,0,0])}
 if(o.mai){const e=.45,z=W2+.2,n=1.7,m='#fff';g.mat([[e,H-.05,z],[e,H-.05,-z],[-d/2,H+n,-z],[-d/2,H+n,z]],NGOI,m);g.mat([[-d-e,H-.05,-z],[-d-e,H-.05,z],[-d/2,H+n,z],[-d/2,H+n,-z]],NGOI,m);for(const k of[1,-1]){const a=[-d,H,k*W2],b=[0,H,k*W2],t=[-d/2,H+n-.08,k*W2];g.mat(k>0?[a,b,t,t]:[b,a,t,t],wl,'#fff',TN)}}
 else{g.hop(-.14,.02,H,H+.62,-W2,W2,wl,'#fff',TN);if(o.bon){g.hop(-4.4,-2.8,H,H+.5,-.7,.7,TRANG,'#8d969c');g.hop(-4.3,-2.9,H+.5,H+1.5,-.55,.55,TRANG,'#c9ced2')}}
 if(o.hien){const y=2.95;g.mat([[1.75,y-.3,W2],[1.75,y-.3,-W2],[.05,y+.12,-W2],[.05,y+.12,W2]],TON,o.hien);g.mat([[.05,y+.1,W2],[.05,y+.1,-W2],[1.75,y-.32,-W2],[1.75,y-.32,W2]],TON,'#777');g.tam(1.76,y-.62,y-.3,-W2,W2,TON,o.hien);for(const k of[-1,1])g.hop(1.66,1.72,0,y-.3,k*(W2-.1)-.03,k*(W2-.1)+.03,TRANG,'#9aa0a4',undefined,'dn')}
 if(o.bien){const x=o.hien?1.79:.14,y=o.hien?2.72:2.86;g.hop(x-.1,x,y,y+.86,-W2*.88,W2*.88,TRANG,'#444',undefined,'t');g.tam(x+.005,y,y+.86,-W2*.88,W2*.88,BIEN,'#fff',BI)}
 return g.xong()}
// mộ thấp xây gạch, bia trống
const mauMo=k=>{const g=new Gom();g.hop(-1.05,1.05,0,.22,-.62,.62,CU,'#b9b4a8');g.hop(-.92,.75,.22,.52,-.46,.46,k?CU:TRANG,'#fff',TN);k?g.hop(-.8,.6,.52,.68,-.32,.32,TRANG,'#fff',TN):0;g.hop(-1,-.86,.22,1.15,-.38,.38,TRANG,'#d8d4c8');g.hop(-1.03,-.83,1.15,1.24,-.45,.45,TRANG,k?'#a04a38':'#8d9599');g.hop(.82,.98,.22,.4,-.09,.09,TRANG,'#c9b48a');return g.xong()}
const MAU=[
 [6.4,mauNha(6.4,11,2,2,2,{hien:'#3f6fa8',bien:1,bon:1}),1],[6,mauNha(6,12,3,3,[0,2],{bien:1})],[6.8,mauNha(6.8,9,1,4,0,{cu:1,mai:1})],[6.2,mauNha(6.2,11,2,0,0,{hien:'#a8443a',lan:'#e9c9a8'}),1],[6,mauNha(6,12,3,7,[1,1],{bon:1})],[6.6,mauNha(6.6,10,1,6,0,{cu:1,hien:'#3c7a64',bien:1,cao:3.6}),1],[6.2,mauNha(6.2,10,2,5,1,{hien:'#5a6a78',bien:1,mai:1}),1],[5.6,mauNha(5.6,14,3,1,[2,3],{lan:'#3a4048'})],[1,mauMo(0)],[1,mauMo(1)]]
// nhà mặt phố nhiều chi tiết: mỗi kiểu cũ có hai mẫu mới cùng bề ngang; hàng nhà phía sau vẫn dùng mẫu gọn
const BIEN_THE={};for(const k in MAU_PHO)BIEN_THE[k]=MAU_PHO[k].map(q=>{const c=MAU[k],i=MAU.length;MAU.push([c[0],mauNhaPho(Gom,c[0],q.tg>2?12:10.5,q),q.hien?1:0]);return i})
let dem_=0
const DAT=new Map(),mau=l=>l.map(c=>new T.Color(c)),MN=mau(['#efe7d2','#f1eee6','#efd99a','#e6b9a6','#a9bccb','#a8cdbf','#e7c79a','#dfe3e3','#cfe0c0']),MMO=mau(['#d8d4c8','#c4ccd0','#d9c8b0','#b9c4b4','#e0dcd2'])
let hi=0;const COB=[0,1,5,6,...[0,1,5,6].flatMap(k=>BIEN_THE[k])]
const datNha=(m,mt,c)=>{const e=mt.elements,k=m+'|'+Math.floor(e[12]/90)+'|'+Math.floor(e[14]/90);DAT.has(k)||DAT.set(k,[]);const b=COB.includes(m)?hi++%HIEU.length:0;DAT.get(k).push([mt,c||pick(MN),(b%4)*.25,-(b>>2)*102/1024])}
const nhaPho=(s,m0,S,lui=6.1)=>{const m=BIEN_THE[m0][(dem_++*5+(dem_>>2))%2],mt=khung(s,S*lui),h=MAU[m][2];datNha(m,mt);if(R()<.75)K(mt,Math.floor(s/60),()=>{const z=MAU[m][0]*.3;for(const q of R()<.5?[-z,z]:[z])long(V(h?1.5:.75,2.5,q),.9);if(R()<.45)coTo(.2,2.5,-MAU[m][0]/2+.2,1)});if(COB.includes(m)&&R()<.4)SHOP.push(V(1.5,2.2,0).applyMatrix4(mt))}
const day=(a,b,S,ds,bt=1)=>{for(let s=a;;){const m=pick(ds),w=MAU[m][0];if(s+w>b)break;if(R()<bt)nhaPho(s+w/2,m,S);s+=w+.02}}
const E=SC-19 // mép kênh phía làng
// ===== mặt đường, vỉa hè =====
dai(-3.7,3.7,.018,A4-.5,A4+LEN4,'nhua','#f2f2f2');for(let s=A4+3;s<A4+LEN4;s+=6)L(s,()=>box('tron',.13,.012,2.4,0,.026,0,'#d9b44a'))
dai(-5.9,-3.7,.06,A4-.5,E,'via','#e9e4d8');dai(3.7,6.1,.06,A4-.5,SN-3.4,'via','#e9e4d8');dai(3.7,5.9,.06,SN+3.4,E,'via','#e9e4d8')
// ngõ vào khu mới, đường nội khu
const ngo=(d0,d1,s,w=3.1,k='nhua',c='#ececec')=>{for(let d=d0;d<d1;d+=30){const e=Math.min(d1,d+30),a=pt(s-w,d,.012),b=pt(s+w,d,.012),q=pt(s+w,e,.012),f=pt(s-w,e,.012),g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([a,b,q,a,q,f].flatMap(p=>[p.x,p.y,p.z]),3));K(new T.Matrix4(),Math.floor(s/60),()=>add(k,g,c))}};ngo(3.6,190,SN);ngo(30,150,SN+62)
dai(33,38.5,.01,SQ-34,SC-34,'nhua','#e8e8e8');dai(84,89,.01,SQ-34,SC-34,'nhua','#e8e8e8')
// ===== hai dãy nhà =====
const HANG=[0,1,3,5,6,6,0,4,2,7]
day(A4+1,SQ-120,-1,HANG);day(A4+1,SQ-10,1,HANG);day(SQ-120,E-14,-1,[0,1,3,4,5,6,7,2],.93);day(SN+3.8,E-16,1,[1,4,7,0,3],.66)
// hàng nhà sau
for(let s=A4+30;s<SQ-20;s+=9){if(R()<.85)datNha(pick([2,3,4,6]),khung(s,-(27+rr(-2,3))));if(R()<.85)datNha(pick([2,3,2,6]),khung(s,27+rr(-2,3)));if(R()<.7)datNha(pick([2,3,2]),khung(s+3,42+rr(-3,3)))}
for(const[d,q]of[[42,1],[62,-1],[93,1],[112,-1]])for(let s=SQ-30;s<SC-40;s+=6.3)if(Math.abs(s-SN)>7&&Math.abs(s-SN-62)>7&&R()<.5){const m=khung(s,d);if(q<0)m.multiply(new T.Matrix4().makeRotationY(PI));datNha(pick([4,7,1,3]),m)}
// bãi cỏ các lô còn trống, mương xanh sau dãy bắc
dai(20,33,-.012,SN+4,E,'co','#b9d088');dai(38.5,84,-.014,SQ-34,E-10,'co','#aac67c');dai(-46,-40,.0,A4+20,E-8,'co','#a9c47a');dai(-64,-46,-.006,A4+20,E-8,'nuoc','#4d6a52');dai(-72,-64,.0,A4+20,E-8,'co','#a9c47a');dai(-190,-72,-.012,A4+60,E-8,'lua','#ffffff')
// kênh và hồ cho bản đồ
window.NUOC_MOI=()=>[...(window.AO_THEM||[]),[...TAY.slice(1,4),...DONG.slice(1,4).reverse()].map(p=>({x:p[0],z:p[1]}))]
// ===== cây =====
const cay=(k,s,d,z=1)=>ins('cay_'+k,TM(pt(s,d),rr(0,7),[z,z*rr(.92,1.1),z]))
for(const[s,d]of[[SN+4.6,4.9],[SN+26,4.9],[SN+48,4.9],[SN+72,4.9],[SQ-34,-4.9],[SQ-78,4.9],[SQ-14,-4.9],[SQ+22,-4.9],[SQ+58,-4.9],[E-14,5],[E-13,-5]])cay(pick(['nho','bang','nho']),s,d,rr(.62,.82))
for(const[a,b]of[[9,9],[8,14],[9,-9.5],[8,-15]])cay('xoai',E-a,b,1.05);for(let i=0;i<18;i++)cay(pick(['xoai','nho','bang']),rr(SN+8,E-6),rr(22,31),rr(.7,1));for(let s=A4+26;s<E-10;s+=17)cay(pick(['lon','xoai','nho']),s+rr(-3,3),-rr(40.5,45),rr(.7,1))
for(let q=26;q<150;q+=19)for(const k of[-4.6,4.6])cay('nho',SN+k,q,.75)
// ===== nền đất phía đông, kênh lớn, hồ hạt đậu =====
const c4=[[975,0],[880,330],[835,440],[770,610],[690,830]].map(p=>W(...p)),ben=q=>c4.map((p,i)=>{const a=c4[Math.max(0,i-1)],b=c4[Math.min(4,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]);return[p[0]+(b[1]-a[1])/l*q,p[1]-(b[0]-a[0])/l*q]}),TAY=ben(-13.5),DONG=ben(13.5)
{const hinh=P=>new T.Shape(P.map(p=>new T.Vector2(p[0],-p[1]))),g=new T.ShapeGeometry([hinh([[430,-491],...TAY,[430,382]]),hinh([DONG[0],[1500,-491],[1500,382],DONG[4],DONG[3],DONG[2],DONG[1]])]),P=g.attributes.position,u=g.attributes.uv;for(let i=0;i<P.count;i++)u.setXY(i,P.getX(i)/5,P.getY(i)/5);const m=new T.Mesh(g,new T.MeshStandardMaterial({map:M.dat.map,roughness:1}));m.rotation.x=-PI/2;m.position.y=-.03;m.receiveShadow=true;sc.add(m)
 for(const[P,q]of[[TAY,1],[DONG,-1]])for(let i=0;i<4;i++){const a=P[i],b=P[i+1],n=8,l=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=(b[1]-a[1])/l*q*1.6,nz=-(b[0]-a[0])/l*q*1.6;for(let j=0;j<n;j++){const k=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],e=k(j/n),f=k((j+1)/n),h=new T.BufferGeometry();h.setAttribute('position',new T.Float32BufferAttribute([e[0],0,e[1],f[0],0,f[1],f[0]+nx,-2,f[1]+nz,e[0],0,e[1],f[0]+nx,-2,f[1]+nz,e[0]+nx,-2,e[1]+nz],3));K(new T.Matrix4(),'k'+i+(q>0?'t':'d')+(j>>2),()=>add('cu',h,'#a39d8e'))}}}
// nước kênh: soi vệt đèn trên cầu và trong phố
export const DENCAU=[];const uN={gio:{value:0},den:{value:[...Array(8)].map(()=>V(0,-50,0))},dem:uDem,sm:{value:new T.Color()}}
const mNuoc=new T.ShaderMaterial({side:2,uniforms:uN,vertexShader:'varying vec3 w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}',fragmentShader:`uniform float gio,dem;uniform vec3 den[8],sm;varying vec3 w;float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec3 v=normalize(w-cameraPosition);vec2 p=w.xz;float t=gio*.5;vec3 N=normalize(vec3((n(p*.9+t)-.5)*.10+(n(p*3.1-t*1.4)-.5)*.10,1.,(n(p*.8-t)-.5)*.10+(n(p*2.7+t*1.7)-.5)*.10));vec3 r=reflect(v,N);float f=.12+.88*pow(1.-max(-v.y,0.),4.);vec3 troi=mix(mix(vec3(.40,.44,.42),vec3(.24,.32,.40),clamp(r.y*2.,0.,1.)),mix(vec3(.05,.05,.09),vec3(.012,.018,.05),clamp(r.y*2.,0.,1.)),dem);vec3 c=mix(mix(vec3(.16,.19,.12),vec3(.006,.012,.014),dem),troi,f);
if(dem>.5)for(int i=0;i<8;i++){vec3 l=den[i]-w;float d=length(l);l/=d;float g=max(dot(r,l),0.);c+=mix(vec3(1.,.62,.25),vec3(1.,.85,.6),float(i%2))*pow(g,260.)*2.4*min(1.,30./d);}
c=mix(c,sm,smoothstep(30.,170.,distance(w,cameraPosition)));gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});{const g=new T.BufferGeometry(),P=[];for(let i=0;i<4;i++){const a=TAY[i],b=TAY[i+1],c=DONG[i],d=DONG[i+1];for(const p of[a,b,d,a,d,c])P.push(p[0],-1.55,p[1])}g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.computeVertexNormals();g.computeBoundingSphere();const m=new T.Mesh(g,mNuoc);m.onBeforeRender=()=>{uDem.value=laDem()?1:0;uN.gio.value=performance.now()/1000%1000;sc.fog&&uN.sm.value.copy(sc.fog.color)};sc.add(m)}
// hồ nhỏ hình hạt đậu trong khu mới
export const HO=W(608,536)
{const c=HO,P=[[-7,-27],[6,-28],[14,-17],[13,-3],[17,10],[13,25],[1,29],[-11,23],[-13,8],[-7,-5],[-13,-17]].map(p=>V(c[0]+p[0],0,c[1]+p[1])),cv=new T.CatmullRomCurve3(P,true),l=cv.getPoints(46),s=new T.ShapeGeometry(new T.Shape(l.map(p=>new T.Vector2(p.x,-p.z)))).rotateX(-PI/2).translate(0,.02,0);K(new T.Matrix4(),'ho',()=>{add('nuoc',s,'#3f6a4c');add('cu',new T.TubeGeometry(cv,60,.32,5,true),'#cfc8b8')});for(let i=0;i<11;i++)ins('cay_nho',TM(P[i].clone().sub(V(c[0],0,c[1])).multiplyScalar(1.28).add(V(c[0],0,c[1])),i,.85));DENDUONG.push(V(c[0]+14,5,c[1]-18))}
// ===== CẦU GẠO: mặt bê tông, lan can, trụ, cột đèn =====
{L(SC,()=>{box('via',10.4,.5,36,0,-.26,0,'#bdb6a6');for(const z of[-6.5,6.5]){box('cu',9.4,.5,1.1,0,-.7,z,'#a59f90');for(const x of[-3.6,0,3.6])limb('cu',V(x,-2.6,z),V(x,-.6,z),.36,.36,'#9a9484',9)}})
 for(const S of[-1,1])L(SC,()=>{const x=S*5;box('via',1.1,.2,36,S*4.4,.09,0,'#d8d2c4');for(const y of[.62,1.02])limb('kim',V(x,y,-17.6),V(x,y,17.6),.045,.045,'#e8eef0',7);for(let i=0;i<=12;i++){const z=-17.6+i*35.2/12;box('tuong',.2,1.15,.2,x,.6,z,i%2?'#e8eef0':'#3f7fae')}for(const z of[-17.8,17.8]){box('da',.5,1.7,.5,x,.85,z,'#c9c2b2');box('da',.62,.12,.62,x,1.74,z,'#a8302a')}
  for(const z of S<0?[-11,11]:[-2]){limb('kim',V(x,0,z),V(x,4.6,z),.06,.045,'#5a646c',7);tube('kim',[V(x,4.6,z),V(x-S*.3,5,z),V(x-S*.9,5.02,z)],.03,'#5a646c',8,5);box('den',.42,.09,.2,x-S*1,4.97,z,hot('#ffdca0',2.2));const p=V(x-S*1,4.9,z).applyMatrix4(L.cur);DENDUONG.push(p);DENCAU.push(p)}
  hat(Array.from({length:13},(_,i)=>V(x,1.2-.16*(i%2),-17.6+i*35.2/12)),['#ffd34a','#ff8a4a','#ffd34a'],80,1.5)})}
export const bang=(t,nen,chu)=>{const m=tex(512,128,(c,w,h)=>{c.fillStyle=nen;c.fillRect(0,0,w,h);c.strokeStyle=chu;c.lineWidth=6;c.strokeRect(9,9,w-18,h-18);c.fillStyle=chu;c.textAlign='center';c.textBaseline='middle';let f=74;do{c.font=`800 ${f}px "Noto Sans",sans-serif`;f-=3}while(c.measureText(t).width>w-60);c.fillText(t,w/2,h/2+4)});return new T.MeshStandardMaterial({map:m,roughness:.6,emissive:0xffffff,emissiveMap:m,emissiveIntensity:.3})}
{const m=bang('CẦU GẠO','#1c4f8f','#fff');for(const q of[-1,1])L(SC,()=>{const x=-q*5.3,z=q*18.7;limb('kim',V(x,0,z),V(x,2.9,z),.05,.05,'#9aa0a4',6);const o=new T.Mesh(new T.PlaneGeometry(1.9,.48),m);o.applyMatrix4(L.cur.clone().multiply(new T.Matrix4().makeRotationY(q>0?0:PI).setPosition(x,2.6,z+q*.07)));sc.add(o)})}
// đèn dọc bờ kè hai phía cầu, soi xuống nước
for(const[a,b,t]of[[2,3,.13],[2,3,.24],[2,3,.35],[2,3,.47],[2,1,.2],[2,1,.38]]){const x=TAY[a][0]+(TAY[b][0]-TAY[a][0])*t-1.2,z=TAY[a][1]+(TAY[b][1]-TAY[a][1])*t;K(new T.Matrix4(),'bk'+b,()=>{limb('kim',V(x,0,z),V(x,3.6,z),.05,.04,'#5a646c',6);add('den',new T.SphereGeometry(.17,9,7).translate(x,3.72,z),hot('#ffdca0',2.4))});DENCAU.unshift(V(x,3.7,z))}
for(let i=0;i<8;i++)uN.den.value[i].copy(DENCAU[i])
// ===== ruộng bên kia kênh =====
const F=SC+19;for(const S of[-1,1])S<0?(dai(-5.6,-3.7,0,F,A4+LEN4,'co','#b9d088'),dai(-150,-6.4,-.012,F+4,A4+LEN4,'lua','#fff')):(dai(3.7,5.6,0,F,A4+LEN4,'co','#b9d088'),dai(6.4,150,-.012,F+4,SM-46,'lua','#fff'),dai(6.4,14,-.012,SM-46,A4+LEN4,'lua','#fff'),dai(14,112,-.006,SM-46,SM+46,'co','#a3b87c'),dai(112,150,-.012,SM-46,SM+46,'lua','#fff'),dai(14,150,-.012,SM+46,A4+LEN4,'lua','#fff'))
datNha(5,khung(F+9,-9));datNha(3,khung(F+17,-9));for(let s=F+8;s<A4+LEN4;s+=17)for(const S of[-1,1])if((S>0||s>F+26)&&!(S>0&&Math.abs(s-SM)<9))cay(pick(['nho','bang','nho']),s,S*6.1,.9)
for(let i=0;i<170;i++)ins('ma',TM(pt(rr(F+3,SM+60),(R()<.5?-1:1)*rr(5,6.2)),R()*6,rr(.9,1.9)))
for(let i=0;i<30;i++)cay(pick(['lon','xoai']),rr(F,A4+LEN4),(R()<.5?-1:1)*rr(118,145),rr(.9,1.2))
// ===== NGHĨA TRANG THÔN QUẢ LINH: cổng nhỏ, hàng mộ thấp giữa ruộng, nhìn từ đường; bia để trống =====
{const m=khung(SM,14),kh=Math.floor(SM/60);K(m,kh,()=>{for(const z of[-2.3,2.3]){box('cu',.6,3,.6,0,1.5,z,'#c9c2ae');box('cu',.8,.16,.8,0,3.05,z,'#a04a38')}box('cu',.4,.6,5.2,0,3.25,0,'#c9c2ae');box('ngoi',1.2,.16,6,0,3.66,0,'#94523f');for(const S of[-1,1])box('cu',.24,.9,42,0,.45,S*23.4,'#b5ae9c')
  for(const S of[-1,1])box('cu',96,.8,.24,-48,.4,S*44.4,'#b5ae9c')})
 const o=new T.Mesh(new T.PlaneGeometry(4.2,.52),bang('NGHĨA TRANG QUẢ LINH','#e9e2cc','#7a2a20'));o.applyMatrix4(m.clone().multiply(new T.Matrix4().makeRotationY(PI/2).setPosition(.22,3.25,0)));sc.add(o)
 ngo(3.6,104,SM,1.6,'via','#d8d2c2')
 for(let d=24;d<106;d+=4.6)for(let z=-41;z<42;z+=3.1){if(Math.abs(z)<3.4||R()<.2)continue;const q=khung(SM+z+rr(-.2,.2),d);q.multiply(new T.Matrix4().makeRotationY(rr(-.05,.05)));datNha(R()<.6?8:9,q,pick(MMO))}
 for(const[d,z]of[[20,-8],[20,8],[46,-22],[52,25],[80,-30],[84,18],[104,-6],[70,3.2],[40,40],[98,38],[60,-40]])cay(pick(['nho','lon','phuong']),SM+z,d,rr(.8,1.05))}
// ===== điện, đèn đường, cờ, xe dựng, đào quất =====
{const X=[];for(let s=A4+22;s<E;s+=34)X.push(s);X.forEach(s=>L(s,()=>{limb('cu',V(-5.4,0,0),V(-5.4,8.4,0),.17,.12,'#a9a59b',8);box('kim',.09,.1,1.3,-5.4,7.9,0,'#77736a');box('kim',1.5,.1,.09,-5.4,7.5,0,'#77736a')}));for(let i=0;i<X.length-1;i++)for(let k=0;k<6;k++){const y=k<4?7.95:rr(5.8,7.2),q=k<4?-.55+k*.37:0,P=[];for(let j=0;j<=10;j++){const t=j/10,p=pt(X[i]+(X[i+1]-X[i])*t,-5.4+q);p.y=y-4*t*(1-t)*(k<4?.35:.6);P.push(p)}DAYDIEN.push([Math.floor(X[i]/60),P])}
 for(let s=A4+12,i=0;s<SM+30;s+=s>F+20?62:30,i++){if(Math.abs(s-SC)<24)continue;const d=(i%2?1:-1)*5.3;if(d>0&&(Math.abs(s-SQ)<11||Math.abs(s-SN)<5))continue;L(s,()=>{const S=Math.sign(d);limb('kim',V(d,0,0),V(d,6,0),.07,.05,'#8b9ba5',7);tube('kim',[V(d,6,0),V(d-S*.4,6.95,0),V(d-S*1.3,6.9,0)],.035,'#8b9ba5',8,4);box('den',.4,.04,.16,d-S*1.4,6.82,0,hot('#fff2d8',2));DENDUONG.push(V(d-S*1.4,6.6,0).applyMatrix4(L.cur))})}
 let k=0;for(let s=A4+4;s<E-6;s+=s<A4+110?8:13)if(Math.abs(s-SN)>4&&Math.abs(s-SQ)>5)L(s,()=>{const a=V(-5.7,6,rr(-.8,.8)),b=V(5.7,6,rr(-.8,.8));k++%3?coDo(a,b,.65,13,.42):nheo(a,b,.7,20)})
 for(let s=A4+6;s<E-10;s+=7.3)for(const S of[-1,1]){if(S>0&&Math.abs(s-SQ)<14)continue;const q=R(),m=khung(s,S*4.8);if(q<.45)for(let i=0;i<pick([1,2,2,3]);i++)xeDung(m,0,i*.8);else if(q<.6)K(m,Math.floor(s/60),()=>(q<.52?D.quat:D.dao)(0,0,rr(.9,1.2)))}}
function xeDung(m,x,z,c=['#b3242a','#23262b','#2c4a86','#d8d8d4','#6a6a68']){ins('xedung',Object.assign(TM(V(x,.05,z),PI/2+rr(-.16,.16)).premultiply(m),{mau:new T.Color(pick(c))}))}
// xe khách đỗ trước quán
for(const z of[-9.7,-4.7,-4,-3.3,-2.6,1.6])xeDung(khung(SQ,DQ),1.35,z,['#b3242a','#e8e4da','#2c4a86','#e3a0b4','#3a3d42'])
// ===== dựng InstancedMesh =====
for(const[k,l]of DAT){const m=+k.split('|')[0],s=MAU[m][1],g=new T.BufferGeometry();for(const a in s.attributes)g.setAttribute(a,s.attributes[a]);const b=new Float32Array(l.length*2),n=new T.InstancedMesh(g,mPho,l.length);l.forEach(([x,c,u,v],i)=>{n.setMatrixAt(i,x);n.setColorAt(i,c);b[i*2]=u;b[i*2+1]=v});g.setAttribute('bo',new T.InstancedBufferAttribute(b,2));n.computeBoundingSphere();n.castShadow=n.receiveShadow=true;n.onBeforeRender=()=>{uDem.value=laDem()?1:0};sc.add(n)}DAT.clear()
// ===== đi lại: đường, cầu, ngõ, và hai tầng quán. Toạ độ quán: x dương ra đường, z dọc đường =====
export const YT=3.72 // cao sân tầng hai
const kep=(x,a,b)=>Math.max(a,Math.min(b,x))
// ô đi được [x0,x1,z0,z1]: tầng một (hè, cửa, trong nhà, cửa hông, vườn, cổng vườn, chân thang) và tầng hai (thang, chiếu nghỉ, cửa, lối giữa, trước, sau)
const O1=[[.45,99,-99,99],[-.7,.6,-1.75,-.35],[-10.6,-.5,-1.3,1.2],[-10.5,-9.5,-6,-1.2],[-12.4,-.5,-8.4,-5.7],[-.7,.6,-8.2,-5.9],[-2.5,-.9,-6,-4.3],[-5.8,-2.4,-5.25,-4.3]],O2=[[-9.7,-5.1,-5.25,-4.3],[-11,-9.6,-5.25,-4.3],[-11,-9.7,-4.6,.5],[-12.3,-.5,-.75,.75],[-1,-.5,-3,3],[-12.6,-11.4,-3,3]]
let cu=null,tg=0,nen=0
export const nenCao=()=>nen
export const datTang=t=>{tg=t;cu=null}
const trong=(x,z)=>(tg?O2:O1).some(o=>x>=o[0]&&x<=o[1]&&z>=o[2]&&z<=o[3])
export const gioi=(s,d)=>{const z=s-SQ,x=DQ-d
 if(z>-14&&z<4.8&&x<6.5){if(cu&&Math.hypot(x-cu[0],z-cu[1])>2.5)cu=null
  if(!cu){if(!trong(x,z)){if(tg&&x>.4||!tg){tg=0;cu=[Math.max(x,.5),z]}else{cu=[-11.8,0]}}else cu=[x,z]}
  let[a,b]=cu;if(trong(x,z)){a=x;b=z}else if(trong(x,b))a=x;else if(trong(a,z))b=z;cu=[a,b]
  if(b>-5.5&&b<-4.2&&a<-2.4&&a>-9.7){tg=a<-5.45?1:0;nen=YT*kep((-2.5-a)/7.1,0,1)}else nen=tg?YT:0
  return[SQ+b,DQ-a,DQ-a]}
 cu=null;tg=0;nen=0
 if(x<.3&&Math.abs(s-SN)<4)return[kep(s,SN-2.7,SN+2.7),-5,60]
 const cau=Math.abs(s-SC)<19;return[s,cau?-4.55:-5.2,Math.abs(s-SN)<2.7?60:cau?4.55:s>SC?5:5.2]}
// tên từng quãng và nơi để tới
export const DIA4=[[A4,'Phố Chợ Gạo'],[SQ-22,'Quán Phố Mới'],[SQ+22,'Khu dân cư mới'],[SC-40,'Cầu Gạo'],[SC+30,'Ruộng bên Cầu Gạo'],[SM-40,'Nghĩa trang Quả Linh']],NOI4=[['Quán Phố Mới',SQ-13,-1.5,-38],['Cầu Gạo',SC-24,0,0],['Nghĩa trang Quả Linh',SM-16,1,-46]]
