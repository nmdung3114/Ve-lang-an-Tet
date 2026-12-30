// Thợ dựng nhà cho đường làng: mỗi căn là một bản mô tả, dựng đủ bốn mặt tường, cửa khoét thật, ban công, mái, mái hiên, cổng rào.
// Khung của một căn: gốc ở chân mặt tiền; +x ra phía đường, y lên, u sang phải khi đứng ngoài đường nhìn vào nhà (u = -z).
import*as D from'./main.js'
import{N,gieo,ng,chon,oCua,oLuoi,oBien,NHE}from'./van_nha.js'
const{T,V,PI,M,B,L,LF,K,ins,TM,long,coTo,SHOP,DANHA}=D

// ===== kho tam giác của căn đang dựng =====
let kho=new Map(),lechU=0,lechV=0
const ngan=k=>{let o=kho.get(k);if(!o&&!M[k])throw Error('chưa có vật liệu '+k);if(!o)kho.set(k,o={p:[],n:[],c:[],t:[]});return o}
const CM=new Map()
// đổi mã màu ra số, có nhớ lại; nhận cả mảng [r,g,b]
const mau=c=>{if(Array.isArray(c))return c;let m=CM.get(c);if(!m){const q=new T.Color(c);CM.set(c,m=[q.r,q.g,q.b])}return m}
export const dam=(c,k)=>{const m=mau(c);return[m[0]*k,m[1]*k,m[2]*k]}
// tam giác: ba đỉnh, ba màu, ba toạ độ vân
const tg=(o,a,b,c,ma,mb,mc,ta,tb,tc)=>{
  const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2]
  let x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;const l=Math.hypot(x,y,z)||1;x/=l;y/=l;z/=l
  o.p.push(...a,...b,...c);o.n.push(x,y,z,x,y,z,x,y,z);o.c.push(...ma,...mb,...mc);o.t.push(...ta,...tb,...tc)
}
// tứ giác: trái dưới, phải dưới, phải trên, trái trên (nhìn từ phía ngoài); c2 là màu mép trên
export const tu=(k,a,b,c,d,m,t,m2)=>{
  const o=ngan(k),p=mau(m),q=m2?mau(m2):p
  if(!t){
    if(!M[k])throw Error('chưa có vật liệu '+k)
    const z=1/(M[k].userData.sz||1),l=Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2])*z,h=Math.hypot(d[0]-a[0],d[1]-a[1],d[2]-a[2])*z
    t=[lechU,lechV,lechU+l,lechV,lechU+l,lechV+h,lechU,lechV+h]
  }else if(t.length===4)t=[t[0],t[1],t[2],t[1],t[2],t[3],t[0],t[3]]
  tg(o,a,b,c,p,p,q,[t[0],t[1]],[t[2],t[3]],[t[4],t[5]]);tg(o,a,c,d,p,q,q,[t[0],t[1]],[t[4],t[5]],[t[6],t[7]])
}
// tấm atlas cửa quay ra đường
export const o1=(ten,x,u0,u1,y0,y1,m='#ffffff',k='cua')=>tu(k,[x,y0,-u0],[x,y0,-u1],[x,y1,-u1],[x,y1,-u0],m,k==='luoi'?oLuoi(ten):oCua(ten))
// khối hộp
export const hop=(k,x0,x1,y0,y1,u0,u1,c,bo='')=>{
  const z0=-u0,z1=-u1,f=(a,b,p,q,m)=>tu(k,a,b,p,q,m)
  f([x1,y0,z0],[x1,y0,z1],[x1,y1,z1],[x1,y1,z0],c)
  if(!bo.includes('s'))f([x0,y0,z1],[x0,y0,z0],[x0,y1,z0],[x0,y1,z1],dam(c,.85))
  f([x0,y0,z0],[x1,y0,z0],[x1,y1,z0],[x0,y1,z0],dam(c,.92));f([x1,y0,z1],[x0,y0,z1],[x0,y1,z1],[x1,y1,z1],dam(c,.92))
  if(!bo.includes('t'))f([x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1],c)
  if(!bo.includes('d'))f([x0,y0,z1],[x1,y0,z1],[x1,y0,z0],[x0,y0,z0],dam(c,.7))
}
// ống tròn giữa hai điểm [x,y,u]
export const ong=(k,a,b,r,c,n=6,r2=r)=>{
  const P=[a[0],a[1],-a[2]],Q=[b[0],b[1],-b[2]],d=V(Q[0]-P[0],Q[1]-P[1],Q[2]-P[2]).normalize(),e=Math.abs(d.y)>.9?V(1,0,0):V(0,1,0)
  const s=V().crossVectors(d,e).normalize(),t=V().crossVectors(s,d)
  if(NHE&&r<.2)n=Math.max(3,n-2)
  const v=(O,g,i)=>{const w=i/n*2*PI,C=Math.cos(w)*g,S=Math.sin(w)*g;return[O[0]+s.x*C+t.x*S,O[1]+s.y*C+t.y*S,O[2]+s.z*C+t.z*S]}
  for(let i=0;i<n;i++)tu(k,v(P,r,i+1),v(P,r,i),v(Q,r2,i),v(Q,r2,i+1),dam(c,.88+.2*((i*2)%n)/n))
}
// chỏm cầu nhỏ, viên bi, chóp
export const cau=(k,x,y,u,r,c,sy=1,n=NHE?6:8)=>{const m=n>>1;for(let i=0;i<m;i++)for(let j=0;j<n;j++){const f=(a,b)=>{const h=a/m*PI,w=b/n*2*PI;return[x+r*Math.sin(h)*Math.cos(w),y-r*sy*Math.cos(h),-u+r*Math.sin(h)*Math.sin(w)]};tu(k,f(i,j+1),f(i,j),f(i+1,j),f(i+1,j+1),dam(c,.8+.25*i/m))}}
export const chop=(k,x,y,u,r,h,c,n=4,q=PI/4)=>{for(let j=0;j<n;j++){const f=b=>{const w=q+b/n*2*PI;return[x+r*Math.cos(w),y,-u+r*Math.sin(w)]};const o=ngan(k),m=dam(c,.85+.15*(j%2));tg(o,f(j+1),f(j),[x,y+h,-u],m,m,mau(c),[0,0],[.2,0],[.1,.2])}}

