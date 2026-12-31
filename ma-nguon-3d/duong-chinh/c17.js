// Chợ Viềng (chương 17): tối mùng 7 chạy xe từ làng ra chợ đêm Viềng Phủ, mua cây, thịt bò, cái may, rồi chở về. Tư liệu và mức chắc chắn: CHO-VIENG.md.
// Tự thêm: lời thoại, giá xu, mặt bằng rút gọn, quãng đường rút còn chừng một phút, bạn đi cùng là Hoàng. Phủ Dầy chỉ nhắc bằng lời và thấy mái ở xa.
import * as T from 'three'
import * as D from './main.js'
import { HOANG, doCua } from './ban_be.js'
import { Nguoi, taoKich, taoTieng, taoQuang, kep, em } from './c3_chung.js'
import * as TK from './taikhoan.js'
import { them, bot } from './kho_do.js'
import { denNgay } from './khu_vuc.js'
import { boVan, van, ngau, Xay } from './c17_xay.js'
import { KHU_CHO, boCho, DANG, QUAY, XE_MINH, diDuoc } from './c17_cho.js'
import { KHU_DEM, boDem, DEM, DEM_VE, lang } from './c17_duong.js'
import { taoDam, taoDongXe } from './c17_dam.js'
import { taoLai, xeDi } from './c17_lai.js'
import { CAY, BO, MAY, THEM, NOI, hinhCay, hinhMay, hinhThit, nhoCay, CHO_CAY } from './c17_cay.js'
import { VIEC, NOI_THEM } from './dang_ky.js'
const { V, pt } = D, PI = Math.PI, $ = i => document.getElementById(i)
const S0 = 218, S1 = 372, L_LANG = lang(S0, S1)          // quãng đường làng, từ ngõ nhà ra phía ngã tư
const GIO0 = 21 * 60 + 20
const BB = 'Bác bán cây', AB = 'Anh hàng bò', CT = 'Cô hàng mây tre', CX = 'Cụ bán đồ xưa', BN = 'Bà hàng nước', CK = 'Chị hàng kẹo', TX = 'Chú trông xe'

