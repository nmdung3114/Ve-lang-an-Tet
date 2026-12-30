// Hút thuốc và rít điếu cày: rút điếu, đưa lên môi, châm, rít, nhả khói, gảy tàn, dập. Chỉ nhân vật chính (người lớn) dùng.
import * as T from 'three'
import{NV,VONG,MOI_KHUNG}from'./dang_ky.js'
import{dungDo,dungDieuThuoc}from'./do_cam.js'
import{kep,muot}from'./hinh_nguoi.js'
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
// chỗ đặt tay: ba tính từ hông (người thứ ba), mot tính từ mắt (người thứ nhất)
const MOI={ba:V(-.062,.53,.172),mot:V(-.1,-.2,.165),cuc:V(-.6,-.75,.1),moi:true},HA={ba:V(-.2,.02,.2),mot:V(-.17,-.2,.36)},BAO={ba:V(.075,.2,.27),mot:V(.1,-.15,.36)},RUT={ba:V(-.05,.245,.27),mot:V(-.03,-.075,.36)},LUA={ba:V(.075,.5,.245),mot:V(.075,-.15,.24)},GAY={ba:V(-.26,.08,.27),mot:V(-.23,-.17,.4)},DAP={ba:V(-.2,-.1,.24),mot:V(-.2,-.34,.36)}
const DIEU={ba:V(.06,.335,.325),mot:V(.05,-.215,.4)},DIEU_HA={ba:V(.07,.17,.31),mot:V(.1,-.215,.43)}
let st=null,k=null,hop=null,giu=false,choThoi=0
const tay=(i,c,x={})=>NV.v.tayToi(i,{ba:c.ba,mot:c.mot,cuc:c.cuc,moi:c.moi,...x})

// ----- tiếng nhỏ tự tổng hợp: bật lửa, rít, thở ra, điếu kêu
const tieng=(kieu,dai=.3,to=.1)=>{const L=k&&k.loa&&k.loa();if(!L)return;const{ac,ra}=L,t=ac.currentTime,n=ac.sampleRate*dai|0,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(kieu==='bat'?Math.exp(-i/n*14):1)
  const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=b;f.type='bandpass';f.Q.value=kieu==='sung'?5:.8;f.frequency.value={bat:3800,rit:2600,tho:900,sung:210}[kieu]||1500;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(to,t+Math.min(.12,dai*.3));g.gain.linearRampToValueAtTime(.0001,t+dai)
  // nước sôi trong điếu: âm lượng rung nhanh
  if(kieu==='sung'){const o=ac.createOscillator(),q=ac.createGain();o.type='sawtooth';o.frequency.value=23;q.gain.value=to*.8;o.connect(q).connect(g.gain);o.start(t);o.stop(t+dai)}
  s.connect(f).connect(g).connect(ra);s.start(t);s.stop(t+dai)}

// ----- khói
const mauKhoi=()=>NV.v.env.mauKhoi
const khoiDau=(p,dt,luc)=>{st.le=(st.le||0)+dt*(5+18*luc);while(st.le>1){st.le--;NV.v.khoi.them({p,v:V((Math.random()-.5)*.015,.13+Math.random()*.05,(Math.random()-.5)*.015),r0:.006,r1:.1+.06*Math.random(),doi:1.7+Math.random()*.7,mau:mauKhoi(),a:.15,can:.7,noi:.05,gio:.55,lan:1.6})}}
// phả khói: một luồng từ miệng, chậm dần rồi loang ra
const phaKhoi=(dt,luc)=>{const n=NV.v,m=n.mieng(),h=n.huongMat(V());h.y-=.12;st.le2=(st.le2||0)+dt*(26+22*luc);while(st.le2>1){st.le2--;const v=h.clone().multiplyScalar(.75+Math.random()*.65);v.x+=(Math.random()-.5)*.16;v.y+=(Math.random()-.5)*.13;v.z+=(Math.random()-.5)*.16;n.khoi.them({p:m,v,r0:.022,r1:.3+Math.random()*.24*luc,doi:1.9+Math.random()*1.3,mau:mauKhoi(),a:.075+.055*luc,can:1.9,noi:.055,gio:.8,lan:1})}}

