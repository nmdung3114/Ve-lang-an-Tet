// Pháo hoa: mỗi sao là một dải sáng liền có đuôi (dải instanced, đường bay tính trọn trong shader), thêm hạt lẻ, khói mỏng, trời loé, ánh loé soi xuống đất,
// tiếng phóng, tiếng rít, tiếng nổ tới trễ theo khoảng cách. Không dùng ảnh hay bản ghi nào.
import { BO, CONG, themMau, layLoa } from './tieng_chung.js'
import { trongNghiaTrang } from './am.js'
import { VONG, MOI_KHUNG } from './dang_ky.js'
const { SR, R, TAU, reo, xi, dan, bop } = CONG
const PI = Math.PI, rr = (a, b) => a + (b - a) * Math.random(), chonMot = a => a[Math.random() * a.length | 0]

// ===== tiếng =====
// tiếng rít: cao độ f0 → f1 đi lên, rung nhanh dần, có hơi gió, tắt hẳn ngay trước khi nổ
const rit = dan((z, f0, f1, rung, gioA) => {
  const n = z.length
  let p = 0, y1 = 0, y2 = 0
  for (let i = 0; i < n; i++) {
    const u = i / n, t = i / SR, f = f0 * Math.pow(f1 / f0, Math.pow(u, .75)) * (1 + (.012 + .03 * u) * Math.sin(TAU * rung * (1 + .5 * u) * t))
    p += TAU * f / SR
    const w = TAU * Math.min(f * 1.02, SR * .45) / SR, s = Math.sin(w) / 14, A = 1 + s, y = (s * 5 * R() + 2 * Math.cos(w) * y1 - (1 - s) * y2) / A
    y2 = y1; y1 = y
    const e = Math.min(1, u * 7) * (.35 + .65 * Math.sin(PI * Math.min(1, u * .72))) * Math.min(1, (1 - u) * 9)
    z[i] += e * (Math.sin(p) * .6 + .22 * Math.sin(2 * p) + .1 * Math.sin(3 * p) + gioA * y)
  }
})
// thân tiếng nổ: cú đập trầm tụt cao độ, tiếng ầm lọc tối dần
const am = dan((z, t0, a, f0, f1, d, toi) => {
  const i0 = t0 * SR | 0
  let p = 0, b1 = 0, b2 = 0
  for (let i = i0; i < z.length; i++) {
    const t = (i - i0) / SR, c = .015 + toi * Math.exp(-t * 9), x = R()
    p += TAU * (f1 + (f0 - f1) * Math.exp(-t * 16)) / SR
    b1 += (x - b1) * c; b2 += (b1 - b2) * c
    z[i] += a * Math.min(1, t * 500) * (Math.sin(p) * .85 * Math.exp(-t / d) + b2 * 5.5 * Math.exp(-t / (d * 1.5)))
  }
})
// dội vang từ nhà cửa, đồng bãi: mỗi lần dội gồm vài mặt gần nhau nên nhoè ra, càng về sau càng nhỏ và tối
const doi = dan((z, ds) => {
  const g = z.slice()
  for (const [t, a, k] of ds) for (let j = 0; j < 5; j++) {
    const i0 = (t + (j ? .075 * Math.random() * (1 + t) : 0)) * SR | 0, v = a * (j ? .34 : .5) * (Math.random() < .5 && j ? -1 : 1)
    let q = 0, q2 = 0
    for (let i = i0; i < z.length; i++) { q += (g[i - i0] - q) * k; q2 += (q - q2) * Math.min(1, k * 1.6); z[i] += q2 * v }
  }
})
// đuôi ầm ì lăn xa dần
const amI = dan((z, a, d) => { let q = 0, q2 = 0, r = 0; for (let i = 0; i < z.length; i++) { const t = i / SR; q += (R() - q) * .03; q2 += (q - q2) * .03; r += (R() - r) * .0006; z[i] += a * 9 * q2 * Math.min(1, t * 5) * Math.exp(-t / d) * (1 + 14 * r) } })
const DOI = [[.17, .5, .3], [.33, .42, .22], [.52, .34, .16], [.79, .27, .12], [1.13, .2, .09], [1.6, .13, .07]]
themMau({
  prit1: [2, z => rit(z, 780, 3300, 19, .5)], prit2: [2, z => rit(z, 1150, 4300, 27, .35)], prit3: [2, z => rit(z, 520, 2300, 13, 1.1)],
  pphong: [.9, z => { am(z, 0, .9, 150, 52, .1, .4); xi(z, 0, .02, 800, .7, .6); xi(z, .03, .16, 1500, .6, .35, .02); doi(z, [[.12, .3, .2], [.27, .2, .12]]) }],
  pno1: [4.2, z => { xi(z, 0, .005, 2600, .5, 1.5, .0004); xi(z, 0, .03, 950, .6, 1.1, .001); am(z, 0, 1.1, 118, 34, .3, .5); bop(z, 2.2); doi(z, DOI); amI(z, .5, 1.1) }],
  pno2: [3.8, z => { xi(z, 0, .004, 3300, .5, 1.6, .0004); xi(z, .002, .024, 1300, .6, 1, .001); am(z, 0, 1, 150, 44, .22, .6); bop(z, 2.4); doi(z, DOI.map(([t, a, k]) => [t * .83, a * .9, k])); amI(z, .4, .9) }],
  pno3: [1.6, z => { xi(z, 0, .003, 3600, .5, 1.5, .0003); am(z, 0, .8, 210, 70, .1, .7); bop(z, 2); doi(z, DOI.slice(0, 3)) }],
  pxa: [4.4, z => { am(z, 0, 1, 74, 30, .42, .05); xi(z, 0, .12, 170, .7, .9, .006); doi(z, DOI.map(([t, a, k]) => [t * 1.3, a * 1.25, k])); amI(z, .7, 1.4) }],
  plach: [2.4, z => { for (let i = 0; i < 230; i++) { const u = Math.pow(Math.random(), 1.3); xi(z, u * 2.25, .0009 + .0016 * Math.random(), 2400 + 5200 * Math.random(), .8, (.25 + .75 * Math.random()) * (1 - .55 * u), .0002) } }],
  psoi: [3.4, z => { xi(z, .05, .55, 5200, .4, .16, .35); for (let i = 0; i < 90; i++) xi(z, Math.random() * 3.1, .0008, 4000 + 4500 * Math.random(), .8, .3 * Math.random(), .0002) }],
})

// ===== kiểu nở =====
export const KIEU = [
  { ma: 'cau', ten: 'Cầu tròn' }, { ma: 'cucru', ten: 'Cúc rủ vàng' }, { ma: 'lieu', ten: 'Liễu rủ' }, { ma: 'vong', ten: 'Vòng tròn' }, { ma: 'hailop', ten: 'Hai lớp' },
  { ma: 'lachtach', ten: 'Lách tách' }, { ma: 'dua', ten: 'Cây dừa' }, { ma: 'traitim', ten: 'Trái tim' }, { ma: 'tannho', ten: 'Tản nhỏ' },
]
// cặp màu: lúc nở và lúc sắp tàn
const MAU = [['#ff2214', '#ffa63a'], ['#ffc12e', '#ff4a12'], ['#1cf05c', '#c8ff9a'], ['#2f7dff', '#9fd4ff'], ['#ff3fae', '#ffb4e2'], ['#8a4dff', '#ff6cc4'], ['#fff0cc', '#ffb84a'], ['#12dfd0', '#5a94ff']]
const VANG = ['#ffb84a', '#ff7614'], HONG = ['#ff3d6e', '#ff9ab4'], BAC = ['#ffffff', '#cfe0ff']

