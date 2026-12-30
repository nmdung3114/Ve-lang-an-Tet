// Trang phục đoàn rước và hội làng, dựng trên bộ hình người chung:
// áo khiêng kiệu gi-lê đỏ viền vàng, áo lụa vàng nẹp đỏ, áo thụng tế, áo dài khăn xếp, áo nẹp khăn đầu rìu
// Kiểu và màu theo tài liệu 03-dem-30-xong-den.md và ảnh ao-khieng-kieu-khieng-trong.png
import * as T from 'three'
import{mauCua,dam,muot}from'./hinh_nguoi.js'
import{VAI}from'./quan_ao.js'
import{nguoi}from'./main.js'
const PI=Math.PI,E=2.35

// một lớp vải khoác ngoài thân: Y các hàng từ gấu lên, them(y) độ rộng thêm so với áo trong, mau(i) màu từng hàng
const lopVai=(g,t,ct,Y,them,mau,o={})=>{
  const n=o.n||[9,16,26,36][ct],e=2/E
  g.luoi(Y.length-1,n,(i,j)=>{
    const y=Y[i],yc=Math.max(y,t.hem+.01),f=j/n*2*PI,s=Math.sin(f),c=Math.cos(f),d=them(y)
    return[(t.rw(yc)+d)*Math.sign(s)*Math.pow(Math.abs(s),e),y,((c>0?t.rf(yc):t.rs(yc))+d)*Math.sign(c)*Math.pow(Math.abs(c),e)]
  },(p,i,j)=>dam(mau(i),o.nep&&j%2?.93:1),{kin:true,haiMat:o.haiMat,mauTrong:o.mauTrong})
}
// dải viền phẳng men theo mặt trước áo, từ A tới B
const daiVien=(g,t,A,B,w,mau,noi,ct)=>{
  const n=ct>1?8:ct?4:2,dx=B[0]-A[0],dy=B[1]-A[1],l=Math.hypot(dx,dy),nx=-dy/l*w/2,ny=dx/l*w/2
  g.luoi(n,1,(i,j)=>{const k=i/n,q=j?1:-1,x=A[0]+dx*k+q*nx,y=A[1]+dy*k+q*ny;return[x,y,t.Z(x,Math.max(y,t.hem+.01))+noi]},mau,{huong:[0,0,1]})
}

// ----- gi-lê đỏ của người khiêng kiệu, khiêng trống
const DO='#cf1a1c',VANG='#f6cf1e',DO_SAM='#b01315'
const gile=o=>(g,t,ct)=>{
  const a=mauCua(DO),v=mauCua(VANG),y1=-.29,xoe=y=>.013+.007*muot(.38,.46,y)+.075*muot(-.06,y1,y)
  const Y=ct?[y1,-.262,-.2619,-.1,.0,.12,.3,.42,.452,.476,.492,.505,.516]:[y1,-.262,-.2619,.0,.45,.512]
  lopVai(g,t,ct,Y,xoe,i=>i<2?v:a,{haiMat:true,mauTrong:DO_SAM})
  // cổ chữ V: sơ mi trắng bên trong, hai dải viền vàng
  const m=ct>1?6:3;g.luoi(m,2,(i,j)=>{const k=i/m,y=.33+.185*k,x=(j-1)*.062*k;return[x,y,t.Z(x,y)+.0225]},'#f3f2ee',{huong:[0,0,1]})
  for(const s of[-1,1]){daiVien(g,t,[s*.07,.517],[0,.318],.021,VANG,.025,ct);if(ct)daiVien(g,t,[s*.085,.455],[s*.155,.44],.008,VANG,.0225,ct)}
  // cầu vai trùm đầu tay áo, viền vàng ở nách
  const x=VAI(o)
  for(const s of[-1,1]){
    g.cau([s*(x-.004),.418,0],.078,a,[1,.88,1.1],ct>1?14:ct?9:4)
    if(ct)g.trong(new T.Matrix4().makeRotationZ(s*.62).setPosition(s*(x+.021),.392,0),()=>g.xuyen(.064,.076,.0095,0,v,ct>1?20:12,ct>1?6:4))
  }
  // đường viền trên eo, thắt lưng vải đỏ buộc bên hông
  lopVai(g,t,ct,[.118,.14],()=>.0165,()=>v)
  lopVai(g,t,ct,ct?[.028,.04,.09,.102]:[.03,.1],()=>.02,()=>mauCua(DO_SAM),{nep:ct>1})
  if(ct){const X=-(t.rw(.06)+.016);g.cau([X,.062,.045],.027,DO_SAM,[.8,1,1.15],7);for(const[d,l]of[[.0,.27],[.035,.2]])g.luoi(3,1,(i,j)=>[X-.012-.03*i/3,.055-l*i/3,.03+d+j*.034],dam(DO_SAM,d?1.1:.95),{haiMat:.003,huong:[-1,0,0]})}
}
// người khiêng kiệu, khiêng trống, đánh trống, đánh chiêng; hd: hai bàn tay
export const leKhieng=hd=>nguoi(0,0,0,{ao:'#f3f2ee',quan:'#c4181a',tay:1,hd,xa:['#f3c81c','#2fa05a'],do:{ao:'somi',kieuQuan:'xacap',kieuGiay:'vai',giay:'#26221f',kieu:'cua',mu:'xo',mauMu:'#d11d20',beo:1.02,phuThan:gile({beo:1.02})}})

