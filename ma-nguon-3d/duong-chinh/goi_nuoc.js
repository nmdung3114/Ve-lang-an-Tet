// Ghé quán Phố Mới lúc đi dạo: ngồi vào bàn trên sân, gọi món, Chị Hoa bưng ra, uống dần, đứng dậy đi tiếp.
// Tối thì Thủy, Vân, Ninh, Hoàng ngồi sẵn ở bàn; ban ngày rủ thì các bạn mới ra. Cũng là chỗ mở sâm lốc khi không vào chương.
// Khung gọi hàm trong MOI_KHUNG mỗi khung hình; tệp này tự giữ máy quay trong lúc ngồi.
import*as D from'./main.js'
import{VIEC,MOI_KHUNG,NV}from'./dang_ky.js'
import{THUY,VAN,NINH,HOANG,BAN,doCua}from'./ban_be.js'
import{Khoi,mMin,Nguoi,tayMinh,taoKich,taoTieng,kep,em,tron,goc}from'./c3_chung.js'
import{SQ,DQ,YT,nenCao}from'./canh3.js'
import*as QU from'./canh3_quan.js'
import*as DO from'./c10_do.js'
import{moThucDon,dongThucDon}from'./thuc_don.js'
import{laySamLoc}from'./sam_loc.js'
import{taoNhac}from'./c10_tieng.js'
import{DE,UONG,HAT}from'./c10_loi.js'
const{T,PI,V,sc}=D,{MON}=DO,HOA='Chị Hoa'
const[BX,BZ]=QU.BAN_MINH,YB=YT+.637,MAT=[BX-1.42,YT+1.34,BZ],NHIN=[BX+.35,YT+.72,BZ+.02]
// ghế của từng bạn quanh bàn, so với giữa bàn
const GHE={[THUY]:[.3,.92],[NINH]:[1.18,0],[VAN]:[-.16,-.92],[HOANG]:[.52,-.92]},HOI=[THUY,NINH,VAN,HOANG]
// đường Chị Hoa bưng nước: đầu cầu thang, lối giữa hai dãy bàn, tới cạnh bàn mình
const LOI_BUNG=[[-9.8,-4.7],[-10.35,-4.3],[-10.35,-1.2],[-9.5,.05],[-6.9,.25],[-5.95,.85]]
const CSS=`#gnb{position:fixed;left:var(--t);right:var(--p);bottom:calc(var(--d) + 6px);display:none;gap:6px;justify-content:center;flex-wrap:wrap;z-index:2;pointer-events:none}#gnb.co{display:flex}
#gnb button{pointer-events:auto;font:700 15px "Noto Sans",system-ui,sans-serif;color:#fff4dc;background:var(--then);border:1.5px solid #e0b264bb;border-radius:22px;min-height:48px;padding:0 15px;cursor:pointer;touch-action:manipulation;box-shadow:0 2px 8px #0007;white-space:nowrap}
#gnb button.ch{color:#3a1604;background:var(--quy);border-color:#fff0c4}
body.gn #viec,body.gn #bdn,body.gn #goi,body.gn #can,body.gn #phao,body.gn #tu{display:none!important}
body.gn #loi{bottom:calc(var(--d) + 68px);max-width:min(66vw,700px);background:#1a0e08b8;border-radius:14px;padding:6px 16px}
body.gn #chon p{background:#1a0e08b8;display:inline-block;border-radius:14px;padding:6px 16px;margin-bottom:8px}
body.gn:has(#chon.co) #gnb{display:none}`
// câu của mình khi ngồi một mình, theo lượng nước còn lại
const MOT_MINH=['Mát lạnh từ ngụm đầu.','Ngồi trên này gió thổi thích thật.','Nhìn xuống đường thấy người đi chơi Tết.','Còn đúng một ngụm cuối.','Hết cốc rồi, gọi cốc nữa hay đi tiếp nhỉ?']
const CHAO_HOA=['Của em đây, uống ngon nhé!','Đây em ơi, có gì cứ gọi chị.','Nước của em, năm mới vui nhé!']
const GOI_LEN=[[HOANG,'Lên đây, vẫn còn một ghế này!'],[THUY,'Kìa, lên sân ngồi với cả hội đi!']]
const RU_TOI=[[THUY,'Đang rảnh đây, tớ kéo cả hội ra rồi này!',1],[HOANG,'Nghe thấy đi quán là tớ chạy ngay.',2],[NINH,'May quá, vừa ăn cơm xong.',1]]

