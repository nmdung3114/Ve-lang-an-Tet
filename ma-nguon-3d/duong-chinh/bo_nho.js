// Giữ bộ nhớ thấp cho cả game, xử lý tập trung một chỗ, các tệp cảnh không phải làm gì thêm.
// 1. Mảng toạ độ, màu... của hình tĩnh: gói nén (deflate, làm ở luồng phụ) rồi bỏ mảng gốc. Mã nào đọc lại .array thì tự bung ra, không cần biết.
// 2. Hình ở xa quá tầm nhìn hoặc đang ẩn (chương đã xong, toàn cảnh đã đóng): bỏ khỏi card đồ hoạ, tới gần thì bung lại trước.
// 3. Canvas nguồn của ảnh vân: lên card xong thì thả; ảnh của vật ở xa hoặc đang ẩn cũng gói lại như hình khối.
// Hàm ngoài gọi: moBoNho(o) một lần sau khi dựng xong; buocBoNho() mỗi khung; sapHien(vật, ảnh) bung trước, trả hàm hỏi xong chưa;
//   catNgay(vật) coi như đã ẩn lâu; theoAnh(ảnh, hàm trả còn cần không) cho ảnh nằm trong uniform.
// Vật nào không muốn đụng tới: userData.giuBoNho = true.
import * as T from 'three'
import { inflateSync } from 'three/addons/libs/fflate.module.js'

const CO = typeof WeakRef !== 'undefined' && typeof CompressionStream !== 'undefined' && !/[?&]khongnen\b/.test(location.search)
const NHO = 2048                     // mảng nhỏ hơn thì để nguyên
const luc = () => performance.now()

const TK = { goi: 0, bungCham: 0, bungMB: 0, anhCham: 0, ms: 0, msDai: 0, bungMs: 0 } // đếm để theo dõi: số lần phải bung ngay tại chỗ
// ===== lọc trước khi nén: tách từng cột byte rồi lấy hiệu với đỉnh liền trước =====
// kiểu: 0 byte thô; 1 toạ độ Float32 đưa về lưới (vật to: ô 1/8192 m, vật nhỏ: 1/65536 bề rộng); 2 pháp tuyến Float32 về 10 bit; 3, 4 số nguyên 16, 32 bit
// kiểu 1, 2 làm tròn dưới mức mắt thấy; gặp số lạ (vô cực, pháp tuyến không phải véc tơ đơn vị) thì tự về kiểu 0. 40 byte đầu là phần ghi chú.
const loc = (u, st, k) => {
  const n = u.length / st | 0, B = u.buffer, D = u.byteOffset; let W = st, C = st, q = null; const H = new ArrayBuffer(40), F = new Float64Array(H)
  if (k === 1) {
    const f = new Float32Array(B, D, n * 3), a = [1 / 0, 1 / 0, 1 / 0], z = [-1 / 0, -1 / 0, -1 / 0]
    for (let i = 0; i < n * 3; i++) { const v = f[i], c = i % 3; if (!(Math.abs(v) < 1e5)) { k = 0; break } if (v < a[c]) a[c] = v; if (v > z[c]) z[c] = v }
    const r = Math.max(z[0] - a[0], z[1] - a[1], z[2] - a[2]); if (!(r > 1e-6)) k = 0
    if (k) { const o = Math.min(1 / 8192, 2 ** Math.floor(Math.log2(r / 65536))); F[1] = o; q = new Int32Array(n * 3); for (let c = 0; c < 3; c++) { const m = Math.floor(a[c] / o); F[2 + c] = m; for (let i = c; i < n * 3; i += 3) q[i] = Math.round(f[i] / o) - m } }
  } else if (k === 2) {
    const f = new Float32Array(B, D, n * 3); q = new Int32Array(n * 3)
    for (let i = 0; i < n * 3; i += 3) { const l = f[i] * f[i] + f[i + 1] * f[i + 1] + f[i + 2] * f[i + 2]; if (!(l > .98 && l < 1.02)) { k = 0; break } for (let c = 0; c < 3; c++) q[i + c] = Math.round(f[i + c] * 511) }
  } else if (k > 2) q = k === 3 ? new Uint16Array(B, D, u.length / 2) : new Uint32Array(B, D, u.length / 4)
  F[0] = k
  if (!k) { const r = new Uint8Array(40 + u.length); r.set(new Uint8Array(H)); let o = 40; for (let c = 0; c < st; c++) for (let i = 0, j = c, t = 0; i < n; i++, j += st) { const v = u[j]; r[o++] = v - t; t = v } return r }
  C = k < 3 ? 3 : 1; W = k === 1 || k === 4 ? 4 : 2; const N = q.length / C, r = new Uint8Array(40 + q.length * W); r.set(new Uint8Array(H)); let o = 40
  for (let c = 0; c < C; c++) { for (let i = 0, j = c, t = 0; i < N; i++, j += C) { const v = q[j], d = k === 3 ? v - t << 16 >> 16 : v - t | 0, e = d << 1 ^ d >> 31; t = v; for (let w = 0; w < W; w++) r[o + i + w * N] = e >>> 8 * w } o += N * W }
  return r
}
const bo = (r, st) => {
  const F = new Float64Array(r.slice(0, 40).buffer), k = F[0], L = r.length - 40; let o = 40
  if (!k) { const n = L / st | 0, u = new Uint8Array(L); for (let c = 0; c < st; c++) for (let i = 0, j = c, t = 0; i < n; i++, j += st) { t = t + r[o++] & 255; u[j] = t } return u }
  const C = k < 3 ? 3 : 1, W = k === 1 || k === 4 ? 4 : 2, N = L / W / C, x = k < 3 ? new Float32Array(N * 3) : k === 3 ? new Uint16Array(N) : new Uint32Array(N)
  for (let c = 0; c < C; c++) { const m = k === 1 ? F[2 + c] : 0, h = k === 1 ? F[1] : k === 2 ? 1 / 511 : 1; for (let i = 0, j = c, t = 0; i < N; i++, j += C) { let e = r[o + i] | r[o + i + N] << 8; if (W > 2) e |= r[o + i + 2 * N] << 16 | r[o + i + 3 * N] << 24; t = t + (e >>> 1 ^ -(e & 1)) | 0; x[j] = k < 3 ? (t + m) * h : t } o += N * W }
  return new Uint8Array(x.buffer)
}
const chayQua = async (d, x) => new Uint8Array(await new Response(new Blob([x]).stream().pipeThrough(d)).arrayBuffer())

