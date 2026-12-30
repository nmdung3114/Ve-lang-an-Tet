// Cây ven ngòi đúng dáng từng loài: bàng tán tầng, si rễ phụ, xoài nhãn tán dày, phượng tán xoè, sữa thẳng tán; thêm giàn leo và hoa giấy.
import*as D from'./main.js'
import{N,gieo,ng,chon,NHE}from'./van_nha.js'
const{T,V,PI,CAY,MV,mergeGeometries,ins,TM}=D

// tấm chùm lá: lá tối ở dưới, lá sáng ở trên; kieu 'tron' lá bầu, 'dai' lá thuôn, 'kep' lá kép lông chim, 'hoa' chùm hoa
const tamLa=(mau,n,dai,kieu)=>{
  const k=NHE?.75:1,c=document.createElement('canvas');c.width=c.height=256*k
  const x=c.getContext('2d');x.scale(k,k)
  const la=(l,b,m)=>{x.fillStyle=m;x.beginPath();x.moveTo(-l/2,0);x.bezierCurveTo(-l*.2,-b,l*.3,-b*.8,l/2,0);x.bezierCurveTo(l*.3,b*.8,-l*.2,b,-l/2,0);x.fill()}
  for(let i=0;i<n;i++){
    const t=i/n,a=N()*7,r=Math.sqrt(N())*98,m=mau[Math.min(mau.length-1,(t*mau.length*.85+N()*1.4)|0)]
    x.save();x.translate(128+r*Math.cos(a),128+r*Math.sin(a));x.rotate(a+ng(-.8,.8));const l=dai*ng(.75,1.2)
    if(kieu==='kep'){x.strokeStyle=m;x.lineWidth=1.4;x.beginPath();x.moveTo(-l/2,0);x.lineTo(l/2,0);x.stroke();for(let j=0;j<11;j++){const u=-l/2+l*(j+.5)/11,h=l*.2*Math.sin((j+1)/12*PI);x.fillStyle=m;x.fillRect(u-1.8,-h,3.6,h*2)}}
    else if(kieu==='hoa'){for(let j=0;j<3;j++){x.rotate(2.1);x.fillStyle=m;x.beginPath();x.ellipse(l*.3,0,l*.34,l*.26,0,0,7);x.fill()}x.fillStyle='#fff3d0';x.fillRect(-1.5,-1.5,3,3)}
    else{la(l,l*(kieu==='tron'?.36:.2),m);x.strokeStyle='rgba(225,240,170,.28)';x.lineWidth=1.2;x.beginPath();x.moveTo(-l/2,0);x.lineTo(l/2,0);x.stroke()}
    x.restore()
  }
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4
  return new T.MeshStandardMaterial({map:t,alphaTest:.4,side:2,roughness:.8,color:kieu==='hoa'?0xffffff:0xc4ccb8})
}
gieo(4242)
const LA={
  bang:tamLa(['#2f5a24','#3f7630','#56923c','#6fae4a','#86c05a'],62,58,'tron'),
  xoai:tamLa(['#1f3d1b','#2c5526','#3a6b2f','#4b8039','#5f9446'],150,40,'dai'),
  si:tamLa(['#1c3a1c','#274d26','#366330','#467838','#5a8c46'],190,25,'tron'),
  phuong:tamLa(['#4a7434','#5f8c40','#76a34e','#8db55e'],20,130,'kep'),
  sua:tamLa(['#24481f','#356329','#487d36','#5e9445'],110,46,'dai'),
  leo:tamLa(['#2c5525','#3d6f30','#55893d','#6fa14c'],110,34,'tron'),
  giay:tamLa(['#3f6f33','#4c7d3a','#37602d','#5a8a44','#467638','#c9317f','#e0558f'],120,30,'hoa'),
  cam:tamLa(['#4a7434','#c9541d','#e06a28','#ee8a3c'],120,30,'hoa'),
}
// vỏ cây: vân dọc xám nâu
{const c=document.createElement('canvas');c.width=128;c.height=256;const x=c.getContext('2d');x.fillStyle='#8d8272';x.fillRect(0,0,128,256);for(let i=0;i<520;i++){const g=ng(60,175)|0;x.fillStyle=`rgba(${g},${g*.93|0},${g*.82|0},.3)`;x.fillRect(N()*128,N()*256,ng(1,4),ng(8,46))}for(let i=0;i<26;i++){x.fillStyle=chon(['rgba(190,196,180,.35)','rgba(74,92,58,.35)']);x.beginPath();x.ellipse(N()*128,N()*256,ng(4,13),ng(5,18),0,0,7);x.fill()}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;MV.map=t;MV.color.set('#c9bfb0')}

