// Cuối làng: ngã ba, ao vuông và đảo đu, đường ra vành đai 2, xưởng may, đồng lúa. Dựng theo ảnh vệ tinh 10 và 11, có mặt quanh năm.
// Mọi chỗ đặt tính bằng khung (a,b) trong cuoi_lang_so.js
import * as D from './main.js'
import * as CL from './cuoi_lang_so.js'
import { NEN, NUOC, NOI_THEM, VIEC, MOI_KHUNG, CHAN } from './dang_ky.js'
import { laDem } from './canh3.js'
import * as DT_ from './du_tre.js'
import { RONG, rung } from './cau_tre.js'
import { nuocAo, nuocNho, datDen } from './nuoc_ao.js'
import { taoTieng } from './c7_tieng.js'
const { T, PI, V, M, B, I, sc, K, add, box, tam, limb, ball, bien, ins, TM, WY, DANHA, DEN, SHOP, DENDUONG, DAYDIEN, pt } = D, { q, nguoc } = CL
const DTM = typeof matchMedia !== 'undefined' && (matchMedia('(pointer:coarse)').matches || /[?&]dt\b/.test(location.search))
let hat = 41
const rn = () => (hat = (hat * 16807) % 2147483647) / 2147483647, rg = (a, b) => a + (b - a) * rn(), lay = a => a[rn() * a.length | 0]
const P3 = (a, b, y = 0) => { const [x, z] = q(a, b); return V(x, y, z) }
const RY0 = Math.atan2(-CL.E.E1[1], CL.E.E1[0]) // góc quay để trục x của khung trùng +a
const kh = (a, b) => 'cl' + Math.floor((a + 300) / 75) + '_' + Math.floor((b + 100) / 75) // mảnh gộp khối 75 m
// đặt khung tại (a,b): trục x cục bộ quay h (radian) từ +a về phía +b
const O = (a, b, h, f, y = 0) => K(TM(P3(a, b, y), RY0 - h), kh(a, b), f)
const DO = PI / 180

// ===== dọn chỗ: rút khỏi khối chung những nhà, cây, tường cũ dùng để chặn cuối đường, nằm đè lên khu này =====
const donCho = () => {
  const vung = (x, z) => {
    const [a, b] = nguoc(x, z)
    if (a < -150 || a > 215 || b < -75 || b > 330) return false
    const u = a + 5.6, v = b + 11.85, s = .205 * u - .98 * v, d = .976 * u + .205 * v
    if (d < -2) return s < -.4
    if (d < 5.6) return s < .5
    if (d < 20.2) return s < 6.4
    return b > -34
  }
  const nha = DANHA.map(p => [p, vung(p.x, p.z)])
  const bo = (x, z) => { let m = 1e9, o = null; for (const n of nha) { const l = Math.hypot(n[0].x - x, n[0].z - z); if (l < m) { m = l; o = n } } return m < 8.5 ? o[1] : vung(x, z) }
  for (const [k, l] of B) {
    const giu = []
    for (const g of l) {
      const p = g.attributes.position.array; let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9
      for (let i = 0; i < p.length; i += 3) { x0 = Math.min(x0, p[i]); x1 = Math.max(x1, p[i]); z0 = Math.min(z0, p[i + 2]); z1 = Math.max(z1, p[i + 2]) }
      if (Math.max(x1 - x0, z1 - z0) > 24 || !bo((x0 + x1) / 2, (z0 + z1) / 2)) giu.push(g)
    }
    if (giu.length < l.length) giu.length ? B.set(k, giu) : B.delete(k)
  }
  for (const k in I) I[k] = I[k].filter(m => !(k.startsWith('cay_') || k === 'cau' ? vung : bo)(m.elements[12], m.elements[14]))
  for (const L of [DEN, SHOP, DENDUONG]) for (let i = L.length - 1; i >= 0; i--) if (bo(L[i].x, L[i].z)) L.splice(i, 1)
  for (let i = D.led.length - 1; i >= 0; i--) if (vung(D.led[i][0].x, D.led[i][0].z)) D.led.splice(i, 1)
  for (const o of [...sc.children]) if (o.isMesh && !o.isInstancedMesh && o.geometry.type === 'PlaneGeometry' && bo(o.position.x, o.position.z)) sc.remove(o)
  for (let i = DANHA.length - 1; i >= 0; i--) if (nha[i][1]) DANHA.splice(i, 1)
}

