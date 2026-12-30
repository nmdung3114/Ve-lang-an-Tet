// Thực đơn của quán Phố Mới, dùng cho cả chương 10 và lúc đi dạo ghé quán. Trả bằng xu trong ví
import*as TK from'./taikhoan.js'
import{MON,GIA_HAT,GIA_MIA}from'./c10_do.js'
import{cuon}from'./cuon.js'
const CSS=`#pmm{position:fixed;inset:0;z-index:3;display:none;place-items:center;background:#0b0705a6;font-family:"Noto Sans",system-ui,sans-serif}#pmm.co{display:grid}#pmm>div{width:min(800px,94vw);background:#2b150df2;border:1.5px solid #e0b26499;border-radius:16px;padding:10px 16px 12px;box-shadow:0 10px 40px #000a}#pmm header{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}#pmm h2{margin:0;font:700 19px "Noto Sans",system-ui,sans-serif;color:#ffe3b0}#pmm header span{font:700 15px "Noto Sans",system-ui,sans-serif;color:#ffd23a}#pmm .ds{display:grid;grid-template-columns:repeat(4,1fr);gap:7px;max-height:calc(100vh - 128px);overflow-y:auto}#pmm .ds button{display:flex;align-items:center;gap:9px;text-align:left;font:600 14px/1.2 "Noto Sans",system-ui,sans-serif;color:#fff8e8;background:#ffffff12;border:1.5px solid #ffffff38;border-radius:12px;min-height:58px;padding:6px 10px;cursor:pointer;touch-action:manipulation}#pmm .ds button.co{background:#a81e17;border-color:#ffd98a}#pmm .ds canvas{position:static;flex:none;width:28px;height:42px;cursor:pointer}#pmm .ds small{display:block;font-size:13px;color:#ffd98a;font-weight:700}#pmm footer{display:flex;gap:10px;align-items:center;justify-content:space-between;margin-top:9px}#pmm footer p{margin:0;font:500 14px "Noto Sans",system-ui,sans-serif;color:#fff8e8}#pmm footer div{display:flex;gap:8px}#pmm footer button{font:700 17px "Noto Sans",system-ui,sans-serif;color:#3a1604;background:var(--quy);border:1.5px solid #fff0c4;border-radius:24px;min-height:48px;padding:0 26px;cursor:pointer;touch-action:manipulation}#pmm footer button.th{background:none;color:#fff4dc;border-color:#ffffff66;padding:0 18px}#pmm footer button:disabled{background:#5b5a4a;color:#fff;border-color:#fff3}`
let o=null
const ANVAT=[{ma:'hat',ten:'Hướng dương',gia:GIA_HAT},{ma:'mia',ten:'Mía nướng',gia:GIA_MIA}]
// hình nhỏ của món: cốc nắp vòm nhiều lớp màu, đĩa hạt, đĩa mía
const veHinh=(c,m)=>{
  c.width=84;c.height=126;const g=c.getContext('2d');g.lineWidth=3;g.strokeStyle='#fffc'
  if(m.mau){
    g.save();g.beginPath();g.moveTo(12,44);g.lineTo(72,44);g.lineTo(63,112);g.quadraticCurveTo(42,122,21,112);g.closePath();g.clip()
    const q=g.createLinearGradient(0,120,0,46);m.mau.forEach((x,i)=>q.addColorStop(i/(m.mau.length-1),x));g.fillStyle=q;g.fillRect(0,40,84,86)
    if(m.tc){g.fillStyle='#1d120c';for(let i=0;i<9;i++){g.beginPath();g.arc(24+i%5*9,110-(i/5|0)*8-(i%2)*3,4.2,0,7);g.fill()}}
    if(m.da){g.fillStyle='#ffffffb0';for(const[x,y,a]of[[28,52,.3],[46,56,-.2],[60,50,.6]]){g.save();g.translate(x,y);g.rotate(a);g.fillRect(-6,-6,12,12);g.restore()}}
    g.restore();g.beginPath();g.moveTo(12,44);g.lineTo(21,112);g.quadraticCurveTo(42,122,63,112);g.lineTo(72,44);g.stroke()
    g.strokeStyle='#e23b46';g.lineWidth=6;g.beginPath();g.moveTo(44,46);g.lineTo(52,4);g.stroke();g.strokeStyle='#fffc';g.lineWidth=3;g.beginPath();g.moveTo(8,44);g.lineTo(76,44);g.moveTo(14,42);g.bezierCurveTo(16,14,68,14,70,42);g.stroke()
    if(m.lat){g.fillStyle=m.lat;g.beginPath();g.arc(26,42,9,0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=2;g.stroke()}
    return
  }
  g.fillStyle='#f0ede2';g.beginPath();g.ellipse(42,92,40,16,0,0,7);g.fill();g.fillStyle='#d8d2c4';g.beginPath();g.ellipse(42,90,30,10,0,0,7);g.fill()
  if(m.ma==='hat')for(let i=0;i<34;i++){const a=i*2.4,r=26*Math.sqrt(i/34);g.fillStyle=i%4?'#2f2a28':'#e8e2d4';g.beginPath();g.ellipse(42+r*Math.cos(a),84-(26-r)*.7+r*.3*Math.sin(a),5,2.6,a,0,7);g.fill()}
  else for(const[x,y,a]of[[30,84,-.15],[52,86,.12],[42,74,-.05],[36,64,.1]]){g.save();g.translate(x,y);g.rotate(a);g.fillStyle='#d9b45a';g.fillRect(-26,-6,52,12);g.fillStyle='#5a3414';for(const p of[-18,-4,11])g.fillRect(p,-6,6,12);g.fillStyle='#f6ecc0';g.fillRect(24,-6,4,12);g.restore()}
}
export const dongThucDon=()=>o&&o.classList.remove('co')
/* mở thực đơn. them: được gọi riêng đồ ăn vặt; moi: chữ "ai mời" khi ví thiếu; thoi: có nút Thôi;
   xong({mon:-1|số món,hat,mia,g:tiền,moi:true nếu được mời}) hoặc xong(null) khi bấm Thôi */
export const moThucDon=({kt,them,moi,thoi,xong})=>{
  if(!o){const s=document.createElement('style');s.textContent=CSS;document.head.append(s);o=document.createElement('div');o.id='pmm';o.innerHTML='<div><header><h2>Hôm nay uống gì?</h2><span></span></header><div class=ds></div><footer><p></p><div><button class=th>Thôi</button><button class=gn>Gọi nước</button></div></footer></div>';document.body.append(o);cuon(o.querySelector('.ds'))}
  let mon=-1;const an={hat:false,mia:false},ds=o.querySelector('.ds'),nut=o.querySelector('.gn'),p=o.querySelector('footer p')
  const tong=()=>(mon>=0?MON[mon].gia:0)+ANVAT.reduce((s,a)=>s+(an[a.ma]?a.gia:0),0)
  const ve=()=>{
    const vi=TK.nay(),g=tong();o.querySelector('header span').textContent='Ví của '+vi.ten+': '+vi.tien+' xu'
    ;[...ds.children].forEach((b,i)=>b.classList.toggle('co',i<MON.length?i===mon:an[ANVAT[i-MON.length].ma]))
    nut.disabled=mon<0&&!(them&&g);p.textContent=g?(g>vi.tien?'Hết '+g+' xu, ví không đủ thì '+moi:'Hết '+g+' xu'):'Chọn một món, thêm đồ ăn vặt nếu thích'
  }
  ds.textContent=''
  ;[...MON,...ANVAT].forEach((m,i)=>{
    const b=document.createElement('button'),c=document.createElement('canvas'),s=document.createElement('span'),g=document.createElement('small')
    veHinh(c,m);s.textContent=m.ten;g.textContent=m.gia+' xu';s.append(g);b.append(c,s)
    b.onclick=()=>{if(m.ma)an[m.ma]=!an[m.ma];else mon=mon===i&&them?-1:i;kt.keng(880,.02,.1);ve()};ds.append(b)
  })
  o.querySelector('.th').style.display=thoi?'':'none';o.querySelector('.th').onclick=()=>{dongThucDon();xong(null)}
  nut.onclick=()=>{const g=tong(),duocMoi=TK.nay().tien<g;if(!duocMoi)TK.cong(-g);dongThucDon();xong({mon,...an,g,moi:duocMoi})}
  ve();o.classList.add('co')
}