let k=null,K,kt,nh,N=null,tay,ng={},o={},S=null,dang=false,sap=false,rut=false,bar=null,barX=-1
let dao=false,demCu=null,daGoi=false,noiCon=0,hang='',hangU=0,nhacTo=0,gioT=0,dungO=null
const MNn=QU.MQn,yG=new T.Euler().setFromRotationMatrix(QU.MQ,'YXZ').y,qN=new T.Quaternion().setFromRotationMatrix(MNn)
const W=p=>p.clone().applyMatrix4(QU.MQ),VN=p=>p.clone().applyMatrix4(MNn)
const $=i=>document.getElementById(i)

// ===== máy quay lúc ngồi =====
let mA=null,mB=null,mT=1,mG=1,yaw0=0,lechX=0,lechY=0,pit=0,pit0=0
const mP=V(0,0,0),mQ=new T.Quaternion()
// điểm đứng và điểm nhìn hiện tại
const mayNay=()=>{const e=em(mT);return{p:mA.p.clone().lerp(mB.p,e),t:mA.t.clone().lerp(mB.t,e)}}
// đưa máy tới chỗ mới trong g giây; góc người chơi đang vuốt được trả dần về giữa
const cam=(p,t,g=1)=>{
  const c=mB?mayNay():null
  if(c){lechX=kep(goc(k.vt().yaw-yaw0),-1.75,1.75);lechY=kep(pit-pit0,-.7,.7)}else lechX=lechY=0
  mA=c||{p:V(...p),t:V(...t)};mB={p:V(...p),t:V(...t)};mT=g?0:1;mG=g||1;yaw0=k.vt().yaw;pit0=pit
}
// tính vị trí máy cho khung này; góc cúi ngẩng đọc từ máy quay mà khung vừa đặt
const chayMay=dt=>{
  if(Math.abs(k.cam.quaternion.dot(mQ))<.9999999)pit=k.cam.rotation.x
  mT=Math.min(1,mT+dt/mG)
  const c=mayNay(),e=em(mT),d=c.t.clone().sub(c.p),t=gioT
  const y=Math.atan2(-d.x,-d.z)+yG+kep(goc(k.vt().yaw-yaw0),-1.75,1.75)+lechX*(1-e)
  const x=Math.atan2(d.y,Math.hypot(d.x,d.z))+kep(pit-pit0,-.75,.75)+lechY*(1-e)
  mP.copy(W(V(c.p.x+Math.sin(t*.6)*.004,c.p.y+Math.sin(t*.9)*.005,c.p.z)))
  mQ.setFromEuler(new T.Euler(kep(x,-1.3,1.25),y,0,'YXZ'));giuMay()
}
const giuMay=()=>{k.cam.position.copy(mP);k.cam.quaternion.copy(mQ);k.cam.updateMatrixWorld()}
// khung đặt lại máy quay sau lượt gọi của mình thì vẫn vẽ đúng góc ngồi
const veCu=sc.onBeforeRender
sc.onBeforeRender=function(r,s,c,...a){
  veCu&&veCu.call(this,r,s,c,...a)
  if(dang&&k&&c===k.cam){giuMay();if(NV.v&&NV.v.nhom)NV.v.nhom.visible=false}
}
// điểm trước mắt và hướng theo mắt, đổi về toạ độ quán
const TC=(x,y,z)=>VN(V(x,y,z).applyQuaternion(mQ).add(mP)),HC=(x,y,z)=>V(x,y,z).applyQuaternion(mQ).applyQuaternion(qN)

