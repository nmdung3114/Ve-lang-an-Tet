// Hàng bóng bay, pháo bông que ở bờ hồ: tự bơm bóng, cầm bóng đi dạo, thả bay; đốt pháo bông vẽ vệt sáng. Hình bóng, giá: tự đặt.
import * as D from './main.js'
import * as H from './hang_hinh.js'
import { CAM, themDo, dungDo } from './do_cam.js'
import { them, bot, dem, VE } from './kho_do.js'
import { VONG, MOI_KHUNG, NV } from './dang_ky.js'
import { taoHat } from './hat_mem.js'
import { nay, ra, chon } from './hang_man.js'
import { kep, dungKhoi, mMin } from './c3_chung.js'
import { conNua } from './hang_choi.js'
import './hang_ve.js'
const { T, PI, V } = D, KHOA = 'lang-gao-bong-hinh', em = u => u * u * (3 - 2 * u), MA_KHO = ma => 'bong-' + ma
let hinhNay = 'tho'; try { const c = localStorage.getItem(KHOA); if (H.BONG.some(b => b.ma === c)) hinhNay = c } catch (e) { /* máy chặn lưu: dùng bóng thỏ */ }
const datHinh = ma => { hinhNay = ma; try { localStorage.setItem(KHOA, ma) } catch (e) { /* chỉ nhớ trong lượt chơi */ } }
// lưới một quả bóng, gốc ở nút buộc
const luoiBong = (ma, n = 14) => { const q = new H.KH(); if (ma === 'den') { q.sang(.16, 0, () => H.quaBong(q, ma, { n, c: '#cfdcea' })); q.sang(2.4, .5, () => { for (let i = 0; i < 16; i++) { const a = i * 2.4, y = -.11 + i * .0145, r = .147 * Math.sqrt(Math.max(.05, 1 - (y / .152) ** 2)); q.o(r * Math.cos(a), .17 + y, r * Math.sin(a), .0125, ['#ff3a2a', '#ffb81a', '#2ac25a', '#2a7aff'][i % 4], [1, 1, 1], 5) } }) } else q.sang(.22, 0, () => H.quaBong(q, ma, { n })); return q.luoi(H.mHang, false) }
// chùm bóng ở cọc: gộp một lưới, đung đưa cả chùm
export const khomBong = () => {
  const q = new H.KH(), G = new T.Group(), L = ['tho', 'den', 'ca', 'sao', 'den', 'tho', 'sao', 'ca', 'den']
  L.forEach((ma, i) => { const a = i * 2.4, r = .1 + .085 * Math.sqrt(i), x = r * Math.cos(a) * 1.25, z = r * Math.sin(a) * 1.25, y = .62 - .07 * i + (i % 2) * .1, n = q.g.length; q.sang(.3, 0, () => H.quaBong(q, ma, { n: 9, c: ['#7fc4f2', '#f2c23a', '#9ad27a'][i % 3] })); const M = new T.Matrix4().makeRotationFromEuler(new T.Euler(z * .5, a * .3, -x * .5)).setPosition(x, y, z); for (let j = n; j < q.g.length; j++) q.g[j].applyMatrix4(M); q.ong([0, 0, 0], [x, y + .01, z], .0022, .0022, '#e9e4d8', 3) })
  const m = q.luoi(); G.add(m); G.dua = t => { G.rotation.z = .05 * Math.sin(t * .8) + .025 * Math.sin(t * 1.9); G.rotation.x = .04 * Math.sin(t * .67 + 1) }; return G
}

