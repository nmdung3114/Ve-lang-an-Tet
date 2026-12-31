// Bộ dựng hình cho sáu xe người chơi lái được. Mỗi xe đo theo ảnh nhìn ngang có lưới mét:
// điểm viết [z, y, x] = dọc xe (tăng về đầu xe), cao, ngang (dương là bên trái xe). Trừ k.giua thì gốc toạ độ về giữa hai trục bánh.
// Mỗi khối cứng chỉ một lưới, một vật liệu: màu ở đỉnh, độ bóng ở thuộc tính pb (0 cao su, .4 sơn, .9 mạ).
import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

export const PI = Math.PI, TAU = PI * 2, V = (x, y, z) => new T.Vector3(x, y, z)
export const kep = (x, a, b) => Math.max(a, Math.min(b, x))
const MAU = new Map(), mauCua = c => { if (c.isColor) return c; let m = MAU.get(c); if (!m) MAU.set(c, m = new T.Color(c)); return m }
export const pha = (a, b, t) => mauCua(a).clone().lerp(mauCua(b), t)
export const SON = .4, NHUA = .16, MA = .9, SU = .05, KIM = .62

// ----- vật liệu chung: trời đất phản chiếu lấy từ một hộp ảnh 32 px vẽ sẵn, viền soi nghiêng thì bóng hơn
let vl = null, hopChung = null, kinh = null
const hopTroi = () => hopChung || (hopChung = veTroi())
const veTroi = () => {
  const mat = i => {
    const c = document.createElement('canvas'), n = 32; c.width = c.height = n; const g = c.getContext('2d')
    if (i === 2) { g.fillStyle = '#dbe6ee'; g.fillRect(0, 0, n, n); return c }
    if (i === 3) { g.fillStyle = '#6d675e'; g.fillRect(0, 0, n, n); return c }
    const q = g.createLinearGradient(0, 0, 0, n); q.addColorStop(0, '#d3e0ea'); q.addColorStop(.44, '#fbf8ef'); q.addColorStop(.5, '#a49a8a'); q.addColorStop(.56, '#4a463f'); q.addColorStop(1, '#79736a'); g.fillStyle = q; g.fillRect(0, 0, n, n)
    g.fillStyle = '#6b655b'; for (let j = 0; j < 5; j++) { const h = 2 + (i * 7 + j * 5) % 5; g.fillRect(j * 7, 16 - h, 5, h) }
    return c
  }
  const t = new T.CubeTexture([0, 1, 2, 3, 4, 5].map(mat)); t.colorSpace = T.SRGBColorSpace; t.needsUpdate = true; return t
}
export const vlXe = () => {
  if (vl) return vl
  vl = new T.MeshPhongMaterial({ vertexColors: true, side: 2, shininess: 70, specular: '#ffffff', envMap: hopTroi(), reflectivity: 1 }); vl.userData.chung = true
  vl.onBeforeCompile = s => {
    s.vertexShader = 'attribute float pb;varying float vPb;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvPb=pb;')
    const e = T.ShaderChunk.envmap_fragment.replace('outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );',
      'float fr=pow(1.-saturate(abs(dot(normal,normalize(vViewPosition)))),4.);float ma=smoothstep(.5,.8,vPb);outgoingLight=mix(outgoingLight,envColor.xyz*mix(vec3(1.),min(vColor.rgb*1.15,vec3(1.)),ma),clamp(vPb*(vPb+(1.-vPb)*fr),0.,1.)*reflectivity);')
    s.fragmentShader = 'varying float vPb;\n' + s.fragmentShader.replace('#include <specularmap_fragment>', 'float specularStrength=vPb*.8;').replace('#include <envmap_fragment>', e)
  }
  vl.customProgramCacheKey = () => 'xe-son'
  return vl
}
// kính ô tô: tối nhẹ, soi trời
export const vlKinh = () => { if (!kinh) { kinh = new T.MeshPhongMaterial({ color: '#141b1e', transparent: true, opacity: .5, side: 2, depthWrite: false, shininess: 90, specular: '#ffffff', envMap: hopTroi(), reflectivity: .22 }); kinh.userData.chung = true } return kinh }
// ban đêm trời không còn sáng để soi
export const demXe = x => { if (vl) vl.reflectivity = x ? .13 : 1; if (kinh) kinh.reflectivity = x ? .04 : .22 }

