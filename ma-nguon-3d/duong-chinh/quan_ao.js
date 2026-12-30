// Quần áo, giày dép, mũ khăn: mỗi món là một hàm đổ khối vào Gom. Thân tính từ hông (y=0), vai y=.455, chân cổ y=.545, giữa đầu y=.71
import * as T from 'three'
import{Gom,kep,muot,mauCua,pha,dam,duongMuot,dungDau,dungToc,dungBanTay,dangDau,ngoai,ngang}from'./hinh_nguoi.js'
const PI=Math.PI,M4=()=>new T.Matrix4()
export const VAI=o=>(o.nu?.147:o.tuoi===0?.144:.174)*(1+((o.beo||1)-1)*.45)

// ===== bảng áo: dày (độ rộng ngoài da), ve: kiểu cổ, dai: gấu áo so với hông, tay: kiểu tay áo =====
export const AO={
  somi:{ten:'Sơ mi',day:.007,co:'la',dai:-.115,tay:'mangset',khuy:1},
  caro:{ten:'Sơ mi kẻ',day:.009,co:'la',dai:-.12,tay:'mangset',khuy:1,ke:1},
  khoac:{ten:'Áo khoác gió',day:.018,co:'dung',dai:-.105,tay:'bo',khoa:1,bo:1,tui:'cheo'},
  phao:{ten:'Áo phao',day:.034,co:'cao',dai:-.115,tay:'phao',khoa:1,phao:1,tui:'cheo'},
  phaodai:{ten:'Áo phao dài',day:.034,co:'cao',dai:-.1,xoe:-.36,tay:'phao',khoa:1,phao:1},
  len:{ten:'Áo len',day:.013,co:'tron',dai:-.1,tay:'bo',bo:1,len:1},
  lencao:{ten:'Áo len cổ lọ',day:.012,co:'lo',dai:-.1,tay:'bo',bo:1,len:1},
  gile:{ten:'Gi lê len',day:.012,co:'tim',dai:-.08,tay:'mangset',bo:1,len:1,trongAo:'#eef0ee',tayAo:'#eef0ee'},
  bong:{ten:'Áo bông trần',day:.026,co:'thap',dai:-.13,tay:'rong',tran:1,nut:1},
  mangto:{ten:'Măng tô',day:.018,co:'ve',dai:-.1,xoe:-.4,tay:'thang',khuy2:1,dai_lung:1},
  da:{ten:'Áo khoác dạ',day:.021,co:'long',dai:-.1,xoe:-.26,tay:'thang',khuy2:1},
  bodoi:{ten:'Áo bộ đội cũ',day:.012,co:'la',dai:-.14,tay:'thang',khuy:1,tui:'bon'},
  nau:{ten:'Áo nâu',day:.011,co:'thap',dai:-.17,tay:'rong',nut:1,tui:'hai'},
  baba:{ten:'Áo bà ba',day:.009,co:'tim2',dai:-.17,tay:'rong',khuy:1,tui:'hai'},
  the:{ten:'Áo the',day:.012,co:'dungtet',dai:-.1,ta:-.5,tay:'rong',cheo:1},
  aodai:{ten:'Áo dài',day:.004,co:'dungtet',dai:-.1,ta:-.74,tay:'om',cheo:1},
  aodainam:{ten:'Áo dài nam',day:.009,co:'dungtet',dai:-.1,ta:-.47,tay:'thang',cheo:1},
  hocsinh:{ten:'Đồng phục',day:.016,co:'dung',dai:-.1,tay:'bo',khoa:1,bo:1,haiMau:1},
  vest:{ten:'Com lê',day:.013,co:'ve',dai:-.15,tay:'thang',khuy1:1,tui:'nap',cavat:1},
  hoodie:{ten:'Áo mũ',day:.018,co:'mu',dai:-.1,tay:'bo',bo:1,tui:'bung'},
  vay:{ten:'Váy liền',day:.007,co:'tron',dai:-.08,xoe:-.46,tay:'bo'},
  le:{ten:'Áo lụa nẹp',day:.012,co:'dung',dai:-.1,tay:'le',le:1},
  tron:{ten:'Áo trơn',day:.009,co:'tron',dai:-.1,tay:'thang'}}

// dáng thân người: nửa rộng, nửa sâu trước, sau theo độ cao
const dangThan=o=>{
  const nu=o.nu?1:0,tre=o.tuoi===0?1:0,b=(o.beo||1)-1,gia=o.tuoi===3?1:0
  const a=duongMuot([[-.2,nu?.178:.18],[-.14,nu?.176:.176],[-.04,nu?.17:.165],[.05,nu?.14:.15],[.12,nu?.129:.146],[.2,nu?.133:.148],[.29,nu?.142:.161],[.37,nu?.146:.17],[.42,nu?.153:.18],[.448,nu?.155:.185],[.47,nu?.15:.18],[.487,nu?.132:.158],[.5,nu?.104:.124],[.511,nu?.082:.094],[.524,nu?.067:.074],[.545,.057]])
  const f=duongMuot([[-.14,.108],[-.04,.106],[.05,nu?.09:.096],[.12,nu?.086:.096],[.2,nu?.098:.1],[.29,nu?.121:.11],[.34,nu?.113:.114],[.4,nu?.098:.103],[.448,.086],[.474,.077],[.495,.067],[.52,.058],[.545,.052]])
  const s=duongMuot([[-.2,nu?.13:.126],[-.14,nu?.131:.127],[-.04,nu?.129:.12],[.05,.093],[.12,.084],[.2,.09],[.29,.1],[.37,.104],[.42,.099],[.448,.092],[.474,.083],[.497,.07],[.52,.059],[.545,.05]])
  const bung=y=>Math.exp(-(((y-.1)/.13)**2)),to=y=>muot(.52,.42,y)
  return{
    a:y=>(a(y)*(1-tre*.03)+b*(.085+.05*bung(y))*to(y)),
    f:y=>f(y)*(tre?.98:1)+b*(.06+.16*bung(y))*to(y)+(tre?.012:gia?.008:0)*bung(y)-(tre&&nu?.012*Math.exp(-(((y-.3)/.05)**2)):0),
    s:y=>s(y)+b*.07*to(y)+gia*.012*Math.exp(-(((y-.4)/.09)**2))}
}

// bông hoa thêu dẹt áp mặt vải: 5 cánh nhỏ và nhị
const hoaTheu=(g,p,n,r,c1,c2,ct)=>{
  const z=new T.Vector3(...n).normalize(),x=new T.Vector3(0,1,0).cross(z).normalize(),y=new T.Vector3().crossVectors(z,x)
  g.trong(new T.Matrix4().makeBasis(x,y,z).setPosition(...p),()=>{
    if(ct<2){g.luoi(1,5,(i,j)=>[i*r*Math.sin(j*1.2566),i*r*Math.cos(j*1.2566),.002],(q,i)=>i?c1:c2,{kin:true,huong:[0,0,1]});return}
    g.luoi(2,20,(i,j)=>{const a=j/20*2*PI,k=i===2?r*(.62+.38*Math.abs(Math.cos(a*2.5))):i*r*.3;return[k*Math.sin(a),k*Math.cos(a),.0016]},(q,i)=>i===2?c1:c2,{kin:true,huong:[0,0,1]})
  })
}

