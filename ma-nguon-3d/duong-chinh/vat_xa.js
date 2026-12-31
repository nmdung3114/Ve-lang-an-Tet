// Đồ vật ngoài trời theo khoảng cách: đứng gần thấy mẫu đầy đủ của do_vat.js, ra xa đổi sang mẫu gọn vài trăm tam giác.
// Mọi vật cùng vật liệu nằm trong một BatchedMesh nên cả làng chỉ tốn thêm vài lượt vẽ, vật ngoài khung nhìn tự bỏ qua.
import * as T from 'three'
import { Khoi, V, PI, laNho, xucXac } from './hinh.js'
import { DT, voiMuc, xeMay, gheDa, chauCay, cayQuat, cayDao } from './do_vat.js'

const DOC = [0, PI / 2, 0]
// Tới khoảng cách nào (mét) thì còn dùng mức 0 (đầy đủ), 1 (vừa); xa hơn là mức 2
const MOC = DT ? [0, 13] : [9, 26]
const vong = (k, R, r, x, y, z, c, rot, m) => { const g = new T.TorusGeometry(R, r, 3, m); g.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(...rot))); k.them(g.translate(x, y, z), c) }
const cau = (k, x, y, z, r, c, s, m = 6, n = 4) => k.them(new T.SphereGeometry(r, m, n).scale(...s).translate(x, y, z), c)