// ===== tường có khoét lỗ =====
// chất liệu: chuỗi tên vân lát được ('son','moc','ximang') hoặc tên ô atlas ('damay','daden','gachdo'...) kèm cỡ viên
const VIEN={damay:1.1,daden:.9,dadenvan:1.2,danau:.8,gachthe:1,gachdo:1.2,gachtho:1.6,gachtrang:1.3,gachhoa:.9,gachlat:1.6,vango:1.3,dabia:1.4,tranh:3,giay:1.4}
const LAT=new Set(['son','moc','ximang','ngoicu','ngoimoi','tuong','cu','da','ton'])
// màu tối dần ở chân tường và sát mái
const bong=(y,H,k)=>k==='moc'?(y<.02?.5:y<.5?.8:y>H-.03?.78:1):y<.02?.62:y<.5?.86:y>H-.03?.9:1
// từ điểm mặt bằng (x0,u0) tới (x1,u1), nhìn từ ngoài là trái sang phải; lo: danh sách [t0,t1,y0,y1]
export const tuong=(k,x0,u0,x1,u1,y0,y1,c,lo=[])=>{
  const l=Math.hypot(x1-x0,u1-u0),dx=(x1-x0)/l,du=(u1-u0)/l,lat=LAT.has(k),sz=lat?0:VIEN[k]||1.2
  let ts=[0,l],ys=[y0,y1];if(y0<.1&&y1>1)ys.push(.42)
  for(const[a,b,e,f]of lo){ts.push(a,b);ys.push(e,f)}
  if(sz){for(let t=sz;t<l-.02;t+=sz)ts.push(t);for(let y=(Math.floor(y0/sz)+1)*sz;y<y1-.02;y+=sz)ys.push(y)}
  const gon=a=>a.sort((p,q)=>p-q).filter((v,i)=>!i||v-a[i-1]>1e-3)
  ts=gon(ts.map(t=>Math.min(l,Math.max(0,t))));ys=gon(ys.map(y=>Math.min(y1,Math.max(y0,y))))
  const q=sz?oCua(k):0,z=lat?1/(M[k].userData.sz||1):0
  for(let j=0;j<ys.length-1;j++){
    const a=ys[j],b=ys[j+1],m=(a+b)/2
    // gộp các ô liền nhau cùng hàng khi vân lát được
    for(let i=0;i<ts.length-1;i++){
      const t0=ts[i];let t1=ts[i+1];const trong=(p,r)=>lo.some(h=>(p+r)/2>h[0]&&(p+r)/2<h[1]&&m>h[2]&&m<h[3])
      if(trong(t0,t1))continue
      if(lat)while(i<ts.length-2&&!trong(ts[i+1],ts[i+2])){i++;t1=ts[i+1]}
      const P=(t,y)=>[x0+dx*t,y,-(u0+du*t)]
      let uv
      if(lat)uv=[lechU+t0*z,lechV+a*z,lechU+t1*z,lechV+b*z]
      else{const f=(v,s)=>v/sz-Math.floor((s)/sz),mt=(t0+t1)/2;uv=[q[0]+(q[2]-q[0])*Math.max(0,f(t0,mt)),q[1]+(q[3]-q[1])*Math.max(0,f(a,m)),q[0]+(q[2]-q[0])*Math.min(1,f(t1,mt)),q[1]+(q[3]-q[1])*Math.min(1,f(b,m))]}
      tu(lat?k:'cua',P(t0,a),P(t1,a),P(t1,b),P(t0,b),dam(c,y0<.1?bong(a,y1,k):1),uv,dam(c,y0<.1?bong(b,y1,k):bong(b,y1,k)))
    }
  }
}

// ===== cửa =====
const SANG=new Set(['hang','hangtreo','phong','quanao','gas','kinh','nhomtrang','nhomden','kinhgo','xuong'])
// lòng nhà mở: hộp sâu có tranh nền ở vách trong
const longNha=(x,u0,u1,y0,y1,nen,sau=2.4,toi='#8a8478')=>{
  const X=x-sau,s=SANG.has(nen)?'cuasang':'cua'
  o1(nen,X,u0,u1,y0,y1,'#d8d2c6',s)
  tu('son',[x,y0,-u0],[X,y0,-u0],[X,y1,-u0],[x,y1,-u0],dam(toi,.5),0,dam(toi,.26));tu('son',[X,y0,-u1],[x,y0,-u1],[x,y1,-u1],[X,y1,-u1],dam(toi,.5),0,dam(toi,.26))
  tu('son',[x,y0,-u0],[x,y0,-u1],[X,y0,-u1],[X,y0,-u0],dam('#a8a296',.62),0,dam('#a8a296',.25));tu('son',[X,y1,-u0],[X,y1,-u1],[x,y1,-u1],[x,y1,-u0],dam(toi,.4))
}
// q: {k tên ô atlas, u tâm, y chân, w, h, sau độ lõm, vien màu khuôn, ov có ô văng, mo cánh mở, canh ô atlas của cánh, khep:[trái,phải], long:nền trong}
const cuaVao=(x,q,mt)=>{
  const u0=q.u-q.w/2,u1=q.u+q.w/2,y0=q.y||0,y1=y0+q.h,r=q.sau??.15,m=dam(mt,.66)
  if(q.k==='trong'){
    longNha(x-.02,u0,u1,y0,y1,q.long||'phong',q.day||2.4,q.vach)
    for(const[i,s]of[[0,u0],[1,u1]]){const f=(q.khep||[0,0])[i];if(f){const a=i?u1-q.w*f:u0,b=i?u1:u0+q.w*f,e=oCua(q.canh||'xepbac'),n=i?[e[2]-(e[2]-e[0])*f*1.6,e[1],e[2],e[3]]:[e[0],e[1],e[0]+(e[2]-e[0])*f*1.6,e[3]];const Z=8;for(let j=0;j<Z;j++){const a0=a+(b-a)*j/Z,b0=a+(b-a)*(j+1)/Z,xa=x-.08-(j%2)*.07,xb=x-.08-((j+1)%2)*.07;tu('cua',[xa,y0,-a0],[xb,y0,-b0],[xb,y1,-b0],[xa,y1,-a0],q.mc||'#ffffff',[n[0]+(n[2]-n[0])*j/Z,n[1],n[0]+(n[2]-n[0])*(j+1)/Z,n[3]])}}void s}
  }else{
    for(const[a,b]of[[[x,-u0],[x-r,-u0]],[[x-r,-u1],[x,-u1]]])tu('son',[a[0],y0,a[1]],[b[0],y0,b[1]],[b[0],y1,b[1]],[a[0],y1,a[1]],m)
    tu('son',[x-r,y1,-u0],[x-r,y1,-u1],[x,y1,-u1],[x,y1,-u0],dam(m,.7));if(y0>.05)tu('son',[x,y0,-u0],[x,y0,-u1],[x-r,y0,-u1],[x-r,y0,-u0],dam(mt,.9))
    const n=q.ghep||1;for(let i=0;i<n;i++)o1(q.k,x-r,u0+q.w*i/n,u0+q.w*(i+1)/n,y0,y1,q.mc||'#ffffff',SANG.has(q.k)?'cuasang':'cua')
  }
  if(q.vien){const c=q.vien,g=q.dv||.07,e=.025;hop('son',x,x+e,y1,y1+g,u0-g,u1+g,c,'s');for(const[a,b]of[[u0-g,u0],[u1,u1+g]])hop('son',x,x+e,y0,y1,a,b,c,'sdt');if(y0>.05)hop('son',x,x+e*2.4,y0-g,y0,u0-g*1.3,u1+g*1.3,c,'s')}
  if(q.ov){hop('ximang',x,x+(q.ov===true?.42:q.ov),y1+.09,y1+.16,u0-.2,u1+.2,dam('#b9b2a4',.9))}
  // hai cánh mở áp vào tường
  if(q.mo){const e=oCua(q.canh||'chopxanh'),w2=q.w/2,t=q.mo===true?.5:q.mo;for(const s of[-1,1]){const a=s<0?u0:u1,cx=x+Math.sin(t)*w2,cu=a+s*Math.cos(t)*w2,h=(e[0]+e[2])/2;tu('cua',...(s<0?[[cx,y0,-cu],[x+.02,y0,-a],[x+.02,y1,-a],[cx,y1,-cu]]:[[x+.02,y0,-a],[cx,y0,-cu],[cx,y1,-cu],[x+.02,y1,-a]]),'#ffffff',s<0?[e[0],e[1],h,e[3]]:[h,e[1],e[2],e[3]])}}
}