// ===== THÂN ÁO. Trả {Z(x,y): độ sâu mặt trước, a,f,s} để gắn khăn, túi =====
export const dungTa=(g,o,ct,T_)=>ta(g,o,T_.K,ct,T_)
export const dungThan=(g,o,ct=2)=>{
  const K=AO[o.ao]||AO.khoac,B=dangThan(o),A=mauCua(o.mau||'#35507a'),P=mauCua(o.phu||dam(A,.62)),nhuom=o.nhuom?1:0,ngoi=o.ngoi,D=K.day
  const n=[8,12,22,36][ct],hem=o.soVin?-.0:ngoi?Math.max(-.05,K.dai):K.dai,tren=.545,m=[4,8,K.phao||K.ke?24:14,K.phao||K.ke?40:24][ct]
  const them=y=>D*muot(.56,.46,y)+(K.phao||K.tran?.004:0)+(o.nu&&K.ta&&!K.tay==='rong'?-.002:0)
  // áo dài ôm eo, áo khoác suông
  const eo=y=>K.ta&&o.nu?-.006*Math.exp(-(((y-.12)/.07)**2)):K.phao||K.xoe||['khoac','bodoi','nau','baba','bong','hoodie','the'].includes(o.ao)?(.016+(o.nu?.006:0))*Math.exp(-(((y-.1)/.1)**2)):0
  const phong=y=>K.bo&&!ngoi?.008*Math.exp(-(((y-hem-.055)/.035)**2))-.004*muot(hem+.035,hem,y):K.dai<-.12?.006*muot(.05,hem,y):0
  const mui=(y,f)=>{let d=0;if(K.phao){const q=(y-hem)/.064;d=.0135*Math.sqrt(Math.abs(Math.sin(q*PI)))-.004;d*=muot(.52,.46,y)}if(K.tran){d=.0032*Math.abs(Math.sin((y*14+f*2.1)*PI/1.6))*Math.abs(Math.sin((y*14-f*2.1)*PI/1.6))*2}return d}
  const E=2.35,rw=y=>B.a(y)+them(y)+eo(y)+phong(y),sai=o.di?y=>.055*muot(.12,-.12,y):()=>0,rf=y=>B.f(y)+them(y)+eo(y)*.6+phong(y)*.7+sai(y),rs=y=>B.s(y)+them(y)+eo(y)*.6+phong(y)*.7+sai(y)
  // nếp vải: gợn nhẹ quanh eo và gấu
  const nep=(f,y)=>ct>1&&!K.phao?1+(K.len?.004:.0085)*(Math.sin(f*5+y*26)*.6+Math.sin(f*9-y*41+1)*.4)*(.35+muot(.3,.02,y)):1
  const Z=(x,y)=>{const a=rw(y)+mui(y,0),q=Math.min(.995,Math.abs(x)/a);return(rf(y)+mui(y,x*8))*Math.pow(1-Math.pow(q,E),1/E)}
  const boY=hem+.045,ke=K.ke,soc=ct>1&&o.soc&&mauCua(o.soc)
  const to=(p,i,j)=>{
    const y=p[1],x=p[0],z=p[2],t=Math.abs(x)/(rw(y)||1)
    let c=A.clone()
    if(K.bo&&y<boY)c=(nhuom?A.clone():P.clone()).multiplyScalar(j%2?.84:1)
    else if(soc&&(o.kieuSoc==='nguc'?y>.2&&y<.29:Math.floor((y+1)*(o.kieuSoc==='nho'?34:17))%2))c=soc.clone()
    else if(ke&&ct<2)c=pha(A,P,.3)
    else if(ke){const u=i%6<2,v=j%5<2;c=u&&v?P.clone():u||v?pha(A,P,.55):A.clone();if(i%6===4||j%5===3)c.lerp(mauCua('#f2ead8'),.35)}
    else if(K.haiMau&&y>.3)c=mauCua(o.phu||'#f3f4f2')
    else if(K.len&&ct>1)c.multiplyScalar(j%2?.95:1.03)
    // tối dần ở nách, dưới gấu, dưới cổ
    const toi=.24*Math.exp(-(((t-.98)/.22)**2))*Math.exp(-(((y-.36)/.1)**2))+.1*muot(hem+.06,hem,y)+.13*Math.exp(-(((y-.535)/.02)**2))
    const nn=ct>1&&!K.phao?.05*Math.sin(Math.atan2(x,z)*5+y*26)*(.35+muot(.3,.02,y)):0
    if(K.phao){const q=Math.abs(Math.sin((y-hem)/.064*PI));c.multiplyScalar(.74+.3*Math.sqrt(q))}
    if(K.tran)c.multiplyScalar(.86+.24*Math.abs(Math.sin((y*14+Math.atan2(x,z)*2.1)*PI/1.6))*Math.abs(Math.sin((y*14-Math.atan2(x,z)*2.1)*PI/1.6))*2)
    return c.multiplyScalar(1-toi+nn)
  }
  // hàng độ cao: dày hơn ở vai
  // vai cần nhiều hàng để bờ vai cong, phần dưới chia đều
  const YV=[[.44,.488,tren],[.37,.448,.478,.502,tren],[.4,.448,.47,.487,.5,.511,.524,tren],[.4,.43,.448,.46,.472,.482,.491,.5,.507,.515,.524,.534,tren]][ct],Y=[],mD=m-YV.length+(ct<1?1:ct>1?2:1),yD=ct>1?.4:YV[0]
  for(let i=0;i<mD;i++)Y.push(hem+(yD-hem)*i/mD);Y.push(...YV)
  // ít hàng thì chỗ đổi màu (bo gấu, ngực đồng phục) phải có hai hàng sát nhau, không thì màu bị nhoè vào nhau
  if(ct<2){if(!ct&&K.bo)Y.splice(1,1);for(const y of[K.bo?boY:0,K.haiMau?.3:0])if(y)Y.push(y-.0006,y+.0006);Y.sort((a,b)=>a-b)}
  const mT=Y.length-1
  g.nh=nhuom
  g.luoi(mT+1,n,(i,j)=>{
    const f=j/n*2*PI,s=Math.sin(f),c=Math.cos(f),e=2/E,y=i?Y[i-1]:hem+.012,k=(i?1:.9)*nep(f,y),d=mui(y,f)
    const x=(rw(y)+d)*Math.sign(s)*Math.pow(Math.abs(s),e)*k,z=((c>0?rf(y):rs(y))+d)*Math.sign(c)*Math.pow(Math.abs(c),e)*k
    return[x,y+(K.dai<-.12&&i<2?.012*Math.cos(2*f):0),z+(o.tuoi===3?-.004:0)]
  },to,{kin:true})
  // phần hở ở ngực: áo trong hoặc da
  if(['ve','long','tim','tim2'].includes(K.co)){
    const da2=K.co==='tim2',d=K.co==='tim'?.36:da2?.468:.325,w=K.co==='tim'?.3:da2?.62:.27,c=da2?mauCua(o.da||'#dba67e'):mauCua(K.trongAo||o.trong||'#f1efe9');g.nh=0
    g.luoi(ct>1?8:3,4,(i,j)=>{const y=d+(.54-d)*i/(ct>1?8:3),x=(j/2-1)*(y-d)*w;return[x,y,Z(x,y)+.003]},(p,i)=>dam(c,.86+.12*i/8),{huong:[0,0,1]})
  }
  // kẻ ngang ngực khi ở mức chi tiết thấp
  if((o.soc||ke)&&ct<2){g.nh=0;const L=ke?[[-.06,-.02],[.06,.1],[.18,.22],[.3,.34]]:o.kieuSoc==='nguc'?[[.2,.29]]:[[.02,.08],[.15,.21],[.28,.34]];for(const[a,b]of L)g.luoi(1,n,(i,j)=>{const f=j/n*2*PI,y=i?b:a,e=2/E;return[(rw(y)+.007)*Math.sign(Math.sin(f))*Math.pow(Math.abs(Math.sin(f)),e),y,((Math.cos(f)>0?rf(y):rs(y))+.007)*Math.sign(Math.cos(f))*Math.pow(Math.abs(Math.cos(f)),e)]},ke?pha(A,P,.75):o.soc,{kin:true})}
  // che đáy gấu áo
  if(!K.xoe&&!K.ta)g.luoi(1,n,(i,j)=>{const f=j/n*2*PI,k=i?.9:.0;return[(rw(hem))*Math.sin(f)*k,hem+.014,(Math.cos(f)>0?rf(hem):rs(hem))*Math.cos(f)*k]},dam(A,.35),{kin:true,huong:[0,-1,0]})
  g.nh=0
  // ----- cổ người
  const da=mauCua(o.da||'#dba67e'),cr=(o.tuoi===0?.041:o.nu?.0435:.0505)*(1+((o.beo||1)-1)*.5)
  g.vanh([[.485,1.12,.004],[.53,1.03,.004],[.57,.98,.008],[.61,.97,.012],[.655,1.02,.012]].map(([y,k,z])=>({c:[0,y,z],a:cr*k,b:cr*k*1.02})),[6,9,14,18][ct],p=>dam(pha(da,'#8a4a2c',.1),.98-.28*muot(.56,.62,p[1])),{day:false,nap:false})
  dungCo(g,o,K,ct,{A,P,Z,rw,rf,rs,nhuom,cr,da})
  if(ct>0)chiTiet(g,o,K,ct,{A,P,Z,rw,rf,rs,hem,nhuom})
  if(K.xoe&&!ngoi)xoe(g,o,K,ct,{A,P,rw,rf,rs,hem,nhuom})
  if(K.ta&&!ngoi&&!o.khongTa)ta(g,o,K,ct,{A,P,rw,rf,rs,hem,nhuom})
  if(o.tapde)dungTapDe(g,o,ct,{Z,rw,rf,ngoi})
  return{Z,rw,rf,rs,K,A,hem,nhuom}
}
// cà vạt
const caVat=(g,o,Z)=>{const cv=mauCua(o.cavat);g.hop(.02,.018,.012,0,.523,.071,cv,[-.3,0,0]);g.luoi(4,2,(i,j)=>{const t=i/4,y=.515-.21*t,w=.007+.012*t;return[(j-1)*w,y,Math.max(Z(0,y)+.009,.074*(1-t*2))]},cv,{huong:[0,0,1]})}
// ----- các kiểu cổ áo
const dungCo=(g,o,K,ct,{A,P,Z,rw,rf,nhuom,cr,da})=>{
  const n=[7,8,16,28][ct],vong=(R,f0,c,o2={})=>g.luoi(R.length-1,n,(i,j)=>{const[r,y,nh=0,z=0,ho=0]=R[i],f1=f0+ho,f=f1+(2*PI-2*f1)*j/n;const q=Math.exp(-(((Math.min(f,2*PI-f)-f0)/.42)**2)),k=r+nh*q*.6;return[k*Math.sin(f),y-nh*q,.007+k*1.04*Math.cos(f)+z*q]},c,{haiMat:ct>1?.0022:true,huong:undefined,...o2})
  const c=K.co
  g.nh=nhuom&&!['lo'].includes(c)?1:0
  if(ct===0){if(c==='cao'||c==='long')g.xuyen(.06,.062,.024,.56,c==='long'?P:A,7,4);g.nh=0;return}
  if(c==='la'){const cc=o.mauCo?mauCua(o.mauCo):dam(A,1.04);vong([[cr+.006,.532],[cr+.0075,.57,0,0,.14],[cr+.012,.573,0,0,.15],[cr+.0165,.556,.01,.004,.08],[cr+.02,.541,.034,.014,.05]],.05,cc);if(o.cavat&&ct>0)caVat(g,o,Z)}
  if(c==='dung'){vong([[cr+.008,.53],[cr+.012,.555],[cr+.013,.583,0,0,.12],[cr+.009,.585,0,0,.12]],.08,K.haiMau?P:dam(A,.95))}
  if(c==='dungtet'){g.nh=0;const v=mauCua(o.vien||P);vong([[cr+.0045,.53],[cr+.0055,.56],[cr+.005,.583,0,0,.06],[cr+.002,.584,0,0,.06]],.02,(p,i)=>i>1?v:A);if(ct>1&&o.vien)g.xuyen(cr+.0052,(cr+.0052)*1.04,.0016,.583,v,20,4,{z:.007})}
  if(c==='thap'){vong([[cr+.007,.528],[cr+.0085,.552,0,0,.1],[cr+.0055,.555,0,0,.1]],.04,dam(A,.9))}
  if(c==='cao'){const N=ct>1?22:12,R=[[.072,.505],[.083,.525],[.087,.55],[.083,.58],[.076,.603],[.064,.604],[.06,.57]];g.luoi(6,N,(i,j)=>{const f=.17+(2*PI-.34)*j/N,[r,y]=R[i],k=r*(1+(ct>1?.03*Math.sin(f*7):0));return[k*Math.sin(f),y-.012*Math.exp(-((Math.min(f,2*PI-f)/.6)**2)),.006+k*.98*Math.cos(f)]},(p,i)=>i>4?dam(A,.6):i%2?A:dam(A,.86),{haiMat:.004,mauTrong:dam(A,.5)})}
  if(c==='tron'){g.nh=nhuom;g.trong(M4().makeRotationX(.16).setPosition(0,.533,.004),()=>g.xuyen(cr+.013,cr+.014,.0085,0,nhuom?dam(A,.85):P,n,6))}
  if(c==='lo'){vong([[cr+.0125,.528],[cr+.0165,.55],[cr+.016,.582],[cr+.012,.598],[cr+.007,.594],[cr+.0045,.57]],0,(p,i,j)=>dam(A,j%2?.88:1.02),{haiMat:false})}
  if(c==='mu'){vong([[cr+.012,.525],[cr+.02,.545],[cr+.018,.566],[cr+.01,.562]],.12,A);g.luoi(ct>1?7:4,ct>1?14:8,(i,j)=>{const M=ct>1?7:4,N=ct>1?14:8,a=i/M*PI,f=j/N*2*PI,q=Math.sin(a);return[.095*q*Math.sin(f),.53+.05*Math.cos(a)-.02*q,-.083+.045*q*Math.cos(f)]},dam(A,.94),{kin:true});g.nh=0;if(ct>1)for(const s of[-1,1])g.day([[s*.022,.535,.066],[s*.026,.47,Z(.026,.47)+.006],[s*.024,.41,Z(.024,.41)+.004]],.0022,'#f0ece2',6,4)}
  // cổ ve, cổ lông: sơ mi trong, ve áo gấp, cà vạt
  if(c==='ve'||c==='long'||c==='tim'){
    const tr=mauCua(K.trongAo||o.trong||'#f1efe9');g.nh=0
    if(ct>0&&(o.trongCo!=='lo'))g.luoi(3,n,(i,j)=>{const f=.16+(2*PI-.32)*j/n,R=[[cr+.004,.53],[cr+.0055,.57],[cr+.0085,.572],[cr+.014,.55]][i],q=Math.exp(-(((Math.min(f,2*PI-f)-.16)/.42)**2))*(i===3?1:0);const k=R[0]+q*.01;return[k*Math.sin(f),R[1]-q*.024,.007+k*1.04*Math.cos(f)+q*.004]},tr,{haiMat:true})
    if(o.cavat&&ct>0)caVat(g,o,Z)
    g.nh=nhuom
    if(c==='ve')for(const s of[-1,1])g.luoi(5,2,(i,j)=>{const t=i/5,y=.548-.235*t,x0=.012+(.05*(1-t))+.0*t,w=[.03,.05,.058,.047,.026,.002][i],x=s*(x0-.012*t*0+j/2*w*(t<.25?.8:1)-.006),yy=y+(j?.006*(1-t):0);return[x,yy,Math.max(Z(x,yy),.052*(1-t))+.006+.003*Math.sin(j/2*PI)]},dam(A,1.12),{huong:[0,0,1],haiMat:true})
    if(c==='long'){g.nh=0;const l=mauCua(o.long||'#5b4636');g.luoi(ct>1?18:10,ct>1?8:5,(i,j)=>{const N=ct>1?18:10,J=ct>1?8:5,t=i/N*2-1,f=PI+t*(PI-.28),b=j/J*2*PI,q=Math.abs(t),r=(.021+(ct>1?.0035*Math.sin(i*5+j*3):0))*(1-.35*muot(.75,1,q)),R=.073+.012*q;return[(R+r*Math.sin(b))*Math.sin(f)*(1-.1*q),.555-.09*muot(.62,1,q)+r*Math.cos(b),.004+(R+r*Math.sin(b)+.02*muot(.6,1,q))*Math.cos(f)]},(p,i,j)=>dam(l,.8+.3*((i*7+j*5)%4)/3),{kin:true})}
  }
  g.nh=0
}
// ----- khoá, khuy, túi
const chiTiet=(g,o,K,ct,{A,P,Z,rw,rf,hem,nhuom})=>{
  const nut=mauCua(o.mauNut||(K.nut?'#d9c48a':dam(A,A.r+A.g+A.b>1?.55:1.9))),off=.0025,dai=(x0,x1,y0,y1,c,k=ct>1?10:4,o2={})=>g.luoi(k,1,(i,j)=>{const y=y0+(y1-y0)*i/k,x=j?x1:x0;return[x,y,Z(x,y)+off]},c,{huong:[0,0,1],...o2})
  const cx=o.phanhao?0:0
  if(o.ao!=='vest'&&K.khoa){dai(-.0045,.0045,hem+.01,.535,P,ct>1?18:7);if(ct>1){dai(-.0016,.0016,hem+.012,.54,'#c9ccd0',18);g.hop(.006,.014,.004,0,.47,Z(0,.47)+.006,'#d5d8da')}for(const s of ct>1?[-1,1]:[])dai(s*.0115-.0008,s*.0115+.0008,hem+.01,.53,dam(A,.66),14,{nh:nhuom})}
  if(K.khuy){dai(-.0105,.0105,hem+.004,.54,dam(A,1.09),ct>1?14:5,{nh:nhuom});dai(.0100,.0115,hem+.004,.535,dam(A,.62),ct>1?14:5,{nh:nhuom});if(ct>1)for(let i=0;i<6;i++){const y=hem+.05+i*(.5-hem-.05)/5.4;g.cau([0,y,Z(0,y)+.005],.0052,nut,[1,1,.45],8)}}
  if(K.khuy2||K.khuy1){dai(-.0008,.0012,hem,K.khuy1?.33:.34,dam(A,.5),ct>1?10:4,{nh:nhuom});if(ct>1)for(let i=0;i<(K.khuy1?2:4);i++)for(const s of K.khuy2&&o.ao==='mangto'?[-1,1]:[0]){const y=.3-i*.085;g.cau([s*.034+(s?0:.0),y,Z(.034,y)+.006],.0088,nut,[1,1,.42],10)}}
  if(K.nut&&ct>0)for(let i=0;i<(ct>1?6:4);i++){const y=.49-i*(ct>1?.098:.14);if(y<hem+.02)break;g.hop(.026,.0045,.004,0,y,Z(0,y)+.004,nut,[0,0,0]);if(ct>1)g.cau([.004,y,Z(0,y)+.007],.0052,nut,[1,1,.8],7)}
  if(K.nut)dai(-.0008,.001,hem,.53,dam(A,.55),ct>1?12:5,{nh:nhuom})
  if(ct<2){if(K.tui==='bon')for(const s of[-1,1])for(const y of[.27,.02])g.luoi(1,1,(i,j)=>{const x=s*(.045+.07*j),yy=y+.06*i;return[x,yy,Z(x,yy)+.005]},dam(A,.84),{huong:[0,0,1],nh:nhuom});return}
  // túi áo
  const tui=(x,y,w,h,nap)=>{for(const s of[-1,1]){g.luoi(3,4,(i,j)=>{const xx=s*(x-w/2+w*j/4),yy=y-h/2+h*i/3,v=(i===0||i===3||j===0||j===4)?.0012:.0055;return[xx,yy,Z(xx,yy)+v]},(p,i,j)=>dam(A,i===0||j===0||j===4?.72:.97),{huong:[0,0,1],nh:nhuom});if(nap)g.luoi(2,4,(i,j)=>{const xx=s*(x-w*.54+w*1.08*j/4),yy=y+h/2+.007-i*(h*.17+(j===2?.006:0));return[xx,yy,Z(xx,yy)+.0085-.002*(i===2)]},(p,i)=>dam(A,i===2?.72:1.05),{huong:[0,0,1],nh:nhuom});if(nap)g.cau([s*x,y+h*.24,Z(x,y+h*.24)+.009],.0045,nut,[1,1,.5],7)}}
  if(K.tui==='bon'){tui(.075,.3,.078,.088,1);tui(.085,-.02,.095,.11,1)}
  if(K.tui==='hai')tui(.082,-.03,.09,.1)
  if(K.tui==='nap')for(const s of[-1,1])g.luoi(1,4,(i,j)=>{const x=s*(.055+.075*j/4),y=.015-i*.032;return[x,y,Z(x,y)+.005]},(p,i)=>dam(A,i?.7:1.05),{huong:[0,0,1],nh:nhuom})
  if(K.tui==='cheo')for(const s of[-1,1])g.day([[s*.075,.095,Z(.075,.095)+.003],[s*.1,.05,Z(.1,.05)+.003],[s*.118,-.0,Z(.118,-.0)+.002]],.003,dam(P,.8),5,4)
  if(K.tui==='bung'){g.luoi(3,8,(i,j)=>{const u=j/4-1,y=-.05+.12*i/3,x=u*(.105-.03*i/3);return[x,y,Z(x,y)+(Math.abs(u)<1&&i<3?.009:.002)]},(p,i,j)=>dam(A,j===0||j===8||i===3?.76:1),{huong:[0,0,1],nh:nhuom})}
  if(o.ao==='somi'||o.ao==='caro'){const s=1;g.luoi(3,4,(i,j)=>{const x=s*(.05+.062*j/4),y=.25+.07*i/3;return[x,y,Z(x,y)+.0035]},(p,i,j)=>dam(A,i===3||i===0||j===0||j===4?.78:1),{huong:[0,0,1],nh:nhuom})}
  // đường may vai và nẹp ngực
  if(K.khoa&&!K.phao)for(const s of[-1,1])g.day([[s*.13,.445,Z(.13,.445)-.001],[s*.09,.405,Z(.09,.405)+.001],[s*.012,.4,Z(.012,.4)+.001]],.0014,dam(A,.7),6,3,{nh:nhuom})
  if(K.haiMau)for(const s of[-1,1])g.luoi(1,6,(i,j)=>{const x=s*(.012+.12*j/6),y=.3+(i?.014:0);return[x,y,Z(x,y)+.002]},'#c8322a',{huong:[0,0,1]})
  // áo dài, áo the: đường cài chéo từ cổ sang nách phải và khuy
  if(K.cheo){const v=mauCua(o.vien||dam(A,1.5)),D=[[0,.53],[.045,.468],[.1,.405],[.132,.33],[.14,.2]].map(([x,y])=>[x,y,Z(x,y)+.002]);g.day(D,.0022,v,12,4);for(const[x,y]of[[.028,.492],[.092,.415],[.13,.335],[.139,.23]])g.cau([x,y,Z(x,y)+.005],.0062,'#f0d890',[1,1,.7],8)
    if(o.hoa&&ct>1){const h1=mauCua(o.hoa),h2=mauCua(o.nhi||'#f6e2a0');for(const[x,y,r]of o.nu?[[-.05,.3,.024],[.055,.26,.02],[-.02,.2,.018],[.06,.12,.022],[-.075,.1,.02],[.0,.05,.024],[-.05,-.02,.02],[.07,-.03,.02],[-.1,.38,.016],[.0,.4,.017]]:[[-.07,.36,.026],[.055,.33,.026],[-.02,.25,.026],[.08,.21,.026],[-.085,.17,.026],[.02,.11,.026],[-.06,.02,.026],[.085,.02,.026],[.0,-.06,.026]])hoaTheu(g,[x,y,Z(x,y)+.002],[x*3,0,.3],r,h1,h2,ct)}}
  if(K.co==='tim2'||o.ao==='bong')if(o.hoa){const h1=mauCua(o.hoa),h2=mauCua(o.nhi||'#f6e2a0');for(let i=0;i<30;i++){const y=hem+.03+(i*.618%1)*.44,x=((i*.4142%1)*2-1)*rw(y)*.8;if(Math.abs(x)<.02)continue;hoaTheu(g,[x,y,Z(x,y)+.002],[x*4,0,.3],.0105,h1,h2,1)}}
  if(K.dai_lung){g.nh=nhuom;const R=[.075,.105];g.luoi(3,24,(i,j)=>{const f=j/24*2*PI,y=[R[0],R[0]+.003,R[1]-.003,R[1]][i],k=[.0,.0065,.0065,0][i];return[(rw(y)+k)*Math.sin(f),y,((Math.cos(f)>0?rf(y):rf(y))+k)*Math.cos(f)]},dam(A,.8),{kin:true});g.nh=0;g.hop(.042,.036,.006,.0,.09,Z(0,.09)+.009,'#3a2c22');g.hop(.026,.02,.007,.0,.09,Z(0,.09)+.0095,dam(A,.8))}
}
// ----- thân dưới xoè: măng tô, áo dạ, phao dài, váy liền
const xoe=(g,o,K,ct,{A,P,rw,rf,rs,hem,nhuom})=>{
  const y1=(o.xoe||K.xoe),n=[7,14,26,36][ct],m=[2,4,K.phao?14:7,K.phao?18:9][ct],vay=o.ao==='vay',ho=vay||K.phao?0:.05,mo=vay?.1:K.phao?.018:.045
  g.nh=nhuom
  g.luoi(m,n,(i,j)=>{
    const t=i/m,f=ho?ho+(2*PI-2*ho)*j/n:j/n*2*PI,y=hem+.02+(y1-hem-.02)*t,s=Math.sin(f),c=Math.cos(f)
    const g1=1+(vay?.075*t*Math.sin(f*8):.018*t*Math.sin(f*6+1)),d=K.phao?.012*Math.sqrt(Math.abs(Math.sin((y-hem)/.064*PI)))-.002:0
    return[(rw(hem)+.004+d+mo*t)*Math.sign(s)*Math.pow(Math.abs(s),.86)*g1,y,((c>0?rf(hem):rs(hem))+.004+d+mo*t*1.05+.012*t)*Math.sign(c)*Math.pow(Math.abs(c),.86)*g1]
  },(p,i,j)=>dam(A,(K.phao?.76+.28*Math.sqrt(Math.abs(Math.sin((p[1]-hem)/.064*PI))):1-.05*(j%2)-.1*(i===m))),{kin:!ho,haiMat:true,mauTrong:dam(A,.4),kh:o.khTa||0,xg:o.xgTa,huong:undefined})
  g.nh=0
  if(ct>1&&K.khuy2){for(const s of[-1,1]){const x=s*(rw(hem)*.66),y=hem-.02;g.hop(.075,.03,.01,x,y,rf(hem)*.83+.012,dam(A,.86),[0,s*.62,0],{nh:nhuom})}}
}
// ----- hai tà áo dài
const ta=(g,o,K,ct,{A,rw,rf,rs,hem,nhuom})=>{
  const y1=o.ta||K.ta,n=ct>1?12:ct?5:2,m=ct>1?12:ct?5:2,v=mauCua(o.vien||dam(A,1.35))
  for(const s of[1,-1]){
    const mat=(u,t)=>{const y=hem+.09+(y1-hem-.09)*t,w=(rw(hem)*(.99-.02*t)+(o.nu?.0:.012)*t),b=(s>0?rf(hem):rs(hem))+.006+.028*t+(s<0?.016*t:0)+(ct?0:.022*muot(0,.4,t)),bay=o.di?(s>0?.31*muot(0,.6,t):.34*t*t+.06*t):0;return[u*w,y-.006*u*u*t+bay*.12,s*(bay+b*(.6+.4*Math.pow(Math.max(0,1-Math.pow(Math.abs(u),2.4)),.6))+.006*t*Math.sin(u*8+1))]}
    g.nh=nhuom
    g.luoi(m,n,(i,j)=>mat(j/n*2-1,i/m),(p,i,j)=>i===m||j===0&&ct>1||j===n&&ct>1?(nhuom?dam(A,1.12):v):dam(A,1-.07*Math.abs(Math.sin((j/n*2-1)*8+1))*(i/m)),{huong:[0,0,s],haiMat:true,mauTrong:dam(A,.62),kh:o.khTa||0,xg:o.xgTa})
    g.nh=0
    if(o.hoa&&ct>0){const h1=mauCua(o.hoa),h2=mauCua(o.nhi||'#f6e2a0'),L=ct>1?(o.nu?[[-.35,.2,.024],[.3,.32,.028],[-.1,.45,.03],[.5,.55,.026],[-.55,.6,.03],[.1,.7,.034],[-.3,.82,.034],[.45,.84,.032],[-.65,.9,.026],[.05,.93,.03]]:[[-.4,.25,.026],[.35,.3,.026],[0,.5,.026],[-.6,.62,.026],[.55,.68,.026],[-.2,.84,.026],[.25,.92,.026]]):[[-.3,.4,.03],[.3,.62,.034],[-.2,.85,.036]];for(const[u,t,r]of L){const p=mat(u,t);const cu=[g.kh,g.xg];if(o.khTa)g.kh=o.khTa;if(o.xgTa)g.xg=o.xgTa;hoaTheu(g,[p[0],p[1],p[2]+s*.0015],[u*.5,0,s],r,h1,h2,ct);[g.kh,g.xg]=cu}}
  }
}
// ----- tạp dề
export const dungTapDe=(g,o,ct,{Z,rw,rf,ngoi})=>{
  const px=(AO[o.ao]||{}).phao?.021:.007,c=mauCua(o.tapde),n=ct>1?12:6,y1=ngoi?-.02:-.34
  g.luoi(ct>1?12:6,n,(i,j)=>{const M=ct>1?12:6,t=i/M,y=.3+(y1-.3)*t,u=j/n*2-1,w=y>.12?.095+.03*muot(.3,.12,y):.125+.03*muot(.12,.05,y),x=u*w,yy=Math.max(y,-.1);return[x,y,Z(x,yy)+px+(y<-.1?.02*(-.1-y)/.3:0)+.004*Math.sin(u*7)*muot(.1,-.3,y)]},(p,i,j)=>j===0||j===n||i===0?dam(c,.8):c,{huong:[0,0,1],haiMat:true})
  if(ct>1){g.luoi(2,6,(i,j)=>{const x=(j/3-1)*.07,y=-.12+i*.055;return[x,y,Z(x,-.1)+.016]},(p,i,j)=>dam(c,i===2||j===0||j===6?.74:.93),{huong:[0,0,1]});for(const s of[-1,1]){g.day([[s*.09,.3,Z(.09,.3)+.006],[s*.075,.42,Z(.075,.42)+.006],[s*.052,.535,.045],[s*.03,.56,-.055]],.0045,dam(c,.86),9,4);g.day([[s*.12,.085,Z(.12,.085)+.005],[s*(rw(.085)+.006),.085,0],[s*.08,.08,-.105]],.0055,dam(c,.86),7,4)}}
}

