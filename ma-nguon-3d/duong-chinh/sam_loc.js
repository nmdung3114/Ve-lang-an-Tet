// Sâm lốc ở bàn quán Phố Mới: mình và bốn người bạn, mỗi người 10 lá. Tệp này lo giao diện, bài trên bàn và diễn biến ván;
// luật ở sam_loc_luat.js, máy đánh ở sam_loc_may.js, hình lá bài ở sam_loc_bai.js, câu nói ở sam_loc_loi.js
import*as D from'./main.js'
import*as L from'./sam_loc_luat.js'
import{BAN,THUY,NINH,HOANG,VAN}from'./ban_be.js'
import{muonSam,chonNuoc}from'./sam_loc_may.js'
import{taoBaiCanh,veLa,TEN_CHAT}from'./sam_loc_bai.js'
import{LOI,LUAT_CHU}from'./sam_loc_loi.js'
import*as TK from'./taikhoan.js'
import{cuon}from'./cuon.js'
const{T,PI,V}=D
// chỗ ngồi theo lượt đánh, ngược chiều kim đồng hồ: mình, bên phải, đối diện, bên trái xa, bên trái gần
const GHE=[null,THUY,NINH,HOANG,VAN],NETS=GHE.map(t=>t&&BAN.find(b=>b.ten===t).net)
const GIO_SAM=8,GIO_LUOT=25,GIO_CHIU=5,KHOA='lang-gao-sam'

