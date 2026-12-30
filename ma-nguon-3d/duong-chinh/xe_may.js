// Xe số màu đen cho người chơi tự lái: hình xe, cách chạy, máy quay, đèn pha, tiếng máy.
// chay.js đưa vào các hàm chung (at, pt, tuyen, GH, NGA) nên thêm tuyến đường mới không phải sửa tệp này.
import{hinhBua,coLoc,theoLoc}from'./loc.js'
import{taoDo}from'./c1_nguoi.js'
export const taoXeMay=c=>{
const{T,D,DT,cam,sc,$,den,GH,NGA,tuyen,DAN,tay,tt}=c,{V,PI,pt,at}=D,B=document.body
const kep=(x,a,b)=>Math.max(a,Math.min(b,x)),chuan=a=>Math.atan2(Math.sin(a),Math.cos(a)),muot=t=>t*t*(3-2*t)
// nửa lòng đường xe được chạy và làn phải quen đi; tuyến chưa biết thì lấy số an toàn nhất
const RONG=[2,3.15,3.15,3.15,2.6],LAN=[.95,1.5,1.5,1.5,1.25],rong=k=>RONG[k]||2,lan=k=>LAN[k]||.95
const VT=10.2,VTD=8.4
// ===== hình xe, mũi hướng +z, bên phải xe là -x
let X=null
const dung=()=>{const o=taoDo({T,D,DT,cam}),{to,cau,ong,hop,tien,day,gop,bong,nguoi}=o
const DEN='#23262d',DEN2='#33363d',NHUA='#26282c',BAC='#c3c8cd',SAM='#75797f',THEP='#94999f',CS='#1b1c1e'
const mS=new T.MeshStandardMaterial({vertexColors:true,roughness:.26,metalness:.3,side:2}),mN=new T.MeshStandardMaterial({vertexColors:true,roughness:.7,side:2}),mK=new T.MeshStandardMaterial({vertexColors:true,roughness:.3,metalness:.35,side:2})
const khoi=(l,m)=>{const x=new T.Mesh(gop(l),m);x.castShadow=false;x.receiveShadow=true;return x}
// mặt lưới f(u,v)->[x,y,z]
const luoi=(f,nu,nv,m)=>{const p=[],ix=[];for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++)p.push(...f(i/nu,j/nv));for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=i*(nv+1)+j,b=a+nv+1;ix.push(a,b,a+1,b,b+1,a+1)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();return to(g,m)}
// khối kéo dài theo z: mỗi mặt cắt [z, y giữa, nửa rộng, nửa cao]
const noi=(S,m,n=2.6,nu=22)=>{const N=S.length-1,f=(u,v)=>{const t=v*N,i=Math.min(N-1,t|0),k=t-i,g=j=>{const a=S[Math.max(0,i-1)][j],b=S[i][j],c=S[i+1][j],d=S[Math.min(N,i+2)][j];return b+.5*k*(c-a+k*(2*a-5*b+4*c-d+k*(3*(b-c)+d-a)))},w=u*PI*2,q=x=>Math.sign(x)*Math.abs(x)**(2/n);return[g(2)*q(Math.cos(w)),g(1)+g(3)*q(Math.sin(w)),g(0)]};return luoi(f,nu,N*4,m)}
const doi2=f=>[-1,1].flatMap(f)
// ----- bánh: lốp, vành, nan hoa đan chéo, moay ơ, phanh
const banh=(sau)=>{const l=[to(new T.TorusGeometry(.243,sau?.046:.041,10,34).rotateY(PI/2),CS)],k=[to(new T.TorusGeometry(.203,.013,6,34).rotateY(PI/2),BAC),ong([-.055,0,0],[.055,0,0],.036,.036,THEP,14)];for(let i=0;i<26;i++){const a=i*.4,s=i%2?1:-1,q=a*PI/5.2*2,g=q+(i%4<2?.55:-.55);k.push(ong([s*.045,.036*Math.sin(q),.036*Math.cos(q)],[0,.2*Math.sin(g),.2*Math.cos(g)],.0024,.0024,'#d5d9dd',4))}
 for(let i=0;i<16;i++){const a=i*PI/8;for(const s of[-1,1])l.push(hop(.032,.012,.02,s*.022,.2755*Math.sin(a),.2755*Math.cos(a),'#2b2c2f',-a))}
 if(sau)k.push(ong([-.06,0,0],[-.02,0,0],.075,.08,SAM,18));else k.push(to(new T.RingGeometry(.062,.1,26).rotateY(PI/2).translate(.062,0,0),'#aab0b5'),to(new T.CylinderGeometry(.062,.062,.006,16).rotateZ(PI/2).translate(.06,0,0),SAM));const g=new T.Group();g.add(khoi(l,mN),khoi(k,mK));return g}
const goc=new T.Group(),ngh=new T.Group(),than=new T.Group(),lai=new T.Group();goc.add(ngh);ngh.add(than);goc.visible=false;sc.add(goc)
const P0=V(0,.98,.36),truc=V(0,.94,-.34).normalize();lai.position.copy(P0);const laiR=new T.Group();laiR.position.copy(P0).negate();lai.add(laiR);than.add(lai)
const bT=banh(0),bS=banh(1);bT.position.set(0,.288,.61);laiR.add(bT);bS.position.set(0,.288,-.61);than.add(bS)
// ----- thân
{const s=[],n=[],k=[]
 s.push(noi([[.2,.52,.03,.02],[.12,.545,.055,.05],[.0,.585,.09,.095],[-.2,.605,.118,.122],[-.42,.638,.128,.12],[-.66,.705,.112,.085],[-.86,.758,.07,.045],[-.98,.785,.03,.02]],DEN))// ốp thân và đuôi
 s.push(day([[0,.8,.395],[0,.62,.33],[0,.5,.2],[0,.55,.03]],.052,DEN,16,12))// cổ, gầm giữa
 const z0=y=>.262+(y-.28)*.39,rg=y=>{const t=(y-.28)/.6;return .125+.085*Math.sin(PI*Math.min(1,t*.92+.12))},ym=(a,m,lui)=>luoi((u,v)=>{const y=.28+.6*u,x=.04+(rg(y)-.04)*v;return[a*x,y+.03*v*v*(u-.3),z0(y)-lui-.115*v*v+.018*Math.sin(v*PI)]},14,8,m)
 for(const a of[-1,1]){s.push(ym(a,DEN,0));n.push(ym(a,DEN2,.022));s.push(day(Array.from({length:9},(_,i)=>{const y=.28+.6*i/8;return[a*rg(y),y+.03*(i/8-.3),z0(y)-.126]}),.011,'#2b2d33',18,6))
  // vạch trang trí không chữ
  for(const[p,q,m]of[[.42,.5,'#b9bec4'],[.525,.552,'#a3231d']])k.push(luoi((u,v)=>{const vv=.3+.66*u,y=.28+.6*(p+(q-p)*v+.2*u),x=.04+(rg(y)-.04)*vv;return[a*x,y+.03*vv*vv*((y-.28)/.6-.3),z0(y)+.006-.115*vv*vv+.018*Math.sin(vv*PI)]},10,2,m))
  k.push(luoi((u,v)=>{const z=-.12-.6*u,y=.6+.135*u+(.03-.024*u)*(v-.5)*1.6,x=.123+.012*Math.sin(PI*u)-.03*u*u;return[a*x,y,z]},12,2,'#b9bec4'),luoi((u,v)=>{const z=-.2-.42*u,y=.572+.12*u+.012*(v-.5),x=.124+.012*Math.sin(PI*u)-.012*u*u;return[a*x,y,z]},12,1,'#a3231d'))
  n.push(cau([a*.1,.83,.35],[.03,.018,.03],NHUA,8))
  // xi nhan trước nằm trên yếm
  k.push(cau([a*.128,.735,.405],[.034,.05,.02],'#f0a030',12))
  // giảm xóc sau: lò xo quanh ống
  k.push(ong([a*.128,.33,-.6],[a*.128,.62,-.5],.013,.013,BAC,8),ong([a*.128,.33,-.6],[a*.128,.42,-.57],.021,.021,SAM,10));{const P=[];for(let i=0;i<=54;i++){const t=i/54,w=t*PI*2*7;P.push([a*.128+.025*Math.cos(w),.4+.2*t,-.578+.066*t+.025*Math.sin(w)])}n.push(day(P,.0052,'#3a3c41',DT?70:110,4))}
  // càng sau, để chân
  n.push(ong([a*.088,.3,-.05],[a*.088,.288,-.61],.018,.014,'#2b2d31',8),ong([a*.07,.285,.17],[a*.245,.285,.17],.012,.015,CS,9),ong([a*.09,.34,-.33],[a*.22,.345,-.31],.011,.014,CS,9))}
 // mặt nạ giữa yếm, khe còi, hộc khoá
 s.push(luoi((u,v)=>{const y=.42+.42*u,x=(.052-.012*Math.abs(u-.5))*(2*v-1);return[x,y,z0(y)+.02-.02*(2*v-1)**2]},8,6,DEN));for(let i=0;i<4;i++)n.push(hop(.066,.006,.008,0,.55+i*.024,z0(.55+i*.024)+.022,'#4a4d53',-.35));k.push(cau([.0,.845,.33],[.013,.013,.009],BAC,10))
 // yên dài hai người, đường chỉ, tay dắt
 n.push(noi([[.0,.725,.055,.022],[-.08,.742,.098,.036],[-.26,.748,.128,.04],[-.42,.757,.133,.038],[-.52,.782,.131,.042],[-.72,.796,.118,.036],[-.82,.796,.075,.024]],'#2a2b2f',3));n.push(day([[-.112,.76,-.12],[-.133,.768,-.38],[-.133,.795,-.55],[-.11,.806,-.76]],.0035,'#6d7077',14,4),day([[.112,.76,-.12],[.133,.768,-.38],[.133,.795,-.55],[.11,.806,-.76]],.0035,'#6d7077',14,4))
 k.push(day([[-.12,.72,-.56],[-.15,.765,-.72],[-.12,.79,-.95],[0,.8,-.995],[.12,.79,-.95],[.15,.765,-.72],[.12,.72,-.56]],.0125,BAC,26,8))
 // bình xăng dưới yên: lộ một phần giữa yên và ốp thân, nắp xăng
 s.push(noi([[-.16,.69,.075,.028],[-.24,.692,.118,.04],[-.44,.702,.122,.042],[-.54,.71,.085,.03]],'#33353b'));k.push(tien([[0,.0],[.026,0],[.026,.02],[.02,.027],[0,.027]],BAC,1,14).rotateZ(PI/2).translate(-.115,.698,-.33))
 // đuôi: đèn hậu tách riêng; chắn bùn sau, biển số trắng để trống
 n.push(luoi((u,v)=>{const a=.35+1.75*u,r=.325;return[(2*v-1)*.062,.288+r*Math.sin(a),-.61-r*Math.cos(a)*1.0]},12,3,NHUA),hop(.09,.2,.012,0,.575,-.95,NHUA,.35));k.push(hop(.2,.145,.006,0,.6,-.975,'#f3f3ee',.35),hop(.205,.15,.004,0,.6,-.971,'#3a3c40',.35))
 for(const a of[-1,1])n.push(ong([a*.05,.69,-.93],[a*.115,.69,-.945],.008,.008,NHUA,6)),k.push(cau([a*.14,.69,-.947],[.034,.022,.022],'#f0a030',10))
 // máy: các te, xi lanh nằm ngang có cánh tản nhiệt, nắp tròn, cần số, cần đạp
 k.push(cau([0,.34,-.06],[.095,.1,.17],THEP,16),ong([-.105,.335,-.0],[-.06,.335,-.0],.074,.084,SAM,20),ong([.06,.335,-.02],[.108,.335,-.02],.09,.08,SAM,20),ong([-.114,.335,0],[-.104,.335,0],.03,.032,BAC,14),ong([.107,.335,-.02],[.114,.335,-.02],.034,.03,BAC,14),ong([0,.345,.06],[0,.36,.22],.052,.052,SAM,12));for(let i=0;i<7;i++)k.push(hop(.128,.118,.0065,0,.348+i*.0022,.09+i*.018,i%2?'#a9aeb3':THEP,-.09));k.push(cau([0,.364,.225],[.052,.05,.03],BAC,12),ong([0,.42,.15],[0,.47,.05],.02,.026,'#2d2f33',10))
 n.push(ong([.112,.31,.07],[.13,.3,.16],.007,.007,'#55585d',6),ong([.112,.31,.07],[.13,.32,-.05],.007,.007,'#55585d',6),ong([.105,.3,.16],[.17,.3,.16],.01,.01,CS,7),ong([-.115,.36,-.12],[-.14,.42,-.24],.008,.008,'#6a6d72',6),ong([-.14,.42,-.24],[-.2,.42,-.24],.01,.01,CS,7),ong([-.12,.27,.1],[-.15,.265,.24],.007,.007,'#6a6d72',6),hop(.05,.01,.05,-.16,.268,.25,CS))
 // hộp xích bên trái
 n.push(noi([[.0,.32,.012,.06],[-.1,.32,.014,.058],[-.4,.305,.014,.05],[-.62,.29,.014,.066],[-.69,.288,.008,.04]],'#2a2c31',2.4,14).translate(.105,0,0))
 // ống xả bên phải
 k.push(day([[0,.32,.23],[-.06,.24,.25],[-.1,.215,.1],[-.115,.225,-.15],[-.135,.265,-.36]],.0165,BAC,20,9),ong([-.135,.262,-.33],[-.165,.36,-.9],.036,.043,'#3a3c41',16),ong([-.165,.36,-.9],[-.168,.368,-.945],.043,.03,BAC,16),ong([-.168,.368,-.944],[-.17,.372,-.975],.015,.015,'#17181a',10));k.push(luoi((u,v)=>{const w=-.9+1.8*v+PI,z=-.42-.38*u,y=.279+.066*u,r=.0475;return[-.14-.02*u+r*Math.cos(w),y+r*Math.sin(w)+.004,z]},6,6,BAC))
 than.add(khoi(s,mS),khoi(n,mN),khoi(k,mK))}
// ----- phần quay theo tay lái
{const s=[],n=[],k=[]
 s.push(noi([[.245,1.0,.1,.03],[.3,1.0,.148,.058],[.38,.99,.152,.082],[.45,.975,.125,.086],[.505,.962,.084,.062],[.53,.957,.045,.034]],DEN))
 for(const a of[-1,1]){k.push(ong([a*.072,.288,.61],[a*.066,.5,.532],.026,.024,'#a5abb0',12),ong([a*.066,.48,.54],[a*.056,.86,.4],.0175,.0175,BAC,10));k.push(day([[a*.1,.995,.34],[a*.18,1.015,.33],[a*.235,1.018,.32]],.0115,BAC,8,8),ong([a*.352,.995,.262],[a*.372,.992,.254],.016,.014,BAC,10))
  n.push(ong([a*.235,1.018,.32],[a*.355,.995,.262],.0175,.0185,CS,12),hop(.05,.045,.05,a*.215,1.018,.325,NHUA),cau([a*.212,1.045,.312],[.008,.006,.008],a>0?'#d8342a':'#e8c13a',7));for(let i=0;i<7;i++)n.push(to(new T.TorusGeometry(.0185,.0016,4,12).rotateY(PI/2-.46*a).translate(a*(.25+i*.0145),1.015-i*.0028,.313-i*.007),'#2c2d30'))
  k.push(day([[a*.205,1.015,.35],[a*.26,1.005,.365],[a*.35,.985,.325]],.0055,BAC,10,6))
  // gương: cần, vỏ, mặt kính
  n.push(day([[a*.205,1.035,.33],[a*.235,1.11,.355],[a*.275,1.165,.36]],.0062,CS,8,6),cau([a*.3,1.205,.362],[.064,.042,.018],NHUA,16))}
 n.push(day([[-.2,1.0,.35],[-.12,.93,.44],[-.05,.78,.44]],.006,CS,12,5),day([[.2,1.0,.35],[.12,.93,.44],[.05,.78,.44]],.006,CS,12,5))
 // chắn bùn trước
 s.push(luoi((u,v)=>{const a=.18+2.3*u,x=2*v-1,r=.312-.03*x*x;return[x*(.062-.02*Math.abs(u-.4)),.288+r*Math.sin(a),.61+r*Math.cos(a)]},18,6,DEN))
 for(const a of[-1,1])s.push(luoi((u,v)=>{const y=.44+.34*u,z=.575-.42*(y-.44);return[a*(.085-.012*u),y,z+(v-.5)*.09*(1-.4*u)]},6,3,DEN))
 k.push(hop(.026,.075,.04,.078,.33,.52,'#8b2b22'))
 laiR.add(khoi(s,mS),khoi(n,mN),khoi(k,mK))}
// đồng hồ: mặt số vẽ trên canvas, không có tên hãng
const dh=(()=>{const c=document.createElement('canvas');c.width=320;c.height=200;const g=c.getContext('2d');g.fillStyle='#0e0f12';g.fillRect(0,0,320,200);g.strokeStyle='#4d525a';g.lineWidth=5;g.beginPath();g.arc(122,112,88,0,7);g.stroke();g.textAlign='center';g.textBaseline='middle';for(let i=0;i<=24;i++){const a=(-215+i*250/24)*PI/180,l=i%4===0;g.strokeStyle=l?'#fff':'#9aa0a8';g.lineWidth=l?4:2;g.beginPath();g.moveTo(122+80*Math.cos(a),112+80*Math.sin(a));g.lineTo(122+(l?66:72)*Math.cos(a),112+(l?66:72)*Math.sin(a));g.stroke();if(l){g.fillStyle='#fff';g.font='700 19px "Noto Sans",sans-serif';g.fillText(i*5,122+50*Math.cos(a),112+50*Math.sin(a))}}g.fillStyle='#aeb4bb';g.font='600 14px "Noto Sans",sans-serif';g.fillText('km/h',122,160);g.strokeStyle='#cfd4da';g.lineWidth=4;g.beginPath();g.arc(272,118,42,PI*1.15,PI*1.85);g.stroke();g.fillStyle='#fff';g.font='700 17px "Noto Sans",sans-serif';g.fillText('E',232,126);g.fillText('F',311,126);g.strokeStyle='#e0412f';g.lineWidth=4;g.beginPath();g.moveTo(272,124);g.lineTo(294,90);g.stroke();for(const[x,m]of[[240,'#2f8f45'],[272,'#3a4a7a'],[304,'#2f8f45']]){g.fillStyle=m;g.beginPath();g.arc(x,164,8,0,7);g.fill()}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t})()
const mDh=new T.MeshStandardMaterial({map:dh,emissive:0xffffff,emissiveMap:dh,emissiveIntensity:.25,roughness:.3}),mat=new T.Group();mat.position.set(0,1.093,.335);mat.rotation.set(-.6,PI,0,'YXZ');const mdh=new T.Mesh(new T.PlaneGeometry(.185,.116),mDh);mat.add(mdh);const kim=new T.Group(),km=new T.Mesh(new T.PlaneGeometry(.0042,.044).translate(0,.018,0),new T.MeshBasicMaterial({color:0xff4a30}));kim.add(km);kim.position.set(-.022,-.007,.002);mat.add(kim);laiR.add(mat)
laiR.add(khoi([noi([[.25,1.03,.09,.012],[.275,1.035,.104,.022],[.33,1.052,.108,.036],[.385,1.078,.108,.052],[.42,1.075,.1,.044],[.45,1.04,.07,.02]],NHUA,3.4)],mN))
// mặt gương: chuyển sắc trời xuống đường
const mG=new T.MeshBasicMaterial({map:(()=>{const c=document.createElement('canvas');c.width=64;c.height=48;const g=c.getContext('2d'),q=g.createLinearGradient(0,0,0,48);q.addColorStop(0,'#dfe5ea');q.addColorStop(.5,'#b9c0bd');q.addColorStop(.56,'#6f7568');q.addColorStop(1,'#8b887f');g.fillStyle=q;g.fillRect(0,0,64,48);g.fillStyle='#7c796f';g.beginPath();g.moveTo(30,27);g.lineTo(34,27);g.lineTo(52,48);g.lineTo(12,48);g.fill();const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t})()});for(const a of[-1,1]){const m=new T.Mesh(new T.CircleGeometry(1,24).scale(.056,.035,1),mG);m.position.set(a*.3,1.206,.342);m.rotation.y=PI;laiR.add(m)}
// đèn pha, đèn hậu: vật liệu tự sáng để đổi theo ngày đêm
const mP=new T.MeshBasicMaterial({color:0xe9ecef}),mH=new T.MeshBasicMaterial({color:0xa81410});const pha=new T.Mesh(new T.SphereGeometry(1,20,12).scale(.092,.058,.05),mP);pha.position.set(0,.963,.502);laiR.add(pha);const hau=new T.Mesh(new T.SphereGeometry(1,16,10).scale(.062,.036,.03),mH);hau.position.set(0,.735,-.955);than.add(hau)
// chân chống nghiêng, chỉ thấy khi dựng xe
const chong=khoi([ong([.09,.27,.02],[.235,.045,.06],.011,.011,'#4a4d52',7),cau([.24,.045,.062],[.03,.008,.03],'#4a4d52',8)],mN);than.add(chong)
// ----- người lái đội mũ bảo hiểm; ngồi trong khung thân nên không dùng p.chay
const p=nguoi({tuoi:1,ao:'khoac',mauAo:'#2f5d50',mauAo2:'#1b2f2b',quan:'#2a3040',mu:'bao',mauMu:'#c9ced3',ngoi:'xe',khanCo:'#b8342c',giay:'#e6e2d8'});p.goc.position.set(0,0,-.14);p.than.rotation.x=.05;p.goc.traverse(m=>m.castShadow=false);than.add(p.goc)
// hai cẳng tay khi nhìn từ chỗ người lái
const TA=(()=>{const da='#dba27a',ao='#2f5d50',l=[];for(const a of[-1,1]){const w=[a*.302,1.034,.262],e=[a*.43,.85,-.1];l.push(ong(e,[a*.325,1.005,.19],.056,.04,ao,14),ong([a*.327,1.002,.183],[a*.32,1.01,.203],.043,.041,'#1b2f2b',14),ong([a*.322,1.008,.2],[a*.306,1.03,.248],.026,.03,da,12),cau([w[0]-a*.002,1.032,.268],[.044,.021,.036],da,14));for(let i=0;i<4;i++){const t=i*.0205-.03,x=a*(.3+t),y=1.033-t*.19,z=.293-t*.46;l.push(ong([x,y,z-.014],[x,y+.002,z+.018],.0118,.0108,da,8),cau([x,y+.002,z+.018],[.0108,.0108,.0108],da,8),ong([x,y+.002,z+.018],[x,y-.026,z+.03],.0106,.0095,da,8))}l.push(ong([a*.268,1.024,.275],[a*.244,1.016,.3],.0125,.0105,da,8),cau([a*.243,1.015,.301],[.0105,.0105,.0105],da,8))}return khoi(l,mN)})();laiR.add(TA)
// ----- vệt đèn pha trên mặt đường
const vet=(()=>{const c=document.createElement('canvas');c.width=128;c.height=256;const g=c.getContext('2d'),im=g.createImageData(128,256);for(let y=0;y<256;y++)for(let x=0;x<128;x++){const t=1-y/255,w=.13+.8*Math.pow(t,.75),u=Math.abs((x-63.5)/63.5)/w,b=Math.max(0,1-u*u),k=b*b*Math.min(1,t*7)*Math.pow(1-t,1.25)*1.25,i=(y*128+x)*4;im.data[i]=255*k;im.data[i+1]=238*k;im.data[i+2]=200*k;im.data[i+3]=255}g.putImageData(im,0,0);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const m=new T.Mesh(new T.PlaneGeometry(9,17).rotateX(-PI/2).rotateY(PI).translate(0,0,9.4),new T.MeshBasicMaterial({map:t,transparent:true,blending:T.AdditiveBlending,depthWrite:false,fog:false,opacity:.17,polygonOffset:true,polygonOffsetFactor:-3}));m.position.y=.08;m.renderOrder=3;m.visible=false;return m})();goc.add(vet)
const bg=bong(.95,2.3);goc.add(bg);
{const b=hinhBua();b.position.set(.225,1.2,.3);b.rotation.y=Math.PI;b.scale.setScalar(.62);laiR.add(b);theoLoc(()=>{b.visible=coLoc('bua')})}X={goc,ngh,than,lai,truc,bT,bS,kim,mP,mH,mDh,mG,chong,p,TA,vet};}
// ===== trạng thái
let ngoi=false,hien=false,h=1,v=0,W=0,psi=0,rT=0,nhin=0,yL=0,sL=null,dL=0,P=V(0,0,0),cong=null,len=0,lac=0,laiG=0,ket=0,keoLui=0,choLui=false,tuT=false,goc2=0,rungT=0,coiT=0,Wt=0,truocKhoa=false,mW=null
let sau=true // góc nhìn: true từ sau xe, false từ chỗ người lái
const A0=V(0,0,0),QA=new T.Quaternion(),QB=new T.Quaternion(),EU=new T.Euler(0,0,0,'YXZ'),PB=V(0,0,0)
const goc0=(s,hh)=>{const t=at(s)[1];return Math.atan2(-t.x*hh,-t.z*hh)},huong=w=>[-Math.sin(w),-Math.cos(w)]
// chiếu một điểm về toạ độ (s,d) của tuyến chứa s0
// cuối tuyến k theo chiều h có nối thẳng sang tuyến khác không: trả s ở tuyến kia
const noiTiep=(k,h)=>{const m=GH[k][h>0?1:0];for(const[a,b]of c.NOI_DAU){if(a===m)return b;if(b===m)return a}return null}
const chieu=(p,s0)=>{let s=s0;const k=tuyen(s0);for(let i=0;i<4;i++){const[a,t]=at(s);s+=(p.x-a.x)*t.x+(p.z-a.z)*t.z;s=kep(s,GH[k][0],GH[k][1])}const[a,t]=at(s);return[s,-(p.x-a.x)*t.z+(p.z-a.z)*t.x]}
const mocPha=l=>{const q=den[den.length-1];if(l){if(!q.userData.giu)q.userData.giu='xe'}else if(q.userData.giu==='xe'){q.userData.giu=0;q.intensity=0;c.veLai()}}
const anTay=x=>{for(const m of cam.children)m.traverse(q=>q.layers.set(x?7:0))}
const LG=[['cu','Đẩy cần lên để chạy, gạt ngang để rẽ, kéo xuống để phanh rồi quay đầu'],['mt','W chạy, A D lái, S phanh rồi quay đầu, H còi, V đổi góc nhìn, X xuống xe']];let goiCu=null
let xaXe=false;const nut=()=>{B.classList.toggle('dixe',ngoi);$('xmlen').lastChild.textContent=ngoi?'Xuống xe':xaXe?'Gọi xe tới':'Lên xe'}
const goi=x=>{const o=$('goi');if(x){if(!goiCu){goiCu=LG.map(([k])=>o.querySelector('.'+k).textContent);LG.forEach(([k,t])=>o.querySelector('.'+k).textContent=t)}o.classList.remove('an');clearTimeout(goi.t);goi.t=setTimeout(()=>o.classList.add('an'),7000)}else if(goiCu){LG.forEach(([k],i)=>o.querySelector('.'+k).textContent=goiCu[i]);goiCu=null;o.classList.add('an')}}
// dựng xe bên lề, trước mặt người chơi một quãng
const dungCanh=(xa=2.4)=>{if(!X)dung();const s=tt.s,d=tt.d,k=tuyen(s),hh=Math.abs(chuan(tt.yaw))>PI/2?-1:1,e=rong(k)-.25;let dx=(d<0?-1:1)*e;if(Math.abs(dx-d)<.85)dx=-dx;const sx=kep(s+hh*xa,GH[k][0]+1,GH[k][1]-1);P.copy(pt(sx,dx));h=hh;W=goc0(sx,hh);psi=0;hien=true;mW=[sx,dx]}
const veXe=()=>{const g=X.goc;g.visible=hien;if(!hien)return;g.position.copy(P);g.rotation.y=W+PI}
const lenXe=()=>{if(ngoi||!c.duocDi())return;if(!X)dung();const s=tt.s,d=tt.d,xa=hien?Math.hypot(P.x-cam.position.x,P.z-cam.position.z):99;if(xa>3.6)dungCanh(.6);const k=tuyen(s),[a,b]=chieu(P,s);h=Math.abs(chuan(tt.yaw))>PI/2?-1:1;Wt=goc0(a,h);nhin=chuan(tt.yaw+goc0(s,1)-Wt)*.6;tt.s=a;tt.d=b;P.copy(pt(a,b));A0.copy(cam.position);QA.copy(cam.quaternion);len=1e-4;ngoi=true;v=0;psi=0;cong=null;ket=keoLui=0;choLui=false;tuT=tt.tuDi;rT=kep(b*h,-rong(k),rong(k));lac=laiG=0;anTay(true);nut();goi(true);may(true);sL=null}
// xuống xe: giu=true khi nơi đứng đã được đặt sẵn từ bên ngoài
const xuongXe=(giu,giau)=>{if(!ngoi)return;ngoi=false;const k=tuyen(tt.s),w=cong?cong.w:W;if(cong){const q=chieu(P,cong.v??tt.s);tt.s=q[0];tt.d=q[1];cong=null}anTay(false);mocPha(false);may(false);goi(false);X.vet.visible=false;v=0;lac=0
 if(!giu){const s=tt.s,k2=tuyen(s),hh=Math.abs(chuan(w-goc0(s,1)))>PI/2?-1:1,r=tt.d,e=rong(k2)-.25;// xe tấp vào lề phải, người đứng phía trong
  const dx=kep(r+hh*.7,-e,e);P.copy(pt(s,dx));mW=[s,dx];W=goc0(s,hh);h=hh;tt.d=dx-hh*1.15;tt.s=s-hh*.9;tt.yaw=chuan(hh>0?-.12:PI-.12);tt.pit=-.05}else if(!giau)dungCanh()
 if(giau){hien=false;mW=null}nut();c.veLai();tt.tuDi=false;sL=null}
