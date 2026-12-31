import{thuNen,moBoNho,buocBoNho,gonKhoi,soBoNho,canNap}from'./bo_nho.js'
import{NHE,TRAN_NET,vaoLai,ghiCho,giuCho,nhipGhi,thuKhiAn}from'./muc_may.js'
import{noiNhanVat}from'./noi_nhan_vat.js'
import{trongCon}from'./con_chua_so.js'
import * as D from './main.js'
import './canh.js'
import './canh2.js'
import './chua.js'
import*as P4 from'./canh3.js'
import*as QUAN from'./canh3_quan.js'
import'./pho_moi.js'
import'./qua_linh.js'
import'./do_thi.js' // khu đô thị: phố, hồ, MTA, Laptop NT, bi-a C4
import'./bida.js'
import{DIA5}from'./cuoi_lang.js'
import{taoAm}from'./am.js'
import{vaNguoi,khuonNen,chiaNguoi,luoiNen,ghiNen,xongNen,dungNguoiTinh}from'./nguoi_nen.js'
import{taoTong,taoTiengChung}from'./tieng_chung.js'
import'./bang_am.js'
import'./thu_am.js'
import{taoDem30}from'./dem30.js'
import{taoToanCanh}from'./toancanh.js'
import{taoKhung,taoNgan}from'./kichban.js'
import{taoBanDo}from'./bando.js'
import*as C1 from'./c1.js'
import*as C2 from'./c2.js'
import*as C3 from'./c3.js'
import*as C4 from'./c4.js'
import*as C6 from'./c6.js'
import*as C7 from'./c7.js'
import*as C8 from'./c8.js'
import*as C9 from'./c9.js'
import*as C11 from'./c11.js'
import*as LOC from'./loc.js'
import*as C10 from'./c10.js'
import{BC_S}from'./c7_bc.js'
import{taoNgaTu}from'./nga_tu.js'
import'./nga_tu_goc.js'
import{taoSan}from'./san_bong.js'
import*as C14 from'./c14.js'
import*as C15 from'./c15.js'
import*as C16 from'./c16.js';import*as C17 from'./c17.js'
import{taoPho,taoTap}from'./quan_cho.js'
import{taoXeMay}from'./xe_may.js'
import*as DAU from'./dau.js'
import{moDauChuong}from'./mo_chuong.js'
import{xepMan}from'./man_dau.js'
import'./chuyen_lang.js'
import{theoDoiChuong}from'./nguoi_lam.js'
import'./con_chua.js'
import'./hoang_cau.js'
import'./chuot_dong.js'
import'./hang_rong.js'
import{cuon}from'./cuon.js'
import{tuyen,GH,NGA,JA,JB,NOI_DAU,CO5}from'./tuyen.js'
import{taoDiTuDo}from'./di_tu_do.js'
import{taoGocNhin}from'./goc_nhin.js'
import{satMay}from'./ne.js'
import{taoVongChon,HINH}from'./vong_chon.js'
import{taoCaiDat}from'./cai_dat.js'
import{taoNhanVat}from'./nhan_vat.js'
import{VIEC,VONG,MOI_KHUNG,CAI_DAT,NOI_THEM,NV}from'./dang_ky.js'
import{noiHuongDan,moHuongDan,lanDau}from'./huong_dan.js'
import{taoGiaoDien,nhomNoi,xepNoi}from'./giao_dien.js'
import{nhayRong}from'./rong_den.js'
import{ganDoan,nhanXeDung,dungVatXa}from'./vat_xa.js'
const{T,Reflector,EffectComposer,RenderPass,UnrealBloomPass,OutputPass,mergeGeometries,PI,V,Q,at,pt,SMAX,LEN2,LEN3,tex,M,sc,B,I,DEN,led,CAY,MV,cauG,SHOP,DEN2,WY,DENDUONG,DAYDIEN,rr,R,pick,sang,add,setKho,mau1,nguoi,xe,xd}=D
const $=i=>document.getElementById(i),TINH=Q.has('s'),DT=Q.has('dt')||(!TINH&&matchMedia('(pointer:coarse)').matches)
// ----- khung vẽ: điện thoại vẽ thẳng, máy tính có thêm hiệu ứng sáng loé
// điện thoại: bóng đổ lấy 5 mẫu thay vì 17
if(DT){const C=T.ShaderChunk,k='shadowmap_pars_fragment',i=C[k].indexOf('SHADOWMAP_TYPE_PCF )'),a=C[k].indexOf('shadow = (',i),b=C[k].indexOf('( 1.0 / 17.0 );',a);if(i>0&&a>0&&b>0){const m=(x,y)=>'texture2DCompare( shadowMap, shadowCoord.xy + vec2( '+x+', '+y+' ), shadowCoord.z )';C[k]=C[k].slice(0,a)+'shadow = ('+[m('0.','0.'),m('dx0','dy0'),m('dx1','dy0'),m('dx0','dy1'),m('dx1','dy1')].join('+')+') * 0.2;'+C[k].slice(b+15)}}
const ren=new T.WebGLRenderer({antialias:DT&&NHE<2,preserveDrawingBuffer:TINH,powerPreference:'high-performance'});let ti=TINH?1:Math.min(devicePixelRatio,DT?Math.min(TRAN_NET,D.MANH?2.2:1.5):1.5);ren.setPixelRatio(ti);ren.setSize(innerWidth,innerHeight);document.body.prepend(ren.domElement);ren.shadowMap.enabled=true;ren.shadowMap.type=DT?T.PCFShadowMap:T.PCFSoftShadowMap;ren.toneMapping=T.ACESFilmicToneMapping
const cam=new T.PerspectiveCamera(+Q.get('fov')||62,innerWidth/innerHeight,.12,900)
for(const[k,P]of DAYDIEN){setKho(k);add('tron',new T.TubeGeometry(new T.CatmullRomCurve3(P),DT?7:14,.011,3),'#0d0e10')}
// ----- lưới chỗ đi được, dựng từ hình khối trước khi gộp
const DTD=taoDiTuDo({T,D,sc,P4,GH,tuyen,s:()=>s});DTD.dung(B,I)
import{khoiTaoKhu,buocKhu,denNgay,KHU}from'./khu_vuc.js';for(const k in M)M[k].userData.chung=true;khoiTaoKhu({sc,quet:g=>DTD.quetNhom(g)})
import'./toancanh_moi.js' // toàn cảnh: các khu mở rộng, nạp sau mọi khu
import{gomXa}from'./toancanh_gom.js';gomXa(B,D) // toàn cảnh: rút gọn khối nhà trước khi gộp
// ----- gộp khối, nén: pháp tuyến 8 bit, màu 16 bit
const KHOI_LANG=[...B.keys()] // tên khối theo thứ tự đưa vào cảnh, cho vat_xa.js
const VU2=[],NHO=DT;let dinh=0;for(const[k,g]of B){const[m]=k.split('|');let n=0;for(const q of g)n+=q.attributes.position.count;dinh+=n;const p=new Float32Array(n*3),nn=new Int8Array(n*4),cc=new Uint16Array(n*4),uu=M[m].map?new Float32Array(n*2):null;let o=0;for(const q of g){const a=q.attributes,c=a.position.count;p.set(a.position.array,o*3);if(uu)uu.set(a.uv.array,o*2);for(let i=0;i<c;i++){for(let j=0;j<3;j++){nn[(o+i)*4+j]=Math.max(-127,Math.min(127,a.normal.array[i*3+j]*127));cc[(o+i)*4+j]=Math.min(65535,a.color.array[i*3+j]*.5*65535)}cc[(o+i)*4+3]=65535}o+=c}
 const x=new T.BufferGeometry();x.setAttribute('position',new T.BufferAttribute(p,3));x.setAttribute('normal',new T.BufferAttribute(nn,4,true));x.setAttribute('color',new T.BufferAttribute(cc,4,true));if(uu)x.setAttribute('uv',new T.BufferAttribute(uu,2));g.length=0;x.computeBoundingSphere();x.userData.khoi=1;const me=new T.Mesh(x,M[m]);me.userData.khoi=k;me.castShadow=m!=='den'&&m!=='nuoc';me.receiveShadow=true;if(['kim','hang','xep','kinh','cuon','chop'].includes(m)||(NHO&&m==='tron'))VU2.push(me);sc.add(me)}B.clear()
