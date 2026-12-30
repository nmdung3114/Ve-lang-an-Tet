// Bộ viết tắt để mô tả nhà cho gọn, dùng chung cho các tệp lang_trai.js, lang_phai.js, lang_bo_kia.js
import*as D from'./main.js'
import{khung,hop,ong,tu,tuong,tru,rao,canhCong,maiVong,congNgo,lanCan,mayHien,bienHieu,DO,o1,tonSong,cau,chop,dam,nhaThat,tuongTru,thanh,bo}from'./nha_that.js'
import{datCay}from'./cay_lang.js'
import{ng,N,chon}from'./van_nha.js'
const{V,T}=D
// một lỗ cửa: ô atlas, tâm u, chân y, rộng, cao
export const C=(k,u,y,w,h,o)=>({k,u,y,w,h,...o})
// cửa mở toang, thấy lòng nhà
export const MO=(long,u,w,h,o)=>({k:'trong',long,u,y:0,w,h,...o})
// nền sân từ mặt đường lùi vào trong
export const nenSan=(x0,x1,u0,u1,k='via',c='#c9c4b8',y=.1)=>hop(k,x0,x1,-.1,y,u0,u1,c,'d')
// tường thấp, tường rào kín hai mặt
export const tuongThap=(x,u0,u1,h,c='#bdb7a8',k='moc',day=.16)=>{tuong(k,x+day/2,u0,x+day/2,u1,0,h,c);tuong(k,x-day/2,u1,x-day/2,u0,0,h,dam(c,.92));hop('ximang',x-day/2-.05,x+day/2+.05,h,h+.07,u0,u1,'#9b9486')}
// tường rào chạy sâu vào trong (vuông góc với đường)
export const tuongDoc=(u,x0,x1,h,c='#bdb7a8',k='moc')=>{tuong(k,x0,u+.08,x1,u+.08,0,h,dam(c,.9));tuong(k,x1,u-.08,x0,u-.08,0,h,dam(c,.9));hop('ximang',x0,x1,h,h+.07,u-.13,u+.13,'#9b9486','')
  tuong(k,x1,u-.08,x1,u+.08,0,h,c)}
// bụi cây trong chậu, hàng chậu trên thềm
export const chauCay=(x,u,k=1,hoa=0)=>{ong('son',[x,0,u],[x,.34*k,u],.15*k,chon(['#a5563c','#d8d2c2','#8b9aa0','#a8453a','#6d7f8a']),8,.21*k)
  datCay(hoa==='#e0418a'?'hoagiay':'bui',x,(hoa==='#e0418a'?.72:.26)*k,u,hoa==='#e0418a'?.3*k:.46*k,ng(0,6))
  if(hoa&&hoa!=='#e0418a')for(let i=0;i<9;i++){const a=i*2.4,r=ng(.05,.26)*k;cau('son',x+Math.cos(a)*r,ng(.55,.95)*k,u+Math.sin(a)*r,.045*k,hoa,1,4)}}
// hàng hoá chất trước cửa: thùng, két, bao
export const hangBay=(x,u0,u1,n=6)=>{for(let i=0;i<n;i++){const u=ng(u0,u1),w=ng(.22,.44),h=ng(.18,.5);hop('son',x-ng(.2,.45),x+ng(.1,.3),.0,h,u-w/2,u+w/2,chon(['#b08a5c','#bd9a68','#a8463c','#46688f','#c9a648','#54805f','#cfcbbe','#9c7850','#8a8d8c','#c4b594']),'')}}
// ghế nhựa đỏ, bàn nhựa
export const gheNhua=(x,u,c='#b3281f')=>{for(const a of[-.13,.13])for(const b of[-.13,.13])ong('son',[x+a,0,u+b],[x+a*.8,.42,u+b*.8],.02,c,3);hop('son',x-.16,x+.16,.4,.45,u-.16,u+.16,c,'')}
export const banNhua=(x,u,c='#b0884f')=>{for(const a of[-.3,.3])for(const b of[-.4,.4])ong('kim',[x+a,0,u+b],[x+a,.55,u+b],.018,'#8d9296',3);hop('son',x-.4,x+.4,.55,.59,u-.5,u+.5,c,'')}
// thân cây trong khung nhà dùng cây chung của làng
export const cayTai=(k,x,u,s=1)=>datCay(k,x,0,u,[s,s*ng(.94,1.08),s],ng(0,6.2))
// người, xe trong khung nhà; hướng mặt ra đường là PI/2
export const nguoi=(x,u,ry,o)=>D.nguoi(x,-u,ry,o)
export const xeMay=(x,u,ry=0,c='#b3242a')=>D.xe(x,-u,ry,c)
export const xeDap=(x,u,ry=0,c='#2c4a86')=>D.xd(x,-u,ry,c)
export{khung,hop,ong,tu,tuong,tru,rao,canhCong,maiVong,congNgo,lanCan,mayHien,bienHieu,DO,o1,tonSong,cau,chop,dam,nhaThat,tuongTru,thanh,bo,datCay,ng,N,chon,V,T,D}
