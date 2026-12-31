import * as T from 'three'
import {Reflector} from 'three/addons/objects/Reflector.js'
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js'
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js'
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js'
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import * as CL from './cuoi_lang_so.js'
import {Gom} from './hinh_nguoi.js'
import {CHAN} from './dang_ky.js'
import {NHE as MUC_NHE} from './muc_may.js'
import {dungNguoi,chonDo} from './dung_nguoi.js'
import{rongDen,batQuaiDen}from'./rong_den.js'
import{MAU_MAIN as MD}from'./do_vat.js'
import{datVat}from'./vat_xa.js'
// ===== Làng Gạo: đường chính. Đơn vị mét, x sang đông, z xuống nam. Toạ độ đo trên ảnh vệ tinh =====
let sd=5;const R=()=>(sd=(sd*16807)%2147483647)/2147483647,rr=(a,b)=>a+(b-a)*R(),pick=a=>a[R()*a.length|0]
const NHE=new URLSearchParams(location.search).has('dt')||(!new URLSearchParams(location.search).has('s')&&matchMedia('(pointer:coarse)').matches),PI=Math.PI,V=(x,y,z)=>new T.Vector3(x,y,z),Q=new URLSearchParams(location.search)
const giuR=f=>{const a=sd;f();sd=a}
const px=(x,y)=>[(x-750)/.9,(y-500)/.9]
const C=new T.CatmullRomCurve3([[455,836],[494,796],[572,718],[632,656],[683,598],[728,540],[765,482],[800,430],[835,385],[860,330],[866,268],[870,235]].map(p=>V(px(...p)[0],0,px(...p)[1])),false,'catmullrom',.5);C.arcLengthDivisions=1200
const LEN=C.getLength(),S0=C.getLengths(1200)[0],T0=(()=>{const a=V(...[px(494,796)[0],0,px(494,796)[1]]);let b=0,m=1e9;for(let i=0;i<=200;i++){const d=C.getPointAt(i/1000).distanceTo(a);if(d<m){m=d;b=i/1000}}return b*LEN})()
// tuyến 1: đường làng (s từ 0), tuyến 2: đường Chợ Gạo (s từ 1000), tuyến 3: đường cạnh Đền Đông (s từ 2000)
const cg=P=>{const c=new T.CatmullRomCurve3(P.map(p=>V(px(...p)[0],0,px(...p)[1])),false,'catmullrom',.5);c.arcLengthDivisions=900;return c}
const C2=cg([[395,-50],[440,-20],[540,60],[600,118],[656,168],[691,186],[723,198],[755,210],[789,227],[839,246],[868,261],[905,278],[945,298]]),C3=cg([[762,213],[756,230],[742,254],[728,278],[712,304],[694,335],[678,362],[662,388]]),LEN2=C2.getLength(),LEN3=C3.getLength()
// tuyến 4: đường Chợ Gạo kéo dài ra Phố Mới, Cầu Gạo, nghĩa trang (s từ 3000, nối vào cuối tuyến 2)
const cM=P=>{const c=new T.CatmullRomCurve3(P.map(p=>V(p[0],0,p[1])),false,'catmullrom',.5);c.arcLengthDivisions=900;return c}
// đo trên bản đồ phóng 19–20 (31/12/2026); mét trong hệ toạ độ làng
const C4=cM([[216.7,-224.4],[240,-203],[268.1,-189.3],[338.1,-155],[405.3,-123.5],[458.2,-102.6],[494,-85.3],[527.6,-69],[550,-58.7],[599,-41.9],[645.2,-30.7],[694.2,-13.9],[746,.1],[824.3,25.3],[858.7,34],[905,50],[1015.8,97.6],[1116.6,114.4],[1135,117.7]]),LEN4=C4.getLength()
// đoạn đường chạy tiếp sau cổng nghĩa trang (s từ 7000), chỉ để vẽ cho liền mắt, xe không chạy tới
const C8=cM([[1135,117.7],[1200,129.4],[1295.7,148]]),LEN8=C8.getLength()
// tuyến 5: từ cuối làng ra đường vành đai 2 (s từ 4000, nối vào đầu tuyến 1 theo chiều ngược lại)
const C5=new T.CatmullRomCurve3(CL.DUONG5.map(p=>{const[x,z]=CL.q(...p);return V(x,0,z)}),false,'catmullrom',.5);C5.arcLengthDivisions=600;const LEN5=C5.getLength()
// tuyến 6: từ ngã tư chợ đi thẳng lên trường cấp 2 (s từ 5000); tuyến 7: vòng trong khu đô thị (s từ 6000)
const C6=cM([[128.9,-266.7],[145,-292],[163.8,-322.7],[210.8,-384.3],[257.5,-448.7],[294.7,-500.5],[333.9,-556.5],[348,-575],[375,-613]]),LEN6=C6.getLength()
const C7=cM([[692.6,-14.4],[684.8,6.8],[672.7,39.6],[652,95.9],[633.7,145.6],[619.5,184.1],[614.5,192.4],[606.7,195.7],[595.9,193],[562.1,180.6],[534,170.2],[493.6,155.4],[483.9,150],[480.2,141.4],[482.2,131.5],[496.7,92],[513.9,45.1],[534.7,-11.2],[550,-58.7]]),LEN7=C7.getLength()
const at=s=>{const[c,u]=s>=6990?[C8,(s-7000)/LEN8]:s>=5990?[C7,(s-6000)/LEN7]:s>=4990?[C6,(s-5000)/LEN6]:s>=3990?[C5,(s-4000)/LEN5]:s>=2990?[C4,(s-3000)/LEN4]:s>=1990?[C3,(s-2000)/LEN3]:s>=990?[C2,(s-1000)/LEN2]:[C,(s+T0)/LEN],k=Math.min(1,Math.max(0,u));return[c.getPointAt(k),c.getTangentAt(k)]}
const DANHA=[],TUYEN=[];for(let s=-20;s<740;s+=4)TUYEN.push([0,at(s)[0]]);for(let s=0;s<LEN2;s+=4)TUYEN.push([1,at(1000+s)[0]]);for(let s=0;s<LEN3;s+=4)TUYEN.push([2,at(2000+s)[0]]);for(let s=0;s<LEN4;s+=4)TUYEN.push([3,at(3000+s)[0]]);for(let s=0;s<LEN6;s+=4)TUYEN.push([5,at(5000+s)[0]]);for(let s=0;s<LEN7;s+=4)TUYEN.push([6,at(6000+s)[0]])
const ganDuong=(p,r,bo)=>TUYEN.some(([k,q])=>k!==bo&&(q.x-p.x)**2+(q.z-p.z)**2<r*r)
const pt=(s,d,y=0)=>{const[p,t]=at(s);return V(p.x-t.z*d,y,p.z+t.x*d)}
const SMAX=735
// ===== vật liệu có hoạ tiết =====
// ảnh vân vẽ bằng canvas; điện thoại dùng bản thu nhỏ, mã vẽ vẫn theo cỡ gốc w x h
// điện thoại khoẻ (iPhone màn nét gấp ba, Android nhiều bộ nhớ) thì vẽ nét hơn
const MANH=typeof navigator!=='undefined'&&MUC_NHE<2&&(/[?&]manh\b/.test(location.search)||(/iPhone|iPad|Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1&&devicePixelRatio>=2&&!/[?&]yeu\b/.test(location.search))||(navigator.deviceMemory>=8&&devicePixelRatio>=2.5&&/Android/.test(navigator.userAgent)))
const DTV=typeof matchMedia!=='undefined'&&(matchMedia('(pointer:coarse)').matches||/[?&]dt\b/.test(location.search)),tex=(w,h,f)=>{const S=w*h,k=DTV?Math.min(S>6e4?(MANH?.9:.62):1,Math.sqrt((S>1.5e6&&w>1500?(MANH?1.3e6:5.3e5):(MANH?7.5e5:2.63e5))/S)):Math.min(1,Math.sqrt(2.1e6/S)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(w*k));c.height=Math.max(1,Math.round(h*k));const x=c.getContext('2d');if(k<1)x.scale(c.width/w,c.height/h);f(x,w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t}
const dom=(c,w,h,n,a,b,al,s)=>{for(let i=0;i<n;i++){const g=rr(a,b)|0;c.fillStyle=`rgba(${g},${g-2},${g-6},${al})`;c.fillRect(R()*w,R()*h,rr(1,s),rr(1,s))}}
const loang=(c,w,h,n,k)=>{for(let i=0;i<n*5;i++){const x=R()*w,y=R()<.7?0:R()*h*.7,l=rr(20,h*.5)*(.4+R()),r=rr(1.5,11);for(const o of[-w,0,w]){const g=c.createLinearGradient(0,y,0,y+l);g.addColorStop(0,`rgba(64,60,52,${k*rr(.5,.9)})`);g.addColorStop(1,'rgba(64,60,52,0)');c.fillStyle=g;c.beginPath();c.moveTo(x+o-r,y);c.lineTo(x+o+r,y);c.lineTo(x+o+r*rr(.1,.8),y+l);c.lineTo(x+o-r*rr(.1,.6),y+l);c.fill()}}const g=c.createLinearGradient(0,h,0,h*.72);g.addColorStop(0,`rgba(92,84,66,${k*1.5})`);g.addColorStop(1,'rgba(92,84,66,0)');c.fillStyle=g;c.fillRect(0,h*.72,w,h*.28)}
const M={}
const mat=(k,o,sz)=>{M[k]=new T.MeshStandardMaterial({vertexColors:true,roughness:.9,side:2,...o});M[k].userData.sz=sz||1}
mat('tron',{});mat('kim',{roughness:.45,metalness:.35})
mat('tuong',{map:tex(512,512,(c,w,h)=>{c.fillStyle='#f4f1ea';c.fillRect(0,0,w,h);dom(c,w,h,5000,190,250,.25,4);loang(c,w,h,16,.10)})},4)
mat('cu',{map:tex(512,512,(c,w,h)=>{c.fillStyle='#e4dfd3';c.fillRect(0,0,w,h);dom(c,w,h,9000,120,235,.25,5);loang(c,w,h,46,.26);for(let i=0;i<14;i++){c.fillStyle=`rgba(150,116,88,${rr(.25,.6)})`;c.beginPath();const x=R()*w,y=h-R()*170;for(let j=0;j<9;j++){const a=j/9*6.28;c.lineTo(x+Math.cos(a)*rr(8,34),y+Math.sin(a)*rr(6,24))}c.fill()}})},4)
mat('ngoi',{map:tex(512,512,(c,w,h)=>{c.fillStyle='#5a3427';c.fillRect(0,0,w,h);for(let j=0;j<16;j++)for(let i=-1;i<17;i++){const v=rr(-34,30),x=i*32+(j%2)*16,y=j*32;c.fillStyle=`rgb(${196+v|0},${150+v*.8|0},${132+v*.7|0})`;c.beginPath();c.moveTo(x+1,y);c.lineTo(x+31,y);c.lineTo(x+31,y+20);c.quadraticCurveTo(x+16,y+36,x+1,y+20);c.fill();if(R()<.16){c.fillStyle='rgba(60,66,44,.45)';c.fillRect(x+3,y+3,rr(6,24),rr(5,18))}}})},2.6)
mat('ton',{roughness:.6,map:tex(256,64,(c,w,h)=>{for(let i=0;i<w;i++){const v=205+44*Math.sin(i/w*16*PI);c.fillStyle=`rgb(${v},${v},${v})`;c.fillRect(i,0,1,h)}dom(c,w,h,160,90,150,.25,7)})},1.6)
mat('xep',{roughness:.55,metalness:.25,map:tex(256,256,(c,w,h)=>{c.fillStyle='#4a4a48';c.fillRect(0,0,w,h);for(let i=0;i<16;i++){c.fillStyle='#e9e9e4';c.fillRect(i*16+2,0,8,h);c.fillStyle='rgba(0,0,0,.25)';c.fillRect(i*16+8,0,2,h)}c.strokeStyle='#d8d8d2';c.lineWidth=4;for(const y of[40,120,200])for(let i=0;i<16;i++){c.beginPath();c.moveTo(i*16,y-22);c.lineTo(i*16+16,y+22);c.moveTo(i*16+16,y-22);c.lineTo(i*16,y+22);c.stroke()}})},2)
mat('cuon',{roughness:.5,metalness:.3,map:tex(64,256,(c,w,h)=>{for(let j=0;j<h;j++){const v=200+42*Math.sin(j/h*24*PI);c.fillStyle=`rgb(${v},${v},${v})`;c.fillRect(0,j,w,1)}})},2)
mat('chop',{map:tex(128,256,(c,w,h)=>{c.fillStyle='#f0f0ea';c.fillRect(0,0,w,h);c.fillStyle='rgba(0,0,0,.55)';c.fillRect(62,0,4,h);for(const x of[10,74])for(let j=0;j<16;j++){c.fillStyle='rgba(0,0,0,.34)';c.fillRect(x,14+j*15,44,7)}c.strokeStyle='rgba(0,0,0,.4)';c.lineWidth=5;c.strokeRect(2,2,w-4,h-4)})},0)
const KE=(c,w,h,nen)=>{c.fillStyle=nen;c.fillRect(0,0,w,h);for(let j=0;j<5;j++){const y=40+j*66;c.fillStyle='#d9c9a6';c.fillRect(0,y+44,w,5);let x=4;while(x<w-14){const a=rr(10,30),b=rr(18,42);c.fillStyle=`hsl(${pick([2,12,40,48,120,205,340])},${rr(55,85)}%,${rr(42,66)}%)`;c.fillRect(x,y+44-b,a,b);c.fillStyle='rgba(255,255,255,.35)';c.fillRect(x+2,y+50-b,a-4,4);x+=a+2}}}
const hang=tex(512,384,(c,w,h)=>KE(c,w,h,'#3a3128')),kinh=tex(256,256,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#6e7b80');g.addColorStop(1,'#39393a');c.fillStyle=g;c.fillRect(0,0,w,h);for(let i=0;i<6;i++){c.fillStyle=`hsla(${R()*360},35%,55%,.35)`;c.fillRect(R()*w,90+R()*90,rr(15,40),rr(30,90))}c.fillStyle='rgba(255,255,255,.12)';c.beginPath();c.moveTo(40,0);c.lineTo(110,0);c.lineTo(20,h);c.lineTo(-50,h);c.fill();c.strokeStyle='#d6d6d0';c.lineWidth=7;c.strokeRect(3,3,w-6,h-6);c.fillStyle='#d6d6d0';c.fillRect(125,0,6,h)})
mat('hang',{map:hang,emissiveMap:hang,emissive:0xffffff,emissiveIntensity:.12},0);mat('kinh',{roughness:.2,map:kinh,emissiveMap:kinh,emissive:0xffd9a0,emissiveIntensity:.05},0)
mat('da',{roughness:.75,map:tex(256,256,(c,w,h)=>{c.fillStyle='#e6e8ea';c.fillRect(0,0,w,h);dom(c,w,h,5000,150,240,.3,3);loang(c,w,h,8,.10)})},2)
mat('co',{map:tex(256,256,(c,w,h)=>{c.fillStyle='#7f9a55';c.fillRect(0,0,w,h);for(let i=0;i<4200;i++){c.strokeStyle=pick(['#6b8a42','#8fb05c','#a5c06c','#5b7a38']);c.beginPath();const x=R()*w,y=R()*h;c.moveTo(x,y);c.lineTo(x+rr(-4,4),y-rr(3,9));c.stroke()}})},2.4);mat('nuoc',{roughness:.12,metalness:.35})
mat('gach',{map:tex(256,256,(c,w,h)=>{c.fillStyle='#8f8a80';c.fillRect(0,0,w,h);for(let i=0;i<4;i++)for(let j=0;j<4;j++){const v=rr(-16,16);c.fillStyle=`rgb(${236+v|0},${230+v|0},${224+v|0})`;c.fillRect(i*64+2,j*64+2,60,60)}})},1.6)
const sang=f=>{const m=f();m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n totalEmissiveRadiance*=vColor.rgb;')};return m}
M.den=sang(()=>new T.MeshStandardMaterial({vertexColors:true,emissive:0xffffff,emissiveIntensity:.35,roughness:.6,side:2}));M.den.userData.sz=1
// ===== gom khối theo đoạn 60 m =====
const sc=new T.Scene(),B=new Map();let cur=new T.Matrix4(),kho=0
const L=(s,f,d=0)=>{const[p,t]=at(s);cur=new T.Matrix4().makeBasis(V(-t.z,0,t.x),V(0,1,0),V(-t.x,0,-t.z)).setPosition(p.x-t.z*d,0,p.z+t.x*d);kho=Math.floor(s/60);L.cur=cur;f();cur=new T.Matrix4();L.cur=cur}
// LF: khung đặt ở lề phải, quay mặt ra đường. K: khung tự do
const LF=(s,f,d=0)=>{const[p,t]=at(s);K(new T.Matrix4().makeBasis(V(t.z,0,-t.x),V(0,1,0),V(t.x,0,t.z)).setPosition(p.x-t.z*d,0,p.z+t.x*d),Math.floor(s/60),f)}
const K=(m,k,f)=>{const c0=cur,k0=kho;cur=m;kho=k;L.cur=cur;f();cur=c0;kho=k0;L.cur=cur}
let KH=0,thu=null;const mau1=f=>{thu=[];cur=new T.Matrix4();L.cur=cur;f();const g=thu;thu=null;return g}
const setKho=k=>{kho=k;cur=new T.Matrix4();L.cur=cur},DAYDIEN=[],DENDUONG=[]
// thêm một khối vào nhóm vật liệu k: trải phẳng tam giác, tính pháp tuyến phẳng, toạ độ vân, màu, rồi đặt theo khung cur; làm một lượt trên mảng số cho nhanh
const CQ=new T.Color(),NM=new T.Matrix3()
const addP=(k,p,c,uv)=>{const q=c.isColor?c:CQ.set(c),r=q.r,gg=q.g,b=q.b,n=p.length/3,N=new Float32Array(p.length),a=new Float32Array(p.length),g=new T.BufferGeometry()
 for(let i=0;i<p.length;i+=9){const ax=p[i],ay=p[i+1],az=p[i+2],ux=p[i+6]-p[i+3],uy=p[i+7]-p[i+4],uz=p[i+8]-p[i+5],vx=ax-p[i+3],vy=ay-p[i+4],vz=az-p[i+5];let x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;const l=Math.sqrt(x*x+y*y+z*z)||1;x/=l;y/=l;z/=l;for(let j=0;j<9;j+=3){N[i+j]=x;N[i+j+1]=y;N[i+j+2]=z;a[i+j]=r;a[i+j+1]=gg;a[i+j+2]=b}}
 g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(N,3))
 if(thu){g.setAttribute('color',new T.BufferAttribute(a,3));g.setAttribute('kh',new T.BufferAttribute(new Float32Array(n).fill(KH),1));thu.push(g);return}
 if(!uv){const z=1/(M[k].userData.sz||1);uv=new Float32Array(n*2);for(let i=0;i<n;i++){const i3=i*3,x=Math.abs(N[i3]),y=Math.abs(N[i3+1]),e=Math.abs(N[i3+2]);if(y>.8){uv[i*2]=p[i3]*z;uv[i*2+1]=p[i3+2]*z}else if(x>e){uv[i*2]=p[i3+2]*z;uv[i*2+1]=p[i3+1]*z}else{uv[i*2]=p[i3]*z;uv[i*2+1]=p[i3+1]*z}}}
 g.setAttribute('uv',new T.BufferAttribute(uv,2));g.setAttribute('color',new T.BufferAttribute(a,3))
 const m=cur.elements,w=NM.getNormalMatrix(cur).elements;for(let i=0;i<p.length;i+=3){let x=p[i],y=p[i+1],z=p[i+2];p[i]=m[0]*x+m[4]*y+m[8]*z+m[12];p[i+1]=m[1]*x+m[5]*y+m[9]*z+m[13];p[i+2]=m[2]*x+m[6]*y+m[10]*z+m[14];x=N[i];y=N[i+1];z=N[i+2];const X=w[0]*x+w[3]*y+w[6]*z,Y=w[1]*x+w[4]*y+w[7]*z,Z=w[2]*x+w[5]*y+w[8]*z,l=Math.sqrt(X*X+Y*Y+Z*Z)||1;N[i]=X/l;N[i+1]=Y/l;N[i+2]=Z/l}
 const key=k+'|'+kho;let o=B.get(key);if(!o)B.set(key,o=[]);o.push(g)}
// thêm một khối đã có sẵn pháp tuyến mượt và màu từng đỉnh: {p,n,m,k:khớp}
const themNguoiMin=({p,n,m,k})=>{
 const g=new T.BufferGeometry()
 if(thu){g.setAttribute('kh',new T.BufferAttribute(k,1))}
 else{const w=NM.getNormalMatrix(cur);for(let i=0;i<p.length;i+=3){LV.set(p[i],p[i+1],p[i+2]).applyMatrix4(cur).toArray(p,i);LV.set(n[i],n[i+1],n[i+2]).applyMatrix3(w).normalize().toArray(n,i)}}
 g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(n,3));g.setAttribute('color',new T.BufferAttribute(m,3))
 if(thu){thu.push(g);return}
 const key='tron|'+kho;let o=B.get(key);if(!o)B.set(key,o=[]);o.push(g)
}
const trai=(A,ix,n)=>{const o=new Float32Array(ix.length*n);for(let i=0;i<ix.length;i++)for(let j=0;j<n;j++)o[i*n+j]=A[ix[i]*n+j];return o}
const add=(k,g,c,uv)=>{const P=g.attributes.position,U=uv&&!thu&&g.attributes.uv,ix=g.index&&g.index.array;addP(k,ix?trai(P.array,ix,3):Float32Array.from(P.array),c,U?(ix?trai(U.array,ix,2):Float32Array.from(U.array)):null)}
// khuôn đơn vị dựng một lần, lần sau chỉ co giãn và dời chỗ
const KHUON=new Map(),khuon=(t,f)=>{let a=KHUON.get(t);if(!a){const g=f();KHUON.set(t,a=trai(g.attributes.position.array,g.index.array,3))}return a}
const hot=(c,k)=>new T.Color(c).multiplyScalar(k)
// đưa một khối mịn dựng sẵn (do_vat.js, có pháp tuyến và màu) vào nhóm vật liệu k; mt là chỗ đặt
const themMin=(k,g,mt)=>{const x=(g.index?g.toNonIndexed():g.clone()).applyMatrix4(mt),c=x.attributes.position.count,p=x.attributes.position.array,n=x.attributes.normal.array,r=new T.BufferGeometry(),dat=(t,a,i)=>r.setAttribute(t,new T.BufferAttribute(a,i))
 if(!thu){r.setAttribute('position',x.attributes.position);r.setAttribute('normal',x.attributes.normal);const z=1/(M[k].userData.sz||1),uv=new Float32Array(c*2);for(let i=0;i<c;i++){const j=i*3,X=Math.abs(n[j]),Y=Math.abs(n[j+1]),Z=Math.abs(n[j+2]),a=Y>.7?[p[j],p[j+2]]:X>Z?[p[j+2],p[j+1]]:[p[j],p[j+1]];uv[i*2]=a[0]*z;uv[i*2+1]=a[1]*z}dat('uv',uv,2);dat('color',x.attributes.color.array,3);r.applyMatrix4(cur);const key=k+'|'+kho;if(!B.get(key))B.set(key,[]);B.get(key).push(r);return}
 dat('position',p,3);dat('normal',n,3);dat('color',x.attributes.color.array,3);dat('kh',new Float32Array(c).fill(KH),1);thu.push(r)}
const box=(k,w,h,d,x,y,z,c)=>{const q=khuon('h',()=>new T.BoxGeometry(1,1,1)),p=new Float32Array(q.length);for(let i=0;i<p.length;i+=3){p[i]=q[i]*w+x;p[i+1]=q[i+1]*h+y;p[i+2]=q[i+2]*d+z}addP(k,p,c)}
const tam=(k,w,h,x,y,z,s,c)=>add(k,new T.PlaneGeometry(w,h).rotateY(s>0?PI/2:-PI/2).translate(x,y,z),c,1) // tấm mặt tiền, s: hướng +x hay -x
const LQ=new T.Quaternion(),LU=new T.Vector3(0,1,0),LV=new T.Vector3()
const limb=(k,a,b,r,r2,c,n=7)=>{if(NHE)n=Math.max(3,n-3+(r>.1?1:0));const dx=b.x-a.x,dy=b.y-a.y,dz=b.z-a.z,l=Math.sqrt(dx*dx+dy*dy+dz*dz),q=khuon('t'+n,()=>new T.CylinderGeometry(1,1,1,n,1)),p=new Float32Array(q.length),Q_=LQ.setFromUnitVectors(LU,LV.set(dx/l,dy/l,dz/l)),cx=(a.x+b.x)/2,cy=(a.y+b.y)/2,cz=(a.z+b.z)/2;for(let i=0;i<p.length;i+=3){const t=q[i+1]>0?r2:r;LV.set(q[i]*t,q[i+1]*l,q[i+2]*t).applyQuaternion(Q_);p[i]=LV.x+cx;p[i+1]=LV.y+cy;p[i+2]=LV.z+cz}addP(k,p,c)}
const cauP=(k,o,r,c,s,n)=>{const q=khuon('c'+n,()=>new T.SphereGeometry(1,n,n*.7|0)),p=new Float32Array(q.length),x=r*s[0],y=r*s[1],z=r*s[2];for(let i=0;i<p.length;i+=3){p[i]=q[i]*x+o.x;p[i+1]=q[i+1]*y+o.y;p[i+2]=q[i+2]*z+o.z}addP(k,p,c)}
const ball=(k,p,r,c,s=[1,1,1],n=9)=>((NHE&&(n=Math.max(4,n-(r>.09?2:4)))),cauP(k,p,r,c,s,n))
const tube=(k,P,r,c,n=12,m=4)=>NHE&&(n=Math.ceil(n*.6),m=3)&&0||add(k,new T.TubeGeometry(new T.CatmullRomCurve3(P),n,r,m),c)
const vong=(a,b,d,n=14)=>Array.from({length:n+1},(_,i)=>{const t=i/n,p=a.clone().lerp(b,t);p.y-=d*4*t*(1-t);return p})
// ===== đồ dùng nhân bản =====
const I={},ins=(k,m)=>{(I[k]=I[k]||[]).push(m)}
const TM=(p,ry=0,s=1,rx=0,rz=0)=>new T.Matrix4().compose(p,new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz,'YXZ')),Array.isArray(s)?V(...s):V(s,s,s))
const long=(p,s=1)=>{const m=TM(p,rr(0,6),s).premultiply(cur);ins('long',m);const w=V().setFromMatrixPosition(m);DEN.push(w)},DEN=[],led=[]
const day=(k,A,Bb,v,n,f)=>{const P=vong(A,Bb,v),c=new T.CatmullRomCurve3(P);tube(k,P,.008,'#2a2622',14,3);const yaw=Math.atan2(-(Bb.z-A.z),Bb.x-A.x);for(let i=0;i<n;i++)f(c.getPoint((i+.5)/n),yaw,i)}
const MAU=['#e2382c','#f39a2b','#ffd935','#3fae4d','#3b83d6','#8d4fc0','#ef7fb0'].map(c=>new T.Color(c))
const nheo=(A,Bb,v,n)=>day('tron',A,Bb,v,n,(p,y,i)=>ins('nheo',Object.assign(TM(p,y,1).premultiply(cur),{mau:MAU[i%7]})))
const coDo=(A,Bb,v,n,s=.42)=>day('tron',A,Bb,v,n,(p,y)=>ins('co',TM(V(p.x,p.y-s*.36,p.z),y,s).premultiply(cur)))
const hat=(P,c,n,k=1)=>{const cv=new T.CatmullRomCurve3(P);for(let i=0;i<=n;i++)led.push([cv.getPoint(i/n).applyMatrix4(cur),new T.Color(Array.isArray(c)?c[i%c.length]:c),.022*k])}
// ===== biển hiệu, băng rôn =====
const bien=(x,y,z,w,h,s,t,n1,n2,p='')=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({roughness:.6,side:2,map:tex(1024,Math.round(1024*h/w),(c,a,b)=>{c.fillStyle=n1;c.fillRect(0,0,a,b);c.strokeStyle=n2;c.lineWidth=8;c.strokeRect(12,12,a-24,b-24);c.fillStyle=n2;c.textAlign='center';c.textBaseline='middle';let f=b*(p?.44:.56);do{c.font=`800 ${f}px "Noto Sans",sans-serif`;f*=.94}while(c.measureText(t).width>a*.88);c.fillText(t,a/2,b*(p?.40:.52));if(p){c.font=`600 ${b*.17}px "Noto Sans",sans-serif`;c.fillText(p,a/2,b*.78)}})}));m.position.set(x,y,z);m.rotation.y=s>0?PI/2:s<0?-PI/2:0;m.applyMatrix4(cur);sc.add(m);return m}
const ron=(x,y,z,w,h,s,xom='')=>{const m=bien(x,y,z,w,h,s,'','#d3151b','#ffd94a');m.material.map=tex(1024,Math.round(1024*h/w),(c,a,b)=>{const g=c.createLinearGradient(0,0,a,0);g.addColorStop(0,'#b80f18');g.addColorStop(.5,'#e8252b');g.addColorStop(1,'#b80f18');c.fillStyle=g;c.fillRect(0,0,a,b);for(let i=0;i<46;i++){const q=i%2?a-R()*84:R()*84,e=R()*b;for(let j=0;j<5;j++){c.fillStyle=i%3?'#ffb3cb':'#ffd23f';c.beginPath();c.arc(q+9*Math.cos(j*1.26),e+9*Math.sin(j*1.26),6,0,7);c.fill()}}c.textAlign='center';c.textBaseline='middle';c.fillStyle='#ffe25a';c.font=`italic 700 ${b*(xom?.34:.4)}px "Noto Serif",serif`;c.fillText('Chúc Mừng Năm Mới',a/2,b*(xom?.5:.42));c.fillStyle='#fff';c.font=`700 ${b*.16}px "Noto Sans",sans-serif`;if(xom)c.fillText(xom,a/2,b*.17);c.fillText(xom?'An Khang Thịnh Vượng':'Xuân Đinh Mùi 2027',a/2,b*.83)});return m}
// ===== nhà =====
const NG='#c46a4c',NGC='#94523f'
const maiDoc=(k,w,d,x,z,y,h,c,o=.35)=>{for(const s of[-1,1]){const g=new T.PlaneGeometry(w+o*2,Math.hypot(d/2+o,h*(1+o/(d/2)))),a=Math.atan2(h,d/2);g.rotateX(-PI/2).rotateX(s*a).translate(0,h/2-o*h/d,s*(d/4+o/2));add(k,g.rotateY(0).translate(x,y,z),c)}box('cu',w+o*2,.16,.24,x,y+h+.04,z,c)}
const hoi=(w,d,x,y,z,h,c,k)=>{for(const s of[-1,1])add(k,(()=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([x+s*w/2,y,z-d/2,x+s*w/2,y,z+d/2,x+s*w/2,y+h,z],3));return g})(),c)}
// S: -1 dãy trái (mặt quay sang +x), 1 dãy phải. o.tr = khoảng lùi mặt tiền
const nha=(s,w,o={})=>L(s,()=>{const S=o.S||-1,f=-S,fr=S*(o.tr||4.5),dd=o.sau||rr(9,13),tg=o.tang||1,ht=o.cao||(tg>1?3.3:3.2),H=tg*ht,x=fr+S*dd/2,k=o.cu?'cu':'tuong',c=o.mau||'#efe7d2',ww=w-.06;DANHA.push(V(x,0,0).applyMatrix4(cur))
 box(k,dd,H,ww,x,H/2,0,c);box('cu',dd+.02,.35,ww+.02,x,.17,0,'#8d877b')
 if(o.mai==='ngoi'){const g=[];/* nóc song song mặt đường */const h=o.nhon||1.7;for(const q of[-1,1]){const l=Math.hypot(dd/2+.4,h*1.1),p=new T.PlaneGeometry(l,ww+.4);p.rotateX(-PI/2).rotateZ(-q*Math.atan2(h,dd/2)).translate(x+q*(dd/4+.12),H+h/2-.08,0);add('ngoi',p,o.mauMai||NGC)}box('cu',.3,.2,ww+.4,x,H+h+.02,0,'#7c4a3a');for(const q of[-1,1]){const p=new T.BufferGeometry();p.setAttribute('position',new T.Float32BufferAttribute([x-dd/2,H,q*ww/2,x+dd/2,H,q*ww/2,x,H+h,q*ww/2],3));add(k,p,c)}}
 else if(o.mai==='hoi'){const h=o.nhon||2;for(const q of[-1,1]){const p=new T.PlaneGeometry(dd+.5,Math.hypot(ww/2+.3,h*1.1));p.rotateX(-PI/2).rotateX(q*Math.atan2(h,ww/2)).translate(x,H+h/2-.08,q*(ww/4+.1));add(o.ton?'ton':'ngoi',p,o.mauMai||NGC)}hoi(dd,ww,x,H,0,h,c,k)}
 else{box('cu',dd+.3,.16,ww+.1,x,H+.08,0,'#b9b2a4');if(R()<.55||o.lancan){lan(fr+S*.12,H+.16,-ww/2+.15,ww/2-.15,o.mauLan||'#d9d2c0')}else box(k,.14,.6,ww,fr+S*.1,H+.4,0,c);if(R()<.45){const z=rr(-1,1);limb('kim',V(x,H+1.1,z-.8),V(x,H+1.1,z+.8),.5,.5,'#c9ced2',12);box('kim',.7,.6,1.3,x,H+.4,z,'#7d8790')}}
 // tầng trên
 for(let t=1;t<tg;t++){const y=t*ht;box('tuong',1.15,.14,ww,fr+f*.55,y,0,'#d8d0be');if(o.bancong!==0)lan(fr+f*1.05,y+.07,-ww/2+.1,ww/2-.1,o.mauLan||'#e8e2d2',f);for(const z of ww>5?[-ww*.27,ww*.27]:[0]){tam('chop',1.05,1.75,fr+f*.03,y+1.35,z,f,o.cua||'#7b5236');box('tuong',.12,.1,1.35,fr+f*.06,y+2.32,z,'#cfc6b2');if(R()<.35)ball('tron',V(fr+f*1.0,y+1.15,z+rr(-.5,.5)),.28,pick(['#4e7a3b','#d3467a','#5f8a45']),[1,.8,1.2],7)}}
 // tầng trệt
 const n=o.cuaKieu||pick(['xep','cuon','hang','kinh','xep']),yw=2.55,cw=ww*(o.rong||.74);if(n==='go'){tam('chop',1.5,2.2,fr+f*.03,1.15,o.lech||0,f,o.cua||'#4f7f78');for(const z of[-ww*.32,ww*.32])if(Math.abs(z-(o.lech||0))>1.4){tam('chop',.95,1.15,fr+f*.03,1.65,z,f,o.cua||'#4f7f78');box('cu',.16,.1,1.2,fr+f*.08,2.32,z,'#a89f8c')}}
 else{box('tron',.05,yw+.12,cw+.16,fr+f*.01,yw/2,0,'#3b3833');tam(n,cw,yw,fr+f*.05,yw/2,0,f,n==='xep'?(o.cua||pick(['#5c8a72','#9aa0a2','#a89a72','#7f8d95'])):n==='cuon'?(o.cua||pick(['#6f9a83','#b9bdbd','#5f86a8'])):'#ffffff');if(n==='hang'||n==='kinh')SHOP.push(V(fr+f*1.4,2.2,0).applyMatrix4(cur));if(n==='hang'){box('tron',.8,.75,cw*.5,fr+f*.75,.38,cw*.14,'#b9a98c');for(let i=0;i<16;i++)ball('tron',V(fr+f*rr(.45,1.05),.82,cw*.14+rr(-.23,.23)*cw),.09,pick(['#e8432e','#f2a02c','#f7d23a','#69a83c','#d94f3a']),[1,1,1],5)}}
 if(o.hien){const g=new T.PlaneGeometry(1.75,ww);g.rotateX(-PI/2).rotateZ(-f*.2).translate(fr+f*.86,2.98,0);add('ton',g,o.hien);const p=new T.PlaneGeometry(ww,.42).rotateY(PI/2).translate(fr+f*1.72,2.62,0);add('ton',p,o.hien);for(const z of[-ww/2+.1,ww/2-.1])limb('kim',V(fr+f*1.66,0,z),V(fr+f*1.66,2.7,z),.03,.03,'#9aa0a4',5)}
 if(o.bien)bien(fr+f*(o.hien?1.78:.16),o.hien?3.25:3.05,0,ww*.86,.85,f,...o.bien)
 if(o.den!==0&&(o.den||R()<.55))for(const z of o.den===2||ww>5.4?[-ww*.3,ww*.3]:[ww*.3])long(V(fr+f*(o.hien?1.55:.7),2.62,z),.9)
 if(R()<.4||o.co)coTo(fr+f*.25,2.5,ww/2-.15,f)
})
const SHOP=[]
const lan=(x,y,z0,z1,c,f=0)=>{box('tuong',.16,.08,z1-z0,x,y+.8,(z0+z1)/2,c);box('tuong',.16,.08,z1-z0,x,y+.05,(z0+z1)/2,c);const n=Math.round((z1-z0)/.22);for(let i=0;i<=n;i++)ins('tien',TM(V(x,y+.08,z0+(z1-z0)*i/n),0,1).premultiply(cur));void c}
const coTo=(x,y,z,f)=>{limb('tron',V(x,y-.7,z),V(x+f*.75,y+.7,z),.015,.012,'#d9bd7a',5);ins('co',TM(V(x+f*.95,y+.35,z),0,.85).premultiply(cur))}
const tuongRao=(s,d,w,h,c,k='cu')=>L(s,()=>{box(k,.2,h,w,d,h/2,0,c);box('cu',.32,.1,w,d,h+.05,0,'#8a857a')})
const raoSat=(d,z0,z1,h,c,cot='#b7a68c')=>{const n=Math.round((z1-z0)/.17);box('cu',.24,.45,z1-z0,d,.22,(z0+z1)/2,cot);for(let i=0;i<=n;i++){const z=z0+(z1-z0)*i/n;limb('kim',V(d,.4,z),V(d,h,z),.014,.008,c,4)}for(const y of[.75,h-.3])box('kim',.03,.04,z1-z0,d,y,(z0+z1)/2,c)}
// ===== cây: mẫu tán lá dùng chùm lá có kênh trong suốt =====
const laTex=(cs,dai,n)=>tex(256,256,(c,w,h)=>{c.clearRect(0,0,w,h);for(let i=0;i<n;i++){const a=R()*7,r=Math.sqrt(R())*92,x=128+r*Math.cos(a),y=128+r*Math.sin(a);c.save();c.translate(x,y);c.rotate(a+rr(-.7,.7));c.fillStyle=pick(cs);const l=dai*rr(.75,1.2),b=l*.34;c.beginPath();c.moveTo(-l/2,0);c.quadraticCurveTo(0,-b,l/2,0);c.quadraticCurveTo(0,b,-l/2,0);c.fill();c.strokeStyle='rgba(225,240,170,.25)';c.lineWidth=1;c.beginPath();c.moveTo(-l/2,0);c.lineTo(l/2,0);c.stroke();c.restore()}})
const laMat=(...a)=>{const t=laTex(...a);return new T.MeshStandardMaterial({map:t,alphaTest:.42,side:2,roughness:.8})}
const LX=laMat(['#2f5a2a','#3f7034','#4f823c','#274c25','#5b8f45'],52,60),LB=laMat(['#4f8a38','#6aa544','#7cb352','#3f7530'],74,30),LP=laMat(['#58843f','#6f9a4c','#86a95a'],22,110),LS=laMat(['#2c5128','#3a6631','#47763a','#5a8a48'],30,100),MV=new T.MeshStandardMaterial({color:0x6a5a49,roughness:1})
const mauCay=(H,r,n,sz,oo={})=>{const g=[],v=[];const goc=V(0,H*(oo.than||.36),0),lt=(a,b,r1,r2)=>{const d=b.clone().sub(a),q=new T.CylinderGeometry(r2,r1,d.length(),7,1);q.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),d.clone().normalize()));v.push(q.translate((a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2))};const tb=H*.036;lt(V(0,-.3,0),V(.12,H*.18,.05),tb*1.35,tb);lt(V(.12,H*.18,.05),goc,tb,tb*.85);const tan=[];const nb=oo.nhanh||9;for(let i=0;i<nb;i++){const a=i/nb*2*PI+rr(-.35,.35),k=rr(.45,.95),m=V(Math.cos(a)*r*k*.5,H*rr(.52,.68),Math.sin(a)*r*k*.5),e=V(Math.cos(a)*r*k,H*(oo.phang?rr(.8,.9):rr(.6,.95)),Math.sin(a)*r*k);lt(goc,m,tb*.55,tb*.3);lt(m,e,tb*.3,tb*.1);tan.push(e,m.clone().lerp(e,.55).add(V(0,H*.08,0)))}tan.push(V(0,H*.93,0));const c0=V(0,H*.68,0)
 for(let i=0;i<n;i++){const c=pick(tan),a=R()*7,b=Math.acos(rr(-1,1)),d=r*(oo.cum||.42)*Math.cbrt(rr(.1,1)),p=V(c.x+d*Math.sin(b)*Math.cos(a),c.y+d*Math.cos(b)*(oo.phang?.3:.62),c.z+d*Math.sin(b)*Math.sin(a)),q=new T.PlaneGeometry(1,1);const s=sz*rr(.75,1.25);q.applyMatrix4(TM(p,R()*7,s,oo.phang?rr(-1.9,-1.2):rr(-1.5,.3),rr(-.5,.5)));const N=p.clone().sub(c0).normalize().lerp(V(0,1,0),.35).normalize(),nn=q.attributes.normal;for(let j=0;j<4;j++)nn.setXYZ(j,N.x,N.y,N.z);g.push(q)}
 if(oo.re)for(let i=0;i<46;i++){const a=R()*7,d=r*rr(.12,.62),y=H*rr(.5,.62);const l=rr(.8,2.3),q=new T.CylinderGeometry(.016,.007,l,4,1).translate(Math.cos(a)*d,y-l/2+.5,Math.sin(a)*d);v.push(q)}
 if(oo.re)for(let i=0;i<9;i++){const a=i*.7;lt(V(Math.cos(a)*.75,-.3,Math.sin(a)*.75),V(Math.cos(a)*.16,H*rr(.22,.34),Math.sin(a)*.16),.16,.1)}
 return[mergeGeometries(g),mergeGeometries(v.map(q=>q.index?q.toNonIndexed():q))]}