// ===== bóng cầm tay: kéo theo tay, đu theo gió =====
const dungBongTay = () => {
  const n = new T.Group(), b = luoiBong(hinhNay), O = V(0, .72, 0), O3 = O.clone(), O1 = V(.04, .3, .34), v = V(0, 0, 0), p = V(0, 0, 0), w = V(0, 0, 0), cu = V(0, 0, 0), q = new T.Quaternion(), d = V(0, 0, 0), g = V(0, 0, 0); let co = false
  b.position.copy(O); n.add(b); n.bong = b; const dg = new T.BufferGeometry(); dg.setAttribute('position', new T.BufferAttribute(new Float32Array(3 * 20), 3)); const day = new T.LineSegments(dg, new T.LineBasicMaterial({ color: '#efe9dc', transparent: true, opacity: .85 })); day.frustumCulled = false; n.add(day); const A = dg.attributes.position
  n.buoc = (dt, e) => {
    n.getWorldPosition(w); if (!co) { cu.copy(w); co = true } d.copy(w).sub(cu).multiplyScalar(1 / Math.max(dt, .008)); cu.copy(w); if (d.length() > 20) d.set(0, 0, 0)
    n.getWorldQuaternion(q).invert(); g.copy(e.gio).multiplyScalar(.2).addScaledVector(d, -.085); g.y = 0; g.applyQuaternion(q); g.x += .035 * Math.sin(e.t * 1.2); g.z += .035 * Math.sin(e.t * .93 + 1)
    v.addScaledVector(g.sub(p), dt * 15).multiplyScalar(Math.exp(-2.1 * dt)); p.addScaledVector(v, dt).clampLength(0, .46); O.lerp(e.goc === 1 ? O1 : O3, 1 - Math.exp(-6 * dt)); b.position.copy(O).add(p); b.position.y -= p.lengthSq() * .6; b.rotation.set(p.z * .9, .5 * Math.sin(e.t * .5), -p.x * .9)
    const c = b.position; let k = 0; for (let j = 0; j < 10; j++) for (const u of [j / 10, (j + 1) / 10]) { const h = u * u * (1.6 - .6 * u); A.setXYZ(k++, c.x * h, (c.y + .005) * u - .025 * Math.sin(u * PI), c.z * h) } A.needsUpdate = true
  }
  return n
}
themDo('bong_hinh', { ten: 'Bóng hình', ba: [-.19, .16, .26], mot: [-.2, -.2, .52], nam: .95, xoay: [0, 0, 0], xoay1: [0, 0, 0] }, dungBongTay)

// ===== vệt sáng theo đầu pháo: dải mỏng quay về máy quay, để trong toạ độ của cha =====
const taoVet = (N, rong, mau, doi) => {
  const P = new Float32Array(N * 6), K = new Float32Array(N * 6), U = new Float32Array(N * 4), ix = []; for (let i = 0; i < N - 1; i++) ix.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 2, i * 2 + 1, i * 2 + 3)
  const g = new T.BufferGeometry(), at = (t, a, n) => { const q = new T.BufferAttribute(a, n).setUsage(T.DynamicDrawUsage); g.setAttribute(t, q); return q }, a = at('position', P, 3), b = at('ke', K, 3), c = at('sv', U, 2); g.setIndex(ix)
  const m = new T.Mesh(g, new T.ShaderMaterial({ transparent: true, depthWrite: false, side: 2, blending: T.AdditiveBlending, uniforms: { mau: { value: new T.Color(mau) }, r: { value: rong } }, vertexShader: 'attribute vec3 ke;attribute vec2 sv;uniform float r;varying vec2 v;void main(){vec4 p=modelViewMatrix*vec4(position,1.),q=modelViewMatrix*vec4(ke,1.);vec2 d=q.xy/q.z-p.xy/p.z;float l=length(d);vec2 n=l>1e-6?vec2(-d.y,d.x)/l:vec2(0.);p.xy+=n*r*sv.x*(.35+.65*sv.y);v=sv;gl_Position=projectionMatrix*p;}', fragmentShader: 'uniform vec3 mau;varying vec2 v;void main(){float a=1.-abs(v.x);gl_FragColor=vec4((mau*a*a+vec3(1.,.95,.8)*pow(a,6.)*1.2)*v.y,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' }))
  m.frustumCulled = false; m.renderOrder = 8; m.userData.khongChan = true; const L = []; g.setDrawRange(0, 0)
  // p = null: nhấc tay, vệt đứt đoạn
  m.keo = (dt, p, buoc = .008) => {
    for (const x of L) x.t += dt; while (L.length && L[0].t > doi) L.shift()
    if (p) { const e = L[L.length - 1]; if (!e || e.dut || e.p.distanceTo(p) > buoc) { if (L.length >= N - 2) L.shift(); L.push({ p: p.clone(), t: 0, dut: 0 }) } } else if (L.length) L[L.length - 1].dut = 1
    const n = L.length; for (let i = 0; i < n; i++) { const x = L[i], cuoi = i === n - 1 || x.dut, k = cuoi ? (i && !L[i - 1].dut ? L[i - 1] : x) : L[i + 1], s = cuoi || i && L[i - 1].dut ? 0 : Math.pow(1 - x.t / doi, 1.3), dau = cuoi ? -1 : 1; for (let j = 0; j < 2; j++) { const o = (i * 2 + j) * 3; P[o] = x.p.x; P[o + 1] = x.p.y; P[o + 2] = x.p.z; K[o] = k.p.x; K[o + 1] = k.p.y; K[o + 2] = k.p.z; U[(i * 2 + j) * 2] = (j ? 1 : -1) * dau; U[(i * 2 + j) * 2 + 1] = i === n - 1 && p ? 1 : s } }
    g.setDrawRange(0, Math.max(0, n - 1) * 6); a.needsUpdate = b.needsUpdate = c.needsUpdate = true
  }
  m.xoa = () => { L.length = 0; g.setDrawRange(0, 0) }; return m
}
// que cầm đi dạo: cháy một lượt rồi tự hết
themDo('phao_que', { ...CAM.phao_bong, ten: 'Pháo bông que' }, () => {
  const n = dungDo('phao_bong'), cu = n.buoc, v = taoVet(90, .02, new T.Color(2.6, 1.3, .4), .85), p = V(0, 0, 0); v.updateMatrixWorld = v.updateWorldMatrix = () => {}; n.add(v); let tat = 0
  n.buoc = (dt, e) => { if (n.con > .015) { cu(dt, e); v.keo(dt, n.localToWorld(p.copy(n.dau)), .012); return } n.con = 0; tat += dt; cu(0, { ...e, so: 0 }); v.keo(dt, null); if (tat > 1.1) hetQue = 1 }; return n
})
let hetQue = 0

