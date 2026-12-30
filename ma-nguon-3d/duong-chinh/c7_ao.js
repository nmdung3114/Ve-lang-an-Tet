// Chương 7, ao vuông cuối làng: đảo giữa ao, đu tre, đồng lúa quanh ao, đi dạo quanh ao và gọi các trò ở đây
import * as D from './main.js'
import{rn,rg,lay,gop}from'./c7_dung.js'
import*as CL from'./cuoi_lang_so.js'
import{datHoi}from'./cuoi_lang.js'
import{DU,FW,RT,HX,TREN,td,duN,taoLuot,lacKhong}from'./du_tre.js'
import{RONG,DAI,vong,theoCau}from'./cau_tre.js'
import{taoCau}from'./c7_cau.js'
import{taoLon,taoNieu}from'./c7_bitmat.js'
import{taoVit}from'./c7_vit.js'
import{taoGa}from'./c7_ga.js'
const{T,PI,V,sc}=D
export const taoAo=(x,san)=>{let luot=0;const xg=Object.create(x);xg.sau=(f,g)=>{const l=luot;x.sau(()=>{if(l===luot)f()},g)} // hẹn giờ theo lượt chơi: rời trò giữa chừng thì hẹn cũ mất hiệu lực
const{k,S,am}=x,DT=k.DT;let G=null,ng=null,g0=null,g1=null
// ao, đảo, cầu tre, cây đu đều là cảnh thường trực ở cuoi_lang.js; ở đây chỉ dựng thêm đồ hội: cờ, người, bệ đứng, các trò
const e1=V(CL.E.E1[0],0,CL.E.E1[1]),e2=V(CL.E.E2[0],0,CL.E.E2[1]),q=(a,b,y=0)=>{const[u,v]=CL.q(a,b);return V(u,y,v)},DAO=CL.DAO.map(p=>q(...p))
let damA,damX,TR=null
const X={x:xg,san,k,S,am,A:{q,e1,e2,DU,td,FW,RT,get G(){return G}}}
const dung=()=>{G=new T.Group();G.visible=false;sc.add(G)
 // trong hội, ao dùng chung lưới phản chiếu với sông cho nét: chỉ đổi hình của lưới
 for(const o of sc.children)if(o.isReflector)ng=o;g0=ng.geometry;g1=new T.ShapeGeometry([...window.NUOC,CL.AO_LON.map(p=>q(...p))].map(P=>new T.Shape(P.map(p=>new T.Vector2(p.x,-p.z)))))
 caiTao();TR={cau:taoCau(X),lon:taoLon(X),nieu:taoNieu(X),vit:taoVit(X),ga:taoGa(X)};for(const n in TR)TR[n].dung()
 // cờ hội, người xem
 const co=[];for(let i=0;i<13;i++)if(Math.abs(10+i*7.8-CL.CAU.a)>4)co.push({...q(10+i*7.8,-1.6),h:rg(4,4.7),s:1.35});for(const[a,b]of[[42.6,31],[54,31.4],[64,31.2],[76,31],[76.6,40],[76.4,49],[76,59],[64.5,60],[53,60.6],[43,58.5],[42.2,49],[42,40]])co.push({...q(a,b),h:rg(3.8,4.5),s:1.3});S.co(co.map(a=>({x:a.x,y:0,z:a.z,h:a.h,s:a.s})),G)
 const N=[],xem=(p,o,z={})=>N.push({n:lay(S.HOI),x:p.x,y:p.y,z:p.z,r:san.quay(p,o)+rg(-.25,.25),c:rn()<.2?rg(.6,.74):rg(.94,1.04),v:lay([.6,.8,1,1]),...z}),f=DT?1:1.6
 const kho=new Set(['th1','th3','ak1','ak2','ak3','ak4','ak5']),XA=[],xa=(p,o,z={})=>XA.push({n:lay(S.XA),x:p.x,y:p.y,z:p.z,r:san.quay(p,o)+rg(-.3,.3),c:rn()<.2?rg(.6,.74):rg(.94,1.05),v:lay([.5,.7,1,1]),...z});void kho
 // quanh đu tre
 for(let i=0;i<13*f;i++){const s=i%2?1:-1;xem(td(rg(-6.5,7),s*rg(5.1,6.9)),DU)}for(let i=0;i<8*f;i++)xem(td(-rg(8.2,10.6),rg(3.6,7)),DU)
 // quanh vòng rào bắt lợn, hai bên đường đập niêu
 {const c=td(...TR.lon.TAM);for(let i=0;i<20*f;i++){const a=i/(20*f)*6.283+rg(-.1,.1),r=rg(4.85,5.7);xem(V(c.x+r*Math.cos(a),0,c.z+r*Math.sin(a)),c,{n:lay(S.HOI2)})}}
 // quanh sới gà: vòng trong ngồi xổm, vòng ngoài đứng; chừa phía máy quay
 {const c=td(...TR.ga.TAM),go=TR.ga.GOC;for(let i=0;i<15;i++){const a=go+.42+(i+rg(.1,.9))/15*(6.283-.84),r=rg(2.82,3.02);xem(V(c.x+r*Math.sin(a),0,c.z+r*Math.cos(a)),c,{n:lay(['x1','x2','x3','x4','x5']),v:.45,c:rg(.94,1.03)})}for(let i=0;i<20*f;i++){const a=go+.6+(i+rg(.1,.9))/(20*f)*(6.283-1.2),r=rg(3.55,4.3);xem(V(c.x+r*Math.sin(a),0,c.z+r*Math.cos(a)),c,{n:lay(S.HOI2)})}}
 for(let i=0;i<14*f;i++){const s=i%2?1:-1,u=rg(-6.2,1);xem(td(u,12.5+s*rg(3.1,4.1)),td(u+2.5,12.5),{n:lay(S.HOI2)})}for(let i=0;i<8*f;i++)xem(td(rg(3.9,5),12.5+rg(-3.4,3.4)),td(-3,12.5),{n:lay(S.HOI2)})
 // kín bờ kè chỗ cầu kiều: nhiều lớp, lớp sau đứng cao hơn
 {const t0=TR.cau.GIUA,L4=[[-.42,0,.72],[-1.02,0,.6],[-1.7,.22,.62],[-2.4,.45,.62],[-3.05,.62,.66]];L4.forEach(([b,y,d],i)=>{if(DT&&i===4)return;for(let a=71;a<106.6;a+=DT?d*1.08:d*.9){const p=q(a+rg(-.13,.13),b+rg(-.12,.12),y);const kh=i===0&&rn()<.75?{c:rg(.56,.74)}:{};(i<2&&a>88?xem:xa)(p,t0,{...(i<2&&a>88?{n:lay(S.HOI2)}:{}),...kh})}});for(let b=1.2;b<24;b+=.62)for(let i=0;i<3;i++){if(Math.abs(b-9)<1.1)continue;const p=q(108.2+b*.248+.45+i*.66+rg(-.1,.1),b+rg(-.12,.12),i*.12);(i?xa:xem)(p,t0,i?{}:{n:lay(S.HOI2),...(rn()<.4?{c:rg(.58,.74)}:{})})}}
 // bờ ao chỗ bắt vịt, và quãng còn lại
 for(let i=0;i<34*f;i++){const a=10.5+i*30/(34*f)+rg(-.3,.3),g=a>29;(g?xem:xa)(q(a,-rg(.45,1.9)),TR.vit.GIUA,{...(g?{n:lay(S.HOI2)}:{}),...(i%3?{}:{c:rg(.58,.74)})})};for(let i=0;i<20*f;i++){const a=40+i*30/(20*f);if(Math.abs(a-CL.CAU.a)<2)continue;xem(q(a,-rg(.5,1.8)),q(a,20),{n:lay(S.HOI2)})}
 for(let i=0;i<9*f;i++)xem(td(rg(17.2,18.6),rg(-7,5)),td(40,0))
 {const p=td(1.7,-2.4);xem(p,DU,{n:'trai',v:.4,c:1})}damA=S.dam(N,G);damX=S.dam(XA,G,S.knXa)}
// ----- bật, tắt khung cảnh ao vuông
const bat=b=>{if(b&&!G)dung();if(!G)return;G.visible=b;ng.geometry=b?g1:g0;datHoi(b)}
// bệ đất ba bậc trên bờ bắc cho người xem đứng, chỉ có trong hội
const caiTao=()=>{const b=new T.Mesh(gop(()=>{for(const[b0,b1,y]of[[-1.4,-2.05,.22],[-2.05,-2.75,.45],[-2.75,-3.6,.62]]){const g=new T.BoxGeometry(36,y,b0-b1).rotateY(Math.atan2(-e1.z,e1.x)),c=q(88,(b0+b1)/2);D.add('tron',g.translate(c.x,y/2,c.z),'#7f8a55')}}),S.mVat);b.receiveShadow=true;G.add(b)}
const moCanh=()=>{luot++;san.G.visible=false;bat(true);G.add(S.vongM,S.giotM,S.manhM);k.khoa=true;duN.ta.visible=false;duN.ng.visible=true;for(const n in TR){TR[n].nghi();TR[n].nen(true)}R=null;if(DU_){DU_.dung();DU_=null}x.mat.copy(k.cam.position)}
let DU_=null // lượt đu đang chơi
let W=null // đi dạo quanh ao: {p,buoc}
const nghi=()=>{luot++;R=null;W=null;if(G){for(const n in TR){TR[n].nghi();TR[n].nen(false)}bat(false);duN.ta.visible=false;duN.ng.visible=false}if(DU_){DU_.dung();DU_=null}}
let dangChoi='';const vao=tro=>{moCanh();W=null;k.diToi(3,3,-90);k.moi={ruoc:.25,cho:.75,nuoc:.5,im:true};S.hung.value=.5;x.tuBong=1;dangChoi=tro;if(tro==='du'){san.bongTai(DU);vaoDu()}else{R=null;TR[tro].nen(false);TR[tro].vao()}}
// ----- đi dạo: bờ phía làng, cầu tre, đảo
const phim={};addEventListener('keydown',e=>{phim[e.code]=1});addEventListener('keyup',e=>{phim[e.code]=0});addEventListener('blur',()=>{for(const c in phim)phim[c]=0})
const toaDo=p=>CL.nguoc(p.x,p.z),trongDao=p=>{let c=false,m=1e9;for(let i=0,j=DAO.length-1;i<DAO.length;j=i++){const a=DAO[i],b=DAO[j];if((a.z>p.z)!==(b.z>p.z)&&p.x<(b.x-a.x)*(p.z-a.z)/(b.z-a.z)+a.x)c=!c;const dx=b.x-a.x,dz=b.z-a.z,t=Math.max(0,Math.min(1,((p.x-a.x)*dx+(p.z-a.z)*dz)/(dx*dx+dz*dz)));m=Math.min(m,Math.hypot(p.x-a.x-dx*t,p.z-a.z-dz*t))}return c&&m>1}
const diDuoc=p=>{const[a,b]=toaDo(p);if(b<-.55&&b>-4.9&&a>8&&a<105.5)return true;const[u,l]=theoCau(p.x,p.z);if(Math.abs(l)<RONG-.25&&u>-1.2&&u<DAI+1.6)return true;if(!trongDao(p))return false;const c=td(...TR.lon.TAM);if(Math.hypot(p.x-c.x,p.z-c.z)<TR.lon.BK+.35)return false;const e=td(...TR.ga.TAM);if(Math.hypot(p.x-e.x,p.z-e.z)<TR.ga.BK+.3)return false;const f=(p.x-DU.x)*FW.x+(p.z-DU.z)*FW.z,r=(p.x-DU.x)*RT.x+(p.z-DU.z)*RT.z;return!(Math.abs(r)<.9&&Math.abs(f)<5.6)}
const CHO={cau:()=>[q(62.6,-.95),q(93,7)],du:()=>[td(-8.4,2.4),td(0,0,3)],ga:()=>[td(-9.7,.3),td(...TR.ga.TAM)],lon:()=>[td(TR.lon.TAM[0]+6.6,TR.lon.TAM[1]+1.5),td(...TR.lon.TAM)],nieu:()=>[td(-8.4,11.2),td(1,12.6)],vit:()=>[q(38.4,-1.6),q(22,16)],dau:()=>[q(49.7,-4.7),q(52,30)]}
const nhinToi=(p,o)=>{const h=Math.atan2(-(o.x-p.x),-(o.z-p.z));k.diToi(3,3,0);const v=k.vt();k.diToi(3,3,(h-v.huong+v.yaw)*180/PI,-.03)}
const dao=noi=>{moCanh();R=null;dangChoi='';x.tuBong=0;k.moi={ruoc:.35,cho:.85,nuoc:.5,im:true};S.hung.value=.62;const[p,o]=(CHO[noi]||CHO.dau)();W={p:p.clone(),p0:p.clone(),b:0,bay:noi==='dau'?0:9};nhinToi(p,o);san.bongTai(p.clone().lerp(o,.6));k.may=mayDao}
const mayDao=dt=>{if(!W)return;if(W.bay<6){W.bay+=dt;const u=Math.min(1,W.bay/6),e=u*u*(3-2*u),a=q(84,74,19),b=q(30,52,15),c=W.p.clone().setY(1.65),p=a.multiplyScalar((1-e)**2).addScaledVector(b,2*e*(1-e)).addScaledVector(c,e*e),h0=W.h0===undefined?(W.h0=k.vt().huong):W.h0,l=q(62,24,0).lerp(V(c.x-Math.sin(h0)*12,1.3,c.z-Math.cos(h0)*12),e*e);k.cam.position.copy(p);k.cam.lookAt(l);return}const h=k.vt().huong,c=k.cam,pt2=c.rotation.x;let a=(phim.KeyW||phim.ArrowUp?1:0)-(phim.KeyS||phim.ArrowDown?1:0),b=(phim.KeyD?1:0)-(phim.KeyA?1:0);const dg=Math.min(innerWidth,innerHeight)*.15;for(const t of k.tay.values())if(t.di){let X2=(t.x-t.x0)/dg,Y=(t.y-t.y0)/dg;const l=Math.hypot(X2,Y);if(l>1){X2/=l;Y/=l}a-=Y;b+=X2}const l=Math.hypot(a,b);if(l>.05){const v=(l>.92?4.3:2.7)*dt,s=Math.sin(h),o=Math.cos(h),dx=(-s*a+o*b)*v,dz=(-o*a-s*b)*v,n=W.p.clone();n.x+=dx;n.z+=dz;{const[u,m]=theoCau(n.x,n.z);if(u>-1.3&&u<DAI+1.6&&Math.abs(m)<1.6){const s=m-Math.max(-.5,Math.min(.5,m)),v=s*Math.min(1,dt*9)+(Math.abs(s)<.12?s*(1-Math.min(1,dt*9)):0);n.x-=e1.x*v;n.z-=e1.z*v}}if(diDuoc(n))W.p.copy(n);else{const m=W.p.clone();m.x+=dx;if(diDuoc(m))W.p.copy(m);else{m.copy(W.p);m.z+=dz;if(diDuoc(m))W.p.copy(m)}}W.b+=v*3}const[qa,qb]=toaDo(W.p),cu=theoCau(W.p.x,W.p.z),nen=qa>70&&qa<106&&qb<-1.4&&qb>-3.6?(qb<-2.75?.62:qb<-2.05?.45:.22):Math.abs(cu[1])<RONG&&cu[0]>-.4&&cu[0]<DAI+.4?vong(cu[0]):0;W.y=(W.y||0)+(nen-(W.y||0))*Math.min(1,dt*8);c.position.set(W.p.x,1.65+W.y+Math.sin(W.b)*.02,W.p.z);c.rotation.set(pt2,h,0,'YXZ')}
// đang đứng gần trò nào
const gan=()=>{if(!W)return'';if(W.p0){if(W.p.distanceTo(W.p0)<2.5)return'';W.p0=null}const p=W.p,[a,b]=toaDo(p),c=td(...TR.lon.TAM),n=td(-3,12.5);if(b<0)return a>60?'cau':a<38?'vit':'';if(Math.hypot(p.x-c.x,p.z-c.z)<7.6)return'lon';{const e=td(...TR.ga.TAM);if(Math.hypot(p.x-e.x,p.z-e.z)<6)return'ga'}if(Math.hypot(p.x-n.x,p.z-n.z)<6)return'nieu';if(Math.hypot(p.x-DU.x,p.z-DU.z)<11)return'du';return''}
// ===== ĐU TRE =====
// hình cây đu và cách nhún ở du_tre.js, dùng chung với lúc đi dạo ngày thường
const vaoDu=()=>{DU_=taoLuot({k,hoi:true,sang:x.sang,xong:()=>x.xong(2),hung:v=>{S.hung.value=v},reo:(v,g)=>am.reo(v,g),cheo:v=>am.cheo(v),trong:()=>{const a=k.am();if(a)a.hoi()}});R=DU_.R;const l=DU_;xg.sau(()=>{if(DU_===l)l.len()},4.6)},nhun=b=>DU_&&DU_.nhun(b)
// ===== CẦU KIỀU =====
return{vao,dao,gan,nhun,mo:()=>{if(!G)dung()},get R(){return dangChoi==='du'?R:dangChoi&&TR?TR[dangChoi].R:null},get W(){return W},get TR(){return TR},an(){nghi();x.tuBong=0;dangChoi='';san.G.add(S.vongM,S.giotM)},tat(){nghi();x.tuBong=0;dangChoi='';if(G)san.G.add(S.vongM,S.giotM)},TREN,
 buoc(dt){if(!G||!G.visible)return;if(DU_)DU_.buoc(dt);else lacKhong(x.t(),1);for(const n in TR)TR[n].buoc(dt);damA.che(x.mat,W?1.8:1.25);damX.che(x.mat,1.4)}}}
