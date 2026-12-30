// Vân bề mặt cho nhà cửa đường làng: một tấm atlas cho cửa, cửa sổ, gạch ốp; một tấm atlas cho biển hiệu; vài vân lát được
import*as D from'./main.js'
const{T,M,mat,PI}=D

// bộ số ngẫu nhiên riêng để không làm xê dịch cảnh của phần khác
let hat=77
export const N=()=>(hat=(hat*48271)%2147483647)/2147483647
export const gieo=h=>{hat=((h*7919+13)%2147483646|0)+1}
export const ng=(a,b)=>a+(b-a)*N()
export const chon=a=>a[N()*a.length|0]

export const NHE=D.Q.has('dt')||(!D.Q.has('s')&&matchMedia('(pointer:coarse)').matches)

// tạo tấm vẽ, trả về texture; k là tỉ lệ thu nhỏ so với cỡ gốc
const tam=(w,h,k,ve,lap=true)=>{
  const c=document.createElement('canvas')
  c.width=Math.round(w*k);c.height=Math.round(h*k)
  const x=c.getContext('2d');x.scale(k,k);ve(x,w,h)
  const t=new T.CanvasTexture(c)
  t.colorSpace=T.SRGBColorSpace;t.anisotropy=8
  if(lap)t.wrapS=t.wrapT=T.RepeatWrapping
  return t
}

// ----- bút vẽ dùng chung -----
const nhieu=(c,x,y,w,h,n,a,b,al,s)=>{
  for(let i=0;i<n;i++){const g=ng(a,b)|0;c.fillStyle=`rgba(${g},${g-2},${g-7},${al})`;c.fillRect(x+N()*(w-2),y+N()*(h-2),ng(1,s),ng(1,s))}
}
const doc=(c,x,y,w,h,m1,m2)=>{const g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,m1);g.addColorStop(1,m2);c.fillStyle=g;c.fillRect(x,y,w,h)}
const net=(c,m,l,...P)=>{c.strokeStyle=m;c.lineWidth=l;c.beginPath();P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.stroke()}

// ===== atlas cửa: 8 x 8 ô, mỗi ô vẽ trong khung 256 x 256 =====
const O=256,COT=8
export const CUA={}
let soO=0
const DS=[]
const them=(ten,ve)=>{CUA[ten]=soO++;DS.push(ve)}

// tôn sóng đứng
const songTon=(c,m1,m2,n=22)=>{for(let i=0;i<n;i++){const w=O/n;c.fillStyle=m1;c.fillRect(i*w,0,w,O);c.fillStyle=m2;c.fillRect(i*w+w*.62,0,w*.38,O);c.fillStyle='rgba(255,255,255,.13)';c.fillRect(i*w+w*.12,0,w*.16,O)}}
// cửa xếp: nan đứng và ba dải hoa trám
const cuaXep=(nenA,nenB,nan,ray)=>c=>{
  songTon(c,nenA,nenB,20)
  c.lineCap='round'
  for(const[y0,y1]of[[6,58],[92,140],[176,226]]){
    for(let i=0;i<20;i++){
      const w=O/20,x=i*w
      net(c,'rgba(0,0,0,.45)',3.4,[x+1,y0+2],[x+w+1,y1+2]);net(c,'rgba(0,0,0,.45)',3.4,[x+w+1,y0+2],[x+1,y1+2])
      net(c,nan,2.6,[x,y0],[x+w/2,(y0+y1)/2],[x,y1]);net(c,nan,2.6,[x+w,y0],[x+w/2,(y0+y1)/2],[x+w,y1])
    }
  }
  for(let i=0;i<=20;i++){c.fillStyle=nan;c.globalAlpha=.55;c.fillRect(i*O/20-1,0,2,O);c.globalAlpha=1}
  c.fillStyle=ray;c.fillRect(0,0,O,5);c.fillRect(0,O-8,O,8);c.fillRect(120,0,16,O)
  c.fillStyle='rgba(0,0,0,.4)';c.fillRect(127,0,2,O);c.fillRect(122,132,12,5)
  doc(c,0,180,O,76,'rgba(60,52,40,0)','rgba(60,52,40,.35)')
}
them('xepxanh',cuaXep('#2f6b57','#1d4a3c','#d9ddd2','#3b7a64'))
them('xepvang',cuaXep('#3f5a42','#26382a','#d8c79a','#7d7f4e'))
them('xepden',cuaXep('#5b5a55','#23221f','#cfae6a','#2b2a28'))
them('xepbac',cuaXep('#2a2724','#0f0e0d','#b9b6ac','#8f8c84'))
const cuon=(a,b)=>c=>{for(let i=0;i<26;i++){const h=O/26;c.fillStyle=a;c.fillRect(0,i*h,O,h);c.fillStyle=b;c.fillRect(0,i*h+h*.7,O,h*.3);c.fillStyle='rgba(255,255,255,.18)';c.fillRect(0,i*h+1,O,2)}c.fillStyle='rgba(0,0,0,.35)';c.fillRect(0,0,5,O);c.fillRect(O-5,0,5,O);c.fillStyle='#6b675d';c.fillRect(0,O-9,O,9);doc(c,0,190,O,66,'rgba(70,60,44,0)','rgba(70,60,44,.3)')}
them('cuonkem',cuon('#d9d3bd','#b4ad95'))
them('cuonxanh',cuon('#4c9a72','#2f6f50'))
them('cuonxam',cuon('#aab0b0','#838a8b'))
them('tonxanh',c=>{songTon(c,'#3f8f6a','#2a6a4d',18);c.fillStyle='#8f9a96';c.fillRect(124,0,8,O);nhieu(c,0,150,O,106,120,60,120,.18,10)})
them('tontrang',c=>{songTon(c,'#d5d6d2','#a3a5a2',20);nhieu(c,0,0,O,O,200,110,170,.15,9);doc(c,0,180,O,76,'rgba(90,80,64,0)','rgba(90,80,64,.4)')})
them('tonkem',c=>{songTon(c,'#dcd6b4','#b5ad86',16);c.fillStyle='#8d8a7c';c.fillRect(0,0,O,4);c.fillRect(252,0,4,O)})
them('tondo',c=>{songTon(c,'#a8564c','#7a3a34',18);nhieu(c,0,0,O,O,240,120,190,.16,8)})

