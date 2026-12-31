// Hình khối cho năm hàng rong: vật liệu chung, dù, bếp, bàn, biển, món ăn, và cách gộp cả đám người vào một lượt vẽ.
// Tên hàng, tên người bán, giá, kiểu bày biện: tự nghĩ, không theo quán thật nào.
import * as D from './main.js'
import { Khoi, mMin, Nguoi, bongDat } from './c3_chung.js'
const { T, PI, V, mergeGeometries, tex } = D
export const uDem = { value: 0 }, MO = new T.Matrix4()
let hat = 4177; export const rn = () => (hat = hat * 16807 % 2147483647) / 2147483647, rg = (a, b) => a + (b - a) * rn()

// ===== một tấm ảnh chung: năm biển, năm bảng giá, một ô trắng =====
const BIEN = [['BÁNH CHƯNG RÁN', '#a81f1a', '#ffe48a'], ['CHÈ NÓNG', '#6a2b16', '#ffe9c4'], ['XIÊN NƯỚNG', '#1c1a1a', '#ffb43c'], ['BÓNG BAY, PHÁO BÔNG', '#1f58a8', '#fff27a'], ['HOA ĐĂNG', '#8f2458', '#ffe0ee']]
const GIA = [['Một đĩa', '8 xu'], ['Một bát', '7 xu'], ['Một xiên', '6 xu'], ['Bóng 10 xu', 'Pháo 5 xu'], ['Một bông', '6 xu']]
export const ANH = tex(1024, 512, c => {
  c.fillStyle = '#fff'; c.fillRect(0, 0, 1024, 512); c.textAlign = 'center'; c.textBaseline = 'middle'
  BIEN.forEach(([t, a, b], i) => { const y = i * 100; c.fillStyle = a; c.fillRect(0, y, 512, 100); c.strokeStyle = b; c.lineWidth = 4; c.strokeRect(8, y + 8, 496, 84); c.fillStyle = b; let f = 60; do { c.font = `800 ${f}px "Noto Sans",sans-serif`; f -= 2 } while (c.measureText(t).width > 450); c.fillText(t, 256, y + 53) })
  GIA.forEach(([a, b], i) => { const x = 520 + (i % 3) * 164, y = (i / 3 | 0) * 164; c.fillStyle = '#f7ecd2'; c.fillRect(x, y, 156, 156); c.strokeStyle = '#a0341f'; c.lineWidth = 5; c.strokeRect(x + 5, y + 5, 146, 146); c.fillStyle = '#7a1d14'; c.font = '700 27px "Noto Sans",sans-serif'; c.fillText(a, x + 78, y + 50); c.font = '800 34px "Noto Sans",sans-serif'; c.fillText(b, x + 78, y + 104, 140) })
}); ANH.userData.chung = true
const o_ = (x, y, w, h) => [x / 1024, 1 - (y + h) / 512, w / 1024, h / 512]
export const O_BIEN = i => o_(2, i * 100 + 2, 508, 96), O_GIA = i => o_(522 + (i % 3) * 164, (i / 3 | 0) * 164 + 2, 152, 152), TRANG = [1010 / 1024, 30 / 512]
// vật liệu của hàng: sang = (tự sáng khi tối, lúc nào cũng sáng)
export const mHang = new T.MeshStandardMaterial({ vertexColors: true, map: ANH, roughness: .62, side: 2 }); mHang.userData.chung = mMin.userData.chung = true
mHang.onBeforeCompile = s => { s.uniforms.uDem = uDem; s.vertexShader = 'attribute vec2 sang;varying vec2 vS;\n' + s.vertexShader.replace('#include <uv_vertex>', '#include <uv_vertex>\nvS=sang;'); s.fragmentShader = 'uniform float uDem;varying vec2 vS;\n' + s.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*(vS.x*uDem+vS.y);') }

// ===== bộ gom khối =====
export class KH extends Khoi {
  constructor() { super(); this.s = [0, 0] }
  them(g, c, uv) {
    super.them(g, c); const q = this.g[this.g.length - 1], n = q.attributes.position.count, a = new Float32Array(n * 2), u = uv || new Float32Array(n * 2)
    for (let i = 0; i < n; i++) { a[i * 2] = this.s[0]; a[i * 2 + 1] = this.s[1]; if (!uv) { u[i * 2] = TRANG[0]; u[i * 2 + 1] = TRANG[1] } }
    q.setAttribute('sang', new T.BufferAttribute(a, 2)); q.setAttribute('uv', new T.BufferAttribute(u, 2)); return this
  }
  sang(dem, luon, f) { const c = this.s; this.s = [dem, luon]; f(); this.s = c; return this }
  // tấm ảnh phẳng w×h, tâm (x,y,z), quay ry, ngả rx
  tam(w, h, x, y, z, [u0, v0, du, dv], ry = 0, rx = 0) { const g = new T.PlaneGeometry(w, h), a = g.attributes.uv.array, u = new Float32Array(8); for (let i = 0; i < 4; i++) { u[i * 2] = u0 + du * a[i * 2]; u[i * 2 + 1] = v0 + dv * a[i * 2 + 1] } g.applyMatrix4(MO.makeRotationFromEuler(new T.Euler(rx, ry, 0, 'YXZ')).setPosition(x, y, z)); return this.them(g, '#fff', u) }
  // làm f trong khung dời tới (x,y,z), quay ry
  o_(x, y, z, ry, f) { const n = this.g.length; f(); const m = new T.Matrix4().makeRotationY(ry).setPosition(x, y, z); for (let i = n; i < this.g.length; i++) this.g[i].applyMatrix4(m); return this }
  luoi(m = mHang, bong = true) { const q = new T.Mesh(this.gop(), m); q.castShadow = bong; q.receiveShadow = true; q.userData.khongChan = true; return q }
}
// ghế nhựa thấp, bàn nhựa thấp
export const GHE = ['#d8342a', '#2467b8', '#e0a81e', '#2f9a5a']
export const ghe = (q, x, z, c, h = .27) => { q.them(new T.CylinderGeometry(.13, .175, h, 4, 1, true).rotateY(PI / 4).translate(x, h / 2, z), c); q.hop(.225, .02, .225, x, h, z, c) }
export const ban = (q, x, z, c, w = .52, h = .42) => { q.hop(w, .03, w, x, h, z, c); q.hop(w - .04, .06, w - .04, x, h - .04, z, new T.Color(c).multiplyScalar(.8)); for (const a of [-1, 1]) for (const b of [-1, 1]) q.ong([x + a * w * .42, h - .03, z + b * w * .42], [x + a * w * .46, 0, z + b * w * .46], .018, .014, c, 5) }
// dù to che hàng: hai màu múi xen nhau, diềm rủ, dây bóng đèn quanh mép
export const du = (q, x, z, c1, c2, R = 1.28, y = 2.12, den = 8) => {
  const a = Math.PI / 5, mau = (X, Y, Z) => Math.floor((Math.atan2(Z - z, X - x) + PI + .001) / a) % 2 ? c1 : c2
  const g = new T.ConeGeometry(R, .44, 10, 1, true).toNonIndexed(), P = g.attributes.position, tm = new Float32Array(P.count * 3)
  for (let i = 0; i < P.count; i += 3) { let X = 0, Z = 0; for (let j = 0; j < 3; j++) { X += P.getX(i + j); Z += P.getZ(i + j) } const m = new T.Color(mau(X + x, 0, Z + z)); for (let j = 0; j < 3; j++) tm.set([m.r, m.g, m.b], (i + j) * 3) }
  g.translate(x, y + .22, z); let i = 0; q.sang(.16, 0, () => q.them(g, () => new T.Color(tm[i++], tm[i++], tm[i++])))
  q.sang(.12, 0, () => q.them(new T.CylinderGeometry(R, R * 1.01, .13, 10, 1, true).translate(x, y - .06, z), c1))
  q.ong([x, 0, z], [x, y + .46, z], .024, .02, '#d8dadc', 6); q.ong([x, 0, z], [x, .09, z], .2, .16, '#6b6e72', 8)
  q.sang(3.2, .25, () => { for (let k = 0; k < den; k++) { const f = k / den * 2 * PI + .2; q.o(x + R * .97 * Math.cos(f), y - .17, z + R * .97 * Math.sin(f), .036, k % 3 ? '#ffd890' : '#ff9a5a', [1, 1.15, 1], 5) } })
}
export const bongDen = (q, x, y, z, tu) => { q.ong([x, tu, z], [x, y + .07, z], .005, .005, '#1a1a1a', 3); q.ong([x, y + .04, z], [x, y + .09, z], .022, .02, '#e8e4da', 6); q.sang(4, .5, () => q.o(x, y, z, .05, '#ffe2a8', [1, 1.15, 1], 7)) }
export const bienTreo = (q, i, x, y, z, w = 1.5, ry = 0) => q.o_(x, y, z, ry, () => { const h = w / 5.29; q.hop(w + .05, h + .05, .03, 0, 0, -.02, '#5a4632'); q.sang(1.15, .05, () => q.tam(w, h, 0, 0, 0, O_BIEN(i))) })
export const bangGia = (q, i, x, z, ry = 0) => q.o_(x, 0, z, ry, () => { q.hop(.4, .4, .025, 0, .4, -.005, '#7a5a34', [-.2, 0, 0]); q.sang(.5, 0, () => q.tam(.36, .36, 0, .402, .011, O_GIA(i), 0, -.2)); for (const s of [-.16, .16]) { q.ong([s, 0, .05], [s, .6, -.05], .012, .012, '#7a5a34', 4); q.ong([s, 0, -.24], [s, .58, -.05], .01, .01, '#7a5a34', 4) } })
export const chai = (q, x, y, z, c, h = .2) => { q.tien([[0, 0], [.03, 0], [.03, h * .62], [.011, h * .85], [.008, h]], x, y, z, c, 7) }
export const batSu = (q, x, y, z, r = .06, c = '#f2efe6', trong = '#f2efe6') => { q.tien([[r * .42, 0], [r * .5, .008], [r * .9, r * .5], [r, r * .8]], x, y, z, c, 9); q.them(new T.CircleGeometry(r * .93, 9).rotateX(-PI / 2).translate(x, y + r * .66, z), trong) }
export const dia = (q, x, y, z, r = .1, c = '#f2efe6') => q.tien([[0, .004], [r * .6, .004], [r, .018], [r * .98, .023], [r * .58, .01], [0, .01]], x, y, z, c, 12)
// bóng mờ dưới chân, gộp một lượt: L = [[x,z,rộng,sâu],...]
export const gopBong = L => { const mat = bongDat(0, 0, 0, 1).material; mat.userData.chung = true; if (mat.map) mat.map.userData.chung = true; const m = new T.Mesh(mergeGeometries(L.map(([x, z, w, d = w]) => new T.PlaneGeometry(w, d).rotateX(-PI / 2).translate(x, .014, z))), mat); m.renderOrder = 2; m.userData.khongChan = true; return m }

// ===== cả đám người vào một lượt vẽ: mỗi mảnh tay chân đầu mình là một xương =====
const KHONG = new T.Matrix4().set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0)
export const gopNguoi = ds => {
  const bo = [], G = []
  for (const p of ds) p.g.traverse(m => {
    if (!m.isMesh || m === p.bong) return
    let q = m.geometry.clone(); for (const t in q.attributes) if (!['position', 'normal', 'color'].includes(t)) q.deleteAttribute(t)
    const n = q.attributes.position.count; if (!q.index) q.setIndex([...Array(n).keys()])
    const a = new Uint16Array(n * 4), w = new Float32Array(n * 4); for (let i = 0; i < n; i++) { a[i * 4] = bo.length; w[i * 4] = 1 }
    q.setAttribute('skinIndex', new T.BufferAttribute(a, 4)); q.setAttribute('skinWeight', new T.BufferAttribute(w, 4)); G.push(q); m.userData.chu = p; bo.push(m)
  })
  const g = mergeGeometries(G), sk = new T.Skeleton(bo, bo.map(() => new T.Matrix4())), M = new T.SkinnedMesh(g, mMin)
  for (const m of bo) { m.geometry.dispose(); m.layers.disableAll(); m.castShadow = false }
  for (const p of ds) p.bong.visible = false
  sk.update = function () { for (let i = 0; i < bo.length; i++) { const m = bo[i], c = m.userData.chu; let v = c.g.visible; for (let x = m; v && x && x !== c.g; x = x.parent) v = x.visible; (v ? m.matrixWorld : KHONG).toArray(this.boneMatrices, i * 16) } if (this.boneTexture) this.boneTexture.needsUpdate = true }
  M.bind(sk, new T.Matrix4()); M.frustumCulled = false; M.userData.khongChan = true; M.boundingSphere = new T.Sphere(V(0, 0, 0), 1e4); return M
}
// người của hàng; nam: tay luôn nắm (đang cầm đồ)
export const nguoi = (o, tu, x, z, ry, y = 0) => { const p = new Nguoi({ ct: 0, ...o, tu }); p.dat(x, y, z, ry); return p }
export const nam = (p, i, vat, y = -.3, zx = .03) => { p.nam(i, true); p.nhinTay(p.t[i]); if (vat) { vat.position.set(0, y, zx); p.t[i].b.add(vat) } return p }