// ===== khuôn dựng chung =====
// mảng đất phẳng từ đa giác
const mang = (P, y, k, c) => {
  const g = new T.ShapeGeometry(new T.Shape(P.map(p => { const [x, z] = q(...p); return new T.Vector2(x, -z) }))).rotateX(-PI / 2).translate(0, y, 0)
  D.setKho(kh(P.reduce((s, p) => s + p[0], 0) / P.length, P.reduce((s, p) => s + p[1], 0) / P.length)); add(k, g, c)
}
const hcn = (a0, a1, b0, b1) => [[a0, b0], [a1, b0], [a1, b1], [a0, b1]]
const cong = P => new T.CatmullRomCurve3(P.map(p => P3(...p)), false, 'catmullrom', .5)
// dải chạy theo đường cong c, từ mép l tới mép r (âm là bên trái chiều đi)
const daiCong = (c, l, r, y, k, mau, u0 = 0, u1 = 1) => {
  const dai = c.getLength() * (u1 - u0), n = Math.max(1, Math.ceil(dai / 4)), z = M[k].userData.sz || 1, H = i => { const u = u0 + (u1 - u0) * i / n, p = c.getPointAt(u), t = c.getTangentAt(u); return [l, r].map(d => V(p.x - t.z * d, y, p.z + t.x * d)) }
  for (let i = 0; i < n; i += 15) {
    const X = [], U = []
    for (let j = i; j < Math.min(n, i + 15); j++) { const [a, b] = H(j), [e, f] = H(j + 1), v0 = dai * j / n / z, v1 = dai * (j + 1) / n / z, w = (r - l) / z; X.push(...a.toArray(), ...f.toArray(), ...b.toArray(), ...a.toArray(), ...e.toArray(), ...f.toArray()); U.push(0, v0, w, v1, w, v0, 0, v0, 0, v1, w, v1) }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(X, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(U, 2))
    // chiều tam giác ngửa lên trên
    for (let t = 0; t < X.length; t += 9) if ((X[t + 5] - X[t + 2]) * (X[t + 6] - X[t]) - (X[t + 3] - X[t]) * (X[t + 8] - X[t + 2]) < 0) for (const [m, w, A] of [[3, 3, g.attributes.position.array], [2, 2, g.attributes.uv.array]]) { const o = t / 9 * 3 * w; for (let e = 0; e < m; e++) { const s = A[o + w + e]; A[o + w + e] = A[o + 2 * w + e]; A[o + 2 * w + e] = s } }
    const [a, b] = nguoc(H(i)[0].x, H(i)[0].z); D.setKho(kh(a, b)); add(k, g, mau, 1)
  }
}
// trồng cây, bỏ qua chỗ lấn vào lòng đường
const DUONG_ = [[CL.VANH_DAI, 6.8], [CL.DUONG5, 3.7], [[[-3, -11.75], [215, -11.9]], 2.7]], lanDuong = (a, b) => DUONG_.some(([P, r]) => P.some((p, i) => { if (!i) return false; const o = P[i - 1], x = p[0] - o[0], y = p[1] - o[1], t = Math.max(0, Math.min(1, ((a - o[0]) * x + (b - o[1]) * y) / (x * x + y * y))); return Math.hypot(a - o[0] - x * t, b - o[1] - y * t) < r }))
const cay = (k, a, b, s = 1) => lanDuong(a, b) || ins('cay_' + k, TM(P3(a, b), rg(0, 7), [s, s * rg(.92, 1.1), s]))
const cauCao = (a, b, h = 1) => ins('cau', TM(P3(a, b), rg(0, 6), [1, h, 1]))
// tấm tam giác, tứ giác từ các điểm cục bộ
const tg = (k, L, c) => { const X = []; for (let i = 1; i + 1 < L.length; i++) X.push(...L[0], ...L[i], ...L[i + 1]); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(X, 3)); add(k, g, c) }
// mái dốc hai bên phủ dd (theo x) x ww (theo z); doc=true: nóc chạy theo x
const mai = (k, dd, ww, H, h, c, doc, ra = .4) => {
  const x = dd / 2 + ra, z = ww / 2 + ra, e = h * ra / ((doc ? ww : dd) / 2)
  if (doc) { for (const s of [-1, 1]) tg(k, [[-x, H - e, s * z], [x, H - e, s * z], [x, H + h, 0], [-x, H + h, 0]], c); box('cu', dd + ra * 2, .16, .26, 0, H + h + .04, 0, k === 'ton' ? c : '#7c4a3a') }
  else { for (const s of [-1, 1]) tg(k, [[s * x, H - e, -z], [s * x, H - e, z], [0, H + h, z], [0, H + h, -z]], c); box('cu', .26, .16, ww + ra * 2, 0, H + h + .04, 0, k === 'ton' ? c : '#7c4a3a') }
}
// tường hồi
const hoiNha = (k, dd, ww, H, h, c, doc) => { for (const s of [-1, 1]) tg(k, doc ? [[s * dd / 2, H, -ww / 2], [s * dd / 2, H, ww / 2], [s * dd / 2, H + h, 0]] : [[-dd / 2, H, s * ww / 2], [dd / 2, H, s * ww / 2], [0, H + h, s * ww / 2]], c) }
// một nhà: mặt tiền ở +x, rộng w (theo z), sâu d (theo x). o: {tang,mai:'ngoi|ton|bang',mauMai,mau,cu,doc,cua,hien,lech}
const nha = (a, b, h, w, d, o = {}) => O(a, b, h, () => {
  const tang = o.tang || 1, ht = 3.3, H = tang * ht + (o.them || 0), k = o.cu ? 'cu' : 'tuong', c = o.mau || '#efe7d2', x = d / 2, cua = o.cua || lay(['#7b5236', '#4f7f78', '#5b7fa5', '#8a5b3c'])
  DANHA.push(P3(a, b))
  box(k, d, H, w, 0, H / 2, 0, c); box('cu', d + .04, .4, w + .04, 0, .2, 0, '#8d877b')
  if (o.mai === 'bang') {
    box('cu', d + .3, .18, w + .2, 0, H + .09, 0, '#b9b2a4'); for (const s of [-1, 1]) box(k, .12, .6, w, s * d / 2, H + .4, 0, c)
    if (rn() < .7) { const z = rg(-w / 4, w / 4); limb('kim', V(-1, H + 1.1, z - .8), V(-1, H + 1.1, z + .8), .5, .5, '#c9ced2', 12); box('kim', .7, .6, 1.3, -1, H + .4, z, '#7d8790') }
  } else { const hm = o.nhon || (o.mai === 'ton' ? 1.1 : 1.8), dd = !!o.doc; mai(o.mai === 'ton' ? 'ton' : 'ngoi', d, w, H, hm, o.mauMai || lay([D.NG, D.NGC, '#a8553c']), dd); hoiNha(k, d, w, H, hm, c, dd) }
  // mặt tiền
  const cx = o.lech || 0
  if (o.cuaXep) tam(o.cuaXep, Math.min(3.4, w * .7), 2.55, x + .05, 1.3, cx, 1, cua)
  else { tam('chop', 1.5, 2.25, x + .04, 1.3, cx, 1, cua); for (const s of [-1, 1]) if (w / 2 - .7 - Math.abs(cx + s * w * .32) > -.2) { tam('chop', 1.05, 1.25, x + .04, 1.75, cx + s * w * .32, 1, cua); box('cu', .14, .08, 1.3, x + .06, 1.06, cx + s * w * .32, '#a89f8c') } }
  box('cu', .9, .14, 2.2, x + .5, .07, cx, '#b0a894')
  for (let t = 1; t < tang; t++) { box('tuong', 1.1, .14, w, x + .5, t * ht, 0, '#d8d0be'); D.lan(x + 1, t * ht + .07, -w / 2 + .1, w / 2 - .1, '#e8e2d2', 1); for (const s of [-1, 1]) tam('chop', 1.05, 1.9, x + .04, t * ht + 1.35, s * w * .26, 1, cua) }
  // cửa sổ hông và sau
  for (let t = 0; t < tang; t++) for (const s of [-1, 1]) for (const u of d > 8 ? [-.25, .22] : [0]) K(D.L.cur.clone().multiply(TM(V(u * d, t * ht + 1.75, s * (w / 2 + .03)), -PI / 2)), kh(a, b), () => tam('chop', .95, 1.2, 0, 0, 0, 1, cua))
  tam('chop', .95, 1.2, -x - .03, 1.75, w * .2, -1, cua)
  if (o.hien) { tg('ton', [[x, 2.95, -w / 2], [x, 2.95, w / 2], [x + 2, 2.5, w / 2], [x + 2, 2.5, -w / 2]], o.hien); for (const s of [-1, 1]) limb('kim', V(x + 1.9, 0, s * (w / 2 - .15)), V(x + 1.9, 2.55, s * (w / 2 - .15)), .035, .035, '#9aa0a4', 5) }
  if (o.co) D.coTo(x + .15, 2.5, w / 2 - .2, 1)
  if (o.den) D.long(V(x + (o.hien ? 1.6 : .6), 2.45, w * .3), .9)
})
// tường rào thấp chạy thẳng từ (a0,b0) tới (a1,b1)
const tuongRao = (a0, b0, a1, b1, h, c) => { const A = P3(a0, b0), Bb = P3(a1, b1), l = A.distanceTo(Bb), ang = Math.atan2(b1 - b0, a1 - a0), n = Math.max(1, Math.round(l / 12)); for (let i = 0; i < n; i++) { const t = (i + .5) / n; O(a0 + (a1 - a0) * t, b0 + (b1 - b0) * t, ang, () => { box('cu', l / n, h, .18, 0, h / 2, 0, c); box('cu', l / n, .1, .3, 0, h + .05, 0, '#8a857a') }) } }
// hàng rào cọc tre
const raoTre = (a0, b0, a1, b1, h = 1.1) => O(a0, b0, Math.atan2(b1 - b0, a1 - a0), () => { const l = Math.hypot(a1 - a0, b1 - b0); for (let x = 0; x <= l; x += .5) limb('tron', V(x, 0, 0), V(x + rg(-.05, .05), h + rg(-.1, .15), rg(-.04, .04)), .025, .02, lay(['#a58f5c', '#8f7c50', '#b59d66']), 4); for (const y of [.35, h - .2]) limb('tron', V(0, y, .03), V(l, y, .03), .022, .022, '#94804f', 4) })
// bụi chuối
const chuoi = (a, b, k = 1) => O(a, b, rg(0, 6), () => { for (let i = 0; i < 3; i++) { const x = rg(-.8, .8), z = rg(-.8, .8), h = rg(1.6, 2.5) * k; limb('tron', V(x, 0, z), V(x, h, z), .13, .09, '#7f8f4e', 7); for (let j = 0; j < 6; j++) { const g = j * 1.05 + rg(-.2, .2), l = rg(1.4, 2) * k, w = .27 * k, c = Math.cos(g), s = Math.sin(g), m = [x + c * l * .55, h + .55 * k, z + s * l * .55], e = [x + c * l, h + rg(-.3, .2), z + s * l], n = [-s * w, 0, c * w], mau = lay(['#5f8f3a', '#74a444', '#4f7d33']); tg('tron', [[x, h, z], [m[0] + n[0], m[1] - .08, m[2] + n[2]], e, [m[0] - n[0], m[1] - .08, m[2] - n[2]]], mau) } } })

// ===== đất, bờ, nước =====
const datNen = () => {
  // cỏ quanh ao và trên đảo
  mang(hcn(2.5, 113.4, -6.4, .02).map(p => p[0] < 5 && p[1] > -1 ? [9, 0] : p), .004, 'co', '#b9b48c'); mang([[108, 0], [118, -6.4], [135, 80], [126, 76], [120, 50], [113, 20]], .003, 'co', '#a9ab84')
  mang([[126, 76], [135, 80], [131, 92], [51, 97], [51, 88.5], [75, 87.5], [90, 86.5], [121, 84.5], [125.6, 81]], .003, 'co', '#a9ab84')
  mang([[-8, 57], [0, 58.2], [16, 57.6], [33, 57.2], [36.4, 54.5], [44, 66], [45.4, 68], [36, 66], [14.4, 65.6], [-3, 65], [-13, 62]], .004, 'co', '#a3a57c')
  mang([[45.4, 68], [51, 67.5], [51, 88.5], [51, 97], [8, 97], [12, 92], [45.4, 91]], .003, 'co', '#a9ab84')
  mang(CL.DAO, .005, 'co', '#a2a878'); mang(hcn(43, 77, 31, 60), .009, 'co', '#d8c19a')
  // sân đất nhẵn dưới gốc đu và quanh chiếu
  const san = (r, h) => Array.from({ length: 18 }, (_, i) => { const p = DT_.td(r * Math.cos(i / 9 * PI) * (.9 + .12 * Math.sin(i * 2.3)), h * Math.sin(i / 9 * PI) * (.9 + .1 * Math.cos(i * 1.7))); return nguoc(p.x, p.z) })
  mang(san(7.4, 4.6), .013, 'dat', '#f2e6c8')
  // bờ ao: kè đá phía đường và phía xóm, bờ đất chỗ khác
  const da = D.tex(512, 256, (c, w, h) => { c.fillStyle = '#6d675b'; c.fillRect(0, 0, w, h); for (let i = 0; i < 210; i++) { const x0 = rn() * w, y0 = rn() * h, r = rg(14, 30), v = rg(-22, 22) | 0; for (const o of [-w, 0, w]) { c.fillStyle = `rgb(${158 + v},${150 + v},${134 + v})`; c.beginPath(); for (let j = 0; j < 8; j++) { const a = j / 8 * 6.28; c.lineTo(x0 + o + Math.cos(a) * r * (.8 + .25 * Math.sin(i + j * 2.3)), y0 + Math.sin(a) * r * .72 * (.8 + .25 * Math.cos(i * 2 + j))) } c.fill(); c.strokeStyle = 'rgba(58,52,42,.55)'; c.lineWidth = 2.5; c.stroke() } } })
  const ke = { v: [], u: [] }, dat = { v: [], u: [] }
  // bờ dốc dọc một đa giác khép kín; loai(i) cho biết cạnh i xây kè hay để đất
  const bo = (P, loai) => {
    const n = P.length, W = P.map(p => { const [x, z] = q(...p); return V(x, 0, z) }), dt = W.reduce((s, p, i) => { const r = W[(i + 1) % n]; return s + p.x * r.z - r.x * p.z }, 0), dau = dt > 0 ? 1 : -1
    const phap = (a, b) => { const t = b.clone().sub(a).normalize(); return V(-t.z * dau, 0, t.x * dau) }
    const goc = W.map((p, i) => phap(W[(i + n - 1) % n], p).add(phap(p, W[(i + 1) % n])).normalize())
    for (let i = 0; i < n; i++) {
      const a = W[i], b = W[(i + 1) % n], l = a.distanceTo(b), m = Math.max(1, Math.ceil(l / 3)), kk = loai(i), o = kk ? ke : dat
      const cat = t => { const p = a.clone().lerp(b, t), r = goc[i].clone().lerp(goc[(i + 1) % n], t).normalize(), sau = kk ? .42 : Math.min(1.05, .75 + .3 * Math.sin(p.x * 1.3 + p.z)); return [p.setY(kk ? .02 : -.0), p.clone().addScaledVector(r, sau).setY(WY - .35)] }
      for (let j = 0; j < m; j++) { const [p, r] = cat(j / m), [s, w] = cat((j + 1) / m), u0 = l * j / m / 3, u1 = l * (j + 1) / m / 3; for (const [z, u, v] of [[p, u0, 1], [r, u0, .3], [s, u1, 1], [s, u1, 1], [r, u0, .3], [w, u1, .3]]) { o.v.push(z.x, z.y, z.z); o.u.push(u, v) } }
    }
  }
  const canh = Object.entries(CL.BO).flatMap(([k, l]) => l.slice(1).map(() => k)), KE = new Set(['bac', 'gocTB', 'tay'])
  bo(CL.AO_LON, i => KE.has(canh[i])); for (const h of CL.HO.slice(1)) bo(h, () => h === CL.AO_NHO ? 0 : 1)
  for (const [o, m, c] of [[ke, da, 0xffffff], [dat, M.dat.map, 0xb9b08c]]) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(o.v, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(o.u, 2)); g.computeVertexNormals(); const x = new T.Mesh(g, new T.MeshStandardMaterial({ map: m, color: c, roughness: 1, side: 2 })); x.receiveShadow = true; sc.add(x) }
  // gờ xi măng trên mép kè, chừa đầu cầu tre
  for (const k of ['bac', 'gocTB', 'tay']) CL.BO[k].slice(1).forEach((p1, i) => { const p0 = CL.BO[k][i]; for (const [t0, t1] of k === 'bac' ? [[0, (CL.CAU.a - 1.1 - 9) / 99], [(CL.CAU.a + 1.1 - 9) / 99, 1]] : [[0, 1]]) { const f = t => [p0[0] + (p1[0] - p0[0]) * t, p0[1] + (p1[1] - p0[1]) * t], A = f(t0), Bb = f(t1), l = Math.hypot(Bb[0] - A[0], Bb[1] - A[1]), g = Math.atan2(Bb[1] - A[1], Bb[0] - A[0]); O((A[0] + Bb[0]) / 2, (A[1] + Bb[1]) / 2, g, () => box('cu', l + .2, .16, .34, 0, .06, 0, '#b5ae9f')) } })
  // đầu sông làng: tường chắn và lan can trước đường nhỏ bờ bắc
  { const a = pt(CL.DAU_SONG[0], D.RB), b = pt(CL.DAU_SONG[1], D.RE), [a0, b0] = nguoc(a.x, a.z), [a1, b1] = nguoc(b.x, b.z), l = Math.hypot(a1 - a0, b1 - b0), g = Math.atan2(b1 - b0, a1 - a0)
    O((a0 + a1) / 2, (b0 + b1) / 2, g, () => { box('cu', l, 1.5, .3, 0, -.72, 0, '#9a9484'); box('cu', l + .6, .2, .5, 0, .1, 0, '#b5ae9f'); for (let i = 0; i <= 5; i++) { const x = -l / 2 + l * i / 5; box('tuong', .16, .9, .16, x, .6, 0, '#e8e4d8'); box('tron', .17, .22, .17, x, .86, 0, '#c8382c') } for (const y of [.55, .9]) limb('kim', V(-l / 2, y, 0), V(l / 2, y, 0), .035, .035, '#d8d4c8', 6) }) }
}

