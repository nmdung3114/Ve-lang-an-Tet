import * as D from './main.js'
const{T,PI,V,tex,mergeGeometries}=D
// RỒNG: thân dựng thẳng một lần (x ngang, y so với tâm thân, z = khoảng cách sau đầu), uốn theo đường cong ngay trong shader
export const NS=44
const sm=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)}
let hs=7;const hr=(a=0,b=1)=>{hs=(hs*16807)%2147483647;return a+(b-a)*hs/2147483647}
const UON=`uniform vec3 sp[${NS}];uniform float hb,gio;attribute float rem;`
const uon=(phang)=>`float f_=position.z/hb+1.;float k_=floor(f_+.5);int i_=int(clamp(k_,1.,${NS-2}.));float x_=f_-float(i_);
 vec3 A_=sp[i_-1],B_=sp[i_],C_=sp[i_+1];vec3 P_=A_*.5*(.5-x_)*(.5-x_)+B_*(.75-x_*x_)+C_*.5*(.5+x_)*(.5+x_);vec3 D_=-A_*(.5-x_)-2.*B_*x_+C_*(.5+x_);
 float l_=max(1e-4,length(D_.xz));vec3 t_=vec3(D_.x/l_,0.,D_.z/l_),r_=vec3(t_.z,0.,-t_.x);float m_=D_.y/l_;
 float xx=position.x;float yy=P_.y+position.y;
 ${phang?'yy=.045;':`if(rem>0.){xx*=1.+rem*.1*sin(position.z*7.+gio*3.7);xx+=rem*.05*sin(position.z*1.9-gio*3.1);yy=mix(P_.y-.17,.97+.42*(P_.y-2.12),rem)+rem*.03*sin(position.z*8.);}`}
 vec3 W_=vec3(P_.x,yy,P_.z)+r_*xx;`
