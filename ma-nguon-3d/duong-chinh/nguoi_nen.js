// Người đi lại nền: các mẫu người (già, trẻ, béo, gầy), hai mức chi tiết, nhuộm màu áo quần riêng từng người
import * as T from 'three'
import{Gom,mauCua}from'./hinh_nguoi.js'
import{dungNguoi}from'./dung_nguoi.js'
import{VAI}from'./quan_ao.js'
const PI=Math.PI

// Vật liệu người đi: kh 1,2 chân; 3,4 tay; 7 tà áo, váy; nh 1 nhuộm màu áo mA, 2 màu quần mQ.
// Khuôn cũ chỉ có kh và pha vẫn chạy như trước
export const vaNguoi=m=>{
  m.onBeforeCompile=s=>{
    s.vertexShader='attribute float kh;attribute float pha;attribute float nh;attribute vec3 mA;attribute vec3 mQ;\n'+s.vertexShader.replace('#include <color_vertex>',`#include <color_vertex>
 if(nh>.5)vColor.rgb*=nh>1.5?mQ:mA;`).replace('#include <begin_vertex>',`#include <begin_vertex>
 if(pha>=0.){
  float si=sin(pha);
  if(kh>.5&&kh<2.5){
   float b=kh<1.5?1.:-1.,g=si*b*.52*clamp(.4-(transformed.y-.92)*3.,0.,1.);
   float k=(.12+.95*max(0.,-cos(pha)*b))*smoothstep(.57,.43,transformed.y);
   vec2 q=vec2(transformed.y-.5,transformed.z-.02);float c=cos(k),n=sin(k);
   q=vec2(q.x*c-q.y*n,q.x*n+q.y*c)+vec2(.5-.92,.02);
   c=cos(g);n=sin(g);transformed.y=.92+q.x*c-q.y*n;transformed.z=q.x*n+q.y*c;
  }else if(kh>2.5&&kh<4.5){
   float g=si*(kh<3.5?-.42:.42);float c=cos(g),n=sin(g);vec2 q=vec2(transformed.y-1.43,transformed.z);
   transformed.y=1.43+q.x*c-q.y*n;transformed.z=q.x*n+q.y*c;
  }else if(kh>6.5){
   float q=max(0.,.86-transformed.y);transformed.z+=(transformed.z>0.?1.:-1.)*(.04+.5*abs(si))*q;transformed.x*=1.+.12*abs(si)*q;
  }
  if(kh<.5||(kh>2.5&&kh<4.5)){float w=.075*si*smoothstep(.95,1.35,transformed.y)*(1.-smoothstep(1.52,1.62,transformed.y));transformed.xz=mat2(cos(w),sin(w),-sin(w),cos(w))*transformed.xz;}
  transformed.y+=abs(cos(pha))*.022;
 }`)
  }
  m.customProgramCacheKey=()=>'nguoi-di';return m
}