// điểm ở xa hơn tầm nhìn vẫn vẽ: ép độ sâu vào sát mặt xa
const EP = 'gl_Position.z=min(gl_Position.z,gl_Position.w*.99995);'
// hạt lẻ: tia lửa, chớp li ti, chớp nổ
const VS = `uniform float gio,tl,to;attribute vec3 v;attribute vec4 k,e,m,n;varying vec3 c;
void main(){
 float t=gio-k.x-e.y,u=t/k.y;
 if(t<0.||u>1.){gl_Position=vec4(9.,9.,9.,1.);gl_PointSize=0.;return;}
 float d=e.x,q=(1.-exp(-d*t))/d;
 vec3 p=position+v*q;p.y-=k.w/d*(t-q);
 vec4 w=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*w;${EP}
 float r=fract(sin(dot(v.xz+position.yx,vec2(12.98,78.23)))*43758.5),s=1.-u,a=m.a*(e.w>.5?s*s:min(1.,s*2.6)*(.55+.45*s)),l=.5+.5*sin(gio*(30.+22.*r)+r*90.);
 a*=e.z>1.5?.35+1.1*l*l:e.z>.5&&u>.5?mix(1.,.15+1.7*l*l*l,(u-.5)*2.):1.;
 c=mix(m.rgb,n.rgb,smoothstep(n.a-.12,n.a+.12,u))*a;
 float z=k.z*to*tl/max(.5,-w.z)*(e.w>.5?1.:.55+.45*s);
 // hạt nhỏ hơn hai điểm ảnh thì giữ cỡ và giảm sáng, khỏi nhấp nháy
 c*=clamp(z/2.4,.25,1.);gl_PointSize=clamp(z,2.4,e.w>.5?900.:90.);
}`
const FS = `varying vec3 c;void main(){float r=length(gl_PointCoord*2.-1.),g=max(0.,1.-r);gl_FragColor=vec4(min(vec3(1.),c*(g*g*.9+pow(g,5.)*4.2)),1.);
#include <colorspace_fragment>
}`
// Dải sáng: position = (dọc đuôi 0..1, bên -1|1, chỏm đầu 0|1). g: tâm nổ; k: lúc nở, sống, nửa bề rộng (m), rơi;
// e: cản gió, đuôi dài mấy giây, lấp lánh 0..1, số riêng; m: màu đầu + độ sáng; n: màu cuối + lúc đổi màu
const VT = `uniform float gio,tl,to,cao;attribute vec3 g,v;attribute vec4 k,e,m,n;varying vec3 c;varying vec4 x;varying highp vec2 y;
vec3 bay(float t){float q=(1.-exp(-e.x*t))/e.x;vec3 p=g+v*q;p.y-=k.w/e.x*(t-q);return p;}
void main(){
 float t=gio-k.x,s=k.y;
 if(t<0.||t>s+e.y){gl_Position=vec4(9.,9.,9.,1.);return;}
 float j=position.x,L=min(e.y,t),ta=t-L*j*(.35+.65*j),tu=t-ta,u=ta/s;
 vec3 p=bay(ta),q=bay(ta+.04);
 // tàn rời sao thì đứng lại rồi rơi chậm, bay theo gió
 float h=fract(e.w*7.31);vec3 r=vec3(.5+h,-.9-h,.3)*tu*tu*.55*min(1.,e.z+.25);p+=r;q+=r;
 vec4 A=projectionMatrix*modelViewMatrix*vec4(p,1.),B=projectionMatrix*modelViewMatrix*vec4(q,1.);
 if(A.w<1.||B.w<1.){gl_Position=vec4(9.,9.,9.,1.);return;}
 float ti=projectionMatrix[1][1]/projectionMatrix[0][0];
 vec2 D=(B.xy/B.w-A.xy/A.w)*vec2(ti,1.);float dl=length(D);D=dl>1e-5?D/dl:vec2(0.,1.);
 float z0=k.z*to*tl/A.w*(1.-.55*j),z=max(z0,2.6);
 gl_Position=A;gl_Position.xy+=(vec2(-D.y,D.x)*position.y+D*position.z)*z*2./cao*A.w/vec2(ti,1.);${EP}
 // sao tàn dần về cuối đời, đuôi nguội dần theo tuổi của tàn
 // lúc mới nở các sao còn chụm nhau nên giảm sáng, khỏi thành một cục trắng
 float con=1.-u,a=m.a*(.3+.7*smoothstep(0.,.55,t))*step(u,1.)*min(1.,con*3.+.04)*(.62+.38*con)*exp(-j*mix(1.9,1.15,e.z))*(1.-j)*clamp(z0/2.6,.3,1.);
 vec3 h1=mix(m.rgb,n.rgb,smoothstep(n.a-.1,n.a+.1,u));
 // đuôi lấp lánh nguội từ vàng sang đỏ cam
 h1*=mix(vec3(1.),vec3(1.,.55,.28),j*e.z);
 c=h1*a;x=vec4(position.y,position.z,a*(exp(-t*4.5)*.9+.5*exp(-j*11.)*con),e.z*smoothstep(.02,.14,j));y=vec2(gio-tu,e.w);
}`
const FT = `uniform float gio;varying vec3 c;varying vec4 x;varying highp vec2 y;
highp float b(highp vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){float r=length(x.xy),g=max(0.,1.-r),l=g*g*g,f=1.;
 if(x.w>0.){highp float o=floor(y.x*30.);f=mix(1.,.34+3.2*step(.55,b(vec2(mod(floor(gio*22.),97.)+o*.37,y.y+o)))*b(vec2(o,y.y*3.1)),x.w);}
 gl_FragColor=vec4(min(vec3(1.),(c*(g*g*.55+l*1.7)+vec3(1.,.95,.86)*x.z*l*l*1.7)*f),1.);
#include <colorspace_fragment>
}`
// khói: LP, LM là chỗ nổ và ánh sáng của mấy quả mới nhất, khói gần quả nào thì bắt màu quả đó
const SO_LOE = 6
const VK = `uniform float gio,tl;uniform vec3 sang,LP[${SO_LOE}],LM[${SO_LOE}];attribute vec3 v;attribute vec4 k;varying float a,h;varying vec3 c;
void main(){float t=gio-k.x,u=t/k.y;if(t<0.||u>1.){gl_Position=vec4(9.,9.,9.,1.);gl_PointSize=0.;return;}
 vec3 p=position+v*(1.-exp(-.9*t))/.9+vec3(1.3,.1,.6)*t;vec4 w=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*w;${EP}
 c=sang;for(int i=0;i<${SO_LOE};i++){vec3 q=p-LP[i];c+=LM[i]*.5/(1.+dot(q,q)/500.);}
 a=k.w*smoothstep(0.,.1,u)*(1.-u);h=k.x*7.+position.x;gl_PointSize=min(k.z*(1.+1.3*u)*tl/max(4.,-w.z),700.);}`
