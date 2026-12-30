import*as D from'./main.js'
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
const HONG={dung:.92,ghe:.5,thap:.3,bet:.12},QU=V(0,-1,0),l1=.275,l2=.255
const chanDang=(tu,o)=>{const k=new Khoi(),q=o.quan||'#2b3142',g=o.giay||'#3a2f2a',vay=o.vay
 const kn={dung:[[-.105,.5,.035],[.105,.5,.035]],ghe:[[-.12,.5,.4],[.12,.5,.4]],thap:[[-.15,.44,.34],[.15,.44,.34]],bet:[[-.36,.13,.25],[.36,.13,.25]]}[tu],ft={dung:[[-.115,.07,0],[.115,.07,0]],ghe:[[-.12,.07,.42],[.12,.07,.42]],thap:[[-.14,.07,.3],[.14,.07,.3]],bet:[[.12,.07,.4],[-.12,.08,.34]]}[tu],h=HONG[tu]
 for(let i=0;i<2;i++){const s=i?1:-1;k.ong([s*.085,h,0],kn[i],.092,.068,q,10);k.o(...kn[i],.068,q,[1,1,1],9);k.ong(kn[i],ft[i],.067,.05,q,10);const F=ft[i];if(tu==='bet')k.o(F[0],F[1],F[2],.05,o.tat||'#d8d2c4',[1.9,.8,1],9);else{k.o(F[0],F[1]-.02,F[2]+.055,.055,g,[.9,.75,1.9],10);k.hop(.09,.02,.22,F[0],.012,F[2]+.05,'#20201f')}}
 k.o(0,h,-.005,.15,q,[1.05,.75,.7],12);return k.gop()}
const thanDang=o=>{const k=new Khoi(),a=o.ao||'#35507a',b=o.vien||new T.Color(a).multiplyScalar(.62),r=o.beo||1
 if(o.phao)for(let i=0;i<7;i++){const y=-.07+i*.085,w=[.176,.18,.178,.18,.186,.183,.155][i]*r;k.o(0,y+.03,0,w,a,[1,.42,.72],14)}
 k.tien([[0,-.1],[.17*r,-.1],[.176*r,-.02],[.168*r,.1],[.168*r,.26],[.176*r,.4],[.166*r,.475],[.12,.535],[.06,.57]],0,0,0,o.soc?(x,y)=>Math.floor((y+1)*13)%3?a:o.soc:a,18,[1,1,.68])
 k.ong([0,.5,.005],[0,.62,.015],.052,.047,o.da,10)
 if(o.co==='len'){k.vong(.066,.026,0,.565,.01,b,[PI/2,0,0],14)}else if(o.co==='khan'){k.vong(.08,.036,0,.56,.012,o.khan||'#b8332c',[PI/2-.12,0,0],16);k.hop(.075,.26,.03,.05,.4,.125,o.khan||'#b8332c',[-.06,0,-.08])}else{for(const s of[-1,1])k.o(s*.045,.545,.055,.045,b,[1,.55,.5],8,[.5,s*.4,s*-.5]);}
 if(o.khoa!==0){k.hop(.012,.52,.01,0,.2,.1175*r,b);for(const s of[-1,1])k.hop(.085,.012,.01,s*.1,.07,.101*r,b,[0,s*.45,s*.12])}
 return k.gop()}
