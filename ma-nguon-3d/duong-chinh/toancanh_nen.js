// Toàn cảnh, phần nền: hai tấm ảnh đất (gần rõ, xa rộng), tấm ánh đèn đêm, vật liệu chung và mặt nước
import * as T from 'three'
import { DT } from './do_vat.js'
import * as SO from './toancanh_so.js'

// vùng ảnh gần và xa, đơn vị điểm ảnh vệ tinh: [x, y, cạnh]
// DONG: nghĩa trang Quả Linh và đường sau nghĩa trang; HAT_: vùng tấm đèn đêm
export const GAN = [300, -80, 1260], XA = [-1500, -1700, 4600], DONG = [1515, 266, 560], HAT_ = [282, -184, 1746]
const toi = ([x, y, c]) => new T.Vector3((x - 750) / .9, (y - 500) / .9, c / .9)

// ----- số chung cho mọi vật liệu trong toàn cảnh
export const U = {
  gio: { value: 0 }, dem: { value: 0 }, den: { value: 1 }, anh: { value: null }, vung: { value: toi(HAT_) }, vungGan: { value: toi(GAN) }, vungDong: { value: toi(DONG) }, vungXa: { value: toi(XA) },
  troiA: { value: new T.Color(.74, .82, .88) }, troiB: { value: new T.Color(.24, .44, .74) }, nangH: { value: new T.Vector3(-.6, .5, .5) }, nangM: { value: new T.Color(1, .8, .5) }
}
export const NHIEU = `float bam(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float nh(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(bam(i),bam(i+vec2(1,0)),f.x),mix(bam(i+vec2(0,1)),bam(i+vec2(1,1)),f.x),f.y);}
`
// bóng mây trôi rất nhạt trên đồng, trên mái
const MAY = `float mayBong(vec2 p){float m=nh(p*.0031+vec2(gio*.012,gio*.005))*.7+nh(p*.009+vec2(gio*.018,0.))*.3;return 1.-.3*smoothstep(.5,.78,m);}
`
// đèn hắt: lấy từ tấm ánh đèn theo chỗ đứng, tắt dần theo độ cao
const HAT = `vec2 qd=(wT.xz-vung.xy)/vung.z;vec3 hat=vec3(0.);if(dem>.01&&qd.x>0.&&qd.y>0.&&qd.x<1.&&qd.y<1.)hat=texture2D(anh,vec2(qd.x,1.-qd.y)).rgb;
`
// Gắn phần chung vào vật liệu: bóng mây ban ngày, đèn hắt và cửa sổ sáng ban đêm.
// kieu: 'nha' màu đỉnh 8 bit kèm độ sáng đêm, 'cay' màu theo từng cây, 'dat' lấy màu từ hai tấm ảnh đất
export const ganChung = (m, kieu, them) => {
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, { gio: U.gio, dem: U.dem, den: U.den, anh: U.anh, vung: U.vung }, them)
    s.vertexShader = 'varying vec3 wT;varying float sT;uniform float gio;\n' + s.vertexShader
      .replace('#include <color_vertex>', kieu === 'nha' ? 'vColor=vec4(color.rgb*color.rgb,abs(normal.y));sT=color.a;{float xg=max(0.,vColor.g-max(vColor.r,vColor.b)*1.2);vColor.rgb=mix(vColor.rgb,vec3(.86,.95,.42)*(vColor.g*.95+.03),step(.9,abs(normal.y))*min(1.,xg*7.));}if(abs(normal.y)<.6)vColor.rgb*=mix(.5,1.,clamp(position.y/5.,0.,1.));' : '#include <color_vertex>\nsT=0.;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
#ifdef USE_INSTANCING
vec4 w4=modelMatrix*instanceMatrix*vec4(transformed,1.);
#else
vec4 w4=modelMatrix*vec4(transformed,1.);
#endif
wT=w4.xyz;` + (kieu === 'cay' ? 'transformed.x+=sin(gio*1.3+w4.x*.21+w4.z*.17)*.05*max(0.,position.y-1.);' : ''))
    s.fragmentShader = `uniform float gio,dem,den;uniform sampler2D anh;uniform vec3 vung;varying vec3 wT;varying float sT;\n${kieu === 'dat' ? 'uniform sampler2D datGan,datXa,datDong;uniform vec3 vungXa,vungGan,vungDong;\n' : ''}${NHIEU}${MAY}` + s.fragmentShader
      .replace('#include <color_fragment>', kieu === 'dat' ? `vec2 q0=(wT.xz-vungXa.xy)/vungXa.z,q1=(wT.xz-vungGan.xy)/vungGan.z,q2=(wT.xz-vungDong.xy)/vungDong.z;
vec3 cx=q0.x>0.&&q0.y>0.&&q0.x<1.&&q0.y<1.?texture2D(datXa,vec2(q0.x,1.-q0.y)).rgb:vec3(.17,.2,.09);
vec2 e=min(q1,1.-q1);float tr=smoothstep(0.,.03,min(e.x,e.y));if(tr>0.)cx=mix(cx,texture2D(datGan,vec2(q1.x,1.-q1.y)).rgb,tr);
e=min(q2,1.-q2);tr=smoothstep(0.,.05,min(e.x,e.y));if(tr>0.)cx=mix(cx,texture2D(datDong,vec2(q2.x,1.-q2.y)).rgb,tr);
float xaM=distance(cameraPosition,wT);cx*=1.+(nh(wT.xz*.35)*.5+nh(wT.xz*1.3)*.5-.5)*.42*smoothstep(1500.,250.,xaM);
diffuseColor.rgb=cx;` : kieu === 'nha' ? `#include <color_fragment>
// mái ngói, mái tôn: gợn hàng theo chiều dốc khi nhìn gần
float xaM=distance(cameraPosition,wT);diffuseColor.rgb*=.94+.12*nh(wT.xz*.8+wT.y);
if(xaM<420.){float g=fract(wT.y*3.1);diffuseColor.rgb*=1.-.16*smoothstep(420.,140.,xaM)*step(.62,g)*step(2.2,wT.y)*step(.2,vColor.a)*step(vColor.a,.985);}
// ruộng, bãi cỏ của cảnh thật: chia thửa, luống và loang màu
if(vColor.a>.985&&wT.y<.5&&vColor.g>vColor.r*1.03){vec2 q=vec2(.95*wT.x+.31*wT.z,.95*wT.z-.31*wT.x);float l=(nh(wT.xz*.07)*.6+nh(wT.xz*.5)*.4-.5);diffuseColor.rgb*=1.+l*.7;
if(vColor.g<vColor.r*1.55){vec2 c=q/vec2(36.,62.),f=abs(fract(c)-.5);float b=bam(floor(c)+3.);diffuseColor.rgb*=mix(vec3(.62,.82,.55),vec3(1.2,1.02,.95),b);
diffuseColor.rgb*=1.-.2*smoothstep(520.,160.,xaM)*step(.5,fract((b>.5?q.x:q.y)*.42));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.2,.25,.1),.6*step(.488,max(f.x,f.y*1.01)));}}` : `#include <color_fragment>
// tán lá: đốm sáng tối, mép tán khuyết lỗ chỗ cho bớt tròn
float xaM=distance(cameraPosition,wT),la=nh(wT.xz*1.9+wT.y*2.3)*.55+nh(wT.zx*4.7-wT.y*4.1)*.45;
if(xaM<520.&&la<.62*pow(1.-abs(dot(normalize(vNormal),normalize(vViewPosition))),1.6)*smoothstep(520.,260.,xaM))discard;
diffuseColor.rgb*=.8+.4*nh(wT.xz*1.1+wT.y*1.7);diffuseColor.rgb*=1.+(la-.5)*1.1*smoothstep(700.,200.,xaM);`)
      .replace('#include <emissivemap_fragment>', `${HAT}float cao=exp(-max(0.,wT.y-1.5)*.17);