const CSS=`#slb{position:fixed;inset:0;z-index:2;display:none;pointer-events:none;font-family:"Noto Sans",system-ui,sans-serif;color:#fff8e8}#slb.co{display:block}#slb button{pointer-events:auto;font:700 15px "Noto Sans",system-ui,sans-serif;color:#fff4dc;background:var(--then,#3a1a12);border:1.5px solid #e0b264bb;border-radius:22px;min-height:46px;padding:0 15px;cursor:pointer;touch-action:manipulation;box-shadow:0 2px 8px #0007;white-space:nowrap}#slb button.ch{color:#3a1604;background:var(--quy,#f2b63c);border-color:#fff0c4}#slb button:disabled{opacity:.45}
body.sl #bdn,body.sl #ngay,body.sl #tu,body.sl #lui,body.sl #ten,body.sl #gio,body.sl #viec,body.sl #can,body.sl #pmb,body.sl #goi,body.sl #dk #toan,body.sl #phao,body.sl #gnb{display:none!important}body.sl #loi{opacity:0!important}
#slb .tr{position:absolute;left:var(--t);top:10px;display:flex;gap:8px;align-items:center}#slb .vs{position:absolute;right:calc(var(--p) + 58px);top:22px;font:600 14px "Noto Sans",system-ui,sans-serif;text-shadow:0 1px 4px #000,0 0 3px #000}
#slb .ng{position:absolute;left:0;top:0;min-width:86px;text-align:center;will-change:transform}#slb .ng>div{display:inline-flex;align-items:center;gap:7px;background:#1a0e08cc;border:1.5px solid #ffffff30;border-radius:12px;padding:3px 9px 3px 10px;font:700 14px/1.2 "Noto Sans",system-ui,sans-serif}#slb .ng small{font:600 12.5px "Noto Sans",system-ui,sans-serif;color:#ffd98a}#slb .ng i{font-style:normal;display:inline-grid;place-items:center;min-width:23px;height:29px;padding:0 3px;border-radius:4px;background:#8f1c1a;border:1.5px solid #ffe9c0;font-weight:800;font-size:15px}#slb .ng.lu>div{border-color:#ffd23a;box-shadow:0 0 0 2px #ffd23a66;background:#3a2408e0}#slb .ng.bo>div{opacity:.62}#slb .ng.m1 i{background:#ffd23a;color:#3a1604;animation:slm .7s infinite alternate}@keyframes slm{to{transform:scale(1.18)}}
#slb .ng p{position:absolute;left:50%;top:calc(100% + 7px);transform:translateX(-50%);margin:0;width:max-content;max-width:168px;background:#fff8e6;color:#3a1c10;border-radius:12px;padding:6px 11px;font:600 14px/1.3 "Noto Sans",system-ui,sans-serif;box-shadow:0 3px 12px #0008;opacity:0;transition:opacity .18s}#slb .ng p.co{opacity:1}#slb .ng:not(:last-child) p{left:calc(50% + 34px);top:calc(100% + 5px);transform:none}#slb .ng:not(:last-child) p::before{left:-5px;top:12px;margin:0}#slb .ng p::before{content:"";position:absolute;left:50%;top:-6px;width:12px;height:12px;margin-left:-6px;background:#fff8e6;transform:rotate(45deg)}
#slb .tin{position:absolute;left:50%;top:47%;transform:translate(-50%,-50%);font:800 30px "Noto Serif",Georgia,serif;color:#ffe3a0;text-shadow:0 2px 10px #000,0 0 5px #000;opacity:0;transition:opacity .25s;text-align:center;width:max-content;max-width:70vw}#slb .tin.co{opacity:1}
#slb .nhac{position:absolute;left:50%;bottom:calc(var(--sh) + 24px);transform:translateX(-50%);font:600 15px "Noto Sans",system-ui,sans-serif;background:#1a0e08c9;border-radius:12px;padding:5px 14px;white-space:nowrap}#slb .nhac:empty{display:none}
#slb .tg{position:absolute;left:50%;bottom:calc(var(--sh) + 14px);width:220px;margin-left:-110px;height:5px;border-radius:3px;background:#0009;overflow:hidden;visibility:hidden}#slb .tg.co{visibility:visible}#slb .tg i{display:block;height:100%;background:#ffd23a}#slb .tg.gap i{background:#ff6a4a}
#slb .tay{z-index:0;position:absolute;left:0;right:0;bottom:0;height:var(--sh);touch-action:none}#slb .la{position:absolute;left:0;top:0;width:var(--sw);height:calc(var(--sw)*1.4);transition:transform .17s ease-out;pointer-events:auto;cursor:pointer;touch-action:none;transform-origin:50% 100%}#slb .la canvas{position:static;width:100%;height:100%;border-radius:8%;box-shadow:-2px 1px 7px #0008;pointer-events:none;display:block;cursor:pointer}#slb .la.mo canvas{filter:brightness(.62) saturate(.7)}#slb .la.ch canvas{box-shadow:0 0 0 3px #ffd23a,0 4px 14px #000a}
#slb .gi,#slb .ph{position:absolute;bottom:calc(var(--d) + 4px);display:none;flex-direction:column;gap:8px}#slb .gi{left:var(--t);align-items:flex-start}#slb .ph{right:var(--p);align-items:stretch}#slb .co2{display:flex}#slb .ph button{min-width:112px;min-height:50px;font-size:17px}#slb .gi div{font:600 13.5px/1.3 "Noto Sans",system-ui,sans-serif;text-shadow:0 1px 4px #000,0 0 3px #000}#slb .gi b{display:block;font-size:15px;color:#ffe3a0}
#slb .sm{position:absolute;left:50%;top:44%;transform:translate(-50%,-50%);display:none;gap:12px;align-items:center}#slb .sm.co{display:flex}#slb .sm button{min-height:56px;font-size:19px;padding:0 26px}
#slb .kq,#slb .lt{z-index:5;pointer-events:auto;position:absolute;inset:0;display:none;place-items:center;background:#0d060399}#slb .kq.co,#slb .lt.co{display:grid}#slb .kq>div,#slb .lt>div{background:#2a130cf2;border:1.5px solid #e0b26499;border-radius:16px;padding:13px 18px;box-shadow:0 10px 40px #000a}#slb .kq>div{width:min(560px,82vw)}#slb h3{margin:0 0 8px;font:700 23px "Noto Serif",Georgia,serif;color:#ffe3a0;text-align:center}
#slb .kq ol{list-style:none;margin:0;padding:0}#slb .kq li{display:grid;grid-template-columns:84px 1fr auto;gap:10px;align-items:center;min-height:33px;border-top:1px solid #ffffff1c;font:500 14.5px/1.25 "Noto Sans",system-ui,sans-serif}#slb .kq li b{font-weight:700}#slb .kq li:first-child{border:0}#slb .kq li em{font-style:normal;font-weight:800;font-size:16.5px;color:#ffb09a}#slb .kq li em.d{color:#b6e58a}#slb .kq p{margin:7px 0 0;text-align:center;font:500 14px "Noto Sans",system-ui,sans-serif}#slb footer{display:flex;justify-content:center;gap:12px;margin-top:11px}
#slb .lt>div{width:min(792px,94vw);max-height:calc(100vh - 20px);display:flex;flex-direction:column}#slb .lt .ha{display:grid;grid-template-columns:1.25fr 1fr;gap:18px;min-height:0;flex:1}#slb .lt .chu{overflow-y:auto;max-height:calc(100vh - 128px);padding-right:6px;overscroll-behavior:contain}#slb .lt .chu p{margin:0 0 9px;font:500 14px/1.42 "Noto Sans",system-ui,sans-serif}#slb .lt .chu b{color:#ffd98a}#slb .lt .cd{overflow-y:auto;max-height:calc(100vh - 128px)}#slb .lt .cd div{margin-bottom:8px}#slb .lt .cd span{display:block;font:600 13.5px "Noto Sans",system-ui,sans-serif;margin-bottom:4px}#slb .lt .cd button{min-height:40px;border-radius:9px;font-size:14px;margin-right:6px;padding:0 13px;background:#ffffff14;box-shadow:none}#slb .lt .cd button.co{background:#a81e17;border-color:#ffd98a}
@media(max-height:350px){#slb .kq li{min-height:28px}#slb .ph button{min-height:44px}}@media(prefers-reduced-motion:reduce){#slb .ng.m1 i{animation:none}#slb .la{transition:none}}`

// ----- sổ của bàn: mức cược, luật riêng, ví từng bạn, nợ
let so=null
const soBan=()=>{
  if(so)return so
  let a=null;try{a=JSON.parse(localStorage.getItem(KHOA))}catch(e){}
  so={cuoc:1,xep:0,van:0,luat:{},vi:{},no:{},...(a&&typeof a==='object'?a:{})}
  so.luat={...L.LUAT_MAC,...so.luat};for(const b of BAN)if(!Number.isFinite(so.vi[b.ten]))so.vi[b.ten]=150
  return so
}
const ghi=()=>{try{localStorage.setItem(KHOA,JSON.stringify(so))}catch(e){}}
const noCua=()=>so.no[TK.nay().ten]||(so.no[TK.nay().ten]={})

/* H là nơi mượn bàn (chương 10 hoặc lúc đi dạo):
   {k,kt,N:nhóm toạ độ quán,W:quán->thế giới,TC:(x,y,z) trước máy quay->quán,nguoi:ten=>Nguoi,noi(ten,chu,cuoi),cam(p,t,giây),BX,BZ,YB,thoat()} */