// ===== lan can =====
const TRANG='#e4e1d6'
export const lanCan=(kieu,x,y,u0,u1,c=TRANG,h=.85)=>{
  const l=u1-u0
  if(kieu==='tien'){hop('son',x-.1,x+.1,y,y+.1,u0,u1,c,'');hop('son',x-.11,x+.11,y+h-.1,y+h,u0-.03,u1+.03,c,'');const n=Math.max(1,Math.round(l/.24)),k=(h-.2)/.72;for(let i=0;i<=n;i++)ins('tien',TM(V(x,y+.1,-(u0+l*i/n)),0,[1.25,k,1.25]).premultiply(D.L.cur));return}
  if(kieu==='xay'){hop('son',x-.07,x+.07,y,y+h,u0,u1,c,'');hop('ximang',x-.12,x+.12,y+h,y+h+.07,u0-.03,u1+.03,c);return}
  if(kieu==='lo'){// tường lan can khoét ô
    hop('moc',x-.07,x+.07,y,y+.26,u0,u1,c,'');hop('moc',x-.07,x+.07,y+h-.22,y+h,u0,u1,c,'');const n=Math.max(1,Math.round(l/.75));for(let i=0;i<=n;i++){const a=u0+(l-.3)*i/n;hop('moc',x-.07,x+.07,y+.26,y+h-.22,a,a+.3,c,'td')}return}
  if(kieu==='inox'){for(const q of[.22,.42,.62,h])ong('kim',[x,y+q,u0],[x,y+q,u1],q===h?.03:.018,c,5);const n=Math.max(1,Math.round(l/1.1));for(let i=0;i<=n;i++)ong('kim',[x,y,u0+l*i/n],[x,y+h,u0+l*i/n],.022,c,5);return}
  if(kieu==='kinh'){tu('cuasang',[x,y+.05,-u0],[x,y+.05,-u1],[x,y+h-.08,-u1],[x,y+h-.08,-u0],'#cfe0e0',oCua('kinh'));ong('kim',[x,y+h,u0],[x,y+h,u1],.03,'#c8ccce',5);return}
  if(kieu==='luoi'){o1(chon(['o','nan']),x,u0,u1,y,y+h,c,'luoi');return}
  // sắt chấn song đứng, cứ bốn thanh có một hoa giữa
  for(const q of[.08,h-.16,h])hop('kim',x-.014,x+.014,y+q-.014,y+q+.014,u0,u1,c,'');const n=Math.max(2,Math.round(l/.13));for(let i=0;i<=n;i++){const a=u0+l*i/n;thanh(x,a,y+.05,y+h,.011,c)}
}
// thanh sắt mảnh ba cạnh
const thanh=(x,u,y0,y1,r,c,nhon=0,cn)=>{const P=[[r,0],[-r*.6,r],[-r*.6,-r]];for(let i=0;i<3;i++){const a=P[i],b=P[(i+1)%3];tu('kim',[x+a[0],y0,-u+a[1]],[x+b[0],y0,-u+b[1]],[x+b[0],y1,-u+b[1]],[x+a[0],y1,-u+a[1]],dam(c,.85+.12*i));if(nhon){const o=ngan('kim'),m=mau(cn||c),z=[0,0];tg(o,[x+a[0]*2.2,y1,-u+a[1]*2.2],[x+b[0]*2.2,y1,-u+b[1]*2.2],[x,y1+nhon,-u],m,m,m,z,z,z)}}}
// ban công: q {u0,u1,ra độ nhô,k kiểu lan can,c màu, day bề dày sàn, mo màu mép sàn, cong bo tròn, tru:[màu gạch]}
const banCong=(x,y,q)=>{
  const{u0,u1}=q,r=q.ra||1,g=q.day||.13,mo=q.mo||'#cfc7b6'
  hop(q.ks||'ximang',x,x+r,y-g,y,u0,u1,mo,'s');hop('son',x+r-.02,x+r+.05,y-g-.07,y+.03,u0-.05,u1+.05,q.gio||mo,'')
  const k=q.k||'tien',c=q.c||TRANG,X=x+r-.1,h=q.h||.85
  if(k!=='trong'){
    lanCan(k,X,y+.02,u0+.08,u1-.08,c,h)
    for(const s of[-1,1]){const a=s<0?u0+.06:u1-.06;if(k==='tien'){hop('son',x,X,y+h-.08,y+h+.02,a-.08,a+.08,c,'');hop('son',x,X,y+.02,y+.1,a-.08,a+.08,c,'');const n=Math.max(1,Math.round(r/.26));for(let i=1;i<n;i++)ins('tien',TM(V(x+r*i/n,y+.1,-a),0,[1.25,(h-.2)/.72,1.25]).premultiply(D.L.cur))}else if(k==='xay'||k==='lo')hop('son',x,X,y,y+h,a-.06,a+.06,c,'');else for(const w of[.3,h])ong('kim',[x,y+w,a],[X,y+w,a],.018,c,4)}
    // trụ góc
    if(q.tru)for(const a of[u0+.12,u1-.12]){tuongTru(q.tru,X,a,.17,y,y+h+.12);hop('son',X-.22,X+.22,y+h+.12,y+h+.2,a-.22,a+.22,q.mt||TRANG)}
    else if(k==='tien')for(const a of[u0+.06,u1-.06])hop('son',X-.11,X+.11,y,y+h+.06,a-.11,a+.11,c,'d')
  }
}
const tuongTru=(k,x,u,r,y0,y1,c='#ffffff')=>{tuong(k,x+r,u-r,x+r,u+r,y0,y1,c);tuong(k,x+r,u+r,x-r,u+r,y0,y1,dam(c,.85));tuong(k,x-r,u+r,x-r,u-r,y0,y1,dam(c,.8));tuong(k,x-r,u-r,x+r,u-r,y0,y1,dam(c,.85))}

