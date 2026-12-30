import * as T from 'three'
import {Reflector} from 'three/addons/objects/Reflector.js'
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js'
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js'
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js'
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
// Đơn vị mét. Đường chạy theo -z (về phía Đám Hát); trái là Đền Tây, phải là sông
let sd=11;const R=()=>(sd=(sd*16807)%2147483647)/2147483647,rr=(a,b)=>a+(b-a)*R()
const W=innerWidth,H=innerHeight,Z=W/1920;document.getElementById('o').style.transform=`scale(${Z})`
const V=(x,y,z)=>new T.Vector3(x,y,z),PI=Math.PI
const ren=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});ren.setSize(W,H);document.body.prepend(ren.domElement);ren.toneMapping=T.ACESFilmicToneMapping;ren.toneMappingExposure=1.15
const sc=new T.Scene();sc.fog=new T.Fog(new T.Color().setRGB(.012,.02,.045),22,120)
const cam=new T.PerspectiveCamera(50,W/H,.1,900);cam.position.set(-.7,2.5,8.6);cam.lookAt(2.0,2.55,-12)
// --- công cụ dựng khối ---
const S=[],E=[],led=[]
const paint=(g,c)=>{g=g.index?g.toNonIndexed():g;const k=c.isColor?c:new T.Color(c),n=g.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++)a.set([k.r,k.g,k.b],i*3);g.setAttribute('color',new T.BufferAttribute(a,3));g.deleteAttribute('uv');g.computeVertexNormals();return g}
const put=(g,c,L=S)=>{L.push(paint(g,c))}
const hot=(c,k)=>new T.Color(c).multiplyScalar(k)
const box=(w,h,d,x,y,z,c,L=S,ry=0)=>put(new T.BoxGeometry(w,h,d).rotateY(ry).translate(x,y,z),c,L)
const limb=(a,b,r,r2,c,L=S,n=8)=>{const d=b.clone().sub(a),g=new T.CylinderGeometry(r2,r,d.length(),n);g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),d.clone().normalize()));g.translate((a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2);put(g,c,L)}
const ball=(p,r,c,L=S,s=[1,1,1],n=12)=>put(new T.SphereGeometry(r,n,n*.7|0).scale(...s).translate(p.x,p.y,p.z),c,L)
const tube=(P,r,c,L=S,n=24)=>put(new T.TubeGeometry(new T.CatmullRomCurve3(P),n,r,5),c,L)
const sag=(a,b,d,n=16)=>Array.from({length:n+1},(_,i)=>{const t=i/n,p=a.clone().lerp(b,t);p.y-=d*4*t*(1-t);return p})
const lights=[];const pl=(x,y,z,c,i,d)=>{const l=new T.PointLight(c,i,d,1.7);l.position.set(x,y,z);sc.add(l)}
// --- mặt đất ---
const tex=(w,h,f,rx,ry)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;if(rx)t.repeat.set(rx,ry);t.anisotropy=16;return t}
const plane=(w,d,x,y,z,mat)=>{const m=new T.Mesh(new T.PlaneGeometry(w,d),mat);m.rotation.x=-PI/2;m.position.set(x,y,z);sc.add(m);return m}
const be=tex(1024,1024,(c,w,h)=>{c.fillStyle='#66645f';c.fillRect(0,0,w,h);for(let i=0;i<26000;i++){const g=rr(70,125)|0;c.fillStyle=`rgba(${g},${g},${g-6},.35)`;c.fillRect(R()*w,R()*h,rr(1,4),rr(1,4))}c.strokeStyle='rgba(35,33,30,.75)';for(let k=0;k<5;k++){c.lineWidth=rr(1,2.5);c.beginPath();let x=R()*w,y=R()*h;c.moveTo(x,y);for(let i=0;i<14;i++){x+=rr(-30,50);y+=rr(-30,50);c.lineTo(x,y)}c.stroke()}c.fillStyle='rgba(40,38,34,.8)';c.fillRect(0,0,w,3)},1,22)
plane(6.2,130,-.1,0,-50,new T.MeshStandardMaterial({map:be,roughness:.75}))
const gach=tex(512,512,(c,w,h)=>{c.fillStyle='#5f3327';c.fillRect(0,0,w,h);for(let i=0;i<4;i++)for(let j=0;j<4;j++){const v=rr(-14,14)|0;c.fillStyle=`rgb(${158+v},${80+v},${58+v})`;c.fillRect(i*128+3,j*128+3,122,122)}},5,9)
plane(9.5,16,-7.9,.02,-7,new T.MeshStandardMaterial({map:gach,roughness:.7}))
plane(60,150,-33,-.03,-50,new T.MeshStandardMaterial({color:0x3a3b33,roughness:1}))
box(1.9,1.5,130,3.95,-.72,-50,'#4c4a40');box(.35,.24,130,4.8,.1,-50,'#77736a') // bờ sông
box(6,1.6,130,19.6,-.75,-50,'#5b5850');box(80,1.4,130,62,-.72,-50,'#33362c')
// --- cổng Đền Tây: mặt cổng song song với đường ---
const DA='#4c5f72',DA2='#5f7387',NG='#b2553a',GX=-5.6,GZ=-7
const chu=(t,w,h,fs)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({transparent:true,roughness:.8,map:tex(128,128*h/w|0,(c,a,b)=>{c.fillStyle='#10151b';c.font=`${fs}px "Noto Serif CJK SC","Noto Sans CJK SC",serif`;c.textAlign='center';c.textBaseline='middle';const L=[...t];L.forEach((s,i)=>c.fillText(s,w>h?a*(i+.5)/L.length:a/2,w>h?b/2:b*(i+.5)/L.length))})}));sc.add(m);return m}
const net=(w,h,n)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({transparent:true,map:tex(96,96*h/w|0,(c,a,b)=>{c.strokeStyle='rgba(18,24,30,.32)';for(let i=0;i<n;i++)for(let k=0;k<6;k++){c.lineWidth=rr(2,5);c.beginPath();const y=b*(i+.5)/n;c.moveTo(a*rr(.25,.75),y+rr(-22,22));c.lineTo(a*rr(.25,.75),y+rr(-22,22));c.stroke()}})}));sc.add(m);return m} // nét chạm mờ, không giả chữ thật
const nghe=(z,y,k,s)=>{const p=(a,b,c)=>V(GX+a*k,y+b*k,z+c*k*s);ball(p(0,.2,0),.2*k,DA2,S,[.8,.9,1.25]);ball(p(.03,.5,.2),.15*k,DA2);limb(p(0,.3,.1),p(0,.5,.2),.11*k,.1*k,DA2);ball(p(.03,.46,.34),.08*k,DA2);for(const q of[-.1,.1]){limb(p(q,0,.22),p(q,.25,.15),.045*k,.06*k,DA2);limb(p(q*.6,.6,.16),p(q,.8,.02),.035*k,.01,DA2)}for(let i=0;i<5;i++)limb(p(0,.22+i*.07,-.18),p(0,.42+i*.14,-.36+i*.06),.05*k,.008,DA2)}
const tru=(z,h,w,s,t)=>{const b=(ww,hh,y,c=DA)=>box(ww,hh,ww,GX,y+hh/2,z,c);b(w*1.5,.16,0);b(w*1.34,.16,.16,DA2);b(w*1.18,.12,.32);const top=h-1.35;b(w,top-.4,.44);b(w*1.2,.09,top+.02,DA2);b(w*1.12,.95,top+.12);b(w*1.3,.09,top+1.07,DA2);b(w*1.12,.12,top+1.16);b(w*1.42,.1,top+1.28,DA2);nghe(z,top+1.38,w*1.55,s)
 const fx=GX+w/2+.006;const m=t?chu(t,w*.62,top-1.1,74):net(w*.6,top-1.1,9);m.position.set(fx,.55+(top-.6)/2,z);m.rotation.y=PI/2
 const r=new T.Mesh(new T.RingGeometry(.1,.27*w/.62,4,1,PI/4),new T.MeshStandardMaterial({color:0x4b5864}));r.position.set(GX+w*.565,top+.6,z);r.rotation.y=PI/2;sc.add(r)
 // mặt phía người xem của trụ
 const n2=net(w*.6,top-1.1,9);n2.position.set(GX,.55+(top-.6)/2,z+w/2+.006)}