// ===== bóng thả bay =====
const BAY = []
const thaBong = (p, ma = hinhNay) => { const b = luoiBong(ma); b.position.copy(p); D.sc.add(b); BAY.push({ b, t: 0, l: Math.random() * 9 }) }
export const thaBongTay = () => { const n = NV.v && NV.v.dangCam() === 'bong_hinh' && NV.v.doDang(); if (!n) return false; const p = n.bong.getWorldPosition(V(0, 0, 0)); NV.v.cam(null); bot(MA_KHO(hinhNay)); thaBong(p); const l = H.BONG.find(b => dem(MA_KHO(b.ma)) > 0); if (l && !dem(MA_KHO(hinhNay))) datHinh(l.ma); return true }
const coBong = () => H.BONG.filter(b => dem(MA_KHO(b.ma)) > 0), veQue = VE['phao-bong-que'], cam = () => NV.v && NV.v.dangCam(), noi = (c, t) => { const k = c && c.k || window.LANG.KB.k; k.noi(t, 3); henXoa = 3.1; loiMinh = t }
let henXoa = 0, loiMinh = '', nho = null
const hinhBong = (g, w) => VE[MA_KHO(hinhNay)] && VE[MA_KHO(hinhNay)](g, w)
for (const b of H.BONG) VONG.push({ ma: 'bong_' + b.ma, ten: 'Bóng ' + b.ten.replace('Bóng ', '').toLowerCase(), nhom: 'cam', an: () => dem(MA_KHO(b.ma)) < 1, co: () => !!NV.v, hinh: (g, w) => VE[MA_KHO(b.ma)](g, w), lam: () => { const dang = cam() === 'bong_hinh' && hinhNay === b.ma; NV.v.cam(null); if (!dang) { datHinh(b.ma); NV.v.cam('bong_hinh') } } })
VONG.push(
  { ma: 'phao_que', ten: 'Đốt pháo bông', nhom: 'cam', an: () => dem('phao-bong-que') < 1, co: () => !!NV.v, hinh: (g, w) => veQue(g, w), lam: c => { if (cam() === 'phao_que') { NV.v.cam(null); return } if (bot('phao-bong-que')) { NV.v.cam(null); NV.v.cam('phao_que'); noi(c, 'Còn ' + dem('phao-bong-que') + ' que trong túi') } } },
  { ma: 'tha_bong', ten: 'Thả bóng bay', nhom: 'lam', an: () => cam() !== 'bong_hinh', co: () => true, hinh: hinhBong, lam: c => { if (thaBongTay()) noi(c, 'Bóng bay cao dần, bé tí rồi') } })
