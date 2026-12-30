// Dựng cả một người liền khối theo tư thế (đứng, bước, ngồi), dùng cho người đi lại nền, người tĩnh trong cảnh và ô xem trước
import * as T from 'three'
import{Gom,kep,dam,mauCua}from'./hinh_nguoi.js'
import{dungThan,dungTay,dungChan,dungHong,dungKhan,dungTui,dungDauDu,VAI,AO,QUAN}from'./quan_ao.js'
const V3=(a)=>new T.Vector3(...a)
// khớp tay hai đốt: vai S, cổ tay W → khuỷu; xa quá tầm thì kéo dài tay cho tới
export const khuyu=(S,W,s,l1=.285,l2=.262)=>{
  const a=V3(S),d=V3(W).sub(a),L=d.length(),k=Math.max(1,L/(l1+l2-.004)),p=l1*k,q=l2*k
  d.multiplyScalar(1/(L||1));const c=kep((p*p+L*L-q*q)/(2*p*L),-1,1),h=p*Math.sqrt(1-c*c),P=new T.Vector3(s*.07,-.4,-.9);P.addScaledVector(d,-P.dot(d)).normalize()
  return a.addScaledVector(d,p*c).addScaledVector(P,h).toArray()
}
export const TI_LE=1.115 // thân của người liền khối cao hơn người có khớp một chút (vai 1,43, giữa đầu 1,71)
// o: mặc gì, dáng gì (xem quan_ao.js) và di:1 đang bước, ngoi:1 ngồi, hd:[[tay trái],[tay phải]]
export const dungNguoi=(g,o,ct=1)=>{
  // o.gon: tay chân ít cạnh hơn, giữ khuôn mặt (đoàn rước đông người trên điện thoại)
  const cc=o.gon?0:ct,ng=o.ngoi,di=o.di,hip=ng?.48:.92,lz=ng?.02:0,B=ng?-.05:0
  const F=(f)=>f===undefined?0:f
  // chân
  if(o.chanBo){// quần ống loe che kín chân (người hoá trang)
    for(const s of[-1,1]){g.kh=s<0?1:2;g.chi([[s*.09,hip,0],[s*.1,.5,.03],[s*.11,.06,.02]],[[0,.085,.09],[.5,.075,.08],[1,.075,.075],[1.2,.09,.09],[1.7,.12,.12],[1.98,.115,.115]],ct>1?12:7,o.chanBo);g.cau([s*.11,.045,.08],.065,o.chanBo,[1,.7,1.5],7)}
    g.kh=0;return
  }
  for(let i=0;i<2;i++){
    const s=i?1:-1,x=s*(o.nu?.08:.083)
    const P=ng?[[x,hip-.01,B+.01],[s*(o.nu?.085:.13),.5,.38],[s*(o.nu?.08:.13),.075,.4]]:di?(i?[[x,hip,-.01],[s*.1,.52,.03],[s*.1,.16,-.3]]:[[x,hip,-.01],[s*.1,.53,.2],[s*.1,.075,.28]]):[[x,hip,-.012],[s*(o.nu?.084:.096),.5,.022],[s*(o.nu?.09:.108),.073,-.022]]
    g.kh=i?2:1;dungChan(g,o,s,P,cc,{phang:!di})
  }
  // xà cạp: quấn từ dưới gối tới cổ chân
  if(o.xa)for(let i=0;i<2;i++){const s=i?1:-1;g.kh=i?2:1;g.chi([[s*.083,hip,-.01],[s*.096,.5,.022],[s*.108,.073,-.022]],ct?[[1.12,.075,.075],[1.14,.08,.08],[1.28,.081,.08],[1.3,.076,.076],[1.45,.072,.072],[1.47,.078,.078],[1.58,.077,.077],[1.6,.071,.071],[1.72,.066,.066],[1.74,.072,.072],[1.84,.07,.07],[1.86,.063,.063],[1.94,.056,.058]]:[[1.12,.076,.076],[1.3,.079,.079],[1.301,.078,.078],[1.5,.077,.077],[1.501,.076,.076],[1.94,.058,.06]],ct>1?12:ct?8:6,t=>(ct?[1.14,1.28,1.47,1.58,1.74,1.84]:[1.301,1.5]).includes(t)?o.xa[1]:o.xa[0])}
  g.kh=0
  const khung=new T.Matrix4().makeScale(1,TI_LE,1).setPosition(0,hip,B);if(ng)khung.multiply(new T.Matrix4().makeRotationX(.07))
  let than
  g.trong(khung,()=>{dungHong(g,o,ct,{ngoi:ng});than=dungThan(g,o,ct);if(o.phuThan)o.phuThan(g,than,ct);dungKhan(g,o,than,ct);if(ct>0)dungTui(g,o,than,ct)})
  // tay
  const vy=hip+.46*TI_LE,hd=o.hd||(ng?[[-.13,.64,.32],[.13,.64,.32]]:di?[[-.22,.93,-.18],[.22,.93,.24]]:[[-(VAI(o)+.035),.82,.03],[VAI(o)+.035,.82,.03]])
  for(let i=0;i<2;i++){
    if(o.boTay&&o.boTay[i])continue
    const s=i?1:-1,S=[s*(VAI(o)-.012),vy-.018,B+lz],W0=V3(hd[i]),E0=V3(khuyu(S,hd[i],s)),W=W0.clone().addScaledVector(W0.clone().sub(E0).normalize(),-.055).toArray()
    g.kh=o.tay?0:i?4:3;dungTay(g,o,[S,khuyu(S,W,s),W],cc,{s,ban:o.nam?{co:1.05,cai:.9}:o.hd?{co:.8,cai:.8}:{co:.3}})
  }
  g.kh=0
  // đầu
  const c=(o.dauTo||1)*1.12,dy=hip+.677*TI_LE+(c-1.12)*.1
  g.trong(new T.Matrix4().makeRotationX(o.cui||0).scale(new T.Vector3(c,c,c)).setPosition(o.lechDau||0,dy,B+(ng?.05:.012)),()=>dungDauDu(g,o,ct))
}