// ===== đường =====
const C5 = D.C5, VD = cong(CL.VANH_DAI), dai5 = D.LEN5
const duong = () => {
  D.dai(-3.5, -2.35, .006, 4000, 4000 + dai5 - 14, 'dat', '#efe8d4'); D.dai(2.35, 3.4, .006, 4006, 4000 + dai5 - 14, 'dat', '#efe8d4')
  D.dai(-2.45, 2.45, .014, 4000, 4000 + dai5, 'nhua', '#f2efe8')
  const ngoai = cong(CL.DUONG_NGOAI); daiCong(ngoai, -2, 2, .013, 'via', '#d5cfc0', .02)
  // đường nhỏ bờ bắc ao, đường nhỏ đi về phía tây
  daiCong(cong([[-4.2, -11.75], [30, -11.75], [90, -11.75], [160, -11.8], [215, -11.9]]), -2.25, 2.25, .018, 'via', '#d8d1c2')
  const T1 = [2.4, 14, 30, 44, 56].map(d => CL.gocLang(-7.7, -d)); daiCong(cong(T1), -1.75, 1.75, .018, 'via', '#d2cbbb')
  // vệt loe ở ngã ba
  mang([CL.gocLang(-1, 2.3), CL.gocLang(-5.5, 2.3), [-3.4, -8.6], [-1.6, -9.5], [2.4, -9.6], [2.4, -14], [-.6, -14.6]], .016, 'via', '#d2cbbb')
  // tấm đan bắc qua mương bờ bắc
  O(115.6, -7.7, 0, () => box('cu', 4.6, .16, 4, 0, -.04, 0, '#b5ae9f')); daiCong(cong([[115.4, -5.8], [119, 8], [127, 45], [138, 88], [146, 125]]), -1.3, 1.3, .008, 'dat', '#eadfbe')
  // lối đi dọc bờ bắc ao và lối men dải bờ cây sang đảo
  daiCong(cong([[.8, -5.2], [6, -3.9], [30, -3.7], [70, -3.8], [113, -3.8]]), -.85, .85, .014, 'gach', '#c9c2b2')
  daiCong(cong([[-13.4, 60.6], [-6, 61], [10, 61.6], [26, 61.3], [36, 60.4], [44, 56]]), -.8, .8, .012, 'dat', '#f0e2c0')
  daiCong(cong([[49.6, 23.4], [49.8, 29], [52, 35], [54, 39]]), -.75, .75, .012, 'dat', '#f0e2c0')
  // vành đai 2: lề đất, mặt nhựa, vạch kẻ
  for (const [l, r] of [[-6.4, -4.55], [4.55, 6.4]]) daiCong(VD, l, r, .012, 'dat', '#e6dfca'); daiCong(VD, -4.6, 4.6, .03, 'nhua', '#c9c9cc')
  const L = VD.getLength(), vach = (s, dai, d, rong, c) => { const u = s / L, p = VD.getPointAt(u), t = VD.getTangentAt(u), [a, b] = nguoc(p.x - t.z * d, p.z + t.x * d); K(TM(V(p.x - t.z * d, 0, p.z + t.x * d), Math.atan2(t.x, t.z)), kh(a, b), () => tg('tron', [[-rong / 2, .042, -dai / 2], [-rong / 2, .042, dai / 2], [rong / 2, .042, dai / 2], [rong / 2, .042, -dai / 2]], c)) }
  for (let s = 40; s < L - 40; s += 9) vach(s, 3.6, 0, .16, '#e9e7e0')
  for (let s = 42; s < L - 42; s += 7.9) for (const d of [-4.15, 4.15]) vach(s, 8, d, .16, '#e4e2da')
  // vạch giảm tốc sơn vàng trước ba lối rẽ
  const gan = (a, b) => { const p = P3(a, b); let m = 1e9, s = 0; for (let i = 0; i <= 600; i++) { const w = VD.getPointAt(i / 600), l = (w.x - p.x) ** 2 + (w.z - p.z) ** 2; if (l < m) { m = l; s = i / 600 * L } } return s }
  for (const [a, b] of [[-79, 189], [-55.7, 207], [-7, 233]]) { const s = gan(a, b); for (let i = -4; i <= 4; i++) vach(s + i * .55, .28, 0, 8, '#d8ac3c') }
  for (const [a, b, d, c] of [[-66, 206, -6.6, 1], [2, 234, 6.6, -1]]) { const s = gan(a, b), p = VD.getPointAt(s / L), t = VD.getTangentAt(s / L), [u, v] = nguoc(p.x - t.z * d, p.z + t.x * d); K(TM(V(p.x - t.z * d, 0, p.z + t.x * d), Math.atan2(t.x, t.z) + (c > 0 ? 0 : PI)), kh(u, v), () => { limb('kim', V(0, 0, 0), V(0, 2.7, 0), .04, .04, '#c9ced2', 6); tg('tron', [[-.42, 2.05, -.03], [.42, 2.05, -.03], [0, 2.8, -.03]], '#c8281e'); tg('tron', [[-.29, 2.12, -.045], [.29, 2.12, -.045], [0, 2.64, -.045]], '#f2c62c') }) }
}

