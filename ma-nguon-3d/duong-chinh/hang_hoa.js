// Hoa đăng ở ao trước Đám Hát: chọn màu, viết điều ước (chỉ nhớ trong máy), châm nến, thả xuống ao rồi đứng ngắm đèn trôi.
// Làng không có tục thả hoa đăng ở ao này: tài liệu của dự án chỉ nói hoa đăng bày quanh tháp ở chùa Gạo sau giao thừa. Phần thả ao thêm theo ý người dùng.
import * as D from './main.js'
import * as H from './hang_hinh.js'
import { them } from './kho_do.js'
import { moUoc } from './c11_phu.js'
import { taoQuang, dungKhoi, mMin, kep } from './c3_chung.js'
import { ra, chon } from './hang_man.js'
import { hoiMua, conNua } from './hang_choi.js'
const { T, PI, V, pt, at } = D, WY = D.WY ?? -1.05, em = u => u * u * (3 - 2 * u), KHOA = 'lang-gao-hoa-dang', N = 29, SONG = 300
// ===== trong ao hay không: cách bờ, cách bến Đám Hát =====
let ho = null
const trongHinh = (l, x, z) => { let c = false; for (let i = 0, j = l.length - 1; i < l.length; j = i++) { const a = l[i], b = l[j], az = a.y ?? a.z, bz = b.y ?? b.z; if ((az > z) !== (bz > z) && x < (b.x - a.x) * (z - az) / (bz - az) + a.x) c = !c } return c }
const ao = (x, z) => { if (!ho) ho = window.NUOC.map(l => l.map(p => Array.isArray(p) ? { x: p[0], z: p[1] } : { x: p.x, z: p.z !== undefined ? p.z : p.y })); return ho.some(l => trongHinh(l, x, z)) }
const BEN = [464.5, 489.5, 1, 17.2]
const duoc = (x, z, r = .7) => { const [p, t] = at(477), l = (x - p.x) * t.x + (z - p.z) * t.z + 477, d = -(x - p.x) * t.z + (z - p.z) * t.x; if (l > BEN[0] && l < BEN[1] && d > BEN[2] && d < BEN[3]) return false; for (const [a, b] of [[r, 0], [-r, 0], [0, r], [0, -r]]) if (!ao(x + a, z + b)) return false; return true }
// đèn mình thả còn trôi một lúc, đi xa quay lại vẫn thấy
const MINH = []
export const cuaMinh = MINH
const them_ = (L, x, z, mau, o = {}) => { const a = Math.random() * 6.28; L.push({ x, z, vx: .05 * Math.cos(a), vz: .05 * Math.sin(a), mau, l: Math.random() * 9, k: .8 + Math.random() * .35, t: 0, ...o }) }
export const aoHoa = (h, G, khu) => {
  const hinh = H.hinhHoa(0), vl = H.mHoa(), I = new T.InstancedMesh(hinh, vl, N + 12), q = taoQuang(N + 12, window.LANG.KB.k), L = [], M = new T.Matrix4(), Q = new T.Quaternion(), E = new T.Euler(), P = V(0, 0, 0), S = V(1, 1, 1), c = new T.Color(); I.frustumCulled = false; I.castShadow = false; I.userData.khongChan = q.userData.khongChan = true; for (let i = 0; i < N + 12; i++) I.setColorAt(i, c.set('#fff')); khu.G.add(I, q)
  // mấy bông bày trên bàn
  const ban = new T.InstancedMesh(H.hinhHoa(0), vl, 5); [[-.18, .02], [.06, -.1], [.28, .06], [-.42, .1], [.05, .14]].forEach(([x, z], i) => { ban.setMatrixAt(i, M.compose(P.set(x, .378, z), Q.setFromEuler(E.set(0, i, 0)), S.setScalar(.85 + .1 * (i % 2)))); ban.setColorAt(i, c.set(H.MAU_HOA[i % 4].c)) }); ban.userData.khongChan = true; G.add(ban)
  for (let i = 0, n = 0; i < 900 && n < N - 4; i++) { const gan = n < 12, s = gan ? ra(441, 464) : ra(436, 512), d = gan ? ra(7, 15) : ra(8, 34), p = pt(s, d); if (!duoc(p.x, p.z, 1)) continue; if (L.some(o => (o.x - p.x) ** 2 + (o.z - p.z) ** 2 < 1.7)) continue; them_(L, p.x, p.z, H.MAU_HOA[Math.random() * 4 | 0].c); n++ }
  const A = [...L]; let nhip = 0
  const troi = (o, dt, t) => {
    o.t += dt; const g = .045; o.vx += (g * Math.sin(t * .05 + o.l) + .02 - o.vx) * dt * .25; o.vz += (g * Math.cos(t * .043 + o.l * 1.7) - o.vz) * dt * .25; const x = o.x + o.vx * dt, z = o.z + o.vz * dt
    if ((nhip + (o.l * 10 | 0)) % 6 || duoc(x + o.vx * 6, z + o.vz * 6)) { o.x = x; o.z = z } else { const a = Math.atan2(o.vz, o.vx) + 2.2 + Math.random(), v = Math.hypot(o.vx, o.vz); o.vx = v * Math.cos(a); o.vz = v * Math.sin(a) }
  }
  return {
    I, ban, L: A, buoc(dt, t, dem) {
      nhip++; let i = 0; const n = dem ? A.length : 4, ve = (o, sang, k) => { const y = WY + .012 + .012 * Math.sin(t * 1.3 + o.l * 3); I.setMatrixAt(i, M.compose(P.set(o.x, y, o.z), Q.setFromEuler(E.set(.05 * Math.sin(t * 1.1 + o.l), o.l + t * .06, .05 * Math.sin(t * .9 + o.l * 2))), S.setScalar(k * 1.35))); I.setColorAt(i, c.set(o.mau)); q.dat(i, P.setY(y + .1), o.mau, .27 * k, sang * (.42 + .1 * Math.sin(t * 9 + o.l * 7) + .06 * Math.sin(t * 23 + o.l))); i++ }
      for (let j = 0; j < n; j++) { troi(A[j], dt, t); ve(A[j], dem ? .75 : .12, A[j].k) }
      for (const o of [...MINH]) { if (o.dang) continue; troi(o, dt, t); if (o.t > SONG) { MINH.splice(MINH.indexOf(o), 1); continue } ve(o, (dem ? 1 : .22) * Math.min(1, (SONG - o.t) / 12), 1.12) }
      for (let j = i; j < N + 12; j++) q.dat(j, null, '#000', 0, 0); I.count = i; I.instanceMatrix.needsUpdate = true; I.instanceColor.needsUpdate = true; q.buoc()
    }, don() { I.dispose(); ban.dispose() }
  }
}
const CAU = ['Cả nhà mạnh khỏe', 'Mẹ bớt đau lưng', 'Năm mới bình an', 'Người đi xa về đông đủ']
const lua = () => { const g = new T.Group(); for (const [r, h, c, a] of [[.009, .05, new T.Color(1.6, .7, .15), .8], [.005, .03, new T.Color(1.8, 1.4, .7), .95]]) { const m = new T.Mesh(new T.LatheGeometry([[0, 0], [.6, .1], [1, .3], [.8, .52], [.42, .76], [0, 1]].map(([x, y]) => new T.Vector2(x * r, y * h)), 10), new T.MeshBasicMaterial({ color: c, transparent: true, opacity: a, blending: T.AdditiveBlending, depthWrite: false })); m.renderOrder = 6; g.add(m) } g.chay = t => { g.scale.set(1 + .08 * Math.sin(t * 31), 1 + .16 * Math.sin(t * 23) + .08 * Math.sin(t * 47), 1); g.rotation.z = .12 * Math.sin(t * 13) }; return g }
const mach = () => dungKhoi(q => { q.ong([0, -.12, 0], [0, 0, 0], .0035, .0028, '#c9a45a', 5) }, mMin, false)
function* thapNen(m) {
  const { h, kt, k } = m; h.s.ao.ban.visible = false; m.may([.02, .98, .62], [0, .42, -.02], .9); m.ke('Chạm vào từng bông để châm nến.', 3.5)
  const L = [[-.44, .06], [-.22, -.1], [0, .08], [.22, -.1], [.44, .06]].map(([x, z], i) => { const vl = H.mHoa(); vl.u.mauHoa.value.set(H.MAU_HOA[i % 4].c); vl.u.chay.value = 0; const q = m.them(new T.Mesh(H.hinhHoa(1), vl), x, .378, z), l = m.them(lua(), x, .45, z); l.visible = false; return { q, l, vl, sang: 0 } }), que = m.them(mach()), lq = m.them(lua()), cho = V(.5, .55, .3), d = V(.5, .55, .3)
  const cham = p => { if (!p || p.sang) return; p.sang = .01; d.copy(p.q.position).add(V(.01, .085, .01)); kt.xi(2400, .8, .3, .12) }
  m.ngon = { xuong: e => { let b = null, n = 90; for (const p of L) { const l = m.gan(e, p.q.position); if (l < n) { n = l; b = p } } cham(b) } }; m.nut.nut('Châm nến', x => { if (x) cham(L.find(p => !p.sang)) })
  m.khung = dt => { cho.lerp(d, 1 - Math.exp(-12 * dt)); que.position.copy(cho); que.rotation.z = -.7; lq.position.copy(cho); lq.chay(m.t); m.cam(null, cho.clone().add(V(.08, .1, .06))); for (const p of L) if (p.sang) { p.sang = Math.min(1, p.sang + dt * 1.8); p.l.visible = p.sang > .4; p.l.chay(m.t + p.q.position.x * 9); p.vl.u.chay.value = p.sang } k.thanh(L.filter(p => p.sang).length / 5, 'Nến đã châm') }
  yield () => L.every(p => p.sang >= 1); m.ngon = m.khung = null; m.nut.don(); k.thanh(null); yield .6; m.bo(que); m.bo(lq); m.cam(null, null); for (const p of L) { m.bo(p.q); m.bo(p.l) } h.s.ao.ban.visible = true
}
export function* choiHoa(m) {
  const { K, k, nut, kt, h } = m; h.thieu = 'Hết xu cũng không sao. Châm nến giúp chị mấy bông, hay cầm tạm một bông chị tặng.'
  while (true) {
    const c = yield* hoiMua(m, { loi: chon(['Hoa đăng giấy chị gấp cả tháng Chạp đấy. Em lấy màu gì?', 'Thả một bông xuống ao cho vui, trôi đẹp lắm em.']), mua: 'Mua một bông', gia: 6, phu: 'Châm nến giúp chị', cong: 10, moi: 'Nhận bông chị tặng' })
    if (c === 'thoi') break
    if (c === 'phu') { yield* thapNen(m); m.thuong(10); yield* m.cau('Sáng cả hàng! Mười xu của em nhé.'); m.may(...h.may, .8); continue }
    const i = yield* K.hoi('Chọn màu hoa', H.MAU_HOA.map(x => ({ nhan: x.ten }))), mau = H.MAU_HOA[i].c; if (c === 'mua') m.tra(6)
    let uoc = ''; if ((yield* K.hoi('Viết điều ước vào hoa không?', [{ nhan: 'Viết một câu' }, { nhan: 'Để hoa trắng' }])) === 0) { let x = null; moUoc(v => { x = v }); yield () => x !== null; uoc = x || CAU[yield* K.hoi('Chọn một câu', CAU.map(n => ({ nhan: n })))]; try { localStorage.setItem(KHOA, JSON.stringify({ uoc, luc: Date.now() })) } catch (e) { /* không lưu được thì thôi */ } }
    // châm nến trên tay
    const vl = H.mHoa(); vl.u.mauHoa.value.set(mau); vl.u.chay.value = 0; const hoa = m.them(new T.Mesh(H.hinhHoa(1), vl)), ln = m.them(lua()), que = m.them(mach()), lq = m.them(lua()), qv = h.G.quaternion.clone().invert(); ln.visible = false
    const giay = uoc && m.them(theGiay(uoc)); let v = 0, giu = false, chay = 0, tatGio = Math.random() < .55 ? 1 : 0, che = 0, vao = 0
    nut.nut('Giữ để châm', x => { giu = x }); m.ke('Đưa lửa lại gần tim nến rồi giữ một lúc.', 3.5)
    const cam = (dt, u) => { hoa.position.copy(m.TC(-.02, -.15, -.4)); hoa.quaternion.copy(qv).multiply(k.cam.quaternion); hoa.rotateX(.62); const tim = V(0, .075, 0).applyQuaternion(hoa.quaternion).add(hoa.position); ln.position.copy(tim); ln.chay(m.t); if (giay) { giay.position.copy(V(0, .02, .125).applyQuaternion(hoa.quaternion).add(hoa.position)); giay.quaternion.copy(hoa.quaternion); giay.rotateX(-.5) } return tim }
    m.khung = dt => { vao = Math.min(1, vao + dt * 2); const tim = cam(dt); if (giu) v = Math.min(1, v + dt * .75); else v = Math.max(0, v - dt * .5); const p = m.TC(.13, -.02, -.36).lerp(tim, em(Math.min(1, v * 2.4))); que.position.copy(p); que.quaternion.copy(qv).multiply(k.cam.quaternion); que.rotateZ(-.9); lq.position.copy(p); lq.chay(m.t + 3); chay = Math.max(0, Math.min(1, chay + dt * (v > .9 ? 2 : 0))); vl.u.chay.value = chay * (.9 + .1 * Math.sin(m.t * 19)); ln.visible = chay > .3; nut.luc(v); m.cam(hoa.position.clone().add(m.HC(-.09, -.03, .02)), p.clone().add(m.HC(.09, -.075, .02))); che += dt }
    while (true) { yield () => chay >= 1; if (!tatGio) break; tatGio = 0; yield .5; kt.xi(600, .5, .9, .2, 0, 300); yield .3; chay = 0; v = 0; m.ke('Gió ao thổi tắt mất rồi. Châm lại nào.', 2.4) }
    nut.don(); kt.xi(2200, .8, .3, .1); que.visible = lq.visible = false; if (h.ban) yield* m.cau('Đấy, cháy rồi. Ra cầu ao mà thả, xuống bậc khẽ thôi em.')
    // xuống cầu ao: hạ dần tới mặt nước
    const X = -3.25; yield* K.toi(() => { m.may([X, .28, -2.15], [X, -.62, -3.6], 0); m.khung = dt => { cam(dt); m.cam(hoa.position.clone().add(m.HC(-.09, -.03, .02)), hoa.position.clone().add(m.HC(.09, -.03, .02))) } }, 500)
    let ha = 0, giuH = false; nut.nut('Giữ để thả xuống', x => { giuH = x }); const y0 = V(0, 0, 0), dich = V(X, WY + .012, -3.55), q0 = new T.Quaternion(), q1 = new T.Quaternion()
    m.khung = dt => { if (giuH) ha = Math.min(1, ha + dt * .5); cam(dt); y0.copy(hoa.position); q0.copy(hoa.quaternion); const e = em(ha); hoa.position.lerpVectors(y0, dich, e); hoa.quaternion.slerpQuaternions(q0, q1, e); ln.position.copy(V(0, .075, 0).applyQuaternion(hoa.quaternion).add(hoa.position)); if (giay) { giay.position.copy(V(0, .02, .125).applyQuaternion(hoa.quaternion).add(hoa.position)); giay.quaternion.copy(hoa.quaternion); giay.rotateX(-.5) } nut.luc(ha); m.cam(hoa.position.clone().add(V(-.1, -.005, .02)), hoa.position.clone().add(V(.1, -.005, .02))) }
    yield () => ha >= 1; nut.don(); kt.xi(700, 1.5, .4, .14, 0, 420); yield .3
    let day = 0; nut.nut('Đẩy nhẹ ra', x => { if (x) day = 1 }); m.ngon = { keo: e => { if (e.y < e.y0 - 40) day = 1 } }; let t = 0; yield dt => day || (t += dt) > 12; m.ngon = null; nut.don(); kt.xi(500, 1.2, .7, .16, 0, 900)
    let r = 0; const xa = V(X - .25, WY + .012, -6.4), a = hoa.position.clone(); if (giay) yield .1
    m.khung = dt => { r = Math.min(1, r + dt / 5); const e = 1 - (1 - r) ** 2; hoa.position.lerpVectors(a, xa, e); hoa.position.y = WY + .012 + .012 * Math.sin(m.t * 1.6); hoa.rotation.set(.05 * Math.sin(m.t * 1.3), e * .9, .05 * Math.sin(m.t * 1.1)); ln.position.copy(hoa.position).y += .075; ln.chay(m.t); if (giay) { giay.position.copy(V(0, .02, .125).applyQuaternion(hoa.quaternion).add(hoa.position)); giay.quaternion.copy(hoa.quaternion); giay.rotateX(-.5) } if (r > .15) m.cam(null, null) }
    m.may([X, .55, -2.0], [X - .1, -.95, -5.2], 2.2); m.ke(uoc ? 'Mình thầm đọc: ' + uoc + '.' : 'Đèn trôi chậm, bóng lửa rung rung dưới nước.', 4.2); yield 4.4
    const w = m.W(hoa.position.x, WY, hoa.position.z), o = { x: w.x, z: w.z, vx: .03, vz: .02, mau, l: 2, k: 1, t: 0 }; if (MINH.length >= 10) MINH.shift(); MINH.push(o); m.hoan = 0; m.khung = null; m.bo(hoa); m.bo(ln); m.bo(que); m.bo(lq); if (giay) m.bo(giay)
    them({ ma: 'hoa-dang-da-tha', ten: 'Hoa đăng đã thả', noi: 'Ao trước Đám Hát', hinh: 'hoa-dang' })
    m.may([X + .3, 1.15, -1.7], [X - 2.5, -1.0, -11], 4); m.ke(k.laDem() ? 'Mấy chục ngọn đèn cùng trôi, không biết của những ai.' : 'Tối ra đây ngắm mới đẹp.', 4); yield* K.bam('Quay về hàng'); yield* K.toi(() => m.may(...h.may, 0), 450)
    if (!(yield* conNua(m, 'Lấy thêm bông nữa'))) break
  }
  m.noi('Đi khéo mép ao nhé em!', 1.6); yield .9; m.ra()
}
// mảnh giấy ghi điều ước gài trước hoa
const theGiay = s => { const c = document.createElement('canvas'); c.width = 512; c.height = 104; const x = c.getContext('2d'); x.fillStyle = '#fff3d6'; x.fillRect(0, 0, 512, 104); x.strokeStyle = '#d8a53c'; x.lineWidth = 6; x.strokeRect(5, 5, 502, 94); x.fillStyle = '#7a1d1a'; x.textAlign = 'center'; x.textBaseline = 'middle'; let f = 50; do { x.font = `600 ${f}px "Noto Serif",Georgia,serif`; f -= 2 } while (x.measureText(s).width > 470); x.fillText(s, 256, 54); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; const m = new T.Mesh(new T.PlaneGeometry(.17, .0345), new T.MeshBasicMaterial({ map: t, side: 2 })); m.material.u = 1; m.geometry.addEventListener('dispose', () => t.dispose()); return m }
void PI; void kep