tru(GZ+2.35,5.4,.66,-1);tru(GZ-2.35,5.4,.66,1);tru(GZ+4.75,4.35,.54,-1,'德大安民');tru(GZ-4.75,4.35,.54,1)
const ngoi=(cx,cz,w,d,y,h,up,c,ry=PI/2,n=22)=>{const g=new T.PlaneGeometry(2,2,n*2,16),p=g.attributes.position;for(let i=0;i<p.count;i++){const u=p.getX(i),v=p.getY(i),a=Math.abs(v);p.setXYZ(i,u*w/2*(1+.04*a),y+h*Math.pow(1-a,1.2)+up*Math.pow(Math.abs(u),5)*(.4+.8*a)+(i%2?.03:0),-v*d/2)}g.rotateY(ry).translate(cx,0,cz);put(g,c)}
for(const s of[1,-1]){const z=GZ+s*3.55;box(.34,.8,1.75,GX,2.62,z,DA);box(.5,.1,1.95,GX,3.05,z,DA2);box(.46,.08,1.85,GX,2.2,z,DA2);for(const q of[-.72,.72])box(.36,2.2,.3,GX,1.1,z+q,DA);ngoi(GX,z,2.0,1.0,3.1,.38,.12,NG)
 const m=chu(s>0?'門左':'門右',.95,.42,46);m.position.set(GX+.18,2.62,z);m.rotation.y=PI/2
 const ar=new T.Shape();ar.moveTo(-.6,0);ar.lineTo(-.6,.62);ar.lineTo(.6,.62);ar.lineTo(.6,0);ar.absarc(0,0,.58,0,PI,false);put(new T.ExtrudeGeometry(ar,{depth:.3,bevelEnabled:false}).rotateY(PI/2).translate(GX-.15,1.58,z),DA)
 for(let i=-5;i<=5;i++)limb(V(GX,.08,z+i*.105),V(GX,1.55+.5*Math.sqrt(Math.max(0,1-(i/5.6)**2)),z+i*.105),.015,.015,'#8a6e52',S,5)}
for(let i=-19;i<=19;i++){const q=i*.105,h=2.15+.5*(1-Math.abs(q)/2);limb(V(GX,.1,GZ+q),V(GX,h,GZ+q),.016,.016,'#8a6e52',S,5);limb(V(GX,h,GZ+q),V(GX,h+.14,GZ+q),.028,.002,'#c69a4e',S,5)}
for(const y of[.18,.95,2.0])box(.04,.05,4.1,GX,y,GZ,'#7d634a');put(new T.TorusGeometry(.52,.035,8,36).rotateY(PI/2).translate(GX+.03,1.45,GZ),'#c69a4e');put(new T.TorusGeometry(.33,.022,8,36).rotateY(PI/2).translate(GX+.03,1.45,GZ),'#c69a4e')
box(.3,1.25,6,GX,.62,GZ+8.1,DA);box(.42,.1,6,GX,1.28,GZ+8.1,DA2);box(.3,1.25,5,GX,.62,GZ-7.6,DA);box(.42,.1,5,GX,1.28,GZ-7.6,DA2)
// đền phía trong sân
const DX=-17.5;box(6,.5,13,DX,.25,GZ,'#8a8478');box(4.4,3.6,11.4,DX-.6,2.3,GZ,'#6f2c1e');for(let i=0;i<6;i++){limb(V(DX+2.3,.5,GZ-5.3+i*2.12),V(DX+2.3,3.9,GZ-5.3+i*2.12),.17,.16,'#9a3b26')}
for(let i=0;i<5;i++)box(.05,2.5,1.5,DX+1.64,1.85,GZ-4.24+i*2.12,hot('#ffb45e',1.5),E);ngoi(DX,GZ,13.6,7.6,3.9,2.5,.9,'#a54e33');for(const s of[-1,1])for(let i=0;i<6;i++)box(.2,.14,.3,DX+.0,6.5+i*.1,GZ+s*(5+i*.28),'#d9b56c');box(.3,.28,12.6,DX,6.45,GZ,'#b88f56')
limb(V(-8.2,0,GZ-3.4),V(-8.2,9,GZ-3.4),.06,.04,'#9aa0a4')
// --- cây ---
const la=[];const lm=new T.Matrix4(),lq=new T.Quaternion(),le=new T.Euler()
const cay=(x,y,z,h,r,n,cs,ln=.3)=>{const top=V(x+rr(-.4,.4),y+h*.55,z+rr(-.4,.4));limb(V(x,y,z),top,.2*h/6,.13*h/6,'#4d4034');const C=[];for(let i=0;i<9;i++){const a=i/9*2*PI+rr(-.3,.3),q=V(x+Math.cos(a)*r*rr(.35,.75),y+h*rr(.62,1),z+Math.sin(a)*r*rr(.35,.75));limb(top,q,.07*h/6,.02,'#4d4034',S,6);C.push(q)}C.push(V(x,y+h*.95,z))
 for(let i=0;i<n;i++){const c=C[R()*C.length|0],a=rr(0,2*PI),b=Math.acos(rr(-1,1)),d=r*.5*Math.cbrt(rr(.12,1));le.set(rr(-1.2,-.2),rr(0,2*PI),rr(-.6,.6));lq.setFromEuler(le);const s=rr(.7,1.3)*ln;la.push([lm.compose(V(c.x+d*Math.sin(b)*Math.cos(a),c.y+d*Math.cos(b)*.75,c.z+d*Math.sin(b)*Math.sin(a)),lq,V(s*.36,s,s)).clone(),new T.Color(cs[R()*cs.length|0]).multiplyScalar(rr(.6,1.15))])}}