// ===== mái =====
// tấm tôn sóng: từ mép trong (xa,ya) ra mép ngoài (xb,yb) dọc u0..u1; k 'kim' là tôn sơn, 'ximang' là phi-bờ-rô
export const tonSong=(xa,ya,xb,yb,u0,u1,c,{b=.21,a=.03,k='kim',ri=0,cr='#8a6a58'}={})=>{
  if(NHE)b*=1.35
  const n=Math.max(2,Math.round((u1-u0)/b)*2),w=(u1-u0)/n
  for(let i=0;i<n;i++){
    const p=u0+i*w,q=p+w,e=i%2?a:-a,f=-e,s=(k==='kim'?1.35:1)*(.9+.2*(i%2)+ng(-.05,.05)),m=N()<ri?mau(cr):mau(c)
    tu(k,[xb,yb+e,-p],[xb,yb+f,-q],[xa,ya+f,-q],[xa,ya+e,-p],dam(m,s*.94),0,dam(m,s*1.05))
  }
}
// rèm tôn dọc mép hiên
const remTon=(x,y0,y1,u0,u1,c,{b=.21,a=.022,rach=0}={})=>{if(NHE)b*=1.35;const n=Math.max(2,Math.round((u1-u0)/b)*2),w=(u1-u0)/n;for(let i=0;i<n;i++){const p=u0+i*w,q=p+w,e=i%2?a:-a,s=1.35*(.86+.26*(i%2)+ng(-.04,.04)),d=rach?ng(0,rach):0;tu('kim',[x+e,y0+d,-p],[x-e,y0+d,-q],[x-e,y1,-q],[x+e,y1,-p],dam(c,s*.86),0,dam(c,s))}}
// mái hiên trước nhà
const hien=q=>{
  const{u0,u1,y=2.95,sau=1.5,rem=.36,c='#8f3a33'}=q,x=q.x||0,doc=(q.doc??.32)*(q.k||q.cong?1:1.3)
  if(q.k==='ngoi'){// hiên ngói nhỏ
    const d=Math.hypot(sau,doc),z=1/3.2;tu(q.vn||'ngoimoi',[x+sau,y-doc,-u0],[x+sau,y-doc,-u1],[x,y,-u1],[x,y,-u0],c||'#ffffff',[0,0,(u1-u0)*z,d*z]);tu('ximang',[x,y-.12,-u0],[x,y-.12,-u1],[x+sau,y-doc-.1,-u1],[x+sau,y-doc-.1,-u0],'#b8b0a0');hop('son',x+sau-.05,x+sau,y-doc-.13,y-doc-.01,u0,u1,q.vien||'#c9bda6','')
    for(const u of[u0,u1])tu('son',[x,y-.12,-u],[x+sau,y-doc-.12,-u],[x+sau,y-doc,-u],[x,y,-u],q.vien||'#c9bda6');return
  }
  if(q.cong){// hiên tôn giả ngói uốn cong
    const n=5;let P=[x,y];for(let i=1;i<=n;i++){const t=i/n,Q=[x+sau*Math.sin(t*PI/2),y-doc*(1-Math.cos(t*PI/2))*1.6];tonSong(P[0],P[1],Q[0],Q[1],u0,u1,c,{b:.26,a:.02});P=Q}remTon(P[0],P[1]-rem,P[1]+.02,u0,u1,dam(c,.92));return
  }
  tonSong(x,y,x+sau,y-doc,u0,u1,c,{k:q.k==='fibro'?'ximang':'kim',ri:q.ri||0,a:q.k==='fibro'?.045:.03,b:q.k==='fibro'?.26:.21})
  if(rem)remTon(x+sau,y-doc-rem,y-doc+.03,u0,u1,q.cr||c,{rach:q.rach||0});if(rem&&!q.hoBen)for(const u of[u0,u1])tu('kim',[x+.02,y-doc-rem*.4,-u],[x+sau,y-doc-rem,-u],[x+sau,y-doc,-u],[x+.02,y,-u],dam(q.cr||c,.8))
  // khung đỡ
  const n=Math.max(1,Math.round((u1-u0)/2.6));for(let i=0;i<=n;i++){const u=u0+.08+(u1-u0-.16)*i/n;ong('kim',[x,y-.06,u],[x+sau-.03,y-doc-.06,u],.02,'#7c8285',4);if(q.cot){if(i===0||i===n||q.cot>1)ong('kim',[x+sau-.12,0,u],[x+sau-.12,y-doc-.04,u],.035,q.cc||'#9aa0a2',6)}else ong('kim',[x,y-.75,u],[x+sau*.72,y-doc*.7-.06,u],.016,'#7c8285',4)}
  ong('kim',[x+sau-.06,y-doc-.06,u0],[x+sau-.06,y-doc-.06,u1],.02,'#7c8285',4)
}
// tấm mái ngói dốc: mép dưới (xb,yb) mép trên (xa,ya), chạy dọc u0..u1
const tamNgoi=(k,xb,yb,xa,ya,u0,u1,c)=>{const z=1/M[k].userData.sz,l=Math.hypot(xa-xb,ya-yb),q=ng(0,1);tu(k,[xb,yb,-u0],[xb,yb,-u1],[xa,ya,-u1],[xa,ya,-u0],c,[q,0,q+(u1-u0)*z,l*z]);const n=xa<xb?1:-1;tu('ximang',[xb,yb-.09,-(n>0?u0:u1)],[xb,yb-.09,-(n>0?u1:u0)],[xb,yb,-(n>0?u1:u0)],[xb,yb,-(n>0?u0:u1)],dam('#8a7464',.8))}
// thanh vuông chạy xiên giữa hai điểm (bờ nóc, bờ hồi)
const bo=(k,a,b,r,h,c)=>{const dx=b[0]-a[0],du=b[2]-a[2],l=Math.hypot(dx,du)||1,nx=-du/l*r,nu=dx/l*r,P=(p,s,y)=>[p[0]+nx*s,p[1]+y,-(p[2]+nu*s)];tu(k,P(a,1,h),P(b,1,h),P(b,-1,h),P(a,-1,h),c);tu(k,P(a,-1,-.06),P(b,-1,-.06),P(b,-1,h),P(a,-1,h),dam(c,.85));tu(k,P(b,1,-.06),P(a,1,-.06),P(a,1,h),P(b,1,h),dam(c,.85));tu(k,P(a,1,-.06),P(a,-1,-.06),P(a,-1,h),P(a,1,h),dam(c,.9));tu(k,P(b,-1,-.06),P(b,1,-.06),P(b,1,h),P(b,-1,h),dam(c,.9))}
// tường hồi tam giác, mặt ngoài quay theo dấu
const hoiTG=(k,a,b,c,m)=>{if(!LAT.has(k))k='moc';const z=1/(M[k].userData.sz||1),q=p=>[lechU+(p[0]+p[2])*z,lechV+p[1]*z];tg(ngan(k),a,b,c,dam(m,.92),dam(m,.92),dam(m,.8),q(a),q(b),q(c))}
const BON={inox(x,y,u){for(const s of[-.45,.45]){thanh(x,u+s,y,y+.55,.03,'#7d8488');hop('kim',x-.5,x+.5,y+.02,y+.07,u+s-.03,u+s+.03,'#7d8488')}ong('kim',[x,y+1,u-.75],[x,y+1,u+.75],.5,'#c9cfd4',12);for(const s of[-1,1])cau('kim',x,y+1,u+s*.72,.49,'#b9c0c6',1)},xanh(x,y,u){ong('son',[x,y+.1,u],[x,y+1.25,u],.6,'#2f6fc0',12);ong('son',[x,y+1.25,u],[x,y+1.5,u],.6,'#2a62ac',12,.2);for(let i=0;i<4;i++)ong('son',[x,y+.2+i*.28,u],[x,y+.24+i*.28,u],.63,'#255a9c',12)}}
// mái cả căn. q.k: 'bang','ngoi' (nóc dọc đường),'hoi' (đầu hồi ra đường),'doc' (một mái dốc ra trước),'tonhoi'
const maiNha=(w,sau,H,q,kt,mt)=>{
  const W=w/2,k=q.k||'bang',vn=q.vn||'ngoicu',c=q.c||'#ffffff'
  if(k==='ngoi'){
    const h=q.h||1.7,xn=-sau/2,r=q.ra??.4,dh=h/(sau/2)
    if(q.fibro){tonSong(xn,H+h,r,H-r*dh,-W-.1,W+.1,c,{k:'ximang',a:.045,b:.27});tonSong(xn,H+h,-sau-r,H-r*dh,-W-.1,W+.1,c,{k:'ximang',a:.045,b:.27})}
    else{tamNgoi(vn,r,H-r*dh,xn,H+h,-W-.04,W+.04,c);tamNgoi(vn,-sau-r,H-r*dh,xn,H+h,-W-.04,W+.04,c)}
    for(const s of[-1,1]){const a=[0,H,-s*W],b=[-sau,H,-s*W],n=[xn,H+h,-s*W];s>0?hoiTG(kt,a,b,n,mt):hoiTG(kt,b,a,n,mt);if(q.bo!==0){bo('moc',[r*.7,H-r*.7*dh,s*(W-.02)],[xn,H+h,s*(W-.02)],.13,.2,q.cbo||'#8d8678');bo('moc',[-sau-r*.7,H-r*.7*dh,s*(W-.02)],[xn,H+h,s*(W-.02)],.13,.2,q.cbo||'#8d8678')}}
    bo('moc',[xn,H+h-.02,-W],[xn,H+h-.02,W],.13,.17,q.cbo||'#83796c')
  }else if(k==='hoi'||k==='tonhoi'){
    const h=q.h||2.1,r=q.ra??.3,dh=h/W,g=(s)=>{const z=1/M[vn].userData.sz,l=Math.hypot(W+r*.6,h);const a=[r,H-r*.6*dh,-s*(W+r*.6)],b=[-sau-.1,H-r*.6*dh,-s*(W+r*.6)],p=[-sau-.1,H+h,0],o=[r,H+h,0];if(k==='tonhoi'){const n=Math.round(sau/.4);for(let i=0;i<n;i++){const t=i/n,e=(i+1)/n,F=(A,B,v)=>A.map((x,j)=>x+(B[j]-x)*v),d=i%2?.03:-.03,U=(P,y)=>[P[0],P[1]+y,P[2]];const m=dam(c,.92+.16*(i%2));s>0?tu('kim',U(F(a,b,t),d),U(F(a,b,e),-d),U(F(o,p,e),-d),U(F(o,p,t),d),m):tu('kim',U(F(a,b,e),-d),U(F(a,b,t),d),U(F(o,p,t),d),U(F(o,p,e),-d),m)}}else s>0?tu(vn,a,b,p,o,c,[0,0,sau*z,l*z]):tu(vn,b,a,o,p,c,[0,0,sau*z,l*z])}
    g(1);g(-1);hoiTG(q.mh?'moc':kt,[0,H,W],[0,H,-W],[0,H+h,0],q.mh||mt);hoiTG(kt,[-sau,H,-W],[-sau,H,W],[-sau,H+h,0],mt)
    if(q.bo!==0)for(const s of[-1,1])for(const x of[.02,-sau+.1])bo('moc',[x,H-.05,s*(W+.05)],[x,H+h,0],.13,.18,q.cbo||'#8d8678')
    bo('moc',[r,H+h-.03,0],[-sau-.1,H+h-.03,0],.12,.14,q.cbo||'#83796c')
  }else if(k==='doc'){
    const h=q.h||1.1,r=q.ra??.5,dh=h/sau;if(q.fibro)tonSong(-sau,H+h,r,H-r*dh,-W-.1,W+.1,c,{k:'ximang',a:.045,b:.27});else if(q.ton)tonSong(-sau,H+h,r,H-r*dh,-W-.1,W+.1,c);else tamNgoi(vn,r,H-r*dh,-sau,H+h,-W-.1,W+.1,c)
    for(const s of[-1,1]){const a=[0,H,-s*W],b=[-sau,H,-s*W],n=[-sau,H+h,-s*W];s>0?hoiTG(kt,a,b,n,mt):hoiTG(kt,b,a,n,mt)}tuong(kt,-sau,W,-sau,-W,H,H+h,mt)
  }else{
    const e=q.dua||.16;hop('ximang',-sau-.05,e,H,H+.14,-W-.02,W+.02,q.cm||'#b3ac9f','');if(q.gio!==0)hop('son',e-.02,e+.07,H-.06,H+.18,-W-.02,W+.02,q.cg||mt,'')
    const y=H+.14,X=q.lx??(e-.12)
    if(q.lc){lanCan(q.lc,X,y,-W+.06,W-.06,q.cl||TRANG,q.hl||.8);for(const s of[-1,1])hop('son',X-.14,X+.14,y,y+(q.hl||.8)+.12,s*(W-.1)-.13,s*(W-.1)+.13,q.cl||TRANG,'d');if(q.lcben!==0)for(const s of[-1,1])hop('moc',-sau,X,y,y+.55,s*(W-.06)-.06,s*(W-.06)+.06,q.ct||'#c9c2b2','')}
    else if(q.tt!==0){const t=q.tt||.35;hop(kt==='son'?'son':'moc',e-.16,e,y,y+t,-W,W,mt,'');for(const s of[-1,1])hop('moc',-sau,e-.1,y,y+t,s*(W-.07)-.07,s*(W-.07)+.07,mt,'');hop('moc',-sau,-sau+.14,y,y+t,-W,W,mt,'')}
    if(q.tum){const[a,b]=q.tum===1?[-sau+.4,-sau+4]:[-sau*.7,-sau*.25];tuong('moc',b,-W*.6,b,W*.4,y,y+2.3,mt);tuong('moc',b,W*.4,a,W*.4,y,y+2.3,mt);tuong('moc',a,W*.4,a,-W*.6,y,y+2.3,mt);tuong('moc',a,-W*.6,b,-W*.6,y,y+2.3,mt);hop('ximang',a-.2,b+.3,y+2.3,y+2.42,-W*.6-.2,W*.4+.2,'#b3ac9f')}
    // mái tôn chống nóng dựng trên sân thượng
    if(q.ton){const h=q.hton||2.2,m=q.ton,a=q.tx0??-sau+.2,b=q.tx1??.35;for(const x of[a+.3,(a+b)/2,b-.35])for(const u of[-W+.2,W-.2])ong('kim',[x,y,u],[x,y+h+(x-a)/(b-a)*-.3+.3,u],.03,'#6f767a',4);tonSong(a,y+h+.35,b,y+h,-W-.15,W+.15,m);if(q.rton!==0)remTon(b,y+h-.35,y+h+.03,-W-.15,W+.15,m)}
    if(q.bon)BON[q.bon](q.bx||-sau*.45,y,q.bu||0);if(q.phoi){ong('kim',[-1,y,-W+.3],[-1,y+1.7,-W+.3],.02,'#888',4);ong('kim',[-1,y,W-.3],[-1,y+1.7,W-.3],.02,'#888',4);ong('kim',[-1,y+1.6,-W+.3],[-1,y+1.6,W-.3],.008,'#666',3);for(let i=0;i<5;i++){const u=-W+.7+i*(w-1.4)/4;tu('son',[-1,y+.8,-u+.24],[-1,y+.8,-u-.24],[-1,y+1.6,-u-.26],[-1,y+1.6,-u+.26],chon(['#c8c0b0','#4a5f8a','#a8443a','#dcdcd6','#3a3a40']))}}
  }
}