// ----- đường cong Hermite qua các điểm, chia đều theo chỉ số điểm
const cong = (P, t) => {
  const n = P.length - 1; if (n < 1) return P[0].slice(); const x = kep(t, 0, 1) * n, i = Math.min(n - 1, x | 0), k = x - i, a = P[i], b = P[i + 1], p = P[i - 1], q = P[i + 2]
  const L = (u, v) => Math.sqrt(Math.hypot(u[0] - v[0], u[1] - v[1], u[2] - v[2])) + 1e-5, d = L(a, b), d0 = p ? L(p, a) : 0, d1 = q ? L(b, q) : 0, k2 = k * k, k3 = k2 * k
  return a.map((_, j) => {
    const s = b[j] - a[j], m0 = p ? ((s / d) * d0 + ((a[j] - p[j]) / d0) * d) / (d0 + d) * d : s, m1 = q ? ((s / d) * d1 + ((q[j] - b[j]) / d1) * d) / (d1 + d) * d : s
    return a[j] * (2 * k3 - 3 * k2 + 1) + b[j] * (3 * k2 - 2 * k3) + m0 * (k3 - 2 * k2 + k) + m1 * (k3 - k2)
  })
}
export const lay = cong
// lưới điểm [hàng][cột] -> khối
const tuLuoi = (H, kin) => {
  const n = H.length, m = H[0].length, p = [], ix = []
  for (const h of H) for (const q of h) p.push(q[2], q[1], q[0])
  for (let i = 0; i < n - 1; i++) for (let j = 0; j < (kin ? m : m - 1); j++) { const a = i * m + j, b = i * m + (j + 1) % m, c = a + m, d = b + m; ix.push(a, c, b, b, c, d) }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); return g
}