// ===== dựng người và đồ, mỗi khung một ít cho khỏi khựng =====
const viecDung=[
  ()=>{N=new T.Group();N.matrixAutoUpdate=false;N.matrix.copy(QU.MQ);N.visible=false;sc.add(N)
    const st=document.createElement('style');st.textContent=CSS;document.head.append(st);bar=document.createElement('div');bar.id='gnb';document.body.append(bar)},
  ...BAN.map(b=>()=>themNguoi(b.ten,doCua(b.ten))),
  ()=>{const p=themNguoi(HOA,{da:'#e2b08a',ao:'#e8e2d4',quan:'#2b2d38',kieu:'bui',k:.93,tapde:'#8a4a2c'});p.chan=chanDi('#2b2d38',p)},
  ()=>{const them=(t,m)=>{o[t]=m;m.visible=false;N.add(m)};them('khay',DO.khay());them('hat',DO.diaHat());them('mia',DO.diaMia());them('coc',DO.cocLon())
    o.cb=HOI.map((t,i)=>{const c=DO.cocLon();c.mon([7,3,2,0][i]);c.muc(.75-.12*i);c.visible=false;N.add(c);return c})},
  ()=>{N.visible=true;datQuay()}]
// một người trong nhóm toạ độ quán
const themNguoi=(ten,mac)=>{const p=new Nguoi(mac);p.ten=ten;p.lam='';p.vui=0;p.g.visible=false;ng[ten]=p;N.add(p.g);return p}
// đôi chân bước được cho Chị Hoa (dáng đứng có sẵn thì chân cứng)
const chanDi=(mau,p)=>[-1,1].map(s=>{const q=new Khoi();q.ong([0,0,0],[0,-.42,.02],.09,.066,mau,10);q.ong([0,-.42,.02],[0,-.85,0],.065,.05,mau,10);q.o(0,-.87,.05,.055,'#8a3a2a',[.9,.75,1.9],10)
  const m=new T.Mesh(q.gop(),mMin);m.castShadow=true;m.position.set(s*.09,.94,0);m.visible=false;p.g.add(m);return m})
// Chị Hoa về đứng ở quầy tầng một
const datQuay=()=>{const p=ng[HOA];p.tuThe('dung');p.chan.forEach(c=>c.visible=false);p.dat(-6.85,.08,2.98,Math.PI);p.g.visible=true;p.cui=0;p.nhinDi=null;p.nghi();p.lam='quay'}
// cốc của bạn thứ i lúc để trên bàn
const choCoc=i=>{const[a,b]=GHE[HOI[i]];return laySamLoc().dang?V(BX+.66,YB,BZ-.27+i*.17):V(BX+a*(i===1?.52:.9),YB,BZ+b*(i===1?1:.27)+(i===1?.12:0))}
// cho cả hội ngồi vào bàn hoặc cho về
const banNgoi=co=>{
  HOI.forEach((t,i)=>{const p=ng[t],[a,b]=GHE[t];p.g.visible=o.cb[i].visible=co;if(!co||p.tu==='ghe'&&p.daNgoi)return;p.daNgoi=1;p.tuThe('ghe');p.dat(BX+a,YT-.02,BZ+b,Math.atan2(-(t===NINH?a:a*.6),-b));p.nghi();o.cb[i].position.copy(choCoc(i));o.cb[i].rotation.y=i*1.7})
}
const coBan=()=>ng[THUY]&&ng[THUY].g.visible

// ===== lời nói =====
const noi=(chu,g)=>{k.noi(chu,g);noiCon=g}
const keu=(ten,chu,cuoi=0)=>{
  const g=1.5+chu.length*.052,p=ng[ten];noi(ten+': '+chu,g+.4);if(!p||!p.g.visible)return g
  p.noi(Math.min(g-.4,.6+chu.length*.05));p.nhinDi=dang?mP:null;const w=p.cong(V(0,0,0))
  for(const t of HOI)if(t!==ten&&ng[t].g.visible){ng[t].nhinDi=w;if(cuoi)ng[t].vui=.6+cuoi*.7}
  if(cuoi)kt.cuoi(cuoi);return g
}
let cham=0
// nói một câu rồi chờ; chạm màn hình thì sang câu sau
const nois=function*(ten,chu,cuoi){const g=keu(ten,chu,cuoi);let q=0;cham=0;yield dt=>(q+=dt)>g||q>.5&&cham;yield .12}
const thoai=function*(ds){
  for(const c of ds){
    if(Array.isArray(c)){yield*nois(...c);continue}
    const i=yield*K.hoi(c.hoi,c.ds.map(d=>({nhan:d[0]})));for(const d of c.ds[i][1])yield*nois(...d)
  }
  thoiNhin()
}
const thoiNhin=()=>{for(const t in ng)ng[t].nhinDi=null}

