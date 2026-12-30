// Mặt nước giả cho ao vuông, ao nhỏ, mương ở cuối làng: không vẽ lại cảnh lần hai như lưới phản chiếu của sông.
// Bóng trời lấy theo hướng tia phản xạ; bóng hàng cây trên bờ tính bằng cách cho tia chạy tới mép hộp bao của ao.
import * as D from './main.js'
import * as CL from './cuoi_lang_so.js'
import { laDem } from './canh3.js'
const { T, V, sc, WY } = D
const so = { gio: { value: 0 }, dem: { value: 0 }, sm: { value: new T.Color() }, xa: { value: new T.Vector2(38, 178) }, O: { value: new T.Vector2(...CL.E.O) }, E1: { value: new T.Vector2(...CL.E.E1) }, E2: { value: new T.Vector2(...CL.E.E2) }, den: { value: Array.from({ length: 6 }, () => V(0, -99, 0)) } }
const vatLieu = new T.ShaderMaterial({ side: 2, uniforms: so,
  vertexShader: 'attribute vec4 hop;varying vec4 h4;varying vec3 w;void main(){h4=hop;vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}',
  fragmentShader: `uniform float gio,dem;uniform vec3 sm,den[6];uniform vec2 xa,O,E1,E2;varying vec4 h4;varying vec3 w;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){
 vec3 v=w-cameraPosition;float l=length(v);v/=l;float t=gio*.4,em=min(1.,14./l);vec2 p=w.xz;
 vec3 N=normalize(vec3((n(p*vec2(1.3,.9)+t)-.5)*.05+(n(p*4.1-t*2.)-.5)*.045*em,1.,(n(p*vec2(.9,1.5)-t)-.5)*.05+(n(p*3.7+t*2.3)-.5)*.045*em));
 vec3 r=reflect(v,N);r.y=max(r.y,.004);
 vec2 c0=vec2(dot(p-O,E1),dot(p-O,E2)),d=normalize(vec2(dot(r.xz,E1),dot(r.xz,E2))+1e-5);
 vec2 q=max((h4.xy-c0)/d,(h4.zw-c0)/d);float g=max(.1,min(q.x,q.y));
 // ao lớn: tia gặp đảo trước khi tới bờ bên kia
 float dao=0.;if(h4.z>100.){vec2 a=(vec2(36.,22.5)-c0)/d,b=(vec2(82.,66.)-c0)/d,m=min(a,b),M=max(a,b);float x=max(m.x,m.y),y=min(M.x,M.y);if(x<y&&x>0.){g=min(g,x);dao=1.;}}
 vec2 o=c0+d*g;float k=o.x+o.y*1.3,cao=r.y/length(r.xz)*g;
 float goc=max(min(o.x-36.,82.-o.x),min(o.y-22.5,66.-o.y));
 float tan_=dao>.5?(4.2+2.6*n(vec2(k*.33,1.)))*smoothstep(-1.,5.,goc+2.*n(vec2(k*.8,5.)))+.9:1.4+5.2*smoothstep(.35,.75,n(vec2(k*.12,3.)))+1.6*n(vec2(k*.6,2.));
 vec3 troi=mix(mix(vec3(.70,.69,.66),vec3(.36,.45,.58),smoothstep(0.,.55,r.y)),mix(vec3(.040,.044,.075),vec3(.007,.013,.04),smoothstep(0.,.55,r.y)),dem);
 float la=n(vec2(k*1.1,cao*1.3));vec3 cay=mix(vec3(.050,.075,.030),vec3(.17,.22,.09),la)*(.65+.5*n(vec2(k*.4,cao*.5)));
 cay=mix(vec3(.045,.036,.020),cay,smoothstep(.7,1.3,cao));cay=mix(cay,vec3(.006,.010,.010)*(.6+la),dem);
 cay=mix(cay,sm,clamp((g+l-xa.x)/(xa.y-xa.x),0.,1.)*.8);
 vec3 soi=mix(cay,troi,smoothstep(tan_-.5,tan_+.5,cao+(la-.5)*1.2));
 float f=.15+.78*pow(1.-max(-v.y,0.),2.8);vec3 c=mix(mix(vec3(.050,.080,.042),vec3(.003,.008,.009),dem),soi,f);
 if(dem>.5)for(int i=0;i<6;i++){vec3 a=den[i]-w;float x=length(a);a/=x;vec3 b=normalize(vec3(r.x,r.y,r.z));float s=max(dot(normalize(vec3(b.x,b.y*.35,b.z)),normalize(vec3(a.x,a.y*.35,a.z))),0.);c+=vec3(1.,.72,.38)*pow(s,900.)*1.5*min(1.,26./x);}
 c=mix(c,sm,clamp((l-xa.x)/(xa.y-xa.x),0.,1.));gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}` })
// một tấm nước từ các đa giác trong khung (a,b)
const tamNuoc = ds => {
  const P = [], H = [], X = []
  for (const L of ds) {
    const tg = T.ShapeUtils.triangulateShape(L.map(p => new T.Vector2(...p)), []), goc = P.length / 3
    const hop = [Math.min(...L.map(p => p[0])), Math.min(...L.map(p => p[1])), Math.max(...L.map(p => p[0])), Math.max(...L.map(p => p[1]))]
    for (const p of L) { const [x, z] = CL.q(...p); P.push(x, WY, z); H.push(...hop) }
    for (const t of tg) X.push(...t.map(i => i + goc))
  }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('hop', new T.Float32BufferAttribute(H, 4)); g.setIndex(X); g.computeBoundingSphere()
  const m = new T.Mesh(g, vatLieu)
  m.onBeforeRender = () => { so.dem.value = laDem() ? 1 : 0; so.gio.value = performance.now() / 1000 % 1000; if (sc.fog) { so.sm.value.copy(sc.fog.color); so.xa.value.set(sc.fog.near, sc.fog.far) } }
  sc.add(m); return m
}
// lòng sông làng khúc đầu: khi đi trên tuyến 5 thì lưới phản chiếu tắt, tấm này nằm ngay dưới thay chỗ
const songDau = () => { const a = [], b = []; for (let s = 5; s <= 185; s += 12) { for (const [l, d] of [[a, D.RB + .02], [b, D.RE - .02]]) { const p = D.pt(Math.max(s, CL.DAU_SONG[d > 9 ? 1 : 0]), d); l.push(CL.nguoc(p.x, p.z)) } } return [...a, ...b.reverse()] }
export const nuocAo = tamNuoc([CL.AO_LON]) // tấm này ẩn đi khi hội làng dùng lưới phản chiếu
export const nuocNho = tamNuoc([CL.AO_NHO, CL.AO_CA, CL.AO_NHA, CL.KENH_BAC, CL.KENH_BAC2, CL.KENH_TAY]), nuocSong = tamNuoc([songDau()])
nuocSong.position.y = -.05
// mương nông hơn ao thì vẫn cùng mực nước; đặt vị trí đèn để ban đêm có vệt sáng
export const datDen = ds => ds.slice(0, 6).forEach((p, i) => so.den.value[i].copy(p))
