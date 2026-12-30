// Thư viện dựng hình người: khối mượt, đầu có nét mặt, tóc, tai, bàn tay. Không đụng tới cảnh.
// Quy ước: mặt nhìn +z, y lên, đơn vị mét. Mức chi tiết ct: 3 nhân vật chính, 2 người có khớp, 1 người qua lại gần, 0 người ở xa.
import * as T from 'three'
const PI=Math.PI
export const kep=(x,a=0,b=1)=>Math.max(a,Math.min(b,x))
export const muot=(a,b,x)=>{const t=kep((x-a)/(b-a));return t*t*(3-2*t)}
export const mauCua=c=>c&&c.isColor?c:new T.Color(c)
export const pha=(a,b,t)=>mauCua(a).clone().lerp(mauCua(b),t)
export const dam=(a,k)=>mauCua(a).clone().multiplyScalar(k)
const luyThua=(x,e)=>Math.sign(x)*Math.pow(Math.abs(x),e)

// nội suy mượt qua các mốc [[x,y],...] với x tăng dần (không vọt quá mốc)
export const duongMuot=M=>{
  const n=M.length,d=[],m=[]
  for(let i=0;i<n-1;i++)d.push((M[i+1][1]-M[i][1])/(M[i+1][0]-M[i][0]))
  for(let i=0;i<n;i++)m.push(i===0?d[0]:i===n-1?d[n-2]:d[i-1]*d[i]<=0?0:2*d[i-1]*d[i]/(d[i-1]+d[i]))
  return x=>{
    if(x<=M[0][0])return M[0][1]
    if(x>=M[n-1][0])return M[n-1][1]
    let i=0;while(x>M[i+1][0])i++
    const h=M[i+1][0]-M[i][0],t=(x-M[i][0])/h,t2=t*t,t3=t2*t
    return(2*t3-3*t2+1)*M[i][1]+(t3-2*t2+t)*h*m[i]+(3*t2-2*t3)*M[i+1][1]+(t3-t2)*h*m[i+1]
  }
}