const X1=['#3f6a35','#4d7a3c','#2f5530','#5d8a45'],X2=['#6a9440','#7aa549','#55803a']
cay(3.9,0,-29,7.5,4.2,4200,X1);cay(3.9,0,-42,7,3.6,2200,X1);cay(5.2,0,5.6,8.4,3.2,5200,X1,.2);cay(-5.6,0,-15.6,6.2,3,3600,X1);cay(-13,0,1.5,7,3.6,2600,X1);cay(-19,0,3,8,4,2400,X1);cay(-16,0,-19,8,4,2400,X1);cay(-24,0,-6,9,5,2400,X1);cay(-1.5,0,-74,9,6,3000,X1,.5);cay(5,0,-70,8,5,2400,X1,.5);cay(-8,0,-72,9,5,2400,X1,.5);cay(-9.8,0,-15.5,7,3.2,2600,X1);cay(-9,0,4,5.5,2.6,1200,X1)
;[[18.4,-6,5,2.4,X2],[18.2,-13,5.6,2.6,X1],[18.5,-20,5.2,2.5,X2],[18,-28,6,3,X1],[18.6,-38,6,3,X2],[18.2,1,5.4,2.6,X1],[24,-17,8,4,X1],[26,-32,9,4,X1]].forEach(a=>cay(a[0],0,a[1],a[2],a[3],2800,a[4]))
const cau=(x,z,h)=>{limb(V(x,0,z),V(x,h,z),.13,.09,'#8b8774');limb(V(x,h,z),V(x,h+.7,z),.11,.07,'#6f8f4a');for(let i=0;i<11;i++){const a=i/11*2*PI,P=[];for(let k=0;k<=8;k++){const t=k/8;P.push(V(x+Math.cos(a)*t*1.9,h+.7+.9*Math.sin(t*2.3)-t*t*1.1,z+Math.sin(a)*t*1.9))}tube(P,.02,'#6b8d49',S,8);for(let k=2;k<=16;k++){const t=k/16,q=V(x+Math.cos(a)*t*1.9,h+.7+.9*Math.sin(t*2.3)-t*t*1.1,z+Math.sin(a)*t*1.9);for(const s of[-1,1]){le.set(0,-a+s*.9,-.9);lq.setFromEuler(le);la.push([lm.compose(V(q.x-Math.sin(a)*s*.16,q.y-.14,q.z+Math.cos(a)*s*.16),lq,V(.12,.55*(1.1-t*.6),1)).clone(),new T.Color('#5d8843')])}}}}
cau(-9.4,-1.9,6.2);cau(-10.6,-3.4,7.2);cau(-8.9,-13.4,6.4);cau(17.6,-24,7)
// chậu cọ, bụi hoa cam trước cổng
limb(V(-4.9,0,-1.6),V(-4.9,.62,-1.6),.2,.29,'#d8d4c8',S,14);for(let i=0;i<14;i++){const a=i/14*2*PI,l=rr(.7,1.05);for(let k=2;k<=12;k++){const t=k/12;for(const s of[-1,1]){le.set(0,-a+s*.8,-.8);lq.setFromEuler(le);la.push([lm.compose(V(-4.9+Math.cos(a)*t*l,.75+1.1*Math.sin(t*1.9)-t*.25,-1.6+Math.sin(a)*t*l),lq,V(.05,.3,1)).clone(),new T.Color('#5c8c46')])}}}
for(let i=0;i<1100;i++){const a=rr(0,6.28),d=Math.sqrt(R())*1.0,y=rr(.1,1.15);le.set(rr(-1,1),rr(0,6),rr(-1,1));lq.setFromEuler(le);const f=R()<.13;la.push([lm.compose(V(-4.7+Math.cos(a)*d*.7,y,.4+Math.sin(a)*d*1.4),lq,f?V(.13,.13,1):V(.07,.17,1)).clone(),f?new T.Color('#ff7030').multiplyScalar(1.3):new T.Color(X1[R()*4|0])])}
{const s=new T.Shape();s.moveTo(0,-.5);s.quadraticCurveTo(.55,0,0,.5);s.quadraticCurveTo(-.55,0,0,-.5);const m=new T.InstancedMesh(new T.ShapeGeometry(s,3),new T.MeshStandardMaterial({side:2,roughness:.65}),la.length);la.forEach((l,i)=>{m.setMatrixAt(i,l[0]);m.setColorAt(i,l[1])});m.frustumCulled=false;sc.add(m)}
// --- nhà dọc đường ---
const nha=(x,z,w,h,c,s,o={})=>{const d=8;box(d,h,w,x,h/2,z,c);const f=x-s*0+s*d/2;box(d+.7,.18,w+.25,x,h+.09,z,'#a9a294');if(o.mai)ngoi(x,z,w+.6,d+1,h+.1,1.7,.02,o.mai,PI/2,14);const lv=h>5?2:1;for(let k=0;k<lv;k++){const y=k*3.2;if(!k){box(.06,2.5,w*.55,f+s*.02,1.3,z,hot(o.den||'#ffc27a',o.toi?.12:1.1),E);for(let i=0;i<=5;i++)box(.09,2.5,.05,f+s*.05,1.3,z-w*.275+i*w*.11,'#5c564c')}else for(const q of[-.24,.24]){box(.06,1.3,1,f+s*.02,y+1.6,z+q*w,hot('#ffcf8a',R()<.6?.9:.08),E);box(.1,1.4,.05,f+s*.05,y+1.6,z+q*w,'#5c564c')}}if(o.hien)put(new T.BoxGeometry(1.7,.05,w).rotateZ(-s*.16).translate(f+s*.8,2.95,z),o.hien);if(lv>1){box(.9,.12,w,f+s*.45,3.15,z,'#b9b2a2');for(let i=0;i<=8;i++)limb(V(f+s*.85,3.2,z-w/2+i*w/8),V(f+s*.85,4,z-w/2+i*w/8),.02,.02,'#cfc7b2',S,5);box(.05,.05,w,f+s*.85,4.02,z,'#cfc7b2')}}
nha(-8.2,-20,5.2,6.4,'#cdbf9b',1,{hien:'#5b7f9c'});nha(-8.2,-25.6,5,3.5,'#b7c4ae',1,{mai:NG,hien:'#8b4a3a'});nha(-8.2,-31.2,5.4,6.8,'#d3b59a',1,{den:'#fff0d0'});nha(-8.2,-37,5,3.6,'#b9b6ac',1,{mai:'#8d4632',toi:1});nha(-8.2,-43,5.4,6.6,'#aebfc4',1,{hien:'#5f8a68'});nha(-8.2,-49,5,3.6,'#cbb98f',1,{mai:NG});nha(-8.2,-55,5,7,'#c9c2b0',1);nha(-8.2,-62,6,3.6,'#b8a98a',1,{mai:NG})
nha(-20,9,8,3.4,'#bdb7a6',1,{mai:NG});nha(-3,-80,14,3.6,'#c9b48c',1,{mai:NG});box(.2,1.5,16,-12.6,.75,6.5,'#8d897c');[[-30,-2],[-31,-12],[-30,-22],[-29,-33]].forEach((a,i)=>nha(a[0],a[1],8,i%2?6.4:3.5,['#b9b09a','#a9b5b2'][i%2],1,{mai:NG}));for(let i=0;i<7;i++)cay(-24+rr(-2,2),0,4-i*6,6.5,4,1500,X1)
;[[-1,6,3.4,NG],[-9,7,3.3,'#8b4a35'],[-18,7,6.4,0],[-27,7,3.5,NG],[-36,7,6.6,0],[-46,8,3.5,NG],[6,6,3.5,NG]].forEach(a=>nha(27,a[0],a[1],a[2],['#c8c0ae','#bfae90','#aab6b4'][R()*3|0],-1,a[3]?{mai:a[3]}:{}))
for(let z=6;z>-60;z-=6.5){const c=['#a7a69e','#d0cdc2','#8f8f88'][R()*3|0];box(.2,1.7,5.4,21.6,.85,z,c);box(.32,.1,5.5,21.6,1.73,z,'#7d7a70')}
// --- cột, dây, đèn đường, cờ ---
const cot=(x,z,h=6)=>{limb(V(x,0,z),V(x,h,z),.075,.055,'#5f7688');const P=[V(x,h,z),V(x,h+.5,z),V(x-.35*Math.sign(x),h+.8,z),V(x-1.1*Math.sign(x),h+.75,z)];tube(P,.035,'#5f7688',S,12);ball(V(P[3].x,P[3].y-.12,z),.13,hot('#fff0cf',3.2),E)}
const cz=[-6,-15,-24,-33,-43];cz.forEach(z=>{if(z>-20)cot(4.0,z,5.6);else cot(4.0,z,5.6)});[-17,-27,-37,-47].forEach(z=>{limb(V(-3.6,0,z),V(-3.6,8,z),.15,.11,'#8c8980');box(.1,.1,1.4,-3.6,7.6,z,'#77736a')})
for(const [x,y] of[[3.95,6.8],[4.05,7.05],[4.1,7.4]])tube(sag(V(x,y,12),V(x,y,-70),.5,30),.014,'#0b0c0e',S,40)
for(let i=0;i<4;i++)for(let k=0;k<3;k++)tube(sag(V(-3.6,7.5-i*.12,-17-k*10),V(-3.6,7.5-i*.12,-27-k*10),.35),.013,'#0b0c0e')
const co=tex(192,128,(c,w,h)=>{c.fillStyle='#e01818';c.fillRect(0,0,w,h);c.fillStyle='#ffe11a';c.beginPath();for(let i=0;i<10;i++){const a=-PI/2+i*PI/5,r=i%2?15:39;c.lineTo(w/2+r*Math.cos(a),h/2+r*Math.sin(a))}c.fill()})
const coM=new T.MeshStandardMaterial({map:co,side:2,roughness:.8,emissive:0xffffff,emissiveMap:co,emissiveIntensity:.22})
const flag=(x,y,z,w,ry,ph=0)=>{const g=new T.PlaneGeometry(w,w*2/3,12,4),p=g.attributes.position;for(let i=0;i<p.count;i++){const u=p.getX(i)/w+.5;p.setZ(i,Math.sin(u*6+ph)*.07*u*w*1.4);p.setY(i,p.getY(i)-u*u*.05*w)}g.computeVertexNormals();const m=new T.Mesh(g,coM);m.position.set(x,y,z);m.rotation.y=ry;sc.add(m)}
const long=(p,r=.24)=>{const g=new T.SphereGeometry(r,20,12),q=g.attributes.position;for(let i=0;i<q.count;i++){const a=Math.atan2(q.getZ(i),q.getX(i)),k=1+.05*Math.cos(a*10);q.setX(i,q.getX(i)*k);q.setZ(i,q.getZ(i)*k)}g.scale(1,.86,1).translate(p.x,p.y-r*1.25,p.z);const n=g.toNonIndexed(),P=n.attributes.position,c=new Float32Array(P.count*3);for(let i=0;i<P.count;i++){const t=(P.getY(i)-(p.y-r*1.25))/r,a=Math.atan2(P.getZ(i)-p.z,P.getX(i)-p.x),k=(1.25-.65*Math.abs(t))*(.8+.25*Math.cos(a*10));c.set([1.25*k,.055*k,.012*k],i*3)}n.deleteAttribute('uv');n.setAttribute('color',new T.BufferAttribute(c,3));E.push(n)
 for(const s of[-1,1])put(new T.CylinderGeometry(r*.42,r*.42,.05,12).translate(p.x,p.y-r*1.25+s*r*.86,p.z),hot('#f0b440',.9));limb(V(p.x,p.y,p.z),V(p.x,p.y-r*.4,p.z),.008,.008,'#2a1a10',S,4);for(let i=0;i<6;i++){const a=i*1.05;limb(V(p.x+.03*Math.cos(a),p.y-r*2.15,p.z+.03*Math.sin(a)),V(p.x+.05*Math.cos(a),p.y-r*2.15-r*1.3,p.z+.05*Math.sin(a)),.008,.006,hot('#ffb02e',.8),S,4)}}