const FK = `uniform float gio;varying float a,h;varying vec3 c;float g(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(g(i),g(i+vec2(1,0)),f.x),mix(g(i+vec2(0,1)),g(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 p=gl_PointCoord*2.-1.;float r=length(p),m=n(p*2.2+h)*.65+n(p*5.+h*1.7)*.35;float q=smoothstep(1.,.1,r+(m-.5)*.9)*smoothstep(1.,.75,r);
 gl_FragColor=vec4(c*(.6+.8*m),q*a);
#include <colorspace_fragment>
}`
// trời loé: vòm quanh người xem, sáng quanh chỗ nổ và hắt nhẹ ra cả trời
const VL = `varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+position*130.,1.);${EP}}`
const FL = `uniform vec3 LP[${SO_LOE}],LM[${SO_LOE}];varying vec3 p;void main(){vec3 d=normalize(p),c=vec3(0.);
 for(int i=0;i<${SO_LOE};i++){float q=max(0.,dot(d,normalize(LP[i]-cameraPosition)));float a=q*q;a*=a;float b=a*a;b*=b;c+=LM[i]*(.017+.05*a+.15*b*b);}
 gl_FragColor=vec4(c*smoothstep(-.06,.12,d.y),1.);
#include <colorspace_fragment>
}`

// Bản đang dùng, để mục "Bắn pháo hoa" gọi tới
export const PHAO = { v: null }

