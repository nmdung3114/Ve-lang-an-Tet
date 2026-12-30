// Chương 15 "Ông Công ông Táo": sáng 23 tháng Chạp, bày lễ ở bếp, thắp hương, hoá mũ áo rồi mang cá chép ra ngòi thả
import * as D from './main.js'
import { chanBuoc, mMin, Nguoi, tayMinh, taoKich, taoQuang, taoTieng, dungKhoi, kep, em, tron, goc } from './c3_chung.js'
import * as N from './c4_nha.js'
import * as S from './c8_dong.js'
import * as X from './c15_do.js'
import { taoTieng as tiengNuoc } from './c7_tieng.js'
import { taoNutGiu } from './c15_nut.js'
import { taoGon } from './c15_nuoc.js'
import { taoCa } from './c15_ca.js'
const { T, PI, V, sc, WY, pt, at } = D
const GOC = V(-250, 0, 700), $ = i => document.getElementById(i)
// khung bến nước: x ra ngòi, -z là xuôi đường
const [, tB] = at(X.BEN.s), pB = pt(X.BEN.s, X.BEN.d, 0), MB = new T.Matrix4().makeBasis(V(-tB.z, 0, tB.x), V(0, 1, 0), V(-tB.x, 0, -tB.z)).setPosition(pB.x, 0, pB.z)
const NH = (x, y, z) => V(x, y, z).add(GOC), BN = (x, y, z) => V(x, y, z).applyMatrix4(MB), QB = new T.Quaternion().setFromRotationMatrix(MB)

