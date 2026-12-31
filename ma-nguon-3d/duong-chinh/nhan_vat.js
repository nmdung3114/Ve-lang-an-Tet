// Nhân vật chính: dựng người từ bộ đồ đang mặc, có xương; đi, chạy, nhảy, ngồi, vẫy, chắp tay, cầm đồ.
// Khung gọi taoNhanVat một lần rồi dat(...) và buoc(...) mỗi khung. Bên trong mặt người nhìn +z, nhóm ngoài quay lại để nhìn -z.
import * as T from 'three'
import{NV}from'./dang_ky.js'
import{Gom,kep,muot,dungMi,dungMiengMo,CHO_MIENG,dungBanTay}from'./hinh_nguoi.js'
import{AO,QUAN,dungThan,dungTay,dungChan,dungHong,dungKhan,dungTui,dungDauDu,VAI}from'./quan_ao.js'
import{mMin,bongDat,tayDuoi}from'./c3_chung.js'
import{CAM,dungDo}from'./do_cam.js'
import{taoHat}from'./hat_mem.js'
const VY=.443,PI=Math.PI,V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),XUONG_=V(0,-1,0),L1=.275,L2=.255,CO=.232,HONG=.92,NGUC=1.02
const KHOA='lang-gao-tu-do'
// thứ tự xương trong bộ xương; tay phải của nhân vật nằm bên -x
const X={hong:0,nguc:1,dau:2,vaiP:3,khuyuP:4,vaiT:5,khuyuT:6,duiP:7,cangP:8,banP:9,duiT:10,cangT:11,banT:12}
export const BO_MAC_DINH={nu:0,da:'#dba67e',mat:0,kieu:'ngan',toc:'#17120f',ao:'khoac',mau:'#2f5a7a',phu:'#22303c',quan:'bo',mauQuan:'#33415c',giay:'thethao',mauGiay:'#e9e6df',mu:'',mauMu:'#b8322c',kinh:'',khan:'len',mauKhan:'#b8322c',tui:'',mauTui:'#6a4a30',cam:''}
// đọc bộ đồ đã lưu; hỏng thì về bộ mặc định
const docBo=()=>{try{return{...BO_MAC_DINH,...JSON.parse(localStorage.getItem(KHOA)||'{}')}}catch(e){return{...BO_MAC_DINH}}}
// đổi bộ đồ gọn của tủ sang mô tả mà quan_ao.js hiểu
export const sangMoTa=b=>({nu:b.nu?1:0,tuoi:1,da:b.da,mat:b.mat||0,cuoi:.7,kieu:b.kieu,toc:b.toc,ao:b.ao,mau:b.mau,phu:b.phu||undefined,hoa:b.hoa||(['aodai','aodainam','the'].includes(b.ao)&&b.hoa!==0?'#e8c04a':0),vien:b.vien||(['aodai','aodainam'].includes(b.ao)?'#e8c04a':undefined),soc:b.soc||0,cavat:b.ao==='vest'?b.cavat||'#8e1f2a':0,kieuQuan:b.quan,quan:b.mauQuan,keVay:b.keVay,soVin:['somi','caro'].includes(b.ao)&&!QUAN[b.quan]?.vay,kieuGiay:b.giay,giay:b.mauGiay,mu:b.mu||0,mauMu:['non','coi','ket','nit'].includes(b.mu)?undefined:b.mauMu,kinh:b.kinh?1:0,kieuKinh:b.kinh||undefined,khan:b.khan||0,mauKhan:['do','ran'].includes(b.khan)?undefined:b.mauKhan,tui:b.tui||0,mauTui:b.mauTui,rau:b.rau||0,rauDai:0,rauLun:b.rauLun||0,beo:b.beo||1,mong:b.nu?1:0})