// cửa gỗ pa nô hai hoặc bốn cánh
const goPano=(m,toi,sangM,n)=>c=>{
  c.fillStyle=toi;c.fillRect(0,0,O,O)
  const w=O/n
  for(let i=0;i<n;i++){
    const x=i*w
    c.fillStyle=m;c.fillRect(x+2,2,w-4,O-4)
    for(let j=0;j<46;j++){c.fillStyle=`rgba(0,0,0,${ng(.03,.1)})`;c.fillRect(x+3+N()*(w-8),2,1.4,O-4)}
    for(const[y,h]of[[14,84],[108,34],[152,88]]){
      c.fillStyle=toi;c.fillRect(x+w*.16,y,w*.68,h)
      c.fillStyle=m;c.fillRect(x+w*.16+4,y+4,w*.68-7,h-7)
      c.fillStyle=sangM;c.fillRect(x+w*.16+4,y+4,w*.68-7,2.5)
    }
  }
  c.fillStyle=toi;c.fillRect(O/2-1.5,0,3,O);c.fillStyle='#c9a24a';c.fillRect(O/2-9,122,5,12);c.fillRect(O/2+4,122,5,12)
}
them('gonau',goPano('#7d5538','#46301f','#a27a55',4))
them('godo',goPano('#a05a48','#5c2c22','#b97a66',4))
them('goxanh',c=>{goPano('#5f9d8d','#35685c','#86bcae',2)(c);nhieu(c,0,0,O,O,160,70,120,.18,9)})
them('goxam',c=>{goPano('#9fa8a2','#6d756f','#c2c9c3',2)(c);for(const y of[96,146]){c.fillStyle='rgba(60,150,100,.22)';c.fillRect(20,y,O-60,16)}nhieu(c,0,150,O,100,120,60,110,.2,12)})
// gỗ nan kính xanh như căn sơn cam
them('gokinh',c=>{c.fillStyle='#4a2517';c.fillRect(0,0,O,O);for(let i=0;i<6;i++){const x=i*O/6+5,w=O/6-10;doc(c,x,8,w,170,'#1f5a48','#123328');c.fillStyle='#0d2019';c.fillRect(x,186,w,58);for(let k=0;k<3;k++){c.fillStyle='#6b3a24';c.fillRect(x+4+k*w/3,8,3.5,170)}c.fillStyle='#6b3a24';c.fillRect(x,60,w,5);c.fillRect(x,116,w,5);c.fillStyle='#5b2e1c';c.fillRect(x+3,190,w-6,50)}c.fillStyle='#c9a24a';c.fillRect(124,120,8,16)})
// cửa chớp hai cánh
const chop=(m,toi,cu)=>c=>{
  c.fillStyle=toi;c.fillRect(0,0,O,O)
  for(let i=0;i<2;i++){
    const x=i*128
    c.fillStyle=m;c.fillRect(x+4,4,120,O-8);c.fillStyle=toi;c.fillRect(x+20,20,88,O-40)
    for(let j=0;j<15;j++){c.fillStyle=m;c.fillRect(x+20,22+j*14.3,88,9);c.fillStyle='rgba(255,255,255,.2)';c.fillRect(x+20,22+j*14.3,88,2)}
    c.fillStyle=m;c.fillRect(x+4,122,120,10)
  }
  if(cu)nhieu(c,0,0,O,O,180,80,170,.2,8)
}
them('chopxanh',chop('#4f9184','#22483f',1))
them('chopnau',chop('#5c3524','#2a150d',1))
them('chopdo',chop('#a34a3c','#4e1c15',1))
them('chopduong',chop('#4a78a8','#223c58',1))
them('choptrang',chop('#d9dcd6','#8d928c',1))
// cửa sắt sơn xanh dương dán giấy
them('satduong',c=>{c.fillStyle='#2f6fae';c.fillRect(0,0,O,O);nhieu(c,0,0,O,O,500,40,150,.13,12);c.fillStyle='#1c4a78';for(const x of[0,82,126,170,250])c.fillRect(x,0,4,O);c.fillStyle='#d8d3c2';c.fillRect(20,60,34,44);c.fillStyle='#e8e6da';c.fillRect(150,40,26,18);for(let j=0;j<4;j++){c.fillStyle='#5a6fa0';c.fillRect(24,68+j*8,26,2)}doc(c,0,190,O,66,'rgba(70,56,40,0)','rgba(70,56,40,.5)')})
them('satdo',c=>{c.fillStyle='#9a3a30';c.fillRect(0,0,O,O);nhieu(c,0,0,O,O,700,60,150,.14,14);c.fillStyle='#5e1f19';c.fillRect(126,0,4,O);c.fillRect(0,0,O,4);c.fillStyle='#c9a24a';c.fillRect(134,120,5,18)})
// cửa sổ mở thấy song sắt
them('song',c=>{doc(c,0,0,O,O,'#2a2b2a','#141413');c.fillStyle='rgba(150,170,160,.12)';c.fillRect(30,40,80,150);for(let i=1;i<8;i++){c.fillStyle='#8b8f8c';c.fillRect(i*32-3,0,5,O);c.fillStyle='rgba(255,255,255,.35)';c.fillRect(i*32-3,0,1.5,O)}for(const y of[60,128,196]){c.fillStyle='#7d8280';c.fillRect(0,y,O,5)}c.fillStyle='#cfc7b4';c.fillRect(0,0,O,7);c.fillRect(0,O-8,O,8);c.fillRect(0,0,7,O);c.fillRect(O-7,0,7,O)})
// cửa kính cửa hàng, cửa sổ nhôm trắng, nhôm đen
const kinh=(kh,n,b)=>c=>{doc(c,0,0,O,O,b?'#7f939b':'#5d6a6e','#20272a');for(let i=0;i<7;i++){c.fillStyle=`hsla(${N()*360},25%,50%,.22)`;c.fillRect(N()*220,90+N()*90,ng(12,44),ng(30,80))}c.fillStyle='rgba(220,235,240,.16)';c.beginPath();c.moveTo(40,0);c.lineTo(120,0);c.lineTo(30,O);c.lineTo(-50,O);c.fill();c.beginPath();c.moveTo(160,0);c.lineTo(190,0);c.lineTo(100,O);c.lineTo(70,O);c.fill();c.fillStyle=kh;for(let i=0;i<=n;i++)c.fillRect(Math.min(O-8,i*(O-8)/n),0,8,O);c.fillRect(0,0,O,8);c.fillRect(0,O-10,O,10);if(b)c.fillRect(0,80,O,6)}
them('kinh',kinh('#b9bdb9',2,0))
them('nhomtrang',kinh('#eceeea',2,1))
them('nhomden',kinh('#2c2a28',3,1))
them('kinhgo',kinh('#5a2f1e',3,1))
// cửa sắt pa nô xanh bạc màu và cửa xếp tôn xanh nhạt
them('satxanh',c=>{c.fillStyle='#8fae9e';c.fillRect(0,0,O,O);for(let i=0;i<2;i++){const x=i*128;c.fillStyle='#5f7f70';c.fillRect(x,0,5,O);c.strokeStyle='#6f9080';c.lineWidth=4;for(const[y,h]of[[22,90],[130,96]]){c.strokeRect(x+18,y,92,h);c.strokeRect(x+34,y+16,60,h-32);c.fillStyle='rgba(255,255,255,.12)';c.fillRect(x+20,y+2,88,3)}}nhieu(c,0,0,O,O,260,90,150,.2,12);for(let i=0;i<9;i++){c.fillStyle=`rgba(50,46,40,${ng(.08,.24)})`;c.fillRect(ng(10,200),ng(90,190),ng(30,90),ng(3,9))}doc(c,0,170,O,86,'rgba(70,62,50,0)','rgba(70,62,50,.45)')})
them('xepmo',c=>{songTon(c,'#a9d0b4','#7fae90',26);for(const y of[70,150,210]){c.fillStyle='rgba(60,90,74,.28)';for(let i=0;i<26;i++)c.fillRect(i*O/26+3,y,4,3)}c.fillStyle='#6c8a7a';c.fillRect(0,0,O,4);c.fillRect(0,O-7,O,7)})
// kệ hàng tạp hoá, hàng treo, phòng khách, xưởng, quần áo, bếp gas
const ke=c=>{c.fillStyle='#231d17';c.fillRect(0,0,O,O);for(let j=0;j<6;j++){const y=6+j*42;let x=2;while(x<O-8){const a=ng(6,17),b=ng(16,33);c.fillStyle=`hsl(${chon([2,10,28,44,52,110,150,205,215,330])},${ng(28,62)}%,${ng(34,60)}%)`;c.fillRect(x,y+37-b,a,b);c.fillStyle='rgba(255,255,255,.4)';c.fillRect(x+1.5,y+40-b,a-3,b*.22);c.fillStyle='rgba(0,0,0,.25)';c.fillRect(x+a-1.5,y+37-b,1.5,b);x+=a+1}c.fillStyle='#b9b7ae';c.fillRect(0,y+37,O,4);c.fillStyle='rgba(0,0,0,.35)';c.fillRect(0,y+41,O,5)}}
them('hang',ke)
them('hangtreo',c=>{ke(c);for(let i=0;i<9;i++)for(let j=0;j<8;j++){c.fillStyle=`hsl(${chon([0,8,40,50,120,210,300])},80%,${ng(42,60)}%)`;c.fillRect(i*29+ng(0,6),j*32+ng(0,4),22,27);c.fillStyle='rgba(255,255,255,.55)';c.fillRect(i*29+5,j*32+9,13,6)}})
them('phong',c=>{doc(c,0,0,O,O,'#3d4a46','#1b1f1e');c.fillStyle='#2b3432';c.fillRect(0,170,O,86);c.fillStyle='#8fb0c4';c.fillRect(120,84,62,38);c.fillStyle='#c9d8de';c.fillRect(126,90,50,26);c.fillStyle='#4a2718';c.fillRect(96,150,110,42);c.fillStyle='#6b3a22';c.fillRect(20,160,56,50);c.fillRect(214,130,36,90);c.fillStyle='#7d6a3a';c.fillRect(40,40,40,52);c.fillStyle='#b5553a';c.fillRect(46,46,28,40);c.fillStyle='rgba(255,230,170,.12)';c.fillRect(0,0,O,60)})
them('xuong',c=>{doc(c,0,0,O,O,'#2c2824','#15120f');for(let i=0;i<16;i++){c.save();c.translate(20+i*14,250);c.rotate(ng(-.16,.16));c.fillStyle=chon(['#8a5f38','#6d4626','#a87a4a','#5a6168','#7a828a']);c.fillRect(-5,-ng(90,210),ng(5,13),220);c.restore()}c.fillStyle='#3d4348';c.fillRect(150,170,86,60);c.fillStyle='#8f3a2a';c.fillRect(20,196,60,40)})
them('quanao',c=>{doc(c,0,0,O,O,'#8c8f90','#4a4a4a');c.fillStyle='#c9ccc9';c.fillRect(0,46,O,4);for(let i=0;i<17;i++){const x=4+i*15,h=ng(96,150);c.fillStyle=`hsl(${chon([345,350,5,200,215,30,280,0])},${ng(20,75)}%,${ng(40,80)}%)`;c.beginPath();c.moveTo(x,50);c.lineTo(x+13,50);c.lineTo(x+15,58+h);c.lineTo(x-2,58+h);c.fill();c.fillStyle='rgba(0,0,0,.2)';c.fillRect(x+10,56,3,h)}c.fillStyle='rgba(230,240,240,.14)';c.beginPath();c.moveTo(60,0);c.lineTo(130,0);c.lineTo(40,O);c.lineTo(-30,O);c.fill();c.fillStyle='#c4c8c4';c.fillRect(0,0,7,O);c.fillRect(249,0,7,O);c.fillRect(125,0,6,O)})
them('gas',c=>{doc(c,0,0,O,O,'#6f8f88','#39443f');c.fillStyle='#1d2433';c.fillRect(20,20,210,70);for(let i=0;i<5;i++)for(let j=0;j<2;j++){const x=20+i*46,y=150+j*52;c.fillStyle=j?'#c92f62':'#d8447a';c.fillRect(x,y,34,46);c.fillStyle='#8d1f42';c.fillRect(x+24,y,10,46);c.fillRect(x+10,y-9,14,9)}c.fillStyle='#3a3a3c';c.fillRect(0,250,O,6)})