const lui=()=>{if(!ngoi)return false;xuongXe();return true}
// ===== nơi có thể rẽ: quanh mỗi ngã, mỗi hướng của tuyến kia là một lựa chọn
const duongRe=(s,hh)=>{const o=[],k=tuyen(s),F=huong(goc0(s,hh));for(const[x,y]of NGA)for(const[u,w]of[[x,y],[y,x]]){if(tuyen(u)!==k||tuyen(w)===k)continue;const con=(u-s)*hh;if(con<-1||con>26)continue;const G=GH[tuyen(w)];for(const q of[-1,1]){if(w+q*11<G[0]||w+q*11>G[1])continue;const E=huong(goc0(w+q*7,q));o.push({u,v:w,q,con,goc:Math.atan2(-E[0]*F[1]+E[1]*F[0],E[0]*F[0]+E[1]*F[1])})}}return o}
const cungRe=(p3,w3,vm,them)=>{const a=huong(W),b=huong(w3),l=P.distanceTo(p3),k=them.quay?Math.max(1.5,l*.68):l*.42,p1=V(P.x+a[0]*k,0,P.z+a[1]*k),p2=V(p3.x-b[0]*k,0,p3.z-b[1]*k),q=new T.CubicBezierCurve3(P.clone(),p1,p2,p3.clone());q.arcLengthDivisions=40;cong={q,l:q.getLength(),x:0,vm,w:W,w3,...them}}
const reVao=e=>{const k=tuyen(e.v),s3=e.v+e.q*7.5;cungRe(pt(s3,e.q*lan(k)),goc0(s3,e.q),4.6,{v:e.v,s3,h3:e.q})}
const quayDau=()=>{const s=tt.s,k=tuyen(s),d=tt.d,e=Math.min(rong(k),Math.max(1.05,lan(k)));let d3=d>0?-e:e;if(Math.abs(d3-d)<1.6)d3=d>0?-rong(k):rong(k);const s3=kep(s+h*.6,GH[k][0]+.5,GH[k][1]-.5);cungRe(pt(s3,d3),goc0(s3,-h),2.6,{v:null,s3,h3:-h,quay:1})}
// ===== người và xe quanh mình: [trước mặt L, lệch phải r, tốc độ dọc theo mình, khoảng tránh]
const O=[];const quanh=(dt,F,R)=>{O.length=0;const s=tt.s,k=tuyen(s),kv=cong&&cong.v!=null?tuyen(cong.v):-1,sv=cong&&cong.v;for(const a of DAN){const ka=tuyen(a.s);a.xo=a.xo||0;let trong=ka===k&&Math.abs(a.s-s)<24||ka===kv&&Math.abs(a.s-sv)<18,dich=0;if(!trong&&!cong)for(const[x,y]of NGA)if(tuyen(x)===k&&ka===tuyen(y)&&Math.abs(x-s)<16&&Math.abs(a.s-y)<12||tuyen(y)===k&&ka===tuyen(x)&&Math.abs(y-s)<16&&Math.abs(a.s-x)<12)trong=true
  if(trong){const[p,t]=at(a.s),d=a.d+a.o,x=p.x-t.z*d-P.x,z=p.z+t.x*d-P.z,L=x*F[0]+z*F[1],r=x*R[0]+z*R[1],doc=t.x*F[0]+t.z*F[1],ng=-t.z*R[0]+t.x*R[1],ga=a.k==='nguoi'?.98:1.12;if(L>-2.2&&L<22&&Math.abs(r)<6)O.push([L,r,a.h*a.v*doc,ga,x+P.x,z+P.z])
   // người ở sát xe thì nép ra; bấm còi thì nép sớm hơn
   if(L>-1.6&&L<(ngoi?2.5+v*(coiT>0?1.5:.75):1.8)&&Math.abs(r)<ga+.12&&Math.abs(ng)>.35)dich=(Math.sign(Math.abs(r)>.28?r:(a.d>0?1:-1)*ng)||1)*Math.sign(ng)*(ga+.2-Math.abs(r)+Math.abs(a.xo))}
  const gh=ka===0?3.3:4.2,m=dich?kep(kep(a.d+dich,-gh,gh)-a.d,-1.7,1.7):0;a.xo+=kep(m-a.xo,-(dich?3.4:1)*dt,(dich?3.4:1)*dt);if(Math.abs(a.xo)>.01){const q=Math.min(1,dt*2.4);a.o=a.xo/(1-q)}}}
