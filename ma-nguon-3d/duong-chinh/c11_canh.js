import{themXa,tachXa}from'./nguoi_nen.js'
import{mau1Xa}from'./main.js'
// Hình khối của đoạn Về chùa Gạo: đồ bày trong chính điện, hoa đăng, đuốc, lửa, dòng người, áo sư ông
import*as D from'./main.js'
import{Khoi,dungKhoi,mMin,mBong,Nguoi}from'./c3_chung.js'
import{khayMut,amChen}from'./c9_nha.js'
import{KHUNG,HX,SAN0,TX,GX,QX,CHUONG}from'./chua.js'
const{T,PI,V,pt,mau1,nguoi,limb,ball,add,mergeGeometries,rr,pick}=D,VG='#dca63c'
// mỗi lần gọi dùng số ngẫu nhiên riêng, không đụng làng
export const Y=SAN0+.02
// ===== trong chính điện: hương án, đèn nến, hoa quả, chiếu, bàn lộc =====
const binhHoa=(q,x,y,z,k,m)=>{q.tien([[0,0],[.05*k,0],[.06*k,.02*k],[.1*k,.16*k],[.1*k,.22*k],[.045*k,.32*k],[.065*k,.4*k]],x,y,z,'#eef1f2',18);q.vong(.095*k,.004*k,x,y+.2*k,z,'#2f58a0',[PI/2,0,0],18);for(let i=0;i<13;i++){const a=i*2.4,r=(.05+.045*(i%4))*k,h=(.5+.05*(i%3)+.05*(4-i%4))*k;q.ong([x,y+.36*k,z],[x+r*Math.cos(a),y+h,z+r*Math.sin(a)],.005*k,.004*k,'#4f8a3a',4);q.o(x+r*Math.cos(a),y+h+.02*k,z+r*Math.sin(a),.045*k,m[i%m.length],[1,.8,1],8)}}
const oan=(q,x,y,z,m,k=1)=>{q.tien([[0,0],[.028*k,0],[.024*k,.05*k],[.014*k,.075*k],[0,.08*k]],x,y,z,m,12);q.vong(.0265*k,.0025*k,x,y+.02*k,z,VG,[PI/2,0,0],12)}
export const chuoi=(q,x,y,z,k=1,n=8)=>{for(let i=0;i<n;i++){const a=-1.1+i*2.2/(n-1);q.day([[x+.1*k*Math.sin(a),y,z+.05*k],[x+.18*k*Math.sin(a),y+.045*k,z+.09*k],[x+.19*k*Math.sin(a),y+.13*k,z+.07*k]],.018*k,i%4?'#e2b52e':'#c9b23a',7,7)}q.o(x,y,z+.035*k,.035*k,'#6b7a30',[1.6,.6,1],8)}
export const NEN=[] // chỗ có ngọn lửa trong chính điện: [vị trí, cỡ]
export const dienTho=()=>{const g=new T.Group(),y1=SAN0+1.0+.04,y2=SAN0+1.45+.04,x1=HX-2.05,x2=HX-2.85
 g.add(dungKhoi(q=>{
 // bát hương lớn, đỉnh đồng, đôi hạc
 q.tien([[0,0],[.12,0],[.13,.03],[.19,.12],[.2,.2],[.175,.23],[.165,.2],[0,.19]],x1+.1,y1,0,'#eef0f1',28);q.vong(.192,.006,x1+.1,y1+.13,0,'#2f58a0',[PI/2,0,0],28);q.vong(.198,.006,x1+.1,y1+.19,0,'#2f58a0',[PI/2,0,0],28);for(let i=0;i<8;i++){const a=i*PI/4;q.vong(.026,.004,x1+.1+.17*Math.cos(a),y1+.09,.17*Math.sin(a),'#2f58a0',[0,PI/2-a,0],10)}for(let i=0;i<13;i++){const a=i*2.4,r=.02+.09*Math.sqrt(i/13);q.ong([x1+.1+r*Math.cos(a),y1+.18,r*Math.sin(a)],[x1+.1+r*1.35*Math.cos(a),y1+.36+.03*(i%4),r*1.35*Math.sin(a)],.0032,.0026,i%4?'#b5402f':'#8a6a3a',4)}
 for(const s of[-1,1]){// chân nến, cây nến đỏ
  for(const[x,yy,z,k]of[[x1+.1,y1,s*.62,1],[x2+.05,y2,s*1.25,1.1],[x2+.05,y2,s*2.3,1.0]]){q.tien([[0,0],[.075*k,0],[.06*k,.03],[.022*k,.06],[.03*k,.12],[.02*k,.2*k],[.062*k,.24*k],[.06*k,.255*k],[0,.25*k]],x,yy,z,VG,16);q.ong([x,yy+.25*k,z],[x,yy+.5*k,z],.03*k,.028*k,'#c8231c',12);NEN.push([V(x,yy+.5*k+.05,z),.13])}
  binhHoa(q,x1+.05,y1,s*1.35,1.25,s>0?['#ffc93a','#ffdc6a','#fff2c0']:['#e94f6a','#ffd0da','#fff3e8']);binhHoa(q,x2,y2,s*1.8,1.1,['#f7f3ea','#ffd9e2'])
  // mâm quả, tháp oản
  q.tien([[0,0],[.1,0],[.05,.05],[.06,.1],[.22,.13],[.23,.15],[0,.14]],x1+.1,y1,s*2.05,'#a3231b',24);if(s>0){chuoi(q,x1+.12,y1+.15,s*2.05,1.15);for(const[a,c]of[[0,'#ee8a22'],[1.6,'#d8402a'],[3.2,'#ee8a22'],[4.7,'#e2a52a']])q.o(x1+.1+.1*Math.cos(a),y1+.2,s*2.05+.1*Math.sin(a),.052,c,[1,.95,1],12);q.o(x1+.08,y1+.3,s*2.05,.085,'#d8c84a',[1,1.05,1],14)}else for(let j=0;j<4;j++)for(let i=0;i<Math.max(1,9-j*3);i++){const a=i/Math.max(1,9-j*3)*2*PI,r=j===3?0:.15-.05*j;oan(q,x1+.1+r*Math.cos(a),y1+.15+j*.075,s*2.05+r*Math.sin(a),['#f7c9d3','#fff6ea','#f6e08a'][(i+j)%3],1.05)}
  // đèn hoa sen, lọng nhỏ hai bên tượng
  q.ong([HX-3.7,SAN0+2.0,s*1.35],[HX-3.7,SAN0+3.35,s*1.35],.022,.018,VG,8);q.tien([[0,.2],[.05,.19],[.24,.05],[.25,0]],HX-3.7,SAN0+3.3,s*1.35,'#c8231c',20);q.vong(.25,.012,HX-3.7,SAN0+3.3,s*1.35,VG,[PI/2,0,0],24);for(let i=0;i<14;i++){const a=i/14*2*PI;q.ong([HX-3.7+.25*Math.cos(a),SAN0+3.29,s*1.35+.25*Math.sin(a)],[HX-3.7+.25*Math.cos(a),SAN0+3.12,s*1.35+.25*Math.sin(a)],.009,.005,i%2?VG:'#e2574a',4)}
  // chuông gia trì, mõ
  }
 q.tien([[0,.02],[.09,.02],[.13,.08],[.135,.15],[.125,.15],[.1,.05],[0,.04]],x1+.72,SAN0+.62,-1.75,'#c99a3e',22);q.hop(.5,.6,.5,x1+.72,SAN0+.31,-1.75,'#7b3420');q.o(x1+.72,SAN0+.72,1.75,.13,'#8a4a24',[1.15,.85,1],16);q.hop(.5,.6,.5,x1+.72,SAN0+.31,1.75,'#7b3420');q.hop(.13,.012,.14,x1+.83,SAN0+.72,1.75,'#2a150c')
 // chiếu hoa, gối quỳ
 q.hop(2.5,.014,3.4,HX+.55,Y+.012,0,'#dcc98a');for(const s of[-1,1]){q.hop(2.5,.016,.1,HX+.55,Y+.013,s*1.6,'#b8402f');q.hop(.1,.016,3.4,HX+.55+s*1.18,Y+.013,0,'#b8402f')}for(const z of[-.75,.75])q.o(HX-.1,Y+.05,z,.3,'#b3421f',[1,.22,1],20)
 // bàn lộc cạnh sư ông
 {const x=HX-.95,z=3.0,y=SAN0+.78;q.hop(.62,.05,1.15,x,y,z,'#7b3420');q.hop(.56,.1,1.05,x,y-.07,z,'#8f4a2e');for(const a of[-1,1])for(const b of[-1,1])q.hop(.05,.74,.05,x+a*.26,SAN0+.38,z+b*.5,'#6b2f1c');q.hop(.5,.008,.95,x,y+.028,z,'#c8231c');q.hop(.51,.009,.05,x,y+.0285,z,VG)}
 },mBong));return g}
