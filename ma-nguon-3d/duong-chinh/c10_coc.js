// Đoán xu: ba chiếc cốc úp, một đồng xu, tráo mỗi lúc một nhanh. Chỉ chơi cho vui, không đặt cược
import*as D from'./main.js'
import{THUY,VAN,NINH,HOANG}from'./ban_be.js'
import{cocUp,dongXu}from'./c10_do.js'
import{YT}from'./canh3.js'
const{T,PI,V}=D,X0=-5.34,Z0=2,DZ=.2,Y=YT+.637,em=t=>t*t*(3-2*t)
let kyLuc=0
export const taoCoc=({k,K,kt,N,n,noi,tayTheo,VN})=>{let C=null,xu=null,cho=[0,1,2],o=0,bat=false,tay=null,chon=-1
const dung=()=>{if(C)return;C=[0,1,2].map(()=>{const c=cocUp();N.add(c);return c});xu=dongXu();N.add(xu);let x0=0,y0=0;const cv=k.ren.domElement;cv.addEventListener('pointerdown',e=>{x0=e.clientX;y0=e.clientY});cv.addEventListener('pointerup',e=>{if(!tay||Math.hypot(e.clientX-x0,e.clientY-y0)>14)return;let m=80,j=-1;C.forEach((c,i)=>{const p=c.getWorldPosition(V(0,0,0));p.y+=.06;p.project(k.cam);const d=Math.hypot((p.x+1)/2*innerWidth-e.clientX,(1-p.y)/2*innerHeight-e.clientY);if(d<m){m=d;j=i}});if(j>=0)tay(j)})}
const zz=v=>Z0+(v-1)*DZ,dat=()=>{C.forEach((c,i)=>{c.position.set(X0,Y,zz(cho[i]));c.rotation.set(0,0,0);c.visible=bat});xu.position.set(X0,Y+.004,zz(cho[o]));xu.visible=false}
const nhac=function*(i,g=.5,giu=.7){const c=C[i];if(i===o){xu.visible=true;xu.position.set(X0,Y+.004,zz(cho[o]))}kt.xi(900,1,.1,.03);yield*K.di(g,u=>{c.position.y=Y+.13*em(u);c.position.x=X0+.05*em(u);c.rotation.z=-.5*em(u)});yield giu},up=function*(i,g=.35){const c=C[i];yield*K.di(g,u=>{c.position.y=Y+.13*(1-em(u));c.position.x=X0+.05*(1-em(u));c.rotation.z=-.5*(1-em(u))});kt.keng(420,.05,.08,0,'triangle');xu.visible=false}
// đổi chỗ hai cốc trong g giây; gia: nhấp nhứ rồi về chỗ cũ
const trao=function*(a,b,g,gia){const A=cho[a],B=cho[b],za=zz(A),zb=zz(B),s=Math.random()<.5?1:-1;kt.xi(1500,.8,Math.min(.25,g),.035);yield*K.di(g,u=>{const e=gia?Math.sin(u*PI)*.42:em(u),w=Math.sin((gia?e:u)*PI)*.085*s;C[a].position.set(X0+w,Y,za+(zb-za)*e);C[b].position.set(X0-w,Y,zb+(za-zb)*e)});if(!gia){cho[a]=B;cho[b]=A}dat();kt.keng(300,.02,.05,0,'triangle')}
return{hien(v){dung();bat=v;cho=[0,1,2];dat()},dong(){tay=null;bat=false;if(C){dat()}},get bat(){return bat},
 // hai người ngồi hai bên đưa tay theo cốc gần mình
 taytheo(){if(!bat||!C)return;const l=[...C].sort((a,b)=>a.position.z-b.position.z);tayTheo(VAN,V(l[0].position.x+.02,Y+.13,Math.min(l[0].position.z,1.86)));tayTheo(THUY,V(l[2].position.x+.02,Y+.13,Math.max(l[2].position.z,2.14)))},
 *choi(cap,luu){let v=cap;for(;;){o=Math.random()*3|0;cho=[0,1,2];dat();k.gio('Đoán xu, ván '+v+(kyLuc?', xa nhất: '+kyLuc:''));if(v===1){noi(VAN,'Nhìn kỹ nhé, đồng xu ở dưới cốc này!',0);yield 1.4}
  yield*nhac(o,.5,v<4?.9:.5);yield*up(o);k.noi('');yield .25;const so=Math.min(12,2+v),g=Math.max(.17,.66*Math.pow(.86,v-1));let tr=-1;for(let i=0;i<so;i++){let a=Math.random()*3|0,b=(a+1+(Math.random()*2|0))%3;if(a+b===tr)b=3-a-b;tr=a+b;yield*trao(a,b,g*(.85+Math.random()*.3),v>3&&Math.random()<.22);if(g>.3)yield .05}
  luu(v);chon=-1;tay=j=>{chon=j;k.dongChon()};k.chon('Đồng xu ở đâu?',['Cốc trái','Cốc giữa','Cốc phải'].map(x=>({nhan:x})),i=>{chon=cho.indexOf(i)});yield()=>chon>=0;tay=null;const j=chon;yield .2;yield*nhac(j,.45,.3)
  if(j===o){kt.keng(1320,.05,.3);kt.keng(1760,.05,.5,.1);kyLuc=Math.max(kyLuc,v);const l=[[NINH,'Mắt tinh thế!',1],[THUY,'Trúng rồi! Ván sau nhanh hơn đấy.',1],[HOANG,'Ơ hay, đúng thật!',1],[VAN,'Không được rồi, phải tráo kiểu khác.',2]][v%4];kt.vo(1);noi(...l);yield 2;v++}
  else{yield*nhac(o,.4,.2);const l=[[HOANG,'Nhầm rồi! Phạt làm mặt ngố một cái.',2],[VAN,'Ở đây cơ mà! Chớp mắt đúng lúc thế.',2],[NINH,'Không sao, tớ cũng đoán y như thế.',2],[THUY,'Phạt kể một chuyện cười, lát kể nhé!',1]][Math.random()*4|0];noi(...l);yield 2.4;yield*up(o);v=Math.max(1,v-1)}
  if(j===o)yield*up(j);else{yield*up(j,.2)}
  const c=yield*K.hoi(j===o?'Ván '+v+' tráo nhanh hơn. Chơi tiếp chứ?':'Làm ván nữa nhé?',[{nhan:'Chơi tiếp'},{nhan:'Thôi, uống nước đã'}]);if(c)return}}}}