totalEmissiveRadiance+=dem*den*(hat*(diffuseColor.rgb*1.5+.035)*cao*2.2${kieu === 'nha' ? '+(sT>.75?vColor.rgb*1.3:sT>.02?mix(vec3(1.,.42,.1),vec3(1.,.62,.26),fract(sT*37.))*(sT*2.1):vec3(0.))' : ''});
diffuseColor.rgb*=mix(mayBong(wT.xz),1.,dem);diffuseColor.rgb=mix(diffuseColor.rgb,dot(diffuseColor.rgb,vec3(.3,.55,.15))*vec3(.86,.94,1.06),dem*.5);`)
  }
  m.customProgramCacheKey = () => 'tc-' + kieu
  return m
}

// ----- số ngẫu nhiên có hạt giống riêng, không đụng dãy của làng
export const taoSo = s => { const R = () => (s = s * 16807 % 2147483647) / 2147483647; return { R, rr: (a, b) => a + (b - a) * R(), ch: a => a[R() * a.length | 0] } }
export const trong = (x, y, P) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const a = P[i], b = P[j]; if (a[1] > y !== b[1] > y && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) c = !c } return c }
// dải theo đường gấp khúc: đa giác khép kín bề rộng w
export const dai = (P, w) => { const L = [], Q = []; P.forEach((p, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, x = -(b[1] - a[1]) / l * w / 2, y = (b[0] - a[0]) / l * w / 2; L.push([p[0] + x, p[1] + y]); Q.push([p[0] - x, p[1] - y]) }); return L.concat(Q.reverse()) }

const canvas = n => { const c = document.createElement('canvas'); c.width = c.height = n; return c }
const vanh = c => { const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t }

// Vẽ một tấm đất. vg: vùng; n: cỡ ảnh; ky: có vẽ luống, gốc rạ hay không; tl: {nuoc, duongThat, nhaAo (dấu nhà), ngo}
export function* veDat(vg, n, ky, tl) {
  const cv = canvas(n), c = cv.getContext('2d'), k = n / vg[2], { R, rr, ch } = taoSo(77)
  c.setTransform(k, 0, 0, k, -vg[0] * k, -vg[1] * k); c.lineJoin = c.lineCap = 'round'
  const net = (P, w, m) => { c.beginPath(); P.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.lineWidth = w; c.strokeStyle = m; c.stroke() }
  const da = (P, m) => { c.beginPath(); P.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); c.fillStyle = m; c.fill() }
  c.fillStyle = '#5f6d3a'; c.fillRect(vg[0], vg[1], vg[2], vg[2])
  // ruộng chia ô: phía tây ô nhỏ xanh, phía đông ô lớn đất cày. Hai lưới nghiêng theo bờ vùng trong ảnh.
  const XANH = ['#5d7a38', '#6d8a40', '#4f6d33', '#7b9448', '#587541', '#8a9c50', '#486433'], NAU = ['#83704e', '#8f7c58', '#776549', '#9a8660', '#6f6245', '#7d7a4c', '#8b8453']
  const luoi = (goc, ox, oy, rong, d0, d1, mau, xanh) => {
    c.save(); c.translate(ox, oy); c.rotate(goc)
    // mỗi dải ruộng một hạt giống riêng theo số thứ tự: ba tấm đất chồng lên nhau vẫn khớp từng thửa
    const B = 4600
    for (let i = -Math.ceil(B / rong), x = i * rong; x < B; x = ++i * rong) for (let y = -B, { R, rr, ch } = taoSo(90001 + i * 131 + rong); y < B;) {
      const h = rr(d0, d1), m = R() < xanh ? ch(XANH) : ch(mau), l = R(), g = R()
      const X = ox + (x + rong / 2) * Math.cos(goc) - (y + h / 2) * Math.sin(goc), Y = oy + (x + rong / 2) * Math.sin(goc) + (y + h / 2) * Math.cos(goc)
      if (X > vg[0] - 90 && Y > vg[1] - 90 && X < vg[0] + vg[2] + 90 && Y < vg[1] + vg[2] + 90) {
        c.fillStyle = m; c.fillRect(x + .9, y + .9, rong - 1.8, h - 1.8)
        c.strokeStyle = '#8d9a5a'; c.lineWidth = .7; c.strokeRect(x + .5, y + .5, rong - 1, h - 1)
        if (ky) {
          c.strokeStyle = l < .5 ? 'rgba(30,40,14,.22)' : 'rgba(205,205,140,.16)'; c.lineWidth = .55; c.beginPath()
          if (g < .7) for (let q = x + 3; q < x + rong - 2; q += 2.6) { c.moveTo(q, y + 2); c.lineTo(q, y + h - 2) } else for (let q = y + 3; q < y + h - 2; q += 2.6) { c.moveTo(x + 2, q); c.lineTo(x + rong - 2, q) }
          c.stroke()
        }
      }
      y += h
    }
    c.restore()
  }
  c.save(); luoi(.735, 455, 375, 38, 26, 74, NAU, .74); c.restore(); yield
  c.save(); c.beginPath(); for (const p of [[930, 1700], [860, 1000], [930, 900], [1000, 690], [1010, 560], [1190, 570], [1200, 470], [1500, 520], [1720, 520], [1700, 60], [1180, 60], [1130, 300], [1500, 460], [3100, 460], [3100, 2900], [930, 2900]]) c.lineTo(...p); c.closePath(); c.clip(); luoi(.31, 1170, 665, 66, 60, 150, NAU, .4); c.restore(); yield
  // bờ vùng lớn trồng cây
  for (const P of [[[345, 275], [250, 380], [150, 500], [60, 600]], [[455, 375], [330, 520], [240, 620]], [[620, 210], [540, 300], [455, 375]]]) net(P, 3.4, '#7e8250')
  // đất làng: vườn, sân, lối
  for (const h of SO.KHU) { c.lineWidth = 13; c.strokeStyle = '#5e6b38'; da(h.P, '#7a7050'); c.stroke() }
  for (const [P] of SO.LANG_XA) { c.lineWidth = 16; c.strokeStyle = '#4f6032'; da(P, '#716a4c'); c.stroke() }
  if (ky) for (const h of SO.KHU) {
    c.save(); c.beginPath(); h.P.forEach(p => c.lineTo(...p)); c.clip()
    const xs = h.P.map(p => p[0]), ys = h.P.map(p => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys)
    for (let i = 0; i < (x1 - x0) * (y1 - y0) / 16; i++) { c.fillStyle = ch(['rgba(92,112,54,.6)', 'rgba(150,136,104,.5)', 'rgba(78,96,46,.6)', 'rgba(170,152,120,.45)', 'rgba(112,98,70,.5)']); c.fillRect(rr(x0, x1), rr(y0, y1), rr(2, 8), rr(2, 7)) }
    c.restore()
  }
  yield
  // bờ ao, bờ kênh
  for (const P of tl.nuoc) { c.beginPath(); P.forEach(p => c.lineTo(...p)); c.closePath(); c.lineWidth = 6; c.strokeStyle = '#56662f'; c.stroke(); c.fillStyle = '#2f4433'; c.fill() }
  c.save(); c.transform(.9, 0, 0, .9, 750, 500); SO.MOI.veNenMoi(c, ky, { R, rr, ch }); c.restore(); yield
  // ngõ và đường
  const MD = [['#6f6a42', '#a58f68'], ['#77714e', '#b7ae9a'], ['#77714e', '#8b8986'], ['#77714e', '#94908a']]
  for (const l of [0, 1]) for (const [P, w, t] of [...SO.DUONG_XA, ...SO.NGO]) net(P, l ? w : w + 3, MD[t][l])
  for (const [P, , t] of SO.DUONG_XA) if (t === 3) net(P, .9, '#d8cfa8')
  for (const l of [0, 1]) for (const P of tl.duongThat) net(P, l ? 6 : 12, l ? '#8b8883' : '#a79d86')
  if (!ky) for (const l of tl.ngo) net(l, 3, '#a79c84')
  yield
  if (ky) {
    for (const l of tl.ngo) net(l, 3.6, '#8d8368'); for (const l of tl.ngo) net(l, 2.4, '#b3a88f')
    // chân nhà: sân xi măng, bóng tối quanh tường cho nhà bám đất
    c.lineJoin = 'miter'
    for (const h of tl.nha) { c.save(); c.translate(...h.p); c.rotate(-h.a); for (const e of [2.2, 1.2]) { c.fillStyle = 'rgba(28,26,18,.2)'; c.fillRect(-h.w / 2 - e, -h.d / 2 - e, h.w + 2 * e, h.d + 2 * e) } if (h.san) { c.fillStyle = h.san; c.fillRect(-h.w / 2, h.d / 2, h.w, h.sau) } c.restore() }
  }
  yield
  const t = vanh(cv); t.userData = { cv }; return t
}
// tấm ánh đèn: mỗi đèn một quầng, l: [x,z (m), bán kính (m), độ sáng, 'r,g,b']
export const veAnhDen = l => {
  const n = 1024, cv = canvas(n), c = cv.getContext('2d'), k = n / HAT_[2] * .9, ox = (HAT_[0] - 750) / .9, oy = (HAT_[1] - 500) / .9
  c.fillStyle = '#000'; c.fillRect(0, 0, n, n); c.setTransform(k, 0, 0, k, -ox * k, -oy * k); c.globalCompositeOperation = 'lighter'
  for (const [x, z, r, s, m] of l) { const g = c.createRadialGradient(x, z, 0, x, z, r); g.addColorStop(0, `rgba(${m},${s})`); g.addColorStop(.3, `rgba(${m},${s * .42})`); g.addColorStop(1, `rgba(${m},0)`); c.fillStyle = g; c.fillRect(x - r, z - r, 2 * r, 2 * r) }
  return vanh(cv)
}
export const COANH = DT ? [2048, 1536, 1024] : [4096, 2048, 2048]

// ----- mặt nước: phản trời, sóng lăn tăn, vệt nắng; đêm có vệt đèn kéo dài. nong > 0 là ruộng ngập, thấy bùn
export const vlNuoc = () => new T.ShaderMaterial({
  side: 2, fog: true,
  uniforms: { ...T.UniformsUtils.clone(T.UniformsLib.fog), gio: U.gio, dem: U.dem, den: U.den, anh: U.anh, vung: U.vung, troiA: U.troiA, troiB: U.troiB, nangH: U.nangH, nangM: U.nangM },
  vertexShader: 'attribute float nong;varying vec3 w;varying float nT;\n#include <fog_pars_vertex>\nvoid main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;nT=nong;vec4 mvPosition=viewMatrix*q;gl_Position=projectionMatrix*mvPosition;\n#include <fog_vertex>\n}',
  fragmentShader: `uniform float gio,dem,den;uniform sampler2D anh;uniform vec3 vung,troiA,troiB,nangH,nangM;varying vec3 w;varying float nT;