export class Xe {
  // nhe: bản đỗ xa, ít mặt, bỏ chi tiết nhỏ; giua: z giữa hai trục trên ảnh đo
  constructor(giua = 0, nhe = 0) { this.g = []; this.giua = giua; this.nhe = nhe; this.M = null; this.so = 0 }
  n(a, b) { return this.nhe ? b : a }
  // như n nhưng thưa bớt theo k.tho khi xe có quá nhiều chi tiết
  m(a, b) { return this.nhe ? b : this.tho ? Math.max(4, Math.round(a * this.tho)) : a }
  // chạy f chỉ khi dựng bản đủ
  ct(f) { if (!this.nhe) f() }
  them(g, c, pb = NHUA) {
    if (!g.index) g.setIndex([...Array(g.attributes.position.count).keys()])
    const P = g.attributes.position, n = P.count, a = new Float32Array(n * 3), b = new Float32Array(n).fill(pb), f = typeof c === 'function' ? c : null, m0 = f ? null : mauCua(c)
    for (let i = 0; i < n; i++) { const m = f ? mauCua(f(P.getZ(i), P.getY(i), P.getX(i))) : m0; a[i * 3] = m.r; a[i * 3 + 1] = m.g; a[i * 3 + 2] = m.b }
    g.setAttribute('color', new T.BufferAttribute(a, 3)); g.setAttribute('pb', new T.BufferAttribute(b, 1)); g.deleteAttribute('uv')
    if (this.M) g.applyMatrix4(this.M); else g.translate(0, 0, -this.giua)
    this.g.push(g); return this
  }
  // các khối trong f nằm trong khung M (không trừ giua)
  trong(M, f) { const c = this.M; this.M = c ? c.clone().multiply(M) : M; f(); this.M = c }
  // tấm vỏ căng qua nhiều đường C (mỗi đường cùng số điểm); mặc định có cả bên phải
  da(C, c, pb = SON, { nu, nv, mot = 0, benPhai = 0 } = {}) {
    nu = this.n(Math.max(C[0].length - 1, Math.round((nu || 4 * (C[0].length - 1)) * .74)), Math.max(3, C[0].length - 1)); nv = this.n(Math.max(C.length - 1, Math.round((nv || 3 * (C.length - 1)) * .7)), Math.max(1, C.length - 1))
    if (this.nhe) nu = Math.min(nu, 9)
    const D = C.map(q => Array.from({ length: nu + 1 }, (_, i) => cong(q, i / nu))), H = Array.from({ length: nu + 1 }, (_, i) => { const q = D.map(d => d[i]); return Array.from({ length: nv + 1 }, (_, j) => cong(q, j / nv)) })
    for (const s of mot ? [benPhai ? -1 : 1] : [1, -1]) {
      const g = tuLuoi(H.map(h => h.map(p => [p[0], p[1], p[2] * s]))), P = g.attributes.position, N = g.attributes.normal
      if (!mot) for (let i = 0; i < P.count; i++) if (Math.abs(P.getX(i)) < 1e-4) { const y = N.getY(i), z = N.getZ(i), l = Math.hypot(y, z) || 1; N.setXYZ(i, 0, y / l, z / l) }
      this.them(g, c, pb)
    }
    return this
  }
  // khối kéo dọc theo đường: mỗi mặt cắt [z, y, nửa rộng, nửa cao, x?]
  noi(S, c, pb = NHUA, { e = 2.5, nu = 18, m = 2 } = {}) {
    nu = this.m(nu, 8); const N = (S.length - 1) * this.n(m, 1), A = S.map(s => [s[0], s[1], s[4] || 0]), B = S.map(s => [s[2], s[3], 0]), q = x => Math.sign(x) * Math.abs(x) ** (2 / e)
    const H = Array.from({ length: N + 1 }, (_, i) => { const a = cong(A, i / N), b = cong(B, i / N); return Array.from({ length: nu }, (_, j) => { const w = j / nu * TAU; return [a[0], a[1] + Math.max(.001, b[1]) * q(Math.sin(w)), a[2] + Math.max(.001, b[0]) * q(Math.cos(w))] }) })
    const g = tuLuoi(H, true); this.them(g, c, pb)
    for (const i of [0, N]) { const p = [], ix = []; const h = H[i], o = h.reduce((a, x) => a.map((v, k) => v + x[k] / nu), [0, 0, 0]); p.push(o[2], o[1], o[0]); h.forEach(x => p.push(x[2], x[1], x[0])); for (let j = 0; j < nu; j++) ix.push(0, i ? 1 + j : 1 + (j + 1) % nu, i ? 1 + (j + 1) % nu : 1 + j); const f = new T.BufferGeometry(); f.setAttribute('position', new T.Float32BufferAttribute(p, 3)); f.setIndex(ix); f.computeVertexNormals(); this.them(f, c, pb) }
    return this
  }
  // tấm cắt theo đa giác trên mặt bên [[z,y],...], từ x0 đến x1; bo: vát mép
  tam(P, x0, x1, c, pb = NHUA, { bo = 0, lo = [] } = {}) {
    const s = new T.Shape(P.map(p => new T.Vector2(p[0], p[1]))); if (!this.nhe) for (const [z, y, r] of lo) { const h = new T.Path(); h.absarc(z, y, r, 0, TAU, true); s.holes.push(h) }
    const d = Math.abs(x1 - x0), b = this.nhe ? 0 : Math.min(bo, d * .45), g = new T.ExtrudeGeometry(s, { depth: d - 2 * b, bevelEnabled: b > 0, bevelThickness: b, bevelSize: b, bevelOffset: -b, bevelSegments: 2, curveSegments: 8 }).translate(0, 0, b)
    // hình vẽ trên (z,y), kéo theo x
    g.applyMatrix4(new T.Matrix4().set(0, 0, 1, Math.min(x0, x1), 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1)); const I = g.index; if (I) for (let i = 0; i < I.count; i += 3) { const t = I.getX(i); I.setX(i, I.getX(i + 1)); I.setX(i + 1, t) } else { const A = g.attributes; for (const t of ['position']) for (let i = 0; i < A[t].count; i += 3) { const v = [0, 1, 2].map(k => A[t].getComponent(i, k)); for (let k = 0; k < 3; k++) { A[t].setComponent(i, k, A[t].getComponent(i + 1, k)); A[t].setComponent(i + 1, k, v[k]) } } g.computeVertexNormals() }
    return this.them(g, c, pb)
  }
  ong(a, b, r1, r2, c, pb = NHUA, n = 10, ho = false) { const A = V(a[2], a[1], a[0]), B = V(b[2], b[1], b[0]), d = B.clone().sub(A), g = new T.CylinderGeometry(r2, r1, d.length(), this.n(n, Math.max(4, n * .45 | 0)), 1, ho); return this.them(g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize())).translate((A.x + B.x) / 2, (A.y + B.y) / 2, (A.z + B.z) / 2), c, pb) }
  day(P, r, c, pb = NHUA, n = 12, m = 6) { if (this.nhe && r < .008) return this; return this.them(new T.TubeGeometry(new T.CatmullRomCurve3(P.map(p => V(p[2], p[1], p[0]))), this.m(n, Math.max(2, n * .35 | 0)), r, this.n(m, 4)), c, pb) }
  o(z, y, x, s, c, pb = NHUA, n = 14) { n = Math.round(n * .8 * (this.tho || 1)); return this.them(new T.SphereGeometry(1, this.n(n, 7), this.n(Math.max(6, n * .7 | 0), 5)).scale(s[0], s[1], s[2]).translate(x, y, z), c, pb) } // s = [ngang, cao, dọc]
  hop(z, y, x, dz, dy, dx, c, pb = NHUA, rx = 0, ry = 0, rz = 0) { const g = new T.BoxGeometry(dx, dy, dz); if (rx || ry || rz) g.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(rx, ry, rz))); return this.them(g.translate(x, y, z), c, pb) }
  // khối tiện quanh trục ngang x đi qua (z,y): P = [[x, bán kính],...]
  tien(P, z, y, c, pb = NHUA, n = 28, x = 0) { return this.them(new T.LatheGeometry(P.map(p => new T.Vector2(Math.max(p[1], 1e-4), p[0])), this.m(n, Math.max(8, n * .4 | 0))).rotateZ(-PI / 2).translate(x, y, z), c, pb) }
  // lò xo giữa hai điểm
  loxo(a, b, R, r, vong, c, pb = KIM) { if (this.nhe) return this.ong(a, b, R, R, c, pb, 8); const A = V(a[2], a[1], a[0]), d = V(b[2], b[1], b[0]).sub(A), q = new T.Quaternion().setFromUnitVectors(V(0, 1, 0), d.clone().normalize()), L = d.length(), P = []; const n = vong * 9; for (let i = 0; i <= n; i++) { const w = i / n * vong * TAU; P.push(V(R * Math.cos(w), L * i / n, R * Math.sin(w)).applyQuaternion(q).add(A)) } return this.them(new T.TubeGeometry(new T.CatmullRomCurve3(P), n, r, 4), c, pb) }
  gop() { const g = mergeGeometries(this.g); this.g = []; if (g) this.so = g.index.count / 3; return g }
  luoi() { const m = new T.Mesh(this.gop(), vlXe()); m.receiveShadow = !this.nhe; return m }
}
export const doi = f => { f(1); f(-1) }