// ===== gom khối: mọi phần cơ thể đổ vào đây, xuất ra một khuôn =====
export class Gom{
  constructor(){
    this.p=[];this.n=[];this.m=[];this.k=[];this.h=[];this.sx=[];this.sw=[];this.ix=[]
    this.kh=0        // khớp cho người đi lại nền (xem mDi)
    this.nh=0        // 1: vải áo, 2: vải quần, để nhuộm màu riêng từng người
    this.mt=null     // khung đặt hiện tại
    this.xg=null     // xương: [a,b,phần của b] hoặc hàm(p)
    this.da=[]       // ngăn khung
  }
  // làm việc trong một khung đặt riêng
  trong(mt,f){const cu=this.mt;this.mt=cu?cu.clone().multiply(mt):mt;f();this.mt=cu;return this}
  // lưới (m+1) hàng, n cột; f(i,j) trả [x,y,z]; kin: khép vòng theo cột
  luoi(m,n,f,c,o={}){
    const N=o.kin?n:n+1,S=(m+1)*N,P=new Float32Array(S*3),Q=new Float32Array(S*3),ix=[]
    const dai=this.daiMat||1 // mặt dài, mặt ngắn: kéo phần dưới mắt
    for(let i=0;i<=m;i++)for(let j=0;j<N;j++){const v=f(i,j),k=(i*N+j)*3;P[k]=v[0];P[k+1]=v[1]<0?v[1]*dai:v[1];P[k+2]=v[2]}
    const tam=(a,b,d)=>{
      const A=a*3,B=b*3,D=d*3,ux=P[B]-P[A],uy=P[B+1]-P[A+1],uz=P[B+2]-P[A+2],vx=P[D]-P[A],vy=P[D+1]-P[A+1],vz=P[D+2]-P[A+2]
      const x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx
      if(x*x+y*y+z*z<1e-18)return
      ix.push(a,b,d);for(const e of[A,B,D]){Q[e]+=x;Q[e+1]+=y;Q[e+2]+=z}
    }
    for(let i=0;i<m;i++)for(let j=0;j<n;j++){const a=i*N+j,b=i*N+(j+1)%N,d=a+N,e=b+N;tam(a,d,b);tam(b,d,e)}
    // hàng chụm về một điểm thì dùng chung pháp tuyến
    for(const i of[0,m]){
      const a=i*N*3,b=a+3;if(N<2||Math.hypot(P[a]-P[b],P[a+1]-P[b+1],P[a+2]-P[b+2])>1e-7)continue
      let x=0,y=0,z=0;for(let j=0;j<N;j++){x+=Q[a+j*3];y+=Q[a+j*3+1];z+=Q[a+j*3+2]}
      for(let j=0;j<N;j++){Q[a+j*3]=x;Q[a+j*3+1]=y;Q[a+j*3+2]=z}
    }
    // lưới hở nhưng cột đầu trùng cột cuối: gộp pháp tuyến để không lộ vệt nối
    if(!o.kin)for(let i=0;i<=m;i++){const a=i*N*3,b=a+n*3;if(Math.hypot(P[a]-P[b],P[a+1]-P[b+1],P[a+2]-P[b+2])<1e-6)for(let q=0;q<3;q++)Q[a+q]=Q[b+q]=Q[a+q]+Q[b+q]}
    // vòng khép theo hàng (khăn quàng, vành): hàng đầu trùng hàng cuối thì cũng gộp
    if(m>2)for(let j=0;j<N;j++){const a=j*3,b=(m*N+j)*3;if(Math.hypot(P[a]-P[b],P[a+1]-P[b+1],P[a+2]-P[b+2])<1e-6)for(let q=0;q<3;q++)Q[a+q]=Q[b+q]=Q[a+q]+Q[b+q]}
    // tự xoay mặt cho đúng phía ngoài
    let dau=0
    if(o.huong)for(let i=0;i<S;i++)dau+=Q[i*3]*o.huong[0]+Q[i*3+1]*o.huong[1]+Q[i*3+2]*o.huong[2]
    else{let x=0,y=0,z=0;for(let i=0;i<S;i++){x+=P[i*3];y+=P[i*3+1];z+=P[i*3+2]}x/=S;y/=S;z/=S;for(let i=0;i<S;i++)dau+=Q[i*3]*(P[i*3]-x)+Q[i*3+1]*(P[i*3+1]-y)+Q[i*3+2]*(P[i*3+2]-z)}
    const lat=dau<0?-1:1
    for(let i=0;i<S*3;i+=3){const l=lat/(Math.hypot(Q[i],Q[i+1],Q[i+2])||1);Q[i]*=l;Q[i+1]*=l;Q[i+2]*=l}
    this.do_(P,Q,ix,lat<0,c,o,N)
    if(o.haiMat){
      const d=o.haiMat===true?.0012:o.haiMat,P2=P.slice(),Q2=Q.slice()
      for(let i=0;i<P2.length;i++){P2[i]-=Q[i]*d;Q2[i]=-Q[i]}
      this.do_(P2,Q2,ix,lat>0,o.mauTrong||c,o,N)
    }
    return this
  }
  // chép một mảnh đã tính xong vào kho
  do_(P,Q,ix,lat,c,o,N){
    const g=this.p.length/3,S=P.length/3,f=typeof c==='function'?c:null,q=f?null:mauCua(c),M=this.mt&&this.mt.elements,v=[0,0,0]
    let W=null;if(M)W=new T.Matrix3().getNormalMatrix(this.mt).elements
    for(let i=0;i<S;i++){
      let x=v[0]=P[i*3],y=v[1]=P[i*3+1],z=v[2]=P[i*3+2]
      const mm=f?mauCua(f(v,i/N|0,i%N)):q
      this.m.push(mm.r,mm.g,mm.b)
      let a=Q[i*3],b=Q[i*3+1],d=Q[i*3+2]
      if(M){
        const X=M[0]*x+M[4]*y+M[8]*z+M[12],Y=M[1]*x+M[5]*y+M[9]*z+M[13];z=M[2]*x+M[6]*y+M[10]*z+M[14];x=X;y=Y
        const A=W[0]*a+W[3]*b+W[6]*d,B=W[1]*a+W[4]*b+W[7]*d;d=W[2]*a+W[5]*b+W[8]*d;a=A;b=B
        const l=1/(Math.hypot(a,b,d)||1);a*=l;b*=l;d*=l
      }
      this.p.push(x,y,z);this.n.push(a,b,d);this.k.push(typeof o.kh==='function'?o.kh(v):o.kh??this.kh);this.h.push(o.nh??this.nh)
      const s=o.xg||this.xg;if(s){const e=typeof s==='function'?s([x,y,z],i/N|0):s;this.sx.push(e[0],e[1]??0,e[3]??0);this.sw.push(1-(e[2]||0)-(e[4]||0),e[2]||0,e[4]||0)}
    }
    for(let i=0;i<ix.length;i+=3)lat?this.ix.push(g+ix[i],g+ix[i+2],g+ix[i+1]):this.ix.push(g+ix[i],g+ix[i+1],g+ix[i+2])
  }
  // ống có tiết diện đổi dần. V=[{c,a,b,b2,e,u,v,k}], a nửa rộng theo u, b nửa sâu phía trước theo v, b2 phía sau, e độ vuông
  vanh(V,n,c,o={}){
    const R=[...V];if(o.day!==false)R.unshift({...V[0],a:0,b:0,b2:0,k:null});if(o.nap!==false)R.push({...V[V.length-1],a:0,b:0,b2:0,k:null})
    const cs=[],sn=[];for(let j=0;j<n;j++){const f=j/n*2*PI+(o.lech||0);cs.push(Math.cos(f));sn.push(Math.sin(f))}
    return this.luoi(R.length-1,n,(i,j)=>{
      const r=R[i],e=2/(r.e||2),u=r.u||[1,0,0],v=r.v||[0,0,1],k=r.k?r.k(j/n*2*PI+(o.lech||0)):1
      const x=r.a*luyThua(sn[j],e)*k,z=(cs[j]>0?r.b:r.b2??r.b)*luyThua(cs[j],e)*k
      return[r.c[0]+u[0]*x+v[0]*z,r.c[1]+u[1]*x+v[1]*z,r.c[2]+u[2]*x+v[2]*z]
    },c,{...o,kin:true})
  }
  // khối tròn
  cau(p,r,c,s=[1,1,1],n=10,o={}){
    const m=Math.max(3,Math.round(n*.6))
    return this.luoi(m,n,(i,j)=>{const a=i/m*PI,b=j/n*2*PI,q=Math.sin(a);return[p[0]+r*s[0]*q*Math.sin(b),p[1]+r*s[1]*Math.cos(a),p[2]+r*s[2]*q*Math.cos(b)]},c,{...o,kin:true})
  }
  // hộp có thể xoay quanh tâm của nó
  hop(w,h,d,x,y,z,c,rot,o={}){
    const mt=new T.Matrix4().makeRotationFromEuler(new T.Euler(...(rot||[0,0,0]))).setPosition(x,y,z)
    const mat=[[[0,0,1],[1,0,0],[0,1,0],w,h,d],[[0,0,-1],[-1,0,0],[0,1,0],w,h,d],[[1,0,0],[0,0,-1],[0,1,0],d,h,w],[[-1,0,0],[0,0,1],[0,1,0],d,h,w],[[0,1,0],[1,0,0],[0,0,-1],w,d,h],[[0,-1,0],[1,0,0],[0,0,1],w,d,h]]
    return this.trong(mt,()=>{for(const[n,u,v,a,b,e]of mat)this.luoi(1,1,(i,j)=>[0,1,2].map(k=>n[k]*e/2+u[k]*(j-.5)*a+v[k]*(i-.5)*b),c,{...o,huong:n})})
  }
  // dây hoặc ống mảnh đi qua các điểm; r là số hoặc hàm(t)
  day(P,r,c,n=8,m=5,o={}){
    const K=new T.CatmullRomCurve3(P.map(p=>new T.Vector3(...p))),A=[],tr=new T.Vector3(0,0,1)
    let v=null
    for(let i=0;i<=n;i++){
      const t=i/n,p=K.getPoint(t),d=K.getTangent(t)
      if(!v){v=(Math.abs(d.z)>.85?new T.Vector3(0,1,0):tr).clone()}
      v=v.clone().addScaledVector(d,-v.dot(d)).normalize()
      const u=new T.Vector3().crossVectors(d,v),q=typeof r==='function'?r(t):r,[a,b]=Array.isArray(q)?q:[q,q]
      A.push({c:[p.x,p.y,p.z],a,b,u:[u.x,u.y,u.z],v:[v.x,v.y,v.z]})
    }
    return this.vanh(A,m,c,o)
  }
  // vòng xuyến quanh trục y (nghiêng bằng khung đặt nếu cần)
  xuyen(R1,R2,r,y,c,n=16,m=6,o={}){
    return this.luoi(n,m,(i,j)=>{const a=i/n*2*PI,b=j/m*2*PI,q=1+(o.k?o.k(a):0),s=r*Math.cos(b)*q;return[(R1+s)*Math.sin(a)+(o.x||0),y+r*Math.sin(b)*(o.cao||1)*q+(o.g?o.g(a):0),(R2+s)*Math.cos(a)+(o.z||0)]},c,{...o,kin:true,huong:undefined,xuyen:1})
  }
  // chi hai đốt đi qua P=[A,B,C]; M=[[t,rộng,sâu trước,sâu sau],...], t từ 0 (gốc) tới 2 (ngọn). Trả khung ở ngọn để gắn bàn tay, bàn chân
  chi(P,M,n,c,o={}){
    const[A,B,C]=P.map(p=>new T.Vector3(...p)),d1=B.clone().sub(A),d2=C.clone().sub(B),e1=d1.clone().normalize(),e2=d2.clone().normalize(),W=o.cong??.16
    const tam=t=>{
      if(t<1-W)return A.clone().addScaledVector(d1,t)
      if(t>1+W)return B.clone().addScaledVector(d2,t-1)
      const u=(t-1+W)/(2*W),a=A.clone().addScaledVector(d1,1-W),b=B.clone().addScaledVector(d2,W)
      return a.multiplyScalar((1-u)*(1-u)).addScaledVector(B,2*u*(1-u)).addScaledVector(b,u*u)
    }
    const huong=t=>e1.clone().lerp(e2,muot(1-W,1+W,t)).normalize()
    let v=new T.Vector3(...(o.truoc||(Math.abs(e1.z)>.9?[0,1,0]:[0,0,1]))),cu=null
    const R=[]
    for(const[t,a,b,b2]of M){
      const d=huong(t);if(cu)v.applyQuaternion(new T.Quaternion().setFromUnitVectors(cu,d))
      v.addScaledVector(d,-v.dot(d)).normalize();cu=d
      const u=new T.Vector3().crossVectors(v,d),q=tam(t)
      R.push({c:[q.x,q.y,q.z],a,b:b??a,b2:b2??b??a,u:[u.x,u.y,u.z],v:[v.x,v.y,v.z],e:o.e,k:o.gap?f=>o.gap(f,t):null})
    }
    this.vanh(R,n,typeof c==='function'?(p,i,j)=>c(M[kep(i-(o.day===false?0:1),0,M.length-1)][0],j/n*2*PI,p):c,o)
    const Y=huong(2).negate(),Z=v.clone(),X=new T.Vector3().crossVectors(Y,Z)
    return new T.Matrix4().makeBasis(X,Y,Z).setPosition(tam(o.ngon??2))
  }
  // mảng số phẳng, không chỉ mục, để đổ vào kho cảnh của main.js
  phang(){
    const l=this.ix,n=l.length,p=new Float32Array(n*3),q=new Float32Array(n*3),m=new Float32Array(n*3),k=new Float32Array(n)
    for(let i=0;i<n;i++){const a=l[i];for(let j=0;j<3;j++){p[i*3+j]=this.p[a*3+j];q[i*3+j]=this.n[a*3+j];m[i*3+j]=this.m[a*3+j]}k[i]=this.k[a]}
    return{p,n:q,m,k}
  }
  // khuôn có chỉ mục; them: 'kh','nh','xuong','uv'
  khuon(...them){
    const g=new T.BufferGeometry(),n=this.p.length/3
    g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(this.n,3));g.setAttribute('color',new T.Float32BufferAttribute(this.m,3))
    if(them.includes('kh'))g.setAttribute('kh',new T.Float32BufferAttribute(this.k,1))
    if(them.includes('nh'))g.setAttribute('nh',new T.Float32BufferAttribute(this.h,1))
    if(them.includes('uv'))g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(n*2).fill(.004),2))
    if(them.includes('xuong')){const a=new Uint8Array(n*4),b=new Float32Array(n*4);for(let i=0;i<n;i++)for(let q=0;q<3;q++){a[i*4+q]=this.sx[i*3+q];b[i*4+q]=this.sw[i*3+q]}g.setAttribute('skinIndex',new T.Uint8BufferAttribute(a,4));g.setAttribute('skinWeight',new T.Float32BufferAttribute(b,4))}
    g.setIndex(n>65535?new T.Uint32BufferAttribute(this.ix,1):new T.Uint16BufferAttribute(this.ix,1));return g
  }
  get soTam(){return this.ix.length/3}
}

