import * as T from 'three'
import {Reflector} from 'three/addons/objects/Reflector.js'
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js'
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js'
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js'
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
// Toạ độ: đơn vị = điểm ảnh vệ tinh (~1,1 m); x sang đông, z xuống nam
let s=7;const R=()=>(s=(s*16807)%2147483647)/2147483647,rr=(a,b)=>a+(b-a)*R()
const W=innerWidth,H=innerHeight,Z=W/1920;document.getElementById('o').style.zoom=Z
const ren=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});ren.setSize(W,H);document.body.prepend(ren.domElement)
ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;ren.toneMapping=T.ACESFilmicToneMapping;ren.toneMappingExposure=1.25
const sc=new T.Scene();sc.fog=new T.Fog(new T.Color().setRGB(.011,.021,.046),700,2500)
const cam=new T.PerspectiveCamera(34.5,W/H,5,6000);cam.position.set(400,170,1160);cam.lookAt(742,-3,620)
// --- dữ liệu địa hình ---
const chợ=[[440,-20],[540,60],[640,150],[700,196],[770,235],[865,270],[935,305],[1000,335],[1110,385],[1200,425],[1330,475],[1500,530]]
const lang=[[868,262],[860,330],[835,385],[800,430],[765,482],[728,540],[683,598],[632,656],[572,718],[494,796],[420,880],[370,935]]
const chua=[[765,235],[735,290],[690,350],[610,440],[535,525],[450,620]]
const nam=[[494,796],[610,862],[720,925],[800,965]]
const chai=[[760,560],[800,640],[815,740],[812,850],[805,965]]
const dong=[[838,400],[900,420],[1000,445],[1080,470],[1180,500]]
const p3=[[380,640],[450,720],[494,796]],p4=[[815,740],[880,790],[920,870]],p5=[[790,610],[880,590],[985,615]],p6=[[728,540],[660,490],[590,440]],p7=[[632,656],[560,600],[500,560]],p8=[[900,420],[915,520],[880,590]],p9=[[640,870],[670,780],[700,700],[770,620]]
const roads=[[chợ,13],[lang,11],[chua,9],[nam,8],[chai,8],[dong,7],[p3,7],[p4,6],[p5,6],[p6,6],[p7,6],[p8,6],[p9,6]]
const A=(X,Y)=>[816+(X-750)*.247,470+(Y-500)*.247]
const ao=[[740,300],[850,310],[830,360],[835,420],[790,450],[800,490],[845,530],[880,570],[920,590],[930,625],[880,610],[810,585],[750,620],[710,680],[650,705],[560,690],[510,700],[505,660],[560,580],[620,550],[675,480],[665,420],[700,370]].map(p=>A(...p))
const strip=(pts,w)=>{const L=[],Q=[];pts.forEach((p,i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)];let dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy);dx/=l;dy/=l;L.push([p[0]-dy*w/2,p[1]+dx*w/2]);Q.push([p[0]+dy*w/2,p[1]-dx*w/2])});return L.concat(Q.reverse())}
const vuong=[[501,806],[591,856],[561,926],[470,874]]
const bn=[];for(let i=0;i<=12;i++){const a=-1.1+i/12*Math.PI;bn.push([752+9*Math.cos(a),226+11*Math.sin(a)])}
const ponds=[ao,strip([[936,312],[900,350],[838,418]],14),strip([[752,520],[718,565],[668,622],[608,684],[556,735],[516,778]],13),
 strip([[672,262],[640,320],[602,385]],24),strip([[565,418],[535,452],[502,497]],22),strip([[492,508],[465,545],[440,572]],26),strip([[384,632],[412,668]],16),
 [[735,136],[830,178],[880,204],[868,220],[800,200],[722,168]],vuong,bn,[[985,215],[1040,225],[1025,275],[980,265]],[[975,520],[1003,530],[995,560],[968,550]],[[880,730],[905,735],[900,765],[872,758]]]