// quang gánh: đòn cong trên vai phải, hai thúng rau hoa
const quangGanh=(g,ct)=>{
  const x=.16,y=1.49;g.day([[x,y-.05,-.72],[x,y+.025,-.35],[x,y+.03,0],[x,y+.025,.35],[x,y-.05,.72]],[.0].length?()=>[.02,.011]:0,'#b98f4e',ct?8:3,ct?6:3)
  for(const s of[-1,1]){const z=s*.7;for(let i=0;i<(ct?4:2);i++){const a=i*PI/2+PI/4;g.day([[x,y-.05,z],[x+.2*Math.cos(a),.44,z+.2*Math.sin(a)]],.004,'#8a6a3a',1,3)}
    g.vanh((ct?[[.26,.12],[.3,.17],[.42,.225],[.45,.23]]:[[.27,.14],[.45,.23]]).map(([h,r])=>({c:[x,h,z],a:r,b:r})),ct?12:6,(p,i)=>i%2?'#a57c42':'#b98f52',{nap:false});g.luoi(1,ct?12:6,(i,j,n=ct?12:6)=>[x+i*.215*Math.sin(j/n*2*PI),.43,z+i*.215*Math.cos(j/n*2*PI)],'#5c4426',{kin:true,huong:[0,1,0]})
    const M=s>0?['#5f9a3c','#4c8038','#7fb04a']:['#f0b83c','#e8a02a','#ffd24a'];for(let i=0;i<(ct?9:3);i++){const a=i*2.4,r=.15*Math.sqrt((i+.5)/9);g.cau([x+r*Math.cos(a),.48,z+r*Math.sin(a)],.062,M[i%3],[1,.8,1],ct?6:4)}}
}
// cành đào vác vai
const canhDao=(g,ct)=>{
  const P=[[.17,1.2,.36],[.17,1.47,.02],[.18,1.75,-.32],[.2,2.05,-.62]];g.day(P,t=>.014-.008*t,'#4a3126',5,4);let h=7;const r=()=>(h=h*16807%2147483647)/2147483647,n=ct?64:20
  for(let i=0;i<(ct?7:3);i++){const t=.45+.5*i/7,b=[.18+(r()-.5)*.7,1.5+t*.75+(r()-.2)*.2,-.1-t*.6+(r()-.5)*.5];g.day([[.18,1.36+t*.68,-.02-t*.6],b],.005,'#4a3126',1,3);for(let j=0;j<n/7;j++){const k=.35+.7*r();g.cau([.18+(b[0]-.18)*k+(r()-.5)*.05,1.36+t*.68+(b[1]-1.36-t*.68)*k+(r()-.5)*.05,-.02-t*.6+(b[2]+.02+t*.6)*k+(r()-.5)*.05],ct?.022:.038,['#f59ab8','#ffb6cc','#e8628c'][j%3],[1,.7,1],4)}}
}
// túi xách tay phải, đung đưa theo tay
const tuiTay=(g,o,mau)=>{const x=VAI(o)+.06,k=g.kh;g.kh=4;for(const s of[-1,1])g.day([[x,.74,.05+s*.02],[x,.66,.05+s*.05]],.004,mau,1,3);g.hop(.09,.24,.26,x,.54,.05,mau);g.hop(.092,.05,.262,x,.62,.05,'#f3e6c8');g.kh=k}
const TRANG='#ffffff',N={mau:TRANG,quan:TRANG,nhuom:1,nhuomQuan:1,khTa:7,phu:'#2a2c34'}
// mỗi mẫu: cách ăn mặc, bảng màu áo, màu quần, cỡ người [cao], bề ngang
const MAU=[
  {o:{ao:'khoac',kieuQuan:'au',kieuGiay:'da',kieu:'re',da:'#cf9a74'},A:['#35507a','#5a4a3a','#3f5a48','#6b2f35','#3a3f4a'],Q:['#262b38','#3a3f55','#4a4238']},
  {o:{ao:'phao',kieuQuan:'bo',kieuGiay:'thethao',kieu:'ngan',mu:'len',mauMu:'#3a3f4a',tuoi:1,rauLun:1},A:['#b5402f','#2f5a7a','#c98b2f','#2f3a44','#3f7a5a'],Q:['#3a4f72','#2b3142']},
  {o:{nu:1,ao:'phaodai',kieuQuan:'legging',kieuGiay:'boot',kieu:'dai',khan:'len',mauKhan:'#efe4d0',tuoi:1,da:'#e6b792'},A:['#b8324c','#e6d8c0','#4d6a8a','#3a3a44','#d86a8a'],Q:['#23232b']},
  {o:{nu:1,ao:'mangto',kieuQuan:'legging',kieuGiay:'boot',kieu:'vai',khan:'len',mauKhan:'#8c2f46',tuoi:2,da:'#e0ae88'},A:['#b89468','#8a8f98','#7a3a44','#d8cbb4'],Q:['#23232b','#33303a']},
  {o:{ao:'bodoi',kieuQuan:'kaki',kieuGiay:'toong',mu:'coi',tuoi:3,toc:'#cfcac2',nhan:1,da:'#c08a62'},A:['#6b7548','#7a7a58','#5f6b52'],Q:['#5a6340','#4a4a44'],cao:[.88,.93]},
  {o:{nu:1,ao:'bong',kieuQuan:'lua',kieuGiay:'le',mu:'mo',tuoi:3,toc:'#d5d2cb',nhan:1,da:'#c98f68',beo:1.12,xach:'#c8452f'},A:['#5b2a4b','#3f4d3a','#6b3a2a','#38406a'],Q:['#1b1a1e'],cao:[.82,.87]},
  {o:{nu:1,ao:'baba',kieuQuan:'lua',kieuGiay:'toong',mu:'non',kieu:'bui',khan:'ran',tuoi:2,da:'#cf9a74',ganh:1,hd:[[-.215,.86,.045],[.16,1.42,.3]]},A:['#7a4a6d','#3f7a6a','#8a5a3a','#4d5f9c'],Q:['#1d1b20'],cao:[.86,.9]},
  {o:{nu:1,ao:'aodai',kieuQuan:'lua',kieuGiay:'caogot',kieu:'dai',tuoi:1,da:'#e6b792',hoa:'#f0c860',vien:'#f0d080',son:'#c8283c'},A:['#c8283c','#e86a92','#f0b83c','#2f7f8a','#f2ece2'],Q:['#f7f2ea'],cao:[.9,.94]},
  {o:{ao:'vest',kieuQuan:'au',kieuGiay:'da',kieu:'vuot',cavat:'#8e1f2a',tuoi:2,da:'#cf9a74',beo:1.12},A:['#2a3040','#4a4038','#5a6070'],Q:['#23262f']},
  {o:{ao:'gile',kieuQuan:'au',kieuGiay:'da',kieu:'hoi',kinh:1,tuoi:2,da:'#d6a27c',beo:1.32,xach:'#d8b05a'},A:['#7a4a2a','#35507a','#6b2f35','#5a5f4a'],Q:['#3a3630','#2b3142'],cao:[.89,.93]},
  {o:{ao:'len',kieuQuan:'bo',kieuGiay:'vai',kieu:'cua',tuoi:1,da:'#bf875f',dao:1,beo:.93,hd:[[-.23,.86,.045],[.17,1.27,.33]]},A:['#c9b48a','#3f5a7a','#8c2f36','#4a6a4a'],Q:['#3a4f72','#2b3142'],cao:[.93,.98]},
  {o:{nu:1,ao:'lencao',kieuQuan:'vay',tat:'#2a2730',kieuGiay:'boot',kieu:'duoi',tuoi:1,da:'#e6b792',beo:.93},A:['#e8dcc8','#c83a4a','#e8a8b8','#5a7a6a'],Q:['#33405e','#5a3a2a','#26262e'],cao:[.88,.92]},
  {o:{ao:'the',kieuQuan:'lua',kieuGiay:'guoc',mu:'xep',tuoi:3,toc:'#e4e1da',rau:'#ece9e2',nhan:1,da:'#c98f68',beo:.94,gay:1,hd:[[-.23,.86,.045],[.25,.98,.26]]},A:['#1d2028','#22386e','#4a1f28'],Q:['#efe9dc'],cao:[.87,.91]},
  {o:{ao:'hoodie',kieuQuan:'bo',kieuGiay:'thethao',kieu:'ngan',mu:'luoi',mauMu:'#2a2c34',tuoi:1,tui:'lo',mauTui:'#3a4a5a',da:'#d29b73'},A:['#8a8f98','#c8452f','#3a5a48','#e0b84a','#2f3a5a'],Q:['#2b3142','#4a5a78']},
  {o:{nu:1,ao:'da',kieuQuan:'au',kieuGiay:'haigom',kieu:'xoan',tuoi:2,da:'#dba680',tui:'cheo',beo:1.18,son:'#b8323a'},A:['#6b2a3a','#4a3a5a','#8a6a48','#2f4a4a'],Q:['#23232b'],cao:[.85,.89]},
  {o:{ao:'caro',kieuQuan:'au',kieuGiay:'toong',kieu:'ngan',tuoi:2,rau:'#17120f',rauDai:0,da:'#b98058',beo:1.0},A:['#c8583a','#5a7a9a','#7a8a5a'],Q:['#4a4238','#262b38']},
  // trẻ con
  {tre:1,o:{ao:'phao',kieuQuan:'bo',kieuGiay:'thethao',mu:'lentai',tuoi:0,da:'#e6b18b'},A:['#e0a321','#d8443a','#3b83d6','#4aa05a'],Q:['#33405e','#4a4238']},
  {tre:1,o:{nu:1,ao:'len',kieuQuan:'vay',tat:'#e8e2d6',kieuGiay:'thethao',kieu:'hai',tuoi:0,da:'#ecbd98'},A:['#e2506a','#ea8fb0','#f0b83c','#7a5ab0'],Q:['#33405e','#8c2f46']},
  {tre:1,o:{ao:'khoac',kieuQuan:'thethao',kieuGiay:'thethao',kieu:'mai',tuoi:0,tui:'lo',mauTui:'#c8322a',khan:'do',da:'#dba67e'},A:['#2f5fa8','#3a5a48'],Q:['#26304a']},
  {tre:1,o:{nu:1,ao:'aodai',kieuQuan:'lua',kieuGiay:'le',kieu:'tet',mu:'nit',tuoi:0,da:'#ecbd98',hoa:'#ffe08a',vien:'#ffe08a'},A:['#d8283c','#f0a03c','#e86a92'],Q:['#f7f2ea']}]