const CAY={xoai:[mauCay(7,3.1,330,1.25),LX],lon:[mauCay(9.5,5,620,1.45,{nhanh:12}),LX],bang:[mauCay(7,3.3,230,1.35,{phang:1,than:.42}),LB],phuong:[mauCay(8.5,5.4,300,1.5,{phang:1,than:.3,nhanh:11,cum:.36}),LP],si:[mauCay(8.5,4.6,560,1.3,{re:1,than:.3,nhanh:12}),LS],nho:[mauCay(4.6,1.9,150,1.05),LB],bui:[mauCay(1.7,1.0,60,.75,{than:.2}),LX]}
const cay=(k,s,d,sz=1)=>ganDuong(pt(s,d),7,s>=5990?6:s>=4990?5:s>=3990?4:s>=2990?3:s>=1990?2:s>=990?1:0)||ins('cay_'+k,TM(pt(s,d),rr(0,7),[sz,sz*rr(.92,1.1),sz]))
// cau: lá lược
const cauG=(()=>{const v=[],l=[];v.push(new T.CylinderGeometry(.085,.13,6.4,7,6).translate(0,3.2,0),new T.CylinderGeometry(.07,.1,.8,7).translate(0,6.8,0));for(let i=0;i<10;i++){const a=i/10*2*PI;for(let k=1;k<=14;k++){const t=k/14,x=t*1.9,y=7.1+.85*Math.sin(t*2.3)-t*t*1.15;for(const s of[-1,1]){const q=new T.PlaneGeometry(.13,.62*(1.1-t*.55));q.translate(0,-.28,0).rotateX(s*.75).rotateY(s*.25).translate(x,y,0).rotateY(a);l.push(q)}}}return[mergeGeometries(l),mergeGeometries(v)]})()
const cau=(s,d,h=1)=>ins('cau',TM(pt(s,d),rr(0,6),[1,h,1]))
// ===== người, xe (dựng khi khung toạ độ đang đặt) =====
const DAN='#d9a27c',NGUOI_TINH=new Map()
// một người liền khối: mô tả ngắn {ao,quan,toc,dai,non,k,ngoi,di,hd,tay,coc,xa,chan}; hình dựng trong dung_nguoi.js
// MUC.v: mức chi tiết khi dựng khuôn; mau1Xa dựng cùng khuôn ở mức xa
const MUC={v:null},mau1Xa=f=>{MUC.v=0;try{return mau1(f)}finally{MUC.v=null}}
const nguoi=(x,z,ry,o={})=>{
 const ao=o.ao||pick(['#35507a','#b5402f','#5c7f58','#d8d2c4','#7a4a6d','#c98b2f']),quan=o.quan||pick(['#262b38','#3a3f55','#4a4238'])
 const r=chonDo({...o,ao,quan},thu?'':x.toFixed(2)+z.toFixed(2)+(cur.elements[12]|0)),k=(o.k||1)*(!thu&&!o.k&&!o.hd&&!o.ngoi?(r.nu?.89:.94):1)
 const dung=ct=>{const g=new Gom();g.trong(new T.Matrix4().makeRotationY(ry).scale(new T.Vector3(k,k,k)).setPosition(x,o.y||0,z),()=>dungNguoi(g,r,ct));return g}
 if(thu){themNguoiMin(dung(o.ct??MUC.v??1).phang());return}
 // người đứng yên trong cảnh: xếp theo ô 16 m, mỗi ô có bản gần và bản xa (dựng trong nguoi_nen.js)
 const m=cur.clone(),p=V(x,o.y||0,z).applyMatrix4(m),h=Math.round(p.x/16)+','+Math.round(p.z/16);let l=NGUOI_TINH.get(h);if(!l)NGUOI_TINH.set(h,l=[]);l.push({p,m,gan:dung(NHE?1:2),xa:dung(0)});if((o.y||0)<.5)CHAN.push({x:p.x,z:p.z,r:.3})
}
const xe=(x,z,ry,c,ng)=>{if(!thu&&!ng)return datVat(['xe',c],TM(V(x,0,z),ry).premultiply(cur),kho);const cs=Math.cos(ry),sn=Math.sin(ry),q=(a,b,d)=>V(x+a*cs+d*sn,b,z-a*sn+d*cs),X=MD.xe(c,!!ng),mt=TM(V(x,0,z),ry);for(const k in X)themMin(k,X[k],mt);
if(ng){nguoi(q(0,0,-.2).x,q(0,0,-.2).z,ry,{...ng,ngoi:1,y:.3,hd:[[-.26,.74,.5],[.26,.74,.5]]});ball('kim',q(0,1.6,-.14),.15,ng.mu||'#c8322a',[1,.9,1.1],9)}}
const xd=(x,z,ry,c,ng)=>{const cs=Math.cos(ry),sn=Math.sin(ry),q=(a,b,d)=>V(x+a*cs+d*sn,b,z-a*sn+d*cs),X=MD.xd(c,!!ng),mt=TM(V(x,0,z),ry);for(const k in X)themMin(k,X[k],mt);
if(ng)nguoi(q(0,0,-.12).x,q(0,0,-.12).z,ry,{...ng,ngoi:1,y:.42,hd:[[-.24,.62,.38],[.24,.62,.38]]})}
const ghe=(d,z,ry=PI/2)=>thu||datVat(['ghe'],TM(V(d,0,z),ry).premultiply(cur),kho)
// chậu cảnh, quất, đào: mẫu ở do_vat.js; vẫn rút đúng số lần ngẫu nhiên như bản cũ để cả làng không xê dịch
let soCay=0
const chau=(d,z,k=1,hoa)=>{const c=pick(['#a5563c','#d8d2c2','#8b9aa0']);for(let i=0;i<14;i++){R();R();R();if(!(hoa&&R()<.5))R()}soCay++;if(!thu)datVat(['chau',c,hoa||0,soCay%2+1],TM(V(d,0,z),soCay*2.4,k).premultiply(cur),kho)}
// quất, đào ngày Tết
const quat=(d,z,k=1)=>{for(let i=0;i<34*4+38*2;i++)R();soCay++;if(!thu)datVat(['quat',soCay%2+1],TM(V(d,0,z),soCay*2.4,k).premultiply(cur),kho)}
const dao=(d,z,k=1)=>{for(let i=0;i<9*(3+12*5);i++)R();soCay++;if(!thu)datVat(['dao',soCay%4+1],TM(V(d,0,z),soCay*2.4,k).premultiply(cur),kho)}
// ===== mặt đất, đường, sông =====
const dai=(d0,d1,y,s0,s1,k,c,n=1)=>{const st=3;for(let a=s0;a<s1;a+=60){kho=Math.floor(a/60);const b=Math.min(a+60,s1),P=[],U=[],m=Math.ceil((b-a)/st);for(let i=0;i<m;i++){const u=a+(b-a)*i/m,v=a+(b-a)*(i+1)/m,A=pt(u,d0,y),B1=pt(u,d1,y),A2=pt(v,d0,y),B2=pt(v,d1,y);P.push(...A.toArray(),...B1.toArray(),...B2.toArray(),...A.toArray(),...B2.toArray(),...A2.toArray());const z=M[k].userData.sz||1,w=(d1-d0)/z;U.push(0,u/z,w,u/z,w,v/z,0,u/z,w,v/z,0,v/z)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));cur=new T.Matrix4();add(k,g,c,1)}}
const tuongDai=(d,y0,y1,s0,s1,k,c)=>{for(let a=s0;a<s1;a+=6){const b=Math.min(a+6,s1),A=pt(a,d,y0),B1=pt(b,d,y0),g=new T.BufferGeometry();kho=Math.floor(a/60);g.setAttribute('position',new T.Float32BufferAttribute([A.x,y0,A.z,B1.x,y0,B1.z,B1.x,y1,B1.z,A.x,y0,A.z,B1.x,y1,B1.z,A.x,y1,A.z],3));const z=M[k].userData.sz||1;g.setAttribute('uv',new T.Float32BufferAttribute([a/z,y0/z,b/z,y0/z,b/z,y1/z,a/z,y0/z,b/z,y1/z,a/z,y1/z],2));add(k,g,c,1)}}
mat('nhua',{roughness:.88,map:tex(1024,1024,(c,w,h)=>{c.fillStyle='#807e7a';c.fillRect(0,0,w,h);dom(c,w,h,40000,84,150,.35,4);for(let k=0;k<7;k++){c.strokeStyle='rgba(50,48,45,.55)';c.lineWidth=rr(1,3);c.beginPath();let x=R()*w,y=R()*h;c.moveTo(x,y);for(let i=0;i<16;i++){x+=rr(-30,30);y+=rr(-10,50);c.lineTo(x,y)}c.stroke()}for(let i=0;i<5;i++){c.fillStyle='rgba(70,68,65,.35)';c.fillRect(R()*w,R()*h,rr(60,220),rr(60,200))}})},9)
mat('via',{map:tex(512,512,(c,w,h)=>{c.fillStyle='#a8a295';c.fillRect(0,0,w,h);dom(c,w,h,20000,110,185,.3,5);c.fillStyle='rgba(70,66,58,.5)';c.fillRect(0,0,w,3);c.fillRect(0,0,3,h);loang(c,w,h,10,.12)})},3)
mat('dat',{map:tex(512,512,(c,w,h)=>{c.fillStyle='#8f8468';c.fillRect(0,0,w,h);dom(c,w,h,22000,80,170,.25,6);for(let i=0;i<900;i++){c.fillStyle=pick(['rgba(84,110,52,.55)','rgba(104,130,62,.5)','rgba(120,104,72,.5)']);c.fillRect(R()*w,R()*h,rr(3,16),rr(3,12))}})},5)
const RB=5.0,RE=16.5,WY=-1.05,cauS=[166,309,409,549]
const S1=404,S2=553 // đoạn ao trước Đám Hát
// sông dừng trước ngã ba cuối làng; giữ nguyên số điểm vì hội làng đếm theo thứ tự điểm
const[SG0,SG1]=CL.DAU_SONG
{const W1=[];for(let s=-30;s<=S2-2;s+=6)W1.push(pt(s<SG0?SG0+(s+30)*.001:s,RB));const E1=[[836,423],[838,440],[827,458],[828,468],[840,478],[848,487],[858,492],[861,501],[848,497],[831,491],[816,500],[806,514],[791,521],[775,519]].map(p=>V(px(...p)[0],0,px(...p)[1]));const E2=[];for(let s=S1-6;s>SG1+1;s-=6)E2.push(pt(s,RE));E2.push(pt(SG1,RE));const nuoc=[...W1,...E1,...E2]
const bac=[[843,412],[903,346],[939,309],[929,299],[891,335],[833,398]].map(p=>V(px(...p)[0],0,px(...p)[1]))
const shp=P=>new T.Shape(P.map(p=>new T.Vector2(p.x,-p.z))),nen=new T.Shape([[-820,-900],[430,-900],[430,900],[-820,900]].map(p=>new T.Vector2(...p)));nen.holes.push(new T.Path(nuoc.map(p=>new T.Vector2(p.x,-p.z))),new T.Path(bac.map(p=>new T.Vector2(p.x,-p.z))))
// ao vuông, ao nhỏ, mương ở cuối làng
for(const h of CL.HO)nen.holes.push(new T.Path(h.map(p=>{const[x,z]=CL.q(...p);return new T.Vector2(x,-z)})))
const g=new T.ShapeGeometry(nen);{const P=g.attributes.position,u=g.attributes.uv;for(let i=0;i<P.count;i++)u.setXY(i,P.getX(i)/5,P.getY(i)/5)}const m=new T.Mesh(g,new T.MeshStandardMaterial({map:M.dat.map,roughness:1}));m.rotation.x=-PI/2;m.position.y=-.03;m.receiveShadow=true;sc.add(m)
const bo=(P,k)=>{for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute([a.x,WY-.4,a.z,b.x,WY-.4,b.z,b.x,0,b.z,a.x,WY-.4,a.z,b.x,0,b.z,a.x,0,a.z],3));kho=99;cur=new T.Matrix4();add('cu',q,'#9a9484')}};bo([...E1,...E2]);bo([...bac,bac[0]])
const wg=new T.ShapeGeometry([shp(nuoc),shp(bac)]);window.GUONG=wg;window.NUOC=[nuoc,bac]
// bờ đông ao: cây, nhà
for(let i=0;i<E1.length-1;i++){const a=E1[i],b=E1[i+1],d=b.clone().sub(a),n=V(-d.z,0,d.x).normalize();for(let j=0;j<2;j++){const p=a.clone().lerp(b,rr(0,1)).addScaledVector(n,-rr(1.5,4));const ko=pick(['lon','xoai','bang','xoai']);if(i!==5)ins('cay_'+ko,TM(p,R()*7,rr(.8,1.05)))}if(i%2===0){const p=a.clone().lerp(b,.5).addScaledVector(n,-11);cur=TM(p,Math.atan2(n.x,n.z)+PI/2);kho=8;khoiNha(0,0)}}cur=new T.Matrix4()
}
// nhà nền đơn giản cho hậu cảnh
function khoiNha(x,z){if(ganDuong(V(x,0,z).applyMatrix4(cur),12))return;DANHA.push(V(x,0,z).applyMatrix4(cur));const w=rr(6,9),d=rr(6,10),h=pick([3.3,3.4,6.6,6.8]),k=R()<.45?'cu':'tuong',c=pick(['#e9dfc4','#d9d2c2','#cfd8d8','#ecd7a8','#dfe3df','#c9b9a2']);box(k,w,h,d,x,h/2,z,c);if(h<4||R()<.4){const hh=1.7;for(const q of[-1,1]){const p=new T.PlaneGeometry(w+.6,Math.hypot(d/2+.3,hh*1.1));p.rotateX(-PI/2).rotateX(q*Math.atan2(hh,d/2)).translate(x,h+hh/2-.06,z+q*(d/4+.1));add('ngoi',p,pick([NGC,NG,'#a35a45']))}hoi(w,d,x,h,z,hh,c,k)}else{box('cu',w+.3,.2,d+.3,x,h+.1,z,'#b5ae9f');if(R()<.5)limb('kim',V(x,h+.9,z-.7),V(x,h+.9,z+.7),.45,.45,'#c9ced2',10)}for(const s of[-1,1])for(let y=1.4;y<h;y+=3.3)for(const q of[-.25,.25])tam('chop',.95,1.25,x+s*(w/2+.03),y,z+q*d,s,pick(['#6f8f86','#8a5b3c','#5b7fa5','#b9b4a6']))}
dai(-2.45,2.45,.012,0,SMAX+14,'nhua','#ffffff');dai(-4.6,-2.45,.05,-.5,714,'via','#e9e4d8');dai(2.45,RB+.25,.045,SG0,S2-6,'via','#ddd6c6');dai(2.45,4.6,.05,S2+4,714,'via','#e9e4d8')
tuongDai(RB,WY-.4,.05,SG0,S2-2,'cu','#a59f90');dai(RB-.02,RB+.3,.16,SG0,S2-6,'cu','#b5ae9f');tuongDai(RB+.3,-.6,.16,SG0,S2-6,'cu','#a9a293');tuongDai(RB-.02,0,.16,SG0,S2-6,'cu','#a9a293')
dai(RE,RE+2.8,.03,SG1,S1-6,'via','#cfc8b8')
// ===== cầu =====
const cauG2=(s,o={})=>L(s,()=>{const w=o.w||2.6;const n=10;for(let i=0;i<n;i++){const a=RB-1+(RE-RB+2)*i/n,b=RB-1+(RE-RB+2)*(i+1)/n,y=t=>.1+.62*Math.sin(PI*(t-RB+1)/(RE-RB+2));const l=Math.hypot(b-a,y(b)-y(a)),g=new T.BoxGeometry(l+.02,.26,w);g.rotateZ(Math.atan2(y(b)-y(a),b-a)).translate((a+b)/2,(y(a)+y(b))/2-.1,0);add('via',g,'#d2ccbe');for(const q of[-1,1]){limb('tuong',V(a,y(a),q*w/2),V(a,y(a)+.95,q*w/2),.07,.07,o.mau||'#cdd3d6',6);for(const h of[.5,.88])limb('tuong',V(a,y(a)+h,q*w/2),V(b,y(b)+h,q*w/2),.035,.035,o.mau||'#cdd3d6',6)}}for(const x of[RB+3.6,RE-3.6])for(const q of[-.8,.8])limb('cu',V(x,WY-1,q),V(x,.55,q),.16,.16,'#9a9484',8)
 if(o.cong){const x=RE+.6,c=o.cong;for(const q of[-1,1]){box('tron',.34,3.7,.34,x,1.85,q*(w/2+.35),c);for(let j=0;j<9;j++)box('den',.36,.05,.36,x,.4+j*.4,q*(w/2+.35),hot(c,1.5));long(V(x-.35,3.1,q*(w/2+.35)),.8)}box('tron',.3,.62,w+1.5,x,3.75,0,c);bien(x-.17,3.75,0,w+1.1,.42,-1,o.ten,c,'#d6141b');for(let i=-3;i<=3;i++){const a=i*.36,g=new T.SphereGeometry(.36,8,6).scale(.35,1.15,.55).translate(0,.36,0).rotateX(a).translate(x,4.05,-Math.sin(-a)*.1);add('den',g,i%2?'#f4708f':'#e8436d')}for(let i=0;i<5;i++)ins('nheo',Object.assign(TM(V(x,4.95,(i-2)*.7),PI/2,1.3).premultiply(cur),{mau:MAU[i]}))}})
