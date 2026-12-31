// Người lái là chính nhân vật của người chơi (đúng bộ đồ đang mặc): đặt hông lên yên, gập tay tới tay nắm, chân tới chỗ để chân hoặc bàn đạp.
// Xe máy, xe điện: đội mũ bảo hiểm thay mũ đang đội, không ghi vào bộ đồ đã lưu.
import * as T from 'three'
import { NV } from './dang_ky.js'
import { Gom } from './hinh_nguoi.js'
import { dungDauDu } from './quan_ao.js'
import { mMin } from './c3_chung.js'
import { sangMoTa } from './nhan_vat.js'
const PI = Math.PI, V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), kep = (x, a, b) => Math.max(a, Math.min(b, x))
const HONG = .92, CO = .232, L1 = .275, CO_CHAN = .073
const Qx = new T.Quaternion().setFromAxisAngle(V(0, 1, 0), PI)
// quay sao cho hướng nghỉ a đi theo d, trục bản lề nghỉ là x đi theo n
const m1 = new T.Matrix4(), m2 = new T.Matrix4(), bx = V(), by = V(), bz = V(), qa = new T.Quaternion(), qb = new T.Quaternion()
const khung = (m, d, n) => { by.copy(d).normalize().negate(); bx.copy(n).addScaledVector(by, -n.dot(by)).normalize(); bz.crossVectors(bx, by); return m.makeBasis(bx, by, bz) }
const TRUC = V(1, 0, 0)
const huong = (q, a, d, n) => { khung(m1, d, n); khung(m2, a, TRUC); qa.setFromRotationMatrix(m1); qb.setFromRotationMatrix(m2).invert(); return q.copy(qa).multiply(qb) }