// ===== suy ra bộ đồ từ mô tả ngắn kiểu cũ {ao,quan:'màu',toc,dai,non,k,ngoi,di,hd,tay,coc,xa,chan} =====
const sang=c=>{const m=mauCua(c);return m.r*.3+m.g*.6+m.b*.1}
const bam=t=>{let h=2166136261;for(let i=0;i<t.length;i++)h=Math.imul(h^t.charCodeAt(i),16777619);h^=h>>>13;h=Math.imul(h,0x5bd1e995);return(h^h>>>15)>>>0}
const DA_NAM=['#d29b73','#c98f68','#d9a57e','#bf875f'],DA_NU=['#e0ae88','#e6b792','#d6a07a','#dba680']
export const maySo=t=>{let h=bam(t);return()=>(h=Math.imul(h,48271)>>>0||7,(h>>>8)/16777216)}
// o.do: ghi đè thẳng từng món (kiểu áo, khăn, mũ, lớp phủ ngoài)
export const chonDo=(o,hat='')=>{const r=chonCu(o,hat);if(o.tay)r.nam=1;return o.do?Object.assign(r,o.do):r}
const chonCu=(o,hat)=>{
  const q=maySo([o.ao,o.quan,o.toc,o.dai?1:0,o.non?1:0,hat].join('|'));for(let i=0;i<3;i++)q()
  const lay=a=>a[q()*a.length|0],nu=o.nu??(o.dai?1:0),tre=(o.k||1)<.78,gia=o.toc&&sang(o.toc)>.35,r={...o,nu,mau:o.ao,quan:o.quan,tuoi:tre?0:gia?3:q()<.45?1:2,da:o.da||lay(nu||tre?DA_NU:DA_NAM),mat:q()*2-1,beo:o.beo||(tre?1+q()*.1:.93+q()*.27),cuoi:q()}
  if(tre)r.dauTo=o.dauTo||1.24
  if(o.chan){r.chanBo=o.chan;return r}
  r.kieu=nu?(gia?'bui':tre?lay(['hai','mai','duoi','vai']):lay(['dai','duoi','bui','vai','duoi','xoan'])):gia?lay(['ngan','re','hoi']):lay(['ngan','re','ngan','vuot','cua'])
  if(gia)r.nhan=1
  if(o.tay===1){// người trong đoàn rước, hoá trang: áo trơn để đồ lễ phủ ngoài
    r.ao='tron';r.kieuQuan='lua';r.kieuGiay='vai';r.giay='#2a2622';r.nam=1;r.beo=Math.min(1.06,r.beo);if(nu)r.kieu='bui';if(gia&&!nu)r.rau=q()<.5&&r.toc;return r
  }
  const lanh=q()
  if(tre){r.ao=lay(['phao','len','khoac','hocsinh','hoodie','phao']);r.kieuQuan=lay(['bo','thethao','au']);r.kieuGiay='thethao';if(lanh<.4)r.mu='lentai',r.mauMu=lay(['#d8443a','#3b6fa8','#e8b43c'])}
  else if(gia){r.ao=nu?lay(['bong','nau','len','bong']):lay(['bodoi','khoac','da','nau','bong']);r.kieuQuan=nu?'lua':lay(['au','kaki','nau']);r.kieuGiay=lay(['toong','le','vai']);if(nu&&lanh<.45&&!o.non){r.mu=lay(['mo','van']);r.mauMu=lay(['#17161a','#3a1a28'])}else if(!nu&&lanh<.35)r.mu=lay(['coi','noi','len']),r.mauMu=r.mu==='len'?'#3a3f4a':undefined;if(!nu&&q()<.3)r.rau=o.toc;if(q()<.35)r.kinh=1;if(lanh>.6)r.khan='len',r.mauKhan=lay(['#7a4a34','#5a5f6e','#6d2a2a'])}
  else if(nu){r.ao=lay(['phao','len','mangto','khoac','baba','lencao','da','vay']);r.kieuQuan=['mangto','da','vay'].includes(r.ao)?lay(['legging','bo']):r.ao==='baba'?'lua':lay(['bo','au','legging','vay']);r.kieuGiay=r.ao==='baba'?lay(['toong','le']):lay(['thethao','boot','haigom']);if(r.ao==='vay')r.kieuQuan='tat';if(lanh<.35)r.khan='len',r.mauKhan=lay(['#c8b08a','#8c2f46','#e8e0d0','#3f5a6a'])}
  else{r.ao=lay(['khoac','phao','somi','caro','hoodie','len','bodoi','gile','da']);r.kieuQuan=r.ao==='bodoi'?'kaki':lay(['bo','au','au','bo']);r.kieuGiay=lay(['thethao','da','toong','vai']);if(lanh<.14)r.mu='luoi';else if(lanh<.22)r.mu='len',r.mauMu='#3a3f4a';if(q()<.12)r.kinh=1;if(q()<.25)r.rauLun=1}
  if(r.kieuGiay==='da')r.giay='#2a211c'
  if(r.kieuGiay==='vai')r.giay=r.ao==='bodoi'?undefined:'#3a3632'
  if(sang(o.ao)>.55&&!nu&&!gia&&!tre&&['khoac','phao','bodoi','da'].includes(r.ao))r.ao='somi'
  if(o.non){r.mu='non';if(r.khan==='ran')r.khan=0;if(['dai','xoan'].includes(r.kieu))r.kieu='duoi'}
  return r
}