cauG2(cauS[0],{mau:'#e6e8e8',w:2.8});cauG2(cauS[1],{cong:'#3f8f7f',ten:'CHÚC MỪNG NĂM MỚI'});cauG2(cauS[2],{cong:'#35a79c',ten:'TỔ DÂN PHỐ XÓM BẾN'});cauG2(cauS[3],{mau:'#d8dcdc',w:3})
// ===== các hàm đền: khung toạ độ cục bộ, mặt cổng ở x = GX nhìn ra đường =====
const nghe=(x,y,z,k,s,c)=>{const p=(a,b,e)=>V(x+a*k,y+b*k,z+e*k*s);ball('da',p(0,.2,0),.2*k,c,[.8,.9,1.25]);ball('da',p(.03,.5,.2),.15*k,c);limb('da',p(0,.3,.1),p(0,.5,.2),.11*k,.1*k,c);ball('da',p(.03,.46,.34),.08*k,c);for(const q of[-.1,.1]){limb('da',p(q,0,.22),p(q,.25,.15),.045*k,.06*k,c);limb('da',p(q*.6,.6,.16),p(q,.8,.02),.035*k,.01,c)}for(let i=0;i<6;i++)limb('da',p(0,.22+i*.07,-.18),p(0,.42+i*.14,-.36+i*.05),.05*k,.008,c)}
const chuM=(x,y,z,w,h,ry,ve,op=1)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({transparent:true,opacity:op,roughness:.8,polygonOffset:true,polygonOffsetFactor:-1,map:tex(128,Math.round(128*h/w),ve)}));m.position.set(x,y,z);m.rotation.y=ry;m.applyMatrix4(cur);sc.add(m)}
const chu=(t,fs,c1)=>(c,a,b)=>{c.fillStyle=c1;c.font=`600 ${fs}px "Noto Serif CJK SC","Noto Sans CJK SC",serif`;c.textAlign='center';c.textBaseline='middle';const l=[...t];l.forEach((s,i)=>a>b?c.fillText(s,a*(i+.5)/l.length,b/2):c.fillText(s,a/2,b*(i+.5)/l.length))},mo=n=>(c,a,b)=>{c.strokeStyle='rgba(20,26,32,.55)';for(let i=0;i<n;i++)for(let k=0;k<7;k++){c.lineWidth=rr(2,6);c.beginPath();const y=b*(i+.5)/n;c.moveTo(a*rr(.28,.72),y+rr(-24,24));c.lineTo(a*rr(.28,.72),y+rr(-24,24));c.stroke()}}
const tru=(x,z,h,w,s,A,t)=>{const b=(ww,hh,y,c=A[0])=>box('da',ww,hh,ww,x,y+hh/2,z,c);b(w*1.5,.16,0);b(w*1.34,.16,.16,A[1]);b(w*1.18,.12,.32);const top=h-1.35;b(w,top-.4,.44);b(w*1.2,.09,top+.02,A[1]);b(w*1.12,.95,top+.12);b(w*1.3,.09,top+1.07,A[1]);b(w*1.12,.12,top+1.16);b(w*1.42,.1,top+1.28,A[1]);nghe(x,top+1.38,z,w*1.55,s,A[1]);for(const f of[1,-1])box('da',.03,.62,w*.72,x+f*w*.565,top+.6,z,A[2]);for(const f of[1,-1])box('da',w*.72,.62,.03,x,top+.6,z+f*w*.565,A[2]);chuM(x+w/2+.012,.55+(top-.6)/2,z,w*.62,top-1.1,PI/2,t?chu(t,74,A[3]):mo(9),t?1:.75);for(const f of[1,-1])chuM(x,.55+(top-.6)/2,z+f*(w/2+.012),w*.62,top-1.1,f>0?0:PI,mo(9),.6)}
const maiCong=(x,z,w,d,y,h,up,c,ry=PI/2)=>{const g=new T.PlaneGeometry(2,2,NHE?18:40,NHE?8:18),p=g.attributes.position;for(let i=0;i<p.count;i++){const u=p.getX(i),v=p.getY(i),a=Math.abs(v);p.setXYZ(i,u*w/2*(1+.05*a),y+h*Math.pow(1-a,1.25)+up*Math.pow(Math.abs(u),5)*(.45+.9*a),-v*d/2)}const u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*w/2.6,u.getY(i)*d/2.6);g.rotateY(ry).translate(x,0,z);add('ngoi',g,c,1);const e=[];for(let i=0;i<=16;i++){const t=i/8-1;e.push(V(0,y+h+.1+up*.45*Math.pow(Math.abs(t),5),t*w/2))}add('da',new T.TubeGeometry(new T.CatmullRomCurve3(e),20,.13,6).rotateY(ry-PI/2).translate(x,0,z),'#b9b4a8')
 for(const s of[-1,1])for(const q of[-1,1]){const a=V(q*d/2*.98,y+up*1.35,s*w/2*1.04);add('da',new T.ConeGeometry(.09,.6,6).rotateX(s*.7).translate(...a.toArray()).rotateY(ry-PI/2).translate(x,0,z),'#c9c4b6')}}
