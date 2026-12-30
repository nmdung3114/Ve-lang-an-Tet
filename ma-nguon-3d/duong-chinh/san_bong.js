// Khu sân bóng đối diện ủy ban: sân cỏ nhân tạo, khoảng đất rộng, sân khấu, người chơi và người xem.
// Khung toạ độ riêng F: gốc ở tim đường s=1391, +x đi xa khỏi đường, +z ngược chiều s (về phía đồng lúa).
import * as D from './main.js'
import'./thap_huong.js'
import{gheNhua,voiMuc}from'./do_vat.js'
import{Khoi,mMin}from'./c3_chung.js'
import{taoTran,H,W,GON,CAO,LE}from'./san_tran.js'
const{T,PI,V,at,tex,TM,ins,I,K,mau1,mergeGeometries,limb,ball,box,add,tube,vong,nheo,coDo,led}=D
const NHE=D.Q.has('dt')||matchMedia('(pointer:coarse)').matches;let hg=77;const r0=()=>(hg=hg*16807%2147483647)/2147483647,rg=(a,b)=>a+(b-a)*r0(),ch=a=>a[r0()*a.length|0]
const COZ=[-17,-14.6,-12.2,12.2,14.6,17] // cờ dựng hai bên sân khấu
// giữa sân bóng đo trên ve-tinh-8: s=1391, cách tim đường 48 m; giữa sân khấu dựng trên khoảng đất trống phía tây sân
export const S0=1391,XC=48,SKX=46,SKZ=37
export const F=(()=>{const[p,t]=at(S0);return new T.Matrix4().makeBasis(V(-t.z,0,t.x),V(0,1,0),V(-t.x,0,-t.z)).setPosition(p.x,0,p.z)})()
export const P=(x,y,z)=>V(x,y,z).applyMatrix4(F),FN=F.clone().invert()
// điểm trên sân (u dọc, v ngang) sang khung F
export const uv=(u,v,y=0)=>V(XC-u,y,v)
// ----- phần gộp vào cảnh chung lúc dựng làng: cây, xe dựng, cờ, dây đèn
const cayF=(k,x,z,s)=>ins('cay_'+k,TM(V(x,0,z),r0()*7,s).premultiply(F))
for(let i=0;i<(NHE?8:11);i++)cayF(ch(['lon','xoai','xoai']),rg(80,90),-24+i*(NHE?11.4:8.4),rg(.95,1.25))
for(const[k,x,z,s]of[['xoai',14,-31,.9],['lon',29,-36,1],['xoai',44,-34,1],['lon',59,-36,1.05],['bang',67,30,.85],['lon',79,30,1],['xoai',74,46,1]])cayF(k,x,z,s)
for(const[x,n]of(NHE?[[9.6,14]]:[[9.6,16],[13,12]]))for(let i=0;i<n;i++)ins('xedung',Object.assign(TM(V(x+rg(-.12,.12),0,38+i*.82),PI/2+rg(-.1,.1)).premultiply(F),{mau:new T.Color(ch(['#b3242a','#23262b','#2c4a86','#d8d8d4','#6a6a68','#1f5c4a']))}))
K(F,23,()=>{for(let i=0;i<4;i++)nheo(V(9+i*9,6.2,20),V(13+i*9,6.4,49),.9,NHE?16:26);for(const z of[SKZ-10.4,SKZ+10.4])ins('cohoi',TM(V(SKX-3.4,5.4,z),0,2.1).premultiply(F))
 for(const i of COZ)ins('co',TM(V(SKX-5.5,3.1,SKZ+i+.42),PI/2,.95).premultiply(F))
 for(const[a,b]of[[V(9,5.8,21),V(37,6.6,27)],[V(9,5.8,34),V(37,6.6,36)],[V(9,5.8,49),V(37,6.6,46)]]){const c=new T.CatmullRomCurve3(vong(a,b,1));for(let i=0;i<=26;i++)led.push([c.getPoint(i/26).applyMatrix4(F),new T.Color(['#ffd98a','#ffb45a','#fff1c8'][i%3]),.05])}})
// ----- thân người: mỗi phần có số khớp (kh) và số màu (phan)
export const mon=(kh,phan,f)=>{const g=mergeGeometries(mau1(f)),n=g.attributes.position.count;g.setAttribute('kh',new T.BufferAttribute(new Float32Array(n).fill(kh),1));g.setAttribute('phan',new T.BufferAttribute(new Float32Array(n).fill(phan),1));return g}
const DA='#d9a27c',W0='#ffffff',t='tron'
const dauToc=(g,y,z=.03,n=8)=>{g.push(mon(0,0,()=>{limb(t,V(0,y-.3,z-.01),V(0,y-.08,z),.05,.05,DA,5);ball(t,V(0,y,z),.108,DA,[.92,1.15,1],n);for(const e of[-.04,.04])ball(t,V(e,y+.012,z+.1),.014,'#1b1512',[1,1.2,.6],4)}),mon(0,3,()=>ball(t,V(0,y+.045,z-.04),.118,W0,[1,1,.98],n)))}
const nguoiDung=(kieu)=>{const g=[],cau=kieu==='cau',ngoi=kieu==='ngoi',hy=ngoi?.48:.92,ny=ngoi?.98:1.4
 if(ngoi)g.push(mon(0,2,()=>{for(const s of[-1,1]){limb(t,V(s*.09,.5,-.05),V(s*.13,.52,.36),.09,.07,W0,5);limb(t,V(s*.13,.52,.36),V(s*.13,.05,.4),.065,.05,W0,5)}}),mon(0,0,()=>{for(const s of[-1,1])ball(t,V(s*.13,.05,.45),.06,'#4a3a2e',[1,.7,1.6],5)}))
 else for(const s of[-1,1]){const k=s>0?2:1;if(cau)g.push(mon(k,2,()=>limb(t,V(s*.09,.94,0),V(s*.12,.62,.02),.1,.115,W0,7)),mon(k,0,()=>{limb(t,V(s*.12,.66,.02),V(s*.115,.46,.04),.066,.056,DA,6);ball(t,V(s*.12,.05,.07),.062,s>0?'#f05a22':'#f05a22',[1,.7,1.7],6)}),mon(k,3,()=>limb(t,V(s*.115,.48,.04),V(s*.12,.07,.01),.062,.045,W0,6)))
  else g.push(mon(k,2,()=>{limb(t,V(s*.09,.92,0),V(s*.11,.5,.04),.088,.068,W0,5);limb(t,V(s*.11,.5,.04),V(s*.12,.06,.01),.064,.052,W0,5)}),mon(k,0,()=>ball(t,V(s*.12,.05,.06),.058,'#4a3a2e',[1,.7,1.6],5)))}
 g.push(mon(0,1,()=>{limb(t,V(0,hy-.03,ngoi?-.05:0),V(0,ny,.02),cau?.165:.16,.18,W0,8);ball(t,V(0,ny,.02),.18,W0,[1.05,.7,.8],7)}))
 for(const s of[-1,1]){const k=s>0?4:3,b=V(s*.18,ny+.03,.02),e=ngoi?V(s*.23,ny-.24,.12):V(s*.27,ny-.28,.02),h=ngoi?V(s*.13,ny-.33,.33):V(s*.29,ny-.52,.1);g.push(mon(k,1,()=>{limb(t,b,e,.064,.056,W0,5);if(!cau)limb(t,e,h,.05,.04,W0,5)}),mon(k,0,()=>{if(cau)limb(t,e,h,.044,.036,DA,5);ball(t,h,.047,DA,[1,1,1],5)}))}
 dauToc(g,ny+.3,.05,cau?10:8);if(!cau){g.push(mon(0,5,()=>limb(t,V(0,ny+.32,-.06),V(0,ny-.1,-.11),.09,.04,W0,6)),mon(0,6,()=>add(t,new T.ConeGeometry(.27,.2,12,1,true).translate(0,ny+.47,.03),'#e9d9ae')))}
 return mergeGeometries(g)}