// ----- nút bấm trên màn hình
const CSS='.hutt{position:fixed;right:calc(var(--p) + 6px);bottom:calc(var(--d) + 78px);z-index:3;display:none;grid-template-columns:auto 76px;gap:8px;align-items:center;justify-items:end;pointer-events:none}.hutt.co{display:grid}.hutt .rit{grid-column:2;grid-row:1/3}.hutt button{pointer-events:auto;min-height:46px;border-radius:24px;padding:0 15px;font:600 15px "Noto Sans",system-ui,sans-serif;color:#fff4dc;background:var(--then);border:1.5px solid #e0b26499;box-shadow:0 2px 8px #0007;touch-action:none}.hutt .rit{width:76px;height:76px;padding:0;border-radius:50%;font-size:16px;position:relative;overflow:hidden}.hutt .rit i{position:absolute;left:0;right:0;bottom:0;height:0;background:#e2632a99}.hutt .rit span{position:relative}.dt .hutt{bottom:calc(var(--d) + 74px + var(--nb,0px))}'
const dungNut=()=>{if(hop)return;const s=document.createElement('style');s.textContent=CSS;document.head.append(s);hop=document.createElement('div');hop.className='hutt';hop.innerHTML='<button class=dap>Dập thuốc</button><button class=gay>Gảy tàn</button><button class=rit><i></i><span>Rít</span></button>';(document.getElementById('viec')?.parentElement||document.body).append(hop)
  const r=hop.querySelector('.rit'),xuong=e=>{e.preventDefault();e.stopPropagation();giu=true;choThoi=.45},len=()=>{giu=false};r.addEventListener('pointerdown',xuong);for(const t of['pointerup','pointercancel','pointerleave'])r.addEventListener(t,len)
  hop.querySelector('.gay').onclick=e=>{e.stopPropagation();gay()};hop.querySelector('.dap').onclick=e=>{e.stopPropagation();dap()};for(const b of hop.children)b.addEventListener('pointerdown',e=>e.stopPropagation())}
// đứng bên trái mọi nút đang hiện ở góc phải (gọi xe, nút tròn, nút việc vàng), không đè nút nào
let lanXep=0
const xepNut=()=>{const c=hop.getBoundingClientRect(),W=innerWidth;let x=W;for(const b of document.querySelectorAll('button')){if(hop.contains(b))continue;const r=b.getBoundingClientRect();if(!r.width||r.left<W*.45||r.bottom<c.top-6||r.top>c.bottom+6)continue;if(getComputedStyle(b).visibility!=='hidden')x=Math.min(x,r.left)}hop.style.right=x<W?W-x+12+'px':''}
const hienNut=()=>{if(!hop)return;const co=st&&(st.pha==='cho'||st.pha==='rit'||st.pha==='nha')&&!(k&&k.khoa);hop.classList.toggle('co',!!co);if(co){if(lanXep++%12===0)xepNut();hop.querySelector('.gay').style.display=hop.querySelector('.dap').style.display=st.kieu==='dieu'?'none':'';hop.querySelector('.rit i').style.height=100*kep(st.hoi)+'%'}}

// ----- bắt đầu, dừng
export const hutThuoc=(kieu='thuoc')=>{if(!NV.v)return;if(st){dap();return}dungNut();const n=NV.v;st={kieu,pha:kieu==='dieu'?'dua':'rut',t:0,hoi:0,con:1,tan:0,do_:0,cu:n.dangCam()}
  if(kieu==='dieu'){st.dieu=n.dangCam()==='dieu_cay'?null:dungDo('dieu_cay');if(!st.dieu)n.cam(null),st.dieu=dungDo('dieu_cay')}else{if(['dieu_cay','bat_lua','thuoc'].includes(st.cu)||st.cu)n.cam(null);st.bao=dungDo('thuoc');st.dieuT=dungDieuThuoc()}st.lua=dungDo('bat_lua')}