// ===== luồng phụ =====
let tho = null, thoHong = false, soViec = 0, dangLam = 0, nghi = 0
const DOI = new Map()
const goiTho = () => {
  if (tho || thoHong) return tho
  try {
    const u = URL.createObjectURL(new Blob([`const loc=${loc},bo=${bo},chayQua=${chayQua};onmessage=async e=>{const{i,u,st,nen,k}=e.data;try{let m=0,r;if(nen){const x=loc(u,st,k);m=x.length;r=await chayQua(new CompressionStream('deflate-raw'),x)}else r=bo(await chayQua(new DecompressionStream('deflate-raw'),u),st);postMessage({i,r,m},[r.buffer])}catch(x){postMessage({i,r:null})}}`], { type: 'text/javascript' }))
    tho = new Worker(u)
    tho.onmessage = e => { const v = DOI.get(e.data.i); DOI.delete(e.data.i); if (e.data.r) e.data.r.dai = e.data.m; v && v.ra(e.data.r) }
    tho.onerror = () => { thoHong = true; tho = null; for (const v of DOI.values()) v.ra(null); DOI.clear() }
    URL.revokeObjectURL(u)
  } catch (e) { thoHong = true; tho = null }
  return tho
}
// giao việc; u bị chuyển hẳn sang luồng phụ. Trả mảng byte, null khi hỏng
const giao = (u, st, nen, k = 0) => {
  const n = u.length; dangLam += n; nghi = luc()
  const w = goiTho()
  const p = w ? new Promise(ra => { const i = ++soViec; DOI.set(i, { ra }); w.postMessage({ i, u, st, nen, k }, nen ? [u.buffer] : []) })
    : (nen ? (x => chayQua(new CompressionStream('deflate-raw'), x).then(r => { r.dai = x.length; return r }))(loc(u, st, k)) : Promise.resolve(bo(inflateSync(u), st))).catch(() => null)
  return p.then(r => { dangLam -= n; nghi = luc(); return r })
}

