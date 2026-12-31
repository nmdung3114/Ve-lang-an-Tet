// Toàn cảnh, phần dựng: ghép nhà thật đã rút gọn với xóm trong, vườn, ruộng, ao, cây, đèn. Viết thành hàm chia bước để dựng lúc máy rảnh.
import * as D from './main.js'
import * as CL from './cuoi_lang_so.js'
import { TAY, DONG as BO_DONG } from './canh3.js'
import { KHO, Thung, rutKhoi, ganLuoiThat, docVan } from './toancanh_gom.js'
import * as SO from './toancanh_so.js'
import { U, GAN, XA, DONG, COANH, ganChung, taoSo, trong, dai, veDat, veAnhDen, vlNuoc } from './toancanh_nen.js'
import { DT } from './do_vat.js'
import { F as KHUNG_SAN } from './san_bong.js'
import { mNhe } from './pho_moi_nha.js'
const { T, V, PI, sc, at, pt, I, WY } = D
const { R, rr, ch } = taoSo(2027), W = SO.VE

// ===== ô đã có vật: 0 trống, 1 nhà, 2 đường và sân, 3 nước, 4 giữ trống, 5 ngõ =====
const O = 1.5, X0 = -620, Z0 = -720, NX = 1100, NZ = 1000, LUOI = new Uint8Array(NX * NZ)
const o = (x, z) => { const i = (x - X0) / O | 0, j = (z - Z0) / O | 0; return i < 0 || j < 0 || i >= NX || j >= NZ ? 4 : LUOI[j * NX + i] }
const ghi = (x, z, v) => { const i = (x - X0) / O | 0, j = (z - Z0) / O | 0; if (i >= 0 && j >= 0 && i < NX && j < NZ && !LUOI[j * NX + i]) LUOI[j * NX + i] = v }
// tô một đa giác (mét) vào lưới ô, nới thêm vien mét
const toDa = (P, v, vien = 0) => {
  const x0 = Math.min(...P.map(p => p[0])) - vien, x1 = Math.max(...P.map(p => p[0])) + vien, z0 = Math.min(...P.map(p => p[1])) - vien, z1 = Math.max(...P.map(p => p[1])) + vien
  if (x1 < X0 || z1 < Z0 || x0 > X0 + NX * O || z0 > Z0 + NZ * O) return
  for (let z = Math.max(z0, Z0); z < Math.min(z1, Z0 + NZ * O); z += O) for (let x = Math.max(x0, X0); x < Math.min(x1, X0 + NX * O); x += O) if (trong(x, z, P)) ghi(x, z, v)
  if (vien) toDuong([...P, P[0]], vien, v)
}
// tô một dải theo đường gấp khúc, nửa bề rộng r
const toDuong = (P, r, v) => { for (let i = 0; i < P.length - 1; i++) { const [a, b] = P[i], [c, d] = P[i + 1], l = Math.hypot(c - a, d - b), n = Math.ceil(l / 1.4) || 1, m = Math.ceil(r / 1.2); for (let j = 0; j <= n; j++) { const x = a + (c - a) * j / n, z = b + (d - b) * j / n, nx = -(d - b) / (l || 1), nz = (c - a) / (l || 1); for (let e = -m; e <= m; e++) ghi(x + nx * r * e / m, z + nz * r * e / m, v) } } }
// một thùng tam giác thành dấu nhà: bỏ các mảnh sát đất
const toThung = (th, v, cao) => {
  const p = th.p
  for (let i = 0; i < th.n * 9; i += 9) {
    if (cao && Math.max(p[i + 1], p[i + 4], p[i + 7]) < 1.4) continue
    const l = Math.max(Math.abs(p[i] - p[i + 3]), Math.abs(p[i] - p[i + 6]), Math.abs(p[i + 2] - p[i + 5]), Math.abs(p[i + 2] - p[i + 8]), Math.abs(p[i + 3] - p[i + 6]), Math.abs(p[i + 5] - p[i + 8])), n = Math.min(60, Math.ceil(l / 1.4) || 1)
    for (let a = 0; a <= n; a++) for (let b = 0; b <= n - a; b++) { const s = a / n, t = b / n; ghi(p[i] + (p[i + 3] - p[i]) * s + (p[i + 6] - p[i]) * t, p[i + 2] + (p[i + 5] - p[i + 2]) * s + (p[i + 8] - p[i + 2]) * t, v) }
  }
}