const ghepVL=(m,u,phang)=>{m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);s.vertexShader=UON+'\n'+s.vertexShader;if(phang)s.vertexShader=s.vertexShader.replace('#include <begin_vertex>',uon(1)+'vec3 transformed=W_;');else s.vertexShader=s.vertexShader.replace('#include <beginnormal_vertex>',uon(0)+'vec3 objectNormal=r_*normal.x+vec3(0.,normal.y,0.)+t_*(normal.z-m_*normal.y);').replace('#include <begin_vertex>','vec3 transformed=W_;');if(!phang)s.fragmentShader=s.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n totalEmissiveRadiance*=vColor.rgb;')};m.customProgramCacheKey=()=>'rong6'+(phang?'b':'t');return m}
// ----- hoạ tiết: 0–.46 vảy quanh thân (giữa là sống lưng), .47–.53 trắng, .54–1 diềm vải từ trên xuống
const veVay=(o)=>tex(1024,512,(c,w,h)=>{c.clearRect(0,0,w,h);const W=w*.46;c.fillStyle=o.vay2;c.fillRect(0,0,w*.47,h)
 const nR=8,nC=12,dy=h/nR,dx=W*.76/nC,x0=W*.12;for(let j=-2;j<=nR+1;j++)for(let i=-1;i<=nC;i++){const x=x0+(i+.5+(j&1)*.5)*dx,y=(j+1)*dy,q=Math.abs(x/W-.5)*2,g=c.createLinearGradient(0,y,0,y-dy*1.6);g.addColorStop(0,o.vay2);g.addColorStop(.45,q<.3?o.vay3:o.vay);g.addColorStop(1,o.vien);c.fillStyle=g;c.strokeStyle=o.net;c.lineWidth=2.5;c.beginPath();c.moveTo(x-dx*.56,y);c.bezierCurveTo(x-dx*.62,y-dy*.95,x-dx*.24,y-dy*1.32,x,y-dy*1.6);c.bezierCurveTo(x+dx*.24,y-dy*1.32,x+dx*.62,y-dy*.95,x+dx*.56,y);c.fill();c.stroke();c.strokeStyle=o.vien;c.lineWidth=2;c.beginPath();c.moveTo(x,y-dy*.5);c.lineTo(x,y-dy*1.3);c.stroke()}
 // bụng khoanh
 for(const s of[0,1]){const a=s?W*.87:0;c.fillStyle=o.bung;c.fillRect(a,0,W*.13,h);for(let j=0;j<16;j++){c.fillStyle=o.bung2;c.fillRect(a,j*h/16,W*.13,h/16*.28)}c.fillStyle=o.kim;c.fillRect(s?W*.865:W*.12,0,W*.015,h)}
 c.fillStyle='#fff';c.fillRect(w*.47,0,w*.06,h)
 // diềm vải
 const a=w*.54,b=w-a;c.fillStyle=o.vai;c.fillRect(a-6,0,b*.8+6,h);const g=c.createLinearGradient(a,0,a+b*.8,0);g.addColorStop(0,'rgba(0,0,0,.28)');g.addColorStop(.3,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(255,255,255,.12)');c.fillStyle=g;c.fillRect(a,0,b*.8,h);c.fillStyle=o.kim;c.fillRect(a,0,b*.045,h)
 // mây cuộn thêu trên diềm
 for(let j=0;j<4;j++)for(let i=0;i<2;i++){const x=a+b*(.22+i*.27),y=(j+.5+i*.5)*h/4;for(const yy of[y-h,y,y+h]){c.strokeStyle=o.theu;c.lineWidth=6;c.lineCap='round';c.beginPath();for(let k=0;k<26;k++){const t=k/25*4.6*PI/2,r=5+k*1.15;c.lineTo(x+r*Math.cos(t),yy+r*Math.sin(t))}c.stroke();c.beginPath();c.moveTo(x-6,yy+34);c.quadraticCurveTo(x+26,yy+52,x-2,yy+66);c.stroke()}}
 c.fillStyle=o.vien2;c.fillRect(a+b*.66,0,b*.09,h);c.fillStyle=o.kim;c.fillRect(a+b*.645,0,b*.02,h);c.fillRect(a+b*.75,0,b*.035,h)
 for(let j=0;j<32;j++){c.fillStyle=j%2?o.tua:o.tua2;c.fillRect(a+b*.78,j*16+1.5,b*(j%2?.21:.19),12.5)}})
const veMay=o=>tex(1024,512,(c,w,h)=>{c.clearRect(0,0,w,h);const W=w*.47;c.fillStyle='#5f3f1a';c.fillRect(0,0,W,h);const P=['#b98238','#cf9a4a','#a8722d','#dcae62','#c48d3f'];const n=14,m=16,a=W/n,b=h/m;for(let i=0;i<n;i++)for(let j=0;j<m;j++){const k=(i+j)%2,x=i*a,y=j*b,g=k?c.createLinearGradient(x,y,x+a,y):c.createLinearGradient(x,y,x,y+b);const q=P[(i*7+j*3)%5];g.addColorStop(0,'#6e4a1f');g.addColorStop(.25,q);g.addColorStop(.6,q);g.addColorStop(1,'#6e4a1f');c.fillStyle=g;if(k)c.fillRect(x+1.5,y-b*.16,a-3,b*1.32);else c.fillRect(x-a*.16,y+1.5,a*1.32,b-3)}
 for(let j=0;j<4;j++){c.fillStyle='#4d3214';c.fillRect(0,j*h/4,W,h/42);c.fillStyle='#e8c27c';c.fillRect(0,j*h/4+3,W,h/140)}
 c.fillStyle='#fff';c.fillRect(w*.47,0,w*.06,h)
 const x0=w*.54,L=w-x0;c.fillStyle='#4a5522';c.fillRect(x0-6,0,L*.5,h);const Q=['#7f8d38','#96a24a','#6b7a2c','#b3a553','#8a9440','#c2ad62'];for(let r=0;r<2;r++)for(let j=-1;j<22;j++){const y=(j+r*.5)*h/21,l=L*(r?.97:.8)*(.88+.12*Math.sin(j*2.4+r)),d=h/21*.64;for(const e of[0,h]){c.fillStyle=Q[(j+7+r*2)%6];c.beginPath();c.moveTo(x0-4,y+e-d);c.lineTo(x0+l*.7,y+e-d*.8);c.lineTo(x0+l,y+e);c.lineTo(x0+l*.7,y+e+d*.8);c.lineTo(x0-4,y+e+d);c.fill();c.strokeStyle='rgba(50,56,18,.6)';c.lineWidth=2;c.beginPath();c.moveTo(x0,y+e);c.lineTo(x0+l,y+e);c.stroke()}}
 c.fillStyle='#8a5a24';c.fillRect(x0-6,0,L*.05,h);c.fillRect(x0+L*.42,0,L*.03,h)})
// ----- thân: ống, vây lưng, diềm phủ, đuôi
const thanRong=(L,o,DT)=>{const p=[],n=[],u=[],c=[],e=[],W=new T.Color(1,1,1),ro=.39,r=q=>ro*(.8+.2*sm(0,2.5,q))*(1-.8*sm(L*.72,L,q));const dinh=(P,N,U,C,E=0)=>{p.push(...P);n.push(...N);u.push(...U);c.push(C.r,C.g,C.b);e.push(E)},tg=(a,b,q)=>{dinh(...a);dinh(...b);dinh(...q)},tu=(a,b,q,d)=>{tg(a,b,q);tg(a,q,d)}
 const nz=Math.round(L/(DT?.3:.2)),na=DT?12:18;const O=(i,j)=>{const q=i*L/nz,a=j/na*2*PI,x=-Math.sin(a),y=-Math.cos(a),R=r(q);return[[x*R,y*R*1.02,q],[x,y,0],[.002+.456*j/na,q/1.5],W]};for(let i=0;i<nz;i++)for(let j=0;j<na;j++)tu(O(i,j),O(i+1,j),O(i+1,j+1),O(i,j+1))
 const mc=x=>new T.Color(x),VN=(A,B,Q)=>{const a=new T.Vector3(...B).sub(new T.Vector3(...A)).cross(new T.Vector3(...Q).sub(new T.Vector3(...A))).normalize();return a.toArray()},la=(A,B,Q,ca,cb)=>{const N=VN(A,B,Q);tg([A,N,[.5,.5],ca],[B,N,[.5,.5],ca],[Q,N,[.5,.5],cb])}
 // vây lưng: ngọn lửa cong về sau, giữa cao, hai bên thấp xoè
 const v1=mc(o.vay_a),v2=mc(o.vay_b),v3=mc(o.vay_c),b=o.la?.46:.36;for(let q=.55,i=0;q<L-.5;q+=b,i++){const R=r(q),k=(.6+.4*Math.sin(Math.min(1,q/6)*PI/2))*(1-.55*sm(L*.7,L,q))*(o.la?1.25:1),h=.36*k*(i%2?1:.82);const A=[0,R*.96,q-.03],B=[0,R*.96,q+b*1.05],M=[0,R+h*.6,q+b*.72],K=[0,R+h*.5,q+b*1.05],Z=[0,R+h*1.12,q+b*1.55];la(A,B,M,v1,v2);la(B,K,M,v1,v2);la(M,K,Z,v2,v3);for(const s of[-1,1])for(const[g,f]of o.la?[[.62,1],[1.1,.8]]:[[.55,.62]]){const x=s*Math.sin(g),y=Math.cos(g),q2=q+b*.5,X=R*.97,l=h*f;la([x*X,y*X,q2-.02],[x*X,y*X,q2+b*.8],[x*(X+l*.8),y*(X+l*.8),q2+b*1.35],i%2?v1:v2,v3)}}
 // chùm tua nơi thân giáp diềm
 const nt=Math.round(L/(DT?.6:.45));for(let i=1;i<nt;i++){const q=i*L/nt,R=r(q)+.012,s2=.05*(1-.6*sm(L*.75,L,q));for(const s of[-1,1]){const P=[[s*(R+s2*.7),-.15,q],[s*R,-.15+s2*1.3,q],[s*R,-.15,q-s2*1.3],[s*R,-.15-s2*1.5,q],[s*R,-.15,q+s2*1.3]],m=i%2?v1:v3;for(let j=1;j<5;j++)la(P[0],s>0?P[j]:P[j%4+1],s>0?P[j%4+1]:P[j],m,m)}}
 // diềm vải phủ hai bên, khép ở trước và ở đuôi
 const w0=q=>.41*Math.pow(sm(-.05,1,(L-q)/2),.6)+.015,D2=[],bw=DT?.32:.22;for(let i=0;i<=8;i++){const a=i/8*PI/2;D2.push([.41*Math.sin(a)*.98,-.12-.34*Math.cos(a)])}for(let q=.15;q<L;q+=bw)D2.push([w0(q),q]);D2.push([.02,L]);let dai=0;const H=DT?3:4;for(let i=0;i<D2.length-1;i++){const[x1,z1]=D2[i],[x2,z2]=D2[i+1],l=Math.hypot(x2-x1,z2-z1),nx=(z2-z1)/l,nz2=-(x2-x1)/l;for(const s of[-1,1])for(let j=0;j<H;j++){const f=(x,z,v,d)=>{const y=v?1:0;return[[s*x*(1-.06*(1-v)),0,z],[s*nx,.12,nz2],[.54+.458*v,d/1.5],W,Math.max(.001,v*(1-.72*sm(L-1.5,L,z)))]},a=f(x1,z1,j/H,dai),b2=f(x2,z2,j/H,dai+l),q=f(x2,z2,(j+1)/H,dai+l),d=f(x1,z1,(j+1)/H,dai);if(s>0)tu(a,b2,q,d);else tu(a,d,q,b2)}dai+=l}
 // chóp đuôi: ngọn lửa nhiều cánh
 for(const[g,k,m1,m2]of[[0,1.5,v1,v3],[.5,1.25,v2,v3],[-.5,1.25,v2,v3],[.95,.95,v1,v2],[-.95,.95,v1,v2]])for(const n2 of[0,1]){const w=.13,dy=Math.sin(g),dz=Math.cos(g),q=L-.45,R=(y,z,x=0)=>n2?[y,x,z]:[x,y,z];if(n2&&!g)continue;const e2=n2?.7:1,A=R(-w*dz,q+w*dy),B=R(w*dz,q-w*dy),M=R(dy*k*.5*e2+w*.9*Math.sign(g||1),q+dz*k*.5),Z=R(dy*k*e2,Math.min(L+1.1,q+dz*k));la(A,B,M,m1,m2);la(A,M,Z,m1,m2)}
 const G=new T.BufferGeometry();for(const[k,a,s]of[['position',p,3],['normal',n,3],['uv',u,2],['color',c,3],['rem',e,1]])G.setAttribute(k,new T.Float32BufferAttribute(a,s));return G}
const bongRong=L=>{const p=[],c=[],e=[],I=[],n=Math.round(L/.6);for(let i=0;i<=n;i++){const q=i*L/n,w=.72*(1-.8*sm(L*.85,L,q));[-1,-.45,.45,1].forEach((x,j)=>{p.push(x*w,0,q);c.push(0,0,0,j%3?.4*Math.min(1,i/1.5,(n-i)/2):0);e.push(0)});if(i<n)for(let j=0;j<3;j++){const a=i*4+j;I.push(a,a+4,a+1,a+1,a+4,a+5)}}const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(p,3));G.setAttribute('color',new T.Float32BufferAttribute(c,4));G.setAttribute('rem',new T.Float32BufferAttribute(e,1));G.setIndex(I);return G}
// ----- bộ khối bề mặt mịn cho đầu rồng
const bo=()=>{const g=[],t=(q,m)=>{q=q.index?q.toNonIndexed():q;q.deleteAttribute('uv');const n=q.attributes.position.count,a=new Float32Array(n*3),k=new T.Color(m);for(let i=0;i<n;i++)a.set([k.r,k.g,k.b],i*3);q.setAttribute('color',new T.BufferAttribute(a,3));g.push(q);return q},E=new T.Euler(),X=new T.Matrix4(),Q=new T.Quaternion()
 return{g,t,cau:(x,y,z,a,b,c,m,rx=0,rz=0,n=14)=>t(new T.SphereGeometry(1,n,Math.max(5,n*.7|0)).applyMatrix4(X.compose(V(x,y,z),Q.setFromEuler(E.set(rx,0,rz)),V(a,b,c))),m),
 thanh:(A,B,r1,r2,m,n=7)=>{const d=B.clone().sub(A);t(new T.CylinderGeometry(r2,r1,d.length(),n,1).applyMatrix4(X.compose(A.clone().add(B).multiplyScalar(.5),Q.setFromUnitVectors(V(0,1,0),d.normalize()),V(1,1,1))),m)},
 ong(P,r1,r2,m,n=14,k=6){const c=new T.CatmullRomCurve3(P);for(let i=0;i<n;i++)this.thanh(c.getPoint(i/n),c.getPoint((i+1)/n),r1+(r2-r1)*i/n,r1+(r2-r1)*(i+1)/n,m,k)},
 // ngọn lửa / lá dẹt, có gân giữa nổi, hai màu
 lua(A,B,w,m1,m2,cong=V(0,.08,0),n=V(0,1,0)){const d=B.clone().sub(A),s=d.clone().cross(n).normalize().multiplyScalar(w),h=s.clone().cross(d).normalize().multiplyScalar(w*.45),M=A.clone().lerp(B,.42).add(cong),p=[A.clone().addScaledVector(s,-.45),A.clone().addScaledVector(s,.45),M.clone().sub(s),M.clone().add(s),B],a=new T.Color(m1),b=new T.Color(m2),q=[],c=[],o=A.clone().add(h),k=M.clone().add(h),T3=(...l)=>l.forEach(([v,x])=>{q.push(v.x,v.y,v.z);c.push(x.r,x.g,x.b)});T3([p[0],a],[o,a],[k,b],[p[0],a],[k,b],[p[2],a]);T3([o,a],[p[1],a],[p[3],a],[o,a],[p[3],a],[k,b]);T3([p[2],a],[k,b],[p[4],b],[k,b],[p[3],a],[p[4],b]);const e=new T.BufferGeometry();e.setAttribute('position',new T.Float32BufferAttribute(q,3));e.setAttribute('color',new T.Float32BufferAttribute(c,3));e.computeVertexNormals();g.push(e)}}}