// ===== thanh nút ở bàn =====
const nut=ds=>{bar.textContent='';bar.classList.toggle('co',!!ds);if(ds)ds.forEach(([chu,ma,noiBat])=>{const b=document.createElement('button');b.textContent=chu;if(noiBat)b.className='ch';b.onclick=()=>{barX=ma};bar.append(b)})}
// các việc có thể làm lúc này
const dsNut=()=>{
  const con=S.mon>=0&&S.muc>.02,ds=[]
  if(con)ds.push(['Uống nước','uong',1]);ds.push([S.mon<0?'Gọi nước':con?'Gọi thêm':'Gọi cốc nữa','goi',!con])
  if(S.hat)ds.push(['Cắn hướng dương','hat']);if(S.mia>0)ds.push(['Ăn mía nướng','mia'])
  if(coBan())ds.push(['Trò chuyện','chuyen'],['Sâm lốc','sam']);else ds.push(['Rủ bạn ra chơi','ru'])
  ds.push(['Đứng dậy','di']);return ds
}
// diễn biến từ lúc ngồi xuống tới lúc đứng dậy
function*kich(vaoSam){
  yield .5
  if(vaoSam){if(!coBan())yield*ruBan();yield*danhBai()}
  else if(coBan())yield*nois(...[[THUY,'Đây rồi, ngồi đi! Gọi gì uống đã.',1],[NINH,'Ghế này để phần cậu đấy.',0]][Math.random()*2|0])
  for(;;){
    thoiNhin();barX=-1;nut(dsNut());yield()=>barX!==-1;const x=barX;nut(null);noi('',0)
    if(x==='di')return roi()
    yield*({uong,goi:goiMon,hat:canHat,mia:anMia,chuyen,sam:danhBai,ru:ruBan})[x]()
  }
}
// mở thực đơn rồi chờ Chị Hoa bưng ra
const goiMon=function*(){
  let q;moThucDon({kt,them:S.mon>=0&&S.muc>.02,moi:coBan()?THUY+' mời':'chị Hoa mời',thoi:true,xong:x=>{q=x}})
  yield()=>q!==undefined;if(!q)return
  if(q.moi)yield*(coBan()?nois(THUY,'Cất ví đi, chầu này tớ mời.',1):nois(HOA,'Tết nhất mà, cốc này chị mời!',0))
  yield*bungRa(q)
}
// Chị Hoa đi từ cầu thang ra, đặt từng món xuống bàn
const bungRa=function*(q){
  const p=ng[HOA],mon=[];if(q.mon>=0)mon.push('coc');if(q.hat)mon.push('hat');if(q.mia)mon.push('mia')
  noi(HOA+': Có ngay đây em!',2);kt.xi(700,1,1.2,.03);kt.keng(1500,.02,.2,.3);yield 1.5
  S.khay=mon;S.xuong=0
  if(q.mon>=0){S.mon=q.mon;S.muc=1;o.coc.mon(q.mon)}if(q.hat){S.hat=1;S.vo=0;o.hat.vo(0)}if(q.mia){S.mia=6;o.mia.con(6)}
  p.lam='bung';p.chan.forEach(c=>c.visible=true);p.ch.dung.visible=false;o.khay.visible=true
  yield*diTheo(p,LOI_BUNG,1.75,u=>{if(u>.72&&!S.quay){S.quay=1;cam(MAT,[BX-.95,YT+1.12,BZ-1.1],1.1)}})
  p.xoay=Math.atan2(BX-.6-p.g.position.x,BZ+.1-p.g.position.z);p.lam='dat';yield .35
  keu(HOA,CHAO_HOA[Math.random()*3|0],0);cam(MAT,[BX-.35,YT+.66,BZ-.12],1.5)
  for(const m of mon){S.dat=m;yield*K.di(.75,u=>{S.datU=em(u)});S.dat=null;S.khay=S.khay.filter(x=>x!==m);kt.keng(520,.05,.13)}
  p.lam='ve';yield .25;cam(MAT,NHIN,1.2);S.quay=0
  K2.bat(function*(){yield*diTheo(p,[...LOI_BUNG].reverse(),1.9);datQuay();o.khay.visible=false})
}
let K2=null
// cho người đi dọc các điểm với vận tốc v
const diTheo=function*(p,P,v,moi){
  const d=[0];for(let i=1;i<P.length;i++)d.push(d[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]))
  const L=d[d.length-1];let q=0,buoc=0;p.di=1
  yield dt=>{
    q=Math.min(L,q+v*dt);let i=0;while(i<P.length-2&&d[i+1]<q)i++;const u=(q-d[i])/Math.max(.01,d[i+1]-d[i]),x=tron(P[i][0],P[i+1][0],u),z=tron(P[i][1],P[i+1][1],u)
    p.g.position.set(x,YT-.0,z);p.xoay=Math.atan2(P[i+1][0]-P[i][0],P[i+1][1]-P[i][1])
    const b=Math.floor(q/.55);if(b!==buoc){buoc=b;kt.xi(420,1.2,.05,.03)}moi&&moi(q/L);return q>=L
  };p.di=0
}
// nâng cốc uống một ngụm
const uong=function*(){
  hang='coc';yield*K.di(.7,u=>{hangU=em(u)});nh.hut();const a=S.muc,b=a-.21<.05?0:a-.21
  yield*K.di(1.3,u=>{o.coc.muc(tron(a,b,u))});S.muc=b;yield*K.di(.6,u=>{hangU=1-em(u)});hang='';kt.keng(420,.03,.1)
  const i=b<=.02?4:kep(Math.round((1-b)/.21)-1,0,3);if(coBan())yield*nois(...UONG[i]);else{noi(MOT_MINH[i],2.6);yield .8}
}
// cắn hạt hướng dương, vỏ nhiều dần
const canHat=function*(){hang='hat';yield*K.di(.45,u=>{hangU=em(u)});nh.tach();yield .4;S.vo=Math.min(14,S.vo+1);o.hat.vo(S.vo);hang='';if(coBan()&&S.vo%3===1)yield*nois(...HAT[(S.vo/3|0)%4]);else yield .15}
// ăn một khẩu mía nướng
const anMia=function*(){hang='mia';yield*K.di(.45,u=>{hangU=em(u)});S.mia--;o.mia.con(S.mia);nh.tach();kt.xi(1900,1.4,.12,.08,.12);yield .7;hang='';if(coBan()&&S.mia%2)yield*nois(...[[HOANG,'Mía nướng phải ăn lúc còn bỏng tay mới đúng.',1],[THUY,'Ngọt lịm! Để phần tớ một khẩu.',1]][S.mia>2?0:1]);else yield .15}
// chọn chuyện để nói với cả hội
const chuyen=function*(){const c=yield*K.hoi('Nói chuyện gì nhỉ?',[...DE.map((d,i)=>({nhan:d.ten,phu:S.de[i]?'đã kể':''})),{nhan:'Thôi, ngồi nghe'}]);if(c<DE.length){S.de[c]=1;yield*thoai(DE[c].cau)}}
// ban ngày: nhắn một câu, cả hội kéo ra
const ruBan=function*(){noi('Bạn nhắn vào nhóm: Ra Phố Mới không?',2.4);kt.keng(1320,.04,.3);yield 1.6;let x=0;k.man(()=>{if(dang){S.ru=1;banNgoi(true)}x=1},500);yield()=>x;yield .5;yield*nois(...RU_TOI[Math.random()*3|0])}
// sâm lốc ngay tại bàn
const danhBai=function*(){
  let ra=false;const sam=laySamLoc();for(const t of['coc','hat','mia'])o[t].an=1
  sam.vao({k,kt,N,W,TC,nguoi:t=>ng[t],noi:(t,c,x)=>{keu(t,c,x)},cam,BX,BZ,YB,thoat(){ra=true}});yield()=>ra
  sam.ra();for(const t of['coc','hat','mia'])o[t].an=0;for(const t of HOI)ng[t].lam='';cam(MAT,NHIN,1)
}

