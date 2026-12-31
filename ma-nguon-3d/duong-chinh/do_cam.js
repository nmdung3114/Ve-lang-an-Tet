// Đồ cầm tay: mỗi món là một nhóm lưới, gốc đặt ở lòng bàn tay, +z là hướng mặt người, y lên.
import * as T from 'three'
import{Gom,dam,pha,mauCua}from'./hinh_nguoi.js'
const PI=Math.PI,V=(x,y,z)=>new T.Vector3(x,y,z)
const vai=new T.MeshStandardMaterial({vertexColors:true,roughness:.8,side:2}),bong=new T.MeshStandardMaterial({vertexColors:true,roughness:.28,metalness:.25,side:2}),phat=new T.MeshBasicMaterial({vertexColors:true,side:2})
const luoi=(f,m=vai)=>{const g=new Gom();f(g);const q=new T.Mesh(g.khuon(),m);q.castShadow=m!==phat;return q}
// khối tròn xoay quanh trục y: P=[[bán kính,cao],...]
const tien=(g,P,c,n=14,o={})=>g.vanh(P.map(([r,y])=>({c:[0,y,0],a:r,b:r,b2:r})),n,c,{day:false,nap:false,...o})

// tư thế tay cho từng món. ba: chỗ bàn tay phải tính từ gốc thân (người thứ ba); mot: chỗ bàn tay tính từ mắt (người thứ nhất); xoay, xoay1: góc món đồ
export const CAM={
  thuoc:{ten:'Bao thuốc lá',ba:[-.13,.17,.3],mot:[-.15,-.17,.42],nam:.62,xoay:[-.5,.25,.1],xoay1:[-.55,.2,.05]},
  bat_lua:{ten:'Bật lửa',ba:[-.13,.19,.3],mot:[-.15,-.16,.42],nam:.8,xoay:[0,.2,0],xoay1:[0,.2,0]},
  dieu_cay:{ten:'Điếu cày',ba:[-.15,.08,.27],mot:[-.17,-.17,.48],nam:.72,xoay:[-.2,0,0],xoay1:[-.35,0,.12]},
  den_pin:{ten:'Đèn pin',ba:[-.2,.1,.3],mot:[-.2,-.19,.46],nam:.85,xoay:[.06,.05,0],xoay1:[-.03,.1,0]},
  o:{ten:'Ô',ba:[-.13,.17,.22],mot:[-.23,-.2,.42],nam:.95,xoay:[-.06,0,-.06],xoay1:[-.12,0,-.1]},
  bong_bay:{ten:'Bóng bay',ba:[-.19,.16,.26],mot:[-.23,-.2,.5],nam:.95,xoay:[0,0,0],xoay1:[0,0,0]},
  phao_bong:{ten:'Que pháo bông',ba:[-.2,.24,.36],mot:[-.17,-.17,.5],nam:.8,xoay:[.75,-.1,0],xoay1:[.62,.2,0]},
  dien_thoai:{ten:'Điện thoại',ba:[-.08,.25,.3],mot:[-.12,-.14,.4],nam:.55,xoay:[-.55,.15,0],xoay1:[-.38,.12,.03],lech:[0,.04,.0],nhin:.38},
  tui_qua:{ten:'Túi quà Tết',ba:[-.235,-.1,.05],mot:[-.24,-.2,.5],nam:1,xoay:[0,.25,0],xoay1:[0,.5,0]},
  canh_dao:{ten:'Cành đào',ba:[-.15,.15,.24],mot:[-.23,-.24,.52],nam:.9,xoay:[-.35,.3,.12],xoay1:[.12,.2,-.02]},
  may_anh:{ten:'Máy ảnh',ba:[-.1,.2,.31],mot:[-.13,-.15,.42],nam:.7,xoay:[-.1,.12,0],xoay1:[-.05,.16,.02],lech:[.05,.03,.02]}, // quà đủ sổ kỷ niệm (tự thêm)
  coc_nuoc:{ten:'Cốc nước chè',ba:[-.12,.2,.3],mot:[-.15,-.17,.44],nam:.62,xoay:[0,0,0],xoay1:[0,0,0]}}
export const THU_TU=['thuoc','bat_lua','dieu_cay','den_pin','o','bong_bay','phao_bong','dien_thoai','tui_qua','canh_dao','coc_nuoc','may_anh']