// dựng khuôn; mỗi mẫu {g gần, x xa, k:'nguoi', tre, d mô tả}
export const khuonNen=()=>MAU.map(d=>{
  const dung=ct=>{
    const g=new Gom(),o={...N,...d.o};if(d.tre)o.dauTo=1.26;o.quanTat=0;dungNguoi(g,o,ct)
    if(o.ganh)quangGanh(g,ct);if(o.dao)canhDao(g,ct);if(o.xach)tuiTay(g,o,o.xach)
    if(o.gay)g.day([[.26,1.02,.3],[.26,0,.36]],.012,'#6b4a2a',2,5)
    return g.khuon('kh','nh')
  }
  return{g:dung(1),x:dung(0),k:'nguoi',tre:!!d.tre,d}
})
// chia người vào các mẫu, chọn màu và vóc người; DAN: danh sách từ chay.js
export const chiaNguoi=(LOAI,DAN)=>{
  let h=20271;const r=()=>(h=h*16807%2147483647)/2147483647,L=LOAI.map((l,j)=>[l,j]).filter(([l])=>l.k==='nguoi'),lon=L.filter(([l])=>!l.tre),be=L.filter(([l])=>l.tre);let i=0,b=0
  // đi lần lượt các mẫu theo thứ tự xáo trộn để hai người gần nhau không giống nhau
  for(const a of DAN){if(a.k!=='nguoi')continue
    const tre=a.c<.8,[l,j]=tre?be[(b++*3+(r()*2|0))%be.length]:lon[(i++*7+(r()*3|0))%lon.length],c=l.d.cao||(tre?[.55,.7]:[.91,.97])
    a.j=j;a.c=c[0]+(c[1]-c[0])*r();a.w=tre?1:.95+r()*.13;a.mA=mauCua(l.d.A[r()*l.d.A.length|0]).toArray();a.mQ=mauCua(l.d.Q[r()*l.d.Q.length|0]).toArray()}
}
// hai lưới nhân bản cho một mẫu
export const luoiNen=(l,n,m,sc)=>{
  const tao=(g)=>{const o=new T.InstancedMesh(g,m,n);for(const[k,s]of[['pha',1],['mA',3],['mQ',3]]){const a=new T.InstancedBufferAttribute(new Float32Array(n*s),s);a.setUsage(T.DynamicDrawUsage);g.setAttribute(k,a)}o.instanceMatrix.setUsage(T.DynamicDrawUsage);o.frustumCulled=false;o.receiveShadow=true;o.count=0;sc.add(o);return o}
  l.m=tao(l.g);l.mx=tao(l.x)
}
// ghi một người vào lưới gần hoặc xa, cập nhật cuối khung
export const ghiNen=(l,gan,X,a)=>{const m=gan?l.m:l.mx,i=m.count++,g=m.geometry.attributes;m.setMatrixAt(i,X);g.pha.setX(i,a.p%(2*PI)+(a.p<0?2*PI:0));g.mA.setXYZ(i,...a.mA);g.mQ.setXYZ(i,...a.mQ)}
export const xongNen=l=>{for(const m of[l.m,l.mx]){m.visible=m.count>0;if(!m.count)continue;m.instanceMatrix.needsUpdate=true;const g=m.geometry.attributes;g.pha.needsUpdate=g.mA.needsUpdate=g.mQ.needsUpdate=true}}

