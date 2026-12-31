// Tủ đồ: soi nhân vật xoay được, chọn từng món theo loại, đổi màu, ngẫu nhiên, bộ sẵn. Ảnh nhỏ chụp từ chính mẫu 3D.
import * as T from 'three'
import{NV,VONG,CAI_DAT}from'./dang_ky.js'
import{cuon}from'./cuon.js'
import{Gom,KIEU_TOC}from'./hinh_nguoi.js'
import{AO,QUAN,GIAY,MU,KHAN,TUI,VAI,dungThan,dungTay,dungChan,dungHong,dungGiay,dungKhan,dungTui,dungDauDu}from'./quan_ao.js'
import{dungNguoi}from'./dung_nguoi.js'
import{mMin}from'./c3_chung.js'
import{CAM,THU_TU,dungDo}from'./do_cam.js'
import{taoNhanVat,sangMoTa,BO_MAC_DINH}from'./nhan_vat.js'
import{moSo}from'./so_ky_niem.js'
import{duSo}from'./anh_moc.js'
const PI=Math.PI,MT=(x,y,z)=>new T.Matrix4().makeTranslation(x,y,z)

// ===== bảng chọn =====
const DA=['#f0c9a4','#e6b792','#dba67e','#c98f68','#b27a55'],TOC=['#17120f','#2b1c14','#4a2f1e','#7a4a2a','#8d857b','#dcd8d0'],
VAI_MAU=['#b3261e','#e0562f','#e8a92f','#e9d9b4','#f2f0ea','#8fb0c8','#2f5a7a','#1f2f55','#2f6b4f','#5d6b3f','#6b4426','#8a3f5e','#d9789a','#5b3a74','#6f747a','#23262d'],
QUAN_MAU=['#23262d','#33415c','#4d6a92','#8fa3b8','#5b6340','#6b4426','#a08a68','#efe9dc','#f7f4ee','#7a2430','#b3261e','#8f9399'],
GIAY_MAU=['#e9e6df','#23211f','#6a4326','#8e1f2a','#3a5a8a','#e0b34c','#5b6340','#d9789a']
const nam=b=>!b.nu,KHONG={ma:'',ten:'Không'},ds=o=>Object.entries(o).filter(([,x])=>!x.le).map(([ma,x])=>({ma,ten:x.ten||x}))
// món quà của sổ kỷ niệm: đủ cả sổ mới có
const coMon=ma=>ma!=='may_anh'||duSo()
// mỗi loại: danh sách món, trường ghi vào bộ đồ, bảng màu, khoảng soi [cao nhìn, xa]
const LOAI=[
  {ma:'bo',ten:'Bộ sẵn',soi:[.93,4.3]},
  {ma:'dang',ten:'Dáng',soi:[1.5,1.9]},
  {ma:'dau',ten:'Đầu',truong:'mu',mau:'mauMu',bang:VAI_MAU,soi:[1.56,1.55],co:()=>[KHONG,...ds(MU).filter(x=>x.ma!=='ran')]},
  {ma:'mat',ten:'Mặt',soi:[1.62,1.15]},
  {ma:'ao',ten:'Áo',truong:'ao',mau:'mau',bang:VAI_MAU,soi:[1.12,2.5],co:b=>ds(AO).filter(x=>b.nu?!['aodainam','the','vest'].includes(x.ma):!['aodai','vay','baba'].includes(x.ma))},
  {ma:'quan',ten:'Quần',truong:'quan',mau:'mauQuan',bang:QUAN_MAU,soi:[.62,2.7],co:b=>ds(QUAN).filter(x=>b.nu||!['vay','vaydai','tat','legging'].includes(x.ma))},
  {ma:'giay',ten:'Giày dép',truong:'giay',mau:'mauGiay',bang:GIAY_MAU,soi:[.24,1.7],co:b=>ds(GIAY).filter(x=>b.nu||!['caogot','haigom'].includes(x.ma))},
  {ma:'khan',ten:'Phụ kiện',soi:[1.2,2.2]},
  {ma:'cam',ten:'Đồ cầm',truong:'cam',soi:[1.0,3.5],co:()=>[KHONG,...THU_TU.filter(coMon).map(ma=>({ma,ten:CAM[ma].ten}))]}]