// ===== một khung hình: true khi xe đang lo việc đi lại
const chay=(dt,a,b)=>{const duoc=c.duocDi();$('xm').classList.toggle('co',duoc||ngoi);coiT=Math.max(0,coiT-dt)
 const ngoai=sL!==null&&(Math.abs(tt.s-sL)>1e-6||Math.abs(tt.d-dL)>1e-6)
 if(!duoc){if(ngoi)xuongXe(true,true);if(hien){hien=false;if(X)X.goc.visible=false}truocKhoa=true;return false}
 if(!ngoi){if(truocKhoa||!hien||!X){truocKhoa=false;if(!X||!mW||tuyen(mW[0])!==tuyen(tt.s)||Math.abs(mW[0]-tt.s)>60)dungCanh();else hien=true}{const x=Math.hypot(P.x-cam.position.x,P.z-cam.position.z)>3.6;if(x!==xaXe){xaXe=x;nut()}}if(tuyen(tt.s)===tuyen(mW[0])&&Math.abs(tt.s-mW[0])<30){const F=huong(W);const s=tt.s;tt.s=mW[0];quanh(dt,F,[-F[1],F[0]]);tt.s=s}return false}
 // tới nơi khác bằng bản đồ hoặc do chương đưa đi: xe theo cùng
 if(ngoai){cong=null;v=0;psi=0;h=Math.abs(chuan(tt.yaw))>PI/2?-1:1;const k=tuyen(tt.s);tt.s=kep(tt.s,GH[k][0]+1,GH[k][1]-1);tt.d=kep(tt.d,-rong(k),rong(k));W=goc0(tt.s,h);nhin=chuan(tt.yaw+goc0(tt.s,1)-W);rT=tt.d*h;P.copy(pt(tt.s,tt.d));mW=null;ket=0;if(len)len=0;yL=tt.yaw;tuT=false}
 else if(sL!==null)nhin=chuan(nhin+tt.yaw-yL)
 if(len){len+=dt/.75;W+=chuan(Wt-W)*Math.min(1,dt*7);if(len>=1){len=0;W=Wt}datS();return true}
 const tu=tt.tuDi;if(tu&&!tuT&&tt.h!==h&&!cong){tuT=true;quayDau()}tuT=tu;if(tu)a=1,b=0
 const s=tt.s,k=tuyen(s),F=huong(W),R=[-F[1],F[0]];quanh(dt,F,R)
 // ga và phanh
 const l=Math.min(1,Math.hypot(a,b));let vm=tu?VTD:a<-.35?0:l<.1?0:VT*Math.max(.25,l),ph=a<-.35;
 // người, xe phía trước
 for(const[L,r,vo,ga]of O)if(L>.2&&Math.abs(r)<ga*.86)vm=Math.min(vm,Math.max(0,vo)+Math.sqrt(6.4*Math.max(0,L-2.2-Math.max(0,-vo)*.5)))
 let dong=0;for(const[L]of O)if(L>0&&L<17)dong++;vm=Math.min(vm,Math.max(5,VT+1.4-dong*.62))
 let vt2=0
 if(cong){if(cong.quay)vm=cong.vm;else{vm=Math.min(vm||(ph?0:cong.vm*.6),cong.vm);if(!tu&&l<.1)vm=cong.vm*.6}
  // ai đang đứng trên đường cong sắp đi qua thì chậm lại, chờ họ qua
  let kin=99;for(let m=.6;m<8;m+=.7){const u=(cong.x+m)/cong.l,p=cong.q.getPointAt(Math.min(1,u)),du=Math.max(0,cong.x+m-cong.l),b=huong(cong.w3);p.x+=b[0]*du;p.z+=b[1]*du;if(O.some(q=>q[0]>.1&&Math.hypot(q[4]-p.x,q[5]-p.z)<q[3])){kin=m;break}}if(kin<99)vm=Math.min(vm,Math.sqrt(6.4*Math.max(0,kin-1.5)))
  v+=kep(vm-v,-7*dt,3.4*dt);if(v<.5&&(!ph||cong.quay)&&kin>1.8)v=.5;cong.x+=v*dt;const u=Math.min(1,cong.x/cong.l),p=cong.q.getPointAt(u),t=cong.q.getTangentAt(u);P.set(p.x,0,p.z);const w=Math.atan2(-t.x,-t.z);vt2=chuan(w-W)/Math.max(dt,.001);W=w;cong.w=w
  if(cong.v!=null&&u>.5&&!cong.qua){cong.qua=1}const q=chieu(P,cong.qua?cong.v:tt.s);tt.s=q[0];tt.d=q[1]
  if(u>=1){h=cong.h3;tt.h=h;const q=chieu(P,cong.s3);tt.s=q[0];tt.d=q[1];cong=null;psi=0;rT=tt.d*h;W=goc0(tt.s,h);if(tu)tuT=true}
 }else{
  // khúc cua phía trước
  const s2=kep(s+h*(4+v*1.1),GH[k][0],GH[k][1]),cv=Math.abs(chuan(goc0(s2,h)-goc0(s,h)))/Math.max(3,Math.abs(s2-s));if(cv>.004)vm=Math.min(vm,Math.max(4.5,Math.sqrt(2.6/cv)))
  // ngã rẽ
  const re=duongRe(s,h),cuoi=noiTiep(k,h)!==null?h*1e9:h>0?GH[k][1]:GH[k][0];let het=(cuoi-s)*h,laNga=false;for(const e of re){vm=Math.min(vm,5.2+Math.max(0,e.con-7)*.55);if((cuoi-e.u)*h<15){laNga=true;het=Math.min(het,e.con-.5)}}
  let e=null;if(re.length&&re[0].con<8.5){if(tu){if(laNga||re.some(q=>h>0&&tuyen(q.v)===0)){const G=q=>{const g=GH[tuyen(q.v)];return q.q>0?g[1]-q.v:q.v-g[0]};e=re.reduce((x,y)=>G(y)>G(x)?y:x)}}else if(Math.abs(b)>.42)e=re.find(q=>Math.abs(q.goc)>.45&&Math.sign(q.goc)===Math.sign(b))||null}
  if(e&&e.con>-.5)reVao(e)
  vm=Math.min(vm,Math.sqrt(5*Math.max(0,het-1.2)))
  if(tu&&!laNga&&het<2.6&&!cong)quayDau()
  // kéo cần xuống: phanh, giữ thêm một chút khi đã dừng thì quay đầu
  if(ph&&!tu){if(v<.35&&!choLui){keoLui+=dt;if(keoLui>.3){choLui=true;keoLui=0;quayDau()}}}else{keoLui=0;if(a>-.2)choLui=false}
  v+=kep(vm-v,-(ph?6.5:vm<v-3?6:3.2)*dt,(3.6-.16*v)*dt);if(v<.02)v=0
  // giữ làn, lái theo cần, tự lách
  const e2=rong(k),r=tt.d*h;if(tu)rT+=(lan(k)-rT)*Math.min(1,dt*.9);else rT=kep(rT+b*3.6*dt*Math.min(1,v/2.5),-e2,e2);let rA=rT;if(O.length){let tot=1e9;for(let i=-9;i<=9;i++){const x=i/9*e2;let g=Math.abs(x-rT)*.55+Math.abs(x-r)*.25;for(const[L,o,vo,ga]of O){const vr=v-vo;if(L<-1.5||(vr<.3&&L>3.5))continue;const tg=Math.max(0,L-1.5)/Math.max(.8,vr);if(tg>2.6)continue;const cach=Math.abs(x-(r+o));if(cach<ga)g+=(1-cach/ga*.7)*5*(1.15-tg/2.6)}if(g<tot){tot=g;rA=x}}}
  const pT=v<.15?0:kep(Math.atan((rA-r)*1.7/Math.max(2.2,v)),-.5,.5),c0=psi;psi+=(pT-psi)*Math.min(1,dt*5);const w0=W;{const x=s+h*v*Math.cos(psi)*dt;/* hai tuyến nối đầu vào nhau thì chạy thẳng sang */const nt=noiTiep(k,h);if(nt!==null&&(h>0?x>GH[k][1]-.05:x<GH[k][0]+.05)){const g=GH[tuyen(nt)];h=nt===g[0]?1:-1;tt.h=h;tt.s=nt+h*.06}else tt.s=nt!==null?x:kep(x,GH[k][0]+.3,GH[k][1]-.3)}tt.d=h*(r+v*Math.sin(psi)*dt);W=goc0(tt.s,h)-psi;if(cong){W=w0;cong=null;if(e)reVao(e);else quayDau()}vt2=chuan(W-w0)/Math.max(dt,.001);P.copy(pt(tt.s,tt.d))}
 // nghiêng xe, xoay ghi đông, bánh quay
 lac+=(kep(-vt2*v*.075,-.3,.3)-lac)*Math.min(1,dt*5);laiG+=(kep(vt2/Math.max(1.4,v)*1.15,-.5,.5)-laiG)*Math.min(1,dt*7);X.bT.rotation.x+=v*dt/.288;X.bS.rotation.x+=v*dt/.288;rungT+=dt*(9+v*1.6)
 if(!tay.size&&v>.6)nhin*=1-Math.min(1,dt*1.5);if(!tay.size&&v>.6)tt.pit*=1-Math.min(1,dt*1.2)
 tt.di(v*dt);datS();tieng();return true}
