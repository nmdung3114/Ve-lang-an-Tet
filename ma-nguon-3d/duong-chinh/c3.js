// Chương 3: một tối giáp Tết, thanh niên làng giăng lồng đèn, đèn led trước Đền Tây
import*as D from'./main.js'
import{VAN,NINH,doCua}from'./ban_be.js'
import{gheNhua}from'./do_vat.js'
import{Khoi,dungKhoi,mMin,mBong,Nguoi,tayMinh,taoKich,taoQuang,taoTieng,kep,em,tron,goc}from'./c3_chung.js'
const{T,PI,V,at,pt,M,sc,RXX,WY}=D
const huongS=s=>{const t=at(s)[1];return Math.atan2(-t.x,-t.z)},khung=(s,d,y=0)=>new T.Matrix4().makeRotationY(huongS(s)).setPosition(pt(s,d,y))
// tách phần hình đã gộp sẵn (nhóm giăng đèn tĩnh, mặt bát quái) thành khối riêng để ẩn được
const tach=(ten,s,d,thu)=>{const nghich=khung(s,d).invert(),p=V(0,0,0),ra=[],m0=M[ten];for(const o of[...sc.children]){if(!o.isMesh||o.isInstancedMesh||o.material!==m0)continue;const A=o.geometry.attributes,P=A.position.array;if(!P)continue;const b=o.geometry.boundingSphere;if(b&&b.center.distanceTo(pt(s,d))>b.radius+8)continue;const l=[];for(let i=0;i<P.length/3;i+=3){let ok=true;for(let j=0;j<3&&ok;j++){p.fromArray(P,(i+j)*3).applyMatrix4(nghich);ok=thu(p)}if(ok)l.push(i)}if(!l.length)continue
 const g=new T.BufferGeometry();for(const k in A){const a=A[k],z=a.itemSize,q=new a.array.constructor(l.length*3*z);l.forEach((i,n)=>q.set(a.array.subarray(i*z,(i+3)*z),n*3*z));g.setAttribute(k,new T.BufferAttribute(q,z,a.normalized))}for(const i of l)for(let j=0;j<9;j++)P[i*3+j]=P[i*3+j%3];const n=new T.Mesh(g,m0);n.castShadow=o.castShadow;n.receiveShadow=o.receiveShadow;sc.add(n);ra.push(n)}return ra}
// người đứng yên trong làng gộp theo ô (dungNguoiTinh): tách riêng những người thoả điều kiện để ẩn được, các hình tách ra nằm trong chính hình cũ
const tachNguoi=(s,d,thu)=>{
  const nghich=khung(s,d).invert(),tam=pt(s,d),p=V(0,0,0),ra=[]
  for(const lod of sc.children){
    if(!lod.isLOD||lod.position.distanceTo(tam)>26)continue
    for(const o of lod.children){
      const g=o.geometry,P=g.attributes.position,I=g.index,n=I?I.count:P.count,trong=[],ngoai=[]
      for(let i=0;i<n;i+=3){
        const t=[0,1,2].map(j=>I?I.getX(i+j):i+j)
        ;(t.every(v=>thu(p.fromBufferAttribute(P,v).add(lod.position).applyMatrix4(nghich)))?trong:ngoai).push(...t)
      }
      if(!trong.length)continue
      const h=new T.BufferGeometry();for(const k in g.attributes)h.setAttribute(k,g.attributes[k])
      h.setIndex(trong);g.setIndex(ngoai)
      const m=new T.Mesh(h,o.material);m.castShadow=o.castShadow;m.receiveShadow=o.receiveShadow;o.add(m);ra.push(m)
    }
  }
  return ra
}
const TOI=new T.Color(.016,.015,.018),TAT=.1