MOI_KHUNG.push((dt, c) => {
  H.uDem.value = c.dem ? 1 : 0
  if (henXoa > 0 && (henXoa -= dt) <= 0 && document.getElementById('loi').textContent === loiMinh) c.k.noi('')
  if (hetQue) { hetQue = 0; if (cam() === 'phao_que') NV.v.cam(null) }
  // lên xe thì cất, xuống xe cầm lại bóng
  const xe = document.body.classList.contains('dixe'), m = cam(); if (xe && (m === 'bong_hinh' || m === 'phao_que')) { nho = m === 'bong_hinh' ? m : null; NV.v.cam(null) } else if (!xe && nho) { if (NV.v && !m && coBong().length) NV.v.cam(nho); nho = null }
  // máy nhớ đang cầm mà trong tủ hết bóng thì buông tay
  if (m === 'bong_hinh' && !dem(MA_KHO(hinhNay))) { const l = coBong()[0]; NV.v.cam(null); if (l) datHinh(l.ma) }
  for (const x of [...BAY]) { x.t += dt; const u = Math.min(1, x.t / 1.5); x.b.position.y += dt * (.5 + 1.1 * u); x.b.position.x += dt * (.35 * u + .25 * Math.sin(x.t * .7 + x.l)); x.b.position.z += dt * (.2 * u + .2 * Math.cos(x.t * .5 + x.l)); x.b.rotation.set(.12 * Math.sin(x.t * 1.4), x.t * .4, .12 * Math.cos(x.t * 1.2)); if (x.t > 26) { BAY.splice(BAY.indexOf(x), 1); x.b.removeFromParent(); x.b.geometry.dispose() } }
})

// ===== bơm một quả: trả true khi buông đúng tầm =====
function* bom(m, ma) {
  const { nut, kt } = m, VOI = [0, .985, .03]
  while (true) {
    let v = 0, giu = false, xong = false, am = 0, no = false; const b = luoiBong(ma); m.them(b, ...VOI); b.scale.setScalar(.2)
    nut.nut('Giữ để bơm', x => { giu = x; if (!x && v > .55) xong = true })
    m.khung = dt => { if (giu && !no) { v += dt * .34; if ((am += dt) > .16) { am = 0; kt.xi(1800 + 1500 * v, 1.4, .2, .16, 0, 2100 + 1500 * v) } } if (v > 1.06 && !no) { no = true; b.visible = false; kt.xi(1800, .4, .16, .8, 0, 300); kt.keng(160, .3, .12, 0, 'triangle'); if (navigator.vibrate) navigator.vibrate(60); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.28; h_bay.push({ m: m.them(manh(), 0, 1.15, .03), v: V(1.3 * Math.cos(a), 1.2 + ra(-.6, .8), 1.3 * Math.sin(a)), t: 0 }) } nut.don() }
      const s = .2 + .9 * Math.pow(kep(v, 0, 1.08), .7), r = v > .92 ? .012 * Math.sin(m.t * 60) : 0; b.scale.set(s + r, s * (1 + .12 * (1 - v)), s - r); b.rotation.z = giu ? .04 * Math.sin(m.t * 23) : .02 * Math.sin(m.t * 2); if (!no) nut.thuoc(v, .7, .92, .98, v < .7 ? 'Còn lép' : v > .92 ? 'Căng lắm rồi' : 'Vừa tròn')
      for (const x of [...h_bay]) { x.t += dt; x.v.y -= 5 * dt; x.m.position.addScaledVector(x.v, dt); x.m.rotation.x += 9 * dt; if (x.t > .9) { m.bo(x.m); h_bay.splice(h_bay.indexOf(x), 1) } } }
    const h_bay = []; let t = 0; yield dt => no || xong || (t += dt) > 60; if (no) { yield 1; m.khung = null; m.bo(b); yield* m.cau(chon(['Đoàng! Giật cả mình. Chú lấy quả khác, không tính tiền.', 'Nổ to như pháo Tết! Làm lại nhé.'])); continue }
    nut.don(); m.khung = null; kt.xi(1200, 2, .16, .1); yield .25; return { b, v }
  }
}
const manh = () => dungKhoi(q => q.hop(.03, .02, .003, 0, 0, 0, chon(['#f58ab0', '#ffc62a', '#e33a26', '#7fc4f2'])), mMin, false)

