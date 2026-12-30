// Bộ bài tự vẽ cho bàn sâm lốc: nền giấy điệp, hình người kiểu tranh gỗ đơn giản, lưng bài mặt trống sao tám cánh.
// Một tấm ảnh chung 8 cột x 7 hàng, ô 0..51 là mặt bài, ô 52 là lưng
import*as D from'./main.js'
import{TEN_HANG,laDo}from'./sam_loc_luat.js'
const{T,PI,V}=D
export const OW=160,OH=224,COT=8,HANG=7,LUNG=52
export const TEN_CHAT=['bích','tép','rô','cơ']
const DO='#c3211b',DEN='#1c2430',GIAY='#fdf6e4'
let tam=null

// vẽ một chất bài ở (x,y), nửa cao r
const veChat=(g,c,x,y,r,mau)=>{
  g.save();g.translate(x,y);g.scale(r,r);g.fillStyle=mau;g.beginPath()
  if(c===2){g.moveTo(0,-1);g.quadraticCurveTo(.28,-.35,.74,0);g.quadraticCurveTo(.28,.35,0,1);g.quadraticCurveTo(-.28,.35,-.74,0);g.quadraticCurveTo(-.28,-.35,0,-1)}
  else if(c===3||c===0){
    if(c===0)g.scale(1,-1)
    const d=c===0?.12:0
    g.moveTo(0,.95-d*2);g.bezierCurveTo(-.45,.5,-.98,.2,-.92,-.32);g.bezierCurveTo(-.86,-.92,-.14,-.96,0,-.42);g.bezierCurveTo(.14,-.96,.86,-.92,.92,-.32);g.bezierCurveTo(.98,.2,.45,.5,0,.95-d*2)
    if(c===0){g.fill();g.beginPath();g.moveTo(-.07,-.3);g.quadraticCurveTo(-.08,-.75,-.4,-.96);g.lineTo(.4,-.96);g.quadraticCurveTo(.08,-.75,.07,-.3)}
  }else{
    for(const[a,b]of[[0,-.5],[-.48,.12],[.48,.12]]){g.moveTo(a+.45,b);g.arc(a,b,.45,0,7)}
    g.moveTo(-.12,0);g.lineTo(.12,0);g.quadraticCurveTo(.1,.7,.4,.96);g.lineTo(-.4,.96);g.quadraticCurveTo(-.1,.7,-.12,0)
  }
  g.fill();g.restore()
}
// hình người nửa thân: 0 cậu đội khăn xếp (J), 1 cô vấn khăn (Q), 2 cụ đội mũ, râu dài (K)
const veNguoi=(g,k,mau,phu)=>{
  const da='#f4cfa6',net=(f,m,w=3)=>{g.beginPath();f();if(m){g.fillStyle=m;g.fill()}g.lineWidth=w;g.strokeStyle='#33201a';g.stroke()}
  g.save();g.translate(88,132);g.lineJoin='round'
  // áo và vạt chéo
  net(()=>{g.moveTo(-50,66);g.quadraticCurveTo(-52,10,-20,2);g.lineTo(20,2);g.quadraticCurveTo(52,10,50,66);g.closePath()},mau)
  net(()=>{g.moveTo(-12,2);g.lineTo(6,30);g.lineTo(-4,66);g.lineTo(18,66);g.lineTo(22,26);g.lineTo(12,2);g.closePath()},phu)
  // cổ, mặt
  net(()=>{g.rect(-9,-10,18,16)},da);net(()=>{g.ellipse(0,-32,25,29,0,0,7)},da)
  if(k===1){net(()=>{g.ellipse(0,-48,31,17,0,PI,0);g.quadraticCurveTo(30,-26,24,-24);g.quadraticCurveTo(22,-46,0,-48);g.quadraticCurveTo(-22,-46,-24,-24);g.quadraticCurveTo(-30,-26,-31,-48)},'#241a1c');net(()=>{g.ellipse(0,-57,31,10,0,0,7)},phu)}
  if(k===0){net(()=>{g.moveTo(-28,-44);g.quadraticCurveTo(0,-54,28,-44);g.lineTo(26,-62);g.quadraticCurveTo(0,-72,-26,-62);g.closePath()},mau);g.lineWidth=2;for(const y of[-50,-56]){g.beginPath();g.moveTo(-26,y);g.quadraticCurveTo(0,y-9,26,y);g.stroke()}}
  if(k===2){net(()=>{g.moveTo(-32,-44);g.lineTo(32,-44);g.lineTo(26,-60);g.lineTo(12,-60);g.lineTo(9,-78);g.lineTo(-9,-78);g.lineTo(-12,-60);g.lineTo(-26,-60);g.closePath()},phu);net(()=>{g.arc(0,-60,5,0,7)},mau,2)
    net(()=>{g.moveTo(-15,-14);g.quadraticCurveTo(0,-8,15,-14);g.quadraticCurveTo(12,18,0,34);g.quadraticCurveTo(-12,18,-15,-14)},'#ece6da');for(const s of[-1,1])net(()=>{g.moveTo(0,-19);g.quadraticCurveTo(s*10,-22,s*17,-13)},null,4)}
  // mắt, má, miệng
  g.fillStyle='#33201a';for(const s of[-1,1]){g.beginPath();g.ellipse(s*9,-33,2.6,3.4,0,0,7);g.fill();g.beginPath();g.lineWidth=2.4;g.moveTo(s*4,-41);g.quadraticCurveTo(s*10,-44,s*15,-40);g.stroke()}
  g.fillStyle='#e2604455';for(const s of[-1,1]){g.beginPath();g.arc(s*15,-24,5,0,7);g.fill()}
  if(k<2){g.fillStyle='#b8281f';g.beginPath();g.ellipse(0,-17,6,2.6,0,0,7);g.fill()}
  g.restore()
}
// cánh sen quanh chất bài lớn, dùng cho lá A và lá 2
const veSen=(g,x,y,r,n,mau)=>{g.save();g.translate(x,y);g.lineWidth=2.5;g.strokeStyle=mau;for(let i=0;i<n;i++){g.save();g.rotate(i*2*PI/n);g.beginPath();g.moveTo(0,-r*.62);g.quadraticCurveTo(r*.3,-r*.8,0,-r);g.quadraticCurveTo(-r*.3,-r*.8,0,-r*.62);g.stroke();g.restore()}g.beginPath();g.arc(0,0,r*.6,0,7);g.stroke();g.restore()}
const veO=(g,l)=>{
  const tron=(m,x,y,w,h,r)=>{g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=m;g.fill()}
  if(l===LUNG){
    tron('#fff3d6',0,0,OW,OH,14);tron('#8f1c1a',7,7,OW-14,OH-14,10)
    g.save();g.translate(OW/2,OH/2);g.strokeStyle='#e8b85a';g.lineWidth=2.5
    for(const r of[62,54,38]){g.beginPath();g.arc(0,0,r,0,7);g.stroke()}
    for(let i=0;i<24;i++){g.save();g.rotate(i*PI/12);g.beginPath();g.moveTo(-4,-41);g.lineTo(0,-51);g.lineTo(4,-41);g.stroke();g.restore()}
    g.fillStyle='#e8b85a';g.beginPath();for(let i=0;i<16;i++){const a=i*PI/8,r=i%2?12:34;g.lineTo(r*Math.sin(a),-r*Math.cos(a))}g.fill()
    for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1]]){g.beginPath();g.arc(a*54,b*86,15,0,7);g.stroke();g.beginPath();g.arc(a*54,b*86,7,0,7);g.fill()}
    g.restore();return
  }
  const r=l>>2,c=l&3,mau=laDo(l)?DO:DEN,ten=TEN_HANG[r]
  tron(GIAY,0,0,OW,OH,14);g.lineWidth=3;g.strokeStyle=r===12?'#d9a02a':'#cdbf9e';g.beginPath();g.roundRect(2,2,OW-4,OH-4,12);g.stroke()
  if(r>=8&&r<=10)veNguoi(g,r-8,mau,laDo(l)?'#e8b03a':'#4d8a7c')
  else if(r>=11){veSen(g,96,138,58,r===12?12:8,r===12?'#d9a02a':mau+'88');veChat(g,c,96,138,r===12?27:30,mau)}
  else veChat(g,c,98,142,46,mau)
  // chỉ số góc: to để nhìn rõ khi bài xếp chồng lên nhau
  g.fillStyle=mau;g.textAlign='center';g.textBaseline='alphabetic';g.font='900 '+(r===7?50:58)+'px "Noto Sans",system-ui,sans-serif'
  if(r===7){g.save();g.translate(31,56);g.scale(.8,1);g.fillText(ten,0,0);g.restore()}else g.fillText(ten,29,56)
  veChat(g,c,29,82,17,mau)
}
// tấm ảnh chung của cả bộ bài (dựng một lần)
export const tamBai=()=>{
  if(tam)return tam
  tam=document.createElement('canvas');tam.width=OW*COT;tam.height=OH*HANG
  const g=tam.getContext('2d')
  for(let l=0;l<=LUNG;l++){g.save();g.translate(l%COT*OW,(l/COT|0)*OH);veO(g,l);g.restore()}
  return tam
}
// chép một lá ra canvas nhỏ để xếp trên tay
export const veLa=(cv,l)=>{cv.width=OW;cv.height=OH;cv.getContext('2d').drawImage(tamBai(),l%COT*OW,(l/COT|0)*OH,OW,OH,0,0,OW,OH)}