// ===== bánh xe, gốc ở trục, trục nằm ngang theo x =====
const lopXe = (k, R, b, gai, c = '#2b2c2f', r = R - b * .92) => { // r: chân lốp
  k.tien([[-b * .62, r], [-b * .86, r + b * .25], [-b, r + b * .5], [-b * .9, R - b * .2], [-b * .55, R - b * .045], [0, R], [b * .55, R - b * .045], [b * .9, R - b * .2], [b, r + b * .5], [b * .86, r + b * .25], [b * .62, r]], 0, 0, c, SU, 34)
  // rãnh lốp
  k.ct(() => { const n = gai || 20; for (let i = 0; i < n; i++) for (const s of [-1, 1]) { const a = (i + (s > 0 ? .5 : 0)) / n * TAU; k.trong(new T.Matrix4().makeRotationX(a), () => k.hop(.0, R - b * .1, s * b * .4, .004, b * .13, b * .5, '#131416', 0, 0, s * .45)) } })
}
// vành đúc: chan(k) vẽ một chấu hướng lên +y, so: số chấu
export const banhDuc = (nhe, { R, b, vanh, so, chan, c = '#2a2c30', pb = .3, moay = .045, dia = 0, diaX = .055, day = .032, phu, tho, gai }) => {
  const k = new Xe(0, nhe); k.tho = tho; k.M = new T.Matrix4(); lopXe(k, R, b, gai, undefined, vanh + .006)
  const v = vanh, d = b * .66
  k.tien([[-d, v + .012], [-d, v - .002], [-d * .8, v - .012], [-d * .3, v - .02], [d * .3, v - .02], [d * .8, v - .012], [d, v - .002], [d, v + .012]], 0, 0, c, pb, 30)
  for (let i = 0; i < so; i++) k.trong(new T.Matrix4().makeRotationX(i / so * TAU), () => chan(k, v))
  k.tien([[-.05, 0], [-.05, moay * .8], [-.035, moay], [.035, moay], [.05, moay * .8], [.05, 0]], 0, 0, c, pb, 20); k.tien([[-.065, 0], [-.065, .012], [.065, .012], [.065, 0]], 0, 0, '#b9bec3', KIM, 10)
  if (dia) { k.tien([[-.002, dia * .58], [-.002, dia], [.002, dia], [.002, dia * .58], [-.002, dia * .58]], 0, 0, '#a7acb1', KIM, 36, diaX); k.ct(() => { for (let i = 0; i < 16; i++) { const a = i / 16 * TAU, r = dia * (i % 2 ? .72 : .87); for (const s of [Math.sign(diaX)]) k.tien([[0, 0], [0, .0045]], r * Math.sin(a), r * Math.cos(a), '#2b2d30', 0, 8, diaX + s * .0026) } for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; k.trong(new T.Matrix4().makeRotationX(a), () => k.hop(0, dia * .42, diaX, .014, dia * .4, .005, '#3a3c40', KIM)) } }) }
  phu && phu(k); return k.luoi()
}
// vành nan hoa: nan đan chéo, moay ơ hai má
export const banhNan = (nhe, { R, b, vanh, nan = 36, rNan = .0013, vanhC = '#d4d8dc', nanC = '#c9ced2', moay = .04, rMoay = .02, ma = .04, vanhRong = .6, phu, gai, lopC }) => {
  const k = new Xe(0, nhe); k.M = new T.Matrix4(); lopXe(k, R, b, gai, lopC, vanh + .004); const v = vanh, d = b * vanhRong + .004
  k.tien([[-d, v + .01], [-d, v - .004], [-d * .5, v - .011], [d * .5, v - .011], [d, v - .004], [d, v + .01]], 0, 0, vanhC, MA, 34)
  k.tien([[-moay, 0], [-moay, ma * .55], [-moay * .92, ma], [-moay * .8, ma], [-moay * .7, rMoay], [moay * .7, rMoay], [moay * .8, ma], [moay * .92, ma], [moay, ma * .55], [moay, 0]], 0, 0, '#b4b9be', KIM, 22)
  const n = nhe ? 10 : nan; for (let i = 0; i < n; i++) { const a = i / n * TAU, s = i % 2 ? 1 : -1, t = a + (i % 4 < 2 ? 1.15 : -1.15) * Math.min(1, ma / .045); k.ong([ma * .93 * Math.sin(t), ma * .93 * Math.cos(t), s * moay * .86], [(v - .008) * Math.sin(a), (v - .008) * Math.cos(a), s * .002], nhe ? .003 : rNan, nhe ? .003 : rNan, nanC, MA, 4, true) }
  phu && phu(k); return k.luoi()
}
// chấu đôi thuôn: từ moay ơ r0 tới vành, hở giữa
export const chauDoi = (r0, w0, w1, mo, day = .022, lech = 0) => (k, v) => { const e = v - .008; for (const s of [-1, 1]) k.tam([[lech * .3 + s * w0 * .25 - w0 * .5, r0], [lech * .3 + s * w0 * .25 + w0 * .5, r0], [lech + s * mo + w1 * .5, e], [lech + s * mo - w1 * .5, e]].map(p => p), -day / 2, day / 2, '#2a2c30', .3, { bo: .005 }) }