// ===== phía tây đường: nhà, sân lát, xưởng may =====
const phiaTay = () => {
  nha(-25.5, 5, 0, 13, 9, { mai: 'ton', mauMai: '#8fa3bf', mau: '#e9e6da', cuaXep: 'xep', them: .6, den: 1, co: 1 })
  nha(-36.5, 12, 90 * DO, 12, 8, { mai: 'ton', mauMai: '#7f95b5', mau: '#dcd6c6', cu: 1 }); nha(-34.5, 19, 90 * DO, 12, 4.6, { mai: 'ngoi', mau: '#e3d3a8', cu: 1 })
  nha(-31, 23.8, 90 * DO, 21, 5, { mai: 'ton', mauMai: '#a59f92', mau: '#cfc8b8', cu: 1, nhon: .8 })
  tuongRao(-15.6, 12, -16.6, 27, 1.5, '#c9c3b4'); for (const [a, b] of [[-18, 4], [-19, 14], [-18.5, 21]]) cay(lay(['nho', 'xoai']), a, b, rg(.8, 1))
  // sân lát có bồn hoa tròn
  mang([[-45, 28], [-18, 28], [-20, 54], [-46, 54]], .03, 'gach', '#cfc7b6')
  O(-32, 43, 0, () => { for (const [r, y, c] of [[3.6, .25, '#b9ab94'], [3.3, .3, '#6f8a4a'], [1.7, .5, '#c4b69e'], [1.4, .56, '#7c9a50']]) add('tron', new T.CylinderGeometry(r, r, y, 24).translate(0, y / 2, 0), c); for (let i = 0; i < 40; i++) { const a = i * .157, r = i % 2 ? 2.5 : 1; ball('tron', V(r * Math.cos(a), i % 2 ? .42 : .72, r * Math.sin(a)), .17, lay(['#e0418a', '#ffb52e', '#e8432e', '#f6f0e0']), [1, .8, 1], 5) } })
  for (const [a, b] of [[-41, 36], [-25, 34], [-24, 50], [-40, 50], [-19.6, 36], [-19.8, 44], [-20.6, 52]]) cay(lay(['nho', 'bang', 'nho']), a, b, rg(.75, 1))
  tuongRao(-17.2, 28, -19.4, 47, 1.3, '#d8d3c6'); for (const b of [48, 53]) O(-19.8, b, 0, () => { box('tuong', .5, 2.5, .5, 0, 1.25, 0, '#e3d3a2'); box('cu', .66, .14, .66, 0, 2.55, 0, '#a89f8c') })
  nha(-53, 38, 0, 20, 8.5, { mai: 'ngoi', mauMai: '#8a5a44', mau: '#e4dcc4', cu: 1 }); nha(-36, 60.5, -90 * DO, 22, 9, { mai: 'ngoi', mau: '#e8d9ae', co: 1 })
  // vườn cây trước xưởng
  for (const [a, b] of [[-34, 71], [-28, 70], [-23.5, 73], [-34, 78], [-27, 80], [-31, 86], [-25, 87], [-35, 92], [-28.5, 93], [-24.5, 94]]) cay(lay(['xoai', 'nho', 'lon', 'xoai']), a, b, rg(.75, 1.05))
  // xưởng may: nhà khung thép dài, tôn sáng
  O(-64, 88, 8.9 * DO, () => {
    const w = 27, l = 44, H = 6.2; box('tuong', l, 1.2, w, 0, .6, 0, '#e6e0cc'); box('ton', l - .1, H - 1.2, w - .1, 0, 1.2 + (H - 1.2) / 2, 0, '#dbe2e4'); mai('ton', l, w, H, 2.6, '#f1f4f4', true, .7); hoiNha('ton', l - .1, w - .1, H, 2.6, '#e2e8ea', true)
    for (let i = 0; i < 7; i++) for (const s of [-1, 1]) { const x = -18 + i * 6; tg('tron', [[x, H + 1.9 + .04, s * 3.6], [x + 1.3, H + 1.9 + .04, s * 3.6], [x + 1.3, H + .5 + .04, s * 10.9], [x, H + .5 + .04, s * 10.9]], '#c3dbe0'); K(D.L.cur.clone().multiply(TM(V(x, 3.6, s * (w / 2 + .02)), -s * PI / 2)), kh(-64, 88), () => tam('kinh', 2.6, 1.3, 0, 0, 0, 1, '#ffffff')) }
    for (const z of [-7.5, 7.5]) { tam('cuon', 4.2, 4, l / 2 + .04, 2, z, 1, '#8fa9b8'); box('ton', 1.6, .12, 5, l / 2 + .7, 4.35, z, '#7f95b5') }
    bien(l / 2 + .08, 5.45, 0, 11, 1.25, 1, 'XƯỞNG MAY BÔNG LÚA', '#1f5f8f', '#ffffff')
    for (let i = 0; i < 5; i++) { limb('kim', V(-16 + i * 8, H + 2.6, 0), V(-16 + i * 8, H + 3.5, 0), .34, .34, '#c9ced2', 8); ball('kim', V(-16 + i * 8, H + 3.6, 0), .42, '#d7dbde', [1, .7, 1], 8) }
  })
  DANHA.push(P3(-64, 88)); nha(-75, 66, 98 * DO, 17, 8, { mai: 'ton', mauMai: '#bfe0d2', mau: '#e4e6da' }); nha(-92, 73, 98 * DO, 14, 11, { mai: 'ton', mauMai: '#b4d8c8', mau: '#e4e6da' }); nha(-50, 68, 95 * DO, 24, 5, { mai: 'ton', mauMai: '#9db4c8', mau: '#d9d4c4' })
  mang([[-41, 74], [-20.4, 98], [-22, 109], [-44, 110], [-60, 107], [-90, 101], [-88, 98], [-42, 104]], .012, 'via', '#d8d3c6')
  // cổng xưởng
  for (const b of [97.5, 107]) O(-23.4 - (b - 97) * .05, b, 0, () => { box('tuong', .7, 3, .7, 0, 1.5, 0, '#e6e2d4'); box('tron', .74, .3, .74, 0, 2.6, 0, '#1f5f8f'); box('cu', .9, .16, .9, 0, 3.06, 0, '#a8a294') })
  O(-23.8, 100, 90 * DO, () => { for (let i = 0; i < 9; i++) for (const s of [-1, 1]) limb('kim', V(-2 + i * .45, .08, 0), V(-2 + i * .45 + s * .22, 1.35, 0), .02, .02, '#b8c2c8', 4); for (const y of [.1, 1.36]) box('kim', 4.2, .05, .06, -.1, y, 0, '#9aa6ae') })
  O(-28, 110.5, 90 * DO, () => { box('tuong', 2.6, 2.7, 3, 0, 1.35, 0, '#e8e2cc'); box('cu', 3.2, .16, 3.6, 0, 2.78, 0, '#7f95b5'); tam('kinh', 1.8, 1.1, 1.32 - .02 + .02, 1.6, .2, 1, '#ffffff') })
  tuongRao(-19.6, 67, -21.9, 96, 1.7, '#d8d3c6')
  // đường bê tông từ xưởng ra vành đai
  daiCong(cong([[-44, 107], [-47, 126], [-50, 145], [-58, 158], [-70, 173], [-79, 187]]), -2.4, 2.4, .015, 'via', '#dcd7ca')
  for (let i = 0; i < 26; i++) { const b = rg(110, 171), t = (b - 110) / 60; cay(lay(['xoai', 'lon', 'nho', 'bang', 'lon']), -23.5 - t * 6 - rg(4.5, 15), b, rg(.75, 1.1)) }
  // bãi cỏ hoang, ao cá, nhà lưới
  mang([[-92, 110], [-52, 111], [-53, 145], [-62, 158], [-92, 150]], .004, 'co', '#a9a67c'); for (let i = 0; i < 9; i++) cay('bui', rg(-90, -56), rg(112, 150), rg(.8, 1.4)); for (let i = 0; i < 7; i++) cay(lay(['nho', 'xoai']), -118 + i * 9, 152 + i * 4.6, rg(.8, 1.05)); for (const [a, b] of [[-117, 126], [-118, 134], [-117, 143], [-122, 139]]) cay('xoai', a, b, .95)
  O(-81, 169, 30 * DO, () => { for (const x of [-5, 0, 5]) for (const z of [-5, 0, 5]) limb('kim', V(x, 0, z), V(x, 2.6, z), .04, .04, '#8a8f94', 5); box('tron', 10.6, .05, 10.6, 0, 2.62, 0, '#2c3440'); for (let i = 0; i < 4; i++) box('co', 9, .3, 1.3, 0, .15, -3.8 + i * 2.5, '#86b45c') })
  // cụm nhà sát vành đai
  nha(-51, 189.5, 180 * DO + 85 * DO, 12, 6.5, { mai: 'ngoi', mau: '#ecdcb0', co: 1 }); nha(-42, 197.5, 60 * DO, 10, 7, { mai: 'ton', mauMai: '#d6dde0', mau: '#dfe3df', cuaXep: 'cuon', hien: '#5c8fa8' }); O(-57.4, 195, 33 * DO, () => { for (const x of [-2.2, 2.2]) for (const z of [-2.2, 2.2]) limb('kim', V(x, 0, z), V(x, 2.7, z), .05, .05, '#8a8f94', 5); box('ton', 5.2, .08, 5.2, 0, 2.75, 0, '#7f8ca0') })
  for (const [a, b] of [[-65, 183], [-63, 190], [-60, 178], [-34.5, 188], [-34, 178], [-46, 206], [-52, 204], [-36, 171]]) cay(lay(['xoai', 'nho', 'lon']), a, b, rg(.75, 1))
}