// ===== 52 lá bài trong cảnh 3D, vẽ một lần. Lá nằm ngửa: mặt hướng +y, đầu lá hướng -z =====
export const RONG=.112,DAI=RONG*OH/OW
export const taoBaiCanh=()=>{
  const t=new T.CanvasTexture(tamBai());t.colorSpace=T.SRGBColorSpace;t.anisotropy=4
  const hinh=new T.Shape(),w=RONG/2,h=DAI/2,r=.009
  hinh.moveTo(-w+r,-h);hinh.lineTo(w-r,-h);hinh.quadraticCurveTo(w,-h,w,-h+r);hinh.lineTo(w,h-r);hinh.quadraticCurveTo(w,h,w-r,h);hinh.lineTo(-w+r,h);hinh.quadraticCurveTo(-w,h,-w,h-r);hinh.lineTo(-w,-h+r);hinh.quadraticCurveTo(-w,-h,-w+r,-h)
  const mat=new T.ShapeGeometry(hinh,2),uv=mat.attributes.uv,p=mat.attributes.position
  for(let i=0;i<uv.count;i++)uv.setXY(i,p.getX(i)/RONG+.5,p.getY(i)/DAI+.5)
  const lung=mat.clone();lung.rotateY(PI);mat.rotateX(-PI/2).translate(0,.0004,0);lung.rotateX(-PI/2)
  for(const[g,x]of[[mat,0],[lung,1]])g.setAttribute('lung',new T.Float32BufferAttribute(new Float32Array(p.count).fill(x),1))
  const g=D.mergeGeometries([mat,lung]),o=new T.InstancedBufferAttribute(new Float32Array(Array.from({length:52},(_,i)=>i)),1);g.setAttribute('o',o)
  const m=new T.MeshStandardMaterial({map:t,emissive:0xffffff,emissiveMap:t,emissiveIntensity:.05,roughness:.7,color:0xd6d2c8})
  m.onBeforeCompile=s=>{s.vertexShader='attribute float o,lung;\n'+s.vertexShader.replace('#include <uv_vertex>',`#include <uv_vertex>
    float oc=mix(o,${LUNG}.,lung);vMapUv=vec2((mod(oc,${COT}.)+uv.x)/${COT}.,1.-(floor(oc/${COT}.)+1.-uv.y)/${HANG}.);vEmissiveMapUv=vMapUv;`)}
  const b=new T.InstancedMesh(g,m,52);b.frustumCulled=false;b.castShadow=false;b.receiveShadow=true;b.instanceMatrix.setUsage(T.DynamicDrawUsage)
  for(let i=0;i<52;i++)b.setColorAt(i,new T.Color(1,1,1))
  // trạng thái từng lá: đi từ (p0,q0) tới (p1,q1) trong g giây sau khi chờ tre giây
  const L=Array.from({length:52},()=>({p:V(0,-9,0),q:new T.Quaternion(),s:0,p0:V(0,0,0),q0:new T.Quaternion(),s0:0,p1:V(0,-9,0),q1:new T.Quaternion(),s1:0,t:1,g:1,tre:0,cong:0,c:1}))
  const X=new T.Matrix4(),S=V(1,1,1),C=new T.Color()
  b.L=L
  b.dat=(i,p,q,s=1,c=1)=>{const a=L[i];a.p.copy(p);a.q.copy(q);a.s=a.s1=s;a.p1.copy(p);a.q1.copy(q);a.t=1;a.tre=0;a.c=c}
  b.toi=(i,p,q,{g=.4,tre=0,cong=.06,s=1,c=1}={})=>{const a=L[i];a.p0.copy(a.p);a.q0.copy(a.q);a.s0=a.s;a.p1.copy(p);a.q1.copy(q);a.s1=s;a.t=0;a.g=g;a.tre=tre;a.cong=cong;a.c=c}
  b.an=()=>{for(const a of L){a.s=a.s1=0;a.t=1}}
  b.buoc=dt=>{for(let i=0;i<52;i++){const a=L[i];if(a.t<1){if(a.tre>0)a.tre-=dt;else{a.t=Math.min(1,a.t+dt/a.g);const u=a.t,e=u*u*(3-2*u);a.p.lerpVectors(a.p0,a.p1,e);a.p.y+=a.cong*Math.sin(PI*u);a.q.slerpQuaternions(a.q0,a.q1,e);a.s=a.s0+(a.s1-a.s0)*e}}
    S.setScalar(Math.max(.0001,a.s));b.setMatrixAt(i,X.compose(a.p,a.q,S));b.setColorAt(i,C.setScalar(a.c))}b.instanceMatrix.needsUpdate=true;b.instanceColor.needsUpdate=true}
  b.an();b.buoc(0);return b
}