// ===== ngồi xuống, đứng dậy =====
const DEN_BAN=[[-5.9,YT+2.2,1.2,'#ffdcb0',9],[-9,YT+2.4,-.7,'#ffd09a',9],[-1.9,YT+2.4,-.6,'#ffcf98',10],[-12,YT+2.2,.2,'#ff9ab0',8]]
// mượn đèn của làng soi bàn khi trời tối, đứng dậy thì trả
const muonDen=co=>{
  if(!co){for(const q of k.den){q.userData.giu=0;q.distance=k.DT?22:17}k.anhSang();return}
  k.den.forEach((q,i)=>{const a=DEN_BAN[i];q.userData.giu=1;q.intensity=0;if(!a)return;q.position.copy(W(V(a[0],a[1],a[2])));q.color.set(a[3]);q.intensity=a[4];q.distance=12})
  k.he.color.set(0xf2e2cc);k.he.groundColor.set(0x8a6a50);k.he.intensity=k.DT?1.5:1.25
}
const ngoi=(kk,vaoSam)=>{
  if(dang||sap)return;chuan(kk);while(viecDung.length)viecDung.shift()();sap=true;k.khoa=true;k.viec('')
  k.man(()=>{
    sap=false;if(!dao&&k.dangChay()){k.khoa=false;return}
    const v=k.vt();dungO=[v.s,v.d,v.yaw*180/PI];dang=true;rut=false;S={mon:-1,muc:0,hat:0,mia:0,vo:0,de:[0,0,0,0,0],ru:0,khay:[],dat:null}
    {const b=NV.v&&NV.v.layBo?NV.v.layBo():{},m=(b.mau||'#5a5f6e')+(b.da||'#dba67e');if(!tay||tay.bo!==m){if(tay)N.remove(tay);tay=tayMinh(b.mau||'#5a5f6e',b.da);tay.bo=m;tay.visible=false;N.add(tay)}}
    mB=null;pit=pit0=0;mQ.set(0,0,0,0);cam(MAT,NHIN,0);demCu=null;theoGio();document.body.classList.add('gn');k.gio('Sân tầng hai');laySamLoc().chuan({k,kt,N,BX,BZ,YB})
    K.bat(()=>kich(vaoSam))
  },500)
}
// dọn hết những gì đang bày cho lần ngồi này
const don=()=>{
  dang=false;K.tat();K2.tat();laySamLoc().chu&&laySamLoc().chu.N===N&&laySamLoc().ra();dongThucDon();k.dongChon();nut(null);noi('',0);noiCon=0;hang='';tay.visible=false
  for(const t of['coc','hat','mia','khay']){o[t].visible=false;o[t].an=0}for(const t of HOI)ng[t].lam='';datQuay();muonDen(false);k.gio('');k.moi=null;document.body.classList.remove('gn');mB=null;demCu=null
}
// đứng dậy: tối màn một nhịp rồi về đúng chỗ mình đã đứng
const roi=()=>{if(!dang||rut)return;rut=true;nut(null);k.man(()=>{if(!dang)return;don();k.khoa=false;k.diToi(...dungO,0)},500)}
// đổi ngày đêm thì bạn bè và đèn đổi theo
const theoGio=()=>{const d=!!k.laDem();if(d===demCu)return;demCu=d;banNgoi(d||!!(dang&&(S.ru||coBan())));if(dang)d?muonDen(true):muonDen(false)}