// ===== ĐẦU. Gốc ở giữa hộp sọ ngang tầm mắt; cằm y≈-.112, đỉnh sọ y≈.118 =====
// tuoi: 0 trẻ con, 1 thanh niên, 2 trung niên, 3 già
// nét riêng của từng người suy từ số mat (-1..1); 0 là khuôn mặt chuẩn. Mỗi nét trong khoảng -1..1
export const netRieng=mat=>{
  if(!mat)return{dai:0,ngang:0,ham:0,ma:0,mui:0,cao:0,to:0,xech:0,gan:0,may:0,mayCao:0,moi:0,rong:0,cam:0}
  const so=k=>{const x=Math.sin((mat+3.7)*(41.3+k*17.77))*43758.5453;return(x-Math.floor(x))*2-1},r={}
  ;['dai','ngang','ham','ma','mui','cao','to','xech','gan','may','mayCao','moi','rong','cam'].forEach((t,i)=>r[t]=so(i+1))
  r.ngang=kep(r.ngang-.35*r.dai,-1,1) // mặt dài thường hẹp, mặt ngắn thường tròn
  return r
}
const dang=o=>{
  const nu=o.nu?1:0,tre=o.tuoi===0?1:0,gia=o.tuoi===3?1:0,beo=(o.beo||1)-1
  const cam=tre?-.099:nu?-.106:-.113
  const h=(o.mat||0)          // chút khác nhau giữa người với người, -1..1
  const N=netRieng(h),ha=(1.045+beo*.42)*(1+.05*N.ngang),ma=.0022*N.ngang+(tre?.004:0)+beo*.02-(gia?.002:0),hm=.0058*N.ham*(tre?.5:1)
  const a=duongMuot([[cam,.024+beo*.02+hm*.6],[cam+.006,.034+beo*.03+(nu?-.002:0)+hm*.9],[-.095,(nu?.0405:.0455)+ma+beo*.02+hm],[-.08,(nu?.052:.0565)+ma+beo*.02+hm],[-.06,(nu?.0615:.0645)+ma+beo*.012+hm*.6],[-.035,.0695+ma*.8],[-.01,.0725+ma*.4],[.02,.0745],[.045,.0742],[.06,.0725]].sort((p,q)=>p[0]-q[0]))
  const tr=duongMuot([[cam,.062],[cam+.007,.076],[-.09,.0825],[-.07,.085],[-.045,.0862],[-.02,.0872],[.0,.088],[.025,.0892],[.045,.0868],[.06,.0815]])
  const sau=duongMuot([[cam,.03],[-.09,.04],[-.07,.055],[-.05,.07],[-.02,.09],[.02,.1],[.045,.0985],[.06,.0945]])
  const chop=y=>y<=.06?1:Math.pow(Math.max(0,1-Math.pow((y-.06)/.0585,2.15)),.5)
  const G=(x,y,cx,cy,sx,sy)=>Math.exp(-(((x-cx)/sx)**2)-((y-cy)/sy)**2)
  const mui=(tre?.6:nu?.76:1)*(1+.24*N.cao),canh=1+.3*N.mui,mx=(nu?.0315:.0325)+.0017*N.gan,my=(tre?.0:.0045)+.001*N.mayCao
  // nét nổi, lõm trên mặt trước
  const D=(x,y)=>{
    x=Math.abs(x)
    let d=(tre?.001:nu?.002:.0042)*G(x,y,.03,.0275,.02,.0075)
    d-=(tre?.006:.0088)*G(x,y,mx,my+.001,.0165,.0125)
    d+=.0068*mui*G(x,y,0,.002,.0068,.02)
    d+=.0165*mui*G(x,y,0,-.0335,.0088,y>-.0335?.0205:.0072)
    d+=.0035*mui*G(x,y,0,-.0365,.0075*canh,.0065)
    d+=.0082*mui*G(x,y,.0118*(1+.13*N.mui),-.0395,.0056*(1+.18*N.mui),y>-.0395?.0075:.0048)
    d+=(.0032+(tre?.0012:0)+beo*.01+.0034*N.ma)*G(x,y,.046,-.016,.019,.017)
    d-=(tre?0:.0034*Math.max(0,-N.ma-.1*N.ngang)+(o.tuoi===2?.0012:0))*G(x,y,.046,-.05,.014,.017) // má hóp
    d+=(tre?.005:0)*G(x,y,.04,-.04,.02,.02)
    d-=gia*.0035*G(x,y,.047,-.047,.013,.015)
    d+=.0052*G(x,y,0,-.066,.025,.0135)
    d+=.0018*G(x,y,.0035,-.0605,.011,.0035)+.0026*G(x,y,0,-.0722,.012,.0042)
    d-=.0032*G(x,y,0,-.0665,.021,.0016)
    d-=.0022*G(x,y,.026,-.0665,.0045,.005)
    d-=.0028*G(x,y,0,-.0825,.015,.0042)
    d+=((nu?.003:.0055)+.0028*N.cam)*G(x,y,0,cam+.016,.015+.003*N.ham,.0105)
    if(gia||o.tuoi===2)d-=(gia?.0024:.0012)*Math.exp(-(((x-(.019+(-.04-y)*.42))/.003)**2))*muot(-.036,-.044,y)*muot(-.08,-.068,y)
    if(gia)for(const q of[.05,.06])d-=.0008*Math.exp(-(((y-q)/.0018)**2))*muot(.045,.03,x)
    return d
  }
  const E=2.18
  // điểm trên mặt da theo góc quanh trục (0: chính diện) và độ cao
  const S=(f,y,them=0)=>{
    const sn=Math.sin(f),cs=Math.cos(f),k=chop(y),e=2/E,x=(a(y)*k+them)*luyThua(sn,e)*ha
    let z=((cs>0?tr(y):sau(y))*k+them)*luyThua(cs,e)
    if(cs>0)z+=D(x/ha,y)*muot(.12,.5,cs)
    // hàm vát lên phía mang tai
    const g=Math.abs(f);const yy=y+.052*muot(.85,1.95,g)*muot(-.045,cam,y)
    return[x,yy,z]
  }
  // mặt trước: độ sâu tại (x,y)
  const F=(x,y)=>{const k=chop(y),q=Math.min(.999,Math.abs(x)/(a(y)*k*ha));const c=Math.pow(1-Math.pow(q,E),1/E);return tr(y)*k*c+D(x/ha,y)*muot(.12,.5,Math.pow(c,E/2))}
  return{S,F,N,daiMat:1+.075*N.dai*(tre?.6:1),a:y=>a(y)*chop(y)*ha,tr:y=>tr(y)*chop(y),sau:y=>sau(y)*chop(y),cam,ha,nu,tre,gia,mx,my,beo}
}
const NHO_DANG=new Map()
export const dangDau=o=>{const k=[o.nu?1:0,o.tuoi??2,o.beo||1,o.mat||0].join();let d=NHO_DANG.get(k);if(!d)NHO_DANG.set(k,d=dang(o));return d}
// tia từ tâm sọ ra theo hướng (f quanh trục, t độ ngẩng): trả bán kính tới mặt da, dùng cho tóc và mũ
const TAM=[0,.018,-.006]
const tia=(H,f,t)=>{
  const ct=Math.cos(t),d=[ct*Math.sin(f),Math.sin(t),ct*Math.cos(f)]
  let lo=.02,hi=.16
  for(let i=0;i<16;i++){const r=(lo+hi)/2,x=d[0]*r,y=TAM[1]+d[1]*r,z=TAM[2]+d[2]*r,A=y>=.118?0:H.a(y),B=y>=.118?0:z>0?H.tr(y):H.sau(y);(A>1e-4&&B>1e-4&&Math.pow(Math.abs(x)/A,2.18)+Math.pow(Math.abs(z)/B,2.18)<1)?lo=r:hi=r}
  return[lo,d]
}
// điểm cách da một khoảng h
export const ngoai=(H,f,t,h)=>{const[r,d]=tia(H,f,t),R=r+h;return[d[0]*R,TAM[1]+d[1]*R,TAM[2]+d[2]*R]}
// độ ngẩng ứng với một độ cao trên da
export const ngang=(H,f,y)=>{let lo=-1.45,hi=1.55;for(let i=0;i<14;i++){const t=(lo+hi)/2,[r,d]=tia(H,f,t);TAM[1]+d[1]*r<y?lo=t:hi=t}return lo}

