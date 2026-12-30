// Gợn nước và giọt bắn trên mặt ao, mặt ngòi; dùng chung cho chương 15 và 16
import * as D from './main.js'
const { T, PI, V, WY } = D
const vatLieu = () => new T.ShaderMaterial({
  transparent: true, depthWrite: false, fog: false,
  vertexShader: 'attribute vec2 tt;varying vec2 u,t;void main(){u=uv*2.-1.;t=tt;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}',
  // hai vành sáng tối chạy ra ngoài rồi mờ dần
  fragmentShader: 'varying vec2 u,t;void main(){float r=length(u),a=t.x;if(a>=1.||r>1.)discard;float w=.05+.05*a,g=0.;for(int i=0;i<3;i++){float R=a*(.95-.27*float(i)),d=(r-R)/w;g+=exp(-d*d)*(1.-.3*float(i))-.6*exp(-(d-1.5)*(d-1.5));}float m=(1.-a)*(1.-a)*t.y*smoothstep(0.,.08,a);vec3 c=g>0.?vec3(.86,.92,.94):vec3(.02,.05,.05);gl_FragColor=vec4(c,clamp(abs(g)*m,0.,.8));\n#include <colorspace_fragment>\n}',
})
export const taoGon = (cha, soGon = 22, soGiot = 60) => {
  const g = new T.PlaneGeometry(1, 1).rotateX(-PI / 2), tt = new T.InstancedBufferAttribute(new Float32Array(soGon * 2).fill(1), 2).setUsage(T.DynamicDrawUsage)
  g.setAttribute('tt', tt)
  const m = new T.InstancedMesh(g, vatLieu(), soGon), M = new T.Matrix4(), Q = new T.Quaternion(), S = V(1, 1, 1), P = V(0, 0, 0)
  m.frustumCulled = false; m.renderOrder = 3; cha.add(m)
  const G = Array.from({ length: soGon }, () => ({ t: 1, giay: 1 })); let gi = 0
  const h = new T.InstancedMesh(new T.IcosahedronGeometry(1, 1), new T.MeshBasicMaterial({ color: 0xdfeaec, transparent: true, opacity: .7 }), soGiot)
  h.frustumCulled = false; h.renderOrder = 4; cha.add(h)
  const H = Array.from({ length: soGiot }, () => ({ t: 0, p: V(0, 0, 0), v: V(0, 0, 0), r: 0 })); let hi = 0
  const ve = () => { H.forEach((a, i) => { const r = a.t > 0 ? a.r : 0; h.setMatrixAt(i, M.compose(a.p, Q, S.set(r, r * 1.3, r))) }); h.instanceMatrix.needsUpdate = true }
  G.forEach((a, i) => m.setMatrixAt(i, M.compose(P, Q, S.set(0, 0, 0)))); ve()
  return {
    // vòng gợn lan tới bán kính r trong số giây đã cho
    gon(x, z, r = .8, giay = 1.6, manh = .6, y = WY) { const i = gi; gi = (gi + 1) % soGon; G[i] = { t: 0, giay }; m.setMatrixAt(i, M.compose(P.set(x, y + .012 + i * .0004, z), Q, S.set(r * 2, 1, r * 2))); m.instanceMatrix.needsUpdate = true; tt.setXY(i, 0, manh) },
    // giọt nước bắn lên từ p
    toe(p, so = 14, cao = 1.6, rong = .8) { for (let i = 0; i < so; i++) { const a = H[hi]; hi = (hi + 1) % soGiot; const w = Math.random() * 6.28, q = rong * (.3 + .7 * Math.random()); a.p.set(p.x + Math.cos(w) * .05, p.y + .02, p.z + Math.sin(w) * .05); a.v.set(Math.cos(w) * q, cao * (.5 + .7 * Math.random()), Math.sin(w) * q); a.r = .006 + Math.random() * .011; a.t = 1.2 } },
    buoc(dt) {
      let doi = false; G.forEach((a, i) => { if (a.t < 1) { a.t = Math.min(1, a.t + dt / a.giay); tt.setX(i, a.t); doi = true } }); if (doi) tt.needsUpdate = true
      let bay = false; for (const a of H) if (a.t > 0) { a.t -= dt; a.v.y -= 9 * dt; a.p.addScaledVector(a.v, dt); if (a.p.y < WY) a.t = 0; bay = true } if (bay || this._b) ve(); this._b = bay; h.visible = bay
    },
  }
}
