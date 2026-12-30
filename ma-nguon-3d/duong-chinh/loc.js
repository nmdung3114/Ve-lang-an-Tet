// Lộc đầu năm nhận ở chùa Gạo: lá bùa bình an (bua), vòng hạt (vong), nhánh sống đời (songdoi). Lưu trên máy, đoạn sau hỏi lại được
import{Khoi,dungKhoi}from'./c3_chung.js'
import*as D from'./main.js'
const{T,PI,V}=D,KEY='lang-gao-loc',TEN=['bua','vong','songdoi'];let K=null;const NGHE=[]
const doc=()=>{if(K)return K;K={};try{const a=JSON.parse(localStorage.getItem(KEY));if(a&&typeof a==='object')for(const t of TEN)if(a[t]===1)K[t]=1}catch(e){}return K}
export const coLoc=t=>!!doc()[t] // t: 'bua' | 'vong' | 'songdoi'
export const coGiLoc=()=>TEN.some(coLoc)
export const nhanLoc=t=>{if(!TEN.includes(t)||coLoc(t))return;doc()[t]=1;try{localStorage.setItem(KEY,JSON.stringify(K))}catch(e){}for(const f of NGHE)f()}
// gọi f ngay bây giờ và mỗi khi nhận thêm món
export const theoLoc=f=>{NGHE.push(f);f()}
let mM=null,mV=null,buaT=null;const m1=()=>mM||(mM=new T.MeshStandardMaterial({vertexColors:true,roughness:.7,side:2})),m2=()=>mV||(mV=new T.MeshStandardMaterial({vertexColors:true,roughness:.28,side:2}))
const DO='#b3181c',VG='#e2b04a'
// ----- lá bùa vải gấm đỏ có dây treo; gốc toạ độ ở đầu dây, thân thả xuống -y, cao chừng 19 cm, mặt chữ quay về cả +z lẫn -z
export const hinhBua=()=>{const g=new T.Group(),q=new Khoi(),W=.029,H=.04,y0=-.115
 q.hop(W*2,H*2,.009,0,y0,0,DO);for(const s of[-1,1]){q.ong([s*W,y0-H,0],[s*W,y0+H,0],.0036,.0036,VG,6);q.ong([-W,y0+s*H,0],[W,y0+s*H,0],.0036,.0036,VG,6);for(const t of[-1,1])q.o(s*W,y0+t*H,0,.0052,VG,[1,1,1],7)}
 q.day([[0,0,0],[-.006,-.02,0],[-.012,-.045,0],[0,-.062,0]],.0016,DO,10,5);q.day([[0,0,0],[.006,-.02,0],[.012,-.045,0],[0,-.062,0]],.0016,DO,10,5);q.o(0,-.066,0,.006,VG,[1.1,.9,.9],8);for(const s of[-1,1])q.vong(.0055,.0016,s*.009,-.069,0,VG,[0,0,s*.5],10)
 q.o(0,y0-H-.007,0,.0055,VG,[1,1,1],8);for(let i=0;i<9;i++){const a=i*.7;q.ong([.002*Math.cos(a),y0-H-.01,.002*Math.sin(a)],[.006*Math.cos(a),y0-H-.043,.005*Math.sin(a)],.0011,.001,i%3?DO:VG,4)}
 const b=new T.Mesh(q.gop(),m1());b.castShadow=true;g.add(b)
 buaT=buaT||D.tex(192,256,(c,w,h)=>{c.fillStyle='#b3181c';c.fillRect(0,0,w,h);c.globalAlpha=.4;c.strokeStyle='#e2574a';c.lineWidth=3;for(let i=0;i<5;i++)for(let j=0;j<7;j++){c.beginPath();c.arc(i*48+(j%2)*24,j*42,15,0,7);c.stroke()}c.globalAlpha=1;c.strokeStyle='#e8bd58';c.lineWidth=5;c.strokeRect(14,14,w-28,h-28);c.lineWidth=2;c.strokeRect(23,23,w-46,h-46);c.fillStyle='#ffdc82';c.textAlign='center';c.textBaseline='middle';c.font='800 50px "Noto Sans",sans-serif';c.fillText('BÌNH',w/2,h/2-29);c.fillText('AN',w/2,h/2+29)})
 for(const s of[0,1]){const m=new T.Mesh(new T.PlaneGeometry(W*2-.004,H*2-.004),new T.MeshStandardMaterial({map:buaT,roughness:.65}));m.position.set(0,y0,s?-.0051:.0051);m.rotation.y=s*PI;g.add(m)}return g}