export const tao = k => {
  const K = taoKich(k), kt = taoTieng(k)
  let G = null, ng = {}, dam = null, dong = null, lai = null, quang = null, khoi = null, troiSang = null, tay = null, tren = {}, chan = []
  let st = moiSt(), noiO = '', tG = 0, hanDen = 0, hanQ = 0, hopThoai = 0, coi = 0, gioC = '', quaDem = false, may3 = null, ganQ = [], tCho = 0, nhip = 0
  function moiSt() { return { cay: -1, bo: -1, may: [], them: [], tra: 0, noiGia: 0 } }
  const keu = (t, c, g = 1.6 + c.length * .052) => { k.noi(t + ': ' + c, g + .3); const p = ng[t]; if (p && p.g.visible) { p.noi(Math.min(g, .6 + c.length * .05)); p.nhinDi = k.cam.position } return g }
  const noi = function* (t, c) { const g = keu(t, c); let q = 0, b = 0; const f = () => { b = 1 }; k.ren.domElement.addEventListener('pointerup', f, { once: true }); yield dt => (q += dt) > g || q > .6 && b; k.ren.domElement.removeEventListener('pointerup', f); yield .15 }

  // ===== dựng, dọn =====
  const dung = () => {
    if (G) return; DANG.mo = true; if (!$('lxvc')) { const c = document.createElement('style'); c.id = 'lxvc'; c.textContent = '.lxv #nnhay,.lxv #nvong{display:none!important}'; document.head.append(c) } G = new T.Group(); G.name = 'chuong17'; k.sc.add(G)
    const P = (t, o, x, z, ry, tu = 'dung', y = 0) => { const p = new Nguoi({ ...o, ct: 1 }); ng[t] = p; p.tuThe(tu); p.dat(x, y, z, ry); p.x0 = [x, z, ry]; p.g.visible = false; G.add(p.g) }
    P(HOANG, doCua(HOANG), 0, 0, 0)
    P(BB, { da: '#c08a62', ao: '#4f5a3c', quan: '#39404f', toc: '#8d8a84', nhan: 1, mu: 'luoi', mauMu: '#3a4a40' }, 841.6, 564.7, -2.5)
    P(AB, { da: '#c9946c', ao: '#8a2f2a', quan: '#2b2d38', tapde: '#e8e4da' }, 823.9, 574.3, 0)
    P(CT, { da: '#e2b08a', ao: '#b8324c', quan: '#2b2d38', kieu: 'bui', k: .93, co: 'khan', khan: '#f0e6d6' }, 869, 583.2, -2.2)
    P(CX, { da: '#c08a62', ao: '#5a4a3a', quan: '#3a3630', toc: '#d8d5ce', nhan: 1, rau: '#d8d5ce', k: .95, mu: 'len', mauMu: '#4a3a30' }, 804.7, 604.5, PI / 2, 'thap')
    P(BN, { da: '#c98f68', ao: '#5b2a4b', quan: '#1b1a1e', kieu: 'khan', toc: '#c8c4bc', nhan: 1, k: .92, nu: 1 }, 788.6, 575, .1, 'thap')
    P(CK, { da: '#e6b48e', ao: '#e2a83c', quan: '#39404f', kieu: 'buoc', k: .93, nu: 1 }, 797.6, 586, PI)
    P(TX, { da: '#c9946c', ao: '#3f4a3a', quan: '#39404f', nhan: 1, mu: 'coi', mauMu: '#5a6340' }, 892, 575.4, 1.2)
    lai = taoLai(k, G); dong = taoDongXe(k, 16); G.add(dong.G); dong.G.visible = false
    // đám đông: người đi hai chiều phố, trong vườn cây, trong ngõ; người đứng xem trước quầy
    const R = ngau(404), ds = [], di = (a, b, n, ben, tre = .08) => { for (let i = 0; i < n; i++) ds.push({ x: a[0], z: a[1], ry: 0, tuyen: [a, b], ben: R.r(...ben), v: R.r(.55, 1.05), tre: R() < tre, om: R() < .3 ? (R() < .6 ? 1 : 2) : 0 }) }
    di([753, 580], [886, 580], 120, [.15, 2.45]); di([840, 549.5], [840, 578], 7, [-.6, .6]); di([848.4, 549.5], [848.4, 578], 9, [-.9, .9]); di([808.5, 584], [808.5, 626], 14, [.2, 1.6]); di([887, 579.5], [913, 579.5], 7, [.2, 2])
    for (let i = 0; i < 90; i++) { const ben = R() < .5 ? -1 : 1, x = R.r(754, 880); if (ben < 0 && x > 835 && x < 853 || ben > 0 && x > 804 && x < 813 || Object.values(QUAY).some(q => Math.abs(q.x - x) < 2.4 && (q.z - 580) * ben > 0)) continue; ds.push({ x, z: 580 + ben * R.r(2.75, 3.1), ry: (ben < 0 ? PI : 0) + R.r(-.4, .4), tre: R() < .1, om: 0 }) }
    dam = taoDam(k, ds, { gan: 6.5, tranGan: 7, xaGon: 340 }); G.add(dam.G); { const m = van().m, a = new Xay(), b = new Xay(); a.tien([[.07, 0], [.12, .08], [.08, .2], [.04, .24]], 0, -.12, 0, '#c8ccc8', 6); a.la(0, .06, 0, .62, .8, 'la', 3); b.tien([[.02, -.3], [.1, -.2], [.13, 0], [.07, .16], [.1, .22]], 0, 0, 0, '#d29a38', 7, 'dan'); b.hop(.1, .05, .04, 0, .1, .13, '#e0202c'); dam.themOm(a.gop([], .5), m, 14, 1.05); dam.themOm(b.gop([], .5), m, 12, .95) } dam.G.visible = false
    quang = taoQuang(72, k); G.add(quang); troiSang = sang(); G.add(troiSang)
    khoi = taoKhoi(); G.add(khoi.p); tay = new T.Group(); k.cam.add(tay)
    G.traverse(o => { o.userData.khongChan = true })
    for (const t of [BB, CT, CX, TX]) { const p = ng[t], q = { x: p.x0[0], z: p.x0[1], r: .42, khi: () => noiO === 'cho' }; chan.push(q); window.LANG.DTD.DONG.push(q) }
    { const q = { x: XE_MINH.x, z: XE_MINH.z, r: .6, khi: () => noiO === 'cho' }; chan.push(q); window.LANG.DTD.DONG.push(q) }
  }
  const don = () => {
    if (!G) return; const DO = window.LANG.DTD.DONG; for (const q of chan) DO.splice(DO.indexOf(q), 1); chan = []
    lai.bo(); dong.bo(); dam.bo(); k.cam.remove(tay); boHang(); for (const o of [tay, G]) o.traverse(m => { if (m.isPoints || m.isSprite) { m.material.map && m.material.map.dispose(); m.material.dispose() } if (m.geometry && !m.geometry.userData.chung && !m.isSprite && m.geometry.type !== 'PlaneGeometry') m.geometry.dispose() }); troiSang.geometry.dispose()
    k.sc.remove(G); boCho(); boDem(); boVan(); G = lai = dong = dam = quang = khoi = troiSang = tay = null; ng = {}; DANG.mo = false
  }
  // khoảng trời sáng phía chợ, luôn đặt trong tầm nhìn
  const sang = () => { const c = document.createElement('canvas'); c.width = 128; c.height = 64; const g = c.getContext('2d'), q = g.createRadialGradient(64, 64, 2, 64, 64, 62); q.addColorStop(0, 'rgba(255,168,84,1)'); q.addColorStop(.3, 'rgba(255,128,52,.62)'); q.addColorStop(.62, 'rgba(255,104,40,.2)'); q.addColorStop(1, 'rgba(255,110,50,0)'); g.fillStyle = q; g.fillRect(0, 0, 128, 64); const tx = new T.CanvasTexture(c); tx.colorSpace = T.SRGBColorSpace; const m = new T.Sprite(new T.SpriteMaterial({ map: tx, blending: T.AdditiveBlending, depthWrite: false, fog: false, transparent: true, opacity: 0 })); m.center.set(.5, 0); m.scale.set(120, 34, 1); m.visible = false; return m }
  // khói bếp nướng, hơi nước chè, sương là là
  const taoKhoi = () => {
    const c = document.createElement('canvas'); c.width = c.height = 48; const g = c.getContext('2d'), q = g.createRadialGradient(24, 24, 1, 24, 24, 23); q.addColorStop(0, 'rgba(255,240,220,.5)'); q.addColorStop(1, 'rgba(255,240,220,0)'); g.fillStyle = q; g.fillRect(0, 0, 48, 48)
    const n = 54, A = new Float32Array(n * 3), b = new T.BufferGeometry(), R = ngau(88), H = Array.from({ length: n }, (_, i) => ({ t: R() * 6, k: i < 34 ? 0 : 1, x: 0, z: 0, i: i % 4 })), NG = [[868.5, 576], [872, 584], [805, 576], [789, 575.2]]
    b.setAttribute('position', new T.BufferAttribute(A, 3).setUsage(T.DynamicDrawUsage)); const p = new T.Points(b, new T.PointsMaterial({ map: new T.CanvasTexture(c), size: 1.7, transparent: true, opacity: .16, depthWrite: false, color: '#ffd9b0' })); p.frustumCulled = false; p.visible = false
    return { p, buoc(dt) { H.forEach((h, i) => { h.t += dt; if (h.k) { if (h.t > 9 || !h.x) { h.t = R() * 5; h.x = k.cam.position.x + R.r(-22, 22); h.z = k.cam.position.z + R.r(-22, 22) } A[i * 3] = h.x + h.t * .2; A[i * 3 + 1] = .5 + .1 * h.t; A[i * 3 + 2] = h.z } else { if (h.t > 5) h.t -= 5; const o = NG[h.i]; A[i * 3] = o[0] + Math.sin(h.t + i) * .12 * h.t + (i % 5) * .1; A[i * 3 + 1] = .95 + h.t * .55; A[i * 3 + 2] = o[1] + Math.cos(i) * .06 * h.t } }); b.attributes.position.needsUpdate = true } }
  }

  // ===== ánh sáng =====
  const MAU = new T.Color(), chonDen = (ds, x, z) => { may3 = []; const L = ds.filter(q => (q[0] - x) ** 2 + (q[2] - z) ** 2 < 260).sort((a, b) => (a[0] - x) ** 2 + (a[2] - z) ** 2 - (b[0] - x) ** 2 - (b[2] - z) ** 2); for (const q of L) { if (may3.length >= (lai.bat ? k.den.length - 1 : k.den.length)) break; if (may3.every(p => (p[0] - q[0]) ** 2 + (p[2] - q[2]) ** 2 > 14)) may3.push(q) } }
  const denDom = dt => {
    const K_ = noiO === 'cho' ? KHU_CHO : noiO === 'duong' ? KHU_DEM : null; hanDen -= dt; hanQ -= dt; const c = k.cam.position, w = k.cam.rotation.y
    if (K_ && K_.den && hanDen <= 0) { hanDen = .35; chonDen(K_.den, c.x - Math.sin(w) * 2.5, c.z - Math.cos(w) * 2.5) }
    if (K_) k.den.forEach((q, i) => { if (q.userData.giu === 'vieng') return; q.userData.giu = 1; const n = may3 && may3[i]; if (n && q.i0 !== n) { q.i0 = n; q.intensity = 0; q.position.set(n[0], n[1] - .15, n[2]); q.color.copy(MAU.setRGB(n[3], n[4], n[5])); q.distance = 15 } const d = n ? Math.min(13, n[6] * 3.4) : 0; q.intensity += (d - q.intensity) * Math.min(1, dt * 5) })
    if (hanQ <= 0) { hanQ = .22; ganQ = []; for (const X of [KHU_CHO, KHU_DEM]) if (X.quang) for (const q of X.quang) { const d = (q[0] - c.x) ** 2 + (q[2] - c.z) ** 2; if (d < 19000) ganQ.push([d, q]) } if (lai && dong.G.visible) for (const a of dong.ds) if (!a.an && a.x) { const t = a.h > 0 ? [a.x + Math.sin(a.w) * .7, .8, a.z + Math.cos(a.w) * .7, 1, .08, .03, .3, 0] : [a.x - Math.sin(a.w) * .7, .95, a.z - Math.cos(a.w) * .7, 1, .92, .7, .75, 0]; t.xe = a; ganQ.push([(a.x - c.x) ** 2 + (a.z - c.z) ** 2, t]) } ganQ.sort((a, b) => a[0] - b[0]); ganQ.length = Math.min(72, ganQ.length) }
    for (let i = 0; i < 72; i++) { const g = ganQ[i]; if (!g) { quang.dat(i, null, '#000', 0, 0); continue } const q = g[1], a = q.xe; if (a) { const s = a.h > 0 ? 1 : -1; q[0] = a.x + s * Math.sin(a.w) * .7; q[2] = a.z + s * Math.cos(a.w) * .7 } const xa = Math.min(1, 1.25 - Math.sqrt(g[0]) / 130); quang.dat(i, { x: q[0], y: q[1], z: q[2] }, MAU.setRGB(q[3], q[4], q[5]), q[6] * .62, (q[7] ? .3 + .12 * Math.sin(tG * 9 + i * 2.3) : .3) * Math.max(.1, xa)) }
    quang.buoc()
  }
  const khongKhi = x => { const f = k.sc.fog; if (x === 'cho') { k.he.color.set('#ffdcb8'); k.he.groundColor.set('#7a5a40'); k.he.intensity = 1.35; f.color.setRGB(.05, .034, .026); f.near = 20; f.far = 135 } else if (x === 'duong') { k.he.color.set('#7a8cc8'); k.he.groundColor.set('#3a342c'); k.he.intensity = 1.2; f.color.setRGB(.022, .024, .042); f.near = 25; f.far = 150 } else k.anhSang() }

  // ===== hàng đã mua: cầm tay, buộc xe =====
  const boHang = () => { for (const t in tren) { const o = tren[t]; o.removeFromParent(); o.geometry.dispose() } tren = {} }
  const cam = () => { boHang(); if (st.cay >= 0) { const o = tren.cay = hinhCay(st.cay); o.scale.setScalar(.62); o.position.set(.36, -.62, -.78); tay.add(o) } if (st.bo >= 0) { const o = tren.bo = hinhThit(); o.scale.setScalar(.8); o.position.set(-.4, -.26, -.62); tay.add(o) } if (st.may.length) { const o = tren.may = hinhMay(st.may[0]); o.scale.setScalar(.55); o.position.set(-.27, -.24, -.62); tay.add(o) } for (const t in tren) tren[t].castShadow = false }
  const buocXe = (t, u = 1) => { let o = tren[t]; const X = lai.X; if (t === 'cay') { if (!o) o = tren.cay = hinhCay(st.cay); if (o.parent !== X.than) { X.than.add(o); o.scale.setScalar(1) } const [x, y, z] = lai.choBuoc(); o.position.set(x + (1 - u) * .7, y + (1 - u) * .3, z); o.rotation.set(-.12 * u, .6, 0) } else { if (!o) o = tren[t] = t === 'bo' ? hinhThit() : hinhMay(st.may[0]); if (o.parent !== X.laiR) { X.laiR.add(o); o.scale.setScalar(t === 'bo' ? .95 : .8) } const [x, y, z] = lai.choTreo(); o.position.set(t === 'bo' ? -x : x, y + (1 - u) * .25, z) } o.visible = true }
  const buocHet = () => { boHang(); if (st.cay >= 0) buocXe('cay'); if (st.bo >= 0) buocXe('bo'); if (st.may.length) buocXe('may') }

  // ===== mua bán =====
  const dem3 = () => (st.cay >= 0) + (st.bo >= 0) + (st.may.length > 0), con = () => [st.cay < 0 && 'cây', st.bo < 0 && 'thịt bò', !st.may.length && 'cái may'].filter(Boolean)
  const bao = () => { const c = con(); k.thanh(dem3() / 3, c.length ? 'Còn mua: ' + c.join(', ') : 'Đủ cả rồi, ra lấy xe') }
  const CHUC = { [BB]: ['Bác bán rẻ lấy may. Chúc nhà cháu cả năm xanh tốt nhé!', 'Trồng chỗ nào thoáng ấy, sang Giêng tưới ít thôi.'], [AB]: ['Của em đây. Đầu năm chúc cả nhà khoẻ như trâu!'], [CT]: ['Chị bán lấy may, em mua lấy may. Năm mới đầy giỏ nhé!'], [CX]: ['Cầm lấy cho may. Năm sau lại xuống với cụ.'], [CK]: ['Kẹo nhà làm đấy, chúc em cả năm ngọt ngào!'] }
  const tra = (m, gia) => { TK.cong(-gia); st.tra += gia; them({ ma: m.ma, ten: m.ten, noi: NOI, hinh: m.hinh }); kt.keng(1900, .05, .35); kt.keng(2500, .035, .3, .07) }
  // hỏi một quầy: ds món [mục, chỉ số]; trả chỉ số đã mua hoặc -1
  const hang = function* (t, cau, ds, dacBiet) {
    hopThoai = 1; k.khoa = true; k.viec(''); const xu = TK.nay().tien, re = Math.min(...ds.map(q => q[0].gia))
    if (xu < re && dacBiet) { const i = yield* dacBiet(); hopThoai = 0; k.khoa = false; return i }
    for (; ;) {
      const c = yield* K.hoi(cau, [...ds.map(([m]) => ({ nhan: m.ten, phu: m.phu })), { nhan: 'Để xem thêm đã' }]); if (c >= ds.length) { keu(t, 'Ừ, cứ xem thoải mái.', 2); break }
      const [m, i] = ds[c]; if (TK.nay().tien < m.gia) { yield* noi(t, 'Món này ' + m.gia + ' xu. Còn ' + TK.nay().tien + ' xu thì lấy món nhỏ hơn cũng được mà.'); continue }
      if (m.loi) yield* noi(t, m.loi); const d = yield* K.hoi(m.ten + ', ' + m.gia + ' xu', [{ nhan: 'Lấy cái này' }, { nhan: 'Xem món khác' }]); if (d) continue
      tra(m, m.gia); if (!st.noiGia) { st.noiGia = 1; k.noi('Người ta nói một giá, mình trả đúng giá. Chợ Viềng ít ai cò kè.', 4); yield 3 } const L = CHUC[t]; yield* noi(t, L[st.tra % L.length]); hopThoai = 0; k.khoa = false; tG += 60; return i
    } hopThoai = 0; k.khoa = false; return -1
  }
  const xong = () => { cam(); bao(); if (!con().length && !st.du) { st.du = 1; k.noi('Đủ cả rồi. Ra bãi buộc đồ lên xe thôi.', 5) } }
  const MUA = {
    cay: { chu: 'Xem cây giống', co: () => st.cay < 0, *lam() { const i = yield* hang(BB, 'Năm nay mang cây gì về?', CAY.map((m, i) => [m, i]), function* () { yield* noi(BB, 'Hết xu rồi à? Cầm lấy cây khế con này, bác biếu lấy may.'); them({ ...CAY[3], noi: NOI, so: 1 }); return 3 }); if (i >= 0) { st.cay = i; xong() } } },
    bo: { chu: 'Mua thịt bò', co: () => st.bo < 0, *lam() { const i = yield* hang(AB, 'Bê thui hay thịt tươi đây em?', BO.map((m, i) => [m, i]), function* () { yield* noi(AB, 'Cân này bạn em trả rồi. Cậu đội mũ len ngồi hàng nước ấy.'); them({ ...BO[2], noi: NOI, so: 1 }); return 2 }); if (i >= 0) { st.bo = i; xong() } } },
    may: { chu: 'Xem đồ mây tre', co: () => !st.may.includes(0) || !st.may.includes(1), *lam() { const i = yield* hang(CT, 'Lấy cái gì cho may nào?', [0, 1].filter(i => !st.may.includes(i)).map(i => [MAY[i], i]), function* () { yield* noi(CT, 'Đầu năm ai lại về tay không. Chị cho cái giỏ con này, cầm lấy may.'); them({ ...MAY[1], noi: NOI, so: 1 }); return 1 }); if (i >= 0) { st.may.push(i); xong() } } },
    xua: { chu: 'Xem đồ xưa', co: () => !st.may.includes(2) || !st.may.includes(3), *lam() { const i = yield* hang(CX, 'Đồ này đều qua tay người ta dùng rồi đấy.', [2, 3].filter(i => !st.may.includes(i)).map(i => [MAY[i], i]), function* () { yield* noi(CX, 'Xem thôi cũng được. Cái liềm cùn này cụ cho, về mài lại mà dùng.'); them({ ...MAY[2], noi: NOI, so: 1 }); return 2 }); if (i >= 0) { st.may.push(i); xong() } } },
    keo: { chu: 'Mua quà vặt', co: () => st.them.length < 2, *lam() { const i = yield* hang(CK, 'Kẹo lạc, tò he đây. Mua cho các em ở nhà đi!', [0, 1].filter(i => !st.them.includes(i)).map(i => [THEM[i], i]), function* () { yield* noi(CK, 'Thử miếng kẹo vụn này đi, không lấy xu đâu.'); return -1 }); if (i >= 0) st.them.push(i) } },
    che: { chu: 'Ngồi với ' + HOANG, co: () => true, *lam() {
      hopThoai = 1; k.khoa = true; k.viec(''); yield* noi(BN, 'Ngồi xuống đây cháu, uống chén chè cho ấm.'); kt.rot(.9); yield .6; const c = yield* K.hoi(HOANG + ' đẩy chén chè sang', [{ nhan: 'Cậu mua được gì rồi?' }, { nhan: 'Sao người ta chuộng đồ cũ thế?' }, { nhan: 'Có lên phủ không?' }])
      if (c === 0) { yield* noi(HOANG, 'Hai con dao với cái nơm. Mẹ tớ dặn thế, tớ chỉ đi xách thôi.') } if (c === 1) { yield* noi(BN, 'Người bán coi như bán cái rủi đi, người mua coi như mua cái may về. Bán rủi mua may là thế.'); yield* noi(HOANG, 'Nên cái liềm cùn cũng có người mua đấy.') } if (c === 2) yield* noi(HOANG, 'Đông lắm, chen từ chập tối. Nhà tớ hôm trước lên rồi, hôm nay đi chợ thôi.')
      if (st.cay < 0) yield* noi(HOANG, 'Cây giống ở vườn phía bên kia đường, gần cổng ấy.'); else if (st.bo < 0) yield* noi(HOANG, 'Chưa mua thịt bò à? Hàng ở ngay dãy này, quá lên phía cổng.'); else if (!st.may.length) yield* noi(HOANG, 'Còn thiếu cái lấy may. Hàng mây tre sát cổng, đồ xưa thì trong ngõ thắp đèn dầu.'); hopThoai = 0; k.khoa = false } }
  }

  // ===== đặt cảnh =====
  const hienNguoi = (...L) => { for (const t in ng) ng[t].g.visible = L.includes(t) }
  const vaoCho = () => { cuoi(false); noiO = 'cho'; k.tenCho = 'Chợ Viềng'; khongKhi('cho'); denNgay(840, 580); dam.G.visible = true; khoi.p.visible = true; dong.G.visible = false; troiSang.visible = false; lai.xuong(); lai.dung(XE_MINH.x, XE_MINH.z, -PI / 2 - .2); ng[HOANG].tuThe('dung'); k.moi = { cho: 1, nuoc: 0, den: 0, dem: true }; hanDen = hanQ = 0; dam.buoc(.01, 0, 0) }
  const vaoDuong = ve => { noiO = 'duong'; k.tenCho = 'Đường ra chợ Viềng'; khongKhi('duong'); denNgay(1390, 582); denNgay(ve ? 930 : 1200, 580); denNgay(840, 580); dam.G.visible = true; khoi.p.visible = false; dong.G.visible = true; hienNguoi(); k.moi = { cho: ve ? .3 : .12, nuoc: 0, den: 0, dem: true }; hanDen = hanQ = 0 }
  const vaoLang = () => { cuoi(false); noiO = 'lang'; k.tenCho = ''; k.anhSang(); dam.G.visible = khoi.p.visible = troiSang.visible = false; dong.G.visible = true; k.moi = null; for (const q of k.den) if (q.userData.giu) { q.userData.giu = 0; q.i0 = null } }
  const gio = x => { if (x !== gioC) { gioC = x; k.gio(x) } }
  const cuoi = x => document.body.classList.toggle('lxv', x)
  const dieu = () => {
    cuoi(true); k.lai = (d, a, b) => lai && lai.chay(d, a, b); k.may = d => lai && lai.mayQuay(d) }
  // chạy một quãng: d đường, từ l0 tới dich; loi: [[l, người, câu], ...]
  const quang_ = function* (d, l0, dich, loi, mat, gan, tran) {
    k.khoa = false; k.tuDi(false); dong.xep(d, l0, mat, gan); lai.len(d, l0, 1.2, { dich, xe: dong }); dieu(); let i = 0, nhac = 0; const con = [...loi]; k.viec('Bóp còi', () => { coi = .5; lai.coi() })
    yield dt => { const l = lai.O.l; if (con.length && l > con[0][0]) { const [, t, c] = con.shift(); keu(t, c); k.noi(t + ': ' + c, 5) } if (tran) lai.datTran(tran(l)); if (lai.yen > 3.2 && !nhac) { nhac = 1; k.noi('Đẩy cần lên để chạy, gạt ngang để lách.', 4) } if (lai.yen > 9) { nhac = 0 } troi(l, d); return l > dich - 5.5 }
    k.viec('')
  }
  // gần chợ thì sương ngả màu đèn và nhìn được xa hơn, cổng chợ mới hiện ra từ xa
  const canGan = l => { const u = kep((l - 190) / 200, 0, 1), f = k.sc.fog; f.far = 150 + 130 * u; f.color.setRGB(.022 + .034 * u, .024 + .012 * u, .042 - .014 * u) }
  const troi = (l, d) => { if (d !== DEM) { troiSang.visible = false; if (d === DEM_VE) canGan(d.dai - l); return } canGan(l); const c = k.cam.position, x = 860 - c.x, z = 580 - c.z, a = Math.hypot(x, z), q = Math.min(135, a); troiSang.position.set(c.x + x / a * q, 0, c.z + z / a * q); troiSang.visible = true; troiSang.material.opacity = kep((a - 40) / 120, 0, 1) * (.4 + .6 * kep(1 - a / 520, 0, 1)); troiSang.scale.set(170, 44 + 26 * kep(1 - a / 520, 0, 1), 1) }

  // ===== các chặng =====
  const B = [
    // 0: bạn tới rủ
    function* () {
      if (st.tra || st.cay >= 0) hoan(); boHang(); vaoLang(); dong.G.visible = false; k.may = null; k.lai = null; k.khoa = false; k.diToi(S0 - 6, -.9, 0, 0); gio('Tối mùng 7 tháng Giêng'); { const p = pt(S0 - .6, -1.5), q = L_LANG.tai(0); hienNguoi(HOANG); const h = ng[HOANG]; h.tuThe('dung'); h.dat(p.x, 0, p.z, q.w); const x = pt(S0 + .8, .9); lai.dung(x.x, x.z, q.w) }
      k.noi('Cơm tối xong, ' + HOANG + ' dựng xe ngoài ngõ gọi.', 4); yield 2.2; yield* noi(HOANG, 'Đi chợ Viềng không? Cả năm có mỗi đêm nay thôi đấy!')
      const c = yield* K.hoi('Đi không?', [{ nhan: 'Đi chứ!', phu: 'Lấy xe luôn' }, { nhan: 'Chợ ấy bán gì?', phu: 'Nghe kể đã' }]); if (c) { yield* noi(HOANG, 'Cây giống, dao cuốc, thịt bò, đồ đồng, thứ gì cũng có. Bán cả đêm, sáng mùng 8 là tan.'); yield* noi(HOANG, 'Đi là để mua lấy may, nên chẳng mấy ai trả giá. Mua cái giỏ con thôi cũng được.') } else yield* noi(HOANG, 'Nhanh lên không tắc đường. Càng khuya càng đông.')
      if (xeDi().doi) { k.noi('Đường xa lại còn chở cây, mượn con Wave cho tiện.', 3.4); yield 2.6 } yield* K.bam('Lên xe'); return 1
    },
    // 1: chạy trong làng
    function* () { yield* K.toi(() => { boHang(); vaoLang(); hienNguoi(); lai.len(L_LANG, 1, 1.2) ; dieu() }, 350); gio('Tối mùng 7, 20 giờ'); yield* quang_(L_LANG, 1, L_LANG.dai, [[6, HOANG, 'Bám theo tớ nhé. Ra khỏi làng là lên đường lớn.'], [90, HOANG, 'Nhà nào cũng có người đi, xe máy ra hết rồi.']], () => 0); return 2 },
    // 2: đường đêm
    function* () { yield* K.toi(() => { boHang(); vaoDuong(); lai.len(DEM, 14, 1.2); dieu() }, 700); gio('Tối mùng 7, hơn 9 giờ'); yield* quang_(DEM, 14, DEM.dai - 2, [[40, HOANG, 'Đường đông dần rồi đấy. Xe trước chậm thì bóp còi mà lách.'], [185, HOANG, 'Thấy chưa? Cả khoảng trời đằng kia sáng lên. Chợ đấy.'], [330, HOANG, 'Hai bên đường người ta bày hàng rồi. Đi chậm thôi.'], [420, HOANG, 'Gửi xe bãi này, vào trong chỉ đi bộ được thôi.']], l => .35 + .65 * l / DEM.dai, true, l => l > 330 ? Math.max(3.2, 8 - (l - 330) / 22) : 99); return 3 },
    // 3: gửi xe
    function* () {
      yield* K.toi(() => { k.lai = null; k.may = null; vaoCho(); cam(); const h = ng[HOANG]; hienNguoi(TX, HOANG); h.dat(888.8, 0, 571.4, .6); k.khoa = true; k.dungTai(890.4, 574.4, Math.PI * .28, 0) }, 700); tCho = 0; tG = 0; gio('Đêm mùng 7, 21 giờ 20'); yield .8; yield* noi(TX, 'Dựng gọn vào cháu. Nhớ hàng nhớ lối, lát ra khỏi tìm.')
      yield* noi(HOANG, 'Tớ vào hàng nước ngồi giữ chỗ. Cậu cứ đi một vòng: cây này, thịt bò này, với lấy một món cho may.'); yield* K.di(1.5, u => { const e = em(u); k.dungTai(890.4 + .4 * e, 574.4 + 5.2 * e, PI * .28 + PI * .22 * e, 0) }); return 4
    },
    // 4: đi chợ
    function* (lui) {
      if (lui || noiO !== 'cho') yield* K.toi(() => { k.lai = null; k.may = null; vaoCho(); cam(); k.khoa = false; const q = lui && st.cho || [887.2, 579.4]; k.dungTai(q[0], q[1], PI / 2, 0) }, 500); { const h = ng[HOANG]; h.tuThe('thap'); h.dat(790.3, 0, 576, -2.2) } for (const t in ng) ng[t].g.visible = true; k.khoa = false; bao(); let veX = 0
      for (; !veX;) {
        let o = null; yield () => { const p = window.LANG.DTD.S; o = null; let m = 2.5; for (const t in QUAY) { const q = QUAY[t], d = Math.hypot(q.x - p.x, q.z - p.z); if (d < m && MUA[t].co()) { m = d; o = t } } const dx = Math.hypot(XE_MINH.x - p.x, XE_MINH.z - p.z); if (dx < 2.6) o = 'xe'; st.bam = st.bam && st.bam === o ? st.bam : ''; const chu = o === 'xe' ? (dem3() || st.them.length ? 'Buộc đồ, ra về' : 'Lấy xe về') : o ? MUA[o].chu : ''; k.viec(chu, chu ? () => { st.bam = o; K.lam++ } : null); return st.bam }
        o = st.bam; st.bam = ''; k.viec(''); { const p = window.LANG.DTD.S; st.cho = [p.x, p.z] }
        if (o !== 'xe') { quayVe(o); yield* MUA[o].lam(); continue }
        k.khoa = true; hopThoai = 1; if (!st.may.length && !st.them.length && st.cay < 0 && st.bo < 0) { yield* noi(TX, 'Về tay không à? Đi Viềng ai cũng cầm lấy một món cho may chứ.'); k.khoa = false; hopThoai = 0; continue }
        if (con().length) { const c = yield* K.hoi('Còn thiếu ' + con().join(', '), [{ nhan: 'Đi mua nốt' }, { nhan: 'Thôi, về luôn' }]); if (!c) { k.khoa = false; hopThoai = 0; continue } } veX = 1; hopThoai = 0
      } return 5
    },
    // 5: buộc đồ lên xe
    function* () {
      yield* K.toi(() => { if (noiO !== 'cho') vaoCho(); k.thanh(null); boHang(); lai.dung(XE_MINH.x, XE_MINH.z, -PI / 2 - .2); hienNguoi(HOANG, TX); const h = ng[HOANG]; h.tuThe('dung'); h.dat(889.1, 0, 568.6, 2.6); k.khoa = true; k.lai = null; k.dungTai(892.3, 564.6, PI + .4, 0); const P = V(892.1, 1.66, 564.7), n = V(890.5, .92, 567.7); k.may = () => { k.cam.position.copy(P); k.cam.lookAt(n) } }, 500); gio(quaDem ? 'Sang mùng 8, gần 1 giờ sáng' : 'Đêm mùng 7, gần 12 giờ')
      if (st.cay >= 0) { keu(HOANG, 'Cây để sau yên, tớ giữ cho.'); yield* K.bam('Đặt cây lên yên'); yield* K.di(.7, u => buocXe('cay', em(u))); kt.moc(); yield* K.bam('Quấn dây chun'); for (let i = 0; i < 3; i++) { kt.xoet ? kt.xoet() : kt.quet(); yield* K.di(.28, u => { tren.cay.rotation.z = .05 * Math.sin(u * PI) * (i % 2 ? 1 : -1) }) } }
      if (st.bo >= 0 || st.may.length) { yield* K.bam(st.may.length ? 'Treo ' + (st.may[0] === 1 ? 'giỏ' : st.may[0] === 0 ? 'đó' : 'đồ') + ' lên ghi đông' : 'Treo gói thịt'); yield* K.di(.6, u => { if (st.bo >= 0) buocXe('bo', em(u)); if (st.may.length) buocXe('may', em(u)) }); kt.moc() }
      yield* noi(HOANG, st.cay === 2 ? 'Cây thế mà cũng chở được. Đi từ từ thôi nhé!' : 'Chắc rồi đấy. Về thôi, sương xuống lạnh rồi.'); yield* K.bam('Nổ máy về'); return 6
    },
    // 6: đường về
    function* () { yield* K.toi(() => { k.thanh(null); vaoDuong(true); lai.len(DEM_VE, 40, 1.2); buocHet(); dieu() }, 600); gio(quaDem ? 'Sang mùng 8' : 'Rạng ngày mùng 8'); yield* quang_(DEM_VE, 40, 330, [[52, HOANG, 'Người ta vẫn còn đang xuống kia kìa.'], [190, HOANG, 'Sang năm lại đi nhé. Rủ cả Thủy với Vân.']], l => .7 - .5 * l / DEM.dai); return 7 },
    // 7: về tới ngõ
    function* () {
      if (st.cay >= 0) nhoCay(st.cay); yield* K.toi(() => { k.lai = null; lai.xuong(); boHang(); vaoLang(); dong.G.visible = false; hienNguoi(); k.khoa = true; k.diToi(CHO_CAY.s - 3, -1.6, 0, 0); const q = L_LANG.tai(0), x = pt(CHO_CAY.s + 1.8, -2.1); lai.dung(x.x, x.z, q.w); const A = pt(CHO_CAY.s - 3.1, -1.5, 1.6), B2 = pt(CHO_CAY.s - 2.3, -1.9, 1.45), n = pt(CHO_CAY.s + .5, -3.3, -.45); let t = 0; k.may = dt => { t = Math.min(1, t + dt / 5); k.cam.position.lerpVectors(A, B2, em(t)); k.cam.lookAt(n) }; if (st.bo >= 0) buocXe('bo'); if (st.may.length) buocXe('may') }, 700); gio('Rạng sáng mùng 8'); yield 1.2; k.noi(st.cay >= 0 ? CAY[st.cay].ten + ' đặt tạm trước ngõ, sáng ra trồng.' : 'Về tới ngõ, cả làng ngủ yên.', 4); yield 3.4
      const L = []; if (st.cay >= 0) L.push(CAY[st.cay].ten.toLowerCase() + ' đứng trước ngõ'); if (st.bo >= 0) L.push(st.bo === 0 ? 'bê thui để trưa cả nhà ăn' : 'thịt bò để sáng nấu phở'); if (st.may.length) L.push(MAY[st.may[0]].ten.toLowerCase() + ' treo trong nhà lấy may'); if (st.them.length) L.push('còn ' + THEM[st.them[0]].ten.toLowerCase() + ' cho bé Na'); const c = L.join(', ')
      k.ket('Phiên chợ một đêm', c[0].toUpperCase() + c.slice(1) + '. Chợ tan rồi, sang năm mùng 7 lại họp.', [['Đi lại phiên chợ', () => chay(0, moiSt())], ['Dạo trong làng', () => k.veTruoc()], ['Về màn đầu', () => k.veDau()]])
    }]
  // nhìn về phía quầy khi mua
  const quayVe = t => { const q = QUAY[t], p = window.LANG.DTD.S, w = Math.atan2(-(q.n[0] - p.x), -(q.n[1] - p.z)); k.dungTai(p.x, p.z, w, t === 'che' || t === 'xua' ? -.28 : -.06) }
  // lùi về trước lúc đi chợ thì trả lại xu, cất lại hàng
  const hoan = () => { if (st.tra) TK.cong(st.tra); if (st.cay >= 0) bot(CAY[st.cay].ma); if (st.bo >= 0) bot(BO[st.bo].ma); for (const i of st.may) bot(MAY[i].ma); for (const i of st.them) bot(THEM[i].ma); st = moiSt() }
  const chay = (i, s2) => { if (s2) st = s2; hopThoai = 0; k.dongChon(); K.chang(i); K.bat(function* () { let j = i, lui = 1; for (; j < B.length;) { K.chang(j); const r = yield* B[j](lui && j === i && !s2); lui = 0; if (r === undefined) return; j = r } }) }
  const lui = () => K.lui(i => { if (i < 3) hoan(); if (i === 3) i = 3; chay(i) })

  const o = {
    ten: 'Chợ Viềng', mota: 'Chợ đêm mùng 7, mua lấy may', anDan: true, trongVung: () => false,
    bat() { st = moiSt(); quaDem = false; k.datDem(true); dung(); chay(0, st) },
    buoc(dt) {
      if (!G) return; tG += dt; K.buoc(dt); if (!G) return; const c = k.cam.position, S = window.LANG.DTD.S; coi = Math.max(0, coi - dt)
      if (dong.G.visible && lai.bat) dong.buoc(dt, lai.O.l, lai.O.r, lai.O.v, coi > 0)
      if (dam.G.visible) dam.buoc(dt, S.x, S.z); if (khoi.p.visible) khoi.buoc(dt)
      const thay = {}; for (const t in ng) { const p = ng[t]; if (!p.g.visible && !p.xa) continue; const d = Math.hypot(p.g.position.x - c.x, p.g.position.z - c.z), x = d > 15; if (noiO === 'cho' && K.vt === 4) { p.g.visible = !x; p.xa = x } else p.xa = false; if (p.g.visible) { p.nhinDi = d < 4.5 ? c : p.noiT > 0 ? p.nhinDi : null; p.buoc(dt, k.gioU.value) } }
      if (noiO === 'cho' && K.vt === 4) { tCho += dt; const m = GIO0 + Math.floor(tG / 2.1 / 5) * 5, m2 = Math.min(m, 25 * 60 + 30), h = Math.floor(m2 / 60) % 24, p = m2 % 60; gio((m2 >= 1440 ? 'Sang mùng 8, ' : 'Đêm mùng 7, ') + (h || 12) + ' giờ' + (p ? ' ' + p : '')); if (m2 >= 1440 && !quaDem && !hopThoai) { quaDem = true; k.noi('Quá nửa đêm, sang mùng 8 rồi. Có người đợi đến giờ này mới mua, bảo thế mới may.', 6) }
        nhip -= dt; if (nhip < 0) { nhip = 2.5 + Math.random() * 5; const x = Math.random(); if (x < .45) rao(); else if (x < .7) kt.cuoi(1); else kt.keng(900 + Math.random() * 900, .012, .5) } }
      denDom(dt)
    },
    tat() { K.tat(); cuoi(false); k.lai = null; k.nguoiXe = false; k.tenCho = ''; const xa = noiO === 'cho' || noiO === 'duong'; noiO = ''; gioC = ''; don(); for (const q of k.den) { q.userData.giu = 0; q.i0 = null; q.intensity = 0; q.distance = k.DT ? 22 : 17 } k.anhSang(); if (xa) k.diToi(S0 - 8, -1, 0, 0) },
    lui,
    // cho cảnh mở đầu và ảnh bìa: dựng sẵn một chỗ, không chạy chuyện
    thu(t) { dung(); K.tat(); k.khoa = true; k.viec(''); k.noi(''); k.thanh(null); if (t === 'duong') { vaoDuong(); k.lai = null; dong.xep(DEM, 300, () => .9, true); lai.len(DEM, 300, 1.2); lai.O.v = 6; k.may = null; dong.buoc(.02, 300, 1.2, 6, false); k.cam.position.set(1092, 3, 592); troi(300, DEM) } else { vaoCho(); lai.X.goc.visible = true; for (const n in ng) ng[n].g.visible = true; ng[HOANG].tuThe('thap'); ng[HOANG].dat(790.3, 0, 576, -2.2); const p = { cho: [880, 580], cay: [840.4, 560], xua: [808, 598] }[t] || [880, 580]; k.dungTai(p[0], p[1], PI / 2, 0) } hanDen = hanQ = 0 },
    get st() { return st }, get K() { return K }, get lai() { return lai }, get noiO() { return noiO }, get nguoi() { return ng }, chay
  }
  // tiếng rao xa xa, chỉ là giọng nguyên âm, không thành lời
  const rao = () => { const f = Math.random() < .5 ? 210 + Math.random() * 60 : 130 + Math.random() * 30; [0, .26, .5].forEach((t, i) => kt.giong(f * (1 + i * .05), i === 2 ? .5 : .2, .018, t, 620 + i * 90, 1150, f * (i === 2 ? .92 : 1.05))) }
  return o
}
// chỗ vào chương khi đi dạo: tối ở quãng ngõ nhà, và trong danh sách nơi đến
VIEC.push({ gan: (s, d) => s > 212 && s < 222 && Math.abs(d) < 4 && window.LANG.trang().dem, chu: 'Đi chợ Viềng với ' + HOANG, lam: () => window.LANG.mo(17) })
NOI_THEM.push({ ten: 'Chợ Viềng (đêm mùng 7)', s: 218, d: -1, y: 0, ch: 17, nhom: 'Ngoài làng' })