// dựng một mẫu cây: khung cành từ danh sách đoạn, lá rải quanh các cụm [x,y,z,bán kính ngang,bán kính đứng]
const mau=()=>{
  const go=[],la=[]
  const doan=(a,b,r1,r2,n=6)=>{const d=b.clone().sub(a),g=new T.CylinderGeometry(r2,r1,d.length(),n,1,true);g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),d.clone().normalize()));go.push(g.translate((a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2))}
  const rai=(cum,n,co,q)=>{const tong=cum.reduce((s,c)=>s+c[3]*c[3]*(c[4]+.6),0);for(let i=0;i<n;i++){let x=N()*tong,c=cum[0];for(const e of cum){x-=e[3]*e[3]*(e[4]+.6);if(x<=0){c=e;break}}
    const a=N()*2*PI,b=Math.acos(ng(-.75,1)),r=Math.pow(ng(.25,1),.4),p=V(c[0]+c[3]*r*Math.sin(b)*Math.cos(a),c[1]+c[4]*r*Math.cos(b),c[2]+c[3]*r*Math.sin(b)*Math.sin(a)),g=new T.PlaneGeometry(1,1),s=co*ng(.75,1.2)
    g.applyMatrix4(TM(p,N()*7,s,q.phang?ng(-1.95,-1.15):ng(-1.5,.4),ng(-.5,.5)))
    const n0=V(p.x-c[0],(p.y-c[1])*1.2,p.z-c[2]).normalize().lerp(V(p.x*.12,1,p.z*.12),.42).normalize(),m=g.attributes.normal;for(let j=0;j<4;j++)m.setXYZ(j,n0.x,n0.y,n0.z);la.push(g)}}
  const xong=()=>{for(let i=la.length-1;i>0;i--){const j=N()*(i+1)|0,t=la[i];la[i]=la[j];la[j]=t}return[mergeGeometries(la),mergeGeometries(go.map(g=>g.toNonIndexed()))]}
  return{go,doan,rai,xong}
}
const vq=(a,r,y)=>V(Math.cos(a)*r,y,Math.sin(a)*r)
// bàng: thân thẳng, cành toả ngang từng tầng, lá to
const bang=()=>{const m=mau(),cum=[];m.doan(V(0,-.3,0),V(.08,2.6,.04),.24,.19,8);m.doan(V(.08,2.6,.04),V(0,6.6,0),.19,.07)
  for(const[y,r,n]of[[3.2,3.1,6],[4.6,2.6,5],[5.8,1.8,4],[6.8,.8,2]])for(let i=0;i<n;i++){const a=i/n*2*PI+y*1.7+ng(-.3,.3),k=r*ng(.72,1),e=vq(a,k,y+.35);m.doan(V(0,y-.35,0),e,.075,.02,4);cum.push([e.x*.86,e.y+.12,e.z*.86,r*.42,.26],[e.x*.45,e.y+.05,e.z*.45,r*.36,.24])}
  m.rai(cum,250,1.25,{phang:1});return m.xong()}
// si: gốc bè, thân bện nhiều rễ, tán rộng dày, rễ phụ rủ thành rèm
const si=()=>{const m=mau(),cum=[];for(let i=0;i<7;i++){const a=i*.9;m.doan(vq(a,.62,-.3),vq(a+.5,.2,2.5),.16,.1,5)}m.doan(V(0,-.3,0),V(0,2.7,0),.34,.27,8)
  for(let i=0;i<10;i++){const a=i/10*2*PI+ng(-.2,.2),r=ng(2.6,4.2),g=vq(a,r*.45,ng(3.6,4.6)),e=vq(a,r,ng(4.6,6.6));m.doan(V(0,2.5,0),g,.17,.1,5);m.doan(g,e,.1,.03,4);cum.push([e.x*.95,e.y+.2,e.z*.95,1.5,1],[g.x,g.y+1.6,g.z,1.5,1.1])
    for(let j=0;j<(NHE?5:9);j++){const t=ng(.25,1),p=g.clone().lerp(e,t).add(V(ng(-.5,.5),0,ng(-.5,.5))),l=ng(.7,2.5);m.doan(V(p.x,p.y,p.z),V(p.x+ng(-.06,.06),p.y-l,p.z+ng(-.06,.06)),.018,.006,3)}
    if(i%4===0)m.doan(g.clone(),V(g.x*1.05,-.2,g.z*1.05),.045,.07,5)}
  cum.push([0,7.2,0,2.2,1]);m.rai(cum,560,1.25,{});return m.xong()}