// ===== mảng của hình khối =====
// _m mảng đang giữ, _y tham chiếu yếu (mã khác còn cầm mảng thì vẫn là mảng ấy), _g gói nén {u, st, n, K}, _gv phiên bản lúc gói, _len phiên bản trên card (-1: không có)
const A = T.BufferAttribute.prototype
const bung = a => { const g = a._g; TK.bungCham++; thuNen.ai && thuNen.ai.push(a); TK.bungMB += g.n / 1e6; const t = luc(), v = new g.K(bo(inflateSync(g.u, { out: new Uint8Array(g.u.dai) }), g.st).buffer); TK.bungMs += luc() - t; return v }
const doc = a => { let v = a._y && a._y.deref(); if (!v && a._g) v = bung(a); if (v) { a._m = v; a._doc = luc() } return v || null }
const nha = a => { if (a._m) { a._y = new WeakRef(a._m); a._m = null } }
if (CO) {
  Object.defineProperty(A, 'array', { configurable: true, get() { return this._m ? this._m : doc(this) }, set(v) {
    // tệp cảnh tự bỏ mảng sau khi lên card (onUpload): coi như cho phép nhả, vẫn giữ bản nén để đi xa rồi quay lại
    if (v === null && this._m) { this._len = this.version; if (this._g && this._gv === this.version) nha(this); return }
    this._m = v; this._y = this._g = null; this._len = -1
  } })
  A.onUploadCallback = function () { this._len = this.version; if (this._g && this._gv === this.version) nha(this) }
}
const cac = g => { const l = Object.values(g.attributes); if (g.index) l.push(g.index); return l }
const co = a => a.count * a.itemSize * (a._m || a._g && { BYTES_PER_ELEMENT: a._g.b } || a.array).BYTES_PER_ELEMENT
const goi = (a, ten) => {
  const m = a._m, b = m.BYTES_PER_ELEMENT, st = b * a.itemSize; a._ban = 1; const v = a.version
  giao(new Uint8Array(m.buffer.slice(m.byteOffset, m.byteOffset + m.byteLength)), st, true, m instanceof Float32Array && a.itemSize === 3 ? ten === 'position' ? 1 : ten === 'normal' ? 2 : 0 : a.itemSize === 1 && m instanceof Uint16Array ? 3 : a.itemSize === 1 && m instanceof Uint32Array ? 4 : 0).then(u => { a._ban = 0; if (!u) { if ((a._hong = (a._hong || 0) + 1) > 2) a._dong = 1; return } if (a.version !== v || a._m && a._m !== m) return; a._g = { u, st, n: m.byteLength, K: m.constructor, b }; a._gv = v; TK.goi += u.length })
}