const yemDang=o=>{const k=new Khoi();const p=[[.2,-.34],[.196,-.1],[.19,.0],[.183,.12],[.186,.3]].map(q=>new T.Vector2(...q));k.them(new T.LatheGeometry(p,12,-1.05,2.1).scale(1,1,.72).translate(0,0,.006),o.tapde);k.vong(.176,.009,0,.09,.002,o.tapde,[PI/2,0,0],18,[1,.7,1]);for(const s of[-1,1])k.day([[s*.1,.3,.12],[s*.085,.44,.1],[s*.05,.53,.05]],.009,o.tapde,6,4);return k.gop()}
const dauDang=o=>{const k=new Khoi(),da=mauCua(o.da),toc=o.toc||'#17120f',ma=da.clone().lerp(new T.Color('#e0705a'),.3),f=(x,y,z)=>{const d=Math.min((Math.abs(x)-.055)**2+(y+.03)**2+(z-.07)**2,1);return da.clone().lerp(ma,kep(1-d*620))}
 k.o(0,.012,0,.1,f,[.9,1.12,.98],18);k.o(0,-.05,.016,.075,f,[.92,.92,.95],14);k.o(0,-.018,.098,.0135,da.clone().multiplyScalar(.94),[.95,1.5,1],8);k.o(0,-.03,.1,.0145,da.clone().multiplyScalar(.93),[1.25,.75,1],8)
 for(const s of[-1,1]){k.o(s*.091,-.005,-.004,.022,da.clone().multiplyScalar(.93),[.5,1.2,.9],8);k.o(s*.037,.012,.083,.0165,'#f4f0ea',[1.15,.72,.7],10);k.o(s*.036,.012,.0925,.0098,'#1d1410',[1,1.05,.55],9);k.o(s*.033,.016,.0975,.0026,'#ffffff',[1,1,1],5);k.o(s*.038,.036,.09,.018,o.may||toc,[1.2,.2,.45],8,[0,s*.32,s*.09])}
 k.day([[-.021,-.0525,.0865],[-.011,-.0575,.0905],[0,-.059,.092],[.011,-.0575,.0905],[.021,-.0525,.0865]],.0031,'#a8503f',8,4)
 if(o.nhan)for(const s of[-1,1]){k.day([[s*.026,-.03,.095],[s*.038,-.05,.086],[s*.04,-.066,.078]],.0022,da.clone().multiplyScalar(.72),5,3)}
 const kt=o.kieu||'ngan';k.o(0,.04,-.022,.112,toc,[.98,1.02,1],16);if(kt!=='khan'){k.o(-.03,.095,.045,.058,toc,[1.15,.5,.85],10,[.3,0,.25]);k.o(.045,.09,.04,.052,toc,[1.05,.5,.85],10,[.3,0,-.35]);for(const s of[-1,1])k.o(s*.09,.025,.012,.03,toc,[.45,1.35,.9],8)}
 if(kt==='dai'){k.o(0,-.06,-.07,.1,toc,[1,1.75,.55],12);for(const s of[-1,1])k.o(s*.088,-.05,-.005,.036,toc,[.55,2.5,.95],8)}
 if(kt==='buoc'){k.o(0,.05,-.13,.036,'#c4362c',[1,1,.8],8);k.ong([0,.05,-.13],[0,-.17,-.165],.04,.014,toc,8);k.o(0,-.05,-.155,.042,toc,[1,2,1],8)}
 if(kt==='hai')for(const s of[-1,1]){k.o(s*.108,.0,-.035,.022,'#e23a4a',[1,1,1],7);k.o(s*.12,-.07,-.03,.03,toc,[.85,2.2,.9],8)}
 if(kt==='bui'){k.o(0,.03,-.135,.052,toc,[1,1,.85],10);k.vong(.036,.008,0,.03,-.125,'#7a5a34',[0,0,0],10)}
 if(kt==='khan'){k.vong(.092,.03,0,.075,-.012,o.khanDau||'#3a2433',[PI/2-.22,0,0],18,[1,1.05,1.05])}
 if(kt==='hoi'){k.o(0,.085,-.01,.088,da,[1,.62,1],14)}
 if(o.rau){k.o(0,-.115,.062,.024,o.rau,[.9,1.7,.6],8,[.25,0,0]);k.o(0,-.044,.1,.018,o.rau,[1.5,.32,.5],8)}
 if(o.kinh)for(const s of[-1,1]){k.vong(.022,.0028,s*.037,.01,.106,'#3a3a40',[0,0,0],14);k.ong([s*.058,.012,.104],[s*.094,.014,.0],.0025,.0025,'#3a3a40',4)}
 if(o.mu==='len'){k.o(0,.062,-.012,.118,o.mauMu||'#b8332c',[1,.92,1.03],16);k.vong(.111,.02,0,.052,-.008,mauCua(o.mauMu||'#b8332c').clone().multiplyScalar(.7),[PI/2-.12,0,0],18);k.o(0,.182,-.02,.03,'#f3eee2',[1,1,1],8)}
 if(o.mu==='luoi'){k.o(0,.06,-.012,.117,o.mauMu||'#24406e',[1,.85,1.03],16);k.o(0,.055,.115,.07,o.mauMu||'#24406e',[1.05,.14,.9],12,[.12,0,0])}
 return k.gop()}