// ===== đốt pháo bông, ngón tay vẽ vệt sáng =====
function* veSang(m) {
  const { k, h, nut, kt } = m, que = m.them(dungKhoi(q => { q.ong([0, -.26, 0], [0, -.09, 0], .0012, .0012, '#a9acb0', 4); q.ong([0, -.1, 0], [0, 0, 0], .0026, .0026, '#5b5f66', 5) }, mMin, false)), vet = m.them(taoVet(420, .02, new T.Color(2.8, 1.35, .4), 7)), nhom = m.them(new T.Group()), tia = taoHat({ cha: nhom, so: 200, sang: true }), dich = V(0, 0, 0), dau = V(0, 0, 0), den = k.den[h.den.length]
  let con = 1, le = 0, am = 0, tat = false, xong = false, dangVe = false; m.may([.1, 1.52, 1.9], [-.1, 1.62, -.6], .8); yield .7
  const tren = (x, y) => { const a = V(x / innerWidth * 2 - 1, 1 - y / innerHeight * 2, .5).unproject(k.cam).sub(k.cam.position).normalize(), f = k.cam.getWorldDirection(V(0, 0, 0)); return h.G.worldToLocal(k.cam.position.clone().addScaledVector(a, .95 / a.dot(f))) }
  dich.copy(tren(innerWidth * .55, innerHeight * .5)); dau.copy(dich); m.ke('Xì... Kéo ngón tay trên màn hình mà vẽ.', 4); kt.xi(3000, .8, .8, .3)
  m.ngon = { xuong: e => { dich.copy(tren(e.x, e.y)); dangVe = false }, keo: e => { dich.copy(tren(e.x, e.y)) } }; nut.phu('Xong', () => { tat = true })
  m.khung = dt => {
    con -= dt / 32; const l = dau.distanceTo(dich); dau.lerp(dich, 1 - Math.exp(-22 * dt)); if (m.tay && !dangVe && l < .05) dangVe = true; if (!m.tay) dangVe = false
    const hay = con > 0; vet.keo(dt, hay && dangVe ? dau : null, .006); que.position.copy(dau); const hai = dau.clone().add(m.HC(.05, -.24, .1)); que.quaternion.setFromUnitVectors(V(0, 1, 0), dau.clone().sub(hai).normalize()); m.cam(null, hai)
    if (hay) { le += dt * 230; while (le > 1) { le--; const a = Math.random() * 6.28, b = Math.acos(2 * Math.random() - 1), s = .3 + Math.random() * 1.1; tia.them({ p: dau, v: V(Math.sin(b) * Math.cos(a), Math.cos(b) + .1, Math.sin(b) * Math.sin(a)).multiplyScalar(s), r0: .012 + Math.random() * .014, r1: .003, doi: .14 + Math.random() * .3, mau: Math.random() < .3 ? new T.Color(2.4, 2.2, 1.9) : new T.Color(2.4, 1.35, .45), a: 1, can: 3.4, noi: -2.4, gio: 0 }) } if (Math.random() < dt * 22) tia.them({ p: dau, r0: .1, r1: .13, doi: .09, mau: new T.Color(1.4, .85, .4), a: .6, noi: 0 }); if ((am += dt) > .11) { am = 0; kt.xi(ra(4500, 8000), .9, .16, .05) } }
    tia.buoc(dt, null); if (den && k.laDem()) { den.userData.giu = 1; den.color.set('#ffb469'); den.position.copy(h.G.localToWorld(dau.clone())); den.intensity = hay ? 2 + 1.3 * Math.random() : 0; den.distance = 6 }
    if (!xong) k.thanh(Math.max(0, con), 'Que pháo')
  }
  yield () => tat || con < -.05
  xong = true; m.ngon = null; nut.don(); k.thanh(null); con = Math.min(con, 0); yield .9; m.khung = null; if (den) { den.userData.giu = 0; den.intensity = 0 } tia.don(); m.bo(nhom); m.bo(vet); m.bo(que); m.cam(null, null); m.may(...h.may, .8)
}