// ===== ảnh vân =====
const S = T.Source.prototype
let ren = null, cam = null, sc = null, tamNhin = () => 182
const vanBan = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c }
const raCanvas = (d, w, h) => { const c = vanBan(w, h); c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(d.buffer), w, h), 0, 0); return c }
// đọc ngược một ảnh đang nằm trên card
const docCard = s => {
  const t = s._t, p = t && ren && ren.properties.get(t); if (!p || !p.__webglTexture) return null
  const gl = ren.getContext(), f = gl.createFramebuffer(), cu = gl.getParameter(gl.READ_FRAMEBUFFER_BINDING), w = s._w, h = s._h, d = new Uint8Array(w * h * 4)
  gl.bindFramebuffer(gl.READ_FRAMEBUFFER, f); gl.framebufferTexture2D(gl.READ_FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, p.__webglTexture, 0)
  const tot = gl.checkFramebufferStatus(gl.READ_FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE; if (tot) gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, d)
  gl.bindFramebuffer(gl.READ_FRAMEBUFFER, cu); gl.deleteFramebuffer(f); if (!tot) return null
  if (t.flipY) { const r = w * 4, x = new Uint8Array(r); for (let i = 0, j = h - 1; i < j; i++, j--) { x.set(d.subarray(i * r, i * r + r)); d.copyWithin(i * r, j * r, j * r + r); d.set(x, j * r) } }
  return d
}
const docAnh = s => {
  let v = s._y && s._y.deref()
  if (!v && s._g) TK.anhCham++, v = raCanvas(bo(inflateSync(s._g.u, { out: new Uint8Array(s._g.u.dai) }), 4), s._w, s._h)
  if (!v && s._t) { const d = docCard(s); if (d) v = raCanvas(d, s._w, s._h) }
  if (v) { s._d = v; s._doc = luc() }
  return v || null
}
if (CO) {
  Object.defineProperty(S, 'data', { configurable: true, get() { return this._d !== null && this._d !== undefined ? this._d : this._y || this._g ? docAnh(this) : null }, set(v) { this._d = v; this._y = this._g = this._t = null } })
  // game tự bỏ một ảnh rồi có thể dùng lại: lấy lại nội dung trước khi mất
  const bo_ = T.Texture.prototype.dispose
  T.Texture.prototype.dispose = function () { const s = this.source; if (s && s._t === this && !s._d && !s._g) docAnh(s); if (s && s._t === this) s._t = null; bo_.call(this) }
}
const LOAI_ANH = ['map', 'emissiveMap', 'alphaMap', 'bumpMap', 'normalMap', 'roughnessMap']
const laCanvas = d => typeof HTMLCanvasElement !== 'undefined' && d instanceof HTMLCanvasElement
const RIENG = []                     // [ảnh, hàm còn cần]
export const theoAnh = (t, can) => { if (t && t.isTexture) RIENG.push([t, can]) }
let anhBan = 0
// một lượt xem xét một ảnh; can: có vật đang cần
const xetAnh = (t, can) => {
  const s = t.source; if (!s || t.isRenderTargetTexture || t.isDataTexture || t.isVideoTexture || t.userData.giuBoNho) return
  const n = luc(), len = ren.properties.get(t).__version === t.version && !!ren.properties.get(t).__webglTexture
  if (s._pv !== t.version) { s._pv = t.version; s._ptu = n; if (s._g) { if (!s._d) docAnh(s); s._g = null } }
  if (can || s._giu === luotGiu) s._can = n; else s._can ??= n
  const c = s._d
  if (c && !laCanvas(c)) return
  if (c) { s._w = c.width; s._h = c.height }
  if (!s._w || !s._h) return
  const lon = s._w * s._h * 4 > 6e4, yen = n - s._ptu > 2500, xa = lon && !can && n - s._can > 6000
  // lên card rồi thì thả canvas
  if (c && len && yen && !(s._doc > n - 6000)) { s._t = t; s._y = new WeakRef(c); s._d = null }
  if (xa && !s._g && !s._ban && yen) {
    if (n < anhBan || dangLam > 6e6) return 1 // mỗi lúc một ảnh, lát nữa xét lại
    anhBan = n + 70; let d = null
    const v = s._d || s._y && s._y.deref()
    try { d = v ? new Uint8Array(v.getContext('2d').getImageData(0, 0, s._w, s._h).data.buffer) : docCard(s) } catch (e) {}
    if (!d) { t.userData.giuBoNho = true; return }
    s._ban = 1; const pv = t.version
    giao(d, 4, true).then(u => { s._ban = 0; if (!u) { if ((s._hong = (s._hong || 0) + 1) > 2) t.userData.giuBoNho = true; return } if (t.version === pv) { s._g = { u }; TK.goi += u.length } })
  } else if (xa && s._g) { if (s._d) { s._y = new WeakRef(s._d); s._d = null } if (len) t.dispose() }
  if (can && s._g && !s._d && !len && !s._ban) bungAnh(s)
}
const bungAnh = s => { s._ban = 1; return giao(s._g.u, 4, false).then(d => { s._ban = 0; if (d && !s._d) { s._d = raCanvas(d, s._w, s._h); s._doc = luc() } }) }