const congSat=(x,z,r,h,c,hoa)=>{const n=Math.round(r*2/.105);for(let i=0;i<=n;i++){const q=-r+2*r*i/n,y=h+.5*(1-Math.abs(q)/r);limb('kim',V(x,.1,z+q),V(x,y,z+q),.016,.016,c,5);limb('kim',V(x,y,z+q),V(x,y+.15,z+q),.028,.002,hoa,5)}for(const y of[.18,.95,h-.15])box('kim',.04,.05,r*2,x,y,z,c);for(const q of[.52,.33])add('kim',new T.TorusGeometry(q,.034,7,34).rotateY(PI/2).translate(x+.03,1.45,z),hoa)}
const congDen=(GX,A,k,o={})=>{tru(GX,2.35*k,5.4*k,.66*k,-1,A,o.t1);tru(GX,-2.35*k,5.4*k,.66*k,1,A);tru(GX,4.75*k,4.35*k,.54*k,-1,A);tru(GX,-4.75*k,4.35*k,.54*k,1,A,o.t2);o.mo||congSat(GX,0,2.02*k,2.15*k,'#8a6e52','#c69a4e')
 for(const s of[1,-1]){const z=s*3.55*k;box('da',.34,.8*k,1.75*k,GX,2.62*k,z,A[0]);box('da',.5,.1,1.95*k,GX,3.05*k,z,A[1]);box('da',.46,.08,1.85*k,GX,2.2*k,z,A[1]);for(const q of[-.72,.72])box('da',.36,2.2*k,.3*k,GX,1.1*k,z+q*k,A[0]);maiCong(GX,z,2.05*k,1.05,3.1*k,.4,.16,NG);chuM(GX+.182,2.62*k,z,.95*k,.44*k,PI/2,chu(s>0?'門右':'門左',46,A[3]))
  const ar=new T.Shape();ar.moveTo(-.6,0);ar.lineTo(-.6,.62);ar.lineTo(.6,.62);ar.lineTo(.6,0);ar.absarc(0,0,.58,0,PI,false);add('da',new T.ExtrudeGeometry(ar,{depth:.3,bevelEnabled:false}).scale(k,k,1).rotateY(PI/2).translate(GX-.15,1.58*k,z),A[0]);for(let i=-5;i<=5;i++)limb('kim',V(GX,.08,z+i*.105*k),V(GX,(1.55+.5*Math.sqrt(Math.max(0,1-(i/5.6)**2)))*k,z+i*.105*k),.015,.015,'#8a6e52',5)}}