// tán tròn dày: xoài, nhãn, cây lớn
const tron=(H,r,n,than,co)=>{const m=mau(),cum=[],b=H*.03;const g0=V(ng(-.15,.15),H*than,ng(-.15,.15));m.doan(V(0,-.3,0),V(.06,H*than*.5,0),b*1.35,b,8);m.doan(V(.06,H*than*.5,0),g0,b,b*.85,7);const k=r>4?11:8
  for(let i=0;i<k;i++){const a=i/k*2*PI+ng(-.3,.3),t=i%3===2,q=t?ng(.2,.45):ng(.6,.85),y=H*(t?ng(.8,.9):ng(.52,.72)),e=vq(a,r*q,y),g=g0.clone().lerp(e,.5).add(V(0,-H*.03,0));m.doan(g0,g,b*.48,b*.28,5);m.doan(g,e,b*.28,b*.09,4);cum.push([e.x,e.y+.1,e.z,r*.4,r*.32])}
  cum.push([0,H*.84,0,r*.45,r*.32]);m.rai(cum,n,co,{});return m.xong()}
// phượng: chẽ cành thấp, tán xoè rộng thưa
const phuong=()=>{const m=mau(),cum=[],g=V(.1,2.1,0);m.doan(V(0,-.3,0),g,.25,.19,8);for(let i=0;i<9;i++){const a=i/9*2*PI+ng(-.25,.25),r=ng(3,5.4),h=vq(a,r*.42,ng(3.9,4.7)),e=vq(a,r,ng(5.5,6.6));m.doan(g,h,.13,.085,5);m.doan(h,e,.085,.025,4);const f=vq(a+.35,r*.7,ng(6,7));m.doan(h,f,.06,.02,4);cum.push([e.x*.95,e.y+.1,e.z*.95,1.35,.3],[f.x,f.y+.15,f.z,1.3,.32],[h.x*1.4,6.5,h.z*1.4,1.1,.3])}m.rai(cum,270,1.55,{phang:1});return m.xong()}
// sữa: thân cao thẳng, tán ba bốn tầng thu dần
const sua=()=>{const m=mau(),cum=[];m.doan(V(0,-.3,0),V(.05,3.4,0),.2,.15,8);m.doan(V(.05,3.4,0),V(0,9.6,0),.15,.05);for(const[y,r]of[[3.9,2.3],[5.5,2.2],[7.1,1.8],[8.6,1.2]])for(let i=0;i<5;i++){const a=i/5*2*PI+y,e=vq(a,r*ng(.7,1),y+.7);m.doan(V(0,y-.2,0),e,.06,.02,4);cum.push([e.x*.85,e.y,e.z*.85,r*.42,.5])}cum.push([0,9.7,0,.8,.6]);m.rai(cum,330,1.1,{});return m.xong()}
// tấm dây leo 2 x 2 m buông trên tường, mặt quay +x, gốc ở giữa mép dưới
const leo=()=>{const m=mau();for(let i=0;i<6;i++)m.doan(V(.03,0,ng(-.9,.9)),V(.05,ng(1.2,2),ng(-.9,.9)),.014,.008,3);const c=[];for(let i=0;i<9;i++)c.push([.12,ng(.3,1.9),ng(-.85,.85),.45,.4]);m.rai(c,64,.62,{});return m.xong()}
// bụi hoa giấy trùm đầu cổng: gốc ở tâm khối hoa
const giay=()=>{const m=mau(),c=[];for(let i=0;i<8;i++){const a=i*.8;m.doan(V(0,-.8,0),V(Math.cos(a)*.9,ng(-.3,.7),Math.sin(a)*1.3),.03,.012,3);c.push([Math.cos(a)*.75,ng(-.35,.6),Math.sin(a)*1.25,.6,.5])}m.rai(c,120,.7,{});return m.xong()}
const bui=()=>{const m=mau(),c=[];for(let i=0;i<6;i++){const a=i*1.05,e=vq(a,ng(.3,.7),ng(.6,1.3));m.doan(V(0,-.1,0),e,.035,.012,3);c.push([e.x,e.y,e.z,.5,.42])}m.rai(c,64,.8,{});return m.xong()}
gieo(99)
Object.assign(CAY,{bang:[bang(),LA.bang],si:[si(),LA.si],xoai:[tron(6.4,2.9,340,.3,1.2),LA.xoai],lon:[tron(9.2,4.6,620,.3,1.42),LA.xoai],phuong:[phuong(),LA.phuong],sua:[sua(),LA.sua],nho:[tron(4.4,1.8,150,.36,.95),LA.bang],bui:[bui(),LA.leo],leo:[leo(),LA.leo],hoagiay:[giay(),LA.giay],hoacam:[giay(),LA.cam]})
// đặt một mảng leo hoặc bụi hoa trong khung đang dựng: x,y,u như của nhà
export const datCay=(k,x,y,u,s=1,q=0)=>ins('cay_'+k,TM(V(x,y,-u),q,Array.isArray(s)?s:[s,s,s]).premultiply(D.L.cur))