// ===== từng khung =====
// tay chân, ánh mắt của bạn và Chị Hoa
const dongNguoi=dt=>{
  const t=gioT,sam=laySamLoc()
  for(const ten in ng){
    const p=ng[ten];if(!p.g.visible)continue
    if(p.vui>0){p.vui-=dt;p.cui=-.1;p.tay(1,.08,.46,.2)}
    else if(p.lam==='bai'){}
    else if(p.lam==='uong')p.tay(1,.05,.42,.26)
    else if(p.lam==='bung'){p.tay(0,-.2,.2,.36).tay(1,.2,.2,.36)}
    else if(p.lam==='dat'){p.cui=.24;p.tay(0,-.16,.2,.36);if(S&&S.dat)p.voi(1,W(o[S.dat].position.clone().add(V(0,.09,0))));else p.tay(1,.2,.2,.36)}
    else if(p.lam==='ve'){p.cui=0;p.tay(0,-.18,.16,.2).tay(1,.24,-.04,.08)}
    else if(p.noiT>0&&p.tu==='ghe')p.tay(1,.22+.05*Math.sin((t+p.lac)*3),.24+.05*Math.sin((t+p.lac)*2.3),.4).tay(0,-.15,.09,.35)
    else{p.cui=p.tu==='ghe'?.03+.03*Math.sin((t+p.lac)*.3):0;p.nghi()}
    if(p.chan){const g=p.di?.52*Math.sin(t*6.6):0;p.chan[0].rotation.x=g;p.chan[1].rotation.x=-g}
    p.buoc(dt,t)
  }
  // thỉnh thoảng một bạn nhấp nước
  if(coBan()&&!sam.dang&&(uongT-=dt)<0){uongT=4+Math.random()*6;const p=ng[HOI[Math.random()*4|0]];if(!p.lam&&!(p.noiT>0)){p.lam='uong';p.hetUong=t+1.9}}
  HOI.forEach((ten,i)=>{
    const p=ng[ten],c=o.cb[i];if(!c.visible)return;if(p.lam==='uong'&&t>p.hetUong)p.lam=''
    c.k=(c.k||0)+((p.lam==='uong'?1:0)-(c.k||0))*Math.min(1,dt*6);const s=choCoc(i);if(c.k>.02){const q=VN(p.banTay(1,V(0,0,0)));q.y-=.07;c.position.lerpVectors(s,q,c.k)}else c.position.copy(s)})
}
let uongT=3
// khay, cốc, đĩa: đang trên khay, đang được đặt xuống, hay đã ở trên bàn
const CHO_BAN={coc:V(BX-.5,YB,BZ+.24),hat:V(BX-.34,YB,BZ-.12),mia:V(BX-.16,YB,BZ+.07)},CHO_KHAY={coc:[-.1,.02],hat:[.09,-.05],mia:[.06,.05]}
const datDo=()=>{
  const p=ng[HOA],r=p.g.rotation.y,tren=(m)=>{const[a,b]=CHO_KHAY[m];return V(o.khay.position.x+a*Math.cos(r)+b*Math.sin(r),o.khay.position.y+.008,o.khay.position.z-a*Math.sin(r)+b*Math.cos(r))}
  if(o.khay.visible){const xa=p.lam==='ve'?.24:.42;o.khay.position.set(p.g.position.x+Math.sin(r)*xa-(p.lam==='ve'?Math.cos(r)*.2:0),p.g.position.y+(p.lam==='ve'?.98:1.07)-(p.lam==='dat'?.1:0),p.g.position.z+Math.cos(r)*xa+(p.lam==='ve'?Math.sin(r)*.2:0));o.khay.rotation.set(p.lam==='ve'?1.2:0,r,0,'YXZ')}
  for(const m of['coc','hat','mia']){
    const co=m==='coc'?S.mon>=0:S[m]>0,x=o[m];x.visible=co&&!x.an;if(!co)continue
    if(S.dat===m){x.position.lerpVectors(tren(m),CHO_BAN[m],S.datU);x.position.y+=Math.sin(S.datU*PI)*.12}
    else if(S.khay.includes(m))x.position.copy(tren(m));else x.position.copy(CHO_BAN[m])
    if(m==='coc')x.rotation.set(0,-PI/2+.3,0)
  }
}
// tay mình cầm cốc, bốc hạt
const dongTay=()=>{
  tay.visible=!!hang;if(!hang)return;tay.t[0].visible=false;tay.t[1].visible=true
  const cam1=(p,e)=>tay.dat(1,p,p.clone().add(HC(...e)))
  if(hang==='coc'){const c=o.coc,y=new T.Euler().setFromQuaternion(mQ,'YXZ').y-yG;c.position.lerpVectors(CHO_BAN.coc,TC(.055,-.185,-.36),hangU);c.rotation.set(.3*hangU,y,0,'YXZ');cam1(c.position.clone().add(V(0,.06,0)).add(HC(.045,0,.01)),[.24,-.3,.22])}
  else cam1(o[hang].position.clone().add(V(0,.05,0)).lerp(TC(.03,-.15,-.26),hangU),[.2,-.3,.3])
}
const chuan=kk=>{if(k)return;k=kk;K=taoKich(k);K2=taoKich(k);kt=taoTieng(k);nh=taoNhac(k,kt);k.ren.domElement.addEventListener('pointerup',()=>{cham=1})}

