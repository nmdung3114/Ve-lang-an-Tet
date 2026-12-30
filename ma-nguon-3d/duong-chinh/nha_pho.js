// Mẫu nhà mặt phố khu Phố Mới: tầng trệt thụt vào có bậc và cột, tầng trên có lô gia hoặc ban công, ô văng, cục nóng,
// ống thoát nước, mái ngói, mái tôn, tum cầu thang, bồn nước. Mỗi mẫu là một khối gộp, dùng chung vật liệu và tấm ảnh của canh3.js.
// Trục: +x ra đường, z dọc phố, mặt tiền ở x = 0.
import*as D from'./main.js'
const{PI}=D
// vùng ảnh trên tấm chung (điểm ảnh): cửa sổ và cửa đi cắt sát khung để tường quanh cửa vẫn theo màu nhà
const o256=(i,j,m=5)=>[i*256+m,j*256+m,256-2*m,256-2*m]
const VOI=o256(4,1),CU=o256(5,1),NGOI=o256(6,1),TON=o256(7,1),TRANG=[2036,1012,8,8],BIEN=[1,513,510,100]
const O_CUA={chop:[21,311,86,150],kinh:[277,311,86,150],sang:[533,311,86,150],diKinh:[401,291,94,224],diSang:[657,291,94,224],diChop:[823,295,146,220]}
const NHUOM=[0,1,0],BIEN_CO=[.75,0,1],KHONG=[0,0,0]

/* o: {tg số tầng, cao1 cao tầng trệt, cua kiểu cửa trệt 0..7, tang:[{kieu:'lom'|'bancong'|'phang', cua:[[loại,z,rộng]], lan:màu}],
       hien:màu mái che, bien:có biển, mai:'ngoi'|'thai'|'ton'|'bang', cu:tường cũ, tum, bon, cucNong, son:màu gờ} */