const DT=['#5b6c7c','#71828f','#46545f','#0d1217'],DH=['#c3d0da','#dfe7ec','#9fb0bd','#2a3440']
const san=(x0,x1,z0,z1,c,k='gach')=>box(k,x1-x0,.12,z1-z0,(x0+x1)/2,0.0,(z0+z1)/2,c)
const dien=(x,z,w,d,o={})=>{box('da',d+1.6,.6,w+1.4,x,.3,z,'#b7ab98');for(let i=0;i<3;i++)box('da',.35,.2*(3-i),w*.5,x+d/2+.95+i*.3,.1*(3-i),z,'#c4b9a6');box('tuong',d*.62,3.5,w*.96,x-d*.12,2.3,z,o.tuong||'#7a3323');const n=o.cot||6;for(let i=0;i<n;i++){const q=z-w*.46+w*.92*i/(n-1);limb('tron',V(x+d*.42,.6,q),V(x+d*.42,4.1,q),.19,.17,o.mauCot||'#8f3a26',10);limb('da',V(x+d*.42,.55,q),V(x+d*.42,.85,q),.27,.24,'#c9c2b2',10)}for(let i=0;i<n-1;i++){const q=z-w*.46+w*.92*(i+.5)/(n-1);tam('chop',w*.7/(n-1),2.5,x+d*.2,1.9,q,1,'#b5763d');DEN2.push(V(x+d*.6,2.4,q).applyMatrix4(cur))}maiCong(x,z,w+2.2,d+2.2,4.1,2.5,.8,o.mai||NG);if(o.tang2){box('tuong',d*.5,1.3,w*.6,x,6.6,z,o.tuong||'#a2542f');for(let i=0;i<5;i++)tam('chop',w*.1,1,x+d*.26,6.65,z-w*.24+i*w*.12,1,'#d8b45c');maiCong(x,z,w*.78,d*.82,7.2,2.1,.95,o.mai||NG)}}
const DEN2=[]
// ===== RỒNG ĐÈN trước Đền Tây =====
const RXX=11.6,WR=WY
// đôi rồng đèn và bát quái: thân hàm ở rong_den.js
const rong=(dir,zc,A,B2,C2)=>rongDen({DT:NHE,led,add,limb,RXX,WY,L,sc},dir,zc,A,B2,C2)
const batQuai=()=>batQuaiDen({DT:NHE,led,add,limb,RXX,WY,L,sc})
const coT0=0
export{C6,C7,LEN6,LEN7,LEN8,mau1Xa,T,Reflector,EffectComposer,RenderPass,UnrealBloomPass,OutputPass,mergeGeometries,R,rr,pick,PI,V,Q,C,at,pt,LEN,T0,SMAX,tex,M,mat,sc,B,L,add,hot,box,tam,limb,ball,tube,vong,I,ins,TM,long,DEN,led,day,MAU,nheo,coDo,hat,bien,ron,NG,NGC,nha,SHOP,lan,coTo,tuongRao,raoSat,CAY,MV,cay,cauG,cau,nguoi,xe,xd,ghe,chau,quat,dao,khoiNha,RB,RE,WY,cauS,S1,S2,congDen,DT,DH,san,dien,DEN2,maiCong,rong,batQuai,RXX,tru,congSat,dai,chuM,chu,px,sang,setKho,DAYDIEN,DENDUONG,LF,K,mau1,C2,C3,C4,LEN2,LEN3,LEN4,C5,LEN5,TUYEN,ganDuong,DANHA,maiDoc,hoi,coT0,giuR,MANH,themMin,NGUOI_TINH}
// đặt lại bộ số ngẫu nhiên chung (canh.js dùng để phần dựng sau không bị xê dịch)
export const laySo=()=>sd,datSo=x=>{sd=x}