ganDoan(sc,KHOI_LANG)
for(const k in M)if(k!=='den'){M[k].color.setScalar(2)}M.den.color.setScalar(2)
// ----- đồ nhân bản
const VUN=[],CAN=[],CAYXA=[];const nhan=(g,m,L,c,mau)=>{if(!L)return;const vun=L===I.ma||L===I.tien||L===I.nheo||L===I.co||L===I.xedung||L===I.long||L.length&&L[0]===(I.ma||[])[1];const o=new Map();for(const x of L){const e=x.elements,k=Math.round(e[12]/70)+','+Math.round(e[14]/70);o.has(k)||o.set(k,[]);o.get(k).push(x)}for(const l of o.values()){const n=new T.InstancedMesh(g,m,l.length);l.forEach((x,i)=>{n.setMatrixAt(i,x);if(mau)n.setColorAt(i,x.mau||new T.Color(1,1,1))});n.castShadow=!!c;n.receiveShadow=!!c;n.computeBoundingSphere();if(vun)VUN.push(n);sc.add(n)}}
const gio={value:0},phat=m=>{m.onBeforeCompile=s=>{s.uniforms.gio=gio;s.vertexShader='uniform float gio;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n float pha=instanceMatrix[3].x*1.7+instanceMatrix[3].z*1.3;float yy=max(0.,.35-position.y);transformed.z+=sin(gio*2.4+pha+position.x*3.)*.22*yy;')};return m}
for(const k in CAY){const l=I['cay_'+k];if(!l)continue;const[[la,go],mt]=CAY[k];if(DT){la.setDrawRange(0,Math.floor(la.index?la.index.count*.62/6:la.attributes.position.count*.62/6)*6)}const n0=sc.children.length;nhan(la,mt,l,1);{const x=new T.BufferGeometry();for(const a in la.attributes)x.setAttribute(a,la.attributes[a]);if(la.index)x.setIndex(la.index);const d=Math.min(la.drawRange.count,(la.index||la.attributes.position).count);x.setDrawRange(0,Math.floor(d*(DT?.55:.42)/6)*6);x.boundingSphere=la.boundingSphere;for(const o of sc.children.slice(n0))CAYXA.push([o,la,x])}nhan(go,MV,l,1)}
nhan(cauG[0],new T.MeshStandardMaterial({color:0x6b9348,side:2,roughness:.8}),I.cau,1);nhan(cauG[1],new T.MeshStandardMaterial({color:0x9b9684,roughness:1}),I.cau,1)
nhan(new T.CylinderGeometry(.03,.045,.72,DT?4:6,1,true).translate(0,.36,0),new T.MeshStandardMaterial({color:0xe4e2d8,roughness:.8}),I.tien,0)
{const g=[];for(let i=0;i<6;i++){const a=i*1.05,q=new T.BufferGeometry(),c=Math.cos(a),s=Math.sin(a),h=.3+.06*(i%3);q.setAttribute('position',new T.Float32BufferAttribute([-.013*s,0,.013*c,.013*s,0,-.013*c,c*.13,h,s*.13],3));q.setAttribute('normal',new T.Float32BufferAttribute([0,1,0,0,1,0,0,1,0],3));g.push(q)}nhan(mergeGeometries(g),new T.MeshStandardMaterial({color:0x86c944,side:2,roughness:.7}),DT?I.ma.filter((_,i)=>i%2):I.ma,0)}
const coV=(w,h,f)=>tex(w,h,f),coT=coV(192,128,(c,w,h)=>{c.fillStyle='#d91414';c.fillRect(0,0,w,h);c.fillStyle='#ffe11a';c.beginPath();for(let i=0;i<10;i++){const a=-PI/2+i*PI/5,r=i%2?15:39;c.lineTo(w/2+r*Math.cos(a),h/2+r*Math.sin(a))}c.fill()})
const coM=phat(new T.MeshStandardMaterial({map:coT,side:2,roughness:.85,emissive:0xffffff,emissiveMap:coT,emissiveIntensity:.12}));nhan(new T.PlaneGeometry(1,.667,DT?3:6,DT?1:3),coM,I.co,0)
const hoiT=coV(192,192,(c,w)=>{['#2f6fc4','#f2c61f','#f7f3e6','#e0481f','#ffd21f','#d5161c'].forEach((m,i)=>{c.fillStyle=m;c.fillRect(i*15,i*15,w-i*30,w-i*30)})});nhan(new T.PlaneGeometry(1,1,5,3),phat(new T.MeshStandardMaterial({map:hoiT,side:2,roughness:.85})),I.cohoi,0)
const nG=new T.BufferGeometry();nG.setAttribute('position',new T.Float32BufferAttribute([-.17,0,0,.17,0,0,0,-.44,0],3));nG.setAttribute('normal',new T.Float32BufferAttribute([0,0,1,0,0,1,0,0,1],3));nhan(nG,phat(new T.MeshStandardMaterial({side:2,roughness:.85})),I.nheo,0,1)
const lG=(()=>{const g=[],p=(q,c)=>{q=q.index?q.toNonIndexed():q;q.deleteAttribute('uv');const n=q.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++){const k=typeof c==='function'?c(q.attributes.position,i):c;a.set([k.r,k.g,k.b],i*3)}q.setAttribute('color',new T.BufferAttribute(a,3));g.push(q)};const s=new T.SphereGeometry(.25,DT?14:20,DT?7:10),P=s.attributes.position;for(let i=0;i<P.count;i++){const a=Math.atan2(P.getZ(i),P.getX(i)),k=1+.05*Math.cos(a*10);P.setX(i,P.getX(i)*k);P.setZ(i,P.getZ(i)*k)}s.scale(1,.86,1).translate(0,-.31,0);p(s,(q,i)=>{const t=(q.getY(i)+.31)/.215,a=Math.atan2(q.getZ(i),q.getX(i)),k=(1.05-.45*Math.abs(t))*(.82+.2*Math.cos(a*10));return new T.Color(1.1*k,.045*k,.016*k)});const v=new T.Color('#c98d2a');for(const y of[-.1,-.525])p(new T.CylinderGeometry(.105,.105,.05,10).translate(0,y,0),v);for(let i=0;i<(DT?4:7);i++)p(new T.CylinderGeometry(.007,.005,.34,3).translate(.035*Math.cos(i*1.5),-.71,.035*Math.sin(i*1.5)),new T.Color('#c9301c'));return mergeGeometries(g)})()
const sangI=()=>{const m=new T.MeshStandardMaterial({vertexColors:true,emissive:0xffffff,emissiveIntensity:.25,roughness:.55});m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n totalEmissiveRadiance*=vColor.rgb;')};return m},lM=sangI();nhan(lG,lM,I.long,0)
const lD=new T.MeshBasicMaterial({toneMapped:!DT});{const o=new Map();led.forEach((l,i)=>{if(DT&&i%3===2)return;const k=Math.round(l[0].x/70)+','+Math.round(l[0].z/70);o.has(k)||o.set(k,[]);o.get(k).push(l)});const g=new T.OctahedronGeometry(DT?1.25:1.15,0),q=new T.Quaternion(),X=new T.Matrix4();for(const l of o.values()){const n=new T.InstancedMesh(g,lD,l.length);l.forEach((e,i)=>{n.setMatrixAt(i,X.compose(e[0],q,V(e[2],e[2],e[2])));n.setColorAt(i,e[1])});n.computeBoundingSphere();sc.add(n)}}
nhayRong(lD) // đôi rồng đèn dưới ngòi nhấp nháy
nhanXeDung(I);dungVatXa(sc,M,cam) // xe đậu, ghế đá, chậu cảnh, quất, đào: đổi mẫu theo khoảng cách
const gop=f=>mergeGeometries(mau1(f)),mXe=new T.MeshStandardMaterial({vertexColors:true,roughness:.5});nhan(gop(()=>xe(0,0,0,'#ffffff')),mXe,I.xedung,1,1)
mXe.side=2 // yếm, chắn bùn, nan hoa của xe là tấm mỏng
// ----- người và xe đi lại
const mDi=new T.MeshStandardMaterial({vertexColors:true,roughness:.85});mDi.onBeforeCompile=s=>{s.vertexShader='attribute float kh;attribute float pha;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
 if(kh>.5&&pha>=0.){float g=sin(pha)*(kh<2.5?.52:.42);if(kh>1.5&&kh<3.5)g=-g;float y0=kh<2.5?.92:1.43;float c=cos(g),n=sin(g);vec2 q=vec2(transformed.y-y0,transformed.z);if(kh<2.5&&q.x<-.42&&g>-.1){float b=.55*max(0.,-cos(pha)*(kh<1.5?1.:-1.));q.y-=b*(-q.x-.42);}transformed.y=y0+q.x*c-q.y*n;transformed.z=q.x*n+q.y*c;}transformed.y+=abs(cos(pha))*.022;`)}
vaNguoi(mDi)
dungNguoiTinh(D.NGUOI_TINH,sc,DT)
const LOAI=[...khuonNen()]
mDi.side=2
for(const[c,a,m]of[['#b3242a','#35507a','#2b3b6b'],['#23262b','#c98b2f','#c8322a'],['#2c4a86','#e6e2d6','#e6e6e2'],['#d8d8d4','#b5402f','#c8322a']])LOAI.push({g:gop(()=>xe(0,0,0,c,{ao:a,mu:m})),k:'xe'})
for(const[c,a,n]of[['#d86a9a','#f4f4f2',0],['#3b6fa8','#7a4a6d',1],['#3f8a6a','#f4f4f2',0]])LOAI.push({g:gop(()=>xd(0,0,0,c,{ao:a,non:n,dai:1})),k:'dap'})
let suKien=false;const DAN=[],them=(s0,s1,n,md)=>{for(let i=0;i<n;i++){const s=s0+(s1-s0)*(i+R())/n,u=R(),k=u<md?'nguoi':u<md+(1-md)*.6?'xe':'dap',L=LOAI.map((l,j)=>[l,j]).filter(l=>l[0].k===k),h=R()<.5?1:-1,a={s,s0,s1,h,k,j:pick(L)[1],d:k==='nguoi'?h*rr(.6,3.1):h*rr(.5,1.7),v:k==='nguoi'?rr(.75,1.25):k==='xe'?rr(3.2,5.2):rr(2,2.8),p:R()*6,c:1,o:0};if(k==='nguoi'&&R()<.3){a.c=.98;DAN.push({...a,d:a.d+(a.d>0?-.62:.62),c:.64,j:pick(L)[1]})}DAN.push(a)}}
const f=DT?.62:1;them(-6,650,54*f|0,.62);them(650,726,26*f|0,.86);them(1030,1430,20*f|0,.25);them(1430,1000+LEN2-12,34*f|0,.6);them(2014,2190,12*f|0,.55);them(3006,P4.SC-24,12*f|0,.6)
D.giuR(()=>them(4004,3994+D.LEN5,12*f|0,.5));D.giuR(()=>them(5012,4990+D.LEN6,14*f|0,.7))
chiaNguoi(LOAI,DAN)
LOAI.forEach((l,j)=>{const a=DAN.filter(x=>x.j===j);l.a=a;if(!a.length)return;if(l.k==='nguoi'){luoiNen(l,a.length,mDi,sc);return}
const n=l.m=new T.InstancedMesh(l.g,mXe,a.length);n.instanceMatrix.setUsage(T.DynamicDrawUsage);n.frustumCulled=false;n.castShadow=false;n.receiveShadow=true;sc.add(n)})
const XANG=DT?125*125:240*240,XX=new T.Matrix4(),QQ=new T.Quaternion(),UU=V(0,1,0),SS=V(1,1,1),PP=V(0,0,0),bongM=(()=>{const c=tex(64,64,(c)=>{const g=c.createRadialGradient(32,32,2,32,32,31);g.addColorStop(0,'rgba(0,0,0,.5)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(0,0,64,64)});const m=new T.InstancedMesh(new T.PlaneGeometry(1,1).rotateX(-PI/2),new T.MeshBasicMaterial({map:c,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}),DAN.length);m.frustumCulled=false;m.renderOrder=2;sc.add(m);return m})()
const diChuyen=dt=>{let b=0;for(const l of LOAI){if(!l.m)continue;let i=0;if(l.mx)l.m.count=l.mx.count=0;for(const a of l.a){a.s+=a.h*a.v*dt;if(a.s>a.s1){a.s=a.s1;a.h=-1;a.d=-a.d}if(a.s<a.s0){a.s=a.s0;a.h=1;a.d=-a.d}const[p,t]=at(a.s);let d=a.d+a.o;PP.set(p.x-t.z*d,a.c<1&&a.k!=='nguoi'?0:.02,p.z+t.x*d);const dx=PP.x-cam.position.x,dz=PP.z-cam.position.z,g=dx*dx+dz*dz;a.o+=((g<9?(a.d>0?1:-1)*1.3:0)-a.o)*Math.min(1,dt*2.4);a.p+=dt*a.v*(5.4/a.c);QQ.setFromAxisAngle(UU,Math.atan2(t.x*a.h,t.z*a.h));if(g>XANG||suKien)continue;const an=g<.4&&!cam.userData.goc3||satMay(cam,PP.x,PP.z)?0:a.c;SS.set(an,an,an);
 if(l.mx){SS.x=SS.z=an*a.w;ghiNen(l,g<(DT?144:900),XX.compose(PP,QQ,SS),a)}else{l.m.setMatrixAt(i,XX.compose(PP,QQ,SS));i++}
 PP.y=.035;const r=a.k==='nguoi'?.95*a.c:1.2;if(suKien)SS.set(0,0,0);else SS.set(r*(a.k==='nguoi'?1:.8),1,a.k==='nguoi'?r:2.2);bongM.setMatrixAt(b++,XX.compose(PP,QQ,SS))}if(l.mx){xongNen(l);continue}l.m.count=i;l.m.visible=i>0;l.m.instanceMatrix.needsUpdate=true}bongM.count=b;bongM.instanceMatrix.needsUpdate=true}
// ----- mặt nước
const ns=`float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}`
const ng=new Reflector(window.GUONG,{textureWidth:TINH?innerWidth:DT?448:800,textureHeight:TINH?innerHeight:DT?210:450,clipBias:.003,multisample:DT?0:4});{const m=ng.material;m.uniforms.gio=gio;m.uniforms.duc={value:new T.Color()};m.vertexShader=m.vertexShader.replace('varying vec4 vUv;','varying vec4 vUv;varying vec3 vW;').replace('vUv = textureMatrix','vW=(modelMatrix*vec4(position,1.)).xyz;vUv = textureMatrix');m.fragmentShader=`uniform vec3 color;uniform vec3 duc;uniform float gio;uniform sampler2D tDiffuse;varying vec4 vUv;varying vec3 vW;${ns}void main(){vec2 p=vW.xz;float t=gio*.35;vec2 w=vec2(n(p*vec2(1.6,1.1)+t)-.5,n(p*vec2(1.4,2.2)-t+7.)-.5)+.45*vec2(n(p*6.+t*2.)-.5,n(p*7.-t*2.)-.5);float dd=clamp(9./distance(cameraPosition,vW),.1,1.);vec4 u=vUv;u.xy+=w*vec2(.014,.04)*dd*u.w;vec3 c=vec3(0);for(int i=-1;i<=1;i++)c+=texture2DProj(tDiffuse,u+vec4(0,float(i)*.005*u.w,0,0)).rgb;c/=3.;vec3 v=normalize(cameraPosition-vW);float f=.24+.7*pow(1.-max(v.y,0.),2.6);gl_FragColor=vec4(mix(duc,c,f),1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}`;const f0=ng.onBeforeRender;let k=0;ng.onBeforeRender=function(...a){if(TINH||k++%(DT?3:2)===0)f0.apply(this,a)}}ng.rotation.x=-PI/2;ng.position.y=WY;sc.add(ng)
// mặt nước chỉ soi vật nào có bóng lọt vào khung nhìn và ở gần; điện thoại vẽ bóng cách một khung hình
{const ve0=ng.onBeforeRender,F=new T.Frustum(),FM=new T.Matrix4(),S=new T.Sphere(),an=[],GAN=DT?95:120;let nk=0;const cu=new T.Vector3(1e9,0,0),cq=new T.Quaternion();ng.onBeforeRender=function(r,sc_,c){if(DT&&(++nk%(ti<1.05?4:2))&&cu.distanceTo(c.position)<.6&&cq.angleTo(c.quaternion)<.05)return;cu.copy(c.position);cq.copy(c.quaternion);F.setFromProjectionMatrix(FM.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse));an.length=0;const nuoc=ng.position.y;for(const o of sc_.children){if(!o.visible||!o.isMesh||!o.frustumCulled||o===ng)continue;let b;if(o.isInstancedMesh){if(!o.boundingSphere)o.computeBoundingSphere();b=o.boundingSphere}else{const g=o.geometry;if(!g.boundingSphere)g.computeBoundingSphere();b=g.boundingSphere}S.copy(b).applyMatrix4(o.matrixWorld);if(S.center.distanceTo(c.position)-S.radius>GAN){an.push(o);continue}S.center.y=2*nuoc-S.center.y;if(!F.intersectsSphere(S))an.push(o)}for(const o of an)o.visible=false;ve0.call(ng,r,sc_,c);for(const o of an)o.visible=true}}
// ----- trời, ánh sáng
const tr=new T.ShaderMaterial({side:1,depthWrite:false,fog:false,uniforms:{a:{value:new T.Color()},b:{value:new T.Color()},am:{value:new T.Color()},gio},vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`uniform vec3 a,b,am;uniform float gio;varying vec3 p;${ns}void main(){float h1=max(p.y,0.);vec3 c=mix(a,b,smoothstep(0.,.6,h1));float g=max(dot(normalize(p.xz),normalize(vec2(-.86,.3))),0.);c+=am*exp(-h1*5.)*(.35+.65*g*g);vec2 q=p.xz/(h1+.22)*1.3+gio*.006;float m=n(q*1.6)*.5+n(q*3.4)*.28+n(q*7.)*.14${DT?'':'+n(q*15.)*.08'};c*=1.-.28*smoothstep(.42,.72,m);gl_FragColor=vec4(c,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}`});const troi=new T.Mesh(new T.SphereGeometry(DT?150:200,32,20),tr);sc.add(troi)
const he=new T.HemisphereLight(),nang=new T.DirectionalLight();nang.castShadow=true;const ms=DT&&(!D.MANH||NHE)?1024:2048;nang.shadow.mapSize.set(ms,ms);const bk=DT?42:55;Object.assign(nang.shadow.camera,{left:-bk,right:bk,top:bk,bottom:-bk,near:1,far:260});nang.shadow.bias=DT?-.0016:-.0005;nang.shadow.normalBias=DT?.2:.06;nang.shadow.radius=3;sc.add(he,nang,nang.target);nang.shadow.autoUpdate=false
const NP=TINH?10:DT?4:7,den=[...Array(NP)].map(()=>{const l=new T.PointLight(0xff7a3a,0,DT?22:17,1.6);sc.add(l);return l}),dR=(DT?[[0x9cff50,0]]:[[0x3cff6a,6.6],[0xffbd30,-6.6],[0xff3a24,0]]).map(([c,z])=>{const l=new T.PointLight(c,0,16,1.6);l.position.copy(pt(101-z,D.RXX-1.8,1.4));sc.add(l);return l})
const nguon=[...DEN.map(p=>[p.clone().add(V(0,-.9,0)),0xffa25c,6.5]),...SHOP.map(p=>[p,0xffd9ae,12]),...DENDUONG.map(p=>[p.clone().add(V(0,-.6,0)),0xffe6c0,24]),...DEN2.map(p=>[p,0xffa850,14]),...[[94.5,-3.6],[107.5,-3.6],[470,-3.6],[484,-3.6],[668,-13],[677,-13],[1139,15],[1149,15],[2081,3.4]].map(q=>[pt(q[0],q[1],3.4),0xffd9a8,26])]
let dem=Q.has('dem'),bl,comp=null;if(!DT){comp=new EffectComposer(ren,new T.WebGLRenderTarget(innerWidth,innerHeight,{type:T.HalfFloatType,samples:TINH?4:2}));comp.setPixelRatio(ti);comp.addPass(new RenderPass(sc,cam));comp.addPass(bl=new UnrealBloomPass(new T.Vector2(innerWidth/2,innerHeight/2),.3,.55,.95));comp.addPass(new OutputPass())}
const ve=()=>comp?comp.render():ren.render(sc,cam)
const doi=()=>{const u=tr.uniforms;for(const l of[...den,...dR])l.visible=dem;cam.far=DT?(dem?165:182):(dem?240:340);cam.updateProjectionMatrix();nang.castShadow=!(DT&&dem);if(dem){u.a.value.setRGB(.045,.048,.085);u.b.value.setRGB(.006,.012,.04);u.am.value.setRGB(.05,.02,.01);sc.fog=new T.Fog(new T.Color().setRGB(.022,.026,.05),30,DT?165:230);he.color.set(0x6a84c8);he.groundColor.set(0x3a3028);he.intensity=DT?1.5:1.15;nang.color.set(0x8fa8e8);nang.intensity=.3;lM.emissiveIntensity=1.35;lM.color.setScalar(.25);M.den.emissiveIntensity=1.8;M.hang.emissiveIntensity=.85;M.kinh.emissiveIntensity=1;coM.emissiveIntensity=.2;lD.color.setScalar(DT?1.15:2.6);ren.toneMappingExposure=1.15;if(bl)bl.strength=.42;ng.material.uniforms.duc.value.setRGB(.003,.008,.009)}else{u.a.value.setRGB(.82,.80,.76);u.b.value.setRGB(.42,.52,.66);u.am.value.setRGB(.55,.30,.10);sc.fog=new T.Fog(new T.Color().setRGB(.72,.70,.66),DT?38:45,DT?178:330);he.color.set(0xdbe6f5);he.groundColor.set(0x8f8266);he.intensity=2.5;nang.color.set(0xffdcae);nang.intensity=2.5;lM.emissiveIntensity=.3;lM.color.setScalar(1);M.den.emissiveIntensity=.7;M.hang.emissiveIntensity=.25;M.kinh.emissiveIntensity=.08;coM.emissiveIntensity=.12;lD.color.setScalar(.62);ren.toneMappingExposure=.92;if(bl)bl.strength=.06;ng.material.uniforms.duc.value.setRGB(.075,.085,.05)}};doi()
// ----- vị trí người chơi trên ba tuyến
let s=Q.has('s')?+Q.get('s'):1088,d=Q.has('d')?+Q.get('d'):-1.2,yaw=(+Q.get('yaw')||0)*PI/180,pit=(+Q.get('pit')||0)*PI/180,cao=+Q.get('cao')||1.65,buoc=0;const hx=V(1e9,0,0)
// ----- đi theo toạ độ thế giới (DTD.S.x, DTD.S.z); (s,d) là toạ độ theo tuyến gần nhất, giữ cho các đoạn dùng
const DI={s:NaN,d:NaN,y:0,nhay:0,vn:0,ngoi:0,ngoiDich:0}
// hướng thế giới của tim đường tại s
const huongDuong=x=>{const t=at(x)[1];return Math.atan2(-t.x,-t.z)}
// (s,d) vừa được đoạn chơi, xe hay bản đồ đặt lại thì dời toạ độ thế giới theo
const dongBo=()=>{
  if(s===DI.s&&d===DI.d)return
  const p=pt(s,d),xa=Math.hypot(p.x-DTD.S.x,p.z-DTD.S.z)
  DTD.dat(p.x,p.z);DI.s=s;DI.d=d
  if(xa>2){DI.y=DTD.S.y;DI.nhay=DI.vn=0}
}
const dat=dt=>{dongBo();const f=huongDuong(s),san=DTD.sanTai(DTD.S.x,DTD.S.z)||0;DI.y+=(san-DI.y)*(dt?Math.min(1,dt*14):1);DI.ngoi+=(DI.ngoiDich-DI.ngoi)*Math.min(1,dt*6)
cam.position.set(DTD.S.x,cao-DI.ngoi*.68+DI.y+DI.nhay+(s>=2990?P4.nenCao():0)+(dt?Math.sin(buoc)*.02:0),DTD.S.z);cam.rotation.set(pit,f+yaw,0,'YXZ');troi.position.copy(cam.position);if(hx.distanceTo(cam.position)>(DT?7:4)){hx.copy(cam.position);nang.shadow.needsUpdate=true;const w=f+yaw,l=cam.position.clone().add(V(-Math.sin(w)*16,0,-Math.cos(w)*16));nang.target.position.copy(l);nang.position.copy(l).add(dem?V(40,90,30):V(-78,62,34));if(dem){const c=l.lerp(cam.position,.5),g=[];for(const n of nguon){const k=n[0].distanceTo(c);if(k<60)g.push([k,n])}g.sort((a,b)=>a[0]-b[0]);const ch=[];for(const[,n]of g){if(ch.every(q=>q[0].distanceTo(n[0])>(DT?9:6.5)))ch.push(n);if(ch.length===NP)break}den.forEach((q,i)=>{if(q.userData.giu)return;const n=ch[i-(suKien?3:0)];q.intensity=n?n[2]*(DT?2.8:2):0;if(n){q.position.copy(n[0]);q.color.set(n[1])}});dR.forEach(q=>q.intensity=Math.abs(s-101)<70?26:0)}}}
const chuan=a=>Math.atan2(Math.sin(a),Math.cos(a))
const doiTuyen=(b,sb)=>{const w=Math.atan2(-at(s)[1].x,-at(s)[1].z)+yaw,P=cam.position.clone(),[p,t]=at(sb),dx=P.x-p.x,dz=P.z-p.z;s=sb+dx*t.x+dz*t.z;d=-dx*t.z+dz*t.x;yaw=chuan(w-Math.atan2(-t.x,-t.z));}
if(TINH){gio.value=3;dat(0);diChuyen(0);ve();document.title='xong dinh='+dinh+' dagiac='+ren.info.render.triangles}
else chay()
function chay(){
const DIA=[[1006,'Đường Chợ Gạo'],[1096,'Trường THPT Nguyễn Đức Thuận'],[1174,'Đồng lúa đầu làng'],[1286,'Nghĩa trang liệt sĩ'],[1326,'Trước cửa ủy ban'],[1356,'Sân bóng, trước cửa ủy ban'],[1416,'Trước cửa ủy ban'],[1436,'Đường Chợ Gạo'],[1478,'Đền Đông'],[1518,'Phố Chợ Gạo'],[1622,'Ngã tư chợ Gạo'],[1642,'Phố Chợ Gạo'],[2000,'Bên Đền Đông'],[2040,'Trường tiểu học Lê Lợi'],[2128,'Đường sau chùa'],...P4.DIA4,[-20,'Cuối làng'],[88,'Đền Tây'],[118,'Xóm Cuối'],[160,'Cầu 4'],[175,'Xóm Cuối'],[226,'Nhà văn hoá xóm Cuối'],[243,'Đường làng'],[297,'Cầu 3'],[322,'Xóm Hát'],[374,'Nhà văn hoá xóm Hát'],[400,'Cầu 2, xóm Bến'],[420,'Ao trước Đám Hát'],[458,'Đám Hát'],[497,'Xóm Hát'],[542,'Cầu 1, xóm Đông'],[558,'Xóm Chợ'],[660,'Chùa Gạo'],[683,'Chợ Gạo ngày Tết']]
DIA.push(...DIA5,[5000,'Đường lên trường cấp 2'],[5072,'Chợ Gạo'],[5142,'Đường lên trường cấp 2'],[5226,'Trường cấp 2'],[5316,'Xóm sau trường'],[6000,'Khu đô thị'])
const DEN_NOI=[['Đường về làng',1088,-1.2,0],['Trường cấp 3',1131,-1,-54],['Đồng lúa',1206,1,-38],['Đền Đông',1512,1.5,142],['Trường cấp 1',2062,-1,-40],['Ngã tư chợ',1618,-1,0],['Chợ Tết',712,0,180],['Chùa Gạo',672,-2,88],['Cầu 1, xóm Đông',560,0,180],['Đám Hát',460,.5,12],['Cầu 2, xóm Bến',396,-.6,-22],['Cầu 3, ao sen',290,-1,-12],['Cầu 4',154,-1,-16],['Đền Tây',80,-.3,2],['Cuối làng',4,-.4,0],...P4.NOI4]
const ph={};let tuDi=false,h=1,dich=null;const veLai=()=>hx.set(1e9,0,0),den1=(a,b,y)=>{s=a;d=b;{const p=pt(a,b);denNgay(p.x,p.z)}yaw=y*PI/180;pit=0;veLai();h=Math.abs(chuan(yaw))>PI/2?-1:1}
addEventListener('keydown',e=>{if(e.target.tagName==='SELECT')return;ph[e.code]=1;if(e.code==='KeyN')$('ngay').click();if(e.code==='KeyT')$('tu').click();if(e.code==='Space'&&!e.repeat&&e.target.tagName!=='BUTTON'&&document.body.classList.contains('choi'))batNhay();if(e.code==='KeyV'&&!e.repeat&&!XM.dang&&document.body.classList.contains('choi'))GN.dat(GN.goc===3?1:3);if(e.code.startsWith('Arrow')||e.code==='Space')e.preventDefault()});addEventListener('keyup',e=>{ph[e.code]=0});addEventListener('blur',()=>{for(const k in ph)ph[k]=0})
// cảm ứng: nửa trái là cần đi, nửa phải là nhìn; hai ngón dùng cùng lúc
const cv=ren.domElement,tay=new Map(),can=$('can'),num=$('num');let jx=0,jy=0;const dg=()=>Math.min(Math.min(innerWidth,innerHeight)*.15,72)
// vuốt nhìn kiểu game bắn súng trên điện thoại: vuốt sang phải thì nhìn sang phải, vuốt lên thì ngẩng lên; vuốt nhanh thì xoay nhanh hơn
let vx=0,vy=0,kc=false,NHAY=1,DAOTRUC=1;try{DAOTRUC=localStorage.getItem('lang-gao-dao-truc')==='1'?-1:1;NHAY=[.65,1,1.5][+(localStorage.getItem('lang-gao-nhay')??1)]||1}catch(e){}
const vuot=(dx,dy,g)=>{const v=Math.hypot(dx,dy)/Math.max(4,g),k=5.4/innerWidth*NHAY*(1+Math.min(.5,v*.16));vx-=dx*k;vy-=dy*k*.72*DAOTRUC},khoaChay=x=>{kc=x;can.classList.toggle('kc',x)}
const tayXuong=e=>{cv.setPointerCapture(e.pointerId);if(TC&&TC.bat){tay.set(e.pointerId,{x:e.clientX,y:e.clientY,p:e.button===2||e.shiftKey});return}const di=e.pointerType!=='mouse'&&(document.body.classList.contains('traitay')?e.clientX>innerWidth*.58:e.clientX<innerWidth*.42)&&![...tay.values()].some(t=>t.di);tay.set(e.pointerId,{di,x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,t:e.timeStamp});if(di){khoaChay(false);tuDi=false;$('tu').classList.remove('bat');can.style.left=e.clientX+'px';can.style.top=e.clientY+'px';can.classList.add('cam')}$('goi').classList.add('an')};cv.addEventListener('pointerdown',tayXuong)
const tayKeo=e=>{const t=tay.get(e.pointerId);if(!t)return;if(TC.bat){const o=[...tay.entries()].find(([i])=>i!==e.pointerId);if(o){const q=o[1],l0=Math.hypot(t.x-q.x,t.y-q.y),a0=Math.atan2(t.y-q.y,t.x-q.x),l1=Math.hypot(e.clientX-q.x,e.clientY-q.y),a1=Math.atan2(e.clientY-q.y,e.clientX-q.x);if(l0>10&&l1>10)TC.phong(l0/l1);TC.xoay(-Math.atan2(Math.sin(a1-a0),Math.cos(a1-a0)),0);TC.keo((e.clientX-t.x)/2,(e.clientY-t.y)/2)}else if(t.p)TC.xoay((e.clientX-t.x)*.005,(e.clientY-t.y)*.004);else TC.keo(e.clientX-t.x,e.clientY-t.y);t.x=e.clientX;t.y=e.clientY;return}if(t.di){t.chay=(e.clientY-t.y0)/dg()<-1.7&&Math.abs(e.clientX-t.x0)/dg()<1.6;can.classList.toggle('gan',!!t.chay);let x=(e.clientX-t.x0)/dg(),y=(e.clientY-t.y0)/dg();const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}jx=x;jy=y;num.style.transform=`translate(${x*dg()}px,${y*dg()}px)`}else if(e.pointerType==='mouse'){yaw+=(e.clientX-t.x)*.0042;pit=Math.max(-1,Math.min(1.1,pit+(e.clientY-t.y)*.0042*DAOTRUC))}else{vuot(e.clientX-t.x,e.clientY-t.y,e.timeStamp-t.t);t.t=e.timeStamp}t.x=e.clientX;t.y=e.clientY};cv.addEventListener('pointermove',tayKeo)
const tha=e=>{const t=tay.get(e.pointerId);if(t&&t.di){if(t.chay&&e.type==='pointerup')khoaChay(true);can.classList.remove('gan');jx=jy=0;num.style.transform='';can.classList.remove('cam');can.style.left=can.style.top=''}tay.delete(e.pointerId)};cv.addEventListener('pointerup',tha);cv.addEventListener('pointercancel',tha);// đặt ngón lên nút bên phải rồi vuốt thì vẫn xoay được góc nhìn, không tính là bấm
const keoTrenNut=ds=>{for(const i of ds){const n=$(i);let q=null;if(!n)continue;n.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'||KB.k.may||TC.bat)return;q={id:e.pointerId,x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,t:e.timeStamp,keo:false};try{n.setPointerCapture(e.pointerId)}catch(z){}});n.addEventListener('pointermove',e=>{if(!q||e.pointerId!==q.id)return;if(!q.keo&&Math.hypot(e.clientX-q.x0,e.clientY-q.y0)<13)return;q.keo=true;vuot(e.clientX-q.x,e.clientY-q.y,e.timeStamp-q.t);q.x=e.clientX;q.y=e.clientY;q.t=e.timeStamp});n.addEventListener('click',e=>{if(q&&q.keo){e.stopImmediatePropagation();e.preventDefault()}q=null},true);n.addEventListener('pointercancel',()=>{q=null})}};keoTrenNut(['viec','xmlen','xmgoc','xmcoi'])
addEventListener('contextmenu',e=>e.preventDefault());document.addEventListener('gesturestart',e=>e.preventDefault())
// khi nhìn toàn cảnh, ngón tay chỉ điều khiển khung nhìn, không chạm vào trò đang chơi
for(const[t,f]of[['pointerdown',tayXuong],['pointermove',tayKeo],['pointerup',tha],['pointercancel',tha]])addEventListener(t,e=>{if(TC&&TC.bat&&e.target===cv){e.stopImmediatePropagation();f(e)}},true)
$('ngay').onclick=()=>{dem=!dem;document.body.classList.toggle('dem',dem);doi();veLai();$('ngay').textContent=dem?'Ban ngày':'Ban đêm'};$('tu').onclick=()=>{if(KB.cur&&KB.cur.nhapDoan){KB.cur.nhapDoan();return}tuDi=!tuDi;$('tu').classList.toggle('bat',tuDi);if(tuDi)h=Math.abs(chuan(yaw))>PI/2?-1:1}
if(dem)$('ngay').textContent='Ban ngày';const cho=$('cho');DEN_NOI.forEach((n,i)=>{const o=document.createElement('option');o.value=i;o.textContent=n[0];cho.append(o)});cho.onchange=()=>{const n=DEN_NOI[+cho.value];if(n)den1(...n.slice(1));cho.value='';cho.blur()};cho.value=''
// tiếng
const to={value:1};let TC=null;const D30=taoDem30({to,ngua:x=>{ngua=x},cao2:()=>TC&&TC.bat,cam,DT,mDi,den,he,gio,$,am:()=>tieng?am:null,cao:()=>ren.domElement.height,vt:()=>({s,d,buoc,huong:Math.atan2(-at(s)[1].x,-at(s)[1].z)+yaw}),dangTheo:()=>tuDi,theo:x=>{tuDi=x;h=tuyen(s)?-1:1;$('tu').classList.toggle('bat',x)},batDau:(a,b,y)=>{suKien=true;if(!dem)$('ngay').onclick();den1(a,b,y);tuDi=false;$('tu').classList.remove('bat');$('tu').textContent='Theo đoàn'},toiCho:(p,w,pp)=>{tuDi=false;$('tu').classList.remove('bat');const[q,t]=at(1500),dx=p.x-q.x,dz=p.z-q.z;s=1500+dx*t.x+dz*t.z;for(let i=0;i<6;i++){const[a,b]=at(s);s+=(p.x-a.x)*b.x+(p.z-a.z)*b.z}const[a,b]=at(s);d=-(p.x-a.x)*b.z+(p.z-a.z)*b.x;yaw=chuan(w-Math.atan2(-b.x,-b.z));pit=pp;veLai()},veDoan:u=>{const x=u+70;if(x<722){s=x;d=2.2;yaw=0;h=1}else{s=Math.max(1492,1622-(u-(722-70+14)));d=-2.2;yaw=PI;h=-1}veLai();tuDi=true;$('tu').classList.add('bat')},diToi:(a,b,y,p)=>{tuDi=false;den1(a,b,y);pit=p},pit:()=>pit,yaw:()=>yaw,xong:()=>{suKien=false;$('tu').textContent='Tự đi';he.intensity=DT?1.5:1.15;veLai()}})
let canhLuu=null;const luuCanh=()=>{canhLuu=null;if(!KB.cur)return;window.DUNG=true;const u=tr.uniforms;canhLuu={u:['a','b','am'].map(i=>u[i].value.clone()),sang:ren.toneMappingExposure,bl:bl&&bl.strength,he:[he.color.clone(),he.groundColor.clone(),he.intensity],nang:[nang.color.clone(),nang.intensity,nang.position.clone(),nang.target.position.clone(),nang.castShadow],troi:troi.visible,vt:troi.position.clone(),tl:troi.scale.clone()}},traCanh=()=>{const c=canhLuu,u=tr.uniforms;['a','b','am'].forEach((i,j)=>u[i].value.copy(c.u[j]));ren.toneMappingExposure=c.sang;if(bl)bl.strength=c.bl;he.color.copy(c.he[0]);he.groundColor.copy(c.he[1]);he.intensity=c.he[2];nang.color.copy(c.nang[0]);nang.intensity=c.nang[1];nang.position.copy(c.nang[2]);nang.target.position.copy(c.nang[3]);nang.target.updateMatrixWorld();nang.castShadow=c.nang[4];nang.shadow.needsUpdate=true}
TC=taoToanCanh({luuCanh,dem:()=>dem,cam,DT,he,nang,ren,gio,to,$,troi:(x,sang)=>{const u=tr.uniforms;if(x&&sang){u.a.value.setRGB(.78,.86,.92);u.b.value.setRGB(.22,.45,.78);u.am.value.setRGB(.4,.28,.12);ren.toneMappingExposure=.82;if(bl)bl.strength=.05}else if(x){u.a.value.setRGB(.011,.021,.046);u.b.value.setRGB(.0035,.008,.024);u.am.value.setRGB(.004,.003,.002);ren.toneMappingExposure=1.6;if(bl)bl.strength=.46}else if(canhLuu)traCanh();else{doi();he.intensity=dem?(DT?1.5:1.15):2.5}if(!x&&canhLuu){troi.scale.copy(canhLuu.tl);troi.position.copy(canhLuu.vt)}else troi.scale.setScalar(x?26:1);troi.visible=x||!canhLuu||canhLuu.troi},vaoXong:(x,f)=>{to.value=1;if(!x){co();if(canhLuu){cam.fov=f;cam.updateProjectionMatrix();canhLuu=null;window.DUNG=false;window.HANG.splice(0).forEach(g=>g())}else veLai()}}});$('toan').onclick=()=>TC.vao();$('phao').remove();$('cong').onclick=()=>TC.phong(.72);$('tru').onclick=()=>TC.phong(1.39);$('dau').onclick=()=>TC.veGoc();$('tcdoi').onclick=()=>TC.doi();// Quay lại: đóng bản đồ, rời toàn cảnh, lùi một việc, rồi mới về nơi đã ở trước đó
let ccL=0;const veMan=()=>{ccL++;ghiCho(null);$('man').classList.remove('co','chu');if(TC.bat)TC.ra();LS=[];nganDi.xoa();tuDi=false;$('tu').classList.remove('bat');if(D30.st.bat)D30.tat();KB.ra();if(ra&&ac)ra.gain.setTargetAtTime(0,ac.currentTime,.15);document.body.classList.remove('choi');$('mo').style.display=''};let LS=[],doan=0,cuoiLui=0;const nganDi=taoNgan(()=>performance.now()/1000),noiNay=()=>doan?{i:doan}:{s,d,y:yaw*180/PI,dem};const raDao=()=>{if(D30.st.bat)D30.tat();if(KB.cur)KB.ra();doan=0;nganDi.xoa()}
let hvLam=null;$('hv0').onclick=()=>$('hv').classList.remove('co');$('hv1').onclick=()=>{$('hv').classList.remove('co');const f=hvLam;hvLam=null;f?f():veMan()};$('lui').onclick=()=>{const n=performance.now();if(n-cuoiLui<450||$('man').classList.contains('co'))return;cuoiLui=n;if($('hv').classList.contains('co')){$('hv').classList.remove('co');return}if(BD.bat){BD.dong();return}if(TC.bat){TC.ra();return}if(XM.lui())return;tuDi=false;$('tu').classList.remove('bat');if(D30.st.bat?D30.lui():KB.cur?KB.lui():nganDi.lui())return;const p=LS[LS.length-1],hoiVe=(h,c,n)=>{const o=$('hv');o.querySelector('h2').textContent=h;o.querySelector('p').textContent=c;$('hv1').textContent=n;hvLam=p&&p.i?()=>{LS.pop();moChuong(p.i,true)}:null;o.classList.add('co')};if(!p)hoiVe('Về màn đầu?','Không còn việc nào trước đó để quay lại.','Về màn đầu');else if(p.i)hoiVe('Về đoạn trước?','Đoạn '+DAN_CH[p.i][0]+' sẽ chơi lại từ đầu.','Về đoạn trước');else{LS.pop();raDao();KB.k.datDem(!!p.dem);den1(p.s,p.d,p.y)}};cv.addEventListener('wheel',e=>{if(TC.bat){e.preventDefault();TC.phong(Math.exp(e.deltaY*.0012))}},{passive:false});let ngua=null;
const KB=taoKhung({T,D,sc,nhanhGon:Q.has('co')&&!Q.has('the'),cam,DT,ren,mDi,gioU:gio,he,nang,D30,den,tay,am:()=>tieng?am:null,loa:()=>ac&&tieng&&ac.state==='running'?{ac,ra}:null,vt:()=>({s,d,yaw,buoc,huong:Math.atan2(-at(s)[1].x,-at(s)[1].z)+yaw}),
 diToi:(a,b,y=0,p=0)=>{tuDi=false;$('tu').classList.remove('bat');den1(a,b,y);pit=p},datDem:x=>{if(dem!==x)$('ngay').onclick()},laDem:()=>dem,ngua:x=>{ngua=x},anDan:x=>{suKien=x},tuDi:(x,huong=1)=>{tuDi=x;h=huong;$('tu').classList.toggle('bat',x)},veDuong:()=>{co();veLai();pit=0},anhSang:()=>doi(),
 trenXe:()=>XM.dang,truocLa:()=>{const p=LS[LS.length-1];return p&&p.i||0},tiep:i=>moChuong(i),veDau:()=>veMan(),veCu:()=>{const p=LS.pop();if(p&&p.i)moChuong(p.i,true);else{raDao();if(p){KB.k.datDem(!!p.dem);den1(p.s,p.d,p.y)}}},veTruoc:()=>{const p=LS.pop();if(p&&p.i)moChuong(p.i,true);else{raDao();if(p){KB.k.datDem(!!p.dem);den1(p.s,p.d,p.y)}}}});
// đặt người chơi vào đúng một điểm trong thế giới, nhìn theo hướng thế giới
KB.k.dungTai=(x,z,huong,p=0)=>{const q=DTD.suy(x,z,tuyen(s));s=q.s;d=q.d;DTD.dat(x,z);DTD.S.kc=q.kc;DI.s=s;DI.d=d;yaw=chuan(huong-huongDuong(s));pit=p}
// đoàn rước mùng 6: true đang đi theo đoàn, false đang đi riêng, null không có nút
KB.k.theoDoan=x=>{document.body.classList.toggle('codoan',x!==null);document.body.classList.toggle('theodoan',!!x);$('tu').classList.toggle('bat',!!x);$('tu').textContent=x===null?'Tự đi':'Theo đoàn'}
KB.k.LOAI=LOAI;KB.k.DAN=DAN // khuôn người nền, danh sách người đi lại (chương 17 dùng lại)
const NT=taoNgaTu(KB.k);const SAN=(()=>{const n=sc.children.length,x=taoSan({sc,DT,cam,dem:()=>dem});sc.children.slice(n).forEach(o=>DTD.quetNhom(o));return x})();KB.k.san=SAN;
const CH={1:C1.tao(KB.k),2:C2.tao(KB.k),3:C3.tao(KB.k),4:C4.tao(KB.k),6:C6.tao(KB.k),7:C7.tao(KB.k),8:C8.tao(KB.k),10:C10.tao(KB.k),9:C9.tao(KB.k),14:C14.tao(KB.k),12:taoPho(KB.k,NT),13:taoTap(KB.k,NT),11:C11.tao(KB.k)};// lời dẫn khi sang đoạn khác: ở đâu, lúc nào
const DAN_CH={1:['Về làng','Sáng 28 Tết. Xe khách vừa thả bạn xuống đầu đường Chợ Gạo.'],2:['Chợ Tết','Trưa 28 Tết, ngay sau cổng chợ.'],3:['Giăng đèn','Tối 28 Tết. Cơm nước xong, bạn ra trước Đền Tây với anh em.'],8:['Mời các cụ','Chiều 29 Tết. Cả nhà ra Cồn Chùa.'],4:['Chiều 30','Chiều Ba mươi, ở nhà.'],5:['Đêm 30','23 giờ, trước cửa Đền Tây.'],11:['Về chùa Gạo','Quá nửa đêm. Lễ ở Đền Đông xong, mọi người về qua chợ.'],9:['Mùng 1','Sáng mùng Một, ở nhà.'],10:['Phố Mới','Tối mùng 2. Bạn thả bộ ra quán.'],6:['Mùng 6','8 giờ sáng, trước cửa Đền Đông.'],7:['Hội làng','Năm sau, tháng Ba âm lịch, trước Đám Hát.'],12:['Phở Đăng','Ngã tư chợ Gạo'],13:['Tạp hóa Trang Đương','Ngã tư chợ Gạo'],14:['Sân bóng','Đối diện ủy ban']},GON=Q.has('co')&&!Q.has('the')
Object.assign(CH,{15:C15.tao(KB.k),16:C16.tao(KB.k),17:C17.tao(KB.k)});Object.assign(DAN_CH,{15:['Ông Công ông Táo','Sáng 23 tháng Chạp, trong bếp nhà mình.'],16:['Câu cá ao làng','Chiều 28 Tết, bờ ao vuông cuối làng.'],17:['Chợ Viềng','Tối mùng 7. Bạn bè hẹn nhau đi chợ đêm.']}) // hai chương thêm sau
const chuyenCanh=(chu,f,giu=1500)=>{if(GON){f();return}const m=$('man'),l=++ccL;$('mant').textContent=chu[0];$('mans').textContent=chu[1]||'';m.classList.add('co','chu');window.setTimeout(()=>{if(l!==ccL)return;f();window.setTimeout(()=>{if(l===ccL)m.classList.remove('co','chu')},giu)},1000)}
const moChuong=(i,lui,sau)=>{if(!lui&&document.body.classList.contains('choi')&&i!==doan&&!dauTien)LS.push(noiNay());dauTien=false;doan=i;chuyenCanh(DAN_CH[i],()=>{if(D30.st.bat)D30.tat();if(i===5){KB.ra();D30.bat()}else KB.vao(CH[i]);
 if(!lui&&!sau)moDauChuong(i,{k:KB.k,cam});
 sau&&sau()},i>11?500:1500)};
// xe máy tự lái: chỉ dùng khi đi dạo, Về làng, Chợ Tết
const XM=taoXeMay({ren,noi:(x,g)=>KB.k.noi(x,g),T,D,DT,cam,sc,$,den,GH,NGA,NOI_DAU,tuyen,DAN,tay,veLai,dem:()=>dem,loa:()=>ac&&tieng&&ac.state==='running'?{ac,ra}:null,duocDi:()=>(XM.dang||Math.abs(d)<12)&&doan===0&&document.body.classList.contains('choi')&&!TC.bat&&!D30.st.bat&&!suKien&&!KB.k.khoa&&!KB.k.may,tt:{get s(){return s},set s(x){s=x},get d(){return d},set d(x){d=x},get yaw(){return yaw},set yaw(x){yaw=x},get pit(){return pit},set pit(x){pit=x},get h(){return h},set h(x){h=x},get tuDi(){return tuDi},set tuDi(x){tuDi=x;$('tu').classList.toggle('bat',x)},di:m=>{buoc+=m*3}}});
// nút việc lúc đi dạo: mỗi mục {gan(s,d), chu, lam}; thêm chỗ mới thì thêm một mục
const VIEC_DAO=[{...SAN.viec,lam:()=>moChuong(14)},{gan:(s,d)=>Math.abs(s-P4.SQ)<6&&Math.abs(d)<6,chu:'Tối ra ngồi với bạn',lam:()=>moChuong(10)}];const VIEC_CA=[];window.setTimeout(()=>VIEC_CA.push(...VIEC,...VIEC_DAO),0);let vdCu='';const viecDao=()=>{const o=!doan&&!D30.st.bat&&!TC.bat&&document.body.classList.contains('choi');const p=DTD.S,i=o?VIEC_CA.findIndex(v=>v.gan(s,d,p)):-1,n=i<0?null:VIEC_CA[i],chu=n?typeof n.chu==='function'?n.chu():n.chu:'';const cx=n?i+chu+XM.dang:'';if(cx!==vdCu){vdCu=cx;if(o||!KB.cur&&!D30.st.bat)KB.k.viec(n?(XM.dang?'Dừng xe, '+chu[0].toLowerCase()+chu.slice(1):chu):'',n?()=>n.lam(KB.k):null)}}
let ac=null,am=null,ra=null,tieng=true;// iPhone: công tắc im lặng làm tắt tiếng WebAudio, nên xin phiên âm thanh kiểu phát nhạc; máy cũ thì phát kèm một đoạn im lặng
let imLang=null;const moTieng=()=>{for(const w of[window,ngoaiCS()])try{if(w.navigator.audioSession)w.navigator.audioSession.type='playback'}catch(e){}if(/iPhone|iPad|Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1&&!imLang)try{const n=4000,b=new Uint8Array(44+n),v=new DataView(b.buffer),c=(o,t)=>{for(let i=0;i<4;i++)b[o+i]=t.charCodeAt(i)};c(0,'RIFF');v.setUint32(4,36+n,true);c(8,'WAVE');c(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,8000,true);v.setUint32(28,8000,true);v.setUint16(32,1,true);v.setUint16(34,8,true);c(36,'data');v.setUint32(40,n,true);b.fill(128,44);imLang=new Audio(URL.createObjectURL(new Blob([b],{type:'audio/wav'})));imLang.loop=true;imLang.setAttribute('playsinline','')}catch(e){}},ngoaiCS=()=>{try{return window.parent&&window.parent.navigator?window.parent:window}catch(e){return window}}
const giuTieng=()=>{if(!tieng||document.hidden)return;if(!ac)batTieng();if(ac&&ac.state!=='running')ac.resume().catch(()=>{});if(imLang&&imLang.paused)imLang.play().catch(()=>{})};for(const t of['pointerup','touchend','click','keydown'])addEventListener(t,giuTieng,true)
const batTieng=()=>{moTieng();try{ac=new(window.AudioContext||window.webkitAudioContext)();ra=ac.createGain();ra.gain.value=.9;taoTong(ac,ra).connect(ac.destination);am=taoAm(ac,ra)}catch(e){ac=null}};const TCH=taoTiengChung({loa:()=>ac&&tieng&&ac.state==='running'?{ac,ra}:null,am:()=>tieng?am:null});$('tieng').onclick=()=>{tieng=!tieng;if(!ac&&tieng)batTieng();if(ra){ra.gain.setTargetAtTime(tieng?.9:0,ac.currentTime,.1);if(tieng)ac.resume();else window.setTimeout(()=>{if(!tieng)ac.suspend()},500)}$('tieng').textContent=tieng?'Tắt tiếng':'Bật tiếng';$('tieng').classList.toggle('im',!tieng)};document.addEventListener('visibilitychange',()=>{if(imLang&&document.hidden)imLang.pause();if(ac)document.hidden?ac.suspend():tieng&&ac.resume()})
const cl=(x,a,b)=>Math.max(0,Math.min(1,(x-a)/(b-a))),moiTr=()=>({s,cho:Math.max(s<800?cl(s,610,680):0,s>1430&&s<1900?.35+.65*cl(s,1560,1625):s>1335&&s<1422?.5:0),nuoc:s<560?.8:0,den:D30.st.bat?0:Math.max(s<800?1-cl(Math.abs(s-477),14,75):0,s<800?.8*(1-cl(Math.abs(s-101),14,70)):0,s>1400&&s<1990?1-cl(Math.abs(s-1492),16,80):0,s>=1990?.8*(1-cl(s-2000,5,60)):0),dem})
// bản đồ: nơi để tới, gồm cả chỗ có trò chơi (w: nơi trong đoạn Hội làng)
const NOI=[...[...DEN_NOI,['Tạp hóa Trang Đương',1644,-.6,88],['Phở Đăng',1660.5,-.6,88]].map(([ten,s,d,y])=>({ten,s,d,y,nhom:s<900?'Trong làng':'Đường Chợ Gạo'})).concat({ten:'Sân bóng',s:1380,ch:14,tro:1,nhom:'Đường Chợ Gạo'}).sort((a,b)=>(b.nhom>a.nhom?1:b.nhom<a.nhom?-1:0)),{ten:'Đua thuyền, trống quân',s:452,w:'san'},{ten:'Cờ đèn trên ao',s:505,w:'co'},{ten:'Chiếu bầu cua',s:BC_S,w:'bc'},{ten:'Ao vuông: cầu kiều, đu tre',p:{x:-260,z:410},w:'ao'},{ten:'Mời các cụ ở Cồn Chùa (29 Tết)',p:{x:-355,z:272},ch:8,nhom:'Ngoài đồng'},{ten:'Tối ra ngồi với bạn',s:P4.SQ+4,d:0,y:0,ch:10,nhom:'Đường Chợ Gạo'}].map(n=>n.w?{...n,nhom:'Trò chơi hội làng',tro:1}:n)
const trongDoan=n=>doan===7?!!n.w:!n.w&&!n.ch&&KB.cur&&KB.cur.trongVung&&KB.cur.trongVung(n.s),toiNoi=n=>{if(TC.bat)TC.ra();if(trongDoan(n)){if(n.w)CH[7].den(n.w);else chuyenCanh([n.ten,'Đi bộ một lát là tới'],()=>KB.cur&&KB.cur.diDen&&KB.cur.diDen(n.s,n.d,n.y),600);return}if(n.ch){if(doan!==n.ch)moChuong(n.ch);return}if(n.w){moChuong(7,false,()=>CH[7].den(n.w));return}if(doan)LS.push(noiNay());else{const v={s,d,y:yaw*180/PI};nganDi.luu(()=>chuyenCanh(['Quay lại chỗ cũ'],()=>den1(v.s,v.d,v.y),250))}const cu=doan;doan=0;chuyenCanh([n.ten,XM.dang?'Chạy xe tới nơi':'Đi bộ một lát là tới'],()=>{if(cu)raDao();den1(n.s,n.d,n.y)},700)}
$('bdnhay').textContent='Cài đặt';$('bdnhay').onclick=()=>CDAT.mo();cuon(document.querySelector('#bdl .ds'));cuon($('mo'));
// nơi do các nhóm khai thêm: gộp vào danh sách, xếp cùng nhóm cho liền nhau
for(const n of NOI_THEM){const m={...n,d:n.d||0,y:n.y||0,nhom:n.nhom||nhomNoi(n.s)};NOI.push(m)}xepNoi(NOI)
const BD=taoBanDo({D,$,cam,vt:()=>({s,d}),noi:NOI,den:toiNoi,veMan,canhBao:n=>doan&&!trongDoan(n)?'Sẽ rời đoạn đang chơi. Bấm Quay lại để chơi lại đoạn đó.':''})
// xoay ngang, toàn màn hình
const ngoai=(()=>{try{return window.parent&&window.parent.document?window.parent:window}catch(e){return window}})();try{if(ngoai.navigator.standalone===false)document.body.classList.add('iphone')}catch(e){}
const toan=async()=>{try{await ngoai.document.documentElement.requestFullscreen({navigationUI:'hide'})}catch(e){}try{await ngoai.screen.orientation.lock('landscape')}catch(e){}};let dauTien=false;const vaoCho=f=>()=>{window.setTimeout(giuSang,300);LS=[];nganDi.xoa();doan=0;dauTien=true;if(DT)toan();if(!ac)batTieng();else if(ra)ra.gain.setTargetAtTime(tieng?.9:0,ac.currentTime,.2);$('mo').style.display='none';document.body.classList.add('choi');setTimeout(()=>$('goi').classList.add('an'),9000);f&&f();dauTien=false};{const o=$('muc');for(const[i,t,m]of[[1,CH[1].ten,CH[1].mota],[2,CH[2].ten,CH[2].mota],[3,CH[3].ten,CH[3].mota],[8,CH[8].ten,CH[8].mota],[4,CH[4].ten,CH[4].mota],[5,'Đêm 30','Rước đuốc xông đền'],[11,CH[11].ten,CH[11].mota],[9,CH[9].ten,CH[9].mota],[10,CH[10].ten,CH[10].mota],[6,CH[6].ten,CH[6].mota],[7,CH[7].ten,CH[7].mota]]){const b=document.createElement('button');b.dataset.i=i;const x=document.createElement('b'),y=document.createElement('span');x.textContent=t;y.textContent=m;b.append(x,y);b.onclick=vaoCho(()=>moChuong(i));o.append(b)}}$('bat').onclick=vaoCho(()=>moChuong(1));$('dao').onclick=vaoCho(()=>{KB.k.datDem(false);den1(1088,-1.2,0)});$('ket1').onclick=()=>{$('ket').classList.remove('co');$('toan').click()};$('ket2').onclick=()=>moChuong(5);$('ket3').onclick=()=>moChuong(9);$('ket0').onclick=()=>moChuong(11);addEventListener('keydown',e=>{if((e.code==='KeyE'||e.code==='Enter')&&$('viec').classList.contains('co')&&e.target.tagName!=='BUTTON')$('viec').click()})
theoDoiChuong(()=>D30.st.bat?5:doan);xepMan($('muc'),CH,i=>vaoCho(()=>moChuong(i)));
const co=()=>{const w=innerWidth,H=innerHeight;if(TC&&TC.bat){cam.aspect=w/H;cam.updateProjectionMatrix();ren.setSize(w,H);if(comp)comp.setSize(w,H);return}cam.aspect=w/H;cam.fov=w/H>1.9?56:62;cam.updateProjectionMatrix();ren.setSize(w,H);if(comp)comp.setSize(w,H)};addEventListener('resize',()=>setTimeout(co,60));co();$('bat').disabled=false;$('dao').disabled=false;$('muc').classList.add('co');$('bat').textContent='Về làng';document.body.classList.toggle('dt',DT)
// tự giảm độ nét khi máy yếu, tăng lại khi dư sức
let c0=performance.now(),tb=0,so=0,muc=0,ten='',tA=0,dk=0,tk=0;const MUC=DT?(D.MANH?[2.2,1.8,1.4,1.1,.85]:[1.5,1.25,1,.85,.7]).map(x=>Math.min(x,TRAN_NET)).filter((x,i,l)=>!i||x<l[i-1]):[1.5,1,.75,.6],net=()=>{ti=Math.min(devicePixelRatio,MUC[muc]);ren.setPixelRatio(ti);if(comp){comp.setPixelRatio(ti);bl.enabled=muc<3}}
// giữ mượt trên điện thoại: màn 120 Hz chạy 60 khung cho đỡ nóng máy; máy đuối thì giảm nét từng nấc, dư sức lâu thì tăng lại một nấc
let r0=0,rT=16.7,nhanh_=0,len_=0,skip=0,lac0=0;try{if(DT&&!Q.has('co')){muc=Math.min(3,+localStorage.getItem('lang-gao-net')||0);if(muc)net()}}catch(e){}
let khoaNet=0;try{khoaNet=+localStorage.getItem('lang-gao-muc-net')||0}catch(e){}const NACNET=[0,0,DT?2:1,MUC.length-1];if(khoaNet){muc=NACNET[khoaNet];net()}
const chinhMuc=m=>{if(khoaNet||Q.has('co')||NAP.length||BD.bat||!document.body.classList.contains('choi')||$('man').classList.contains('co')||document.hidden)return;if(m>(DT?25:30)&&muc<MUC.length-1){muc++;nhanh_=0;net()}else if(DT&&m<17.6&&muc>0&&len_<2){if(++nhanh_>12){muc--;len_++;nhanh_=0;net()}}else nhanh_=0;try{DT&&localStorage.setItem('lang-gao-net',muc)}catch(e){}}
// chi tiết nhỏ ở xa thì thôi vẽ, cây xa ít lá; dùng layers để không đụng tới việc ẩn hiện của từng đoạn
const LT=new T.Vector3(1e9,0,0),xaTam=(o,c)=>{const b=o.isInstancedMesh?o.boundingSphere:o.geometry.boundingSphere;return Math.hypot(b.center.x-c.x,b.center.z-c.z)-b.radius},locXa=()=>{const c=cam.position;if(TC.bat||LT.distanceTo(c)<3.5)return;LT.copy(c);const g=!DT?120:ti<1.05?55:D.MANH?115:80;for(const o of VUN)o.layers.mask=xaTam(o,c)>g?0:1;for(const o of VU2)o.layers.mask=xaTam(o,c)>g+38?0:1;for(const[o,a,x]of CAYXA)o.geometry=xaTam(o,c)>(DT?62:50)?x:a}
// nạp trước hình, vân, chương trình vẽ của cả làng, mỗi khung một ít, để đi tới đâu cũng không khựng
let NAP=[],NAPT=0;const camN=new T.PerspectiveCamera(60,1,.1,10),bonN=new T.WebGLRenderTarget(4,4);camN.layers.set(5);const themNap=g=>g.traverse(o=>{if((o.isMesh||o.isPoints)&&o!==ng&&o!==troi&&canNap(o))NAP.push(o)})
// đồ ở ngã tư chợ dựng muộn nên quét vào lưới lúc nó hiện ra
let daQuet=false;const quetNga=n=>{if(!daQuet){daQuet=true;sc.children.slice(n).forEach(o=>DTD.quetNhom(o))}}
const napTruoc=()=>{if(!NAP.length){if(NAPT===1){NAPT=2;const n=sc.children.length;NT.chuan();sc.children.slice(n).forEach(themNap);quetNga(n)}return}
 const l=NAP.splice(0,document.body.classList.contains('choi')?6:14),cu=l.map(o=>[o.frustumCulled,o.layers.mask]),hien=[];l.forEach(o=>{o.frustumCulled=false;o.layers.enable(5);for(let p=o;p&&p!==sc;p=p.parent)if(!p.visible){p.visible=true;hien.push(p)}});sc.matrixWorldAutoUpdate=false
 // vẽ một lần ra màn, một lần ra bản soi mặt nước vì hai chỗ dùng chương trình khác nhau
 ren.setRenderTarget(bonN);ren.render(sc,camN);ren.setRenderTarget(null);ren.setViewport(0,0,1,1);ren.setScissor(0,0,1,1);ren.setScissorTest(true);ren.render(sc,camN);ren.setScissorTest(false);ren.setViewport(0,0,innerWidth,innerHeight);sc.matrixWorldAutoUpdate=true;l.forEach((o,i)=>{o.frustumCulled=cu[i][0];o.layers.mask=cu[i][1]});hien.forEach(o=>o.visible=false)}
if(!TINH){for(const o of sc.children)if(o.geometry&&o.geometry.userData.khoi)gonKhoi(o.geometry);moBoNho({ren,cam,sc,cap:CAYXA,tamNhin:()=>TC.bat?900:cam.far})}
if(DT&&!TINH){for(const l of[he,nang,...den,...dR])l.layers.enable(5);for(const o of sc.children)if(!o.isLight&&!o.isCamera)themNap(o);NAPT=1}
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();giuCho();$('man').classList.add('co');const m=()=>{if(!document.hidden)ngoai.location.reload()};window.setTimeout(m,900);document.addEventListener('visibilitychange',m)})
// ----- đi bộ tự do
// mặt nước soi bóng chỉ vẽ khi ở gần: dọc con ngòi, hoặc ra sau dãy nhà mà thấy nước
const MEPNUOC=[];for(const l of window.NUOC)for(let i=0;i<l.length;i++){const p=l[i],q=l[(i+1)%l.length],n=Math.ceil(p.distanceTo(q)/6);for(let j=0;j<n;j++)MEPNUOC.push([p.x+(q.x-p.x)*j/n,p.z+(q.z-p.z)*j/n])}
const ganNuoc=k=>{if(k===0&&s<590)return true;if(Math.abs(d)<7.5)return false;const x=DTD.S.x,z=DTD.S.z;for(const p of MEPNUOC)if((p[0]-x)**2+(p[1]-z)**2<4900)return true;return false}
const keoVe=(x,a,b,dt)=>{const c=Math.max(a,Math.min(b,x)),l=c-x;return Math.abs(l)<.3?c:x+Math.sign(l)*Math.min(Math.abs(l),7*dt)}
// đang ở mặt tiền quán Phố Mới: chỗ này đi theo ô riêng của quán (có tầng hai), không theo lưới
const trongQuan=()=>{if(tuyen(s)!==3)return false;const z=s-P4.SQ;return z>-14&&z<4.8&&d>-.3&&d<P4.DQ+12.8}
const QUANP=at(P4.SQ);DTD.CAM.push((x,z)=>{const[p,t]=QUANP,X=x-p.x,Z=z-p.z,l=X*t.x+Z*t.z,n=-X*t.z+Z*t.x;return l>-14&&l<4.8&&n>P4.DQ-.4&&n<P4.DQ+12.8})
// đi một bước theo hướng đang nhìn: a tới lui, b ngang, nh tốc độ
const diBo=(dt,a,b,nh)=>{
  dongBo()
  const l=Math.max(1,Math.hypot(a,b)),k0=tuyen(s),f0=huongDuong(s),w=f0+yaw,S=DTD.S
  if(trongQuan()){
    const cs=Math.cos(yaw),sn=Math.sin(yaw);s+=(a*cs+b*sn)/l*nh*dt;d+=(b*cs-a*sn)/l*nh*dt
    const q=P4.gioi(s,d);s=q[0];d=keoVe(d,q[1],q[2],dt);buoc+=dt*nh*3*Math.min(1,Math.hypot(a,b))
    dongBo();return
  }
  if(k0===3)P4.gioi(s,0)
  buoc+=3*DTD.di(dt,(-Math.sin(w)*a+Math.cos(w)*b)/l*nh,(-Math.cos(w)*a-Math.sin(w)*b)/l*nh)
  const q=DTD.suy(S.x,S.z,k0);s=q.s;d=q.d;S.kc=q.kc
  // men theo lòng đường thì mắt quay theo khúc cong; ra ngoài đường hoặc sang tuyến khác thì giữ hướng thế giới
  if(tuyen(s)!==k0||Math.abs(d)>5.5||Math.abs(Math.cos(yaw))<.8)yaw=chuan(w-huongDuong(s))
  DI.s=s;DI.d=d
}
// hai tuyến nối đầu vào nhau: đi quá đầu này thì sang đầu kia (tự đi, xe máy)
const noiDau=()=>{for(const[x,y]of NOI_DAU)for(const[u,v]of[[x,y],[y,x]]){
  const k=tuyen(u),dau=u===GH[k][0];if(tuyen(s)!==k||(dau?s>=u:s<=u))continue
  const m=Math.abs(s-u),g=GH[tuyen(v)],e=v===g[0]?1:-1;dat(0);doiTuyen(tuyen(v),v);s=v+e*Math.max(.02,m);h=e;return}}
// tự đi mà đang ở ngoài lòng đường: bước về tim đường trước, kẹt lâu thì đưa thẳng về
let ketT=0
const ngoaiDuong=()=>Math.abs(d)>5.6
const veDuongDi=dt=>{
  dongBo();const S=DTD.S,p=pt(s,-.6),X=p.x-S.x,Z=p.z-S.z,l=Math.hypot(X,Z)||1,xa=DTD.di(dt,X/l*3,Z/l*3)
  buoc+=xa*3;const q=DTD.suy(S.x,S.z,tuyen(s)),w=huongDuong(s)+yaw;s=q.s;d=q.d;DI.s=s;DI.d=d
  yaw=chuan(w-huongDuong(s));if(!tay.size)yaw+=chuan(Math.atan2(-X,-Z)-huongDuong(s)-yaw)*Math.min(1,dt*2)
  ketT=xa<dt*1.2?ketT+dt:Math.max(0,ketT-dt)
  if(ketT>1.4){ketT=-3;chuyenCanh(['Ra lại đường làng'],()=>{d=tuyen(s)?-1.1:-.4},300)}
}
// nhảy: bật lên rồi rơi xuống mặt sàn đang đứng
const nhayLen=dt=>{if(DI.vn||DI.nhay){DI.vn-=11.5*dt;DI.nhay+=DI.vn*dt;if(DI.nhay<=0)DI.nhay=DI.vn=0}}
const batNhay=()=>{if(DI.nhay||KB.k.khoa||KB.k.may||TC.bat||XM.dang||D30.st.vao)return false;DI.ngoiDich=0;DI.vn=3.9;return true}
// mặt đang giẫm lên, để chọn tiếng bước chân; trả undefined thì tieng_chung.js tự đoán theo mặt đường
const matDi=()=>DTD.loai()||(s>=3990?Math.abs(d)<3.7?'duong':'co':s<2990&&Math.abs(d)>(s<990?12:16)?'co':undefined)
// cửa Đền Đông: đang rước đêm 30 thì theo chuyện, lúc khác cứ lại gần là mở
let moDen=0
const CUADEN=V(-.2,0,0).applyMatrix4(window.MDEN),doMo=()=>D30.st.bat?-D30.canh[0].o.rotation.y/D30.canh[0].s/1.62:moDen
for(let i=-4;i<=4;i++){const p=V(-.2,0,i*.55).applyMatrix4(window.MDEN);DTD.DONG.push({x:p.x,z:p.z,r:.6,khi:()=>doMo()<.45})}
const cuaDen=dt=>{if(D30.st.bat){moDen=0;return}const g=Math.hypot(CUADEN.x-DTD.S.x,CUADEN.z-DTD.S.z)<7?1:0;if(g===moDen&&!g)return;moDen=Math.max(0,Math.min(1,moDen+(g*2-1)*dt*.9));const u=moDen*moDen*(3-2*moDen);for(const k of D30.canh)k.o.rotation.y=-k.s*u*1.62}
// ----- nhân vật, góc nhìn, vòng chọn, cài đặt
if(!NV.v)NV.v=taoNhanVat({T,D,sc,DT,k:KB.k})
const GN=taoGocNhin({T,D,cam,DTD,DI,D30,xe:()=>XM.nguoi||KB.k.nguoiXe,huong:()=>huongDuong(s)+yaw,nha:()=>s>=2990?P4.nenCao():0,
  nghi:()=>!document.body.classList.contains('choi')||!!KB.k.may||!!KB.k.gioiThieu||KB.k.khoa||TC.bat||XM.dang||!!D30.st.vao||D30.st.bat&&D30.st.pha===3})
const ctx={k:KB.k,dt:0,p:V(0,0,0),s:0,d:0,huong:0,dem:false,dao:false,goc:1,NV:NV.v,tay:null}
// gom tình trạng hiện tại cho các hàm của nhóm khác
const layCtx=()=>{ctx.p.set(DTD.S.x,DI.y+DI.nhay+(s>=2990?P4.nenCao():0),DTD.S.z);ctx.s=s;ctx.d=d;ctx.huong=huongDuong(s)+yaw;ctx.dem=dem;ctx.dao=!doan&&!KB.cur&&!D30.st.bat;ctx.goc=GN.dangGoc;ctx.NV=NV.v;ctx.tay=NV.v?NV.v.dangCam():null;return ctx}
const loiMK=new Set(),moiKhung=dt=>{if(TC.bat)return;buocKhu(dt,DTD.S.x,DTD.S.z);const c=layCtx();c.dt=dt;for(const f of MOI_KHUNG)try{f(dt,c)}catch(e){if(!loiMK.has(f)){loiMK.add(f);console.error(e)}}}
const CDAT=taoCaiDat(),tuDo_=()=>document.body.classList.contains('choi')&&!KB.k.khoa&&!KB.k.may&&!TC.bat&&!BD.bat
const VC=taoVongChon({ctx:layCtx,cv,gocNhin:GN,dungDuoc:tuDo_,nhay:()=>batNhay(),doiGoc:()=>{GN.dungLen();GN.dat(GN.goc===3?1:3)},moRa:()=>{jx=jy=0;khoaChay(false);for(const k in ph)ph[k]=0},cam,V,DTD,xe:()=>XM.dang,ve,net:t=>{if(t){ren.setPixelRatio(t);if(comp)comp.setPixelRatio(t)}return ti}})
taoGiaoDien({moCaiDat:()=>CDAT.mo()});keoTrenNut(['nnhay','lui','bdn','gdm'])
const chuaXe=()=>!XM.dang
VONG.push({ma:'vay',ten:'Vẫy chào',nhom:'lam',hinh:HINH.vay,co:chuaXe,lam:()=>GN.lam('vay')},{ma:'chap',ten:'Chắp tay',nhom:'lam',hinh:HINH.chap,co:chuaXe,lam:()=>GN.lam('chap')},{ma:'ngoi',ten:'Ngồi xuống',nhom:'lam',hinh:HINH.ngoi,co:chuaXe,lam:()=>GN.lam('ngoi')},
  {ma:'anh',ten:'Chụp ảnh',nhom:'khac',hinh:HINH.anh,lam:()=>VC.vaoAnh()},
  {ma:'veduong',ten:'Ra đường làng',nhom:'khac',hinh:HINH.duong,co:()=>!XM.dang&&Math.abs(d)>5.6,lam:()=>chuyenCanh(['Ra lại đường làng'],()=>{d=tuyen(s)?-1.1:-.4;veLai()},300)},
  {ma:'caidat',ten:'Cài đặt',nhom:'khac',hinh:HINH.caidat,lam:()=>CDAT.mo()})
// giàn pháo chín quả nằm chung bảng "Bắn pháo hoa" với các kiểu bắn từng quả
{const m=VONG.find(v=>v.ma==='phao'),mo=m&&m.lam;if(m)m.lam=c=>{mo(c);const o=$('bph');if(!o||$('bgian'))return;const b=document.createElement('button'),v=document.createElement('canvas');b.id='bgian';v.width=v.height=84;HINH.phao(v.getContext('2d'),84);b.append(v,'Cả giàn');b.onclick=()=>{D30.tuBan()};o.insertBefore(b,o.lastChild)}}
CAI_DAT.unshift({ma:'nhay',ten:'Tốc độ vuốt nhìn',luaChon:['Chậm','Vừa','Nhanh'],lay:()=>[.65,1,1.5].indexOf(NHAY),dat:i=>{NHAY=[.65,1,1.5][i];try{localStorage.setItem('lang-gao-nhay',i)}catch(e){}}},
  {ma:'daotruc',ten:'Vuốt lên xuống',luaChon:['Thường','Đảo ngược'],lay:()=>DAOTRUC<0?1:0,dat:i=>{DAOTRUC=i?-1:1;try{localStorage.setItem('lang-gao-dao-truc',i)}catch(e){}}},
  {ma:'goc',ten:'Góc nhìn khi đi bộ',luaChon:['Từ mắt mình','Từ sau lưng'],lay:()=>GN.goc===3?1:0,dat:i=>GN.dat(i?3:1)},
  {ma:'net',ten:'Độ nét hình',luaChon:['Tự chỉnh','Nét','Vừa','Nhẹ máy'],lay:()=>khoaNet,dat:i=>{khoaNet=i;muc=NACNET[i];net();try{localStorage.setItem('lang-gao-muc-net',i)}catch(e){}}})
let khoaManHinh=null;const giuSang=async()=>{try{if(!document.hidden&&navigator.wakeLock&&document.body.classList.contains('choi'))khoaManHinh=await navigator.wakeLock.request('screen')}catch(e){}};document.addEventListener('visibilitychange',giuSang)
const vong=t=>{requestAnimationFrame(vong);if(!TINH){buocBoNho();nhipGhi(t,()=>document.body.classList.contains('choi')?{doan,s,d,y:yaw*180/PI,dem}:null)}if(DT){rT+=(Math.min(50,t-r0)-rT)*.05;r0=t;if(rT<9.6&&t-c0<13)return}const dt=Math.max(0,Math.min(.05,(t-c0)/1000));tb+=t-c0;c0=t;if(++so===75){chinhMuc(tb/so);tb=so=0}gio.value+=dt
 let a=(ph.KeyW||ph.ArrowUp?1:0)-(ph.KeyS||ph.ArrowDown?1:0)-jy,b=(ph.KeyD?1:0)-(ph.KeyA?1:0)+jx,nh=ph.ShiftLeft||ph.ShiftRight?7:2.7;const jl=Math.hypot(jx,jy);if(jl>.92)nh=4.6;if(kc&&(tuDi||KB.k.khoa||KB.k.may||ph.KeyS))khoaChay(false);if(kc&&jl<.05){a=1;nh=4.6}if(vx||vy){const f=1-Math.exp(-dt*30);yaw+=vx*f;pit=Math.max(-1,Math.min(1.1,pit+vy*f));vx*=1-f;vy*=1-f;if(Math.abs(vx)+Math.abs(vy)<1e-4)vx=vy=0}if(ngua!==null&&!TC.bat&&!tay.size){pit+=(ngua-pit)*Math.min(1,dt*1.6);if(Math.abs(ngua-pit)<.01&&ngua===0)ngua=null}if(KB.k.khoa){a=b=0;jx=jy=0;tuDi=false}if(TC.bat){a=b=0;const v=dt*520;TC.keo(((ph.ArrowLeft||ph.KeyA?1:0)-(ph.ArrowRight||ph.KeyD?1:0))*v,((ph.ArrowUp||ph.KeyW?1:0)-(ph.ArrowDown||ph.KeyS?1:0))*v)}else{if(ph.ArrowLeft)yaw+=dt*1.4;if(ph.ArrowRight)yaw-=dt*1.4}
 if(tuDi&&!XM.dang&&!TC.bat&&Math.abs(a)+Math.abs(b)>.3){tuDi=false;$('tu').classList.remove('bat')}
 if(XM.chay(dt,a,b)||KB.k.lai&&KB.k.lai(dt,a,b)){}else if(tuDi&&!(TC.bat&&KB.cur)&&ngoaiDuong()){veDuongDi(dt)}
 else if(tuDi&&!(TC.bat&&KB.cur)){ketT=0;const vd=D30.st.bat?D30.theoV(s):2.1;s+=h*vd*dt;buoc+=dt*3.1*vd;d+=((D30.st.bat?(tuyen(s)?-2.5:2.4):tuyen(s)?-1.1:-.4)-d)*dt*.6;if(![...tay.values()].length)yaw+=chuan((h>0?0:PI)-yaw)*Math.min(1,dt*1.3);if(!tay.size)pit*=1-dt*.6;if(tuyen(s)===1&&h>0&&s>=JA-.5&&s<JA+3){doiTuyen(0,731);h=-1}else if(!CO5&&tuyen(s)===0&&h<0&&s<=-6)h=1;else if(CO5&&tuyen(s)===4&&s>=GH[4][1]-1)h=-1;else if(tuyen(s)===0&&h>0&&s>=729){doiTuyen(1,JA);h=-1}else if(tuyen(s)===1&&h<0&&s<=1012)h=1;else if(tuyen(s)===2&&h<0&&s<=2005){doiTuyen(1,JB);h=1}else if(tuyen(s)===2&&s>2190)h=-1;else if(tuyen(s)===3&&s>=P4.CUOI-1)h=-1}
 else if(Math.abs(a)+Math.abs(b)>.03)diBo(dt,a,b,nh)
 const k=tuyen(s);if(tuDi||XM.dang){noiDau();s=keoVe(s,GH[k][0],GH[k][1],dt);if(k===3)[s]=P4.gioi(s,d)}
 nhayLen(dt);cuaDen(dt);DTD.buocCong(DTD.S.x,DTD.S.z,dt)
 ng.visible=ganNuoc(k);dat(1);XM.sauDat(dt);if(XM.dang)troi.position.copy(cam.position);if(!TC.bat){diChuyen(dt);SAN.buoc(dt)}viecDao();D30.buoc(dt);if(!(TC.bat&&KB.cur))KB.buoc(dt);const nc=sc.children.length;NT.buoc(dt,!doan&&!TC.bat&&!D30.st.bat&&document.body.classList.contains('choi'),moChuong);if(!daQuet&&NT.N)quetNga(nc);if(!TC.bat)BD.buoc(t);document.body.classList.toggle('khoa',KB.k.khoa);if(KB.k.may&&!TC.bat)troi.position.copy(cam.position);D30.buocPhao(dt);if(TC.bat){ng.visible=false;TC.buoc(dt,D30);troi.position.copy(cam.position)}moiKhung(dt);GN.truocVe(dt);VC.truocVe(dt);cam.updateMatrixWorld();if(cam.userData.goc3)troi.position.copy(cam.position);locXa();/* bản đồ che kín hoặc đang ở màn đầu thì vẽ thưa cho mát máy */const thua=DT&&!TC.bat&&(BD.bat?12:document.body.classList.contains('choi')?1:NAP.length?1:3);if(!Q.has('khongve')&&!window.LANG.nhanh&&(!thua||++skip%thua===0)){if(DT)napTruoc();ve();VC.sauVe()}VC.traVe();GN.sauVe();TCH.buoc(s,d,buoc,XM.dang,matDi());if(am&&tieng&&ac.state==='running'&&t-tA>250){tA=t;const m=moiTr();am(D30.st.bat?{...m,...D30.moi(cam.position)}:KB.k.moi?{...m,...KB.k.moi}:m)}
 let q='';if(k===0){for(const[x,y]of DIA)if(x<900&&s>=x)q=y}else for(const[x,y]of DIA)if(x>900&&tuyen(x)===k&&s>=x)q=y;if(trongCon(DTD.S.x,DTD.S.z,2))q='Cồn Chùa';if(KB.k.tenCho)q=KB.k.tenCho;if(q!==ten){ten=q;$('ten').textContent=q}}
if(Q.has('o'))den1(+Q.get('o'),+Q.get('d')||0,+Q.get('yaw')||0);// đoạn mở đầu (chạy thử bằng ?co thì bỏ qua, trừ khi có ?gt)
if(DT&&!TINH)thuKhiAn(ren,net);
// lần trước bị văng giữa chừng: vào lại đúng chương, đúng chỗ. Tiếng phải chờ chạm màn hình mới bật được
if(vaoLai){const v=vaoLai;window.setTimeout(vaoCho(()=>{if(v.doan&&DAN_CH[v.doan])moChuong(v.doan);else{KB.k.datDem(!!v.dem);den1(v.s,v.d,v.y)}}),60);addEventListener('pointerdown',()=>{if(ac&&tieng&&ac.state==='suspended')ac.resume();if(DT)toan()},{once:true,capture:true})}
else if(!Q.has('co')&&!Q.has('phao')&&!Q.has('r30')||Q.has('gt'))DAU.moDau({TC,xong:()=>{if(lanDau())moHuongDan()}});noiHuongDan()
window.LANG={soBoNho,thuNen,NHE,sc,ren,KHU,denNgay,GN,VC,CDAT,NV,VONG,batNhay,DTD,DI,D3:D,AT:pt,LOC,P4,QUAN,CH,DAU,XM,tc:()=>TC,trang:()=>({s,d,yaw,dem,muc,ten,DT,pha:D30.st.pha,u:D30.st.u,gio:D30.st.gio}),den1,D30,KB,mo:i=>moChuong(i),nhin:(a,b)=>{yaw=a;pit=b}}
noiNhanVat({T,D,sc,DT,k:KB.k})
if(Q.has('phao')){$('bat').onclick=vaoCho(()=>moChuong(5));$('bat').click();$('qua').click()}else if(Q.has('r30')){$('bat').onclick=vaoCho(()=>moChuong(5));$('bat').click();setTimeout(()=>$('viec').click(),3500)}requestAnimationFrame(vong);document.title='Về làng ăn Tết'}
