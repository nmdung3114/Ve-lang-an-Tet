// Ván ô ăn quan ngoài sân: sỏi rải từng viên, chạm ô rồi chọn hướng. Luật ở c9_quan_luat.js
import*as D from'./main.js'
import{Khoi,dungKhoi,mMin,mBong,tayMinh,kep,em}from'./c3_chung.js'
import*as L from'./c9_quan_luat.js'
import{banQuan,tamO,O}from'./c9_nha.js'
const{T,PI,V,tex}=D,SO=76
export const taoQuan=(x)=>{const{k,K,kt}=x,B=new T.Group();B.visible=false;x.G.add(B);B.add(banQuan())
// ----- sỏi
const gS=(()=>{const g=new T.SphereGeometry(1,10,7),P=g.attributes.position;for(let i=0;i<P.count;i++){const a=P.getX(i),b=P.getY(i),c=P.getZ(i),q=1+.1*Math.sin(a*3+c*2)+.07*Math.cos(b*4+a*2);P.setXYZ(i,a*q,b*q,c*q)}g.computeVertexNormals();return g})(),mS=new T.MeshStandardMaterial({roughness:.55}),soi=new T.InstancedMesh(gS,mS,SO+2);soi.castShadow=true;soi.receiveShadow=true;soi.frustumCulled=false;B.add(soi)
const MAU=['#f1ece0','#d9d4c8','#5f6468','#f6f0e2','#7a4a34','#ffffff','#4f5f6c','#e2dccd'].map(c=>new T.Color(c));for(let i=0;i<SO;i++)soi.setColorAt(i,MAU[(i*5+(i>>2))%8]);soi.setColorAt(SO,new T.Color('#c8452f'));soi.setColorAt(SO+1,new T.Color('#3f6f9a'))
const S=Array.from({length:SO+2},(_,i)=>({p:V(0,0,0),a:V(0,0,0),b:V(0,0,0),t:1,T:1,h:0,r:i*1.7,z:i<SO?0.0175+.0035*((i*7)%5)/4:.045,cam:-1}))
const cho=(o,n)=>{const c=tamO(o),q=L.laQuan(o),r=q?.045+.026*Math.sqrt(n):.027*Math.sqrt(n+.25),a=n*2.4+o,R=Math.min(r,q?.12:.098);return V(c.x+(q?-Math.sign(c.x)*.035:0)+R*Math.cos(a),.011+(n>11?.017:0)+(n>24?.016:0),c.z+R*Math.sin(a)*(q?1.25:1))},choQ=o=>{const c=tamO(o);return V(c.x+Math.sign(c.x)*.035,.034,c.z)}
const DONG=[V(-.86,0,.44),V(.86,0,-.46)],choD=(p,n)=>{const a=n*2.4,r=.025*Math.sqrt(n+.2);return V(DONG[p].x+r*1.5*Math.cos(a),.011+.014*(n%3===2?1:0),DONG[p].z+r*Math.sin(a))}
let b=null,o=[],an=[[],[]],oq=[],hd=[],da=[0,0]
const bay=(i,q,T=.2,h=.06)=>{const s=S[i];s.a.copy(s.p);s.b.copy(q);s.t=0;s.T=T;s.h=h;s.cam=-1}
const bay0=(i,q)=>{const s=S[i];s.p.copy(q);s.t=1;s.cam=-1}
// xếp sỏi đúng theo bàn
const xep=()=>{o=Array.from({length:12},()=>[]);an=[[],[]];oq=[];let n=0;for(let i=0;i<12;i++)for(let j=0;j<b.d[i];j++){bay0(n,cho(i,j));o[i].push(n++)}for(const p of[0,1])for(let j=0;j<b.dan[p]&&n<SO;j++){bay0(n,choD(p,j));an[p].push(n++)}for(;n<SO;n++)bay0(n,V(0,-1,0));let q=0;for(const i of[0,6]){if(b.q[i])oq[i]=SO+q,bay0(SO+q,choQ(i));q++}let e=0;for(const p of[0,1])for(let j=0;j<b.quan[p];j++){while(oq[0]===SO+e||oq[6]===SO+e)e++;bay0(SO+e,V(DONG[p].x+(p?.2:-.2)*(j?-1:1),.034,DONG[p].z));e++}hd=[...b.d];da=[L.diem(b,0),L.diem(b,1)];ghiSo()}
// ----- số đếm
const so={},vatSo=n=>so[n]||(so[n]=new T.SpriteMaterial({depthTest:false,transparent:true,map:tex(64,64,c=>{c.clearRect(0,0,64,64);c.font='800 '+(String(n).length>2?30:38)+'px "Noto Sans",system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle';c.lineWidth=9;c.strokeStyle='rgba(30,12,6,.85)';c.strokeText(n,32,34);c.fillStyle='#ffe9b8';c.fillText(n,32,34)})})),NH=Array.from({length:14},(_,i)=>{const s=new T.Sprite(vatSo(0));s.scale.setScalar(i>11?.15:.105);s.renderOrder=9;const c=i<12?tamO(i):DONG[i-12];if(i<12)s.position.set(c.x+(L.laQuan(i)?Math.sign(c.x)*.2:-.1),.03,c.z+(L.laQuan(i)?0:i<6?.095:-.095));else s.position.set(c.x+(i===12?.24:-.24),.04,c.z);B.add(s);return s})
const ghiSo=()=>{for(let i=0;i<12;i++){NH[i].material=vatSo(hd[i]);NH[i].visible=hd[i]>0}for(const p of[0,1]){NH[12+p].material=vatSo(da[p]);NH[12+p].visible=da[p]!==0}}
// ----- ô chọn được, mũi tên hướng
const oM=new T.MeshBasicMaterial({color:'#ffd25a',transparent:true,opacity:.3,depthWrite:false}),oC=[1,2,3,4,5].map(i=>{const m=new T.Mesh(new T.PlaneGeometry(O*.94,O*.94).rotateX(-PI/2),oM.clone());m.position.copy(tamO(i)).y=.009;m.renderOrder=2;B.add(m);return m})
const ten=[-1,1].map(s=>{const q=new T.Shape();[[0,.03],[.075,.03],[.075,.07],[.15,0],[.075,-.07],[.075,-.03],[0,-.03]].forEach(([a,c],i)=>i?q.lineTo(a*s,c):q.moveTo(a*s,c));const m=new T.Mesh(new T.ShapeGeometry(q).rotateX(-PI/2),new T.MeshBasicMaterial({color:'#ffcf4a',side:2,depthTest:false,transparent:true}));m.renderOrder=8;m.visible=false;B.add(m);return m})
// ----- tay bạn nhỏ: vươn từ vai tới ô
let tb=null;const H=V(0,.2,.6),HD=V(0,.2,.6);let ai=-1,hien=0,chon=-1,lang=0,huong=0,luotMinh=false
const voi=(q,p,vai)=>{const d=p.clone().sub(vai),l=d.length();d.multiplyScalar(1/l);q.quaternion.setFromUnitVectors(V(0,-1,0),d);const z=l/.62;q.scale.set(1.0,z,1.0);q.position.copy(vai).addScaledVector(d,.32*z)}
// ----- chạm vào bàn
const W=V(0,0,0),man=p=>{W.copy(p);B.localToWorld(W);W.project(k.cam);return[(W.x+1)/2*innerWidth,(1-W.y)/2*innerHeight]}
const cham=e=>{if(!luotMinh||!B.visible)return;const X=e.clientX,Y=e.clientY,xa=p=>{const[a,c]=man(p);return Math.hypot(a-X,c-Y)};if(chon>0){for(const i of[0,1]){const p=ten[i].position.clone();p.x+=(i?1:-1)*.08;if(xa(p)<innerWidth*.04+8){huong=i?1:-1;return}}}
 let g=-1,m=innerWidth*.075;for(const i of[1,2,3,4,5]){const l=xa(tamO(i));if(l<m&&b.d[i]>0){m=l;g=i}}if(g>0)datChon(g)}
const datChon=i=>{chon=i;kt.keng(700,.04,.09);k.viec('');k.noi('Rải sang bên nào?',60);k.haiNut('Rải trái','Rải phải',(ben,xuong)=>{if(xuong)huong=ben})}
k.ren.domElement.addEventListener('pointerdown',cham)
const click=v=>{kt.keng(1500+Math.random()*900,.035*v,.05,0,'triangle');kt.xi(2600,3,.03,.05*v)}
// diễn một nước
function*dien(p,ds){ai=p;hien=0;const v=p?x.be():null,tha=ds.filter(e=>e.k==='tha').length,g=kep(6/tha,.085,.27);let cam=[];HD.copy(tamO(ds[0].o)).y=.2;H.copy(p?V(0,.35,-.5):V(.3,.25,.75));K.dan(.25,u=>{hien=u})
 for(const e of ds){if(e.k==='boc'){HD.copy(tamO(e.o)).y=.075;yield Math.max(.16,g);cam=o[e.o];o[e.o]=[];hd[e.o]=0;ghiSo();cam.forEach((i,j)=>{S[i].cam=j;S[i].t=1});kt.xi(1900,2,.09,.05);HD.y=.17;yield Math.max(.12,g*.8)}
  else if(e.k==='tha'){HD.copy(tamO(e.o)).y=.13;yield g;const i=cam.pop();bay(i,cho(e.o,o[e.o].length),Math.min(.13,g),.0);o[e.o].push(i);hd[e.o]++;ghiSo();click(1)}
  else if(e.k==='an'){HD.copy(tamO(e.o)).y=.05;yield .22;kt.keng(180,.12,.12,0,'triangle');yield .12;const l=o[e.o];o[e.o]=[];l.forEach((i,j)=>{bay(i,choD(p,an[p].length),.42+j*.02,.22);an[p].push(i)});if(e.q){bay(oq[e.o],V(DONG[p].x+(p?.2:-.2)*(b.quan[p]>1&&da[p]>=10?-1:1),.034,DONG[p].z),.6,.3);oq[e.o]=undefined;kt.keng(660,.05,.5);kt.keng(880,.05,.6,.12)}hd[e.o]=0;da[p]+=e.n+e.q*L.QUAN;ghiSo();const t=e.n+e.q*L.QUAN;yield .5;click(1.6);if(t>=6)x.reo(p,t,e.q)}}
 K.dan(.25,u=>{hien=1-u});yield .28;ai=-1}
return{B,hien(q,b0){b=b0?L.chep(b0):L.moi();B.position.copy(q);B.visible=true;xep();chon=-1;huong=0;luotMinh=false;ai=-1;hien=0},an(){B.visible=false;luotMinh=false;ai=-1;chon=-1;if(tb)tb.visible=false},get b(){return b},
 get dangRai(){return ai},dongTay:()=>B.localToWorld(HD.clone()),
 // chơi tới hết quan hoặc tới khi nghỉ; trả về [điểm mình, điểm bạn]
 *choi(){let dem=0,nghi=false;while(!L.het(b)&&!nghi){const p=b.luot;if(L.canGieo(b)){L.gieo(b);k.noi(p?'Tí hết sỏi bên mình, bỏ mỗi ô một viên.':'Hết sỏi bên mình, bỏ mỗi ô một viên.',3);for(const i of L.cua(p)){const j=an[p].length?an[p].pop():S.findIndex((s,n)=>n<SO&&s.p.y<-.5);if(j<0)continue;bay(j,cho(i,0),.35,.2);o[i].push(j);hd[i]=1}da[p]-=5;ghiSo();yield 1.2}
  let m;if(!p){luotMinh=true;chon=-1;huong=0;if(dem===0)k.noi('Chạm một ô có sỏi ở hàng bên mình.',60);else k.noi('Đến lượt mình.',3);if(dem>1)k.viec('Nghỉ chơi',()=>{nghi=true});yield()=>nghi||(chon>0&&huong);luotMinh=false;k.haiNut(null);k.viec('');k.noi('');if(nghi){chon=-1;break}m=[chon,huong];chon=-1;x.moc(L.chep(b))}
  else{yield .5;x.nghiNgoi();yield .9;m=L.mayDi(b,.55)}
  const ds=L.diNuoc(b,...m);yield*dien(p,ds);dem++;yield .25}
  if(L.het(b))k.noi('Hết quan, tàn dân, thu quân, bán ruộng!',4);else k.noi('Nghỉ tay, đếm sỏi nào.',3);yield 1
  const ds=L.thuQuan(b);for(const e of ds){const l=o[e.o];o[e.o]=[];l.forEach((i,j)=>{bay(i,choD(e.p,an[e.p].length),.4+j*.015,.18);an[e.p].push(i)});hd[e.o]=0;da[e.p]+=e.n;ghiSo();yield .22;click(1.3)}yield 1.1;return[L.diem(b,0),L.diem(b,1)]},
 buoc(dt,t){if(!B.visible)return;const M=new T.Matrix4(),Q=new T.Quaternion(),E=new T.Euler();H.lerp(HD,Math.min(1,dt*17))
  S.forEach((s,i)=>{if(s.cam>=0){const a=s.cam*2.4,r=.013*Math.sqrt(s.cam);s.p.set(H.x+r*Math.cos(a),H.y-.035-.006*(s.cam%3),H.z+r*Math.sin(a)-.02)}else if(s.t<1){s.t=Math.min(1,s.t+dt/s.T);const u=s.h?em(s.t):s.t*s.t;s.p.lerpVectors(s.a,s.b,u);s.p.y+=s.h*4*s.t*(1-s.t)}E.set(0,s.r,0);soi.setMatrixAt(i,M.compose(s.p,Q.setFromEuler(E),V(s.z*1.25,s.z*.72,s.z)))});soi.instanceMatrix.needsUpdate=true
  oC.forEach((m,i)=>{const c=luotMinh&&b.d[i+1]>0;m.visible=c;m.material.opacity=chon===i+1?.62:chon>0?.1:.2+.14*Math.sin(t*4+i*.5)});for(const i of[0,1]){ten[i].visible=luotMinh&&chon>0;if(chon>0){const c=tamO(chon);ten[i].position.set(c.x+(i?.06:-.06)+(i?1:-1)*.018*Math.sin(t*6),.03,O*1.32)}}
  // tay đang rải
  const P=x.be();if(P){P.t[1].a.visible=P.t[1].b.visible=!(ai===1)}if(!tb&&P){tb=tayMinh(P.o.ao,P.o.da);B.add(tb);tb.t[0].visible=false}if(tb)tb.visible=ai===1&&hien>.03
  if(ai===1&&P){const vai=B.worldToLocal(P.than.localToWorld(V(.19,.44,.02)));voi(tb.t[1],V(H.x,H.y+.05,H.z-.02).lerp(vai.clone().add(V(0,-.2,.2)),1-hien),vai)}
  if(ai===0){const p=V(H.x+.015,H.y+.03-.35*(1-hien),H.z+.03+.4*(1-hien)).add(B.position);x.tayMinh(p,V(.2+.12*H.x,.2,.58))}}}}