// người đứng yên: mỗi ô hai lưới gộp, tự đổi theo khoảng cách tới máy quay
export const dungNguoiTinh=(kho,sc,DT)=>{
  const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.85})
  for(const l of kho.values()){
    const c=new T.Vector3();for(const a of l)c.add(a.p);c.multiplyScalar(1/l.length)
    const gop=k=>{const g=new Gom(),v=new T.Vector3(),w=new T.Matrix3();for(const a of l){const s=a[k],b=g.p.length/3;w.getNormalMatrix(a.m);for(let i=0;i<s.p.length;i+=3){v.set(s.p[i],s.p[i+1],s.p[i+2]).applyMatrix4(a.m).sub(c);g.p.push(v.x,v.y,v.z);v.set(s.n[i],s.n[i+1],s.n[i+2]).applyMatrix3(w).normalize();g.n.push(v.x,v.y,v.z);g.m.push(s.m[i],s.m[i+1],s.m[i+2])}for(const i of s.ix)g.ix.push(b+i)}return g.khuon()}
    const o=new T.LOD(),a=new T.Mesh(gop('gan'),m),b=new T.Mesh(gop('xa'),m);a.castShadow=a.receiveShadow=b.receiveShadow=true;o.addLevel(a,0);o.addLevel(b,DT?22:55,.05);o.position.copy(c);sc.add(o)
  }
  kho.clear()
}