const mau=['#e33b2e','#f2a532','#ffd83a','#3fae4d','#3c8fd8','#b04fb8'];const bead=(P,n,cs,k,sz=.02)=>{const c=new T.CatmullRomCurve3(P);for(let i=0;i<=n;i++)led.push([c.getPoint(i/n),hot(cs[i%cs.length],k),sz])}
// dây ngang đường: đèn lồng xen cờ đỏ sao vàng, kèm dây led
const ngang=[-2.9,-6,-10.6,-15.2,-19.8,-24.4,-29,-34,-39,-45,-51]
ngang.forEach((z,i)=>{const P=sag(V(-3.7,5.5,z),V(4,5.5,z),.55);tube(P,.012,'#1a1410');const c=new T.CatmullRomCurve3(P);for(let k=0;k<7;k++){const p=c.getPoint((k+.7)/7.4);if(k%2==0)long(p,.25);else flag(p.x,p.y-.3,z,.62,0,k+i)}bead(sag(V(-3.7,5.62,z),V(4,5.62,z),.5),90,['#ffd27a'],2.2)})
for(const s of[-3.7,4])for(const z of ngang)if(!(s<0&&z>-16))limb(V(s,0,z),V(s,5.7,z),.04,.03,'#c9a262')
;[-2.9,-15.2].forEach(z=>limb(V(-3.7,0,z),V(-3.7,5.7,z),.04,.03,'#c9a262'))
// hai bên đường
for(const s of[-3.7,4])for(let i=0;i<ngang.length-1;i++){const a=ngang[i],b=ngang[i+1],P=sag(V(s,4.55,a),V(s,4.55,b),.35);if(s<0&&a>-15&&a<-1.5)continue;tube(P,.01,'#1a1410',S,12);const c=new T.CatmullRomCurve3(P);for(let k=0;k<3;k++)long(c.getPoint((k+.5)/3),.19);bead(sag(V(s,4.7,a),V(s,4.7,b),.3),60,['#ff5a3a','#ffd34a','#58e070','#55b8ff'],2.4)}
for(const z of[-10.6,-19.8,-29])flag(4.0+.5,3.3,z,1.0,.25,z),limb(V(4,2.9,z),V(4.02,3.75,z),.018,.018,'#d9c07a')
flag(-7.5,8.2,GZ-3.4,1.5,.5)
// cờ đuôi nheo nhiều màu
for(const[a,b]of[[V(-5.6,5.6,-4.6),V(4,6.1,-6)],[V(-5.6,5.6,-9.4),V(4,6.1,-15)],[V(4,5.9,-6),V(4,5.9,-15)]]){const P=sag(a,b,.45,40),c=new T.CatmullRomCurve3(P);tube(P,.008,'#d8d2c0',S,20);for(let i=1;i<22;i++){const p=c.getPoint(i/22),q=c.getPoint(i/22+.018),g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([p.x,p.y,p.z,q.x,q.y,q.z,(p.x+q.x)/2+rr(-.08,.08),p.y-.36,(p.z+q.z)/2+rr(-.1,.1)],3));put(g,hot(mau[i%6],.8))}}
// led quấn thân cây xoài và cây bên cổng
for(const[x,z]of[[3.9,-29],[-9.8,-15.5],[18.4,-6],[18.2,-13],[18.5,-20]]){const P=[];for(let i=0;i<=40;i++)P.push(V(x+.27*Math.cos(i*.9),.3+i*.075,z+.27*Math.sin(i*.9)));bead(P,150,x>10?['#7ad0ff']:['#ffd27a'],1.9)}
// --- đôi rồng đèn trên mặt nước: đèn led uốn trên khung sắt ---
const WY=-.72,RX=9.6,BZ=-13.2
const rong=(dir,zc,A,B2,C2)=>{const k=1.35,yc=WY+2.05,M=(u,v)=>V(RX+.02*u,yc+v*1,zc+dir*u);const net2=(P,c,h=3,st=.075,sz=.03)=>{const cv=new T.CatmullRomCurve3(P.map(p=>M(p[0]*k,p[1]*k))),n=Math.max(2,cv.getLength()/st|0);for(let i=0;i<=n;i++)led.push([cv.getPoint(i/n),hot(c,h),sz]);tube(cv.getPoints(n),.012,hot(c,.5),E,n)}
 // u dương là phía mặt rồng
 net2([[0,.32],[.25,.55],[.5,.5],[.78,.64],[1.12,.58],[1.2,.4],[1.0,.3],[.65,.24],[.36,.1]],A);net2([[.36,.1],[.62,-.02],[.95,.02],[1.08,-.1],[.75,-.26],[.35,-.3],[0,-.34]],A)
 net2([[.5,.17],[.75,.1],[1.0,.16],[1.2,.08]],'#ff3b2a',3);const e=[];for(let i=0;i<=12;i++)e.push([.44+.09*Math.cos(i/12*6.283),.4+.09*Math.sin(i/12*6.283)]);net2(e,'#ffffff',4,.05);led.push([M(.44*k,.4*k),hot('#ff3020',6),.07])
 for(const t of[.62,.78,.93])net2([[t,.24],[t+.03,.14]],'#ffffff',3,.05,.022)
 net2([[.2,.55],[.02,.85],[-.3,1.08],[-.62,1.12]],C2);net2([[-.05,.9],[.02,1.15],[-.1,1.32]],C2);net2([[1.12,.55],[1.4,.78],[1.62,.62],[1.85,.88]],C2);net2([[.6,-.28],[.62,-.55],[.4,-.75],[.48,-.95]],C2);net2([[.35,-.3],[.3,-.6],[.05,-.8]],C2)
 net2([[0,.5],[-.45,.82],[-.28,.45],[-.75,.6],[-.42,.24],[-.8,.16],[-.35,-.02],[-.7,-.25],[-.2,-.2]],B2)
 // thân uốn khúc
 const L=5.6,f=t=>{const y=.62*Math.sin(t*2*PI*1.55)*Math.min(1,t*5)*(1-.25*t);return[-.1-t*L,y]},rad=t=>.33*Math.pow(1-t,.55)+.045,N=90,up=[],dn=[],c=[];for(let i=0;i<=N;i++){const t=i/N,p=f(t),q=f(Math.min(1,t+.004)),o=f(Math.max(0,t-.004));let dx=q[0]-o[0],dy=q[1]-o[1],l=Math.hypot(dx,dy);dx/=l;dy/=l;const r=rad(t);up.push([p[0]+dy*r,p[1]-dx*r]);dn.push([p[0]-dy*r,p[1]+dx*r]);c.push([p,dx,dy,r])}
 net2(up,A);net2(dn,A)
 for(let i=4;i<N-6;i+=3){const[p,dx,dy,r]=c[i];for(const s of[-.5,.5]){const q=[];for(let j=0;j<=6;j++){const a=-PI/2+j/6*PI;q.push([p[0]+dy*r*s+(dx*Math.cos(a)*.13+dy*Math.sin(a)*r*.42),p[1]-dx*r*s+(dy*Math.cos(a)*.13-dx*Math.sin(a)*r*.42)])}net2(q,s>0?B2:A,1.5,.085,.021)}}
 for(let i=5;i<N-8;i+=5){const[p,dx,dy,r]=c[i],n=[dy,-dx];const s=n[1]>0?1:-1;net2([[p[0]+n[0]*s*r-dx*-.09,p[1]+n[1]*s*r-dy*-.09],[p[0]+n[0]*s*(r+.24)+dx*.12,p[1]+n[1]*s*(r+.24)+dy*.12],[p[0]+n[0]*s*r+dx*.13,p[1]+n[1]*s*r+dy*.13]],C2,2.6,.07,.024)}
 const tl=f(1);net2([[tl[0],tl[1]],[tl[0]-.45,tl[1]+.5],[tl[0]-.38,tl[1]+.12],[tl[0]-.85,tl[1]+.22],[tl[0]-.45,tl[1]-.08],[tl[0]-.7,tl[1]-.4],[tl[0],tl[1]-.05]],C2)
 for(const t of[.2,.62]){const[p,,,r]=c[N*t|0];net2([[p[0],p[1]-r],[p[0]+.22,p[1]-r-.32],[p[0]+.02,p[1]-r-.55],[p[0]+.3,p[1]-r-.72]],A);for(const q of[-.12,.06,.22])net2([[p[0]+.2,p[1]-r-.66],[p[0]+.3+q,p[1]-r-.86]],C2,2.4,.06,.022)}
 // khung sắt đỡ trên mặt nước
 const fr=(u)=>zc+dir*u;for(const x of[-.55,.55])limb(V(RX+x,WY+.18,fr(1.3)),V(RX+x,WY+.18,fr(-8.6)),.035,.035,A);for(let u=1.2;u>-8.6;u-=.8){limb(V(RX-.55,WY+.18,fr(u)),V(RX+.55,WY+.18,fr(u-.4)),.025,.025,A,S,5);if(Math.round(u*10)%3==0)limb(V(RX,WY-.5,fr(u)),V(RX,WY+2,fr(u)),.022,.022,'#5a5148',S,5)}}