let SAM=null
export const laySamLoc=()=>SAM||(SAM=taoSamLoc())
const taoSamLoc=()=>{
let H,k,kt,BX,BZ,YB,TAM
const muon=h=>{H=h;({k,kt,BX,BZ,YB}=h);TAM=V(BX+.02,YB+.012,BZ);if(bai)H.N.add(bai)}
let o=null,$c=null,bai=null,van=null,dang=false,hen=[],tay=[],chon=new Set(),la=new Map(),dongHo=0,dongHoTong=1,cho='',goiY=[],goiI=-1,lop=0,ke=0,dauVan=-1,tamDung=false,noiCuoi=0
const e=c=>$c[c]||($c[c]=o.querySelector(c)),nga=(a,b)=>a+Math.random()*(b-a),mot=a=>a[Math.random()*a.length|0]
const sau=(g,f)=>hen.push({t:g,f})
const tenGhe=i=>i?GHE[i]:'Bạn'

// ===== dựng một lần =====
const dung=()=>{
  const st=document.createElement('style');st.textContent=CSS;document.head.append(st)
  o=document.createElement('div');o.id='slb';$c={}
  o.innerHTML='<div class=ds></div><div class=tr><button class=ra>Đứng dậy</button><button class=lu>Luật, cài đặt</button></div><div class=vs></div><div class=tin></div><div class=nhac></div><div class=tg><i></i></div><div class=tay></div><div class=gi><div></div><button class=xep>Xếp bài</button><button class=goi>Gợi ý</button></div><div class=ph><button class=bl>Bỏ lượt</button><button class="dn ch">Đánh</button></div><div class=sm><button class="bs ch">Báo sâm</button><button class=ks>Không báo</button></div><div class=kq><div><h3></h3><ol></ol><p></p><footer><button class="vn ch">Ván nữa</button><button class=dd>Đứng dậy</button></footer></div></div><div class=lt><div><h3>Sâm lốc</h3><div class=ha><div class=chu></div><div class=cd></div></div><footer><button class="xg ch">Xong</button></footer></div></div>'
  document.body.append(o)
  for(let i=1;i<5;i++){const d=document.createElement('div');d.className='ng';d.innerHTML='<div><span></span><small></small><i></i></div><p></p>';d.querySelector('span').textContent=GHE[i];e('.ds').append(d);$c['ng'+i]=d}
  e('.ra').onclick=e('.dd').onclick=()=>H.thoat()
  e('.lu').onclick=()=>{veLuat();tamDung=true;e('.lt').classList.add('co')}
  e('.xg').onclick=()=>{tamDung=false;e('.lt').classList.remove('co');veDau()}
  e('.xep').onclick=()=>{so.xep=1-so.xep;ghi();xepTay();veTay();kt.xi(2400,.9,.09,.06)}
  e('.goi').onclick=goi;e('.bl').onclick=()=>minhBo();e('.dn').onclick=()=>minhDanh()
  e('.bs').onclick=()=>{if(cho==='sam'){noiCau(1+(Math.random()*4|0),'minhSam');coSam(0)}}
  e('.ks').onclick=()=>{if(cho==='sam'){e('.sm').classList.remove('co');cho='sam2';e('.nhac').textContent='Chờ các bạn xem bài'}}
  e('.vn').onclick=()=>vanMoi()
  for(const[t,c]of LUAT_CHU){const p=document.createElement('p'),b=document.createElement('b');b.textContent=t+'. ';p.append(b,c);e('.chu').append(p)}
  cuon(e('.chu'));cuon(e('.cd'));ganTay()
  addEventListener('keydown',x=>{if(!dang||x.target.tagName==='INPUT')return;if(x.code==='Enter'&&cho==='minh'){x.preventDefault();x.stopPropagation();minhDanh()}else if(x.code==='KeyB'&&cho==='minh')minhBo();else if(x.code==='KeyG')goi()},true)
  addEventListener('resize',()=>dang&&veTay())
  bai=taoBaiCanh();H.N.add(bai)
}
// ----- bảng luật và cài đặt riêng của bàn; đổi giữa ván thì ván sau mới tính
const MUC=[['Mức cược mỗi lá',[[1,'1 xu'],[2,'2 xu'],[5,'5 xu']],()=>so.cuoc,v=>so.cuoc=v],
  ['Sảnh A 2 3',[[true,'Được'],[false,'Không']],()=>so.luat.sanhA23,v=>so.luat.sanhA23=v],
  ['Phạt mỗi lá 2 bị chặn, bị thối',[[5,'5 lá'],[10,'10 lá']],()=>so.luat.phat2,v=>so.luat.phat2=v],
  ['Cóng trả',[[15,'15 lá'],[20,'20 lá']],()=>so.luat.cong,v=>so.luat.cong=v],
  ['Tứ quý chặn đôi 2',[[false,'Không'],[true,'Được']],()=>so.luat.tuChanDoi2,v=>so.luat.tuChanDoi2=v],
  ['Báo sâm bị chặn thì đền',[['chia','Mỗi nhà 20 lá'],['chan','Hết cho người chặn']],()=>so.luat.denSam,v=>so.luat.denSam=v]]
const veLuat=()=>{
  const c=e('.cd');c.textContent=''
  for(const[t,ds,lay,dat]of MUC){
    const d=document.createElement('div'),s=document.createElement('span');s.textContent=t;d.append(s)
    for(const[v,n]of ds){const b=document.createElement('button');b.textContent=n;b.classList.toggle('co',lay()===v);b.onclick=()=>{dat(v);ghi();veLuat()};d.append(b)}
    c.append(d)
  }
}
const veDau=()=>{e('.vs').textContent='Ván '+(so.van+1)+', '+so.cuoc+' xu một lá'}

// ===== lời nói: bong bóng cạnh người, tiếng đi qua khung chung =====
const noiCau=(i,loai,cuoi=0,luon=true)=>{
  const t=GHE[i],ds=t&&LOI[t][loai];if(!ds)return
  if(!luon&&(ke<noiCuoi+3.2))return
  noiCuoi=ke;const c=mot(ds),p=$c['ng'+i].querySelector('p');p.textContent=c;p.classList.add('co');const m=p._m=(p._m||0)+1
  H.noi(t,c,cuoi);sau(1.7+c.length*.045,()=>{if(p._m===m)p.classList.remove('co')})
}
let tinM=0
const tin=(chu,g=1.6)=>{const x=e('.tin'),m=++tinM;x.textContent=chu;x.classList.add('co');sau(g,()=>{if(m===tinM)x.classList.remove('co')})}

// ===== vị trí lá bài trong cảnh =====
// hướng lá: đầu lá về phía tren, mặt lá về phía mat
const huong=(tren,mat)=>{const y=mat.clone().normalize(),z=tren.clone().addScaledVector(y,-tren.dot(y)).normalize().negate(),x=V(0,0,0).crossVectors(y,z);return new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z))}
const TREN=V(1,0,0),NGUA=V(-.55,1,0),TO=2.05
// lá thứ j trong n lá trên tay bạn ngồi ghế i: xoè quạt, quay mặt về người cầm
const choTay=(i,j,n)=>{
  const g=H.nguoi(GHE[i]).g,r=g.rotation.y,d=V(Math.sin(r),0,Math.cos(r)),tam=g.position.clone().addScaledVector(d,.41);tam.y+=.915
  const mat=d.clone().negate().add(V(0,.42,0)).normalize(),tr=V(0,1,0).addScaledVector(mat,-mat.y).normalize(),a=(j-(n-1)/2)*Math.min(.17,1.15/Math.max(1,n))
  const q=new T.Quaternion().setFromAxisAngle(mat,-a),t2=tr.clone().applyQuaternion(q)
  return{p:tam.addScaledVector(tr,-.1).addScaledVector(t2,.12).addScaledVector(mat,j*.0016),q:q.multiply(huong(tr,mat))}
}
const xoeTay=(i,g=.25)=>{const t=van.tay[i],n=t.length;t.forEach((l,j)=>{const c=choTay(i,j,n);bai.toi(l,c.p,c.q,{g,cong:0,s:.74})})}
// bộ vừa đánh nằm giữa bàn, bộ cũ dạt sang bên và tối đi
const datBan=(i,ds)=>{
  for(const[l,a]of bai.L.entries())if(a.ban){a.ban=0;a.bo=1;const w=nga(-.5,.5);bai.toi(l,V(BX+.44+nga(-.04,.05),YB+.003+(lop++)*.0006,BZ+nga(-.13,.13)),huong(V(Math.cos(w),0,Math.sin(w)),V(0,1,0)),{g:.3,cong:.02,s:1.2,c:.5})}
  const x=L.xepTheoHang(ds),n=x.length,sp=Math.min(.205,.74/n),w=nga(-.05,.05)
  x.forEach((l,j)=>{
    const a=bai.L[l];a.ban=1
    if(!i){a.p.copy(H.TC((j-(n-1)/2)*.06,-.2,-.55));a.q.copy(huong(V(0,1,0),V(-1,.3,0)));a.s=.7}
    bai.toi(l,V(TAM.x+nga(-.006,.006),TAM.y+.07+j*.0022,TAM.z+(j-(n-1)/2)*sp),huong(V(Math.cos(w),0,Math.sin(w)),NGUA),{g:.36,tre:j*.03,cong:.1,s:TO})
  })
  kt.xi(2600,.8,.09,.12);for(let j=1;j<n;j++)kt.xi(2300+j*90,.9,.05,.05,j*.035);kt.keng(210,.05,.09,.3,'triangle')
}