// ===== đồ dùng chung của xe máy =====
const dangGuong = (w, h, kieu) => kieu === 'tron' ? Array.from({ length: 18 }, (_, i) => [w * Math.cos(i / 18 * TAU), h * Math.sin(i / 18 * TAU) * (1 + .14 * Math.cos(i / 18 * TAU))]) : [[-w, -h * .55], [-w * .7, -h * .95], [-w * .1, -h], [w * .55, -h * .62], [w * .96, h * .1], [w, h * .62], [w * .8, h * .95], [0, h * .9], [-w * .75, h * .6], [-w, h * .1]]
// gương: cần cong từ chân lên, vỏ và mặt kính; tra lại tâm mặt kính để đặt kính
export const guong = (k, s, chan, tam, { w = .064, h = .04, kieu = 'la', c = '#26282b' } = {}) => {
  k.day([chan, [chan[0] + (tam[0] - chan[0]) * .2, chan[1] + (tam[1] - chan[1]) * .55, chan[2] + (tam[2] - chan[2]) * .18], [tam[0] + .01, tam[1] - h * .55, tam[2] - s * w * .55]].map(p => p), .006, c, .25, 10, 7)
  const P = dangGuong(w, h, kieu)
  const sh = f => P.map(([a, b]) => [a * f, b * f]), H = [[1, 0], [1.02, .007], [.92, .02], [.6, .03], [.02, .034]].map(([f, d]) => sh(f).map(([a, b]) => [tam[0] + d, tam[1] + b, tam[2] + s * a]))
  const g = tuLuoi(H, true); k.them(g, c, .3)
}
export const hinhGuong = (s, w, h, kieu) => dangGuong(w, h, kieu).map(([a, b]) => [s * a * .93, b * .91])
// mặt kính gương: vật liệu tự sáng để đổi theo ngày đêm
export const matKinh = (P, tam, giua, m) => { const s = new T.Shape(P.map(p => new T.Vector2(-p[0], p[1]))), g = new T.ShapeGeometry(s); const U = g.attributes.uv, Q = g.attributes.position; for (let i = 0; i < U.count; i++) U.setXY(i, .5 + Q.getX(i) * 6, .5 + Q.getY(i) * 9); const o = new T.Mesh(g, m); o.rotation.y = PI; o.position.set(tam[2], tam[1], tam[0] - giua - .0015); return o }
// tay nắm có gân, tay phanh
export const tayNam = (k, s, a, b, { r = .0165, c = '#222326', phanh = '#c3c8cc', cum = 1 } = {}) => {
  k.ong(a, b, r, r * 1.06, c, SU, 12); k.ct(() => { for (let i = 1; i < 9; i++) { const t = i / 9; k.ong(a.map((v, j) => v + (b[j] - v) * (t - .018)), a.map((v, j) => v + (b[j] - v) * (t + .018)), r * 1.12, r * 1.12, '#17181a', SU, 10) } })
  k.ong(b, b.map((v, j) => v + (v - a[j]) * .1), r * 1.12, r * .95, '#8f959a', KIM, 12)
  if (cum) { k.hop(a[0] + .004, a[1], a[2] - s * .022, .05, .042, .05, '#2a2c30', NHUA, 0, s * .1); k.ct(() => { k.o(a[0] - .024, a[1] + .008, a[2] - s * .02, [.007, .006, .004], '#d8342a', .3, 8); k.o(a[0] - .024, a[1] - .009, a[2] - s * .024, [.009, .005, .004], '#e9ebec', .3, 8) }) }
  if (phanh) { const p = t => a.map((v, j) => v + (b[j] - v) * t); const q0 = p(-.12), q1 = p(.35), q2 = p(1.02); k.day([[q0[0] + .03, q0[1] - .004, q0[2]], [q1[0] + .058, q1[1] - .012, q1[2]], [q2[0] + .05, q2[1] - .016, q2[2]]], .0052, phanh, MA, 10, 6); k.o(q2[0] + .05, q2[1] - .016, q2[2], [.008, .008, .008], phanh, MA, 8) }
}
// chắn bùn ôm bánh từ góc a tới b (0 là đỉnh, dương về trước), nửa rộng w
export const chanBun = (k, z, y, R, w, a, b, c, pb = NHUA, sau = .3) => { const n = 7, H = [0, .55, .92, 1].map((s, j) => Array.from({ length: n }, (_, i) => { const t = a + (b - a) * i / (n - 1), r = R - [0, .06, .3, .3 + sau][j] * w; return [z + r * Math.sin(t), y + r * Math.cos(t), s * w] })); k.da(H, c, pb, { nu: 16, nv: 6 }) }
// biển số trắng để trống, có viền
export const bienSo = (k, z, y, w, h, rx = 0, x = 0) => { k.hop(z, y, x, .004, h, w, '#22242a', .1, rx); k.trong(new T.Matrix4().makeTranslation(x, y, z - (k.M ? 0 : k.giua)).multiply(new T.Matrix4().makeRotationX(rx)), () => k.hop(-.004, 0, 0, .003, h - .012, w - .012, '#f3f3ee', .1)) }
// vật liệu đèn: tự sáng, đổi màu theo lúc bật tắt
export const den = c => new T.MeshBasicMaterial({ color: c, side: 2, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -8 })
export const denLuoi = (C, giua, m, doiBen = true, nu = 8, nv = 5) => { const k = new Xe(giua); k.da(C, '#ffffff', 0, { nu, nv, mot: !doiBen }); const g = k.gop(); g.deleteAttribute('pb'); return new T.Mesh(g, m) }
