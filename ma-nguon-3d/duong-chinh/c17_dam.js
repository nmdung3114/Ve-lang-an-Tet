// Chợ Viềng: đám đông (đi lại, đứng xem hàng) và dòng xe trên đường đêm. Dùng khuôn người nền của game, nhân bản riêng cho chương rồi bỏ khi ra.
import * as T from 'three'
import * as D from './main.js'
import { mauCua } from './hinh_nguoi.js'
import { ngau } from './c17_xay.js'
const PI = Math.PI, KN = new T.Frustum(), MP = new T.Matrix4(), CAU = new T.Sphere(new T.Vector3(), 1.3), M = new T.Matrix4(), Q = new T.Quaternion(), UP = new T.Vector3(0, 1, 0), P = new T.Vector3(), S = new T.Vector3(), CP = new T.Vector3()
// khuôn dùng: khoác, phao, phao dài, măng tô, bộ đội, bông, gile, len vác đào bỏ, hoodie, da; hai mẫu trẻ con
const DUNG = [0, 1, 2, 3, 4, 5, 13, 14, 16, 18]
const luoi = (g0, m, n, them) => {
  const g = g0.clone(); for (const [t, s] of them) g.setAttribute(t, new T.InstancedBufferAttribute(new Float32Array(n * s).fill(t === 'pha' ? -1 : 1), s).setUsage(T.DynamicDrawUsage))
  const o = new T.InstancedMesh(g, m, n); o.instanceMatrix.setUsage(T.DynamicDrawUsage); o.frustumCulled = false; o.count = 0; o.userData.khongChan = true; return o
}
const NG = [['pha', 1], ['mA', 3], ['mQ', 3]]
const nhinKhung = cam => { cam.updateMatrixWorld(); KN.setFromProjectionMatrix(MP.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)); CP.copy(cam.position) }
const thay = (x, y, z, r) => { CAU.center.set(x, y, z); CAU.radius = r; return KN.intersectsSphere(CAU) }