MOI_KHUNG.push((dt,ctx)=>{
  dao=ctx.dao;gioT=ctx.k.gioU.value
  const v=ctx.k.vt(),gan=Math.abs(v.s-SQ)<75&&dao
  if(dang&&(!dao||Math.hypot(v.s-dungO[0],v.d-dungO[1])>4)){don();if(dao)k.khoa=false}   // mở chương hoặc nhảy chỗ khác lúc đang ngồi
  if(!gan&&!dang){if(N)N.visible=false;return}
  chuan(ctx.k)
  if(viecDung.length){viecDung.shift()();return}
  N.visible=true;theoGio()
  if(noiCon>0&&(noiCon-=dt)<=0)k.noi('')
  if(dang){
    k.khoa=true
    chayMay(dt);K.buoc(dt);if(!dang)return;K2.buoc(dt);const sam=laySamLoc();if(sam.dang&&sam.chu.N===N)sam.buoc(dt);if(!dang)return
    datDo();dongTay();k.moi={cho:demCu?.5:.3,nuoc:0,den:0,dem:demCu,im:true}
  }
  nhacTo+=((dang?demCu?.9:.45:0)-nhacTo)*Math.min(1,dt);if(k.loa()&&nhacTo>.02)nh.buoc(dt,nhacTo)
  if(dang||Math.abs(v.s-SQ)<34)dongNguoi(dt)
  // tối đi ngang trước quán thì bạn gọi với xuống một lần
  if(!dang&&!sap&&demCu&&!daGoi&&Math.abs(v.s-SQ)<9){daGoi=true;keu(...GOI_LEN[Math.random()*2|0],0)}
  if(Math.abs(v.s-SQ)>50)daGoi=false
})