// ===== dãy nhà ven đường nhỏ bờ bắc, và phía đông đường ra vành đai =====
const phiaDong = () => {
  // hàng đầu, mặt quay ra ao
  const LAM = '#8fa3bf', CAM = '#d08a66', DO_ = '#b8705a', XAM = '#a7a59c'
  for (const [a, w, d, m, k, o] of [[20.6, 7, 12, 'ngoi', CAM, { mau: '#f0e2b8', den: 1, co: 1 }], [44.5, 5, 11, 'ton', LAM, { cuaXep: 'xep' }], [51.6, 7.6, 9, 'ngoi', CAM, { mau: '#e9d3a0', hien: '#b8553f' }], [60, 5, 10, 'bang', '', { tang: 2, mau: '#e6e8dc', cuaXep: 'cuon', den: 1 }], [66.8, 7.8, 13, 'ngoi', CAM, { mau: '#ecd9a4', co: 1 }], [77, 6, 11, 'ton', LAM, { mau: '#dcd6c6', cu: 1 }], [83.4, 5.4, 8, 'ton', '#7f95b5', { hien: '#5c8a72' }], [89.8, 5.6, 11, 'ngoi', DO_, { tang: 2, mau: '#efe0c4' }], [98, 5.6, 10, 'ton', XAM, { cu: 1 }], [105, 6, 10, 'ngoi', DO_, { mau: '#e2dcc8', den: 1 }], [112.4, 5.4, 10, 'bang', '', { tang: 2, mau: '#d9e4e4', cuaXep: 'xep' }], [121, 5, 7, 'ton', '#6f86a8', {}], [128, 7.4, 11, 'ton', XAM, { cu: 1 }], [137, 6.4, 11, 'ton', LAM, { cuaXep: 'cuon' }], [146.4, 7, 12, 'ton', '#9fb0c6', { mau: '#e8e2cc' }], [156, 6.4, 10, 'ngoi', XAM, { cu: 1 }], [165.5, 6.6, 11, 'ngoi', DO_, { mau: '#ecdcb0' }], [173.5, 6.4, 11, 'ngoi', DO_, { tang: 2, mau: '#efe7d2' }]])
    nha(a, -14.9 - d / 2 - (o.hien ? 1.4 : rg(0, .6)), 90 * DO, w, d, { mai: m, mauMai: k || undefined, ...o })
  // vườn, tường rào xen giữa
  for (const [a, b] of [[27, -17], [31, -20], [36, -17.5], [29, -25], [35, -24.5], [40, -19], [40, -26], [72.6, -15.6], [93.7, -17], [117, -17.5]]) cay(lay(['xoai', 'nho', 'lon', 'nho']), a, b, rg(.7, 1)); chuoi(33.5, -21.5); chuoi(38, -22, .9); cauCao(28.5, -21.5); cauCao(37, -28)
  tuongRao(24.6, -14.6, 41.6, -14.6, 1.2, '#cfc8b8'); tuongRao(150.4, -14.6, 152.4, -14.6, 1.4, '#c9c3b4'); raoTre(92.8, -14.6, 95, -14.6)
  // mấy hàng nhà phía sau: sáu mẫu, nhân bản
  {
    const mau = Array.from({ length: 6 }, () => { const n = DANHA.length, g = D.mergeGeometries(D.mau1(() => D.khoiNha(-300, -150))).translate(300, 0, 150); DANHA.length = n; return g }), ds = mau.map(() => []); let j = 0
    const dat = (a, b) => { const p = P3(a + rg(-2, 2), b + rg(-1.5, 1.5)); if (DANHA.some(n => Math.hypot(n.x - p.x, n.z - p.z) < 11)) return; DANHA.push(p.clone()); ds[j++ % 6].push(TM(p, RY0 + (rn() < .4 ? PI / 2 : 0) + (rn() < .5 ? PI : 0), rg(.94, 1.06))) }
    for (const b of [-36, -50, -64]) for (let a = 24; a < 196; a += 12.5) dat(a, b); for (let a = 184; a < 214; a += 11) dat(a, -21)
    for (let i = 0; i < 4; i++) dat(-14 - i * 11, -20 - rg(0, 3) - i * 1.9); dat(-49, 2); dat(-57, 17); dat(-60, 31) // xóm phía tây, sau mương
    for (const [a, b] of [[-52, 262], [-56, 276], [-34, 272], [-30, 288], [-55, 292], [-33, 304]]) dat(a, b) // xóm nhỏ ngoài đồng
    for (let i = 0; i < 16; i++) dat(-190 + i * 25, 352 + 18 * Math.sin(i * 1.7)) // làng xa cuối đồng
    const vl = new T.MeshStandardMaterial({ vertexColors: true, roughness: .9, side: 2 })
    mau.forEach((g, i) => { for (const L of [ds[i].filter(m => nguoc(m.elements[12], m.elements[14])[1] < 60), ds[i].filter(m => nguoc(m.elements[12], m.elements[14])[1] >= 60)]) { if (!L.length) continue; const m = new T.InstancedMesh(g, vl, L.length); L.forEach((x, k) => m.setMatrixAt(k, x)); m.computeBoundingSphere(); m.castShadow = m.receiveShadow = true; sc.add(m) } })
  }
  for (let i = 0; i < 22; i++) cay(lay(['xoai', 'lon', 'bang']), rg(24, 200), lay([-30, -43, -57, -71]) + rg(-1.5, 1.5), rg(.8, 1.05)); for (let i = 0; i < 9; i++) cauCao(rg(20, 190), lay([-30, -43, -57]) + rg(-2, 2), rg(.9, 1.2)); for (let i = 0; i < 6; i++) cay(lay(['xoai', 'lon', 'nho']), -16 - i * 7, -14.6 - rg(0, 2) - i * 1.7, rg(.7, 1))
  // quán nhỏ góc đường, cửa xanh, mặt ra đường
  nha(-2.1, -.4, 180 * DO, 6, 4.4, { mai: 'ngoi', mau: '#dfe0c8', cua: '#3f86b0', cu: 1, nhon: 1.3, lech: -1.2 })
  O(-4.3, -.4, 180 * DO, () => {
    tg('tron', [[.05, 2.75, -3], [.05, 2.75, 3], [1.1, 2.35, 3], [1.1, 2.35, -3]], '#2f7a5a'); for (const z of [-2.9, 2.9]) limb('tron', V(1.05, 0, z), V(1.05, 2.36, z), .03, .03, '#b8944c', 5)
    box('tron', .55, .78, 1.7, .5, .39, 1.6, '#9a7448'); for (let i = 0; i < 12; i++) ball('tron', V(.5 + rg(-.18, .18), .83, 1.6 + rg(-.75, .75)), .075, lay(['#f2a02c', '#e8432e', '#f7d23a', '#e9e2d0']), [1, 1, 1], 5); for (let i = 0; i < 5; i++) limb('kim', V(.36, .78, .95 + i * .13), V(.36, 1.02, .95 + i * .13), .035, .03, lay(['#c8552c', '#e9e2d0', '#6a9a4c']), 6)
    for (let i = 0; i < 6; i++) box('tron', .03, .3, .2, .9, 2.12, .4 + i * .36, lay(['#e23b57', '#f2b41c', '#3f8fd8', '#6aa548'])); bien(.09, 2.95, 0, 2.6, .5, 1, 'QUÁN NƯỚC', '#e9e2c8', '#1f5a86')
  })
  DEN.push(P3(-5.2, .8, 2.2)); for (const [a, b, r] of [[-3.8, 4.8, 0], [-2.6, 7.2, .6]]) O(a, b, r, () => { box('tron', .8, .06, .8, 0, .46, 0, '#c8442c'); for (const s of [-.3, .3]) for (const e of [-.3, .3]) limb('tron', V(s, 0, e), V(s, .45, e), .025, .025, '#a83824', 4); limb('kim', V(.1, .49, .1), V(.1, .7, .1), .06, .05, '#d8dcdc', 7); for (let i = 0; i < 3; i++) limb('da', V(-.2 + i * .16, .49, -.15), V(-.2 + i * .16, .58, -.15), .035, .03, '#f2f2ee', 6); for (const [x, z] of [[.75, 0], [-.75, 0], [0, .75]]) box('tron', .3, .26, .3, x, .13, z, '#2f62a8') })
  O(-3.8, 4.8, 0, () => { D.nguoi(.78, 0, -PI / 2, { ngoi: 1, y: -.2, ao: '#5a6f8a', toc: '#d2cfc9' }); D.nguoi(-.78, 0, PI / 2, { ngoi: 1, y: -.2, ao: '#8a4a3a' }) })
  // cây phượng to có dây cờ, và cây quanh quán
  cay('phuong', .5, -7.6, 1.05); { const g = P3(.5, -7.6, 4.4), c = pt(4, -4.4, 4.8), d = P3(-4.4, -3.2, 3.3); D.setKho(kh(0, -8)); D.nheo(g, c, .7, 16); D.nheo(g, d, .4, 11) } cay('nho', 2.8, -2.6, .95); cay('bang', -3.2, 8.6, .72); cay('nho', 6, -2.2, .8); chuoi(1.6, 3.2, .85)
  // vườn rau và nhà trắng cạnh ao nhỏ
  mang(hcn(-3, 10.6, 63, 82), .016, 'rau', '#ffffff'); O(-9, 66.5, 0, () => { box('cu', 5, 2.5, 7, 0, 1.25, 0, '#b8b0a0'); tg('ton', [[-2.8, 2.5, -3.8], [-2.8, 2.5, 3.8], [2.8, 3, 3.8], [2.8, 3, -3.8]], '#9a958a') }); nha(-3.4, 87, 180 * DO, 8, 6.5, { mai: 'ton', mauMai: '#dfe6ea', mau: '#f4f2ea', cuaXep: 'cuon', cua: '#6f9ac0' }); nha(-10, 85, 180 * DO, 4.5, 4, { mai: 'bang', mau: '#eeeae0' }); raoTre(-3.6, 62.4, 11, 62.4); raoTre(11, 62.6, 11, 82, 1); chuoi(9, 85); chuoi(5, 93); cay('xoai', -8, 77, 1); cay('nho', -11, 73, .9)
  // ruộng rau, sen phía đông ao
  mang([[121, 2], [186, -4], [188, 20], [140, 26], [127, 28]], .006, 'co', '#a5cf6a'); mang(hcn(141, 155, 2, 14), .014, 'rau', '#ffffff'); mang([[129, 31], [138, 30], [138, 54], [134, 55]], .006, 'co', '#a5cf6a')
}