rong(-1,BZ+3.6,'#35ff62','#b8ff4a','#ffd23a') // rồng xanh: bên phải, gần người xem, quay vào giữa
rong(1,BZ-3.6,'#ffc21f','#ffe98a','#ff4a26') // rồng vàng: bên trái
{// bát quái
const yc=WY+2.25,TH=.62,M=(u,v)=>V(RX-u*Math.sin(TH),yc+v,BZ-u*Math.cos(TH)),line=(P,c,k=3,st=.07,sz=.03)=>{for(let j=0;j<P.length-1;j++){const a=M(...P[j]),b=M(...P[j+1]),n=Math.max(1,a.distanceTo(b)/st|0);for(let i=0;i<=n;i++)led.push([a.clone().lerp(b,i/n),hot(c,k),sz])}}
const oc=r=>Array.from({length:9},(_,i)=>{const a=PI/8+i*PI/4;return[r*Math.cos(a),r*Math.sin(a)]});line(oc(1.55),'#ff2a1a',3.4);line(oc(1.45),'#ff2a1a',2.4);line(oc(.78),'#ff2a1a',3)
// tám quẻ tiên thiên, từ đỉnh theo chiều kim đồng hồ (1 = vạch liền, vạch trong trước)
;[[1,1,1],[0,1,1],[0,1,0],[0,0,1],[0,0,0],[1,0,0],[1,0,1],[1,1,0]].forEach((q,i)=>{const a=PI/2-i*PI/4,c=Math.cos(a),s=Math.sin(a);q.forEach((b,j)=>{const r=.92+j*.16,w=.27,P=t=>[r*c-t*s,r*s+t*c];if(b)line([P(-w),P(w)],'#ffd23a',3.4,.05);else{line([P(-w),P(-.07)],'#ffd23a',3.4,.05);line([P(.07),P(w)],'#ffd23a',3.4,.05)}})})
const ci=(x,y,r,a0,a1,n=30)=>Array.from({length:n+1},(_,i)=>{const a=a0+(a1-a0)*i/n;return[x+r*Math.cos(a),y+r*Math.sin(a)]});line(ci(0,0,.62,0,6.283,50),'#ffffff',3);line([...ci(0,.31,.31,PI/2,-PI/2),...ci(0,-.31,.31,PI/2,PI*1.5)],'#ffffff',3)
const hs=(P,c,k)=>{const g=new T.ShapeGeometry(new T.Shape(P.map(p=>new T.Vector2(p[0],p[1])))),a=g.attributes.position;for(let i=0;i<a.count;i++){const q=M(a.getX(i),a.getY(i));a.setXYZ(i,q.x,q.y,q.z)}put(g,hot(c,k),E)};hs([...ci(0,0,.6,PI/2,PI*1.5,24),...ci(0,-.31,.31,-PI/2,-PI*1.5,16),...ci(0,.31,.31,-PI/2,PI/2,16)],'#ff2a1a',1.1)
line(ci(0,.31,.07,0,6.283,10),'#ffffff',4,.05);line(ci(0,-.31,.07,0,6.283,10),'#ff2a1a',4,.05)
for(const x of[-.5,.5])limb(V(RX+x,WY+.18,BZ-1.7),V(RX+x,WY+.18,BZ+1.7),.035,.035,'#b03a2a');for(let i=-3;i<=3;i++)limb(V(RX-.5,WY+.18,BZ+i*.5),V(RX+.5,WY+.18,BZ+i*.5),.03,.03,'#b03a2a',S,5);for(const u of[-.7,.7])limb(V(RX+.05,WY-.4,BZ+u),V(RX+.05,yc-1,BZ+u),.03,.03,'#6a5148',S,5)}
// lá súng
for(let i=0;i<150;i++){const q=R()<.5?[6.6,-9]:[7,-19],r=rr(.12,.3),g=new T.CircleGeometry(r,12,.3,5.7).rotateX(-PI/2).rotateY(rr(0,6)).translate(q[0]+rr(-1.4,1.4),WY+.015+R()*.01,q[1]+rr(-3,3));put(g,['#4f7a45','#5f8a4c','#43683d'][R()*3|0])}
// --- người ---
const DA_N='#d9a27c',nguoi=(x,y,z,ry,o={})=>{const k=o.k||1,cs=Math.cos(ry),sn=Math.sin(ry),q=p=>V(x+(p[0]*cs+p[2]*sn)*k,y+p[1]*k,z+(-p[0]*sn+p[2]*cs)*k);const ao=o.ao||'#35507a',qu=o.quan||'#262b38',t=o.toc||'#17120f'
 const hip=o.hip||[0,.92,0],ch=o.ch||[0,1.4,.02],ft=o.ft||[[-.12,.05,.02],[.12,.05,.02]],kn=o.kn||[[-.11,.5,.05],[.11,.5,.05]],hd=o.hd||[[-.3,.88,.08],[.3,.88,.08]]
 for(let i=0;i<2;i++){const s=i?1:-1,h=[hip[0]+s*.09,hip[1],hip[2]],sh=[ch[0]+s*.19,ch[1]+.03,ch[2]];limb(q(h),q(kn[i]),.085*k,.065*k,qu);limb(q(kn[i]),q(ft[i]),.062*k,.045*k,qu);ball(q(kn[i]),.065*k,qu);const f=ft[i];ball(q([f[0],f[1],f[2]+.06]),.06*k,'#e8e2d6',S,[1,.7,1.5]);const el=[(sh[0]+hd[i][0])/2+s*.07,(sh[1]+hd[i][1])/2-.05,(sh[2]+hd[i][2])/2-.04];ball(q(sh),.075*k,ao);limb(q(sh),q(el),.06*k,.05*k,ao);ball(q(el),.05*k,ao);limb(q(el),q(hd[i]),.045*k,.034*k,o.dai?ao:DA_N);ball(q(hd[i]),.045*k,DA_N)}
 limb(q(hip),q(ch),.15*k,.18*k,ao,S,12);ball(q(hip),.15*k,ao);ball(q(ch),.178*k,ao,S,[1.05,.7,.8]);limb(q(ch),q([ch[0],ch[1]+.2,ch[2]]),.05*k,.05*k,DA_N);const dv=o.dau||[0,.3,.03],hq=[ch[0]+dv[0],ch[1]+dv[1],ch[2]+dv[2]];ball(q(hq),.108*k,DA_N,S,[.92,1.15,1]);ball(q([hq[0],hq[1]+.05,hq[2]-.05]),.118*k,t,S,[1,.98,.95]);if(o.dai_toc)limb(q([hq[0],hq[1],hq[2]-.09]),q([hq[0],hq[1]-.4,hq[2]-.13]),.07*k,.03*k,t)}