// đám loang mềm trong một ô 256
const dam8=(c,m,n,al)=>{for(let i=0;i<n;i++){const x=N()*O,y=N()*O,r=ng(20,80),g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${m},${al})`);g.addColorStop(1,`rgba(${m},0)`);c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)}}
// ----- gạch, đá ốp: ô vuông lát được theo từng ô atlas -----
them('damay',c=>{c.fillStyle='#efeee9';c.fillRect(0,0,O,O);dam8(c,'200,196,186',14,.16)
  for(let i=0;i<7;i++){let x=ng(-40,O),y=N()*O,l=ng(1,5);const m=chon(['176,164,144','160,160,158','190,178,156']);for(let k=0;k<16;k++){const a=x+ng(8,20),b=y+ng(-13,9);net(c,`rgba(${m},${ng(.12,.4)})`,l*ng(.4,1.3),[x,y],[a,b]);if(N()<.2)net(c,`rgba(${m},.22)`,1.2,[a,b],[a+ng(8,40),b+ng(-30,30)]);x=a;y=b}}
  net(c,'rgba(120,118,112,.35)',1.5,[1,0],[1,O]);net(c,'rgba(120,118,112,.35)',1.5,[0,1],[O,1])})
them('daden',c=>{c.fillStyle='#1b1d1f';c.fillRect(0,0,O,O);for(let i=0;i<900;i++){c.fillStyle=chon(['rgba(70,80,92,.5)','rgba(130,110,70,.35)','rgba(12,12,12,.6)','rgba(96,104,110,.35)']);c.fillRect(N()*O,N()*O,ng(2,11),ng(2,9))}doc(c,0,0,O,O,'rgba(150,170,180,.22)','rgba(0,0,0,.1)');net(c,'rgba(160,160,150,.5)',2,[1,0],[1,O]);net(c,'rgba(160,160,150,.5)',2,[0,1],[O,1])})
them('dadenvan',c=>{c.fillStyle='#17130f';c.fillRect(0,0,O,O);for(let i=0;i<22;i++){c.strokeStyle=`rgba(214,186,140,${ng(.3,.8)})`;c.lineWidth=ng(.8,2.6);c.beginPath();let x=N()*O,y=N()*O;c.moveTo(x,y);for(let k=0;k<5;k++){x+=ng(-10,40);y+=ng(-40,34);c.lineTo(x,y)}c.stroke()}net(c,'rgba(120,110,96,.6)',2,[1,0],[1,O])})
them('danau',c=>{c.fillStyle='#b58f66';c.fillRect(0,0,O,O);nhieu(c,0,0,O,O,900,90,200,.2,8);for(let i=0;i<9;i++)net(c,'rgba(120,84,52,.35)',3,[0,N()*O],[O,N()*O]);net(c,'rgba(80,60,40,.5)',2,[1,0],[1,O]);net(c,'rgba(80,60,40,.5)',2,[0,1],[O,1])})
them('gachthe',c=>{c.fillStyle='#31353a';c.fillRect(0,0,O,O);for(let j=0;j<8;j++){let x=-ng(0,40);while(x<O){const w=ng(34,84),v=ng(-16,18);c.fillStyle=`rgb(${92+v|0},${98+v|0},${106+v|0})`;c.fillRect(x+1.5,j*32+1.5,w-3,29);c.fillStyle='rgba(255,255,255,.12)';c.fillRect(x+1.5,j*32+1.5,w-3,4);x+=w}}})
them('gachdo',c=>{c.fillStyle='#a89c8c';c.fillRect(0,0,O,O);for(let j=0;j<16;j++)for(let i=-1;i<5;i++){const v=ng(-18,16),x=i*58+(j%2)*29,y=j*16;c.fillStyle=`rgb(${166+v|0},${86+v*.7|0},${62+v*.6|0})`;c.fillRect(x+2,y+2,54,12.5)}})
them('gachtho',c=>{c.fillStyle='#8a8274';c.fillRect(0,0,O,O);for(let j=0;j<8;j++)for(let i=-1;i<4;i++){const v=ng(-26,22),x=i*84+(j%2)*42,y=j*32;c.fillStyle=`rgb(${146+v|0},${136+v|0},${118+v|0})`;c.fillRect(x+3,y+3,78,26)}nhieu(c,0,0,O,O,500,50,110,.2,8)})
them('gachtrang',c=>{c.fillStyle='#b9b8b0';c.fillRect(0,0,O,O);for(let j=0;j<8;j++)for(let i=-1;i<5;i++){const v=ng(-9,6),x=i*64+(j%2)*32,y=j*32;c.fillStyle=`rgb(${238+v|0},${237+v|0},${230+v|0})`;c.fillRect(x+1,y+1,62,30)}nhieu(c,0,0,O,O,60,150,190,.18,9)})
them('gachhoa',c=>{c.fillStyle='#3a3d3e';c.fillRect(0,0,O,O);for(let i=0;i<6;i++)for(let j=0;j<6;j++){const x=i*O/6,y=j*O/6,w=O/6;c.strokeStyle='#e2e2da';c.lineWidth=6;c.strokeRect(x,y,w,w);c.beginPath();c.moveTo(x,y);c.lineTo(x+w,y+w);c.moveTo(x+w,y);c.lineTo(x,y+w);c.stroke();c.fillStyle='#e2e2da';c.fillRect(x+w*.3,y+w*.3,w*.4,w*.4);c.fillStyle='#3a3d3e';c.fillRect(x+w*.42,y+w*.42,w*.16,w*.16)}})
them('gachlat',c=>{c.fillStyle='#9a8d80';c.fillRect(0,0,O,O);for(let i=0;i<4;i++)for(let j=0;j<4;j++){const v=ng(-10,10);c.fillStyle=`rgb(${176+v|0},${92+v|0},${70+v|0})`;c.fillRect(i*64+1.5,j*64+1.5,61,61)}nhieu(c,0,0,O,O,300,90,170,.12,9)})
them('dabia',c=>{c.fillStyle='#c3c9cc';c.fillRect(0,0,O,O);nhieu(c,0,0,O,O,1200,130,215,.2,4);c.strokeStyle='#7d868c';c.lineWidth=5;c.strokeRect(12,12,232,232);c.strokeStyle='#e3e7e9';c.lineWidth=2;c.strokeRect(17,17,222,222);for(let i=0;i<9;i++){const x=40+i*22,y=128+34*Math.sin(i*1.4);c.strokeStyle='#7d868c';c.lineWidth=5;c.beginPath();c.arc(x,y,15,0,5);c.stroke();c.strokeStyle='#a6b0b6';c.lineWidth=1.6;c.beginPath();c.arc(x-1.5,y-1.5,15,0,5);c.stroke()}})
// ván gỗ cũ, lưới xanh, tranh phong cảnh, bảng đen, hộp công tơ, giấy dán, bao tải, bạt sọc, chăn hoa
them('vango',c=>{for(let i=0;i<9;i++){const v=ng(-16,20);c.fillStyle=`rgb(${104+v|0},${84+v|0},${66+v|0})`;c.fillRect(i*O/9,0,O/9-2,O);c.fillStyle='rgba(0,0,0,.7)';c.fillRect((i+1)*O/9-2,0,2.4,O);for(let k=0;k<7;k++){c.fillStyle='rgba(40,28,18,.25)';c.fillRect(i*O/9+N()*22,0,1.4,O)}}nhieu(c,0,150,O,106,120,40,90,.3,12)})
them('tranh',c=>{c.fillStyle='#6b3a22';c.fillRect(0,0,O,O);doc(c,14,14,228,130,'#8fb9d6','#e8e2c4');for(let i=0;i<7;i++){c.fillStyle=chon(['#5f8f5a','#7ba86a','#4a7a58']);c.beginPath();c.moveTo(14+i*30,146);c.quadraticCurveTo(34+i*34,ng(40,90),64+i*30,146);c.fill()}doc(c,14,144,228,98,'#8fc4d0','#4a94a8');c.fillStyle='#d8efe8';for(let i=0;i<8;i++)c.fillRect(24+N()*190,160+N()*70,ng(18,44),2.5);c.fillStyle='#6b4a2a';c.fillRect(60,176,40,7);c.strokeStyle='#a8683c';c.lineWidth=5;c.strokeRect(9,9,238,238)})
them('bangden',c=>{c.fillStyle='#8f949a';c.fillRect(0,0,O,O);c.fillStyle='#23332e';c.fillRect(10,10,236,236);for(let j=0;j<10;j++){c.strokeStyle='rgba(232,236,228,.75)';c.lineWidth=2;let x=24;while(x<224){const w=ng(8,26);c.beginPath();c.moveTo(x,34+j*21);for(let k=1;k<5;k++)c.lineTo(x+w*k/5,34+j*21+ng(-5,4));c.stroke();x+=w+7}}})
them('congto',c=>{c.fillStyle='#c4c8c6';c.fillRect(0,0,O,O);c.fillStyle='#9aa09e';c.fillRect(0,0,O,10);c.fillRect(240,0,16,O);for(const x of[26,136]){c.fillStyle='#2b3032';c.fillRect(x,36,88,74);c.fillStyle='#93a4a6';c.fillRect(x+10,46,68,40);c.fillStyle='#e0e2de';c.fillRect(x+20,58,48,12)}for(let j=0;j<3;j++){c.fillStyle=chon(['#3f62a8','#4a7ab8','#b8442e']);c.fillRect(30,140+j*32,ng(110,180),18);c.fillStyle='#fff';c.fillRect(38,146+j*32,ng(70,120),6)}})
them('giay',c=>{c.fillStyle='#a9a59a';c.fillRect(0,0,O,O);for(let i=0;i<26;i++){c.save();c.translate(N()*O,N()*O);c.rotate(ng(-.1,.1));c.fillStyle=chon(['#3a5fae','#e8e6da','#d8b03a','#c8402e','#3f9a6a','#e0e4ea']);c.fillRect(-28,-13,56,26);c.fillStyle='rgba(20,20,30,.6)';c.fillRect(-22,-6,44,4);c.fillRect(-22,3,34,3);c.restore()}})
them('batsoc',c=>{for(let i=0;i<16;i++){c.fillStyle=['#d9d4c8','#6f8fc0','#d9d4c8','#c86a5a'][i%4];c.fillRect(i*16,0,16,O)}for(let i=0;i<8;i++)doc(c,i*32,0,12,O,'rgba(0,0,0,.18)','rgba(0,0,0,.05)')})
them('chanhoa',c=>{c.fillStyle='#d8b8a0';c.fillRect(0,0,O,O);for(let i=0;i<60;i++){const x=N()*O,y=N()*O;c.fillStyle=chon(['#c84a30','#b83a28','#d8703a']);for(let k=0;k<5;k++){c.beginPath();c.arc(x+8*Math.cos(k*1.26),y+8*Math.sin(k*1.26),6,0,7);c.fill()}}for(let i=0;i<6;i++)doc(c,i*44,0,16,O,'rgba(60,20,10,.28)','rgba(60,20,10,.1)')})
them('rem',c=>{for(let i=0;i<30;i++){c.fillStyle=chon(['#d8cfb4','#8a7a5a','#3f7a5a','#e8e2d0','#4a6fa0','#cfc6a8']);c.fillRect(i*O/30,0,O/30-1.4,O);c.fillStyle='rgba(0,0,0,.35)';c.fillRect((i+1)*O/30-1.6,0,1.6,O)}})
// máy lạnh, tường toà nhà văn hoá, chữ thọ tròn dạng hoa văn, thùng giấy
them('maylanh',c=>{c.fillStyle='#d8d8cf';c.fillRect(0,0,O,O);c.fillStyle='#b5b6ad';c.fillRect(0,0,O,8);c.fillRect(0,248,O,8);c.fillStyle='#55585a';c.beginPath();c.arc(104,128,92,0,7);c.fill();for(let r=14;r<92;r+=11){c.strokeStyle='#a8aba6';c.lineWidth=3;c.beginPath();c.arc(104,128,r,0,7);c.stroke()}for(let i=0;i<8;i++)net(c,'#8d908c',4,[104,128],[104+92*Math.cos(i*.785),128+92*Math.sin(i*.785)]);c.fillStyle='#8f938c';for(let j=0;j<9;j++)c.fillRect(212,40+j*20,32,8)})
const tho=(nenM,m)=>c=>{c.fillStyle=nenM;c.fillRect(0,0,O,O);c.strokeStyle=m;c.lineWidth=13;c.beginPath();c.arc(128,128,108,0,7);c.stroke();c.lineWidth=10;for(const s of[-1,1]){for(const r of[78,50]){c.beginPath();c.moveTo(128+s*12,128-r);c.lineTo(128+s*r*.86,128-r);c.lineTo(128+s*r*.86,128-12);c.stroke();c.beginPath();c.moveTo(128+s*12,128+r);c.lineTo(128+s*r*.86,128+r);c.lineTo(128+s*r*.86,128+12);c.stroke()}net(c,m,10,[128+s*14,128],[128+s*84,128])}net(c,m,12,[128,40],[128,216])}
them('thodo',tho('#e6d3a4','#b8402c'))
them('thoxanh',tho('#8fa0b4','#5f7186'))
them('thung',c=>{for(let i=0;i<4;i++)for(let j=0;j<4;j++){const v=ng(-14,14);c.fillStyle=`rgb(${176+v|0},${136+v|0},${92+v|0})`;c.fillRect(i*64+1,j*64+1,62,62);c.fillStyle='rgba(230,220,190,.55)';c.fillRect(i*64+28,j*64+1,7,62);c.fillStyle='rgba(60,40,20,.5)';c.fillRect(i*64+8,j*64+36,22,9)}})
them('raulua',c=>{c.fillStyle='#5a4a34';c.fillRect(0,0,O,O);const m=['#d8402a','#f0a02c','#f4d03a','#6aa83c','#3f7a34','#e8e4c8','#8abf5a','#c83a5a'];for(let i=0;i<4;i++)for(let j=0;j<4;j++){const k=chon(m);for(let n=0;n<26;n++){c.fillStyle=k;c.beginPath();c.arc(i*64+7+N()*50,j*64+7+N()*50,ng(5,9),0,7);c.fill();c.fillStyle='rgba(255,255,255,.22)';c.beginPath();c.arc(i*64+5+N()*50,j*64+5+N()*50,3,0,7);c.fill()}c.strokeStyle='#2a3a7a';c.lineWidth=4;c.strokeRect(i*64+2,j*64+2,60,60)}})
if(soO>COT*COT)throw Error('atlas cua qua '+soO)

// vẽ cả atlas
const atlas=tam(O*COT,O*COT,NHE?(D.MANH?.75:.5):1,c=>{
  gieo(5)
  DS.forEach((ve,i)=>{const x=i%COT*O,y=(i/COT|0)*O;c.save();c.beginPath();c.rect(x,y,O,O);c.clip();c.translate(x,y);ve(c);c.restore()})
},false)
// toạ độ vân của một ô: [u0,v0,u1,v1]; lùi vào một chút để khỏi lem sang ô bên
export const oCua=t=>{
  const i=CUA[t];if(i===undefined)throw Error('khong co o cua '+t)
  const e=1.6/(O*COT),x=i%COT/COT,y=1-(i/COT|0)/COT
  return[x+e,y-1/COT+e,x+1/COT-e,y-e]
}
mat('cua',{map:atlas,roughness:.72},0)
// bản tự sáng ban đêm cho lòng cửa hàng, cửa sổ kính; độ sáng ăn theo vật liệu cũ mà khung đang chỉnh
mat('cuasang',{map:atlas,emissiveMap:atlas,emissive:0xffffff,roughness:.6},0)
Object.defineProperty(M.cuasang,'emissiveIntensity',{get:()=>M.hang.emissiveIntensity,set(){}})

// ===== vân tường và mái lát được =====
const K=NHE?(D.MANH?.8:.55):1
// vệt nước chảy và mốc đen từ trên xuống
// vệt nước mốc chảy dọc: thuôn, mờ hai mép
const vetMoc=(c,w,h,n,al)=>{
  for(let i=0;i<n;i++){const x=N()*w,y=N()*h*.8,l=ng(40,h*.42)*(.4+N()),r=ng(1.5,9),k=al*ng(.35,.9)
    for(const o of[-w,0,w])for(const q of[-h,0])for(const[e,t]of[[1,.4],[.62,.4],[.3,.5]]){const g=c.createLinearGradient(0,y+q,0,y+q+l);g.addColorStop(0,`rgba(62,63,58,${k*t})`);g.addColorStop(1,'rgba(62,63,58,0)');c.fillStyle=g;c.beginPath();c.moveTo(x+o-r*e,y+q);c.lineTo(x+o+r*e,y+q);c.lineTo(x+o+r*e*.3,y+q+l);c.lineTo(x+o-r*e*.3,y+q+l);c.fill()}}
}
const dam=(c,w,h,n,m,al,r0,r1)=>{for(let i=0;i<n;i++){const x=N()*w,y=N()*h,r=ng(r0,r1);for(const o of[-w,0,w])for(const q of[-h,0,h]){const g=c.createRadialGradient(x+o,y+q,0,x+o,y+q,r);g.addColorStop(0,`rgba(${m},${al})`);g.addColorStop(1,`rgba(${m},0)`);c.fillStyle=g;c.fillRect(x+o-r,y+q-r,r*2,r*2)}}}
// tường quét vôi, sơn: sạch hơn
mat('son',{map:tam(512,512,K,(c,w,h)=>{gieo(11);c.fillStyle='#f5f2ec';c.fillRect(0,0,w,h);nhieu(c,0,0,w,h,2600,205,250,.2,4);dam(c,w,h,16,'150,144,130',.1,30,120);vetMoc(c,w,h,18,.13)})},4.2)
// tường vữa cũ: mốc đen, bong sơn, lộ vữa
mat('moc',{map:tam(1024,1024,K,(c,w,h)=>{
  gieo(12);c.fillStyle='#eeede8';c.fillRect(0,0,w,h);nhieu(c,0,0,w,h,9000,120,235,.15,5)
  dam(c,w,h,22,'100,101,97',.22,50,200);dam(c,w,h,22,'238,237,232',.42,30,140)
  // mảng mốc đen kéo dài theo chiều nước chảy
  for(let i=0;i<30;i++){const x=N()*w,y=N()*h,r=ng(20,70),d=ng(1.6,4.5);for(const X of[-w,0,w])for(const Y of[-h,0,h]){c.save();c.translate(x+X,y+Y);c.scale(1,d);const g=c.createRadialGradient(0,-r*.3,0,0,0,r);g.addColorStop(0,`rgba(52,54,51,${ng(.16,.42)})`);g.addColorStop(1,'rgba(52,54,51,0)');c.fillStyle=g;c.fillRect(-r,-r,2*r,2*r);c.restore()}}
  for(let i=0;i<13;i++){const x=ng(60,w-60),y=ng(60,h-60);c.fillStyle=`rgba(${chon(['156,150,138','168,162,150','140,138,130','176,152,128'])},${ng(.3,.6)})`;c.beginPath();for(let j=0;j<15;j++){const a=j/15*6.28;c.lineTo(x+Math.cos(a)*ng(12,50),y+Math.sin(a)*ng(9,34))}c.fill()}
  vetMoc(c,w,h,80,.3);for(let i=0;i<9;i++){let x=N()*w,y=N()*h;c.strokeStyle='rgba(60,58,52,.45)';c.lineWidth=1.5;c.beginPath();c.moveTo(x,y);for(let k=0;k<9;k++){x+=ng(-18,18);y+=ng(6,30);c.lineTo(x,y)}c.stroke()}})},6.5)
// ngói tây lợp hàng, cũ sẫm loang rêu
const ngoi=(sach)=>(c,w,h)=>{gieo(sach?14:13);const cw=32,ch=43;c.fillStyle=sach?'#6e2f22':'#2f211b';c.fillRect(0,0,w,h);for(let j=0;j<h/ch;j++)for(let i=0;i<w/cw;i++){const x=i*cw,y=j*ch,v=sach?ng(-10,10):ng(-46,30),k=!sach&&N()<.32;const r=(k?98:192)+v,g=(k?74:104)+v*.7,b=(k?62:78)+v*.6;c.fillStyle=`rgb(${r|0},${g|0},${b|0})`;c.fillRect(x+1,y,cw-1,ch-3);doc(c,x+1,y,cw-1,12,'rgba(0,0,0,.5)','rgba(0,0,0,0)');c.fillStyle='rgba(0,0,0,.34)';c.fillRect(x+cw*.42,y,cw*.1,ch-3);c.fillStyle='rgba(255,235,215,.2)';c.fillRect(x+cw*.2,y+8,cw*.16,ch-12);c.fillRect(x+cw*.62,y+8,cw*.2,ch-12)}if(!sach){dam(c,w,h,26,'28,26,22',.5,24,110);nhieu(c,0,0,w,h,1500,40,120,.25,6)}}
mat('ngoicu',{map:tam(512,516,K,ngoi(0)),roughness:.95},3.2)
mat('ngoimoi',{map:tam(512,516,K,ngoi(1)),roughness:.75},3.2)
// xi măng thô, bê tông
mat('ximang',{map:tam(512,512,K,(c,w,h)=>{gieo(15);c.fillStyle='#ebe9e4';c.fillRect(0,0,w,h);nhieu(c,0,0,w,h,6000,130,225,.18,5);dam(c,w,h,20,'104,102,98',.24,30,150);vetMoc(c,w,h,26,.24)})},4)

// ===== vân thủng lỗ: hoa sắt, lưới, rễ si, lưới che chợ =====
export const LUOI={}
const LD=[];let soL=0
const themL=(t,ve)=>{LUOI[t]=soL++;LD.push(ve)}
// cánh cổng sắt đầu mũi mác uốn cong có vòng tròn giữa
themL('cong',c=>{const S='#fff';for(let i=0;i<=15;i++){const x=6+i*16.2,t=Math.abs(i-7.5)/7.5,y=20+52*t*t;net(c,S,5.4,[x,O],[x,y+12]);c.fillStyle=S;c.beginPath();c.moveTo(x-6,y+14);c.lineTo(x,y-6);c.lineTo(x+6,y+14);c.fill()}for(const y of[96,150,238]){c.fillStyle=S;c.fillRect(0,y,O,6)}c.strokeStyle=S;c.lineWidth=7;c.beginPath();c.arc(128,176,42,0,7);c.stroke();c.lineWidth=5;c.beginPath();c.arc(128,176,24,0,7);c.stroke();c.fillStyle=S;c.fillRect(122,40,12,216)})
// hoa sắt ô vuông (rào nhà sơn trắng)
themL('o',c=>{const S='#fff';for(let i=0;i<=8;i++){c.fillStyle=S;c.fillRect(i*31,0,6,O)}for(let j=0;j<=6;j++)for(let i=0;i<8;i++)if((i+j)%2){c.fillRect(i*31,j*40,34,5)}for(const y of[0,124,250])c.fillRect(0,y,O,6);c.lineWidth=5;c.strokeStyle=S;for(const x of[62,186]){c.strokeRect(x-22,40,44,56);c.strokeRect(x-22,160,44,56);net(c,S,4,[x-22,40],[x+22,96]);net(c,S,4,[x+22,40],[x-22,96])}})
// hoa sắt uốn mạ vàng
themL('hoa',c=>{const S='#fff';for(let i=0;i<=12;i++){c.fillStyle=S;c.fillRect(i*20.6,0,5,O)}for(const y of[0,70,180,250])c.fillRect(0,y,O,6);c.strokeStyle=S;c.lineWidth=6;for(let i=0;i<4;i++)for(const s of[-1,1]){const x=32+i*64;c.beginPath();for(let k=0;k<20;k++){const a=k/20*8,r=22-k;c.lineTo(x+s*(6+r*Math.cos(a)*.7),126+s*26+r*Math.sin(a))}c.stroke()}})
// lưới mắt cáo
themL('mat',c=>{for(let i=-12;i<24;i++){net(c,'#fff',2.8,[i*22,0],[i*22+O,O]);net(c,'#fff',2.8,[i*22,O],[i*22+O,0])}c.fillStyle='#fff';c.fillRect(0,0,O,5);c.fillRect(0,O-6,O,6)})
// rễ phụ cây si buông
themL('re',c=>{for(let i=0;i<34;i++){const x=6+N()*244,l=ng(90,250);net(c,'#fff',ng(2,4.4),[x,0],[x+ng(-5,5),l*.5],[x+ng(-7,7),l])}})
// lưới đen che nắng chợ
themL('che',c=>{c.fillStyle='#fff';for(let j=0;j<43;j++)if(N()<.93)c.fillRect(0,j*6,O,3.6);for(let i=0;i<16;i++)c.fillRect(i*16,0,4,O)})
// nan ngang inox
themL('nan',c=>{c.fillStyle='#fff';for(const y of[4,60,116,172,228])c.fillRect(0,y,O,9);for(const x of[0,82,164,246])c.fillRect(x,0,10,O);c.strokeStyle='#fff';c.lineWidth=7;c.beginPath();c.moveTo(128,20);c.lineTo(176,120);c.lineTo(128,220);c.lineTo(80,120);c.closePath();c.stroke()})
// chấn song đứng
themL('dung',c=>{c.fillStyle='#fff';for(let i=0;i<16;i++)c.fillRect(i*16.2+2,0,5.4,O);for(const y of[0,62,190,248])c.fillRect(0,y,O,7)})
const COTL=4
const atlasL=tam(O*COTL,O*2,NHE?.75:1,c=>{gieo(6);LD.forEach((ve,i)=>{const x=i%COTL*O,y=(i/COTL|0)*O;c.save();c.beginPath();c.rect(x,y,O,O);c.clip();c.translate(x,y);ve(c);c.restore()})},false)
export const oLuoi=t=>{const i=LUOI[t],e=2/(O*COTL),x=i%COTL/COTL,y=1-(i/COTL|0)/2;if(i===undefined)throw Error('luoi '+t);return[x+e,y-.5+e,x+1/COTL-e,y-e]}
mat('luoi',{map:atlasL,alphaTest:.35,roughness:.5,metalness:.3},0)

// ===== atlas biển hiệu: cấp ô dần, mỗi biển vẽ một lần =====
const BW=2048,BH=2048,BO=[512,128]
const kB=NHE?(D.MANH?.75:.5):1
const cvB=document.createElement('canvas');cvB.width=BW*kB;cvB.height=BH*kB
const cB=cvB.getContext('2d');cB.scale(kB,kB)
const texB=new T.CanvasTexture(cvB);texB.colorSpace=T.SRGBColorSpace;texB.anisotropy=8
mat('bien',{map:texB,emissiveMap:texB,emissive:0xffffff,emissiveIntensity:.05,roughness:.6},0)
Object.defineProperty(M.bien,'emissiveIntensity',{get:()=>.02+M.hang.emissiveIntensity*.28,set(){}})
let soB=0;const coB=new Map()
const FONT='"Noto Sans","Be Vietnam Pro",sans-serif',FHOA='"Noto Serif","Be Vietnam Pro",serif'
// chữ co cho vừa bề ngang
const chuVua=(c,t,x,y,w,f,kieu)=>{do{c.font=kieu.replace('$',f|0);f*=.95}while(c.measureText(t).width>w&&f>8);c.fillText(t,x,y)}
// ve: hàm (c,w,h) hoặc bản mô tả {nen,vien,mau,chu,phu,mauPhu,nghieng}
export const oBien=(khoa,b)=>{
  let i=coB.get(khoa)
  if(i===undefined){
    i=soB++;if(i>=64)throw Error('het o bien');coB.set(khoa,i)
    const x=i%4*BO[0],y=(i/4|0)*BO[1],w=BO[0],h=BO[1]
    cB.save();cB.beginPath();cB.rect(x,y,w,h);cB.clip();cB.translate(x,y);cB.textAlign='center';cB.textBaseline='middle';gieo(i+300)
    if(typeof b==='function')b(cB,w,h);else{
      cB.fillStyle=b.nen;cB.fillRect(0,0,w,h)
      if(b.dai){cB.fillStyle=b.dai;cB.fillRect(0,h*.7,w,h*.3)}
      if(b.vien){cB.strokeStyle=b.vien;cB.lineWidth=9;cB.strokeRect(5,5,w-10,h-10)}
      if(b.hinh)b.hinh(cB,w,h)
      const x0=b.hinh?w*.6:w/2,rong=b.hinh?w*.72:w*.9
      if(b.bong){cB.fillStyle=b.bong;chuVua(cB,b.chu,x0+3,h*(b.phu?.4:.53)+3,rong,h*(b.phu?.5:.6),(b.nghieng?'italic ':'')+'800 $px '+FONT)}
      cB.fillStyle=b.mau;chuVua(cB,b.chu,x0,h*(b.phu?.4:.53),rong,h*(b.phu?.5:.6),(b.nghieng?'italic ':'')+'800 $px '+FONT)
      if(b.phu){cB.fillStyle=b.mauPhu||b.mau;chuVua(cB,b.phu,x0,h*.82,rong,h*.2,'600 $px '+FONT)}
      nhieu(cB,0,0,w,h,60,90,160,.08,14)
    }
    cB.restore();texB.needsUpdate=true
  }
  const e=1.5/BW,u=i%4*BO[0]/BW,v=1-(i/4|0)*BO[1]/BH
  return[u+e,v-BO[1]/BH+e,u+BO[0]/BW-e,v-e]
}
// băng rôn mừng xuân: mấy kiểu nền như ảnh
const hoaDao=(c,w,h,m)=>{for(let i=0;i<40;i++){const q=i%2?w-N()*w*.2:N()*w*.2,e=N()*h;for(let j=0;j<5;j++){c.fillStyle=chon(m);c.beginPath();c.arc(q+7*Math.cos(j*1.26),e+7*Math.sin(j*1.26),5,0,7);c.fill()}}}
export const RON={
  do:(xom)=>(c,w,h)=>{const g=c.createLinearGradient(0,0,w,0);g.addColorStop(0,'#c0101a');g.addColorStop(.5,'#e8272c');g.addColorStop(1,'#c0101a');c.fillStyle=g;c.fillRect(0,0,w,h);hoaDao(c,w,h,['#ffb3cb','#ff8fb3','#ffd23f']);c.fillStyle='#fff';if(xom)chuVua(c,xom,w/2,h*.17,w*.6,h*.19,'700 $px '+FONT);c.fillStyle='#ffe25a';chuVua(c,'Chúc Mừng Năm Mới',w/2,h*(xom?.5:.42),w*.66,h*.4,'italic 700 $px '+FHOA);c.fillStyle='#ffe25a';chuVua(c,xom?'An Khang Thịnh Vượng':'Xuân Đinh Mùi 2027',w/2,h*.83,w*.5,h*.18,'700 $px '+FONT)},
  trang:(c,w,h)=>{c.fillStyle='#cfd2cd';c.fillRect(0,0,w,h);nhieu(c,0,0,w,h,300,120,190,.25,12);c.fillStyle='#7d8a90';chuVua(c,'Chúc Mừng Năm Mới',w*.5+2,h*.45+2,w*.86,h*.5,'italic 700 $px '+FHOA);c.fillStyle='#e9ebe6';chuVua(c,'Chúc Mừng Năm Mới',w/2,h*.45,w*.86,h*.5,'italic 700 $px '+FHOA)},
  cam:(c,w,h)=>{doc(c,0,0,w,h,'#d39a5e','#c0824a');hoaDao(c,w*.6,h,['#f4e08a','#f8efc0']);c.fillStyle='#d8472e';chuVua(c,'Chúc Mừng Năm Mới',w*.54,h*.42,w*.76,h*.46,'italic 700 $px '+FHOA);c.fillStyle='#e8d13a';c.fillRect(w*.56,h*.68,w*.34,h*.22);c.fillStyle='#2f6a3a';chuVua(c,'Xuân Đinh Mùi 2027',w*.73,h*.79,w*.32,h*.15,'700 $px '+FONT)},
  sen:(c,w,h)=>{c.fillStyle='#d8dcd8';c.fillRect(0,0,w,h);c.strokeStyle='#8a9490';c.lineWidth=8;c.strokeRect(4,4,w-8,h-8);c.fillStyle='#46525a';chuVua(c,'CHÚC MỪNG NĂM MỚI',w/2,h*.54,w*.9,h*.5,'700 $px '+FONT)},
  xanh:(ten)=>(c,w,h)=>{c.fillStyle='#35a79c';c.fillRect(0,0,w,h);c.fillStyle='#2a857d';for(let i=0;i<26;i++)c.fillRect(i*20,0,3,h);c.fillStyle='#c81c20';chuVua(c,ten,w/2,h*.54,w*.92,h*.58,'800 $px '+FONT)},
}
// khẩu hiệu đỏ treo cột điện: chỉ kẻ dòng, không ghi chữ
export const KHAU=(c,w,h)=>{c.fillStyle='#d3231c';c.fillRect(0,0,w,h);c.fillStyle='#ffd94a';for(let i=0;i<6;i++){const x=40+i*78;for(let j=0;j<4;j++)c.fillRect(x,18+j*25,ng(20,34)+20,11)}}