const xuat=b=>{const g=mergeGeometries(b.g);g.computeBoundingSphere();return g}
// đầu rồng vải: gốc toạ độ ở cổ, mặt nhìn +z
const dauVai=o=>{const b=bo(),h=bo(),{a,a2,do:d,kim,lua1,lua2,lua3,sung}=o
 b.cau(0,.08,.2,.36,.33,.38,a);b.cau(0,.24,.3,.27,.2,.32,a2);b.cau(0,.06,.66,.255,.165,.42,a);b.cau(0,.15,.7,.12,.12,.36,a2);b.cau(0,.12,.99,.21,.14,.14,a)
 for(const s of[-1,1]){b.cau(s*.115,.17,1.07,.095,.085,.09,a2);b.cau(s*.12,.18,1.135,.048,.042,.045,'#5c0f0c');b.cau(s*.3,-.02,.28,.15,.17,.22,a);b.cau(s*.34,-.1,.4,.085,.085,.1,d)
  // má xoắn, môi trên
  b.ong([V(s*.27,-.03,.42),V(s*.29,-.05,.72),V(s*.2,-.02,1.02),V(s*.05,.0,1.12)],.04,.035,d,DT2?7:12,6)
  // mắt lồi, viền, mí
  b.cau(s*.2,.33,.44,.145,.145,.135,'#ffffff');b.cau(s*.222,.335,.535,.078,.082,.055,'#0c0a0a');b.cau(s*.205,.37,.585,.022,.022,.014,'#ffffff');b.t(new T.TorusGeometry(.142,.03,6,18).rotateY(s*.18).translate(s*.205,.33,.47),kim);b.cau(s*.2,.462,.42,.17,.062,.17,d,.12,s*-.3)
  // mày lửa
  for(let i=0;i<5;i++)b.lua(V(s*(.13+i*.045),.44-i*.012,.4-i*.03),V(s*(.2+i*.11),.75-i*.06,.18-i*.07),.05,lua2,lua3)
  // sừng hươu ba nhánh
  const S=[V(s*.13,.38,.12),V(s*.2,.66,-.05),V(s*.28,.9,-.26),V(s*.3,1.1,-.58)];b.ong(S,.062,.018,sung,12,7);b.ong([V(s*.19,.62,-.02),V(s*.33,.8,.02),V(s*.42,.98,-.04)],.04,.01,sung,6,6);b.ong([V(s*.27,.87,-.22),V(s*.41,1.0,-.28),V(s*.5,1.16,-.4)],.034,.008,sung,6,6);b.t(new T.TorusGeometry(.07,.026,6,12).rotateX(1.1).translate(s*.135,.4,.11),kim)
  // tai
  b.lua(V(s*.32,.2,.1),V(s*.68,.42,-.16),.13,a,lua1,V(s*.02,.05,.03),V(0,.5,.8));b.lua(V(s*.33,.2,.12),V(s*.58,.36,-.06),.07,d,lua3,V(s*.02,.05,.05),V(0,.5,.8))
  // ria dài
  b.ong([V(s*.17,.08,1.05),V(s*.42,.2,1.22),V(s*.66,.12,1.05),V(s*.82,-.14,.86),V(s*.9,-.12,.62)],.02,.004,lua2,DT2?12:16,5)
  // râu má
  for(let i=0;i<4;i++)b.lua(V(s*.33,-.08-i*.04,.3-i*.09),V(s*(.52+.03*i),-.3-i*.07,.12-i*.12),.06,i%2?lua1:lua2,lua3,V(s*.04,0,0),V(0,0,1))}
 // răng trên, nanh
 for(let i=0;i<9;i++){const t=(i-4)/4,x=.2*Math.sin(t*1.35),z=.72+.36*Math.cos(t*1.35)-.05;b.thanh(V(x,-.03,z),V(x,-.13,z),.024,.004,'#fffdf2',5)}for(const s of[-1,1]){b.thanh(V(s*.17,-.03,.9),V(s*.18,-.23,.94),.034,.004,'#fffdf2',6);for(let i=0;i<3;i++)b.thanh(V(s*.235,-.05,.72-i*.1),V(s*.235,-.13,.72-i*.1),.026,.004,'#fffdf2',5)}
 b.cau(0,-.06,.6,.2,.06,.36,'#8d1512')
 // ngọc trên trán, hoa văn sống mũi
 b.cau(0,.47,.43,.075,.075,.075,'#e8261c');b.t(new T.TorusGeometry(.082,.022,6,16).rotateX(-.5).translate(0,.465,.425),kim);for(let i=0;i<4;i++)b.cau(0,.27-i*.025,.72+i*.075,.05-.006*i,.03,.04,kim)
 // lông gáy phủ kín phía sau đầu
 for(let j=0;j<4;j++)for(let i=0;i<13;i++){const t=.1-j*.27,s=Math.sqrt(1-t*t),g=-.5+(PI+1)*(i+(j%2)*.5)/12.5,x=Math.cos(g),y=Math.sin(g);b.lua(V(x*.37*s,.08+y*.35*s,.2+t*.38),V(x*(.33-j*.012),.05+y*(.33-j*.012),-.2-j*.13),.1,j%2?lua2:lua1,lua3,V(x*.07,y*.07,0),V(x,y,.3))}
 // bờm ba lớp quanh cổ
 const N=[17,15,15,13];for(let l=0;l<4;l++)for(let i=0;i<N[l];i++){const g=-.62+(PI+1.24)*i/(N[l]-1),x=Math.cos(g),y=Math.sin(g),r=.33+l*.02,k=[.92,1.12,1.18,1][l]*(1+.12*Math.sin(i*2.3)),z=.02-l*.16;b.lua(V(x*r,.06+y*r,z),V(x*(r+.27*k),.08+y*(r+.27*k),z-.36*k),.085,[lua1,lua2,lua1,lua2][l],[lua3,lua3,lua2,lua3][l],V(x*.05,y*.05,0),V(x,y,.4))}
 // hàm dưới, lưỡi, răng dưới, chòm râu (khối riêng để há ngậm)
 h.cau(0,-.03,.3,.215,.075,.36,a);h.cau(0,.015,.3,.18,.05,.32,'#9c1713');h.cau(0,-.02,.62,.13,.07,.09,a);h.ong([V(0,.03,.2),V(0,.1,.44),V(0,.08,.66),V(0,-.01,.8)],.07,.028,'#f0483c',8,6);for(let i=0;i<9;i++){const t=(i-4)/4,x=.17*Math.sin(t*1.4),z=.36+.29*Math.cos(t*1.4);h.thanh(V(x,.02,z),V(x,.11,z+.01),.022,.004,'#fffdf2',5)}for(const s of[-1,1])h.thanh(V(s*.13,.02,.58),V(s*.14,.17,.6),.028,.004,'#fffdf2',6)
 for(let i=0;i<11;i++){const x=-.18+i*.036;h.lua(V(x,-.07,.5-Math.abs(i-5)*.045),V(x*1.5,-.42+Math.abs(i-5)*.035,.42-Math.abs(i-5)*.03),.045,i%2?lua2:lua1,lua3,V(0,0,.05),V(0,0,1))}
 return[xuat(b),xuat(h),[0,-.12,.3]]}