// ===== TAY ÁO + bàn tay. P=[vai,khuỷu,cổ tay]. Trả khung cổ tay =====
export const dungTay=(g,o,P,ct=2,opt={})=>{
  const K=AO[o.ao]||AO.khoac,A=mauCua(K.tayAo||o.mauTay||o.mau||'#35507a'),Pm=mauCua(o.phu||dam(A,.62)),nhuom=o.nhuom&&!K.tayAo?1:0,b=1+((o.beo||1)-1)*.7,nu=o.nu?.9:o.tuoi===0?.94:1,coc=o.coc,D=K.day*.75+.003,k=K.tay
  const r=[o.nu||o.tuoi===0?.049:.054,o.nu||o.tuoi===0?.051:.0575,o.nu?.049:.052,.046,.043,.0415,.0395,.036,.031,.0275].map(x=>x*b*nu),T0=[0,.14,.36,.62,.88,1,1.16,1.45,1.78,1.94]
  const rong=t=>({rong:.004+(o.tayRong||.026)*muot(o.tayRong?.5:.7,1.95,t),le:.004+.012*muot(.8,1.95,t),thang:.003+.009*muot(.9,1.95,t),mangset:.003+.007*muot(.8,1.5,t)*muot(1.98,1.75,t),bo:.003+.0095*muot(.7,1.5,t)*muot(1.96,1.8,t),phao:.006,om:-.001+.005*muot(1,2,t)}[k]??.004)
  const Y=[];const N=ct>1?(k==='phao'?26:15):ct?6:2,cuoi=coc?1.0:opt.cuoi??1.93
  const[t0,t1]=opt.doan||[0,cuoi],N1=opt.doan?Math.ceil(N*(t1-t0)/cuoi):N;for(let i=0;i<=N1;i++)Y.push(t0+(t1-t0)*i/N1)
  if(ct<2){for(const t of[k==='bo'&&ct||k==='le'?1.76:0,K.haiMau?.55:0])if(t>t0&&t<t1)Y.push(t-.002,t+.002);Y.sort((a,b)=>a-b)}
  const nR=duongMuot(T0.map((t,i)=>[t,r[i]])),qu=(t)=>k==='phao'?.0125*Math.sqrt(Math.abs(Math.sin(t*4.5*PI)))-.003:0
  const M=Y.map(t=>{const R=(nR(t)+D+rong(t)+qu(t))*(t<.02?.93:1);return[t,R,R*1.03]})
  g.nh=nhuom
  const bo=(t,k)=>{const R=(nR(t)+D+rong(t))*k;return[t,R,R*1.03]},dauA=t0>0?[bo(t0-.13,.45),bo(t0-.1,.8),bo(t0-.05,.98)]:(ct>1?[[-.135,.3],[-.118,.56],[-.085,.8],[-.045,.94]]:[[-.115,.42],[-.065,.82]]).map(([t,k])=>[t,M[0][1]*k,M[0][1]*k*1.06]),cuoiA=t1<cuoi-.01?[bo(t1+.06,.97),bo(t1+.115,.78),bo(t1+.145,.4)]:[]
  const e=[5,7,11,18][ct]
  const kq=g.chi(P,[...dauA,...M,...cuoiA],e,(t,f)=>{let c=A;if(K.ke&&ct<2)c=pha(A,Pm,.3);else if(K.ke){const i=Math.round(t/cuoi*N);c=i%5<2?Pm:pha(A,Pm,Math.floor(f*1.6)%3?.0:.55)}else if(K.haiMau&&t<.55)c=mauCua(o.phu||'#f3f4f2');else if(ct>1&&o.soc&&!K.tayAo&&o.kieuSoc!=='nguc'&&Math.floor(t*7)%2)c=mauCua(o.soc);if((k==='bo'&&ct||k==='le')&&t>1.76&&!nhuom)c=Pm;return dam(c,(k==='phao'?.76+.28*Math.sqrt(Math.abs(Math.sin(t*4.5*PI))):1)*(1-.12*Math.exp(-(((t-1)/.12)**2))*(Math.cos(f)>0?1:0))*(k==='bo'&&t>1.76&&Math.round(f*3)%2?.86:1))},
    {gap:ct>1&&k!=='phao'?(f,t)=>1+.03*Math.sin(t*34+f)*Math.exp(-(((t-1)/.24)**2))+.014*Math.sin(t*21+f*2):null,truoc:opt.truoc,xg:opt.xg,nap:true})
  g.nh=0
  if(opt.doan&&t1<cuoi-.01)return kq
  const cu=opt.xgTay&&g.xg;if(opt.xgTay)g.xg=opt.xgTay
  g.trong(kq,()=>{
    const da=mauCua(o.da||'#dba67e'),w=.0265*b*nu
    if(coc){
      // tay áo ngắn: lộ cẳng tay
      g.vanh([[.255,.04],[.2,.04],[.1,.035],[.02,.028],[-.01,.026]].map(([y,a])=>({c:[0,y,0],a:a*b*nu,b:a*b*nu*1.04})),e,da)
    }else{
      if(k==='mangset'&&ct>1){g.nh=nhuom;g.vanh([[.055,.0375],[.052,.0395],[.016,.0385],[.013,.036]].map(([y,a])=>({c:[0,y,0],a:a*b*nu,b:a*b*nu})),e,dam(A,1.08));g.nh=0}
      if(['thang','rong','om'].includes(k)&&ct>1){const R=M[M.length-1][1];if(o.vien&&k!=='rong')g.vanh([[.026,1.0],[.022,1.04],[.012,1.04],[.01,1]].map(([y,a])=>({c:[0,y,0],a:R*a,b:R*a*1.03})),e,o.vien);g.luoi(1,e,(i,j)=>{const f=j/e*2*PI,q=i?R*.97:0;return[q*Math.sin(f),.0145,q*Math.cos(f)]},dam(A,.3),{kin:true,huong:[0,-1,0]})}
      if(ct>0)g.vanh([[.035,w],[-.004,w*.96],[-.016,w*.86]].map(([y,a])=>({c:[0,y,0],a:a*.86,b:a*1.02})),ct>1?11:6,da)
    }
    // đồng hồ, vòng tay
    if(ct>1&&o.dongHo&&opt.s===-1){g.xuyen(.0255,.028,.0035,.006,'#2a2420',14,5,{cao:2.2});g.hop(.006,.022,.024,-.0275,.006,0,'#d8dade')}
    if(ct>1&&o.vongTay&&opt.s===-1)g.xuyen(.027,.03,.0032,.002,o.vongTay,16,6)
    if(opt.xemBan)opt.xemBan(g)
    if(!opt.khongBan){const c=o.nu?.92:o.tuoi===0?.95:1;g.trong(M4().makeTranslation(0,-.004,0),()=>dungBanTay(g,opt.s,{...o,to:c,...(opt.ban||{})},ct))}
  })
  if(opt.xgTay)g.xg=cu
  return kq
}