// ===== hàng của chú Lượng =====
export function* choiBong(m) {
  const { K, h, kt } = m; let dau = true
  while (true) {
    const t = nay().tien, L = [], g = [], het = t < 5; h.lam = 'choi'; h.ban.tay(0, -.2, .12, .32).tay(1, .2, .12, .32)
    if (dau) yield* m.cau(het ? 'Hết xu rồi hả? Bơm hộ chú ba quả, chú trả công cho.' : chon(['Bóng thỏ, cá chép, ngôi sao, bóng đèn, thích quả nào tự bơm lấy.', 'Pháo bông que chú còn mấy gói. Cầm mà vẽ chữ lên trời.'])); dau = false
    if (t >= 10) { L.push({ nhan: 'Bơm một quả bóng', phu: '10 xu' }); g.push('bong') } if (t >= 5) { L.push({ nhan: 'Gói năm que pháo bông', phu: '5 xu' }); g.push('phao') }
    if (dem('phao-bong-que')) { L.push({ nhan: 'Đốt một que ở đây', phu: 'còn ' + dem('phao-bong-que') }); g.push('dot') } else if (het) { L.push({ nhan: 'Xin chú một que', phu: 'được mời' }); g.push('xin') }
    if (t < 10 || h.cong < 2 && L.length < 3) { L.push({ nhan: 'Bơm hộ ba quả', phu: 'được 10 xu' }); g.push('phu') } L.push({ nhan: 'Đi dạo tiếp' }); g.push('thoi')
    const c = g[yield* K.hoi('Ví còn ' + t + ' xu', L)]; if (c === 'thoi') break
    if (c === 'phao') { m.tra(5); m.hoan = 0; them({ ma: 'phao-bong-que', ten: 'Pháo bông que', noi: 'Hàng chú Lượng', hinh: 'phao-bong-que', so: 5 }); yield* m.cau(m.k.laDem() ? 'Năm que của cháu. Cầm xa người ra một tí nhé.' : 'Năm que của cháu. Để tối đốt mới đẹp.'); continue }
    if (c === 'dot' || c === 'xin') { if (c === 'dot') bot('phao-bong-que'); yield* veSang(m); yield* m.cau(chon(['Vẽ khéo đấy! Sáng cả góc hồ.', 'Hồi bé chú toàn vẽ tên mình.'])); continue }
    if (c === 'phu') {
      m.may([.1, 1.42, 1.02], [0, 1.12, -.1], .8); m.ke('Giữ để bơm, vừa tròn thì buông tay.', 3.5)
      for (let i = 0; i < 3; i++) { m.nut.dem([['Quả', i + 1 + ' trên 3']]); const { b } = yield* bom(m, H.BONG[(i + h.cong) % 4].ma), a = b.position.clone(), s = b.scale.x; yield* K.di(.6, u => { const e = em(u); b.position.set(a.x - .95 * e, a.y + .75 * e, a.z - .38 * e); b.scale.setScalar(s + (.9 - s) * e) }); m.bo(b) }
      m.nut.don(); m.thuong(10); yield* m.cau('Chùm bóng đầy hẳn lên. Mười xu của cháu!'); m.may(...h.may, .8); continue
    }
    const i = yield* K.hoi('Bơm quả nào?', H.BONG.map(b => ({ nhan: b.ten }))), ma = H.BONG[i].ma; m.tra(10); m.may([.1, 1.42, 1.02], [0, 1.12, -.1], .8); m.ke('Giữ để bơm, vừa tròn thì buông tay.', 3.5)
    const { b, v } = yield* bom(m, ma); yield* m.cau(v > .7 && v < .92 ? 'Tròn căng, buộc nút là đẹp!' : v >= .92 ? 'Suýt nổ! Căng thế này bay cao lắm.' : 'Hơi lép mà bay vẫn tốt.')
    // buộc dây, đưa bóng cho mình cầm
    const a = b.position.clone(), s = b.scale.x, day = m.them(new T.Line(new T.BufferGeometry().setFromPoints([V(0, 0, 0), V(0, 1, 0)]), new T.LineBasicMaterial({ color: '#efe9dc' }))); m.may(...h.may, .8); kt.xi(1500, 2, .2, .08); let u = 0; const h1 = V(0, 0, 0)
    m.khung = dt => { u = Math.min(1, u + dt * .9); const e = em(u); h1.copy(m.TC(.16, -.2, -.45)); const p = m.TC(.12 + .02 * Math.sin(m.t * 1.3), .1 + .012 * Math.sin(m.t * 1.8), -.75); b.position.lerpVectors(a, p, e); b.scale.setScalar(s + (.82 - s) * e); b.rotation.z = .08 * Math.sin(m.t * 1.4); const P = day.geometry.attributes.position; P.setXYZ(0, h1.x, h1.y + .03, h1.z); P.setXYZ(1, b.position.x, b.position.y, b.position.z); P.needsUpdate = true; day.geometry.boundingSphere = null; day.visible = u > .5; m.cam(null, u > .5 ? h1 : null) }
    them({ ma: MA_KHO(ma), ten: H.BONG[i].ten, noi: 'Hàng chú Lượng', hinh: MA_KHO(ma) }); datHinh(ma); m.hoan = 0; yield 1; yield* m.cau('Cầm chắc dây nhé, tuột tay là nó lên trời đấy!'); m.khung = null; m.bo(day); m.bo(b); m.cam(null, null)
    if (NV.v) { NV.v.cam(null); NV.v.cam('bong_hinh') }
    if (!(yield* conNua(m, 'Xem thứ khác'))) break
  }
  m.noi('Ra bờ hồ mà chơi, gió mát lắm!', 1.6); yield .9; m.ra()
}
export const thuBong = { thaBongTay, BAY, get hinh() { return hinhNay } }