// ===== vòng quét: mỗi lượt đi hết cảnh một lần, chia ra nhiều khung =====
let L = [], HIEN = [], i0 = 0, luot = 0, U = [], hen = 0; const cho = new T.Vector3()
const C = new T.Vector3(), VL = new Map(), TB = [], DOI2 = []
// vật trong LOD: chỉ cần khi máy quay gần khoảng của mức đó
const hopLod = (o, j) => { const d = C.setFromMatrixPosition(o.matrixWorld).distanceTo(cam.position), l = o.levels, a = l[j].distance, b = j + 1 < l.length ? l[j + 1].distance : 1e9; return d > a - 25 && d < b + 25 }
const gom = (o, h) => { h = h && o.visible; if (o.geometry) { L.push(o); HIEN.push(h) } if (o.isLOD) { const n = o.levels.length; for (const c of o.children) { const j = o.levels.findIndex(l => l.object === c); gomCon(c, h && j >= 0 && j < n && hopLod(o, j)) } return } for (const c of o.children) gom(c, h) }
const gomCon = (o, h) => { if (o.geometry) { L.push(o); HIEN.push(h) } for (const c of o.children) gom(c, h) }
const cach = o => {
  if (!o.frustumCulled) return 0
  let b = o.isInstancedMesh || o.isBatchedMesh ? o.boundingSphere : null
  if (!b) { if (o.isInstancedMesh) return 0; const g = o.geometry; if (!g.boundingSphere) { if (!g.attributes.position) return 0; g.computeBoundingSphere() } b = g.boundingSphere }
  return C.copy(b.center).applyMatrix4(o.matrixWorld).distanceTo(cam.position) - b.radius * o.matrixWorld.getMaxScaleOnAxis()
}
// mặt cắt xa là mặt phẳng nên ở góc màn hình còn vẽ tới vật xa hơn cam.far
let RX = 270; const tamXa = () => { const t = Math.tan(cam.fov * Math.PI / 360), a = t * cam.aspect; return tamNhin() * Math.min(1.8, Math.sqrt(1 + t * t + a * a)) }
const danh = (g, gan, vua, n) => {
  if (g._lt !== luot) { g._lt = luot; g._gan = false; g._vua = false; U.push(g); g._sinh ??= n }
  if (gan) g._gan = true; else if (vua) g._vua = true
  if (gan || vua) g._can = n
}
const xetVat = (o, hien) => {
  const g = o.geometry, n = luc(); if (o.userData.giuBoNho) return
  // vật có hai bản gần, xa đổi qua lại: nhớ các hình nó từng dùng, giữ cả bộ khi vật ở gần
  if (o._hx !== g) { if (o._hx && !(o._hs && o._hs.includes(g))) { o._hs = o._hs || [o._hx]; if (o._hs.length < 4) o._hs.push(g) } o._hx = g }
  let gan = false, vua = false
  if (hien) { const d = cach(o); if (d < RX + 15) gan = true; else if (d < RX + 50) vua = true }
  if (o._hs) for (const h of o._hs) danh(h, gan, vua, n); danh(g, gan, vua, n)
  for (const m of Array.isArray(o.material) ? o.material : [o.material]) if (m) VL.set(m, VL.get(m) || hien && (gan || vua))
}
const xetHinh = g => {
  const n = luc(), l = cac(g); let du = true, len = false, tong = 0
  g._can ??= n - 4000; if (g._giu === luotGiu) g._can = n
  for (const a of l) {
    if (!a.isBufferAttribute) { du = false; continue }
    if (a._chu === undefined) a._chu = g.id; else if (a._chu !== g.id) a._ch = 1
    if (a._ch) du = false
    if (a._len >= 0) len = true
    if (a._dong || a.usage !== T.StaticDrawUsage) { if (!a._m) doc(a); continue }
    // đổi nội dung sau khi đã theo dõi: coi là mảng động, giữ nguyên
    if (a._pv === undefined) { a._pv = a.version; a._ptu = g._tinh ? -1e9 : n } else if (a._pv !== a.version) { a._pv = a.version; a._ptu = n; a._doi = (a._doi || 0) + 1; if (!a._m) doc(a); a._g = null; if (a._doi > 2) { a._dong = 1; continue } }
    if (!a._g) {
      const b = co(a); tong += b; if (b < NHO) { if (!a._m) doc(a); continue }
      if (!a._ban && a._m && n - a._ptu > 2500 && (a._len >= 0 || n - g._sinh > 3000 || g._tinh)) { if (dangLam < 4e6) goi(a, a === g.attributes.position ? 'position' : a === g.attributes.normal ? 'normal' : '') }
      du = false
    } else {
      tong += a._g.n
      if (a._m && !(a._doc > n - 5000) && (a._len >= 0 || !g._gan)) nha(a)
    }
  }
  const xa = !g._gan && !g._vua && n - g._can > 5000
  if (xa && du && len && tong > 6000) { g.dispose(); for (const a of l) a._len = -1 }
  if (g._gan) bungHinh(g) // hàm này tự bỏ qua mảng đã nằm trên card
}
const bungHinh = g => { let k = null; for (const a of cac(g)) if (a._g && !a._m && !a._ban && !(a._len >= 0)) { a._ban = 1; const q = a._g; (k = k || []).push(giao(q.u, q.st, false).then(u => { a._ban = 0; if (u && !a._m && a._g === q) { a._m = new q.K(u.buffer); a._doc = luc() } })) } return k }