// ----- áo lụa vàng dài nửa đùi, cầu vai đỏ, nẹp đỏ có cúc giữa ngực, viền cổ tay và gấu đỏ
const nguVang=(g,t,ct)=>{
  const v=mauCua('#f6c40e'),d=mauCua('#c8141c'),y1=-.3,xoe=y=>.005+.055*muot(-.05,y1,y)
  lopVai(g,t,ct,ct?[y1,-.262,-.2619,-.16,-.04,.02]:[y1,-.26,-.2599,.0],xoe,i=>i<2?d:v,{haiMat:true,mauTrong:'#b98a0c'})
  lopVai(g,t,ct,ct?[.405,.452,.476,.492,.505,.518]:[.41,.478,.515],()=>.006,()=>d)
  daiVien(g,t,[0,.42],[0,-.255],.044,d,.0075,ct)
  if(ct)for(let i=0;i<5;i++){const y=.37-i*.1;g.cau([0,y,t.Z(0,Math.max(y,t.hem))+.011],.0085,'#fbf4dc',[1,1,.6],5)}
}
export const leNgu=(hd=[[-.27,1.0,.12],[.12,1.2,.4]])=>nguoi(0,0,0,{ao:'#f6c40e',quan:'#eebc12',tay:1,hd,do:{ao:'le',phu:'#c8141c',kieuQuan:'lua',kieuGiay:'vai',giay:'#26221f',phuThan:nguVang}})

// ----- áo thụng tế: dài gần chân, tay rộng, thắt lưng; o: {dai: màu thắt lưng, mu:'chuon' mũ cánh chuồn, khan: màu khăn xếp, toc, quan, y1: gấu áo}
const thung=(m,dai,y1)=>(g,t,ct)=>{
  const a=mauCua(m),v=dam(a,.62),xoe=y=>.004+.135*muot(.05,y1,y)
  lopVai(g,t,ct,ct?[y1,y1+.025,y1+.0251,y1*.66,y1*.33,-.06,.03]:[y1,y1*.5,.02],xoe,i=>ct&&i<2?v:a,{haiMat:true,mauTrong:dam(a,.5),nep:ct>1})
  if(dai)lopVai(g,t,ct,ct?[.045,.052,.088,.095]:[.045,.095],()=>.014,()=>mauCua(dai))
}
export const leThung=(m,o={})=>nguoi(0,0,0,{ao:m,quan:o.quan||m,tay:1,hd:o.hd||[[-.1,1.1,.33],[.1,1.1,.33]],k:o.k,toc:o.toc,do:{ao:'the',khongTa:1,tayRong:.062,kieuQuan:'lua',kieuGiay:'vai',giay:'#1f1c1a',vien:o.dai||'#d9b04a',kieu:'ngan',mu:o.mu||'xep',mauMu:o.khan||'#1a1f3a',phuThan:thung(m,o.dai,o.y1??-.78),...(o.toc?{tuoi:3,nhan:1,toc:o.toc}:{tuoi:2}),rau:o.rau}})

// ----- áo dài đi hội: nu 1 áo dài nữ quấn khăn vấn, 0 áo the khăn xếp
export const leAoDai=(nu,m,o={})=>nguoi(0,0,0,{ao:m,quan:o.quan||'#f4f1ea',dai:nu,toc:o.toc,k:o.k,tay:o.hd?2:0,hd:o.hd,do:{ao:nu?'aodai':'the',kieuQuan:'lua',kieuGiay:nu?'caogot':'guoc',kieu:nu?'bui':'ngan',mu:o.mu??(nu?'van':'xep'),mauMu:o.khan||(nu?'#7a1a34':'#15182a'),khan:0,tui:0,hoa:nu?o.hoa||'#f6dc8a':0,vien:o.vien||(nu?dam(m,1.4):'#d9b04a'),...(o.toc?{tuoi:3,nhan:1,rau:nu?0:o.toc}:{tuoi:1})}})

// ----- quân cờ, người cầm đuốc, trai làng dự trò: áo nẹp cài khuy, thắt lưng, khăn buộc đầu
const thatLung=c=>(g,t,ct)=>{lopVai(g,t,ct,ct?[.03,.04,.085,.095]:[.035,.095],()=>.012,()=>mauCua(c));if(ct){const X=t.rw(.06)+.008;for(const l of[.17,.12])g.luoi(2,1,(i,j)=>[X+.012*i,.06-l*i/2,.02+(l>.15?0:.03)+j*.03],dam(c,.92),{haiMat:.003,huong:[1,0,0]})}}
// vt: [x,z,hướng] chỗ đứng; cho: ngoi, y, boTay...
export const leLinh=({ao,quan,khan,that,hd,nu,k,mu,coc,toc,tay=1,vt=[0,0,0],cho})=>nguoi(...vt,{ao,quan,tay,hd,dai:nu,k,coc,toc,...cho,do:{ao:'nau',phu:dam(ao,.7),mauNut:'#f0dc9a',kieuQuan:coc?'xan':'nau',kieuGiay:coc?'dat':'vai',giay:'#2a2622',mu:khan?mu||'bang':0,mauMu:khan,phuThan:that?thatLung(that):undefined}})