// người múa: áo dài xoè, hai quạt hồng
const nguoiMua=()=>{const g=[];for(const s of[-1,1])g.push(mon(s>0?2:1,2,()=>limb(t,V(s*.08,.9,0),V(s*.1,.06,.02),.085,.07,W0,6)));g.push(mon(0,1,()=>{limb(t,V(0,.86,0),V(0,1.4,.02),.135,.165,W0,9);limb(t,V(0,.28,0),V(0,.95,0),.27,.14,W0,10);ball(t,V(0,1.4,.02),.165,W0,[1.05,.7,.8],7)}));for(const s of[-1,1]){const k=s>0?4:3;g.push(mon(k,1,()=>limb(t,V(s*.17,1.43,.02),V(s*.2,.95,.04),.06,.05,W0,6)),mon(k,0,()=>{ball(t,V(s*.2,.9,.04),.045,DA,[1,1,1],6);add(t,new T.CircleGeometry(.36,12,PI,PI).rotateY(s*.35).translate(s*.2,.88,.06),'#ff5f9a');add(t,new T.RingGeometry(.3,.38,12,1,PI,PI).rotateY(s*.35).translate(s*.2,.88,.068),'#ffe08a')}))}dauToc(g,1.7,.05,10);g.push(mon(0,3,()=>ball(t,V(0,1.83,-.08),.075,W0,[1,1,1],7)),mon(0,0,()=>{for(let i=0;i<5;i++)ball(t,V(.09,1.8+Math.sin(i*1.26)*.035,-.02+Math.cos(i*1.26)*.035),.022,'#ff6f9c',[1,1,1],5)}));return mergeGeometries(g)}
// ===== dựng khi làng đã xong: trả về bộ điều khiển =====
export const taoSan=c=>{const{sc,DT}=c,uS={value:0},G=new T.Group();G.applyMatrix4(F);G.updateMatrixWorld();sc.add(G)
// sáng giả: vật trong sân tự sáng lên khi đèn bật, không cần thêm đèn thật
const mSang=(o,vs=null,he='1.')=>{const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.85,...o});m.onBeforeCompile=s=>{s.uniforms.uS=uS;if(vs)vs(s);s.fragmentShader='uniform float uS;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>\n totalEmissiveRadiance+=diffuseColor.rgb*uS*${he};`)};m.customProgramCacheKey=()=>he+(vs?'n':'');return m}
const mNguoi=mSang({},s=>{s.vertexShader='attribute float kh;attribute float phan;attribute vec4 dang;attribute vec3 ca;attribute vec3 cq;attribute vec3 ct;attribute vec3 dac;\n'+s.vertexShader.replace('#include <color_vertex>',`#include <color_vertex>
 if(phan>.5)vColor=phan<1.5?ca:phan<2.5?cq:phan<5.5?ct:color;`).replace('#include <begin_vertex>',`#include <begin_vertex>
 if((phan>4.5&&phan<5.5&&dac.x<.5)||(phan>5.5&&dac.y<.5))transformed=vec3(0.,1.3,0.);
 if(kh>.5){bool chan=kh<2.5;float ben=(kh<1.5||(kh>2.5&&kh<3.5))?-1.:1.;float g=sin(dang.x)*dang.y*(chan?.72:.62);if(kh>1.5&&kh<3.5)g=-g;if(kh>1.5&&chan)g-=dang.z*1.35;
  if(!chan&&dac.z>.5){float a=1.15+.85*sin(dang.x*.5+(ben>0.?0.:1.3)*dac.z)+dang.w*.5;vec2 o=vec2(ben*.17,1.43),q=transformed.xy-o;q.x*=ben;float cc=cos(a),n=sin(a);q=vec2(q.x*cc-q.y*n,q.x*n+q.y*cc);q.x*=ben;transformed.xy=o+q;transformed.z+=.16*sin(dang.x+ben)*step(.1,abs(q.x));}
  else{if(!chan)g-=dang.w*(2.6+.25*sin(dang.x*1.7+ben));float y0=chan?.92:dac.z<-.5?1.01:1.43;float cc=cos(g),n=sin(g);vec2 q=vec2(transformed.y-y0,transformed.z);if(chan&&q.x<-.42){float b=dang.y*.75*max(0.,-cos(dang.x)*-ben)+max(0.,-dang.z)*1.1*step(0.,ben);q.y-=b*(-q.x-.42);}transformed.y=y0+q.x*cc-q.y*n;transformed.z=q.x*n+q.y*cc;if(!chan)transformed.x+=ben*dang.w*.22*max(0.,-q.x);}}
 transformed.y+=abs(cos(dang.x))*.035*dang.y;`)},'(.75+.25*vColor.g)')
const doan=(g,n)=>{const m=new T.InstancedMesh(g,mNguoi,n);m.boundingSphere=new T.Sphere(V(XC-1,2,20),52);m.receiveShadow=false;m.instanceMatrix.setUsage(T.DynamicDrawUsage);const a=(k,s)=>{const b=new T.InstancedBufferAttribute(new Float32Array(n*s),s);g.setAttribute(k,b);return b};m.d=a('dang',4);m.d.setUsage(T.DynamicDrawUsage);m.ca=a('ca',3);m.cq=a('cq',3);m.ct=a('ct',3);m.dac=a('dac',3);G.add(m);return m}
const cM=new T.Color(),mauI=(b,i,x)=>{cM.set(x);b.setXYZ(i,cM.r,cM.g,cM.b)}
const X=new T.Matrix4(),QQ=new T.Quaternion(),Q2=new T.Quaternion(),UY=V(0,1,0),UZ=V(0,0,1),SS=V(1,1,1),PP=V(0,0,0)
// bóng tròn dưới chân
const NB=170,bongT=tex(64,64,c=>{const g=c.createRadialGradient(32,32,2,32,32,31);g.addColorStop(0,'rgba(0,0,0,.55)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(0,0,64,64)}),bg=new T.InstancedMesh(new T.PlaneGeometry(1,1).rotateX(-PI/2),new T.MeshBasicMaterial({map:bongT,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}),NB);bg.boundingSphere=new T.Sphere(V(XC-1,2,20),52);bg.renderOrder=2;G.add(bg);let bi=0;const bong=(x,z,r)=>{if(bi>=NB)return;PP.set(x,.075,z);SS.setScalar(r);QQ.identity();bg.setMatrixAt(bi++,X.compose(PP,QQ,SS))}
// ----- mặt đất và mặt cỏ
const dat=(x0,x1,z0,z1,y,m)=>{const g=new T.PlaneGeometry(x1-x0,z1-z0).rotateX(-PI/2).translate((x0+x1)/2,y,(z0+z1)/2);const n=g.attributes.position.count;g.setAttribute('color',new T.BufferAttribute(new Float32Array(n*3).fill(1),3));const o=new T.Mesh(g,m);o.receiveShadow=true;G.add(o);return o}
const sangTheoCho=(m,vung)=>{const f=m.onBeforeCompile;m.onBeforeCompile=s=>{f(s);s.vertexShader='varying vec2 vF;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vF=position.xz;');s.fragmentShader='varying vec2 vF;\n'+s.fragmentShader.replace('float uS;','float uS;'+vung)};m.customProgramCacheKey=()=>vung;return m}
const tCo=tex(1024,640,(c,w,h)=>{const kx=w/(2*(H+LE)),ky=h/(2*(W+LE)),x=u=>(u+H+LE)*kx,y=v=>(v+W+LE)*ky;c.fillStyle='#2f8f3c';c.fillRect(0,0,w,h);for(let i=0;i<12;i++){if(i%2){c.fillStyle='#3ba84a';c.fillRect(x(-H+i*H/6),0,H/6*kx,h)}}for(let i=0;i<26000;i++){c.fillStyle=i%2?'rgba(18,70,24,.16)':'rgba(150,220,120,.13)';c.fillRect(r0()*w,r0()*h,2,3)}
 c.strokeStyle='#f6fff2';c.lineWidth=.13*kx;c.strokeRect(x(-H),y(-W),2*H*kx,2*W*ky);c.beginPath();c.moveTo(x(0),y(-W));c.lineTo(x(0),y(W));c.stroke();c.beginPath();c.arc(x(0),y(0),4*kx,0,7);c.stroke();c.fillStyle='#f6fff2';for(const u of[0,-H+9,H-9]){c.beginPath();c.arc(x(u),y(0),.2*kx,0,7);c.fill()}for(const s of[-1,1]){c.strokeRect(s<0?x(-H):x(H-10.5),y(-8),10.5*kx,16*ky);c.strokeRect(s<0?x(-H):x(H-2.6),y(-4.4),2.6*kx,8.8*ky)}})
const mCo=sangTheoCho(mSang({map:tCo,roughness:.95},null,'(.62+.75*vQ())'),`float vQ(){vec2 q=vF-vec2(${XC}.,0.);q.x=abs(q.x)-14.;q.y=abs(q.y)-7.;return exp(-dot(q,q)*.012);}`)
{const o=dat(XC-H-LE,XC+H+LE,-W-LE,W+LE,.06,mCo);const u=o.geometry.attributes.uv,p=o.geometry.attributes.position;for(let i=0;i<u.count;i++)u.setXY(i,(XC-p.getX(i)+H+LE)/(2*(H+LE)),1-(p.getZ(i)+W+LE)/(2*(W+LE)))}
const tDat=tex(512,512,(c,w,h)=>{c.fillStyle='#b9ae98';c.fillRect(0,0,w,h);for(let i=0;i<15000;i++){const g=120+r0()*90|0;c.fillStyle=`rgba(${g},${g-8},${g-24},.28)`;c.fillRect(r0()*w,r0()*h,1+r0()*4,1+r0()*3)}for(let i=0;i<26;i++){c.fillStyle='rgba(108,118,66,.22)';c.beginPath();c.ellipse(r0()*w,r0()*h,8+r0()*26,5+r0()*12,r0()*3,0,7);c.fill()}})
const mDat=sangTheoCho(mSang({map:tDat,roughness:1},null,'(.95*vQ())'),`float vQ(){vec2 q=max(abs(vF-vec2(${XC}.,0.))-vec2(25.5,13.5),0.);vec2 k=vF-vec2(36.,37.);return min(1.,.75*exp(-dot(q,q)*.012)+.8*exp(-dot(k,k)*.004));}`)
{const o=dat(7.6,77,-15.5,51,.03,mDat),u=o.geometry.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*9,u.getY(i)*12)}
const GHEN=[] // ghế nhựa hàng nước
// ----- khối tĩnh: khung lưới, khung thành, cột đèn, ghế, hàng nước, sân khấu
const mTinh=mSang({side:2},null,'.9'),tinh=(f,cha=G)=>{const m=new T.Mesh(mergeGeometries(mau1(f)),mTinh);m.castShadow=m.receiveShadow=true;cha.add(m);return m}
const gan=new T.Group();G.add(gan) // phía sát máy quay khi đá: ẩn được
const XA=XC-H-LE-.15,XB=XC+H+LE+.15,ZA=-W-LE-.15,ZB=W+LE+.15,HL=5.2
const cotLuoi=(x,z)=>limb(t,V(x,0,z),V(x,HL+.15,z),.05,.045,'#3f7a58',5),day=(a,b)=>{for(const y of[.12,2.6,HL])limb(t,V(a[0],y,a[1]),V(b[0],y,b[1]),.024,.024,'#3f7a58',4)}
const cotDen=(x,z)=>{limb(t,V(x,0,z),V(x,11,z),.15,.09,'#aab4ba',8);box(t,.5,.35,.5,x,.17,z,'#9a9488');const a=Math.sign(XC-x),b=-Math.sign(z);limb(t,V(x-b*.9,11,z+a*.9),V(x+b*.9,11,z-a*.9),.05,.05,'#8f999f',5)}
tinh(()=>{const n=11;for(let i=0;i<=n;i++){const x=XA+(XB-XA)*i/n;if(i!==1)cotLuoi(x,ZB)}for(const x of[XA,XB])for(let i=1;i<7;i++)cotLuoi(x,ZA+(ZB-ZA)*i/7);day([XA,ZA],[XA,ZB]);day([XB,ZA],[XB,ZB]);day([XA+6.6,ZB],[XB,ZB]);limb(t,V(XA,HL,ZB),V(XA+6.6,HL,ZB),.024,.024,'#3f7a58',4);limb(t,V(XA+3.9,2.6,ZB),V(XA+6.6,2.6,ZB),.03,.03,'#3f7a58',4)
 for(const x of[XA+3.9,XA+6.6])limb(t,V(x,0,ZB),V(x,HL,ZB),.06,.06,'#3f7a58',6)
 for(const x of[XA-.5,XB+.5])cotDen(x,ZB+.5)
 // khung thành
 for(const g of[-1,1]){const x=XC-g*H,o=-g;for(const v of[-GON,GON]){limb(t,V(x,.05,v),V(x,CAO,v),.06,.06,'#ffffff',8);limb(t,V(x,CAO,v),V(x+o*.55,CAO,v),.03,.03,'#e8e8e4',5);limb(t,V(x+o*.55,CAO,v),V(x+o*1.25,.07,v),.03,.03,'#e8e8e4',5)}limb(t,V(x,CAO,-GON),V(x,CAO,GON),.06,.06,'#ffffff',8);limb(t,V(x+o*1.25,.09,-GON),V(x+o*1.25,.09,GON),.03,.03,'#e8e8e4',5)}
 // ghế nghỉ dọc sân
 for(let x=XC-14;x<XC+22;x+=5.2){box(t,2.6,.07,.4,x,.46,ZB+1.7,'#c9572f');for(const q of[-1.1,1.1])box(t,.08,.45,.36,x+q,.22,ZB+1.7,'#8f9aa0')}
 // hàng nước: dù, bàn, ấm, lọ kẹo, ghế nhựa
 {const x=10.4,z=20.5;limb(t,V(x,0,z),V(x,2.5,z),.03,.03,'#e8e8e4',6);for(let i=0;i<8;i++){const g=new T.ConeGeometry(1.75,.55,3,1,true,i*PI/4,PI/4).translate(x,2.5,z);add(t,g,i%2?'#f4efe2':'#d8322a')}box(t,1.5,.06,.8,x+.2,.62,z,'#b98a55');for(const a of[-.6,.9])for(const b of[-.3,.3])limb(t,V(x+a,0,z+b),V(x+a,.6,z+b),.02,.02,'#8a6a42',4);ball(t,V(x+.6,.8,z),.15,'#c9ced2',[1,.95,1],9);limb(t,V(x+.72,.83,z),V(x+.9,.95,z),.025,.018,'#c9ced2',5);for(let i=0;i<4;i++)limb(t,V(x-.35+i*.2,.65,z+.22),V(x-.35+i*.2,.86,z+.22),.07,.07,['#e8b23a','#d8583a','#8fb84a','#e6dcc4'][i],8);for(let i=0;i<5;i++)limb(t,V(x-.4+i*.13,.65,z-.2),V(x-.4+i*.13,.75,z-.2),.035,.04,'#f0e8d0',6);for(const[a,b]of[[-1.3,.9],[.1,1.2],[1.5,.8],[-1.2,-.9],[1.4,-1]]){const q=new Khoi();voiMuc(1,()=>gheNhua(q,'#2f6fb0'));GHEN.push(q.gop().scale(1,1.52,1).rotateY(a*2).translate(x+a,0,z+b))}}
 // chùm bóng bay của người bán hàng
 for(let i=0;i<9;i++){const a=i*2.4,q=V(21+.42*Math.cos(a)*Math.sqrt(i/3),2.75+(i%4)*.27,45+.42*Math.sin(a)*Math.sqrt(i/3));limb(t,V(21.3,1.05,45),q,.006,.006,'#dddddd',3);ball(t,q,.19,['#e8333a','#ffd23a','#38a0e0','#5ac05a','#f07ab0','#f59a2a'][i%6],[1,1.18,1],8)}})
{const m=new T.Mesh(mergeGeometries(GHEN),mMin);m.castShadow=m.receiveShadow=true;G.add(m)}
tinh(()=>{for(let i=0;i<=11;i++)cotLuoi(XA+(XB-XA)*i/11,ZA);day([XA,ZA],[XB,ZA]);for(const x of[XA-.5,XB+.5])cotDen(x,ZA-.5)},gan)
// lưới: một tấm hoa văn lặp, phần gần máy quay tách riêng
const tLuoi=tex(64,64,(c,w)=>{c.clearRect(0,0,w,w);c.strokeStyle='#e9fff0';c.lineWidth=3.2;c.beginPath();for(const o of[-w,0,w]){c.moveTo(o,0);c.lineTo(o+w,w);c.moveTo(o+w,0);c.lineTo(o,w)}c.stroke()})
const mLuoi=(mau,op)=>new T.MeshBasicMaterial({map:tLuoi,color:mau,transparent:true,opacity:op,side:2,depthWrite:false}),mL=mLuoi('#5f9a76',.5),mG=mLuoi('#ffffff',.75)
const tamL=(ds,o,cha,mt)=>{const p=[],u=[];for(const[a,b,cc,d]of ds){const l1=a.distanceTo(b)/o,l2=a.distanceTo(d)/o,q=[a,b,cc,a,cc,d],w=[[0,0],[l1,0],[l1,l2],[0,0],[l1,l2],[0,l2]];q.forEach((v,i)=>{p.push(v.x,v.y,v.z);u.push(...w[i])})}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));const m=new T.Mesh(g,mt);m.renderOrder=3;cha.add(m);return m}
const dung=(x0,z0,x1,z1,y0=.05,y1=HL)=>[V(x0,y0,z0),V(x1,y0,z1),V(x1,y1,z1),V(x0,y1,z0)]
tamL([dung(XA,ZA,XA,ZB),dung(XB,ZA,XB,ZB),dung(XA+6.6,ZB,XB,ZB),dung(XA,ZB,XA+3.9,ZB),dung(XA+3.9,ZB,XA+6.6,ZB,2.6)],.5,G,mL);tamL([dung(XA,ZA,XB,ZA)],.5,gan,mL)
{const l=[];for(const g of[-1,1]){const x=XC-g*H,o=-g,A=(v,k)=>[V(x,CAO,v),V(x+o*.55,CAO,v),V(x+o*1.25,.07,v),V(x,.07,v)][k];l.push([A(-GON,1),A(GON,1),A(GON,2),A(-GON,2)],[A(-GON,0),A(GON,0),A(GON,1),A(-GON,1)]);for(const v of[-GON,GON])l.push([A(v,3),A(v,2),A(v,1),A(v,0)])}tamL(l,.3,G,mG)}
// ----- sân khấu
tinh(()=>{const x=SKX,z=SKZ;box(t,8,1.1,17,x,.55,z,'#8e1c1a');box(t,8.1,.08,17.1,x,1.12,z,'#b5342c');for(let i=0;i<4;i++)box(t,.45,.28*(4-i)*.98,3.2,x-4.2-i*.45,.14*(4-i),z+5.5,'#a89c88');for(let i=0;i<8;i++)box(t,.06,.5,.9,x-4.04,.6,z-7.4+i*2.1,'#ffd24a')
 for(const a of[-3.8,3.8])for(const b of[-8.3,8.3]){for(const[p,q]of[[-.14,-.14],[.14,-.14],[.14,.14],[-.14,.14]])limb(t,V(x+a+p,0,z+b+q),V(x+a+p,6.6,z+b+q),.03,.03,'#c5ccd2',4);for(let y=.4;y<6.4;y+=.55)limb(t,V(x+a-.14,y,z+b-.14),V(x+a+.14,y+.5,z+b+.14),.018,.018,'#aab2b8',3)}
 for(const a of[-3.8,3.8])for(const y of[6.4,6.8])limb(t,V(x+a,y,z-8.5),V(x+a,y,z+8.5),.04,.04,'#c5ccd2',5)
 for(let i=0;i<8;i++){const w0=i/8,w1=(i+1)/8,f=w=>V(0,6.85+1.5*Math.sin(w*PI),z-9.2+18.4*w),a=f(w0),b=f(w1),g=new T.PlaneGeometry(9.8,a.distanceTo(b)).rotateX(-PI/2).rotateX(-Math.atan2(b.y-a.y,b.z-a.z)).translate(x,(a.y+b.y)/2,(a.z+b.z)/2);add(t,g,i%2?'#e9edef':'#dfe5e8')}
 box(t,.18,5,15.4,x+3.5,3.7,z,'#7c1414')
 for(const b of[-9.9,9.9])for(let i=0;i<3;i++){box(t,.9,.95,1.15,x-3,.5+i*.98,z+b,'#17181b');for(const y of[-.18,.24])add(t,new T.CircleGeometry(y<0?.3:.15,12).rotateY(-PI/2).translate(x-3.46,.5+i*.98+y,z+b),'#4a4e54')}
 // trống cái trên giá
 {const q=V(x+1.6,2.05,z-5.6);limb(t,V(q.x-.42,q.y,q.z),V(q.x+.42,q.y,q.z),.62,.62,'#b3201c',18);for(const s of[-1,1])add(t,new T.CircleGeometry(.62,18).rotateY(s*PI/2).translate(q.x+s*.43,q.y,q.z),'#ecdcae');for(const b of[-.55,.55])limb(t,V(q.x,1.15,q.z+b*1.3),V(q.x,2,q.z+b),.05,.05,'#6a3a1c',6)}
 for(const b of[-7,7]){limb(t,V(x-3.2,1.15,z+b),V(x-3.2,1.6,z+b),.24,.3,'#b0452f',9);for(let i=0;i<26;i++){const a=i*2.4,k=i/26;ball(t,V(x-3.2+.42*(1-k)*Math.cos(a),1.75+k*.95,z+b+.42*(1-k)*Math.sin(a)),.11,i%3?'#3d7a3a':'#ff9a2a',[1,1,1],5)}}
 for(const i of COZ)limb(t,V(SKX-5.5,0,SKZ+i),V(SKX-5.5,3.5,SKZ+i),.022,.018,'#d8c9a0',4)
 for(let i=0;i<4;i++)limb(t,V(9+i*9,0,20),V(9+i*9,6.4,20),.05,.04,'#9aa4aa',5),limb(t,V(13+i*9,0,49),V(13+i*9,6.6,49),.05,.04,'#9aa4aa',5)
 for(const b of[-10.4,10.4])limb(t,V(x-3.4,0,z+b),V(x-3.4,6.6,z+b),.05,.04,'#c4cace',6)
 limb(t,V(XA+4.1,0,ZB+.1),V(XA+4.1,3.3,ZB+.1),.04,.04,'#8a9095',5)})