export const buocBoNho = () => {
  if (!CO || !ren) return
  const t = luc(); quet(); const d = luc() - t; TK.ms += d; if (d > TK.msDai) TK.msDai = d
  // three nhớ hình đã nạp theo số khung, mà lượt bóng của khung trước trùng số với đầu khung này: hình vừa bỏ sẽ không được nạp lại, mất hẳn trên màn. Tăng số khung để nó luôn nạp lại
  ren.info.render.frame++
}
const quet = () => {
  const n = luc()
  if (tho && !DOI.size && n - nghi > 15000) { tho.terminate(); tho = null }
  if (i0 >= L.length) {
    if (n < hen) return
    // hết lượt: xử lý hình và ảnh đã gom, mỗi khung một phần
    if (U.length) { const t = n; while (U.length && luc() - t < 2) xetHinh(U.pop()); return }
    if (TB.length || VL.size) {
      if (VL.size) { const X = new Map(); for (const [m, c] of VL) for (const k of LOAI_ANH) { const t = m[k]; if (t && t.isTexture) X.set(t, X.get(t) || c) } VL.clear(); for (const [t, f] of RIENG) X.set(t, X.get(t) || f()); TB.push(...X); DOI2.length = 0 }
      const t = n; while (TB.length && luc() - t < 2) { const x = TB.pop(); if (xetAnh(...x)) DOI2.push(x) } if (!TB.length) { hen = n + (cho.distanceTo(cam.position) > 2 ? 250 : 1000); cho.copy(cam.position) } return
    }
    L = []; HIEN = []; i0 = 0; luot++; RX = tamXa(); gom(sc, true); return
  }
  if (DOI2.length && n > anhBan && dangLam < 6e6) { const x = DOI2.pop(); xetAnh(x[0], x[0].source._can > n - 5000) }
  const e = Math.min(L.length, i0 + 400); for (; i0 < e; i0++) xetVat(L[i0], HIEN[i0])
  if (i0 >= L.length) { L = []; HIEN = []; i0 = 0 }
}
// bung sẵn mọi thứ trong một vật (và các ảnh kèm theo) ở luồng phụ; trả hàm hỏi đã xong chưa
export const sapHien = (o, anh = []) => {
  if (!CO || !ren) return () => true
  let con = 0; const cho = p => { con++; p.finally(() => con--) }, X = new Set(anh), n = luc()
  o && o.traverse(m => { if (!m.geometry) return; m.geometry._can = n; for (const p of bungHinh(m.geometry) || []) cho(p); for (const v of [].concat(m.material || [])) for (const k of LOAI_ANH) if (v[k] && v[k].isTexture) X.add(v[k]) })
  for (const t of X) { const s = t.source; s._can = n; if (s._g && !s._d && !s._ban && !ren.properties.get(t).__webglTexture) cho(bungAnh(s)) }
  return () => con <= 0
}
// vật vừa đóng lại: khỏi chờ hết hạn
export const catNgay = o => { if (CO) o.traverse(m => { if (m.geometry) { m.geometry._can = -1e9; m.geometry._tinh = true } }) }
// mở toàn cảnh: những gì đang ở quanh người chơi thì để yên trên card, đóng lại là thấy ngay; gọi giuGan(false) khi đóng
let luotGiu = -1
export const giuGan = co => {
  if (!CO || !ren) return; luotGiu = co ? luc() : -1; if (!co) return
  const n = luotGiu; sc.traverse(o => { const g = o.geometry; if (!g || n - g._can > 3000 || !(g._gan || g._vua)) return; g._giu = n; for (const m of [].concat(o.material || [])) for (const k of LOAI_ANH) if (m[k] && m[k].source && n - m[k].source._can < 3000) m[k].source._giu = n })
}
export const thuNen = { loc, bo }
export const soBoNho = lamLai => { let mang = 0, goi_ = 0, anh = 0; const x = new Set(); sc.traverse(o => { if (!o.geometry || x.has(o.geometry)) return; x.add(o.geometry); for (const a of cac(o.geometry)) { if (a._m) mang += a._m.byteLength; if (a._g) goi_ += a._g.u.length } for (const m of [].concat(o.material || [])) for (const k of LOAI_ANH) if (m && m[k] && m[k].source && !x.has(m[k].source)) { x.add(m[k].source); if (m[k].source._g) anh += m[k].source._g.u.length } }); const kq = { ...TK, co: CO, mangMB: mang / 1e6, goiMB: goi_ / 1e6, goiAnhMB: anh / 1e6, dangLam, tho: !!tho, thoHong }; if (lamLai) TK.ms = TK.msDai = TK.bungMs = 0; return kq }

