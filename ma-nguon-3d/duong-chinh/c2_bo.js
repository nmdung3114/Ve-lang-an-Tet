// Đồ nghề chung cho các khu dọc tuyến 6 (đường lên trường cấp 2) và trường THCS Thành Lợi:
// hứng khối do nha_that.js / main.js dựng ra, nén lại thành vài lưới; một tấm ảnh chung cho biển, cờ, bảng lớp; khối va chạm giản lược.
import * as D from './main.js'
import { xuat, nhaThat } from './nha_that.js'
import { gieo } from './van_nha.js'
import { xeXa } from './vat_xa.js'
import { dangKy } from './khu_vuc.js'
const { T, V, PI, M, B, I, K, CAY, MV, SHOP, DANHA, DEN, DENDUONG, at } = D
export const A6 = 5000

// khung tại s: +x sang phải đường, -z theo chiều s tăng (u của nha_that chính là chiều s tăng)
export const khungS = (s, x = 0, u = 0, xoay = 0, y = 0) => {
  const [p, t] = at(s), m = new T.Matrix4().makeBasis(V(-t.z, 0, t.x), V(0, 1, 0), V(-t.x, 0, -t.z)).setPosition(p.x, 0, p.z)
  m.multiply(new T.Matrix4().makeTranslation(x, y, -u)); if (xoay) m.multiply(new T.Matrix4().makeRotationY(xoay)); return m
}

// ===== tấm ảnh chung 1024 x 1024, chỉ có trong bộ nhớ khi còn ít nhất một khu đang dựng =====
const CO = 1024, O = {}, VE = []
let kx = 2, ky = 2, kc = 0
export const xinO = (ten, w, h, ve) => { if (kx + w + 2 > CO) { kx = 2; ky += kc + 2; kc = 0 } if (ky + h > CO) throw Error('ảnh cấp 2 đầy: ' + ten); O[ten] = [kx, ky, w, h]; VE.push([ten, ve]); kx += w + 2; kc = Math.max(kc, h) }
export const uvO = ten => { const [x, y, w, h] = O[ten], e = .8; return [(x + e) / CO, 1 - (y + h - e) / CO, (x + w - e) / CO, 1 - (y + e) / CO] }
export const chuVua = (c, t, x, y, w, f, kieu = '800 $px "Noto Sans","Be Vietnam Pro",sans-serif') => { do { c.font = kieu.replace('$', f | 0); f *= .95 } while (c.measureText(t).width > w && f > 7); c.fillText(t, x, y) }
xinO('trang', 10, 10, (c, w, h) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h) })
M.anh2 = new T.MeshStandardMaterial({ vertexColors: true, roughness: .7, side: 2, emissive: 0xffffff, emissiveIntensity: .12 })
M.anh2.color.setScalar(2)
const RONG = new T.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); RONG.needsUpdate = true; RONG.userData.chung = true; M.anh2.map = M.anh2.emissiveMap = RONG // giữ chỗ để khỏi biên dịch lại
let dem = 0
function* moAnh() {
  dem++; if (M.anh2.map !== RONG) return
  const cv = document.createElement('canvas'); cv.width = cv.height = CO; const c = cv.getContext('2d')
  let i = 0
  for (const [t, ve] of VE) { if (i++ % 9 === 8) yield; gieo(606 + i * 7); const [x, y, w, h] = O[t]; c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.translate(x, y); c.textAlign = 'center'; c.textBaseline = 'middle'; ve(c, w, h); c.restore() }
  if (M.anh2.map !== RONG) return // khu khác đã vẽ xong trong lúc nhường khung hình
  const t = new T.CanvasTexture(cv); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4
  t.onUpdate = () => { cv.width = cv.height = 1 } // đã lên card đồ hoạ thì trả lại vùng nhớ của canvas
  M.anh2.map = M.anh2.emissiveMap = t
}
const dongAnh = () => { if (--dem) return; M.anh2.map.dispose(); M.anh2.map = M.anh2.emissiveMap = RONG }

