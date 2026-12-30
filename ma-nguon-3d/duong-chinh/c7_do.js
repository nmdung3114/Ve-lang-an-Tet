// Chương 7, đồ dùng chung cho các trò ở ao vuông: khăn bịt mắt, nút giữa, tay của mình
import * as D from './main.js'
import{gop,rn,rg}from'./c7_dung.js'
const{T,V,limb,box}=D
export const $=i=>document.getElementById(i)
// nút việc đặt cạnh nút phải cho vừa ngón cái, giữa màn để trống thấy nhân vật; câu dẫn đưa lên trên
export const giua=b=>{const v=$('viec').style,l=$('loi').style;v.right=b?'calc(var(--p) + 152px)':'';v.minWidth=b?'112px':'';l.bottom=b?'auto':'';l.top=b?'54px':'';l.fontSize=b?'19px':'';l.fontWeight=b?'700':'';if(!b)v.boxShadow=''}
export const sangGiua=b=>{$('viec').style.boxShadow=b?'0 0 0 5px #fff,0 0 26px 8px #ffd46a':''}
// tấm khăn đỏ trước mắt: chỉ hở một khe mờ dưới chân
let kh=null,bn=null;const dung=k=>{if(kh)return;kh=document.createElement('div');kh.style.cssText='position:fixed;inset:0;pointer-events:none;opacity:0;transition:opacity .7s;background:radial-gradient(ellipse 62% 40% at 50% 104%,rgba(74,8,12,.2) 0,rgba(74,8,12,.45) 55%,rgba(74,8,12,.962) 100%),radial-gradient(ellipse 55% 60% at 50% 30%,rgba(190,40,30,.3) 0,rgba(120,10,14,0) 100%),repeating-linear-gradient(0deg,rgba(0,0,0,.09) 0 2px,rgba(0,0,0,0) 2px 5px),repeating-linear-gradient(90deg,rgba(0,0,0,.09) 0 2px,rgba(0,0,0,0) 2px 5px)';bn=document.createElement('div');bn.style.cssText='position:fixed;inset:0;pointer-events:none;opacity:0;transition:opacity .5s';const c=document.createElement('canvas');c.width=844;c.height=390;const g=c.getContext('2d');for(let i=0;i<34;i++){const x=rn()*844,y=rn()*rn()*330,r=i<9?rg(16,38):rg(3,11);g.fillStyle=['#4b3520','#5a4128','#3f2c1a'][i%3];g.beginPath();const n=44,p=rn()*6;for(let j=0;j<n;j++){const a=j/n*6.283,q=r*(.86+.13*Math.sin(a*3+p)+.09*Math.sin(a*7+p*2));g.lineTo(x+q*Math.cos(a),y+q*Math.sin(a)*1.1)}g.fill();if(i<9)for(let j=0;j<3;j++){const w=rg(2,5),l=rg(14,60),u=x+rg(-.6,.6)*r;g.beginPath();g.ellipse(u,y+r*.6+l*.4,w,l*.5,0,0,7);g.fill();g.beginPath();g.arc(u,y+r*.6+l*.85,w*1.5,0,7);g.fill()}}bn.style.background=`url(${c.toDataURL()}) center/cover`;k.ren.domElement.after(kh);kh.after(bn)}
export const bit=(k,b)=>{dung(k);kh.style.opacity=b?1:0},bun=(k,b)=>{dung(k);bn.style.opacity=b?.95:0},boBit=()=>{if(kh){kh.style.opacity=0;bn.style.opacity=0}}
// đôi tay giơ ra trước, gắn vào máy quay
export const doiTay=ao=>new T.Mesh(gop(()=>{for(const s of[-1,1]){limb('tron',V(s*.34,-.42,-.1),V(s*.24,-.34,-.5),.075,.055,ao,9);limb('tron',V(s*.24,-.34,-.5),V(s*.215,-.325,-.58),.034,.03,'#d9a27c',8);box('tron',.075,.03,.095,s*.205,-.32,-.62,'#d9a27c');for(let i=0;i<4;i++)box('tron',.015,.02,.075,s*.205+(i-1.5)*.0185,-.318,-.7+Math.abs(i-1.5)*.007,'#dda883');limb('tron',V(s*.17,-.32,-.6),V(s*.135,-.315,-.655),.012,.01,'#d59c75',5)}}),new T.MeshStandardMaterial({vertexColors:true,roughness:.85}))
export const chuan=a=>Math.atan2(Math.sin(a),Math.cos(a))
// góc từ hướng nhìn h (0 là -z) tới điểm lệch dx,dz: dương là bên trái
export const goc=(h,dx,dz)=>chuan(Math.atan2(-dx,-dz)-h)