const tPhong=tex(1024,340,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#d81f22');g.addColorStop(1,'#9c0f16');c.fillStyle=g;c.fillRect(0,0,w,h);for(let i=0;i<90;i++){const s=i%2,x=s?w-r0()*r0()*250:r0()*r0()*250,y=r0()*h,k=6+r0()*7;for(let j=0;j<5;j++){c.fillStyle=i%3?'#ff9fc0':'#ffd23f';c.beginPath();c.arc(x+k*Math.cos(j*1.26),y+k*Math.sin(j*1.26),k*.68,0,7);c.fill()}c.fillStyle='#fff2b0';c.beginPath();c.arc(x,y,k*.4,0,7);c.fill()}c.textAlign='center';c.textBaseline='middle';c.fillStyle='#ffe14d';c.shadowColor='#5a0508';c.shadowBlur=8;c.shadowOffsetY=4;c.font='800 88px "Noto Sans",sans-serif';c.fillText('MỪNG XUÂN',w/2,h*.17,w*.72);c.font='800 78px "Noto Sans",sans-serif';c.fillStyle='#fff6d8';c.fillText('ĐINH MÙI 2027',w/2,h*.44,w*.74)})
const mPhong=new T.MeshStandardMaterial({map:tPhong,roughness:.8,emissive:0xffffff,emissiveMap:tPhong,emissiveIntensity:.15});{const m=new T.Mesh(new T.PlaneGeometry(15,4.9).rotateY(-PI/2).translate(SKX+3.38,3.72,SKZ),mPhong);G.add(m)}
const tBien=tex(512,150,(c,w,h)=>{c.fillStyle='#14602f';c.fillRect(0,0,w,h);c.strokeStyle='#ffffff';c.lineWidth=7;c.strokeRect(9,9,w-18,h-18);c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.font='800 78px "Noto Sans",sans-serif';c.fillText('SÂN BÓNG',w/2,h/2+4)}),mBien=new T.MeshStandardMaterial({map:tBien,emissive:0xffffff,emissiveMap:tBien,emissiveIntensity:.1})
{const m=new T.Mesh(new T.PlaneGeometry(3.2,.94).rotateY(-PI/2),mBien);m.position.set(XA-.12,3.4,ZB-4);G.add(m)}
// ----- đèn: mặt đèn sáng, quầng, chùm tia mờ; đèn màu sân khấu
const mDen=new T.MeshBasicMaterial({color:0xd8dee2}),mDen2=new T.MeshBasicMaterial({vertexColors:true}),DEN4=[[XA-.5,ZA-.5],[XB+.5,ZA-.5],[XA-.5,ZB+.5],[XB+.5,ZB+.5]]
{const g=[];for(const[x,z]of DEN4){const a=Math.sign(XC-x),b=-Math.sign(z);for(let i=0;i<3;i++)for(let j=0;j<2;j++){const k=(i-1)*.72,q=new T.BoxGeometry(.62,.44,.14);q.rotateX(.62).rotateY(Math.atan2(a,b)).translate(x+b*k,10.85+j*.52,z-a*k);g.push(q)}}const m=new T.Mesh(mergeGeometries(g),mDen);G.add(m)}
const MS=['#ff4a4a','#ffd23a','#4aff7a','#4aa8ff','#ff5ad0','#ffd23a','#ff4a4a','#4aa8ff'];const denMau=new T.Mesh(mergeGeometries(mau1(()=>MS.forEach((m,i)=>ball(t,V(SKX-3.9,6.2,SKZ-7+i*2),.17,m,[1,1,1],7)))),mDen2);G.add(denMau)
const tQ=tex(128,128,c=>{const g=c.createRadialGradient(64,64,1,64,64,63);g.addColorStop(0,'rgba(255,252,238,1)');g.addColorStop(.16,'rgba(255,248,224,.62)');g.addColorStop(.45,'rgba(220,230,255,.16)');g.addColorStop(1,'rgba(200,220,255,0)');c.fillStyle=g;c.fillRect(0,0,128,128)})
const QG=new T.Group();G.add(QG);const mQ=new T.SpriteMaterial({map:tQ,blending:T.AdditiveBlending,depthWrite:false,transparent:true,fog:false,opacity:.95}),qGan=[];for(const[x,z]of DEN4){const s=new T.Sprite(mQ);s.position.set(x+Math.sign(XC-x)*.3,11.1,z-Math.sign(z)*.3);s.scale.setScalar(8.5);(z<0?qGan:[]).push(s);QG.add(s)}
{const g=new T.BufferGeometry(),p=[],m=[];const tia=(a,b,r,c0)=>{const d=b.clone().sub(a),u=V(0,1,0).cross(d).normalize(),w=d.clone().normalize().cross(u),n=9,cc=new T.Color(c0);for(let i=0;i<n;i++){const e=[i,i+1].map(j=>{const q=j/n*2*PI;return b.clone().addScaledVector(u,r*Math.cos(q)).addScaledVector(w,r*Math.sin(q))});for(const[v,k]of[[a,1],[e[0],0],[e[1],0]]){p.push(v.x,v.y,v.z);m.push(cc.r*k,cc.g*k,cc.b*k)}}};if(!DT)for(const[x,z]of DEN4)tia(V(x,11,z),V(XC+(x-XC)*.45,.1,z*.3),5,'#1a1d1c');MS.forEach((c0,i)=>i%2||tia(V(SKX-3.9,6.2,SKZ-7+i*2),V(SKX+.5,1.2,SKZ-5+i*1.5),1.3,new T.Color(c0).multiplyScalar(.13)));g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(m,3));const o=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,blending:T.AdditiveBlending,transparent:true,depthWrite:false,side:2,fog:false}));o.renderOrder=4;QG.add(o)}
// ===== hai đội bóng =====
const tran=taoTran({su:(k,p)=>su(k,p)});let nghe=null
const CT=doan(nguoiDung('cau'),14),AO=[['#d8201f','#f4f4f0','#d8201f'],['#1f5fc4','#14203a','#1f5fc4']],GM=[['#f2c318','#20242a','#f2c318'],['#27a05a','#20242a','#27a05a']];for(let i=0;i<14;i++){const d=i<7?0:1,m=i%7?AO[d]:GM[d];mauI(CT.ca,i,m[0]);mauI(CT.cq,i,m[1]);mauI(CT.ct,i,m[2]);CT.dac.setXYZ(i,0,0,0)}
{const n=CT.geometry,ph=n.attributes.phan;for(let i=0;i<ph.count;i++){/* tóc cầu thủ luôn đen, tất theo màu áo */if(ph.getX(i)===3&&n.attributes.position.getY(i)>1.5){ph.setX(i,0);n.attributes.color.setXYZ(i,.012,.009,.008)}}}
// Số in lưng áo cầu thủ số 14 của đội mình (chỉ số SO14 trong tran.P)
const SO14=6,tLung=tex(256,256,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle='#ffffff';c.textAlign='center';c.textBaseline='middle';c.font='800 190px "Noto Sans",sans-serif';c.fillText('14',w/2,h/2+8)}),lung=new T.Mesh((()=>{const g=new T.PlaneGeometry(.36,.36,6,1),p=g.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,-.72*p.getX(i)**2);return g.rotateY(PI).translate(0,1.27,-.176)})(),new T.MeshStandardMaterial({map:tLung,transparent:true,alphaTest:.2,roughness:.9,emissive:0xffffff,emissiveMap:tLung,emissiveIntensity:.12,polygonOffset:true,polygonOffsetFactor:-2}));lung.matrixAutoUpdate=false;G.add(lung)
const boMs=new T.Mesh((()=>{const g=new T.IcosahedronGeometry(.13,2).toNonIndexed(),p=g.attributes.position,a=new Float32Array(p.count*3),I0=new T.IcosahedronGeometry(1,0).attributes.position;for(let i=0;i<p.count;i+=3){const m=V((p.getX(i)+p.getX(i+1)+p.getX(i+2))/3,(p.getY(i)+p.getY(i+1)+p.getY(i+2))/3,(p.getZ(i)+p.getZ(i+1)+p.getZ(i+2))/3).normalize();let d=-1;for(let j=0;j<I0.count;j++)d=Math.max(d,m.x*I0.getX(j)+m.y*I0.getY(j)+m.z*I0.getZ(j));const k=d>.955?.03:.95;for(let j=0;j<3;j++)a.set([k,k,k],(i+j)*3)}g.setAttribute('color',new T.BufferAttribute(a,3));return g})(),mTinh);G.add(boMs);const QB=new T.Quaternion(),b0=V(0,0,0),b1=V(0,0,0),tr=V(0,0,0)
const veTran=(dt)=>{for(const p of tran.P){const k=p.an?0:1;PP.set(XC-p.u,.06,p.v);QQ.setFromAxisAngle(UY,Math.atan2(-Math.cos(p.h),Math.sin(p.h)));if(p.nga){const n=Math.min(1,p.nga.t/.32),v=p.nga.t>.75?1-(p.nga.t-.75)/.4:1,a=1.35*n*Math.max(0,v);const phai=Math.sin(Math.atan2(-Math.cos(p.h),Math.sin(p.h)))<0?1:-1;Q2.setFromAxisAngle(UZ,-a*p.nga.s*phai);QQ.multiply(Q2);PP.y+=.35*Math.sin(n*PI*.5)*Math.max(0,v)*(p.nga.t<.5?1:.4);CT.d.setXYZW(p.i,p.pha,.15,0,1)}else{const g=p.sut>0?(p.sut>.8?-(1-p.sut)*1.5:Math.sin(p.sut/.8*PI)*.95):0;CT.d.setXYZW(p.i,p.pha,p.xoac>0?1.3:p.bd,g,Math.max(p.tay,tran.B.chu===p.i&&p.gk?.32:0))}SS.set(k,k,k);X.compose(PP,QQ,SS);CT.setMatrixAt(p.i,X);if(p.i===SO14)lung.matrix.copy(X);if(k)bong(XC-p.u,p.v,1.05)}CT.instanceMatrix.needsUpdate=CT.d.needsUpdate=true
 const b=tran.B;b1.set(XC-b.u,b.y+.075,b.v);tr.subVectors(b1,b0);const l=tr.length();if(l>1e-4&&l<4){const ax=V(tr.z,0,-tr.x);if(ax.lengthSq()>1e-8)QB.premultiply(Q2.setFromAxisAngle(ax.normalize(),l/.13))}b0.copy(b1);boMs.position.copy(b1);boMs.quaternion.copy(QB);if(boMs.visible)bong(b1.x,b1.z,.42)}