// ===== các mẫu nhân bản nhỏ =====
const nhe = g => { const c = g.attributes.color; if (c) for (let i = 0; i < c.array.length; i++) c.array[i] *= .5; return g }
const gop = l => D.mergeGeometries(l.map(g => { g = g.index ? g.toNonIndexed() : g; g.deleteAttribute('uv'); return g }))
const to = (g, m) => { g = g.index ? g.toNonIndexed() : g; const n = g.attributes.position.count, a = new Float32Array(n * 3), q = new T.Color(); for (let i = 0; i < n; i++) { q.set(typeof m === 'function' ? m(g.attributes.position, i) : m); a[i * 3] = q.r; a[i * 3 + 1] = q.g; a[i * 3 + 2] = q.b } g.setAttribute('color', new T.BufferAttribute(a, 3)); g.deleteAttribute('uv'); return g }
export const MAU = {} // tên -> [hàm dựng hình, vật liệu]
const KHUON = new Map()
const khuonCua = ten => { let g = KHUON.get(ten); if (!g) { g = MAU[ten][0](); g.userData.chung = true; KHUON.set(ten, g) } return g }
MAU.tien = [() => nhe(to(new T.CylinderGeometry(.03, .045, .72, 4, 1, true).translate(0, .36, 0), '#e4e2d8')), 'tron']
// đèn lồng đỏ
MAU.long = [() => nhe(gop([to(new T.SphereGeometry(.24, 9, 6).scale(1, .86, 1).translate(0, -.31, 0), (p, i) => Math.abs(p.getY(i) + .31) > .14 ? '#a51712' : '#e2241a'), to(new T.CylinderGeometry(.1, .1, .05, 7).translate(0, -.1, 0), '#d9a63a'), to(new T.CylinderGeometry(.1, .1, .05, 7).translate(0, -.525, 0), '#d9a63a'), to(new T.CylinderGeometry(.035, .02, .32, 4).translate(0, -.7, 0), '#d8341f')])), 'den']
// cờ đỏ sao vàng, tấm đứng 1 x .667
MAU.co = [() => { const g = new T.PlaneGeometry(1, .667, 4, 1).toNonIndexed(), p = g.attributes.position, u = g.attributes.uv, e = uvO('co'); for (let i = 0; i < p.count; i++) { p.setZ(i, .05 * Math.sin(p.getX(i) * 6)); u.setXY(i, e[0] + (e[2] - e[0]) * u.getX(i), e[1] + (e[3] - e[1]) * u.getY(i)) } g.computeVertexNormals(); const a = new Float32Array(p.count * 3).fill(.5); g.setAttribute('color', new T.BufferAttribute(a, 3)); return g }, 'anh2']
// cờ dây tam giác
MAU.nheo = [() => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([-.15, 0, 0, .15, 0, 0, 0, -.38, 0], 3)); g.setAttribute('normal', new T.Float32BufferAttribute([0, 0, 1, 0, 0, 1, 0, 0, 1], 3)); g.setAttribute('color', new T.Float32BufferAttribute(Array(9).fill(.5), 3)); return g }, 'tron']
// cau vua ở lối vào trường: thân bạc phình giữa, tàu lá cong rủ
MAU.cauvua = [() => {
  const l = [to(new T.CylinderGeometry(.15, .25, 2.2, 7, 1, true).translate(0, 1.1, 0), '#8f897b'), to(new T.CylinderGeometry(.18, .15, 1.6, 7, 1, true).translate(0, 3, 0), '#9a9485'), to(new T.CylinderGeometry(.1, .18, 1.9, 7, 1, true).translate(0, 4.75, 0), '#8f8a78'), to(new T.CylinderGeometry(.085, .125, 1.1, 7, 1, true).translate(0, 6.2, 0), '#6f9a4a')]
  const P = [], C = [], q = new T.Color(), N = []
  for (let i = 0; i < 11; i++) {
    const a = i * 2.399, cs = Math.cos(a), sn = Math.sin(a), nang = i < 4 ? 1.15 : .35 + .5 * ((i * 7) % 5) / 5, dai = 2.5 + .35 * (i % 3), diem = t => { const r = dai * t * (1 - .12 * t), y = 6.7 + nang * Math.sin(t * 2) * 1.05 - t * t * (2.35 - nang); return [cs * r, y, sn * r] }
    for (let k = 1; k <= 13; k++) {
      const t = k / 13, p = diem(t), o = diem(t - 1 / 13), L_ = .74 * Math.sin(Math.min(1, t * 1.15 + .12) * 2.6) + .12
      for (const s of [-1, 1]) { const e = [p[0] - sn * s * L_ * .72 + cs * .22, p[1] - L_ * .62, p[2] + cs * s * L_ * .72 + sn * .22]; P.push(...o, ...p, ...e); q.set(['#3f6f30', '#4f8239', '#5d9142', '#35602a'][(k + i) % 4]); for (let j = 0; j < 3; j++) { C.push(q.r, q.g, q.b); N.push(cs * .25, .95, sn * .25) } }
    }
  }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setAttribute('color', new T.Float32BufferAttribute(C, 3)); l.push(g); return nhe(gop(l))
}, 'tron']