// ===== tay bài của mình =====
const xepTay=()=>{tay=(so.xep?L.xepTheoBo:L.xepTheoHang)(van.tay[0])}
const coLa=()=>{const h=innerHeight,w=Math.min(92,h*.232);o.style.setProperty('--sw',w+'px');o.style.setProperty('--sh',Math.round(w*1.4-8)+'px');return w}
const veTay=()=>{
  if(!van)return
  const w=coLa(),W=innerWidth,n=tay.length,ben=Math.max(150,W*.178),sp=Math.min(w*.8,(W-ben*2-w)/Math.max(1,n-1)),gi=(n-1)/2
  for(const[l,b]of la)if(!tay.includes(l)){b.remove();la.delete(l)}
  const danhDuoc=cho==='minh'&&van.ban?new Set(L.lietKe(van.tay[0],van.ban.bo,van.luat).flatMap(x=>x.la.map(L.hang))):null
  tay.forEach((l,j)=>{
    let b=la.get(l)
    if(!b){b=document.createElement('div');b.className='la';b.dataset.la=l;b.setAttribute('role','button');b.setAttribute('aria-label',L.TEN_HANG[L.hang(l)]+' '+TEN_CHAT[L.chat(l)]);const c=document.createElement('canvas');veLa(c,l);b.append(c);la.set(l,b);e('.tay').append(b);b.style.transform=`translate(${W/2-w/2}px,${w*1.5}px)`;void b.offsetWidth}
    b.style.zIndex=j;const len=chon.has(l),d=j-gi
    b.style.transform=`translate(${(W/2-w/2+d*sp).toFixed(1)}px,${(26+d*d*.75-(len?w*.36:0)).toFixed(1)}px) rotate(${(d*1.7).toFixed(2)}deg)`
    b.classList.toggle('ch',len);b.classList.toggle('mo',!!danhDuoc&&!danhDuoc.has(L.hang(l)));b.setAttribute('aria-pressed',len)
  })
  veNut()
}
const veNut=()=>{
  const minh=cho==='minh',ds=[...chon],bo=ds.length&&L.nhanBo(ds,van.luat),ok=minh&&L.chanDuoc(bo||null,van.ban&&van.ban.bo,van.luat)
  e('.ph').classList.toggle('co2',minh);e('.gi').classList.toggle('co2',!!van&&van.tay[0].length>0&&van.pha!=='xong')
  e('.dn').disabled=!ok;e('.bl').disabled=!van.ban;e('.goi').disabled=!minh
  e('.gi div').innerHTML='';const b=document.createElement('b');b.textContent=TK.nay().ten;const n=Object.values(noCua()).reduce((a,x)=>a+x,0);e('.gi div').append(b,TK.nay().tien+' xu'+(n?', nợ '+n:''))
}
// chạm để nhô, vuốt ngang để chọn nhiều lá liền một lúc
const ganTay=()=>{
  const t=e('.tay');let keo=null
  const cham=x=>{const n=document.elementFromPoint(x.clientX,x.clientY),b=n&&n.closest&&n.closest('.la');if(!b||keo.qua.has(b))return;keo.qua.add(b);const l=+b.dataset.la
    if(keo.len===null)keo.len=!chon.has(l)
    if(keo.len){if(!chon.size&&keo.qua.size===1)chonKem(l);chon.add(l)}else chon.delete(l)
    goiI=-1;kt.xi(3000,1.2,.04,.05);veTay()}
  t.addEventListener('pointerdown',x=>{if(!van||van.pha==='xong')return;x.stopPropagation();keo={id:x.pointerId,len:null,qua:new Set()};cham(x);try{t.setPointerCapture(x.pointerId)}catch(z){}})
  t.addEventListener('pointermove',x=>{if(keo&&x.pointerId===keo.id)cham(x)})
  for(const n of['pointerup','pointercancel'])t.addEventListener(n,()=>{keo=null})
}
// bàn đang là đôi, ba, sảnh: chạm một lá thì nhấc luôn cả bộ nhỏ nhất có lá ấy
const chonKem=l=>{
  if(cho!=='minh'||!van.ban||van.ban.bo.n<2)return
  const m=L.lietKe(van.tay[0],van.ban.bo,van.luat).filter(x=>x.la.some(a=>L.hang(a)===L.hang(l)))[0]
  if(m)for(const a of m.la)chon.add(L.hang(a)===L.hang(l)&&m.bo.loai==='sanh'?l:a)
  if(m&&m.bo.loai!=='sanh'&&!m.la.includes(l)){chon.delete(m.la[0])}
}
// gợi ý: nước máy thấy hay nhất trước, bấm nữa thì tới các bộ khác
const goi=()=>{
  if(cho!=='minh')return
  if(goiI<0||!goiY.length){
    const ds=L.lietKe(van.tay[0],van.ban&&van.ban.bo,van.luat),hay=chonNuoc(van,0,'tinh',()=>.5),kh=a=>a.map(L.hang).sort().join()
    goiY=ds.map(x=>x.la).sort((a,b)=>b.length-a.length||a[0]-b[0]);if(hay)goiY=[hay,...goiY.filter(a=>kh(a)!==kh(hay))]
  }
  if(!goiY.length){e('.nhac').textContent='Không có bộ nào chặn được';return}
  goiI=(goiI+1)%goiY.length;chon=new Set(goiY[goiI]);kt.keng(880,.03,.12);veTay()
}