const boDo=x=>{if(x){x.parent&&x.parent.remove(x);x.traverse(m=>m.geometry&&m.geometry.dispose())}}
export const thoiHut=()=>{if(!st)return;const n=NV.v,c=st.cu;n.tayToi(0,null);n.tayToi(1,null);n.haMieng(0);n.cuiDau(0);for(const x of[st.bao,st.dieuT,st.lua,st.dieu])boDo(x);st=null;giu=false;hienNut();if(c)n.cam(c)}
const chuyen=p=>{st.pha=p;st.t=0}
const gay=()=>{if(st&&st.pha==='cho'){chuyen('gay')}}
const dap=()=>{if(!st)return;if(st.kieu==='dieu'||st.pha==='rut'){thoiHut();return}if(st.pha!=='dap')chuyen('dap')}
export const dangHut=()=>!!st

// tàn rơi thành bụi xám
const roiTan=p=>{for(let i=0;i<9;i++)NV.v.khoi.them({p,v:V((Math.random()-.5)*.14,-.05-Math.random()*.12,(Math.random()-.5)*.14),r0:.006,r1:.013,doi:1.1,mau:'#8f8b86',a:.8,can:.5,noi:-1.6,gio:.4});NV.v.tia.them({p,v:V(.02,-.1,0),r0:.008,r1:.002,doi:.5,mau:new T.Color(2.4,.7,.15),a:.9,noi:-1.5})}
const _p=V()
const dauThuoc=()=>st.dieuT.localToWorld(_p.copy(st.dieuT.dau))
// hướng điếu: ở môi thì chìa ra trước, buông tay thì chếch xuống
const X_MOI=[.14,-.12,0],X_HA=[.35,-.75,0]

