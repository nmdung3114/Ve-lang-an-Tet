// Trận bóng bảy người trên sân cỏ nhân tạo: bóng, người, trí khôn. Không dính tới hình ảnh.
// u dọc sân (đội 0 đá về phía u dương), v ngang sân, y cao. Đơn vị mét, giây.
// nửa dài 23,5 m, nửa rộng 12 m: đúng cỡ sân thật đo trên ảnh vệ tinh
export const H=23.5,W=12,GON=3,CAO=2.2,LE=1.35
const kep=(x,a,b)=>Math.max(a,Math.min(b,x)),rn=Math.random,hyp=Math.hypot,chuan=a=>Math.atan2(Math.sin(a),Math.cos(a))
const NHA=[[-.95,0],[-.6,-.42],[-.6,.42],[-.28,0],[.02,-.64],[.02,.64],[.34,0]]
// khoảng cách từ điểm tới đoạn thẳng a-b, và tỉ lệ dọc đoạn
const xaDoan=(p,a,b)=>{const x=b.u-a.u,z=b.v-a.v,l=x*x+z*z||1,t=kep(((p.u-a.u)*x+(p.v-a.v)*z)/l,0,1);return[hyp(p.u-a.u-x*t,p.v-a.v-z*t),t]}
export const taoTran=(o={})=>{const su=(k,x)=>o.su&&o.su(k,x)
const P=[];for(let i=0;i<14;i++)P.push({i,t:i<7?0:1,gk:i%7===0,hu:NHA[i%7][0],hv:NHA[i%7][1],u:0,v:0,vu:0,vv:0,h:0,pha:rn()*6,bd:0,sut:0,tay:0,nga:null,cd:0,ap:0,choang:0,th:rn(),lx:rn()*6,an:0,vot:0,xoac:0})
const B={u:0,y:.11,v:0,vu:0,vy:0,vv:0,chu:-1,cuoi:-1,nhan:-1,moi:0,lan:0,sut:0,trong:0}
const S={P,B,ti:[0,0],pha:'choi',tp:0,t:0,cam:-1,doi:0,de:1,ghi:-1,ren:0,vao:{x:0,y:0}}
const dir=t=>t?-1:1
const cho=(p,lui=0)=>{const d=dir(p.t);return[kep(d*p.hu*H-(lui?d*1.5:0),p.t?1:-H,p.t?H:-1),p.hv*W]}
const xep=(doi=0)=>{for(const p of P){const[a,b]=cho(p,1);p.u=a;p.v=b;p.vu=p.vv=0;p.h=p.t?Math.PI:0;p.nga=null;p.tay=0;p.cd=p.choang=p.ap=p.vot=p.xoac=0}
 Object.assign(B,{u:0,y:.11,v:0,vu:0,vy:0,vv:0,chu:-1,nhan:-1,trong:0});const c=P[doi*7+6];c.u=-dir(doi)*.7;c.v=0;B.chu=c.i;B.cuoi=c.i;B.moi=1.2;S.pha='giao';S.tp=.9}
const moi=()=>{S.ti=[0,0];S.t=0;xep(0)}
// ----- cú chạm bóng
const da=(p,vu,vy,vv,k)=>{B.chu=-1;B.cuoi=p.i;B.vu=vu;B.vy=vy;B.vv=vv;B.y=Math.max(B.y,.14);B.lan++;B.sut=k==='sut'?1:0;B.nhan=-1;p.cd=.42;p.sut=1;p.h=Math.atan2(vv,vu);su(k,p)}
const chuyen=(p,m,bong=false)=>{const l=hyp(m.u-p.u,m.v-p.v),v=kep(7.5+l*.62,9,19),tg=l/(v*.8),x=m.u+m.vu*tg*.8-B.u,z=m.v+m.vv*tg*.8-B.v,q=hyp(x,z)||1,e=(rn()-.5)*.07,c=Math.cos(e),s=Math.sin(e),a=(x*c-z*s)/q,b=(x*s+z*c)/q;if(bong){const w=kep(q/1.15,8,15),T=q/w;da(p,a*w,4.9*T,b*w,'chuyen')}else da(p,a*v,.3,b*v,'chuyen');B.nhan=m.i}
const sutToi=(p,tv,ty,v)=>{const g=dir(p.t)*H,x=g-B.u,z=tv-B.v,q=hyp(x,z)||1,T=q/v;da(p,x/q*v,(ty-B.y)/T+4.9*T*(ty>.5?1:.55),z/q*v,'sut')}
const gonNguoc=p=>P[p.t?0:7].v>0?-1:1
const ho_=(p,q,t0)=>{let ho=9;for(const e of P)if(e.t!==p.t){const[k,t]=xaDoan(e,p,q);if(t>t0)ho=Math.min(ho,k)}return ho}
// ----- người chơi bấm nút: nut 'chuyen' | 'sut', luc 0..1
const bam=(nut,luc)=>{const p=P[S.cam];if(!p||S.pha!=='choi')return;const j=S.vao,co=hyp(j.x,j.y)>.25,a=co?Math.atan2(j.y,j.x):p.h
 if(B.chu===p.i){if(nut==='chuyen'){let m=null,x=-9;for(const q of P){if(q.t!==p.t||q===p||q.gk)continue;const l=hyp(q.u-p.u,q.v-p.v),g=Math.abs(chuan(Math.atan2(q.v-p.v,q.u-p.u)-a)),d=-g*(co?2.6:1.1)-Math.abs(l-11)*.04+Math.min(ho_(p,q,.08),3)*.28+(q.u-p.u)*.02-(l<3?1.5:0);if(d>x){x=d;m=q}}if(m){chuyen(p,m,luc>.45);S.cam=m.i;S.doi=.9}}
  else{const l=hyp(H-p.u,p.v),v=13.5+luc*10.5,tv=co&&Math.abs(j.y)>.28?Math.sign(j.y)*2.35:gonNguoc(p)*(1.5+rn()*.8),ty=.35+luc*1.5+(luc>.93?rn()*1.3:0),e=(.25+l*.045)*(.5+luc*.6);sutToi(p,tv+(rn()-.5)*2*e,Math.max(.15,ty+(rn()-.5)*e*.6),v)}}
 else if(nut==='chuyen')doiNguoi(true);else if(p.xoac<=0){p.xoac=.42;const x=B.u-p.u,z=B.v-p.v,q=hyp(x,z)||1,w=q<5?[x/q,z/q]:[Math.cos(p.h),Math.sin(p.h)];p.vu=w[0]*8.2;p.vv=w[1]*8.2;p.h=Math.atan2(w[1],w[0]);su('xoac',p)}}
const xaCam=q=>hyp(q.u-B.u-B.vu*.35,q.v-B.v-B.vv*.35)
const doiNguoi=ep=>{let m=-1,x=1e9;const c=P[S.cam];for(const q of P){if(q.t||q.gk||ep&&q.i===S.cam)continue;const l=xaCam(q)+(q.u>B.u&&B.chu>6?2.2:0);if(l<x){x=l;m=q.i}}if(m>=0&&m!==S.cam&&(ep||!c||c.t||c.gk||xaCam(c)>x+2.2)){S.cam=m;S.doi=ep?1.6:.8}}
// ----- trí khôn: người đang giữ bóng
const nghi=p=>{const d=dir(p.t),l=hyp(d*H-p.u,p.v);let gan=99;for(const e of P)if(e.t!==p.t)gan=Math.min(gan,hyp(e.u-p.u,e.v-p.v))
 if(p.gk){let m=null,x=-9;for(const q of P){if(q.t!==p.t||q===p)continue;const k=Math.min(ho_(p,q,0),4)*.5-Math.abs(hyp(q.u-p.u,q.v-p.v)-13)*.05;if(k>x){x=k;m=q}}chuyen(p,m,hyp(m.u-p.u,m.v-p.v)>11);return}
 let chan=9;const g={u:d*H,v:0};for(const e of P)if(e.t!==p.t&&!e.gk){const[k,t]=xaDoan(e,p,g);if(t>.05)chan=Math.min(chan,k)}
 if(l<16.5&&1.05-l/17-Math.abs(p.v)/24-(chan<.8?.3:0)>.26+rn()*.3){const e=.35+l*.05+(gan<1.5?.4:0);sutToi(p,gonNguoc(p)*(1.2+rn()*1.5)+(rn()-.5)*2*e,.2+rn()*1.5,(15+rn()*6)*(.86+.14*(p.t?S.de:.95)));return}
 let m=null,x=-9,mh=9;for(const q of P){if(q.t!==p.t||q===p||q.gk)continue;const w=hyp(q.u-p.u,q.v-p.v);if(w<4||w>24)continue;const ho=ho_(p,q,.08),k=(q.u-p.u)*d*.065+Math.min(ho,4)*.36-Math.abs(w-11)*.03;if(k>x){x=k;m=q;mh=ho}}
 if(m&&(gan<2.4&&x>.55||x>1.25&&rn()<.45))chuyen(p,m,mh<.9&&hyp(m.u-p.u,m.v-p.v)>9)}
// chỗ chạy tới để đón bóng lăn: [giây, u, v]
const gapBong=p=>{const v=p.gk?4.6:5.2,o=t=>{const k=(1-Math.exp(-.75*t))/.75;return[kep(B.u+B.vu*k,-H-1,H+1),kep(B.v+B.vv*k,-W-1,W+1)]};for(let t=0;t<2.6;t+=.2){const[u,z]=o(t);if(hyp(u-p.u,z-p.v)/v<t+.12)return[t,u,z]}const[u,z]=o(2.6);return[2.6+hyp(u-p.u,z-p.v)/v,u,z]}
// ----- một nhịp
const buoc=dt=>{S.t+=dt;S.tp-=dt;S.doi-=dt;const tay=S.cam>=0
 if(S.pha==='ban'){if(S.tp<=0)xep(S.ghi===0?1:0)}else if(S.pha==='giao'&&S.tp<=0){S.pha='choi';P[B.chu].th=.1}
 const c=B.chu>=0?P[B.chu]:null,cong=c?c.t:B.nhan>=0?P[B.nhan].t:-1,D0=[null,null],D1=[null,null]
 // ai chạy ra lấy bóng
 for(let t=0;t<2;t++){let x=1e9,y=1e9;for(const p of P){if(p.t!==t||p.gk||p.choang>0)continue;p._g=c?null:gapBong(p);const k=(c?hyp(p.u-B.u,p.v-B.v)/5:p._g[0])-(p.i===B.nhan?.6:0)+(c&&(p.u-B.u)*dir(t)>0?.35:0);if(k<x){y=x;D1[t]=D0[t];x=k;D0[t]=p}else if(k<y){y=k;D1[t]=p}}}
 if(tay&&S.pha==='choi'){if(c&&c.t===0&&!c.gk)S.cam=c.i;else if(S.doi<=0&&!(B.nhan>=0&&B.nhan<7))doiNguoi(false)}
 for(const p of P){let tu=p.u,tv=p.v,vm=4.7;const d=dir(p.t),laCam=tay&&p.i===S.cam;p.cd-=dt;p.choang-=dt;p.xoac-=dt;p.sut=Math.max(0,p.sut-dt*3.2)
  if(p.nga){p.nga.t+=dt;if(p.nga.t>1.15)p.nga=null}
  if(S.pha==='ban'){const vui=p.t===S.ghi&&S.tp>1.3;p.tay+=((vui?1:0)-p.tay)*Math.min(1,dt*6);if(S.tp<1.3){[tu,tv]=cho(p,1);vm=6.5}else if(vui&&!p.gk){const r=P[S.ren];if(p===r){tu=d*(H-5);tv=(r.v>0?1:-1)*(W-2)}else{tu=r.u-d*1.5;tv=r.v+(p.i%3-1)*1.3}vm=4.6}else{[tu,tv]=cho(p,1);vm=1.6}}
  else if(S.pha==='giao'){[tu,tv]=B.chu===p.i?[p.u,p.v]:cho(p,1)}
  else if(p.gk){const gu=-d*(H-.9),th=B.vu*-d,tc=th>5?Math.abs(gu-B.u)/th:9,vq=B.v+B.vv*tc
   if(c===p){tu=-d*(H-3);tv=p.v*.6;vm=2;p.th-=dt;if(p.th<=0&&B.moi<=0)nghi(p)}
   else if(!c&&tc<1.3&&Math.abs(vq)<GON+.9){p.pu=(p.pu||0)+dt;tu=gu;tv=p.pu>(p.t?.2:.14)?kep(vq,-GON,GON):p.v;vm=4.4;if(!p.nga&&tc<.46&&Math.abs(vq-p.v)>.75){p.nga={s:Math.sign(vq-p.v),t:0};su('nga',p)}}
   else{p.pu=0;const xa=hyp(B.u+d*H,B.v);if(c&&c.t!==p.t&&xa<7.5||!c&&xa<6&&hyp(B.vu,B.vv)<7){tu=B.u;tv=B.v;vm=4.9}else{tu=-d*(H-kep(1+xa*.05,1,3));tv=kep(B.v*.24,-2,2);vm=3.4}}}
  else if(c===p){if(!laCam){p.th-=dt;let a=d*H-p.u,b=-p.v*.55,q=hyp(a,b)||1;a/=q;b/=q;for(const e of P){if(e.t===p.t)continue;const x=p.u-e.u,z=p.v-e.v,l=hyp(x,z);if(l<4.2&&-x*a-z*b>-1){const k=(4.2-l)*.42/(l||1);a+=x*k*.5;b+=z*k}}if(p.v>W-2)b-=.8;if(p.v<-W+2)b+=.8;q=hyp(a,b)||1;tu=p.u+a/q*4;tv=p.v+b/q*4;vm=4.3*(p.t?.93+.07*S.de:1);if(p.th<=0&&B.moi<.3){p.th=.28+rn()*.3;nghi(p)}}}
  else if(!c&&(D0[p.t]===p||B.nhan===p.i)){const g=p._g||gapBong(p);tu=g[1];tv=g[2];vm=5.3}
  else if(c&&c.t!==p.t&&D0[p.t]===p){tu=B.u+Math.cos(c.h)*.5;tv=B.v+Math.sin(c.h)*.5;vm=p.t?4.75*(.94+.06*S.de):4.9}
  else{const cg=cong===p.t;let a=d*p.hu*H*.8+B.u*.5+d*(cg?4.2:-2.4),b=p.hv*W*.86+B.v*.28;if(cg){a+=d*2.6*Math.sin(S.t*.55+p.lx);b+=2.2*Math.sin(S.t*.8+p.lx*2)}else if(D1[p.t]===p&&c){a=B.u*.55-d*H*.4;b=B.v*.6}
   else{let e=null,x=9;for(const q of P)if(q.t!==p.t&&!q.gk){const l=hyp(q.u-a,q.v-b);if(l<x){x=l;e=q}}if(e){a+=(e.u-d*1.5-a)*.55;b+=(e.v-b)*.55}}
   tu=kep(a,-H+3,H-3);tv=kep(b,-W+1,W-1);vm=3.2+Math.min(2,hyp(tu-p.u,tv-p.v)*.35)}
  const x=tu-p.u,z=tv-p.v,l=hyp(x,z);let gt=16,a,b
  if(laCam&&S.pha==='choi'){const j=S.vao,m=Math.min(1,hyp(j.x,j.y));if(m>.12){const k=Math.min(1,m*1.15)/m;a=j.x*k;b=j.y*k;vm=c===p?5.15:5.9;gt=30;if(!c||c.t){const q=!c?gapBong(p):[0,B.u,B.v],gu=q[1]-p.u,gv=q[2]-p.v,gl=hyp(gu,gv)||1;if((a*gu+b*gv)/gl>.45&&gl<8){a+=(gu/gl-a)*.42;b+=(gv/gl-b)*.42}}a*=vm;b*=vm}else if(c===p||l<.15)a=b=0;else{a=x/l*vm*.92;b=z/l*vm*.92}}
  else{const k=Math.min(1,l*1.3);a=l>.05?x/l*vm*k:0;b=l>.05?z/l*vm*k:0}
  if(p.choang>0){a*=.25;b*=.25}if(p.nga){p.vv+=(p.nga.s*(p.nga.t<.4?5.4:0)-p.vv)*Math.min(1,dt*14);p.vu*=1-Math.min(1,dt*6)}else if(p.xoac<=0){const e=a-p.vu,f=b-p.vv,k=Math.min(1,gt*dt/(hyp(e,f)||1));p.vu+=e*k;p.vv+=f*k}
  p.u=kep(p.u+p.vu*dt,-H-.7,H+.7);p.v=kep(p.v+p.vv*dt,-W-.8,W+.8);const v=hyp(p.vu,p.vv);let hh=v>.7&&!p.gk?Math.atan2(p.vv,p.vu):Math.atan2(B.v-p.v,B.u-p.u);if(p.gk&&c===p)hh=d>0?0:Math.PI;if(p.sut<.45)p.h+=chuan(hh-p.h)*Math.min(1,dt*(laCam?15:9));p.pha+=dt*(3+v*2.05);p.bd+=(Math.min(1.15,v/4.6)-p.bd)*Math.min(1,dt*8)}
 // không chồng người
 for(let i=0;i<14;i++)for(let j=i+1;j<14;j++){const a=P[i],b=P[j],x=b.u-a.u,z=b.v-a.v,l=x*x+z*z;if(l<.5&&l>1e-5){const q=Math.sqrt(l),k=(.707-q)*.5/q;a.u-=x*k;a.v-=z*k;b.u+=x*k;b.v+=z*k}}
 B.moi-=dt
 if(B.chu>=0){const p=P[B.chu],v=hyp(p.vu,p.vv),k=Math.min(1,dt*17),r=p.gk?.34:.52+.07*v+.1*Math.sin(p.pha)*Math.min(1,v*.4),a=B.u,b=B.v;B.u+=(p.u+Math.cos(p.h)*r-B.u)*k;B.v+=(p.v+Math.sin(p.h)*r-B.v)*k;B.y+=((p.gk?1.05:.11)-B.y)*k;if(!p.gk){B.u=kep(B.u,-H+.12,H-.12);B.v=kep(B.v,-W-1,W+1)}B.vu=(B.u-a)/dt;B.vv=(B.v-b)/dt;B.vy=0
  if(!p.gk&&S.pha==='choi')for(const e of P){if(e.t===p.t||e.choang>0||e.nga)continue;const l=hyp(e.u-B.u,e.v-B.v),lc=tay&&e.i===S.cam;if(l<(e.xoac>0?1.35:e.gk?1.25:lc?1.05:.92)&&B.moi<=0){e.ap+=dt*(e.xoac>0?9:e.gk?3:1);if(e.ap>(lc?.2:tay&&p.i===S.cam?.62/S.de:.42)*(.7+.6*rn())){e.ap=0;p.choang=.55;p.cd=.6;B.chu=e.i;B.cuoi=e.i;B.nhan=-1;B.moi=.75;e.th=e.gk?1:.35;su(e.gk?'cuu':'cuop',e);break}}else e.ap=Math.max(0,e.ap-dt*2)}}
 else for(let n=0;n<2&&B.chu<0;n++)bongBay(dt/2)}
const bongBay=dt=>{const u0=B.u;B.u+=B.vu*dt;B.v+=B.vv*dt;B.y+=B.vy*dt;if(B.y>.115||B.vy>0)B.vy-=9.8*dt;if(B.y<.11){B.y=.11;if(B.vy<-1.4){B.vy*=-.52;su('nay')}else B.vy=0}if(B.y<.14){const v=hyp(B.vu,B.vv),k=Math.max(0,1-dt*(.6+.9/(v||1)));B.vu*=k;B.vv*=k}
 const ph=S.pha==='choi'
 // qua vạch khung thành
 for(const g of[-1,1]){const vach=g*H,a=Math.abs(B.v);if((u0-vach)*g<=0&&(B.u-vach)*g>0){if(a<GON-.08&&B.y<CAO-.06){if(!B.trong)B.trong=g;if(ph){S.ghi=g>0?0:1;S.ti[S.ghi]++;S.pha='ban';S.tp=4.2;let r=B.cuoi;if(r<0||P[r].t!==S.ghi||P[r].gk)r=S.ghi*7+6;S.ren=r;su('ban',P[r])}}else if(a<GON+.14&&B.y<CAO+.12){B.u=vach-g*.08;B.vu*=-.55;B.vv*=.8;su('cot')}}
  if(B.trong===g){if((B.u-vach)*g>1.1){B.u=vach+g*1.1;B.vu*=-.12;B.vv*=.3}if(a>GON-.15){B.v=Math.sign(B.v)*(GON-.15);B.vv*=-.2}if(B.y>CAO-.15){B.y=CAO-.15;B.vy=0}if((B.u-vach)*g<.25)B.vu=g*Math.abs(B.vu)}
  else if((B.u-vach)*g>.1&&a<GON&&B.y<CAO){B.u=vach+g*1.2;B.vu=g*Math.abs(B.vu)*.3}}
 if(Math.abs(B.u)>H+LE){B.u=Math.sign(B.u)*(H+LE);B.vu*=-.5;B.vv*=.8;su('luoi')}if(Math.abs(B.v)>W+LE){B.v=Math.sign(B.v)*(W+LE);B.vv*=-.55;B.vu*=.85;su('luoi')}
 if(!ph||S.pha!=='choi')return
 for(const p of P){const l=hyp(p.u-B.u,p.v-B.v),v=hyp(B.vu,B.vv);if(p.gk){const toi=B.vu*-dir(p.t)>4;let r=.75,lx=l;if(toi){lx=Math.abs(B.u-p.u)<.55?Math.abs(B.v-p.v):9;if(p.nga&&(B.v-p.v)*p.nga.s>0)r=.8+Math.min(1,p.nga.t/.3)*1.05}if(lx<r&&B.y<2.35&&p.cd<=0&&p.vot!==B.lan){p.vot=B.lan;const hut=B.sut&&P[B.cuoi].t!==p.t?kep((v-14)/20,0,.36)+(p.nga?.12:0)+(p.t?.05:0):0;if(rn()<hut)continue;if(v<13||rn()<.45){B.chu=p.i;B.cuoi=p.i;B.nhan=-1;B.moi=.9;p.th=1}else{B.vu*=-.32;B.vv=(Math.sign(B.v-p.v)||1)*(3+rn()*4);B.vy=2+rn()*2;B.cuoi=p.i;B.lan++;B.sut=0;p.cd=.5}su('cuu',p);return}continue}
  if(p.cd>0||p.choang>0||l>.82||B.y>1.55)continue;if(v>14.5&&p.i!==B.nhan){if(p.vot===B.lan||l>.55)continue;p.vot=B.lan;if(rn()<.5){B.vu*=-.25+rn()*.3;B.vv=B.vv*.3+(rn()-.5)*6;B.vy=1+rn()*2.4;B.cuoi=p.i;B.sut=0;su('nay')}continue}
  B.chu=p.i;B.cuoi=p.i;B.nhan=-1;B.moi=.45;p.th=.22+rn()*.25;p.ap=0;su('nhan',p);return}}
moi();return Object.assign(S,{buoc,moi,xep,bam,cho,da,bongBay})}