#include <fog_pars_fragment>
${NHIEU}void main(){vec3 v=w-cameraPosition;float l=length(v);v/=l;float em=smoothstep(1600.,120.,l),t=gio*.5;vec2 p=w.xz;
float a=nh(p*.42+t*.6)-.5,b=nh(p*.38-t*.5+7.)-.5,c=nh(p*1.5+t)-.5,d=nh(p*1.7-t*1.2)-.5;
vec3 N=normalize(vec3((a*.045*(.35+em)+c*.09*em)*(1.-nT*.75),1.,(b*.045*(.35+em)+d*.09*em)*(1.-nT*.75)));vec3 r=reflect(v,N);r.y=abs(r.y);
vec3 troi=mix(troiA*.86,troiB,smoothstep(0.,.6,r.y));float f=.1+.8*pow(1.-max(dot(-v,N),0.),4.);
vec3 sau=mix(mix(vec3(.045,.085,.05),vec3(.075,.1,.05),nh(p*.05)),mix(vec3(.13,.115,.065),vec3(.13,.17,.06),nh(p*.012+3.)*.6+nh(p*.05)*.4)*(.9+.2*nh(p*.12)),nT);
sau=mix(sau,vec3(.004,.009,.014),dem);
vec3 o=mix(sau,troi,min(1.,f*(1.-nT*.45)));
float s=pow(max(dot(r,nangH),0.),260.);o+=nangM*s*mix(2.6,.5,dem);
if(dem>.01){vec2 e=normalize(v.xz);vec3 h=vec3(0.);vec2 ng=vec2(-e.y,e.x)*(nh(p*.6+t)-.5)*3.;for(int i=0;i<5;i++){vec2 q=(p+e*float(i)*6.+ng-vung.xy)/vung.z;if(q.x>0.&&q.y>0.&&q.x<1.&&q.y<1.)h+=texture2D(anh,vec2(q.x,1.-q.y)).rgb*(1.-float(i)*.16);}o+=dem*den*h*vec3(.8,.9,1.1)*.13*(.9+c*.35);}
gl_FragColor=vec4(o,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
#include <fog_fragment>
}`
})