// ===== hai mức chi tiết cho đoàn người nhân bản (đoàn rước, người xem hội): ở gần dùng khuôn đủ nét, ở xa khuôn gọn, ngoài khung hình thì bỏ =====
const KH_=new T.Frustum(),PV_=new T.Matrix4(),TAM_=new T.Vector3(),CAM_=new T.Vector3(),CAU_=new T.Sphere(TAM_,1.6)
// chuẩn bị khung nhìn và chỗ đứng máy quay trong hệ toạ độ của lưới
const ngamMay=(m,cam)=>{PV_.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse).multiply(m.matrixWorld);KH_.setFromProjectionMatrix(PV_);CAM_.setFromMatrixPosition(cam.matrixWorld).applyMatrix4(PV_.copy(m.matrixWorld).invert())}
// xếp một người: 0 không vẽ, 1 gần, 2 xa
const xepMuc=(A,i,r2,bk)=>{const k=i*16,c=A[k+5];if(!c)return 0;const x=A[k+12],y=A[k+13],z=A[k+14];TAM_.set(x,y+.95*c,z);CAU_.radius=bk;if(!KH_.intersectsSphere(CAU_))return 0;return(x-CAM_.x)**2+(z-CAM_.z)**2<r2?1:2}
export const bienGan=DT=>DT?121:169 // bình phương khoảng cách đổi mức
// tạo lưới xa đi kèm lưới m; g là khuôn xa
export const themXa=(m,g)=>{
  const n=m.instanceMatrix.count
  for(const t of['pha','vui']){const a=m.geometry.attributes[t];if(a){const b=new T.InstancedBufferAttribute(new Float32Array(n),1);b.setUsage(T.DynamicDrawUsage);b.array.set(a.array);g.setAttribute(t,b)}}
  const x=new T.InstancedMesh(g,m.material,n);x.instanceMatrix.setUsage(T.DynamicDrawUsage);x.frustumCulled=m.frustumCulled=false;x.receiveShadow=m.receiveShadow;x.count=0;m.userData.xa=x;m.parent.add(x);return x
}
// gọi mỗi khung sau khi đã ghi xong m (m.count người đầu): dồn người gần lên đầu, đẩy người xa sang lưới xa
export const tachXa=(m,cam,DT)=>{
  const x=m.userData.xa;if(!x)return
  ngamMay(m,cam);const A=m.instanceMatrix.array,B=x.instanceMatrix.array,p=m.geometry.attributes.pha,q=x.geometry.attributes.pha,r2=bienGan(DT);let a=0,b=0
  for(let i=0;i<m.count;i++){const c=xepMuc(A,i,r2,1.6);if(!c)continue
    if(c===1){if(a!==i){A.copyWithin(a*16,i*16,i*16+16);p.array[a]=p.array[i]}a++}
    else{for(let j=0;j<16;j++)B[b*16+j]=A[i*16+j];q.array[b++]=p.array[i]}}
  m.count=a;m.visible=a>0;x.count=b;x.visible=b>0;m.instanceMatrix.needsUpdate=p.needsUpdate=x.instanceMatrix.needsUpdate=q.needsUpdate=true
}
// đám người đứng yên: giữ bản gốc vị trí riêng, tự chia mức mỗi khi vẽ. Trả về kho có setMatrixAt như lưới thường
export const khoDung=(m,g,cam,DT)=>{
  const x=themXa(m,g),n=m.instanceMatrix.count,A=m.instanceMatrix.array.slice(),V_=m.geometry.attributes.vui&&m.geometry.attributes.vui.array.slice(),r2=bienGan(DT);let cu=''
  const chia=()=>{
    for(let o=m;o;o=o.parent)if(!o.visible&&o!==m)return
    ngamMay(m,cam);const t=[...PV_.copy(cam.matrixWorld).elements].map(v=>v.toFixed(2)).join()+cam.fov+'|'+kho.lan;if(t===cu)return;cu=t
    let a=0,b=0;const M=m.instanceMatrix.array,X=x.instanceMatrix.array,vm=m.geometry.attributes.vui,vx=x.geometry.attributes.vui
    for(let i=0;i<n;i++){const c=xepMuc(A,i,r2,2.4);if(!c)continue;const D=c===1?M:X,k=(c===1?a:b)*16;for(let j=0;j<16;j++)D[k+j]=A[i*16+j];if(V_)(c===1?vm:vx).array[c===1?a:b]=V_[i];c===1?a++:b++}
    m.count=a;x.count=b;m.instanceMatrix.needsUpdate=x.instanceMatrix.needsUpdate=true;if(V_)vm.needsUpdate=vx.needsUpdate=true
  }
  const kho={lan:0,setMatrixAt(i,e){e.toArray(A,i*16)},instanceMatrix:{set needsUpdate(v){kho.lan++}}}
  x.updateMatrixWorld=function(f){T.InstancedMesh.prototype.updateMatrixWorld.call(this,f);chia()}
  return kho
}