export const BANLOC=V(HX-.95,SAN0+.81,3.0)
export const denTreo=()=>{const g=new T.Group(),m=new T.MeshBasicMaterial({vertexColors:true});g.add(dungKhoi(q=>{for(const[x,z]of[[HX-1.3,-1.9],[HX-1.3,1.9],[HX+3.4,-2.4],[HX+3.4,2.4],[HX+3.4,-4.6],[HX+3.4,4.6]]){const y=SAN0+3.25;q.tien([[0,-.17],[.1,-.16],[.19,-.06],[.2,0],[.19,.06],[.1,.16],[0,.17]],x,y,z,(a,b)=>new T.Color('#ff7a2a').lerp(new T.Color('#ffd98a'),Math.max(0,1-Math.abs(b-y)*7)).multiplyScalar(.95),18);q.ong([x,y+.17,z],[x,y+.8,z],.006,.006,'#3a2414',4);for(const s of[-1,1])q.ong([x,y+s*.15,z],[x,y+s*.19,z],.075,.075,'#9a6a20',12);for(let i=0;i<5;i++)q.ong([x+.02*Math.cos(i*1.3),y-.19,z+.02*Math.sin(i*1.3)],[x+.03*Math.cos(i*1.3),y-.4,z+.03*Math.sin(i*1.3)],.005,.004,'#b3281a',4)}},m,false));return g}
// ===== dép ngoài hiên =====
const motDep=(q,x,z,ry,c,q2,k=1)=>{for(const s of[-1,1]){const cs=Math.cos(ry),sn=Math.sin(ry),P=(a,b)=>[x+(a*cs+b*sn)*k,z+(-a*sn+b*cs)*k],[X,Z]=P(s*.06,0);q.o(X,.018*k,Z,.05*k,c,[.95,.3,2.5],10,[0,ry,0]);const A=P(s*.06-.045,.03),B=P(s*.06,.045),C=P(s*.06+.045,.03);q.day([[A[0],.02*k,A[1]],[B[0],.06*k,B[1]],[C[0],.02*k,C[1]]],.011*k,q2,8,5)}}
export const depHien=()=>dungKhoi(q=>{const M=[['#2b2b30','#4a4a52'],['#8a5a34','#b98a5a'],['#c23a4a','#f0c0c8'],['#3f5a8a','#dfe6ee'],['#5a4030','#2b1d14'],['#e2a83c','#fff0c8']];for(let i=0;i<13;i++){const z=(i%2?-1:1)*(3.8+(i>>1)*.3);motDep(q,HX+6.02+.32*(i%3===2?1:0),z+.05*Math.sin(i*5),PI/2+.25*Math.sin(i*7),...M[i%6],i%5===4?.7:1)}})
export const depMinh=()=>dungKhoi(q=>motDep(q,0,0,0,'#6b3f22','#c98a4a',1.05))
// ===== hoa đăng =====
export const hoaDang=(a0=8,b0=6)=>{const q=new Khoi();for(const[n,r,y,k,c,l]of[[8,.082,.028,1,'#f06a94',.6],[8,.058,.042,.85,'#ff9ab8',.35],[6,.036,.05,.68,'#ffd0dc',.15]])for(let i=0;i<n;i++){const a=(i+(k<1&&k>.8?.5:0))/n*2*PI;q.them(new T.SphereGeometry(.036*k,a0,b0).scale(.42,1.35,.85).rotateZ(-l*1.35).translate(r,y,0).rotateY(a),(x,yy)=>new T.Color(c).lerp(new T.Color('#fff2d8'),Math.max(0,Math.min(1,(yy-.03)*9))))}q.tien([[0,.0],[.1,.0],[.12,.012],[0,.016]],0,0,0,'#3f8a4a',16);q.ong([0,.015,0],[0,.075,0],.013,.012,'#fff3d8',9);return q.gop()}
export const hoaTay=()=>{const g=new T.Group();g.add(new T.Mesh(hoaDang(),mMin));const c=document.createElement('canvas');c.width=512;c.height=112;const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const m=new T.Mesh(new T.PlaneGeometry(.21,.046),new T.MeshBasicMaterial({map:t,side:2}));m.position.set(0,.012,.122);m.rotation.x=-.32;g.add(m);g.giay=m;g.ghi=s=>{const x=c.getContext('2d');x.fillStyle='#fff3d6';x.fillRect(0,0,512,112);x.strokeStyle='#d8a53c';x.lineWidth=6;x.strokeRect(6,6,500,100);x.fillStyle='#8f1d22';x.textAlign='center';x.textBaseline='middle';let f=54;do{x.font=`italic 700 ${f}px "Noto Serif",Georgia,serif`;f-=2}while(x.measureText(s).width>462&&f>14);x.fillText(s,256,59);t.needsUpdate=true;m.visible=true};return g}
// chỗ đặt hoa đăng: ba vòng quanh chân tháp, trừ lối trước tượng; xếp theo góc kể từ chỗ người chơi
export const CHOHOA=[];for(let v=0;v<3;v++){const r=4.95+v*.42,n=[34,38,42][v];for(let i=0;i<n;i++){const a=(i+v*.4)/n*2*PI,x=TX+r*Math.cos(a),z=r*Math.sin(a);if(x>QX-1.0&&Math.abs(z)<1.6)continue;if(v===0&&Math.hypot(x-(TX+3.3),z-3.72)<.24)continue;CHOHOA.push([V(x,.07,z),a])}}
export const CHOMINH=V(TX+3.3,.07,3.72)
{const g=Math.atan2(CHOMINH.z,CHOMINH.x-TX),l=a=>Math.abs(Math.atan2(Math.sin(a-g),Math.cos(a-g)));CHOHOA.sort((a,b)=>l(a[1])-l(b[1]))}
// ===== đuốc trên tay, giá cắm đuốc =====
export const duoc=()=>dungKhoi(q=>{q.ong([0,-.62,.02],[0,.1,0],.017,.021,'#7a5530',9);q.ong([0,.07,0],[0,.22,0],.034,.045,'#3a2718',12);for(let i=0;i<4;i++)q.vong(.036+.002*i,.005,0,.09+i*.035,0,'#5a4028',[PI/2,0,0],12)},mMin,false)
export const GIA=V(GX+2.6,0,-1.55),giaDuoc=()=>dungKhoi(q=>{const{x,z}=GIA;q.tien([[0,0],[.34,0],[.36,.05],[.4,.62],[.42,.66],[.38,.66],[.37,.56],[0,.54]],x,0,z,'#5a6168',20);q.vong(.385,.014,x,.3,z,'#7d868c',[PI/2,0,0],22);for(const[a,b,e]of DUOCGIA.slice(0,-1)){q.ong([x+a*.5,.5,z+b*.5],[x+a,1.28+e,z+b],.017,.021,'#7a5530',8);q.ong([x+a,1.27+e,z+b],[x+a*1.05,1.42+e,z+b*1.05],.034,.044,'#3a2718',10)}})
export const DUOCGIA=[[-.24,.12,0],[.2,.2,.06],[-.05,-.27,.03],[.27,-.1,-.05],[.02,.03,.1]] // chỗ cuối dành cho đuốc của mình
// ===== lửa: điểm sáng cháy bập bùng, dùng chung cho đuốc và nến =====
export const taoLua=(n,k)=>{const g=new T.BufferGeometry(),P=new Float32Array(n*3),Z=new Float32Array(n),a=new T.BufferAttribute(P,3).setUsage(T.DynamicDrawUsage),b=new T.BufferAttribute(Z,1).setUsage(T.DynamicDrawUsage);g.setAttribute('position',a);g.setAttribute('sz',b);const u={value:1};let m=0
 const o=new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{gio:k.gioU,tl:u},vertexShader:'attribute float sz;uniform float tl;varying float q;void main(){vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;q=fract(sin(float(gl_VertexID)*12.9898)*43758.5)*6.28;gl_PointSize=min(sz*tl/max(.2,-m.z),460.);}',fragmentShader:'uniform float gio;varying float q;void main(){vec2 p=gl_PointCoord*2.-1.;float r=length(p),l=exp(-r*r*5.)*.3*(1.-smoothstep(.7,1.,r)),y=-p.y*1.2+.12;float x=p.x*1.8+(sin(gio*9.+q*7.+y*4.)*.09+sin(gio*15.+q*3.+y*7.)*.05)*max(0.,y+.4);float h=clamp((y+.62)/1.25,0.,1.);float w=.33*sqrt(h)*pow(1.-h,.75)*1.9;float a=smoothstep(w+.02,w*.3,abs(x))*step(-.62,y)*smoothstep(.63,.35,y);vec3 c=mix(vec3(1.,.32,.04),vec3(1.,.9,.5),smoothstep(.75,-.35,y)*a);gl_FragColor=vec4(c*a*1.25+vec3(1.,.42,.1)*l*.8,1.);\n#include <colorspace_fragment>\n}'}));o.frustumCulled=false;o.renderOrder=6
 o.dau=()=>{m=0};o.them=(x,y,z,s)=>{if(m>=n||s<=0)return;P[m*3]=x;P[m*3+1]=y;P[m*3+2]=z;Z[m++]=s};o.xong=()=>{g.setDrawRange(0,m);a.needsUpdate=b.needsUpdate=true;u.value=k.ren.domElement.height/2/Math.tan(k.cam.fov*PI/360)};return o}