// điếu thuốc: đầu lọc ở gốc, thân chạy theo +z, còn: phần chưa cháy 0..1
export const dungDieuThuoc=()=>{
  const n=new T.Group(),than=luoi(g=>g.day([[0,0,0],[0,0,.05]],.0039,'#f4f1ea',2,10)),loc=luoi(g=>{g.day([[0,0,-.024],[0,0,.001]],.00405,'#c98f4e',2,10);g.day([[0,0,-.0005],[0,0,.0015]],.0042,'#b87f3e',1,10)})
  const tan=luoi(g=>g.day([[0,0,0],[.0003,.0002,.011]],t=>.0038-.0012*t,(p,i)=>i%2?'#8f8b86':'#b9b5af',4,8)),than2=new T.Mesh(new T.SphereGeometry(.0041,10,8),new T.MeshBasicMaterial({color:'#ff5a1e'}))
  n.add(than,loc,tan,than2);n.dau=V(0,0,.05)
  // còn: chiều dài còn lại; do_: độ đỏ đầu thuốc; t: độ dài tàn; chay: đã châm chưa
  n.chinh=(con,do_,t,chay)=>{const L=.05*con;than.scale.z=con;n.dau.set(0,0,L);than2.position.z=L+.0005;than2.visible=tan.visible=!!chay;than2.material.color.setRGB(1.1+2.4*do_,.22+.9*do_*do_,.05+.12*do_*do_);tan.position.z=L+.001;tan.scale.z=.15+t}
  n.chinh(1,0,0,false);return n
}
// ngọn lửa bật lửa: hai lớp hình giọt, lay theo gió
const dungLua=()=>{const n=new T.Group(),lop=(r,h,c,a)=>{const m=new T.Mesh(new T.LatheGeometry([[0,0],[.6,.1],[1,.3],[.8,.52],[.42,.76],[0,1]].map(([x,y])=>new T.Vector2(x*r,y*h)),12),new T.MeshBasicMaterial({color:c,transparent:true,opacity:a,blending:T.AdditiveBlending,depthWrite:false}));m.renderOrder=6;n.add(m);return m}
  lop(.0062,.036,new T.Color(1.5,.62,.12),.75);lop(.0036,.021,new T.Color(1.6,1.25,.6),.9);lop(.0052,.009,new T.Color(.15,.35,1.2),.6)
  n.visible=false;n.chay=t=>{n.scale.set(1+.08*Math.sin(t*31),1+.16*Math.sin(t*23)+.08*Math.sin(t*47),1);n.rotation.set(.1*Math.sin(t*11),0,.12*Math.sin(t*13+1))};return n}