const NET=[-.9,-.3,.35,.95]
// bộ sẵn: [nam, nữ]
const BO=[
  ['Đi chúc Tết',{ao:'aodainam',mau:'#8e1f2a',quan:'lua',mauQuan:'#efe9dc',giay:'da',mauGiay:'#2a211c',mu:'xep',mauMu:'#8e1f2a',cam:'tui_qua'},{ao:'aodai',mau:'#c8283c',quan:'lua',mauQuan:'#f7f4ee',giay:'caogot',mauGiay:'#8e1f2a',mu:'',kieu:'dai',cam:'tui_qua'}],
  ['Đi chợ',{ao:'khoac',mau:'#5d6b3f',quan:'bo',mauQuan:'#4d6a92',giay:'thethao',mauGiay:'#e9e6df',mu:'luoi',mauMu:'#1f2f55',tui:'cheo'},{ao:'bong',mau:'#8a3f5e',hoa:'#f0b8c8',quan:'au',mauQuan:'#23262d',giay:'toong',mauGiay:'#e9dfc0',mu:'non',kieu:'duoi',tui:''}],
  ['Ra đồng',{ao:'nau',mau:'#6b4426',quan:'xan',mauQuan:'#4a3a2a',giay:'ung',mauGiay:'#2c3a34',mu:'coi',mauMu:'#5b6340'},{ao:'nau',mau:'#5a3a24',quan:'xan',mauQuan:'#23211f',giay:'dat',mu:'non',kieu:'bui',khan:'ran',mauKhan:'#ece7da'}],
  ['Đêm 30',{ao:'phao',mau:'#1f2f55',quan:'bo',mauQuan:'#23262d',giay:'boot',mauGiay:'#4a3426',mu:'len',mauMu:'#b3261e',khan:'len',mauKhan:'#b3261e',cam:'phao_bong'},{ao:'phao',mau:'#b3261e',quan:'bo',mauQuan:'#33415c',giay:'boot',mauGiay:'#6a4326',mu:'lentai',mauMu:'#e9d9b4',khan:'len',mauKhan:'#e9d9b4',kieu:'dai',cam:'phao_bong'}],
  ['Mưa phùn',{ao:'da',mau:'#6b5a44',quan:'au',mauQuan:'#23262d',giay:'da',mauGiay:'#23211f',khan:'len',mauKhan:'#6f747a',cam:'o'},{ao:'mangto',mau:'#a08a68',quan:'legging',mauQuan:'#23262d',giay:'boot',mauGiay:'#4a3426',khan:'len',mauKhan:'#8e1f2a',kieu:'vai',cam:'o'}],
  ['Bộ đội về làng',{ao:'bodoi',mau:'#5b6340',quan:'kaki',mauQuan:'#5b6340',giay:'vai',mauGiay:'#5b6340',mu:'coi',mauMu:'#5b6340',tui:'lo',mauTui:'#4a5236'},{ao:'bodoi',mau:'#5b6340',quan:'kaki',mauQuan:'#5b6340',giay:'vai',mauGiay:'#5b6340',mu:'coi',mauMu:'#5b6340',kieu:'tet',tui:'lo',mauTui:'#4a5236'}],
  ['Chơi hội',{ao:'the',mau:'#1d2028',quan:'lua',mauQuan:'#f7f4ee',giay:'guoc',mauGiay:'#a8743c',mu:'xep',mauMu:'#1d2446',cam:'o'},{ao:'baba',mau:'#5b3a74',quan:'lua',mauQuan:'#23262d',giay:'guoc',mauGiay:'#a8743c',mu:'van',mauMu:'#17161a',kieu:'bui',khan:'lua',mauKhan:'#e8c26a'}],
  ['Về quê',{ao:'hoodie',mau:'#6f747a',quan:'thethao',mauQuan:'#23262d',giay:'thethao',mauGiay:'#e9e6df',kieu:'re',tui:'lo',mauTui:'#1f2f55',cam:'canh_dao'},{ao:'len',mau:'#e8a92f',quan:'vay',mauQuan:'#6b4426',giay:'thethao',mauGiay:'#f2f0ea',kieu:'xoan',tui:'cheo',mauTui:'#6a4a30',cam:'canh_dao'}]]
const TRONG={mu:'',khan:'',tui:'',kinh:'',cam:'',hoa:'',soc:''}

