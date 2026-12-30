import*as D from'./main.js'
import{Gom,dungMi,dungMiengMo,CHO_MIENG,dungBanTay}from'./hinh_nguoi.js'
import{dungThan,dungTay,dungChan,dungHong,dungKhan,dungTui,dungDauDu,dungTapDe,VAI}from'./quan_ao.js'
import{theoLoc,coLoc,hinhVong}from'./loc.js'
const{T,PI,V,mergeGeometries}=D
// Đồ dùng chung của chương 3 và 4: dựng khối mịn, người có khớp, kịch bản, quầng sáng, tiếng động
export const kep=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),em=t=>t*t*(3-2*t),tron=(a,b,t)=>a+(b-a)*t,goc=a=>Math.atan2(Math.sin(a),Math.cos(a))
const mauCua=c=>c.isColor?c:new T.Color(c)
// ===== gom khối giữ pháp tuyến mịn =====
export class Khoi{
 constructor(){this.g=[]}
 them(g,c){g=g.index?g:(g.setIndex([...Array(g.attributes.position.count).keys()]),g);const n=g.attributes.position.count,P=g.attributes.position,a=new Float32Array(n*3),f=typeof c==='function'?c:null,q=f?null:mauCua(c);for(let i=0;i<n;i++){const m=f?mauCua(f(P.getX(i),P.getY(i),P.getZ(i))):q;a[i*3]=m.r;a[i*3+1]=m.g;a[i*3+2]=m.b}g.setAttribute('color',new T.BufferAttribute(a,3));g.deleteAttribute('uv');this.g.push(g);return this}
 // khối tròn: tâm, bán kính, màu, tỉ lệ
 o(x,y,z,r,c,s=[1,1,1],n=12,rot){const g=new T.SphereGeometry(r,n,Math.max(5,n*.7|0)).scale(...s);if(rot)g.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(...rot)));return this.them(g.translate(x,y,z),c)}
 // ống thuôn từ a tới b
 ong(a,b,r1,r2,c,n=9,ho=false){const A=V(...a),d=V(...b).sub(A),l=d.length(),g=new T.CylinderGeometry(r2,r1,l,n,1,ho).translate(0,l/2,0);g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),d.normalize()));return this.them(g.translate(A.x,A.y,A.z),c)}
 hop(w,h,d,x,y,z,c,rot){const g=new T.BoxGeometry(w,h,d);if(rot)g.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(...rot)));return this.them(g.translate(x,y,z),c)}
 // tiện tròn: P=[[r,y],...]
 tien(P,x,y,z,c,n=16,s=[1,1,1]){return this.them(new T.LatheGeometry(P.map(p=>new T.Vector2(...p)),n).scale(...s).translate(x,y,z),c)}
 day(P,r,c,n=16,m=5){return this.them(new T.TubeGeometry(new T.CatmullRomCurve3(P.map(p=>p.isVector3?p:V(...p))),n,r,m),c)}
 vong(R,r,x,y,z,c,rot,n=18,s=[1,1,1]){const g=new T.TorusGeometry(R,r,6,n).scale(...s);if(rot)g.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(...rot)));return this.them(g.translate(x,y,z),c)}
 gop(){const g=mergeGeometries(this.g);this.g=[];return g}
}
export const mMin=new T.MeshStandardMaterial({vertexColors:true,roughness:.82,side:2}),mBong=new T.MeshStandardMaterial({vertexColors:true,roughness:.32,metalness:.12,side:2})
export const dungKhoi=(f,m=mMin,bong=true)=>{const k=new Khoi();f(k);const o=new T.Mesh(k.gop(),m);o.castShadow=bong;o.receiveShadow=true;return o}
const mBongDat=new T.MeshBasicMaterial({map:D.tex(64,64,c=>{const g=c.createRadialGradient(32,32,2,32,32,31);g.addColorStop(0,'rgba(0,0,0,.62)');g.addColorStop(.5,'rgba(0,0,0,.3)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(0,0,64,64)}),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}),gBong=new T.PlaneGeometry(1,1).rotateX(-PI/2)
export const bongDat=(x,y,z,w,d=w)=>{const m=new T.Mesh(gBong,mBongDat);m.position.set(x,y,z);m.scale.set(w,1,d);m.renderOrder=2;return m}
// ===== người có khớp: chân theo tư thế, thân, đầu, hai tay với tới được =====
const HONG={dung:.92,ghe:.5,thap:.3,bet:.12},QU=V(0,-1,0),l1=.275,l2=.255,CO_TAY=.232
const sangMau=c=>{const m=mauCua(c);return m.r*.3+m.g*.6+m.b*.1}
// đổi mô tả cũ {ao:'màu',quan,kieu,co,phao,tapde,khan,khanDau,mu,nhan,...} sang bộ đồ của quan_ao.js; muốn chọn thẳng thì ghi kieuAo, kieuQuan, kieuGiay
let sttNguoi=0
export const doiDo=o=>{
 const cu=o.kieu||'ngan',nu=o.nu??(['dai','buoc','hai','bui','khan'].includes(cu)?1:0),tre=(o.k||1)<.78,gia=!!o.nhan&&(o.toc?sangMau(o.toc)>.3:false),n=[...String(o.ao||'')].reduce((a,c)=>a*31+c.charCodeAt(0)|0,7)>>>0,lay=a=>a[n%a.length]
 const r={...o,nu,mau:o.ao||'#35507a',phu:o.vien,tuoi:tre?0:gia?3:o.nhan?2:1,mat:(n%200)/100-1,cuoi:.55}
 r.ao=o.kieuAo||(o.phao?'phao':o.co==='len'?(gia?'bong':'lencao'):o.tapde?'len':o.khoa===0?(gia?'bong':tre?'len':nu?'da':'len'):tre?lay(['khoac','hoodie']):nu?lay(['khoac','len','da']):gia?lay(['bodoi','khoac']):lay(['khoac','khoac','caro','khoac','hoodie']))
 if(o.co==='coc'&&!o.kieuAo&&!o.phao)r.ao=gia?'nau':'bodoi'
 r.kieu={ngan:lay(['ngan','re']),dai:'dai',buoc:'duoi',hai:'hai',bui:'bui',khan:'bui',hoi:'hoi'}[cu]||cu
 // đầu cạo trọc: tóc cùng màu da
 if(o.toc&&cu==='ngan'){const a=mauCua(o.toc),b=mauCua(o.da);if(Math.abs(a.r-b.r)+Math.abs(a.g-b.g)+Math.abs(a.b-b.b)<.12)r.kieu='trong'}
 if(cu==='khan'){r.mu='van';r.mauMu=o.khanDau||'#3a2433'}
 r.khan=o.co==='khan'?'len':0;r.mauKhan=o.khan||'#b8332c'
 r.kieuQuan=o.kieuQuan||(nu?(gia?'lua':tre?'thethao':'au'):tre?'thethao':gia?'kaki':lay(['au','bo','au']));if(r.kieuQuan==='thethao'&&!o.socQuan)r.socQuan=o.quan||'#2b3142'
 r.kieuGiay=o.kieuGiay||(tre?'thethao':gia?'le':nu?'haigom':'da');r.giay=o.giay||(tre?'#e6e2d8':gia?'#4a3a30':nu?'#5a2a30':'#3a2f2a')
 if(o.rau&&o.rauDai===undefined)r.rauDai=.055
 return r}
export const dungG=f=>{const g=new Gom();f(g);return g.khuon()}
// chân theo tư thế
export const chanDang=(tu,o)=>dungG(g=>{
 const x=o.nu?.08:.083,B={dung:[[.096,.5,.022],[.108,.073,-.022]],ghe:[[.12,.5,.4],[.12,.073,.42]],thap:[[.15,.44,.34],[.14,.073,.3]],bet:[[.36,.13,.25],[-.08,.08,.38]]}[tu],h=HONG[tu],nu=o.nu&&tu!=='bet'?.86:1
 for(const s of[-1,1]){const q=B[1],lui=tu==='bet'?(s>0?.03:-.03):0;dungChan(g,o,s,[[s*x,h-(tu==='dung'?0:.0),-.012],[s*B[0][0]*nu,B[0][1],B[0][2]],[s*q[0]*nu,q[1],q[2]+lui]],o.ct,tu==='bet'?{khongGiay:1}:{});if(tu==='bet')g.cau([s*q[0]-s*.045,q[1]-.012,q[2]+lui+.012],.05,o.tat||'#d8d2c4',[1.9,.8,1],10)}
 g.trong(new T.Matrix4().makeTranslation(0,h,0),()=>dungHong(g,o,o.ct,{ngoi:tu!=='dung'}))})
export const thanDang=(o,p)=>dungG(g=>{const t=dungThan(g,{...o,khongTa:1,tapde:0},o.ct);dungKhan(g,o,t,o.ct);dungTui(g,o,t,o.ct);if(p)p.dangThan=t})
const yemDang=o=>dungG(g=>{const t=dungThan(new Gom(),{...o,khongTa:1},0);dungTapDe(g,o,o.ct,{...t,ngoi:0})})
export const dauDang=(o,p)=>dungG(g=>{p.H=dungDauDu(g,o,o.ct)})
const DAY=[[0,l1+0,0],[0,0,0],[0,-CO_TAY,0]]
export const tayTren=o=>dungG(g=>dungTay(g,o,[[0,0,0],[0,-l1,0],[0,-l1-CO_TAY,0]],o.ct,{s:1,doan:[0,1]}))
export const tayDuoi=(o,s)=>dungG(g=>dungTay(g,o,DAY,o.ct,{s,doan:[1,1.93],khongBan:1}))
export const banDang=(o,s,co)=>dungG(g=>g.trong(new T.Matrix4().makeTranslation(0,-CO_TAY-.004,0),()=>dungBanTay(g,s,{...o,to:o.tuoi===0?1:o.nu?.92:1,co,cai:co>.7?.85:.35},o.ct)))
// hai chân bước rời khớp cho người đi lại trong chương: p.cd=[trái,phải,mông], mỗi chân có .g là cẳng
export const chanBuoc=p=>{
 const o=p.o2,m=f=>{const x=new T.Mesh(dungG(f),mMin);x.castShadow=true;return x},chan=(g,s,a,b)=>dungChan(g,o,s,[[0,a,0],[0,b,0],[0,b-.43,0]],o.ct,{doan:a?0:1})
 p.cd=[-1,1].map(s=>{const a=new T.Group(),b=new T.Group();a.position.set(s*.09,.92,-.01);a.add(m(g=>dungChan(g,o,s,[[0,0,0],[0,-.42,0],[0,-.847,0]],o.ct,{doan:[0,1]})));b.position.y=-.42;b.add(m(g=>dungChan(g,o,s,[[0,.42,0],[0,0,0],[0,-.427,0]],o.ct,{doan:[1,2]})));a.add(b);a.g=b;p.g.add(a);return a})
 const h=m(g=>g.trong(new T.Matrix4().makeTranslation(0,.92,0),()=>dungHong(g,o,o.ct)));p.g.add(h);p.cd.push(h)}
export class Nguoi{
 constructor(o={}){this.o=o={da:'#dba67e',...o};const o2=this.o2=doiDo(o);o2.ct=o.ct??2;this.k=o.k||1;const g=this.g=new T.Group();g.scale.setScalar(this.k);g.userData.ng=this;const m=x=>{const q=new T.Mesh(x,mMin);q.castShadow=true;return q}
  this.than=new T.Group();g.add(this.than);this.ngucM=m(thanDang(o2,this));this.than.add(this.ngucM);if(o.tapde){this.yem=m(yemDang(o2));this.than.add(this.yem)}this.dau=new T.Group();this.dau.position.set(0,.562,.012);const d=m(dauDang(o2,this));d.position.y=.125;d.scale.setScalar(1.095);const s=o.dauTo||1;this.dau.scale.setScalar(s);this.dau.add(d);this.than.add(this.dau)
  const c=CHO_MIENG(this.H);this.mieng=m(dungG(g=>dungMiengMo(g,o2,this.H)));this.mieng.position.set(0,.125+c[1]*1.095,c[2]*1.095+.0012);this.mieng.castShadow=false;this.mieng.visible=false;this.dau.add(this.mieng)
  this.mi=m(dungG(g=>dungMi(g,o2,this.H,o2.ct)));this.mi.position.y=.125;this.mi.scale.setScalar(1.095);this.mi.castShadow=false;this.mi.visible=false;this.dau.add(this.mi)
  const v=VAI(o2);this.bong=bongDat(0,.012,.08,.95);g.add(this.bong);this.t=[-1,1].map(s=>{const a=m(tayTren(o2)),b=m(tayDuoi(o2,s)),mo=m(banDang(o2,s,.3));b.add(mo);this.than.add(a,b);a.position.set(s*(v-.013),.443,0);return{s,a,b,mo,n0:1,kep:0,p:V(s*.24,-.04,.06),d:V(s*.24,-.04,.06)}});this.ch={};this.xoay=0;this.q=0;this.cui=0;this.cu=0;this.nhinDi=null;this.ty=this.tx=0;this.noiT=0;this.lac=Math.random()*9;this.f=1;this.nhay=0;this.tuThe(o.tu||'dung')}
 // nắm tay i (0 trái, 1 phải); để null thì tự nắm khi trong tay có đồ
 nam(i,x=true){this.t[i].giu=x;return this}
 nhinTay(q){let x=q.giu;if(x===undefined||x===null){x=false;for(const c of q.b.children)if(c!==q.mo&&c!==q.dong&&c.visible){x=true;break}}if(x===q.kep)return;q.kep=x;if(x&&!q.dong){q.dong=new T.Mesh(banDang(this.o2,q.s,1.05),mMin);q.dong.castShadow=true;q.b.add(q.dong)}q.mo.visible=!x;if(q.dong)q.dong.visible=x}
 // đổi tư thế: dung, ghe (ghế cao), thap (ghế con), bet (xếp bằng)
 tuThe(t,cao=0){this.tu=t;for(const k in this.ch)this.ch[k].visible=false;if(!this.ch[t]){const q=this.ch[t]=new T.Mesh(chanDang(t,this.o2),mMin);q.castShadow=true;this.g.add(q)}this.ch[t].visible=true;this.h=HONG[t];this.bong.scale.set(t==='bet'?1.25:.95,1,t==='bet'?1.15:t==='dung'?.8:1.15);this.bong.position.z=t==='dung'?.04:.16;this.than.position.y=this.h;this.nghi();for(const q of this.t)q.p.copy(q.d);return this}
 nghi(){for(const q of this.t){if(this.tu==='dung')q.d.set(q.s*(VAI(this.o2)+.045),-.085,.035);else if(this.tu==='bet')q.d.set(q.s*.25,.06,.3);else q.d.set(q.s*.15,.09,.35)}return this}
 // đặt chỗ: toạ độ cha, hướng mặt
 dat(x,y,z,ry=0){this.g.position.set(x,y,z);this.g.rotation.y=this.q=this.xoay=ry;return this}
 tay(i,x,y,z){this.t[i].d.set(x,y,z);return this}
 // tay với tới điểm trong thế giới
 voi(i,p){this.than.updateWorldMatrix(true,false);this.than.worldToLocal(this.t[i].d.copy(p));return this}
 huongToi(p){const w=V(0,0,0);this.g.getWorldPosition(w);let r=Math.atan2(p.x-w.x,p.z-w.z);if(this.g.parent){const e=new T.Euler().setFromQuaternion(this.g.parent.getWorldQuaternion(new T.Quaternion()),'YXZ');r-=e.y}this.xoay=r;return this}
 noi(g){this.noiT=g}
 cong(p){this.dau.getWorldPosition(p);return p}
 buoc(dt,gio){const e=Math.min(1,dt*7),t=gio+this.lac;this.q+=goc(this.xoay-this.q)*Math.min(1,dt*4.5);this.g.rotation.y=this.q
  this.cu+=(this.cui-this.cu)*Math.min(1,dt*4);this.than.rotation.x=this.cu+Math.sin(t*1.5)*.012;this.than.rotation.z=Math.sin(t*.63)*.014;this.than.position.y=this.h+Math.sin(t*1.5)*.003;this.ngucM.scale.set(1+.005*Math.sin(t*1.5),1,1+.012*Math.sin(t*1.5))
  let y=Math.sin(t*.37)*.12,x=0;if(this.nhinDi){const w=V(0,0,0);this.dau.getWorldPosition(w);const d=this.nhinDi.clone().sub(w);const u=this.than.getWorldQuaternion(new T.Quaternion()).invert();d.applyQuaternion(u);y=kep(Math.atan2(d.x,d.z),-1.15,1.15);x=kep(-Math.atan2(d.y,Math.hypot(d.x,d.z)),-.7,.6)}
  this.ty+=(y-this.ty)*Math.min(1,dt*5);this.tx+=(x-this.tx)*Math.min(1,dt*5);const n=this.noiT>0;this.dau.rotation.set(this.tx+(n?Math.sin(t*6.1)*.035:Math.sin(t*.8)*.015),this.ty,n?Math.sin(t*3.3)*.04:Math.sin(t*.5)*.02,'YXZ')
  this.noiT-=dt;const h=n?.35+.65*Math.abs(Math.sin(t*9.3)*Math.sin(t*5.7+1)):.0;this.mieng.scale.set(1.02-.12*h,Math.max(.16,h),1);this.mieng.visible=n
  this.nhay-=dt;if(this.nhay<-.12)this.nhay=1.6+Math.random()*3.4;this.mi.visible=this.nhay<0
  for(const q of this.t){this.nhinTay(q);q.p.lerp(q.d,e);const S=q.a.position,d=q.p.clone().sub(S);let l=d.length();if(l<.12){d.set(q.s*.05,-.1,.1);l=d.length()}const L=Math.min(l,l1+l2-.004);d.multiplyScalar(1/l);const c=(l1*l1+L*L-l2*l2)/(2*l1*L),h=l1*Math.sqrt(Math.max(0,1-c*c));const P=V(q.s*(this.tu==='dung'?.2:.42),-.6,-.7);P.addScaledVector(d,-P.dot(d)).normalize();const E=d.clone().multiplyScalar(l1*c).addScaledVector(P,h);q.a.quaternion.setFromUnitVectors(QU,E.clone().normalize());q.b.position.copy(S).add(E);q.b.quaternion.setFromUnitVectors(QU,d.multiplyScalar(L).sub(E).normalize())}}
 banTay(i,p){const q=this.t[i];q.b.updateWorldMatrix(true,false);return p.set(0,-l2-.05,0).applyMatrix4(q.b.matrixWorld)}
}
// hai bàn tay của mình, gắn theo máy quay; o.ao màu tay áo
export const tayMinh=(ao,da='#dba67e')=>{const g=new T.Group();g.t=[-1,1].map(s=>{const o={ao:'khoac',mau:ao,phu:mauCua(ao).clone().multiplyScalar(.7),da,ct:3,tuoi:1},m=new T.Mesh(tayDuoi(o,s),mMin),bt=new T.Mesh(banDang(o,s,.42),mMin);const n=new T.Mesh(new Khoi().ong([0,0,0],[0,.32,0],.054,.064,ao,14).gop(),mMin);const q=new T.Group();q.add(m,n,bt);g.add(q);q.s=s;return q})
 // vòng hạt nhận ở chùa Gạo: đeo cổ tay trái, chỉ hiện khi đã có
 {const v=hinhVong(.042);v.position.y=-l2+.022;v.castShadow=false;g.t[0].add(v);g.vong=v;theoLoc(()=>{v.visible=coLoc('vong')})}
 // đặt bàn tay ở p, cánh tay kéo về phía khuỷu e (toạ độ của nhóm)
 g.dat=(i,p,e)=>{const q=g.t[i],d=p.clone().sub(e).normalize();q.quaternion.setFromUnitVectors(QU,d);q.position.copy(p).addScaledVector(d,-(l2+.05))};return g}
// ===== kịch bản: hàm sinh, yield số giây hoặc hàm điều kiện =====
export const taoKich=k=>{let g=null,doi=0,ds=[],id=0,cho=null;const K={get id(){return id},vt:0,tg:0,lam:0,
 // vào chặng i: từ đây tính lại giờ và số thao tác
 chang(i){K.vt=i;K.tg=0;K.lam=0},
 // nút Quay lại: đang dở chặng thì về đầu chặng, vừa vào thì về chặng trước; chay(i) đặt lại cảnh và chạy từ chặng i
 lui(chay){const q=document.getElementById('ketc'),kq=q.classList.contains('co'),i=kq||K.lam||K.tg>4?K.vt:K.vt-1;if(i<0)return false;q.classList.remove('co');k.noi('');k.viec('');k.dongChon();k.haiNut(null);k.thanh(null);chay(i);K.chang(i);return true},
 bat(f){id++;ds=[];doi=0;cho=null;g=f()},tat(){id++;g=null;ds=[];cho=null},
 // chạy dần fn(0..1) trong g giây
 dan(s,f,tre=0,x){ds.push({t:-tre,s,f,x})},
 *di(s,f,tre=0){let x=0;K.dan(s,f,tre,()=>x=1);yield()=>x},
 *bam(chu,truoc){let x=0;k.viec(chu,()=>{x=1;K.lam++});yield dt=>{truoc&&truoc(dt);return x};k.viec('')},
 *hoi(cau,l){let x=-1;k.noi('');k.viec('');k.chon(cau,l,i=>{x=i;K.lam++});yield()=>x>=0;return x},
 *toi(f,ms=700){let x=0;const i=id;k.man(()=>{if(i===id){f();x=1}},ms);yield()=>x},
 buoc(dt){K.tg+=dt;for(const a of[...ds]){a.t+=dt;if(a.t<0)continue;const u=Math.min(1,a.t/a.s);a.f(u);if(u>=1){ds.splice(ds.indexOf(a),1);a.x&&a.x()}}
  if(!g)return;if(typeof doi==='number'){doi-=dt;if(doi>0)return}else if(!doi(dt))return;const i=id,r=g.next();if(i!==id)return;if(r.done){g=null;return}doi=r.value||0}};return K}
// ===== quầng sáng cộng dồn: mỗi điểm {p,c,r (mét),v} =====
export const taoQuang=(n,k)=>{const g=new T.BufferGeometry(),P=new Float32Array(n*3),C=new Float32Array(n*3),Z=new Float32Array(n),at=(m,a,s)=>{const q=new T.BufferAttribute(a,s).setUsage(T.DynamicDrawUsage);g.setAttribute(m,q);return q},a=at('position',P,3),b=at('m',C,3),c=at('sz',Z,1),u={value:1},m=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{tl:u},vertexShader:'attribute vec3 m;attribute float sz;uniform float tl;varying vec3 c;void main(){vec4 q=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;c=m;gl_PointSize=min(sz*tl/max(.3,-q.z),420.);}',fragmentShader:'varying vec3 c;void main(){float r=length(gl_PointCoord*2.-1.);float g=max(0.,1.-r);gl_FragColor=vec4(c*(g*g*g*.8+g*g*.2),1.);\n#include <colorspace_fragment>\n}'}),o=new T.Points(g,m),W=new T.Color();o.frustumCulled=false;o.renderOrder=7
 o.dat=(i,p,mau,r,v)=>{if(p){P[i*3]=p.x;P[i*3+1]=p.y;P[i*3+2]=p.z}W.set(mau).multiplyScalar(v);C[i*3]=W.r;C[i*3+1]=W.g;C[i*3+2]=W.b;Z[i]=v>0?r*2:0;a.needsUpdate=b.needsUpdate=c.needsUpdate=true}
 o.buoc=()=>{u.value=k.ren.domElement.height/2/Math.tan(k.cam.fov*PI/360)};return o}
// ===== tiếng động tự tổng hợp =====
import{taoBoc,BO}from'./tieng_chung.js'
export const taoTieng=(k,chung=1)=>{const B=taoBoc(k,chung);let on=null;const nhieu=ac=>{if(!on||on.sampleRate!==ac.sampleRate){on=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=on.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}return on}
 const lay=B.lay
 // nhiễu lọc: tần số, thời gian, âm lượng
 const xi=(f,q,l,v,tre=0,f2=f)=>{const L=lay();if(!L)return;const{ac,ra}=L,t=ac.currentTime+tre,s=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain();s.buffer=nhieu(ac);s.loop=true;b.type='bandpass';b.Q.value=q;b.frequency.setValueAtTime(f,t);b.frequency.linearRampToValueAtTime(f2,t+l);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+l*.25);g.gain.exponentialRampToValueAtTime(.0003,t+l);s.connect(b).connect(g).connect(ra);s.start(t,Math.random()*.5);s.stop(t+l+.05)}
 const keng=(f,v,l=.8,tre=0,kieu='sine')=>{const L=lay();if(!L)return;/* loa nhỏ không phát được tiếng trầm: thêm hoạ âm */if(f<300)keng(f*4,v*.3,Math.min(l,.18),tre,'triangle');const{ac,ra}=L,t=ac.currentTime+tre,o=ac.createOscillator(),g=ac.createGain();o.type=kieu;o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0003,t+l);o.connect(g).connect(ra);o.start(t);o.stop(t+l+.05)}
 // giọng nguyên âm: cao độ, dài, độ to, hai cộng hưởng
 const giong=(f,l,v,tre,F1,F2,f2=f)=>{const L=lay();if(!L)return;const{ac,ra}=L,t=ac.currentTime+tre,o=ac.createOscillator(),g=ac.createGain();o.type='sawtooth';o.frequency.setValueAtTime(f,t);o.frequency.linearRampToValueAtTime(f2,t+l);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+l*.25);g.gain.setValueAtTime(v,t+l*.55);g.gain.linearRampToValueAtTime(.0001,t+l);for(const[F,m]of[[F1,1],[F2,.45]]){const b=ac.createBiquadFilter(),h=ac.createGain();b.type='bandpass';b.frequency.value=F;b.Q.value=7;h.gain.value=m;o.connect(b).connect(h).connect(g)}g.connect(ra);o.start(t);o.stop(t+l+.05)}
 return B.boc({voi:c=>taoTieng(k,c),xi,keng,giong,cach(){xi(900,1.2,.07,.25);keng(140,.2,.12,0,'triangle')},moc(){keng(1320,.05,.5);keng(1980,.03,.7,.05)},
 cuoi(n=1){for(let j=0;j<n;j++){const f=j%2?230+Math.random()*50:135+Math.random()*30,t0=j*.13+Math.random()*.1,m=4+(Math.random()*3|0);for(let i=0;i<m;i++)giong(f*(1.15-i*.04),.11,.07,t0+i*.17,760,1250,f*(1.0-i*.04))}},
 o(n=6){for(let i=0;i<n;i++){const f=i%2?250+Math.random()*60:140+Math.random()*40;giong(f,1.1+Math.random()*.5,.05,Math.random()*.25,520,900,f*1.18)}xi(1400,.6,1.6,.05)},
 vo(l=2.4){const L=lay();if(L)BO(L.ac).no('votay',L.ac.currentTime,.2,L.ra,2.6/Math.max(1.6,Math.min(3.4,l)))},rot(l=1.2){xi(1500,3,l,.05,0,2600)},quet(){xi(3200,.7,.45,.07,0,1800)}},{xi:5.5,keng:3.2,giong:3.5,cach:8,moc:4,cuoi:8,o:4.5,vo:1.8,rot:7,quet:4})}