// thang tre và người treo đèn
const thang=(b,t,w)=>{const s=w.clone().multiplyScalar(.5);for(const q of[1,-1])limb(b.clone().addScaledVector(s,q),t.clone().addScaledVector(s,q*.8),.035,.028,'#d2ac68');for(let i=1;i<13;i++){const p=b.clone().lerp(t,i/13);limb(p.clone().addScaledVector(s,1),p.clone().addScaledVector(s,-1),.02,.02,'#c39a55',S,6)}}
thang(V(2.75,0,-5.3),V(3.9,5.1,-5.95),V(.25,0,.44))
nguoi(3.05,2.55,-5.55,1.05+PI/2-1.05+.5,{ao:'#c8372d',quan:'#28324a',ft:[[-.1,-.05,.1],[.12,.32,.12]],kn:[[-.1,.45,.18],[.13,.72,.28]],hd:[[-.1,2.0,.42],[.2,1.95,.45]],dau:[0,.3,-.02]});long(V(3.42,4.75,-5.15),.25)
nguoi(2.35,0,-4.75,2.2,{ao:'#2f6f8f',hd:[[-.16,1.45,.5],[.16,1.5,.5]],ft:[[-.14,.05,.15],[.14,.05,-.2]],dau:[0,.31,-.03]})
// hai người giữa đường kéo dây đèn
nguoi(-1.7,0,-3.2,1.2,{ao:'#e0ddd2',quan:'#33405c',hd:[[-.15,1.15,.42],[.2,1.3,.4]],ft:[[-.15,.05,.18],[.13,.05,-.12]]});nguoi(1.0,0,-2.6,-1.4,{ao:'#4a8a55',quan:'#23262e',hd:[[-.15,1.2,.42],[.2,1.1,.4]],dai:1,ft:[[-.13,.05,.1],[.16,.05,-.15]]})
{const P=sag(V(-1.32,1.2,-3.1),V(.6,1.15,-2.55),.32);tube(P,.012,'#1a1410');const c=new T.CatmullRomCurve3(P);for(const t of[.2,.5,.8])long(c.getPoint(t),.2);bead(P,50,['#ffd27a'],2.4)}
// thùng đèn lồng, cô gái ngồi buộc dây
box(.9,.42,.6,-2.55,.21,-1.6,'#a87b4a');for(const[a,b,h]of[[-.25,0,.7],[.05,.1,.72],[.28,-.1,.68]])long(V(-2.55+a,h+.22,-1.6+b),.2)
nguoi(-1.75,-.42,-1.1,-1.9,{ao:'#d86a8a',quan:'#3a3f55',hip:[0,.62,-.1],ch:[0,1.08,.02],kn:[[-.16,.95,.3],[.16,.95,.3]],ft:[[-.14,.47,.24],[.14,.47,.24]],hd:[[-.1,.95,.5],[.12,.98,.48]],dai:1,dai_toc:1,dau:[0,.29,.07]});box(.3,.2,.3,-1.65,.1,-1.05,'#c23a30')
// trẻ con cầm đèn chạy
nguoi(.35,0,-8.2,.25,{k:.66,ao:'#f0b429',quan:'#2f4a7a',ft:[[-.1,.05,.32],[.1,.32,-.42]],kn:[[-.1,.52,.24],[.1,.5,.02]],hd:[[-.3,1.1,.35],[.32,1.35,.3]]});nguoi(1.35,0,-9.4,.1,{k:.6,ao:'#e2513f',quan:'#3c3c44',ft:[[-.1,.32,-.4],[.1,.05,.3]],kn:[[-.1,.5,.02],[.1,.52,.22]],hd:[[-.3,1.3,.3],[.3,1.0,.35]],dai_toc:1})
long(V(.58,.98,-7.92),.12)
// ông cụ ngồi ghế, ấm chè
box(1.7,.09,.45,3.75,.46,-1.0+.0,'#79b4cf',S,PI/2);box(.09,.5,1.7,3.5,.8,-1.0,'#79b4cf');for(const q of[-.7,.7])box(.4,.44,.1,3.75,.22,-1+q,'#6aa3bd')
nguoi(3.72,-.42,-.7,-1.57+PI,{ao:'#6b5a46',quan:'#3b352e',toc:'#d9d6d0',hip:[0,.95,-.05],ch:[0,1.42,.0],kn:[[-.12,.95,.4],[.12,.95,.4]],ft:[[-.12,.47,.42],[.12,.47,.42]],hd:[[-.1,1.1,.4],[.14,1.2,.38]],dai:1})
// bà con đứng xem ở cổng và phía xa
;[[-3.4,-8.4,2.1,'#8a3f5c',1],[-3.0,-9.1,1.7,'#4c5c78',0],[-3.5,-12.5,.8,'#7a7f4a',0],[2.7,-13,1.6,'#51708c',1],[2.8,-14,1.9,'#b5533c',0],[2.5,-14.6,1.5,'#d8cfa8',1],[-1.6,-18,.2,'#556a9a',0],[-.9,-18.3,.1,'#b04b62',1],[1.8,-22,3,'#7b8b99',0],[19,-10,-1.6,'#b85a4a',0],[19.2,-11,-1.5,'#4f7a9c',1],[18.8,-16.5,-1.7,'#c9b06a',0]].forEach(p=>nguoi(p[0],p[0]>10?.05:0,p[1],p[2],{ao:p[3],dai:R()<.5,dai_toc:p[4],k:rr(.93,1.03)}))
nguoi(2.35,0,-13.4,1.6,{k:.62,ao:'#ffcf3a',hd:[[-.2,1.75,.2],[.25,1.7,.25]]})
// xe máy
const xe=(x,z,ry,c)=>{const cs=Math.cos(ry),sn=Math.sin(ry),q=(a,b,d)=>V(x+a*cs+d*sn,b,z-a*sn+d*cs);for(const d of[-.62,.62]){const p=q(0,.29,d);put(new T.TorusGeometry(.24,.06,8,22).rotateY(PI/2+ry).translate(p.x,p.y,p.z),'#17181b');put(new T.CylinderGeometry(.06,.06,.12,10).rotateZ(PI/2).rotateY(ry).translate(p.x,p.y,p.z),'#9aa0a6');limb(q(-.09,.29,d),q(-.09,.29,d+.001+.0),.02,.02,'#888')}limb(q(0,.35,.42),q(0,.55,-.25),.11,.12,c);limb(q(0,.55,-.2),q(0,.66,-.72),.12,.08,c);limb(q(0,.72,-.02),q(0,.76,-.7),.1,.09,'#1c1c20');limb(q(0,.29,.62),q(0,.98,.42),.05,.05,c);limb(q(0,.4,.46),q(0,.9,.4),.15,.1,c);limb(q(-.32,1.0,.36),q(.32,1.0,.36),.02,.02,'#222');ball(q(0,.92,.5),.085,'#e8e8e0');for(const s of[-1,1]){limb(q(s*.27,1,.36),q(s*.33,1.2,.36),.01,.01,'#222',S,5);ball(q(s*.33,1.22,.36),.05,'#7f8890')}ball(q(0,.7,-.8),.05,hot('#ff2a1a',1.2),E)}
xe(-3.6,-14.2,.5,'#b3242a');xe(-3.4,-15.4,.6,'#2c4a86');xe(-3.6,-3.6,2.7,'#b3242a')
// bảng di sản
{const m=new T.Mesh(new T.PlaneGeometry(1.7,1.05),new T.MeshStandardMaterial({side:2,map:tex(680,420,(c,w,h)=>{c.fillStyle='#1d2f7c';c.fillRect(0,0,w,h);c.strokeStyle='#e8e6da';c.lineWidth=8;c.strokeRect(10,10,w-20,h-20);c.textAlign='center';c.fillStyle='#ffb09a';c.font='bold 62px "Noto Serif"';c.fillText('THÔNG TIN',w/2,95);c.fillStyle='#ffe25a';c.font='bold 31px "Noto Sans"';c.fillText('DI SẢN VĂN HÓA PHI VẬT THỂ QUỐC GIA',w/2,170);c.fillText('Lễ hội Thái bình xướng ca',w/2,225)})}));m.position.set(4.45,1.35,-19.2);m.rotation.y=-.75;sc.add(m);for(const s of[-.7,.7])limb(V(4.45+s*.73,0,-19.25+s*.68),V(4.45+s*.73,1.9,-19.25+s*.68),.03,.03,'#8d9196')}
// --- mặt nước và mặt đường ướt ---
const noise=`float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}`
const guong=(w,d,x,y,z,frag,tr)=>{const r=new Reflector(new T.PlaneGeometry(w,d),{textureWidth:W,textureHeight:H,clipBias:.002});r.material.vertexShader=r.material.vertexShader.replace('varying vec4 vUv;','varying vec4 vUv;varying vec3 vW;').replace('vUv = textureMatrix','vW=(modelMatrix*vec4(position,1.)).xyz;vUv = textureMatrix');r.material.fragmentShader=`uniform vec3 color;uniform sampler2D tDiffuse;varying vec4 vUv;varying vec3 vW;${noise}void main(){${frag}\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}`;r.material.transparent=!!tr;r.material.depthWrite=!tr;if(tr)r.material.blending=T.AdditiveBlending;r.rotation.x=-PI/2;r.position.set(x,y,z);sc.add(r);return r}
guong(12,130,10.8,WY,-50,`vec2 p=vW.xz;vec2 w=vec2(n(p*vec2(2.2,.9))-.5,n(p*vec2(1.6,3.4)+7.)-.5)+.5*vec2(n(p*7.)-.5,n(p*vec2(5.,9.))-.5);float dd=clamp(8./distance(cameraPosition,vW),.12,1.);vec4 u=vUv;u.xy+=w*vec2(.016,.05)*dd*u.w;vec3 c=vec3(0);for(int i=-3;i<=3;i++)c+=texture2DProj(tDiffuse,u+vec4(0,float(i)*.004*u.w,0,0)).rgb;c/=7.;vec3 v=normalize(cameraPosition-vW);float f=.32+.68*pow(1.-max(v.y,0.),3.);gl_FragColor=vec4(c*f*.95+vec3(.004,.012,.012),1.);`)
guong(6.2,75,-.1,.012,-28,`vec2 p=vW.xz;float wet=smoothstep(.42,.72,n(p*.8)*.65+n(p*2.6)*.35);vec2 w=vec2(n(p*14.)-.5,n(p*vec2(13.,17.)+3.)-.5);vec4 u=vUv;u.xy+=w*vec2(.012,.03)*u.w;vec3 c=vec3(0);for(int i=-4;i<=4;i++)c+=texture2DProj(tDiffuse,u+vec4(0,float(i)*.009*u.w,0,0)).rgb;c/=9.;vec3 v=normalize(cameraPosition-vW);float f=.05+.6*pow(1.-max(v.y,0.),4.);gl_FragColor=vec4(min(c,vec3(1.5))*f*mix(.35,1.,wet),1.);`,1)
// --- ánh sáng ---
sc.add(new T.HemisphereLight(0x5a78b8,0x2a2420,.62));const dl=new T.DirectionalLight(0x8fa8e8,.35);dl.position.set(20,30,20);sc.add(dl)
pl(-3.2,3.6,GZ+1.6,0xffc890,34,15);pl(-3.2,3.6,GZ-3.4,0xffc890,26,14);pl(-13.6,3.2,GZ,0xffa050,46,16);pl(-.2,3.0,-.9,0xff7a45,20,12);pl(.2,3.4,-12.9,0xff6a3a,26,14);pl(.2,3.4,-22.1,0xff7a45,30,18);pl(.2,3.4,-36.5,0xff7a45,34,22)
pl(-2.6,3.4,1.2,0xffc890,30,12);pl(3,6,-15,0xffe2b0,16,13);pl(RX-1.6,1.8,BZ+6.5,0x3cff6a,24,13);pl(RX-1.6,1.8,BZ-6.5,0xffbd30,26,13);pl(RX-1.4,1.8,BZ,0xff3a24,20,10);pl(RX+4,2,BZ+3,0x6aff80,14,12);pl(RX+4,2,BZ-6,0xffc040,16,12);pl(-3.6,2,-25,0xffc27a,16,10)
// trời chạng vạng
sc.add(new T.Mesh(new T.SphereGeometry(700,32,24),new T.ShaderMaterial({side:1,depthWrite:false,fog:false,vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec3 p;${noise}void main(){float h=max(p.y,0.);vec3 c=mix(vec3(.05,.052,.085),vec3(.006,.013,.042),smoothstep(0.,.55,h));c+=vec3(.10,.035,.012)*exp(-h*9.);vec2 q=p.xz/(h+.25);float m=n(q*2.)*.55+n(q*4.3)*.3+n(q*9.)*.15;c*=.75+.6*smoothstep(.35,.75,m);gl_FragColor=vec4(c,1.);}`})))
const mS=new T.Mesh(mergeGeometries(S),new T.MeshStandardMaterial({vertexColors:true,roughness:.82,side:2}));sc.add(mS)
sc.add(new T.Mesh(mergeGeometries(E),new T.MeshBasicMaterial({vertexColors:true,side:2})))
{const m=new T.InstancedMesh(new T.IcosahedronGeometry(1,1),new T.MeshBasicMaterial(),led.length),q=new T.Quaternion(),M=new T.Matrix4();led.forEach((l,i)=>{m.setMatrixAt(i,M.compose(l[0],q,V(l[2],l[2],l[2])));m.setColorAt(i,l[1])});m.frustumCulled=false;sc.add(m)}
const comp=new EffectComposer(ren,new T.WebGLRenderTarget(W,H,{type:T.HalfFloatType,samples:4}));comp.addPass(new RenderPass(sc,cam));comp.addPass(new UnrealBloomPass(new T.Vector2(W/2,H/2),.42,.6,.95));comp.addPass(new OutputPass());comp.render()
document.title='xong led='+led.length+' la='+la.length