// ===== giao diện =====
const CSS=`.dangtu>*:not(canvas):not(.tudo):not(.giu):not(style):not(script){visibility:hidden!important}.dangtu #mo,.dangtu #muc{display:none!important}
.tudo{position:fixed;inset:0;z-index:7;display:none;font-family:"Noto Sans",system-ui,sans-serif;color:#fff4dc}.tudo.co{display:block}
.tudo button{font:600 14px "Noto Sans",system-ui,sans-serif;color:#fff4dc;background:none;border:0;padding:0;cursor:pointer}
.tudo .xem{position:absolute;inset:0;touch-action:none;cursor:grab}
.tudo .bang{position:absolute;left:0;top:0;bottom:0;width:min(60%,520px);display:grid;grid-template:minmax(0,1fr)/auto minmax(0,1fr);background:linear-gradient(90deg,#2a100bf5 82%,#2a100b00);padding:10px 22px max(10px,var(--nh,0px)) var(--t)}
.tudo .cot{display:flex;flex-direction:column;gap:3px;padding-right:9px;border-right:1px solid #e0b26444;overflow:auto;scrollbar-width:none}
.tudo .cot button{min-height:44px;flex:none;padding:0 13px;text-align:left;border-radius:10px;color:#eed9b4;white-space:nowrap}.tudo .cot button.co{background:#a8281d;color:#fff}
.tudo .phai{min-width:0;min-height:0;display:flex;flex-direction:column;gap:7px;padding-left:10px}
.tudo .luoi{flex:1;min-height:0;overflow:auto;display:grid;grid-template-columns:repeat(auto-fill,minmax(82px,1fr));gap:7px;align-content:start;grid-auto-rows:max-content;scrollbar-width:none;padding:1px 1px 14px}
.tudo .luoi h3{grid-column:1/-1;margin:3px 0 -2px;font:600 13px "Noto Sans",system-ui,sans-serif;color:#ffd98a}
.tudo .o{border:1.5px solid #e0b26433;border-radius:11px;background:#47241a;overflow:hidden;display:flex;flex-direction:column;align-items:stretch;min-height:98px}.tudo .o canvas{position:static;width:100%;height:auto;aspect-ratio:1/.86;display:block;flex:none}.tudo .o span{flex:1 0 auto;display:grid;place-items:center;font-size:12.5px;font-weight:600;line-height:1.25;padding:4px 3px 6px;text-align:center;color:#fff4dc;background:#331509}.tudo .o.co span{background:#5e1a10}.tudo .o.co{border-color:#ffd98a;background:#7d2a1c;box-shadow:0 0 0 1px #ffd98a}
.tudo .mau{display:flex;gap:7px;overflow:auto;scrollbar-width:none;padding:3px 2px;flex:none}.tudo .mau button{flex:none;width:32px;height:32px;border-radius:50%;border:2px solid #0006;box-shadow:inset 0 0 0 1px #fff3}.tudo .mau button.co{border-color:#ffd98a;box-shadow:0 0 0 2px #ffd98a}
.tudo .chinh{position:absolute;right:var(--p);bottom:calc(var(--d) + var(--nb,0px));display:flex;gap:8px}.tudo .chinh button,.tudo .gioi button{min-height:46px;padding:0 17px;border-radius:24px;background:var(--then);border:1.5px solid #e0b26499;box-shadow:0 2px 8px #0007;font-size:15px}.tudo .chinh .xong{background:linear-gradient(#dc4030,#a81e17);border-color:#ffd98a;color:#fff}
.tudo .gioi{position:absolute;right:var(--p);top:12px;display:flex}.tudo .gioi button{min-height:44px;border-radius:22px 0 0 22px}.tudo .gioi button+button{border-radius:0 22px 22px 0;border-left:0}.tudo .gioi button.co{background:#a8281d;color:#fff}
@media(max-width:700px){.tudo .cot button{padding:0 9px;font-size:13px}}`
let k=null,hop=null,SC=null,cam=null,nv=null,bo=null,loai='bo',mo=false,xoay=.35,xoayD=.35,soi=null,cu=null,truoc=0,hang=[],keo=null,nenCu=null
const kho=new Map(),oDat=()=>Object.fromEntries(['.cot','.luoi','.mau','.xem'].map(t=>[t.slice(1),hop.querySelector(t)]))