let DT2=false
// đầu rồng mây: khung tre ốp tàu dừa xếp lớp, sừng lá mây, mắt đèn pin
const dauMay=()=>{const b=bo(),h=bo(),LA=['#7f8d38','#96a24a','#6b7a2c','#a99a48','#59682a','#b9a75a'],tre='#c79a4e',may='#b98238';let q=0;const m=()=>LA[(q+=5)%6]
 b.cau(0,.08,.1,.33,.31,.46,'#55602a');b.cau(0,.07,.66,.21,.13,.42,'#55602a');b.cau(0,-.05,.62,.19,.05,.38,'#6e2a18')
 // lá xếp vảy: từ mũi về gáy, lớp trước đè lớp sau
 const op=(cx,cy,cz,a,c,e,z0,z1,nz,na,l)=>{for(let j=nz;j>=0;j--){const t=z0+(z1-z0)*j/nz,s=Math.sqrt(Math.max(.04,1-t*t));for(let i=0;i<na;i++){const g=-.35+(PI+.7)*(i+(j%2)*.5)/(na-.5),x=Math.cos(g),y=Math.sin(g),P=V(cx+x*a*s*1.02,cy+y*c*s*1.02,cz+t*e);b.lua(P,V(cx+x*(a*s+.075),cy+y*(c*s+.075),cz+t*e-l),.062,m(),LA[3],V(x*.03,y*.03,0),V(x,y,.25))}}}
 op(0,.08,.1,.35,.33,.48,-.75,.85,5,DT2?11:14,.3);op(0,.07,.68,.23,.15,.42,-.3,.96,4,DT2?8:10,.22)
 // nan tre lộ: vành miệng, sống mũi
 b.t(new T.TorusGeometry(.25,.022,6,20,PI).rotateX(PI/2).scale(1,1,1.7).translate(0,-.03,.68),tre);b.ong([V(0,.44,.2),V(0,.33,.6),V(0,.22,1.0),V(0,.05,1.12)],.024,.018,tre,8,5)
 for(const s of[-1,1]){b.cau(s*.1,.14,1.05,.065,.06,.06,tre);b.cau(s*.105,.15,1.1,.034,.03,.03,'#2c2310')
  // đèn pin làm mắt: thân kim loại, vành
  b.thanh(V(s*.19,.32,.24),V(s*.215,.33,.5),.07,.085,'#5a6068',12);b.t(new T.TorusGeometry(.095,.022,6,16).rotateY(s*.09).translate(s*.215,.33,.5),'#c9ced4');for(let i=0;i<5;i++)b.lua(V(s*(.1+i*.05),.41,.42-i*.03),V(s*(.16+i*.11),.68-i*.05,.2-i*.06),.045,LA[i%3],LA[5])
  // sừng: thân mây cong, lá mây hai bên
  const S=[V(s*.14,.36,.06),V(s*.24,.7,-.12),V(s*.34,.98,-.4),V(s*.34,1.22,-.78)];b.ong(S,.045,.014,may,12,6);const c=new T.CatmullRomCurve3(S);for(let i=1;i<11;i++){const P=c.getPoint(i/11),t=c.getTangent(i/11);for(const e of[-1,1])b.lua(P,P.clone().addScaledVector(t,.2).add(V(e*.17,.05,.05)),.026,LA[i%3],LA[5],V(0,.02,0))}
  b.lua(V(s*.3,.18,.08),V(s*.72,.4,-.2),.12,LA[1],LA[5],V(0,.05,0),V(0,.5,.8));b.ong([V(s*.15,.05,1.08),V(s*.42,.16,1.2),V(s*.7,.02,1.0),V(s*.8,-.3,.8)],.018,.006,may,10,4)}
 for(let i=0;i<9;i++){const t=(i-4)/4,x=.18*Math.sin(t*1.35),z=.7+.36*Math.cos(t*1.35)-.04;b.thanh(V(x,-.05,z),V(x,-.15,z),.02,.004,'#efe0b4',4)}
 // bờm lá dừa xoè
 for(let l=0;l<3;l++)for(let i=0;i<19;i++){const g=-.7+(PI+1.4)*(i+(l%2)*.5)/18,x=Math.cos(g),y=Math.sin(g),k=(.85+.2*l)*(1+.18*Math.sin(i*2.7+l)),z=-.02-l*.16;b.lua(V(x*.32,.06+y*.32,z),V(x*(.33+.34*k),.08+y*(.33+.34*k),z-.4*k),.05,LA[(i+l)%5],i%3?LA[3]:LA[5],V(x*.06,y*.06,0),V(x,y,.4))}
 h.cau(0,-.03,.3,.19,.05,.34,'#55602a');h.cau(0,.012,.3,.16,.035,.3,'#6e2a18');h.t(new T.TorusGeometry(.2,.02,6,18,PI).rotateX(PI/2).scale(1,1,1.7).translate(0,0,.28),tre);h.ong([V(0,.02,.2),V(0,.08,.5),V(0,.03,.78)],.045,.018,'#b8402a',6,5);for(let i=0;i<13;i++){const x=-.2+i*.033;h.lua(V(x,-.05,.52-Math.abs(i-6)*.04),V(x*1.6,-.5+Math.abs(i-6)*.035,.4),.036,LA[i%5],LA[5],V(0,0,.05),V(0,0,1))}
 return[xuat(b),xuat(h),[0,-.12,.3]]}