const tayTren=o=>new Khoi().o(0,0,0,.06,o.ao||'#35507a',[1,1,1],11).ong([0,0,0],[0,-l1,0],.058,.048,o.ao||'#35507a',10).o(0,-l1,0,.048,o.ao||'#35507a',[1,1,1],9).gop()
const tayDuoi=(o,s)=>{const k=new Khoi(),da=o.da,a=o.ao||'#35507a';k.ong([0,0,0],[0,-l2+.045,0],.047,.036,o.coc?da:a,10);if(!o.coc)k.vong(.036,.009,0,-l2+.045,0,mauCua(a).clone().multiplyScalar(.7),[PI/2,0,0],12);k.o(0,-l2-.012,0,.036,da,[.75,1.25,1],10);for(let i=0;i<4;i++)k.ong([s*.004,-l2-.045,-.024+i*.016],[s*.0-s*.012,-l2-.098+Math.abs(i-1.4)*.007,-.026+i*.0165],.0092,.0075,da,6);k.ong([-s*.012,-l2-.01,.03],[-s*.026,-l2-.052,.046],.0105,.0085,da,6);return k.gop()}
export class Nguoi{
 constructor(o={}){this.o=o={da:'#dba67e',...o};this.k=o.k||1;const g=this.g=new T.Group();g.scale.setScalar(this.k);const m=x=>{const q=new T.Mesh(x,mMin);q.castShadow=true;return q}
  this.than=new T.Group();g.add(this.than);this.than.add(m(thanDang(o)));if(o.tapde){this.yem=m(yemDang(o));this.than.add(this.yem)}this.dau=new T.Group();this.dau.position.set(0,.585,.012);const d=m(dauDang(o));d.position.y=.125;const s=o.dauTo||1;this.dau.scale.setScalar(s);this.dau.add(d);this.than.add(this.dau)
  this.mieng=m(new Khoi().o(0,0,0,.019,'#5a1d1a',[1.05,.75,.4],9).gop());this.mieng.position.set(0,.066,.0885);this.mieng.castShadow=false;this.dau.add(this.mieng)
  this.mi=m(new Khoi().o(-.037,.137,.0835,.0185,o.da,[1.15,.8,.8],8).o(.037,.137,.0835,.0185,o.da,[1.15,.8,.8],8).gop());this.mi.visible=false;this.dau.add(this.mi)
  this.bong=bongDat(0,.012,.08,.95);g.add(this.bong);this.t=[-1,1].map(s=>{const a=m(tayTren(o)),b=m(tayDuoi(o,s));this.than.add(a,b);a.position.set(s*.19,.455,0);return{s,a,b,p:V(s*.27,-.04,.06),d:V(s*.27,-.04,.06)}});this.ch={};this.xoay=0;this.q=0;this.cui=0;this.cu=0;this.nhinDi=null;this.ty=this.tx=0;this.noiT=0;this.lac=Math.random()*9;this.f=1;this.nhay=0;this.tuThe(o.tu||'dung')}
 // đổi tư thế: dung, ghe (ghế cao), thap (ghế con), bet (xếp bằng)
 tuThe(t,cao=0){this.tu=t;for(const k in this.ch)this.ch[k].visible=false;if(!this.ch[t]){const q=this.ch[t]=new T.Mesh(chanDang(t,this.o),mMin);q.castShadow=true;this.g.add(q)}this.ch[t].visible=true;this.h=HONG[t];this.bong.scale.set(t==='bet'?1.25:.95,1,t==='bet'?1.15:t==='dung'?.8:1.15);this.bong.position.z=t==='dung'?.04:.16;this.than.position.y=this.h;this.nghi();for(const q of this.t)q.p.copy(q.d);return this}
 nghi(){for(const q of this.t){if(this.tu==='dung')q.d.set(q.s*.265,-.05,.07);else if(this.tu==='bet')q.d.set(q.s*.25,.06,.3);else q.d.set(q.s*.15,.09,.35)}return this}
 // đặt chỗ: toạ độ cha, hướng mặt
 dat(x,y,z,ry=0){this.g.position.set(x,y,z);this.g.rotation.y=this.q=this.xoay=ry;return this}
 tay(i,x,y,z){this.t[i].d.set(x,y,z);return this}
 // tay với tới điểm trong thế giới
 voi(i,p){this.than.updateWorldMatrix(true,false);this.than.worldToLocal(this.t[i].d.copy(p));return this}
 huongToi(p){const w=V(0,0,0);this.g.getWorldPosition(w);let r=Math.atan2(p.x-w.x,p.z-w.z);if(this.g.parent){const e=new T.Euler().setFromQuaternion(this.g.parent.getWorldQuaternion(new T.Quaternion()),'YXZ');r-=e.y}this.xoay=r;return this}
 noi(g){this.noiT=g}
 cong(p){this.dau.getWorldPosition(p);return p}
 buoc(dt,gio){const e=Math.min(1,dt*7),t=gio+this.lac;this.q+=goc(this.xoay-this.q)*Math.min(1,dt*4.5);this.g.rotation.y=this.q
  this.cu+=(this.cui-this.cu)*Math.min(1,dt*4);this.than.rotation.x=this.cu+Math.sin(t*1.5)*.012;this.than.rotation.z=Math.sin(t*.63)*.014;this.than.position.y=this.h+Math.sin(t*1.5)*.003
  let y=Math.sin(t*.37)*.12,x=0;if(this.nhinDi){const w=V(0,0,0);this.dau.getWorldPosition(w);const d=this.nhinDi.clone().sub(w);const u=this.than.getWorldQuaternion(new T.Quaternion()).invert();d.applyQuaternion(u);y=kep(Math.atan2(d.x,d.z),-1.15,1.15);x=kep(-Math.atan2(d.y,Math.hypot(d.x,d.z)),-.7,.6)}
  this.ty+=(y-this.ty)*Math.min(1,dt*5);this.tx+=(x-this.tx)*Math.min(1,dt*5);const n=this.noiT>0;this.dau.rotation.set(this.tx+(n?Math.sin(t*6.1)*.035:Math.sin(t*.8)*.015),this.ty,n?Math.sin(t*3.3)*.04:Math.sin(t*.5)*.02,'YXZ')
  this.noiT-=dt;const h=n?.35+.65*Math.abs(Math.sin(t*9.3)*Math.sin(t*5.7+1)):.0;this.mieng.scale.set(n?1:.6,Math.max(.01,h),1);this.mieng.visible=n
  this.nhay-=dt;if(this.nhay<-.12)this.nhay=1.6+Math.random()*3.4;this.mi.visible=this.nhay<0
  for(const q of this.t){q.p.lerp(q.d,e);const S=q.a.position,d=q.p.clone().sub(S);let l=d.length();if(l<.12){d.set(q.s*.05,-.1,.1);l=d.length()}const L=Math.min(l,l1+l2-.004);d.multiplyScalar(1/l);const c=(l1*l1+L*L-l2*l2)/(2*l1*L),h=l1*Math.sqrt(Math.max(0,1-c*c));const P=V(q.s*.75,-.65,-.5);P.addScaledVector(d,-P.dot(d)).normalize();const E=d.clone().multiplyScalar(l1*c).addScaledVector(P,h);q.a.quaternion.setFromUnitVectors(QU,E.clone().normalize());q.b.position.copy(S).add(E);q.b.quaternion.setFromUnitVectors(QU,d.multiplyScalar(L).sub(E).normalize())}}
 banTay(i,p){const q=this.t[i];q.b.updateWorldMatrix(true,false);return p.set(0,-l2-.05,0).applyMatrix4(q.b.matrixWorld)}
}
// hai bàn tay của mình, gắn theo máy quay; o.ao màu tay áo
export const tayMinh=(ao,da='#dba67e')=>{const g=new T.Group();g.t=[-1,1].map(s=>{const o={ao,da},m=new T.Mesh(tayDuoi(o,s),mMin);const n=new T.Mesh(new Khoi().ong([0,0,0],[0,.32,0],.051,.062,ao,10).gop(),mMin);const q=new T.Group();q.add(m,n);g.add(q);q.s=s;return q})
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