// gio: uniform giây; loa(): {ac,ra} hoặc null; to: uniform phóng cỡ hạt khi xem toàn cảnh (không bắt buộc)
export const taoPhaoHoa = ({ T, sc, cam, DT, gio, loa = layLoa, to = { value: 1 } }) => {
  const V = (x, y, z) => new T.Vector3(x, y, z), N = DT ? 16000 : 36000, NK = DT ? 110 : 280, NS = DT ? 7000 : 16000, DOT = DT ? 9 : 16
  const thuoc = (g, ten, so, kieu = Float32Array, chuan = false) => { const a = new T.BufferAttribute(new kieu(so[0] * so[1]), so[1], chuan); a.setUsage(T.DynamicDrawUsage); g.setAttribute(ten, a); return a }
  const g = new T.BufferGeometry(), aP = thuoc(g, 'position', [N, 3]), aV = thuoc(g, 'v', [N, 3]), aK = thuoc(g, 'k', [N, 4]), aE = thuoc(g, 'e', [N, 4]), aM = thuoc(g, 'm', [N, 4], Uint8Array, true), aN = thuoc(g, 'n', [N, 4], Uint8Array, true), DS = [aP, aV, aK, aE, aM, aN]
  aK.array.fill(-99)
  const tl = { value: 400 }, cao = { value: 400 }, sang = { value: new T.Color(.05, .055, .075) }
  const LP = { value: Array.from({ length: SO_LOE }, () => V(0, 60, 0)) }, LM = { value: Array.from({ length: SO_LOE }, () => new T.Color(0, 0, 0)) }
  // cỡ hạt theo chiều cao khung đang vẽ, để bóng dưới nước không bị to gấp đôi
  const datCo = function (r, s, c) { const q = r.getRenderTarget(), h = q ? q.height : r.domElement.height; cao.value = h; tl.value = h / 2 * c.projectionMatrix.elements[5]; this.material.uniformsNeedUpdate = true }
  const dat = (o, thu) => { o.frustumCulled = false; o.renderOrder = thu; o.userData.giuLai = 1; o.visible = false; o.onBeforeRender = datCo; sc.add(o); return o }
  // chồng kiểu màn chiếu (a + b - ab): chồng nhiều quả vẫn giữ màu, không cháy trắng như cộng thẳng
  const LOC = { blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcColorFactor }
  const vatLieu = (vertexShader, fragmentShader, uniforms, o) => new T.ShaderMaterial({ transparent: true, depthWrite: false, ...LOC, uniforms, vertexShader, fragmentShader, ...o })
  const hatM = dat(new T.Points(g, vatLieu(VS, FS, { gio, tl, to })), 6)
  // dải sáng: một dải tam giác dùng chung, mỗi sao một bản
  const gs = new T.InstancedBufferGeometry(), rieng = (ten, n, kieu = Float32Array, chuan = false) => { const a = new T.InstancedBufferAttribute(new kieu(NS * n), n, chuan); a.setUsage(T.DynamicDrawUsage); gs.setAttribute(ten, a); return a }
  {
    const P = [0, -1, 1, 0, 1, 1], I = []
    for (let j = 0; j <= DOT; j++) P.push(j / DOT, -1, 0, j / DOT, 1, 0)
    for (let j = 0; j <= DOT; j++) { const a = j * 2; I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2) }
    gs.setAttribute('position', new T.Float32BufferAttribute(P, 3)); gs.setIndex(I)
  }
  const sG = rieng('g', 3), sV = rieng('v', 3), sK = rieng('k', 4), sE = rieng('e', 4), sM = rieng('m', 4, Uint8Array, true), sN = rieng('n', 4, Uint8Array, true), DSS = [sG, sV, sK, sE, sM, sN]
  sK.array.fill(-99); gs.instanceCount = NS
  const daiM = dat(new T.Mesh(gs, vatLieu(VT, FT, { gio, tl, to, cao }, { side: T.DoubleSide })), 6)
  const gk = new T.BufferGeometry(), kP = thuoc(gk, 'position', [NK, 3]), kV = thuoc(gk, 'v', [NK, 3]), kK = thuoc(gk, 'k', [NK, 4])
  kK.array.fill(-99)
  const khoiM = dat(new T.Points(gk, vatLieu(VK, FK, { gio, tl, sang, LP, LM }, { blending: T.NormalBlending })), 5)
  const troiM = dat(new T.Mesh(new T.SphereGeometry(1, 24, 12), vatLieu(VL, FL, { LP, LM }, { side: T.BackSide })), 1)

  let ip = 0, ik = 0, js = 0, moiS = 0, hetDai = 0, moi = 0, moiK = 0, hetHat = 0, hetKhoi = 0, caBang = false, caBangS = false
  // thêm một hạt. o: {song, co, roi, can, nhay, doi, sang, loe}; duoi: trễ của tàn đuôi
  const hat = (x, y, z, vx, vy, vz, m, n, t0, o, duoi = 0, mo = 1) => {
    const i = ip, i3 = i * 3, i4 = i * 4
    ip = (ip + 1) % N; moi++
    aP.array[i3] = x; aP.array[i3 + 1] = y; aP.array[i3 + 2] = z; aV.array[i3] = vx; aV.array[i3 + 1] = vy; aV.array[i3 + 2] = vz
    aK.array[i4] = t0; aK.array[i4 + 1] = o.song; aK.array[i4 + 2] = o.co; aK.array[i4 + 3] = o.roi || 0
    aE.array[i4] = o.can || .05; aE.array[i4 + 1] = duoi; aE.array[i4 + 2] = o.nhay || 0; aE.array[i4 + 3] = o.loe ? 1 : 0
    aM.array[i4] = m.r * 255; aM.array[i4 + 1] = m.g * 255; aM.array[i4 + 2] = m.b * 255; aM.array[i4 + 3] = 255 * mo * (o.sang || 1)
    aN.array[i4] = n.r * 255; aN.array[i4 + 1] = n.g * 255; aN.array[i4 + 2] = n.b * 255; aN.array[i4 + 3] = 255 * (o.doi || .6)
    hetHat = Math.max(hetHat, t0 + duoi + o.song)
  }
  // một ngôi sao với đuôi liền. o: {song, co: nửa bề rộng, roi, can, duoi: giây, nhay: lấp lánh 0..1, doi, sang}
  const sao = (p, v, m, n, t0, o) => {
    const i = js, i3 = i * 3, i4 = i * 4
    js = (js + 1) % NS; moiS++
    sG.array[i3] = p.x; sG.array[i3 + 1] = p.y; sG.array[i3 + 2] = p.z; sV.array[i3] = v.x; sV.array[i3 + 1] = v.y; sV.array[i3 + 2] = v.z
    sK.array[i4] = t0; sK.array[i4 + 1] = o.song; sK.array[i4 + 2] = o.co; sK.array[i4 + 3] = o.roi || 0
    sE.array[i4] = o.can || .05; sE.array[i4 + 1] = o.duoi || .4; sE.array[i4 + 2] = o.nhay || 0; sE.array[i4 + 3] = Math.random() * 60
    sM.array[i4] = m.r * 255; sM.array[i4 + 1] = m.g * 255; sM.array[i4 + 2] = m.b * 255; sM.array[i4 + 3] = 255 * (o.sang || 1)
    sN.array[i4] = n.r * 255; sN.array[i4 + 1] = n.g * 255; sN.array[i4 + 2] = n.b * 255; sN.array[i4 + 3] = 255 * (o.doi || .6)
    hetDai = Math.max(hetDai, t0 + o.song + (o.duoi || .4))
  }
  const khoi = (p, co, mo, n) => {
    for (let j = 0; j < n; j++) {
      const i = ik, a = rr(0, TAU), q = rr(.3, 1) * co * .55
      ik = (ik + 1) % NK; moiK = 1
      kP.array.set([p.x + Math.cos(a) * q * .4, p.y + rr(-.4, .3) * co, p.z + Math.sin(a) * q * .4], i * 3); kV.array.set([Math.cos(a) * q, rr(-.2, .4) * q, Math.sin(a) * q], i * 3)
      const s = rr(9, 15); kK.array.set([gio.value + rr(.1, .7), s, co * rr(.8, 1.3), mo], i * 4); hetKhoi = Math.max(hetKhoi, gio.value + s + .3)
    }
  }
  // vị trí sau t giây, khớp công thức trong shader
  const viTri = (p, v, can, roi, t) => { const q = (1 - Math.exp(-can * t)) / can; return V(p.x + v.x * q, p.y + v.y * q - roi / can * (t - q), p.z + v.z * q) }
  const C = x => new T.Color(x)
  // hướng rải đều trên mặt cầu
  const huong = (i, n, lech = .35) => { const y = 1 - 2 * (i + .5) / n, a = i * 2.39996 + rr(-lech, lech), q = Math.sqrt(Math.max(0, 1 - y * y)); return V(q * Math.cos(a), y, q * Math.sin(a)) }
  const cap = c => [C(c[0]), C(c[1])]
  // toàn cảnh nhìn xa: ít sao hơn mà vẫn dày
  const it = n => Math.round(n * (DT ? 1 : 1.6) * (to.value > 1 ? .45 : 1))
  // rải n sao đều mọi hướng; lech: tốc độ từng sao so với r
  const chum = (p, n, v, a, b, m, k, t, o) => { for (let i = 0; i < n; i++) sao(p, huong(i, n).multiplyScalar(v * rr(a, b)), m, k, t, { ...o, song: o.song * rr(.86, 1.06) }) }

  // các kiểu nở: (tâm, bán kính, màu, thời điểm)
  const NO = {
    cau(p, r, c, t) {
      const [m, n] = cap(c), k = cap(chonMot(MAU))
      chum(p, it(340), r * 2.35, .94, 1.03, m, n, t, { song: 3, co: .62, roi: 6, can: 2.3, duoi: 1.5, doi: .66 })
      chum(p, it(80), r * 1, .9, 1.05, k[0], k[1], t, { song: 2.3, co: .62, roi: 6, can: 2.3, duoi: .9, doi: .6 })
    },
    cucru(p, r, c, t) { const [m, n] = cap(VANG); chum(p, it(320), r * 1.75, .78, 1.04, m, n, t, { song: 5.4, co: .56, roi: 10, can: 1.5, duoi: 2.8, nhay: .85, doi: .5 }) },
    lieu(p, r, c, t) {
      const [m, n] = cap(['#ffcb72', '#c4761c']), N1 = it(230)
      for (let i = 0; i < N1; i++) { const v = huong(i, N1).multiplyScalar(r * 1.75 * rr(.45, 1.05)); v.y = Math.abs(v.y) * .72 + r * .35; sao(p, v, m, n, t, { song: rr(6, 8), co: .52, roi: 15, can: 1.4, duoi: 4.4, nhay: .9, doi: .55 }) }
    },
    vong(p, r, c, t) {
      const [m, n] = cap(c), k = cap(chonMot(MAU.filter(x => x !== c))), N1 = it(170), q = new T.Quaternion().setFromEuler(new T.Euler(rr(-.9, .9), rr(0, PI), rr(-.7, .7)))
      for (let i = 0; i < N1; i++) { const a = i / N1 * TAU; sao(p, V(Math.cos(a), 0, Math.sin(a)).applyQuaternion(q).multiplyScalar(r * 2.4), m, n, t, { song: rr(2.7, 3), co: .75, roi: 5.4, can: 2.3, duoi: .9, doi: .65 }) }
      chum(p, it(150), r * 1.25, .92, 1.05, k[0], k[1], t, { song: 2.6, co: .6, roi: 5.4, can: 2.3, duoi: 1.1, doi: .6 })
    },
    hailop(p, r, c, t) {
      const a = cap(c), b = cap(chonMot(MAU.filter(x => x !== c)))
      chum(p, it(290), r * 2.4, .95, 1.03, a[0], b[0], t, { song: 3.2, co: .62, roi: 5.6, can: 2.3, duoi: 1.4, doi: .45 })
      chum(p, it(170), r * 1.35, .93, 1.05, b[0], a[0], t, { song: 3, co: .66, roi: 5.6, can: 2.3, duoi: 1.1, doi: .45 })
    },
    lachtach(p, r, c, t) {
      const [m, n] = cap(VANG), w = cap(BAC), N1 = it(210)
      for (let i = 0; i < N1; i++) {
        const v = huong(i, N1).multiplyScalar(r * 1.95 * rr(.72, 1.05)), s = rr(1.2, 1.7)
        sao(p, v, m, n, t, { song: s, co: .52, roi: 5, can: 1.8, duoi: 1.5, nhay: .5, doi: .7 })
        // hết đường bay thì mỗi sao nổ thành chùm chớp trắng li ti
        for (let j = 0; j < (DT ? 16 : 24); j++) { const u = s + 1.5 * Math.random() ** 1.4, q = viTri(p, v, 1.8, 5, Math.min(u, s + .7)), a = 1 + 2.4 * (u - s); hat(q.x + rr(-a, a), q.y + rr(-a, a), q.z + rr(-a, a), 0, -1, 0, w[0], w[1], t + u, { song: rr(.06, .19), co: j % 6 ? rr(.5, 1) : rr(1.6, 2.6), can: .5, doi: .9 }) }
      }
    },
    dua(p, r, c, t) {
      const [m, n] = cap(VANG), k = cap(c), N1 = 15
      for (let i = 0; i < N1; i++) {
        const a = i / N1 * TAU + rr(-.12, .12), v = V(Math.cos(a), i % 3 ? rr(.2, .7) : rr(.95, 1.5), Math.sin(a)).normalize().multiplyScalar(r * 1.75 * rr(.88, 1.05))
        // mỗi tàu lá là một bó dải dày, ngọn toé ra chùm màu
        for (let j = 0; j < it(9); j++) sao(p, v.clone().multiplyScalar(rr(.86, 1.04)).add(V(rr(-1, 1), rr(-1, 1), rr(-1, 1)).multiplyScalar(r * .07)), m, n, t, { song: rr(2.7, 3.3), co: j ? .75 : 1.5, roi: 8, can: 1.4, duoi: 1.9, nhay: j ? .6 : .15, doi: .55 })
        const q = viTri(p, v, 1.4, 8, 1.5); chum(q, it(9), r * .5, .6, 1.1, k[0], k[1], t + 1.5, { song: 1.3, co: .6, roi: 6, can: 2.4, duoi: .45, doi: .6 })
      }
    },
    traitim(p, r, c, t) {
      const [m, n] = cap(HONG), N1 = it(190), w = Math.atan2(cam.position.x - p.x, cam.position.z - p.z), cs = Math.cos(w), sn = Math.sin(w)
      for (let i = 0; i < N1; i++) { const a = i / N1 * TAU, x = Math.sin(a) ** 3, y = (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) / 15 + .1; for (const k of i % 2 ? [1] : [1, .6]) sao(p, V(x * cs, y, -x * sn).multiplyScalar(r * 2 * k), k < 1 ? n : m, k < 1 ? m : n, t, { song: rr(3, 3.4), co: k < 1 ? .65 : .9, roi: 3, can: 1.95, duoi: .6, doi: .7 }) }
    },
    tannho(p, r, c, t) {
      const [m, n] = cap(VANG), N1 = DT ? 13 : 17
      for (let i = 0; i < N1; i++) {
        const v = huong(i, N1).multiplyScalar(r * 1.75 * rr(.75, 1.05)), s = rr(.75, 1.35), q = viTri(p, v, 1.7, 4, s), k = cap(MAU[i % MAU.length])
        sao(p, v, m, n, t, { song: s, co: .7, roi: 4, can: 1.7, duoi: .7, nhay: .6 }); hat(q.x, q.y, q.z, 0, 0, 0, TRANG, k[0], t + s, { song: .22, co: r * .4, loe: 1, doi: .2 }, 0, .4)
        chum(q, it(46), r * 1.15, .85, 1.05, k[0], k[1], t + s, { song: 1.35, co: .55, roi: 5, can: 2.5, duoi: .5, doi: .6 })
      }
    },
  }
  const TRANG = C('#fff1d6')
  // mấy quả mới nhất hắt sáng lên trời và khói: [tâm, màu, lúc nổ, độ mạnh]
  const SANG = []
  let iSang = 0
  // chớp sáng ở tâm rồi quầng màu nán lại; r: bán kính quả
  const loe = (p, r, m, t) => {
    // đang có nhiều quả cùng cháy thì chớp nhỏ lại
    let n = 0; for (const x of SANG) if (t - x[2] < 1.5) n++
    const bot = 1 / (1 + .45 * n)
    hat(p.x, p.y, p.z, 0, 0, 0, TRANG, m, t, { song: .24, co: r * .9, loe: 1, doi: .3 }, 0, .8 * bot); hat(p.x, p.y, p.z, 0, 0, 0, m, m, t, { song: .7, co: r * 2.6, loe: 1 }, 0, .13 * bot); hat(p.x, p.y, p.z, 0, -1, 0, m, m, t, { song: 2.2, co: r * 3, loe: 1, can: .5 }, 0, .05 * bot) }

  // ===== ánh sáng soi xuống đất: sửa đèn trời ngay trước khi vẽ, vẽ xong trả lại, nên không đụng ánh sáng của các chương =====
  let chop = 0, tang = 0, giuDen = null
  const choM = new T.Color(1, .9, .7), tamN = V(0, 60, 0), DEN = { he: null, nang: null }
  const timDen = () => { for (const o of sc.children) { if (o.isHemisphereLight && !DEN.he) DEN.he = o; if (o.isDirectionalLight && !DEN.nang) DEN.nang = o } }
  const truoc0 = sc.onBeforeRender, sau0 = sc.onAfterRender
  sc.onBeforeRender = function (...a) {
    truoc0.apply(this, a)
    if (tang++ || chop < .012) return
    if (!DEN.he) timDen()
    const { he, nang } = DEN, k = Math.min(1.5, chop)
    giuDen = { hc: he.color.clone(), hg: he.groundColor.clone(), hi: he.intensity, nc: nang && nang.color.clone(), ni: nang && nang.intensity, np: null }
    he.color.lerp(choM, Math.min(.75, k * .7)); he.groundColor.lerp(choM, Math.min(.3, k * .25)); he.intensity += k * .95
    if (nang) { nang.color.lerp(choM, Math.min(.9, k)); nang.intensity += k * 1.9; if (!nang.castShadow) { giuDen.np = nang.position.clone(); nang.position.lerp(tamN.clone().sub(cam.position).setLength(60).add(nang.target.position), Math.min(1, k * 1.4)); nang.updateMatrixWorld() } }
  }
  sc.onAfterRender = function (...a) {
    sau0.apply(this, a)
    if (--tang || !giuDen) return
    const { he, nang } = DEN, q = giuDen
    giuDen = null; he.color.copy(q.hc); he.groundColor.copy(q.hg); he.intensity = q.hi
    if (nang) { nang.color.copy(q.nc); nang.intensity = q.ni; if (q.np) { nang.position.copy(q.np); nang.updateMatrixWorld() } }
  }

  // ===== tiếng theo khoảng cách =====
  let soTieng = 0, daXep = null
  const phai = V(0, 0, 0)
  const keuTai = (ten, p, tre, v, tocDo = 1, gan = 75) => {
    const l = loa && loa()
    if (!l || soTieng > (DT ? 22 : 36)) return
    const K = BO(l.ac), d = Math.max(4, p.distanceTo(cam.position)), xa = d / 340
    if (!K.co(ten) && soTieng > 3) return
    phai.set(1, 0, 0).applyQuaternion(cam.quaternion)
    const pan = Math.max(-.8, Math.min(.8, ((p.x - cam.position.x) * phai.x + (p.z - cam.position.z) * phai.z) / d * .9)), to = v * Math.pow(Math.min(1, gan / d), .85)
    if (to < .012) return
    const s = K.no(ten, l.ac.currentTime + tre + xa, to, l.ra, tocDo, { pan, loc: Math.max(520, 11000 * Math.exp(-d / 120)) })
    soTieng++; const cu = s.onended; s.onended = () => { soTieng--; cu && cu() }
  }
  // tính sẵn các tiếng pháo khi đã có loa
  const xepTieng = () => { const l = loa && loa(); if (l && daXep !== l.ac) { daXep = l.ac; BO(l.ac).xep(['pphong', 'prit1', 'pno1', 'pno2', 'plach', 'prit2', 'prit3', 'pno3', 'pxa', 'psoi']) } }

  // ===== bắn =====
  let khungDau = 5
  const HANG = [], THUONG = ['cau', 'cau', 'hailop', 'hailop', 'cucru', 'cucru', 'vong', 'lachtach', 'dua', 'lieu', 'tannho']
  const no = (p, kieu, k, mau) => {
    const r = (to.value > 1 ? 18 : 28) * k, c = mau || chonMot(MAU), t = gio.value, d = p.distanceTo(cam.position)
    NO[kieu](p, r, c, t); const m = C(kieu === 'cucru' || kieu === 'lieu' || kieu === 'dua' || kieu === 'lachtach' ? VANG[0] : kieu === 'traitim' ? HONG[0] : c[0])
    loe(p, r, m, t); khoi(p, r * .8, .17, to.value > 1 ? 2 : DT ? 6 : 10)
    SANG[iSang] = [p, m, t, Math.min(1.6, .5 + .5 * k) / (1 + (d / 260) ** 2)]; iSang = (iSang + 1) % SO_LOE
    const s = (.6 + .5 * k) / (1 + (d / 150) ** 2); if (s > chop * .5) { choM.copy(m).lerp(TRANG, .35); tamN.copy(p) } chop = Math.min(1.5, chop + s)
    // xa thì tiếng ầm trầm, gần thì đanh
    if (d > 190) keuTai('pxa', p, 0, .85 * Math.min(1.3, k), rr(.85, 1.15), 80)
    else keuTai(k < .75 ? 'pno3' : Math.random() < .55 ? 'pno1' : 'pno2', p, 0, .78 * Math.min(1.25, .55 + .45 * k), rr(.84, 1.12), 90)
    if (kieu === 'lachtach') { keuTai('plach', p, 1.05, .5, rr(.9, 1.15)); keuTai('plach', p, 1.3, .3, rr(1.1, 1.3)) }
    else if (kieu === 'cucru' || kieu === 'lieu') keuTai('psoi', p, .7, .22, rr(.85, 1.05))
    else if (kieu === 'tannho') for (let i = 0; i < 5; i++) keuTai('pno3', p, rr(.62, .95), .26, rr(1.1, 1.5))
  }
  // bắn từ viTri lên; o: {kieu, cao, co, dich: [x,z] lệch của điểm nở, mau, rit: false để không rít}
  const ban = (vt, o = {}) => {
    const kieu = NO[o.kieu] ? o.kieu : chonMot(THUONG), h = o.cao || rr(36, 58), k = o.co || rr(.85, 1.25), T1 = Math.min(2.6, 1.05 + h / 62) * rr(.95, 1.05), can = .05
    const p = V(vt.x, vt.y || 0, vt.z), g0 = 2 * h / T1 / T1 * 1.02, dx = (o.dich ? o.dich[0] : rr(-3, 3)), dz = (o.dich ? o.dich[1] : rr(-3, 3)), v = V(dx / T1, 2 * h / T1 * 1.02, dz / T1), t = gio.value, m = C('#ffd9a0'), n = C('#ff7a1e')
    // đầu quả pháo kéo vệt vàng, dọc đường rớt tia lửa
    sao(p, v, C('#ffe2b0'), n, t, { song: T1, co: .8, roi: g0, can, duoi: .7, nhay: .55, doi: .95 })
    const nd = to.value > 1 ? 0 : DT ? 26 : 60
    for (let i = 0; i < nd; i++) { const u = T1 * (i + Math.random()) / nd, q = viTri(p, v, can, g0, u); hat(q.x, q.y, q.z, rr(-1.4, 1.4), rr(-4, -.5), rr(-1.4, 1.4), m, n, t + u, { song: rr(.35, .95) * (1.15 - .4 * u / T1), co: rr(.28, .5), roi: 3, can: 1.6, nhay: 2, doi: .4, sang: .8 }) }
    const e = viTri(p, v, can, g0, T1); HANG.push([t + T1, e, kieu, k, o.mau])
    khoi(p.clone().setY(p.y + .6), 1.6, .16, 1)
    keuTai('pphong', p, 0, .5, rr(.9, 1.15), 30)
    if (o.rit !== false && Math.random() < .85) { const c = chonMot(['prit1', 'prit1', 'prit2', 'prit3']); keuTai(c, viTri(p, v, can, g0, T1 * .6), .06, .2, 2 / (T1 - .1), 48) }
    return T1
  }
  // giàn phun hoa dưới đất: tia lửa bắc trào lên cao chừng "cao" mét
  const mP = [C('#fff3d6'), C('#ffd23a'), C('#ffa030')], mT = C('#ff6a18')
  const phun = (p, cao, so) => {
    for (let i = 0; i < so; i++) { const a = rr(0, TAU), q = rr(0, .26) * cao, v0 = Math.sqrt(2 * 7 * cao) * rr(.72, 1.12); hat(p.x, p.y, p.z, Math.cos(a) * q, v0, Math.sin(a) * q, mP[i % 3], mT, gio.value + rr(0, .1), { song: rr(.8, 1.35), co: rr(.1, .2), roi: 7.5, can: .7, nhay: 1, doi: .55 }) }
  }
  const taiLen = (ds, dau, so, tong, ca) => { for (const a of ds) { a.clearUpdateRanges(); if (so < tong && !ca) { const b = (dau - so + tong) % tong, c = Math.min(so, tong - b); a.addUpdateRange(b * a.itemSize, c * a.itemSize); if (c < so) a.addUpdateRange(0, (so - c) * a.itemSize) } a.needsUpdate = true } }
  const buoc = dt => {
    const t = gio.value
    xepTieng()
    for (let i = HANG.length - 1; i >= 0; i--) if (t >= HANG[i][0]) { const [, p, kieu, k, mau] = HANG[i]; HANG.splice(i, 1); no(p, kieu, k, mau) }
    if (moi) { taiLen(DS, ip, Math.min(moi, N), N, caBang); moi = 0; caBang = false }
    if (moiS) { taiLen(DSS, js, Math.min(moiS, NS), NS, caBangS); moiS = 0; caBangS = false }
    if (moiK) { for (const a of [kP, kV, kK]) a.needsUpdate = true; moiK = 0 }
    // vài khung đầu vẫn vẽ (chưa có hạt nào) để máy dựng sẵn shader, lúc bắn quả đầu không khựng
    if (khungDau > 0) khungDau--
    hatM.visible = t < hetHat || khungDau > 0; khoiM.visible = t < hetKhoi || khungDau > 0; daiM.visible = t < hetDai || khungDau > 0
    chop *= Math.exp(-dt * 3.2)
    // chớp tắt nhanh, rồi ánh các sao còn cháy tắt chậm
    let cong = 0
    for (let i = 0; i < SANG.length; i++) { const [p, m, t0, a] = SANG[i], u = t - t0, w = u < 0 || u > 5 ? 0 : a * (1.5 * Math.exp(-u * 9) + .5 * Math.exp(-u * 1.3)); LP.value[i].copy(p); LM.value[i].copy(m).multiplyScalar(w); cong += w }
    if (cong > 1.4) for (const x of LM.value) x.multiplyScalar(1.4 / cong)
    troiM.visible = to.value <= 1 && cong > .02 || khungDau > 0
    // khói bắt màu sương của trời lúc đó, và hắt màu quả pháo vừa nổ
    const f = sc.fog ? sc.fog.color : null, q = chop * .3
    sang.value.setRGB((f ? f.r * .9 : 0) + .026 + choM.r * q, (f ? f.g * .9 : 0) + .028 + choM.g * q, (f ? f.b * .9 : 0) + .026 + choM.b * q)
  }
  // dọn sạch trời
  const don = () => { HANG.length = 0; chop = 0; aK.array.fill(-99); caBang = true; aK.clearUpdateRanges(); aK.needsUpdate = true; kK.array.fill(-99); kK.needsUpdate = true; sK.array.fill(-99); sK.clearUpdateRanges(); sK.needsUpdate = true; caBangS = true; SANG.length = iSang = 0; for (const x of LM.value) x.setRGB(0, 0, 0); hetHat = hetKhoi = hetDai = 0; moi = moiS = 0 }
  const PH = { ban, phun, buoc, don, hat, no, get giay() { return gio.value }, get chop() { return chop }, choM, dem: () => HANG.length }
  PHAO.v = PH
  return PH
}