// ===== diễn biến một ván =====
const vayNeuThieu=can=>{
  const vi=TK.nay().tien;if(vi>=can)return false
  let ai=1;for(let i=2;i<5;i++)if(so.vi[GHE[i]]>so.vi[GHE[ai]])ai=i
  const n=Math.max(50*so.cuoc,Math.ceil((can-vi)/10)*10);so.vi[GHE[ai]]-=n;const m=noCua();m[GHE[ai]]=(m[GHE[ai]]||0)+n;TK.cong(n);ghi();noiCau(ai,'vay',1);return GHE[ai]+' cho bạn vay '+n+' xu'
}
const vanMoi=()=>{
  hen=[];chon.clear();goiI=-1;lop=0;cho='';for(const x of['.kq','.sm','.tin'])e(x).classList.remove('co');e('.nhac').textContent=''
  for(const b of BAN)if(so.vi[b.ten]<30*so.cuoc)so.vi[b.ten]+=150*so.cuoc // bạn hết xu thì tự về nhà lấy thêm
  const v=vayNeuThieu(10*so.cuoc);if(v)tin(v,2.4)
  const dau=dauVan<0?Math.random()*5|0:dauVan
  van=L.taoVan({tay:L.chiaBai(),dau,luat:so.luat});xepTay();for(const[,b]of la)b.remove();la.clear();veDau()
  // chia: lá bay từ giữa bàn ra từng người, lần lượt theo vòng
  bai.an();const giua=huong(TREN,V(0,-1,0))
  for(const[,a]of bai.L.entries())a.ban=a.bo=0
  for(let j=0;j<10;j++)for(let q=0;q<5;q++){
    const i=(dau+q)%5,l=van.tay[i][j],tre=.25+(j*5+q)*.03;bai.dat(l,V(BX+.05,YB+.02+(50-j*5-q)*.0008,BZ),giua,.9)
    if(i){const c=choTay(i,j,10);bai.toi(l,c.p,c.q,{g:.3,tre,cong:.08,s:.74})}else bai.toi(l,H.TC((j-4.5)*.03,-.27,-.5),huong(V(1,0,0),V(0,-1,0)),{g:.3,tre,cong:.05,s:0})
  }
  for(let j=0;j<17;j++)kt.xi(2500+nga(0,500),.9,.05,.05,.25+j*.09)
  k.gio('Sâm lốc');veNguoi();sau(1.1,()=>{veTay()})
  if(so.van%3===0||dauVan<0)sau(.4,()=>noiCau(1+(Math.random()*4|0),'vao'))
  sau(2.1,()=>{
    if(van.kq){const i=van.kq.thang;tin((i?GHE[i]:'Bạn')+' ăn trắng: '+van.kq.ten+'!',2.6);if(i)noiCau(i,'trang',2);return sau(2.6,ketVan)}
    // chờ báo sâm: mỗi bạn nghĩ một lúc
    cho='sam';dongHo=dongHoTong=GIO_SAM;e('.sm').classList.add('co');e('.nhac').textContent=dau?GHE[dau]+' đánh trước nếu không ai báo':'Bạn đánh trước nếu không ai báo'
    for(let i=1;i<5;i++)if(muonSam(van,i,NETS[i]))sau(nga(2.4,5.5),()=>{if(van.pha==='sam')coSam(i)})
  })
}
const coSam=i=>{
  L.baoSam(van,i);cho='';e('.sm').classList.remove('co');e('.nhac').textContent='';tin((i?GHE[i]:'Bạn')+' báo sâm!',2);kt.keng(660,.12,.5);kt.keng(880,.12,.7,.12);kt.keng(1320,.09,.9,.24);if(i)noiCau(i,'sam',1);else kt.o(3)
  sau(1.6,sangLuot)
}
const veNguoi=()=>{
  if(!van)return
  for(let i=1;i<5;i++){const d=$c['ng'+i],n=van.tay[i].length;d.querySelector('i').textContent=n;d.querySelector('small').textContent=van.sam===i?'báo sâm':van.bo[i]&&van.pha==='danh'?'bỏ':so.vi[GHE[i]]+' xu';d.className='ng'+(van.pha==='danh'&&van.luot===i?' lu':'')+(van.bo[i]?' bo':'')+(n===1&&van.pha==='danh'?' m1':'')}
}
// tới lượt ai: mình thì mở nút, bạn thì nghĩ một lát rồi đánh
const sangLuot=()=>{
  veNguoi()
  if(van.pha==='xong')return ketVan()
  const i=van.luot
  if(!i){
    cho='minh';goiI=-1;const duoc=L.lietKe(van.tay[0],van.ban&&van.ban.bo,van.luat).length>0
    dongHo=dongHoTong=duoc?GIO_LUOT:GIO_CHIU
    const j=L.keTiep(van,0),n=van.ban?!duoc?'Không có bài chặn':'':'Bạn đánh trước'
    e('.nhac').textContent=duoc&&j&&van.sam<0&&van.tay[j].length===1&&(!van.ban||van.ban.bo.loai==='rac')?GHE[j]+' còn một lá: đánh rác thì ra lá to nhất':van.sam>0&&duoc?'Chặn được '+GHE[van.sam]+' là cả làng thoát':n
    chon=new Set([...chon].filter(l=>van.tay[0].includes(l)));kt.keng(740,.04,.16);veTay();return
  }
  cho='';e('.nhac').textContent='';veTay()
  const co=L.lietKe(van.tay[i],van.ban&&van.ban.bo,van.luat).length,ten=GHE[i]
  sau((co?nga(.75,1.45):nga(.5,.85))*(ten===VAN?1.2:ten===HOANG?.8:1),()=>{const m=chonNuoc(van,i,NETS[i]);m?danhRa(i,m):boRa(i)})
}
const danhRa=(i,ds)=>{
  const truoc=van.ban,phat=van.phat.length;L.danh(van,i,ds);const bo=van.ban?van.ban.bo:L.nhanBo(ds,van.luat)
  datBan(i,ds);if(i)xoeTay(i)
  if(i){H.nguoi(GHE[i])._ra=.5}
  const con=van.tay[i].length
  if(van.kq&&van.kq.kieu==='samhut'){const s=van.sam;tin((i?GHE[i]:'Bạn')+' chặn sâm!',2.2);if(i)noiCau(i,'chanSam',2);kt.o(5);sau(2,()=>{if(s)noiCau(s,'hutSam',1)})}
  else if(van.phat.length>phat){tin(truoc.bo.loai==='tu'?'Tứ quý đè tứ quý!':'Tứ quý chặn 2!',1.8);if(i)noiCau(i,'chan2',2);kt.cuoi(2);const b=truoc.ai;if(b)sau(1.9,()=>noiCau(b,'bi2',1))}
  else if(con===1&&van.pha==='danh'){tin((i?GHE[i]:'Bạn')+' báo một!',1.4);kt.keng(1175,.07,.3);kt.keng(1175,.07,.3,.18);if(i)noiCau(i,'mot',0)}
  else if(i&&bo.gt===L.HAI&&bo.loai!=='sanh')noiCau(i,'hai',0,false)
  else if(!i&&bo.n>=4&&Math.random()<.5)noiCau(1+(Math.random()*4|0),'minhThang',1,false)
  veNguoi();if(!i){chon.clear();xepTay()}cho='';veTay()
  sau(van.pha==='xong'?van.kq.kieu==='samhut'?3.4:1.5:.45,sangLuot)
}
const boRa=i=>{
  const cuoi=van.ban&&L.keTiep(van,i)===van.ban.ai;L.boLuot(van,i)
  if(i&&Math.random()<.16)noiCau(i,'bo',0,false);kt.keng(190,.03,.07,0,'triangle')
  // hết vòng: dọn bài trên bàn
  if(cuoi)for(const[l,a]of bai.L.entries())if(a.ban){a.ban=0;const w=nga(-.5,.5);bai.toi(l,V(BX+.44+nga(-.04,.05),YB+.003+(lop++)*.0006,BZ+nga(-.13,.13)),huong(V(Math.cos(w),0,Math.sin(w)),V(0,1,0)),{g:.35,tre:.25,cong:.02,s:1.2,c:.5})}
  veNguoi();cho='';veTay();sau(cuoi?.75:.3,sangLuot)
}
const minhDanh=()=>{if(cho!=='minh')return;const ds=[...chon];if(!ds.length||!L.chanDuoc(L.nhanBo(ds,van.luat),van.ban&&van.ban.bo,van.luat)){e('.nhac').textContent=ds.length?'Bộ này chưa đánh được':'Chạm vào lá bài để chọn';return}e('.nhac').textContent='';danhRa(0,ds)}
const minhBo=()=>{if(cho!=='minh'||!van.ban)return;chon.clear();e('.nhac').textContent='';boRa(0)}
const hetGio=()=>{
  if(cho==='sam'||cho==='sam2'){e('.sm').classList.remove('co');e('.nhac').textContent='';cho='';L.khongAiSam(van);sangLuot();return}
  if(cho!=='minh')return
  if(van.ban)return minhBo()
  tin('Hết giờ, đánh giúp bạn một nước',1.4);danhRa(0,chonNuoc(van,0,'tinh',()=>.5)||[van.tay[0][0]])
}
// ===== hết ván: ngửa bài còn lại, tính xu =====
const ketVan=()=>{
  if(cho==='ket')return
  cho='ket';const{la:tong,ds}=L.tinhTien(van),kq=van.kq,th=kq.thang;dauVan=th;so.van++
  // bài còn trên tay bạn úp mở ra trước mặt
  for(let i=1;i<5;i++){const g=H.nguoi(GHE[i]).g,r=g.rotation.y,t=L.xepTheoHang(van.tay[i]);t.forEach((l,j)=>{const c=V(g.position.x+Math.sin(r)*.62,YB+.02+j*.0012,g.position.z+Math.cos(r)*.62);if(i===2){c.x=BX+.56;c.z+=(j-(t.length-1)/2)*.05}else c.x+=(j-(t.length-1)/2)*.05;bai.toi(l,c,huong(TREN,V(0,1,0)),{g:.45,tre:j*.03,cong:.12,s:.72})})}
  const minh=tong[0]*so.cuoc;let ghiChu='';if(minh<0){const v=vayNeuThieu(-minh);if(v)ghiChu=v+'. '}
  TK.van(minh);for(let i=1;i<5;i++)so.vi[GHE[i]]+=tong[i]*so.cuoc
  // được nhiều thì trả nợ bạn trước
  const m=noCua();for(const t in m)if(m[t]>0&&TK.nay().tien>120){const n=Math.min(m[t],TK.nay().tien-120);m[t]-=n;so.vi[t]+=n;TK.cong(-n);ghiChu+='Bạn trả '+t+' '+n+' xu. '}
  ghi();veNguoi();veTay();for(const[,b]of la)b.classList.remove('mo','ch')
  const ten=tenGhe(th),tieu=kq.kieu==='sam'?ten+' ăn sâm, cả làng đền!':kq.kieu==='samhut'?ten+' chặn được, '+(tenGhe(kq.sam)==='Bạn'?'bạn':tenGhe(kq.sam))+' đền làng':kq.kieu==='trang'?ten+' ăn trắng!':ten+' về nhất!'
  if(minh>0){kt.vo(2);kt.keng(784,.09,.5);kt.keng(988,.09,.5,.12);kt.keng(1319,.1,.9,.24)}else kt.keng(330,.05,.4)
  for(let i=1;i<5;i++){const p=H.nguoi(GHE[i]);if(i===th||tong[i]>0)p.vui=1.8}
  if(th)noiCau(th,'thang',2);else noiCau(1+(Math.random()*4|0),'minhThang',2)
  const te=[1,2,3,4].filter(i=>i!==th&&tong[i]<0);if(te.length)sau(2.4,()=>{const i=mot(te);noiCau(i,van.soLan[i]?'thua':'cong',1)});else if(minh<0)sau(2.4,()=>noiCau(mot([1,2,3,4].filter(i=>i!==th)),'minhThua',1))
  e('.kq h3').textContent=tieu;const ol=e('.kq ol');ol.textContent=''
  ;[0,1,2,3,4].sort((a,b)=>tong[b]-tong[a]).forEach(i=>{
    const li=document.createElement('li'),b=document.createElement('b'),s=document.createElement('span'),x=document.createElement('em'),n=tong[i]*so.cuoc
    b.textContent=i?GHE[i]:TK.nay().ten;const ly=[...new Set(ds.filter(d=>d.tu===i).map(d=>d.vi))],an=[...new Set(ds.filter(d=>d.den===i&&(i!==th||d.vi.includes('2')&&d.vi.includes('chặn'))).map(d=>d.vi))]
    s.textContent=i===th?(kq.kieu==='het'?'hết bài trước':kq.kieu==='samhut'?'chặn sâm':kq.ten||'đánh một mạch'):ly.length?ly.slice(0,3).join(', '):kq.den>=0&&kq.kieu==='het'?'được '+tenGhe(kq.den).replace('Bạn','bạn')+' đền hộ':an.join(', ')
    x.textContent=(n>0?'+':'')+n+' xu';x.classList.toggle('d',n>=0);li.append(b,s,x);ol.append(li)})
  e('.kq p').textContent=ghiChu;e('.kq p').style.display=ghiChu?'':'none'
  sau(1.7,()=>e('.kq').classList.add('co'))
}