// nút Quay lại lúc đang ngồi: đang mở thực đơn thì đóng, không thì đứng dậy
document.addEventListener('click',e=>{if(!dang||!e.target.closest||!e.target.closest('#lui'))return;e.stopPropagation();e.preventDefault();const m=$('pmm');if(m&&m.classList.contains('co'))m.querySelector('.th').click();else roi()},true)

// đang đứng cạnh bàn trên sân, hay chỉ mới tới gần quán
const canhBan=(s,d)=>nenCao()>2&&Math.hypot(DQ-d-BX,s-SQ-BZ)<3.2
const trongQuan=(s,d)=>{const x=DQ-d,z=s-SQ;return x>-13&&d>-.9&&z>-10&&z<5.5}
VIEC.push({gan:(s,d)=>!dang&&canhBan(s,d),chu:'Ngồi đánh sâm lốc',lam:kk=>ngoi(kk,true)})
VIEC.push({gan:(s,d)=>!dang&&trongQuan(s,d),chu:'Vào quán gọi nước',lam:kk=>ngoi(kk,false)})
// để thử: nhảy thẳng vào bàn, bấm nút, xem trạng thái
export const thuGoiNuoc={ngoi,bam:x=>{barX=x},get S(){return S},get dang(){return dang},get ng(){return ng}}