const HANG=[
  [.118,.09,.04,.0,-.034,-.066,-.095],
  [.118,.106,.078,.045,.022,.004,-.014,-.032,-.043,-.058,-.0675,-.083,-.1],
  [.118,.114,.104,.088,.07,.052,.038,.028,.019,.010,.001,-.008,-.018,-.027,-.034,-.0395,-.0445,-.051,-.0585,-.0665,-.0735,-.082,-.09,-.099,-.106],
  [.118,.1165,.112,.104,.094,.082,.07,.058,.048,.04,.034,.029,.024,.019,.014,.0095,.005,.0005,-.004,-.009,-.014,-.019,-.024,-.029,-.0335,-.0375,-.041,-.0445,-.048,-.052,-.056,-.0595,-.063,-.0665,-.07,-.0735,-.0775,-.082,-.0865,-.091,-.0955,-.1,-.1045,-.1085]]
const COT=[
  [0,.75,1.6,2.5],
  [0,.13,.3,.55,.9,1.4,2.3],
  [0,.08,.16,.25,.35,.46,.6,.78,1,1.3,1.7,2.2,2.7],
  [0,.05,.1,.145,.19,.24,.3,.365,.435,.51,.6,.7,.82,.96,1.12,1.32,1.55,1.85,2.2,2.55,2.9]]

