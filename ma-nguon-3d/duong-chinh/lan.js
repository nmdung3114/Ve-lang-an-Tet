// Con lân: một khối liền gồm đầu, hàm, tai, thân, bốn chân quấn lông và đuôi; không có người bên trong.
// Mọi cử động (lắc đầu, há miệng, chớp mắt, tai và lông rung, bước chân) tính trong shader theo thuộc tính pha.
// Gốc toạ độ ở giữa hai chân trước, mặt nhìn +z, thân lùi về z = -2.2.
import{T,V,PI,tex}from'./main.js'
const TAU=PI*2
// bốn bộ màu: lông, ngọn lông, thân, vải, râu, quả bông, bàn chân
const BO=[
{long:'#f08a08',ngon:'#ffbc34',vay:'#ffbf96',vai:'#ffffff',rau:'#ffbb2c',bong:'#e01c1c',chan:'#f2b52c'}, // vàng
{long:'#d3200f',ngon:'#ff7a3a',vay:'#ffffff',vai:'#ffffff',rau:'#ffc23a',bong:'#ffc52a',chan:'#f2b52c'}, // đỏ
{long:'#ec5a06',ngon:'#ff9a34',vay:'#ffd9b4',vai:'#ffffff',rau:'#ffe08a',bong:'#e01c1c',chan:'#f2b52c'}, // cam
{long:'#e2305c',ngon:'#ff9fae',vay:'#fff0e8',vai:'#ffe2ea',rau:'#ffd76a',bong:'#ffc52a',chan:'#f2b52c'}] // hồng đỏ
const CHUNG={trang:'#fffaf0',do:'#d3140f',den:'#17100e',bac:'#dfe8f0',vang:'#ffc02e',toi:'#4a0c0a',hong:'#e8283a'}
const TEN=['long','ngon','vay','vai','rau','bong','chan',...Object.keys(CHUNG)]
// vùng trong ảnh hoa văn 512x512 (x0,y0,x1,y1)
const O={vay:[0,0,256,512],vai:[256,0,512,256],mat:[260,260,380,380],ma:[388,260,508,380],mieng:[260,388,380,508],soi:[388,388,478,508]}
const NP=[0,1.3,-.02],HAM=[0,1.2,.3],TAI=[.45,1.97,.3],MAT=[.265,1.72,.7],DUOI=[0,1.27,-2.16],Y0=.8,ZT=.0,ZS=-1.72
const veAnh=()=>tex(1024,1024,c=>{c.scale(2,2);c.fillStyle='#fff';c.fillRect(0,0,512,512)
 const vung=(o,f)=>{const[a,b,e,d]=o;c.save();c.beginPath();c.rect(a-3,b-3,e-a+6,d-b+6);c.clip();c.translate(a,b);f(e-a,d-b);c.restore()}
 vung(O.vay,(w,h)=>{c.fillStyle='#b3120c';c.fillRect(-4,-4,w+8,h+8);const n=8,r=w/n;for(let j=h/(r*.62)+1|0;j>=-1;j--)for(let i=-1;i<=n;i++){const x=(i+(j&1?.5:0)+.5)*r,y=j*r*.62;c.beginPath();c.arc(x,y,r*.56,0,TAU);c.fillStyle='#a30f0a';c.fill();const g=c.createRadialGradient(x-r*.1,y+r*.05,1,x,y,r*.5);g.addColorStop(0,'#fff0a0');g.addColorStop(.45,'#f7b928');g.addColorStop(1,'#c9780f');c.beginPath();c.arc(x,y,r*.47,0,TAU);c.fillStyle=g;c.fill();c.beginPath();c.arc(x,y+r*.12,r*.1,0,TAU);c.fillStyle='#d3140f';c.fill()}})
 vung(O.vai,(w,h)=>{c.fillStyle='#cf1710';c.fillRect(-4,-4,w+8,h+8);c.strokeStyle='#ffc73a';c.lineCap='round';for(let j=0;j<4;j++)for(let i=0;i<4;i++){const x=(i+.5)*64,y=(j+.5)*64,s=(i+j)&1?-1:1;c.lineWidth=4.5;c.beginPath();for(let k=0;k<=30;k++){const a=k*.3*s,r=2+k*.72;c[k?'lineTo':'moveTo'](x+r*Math.cos(a),y+r*Math.sin(a))}c.stroke();c.lineWidth=2;c.strokeStyle='#ffe9a0';c.beginPath();c.arc(x+32,y+32,5,0,TAU);c.stroke();c.strokeStyle='#ffc73a'}})
 vung(O.mat,(w)=>{const v=(r,m)=>{c.beginPath();c.arc(w/2,w/2,w*r,0,TAU);c.fillStyle=m;c.fill()};c.fillStyle='#17100e';c.fillRect(-4,-4,w+8,w+8);v(.5,'#17100e');v(.46,'#fff');v(.385,'#17100e');v(.335,'#fff');v(.255,'#17100e');v(.09,'#3a2018');c.beginPath();c.arc(w*.42,w*.38,w*.075,0,TAU);c.fillStyle='#fff';c.fill();c.beginPath();c.arc(w*.59,w*.58,w*.035,0,TAU);c.fill()})
 vung(O.ma,(w)=>{[[.7,'#ffc73a'],[.42,'#fffaf0'],[.29,'#17100e'],[.24,'#fffaf0'],[.13,'#d3140f']].forEach(([r,m])=>{c.beginPath();c.arc(w/2,w/2,w*r,0,TAU);c.fillStyle=m;c.fill()})})
 vung(O.mieng,(w,h)=>{c.fillStyle='#fffaf0';c.fillRect(-4,-4,w+8,h+8);const e=(k,m)=>{c.beginPath();c.ellipse(w/2,0,w*.5*k,h*k,0,0,PI);c.fillStyle=m;c.fill()};e(.93,'#17100e');e(.89,'#fffaf0');c.strokeStyle='#17100e';c.lineWidth=2.4;for(let i=1;i<16;i++){const a=PI*i/16;c.beginPath();c.moveTo(w/2,0);c.lineTo(w/2+w*.45*Math.cos(a),h*.89*Math.sin(a));c.stroke()}e(.7,'#7d0c0c');c.beginPath();c.ellipse(w/2,h*.1,w*.2,h*.6,0,0,TAU);c.fillStyle='#ee3540';c.fill();c.strokeStyle='#a01018';c.lineWidth=3;c.beginPath();c.moveTo(w/2,0);c.lineTo(w/2,h*.52);c.stroke()})
 // sợi lông: kênh đỏ là độ sáng, kênh lục là độ đặc
 vung(O.soi,(w,h)=>{c.fillStyle='rgb(190,0,0)';c.fillRect(-4,-4,w+8,h+8);let q=7;const r=()=>(q=q*16807%2147483647)/2147483647;for(let i=0;i<34;i++){const x=(i*13%34+.5)/34*w,l=h*(.6+.38*r()),d=(r()-.5)*w*.16,b=3.6+1.6*r(),v=150+105*r()|0;c.fillStyle=`rgb(${v},255,0)`;c.beginPath();c.moveTo(x-b,-4);c.quadraticCurveTo(x-b*.7+d*.3,l*.6,x+d,l);c.quadraticCurveTo(x+b*.7+d*.3,l*.6,x+b,-4);c.fill()}})
})
let kho=null
const dung=DT=>{let hg=20260106;const R=()=>{hg=(hg*1664525+1013904223)>>>0;return hg/4294967296},rr=(a,b)=>a+(b-a)*R(),kep=(x,a,b)=>Math.max(a,Math.min(b,x)),em=(a,b,x)=>{const t=kep((x-a)/(b-a),0,1);return t*t*(3-2*t)}
 const P=[],N=[],U=[],G=[],K=[],SO=[] // K: mã màu, độ sáng, độ pha sang màu ngọn
 const ct={phan:0,hw:1,ham:0,rung:0};let day=null
 const dinh=(p,n,u,v,tk,sang,pha,rung,soi=0)=>{P.push(p.x,p.y,p.z);N.push(n.x,n.y,n.z);U.push(u/512,1-v/512);G.push(ct.phan,rung,typeof ct.hw==='function'?ct.hw(p):ct.hw,typeof ct.ham==='function'?ct.ham(p):ct.ham);K.push(TEN.indexOf(tk),sang,pha);SO.push(soi)}
 const TRG=[497,450]
 // ghép một khối three.js; o: vùng ảnh, dat: hàm biến đổi điểm
 const khoi=(g,tk,o,sang=1)=>{if(g.index)g=g.toNonIndexed();const p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv,a=new T.Vector3(),b=new T.Vector3();for(let i=0;i<p.count;i++){a.fromBufferAttribute(p,i);b.fromBufferAttribute(n,i);let x=TRG[0],y=TRG[1];if(o){x=o[0]+(o[2]-o[0])*u.getX(i);y=o[3]-(o[3]-o[1])*u.getY(i)}dinh(a,b,x,y,tk,typeof sang==='function'?sang(a):sang,0,ct.rung)}}
 const cau=(p,r,tk,s=[1,1,1],n=9,o)=>khoi(new T.SphereGeometry(r,n,Math.max(4,n*.7|0)).scale(...s).translate(...p),tk,o)
 const vanh=(p,r,d,tk,h,n=16)=>{const g=new T.TorusGeometry(r,d,DT?3:5,n);g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0,0,1),V(...h).normalize()));khoi(g.translate(...p),tk)}
 const cong=A=>{const c=new T.CatmullRomCurve3(A.map(a=>V(...a)),false,'centripetal');return t=>c.getPoint(kep(t,0,1))}
 // một chỏm lông: tam giác nhọn, pháp tuyến mượn của khối nền nên nhìn mềm
 const chom=(g,h,dai,rong,n,tk,sang,rg)=>{const c=V(rr(-1,1),rr(-1,1),rr(-1,1)).cross(h).normalize().multiplyScalar(rong/2),a=g.clone().add(c),b=g.clone().sub(c),t=g.clone().addScaledVector(h,dai),d=t.clone().addScaledVector(c,1.15),e=t.addScaledVector(c,-1.15),s=O.soi,W=s[2]-s[0],u0=s[0]+rr(0,.5)*W,u1=u0+.5*W,ng=tk==='long'?1:0;for(const[p,u,v]of[[a,u0,0],[b,u1,0],[e,u1,1],[a,u0,0],[e,u1,1],[d,u0,1]])dinh(p,n,u,v?s[3]:s[1],tk,sang*(v?1.05:.58),v*ng,v*rg,1)}
 // dải lông xù theo đường f(t); ra(t,p): hướng quay ra ngoài
 const dai=(f,ra,sl,r,L,o={})=>{const{tk='long',goc=[-1.9,1.9],xuoi=[0,-.35,0],m=DT?10:16,rung=.014,co=()=>1,C=DT?4:6}=o,xu=V(...xuoi),kh=t=>{const p=f(t),e=f(Math.min(1,t+.02)).sub(f(Math.max(0,t-.02))).normalize(),h=ra(t,p).clone();h.addScaledVector(e,-h.dot(e)).normalize();return[p,e,h,e.clone().cross(h)]}
  let tr=null;for(let i=0;i<=m;i++){const[p,,h,b]=kh(i/m),q=[],k=co(i/m)*r;for(let j=0;j<=C;j++){const a=j/C*TAU,n=h.clone().multiplyScalar(Math.cos(a)).addScaledVector(b,Math.sin(a));q.push([p.clone().addScaledVector(n,k),n])}if(tr)for(let j=0;j<C;j++)for(const[u,v,x]of[[tr,j,0],[tr,j+1,0],[q,j+1,1],[tr,j,0],[q,j+1,1],[q,j,1]])dinh(u[v][0],u[v][1],O.soi[0]+(j%3*.3+x*.35)*(O.soi[2]-O.soi[0]),O.soi[1]+(v-j?.32:.02)*(O.soi[3]-O.soi[1]),tk,.7,0,0,1);tr=q}
  sl=Math.round(sl*(DT?.375:.8));for(let i=0;i<sl;i++){const t=(i+R())/sl,[p,e,h,b]=kh(t),a=rr(goc[0],goc[1]),n=h.clone().multiplyScalar(Math.cos(a)).addScaledVector(b,Math.sin(a)),k=co(t),d=n.clone().addScaledVector(e,rr(-.75,.75)).addScaledVector(b,rr(-.35,.35)).add(xu).normalize();chom(p.clone().addScaledVector(n,r*.72*k).addScaledVector(e,rr(-.01,.01)),d,L*rr(.7,1.25)*k,rr(.075,.115)*(.6+.4*k),n.clone().addScaledVector(d,.35).normalize(),tk,rr(.86,1.12),rung)}}
 const bong=(p,r,tk,sl,rg=.01)=>{cau(p,r*.75,tk,[1,1,1],6);sl=Math.round(sl*.5);for(let i=0;i<sl;i++){const z=1-2*(i+.5)/sl,a=i*2.4,q=Math.sqrt(1-z*z),n=V(q*Math.cos(a),z,q*Math.sin(a));chom(V(...p).addScaledVector(n,r*.55),n.clone().add(V(rr(-.3,.3),rr(-.3,.3),rr(-.3,.3))).normalize(),r*.72,r*1.1,n,tk,rr(.9,1.1),rg)}}
 // ===== thân
 const MO=[[.26,.01,1.13,1.1],[.2,.24,1.36,.86],[.12,.33,1.44,.74],[-.28,.42,1.47,.62],[-.75,.4,1.39,.66],[-1.25,.4,1.37,.66],[-1.75,.43,1.44,.6],[-2.06,.35,1.36,.72],[-2.2,.18,1.24,.92],[-2.26,.01,1.12,1.09]],noi=(z,k)=>{let i=0;while(i<MO.length-2&&z<MO[i+1][0])i++;const t=kep((z-MO[i][0])/(MO[i+1][0]-MO[i][0]),0,1),a=MO[Math.max(0,i-1)][k],b=MO[i][k],c=MO[i+1][k],d=MO[Math.min(MO.length-1,i+2)][k];return .5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t)}
 const than=(z,a,k=1)=>{const w=noi(z,1),h=noi(z,2),b=noi(z,3),c=Math.cos(a),s=Math.sin(a);return V(w*k*Math.sign(c)*Math.abs(c)**.8,(h+b)/2+(h-b)/2*k*Math.sign(s)*Math.abs(s)**.85,z)}
 const phap=(z,a)=>{const p=than(z,a),x=than(z,a+.05).sub(than(z,a-.05)),y=than(z-.03,a).sub(than(z+.03,a));return y.cross(x).normalize()}
 const cw=p=>em(-.75,.12,p.z)
 ct.hw=cw;{const Z=[];for(let i=0;i<=12;i++)Z.push(i<1?.26:i>11?-2.26:.2-(i-1)*.24);const n=18;for(let i=0;i<12;i++)for(let j=0;j<n;j++){const a=j/n*TAU-PI/2,b=(j+1)/n*TAU-PI/2,bg=j<3||j>=n-3,o=bg?O.vai:O.vay,tk=bg?'vai':'vay';const ds=[[Z[i],a,j,0],[Z[i],b,j+1,0],[Z[i+1],b,j+1,1],[Z[i],a,j,0],[Z[i+1],b,j+1,1],[Z[i+1],a,j,1]];for(const[z,g,jj,v]of ds){const a1=((i%3)+v)/3,b1=bg?((jj+3)%n)/6:Math.abs(jj-9)/6;dinh(than(z,g),phap(z,g),o[0]+(o[2]-o[0])*a1,o[1]+(o[3]-o[1])*b1,tk,bg?.7:1,0,0)}}}
 const HANG=[-.1,-.42,-.74,-1.06,-1.38,-1.7,-2.0];HANG.forEach((z0,i)=>{const s=(i%2?1:-1),za=t=>z0+.045*Math.sin(t*PI*5)*s,g=t=>-.75+t*(PI+1.5);dai(t=>than(za(t),g(t),1.05),t=>phap(za(t),g(t)),260,.058,.105,{m:DT?12:22,xuoi:[0,-.3,-.45],C:4})})
 // yếm trước ngực và lông chân yếm
 dai(t=>than(.1,-.35-t*(PI-.7),1.04),t=>phap(.1,-.35-t*(PI-.7)),110,.05,.1,{xuoi:[0,-.5,.4]})
 // chuỗi chuông đồng dọc sống lưng
 for(let i=0;i<7;i++){const z=-.27-i*.3,p=than(z,PI/2,1.06);cau([p.x,p.y+.02,z],.045,'vang',[1,1,1],DT?5:8)}
 // ===== bốn chân
 for(const zc of[ZT,ZS])for(const sx of[-1,1]){const x=sx*.235;ct.phan=4;ct.hw=0;ct.ham=(sx>0?0:PI)+(zc===ZS?1.25:0);const r=y=>.125+.06*em(.2,.85,y)
  {const g=new T.CylinderGeometry(.19,.125,.78,10,1,true).translate(x,.49,zc),u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setX(i,Math.abs(2*u.getX(i)-1));khoi(g,'vay',[0,0,256,400])}
  ;[.7,.53,.36,.2].forEach((y,i)=>dai(t=>V(x+r(y)*Math.cos(t*TAU),y+.014*Math.sin(t*TAU*3+i),zc+r(y)*Math.sin(t*TAU)),(t)=>V(Math.cos(t*TAU),-.05,Math.sin(t*TAU)),[125,115,105,95][i],.048,.095,{m:DT?6:9,C:3,xuoi:[0,-.45,0],goc:[-1.7,1.7]}))
  cau([x,.075,zc+.07],.13,'chan',[1.05,.68,1.3],10);for(const k of[-1,0,1]){cau([x+k*.078,.055,zc+.2-Math.abs(k)*.02],.056,'chan',[1,.95,1.15],7);khoi(new T.ConeGeometry(.017,.06,4,1,true).rotateX(PI/2+.3).translate(x+k*.078,.036,zc+.268-Math.abs(k)*.02),'trang')}}
 // ===== đuôi
 ct.ham=0;ct.phan=6;ct.hw=0;{const f=cong([[0,1.24,-2.14],[0,1.38,-2.32],[0,1.62,-2.4],[0,1.8,-2.34]]);bong([0,1.24,-2.17],.15,'long',56);dai(f,()=>V(0,.3,-1),130,.05,.1,{goc:[-PI,PI],m:6,xuoi:[0,.5,-.2]});bong([0,1.87,-2.31],.11,'bong',90,.02)}
 // ===== đầu (hệ riêng: gốc giữa sọ)
 const H=[0,1.56,.36],h3=(x,y,z)=>[H[0]+x,H[1]+y,H[2]+z],hv=(x,y,z)=>V(...h3(x,y,z));ct.phan=1;ct.hw=1
 const so=new T.SphereGeometry(1,DT?18:28,DT?11:20);{const p=so.attributes.position;for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const tr=em(-.1,.8,y)*em(-.3,.6,z);p.setXYZ(i,x*.47*(1-.1*em(.2,1,y)),x>-.05?Math.max(-.2,y*.45*(1+.05*tr)):y*.45,z*.43*(1+.1*tr))}so.computeVertexNormals();khoi(so.rotateY(-PI/2).translate(...h3(0,.1,-.02)),'vai',O.vai)}
 // sừng tròn trắng, gương bạc
 cau(h3(0,.58,.02),.135,'trang',[1.1,.72,1.1],11);vanh(h3(0,.545,.02),.142,.022,'vang',[0,1,0]);cau(h3(0,.675,.025),.095,'trang',[1.05,.8,1.05],10);vanh(h3(0,.635,.02),.1,.014,'do',[0,1,0]);cau(h3(0,.755,.035),.06,'trang',[1,.95,1],8);cau(h3(0,.82,.045),.034,'do',[1,1.1,1],7)
 const gu=[0,.35,1];vanh(h3(0,.375,.385),.115,.03,'vang',gu,18);vanh(h3(0,.378,.39),.088,.014,'do',gu,18);cau(h3(0,.375,.38),.088,'bac',[1,1,.75],12);bong(h3(0,.24,.475),.035,'bong',26)
 for(let k=0;k<9;k++){const a=-.95+k*.2375;cau(h3(.185*Math.sin(a),.375+.185*Math.cos(a),.375-.09*Math.cos(a)-.03*Math.abs(a)),.021,'vang',[1,1,1],5)}
 for(const s of[-1,1]){
  // mắt: chỏm cầu dán hình vành đen trắng
  const h=V(s*.3,.04,1).normalize(),q=new T.Quaternion().setFromUnitVectors(V(0,0,1),h),m=new T.SphereGeometry(.158,14,5,0,TAU,0,PI*.5).rotateX(PI/2);{const p=m.attributes.position,u=m.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,.5+p.getX(i)/.316*.98,.5+p.getY(i)/.316*.98)}m.scale(1,1,.62).applyQuaternion(q);khoi(m.translate(s*MAT[0],MAT[1],MAT[2]-.02),'trang',O.mat)
  vanh([s*MAT[0],MAT[1],MAT[2]-.015],.163,.02,'vang',[h.x,h.y,h.z],20)
  // mí mắt cụp xuống khi chớp
  ct.phan=5;{const g=new T.SphereGeometry(.172,12,5,0,TAU,0,PI*.5).scale(1,1,.8);g.applyQuaternion(q);khoi(g.translate(s*MAT[0],MAT[1],MAT[2]-.03),'vai',O.vai)}ct.phan=1
  // lông mày dày, vòng xuống má
  const my=cong([h3(s*.075,.225,.47),h3(s*.13,.35,.45),h3(s*.29,.405,.39),h3(s*.45,.33,.25),h3(s*.5,.16,.18),h3(s*.485,.0,.19)]);dai(my,(t,p)=>p.clone().sub(hv(0,.05,-.05)),260,.062,.105,{xuoi:[0,.25,.1],co:t=>.8+.4*Math.sin(PI*Math.min(1,t*1.25)),m:DT?11:16})
  // má tròn, quả bông
  cau(h3(s*.115,.0,.475),.098,'trang',[1.05,.8,.8],10);for(const[a,b]of[[.03,.02],[-.02,-.015],[.035,-.03]])cau(h3(s*(.13+a),.005+b,.545),.012,'den',[1,1,.6],4)
  bong(h3(s*.25,.03,.5),.07,'bong',70,.012);vanh(h3(s*.115,.05,.49),.075,.012,'do',[s*.2,.5,1],12)
  // lông môi trên xoè sang hai bên
  const mo=cong([h3(0,-.095,.565),h3(s*.17,-.1,.55),h3(s*.35,-.15,.44),h3(s*.49,-.25,.25),h3(s*.52,-.38,.06)]);dai(mo,(t,p)=>p.clone().sub(hv(0,-.12,0)),250,.066,.11,{xuoi:[0,.05,.1],goc:[-2.1,2.1],co:t=>.85+.3*Math.sin(PI*t),m:DT?11:16})
  // đĩa tròn thái dương
  {const g=new T.CircleGeometry(.105,14).rotateY(s*PI/2);khoi(g.translate(...h3(s*.505,.14,-.02)),'trang',O.ma);const k=new T.CylinderGeometry(.105,.115,.06,14,1,true).rotateZ(PI/2);khoi(k.translate(...h3(s*.474,.14,-.02)),'vang')}
  // tai
  ct.phan=3;ct.ham=0;{const g=new T.SphereGeometry(1,10,7).scale(.085,.15,.035);g.rotateZ(-s*.7).rotateY(s*.25);khoi(g.translate(...h3(s*.53,.5,-.05)),'do');const e=new T.SphereGeometry(1,8,6).scale(.055,.11,.03);e.rotateZ(-s*.7).rotateY(s*.25);khoi(e.translate(...h3(s*.527,.5,-.03)),'vai',O.vai);const tm=t=>{const a=-PI*.5+(t-.5)*TAU*.86+PI,x=.095*Math.cos(a+PI/2+PI/2),y=.165*Math.sin(a+PI/2+PI/2);const c=Math.cos(-s*.7),n=Math.sin(-s*.7);return hv(s*.53+x*c-y*n,.5+x*n+y*c,-.05)};dai(tm,(t,p)=>p.clone().sub(hv(s*.53,.5,-.05)),130,.034,.08,{xuoi:[0,.1,0],m:9})}ct.phan=1
  // bông lò xo trên trán
  {const g=new T.CylinderGeometry(.007,.007,.16,4).rotateZ(-s*.35).translate(...h3(s*.225,.585,.14));khoi(g,'vang');bong(h3(s*.255,.675,.14),.045,'bong',34,.03)}
 }
 // mũi trắng đỏ
 cau(h3(0,.075,.525),.082,'trang',[1.25,.8,.9],10);for(const s of[-1,1]){cau(h3(s*.075,.055,.53),.05,'trang',[1,.9,1],8);cau(h3(s*.07,.045,.575),.022,'do',[1,.8,.7],6)}cau(h3(0,.115,.545),.045,'do',[1.3,.55,1],7);{const g=new T.CylinderGeometry(.035,.06,.17,7).rotateX(-.3).translate(...h3(0,.185,.465));khoi(g,'trang')}
 // vòm miệng, răng trên
 {const g=new T.CircleGeometry(1,16,PI,PI).rotateX(PI/2);const p=g.attributes.position;for(let i=0;i<p.count;i++)p.setXYZ(i,p.getX(i)*.46,-.13-.12*Math.abs(p.getX(i))**2,Math.abs(p.getZ(i))*.54);{const n=g.attributes.normal;for(let i=0;i<n.count;i++)n.setXYZ(i,0,-1,0)}khoi(g.translate(...H),'toi',null,1.3)
  for(let k=0;k<13;k++){const a=PI*(.1+.8*k/12),x=.45*Math.cos(a),z=.525*Math.sin(a);const nh=k===2||k===10;khoi(new T.ConeGeometry(nh?.034:.03,nh?.13:.07,4).rotateX(PI).translate(...h3(x,-.165-.12*Math.cos(a)**2*.8-(nh?.03:0),z)),'trang')}}
 // vách trong và má vải nối hai hàm
 {const n=14;for(let i=0;i<n;i++){const d=[0,1].map(k=>{const a=-.35+(PI+.7)*(i+k)/n;return[.43*Math.cos(a),.14-.18*Math.max(0,Math.sin(a))]}); // mặt sau khoang miệng
   const v=(k,duoi)=>{const[x,z]=d[k];return hv(x*(duoi?.92:1),duoi?-.36:-.14-.12*(x/.46)**2,z)},no=V(0,0,1);for(const[k,b]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){ct.ham=b;dinh(v(k,b),no,...TRG,'toi',.8,0,0)}}}
 // hàm dưới há ngậm được
 ct.ham=1;{const A=.41,B=.5,y0=-.36,g=new T.CircleGeometry(1,18,PI,PI).rotateX(PI/2),p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++){const x=p.getX(i),z=Math.abs(p.getZ(i));p.setXYZ(i,x*A,y0,z*B);u.setXY(i,.5+x*.5,1-z)}g.computeVertexNormals();{const n=g.attributes.normal;for(let i=0;i<n.count;i++)n.setXYZ(i,0,1,0)}khoi(g.translate(...H),'trang',O.mieng)
  const d=new T.SphereGeometry(1,16,5,0,TAU,PI/2,PI/2),q=d.attributes.position;for(let i=0;i<q.count;i++)q.setXYZ(i,q.getX(i)*A*1.03,y0+q.getY(i)*.15,q.getZ(i)>0?q.getZ(i)*B*1.03:q.getZ(i)*.12);d.computeVertexNormals();khoi(d.translate(...H),'vai',O.vai)
  const vi=(k,y)=>t=>{const a=PI*(t*1.1-.05);return hv(A*k*Math.cos(a),y0+y,Math.max(-.06,B*k*Math.sin(a)))};khoi(new T.TubeGeometry(new T.CatmullRomCurve3([...Array(15)].map((_,i)=>vi(1.0,.012)(i/14))),18,.022,5),'trang')
  cau(h3(0,-.335,.24),1,'hong',[.12,.035,.24],9);dai(vi(1.08,-.045),(t,p)=>p.clone().sub(hv(0,-.3,0)),270,.05,.095,{xuoi:[0,-.35,.1],goc:[-1.9,1.9],m:DT?14:20})
  // râu tua rủ quanh cằm
  for(let l=0;l<3;l++){const m=DT?11:16;for(let i=0;i<m;i++){const t=.15+.7*(i+rr(.3,.7))/m,p=vi(1.02-l*.09,-.06)(t),Lg=(.46-.16*Math.abs(t-.5)*2)*rr(.85,1.1),n=p.clone().sub(hv(0,-.4,0)).setY(.2).normalize(),b=V(n.z,0,-n.x).multiplyScalar(rr(.036,.05)),q=[],s=O.soi,W=s[2]-s[0],u0=s[0]+rr(0,.5)*W;for(let k=0;k<=3;k++){const c=p.clone().addScaledVector(n,.045*Math.sin(k*.8)).setY(p.y-Lg*k/3);q.push([c.clone().add(b),c.clone().sub(b),.05*(k/3)**1.4,k/3])}const sg=rr(.85,1.12);for(let k=0;k<3;k++)for(const[a,e]of[[q[k],0],[q[k],1],[q[k+1],1],[q[k],0],[q[k+1],1],[q[k+1],0]])dinh(a[e],n,u0+e*.5*W,s[1]+(s[3]-s[1])*(.08+.92*a[3]),'rau',sg*(.72+.36*a[3]),0,a[2],1)}}}
 // bờm quanh gáy: hai vòng lông che chỗ nối đầu với thân
 ct.ham=0;for(const[z,rx,ry,yc,sl]of[[-.3,.4,.4,.05,300],[-.44,.35,.36,-.02,240]]){ct.hw=z<-.4?.8:1;dai(t=>{const a=-.9+t*(PI+1.8);return hv(rx*Math.cos(a),yc+ry*Math.sin(a),z)},(t,p)=>p.clone().sub(hv(0,yc,-.1)),sl,.07,.13,{xuoi:[0,-.15,-.45],m:DT?14:22})}
 const n=P.length/3,mk=(a,z,nm)=>new T.BufferAttribute(a,z,nm),nn=new Int8Array(n*4);for(let i=0;i<n;i++){const l=Math.hypot(N[i*3],N[i*3+1],N[i*3+2])||1;for(let j=0;j<3;j++)nn[i*4+j]=Math.round(N[i*3+j]/l*127)}
 const chungA={position:mk(new Float32Array(P),3),normal:mk(nn,4,true),uv:mk(new Float32Array(U),2),dv:mk(new Float32Array(G),4)},mau=BO.map(b=>{const M=TEN.map(t=>new T.Color(b[t]||CHUNG[t])),a=new Uint8Array(n*4),c=new T.Color();for(let i=0;i<n;i++){c.copy(M[K[i*3]]);if(K[i*3+2])c.copy(M[1]);const s=K[i*3+1];a[i*4]=Math.min(255,c.r*s*255);a[i*4+1]=Math.min(255,c.g*s*255);a[i*4+2]=Math.min(255,c.b*s*255);a[i*4+3]=TEN[K[i*3]]==='vang'||TEN[K[i*3]]==='chan'||TEN[K[i*3]]==='bac'?255:SO[i]?128:0}return mk(a,4,true)})
 return{chungA,mau,n}}