// ===== món ăn: chín dần hai mặt, cắn khuyết từng miếng =====
// chin = (mặt trên, mặt dưới) 0 sống, 1 vàng, 1.6 cháy; can: bốn quả cầu khoét
export const mMon = ({ vang = '#d8922e', chay = '#2b160b', ruot = '#e6d9a0', nham = .55 } = {}) => {
  const m = new T.MeshStandardMaterial({ vertexColors: true, roughness: nham, side: 2 }), u = { chin: { value: new T.Vector2(0, 0) }, can: { value: [0, 1, 2, 3].map(() => new T.Vector4(0, 0, 0, 0)) }, cV: { value: new T.Color(vang) }, cC: { value: new T.Color(chay) }, cR: { value: new T.Color(ruot) } }
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, u)
    s.vertexShader = 'attribute float que;varying vec3 vP;varying float vN,vQ;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvP=position;vN=normal.y;vQ=que;')
    s.fragmentShader = `uniform vec2 chin;uniform vec4 can[4];uniform vec3 cV,cC,cR;varying vec3 vP;varying float vN,vQ;
float mh(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}float mn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(mh(i),mh(i+vec3(1,0,0)),f.x),mix(mh(i+vec3(0,1,0)),mh(i+vec3(1,1,0)),f.x),f.y),mix(mix(mh(i+vec3(0,0,1)),mh(i+vec3(1,0,1)),f.x),mix(mh(i+vec3(0,1,1)),mh(i+vec3(1,1,1)),f.x),f.y),f.z);}
` + s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
float nh=mn(vP*120.)*.6+mn(vP*300.)*.4;if(vQ<.5){for(int i=0;i<4;i++)if(can[i].w>0.&&distance(vP,can[i].xyz)<can[i].w*(.86+.28*nh))discard;
float q=mix(chin.y,chin.x,smoothstep(-.55,.55,vN))+(nh-.5)*.42;diffuseColor.rgb=mix(diffuseColor.rgb,cV*(.75+.5*nh),smoothstep(.12,.9,q));diffuseColor.rgb=mix(diffuseColor.rgb,cC,smoothstep(1.12,1.62,q));if(!gl_FrontFacing)diffuseColor.rgb=cR*(.8+.4*nh);}`)
  }
  m.u = u; m.sach = () => { for (const c of u.can.value) c.w = 0 }; return m
}
// lưới món: f dựng phần ăn được, fq dựng que (không bị khoét)
export const mon = (vl, f, fq) => { const L = []; for (const [h, v] of [[f, 0], [fq, 1]]) { if (!h) continue; const q = new Khoi(); h(q); const g = q.gop(); g.setAttribute('que', new T.BufferAttribute(new Float32Array(g.attributes.position.count).fill(v), 1)); L.push(g) } const m = new T.Mesh(L.length > 1 ? mergeGeometries(L) : L[0], vl); m.castShadow = false; m.userData.khongChan = true; return m }
export const mieng = (q, x = 0, y = 0, z = 0, w = .125) => { const g = new T.BoxGeometry(w, .036, w, 5, 2, 5), P = g.attributes.position; for (let i = 0; i < P.count; i++) { const a = P.getX(i), b = P.getY(i), c = P.getZ(i), k = Math.max(Math.abs(a), Math.abs(c)) / (w / 2); P.setXYZ(i, a * (1 - .05 * Math.abs(c) / w) + .003 * Math.sin(c * 90), b * (1 - .22 * Math.max(0, k - .7)) + .0025 * Math.sin(a * 110 + c * 70), c * (1 - .05 * Math.abs(a) / w) + .003 * Math.sin(a * 90)) } g.computeVertexNormals(); q.them(g.translate(x, y, z), (X, Y, Z) => { const n = Math.sin(X * 210) * Math.sin(Z * 170 + 1); return n > .35 ? '#8fa24e' : n < -.6 ? '#e8c877' : '#cfcf94' }) }
export const xucXich = (q, xa) => { q.them(new T.CapsuleGeometry(.0185, .13, xa ? 2 : 4, xa ? 7 : 10).rotateZ(PI / 2), (x, y, z) => Math.abs(((x * 38 + Math.atan2(y, z) * .35) % 1 + 1) % 1 - .5) < .1 && Math.abs(x) < .06 ? '#7c2a1c' : '#c4523c') }
export const thitXien = (q, xa) => { for (let i = 0; i < 6; i++) { const x = -.075 + i * .03, mo = i % 3 === 1, g = new T.SphereGeometry(.021, xa ? 5 : 8, xa ? 4 : 6).scale(.72, .82 + .2 * rn(), 1 + .25 * rn()).rotateX(rg(-.5, .5)).translate(x, rg(-.002, .002), 0); q.them(g, mo ? '#e8c9a8' : (X, Y, Z) => Math.sin(Y * 400 + i) > .6 ? '#d89a80' : '#a8544a') } }
export const que = q => { q.ong([-.12, 0, 0], [.215, 0, 0], .0026, .0022, '#d9b878', 4) }
export const dua = (q, l = .24) => { for (const s of [-1, 1]) q.ong([s * .012, l * .5, s * .004], [s * .006, -l * .5, 0], .0042, .0026, '#7a3b22', 5) }

// ===== hoa đăng =====
export const MAU_HOA = [{ ten: 'Hồng', c: '#ff7fae' }, { ten: 'Đỏ', c: '#e8362c' }, { ten: 'Vàng', c: '#ffc23a' }, { ten: 'Tím', c: '#a878e8' }]
// cánh giấy: tấm cong gập giữa; n: số đoạn dọc
const canh = (r0, w, h, nga, n = 3) => { const p = [], ix = []; for (let i = 0; i <= n; i++) { const t = i / n, g = nga * (1 - .45 * t), R = r0 + h * (t * Math.sin(g)), y = h * t * Math.cos(g * .9), b = w * Math.pow(Math.sin(PI * (.2 + .8 * t)), .8) * (t === 1 ? 0 : 1); p.push(R - .1 * b, y + .22 * b, -b, R, y, 0, R - .1 * b, y + .22 * b, b) } for (let i = 0; i < n; i++) for (const j of [0, 1]) { const a = i * 3 + j; ix.push(a, a + 3, a + 1, a + 1, a + 3, a + 4) } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); return g }
// nhuom = 1 thì lấy màu của từng bông (instanceColor hoặc uniform), 0 giữ màu gốc; lua: phần tự sáng
export const hinhHoa = (chi = 1) => {
  const L = [], them = (g, c, nhuom, lua) => { g = g.index ? g.toNonIndexed() : g; const n = g.attributes.position.count, P = g.attributes.position, a = new Float32Array(n * 3), k = new Float32Array(n * 2), m = new T.Color(c), m2 = new T.Color('#fff4e0'); for (let i = 0; i < n; i++) { const u = nhuom ? Math.max(0, Math.min(1, (P.getY(i) - .01) / .11)) : 0, x = m.clone().lerp(m2, .35 * (1 - u) * nhuom); a.set([x.r, x.g, x.b], i * 3); k[i * 2] = nhuom; k[i * 2 + 1] = lua * (nhuom ? 1.25 - .75 * u : 1) } g.setAttribute('color', new T.BufferAttribute(a, 3)); g.setAttribute('kh', new T.BufferAttribute(k, 2)); g.deleteAttribute('uv'); g.computeVertexNormals(); L.push(g) }
  const nn = chi ? 4 : 2
  for (const [n, r, w, h, a, l] of chi ? [[8, .055, .034, .115, .95, 0], [8, .045, .03, .115, .62, .5], [6, .034, .024, .1, .34, .2]] : [[7, .055, .042, .115, .92, 0], [6, .042, .036, .112, .45, .5]]) for (let i = 0; i < n; i++) them(canh(r, w, h, a, nn).rotateY((i + l) / n * 2 * PI), '#ffffff', 1, 1)
  for (let i = 0; i < (chi ? 6 : 4); i++) them(new T.CircleGeometry(.075, 5).scale(1, .62, 1).rotateX(-PI / 2).translate(.075, .006, 0).rotateY(i / (chi ? 6 : 4) * 2 * PI), i % 2 ? '#3f8a4a' : '#4f9a50', 0, .12)
  them(new T.CylinderGeometry(.013, .014, .06, chi ? 8 : 4), '#fff3d8', 0, .6); L[L.length - 1].translate(0, .04, 0)
  return mergeGeometries(L)
}
// sáng: 0..1 nến đã cháy chưa
export const mHoa = () => {
  const m = new T.MeshStandardMaterial({ vertexColors: true, roughness: .8, side: 2 }), u = { mauHoa: { value: new T.Color('#ff7fae') }, chay: { value: 1 }, uDem }
  m.onBeforeCompile = s => { Object.assign(s.uniforms, u); s.vertexShader = 'attribute vec2 kh;varying float vL;uniform vec3 mauHoa;\n' + s.vertexShader.replace('#include <color_vertex>', '#ifdef USE_INSTANCING_COLOR\nvec3 mh=instanceColor;\n#else\nvec3 mh=mauHoa;\n#endif\nvColor=color*mix(vec3(1.),mh,kh.x);vL=kh.y;'); s.fragmentShader = 'varying float vL;uniform float chay,uDem;\n' + s.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*vL*chay*(.2+.62*uDem);') }
  m.u = u; return m
}

// ===== bóng bay hình con vật =====
export const BONG = [{ ma: 'tho', ten: 'Thỏ hồng' }, { ma: 'ca', ten: 'Cá chép đỏ' }, { ma: 'sao', ten: 'Ngôi sao vàng' }, { ma: 'den', ten: 'Bóng tròn có đèn' }]
const loe = (c, x, y, z) => new T.Color(c).lerp(new T.Color('#fff'), Math.max(0, .6 - 30 * ((x + .05) ** 2 + (y - .06) ** 2 + (z - .1) ** 2)))
// gốc ở nút buộc, bóng nằm phía trên; bán kính chừng .15
export const quaBong = (q, ma, o = {}) => {
  const n = o.n || 14, y0 = .17, m = c => (x, y, z) => loe(c, x, y - y0, z)
  if (ma === 'tho') { q.o(0, y0, 0, .13, m('#f58ab0'), [1, .95, .9], n); for (const s of [-1, 1]) { q.o(s * .062, y0 + .18, 0, .042, m('#f58ab0'), [.85, 2.3, .6], n > 9 ? 9 : 6, [0, 0, -s * .16]); q.o(s * .062, y0 + .18, .018, .028, '#ffd3e2', [.7, 2.2, .5], 6, [0, 0, -s * .16]); if (n > 9) { q.o(s * .045, y0 + .025, .108, .016, '#241b22', [1, 1.3, .5], 7); q.o(s * .08, y0 - .03, .092, .02, '#ff5f93', [1, .7, .4], 6) } } if (n > 9) q.o(0, y0 - .012, .12, .012, '#d63a72', [1.3, .8, .5], 6) }
  else if (ma === 'ca') { q.o(0, y0, 0, .12, (x, y, z) => Math.sin(x * 95) * Math.sin(y * 95) > .3 ? '#ff7a3a' : loe('#e33a26', x, y - y0, z), [1.45, .95, .62], n); q.them(new T.ConeGeometry(.1, .15, 5).scale(1, 1, .3).rotateZ(-PI / 2 - PI).translate(-.21, y0 + .01, 0), '#ffb02e'); q.them(new T.ConeGeometry(.06, .1, 4).scale(1, 1, .3).translate(0, y0 + .13, 0), '#ffb02e'); if (n > 9) for (const s of [-1, 1]) { q.o(.11, y0 + .03, s * .052, .02, '#fff', [1, 1, .6], 7); q.o(.115, y0 + .03, s * .064, .01, '#1c1c22', [1, 1, .6], 6) } }
  else if (ma === 'sao') { const S = new T.Shape(); for (let i = 0; i < 10; i++) { const a = i / 10 * 2 * PI + PI / 2, r = i % 2 ? .085 : .18; i ? S.lineTo(r * Math.cos(a), r * Math.sin(a)) : S.moveTo(r * Math.cos(a), r * Math.sin(a)) } for (const s of [-1, 1]) { const g = new T.ShapeGeometry(S), P = g.attributes.position, p = [0, 0, .075 * s], ix = []; for (let i = 0; i < P.count; i++) p.push(P.getX(i), P.getY(i), 0); for (let i = 0; i < 10; i++) ix.push(0, 1 + (s > 0 ? i : (i + 1) % 10), 1 + (s > 0 ? (i + 1) % 10 : i)); const h = new T.BufferGeometry(); h.setAttribute('position', new T.Float32BufferAttribute(p, 3)); h.setIndex(ix); const f = h.toNonIndexed(); f.computeVertexNormals(); q.them(f.translate(0, y0 + .01, 0), '#ffc62a') } }
  else q.o(0, y0, 0, .14, o.c || '#fdfdff', [1, 1.08, 1], n)
  q.them(new T.ConeGeometry(.013, .025, 5).translate(0, y0 - .15, 0), '#d8d2c8')
}
// quạt nan nhỏ cầm tay
export const quatNho = () => { const g = new Khoi(); g.ong([0, .06, 0], [0, -.12, .02], .009, .008, '#a87f40', 5); g.them(new T.CircleGeometry(.13, 10).scale(.95, 1, 1).translate(0, -.24, .03), (x, y) => Math.sin(x * 160) * Math.sin(y * 160) > 0 ? '#d8b875' : '#c09a52'); return new T.Mesh(g.gop(), mMin) }