// ===== nhà vườn trong xóm: vài chục mặt, đủ mái, sân thượng, cửa sổ, hiên =====
const mau = s => { const c = new T.Color(s); return [c.r, c.g, c.b] }
const NGOI = ['#8f5340', '#80493a', '#9c5f48', '#744238', '#8d5a4a', '#6d463c', '#a06a52', '#854334'].map(mau), TON = ['#7c8695', '#8d96a2', '#697487', '#626a76', '#9ea5ab', '#838b98', '#727f92'].map(mau), TONKHAC = ['#5f8172', '#8c453b', '#55738f', '#7c6156'].map(mau), BT = ['#8f8b80', '#827e75', '#9b9689', '#77746c'].map(mau)
const TUONG = ['#c9bfa6', '#bdb5a2', '#d0be90', '#bcab88', '#cdc9be', '#b0b8b8', '#93a6b5', '#bb9c86', '#aaa494', '#9cac98', '#c7b47e'].map(mau), KINH = mau('#4c5f66'), CUA = ['#6b4a36', '#4f6f78', '#7b5b44', '#3f5f52'].map(mau), INOX = mau('#d5dadd'), GACH = mau('#a06a50'), XIM = mau('#aaa596')
const Q = new Float32Array(12)
// thêm tứ giác, 4 điểm trong khung nhà
let KH = null
const khung = (th, x, z, a) => { KH = { th, x, z, cs: Math.cos(a), sn: Math.sin(a) } }
const tu = (a, b, c, d, m, s = 0, k = 1) => {
  const { th, x, z, cs, sn } = KH
  ;[a, b, c, d].forEach((p, i) => { Q[i * 3] = x + p[0] * cs + p[2] * sn; Q[i * 3 + 1] = p[1]; Q[i * 3 + 2] = z - p[0] * sn + p[2] * cs })
  th.them(Q, 0, 3, 6, m[0] * k, m[1] * k, m[2] * k, s); th.them(Q, 0, 6, 9, m[0] * k, m[1] * k, m[2] * k, s)
}
// hộp không đáy
const hop = (x0, x1, y0, y1, z0, z1, m, nap = m) => {
  tu([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], m); tu([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], m)
  tu([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], m, 0, .94); tu([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], m, 0, .94)
  if (nap) tu([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], nap)
}
// một căn: w bề ngang (trục x), d chiều sâu (trục z), mặt trước +z; tg tầng; mai: 'ngoi' | 'ton' | 'bang' | 'tonsan'
const nha = (th, x, z, a, w, d, tg, mai, gon) => {
  KH = { th, x, z, cs: Math.cos(a), sn: Math.sin(a) }
  const h = tg * 3.3 + rr(-.1, .35), t = ch(TUONG), X = w / 2, Z = d / 2, e = .55
  hop(-X, X, 0, h, -Z, Z, t, mai === 'bang' || mai === 'tonsan' ? ch(BT) : null)
  if (!gon) for (let f = 0; f < tg; f++) {
    const y = f * 3.3, n = w > 8 ? 3 : 2, sg = R() < .5 ? rr(.3, .5) : 0
    for (let i = 0; i < n; i++) { const u = (i + .5) / n * w - X, c = f === 0 && i === (n >> 1); tu([u - (c ? .8 : .6), y + (c ? .05 : .95), Z + .05], [u + (c ? .8 : .6), y + (c ? .05 : .95), Z + .05], [u + (c ? .8 : .6), y + 2.4, Z + .05], [u - (c ? .8 : .6), y + 2.4, Z + .05], c ? ch(CUA) : KINH, sg) }
    if (R() < .7) { const u = rr(-X * .4, X * .4), s2 = R() < .3 ? .4 : 0; tu([u + .6, y + 1, -Z - .05], [u - .6, y + 1, -Z - .05], [u - .6, y + 2.3, -Z - .05], [u + .6, y + 2.3, -Z - .05], KINH, s2) }
    if (R() < .6) { const u = rr(-Z * .5, Z * .5), s2 = R() < .35 ? .42 : 0, k = R() < .5 ? 1 : -1; tu([k * (X + .05), y + 1, u + k * .6], [k * (X + .05), y + 1, u - k * .6], [k * (X + .05), y + 2.3, u - k * .6], [k * (X + .05), y + 2.3, u + k * .6], KINH, s2) }
    if (f) { hop(-X + .1, X - .1, y - .12, y + .1, Z, Z + 1.1, t); tu([-X + .1, y + .1, Z + 1.1], [X - .1, y + .1, Z + 1.1], [X - .1, y + .95, Z + 1.1], [-X + .1, y + .95, Z + 1.1], t, 0, .86) }
  }
  if (mai === 'ngoi' || mai === 'ton') {
    const m = mai === 'ngoi' ? ch(NGOI) : R() < .82 ? ch(TON) : ch(TONKHAC), c = mai === 'ngoi' ? d * rr(.27, .34) : d * rr(.1, .17), k = rr(.88, 1.08), y0 = h - e * c / Z
    tu([-X - .4, y0, Z + e], [X + .4, y0, Z + e], [X + .4, h + c, 0], [-X - .4, h + c, 0], m, 0, k); tu([X + .4, y0, -Z - e], [-X - .4, y0, -Z - e], [-X - .4, h + c, 0], [X + .4, h + c, 0], m, 0, k * .95)
    for (const s of [-1, 1]) tu([s * X, h, s * Z], [s * X, h, -s * Z], [s * X, h + c - .05, 0], [s * X, h + c - .05, 0], t, 0, .95)
    if (mai === 'ngoi' && !gon) { tu([-X - .4, h + c + .12, .22], [X + .4, h + c + .12, .22], [X + .4, h + c + .12, -.22], [-X - .4, h + c + .12, -.22], m, 0, .72) }
  } else {
    // lan can sân thượng, tum, bồn nước
    for (const [x0, x1, z0, z1] of [[-X, X, Z - .16, Z], [-X, X, -Z, -Z + .16], [-X, -X + .16, -Z, Z], [X - .16, X, -Z, Z]]) hop(x0, x1, h, h + .75, z0, z1, t)
    const u = R() < .5 ? -1 : 1
    if (R() < .6) hop(u > 0 ? .2 : -X, u > 0 ? X : -.2, h, h + 2.4, -Z, -Z + 3.4, t, ch(BT))
    if (R() < .7) { const x1 = -u * X * .5; hop(x1 - .8, x1 + .8, h + .5, h + 1.6, -Z + 1, -Z + 2.1, INOX) }
    if (mai === 'tonsan') { const y = h + 2.7, m = R() < .85 ? ch(TON) : ch(TONKHAC); tu([-X - .2, y - .5, Z + .3], [X + .2, y - .5, Z + .3], [X + .2, y, 0], [-X - .2, y, 0], m); tu([X + .2, y - .5, -Z - .3], [-X - .2, y - .5, -Z - .3], [-X - .2, y, 0], [X + .2, y, 0], m, 0, .95); for (const [i, j] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) hop(i * X * .95 - .06, i * X * .95 + .06, h, y - .5, j * Z * .95 - .06, j * Z * .95 + .06, INOX, null) }
  }
}

// một dãy nhà lồng chợ: cột, mái dốc hai bên có khe thông gió ở đỉnh, sạp thấp bên trong
const dayLong = (th, x, z, a, w, d, m) => {
  khung(th, x, z, a)
  const X = w / 2, Z = d / 2, m2 = m.map(v => v * .8), c = mau('#b9b3a4'), n = Math.round(w / 4.5)
  for (let i = 0; i <= n; i++) for (const s of [-1, 1]) { const u = -X + w * i / n; hop(u - .16, u + .16, 0, 3.6, s * (Z - .5) - .16, s * (Z - .5) + .16, c, null) }
  for (const s of [-1, 1]) { tu([-X - .5, 3.3, s * (Z + .7)], [X + .5, 3.3, s * (Z + .7)], [X + .5, 5.1, s * .7], [-X - .5, 5.1, s * .7], s > 0 ? m : m2); tu([-X - .5, 5.45, s * 1.1], [X + .5, 5.45, s * 1.1], [X + .5, 5.95, 0], [-X - .5, 5.95, 0], s > 0 ? m : m2, 0, 1.12); tu([s * X, 3.5, Z], [s * X, 3.5, -Z], [s * X, 5.1, -.7], [s * X, 5.1, .7], c) }
  for (const s of [-1, 1]) hop(-X + .6, X - .6, 0, .85, s * Z * .45 - .7, s * Z * .45 + .7, mau('#8d8573'), mau(s > 0 ? '#7f8f6a' : '#a98c5e'))
}
const chiem = (x, z, a, w, d) => { const cs = Math.cos(a), sn = Math.sin(a); for (let u = -w / 2; u <= w / 2; u += 1.2) for (let v = -d / 2; v <= d / 2; v += 1.2) ghi(x + u * cs + v * sn, z - u * sn + v * cs, 1) }