const HOP = [[0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]]

// ===== thợ dựng của một khu =====
export const moTho = khu => {
  const kho = new Map(), nb = new Map(), va = [], sau = [], NT = new T.Matrix3()
  // nén một khối: gộp bốn đỉnh của tứ giác, pháp tuyến 8 bit, màu 16 bit
  const nap = (m, g, X) => {
    if (g.index) g = g.toNonIndexed()
    const a = g.attributes, p = a.position.array, n = a.normal.array, c = a.color.array, u = a.uv && a.uv.array, N = p.length / 3, giu = [], ix = []
    const bang = (i, j) => p[i * 3] === p[j * 3] && p[i * 3 + 1] === p[j * 3 + 1] && p[i * 3 + 2] === p[j * 3 + 2]
    for (let i = 0; i < N;) {
      const b = giu.length
      if (i + 6 <= N && bang(i, i + 3) && bang(i + 2, i + 4) && n[i * 3] * n[i * 3 + 9] + n[i * 3 + 1] * n[i * 3 + 10] + n[i * 3 + 2] * n[i * 3 + 11] > .99) { giu.push(i, i + 1, i + 2, i + 5); ix.push(b, b + 1, b + 2, b, b + 2, b + 3); i += 6 }
      else { giu.push(i, i + 1, i + 2); ix.push(b, b + 1, b + 2); i += 3 }
    }
    const k = giu.length, P = new Float32Array(k * 3), Q = new Int8Array(k * 4), C = new Uint16Array(k * 4), U = M[m].map || m === 'anh2' ? new Float32Array(k * 2) : null, e = X && X.elements, w = X && NT.getNormalMatrix(X).elements
    for (let j = 0; j < k; j++) {
      const i = giu[j] * 3; let x = p[i], y = p[i + 1], z = p[i + 2], nx = n[i], ny = n[i + 1], nz = n[i + 2]
      if (e) { const a1 = e[0] * x + e[4] * y + e[8] * z + e[12], b1 = e[1] * x + e[5] * y + e[9] * z + e[13], c1 = e[2] * x + e[6] * y + e[10] * z + e[14]; x = a1; y = b1; z = c1; const a2 = w[0] * nx + w[3] * ny + w[6] * nz, b2 = w[1] * nx + w[4] * ny + w[7] * nz, c2 = w[2] * nx + w[5] * ny + w[8] * nz, l = Math.hypot(a2, b2, c2) || 1; nx = a2 / l; ny = b2 / l; nz = c2 / l }
      P[j * 3] = x; P[j * 3 + 1] = y; P[j * 3 + 2] = z; Q[j * 4] = nx * 127; Q[j * 4 + 1] = ny * 127; Q[j * 4 + 2] = nz * 127
      for (let h = 0; h < 3; h++) C[j * 4 + h] = Math.min(65535, c[i + h] * .5 * 65535); C[j * 4 + 3] = 65535
      if (U && u) { U[j * 2] = u[giu[j] * 2]; U[j * 2 + 1] = u[giu[j] * 2 + 1] }
    }
    let o = kho.get(m); if (!o) kho.set(m, o = []); o.push({ P, Q, C, U, ix })
  }
  const dem0 = () => [SHOP.length, DANHA.length, DEN.length, DENDUONG.length]
  const them = (ten, mt) => { let l = nb.get(ten); if (!l) nb.set(ten, l = []); l.push(mt) }
  // hứng mọi thứ vừa được đưa vào kho chung của làng, trả kho chung về như cũ; X: dời thêm một phép nữa
  const hut = (cu, X) => {
    for (const [k, l] of B) for (const g of l) nap(k.split('|')[0], g, X)
    B.clear(); SHOP.length = cu[0]; DANHA.length = cu[1]; DEN.length = cu[2]; DENDUONG.length = cu[3]
    for (const t of ['tien', 'long', 'co', 'nheo']) { const l = I[t]; if (!l) continue; for (const m of l.splice(goc[t] || 0)) them(t, X ? m.clone().premultiply(X) : m) }
  }
  const goc = {}; for (const t of ['tien', 'long', 'co', 'nheo']) goc[t] = (I[t] || []).length
  const tho = {
    khu, them, nap,
    sau(f) { sau.push(f) }, // việc nặng để dành, xong() làm mỗi khung một việc
    // dựng trong khung mt bằng các hàm của nha_that.js (x, y, u) và main.js (box, limb...)
    dat(mt, f) { const cu = dem0(); K(mt, 'c2', () => { f(); xuat(mt, 'c2') }); hut(cu) },
    // một căn nhà của nha_that ở bên đường; tự đặt khối va chạm
    nha(s, w, o) { const cu = dem0(), lui = o.lui ?? 4.7, sau = o.sau || 9, S = o.S || -1; nhaThat(A6 + s, w, o); hut(cu); tho.chan(khungS(A6 + s, S * lui, 0, S > 0 ? PI : 0), -sau, 0, -w / 2, w / 2, 0, 3.4) },
    // căn nhà đặt theo khung bất kỳ, +x là mặt tiền
    nhaO(mt, w, o, hat = 0) { const cu = dem0(), s = A6 + 20 + hat * .7, m = khungS(s), sau = o.sau || 9; nhaThat(s, w, { ...o, S: -1, lui: 0 }); hut(cu, mt.clone().multiply(m.invert())); tho.chan(mt, -sau, 0, -w / 2, w / 2, 0, 3.4) },
    // khối va chạm trong khung mt: x0..x1, u0..u1, y0..y1
    chan(mt, x0, x1, u0, u1, y0 = 0, y1 = 3) { const v = [[x0, u0], [x1, u0], [x1, u1], [x0, u1]].map(([x, u]) => [V(x, y0, -u).applyMatrix4(mt), V(x, y1, -u).applyMatrix4(mt)]), P = [...v.map(q => q[0]), ...v.map(q => q[1])]; for (const [a, b, c, d] of HOP) for (const i of [a, b, c, a, c, d]) va.push(P[i].x, P[i].y, P[i].z) },
    cay(loai, mt, z = 1, q = 0, r = .3) { const m = mt.clone().multiply(new T.Matrix4().makeRotationY(q)).multiply(new T.Matrix4().makeScale(z, z, z)); them('cay_' + loai, m); if (r) tho.chan(mt, -r, r, -r, r, 0, 2.6) },
    nguoi(mt, o = {}, va_ = 1) { sau.push(() => { for (const g of D.mau1Xa(() => D.nguoi(0, 0, 0, o))) nap('tron', g, mt) }); if (va_) tho.chan(mt, -.22, .22, -.22, .22, 0, 1.5) },
    xe(mt, c, va_ = 1) { sau.push(() => { const X = xeXa(c); for (const k in X) { const g = X[k].index ? X[k].toNonIndexed() : X[k]; nap(k === 'kim' ? 'kim' : 'tron', g, mt) } }); if (va_) tho.chan(mt, -.3, .3, -.85, .85, 0, 1) },
    // xong: gộp từng vật liệu, mỗi bước một lưới
    *xong({ bong = true } = {}) {
      const G = khu.G
      for (const f of sau) { f(); yield } sau.length = 0
      for (const [m, l] of kho) {
        let n = 0, k = 0; for (const o of l) { n += o.P.length / 3; k += o.ix.length }
        const P = new Float32Array(n * 3), Q = new Int8Array(n * 4), C = new Uint16Array(n * 4), U = l[0].U ? new Float32Array(n * 2) : null, X = n > 65535 ? new Uint32Array(k) : new Uint16Array(k); let a = 0, b = 0
        for (const o of l) { P.set(o.P, a * 3); Q.set(o.Q, a * 4); C.set(o.C, a * 4); if (U && o.U) U.set(o.U, a * 2); for (const i of o.ix) X[b++] = a + i; a += o.P.length / 3 }
        const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('normal', new T.BufferAttribute(Q, 4, true)); g.setAttribute('color', new T.BufferAttribute(C, 4, true)); if (U) g.setAttribute('uv', new T.BufferAttribute(U, 2)); g.setIndex(new T.BufferAttribute(X, 1))
        g.computeBoundingSphere(); for (const t of [...Object.values(g.attributes), g.index]) t.onUpload(function () { this.array = null })
        const me = new T.Mesh(g, M[m]); me.name = khu.ma + ':' + m; me.castShadow = bong && !['den', 'nuoc', 'via', 'nhua', 'co', 'rau', 'lua', 'dat'].includes(m); me.receiveShadow = true; me.userData.khongChan = true; G.add(me); l.length = 0
        yield
      }
      kho.clear()
      for (const [t, l] of nb) {
        const ds = []
        if (t.startsWith('cay_')) { const [[la, go], mt] = CAY[t.slice(4)]; la.userData.chung = go.userData.chung = true; ds.push([la, mt, 1], [go, MV, 0]) } else ds.push([khuonCua(t), M[MAU[t][1]], t === 'cauvua'])
        for (const [g, mt, b] of ds) { const n = new T.InstancedMesh(g, mt, l.length); l.forEach((x, i) => { n.setMatrixAt(i, x); if (x.mau) n.setColorAt(i, x.mau) }); n.computeBoundingSphere(); n.castShadow = !!b; n.receiveShadow = true; n.userData.khongChan = true; n.name = khu.ma + ':' + t; G.add(n) }
        yield
      }
      nb.clear()
      if (va.length) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(va, 3)); const m = new T.Mesh(g, M.tron); m.visible = false; m.name = 'va'; G.add(m); khu.va = m; va.length = 0 }
    },
  }
  return tho
}