// đám người. ds: [{x,z,ry,tuyen?:[[x0,z0],[x1,z1]],v,tre}]; người đi có tuyến thì qua lại giữa hai đầu
export const taoDam = (k, ds, { gan = 8, tranGan = 8, xaGon = 380 } = {}) => {
  const G = new T.Group(), R = ngau(97), L = k.LOAI, L2 = DUNG.map(j => ({ j, d: L[j].d, tre: L[j].tre, n: 0 })), lon = L2.filter(l => !l.tre), be = L2.filter(l => l.tre)
  for (const a of ds) { const l = a.tre ? R.lay(be) : R.lay(lon), c = l.d.cao || (a.tre ? [.55, .7] : [.91, .97]); a.l = l; a.n = l.n++; a.c = R.r(c[0], c[1]); a.w = a.tre ? 1 : R.r(.95, 1.08); a.mA = mauCua(R.lay(l.d.A)).toArray(); a.mQ = mauCua(R.lay(l.d.Q)).toArray(); a.p = a.tuyen ? R.r(0, 6) : -1; a.o = 0; a.lac = R.r(0, 9); a.dung = 0; a.an = false; if (a.tuyen) { a.u = R(); a.h = R() < .5 ? 1 : -1 } }
  for (const l of L2) { if (!l.n) continue; l.g = luoi(L[l.j].g, k.mDi, Math.min(l.n, 6), NG); l.x = luoi(L[l.j].x, k.mDi, l.n, NG); G.add(l.g, l.x) }
  const ho = new T.InstancedMesh(nguoiGon(), new T.MeshStandardMaterial({ vertexColors: true, roughness: .9 }), ds.length), MA = new T.Color(); ho.frustumCulled = false; ho.count = 0; ho.userData.khongChan = true; ho.instanceMatrix.setUsage(T.DynamicDrawUsage); G.add(ho)
  // đồ ôm trên tay: cây bọc ni lông, giỏ tre
  const om = []; let t = 0
  const omCay = a => { const o = om[a.om - 1]; if (o && o.m.count < o.n) { P.set(a.x + Math.sin(a.ry) * .27, o.y * a.c, a.z + Math.cos(a.ry) * .27); M.compose(P, Q, S.set(1, 1, 1)); o.m.setMatrixAt(o.m.count++, M) } }
  const buoc = (dt, px, pz) => {
    t += dt; nhinKhung(k.cam); for (const l of L2) if (l.g) l.g.count = l.x.count = 0; for (const o of om) o.m.count = 0; ho.count = 0; let soGan = 0
    for (const a of ds) {
      if (a.tuyen) {
        const [A, B] = a.tuyen, dx = B[0] - A[0], dz = B[1] - A[1], l = Math.hypot(dx, dz), ux = dx / l * a.h, uz = dz / l * a.h
        a.dung -= dt; let v = a.dung > 0 ? 0 : a.v
        // tới gần người chơi thì nép sang bên, quá sát thì đứng lại chờ
        const X = px - a.x, Z = pz - a.z, doc = X * ux + Z * uz, ng = -X * uz + Z * ux; let dich = 0; if (doc > -.6 && doc < 2.4 && Math.abs(ng) < .95) { dich = (ng > 0 ? -1 : 1) * (1.05 - Math.abs(ng)); if (doc > 0 && doc < .8 && Math.abs(ng) < .5) v = 0 }
        a.o += (dich - a.o) * Math.min(1, dt * 2.6); a.o = Math.max(-1.2, Math.min(1.2, a.o))
        a.u += a.h * v * dt / l; if (a.u > 1) { a.u = 1; a.h = -1; a.dung = R.r(.5, 2) } else if (a.u < 0) { a.u = 0; a.h = 1; a.dung = R.r(.5, 2) } else if (R() < dt * .025) a.dung = R.r(1.5, 5)
        // đi bên phải chiều của mình
        const ben = a.ben, le = (ben + a.o * 1) , nx = -uz, nz = ux; a.x += (A[0] + dx * a.u + nx * le - a.x) * Math.min(1, dt * 5); a.z += (A[1] + dz * a.u + nz * le - a.z) * Math.min(1, dt * 5)
        const ry = Math.atan2(ux, uz) + (a.dung > 0 ? .9 * Math.sin(a.lac) : 0); a.ry += Math.atan2(Math.sin(ry - a.ry), Math.cos(ry - a.ry)) * Math.min(1, dt * 4); a.p = v > 0 ? (a.p < 0 ? 0 : a.p) + dt * a.v * 5.4 / a.c : -1
      }
      if (a.an) continue; const X = a.x - CP.x, Z = a.z - CP.z, d = X * X + Z * Z; if (d < .3 || d > 9500 || !thay(a.x, .9, a.z, 1.25)) continue
      if (d > xaGon) { const b = a.p < 0 ? 0 : Math.sin(a.p); Q.setFromAxisAngle(UP, a.ry + b * .12); M.compose(P.set(a.x, .01 + Math.abs(b) * .03, a.z), Q, S.set(a.c * a.w, a.c, a.c * a.w)); ho.setColorAt(ho.count, MA.setRGB(a.mA[0], a.mA[1], a.mA[2])); ho.setMatrixAt(ho.count++, M); if (a.om && d < 1600) omCay(a); continue }
      const l = a.l, g = d < gan * gan && soGan < tranGan && l.g.count < 6; if (g) soGan++; const m = g ? l.g : l.x, i = m.count++, e = m.geometry.attributes
      Q.setFromAxisAngle(UP, a.ry + (a.tuyen ? 0 : .13 * Math.sin(t * .6 + a.lac))); M.compose(P.set(a.x, .01, a.z), Q, S.set(a.c * a.w, a.c, a.c * a.w)); m.setMatrixAt(i, M); e.pha.setX(i, a.p < 0 ? -1 : a.p % (2 * PI)); e.mA.setXYZ(i, ...a.mA); e.mQ.setXYZ(i, ...a.mQ)
      if (a.om) omCay(a)
    }
    for (const l of L2) { if (!l.g) continue; for (const m of [l.g, l.x]) { m.visible = m.count > 0; if (!m.count) continue; m.instanceMatrix.needsUpdate = true; const e = m.geometry.attributes; e.pha.needsUpdate = e.mA.needsUpdate = e.mQ.needsUpdate = true } }
    ho.visible = ho.count > 0; ho.instanceMatrix.needsUpdate = true; if (ho.instanceColor) ho.instanceColor.needsUpdate = true
    for (const o of om) { o.m.visible = o.m.count > 0; o.m.instanceMatrix.needsUpdate = true }
  }
  return { G, ds, buoc, themOm(g, m, n, y) { const o = new T.InstancedMesh(g, m, n); o.frustumCulled = false; o.count = 0; o.userData.khongChan = true; om.push({ m: o, n, y }); G.add(o) }, bo() { G.traverse(o => { if (o.isInstancedMesh) { o.geometry.dispose(); o.dispose() } }); ho.material.dispose(); G.traverse(() => { }) } }
}