// ===== dòng người về chùa: đi dọc đường rồi rẽ vào cổng =====
const HD=[[-.29,.88,.08],[.33,1.3,.38]],cam2=()=>{limb('tron',V(.33,.95,.38),V(.36,2.02,.42),.028,.034,'#7a5530',6);limb('tron',V(.36,1.98,.42),V(.365,2.2,.425),.06,.075,'#3a2718',7)},cam3=()=>{limb('tron',V(.33,1.3,.38),V(.36,1.62,.62),.014,.012,'#a9814a',5);ball('tron',V(.36,1.36,.64),.15,'#e8482a',[1,.85,1],10);limb('tron',V(.36,1.5,.64),V(.36,1.62,.62),.006,.006,'#3a2414',4)}
export const taoDong=k=>{const{DT}=k,G=new T.Group(),inv=KHUNG.clone().invert(),L=(s,d)=>pt(s,d).applyMatrix4(inv)
 const F=[()=>{nguoi(0,0,0,{ao:'#6d2a2a',tay:2,hd:HD});cam2()},()=>{nguoi(0,0,0,{ao:'#2d3f66',tay:2,hd:HD});cam2()},()=>{nguoi(0,0,0,{ao:'#b03a55',dai:1,tay:2,hd:HD});cam3()},()=>nguoi(0,0,0,{ao:'#8a6a3a',toc:'#d5d2cc'}),()=>nguoi(0,0,0,{ao:'#c9803a',dai:1}),()=>nguoi(0,0,0,{ao:'#4a4f78'}),()=>{nguoi(0,0,0,{ao:'#e0a030',k:.66,tay:2,hd:HD.map(p=>[p[0],p[1],p[2]])})}]
 const duong=l=>{const P=[];for(let s=732;s>=680;s-=4)P.push(L(s,l));P.push(L(676.5,l*.8-.8),V(-4.6,0,-1.6+l*.3),V(-9,0,l*.32),V(-14,0,l*.34),V(GX,0,l*.34),V(-19,0,l>0?1.5+l:-1.5+l),V(-22.5,0,(l>0?1:-1)*(5.7+Math.abs(l)*.3)),V(-28,0,(l>0?1:-1)*(6+Math.abs(l)*.3)),V(-33,0,(l>0?1:-1)*3.4));const c=new T.CatmullRomCurve3(P,false,'catmullrom',.5);c.arcLengthDivisions=160;return{c,l:c.getLength()}}
 const DG=[-2.1,-1.2,1.2,2.1].map(duong),N=[],n=DT?34:56;for(let i=0;i<n;i++){const d=DG[i%4];N.push({d,u:(i+.5*Math.sin(i*7))/n*d.l,j:[0,4,2,5,1,3,6,0,2,4,1][i%11],v:1.05+.12*(i%4),p:i*1.7})}
 const M=F.map((f,j)=>{const a=N.filter(x=>x.j===j),g=mergeGeometries(mau1(f)),m=new T.InstancedMesh(g,k.mDi,a.length),p=new T.InstancedBufferAttribute(new Float32Array(a.length),1);p.setUsage(T.DynamicDrawUsage);g.setAttribute('pha',p);m.frustumCulled=false;G.add(m);themXa(m,mergeGeometries(mau1Xa(f)));return{a,m,p}}),X=new T.Matrix4(),Q=new T.Quaternion(),S=V(1,1,1),U=V(0,1,0),cp=V(0,0,0)
 G.buoc=(dt,lua,kc)=>{cp.copy(k.cam.position).applyMatrix4(inv);for(const{a,m,p}of M){a.forEach((e,i)=>{const L=e.d.l;e.u+=e.v*dt;if(e.u>L)e.u-=L;const t=e.u/L,P=e.d.c.getPointAt(t),H=e.d.c.getTangentAt(t),g=(P.x-cp.x)**2+(P.z-cp.z)**2,s=g<kc?0:Math.min(1,e.u*.7,(L-e.u)*.7);e.p+=dt*e.v*4.6;Q.setFromAxisAngle(U,Math.atan2(H.x,H.z));S.setScalar(s);m.setMatrixAt(i,X.compose(P,Q,S));p.setX(i,e.p);if(e.j<2&&s>.3&&g<4200){const c=H.x,z=H.z;lua.them(P.x+.365*z+.425*c,2.38*s,P.z-.365*c+.425*z,.62)}});m.count=a.length;m.instanceMatrix.needsUpdate=p.needsUpdate=true;tachXa(m,k.cam,DT)}}
 return G}