// ===== người xem, người đi dạo, trẻ con, văn nghệ =====
const MA=['#c2283a','#e8b23a','#35507a','#d86a8a','#5c7f58','#f0ece0','#2f7f8a','#b5402f','#7a4a6d','#e07a2a','#3f4a5a','#d8322a'],MQ=['#262b38','#3a3f55','#4a4238','#1c1e24','#54627a'],ds={dung:[],ngoi:[]},themN=(k,o)=>{ds[k].push({k,c:1,pha:r0()*6,vui:0,e:r0(),...o})},quay=(x,z,a,b)=>Math.atan2(a-x,b-z),giam=DT?.72:1
for(let i=0;i<30*giam;i++){const x=XA+7.5+r0()*(XB-XA-8);themN('dung',{x,z:ZB+rg(.7,1.2)+(i%3?0:1.9),tr:1})}
for(let x=XC-14;x<XC+22;x+=5.2)for(const q of[-.8,0,.8])if(r0()<.78)themN('ngoi',{x:x+q,z:ZB+1.72,tr:1})
for(let i=0;i<8;i++)themN('dung',{x:XA-rg(.8,1.7),z:-13+i*3.3+rg(-.6,.6),tr:1});for(let i=0;i<9*giam;i++)themN('dung',{x:XA+4+r0()*42,z:ZA-rg(.7,1.5),tr:1,sau:1})
for(let i=0;i<(DT?22:34);i++){const x=SKX-16+(i%4)*2.3+rg(-.3,.3),z=SKZ-8+(i>>2)*2.9+rg(-.5,.5);themN(i%4>1?'ngoi':'dung',{x,z,kh:1})}
for(const[a,b]of[[-1.3,.9],[.1,1.2],[1.5,.8],[-1.2,-.9]])themN('ngoi',{x:10.4+a,z:20.5+b,ry:quay(a,b,0,0)});themN('dung',{x:10.5,z:19.7,ry:0,non:1})
themN('dung',{x:21.3,z:45.2,ry:-2,non:1});for(const[x,z]of[[20.6,44.2],[21.9,44.1]])themN('dung',{x,z,ry:quay(x,z,21.3,45.2),c:.62})
const VG=[[[9,25],[26,23.5],[29,35],[27,47],[14,48],[16,38]],[[17,28],[27,30],[24,46],[13,45]],[[9,31],[21,36],[27,42],[18,48]]].map(l=>{const q=new T.CatmullRomCurve3(l.map(p=>V(p[0],0,p[1])),true);q.arcLengthDivisions=60;return{q,l:q.getLength()}})
for(let i=0;i<(DT?14:22);i++){const v=i%3,s=r0()*VG[v].l,h=i%2?1:-1;themN('dung',{di:VG[v],s,h,v:rg(.7,1.1),o:rg(-.8,.8)});if(i%4===0)themN('dung',{di:VG[v],s,h,v:0,theo:ds.dung.length-1,o:0,c:.64})}
for(let i=0;i<(DT?7:10);i++)themN('dung',{chay:i,c:rg(.58,.72)})
const TP=['ngoi','dung'].map(k=>{const l=ds[k],m=doan(nguoiDung(k==='ngoi'?'ngoi':'thuong'),l.length);l.forEach((a,i)=>{mauI(m.ca,i,ch(MA));mauI(m.cq,i,ch(MQ));const gia=r0()<.1;mauI(m.ct,i,gia?'#cfccc6':'#17120f');m.dac.setXYZ(i,r0()<.5?1:0,a.non||r0()<.07?1:0,k==='ngoi'?-1:0)});return{l,m,k}})
// đoạn dành cho sân khấu: sáu người múa, một người đánh trống, bốn trống con
const MU=doan(nguoiMua(),6);for(let i=0;i<6;i++){mauI(MU.ca,i,i%2?'#e83a6a':'#ffd34a');mauI(MU.cq,i,'#fbf6ec');mauI(MU.ct,i,'#17120f');MU.dac.setXYZ(i,0,0,1)}
const TRO=doan(nguoiDung('thuong'),5);for(let i=0;i<5;i++){mauI(TRO.ca,i,i?'#f0b81e':'#d8201f');mauI(TRO.cq,i,i?'#c4181a':'#f4f0e4');mauI(TRO.ct,i,'#17120f');TRO.dac.setXYZ(i,0,0,0)}
const trongCon=tinh(()=>{for(let i=0;i<4;i++){const z=SKZ-1.2+i*2.3,x=SKX-1.2;limb(t,V(x-.45,1.15,z),V(x-.45,1.95,z),.3,.36,'#b3201c',12);add(t,new T.CircleGeometry(.36,12).rotateX(-PI/2).translate(x-.45,1.96,z),'#ecdcae');for(const y of[1.25,1.88])limb(t,V(x-.45,y-.03,z),V(x-.45,y+.03,z),.34,.36,'#ffd24a',12)}})
let mua=0,mt=0,nhip=[0,0,0,0,0]
const veVanNghe=dt=>{mt+=dt;MU.visible=mua!==2;TRO.visible=trongCon.visible=mua===2;if(mua!==2){const q=mua===1?1:.6;for(let i=0;i<6;i++){const hg=i<3?0:1,k=mua===1?(Math.floor(mt/9.6)%3):0;let x=SKX-1.6+hg*2.4,z=SKZ+((i%3)-1)*3.4+hg*1.4;if(k===1){const a=i/6*2*PI+mt*.5;x=SKX-.4+1.9*Math.cos(a);z=SKZ+4.2*Math.sin(a)}else if(k===2){x=SKX-.4+(i%2?1:-1)*1.1*Math.cos(mt*.65);z=SKZ-5+i*2}const a=MU['c'+i]=MU['c'+i]||{x,z};a.x+=(x-a.x)*Math.min(1,dt*1.6);a.z+=(z-a.z)*Math.min(1,dt*1.6);PP.set(a.x,1.17,a.z+.25*Math.sin(mt*1.3*q));QQ.setFromAxisAngle(UY,-PI/2+.45*Math.sin(mt*1.3*q+(i%2)*.6)+(k===1?.5*Math.sin(mt):0));SS.setScalar(1);MU.setMatrixAt(i,X.compose(PP,QQ,SS));MU.d.setXYZW(i,mt*2.6*q+i*.5,.3,0,.35+.35*Math.sin(mt*.65+i*.3))}MU.instanceMatrix.needsUpdate=MU.d.needsUpdate=true}
 else{for(let i=0;i<5;i++){nhip[i]=Math.max(0,nhip[i]-dt*5);if(i)PP.set(SKX-1.0,1.17,SKZ-1.2+(i-1)*2.3);else PP.set(SKX+2.5,1.17,SKZ-5.6);QQ.setFromAxisAngle(UY,-PI/2);SS.setScalar(1);TRO.setMatrixAt(i,X.compose(PP,QQ,SS));TRO.d.setXYZW(i,mt*3,.05,0,(i?.36:.5)+nhip[i]*.32)}TRO.instanceMatrix.needsUpdate=TRO.d.needsUpdate=true}}
