// Khung chung cho màn ngắn ở hàng rong: máy quay, ngón tay, tay mình, lời người bán, trả xu, phụ việc lấy xu.
import * as D from './main.js'
import { taoKich, taoTieng, tayMinh, kep, dungKhoi } from './c3_chung.js'
import { taoNutGiu } from './c15_nut.js'
import { taoMay, vaoMan, raMan } from './man_nho.js'
import { NV } from './dang_ky.js'
import { nay, cong } from './taikhoan.js'
import { dongUoc } from './c11_phu.js'
const { T, V } = D
export const ra = (a, b) => a + (b - a) * Math.random(), chon = l => l[Math.random() * l.length | 0]
export const dangMan = { v: null }
// h: {ma, ten, G, s, ban (người bán), chung: tiền công đã phụ}; kich(m): hàm sinh diễn biến
export const moHang = (k0, h, kich) => vaoMan(k0, k => {
  const K = taoKich(k), M = taoMay(k), kt = taoTieng(k), nut = taoNutGiu(), cv = k.ren.domElement, G = h.G, tn = V(0, 0, 0), DO = new Set()
  let tay = null, cham = 0, th = null, xongR = false
  const W = (x, y, z) => G.localToWorld(V(x, y, z)), may = (p, t, g = 1) => M.toi(W(...p).toArray(), W(...t).toArray(), g)
  // chỗ trước mắt đổi về khung của hàng; HC: hướng theo mắt
  const TC = (x, y, z) => G.worldToLocal(V(x, y, z).applyQuaternion(k.cam.quaternion).add(k.cam.position)), qG = new T.Quaternion(), HC = (x, y, z) => V(x, y, z).applyQuaternion(k.cam.quaternion).applyQuaternion(qG.copy(G.quaternion).invert())
  const chieu = (x, y, z) => { const p = G.localToWorld(tn.set(x, y, z)).project(k.cam); return [(p.x + 1) / 2 * innerWidth, (1 - p.y) / 2 * innerHeight] }
  const gan = (e, p) => { const [x, y] = chieu(p.x, p.y, p.z); return Math.hypot(x - e.x, y - e.y) }
  const m = {
    k, K, M, kt, nut, h, W, may, TC, HC, gan, chieu, ngon: null, khung: null, t: 0, V,
    get tay() { return tay },
    // thêm đồ chỉ dùng trong màn này, ra màn thì bỏ
    them(o, x = 0, y = 0, z = 0) { o.position.set(x, y, z); o.traverse(q => { q.userData.khongChan = true }); G.add(o); DO.add(o); return o },
    bo(o) { if (!DO.delete(o)) return; o.removeFromParent(); o.traverse(q => { if (q.geometry && !q.geometry.userData.chung) q.geometry.dispose(); if (q.isInstancedMesh) q.dispose(); if (q.material && q.material.u && !q.material.userData.chung) q.material.dispose() }) },
    noi(loi, g) { g = g || 1.4 + loi.length * .055; k.noi(h.ten + ': ' + loi, g); h.ban.noi(g - .5); return g + .1 },
    ke(loi, g) { g = g || 1.3 + loi.length * .05; k.noi(loi, g); return g },
    // nói rồi chờ; chạm màn hình thì qua câu
    *cau(loi) { const g = m.noi(loi); let q = 0; cham = 0; yield dt => (q += dt) > g || q > .45 && cham },
    *kecau(loi) { const g = m.ke(loi); let q = 0; cham = 0; yield dt => (q += dt) > g || q > .45 && cham },
    vi() { k.gio('Ví: ' + nay().tien + ' xu') },
    // hai bàn tay mình ở a (trái), b (phải), khuỷu kéo về phía mình; null thì cất
    cam(a, b) {
      if (!th) { const o = NV.v && NV.v.layBo ? NV.v.layBo() : {}; th = tayMinh(o.mau || '#4a5f7a', o.da || '#dba67e'); for (const t of th.t) t.add(dungKhoi(q => q.ong([0, .3, 0], [0, 1.6, 0], .062, .08, o.mau || '#4a5f7a', 9))); m.them(th) }
      th.visible = !!(a || b);[a, b].forEach((p, i) => { th.t[i].visible = !!p; if (p) th.dat(i, p, p.clone().add(HC(i ? .2 : -.2, -.3, .28))) })
    },
    // hai nút to; trả -1 hoặc 1
    *hai(x, y) { let c = 0; k.haiNut(x, y, (b, xuong) => { if (xuong && !c) c = b }); yield () => c; return c },
    // trả tiền; thiếu thì trả false. hoan: tiền đã trả mà chưa nhận gì, bỏ về giữa chừng thì được trả lại
    tra(g) { if (nay().tien < g) return false; cong(-g); m.hoan = g; m.vi(); kt.keng(1500, .05, .3); kt.keng(2100, .04, .3, .08); return true },
    thuong(g) { cong(g); m.vi(); for (let i = 0; i < 3; i++) kt.keng(1700 + i * 330, .04, .3, i * .09); h.cong++ },
    ra() { if (!xongR) { xongR = true; raMan(k, mm) } },
    // ngón tay giữ và kéo trên màn; trả về khi f(dt) đúng
    *doi(f) { yield f }
  }
  const nghe = {
    pointerdown: e => { cham = 1; if (tay) return; tay = { id: e.pointerId, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, dx: 0, dy: 0 }; m.ngon && m.ngon.xuong && m.ngon.xuong(tay) },
    pointermove: e => { if (!tay || e.pointerId !== tay.id) return; tay.dx = e.clientX - tay.x; tay.dy = e.clientY - tay.y; tay.x = e.clientX; tay.y = e.clientY; m.ngon && m.ngon.keo && m.ngon.keo(tay) },
    pointerup: e => { if (!tay || e.pointerId !== tay.id) return; const o = tay; tay = null; m.ngon && m.ngon.tha && m.ngon.tha(o) }
  }; nghe.pointercancel = nghe.pointerup
  const den = co => { if (!co) { for (const q of k.den) { q.userData.giu = 0; q.distance = k.DT ? 22 : 17 } k.anhSang(); return } h.den.forEach(([x, y, z, c, v, r], i) => { const q = k.den[i]; if (!q) return; q.userData.giu = 1; q.position.copy(W(x, y, z)); q.color.set(c); q.intensity = v; q.distance = r }) }
  const mm = {
    ten: h.noi, anDan: true, hang: h.ma,
    bat() { dangMan.v = h; h.lam = ''; m.vi(); k.moi = { ruoc: 0, cho: .25, nuoc: h.ma === 'hoa' ? .3 : 0, den: 0, dem: k.laDem() }; for (const e in nghe) cv.addEventListener(e, nghe[e]); if (k.laDem()) den(1); may(...h.may, 0); K.bat(() => kich(m)); k.may = dt => { m.khung && m.khung(dt); M.buoc(dt) } },
    buoc(dt) { if (m.t < .05) k.viec(''); M.buoc(0); if (!h.G || !h.G.parent) { m.ra(); return } m.t += dt; K.buoc(dt) },
    tat() { K.tat(); dongUoc(); if (m.hoan) { cong(m.hoan); m.hoan = 0 } dangMan.v = null; m.ngon = m.khung = null; for (const e in nghe) cv.removeEventListener(e, nghe[e]); nut.don(); for (const o of [...DO]) m.bo(o); th = null; k.haiNut(null); k.thanh(null); if (k.laDem()) den(0); h.lam = ''; h.nghi && h.nghi(); k.gio('') },
    lui() { m.ra(); return true }
  }
  return mm
})
export { nay, kep }
