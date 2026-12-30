import{taoRong,NS}from'./c6_rong.js'
import{taoKhuon}from'./c6_nguoi.js'
import{themXa,tachXa}from'./nguoi_nen.js'
import{taoLan,nhipLan}from'./lan.js'
import{neNgang,nep,satMay}from'./ne.js'
// Chương 6: sáng mùng 6, rước kiệu từ Đền Đông về Đền Tây
const nb=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)},ch=a=>Math.atan2(Math.sin(a),Math.cos(a)),kep=(x,a,b)=>Math.max(a,Math.min(b,x))
export const tao=k=>{const{T,sc,cam,DT,mDi}=k,{V,pt,at,rr,R,pick,PI,mau1,mau1Xa,mergeGeometries}=k.D
let nhom=null,MAU,DH,XEM,RG,DR,VONG,CUOI,ngocM,B={},DAI,bongN
// ----- đường cong chia đều từng mét: tim(u) ghi vị trí và hướng
const duong=P=>{const L=[0];for(let i=1;i<P.length;i++)L.push(L[i-1]+P[i].distanceTo(P[i-1]));const n=Math.floor(L[L.length-1]),p=new Float32Array((n+1)*2),t=new Float32Array((n+1)*2);let j=0;for(let i=0;i<=n;i++){while(j<L.length-2&&L[j+1]<i)j++;const f=(i-L[j])/(L[j+1]-L[j]);p[i*2]=P[j].x+(P[j+1].x-P[j].x)*f;p[i*2+1]=P[j].z+(P[j+1].z-P[j].z)*f}for(let i=0;i<=n;i++){const a=Math.max(0,i-1),b=Math.min(n,i+1),x=p[b*2]-p[a*2],z=p[b*2+1]-p[a*2+1],l=Math.hypot(x,z)||1;t[i*2]=x/l;t[i*2+1]=z/l}
 return{n,L,tim(u,o){const w=kep(u,0,n-.001),i=w|0,f=w-i,g=1-f;o.dx=t[i*2]*g+t[i*2+2]*f;o.dz=t[i*2+1]*g+t[i*2+3]*f;const l=Math.hypot(o.dx,o.dz)||1;o.dx/=l;o.dz/=l;o.x=p[i*2]*g+p[i*2+2]*f+o.dx*(u-w);o.z=p[i*2+1]*g+p[i*2+3]*f+o.dz*(u-w);return o}}}
const O={},O2={}
// ----- trạng thái
const st={bat:false,pha:-1};let lanChay=0;const pha=x=>{st.pha=x;st.t0=st.t;st.n=0}
let S0,UN,U7 // U tại s=1340; U tại s=1622; U tại s=722
const Us=s=>s>990?s-S0:U7+(722-s),sU=u=>u<=UN+7?Math.min(1633,u+S0):Math.min(730,722-(u-U7))
const dung1=()=>{nhom=new T.Group();sc.add(nhom);taoRong.DT=DT;taoRong.gio=k.gioU
 S0=1330;{const P=[];for(let s=S0;s<=1622;s+=2)P.push(pt(s,0));const a=pt(1622,0),b=pt(722,0),g=pt(1633,0);for(let i=1;i<10;i++){const t=i/10;P.push(a.clone().multiplyScalar((1-t)**2).addScaledVector(g,2*t*(1-t)).addScaledVector(b,t*t))}const i7=P.length;for(let s=722;s>=-18;s-=2)P.push(pt(s,0));DR=duong(P);UN=DR.L[P.findIndex(p=>p.distanceTo(a)<.01)];U7=DR.L[i7]}
 // vòng múa ở Đám Hát: hai cạnh thẳng nối hai nửa vòng tròn, đi nhiều lượt
 {const P=[],r=3.35,l=11.3,m=477,c=.35;for(let v=0;v<5;v++){for(let i=0;i<22;i++)P.push(pt(m+l-i*l*2/22,c-r));for(let i=0;i<16;i++){const g=i/16*PI;P.push(pt(m-l-r*Math.sin(g),c-r*Math.cos(g)))}for(let i=0;i<22;i++)P.push(pt(m-l+i*l*2/22,c+r));for(let i=0;i<16;i++){const g=i/16*PI;P.push(pt(m+l+r*Math.sin(g),c+r*Math.cos(g)))}}VONG=duong(P);VONG.C=VONG.n/5}
 // ba rồng chầu trước Đền Tây (mỗi đường kết thúc ở đầu rồng)
 const cong=(A,n=60)=>duong(new T.CatmullRomCurve3(A.map(q=>pt(q[0],q[1])),false,'catmullrom',.5).getSpacedPoints(n));
 CUOI=[cong([[148,.2],[138,1.5],[128,-.2],[119,1.5],[112.5,1.4],[109.6,-.6],[109.4,-2.6],[109.4,-3.4]]),cong([[60,.2],[68,-.4],[76,1.5],[84,.2],[90,1.5],[93,-.6],[93.2,-2.6],[93.2,-3.4]]),cong([[56,3.4],[63,4.1],[70,3.3],[77,4.1],[84,3.4],[89,4.0],[93.5,3.5],[96,2.6],[97,1.6]])]
 const F=taoKhuon();MAU={};for(const n in F)MAU[n]={g:mergeGeometries(mau1(F[n])),l:[],f:F[n]};Object.assign(MAU,taoLan(DT))
 // ----- đội hình: b = khoảng cách sau đầu đoàn, l = lệch ngang (+ là bên phải hướng đi)
 DH=[];const vao=(n,b,l,o={})=>{const a={n,b,l,p:R()*6,o:0,c:1,...o};DH.push(a);MAU[n].l.push(a);return a}
 for(let i=0;i<4;i++){const l=i%2?1.05:-1.05,q=(i>>1)*3.9,m={ten:'lan',lan:i};vao('lan'+i,q,l,{...m,phan:'than'})}
 B.ngoc=9.6;vao('ngoc',B.ngoc,0,{ten:'ngoc'});RG=[['vang',32,12.6,'rv',18],['xanh',26,48.6,'rx',15],['may',30,78.6,'rm',20]].map(([n,L,b,ng,so],i)=>{const r=taoRong(n,L,nhom);Object.assign(r,{b,i,lech:0,vlech:0,lat:new Float32Array(1200)});for(let j=0;j<so;j++)vao(ng,b+1.15+j*(L-3.2)/(so-1),0,{ten:'rong',r,q:1.15+j*(L-3.2)/(so-1)});return r})
 let b=112;for(let i=0;i<6;i++)for(const s of[-1,1])vao(['co1','ph1','co2','ph2','co3','co1'][i],b+i*1.75,s*1.35,{ten:'co'});b+=12
 B.kich=b;for(let i=0;i<7;i++)for(const s of[-1,1])vao('kich'+(1+i%3),b+i*1.45,s*1.35,{ten:'kich'});b+=11.4
 B.trong=b;vao('trong',b+1.4,0,{vat:1});vao('khieng',b,0,{tr:1});vao('khieng',b+2.8,0,{tr:1});vao('danh',b+1.4,1.32,{ng:-PI/2});vao('danhc',b+1.6,-1.15);b+=5.4
 B.kieu=[];['dinh','an','dinh'].forEach((n,i)=>{const tk=b+1.7;B.kieu.push(tk);vao(n,tk,0,{vat:1,kieu:i,tk});for(const z of[0,3.4])for(const s of[-1,1])vao('khieng',b+z,s*.62,{kieu:i,tk,kh:1});for(const[z,x]of[[-1.2,-1.75],[1.2,1.75],[1.3,-1.8],[-1.1,1.8]])vao(pick(['dan2','dan4','khieng']),tk+z,x,{kieu:i,tk,do:1});b+=6.4})
 vao('long',b,-.7,{ten:'lao'});vao('long',b,.7,{ten:'lao'});b+=1.3;for(let i=0;i<5;i++)for(const s of[-1,1])vao('lao'+(1+(i+(s>0?1:0))%3),b+i*1.3,s*.8,{ten:'lao'});b+=7;for(const s of[-1,0,1])vao('sao',b,s*.95);b+=1.8
 const DAN=['dan1','dan2','dan3','dan4','dan5','adai','dan4','quay1','quay2','adai'];for(let i=0;i<(DT?36:66);i++)vao(pick(DAN),b+(i/3|0)*.95+rr(-.25,.25),[-1.45,0,1.45][i%3]+rr(-.35,.35),{c:i%6===3?.66:rr(.93,1.03)});DAI=b+(DT?12:22)*.95
 for(let i=0;i<(DT?34:70);i++){const q=rr(4,DAI),s=q<112||R()<.5?1:-1;vao(pick(DAN),q,s*rr(2.25,2.75),{c:i%5===2?.66:rr(.93,1.03),di:1})}
 // ----- người đứng xem hai bên đường; một nửa sẽ nhập vào cuối đoàn
 XEM=[];let NH=0;const day=(s0,s1,bc,lop)=>{for(let s=s0;s<s1;s+=bc)for(const S of[-1,1])for(let j=0;j<lop;j++){if(R()<.14)continue;const s2=s+rr(-.6,.6),q=pt(s2,S*((S<0?3.15:s>556&&s<990?3.2:3.5)+j*.62+rr(-.1,.12))),n=pt(s2,0).sub(q),x=R(),a={n:x<.2?pick(['quay1','quay2']):pick(DAN),xem:1,P:q,y:Math.atan2(n.x,n.z)+rr(-.4,.4),s:s2,d:S,p:R()*6,c:j===0&&R()<.3?rr(.58,.7):rr(.92,1.04),us:Us(s2),nhap:R()<.4&&NH++<(DT?80:190),lx:rr(-1.9,1.9),bt:rr(0,24)};XEM.push(a);MAU[a.n].l.push(a)}}
 day(1452,1486,DT?2.6:1.5,2);day(1486,1524,DT?2.2:1.3,2);day(1524,1624,DT?2.5:1.5,2);day(575,718,DT?2.4:1.4,2);day(440,575,DT?3.2:1.8,1);day(56,250,DT?2.8:1.7,2)
 for(let i=0;i<(DT?44:90);i++){const S=i%3?1:-1,s2=477+rr(-15,15),q=pt(s2,S>0?rr(5.5,6.6):rr(-5.9,-4.9)),n=pt(477,0).sub(q),a={n:pick(DAN),xem:1,hat:1,P:q,y:Math.atan2(n.x,n.z)+rr(-.3,.3),s:s2,d:S,p:0,c:R()<.2?.65:rr(.92,1.04)};XEM.push(a);MAU[a.n].l.push(a)}
 for(let i=0;i<3;i++){const a={n:'me',i,vat:1,me:1};MAU.me.l.push(a)}
 let tong=0;for(const n in MAU){const m=MAU[n],c=m.l.length;if(!c)continue;tong+=c;m.p=new T.InstancedBufferAttribute(new Float32Array(c),1);m.p.setUsage(T.DynamicDrawUsage);m.g.setAttribute('pha',m.p);m.m=new T.InstancedMesh(m.g,m.vl||mDi,c);m.m.instanceMatrix.setUsage(T.DynamicDrawUsage);m.m.frustumCulled=false;m.m.receiveShadow=true;nhom.add(m.m);if(m.f&&!m.l[0].vat)themXa(m.m,mergeGeometries(mau1Xa(m.f)))}
 {const c=k.D.tex(64,64,c=>{const g=c.createRadialGradient(32,32,2,32,32,31);g.addColorStop(0,'rgba(0,0,0,.5)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(0,0,64,64)});bongN=new T.InstancedMesh(new T.PlaneGeometry(1,1).rotateX(-PI/2),new T.MeshBasicMaterial({map:c,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}),tong);bongN.frustumCulled=false;bongN.renderOrder=2;bongN.instanceMatrix.setUsage(T.DynamicDrawUsage);nhom.add(bongN)}
 // quả cầu ngọc
 {const g=new T.SphereGeometry(.27,20,14),t=k.D.tex(256,128,(c,w,h)=>{c.fillStyle='#e3231b';c.fillRect(0,0,w,h);c.fillStyle='#ffd84a';for(let i=0;i<8;i++){c.beginPath();for(let j=0;j<=20;j++)c.lineTo(i*32+16+11*Math.sin(j/20*PI)*(j<=20?1:1),j/20*h);for(let j=20;j>=0;j--)c.lineTo(i*32+16-11*Math.sin(j/20*PI),j/20*h);c.fill()}c.fillRect(0,h/2-7,w,14);c.fillStyle='#fff6c8';for(let i=0;i<8;i++){c.beginPath();c.arc(i*32,h/2,6,0,7);c.fill()}});ngocM=new T.Group();ngocM.add(new T.Mesh(g,new T.MeshStandardMaterial({map:t,roughness:.35,emissive:0xffffff,emissiveMap:t,emissiveIntensity:.35})));const p=[],c=[],x=new T.Color('#ffd23a'),y=new T.Color('#e3231b');for(let i=0;i<10;i++){const a=i/10*2*PI,r1=.26,r2=.62,w=.13,f=(r,g,z)=>{p.push(r*Math.cos(g),r*Math.sin(g),z)};f(r1,a-w,0);f(r1,a+w,0);f(r2,a+w*1.4,-.1);const q=i%2?x:y;for(let j=0;j<3;j++)c.push(q.r,q.g,q.b)}const e=new T.BufferGeometry();e.setAttribute('position',new T.Float32BufferAttribute(p,3));e.setAttribute('color',new T.Float32BufferAttribute(c,3));e.computeVertexNormals();ngocM.add(new T.Mesh(e,new T.MeshStandardMaterial({vertexColors:true,side:2,roughness:.6})));nhom.add(ngocM)}}
// ----- rồng: đầu đi trước, thân bò theo đúng vết đầu, sóng lên xuống chạy dọc thân
const tuLuon=(u,i)=>.3+.76*Math.sin(u*.56+i*1.9+st.t*.22)*(i===2?.85:1)
const sao=(r,f)=>{const n=f<0?0:f>=1199?1198:f|0,g=f-n;return r.lat[n]*(1-g)+r.lat[n+1]*g}
const uonRong=(r,dt)=>{const D6=st.pha===5,D9=st.pha===8,P=D6&&r.i<2?VONG:D9?CUOI[r.i]:DR;let u,goc=0;if(D6&&r.i<2)u=VONG.C*1.35+st.vu-(r.i?r.L+3.6+(VONG.C-66.4)/2:0);else if(D9)u=P.n;else u=st.u-r.b
 // vết lượn ngang trên đường
 if(P===DR){const i0=Math.max(0,Math.ceil(u));if(r.lai){const h=u;for(let j=r.uc===undefined?i0-1:Math.floor(r.uc)+1;j<=Math.floor(h)+1;j++)if(j>=0&&j<1200)r.lat[j]=r.lech;r.uc=h}}
 let y0=2.14,bd=.24,vt=3.1;if(D6){y0=2.2;bd=.32;vt=3.8}if(D9){bd=.15;vt=1.7}
 for(let i=0;i<NS;i++){const q=(i-1)*r.hb;P.tim(u-q,O);let l=0;if(P===DR)l=r.lai?sao(r,Math.max(0,u-q)):tuLuon(u-q,r.i);else if(P===VONG)l=.3*Math.sin((u-q)*16*PI/VONG.C-st.t*.6);else l=.12*Math.sin(q*.7-st.t)*nb(2,6,q);
  const s=Math.sin(q*.82-st.t*vt+r.i*2),y=y0+bd*s*nb(-1,3,q)*(1-.35*nb(r.L*.8,r.L,q))+.16*(1-nb(0,3.4,q))+(D9?.3*(1-nb(0,4,q)):0)-.42*nb(r.L-1.4,r.L+1.4,q);r.sp[i].set(O.x-O.dz*l,y,O.z+O.dx*l)}
 // đầu
 const a=r.sp[1],b=r.sp[3],t=st.t+r.i*2.3,g=Math.atan2(a.x-b.x,a.z-b.z);const ln=D9?.5:1;r.dau.position.set(a.x*.75+r.sp[0].x*.25,a.y*.75+r.sp[0].y*.25+.12+.05*Math.sin(t*3.1),a.z*.75+r.sp[0].z*.25);let rx=.05+.16*Math.sin(t*2.3)*ln+.07*Math.sin(t*5.1)*ln;if(D9&&st.t-st.t0>3)rx+=.3*Math.max(0,Math.sin((st.t-st.t0-3)*1.25));r.dau.rotation.set(rx,g+.2*Math.sin(t*1.7)*ln+(r.lai?-r.vlech*.22:0),.12*Math.sin(t*2.1)*ln+(r.lai?r.vlech*.1:0),'YXZ');r.ham.rotation.x=.16+.17*(1+Math.sin(t*(r.i===2?7:4.3)))
 // ngoài tầm nhìn thì khỏi vẽ
 let h=false;for(let i=0;i<NS;i+=3){const p=r.sp[i],x=p.x-cam.position.x,z=p.z-cam.position.z;if(x*x+z*z<(DT?85:130)**2&&(st.soi||x*NX+z*NZ>(cam.userData.goc3?-7:-2.5))){h=true;break}}r.hien(h);r.dau.updateMatrix()}
let NX=0,NZ=-1
// ----- cầu ngọc
const veNgoc=()=>{const a=MAU.ngoc.l[0],r=RG[0];if(st.pha===8){ngocM.visible=false;return}ngocM.visible=true;const p=a.vt;if(!p)return;const g=a.vg,cs=Math.cos(g),sn=Math.sin(g);ngocM.position.set(p.x+.44*cs+.43*sn,3.02+.08*Math.sin(st.t*4),p.z-.44*sn+.43*cs);const d=r.dau.position;ngocM.rotation.set(st.t*2.4,Math.atan2(d.x-p.x,d.z-p.z),0,'YXZ')}
// ----- vị trí từng người
const PQ=V(0,0,0),QQ=new T.Quaternion(),SS=V(1,1,1),XX=new T.Matrix4(),EE=new T.Euler(),VTR={x:0,z:0,g:0,y:0}
const viTri=a=>{const v=VTR;v.y=0;if(a.W){v.x=a.W[0];v.z=a.W[1];v.g=a.W[2];v.y=a.W[3]||0;return v}
 if(a.r){const f=a.q/a.r.hb+1,i=kep(Math.round(f),1,NS-2),x=f-i,s=a.r.sp,A=s[i-1],B2=s[i],C=s[i+1],w=.5*(.5-x)**2,e=.75-x*x,h=.5*(.5+x)**2;v.x=A.x*w+B2.x*e+C.x*h;v.z=A.z*w+B2.z*e+C.z*h;v.g=Math.atan2(A.x*(.5-x)+2*B2.x*x-C.x*(.5+x),A.z*(.5-x)+2*B2.z*x-C.z*(.5+x));return v}
 if(a.ten==='ngoc'){const r=RG[0];if(st.pha===5){VONG.tim(VONG.C*1.35+st.vu+2.9,O);v.x=O.x;v.z=O.z;v.g=Math.atan2(O.dx,O.dz)+PI+.5*Math.sin(st.t*1.3);return v}DR.tim(st.u-r.b+2.9,O);const l=st.lai?st.nx:tuLuon(st.u-r.b+2.2,0)*1.1;v.x=O.x-O.dz*(l-.4);v.z=O.z+O.dx*(l-.4);v.g=Math.atan2(O.dx,O.dz);return v}
 if(a.kieu!==undefined&&st.xk===a.kieu){DR.tim(st.u-a.tk,O);const f=a.tk-a.b,m=a.do?1+.32*st.xm:1,cs=Math.cos(st.goc),sn=Math.sin(st.goc),f1=(f*cs-a.l*sn)*m,l1=(f*sn+a.l*cs)*m;v.x=O.x+O.dx*f1-O.dz*l1;v.z=O.z+O.dz*f1+O.dx*l1;v.g=Math.atan2(O.dx*cs-O.dz*sn,O.dz*cs+O.dx*sn);if(!a.vat){const g=Math.atan2(-(v.z-O.z),v.x-O.x)+(st.vong<0?PI:0);v.g+=ch(g-v.g)*st.xm;a.p+=.3*st.xm}return v}
 DR.tim(st.u-a.b,O);const l=a.l+a.o;v.x=O.x-O.dz*l;v.z=O.z+O.dx*l;v.g=Math.atan2(O.dx,O.dz)+(a.ng||0);return v}
const veDoan=dt=>{const cx=cam.position.x,cz=cam.position.z,XA=(DT?58:100)**2,D6=st.pha===5,D9=st.pha===8;let nb2=0
 for(const n in MAU){const m=MAU[n];if(!m.m)continue;let i=0;for(const a of m.l){let x,z,g,y=0,rx=0,rz=0,di=false
  if(a.me){if(!D9)continue;const w=st.KW[a.i];x=w[0];z=w[1];g=w[2]}
  else if(a.xem){if(a.hat&&!D6)continue;if(!a.hat&&D6&&a.s>455&&a.s<501)continue;if(D9&&(a.d>0?a.s>80&&a.s<150:a.s>88&&a.s<115))continue
   if(a.nhap&&!a.bb&&st.pha<5&&st.u-DAI-1>a.us&&!D9){a.bb=st.u-a.us;a.k0=0}
   if(a.bb&&!D9){a.k0=Math.min(1,a.k0+dt*.3);if(a.bb>DAI+a.bt)a.bb-=dt*.5;DR.tim(st.u-a.bb,O);const f=nb(0,1,a.k0),w=Math.atan2(O.dx,O.dz);x=a.P.x+(O.x-O.dz*a.lx-a.P.x)*f;z=a.P.z+(O.z+O.dx*a.lx-a.P.z)*f;g=a.y+ch(w-a.y)*Math.min(1,a.k0*2.4);di=st.v>.05}else{x=a.P.x;z=a.P.z;g=a.y}}
  else{if(D6&&st.an5(a))continue;const v=viTri(a);x=v.x;z=v.z;g=v.g;y=v.y;a.vt=a.vt||{};a.vt.x=x;a.vt.z=z;a.vg=g;di=!a.W&&(st.v>.05||a.ten==='rong'||a.ten==='ngoc')}
  const dx=x-cx,dz=z-cz,q=dx*dx+dz*dz;if(q>XA||!st.soi&&dx*NX+dz*NZ<(cam.userData.goc3?-7.5:-3.2))continue
  if(!a.vat&&!a.xem&&!a.W&&!a.ten&&a.kieu===undefined)a.o+=(neNgang(dx,dz,g)-a.o)*Math.min(1,dt*3)
  if(a.xem&&!a.vat&&!di){const e=nep(dx,dz);if(e){x+=e[0];z+=e[1]}}
  if(di)a.p+=dt*(a.ten==='rong'||a.ten==='ngoc'?Math.max(1.3,st.pha===5?2.3:st.v):st.v)*4.1/(a.c||1)
  if(a.ten==='lan'){a.p=st.t*2.6+a.lan*1.7;const o=nhipLan(a.p,g,dx,dz);if(o[3])continue;x+=o[0];z+=o[1];g=o[2];di=true}
  const gan=!a.vat&&a.ten!=='rong'&&satMay(cam,x,z)||!cam.userData.goc3&&!a.vat&&a.ten!=='rong'&&q<(a.xem?.7:st.tu?.5:1.2),e=gan?0:a.c||1;EE.set(rx,g,rz,'YXZ');QQ.setFromEuler(EE);SS.set(e,e,e);PQ.set(x,y,z);m.m.setMatrixAt(i,XX.compose(PQ,QQ,SS));m.p.setX(i,a.vat?-1:di?a.p:-1);i++
  if(q<1500&&e&&a.ten!=='rong'&&!(a.vat&&a.kieu===undefined&&!a.me)){const w=a.kieu!==undefined&&a.vat?1.9:a.phan==='than'?1.5:.95*e;PQ.y=.04;if(a.ten==='lan'){PQ.x-=.9*Math.sin(g);PQ.z-=.9*Math.cos(g)}SS.set(w,1,a.phan==='than'?3.2:w*(a.vat?1.5:1));QQ.setFromAxisAngle(YY,g);bongN.setMatrixAt(nb2++,XX.compose(PQ,QQ,SS))}}
  m.m.count=i;m.m.visible=i>0;if(i){m.m.instanceMatrix.needsUpdate=true;m.p.needsUpdate=true}tachXa(m.m,cam,DT)}
 bongN.count=nb2;bongN.visible=nb2>0;bongN.instanceMatrix.needsUpdate=true}
const YY=V(0,1,0)
// ----- người chơi: bám đoàn, vẫn tự quay nhìn và đi quanh được
const goc=()=>{DR.tim(st.up,O);return Math.atan2(-O.dx,-O.dz)}
const datGoc=(huong,s,d,pit)=>{const t=at(s)[1];k.diToi(s,d,ch(huong-Math.atan2(-t.x,-t.z))*180/PI,pit);const v=k.vt();st.g={s:v.s,d:v.d,yaw:v.yaw}}
// ----- tách khỏi đoàn: hễ người chơi tự bước là đi tự do hẳn, chuyện vẫn theo đoàn mà chạy (st.up là chỗ dành sẵn trong đoàn)
const tachDoan=()=>{st.tu=true;st.quay=null;k.dungTai(cam.position.x,cam.position.z,cam.rotation.y,cam.rotation.x);k.theoDoan(false)}
const nhapDoan=()=>{const ve=()=>{const h=cam.rotation.y;st.tu=false;st.bo=0;st.g=null;st.up=st.theo?st.u-st.bp:st.uk;st.lech=ch(h-goc());st.quay=st.pha===2?-2.25:-.6;st.pit=0;k.theoDoan(true)};k.viec('');if(st.xa>14){const ma=st.ma;k.man(()=>{if(st.bat&&st.ma===ma&&!k.khoa)ve()},500)}else ve()}
// nút việc của đoạn này: đi xa đoàn quá thì thay bằng nút đưa về
const viec=(x,f)=>st.tu&&st.xa>26&&!k.khoa&&!st.cho?k.viec('Về chỗ đoàn',nhapDoan):k.viec(x,f)
const tuDo=dt=>{if(st.theo)st.up=st.u-st.bp;else if(st.uk!==undefined)st.up=st.uk;st.g=null;DR.tim(st.up,O);st.xa=Math.hypot(O.x-cam.position.x,O.z-cam.position.z);if(st.xa>26)viec('')}
const bam=dt=>{if(st.tu){tuDo(dt);return}if(st.g){const v=k.vt();if(Math.abs(v.s-st.g.s)<3&&Math.abs(v.s-st.g.s)+Math.abs(v.d-st.g.d)>.002){tachDoan();return}}
 const v=k.vt(),g=st.g;let pit=st.pit??cam.rotation.x;st.pit=null;if(g){const ds=v.s-g.s,dd=v.d-g.d,dy=ch(v.yaw-g.yaw),sg=g.s>990?1:-1;if(Math.abs(ds)<3){if(Math.abs(dy)>.0015){st.quay=null}st.lech=ch(st.lech+dy);st.bo=kep(st.bo-ds*sg,-16,16);st.lo=kep(st.lo+dd*sg,-3.3,3.3);st.di=Math.abs(ds)+Math.abs(dd)>.002}}
 if(st.quay!==null&&st.quay!==undefined){st.lech+=ch(st.quay-st.lech)*Math.min(1,dt*1.5);if(Math.abs(ch(st.quay-st.lech))<.01)st.quay=null}
 const mt=st.theo?st.u-st.bp-st.bo:st.uk-st.bo;st.up+=kep(mt-st.up,-4*dt,Math.max(4*dt,1e-3)*(Math.abs(mt-st.up)>40?1e3:1));DR.tim(st.up,O);const l=st.lo,x=O.x-O.dz*l,z=O.z+O.dx*l,h=Math.atan2(-O.dx,-O.dz)+st.lech;const vd=st.theo?st.v:0;st.bc+=dt*vd*3.1;cam.position.set(x,1.65+.018*Math.sin(st.bc),z);cam.rotation.set(pit,h,0,'YXZ')
 const s=sU(st.up),sg=s>990?1:-1,b=at(k.vt().s)[0],t1=k.vt().s>990,xa=Math.hypot(b.x-x,b.z-z);if(!g||t1!==s>990||xa>9)datGoc(h,s,kep(l*sg,-3.3,2.9),pit);else{const w=k.vt();st.g={s:w.s,d:w.d,yaw:w.yaw}}}
const theoDoan=(bp,lo,quay)=>{st.theo=true;st.bp=bp;st.bo=0;st.lo=lo;st.quay=quay}
// máy quay tự do: gốc đặt ở (s,d) để bóng đổ và tên nơi chốn đúng
const mayO=(s,d,huong,pit=0)=>{st.g=null;datGoc(huong,s,d,pit)}
const huongToi=(p,q)=>Math.atan2(-(q.x-p.x),-(q.z-p.z))
// ----- xoay kiệu
const xoay=i=>{st.xk=i;st.tx=0;st.goc=0;st.vong=(R()<.5?-1:1)*3;st.daVao=0;k.noi('Kiệu xoay! Thanh niên chạy theo đỡ kiệu.',5);const a=k.am();a&&a.hoi()}
const buocXoay=dt=>{if(st.xk<0)return;st.tx+=dt;const q=Math.min(1,st.tx/10);st.goc=st.vong*2*PI*nb(0,1,q);st.xm=Math.min(1,Math.sin(PI*q)*2.2);const tk=B.kieu[st.xk];DR.tim(st.u-tk,O2);if(!st.daVao&&q<.72&&!st.cho&&!(st.tu&&Math.hypot(O2.x-cam.position.x,O2.z-cam.position.z)>15))viec('Chạy vào đỡ kiệu',()=>{ghi();st.daVao=1;st.vg=Math.atan2(cam.position.x-O2.x,cam.position.z-O2.z);st.g0=st.goc;st.vt0=cam.position.clone();st.tv=0;k.viec('');k.khoa=true});else viec('')
 if(st.daVao){st.tv+=dt;const a=st.vg+(st.goc-st.g0)*.55,f=nb(0,1.1,st.tv),x=O2.x+Math.sin(a)*3.2,z=O2.z+Math.cos(a)*3.2,y=1.6+.045*Math.sin(st.t*12);cam.position.set(st.vt0.x+(x-st.vt0.x)*f,y,st.vt0.z+(z-st.vt0.z)*f);cam.lookAt(O2.x,1.95,O2.z)}
 if(q>=1){st.xk=-1;st.xm=0;if(st.daVao){st.daVao=0;k.khoa=false;if(st.tu)k.dungTai(cam.position.x,cam.position.z,cam.rotation.y,0);else{st.lech=ch(cam.rotation.y-goc());st.quay=-.35}k.noi('Kiệu lại vững, đoàn rước đi tiếp.',5)}k.viec('')}}
// ----- lái đầu rồng
// ghi cả đoàn rước lại để nút Quay lại trả về đầu chặng hoặc trước việc vừa làm
const ghi=dau=>{const c={...st},A=DH.map(a=>[a.W,a.o]),X=XEM.map(a=>a.bb),v=k.vt(),pt0=cam.rotation.x,kh=k.khoa,g=document.getElementById('gio').textContent;k.luu(()=>{for(const i in st)delete st[i];Object.assign(st,c,{bat:true,ma:++lanChay,cho:0,lai:0,daVao:0,ben:{}});DH.forEach((a,i)=>{a.W=A[i][0];a.o=A[i][1]});XEM.forEach((a,i)=>{a.bb=X[i]});for(const r of RG)r.lai=false;k.haiNut(null);k.thanh(null);k.noi('');k.viec('');k.gio(g);k.khoa=kh;k.diToi(v.s,v.d,v.yaw*180/PI,pt0);k.theoDoan(kh||c.pha===5?null:!st.tu)},dau)}
const vaoLai=()=>{ghi();k.theoDoan(null);const r=RG[0];st.lai=1;r.lai=true;r.lech=tuLuon(st.u-r.b,0);r.vlech=0;r.uc=undefined;for(let j=0;j<1200;j++)r.lat[j]=tuLuon(j,0);st.nx=r.lech;st.tl=0;st.diem=0;st.ben={};k.khoa=true;k.viec('');k.haiNut('Trái','Phải',(b,x)=>{st.ben[b]=x});k.thanh(0,'Lượn theo ngọc');k.noi('Bạn cầm đầu rồng. Lái trái, phải để lượn theo quả cầu ngọc.',5);const a=k.am();a&&a.trong(.7);st.cu=cam.position.clone();st.cq=cam.quaternion.clone()}
const raLai=()=>{st.tu=false;k.theoDoan(true);const r=RG[0];st.lai=0;st.pit=0;st.daLai=(st.daLai||0)+1;st.nghe=st.t+26;st.vr=1;k.haiNut(null);k.thanh(null);k.khoa=false;st.lech=0;st.quay=-.72;st.g=null;st.up=st.u-st.bp-st.bo}
const buocLai=dt=>{const r=RG[0];st.tl+=dt;const b=(st.ben[1]?1:0)-(st.ben[-1]?1:0);r.vlech+=(b*1.9-r.vlech)*Math.min(1,dt*5);r.lech=kep(r.lech+r.vlech*dt,-1.55,1.55);if(Math.abs(r.lech)>=1.55)r.vlech*=.6
 st.nx=1.25*Math.sin(st.tl*.62)*(.75+.25*Math.sin(st.tl*.23+1))+.2*Math.sin(st.tl*1.5);const s=Math.abs(st.nx-r.lech);if(s<.55)st.diem=Math.min(1,st.diem+dt/15);k.thanh(st.diem,s<.55?'Rồng đuổi kịp ngọc':'Lượn theo ngọc')
 // nhìn từ sau gáy rồng
 const a=r.sp[4],h=r.dau.position;DR.tim(st.u-r.b,O2);const f=nb(0,1.4,st.tl),x=h.x*.3+a.x*.7-O2.dx*2.2,z=h.z*.3+a.z*.7-O2.dz*2.2,y=5.05+(a.y-2.14)*.25;PQ.set(x,y,z);cam.position.lerpVectors(st.cu,PQ,f);const n=ngocM.position;cam.up.set(0,1,0);cam.lookAt(h.x*.45+n.x*.55+O2.dx*4,2.55,h.z*.45+n.z*.55+O2.dz*4);if(f<1){QQ.copy(cam.quaternion);cam.quaternion.slerpQuaternions(st.cq,QQ,f)}
 const vs=k.vt(),b0=at(vs.s)[0];if(Math.hypot(b0.x-x,b0.z-z)>9)datGoc(Math.atan2(-O2.dx,-O2.dz),sU(st.u-r.b-3),0,0)
 if(st.diem>=1||st.tl>30){if(st.diem>=1){const a=k.am();a&&a.hoi();k.noi('Rồng vờn được ngọc, cả phố reo hò.',6)}else k.noi('Bạn trao lại đầu rồng cho anh em trong đội.',5);raLai()}}
// ----- múa vòng tròn ở Đám Hát
const toiHat=()=>{if(st.cho)return;st.cho=1;k.viec('');const ma=st.ma;k.man(()=>{if(!st.bat||st.ma!==ma)return;st.cho=0;pha(5);st.tu=true;k.theoDoan(null);st.xk=-1;st.vu=0;st.v=0;st.u=Us(505)+RG[2].b;st.moc=null;k.khoa=false;const W=(a,s,d,s2,d2,y)=>{const p=pt(s,d),q=pt(s2,d2);a.W=[p.x,p.z,Math.atan2(q.x-p.x,q.z-p.z),y||0]};let c=0,kc=0,di=0
  for(const a of DH){a.W=null;if(a.ten==='lan'){const s=477+[-6.6,-2.3,2.3,6.6][a.lan];W(a,s,a.phan==='chan2'?-1.5:.2,s,9)}else if(a.ten==='co'){W(a,462.5+c*2.6,-4.75,462.5+c*2.6,9);c++}else if(a.n==='trong')W(a,459.3,.2,480,.2);else if(a.tr){W(a,459.3+(a.tt?1.4:-1.4),.35,480,.35);a.W=null}}
  st.an5=a=>!a.W&&!(a.ten==='rong'||a.ten==='ngoc')&&(a.b<RG[2].b);for(const a of DH)if(a.di&&a.b<RG[2].b+14)a.W=null
  const p=pt(481,5.1);st.may=null;st.yen=0;st.x5=p.x;st.z5=p.z;mayO(481,5.1,huongToi(p,pt(477,0)),.06);st.g=null;k.gio('Mùng 6 Tết, 9 giờ');k.noi('Tới Đám Hát, đoàn dừng lại cho rồng múa vòng tròn.',6);ghi(true);const a=k.am();a&&a.hoi()})}
// xem múa: người chơi đi đâu tùy ý, đoàn cứ múa theo vòng cho tới khi bấm đi tiếp. Đứng yên xem thì hết bài múa đoàn tự lên đường, đang đi xa thì đoàn chờ
const buocHat=dt=>{const q=st.t-st.t0,x=cam.position.x,z=cam.position.z,c=pt(477,0);st.vu+=dt*2.7;if(st.vu>VONG.C*2)st.vu-=VONG.C;st.yen=Math.hypot(x-st.x5,z-st.z5)>.05?0:st.yen+dt;st.x5=x;st.z5=z
 if(q>13&&st.n<1){st.n=1;k.noi('Rồng vàng, rồng xanh đuổi nhau, uốn khúc quanh bốn con lân.',7)}if(q>9&&!st.cho)k.viec('Theo đoàn về gần Đền Tây',sangTay);if(Math.hypot(x-c.x,z-c.z)<30&&(q>42&&st.yen>6||q>90))sangTay()}
const sangTay=()=>{if(st.cho)return;st.cho=1;k.viec('');const ma=st.ma;k.man(()=>{if(!st.bat||st.ma!==ma)return;st.cho=0;pha(6);k.khoa=false;st.tu=false;k.theoDoan(true);for(const a of DH){a.W=null;a.o=0}st.u=Us(222)+RG[2].b+1.4;st.v=1.6;st.pit=0;st.g=null;theoDoan(RG[2].b+1.4,-2.9,-.75);st.up=st.u-st.bp;st.lech=-.75;k.gio('Mùng 6 Tết, 9 giờ rưỡi');k.noi('Qua xóm Bến, xóm Hát, đoàn đã về gần Đền Tây.',7);ghi(true)})}
// ----- trước Đền Tây
const toiTay=()=>{if(st.cho||st.pha>=8)return;st.cho=1;k.viec('');k.haiNut(null);k.thanh(null);const ma=st.ma;k.man(()=>{if(!st.bat||st.ma!==ma)return;st.cho=0;st.lai=0;st.xk=-1;st.daVao=0;RG[0].lai=false;pha(8);st.tu=false;k.theoDoan(null);st.v=0;k.khoa=true;k.viec('');k.gio('Mùng 6 Tết, 10 giờ');const W=(a,s,d,y)=>{const p=pt(s,d),q=pt(s,d-5);a.W=[p.x,p.z,Math.atan2(q.x-p.x,q.z-p.z),y||0]},KS=[101.2,97.6,104.8];st.KW=KS.map(s=>{const p=pt(s,-2.7),q=pt(s,-8);return[p.x,p.z,Math.atan2(q.x-p.x,q.z-p.z)]});let c=0,kc=0,la=0,n2=0,kh=0,dan=0
  for(const a of DH){a.W=null;if(a.r)continue;if(a.kieu!==undefined){const s=KS[a.kieu];if(a.vat)W(a,s,-2.7,-.64);else if(a.kh){W(a,s+(a.l>0?1.15:-1.15),-2.7+(a.b<a.tk?-1:1)*1.35)}else W(a,s+a.l*.62,1.0+(a.b<a.tk?0:.8))}else if(a.ten==='lan'){const s=[112.6,115.4,90,87.2][a.lan];W(a,s,a.phan==='chan2'?-1.6:-3.35)}else if(a.ten==='co'){const e=c%2?1:-1;W(a,101+e*(12.2+(c>>1)*1.35),-4.5);c++}else if(a.ten==='kich'){const e=kc%2?1:-1;W(a,101+e*(6.1+(kc>>1)*.0),-4.4+(kc>>1)*.72);kc++}else if(a.ten==='lao'){if(a.n==='long')W(a,101.2+(n2++?1.75:-1.75),.1);else{W(a,97.4+(la%5)*1.9,.35+(la/5|0)*.95);la++}}else if(a.ten==='ngoc')W(a,107.6,.6);else if(a.n==='trong')W(a,83.5,-3.4);else if(a.n==='danh')W(a,83.5,-2.2);else if(a.n==='danhc')W(a,85.2,-2.4);else if(a.tr)W(a,83.3+(kh++?1.6:-1.6),-1.8);else{const e=dan++%2?1:-1;W(a,101+e*rr(1,13),rr(2.0,2.9));if(dan>26)W(a,101+e*rr(15,34),rr(-3.2,-1.6))}}
  st.may=null;mayO(101,3,huongToi(pt(101,3),pt(101,-5)),0);k.noi('Kiệu hạ trước cửa Đền Tây. Rồng vàng, rồng xanh, rồng mây vào chầu.',9);const a=k.am();a&&a.hoi()})}
const buocTay=()=>{const q=st.t-st.t0,f=nb(0,15,q),p=pt(99.6,5.2+5*f,3.0+2.4*f),n=pt(100.6,-4,2.3-.35*f);cam.position.copy(p);cam.lookAt(n);if(q>11&&st.n<1){st.n=1;k.noi('Trống chiêng dứt, các cụ dâng hương tế thần.',6)}if(q>18&&st.n<2){st.n=2;k.noi('');k.ket('Rước kiệu mùng 6','Kiệu đã về Đền Tây. Tháng Ba sang năm, Mậu Thân, làng lại mở hội Thái bình xướng ca.',[['Hội tháng Ba sang năm',()=>k.tiep(7)],['Rước lại',()=>k.tiep(6)],['Về màn đầu',()=>k.veDau()]])}}
return{ten:'Mùng 6',mota:'Rước kiệu, múa rồng',anDan:true,
bat(){k.datDem(false);if(!nhom)dung1();nhom.visible=true;for(const a of DH){a.W=null;a.o=0}for(const a of XEM){a.bb=0}for(const r of RG){r.lai=false;r.lech=0}
 for(const i in st)delete st[i];Object.assign(st,{bat:true,ma:++lanChay,t:0,v:0,xk:-1,xm:0,goc:0,vu:0,lech:-.85,bo:0,bc:0,lo:-3.1,g:null,quay:null,an5:()=>false});st.u=Us(1505)+RG[0].b+1.4;theoDoan(RG[0].b+1.4,-3.1,null);st.up=st.u-st.bp;pha(0);st.pit=.16;k.moi={ruoc:.45};k.theoDoan(true);k.gio('Mùng 6 Tết, 8 giờ sáng');k.noi('Sáng mùng 6, trước cửa Đền Đông. Đoàn rước sắp về Đền Tây.',7);ghi(true)},
tat(){st.bat=false;k.theoDoan(null);if(nhom)nhom.visible=false},
buoc(dt){if(!st.bat)return;st.t+=dt;const q=st.t-st.t0,p=st.pha
 // tốc độ đoàn
 const vm=p===0||p===5||p===8?0:st.xk>=0?.1:2;st.v+=(vm-st.v)*Math.min(1,dt*.9);if(p!==5&&p!==8)st.u+=st.v*dt
 // vết lượn tự do trở lại sau khi lái
 const r=RG[0];if(st.vr){r.lech+=(tuLuon(st.u-r.b,0)-r.lech)*Math.min(1,dt*1.2);r.vlech=0}
 if(p===5)buocHat(dt);else if(p===8)buocTay();else if(st.lai)buocLai(dt);else if(!st.daVao)bam(dt)
 buocXoay(dt)
 if(p===0&&q>3)k.viec('Đi theo đoàn',()=>{k.viec('');pha(1);st.n=1;const a=k.am();a&&a.trong(.8);k.noi('Trống chiêng nổi lên. Lân đi trước dẹp đường, rồng theo sau.',6);st.quay=-.72;st.lo=-2.9;ghi(true)})
 if(p===0&&q>7&&st.n<1){st.n=1;k.noi('Rồng vàng tượng trưng vua Trần.',6)}
 if(p===1&&!st.lai&&!st.cho){{const s=sU(st.up);if(s<742&&s>634&&!st.di)st.lo+=((s<728&&s>642?-1.75:-2.8)-st.lo)*Math.min(1,dt*.8)}const ganR=!st.tu||Math.hypot(RG[0].dau.position.x-cam.position.x,RG[0].dau.position.z-cam.position.z)<17;if(!st.daLai&&ganR)viec('Vào múa rồng',vaoLai);else if(ganR&&st.daLai&&st.daLai<2&&st.t>st.nghe&&st.t<st.nghe+16)viec('Múa thêm một đoạn',vaoLai);else if(st.daLai&&st.t<st.nghe-23)viec('');/* vừa buông nút lái Phải, chờ 3 giây kẻo chạm nhầm nút bỏ qua nằm đúng chỗ ấy */else viec('Tới Đền Tây luôn',toiTay)
  const m=[[Us(1562),'Bà con đứng kín hai bên phố, trẻ con chạy theo đoàn.'],[Us(716),'Qua cổng chào, đoàn vào đường làng.'],[Us(676),'Qua sân chùa Gạo.']];if(st.n>0&&m[st.n-1]&&st.up>m[st.n-1][0]){k.noi(m[st.n-1][1],6);st.n++}
  if(st.up>Us(634)){pha(2);st.theo=false;st.uk=st.up+st.bo;st.quay=-2.25;k.noi('Qua chợ Gạo, dừng chân, đón cả đoàn đi qua.',6);k.gio('Mùng 6 Tết, 8 giờ rưỡi');ghi(true)}}
 if(p===2){const c=st.u-st.up,m=[[RG[1].b-5,'Rồng xanh tượng trưng nhân dân.'],[RG[2].b-6,'Rồng mây xóm Bến, bện bằng cây mây, mắt là hai chiếc đèn pin.'],[109,'Cờ hội đi hai hàng.'],[B.kich-3,'Đội đao kiếm gỗ, áo lụa vàng cầu vai đỏ.'],[B.trong-3,'Trống khiêng một đòn, chiêng đánh theo nhịp.']];if(st.n<m.length&&c>m[st.n][0]){k.noi(m[st.n][1],6);st.n++}
  if(c>B.kieu[0]-2.2){pha(3);ghi(true);xoay(0)}else if(!st.cho)viec('Tới Đền Tây luôn',toiTay)}
 if(p===3&&st.xk<0&&!st.cho){if(st.n===0){st.n=1;st.bp=st.u-st.up;theoDoan(st.bp,st.lo,-.3);st.tb=B.kieu[1]+3}st.bp+=kep(st.tb-st.bp,-.7*dt,.7*dt);if(st.n===1&&st.u-B.kieu[1]>Us(612)){st.n=2;xoay(1)}else if(st.xk<0)viec('Tới Đền Tây luôn',toiTay);if(st.n===2&&st.xk<0&&!st.nl){st.nl=1;k.noi('Các cụ bô lão và dân làng theo sau kiệu.',6)}if(st.up>Us(572))toiHat()}
 if(p===6&&!st.cho){viec('Tới Đền Tây luôn',toiTay);if(st.up>Us(140))toiTay()}
 if(!st.bat)return
 k.moi={ruoc:p===0?.45:p===8?kep(1-(q-9)/4,.12,.9):p===5?1:.85,cho:.4,im:true}
 NX=-Math.sin(cam.rotation.y);NZ=-Math.cos(cam.rotation.y);{const e=cam.matrixWorld.elements;cam.updateMatrixWorld();const l=Math.hypot(e[8],e[10])||1;NX=-e[8]/l;NZ=-e[10]/l}
 for(const x of RG)uonRong(x,dt);veDoan(dt);veNgoc();},
nhapDoan(){if(st.pha===5)sangTay();else if(st.bat&&!k.khoa&&!st.cho)st.tu?nhapDoan():tachDoan()},get st(){return st},get rg(){return RG},us:s=>Us(s)}}