// dựng đầu trần (da, tai, mắt, mũi, môi, lông mày). Trả lại hình để đội tóc, mũ
export const dungDau=(g,o,ct=2)=>{
  o={tuoi:2,da:'#dba67e',...o};const H=dangDau(o),da=mauCua(o.da),hong=pha(da,'#d8543c',.34),toi=dam(pha(da,'#8a4a2c',.28),.86)
  const{S,cam,tre,gia,nu,mx,my}=H
  const hang=[...HANG[ct].filter(y=>y>cam+.004)],cot=COT[ct],cac=[...cot.slice(1).map(x=>-x).reverse(),...cot,PI]
  const n=cac.length,G=(x,y,cx,cy,r)=>Math.exp(-((x-cx)**2+(y-cy)**2)/(r*r))
  const son=p=>{
    const x=Math.abs(p[0]),y=p[1],z=p[2];let c=da.clone();if(z<.02)return c.multiplyScalar(y<-.05?.8:.95)
    c.lerp(hong,kep(.62*G(x,y,.043,-.024,.021)*(tre?1.35:nu?1.15:.8)+.34*G(x,y,0,-.036,.011)+.12*G(x,y,0,cam+.014,.014)))
    c.lerp(toi,kep(.42*G(x,y,mx,my+.006,.0155)+(gia?.3:.12)*G(x,y,mx,my-.012,.012)+.45*G(x,y,.006,-.0465,.0055)+.3*G(x,y,0,-.0825,.009)))
    if(!nu&&!tre)c.lerp(mauCua('#7b6a5c'),.12*muot(-.045,-.075,y)*muot(.07,.05,x))
    return c.multiplyScalar(1-.3*muot(cam+.018,cam-.004,y)+.05*G(x,y,0,.045,.03))
  }
  // hai hàng dưới cùng khép vào dưới cằm
  const m=hang.length+2
  g.luoi(m,n,(i,j)=>{
    const f=cac[j];if(i<hang.length)return i===0?[0,hang[0],0]:S(f,hang[i])
    const q=S(f,cam),k=i===hang.length?1:.5;return i===hang.length?[q[0]*.93,q[1],q[2]*.95]:[q[0]*k,q[1]+.012,q[2]*k]
  },son,{kin:true})
  // ----- tai
  if(!['mo','ran'].includes(o.mu)||o.ranCo)for(const s of[-1,1]){
    const X=H.a(-.005)-.0015,m2=dam(da,.93)
    if(ct<1)continue
    if(ct===1){g.cau([s*(X+.004),-.006,-.008],.012,hong,[.55,2.3,1.35],6);continue}
    const nn=ct>2?16:12,R=[0,.45,.72,.9,1,.96],O=[.004,.0035,.0055,.0115,.0095,0]
    g.trong(new T.Matrix4().makeRotationFromEuler(new T.Euler(0,s*.42,s*-.1)).setPosition(s*X,-.007,-.006),()=>
      g.luoi(5,nn,(i,j)=>{const a=j/nn*2*PI,c=Math.cos(a),q=Math.sin(a),w=c<0?.72:1,y=c*.0315*R[i],z=q*.0185*w*R[i]-.004;return[s*O[i]*(c<-.6?.7:1),y,z]},(p,i)=>i<2?pha(hong,toi,.6):i===2?hong:m2,{kin:true,huong:[s,0,0]}))
  }
  // ----- lấy độ sâu thật của lưới vừa dựng, để nét mặt bám sát da ở mọi mức chi tiết
  const F=ct>2?H.F:(()=>{
    const L=[];const Y=hang,X=cot.filter(a=>a<1.3)
    // dò trên lưới: tìm ô chứa (x,y) rồi nội suy hai chiều
    for(let i=1;i<Y.length;i++)L.push(X.map(a=>S(a,Y[i])))
    return(x,y)=>{x=Math.abs(x);let i=0;while(i<L.length-2&&y<L[i+1][0][1])i++
      const A=L[i],B=L[i+1],t=kep((A[0][1]-y)/(A[0][1]-B[0][1]));let q=0
      const xx=k=>A[k][0]+(B[k][0]-A[k][0])*t,zz=k=>A[k][2]+(B[k][2]-A[k][2])*t
      while(q<A.length-2&&x>xx(q+1))q++
      const u=kep((x-xx(q))/((xx(q+1)-xx(q))||1));return zz(q)+(zz(q+1)-zz(q))*u}})()
  H.Fs=F
  if(ct===0){
    // ở xa chỉ cần chấm mắt, vệt lông mày và môi
    const o0=(x,y,w,h,c)=>g.luoi(1,1,(i,j)=>{const X=x+(j-.5)*w;return[X,y+(i-.5)*h,F(X,y)+.006]},c,{huong:[0,0,1]})
    for(const s of[-1,1]){o0(s*mx,my,.026,.0095,'#2a1c16');o0(s*.034,.028,.032,.005,gia?'#8b8379':'#2a1d18')}
    o0(0,-.0665,.034,.008,pha(da,nu?'#b8423f':'#9a5a48',.6));return H
  }
  netMat(g,o,H,F,ct,da,toi,hong)
  return H
}
// miếng dán lên mặt: x(u), y dưới(u), y trên(u), độ nhô(u,v)
const mieng=(g,F,nu,nv,x,yd,yt,nho,c,o={})=>g.luoi(nv,nu,(i,j)=>{const u=j/nu*2-1,v=i/nv,X=x(u),a=yd(u),b=yt(u),y=a+(b-a)*v;return[X,y,F(X,y)+nho(u,v)]},(p,i,j)=>typeof c==='function'?c(j/nu*2-1,i/nv,p):c,{...o,huong:[0,0,1]})
// hình con mắt: mép trên, mép dưới theo u -1..1 (u=1 là đuôi mắt)
const hinhMat=(o,H)=>{
  const N=H.N,tre=H.tre,gia=H.gia,nu=H.nu,k=1+.13*N.to,R=(tre?.0168:nu?.0166:.0158)*(1+.07*N.to),tr=(tre?.0088:gia?.0056:nu?.0081:.007)*k,du=(tre?.0068:gia?.0043:.0052)*k,ng=.0012+.0015*N.xech
  const cong=(u,e)=>Math.pow(Math.max(0,1-Math.abs(u)**2.1),e)
  return{R,tren:u=>H.my+ng*u+tr*cong(u-.06*(1-u*u),.72),duoi:u=>H.my+ng*u-du*cong(u,.85),bau:(u,v)=>.0014+.0032*(1-u*u)*(1-(2*v-1)**2*.65)}
}
const netMat=(g,o,H,F,ct,da,toi,hong)=>{
  const{nu,tre,gia,mx,my}=H,M=hinhMat(o,H),{R}=M,nu1=ct>2?14:ct>1?10:4,sau=ct===1?.0008:0
  const toc=mauCua(o.toc||'#17120f'),may=mauCua(o.may||(gia?'#8b8379':pha(toc,'#3a2a20',.25))),mi='#1c1210'
  for(const s of[-1,1]){
    const X=u=>s*(mx+u*R),e=(u,v)=>M.bau(u,v)+sau
    // tròng trắng, tròng đen, con ngươi, đốm sáng
    mieng(g,F,nu1,ct>1?4:2,X,M.duoi,M.tren,e,(u,v)=>pha('#efe8df','#b89a88',.5*muot(.6,1,Math.abs(u))+.45*muot(.62,1,v)))
    const dia=(r,off,c,dx=0,dy=0,k=ct>2?14:ct>1?10:5)=>{
      const cx=mx+dx,cy=my+.0006+dy
      g.luoi(ct>1?2:1,k,(i,j)=>{const a=j/k*2*PI,q=r*i/(ct>1?2:1);let x=cx+q*Math.sin(a),y=cy+q*Math.cos(a);const u=kep((x-mx)/R,-1,1);y=kep(y,M.duoi(u)+.0002,M.tren(u)-.0002);const v=(y-M.duoi(u))/((M.tren(u)-M.duoi(u))||1);return[s*x,y,F(x,y)+e(u,v)+off]},c,{kin:true,huong:[0,0,1]})
    }
    const den=mauCua(o.mauMat||'#2e1a10'),r0=tre?.0076:nu?.0069:.0066
    dia(r0,.0005,ct>1?(p,i)=>i===2?dam(den,.45):i===1?dam(den,1.7):den:den)
    if(ct>1)dia(.0029,.0009,'#060403')
    dia(ct>1?.0012:.0014,.0013,'#ffffff',s*-.0019,.0022,ct>1?8:4)
    // mi trên có bề dày, viền mi đậm, mi dưới
    const day=nu?.0024:.0015
    if(ct>1){
      mieng(g,F,nu1,3,u=>s*(mx+u*(R+.0016)),u=>M.tren(u)-.0003,u=>M.tren(u)+.0052*(1-.35*Math.abs(u)),(u,v)=>.0052*(1-v)*(1-.4*u*u)+.0006,(u,v)=>v>.6?pha(da,toi,.75):pha(da,toi,.25*(1-v)+(nu?.12:0)))
      mieng(g,F,nu1,1,u=>s*(mx+u*(R+.0004)),u=>M.duoi(u)-.0026*(1-.3*Math.abs(u)),u=>M.duoi(u)+.0004,(u,v)=>.0008+.0026*v*(1-.5*u*u),(u,v)=>v>.5?pha(da,hong,.45):pha(da,toi,gia?.6:.3))
    }
    mieng(g,F,nu1,1,u=>s*(mx+u*(R+(u>0?(nu?.0028:.001):.0002))),u=>M.tren(kep(u,-1,1))-day*.35+(u>.8&&nu?.001:0),u=>M.tren(kep(u,-1,1))+day*(.55+.35*u)+(u>.8&&nu?.0014:0),(u,v)=>.0056*(1-.35*u*u)+sau,mi)
    // lông mày
    const N=H.N,mc=(nu?.0265:.0262)+.0022*N.mayCao,dm=(nu?.0021:gia?.0028:.0034)*(1+.38*N.may),m0=.0165+.0015*N.gan,m1=(nu?.049:.051)+.002*N.may
    mieng(g,F,ct>1?9:3,ct>1?2:1,u=>s*(m0+(m1-m0)*(u+1)/2),u=>{const t=(u+1)/2;return mc+(tre?.001:0)+.0052*Math.sin(t*2.35)-.0025*t-dm*(1.05-.85*t*t)*(.35+.65*muot(0,.3,t))},u=>{const t=(u+1)/2;return mc+(tre?.001:0)+.0052*Math.sin(t*2.35)-.0025*t+dm*(.75-.7*t*t)*(.35+.65*muot(0,.3,t))},(u,v)=>.0011+.0012*Math.sin(v*PI)+sau,(u,v,p)=>pha(may,da,(tre?.35:nu?.22:.08)+.5*muot(-.5,-1,u)))
    // lỗ mũi
    if(ct>1)g.cau([s*.0056,-.0442,F(.0056,-.0425)-.0012],.0026,dam(toi,.42),[1.15,.55,1],7)
  }
  // ----- môi
  const N=H.N,dm=1+.32*N.moi,rm=(tre?.0185:nu?.0212:.0235)*(1+.13*N.rong),yk=u=>-.0665+.0016*u*u+(o.cuoi??.35)*.0026*u*u,son=mauCua(o.son||(nu?(gia?'#a85a50':'#bf3b3f'):tre?'#c4695a':'#a9624f')),moi=pha(da,son,nu&&o.son?.92:nu?.7:.55)
  const vien=(u,k)=>pha(moi,da,muot(.72,1,Math.abs(u))*.8+k)
  mieng(g,F,ct>1?12:4,ct>1?3:1,u=>u*rm,u=>yk(u)-.0002,u=>yk(u)+dm*(nu?.0056:.0046)*Math.pow(Math.max(0,1-u*u),.7)*(1-.22*Math.exp(-((u/.16)**2)))+.0004,(u,v)=>.0012+.0026*Math.sin(kep(v*.8+.15)*PI)*(1-u*u)+sau,(u,v)=>dam(vien(u,v>.9?.35:0),.88))
  mieng(g,F,ct>1?12:4,ct>1?3:1,u=>u*rm*.95,u=>yk(u)-dm*(nu?.0072:.006)*Math.pow(Math.max(0,1-u*u),.62)-.0003,u=>yk(u)+.0002,(u,v)=>.001+.0036*Math.sin(kep(v*.75+.12)*PI)*(1-u*u)+sau,(u,v)=>vien(u,v<.1?.4:0).multiplyScalar(1.05))
  if(ct>1)mieng(g,F,12,1,u=>u*rm*1.02,u=>yk(u)-.0007*(1-u*u*.6),u=>yk(u)+.0007*(1-u*u*.6),(u,v)=>.0042*(1-u*u)+.0009,dam(pha(moi,'#4a1712',.6),.7))
  // ----- nếp nhăn, râu
  if(ct>1&&(gia||o.nhan)){
    const nep=dam(pha(da,toi,.8),.86)
    for(const s of[-1,1]){
      for(const[a,b]of[[.004,.4],[-.002,-.1],[-.008,-.6]])g.day([[s*.0525,my+a,F(.0525,my+a)+.0004],[s*.057,my+a+b*.004,F(.057,my+a+b*.004)+.0004],[s*.061,my+a+b*.009,F(.061,my+a+b*.009)+.0003]],.00055,nep,4,3)
      g.day([[s*.0175,-.041,F(.0175,-.041)+.0004],[s*.0235,-.051,F(.0235,-.051)+.0005],[s*.0275,-.0605,F(.0275,-.0605)+.0004],[s*.028,-.071,F(.028,-.071)+.0002]],.0009,nep,7,3)
    }
    if(gia)for(const y of[.0475,.057])g.day([-.034,-.018,0,.018,.034].map(x=>[x,y-.0025*Math.abs(x)/.034,F(x,y)+.0003]),.0006,nep,8,3)
  }
  if(o.rau){
    const r=mauCua(o.rau===true?toc:o.rau),bac=dam(r,.82)
    for(const s of[-1,1])mieng(g,F,10,2,u=>s*(.0145+.013*u),u=>-.0605-.0075*((u+1)/2)**1.6-.0006*Math.sin(u*24),u=>-.0605-.0065*((u+1)/2)**1.6+.0072*Math.pow(Math.max(0,1-Math.abs(u)**2.2),.6),(u,v)=>.0012+.0042*Math.sin(kep(v*.7+.2)*PI)*(1-.5*u*u)+sau,(u,v)=>v>.6?r:pha(bac,da,.2))
    if(o.rauDai!==0){const L=o.rauDai===true||!o.rauDai?.075:o.rauDai;g.luoi(5,9,(i,j)=>{const t=i/5,a=(j/9)*PI*2,w=.0165*Math.pow(1-t,.75)*(1+.2*Math.sin(j*4+i*1.3)),y=H.cam+.012-t*L;return[w*Math.sin(a),y,F(0,H.cam+.014)-.004+.011*Math.cos(a)*(1-t*.8)+.012*Math.sin(t*2.2)]},(p,i,j)=>j%2?r:bac,{kin:true})}
  }
  if(o.rauLun&&ct>0){const r=pha(da,'#4a4038',.3),mo=(u,v)=>pha(r,da,kep(muot(.45,1,Math.abs(u))+Math.pow(Math.abs(v*2-1),3)));mieng(g,F,10,5,u=>u*.036,u=>H.cam+.004+.012*u*u,u=>-.074+.002*u*u,()=>.0004,mo);mieng(g,F,8,3,u=>u*.02,u=>-.0605-.002*u*u,u=>-.0505-.003*u*u,()=>.0005,(u,v)=>pha(mo(u,v),da,.2))}
}
// mi mắt khép (hiện khi chớp mắt)
export const dungMi=(g,o,H,ct=2)=>{
  const M=hinhMat(o,H),F=H.Fs||H.F,da=mauCua(o.da||'#dba67e'),toi=dam(pha(da,'#8a4a2c',.28),.9);g.daiMat=H.daiMat
  for(const s of[-1,1]){
    mieng(g,F,12,5,u=>s*(H.mx+u*(M.R+.0034)),u=>M.duoi(u)-.0008,u=>M.tren(u)+.0052*(1-u*u*.55),(u,v)=>.0012+.0078*(1-u*u*.72)*Math.sin(kep(v*.62+.3)*PI),(u,v)=>pha(da,toi,.28))
    mieng(g,F,10,1,u=>s*(H.mx+u*(M.R+.0012)),u=>M.duoi(u)-.0012,u=>M.duoi(u)+.0006,(u,v)=>.0062-.003*u*u,'#1c1210')
  }
  g.daiMat=1
}
// miệng mở: gốc ở giữa miệng, co giãn theo y khi nói
export const dungMiengMo=(g,o,H)=>{
  const da=mauCua(o.da||'#dba67e'),son=pha(da,o.son||(o.nu?'#b8423f':'#a9624f'),o.nu?.72:.55),w=(H.tre?.0155:.019)*(1+.13*H.N.rong),h=.0088
  g.luoi(1,14,(i,j)=>{const a=j/14*2*PI;return i?[w*.92*Math.sin(a),h*.95*Math.cos(a),.0012-.006*(Math.sin(a))**2]:[0,0,-.002]},'#4a1210',{kin:true,huong:[0,0,1]})
  g.luoi(1,8,(i,j)=>{const u=j/8*2-1;return[u*w*.68,(i?.93:.42)*h*Math.sqrt(1-u*u*.42),.0026-.006*u*u]},'#f3ece0',{huong:[0,0,1]})
  g.luoi(16,6,(i,j)=>{const a=i/16*2*PI,b=j/6*2*PI,r=.0027*(1-.45*Math.abs(Math.sin(a)));return[(w+r*Math.cos(b))*Math.sin(a),(h+r*1.1*Math.cos(b))*Math.cos(a),.0018+r*Math.sin(b)-.0065*Math.sin(a)**2]},son,{kin:true})
}
export const CHO_MIENG=H=>[0,-.0665*H.daiMat,(H.Fs||H.F)(0,-.0665)+.0022]

