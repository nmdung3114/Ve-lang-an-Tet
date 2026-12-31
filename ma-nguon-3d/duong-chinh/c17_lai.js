// Chợ Viềng: tự lái xe máy trên một đường cho sẵn (đường làng, đường đêm). Dùng xe, người lái, tiếng máy của phần xe chung; đi bằng xe đang chọn nếu là xe máy.
import * as T from 'three'
import * as D from './main.js'
import { rapXe, xeTheoMa } from './xe_bo.js'
import { taoNguoiLai } from './xe_nguoi.js'
import { taoMay, coiXe } from './xe_tieng.js'
import { demXe } from './xe_hinh.js'
import { bongDat } from './c3_chung.js'
const PI = Math.PI, kep = (x, a, b) => Math.max(a, Math.min(b, x)), chuan = a => Math.atan2(Math.sin(a), Math.cos(a))
const MU = { wave: '#c9ced3', sh: '#e6e2d8', ab: '#b3202a', xmen: '#2f5a8a' }
// ô tô không buộc cây được, xe đạp thì xa quá: hai loại đó đổi sang Wave
export const xeDi = () => { try { const q = JSON.parse(localStorage.getItem('lang-gao-xe')); if (q && MU[q.ma]) return { ma: q.ma, mau: q.mau | 0, doi: false }; if (q && q.ma) return { ma: 'wave', mau: 3, doi: true } } catch (e) {} return { ma: 'wave', mau: 3, doi: false } }
const vetSang = () => { const c = document.createElement('canvas'); c.width = 64; c.height = 128; const g = c.getContext('2d'), im = g.createImageData(64, 128); for (let y = 0; y < 128; y++) for (let x = 0; x < 64; x++) { const t = 1 - y / 127, w = .13 + .8 * Math.pow(t, .75), u = Math.abs((x - 31.5) / 31.5) / w, b = Math.max(0, 1 - u * u), k = b * b * Math.min(1, t * 7) * Math.pow(1 - t, 1.25) * 1.25, i = (y * 64 + x) * 4; im.data[i] = 255 * k; im.data[i + 1] = 238 * k; im.data[i + 2] = 200 * k; im.data[i + 3] = 255 } g.putImageData(im, 0, 0); const t = new T.CanvasTexture(c), m = new T.Mesh(new T.PlaneGeometry(5.6, 15).rotateX(-PI / 2).rotateY(PI).translate(0, .05, 8.2), new T.MeshBasicMaterial({ map: t, blending: T.AdditiveBlending, transparent: true, depthWrite: false, opacity: .2, fog: false })); m.renderOrder = 3; return m }