// ===== QUẦN, VÁY, GIÀY =====
export const QUAN={
  xacap:{le:1,ten:'Quần bó xà cạp',r:[.013,.022,.001,.001]},au:{ten:'Quần âu',r:[.013,.02,.021,.0225],ly:1},bo:{ten:'Quần bò',r:[.009,.013,.0135,.0135],bo:1},lua:{ten:'Quần lụa',r:[.016,.034,.044,.056]},nau:{ten:'Quần nâu',r:[.016,.03,.036,.042]},
  thethao:{ten:'Quần thể thao',r:[.014,.022,.022,.012],soc:1,chun:1},kaki:{ten:'Quần bộ đội',r:[.015,.024,.024,.021]},xan:{ten:'Quần xắn gối',r:[.015,.03,.03,.03],xan:1},
  legging:{ten:'Quần bó',r:[.003,.004,.004,.005]},vay:{ten:'Chân váy',r:[.002,.002,.002,.002],vay:-.4,tat:1},vaydai:{ten:'Váy dài',r:[.002,.002,.002,.002],vay:-.68,tat:1},tat:{ten:'Tất',r:[.002,.002,.002,.002],tat:1}}
const DUI=duongMuot([[0,.068],[.12,.077],[.25,.079],[.6,.07],[.9,.059],[1,.057],[1.12,.054],[1.32,.056],[1.6,.046],[1.88,.0345],[2,.034]])
// một chân đi qua P=[háng,gối,cổ chân]; trả khung cổ chân
export const dungChan=(g,o,s,P,ct=2,opt={})=>{
  const K=QUAN[o.kieuQuan]||QUAN.au,C=mauCua(o.quan||'#2b3142'),da=mauCua(o.da||'#dba67e'),nhuom=o.nhuomQuan&&!K.tat?1:0,b=1+((o.beo||1)-1)*.75,nu=o.nu?.97:1,c0=K.tat?mauCua(o.tat||(o.quanTat?o.quan:'#2a2730')):C
  const[u0,u1]=opt.doan||[0,2],N=[3,7,15,20][ct],het=K.xan?1.08:1.985,R=t=>{const q=K.r,x=t*1.5,i=Math.min(2,x|0);return q[i]+(q[i+1]-q[i])*(x-i)},M=[]
  const bk=[];if(u0)bk.push([.87,.45],[.9,.8],[.95,.98]);for(let i=0;i<=N;i++){const t=het*i/N;if(t>u0-.001&&t<u1+.001)bk.push([t,1])}if(u1<2)bk.push([1,1],[1.05,.97],[1.1,.78],[1.13,.4])
  for(const[t,kk]of bk){const r=kk*(DUI(t)*b*nu+R(t)+(K.chun&&t>1.9?-.006:0));M.push([t,r*(t<.3?1.0:.96),r*(1.05-.1*muot(.5,.15,t)),r*(1.05-.1*muot(.5,.15,t)+.08*Math.exp(-(((t-1.35)/.25)**2)))])}
  g.nh=nhuom
  const e=[5,8,12,20][ct]
  const kq=g.chi(P,M,e,(t,f)=>{let q=c0;if(K.soc&&Math.abs(Math.abs(f>PI?f-2*PI:f)-PI/2)<.3&&(f<PI)===(s>0))q=mauCua(o.socQuan||'#f0efe8');const bac=K.bo?1+.32*Math.exp(-(((t-.45)/.4)**2))*Math.max(0,Math.cos(f)):1;return dam(q,bac*(1-.22*muot(.25,0,t)*(s*Math.sin(f)<0?1:0)-.1*Math.exp(-(((t-1)/.1)**2))*(Math.cos(f)<0?1:0)))},
    {gap:(f,t)=>1+(ct>1&&!K.tat?.022*Math.sin(t*30+f*2)*(Math.exp(-(((t-1)/.2)**2))+.9*muot(1.65,1.95,t))+.008*Math.sin(t*17+f*3):0)+(K.ly?.045*Math.exp(-(((f>PI?f-2*PI:f)/.22)**2))*muot(.1,.4,t):0),truoc:opt.truoc,xg:opt.xg,ngon:2,nap:!K.xan})
  if(u1<2){g.nh=0;return kq}
  if(ct>1&&K.bo){const r=M[M.length-1][1]+.0015;g.trong(kq.clone().multiply(M4().makeTranslation(0,.018,0)),()=>g.vanh([[.03,1],[.026,1.035],[-.012,1.045],[-.014,.99]].map(([y,a])=>({c:[0,y,0],a:r*a,b:r*a*1.06})),e,dam(C,1.55),{xg:opt.xgBan}))}
  g.nh=0
  if(K.xan){const g0=new T.Vector3(...P[1]),d=new T.Vector3(...P[2]).sub(g0);g.chi(P,[[1,.05*b,.05*b],[1.12,.051*b,.052*b],[1.35,.0535*b,.05*b,.06*b],[1.6,.045*b,.043*b,.048*b],[1.88,.034*b,.034*b],[2,.034*b,.035*b]].filter((_,i)=>ct||i!==1&&i!==4),e,da,{truoc:opt.truoc,xg:opt.xg});if(ct>1){g.nh=nhuom;const m=g.chi;g.chi(P,[[1.03,.062*b,.066*b],[1.035,.066*b,.07*b],[1.1,.067*b,.071*b],[1.105,.06*b,.062*b]],e,dam(C,1.12),{truoc:opt.truoc,xg:opt.xg,cong:.16});g.nh=0}}
  const cu=g.xg;if(opt.xgBan)g.xg=opt.xgBan
  g.trong(kq,()=>g.trong(M4().makeRotationY(s*(opt.xoe??.14)),()=>{if(!opt.khongGiay)dungGiay(g,o,s,ct)}))
  g.xg=cu
  return kq
}
// mông, cạp quần nối hai chân; khung gốc ở hông
export const dungHong=(g,o,ct=2,opt={})=>{
  const K=QUAN[o.kieuQuan]||QUAN.au,C=mauCua(K.vay?(o.quan||'#2b3142'):K.tat?(o.tat||'#2a2730'):o.quan||'#2b3142'),b=((o.beo||1)-1),nu=o.nu?.008:0,n=[7,12,18,24][ct],ho=opt.ngoi
  g.nh=o.nhuomQuan?1:0
  const V=ho?[[.06,.14,.09,.095],[0,.158,.1,.115],[-.06,.16,.105,.12],[-.095,.13,.09,.1]]:(o.soVin?[[.03,.15,.1,.1],[.0,.158,.103,.11]]:[[-.03,.145,.088,.096]]).concat([[-.06,.152,.092,.106],[-.11,.147,.088,.1],[-.15,.11,.072,.08]]).filter((_,i)=>ct>0||i!==1)
  g.vanh(V.map(([y,a,f,s])=>({c:[0,y,0],a:a+nu+b*.09,b:f+b*.1,b2:s+b*.07,e:2.2})),n,dam(C,.94))
  if(o.soVin&&ct>1&&!K.vay&&!K.tat&&!K.chun){g.nh=0;g.vanh([[.036,.99],[.034,1.02],[.004,1.02],[.002,.99]].map(([y,a])=>({c:[0,y,0],a:(.151+nu+b*.09)*a,b:(.097+b*.1)*a,b2:(.105+b*.07)*a,e:2.2})),n,o.that||'#2a2018');g.hop(.034,.026,.006,0,.019,.102+b*.1,'#c9b37a')}
  if(K.vay&&!ho){
    const y1=opt.vay||K.vay,m=ct>1?8:3,N=ct>1?30:12;g.nh=o.nhuomQuan?1:0
    g.luoi(m,N,(i,j)=>{const t=i/m,f=j/N*2*PI,y0=o.soVin?.04:-.04,y=y0+(y1-y0)*t,q=1+.06*t*Math.sin(f*9),w=.15+nu+b*.09+.012*Math.sin(kep(t*3)*PI*.5)+.055*t,d=.1+b*.09+.012*Math.sin(kep(t*3)*PI*.5)+.075*t;return[w*Math.sin(f)*q,y,d*Math.cos(f)*q]},(p,i,j)=>dam(o.keVay&&(i%3===1||j%5===1)?o.keVay:o.quan||'#2b3142',j%2?.9:1.03),{kin:true,haiMat:true,mauTrong:dam(C,.4),kh:o.khTa||0,xg:opt.xgTa});g.nh=0
  }
  g.nh=0
}
// giày dép: gốc ở cổ chân, đế ở y=-.07
export const GIAY={da:'Giày da',thethao:'Giày thể thao',vai:'Giày vải bộ đội',ung:'Ủng',toong:'Dép tổ ong',le:'Dép lê',guoc:'Guốc mộc',caogot:'Giày cao gót',boot:'Bốt cổ thấp',haigom:'Giày mọi',dat:'Chân đất'}
export const dungGiay=(g,o,s,ct=2)=>{
  const k=o.kieuGiay||'da',M=mauCua(o.giay||{da:'#2a211c',thethao:'#e9e9e6',vai:'#5b6340',ung:'#2c3a34',toong:'#e9dfc0',le:'#3a5a8a',guoc:'#a8743c',caogot:'#8e1f2a',boot:'#4a3426',haigom:'#6a2430'}[k]||'#2a211c'),da=mauCua(o.da||'#dba67e'),L=(o.nu?.93:1)*(o.tuoi===0?.92:1),n=[6,6,10,16][ct]
  const V=[[-.062,.012,.02],[-.056,.026,.042],[-.03,.034,.06],[0,.0345,.066],[.035,.036,.056],[.075,.042,.042],[.11,.0445,.033],[.145,.04,.027],[.168,.028,.021],[.18,.01,.011]]
  const De=-.07,ban=(c,ph=1,day=.012,them=0,khac)=>g.vanh((ct>1?V:V.filter((_,i)=>ct?[1,3,4,6,8,9].includes(i):[1,4,7,9].includes(i))).map(([z,a,h])=>({c:[z>.04?-s*.004:0,De+day,z*L],a:(a+them)*ph,b:(h+them)*(khac?khac(z):1),b2:.004,u:[1,0,0],v:[0,1,0],e:2.3})),n,c)
  const de=(c,h,w=1.1,got=0)=>{const E=ct<2?[[-.071,.4],[-.05,1],[.03,.95],[.12,1.13],[.18,.65],[.191,.2]]:[[-.071,.03],[-.068,.6],[-.055,1],[-.02,1],[.03,.95],[.08,1.08],[.12,1.13],[.155,.98],[.178,.7],[.189,.35],[.191,.03]];g.luoi(3,E.length-1,(i,j)=>{const[z,a]=E[j],y=[De+h,De+h,De,De][i];return[0,0,0].map((_,q)=>q===0?0:q===1?y+(got?got*muot(.1,-.03,z)*(i<2?1:0):0):z*L)},c);
    // đế: hai mép trái phải
    for(const q of[-1,1])g.luoi(1,E.length-1,(i,j)=>{const[z,a]=E[j];return[q*.036*a*w-(z>.04?s*.004:0),i?De:De+h+got*muot(.1,-.03,z),z*L]},dam(c,.82),{huong:[q,0,0]})
    for(const i of[0,1])g.luoi(1,E.length-1,(q,j)=>{const[z,a]=E[j];return[(q*2-1)*.036*a*w-(z>.04?s*.004:0),i?De:De+h+got*muot(.1,-.03,z),z*L]},i?dam(c,.5):c,{huong:[0,i?-1:1,0]})}
  const chan=(day,got=0)=>{const co=o.tatChan?mauCua(o.tatChan):da;g.trong(M4().makeRotationX(got*3.2).setPosition(0,got*.7,0),()=>{ban(co,.93,day);if(ct>1&&!o.tatChan)for(let i=0;i<5;i++)g.cau([s*(-.03+i*.0145),De+day+.0085-.0008*i,(.163-[0,.002,.008,.017,.029][i])*L],[.0115,.0088,.0083,.0078,.0072][i],i?da:da,[.85,.8,1.5],7)});g.vanh([[.03,.034],[0,.0335],[-.03,.034]].map(([y,a])=>({c:[0,y+got*.4,0],a,b:a*1.05,b2:a*1.15})),n,co,{day:false})}
  if(ct===0){k==='ung'?g.vanh([[.28,.06],[.1,.05],[-.03,.042]].map(([y,a])=>({c:[0,y,0],a,b:a,b2:a})),n,M):0;ban(['toong','le','guoc','dat'].includes(k)?da:M,1,.008,.004);return}
  if(k==='dat'){chan(.004);return}
  if(['da','thethao','vai','haigom','boot'].includes(k)){
    const tt=k==='thethao'||k==='vai';ban(M,1,.016,.004);de(tt?mauCua('#f1efe8'):dam(M,.45),tt?.024:.014,1.14,k==='da'?.008:0)
    // cổ giày
    const y1=k==='boot'?.09:k==='vai'?.05:.012;g.vanh([[-.03,.039,1.2],[.0,.039,1.1],[y1-.006,.0405,1.05],[y1,.039,1.05],[y1-.002,.034,1.05]].map(([y,a,q])=>({c:[0,y,0],a,b:a*1.05,b2:a*q})),n,(p,i)=>i>4?dam(M,.4):M)
    if(ct>1){if(k!=='haigom'&&k!=='boot')for(let i=0;i<4;i++){const z=.034+i*.017,h=[.062,.0545,.0475,.042][i];g.hop(.03-.002*i,.0035,.004,0,De+.016+h,z*L,tt?'#f6f4ee':dam(M,.6),[.45,0,0])}
      if(k==='thethao')for(const q of[-1,1])g.day([[q*.036,De+.034,-.01],[q*.0385,De+.05,.03],[q*.042,De+.034,.07]],.0032,o.phuGiay||'#c8322a',6,4)
      if(k==='haigom')g.hop(.03,.006,.02,0,De+.066,.045*L,dam(M,.7),[.4,0,0])}
    return
  }
  if(k==='ung'){ban(M,1.06,.014,.006);de(dam(M,.55),.016,1.18);g.vanh([[-.03,.044,1.25],[.02,.043,1.2],[.09,.05,1.15],[.17,.06,1.1],[.25,.0645,1.08],[.262,.0665,1.08],[.27,.064,1.08],[.262,.056,1.08]].map(([y,a,q])=>({c:[0,y,0],a,b:a*1.04,b2:a*q})),n,(p,i)=>i>7?dam(M,.35):i>5?dam(M,.7):M,{nap:true});return}
  if(k==='caogot'){const h=.045;g.trong(M4().makeRotationX(.2).setPosition(0,.02,-.004),()=>{ban(M,.88,.006,.003,z=>z<.06?.62:1);ban(da,.8,.014,0)});g.vanh([[De+.052,.012],[De+.02,.0075],[De,.007]].map(([y,a])=>({c:[0,y,-.048],a,b:a})),7,dam(M,.8));g.vanh([[.03,.032],[-.0,.031],[-.03,.032]].map(([y,a])=>({c:[0,y,0],a,b:a*1.05,b2:a*1.1})),n,da,{day:false});return}
  // dép: đế và quai
  const day=k==='toong'?.02:k==='guoc'?.034:.014,got=k==='guoc'?.014:0;chan(day,got);de(M,day,1.2,got)
  const q=k==='toong'?.05:.034,mq=k==='guoc'?mauCua(o.quai||'#2b2622'):k==='le'?dam(M,1.15):M
  g.luoi(ct>1?5:2,ct>1?9:5,(i,j)=>{const m=ct>1?5:2,N=ct>1?9:5,z=.062+(i/m)*q*1.25,f=(j/N-.5)*PI,w=.0475+.002*Math.cos(i),h=.058-.018*i/m;return[w*Math.sin(f)-s*.003,De+day-.002+h*Math.pow(Math.max(0,Math.cos(f)),.7),z*L]},(p,i,j)=>k==='toong'&&ct>1&&i>0&&i<5&&j>1&&j<8&&(i+j)%2?dam(M,.58):mq,{haiMat:.003,huong:[0,1,0]})
}