const river=strip([[1720,-900],[1650,-300],[1600,100],[1640,420],[1850,560],[2300,600]],150);ponds.push(river)
const isl=[[509,858],[531,843],[552,856],[546,877],[524,882]]
const vill=[[700,212],[1000,342],[1200,432],[1190,480],[1010,590],[990,680],[945,760],[930,880],[900,925],[800,955],[512,790],[392,640],[445,585],[565,435],[672,275]]
const cho=[[880,120],[960,130],[985,230],[935,290],[880,195]]
const inP=(x,y,P)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const[a,b]=P[i],[d,e]=P[j];if((b>y)!=(e>y)&&x<(d-a)*(y-b)/(e-b)+a)c=!c}return c}
const dS=(x,y,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1];let t=((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy);t=Math.max(0,Math.min(1,t));return Math.hypot(x-a[0]-t*dx,y-a[1]-t*dy)}
const dP=(x,y,P,cl)=>{let m=1e9;for(let i=0;i<P.length-(cl?0:1);i++)m=Math.min(m,dS(x,y,P[i],P[(i+1)%P.length]));return m}
const wet=(x,y,g)=>ponds.some(P=>inP(x,y,P)||dP(x,y,P,1)<g)
const at=(P,t)=>{let L=[],S=0;for(let i=1;i<P.length;i++){const d=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);L.push(d);S+=d}t*=S;for(let i=0;i<L.length;i++){if(t<=L[i]){const k=t/L[i];return[P[i][0]+(P[i+1][0]-P[i][0])*k,P[i][1]+(P[i+1][1]-P[i][1])*k,Math.atan2(P[i+1][1]-P[i][1],P[i+1][0]-P[i][0]),S]}t-=L[i]}return[...P.at(-1),0,S]}
// --- công trình mốc và nhà thờ họ ---
const den=[716,222,.41],chuaG=[772,290,.41],hat=[762,452,2.23]
const marks=[[...den,30],[...chuaG,20],[...hat,19]]
const clans=[[640,470],[590,520],[520,610],[600,600],[700,430],[690,800],[600,790],[760,700],[850,690],[900,650],[865,840],[760,880],[900,480],[1010,480],[1090,520],[900,555],[720,370]].map(p=>[p[0],p[1],rr(-.15,.15)+(p[0]<750?2.23:.4),13])
const lights=[] // đuốc: x,z,độ sáng
const flames=[],people=[]
const group=(x,z,a,n,big)=>{for(let i=0;i<n;i++){const k=i*4.2,sd=(i%2?1:-1)*2.3;const px=x-Math.cos(a)*k-Math.sin(a)*sd,pz=z-Math.sin(a)*k+Math.cos(a)*sd;people.push([px,pz,a,i<2?0:i%5==2?2:i==4&&big?1:3]);if(i%3==0||i<2)flames.push([px+.8,5.6,pz,big?1.25:1])}lights.push([x-Math.cos(a)*n*2,z-Math.sin(a)*n*2,big?70:46])}
for(let i=0;i<9;i++){const p=at(lang,.12+i*.052);group(p[0],p[1],p[2]+Math.PI,9,1)}
for(let i=0;i<4;i++){const p=at(chợ,.27+i*.03);group(p[0],p[1],p[2]+Math.PI,8,1)}
clans.forEach(c=>{const f=[c[0]+Math.sin(c[2])*14,c[1]+Math.cos(c[2])*14];group(f[0],f[1],c[2],7,0)})
;[den,chuaG,hat].forEach(m=>lights.push([m[0]+Math.sin(m[2])*16,m[1]+Math.cos(m[2])*16,85]))
const warm=(x,z)=>{let v=0;for(const l of lights){const d=Math.hypot(x-l[0],z-l[1])/l[2];v+=Math.exp(-d*d*2.2)}return Math.min(v,1.5)}
// --- mặt đất vẽ bằng canvas ---
const G=[-700,-1000,2600],TS=4096,cv=document.createElement('canvas');cv.width=cv.height=TS;const c=cv.getContext('2d'),k=TS/G[2]
c.setTransform(k,0,0,k,-G[0]*k,-G[1]*k)
c.fillStyle='#33472f';c.fillRect(-700,-1000,2600,2600)
const fields=['#3c5a34','#48683a','#35522f','#55703c','#5b5a3a','#41603a','#2f4a35']
c.save();c.translate(700,500);c.rotate(.53);for(let x=-1700;x<1700;x+=62)for(let y=-1700;y<1700;){const h=rr(28,80);c.fillStyle=fields[R()*7|0];c.fillRect(x+1.5,y+1.5,59,h-3);c.strokeStyle='rgba(20,30,18,.35)';c.lineWidth=.5;for(let q=x+4;q<x+59;q+=4){c.beginPath();c.moveTo(q,y+2);c.lineTo(q,y+h-2);c.stroke()}y+=h}c.restore()
const poly=P=>{c.beginPath();P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath()}
c.fillStyle='#4b4636';c.strokeStyle='#3d4a30';c.lineWidth=12;poly(vill);c.stroke();c.fill();poly(cho);c.fill()
for(let i=0;i<9000;i++){const x=rr(380,1200),y=rr(200,960);if(inP(x,y,vill)){c.fillStyle=['#5a5340','#3f4a30','#544a3a','#465034'][R()*4|0];c.fillRect(x,y,rr(2,7),rr(2,7))}}
ponds.forEach(P=>{poly(P);c.strokeStyle='#56603f';c.lineWidth=7;c.stroke()})
c.lineJoin=c.lineCap='round';for(const pass of[0,1])roads.forEach(([P,w])=>{c.beginPath();P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.strokeStyle=pass?'#8b8169':'#4c4636';c.lineWidth=pass?w-2:w+2;c.stroke()})
marks.concat(clans).forEach(m=>{c.save();c.translate(m[0],m[1]);c.rotate(-m[2]);c.fillStyle='#8f6f52';const r=m[3];c.fillRect(-r*.9,-r*.6,r*1.8,r*1.9);c.strokeStyle='#6d5440';c.lineWidth=.4;for(let q=-r*.9;q<r*.9;q+=3){c.beginPath();c.moveTo(q,-r*.6);c.lineTo(q,r*1.3);c.stroke()}c.restore()})
const lm=document.createElement('canvas');lm.width=lm.height=2048;const e=lm.getContext('2d'),k2=2048/G[2];e.fillStyle='#000';e.fillRect(0,0,2048,2048);e.setTransform(k2,0,0,k2,-G[0]*k2,-G[1]*k2);e.globalCompositeOperation='lighter'
const glow=(x,z,r,a,col)=>{const g=e.createRadialGradient(x,z,0,x,z,r);g.addColorStop(0,`rgba(${col},${a})`);g.addColorStop(.35,`rgba(${col},${a*.4})`);g.addColorStop(1,`rgba(${col},0)`);e.fillStyle=g;e.fillRect(x-r,z-r,2*r,2*r)}
lights.forEach(l=>glow(l[0],l[1],l[2]*1.1,.55,'255,140,50'));flames.forEach(f=>glow(f[0],f[2],14,.35,'255,150,60'));glow(530,862,46,.7,'70,190,255')
const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=16
const lx=new T.CanvasTexture(lm);lx.colorSpace=T.SRGBColorSpace
// nền đất khoét lỗ tại ao để thấy mặt nước thấp hơn
const sh=new T.Shape([[-700,-1000],[1900,-1000],[1900,1600],[-700,1600]].map(p=>new T.Vector2(p[0],-p[1])))
const shp=P=>new T.Shape(P.map(p=>new T.Vector2(p[0],-p[1])))
const gMat=new T.MeshStandardMaterial({map:tx,emissiveMap:lx,emissive:0xffffff,emissiveIntensity:.62,roughness:1})
const gG=new T.PlaneGeometry(2600,2600);const gr=new T.Mesh(gG,gMat);gr.rotation.x=-Math.PI/2;gr.position.set(600,0,300);gr.receiveShadow=true;sc.add(gr)
const far=new T.Mesh(new T.PlaneGeometry(9000,9000),new T.MeshStandardMaterial({color:0x2c4030,roughness:1}));far.rotation.x=-Math.PI/2;far.position.y=-1.5;sc.add(far)
const wg=new T.ShapeGeometry(ponds.map(shp));const ref=new Reflector(wg,{textureWidth:W,textureHeight:H,color:0x9fb4c4,clipBias:.0})
ref.material.fragmentShader=`uniform vec3 color;uniform sampler2D tDiffuse;varying vec4 vUv;varying vec2 vP;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 w=vec2(n(vP*vec2(.35,1.1))-.5,n(vP*vec2(.3,1.4)+9.)-.5);vec4 u=vUv;u.xy+=w*vec2(.006,.028)*u.w;vec3 c=vec3(0);for(int i=-3;i<=3;i++){c+=texture2DProj(tDiffuse,u+vec4(0.,float(i)*.0035*u.w,0.,0.)).rgb;}c/=7.;
gl_FragColor=vec4(c*.95*color+vec3(.002,.009,.016),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`
ref.material.vertexShader=ref.material.vertexShader.replace('varying vec4 vUv;','varying vec4 vUv;varying vec2 vP;').replace('vUv = textureMatrix','vP=position.xy;vUv = textureMatrix')
ref.rotation.x=-Math.PI/2;ref.position.y=.25;sc.add(ref)
// đảo giữa ao vuông
const ig=new T.ExtrudeGeometry(shp(isl),{depth:1.6,bevelEnabled:true,bevelSize:1.5,bevelThickness:.8,bevelSegments:2});const im=new T.Mesh(ig,new T.MeshStandardMaterial({color:0x42583a,roughness:1,emissive:0x1b6a90,emissiveIntensity:.35}));im.rotation.x=-Math.PI/2;im.receiveShadow=true;sc.add(im)
// --- ánh sáng ---
sc.add(new T.HemisphereLight(0x5b80c0,0x1a2418,1.15));const sun=new T.DirectionalLight(0x93b4ff,1.25);sun.position.set(250,520,900);sun.target.position.set(700,0,560);sun.castShadow=true;sun.shadow.mapSize.set(4096,4096);Object.assign(sun.shadow.camera,{left:-520,right:520,top:520,bottom:-520,near:10,far:1500});sun.shadow.bias=-.0006;sun.shadow.normalBias=.4;sc.add(sun,sun.target)
const pl=(x,y,z,col,i,d)=>{const l=new T.PointLight(col,i,d,1.6);l.position.set(x,y,z);sc.add(l)}
;[den,chuaG,hat].forEach(m=>pl(m[0]+Math.sin(m[2])*20,12,m[1]+Math.cos(m[2])*20,0xff9a45,900,90));pl(530,15,862,0x58c8ff,420,80)
// --- hình khối nhà ---
const paint=(g,hex)=>{g=g.index?g.toNonIndexed():g;const cl=new T.Color(hex),n=g.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++){a[i*3]=cl.r;a[i*3+1]=cl.g;a[i*3+2]=cl.b}g.setAttribute('color',new T.BufferAttribute(a,3));g.deleteAttribute('uv');g.computeVertexNormals();return g}
const box=(w,h,d,x,y,z,col)=>paint(new T.BoxGeometry(w,h,d).translate(x,y,z),col)
const roof=(w,d,h,y,up,col)=>{const g=new T.PlaneGeometry(2,2,16,14),p=g.attributes.position;for(let i=0;i<p.count;i++){const u=p.getX(i),v=p.getY(i),a=Math.abs(v);p.setXYZ(i,u*w/2*(1+.05*a*up),y+h*Math.pow(1-a,1.25)+up*(Math.pow(Math.abs(u),5)*(1.1*a*a+.45)),-v*d/2)}return paint(g,col)}
const ridge=(w,y,up,col)=>{const o=[];for(let i=0;i<12;i++){const u=(i+.5)/6-1;o.push(box(w/12+.1,.7,.9,u*w/2,y+up*.45*Math.pow(Math.abs(u),5),0,col))}return mergeGeometries(o)}
const gable=(w,d,h,y,col)=>{const g=new T.BufferGeometry(),v=[];for(const x of[-w/2,w/2]){v.push(x,y,-d/2,x,y,d/2,x,y+h,0)}g.setAttribute('position',new T.Float32BufferAttribute(v,3));return paint(g,col)}
const mk=(g,o={})=>new T.MeshStandardMaterial({vertexColors:true,roughness:.85,side:T.DoubleSide,flatShading:!!o.flat})
const nha=(rc,wc)=>mergeGeometries([box(11,4,7,0,2,0,wc),roof(12.6,9.4,4,3.8,0,rc),gable(11,7.4,3.2,4,wc),box(12.6,.45,.5,0,7.8,0,'#6b3524')])
const flatN=(rc,wc)=>mergeGeometries([box(8,8,8,0,4,0,wc),box(8.8,.6,8.8,0,8.2,0,rc),box(3,2.4,3,1.5,9.6,-1.5,wc)])
const types=[nha('#b5573a','#d3c3a0'),nha('#93422e','#c9b78f'),nha('#a5694a','#bdb193'),nha('#7d8794','#b9b7ab'),flatN('#8c8a86','#cfc8b4')]
const homes=types.map(()=>[]),win=[]
const ok=[];const blocked=(x,z)=>marks.some(m=>Math.hypot(x-m[0],z-m[1])<m[3]+9)||clans.some(m=>Math.hypot(x-m[0]-Math.sin(m[2])*6,z-m[1]-Math.cos(m[2])*6)<20)
const grid=new Map(),near=(x,z,r)=>{const a=x/16|0,b=z/16|0;for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)for(const p of grid.get((a+i)+','+(b+j))||[])if(Math.hypot(p[0]-x,p[1]-z)<r)return true;return false}
const add=(x,z)=>{const q=(x/16|0)+','+(z/16|0);grid.has(q)||grid.set(q,[]);grid.get(q).push([x,z])}
const m4=new T.Matrix4(),q4=new T.Quaternion(),up=new T.Vector3(0,1,0)
const rot=(x,z)=>{let b=1e9,a=0;for(const[P]of roads)for(let i=0;i<P.length-1;i++){const d=dS(x,z,P[i],P[i+1]);if(d<b){b=d;a=Math.atan2(P[i+1][1]-P[i][1],P[i+1][0]-P[i][0])}}return[-a,b]}
for(let i=0;i<26000;i++){const x=rr(375,1205),z=rr(140,960),v=inP(x,z,vill);if(!v)continue;let rd=1e9;for(const[P,w]of roads)rd=Math.min(rd,dP(x,z,P)-w/2);if(rd<6.5||wet(x,z,8)||blocked(x,z)||near(x,z,12.6))continue;add(x,z);let[a]=rot(x,z);if(R()<.3)a+=Math.PI/2;a+=rr(-.08,.08);const t=[0,0,0,1,1,2,2,3,4][R()*9|0],k=rr(.85,1.1),w=warm(x,z);homes[t].push([x,z,a,k,w]);if(R()<.62)win.push([x,z,a,k,t])}
homes.forEach((L,t)=>{const m=new T.InstancedMesh(types[t],mk(),L.length);m.castShadow=m.receiveShadow=true;L.forEach((h,i)=>{q4.setFromAxisAngle(up,h[2]);m.setMatrixAt(i,m4.compose(new T.Vector3(h[0],0,h[1]),q4,new T.Vector3(h[3],h[3]*rr(.9,1.15),h[3])));const w=h[4],j=rr(.82,1.1);m.setColorAt(i,new T.Color(j*(.8+w*1.5),j*(.8+w*.75),j*(.85+w*.1)))});sc.add(m)})
// cửa sổ sáng đèn
{const g=new T.BoxGeometry(1.7,1.8,.3),m=new T.InstancedMesh(g,new T.MeshBasicMaterial(),win.length*4);let n=0;win.forEach(h=>{for(const sd of[-1,1])for(const u of[-2.4,2.4]){const hw=h[4]==4?4.1:3.6;const lx=u*h[3],lz=sd*hw*h[3],ca=Math.cos(h[2]),sa=Math.sin(h[2]);q4.setFromAxisAngle(up,h[2]);m.setMatrixAt(n,m4.compose(new T.Vector3(h[0]+lx*ca+lz*sa,2.3,h[1]-lx*sa+lz*ca),q4,new T.Vector3(1,1,1)));const b=rr(.7,1.6);m.setColorAt(n++,new T.Color(1.5*b,.75*b,.25*b))}});sc.add(m)}
// đền, chùa, đám hát, nhà thờ họ
const temple=(w,d,tier)=>{const U=w*.075;const o=[box(w*1.15,1.4,d*1.3,0,.7,0,'#8d8674'),box(w*.86,5.5,d*.7,0,4,0,'#7a2f22')];for(let i=0;i<6;i++)o.push(box(.8,5.6,.8,-w*.44+i*w*.88/5,4.2,d*.46,'#a13a26'));o.push(roof(w*1.12,d*1.25,5,6.6,U,'#9c4a30'),gable(w*.86,d*.9,4,6.6,'#8a3a28'),ridge(w*1.1,11.5,U,'#d8b46a'));if(tier){o.push(box(w*.5,3,d*.36,0,12,0,'#7a2f22'),roof(w*.7,d*.7,4,13,U*.8,'#a8512f'),ridge(w*.69,17,U*.8,'#e2bd70'))}return mergeGeometries(o)}
const put=(g,x,z,a,k=1,em=0)=>{const m=new T.Mesh(g,mk());m.material.emissive=new T.Color(em);m.position.set(x,0,z);m.rotation.y=a;m.scale.setScalar(k);m.castShadow=m.receiveShadow=true;sc.add(m);return m}
const door=(x,z,a,w,f,k=1)=>{const g=new T.Mesh(new T.PlaneGeometry(w,3.6),new T.MeshBasicMaterial({color:new T.Color(2.2,1.05,.35),side:2}));g.position.set(x+Math.sin(a)*f,3.6*k,z+Math.cos(a)*f);g.rotation.y=a;sc.add(g)}
put(temple(30,15,1),den[0]-7,den[1]-15,den[2],1.3);door(den[0]-7,den[1]-15,den[2],22,7.4,1.3);put(temple(24,12,0),den[0],den[1]+2,den[2]);door(den[0],den[1]+2,den[2],17,4.6)
put(temple(24,12,1),chuaG[0],chuaG[1],chuaG[2]);door(chuaG[0],chuaG[1],chuaG[2],17,4.6)
const ha=hat[2]-.0;put(temple(26,13,1),hat[0],hat[1],.9,1,0x2a0f05);door(hat[0],hat[1],.9,18,5)
clans.forEach(q=>{put(temple(15,9,0),q[0],q[1],q[2],1,0x341206);door(q[0],q[1],q[2],10,3.2,.9)})
// chợ: dãy nhà lồng mái đỏ
const hall=mergeGeometries([roof(34,11,3.5,4.5,0,'#a83f30'),...[-15,-5,5,15].flatMap(x=>[-4,4].map(z=>box(.8,4.6,.8,x,2.3,z,'#b9b19c')))]);[[893,155],[912,164],[931,173],[905,200],[950,195],[940,225]].forEach((p,i)=>put(hall,p[0],p[1],i==3||i==5?-.45:1.08))
// phế tích + cột đuốc trên đảo (hư cấu)
const ru=[box(15,1.2,11,0,2.6,0,'#75786c'),box(11,1.2,8,0,3.6,0,'#81857a')];for(const[x,z,h]of[[-4.4,-3,7],[4.4,-3,4],[-4.4,3,3],[4.4,3,8.5],[0,-3,2.4]])ru.push(box(1.1,h,1.1,x,4+h/2,z,'#8f948a'));put(mergeGeometries(ru),530,860,.5)
// --- cây ---
const blob=(r,x,y,z,col)=>{const g=new T.IcosahedronGeometry(r,1).translate(x,y,z);return paint(g,col)}
const tree=mergeGeometries([box(1,5,1,0,2.5,0,'#4a3a2a'),blob(3.6,0,7,0,'#3f6336'),blob(2.7,2.4,6,1,'#35562f'),blob(2.6,-2.2,6.3,-.8,'#4a7040')])
const cau=(()=>{const o=[box(.55,13,.55,0,6.5,0,'#7d7762')];for(let i=0;i<9;i++){const a=i/9*6.283,g=new T.PlaneGeometry(6,1.1,5,1),p=g.attributes.position;for(let j=0;j<p.count;j++){const t=(p.getX(j)+3)/6,y=p.getY(j)*(1-t*.8);p.setXYZ(j,t*5,1.6*Math.sin(t*2.6)-t*t*2.6,y)}g.rotateY(a).translate(0,13,0);o.push(paint(g,'#4d7a42'))}return mergeGeometries(o)})()
const tL=[],cL=[];for(let i=0;i<26000;i++){const x=rr(330,1240),z=rr(110,1040);if(wet(x,z,3)||blocked(x,z)||roads.some(([P,w])=>dP(x,z,P)<w/2+2.5))continue;const v=inP(x,z,vill);const b=Math.min(...ponds.slice(0,9).map(P=>dP(x,z,P,1)));const e2=dP(x,z,vill,1);const pr=b<9?.6:e2<9?.5:v?.3:.006;if(R()>pr||near(x,z,v?8:7))continue;(R()<.24?cL:tL).push([x,z,rr(.6,1.15)])}
;[[513,862],[520,874],[543,870],[546,858],[517,852]].forEach(p=>tL.push([...p,rr(.6,.85)]))
tL.push([736,240,2.1],[748,468,1.5],[788,294,1.7])
const inst=(g,L)=>{const m=new T.InstancedMesh(g,mk(g),L.length);m.castShadow=m.receiveShadow=true;L.forEach((t,i)=>{q4.setFromAxisAngle(up,rr(0,6));m.setMatrixAt(i,m4.compose(new T.Vector3(t[0],0,t[1]),q4,new T.Vector3(t[2],t[2]*rr(.9,1.2),t[2])));const w=warm(t[0],t[1]);m.setColorAt(i,new T.Color(.85+w*1.5,.9+w*.7,.9))});sc.add(m)};inst(tree,tL);inst(cau,cL)
// tre và làng xa, chân trời
for(const[x,z,n,r]of[[1420,150,60,90],[1100,-150,90,120],[300,-250,60,110],[1550,700,50,90],[700,-420,90,160]]){const L=[];for(let i=0;i<n;i++)L.push([x+rr(-r,r),z+rr(-r*.5,r*.5),rr(.9,1.6)]);inst(tree,L.slice(0,n>>1));const m=new T.InstancedMesh(types[0],mk(),n);L.forEach((t,i)=>{m.setMatrixAt(i,m4.compose(new T.Vector3(t[0]+6,0,t[1]+4),q4,new T.Vector3(1,1,1)))});sc.add(m);for(let i=0;i<n/3;i++)flames.push([x+rr(-r,r),4,z+rr(-r*.5,r*.5),.45])}
// --- người rước ---
const man=(rb,ht)=>mergeGeometries([paint(new T.CylinderGeometry(.55,1.05,3.6,7).translate(0,1.8,0),rb),paint(new T.SphereGeometry(.62,8,6).translate(0,4.1,0),'#e0b48c'),box(1.5,.45,.9,0,4.7,0,ht)])
const kinds=[man('#2f3b66','#20264a'),man('#c22a1e','#1b1512'),man('#2f3b66','#20264a'),man('#3d4d7d','#1c2240')]
kinds.forEach((g,t)=>{const L=people.filter(p=>p[3]==t);if(!L.length)return;const m=new T.InstancedMesh(g,mk(),L.length);m.castShadow=true;L.forEach((p,i)=>{q4.setFromAxisAngle(up,-p[2]);m.setMatrixAt(i,m4.compose(new T.Vector3(p[0],.2,p[1]),q4,new T.Vector3(1.1,1.1,1.1)));m.setColorAt(i,new T.Color(2,1.6,1.3))});sc.add(m)})
const fl=[];people.filter(p=>p[3]==2).forEach((p,i)=>{fl.push(box(.2,11,.2,p[0],5.5,p[1],'#6b4a2a'),paint(new T.PlaneGeometry(3.4,3.4).rotateY(-p[2]).translate(p[0]+Math.cos(p[2])*1.8,9.2,p[1]+Math.sin(p[2])*1.8),['#ff4a30','#ffc83a','#ff4a30','#58b06a'][i%4]))});const fm=new T.Mesh(mergeGeometries(fl),mk());fm.material.emissive=new T.Color(0x3a1a08);sc.add(fm)
// thuyền nan và người chơi trên ao vuông
const boat=new T.Group();{const g=new T.SphereGeometry(1,14,8,0,6.283,Math.PI/2,Math.PI/2),m=new T.Mesh(g,new T.MeshStandardMaterial({color:0x7a5430,side:2,roughness:.8}));m.scale.set(6.5,1.7,1.9);m.position.y=1.7;boat.add(m);const a=new T.Mesh(man('#e8dcc0','#caa35a'),mk());a.position.set(.8,.4,0);a.scale.setScalar(1.1);const b=new T.Mesh(man('#c22a1e','#1b1512'),mk());b.position.set(-2.4,.4,0);b.scale.setScalar(1.05);boat.add(a,b)}
boat.position.set(507,.3,884);boat.rotation.y=.75;boat.scale.setScalar(1.25);sc.add(boat);people.length;flames.push([510.5,9.2,881,1.1]);{const p=new T.Mesh(new T.CylinderGeometry(.16,.16,6,5),new T.MeshStandardMaterial({color:0x6b4a2a}));p.position.set(510.2,6.4,881.3);sc.add(p)}pl(511,9,881,0xffa050,260,45)
// --- lửa đuốc ---
const fc=document.createElement('canvas');fc.width=fc.height=64;{const f=fc.getContext('2d'),g=f.createRadialGradient(32,36,0,32,36,30);g.addColorStop(0,'#fff');g.addColorStop(.18,'rgba(255,225,150,1)');g.addColorStop(.45,'rgba(255,140,40,.45)');g.addColorStop(1,'rgba(255,80,0,0)');f.fillStyle=g;f.fillRect(0,0,64,64)}
const ft=new T.CanvasTexture(fc);ft.colorSpace=T.SRGBColorSpace
const spr=(x,y,z,s,col)=>{const m=new T.Sprite(new T.SpriteMaterial({map:ft,color:col,blending:T.AdditiveBlending,depthWrite:false,transparent:true}));m.position.set(x,y,z);m.scale.set(s,s*1.25,1);sc.add(m)}
const fcol=new T.Color(1.7,1.25,.95);flames.forEach(f=>spr(f[0],f[1]+.6,f[2],4.6*f[3],fcol))
const bl=new T.Color(.45,1.6,2.6);const wc=document.createElement('canvas');wc.width=wc.height=64;{const f=wc.getContext('2d'),g=f.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'#fff');g.addColorStop(.2,'rgba(200,240,255,.8)');g.addColorStop(1,'rgba(80,190,255,0)');f.fillStyle=g;f.fillRect(0,0,64,64)}
const wt=new T.CanvasTexture(wc);for(const[y,s,o]of[[13,7,.9],[13,24,.16]]){const m=new T.Sprite(new T.SpriteMaterial({map:wt,color:bl,opacity:o,blending:T.AdditiveBlending,depthWrite:false,transparent:true}));m.position.set(530,y,860);m.scale.set(s,s*1.2,1);sc.add(m)}
// --- trời sao, không trăng (đêm 30) ---
const sky=new T.Mesh(new T.SphereGeometry(5000,32,24),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 p;void main(){float h=max(p.y,0.);vec3 c=mix(vec3(.011,.021,.046),vec3(.0035,.008,.024),smoothstep(0.,.5,h));c+=vec3(.010,.006,.002)*exp(-h*18.)*smoothstep(0.,.03,h);gl_FragColor=vec4(c,1.);}'}));sc.add(sky)
{const v=[],cl=[];for(let i=0;i<4200;i++){const a=rr(0,6.283),y=Math.pow(R(),1.5)*.75+.012,r=Math.sqrt(1-y*y);v.push(4700*r*Math.cos(a),4700*y,4700*r*Math.sin(a));const b=Math.pow(R(),4)*.75+.1;cl.push(b*.85,b*.93,b)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('color',new T.Float32BufferAttribute(cl,3));sc.add(new T.Points(g,new T.PointsMaterial({size:1.9*Z,sizeAttenuation:false,vertexColors:true,fog:false})))}
// --- kết xuất ---
const comp=new EffectComposer(ren,new T.WebGLRenderTarget(W,H,{type:T.HalfFloatType,samples:4}));comp.addPass(new RenderPass(sc,cam));comp.addPass(new UnrealBloomPass(new T.Vector2(W/2,H/2),.5,.55,.82));comp.addPass(new OutputPass());comp.render()
const lab=(x,y,z,t,cls='')=>{const p=new T.Vector3(x,y,z).project(cam),d=document.createElement('div');d.className='l '+cls;d.textContent=t;d.style.left=(p.x+1)/2*W/Z+'px';d.style.top=(1-p.y)/2*H/Z+'px';document.getElementById('o').append(d)}
if(!location.search.includes('trong')){lab(den[0],26,den[1],'Đền Đông');lab(chuaG[0],24,chuaG[1],'Chùa Gạo');lab(920,14,185,'Chợ Gạo');lab(hat[0],23,hat[1],'Đám Hát');lab(530,22,860,'?','g')}
document.title='xong '+homes.flat().length+' nhà'