// trọng số xương theo vị trí, dùng cho từng phần thân
const vaiTay=(P,v)=>{const i=X['vai'+P],j=X['khuyu'+P],e=v-L1;return p=>p[1]>v-.12?[i,X.nguc,.75*muot(v-.05,v+.05,p[1])]:[i,j,muot(e+.045,e-.045,p[1])]}
const thanX=p=>{const x=Math.abs(p[0]),y=p[1];if(y>1.43)return[X.nguc,X.dau,.9*muot(1.44,1.52,y)];if(y>1.24&&x>.115)return[X.nguc,p[0]<0?X.vaiP:X.vaiT,.38*muot(.115,.19,x)*muot(1.22,1.33,y)];return[X.nguc,X.hong,muot(1.16,.93,y)]}
const chanX=P=>{const a=X['dui'+P],b=X['cang'+P],c=X['ban'+P];return p=>p[1]>.7?[a,X.hong,.7*muot(.82,.96,p[1])]:p[1]>.2?[a,b,muot(.555,.445,p[1])]:[b,c,.65*muot(.13,.05,p[1])]}
// vạt áo, váy: theo đùi hai bên, giữa vạt chia đều
const vatX=p=>{const w=.92*muot(.93,.62,p[1]),r=muot(-.13,.13,p[0]),g=muot(.5,.2,p[1])*.0;return[X.hong,X.duiT,w*r,X.duiP,w*(1-r)-g]}
const hongX=p=>[X.hong,p[0]<0?X.duiP:X.duiT,.6*muot(.9,.78,p[1])*muot(0,.12,Math.abs(p[0]))]

// dựng lưới thân có trọng số xương
const dungLuoiThan=(o,ct,vx)=>{
  const g=new Gom();g.xg=[X.hong,0,0]
  const vy=HONG+VY
  for(const s of[-1,1]){const P=s<0?'P':'T';dungChan(g,o,s,[[s*.083,HONG,-.012],[s*.096,.5,.022],[s*.108,.073,-.022]],ct,{xg:chanX(P),xgBan:p=>[X['ban'+P],0,0]})}
  g.xg=hongX;g.trong(new T.Matrix4().makeTranslation(0,HONG,0),()=>dungHong(g,o,ct,{xgTa:vatX}))
  g.xg=thanX;let than;g.trong(new T.Matrix4().makeTranslation(0,HONG,0),()=>{than=dungThan(g,{...o,xgTa:vatX},ct);g.xg=p=>[X.nguc,X.hong,muot(1.12,.95,p[1])];dungKhan(g,o,than,ct);dungTui(g,o,than,ct)})
  for(const s of[-1,1]){const P=s<0?'P':'T',f=vaiTay(P,vy);g.xg=f;dungTay(g,o,[[s*vx,vy,0],[s*vx,vy-L1,0],[s*vx,vy-L1-CO,0]],ct,{s,xg:f,xgTay:p=>[X['khuyu'+P],0,0],khongBan:1})}
  return g.khuon('xuong')
}
const dungTui_=(f)=>{const g=new Gom();f(g);return g.khuon()}