// dựng khung giao diện một lần
const dungHop=()=>{
  if(hop)return;const s=document.createElement('style');s.textContent=CSS;document.head.append(s);hop=document.createElement('div');hop.className='tudo'
  hop.innerHTML=`<div class=xem></div><div class=bang><div class=cot>${LOAI.map(l=>`<button data-l=${l.ma}>${l.ten}</button>`).join('')}<button data-l=kyniem>Kỷ niệm</button></div><div class=phai><div class=luoi></div><div class=mau></div></div></div><div class=gioi><button data-g=0>Nam</button><button data-g=1>Nữ</button></div><div class=chinh><button class=ngau>Ngẫu nhiên</button><button class=xong>Xong</button></div>`
  ;(document.getElementById('mo')?.parentElement||document.body).append(hop);const o=oDat();cuon(o.cot);cuon(o.luoi)
  o.cot.onclick=e=>{const b=e.target.closest('button');if(b&&b.dataset.l==='kyniem')moSo();else if(b){loai=b.dataset.l;ve()}}
  hop.querySelector('.gioi').onclick=e=>{const b=e.target.closest('button');if(b)doiGioi(+b.dataset.g)}
  hop.querySelector('.ngau').onclick=()=>{mac(ngauNhien());ve()};hop.querySelector('.xong').onclick=()=>dongTuDo()
  // vuốt ngang để xoay người
  o.xem.onpointerdown=e=>{keo={id:e.pointerId,x:e.clientX};try{o.xem.setPointerCapture(e.pointerId)}catch(z){}};o.xem.onpointermove=e=>{if(keo&&keo.id===e.pointerId){xoayD+=(e.clientX-keo.x)*.011;keo.x=e.clientX}};o.xem.onpointerup=o.xem.onpointercancel=()=>{keo=null}
  for(const t of['pointerdown','pointermove','pointerup','touchstart','touchmove','wheel'])hop.addEventListener(t,e=>e.stopPropagation(),{passive:true})
  // danh sách màu vuốt ngang
  let q=null;o.mau.style.touchAction='none';o.mau.addEventListener('pointerdown',e=>{q={x:e.clientX,g:e.clientX}});o.mau.addEventListener('pointermove',e=>{if(q){o.mau.scrollLeft-=e.clientX-q.x;q.x=e.clientX}});for(const t of['pointerup','pointercancel','pointerleave'])o.mau.addEventListener(t,()=>{q=null})
}
// phòng soi: nền tối ấm, sàn tròn, đèn riêng
const dungPhong=()=>{
  if(SC)return;SC=new T.Scene();SC.add(new T.HemisphereLight('#fff1dc','#6b4a3a',1.7));const d=new T.DirectionalLight('#fff0d8',2.5);d.position.set(1.6,3,2.6);SC.add(d);const d2=new T.DirectionalLight('#8fb4ff',.9);d2.position.set(-2.5,2,-2);SC.add(d2)
  const san=new T.Mesh(new T.CircleGeometry(.95,48).rotateX(-PI/2),new T.MeshStandardMaterial({color:'#7d2a1c',roughness:.7}));const vien=new T.Mesh(new T.RingGeometry(.93,.97,48).rotateX(-PI/2),new T.MeshBasicMaterial({color:'#e0b264'}));vien.position.y=.002;san.position.y=-.002;SC.add(san,vien);SC.userData.san=[san,vien]
  cam=new T.PerspectiveCamera(30,2,.05,40)
}