// ===== mẫu xa: cùng dáng, cùng màu với mẫu gần =====
const chauXa = (k, kieu, s = 1) => { const M = ['#a5563c', '#e9e6dc', '#8b9aa0'][kieu]; k.tien([[.19, 0], [.245, .24], [.27, .36], [.306, .37], [.3, .42], [.26, .38], [0, .37]].map(p => p.map(e => e * s)), 0, 0, 0, (x, y) => y > .366 * s && y < .385 * s && Math.abs(x) < .28 * s ? '#4a3526' : M, kieu === 2 ? 6 : 9) }
const TAN = [[0, .98, 0, .2], [.2, .74, .06, .17], [-.2, .8, -.04, .17], [.05, .7, -.2, .15], [-.05, .66, .2, .15], [.14, .92, -.12, .14], [-.14, .93, .12, .14]]
// tán lá xa: khối sần cộng ít lá to chìa ra cho mép không tròn
const tanXa = (k, X, x, y, z, r, s, C, sl, dai) => {
  const g = new T.IcosahedronGeometry(1, 1), p = g.attributes.position, S = new Map(); for (let i = 0; i < p.count; i++) { const t = [p.getX(i), p.getY(i), p.getZ(i)].map(e => e.toFixed(2)).join(); if (!S.has(t)) S.set(t, X.rr(.85, 1.12)); const e = S.get(t) * r; p.setXYZ(i, x + p.getX(i) * e * s[0], y + p.getY(i) * e * s[1], z + p.getZ(i) * e * s[2]) } g.computeVertexNormals(); k.them(g, () => X.pick(C))
  for (let i = 0; i < sl; i++) { const q = 1 - 2 * (i + .5) / sl, a = i * 2.4, w = Math.sqrt(1 - q * q), h = V(w * Math.cos(a), q, w * Math.sin(a)); k.them(laNho(V(x + h.x * r * s[0] * .85, y + h.y * r * s[1] * .85, z + h.z * r * s[2] * .85), h, V(X.rr(-.5, .5), 1, X.rr(-.5, .5)), dai, dai * .55), C[2]) }
}
// cánh hoa xa: một ô vuông nhỏ xoay ngẫu nhiên
const hoaXa = (k, X, p, r, c) => { const u = V(X.rr(-1, 1), X.rr(-1, 1), X.rr(-1, 1)).normalize(), v = V(-u.z, u.x, u.y).cross(u).normalize(), a = p.clone().addScaledVector(u, r), b = p.clone().addScaledVector(v, r), d = p.clone().addScaledVector(u, -r), e = p.clone().addScaledVector(v, -r), g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([a, b, d, e].flatMap(q => q.toArray()), 3)); g.setAttribute('normal', new T.Float32BufferAttribute([a, b, d, e].flatMap(() => [0, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]); k.them(g, c) }
const chauCayXa = (k, kieu, hoa, hat) => { chauXa(k, kieu); const X = xucXac(hat * 97 + 11); k.ong([0, .36, 0], [0, .85, 0], .03, .015, '#6a4e38', 4, true); for (const [x, y, z, r] of TAN) { tanXa(k, X, x, y, z, r * 1.02, [1, .85, 1], ['#335f2b', '#3f7034', '#4d8040'], 7, .12); if (hoa) for (let i = 0; i < 8; i++) { const q = 1 - 1.5 * (i + .5) / 8, a = i * 2.4 + x * 9, w = Math.sqrt(1 - q * q); hoaXa(k, X, V(x + w * Math.cos(a) * r * 1.1, y + q * r, z + w * Math.sin(a) * r * 1.1), .045, hoa) } } }
const quatXa = (k, q, hat) => {
  const X = xucXac(hat * 53 + 7), L = ['#24502a', '#2f6434', '#447f3e']; chauXa(k, hat % 2, .92); k.ong([0, .34, 0], [0, .6, 0], .03, .026, '#5a4632', 4, true)
  for (const [y, r, e] of [[.7, .39, .62], [.95, .3, .8], [1.2, .2, 1], [1.42, .11, 1.5]]) tanXa(k, X, 0, y, 0, r, [1, e, 1], L, 10, .15)
  for (let i = 0; i < 40; i++) { const t = (i + .5) / 40, a = i * 2.4 + .8, R = .5 - .37 * t; q.them(new T.OctahedronGeometry(.041, 0).translate(R * Math.cos(a), .46 + t * 1.04, R * Math.sin(a)), i % 3 ? '#ff941f' : '#f97c12') }
}
const daoXa = (k, q, E, hat) => {
  const X = xucXac(hat * 71 + 5), H = ['#ff6f9c', '#ff8fb3', '#f2557f', '#ffa9c4']; chauXa(k, 0, .95); k.ong([0, .34, 0], [.01, .74, 0], .06, .045, '#4d3328', 5, true)
  for (const e of E) { const g = V(0, .66, 0), d = e.clone().sub(g), m = g.clone().addScaledVector(d, .5).add(V(X.rr(-.05, .05), -.03, X.rr(-.05, .05))), l = d.length(); k.ong(g.toArray(), m.toArray(), .026, .017, '#4d3328', 3, true); k.ong(m.toArray(), e.toArray(), .017, .005, '#4d3328', 3, true)
    for (let i = 0; i < 26; i++) { const t = X.rr(.3, 1.04), w = l * .17 * (1.1 - t * .5), p = g.clone().addScaledVector(d, t).add(V(X.rr(-w, w), X.rr(-w * .5, w), X.rr(-w, w))); hoaXa(q, X, p, .056, X.pick(H)) } }
}
const xeXa = (c) => {
  const k = new Khoi(), t = new Khoi(), DEN = '#1a1b1f', KIM = '#c9cdd1'
  for (const z of [.62, -.62]) { vong(t, .245, .05, 0, .29, z, '#17181b', DOC, 12); vong(k, .19, .016, 0, .29, z, KIM, DOC, 10); k.ong([-.06, .29, z], [.06, .29, z], .055, .055, '#8d9298', 5); for (let i = 0; i < 4; i++) { const a = i * PI / 4, u = .19 * Math.cos(a), v = .19 * Math.sin(a); k.ong([0, .29 - u, z - v], [0, .29 + u, z + v], .005, .005, KIM, 3, true) } }
  for (const s of [-1, 1]) { k.ong([s * .07, .29, .62], [s * .055, .9, .42], .018, .02, KIM, 4, true); k.ong([s * .12, .3, -.6], [s * .12, .62, -.43], .02, .02, '#b0483c', 4, true); t.ong([s * .12, 1, .34], [s * .34, .99, .265], .016, .018, DEN, 4, true); t.ong([s * .2, 1.0, .345], [s * .26, 1.17, .335], .006, .006, DEN, 3, true); cau(t, s * .275, 1.195, .33, .06, DEN, [1.05, .68, .3], 5, 3) }
  cau(k, 0, .615, .66, .09, c, [.8, .35, 2.6]); cau(k, 0, .93, .42, .12, c, [1, .8, 1.05]); cau(k, 0, .915, .52, .07, '#f4f2e6', [1.1, .85, .5], 6, 3)
  k.hop(.3, .52, .05, 0, .66, .27, c, [.34, 0, 0]); cau(k, 0, .64, -.42, .2, c, [.68, .52, 2.2], 7, 5); cau(k, 0, .72, -.85, .05, '#d11f1a', [1.3, .7, .6], 5, 3)
  cau(t, 0, .765, -.36, .14, '#1e1e22', [.95, .42, 2.95], 7, 4); k.hop(.17, .19, .3, 0, .33, .04, '#8f9499'); k.ong([-.16, .2, -.2], [-.175, .3, -.88], .036, .045, '#d2d5d8', 6); t.hop(.03, .08, .6, .115, .3, -.32, '#1d1e22'); t.hop(.13, .22, .28, 0, .5, .05, '#303238'); k.ong([-.12, .8, -.62], [.12, .8, -.62], .011, .011, KIM, 3, true); t.hop(.19, .135, .01, 0, .515, -.93, '#26282c', [-.28, 0, 0])
  return { tron: t.gop(), kim: k.gop() }
}
const gheXa = k => { const A = '#c8bfae', B = '#b3aa98'; k.hop(1.5, .085, .44, 0, .452, .005, A); k.hop(1.46, .38, .07, 0, .69, -.215, A, [-.09, 0, 0]); k.hop(.9, .08, .07, 0, .91, -.235, A, [-.09, 0, 0]); for (const x of [-.55, .55]) { k.hop(.1, .36, .28, x, .22, 0, B); k.hop(.1, .05, .4, x, .025, 0, B) } }

// ===== kho mẫu: mỗi loại trả bộ hình {tên vật liệu: hình} theo từng mức =====
const KIEU = { '#a5563c': 0, '#d8d2c2': 1, '#8b9aa0': 2 }
const mot = (vl, f) => { const k = new Khoi(); f(k); return { [vl]: k.gop() } }
const hai = f => { const k = new Khoi(), q = new Khoi(); f(k, q); return { tron: k.gop(), den: q.gop() } }
// chín đầu cành của mỗi thế đào, rải như bản cũ
const theDao = hat => { const X = xucXac(hat * 131 + 17); return Array.from({ length: 9 }, (_, i) => V(Math.cos(i * .7) * X.rr(.4, .8), X.rr(1.3, 2.2), Math.sin(i * .7) * X.rr(.4, .8))) }
const MAU = {
  xe: (m, c) => m > 1 ? xeXa(c) : xeMay(c),
  ghe: m => mot('da', m > 1 ? gheXa : gheDa),
  chau: (m, c, hoa, hat) => mot('tron', k => (m > 1 ? chauCayXa : chauCay)(k, KIEU[c] ?? 0, hoa, hat)),
  quat: (m, hat) => hai((k, q) => (m > 1 ? quatXa : cayQuat)(k, q, hat)),
  dao: (m, hat) => hai((k, q) => (m > 1 ? daoXa : cayDao)(k, q, theDao(hat), hat))
}
const DS = [] // {loai, mt, kho, tam} mọi vật đã đặt
// Ghi một vật vào danh sách; loai = [tên mẫu, ...tham số], mt là chỗ đặt trong làng, kho là số đoạn đường 60 m
export const datVat = (loai, mt, kho) => DS.push({ loai, khoa: loai.join('|'), mt, kho, muc: -1, id: {} })
// Nhận các xe máy dựng dọc phố đã ghi ở I.xedung, mỗi màu một mẫu để lốp vẫn đen, vành vẫn sáng
export const nhanXeDung = I => { for (const m of I.xedung || []) datVat(['xe', '#' + (m.mau || new T.Color('#ffffff')).getHexString()], m, null); delete I.xedung }

let LO = null, cu = V(1e9, 0, 0), luc = 0
// nén như các khối của làng: pháp tuyến 8 bit, màu 16 bit giảm nửa (vật liệu của làng đã nhân đôi)
const nen = (g, uvCo) => {
  const c = g.attributes.position.count, p = g.attributes.position.array, n = g.attributes.normal.array, m = g.attributes.color.array, N = new Int8Array(c * 4), C = new Uint16Array(c * 4), x = new T.BufferGeometry()
  for (let i = 0; i < c; i++) { for (let j = 0; j < 3; j++) { N[i * 4 + j] = Math.max(-127, Math.min(127, n[i * 3 + j] * 127)); C[i * 4 + j] = Math.min(65535, m[i * 3 + j] * .5 * 65535) } C[i * 4 + 3] = 65535 }
  x.setAttribute('position', new T.BufferAttribute(p, 3)); x.setAttribute('normal', new T.BufferAttribute(N, 4, true)); x.setAttribute('color', new T.BufferAttribute(C, 4, true))
  if (uvCo) { const u = new Float32Array(c * 2); for (let i = 0; i < c; i++) { const j = i * 3, X = Math.abs(n[j]), Y = Math.abs(n[j + 1]), Z = Math.abs(n[j + 2]); u[i * 2] = (X > Z && Y <= .7 ? p[j + 2] : p[j]) / uvCo; u[i * 2 + 1] = (Y > .7 ? p[j + 2] : p[j + 1]) / uvCo } x.setAttribute('uv', new T.BufferAttribute(u, 2)) }
  x.setIndex(new T.BufferAttribute(new Uint32Array(g.index.array), 1)); return x
}
// Khối nhà của từng đoạn đường, để khi một chương giấu đoạn nào thì vật ở đoạn đó cũng ẩn theo. khoa: tên các khối theo đúng thứ tự vừa thêm vào cảnh
const NHA = new Map()
export const ganDoan = (sc, khoa) => { const l = sc.children.slice(-khoa.length); khoa.forEach((k, i) => { const [m, kho] = k.split('|'); if (m === 'tron') NHA.set(+kho, l[i]) }) }
// Dựng các lô vẽ sau khi cả làng đã đặt xong. sc: cảnh, M: bảng vật liệu của main.js, cam: mắt người chơi
export const dungVatXa = (sc, M, cam) => {
  const HINH = new Map(), gom = {}
  for (const v of DS) if (!HINH.has(v.khoa)) { const [t, ...a] = v.loai, h = []; for (let m = DT ? 1 : 0; m < 3; m++) h[m] = voiMuc(m > 0, () => MAU[t](m, ...a)); HINH.set(v.khoa, h); for (const b of h) if (b) for (const k in b) { b[k] = nen(b[k], M[k].map ? M[k].userData.sz || 1 : 0); (gom[k] = gom[k] || []).push(b[k]) } }
  LO = {}
  for (const k in gom) {
    const sl = DS.filter(v => HINH.get(v.khoa)[2][k]).length, o = LO[k] = new T.BatchedMesh(sl, gom[k].reduce((a, g) => a + g.attributes.position.count, 0), gom[k].reduce((a, g) => a + g.index.count, 0), M[k])
    o.sortObjects = false; o.frustumCulled = false; o.castShadow = k !== 'den'; o.receiveShadow = true; for (const g of gom[k]) g.lo = o.addGeometry(g)
    o.geometry.boundingSphere = new T.Sphere(V(0, -1e4, 0), 1) // để các chương tách khối của làng bỏ qua lô này
    // tự chọn lại mức mỗi khi mắt người chơi (không phải mắt của mặt nước) sắp vẽ
    const ve = o.onBeforeRender, bong = o.onBeforeShadow; o.onBeforeRender = function (r, s, c, ...a) { if (c === cam) capNhatVatXa(cam.position); ve.call(this, r, s, c, ...a) }; o.onBeforeShadow = function (r, b, c, ...a) { capNhatVatXa(cam.position); bong.call(this, r, b, c, ...a) }
    sc.add(o)
  }
  for (const v of DS) { v.h = HINH.get(v.khoa); v.x = v.mt.elements[12]; v.z = v.mt.elements[14]; for (const k in v.h[2]) { const i = v.id[k] = LO[k].addInstance(v.h[2][k].lo); LO[k].setMatrixAt(i, v.mt); LO[k].setVisibleAt(i, false) } }
  for (const h of HINH.values()) for (const b of h) if (b) for (const k in b) b[k] = { lo: b[k].lo } // hình đã chép vào lô, thả bản rời
  capNhatVatXa(cam.position)
}
// Chọn mức cho từng vật theo chỗ đứng c; chỉ tính lại khi đã đi hơn một mét hoặc sau nửa giây
const XA = DT ? 120 : 260
const capNhatVatXa = c => {
  const t = performance.now(); if (!LO || cu.distanceTo(c) < 1 && t - luc < 500) return; cu.copy(c); luc = t
  for (const v of DS) {
    const d = Math.hypot(v.x - c.x, v.z - c.z), n = v.muc < 0 ? 0 : 1, m = d > XA || NHA.get(v.kho)?.visible === false ? 3 : d < MOC[0] + (v.muc === 0 ? n : 0) ? 0 : d < MOC[1] + (v.muc === 1 ? n : 0) ? 1 : 2; if (m === v.muc) continue
    for (const k in v.id) { LO[k].setVisibleAt(v.id[k], m < 3); if (m < 3) LO[k].setGeometryIdAt(v.id[k], v.h[m][k].lo) } v.muc = m
  }
}
export const soVat = () => DS.reduce((a, v) => (a[v.loai[0] + v.muc] = (a[v.loai[0] + v.muc] || 0) + 1, a), {})
// Các mẫu xa và thế đào, cho trang xem thử
export { chauCayXa, quatXa, daoXa, xeXa, gheXa, theDao }