export const tao=k=>{
const oCu=p=>p.x>-3.4&&p.x<4.5&&p.z>-2.7&&p.z<2.3&&p.y>-.05&&p.y<5.15
const nhomCu=[...tach('tron',88,0,oCu),...tachNguoi(88,0,oCu)],matBQ=tach('den',101,0,p=>p.x>RXX-.3&&p.x<RXX+.3&&Math.abs(p.z)<2)
const K=taoKich(k),kt=taoTieng(k),{DT,den}=k
let xong=null // hình dựng một lần
const G=new T.Group();G.visible=false;sc.add(G)
// ----- trạng thái đèn có sẵn trong làng
let LED=[],LONG=[],CO=[],rongDen=[];const XX=new T.Matrix4(),W=new T.Color()
const timDen=()=>{const mau=[];for(let s=-28;s<=165;s+=1)mau.push([s,...at(s)]);const vt=p=>{let b=null,m=1e9;for(const q of mau){const e=(q[1].x-p.x)**2+(q[1].z-p.z)**2;if(e<m){m=e;b=q}}if(m>24*24)return null;const t=b[2],x=p.x-b[1].x,z=p.z-b[1].z;return[b[0]+x*t.x+z*t.z,-x*t.z+z*t.x]}
 for(const o of sc.children){if(!o.isInstancedMesh||!o.material)continue;const m=o.material,led=o.geometry.type==='OctahedronGeometry'&&m.isMeshBasicMaterial,lo=!led&&m.isMeshStandardMaterial&&m.vertexColors&&m.emissive.getHex()===0xffffff,co=!led&&!lo&&m.emissiveMap&&o.geometry.type==='PlaneGeometry';if(!led&&!lo&&!co)continue
  if(lo&&!o.instanceColor)o.instanceColor=new T.InstancedBufferAttribute(new Float32Array(o.count*3).fill(1),3)
  if(o.boundingSphere){let xa=1e9;for(const q of mau)xa=Math.min(xa,q[1].distanceTo(o.boundingSphere.center));if(xa>o.boundingSphere.radius+20)continue}
  for(let i=0;i<o.count;i++){o.getMatrixAt(i,XX);const p=V(0,0,0).setFromMatrixPosition(XX),v=vt(p);if(!v||v[0]>152)continue;const e={o,i,p,s:v[0],d:v[1],M:XX.clone()};if(led){const c=new T.Color();o.getColorAt(i,c);e.c=c;LED.push(e)}else if(lo)LONG.push(e);else CO.push(e)}}
 const trongTay=e=>e.p.y<2.2&&Math.abs(e.s-88)<2.7&&e.d>-3.4&&e.d<4.5;LED.forEach(e=>{e.tay=trongTay(e);const r=Math.abs(e.d-RXX)<1&&e.p.y<5;e.rong=r;const u=e.s-101;e.t=r?(Math.abs(u)<1.75?9.1+Math.abs(u)*.25:6.4+(Math.abs(u)-1.7)*.3+(u<0?.5:0)):.15+Math.abs(e.s-104)*.062});LONG.forEach(e=>{e.tay=trongTay(e);e.t=.2+Math.abs(e.s-104)*.062});LED.sort((a,b)=>a.t-b.t);LONG.sort((a,b)=>a.t-b.t)
 rongDen=sc.children.filter(l=>l.isPointLight&&!den.includes(l))}
const mauLed=(e,c)=>{e.o.setColorAt(e.i,c);e.o.instanceColor.needsUpdate=true},mauLong=(e,v)=>{e.v=v;e.o.setColorAt(e.i,W.setRGB(v,v,v));e.o.instanceColor.needsUpdate=true},datMT=(e,m)=>{e.o.setMatrixAt(e.i,m);e.o.instanceMatrix.needsUpdate=true},KHONG=new T.Matrix4().makeScale(0,0,0)
// ----- dây giữa đường mà mình sẽ treo: 4 lồng đèn, 3 lá cờ ở s = 92
let DAY=null
const timDay=()=>{const l=LONG.filter(e=>Math.abs(e.s-92)<1.3&&e.p.y>4.2&&Math.abs(e.d)<4.2).sort((a,b)=>a.d-b.d),c=CO.filter(e=>Math.abs(e.s-92)<1.3&&e.p.y>4&&Math.abs(e.d)<3.6).sort((a,b)=>a.d-b.d),u=[.5/7,2.5/7,4.5/7,6.5/7],n=l.length-1,A=l[0].p.clone(),h=l[n].p.clone().sub(A).multiplyScalar(1/(u[3]-u[0]));A.addScaledVector(h,-u[0]);const f=x=>{const p=A.clone().addScaledVector(h,x);p.y=5.7-2.4*x*(1-x);return p};return{l,c,f,u}}
const bamD=(o,mt)=>{o.applyMatrix4(mt);o.updateMatrixWorld();return o}
let ng={},lo=null,thang,cotTre,cuon,tay,quang,chen,dao,danXem,hoi,tayT,hopDen
const dung=()=>{timDen();DAY=timDay();const N=(ten,o)=>{const p=new Nguoi(o);p.ten=ten;ng[ten]=p;G.add(p.g);return p}
 N(NINH,doCua(NINH,'giangDen'));N(VAN,doCua(VAN,'giangDen'));N('Long',{ao:'#dcd8cc',soc:'#4a6a8c',quan:'#23262e',co:'len'});N('Bình',{ao:'#3f6b52',quan:'#4a4238',mu:'luoi',mauMu:'#2c3d5c'});N('bác Hải',{da:'#cf9a72',ao:'#4a4a52',quan:'#3a352e',toc:'#8d8a84',nhan:1,rau:'#8f8b84',co:'khan',khan:'#6b4a34',k:.97});N('Mai',{da:'#e6b48e',ao:'#c25574',quan:'#2b2f40',kieu:'dai',k:.93,phao:1,beo:.92});N('Tí',{da:'#e6b48e',ao:'#3a78b8',quan:'#584a3a',mu:'len',mauMu:'#d8452f',k:.64,dauTo:1.22,phao:1});N('Bống',{da:'#ecbd98',ao:'#e0709a',quan:'#3f4a66',kieu:'hai',k:.6,dauTo:1.24,co:'khan',khan:'#fff0d8'})
 // lồng đèn riêng của chương
 const g0=DAY.l[0].o;lo=new T.InstancedMesh(g0.geometry,g0.material,8);lo.instanceColor=new T.InstancedBufferAttribute(new Float32Array(24).fill(TAT),3);lo.frustumCulled=false;G.add(lo)
 // thang tre: gốc ở chân, ngả về phía sông
 thang=new T.Group();thang.add(dungKhoi(q=>{for(const z of[-.24,.24])q.ong([0,0,z],[1.62,5.05,z*.8],.036,.028,'#c9a35e',9);for(let i=1;i<14;i++){const u=i/14;q.ong([1.62*u,5.05*u,-.27+.05*u],[1.62*u,5.05*u,.27-.05*u],.019,.019,'#b48a48',7);for(const z of[-1,1])q.vong(.036,.009,1.62*u,5.05*u,z*(.24-.048*u),'#6b4c26',[PI/2,0,-.3],8)}}));G.add(thang)
 cotTre=dungKhoi(q=>{q.ong([0,0,0],[0,5.95,0],.05,.034,'#b9a257',9);for(let i=1;i<12;i++)q.vong(.047-.001*i,.008,0,i*.5,0,'#8d7a3c',[PI/2,0,0],10)});G.add(cotTre)
 cuon=dungKhoi(q=>{for(let i=0;i<6;i++)q.vong(.15+.008*(i%3),.012,0,(i-2.5)*.018,0,i%2?'#1d2a1f':'#28382a',[PI/2+.06*(i%3-1),0,0],22);for(let i=0;i<26;i++){const a=i*.73;q.o(.165*Math.cos(a),(i%5-2)*.02,.165*Math.sin(a),.011,['#d86a50','#d8b850','#6ab870','#6a98c8'][i%4],[1,1,1],6)}});G.add(cuon)
 // đồ nghề: thùng lồng đèn, bàn chè, ghế nhựa, cuộn dây, đèn bàn soi
 const F=new Khoi();const o=(s,d,ry,f)=>{const q=new Khoi();f(q);F.g.push(q.gop().applyMatrix4(khung(s,d).multiply(new T.Matrix4().makeRotationY(ry))))};const gheN=gheNhua
 o(86.2,2.5,.2,q=>{q.hop(1.0,.03,.7,0,.04,0,'#a9824e');for(const[x,z,w,d]of[[-.49,0,.03,.7],[.49,0,.03,.7],[0,.34,1,.03],[0,-.34,1,.03]])for(const y of[.13,.29])q.hop(w,.12,d,x,y,z,'#b98f58')})
 o(86.2,-1.95,0,q=>{q.hop(.78,.04,.52,0,.4,0,'#9c4a2e');for(const x of[-.33,.33])for(const z of[-.2,.2])q.ong([x*1.08,0,z*1.08],[x,.4,z],.022,.022,'#7e3a24',6);q.tien([[0,0],[.07,0],[.095,.03],[.1,.075],[.075,.12],[.035,.135],[.03,.15],[0,.155]],-.12,.42,.02,'#efe9dc',18);q.o(-.12,.58,.02,.014,'#3d5a8a');q.ong([-.03,.47,.02],[.03,.53,.02],.014,.009,'#efe9dc',8);q.vong(.042,.008,-.215,.49,.02,'#efe9dc',[0,0,0],12);q.tien([[0,0],[.13,0],[.15,.018],[.148,.022],[.125,.008],[0,.006]],.2,.42,-.1,'#d9dee0',20);for(let i=0;i<9;i++)q.hop(.05,.018,.03,.2+.075*Math.cos(i*.7)*(i%3?1:.3),.438+(i%2)*.012,-.1+.075*Math.sin(i*.7)*(i%3?1:.3),i%2?'#d9a55c':'#c98f45',[0,i,0])
  for(const[x,z]of[[.1,.12],[.0,.17],[-.28,-.14]])q.tien([[.018,0],[.026,.008],[.034,.045],[.031,.045],[.022,.01],[0,.009]],x,.42,z,'#f4f1e8',14).tien([[0,.036],[.031,.036]],x,.42,z,'#a8a13c',12)})
 for(const[s,d,c]of[[86.9,-2.75,'#c23a30'],[87.35,-1.75,'#3a6ab0'],[86.5,-1.0,'#c23a30'],[85.4,-2.85,'#3a6ab0'],[87.0,2.35,'#3a6ab0']])o(s,d,0,q=>gheN(q,c))
 o(87.7,1.2,.4,q=>{for(let j=0;j<2;j++)for(let i=0;i<5;i++)q.vong(.2-.012*i,.013,j*.52,.02+i*.022,j*.2,i%2?'#24352a':'#1b2820',[PI/2,0,0],22);q.hop(.42,.2,.2,-.5,.1,.1,'#a8322a');q.ong([-.68,.2,.1],[-.32,.2,.1],.012,.012,'#33363a');q.vong(.05,.01,-.5,.22,.1,'#33363a',[0,0,0],10)})
 // đèn sạc soi việc trên chân ba
 o(89.6,.2,0,q=>{for(let i=0;i<3;i++){const a=i*2.1;q.ong([.32*Math.cos(a),0,.32*Math.sin(a)],[0,.75,0],.014,.012,'#33363c',6)}q.ong([0,.7,0],[0,1.35,0],.014,.014,'#33363c',6);q.hop(.3,.2,.08,0,1.42,0,'#26282c')})
 // cột có cầu dao: tấm gỗ quay về phía mình đứng
 o(105,4.75,0,q=>{const r=new T.Matrix4().makeRotationY(-PI/2+.62);const e=new Khoi();e.hop(.36,.5,.035,0,1.45,.235,'#8f6a42');e.hop(.4,.03,.09,0,1.72,.25,'#7a5836');e.hop(.17,.27,.03,0,1.44,.262,'#ece8dc');for(const x of[-.04,.04]){e.hop(.024,.05,.035,x,1.52,.285,'#c8873c');e.hop(.024,.04,.04,x,1.35,.285,'#c8873c')}e.day([[-.04,1.31,.27],[-.05,1.18,.27],[-.02,.95,.24],[-.03,.3,.24],[-.1,.02,.3]],.009,'#1a1a1c',16);e.day([[.04,1.55,.27],[.06,1.68,.27],[.08,2.0,.22],[.1,2.6,.2]],.009,'#b8322a',14);q.g.push(e.gop().applyMatrix4(r))})
 const doNghe=new T.Mesh(F.gop(),mMin);doNghe.receiveShadow=true;doNghe.castShadow=true;G.add(doNghe)
 hopDen=new T.Mesh(new T.PlaneGeometry(.26,.16),new T.MeshBasicMaterial({color:0xfff0cf}));hopDen.applyMatrix4(khung(89.6,.2).multiply(new T.Matrix4().makeRotationY(-2.4)).multiply(new T.Matrix4().makeTranslation(0,1.42,.043)));G.add(hopDen)
 // cần gạt cầu dao
 dao=new T.Group();dao.add(dungKhoi(q=>{for(const x of[-.04,.04])q.hop(.014,.2,.007,x,.1,0,'#d89a48');q.hop(.12,.03,.022,0,.19,.004,'#1c1c20');q.ong([0,.19,.01],[0,.19,.085],.016,.02,'#1c1c20',10)},mBong));{const m=khung(105,4.75).multiply(new T.Matrix4().makeRotationY(-PI/2+.62)).multiply(new T.Matrix4().makeTranslation(0,1.35,.296)),c=new T.Group();c.applyMatrix4(m);c.add(dao);G.add(c)}
 chen=dungKhoi(q=>q.tien([[.018,0],[.026,.008],[.034,.045],[.031,.045],[.022,.01],[0,.009]],0,0,0,'#f4f1e8',18).tien([[0,.036],[.031,.036]],0,0,0,'#a8a13c',14));G.add(chen)
 tay=tayMinh('#2f4a78');G.add(tay);tayT=tayMinh('#2f4a78');thang.add(tayT)
 quang=taoQuang(96,k);G.add(quang)
 // hơi chè
 hoi=new T.Group();const ht=D.tex(64,64,c=>{const g=c.createRadialGradient(32,32,1,32,32,31);g.addColorStop(0,'rgba(255,255,255,.5)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(0,0,64,64)});for(let i=0;i<5;i++){const q=new T.Sprite(new T.SpriteMaterial({map:ht,transparent:true,depthWrite:false,opacity:0,color:0xcfd4dc}));hoi.add(q)}G.add(hoi)
 // bà con ra xem lúc bật điện
 {const m=D.mau1(()=>{const c=[[95.2,-2.2,'#7a4a6d',1],[96.4,-2.9,'#4a6a58',0],[98.3,-2.4,'#8a6a3a',0,'#cfccc4'],[99.3,-3.0,'#b03a55',1],[103.4,-2.6,'#35507a',0],[104.6,-2.1,'#c9803a',1],[106.4,-2.8,'#5a5f70',0],[108.2,-1.9,'#a8433a',1],[109.4,2.9,'#3f5a48',0],[110.3,3.4,'#c98b2f',1],[93.2,3.1,'#4a4f78',0]];for(const[s,d,ao,dai,toc]of c){const p=pt(s,d),h=pt(101,RXX).sub(p);D.nguoi(p.x,p.z,Math.atan2(h.x,h.z),{ao,dai,toc,k:s%1>.35?.96:.9})}});danXem=new T.Mesh(D.mergeGeometries(m),mMin);G.add(danXem)}
 xong=1}
// ----- các biến chạy
let che='',lech=0,vl=0,day=0,giuV=0,gioT=0,hien=0,sang=0,iLed=0,iLong=0,camK=null,tamXem=null,batT=-1,LV=[],tuanThang=null,quay=null,cam3=null,choPha=''
const n=t=>ng[t],P=(s,d,y=0)=>pt(s,d,y)
const dungTai=(p,s,d,huong,tu='dung')=>{p.tuThe(tu);const w=P(s,d);p.dat(w.x,.03,w.z);p.huongToi(huong);p.q=p.xoay;p.cui=0;p.nhinDi=null;return p}
const mat=()=>k.cam.position
const keu=(ten,chu,g=3.2,tieng)=>{k.noi(ten+': '+chu,g);const p=ng[ten.split(' (')[0]]||ng[ten];if(p){p.noi(Math.min(g-.6,.7+chu.length*.055));p.nhinDi=k.cam.position}if(tieng)kt.cuoi(tieng)}
const veDat=()=>{G.add(n(NINH).g);n(NINH).bong.visible=true}
const datLo=(i,p,s=1,ry=0,rz=0,v)=>{XX.compose(p,new T.Quaternion().setFromEuler(new T.Euler(rz,ry,rz)),V(s,s,s));lo.setMatrixAt(i,XX);lo.instanceMatrix.needsUpdate=true;if(v!==undefined){lo.setColorAt(i,W.setRGB(v,v,v));lo.instanceColor.needsUpdate=true}},anLo=i=>{lo.setMatrixAt(i,KHONG);lo.instanceMatrix.needsUpdate=true}
const denSo=(i,p,c,v,kc)=>{const l=den[i];if(!l)return;l.userData.giu=1;if(p)l.position.copy(p);if(c)l.color.set(c);l.intensity=v;l.distance=kc||(DT?22:17)}
const trongMay=(x,y,z)=>V(x,y,z).applyQuaternion(k.cam.quaternion).add(k.cam.position)
const thangO=(s,d)=>{const m=khung(s,d);thang.position.setFromMatrixPosition(m);thang.rotation.set(0,huongS(s),0,'YXZ');cotTre.position.copy(P(s,d+1.72))}
// đặt cảnh cho từng đoạn
const viTriDau=()=>{const h=n(NINH);thangO(88.5,2.75);thang.add(h.g);h.bong.visible=false;h.tuThe('dung');h.dat(.42,1.95,0,PI/2);h.nhinDi=null
 dungTai(n(VAN),87.0,2.35,P(86.2,2.5),'thap');dungTai(n('Long'),91.6,-3.5,P(92,2));dungTai(n('Bình'),90.3,-.6,P(88.5,3));dungTai(n('bác Hải'),86.9,-2.75,P(86.2,-1.95),'thap');dungTai(n('Mai'),94.4,-1.4,P(92,-3));dungTai(n('Tí'),84.9,.3,P(88.5,3));dungTai(n('Bống'),85.3,1.1,P(88.5,3))
 n('Bình').tay(0,-.16,.16,.34).tay(1,.16,.16,.34);n('Mai').tay(0,-.12,.2,.34).tay(1,.14,.24,.32)}
// ===== kịch bản: 10 chặng, chặng nào cũng dựng lại được từ đầu để nút Quay lại lùi về =====
// 0 lại gần · 1 đưa lồng đèn, giữ thang · 2 đưa cuộn led · 3–6 móc từng lồng đèn · 7 uống chè · 8 đóng cầu dao · 9 ngắm đèn
const cungNhin=()=>{for(const t of[VAN,NINH,'Long','Bình','bác Hải','Mai','Tí','Bống'])n(t).huongToi(P(101,RXX)).nhinDi=P(101,RXX,1.3)}
const datViec=i=>{K.chang(i);khoiDau();viTriDau();k.khoa=i>0&&i<9;if(i>=2){datMT(LV.tuan,LV.tuan.M);mauLong(LV.tuan,.8)}for(let j=0;j<4;j++)if(i>3+j){const e=DAY.l[j],f=DAY.c[j];datMT(e,e.M);mauLong(e,1);if(f)datMT(f,f.M)}
 if(i===0){k.diToi(74,-.3,0);che='di'}
 else if(i<3){k.diToi(87.15,1.35,-53,.3);for(const t of[VAN,'Bình'])n(t).huongToi(P(88.5,3));dungTai(n('Tí'),88.9,.7,P(88.6,3.2));dungTai(n('Bống'),89.7,1.3,P(88.6,3.2));n(NINH).cui=.55;che=i===1?'dua':'dua2';hien=0}
 else if(i<7){veDat();cuon.visible=false;thangO(90.1,2.55);dungTai(n(NINH),89.3,1.9,P(92,2));dungTai(n(VAN),90.6,1.5,P(90.1,3));dungTai(n('Long'),92.1,-3.75,P(92,3));dungTai(n('Bình'),94.6,1.2,P(92,3));dungTai(n('Mai'),95.2,-2.6,P(92,0));dungTai(n('Tí'),93.4,.2,P(90,3.4));dungTai(n('Bống'),94,-.7,P(90,3.4));for(const t of[NINH,VAN,'Bình','Mai','Tí','Bống'])n(t).nhinDi=k.cam.position;k.diToi(89.75,3.2,30,-.08);che='tren';tren(1)}
 else if(i===7){veDat();cuon.visible=false;k.diToi(84.0,-1.25,17,-.2);che='che';const b=P(86.2,-1.95);dungTai(n('bác Hải'),86.9,-2.75,b,'thap');dungTai(n(VAN),87.35,-1.75,b,'thap');dungTai(n(NINH),86.5,-1.0,b,'thap');dungTai(n('Long'),88.2,-1.0,b);dungTai(n('Bình'),91.6,1.9,P(94,1));dungTai(n('Mai'),88.3,-2.5,b);dungTai(n('Tí'),88.6,1.5,P(90,.6));dungTai(n('Bống'),89.7,1.9,P(88.6,1.5));n('Bình').tay(0,-.16,.16,.34).tay(1,.16,.16,.34);thangO(90.1,2.55);n('bác Hải').tay(1,.12,.16,.42)}
 else{veDat();cuon.visible=false;chen.visible=false;thangO(90.1,2.55);danXem.visible=true;dungTai(n('Bình'),106.3,3.7,mat0(103.75,3.1));dungTai(n(VAN),99.0,3.6,P(103.7,3));dungTai(n(NINH),98.1,3.1,P(103.7,3));dungTai(n('Long'),108.2,2.6,P(104,3));dungTai(n('bác Hải'),97,3.7,P(103,3));dungTai(n('Mai'),107.4,3.7,P(103,3));dungTai(n('Tí'),101.6,4.2,P(103,3));dungTai(n('Bống'),102.5,4.3,P(103,3))
  if(i===8){k.diToi(103.75,3.1,-50,-.12);che='dao';hien=0}else{dao.rotation.x=0;batT=14;che='';cungNhin();k.diToi(102.5,1.3,-99,-.05)}}}
const CAU=[['Long','Được rồi, kéo nhé! Hai, ba, này!'],['Tí','Ơ, sáng rồi kìa! Cho em treo một cái với!'],[NINH,'Khéo tay thế này, sang năm giao cả dây cho cậu.'],[VAN,'Đủ một dây rồi! Đứng dưới này nhìn thích lắm.']]
const moc1=j=>function*(){if(!j&&K.tg<1){k.noi('Trên thang nhìn xuống, cả đoạn đường tối om, sông lặng ngắt.',4.2);yield 3.6;keu(VAN,'Dây này đấu tạm vào bình rồi, móc cái nào sáng cái ấy!',3.6);yield 1.2}hien=0;che='tren';quay={i:j,p:0};K.dan(1,u=>{hien=em(u)});yield 1;yield*K.bam(['Móc lồng đèn','Móc cái nữa','Móc tiếp','Móc cái cuối'][j]);yield*moc(j,CAU[j]);quay=null
 if(j===3){yield 1.6;k.noi('Dưới sông, khung đôi rồng vẫn còn nằm im trong bóng tối.',4);che='nhin';yield*K.bam('Xuống thang')}}
const VIEC=[
function*(){k.gio('Tối 28 Tết');yield 1.2;k.noi('Tối nay thanh niên làng hẹn nhau giăng đèn trước Đền Tây.',5);let x=0;yield 1.6;k.viec('Lại chỗ anh em',()=>{x=1});yield()=>x||k.vt().s>83.2;K.lam++;k.viec('');if(x){let v=0;yield dt=>{const a=k.vt();v=Math.min(2.2,v+dt*2.5);k.diToi(a.s+v*dt,a.d+(-.2-a.d)*dt,(a.yaw*(1-dt*1.5))*180/PI,k.cam.rotation.x*(1-dt));return a.s>83.2}}
 for(const t of[VAN,'Bình','Tí','Bống'])n(t).huongToi(mat());keu(VAN,'A, về ăn Tết rồi à! Vào làm một tay nào.',3.4);yield 3.2
 const c=yield*K.hoi('Cả nhóm đang dở tay, mình nói gì?',[{nhan:'Để tớ giữ thang cho',phu:'Xắn tay vào luôn'},{nhan:'Ai treo mà lệch thế?',phu:'Trêu một câu đã'}])
 if(c){keu(NINH,'Lệch đâu mà lệch! Giỏi thì vào mà giữ thang.',3.2,3)}else keu(NINH,'May quá, thang đang rung bần bật đây này.',3.2,2);yield 3.2},
function*(){K.dan(.8,u=>{hien=em(u)});keu(NINH,'Cho tớ xin cái lồng đèn!',2.6);yield*K.bam('Đưa lồng đèn');yield*dua(0);k.noi('Ngả bên nào thì bấm bên kia để giữ thang cho thẳng.',4.5);yield*giu(9,[[1.6,NINH,'Vững tay nhé, trên này nhìn xuống cũng run đấy.'],[4.6,VAN,NINH+' mà cũng biết run cơ à!',3]]);yield*mocXong()},
function*(){keu(NINH,'Được một cái! Giờ cho tớ cuộn dây led.',2.8);n(NINH).cui=.55;che='dua2';hien=0;K.dan(.7,u=>{hien=em(u)},.4);yield*K.bam('Đưa cuộn dây led');yield*dua(1);yield*giu(6.5,[[.8,'Long','Ơ kìa, kéo từ từ, rối hết dây bây giờ!',0],[3.6,'Bình','Rối là tại cậu cuộn hôm rằm đấy chứ.',2]]);che='';k.noi('');keu(NINH,'Mỏi tay rồi. Đến lượt cậu trèo đấy!',3);yield*K.bam('Trèo lên thang')},
moc1(0),moc1(1),moc1(2),moc1(3),
function*(){keu('bác Hải','Nghỉ tay đã các cháu. Chè vừa pha, nóng lắm đấy.',3.6);yield 1.4;yield*K.bam('Cầm chén chè');kt.keng(1900,.03,.25);{const a=chen.position.clone();che='uong';yield*K.di(.9,u=>{chen.position.lerpVectors(a,trongMay(.1,-.2,-.5),em(u));hien=em(u)})}
 k.noi('Chén chè nóng rẫy, thơm mùi khói, ấm từ tay ấm vào.',3.6);yield*K.bam('Uống một ngụm');yield*K.di(1.1,u=>{quay={u:Math.sin(em(u)*PI)}});kt.xi(700,2,.4,.03);quay=null;yield .4
 const r=yield*K.hoi(VAN+': Lát bật rồng dưới sông, ngắm con nào trước?',[{nhan:'Rồng vàng'},{nhan:'Rồng xanh'},{nhan:'Bát quái ở giữa'}]);tamXem=r
 const TL=[[NINH,'Rồng vàng là tớ đấu dây đấy, sáng nhất sông!'],['Long','Rồng xanh thì phải khen tớ, lội nước cả buổi chiều.'],['bác Hải','Ừ, có bát quái ở giữa thì đôi rồng mới chầu chứ.']][r];n('Long').huongToi(mat());keu(TL[0],TL[1],3.6,2);yield 3.6
 keu('Bình','Dây đấu xong hết rồi! Ra đóng điện thôi!',2.8);n('Bình').huongToi(mat());yield*K.bam('Ra chỗ cầu dao')},
function*(){K.dan(.8,u=>{hien=em(u)});keu('Bình','Cầu dao đây. Để cậu đóng, tớ hô nhé.',3);yield 2.8;n('Bình').noi(1);for(const c of['Một…','Hai…']){k.noi('Cả nhóm: '+c,1.2);kt.o(3);yield .95}k.noi('Cả nhóm: Ba!',2)
 yield*K.bam('Đóng cầu dao');yield*K.di(.28,u=>{dao.rotation.x=tron(1.75,0,u*u)});kt.cach();k.noi('');batT=0;che='sang'
 const c0=k.cam.position.clone(),h0=trongMay(0,0,-3);cam3={p:c0,h:h0};k.may=()=>{k.cam.position.copy(cam3.p);k.cam.lookAt(cam3.h)}
 yield .5;K.dan(1,u=>{hien=1-u});yield*K.di(2.4,u=>{const e=em(u);cam3.p=c0.clone().lerp(P(101.4,.2,1.75),e);cam3.h=h0.clone().lerp(P(116,-.5,3.6),e)});k.noi('Điện chạy dọc hai bên đường, sáng dần lên từng đoạn.',3.4);yield 1
 {const a=cam3.p.clone(),b=cam3.h.clone(),s2=101+[1.4,-1.4,0][tamXem??2];yield*K.di(2.6,u=>{const e=em(u);cam3.p=a.clone().lerp(P(102.5,1.3,1.74),e);cam3.h=b.clone().lerp(P(s2,RXX,1.25),e)})}
 cungNhin();yield()=>batT>8.2;kt.o(9);kt.vo(3);reo=4;k.noi('Mọi người: Ồ… sáng rồi! Đẹp quá!',3.4);yield 3;keu('Tí','Hai con rồng đang chầu kìa! Dưới nước cũng có hai con nữa!',4);n('Tí').nhinDi=P(101,RXX,1.3);yield 3
 k.diToi(102.5,1.3,goc(Math.atan2(cam3.p.x-cam3.h.x,cam3.p.z-cam3.h.z)-huongS(102.5))*180/PI,Math.atan2(cam3.h.y-cam3.p.y,Math.hypot(cam3.h.x-cam3.p.x,cam3.h.z-cam3.p.z)));k.may=null;k.khoa=false;che='';yield .6},
function*(){n(VAN).huongToi(mat()).nhinDi=k.cam.position;keu(VAN,'Năm nào giăng xong đứng đây nhìn cũng thấy Tết về thật rồi.',4.4);yield 5;k.noi('Đi một vòng ngắm đoạn đường vừa giăng xong.',4)
 yield*K.bam('Về thôi, khuya rồi');k.khoa=true;k.ket('Đèn đã giăng','Cả đoạn đường trước Đền Tây sáng bừng. Mai ra Cồn Chùa mời các cụ, ngày kia là Ba mươi.',[['Mời các cụ về ăn Tết',()=>k.tiep(8)],['Giăng lại từ đầu',()=>k.tiep(3)],['Về màn đầu',()=>k.veDau()]])}]
// chặng đổi chỗ thì tối màn rồi dựng cảnh, còn lại nối liền
const DOICHO=[1,3,7,8]
function*kich(i0,mo){k.gio('Tối 28 Tết');if(mo)yield*K.toi(()=>datViec(i0),500);else datViec(i0);for(let i=i0;i<VIEC.length;i++){if(i>i0){if(DOICHO.includes(i)){yield*K.toi(()=>datViec(i));k.noi('')}else K.chang(i)}yield*VIEC[i]()}}
const chay=(i,mo)=>K.bat(()=>kich(i,mo))
let reo=0
const mat0=(s,d)=>P(s,d,1.6)
// đưa đồ lên cho Ninh: 0 lồng đèn, 1 cuộn dây
function*dua(l){const h=n(NINH),a=V(0,0,0),b=V(0,0,0);che='chuyen';k.cam.updateMatrixWorld();a.copy(l?trongMay(.12,-.24,-.75):trongMay(.12,-.2,-1.02));h.nhinDi=k.cam.position;const cho=()=>thang.localToWorld(V(-.12,2.22,-.2));yield*K.di(.95,u=>{const e=em(u);b.copy(cho());h.voi(0,b);h.voi(1,b.clone().add(V(0,.02,.05)));const p=a.clone().lerp(b,e);p.y+=Math.sin(u*PI)*.12;if(l)cuon.position.copy(p);else datLo(0,p,.78,0,Math.sin(u*9)*.06,TAT);hien=1-em(Math.min(1,u*1.6))});kt.keng(520,.03,.2)
 h.cui=.05;che=l?'cam2':'cam1'}
// giữ thang thăng bằng trong g giây; câu nói xen theo giây
function*giu(g,cau){day=0;lech=.03;vl=0;giuV=0;gioT=0;k.haiNut('Đẩy trái','Đẩy phải',(b,x)=>{K.lam++;day=x?b:day===b?0:day});let i=0;yield dt=>{gioT+=dt;vl+=(Math.sin(gioT*.9+1)*.055+Math.sin(gioT*2.3)*.035+lech*.35-day*-.2-vl*1.6)*dt;lech=kep(lech+vl*dt*1.35,-.085,.085);if(Math.abs(lech)>=.085)vl*=.3;const on=Math.abs(lech)<.045;giuV+=dt/g*(on?1.15:.5);k.thanh(giuV,on?'Thang vững':lech>0?'Thang ngả phải':'Thang ngả trái');if(i<cau.length&&gioT>cau[i][0]){const c=cau[i++];keu(c[1],c[2],2.8,c[3])}return giuV>=1};k.haiNut(null);k.thanh(null);day=0;K.dan(.6,(q=>u=>{lech=q*(1-em(u))})(lech))}
function*mocXong(){const h=n(NINH),e=LV.tuan,a=V(0,0,0);lo.getMatrixAt(0,XX);a.setFromMatrixPosition(XX);che='chuyen';yield*K.di(.6,u=>{const p=a.clone().lerp(e.p,em(u));datLo(0,p,.78,0,0,TAT);h.voi(0,p);h.voi(1,p)});kt.moc();anLo(0);datMT(e,e.M);mauLong(e,TAT);K.dan(.12,()=>mauLong(e,1),.3,()=>K.dan(.1,()=>mauLong(e,TAT),.5,()=>K.dan(.5,u=>mauLong(e,tron(TAT,.8,u)),.2)));h.nghi();h.tay(1,.2,.05,.4);yield .5}
// mình móc đèn trên dây, bạn bên kia kéo sang
function*moc(i,cau){const e=DAY.l[i],f=DAY.c[i],u0=.955,a=trongMay(.08,-.14,-1.0),b=DAY.f(u0),L=n('Long');che='chuyen';yield*K.di(.75,u=>{const p=a.clone().lerp(b,em(u));datLo(0,p,1,0,0,TAT);hien=1;tamTay=p});kt.moc();yield .15;anLo(0)
 const ma=(m0,x,lac)=>{const p=DAY.f(x),q=V(0,0,0),r=new T.Quaternion(),s=V(1,1,1);m0.decompose(q,r,s);r.premultiply(new T.Quaternion().setFromAxisAngle(V(0,0,1).applyAxisAngle(V(0,1,0),huongS(92)),lac));return[p,r,s]};datMT(e,XX.compose(...ma(e.M,u0,0)));yield*K.di(.35,u=>{mauLong(e,tron(TAT,1.15,u))});K.dan(.7,u=>{hien=1-em(u)});if(cau)keu(cau[0],cau[1],3.2,i===1?3:0);L.nhinDi=e.p
 const s0=1.0+(u0-DAY.u[i])*1.6;let t=0;yield*K.di(s0,u=>{const v=em(u),x=tron(u0,DAY.u[i],v);t=u*s0;datMT(e,XX.compose(...ma(e.M,x,Math.sin(t*7)*.16*(1-u))));if(f){const q=tron(u0+.05,DAY.uc[i],v),p=DAY.f(Math.min(q,.99));p.y=f.p.y+(p.y-DAY.f(DAY.uc[i]).y);const r=new T.Quaternion(),s=V(1,1,1),z=V(0,0,0);f.M.decompose(z,r,s);datMT(f,XX.compose(p,r,s))}for(const j of[0,1])L.tay(j,j?.1:-.1,.42+.16*Math.sin(t*6+j*PI),.36)});datMT(e,e.M);if(f)datMT(f,f.M);L.nghi();yield .3}
let tamTay=null
const tren=x=>{k.may=x?()=>{const c=k.cam;c.position.y=4.62+Math.sin(k.gioU.value*.9)*.012}:null}
const khoiDau=()=>{lech=vl=day=0;batT=-1;sang=0;iLed=iLong=0;reo=0;hien=0;quay=null;che='';tamTay=null;k.may=null;for(const l of nhomCu)l.visible=false;for(const l of matBQ)l.visible=false
 for(const e of LED){if(e.tay)datMT(e,KHONG);mauLed(e,TOI)}for(const e of LONG){if(e.tay)datMT(e,KHONG);mauLong(e,e.tay?1:TAT)}for(const e of DAY.l)datMT(e,KHONG);for(const e of DAY.c)datMT(e,KHONG)
 LV.tuan=LONG.filter(e=>!e.tay&&e.d>3.8).sort((a,b)=>Math.abs(a.s-88)-Math.abs(b.s-88))[0];datMT(LV.tuan,KHONG);DAY.uc=DAY.c.map((_,i)=>(i*2+1.5)/7);for(let i=0;i<8;i++)anLo(i);[[86.45,2.25,.5],[86.2,2.6,.52],[85.95,2.35,.5],[86.05,2.75,.48]].forEach(([s,d,y],i)=>datLo(i+1,P(s,d,y+.12),.8,i,0,TAT))
 dao.rotation.x=1.75;chen.visible=true;chen.position.copy(P(86.0,-1.86,.42));cuon.visible=true;cuon.position.copy(P(87.3,1.6,.06));danXem.visible=false;for(let i=0;i<96;i++)quang.dat(i,null,0,0,0)}
const O={ten:'Giăng đèn',mota:'Tối thanh niên làng giăng đèn',anDan:true,
bat(){if(!xong)dung();G.visible=true;k.datDem(true);tamXem=null;chay(+window.LGTHU||0,0);this.buoc(0)},
lui(){return G.visible&&K.lui(i=>chay(i,1))},
buoc(dt){const t=k.gioU.value;if(k.may){k.may(0);k.cam.updateMatrixWorld()}K.buoc(dt);if(!G.visible)return;if(k.may)k.may(0)
 for(const i in ng){const p=ng[i];p.buoc(dt,t);const w=p.g.getWorldPosition(V(0,0,0)),c=k.cam.position;p.g.visible=(w.x-c.x)**2+(w.z-c.z)**2>.42||Math.abs(w.y+1-c.y)>1.6}
 // thang, người trên thang
 thang.rotation.x=0;thang.rotation.z=0;thang.quaternion.setFromEuler(new T.Euler(0,thang.rotation.y,0));thang.quaternion.multiply(new T.Quaternion().setFromAxisAngle(V(1,0,0),lech))
 const h=n(NINH);if(che==='cam1'||che==='cam2'){thang.updateMatrixWorld(true);const q=thang.localToWorld(V(1.02,3.85+Math.sin(t*2.2)*.05,.12+Math.sin(t*1.3)*.08));h.voi(0,q);h.voi(1,q.clone().add(V(.06,.03,.06)));h.nhinDi=q;if(che==='cam1')datLo(0,h.banTay(0,V(0,0,0)),.78,0,Math.sin(t*3)*.07+lech,TAT);else{h.banTay(0,cuon.position);cuon.position.y-=.12;cuon.rotation.set(1.2,t*.6,0)}}else if(che!=='chuyen'&&h.g.parent===thang&&che!=='dua'&&che!=='dua2'){h.tay(1,.18,.22,.34);h.tay(0,-.12,.3,.36)}else if(che==='dua'||che==='dua2'){h.tay(0,-.32,-.12,.3);h.tay(1,.2,.2,.32);h.nhinDi=k.cam.position}
 // tay mình
 const c=k.cam;c.updateMatrixWorld();tay.visible=false;tayT.visible=false;const Tm=(a,b,ea,eb)=>{tay.visible=true;tay.dat(0,a,ea||a.clone().add(trongMay(-.28,-.42,.28).sub(c.position)));tay.dat(1,b,eb||b.clone().add(trongMay(.3,-.42,.3).sub(c.position)))}
 if(che==='dua'){const y=tron(-1.1,-.2,hien),p=trongMay(.12,y,-1.02);datLo(0,p,.78,t*.05,Math.sin(t*1.7)*.03,TAT);Tm(p.clone().add(trongMay(-.19,-.27,.12).sub(c.position)),p.clone().add(trongMay(.19,-.27,.12).sub(c.position)))}
 else if(che==='dua2'){const p=trongMay(.12,tron(-.9,-.24,hien),-.75);cuon.position.copy(p);cuon.rotation.set(.9,0,.2);Tm(p.clone().add(trongMay(-.17,-.02,.06).sub(c.position)),p.clone().add(trongMay(.17,-.02,.06).sub(c.position)))}
 else if(che==='cam1'||che==='cam2'){tayT.visible=true;tayT.dat(0,V(.4,1.42,.27),V(-.2,1.1,.55));tayT.dat(1,V(.4,1.3,-.27),V(-.32,1.02,.1))}
 else if(che==='tren'&&quay){const p=trongMay(.08,tron(-1.3,-.14,hien),-1.0);datLo(0,p,1,t*.05,Math.sin(t*1.4)*.03,TAT);Tm(p.clone().add(trongMay(-.24,-.3,.12).sub(c.position)),p.clone().add(trongMay(.24,-.3,.12).sub(c.position)))}
 else if(che==='chuyen'&&k.may&&tamTay&&hien>0){const e=1-hien,p=tamTay.clone();p.addScaledVector(trongMay(0,-1,.2).sub(c.position),e*.9);Tm(p.clone().add(trongMay(-.12,-.02,.05).sub(c.position)),p.clone().add(trongMay(.12,-.02,.05).sub(c.position)))}
 else if(che==='uong'){const m=quay?quay.u:0,p=trongMay(.1-.1*m,-.2+.09*m,-.5+.26*m);if(hien>=1)chen.position.copy(p);chen.quaternion.copy(c.quaternion).multiply(new T.Quaternion().setFromAxisAngle(V(1,0,0),m*.8+.12));const q=chen.position;tay.visible=true;tay.t[0].visible=false;tay.dat(1,q.clone().add(trongMay(.045,.0,.02).sub(c.position)),q.clone().add(trongMay(.3,-.4,.22).sub(c.position)))}
 else if(che==='dao'||che==='sang'){const p=dao.localToWorld(V(0,.19,.09));const e=che==='sang'?1-hien:1-hien;p.addScaledVector(trongMay(.3,-.8,.6).sub(c.position),e);tay.visible=hien>.02;tay.t[0].visible=false;tay.dat(1,p,p.clone().add(trongMay(.3,-.3,.45).sub(c.position)))}
 if(che!=='uong'&&che!=='dao'&&che!=='sang')tay.t[0].visible=true
 if(che==='che')chen.quaternion.identity()
 // hơi chè bốc lên từ ấm và chén
 const gocHoi=che==='uong'?chen.position:P(86.2,-2.05,.6);hoi.children.forEach((q,i)=>{const u=(t*.35+i/5)%1;q.position.copy(gocHoi).add(V(Math.sin(t+i*2)*.025*u,.05+u*.3,Math.cos(t*.8+i)*.02*u));q.scale.setScalar(.05+u*.16);q.material.opacity=(che==='uong'||che==='che'?.5:.3)*Math.sin(u*PI)})
 // ánh sáng: tối lúc đầu, sáng dần khi đóng điện
 const tr=batT>=0;if(tr){batT+=dt;while(iLed<LED.length&&LED[iLed].t<=batT){const e=LED[iLed++];if(!e.tay)mauLed(e,e.c)}while(iLong<LONG.length&&LONG[iLong].t<=batT){const e=LONG[iLong++];if(!e.tay&&(e.v||0)<1){if(DAY.l.includes(e)||e===LV.tuan)mauLong(e,1);else K.dan(.35,u=>mauLong(e,tron(TAT,1,u)))}}if(batT>9.3)for(const l of matBQ)l.visible=true}
 const a=tr?kep(batT/6):0,b=tr?kep((batT-6.3)/2.2):0,hD=DT?1.5:1.15;k.he.intensity=tron(hD*.62,hD,a);k.nang.intensity=tron(.2,.3,a)
 const treo=DAY.l.filter(e=>e.v>.5).length/4;denSo(0,tr?P(102,1.2,3.8):P(89.2,.6,1.75),tr?'#ff9a5a':'#ffe2b0',tr?tron(6,26*a,a):che==='tren'||che==='chuyen'?15:che==='che'||che==='uong'?8:16,DT?20:16);denSo(1,che==='dao'||tr?P(103.9,3.0,2.4):P(86.3,-1.6,2.2),che==='dao'?'#ffd9a0':'#ffb878',che==='dao'?9:tr?tron(9,4,a):che==='che'||che==='uong'?10:5,14)
 denSo(2,tr?P(105.6,8.4,2.2):P(92,-.2,4.6),tr?'#ffc030':'#ff7a3a',tr?b*38:treo*17,20);denSo(3,tr?P(96.6,8.4,2.2):P(100.5,-4,3),tr?'#3cff6a':'#ffcf90',tr?b*30:5,20);for(let i=4;i<den.length;i++)denSo(i,[P(88,0,4),P(114,0,4),P(80,2,4)][i-4],'#ff8a4a',a*14,17)
 rongDen.forEach(l=>{l.intensity=26*b})
 // quầng sáng quanh đèn đã bật
 let i=0;for(const e of LONG){if(i>70)break;if(e.v>.3&&!e.tay&&e.p.distanceToSquared(c.position)<70*70){e.o.getMatrixAt(e.i,XX);const q=V(0,0,0).setFromMatrixPosition(XX);q.y-=.3;quang.dat(i++,q,'#ff5a24',.95,.42*Math.min(1,e.v))}}quang.dat(i++,hopDen.position,'#ffe6b8',.7,.55);if(b>0){quang.dat(i++,P(106.5,RXX,1.3),'#ffb020',6,.13*b);quang.dat(i++,P(95.5,RXX,1.3),'#30ff60',6,.1*b);quang.dat(i++,P(101,RXX,1.3),'#ff3a20',3,.2*b)}for(;i<96;i++)quang.dat(i,null,0,0,0);quang.buoc()
 // reo mừng
 if(reo>0){reo-=dt;for(const[j,m]of['Tí','Bống','Mai',NINH,VAN,'Long'].entries()){const p=n(m),y=Math.abs(Math.sin(t*(7+j*.4)+j))*(j<2?.2:.05);p.g.position.y=.03+y*Math.min(1,reo);p.tay(0,-.24,.78+.08*Math.sin(t*9+j),.12).tay(1,.24,.78+.08*Math.cos(t*9+j),.12);if(reo<=0){p.nghi();p.g.position.y=.03}}}},
tat(){K.tat();if(!xong)return;G.visible=false;k.may=null;for(const l of[...nhomCu,...matBQ])l.visible=true;for(const e of LED){mauLed(e,e.c);if(e.tay)datMT(e,e.M)}for(const e of LONG){mauLong(e,1);datMT(e,e.M)}for(const e of CO)datMT(e,e.M);for(const l of den){l.userData.giu=0;l.distance=DT?22:17}k.anhSang()}}
return O}