// ===== ảnh nhỏ =====
const luoi=f=>{const g=new Gom();f(g);return new T.Mesh(g.khuon(),mMin)}
// dựng riêng một món để chụp; trả [vật, khoảng nhìn, tâm cao, góc quay]
const dungMon=(l,ma)=>{
  const b={...bo},o=x=>({...sangMoTa({...b,...x}),tuoi:1}),dau=(x)=>luoi(g=>dungDauDu(g,o(x),2)),than=(x)=>luoi(g=>{const m=o(x),t=dungThan(g,m,2);dungKhan(g,m,t,2);dungTui(g,m,t,2);const v=VAI(m)-.012;for(const s of[-1,1])dungTay(g,m,[[s*v,.443,0],[s*(v+.025),.17,-.015],[s*(v+.03),-.08,.03]],2,{s,khongBan:1})})
  if(l==='bo'){const[,a,n]=BO[ma],m=o({...TRONG,...(b.nu?n:a)});return[luoi(g=>dungNguoi(g,m,1)),2.05,.92,.35]}
  if(l==='dau')return[dau({mu:ma}),.44,.02,.5];if(l==='toc')return[dau({mu:'',kieu:ma}),.4,-.02,.6];if(l==='kinh')return[dau({mu:'',kinh:ma}),.32,0,.4];if(l==='rau')return[dau({mu:'',rau:ma==='ria'?1:0,rauLun:ma==='lun'?1:0}),.27,-.03,.3];if(l==='net')return[dau({mu:'',mat:NET[ma]}),.29,-.01,.2]
  if(l==='ao'){const dai=AO[ma].ta||AO[ma].xoe||0;return[than({ao:ma,khan:'',tui:''}),dai<-.4?1.28:dai?1.02:.84,dai<-.4?-.08:dai?.04:.18,.4]}
  if(l==='quan')return[luoi(g=>{const m=o({quan:ma});dungHong(g,m,2);for(const s of[-1,1])dungChan(g,m,s,[[s*.083,0,-.012],[s*.1,-.42,.022],[s*.115,-.847,-.022]],2,{khongGiay:1})}),1.08,-.44,.45]
  if(l==='giay')return[luoi(g=>{const m=o({giay:ma,mauGiay:mauGiayCua(ma)});for(const s of[-1,1])g.trong(MT(s*.075,0,s*.03),()=>dungGiay(g,m,s,2))}),.4,-.0,.9]
  if(l==='khan')return[than({khan:ma,tui:''}),.6,.36,.3];if(l==='tui')return[than({tui:ma,khan:''}),.85,.18,ma==='lo'?2.6:-.6]
  if(l==='cam'){const n=dungDo(ma);n.updateMatrixWorld(true);const h=new T.Box3();n.traverse(x=>{if(x.isMesh&&!x.material.isShaderMaterial&&x.visible){h.expandByObject(x)}});const c=h.getCenter(new T.Vector3()),s=h.getSize(new T.Vector3());n.position.set(-c.x,-c.y,-c.z);const v=new T.Group();v.add(n);if(ma==='den_pin')v.rotation.y=-1.1;return[v,Math.max(s.x,s.y,s.z)*(ma==='den_pin'?1.15:1.12),0,ma==='dien_thoai'?PI+.35:.5]}
}
// màu hợp nhất của từng loại giày; món đang đi thì giữ màu người chơi chọn
const MAU_GIAY={da:'#2a211c',thethao:'#e9e6df',vai:'#5b6340',ung:'#2c3a34',toong:'#e9dfc0',le:'#3a5a8a',guoc:'#a8743c',caogot:'#8e1f2a',boot:'#4a3426',haigom:'#6a2430',dat:'#e9e6df'},mauGiayCua=ma=>bo.giay===ma?bo.mauGiay:MAU_GIAY[ma]
const KHOA_MAU={dau:'mauMu',toc:'toc',ao:'mau',quan:'mauQuan',giay:'mauGiay',khan:'mauKhan',tui:'mauTui'}
// ảnh nhỏ phụ thuộc giới, màu món và màu da, tóc
const khoaAnh=(l,ma)=>[l,ma,bo.nu?1:0,l==='giay'?mauGiayCua(ma):bo[KHOA_MAU[l]]||'',bo.da,['bo','dau','kinh','rau','net','toc'].includes(l)?bo.kieu+bo.toc+(bo.mat||0):''].join('|')
const chupMon=(cv,l,ma)=>{
  const R=k.ren,kh=khoaAnh(l,ma);let a=kho.get(kh)
  if(!a){const[v,cao,tam,ry]=dungMon(l,ma),W=176,H=152,c=cam.clone();c.clearViewOffset();c.fov=22;c.aspect=W/H;const x=cao/2/Math.tan(11*PI/180);c.position.set(Math.sin(0)*x,tam+x*.1,x);c.lookAt(0,tam,0);c.updateProjectionMatrix();const an=nv&&nv.nhom.visible;v.rotation.y+=l==='tui'?ry:-ry;const nhom=new T.Group();nhom.add(v);SC.add(nhom);if(nv)nv.nhom.visible=false;for(const s of SC.userData.san)s.visible=false
    const pr=R.getPixelRatio(),z=R.getSize(new T.Vector2()),w=W/pr,h=H/pr;R.setClearColor('#5a3022',1);R.setScissorTest(true);R.setViewport(0,z.y-h,w,h);R.setScissor(0,z.y-h,w,h);R.clear();R.render(SC,c);R.setScissorTest(false);R.setViewport(0,0,z.x,z.y)
    a=document.createElement('canvas');a.width=W;a.height=H;const x2=a.getContext('2d');x2.drawImage(R.domElement,0,0,W,H,0,0,W,H);if(ma==='phao_bong'){x2.strokeStyle='#ffd98a';x2.lineWidth=2.5;for(let i=0;i<16;i++){const q=i*PI/8,r=12+(i%3)*7;x2.beginPath();x2.moveTo(88+5*Math.cos(q),44+5*Math.sin(q));x2.lineTo(88+r*1.5*Math.cos(q),44+r*1.5*Math.sin(q));x2.stroke()}}kho.set(kh,a);if(kho.size>260)kho.delete(kho.keys().next().value)
    SC.remove(nhom);nhom.traverse(m=>{if(m.geometry)m.geometry.dispose()});if(nv)nv.nhom.visible=an;for(const s of SC.userData.san)s.visible=true}
  cv.width=a.width;cv.height=a.height;cv.getContext('2d').drawImage(a,0,0)
}