const datS=()=>{tt.yaw=chuan(W+nhin-goc0(tt.s,1))}
// ===== sau khi khung chung đặt máy quay: đặt xe và máy quay của xe
const sauDat=dt=>{sL=null;if(!X)return;if(!ngoi){if(hien){veXe();X.ngh.rotation.z=-.15;X.lai.quaternion.setFromAxisAngle(X.truc,.38);X.chong.visible=true;X.p.goc.visible=false;X.TA.visible=false;X.vet.visible=false;anhXe(false);const l=Math.hypot(P.x-cam.position.x,P.z-cam.position.z);if(l<.6)X.goc.visible=false}return}
 sL=tt.s;dL=tt.d;yL=tt.yaw;veXe();const o=len?muot(len):1;X.ngh.rotation.z=len?-.15*(1-o):lac;X.lai.quaternion.setFromAxisAngle(X.truc,len?.38*(1-o):laiG);const ru=.0022*Math.sin(rungT*7)*(v>.3?1:.5)+.006*Math.sin(rungT*.9)*Math.min(1,v/6);X.than.position.y=ru;X.chong.visible=false
 const trong=!sau&&(!len||len>.7);X.p.goc.visible=len?len>.55:true;X.p.than.visible=!trong;X.TA.visible=trong;X.p.dau.rotation.y=kep(laiG*.9+nhin*.5,-.7,.7);X.p.dau.rotation.z=-lac*.5;X.kim.rotation.z=(-215+Math.min(118,v*3.6+(v>.3?.6*Math.sin(rungT*5):0))*250/120)*-PI/180-PI/2
 // máy quay
 const w=W+nhin,pit=tt.pit;if(sau){goc2=chuan(goc2);if(len||Math.abs(chuan(w-goc2))>2.6)goc2=w;goc2+=chuan(w-goc2)*Math.min(1,dt*(tay.size?14:5));const f=huong(goc2),x=3.35+.05*v;PB.set(P.x-f[0]*x,Math.max(.5,1.92-pit*1.7)+ru*.6,P.z-f[1]*x);EU.set(kep(pit-.115,-1,1),goc2,-lac*.14)}
 else{const f=huong(W),sn=Math.sin(-lac);PB.set(P.x-f[0]*.43,1.47*Math.cos(lac)+ru*1.4,P.z-f[1]*.43);PB.x+=-f[1]*-sn*1.47;PB.z+=f[0]*-sn*1.47;EU.set(kep(pit-.13,-1.1,1.1),w,-lac*.55)}
 QB.setFromEuler(EU);if(len){cam.position.lerpVectors(A0,PB,o);cam.quaternion.slerpQuaternions(QA,QB,o)}else{cam.position.copy(PB);cam.quaternion.copy(QB)}anhXe(true)}
