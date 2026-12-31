// Toàn cảnh, phần chuyển động nhỏ: khói bếp, xe chạy trên đường, người đi, đuốc ban đêm, đàn cò
import * as D from './main.js'
import { U } from './toancanh_nen.js'
const { T, V, PI } = D

// đường gấp khúc thành hàm vị trí theo mét
const lamDuong = P => { const L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); return { dai: L[L.length - 1], tai(s, r) { let a = 0, b = L.length - 1; while (b - a > 1) { const c = a + b >> 1; if (L[c] <= s) a = c; else b = c } const k = (s - L[a]) / (L[b] - L[a] || 1), dx = P[b][0] - P[a][0], dz = P[b][1] - P[a][1], l = Math.hypot(dx, dz) || 1; r[0] = P[a][0] + dx * k; r[1] = P[a][1] + dz * k; r[2] = dx / l; r[3] = dz / l; return r } } }
const hop = (w, h, d, x, y, z, m) => { const g = new T.BoxGeometry(w, h, d).toNonIndexed().translate(x, y, z), n = g.attributes.position.count, c = new Float32Array(n * 3), q = new T.Color(m); for (let i = 0; i < n; i++) c.set([q.r, q.g, q.b], i * 3); g.setAttribute('color', new T.BufferAttribute(c, 3)); g.deleteAttribute('uv'); return g }

