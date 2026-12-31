// Xe người chơi tự lái: cách chạy, máy quay, đèn, tiếng cho cả sáu loại xe (xe_bo.js dựng hình, xe_nguoi.js đặt người, xe_tieng.js tiếng).
// chay.js đưa vào các hàm chung (at, pt, tuyen, GH, NGA) nên thêm tuyến đường mới không phải sửa tệp này.
// Tốc độ, độ bốc từng xe là số ước cho vừa đường làng trong game, không phải số của hãng.
import{hinhBua,coLoc,theoLoc}from'./loc.js'
import{taoDo}from'./c1_nguoi.js'
import{rapXe,xeTheoMa,XE,vlGuong}from'./xe_bo.js'
import{Xe,demXe,NHUA}from'./xe_hinh.js'
import{taoNguoiLai}from'./xe_nguoi.js'
import{taoMay,coiXe,cuaXe,xiNhan}from'./xe_tieng.js'
import{noiChonXe,moChonXe}from'./xe_chon.js'
const KHOA='lang-gao-xe'
export const taoXeMay=c=>{
const{T,D,DT,cam,sc,$,den,GH,NGA,tuyen,DAN,tay,tt}=c,{V,PI,pt,at}=D,B=document.body
const kep=(x,a,b)=>Math.max(a,Math.min(b,x)),chuan=a=>Math.atan2(Math.sin(a),Math.cos(a)),muot=t=>t*t*(3-2*t)
// ngoài các chương thì bộ kịch bản không tự xoá lời, nên xe nói xong phải tự xoá
const noiNgan=(x,g)=>{if(!c.noi)return;c.noi(x,g);setTimeout(()=>{if($('loi').textContent===x)c.noi('')},g*1000)}
// xe đang dùng, nhớ cho lần sau
let chon={ma:'wave',mau:3};try{const q=JSON.parse(localStorage.getItem(KHOA));if(q&&XE.some(x=>x.ma===q.ma))chon={ma:q.ma,mau:q.mau|0}}catch(e){}
let H=xeTheoMa(chon.ma),C=H.chay,oto=!!H.vet
// nửa lòng đường tâm xe được chạy và làn phải quen đi; tuyến chưa biết thì lấy số an toàn nhất. Ô tô rộng nên chừa thêm hai bên
const RONG=[2,3.15,3.15,3.15,2.6,2.6,3.6],LAN=[.95,1.5,1.5,1.5,1.25,1.25,1.7],rong=k=>(RONG[k]||2)-(oto?k===0?.8:.55:0),lan=k=>oto?k===0?.45:(LAN[k]||.95)+.12:LAN[k]||.95
const VTD=8.4
let X=null,vet=null,bongX=null,bua=null
const NG=taoNguoiLai()
const veVet=()=>{const c=document.createElement('canvas');c.width=128;c.height=256;const g=c.getContext('2d'),im=g.createImageData(128,256);for(let y=0;y<256;y++)for(let x=0;x<128;x++){const t=1-y/255,w=.13+.8*Math.pow(t,.75),u=Math.abs((x-63.5)/63.5)/w,b=Math.max(0,1-u*u),k=b*b*Math.min(1,t*7)*Math.pow(1-t,1.25)*1.25,i=(y*128+x)*4;im.data[i]=255*k;im.data[i+1]=238*k;im.data[i+2]=200*k;im.data[i+3]=255}g.putImageData(im,0,0);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const m=new T.Mesh(new T.PlaneGeometry(9,17).rotateX(-PI/2).rotateY(PI).translate(0,0,9.4),new T.MeshBasicMaterial({map:t,transparent:true,blending:T.AdditiveBlending,depthWrite:false,fog:false,opacity:.17,polygonOffset:true,polygonOffsetFactor:-3}));m.position.y=.08;m.renderOrder=3;m.visible=false;vet=m}
// dựng xe đang chọn; xe cũ bỏ khỏi bộ nhớ
const dung=()=>{if(X){NG.thoi();vet&&vet.removeFromParent();bongX&&bongX.removeFromParent();bua&&bua.removeFromParent();X.xa&&X.xa.bo();X.bo()}
 H=xeTheoMa(chon.ma);C=H.chay;oto=!!H.vet;X=rapXe(H,chon.mau);X.ngh=new T.Group();X.goc.add(X.ngh);X.ngh.add(X.than);X.goc.visible=false;sc.add(X.goc)
 // chân chống nghiêng, chỉ thấy khi dựng xe
 if(!oto){const k=new Xe(H.giua);if(H.chong)H.chong(k);else{const z=H.giua-.02;k.ong([z,.26,.1],[z-.05,.035,.235],.011,.011,'#4a4d52',.3,7);k.o(z-.05,.033,.238,[.026,.008,.03],'#4a4d52',.3,8)}X.chong=k.luoi();X.than.add(X.chong)}
 if(!vet)veVet();X.goc.add(vet);if(!bongX)bongX=taoDo({T,D,DT,cam}).bong(1,1);bongX.scale.set(H.rong*(oto?1.25:1.35),1,H.dai*(oto?1.12:1.22));X.goc.add(bongX)
 // bùa lộc: treo cần gương trái, ô tô treo gương trong xe
 if(!bua){bua=hinhBua();bua.rotation.y=PI;theoLoc(()=>{bua.visible=coLoc('bua')})}if(oto){bua.position.set(0,1.25,.37);bua.scale.setScalar(.5);X.than.add(bua)}else{const g=H.guongTam||[1.19,.985,.18];bua.position.set(g[2]-.05,g[1]-.04,g[0]-H.giua-.04);bua.scale.setScalar(.62);X.laiR.add(bua)}bua.visible=coLoc('bua')
 X.vet=vet;X.xa=null;kNgo=-1}
// bản nhẹ khi xe đỗ xa
const xaGan=l=>{const x=l>(oto?26:17);if(x&&!X.xa){X.xa=rapXe(H,chon.mau,1);X.xa.than.rotation.z=oto?0:-.15;X.goc.add(X.xa.goc)}if(X.xa)X.xa.goc.visible=x;X.ngh.visible=!x}
// ===== trạng thái
let ngoi=false,hien=false,h=1,v=0,W=0,psi=0,rT=0,nhin=0,yL=0,sL=null,dL=0,P=V(0,0,0),cong=null,len=0,lac=0,laiG=0,ket=0,day=0,keoLui=0,choLui=false,tuT=false,goc2=0,rungT=0,coiT=0,Wt=0,truocKhoa=false,mW=null,kNgo=-1,huongDi=1,cuaT=0,nhay=0,nhayB=0,dangDap=0,bk=0
let sau=true // góc nhìn: true từ sau xe, false từ chỗ người lái
const A0=V(0,0,0),QA=new T.Quaternion(),QB=new T.Quaternion(),EU=new T.Euler(0,0,0,'YXZ'),PB=V(0,0,0)
const goc0=(s,hh)=>{const t=at(s)[1];return Math.atan2(-t.x*hh,-t.z*hh)},huong=w=>[-Math.sin(w),-Math.cos(w)]
// chiếu một điểm về toạ độ (s,d) của tuyến chứa s0
// cuối tuyến k theo chiều h có nối thẳng sang tuyến khác không: trả s ở tuyến kia
const noiTiep=(k,h)=>{const m=GH[k][h>0?1:0];for(const[a,b]of c.NOI_DAU){if(a===m)return b;if(b===m)return a}return null}
const chieu=(p,s0)=>{let s=s0;const k=tuyen(s0);for(let i=0;i<4;i++){const[a,t]=at(s);s+=(p.x-a.x)*t.x+(p.z-a.z)*t.z;s=kep(s,GH[k][0],GH[k][1])}const[a,t]=at(s);return[s,-(p.x-a.x)*t.z+(p.z-a.z)*t.x]}
const mocPha=l=>{const q=den[den.length-1];if(l){if(!q.userData.giu)q.userData.giu='xe'}else if(q.userData.giu==='xe'){q.userData.giu=0;q.intensity=0;c.veLai()}}
const anTay=x=>{for(const m of cam.children)m.traverse(q=>q.layers.set(x?7:0))}
const LG=[['cu','Đẩy cần lên để chạy, gạt ngang để rẽ, kéo xuống để phanh rồi quay đầu'],['mt','W chạy, A D lái, S phanh rồi quay đầu, H còi, V đổi góc nhìn, X xuống xe']];let goiCu=null
let xaXe=false;const nut=()=>{B.classList.toggle('dixe',ngoi);$('xmlen').lastChild.textContent=ngoi?'Xuống xe':xaXe?'Gọi xe tới':'Lên xe'}
const goi=x=>{const o=$('goi');if(x){if(!goiCu){goiCu=LG.map(([k])=>o.querySelector('.'+k).textContent);LG.forEach(([k,t])=>o.querySelector('.'+k).textContent=t)}o.classList.remove('an');clearTimeout(goi.t);goi.t=setTimeout(()=>o.classList.add('an'),7000)}else if(goiCu){LG.forEach(([k],i)=>o.querySelector('.'+k).textContent=goiCu[i]);goiCu=null;o.classList.add('an')}}
// dựng xe bên lề, trước mặt người chơi một quãng
const dungCanh=(xa=2.4)=>{if(!X)dung();if(oto)xa+=2.4;const s=tt.s,d=tt.d,k=tuyen(s),hh=Math.abs(chuan(tt.yaw))>PI/2?-1:1,e=rong(k)-.25;let dx=(d<0?-1:1)*e;if(Math.abs(dx-d)<(oto?1.9:.85))dx=-dx;const sx=kep(s+hh*xa,GH[k][0]+1,GH[k][1]-1);P.copy(pt(sx,dx));h=hh;W=goc0(sx,hh);psi=0;hien=true;mW=[sx,dx]}
const veXe=()=>{const g=X.goc;g.visible=hien;if(!hien)return;g.position.copy(P);g.rotation.y=W+PI}
const GAN=()=>oto?6.6:3.6,lenXe=()=>{if(ngoi||!c.duocDi())return;if(!X)dung();const s=tt.s,d=tt.d,xa=hien?Math.hypot(P.x-cam.position.x,P.z-cam.position.z):99;if(xa>GAN())dungCanh(.6);const k=tuyen(s),[a,b]=chieu(P,s);h=Math.abs(chuan(tt.yaw))>PI/2?-1:1;Wt=goc0(a,h);nhin=chuan(tt.yaw+goc0(s,1)-Wt)*.6;tt.s=a;tt.d=b;P.copy(pt(a,b));A0.copy(cam.position);QA.copy(cam.quaternion);len=1e-4;ngoi=true;v=0;psi=0;cong=null;ket=keoLui=0;choLui=false;tuT=tt.tuDi;rT=kep(b*h,-rong(k),rong(k));lac=laiG=0;anTay(true);nut();goi(true);may(true);sL=null;if(oto){cuaT=1;const l=c.loa();l&&cuaXe(l,0)}}
// xuống xe: giu=true khi nơi đứng đã được đặt sẵn từ bên ngoài
const xuongXe=(giu,giau)=>{if(!ngoi)return;ngoi=false;const k=tuyen(tt.s),w=cong?cong.w:W;if(cong){const q=chieu(P,cong.v??tt.s);tt.s=q[0];tt.d=q[1];cong=null}anTay(false);mocPha(false);may(false);goi(false);X.vet.visible=false;NG.thoi();v=0;lac=0;nhay=0;huongDi=1;if(oto&&!giau){cuaT=1;const l=c.loa();l&&cuaXe(l,0)}
 if(!giu){const s=tt.s,k2=tuyen(s),hh=Math.abs(chuan(w-goc0(s,1)))>PI/2?-1:1,r=tt.d,e=rong(k2)-.25;// xe tấp vào lề phải, người đứng phía trong
  const dx=kep(r+hh*.7,-e,e);P.copy(pt(s,dx));mW=[s,dx];W=goc0(s,hh);h=hh;tt.d=dx-hh*(oto?1.75:1.15);tt.s=s-hh*(oto?.2:.9);tt.yaw=chuan(hh>0?-.12:PI-.12);tt.pit=-.05}else if(!giau)dungCanh()
 if(giau){hien=false;mW=null}nut();c.veLai();tt.tuDi=false;sL=null}
const lui=()=>{if(!ngoi)return false;xuongXe();return true}
// ===== nơi có thể rẽ: quanh mỗi ngã, mỗi hướng của tuyến kia là một lựa chọn
const duongRe=(s,hh)=>{const o=[],k=tuyen(s),F=huong(goc0(s,hh));for(const[x,y]of NGA)for(const[u,w]of[[x,y],[y,x]]){if(tuyen(u)!==k||tuyen(w)===k)continue;const con=(u-s)*hh;if(con<-1||con>26)continue;const G=GH[tuyen(w)];for(const q of[-1,1]){if(w+q*11<G[0]||w+q*11>G[1])continue;const E=huong(goc0(w+q*7,q));o.push({u,v:w,q,con,goc:Math.atan2(-E[0]*F[1]+E[1]*F[0],E[0]*F[0]+E[1]*F[1])})}}return o}
const cungRe=(p3,w3,vm,them)=>{const a=huong(W),b=huong(w3),l=P.distanceTo(p3),k=them.quay?Math.max(1.5,l*.68):l*.42,p1=V(P.x+a[0]*k,0,P.z+a[1]*k),p2=V(p3.x-b[0]*k,0,p3.z-b[1]*k),q=new T.CubicBezierCurve3(P.clone(),p1,p2,p3.clone());q.arcLengthDivisions=40;cong={q,l:q.getLength(),x:0,vm,w:W,w3,...them}}
const reVao=e=>{const k=tuyen(e.v),s3=e.v+e.q*(oto?9.5:7.5);cungRe(pt(s3,e.q*lan(k)),goc0(s3,e.q),oto?3.7:Math.min(4.6,C.vt*.8),{v:e.v,s3,h3:e.q})}
// ô tô quay đầu nhiều nhịp: tiến đánh hết lái, lùi trả lái, tiến ra. Mỗi điểm [x, z, hướng thân, quãng, chiều]
const banhNhip=(s,k)=>{const r0=tt.d*h,rD=-lan(k),R=k===0?2.5:3.9,A=(k===0?58:68)*PI/180,Dl=Math.max(.2,r0+lan(k)),cB=kep(Dl/(2*R)-1+Math.cos(A),-.94,.6),Bt=Math.acos(cB),M=[],w0=goc0(s,h);let x=P.x,z=P.z,g=chuan(W-w0),l=0;const di=(den,ch)=>{const n=16,g0=g,dl=R*Math.abs(den-g0)/n;for(let i=0;i<n;i++){const gm=g0+(den-g0)*(i+.5)/n,f=huong(w0+gm);x+=f[0]*dl*ch;z+=f[1]*dl*ch;l+=dl;g=g0+(den-g0)*(i+1)/n;M.push([x,z,w0+g,l,ch])}};M.push([x,z,W,0,1]);di(A,1);const c1=l;di(Bt,-1);const c2=l;di(PI,1)
 const tim=u=>{const y=u*l;let i=1;while(i<M.length-1&&M[i][3]<y)i++;const a=M[i-1],b=M[i];return[a,b,kep((y-a[3])/(b[3]-a[3]||1),0,1)]},q={getPointAt(u){const[a,b,t]=tim(u);return V(a[0]+(b[0]-a[0])*t,0,a[1]+(b[1]-a[1])*t)},getTangentAt(u){const[a,b,t]=tim(u),f=huong(a[2]+(b[2]-a[2])*t);return V(f[0],0,f[1])},chieu:u=>tim(u)[1][4]}
 const e=chieu(V(x,0,z),s);cong={q,l,x:0,vm:k===0?1.5:2.1,w:W,w3:goc0(s,-h),v:null,s3:e[0],h3:-h,quay:1,nhip:[c1,c2],doi:0}}
const quayDau=()=>{if(oto){banhNhip(tt.s,tuyen(tt.s));return}const s=tt.s,k=tuyen(s),d=tt.d,e=Math.min(rong(k),Math.max(1.05,lan(k)));let d3=d>0?-e:e;if(Math.abs(d3-d)<1.6)d3=d>0?-rong(k):rong(k);const s3=kep(s+h*.6,GH[k][0]+.5,GH[k][1]-.5);cungRe(pt(s3,d3),goc0(s3,-h),2.6,{v:null,s3,h3:-h,quay:1})}
// ===== người và xe quanh mình: [trước mặt L, lệch phải r, tốc độ dọc theo mình, khoảng tránh]
const O=[];const quanh=(dt,F,R)=>{O.length=0;const s=tt.s,k=tuyen(s),kv=cong&&cong.v!=null?tuyen(cong.v):-1,sv=cong&&cong.v;for(const a of DAN){const ka=tuyen(a.s);a.xo=a.xo||0;let trong=ka===k&&Math.abs(a.s-s)<24||ka===kv&&Math.abs(a.s-sv)<18,dich=0;if(!trong&&!cong)for(const[x,y]of NGA)if(tuyen(x)===k&&ka===tuyen(y)&&Math.abs(x-s)<16&&Math.abs(a.s-y)<12||tuyen(y)===k&&ka===tuyen(x)&&Math.abs(y-s)<16&&Math.abs(a.s-x)<12)trong=true
  if(trong){const[p,t]=at(a.s),d=a.d+a.o,x=p.x-t.z*d-P.x,z=p.z+t.x*d-P.z,L=x*F[0]+z*F[1],r=x*R[0]+z*R[1],doc=t.x*F[0]+t.z*F[1],ng=-t.z*R[0]+t.x*R[1],ga=(a.k==='nguoi'?.98:1.12)+(oto?.5:0);if(L>-2.2&&L<22&&Math.abs(r)<6)O.push([L,r,a.h*a.v*doc,ga,x+P.x,z+P.z])
   // người ở sát xe thì nép ra; bấm còi thì nép sớm hơn
   if(L>-1.6&&L<(ngoi?2.5+v*(coiT>0?1.5:.75):1.8)&&Math.abs(r)<ga+.12&&Math.abs(ng)>.35)dich=(Math.sign(Math.abs(r)>.28?r:(a.d>0?1:-1)*ng)||1)*Math.sign(ng)*(ga+.2-Math.abs(r)+Math.abs(a.xo))}
  const gh=ka===0?3.3:4.2,m=dich?kep(kep(a.d+dich,-gh,gh)-a.d,-1.7,1.7):0;a.xo+=kep(m-a.xo,-(dich?3.4:1)*dt,(dich?3.4:1)*dt);if(Math.abs(a.xo)>.01){const q=Math.min(1,dt*2.4);a.o=a.xo/(1-q)}}}
// ===== một khung hình: true khi xe đang lo việc đi lại
const chay=(dt,a,b)=>{const duoc=c.duocDi();$('xm').classList.toggle('co',duoc||ngoi);coiT=Math.max(0,coiT-dt)
 const ngoai=sL!==null&&(Math.abs(tt.s-sL)>1e-6||Math.abs(tt.d-dL)>1e-6)
 if(!duoc){if(ngoi)xuongXe(true,true);if(hien){hien=false;if(X)X.goc.visible=false}truocKhoa=true;return false}
 if(!ngoi){if(truocKhoa||!hien||!X){truocKhoa=false;if(!X||!mW||tuyen(mW[0])!==tuyen(tt.s)||Math.abs(mW[0]-tt.s)>60)dungCanh();else hien=true}{const x=Math.hypot(P.x-cam.position.x,P.z-cam.position.z)>GAN();if(x!==xaXe){xaXe=x;nut()}}if(tuyen(tt.s)===tuyen(mW[0])&&Math.abs(tt.s-mW[0])<30){const F=huong(W);const s=tt.s;tt.s=mW[0];quanh(dt,F,[-F[1],F[0]]);tt.s=s}return false}
 // tới nơi khác bằng bản đồ hoặc do chương đưa đi: xe theo cùng
 if(ngoai){cong=null;v=0;psi=0;h=Math.abs(chuan(tt.yaw))>PI/2?-1:1;const k=tuyen(tt.s);tt.s=kep(tt.s,GH[k][0]+1,GH[k][1]-1);tt.d=kep(tt.d,-rong(k),rong(k));W=goc0(tt.s,h);nhin=chuan(tt.yaw+goc0(tt.s,1)-W);rT=tt.d*h;P.copy(pt(tt.s,tt.d));mW=null;ket=0;if(len)len=0;yL=tt.yaw;tuT=false}
 else if(sL!==null)nhin=chuan(nhin+tt.yaw-yL)
 if(len){len+=dt/(oto?1.2:.75);W+=chuan(Wt-W)*Math.min(1,dt*7);if(len>=1){len=0;W=Wt}datS();return true}
 const tu=tt.tuDi;if(tu&&!tuT&&tt.h!==h&&!cong){tuT=true;quayDau()}tuT=tu;if(tu)a=1,b=0
 const s=tt.s,k=tuyen(s),F=huong(W),R=[-F[1],F[0]];quanh(dt,F,R)
 // ga và phanh
 const l=Math.min(1,Math.hypot(a,b));let vm=tu?Math.min(VTD,C.vt*.86):a<-.35?0:l<.1?0:C.vt*Math.max(.25,l),ph=a<-.35;if(oto&&k===0){vm=Math.min(vm,C.hep);if(kNgo!==0&&v>1)noiNgan('Đường làng hẹp, đi chậm thôi.',3.2)}if(v>1||k!==0)kNgo=k;
 // người, xe phía trước
 for(const[L,r,vo,ga]of O)if(L>.2&&Math.abs(r)<ga*.86)vm=Math.min(vm,Math.max(0,vo)+Math.sqrt(6.4*Math.max(0,L-(oto?3.4:2.2)-Math.max(0,-vo)*.5)))
 let dong=0;for(const[L]of O)if(L>0&&L<17)dong++;vm=Math.min(vm,Math.max(Math.min(5,C.vt),C.vt+1.4-dong*.62))
 let vt2=0
 if(cong){if(cong.nhip){/* tới chỗ đổi chiều thì gần dừng */const n=Math.min(...cong.nhip.map(q=>Math.abs(q-cong.x)));vm=Math.min(cong.vm,.35+n*1.6)}else if(cong.quay)vm=Math.min(cong.vm,C.vt*.6);else{vm=Math.min(vm||(ph?0:cong.vm*.6),cong.vm);if(!tu&&l<.1)vm=cong.vm*.6}
  // ai đang đứng trên đường cong sắp đi qua thì chậm lại, chờ họ qua
  let kin=99;for(let m=.6;m<8;m+=.7){const u=(cong.x+m)/cong.l,p=cong.q.getPointAt(Math.min(1,u)),du=Math.max(0,cong.x+m-cong.l),b=huong(cong.w3);p.x+=b[0]*du;p.z+=b[1]*du;if(O.some(q=>q[0]>.1&&Math.hypot(q[4]-p.x,q[5]-p.z)<q[3])){kin=m;break}}if(kin<99)vm=Math.min(vm,Math.sqrt(6.4*Math.max(0,kin-1.5)))
  v+=kep(vm-v,-C.phanh*dt,Math.min(3.4,C.ga)*dt);if(v<(cong.nhip?.3:.5)&&(!ph||cong.quay)&&(kin>1.8||cong.nhip))v=cong.nhip?.3:.5;cong.x+=v*dt;const u=Math.min(1,cong.x/cong.l),p=cong.q.getPointAt(u),t=cong.q.getTangentAt(u);huongDi=cong.q.chieu?cong.q.chieu(u):1;P.set(p.x,0,p.z);const w=Math.atan2(-t.x,-t.z);vt2=chuan(w-W)/Math.max(dt,.001);W=w;cong.w=w
  if(cong.v!=null&&u>.5&&!cong.qua){cong.qua=1}const q=chieu(P,cong.qua?cong.v:tt.s);tt.s=q[0];tt.d=q[1]
  if(u>=1){huongDi=1;h=cong.h3;tt.h=h;const q=chieu(P,cong.s3);tt.s=q[0];tt.d=q[1];cong=null;psi=0;rT=tt.d*h;W=goc0(tt.s,h);if(tu)tuT=true}
 }else{
  // khúc cua phía trước
  const s2=kep(s+h*(4+v*1.1),GH[k][0],GH[k][1]),cv=Math.abs(chuan(goc0(s2,h)-goc0(s,h)))/Math.max(3,Math.abs(s2-s));if(cv>.004)vm=Math.min(vm,Math.max(4.5,Math.sqrt(2.6/cv)))
  // ngã rẽ
  const re=duongRe(s,h),cuoi=noiTiep(k,h)!==null?h*1e9:h>0?GH[k][1]:GH[k][0];let het=(cuoi-s)*h,laNga=false;for(const e of re){vm=Math.min(vm,5.2+Math.max(0,e.con-7)*.55);if((cuoi-e.u)*h<15){laNga=true;het=Math.min(het,e.con-.5)}}
  let e=null;if(re.length&&re[0].con<(oto?11:8.5)){if(tu){if(laNga||re.some(q=>h>0&&tuyen(q.v)===0)){const G=q=>{const g=GH[tuyen(q.v)];return q.q>0?g[1]-q.v:q.v-g[0]};e=re.reduce((x,y)=>G(y)>G(x)?y:x)}}else if(Math.abs(b)>.42)e=re.find(q=>Math.abs(q.goc)>.45&&Math.sign(q.goc)===Math.sign(b))||null}
  if(e&&e.con>-.5)reVao(e)
  vm=Math.min(vm,Math.sqrt(5*Math.max(0,het-1.2)))
  if(tu&&!laNga&&het<2.6&&!cong)quayDau()
  // kéo cần xuống: phanh, giữ thêm một chút khi đã dừng thì quay đầu
  if(ph&&!tu){if(v<.35&&!choLui){keoLui+=dt;if(keoLui>.3){choLui=true;keoLui=0;quayDau()}}}else{keoLui=0;if(a>-.2)choLui=false}
  v+=kep(vm-v,-(ph?C.phanh:vm<v-3?Math.min(6,C.phanh):C.tieng==='dap'?1.1:C.tieng==='dien'?2.6:3.2)*dt,(C.ga*Math.max(.22,1-v/C.vt*.62))*dt);if(v<.02)v=0
  // giữ làn, lái theo cần, tự lách
  const e2=rong(k),r=tt.d*h;if(tu)rT+=(lan(k)-rT)*Math.min(1,dt*.9);else rT=kep(rT+b*3.6*dt*Math.min(1,v/2.5),-e2,e2);let rA=rT;if(O.length){let tot=1e9;for(let i=-9;i<=9;i++){const x=i/9*e2;let g=Math.abs(x-rT)*.55+Math.abs(x-r)*.25;for(const[L,o,vo,ga]of O){const vr=v-vo;if(L<-1.5||(vr<.3&&L>3.5))continue;const tg=Math.max(0,L-1.5)/Math.max(.8,vr);if(tg>2.6)continue;const cach=Math.abs(x-(r+o));if(cach<ga)g+=(1-cach/ga*.7)*5*(1.15-tg/2.6)}if(g<tot){tot=g;rA=x}}}
  const pT=v<.15?0:kep(Math.atan((rA-r)*1.7/Math.max(2.2,v)),-.5,.5),c0=psi;psi+=(pT-psi)*Math.min(1,dt*5);const w0=W;{const x=s+h*v*Math.cos(psi)*dt;/* hai tuyến nối đầu vào nhau thì chạy thẳng sang */const nt=noiTiep(k,h);if(nt!==null&&(h>0?x>GH[k][1]-.05:x<GH[k][0]+.05)){const g=GH[tuyen(nt)];h=nt===g[0]?1:-1;tt.h=h;tt.s=nt+h*.06}else tt.s=nt!==null?x:kep(x,GH[k][0]+.3,GH[k][1]-.3)}tt.d=h*(r+v*Math.sin(psi)*dt);W=goc0(tt.s,h)-psi;if(cong){W=w0;cong=null;if(e)reVao(e);else quayDau()}vt2=chuan(W-w0)/Math.max(dt,.001);P.copy(pt(tt.s,tt.d))}
 // nghiêng xe, xoay ghi đông, bánh quay
 lac+=(kep(-vt2*v*.075,-.3,.3)*C.nghieng-lac)*Math.min(1,dt*5);laiG+=(kep(vt2/Math.max(oto?.8:1.4,v)*huongDi*(oto?2.3:1.15),-.55,.55)-laiG)*Math.min(1,dt*(oto?5:7));for(const b of X.banhXe)b.rotation.x+=huongDi*v*dt/H.banh[1];day=vm>v-.15&&v>.05&&!ph&&vm>.3?1:0;if(X.dui){if(day||v<1&&v>.1)dangDap=.35;dangDap-=dt;if(dangDap>0)X.dui.rotation.x+=v*dt/.78;for(const b of X.banDap)b.rotation.x=-X.dui.rotation.x}nhay=oto||C.tieng!=='dap'?cong?cong.quay?(cong.nhip?1:tt.d*h>0?1:1):Math.sign(chuan(cong.w3-W))||nhay:Math.abs(b)>.42&&duongRe(tt.s,h).length?-Math.sign(b):0:0;rungT+=dt*(9+v*1.6)
 if(!tay.size&&v>.6)nhin*=1-Math.min(1,dt*1.5);if(!tay.size&&v>.6)tt.pit*=1-Math.min(1,dt*1.2)
 tt.di(v*dt);datS();tieng();return true}
const datS=()=>{tt.yaw=chuan(W+nhin-goc0(tt.s,1))}
// ===== sau khi khung chung đặt máy quay: đặt xe, người lái và máy quay của xe
const cua=dt=>{if(!oto||!X.cua)return;if(cuaT>0){const x=cuaT;cuaT=Math.max(0,cuaT-dt/(ngoi?1.25:1.1));if(x>.12&&cuaT<=.12){const l=c.loa();l&&cuaXe(l,1)}}X.cua.rotation.y=-1.05*muot(kep(Math.min((1-cuaT)*4,cuaT*3.2),0,1))}
const sauDat=dt=>{sL=null;nguoi=false;if(!X)return;cua(dt);if(!ngoi){if(hien){veXe();const l=Math.hypot(P.x-cam.position.x,P.z-cam.position.z);xaGan(l);X.ngh.rotation.z=oto?0:-.15;xoayLai(oto?0:.38);if(X.chong)X.chong.visible=true;X.vet.visible=false;anhXe(false,dt);if(l<(oto?.9:.6))X.goc.visible=false}return}
 sL=tt.s;dL=tt.d;yL=tt.yaw;veXe();xaGan(0);const o=len?muot(len):1;X.ngh.rotation.z=oto?lac:len?-.15*(1-o):lac;xoayLai(oto?laiG:len?.38*(1-o):laiG);const em=C.tieng==='dien'||C.tieng==='dap'?.15:oto?.35:1,ru=.0022*Math.sin(rungT*7)*(v>.3?1:.5)*em+.006*Math.sin(rungT*.9)*Math.min(1,v/6);X.than.position.y=ru;if(X.chong)X.chong.visible=false
 const trong=!sau&&(!len||len>.7);X.dh&&X.dh.ve(v*3.6);if(!len||len>.55)nguoi=NG.dat(X,{dt,v,laiG,lac,nhin,trong,voLang:oto?laiG*5.5:0,mauMu:MU_BH[chon.ma]})
 if(X.kinh)for(const m of X.kinh)m.material.opacity=trong?.16:.5
 // máy quay
 const w=W+nhin,pit=tt.pit;if(sau){goc2=chuan(goc2);if(len||Math.abs(chuan(w-goc2))>2.6)goc2=w;goc2+=chuan(w-goc2)*Math.min(1,dt*(tay.size?14:cong&&cong.nhip?2.2:5));const f=huong(goc2),x=(oto?6.1:3.35)+.05*v,y=oto?2.5:1.92;PB.set(P.x-f[0]*x,Math.max(.5,y-pit*(oto?2.6:1.7))+ru*.6,P.z-f[1]*x);EU.set(kep(pit-(oto?.17:.115),-1,1),goc2,-lac*.14)}
 else{if(nguoi)PB.copy(NG.mat);else PB.set(P.x,1.47,P.z);if(!oto){const f=huong(W);PB.x-=f[0]*.34;PB.z-=f[1]*.34;PB.y-=.05}EU.set(kep(pit-(oto?.06:C.tieng==='dap'?.38:.26),-1.1,1.1),w,oto?-lac:-lac*.55)}
 QB.setFromEuler(EU);if(len){cam.position.lerpVectors(A0,PB,o);cam.quaternion.slerpQuaternions(QA,QB,o)}else{cam.position.copy(PB);cam.quaternion.copy(QB)}anhXe(true,dt)}
const MU_BH={wave:'#c9ced3',sh:'#e6e2d8',ab:'#b3202a',xmen:'#2f5a8a'}
const xoayLai=g=>{X.lai.quaternion.setFromAxisAngle(X.truc,oto?g*5.5:g);for(const q of X.chot)q.rotation.y=g}
// ===== đèn: mượn đèn điểm cuối trong k.den và vệt sáng trên mặt đường
const anhXe=(chayMay,dt)=>{const m=c.dem(),bat=m&&chayMay&&ngoi,sg=H.den.sang||1;demXe(m);X.mP.color.setScalar(bat?1.6:m?.16:.9);X.mH.color.setRGB(bat?(vPhanh()?1.5:.95):ngoi&&vPhanh()?1.1:m?.12:.5,.02,.015);if(X.dh){X.dh.m.emissiveIntensity=bat?.8:.12}vlGuong().color.setScalar(m?.13:.95)
 // xi nhan nháy theo bên sắp rẽ
 if(ngoi&&nhay){const l0=bk<.38;bk=(bk+dt)%.76;if(l0!==bk<.38&&oto){const l=c.loa();l&&xiNhan(l,bk<.38,sau?.02:.05)}}else bk=0;const s=ngoi&&nhay&&bk<.38,k0=m?.25:.62;for(const[b,M]of[[1,X.mXT],[-1,X.mXP]]){const x=s&&nhay===b;M.color.setRGB(x?1.7:k0,x?.75:k0*.5,x?.08:k0*.12)}
 X.vet.visible=bat;mocPha(bat);if(bat){X.vet.material.opacity=.17*sg;const q=den[den.length-1];if(q.userData.giu==='xe'){const f=huong(W-laiG*-.6);q.color.set(0xffe9c4);q.distance=DT?22:17;q.intensity=(DT?17:14)*sg;q.position.set(P.x+f[0]*(oto?7:6),2.1,P.z+f[1]*(oto?7:6))}}}
let vC=0,phT=0;const vPhanh=()=>{const x=v<vC-.02||v<.05;vC=v;phT=x?.15:Math.max(0,phT-.016);return phT>0}
// ===== tiếng máy
let M=null,nguoi=false
const may=bat=>{if(!bat){if(M){M.tat();M=null}return}const l=c.loa();if(!l||M||l.ac.state==='closed')return;M=taoMay(C.tieng,l,C.cao||1)}
const tieng=()=>{if(M&&M.kieu!==C.tieng)may(false);if(!M){may(true);if(!M)return}M.chay({v,day,an:document.hidden,trong:!sau})}
const coi=()=>{if(!ngoi)return;coiT=1.6;const l=c.loa();if(!l||l.ac.state!=='running')return;coiXe(C.tieng,l)}
// đổi sang xe khác: đang ngồi thì đổi tại chỗ, đang đi bộ thì xe tới đỗ bên lề
const lay=(ma,mau)=>{const cu=chon.ma;chon={ma,mau};try{localStorage.setItem(KHOA,JSON.stringify(chon))}catch(e){}may(false);dung();cong=null;v=0;huongDi=1;nhay=0;if(ngoi){const k=tuyen(tt.s);tt.d=kep(tt.d,-rong(k),rong(k));rT=tt.d*h;W=goc0(tt.s,h);P.copy(pt(tt.s,tt.d));may(true);sL=null;goc2=W+nhin}else if(c.duocDi())dungCanh();nut();c.veLai();return cu}
noiChonXe({ren:c.ren,DT,dangChon:()=>({...chon}),lay,duoc:()=>c.duocDi()||ngoi})
// chạm nút xe: lên, xuống
$('xmlen').oncontextmenu=e=>e.preventDefault();$('xmlen').onclick=()=>ngoi?xuongXe():lenXe()
window.moChonXe=moChonXe // giữ nút xe và mục Đổi xe do giao_dien.js gắn
$('xmcoi').onclick=coi;const doiGoc=()=>{if(!ngoi)return;sau=!sau;goc2=W+nhin};$('xmgoc').onclick=doiGoc
addEventListener('keydown',e=>{if(e.repeat||/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName))return;if(e.code==='KeyX'&&$('xm').classList.contains('co'))$('xmlen').click();if(e.code==='KeyH')coi();if(e.code==='KeyV')doiGoc();if(e.code==='KeyU'&&$('xm').classList.contains('co'))moChonXe()})
return{chay,sauDat,lui,lay,chonXe:moChonXe,get nguoi(){return ngoi&&nguoi},get ma(){return chon.ma},len:lenXe,xuong:xuongXe,get dang(){return ngoi},xem:()=>({ngoi,hien,v,h,W,nhin,lac,cong:!!cong,len,sau,P:[P.x,P.z],o:O.map(q=>q.slice()),X,laiG,nhay,huongDi,NG})}}