// ===== đèn: mượn đèn điểm cuối trong k.den và vệt sáng trên mặt đường
const anhXe=chayMay=>{const m=c.dem(),bat=m&&chayMay&&ngoi;X.mP.color.setScalar(bat?1.6:m?.16:.9);X.mH.color.setRGB(bat?(vPhanh()?1.5:.95):m?.12:.5,.02,.015);X.mDh.emissiveIntensity=bat?.8:.12;X.mDh.color.setScalar(1);X.mG.color.setScalar(m?.13:.95);X.vet.visible=bat;mocPha(bat);if(bat){const q=den[den.length-1];if(q.userData.giu==='xe'){const f=huong(W-laiG*-.6);q.color.set(0xffe9c4);q.distance=DT?22:17;q.intensity=DT?17:14;q.position.set(P.x+f[0]*6,2.1,P.z+f[1]*6)}}}
let vC=0;const vPhanh=()=>{const x=v<vC-.02||v<.05;vC=v;return x}
// ===== tiếng: một vòng tiếng nổ của máy một xi lanh, đổi nhanh chậm theo số và tốc độ
let M=null,dem2=null
const may=bat=>{if(!bat){if(M){const m=M;M=null;try{m.g.gain.setTargetAtTime(0,m.ac.currentTime,.12);m.x.stop(m.ac.currentTime+.8);m.y.stop(m.ac.currentTime+.8)}catch(e){}}return}const l=c.loa();if(!l||M||l.ac.state==='closed')return;const{ac,ra}=l;if(!dem2||dem2.ac!==ac){const n=Math.round(ac.sampleRate/22),N=8,b=ac.createBuffer(1,n*N,ac.sampleRate),z=b.getChannelData(0);let q=0,sd=9;const R=()=>(sd=sd*16807%2147483647)/2147483647*2-1;for(let j=0;j<N;j++){const am=1+.12*R();for(let i=0;i<n;i++){const t=i/ac.sampleRate,p=i/n;q=q*.8+R()*.2;z[j*n+i]=am*(.55*Math.sin(2*PI*88*t)*Math.exp(-t*62)+.5*Math.sin(2*PI*171*t+.6)*Math.exp(-t*95)+.5*q*Math.exp(-t*70)+.62*Math.sin(2*PI*352*t)*Math.exp(-t*85)+.5*Math.sin(2*PI*540*t+1)*Math.exp(-t*110)+.34*Math.sin(2*PI*830*t)*Math.exp(-t*150))*Math.min(1,i/40)*Math.min(1,(1-p)*8)}}dem2={ac,b}}const g=ac.createGain(),f=ac.createBiquadFilter(),x=ac.createBufferSource(),y=ac.createOscillator(),gy=ac.createGain();x.buffer=dem2.b;x.loop=true;f.type='lowpass';f.frequency.value=1800;f.Q.value=.7;y.type='triangle';y.frequency.value=60;gy.gain.value=.05;g.gain.value=0;x.connect(f);y.connect(gy).connect(f);f.connect(g).connect(ra);x.start();y.start();x.playbackRate.value=.6;g.gain.setTargetAtTime(.2,ac.currentTime,.2);M={ac,g,f,x,y,n:.6}}
const SO=[0,3.1,5.6,8.2,12];const tieng=()=>{if(!M){may(true);if(!M)return}let i=0;while(i<3&&v>SO[i+1])i++;const u=(v-SO[i])/(SO[i+1]-SO[i]),q=v<.2?.6:(i?1.12:.72)+(i?.62:.85)*u+i*.07;M.n+=(q-M.n)*.12;const t=M.ac.currentTime;M.x.playbackRate.setTargetAtTime(M.n,t,.05);M.y.frequency.setTargetAtTime(88*M.n,t,.05);M.f.frequency.setTargetAtTime(1300+1100*M.n,t,.08);M.g.gain.setTargetAtTime(document.hidden?0:.17+.08*Math.min(1,v/8),t,.12)}
const coi=()=>{if(!ngoi)return;coiT=1.6;const l=c.loa();if(!l||l.ac.state!=='running')return;const{ac,ra}=l,t=ac.currentTime+.01,g=ac.createGain(),f=ac.createBiquadFilter();f.type='bandpass';f.frequency.value=1150;f.Q.value=.7;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.21,t+.015);g.gain.setValueAtTime(.21,t+.26);g.gain.exponentialRampToValueAtTime(.0004,t+.36);for(const h of[438,554]){const o=ac.createOscillator();o.type='square';o.frequency.value=h;o.connect(f);o.start(t);o.stop(t+.4)}f.connect(g).connect(ra)}
$('xmlen').onclick=()=>ngoi?xuongXe():lenXe();$('xmcoi').onclick=coi;const doiGoc=()=>{if(!ngoi)return;sau=!sau;goc2=W+nhin};$('xmgoc').onclick=doiGoc
addEventListener('keydown',e=>{if(e.repeat||/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName))return;if(e.code==='KeyX'&&$('xm').classList.contains('co'))$('xmlen').click();if(e.code==='KeyH')coi();if(e.code==='KeyV')doiGoc()})
return{chay,sauDat,lui,len:lenXe,xuong:xuongXe,get dang(){return ngoi},xem:()=>({ngoi,hien,v,h,W,nhin,lac,cong:!!cong,len,sau,P:[P.x,P.z],o:O.map(q=>q.slice()),X})}}