export const taoNguoiLai = () => {
  let mu = null, khoaMu = '', dang = null, an = []
  const p0 = V(), p1 = V(), p2 = V(), d = V(), e = V(), cuc = V(), n = V(), n0 = V(), u = V(), w = V(), F = V(), qT = new T.Quaternion(), qP = new T.Quaternion(), qG = new T.Quaternion(), qB = new T.Quaternion(), mat = V(), dv = V()
  const dauMu = (ng, mau) => { // đầu đội mũ bảo hiểm, dựng lại khi đổi bộ đồ
    const bo = ng.layBo(), k = JSON.stringify(bo) + mau; if (mu && k === khoaMu) return mu; if (mu) { mu.removeFromParent(); mu.geometry.dispose() } khoaMu = k; const g = new Gom(); dungDauDu(g, { ...sangMoTa(bo), tuoi: 1, mu: 'bao', mauMu: mau }, 3); mu = new T.Mesh(g.khuon(), mMin); mu.position.y = .125; mu.scale.setScalar(1.095); mu.castShadow = true; return mu
  }
  // hai đốt tới điểm đích trong thế giới; cha: xương cha, X1 X2: hai xương, a1 a2: hướng nghỉ, l1 l2 độ dài, nut: phía gập tới
  const hai = (cha, X1, X2, a1, a2, dich, nut, l1, l2, ngang) => {
    cha.updateWorldMatrix(true, false); p1.copy(X1.position).applyMatrix4(cha.matrixWorld); d.copy(dich).sub(p1); const xa = d.length() || 1, L = Math.min(xa, l1 + l2 - .003); d.multiplyScalar(1 / xa)
    const c = kep((l1 * l1 + L * L - l2 * l2) / (2 * l1 * L), -1, 1); cuc.copy(nut).addScaledVector(d, -nut.dot(d)).normalize(); e.copy(d).multiplyScalar(l1 * c).addScaledVector(cuc, l1 * Math.sqrt(1 - c * c)); w.copy(d).multiplyScalar(L).sub(e)
    n.crossVectors(e, w); if (n.lengthSq() < 1e-8) n.copy(ngang); n.normalize(); if (n.dot(ngang) < 0) n.negate(); cha.getWorldQuaternion(qP)
    huong(qG, a1, e, n); X1.quaternion.copy(qP).invert().multiply(qG); huong(qB, a2, w, n); X2.quaternion.copy(qG).invert().multiply(qB); p2.copy(p1).add(e).addScaledVector(w, 1); return qB
  }
  const A_TAY = V(0, -1, 0), A_DUI = V(), A_CANG = V()
  // nhìn từ trong: thu thân và cổ về một điểm, giữ nguyên hai tay, để áo khăn không che đường
  let thu = false
  const giauThan = B => { thu = true; B.nguc.scale.setScalar(.01); for (const b of [B.vaiP, B.vaiT]) { b.position.multiplyScalar(100); b.scale.setScalar(100) } B.nguc.updateMatrixWorld(true) }
  const moThan = B => { if (!thu) return; thu = false; B.nguc.scale.setScalar(1); for (const b of [B.vaiP, B.vaiT]) { b.position.multiplyScalar(.01); b.scale.setScalar(1) } }
  // X: xe từ rapXe; o: {dt, v, laiG, lac, nhin, trong, mau}
  const dat = (X, o) => {
    const ng = NV.v; if (!ng) return false; const N = X.x.ngoi, B = ng.xuong, than = X.than, G = X.x.giua, xL = N.x || 0
    if (dang !== X) { thoi(); dang = X; an = B.dau.children.filter(m => m.isMesh && m !== B.mi && m !== B.mieng && m !== mu); ng.tayToi(0, null); ng.tayToi(1, null) }
    moThan(B); ng.hien(true); ng.buoc(o.dt, { v: 0, ngoi: 'xe' }); const doc = ng.doDang(); if (doc) doc.visible = false; ng.nhom.children[1].visible = false
    if (!N.muTran) { const m = dauMu(ng, o.mauMu || '#c9ced3'); if (m.parent !== B.dau) B.dau.add(m); m.visible = !o.trong; for (const q of an) q.visible = false } else for (const q of an) q.visible = !o.trong
    if (o.trong) { B.mi.visible = false; B.mieng.visible = false }
    than.updateWorldMatrix(true, true); than.getWorldQuaternion(qT); than.getWorldPosition(p0); ng.nhom.position.copy(p0); ng.nhom.quaternion.copy(qT).multiply(Qx)
    const ti = ng.nhom.children[0].scale.x, dap = X.dui ? .012 * Math.sin(X.dui.rotation.x * 2) : 0
    B.hong.position.set(xL / ti, (N.hong[1] + dap * .4) / ti, (N.hong[0] - G) / ti); B.hong.rotation.set(N.lung * .45, 0, dap * 1.2); B.nguc.rotation.x = N.lung * .75 + (B.nguc.rotation.x - .06) * .3; B.nguc.rotation.y = -o.laiG * .12; B.nguc.rotation.z = -dap * 1.2
    B.dau.rotation.set(-N.lung * 1.0 - .02, kep(o.laiG * .8 + o.nhin * .55, -.8, .8), -o.lac * .5, 'YXZ'); ng.nhom.updateMatrixWorld(true)
    dv.set(1, 0, 0).applyQuaternion(qT)
    // tay
    for (const s of [-1, 1]) {
      const P = s < 0 ? 'P' : 'T', vai = B['vai' + P], kh = B['khuyu' + P]
      if (N.tay) { const [a, b] = N.tay, t = .52; p1.set(s * a[2], a[1], a[0] - G); p2.set(s * b[2], b[1], b[0] - G); n0.copy(p1).sub(p2); u.copy(p2).addScaledVector(n0, 1 - t); X.laiR.localToWorld(u); n0.transformDirection(X.laiR.matrixWorld); F.set(0, -.42, .9).transformDirection(X.laiR.matrixWorld) }
      else { // vô lăng: hai tay ở hai bên, đi theo vành tới một góc rồi giữ
        const w0 = (o.voLang || 0) - kep(o.voLang || 0, -.75, .75); const [P0, P1] = X.x.truc; w.set(0, P1[1] - P0[1], P1[0] - P0[0]).normalize(); const goc = (s > 0 ? .12 : PI - .12); u.set(Math.cos(goc) * .182, Math.sin(goc) * .182, 0); p2.set(0, w.z, -w.y).normalize(); n0.set(u.x, 0, 0).addScaledVector(p2, u.y).applyAxisAngle(w, w0); u.copy(n0).add(p1.set(X.x.laiX, P0[1], P0[0] - G)); X.laiR.localToWorld(u); n0.normalize().cross(w).multiplyScalar(-s); if (n0.dot(p2) < 0) n0.negate(); n0.transformDirection(X.laiR.matrixWorld); F.copy(w).transformDirection(X.laiR.matrixWorld); F.addScaledVector(dv, -s * .35).normalize() }
      // bàn tay: ngón hướng F, ngón cái theo n0; lòng bàn tay úp xuống tay nắm
      by.copy(F).negate(); bz.copy(n0).addScaledVector(by, -n0.dot(by)).normalize(); bx.crossVectors(by, bz); m1.makeBasis(bx, by, bz); qh.setFromRotationMatrix(m1)
      u.addScaledVector(F, -.072 * ti).addScaledVector(bx, s * .028 * ti); e.set(s * .55, -.75, -.35).applyQuaternion(qT); if (!N.tay) e.set(s * .5, -1, -.1).applyQuaternion(qT)
      const qk = hai(B.nguc, vai, kh, A_TAY, A_TAY, u, e, L1 * ti, CO * ti, dv); for (const m of kh.children) if (m.isMesh) m.quaternion.copy(qk).invert().multiply(qh)
    }
    // chân
    for (const s of [-1, 1]) {
      const P = s < 0 ? 'P' : 'T', dui = B['dui' + P], cg = B['cang' + P], bn = B['ban' + P]; let chuc = 0
      if (X.dui) { const b = X.banDap[s > 0 ? 0 : 1]; p1.set(b.position.x * .98, b.position.y, b.position.z).applyAxisAngle(TRUC, X.dui.rotation.x).add(X.dui.position); const g = X.dui.rotation.x + (s > 0 ? 0 : PI); chuc = .12 + .22 * Math.sin(g + .6); p1.y += .014; p1.z -= .075 * Math.cos(chuc); p1.y += .075 * Math.sin(chuc); u.copy(p1) } else { const c = N.chan; u.set(xL + s * (xL ? .1 : c[2]), c[1], c[0] - G); if (xL && s < 0) u.z -= .03; chuc = c[3] }
      u.y += CO_CHAN * ti; than.localToWorld(u); e.set(s * N.goi, .55, 1).applyQuaternion(qT)
      A_DUI.copy(cg.position); A_CANG.copy(bn.position); const q2 = hai(B.hong, dui, cg, A_DUI, A_CANG, u, e, A_DUI.length() * ti, A_CANG.length() * ti, dv)
      qh2.setFromAxisAngle(TRUC, chuc); qh3.setFromAxisAngle(Yt, s * .12); bn.quaternion.copy(q2).invert().multiply(qh4.copy(qT).multiply(qh3).multiply(qh2))
    }
    ng.nhom.updateMatrixWorld(true); mat.set(0, .135, o.trong && N.muTran ? .32 : .09) /* xe đạp ngồi thẳng: đưa mắt ra trước cho cẳng tay khỏi che đường */.applyMatrix4(B.dau.matrixWorld); if (o.trong) giauThan(B); return true
  }
  const qh = new T.Quaternion(), qh2 = new T.Quaternion(), qh3 = new T.Quaternion(), qh4 = new T.Quaternion(), Yt = V(0, 1, 0)
  // trả nhân vật về như cũ
  const thoi = () => {
    const ng = NV.v; if (!dang || !ng) return; dang = null; const B = ng.xuong; moThan(B); if (mu) mu.removeFromParent(); for (const q of an) q.visible = true; an = []
    for (const b of Object.values(B)) if (b && b.isBone) b.rotation.set(0, 0, 0, b === B.dau ? 'YXZ' : 'XYZ'); for (const P of 'PT') for (const m of B['khuyu' + P].children) if (m.isMesh) m.quaternion.identity(); B.hong.position.set(0, HONG, 0); ng.nhom.rotation.set(0, 0, 0); const c = ng.doDang(); if (c) c.visible = true; ng.hien(false)
  }
  return { dat, thoi, mat, get dang() { return !!dang } }
}