// ===== bản khối nhẹ nhìn từ xa, ẩn đi khi khu đã dựng xong =====
const P_ = [], C_ = [], q_ = new T.Color()
const tgX = (a, b, c, m, k = 1) => { P_.push(...a, ...b, ...c); q_.set(m).multiplyScalar(.5 * k); for (let i = 0; i < 3; i++) C_.push(q_.r, q_.g, q_.b) }
// một khối nhà trong khung mt: tường màu c, mái màu m; kieu 'bang' mái bằng, 'ngoi' nóc dọc u, 'hoi' nóc dọc x
export const SO_XA = [] // số liệu từng khối, để toàn cảnh dựng lại bản có mái, cửa sổ
export const khoiXa = (mt, x0, x1, u0, u1, h, c, m, kieu = 'bang', n = 1.7) => {
  SO_XA.push([mt.clone(), x0, x1, u0, u1, h, c, m, kieu, n])
  const p = (x, y, u) => V(x, y, -u).applyMatrix4(mt).toArray(), t4 = (a, b, d, e, q, k) => { tgX(a, b, d, q, k); tgX(a, d, e, q, k) }
  const A = [[x0, u0], [x1, u0], [x1, u1], [x0, u1]]; for (let i = 0; i < 4; i++) { const a = A[i], b = A[(i + 1) % 4]; t4(p(a[0], 0, a[1]), p(b[0], 0, b[1]), p(b[0], h, b[1]), p(a[0], h, a[1]), c, i % 2 ? 1 : .85) }
  if (kieu === 'bang') t4(p(x0, h, u0), p(x1, h, u0), p(x1, h, u1), p(x0, h, u1), m)
  else if (kieu === 'ngoi') { const z = (x0 + x1) / 2; t4(p(x1 + .3, h - .1, u0), p(x1 + .3, h - .1, u1), p(z, h + n, u1), p(z, h + n, u0), m); t4(p(x0 - .3, h - .1, u0), p(x0 - .3, h - .1, u1), p(z, h + n, u1), p(z, h + n, u0), m, .85); for (const u of [u0, u1]) tgX(p(x0, h, u), p(x1, h, u), p(z, h + n, u), c, .9) }
  else { const z = (u0 + u1) / 2; t4(p(x0, h - .1, u0 - .3), p(x1, h - .1, u0 - .3), p(x1, h + n, z), p(x0, h + n, z), m); t4(p(x0, h - .1, u1 + .3), p(x1, h - .1, u1 + .3), p(x1, h + n, z), p(x0, h + n, z), m, .85); for (const x of [x0, x1]) tgX(p(x, h, u0), p(x, h, u1), p(x, h + n, z), c, .9) }
}
export const dungXa = ten => {
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P_, 3)); g.setAttribute('color', new T.Float32BufferAttribute(C_, 3)); g.computeVertexNormals(); P_.length = C_.length = 0
  for (const a of Object.values(g.attributes)) a.onUpload(function () { this.array = null }); g.computeBoundingSphere()
  const m = new T.Mesh(g, M.tron); m.name = 'xa:' + ten; m.userData.khongChan = true; m.receiveShadow = true; D.sc.add(m); return m
}
// khai một khu có dùng ảnh chung và bản khối xa
export const khuMoi = (k, xa) => {
  const dung = k.dung, don = k.don, hx = k.hienXong
  k.dung = function* (q) { q.moAnh = true; yield* moAnh(); yield; yield* dung(q) }
  k.hienXong = q => { if (xa) xa.visible = false; if (q.va) { q.G.remove(q.va); q.va.geometry.dispose(); q.va = null } hx && hx(q) }
  k.don = q => { if (xa) xa.visible = true; if (q.moAnh) { q.moAnh = false; dongAnh() } don && don(q) }
  return dangKy(k)
}
export const hopS = (ds, le = 0) => { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (const [s, x] of ds) { const p = D.pt(A6 + s, x); a = Math.min(a, p.x); b = Math.min(b, p.z); c = Math.max(c, p.x); d = Math.max(d, p.z) } return [a - le, b - le, c + le, d + le] }
// tấm phẳng nằm giữa hai mép d0..d1 dọc s0..s1, vân theo mét thế giới
export const matDat = (tho, k, s0, s1, d0, d1, y, c = '#ffffff', buoc = 12) => {
  const n = Math.max(1, Math.round((s1 - s0) / buoc)), P = [], U = [], z = 1 / (M[k].userData.sz || 1)
  for (let i = 0; i < n; i++) { const a = s0 + (s1 - s0) * i / n, b = s0 + (s1 - s0) * (i + 1) / n, q = [D.pt(A6 + a, d0, y), D.pt(A6 + b, d0, y), D.pt(A6 + b, d1, y), D.pt(A6 + a, d1, y)], t = [[a, d0], [b, d0], [b, d1], [a, d1]]; for (const j of [0, 2, 1, 0, 3, 2]) { P.push(q[j].x, y, q[j].z); U.push(t[j][1] * z, t[j][0] * z) } }
  const m = P.length / 3, g = new T.BufferGeometry(), C = new Float32Array(m * 3), qc = new T.Color(c); for (let i = 0; i < m; i++) { C[i * 3] = qc.r; C[i * 3 + 1] = qc.g; C[i * 3 + 2] = qc.b }
  g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(Array.from({ length: m }, () => [0, 1, 0]).flat(), 3)); g.setAttribute('color', new T.BufferAttribute(C, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); tho.nap(k, g)
}