export const mauNhaPho=(Gom,w,d,o)=>{
  const g=new Gom(),W=w/2-.03,h=3.3,h1=o.cao1||3.5,tuong=o.cu?CU:VOI,son=o.son||'#f1ece0',H=h1+(o.tg-1)*h
  const go=(x0,x1,y0,y1,z0,z1,m=son,bo='')=>g.hop(x0,x1,y0,y1,z0,z1,TRANG,m,undefined,bo)
  const xay=(x0,x1,y0,y1,z0,z1,bo='d')=>g.hop(x0,x1,y0,y1,z0,z1,tuong,'#fff',NHUOM,bo)
  // khối nhà, tầng trệt thụt vào sau hai cột và dầm
  xay(-d,-.4,0,h1,-W,W);for(const k of[-1,1])xay(-.4,0,0,h1,k>0?W-.32:-W,k>0?W:-W+.32,'ds');xay(-.4,0,h1-.62,h1,-W+.32,W-.32,'s')
  g.hop(-d-.01,-.38,0,.3,-W-.01,W+.01,CU,'#8d877b',undefined,'dnt')
  go(-.4,.5,0,.13,-W,W,'#b9b2a4','ds');go(.5,.85,0,.06,-W*.5,W*.5,'#a9a294','ds')
  // cửa trệt
  g.tam(-.37,.13,h1-.62,-W+.34,W-.34,o256(o.cua,0,1),'#fff',[2,3,5,6].includes(o.cua)?[1,0,0]:KHONG)
  // cửa sổ, cửa đi, kèm ô văng và bậu
  const cua=(x,y,[loai,z,b])=>{
    const di=loai.startsWith('di'),c=di?2.45:1.5,y0=di?y+.04:y+.95;g.tam(x+.03,y0,y0+c,z-b/2,z+b/2,O_CUA[loai],'#fff',/[Ss]ang/.test(loai)?[.8,0,0]:KHONG)
    if(!di)go(x,x+.14,y0-.09,y0,z-b/2-.08,z+b/2+.08,son,'s');go(x,x+(di?.12:.4),y0+c+.06,y0+c+.14,z-b/2-.14,z+b/2+.14,son,'s')
  }
  for(let t=1;t<o.tg;t++){
    const q=o.tang[(t-1)%o.tang.length],y=h1+(t-1)*h,lom=q.kieu==='lom'?1.15:0,ra=q.kieu==='phang'?.12:q.kieu==='lom'?.32:1.05
    if(lom){xay(-d,-lom,y,y+h,-W,W);for(const k of[-1,1])xay(-lom,0,y,y+h,k>0?W-.2:-W,k>0?W:-W+.2,'ds');xay(-lom,0,y+h-.34,y+h,-W+.2,W-.2,'s')}else xay(-d,0,y,y+h,-W,W)
    go(-lom,ra,y-.08,y+.08,-W,W,son,'s')
    for(const c of q.cua)cua(-lom,y+.06,c)
    if(q.kieu!=='phang')lanCan(g,go,ra-.07,y+.08,-W+.1,W-.1,q,lom)
    if(q.cucNong)cucNong(g,go,-lom+.05,y+(q.kieu==='phang'?.35:.12),W-.75)
    if(q.cay)for(const z of[-W+.5,-W+1.05])chauCay(g,go,ra-.3,y+.08,z)
  }
  // ống thoát nước, gờ chân mái
  go(.0,.09,.1,H,W-.13,W-.04,'#c9cdc8','ds')
  if(o.mai==='ngoi')maiNgoi(g,d,W,H,tuong)
  else if(o.mai==='thai')maiThai(g,go,d,W,H,tuong,son)
  else if(o.mai==='ton')maiTon(g,d,W,H,tuong,o.mauTon||'#8aa0ac')
  else maiBang(g,go,xay,d,W,H,o,son)
  if(o.hien)maiHien(g,go,W,h1-.62,o.hien)
  if(o.bien)bienHieu(g,go,W,o.hien?1.72:.16,o.hien?h1-.92:h1-.6,!!o.hien,h1)
  // hồi nhà: mỗi tầng hai cửa sổ nhỏ có khung cho đỡ trơ
  for(const k of[-1,1])for(let t=0;t<o.tg;t++){const y=t?h1+(t-1)*h+1.5:1.9;for(const x of[-d*.34,-d*.7]){const o=(a,b,m,c)=>g.hop(x-a,x+a,y-b,y+.95+b,k*W,k*(W+m),TRANG,c,undefined,'d');k>0?(o(.6,.09,.012,son),o(.5,0,.02,'#3f4d56'),g.hop(x-.02,x+.02,y,y+.95,W,W+.03,TRANG,son)):[[.6,.09,.012,son],[.5,0,.02,'#3f4d56'],[.02,0,.03,son]].forEach(([a,b,m,c])=>g.hop(x-a,x+a,y-b,y+.95+b,-W-m,-W,TRANG,c))}}
  return g.xong()
}
// lan can: song sắt, con tiện trắng hoặc tường lửng
const lanCan=(g,go,x,y,z0,z1,q,lom)=>{
  const m=q.lan||'#ece6d8',hai=lom?0:1
  if(q.tuong){g.hop(x-.1,x,y,y+.82,z0-.1,z1+.1,TRANG,m);go(x-.14,x+.04,y+.82,y+.9,z0-.1,z1+.1);if(hai)for(const z of[z0-.1,z1])g.hop(0,x-.1,y,y+.82,z,z+.1,TRANG,m,undefined,'dst');return}
  go(x-.06,x+.02,y+.84,y+.92,z0,z1,m);const n=Math.round((z1-z0)/(q.tien?.3:.36)),r=q.tien?.055:.022
  for(let i=0;i<=n;i++){const z=z0+(z1-z0)*i/n;g.hop(x-.02-r,x-.02+r,y,y+.84,z-r,z+r,TRANG,m,undefined,'dns')}
  if(!q.tien)go(x-.05,x+.01,y+.12,y+.17,z0,z1,m,'ds')
  if(hai)for(const z of[z0,z1]){go(0,x,y+.84,y+.92,z-.04,z+.04,m,'s');for(let a=.25;a<x;a+=.36)g.hop(a-r,a+r,y,y+.84,z-r,z+r,TRANG,m,undefined,'dn')}
}
// cục nóng điều hoà
const cucNong=(g,go,x,y,z)=>{go(x,x+.32,y,y+.58,z-.4,z+.4,'#e6e6e0');g.tam(x+.325,y+.07,y+.51,z-.12,z+.32,TRANG,'#5a6064')}
// chậu cây ban công: chậu và mấy lá xoè
const chauCay=(g,go,x,y,z)=>{
  go(x-.13,x+.13,y,y+.26,z-.13,z+.13,'#a8563a','d');const m=['#4f8a34','#6fae3c','#3f7a30']
  for(let i=0;i<5;i++){const a=i*1.257,c=Math.cos(a),s=Math.sin(a),b=.07;g.mat([[x-s*b,y+.24,z+c*b],[x+s*b,y+.24,z-c*b],[x+c*.34+s*b,y+.72,z+s*.34-c*b],[x+c*.34-s*b,y+.72,z+s*.34+c*b]],TRANG,m[i%3]);g.mat([[x+s*b,y+.24,z-c*b],[x-s*b,y+.24,z+c*b],[x+c*.34-s*b,y+.72,z+s*.34+c*b],[x+c*.34+s*b,y+.72,z+s*.34-c*b]],TRANG,m[(i+1)%3])}
}
// mái ngói hai dốc, nóc chạy dọc phố
const maiNgoi=(g,d,W,H,tuong)=>{
  const e=.55,z=W+.18,n=1.75;g.mat([[e,H-.08,z],[e,H-.08,-z],[-d/2,H+n,-z],[-d/2,H+n,z]],NGOI,'#fff');g.mat([[-d-e,H-.08,-z],[-d-e,H-.08,z],[-d/2,H+n,z],[-d/2,H+n,-z]],NGOI,'#fff')
  g.mat([[-d/2,H+n-.04,z],[-d/2,H+n-.04,-z],[e,H-.14,-z],[e,H-.14,z]],TRANG,'#8a7a68');g.hop(-d/2-.14,-d/2+.14,H+n-.05,H+n+.13,-z,z,TRANG,'#9a4a34')
  for(const k of[1,-1]){const a=[-d,H,k*W],b=[0,H,k*W],t=[-d/2,H+n-.1,k*W];g.mat(k>0?[a,b,t,t]:[b,a,t,t],tuong,'#fff',NHUOM)}
}
// mái Thái: đầu hồi quay ra đường, có ô tròn trên trán nhà
const maiThai=(g,go,d,W,H,tuong,son)=>{
  const e=.5,n=2.1,z=W+.4,y=H-.1,s=(z-W)/z*n;for(const k of[1,-1]){const a=[e,y,k*z],b=[-d-.2,y,k*z],t=[-d-.2,y+n,0],u=[e,y+n,0];g.mat(k>0?[a,b,t,u]:[b,a,u,t],NGOI,'#fff');g.mat(k>0?[u,t,b,a].map(p=>[p[0],p[1]-.06,p[2]]):[a,b,t,u].map(p=>[p[0],p[1]-.06,p[2]]),TRANG,'#8a7a68')}
  g.mat([[0,H,W],[0,H,-W],[0,H+n-s,0],[0,H+n-s,0]],tuong,'#fff',NHUOM);g.mat([[-d,H,-W],[-d,H,W],[-d,H+n-s,0],[-d,H+n-s,0]],tuong,'#fff',NHUOM)
  for(const k of[1,-1]){const a=[e+.02,y-.12,k*z],b=[e+.02,y+n-.12,0],c=[e+.02,y+n+.1,0],q=[e+.02,y+.1,k*z];g.mat(k>0?[a,b,c,q]:[b,a,q,c],TRANG,son)}
  const N=10,r=.42,yc=H+.62;for(let i=0;i<N;i++){const a=i/N*2*PI,b=(i+1)/N*2*PI,p=t=>[.03,yc+r*Math.sin(t),-r*Math.cos(t)];g.mat([[.03,yc,0],p(a),p(b),p(b)].reverse(),TRANG,'#4b565c');g.mat([[.03,yc,0],p(a),p(b),p(b)],TRANG,'#4b565c')}
}
// mái tôn một dốc đổ về sau, trán nhà cao
const maiTon=(g,d,W,H,tuong,mau)=>{
  g.hop(-.16,.03,H,H+.95,-W,W,tuong,'#fff',NHUOM,'d');g.hop(-.22,.1,H+.95,H+1.05,-W-.04,W+.04,TRANG,'#d8d2c4');const z=W+.12
  g.mat([[-.16,H+.8,z],[-.16,H+.8,-z],[-d-.5,H+.05,-z],[-d-.5,H+.05,z]],TON,mau);g.mat([[-d-.5,H,z],[-d-.5,H,-z],[-.16,H+.75,-z],[-.16,H+.75,z]],TON,'#6a7076')
  for(const k of[1,-1]){const a=[-d,H,k*W],b=[-.1,H,k*W],t=[-.1,H+.78,k*W];g.mat(k>0?[a,b,t,t]:[b,a,t,t],tuong,'#fff',NHUOM)}
}
// mái bằng: tường chắn có gờ, tum cầu thang, giàn tôn, bồn nước nằm
const maiBang=(g,go,xay,d,W,H,o,son)=>{
  if(o.tranCong){for(let i=0;i<8;i++){const a=-1+i/4,b=a+.25,ya=.55+.62*Math.sqrt(1-a*a*.96),yb=.55+.62*Math.sqrt(Math.max(0,1-b*b*.96)),P=[[.02,H,b*W],[.02,H,a*W],[.02,H+ya,a*W],[.02,H+yb,b*W]];g.mat(P,VOI,'#fff',NHUOM);g.mat([P[1],P[0],P[3],P[2]].map(p=>[-.12,p[1],p[2]]),VOI,'#fff',NHUOM);g.mat([[.08,H+yb,b*W],[.08,H+ya,a*W],[-.14,H+ya,a*W],[-.14,H+yb,b*W]].reverse().reverse(),TRANG,son)}}
  else{xay(-.14,.02,H,H+.72,-W,W);go(-.2,.12,H+.72,H+.8,-W-.03,W+.03)}
  go(-.02,.2,H-.06,H+.08,-W,W,son,'s');for(const k of[-1,1])g.hop(-d,-.14,H,H+.5,k>0?W-.12:-W,k>0?W:-W+.12,VOI,'#fff',NHUOM,'dt')
  if(o.tum){const a=-d*.5,b=-d*.86,z=W*.1;g.hop(b,a,H,H+2.5,-W,z,VOI,'#fff',NHUOM);g.tam(a+.02,H+.02,H+2.05,-W+.35,-W+1.2,O_CUA.diChop,'#fff');g.mat([[a+.5,H+2.45,z+.3],[a+.5,H+2.45,-W-.2],[b-.3,H+2.95,-W-.2],[b-.3,H+2.95,z+.3]],TON,'#7f97a6');g.mat([[b-.3,H+2.9,z+.3],[b-.3,H+2.9,-W-.2],[a+.5,H+2.4,-W-.2],[a+.5,H+2.4,z+.3]],TON,'#6a7076')}
  if(o.gian){const x0=-.5,x1=-3.6,y=H+2.35;g.mat([[x0,y-.25,W],[x0,y-.25,-W],[x1,y+.1,-W],[x1,y+.1,W]],TON,o.gian);g.mat([[x1,y+.06,W],[x1,y+.06,-W],[x0,y-.29,-W],[x0,y-.29,W]],TON,'#777f84');for(const x of[x0-.1,x1+.1])for(const k of[-1,1])go(x-.03,x+.03,H,y-.05,k*(W-.15)-.03,k*(W-.15)+.03,'#8d9599','dn')}
  if(o.bon)bonNuoc(g,go,-d*.66,o.tum?H+2.9:H+.5,o.tum?-W*.45:W*.35)
}
// bồn nước inox nằm ngang trên giá
const bonNuoc=(g,go,x,y,z)=>{
  for(const a of[-.55,.55])go(x-.36,x+.36,y-.1,y+.42,z+a-.04,z+a+.04,'#7d8488');const N=10,r=.44,yc=y+.72,l=.85,p=(i,k)=>{const t=i/N*2*PI;return[x+r*Math.cos(t),yc+r*Math.sin(t),z+k]}
  for(let i=0;i<N;i++){g.mat([p(i,l),p(i,-l),p(i+1,-l),p(i+1,l)].reverse(),TRANG,i%2?'#cfd6da':'#b9c2c8');for(const k of[-l,l]){const c=[x,yc,z+k*1.12];g.mat(k>0?[c,p(i,k),p(i+1,k),p(i+1,k)]:[c,p(i+1,k),p(i,k),p(i,k)],TRANG,'#aab4ba')}}
}
// mái che bạt tôn trước cửa, có diềm và cột
const maiHien=(g,go,W,y,m)=>{
  g.mat([[1.7,y-.3,W],[1.7,y-.3,-W],[0,y+.14,-W],[0,y+.14,W]],TON,m);g.mat([[0,y+.11,W],[0,y+.11,-W],[1.7,y-.33,-W],[1.7,y-.33,W]],TON,'#777');g.tam(1.71,y-.58,y-.3,-W,W,TON,m)
  for(const k of[-1,1]){go(1.62,1.68,0,y-.3,k*(W-.12)-.03,k*(W-.12)+.03,'#9aa0a4','dn');const a=[0,y+.12,k*W],b=[1.7,y-.32,k*W],c=[1.7,y-.58,k*W];g.mat([a,b,c,c],TON,m);g.mat([b,a,c,c],TON,m)}
}
// biển ngang trên cửa và biển vẫy chìa ra hè, đọc được khi đi dọc phố
const bienHieu=(g,go,W,x,y,coHien,h1)=>{
  go(x-.1,x,y,y+.8,-W*.88,W*.88,'#444','t');g.tam(x+.005,y,y+.8,-W*.88,W*.88,BIEN,'#fff',BIEN_CO)
  const z=-W+.28,y1=h1+(coHien?.55:.35),x0=1.2,x1=2.4;go(0,x1,y1+.42,y1+.46,z-.02,z+.02,'#444')
  g.mat([[x0,y1,z+.03],[x1,y1,z+.03],[x1,y1+.4,z+.03],[x0,y1+.4,z+.03]],BIEN,'#fff',BIEN_CO);g.mat([[x1,y1,z-.03],[x0,y1,z-.03],[x0,y1+.4,z-.03],[x1,y1+.4,z-.03]],BIEN,'#fff',BIEN_CO)
}
/* mỗi kiểu cũ (0..7) có hai mẫu mới cùng bề ngang, để dãy phố không lặp:
   [số tầng, sâu, tuỳ chọn] */