// ===== chọn món =====
const mac=x=>{bo={...bo,...x};nv.mac(bo)}
// đổi giới: món nào không hợp thì thay món gần nhất
const doiGioi=g=>{if(!!bo.nu===!!g)return;const x={nu:g,kieu:g?'dai':'ngan',rau:0,rauLun:0};bo.nu=g;const hop_=t=>LOAI.find(l=>l.ma===t).co(bo).some(i=>i.ma===bo[t]);if(!hop_('ao'))x.ao=g?'aodai':'aodainam';if(!hop_('quan'))x.quan='bo';if(!hop_('giay'))x.giay=g?'haigom':'da';mac(x);ve()}
const lay=a=>a[Math.random()*a.length|0]
const ngauNhien=()=>{const g=bo.nu,L=t=>LOAI.find(l=>l.ma===t),ao=lay(L('ao').co(bo)).ma,ta=!!AO[ao].ta;return{...TRONG,ao,mau:lay(VAI_MAU),phu:'',quan:ta?'lua':ao==='vay'?'tat':lay(L('quan').co(bo).filter(x=>x.ma!=='tat')).ma,mauQuan:ta?lay(['#efe9dc','#f7f4ee','#23262d']):lay(QUAN_MAU),giay:lay(L('giay').co(bo).filter(x=>x.ma!=='dat')).ma,mauGiay:lay(GIAY_MAU),mu:Math.random()<.45?lay(L('dau').co(bo)).ma:'',mauMu:lay(VAI_MAU),khan:Math.random()<.4?lay(['len','lua','ran']):'',mauKhan:lay(VAI_MAU),tui:Math.random()<.25?lay(['cheo','lo']):'',kinh:Math.random()<.2?lay(['ram','tron']):'',kieu:lay(g?['bui','duoi','dai','vai','mai','xoan','tet']:['ngan','re','vuot','cua','xoan']),cam:Math.random()<.5?lay(THU_TU.filter(x=>!['thuoc','bat_lua'].includes(x)&&coMon(x))):''}}
// các nhóm món của loại đang mở: {l: kiểu ảnh, tieu, muc, chon(ma), dang(ma), mau, bang}
const nhomMuc=()=>{
  const L=LOAI.find(l=>l.ma===loai),t=(truong)=>({chon:ma=>mac({[truong]:ma}),dang:ma=>(bo[truong]||'')===ma})
  if(loai==='bo')return[{l:'bo',muc:BO.map((b,i)=>({ma:i,ten:b[0]})),chon:i=>mac({...TRONG,phu:'',kieu:bo.nu?bo.kieu:bo.kieu,...BO[i][bo.nu?2:1]}),dang:i=>{const b=BO[i][bo.nu?2:1];return Object.keys(b).every(q=>bo[q]===b[q])}}]
  if(loai==='dang')return[{l:'toc',tieu:'Kiểu tóc',muc:(bo.nu?['bui','duoi','dai','vai','mai','xoan','tet','hai']:['ngan','re','vuot','cua','xoan','hoi']).map(ma=>({ma,ten:KIEU_TOC[ma]})),...t('kieu'),mau:[['toc',TOC],['da',DA]]}]
  if(loai==='mat')return[{l:'net',tieu:'Nét mặt',muc:NET.map((_,i)=>({ma:i,ten:'Kiểu '+(i+1)})),chon:i=>mac({mat:NET[i]}),dang:i=>Math.abs((bo.mat||0)-NET[i])<.2},{l:'kinh',tieu:'Kính',muc:[KHONG,{ma:'tron',ten:'Kính cận'},{ma:'ram',ten:'Kính râm'}],...t('kinh')},...(bo.nu?[]:[{l:'rau',tieu:'Râu',muc:[KHONG,{ma:'ria',ten:'Ria mép'},{ma:'lun',ten:'Lún phún'}],chon:ma=>mac({rau:ma==='ria'?1:0,rauLun:ma==='lun'?1:0}),dang:ma=>(bo.rau?'ria':bo.rauLun?'lun':'')===ma}])]
  if(loai==='khan')return[{l:'khan',tieu:'Khăn',muc:[KHONG,...ds(KHAN)],...t('khan'),mau:[['mauKhan',VAI_MAU]]},{l:'tui',tieu:'Túi',muc:[KHONG,...ds(TUI).filter(x=>x.ma!=='lan')],...t('tui')}]
  return[{l:loai,muc:L.co(bo),...t(L.truong),...(loai==='giay'?{chon:ma=>mac({giay:ma,mauGiay:mauGiayCua(ma)})}:{}),mau:L.mau?[[L.mau,L.bang]]:null}]
}
// vẽ lại cột loại, lưới món, hàng màu
const ve=()=>{
  const o=oDat(),N=nhomMuc();for(const b of o.cot.children)b.classList.toggle('co',b.dataset.l===loai);for(const b of hop.querySelectorAll('.gioi button'))b.classList.toggle('co',+b.dataset.g===(bo.nu?1:0))
  hang=[];const giuCuon=o.luoi.dataset.l===loai?o.luoi.scrollTop:0;o.luoi.dataset.l=loai;o.luoi.textContent=''
  for(const n of N){if(n.tieu){const h=document.createElement('h3');h.textContent=n.tieu;o.luoi.append(h)}
    for(const m of n.muc){const b=document.createElement('button'),c=document.createElement('canvas'),s=document.createElement('span');b.className='o'+(n.dang(m.ma)?' co':'');s.textContent=m.ten;c.width=176;c.height=152;b.append(c,s);b.onclick=()=>{n.chon(m.ma);ve()};o.luoi.append(b);if(m.ma===''){const x=c.getContext('2d');x.strokeStyle='#e0b26488';x.lineWidth=5;x.beginPath();x.arc(88,76,30,0,7);x.moveTo(67,97);x.lineTo(109,55);x.stroke()}else{const a=kho.get(khoaAnh(n.l,m.ma));if(a)c.getContext('2d').drawImage(a,0,0);else hang.push([c,n.l,m.ma])}}}
  o.luoi.scrollTop=giuCuon;o.mau.textContent='';for(const n of N)for(const[tr,bang]of n.mau||[]){for(const m of bang){const b=document.createElement('button');b.style.background=m;b.setAttribute('aria-label','Màu '+m);b.className=bo[tr]===m?'co':'';b.onclick=()=>{mac({[tr]:m,...(tr==='mau'?{phu:''}:{})});ve()};o.mau.append(b)}if(n.mau.length>1&&tr==='toc'){const x=document.createElement('i');x.style.cssText='flex:none;width:1px;background:#e0b26466;margin:2px 4px';o.mau.append(x)}}
  o.mau.style.display=o.mau.children.length?'':'none'
}