// ===== đồ gắn ngoài nhà =====
export const DO={
  ongNuoc(x,u,y0,y1,c='#b9bcb8'){ong('kim',[x+.07,y0,u],[x+.07,y1,u],.05,c,6)},
  mayLanh(x,u,y){hop('son',x+.05,x+.38,y,y+.58,u-.42,u+.42,'#d8d8cf','');o1('maylanh',x+.385,u-.42,u+.42,y,y+.58);for(const s of[-.3,.3])hop('kim',x,x+.4,y-.05,y,u+s-.02,u+s+.02,'#8d9296');ong('kim',[x+.2,y+.2,u+.44],[x+.02,y-.5,u+.5],.02,'#d8d4c8',4)},
  congTo(x,u,y,n=1){for(let i=0;i<n;i++){hop('son',x,x+.18,y+i*.52,y+i*.52+.46,u-.2,u+.2,'#c4c8c6','');o1('congto',x+.183,u-.2,u+.2,y+i*.52,y+i*.52+.46)}},
  // dây điện võng qua mặt nhà
  day(x,u0,u1,y,v=.25,n=6){let p=null;for(let i=0;i<=n;i++){const t=i/n,q=[x+.05,y-v*4*t*(1-t),u0+(u1-u0)*t];p&&ong('kim',p,q,.009,'#1d1e20',3);p=q}},
  bac(u0,u1,n=2,c='#b0a99b',x=0){for(let i=0;i<n;i++)hop('ximang',x,x+.3*(n-i),.14*i,.14*(i+1),u0,u1,c,'sd')},
  giay(x,u,y,w=.5,h=.7){o1('giay',x+.012,u-w/2,u+w/2,y,y+h)},
  denLong(x,u,y,s=1){long(V(x,y,-u),s)},
  co(x,u,y){coTo(x,y,-u,1)},
}
// ===== cổng, rào =====
export const tru=(x,u,r,h,q={})=>{const k=q.k||'son',c=q.c||'#a9b4bd';(k==='da'?hop('da',x-r,x+r,0,h,u-r,u+r,c,'d'):tuongTru(k,x,u,r,0,h,c));const m=q.cm||(LAT.has(k)?dam(c,1.08):'#c9c4b6');hop('son',x-r-.05,x+r+.05,h,h+.1,u-r-.05,u+r+.05,m);if(q.go)hop('son',x-r-.09,x+r+.09,h+.1,h+.17,u-r-.09,u+r+.09,m)
  const y=h+(q.go?.17:.1)
  if(q.mu==='chop')chop('son',x,y,u,(r+.05)*1.41,r*1.2,m);else if(q.mu==='cau')cau('son',x,y+r*.8,u,r*.8,q.cq||'#d8d4c8');else if(q.mu==='den'){hop('son',x-r*.7,x+r*.7,y,y+.32,u-r*.7,u+r*.7,'#3f4a4c');chop('son',x,y+.32,u,r*1.4,.2,m)}
  else if(q.mu==='lua'){// ngọn lửa sành men xanh
    const g=q.cq||'#2f8a72';hop('son',x-r*.75,x+r*.75,y,y+.1,u-r*.75,u+r*.75,g);for(let i=0;i<9;i++){const a=i*.7,d=i?r*.62:0;chop('kim',x+Math.cos(a)*d,y+.08,u+Math.sin(a)*d,.09,i?ng(.3,.46):.62,dam(g,ng(.8,1.25)),4,a)}}
  else if(q.mu==='bup'){cau('ximang',x,y+r*.7,u,r*.85,m,.9);chop('ximang',x,y+r*1.1,u,r*.6,r*1.1,m,6)}
}
// hàng rào: q {h, c màu song, be:[vật liệu,màu,cao], tru:{...} hoặc 0, nt nhịp trụ, k:'mac' mũi mác | 'thang' | ô lưới ('hoa','o','mat'...) | 'xay' | 'tien'}
export const rao=(x,u0,u1,q={})=>{
  const l=u1-u0,h=q.h||1.7,b=q.be===0?0:(q.be||['ximang','#b7b1a4',.55]),y=b?b[2]:.05,c=q.c||'#9aa3a6',k=q.k||'mac'
  if(b){tuong(b[0],x+.09,u0,x+.09,u1,0,b[2],b[1]);tuong(b[0],x-.09,u1,x-.09,u0,0,b[2],dam(b[1],.9));hop('ximang',x-.13,x+.13,b[2],b[2]+.06,u0,u1,q.cb||'#aaa396')}
  if(k==='mac'||k==='thang'){const d=q.d||.135,n=Math.max(1,Math.round(l/(NHE?d*1.25:d)));for(let i=0;i<n;i++){const u=u0+(i+.5)*l/n;thanh(x,u,y+.05,h,q.r||.014,c,k==='mac'?.13:0,q.cn)}for(const v of[y+.16,h-.2])hop('kim',x-.012,x+.012,v-.016,v+.016,u0,u1,c,'')}
  else if(k==='tien')lanCan('tien',x,y+.04,u0,u1,c,h-y-.04)
  else if(k!=='xay'){const n=Math.max(1,Math.round(l/1.5));for(let i=0;i<n;i++)tu('luoi',[x,y,-(u0+l*i/n)],[x,y,-(u0+l*(i+1)/n)],[x,h,-(u0+l*(i+1)/n)],[x,h,-(u0+l*i/n)],c,oLuoi(k))}
  if(q.tru){const n=Math.max(1,Math.round(l/(q.nt||2.6)));for(let i=0;i<=n;i++)tru(x,u0+l*i/n,q.tru.r||.15,h+(q.tru.dh??.12),q.tru)}
}
// cánh cổng hai bên; q {c, k:'cong'|'o'|'hoa'|'dung'|ô cửa đặc, h, mo góc mở}
export const canhCong=(x,u0,u1,q={})=>{const h=q.h||2,w=(u1-u0)/2,g=q.mo||0,dac=q.dac,e=dac?oCua(q.k):oLuoi(q.k||'cong'),um=(e[0]+e[2])/2,kk=dac?'cua':'luoi',cs=Math.cos(g)*w,sn=Math.sin(g)*w;tu(kk,[x,.05,-u0],[x-sn,.05,-(u0+cs)],[x-sn,h,-(u0+cs)],[x,h,-u0],q.c||'#8f8a80',[e[0],e[1],um,e[3]]);tu(kk,[x-sn,.05,-(u1-cs)],[x,.05,-u1],[x,h,-u1],[x-sn,h,-(u1-cs)],q.c||'#8f8a80',[um,e[1],e[2],e[3]])}
// biển: b mô tả chữ (xem oBien) đặt trên khung nghiêng nhẹ
export const bienHieu=(x,u0,u1,y0,y1,khoa,b,ng_=0)=>{const t=oBien(khoa,b);tu('bien',[x,y0,-u0],[x,y0,-u1],[x+ng_,y1,-u1],[x+ng_,y1,-u0],'#ffffff',t);hop('kim',x-.1,x-.01,y0,y1,u0,u1,'#7d8488','')}
// cổng băng rôn đầu ngõ: hai cột ống, biển ngang
export const congNgo=(x,u0,u1,khoa,b,{y=2.7,h=.72,c='#8f979b',vom=0}={})=>{for(const u of[u0,u1])ong('kim',[x,0,u],[x,y+h+.2,u],.05,c,6);const t=oBien(khoa,b);tu('bien',[x+.03,y,-u0],[x+.03,y,-u1],[x+.03,y+h,-u1],[x+.03,y+h,-u0],'#ffffff',t);tu('bien',[x-.03,y,-u1],[x-.03,y,-u0],[x-.03,y+h,-u0],[x-.03,y+h,-u1],'#ffffff',t);if(vom){let p=null;const m=(u0+u1)/2,r=(u1-u0)*.3;for(let i=0;i<=10;i++){const a=i/10*PI,q=[x,y+h+r*Math.sin(a),m-r*Math.cos(a)];p&&ong('kim',p,q,.022,'#d5dadb',4);p=q;if(i%2===0)ong('kim',[x,y+h,m],q,.01,'#d5dadb',3)}}}
// mái cổng ngói cong nhỏ của từ đường, đền
export const maiVong=(x,u0,u1,y,q={})=>{const m=(u0+u1)/2,W=(u1-u0)/2,n=10,d=q.d||.75,h=q.h||.5,k=q.vn||'ngoimoi',up=q.up??.32,z=1/M[k].userData.sz,Y=t=>up*Math.pow(Math.abs(t),3);for(let i=0;i<n;i++){const a=i/n*2-1,b=(i+1)/n*2-1,ua=m+W*a,ub=m+W*b;for(const s of[1,-1]){const e=x+s*d,A=[e,y+Y(a)*1.1,-ua],Bq=[e,y+Y(b)*1.1,-ub],C=[x,y+h+Y(b)*.7,-ub],Dq=[x,y+h+Y(a)*.7,-ua],l=Math.hypot(d,h)*z;s>0?tu(k,A,Bq,C,Dq,q.c||'#ffffff',[ua*z,0,ub*z,l]):tu(k,Bq,A,Dq,C,q.c||'#ffffff',[ub*z,0,ua*z,l]);const E=[A[0],A[1]-.1,A[2]],F=[Bq[0],Bq[1]-.1,Bq[2]];s>0?tu('ximang',E,F,Bq,A,q.cd||'#8d949a'):tu('ximang',F,E,A,Bq,q.cd||'#8d949a');tu('ximang',s>0?F:E,s>0?E:F,[x,y+h-.12,-(s>0?ua:ub)],[x,y+h-.12,-(s>0?ub:ua)],dam(q.cd||'#8d949a',.8))}bo('ximang',[x,y+h+Y(a)*.7,ua],[x,y+h+Y(b)*.7,ub],.09,.16,q.cd||'#7d868c')}if(q.sung!==0)for(const s of[-1,1]){const u=m+s*W;let p=[x,y+h+up*.7+.1,u];for(let i=1;i<=4;i++){const r=[x,p[1]+.13,p[2]+s*(.12-.05*i)];ong('ximang',p,r,.07-.012*i,q.cd||'#7d868c',5);p=r}}}