// ===== MŨ, KHĂN, KÍNH: khung đầu (gốc giữa sọ) =====
export const MU={len:'Mũ len',lentai:'Mũ len chùm',coi:'Mũ cối',non:'Nón lá',luoi:'Mũ lưỡi trai',noi:'Mũ nồi',xep:'Khăn xếp',van:'Khăn vấn nhung',mo:'Khăn mỏ quạ',ran:'Khăn rằn',bao:'Mũ bảo hiểm',ket:'Mũ kê pi',nit:'Cài tóc hoa'}
// khăn mũ của đoàn rước và trò chơi hội, không có trong tủ đồ
const MU_LE={xo:'Khăn xô đỏ',bang:'Khăn buộc đầu',chuon:'Mũ cánh chuồn',bimat:'Khăn bịt mắt'}
// dải khăn ôm quanh đầu từ độ cao ya tới yb, cách da d
const vongKhan=(g,H,n,ya,yb,d,c,nghieng=0)=>g.luoi(n<10?1:3,n,(i,j)=>{if(n<10)i++;const f=j/n*2*PI,cs=Math.cos(f),y=[ya,ya+.004,yb-.004,yb][i]+nghieng*cs,q=[-.003,d,d,-.003][i];return[(H.a(y)+q)*Math.sin(f),y,((cs>0?H.tr(y):H.sau(y))+q)*cs-.002]},c,{kin:true})
// các mũ trùm kín đỉnh đầu: ẩn bớt tóc
export const dungMu=(g,o,ct=2)=>{
  const k=o.mu;if(!k||!MU[k]&&!MU_LE[k])return;const H=dangDau(o),M=mauCua(o.mauMu||{len:'#b8332c',lentai:'#d8443a',coi:'#6b7045',non:'#eadcb0',luoi:'#24406e',noi:'#54402e',xep:'#161a26',van:'#4a1a2c',mo:'#17161a',ran:'#e8e4da',bao:'#b8261f',ket:'#2d4a7c',nit:'#f2c23a'}[k]),n=[8,16,28,40][ct],m=[3,5,9,12][ct],toi=dam(M,.7)
  // vỏ mũ: từ đỉnh xuống mép; mep(f): độ cao mép, d: độ dày
  const vo=(mep,d,c,xg)=>{const rx=y=>H.a(Math.min(y,.1)),rf=y=>H.tr(Math.min(y,.1)),rs=y=>H.sau(Math.min(y,.1));return g.luoi(m+1,n,(i,j)=>{const f=j/n*2*PI,F=f>PI?f-2*PI:f,e=mep(F),t=Math.min(1,i/m),q=Math.sin(t*PI/2),y0=.118+d(F,0),y=e+(y0-e)*Math.cos(t*PI/2),w=i>m?-.012:0
    // bán kính theo elip bao đầu
    const yb=Math.max(e,-.02),A=(rx(yb)+d(F,t)+w)*Math.pow(q,.8),B=((Math.cos(f)>0?rf(yb):rs(yb))+d(F,t)+w)*Math.pow(q,.8);return[A*Math.sin(f),i>m?e+.004:y,B*Math.cos(f)-.002]},c||((p,i)=>i>m?toi:M),{kin:true})}
  if(k==='len'||k==='lentai'){
    vo(()=>.034,(f,t)=>.018+.004*(1-t)+(ct>1?.0011*Math.cos(f*(n/2)):0),(p,i,j)=>i>m?toi:o.socMu&&(i%3===1)?mauCua(o.socMu):dam(M,j%2?.93:1.05))
    const cp=mauCua(o.phuMu||dam(M,.82)),R=.0065,hv=ct?[0,1,2,3,4,5]:[0,2,4];g.luoi(hv.length-1,n,(q,j)=>{const i=hv[q], f=j/n*2*PI,F=f>PI?f-2*PI:f,y=[.018,.02,.036,.05,.053,.05][i]+.004*Math.cos(F)-.006*(1-Math.cos(F)),d=[.016,.0235,.026,.024,.019,.012][i]+(ct>1?.0012*(j%2):0);return[(H.a(.03)+d)*Math.sin(f),y,((Math.cos(f)>0?H.tr(.03):H.sau(.03))+d)*Math.cos(f)-.002]},(p,i,j)=>dam(cp,j%2?.86:1.05),{kin:true})
    if(k==='lentai')g.luoi(ct>1?7:4,ct>1?14:7,(i,j)=>{const M2=ct>1?7:4,N=ct>1?14:7,a=i/M2*PI,b=j/N*2*PI,r=.026*(1+(ct>1?.12*Math.sin(i*4+j*5):0));return[r*Math.sin(a)*Math.sin(b),.158+r*Math.cos(a),-.004+r*Math.sin(a)*Math.cos(b)]},(p,i,j)=>dam(o.phuMu||'#f3eee2',(i+j)%2?.88:1.04),{kin:true})
  }
  if(k==='coi'){
    vo(()=>.05,(f,t)=>.024+.004*(1-t));if(ct>0)g.xuyen(H.a(.05)+.0245,.12,.0045,.056,dam(M,.72),n,5,{cao:2,z:-.004})
    g.luoi(3,n,(i,j)=>{const f=j/n*2*PI,c=Math.cos(f),r=[0,.022,.041,.042][i],y=.052-[0,.007,.02,.024][i]-(c>0?.006:.01)*c*c*i/3;return[(H.a(.05)+.022+r)*Math.sin(f),y,((c>0?H.tr(.05):H.sau(.05))+.022+r*(c>0?1.15:1.05))*c-.002]},M,{kin:true,haiMat:ct>0?.003:0,mauTrong:'#4c5036',huong:[0,1,0]});if(ct>0)g.cau([0,.15,-.003],.009,toi,[1,.6,1],7);if(ct>1)for(const s of[-1,1])g.day([[s*.092,.04,.0],[s*.078,-.03,.012],[s*.045,-.095,.03],[0,-.118,.038]],.0028,'#3c3524',8,4)
  }
  if(k==='non'){
    const R=.212,y0=.045,h=.158,mm=ct>1?16:ct?6:3;g.luoi(mm,n,(i,j)=>{const t=i/mm,f=j/n*2*PI,r=R*t;return[r*Math.sin(f),y0+h*(1-t)-.004*Math.sin(t*PI)*-1,r*Math.cos(f)-.006]},(p,i,j)=>dam(M,(i%2&&ct>1?.83:1)*(ct>1?.95+.07*Math.sin(j*2.3):1)),{kin:true,haiMat:.003,mauTrong:dam(M,.74),huong:[0,1,0]})
    if(ct>0)g.xuyen(R,R,.0035,y0,dam(M,.72),n,4,{z:-.006})
    if(ct>0)for(const s of[-1,1])g.day([[s*.13,.095,.0],[s*.086,-.0,.012],[s*.062,-.075,.03],[s*.03,-.112,.04],[0,-.121,.042]],ct>1?.0042:.005,o.quaiNon||'#d5568c',ct>1?10:5,4)
  }
  if(k==='luoi'){
    vo(f=>.046-.012*(1-Math.cos(f))*.5,(f,t)=>.0165+.007*(1-t)*(Math.cos(f)>0?1.4:.6),(p,i,j)=>i>m?toi:ct>1&&j%(n/4|0)===0?dam(M,.8):M)
    g.luoi(4,ct>1?14:6,(i,j)=>{const N=ct>1?14:6,u=j/N*2-1,t=i/4,f=u*1.12,r=H.tr(.045)+.013,L=.076*Math.pow(Math.cos(u*1.2),.55)*t;return[(H.a(.045)+.013)*Math.sin(f)*(1-.02*t),.047-.012*t*t-.018*u*u*t-.004*(1-Math.cos(f)),(r+L)*Math.cos(f*(1-.35*t))-.002-.012*t*u*u]},(p,i)=>dam(o.phuMu||M,i===4?.8:.94),{haiMat:.003,huong:[0,1,0]});g.cau([0,.142,-.002],.0065,toi,[1,.6,1],6)
    if(ct>1)g.trong(M4().makeRotationX(-.35).setPosition(0,.078,H.tr(.07)+.0265),()=>g.luoi(1,10,(i,j)=>[i*.015*Math.sin(j*.6283),i*.013*Math.cos(j*.6283),.001-.003*i],'#f4efe2',{kin:true,huong:[0,0,1]}))
  }
  if(k==='noi'){vo(f=>.058-.008*Math.sin(f),(f,t)=>.016+.03*Math.sin(t*PI)*(1-.35*Math.sin(f)*-1));g.cau([-.01,.147,-.01],.005,toi,[1,1.6,1],5)}
  if(k==='xep'){
    // khăn đóng: các lớp vải xếp quanh đầu, trước trán bắt chéo hình chữ nhân
    const L=ct>1?6:ct?3:2;for(let q=0;q<L;q++){const y=ct?.05+q*(.05/(L-1)):.062+q*.028,d=.0155+.0045*Math.sin((q+.5)/L*PI)+q*.0012;g.luoi(n,ct>1?6:ct?4:3,(i,j)=>{const N=ct>1?6:ct?4:3,f=i/n*2*PI,b=j/N*2*PI,r=.0058*(6/L*.75+.3),F=f>PI?f-2*PI:f,hh=.013*Math.exp(-((F/.32)**2))*(q/L*1.2-.15);const c=Math.cos(f),R=d+r*Math.cos(b);return[(H.a(.06)+R)*Math.sin(f),y+r*1.25*Math.sin(b)-hh+.004*c,((c>0?H.tr(.06):H.sau(.06))+R)*c-.002]},dam(M,q%2?.82:1.12),{kin:true})}
  }
  if(k==='van'){g.luoi(n,ct>1?10:ct?5:4,(i,j)=>{const N=ct>1?10:ct?5:4,f=i/n*2*PI,b=j/N*2*PI,c=Math.cos(f),r=.0185*(1+(ct>1?.05*Math.sin(b*3+f*7):0)),R=.008+r*Math.cos(b);return[(H.a(.066)+R)*Math.sin(f),.077+r*1.02*Math.sin(b)-.012*(c<0?-c:0),((c>0?H.tr(.066)-.004:H.sau(.066))+R)*c-.002]},(p,i,j)=>dam(M,.82+.35*((i+j*2)%5)/5),{kin:true});g.cau([-.05,.074,-.1],.014,dam(M,.9),[1.3,.8,.8],7)}
  if(k==='mo'||k==='ran'&&!o.ranCo){
    // khăn trùm: ôm đầu, chừa khuôn mặt, nhọn giữa trán, buộc dưới cằm hoặc sau gáy
    const N=n,mm=m+1,mep=f=>{const a=Math.abs(f);return a<.62?.062+(k==='mo'?-.012*(1-a/.62):.004):a<1.15?.062-.135*muot(.62,1.12,a):-.085}
    g.luoi(mm+1,N,(i,j)=>{const f=j/N*2*PI,F=f>PI?f-2*PI:f,a=Math.abs(F),t=Math.min(1,i/mm),e=ngang(H,F,Math.max(-.085,mep(F))),d=.0105+(ct<2?.006:0)+.007*(1-t)+(a>1.2?.02*muot(.3,-.7,PI/2+(e-PI/2)*t):0)+.0012*Math.sin(f*9)
      return ngoai(H,F,PI/2+(e-PI/2)*t,i>mm?-.002:i?d:.0175)},(p,i,j)=>i>mm?toi:k==='ran'?((i+j)%2?M:(i%2?mauCua(o.phuMu||'#2a2a30'):dam(M,.8))):dam(M,1+.12*Math.sin(j*1.7)),{kin:true})
    if(ct<1)return
    for(const s of[-1,1])g.day([[s*.074,-.035,.03],[s*.062,-.085,.05],[s*.024,-.122,.066],[0,-.128,.066]],t=>[.012-.004*t,.005],dam(M,.95),ct>1?8:4,ct>1?7:4);g.cau([0,-.128,.068],.0115,M,[1.2,.8,.7],7);for(const s of[-1,1])g.day([[0,-.128,.07],[s*.014,-.16,.082],[s*.02,-.195,.088]],t=>[.004+.009*t,.0025],M,4,5)
  }
  if(k==='bao'){vo(f=>.03-.018*(1-Math.cos(f))*.5,(f,t)=>.031+.008*(1-t),(p,i,j)=>i>m?'#1c1c1e':Math.abs(p[0])<.012&&p[1]>.05?mauCua(o.phuMu||'#f3efe4'):M);if(ct>0){g.luoi(3,ct>1?14:6,(i,j)=>{const N=ct>1?14:6,u=j/N*2-1,t=i/3,f=u*1.15;return[(H.a(.03)+.032+.004*t)*Math.sin(f),.046-.013*t-.01*u*u*t,(H.tr(.03)+.031+.035*t*Math.cos(u*1.3))*Math.cos(f)]},'#23252a',{haiMat:.003,huong:[0,1,0]});for(const s of[-1,1])g.day([[s*.09,.03,.0],[s*.075,-.03,.015],[s*.04,-.1,.035],[0,-.12,.04]],.004,'#1c1c1e',8,4)}}
  if(k==='ket'){vo(()=>.05,(f,t)=>.012);g.xuyen(H.a(.05)+.013,.103,.011,.066,'#1d2c4c',n,6,{cao:1.6,z:-.004});g.luoi(3,n,(i,j)=>{const f=j/n*2*PI,c=Math.cos(f),r=[.09,.122,.118,0][i],y=[.085,.106,.118,.122][i]+.012*c*(i?1:0);return[r*Math.sin(f),y,r*1.12*c-.002]},M,{kin:true});g.luoi(2,8,(i,j)=>{const u=j/4-1,f=u*1.05;return[(H.a(.05)+.016)*Math.sin(f),.056-.014*i-.008*u*u*i,(H.tr(.05)+.014+.022*i*Math.cos(u*1.3))*Math.cos(f)]},'#15181f',{haiMat:.002,huong:[0,1,0]});g.cau([0,.078,H.tr(.05)+.027],.0095,'#e9c24a',[1,1.1,.4],8)}
  if(k==='xo'){// khăn xô: chụp kín đầu, đai gấp dày quanh trán
    vo(()=>.045,(f,t)=>.017+.012*Math.sin(t*PI)*(ct?1:.6));vongKhan(g,H,n,.026,.072,.0245,(p,i,j)=>dam(M,(j%2?.9:1.08)*(i>1?1.05:.92)),.007)
  }
  if(k==='bang'||k==='bimat'){// khăn buộc: dải quanh trán (hoặc ngang mắt), nút và hai đuôi sau gáy
    const y=k==='bang'?.046:-.018;vongKhan(g,H,n,y,y+(k==='bang'?.034:.044),k==='bang'?.021:.0165,(p,i,j)=>dam(M,j%2?.92:1.05),k==='bang'?.01:0)
    const z=-(H.sau(y)+.026);if(ct>0){g.cau([0,y+.012,z],.014,dam(M,.9),[1.2,.9,.7],7);for(const s of[-1,1])g.luoi(3,1,(i,j)=>[s*(.008+.022*i/3)+(j-.5)*.022,y+.008-.1*i/3*(s>0?1:.75),z-.012*Math.sin(i*1.1)-.006],dam(M,s>0?1:.86),{haiMat:.002,huong:[0,0,-1]})}
  }
  if(k==='chuon'){// mũ cánh chuồn: thân ôm đầu, chóp sau cao hơn, hai cánh ngang phía sau, bông vàng trước trán
    vo(()=>.034,(f,t)=>.019+.003*(1-t));g.cau([0,.115,-.052],.066,dam(M,1.25),[1.02,1.05,.72],ct>1?14:ct?9:5)
    for(const s of[-1,1])g.luoi(ct>1?8:3,2,(i,j)=>{const m=ct>1?8:3,t=i/m,w=.026*Math.sqrt(Math.max(0,1-(t*2-1)**2))+.004;return[s*(.07+.17*t),.062+.012*t+(j-1)*w,-.088-.012*t]},dam(M,1.35),{haiMat:.004,huong:[0,0,1]})
    vongKhan(g,H,n,.034,.05,.0225,'#c9992e');if(ct>0)g.cau([0,.072,H.tr(.07)+.026],.013,'#f0c24a',[1.2,1.1,.5],7)
  }
  if(k==='nit'){const c=M;for(let i=0;i<7;i++){const a=(i/6-.5)*2.1,x=(H.a(.05)+.017)*Math.sin(a)*1.02,y=.058+.052*Math.cos(a);hoaTheu(g,[x,y+.012,.045*Math.cos(a)],[Math.sin(a)*.6,.7,1],.0135,i%2?c:'#fff4e0','#e8902a',ct)}}
}
export const dungKinh=(g,o,ct=2)=>{
  if(!o.kinh||ct<1)return;const H=dangDau(o),c=mauCua(o.kinh===true||o.kinh===1?'#2b2320':o.kinh),ram=o.kieuKinh==='ram',F=H.F
  for(const s of[-1,1]){const z=F(.0325,.005)+.0125;g.trong(M4().makeRotationY(s*.16).setPosition(s*.0325,.003,z),()=>{g.luoi(ct>1?22:12,ct>1?5:3,(i,j)=>{const N=ct>1?22:12,J=ct>1?5:3,a=i/N*2*PI,b=j/J*2*PI,e=o.kieuKinh==='tron'?1:.8,w=.0225*Math.sign(Math.sin(a))*Math.pow(Math.abs(Math.sin(a)),e),h=.0185*Math.sign(Math.cos(a))*Math.pow(Math.abs(Math.cos(a)),e),r=.0015;return[w*(1+r*Math.cos(b)/.02),h*(1+r*Math.cos(b)/.02),r*Math.sin(b)]},c,{kin:true});if(ram)g.luoi(1,14,(i,j)=>[i*.0222*Math.sin(j*.4488),i*.0182*Math.cos(j*.4488),0],'#17191c',{kin:true,haiMat:true,huong:[0,0,1]})})
    g.day([[s*.0545,.008,z-.004],[s*(H.a(.01)+.004),.009,z-.028],[s*(H.a(.0)+.004),.006,-.004],[s*(H.a(-.01)+.002),-.012,-.018]],.0014,c,7,3)}
  g.day([[-.0105,.006,F(.0,.006)+.0095],[0,.0085,F(0,.0085)+.0045],[.0105,.006,F(.0,.006)+.0095]],.0014,c,5,3)
}
// ===== KHĂN CỔ, TÚI, PHỤ KIỆN gắn vào thân =====
export const KHAN={len:'Khăn len',ran:'Khăn rằn',do:'Khăn quàng đỏ',lua:'Khăn lụa'}
export const dungKhan=(g,o,than,ct=2)=>{
  if(!o.khan)return;const k=o.khan,M=mauCua(o.mauKhan||{len:'#b8332c',ran:'#ece7da',do:'#d2201c',lua:'#e8c26a'}[k]),P=mauCua(o.phuKhan||(k==='ran'?'#26262c':dam(M,.75))),n=[6,12,24,32][ct],Z=than.Z,ho=(AO[o.ao]||{}).co==='cao'?.018:0
  const c=(p,i,j)=>k==='ran'?((i%2)+(j%2)===1?pha(M,P,.5):i%2?P:M):k==='len'?dam(i%4===3&&o.phuKhan?P:M,j%2?.88:1.05):M
  if(k==='do'){g.trong(M4().makeRotationX(.2).setPosition(0,.548,.004),()=>g.xuyen(.062,.064,.0085,0,M,n,5));for(const s of[-1,1])g.luoi(4,2,(i,j)=>{const t=i/4,y=.515-.13*t,x=s*(.004+.04*t+(j-1)*(.008+.014*t*(1-t*.6)));return[x,y,Math.max(Z(x,y),.06*(1-t))+.009]},M,{huong:[0,0,1],haiMat:true});g.cau([0,.522,.078],.012,M,[1.1,.9,.8],8);return}
  // vòng quanh cổ hai lớp và đuôi khăn thả trước ngực
  const lop=ct>1?2:1,d=k==='lua'?.015:.0235;for(let q=0;q<lop;q++)g.trong(M4().makeRotationFromEuler(new T.Euler(.2-q*.24,0,q?.07:-.05)).setPosition(0,.553+q*.024,.004),()=>g.luoi(n,ct>1?8:ct?5:3,(i,j)=>{const J=ct>1?8:ct?5:3,f=i/n*2*PI,b=j/J*2*PI,r=d*(1+(ct>1?.09*Math.sin(f*5+q*2)+.05*Math.sin(b*3+f*2):0)),R=.066+ho-q*.004;return[(R+r*.85*Math.cos(b))*Math.sin(f),r*1.05*Math.sin(b)*.9,(R*1.03+r*.85*Math.cos(b))*Math.cos(f)]},c,{kin:true}))
  const dai=k==='lua'?.2:.3,W=k==='lua'?.022:.034,ds=k==='lua'?[[.0,0]]:[[.038,0],[-.006,.07]]
  for(const[x0,ng]of ds){const m=ct>1?12:ct?4:2,N=ct>1?6:ct?2:1;g.luoi(m,N,(i,j)=>{const t=i/m,y=.535-(dai-ng)*t,x=x0+.012*Math.sin(t*3)+(j/N*2-1)*W*(.75+.3*t);return[x,y,Math.max(Z(x,Math.min(y,.5)),.085*(1-t*3))+.013+(j%2?.0035:0)*(ct>1?1:0)]},(p,i,j)=>i===m&&k==='len'?P:c(p,i,j),{huong:[0,0,1],haiMat:.004})
    if(ct>1&&k==='len')for(let i=0;i<7;i++){const x=x0+.0015+(i/6*2-1)*W*.98,y=.535-(dai-ng);g.day([[x,y+.004,Z(x,y)+.015],[x+.002*Math.sin(i*3),y-.035,Z(x,y-.03)+.013]],.0026,i%2?M:P,2,3)}}
}
export const TUI={cheo:'Túi đeo chéo',lo:'Ba lô',lan:'Làn đan tay'}
export const dungTui=(g,o,than,ct=2)=>{
  if(!o.tui)return;const M=mauCua(o.mauTui||{cheo:'#6a4a30',lo:'#33475f'}[o.tui]),{Z,rw,rs}=than
  if(o.tui==='cheo'){const v=VAI(o)*.62;g.day([[-v,.49,.02],[-v*.75,.43,Z(.07,.43)+.01],[0,.26,Z(0,.26)+.009],[.1,.09,Z(.1,.09)+.012],[.17,-.02,.03],[.13,.1,-.1],[0,.3,-rs(.3)-.012],[-v*.8,.45,-.085],[-v,.49,.0]],[.0105,.0035].length?()=>[.0035,.011]:0,dam(M,.8),ct>1?30:12,ct>1?6:4);g.hop(.055,.13,.17,rw(-.06)+.03,-.1,.03,M,[0,0,.05]);g.hop(.012,.075,.174,rw(-.06)+.056,-.07,.03,dam(M,.82),[0,0,.05]);g.cau([rw(-.06)+.064,-.1,.03],.008,'#d8b45a',[.5,1,1],7)}
  if(o.tui==='lo'){const n=ct>1?16:9;g.luoi(ct>1?10:5,n,(i,j)=>{const m=ct>1?10:5,t=i/m,f=j/n*2*PI,k=Math.pow(Math.sin(kep(t*.96+.02)*PI),.32),e=.7;return[.13*k*Math.sign(Math.sin(f))*Math.pow(Math.abs(Math.sin(f)),e),.02+.42*t,-rs(.25)-.07+.072*k*Math.sign(Math.cos(f))*Math.pow(Math.abs(Math.cos(f)),e)]},(p,i)=>dam(M,i%5===0?.8:1),{kin:true});g.hop(.17,.14,.03,0,.13,-rs(.25)-.145,dam(M,.86));for(const s of[-1,1])g.day([[s*.075,.44,-.1],[s*.095,.485,-.02],[s*.1,.4,Z(.1,.4)+.012],[s*.115,.24,Z(.115,.24)+.01],[s*.14,.12,.02],[s*.12,.08,-.1]],()=>[.017,.0045],dam(M,.72),ct>1?16:7,ct>1?6:4)}
}
// đầu đủ bộ: da, tóc, mũ, kính; khung gốc giữa sọ
export const dungDauDu=(g,o,ct=2)=>{
  g.daiMat=dangDau({tuoi:2,...o}).daiMat;const H=dungDau(g,o,ct),m=o.mu
  if(m==='mo'||m==='ran'&&!o.ranCo){if(ct>1&&m==='mo')g.trong(M4(),()=>{})}
  else{
    // đội mũ trùm thì chỉ giữ phần tóc ló ra dưới mũ
    const trum=['len','lentai','coi','luoi','noi','bao','ket','xo','chuon'].includes(m)
    if(trum){const o2={...o,kieu:({hoi:'hoi',ngan:'cua',re:'cua',vuot:'cua',xoan:'vai',bui:'bui'}[o.kieu||'ngan'])||o.kieu,buiCao:0};if(o2.kieu==='cua'){o2.kieu='cua'}dungToc(g,o2,H,ct)}
    else dungToc(g,o,H,ct)
  }
  dungMu(g,o,ct);dungKinh(g,o,ct);g.daiMat=1;return H
}
