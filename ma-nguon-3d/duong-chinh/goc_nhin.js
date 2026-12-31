// Góc nhìn thứ nhất và thứ ba. Mọi đoạn chơi vẫn coi cam là mắt người chơi: chỉ ngay trước lúc vẽ
// máy quay mới lùi ra sau vai, vẽ xong thì trả lại chỗ cũ.
import { NV } from './dang_ky.js'
import { dangHut } from './thuoc_la.js'
const kep = (x, a, b) => Math.max(a, Math.min(b, x))
const KHOA = 'lang-gao-goc'
const XA = 3.1, NGANG = .5, CAOVAI = 1.52
// các động tác chỉ thấy được khi nhìn từ ngoài, kèm số giây
const LAU = { vay: 2.6, chap: 3, nhay: 1.4, hut: 2.4 }

// c: {T,D,cam,DTD,DI,D30, nghi(), huong(), nha():thêm độ cao sàn nhà, buoc(), xe(): đang ngồi trên xe}
export const taoGocNhin = c => {
  const { T, cam, DTD, DI } = c, S = DTD.S
  let goc = 1, f = 0, xa = XA, vai = NGANG, v = 0, hN = null, px = S.x, pz = S.z, tam = 0, ngoi = false
  try { goc = +localStorage.getItem(KHOA) === 3 ? 3 : 1 } catch (e) {}
  const P0 = cam.position.clone(), Q0 = cam.quaternion.clone(), M = new T.Matrix4(), M2 = new T.Matrix4(), A = new T.Vector3(), O3 = new T.Vector3(), an = []
  const goc2 = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b))
  const dangNhan = new Set()

  // đổi hoặc đặt góc nhìn, nhớ cho lần sau
  const dat = g => { goc = g; tam = 0; try { localStorage.setItem(KHOA, g) } catch (e) {} dangNhan.forEach(h => h(g)) }
  // làm một động tác; góc thứ nhất thì tạm lùi máy ra cho thấy người
  const lam = ma => {
    if (c.nghi() || !NV.v) return
    if (ma === 'ngoi') { ngoi = !ngoi; DI.ngoiDich = ngoi ? 1 : 0; NV.v.lam('ngoi'); return }
    dungLen(); NV.v.lam(ma); if (goc === 1) tam = LAU[ma] || 2.4
  }
  const dungLen = () => { if (ngoi) { ngoi = false; DI.ngoiDich = 0 } }

  // đuốc đêm 30 gắn trên cam: ở góc thứ ba thì đưa về tay phải người chơi
  // (tay giơ ngang ngực, giấu bàn tay với ống áo vẽ sẵn của góc thứ nhất)
  const TU_DUOC = { ba: new T.Vector3(-.33, .2, .27), nam: 'nam', anDo: true }
  let gioDuoc = false, haDuoc = false
  const duoc = () => {
    const t = c.D30.tayD, co = !!(t && t.visible) && !dangHut()
    if (co !== gioDuoc) { gioDuoc = co; NV.v.tayToi(0, co ? TU_DUOC : null) }
    if (!co) return
    t.tay1.visible = false
    const p = NV.v.tayPhai(); cam.updateMatrixWorld(); M.makeRotationY(hN + .2).setPosition(p.x, p.y + .2, p.z)
    M2.copy(cam.matrixWorld).invert().multiply(M); t.matrixAutoUpdate = false; t.matrix.copy(M2); t.matrixWorldNeedsUpdate = true
  }

  // gọi ngay trước khi vẽ
  const truocVe = dt => {
    // đang lái xe: xe_nguoi.js giữ nhân vật
    if (c.xe && c.xe()) { f = 0; cam.userData.goc3 = false; px = S.x; pz = S.z; hN = null; return }
    P0.copy(cam.position); Q0.copy(cam.quaternion)
    // đang hút thuốc thì tay phải bận, đuốc tạm hạ xuống
    const ha = dangHut()
    if (c.D30.tayD && ha !== haDuoc) { haDuoc = ha; for (const o of c.D30.tayD.children) if (!o.isLight) o.visible = !ha }
    const nghi = c.nghi(), huong = c.huong(), ng = NV.v
    const dx = S.x - px, dz = S.z - pz, l = Math.hypot(dx, dz); px = S.x; pz = S.z
    const v1 = l > 1.2 || dt <= 0 ? 0 : l / dt; v += (v1 - v) * Math.min(1, dt * 10)
    if (hN === null || l > 1.2) hN = huong
    if (v1 > .25) { hN += goc2(Math.atan2(-dx, -dz), hN) * Math.min(1, dt * 11); if (ngoi) dungLen(); tam = 0 } else if (f < .3) hN = huong
    tam = Math.max(0, tam - dt)
    const muon = !nghi && (goc === 3 || tam > 0)
    f = nghi && f < .99 && f > 0 ? 0 : kep(f + (muon ? 1 : -1) * dt * (nghi ? 9 : 3.4), 0, 1)
    cam.userData.goc3 = f > .5
    if (ng) {
      ng.dat(S.x, DI.y + DI.nhay + c.nha(), S.z, hN)
      ng.buoc(dt, { v: v < .12 ? 0 : v, chay: v > 3.6, nhay: DI.nhay, ngoi })
    }
    if (f <= 0 || !ng) { if (ng) { ng.hien(false); if (gioDuoc) { gioDuoc = false; ng.tayToi(0, null) } } return }
    // máy quay sau vai phải, nâng nhẹ
    const e = f * f * (3 - 2 * f), w = huong, p = kep(cam.rotation.x, -1.1, .9), sn = Math.sin(w), cs = Math.cos(w)
    const y0 = DI.y + DI.nhay + c.nha() + CAOVAI - DI.ngoi * .5
    const chan = (x, z) => DTD.o(x, z) & 4, vm = chan(S.x + cs * NGANG, S.z - sn * NGANG) || chan(S.x + cs * .8, S.z - sn * .8) ? .05 : NGANG
    vai += (vm - vai) * Math.min(1, dt * 8)
    const ax = S.x + cs * vai, az = S.z - sn * vai, xaM = DTD.lui(ax, az, sn, cs, XA * Math.max(.25, Math.cos(p)) + .25) - .25
    const m = kep(xaM / Math.max(.25, Math.cos(p)), .2, XA)
    xa += (m - xa) * Math.min(1, dt * (m < xa ? 20 : 3))
    A.set(ax + sn * Math.cos(p) * xa, Math.max(DI.y + c.nha() + .3, y0 + .22 - Math.sin(p) * xa), az + cs * Math.cos(p) * xa)
    cam.position.lerpVectors(P0, A, e); cam.userData.o3 = O3.copy(cam.position); cam.rotation.x = cam.rotation.x - .05 * e
    ng.hien(Math.hypot(cam.position.x - S.x, cam.position.z - S.z) > .62 && f > .25)
    // đồ gắn trước mắt chỉ dành cho góc thứ nhất
    for (const o of cam.children) if (o.visible && !o.isLight && o !== c.D30.tayD) { o.visible = false; an.push(o) }
    duoc()
  }
  // gọi ngay sau khi vẽ: trả máy quay về mắt người chơi
  const sauVe = () => {
    if (f <= 0) return
    cam.position.copy(P0); cam.quaternion.copy(Q0); for (const o of an) o.visible = true; an.length = 0
    const t = c.D30.tayD; if (t && !t.matrixAutoUpdate) { t.matrixAutoUpdate = true; t.tay1.visible = true }
    cam.updateMatrixWorld()
  }
  return { truocVe, sauVe, dat, lam, dungLen, khiDoi: h => dangNhan.add(h), get goc() { return goc }, get dangGoc() { return f > .5 ? 3 : 1 }, get ngoi() { return ngoi }, get v() { return v } }
}