let vui=0;const A1=V(0,0,0),T1=V(0,0,0),cL=V(0,0,0)
const veNguoi=dt=>{vui=Math.max(0,vui-dt);const b=tran.B,bx=XC-b.u;for(const{l,m,k}of TP){for(let i=0;i<l.length;i++){const a=l[i];let y=0,bd=.05,tay=0,s=a.c;a.pha+=dt*1.6;
  if(a.di){if(a.theo!==undefined){const q=l[a.theo];a.x=q.x+q.nx*.62;a.z=q.z+q.nz*.62;a.ry=q.ry;a.pha=q.pha*1.25;bd=.55}else{a.s=(a.s+a.h*a.v*dt+a.di.l)%a.di.l;a.di.q.getPointAt(a.s/a.di.l,A1);a.di.q.getTangentAt(a.s/a.di.l,T1);a.nx=-T1.z*(a.o<0?1:-1);a.nz=T1.x*(a.o<0?1:-1);a.x=A1.x+T1.z*a.o;a.z=A1.z-T1.x*a.o;a.ry=Math.atan2(T1.x*a.h,T1.z*a.h);a.pha+=dt*a.v*5.2;bd=.72}}
  else if(a.chay!==undefined){const g=mt*.62+a.chay*.75+.4*Math.sin(mt*.8+a.chay),R=3.6+1.3*Math.sin(mt*.43+a.chay*1.7),x=20.5+R*Math.cos(g),z=42+R*Math.sin(g);a.ry=a.x===undefined?0:Math.atan2(x-a.x,z-a.z)||a.ry;a.x=x;a.z=z;a.pha+=dt*11;bd=1}
  else if(a.tr){a.ry=quay(a.x,a.z,bx,b.v);if(vui>0){const q=Math.max(0,Math.sin(tran.t*7+a.e*6));tay=.55+.45*a.e;y=k==='dung'?q*.16:0}else if(a.e>.8)tay=.25+.2*Math.sin(tran.t*3+a.e*40)}
  else if(a.kh){a.ry=quay(a.x,a.z,SKX,SKZ);if(a.e>.55&&mua)tay=.42+.12*Math.sin(mt*8+a.e*9)}
  const dx=a.x-cL.x,dz=a.z-cL.z;if(dx*dx+dz*dz<.8||a.sau&&!gan.visible)s=0;PP.set(a.x,.05+y,a.z);QQ.setFromAxisAngle(UY,a.ry);SS.setScalar(s);m.setMatrixAt(i,X.compose(PP,QQ,SS));m.d.setXYZW(i,a.pha,bd,0,tay);if(s)bong(a.x,a.z,(k==='ngoi'?1.15:.95)*a.c)}m.instanceMatrix.needsUpdate=m.d.needsUpdate=true}}