const HINH={
  // bao thuốc trơn, chỉ có đường viền và một bông mai vẽ, không chữ
  thuoc(){
    const n=new T.Group(),W=.055,H=.086,D=.022
    n.add(luoi(g=>{g.hop(W,H*.74,D,0,-H*.13,0,'#b3261e');g.hop(W+.0004,.003,D+.0004,0,H*.2,0,'#e9c36a');g.hop(W+.0004,.0022,D+.0004,0,-H*.42,0,'#e9c36a');g.hop(W*.9,H*.12,D*.86,0,H*.27,0,'#efe7d6')
      for(let i=0;i<5;i++){const a=i*1.2566;g.cau([.0085*Math.sin(a),-.012+.0085*Math.cos(a),D/2],.0062,'#f3d27a',[1,1,.12],8)}g.cau([0,-.012,D/2+.0006],.003,'#b3261e',[1,1,.2],6)
      for(let i=0;i<7;i++)g.day([[-.021+i*.007,H*.2,.004],[-.021+i*.007,H*.4-(i%3)*.0015,.004]],.0036,'#e9dcc2',2,8);for(let i=0;i<6;i++)g.day([[-.018+i*.007,H*.2,-.004],[-.018+i*.007,H*.4,-.004]],.0036,'#dccfb4',2,8)},bong))
    // nắp lật ra sau
    const nap=luoi(g=>{const c='#b3261e',h=.022;g.hop(W,h,.0012,0,h/2,D-.0006,c);g.hop(W,h,.0012,0,h/2,.0006,c);g.hop(.0012,h,D,W/2,h/2,D/2,c);g.hop(.0012,h,D,-W/2,h/2,D/2,c);g.hop(W,.0012,D,0,h,D/2,c)},bong);nap.position.set(0,H*.24,-D/2);nap.rotation.x=0;n.add(nap)
    n.mo=x=>{nap.rotation.x=-2.1*x};return n
  },
  bat_lua(){
    const n=new T.Group();n.add(luoi(g=>{g.vanh([[-.03,.0115,.0062],[-.029,.0125,.0072],[.018,.0125,.0072],[.019,.012,.0068]].map(([y,a,b])=>({c:[0,y,0],a,b,b2:b,e:3.2})),16,'#1f7a5c');g.hop(.022,.014,.0128,0,.0255,0,'#c9ccd0');g.hop(.0075,.006,.0132,-.0085,.0335,0,'#22252a')},bong))
    const banh=luoi(g=>g.trong(new T.Matrix4().makeRotationX(PI/2),()=>g.vanh([[-.004,.0052],[.004,.0052]].map(([y,r])=>({c:[0,y,0],a:r,b:r,b2:r,k:f=>1+.09*Math.sign(Math.sin(f*9))})),18,(p,i,j)=>j%2?'#6f747a':'#a9aeb4')),bong);banh.position.set(.0055,.034,0);n.add(banh)
    n.lua=dungLua();n.lua.position.set(-.003,.034,0);n.add(n.lua);n.mieng=V(-.003,.05,0);n.banh=banh
    n.buoc=(dt,e)=>{if(n.lua.visible)n.lua.chay(e.t)};return n
  },
  // điếu cày: ống tre, nõ gỗ, đai đồng
  dieu_cay(){
    const n=new T.Group();n.add(luoi(g=>{tien(g,[[.0001,-.25],[.026,-.25],[.0265,-.24],[.0255,-.1],[.0275,-.093],[.0255,-.086],[.025,.08],[.027,.087],[.0248,.094],[.0238,.3],[.0225,.31],[.0175,.31],[.0175,.27]],(p,i)=>i===5||i===9?'#8f6a34':p[1]<-.2?'#b98a4c':pha('#c79a5a','#a4742f',.5+.5*Math.sin(p[1]*37)),16)
      for(const y of[-.2,.02,.24])g.xuyen(.0268,.0268,.0022,y,'#c9a24e',16,5)
      g.day([[0,-.14,.02],[0,-.115,.05],[0,-.1,.064]],t=>.0085-.001*t,'#6b4122',5,9);g.trong(new T.Matrix4().makeRotationX(.55).setPosition(0,-.096,.067),()=>tien(g,[[.006,-.004],[.0095,.0],[.0118,.01],[.0118,.014],[.008,.014],[.0055,.006],[.0001,.005]],(p,i)=>i>4?'#2a1a10':'#7d4c26',12))}))
    n.no=V(0,-.083,.075);n.mieng=V(0,.31,0)
    const than=new T.Mesh(new T.SphereGeometry(.0068,10,6),new T.MeshBasicMaterial({color:'#2a1d14'}));than.scale.y=.55;than.position.copy(n.no).add(V(0,-.002,-.001));n.add(than);n.do_=x=>than.material.color.setRGB(.16+2.6*x,.1+.75*x*x,.07+.1*x);return n
  },
  den_pin(){
    const n=new T.Group();n.add(luoi(g=>g.trong(new T.Matrix4().makeRotationX(PI/2),()=>{tien(g,[[.0001,-.075],[.0135,-.075],[.0145,-.072],[.0145,.05],[.016,.056],[.0235,.075],[.0245,.082],[.0245,.1],[.0225,.1],[.02,.092]],(p,i)=>i===4||i===7?'#c9ccd0':'#2c3a4a',18);for(let i=0;i<5;i++)g.xuyen(.0148,.0148,.0009,-.05+i*.014,'#1b2530',16,4)}),bong));n.add(luoi(g=>g.hop(.008,.004,.016,0,.0155,.02,'#c0392b'),bong))
    const kinh=new T.Mesh(new T.CircleGeometry(.0215,20),new T.MeshBasicMaterial({color:'#8f9aa3'}));kinh.position.z=.094;n.add(kinh)
    // chùm sáng: nón mờ dần, không phải đèn thật
    const nu=24,L=6.5,p=[],c=[],ix=[];for(let i=0;i<=8;i++)for(let j=0;j<=nu;j++){const t=i/8,a=j/nu*2*PI,r=.02+t*1.25;p.push(r*Math.cos(a),r*Math.sin(a),.09+L*t);const s=.2*Math.pow(1-t,2.6);c.push(s,s*.93,s*.74)}for(let i=0;i<8;i++)for(let j=0;j<nu;j++){const a=i*(nu+1)+j,b=a+nu+1;ix.push(a,b,a+1,a+1,b,b+1)}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setIndex(ix);g.computeVertexNormals();const non=new T.Mesh(g,new T.ShaderMaterial({vertexShader:'attribute vec3 color;varying vec3 c;varying vec3 n;varying vec3 e;void main(){c=color;vec4 m=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;e=-m.xyz;gl_Position=projectionMatrix*m;}',fragmentShader:'varying vec3 c;varying vec3 n;varying vec3 e;void main(){float a=abs(dot(normalize(n),normalize(e)));gl_FragColor=vec4(c*pow(a,2.2),1.);}',transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:2}));non.renderOrder=5;non.frustumCulled=false;n.add(non)
    n.bat=true;n.den=1;n.buoc=(dt,e)=>{const x=n.bat&&e.dem;non.visible=!!x&&e.goc!==1;kinh.material.color.setRGB(...(n.bat?[2.2,2.05,1.65]:[.35,.38,.4]))};return n
  },
  o(){
    const n=new T.Group(),c1='#a8231f',c2='#7d1713',R=.56,cao=.72,m=8
    n.add(luoi(g=>{g.day([[0,-.09,.0],[0,cao+.02,0]],.0052,'#3a3d42',3,8);g.day([[0,-.1,0],[0,-.15,.004],[0,-.172,.022],[0,-.16,.042],[0,-.142,.044]],.0088,'#6b4226',12,8);g.cau([0,cao+.03,0],.009,'#c9ccd0',[.7,2,.7],8)
      const be=(i,j,N,k=0)=>{const t=i/7,f=j/N*2*PI,u=(j/N*m)%1,lom=Math.abs(Math.sin(u*PI)),r=R*Math.sin(t*1.25)/Math.sin(1.25)*(1-.055*lom*t*t),y=cao-R*.62*(1-Math.cos(t*1.25))-.016*lom*t-k;return[r*Math.sin(f),y,r*Math.cos(f)]}
      g.luoi(7,64,(i,j)=>be(i,j,64),(p,i,j)=>i>=6?'#e6c37a':(j/8|0)%2?c1:pha(c1,c2,.35),{kin:true,haiMat:.003,mauTrong:c2,huong:[0,1,0]})
      for(let j=0;j<m;j++){g.day([0,2,4,5.5,7].map(i=>be(i,j*8,64,.005)),.0021,'#8d9298',6,4);const a=be(3.5,j*8,64,.006);g.day([[0,cao*.62,0],a],.0017,'#8d9298',1,4)}g.day([[0,cao*.59,0],[0,cao*.65,0]],.009,'#23262b',1,8)}));n.che=1;return n
  },
  bong_bay(){
    const n=new T.Group(),Q=[['#d8322c',.0,.98,.0],['#f2b632',-.17,.8,.08],['#e86a9a',.16,.76,-.06]],bon=[]
    for(const[c,x,y,z]of Q){const b=luoi(g=>{g.vanh([[-.155,.004],[-.15,.012],[-.143,.005],[-.13,.022],[-.09,.075],[-.03,.118],[.03,.13],[.08,.112],[.115,.072],[.132,.03]].map(([y,r])=>({c:[0,y,0],a:r,b:r,b2:r})),22,(p)=>pha(c,'#ffffff',Math.max(0,.55-26*((p[0]+.05)**2+(p[1]-.06)**2+(p[2]-.1)**2))))},new T.MeshStandardMaterial({vertexColors:true,roughness:.22,transparent:true,opacity:.93}));b.position.set(x,y,z);n.add(b);bon.push({b,o:V(x,y,z),v:V(0,0,0),p:V(0,0,0)})}
    const dg=new T.BufferGeometry();dg.setAttribute('position',new T.BufferAttribute(new Float32Array(3*Q.length*16),3));const day=new T.LineSegments(dg,new T.LineBasicMaterial({color:'#e9e4d8',transparent:true,opacity:.8}));day.frustumCulled=false;n.add(day)
    const w=V(0,0,0),cu=V(0,0,0),q=new T.Quaternion();let co=false
    // bóng kéo theo tay, đu theo gió
    n.buoc=(dt,e)=>{n.getWorldPosition(w);if(!co){cu.copy(w);co=true}const d=w.clone().sub(cu).multiplyScalar(1/Math.max(dt,.008));cu.copy(w);if(d.length()>20)d.set(0,0,0);n.getWorldQuaternion(q).invert();const g=e.gio.clone().multiplyScalar(.22).addScaledVector(d,-.075).applyQuaternion(q),A=dg.attributes.position;let k=0
      bon.forEach((s,i)=>{const T0=g.clone();T0.x+=.03*Math.sin(e.t*1.1+i*2);T0.z+=.03*Math.sin(e.t*.9+i*1.3);s.v.addScaledVector(T0.sub(s.p),dt*16).multiplyScalar(Math.exp(-2.6*dt));s.p.addScaledVector(s.v,dt).clampLength(0,.5);s.b.position.copy(s.o).add(s.p);s.b.position.y-=s.p.lengthSq()*.5;s.b.rotation.set(s.p.z*.6,0,-s.p.x*.6)
        const c=s.b.position;for(let j=0;j<8;j++)for(const u of[j/8,(j+1)/8]){const h=u*u*(1.6-.6*u);A.setXYZ(k++,c.x*h,(c.y-.155)*u-.02*Math.sin(u*PI),c.z*h)}});A.needsUpdate=true};return n
  },
  phao_bong(){
    const n=new T.Group();n.add(luoi(g=>{g.day([[0,-.05,0],[0,.13,0]],.0011,'#9a9da2',1,5);g.day([[0,.12,0],[0,.27,0]],.0024,'#5b5f66',2,6)}));const chay=new T.Mesh(new T.SphereGeometry(.0055,8,6),new T.MeshBasicMaterial({color:new T.Color(3,2.4,1.4)}));n.add(chay)
    n.con=1;n.dau=V(0,.27,0);let le=0;const p=V(0,0,0),v=V(0,0,0)
    n.buoc=(dt,e)=>{n.con-=dt/38;if(n.con<-.06)n.con=1;const y=.12+.15*Math.max(0,n.con);n.dau.set(0,y,0);chay.position.copy(n.dau);chay.visible=n.con>0;chay.scale.setScalar(.8+.5*Math.random());if(n.con<=0)return
      n.localToWorld(p.copy(n.dau));le+=dt*e.so;while(le>1){le--;const a=Math.random()*6.28,b=Math.acos(2*Math.random()-1),s=.35+Math.random()*1.5;v.set(Math.sin(b)*Math.cos(a),Math.cos(b)+.12,Math.sin(b)*Math.sin(a)).multiplyScalar(s);e.tia.them({p,v,r0:.016+Math.random()*.018,r1:.004,doi:.16+Math.random()*.34,mau:Math.random()<.3?new T.Color(2.4,2.2,1.9):new T.Color(2.4,1.35,.45),a:1,can:3.4,noi:-2.6,gio:.3})}
      if(Math.random()<dt*14)e.tia.them({p,r0:.13,r1:.16,doi:.09,mau:new T.Color(1.3,.8,.35),a:.55,noi:0});if(Math.random()<dt*5)e.khoi.them({p,v:V(0,.12,0),r0:.03,r1:.22,doi:1.6,mau:e.mauKhoi,a:.09,noi:.12})}
    n.sang=()=>n.con>0?{mau:'#ffb469',luc:2.4+1.4*Math.random(),xa:7}:null;return n
  },
  dien_thoai(){
    const n=new T.Group(),c=document.createElement('canvas');c.width=128;c.height=256;const x=c.getContext('2d'),g0=x.createLinearGradient(0,0,0,256);g0.addColorStop(0,'#c22a20');g0.addColorStop(1,'#f2a83a');x.fillStyle=g0;x.fillRect(0,0,128,256);x.fillStyle='#fff4dc';x.textAlign='center';x.font='700 38px "Noto Sans",sans-serif';x.fillText('30 Tết',64,70);for(let i=0;i<6;i++){x.fillStyle=['#ffd98a','#ff9ab8','#ffffff'][i%3];for(let q=0;q<5;q++){const a=q*1.2566;x.beginPath();x.arc(18+i*19+7*Math.sin(a),190-(i%2)*36+7*Math.cos(a),5.5,0,7);x.fill()}}for(let i=0;i<4;i++){x.fillStyle='#ffffffcc';x.beginPath();x.roundRect(12+i*27,226,22,22,6);x.fill()}
    const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;n.add(luoi(g=>{g.vanh([[-.0045,.0345,.073],[-.004,.036,.0745],[.003,.036,.0745],[.0035,.035,.0735]].map(([y,a,b])=>({c:[0,0,y],a,b,b2:b,u:[1,0,0],v:[0,1,0],e:7})),32,'#1b1e23');for(const[x,y]of[[-.02,.052],[-.02,.034]])g.cau([x,y,.0045],.0062,'#3a4048',[1,1,.35],10)},bong));const m=new T.Mesh(new T.PlaneGeometry(.065,.14),new T.MeshBasicMaterial({map:t}));m.rotation.y=PI;m.position.z=-.0052;n.add(m);return n
  },
  tui_qua(){
    const n=new T.Group();n.add(luoi(g=>{const D='#b8211b',W=.12,H=.3,S=.05,y0=-.42;for(const s of[-1,1]){g.luoi(6,8,(i,j)=>[(j/4-1)*W,y0+H*i/6,s*(S-.004*Math.sin(j/8*PI)*Math.sin(i/6*PI))],(p,i)=>i===6||i===1?'#e6b84c':D,{huong:[0,0,s],haiMat:true,mauTrong:'#7d1410'});g.luoi(6,2,(i,j)=>[s*(W-(j===1?.014*i/6:0)),y0+H*i/6,(j-1)*S],(p,i)=>i===6||i===1?'#e6b84c':dam(D,.82),{huong:[s,0,0],haiMat:true,mauTrong:'#7d1410'});g.day([[-.045,y0+H-.02,s*S],[-.04,y0+H+.06,s*S*.7],[-.012,.0-.01,s*.008],[.012,-.01,s*.008],[.04,y0+H+.06,s*S*.7],[.045,y0+H-.02,s*S]],.0028,'#e6b84c',18,5)}
      g.hop(W*2,.004,S*2,0,y0,0,dam(D,.6));for(let i=0;i<5;i++){const a=i*1.2566;g.cau([.026*Math.sin(a),y0+.15+.026*Math.cos(a),S],.0175,'#ffd76a',[1,1,.12],10)}g.cau([0,y0+.15,S+.002],.0085,'#e8533a',[1,1,.2],8)
      // đồ trong túi: hộp mứt, chai rượu, gói bánh
      g.hop(.11,.09,.075,-.045,y0+H+.0,0,'#e2a93a');g.hop(.112,.02,.077,-.045,y0+H+.02,0,'#c2281f');g.trong(new T.Matrix4().makeTranslation(.06,y0+H,0),()=>tien(g,[[.027,-.05],[.027,.02],[.011,.05],[.011,.085],[.0125,.086],[.0125,.1],[.0001,.1]],(p,i)=>i>3?'#c9a24e':'#2f5a37',12))}))
    n.buoc=(dt,e)=>{n.rotation.z=(n.goc0?.[2]||0)+.05*Math.sin(e.t*2.1)*(.3+Math.min(1,e.v));n.rotation.x=(n.goc0?.[0]||0)+.09*Math.sin(e.pha)*Math.min(1,e.v)};return n
  },
  canh_dao(){
    const n=new T.Group();let h=20231;const r=()=>(h=Math.imul(h,48271)>>>0,(h>>>8)/16777216),ho=[]
    n.add(luoi(g=>{const nhanh=(p,d,L,b,c)=>{const P=[p.clone()];let q=p.clone(),v=d.clone();for(let i=0;i<4;i++){v.add(V((r()-.5)*.42,(r()-.35)*.3,(r()-.5)*.42)).normalize();q=q.clone().addScaledVector(v,L/4);P.push(q);if(c<3&&i>0)for(let k=0;k<(c?1:2);k++)nhanh(q,v.clone().add(V((r()-.5)*1.7,r()*.7,(r()-.5)*1.7)).normalize(),L*(.5+r()*.22),b*.55,c+1);if(c>0||i>1)for(let k=0;k<(c>1?3:2);k++)ho.push([P[i].clone().lerp(q,r()).add(V((r()-.5)*.02,(r()-.5)*.02,(r()-.5)*.02)),r()])}g.day(P.map(x=>x.toArray()),t=>b*(1-.55*t),pha('#4a3226','#6b4a38',r()),6,c?4:7)}
      nhanh(V(0,-.16,0),V(0,1,0),.78,.0095,0)
      for(const[p,k]of ho){const c=pha('#f0709a','#ffc2d4',k),R=.0105+.005*k;if(k<.16){g.cau(p.toArray(),.0062,'#e2487c',[.8,1.2,.8],6);continue}if(k>.93){g.luoi(1,2,(i,j)=>[p.x+(j-1)*.006*(1-i),p.y+i*.03,p.z+i*.012],'#7fa83c',{haiMat:true,huong:[0,0,1]});continue}const z=V(r()-.5,r()-.3,r()-.5).normalize(),x=V(0,1,0).cross(z).normalize(),y=z.clone().cross(x);g.trong(new T.Matrix4().makeBasis(x,y,z).setPosition(p),()=>{g.luoi(2,15,(i,j)=>{const a=j/15*2*PI,q=i===2?R*(.7+.42*Math.abs(Math.cos(a*2.5))):i*R*.4;return[q*Math.sin(a),q*Math.cos(a),i*i*.0022]},(p,i)=>i?c:'#d63a6a',{kin:true,haiMat:true,huong:[0,0,1]});g.cau([0,0,.002],.0022,'#ffe27a',[1,1,1],5)})}}));return n
  },
  // máy ảnh phim: thân da đen viền bạc, ống kính nhìn về +z, không chữ
  may_anh(){
    const n=new T.Group();n.add(luoi(g=>{g.hop(.136,.05,.034,0,-.006,0,'#23211f');g.hop(.138,.02,.035,0,.029,0,'#c9ccd0');g.hop(.138,.008,.035,0,-.035,0,'#b9bcc0');g.hop(.044,.016,.034,0,.046,0,'#c9ccd0');g.hop(.03,.01,.002,0,.046,.0175,'#33424e');g.hop(.014,.009,.002,-.045,.03,.018,'#33424e')
      for(const[x,r,h,c]of[[.05,.0095,.01,'#8f9599'],[-.05,.011,.008,'#8f9599'],[.03,.0045,.012,'#b3261e']])g.trong(new T.Matrix4().makeTranslation(x,.039,0),()=>tien(g,[[r,0],[r,h],[.0001,h]],c,14))
      g.trong(new T.Matrix4().makeRotationX(PI/2).setPosition(0,-.004,.016),()=>tien(g,[[.029,0],[.029,.012],[.026,.013],[.026,.028],[.0275,.029],[.0275,.036],[.021,.036],[.019,.03],[.0001,.029]],(p,i)=>i<2?'#c9ccd0':i>6?'#1a2a3a':i===4||i===5?'#8f9599':'#1d1c1b',24))},bong))
    n.add(luoi(g=>g.day([[-.069,.03,0],[-.1,-.06,-.02],[-.07,-.2,-.03],[0,-.25,-.03],[.07,-.2,-.03],[.1,-.06,-.02],[.069,.03,0]],.0042,'#7a2430',26,5)));return n
  },
  coc_nuoc(){
    const n=new T.Group();n.add(luoi(g=>tien(g,[[.0001,-.036],[.0235,-.036],[.0285,.028],[.0001,.028]],(p,i)=>i>1?'#c9a03c':'#a8741f',18),bong));const k=new T.Mesh(new T.LatheGeometry([[0,-.044],[.026,-.044],[.0275,-.04],[.0335,.045],[.0315,.045],[.025,-.036],[0,-.036]].map(([x,y])=>new T.Vector2(x,y)),22),new T.MeshStandardMaterial({color:'#dfeeea',transparent:true,opacity:.32,roughness:.08,metalness:.1,side:2,depthWrite:false}));k.renderOrder=3;n.add(k)
    let le=0;const p=V(0,0,0);n.buoc=(dt,e)=>{le+=dt*7;while(le>1){le--;n.localToWorld(p.set((Math.random()-.5)*.03,.03,(Math.random()-.5)*.03));e.khoi.them({p,v:V(0,.09,0),r0:.012,r1:.07,doi:1.1,mau:e.mauKhoi,a:.12,noi:.05,gio:.35})}};return n
  }}
// dựng một món theo mã
export const dungDo=ma=>{const n=HINH[ma]();n.ma=ma;return n}
// đồ cầm do tệp khác thêm vào (hang_bong.js): ma, cách cầm, hàm dựng
export const themDo=(ma,cam,dung)=>{CAM[ma]=cam;HINH[ma]=dung}