const buoc=(dt,ctx)=>{
  if(ctx&&ctx.k)k=ctx.k;if(!st){return}const n=NV.v;if(!n){st=null;return}
  // cất nhân vật (vào cảnh phim) thì thôi hút
  if(!n.nhom.visible&&n.gocNhin()===3){thoiHut();return}
  st.t+=dt;const t=st.t,D=st.dieuT,cam3=(c,xoay,x={})=>tay(0,c,{nam:'kep',vat:D,xoay,xoay1:xoay,lech:LECH,doc:.122,...x})
  if(st.kieu==='dieu')return buocDieu(dt,n)
  if(D)D.chinh(st.con,st.do_,st.tan,st.chay);st.do_*=Math.exp(-2.2*dt)
  if(st.pha==='rut'){// bao ở tay trái, tay phải rút một điếu
    tay(1,BAO,{nam:'cam',vat:st.bao,xoay:[-.35,-.2,-.12],xoay1:[-.35,-.2,-.12]});st.bao.mo(muot(.35,.8,t));n.cuiDau(.24)
    if(t<1.0)tay(0,RUT,{nam:'kep'});else if(t<1.7)cam3({ba:RUT.ba.clone().add(V(-.01,.075,0)),mot:RUT.mot.clone().add(V(-.01,.05,0))},[-.9,0,0]);else{chuyen('dua')}
  }else if(st.pha==='dua'){cam3(MOI,X_MOI);n.cuiDau(.05);if(t<.5)tay(1,{ba:V(.24,-.02,.1),mot:V(.3,-.5,.2)},{nam:'cam',vat:st.bao});else tay(1,LUA,{nam:'cam',vat:st.lua,xoay:[0,.5,.0],xoay1:[0,.5,0]});if(t>1.15)chuyen('cham')
  }else if(st.pha==='cham'){// ba nhịp quẹt: hai lần toé tia, lần ba bén lửa
    cam3(MOI,X_MOI);tay(1,LUA,{nam:'cam',vat:st.lua,xoay:[0,.5,0],xoay1:[0,.5,0]});n.cuiDau(.1);const l=st.lua;for(const[i,x]of[[0,.12],[1,.42],[2,.72]])if(t>x&&(st.quet||0)<=i){st.quet=i+1;tieng('bat',.09,.16);l.localToWorld(_p.copy(l.mieng));for(let j=0;j<14;j++)n.tia.them({p:_p,v:V((Math.random()-.5)*.5,.15+Math.random()*.5,(Math.random()-.5)*.5),r0:.006,r1:.002,doi:.12+Math.random()*.16,mau:new T.Color(2.6,1.8,.8),a:1,can:3,noi:-1});l.banh.rotation.x+=1.7}
    const sang=t>.74&&t<1.9;l.lua.visible=sang;if(sang){l.localToWorld(_p.copy(l.mieng));if(Math.random()<dt*22)n.tia.them({p:_p,r0:.1,r1:.12,doi:.09,mau:new T.Color(1.2,.62,.2),a:.42,noi:0})}
    if(t>1.05){if(!st.chay){st.chay=true;tieng('rit',.8,.05)}st.do_=Math.max(st.do_,.55+.45*Math.sin(t*9));khoiDau(dauThuoc(),dt,.8)}if(t>2.05){l.lua.visible=false;st.hoi=.55;chuyen('nha')}
  }else if(st.pha==='cho'){cam3(HA,X_HA,{xoay1:[.05,1.15,0]});n.tayToi(1,null);n.cuiDau(0);n.haMieng(0);khoiDau(dauThuoc(),dt,.15);st.con-=dt*.0016;st.tan=Math.min(1.2,st.tan+dt*.012);choThoi-=dt;if(giu)chuyen('rit')
  }else if(st.pha==='rit'){cam3(MOI,X_MOI);n.tayToi(1,null);n.cuiDau(.03);choThoi-=dt;if(t>.42){if(!st.rit_){st.rit_=1;tieng('rit',1.1,.07)}st.hoi=Math.min(1,st.hoi+dt*.75);st.do_=Math.min(1,st.do_+dt*5);st.con-=dt*.05;st.tan=Math.min(1.8,st.tan+dt*.35);khoiDau(dauThuoc(),dt,.5)}else khoiDau(dauThuoc(),dt,.15)
    if(t>.95&&!giu&&choThoi<=0||st.hoi>=1){st.rit_=0;giu=false;chuyen('nha')}
  }else if(st.pha==='nha'){// nín một nhịp rồi phả khói, tay hạ xuống
    cam3(HA,X_HA,{xoay1:[.05,1.15,0]});if(t>.3)n.tayToi(1,null);khoiDau(dauThuoc(),dt,.15);const u=.55+1.15*st.hoi;if(t>.42&&t<.42+u){if(!st.tho){st.tho=1;tieng('tho',u,.05)}n.haMieng(.22);n.cuiDau(-.12);phaKhoi(dt,st.hoi*(1-(t-.42)/u*.6))}else n.haMieng(0);if(t>.6+u){st.tho=0;st.hoi=0;chuyen(st.con<.24?'dap':'cho')}
  }else if(st.pha==='gay'){const r=t>.4&&t<.85?.02*Math.sin((t-.4)*28):0;cam3({ba:GAY.ba.clone().add(V(0,r,0)),mot:GAY.mot.clone().add(V(0,r,0))},[.7,-.5,0]);if(t>.5&&st.tan>.05){roiTan(dauThuoc());st.tan=0}if(t>1.05)chuyen('cho')
  }else if(st.pha==='dap'){// cúi xuống dụi tắt
    cam3(DAP,[1.35,-.2,.2*Math.sin(t*16)]);n.tayToi(1,null);n.cuiDau(.4);n.haMieng(0);if(t<.75)khoiDau(dauThuoc(),dt,.3);else if(st.chay){st.chay=false;roiTan(dauThuoc());for(let i=0;i<8;i++)khoiDau(dauThuoc(),.06,1)}if(t>1.35){n.cuiDau(0);thoiHut();return}}
  hienNut()
}
const LECH=[-.004,0,.004]
// điếu cày: tay trái giữ điếu, tay phải châm lửa vào nõ, rít kêu sòng sọc rồi phả
const buocDieu=(dt,n)=>{
  const t=st.t,d=st.dieu,ha=st.pha==='cho'||st.pha==='nha'&&t>.25
  tay(1,ha?DIEU_HA:DIEU,{nam:'cam',vat:d,xoay:ha?[-.35,.1,0]:[-.62,0,0],xoay1:ha?[-.75,.1,0]:[-1,0,0]});if(st.pha==='dua'){n.cuiDau(.3);tay(0,{ba:V(-.12,.12,.38),mot:V(-.14,-.2,.42)},{nam:'cam',vat:st.lua,xoay:[0,0,0]});if(t>.9)chuyen('cho')}
  else if(st.pha==='cho'){n.cuiDau(.08);d.do_(st.do_);st.do_*=Math.exp(-1.4*dt);st.lua.lua.visible=false;tay(0,{ba:V(-.13,.1,.38),mot:V(-.15,-.21,.42)},{nam:'cam',vat:st.lua,xoay:[0,0,0]});if(giu)chuyen('rit')}
  else if(st.pha==='rit'){n.cuiDau(.5);const p=d.no;tay(0,{ba:V(-.075,.27,.4),mot:V(-.05,-.215,.5)},{nam:'cam',vat:st.lua,xoay:[-.5,0,.5],xoay1:[-.4,0,.5]});const l=st.lua;if(t>.3){if(!st.quet){st.quet=1;tieng('bat',.09,.16)}l.lua.visible=true}
    if(t>.55){if(!st.rit_){st.rit_=1;tieng('sung',1.3,.16)}st.hoi=Math.min(1,st.hoi+dt*.8);st.do_=Math.min(1,st.do_+dt*3);d.do_(st.do_);if(Math.random()<dt*20)n.khoi.them({p:d.localToWorld(_p.copy(p)),v:V(0,.18,0),r0:.01,r1:.12,doi:1.2,mau:mauKhoi(),a:.2,noi:.08})}
    if(t>1.1&&!giu||st.hoi>=1){l.lua.visible=false;st.quet=st.rit_=0;giu=false;chuyen('nha')}}
  else if(st.pha==='nha'){d.do_(st.do_);st.do_*=Math.exp(-1.6*dt);tay(0,{ba:V(-.2,.05,.25),mot:V(-.2,-.3,.4)},{nam:'cam',vat:st.lua});const u=.8+1.7*st.hoi;if(t>.45&&t<.45+u){if(!st.tho){st.tho=1;tieng('tho',u,.06)}n.haMieng(.3);n.cuiDau(-.2);phaKhoi(dt,1.35*st.hoi*(1-(t-.45)/u*.5))}else n.haMieng(0);if(t>.7+u){st.tho=0;st.hoi=0;chuyen('cho')}}
  hienNut()
}