// tấm cỏ, ruộng, đất rộng ở các khu mở rộng: bỏ, để ảnh đất vẽ sẵn lo cho liền mạch. loc: chỉ bỏ màu cỏ và màu đất, giữ đường, sân
const boNenTo = (th, loc) => {
  const { p, c } = th; let n = 0
  for (let i = 0; i < th.n; i++) {
    const o = i * 9, x = p[o], z = p[o + 2], a = Math.abs((p[o + 3] - x) * (p[o + 8] - z) - (p[o + 5] - z) * (p[o + 6] - x)) / 2
    if (a > 40 && (x > 330 || x > 150 && z < -330) && (!loc || c[i * 4 + 1] > c[i * 4] || c[i * 4] > c[i * 4 + 2] * 1.2)) continue
    if (n !== i) { p.copyWithin(n * 9, o, o + 9); c.copyWithin(n * 4, i * 4, i * 4 + 4) } n++
  }
  th.n = n
}

// ===== cây: ba dáng dùng cho mọi cây, cộng cau và chuối, tre =====
const tanLa = (r, x, y, z, m, s = [1, .85, 1], ct = 0) => {
  const g = new T.IcosahedronGeometry(r, ct), p = g.attributes.position, c = new Float32Array(p.count * 3), n = new Float32Array(p.count * 3), q = new T.Color(m)
  for (let i = 0; i < p.count; i++) {
    const a = p.getX(i), b = p.getY(i), d = p.getZ(i), k = .86 + .3 * Math.abs(Math.sin(a * 3.1 / r + b * 2.3 / r) * Math.cos(d * 2.7 / r + b)), l = Math.hypot(a, b, d)
    p.setXYZ(i, a * k * s[0] + x, b * k * s[1] + y, d * k * s[2] + z); n.set([a / l, b / l * .8 + .3, d / l], i * 3)
    const sg = .5 + .62 * (b / r * .5 + .5) + (k - 1) * .7; c.set([q.r * sg, q.g * sg, q.b * sg], i * 3)
  }
  g.setAttribute('normal', new T.BufferAttribute(n, 3)); g.setAttribute('color', new T.BufferAttribute(c, 3)); g.deleteAttribute('uv'); return g
}
const than = (r, h, m = '#6d6250') => { const g = new T.CylinderGeometry(r * .6, r, h, 5, 1, true).toNonIndexed().translate(0, h / 2, 0), n = g.attributes.position.count, q = new T.Color(m), c = new Float32Array(n * 3); for (let i = 0; i < n; i++) c.set([q.r, q.g, q.b], i * 3); g.setAttribute('color', new T.BufferAttribute(c, 3)); g.deleteAttribute('uv'); return g }
const laDai = (n, dai_, rong, cao, ru, m, len = .5) => {
  const v = [], c = [], N = [], q = new T.Color(m)
  for (let i = 0; i < n; i++) {
    const a = i / n * 6.283 + (i % 2) * .3, cs = Math.cos(a), sn = Math.sin(a), e = [[0, cao, .3], [.5, cao + len * dai_ * .5, 1], [1, cao + len * dai_ * .35 - ru, .1]], P = []
    for (const [t, y, r] of e) for (const s of [-1, 1]) P.push([cs * dai_ * t - sn * s * rong * r / 2, y, sn * dai_ * t + cs * s * rong * r / 2])
    for (const [x, y, z] of [[0, 1, 3], [0, 3, 2], [2, 3, 5], [2, 5, 4]]) for (const j of [x, y, z]) { v.push(...P[j]); N.push(cs * .3, .95, sn * .3); const k = .7 + .5 * (j / 5); c.push(q.r * k, q.g * k, q.b * k) }
  }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setAttribute('color', new T.Float32BufferAttribute(c, 3)); return g
}
const gop = D.mergeGeometries
// mỗi mẫu cao chừng 1 đơn vị nhân cỡ; [hình, bóng đổ]
const mauCay = () => ({
  tron: gop([than(.22, 2.6), tanLa(2.2, 0, 4.1, 0, '#5d8238'), tanLa(1.5, 1.5, 3.3, .6, '#527633'), tanLa(1.45, -1.3, 3.5, -.7, '#668c3e')]),
  to: gop([than(.4, 4), tanLa(3.1, 0, 6.6, 0, '#4c7030', [1.15, .8, 1.15], 1), tanLa(2.2, 2.5, 5.3, .7, '#446629'), tanLa(2.2, -2, 5.6, -1.7, '#557a35'), tanLa(1.9, -1, 5.2, 2.3, '#4a6d2e')]),
  xoe: gop([than(.26, 3.2), tanLa(3, 0, 4.9, 0, '#7a9a48', [1.2, .36, 1.2]), tanLa(1.8, 1, 5.9, .4, '#8aa852', [1.2, .4, 1.2])]),
  cau: gop([than(.13, 7.4, '#8c8672'), laDai(8, 2.5, .8, 7.3, 1.5, '#5f8a3c')]),
  chuoi: gop([than(.16, 1.8, '#8a9a5c'), laDai(7, 2.1, .85, 1.7, .9, '#86ab4c', .9)]),
  tre: gop([laDai(9, 2.6, 1.5, 3.2, 1.2, '#7c9148', 1.5), laDai(7, 1.8, 1.4, 5, .9, '#8b9f52', 1.4), tanLa(1.7, 0, 3.4, 0, '#64793a', [1.1, 1.3, 1.1]), than(.5, 3, '#7c7a48')])
})
// cây thật trong cảnh đi bộ ứng với mẫu nào, và hệ số cỡ
const DOI = { xoai: ['tron', 1.18], bang: ['xoe', 1.02], lon: ['to', 1.02], bui: ['tron', .34], hoagiay: ['tron', .36, '#d8508a'], sua: ['to', 1.05], nho: ['tron', .76], phuong: ['xoe', 1.16], si: ['to', .92], hoacam: ['tron', .4, '#e8803a'] }