export const tao = k => {
  const K = taoKich(k), kt = taoTieng(k), kn = tiengNuoc(k), NUT = taoNutGiu(), { DT, den } = k
  const G = new T.Group(), B = new T.Group(), R = new T.Group(), ng = {}, o = {}, khac = []
  G.position.copy(GOC); B.applyMatrix4(MB); for (const g of [G, B, R]) { g.visible = false; sc.add(g) }
  let xong = false, troi, quang, tay, gon, an = [], luu = null, noi = '', bat = false
  // đặt một món vào nhóm
  const them = (t, m, cha = G, x = 0, y = 0, z = 0, ry = 0) => { m.position.set(x, y, z); m.rotation.y = ry; cha.add(m); o[t] = m; return m }
  const BEP = .845, CHO = { mu: [NH(-9.13, 1.4225, 2.92), PI / 2, .82], qua: [NH(-8.98, BEP, 1.86), PI / 2, 1.05], mam: [NH(-9.02, BEP, 2.52), PI / 2, .82], chau: [NH(-8.98, BEP, 3.2), 0, .9] }
  // dựng một lần: nhà, góc bếp, bến, người, đồ cầm tay
  const dung = () => {
    troi = sc.children.find(m => m.isMesh && m.material.isShaderMaterial && m.geometry.type === 'SphereGeometry')
    them('nha', N.nhaNgoi()); them('tho', N.banTho()); them('do', N.doDac()); them('san', N.san(DT)); G.add(X.lich23())
    them('bep', X.gocBep()); them('hoa', S.hoaMo(0), G, -9.14, 1.4225, 1.78).scale.setScalar(.8)
    them('luaBep', N.lua(k.gioU, .3, .24), G, -8.93, .86, 1.38); o.luaBep.u.to.value = .75
    them('lo', S.loHoa(), G, -5.45, 0, 3.0); for (const i of [0, 1]) them('lua' + i, N.lua(k.gioU, .5 - .08 * i, .55 - .1 * i), G, -5.45, .07, 3.0 + .05 * i)
    them('cho', N.cho(), G, -2.6, 0, 4.6, -1.0)
    for (const [t, n] of [['kNoi', 3], ['kHuong', 4], ['kLo', 5]]) { o[t] = N.khoi(n, 0xeeeae2); R.add(o[t]) }
    them('ben', X.benNuoc(), B)
    // đồ lễ cầm tay
    them('mu', X.boMu(), R); them('qua', S.dia5(), R); them('mam', N.mamCung(), R); them('chau', X.chau(), R)
    them('nTay', S.nenHuong(3), R); them('nBat', S.nenHuong(3), R)
    o.ca = [0, 1, 2].map(i => { const c = taoCa('do', [.82, .92, 1.02][i]); c.k0 = [.82, .92, 1.02][i]; R.add(c); return c })
    o.caKhac = [0, 1, 2].map(i => { const c = taoCa('do', .9 + .1 * i); c.visible = false; c.than.castShadow = false; R.add(c); return c })
    o.vong = new T.Mesh(new T.RingGeometry(.86, 1, 40).rotateX(-PI / 2), new T.MeshBasicMaterial({ color: 0xffd25a, transparent: true, opacity: .8, depthWrite: false, depthTest: false, side: 2, toneMapped: false })); o.vong.renderOrder = 5; R.add(o.vong)
    // người
    const P = (t, a) => { const p = new Nguoi(a); ng[t] = p; p.ten = t; p.y0 = 0; G.add(p.g); chanBuoc(p); chanDi(p, false, 0) }
    P('Mẹ', { da: '#e2b08a', ao: '#9c2f4a', quan: '#2b2d38', kieu: 'bui', k: .93, co: 'len', khoa: 0 })
    P('Na', { da: '#ecbd98', ao: '#e2506a', quan: '#3f4a66', kieu: 'hai', k: .64, dauTo: 1.22, phao: 1, co: 'khan', khan: '#fff0d8' })
    // các nhà khác ở bến
    const H = (a, x, y, z, hx, hz, lam, tu = 'dung') => { const p = new Nguoi(a); p.tuThe(tu); p.dat(x, y, z, Math.atan2(hx - x, hz - z)); p.lam = lam; B.add(p.g); khac.push(p); return p }
    const y = X.BEN.y
    H({ da: '#d6a580', ao: '#6d4a7a', quan: '#23262e', kieu: 'khan', nhan: 1, toc: '#cfcac2', k: .9, co: 'len' }, 1.95, y, -2.25, 4, -2.3, 'tha', 'thap')
    H({ ao: '#e2a83c', quan: '#3a3f4a', k: .62, dauTo: 1.22, mu: 'len' }, 1.65, y, -3.0, 3.4, -2.4, 'xem')
    H({ ao: '#35507a', quan: '#2a2d36', mu: 'luoi' }, 1.95, y, 2.3, 4, 2.1, 'tha', 'thap')
    H({ ao: '#c25574', quan: '#39404f', kieu: 'dai', k: .93, da: '#e2b08a' }, 1.2, y, 2.75, 3.5, 2.0, 'chap')
    H({ ao: '#5a5f70', quan: '#33353c', nhan: 1, toc: '#b9b5ac', k: .97 }, -.75, 0, -2.5, 3, -2, 'bung')
    H({ ao: '#6d8a5a', quan: '#2b2f40', kieu: 'buoc', k: .92, da: '#e6b48e' }, -.9, 0, -3.3, 3, -2.4, 'xem')
    for (const [i, m] of [[0, '#c9803a'], [2, '#b9443a'], [4, '#c3ccd2']]) { const c = X.chau(.17, m); khac[i].chau = c; B.add(c) }
    tay = tayMinh('#2f4a78'); tay.dai = tay.t.map(q => { const m = dungKhoi(g => g.ong([0, .28, 0], [0, 1.3, 0], .062, .075, '#2f4a78', 12), mMin); q.add(m); return m }); R.add(tay); quang = taoQuang(36, k); R.add(quang); gon = taoGon(R); xong = true
  }
  // chân bước có gối lúc đi, đứng yên thì dùng chân liền
  const chanDi = (p, d, t) => { for (const c of p.cd) c.visible = d; if (p.ch.dung) p.ch.dung.visible = !d && p.tu === 'dung'; if (!d) return; const f = t * (5.4 / p.k); for (const i of [0, 1]) { const a = f + i * PI; p.cd[i].rotation.x = -Math.sin(a) * .46; p.cd[i].g.rotation.x = .12 + .75 * Math.max(0, Math.cos(a + .35)) } p.g.position.y = p.y0 + Math.abs(Math.cos(f)) * .02; p.tay(0, -.25, -.03, .06 + .2 * Math.sin(f)); p.tay(1, .25, -.03, .06 - .2 * Math.sin(f)) }

  // ----- máy quay theo trạm (toạ độ thế giới), vẫn vuốt nhìn quanh nhẹ được
  let cA = null, cB = null, cT = 1, cG = 1, cL = 0, lx = 0, ly = 0, pN = 0, pBo = 0, cui = 0, lac = 0
  const neo = () => bat ? k.diToi(1250, 0, 0, 0) : k.diToi(X.BEN.s, -2.6, 0, 0)
  const hienTai = () => { if (!cB) return null; const e = cL ? cT : em(cT); return { p: cA.p.clone().lerp(cB.p, e), t: cA.t.clone().lerp(cB.t, e) } }
  const toiCam = (p, t, g = 1.5, lin = 0) => { const v = k.vt(); lx = cB ? kep(goc(v.yaw), -1.3, 1.3) : 0; ly = cB ? kep(pN, -.7, .7) : 0; pBo = 1; cA = hienTai() || { p, t }; cB = { p, t }; cG = g; cL = lin; cT = g ? 0 : 1; neo() }
  const may = dt => {
    const y0 = goc(k.vt().yaw), p0 = pBo ? 0 : k.cam.rotation.x; pBo = 0; pN = p0; cT = cG ? Math.min(1, cT + dt / cG) : 1
    const c = hienTai(), e = em(cT), t = k.gioU.value, d = c.t.clone().sub(c.p), b = Math.atan2(-d.x, -d.z), a = Math.atan2(d.y, Math.hypot(d.x, d.z)), bn = cL && cT < 1 ? Math.sin(t * 6.2) * .02 : 0
    k.cam.position.set(c.p.x + Math.sin(t * .6) * .005, c.p.y + Math.sin(t * .9) * .006 + bn - cui * .12, c.p.z)
    k.cam.rotation.set(kep(a + kep(p0, -.7, .7) + ly * (1 - e) - cui * .34, -1.35, 1.2), b + kep(y0, -1.35, 1.35) + lx * (1 - e), 0, 'YXZ'); k.cam.updateMatrixWorld()
  }
  // hướng và điểm trước máy quay
  const HC = (x, y, z) => V(x, y, z).applyQuaternion(k.cam.quaternion), TC = (x, y, z) => HC(x, y, z).add(k.cam.position)

  // ----- người
  const dat = (t, cha, x, y, z, hx, hz) => { const p = ng[t]; cha.add(p.g); p.tuThe('dung'); p.y0 = y; p.g.visible = true; p.dat(x, y, z, Math.atan2(hx - x, hz - z)); p.cui = 0; p.nhinDi = null; p.di = null; p.lam = null; p.vui = 0; p.noiT = 0; chanDi(p, false, 0); return p }
  const keu = (t, chu, g = 3.4, cuoi) => { k.noi(t + ': ' + chu, g); const p = ng[t]; if (p) { p.noi(Math.min(g - .5, .7 + chu.length * .055)); p.nhinDi = k.cam.position } if (cuoi) kt.cuoi(cuoi) }
  const thoi = () => { for (const t in ng) ng[t].nhinDi = null }

  // ----- trạng thái
  let che = '', hien = 0, ganNen = 0, khoiTay = 0, het = 0, chup = 0, luaV = 0, luaD = 0, TAN = [], viTay = V(0, 0, 0), chop = 0, vongT = 0
  // kéo đồ lễ bằng ngón tay: dang là món đang cầm
  let keoT = null, dang = '', xongDat = false, kx = 0, ky = 0
  const chieu = p => { const q = p.clone().project(k.cam), r = k.ren.domElement.getBoundingClientRect(); return [r.left + (q.x + 1) / 2 * r.width, r.top + (1 - q.y) / 2 * r.height] }
  // thả chậu cá
  const NAC = [[.36, .62, 1.7], [.42, .64, 2.1], [.47, .66, 2.5]] // khoảng xanh thấp, cao và số giây giữ êm cho mỗi con
  const F = { bat: false, i: 0, ng: 0, v: 0, q: 0, so: 0, nuoc: 3, cho: 0, tre: 0, dich: null, quay: 0, tong: 0 }
  const giuTha = { pid: null, y0: 0, n0: 0, keo: false, xuong: 0 }

  // ngón tay trên màn: kéo đồ ở bếp, nghiêng chậu ở bến; chặn không cho vuốt xoay hình lúc đó
  const cv = k.ren.domElement
  addEventListener('pointerdown', e => {
    if (e.target !== cv || !bat && !B.visible) return
    if (dang && !xongDat && keoT === null) { keoT = e.pointerId; const [x, y] = chieu(TC(0, -.2, -.8)); kx = Math.abs(e.clientX - x) < 190 && Math.abs(e.clientY - y) < 130 ? x - e.clientX : 0; ky = kx ? y - e.clientY : -20; K.lam++; keoToi(e); e.stopImmediatePropagation(); e.preventDefault() }
    else if (F.bat && giuTha.pid === null) { giuTha.pid = e.pointerId; giuTha.y0 = e.clientY; giuTha.n0 = F.ng; giuTha.keo = false; giuTha.xuong = 1; e.stopImmediatePropagation(); e.preventDefault() }
  }, true)
  addEventListener('pointermove', e => {
    if (e.pointerId === keoT) { keoToi(e); e.stopImmediatePropagation() }
    else if (e.pointerId === giuTha.pid) { if (Math.abs(e.clientY - giuTha.y0) > 12 && !giuTha.keo) { giuTha.keo = true; giuTha.y0 = e.clientY; giuTha.n0 = F.ng } if (giuTha.keo) F.dich = kep(giuTha.n0 + (e.clientY - giuTha.y0) / (innerHeight * .5), 0, 1); e.stopImmediatePropagation() }
  }, true)
  const thaTay = e => {
    if (e.pointerId === keoT) { keoT = null; const [x, y] = chieu(CHO[dang][0]); if (e.type === 'pointerup' && Math.hypot(e.clientX + kx - x, e.clientY + ky - y) < Math.max(70, innerHeight * .2)) xongDat = true; e.stopImmediatePropagation() }
    else if (e.pointerId === giuTha.pid) { giuTha.pid = null; giuTha.xuong = 0; giuTha.keo = false; F.dich = null; e.stopImmediatePropagation() }
  }
  addEventListener('pointerup', thaTay, true); addEventListener('pointercancel', thaTay, true)
  let dx = 0, dy = 0 // vị trí ngón, đơn vị -1..1
  const keoToi = e => { const r = cv.getBoundingClientRect(); dx = (e.clientX + kx - r.left) / r.width * 2 - 1; dy = 1 - (e.clientY + ky - r.top) / r.height * 2 }

  // ----- đổi chỗ: vào nhà thì ẩn làng, ra ngoài thì trả lại
  const vaoNha = () => {
    if (bat) return; bat = true; B.visible = false; G.visible = true; an = []
    for (const m of sc.children) if (m !== G && m !== R && m !== troi && m.visible && !m.isLight && !m.userData.giuLai && m.type !== 'Object3D') { m.visible = false; an.push(m) }
    const c = k.nang.shadow.camera; luu = [c.left, c.right, c.top, c.bottom]; c.left = c.bottom = -12; c.right = c.top = 12; c.updateProjectionMatrix(); k.nang.castShadow = true
  }
  const raNgoai = () => {
    if (bat) { bat = false; G.visible = false; an.forEach(m => m.visible = true); an = []; const c = k.nang.shadow.camera;[c.left, c.right, c.top, c.bottom] = luu; c.updateProjectionMatrix(); luu = null; for (const l of den) { l.userData.giu = 0; l.distance = DT ? 22 : 17 } k.anhSang() }
    B.visible = true
  }
  const THU = ['mu', 'qua', 'mam', 'chau']
  // dựng lại cảnh đúng như lúc bắt đầu việc i
  const datViec = i => {
    K.chang(i); k.dongChon(); k.viec(''); che = dang = ''; keoT = null; hien = cui = chup = 0; thoi(); het = i > 1 ? .7 : 0; ganNen = khoiTay = 0; TAN = []; luaV = luaD = i === 2 ? .3 : 0; F.bat = false; NUT.don(); giuTha.pid = null; giuTha.xuong = 0
    if (i < 3) { vaoNha(); const c = k.nang.shadow.camera, b = i < 2 ? 4.6 : 9; c.left = c.bottom = -b; c.right = c.top = b; c.updateProjectionMatrix(); chop = 0 } else raNgoai()
    noi = i < 2 ? 'Bếp nhà mình' : i < 3 ? 'Sân nhà mình' : 'Bến ngòi'; k.gio('Sáng 23 tháng Chạp')
    THU.forEach(t => { const m = o[t], [p, r, s] = CHO[t]; m.visible = i > 0 && i < 3; m.position.copy(p); m.rotation.set(0, r, 0); m.scale.setScalar(s) })
    o.mu.mu.forEach(m => { m.visible = true; m.position.copy(m.p0); m.rotation.set(0, 0, 0); m.scale.setScalar(1) })
    o.nTay.visible = false; o.nBat.visible = i === 2; if (i === 2) o.nBat.position.copy(NH(...X.MIENG_LU.toArray())); o.vong.visible = false
    o.ca.forEach((c, j) => { c.visible = i > 0; c.tha = 0; c.position.set(0, -50, 0); c.scale.setScalar(1); c.rotation.set(0, j * 2.1, 0) }); o.caKhac.forEach(c => { c.visible = false; c.boi = 0 })
    if (i === 0) { dat('Mẹ', G, -8.2, 0, 3.95, -9.0, 2.9); dat('Na', G, -8.1, 0, 1.0, -9.0, 2.0); toiCam(NH(-6.72, 1.66, 2.5), NH(-9.2, 1.18, 2.46), 0) }
    if (i === 1) { dat('Mẹ', G, -8.05, 0, 3.6, -9.2, 2.35).lam = 'chap'; dat('Na', G, -8.05, 0, 1.15, -9.2, 2.35).lam = 'chap'; toiCam(NH(-7.1, 1.62, 2.4), NH(-9.2, 1.4, 2.37), cB ? 1.3 : 0) }
    if (i === 2) { dat('Mẹ', G, -6.25, 0, 2.2, -5.45, 3.0); dat('Na', G, -5.05, 0, 2.05, -5.45, 3.0); o.mu.visible = false; toiCam(NH(-4.5, 1.5, 4.75), NH(-5.55, .62, 2.75), 0) }
    if (i === 3) { o.chau.visible = true; dat('Na', B, -5.2, 0, 11.2, -4, 0).di = { x: -.9, z: 1.35, v: 1.42 }; dat('Mẹ', B, -6.6, 0, 11.8, -4, 0).di = { x: -2.3, z: 2.3, v: 1.36 }; toiCam(BN(-5.7, 1.6, 14.6), BN(-4.2, 1.15, 5), 0); toiCam(BN(-1.1, 1.6, .5), BN(3.2, -.5, -.5), 9.4, 1) }
    if (i === 4) { o.chau.visible = true; dat('Na', B, 2.02, X.BEN.y, -.98, 3, -.3).tuThe('thap'); dat('Mẹ', B, .9, X.BEN.y, 1.75, 3, 0); toiCam(BN(1.16, .3, .5), BN(2.95, -.82, -.55), cB && !bat ? 1.6 : 0); Object.assign(F, { bat: false, i: 0, ng: 0, v: 0, q: 0, so: 0, nuoc: 3, cho: 0, dich: null, quay: 0, tong: 0 }) }
  }

  // ----- thao tác dùng chung
  // cầm một món, kéo vào vòng sáng hoặc bấm nút
  const datMon = function* (t, nhan) {
    dang = t; che = 'mon'; hien = 0; xongDat = false; keoT = null; const m = o[t]; m.visible = true; m.keo = 0; K.dan(.5, u => { hien = em(u) })
    let bamN = false; k.viec(nhan, () => { bamN = true; K.lam++ }); yield () => xongDat || bamN; k.viec('')
    const [p, r, s] = CHO[t], a = m.position.clone(), r0 = m.rotation.y, s0 = m.scale.x, x0 = m.rotation.x; che = ''; dang = ''; keoT = null
    yield* K.di(bamN ? .75 : .35, u => { const e = em(u); m.position.lerpVectors(a, p, e); m.position.y += Math.sin(u * PI) * (bamN ? .1 : .03); m.rotation.set(x0 * (1 - e), r0 + goc(r - r0) * e, 0); m.scale.setScalar(tron(s0, s, e)) })
    kt.keng(t === 'mu' ? 760 : 520, .03, .2); if (t === 'chau') { kn.toe(.05); m.lac = 1 }
  }
  const vai = function* (l) { yield* K.di(1.3, u => { cui = em(u) * l }); yield .3; yield* K.di(1.1, u => { cui = (1 - em(u)) * l }) }

  // ----- năm việc
  const VIEC = [
    // bày lễ
    function* () {
      k.noi('Năm nay được nghỉ sớm, bạn về kịp cùng mẹ tiễn ông Táo.', 3.6); yield 3.4
      keu('Mẹ', 'Bếp mẹ lau rồi. Con bày lễ lên giúp mẹ.', 3.2); yield 1.2
      yield* datMon('mu', 'Đặt mũ áo lên kệ'); keu('Na', 'Ba cái mũ: hai ông, một bà!', 2.8, 1); yield .8
      yield* datMon('qua', 'Đặt đĩa quả'); yield .2
      keu('Mẹ', 'Mâm cỗ còn nóng, bưng cẩn thận.', 2.6); yield* datMon('mam', 'Đặt mâm cỗ'); yield .2
      o.ca.forEach(c => c.visible = true); keu('Na', 'Còn ba con cá chép nữa. Để em xem!', 2.8); ng.Na.nhin = o.chau; yield* datMon('chau', 'Đặt chậu cá'); ng.Na.nhin = null
      keu('Na', 'Nó há miệng chào em này!', 2.4, 2); ng.Na.vui = 1.4; yield 2.2
    },
    // thắp hương
    function* () {
      k.noi('Ba nén hương cho ông Công ông Táo.', 2.8); che = 'cham'; hien = ganNen = 0; K.dan(.6, u => { hien = em(u) }); yield .8
      yield* K.bam('Châm hương'); kt.xi(3000, 1, .35, .05); yield* K.di(.9, u => { ganNen = u }); khoiTay = 1
      yield* K.bam('Cắm ba nén'); const a = o.nTay.position.clone(), b = NH(...X.MIENG_LU.toArray()); o.nBat.visible = true; o.nBat.het(0); che = 'cam'
      yield* K.di(1.1, u => { o.nBat.position.lerpVectors(a, b, em(u)); o.nBat.position.y += Math.sin(u * PI) * .09; hien = 1 - kep(u * 1.4 - .4); viTay = o.nBat.position.clone() }); che = ''; ganNen = khoiTay = 0; kt.keng(880, .02, .9)
      yield* K.bam('Chắp tay'); che = 'chap'; yield* K.di(.7, u => { chup = em(u) }); k.noi('Mẹ đứng trước bếp, khấn nhỏ trong miệng.', 3); yield 1.6
      yield* vai(1); yield* vai(.8); yield* K.di(.5, u => { chup = 1 - em(u) }); che = ''
      ng.Mẹ.lam = ng.Na.lam = null; K.dan(9, u => { het = .7 * u })
      const c = yield* K.hoi('Trong lúc chờ hương tàn', [{ nhan: 'Hỏi mẹ chuyện cá chép' }, { nhan: 'Hỏi Na ước gì' }])
      if (!c) { keu('Mẹ', 'Ông Táo cưỡi cá chép lên trời, kể chuyện bếp núc một năm.', 3.8); yield 3.9; keu('Na', 'Thế chuyện em làm vỡ bát có kể không?', 3, 2); yield 3; keu('Mẹ', 'Có chứ. Nên từ giờ tới Tết phải ngoan.', 2.8, 1); yield 2.8 }
      else { keu('Na', 'Em ước ông Táo xin cho nhà mình về đông đủ.', 3.4); yield 3.5; keu('Mẹ', 'Thế thì được rồi còn gì. Anh con về sớm nhất nhà.', 3.2, 1); yield 3.2 }
      thoi(); yield () => het >= .69; keu('Mẹ', 'Hương sắp tàn rồi, hạ mũ áo xuống hoá thôi con.', 3); yield 1.2; yield* K.bam('Mang mũ áo ra sân')
    },
    // hoá mũ áo
    function* () {
      const L = NH(-5.45, .24, 3.0); luaD = .4; keu('Mẹ', 'Lửa bén rồi. Thả từng bộ một.', 2.8); che = 'ma'; o.mu.visible = true; o.mu.scale.setScalar(.72); K.dan(.5, u => { hien = em(u) })
      for (let i = 0; i < 3; i++) {
        yield* K.bam(['Hoá mũ áo', 'Thả bộ nữa', 'Thả nốt'][i]); const m = o.mu.mu[[0, 2, 1][i]], a = m.position.clone(), b = o.mu.worldToLocal(L.clone())
        yield* K.di(.85, u => { m.position.lerpVectors(a, b, em(u)); m.position.y += Math.sin(u * PI) * .22; m.rotation.set(u * 1.2, u * 2, 0); m.scale.setScalar(u > .8 ? (1 - u) * 5 + .001 : 1) }); m.visible = false
        luaD = .6 + .17 * i; kt.xi(1800, .8, .5, .05); for (let j = 0; j < 14; j++) TAN.push({ p: L.clone().add(V((Math.random() - .5) * .25, .1, (Math.random() - .5) * .25)), v: V((Math.random() - .5) * .3, .5 + Math.random() * .8, (Math.random() - .5) * .3), t: .8 + Math.random() })
        if (i === 0) keu('Na', 'Tàn bay lên kìa! Bay lên trời luôn!', 2.6, 1); if (i === 1) keu('Mẹ', 'Mỗi năm một bộ mới, ông Táo mặc cho tươm.', 2.8)
      }
      yield* K.di(.35, u => { hien = 1 - u }); che = ''; o.mu.visible = false; luaD = .15; yield 1.4
      keu('Mẹ', 'Giờ bưng chậu cá ra ngòi thả, cả làng đang ra đấy.', 3.2); yield 1; yield* K.bam('Bưng chậu cá đi')
    },
    // mang cá ra ngòi
    function* () {
      che = 'bung'; hien = 1; k.noi('Bưng chậu bằng hai tay, đi chậm cho nước khỏi sánh.', 3.4); yield 3.4; keu('Na', 'Đi khéo nhé, cá của em đấy!', 2.6); yield 3
      keu('Mẹ', 'Bà bên kia ngõ cũng đang thả kìa.', 2.6); yield () => cT >= 1; thoi(); yield* K.bam('Xuống bến')
    },
    // thả cá
    function* () {
      che = 'tha'; hien = 1; yield 1.5; thoi(); k.noi('Giữ để nghiêng chậu, buông thì chậu ngẩng lên. Giữ kim trong khoảng xanh.', 6)
      F.nuoc = 3; F.bat = true; giuTha.pid = null; NUT.nut('Giữ để nghiêng', () => { K.lam++ }); yield () => F.so >= 3 || F.nuoc <= 0
      F.bat = false; NUT.nut(''); NUT.thuoc(null)
      if (F.nuoc <= 0) { yield 1.1; NUT.dem(null); k.ket('Chậu cạn mất rồi', 'Cá quẫy mạnh quá, nước bắn hết ra bến. Múc chậu khác, nghiêng từ từ thôi.', [['Múc nước, thả lại', () => chay(4, 1)], ['Về màn đầu', () => k.veDau()]]); return }
      yield 1; NUT.dem(null); NUT.hieu('Cá về ngòi rồi', 1.6); keu('Na', 'Đi nhé! Sang năm lại về!', 3, 2); ng.Na.vui = 2; ng.Na.nhinDi = null
      che = 'buong'; o.chau.quaternion.copy(QB); o.chau.position.copy(BN(1.75, X.BEN.y, .62)); o.chau.nuoc.position.y = .03
      // ba con quẩn lại một vòng trước bến rồi cùng bơi đi
      const huong = BN(9, 0, -4).sub(BN(0, 0, 0)); o.ca.forEach((c, j) => { c.visible = true; c.tha = 0; c.boi = .001; c.position.copy(BN([3.35, 3.0, 3.1][j], WY, [-.75, -.35, -1.15][j])); c.rotation.set(0, Math.atan2(huong.x, huong.z) + (j - 1) * .3, 0); c.scale.setScalar(1.35); gon.gon(c.position.x, c.position.z, .8, 1.8, .7) })
      toiCam(BN(1.5, .3, .15), BN(4.6, -1.0, -1.15), 1.8); yield 3.2; keu('Mẹ', F.quay ? 'Thế là ông Táo có cái cưỡi rồi. Về dọn nhà đón Tết.' : 'Thả khéo lắm, chẳng con nào quẫy. Về dọn nhà đón Tết.', 3.6); yield 3.4
      k.ket('Ông Táo về trời', F.quay ? 'Ba con cá chép đã theo dòng ngòi. Nhà mình sang tuần Tết.' : 'Ba con cá trôi xuống êm ru, không con nào quẫy. Nhà mình sang tuần Tết.', [['Về làng 28 Tết', () => k.tiep(1)], ['Chơi lại từ đầu', () => chay(0, 1)], ['Về màn đầu', () => k.veDau()]])
    },
  ]
  // việc đổi chỗ thì tối màn rồi mới đặt cảnh
  function* kich(i0, mo) { if (mo) yield* K.toi(() => { cB = null; datViec(i0) }, 500); else datViec(i0); for (let i = i0; i < VIEC.length; i++) { if (i > i0) { if (i === 2 || i === 3) yield* K.toi(() => { cB = null; datViec(i) }); else datViec(i) } yield* VIEC[i]() } }
  const chay = (i, mo) => K.bat(() => kich(i, mo))

  // luật thả cá, chạy mỗi khung
  const tha = dt => {
    const c = NAC[Math.min(2, F.i)]; let [a, b, giay] = c; F.tong += dt
    if (F.i > 0) { const w = Math.sin(F.tong * .9) * .035 * F.i; a += w; b += w }
    if (!F.bat) { F.ng = Math.max(0, F.ng - dt * .9); F.hoang = 0; return } F.cho = Math.max(0, F.cho - dt)
    const g0 = F.ng, giu = F.cho <= 0 && (NUT.giu || giuTha.pid !== null && !giuTha.keo && (giuTha.xuong += dt) > 1.1)
    if (F.cho > 0) F.v = -1.3; else if (F.dich !== null) F.v = kep((F.dich - F.ng) * 7, -1.5, 1.5); else F.v += ((giu ? .62 : -.55) - F.v) * Math.min(1, dt * 6)
    F.ng = kep(F.ng + F.v * dt); if (F.ng <= 0 && F.v < 0) F.v = 0
    const xanh = F.ng >= a && F.ng <= b, voi = Math.max(0, F.ng - b) * 4.4 + (Math.abs(F.ng - g0) / dt > 1.15 ? 1.1 : 0)
    if (xanh && F.cho <= 0) F.q = Math.min(1, F.q + dt / giay); else if (F.ng < a * .6) F.q = Math.max(0, F.q - dt * .12)
    F.so0 = F.so0 || 0; F.hoang = kep((F.hoang || 0) + (voi > 0 && F.cho <= 0 ? voi * dt : -dt * .7))
    if (F.hoang >= 1) { // cá quẫy, nước bắn
      F.hoang = 0; F.cho = 1.1; F.dich = null; giuTha.pid = null; F.quay++; F.nuoc--; F.q = Math.max(0, F.q - .45); kn.toe(.3); kn.vo && kn.vo(.4); const p = o.chau.localToWorld(V(0, .13, 0)); gon.toe(p, 26, 1.9, 1.1); NUT.hieu('Cá quẫy!', .9); if (navigator.vibrate) navigator.vibrate(60)
      if (F.nuoc > 0) keu(F.nuoc > 1 ? 'Mẹ' : 'Na', F.nuoc > 1 ? 'Nghiêng nhẹ thôi con, cá hoảng rồi.' : 'Sắp hết nước rồi! Từ từ thôi!', 2.6)
    }
    if (F.q >= 1) { // một con trôi xuống
      const ca = o.ca[F.i], p = o.chau.localToWorld(V(0, .1, 0)).add(V(tB.z * -.3, 0, tB.x * .3)); ca.tha = .001; ca.p0 = ca.getWorldPosition(V(0, 0, 0)); ca.dich = BN(X.BEN.x + .42 + .1 * F.i, WY, -.15 + .22 * (F.i - 1)); void p
      F.so++; F.i++; F.q = 0; F.cho = .7; F.dich = null; giuTha.pid = null; NUT.hieu(['Một con rồi', 'Hai con rồi', 'Đủ ba con'][F.so - 1], .9)
      if (F.so === 1) keu('Na', 'Nó bơi kìa! Còn hai con nữa.', 2.4, 1); if (F.so === 2) keu('Mẹ', 'Con cuối to nhất, càng phải êm.', 2.4)
    }
    NUT.thuoc(F.ng, a, b, b + .16, F.cho > 0 ? 'Đợi cá yên' : F.ng > b ? 'Mạnh quá' : xanh ? 'Êm rồi, giữ thế' : 'Nghiêng thêm'); NUT.luc(F.q); NUT.gap(false)
    NUT.dem([['Đã thả', F.so + '/3'], ['Nước trong chậu', ['cạn', 'còn ít', 'vơi', 'đầy'][Math.max(0, F.nuoc)]]])
  }

  // ánh sáng: nắng sớm trong sân và bếp
  const sangNha = () => {
    const u = troi.material.uniforms; u.a.value.setRGB(.86, .78, .66); u.b.value.setRGB(.36, .52, .74); u.am.value.setRGB(.5, .3, .1); sc.fog.color.setRGB(.74, .72, .66); sc.fog.near = 40; sc.fog.far = 170
    k.he.color.setRGB(.9, .92, .96); k.he.groundColor.setRGB(.58, .47, .34); k.he.intensity = 3; k.nang.color.setRGB(1, .85, .62); k.nang.intensity = 2.7; k.ren.toneMappingExposure = .98
    const x = K.vt < 2 ? -8.4 : -6.5, y = K.vt < 2 ? 1.2 : 0; k.nang.target.position.copy(NH(x, y, 2.6)); k.nang.position.copy(NH(x + 40, y + 13.5, 2.6 + 20))
  }
  // đèn điểm dùng lại của game: lửa bếp, hắt sáng vào góc bếp, lửa hoá vàng
  const denS = (i, p, c, v, kc) => { const l = den[i]; if (!l) return; l.userData.giu = 1; l.position.copy(p); l.color.set(c); l.intensity = v; l.distance = kc }

  return {
    ten: 'Ông Công ông Táo', mota: 'Tiễn ông Táo, thả cá chép', anDan: true, thu: { F, chay: i => chay(i, 1), diem: () => ({ a: chieu(o[dang].position), b: chieu(CHO[dang][0]) }) },
    bat() { k.datDem(false); if (!xong) dung(); R.visible = true; k.khoa = true; cB = null; bat = false; vaoNha(); neo(); k.may = () => { }; chay(+window.LGTHU || 0, 0); this.buoc(0) },
    lui() { return R.visible && K.lui(i => chay(i, 1)) },
    buoc(dt) {
      if (!R.visible) return; const t = k.gioU.value; K.buoc(dt); if (!R.visible || !cB) return; may(dt); if ($('ten').textContent !== noi) $('ten').textContent = noi
      if (bat) { troi.position.copy(k.cam.position); sangNha(); chop -= dt; if (chop < 0) { chop = .15; k.nang.shadow.needsUpdate = true } }
      tha(dt)
      // người nhà
      for (const m in ng) {
        const p = ng[m], g = p.g.position; let d = false
        if (p.di) { const x = p.di.x - g.x, z = p.di.z - g.z, l = Math.hypot(x, z); if (l < .06) { p.di = null; p.nghi(); p.xoay = Math.atan2(3 - g.x, -g.z) } else { const v = Math.min(l, p.di.v * dt); g.x += x / l * v; g.z += z / l * v; p.xoay = Math.atan2(x, z); d = true } } if (!d) g.y = p.y0
        chanDi(p, d, t)
        if (p.vui > 0) { p.vui -= dt; g.y = p.y0 + Math.abs(Math.sin(t * 7)) * .1 * Math.min(1, p.vui); p.tay(0, -.24, .7, .2).tay(1, .24, .7, .2); if (p.vui <= 0) p.nghi() }
        else if (p.lam === 'chap') { p.tay(0, -.012, .36, .27).tay(1, .012, .36, .27); p.cui = .06 + cui * .45 } else if (!d) { p.nghi(); p.cui = 0 }
        if (p.nhin && p.nhin.visible) p.nhinDi = p.nhin.position; p.buoc(dt, t)
      }
      // các nhà khác ở bến: nghiêng chậu thả cá, bưng chậu chờ, chắp tay
      if (B.visible) khac.forEach((p, i) => {
        const u = (t * .11 + i * .37) % 1, c = p.chau
        if (p.lam === 'tha') { const n = Math.sin(kep((u - .35) / .4) * PI); p.cui = .42 + .1 * n; const h = V(0, .3 - .06 * n, .5 + .05 * n).applyAxisAngle(V(0, 1, 0), p.q).add(p.g.position); c.position.copy(h); c.rotation.set(.62 * n, p.q, 0, 'YXZ'); c.updateWorldMatrix(true, false); p.voi(0, c.localToWorld(V(-.17, .1, -.05))).voi(1, c.localToWorld(V(.17, .1, -.05))); if (u > .55 && !p.da) { p.da = 1; const q = BN(X.BEN.x + .5, WY, p.g.position.z - .1), x = o.caKhac[i ? 1 : 0]; gon.gon(q.x, q.z, .9, 1.8, .7); gon.toe(q, 8, 1.1, .5); kn.toe(.06); x.visible = true; x.boi = .001; x.position.copy(q); x.rotation.set(0, Math.atan2(BN(9, 0, 0).x - BN(0, 0, 0).x, BN(9, 0, 0).z - BN(0, 0, 0).z) + (i ? .5 : -.4), 0) } if (u < .3) p.da = 0 }
        else if (p.lam === 'bung') { p.tay(0, -.17, .06, .3).tay(1, .17, .06, .3); c.position.set(0, 1.06 * p.k, .36).applyAxisAngle(V(0, 1, 0), p.q).add(p.g.position); c.rotation.set(0, p.q, 0) }
        else if (p.lam === 'chap') { p.tay(0, -.012, .36, .27).tay(1, .012, .36, .27); p.cui = .1 + .12 * Math.max(0, Math.sin(t * .8)) }
        else { p.cui = .08; p.nghi() } p.buoc(dt, t)
      })
      // cá đã xuống nước bơi xa dần, mờ đi
      const boi = (c, y = WY + .012) => { c.boi += dt; const v = .22 + .3 * Math.exp(-c.boi * 1.2); c.rotation.y += Math.sin(c.boi * 1.4 + c.position.x) * dt * .35; c.position.x += Math.sin(c.rotation.y) * v * dt; c.position.z += Math.cos(c.rotation.y) * v * dt; c.position.y = y; c.than.scale.y = c.than.scale.x * .5; c.uon = .13; c.nhip = 9; const m = c.than.material; m.transparent = true; m.opacity = kep(1.15 - c.boi / 7) * .8; if (c.boi > 8) { c.visible = false; c.boi = 0 } if (Math.random() < dt * 1.3) gon.gon(c.position.x, c.position.z, .35, 1.3, .35); c.buoc(dt) }
      for (const c of o.caKhac) if (c.visible && c.boi) boi(c)
      gon.buoc(dt)
      // bàn tay mình và món đang cầm
      tay.visible = false; tay.dai.forEach(m => { m.visible = che === 'tha' || che === 'mon' && keoT !== null }); o.vong.visible = false; o.nTay.visible = che === 'cham'
      const Tm = (a, b, ea, eb) => { tay.visible = true; tay.t[0].visible = !!a; tay.t[1].visible = !!b; if (a) tay.dat(0, a, a.clone().add(HC(...(ea || [-.26, -.4, .3])))); if (b) tay.dat(1, b, b.clone().add(HC(...(eb || [.28, -.4, .3])))) }
      const yawC = k.cam.rotation.y
      if (che === 'mon') {
        // món theo ngón tay: càng gần vòng sáng càng lùi ra đúng độ sâu của chỗ đặt
        const m = o[dang], [p, r, s] = CHO[dang], w = { mu: .4, qua: .16, mam: .4, chau: .22 }[dang] * s, co = { mu: .7, qua: 1, mam: .62, chau: .8 }[dang]
        const nghi = TC(0, { mu: -.3, qua: -.24, mam: -.3, chau: -.33 }[dang] - .6 * (1 - hien), -.86); let P = nghi, e = 0
        if (keoT !== null) { const q = V(dx, dy, .5).unproject(k.cam).sub(k.cam.position).normalize(), z = p.clone().sub(k.cam.position), [a, b] = chieu(p), rr = cv.getBoundingClientRect(), l = Math.hypot((dx + 1) / 2 * rr.width + rr.left - a, (1 - dy) / 2 * rr.height + rr.top - b); e = 1 - kep((l - 20) / (innerHeight * .55)); P = q.multiplyScalar(tron(.92, z.length(), e * e)).add(k.cam.position) }
        m.keo += ((keoT !== null ? 1 : 0) - m.keo) * Math.min(1, dt * 12); m.vt0 = m.vt0 && m.vt0.lerp(P, Math.min(1, dt * (keoT !== null ? 18 : 7))) || P.clone(); if (hien < .98) m.vt0.copy(P); m.position.copy(m.vt0); m.rotation.set(.12 * (1 - e), yawC + goc(r - PI / 2 - (yawC - PI / 2)) * e + (dang === 'chau' ? 0 : 0), 0, 'YXZ'); m.scale.setScalar(tron(co, s, e))
        const f = m.scale.x / s; const ta = m.position.clone().add(HC(-w * f, .015, .05)), tb = m.position.clone().add(HC(w * f, .015, .05)), kq = (x, p) => TC(x, -.62, .1).sub(p).applyQuaternion(k.cam.quaternion.clone().invert()).toArray(); Tm(ta, tb, keoT !== null && kq(-.4, ta), keoT !== null && kq(.4, tb))
        vongT += dt; o.vong.visible = true; o.vong.position.copy(p); o.vong.position.y += .012; const R0 = { mu: .4, qua: .2, mam: .4, chau: .27 }[dang] * (1 + .04 * Math.sin(vongT * 5)); o.vong.scale.set(dang === 'mu' ? .24 : R0, 1, R0); o.vong.material.opacity = .65 + .3 * Math.sin(vongT * 5)
      } else if (che === 'cham') { const h = o.nTay; h.het(0); h.position.copy(TC(0, -.29 - .5 * (1 - hien), -.56)); h.rotation.set(-.12, 0, 0); const p = h.position; Tm(p.clone().add(HC(-.03, .035, .02)), p.clone().add(HC(.03, .05, .02)), [-.2, -.34, .24], [.2, -.34, .24]) }
      else if (che === 'cam') Tm(null, viTay.clone().add(HC(.03, .05, .03)).addScaledVector(HC(.3, -.8, .6), 1 - hien), 0, [.2, -.3, .4])
      else if (che === 'chap') { const p = TC(0, -.2 - .45 * (1 - chup), -.46); Tm(p.clone().add(HC(-.026, 0, 0)), p.clone().add(HC(.026, 0, 0)), [-.12, -.3, .14], [.12, -.3, .14]) }
      else if (che === 'ma') { const m = o.mu; m.position.copy(TC(.0, -.3 - .5 * (1 - hien), -.8)); m.rotation.set(.1, yawC, 0, 'YXZ'); Tm(m.position.clone().add(HC(-.3, -.0, .06)), m.position.clone().add(HC(.3, 0, .06))) }
      else if (che === 'bung') { const b = cT < 1 ? Math.sin(t * 6.2) : 0, m = o.chau; m.scale.setScalar(.95); m.position.copy(TC(.0, -.4 + b * .012, -.72)); m.rotation.set(b * .03, yawC, Math.sin(t * 3.1) * .03, 'YXZ'); m.nuoc.rotation.set(-b * .09 - .03, 0, -Math.sin(t * 3.1) * .1); Tm(m.localToWorld(V(-.225, .09, .06)), m.localToWorld(V(.225, .09, .06))) }
      else if (che === 'tha') {
        const m = o.chau, n = em(F.ng) * .74, CO = 1.22, run = F.cho > .2 && F.bat ? Math.sin(t * 46) * .035 : (F.hoang || 0) * Math.sin(t * 38) * .02; m.scale.setScalar(CO)
        // đặt chậu ở mép bến, quay ra ngòi, nghiêng quanh mép ngoài
        m.quaternion.copy(QB).multiply(new T.Quaternion().setFromEuler(new T.Euler(run, 0, -n + run * .6))); const L = V(.247, .15, 0).multiplyScalar(CO).applyQuaternion(new T.Quaternion().setFromEuler(new T.Euler(0, 0, -n))), P = BN(X.BEN.x + .24 - L.x, X.BEN.y + .1 + .15 * CO - L.y + .06 * n, -.1); m.position.copy(P)
        m.nuoc.visible = F.nuoc > 0; m.nuoc.scale.setScalar([.7, .8, .89, 1][Math.max(0, F.nuoc)] * (1 - .3 * n)); m.nuoc.rotation.set(-run, 0, n * .5); m.nuoc.position.y = [.03, .06, .085, .108][Math.max(0, F.nuoc)]; m.nuoc.position.x = .055 * n; m.nuoc.position.y += .012 * n; const a = m.localToWorld(V(-.09, .09, -.205)), b = m.localToWorld(V(-.09, .09, .205)), kq = (x, p) => TC(x, -.62, .12).sub(p).applyQuaternion(k.cam.quaternion.clone().invert()).toArray(); Tm(a, b, kq(-.42, a), kq(.4, b))
        if (F.ng > NAC[Math.min(2, F.i)][0] && Math.random() < dt * 9) { const q = BN(X.BEN.x + .32, WY, -.1 + (Math.random() - .5) * .16); gon.gon(q.x, q.z, .3, .9, .5) }
      }
      if (che !== 'tha' && che !== 'bung') { const m = o.chau; m.nuoc.visible = true; m.nuoc.scale.setScalar(1); m.nuoc.position.set(0, .108, 0); m.lac = Math.max(0, (m.lac || 0) - dt * .8); m.nuoc.rotation.set(Math.sin(t * 11) * .09 * m.lac, 0, Math.sin(t * 9) * .07 * m.lac) }
      if (k.gioiThieu) { tay.visible = o.vong.visible = o.nTay.visible = false; if (che === 'ma') { o.mu.position.copy(NH(-4.85, .012, 2.55)); o.mu.rotation.set(0, .5, 0) } } // máy quay giới thiệu nhìn từ ngoài vào
      // cá trong chậu bơi vòng; con sắp thả dồn ra miệng chậu; con đã thả rơi xuống nước rồi bơi đi
      o.ca.forEach((c, j) => {
        if (!c.visible || !o.chau.visible && !c.tha && !c.boi) return
        if (c.boi) return boi(c)
        if (c.tha) { c.tha += dt / .42; const u = Math.min(1, c.tha); c.position.lerpVectors(c.p0, c.dich, u); c.position.y = tron(c.p0.y, WY, u * u) + .05 * Math.sin(u * PI); c.rotation.set(.9 * u, Math.atan2(c.dich.x - c.p0.x, c.dich.z - c.p0.z), 0, 'YXZ'); c.uon = .22; c.nhip = 20; c.buoc(dt); if (u >= 1) { c.tha = 0; c.boi = .001; c.rotation.set(0, c.rotation.y + (j - 1) * .35, 0); gon.gon(c.position.x, c.position.z, 1.1, 2, .9); gon.gon(c.position.x, c.position.z, .7, 1.5, .8); gon.toe(c.position, 14, 1.3, .6); kn.toe(.12) } return }
        c.than.scale.y = c.than.scale.x; c.than.material.opacity = 1; const ho = che === 'tha' && j === F.i ? kep(F.q * 1.1) : 0, sp = 1 + 3 * (che === 'tha' ? (F.hoang || 0) + (F.cho > .3 ? 1.5 : 0) : 0); c.a = (c.a ?? j * 2.1) + dt * (.55 + .12 * j) * sp
        const r = .07 + .018 * j, a = c.a, P = V(r * Math.cos(a), .07 + .012 * j, r * Math.sin(a)), H = V(-Math.sin(a), 0, Math.cos(a)); let ry = Math.atan2(H.x, H.z)
        if (che === 'tha') { const n = em(F.ng), m = V(.05 + .15 * ho, .07 + .06 * n * ho + .02 * n, (j - 1) * .05 * (1 - ho)); P.lerp(m, Math.max(ho, n * .5)); ry += goc(PI / 2 - ry) * Math.max(ho, n * .4) }
        c.uon = .1 + .12 * (sp - 1) / 3; c.nhip = 6 * sp; c.buoc(dt); o.chau.updateMatrixWorld(); c.position.copy(o.chau.localToWorld(P)); c.quaternion.copy(o.chau.quaternion).multiply(new T.Quaternion().setFromAxisAngle(V(0, 1, 0), ry)); c.scale.setScalar(o.chau.scale.x)
      })
      // chó, lửa, khói, đốm hương, tàn
      if (bat) { o.cho.dau.rotation.set(Math.sin(t * .4) * .12, Math.sin(t * .31) * .4, 0); o.cho.duoi.rotation.y = Math.sin(t * 6) * .3 }
      luaV += (luaD - luaV) * Math.min(1, dt * 2); const cl = k.cam.position.clone().sub(GOC)
      for (const m of [o.lua0, o.lua1, o.luaBep]) m.rotation.y = Math.atan2(cl.x - m.position.x, cl.z - m.position.z)
      for (const i of [0, 1]) { const l = o['lua' + i]; l.visible = luaV > .03; l.u.to.value = kep(luaV * (1 - .12 * i), .12, 1); l.u.op.value = .85 + .15 * Math.sin(t * 9 + i) } o.luaBep.u.op.value = .8 + .15 * Math.sin(t * 8)
      let j = 0; const P = V(0, 0, 0), dom = (h, v) => { for (let i = 0; i < 3; i++) { h.dau(i, P); quang.dat(j++, P, '#ff5a1a', .02, v * (1.1 + .35 * Math.sin(t * 4 + i))) } }, kh = (q, v, c, s, x, p) => { q.visible = v; if (v) { q.position.copy(p); q.buoc(t, c, s, x, .2) } }
      kh(o.kNoi, bat, .5, .16, .3, NH(-8.98, 1.2, 1.6))
      if (o.nBat.visible) { o.nBat.het(het); dom(o.nBat, 1) } if (o.nTay.visible && ganNen > 0) dom(o.nTay, ganNen)
      const khoiT = o.nTay.visible && khoiTay > 0; if (khoiT) o.nTay.dau(0, P); else if (o.nBat.visible) o.nBat.dau(0, P)
      if (K.vt === 2) kh(o.kLo, luaV > .05, 1.9, .55, .3 * kep(luaV * 2), NH(-5.45, .44, 3.0)); else o.kLo.visible = false
      kh(o.kHuong, bat && (khoiT || o.nBat.visible), .6, .11, .4, P.clone())
      if (bat) { quang.dat(j++, NH(-8.9, .95, 1.38), '#ff7a20', .42, .34 + .05 * Math.sin(t * 11)); if (luaV > .05) quang.dat(j++, NH(-5.45, .3, 3), '#ff7a20', .75 * luaV + .15, .3 + .04 * Math.sin(t * 11)) }
      for (const a of TAN) { a.t -= dt; a.v.x += Math.sin(t * 8 + a.v.z * 30) * dt * .6; a.p.addScaledVector(a.v, dt); if (a.t > 0 && j < 35) quang.dat(j++, a.p, '#ff8a2a', .025, Math.min(1.2, a.t * 1.5)) } TAN = TAN.filter(a => a.t > 0)
      for (; j < 36; j++) quang.dat(j, null, 0, 0, 0); quang.buoc()
      if (bat) { const f = 1 + .13 * Math.sin(t * 12.3); denS(0, NH(-8.5, 1.15, 1.3), '#ff9a48', 2.2 * f, 4); denS(1, NH(-7.3, 2.15, 2.5), '#ffe0b4', 7, 7); denS(2, NH(-5.4, .6, 3.1), '#ff8a38', 5 * luaV * f, 5); for (let i = 3; i < den.length; i++) denS(i, NH(0, 2.2, -2), '#ffcf90', 2, 6) }
      k.moi = { cho: 0, nuoc: bat ? 0 : .7, den: 0, dem: false, lua: bat ? .35 + luaV * .4 : 0 }
    },
    tat() { K.tat(); k.may = null; NUT.don(); F.bat = false; dang = ''; keoT = null; if (!xong) return; raNgoai(); B.visible = R.visible = false; cB = null; $('ten').textContent = window.LANG.trang().ten; k.anhSang() },
  }
}