export const taoDong = (L, DT) => {
  const G = new T.Group(), r = () => Math.random(), rr = (a, b) => a + (b - a) * r(), vl = new T.MeshLambertMaterial({ vertexColors: true }), M = new T.Matrix4(), Q = new T.Quaternion(), P = V(0, 0, 0), S = V(1, 1, 1), UP = V(0, 1, 0), o = [0, 0, 0, 0]
  // ----- khói bếp: mỗi bếp một chuỗi cụm khói bay lên, ngả theo gió
  const bep = [], p = [], a = []; for (let i = 0; i < 20 && L.NHA.length; i++) { const h = L.NHA[r() * L.NHA.length | 0]; bep.push(h); for (let j = 0; j < 12; j++) { p.push(h.x, h.tg * 3.3 + 1.5, h.z); a.push(j / 12, r()) } }
  const kg = new T.BufferGeometry(); kg.setAttribute('position', new T.Float32BufferAttribute(p, 3)); kg.setAttribute('a', new T.Float32BufferAttribute(a, 2))
  const vk = new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { gio: U.gio, dem: U.dem, k: { value: 1 } }, vertexShader: 'attribute vec2 a;uniform float gio,k;varying float q;void main(){float t=fract(a.x+gio*.05);vec3 p=position+vec3(t*t*16.+sin(t*7.+a.y*20.)*1.2*t,t*26.,-t*t*6.+cos(t*6.+a.y*9.)*t);vec4 v=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v;gl_PointSize=clamp((1.8+t*8.)*k/-v.z*1.6,2.,90.);q=smoothstep(0.,.08,t)*pow(1.-t,1.5);}', fragmentShader: 'uniform float dem;varying float q;void main(){float g=smoothstep(1.,0.,length(gl_PointCoord*2.-1.));gl_FragColor=vec4(mix(vec3(.86,.88,.9),vec3(.16,.19,.26),dem),g*q*.36);}' })
  const khoi = new T.Points(kg, vk); khoi.frustumCulled = false; khoi.renderOrder = 5; G.add(khoi)
  // ----- xe máy, ô tô, người trên các tuyến đường
  const DG = [...L.tuyen, L.vanhDai].map(lamDuong), NG = []
  const them = (t, n, k) => { for (let i = 0; i < n; i++) NG.push({ t, k, s: r() * DG[t].dai, h: i % 2 ? 1 : -1, d: k === 'nguoi' ? rr(.8, 3) : k === 'oto' ? 2.3 : rr(.7, 1.8), v: k === 'nguoi' ? rr(.8, 1.3) : k === 'oto' ? rr(9, 14) : rr(4, 8), c: r() }) }
  them(0, DT ? 60 : 90, 'nguoi'); them(1, 26, 'nguoi'); them(0, 7, 'xe'); them(1, 16, 'xe'); them(2, 3, 'xe'); them(3, 12, 'xe'); them(4, 4, 'xe'); them(8, 9, 'oto'); them(3, 2, 'oto'); them(5, 11, 'xe'); them(5, 12, 'nguoi'); them(6, 7, 'xe'); them(6, 3, 'oto'); them(7, 5, 'xe')
  const gop = D.mergeGeometries, HINH = { nguoi: gop([hop(.5, .95, .34, 0, 1, 0, '#ffffff'), hop(.4, .6, .3, 0, .3, 0, '#2b2f3a'), hop(.28, .3, .28, 0, 1.64, 0, '#4a3626')]), xe: gop([hop(.42, .6, 1.8, 0, .5, 0, '#c9c9cc'), hop(.5, .8, .5, 0, 1.2, -.1, '#ffffff'), hop(.34, .34, .34, 0, 1.75, -.05, '#e8e4da')]), oto: gop([hop(1.8, .9, 4.3, 0, .75, 0, '#ffffff'), hop(1.6, .65, 2.3, 0, 1.5, -.2, '#3a444c')]) }
  const MAU = ['#d13a34', '#e8e2d4', '#2f5fa0', '#e8b83a', '#3a3f48', '#7a4a6d', '#3f8a6a', '#d86a9a'].map(x => new T.Color(x)), IM = {}
  for (const k in HINH) { const l = NG.filter(n => n.k === k), m = IM[k] = new T.InstancedMesh(HINH[k], vl, l.length); m.ds = l; l.forEach((n, i) => m.setColorAt(i, MAU[n.c * 8 | 0])); m.instanceMatrix.setUsage(T.DynamicDrawUsage); m.frustumCulled = false; G.add(m) }
  // đuốc của người đi trên đường làng và đèn xe, chỉ có ban đêm
  const DN = NG.filter(n => n.k !== 'nguoi' || n.t === 0), dp = new Float32Array(DN.length * 3), dc = new Float32Array(DN.length * 3), ds = new Float32Array(DN.length); DN.forEach((n, i) => { n.i = i; dc.set(n.k === 'nguoi' ? [1, .42, .1] : [1, .9, .7], i * 3); ds[i] = n.k === 'nguoi' ? 2.5 : n.k === 'oto' ? 4 : 2 })
  const dg = new T.BufferGeometry(); dg.setAttribute('position', new T.BufferAttribute(dp, 3).setUsage(T.DynamicDrawUsage)); dg.setAttribute('m', new T.BufferAttribute(dc, 3)); dg.setAttribute('sz', new T.BufferAttribute(ds, 1))
  const duoc = new T.Points(dg, L.vlDen); duoc.frustumCulled = false; duoc.renderOrder = 4; G.add(duoc)
  // ----- đàn cò bay vòng trên đồng
  const cg = new T.BufferGeometry(); cg.setAttribute('position', new T.Float32BufferAttribute([0, 0, .7, 0, 0, -.5, 1.5, 0, -.1, 0, 0, .7, -1.5, 0, -.1, 0, 0, -.5], 3))
  const DAN = [[-330, -150, 120], [330, 260, 150], [-90, 440, 110]], nC = 11, co = new T.InstancedMesh(cg, new T.MeshBasicMaterial({ color: 0xffffff, side: 2 }), DAN.length * nC); co.frustumCulled = false
  co.material.onBeforeCompile = s => { s.uniforms.gio = U.gio; s.vertexShader = 'uniform float gio;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed.y+=abs(position.x)*.55*sin(gio*7.+float(gl_InstanceID)*1.9);') }
  G.add(co)
  const buoc = (dt, dem, k) => {
    vk.uniforms.k.value = k
    for (const t in IM) {
      const m = IM[t]
      m.ds.forEach((n, i) => { const q = DG[n.t]; n.s += n.h * n.v * dt; if (n.s > q.dai) n.s -= q.dai; if (n.s < 0) n.s += q.dai; q.tai(n.s, o); const e = n.d * n.h; P.set(o[0] - o[3] * e, .06, o[1] + o[2] * e); m.setMatrixAt(i, M.compose(P, Q.setFromAxisAngle(UP, Math.atan2(o[2] * n.h, o[3] * n.h)), S.setScalar(t === 'nguoi' ? 1.12 : 1))); if (n.i !== undefined) { dp[n.i * 3] = P.x; dp[n.i * 3 + 1] = t === 'nguoi' ? 2.3 : 1; dp[n.i * 3 + 2] = P.z } })
      m.instanceMatrix.needsUpdate = true
    }
    duoc.visible = dem; if (dem) dg.attributes.position.needsUpdate = true
    co.visible = !dem
    if (!dem) { const g = U.gio.value; DAN.forEach(([x, z, R], j) => { const w = g * .055 + j * 2.1; for (let i = 0; i < nC; i++) { const e = (i + 1 >> 1) * (i % 2 ? 1 : -1), u = w - Math.abs(e) * 3.4 / R, l = R + e * 3; P.set(x + Math.cos(u) * l, 34 + j * 7 + 2 * Math.sin(g * .7 + i), z + Math.sin(u) * l); co.setMatrixAt(j * nC + i, M.compose(P, Q.setFromAxisAngle(UP, -u), S.setScalar(1.5))) } }); co.instanceMatrix.needsUpdate = true }
  }
  void PI
  return { G, buoc }
}