// ===== TÓC =====
export const KIEU_TOC={ngan:'Ngắn gọn',re:'Rẽ ngôi',vuot:'Vuốt ngược',cua:'Húi cua',hoi:'Hói đỉnh',bui:'Búi thấp',duoi:'Đuôi ngựa',dai:'Dài thả',vai:'Ngang vai',mai:'Mái bằng',xoan:'Uốn xoăn',hai:'Hai chùm',tet:'Tết bím'}
// mép chân tóc theo góc quanh đầu: độ cao trên da
const chanToc=(k,nu)=>{
  const T0={ngan:[.071,.066,.05,-.004,-.012,-.046],re:[.074,.069,.05,-.006,-.012,-.05],vuot:[.078,.07,.052,-.004,-.012,-.05],cua:[.075,.068,.054,.004,-.004,-.04],nu:[.079,.07,.05,-.006,-.02,-.06],mai:[.034,.032,.026,-.012,-.018,-.06],xoan:[.072,.06,.044,-.012,-.03,-.07]}
  const q=T0[k]||(nu?T0.nu:T0.ngan),f=duongMuot([[0,q[0]],[.5,q[1]],[.95,q[2]],[1.4,q[3]],[1.85,q[4]],[PI,q[5]]]);return a=>f(Math.abs(a))
}
export const dungToc=(g,o,H,ct=2)=>{
  const k=o.kieu||'ngan';if(k==='trong')return
  const nu=H.nu,toc=mauCua(o.toc||'#17120f'),sang=toc.r+toc.g+toc.b>.6,nhat=sang?dam(toc,1.12):pha(toc,'#6b4a34',.26),toi=dam(toc,sang?.7:.55)
  const n=[8,13,26,44][ct],m=[3,4,8,12][ct],ch=['mai','hai','tet'].includes(k)&&o.maiBang!==0&&k==='mai'?chanToc('mai',nu):chanToc(['ngan','re','vuot','cua','xoan'].includes(k)?k:'nu',nu)
  const soi=(f,i)=>{const s=Math.sin(f*17+i*.5)*.5+Math.sin(f*31+1.7)*.3+Math.sin(f*7+i*.9)*.2;return s}
  const mauSoi=(p,i,j)=>{const s=soi(j/n*2*PI,i*.6);return s>0?pha(toc,nhat,s*.9):pha(toc,toi,-s*.8)}
  if(k==='hoi'){
    // vành tóc quanh sau đầu, để trống đỉnh
    g.luoi(3,Math.max(6,n*.7|0),(i,j)=>{const u=j/Math.max(6,n*.7|0),f=PI+(u-.5)*3.7,e=ngang(H,f,ch(f)),t0=ngang(H,f,.052-.02*Math.abs(u-.5)),t=[t0,t0+(e-t0)*.35,e+.02,e][i];return ngoai(H,f,t,[.0005,.0085,.007,.0002][i]*(1-.7*Math.pow(Math.abs(u-.5)*2,4)))},mauSoi,{huong:[0,0,-1]})
    if(ct>1)for(const x of[-.02,-.008,.006,.019])g.day([[x*1.6,.098,.052],[x*1.3,.1205,.01],[x*1.8,.108,-.052]],.0011,nhat,6,3)
    return
  }
  const daDau=dam(o.da||'#dba67e',.72),lech=typeof o.ngoi!=='number'?(k==='re'?.42:nu?.02:.35):o.ngoi
  // độ dày lớp tóc: t 0 ở đỉnh, 1 ở chân tóc
  const day=(f,t)=>{
    const a=Math.abs(f),tr=Math.cos(f)
    let h={ngan:.0085+.0135*Math.pow(1-t,.7),re:.009+.014*Math.pow(1-t,.6),vuot:.0075+.017*Math.pow(1-t,.6),cua:.0035+.004*(1-t),mai:.0105+.009*(1-t),xoan:.018+.011*(1-t)}[k]??(.0072+.0085*(1-t))
    if(k==='ngan'||k==='re'||k==='vuot'){const s=muot(-.2,.8,tr);h+=s*.009*Math.sin(kep(t)*PI)*(k==='vuot'?1.3:1);h*=1-.38*muot(.5,1,t)*muot(1,1.6,a)}
    // rẽ ngôi: rãnh lõm một bên
    if((k==='re'||nu&&!['mai','xoan'].includes(k))&&tr>-.2){const x=Math.sin(f)*Math.sin(Math.min(1,t)*1.3);h-=.0065*Math.exp(-(((x-lech*.55)/.075)**2))*muot(-.2,.3,tr);if(k==='re')h+=.006*muot(lech,-.6,Math.sin(f))*muot(.2,.9,tr)}
    if(k==='xoan')h+=.0055*Math.sin(f*9+Math.floor(t*6)*1.7)*Math.sin(t*19)
    if(nu&&['bui','duoi'].includes(k))h*=.8+.2*muot(.3,-.6,tr)
    return h+(ct>1?.0013*soi(f,t*2):ct?.002:.009)
  }
  g.luoi(m+1,n,(i,j)=>{
    const f=j/n*2*PI,F=f>PI?f-2*PI:f;if(i===0)return ngoai(H,0,PI/2-.0001,day(0,0)*.96)
    const e=ngang(H,F,ch(F)),r=ct>1&&['ngan','re','vuot'].includes(k)&&Math.abs(F)<1.1?.05*Math.sin(F*13)+.035*Math.sin(F*29)+.1*Math.exp(-(((Math.abs(F)-.62)/.2)**2))-(k==='ngan'?.09*Math.exp(-(((F-.12)/.3)**2)):0):ct>1&&nu&&k!=='mai'&&Math.abs(F)<1?.13*Math.exp(-(((F-lech*.5)/.3)**2))+.02*Math.sin(F*31):ct>1&&k==='mai'&&Math.abs(F)<1?.04*Math.sin(F*41):0
    if(i===m+1)return ngoai(H,F,e+r*.6+.03,-.0015)
    const t=i/m,q=PI/2+(e+r*Math.pow(t,4)-PI/2)*Math.pow(t,.92);return ngoai(H,F,q,day(F,t))
  },(p,i,j)=>i>m?toi:i===m&&ct>1&&k!=='mai'&&p[2]>.02?pha(mauSoi(p,i,j),daDau,.13):mauSoi(p,i,j),{kin:true})
  // ----- phần tóc riêng của từng kiểu
  const mauDai=(p,i,j)=>{const s=Math.sin(j*2.7)*.6+Math.sin(j*5.1+i*.4)*.4;return s>0?pha(toc,nhat,s*.8):pha(toc,toi,-s*.8)}
  const bum=(x,y,z,r,s=[1,1,1])=>{g.luoi(ct>1?8:4,ct>1?14:7,(i,j)=>{const M=ct>1?8:4,N=ct>1?14:7,a=i/M*PI,b=j/N*2*PI+i*.35,q=Math.sin(a)*r*(1+(ct>1?.05*Math.sin(b*4):0));return[x+s[0]*q*Math.sin(b),y+s[1]*r*Math.cos(a),z+s[2]*q*Math.cos(b)]},mauDai,{kin:true})}
  if(k==='bui'){const y=o.buiCao?.095:-.012,z=o.buiCao?-.085:-.118;bum(0,y,z,.036,[1.12,.95,.85]);if(ct>1){g.trong(new T.Matrix4().makeRotationX(PI/2-(o.buiCao?.9:.15)).setPosition(0,y,z+.022),()=>g.xuyen(.026,.026,.007,0,toi,14,6));g.day([[-.045,y+.012,z-.012],[.045,y-.006,z-.012]],.0018,o.tram||'#b98a3c',3,5)}}
  if(k==='duoi'){const y=.022;g.day([[0,y,-.1],[0,y+.006,-.132],[.004,-.05,-.152],[-.004,-.13,-.14],[.002,-.2,-.128]],t=>[.013+.021*Math.sin(kep(t*1.25)*PI)*(1-t*.35)+.002,.013+.014*Math.sin(kep(t*1.25)*PI)*(1-t*.3)],mauDai,ct>1?12:ct?5:3,ct>1?11:ct?5:4);if(ct>1)g.trong(new T.Matrix4().makeRotationX(PI/2).setPosition(0,y+.003,-.115),()=>g.xuyen(.0145,.0145,.0055,0,o.day||'#b8322c',12,6))}
  if(k==='hai'||k==='tet')for(const s of[-1,1]){
    const y=k==='hai'?.03:-.03,x=k==='hai'?.082:.068,z=k==='hai'?-.045:-.06
    if(ct>1)g.trong(new T.Matrix4().makeRotationZ(s*-.9).setPosition(s*(x+.008),y,z),()=>g.xuyen(.012,.012,.0055,0,o.day||'#d8344a',10,6))
    if(k==='hai')g.day([[s*x,y,z],[s*(x+.028),y+.004,z],[s*(x+.044),y-.05,z+.004],[s*(x+.036),y-.115,z+.01]],t=>.009+.018*Math.sin(kep(t*1.2)*PI),mauDai,ct>1?9:ct?4:3,ct>1?9:ct?5:4)
    else g.day([[s*x,y,z],[s*(x+.014),y-.05,z+.012],[s*(x+.016),y-.13,z+.05],[s*(x+.006),y-.21,z+.085]],t=>(.0125-.005*t)*(1+(ct>1?.24*Math.abs(Math.sin(t*22)):0)),mauDai,ct>1?26:5,ct>1?8:5)
  }
  if(k==='dai'||k==='vai'||k==='xoan'){
    // rèm tóc: từ thái dương vòng ra sau, thả xuống
    const L=k==='dai'?.285:k==='vai'?.135:.105,N=ct>2?44:ct>1?26:ct?10:7,M=ct>1?9:ct?4:1,f0=k==='xoan'?1.02:1.2
    g.luoi(M+1,N,(i,j)=>{
      const u=j/N*2-1,f=PI+u*(PI-f0),a=Math.abs(u),t=Math.min(1,i/M),y0=.05,yk=y0-(L+.05)*t*(1-.13*a*a*(k==='dai'?1:0))+(k==='dai'?.012*Math.sin(j*1.9)*t:0)
      const s=Math.sin(f),c=Math.cos(f),qua=muot(.0,-.09,yk),ph=k==='xoan'?.0065*Math.sin(j*1.5+i*2.4):.0018*Math.sin(j*2.3)
      const om=.0145*(1-.75*muot(.72,1,a))*(1-.5*muot(.03,.05,yk));let X=(H.a(Math.max(yk,-.03))+om+(k==='xoan'?.012*(1-.6*muot(.8,1,a)):0)+ph)*luyThua(s,.92),Z=((c>0?H.tr(0):Math.max(H.sau(Math.max(yk,-.02)),.088))+om+(k==='xoan'?.01:0)+ph)*luyThua(c,.92)
      if(k==='dai'){X*=1-.1*qua-.12*t*t;Z=Z*(1-.02*qua)-.012*t}
      if(k==='vai'){const q=muot(.6,1,t);X*=1+.04*Math.sin(t*3)-.1*q;Z*=1+.03*Math.sin(t*3)-.12*q}
      if(i>M){X*=.86;Z*=.86}
      return[X,yk,Z+(c>0?-.004:0)]
    },mauDai,{haiMat:ct>1?.004:true,mauTrong:toi,huong:[0,0,-1]})
  }
}