// ===== vòng vẽ khi tủ đang mở =====
const vong=()=>{
  if(!mo)return;requestAnimationFrame(vong);const b=performance.now(),dt=Math.min(.05,(b-truoc)/1000);truoc=b
  const R=k.ren,z=R.getSize(new T.Vector2());R.setRenderTarget(null);const tm=performance.now();while(hang.length&&performance.now()-tm<14){const[c,l,ma]=hang.shift();if(c.isConnected)chupMon(c,l,ma)}
  const L=LOAI.find(l=>l.ma===loai).soi,e=1-Math.exp(-6*dt);soi=soi||[...L];soi[0]+=(L[0]-soi[0])*e;soi[1]+=(L[1]-soi[1])*e;xoay+=(xoayD-xoay)*(1-Math.exp(-14*dt))
  nv.dat(0,0,0,PI-xoay*-1);nv.buoc(dt,{v:0})
  const bang=hop.querySelector('.bang').offsetWidth,lech=(bang-14)/2;cam.aspect=z.x/z.y;cam.fov=30;const tl=z.y<420?1:1.08;cam.position.set(0,soi[0]+soi[1]*.07,soi[1]*tl);cam.lookAt(0,soi[0],0);cam.setViewOffset(z.x,z.y,-lech,0,z.x,z.y);cam.updateProjectionMatrix()
  R.setClearColor('#33160f',1);R.setViewport(0,0,z.x,z.y);R.clear();R.render(SC,cam)
}
const phim=e=>{if(!mo)return;e.stopPropagation();if(e.key==='Escape')dongTuDo()}
// mở tủ; xong(bo) gọi khi đóng
let xongF=null
export const moTuDo=xong=>{
  if(mo||!k)return;dungHop();dungPhong();xongF=xong||null;bo={...BO_MAC_DINH,...(NV.v?NV.v.layBo():{})};if(!nv){nv=taoNhanVat({sc:SC,DT:k.DT,k:null,phu:true});nv.hien(true)}nv.mac(bo);mo=true;soi=null;xoay=xoayD=.35;cu=window.LANG&&window.LANG.nhanh;if(window.LANG)window.LANG.nhanh=true;nenCu=[k.ren.getClearColor(new T.Color()),k.ren.getClearAlpha(),k.ren.autoClear];k.ren.autoClear=true
  hop.classList.add('co');hop.parentElement.classList.add('dangtu');ve();truoc=performance.now();addEventListener('keydown',phim,true);requestAnimationFrame(vong)}