// phu: bản phụ để soi trong tủ đồ, không ghi vào NV và không lưu
export const taoNhanVat=({D,sc,DT,k,phu})=>{
  const nhom=new T.Group(),quay=new T.Group();nhom.add(quay);quay.rotation.y=PI;nhom.visible=false;nhom.userData.giuLai=1;nhom.rotation.order='YXZ';sc.add(nhom)
  const ct=3,xuong=Object.keys(X).map(t=>{const b=new T.Bone();b.name=t;return b}),B={};Object.keys(X).forEach((t,i)=>{B[t]=xuong[i]})
  B.hong.add(B.nguc,B.duiP,B.duiT);B.nguc.add(B.dau,B.vaiP,B.vaiT);B.vaiP.add(B.khuyuP);B.vaiT.add(B.khuyuT);B.duiP.add(B.cangP);B.duiT.add(B.cangT);B.cangP.add(B.banP);B.cangT.add(B.banT);quay.add(B.hong)
  const luoi=(g,cha,bong=true)=>{const m=new T.Mesh(g,mMin);m.castShadow=bong;cha.add(m);return m}
  const boMay=new T.Group();boMay.rotation.y=PI;boMay.visible=false // tay và đồ trước máy quay khi nhìn góc thứ nhất
  const khoi=taoHat({cha:sc,so:DT?90:160}),tia=taoHat({cha:sc,so:DT?200:320,sang:true})
  let bo=docBo(),mo=null,than=null,vx=.145,rieng=[],t=Math.random()*9,phaB=0,v0=0,hienThan=true,phongTo=1
  // tay: p chỗ cổ tay hiện tại, d đích (gốc ở hông), f, fd: như vậy cho góc nhìn thứ nhất (gốc ở mắt)
  const TAY=['P','T'].map((ten,i)=>({ten,s:i?1:-1,p:V(),d:V(),f:V(),fd:V(),nam:0,ep:null,ban:{},banF:{},do_:null,ngoai:null,W:V(),dir:V(0,-1,0),cuc:V()}))
  const Q0={x:0,xoayX:0,dau:V(),lung:0,ngang:0,nhin:0,cui:0},goc={duiP:0,duiT:0,cangP:0,cangT:0,banP:0,banT:0,doP:0,doT:0,hong:HONG,hongZ:0}
  let dongTac=null,xom=false,nhayT=0,cao=0,chop=1.5,hoiT=0,mMieng=0,noiT=0
  const bong=bongDat(0,.012,.0,.9,.75);nhom.add(bong)

  // ----- dựng lại toàn bộ theo bộ đồ
  const dung=()=>{
    for(const m of rieng){m.parent&&m.parent.remove(m);m.geometry.dispose()}rieng=[]
    const o=sangMoTa(bo);mo=o;o.tuoi=1;phongTo=o.nu?.945:1;quay.scale.setScalar(phongTo);vx=VAI(o)-.012
    B.hong.position.set(0,HONG,0);B.nguc.position.set(0,NGUC-HONG,0);B.dau.position.set(0,HONG+.562-NGUC,.012);for(const b of xuong){b.rotation.set(0,0,0);b.updateMatrix()}
    for(const[P,s]of[['P',-1],['T',1]]){B['vai'+P].position.set(s*vx,HONG+VY-NGUC,0);B['khuyu'+P].position.set(0,-L1,0);B['dui'+P].position.set(s*.083,0,-.012);B['cang'+P].position.set(s*.013,.5-HONG,.034);B['ban'+P].position.set(s*.012,.073-.5,-.044)}
    // buộc xương ở tư thế đứng thẳng, bỏ qua vị trí của nhóm ngoài
    const g=dungLuoiThan(o,ct,vx);if(than){quay.remove(than);than.geometry.dispose();than.skeleton.dispose()}
    than=new T.SkinnedMesh(g,mMin);than.castShadow=true;than.frustumCulled=false
    const cha=B.hong.parent;cha.remove(B.hong);B.hong.updateMatrixWorld(true);than.bind(new T.Skeleton(xuong),new T.Matrix4());cha.add(B.hong,than)
    const them=(m)=>{rieng.push(m);return m}
    // đầu, mi mắt khép, miệng mở
    let H;const dy=.125,c=1.095,d=them(luoi(dungTui_(g=>{H=dungDauDu(g,o,ct)}),B.dau));d.position.y=dy;d.scale.setScalar(c);const mi=them(luoi(dungTui_(g=>dungMi(g,o,H,ct)),B.dau,false));mi.position.y=dy;mi.scale.setScalar(c);mi.visible=false;B.mi=mi
    const cm=CHO_MIENG(H),mg=them(luoi(dungTui_(g=>dungMiengMo(g,o,H)),B.dau,false));mg.position.set(0,dy+cm[1]*c,cm[2]*c+.0012);mg.visible=false;B.mieng=mg;B.moi=V(0,dy+cm[1]*c,cm[2]*c+.006)
    // bàn tay: xoè, nắm hờ, nắm chặt, kẹp điếu thuốc; dựng khi cần
    for(const q of TAY){q.ban={};q.banF={};q.oF=null}
    for(const q of TAY){const a=them(new T.Mesh(tayDuoi({...o,ct},q.s),mMin));a.visible=false;boMay.add(a);q.oF=a}
    for(const q of TAY){q.kieu=null}
  }
  const KIEU={xoe:{co:.22,cai:.25},cam:{co:.62,cai:.75},nam:{co:1.04,cai:.9},kep:{co:[.3,.3,.85,.95],cai:.5},phang:{co:.04,cai:.12,xoe:.15},haingon:{co:[.02,.02,1.12,1.16],cai:1.05,xoe:14}}
  // lấy lưới bàn tay theo kiểu nắm, gắn vào xương hoặc vào tay trước máy quay
  const banTay=(q,kieu,F)=>{const kho=F?q.banF:q.ban;if(!kho[kieu]){const g=dungTui_(g=>dungBanTay(g,q.s,{...mo,to:mo.nu?.92:1,...KIEU[kieu]},ct)),m=new T.Mesh(g,mMin);m.castShadow=!F;m.position.y=-CO-.004;(F?q.oF:B['khuyu'+q.ten]).add(m);kho[kieu]=m;rieng.push(m)}for(const i in kho)kho[i].visible=i===kieu;return kho[kieu]}

  // ----- đồ cầm: tay phải; thuoc_la.js có thể cầm thêm tay trái
  let doCam=null,maCam=null
  const boDen=()=>{const l=k&&k.den&&k.den[k.den.length-1];if(l&&l.userData.giu==='nv'){l.userData.giu=0;l.intensity=0;l.distance=DT?22:17}}
  const cam=ma=>{ma=CAM[ma]?ma:null;if(ma===maCam)return;if(doCam){doCam.parent&&doCam.parent.remove(doCam);doCam.traverse(m=>{m.geometry&&m.geometry.dispose()});doCam=null;boDen()}maCam=ma;if(ma){doCam=dungDo(ma);TAY[0].do_=doCam}else TAY[0].do_=null;if((bo.cam||'')!==(ma||'')){bo.cam=ma||'';luu()}}
  const luu=()=>{if(!phu)try{localStorage.setItem(KHOA,JSON.stringify(bo))}catch(e){}}

  // ----- gập hai đốt tay tới chỗ cổ tay p (gốc ở hông), trả hướng cẳng tay
  const S=V(),E=V(),d1=V(),pl=V(),q1=new T.Quaternion(),q2=new T.Quaternion()
  const gapTay=q=>{
    S.set(q.s*vx,VY,0);d1.copy(q.p).sub(S);let l=d1.length()||1;const L=Math.min(l,L1+CO-.004);d1.multiplyScalar(1/l);const c=kep((L1*L1+L*L-CO*CO)/(2*L1*L),-1,1),h=L1*Math.sqrt(1-c*c)
    pl.set(q.s*(q.ep||q.s<0&&maCam?.42:.2),-.6,-.7);if(q.ep&&q.ep.cuc)pl.copy(q.ep.cuc);pl.addScaledVector(d1,-pl.dot(d1)).normalize();E.copy(d1).multiplyScalar(L1*c).addScaledVector(pl,h)
    q1.setFromUnitVectors(XUONG_,pl.copy(E).normalize());B['vai'+q.ten].quaternion.copy(q1);q.dir.copy(d1).multiplyScalar(L).sub(E).normalize()
    q2.setFromUnitVectors(XUONG_,q.dir);B['khuyu'+q.ten].quaternion.copy(q1).invert().multiply(q2);q.W.copy(S).add(E).addScaledVector(q.dir,CO)
  }
  // đặt đồ vào lòng bàn tay
  const _p=V(),_e=new T.Euler()
  const datDo=(m,cha,W,dir,q,xoay,lech)=>{if(m.parent!==cha)cha.add(m);_p.set(-q.s*.014,-(q.ep&&q.ep.doc||.066),.012).applyQuaternion(q2.setFromUnitVectors(XUONG_,dir)).add(W);m.position.copy(_p);if(cha===B.nguc)m.position.y-=NGUC-HONG;if(lech){m.position.x+=lech[0];m.position.y+=lech[1];m.position.z+=lech[2]}m.rotation.set(...xoay);m.goc0=xoay;m.visible=true}

  const gio=V(.5,0,.2),env={t:0,gio,dem:false,goc:3,v:0,pha:0,khoi,tia,so:DT?260:420,mauKhoi:new T.Color('#e4e6ea')}
  const tre=(a,b,k_,dt)=>a+(b-a)*(1-Math.exp(-k_*dt))
  const oThe=V(),Y0=V()
  // ----- mỗi khung
  const buoc=(dt,{v=0,chay=false,nhay=false,ngoi=false}={})=>{
    dt=kep(dt,0,.06);t+=dt;env.t=t;const dem=k&&k.laDem?!!k.laDem():false;env.dem=dem;env.mauKhoi.set(dem?'#6a7382':'#e9ebee')
    gio.set(.42+.3*Math.sin(t*.31),0,.2+.28*Math.sin(t*.23+2))
    const thay=nhom.visible&&hienThan,mot=!hienThan&&(doCam||TAY.some(q=>q.ep))&&!(k&&k.khoa);env.goc=thay?3:1
    v0=tre(v0,v,9,dt);const chayM=muot(2.1,3.6,v0),diM=kep(v0/.7);if(v>.3)xom=false
    phaB+=dt*2*PI*v0/(1.18+.34*v0);env.v=v0;env.pha=phaB
    // nhảy tại chỗ khi được gọi bằng lam('nhay'); còn nhay=true là khung đang tự nâng nhân vật
    if(nhayT>0){nhayT-=dt;const u=1-nhayT/.62;cao=Math.max(0,.5*4*u*(1-u))}else cao=0
    const bay=nhay||nhayT>0&&nhayT<.58
    // chân
    const A=(.36+.36*chayM)*diM,K=(.68+.7*chayM)*diM,E_={hong:HONG+Math.abs(Math.cos(phaB))*(.02+.025*chayM)*diM-(.018+.03*chayM)*diM,hongZ:0,doP:0,doT:0};let lungD=.035*diM+.17*chayM
    for(const[P,f]of[['P',phaB],['T',phaB+PI]]){const c=Math.cos(f+.35);E_['dui'+P]=-Math.sin(f)*A-.06*diM-.12*chayM;E_['cang'+P]=.09*diM+K*Math.max(0,c)+.12*chayM;E_['ban'+P]=-(E_['dui'+P]+E_['cang'+P])*.62+.28*Math.max(0,-Math.sin(f))*diM*(1-.4*chayM)}
    let ngoiK=ngoi||xom
    if(bay){E_.duiP=-.75;E_.cangP=1.05;E_.banP=.35;E_.duiT=-.2;E_.cangT=.75;E_.banT=.45;lungD=.08}
    else if(ngoi==='xe'){for(const P of'PT'){E_['dui'+P]=-1.22;E_['cang'+P]=1.36;E_['ban'+P]=-.12;E_['do'+P]=(P==='P'?-1:1)*.2}E_.hong=.8;lungD=.06}
    else if(ngoi){for(const P of'PT'){E_['dui'+P]=-1.5;E_['cang'+P]=1.5;E_['ban'+P]=0;E_['do'+P]=(P==='P'?-1:1)*.08}E_.hong=.53;lungD=.05}
    else if(xom){for(const P of'PT'){E_['dui'+P]=-2.02;E_['cang'+P]=2.38;E_['ban'+P]=-.36;E_['do'+P]=(P==='P'?-1:1)*.2}E_.hong=.31;E_.hongZ=-.13;lungD=.42}
    const kk=bay||diM>.4?26:9;for(const i in E_)goc[i]=tre(goc[i],E_[i],i==='hong'||!i.startsWith('h')?kk:9,dt)
    B.hong.position.set(0,goc.hong+cao/phongTo,goc.hongZ);for(const P of'PT'){B['dui'+P].rotation.set(goc['dui'+P],0,goc['do'+P]);B['cang'+P].rotation.x=goc['cang'+P];B['ban'+P].rotation.x=goc['ban'+P]}
    // động tác
    let cuiDau=0,vay=0,chap=0;if(dongTac){dongTac.t+=dt;const u=dongTac.t,n=dongTac.dai,q=muot(0,.35,u)*muot(n,n-.4,u);if(dongTac.ma==='vay')vay=q;if(dongTac.ma==='chap'){chap=q;cuiDau=.2*q+.16*q*Math.max(0,Math.sin((u-.5)*2.6))}if(u>n)dongTac=null}
    // thân: thở, đánh vai theo bước
    const tho=Math.sin(t*1.45),lac=Math.sin(phaB)*diM
    Q0.lung=tre(Q0.lung,lungD+cuiDau*1.1,8,dt);B.hong.rotation.set(0,-lac*(.07+.08*chayM),Math.cos(phaB)*.025*diM);B.nguc.rotation.set(Q0.lung+.008*tho,lac*(.13+.16*chayM),-.012*Math.sin(t*.6)*(1-diM));B.nguc.scale.set(1+.004*tho,1,1+.011*tho)
    const nhinX=(maCam&&CAM[maCam].nhin&&!TAY[0].ep?CAM[maCam].nhin:0)*(1-diM*.5);Q0.nhin=tre(Q0.nhin,nhinX+cuiDau*.8-lungD*.75+Q0.cui,6,dt);B.dau.rotation.set(Q0.nhin+.012*Math.sin(t*.9),(-lac*.1+.1*Math.sin(t*.37)*Math.sin(t*.21))*(nhinX?.2:1)+Q0.xoayX,.015*Math.sin(t*.5),'YXZ')
    // mắt, miệng
    chop-=dt;if(chop<-.13)chop=1.8+Math.random()*3.2;B.mi.visible=chop<0;noiT-=dt;const h=noiT>0?.3+.7*Math.abs(Math.sin(t*9.3)*Math.sin(t*5.7)):mMieng;B.mieng.visible=h>.05;B.mieng.scale.set(1-.35*(mMieng>0?1:0),Math.max(.12,h),1)
    // tay
    TAY.forEach((q,i)=>{
      const s=q.s,f=phaB+(i?0:PI),sw=-Math.sin(f)*diM;let kieu='xoe',nhanh=10
      if(chayM>.5)kieu='nam'
      q.d.set(s*(vx+.045+.035*chayM),-.082+.17*chayM+.02*Math.abs(sw),.025+.045*diM+sw*(.17+.05*chayM)+.13*chayM);q.fd.set(s*(.12+.2*chayM),-.55,.3)
      if(bay)q.d.set(s*.3,.12,.16);if(ngoi==='xe')q.d.set(s*.29,.2,.36),kieu='nam';else if(ngoi)q.d.set(s*.11,.1,.29);else if(xom)q.d.set(s*.13,.13,.36)
      if(i===0&&maCam){const c=CAM[maCam];q.d.set(...c.ba);if(maCam==='tui_qua'){q.d.z+=sw*.08;q.d.x=-(vx+.085)}else{q.d.y+=.012*lac;q.d.z+=.01*tho}q.fd.set(...c.mot);kieu=c.nam>.9?'nam':'cam';nhanh=9}
      if(vay&&i===(maCam?1:0)){oThe.set(s*(.3+.1*Math.sin(t*9.5)),.72,.13);q.d.lerp(oThe,vay);kieu='phang';nhanh=16}
      if(chap){oThe.set(s*.028,.2+.02*Math.sin(t*2.6),.235);if(!(i===0&&maCam)){q.d.lerp(oThe,chap);if(chap>.4)kieu='phang'}}
      if(q.ep){if(q.ep.ba)q.d.copy(q.ep.ba);if(q.ep.mot)q.fd.copy(q.ep.mot);kieu=q.ep.nam||'cam';nhanh=q.ep.nhanh||9}
      q.p.lerp(q.d,1-Math.exp(-(diM>.3&&!q.ep&&!(i===0&&maCam)?20:nhanh)*dt))
      // không để cánh tay xuyên qua ngực
      if(q.p.z<.1&&q.p.y<.3&&Math.abs(q.p.x)<vx+.02)q.p.x=s*(vx+.02)
      if(chap&&!q.ep)q.cucC=V(s*.9,-.45,-.1);const cuC=q.ep;if(chap>.3&&!q.ep)q.ep={cuc:q.cucC,gia:1};gapTay(q);if(q.ep&&q.ep.gia)q.ep=cuC
      q.f.lerp(q.fd,1-Math.exp(-nhanh*dt));q.k=kieu
      if(thay)banTay(q,kieu,false)
      // cổ tay: khi chắp thì hai bàn tay dựng đứng áp vào nhau
      const bt=q.ban[kieu];if(bt)bt.quaternion.identity();if(bt&&kieu==='haingon')bt.rotation.set(0,-s*PI/2,0); // giơ hai ngón: lòng bàn tay quay ra trước
      if(chap>.05&&bt&&!(i===0&&maCam)){q1.setFromUnitVectors(XUONG_,q.dir).invert().multiply(q2.setFromEuler(_e.set(-PI+.25,s*-.0,0)));bt.quaternion.slerp(q1,chap)}
    })
    // góc nhìn thứ nhất: tay và đồ gắn vào máy quay
    boMay.visible=mot;if(mot&&k&&k.cam){if(!k.cam.parent)sc.add(k.cam);if(boMay.parent!==k.cam)k.cam.add(boMay);boMay.position.set(.008*Math.sin(phaB)*diM,-.012*Math.abs(Math.cos(phaB))*diM+.0025*tho,0)
      TAY.forEach((q,i)=>{const co=q.ep?!!q.ep.mot:i===0&&maCam;q.oF.visible=!!co;if(!co){q.f.copy(q.fd);return}E.set(q.s*.31,-.5,.02);if(q.ep&&q.ep.khuyu)E.copy(q.ep.khuyu);d1.copy(q.f).sub(E).normalize();q.dirF=(q.dirF||V()).copy(d1);q.oF.position.copy(q.f).addScaledVector(d1,-CO);q.oF.quaternion.setFromUnitVectors(XUONG_,d1);banTay(q,q.k,true)})}
    // đồ cầm
    const q=TAY[0];if(doCam){const c=CAM[maCam],an=q.ep&&q.ep.anDo;if(thay||!mot)datDo(doCam,B.nguc,q.W,q.dir,q,q.ep&&q.ep.xoay||c.xoay,c.lech);else datDo(doCam,boMay,q.f,q.dirF,q,q.ep&&q.ep.xoay1||c.xoay1,c.lech);doCam.visible=!an}
    TAY.forEach(q=>{const x=q.ep&&q.ep.vat;if(x&&q.ep.moi&&q.p.distanceToSquared(q.d)<.006){/* điếu ngậm ở môi */const c=thay||!mot?B.dau:boMay;if(x.parent!==c)c.add(x);if(c===boMay)x.position.set(-.004,-.093,.17);else x.position.copy(B.moi).z+=.012;x.rotation.set(...q.ep.xoay);return}if(x){if(thay||!mot)datDo(x,B.nguc,q.W,q.dir,q,q.ep.xoay||[0,0,0],q.ep.lech);else datDo(x,boMay,q.f,q.dirF,q,q.ep.xoay1||q.ep.xoay||[0,0,0],q.ep.lech1||q.ep.lech)}})
    if(thay||mot){nhom.updateMatrixWorld(true);if(mot)k.cam.updateMatrixWorld(true);if(doCam&&doCam.visible&&doCam.buoc)doCam.buoc(dt,env)}
    if(thay||mot)TAY.forEach(q=>{const x=q.ep&&q.ep.vat;if(x&&x.buoc)x.buoc(dt,env)})
    // đèn pin: mượn đèn điểm cuối cùng của khung, đặt trước mặt
    const l=k&&k.den&&k.den[k.den.length-1];if(l){const sg=doCam&&doCam.sang&&(thay||mot)?doCam.sang():null,co=dem&&(sg||maCam==='den_pin'&&doCam.bat&&(thay||mot));if(co&&(!l.userData.giu||l.userData.giu==='nv')){l.userData.giu='nv';doCam.getWorldPosition(oThe);doCam.getWorldDirection(Y0);if(sg){doCam.localToWorld(l.position.copy(doCam.dau));l.color.set(sg.mau);l.intensity=sg.luc;l.distance=sg.xa}else{l.position.copy(oThe).addScaledVector(Y0,2.6);l.position.y=Math.max(oThe.y+.05,nhom.position.y+1);l.color.set('#fff0cf');l.intensity=17;l.distance=13}}else if(!co)boDen()}
    // hơi thở mờ khi trời đêm lạnh
    hoiT-=dt;if(thay&&hoiT<0){hoiT=3.6+Math.random();if(dem&&!TAY[0].ep){const m=mieng();for(let i=0;i<4;i++)khoi.them({p:m,v:huongMat(V()).multiplyScalar(.25+.1*i),r0:.02,r1:.13,doi:.9,mau:env.mauKhoi,a:.05,noi:.03,gio:.3})}}
    bong.visible=thay&&!nhay;bong.scale.set(.9,1,.75+.25*diM);khoi.buoc(dt,gio);tia.buoc(dt,gio)
  }
  // chỗ miệng, hướng mặt trong thế giới
  const mieng=()=>{if(!hienThan&&k&&k.cam)return k.cam.localToWorld(V(0,-.075,-.1));B.dau.updateWorldMatrix(true,false);return B.moi.clone().applyMatrix4(B.dau.matrixWorld)}
  const huongMat=r=>{if(!hienThan&&k&&k.cam)return k.cam.getWorldDirection(r);return B.dau.getWorldDirection(r)}
  const tayPhai=()=>{if(!hienThan&&boMay.visible)return TAY[0].oF.localToWorld(V(0,-CO-.07,0));return B.khuyuP.localToWorld(V(0,-CO-.07,0))}
  const nv={nhom,khoi,tia,env,xuong:B,
    dat(x,y,z,huong){nhom.position.set(x,y,z);nhom.rotation.y=huong;return nv},buoc,
    // hiện hay ẩn thân; ẩn là góc nhìn thứ nhất, khi đó chỉ còn tay cầm đồ trước máy quay
    hien(x){hienThan=!!x;nhom.visible=!!x;if(x)boMay.visible=false;return nv},
    // cất hẳn nhân vật (cảnh phim, chương tự điều khiển)
    an(){hienThan=true;nhom.visible=false;boMay.visible=false;boDen();khoi.don();tia.don()},
    mac(b){bo={...bo,...b};dung();if('cam'in b)cam(b.cam||null);luu();return nv},layBo:()=>({...bo}),
    cam,dangCam:()=>maCam,doDang:()=>doCam,
    lam(ma,dai){if(ma==='ngoi'){xom=!xom;return}if(ma==='nhay'){if(nhayT<=0){nhayT=.62;xom=false}return}if(ma==='hut'){nv.hut&&nv.hut();return}dongTac={ma,t:0,dai:dai||(ma==='chap'?3.6:2.6)}},dangNgoi:()=>xom,
    // điều khiển riêng từng tay (0 phải, 1 trái): {ba,mot,nam,vat,xoay,xoay1,cuc}; null để thả
    tayToi(i,x){const q=TAY[i],c=q.ep&&q.ep.vat;if(c&&(!x||x.vat!==c)&&c.parent)c.parent.remove(c);q.ep=x},haMieng(x){mMieng=x},cuiDau(x,y=0){Q0.cui=x;Q0.xoayX=y},noi(g){noiT=g},
    mieng,huongMat,tayPhai,cao:()=>phongTo*1.75,gocNhin:()=>hienThan?3:1}
  dung();TAY.forEach(q=>{q.p.set(q.s*.22,-.06,.03);q.f.set(q.s*.3,-.55,.3)});if(bo.cam)cam(bo.cam)
  if(!phu)NV.v=nv;return nv
}