export const taoLai = (k, G) => {
  const { ma, mau } = xeDi(), X = rapXe(xeTheoMa(ma), mau), H = X.x, C = H.chay, NG = taoNguoiLai(), vet = vetSang(), bong = bongDat(0, .03, 0, H.rong * 1.35, H.dai * 1.2), den = k.den[k.den.length - 1]
  X.goc.add(vet, bong); G.add(X.goc); X.goc.visible = false; demXe(true)
  let duong = null, l = 0, r = 0, rT = 0, v = 0, W = 0, psi = 0, lac = 0, laiG = 0, nhin = 0, yD = null, goc = 0, M = null, bat = false, t = 0, xeT = null, dich = 1e9, tran = 1e9, tuT = 0, day = 0, yen = 0, pitN = 0
  const P = new T.Vector3(), PB = new T.Vector3(), EU = new T.Euler(0, 0, 0, 'YXZ'), O = { l: 0, r: 0, v: 0, get dai() { return duong ? duong.dai : 0 } }
  const loa = () => k.loa(), may = x => { if (!x) { if (M) { M.tat(); M = null } return } const a = loa(); if (a && !M) M = taoMay(C.tieng, a, C.cao || 1) }
  const theo = () => { const q = duong.tai(l), c = Math.cos(q.w), s = Math.sin(q.w); P.set(q.x + c * r, 0, q.z - s * r); return q.w }
  const datXe = () => { X.goc.position.copy(P); X.goc.rotation.y = W + PI; X.than.rotation.z = lac; X.lai.quaternion.setFromAxisAngle(X.truc, laiG) }
  // đặt người chơi theo xe để bản đồ, khu cảnh chạy theo; giữ hướng nhìn người chơi tự xoay
  const dat = () => { k.dungTai(P.x, P.z, W + nhin, pitN); yD = k.vt().huong }
  // một khung: a tới lui, b ngang; trả true khi đang cầm lái
  const chay = (dt, a, b) => {
    if (!bat) return false; t += dt; const tu = document.getElementById('tu').classList.contains('bat')
    if (yD !== null) nhin = kep(chuan(nhin + chuan(k.vt().huong - yD)), -2.4, 2.4); if (v > 1) nhin *= 1 - Math.min(1, dt * 1.3)
    const g = Math.min(1, Math.hypot(a, b)), ph = a < -.35 && !tu; let vm = tu ? C.vt * .86 : ph || g < .1 ? 0 : C.vt * Math.max(.3, g); if (g > .1 || tu) yen = 0; else yen += dt
    vm = Math.min(vm, tran, Math.sqrt(5 * Math.max(0, dich - l - .3))); if (xeT) for (const o of xeT.ds) if (!o.an) { const c = (o.l - l), m = Math.abs(o.r - r); if (c > 0 && c < 16 && m < .85) vm = Math.min(vm, Math.max(0, o.h * xeT.chieu > 0 ? o.v : 0) + Math.sqrt(6 * Math.max(0, c - 2.7))) }
    v += kep(vm - v, -(ph ? C.phanh : 3) * dt, C.ga * Math.max(.24, 1 - v / C.vt * .6) * dt); if (v < .03) v = 0; day = vm > v - .15 && v > .05 ? 1 : 0
    // tự lách xe trước khi đang tự đi; còn lái tay thì theo cần
    if (tu) { let tot = 1e9, x0 = r; for (let i = 0; i <= 8; i++) { const x = .4 + i / 8 * (duong.rong[1] - .4); let c = Math.abs(x - r) * .4 + Math.abs(x - 1.5) * .25; if (xeT) for (const o of xeT.ds) if (!o.an) { const m = o.l - l; if (m > -1.5 && m < 14 && Math.abs(o.r - x) < 1) c += 6 - m * .3 } if (c < tot) { tot = c; x0 = x } } rT += (x0 - rT) * Math.min(1, dt * 1.6) } else rT = kep(rT + b * 3.4 * dt * Math.min(1, v / 2.5), duong.rong[0], duong.rong[1])
    const pT = v < .15 ? 0 : kep(Math.atan((rT - r) * 1.7 / Math.max(2.2, v)), -.5, .5); psi += (pT - psi) * Math.min(1, dt * 5); const w0 = W
    l = Math.min(l + v * Math.cos(psi) * dt, duong.dai); r = kep(r + v * Math.sin(psi) * dt, duong.rong[0], duong.rong[1]); W = chuan(theo() - psi); const vq = chuan(W - w0) / Math.max(dt, .001)
    lac += (kep(-vq * v * .075, -.3, .3) * C.nghieng - lac) * Math.min(1, dt * 5); laiG += (kep(vq / Math.max(1.4, v) * 1.15, -.5, .5) - laiG) * Math.min(1, dt * 7); for (const x of X.banhXe) x.rotation.x += v * dt / H.banh[1]
    O.l = l; O.r = r; O.v = v; datXe(); dat(); may(true); if (M) M.chay({ v, day, an: document.hidden, trong: false }); return true
  }
  // máy quay từ sau xe, gọi trong k.may
  const mayQuay = dt => {
    if (!bat) return; const ru = .0022 * Math.sin(t * 40) * (v > .3 ? 1 : .5) + .005 * Math.sin(t * 6) * Math.min(1, v / 6); X.than.position.y = ru; X.dh && X.dh.ve(v * 3.6)
    k.nguoiXe = NG.dat(X, { dt, v, laiG, lac, nhin, trong: false, voLang: 0, mauMu: MU[ma] }); const pit = k.cam.rotation.x; if (v > 1) pitN = pit * (1 - Math.min(1, dt * 1.2)); else pitN = pit; const w = W + nhin; if (Math.abs(chuan(w - goc)) > 2.4) goc = w; goc += chuan(w - goc) * Math.min(1, dt * 5)
    const x = 3.5 + .06 * v, fx = -Math.sin(goc), fz = -Math.cos(goc); PB.set(P.x - fx * x, Math.max(.6, 2.02 - pit * 1.7) + ru * .6, P.z - fz * x); EU.set(kep(pit - .1, -1, .9), goc, -lac * .14); k.cam.position.copy(PB); k.cam.quaternion.setFromEuler(EU)
    X.mP.color.setScalar(1.6); X.mH.color.setRGB(v < O.v0 - .02 || v < .05 ? 1.6 : .95, .02, .015); O.v0 = v; vet.visible = true; den.userData.giu = 'vieng'; den.color.set(0xffe9c4); den.distance = 22; den.intensity = 15; den.position.set(P.x - Math.sin(W) * 6.5, 2.1, P.z - Math.cos(W) * 6.5)
  }
  return {
    X, O, chay, mayQuay, get P() { return P }, get W() { return W }, get yen() { return yen }, get bat() { return bat },
    len(d, l0, r0, o = {}) { duong = d; l = l0; r = rT = r0; v = o.v || 0; psi = lac = laiG = nhin = pitN = 0; dich = o.dich ?? d.dai; tran = o.tran ?? 1e9; xeT = o.xe || null; W = theo(); goc = W; bat = true; yen = 0; O.l = l; O.r = r; O.v = v; X.goc.visible = true; datXe(); dat() },
    datTran(x) { tran = x }, datDich(x) { dich = x },
    xuong() { bat = false; may(false); vet.visible = false; NG.thoi(); k.nguoiXe = false; den.userData.giu = 0; den.intensity = 0; X.mP.color.setScalar(.16); X.mH.color.setRGB(.12, .02, .015) },
    // dựng xe ở một chỗ, chống nghiêng
    dung(x, z, w) { P.set(x, 0, z); W = w; lac = -.13; laiG = .35; X.goc.visible = true; datXe(); lac = laiG = 0 },
    coi() { const a = loa(); if (a) coiXe(C.tieng, a) },
    // điểm buộc hàng sau yên, điểm treo ghi đông, trong khung của X.than và X.laiR
    choBuoc: () => [0, (H.ngoi.hong[1] - .1), H.ngoi.hong[0] - H.giua - .52], choTreo: () => { const [z, y, x] = H.ngoi.tay[0]; return [x - .07, y - .06, z - H.giua + .06] },
    bo() { this.xuong(); bong.removeFromParent(); vet.removeFromParent(); vet.geometry.dispose(); vet.material.map.dispose(); vet.material.dispose(); X.bo() }
  }
}
