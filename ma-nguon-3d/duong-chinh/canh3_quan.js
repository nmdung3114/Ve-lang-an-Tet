// Quán Phố Mới: nhà hai tầng, tầng một có quầy và lối vườn cổng xanh, cầu thang ngoài lên sân ngồi tầng hai. Dựng theo ảnh người dùng gửi.
// Toạ độ quán: x dương ra đường, z dọc đường (s tăng), gốc giữa mặt tiền
import*as D from'./main.js'
import{Khoi,Nguoi,mMin}from'./c3_chung.js'
import{SQ,DQ,YT,khung,laDem,uDem}from'./canh3.js'
const{T,PI,V,sc,tex,mergeGeometries,ins,TM,SHOP}=D
let sd=29;const R=()=>(sd=sd*16807%2147483647)/2147483647,rr=(a,b)=>a+(b-a)*R(),pick=a=>a[R()*a.length|0]
export const MQ=khung(SQ,DQ),MQn=MQ.clone().invert(),RQ=new T.Quaternion().setFromRotationMatrix(MQ)
// chữ viết tay của tác giả ở góc trên bên phải bảng thực đơn (toạ độ thế giới)
export const CHU_KY=V(-8.53,2.48,3.89).applyMatrix4(MQ)
export const ra=(x,y,z)=>V(x,y,z).applyMatrix4(MQ)
// ----- vật liệu: có phần sáng nền ấm khi trời tối, thay cho đèn thật
const sangNen=(m,am)=>{const u={value:new T.Color(...am)};m.onBeforeCompile=s=>{s.uniforms.uAm=u;s.uniforms.uDem=uDem;s.fragmentShader='uniform vec3 uAm;uniform float uDem;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*uAm*uDem;')};m.customProgramCacheKey=()=>'quan';return m}
const AT=[.30,.27,.21],AS=[.12,.095,.06],AV=[.17,.14,.08],VL=(am,o={})=>sangNen(new T.MeshStandardMaterial({vertexColors:true,roughness:.8,side:2,...o}),am),MA=(am,map,o={})=>sangNen(new T.MeshStandardMaterial({map,roughness:.6,side:2,...o}),am)
const mTrong=VL(AT),mSan=VL(AS),mVuon=VL(AV),mSang=new T.MeshBasicMaterial({vertexColors:true,side:2})
export const G=new T.Group(),GX=new T.Group() // G: bên trong và khách; GX: phần nhìn từ xa
const lod=new T.LOD(),lod2=new T.LOD(),goc=V(0,0,0).applyMatrix4(MQ);for(const[l,g,x]of[[lod,G,80],[lod2,GX,190]]){l.position.copy(goc);g.matrixAutoUpdate=false;g.matrix.copy(MQ).setPosition(0,0,0);l.addLevel(g,0);l.addLevel(new T.Object3D(),x);sc.add(l)}
const them=(g,m,cha=G,bong=true)=>{const o=new T.Mesh(g,m);o.castShadow=bong;o.receiveShadow=true;cha.add(o);return o}
const con=(k,m,f)=>{const q=new Khoi();f(q);for(const g of q.g){g.applyMatrix4(m);k.g.push(g)}},M4=(x,y,z,ry=0,s=1)=>TM(V(x,y,z),ry,s)
const phang=(w,h,x,y,z,rx,ry,m,cha=G,uv)=>{const g=new T.PlaneGeometry(w,h);if(uv){const a=g.attributes.uv;for(let i=0;i<a.count;i++)a.setXY(i,a.getX(i)*uv[0],a.getY(i)*uv[1])}if(rx)g.rotateX(rx);if(ry)g.rotateY(ry);return them(g.translate(x,y,z),m,cha,false)}
// ----- hạt đèn: bóng tròn và đèn nháy, một lần vẽ
const HD=[],bong=(p,r=.17,c='#ffc56a',n=0)=>HD.push([p,r,c,n]),day=(P,n,r,c,nh=0,xe=0)=>{const cv=new T.CatmullRomCurve3(P.map(p=>V(...p)));for(let i=0;i<=n;i++){const p=cv.getPoint(i/n);if(xe)p.add(V(rr(-xe,xe),rr(-xe,xe),rr(-xe,xe)));bong(p,r,c,nh)}},vong=(a,b,v,n=8)=>Array.from({length:n+1},(_,i)=>{const t=i/n;return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t-v*4*t*(1-t),a[2]+(b[2]-a[2])*t]})
const dayDien=(k,a,b,v,n,r=.17)=>{const P=vong(a,b,v);k.day(P,.007,'#1a1a1a',10,3);const cv=new T.CatmullRomCurve3(P.map(p=>V(...p)));for(let i=0;i<n;i++){const p=cv.getPoint((i+.5)/n);k.ong([p.x,p.y,p.z],[p.x,p.y-.05,p.z],.014,.014,'#222',4);p.y-=.09;bong(p,r)}}
// ----- lá
const la=(k,x,y,z,ry,l,w,ng,mau,c=6)=>{const g=new T.PlaneGeometry(w,l,2,c),p=g.attributes.position;for(let i=0;i<p.count;i++){const t=p.getY(i)/l+.5,q=p.getX(i)*Math.sin(PI*Math.min(1,.1+t*.93))*1.15;p.setXYZ(i,q,l*Math.sin(t*ng)/ng*.98+Math.abs(q)*.25,l*(1-Math.cos(t*ng))/ng)}g.rotateY(ry).translate(x,y,z);const C=new T.Color(mau);k.them(g,(a,b,e)=>C.clone().multiplyScalar(.75+.45*Math.min(1,(b-y)/l)));g.computeVertexNormals()}
const chuoi=(k,x,y,z,h=1)=>{for(let i=0;i<6;i++){const a=i*2.4+R(),e=.35*h;k.ong([x,y,z],[x+Math.sin(a)*e*.4,y+.7*h,z+Math.cos(a)*e*.4],.022,.016,'#7f9a48',5);la(k,x+Math.sin(a)*e*.4,y+.65*h,z+Math.cos(a)*e*.4,a,rr(1,1.45)*h,.36*h,rr(.5,1.1),pick(['#5f9a34','#79b23f','#8cc24a']))}},duongXi=(k,x,y,z,r=.6,c=['#3f7a34','#57963f','#6fae4a'],n=13)=>{for(let i=0;i<n;i++)la(k,x,y,z,i*2.4,r*rr(.8,1.15),.1,rr(1,1.9),pick(c),4)},huyet=(k,x,y,z)=>{k.ong([x,y,z],[x,y+.45,z],.02,.015,'#6a4a3a',5);duongXi(k,x,y+.4,z,.5,['#c2184a','#e0305a','#8e1438'],11)},truc=(k,x,y,z)=>{for(let i=0;i<4;i++){const a=x+rr(-.2,.2),b=z+rr(-.12,.12),h=rr(1.9,2.6);k.ong([a,y,b],[a+rr(-.1,.1),y+h,b+.1],.014,.008,'#8aa84a',4);for(let j=0;j<7;j++)la(k,a,y+h*(.35+j*.09),b,R()*7,.42,.09,1.3,pick(['#7da83f','#93b84a','#648f34']),2)}}
const tanLa=(k,f,n,s,ds)=>{for(let i=0;i<n;i++){const p=f(R(),R(),R()),g=new T.CircleGeometry(s*.62,4).scale(.62,1,1).applyMatrix4(TM(V(...p),R()*7,rr(.7,1.3),rr(-1.6,.6),rr(-.6,.6)));k.them(g,pick(ds))}}
const XANH=['#4f8a34','#6fae3c','#8cc048','#3f7a30']
// tàu lá chuối cảnh bị gió xé: gân giữa cong xuống, hai bên là các dải lá hở nhau
const laRach=(k,x,y,z,ry,l,w,cong,mau)=>{
  const P=[],C=[],gan=t=>[Math.sin(t*cong)/cong*l,(1-Math.cos(t*cong))/cong*l],s=Math.sin(ry),c=Math.cos(ry),A=new T.Color(mau),n=15
  const dinh=(ngang,t,ha)=>{const[cao,xa]=gan(t);return[x+s*xa+c*ngang,y+cao-ha,z+c*xa-s*ngang]}
  for(const b of[-1,1])for(let i=0;i<n;i++){
    const t=.12+i/n*.88,t2=t+.88/n*rr(.62,1.02),rong=w*Math.sin(PI*Math.min(1,.1+t*.9)),ha=rong*rr(.15,.6),m=rr(.75,1.15)
    const a=dinh(0,t,0),d=dinh(0,Math.min(1,t2),0),e=dinh(b*rong,Math.min(1,t+.05),ha),f=dinh(b*rong*.92,Math.min(1,t2+.03),ha*rr(.9,1.3))
    P.push(...a,...e,...d,...d,...e,...f);for(let j=0;j<6;j++)C.push(m*(j===1||j>3?.86:1))
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.computeVertexNormals();g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(P.length/3*2),2))
  let i=0;k.them(g,()=>A.clone().multiplyScalar(C[i++]))
  k.day([0,.25,.5,.75,1].map(t=>dinh(0,t,-.012)),.016,'#a9b86a',8,4)
}
// chuối cảnh lá đứng, bản to, xanh non
const chuoiDung=(k,x,y,z,h=1)=>{for(let i=0;i<5;i++){const a=i*2.4+R()*.6,e=.13*h,b=h*rr(.75,1.1);k.ong([x,y,z],[x+Math.sin(a)*e,y+b*.75,z+Math.cos(a)*e],.02,.012,'#9ab85a',5);la(k,x+Math.sin(a)*e,y+b*.7,z+Math.cos(a)*e,a,b*1.05,.36*h,rr(.25,.7),pick(['#5fae3a','#79c24a','#4f9a34','#8ccf5a']))}}
// cây cảnh thân gỗ nhỏ, tán tròn nhiều lá nhọn
const cayChau=(k,x,y,z,cao=.55,tan=.42)=>{
  k.ong([x,y,z],[x+.02,y+cao,z],.022,.017,'#7a6248',6)
  for(let i=0;i<34;i++){const a=i*2.4,q=1-(i+.5)/34*1.5,n=Math.sqrt(Math.max(0,1-q*q)),cx=x+Math.cos(a)*n*tan*.55,cy=y+cao+.18+q*tan*.45,cz=z+Math.sin(a)*n*tan*.55;la(k,cx,cy,cz,PI/2-a,tan*rr(.6,.85),.1,rr(.8,1.7),pick(['#3f7a34','#57963f','#2f6a30','#6fae4a']),2)}
}
// đèn khung sắt hình thoi, chỉ có cạnh
const denThoi=(k,x,y,z,r=.2)=>{
  const D5=[0,1,2,3,4].map(i=>[x+r*Math.cos(i*1.2566),y,z+r*Math.sin(i*1.2566)]),tr=[x,y+r*1.5,z],du=[x,y-r*.75,z]
  D5.forEach((p,i)=>{k.ong(p,D5[(i+1)%5],.006,.006,'#22242a',3);k.ong(p,tr,.006,.006,'#22242a',3);k.ong(p,du,.006,.006,'#22242a',3)});k.ong(tr,[x,3.45,z],.005,.005,'#22242a',3);k.o(x,y+.05,z,.05,'#fff0c8',[1,1.2,1],8);bong(V(x,y+.05,z),.2,'#ffe2a8')
}
// cờ đỏ sao vàng nhỏ treo dọc; mặt cờ quay về phía ra đường và vào vườn
const saoVang=(()=>{const h=new T.Shape();for(let i=0;i<10;i++){const a=PI/2+i*PI/5,q=i%2?.036:.092;i?h.lineTo(q*Math.cos(a),q*Math.sin(a)):h.moveTo(q*Math.cos(a),q*Math.sin(a))}return new T.ShapeGeometry(h)})()
const coNho=(k,x,y,z,ng)=>{k.hop(.012,.46,.32,x,y,z,'#d8201c',[ng,0,0]);for(const b of[-1,1])k.them(saoVang.clone().toNonIndexed().rotateY(b*PI/2).rotateX(ng+PI/2).translate(x+b*.009,y,z),'#ffd92e')}
// mảng vữa: vân loang và vệt nước chảy
const anhVua=(nen,dam,n=70)=>tex(512,256,(c,w,h)=>{c.fillStyle=nen;c.fillRect(0,0,w,h);for(let i=0;i<260;i++){c.fillStyle=`rgba(${R()<.5?'255,255,255':dam},${rr(.02,.08)})`;c.beginPath();c.ellipse(R()*w,R()*h,rr(6,60),rr(4,26),R()*3,0,7);c.fill()}for(let i=0;i<n;i++){const x=R()*w,l=rr(30,190),q=c.createLinearGradient(0,0,0,l);q.addColorStop(0,`rgba(${dam},${rr(.05,.24)})`);q.addColorStop(1,`rgba(${dam},0)`);c.fillStyle=q;c.fillRect(x,0,rr(1,7),l)}})
// ----- bàn ghế
const gheVai=(k,x,y,z,ry,m='#23262c',kim='#b9bec2')=>con(k,M4(x,y,z,ry),q=>{for(const s of[-1,1]){q.day([[s*.27,.02,-.24],[s*.27,.02,.24],[s*.27,.1,.27],[s*.27,.4,-.1],[s*.27,.62,-.24],[s*.27,.86,-.33]],.013,kim,14,4);q.ong([s*.27,.03,-.22],[s*.27,.4,.24],.012,.012,kim,4);q.hop(.05,.03,.44,s*.28,.62,-.02,m==='#d9c7a0'?'#e9e2d2':kim)}q.hop(.52,.025,.46,0,.41,.02,m,[-.06,0,0]);q.hop(.52,.32,.02,0,.72,-.27,m,[-.24,0,0])})
const banGap=(k,x,y,z,w,d,sat)=>{const m=sat?'#2a2d31':'#c98f4e';k.hop(w,.03,d,x,y+.62,z,m);if(sat)for(let i=0;i<5;i++)for(let j=0;j<4;j++)k.hop(w*.1,.002,d*.1,x+(i-2)*w*.18,y+.637,z+(j-1.5)*d*.22,'#0f1113');for(const s of[-1,1]){k.ong([x-w*.42,y,z+s*d*.36],[x+w*.42,y+.61,z+s*d*.36],.013,.013,'#25272b',4);k.ong([x+w*.42,y,z+s*d*.36],[x-w*.42,y+.61,z+s*d*.36],.013,.013,'#25272b',4)}}
const NUOC=[['#ffd257','#a9cf62','#c98f5a'],['#6a3a1e','#8a5430','#e9d3b0'],['#e8a23a','#f2c04a','#f7d98a'],['#d9c04a','#e6d56a','#eee0a0'],['#f0d8c0','#d9a878','#b0703f']]
export const cocNho=(k,x,y,z,m=pick(NUOC),day=.8)=>{for(let i=0;i<3;i++)k.tien([[.028+i*.003,.012+i*.032],[.031+i*.003,.012+(i+1)*.032]],x,y,z,m[2-i],8);k.tien([[.036,.0],[.041,.108],[.043,.112]],x,y,z,'#f4f6f4',8,[.98,1,.98]);k.ong([x,y+.05,z],[x+.02,y+.19,z],.005,.005,pick(['#e23b46','#2a2a30','#4a9a5a']),4)}
// ===== TẦNG MỘT =====
{const k=new Khoi(),H=3.5
 // tường, cột mặt tiền, tường bên có cửa hông ra vườn, tường sau
 k.hop(11.2,H,.16,-5.6,H/2,4,'#eceff0');k.hop(9.4,H,.16,-4.7,H/2,-4,'#eceff0');k.hop(.7,H,.16,-10.85,H/2,-4,'#eceff0');k.hop(1.1,H-2.3,.16,-9.95,2.3+(H-2.3)/2,-4,'#eceff0');k.hop(.16,H,8,-11.2,H/2,0,'#e4e0d4');k.hop(11.2,.1,8,-5.6,H,0,'#f3f3ee')
 // quầy, kệ, máy pha
 k.hop(3.4,1.02,.12,-7.4,.51,2.02,'#8a4a2c');for(let i=0;i<17;i++)k.hop(.03,.98,.03,-9+i*.2,.5,1.95,'#5f2f1c');k.hop(3.6,.07,.85,-7.4,1.06,2.35,'#efe9dc');k.hop(.12,1.02,1.4,-9.04,.51,2.7,'#8a4a2c');k.hop(3.2,.05,.3,-7.4,2.72,3.75,'#8a5a34');k.hop(1.5,.05,.3,-9.4,1.95,3.75,'#8a5a34')
 for(let i=0;i<16;i++)k.tien([[0,0],[.06,0],[.065,.16],[.03,.19]],-8.9+i*.19,2.75,3.75,pick(['#c23a2a','#e8c23a','#3f7a4a','#f0eee6','#8a4a2a']),8);k.hop(.7,.5,.45,-8.5,1.34,2.45,'#c9ced2');k.hop(.6,.12,.4,-8.5,1.66,2.45,'#2a2c30');
 k.tien([[0,0],[.13,0],[.13,.42],[.05,.5],[0,.5]],-6.1,1.1,2.5,'#c9ced2',12);for(let i=0;i<4;i++)cocNho(k,-7.6+i*.16,1.1,2.12)
 // bàn gỗ dãy phải
 for(const x of[-3.2,-6.2]){k.hop(1.1,.05,.75,x,.72,-2.7,'#d9a868');for(const a of[-.45,.45])for(const b of[-.3,.3])k.ong([x+a,0,-2.7+b],[x+a,.7,-2.7+b],.025,.025,'#b98448',5);for(const s of[-1,1])for(const b of[-.3,.3]){k.hop(.4,.05,.4,x+b*.9,.44,-2.7+s*.66,'#c9965a');k.hop(.4,.4,.04,x+b*.9,.72,-2.7+s*.84,'#c9965a')}for(let i=0;i<3;i++)cocNho(k,x+(i-1)*.3,.745,-2.7+(i%2-.5)*.3)}
 // quất, đào Tết và bình hoa quầy
 con(k,M4(-.9,0,3.2),q=>{q.tien([[0,0],[.2,0],[.27,.36],[.24,.4]],0,0,0,'#b0452f',12);for(let i=0;i<40;i++){const t=R(),a=R()*7,r=(1-t)*.42;q.o(r*Math.cos(a),.5+t*1.1,r*Math.sin(a),i%2?.12:.04,i%2?pick(XANH):'#ff8a1a',[1,1,1],6)}})
 // tranh treo tường
 for(const[z,m]of[[-2.6,'#c25574'],[-1.2,'#3f7a6a'],[.2,'#e0a83a']]){k.hop(.05,.95,.75,-11.08,1.85,z,'#8a5a34');k.hop(.06,.8,.6,-11.07,1.85,z,'#f6f0e2');k.o(-11.03,1.8,z,.2,m,[.15,1,1],12);k.o(-11.02,2.02,z+.12,.09,'#b8332c',[.15,1,1],8)}k.tien([[0,0],[.22,0],[.3,.45],[.27,.47]],-10.7,.08,3.3,'#e6e4de',12);chuoi(k,-10.7,.5,3.3,1.2)
 them(k.gop(),mTrong)
 // sàn ô đen trắng
 phang(11.2,8,-5.6,.075,0,-PI/2,0,MA(AT,tex(128,128,(c,w,h)=>{c.fillStyle='#f2f0ea';c.fillRect(0,0,w,h);c.fillStyle='#23262b';c.fillRect(0,0,64,64);c.fillRect(64,64,64,64)}),{roughness:.25}),G,[8,5.7])
 // bảng thực đơn sau quầy
 phang(2.9,1.05,-7.4,2.1,3.9,0,PI,MA([.9,.85,.75],tex(1024,370,(c,w,h)=>{c.fillStyle='#22301f';c.fillRect(0,0,w,h);c.strokeStyle='#b98448';c.lineWidth=16;c.strokeRect(8,8,w-16,h-16);c.textBaseline='middle';c.fillStyle='#ffd98a';c.textAlign='center';c.font='800 58px "Noto Sans",sans-serif';c.fillText('HÔM NAY UỐNG GÌ?',w/2,62);c.font='600 37px "Noto Sans",sans-serif';[['Trà sữa trân châu','10'],['Trà chanh','5'],['Trà đào cam sả','8'],['Hướng dương','3'],['Nâu đá','7'],['Bạc xỉu','8'],['Sinh tố bơ','10'],['Sữa chua đánh đá','8'],['Nước mía','5'],['Mía nướng','4']].forEach(([a,b],i)=>{const x=i%2*490+50,y=126+(i>>1)*52;c.textAlign='left';c.fillStyle='#fff8e8';c.fillText(a,x,y);c.textAlign='right';c.fillStyle='#ffc65a';c.fillText(b,x+440,y)})})))
}
// mặt tiền: khung gỗ đỏ, kính, đèn mây, biển, chậu cây
{const k=new Khoi(),GO='#a84a26';for(const z of[-3.55,-1.95,-.15,1.7,3.55])k.hop(.12,2.95,.1,0,1.47,z,GO);for(const y of[2.92,2.36])k.hop(.12,.1,7.1,0,y,0,GO);for(const[a,b]of[[-3.55,-1.95],[-.15,1.7],[1.7,3.55]]){k.hop(.1,.5,b-a,0,.3,(a+b)/2,'#8a3a1e');k.hop(.12,.08,b-a,0,.58,(a+b)/2,GO)}for(const z of[-3.8,3.8])k.hop(.3,3.5,.42,-.02,1.75,z,'#c5d2e0')
 // cánh cửa mở vào trong
 con(k,M4(-.05,0,-1.88,.0),q=>{q.hop(1.35,.09,.06,-.7,2.3,0,GO);q.hop(1.35,.14,.06,-.7,.12,0,GO);for(const x of[-.06,-1.35])q.hop(.09,2.3,.06,x,1.17,0,GO)});k.hop(1.1,.07,8.2,.45,.035,0,'#b9b4a8')
 k.hop(.14,.14,8,-.02,2.98,0,'#3a2e28');k.hop(.3,.12,8.1,-.05,3.76,0,'#55483c')
 // chậu cây, bồn chuối cảnh trước cửa
 for(const[x,z]of[[.75,-2.3],[.75,.25],[.75,-3.5]]){k.tien([[0,0],[.17,0],[.24,.36],[.21,.38]],x,.07,z,'#e8e6e0',12);cayChau(k,x,.42,z,z<-3?.75:.42,z<-3?.6:.52)}k.hop(.9,.42,1.9,.72,.28,3.0,'#e6e4de');for(const[a,l,g]of[[.4,2.5,.75],[1.7,2.1,1.1],[2.9,2.6,.6],[4.1,1.9,1.35],[5.3,2.2,.9]]){const e=.1;k.ong([.75,.4,3.35],[.75+Math.sin(a)*e,1.15,3.35+Math.cos(a)*e],.045,.03,'#8fa050',6);laRach(k,.75+Math.sin(a)*e,1.1,3.35+Math.cos(a)*e,a,l*.8,.36,g,pick(['#5f9a3a','#7ab04a','#4f8a34','#8cb452']))}chuoiDung(k,.75,.45,2.45,.8);duongXi(k,.8,.5,2.95,.6)
 them(k.gop(),mTrong,GX)
 const kinh=new T.MeshStandardMaterial({color:0xcfe4ee,transparent:true,opacity:.13,roughness:.08,side:2,depthWrite:false});const g=[];for(const[a,b]of[[-3.55,-1.95],[-.15,1.7],[1.7,3.55]])g.push(new T.PlaneGeometry(b-a,1.75).rotateY(PI/2).translate(0,1.48,(a+b)/2));g.push(new T.PlaneGeometry(7.1,.5).rotateY(PI/2).translate(0,2.64,0));const m=them(mergeGeometries(g),kinh,GX,false);m.renderOrder=3
 // biển: chữ nâu đen viền sáng vàng, tách cà phê; không ghi địa chỉ, số điện thoại
 const ve=vien=>tex(2048,208,(c,w,h)=>{c.fillStyle=vien?'#000':'#7d6f5e';c.fillRect(0,0,w,h);const chu=(t,f,x,y,q)=>{c.font=f;c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';for(const[l,m]of[[34,'#ff9a2055'],[26,'#ffb84aaa'],[19,'#fff0b8']]){c.lineWidth=l*q;c.strokeStyle=m;c.strokeText(t,x,y)}c.lineWidth=9*q;c.strokeStyle=c.fillStyle='#160d07';c.strokeText(t,x,y);c.fillText(t,x,y)};chu('PHỐ MỚI','900 108px "Noto Sans",sans-serif',1290,88,1);chu('Coffee & Tea','900 52px "Noto Sans",sans-serif',1290,176,.62)
  const coc=()=>{c.beginPath();c.moveTo(520,76);c.lineTo(760,76);c.quadraticCurveTo(750,190,640,192);c.quadraticCurveTo(530,190,520,76);c.closePath()};for(const[l,m]of[[34,'#ff9a2055'],[22,'#ffb84aaa'],[12,'#fff0b8']]){c.lineWidth=l;c.strokeStyle=m;coc();c.stroke();c.beginPath();c.arc(775,112,30,-1.4,1.7);c.stroke()}coc();c.fillStyle='#1d130c';c.fill();c.lineWidth=12;c.strokeStyle='#1d130c';c.beginPath();c.arc(775,112,30,-1.4,1.7);c.stroke();for(const x of[600,650,700]){c.lineWidth=9;c.strokeStyle='#ffd98a';c.beginPath();c.moveTo(x,62);c.bezierCurveTo(x-22,44,x+22,30,x,8);c.stroke()}})
 const e=ve(1),b=new T.MeshStandardMaterial({map:ve(0),emissive:0xffffff,emissiveMap:e,emissiveIntensity:1.1,roughness:.7});b.onBeforeRender=()=>{b.emissiveIntensity=laDem()?1.25:.35};phang(8,.78,.09,3.36,0,0,PI/2,b,GX)
 {const q=new Khoi();for(const z of[-2.3,.1,2.4]){q.hop(.07,.05,1.05,.26,2.95,z,'#ffffff');for(const a of[-.36,0,.36])bong(V(.27,2.9,z+a),.13,'#cfe0ff')}them(q.gop(),mSang,GX,false)}
 {const q=new Khoi();for(const[y,h]of[[2.955,.05],[3.77,.05]])q.hop(.1,h,8.1,.05,y,0,'#3a3028');for(const z of[-4.03,4.03])q.hop(.1,.86,.05,.05,3.36,z,'#3a3028');for(const z of[-2.75,-1.0,.75,2.6])denThoi(q,-.75,2.62,z,.19)
  // cầu sắt dắt xe, thảm đỏ trước cửa
  for(const z of[-1.32,-.78])q.ong([.95,.1,z],[1.95,.03,z],.022,.022,'#8d9599',5);for(let i=0;i<9;i++)q.hop(.05,.02,.56,1+i*.112,.1-i*.008,-1.05,'#a9b0b4');q.hop(.6,.015,1.3,.62,.078,-1.05,'#b3242a')
  them(q.gop(),mTrong,GX)}}
// đèn mây và nét sáng lượn trên tường, đồ phát sáng
{const k=new Khoi();for(const[x,z]of[[-1.7,2.9],[-2.5,2.1],[-3.4,2.9],[-3.2,-2.7],[-6.2,-2.7],[-7.2,1.5],[-8.6,1.5]]){k.tien([[.05,.3],[.17,.24],[.25,.1],[.27,0]],x,2.35,z,'#e8b25a',14);k.ong([x,2.65,z],[x,3.45,z],.008,.008,'#8a6a40',3);k.o(x,2.42,z,.06,'#fff0c0',[1,1,1],8);bong(V(x,2.4,z),.26,'#ffb860')}
 k.day(Array.from({length:26},(_,i)=>[-1-i*.32,1.75+.42*Math.sin(i*.9)*Math.sin(i*.33+.6)+.25,-3.88]),.022,'#ffd34a',70,4);them(k.gop(),mSang,G,false)}
for(const[x,z]of[[-1.75,1.75],[-1.8,2.55]])ins('xedung',Object.assign(TM(V(x,.08,z),PI/2+.1).premultiply(MQ),{mau:new T.Color('#f2f2ee')}))
// ===== VƯỜN BÊN HÔNG VÀ CẦU THANG =====
{const k=new Khoi(),X='#6fb4de'
 k.hop(13.2,.06,5.4,-6.4,.025,-6.7,'#b3a084');phang(13.2,5.4,-6.4,.058,-6.7,-PI/2,0,MA(AV,tex(1024,512,(c,w,h)=>{c.fillStyle='#c9b48e';c.fillRect(0,0,w,h);for(let i=0;i<420;i++){c.fillStyle=`rgba(${R()<.55?'110,86,56':'236,220,186'},${rr(.03,.11)})`;c.beginPath();c.ellipse(R()*w,R()*h,rr(5,90),rr(3,30),R()*3,0,7);c.fill()}for(let i=0;i<16;i++){c.fillStyle=`rgba(84,62,40,${rr(.12,.3)})`;c.beginPath();c.ellipse(R()*w,R()*h,rr(6,34),rr(3,12),R()*3,0,7);c.fill()}c.strokeStyle='#6a543866';for(let i=0;i<9;i++){let x=R()*w,y=R()*h;c.lineWidth=rr(.8,2);c.beginPath();c.moveTo(x,y);for(let j=0;j<8;j++)c.lineTo(x+=rr(-30,46),y+=rr(-22,22));c.stroke()}for(let i=0;i<60;i++){c.save();c.translate(R()*w,R()*h);c.rotate(R()*7);c.fillStyle=pick(['#8a6a3a','#6f8a3a','#c2508a','#b8923a']);c.beginPath();c.ellipse(0,0,rr(3,6),rr(1.5,3),0,0,7);c.fill();c.restore()}}),{roughness:.9}));k.hop(.14,2.7,5.5,-13,1.35,-6.8,'#d9d6ca')
 // tôn trắng bên trái, bồn cây hai bên
 for(let i=0;i<62;i++)k.hop(.12,2.5,.03+.03*(i%2),-.6-i*.2,1.25,-9.5,i%2?'#b4bab6':'#9ba39f');k.hop(12,.12,.1,-6.5,.08,-8.72,'#7a4230');for(let i=0;i<78;i++)k.hop(.07,.27,.085,-.75-i*.15,.2,-8.7,pick(['#9a5238','#8a4a34','#a86044','#7a3e2c']),[0,0,i%2?.62:-.62]);
 // khung sắt trắng trên đầu vách tôn
 for(const y of[2.55,3.35])k.hop(12.6,.06,.06,-6.7,y,-9.52,'#e2e6e2');for(let i=0;i<32;i++)k.hop(.045,.8,.045,-.5-i*.4,2.95,-9.52,'#e2e6e2');for(let i=0;i<7;i++)cayChau(k,-2.2-i*1.55,.2,-8.98,.25,.5);chuoiDung(k,-3.2,.2,-9.05,1.35);chuoiDung(k,-7.9,.2,-9.05,1.2)
 for(let i=0;i<11;i++)truc(k,-1.6-i*1.05,.2,-9.1);chuoi(k,-1.2,.2,-9.0,1.25);chuoi(k,-10.6,.1,-9,1.3);for(let i=0;i<9;i++)duongXi(k,-1.4-i*1.3,.2,-8.95,.5)
 // cổng và hàng rào sắt xanh da trời
 for(const z of[-8.75,-8.35,-5.75,-5.35]){k.hop(.08,2.75,.08,-.2,1.37,z,X);k.hop(.08,2.75,.08,-.75,1.37,z,X)}for(const z of[-8.55,-5.55])for(const y of[.18,1.05,2.7]){k.hop(.06,.06,.46,-.2,y,z,X);k.hop(.06,.06,.46,-.75,y,z,X)}
 for(const[a,b]of[[-9.7,-8.85],[-5.3,-4.15]]){for(let z=a;z<b;z+=.2){k.hop(.06,1.25,.09,-.2,.72,z,X);k.tien([[.07,0],[0,.13]],-.2,1.35,z,X,4)}for(const y of[.4,1.05])k.hop(.05,.08,b-a,-.2,y,(a+b)/2,X)}
 // giàn hoa giấy trên cổng
 for(let i=0;i<5;i++)k.ong([-.2-i*.95,2.78,-9.4],[-.2-i*.95,2.78,-4.2],.025,.025,'#5a4634',4);tanLa(k,(a,b,c)=>[.45-a*4.8,2.5+b*b*.75,-9.6+c*5.5],1150,.17,['#2f5f2a','#3f7a30','#4f8a34','#5f9a3c']);tanLa(k,(a,b,c)=>[.5-a*4.4,2.42+b*.8,-9.5+c*5.3],150,.1,['#d63a9a','#e85ab0','#b82a86']);for(let i=0;i<16;i++){const z=-9.3+i*.32;if(z>-8.3&&z<-5.8)continue;tanLa(k,(a,b,c)=>[-.35+a*.4,1.75+b*.95,z+c*.34],14,.14,XANH)}
 // dây rủ quấn quanh trụ cổng, cỏ và ráy dưới chân
 for(const z of[-9.3,-8.6,-5.5,-4.6]){tanLa(k,(a,b,c)=>[-.1+(a-.5)*.45,.25+b*2.4,z+(c-.5)*.35],46,.14,['#2f5f2a','#3f7a30','#4f8a34']);duongXi(k,.05,.05,z,.55,['#6a9a4a','#84b45a','#4f7a34'],12)}for(const[x,z]of[[-1.0,-9.2],[-.4,-4.4]])duongXi(k,x,.1,z,.75,['#3f7a34','#2f6a30','#57963f'],15);laRach(k,-1.5,1.9,-9.2,.6,1.9,.34,1.3,'#4f7a34');laRach(k,-1.5,1.9,-9.2,-.7,1.7,.32,1.1,'#6a9a44')
 // cây nghiêng quấn đèn, vạn tuế, biển gỗ, cờ nhỏ
 k.day([[-3.4,0,-8.5],[-3.6,.7,-8.4],[-4.1,1.3,-8.1],[-4.3,2.3,-8.0],[-4.2,2.8,-7.9]],.07,'#7a6040',16,7);k.tien([[0,0],[.5,0],[.55,.3],[.3,.4]],-7.4,0,-8.3,'#8a4a34',12);for(let i=0;i<24;i++)la(k,-7.4,.45,-8.3,i*2.4,rr(.7,1),.13,rr(.7,1.7),pick(['#2f6a30','#3f7a34','#25552a']),4)
 for(const[x,n,l]of[[-5.6,7,0],[-8.4,8,.2],[-11.2,8,-.1]]){k.day(vong([x,3.05,-9.4],[x,3.05,-4.3],.16),.008,'#2a2a2a',10,3);for(let i=0;i<n;i++){const t=(i+.5)/n;coNho(k,x,2.8-.16*4*t*(1-t),-9.4+5.1*t+l*.2,rr(-.14,.14))}}
 // cầu thang bê tông, tay vịn, chiếu nghỉ
 const n=20;for(let i=0;i<n;i++){const y=(i+1)*YT/n;k.hop(.38,.17,1.12,-2.7-i*.355,y-.085,-4.72,i%2?'#cfc8b8':'#c4bcaa')}k.hop(1.5,.16,1.25,-10.3,YT-.08,-4.72,'#cfc8b8');for(const s of[-5.3])for(let i=0;i<=n;i+=2)k.ong([-2.6-i*.355,i*YT/n,s],[-2.6-i*.355,i*YT/n+.95,s],.016,.016,'#26282c',4);k.ong([-2.6,.95,-5.3],[-9.7,YT+.95,-5.3],.026,.026,'#26282c',6);for(let i=0;i<=3;i++)k.ong([-9.7-i*.45,YT,-5.3],[-9.7-i*.45,YT+.95,-5.3],.016,.016,'#26282c',4);k.ong([-9.7,YT+.95,-5.3],[-11.05,YT+.95,-5.3],.026,.026,'#26282c',6);k.ong([-11.05,YT+.95,-5.3],[-11.05,YT+.95,-4.1],.026,.026,'#26282c',6);k.ong([-11.0,0,-5.2],[-11.0,YT,-5.2],.07,.07,'#a9a498',7);k.ong([-9.7,0,-5.25],[-9.7,YT,-5.25],.06,.06,'#a9a498',7)
 day([[-2.6,1,-5.3],[-9.7,YT+1,-5.3],[-11,YT+1,-5.3]],46,.075,'#ffc860',1,.03);day([[-3.4,.1,-8.45],[-3.6,.7,-8.4],[-4.1,1.3,-8.1],[-4.3,2.3,-8.0]],70,.07,'#ffd070',1,.09);for(let i=0;i<90;i++)bong(V(-4.2+rr(-1.4,1.4),rr(2.5,3),-7.8+rr(-1.2,1.5)),.06,'#ffd070',1)
 dayDien(k,[-.4,2.7,-9.1],[-6.4,2.75,-9.1],.25,9);dayDien(k,[-6.4,2.75,-9.1],[-12.6,2.7,-9.1],.25,9);dayDien(k,[-.4,2.55,-5.5],[-6.4,2.9,-5.6],.25,8);dayDien(k,[-6.4,2.9,-5.6],[-12.7,2.8,-6],.25,8)
 them(k.gop(),mVuon,G)
 phang(1.25,.42,-12.85,2.15,-7,0,PI/2,MA([.6,.5,.35],tex(384,128,(c,w,h)=>{c.fillStyle='#8a5a30';c.fillRect(0,0,w,h);for(let i=0;i<30;i++){c.fillStyle='#5a361a55';c.fillRect(0,R()*h,w,2)}c.fillStyle='#fff0cc';c.font='800 66px "Noto Sans",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('PHỐ MỚI',w/2,h/2+4)})))}
// ===== SÂN TẦNG HAI =====
export const BAN_MINH=[-4.9,2.0],BAN_CAY=[-7.3,-2.1],SK=[-12.1,0] // bàn nhóm bạn, bàn điếu cày, chỗ hát
{const k=new Khoi(),y=YT;k.hop(13.4,.2,8.1,-6.7,y-.12,0,'#b0a690')
 // tường xám hai bên, tường sau
 k.hop(12.2,2.6,.14,-7.3,y+1.3,4,'#8f8c84');k.hop(8.4,2.6,.14,-5.4,y+1.3,-4,'#8f8c84');k.hop(2.5,2.6,.14,-12.2,y+1.3,-4,'#8f8c84');k.hop(.14,2.9,8.1,-13.4,y+1.45,0,'#85827a');k.g.forEach(g=>g.co4=1)
 // mặt tường trát vữa có vệt mưa, đèn vách
 {const m=MA(AS,anhVua('#8f8c84','58,54,48'),{roughness:.92});phang(12.2,2.6,-7.3,y+1.3,3.915,0,PI,m,G,[3,1]);phang(8.4,2.6,-5.4,y+1.3,-3.915,0,0,m,G,[2,1]);phang(2.5,2.6,-12.2,y+1.3,-3.915,0,0,m,G,[.6,1]);phang(8,2.8,-13.31,y+1.4,0,0,PI/2,m,G,[2,1])}
 for(const x of[-3.2,-6.6,-10])for(const b of[-1,1]){if(b<0&&x<-9)continue;k.hop(.08,.14,.05,x,y+2.05,b*3.88,'#2a2c30');k.ong([x,y+2.08,b*3.86],[x,y+2.16,b*3.66],.01,.01,'#2a2c30',4);k.tien([[.02,.1],[.09,0]],x,y+2.06,b*3.64,'#23262b',10);bong(V(x,y+2.02,b*3.64),.24,'#ffd49a')}
 // lan can sắt đen
 for(const h of[1.05,.86,.1])k.hop(.035,.035,7.9,-.12,y+h,0,'#1c1d20');for(let i=0;i<=52;i++)k.ong([-.12,y,-3.95+i*.152],[-.12,y+.86,-3.95+i*.152],.009,.009,'#1c1d20',4);for(let i=0;i<26;i++)k.vong(.07,.009,-.12,y+.955,-3.8+i*.304,'#1c1d20',[0,PI/2,0],8);k.hop(.2,.12,8,-.12,y+.02,0,'#e4e0d2')
 dayDien(k,[-.05,y+.85,-3.9],[-.05,y+.85,0],.12,8,.2);dayDien(k,[-.05,y+.85,0],[-.05,y+.85,3.9],.12,8,.2);dayDien(k,[-.05,y+.55,-3.6],[-.05,y+.55,3.6],.1,9,.16)
 // giàn lam gỗ đỏ phía -z
 for(let i=0;i<46;i++)k.hop(.05,.12,3,-.6-i*.17,y+2.72,-2.4,i%2?'#7c2f1e':'#8f3a24');for(const z of[-3.85,-.95])k.hop(8,.1,.08,-4.5,y+2.62,z,'#5f2416');for(const[x,z]of[[-.55,-.95],[-8.6,-3.85],[-.55,-3.85]])k.hop(.1,2.6,.1,x,y+1.3,z,'#3a2018')
 dayDien(k,[-.5,y+2.6,-.95],[-4.5,y+2.6,-.95],.1,9);dayDien(k,[-4.5,y+2.6,-.95],[-8.4,y+2.6,-.95],.1,9);dayDien(k,[-.5,y+2.6,-3.8],[-8.4,y+2.6,-3.8],.12,13)
 // dây bóng đèn dọc tường bên kia và chéo sân
 dayDien(k,[-1.3,y+2.5,3.85],[-6.5,y+2.5,3.85],.35,11);dayDien(k,[-6.5,y+2.5,3.85],[-13.2,y+2.5,3.85],.35,13);dayDien(k,[-8.4,y+2.7,-3.7],[-13.2,y+2.75,3.7],.4,11);dayDien(k,[-8.4,y+2.7,3.7],[-13.2,y+2.75,-3.7],.4,11);dayDien(k,[-1,y+2.75,-.9],[-8.4,y+2.7,3.8],.5,13);dayDien(k,[-13.2,y+2.75,-3.7],[-13.2,y+2.75,3.7],.3,12)
 // dây leo ở góc, quấn đèn nháy
 const DL=[[-.5,y+.4,3.6],[-.45,y+1.3,3.7],[-.6,y+2.2,3.4],[-.6,y+2.62,2.6],[-.7,y+2.7,1.4],[-.8,y+2.6,.2]];k.day(DL,.035,'#6a5038',24,6);k.hop(.05,.05,5,-.6,y+2.6,1.4,'#26282c');tanLa(k,(a,b,c)=>[-.7+(a-.5)*1.3,y+2.35+b*.75,.1+c*3.6],330,.15,['#6fae2c','#8cc83c','#a9dc50','#5a9a2a']);tanLa(k,(a,b,c)=>[-.45+(a-.5)*.4,y+.6+b*1.9,3.6+(c-.5)*.4],40,.15,['#6fae2c','#8cc83c','#a9dc50']);day(DL,90,.085,'#ffe07a',1,.1);for(let i=0;i<150;i++)bong(V(-.7+rr(-.7,.7),y+rr(2.3,2.95),rr(.1,3.7)),.075,'#ffe07a',1)
 // bồn cây dọc hai tường
 for(const[a,b,z]of[[-1,-13,3.68],[-1,-9.5,-3.68]]){k.hop(a-b,.38,.1,(a+b)/2,y+.19,z-Math.sign(z)*.28,'#e6e3da');k.hop(a-b,.3,.5,(a+b)/2,y+.17,z,'#4a3a2a');for(let x=a-.4,i=0;x>b;x-=.72,i++){const q=y+.34;[()=>chuoi(k,x,q,z,rr(.95,1.2)),()=>duongXi(k,x,q,z,.5),()=>huyet(k,x,q,z),()=>duongXi(k,x,q,z,.62,['#4f8a5a','#6aa86a','#2f6a40'],10),()=>truc(k,x,q-.2,z)][[0,1,2,3,1,4][i%6]]();if(i%3===1&&!(z>0&&x<-2.6&&x>-7))chuoiDung(k,x-.3,q,z+Math.sign(z)*.06,rr(1.15,1.5));else if(i%3===2)cayChau(k,x-.34,q,z,.2,.42)}}
 // nét đèn neon xanh vàng hình chiếc lá cạnh lan can
 {const q=new Khoi(),L=(P,c)=>q.day(P.map(([a,b])=>[-.42,y+.42+b,2.35+a]),.011,c,26,4);L([[-.42,.1],[-.2,.24],[0,.12],[.2,.28],[.42,.16]],'#d8ff4a');L([[-.12,.02],[0,.3],[.16,.36],[.1,.12],[-.12,.02]],'#ffe64a');L([[-.36,.3],[-.22,.4],[-.1,.32]],'#d8ff4a');them(q.gop(),mSang,G,false);bong(V(-.42,y+.62,2.35),.42,'#c8f04a')}
 for(const g of k.g){const p=g.attributes.position;for(let i=0;i<p.count;i++)if(p.getY(i)>y+.4&&p.getX(i)<-1.2&&Math.abs(p.getZ(i))>3.9&&Math.abs(p.getZ(i))<4.9&&!g.co4)p.setZ(i,Math.sign(p.getZ(i))*3.9)}
 // bàn: [x,z,rộng,sâu,sắt]
 for(const[x,z,w,d,s]of[[-1.95,-2.1,.75,.7,0],[-4.6,-2.1,.8,.7,1],[-7.3,-2.1,.85,.7,0],[-1.95,2.05,.75,.7,1],[-4.9,2.0,1.5,.72,0],[-7.9,2.05,.8,.7,1],[-10.4,2.05,.75,.7,0]])banGap(k,x,y,z,w,d,s)
 // màn hình hát, kệ
 k.hop(.06,1.15,1.95,-13.28,y+1.75,0,'#111316');k.hop(.4,.5,1.2,-13.0,y+.25,1.75,'#5a3a24')
 them(k.gop(),mSan,G)
 phang(13.3,8,-6.65,y+.005,0,-PI/2,0,MA(AS,tex(512,512,(c,w,h)=>{c.fillStyle='#8a5c3a';c.fillRect(0,0,w,h);for(let j=0;j<8;j++){const v=rr(-16,16);c.fillStyle=`rgb(${146+v|0},${98+v|0},${62+v*.8|0})`;c.fillRect(0,j*64+1,w,62);for(let i=0;i<34;i++){c.fillStyle=`rgba(${R()<.5?'60,34,16':'200,150,100'},${rr(.05,.16)})`;c.fillRect(R()*w,j*64+R()*62,rr(40,260),rr(1,3))}c.fillStyle='#3a2314';c.fillRect((j*197)%512,j*64,3,64)}}),{roughness:.28}),G,[5.2,3.2])}
// màn hình karaoke: đoạn Phố Mới vẽ chữ lên đây
export const man=(()=>{const c=document.createElement('canvas');c.width=512;c.height=300;const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const ve=f=>{f(c.getContext('2d'),512,300);t.needsUpdate=true},nghi=()=>ve((g,w,h)=>{const q=g.createLinearGradient(0,0,w,h);q.addColorStop(0,'#5a1230');q.addColorStop(1,'#1b2a66');g.fillStyle=q;g.fillRect(0,0,w,h);g.textAlign='center';g.textBaseline='middle';g.fillStyle='#ffe3a0';g.font='800 46px "Noto Sans",sans-serif';g.fillText('KARAOKE',w/2,118);g.fillStyle='#fff';g.font='600 28px "Noto Sans",sans-serif';g.fillText('Mời lên hát một bài',w/2,178)});nghi();phang(1.84,1.05,-13.24,YT+1.75,0,0,PI/2,new T.MeshBasicMaterial({map:t,toneMapped:false}));return{ve,nghi}})()
// loa kéo
{const k=new Khoi(),y=YT;con(k,M4(-12.75,y,-1.75,.9),q=>{q.hop(.42,1.0,.38,0,.58,0,'#17181b');for(const[h,r]of[[.36,.16],[.76,.14]]){q.vong(r,.018,0,h,.195,'#c9a23a',[0,0,0],20);q.o(0,h,.185,r*.8,'#33363c',[1,1,.2],14);q.o(0,h,.2,r*.3,'#0e0f11',[1,1,.3],10)}for(const s of[-1,1])q.vong(.06,.03,s*.2,.07,-.12,'#222',[0,PI/2,0],12);q.ong([-.14,1.08,-.14],[-.14,1.35,-.2],.012,.012,'#aaa',4);q.ong([.14,1.08,-.14],[.14,1.35,-.2],.012,.012,'#aaa',4);q.ong([-.14,1.35,-.2],[.14,1.35,-.2],.016,.016,'#333',4)});them(k.gop(),mSan);const a=V(0,0,0);for(let i=0;i<14;i++){const w=i/14*2*PI;a.set(Math.cos(w)*.17,.36+Math.sin(w)*.17,.21).applyMatrix4(M4(-12.75,y,-1.75,.9));bong(a.clone(),.06,pick(['#ff4a7a','#4ab8ff','#7aff6a']),1)}}
// ===== KHÁCH: dựng từ người có khớp rồi đóng cứng, gộp một khối; chỉ đung đưa nhẹ trong shader =====
const gioK={value:0},mKhach=new T.MeshStandardMaterial({vertexColors:true,roughness:.82,side:2});mKhach.onBeforeCompile=s=>{s.uniforms.gio=gioK;s.uniforms.uDem=uDem;s.vertexShader='uniform float gio;attribute vec2 nguoi;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfloat kc=max(0.,position.y-nguoi.y-.55);transformed.x+=sin(gio*1.3+nguoi.x)*.035*kc;transformed.z+=sin(gio*.9+nguoi.x*2.3)*.03*kc;transformed.y+=sin(gio*3.1+nguoi.x)*.004*step(.3,kc);');s.fragmentShader='uniform float uDem;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*vec3(.26,.19,.11)*uDem;')}
const AOK=['#b8332c','#35507a','#e8e0d0','#3f6a4a','#d98a2a','#7a4a6d','#2a2d36','#c25574','#5f7f9a','#e6b8c4','#8a5a34','#4a5a68','#c9a23a','#f0ede6'],TOCNU=['dai','buoc','dai','bui']
const nhe=f=>{const P=Khoi.prototype,g=[P.o,P.ong,P.tien,P.vong,P.day];P.o=function(x,y,z,r,c,s,n=12,q){return g[0].call(this,x,y,z,r,c,s,Math.max(5,n*(r>.07?.62:.5)|0),q)};P.ong=function(a,b,r1,r2,c,n=9,h){return g[1].call(this,a,b,r1,r2,c,Math.max(3,n*.55|0),h)};P.tien=function(Q,x,y,z,c,n=16,s){return g[2].call(this,Q,x,y,z,c,Math.max(7,n*.6|0),s)};P.vong=function(R1,r,x,y,z,c,q,n=18,s){return g[3].call(this,R1,r,x,y,z,c,q,Math.max(7,n*.55|0),s)};P.day=function(Q,r,c,n=16,m=5){return g[4].call(this,Q,r,c,Math.max(3,n*.5|0),3)};try{f()}finally{[P.o,P.ong,P.tien,P.vong,P.day]=g}}
export const soKhach={n:0,tg:0};export let bac=null
{const ds=[],rieng=[],vat=new Khoi(),ghe=new Khoi(),sang=new Khoi();let id=0
 // một người ngồi: chỗ, nhìn về bàn, việc đang làm
 const ngoi=(x,y,z,tx,tz,viec,o={},gm)=>{const nu=o.nu??R()<.5,ry=Math.atan2(tx-x,tz-z),p=new Nguoi({ao:AOK[id*5%14],quan:pick(['#2b3142','#39404f','#23262e','#5a4a3a','#4a5a78']),da:nu?pick(['#e8b993','#e2b08a']):pick(['#d6a27c','#dba67e','#c9946c']),kieu:nu?pick(TOCNU):'ngan',toc:pick(['#17120f','#17120f','#3a2418','#1f1a1c']),k:nu?rr(.9,.95):rr(.97,1.03),phao:R()<.3,co:R()<.35?pick(['len','khan']):0,khan:pick(['#b8332c','#e6d8c0','#4a6a8a']),...o.x});p.tuThe('ghe');p.dat(x,y-.02,z,ry);p.nhinDi=V(tx+rr(-.4,.4),y+1.1,tz+rr(-.4,.4));if(o.nhin)p.nhinDi=V(...o.nhin)
  if(viec==='noi'){p.tay(0,-.3,.34,.38);p.tay(1,.22,.2,.4)}else if(viec==='cuoi'){p.cui=-.16;p.tay(1,.07,.5,.2);p.tay(0,-.12,.08,.26)}else if(viec==='dt'){p.cui=.16;p.tay(0,-.05,.2,.33);p.tay(1,.05,.2,.33);p.nhinDi=V(x+Math.sin(ry)*.34,y+.66,z+Math.cos(ry)*.34)}else if(viec==='uong'){p.tay(1,.04,.42,.27)}else if(viec==='chong'){p.cui=.22;p.tay(0,-.09,.45,.22);p.tay(1,.12,.12,.4)}else if(viec==='gac'){p.cui=-.1;p.tay(0,-.2,.1,.2);p.tay(1,.24,.2,.3)}else if(viec==='vo'){p.tay(0,-.03,.3,.34);p.tay(1,.03,.3,.34)}
  for(let i=0;i<50;i++)p.buoc(.1,0);if(viec==='noi'||viec==='cuoi'){p.noiT=1;p.buoc(.02,.4+R())}p.g.updateMatrixWorld(true)
  if(viec==='gac'){p.ch.ghe.visible=false;const q=p.o.quan,g=p.o.giay||'#3a2f2a';const c=new Khoi();c.ong([-.085,.5,0],[-.12,.5,.4],.092,.068,q,10);c.ong([-.12,.5,.4],[-.12,.07,.42],.067,.05,q,10);c.o(-.12,.05,.475,.055,g,[.9,.75,1.9],10);c.ong([.085,.5,0],[.02,.66,.38],.092,.068,q,10);c.o(.02,.66,.38,.068,q,[1,1,1],9);c.ong([.02,.66,.38],[-.26,.6,.42],.067,.05,q,10);c.o(-.33,.58,.45,.055,g,[1.7,.75,.9],10);c.o(0,.5,-.005,.15,q,[1.05,.75,.7],12);const g1=c.gop();g1.applyMatrix4(p.g.matrixWorld);dan(g1,id,y)}
  p.g.traverse(m=>{if(!m.isMesh||m===p.bong||m===p.mi)return;for(let a=m;a;a=a.parent)if(!a.visible)return;const g1=m.geometry.clone().applyMatrix4(m.matrixWorld);dan(g1,id,y)})
  if(viec==='dt'){const a=p.banTay(0,V(0,0,0)).add(p.banTay(1,V(0,0,0))).multiplyScalar(.5);con(vat,TM(V(a.x,a.y+.03,a.z),ry,1,-.7),q=>q.hop(.075,.15,.012,0,0,0,'#15161a'));con(sang,TM(V(a.x,a.y+.03,a.z),ry,1,-.7),q=>q.hop(.065,.135,.004,0,0,-.009,'#bcd8ff'))}
  if(viec==='uong'){const a=p.banTay(1,V(0,0,0));cocNho(vat,a.x,a.y-.05,a.z)}if(gm!==0)gheVai(ghe,x,y,z,ry,gm||'#23262c');id++}
 const dan=(g,i,y)=>{const n=g.attributes.position.count,a=new Float32Array(n*2);for(let j=0;j<n;j++){a[j*2]=i*1.7;a[j*2+1]=y}g.setAttribute('nguoi',new T.BufferAttribute(a,2));(gRieng?rieng:ds).push(g)};let gRieng=0
 const Y=YT,KEM='#d9c7a0',CAY='#6b5a40'
 const ban=(x,z,l,gm,y=Y)=>l.forEach(([a,b,v,o])=>ngoi(x+a,y,z+b,x,z,v,o,gm))
 nhe(()=>{
  ban(-1.95,-2.1,[[-.8,.1,'noi'],[.8,-.05,'cuoi'],[0,-.86,'uong'],[.05,.85,'gac']],'#23262c');ban(-4.6,-2.1,[[-.85,0,'dt'],[.85,0,'chong',{nu:1}],[-.3,-.88,'cuoi',{nu:1}],[.38,-.88,'noi',{nu:0}],[0,.86,'dt']],'#23262c')
  ban(-1.95,2.05,[[.82,.05,'cuoi',{nu:1}],[-.05,.88,'noi',{nu:1}],[0,-.86,'uong',{nu:0}]],KEM);ban(-7.9,2.05,[[-.86,0,'noi',{nu:0}],[.3,.88,'dt',{nu:1}],[-.35,.88,'cuoi',{nu:1}],[.05,-.88,'gac',{nu:0}],[.86,.1,'uong',{nu:1}]],CAY);ban(-10.4,2.05,[[-.8,.1,'chong',{nu:0}],[.8,0,'noi',{nu:1}],[0,.88,'dt',{nu:0}],[0,-.86,'cuoi',{nu:0}]],'#23262c')
  // bàn các bác lớn tuổi có điếu cày; một chỗ ghế trống dành cho mình
  const x=BAN_CAY[0],z=BAN_CAY[1],lon=(ao,toc,q={})=>({nu:0,x:{ao,toc,nhan:1,kieu:'ngan',phao:0,co:0,...q}});gRieng=1;ban(x,z,[[-.88,-.05,'gac',lon('#3f4a3a','#8d8a84',{rau:'#6a6660',mu:'luoi',mauMu:'#4a4a40'})]],CAY);gRieng=0;ban(x,z,[[.3,-.9,'cuoi',lon('#5a4a3a','#55504a')],[-.4,-.9,'uong',lon('#2f3a4a','#b9b5ac',{kinh:1})]],CAY);gheVai(ghe,x+.95,Y,z+.05,-PI/2,CAY)
  // tầng một
  ban(-3.2,-2.7,[[-.3,-.72,'noi',{nu:1}],[.3,-.72,'cuoi',{nu:1}],[0,.7,'dt',{nu:0}]],0,0);ban(-6.2,-2.7,[[.3,-.72,'uong',{nu:0}],[-.3,-.72,'chong',{nu:1}],[.27,.7,'noi',{nu:0}]],0,0)})
 // cốc, đĩa hướng dương trên bàn
 for(const[x,z,n]of[[-1.95,-2.1,4],[-4.6,-2.1,4],[-1.95,2.05,3],[-7.9,2.05,5],[-10.4,2.05,3]]){for(let i=0;i<n;i++)cocNho(vat,x+.24*Math.cos(i*2.1+x),Y+.637,z+.2*Math.sin(i*2.1+x));vat.tien([[0,.008],[.08,.008],[.11,.03]],x,Y+.637,z,'#f0ede2',10);vat.o(x,Y+.655,z,.07,'#4a4038',[1,.3,1],7)}
 // ghế nhóm mình
 {const[a,b]=BAN_MINH;for(const[x,z,r]of[[-.16,-.92,0],[.52,-.92,0],[.3,.92,PI],[1.18,0,-PI/2],[-1.3,0,PI/2]])gheVai(ghe,a+x,Y,b+z,r,x<-1?KEM:'#23262c')}
 const g=mergeGeometries(ds),m=them(g,mKhach);bac=them(mergeGeometries(rieng),mKhach);soKhach.n=id;soKhach.tg=g.index.count/3;m.onBeforeRender=()=>{gioK.value=performance.now()/1000%3600};them(mergeGeometries([ghe.gop(),vat.gop()]),mSan);them(sang.gop(),mSang,G,false)}
// điếu cày tre dựng cạnh bàn, ấm chén chè
export const dieu=(()=>{const k=new Khoi();k.ong([0,0,0],[0,.72,0],.032,.028,'#b98a3e',12);for(const y of[.03,.22,.44,.66])k.vong(.033,.005,0,y,0,'#7a5520',[PI/2,0,0],12);k.o(0,.0,0,.031,'#8a6428',[1,.3,1],10);k.vong(.026,.006,0,.72,0,'#5a3f18',[PI/2,0,0],12);k.ong([0,.17,.02],[0,.24,.075],.014,.011,'#5a3a1c',8);k.tien([[.008,0],[.017,.018],[.02,.03]],0,.235,.075,'#3a2614',8);const o=new T.Mesh(k.gop(),mSan);o.castShadow=true;G.add(o);o.dat=()=>{o.position.set(BAN_CAY[0]+.5,YT+.02,BAN_CAY[1]+.42);o.rotation.set(-.05,.4,.2);o.visible=true};o.dat();return o})()
{const k=new Khoi(),[x,z]=BAN_CAY,y=YT+.637;k.tien([[0,0],[.05,0],[.075,.04],[.07,.085],[.035,.105],[.012,.11],[.012,.125],[0,.13]],x-.05,y,z-.05,'#7a3a22',14);k.ong([x+.01,y+.05,z-.05],[x+.1,y+.095,z-.02],.012,.008,'#7a3a22',6);k.vong(.035,.007,x-.13,y+.06,z-.07,'#7a3a22',[0,.4,0],12);for(const[a,b]of[[.24,.1],[-.25,.14],[.1,-.24],[-.2,-.22]])k.tien([[0,.004],[.02,.004],[.028,.045],[.025,.045],[.018,.03],[0,.03]],x+a,y,z+b,'#f0ede2',10);k.tien([[0,.006],[.11,.006],[.13,.02]],x+.2,y,z-.16,'#e9e2cc',12);for(let i=0;i<7;i++)k.hop(.035,.012,.022,x+.2+.06*Math.cos(i),y+.02,z-.16+.06*Math.sin(i),pick(['#e8a0a8','#a8d08a','#f0e2b0']));them(k.gop(),mSan)}
// ===== hạt đèn gộp =====
{const n=HD.length,g=new T.BufferGeometry(),a=new Float32Array(n*3),c=new Float32Array(n*3),z=new Float32Array(n*2),w=new T.Color();HD.forEach(([p,r,m,nh],i)=>{a.set([p.x,p.y,p.z],i*3);w.set(m);c.set([w.r,w.g,w.b],i*3);z.set([r,nh?1+R()*30:0],i*2)});g.setAttribute('position',new T.BufferAttribute(a,3));g.setAttribute('m',new T.BufferAttribute(c,3));g.setAttribute('sz',new T.BufferAttribute(z,2))
 const u={cao:{value:400},gio:gioK,uDem},m=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:u,vertexShader:'attribute vec3 m;attribute vec2 sz;uniform float cao,gio,uDem;varying vec3 c;void main(){vec4 q=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;float l=sz.y>0.?.55+.45*sin(gio*(1.3+fract(sz.y*.37)*2.4)+sz.y*7.):1.;c=m*l*mix(.3,1.,uDem);gl_PointSize=clamp(sz.x*2.*cao*projectionMatrix[1][1]*.5/max(.4,-q.z),2.,150.);}',fragmentShader:'varying vec3 c;void main(){float r=length(gl_PointCoord*2.-1.);float g=max(0.,1.-r);gl_FragColor=vec4(c*(g*g*.55)+vec3(1.,.93,.75)*c.r*smoothstep(.3,.12,r)*1.1,1.);\n#include <colorspace_fragment>\n}'})
 const o=new T.Points(g,m);o.renderOrder=6;const s=new T.Vector2();o.onBeforeRender=r=>{r.getDrawingBufferSize(s);u.cao.value=s.y;uDem.value=laDem()?1:0};GX.add(o)}
// đèn thật của làng (đổi chỗ theo người chơi) có thêm vài nguồn quanh quán
SHOP.push(ra(-2.4,2.6,0),ra(1.4,3.1,0),ra(-6,YT+2.9,0),ra(-6,3,-7))
// phượng nhỏ trước cửa
ins('cay_phuong',TM(ra(1.9,0,3.25),2.1,[.5,.7,.5]))