// ----- hình trong vòng tùy chọn
const veThuoc=(c,w)=>{c.save();c.translate(w/2,w/2);c.scale(w/64,w/64);c.rotate(-.5);c.fillStyle='#fff4dc';c.fillRect(-20,-3.5,28,7);c.fillStyle='#d9964a';c.fillRect(8,-3.5,12,7);c.fillStyle='#ff6a2a';c.beginPath();c.arc(-21,0,4,0,7);c.fill();c.restore();c.strokeStyle='#ffffffaa';c.lineWidth=w*.03;c.lineCap='round';c.beginPath();c.moveTo(w*.22,w*.5);c.bezierCurveTo(w*.08,w*.36,w*.36,w*.28,w*.22,w*.12);c.stroke()}
const veDieu=(c,w)=>{c.save();c.translate(w/2,w/2);c.scale(w/64,w/64);c.rotate(.45);c.fillStyle='#c79a5a';c.fillRect(-5,-26,10,52);c.fillStyle='#8f6a34';for(const y of[-12,4,18])c.fillRect(-6,y,12,2.5);c.fillStyle='#7d4c26';c.beginPath();c.moveTo(-5,14);c.lineTo(-15,4);c.lineTo(-11,1);c.lineTo(-5,8);c.fill();c.restore()}
export const noiThuocLa=k_=>{k=k_;if(VONG.some(v=>v.ma==='hut'))return
  VONG.push({ma:'hut',ten:'Hút thuốc',nhom:'lam',hinh:veThuoc,co:()=>!!NV.v,lam:()=>hutThuoc('thuoc')},{ma:'rit_dieu',ten:'Rít điếu cày',nhom:'lam',hinh:veDieu,co:()=>!!NV.v,lam:()=>hutThuoc('dieu')});MOI_KHUNG.push(buoc);if(NV.v)NV.v.hut=()=>hutThuoc('thuoc')
  // điều khiển để thử: giữ hoặc nhả nút rít
  return{rit:x=>{giu=x;if(x)choThoi=.45},gay,dap,st:()=>st}}