// ----- vòng hạt gỗ, R là bán kính vòng; nằm trong mặt phẳng xz
export const hinhVong=(R=.034)=>{const n=16,r=R*Math.sin(PI/n)*1.03;return dungKhoi(q=>{for(let i=0;i<n;i++){const a=i/n*2*PI;q.o(R*Math.cos(a),0,R*Math.sin(a),i?r:r*1.3,i?(i%5===0?'#c98a3c':'#7a3a1e'):'#e2b04a',[1,1,1],11)}q.o(R+r*2.1,-r*.4,0,r*.6,'#b3181c',[1,1,1],7);for(let i=0;i<4;i++)q.ong([R+r*2.1,-r*.6,(i-1.5)*r*.25],[R+r*2.4,-r*3.6,(i-1.5)*r*.5],.0007,.0007,'#b3181c',4)},m2())}
// ----- nhánh sống đời: thân mập, lá dày mép khía, đầu nhánh có chùm hoa chuông; gốc ở cuống, cao chừng 30 cm
export const hinhSongDoi=(lo=false)=>{const g=dungKhoi(q=>{const y0=lo?.13:0,X='#5f9a4a',nh=[];q.day([[0,y0-.03,0],[.004,y0+.08,.003],[-.003,y0+.19,0],[.002,y0+.27,.002]],.0058,'#7d9a4e',14,7)
  const la=(y,a,l,k)=>{const n=9,m=6,p=[],id=[];for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){const t=i/n,u=j/m*2-1,w=l*.4*Math.pow(Math.sin(PI*Math.min(1,.1+t*.9)),.7)*(Math.abs(u)>.9?1+.09*(i%2?1:-1):1);p.push(.006+t*l,Math.sin(t*1.7)*l*.62*k+Math.abs(u)*.12*w*2-.002,u*w)}for(let i=0;i<n;i++)for(let j=0;j<m;j++){const b=i*(m+1)+j;id.push(b,b+1,b+m+1,b+1,b+m+2,b+m+1)}const e=new T.BufferGeometry();e.setAttribute('position',new T.Float32BufferAttribute(p,3));e.setIndex(id);e.computeVertexNormals();q.them(e.rotateY(a).translate(0,y,0),(x,yy,z)=>{const d=Math.hypot(x,z)/l;return new T.Color(X).lerp(new T.Color(d>.86?'#c0563a':'#8cc06a'),Math.min(1,d*d))});for(let i=2;i<8;i++)for(const s of[-1,1]){const t=i/n,w=l*.4*Math.pow(Math.sin(PI*Math.min(1,.1+t*.9)),.7);nh.push([V(.006+t*l,Math.sin(t*1.7)*l*.62*k+.2*w,s*w).applyAxisAngle(V(0,1,0),a),y])}}
  for(let i=0;i<7;i++)for(const s of[0,PI])la(y0+.02+i*.034,i*PI/2+s+.25*i,.092-.0075*i,.7+.1*i);nh.forEach(([p,y],i)=>{if(i%4===0)q.o(p.x,p.y+y+.004,p.z,.0032,'#a5d46a',[1,1.2,1],6)})
  for(let i=0;i<9;i++){const a=i*2.4,r=.012+.02*Math.sqrt(i/9),x=r*Math.cos(a),z=r*Math.sin(a),y=y0+.3-.03*(r/.032);q.ong([0,y0+.262,0],[x,y,z],.0014,.0012,'#8aa552',4);q.ong([x,y,z],[x*1.25,y-.02,z*1.25],.0048,.0062,i%3?'#e8674f':'#f09a5a',7)}
  if(lo){q.tien([[0,0],[.036,0],[.042,.01],[.055,.06],[.05,.1],[.03,.132],[.032,.142],[.026,.142],[.024,.13],[0,.12]],0,0,0,'#e9ecec',20);q.vong(.0535,.0016,0,.045,0,'#3d62a0',[PI/2,0,0],22);q.vong(.04,.0016,0,.118,0,'#3d62a0',[PI/2,0,0],22);for(let i=0;i<6;i++){const a=i*PI/3;q.vong(.011,.0013,.0535*Math.cos(a),.078,.0535*Math.sin(a),'#3d62a0',[0,PI/2-a,0],10)}}},m1());return g}