// ===== màn pháo hoa giao thừa =====
// Kịch bản: [giây, kiểu, x, z, cao, cỡ, số màu]; toạ độ theo khung Đền Đông, người xem đứng trước cửa nhìn về -x (sau đền)
const dungMan = () => {
  const L = [], b = (t, kieu, x, z, cao, co, m) => L.push([t, kieu, x, z, cao, co, m])
  // mở đầu: thưa, từng quả một, để nghe tiếng rít và tiếng dội
  b(0, 'cucru', -98, 0, 84, 1.4); b(4.2, 'cau', -92, -34, 74, 1.05, 0); b(4.9, 'cau', -92, 34, 74, 1.05, 1); b(8, 'hailop', -100, 2, 88, 1.3, 3); b(10.6, 'lieu', -96, -26, 88, 1.2); b(12.4, 'vong', -94, 30, 78, 1.1, 4)
  // vào nhịp: từng chùm ba đối xứng hai bên, thêm một tầng thấp
  for (const [t, k, m] of [[16, 'cau', 2], [21.5, 'hailop', 5], [27, 'vong', 7]]) { b(t, k, -94, -42, 70, .95, m); b(t + .4, k, -94, 42, 70, .95, m); b(t + 1.3, k, -104, 0, 96, 1.3, (m + 1) % 8); b(t + 2.2, 'cau', -88, -18, 56, .7, (m + 3) % 8); b(t + 2.5, 'cau', -88, 18, 56, .7, (m + 4) % 8); b(t + 3.4, 'lachtach', -94, rr(-20, 20), 82, 1.05) }
  b(32.5, 'dua', -94, -32, 78, 1.15, 2); b(33, 'dua', -94, 32, 78, 1.15, 0); b(35, 'tannho', -102, 0, 90, 1.3); b(38, 'traitim', -94, 0, 80, 1.15); b(39.6, 'traitim', -94, -40, 66, .8); b(39.9, 'traitim', -94, 40, 66, .8)
  // lắng: vàng rủ chậm
  b(43.5, 'lieu', -100, 0, 98, 1.5); b(47, 'cucru', -94, -36, 78, 1.1); b(48.4, 'cucru', -94, 36, 78, 1.1)
  // cao trào: dồn dần, xen ba tầng thấp, giữa, cao, quét từ trái sang phải rồi ngược lại
  const TANG = [[-88, 54, .72], [-96, 78, 1], [-110, 104, 1.3]], K3 = [['cau', 'vong', 'hailop', 'cau'], ['hailop', 'lachtach', 'cau', 'dua', 'tannho'], ['cau', 'cucru', 'hailop', 'lachtach']]
  for (let t = 53, i = 0; t < 76; i++) { const u = (t - 53) / 23, j = (i * 2 + (i / 3 | 0)) % 3, [x, y, c] = TANG[j]; b(t, K3[j][(i / 3 | 0) % K3[j].length], x, Math.sin(i * 1.9) * (30 + 22 * u), y + rr(-7, 7), c * (.95 + .15 * u), (i * 3) % 8); t += .62 - .26 * u }
  // kết: ba đợt vàng phủ kín trời, một quả lớn sau cùng
  for (let j = 0; j < 3; j++) for (let i = -2 + j % 2; i <= 2 - j % 2; i++) b(77 + j * 2 + Math.abs(i) * .16, j === 1 ? 'lachtach' : 'cucru', -100, i * 26, 72 + j * 13, 1.05 + .15 * j)
  b(84.6, 'cucru', -112, 0, 108, 2.1)
  return L.sort((a, b) => a[0] - b[0])
}
// dl(x,z,y): đổi toạ độ khung đền ra thế giới. Trả về buoc(q): q giây kể từ lúc bắt đầu màn
export const taoManGiaoThua = ({ PH, dl, rai }) => {
  let L = null, i = 0, cu = -9, tiep = 0
  return {
    dai: 88,
    buoc(q) {
      if (q < cu - .5 || q > cu + 3 || !L) { L = dungMan(); i = 0; while (i < L.length && L[i][0] < q - 1) i++; tiep = 92 }
      cu = q
      while (i < L.length && L[i][0] <= q) { const [, kieu, x, z, cao, co, m] = L[i++]; PH.ban(dl(x, z), { kieu, cao, co, dich: [0, 0], mau: m === undefined ? undefined : MAU[m], rit: q < 54 || i % 3 === 0 }) }
      // tan màn: khắp làng lác đác vài quả, thưa dần
      if (q > tiep) { tiep = q + rr(1.5, 4) * (q > 260 ? 3 : 1); rai() }
    },
  }
}