export const dongTuDo=()=>{if(!mo)return;mo=false;hop.classList.remove('co');hop.parentElement.classList.remove('dangtu');removeEventListener('keydown',phim,true);if(window.LANG)window.LANG.nhanh=cu;k.ren.setClearColor(nenCu[0],nenCu[1]);k.ren.autoClear=nenCu[2];if(NV.v){NV.v.mac(bo)}if(xongF)xongF(bo)}
// hình cái móc áo cho vòng tùy chọn
const veMoc=(c,w)=>{c.save();c.translate(w/2,w/2);c.scale(w/64,w/64);c.strokeStyle='#ffe3b0';c.lineWidth=4;c.lineCap=c.lineJoin='round';c.beginPath();c.arc(0,-15,5.5,PI,PI*.5);c.lineTo(0,-6);c.lineTo(24,10);c.quadraticCurveTo(27,15,21,15);c.lineTo(-21,15);c.quadraticCurveTo(-27,15,-24,10);c.lineTo(0,-6);c.stroke();c.restore()}
// hình món đồ cầm cho vòng tùy chọn: chụp từ mẫu thật
const veDo=ma=>(c,w)=>{if(!k)return;dungPhong();const cuBo=bo;bo=bo||{...BO_MAC_DINH};const m=[k.ren.getClearColor(new T.Color()),k.ren.getClearAlpha(),k.ren.autoClear];const t=document.createElement('canvas');chupMon(t,'cam',ma);k.ren.setClearColor(m[0],m[1]);bo=cuBo;c.save();c.beginPath();c.arc(w/2,w/2,w*.46,0,7);c.clip();c.drawImage(t,12,0,152,152,w*.04,w*.04,w*.92,w*.92);c.restore()}
// nối vào khung: vòng tùy chọn, cài đặt, nút ở màn đầu
export const noiTuDo=k_=>{k=k_;if(VONG.some(v=>v.ma==='tu_do'))return
  VONG.push({ma:'tu_do',ten:'Tủ đồ',nhom:'khac',hinh:veMoc,lam:()=>moTuDo()});for(const ma of THU_TU)VONG.push({ma,ten:CAM[ma].ten,nhom:'cam',hinh:veDo(ma),an:()=>!coMon(ma),co:()=>!!NV.v,lam:()=>NV.v.cam(NV.v.dangCam()===ma?null:ma)})
  // chụp sẵn hình đồ cầm lúc còn ở màn đầu, mỗi khung một món
  let i=0;const san=()=>{if(i>=THU_TU.length||document.body.classList.contains('choi'))return;if(!mo){const t=document.createElement('canvas');t.width=t.height=8;veDo(THU_TU[i++])(t.getContext('2d'),8)}setTimeout(san,120)};setTimeout(san,2500)
  CAI_DAT.push({ma:'tu_do',ten:'Tủ đồ',mo:()=>moTuDo()});const b=document.getElementById('tudo');if(b){const s=document.createElement('style');s.textContent='#tudo{font:600 17px "Noto Sans",system-ui,sans-serif;color:#fff4dc;background:var(--then);border:1.5px solid #e0b26499;box-shadow:0 2px 8px #0007;border-radius:27px;min-height:54px;padding:0 22px;cursor:pointer}@media(max-height:480px){#tudo{min-height:46px}}';document.head.append(s);b.disabled=false;b.onclick=()=>moTuDo()}}