// người đứng lễ, trò chuyện trong sân: một khối tĩnh
export const nguoiSan=()=>{const h=[[-.05,1.22,.3],[.05,1.22,.3]],m=new T.Mesh(mergeGeometries(mau1(()=>{for(const[x,z,r,o]of[[-20.1,2.75,-1.9,{ao:'#7a2a55',dai:1,hd:h}],[-19.7,-2.7,-1.25,{ao:'#35507a',hd:h}],[-19.2,-3.3,-1.2,{ao:'#c9803a',dai:1,k:.93,hd:h}],[-9.5,5.2,1.9,{ao:'#8a6a3a',toc:'#d5d2cc'}],[-8.8,5.6,-2.2,{ao:'#4a4f78'}],[-8.6,4.8,-.9,{ao:'#b03a55',dai:1}],[-10.5,-6.4,.5,{ao:'#3f5a48'}],[-9.9,-6.0,-2.0,{ao:'#a8344f',dai:1}],[-12.5,7.0,.2,{ao:'#e0a030',k:.62}],[-31.2,-7.0,.4,{ao:'#35507a'}],[-30.7,-6.4,-2.4,{ao:'#c25574',dai:1}]])nguoi(x,z,r,o)})),mMin);m.castShadow=true;return m}
// ===== áo sư ông: áo nâu dài, tay thụng, vạt chéo, chuỗi hạt =====
const NAU='#6b4426',NAU2='#54331b'
export const suOng=()=>{const da='#cf9b76',p=new Nguoi({da,ao:NAU,quan:NAU2,toc:'#cd9974',may:'#cfcac2',nhan:1,khoa:0,co:'coc',vien:NAU2,giay:NAU2,k:.97}),m=(f,x)=>{const q=dungKhoi(f);(x||p.than).add(q);return q}
 m(q=>{// thân áo tới mắt cá, xoè dần, có nếp
  const g=new T.LatheGeometry([[.33,-.82],[.325,-.8],[.27,-.45],[.215,-.1],[.19,.06]].map(a=>new T.Vector2(...a)),40),P=g.attributes.position;for(let i=0;i<P.count;i++){const a=Math.atan2(P.getZ(i),P.getX(i)),f=1+.05*Math.cos(a*11)*Math.max(0,-P.getY(i)*1.3);P.setX(i,P.getX(i)*f);P.setZ(i,P.getZ(i)*f*.78)}g.computeVertexNormals();q.them(g,NAU);
  // vạt chéo, dải buộc
  q.day([[-.075,.55,.05],[-.05,.46,.105],[.03,.32,.125],[.1,.17,.12],[.14,.02,.13]],.017,NAU2,16,6);q.day([[.075,.55,.05],[.05,.46,.105],[.015,.37,.124]],.017,NAU2,10,6);q.day([[.13,.05,.135],[.15,-.05,.16],[.13,-.2,.18]],.009,NAU2,8,5)
  // chuỗi hạt
  for(let i=0;i<34;i++){const u=i/33*2-1,a=u*PI*.92,x=.115*Math.sin(a),y=.34+.2*Math.cos(a)*-1+.02;q.o(x,y,y>.5?.03+.05*(.58-y)/.08:.118+.022*(1-Math.abs(u)),.0125,'#3a1d10',[1,1,1],7)}q.o(0,.135,.148,.018,'#8a4a24',[1,1,1],8)})
 // mũ ni nâu che tai cho ấm
 {const u=dungKhoi(q=>{q.o(0,.074,-.024,.12,NAU,[1.02,.92,1.05],22);q.vong(.113,.009,0,.066,-.016,NAU2,[PI/2-.2,0,0],24);for(const s of[-1,1])q.o(s*.1,-.02,-.018,.05,NAU,[.42,1.7,1.1],12);q.o(0,-.03,-.085,.095,NAU,[1.05,1.25,.55],14)});u.position.y=.125;p.dau.add(u)}
 for(const q of p.t){const s=new Khoi();s.them(new T.CylinderGeometry(.052,.1,.27,18,1,true).scale(1,1,1.25).translate(0,-.1,0),NAU);s.vong(.1,.006,0,-.235,0,NAU2,[PI/2,0,0],20,[1,1.25,1]);const e=new T.Mesh(s.gop(),mMin);e.castShadow=true;q.b.add(e)}
 return p}