// ===== mục "Bắn pháo hoa" khi đi dạo =====
// Nơi không được bắn: thêm hàm (ctx) => true vào đây
export const CAM_BAN = [c => trongNghiaTrang(c.s, c.d)]
export const duocBan = c => !CAM_BAN.some(f => f(c))
let ctxNay = null, bangO = null, ong = null, lanBan = 0
MOI_KHUNG.push((dt, c) => { ctxNay = c })
const NHAC_CAM = 'Trong nghĩa trang mình giữ yên lặng, ra ngoài rồi hãy bắn.'
// Bắn một quả từ chỗ đứng, nở ở phía trước mặt
export const banTay = (ctx, kieu) => {
  const P = PHAO.v, t = performance.now()
  if (!P || t - lanBan < 220) return false
  if (!duocBan(ctx)) { ctx.k.noi(NHAC_CAM, 4); return false }
  lanBan = t
  const w = ctx.huong, sx = -Math.sin(w), sz = -Math.cos(w), y = ctx.p.y || 0, x = ctx.p.x + sx * 4, z = ctx.p.z + sz * 4, { T, sc } = ctx.k
  if (!ong) { ong = new T.Mesh(new T.CylinderGeometry(.09, .11, .62, 12, 1, true), new T.MeshStandardMaterial({ color: 0xb8281f, roughness: .7, side: 2 })); sc.add(ong) }
  ong.position.set(x, y + .31, z); ong.visible = true
  const xa = rr(74, 84), ben = rr(-9, 9); P.ban({ x, y: y + .5, z }, { kieu, cao: rr(70, 78), co: 1.1, dich: [sx * xa + sz * ben, sz * xa - sx * ben] }); P.phun({ x, y: y + .6, z }, 1.2, 14)
  return true
}
// Vẽ hình nhỏ cho từng kiểu bằng nét canvas
export const hinhKieu = (c, w, ma) => {
  const r = w * .4, tia = (n, f) => { for (let i = 0; i < n; i++) f(i / n * TAU, i) }, cham = (x, y, q, m) => { c.fillStyle = m; c.beginPath(); c.arc(x, y, q, 0, TAU); c.fill() }, V = '#ffd27a', D = '#ff6a4a', X = '#7cc4ff'
  c.save(); c.translate(w / 2, w / 2); c.lineCap = 'round'; c.lineWidth = w * .045; c.strokeStyle = V
  const net = (...d) => { c.beginPath(); c.moveTo(d[0], d[1]); d.length > 4 ? c.quadraticCurveTo(d[2], d[3], d[4], d[5]) : c.lineTo(d[2], d[3]); c.stroke() }
  if (ma === 'cau') { tia(12, a => cham(Math.cos(a) * r, Math.sin(a) * r, w * .045, D)); tia(8, a => cham(Math.cos(a) * r * .55, Math.sin(a) * r * .55, w * .035, V)) }
  else if (ma === 'cucru') tia(10, a => net(0, -r * .3, Math.cos(a) * r * .8, Math.sin(a) * r * .7 - r * .5, Math.cos(a) * r, Math.sin(a) * r * .55 + r * .45))
  else if (ma === 'lieu') for (let i = -3; i <= 3; i++) net(0, -r * .7, i * r * .3, -r * 1.1, i * r * .33, r * (.95 - .06 * i * i))
  else if (ma === 'vong') { tia(14, a => cham(Math.cos(a) * r, Math.sin(a) * r * .45, w * .045, X)); cham(0, 0, w * .09, V) }
  else if (ma === 'hailop') { tia(12, a => cham(Math.cos(a) * r, Math.sin(a) * r, w * .045, X)); tia(7, a => cham(Math.cos(a) * r * .5, Math.sin(a) * r * .5, w * .055, D)) }
  else if (ma === 'lachtach') tia(9, (a, i) => { const x = Math.cos(a) * r * .75, y = Math.sin(a) * r * .75, q = w * (i % 2 ? .07 : .05); c.strokeStyle = '#fff'; net(x - q, y, x + q, y); net(x, y - q, x, y + q) })
  else if (ma === 'dua') { c.lineWidth = w * .07; for (const a of [-2.7, -2.1, -1.57, -1.04, -.44]) net(0, 0, Math.cos(a) * r * .8, Math.sin(a) * r * 1.1, Math.cos(a) * r * 1.05, Math.sin(a) * r * .5 + r * .1) }
  else if (ma === 'traitim') tia(18, a => cham(Math.sin(a) ** 3 * r, -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) / 16 * r, w * .045, '#ff6a8e'))
  else tia(5, (a, i) => { for (let j = 0; j < 5; j++) { const b = j / 5 * TAU; cham(Math.cos(a) * r * .68 + Math.cos(b) * r * .28, Math.sin(a) * r * .68 + Math.sin(b) * r * .28, w * .034, [D, V, X, '#ff8ad0', '#8dffb0'][i]) } })
  c.restore()
}
const dongBang = () => { if (bangO) bangO.classList.remove('co'); if (ong) ong.visible = false; if (ctxNay) ctxNay.k.ngua(0) }
// Mở hàng nút chọn kiểu ở mép dưới, trời vẫn thoáng để nhìn
export const moBanPhao = ctx => {
  if (!duocBan(ctx)) { ctx.k.noi(NHAC_CAM, 4); return }
  ctxNay = ctx
  if (!bangO) {
    const s = document.createElement('style')
    s.textContent = `#bph{position:fixed;right:calc(var(--p) + 6px);bottom:calc(var(--d) + 8px);display:none;grid-template-columns:repeat(5,auto);gap:6px;z-index:4}#bph.co{display:grid}#bph button{display:flex;align-items:center;gap:6px;min-height:44px;padding:0 11px 0 7px;font:600 13px "Noto Sans",system-ui,sans-serif;color:#fff4dc;background:var(--then);border:1px solid #e0b26499;border-radius:22px;cursor:pointer;touch-action:manipulation;white-space:nowrap}#bph button:active{background:#8e1f1c}#bph canvas{position:static;width:28px;height:28px;flex:none}#bph .xong{justify-content:center;background:linear-gradient(#d23a2a,#9c1d16);border-color:#ffd98a;padding:0 12px}body:has(#bph.co) #loi{bottom:calc(var(--d) + 112px)}body:has(#bph.co) :is(#viec,#phao,#xm,#goi){visibility:hidden}body.dt #bph{bottom:calc(var(--d) + 8px + var(--nh,0px))}body:not(.choi) #bph,.toancanh #bph{display:none}`
    document.head.append(s)
    bangO = document.createElement('div'); bangO.id = 'bph'
    for (const { ma, ten } of KIEU) {
      const b = document.createElement('button'), v = document.createElement('canvas'); v.width = v.height = 84; hinhKieu(v.getContext('2d'), 84, ma); b.append(v, ten)
      b.onclick = () => { if (ctxNay && banTay(ctxNay, ma)) ctxNay.k.ngua(.57) }
      bangO.append(b)
    }
    const x = document.createElement('button'); x.className = 'xong'; x.textContent = 'Xong'; x.onclick = dongBang; bangO.append(x); document.body.append(bangO)
  }
  bangO.classList.add('co'); ctx.k.ngua(.57)
}
VONG.push({ ma: 'phao', ten: 'Bắn pháo hoa', nhom: 'lam', hinh: (c, w) => hinhKieu(c, w, 'cau'), co: () => !ctxNay || duocBan(ctxNay), lam: moBanPhao })