// ===== cây quanh ao, đảo =====
const quanhAo = () => {
  for (const [a, k, s] of [[13, 'nho', .95], [20, 'nho', .8], [33, 'bang', .8], [44.5, 'nho', .9], [62.6, 'xoai', 1], [79, 'nho', .8], [92, 'xoai', .85], [101, 'nho', .9], [112.5, 'xoai', 1.05]]) cay(k, a, -5.6, s)
  for (const [a, b] of [[111.5, 3], [114, -3]]) cay('xoai', a, b, .85); for (let i = 0; i < 6; i++) cay(lay(['nho', 'bui', 'nho']), 118 + i * 2.6, 6 + i * 13, rg(.75, 1))
  // bờ đông: luống đất trồng rau chạy sát mép nước
  for (let i = 0; i < 9; i++) { const b = 4 + i * 6.4; O(111.4 + b * .235, b + 2, -13 * DO, () => { for (let j = 0; j < 4; j++) box('rau', 3.6, .2, .85, .8, .1, -2 + j * 1.3, '#f2ecd8') }) }
  // hàng cây viền bốn phía đảo, chừa đầu cầu và lối bờ cây
  const V4 = [], hang = (a0, b0, a1, b1, n, k, s = [.8, 1.05]) => { for (let i = 0; i < n; i++) V4.push([a0 + (a1 - a0) * i / (n - 1) + rg(-.7, .7), b0 + (b1 - b0) * i / (n - 1) + rg(-.5, .5), lay(k), rg(...s)]) }
  hang(53.6, 25.2, 80, 25.4, 7, ['nho', 'xoai', 'nho', 'bang'], [.75, .95]); hang(38.4, 26, 45.6, 25.4, 3, ['nho', 'xoai'], [.75, .92]); hang(56, 28.6, 76, 28.8, 5, ['nho', 'bui', 'nho'], [.7, .85]); hang(38, 30.5, 38.2, 52.5, 6, ['xoai', 'nho', 'xoai'], [.8, 1]); hang(80, 29.5, 80.4, 60, 7, ['xoai', 'nho', 'lon'], [.72, .92]); hang(46.5, 64, 78.4, 63.4, 8, ['xoai', 'lon', 'nho', 'xoai'], [.75, .98]); hang(49, 61.9, 76, 61.6, 5, ['nho', 'bui'], [.75, .95])
  // dải bờ cây nối đảo với đường, và bờ ngăn hai ao
  hang(-6.4, 59, 31.5, 58.9, 9, ['xoai', 'nho', 'xoai'], [.7, .95]); hang(-4, 63.8, 33, 63.9, 9, ['xoai', 'lon', 'nho'], [.75, 1]); hang(47.2, 71.5, 48.6, 87, 4, ['nho', 'bui', 'nho'], [.8, 1.05])
  // bờ nam, bờ tây dọc đường
  hang(2, 95.6, 48, 94.6, 9, ['xoai', 'nho', 'xoai', 'bang']); hang(55, 93.5, 128, 89.6, 11, ['nho', 'xoai', 'nho', 'bui'], [.75, 1.05]); hang(-7.3, 17, -9.8, 54, 5, ['nho'], [.62, .75])
  for (const [a, b, k, s] of V4) if (!(Math.abs(a - CL.CAU.a) < 2.4 && b < 31)) cay(k, a, b, s)
  for (const [a, b] of [[76, 33], [42.4, 31.5], [77, 57.5], [22, 60.4]]) cauCao(a, b, rg(.85, 1.05)); chuoi(75.5, 30.5, .9); chuoi(43.2, 28, .85)
  // bè rau muống, lá súng ở góc ao, cọc chài
  const L = []; for (let i = 0; i < 170; i++) { const p = P3(rg(88, 121), rg(58, 82), WY + .03), r = rg(.12, .34); L.push(new T.CircleGeometry(r, 7, .3, 5.7).rotateX(-PI / 2).rotateY(rg(0, 6)).translate(p.x, p.y, p.z)) } for (const [a, b] of [[100, 8], [105, 14], [25, 76], [38, 86], [20, 88]]) for (let i = 0; i < 40; i++) { const p = P3(a + rg(-3.4, 3.4), b + rg(-1.4, 1.4), WY + .05 + rn() * .1); L.push(new T.CircleGeometry(rg(.08, .2), 5).rotateX(-PI / 2 + rg(-.5, .5)).translate(p.x, p.y, p.z)) }
  const m = new T.Mesh(D.mergeGeometries(L), new T.MeshStandardMaterial({ color: 0x5f8f4a, roughness: .7, side: 2 })); m.receiveShadow = true; sc.add(m)
  O(26, 9, 0, () => { for (const [x, z] of [[0, 0], [2.6, .5], [2.2, 3], [-.4, 2.7]]) limb('tron', V(x, WY - 1, z), V(x, WY + 1.3, z), .045, .035, '#a58f5c', 5) })
  O(16, 44, .7, () => { const g = new T.SphereGeometry(1, 14, 8, 0, 6.283, PI / 2, PI / 2).scale(1.9, .5, .58).translate(0, WY + .4, 0); add('tron', g, '#8a6238'); for (const x of [-.7, .6]) box('tron', .2, .05, 1, x, WY + .34, 0, '#a87b4a') })
  // cờ hội ngũ sắc trên cột tre cao ở bốn góc sân đảo
  for (const [a, b] of [[44, 32.6], [75, 34.5], [74.4, 58.2], [45, 58.6]]) O(a, b, 0, () => { limb('tron', V(0, -.1, 0), V(.05, 6.6, 0), .06, .035, '#c8a25a', 7); ins('cohoi', TM(V(.62, 5.7, 0), 0, 1.15).premultiply(D.L.cur)) })
}