// người rất gọn cho chỗ xa: thân, chân, đầu tóc; màu áo theo từng người
const nguoiGon = () => { const L = [], o = (g, c) => { g = g.toNonIndexed(); g.deleteAttribute('uv'); const n = g.attributes.position.count, a = new Float32Array(n * 3), q = new T.Color(c); for (let i = 0; i < n; i++) a.set([q.r, q.g, q.b], i * 3); g.setAttribute('color', new T.BufferAttribute(a, 3)); L.push(g) }
  o(new T.CylinderGeometry(.2, .17, .62, 6, 1).scale(1, 1, .68).translate(0, 1.13, 0), '#fff'); for (const s of [-1, 1]) { o(new T.CylinderGeometry(.085, .06, .84, 4, 1, true).translate(s * .09, .42, 0), '#2b3040'); o(new T.CylinderGeometry(.055, .045, .58, 4, 1, true).rotateZ(s * .1).translate(s * .25, 1.1, 0), '#e8e8e8') } o(new T.SphereGeometry(.11, 6, 5).translate(0, 1.56, .015), '#d6a27c'); o(new T.SphereGeometry(.125, 6, 4, 0, 6.3, 0, 1.6).translate(0, 1.59, -.02), '#1c1815'); return D.mergeGeometries(L) }
// xe máy gọn: hai bánh, thân, người lái đội mũ. nguoi=false là xe dựng trong bãi
export const xeGon = (nguoi = true) => {
  const L = [], o = (g, c) => { g = g.index ? g.toNonIndexed() : g; g.deleteAttribute('uv'); const n = g.attributes.position.count, a = new Float32Array(n * 3), q = new T.Color(c); for (let i = 0; i < n; i++) { a[i * 3] = q.r; a[i * 3 + 1] = q.g; a[i * 3 + 2] = q.b } g.setAttribute('color', new T.BufferAttribute(a, 3)); L.push(g) }
  const banh = z => o(new T.CylinderGeometry(.29, .29, .08, 10, 1).rotateZ(PI / 2).translate(0, .29, z), '#17181a'), ong = (a, b, r, c, n = 5) => { const A = new T.Vector3(...a), B = new T.Vector3(...b).sub(A), l = B.length(); o(new T.CylinderGeometry(r * .9, r, l, n, 1, true).translate(0, l / 2, 0).applyQuaternion(new T.Quaternion().setFromUnitVectors(UP, B.normalize())).translate(A.x, A.y, A.z), c) }
  banh(.6); banh(-.6); o(new T.BoxGeometry(.24, .3, .72).translate(0, .6, -.28), '#fff'); o(new T.BoxGeometry(.26, .1, .74).translate(0, .8, -.28), '#1c1d20'); o(new T.BoxGeometry(.3, .52, .16).rotateX(-.35).translate(0, .66, .42), '#fff'); ong([0, .3, .6], [0, 1, .4], .04, '#6a6f74'); ong([-.33, 1.02, .38], [.33, 1.02, .38], .022, '#2a2c30'); o(new T.BoxGeometry(.1, .07, .05).translate(0, .78, -.66), '#c01810'); o(new T.BoxGeometry(.16, .13, .06).translate(0, .93, .49), '#e8e4d0')
  if (nguoi) { o(new T.CapsuleGeometry(.17, .34, 2, 7).translate(0, 1.16, -.17), '#8a93a8'); o(new T.SphereGeometry(.145, 8, 6).translate(0, 1.56, -.12), '#d8dce0'); o(new T.SphereGeometry(.1, 6, 5).translate(0, 1.5, -.05), '#d6a27c'); for (const s of [-1, 1]) { ong([s * .2, 1.3, -.15], [s * .27, 1.06, .16], .05, '#8a93a8'); ong([s * .27, 1.06, .16], [s * .3, 1.03, .36], .045, '#8a93a8'); ong([s * .1, .86, -.15], [s * .16, .74, .22], .075, '#2b3142'); ong([s * .16, .74, .22], [s * .15, .34, .1], .06, '#2b3142') } }
  return D.mergeGeometries(L)
}
const MAUX = ['#b3242a', '#23262b', '#2c4a86', '#d8d8d4', '#8a2f3a', '#3a5a48', '#6a6f78']
export const mauXe = R => new T.Color(R.lay(MAUX))

