// Ao, mương dọc đường làng: khoét mặt đất thật, dựng kè, nối vào mặt nước chung; thêm mặt đường, vỉa hè đúng màu ảnh.
import*as D from'./main.js'
import*as DK from'./dang_ky.js'
import{gieo,N,ng,chon,NHE}from'./van_nha.js'
const{T,V,M,pt,WY,B,add,sc,ins}=D

// thêm một vùng nước: danh sách [s,d] đi vòng quanh; mau là màu kè
const moi=[]
export const themNuoc=(P,mau='#8f897b',k='cu')=>{
  const H=P.map(([s,d])=>pt(s,d));moi.push(H)
  D.setKho(Math.max(0,Math.floor(P[0][0]/60)))
  // mặt trong của kè
  const n=H.length,tam=H.reduce((a,b)=>a.add(b),V(0,0,0)).multiplyScalar(1/n)
  for(let i=0;i<n;i++){const a=H[i],b=H[(i+1)%n],g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([a.x,WY-.4,a.z,b.x,WY-.4,b.z,b.x,.06,b.z,a.x,WY-.4,a.z,b.x,.06,b.z,a.x,.06,a.z],3))
    const l=a.distanceTo(b)/3;g.setAttribute('uv',new T.Float32BufferAttribute([0,0,l,0,l,.4,0,0,l,.4,0,.4],2));add(k,g,mau,1);void tam}
}
// ghép vào mặt đất và mặt gương; gọi một lần sau khi khai hết ao
export const xongNuoc=()=>{
  window.NUOC.push(...moi)
  const s2=P=>P.map(p=>new T.Vector2(p.x,-p.z)),o=sc.children.find(o=>o.isMesh&&o.geometry.type==='ShapeGeometry'&&o.material.map===M.dat.map)
  // khoét thêm vào nền đang có, giữ nguyên sông và các ao cuối làng đã khoét ở main.js
  const nen=[].concat(o.geometry.parameters.shapes)[0];for(const P of moi)nen.holes.push(new T.Path(s2(P)))
  const g=new T.ShapeGeometry(nen),p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/5,p.getY(i)/5)
  o.geometry.dispose();o.geometry=g
  window.GUONG=new T.ShapeGeometry(window.NUOC.map(P=>new T.Shape(s2(P))))
  for(const P of moi)DK.NUOC.push({hinh:P.map(p=>[p.x,p.z])})
}
// một lá nổi có khe, trả hình học
const laNoi=(x,z,r)=>new T.CircleGeometry(r,NHE?7:10,.3,5.7).rotateX(-Math.PI/2).rotateY(ng(0,6)).translate(x,WY+.03+N()*.02,z)
// thả bèo, súng thành mảng quanh (s,d); kieu 'sen' có lá cao và hoa
export const thaBeo=(s,d,rs,rd,n,kieu='sung')=>{
  D.setKho(Math.max(0,Math.floor(s/60)))
  for(let i=0;i<n;i++){const a=N()*6.28,r=Math.sqrt(N()),p=pt(s+rs*r*Math.cos(a),d+rd*r*Math.sin(a))
    if(kieu==='beo')add('tron',laNoi(p.x,p.z,ng(.1,.2)),chon(['#7ba04a','#8db25a','#5f8a3c','#6b9446']))
    else if(kieu==='sung')add('tron',laNoi(p.x,p.z,ng(.13,.36)),chon(['#4f7a45','#5f8a4c','#43683d','#769a58']))
    else{// sen: lá tròn trũng đứng trên cọng, thỉnh thoảng có hoa hồng
      const h=ng(.25,.95),q=ng(.26,.46),g=new T.ConeGeometry(q,.12,NHE?7:9,1,true).rotateX(Math.PI).rotateZ(ng(-.25,.25)).translate(p.x,WY+h,p.z);add('tron',g,chon(['#5f9450','#74a860','#4d7f45','#88b56a']))
      if(N()<.5)add('tron',new T.CylinderGeometry(.012,.014,h,3,1,true).translate(p.x,WY+h/2,p.z),'#5d7f45')
      if(N()<.07){for(let j=0;j<5;j++)add('tron',new T.SphereGeometry(.08,5,4).scale(.6,1.4,.6).translate(p.x+.07*Math.cos(j*1.26),WY+h+.3,p.z+.07*Math.sin(j*1.26)),'#e885a8')}}}
}
// ----- mặt đường nhựa cũ: xám đều, vá mờ, vệt nước, vệt bánh xe, cát dạt hai mép -----
{
  const W=1024,k=NHE?.75:1,c=document.createElement('canvas');c.width=W*k;c.height=W*k;const x=c.getContext('2d');x.scale(k,k);gieo(515)
  x.fillStyle='#77787a';x.fillRect(0,0,W,W)
  const lap=(px,py,ve)=>{for(const a of[-W,0,W])for(const b of[-W,0,W]){x.save();x.translate(px+a,py+b);ve();x.restore()}}
  for(let i=0;i<70;i++){const r=ng(30,150),t=chon(['70,70,70','132,131,128','104,104,102','64,63,60']),al=ng(.05,.16),sx=ng(.5,1.6);lap(N()*W,N()*W,()=>{x.scale(sx,1);const g=x.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,`rgba(${t},${al})`);g.addColorStop(1,`rgba(${t},0)`);x.fillStyle=g;x.fillRect(-r,-r,2*r,2*r)})}
  for(let i=0;i<52000;i++){const g=ng(66,150)|0;x.fillStyle=`rgba(${g},${g},${g},.32)`;x.fillRect(N()*W,N()*W,ng(1,3.2),ng(1,3.2))}
  for(let i=0;i<5;i++){const w=ng(60,130),h=ng(50,190),r=ng(-.05,.05);lap(N()*W,N()*W,()=>{x.rotate(r);x.fillStyle='rgba(64,64,66,.13)';x.beginPath();x.roundRect(0,0,w,h,14);x.fill();x.strokeStyle='rgba(44,44,44,.13)';x.lineWidth=2.5;x.stroke()})}
  for(let i=0;i<9;i++){let a=0,b=0;const Q=[[0,0]];for(let j=0;j<13;j++){a+=ng(-22,22);b+=ng(4,34);Q.push([a,b])}lap(N()*W,N()*W,()=>{x.strokeStyle='rgba(52,52,50,.42)';x.lineWidth=1.6;x.beginPath();Q.forEach((q,j)=>j?x.lineTo(...q):x.moveTo(...q));x.stroke()})}
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;M.nhua.map=t
}
// ngả màu vỉa hè từ vàng cát sang xám xi măng như ảnh, chỉ đoạn đường làng
for(let q=-1;q<=12;q++)for(const g of B.get('via|'+q)||[]){const a=g.attributes.color.array;for(let i=0;i<a.length;i+=3){a[i]*=.76;a[i+1]*=.81;a[i+2]*=.92}}
// vạch gờ giảm tốc vàng, nắp cống, vệt cát mép đường
export const matDuong=()=>{
  gieo(808)
  for(const s of[118.5,129.5,640,715])D.L(s,()=>{for(let j=0;j<5;j++)for(let i=0;i<9;i++)if(N()<.93)D.box('tron',.5,.012,.24,-2.1+i*.52,.022,-j*.6,chon(['#b59b55','#a8935a','#bda35c']))})
  for(let s=14;s<730;s+=ng(26,44))D.L(s,()=>{const x=ng(-1.8,1.8);if(N()<.5)add('tron',new T.CircleGeometry(.34,16).rotateX(-Math.PI/2).translate(x,.022,0),'#5c5a56');else D.box('tron',.7,.012,.45,-2.15,.02,0,'#4c4a47')})
  // cát, lá khô, vũng ẩm dạt sát mép vỉa
  for(let s=-10;s<730;s+=2.6)D.L(s,()=>{for(const e of[-1,1])if(N()<.4){const g=new T.CircleGeometry(1,8);g.scale(ng(.08,.22),ng(.5,1.7),1).rotateX(-Math.PI/2).translate(e*ng(2.28,2.44),.019,ng(-1,1));add('tron',g,chon(['#8f8a7c','#86827a','#6f6e6b','#7f7b72']))}if(N()<.5)for(let i=0;i<4;i++)D.box('tron',.09,.01,.05,ng(2.1,4.9)*(N()<.5?-1:1),.062,ng(-1.2,1.2),chon(['#a8763a','#8a5a2c','#7f8a3c','#b8913f']))})
}
void ins