// ===== vào bàn, từng khung, rời bàn =====
const P=V(0,0,0)
return{
  // dựng sẵn lúc vào cảnh để ván đầu khỏi khựng
  chuan(h){
    muon(h);if(o)return;dung()
    const thay=bai.visible;bai.visible=true;k.ren.compile(bai,k.cam,D.sc);bai.visible=thay;if(bai.material.map)k.ren.initTexture(bai.material.map)
    const c=document.createElement('canvas');for(let l=0;l<52;l+=13)veLa(c,l)
  },
  get chu(){return H},
  get dang(){return dang},get van(){return van},get cho(){return cho},get so(){return so},
  // cho phép thử: ép bài, ép pha
  thu:{danhRa,boRa,ketVan,coSam,vanMoi,goi,minhDanh,dongHo:x=>{dongHo=x},datTay(i,ds){van.tay[i]=ds;if(!i){xepTay();veTay()}else xoeTay(i,.01);veNguoi()}},
  vao(h){
    muon(h);soBan();if(!o)dung();dang=true;tamDung=false;dauVan=-1;ke=0;noiCuoi=-9;o.classList.add('co');document.body.classList.add('sl');coLa()
    H.cam([BX-1.52,YB+.95,BZ],[BX+.3,YB+.13,BZ],1)
    for(let i=1;i<5;i++){const p=H.nguoi(GHE[i]);p.lam='bai';p.vui=0;p._ra=0}
    e('.lt').classList.remove('co');veDau();van=null;e('.gi').classList.remove('co2');e('.ph').classList.remove('co2');vanMoi()
  },
  ra(){
    if(!dang)return;dang=false;hen=[];van=null;cho='';bai.an();bai.buoc(0);for(const[,b]of la)b.remove();la.clear();o.classList.remove('co');document.body.classList.remove('sl');k.noi('')
    for(const x of['.kq','.lt','.sm','.tin'])e(x).classList.remove('co');for(let i=1;i<5;i++){const p=H.nguoi(GHE[i]);if(p.lam==='bai')p.lam='';p.nghi();p.nhinDi=null;$c['ng'+i].querySelector('p').classList.remove('co')}ghi()
  },
  buoc(dt){
    if(!dang)return
    ke+=dt
    if(!tamDung){
      for(const h of[...hen]){h.t-=dt;if(h.t<=0){hen.splice(hen.indexOf(h),1);h.f();if(!dang)return}}
      if(cho==='sam'||cho==='sam2'||cho==='minh'){
        const truoc=Math.ceil(dongHo);dongHo-=dt*(cho==='sam2'?2.2:1)
        if(cho==='minh'&&dongHo<5&&dongHoTong>6&&Math.ceil(dongHo)!==truoc)kt.keng(980,.03,.06)
        if(cho==='minh'&&dongHoTong>6&&truoc===12&&Math.ceil(dongHo)===11)noiCau(1+(Math.random()*4|0),'cham',1)
        if(dongHo<=0)hetGio()
      }
      if(!dang)return
    }
    const co=cho==='minh'||cho==='sam'||cho==='sam2';e('.tg').classList.toggle('co',co);if(co){e('.tg i').style.width=Math.max(0,dongHo/dongHoTong*100).toFixed(1)+'%';e('.tg').classList.toggle('gap',dongHo<5)}
    bai.buoc(dt)
    // dáng cầm bài, nhìn vào bài mình hoặc người đang đánh; biển tên đi theo đầu
    const lu=van&&van.pha==='danh'?van.luot:-1
    for(let i=1;i<5;i++){
      const p=H.nguoi(GHE[i]),d=$c['ng'+i];if(!van)continue
      if(!(p.vui>0)){
        const het=!van.tay[i].length||van.pha==='xong';p.cui=lu===i?.1:.03
        if(het)p.nghi();else{p.tay(0,-.075,.315,.335);if(p._ra>0)p.tay(1,.06,.2,.5);else p.tay(1,.075,.325,.335)}
        if(p.noiT>0)p.nhinDi=null;else if(lu===i||!lu&&(ke+i*2)%9<6||lu<0)p.nhinDi=het?null:H.W(choTay(i,4,9).p);else if(lu>0)p.nhinDi=H.nguoi(GHE[lu]).cong(p._nh||(p._nh=V(0,0,0)));else p.nhinDi=k.cam.position
      }
      p._ra=Math.max(0,(p._ra||0)-dt)
      p.cong(P);if(i<4)P.y+=.27;else P.y+=.08;P.project(k.cam)
      const w=d.offsetWidth||100,x=Math.max(w/2+8,Math.min(innerWidth-w/2-8,(P.x+1)/2*innerWidth-(i===4?w/2+46:0))),y=Math.max(i===4?112:62,Math.min(innerHeight*.5,(1-P.y)/2*innerHeight-34))
      d.style.transform=`translate(${(x-w/2).toFixed(1)}px,${y.toFixed(1)}px)`
    }
  }}
}