// ===== đồng ruộng, mộ, chân trời =====
const dongRuong = () => {
  const R = [[[-13, 99], [48, 99], [49, 130], [-16, 131]], [[50, 98], [98, 95], [99, 131], [51, 131]], [[100, 94], [131, 93], [139, 128], [101, 131]], [[-17.5, 133], [48, 133], [48, 166], [-20.5, 167]], [[50, 133], [99, 134], [100, 181], [50, 181]], [[101, 134], [141, 132], [160, 214], [101, 211]], [[-21.5, 169], [48, 169], [48, 205], [-23.4, 204]], [[-23.8, 206], [48, 208], [48, 257], [16, 240], [-23.5, 214]], [[50, 183], [100, 184], [100, 287], [50, 259]], [[143, 34], [215, 20], [220, 88], [151, 88]], [[149, 91], [220, 91], [226, 172], [166, 190], [150, 130]], [[102, 214], [160, 217], [172, 328], [102, 289]], [[-150, 154], [-100, 187], [-100, 300], [-150, 300]], [[-98, 189], [-44.5, 223.5], [-44, 256], [-98, 256]], [[-26, 236], [14, 260.5], [14, 300], [-31, 300], [-28.5, 257]], [[16, 262], [60, 286], [60, 340], [16, 340]], [[62, 287], [120, 321], [120, 380], [62, 380]], [[-215, 105], [-153, 151], [-153, 300], [-215, 300]], [[-98, 258], [-62, 258], [-62, 330], [-98, 330]]]
  R.forEach((P, i) => { const c = ['#cfe6a0', '#e6eec2', '#b9d98a', '#dfe3b4', '#c6d79c'][i * 3 % 5]; mang(P, .002, 'lua', c)
    for (let j = 0; j < P.length; j++) { const a = P[j], b = P[(j + 1) % P.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.ceil(l / 22); for (let e = 0; e < n; e++) O(a[0] + (b[0] - a[0]) * (e + .5) / n, a[1] + (b[1] - a[1]) * (e + .5) / n, Math.atan2(b[1] - a[1], b[0] - a[0]), () => box('co', l / n, .2, .55, 0, .06, 0, '#8d9a5c')) } })
  // rãnh nước bên đường, khóm lúa gần mép đường
  daiCong(cong([[-15.2, 105], [-19.2, 150], [-22.8, 182], [-24.4, 206]]), -.45, .45, .003, 'nuoc', '#5c6650'); if (I.ma) for (let i = 0; i < (DTM ? 700 : 1300); i++) { const b = rg(100, 203), a = -14.6 - (b - 100) * .085 + 1.6 + rg(0, 1) ** 1.6 * 13; if (Math.abs(b - 132) < 1.4 || Math.abs(b - 168) < 1.5) continue; ins('ma', TM(P3(Math.round(a * 4) / 4 + rg(-.03, .03), Math.round(b * 4) / 4 + rg(-.03, .03)), rg(0, 6), rg(.8, 1.15))) }
  // gò có cây và mấy ngôi mộ nhỏ, không khắc tên
  mang(Array.from({ length: 14 }, (_, i) => [34 + 9.5 * Math.cos(i * .449) * (1 + .15 * Math.sin(i * 2)), 149 + 8 * Math.sin(i * .449) * (1 + .12 * Math.cos(i * 3))]), .1, 'co', '#9aa56c')
  for (const [a, b, s] of [[28, 146, 1], [39, 153, .9], [34, 155.5, 1.05], [41, 144, .8]]) cay(lay(['xoai', 'nho', 'lon']), a, b, s); const mo = (a, b, h, c) => O(a, b, h, () => { box('cu', 2.2, .34, 1.2, 0, .17, 0, c); box('cu', 1.8, .2, .84, 0, .44, 0, '#d8d3c6'); box('tuong', .16, .95, .8, -.95, .6, 0, '#e9e4d8'); box('tron', .1, .16, .12, 1.25, .1, 0, '#8a5a3c') }); for (const [a, b, c] of [[31, 144.5, '#c9c3b4'], [34, 145, '#b7b1a4'], [37, 146.5, '#c9b99a'], [31.5, 149.5, '#b7b1a4'], [35.5, 150.5, '#c9c3b4'], [76, 158, '#b7b1a4'], [79, 159, '#c9c3b4'], [-118, 214, '#b7b1a4'], [-114, 215, '#c9c3b4']]) mo(a, b, -.4 + rg(-.12, .12), c)
  // lùm cây bên kia vành đai, cây quanh xóm, hàng cây chân trời
  for (let i = 0; i < 13; i++) { const t = rn(); cay(lay(['xoai', 'lon', 'nho']), -59 + t * 21, 219 + t * 9 + rg(-2.6, 2.6) + 1.5, rg(.7, 1)) } for (let i = 0; i < 14; i++) cay(lay(['xoai', 'lon', 'nho', 'bang']), lay([-61, -47, -27, -40]) + rg(-3, 3), rg(256, 312), rg(.8, 1.15)); for (let i = 0; i < 44; i++) cay(lay(['lon', 'xoai', 'lon']), -215 + i * 9.5 + rg(-3, 3), 338 + 18 * Math.sin(i * .63) + rg(-4, 4), rg(1, 1.45)); for (let i = 0; i < 12; i++) cay('lon', 226 + rg(-5, 8), -5 + i * 19, rg(1, 1.4)); for (let i = 0; i < 12; i++) cay('lon', -226 + rg(-5, 5), 100 + i * 20, rg(1, 1.4))
  // cây xa ven vành đai
  for (const u of [.12, .2, .28, .66, .74, .82, .9]) for (const d of [-9, 9]) { const p = VD.getPointAt(u), t = VD.getTangentAt(u), [a, b] = nguoc(p.x - t.z * d, p.z + t.x * d); cay(lay(['nho', 'bang']), a, b, .8) }
}

// ===== điện, đèn đường =====
const dienDen = () => {
  const cot = []
  for (let s = 4026; s < 4000 + dai5 - 40; s += 33) { cot.push([s, 3.9]); D.L(s, () => { limb('cu', V(3.9, 0, 0), V(3.9, 8.2, 0), .17, .12, '#a9a59b', 8); box('kim', .09, .1, 1.3, 3.9, 7.7, 0, '#77736a'); box('kim', 1.5, .1, .09, 3.9, 7.3, 0, '#77736a') }) }
  const A = [6, 4.75], ds = [A, ...cot]
  for (let i = 0; i + 1 < ds.length; i++) for (let k = 0; k < 6; k++) { const [s0, d0] = ds[i], [s1, d1] = ds[i + 1], a = pt(s0, d0, k < 4 ? 7.75 : 6.2), b = pt(s1, d1, k < 4 ? 7.75 : 6.2), t = b.clone().sub(a).normalize(), o = V(-t.z, 0, t.x).multiplyScalar(k < 4 ? -.55 + k * .37 : rg(-.1, .1)), v = rg(.4, .7) + (k > 3 ? .3 : 0); DAYDIEN.push([kh(...nguoc(a.x, a.z)), Array.from({ length: 9 }, (_, j) => { const u = j / 8, p = a.clone().lerp(b, u).add(o); p.y -= 4 * u * (1 - u) * v; return p })]) }
  // đèn đường: dọc tuyến 5 phía ao, dọc bờ bắc
  const den = (a, b, h) => O(a, b, h, () => { limb('kim', V(0, 0, 0), V(0, 5.4, 0), .06, .045, '#8b9ba5', 7); limb('kim', V(0, 5.4, 0), V(1.2, 5.9, 0), .035, .03, '#8b9ba5', 5); box('kim', .5, .09, .2, 1.35, 5.92, 0, '#c9ced1'); box('den', .4, .03, .16, 1.35, 5.86, 0, D.hot('#fff2d8', 2)); DENDUONG.push(V(1.35, 5.7, 0).applyMatrix4(D.L.cur)) })
  for (const s of [4015, 4043, 4071, 4100, 4132, 4164, 4196]) { const p = pt(s, -3.2), t = D.at(s)[1], n = V(-t.z, 0, t.x), [a, b] = nguoc(p.x, p.z), [u, v] = nguoc(p.x + n.x, p.z + n.z); den(a, b, Math.atan2(v - b, u - a)) }
  for (const a of [16, 41, 66, 91, 118, 145]) den(a, -9.45 - .15, -90 * DO)
  const den2 = DENDUONG.slice(-13); datDen([den2[7], den2[8], den2[9], den2[10], den2[1], den2[2]].map(p => p.clone()))
  // cọc tiêu trên đường vành đai và cột mốc
  const L = VD.getLength(); for (let s = 60; s < L - 60; s += 24) for (const d of [-5.4, 5.4]) { const p = VD.getPointAt(s / L), t = VD.getTangentAt(s / L), [a, b] = nguoc(p.x - t.z * d, p.z + t.x * d); if (Math.hypot(a + 30, b - 220) < 11 || Math.hypot(a + 79, b - 189) < 9) continue; O(a, b, 0, () => { box('tuong', .16, .8, .16, 0, .4, 0, '#f0eee6'); box('tron', .17, .16, .17, 0, .68, 0, '#c8281e') }) }
  // đèn lồng ở hai đầu cầu tre, cho ban đêm còn thấy lối
  for (const [a, b] of [[CL.CAU.a - 2, -.9], [CL.CAU.a + 2, -.9], [CL.CAU.a - 1.9, 24.6]]) O(a, b, 0, () => { limb('tron', V(0, 0, 0), V(0, 2.7, 0), .045, .035, '#c8a25a', 6); limb('tron', V(-.1, 2.6, 0), V(.5, 2.66, 0), .022, .018, '#c8a25a', 5); D.long(V(.42, 2.62, 0), 1) })
  // hai lồng đèn treo cạnh chỗ đu
  for (const s of [-1, 1]) { const p = DT_.td(0, s * 4.6), [a, b] = nguoc(p.x, p.z); O(a, b, 0, () => { limb('tron', V(0, 0, 0), V(0, 3.1, 0), .045, .035, '#c8a25a', 6); limb('tron', V(-.1, 3, 0), V(.6, 3.05, 0), .025, .02, '#c8a25a', 5); D.long(V(.5, 3, 0), 1.1) }) }
}

// ===== đồ ngày thường trên đảo và bờ ao: ẩn đi khi mở hội =====
const NGAY = new T.Group()
const doNgay = () => {
  const vl = new T.MeshStandardMaterial({ vertexColors: true, roughness: .85, side: 2 }), dat = (a, b, h, f) => { const m = new T.Mesh(D.mergeGeometries(D.mau1(f)), vl); m.position.copy(P3(a, b)); m.rotation.y = RY0 - h; m.castShadow = m.receiveShadow = true; NGAY.add(m) }
  // chiếu cói trải cạnh gốc cây, có ấm chén, bàn cờ
  const chieu = m => { box('tron', 1.9, .02, 1.45, 0, .03, 0, '#d8c48a'); for (let i = 0; i < 9; i++) box('tron', .05, .022, 1.45, -.88 + i * .22, .031, 0, i % 2 ? m : '#c9b273'); for (const s of [-1, 1]) box('tron', 1.9, .024, .07, 0, .031, s * .7, m) }
  const ghe = () => { for (let i = 0; i < 5; i++) limb('tron', V(-.85, .42, -.16 + i * .08), V(.85, .42, -.16 + i * .08), .04, .035, lay(['#cfae62', '#c09c50']), 6); for (const s of [-.7, .7]) { limb('tron', V(s, 0, -.2), V(s, .42, .12), .035, .035, '#a8843f', 5); limb('tron', V(s, 0, .2), V(s, .42, -.12), .035, .035, '#a8843f', 5) } }
  dat(66.5, 52, .3, () => { chieu('#b8402f'); box('tron', .5, .04, .5, .2, .06, 0, '#c99a5c'); for (let i = 0; i < 12; i++) limb('tron', V(.02 + (i % 4) * .12, .08, -.17 + (i / 4 | 0) * .16), V(.02 + (i % 4) * .12, .1, -.17 + (i / 4 | 0) * .16), .035, .035, i % 2 ? '#c8281e' : '#1c1c20', 7) })
  dat(69.6, 50.6, -.2, () => { chieu('#2f7a5a'); limb('tron', V(0, .04, .1), V(0, .2, .1), .09, .07, '#7a4a30', 8); for (let i = 0; i < 4; i++) limb('tron', V(-.3 + i * .16, .04, -.2), V(-.3 + i * .16, .1, -.2), .035, .03, '#f2f2ee', 6) })
  dat(50.4, 39.5, -.5, ghe); dat(66.8, 37.8, .5, ghe); dat(49, 52.5, 1.2, ghe); dat(72, 45, 1.5, ghe)
  for (const a of [22, 37.5, 63.8, 86]) dat(a, -2, 0, () => { box('tron', 1.5, .09, .42, 0, .45, 0, '#c8bfae'); box('tron', 1.5, .42, .08, 0, .76, -.22, '#c8bfae'); for (const s of [-.55, .55]) box('tron', .12, .42, .38, s, .21, 0, '#b3aa98') })
  // ông câu cá ngồi bờ kè
  dat(30, -.55, 90 * DO, () => { box('tron', .32, .3, .32, -.1, .15, 0, '#2f62a8'); D.nguoi(-.1, 0, PI / 2, { ngoi: 1, y: -.16, non: 1, ao: '#6a6f5c', hd: [[-.12, .7, .42], [.12, .74, .46]] }); limb('tron', V(.3, .62, .05), V(3.5, 2, .3), .016, .006, '#b89a58', 5); limb('tron', V(3.5, 2, .3), V(3.9, WY, .35), .004, .004, '#dcdcd4', 3); limb('tron', V(-.2, 0, .7), V(-.2, .34, .7), .15, .17, '#c23a3a', 9) })
  sc.add(NGAY)
}

// ===== xe chạy trên vành đai =====
const XE = []
const xeCo = () => {
  const vl = new T.MeshStandardMaterial({ vertexColors: true, roughness: .5 }), banh = (x, z, r, w = .24) => add('tron', new T.CylinderGeometry(r, r, w, 12).rotateZ(PI / 2).translate(x, r, z), '#1a1a1d')
  const con = () => { box('tron', 1.75, .62, 4.2, 0, .66, 0, '#b8bfc6'); box('tron', 1.55, .55, 2.2, 0, 1.22, -.15, '#22303a'); box('tron', 1.5, .06, 2, 0, 1.52, -.15, '#b8bfc6'); for (const x of [-.8, .8]) for (const z of [-1.3, 1.35]) banh(x, z, .33); for (const x of [-.6, .6]) { box('tron', .32, .16, .05, x, .74, 2.1, '#fff6d8'); box('tron', .32, .16, .05, x, .76, -2.1, '#c8281e') } }
  const tai = () => { box('tron', 2.1, 1.9, 1.7, 0, 1.45, 2.5, '#2f6fb0'); box('tron', 1.9, .75, .06, 0, 1.85, 3.36, '#1c2830'); box('tron', 2.2, 2.2, 4.8, 0, 1.95, -.9, '#d9d4c4'); box('tron', 2, .3, 6.6, 0, .62, 0, '#26282c'); for (const x of [-.92, .92]) for (const z of [-2.2, 2.4]) banh(x, z, .48, .32); for (const x of [-.8, .8]) box('tron', .34, .2, .06, x, .85, 3.37, '#fff6d8') }
  const khach = () => { box('tron', 2.3, 2.5, 8.4, 0, 1.75, 0, '#e9e4d2'); box('tron', 2.34, .85, 7.8, 0, 2.2, -.1, '#1f2c34'); box('tron', 2.36, .3, 8.42, 0, 1.2, 0, '#c8442c'); box('tron', 2, 1, .06, 0, 2.1, 4.2, '#1f2c34'); for (const x of [-1, 1]) for (const z of [-2.7, 2.7]) banh(x, z, .46, .3); for (const x of [-.85, .85]) box('tron', .3, .2, .06, x, .85, 4.21, '#fff6d8') }
  const may = (c, a, m) => () => D.xe(0, 0, 0, c, { ao: a, mu: m })
  const L = VD.getLength(), den = new T.Mesh(new T.PlaneGeometry(1.5, .3), new T.MeshBasicMaterial({ color: 0xfff0c8, transparent: true, opacity: .9 }))
  for (const [f, v, h, d, s] of [[con, 13, 1, 2.2, .1], [may('#b3242a', '#35507a', '#2b3b6b'), 9.5, 1, 3.1, .42], [tai, 11, -1, -2.2, .3], [may('#23262b', '#c98b2f', '#c8322a'), 8.5, -1, -3.1, .72], [khach, 12, 1, 2.1, .66], [may('#2c4a86', '#e6e2d6', '#e6e6e2'), 9, 1, 3.2, .88]]) { const m = new T.Mesh(D.mergeGeometries(D.mau1(f)), vl), e = den.clone(); e.position.set(0, .8, f === con ? 2.16 : f === tai ? 3.45 : f === khach ? 4.28 : .72); if (f !== con && f !== tai && f !== khach) e.scale.setScalar(.16); e.visible = false; m.add(e); m.castShadow = false; m.receiveShadow = true; m.matrixAutoUpdate = true; sc.add(m); XE.push({ m, e, v, h, d, s: s * L }) }
}
let tX = 0
const xeChay = (cam, dem) => {
  const t = performance.now() / 1000, dt = Math.min(.1, t - tX); if (dt < .002) return
  tX = t; const L = VD.getLength(), xa = Math.hypot(cam.x - P3(-30, 220).x, cam.z - P3(-30, 220).z)
  for (const x of XE) { x.s = (x.s + x.h * x.v * dt + L) % L; if (!(x.m.visible = xa < 330)) continue; const u = x.s / L, p = VD.getPointAt(u), g = VD.getTangentAt(u); x.m.position.set(p.x - g.z * x.d, .03, p.z + g.x * x.d); x.m.rotation.y = Math.atan2(g.x * x.h, g.z * x.h); x.e.visible = dem }
}

// ===== dựng: giữ nguyên dãy số ngẫu nhiên chung để cảnh cũ không đổi =====
D.giuR(() => { donCho(); datNen(); duong(); phiaTay(); phiaDong(); quanhAo(); dongRuong(); dienDen(); doNgay(); xeCo(); D.setKho(0) })
// khối gộp theo mảnh cho đường chính vẫn dùng khoá cũ; từ đây các tệp nạp sau biết có tuyến 5
for (let s = 0; s < dai5; s += 4) D.TUYEN.push([4, D.at(4000 + s)[0]])
// khi hội làng mở ở ao: cất đồ ngày thường, nhường mặt nước cho lưới phản chiếu
export const moHoi = b => { NGAY.visible = !b; nuocAo.visible = !b }

// ===== khai cho khung =====
const trongDao = (x, z) => { const [a, b] = nguoc(x, z), H = CL.DAO; let c = false; for (let i = 0, j = H.length - 1; i < H.length; j = i++) if ((H[i][1] > b) !== (H[j][1] > b) && a < (H[j][0] - H[i][0]) * (b - H[i][1]) / (H[j][1] - H[i][1]) + H[i][0]) c = !c; return c }
const hop = L => { const X = L.map(p => q(...p)); return { x0: Math.min(...X.map(p => p[0])), x1: Math.max(...X.map(p => p[0])), z0: Math.min(...X.map(p => p[1])), z1: Math.max(...X.map(p => p[1])) } }
NEN.push({ ...hop(CL.DAO), cao: (x, z) => trongDao(x, z) ? 0 : null })
NEN.push({ ...hop(hcn(113.3, 117.9, -9.8, -5.6)), cao: (x, z) => { const [a, b] = nguoc(x, z); return a > 113.3 && a < 117.9 && b > -9.8 && b < -5.6 ? .04 : null } })
for (const h of CL.HO) NUOC.push({ hinh: h.map(p => q(...p)) })
for (const s of [-1, 1]) for (const [f, r] of [[2.4, 3.6], [-2.4, 3.6], [0, 2.3], [0, 4.6]]) { const p = DT_.td(f, s * r); CHAN.push({ x: p.x, z: p.z, r: .22 }) }
// (s,d) theo tuyến 5 của một điểm (a,b)
const theo5 = (a, b) => { const p = P3(a, b); let s = 4000 + Math.max(0, Math.min(dai5, b + 12)); for (let i = 0; i < 8; i++) { const [o, t] = D.at(s); s = Math.max(4000, Math.min(4000 + dai5, s + (p.x - o.x) * t.x + (p.z - o.z) * t.z)) } const [o, t] = D.at(s); return [s, -(p.x - o.x) * t.z + (p.z - o.z) * t.x, t] }
const noi = (ten, a, b, a1, b1) => { const [s, d, t] = theo5(a, b), p = P3(a, b), o = P3(a1, b1), w = Math.atan2(-(o.x - p.x), -(o.z - p.z)) - Math.atan2(-t.x, -t.z); NOI_THEM.push({ ten, s, d, y: Math.atan2(Math.sin(w), Math.cos(w)) * 180 / PI, nhom: 'Cuối làng' }) }
noi('Ngã ba cuối làng', -9, 2, 20, 10); noi('Cầu tre ra đảo', 45.5, -3.8, 50.5, 12); noi('Đảo đu', 51.5, 34, 58.6, 44); noi('Đường vành đai 2', -28.6, 206, -34, 236)
export const DIA5 = [[4000, 'Cuối làng'], [4024, 'Ao vuông'], [4098, 'Đường ra vành đai'], [4212, 'Đường vành đai 2']]

// ===== lên đu lúc đi dạo: một màn ngắn chạy bằng bộ khung chương, xong là đứng lại chỗ cũ =====
let luot = null, tieng = null, cho = 0
// kê nút "Xuống đu" lên trên nút "Nhún tới" cho khỏi đè nhau
const keNut = len => { const v = document.getElementById('viec'), h = document.getElementById('hp'), m = len && h ? h.offsetHeight + 10 + 'px' : ''; if (v && v.style.marginBottom !== m) v.style.marginBottom = m }
const maDu = k => {
  const $ = i => document.getElementById(i), sang = b => { for (const [i, s] of [['ht', -1], ['hp', 1]]) { const o = $(i); if (o) o.style.boxShadow = b === s ? '0 0 0 5px #fff,0 0 26px 8px #ffd46a' : '' } }
  tieng = tieng || taoTieng(k)
  const KB = window.LANG.KB, ra = () => { if (!luot) return; k.man(() => { if (luot) KB.ra() }, 350) }
  return { ten: 'Đu tre', bat() { k.khoa = true; k.moi = { ruoc: 0, cho: .15, nuoc: .6, den: 0, dem: k.laDem(), im: true }; luot = DT_.taoLuot({ k, hoi: false, sang, xong: ra, hung() {}, reo() {}, trong() {}, cheo: v => tieng.cheo(v) }); cho = 0 },
    buoc(dt) { if (!luot) return; luot.buoc(dt); cho += dt; if (cho > 9 && !luot.R.nutXuong) { luot.R.nutXuong = 1; k.viec('Xuống đu', ra) } keNut(luot.R.xong ? 0 : 1) },
    tat() { if (luot) luot.dung(); luot = null; cho = 0; keNut(0) }, lui() { ra(); return true } }
}
VIEC.push({ gan: (s, d, p) => !luot && Math.hypot(p.x - DT_.DU.x, p.z - DT_.DU.z) < 8, chu: 'Lên đu', lam: k => { const b = k || window.LANG.KB.k; b.man(() => window.LANG.KB.vao(maDu(b)), 350) } })
// mỗi khung: cầu rung, đu lắc nhẹ, xe chạy. Tính theo đồng hồ nên gọi mấy lần một khung cũng không nhanh gấp đôi
export let hoiMo = false
export const datHoi = b => { hoiMo = b; moHoi(b) }
MOI_KHUNG.push((dt, ctx) => { const p = ctx && ctx.p || (window.LANG && window.LANG.KB.k.cam.position); if (!p) return; rung(p); xeChay(p, laDem()); if (!luot && !hoiMo) DT_.lacKhong(performance.now() / 1000, 0) })
void RONG; void nuocNho