// ===== khối của làng: tam giác rời thành có chỉ mục, bỏ tam giác đã co về một điểm =====
export const gonKhoi = g => {
  const at = g.attributes, p = at.position.array, N = at.position.count; if (g.index || N < 24) return
  const ds = Object.values(at).map(a => { const m = a.array, w = a.itemSize * m.BYTES_PER_ELEMENT >> 2; return a.itemSize * m.BYTES_PER_ELEMENT & 3 ? null : { a, w, u: new Uint32Array(m.buffer, m.byteOffset, N * w), K: m.constructor } }); if (ds.includes(null)) return
  const ix = new Uint32Array(N), ve = new Uint32Array(N); let n = 0, k = 0
  for (let i = 0; i < N; i++) {
    let t = -1
    tim: for (let j = n - 1, e = Math.max(0, n - 10); j >= e; j--) { const b = ve[j]; for (const d of ds) { const u = d.u, w = d.w; for (let q = 0; q < w; q++) if (u[i * w + q] !== u[b * w + q]) continue tim } t = j; break }
    if (t < 0) { ve[n] = i; t = n++ }
    ix[k++] = t
    if (i % 3 === 2) { const a = ix[k - 3], b = ix[k - 2], c = ix[k - 1]; if (a === b || b === c || a === c) k -= 3 }
  }
  for (const d of ds) { const r = new Uint32Array(n * d.w); for (let i = 0; i < n; i++) for (let q = 0; q < d.w; q++) r[i * d.w + q] = d.u[ve[i] * d.w + q]; const x = new T.BufferAttribute(new d.K(r.buffer), d.a.itemSize, d.a.normalized); for (const t in at) if (at[t] === d.a) g.setAttribute(t, x) }
  g.setIndex(new T.BufferAttribute(n > 65535 ? ix.slice(0, k) : Uint16Array.from(ix.subarray(0, k)), 1))
}
export const moBoNho = o => {
  ({ ren, cam, sc, tamNhin } = o)
  for (const [v, a, x] of o.cap || []) { v._hs = [a, x]; v._hx = v.geometry } // cây đổi bản gần, xa
  sc.traverse(m => {
    const g = m.geometry; if (!g) return; g._tinh = true
    // máy cũ không nén được: ít ra bỏ mảng của khối làng sau khi lên card, như trước nay
    if (!CO && g.userData.khoi) for (const k in g.attributes) g.attributes[k].onUpload(function () { this.array = null })
  })
}
// ===== nạp trước chương trình vẽ: vật ở gần thì nạp hết, vật ở xa mỗi kiểu vật liệu một đại diện là đủ, khỏi đưa cả làng lên card =====
const DA_NAP = new Set()
const khoaVe = o => [].concat(o.material).map(m => m.isShaderMaterial ? m.uuid : [m.type, m.customProgramCacheKey(), LOAI_ANH.map(k => m[k] ? 1 : 0).join(''), m.side, m.transparent, m.vertexColors, m.alphaTest > 0, m.flatShading, m.toneMapped, m.fog, m.blending, m.sizeAttenuation, JSON.stringify(m.defines || 0)].join()).join('|') + [o.type, o.isInstancedMesh && !!o.instanceColor, o.isBatchedMesh, o.isSkinnedMesh, ...Object.entries(o.geometry.attributes).map(([k, a]) => k + a.itemSize)].join()
export const canNap = o => { if (!CO) return true; const k = khoaVe(o), moi = !DA_NAP.has(k); DA_NAP.add(k); if (moi) return true; for (let p = o; p; p = p.parent) if (!p.visible) return false; return cach(o) < 90 }