// ===== BÀN TAY. Gốc ở cổ tay, ngón chĩa xuống -y, lòng bàn tay quay vào người, ngón cái ở phía trước (+z). s: -1 trái, 1 phải =====
// co: độ co ngón 0 duỗi .. 1 nắm; cai: độ khép ngón cái
export const dungBanTay=(g,s,o={},ct=2)=>{
  const da=mauCua(o.gang||o.da||'#dba67e'),dot=o.gang?dam(da,.85):pha(da,'#c8543c',.18),co=o.co??.28,trong=-s,k=o.to||1
  const coTB=Array.isArray(co)?co.reduce((x,y)=>x+y,0)/co.length:co // độ gập chung cho lòng bàn tay khi mỗi ngón gập một kiểu
  const M=new T.Matrix4().makeScale(k,k,k)
  g.trong(M,()=>{
    if(ct===0){g.cau([trong*.004,-.05,.002],.03,da,[.62,1.75,1.05],5);return}
    // mu và lòng bàn tay
    const mu=[[.006,.0155,.0215],[-.012,.0145,.024],[-.035,.0142,.034],[-.06,.013,.0385],[-.082,.0112,.0375],[-.09,.007,.034]]
    g.vanh(mu.map(([y,a,b])=>({c:[trong*(.003+coTB*.004*muot(-.03,-.09,y)),y,.001],a,b,b2:b*.98,e:2.5})),ct>1?12:7,(p)=>p[0]*trong>.008?pha(da,dot,.5):da)
    const ngon=(goc,L,r,co2,nga,cb)=>{
      // ngón ba đốt, gập về phía lòng bàn tay
      const P=[];let a=nga*0,x=goc[0],y=goc[1],z=goc[2],q=.12+co2*.5;P.push([x,y,z,r]);const D=[.46,.31,.23]
      for(let i=0;i<3;i++){const l=L*D[i];x+=trong*Math.sin(q)*l;y-=Math.cos(q)*l;z+=nga*l;P.push([x,y,z,r*[.95,.86,.62][i]]);q+=co2*[1.65,1.35,0][i]+.05}
      const N=ct>1?ct>2?7:5:3,S=[];for(let i=0;i<=3*N/ (ct>1?1:3);i++)S.push(i/(ct>1?N:1))
      const K=new T.CatmullRomCurve3(P.map(p=>new T.Vector3(p[0],p[1],p[2])),false,'centripetal'),V=[];const nn=ct>2?9:ct>1?6:4
      let v=new T.Vector3(0,0,1)
      for(let i=0;i<=nn;i++){const t=i/nn,p=K.getPoint(t),d=K.getTangent(t);const w=v.clone().addScaledVector(d,-v.dot(d)).normalize(),u=new T.Vector3().crossVectors(w,d),f=t*3,j=Math.min(2,f|0);let R=P[j][3]+(P[j+1][3]-P[j][3])*(f-j);R*=1+.05*Math.cos(f*2*PI);if(t>.96)R*=.72;V.push({c:[p.x,p.y,p.z],a:R*.96,b:R,u:[u.x,u.y,u.z],v:[w.x,w.y,w.z]})}
      g.vanh(V,ct>2?8:ct>1?5:4,(p,i)=>i>nn-1?dot:da,{day:false})
    }
    const C=Array.isArray(co)?co:[co,co*1.03,co*1.06,co*1.1],B=[[.027,.074,.0087],[.0092,.082,.0091],[-.0088,.076,.0087],[-.0262,.06,.0077]]
    if(ct===1)g.vanh([[-.08,.0105,.035],[-.105,.0105,.034],[-.13,.0095,.031],[-.155,.0075,.022]].map(([y,a,b],i)=>({c:[trong*(.004+i*i*.0032*(.4+C[1]*3)),y+C[1]*.012*i,0],a,b,e:2.6})),6,(p,i)=>i>3?dot:da,{day:false})
    else B.forEach(([z,L,r],i)=>ngon([trong*.002,-.08-(i===1?.004:i===3?-.006:0),z],L,r,C[i],z*(o.xoe??.5)*(1-C[i])))
    // ngón cái
    const c=o.cai??.35,P=[[trong*.004,-.02,.024],[trong*(.012+c*.008),-.043,.043-c*.004],[trong*(.017+c*.016),-.066,.052-c*.018],[trong*(.02+c*.024),-.088+c*.006,.054-c*.03]]
    g.day(P,t=>(.0118-.0042*t)*(t>.95?.68:1),(p,i)=>da,ct>1?7:3,ct>1?7:4)
  })
}