const S=x=>x.toFixed(4),V3=a=>`vec3(${a.map(S)})`
const taoVL=()=>{const m=new T.MeshStandardMaterial({vertexColors:true,map:veAnh(),roughness:.8,side:2,alphaTest:.3,alphaToCoverage:true});m.onBeforeCompile=s=>{
 s.vertexShader=`attribute vec4 dv;attribute float pha;varying float vBong;
vec3 lX(vec3 p,float a){float c=cos(a),n=sin(a);return vec3(p.x,c*p.y-n*p.z,n*p.y+c*p.z);}
vec3 lY(vec3 p,float a){float c=cos(a),n=sin(a);return vec3(c*p.x+n*p.z,p.y,c*p.z-n*p.x);}
vec3 lZ(vec3 p,float a){float c=cos(a),n=sin(a);return vec3(c*p.x-n*p.y,n*p.x+c*p.y,p.z);}
float lech(float z,float w){return (.09*sin(w*.5+z*1.5)-.09*sin(w*.5))*smoothstep(.1,-1.2,z);}
void lan(inout vec3 p,inout vec3 n){float w=pha,f=dv.x,b=w*2.4,sx=position.x<0.?-1.:1.;
 p+=dv.y*vec3(sin(w*5.3+position.y*11.+position.z*7.),.6*sin(w*6.7+position.x*9.),sin(w*4.6+position.x*10.+position.y*6.));
 float nhun=.045*abs(cos(b));
 if(f>3.5&&f<4.5){float g=.36*sin(b+dv.w),zc=position.z<-.9?${S(ZS)}:${S(ZT)};vec3 q=vec3(p.x,p.y-${S(Y0)},p.z-zc);float nh=max(0.,cos(b+dv.w)),d=smoothstep(0.,-.42,q.y);q.z-=.0;q=lX(q,-g);q.y+=.17*nh*d;q.z-=.07*nh*smoothstep(-.35,-.75,q.y);p=q+vec3(0.,${S(Y0)}+nhun*(1.-d),zc);n=lX(n,-g);p.x+=lech(zc,w);return;}
 if(f>5.5){vec3 q=p-${V3(DUOI)};float k=smoothstep(0.,.5,q.y);q=lY(lZ(q,.5*sin(w*3.1)*k),.3*sin(w*3.1-.7));p=q+${V3(DUOI)};}
 if(dv.z>0.){vec3 h=p,m=n;
  if(f>2.5&&f<3.5){vec3 t=vec3(${S(TAI[0])}*sx,${S(TAI[1])},${S(TAI[2])});float a=sx*(.16*sin(w*3.7+sx)+.3*pow(max(0.,sin(w*1.1+sx*.8)),6.));h=t+lX(lZ(h-t,a),.2*sin(w*4.3+sx*2.));}
  else if(f>4.5&&f<5.5){vec3 t=vec3(${S(MAT[0])}*sx,${S(MAT[1])},${S(MAT[2]-.03)});float c=smoothstep(.93,.985,sin(w*.83));float a=mix(-.45,1.25,c);h=t+lX(h-t,a);m=lX(m,a);}
  else if(f<1.5&&dv.w>0.){float a=dv.w*(-.02+.34*smoothstep(-.35,.75,sin(w*1.9)));vec3 t=${V3(HAM)};h=t+lX(h-t,a);m=lX(m,a);}
  float y=.38*sin(w*.9),x=.18*sin(w*2.1)-.1,z=.17*sin(w*1.3);vec3 t=${V3(NP)};
  h=t+lY(lX(lZ(h-t,z),x),y);m=lY(lX(lZ(m,z),x),y);h.y+=.05+.1*abs(sin(w*1.2))+.13*pow(max(0.,sin(w*.35)),4.);h.z+=.05*sin(w*1.7);
  p=mix(p,h,dv.z);n=normalize(mix(n,m,dv.z));}
 p.y+=nhun*(1.-dv.z);p.x+=lech(p.z,w);p.y+=.03*sin(w*2.4+p.z*2.6)*smoothstep(-.2,-1.,p.z)*step(f,.5);}
`+s.vertexShader.replace('#include <beginnormal_vertex>','vec3 lP=position,objectNormal=normal;lan(lP,objectNormal);vBong=color.a;').replace('#include <begin_vertex>','vec3 transformed=lP;').replace('#include <color_vertex>','vColor=vec4(color.rgb,1.);')
 s.fragmentShader='varying float vBong;\n'+s.fragmentShader.replace('#include <normal_fragment_begin>',T.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0','1.0')+'\n{vec3 vv=normalize(vViewPosition);float k=dot(normal,vv);if(k<.12)normal=normalize(normal+vv*(.12-k));}').replace('#include <map_fragment>','{vec4 t=texture2D(map,vMapUv);if(vBong>.3&&vBong<.7){diffuseColor.rgb*=.45+.75*t.r;diffuseColor.a=sqrt(t.g);}else diffuseColor.rgb*=t.rgb;}').replace('#include <roughnessmap_fragment>','float roughnessFactor=vBong>.8?.28:vBong>.3?1.:.7;').replace('#include <emissivemap_fragment>','{float e=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.55,.92,.7)*(.1+.15*e*e);}')
 };m.customProgramCacheKey=()=>'lan6';return m}
// trả về bốn khuôn {lan0..lan3: {g,l:[]}} (dùng chung bộ nhớ hình) và vật liệu
export const taoLan=DT=>{if(!kho){kho=dung(DT);kho.vl=taoVL()}const MAU={};kho.mau.forEach((c,i)=>{const g=new T.BufferGeometry();for(const k in kho.chungA)g.setAttribute(k,kho.chungA[k]);g.setAttribute('color',c);MAU['lan'+i]={g,l:[],vl:kho.vl}});return MAU}
export const soTam=()=>kho?kho.n/3:0
// chỗ đứng và hướng của cả con theo nhịp w (lượn ngang nhẹ khi đi)
// dx, dz: từ máy quay tới lân; phần tử thứ tư báo máy quay đang chạm vào con lân (khi đó nên ẩn)
export const nhipLan=(w,g,dx,dz)=>{const u=.2*Math.sin(w*.5),s=Math.sin(g),c=Math.cos(g),t=Math.max(-2.1,Math.min(.55,-dx*s-dz*c));return[u*c,-u*s,g+.13*Math.sin(w*.5+.6),(dx+t*s)**2+(dz+t*c)**2<.64]}