export const KIEU={
vang:{vay:'#f3b51c',vay2:'#c8790c',vay3:'#ffcf3f',vien:'#ffeb9a',net:'#9c5406',bung:'#fff1bd',bung2:'#e2452a',kim:'#ffd23f',vai:'#eda812',theu:'#c9201a',vien2:'#d3231c',tua:'#ffd84a',tua2:'#d9341f',vay_a:'#d81f16',vay_b:'#ff7a1c',vay_c:'#ffe45a',dau:{a:'#f2b01a',a2:'#ffcb3a',do:'#d3221a',kim:'#ffe07a',lua1:'#d81f16',lua2:'#ff8a1e',lua3:'#ffec8a',sung:'#fff3cf'}},
xanh:{vay:'#1f9d57',vay2:'#0c5f36',vay3:'#3cc077',vien:'#c9f2a6',net:'#07432a',bung:'#fdf3c4',bung2:'#e9a81c',kim:'#ffd23f',vai:'#168a4a',theu:'#ffd84a',vien2:'#ffc62e',tua:'#ffd84a',tua2:'#0f7a42',vay_a:'#f0a814',vay_b:'#ffd23a',vay_c:'#fff6c8',dau:{a:'#1c9a54',a2:'#35ba70',do:'#d3221a',kim:'#ffdc5c',lua1:'#0e7d44',lua2:'#ffc528',lua3:'#fff4b8',sung:'#ffe9a8'}},
may:{la:1,vay_a:'#59682a',vay_b:'#96a24a',vay_c:'#cdbb70'}}
export const taoRong=(k,L,nhom)=>{const o=KIEU[k],DT=DT2=k!==undefined&&!!taoRong.DT,sp=Array.from({length:NS},()=>V(0,2,0)),hb=(L+1.7)/(NS-3),u={sp:{value:sp},hb:{value:hb},gio:taoRong.gio},map=o.la?veMay(o):veVay(o)
 const than=new T.Mesh(thanRong(L,o,DT),ghepVL(new T.MeshStandardMaterial({map,vertexColors:true,side:2,roughness:o.la?.8:.55,alphaTest:.45,emissive:0xffffff,emissiveMap:map,emissiveIntensity:o.la?.1:.24}),u)),bong=new T.Mesh(bongRong(L),ghepVL(new T.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3}),u,1));for(const m of[than,bong]){m.frustumCulled=false;m.matrixAutoUpdate=false;nhom.add(m)}than.receiveShadow=true;bong.renderOrder=2
 const[g1,g2,kh]=o.la?dauMay():dauVai(o.dau),mt=new T.MeshStandardMaterial({vertexColors:true,side:2,roughness:o.la?.8:.42}),dau=new T.Group(),ham=new T.Mesh(g2,mt);dau.add(new T.Mesh(g1,mt),ham);ham.position.set(...kh);dau.scale.setScalar(1.22);nhom.add(dau)
 let pin=null;if(o.la){const t=tex(64,64,c=>{const g=c.createRadialGradient(32,32,1,32,32,31);g.addColorStop(0,'rgba(255,255,240,1)');g.addColorStop(.22,'rgba(255,248,205,.8)');g.addColorStop(1,'rgba(255,240,170,0)');c.fillStyle=g;c.fillRect(0,0,64,64)}),m=new T.MeshBasicMaterial({color:0xfffbe0,toneMapped:false}),sm2=new T.SpriteMaterial({map:t,transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false});for(const s of[-1,1]){const c=new T.Mesh(new T.SphereGeometry(.078,12,8).scale(1,1,.5).translate(s*.22,.33,.51),m),q=new T.Sprite(sm2);q.position.set(s*.225,.33,.6);q.scale.setScalar(.52);dau.add(c,q)}pin=1}
 return{k,L,sp,hb,than,bong,dau,ham,hien(x){than.visible=bong.visible=dau.visible=x}}}