const SK=['kinh',-1.55,1.25],CK=['diKinh',.5,1.5]
export const MAU_PHO={
  0:[{tg:2,cua:2,hien:'#3f6fa8',bien:1,tang:[{kieu:'bancong',cua:[['diSang',-.9,1.4],['sang',1.4,1.4]],lan:'#3a4048',cay:1,cucNong:1}],mai:'bang',tum:1,bon:1},
     {tg:3,cua:2,hien:'#2f7a5a',bien:1,tang:[{kieu:'lom',cua:[['diKinh',-1.3,1.4],['kinh',1.1,1.5]],lan:'#ece6d8',tien:1},{kieu:'bancong',cua:[['diSang',0,1.5],['kinh',-2,1.1]],lan:'#ece6d8',tien:1}],mai:'thai'}],
  1:[{tg:3,cua:3,bien:1,tang:[{kieu:'bancong',cua:[['chop',-1.6,1.3],['diChop',.9,1.7]],lan:'#e9e2d0',tuong:1},{kieu:'lom',cua:[['diSang',-.8,1.4],['sang',1.2,1.3]],lan:'#3a4048',cay:1}],mai:'bang',tranCong:1,bon:1},
     {tg:3,cua:3,bien:1,son:'#5a5f66',tang:[{kieu:'bancong',cua:[['sang',-1.6,1.5],['kinh',0,1.4],['kinh',1.6,1.5]],lan:'#3a4048'},{kieu:'phang',cua:[SK,CK,['kinh',2,.9]],cucNong:1}],mai:'bang',gian:'#5d7f98'}],
  2:[{tg:1,cua:4,cu:1,cao1:3.3,tang:[],mai:'ngoi'},{tg:1,cua:0,cu:1,cao1:3.4,hien:'#8a7a5a',tang:[],mai:'ngoi'}],
  3:[{tg:2,cua:0,hien:'#a8443a',tang:[{kieu:'lom',cua:[['diChop',-1.1,1.7],['chop',1.3,1.3]],lan:'#e9c9a8',tien:1}],mai:'thai'},
     {tg:2,cua:0,hien:'#a8443a',tang:[{kieu:'bancong',cua:[['diChop',0,1.7],['chop',-1.9,1.1],['chop',1.9,1.1]],lan:'#e9c9a8',tuong:1,cay:1}],mai:'ton',mauTon:'#b0563f'}],
  4:[{tg:3,cua:7,tang:[{kieu:'bancong',cua:[['kinh',-1.5,1.3],['diKinh',.7,1.4]],lan:'#3f6fa0',cucNong:1},{kieu:'bancong',cua:[['diKinh',-1.2,1.4],['kinh',1,1.3]],lan:'#3f6fa0'}],mai:'bang',gian:'#6f8f7c',bon:1},
     {tg:2,cua:7,tang:[{kieu:'lom',cua:[['diKinh',-.9,1.5],['kinh',1.2,1.4]],lan:'#ece6d8',cay:1}],mai:'ngoi'}],
  5:[{tg:1,cua:6,cu:1,hien:'#3c7a64',bien:1,cao1:3.8,tang:[],mai:'ton'},{tg:1,cua:6,cu:1,hien:'#7a5a8a',bien:1,cao1:3.8,tang:[],mai:'ngoi'}],
  6:[{tg:2,cua:5,hien:'#5a6a78',bien:1,tang:[{kieu:'bancong',cua:[['diKinh',-1.1,1.4],['kinh',1.2,1.5]],lan:'#ece6d8',tien:1}],mai:'ngoi'},
     {tg:2,cua:5,hien:'#b0863a',bien:1,tang:[{kieu:'lom',cua:[['sang',-1.4,1.4],['diSang',.9,1.4]],lan:'#3a4048',cucNong:1}],mai:'bang',tranCong:1,tum:1}],
  7:[{tg:3,cua:1,son:'#e9ddc4',tang:[{kieu:'bancong',cua:[['diSang',-.6,1.4],['sang',1.2,1.1]],lan:'#3a4048',cay:1},{kieu:'bancong',cua:[['diKinh',.6,1.4],['kinh',-1.2,1.1]],lan:'#3a4048'}],mai:'bang',tum:1,bon:1},
     {tg:4,cua:1,tang:[{kieu:'lom',cua:[['kinh',-1.2,1.2],['diKinh',.7,1.4]],lan:'#3a4048'},{kieu:'phang',cua:[['chop',-1.2,1.3],['chop',1.2,1.3]],cucNong:1}],mai:'bang',gian:'#8a9aa6'}]}