// ===== dựng một căn =====
const xuat=(m,kh)=>{
  const e=m.elements
  for(const[k,o]of kho){
    const n=o.p.length/3,p=new Float32Array(o.p),q=new Float32Array(o.n)
    for(let i=0;i<p.length;i+=3){let x=p[i],y=p[i+1],z=p[i+2];p[i]=e[0]*x+e[4]*y+e[8]*z+e[12];p[i+1]=e[1]*x+e[5]*y+e[9]*z+e[13];p[i+2]=e[2]*x+e[6]*y+e[10]*z+e[14];x=q[i];y=q[i+1];z=q[i+2];q[i]=e[0]*x+e[4]*y+e[8]*z;q[i+1]=e[1]*x+e[5]*y+e[9]*z;q[i+2]=e[2]*x+e[6]*y+e[10]*z}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(q,3));g.setAttribute('color',new T.BufferAttribute(new Float32Array(o.c),3));g.setAttribute('uv',new T.BufferAttribute(new Float32Array(o.t),2))
    const key=k+'|'+kh;let l=B.get(key);if(!l)B.set(key,l=[]);l.push(g);void n
  }
  kho=new Map()
}
// chạy f trong khung của một chỗ bên đường: s mét dọc đường, S bên (-1 trái, 1 phải), lui khoảng lùi tính từ tim đường
export const khung=(s,S,lui,f,xoay=0)=>{
  const g=()=>{const m=D.L.cur.clone().multiply(new T.Matrix4().makeTranslation(-lui,0,0));if(xoay)m.multiply(new T.Matrix4().makeRotationY(xoay));gieo(Math.round(s*10)+(S>0?5e4:0)+Math.round(lui*7));lechU=N();lechV=N();K(m,Math.floor(s/60),()=>{f();xuat(m,Math.floor(s/60))})}
  S>0?LF(s,g):L(s,g)
}
// nhaThat(s, w, bản mô tả). Các mục:
//  S bên đường, lui (mặc định 4.7), sau bề sâu, nen cao nền, k vật liệu tường, c màu, kb/cb vật liệu và màu tường bên
//  tang:[{h cao, dua đua ra, k,c vật liệu riêng, cua:[...], bc:{ban công}}...], mai:{...}, hien:[...], ben:[{p:-1|1,x,y,w,h,k,ov}], phu(o) tự do
export const nhaThat=(s,w,o={})=>khung(s,o.S||-1,o.lui??4.7,()=>{
  const W=w/2-.02,sau=o.sau||9,k=o.k||'son',c=o.c||'#efe6d0',kb=o.kb||(k==='son'?'son':LAT.has(k)?k:'moc'),cb=o.cb||(LAT.has(k)?dam(c,.94):'#c9c2b2')
  DANHA.push(V(-sau/2,0,0).applyMatrix4(D.L.cur))
  const G=o.nen??.14
  hop('ximang',-sau,.06,-.1,G,-W-.01,W+.01,o.cn||'#a29b8d','sd')
  let y=G
  o.tang.forEach((t,i)=>{
    const h=t.h||3.2,d=t.dua||0,kt=t.k||k,ct=t.c||c,q=(t.cua||[]).map(e=>({...e,u:e.u||0,y:y+(e.y||0)}))
    tuong(kt,d,-W,d,W,y-(i?0:.14),y+h,ct,q.map(e=>[e.u-e.w/2+W,e.u+e.w/2+W,e.y,e.y+e.h]))
    tuong(t.kb||kb,-sau,-W,d,-W,i?y:0,y+h,t.cb||cb);tuong(t.kb||kb,d,W,-sau,W,i?y:0,y+h,t.cb||cb);tuong(t.kb||kb,-sau,W,-sau,-W,i?y:0,y+h,t.cb||cb)
    if(d>0)tu('ximang',[0,y,W],[0,y,-W],[d,y,-W],[d,y,W],dam(ct,.8))
    // tầng trên thụt vào: phần dôi ra là sân thượng, có lan can
    if(d<0){hop('ximang',d,.12,y-.12,y+.03,-W-.03,W+.03,'#b0a99c','');if(t.lc){lanCan(t.lc,-.05,y+.03,-W+.05,W-.05,t.cl,t.hl||.85);for(const e of[-1,1]){if(t.lcb!==0)hop('moc',d,-.05,y+.03,y+.75,e*(W-.06)-.06,e*(W-.06)+.06,t.cb||cb,'');hop('son',-.2,.1,y+.03,y+1,e*(W-.13)-.13,e*(W-.13)+.13,t.ctru||TRANG,'d')}}}
    for(const e of q){cuaVao(d,e,ct);if(e.k==='trong'||e.k==='kinh')if(!e.toi)SHOP.push(V(d+1.2,y+2.1,-e.u).applyMatrix4(D.L.cur))}
    if(t.gio)hop('son',d,d+.07,y+h-.09,y+h+.05,-W-.03,W+.03,t.gio,'s')
    if(t.bc)for(const b of Array.isArray(t.bc)?t.bc:[t.bc])banCong(d,y+(b.y||0),{u0:-W,u1:W,...b})
    y+=h
  })
  maiNha(w-.04,sau,y,o.mai||{},kb,cb)
  for(const e of o.ben||[]){const u=e.p*W,x=e.x,a=[[x+e.p*-e.w/2,u],[x+e.p*e.w/2,u]].map(v=>[v[0],v[1]+e.p*.02]),z=e.p>0?[[x+e.w/2],[x-e.w/2]]:[[x-e.w/2],[x+e.w/2]];void a;tu(SANG.has(e.k)?'cuasang':'cua',[z[0][0],e.y,-u-e.p*.02],[z[1][0],e.y,-u-e.p*.02],[z[1][0],e.y+e.h,-u-e.p*.02],[z[0][0],e.y+e.h,-u-e.p*.02],e.mc||'#ffffff',oCua(e.k));if(e.ov!==0){const uu=[u,u+e.p*.35].sort((p,q)=>p-q);hop('ximang',x-e.w/2-.15,x+e.w/2+.15,e.y+e.h+.06,e.y+e.h+.13,uu[0],uu[1],'#a39b8c')}}
  for(const e of o.hien||[])hien({u0:-W-.05,u1:W+.05,...e})
  if(o.phu)o.phu({W,H:y,sau})
})
export{hien as mayHien,tuongTru,thanh,maiNha,bo,longNha,xuat,cuaVao,banCong,remTon}