// ----- sáng tối, bật tắt theo khoảng cách
const TAM=P(XC,0,18);let demCu=null;const doiDem=d=>{demCu=d;uS.value=d?.62:0;QG.visible=d;mDen.color.set(d?0xffffff:0xc4ccd2).multiplyScalar(d?(DT?1.3:3):1);mDen2.color.setScalar(d?(DT?1.2:2.4):.7);mPhong.emissiveIntensity=d?.62:.15;mBien.emissiveIntensity=d?.7:.1;lung.material.emissiveIntensity=d?.6:.12;mL.color.set(d?0x6fae8a:0x5f9a76);mG.color.set(d?0xd8e6de:0xffffff)}
const su=(k,p)=>{if(k==='ban')vui=3.4;else if(k==='cuu'||k==='cot')vui=Math.max(vui,.9);if(nghe)nghe(k,p)}
const O={G,mSang,tran,F,gan,qGan,lung,AO,get mua(){return mua},set mua(x){if(x!==mua){mua=x;mt=0}},nhip:(i,v=1)=>{nhip[i]=v},reo:(g=3)=>{vui=g},nghe:f=>{nghe=f},giu:false,anBong:x=>{boMs.visible=!x},cam:XC,
 // khi vào trò, chương 14 giữ sân (giu=true) và tự gọi tran.buoc
 veGan:x=>{gan.visible=x;qGan.forEach(q=>q.visible=x)},
 buoc(dt){const xa=c.cam.position.distanceTo(TAM),h=xa<(DT?190:300);G.visible=h;if(!h)return;const d=c.dem();if(d!==demCu)doiDem(d);cL.copy(c.cam.position).applyMatrix4(FN);if(!O.giu)tran.buoc(dt);bi=0;veTran(dt);veNguoi(dt);if(xa<120)veVanNghe(dt);bg.count=bi;bg.instanceMatrix.needsUpdate=true}}
// nút việc lúc đi dạo
O.viec={gan:(s,d)=>s>1340&&s<1416,chu:'Ra sân bóng'};return O}