// ===== hiên chùa: chiếu, khay chè, đĩa oản chuối =====
export const hienChe=()=>dungKhoi(q=>{const x=HX+3.15,z=-4.6,y=Y+.012;q.hop(1.5,.014,2.6,x,y,z,'#dcc98a');for(const s of[-1,1])q.hop(1.5,.016,.09,x,y+.001,z+s*1.21,'#b8402f');q.hop(.44,.05,.66,x+.42,y+.03,z,'#40200f');amChen(q,x+.42,y+.056,z,'#f1ece0','#3d62a0');khayMut(q,x+.42,y+.01,z-.62,.15)
 const X=x+.42,Z=z+.68;q.tien([[0,0],[.08,0],[.06,.03],[.2,.05],[.21,.07],[0,.06]],X,y,Z,'#a3231b',22);chuoi(q,X,y+.07,Z-.05,.8,7);for(let i=0;i<6;i++){const a=i*PI/3;oan(q,X-.02+.1*Math.cos(a),y+.07,Z+.02+.1*Math.sin(a),['#f7c9d3','#fff6ea'][i%2],.95)}},mBong)
export const oanTay=()=>dungKhoi(q=>oan(q,0,-.04,0,'#f7c9d3',1.15),mBong,false),chuoiTay=()=>dungKhoi(q=>{q.day([[0,-.07,0],[.012,-.02,.01],[.008,.04,.004],[-.006,.075,0]],.017,'#e8bd34',10,8);q.o(-.008,.082,0,.007,'#5a4a20',[1,1.4,1],6)},mBong,false)