// ===== dựng cả toàn cảnh, trả từng bước một =====
export function* dungToanCanh(noi) {
  const G = new T.Group(); G.visible = false; G.userData.giuLai = 1
  const ds = [...sc.children].filter(x => !x.userData.giuLai && !SO.MOI.boQua(x)) // cảnh lúc chưa vào chương nào
  ganLuoiThat(sc); yield
  // ---- những phần làng không nằm trong bảng B: phố mới, nhà nhân bản, sân bóng, hàng chợ, cầu tre, đu
  const thatRieng = new Set([...KHO.values()].flatMap(k => k.that)), cay_ = new Set(Object.values(D.CAY).flatMap(c => [c[0][0].attributes.position, c[0][1].attributes.position])), them = new Thung(20000), themNen = new Thung(2000), van = new Map(), P9 = new T.Vector3()
  for (const k of SO.MOI.BO_KHO) KHO.delete(k)
  const vanCua = m => { if (!van.has(m)) van.set(m, docVan(m)); return van.get(m) }
  const boNhom = x => { for (let p = x; p; p = p.parent) if (p.isLOD || p.userData.nguoi) return true; return false }
  const xet = m => {
    const g = m.geometry, a = g && g.attributes.position, vl = m.material
    if (!a || !a.array || !vl || !vl.isMeshStandardMaterial || vl.transparent || m.isSkinnedMesh || m.isBatchedMesh || thatRieng.has(m) || cay_.has(a) || boNhom(m)) return
    if (g.type === 'ShapeGeometry' && a.count > 60) return // mặt đất thật
    g.boundingBox || g.computeBoundingBox(); const s = g.boundingBox.getSize(P9); if (Math.max(s.x, s.y, s.z) < (g.attributes.kt ? 1 : 2.2)) return
    if (g.type === 'ShapeGeometry' && Math.max(s.x, s.y, s.z) > 250) return // tấm đất nền lớn: đã phủ ảnh đất
    const n = m.isInstancedMesh ? m.count : 1, ix = g.index && g.index.array, dem = ix ? ix.length : a.count; if (m.isInstancedMesh && dem > 3 * 2600) return
    const c = g.attributes.color, u = g.attributes.uv, kt = g.attributes.kt, p = new Float32Array(dem * 3), C = new Float32Array(dem * 3), uv = u && new Float32Array(dem * 2), nhe = vl === mNhe, sA = (kt || nhe) && new Float32Array(dem), mt = new T.Matrix4(), q = new T.Color(), nen = s.y < .4, f = vanCua(vl)
    m.updateWorldMatrix(true, false)
    for (let k = 0; k < n; k++) {
      mt.copy(m.matrixWorld); q.copy(vl.color); if (m.isInstancedMesh) { const e = new T.Matrix4(); m.getMatrixAt(k, e); mt.multiply(e); if (m.instanceColor) { const w = new T.Color(); m.getColorAt(k, w); if (!kt) q.multiply(w); else q.userData = w } }
      const nh = q.userData
      for (let i = 0; i < dem; i++) { const j = ix ? ix[i] : i; P9.fromBufferAttribute(a, j).applyMatrix4(mt).toArray(p, i * 3); const y = kt ? kt.getY(j) : 0; if (sA) sA[i] = kt ? kt.getX(j) : 1 - c.getW(j); C[i * 3] = q.r * (c ? c.getX(j) : 1) * (nh ? 1 + (nh.r - 1) * y : 1); C[i * 3 + 1] = q.g * (c ? c.getY(j) : 1) * (nh ? 1 + (nh.g - 1) * y : 1); C[i * 3 + 2] = q.b * (c ? c.getZ(j) : 1) * (nh ? 1 + (nh.b - 1) * y : 1); if (uv) { uv[i * 2] = u.getX(j); uv[i * 2 + 1] = u.getY(j) } }
      rutKhoi(nen ? themNen : them, p, C, uv, f, kt ? .8 : nhe ? .85 : 1, 0, sA)
    }
  }
  // sân bóng: mặt cỏ có vạch kẻ, khung thành và cột đèn giữ nguyên hình thật, chỉ đổi vật liệu cho nhẹ
  const sanBong = [], choSan = m => !m.isInstancedMesh && !m.material.transparent && m.material.isMeshStandardMaterial
  let dg = performance.now()
  for (const x of ds) { const l = []; const san = x.isGroup && x.matrix.elements.every((v, i) => Math.abs(v - KHUNG_SAN.elements[i]) < .001); if (san) x.traverse(m => { if (m.isMesh) (choSan(m) ? sanBong : l).push(m) }); else if (x.visible) x.traverseVisible(m => { if (m.isMesh) l.push(m) }); for (const m of l) { xet(m); if (performance.now() - dg > 6) { yield; dg = performance.now() } } }
  yield
  // ---- đánh dấu chỗ đã có vật
  const nuocThat = [...window.NUOC.map(l => l.map(p => [p.x, p.z])), ...CL.HO.map(l => l.map(p => CL.q(...p)))], kenhThat = (window.NUOC_MOI ? window.NUOC_MOI() : []).map(l => l.map(p => [p.x, p.z]))
  const tuyen = [[0, D.SMAX - 2], [1000, 1000 + D.LEN2], [2000, 2000 + D.LEN3], [3000, 3000 + D.LEN4], [4000, 4000 + D.LEN5], [5000, 5000 + D.LEN6], [6000, 6000 + D.LEN7], [7000, 7000 + D.LEN8]].map(([a, b]) => { const l = []; for (let s = a; s <= b; s += 6) { const p = at(s)[0]; l.push([p.x, p.z]) } return l })
  const vanhDai = CL.VANH_DAI.map(p => CL.q(...p)), duongNgoai = CL.DUONG_NGOAI.map(p => CL.q(...p))
  for (const k of KHO.values()) { toThung(k.th, 1, true); toThung(k.nen, 2); if (performance.now() - dg > 6) { yield; dg = performance.now() } }
  toThung(them, 1, true); toThung(themNen, 2); yield
  for (const l of tuyen) toDuong(l, 5, 2); toDuong(vanhDai, 7, 2); toDuong(duongNgoai, 3, 2)
  for (const l of [...nuocThat, ...kenhThat]) toDa(l, 3, 2)
  const thoatNuoc = P => { let n = 0; for (const p of P) { const v = o(...p); if (v === 1 || v === 2 || v === 3) n++ } return n < 2 }
  const aoMoi = SO.AO.map(P => P.map(W)).filter(thoatNuoc), kenhMoi = SO.KENH.map(([P, w]) => dai(P.map(W), w / .9))
  // kênh lớn nối liền hai đầu lòng máng: mép lấy đúng mép bờ đã dựng
  const kenhLon = SO.KENH_LON.map((P, i) => { const d = dai(P.map(W), 27), n = P.length, L = d.slice(0, n), Q = d.slice(n).reverse(), k = i ? 4 : 0, them = i ? 'unshift' : 'push'; const xa = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]), c = i ? L[0] : L[n - 1], [p, q] = xa(c, TAY[k]) < xa(c, BO_DONG[k]) ? [TAY[k], BO_DONG[k]] : [BO_DONG[k], TAY[k]]; L[them](p); Q[them](q); return [...L, ...Q.reverse()] })
  for (const l of kenhLon) toDa(l, 3, 3)
  for (const l of aoMoi) toDa(l, 3, 2.5); for (const l of kenhMoi) toDa(l, 3, 2); yield
  for (const [P, w] of SO.NGO) toDuong(P.map(W), w / 1.8 + .5, 5); for (const k of KHO.values()) toThung(k.co, 4)
  yield

  // ---- các khu mở rộng
  const NHA = [], NGO = [], CUM = new Map(), CAYS = { tron: [], to: [], xoe: [], cau: [], chuoi: [], tre: [] }
  const MO = yield* SO.MOI.dungMoi({ Thung, khung, tu, hop, mau, dayLong, R, rr, ch, o, toDa, chiem, CAYS, DOI, NHA }); dg = performance.now()

  // ---- nhà vườn: mỗi khu một lưới ngõ song song, hai hàng nhà quay lưng vào nhau
  const thung = (x, z) => { const k = Math.floor((x + 700) / 230) + ',' + Math.floor((z + 700) / 230); if (!CUM.has(k)) CUM.set(k, new Thung(9000)); return CUM.get(k) }
  const vuaCho = (x, z, a, w, d, le) => { const cs = Math.cos(a), sn = Math.sin(a); for (let i = 0; i <= 5; i++) for (let j = 0; j <= 5; j++) { const u = (i / 5 - .5) * (w + le), v = (j / 5 - .5) * (d + le); if (o(x + u * cs + v * sn, z - u * sn + v * cs)) return false } return true }
  const xayNha = (x, z, a, w, d, gon) => {
    const q = R(), mai = q < .44 ? 'ngoi' : q < .7 ? 'ton' : q < .87 ? 'tonsan' : 'bang', tg = mai === 'ngoi' ? (R() < .8 ? 1 : 2) : mai === 'ton' ? (R() < .72 ? 1 : 2) : R() < .55 ? 2 : R() < .6 ? 3 : 1
    const san = Math.min(3.4, Math.max(0, 11.4 - d)); nha(thung(x, z), x, z, a, w, d, tg, mai, gon); chiem(x, z, a, w, d)
    NHA.push({ x, z, a, w, d, tg, p: [x * .9 + 750, z * .9 + 500], san: R() < .7 ? ch(['#a9a08c', '#b3a994', '#a5745a', '#9c9484']) : 0, sau: san * .9 })
  }
  for (const K of SO.KHU) {
    const P = K.P.map(W), cs = Math.cos(K.g), sn = Math.sin(K.g), U_ = P.map(([x, z]) => x * cs + z * sn), V_ = P.map(([x, z]) => -x * sn + z * cs), u0 = Math.min(...U_), u1 = Math.max(...U_), v0 = Math.min(...V_), v1 = Math.max(...V_), ve = (u, v) => [u * cs - v * sn, u * sn + v * cs]
    for (let u = u0 + rr(2, 8), i = 0; u < u1; u += K.buoc / .9 * rr(.94, 1.05), i++) {
      // lối ngõ hơi cong, đứt đoạn khi ra khỏi khu hay gặp vật có sẵn
      let doan = []; const cong = rr(-3, 3), pha = rr(0, 6), lech = v => cong * Math.sin(v * .021 + pha), dut = () => { if (doan.length > 5) { NGO.push(doan.map(([x, z]) => [x * .9 + 750, z * .9 + 500])); toDuong(doan, 1.5, 5) } doan = [] }
      for (let v = v0; v < v1; v += 4) { const [x, z] = ve(u + lech(v), v); if (trong(x, z, P) && o(x, z) !== 1 && o(x, z) !== 3) doan.push([x, z]); else dut() } dut()
      for (const s of [-1, 1]) for (let v = v0 + rr(0, 6); v < v1;) {
        let w = rr(7.4, 12.6), d = rr(6.6, 9.4); const x_ = u + lech(v) + s * (2.2 + rr(1.6, 3.6) + d / 2), [x, z] = ve(x_, v + w / 2), a0 = -K.g + (s > 0 ? -PI / 2 : PI / 2)
        if (trong(x, z, P) && R() < K.day) {
          const a = a0 + rr(-.05, .05); let xong = false
          for (const [kw, kd, le] of [[1, 1, .5], [.78, .84, .3], [.6, .7, .2]]) if (!xong && w * kw > 4.4 && vuaCho(x, z, a, w * kw, d * kd, le)) { w *= kw; d *= kd; xayNha(x, z, a, w, d); xong = true }
          if (!xong) w = 4
        }
        v += w + (R() < .2 ? rr(3, 9) : rr(.5, 1.6))
      }
      if (performance.now() - dg > 6) { yield; dg = performance.now() }
    }
    // nhà lẻ lấp vào các chỗ hở còn lại
    for (let i = 0, n = (u1 - u0) * (v1 - v0) / 26; i < n; i++) { const x = rr(u0, u1), v = rr(v0, v1), [a, b] = ve(x, v); if (!trong(a, b, P) || o(a, b)) continue; const w = rr(5, 9), d = rr(5, 7.6), g = -K.g + (R() < .5 ? 0 : PI / 2) + (R() < .5 ? PI : 0); if (R() < K.day && vuaCho(a, b, g, w, d, 1.4)) xayNha(a, b, g, w, d) }
    yield; dg = performance.now()
  }
  yield
  // làng xa: nhà rất gọn, đứng thành cụm
  const xa = new Thung(12000)
  for (const [P0, n] of SO.LANG_XA) { const P = P0.map(W), x0 = Math.min(...P.map(p => p[0])), x1 = Math.max(...P.map(p => p[0])), z0 = Math.min(...P.map(p => p[1])), z1 = Math.max(...P.map(p => p[1])), g = rr(0, 3); for (let i = 0; i < n * 3; i++) { const x = rr(x0, x1), z = rr(z0, z1); if (!trong(x, z, P) || o(x, z) && Math.abs(x) < 1000 && z > -700) continue; const q = R(); if (i % 3 < 2) CAYS[q < .6 ? 'to' : 'tron'].push([x, z, rr(1, 1.6)]); else nha(xa, x, z, g + (q < .5 ? 0 : PI / 2), rr(9, 14), rr(8, 11), q < .6 ? 1 : 2, q < .6 ? 'ngoi' : 'ton', true) } }
  yield

  // ---- cây: cây thật đúng chỗ, rồi vườn, bờ ao, bờ kênh, bờ đường
  const VT = new T.Vector3(), VQ = new T.Quaternion(), VS = new T.Vector3()
  for (const k in DOI) for (const m of I['cay_' + k] || []) { m.decompose(VT, VQ, VS); CAYS[DOI[k][0]].push([VT.x, VT.z, VS.x * DOI[k][1], VT.y, DOI[k][2]]) }
  for (const m of I.cau || []) { m.decompose(VT, VQ, VS); CAYS.cau.push([VT.x, VT.z, VS.x, VT.y]) }
  const CO = new Set(), choCay = (x, z, r) => { const a = Math.round(x / r), b = Math.round(z / r); for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) if (CO.has((a + i) + ',' + (b + j))) return false; CO.add(a + ',' + b); return true }
  for (const K of SO.KHU) {
    const P = K.P.map(W), x0 = Math.min(...P.map(p => p[0])) - 12, x1 = Math.max(...P.map(p => p[0])) + 12, z0 = Math.min(...P.map(p => p[1])) - 12, z1 = Math.max(...P.map(p => p[1])) + 12
    for (let i = 0; i < (x1 - x0) * (z1 - z0) / 15; i++) { const x = rr(x0, x1), z = rr(z0, z1); if (o(x, z) || !trong(x, z, P)) continue; const r = o(x + 2, z) || o(x - 2, z) || o(x, z + 2) || o(x, z - 2); if (r && R() < .35 || !choCay(x, z, 4.2)) continue; const q = R(); CAYS[r ? (q < .5 ? 'chuoi' : q < .72 ? 'cau' : 'tron') : q < .42 ? 'tron' : q < .66 ? 'to' : q < .78 ? 'xoe' : q < .88 ? 'chuoi' : 'cau'].push([x, z, r ? rr(.55, .85) : rr(.8, 1.2)]) }
    if (performance.now() - dg > 6) { yield; dg = performance.now() }
  }
  const venBo = (P, buoc, kc, loai, day) => { for (let i = 0; i < P.length - 1; i++) { const [a, b] = P[i], [c, d] = P[i + 1], l = Math.hypot(c - a, d - b); for (let s = 0; s < l; s += buoc) { if (R() > day) continue; const t = s / l, e = (R() < .5 ? 1 : -1) * rr(kc, kc + 3), x = a + (c - a) * t - (d - b) / l * e, z = b + (d - b) * t + (c - a) / l * e; if (!o(x, z) || o(x, z) === 4) if (choCay(x, z, 3.6)) CAYS[ch(loai)].push([x, z, rr(.7, 1.15)]) } } }
  for (const l of aoMoi) venBo([...l, l[0]], 5, 2.6, ['tron', 'tre', 'tron', 'chuoi', 'to'], .62)
  for (const [P, w] of SO.KENH) venBo(P.map(W), 9, w / 1.8 + 3, ['to', 'tron', 'tre'], .5)
  venBo(SO.NGO[0][0].map(W), 6, 3.6, ['to', 'tre', 'tron', 'tron'], .75); venBo(SO.NGO[1][0].map(W), 9, 4, ['tron', 'xoe', 'tron'], .5); venBo(SO.NGO[4][0].map(W), 14, 3.6, ['tron', 'xoe'], .6); venBo(SO.NGO[15][0].map(W), 12, 3.4, ['tre', 'tron'], .5)
  for (const [P] of SO.DUONG_XA) venBo(P.map(W), 34, 9, ['to', 'tron', 'xoe'], .6); venBo(vanhDai, 16, 8.5, ['tron', 'xoe'], .5)
  // vài lùm tre, cây lẻ giữa đồng
  for (let i = 0; i < 26; i++) { const x = rr(-900, 1500), z = rr(-900, 900); if (Math.abs(x + 60) < 520 && Math.abs(z) < 480) continue; for (let j = 0; j < 5; j++) CAYS[j % 2 ? 'tre' : 'tron'].push([x + rr(-9, 9), z + rr(-7, 7), rr(.8, 1.3)]) }
  yield

  // ---- mặt nước
  const nuoc = { p: [], n: [], x: [] }, tamNuoc = (P, y, nong = 0) => { const g = nuoc.p.length / 3; for (const [x, z] of P) { nuoc.p.push(x, y, z); nuoc.n.push(nong) } for (const t of T.ShapeUtils.triangulateShape(P.map(p => new T.Vector2(...p)), [])) nuoc.x.push(t[0] + g, t[1] + g, t[2] + g) }
  for (const l of nuocThat) tamNuoc(l, WY); for (const l of kenhThat) tamNuoc(l, -1.5); for (const l of [...aoMoi, ...kenhMoi]) tamNuoc(l, .03)
  tamNuoc(SO.SONG_LON.map(W), .03); for (const P of kenhLon) tamNuoc(P, .03)
  tamNuoc([...TAY, ...[...BO_DONG].reverse()], -1.6)
  // ruộng đang ngập nước chờ cấy: phản trời thành từng ô sáng (chỗ chọn ngẫu nhiên, tự thêm)
  const ruong = (gx, gy, goc, rong, n) => { const cs = Math.cos(goc), sn = Math.sin(goc); for (let i = 0; i < n; i++) { const u = Math.round(rr(-14, 14)) * rong + 1.2, v = rr(-700, 700), l = rr(28, 80), q = [[u, v], [u + rong - 2.4, v], [u + rong - 2.4, v + l], [u, v + l]].map(([a, b]) => W([gx + a * cs - b * sn, gy + a * sn + b * cs])); if (q.every(p => !o(...p)) && !o((q[0][0] + q[2][0]) / 2, (q[0][1] + q[2][1]) / 2)) { tamNuoc(q, .015, 1); toDa(q, 4) } } }
  ruong(455, 375, .735, 38, 46); ruong(1170, 665, .31, 66, 42)
  { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(nuoc.p, 3)); g.setAttribute('nong', new T.Float32BufferAttribute(nuoc.n, 1)); g.setIndex(nuoc.x); const m = new T.Mesh(g, vlNuoc()); m.frustumCulled = false; m.name = 'nuoc'; G.add(m) }
  yield

  // ---- mặt đất
  const boDuong = [...tuyen, vanhDai, duongNgoai].map(l => l.map(([x, z]) => [x * .9 + 750, z * .9 + 500])), tl = { nuoc: [...nuocThat, ...aoMoi, ...kenhMoi].map(l => l.map(([x, z]) => [x * .9 + 750, z * .9 + 500])), duongThat: boDuong, ngo: NGO, nha: NHA }
  const gan = yield* veDat(GAN, COANH[0], true, tl), xaA = yield* veDat(XA, COANH[1], false, tl), dongA = yield* veDat(DONG, COANH[2], true, tl)
  const vlDat = ganChung(new T.MeshLambertMaterial(), 'dat', { datGan: { value: gan }, datXa: { value: xaA }, datDong: { value: dongA }, vungXa: U.vungXa, vungGan: U.vungGan, vungDong: U.vungDong })
  for (const x of ds) if (x.isMesh && x.geometry.type === 'ShapeGeometry' && x.position.y < 0 && x.geometry.attributes.position.count > 40 || x.isMesh && x.geometry.type === 'ShapeGeometry' && x.position.y < -.02 && x.geometry.boundingSphere && x.geometry.boundingSphere.radius > 300) { const m = new T.Mesh(x.geometry, vlDat); m.rotation.copy(x.rotation); m.position.copy(x.position); m.receiveShadow = true; G.add(m) }
  { const m = new T.Mesh(new T.PlaneGeometry(64000, 64000).rotateX(-PI / 2), vlDat); m.position.set(300, -3, 0); m.receiveShadow = true; G.add(m) }
  yield

  // ---- ghép lưới
  const vlNha = ganChung(new T.MeshLambertMaterial({ vertexColors: true, side: 2 }), 'nha'), DOAN = []
  const luoi = (th, bong) => { if (!th.n) return null; const m = new T.Mesh(th.hinh(), vlNha); th.p = th.c = null; m.castShadow = bong; m.receiveShadow = true; G.add(m); return m }
  for (const [k, v] of KHO) { boNenTo(v.co); DOAN.push({ k, gon: [luoi(v.th, true), luoi(v.nen, false)].filter(Boolean), that: v.that }); luoi(v.co, false); v.th = v.nen = v.co = null; if (performance.now() - dg > 6) { yield; dg = performance.now() } }
  for (const t of CUM.values()) luoi(t, true); luoi(them, true); boNenTo(themNen, true); luoi(themNen, false); luoi(xa, false); yield; MO.th.forEach((t, i) => luoi(t, i < 2)); yield
  for (const x of sanBong) { const v = x.material, m = new T.Mesh(x.geometry, new T.MeshLambertMaterial({ map: v.map, vertexColors: v.vertexColors, side: v.side, emissive: 0xffffff, emissiveMap: v.map, emissiveIntensity: 0 })); x.updateWorldMatrix(true, false); m.applyMatrix4(x.matrixWorld); if (v.map) m.position.y += x.geometry.attributes.position.getY(0) * 3; m.castShadow = !v.map; m.receiveShadow = true; m.onBeforeRender = () => { m.material.emissiveIntensity = v.map ? U.dem.value * (v.map.image.height > 600 ? .2 : .1) : 0 }; G.add(m) }
  // cây nhân bản, chia theo ô để bỏ phần ngoài khung nhìn
  const vlCay = ganChung(new T.MeshLambertMaterial({ vertexColors: true, side: 2 }), 'cay'), MC = mauCay(), M4 = new T.Matrix4(), TR = new T.Vector3(), UP = V(0, 1, 0), mc = new T.Color()
  let soCay = 0
  for (const k in CAYS) {
    const oC = new Map(); for (const c of CAYS[k]) { const q = Math.abs(c[0]) > 700 || Math.abs(c[1]) > 620 ? 'xa' : Math.floor(c[0] / 330) + ',' + Math.floor(c[1] / 330); if (!oC.has(q)) oC.set(q, []); oC.get(q).push(c) }
    for (const [q, l] of oC) {
      const m = new T.InstancedMesh(MC[k], vlCay, l.length); soCay += l.length
      l.forEach(([x, z, s, y = 0, nhuom], i) => { m.setMatrixAt(i, M4.compose(TR.set(x, y, z), VQ.setFromAxisAngle(UP, x * 7.3 + z), VS.set(s, s * (.92 + .2 * R()), s))); const b = .82 + .36 * R(), v = R() * .16; m.setColorAt(i, nhuom ? mc.set(nhuom).multiplyScalar(4) : mc.setRGB(b * (1 + v), b, b * (.96 - v))) })
      m.computeBoundingSphere(); m.castShadow = q !== 'xa'; m.receiveShadow = false; G.add(m)
    }
    yield
  }
  // ---- cờ đỏ dọc phố đúng chỗ thật
  { const L = [...(I.co || []), ...(I.cohoi || [])], g = new T.PlaneGeometry(1, .667, 2, 1), m = new T.InstancedMesh(g, new T.MeshLambertMaterial({ side: 2, color: 0xd8201a, emissive: 0x3a0503 }), L.length); m.material.onBeforeCompile = s => { s.uniforms.gio = U.gio; s.vertexShader = 'uniform float gio;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed.z+=sin(gio*4.+position.x*5.+instanceMatrix[3].x*1.7)*.14*(position.x+.5);') }; L.forEach((x, i) => m.setMatrixAt(i, x)); m.frustumCulled = false; G.add(m) }
  yield

  // ---- đèn đêm: điểm sáng và tấm đèn hắt, đều từ chỗ đặt đèn thật
  const hat = [], diem = { p: [], c: [], z: [] }, den = (x, y, z, m, s) => { const w = m.isColor ? m : new T.Color(m); diem.p.push(x, y, z); diem.c.push(w.r, w.g, w.b); diem.z.push(s) }
  D.DEN.forEach((p, i) => { den(p.x, p.y - .3, p.z, '#ff4a1e', 1.5); if (i % 2 === 0) hat.push([p.x, p.z, 9, .3, '255,96,40']) })
  for (const p of D.DENDUONG) { den(p.x, p.y, p.z, '#ffd9a0', 3); hat.push([p.x, p.z, 20, .62, '255,190,110']) }
  for (const p of D.SHOP) hat.push([p.x, p.z, 11, .34, '255,180,100']); for (const p of D.DEN2) hat.push([p.x, p.z, 12, .3, '255,150,70'])
  // dây đèn, rồng đèn: lấy thưa bớt, giữ nguyên màu
  const mc0 = new T.Color()
  D.led.forEach(([p, c], i) => { if (i % (noi.rong(p) ? (DT ? 2 : 1) : 5) === 0) den(p.x, p.y, p.z, noi.rong(p) ? mc0.set(c).multiplyScalar(.15) : c, noi.rong(p) ? .5 : .5) })
  for (const h of NHA) if (R() < .3) { const cs = Math.cos(h.a), sn = Math.sin(h.a), v = h.d / 2 + .8; hat.push([h.x + v * sn, h.z + v * cs, 8, .22, '255,170,95']); if (R() < .4) den(h.x + v * sn, 2.6, h.z + v * cs, R() < .5 ? '#ff5a28' : '#ffcf90', 1.3) }
  // đèn ngõ: bóng vàng thưa dọc lối xóm
  for (const l of [...NGO, ...SO.NGO.slice(2).map(q => q[0])]) { let e = rr(4, 24); for (let i = 0; i < l.length - 1; i++) { const [a, b] = W(l[i]), [c, d] = W(l[i + 1]), n = Math.hypot(c - a, d - b); for (; e < n; e += rr(24, 40)) { const x = a + (c - a) * e / n + 1.2, z = b + (d - b) * e / n; den(x, 4.6, z, '#ffc27a', 1.7); hat.push([x, z, 13, .4, '255,170,90']) } e -= n } }
  for (const [P] of SO.LANG_XA) for (let i = 0; i < 26; i++) { const [x, z] = W(ch(P)), q = R() * .8, [a, b] = W([P.reduce((s, p) => s + p[0], 0) / P.length, P.reduce((s, p) => s + p[1], 0) / P.length]); den(x + (a - x) * q + rr(-30, 30), 4, z + (b - z) * q + rr(-30, 30), '#ffc88a', 3.2) }
  for (const [P, , t] of SO.DUONG_XA) if (t === 3) for (let i = 0; i < P.length - 1; i++) { const [a, b] = W(P[i]), [c, d] = W(P[i + 1]), l = Math.hypot(c - a, d - b); for (let s = 0; s < l; s += 45) den(a + (c - a) * s / l, 8, b + (d - b) * s / l, '#ffb868', 4.2) }
  for (const q of MO.den) den(...q); hat.push(...MO.hat)
  for (const [x, y, z, r, s, m, ma] of noi.sang) { hat.push([x, z, r, s, m]); if (ma) den(x, y, z, ma, 3.2) }
  U.anh.value = veAnhDen(hat); yield
  const gD = new T.BufferGeometry(); gD.setAttribute('position', new T.Float32BufferAttribute(diem.p, 3)); gD.setAttribute('m', new T.Float32BufferAttribute(diem.c, 3)); gD.setAttribute('sz', new T.Float32BufferAttribute(diem.z, 1))
  const vlDen = new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { gio: U.gio, k: { value: 1 }, den: U.den }, vertexShader: 'attribute vec3 m;attribute float sz;uniform float gio,k,den;varying vec3 c;void main(){vec4 q=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;c=m*(.86+.14*sin(gio*5.+position.x*3.1+position.z*1.7));c*=smoothstep(0.,.18,den*1.18-fract(position.x*.137+position.z*.071));float r=sz*k/max(20.,-q.z);gl_PointSize=clamp(r*1.5,1.7,60.);c*=min(1.,.32+r*.42);}', fragmentShader: 'varying vec3 c;void main(){float r=length(gl_PointCoord*2.-1.),g=smoothstep(1.,0.,r);gl_FragColor=vec4(c*(g*g*.7+pow(g,5.)*1.9),1.);\n#include <colorspace_fragment>\n}' })
  const den_ = new T.Points(gD, vlDen); den_.frustumCulled = false; den_.renderOrder = 4; G.add(den_)
  // sao
  { const v = [], c = []; for (let i = 0; i < 1500; i++) { const a = rr(0, 6.283), y = Math.pow(R(), 1.4) * .7 + .03, r = Math.sqrt(1 - y * y), b = Math.pow(R(), 4) * .7 + .12; v.push(3600 * r * Math.cos(a), 3600 * y, 3600 * r * Math.sin(a)); c.push(b * .85, b * .93, b) } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.setAttribute('color', new T.Float32BufferAttribute(c, 3)); const m = new T.Points(g, new T.PointsMaterial({ size: 1.5, sizeAttenuation: false, vertexColors: true, fog: false, transparent: true, depthWrite: false, blending: T.AdditiveBlending })); m.frustumCulled = false; m.name = 'sao'; G.add(m) }
  yield
  sc.add(G)
  return { G, DOAN, anh: [gan, xaA, dongA, U.anh.value], vlDen, den: den_, sao: G.getObjectByName('sao'), tuyen, vanhDai, NHA, so: { nha: NHA.length, cay: soCay } }
}