// dòng xe trên đường. duong: {dai, tai(l)}; chieu 1: cùng chiều mình
export const taoDongXe = (k, so) => {
  let duong = null; const G = new T.Group(), R = ngau(53), mX = new T.MeshStandardMaterial({ vertexColors: true, roughness: .7 }), xa = new T.InstancedMesh(xeGon(), mX, so), gan = [20, 21, 22, 23].map(j => { const o = new T.InstancedMesh(k.LOAI[j].g.clone(), new T.MeshStandardMaterial({ vertexColors: true, roughness: .6, side: 2 }), 2); o.frustumCulled = false; o.userData.khongChan = true; G.add(o); return o })
  xa.frustumCulled = false; xa.userData.khongChan = true; G.add(xa); const ds = Array.from({ length: so }, (_, i) => ({ l: -999, r: 0, r0: 0, v: 0, v0: 6, h: 1, j: i % 4, mau: mauXe(R), nep: 0 })); let mat = () => 1, H = 1, cham = false
  const T_ = { chieu: 1 }; ds[0].ban = true; ds[0].mau = new T.Color('#2c4a86') // xe đầu là bạn đi cùng, luôn chạy trước một quãng
  // xếp lại quanh vị trí l của mình trên đường d; f(l): phần xe có mặt 0..1; gan: tới gần cuối đường thì đi chậm dần
  const xep = (d, l0, f, gan) => { duong = d; mat = f; cham = gan; ds.forEach((a, i) => { a.h = i && i % 4 === 3 ? -1 : 1; tha(a, l0, R.r(-30, 130)); if (a.ban) { a.l = l0 + 8; a.r = a.r0 = Math.min(1.4, d.rong[1] - .4); a.v = 0; a.an = false } }) }
  const tha = (a, l0, xa) => { a.l = l0 + H * xa; a.r0 = a.r = R.r(.7, 3.2); a.v0 = R.r(5.4, 8.6); a.v = a.v0; a.nep = 0; a.an = R() > mat(a.l) }
  const buoc = (dt, ll, lr, lv, coi) => {
    nhinKhung(k.cam); let n = 0; for (const o of gan) o.count = 0
    for (const a of ds) {
      if (a.ban) { const c = a.l - ll, vm = lv < .3 && c > 7 ? 0 : Math.max(0, Math.min(12.5, lv + (10 - c) * .7)); a.v += Math.max(-7 * dt, Math.min(5 * dt, vm - a.v)); a.l = Math.min(duong.dai - .5, a.l + a.v * dt) } else {
      const tr = (a.l - ll) * H; if (tr > 145 || tr < -45) { tha(a, ll, a.h === H ? (tr > 145 ? -R.r(25, 40) : R.r(90, 140)) : R.r(100, 140)); if (tr > 145 && a.h === H) a.v0 = Math.max(a.v0, lv + 1) }
      if (a.l < 2 || a.l > duong.dai - 2) { a.an = true }
      // càng gần chợ càng chậm; giữ khoảng với xe trước
      let vm = a.v0 * (cham && a.h === H ? Math.max(.38, Math.min(1, (duong.dai - a.l) / 170)) : 1); for (const b of ds) if (b !== a && !b.an && b.h === a.h && Math.abs(b.r - a.r) < .85) { const c = (b.l - a.l) * a.h; if (c > 0 && c < 8) vm = Math.min(vm, Math.max(.4, b.v + (c - 3.2) * .9)) }
      if (a.h === H) { const c = (ll - a.l) * a.h; if (c > 0 && c < 7 && Math.abs(lr - a.r) < .9) vm = Math.min(vm, Math.max(0, lv + (c - 3.4))); if (coi && -c > 0 && -c < 16 && Math.abs(lr - a.r) < 1.3) a.nep = 2.6 }
      a.nep -= dt; a.v += Math.max(-7 * dt, Math.min(2.6 * dt, vm - a.v)); a.l += a.h * a.v * dt; const rd = a.nep > 0 ? 3.35 : a.r0; const dr = Math.max(-1.1 * dt, Math.min(1.1 * dt, rd - a.r)); a.r += dr }
      if (a.an) continue; const q = duong.tai(a.l), w = q.w + (a.h > 0 ? 0 : PI), x = q.x + Math.cos(w) * a.r, z = q.z - Math.sin(w) * a.r; a.x = x; a.z = z; a.w = w
      const X = x - CP.x, Z = z - CP.z, d = X * X + Z * Z; if (!thay(x, .9, z, 1.4)) continue
      Q.setFromAxisAngle(UP, w + PI); M.compose(P.set(x, .02, z), Q, S.set(1, 1, 1)); const o = gan[a.j]; if (d < 190 && o.count < 2) o.setMatrixAt(o.count++, M); else { xa.setColorAt(n, a.mau); xa.setMatrixAt(n++, M) }
    }
    xa.count = n; xa.visible = n > 0; xa.instanceMatrix.needsUpdate = true; if (xa.instanceColor) xa.instanceColor.needsUpdate = true; for (const o of gan) { o.visible = o.count > 0; o.instanceMatrix.needsUpdate = true }
  }
  return Object.assign(T_, { G, ds, xep, buoc, bo() { for (const o of [xa, ...gan]) { o.geometry.dispose(); o.material.dispose(); o.dispose() } } })
}
