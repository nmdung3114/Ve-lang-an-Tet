// Chương 16 "Câu cá ao làng": chiều 28 Tết ngồi bờ ao cuối làng, quăng câu, canh phao, giật đúng lúc rồi kéo cá không để đứt dây
import * as D from './main.js'
import { Nguoi, tayMinh, taoKich, taoTieng, dungKhoi, mMin, kep, em, tron, goc } from './c3_chung.js'
import * as N from './c4_nha.js'
import * as X from './c16_do.js'
import * as CL from './cuoi_lang_so.js'
import { taoTieng as tiengNuoc } from './c7_tieng.js'
import { taoNutGiu } from './c15_nut.js'
import { taoGon } from './c15_nuoc.js'
import { taoCa, LOAI } from './c15_ca.js'
const { T, PI, V, sc, WY } = D, $ = i => document.getElementById(i)
// khung chỗ ngồi: gốc ở mép bờ bắc ao vuông, x sang phải, -z ra giữa ao
const A0 = 37, [ox, oz] = CL.q(A0, 0), [e1, e3] = CL.E.E1, [f1, f3] = CL.E.E2
const MA = new T.Matrix4().makeBasis(V(-e1, 0, -e3), V(0, 1, 0), V(-f1, 0, -f3)).setPosition(ox, 0, oz), QA = new T.Quaternion().setFromRotationMatrix(MA), QN = QA.clone().invert(), YA = Math.atan2(f1, f3) + PI
const W = (x, y, z) => V(x, y, z).applyMatrix4(MA)
const rn = (a, b) => a + (b - a) * Math.random(), chonNgau = a => a[Math.random() * a.length | 0]
// loài: khoẻ (lực kéo), nặng ít nhất, nhiều nhất (lạng), cỡ hình
const CA = { diec: { luc: .62, n: [1, 3], f: [.95, 1.3] }, ro: { luc: .7, n: [1, 2], f: [1, 1.25] }, chep: { luc: 1, n: [5, 18], f: [.85, 1.25] }, tre: { luc: .92, n: [3, 8], f: [.9, 1.2] }, qua: { luc: 1.12, n: [5, 14], f: [.85, 1.15] } }
// chỗ cá hay tụ: toạ độ khung ngồi, bán kính, loài hay gặp
const VUNG = [{ x: 3.1, z: -5.6, r: 1.7, ca: ['ro', 'ro', 'diec'] }, { x: -4.7, z: -8.3, r: 1.9, ca: ['chep', 'diec', 'chep'] }, { x: -.6, z: -9.9, r: 1.9, ca: ['tre', 'chep', 'tre'] }, { x: 6.9, z: -8.6, r: 1.8, ca: ['qua', 'ro', 'qua'] }]
const MUC = 5, MOI = 9
// lời từng người ngồi cùng
const LOI = {
  Bố: { den: 'Hôm nay phải kiếm nồi cá kho Tết đấy nhé.', non: 'Giật sớm rồi. Đợi phao chìm hẳn đã.', muon: 'Chậm mất rồi, nó rỉa hết mồi.', dut: 'Căng quá đứt dây! Nó lồng thì phải nới.', tuot: 'Dây chùng là nó nhả lưỡi ngay.', to: 'Ối, con này được đấy!', nho: 'Bé nhưng rán giòn thì ngon.', dep: 'Dép ai đánh rơi từ hồi hội!', xong: 'Đủ nồi cá rồi, về thôi kẻo mẹ mong.', het: 'Hết giun rồi. Về đào thêm đã.', chuyen: ['Chỗ nào sủi tăm là có cá đấy.', 'Mai mốt lên phố lại, nhớ cái ao này không?', 'Cá chép kho riềng, để ba ngày Tết vẫn ngon.', 'Ngồi yên, cá nó nghe tiếng chân đấy.'] },
  Ông: { den: 'Ông ngồi trông phao với cháu, mắt ông còn tinh lắm.', non: 'Vội gì, nó mới ngửi thôi.', muon: 'Ông vừa định bảo giật thì nó đi mất.', dut: 'Phải biết nhường nó một tí.', tuot: 'Lơi tay quá, nó đi rồi.', to: 'Chà! Con này phải kho nồi to.', nho: 'Cá nhỏ nấu canh dưa.', dep: 'Câu được dép thì hôm nay khỏi đi chân đất!', xong: 'Giỏ nặng rồi. Dìu ông về nào.', het: 'Hết mồi rồi à? Câu cá là phải kiên nhẫn.', chuyen: ['Hồi trẻ ông ngồi đây từ sáng tới tối.', 'Nhìn phao thôi, đừng nhìn điện thoại.', 'Cá rô hay nấp dưới bèo.', 'Gió lặng thế này là cá ăn.'] },
  Na: { den: 'Em giữ giỏ cho! Câu con to nhé!', non: 'Ơ, nó đã ăn đâu!', muon: 'Chìm rồi mà! Chìm rồi mà!', dut: 'Đứt mất rồi! Tiếc thế!', tuot: 'Nó bơi đi mất rồi kìa!', to: 'To quá! Em sợ!', nho: 'Con này bé bằng tay em.', dep: 'Ha ha! Câu được cái dép!', xong: 'Đầy giỏ rồi! Cho em xách với!', het: 'Hết giun rồi, em đi đào cho!', chuyen: ['Có con gì vừa quẫy đằng kia!', 'Cá ngủ có nhắm mắt không nhỉ?', 'Em ngồi im lắm rồi đấy.', 'Tối nay mình ăn cá rán nhé!'] },
}
const NGUOI = { Bố: { ao: '#4a5a48', quan: '#33353c', nhan: 1, beo: 1.05, co: 'coc' }, Ông: { da: '#cf9a74', ao: '#5a4534', quan: '#3c3934', toc: '#e4e1da', rau: '#ece9e2', nhan: 1, kinh: 1, k: .95, co: 'khan', khan: '#7a6a58' }, Na: { da: '#ecbd98', ao: '#e2506a', quan: '#3f4a66', kieu: 'hai', k: .64, dauTo: 1.22, phao: 1, co: 'khan', khan: '#fff0d8' } }
const nang = n => n >= 10 ? (n / 10).toFixed(1).replace('.', ',') + ' cân' : n + ' lạng'

export const tao = k => {
  const K = taoKich(k), kt = taoTieng(k), kn = tiengNuoc(k), NUT = taoNutGiu(), G = new T.Group(), ng = {}, o = {}; G.visible = false; G.applyMatrix4(MA); sc.add(G)
  let xong = false, troi, tay, gon, can, day, can2, day2, ban = 'Bố', dangChoi = false
  const Y0 = .06
  const dung = () => {
    troi = sc.children.find(m => m.isMesh && m.material.isShaderMaterial && m.geometry.type === 'SphereGeometry')
    const them = (t, m, x = 0, y = 0, z = 0, ry = 0) => { m.position.set(x, y, z); m.rotation.y = ry; G.add(m); o[t] = m; return m }
    can = X.taoCan(3.5); day = X.taoDay(); can2 = X.taoCan(3.1); day2 = X.taoDay(); G.add(can, day, can2, day2); them('phao', X.phao()); them('phao2', X.phao()); o.phao.scale.setScalar(1.4); o.phao2.scale.setScalar(.85); o.phao2.material = mMin.clone(); o.phao2.material.color.set(0x8fd0ff)
    them('gio', X.gio(), -.72, Y0, .2, .4); them('lon', X.lonMoi(), -.36, Y0, .3); them('ghe', N.gheCon('#6f8a9a'), -1.75, Y0, .22)
    them('dep', X.dep()).visible = false; them('beo1', X.beo(1.25, 3), VUNG[0].x + .7, WY, VUNG[0].z - .5); them('beo2', X.beo(.7, 9), VUNG[0].x - .9, WY, VUNG[0].z - 1.0); them('sung1', X.sung(1.35, 5), VUNG[3].x + .5, WY, VUNG[3].z - .5); them('sung2', X.sung(.9, 11), -5.6, WY, -10.4)
    o.guong = dungKhoi(q => { q.ong([-.022, 0, 0], [.022, 0, 0], .034, .034, '#8a5a30', 16); for (const s of [-1, 1]) q.ong([s * .022, 0, 0], [s * .028, 0, 0], .046, .046, '#6d4524', 16); q.ong([-.028, .03, 0], [-.06, .03, 0], .006, .006, '#d8c08a', 7) }, mMin); G.add(o.guong)
    o.ca = {}; for (const m in CA) { const c = o.ca[m] = taoCa(m); c.visible = false; G.add(c) }
    o.vong = new T.Mesh(new T.RingGeometry(.8, 1, 36).rotateX(-PI / 2), new T.MeshBasicMaterial({ color: 0xffd25a, transparent: true, opacity: .8, depthWrite: false, toneMapped: false, side: 2 })); o.vong.renderOrder = 4; G.add(o.vong)
    for (const t in NGUOI) { const p = ng[t] = new Nguoi(NGUOI[t]); p.ten = t; p.g.visible = false; G.add(p.g) }
    tay = tayMinh('#2f4a78'); G.add(tay); gon = taoGon(G, 26, 60); xong = true
  }
  // ----- trạng thái một lượt câu
  const C = { pha: '', t: 0, luc: 0, giu: 0, ax: 0, p: V(0, WY, -7), p0: V(0, 0, 0), chim: 0, rung: 0, vung: null, hen: 0, nhap: 0, loai: '', f: 1, nang: 0, L: 0, cang: 0, lech: 0, vx: 0, long: 0, henL: 0, chung: 0, do: 0, ca: 0, moi: MOI, gio: [], uon: 0, xem: null, dau: 0, chuyenT: 8, nghiV: [0, 0, 0, 0], tamT: 1, sai: 0, phim: 0 }
  const caC = () => C.loai === 'dep' ? o.dep : o.ca[C.loai]
  const pha = (m) => { C.pha = m; C.t = 0; C.dau = 0 }
  const keu = (chu, g = 3) => { k.noi(ban + ': ' + chu, g); const p = ng[ban]; p.noi(Math.min(g - .4, .7 + chu.length * .055)); p.nhinDi = k.cam.position; C.chuyenT = 7 + Math.random() * 5 }
  // ----- máy quay: vuốt để ngắm hướng, lúc chờ thì nhìn phao
  let fov = 56, fovD = 56, nY = 0, nP = -.2, che = 1
  const goc0 = () => { const w = innerWidth / innerHeight; return w > 1.9 ? 56 : 62 }
  const may = dt => {
    const v = k.vt(), t = k.gioU.value, vuot = kep(goc(v.yaw), -.95, .95), pit = kep(k.cam.rotation.x, -.5, .5); let y, p, f = goc0(), e = 4
    const nhin = (q, len = 0) => { const d = q.clone().sub(CAM); y = Math.atan2(-d.x, -d.z); p = Math.atan2(d.y + len, Math.hypot(d.x, d.z)) }
    if (C.pha === 'cho' || C.pha === 'nhap' || C.pha === 'chim') { nhin(C.p, .3); y += vuot * .5; f *= kep(1 - .043 * Math.hypot(C.p.x - CAM.x, C.p.z - CAM.z), .52, .8); e = 2.8 }
    else if (C.pha === 'bay') { nhin(C.p, 1); f *= .82; e = 3 } else if (C.pha === 'keo') { nhin(C.p, .75); f *= .8; e = 3.5 }
    else if (C.pha === 'len') { y = tron(nY, 0, .02); p = -.12; f *= .92 } else if (C.pha === 'ket') { y = .38; p = -.26; f *= 1 } else { y = kep(vuot + C.ax, -.95, .66); p = -.19 + pit; e = 14 }
    nY += goc(y - nY) * Math.min(1, dt * e); nP += (p - nP) * Math.min(1, dt * e); fovD = f; fov += (fovD - fov) * Math.min(1, dt * 2.6)
    if (Math.abs(k.cam.fov - fov) > .02) { k.cam.fov = fov; k.cam.updateProjectionMatrix() }
    k.cam.position.copy(W(CAM.x + Math.sin(t * .6) * .006, CAM.y + Math.sin(t * .9) * .008, CAM.z)); k.cam.rotation.set(nP + (C.pha === 'keo' ? Math.sin(t * 23) * .003 * C.cang : 0), nY + YA, 0, 'YXZ'); k.cam.updateMatrixWorld()
  }
  const CAM = V(0, 1.3, 1.55), QC = () => QN.clone().multiply(k.cam.quaternion), HC = (x, y, z) => V(x, y, z).applyQuaternion(QC()), TC = (x, y, z) => HC(x, y, z).add(CAM)
  // điểm rơi theo hướng nhìn và lực
  const diemRoi = l => { const r = 5 + 7.4 * l, y = nY; return V(CAM.x - Math.sin(y) * r, WY, Math.min(-1.6, CAM.z - Math.cos(y) * r)) }
  const lucDao = t => { const u = (t / 1.25) % 2; return u < 1 ? u : 2 - u }
  // ----- nút và ngón tay
  const nut = x => {
    if (!dangChoi) return; K.lam++
    if (C.pha === 'ngam') { if (x) { C.giu = 1; C.dau = C.t } else if (C.giu) { C.giu = 0; C.luc = lucDao(C.t - C.dau); quang() } }
    else if (x && (C.pha === 'cho' || C.pha === 'nhap' || C.pha === 'chim')) giat()
  }
  const cv = k.ren.domElement; let pid = null
  addEventListener('pointerdown', e => { if (e.target !== cv || !dangChoi || pid !== null || C.pha !== 'chim' && C.pha !== 'keo') return; pid = e.pointerId; NUT.bam(true); e.stopImmediatePropagation(); e.preventDefault() }, true)
  for (const n of ['pointerup', 'pointercancel']) addEventListener(n, e => { if (e.pointerId === pid) { pid = null; NUT.bam(false); e.stopImmediatePropagation() } }, true)
  const PH = { KeyA: 1, ArrowLeft: 1, KeyD: -1, ArrowRight: -1 }, giuPh = {}; addEventListener('keydown', e => { if (PH[e.code] && G.visible) giuPh[e.code] = PH[e.code] }); addEventListener('keyup', e => { delete giuPh[e.code] })
  // ----- các bước của một lượt câu
  const ngam = () => { pha('ngam'); C.giu = 0; for (const m in o.ca) o.ca[m].visible = false; o.dep.visible = false; C.uon = 0; NUT.thuoc(null); NUT.gap(false); NUT.luc(0); NUT.nut('Giữ để quăng', nut); k.diToi(S0, -4, 0, 0); C.ax = kep(nY, -.95, .66) }
  const quang = () => { C.p1 = diemRoi(C.luc); C.p0.copy(can.ngon); pha('bay'); k.diToi(S0, -4, 0, 0); NUT.luc(0); NUT.nut('Giật', nut); kt.xi(2600, .8, .5, .06, 0, 900) }
  const roi = () => {
    pha('cho'); C.p.copy(C.p1); gon.gon(C.p.x, C.p.z, 1, 1.8, .8); gon.toe(C.p, 8, 1, .4); kn.toe(.08); C.chim = 0
    let v = null; VUNG.forEach((q, i) => { if (Math.hypot(q.x - C.p.x, q.z - C.p.z) < q.r && C.nghiV[i] <= 0) v = i }); C.vung = v
    C.hen = v !== null ? rn(1.8, 4) : rn(5, 8.5); C.loai = v !== null ? chonNgau(VUNG[v].ca) : Math.random() < .16 ? 'dep' : chonNgau(['diec', 'diec', 'ro']); if (C.gio.length < 1 && C.loai === 'dep') C.loai = 'diec'
    if (C.loai === 'dep') { C.f = 1; C.nang = 0 } else { const c = CA[C.loai], u = Math.random(); C.f = tron(c.f[0], c.f[1], u); C.nang = Math.round(tron(c.n[0], c.n[1], u)) } C.nhap = 2 + (Math.random() * 3 | 0)
  }
  // hụt: thu dây về, mất mồi hay không
  const hut = (loi, chu, mat) => { if (mat) C.moi--; C.sai++; NUT.hieu(chu, 1); if (loi) keu(LOI[ban][loi], 2.8); pha('thu'); C.p0.copy(C.p); NUT.thuoc(null); NUT.gap(false); NUT.nut('') }
  const giat = () => {
    if (C.t < .25 && C.pha === 'cho') return
    if (C.pha === 'chim') { pha('keo'); C.L = Math.hypot(C.p.x - CAM.x, C.p.z - CAM.z); C.L0 = C.L; C.g0 = Math.atan2(C.p.x - CAM.x, -(C.p.z - CAM.z)); C.lech = 0; C.cang = .42; C.long = 0; C.henL = 1.1; C.chung = C.do = 0; C.met = 1; NUT.gap(false); NUT.nut('Giữ để kéo', nut); NUT.hieu('Dính rồi!', .9); gon.gon(C.p.x, C.p.z, 1.3, 1.6, 1); gon.toe(C.p, 16, 1.8, .8); kn.toe(.2); if (navigator.vibrate) navigator.vibrate(50); if (!C.day) { C.day = 1; k.noi('Giữ để kéo, thấy căng quá thì buông. Dây chùng lâu là cá nhả lưỡi.', 5) } }
    else if (C.pha === 'nhap') hut('non', 'Giật non', true)
    else { pha('thu'); C.p0.copy(C.p); NUT.nut('') } // chưa có cá: rút câu quăng chỗ khác, không mất mồi
  }
  const luat = dt => {
    C.t += dt; const t = k.gioU.value; C.nghiV = C.nghiV.map(x => Math.max(0, x - dt))
    if (C.pha === 'bay') { const u = Math.min(1, C.t / .75); C.p.lerpVectors(C.p0, C.p1, u); C.p.y = tron(C.p0.y, WY, u) + 1.7 * Math.sin(u * PI) * (1 - .3 * u); if (u >= 1) roi() }
    else if (C.pha === 'cho') { if (C.t > C.hen) { C.pha = 'nhap'; C.t = 0; C.dau = 0; C.tn = .1 } }
    else if (C.pha === 'nhap') {
      if (C.t > C.tn && C.nhap > 0) { C.nhap--; C.rung = 1; C.tn = C.t + rn(.55, 1.15); gon.gon(C.p.x, C.p.z, .55, 1.1, .7); kt.keng(620, .012, .1) }
      else if (C.nhap <= 0 && C.t > C.tn) { pha('chim'); C.cua = C.loai === 'dep' ? 1.6 : k.DT ? 1.15 : 1; C.vx = Math.random() < .5 ? -1 : 1; NUT.gap(true); gon.gon(C.p.x, C.p.z, .9, 1.4, 1); kn.toe(.1) }
    } else if (C.pha === 'chim') { C.p.x += C.vx * dt * .5; C.p.z -= dt * .18; if (C.t > C.cua) hut('muon', 'Chậm mất rồi', true) }
    else if (C.pha === 'keo') keo(dt)
    else if (C.pha === 'thu') { const u = Math.min(1, C.t / .9); C.p.lerpVectors(C.p0, can.ngon.clone().add(V(0, -1, .2)), em(u)); C.p.y += Math.sin(u * PI) * .5; if (C.t > 1.5) { if (C.moi <= 0) pha('het'); else ngam() } }
    C.rung = Math.max(0, C.rung - dt * 3.2); C.chim += ((C.pha === 'chim' ? 1 : C.pha === 'keo' ? .9 : 0) - C.chim) * Math.min(1, dt * 9)
    // chỗ có cá sủi tăm
    C.tamT -= dt; if (C.tamT < 0) { C.tamT = .55; const i = Math.random() * 4 | 0, q = VUNG[i]; if (C.nghiV[i] <= 0) { const x = q.x + rn(-.8, .8), z = q.z + rn(-.7, .7); gon.gon(x, z, .5, 1.5, .8); if (Math.random() < .5) gon.toe(V(x, WY, z), 3, .7, .15) } }
    // lúc chờ thì người ngồi cạnh nói chuyện
    C.chuyenT -= dt; if (C.chuyenT < 0 && (C.pha === 'cho' || C.pha === 'ngam')) { const l = LOI[ban].chuyen; keu(l[C.sttC = ((C.sttC ?? -1) + 1) % l.length], 3.4); C.chuyenT = 11 + Math.random() * 6 }
  }
  // kéo cá: giữ thì dây ngắn lại và căng lên, cá lồng thì phải nới
  const keo = dt => {
    const c = CA[C.loai] || { luc: .35 }, giu = NUT.giu; C.henL -= dt
    if (C.henL < 0) { if (C.long) { C.long = 0; C.henL = rn(1.3, 2.4) } else if (C.loai !== 'dep') { C.long = 1; C.vx = Math.random() < .5 ? -1 : 1; C.henL = rn(.7, 1.25); gon.toe(C.p, 14, 1.7, .9); gon.gon(C.p.x, C.p.z, 1.2, 1.4, 1); kn.toe(.14) } else C.henL = 9 }
    const g = c.luc * (.55 + .45 * C.met); C.met = Math.max(.25, C.met - dt * .045)
    C.cang += (giu ? .2 + .3 * g + C.long * .8 * g : -.7 + C.long * .5 * g) * dt; C.cang = kep(C.cang, 0, 1.08)
    if (giu) C.L -= dt * (C.long ? .4 : 2.6 - .8 * c.luc) * (C.cang > .2 ? 1 : .45); else C.L += dt * C.long * .55 * g; C.L = Math.min(C.L, C.L0 + 2)
    C.lech = kep(C.lech + C.vx * dt * (C.long ? .3 : .06) * g, -.42, .42); const a = (C.g0 + C.lech) * Math.min(1, .2 + (C.L - 1.5) / (C.L0 - 1.5)); C.p.set(CAM.x + Math.sin(a) * C.L, WY, Math.min(-.7, CAM.z - Math.cos(a) * C.L))
    if (Math.random() < dt * (2 + C.long * 7)) gon.gon(C.p.x + rn(-.1, .1), C.p.z + rn(-.1, .1), .5 + .4 * C.long, 1.1, .7)
    C.do = C.cang > .9 ? C.do + dt : Math.max(0, C.do - dt); C.chung = C.cang < .08 ? C.chung + dt : 0
    NUT.thuoc(C.cang / 1.05, .2, .74, .86, C.cang > .88 ? 'Sắp đứt, buông ra' : C.long ? 'Cá lồng, nới tay' : C.cang < .12 ? 'Dây chùng, kéo đi' : 'Kéo đều tay'); NUT.luc(1 - kep((C.L - 1.5) / (C.L0 - 1.5)))
    if (C.cang >= 1.04 || C.do > .75) { gon.toe(C.p, 20, 2, 1); kn.toe(.25); kt.keng(1500, .07, .25, 0, 'triangle'); return hut('dut', 'Đứt dây!', true) }
    if (C.chung > 1.7) return hut('tuot', 'Tuột mất rồi', true)
    if (C.L <= 1.55) len()
  }
  // cá lên khỏi mặt nước, cho vào giỏ
  const len = () => {
    const la = C.loai !== 'dep'; pha('len'); C.p0.copy(C.p); NUT.thuoc(null); NUT.nut(''); gon.toe(C.p, 24, 2.2, .8); gon.gon(C.p.x, C.p.z, 1.3, 1.8, 1); kn.toe(.26); const c = caC(); c.visible = true; if (la) c.scale.setScalar(C.f)
    if (la) { C.moi--; C.gio.push([C.loai, C.nang]); if (C.vung !== null) C.nghiV[C.vung] = 24; const t = LOAI[C.loai].ten; NUT.hieu(t[0].toUpperCase() + t.slice(1) + ' ' + nang(C.nang), 2); kt.moc(); keu(LOI[ban][C.nang >= 5 ? 'to' : 'nho'], 2.8); if (C.nang >= 5) ng[ban].vui = 1.4 } else { NUT.hieu('Chiếc dép', 1.8); keu(LOI[ban].dep, 2.8); kt.cuoi(2) }
  }

  // ----- kịch bản
  const S0 = CL_S()
  const chuanBi = () => { Object.assign(C, { moi: MOI, gio: [], sai: 0, day: 0, vung: null, nghiV: [0, 0, 0, 0], chuyenT: 14, ax: 0, cang: 0, chim: 0, uon: 0, sttC: -1 }); nY = 0; nP = -.19; o.ghe.scale.setScalar(ban === 'Na' ? .68 : 1); for (const t in ng) { const p = ng[t]; p.g.visible = t === ban; p.tuThe('thap'); p.dat(-1.75, Y0, .2, PI - .12); p.vui = 0; p.nhinDi = null } }
  const datViec = i => { K.chang(i); k.dongChon(); k.viec(''); NUT.don(); dangChoi = false; pid = null; C.pha = i ? 'ngam' : 'xem'; C.t = 0; chuanBi(); for (const m in o.ca) o.ca[m].visible = false; o.dep.visible = false; o.ghe.visible = !!i; if (!i) ng[ban].g.visible = false; k.gio('Chiều 28 Tết'); k.diToi(S0, -4, 0, 0) }
  const VIEC = [
    function* () {
      k.noi('Chợ trưa đã vãn. Bạn vác cần ra ao cuối làng, kiếm mấy con cá ăn Tết.', 4); yield 3.6
      const c = yield* K.hoi('Rủ ai ngồi câu cùng?', [{ nhan: 'Bố' }, { nhan: 'Ông' }, { nhan: 'Na' }]); ban = ['Bố', 'Ông', 'Na'][c]
    },
    function* () {
      yield .5; keu(LOI[ban].den, 3.2); C.xem = 1; yield 2.6; k.noi('Vuốt để ngắm, giữ nút rồi buông để quăng. Chỗ sủi tăm là có cá.', 5.5)
      dangChoi = true; ngam(); yield () => C.pha === 'het' || C.pha === 'du'
      dangChoi = false; NUT.nut(''); NUT.thuoc(null)
      if (C.pha === 'het') { keu(LOI[ban].het, 3); yield 2.2; NUT.don(); k.ket('Hết mồi rồi', (C.gio.length ? 'Trong giỏ mới có ' + C.gio.length + ' con' : 'Giỏ vẫn trống') + ', chưa đủ một nồi kho.', [['Đào giun, câu lại', () => chay(1, 1)], ['Về màn đầu', () => k.veDau()]]); return }
      C.pha = 'ket'; keu(LOI[ban].xong, 3.4); ng[ban].vui = 1.5; yield 3.2; NUT.don(); const b = C.gio.reduce((a, c) => c[1] > a[1] ? c : a), tong = C.gio.reduce((a, c) => a + c[1], 0)
      k.ket('Đầy giỏ cá', 'Năm con, chừng ' + nang(tong) + '. To nhất là ' + LOAI[b[0]].ten + ' ' + nang(b[1]) + '. Tối nay nhà có nồi cá kho.', [['Tối giăng đèn', () => k.tiep(3)], ['Câu giỏ nữa', () => chay(0, 1)], ['Về màn đầu', () => k.veDau()]])
    },
  ]
  function* kich(i0, mo) { if (mo) yield* K.toi(() => datViec(i0), 500); else datViec(i0); for (let i = i0; i < VIEC.length; i++) { if (i > i0) yield* K.toi(() => datViec(i), 450); yield* VIEC[i]() } }
  const chay = (i, mo) => K.bat(() => kich(i, mo))
  // nắng chiều vàng xuống mặt ao
  const nangChieu = () => { k.anhSang(); const u = troi.material.uniforms; u.a.value.setRGB(.93, .76, .55); u.b.value.setRGB(.40, .50, .66); u.am.value.setRGB(.7, .36, .1); sc.fog.color.setRGB(.74, .66, .54); k.he.color.setRGB(.88, .88, .94); k.he.groundColor.setRGB(.5, .42, .28); k.nang.color.setRGB(1, .77, .48); k.nang.intensity = 2.9 }
  function CL_S() { return 4046 }

  return {
    ten: 'Câu cá ao làng', mota: 'Quăng câu, canh phao, kéo cá', anDan: true, thu: { C, VUNG, chay: i => chay(i, 1), CAM, huong: () => nY },
    bat() { k.datDem(false); if (!xong) dung(); G.visible = true; k.khoa = true; nangChieu(); fov = goc0(); k.may = () => { }; chay(+window.LGTHU || 0, 0); this.buoc(0) },
    lui() { return G.visible && K.lui(i => chay(i, 1)) },
    buoc(dt) {
      if (!G.visible) return; const t = k.gioU.value; K.buoc(dt); if (!G.visible) return; may(dt); if ($('ten').textContent !== 'Ao vuông cuối làng') $('ten').textContent = 'Ao vuông cuối làng'
      let q = 0; for (const c in giuPh) q += giuPh[c]; if (C.pha === 'ngam' && q) C.ax = kep(C.ax + q * dt * .75, -.95, .66)
      if (dangChoi) { luat(dt); NUT.dem([['Giỏ', C.gio.length + '/' + MUC], ['Giun', C.moi]]) }
      o.vong.visible = false
      if (C.pha === 'ngam' && dangChoi) { const l = C.giu ? lucDao(C.t - C.dau) : .42, d = diemRoi(l); NUT.luc(C.giu ? l : 0); o.vong.visible = true; o.vong.position.copy(d); o.vong.position.y += .03; const r = (C.giu ? .42 : .3) * (1 + .06 * Math.sin(t * 6)); o.vong.scale.set(r, 1, r); o.vong.material.opacity = C.giu ? .95 : .45 }
      // người ngồi cạnh: cầm cần của mình (bé Na thì ôm giỏ), quay sang khi nói
      const p = ng[ban], coCan = ban !== 'Na'; can2.visible = day2.visible = o.phao2.visible = coCan && p.g.visible; if (p.g.visible) {
        if (p.noiT <= 0) p.nhinDi = C.pha === 'chim' || C.pha === 'keo' ? G.localToWorld(C.p.clone()) : null
        if (p.vui > 0) { p.vui -= dt; p.g.position.y = Y0 + .05 * Math.abs(Math.sin(t * 7)) * Math.min(1, p.vui); if (coCan) p.tay(0, -.2, .5, .25); else p.tay(0, -.2, .62, .2).tay(1, .2, .62, .2) } else { p.g.position.y = Y0; p.nghi() }
        if (coCan) { const h = V(-1.62, .72, -.24), d = V(-.06, .36 + .02 * Math.sin(t * .7), -1).normalize(); can2.ve(h, d, V(0, -1, -.1), .12); p.voi(1, G.localToWorld(h.clone().addScaledVector(d, .05))); const f = V(-2.1, WY + .012 * Math.sin(t * 1.7), -5); o.phao2.position.copy(f); o.phao2.rotation.set(.06 * Math.sin(t * 1.3), 0, .08 * Math.sin(t)); day2.ve(can2.ngon, f.clone().add(V(0, .2, 0)), .25) }
        p.buoc(dt, t)
      }
      // cần của mình
      const keoC = C.pha === 'keo', dich = keoC ? kep(C.cang) * .95 : C.pha === 'len' ? .2 : C.pha === 'chim' ? .12 : .05; C.uon += (dich - C.uon) * Math.min(1, dt * 8); let nghieng = 0
      if (C.pha === 'ngam' && C.giu) nghieng = .8 * Math.min(1, (C.t - C.dau) * 3); else if (C.pha === 'bay') nghieng = C.t < .18 ? .8 - C.t * 6 : -.28 * (1 - kep((C.t - .18) / .5)); else if (keoC) nghieng = .3 + .12 * C.cang; else if (C.pha === 'thu') nghieng = .5 * Math.sin(Math.min(1, C.t / .9) * PI); else if (C.pha === 'len') nghieng = .25
      C.ngh = tron(C.ngh || 0, nghieng, Math.min(1, dt * 13)); const xem = C.pha === 'len' || C.pha === 'ket' || C.pha === 'xem', tx = xem ? .34 : .2, h = TC(tx, -.3, -.52), d = HC(xem ? .32 : -.06, .3 + C.ngh * 1.3, -1 + Math.max(0, C.ngh) * .55).normalize(), nuoc = C.pha === 'cho' || C.pha === 'nhap' || C.pha === 'chim' || keoC
      const kv = nuoc || C.pha === 'bay' ? C.p.clone().sub(CAM).normalize().add(V(0, -.55, 0)).normalize() : V(0, -1, 0); can.ve(h, d, kv, C.uon); can.visible = C.pha !== 'xem'
      // phao, dây
      const P = o.phao; P.visible = can.visible; let dy = 0
      if (nuoc) { dy = .012 * Math.sin(t * 2.1) + .008 * Math.sin(t * 3.7) - .075 * C.rung - .3 * C.chim; P.position.set(C.p.x, WY + dy, C.p.z); P.rotation.set(.09 * Math.sin(t * 1.4), 0, .1 * Math.sin(t * 1.1) + (keoC ? .8 * C.vx : 0) + .25 * C.rung) }
      else if (C.pha === 'bay' || C.pha === 'thu') { P.position.copy(C.p); P.rotation.set(t * 3, 0, .5) } else { const u = can.ngon; P.position.set(u.x + .04 * Math.sin(t * 1.9), u.y - 1.15, u.z + .05 * Math.sin(t * 1.5)); P.rotation.set(0, 0, .06 * Math.sin(t * 1.9)) }
      const co = caC(); if (C.pha !== 'len') { P.visible = P.visible && !(keoC && C.cang > .1) } else P.visible = false
      day.visible = can.visible; day.ve(can.ngon, C.pha === 'len' && co ? V(co.position.x, co.position.y + (co.dai || .2) * C.f * .5, co.position.z) : P.visible || !keoC ? P.position.clone().add(V(0, .3, 0)) : C.p, nuoc ? .55 * (1 - kep(C.cang * 1.6)) * (keoC ? 1 : .8) : 0)
      // cá khi đang kéo và khi lên bờ
      if (keoC && co) { const gan = C.loai !== 'dep' && C.L < 6.5 || C.L < 2.6; co.visible = gan; if (gan) { co.position.set(C.p.x, WY - .035 + .03 * C.long * Math.sin(t * 14), C.p.z); const a = Math.atan2(CAM.x - C.p.x, CAM.z - C.p.z) + C.vx * (.5 + .6 * C.long); co.rotation.set(-.25, a, .35 * Math.sin(t * 9) * C.long, 'YXZ'); if (co.buoc) { co.scale.setScalar(C.f); co.uon = .25 + .2 * C.long; co.nhip = 16; co.buoc(dt) } } }
      if (C.pha === 'len' && co) {
        const u = em(kep(C.t / .7)), v = em(kep((C.t - 2.3) / .6)), dai = (co.dai || .28) * C.f, xa = kep(dai * 2.5, .5, 1), giua = TC(-.02, .0, -xa), gi = V(o.gio.position.x, Y0 + .3, o.gio.position.z)
        co.position.lerpVectors(C.p0, giua, u).lerp(C.loai === 'dep' ? V(1.6, Y0, .2) : gi, v); co.position.y += .5 * Math.sin(u * PI) * (1 - u) + .3 * Math.sin(v * PI)
        co.rotation.set(-PI / 2 + .1 * Math.sin(t * 5), nY + PI / 2 + .35 * Math.sin(t * 2.3) + (co.buoc ? 0 : PI / 2), 0, 'YXZ'); if (!co.buoc) co.rotation.set(0, nY + .5 * Math.sin(t * 2), 0, 'YXZ'); if (co.buoc) { co.uon = .32 * (1 - .5 * u) + .15 * Math.max(0, Math.sin(t * 2)); co.nhip = 17; co.scale.setScalar(C.f * (1 - .4 * v)); co.buoc(dt) }
        if (C.t > 2.9) { co.visible = false; if (C.loai !== 'dep') kt.moc(); pha(C.gio.length >= MUC ? 'du' : C.moi <= 0 ? 'het' : 'nghi'); if (C.pha === 'nghi') ngam() }
      }
      // tay mình: tay phải nắm cần, tay trái quay guồng
      tay.visible = can.visible; o.guong.visible = can.visible; if (tay.visible) { const Q = QC(), g = h.clone().addScaledVector(d, .16).add(HC(0, -.045, 0)); o.guong.position.copy(g); o.guong.quaternion.copy(Q); C.qg = (C.qg || 0) + dt * (keoC && NUT.giu ? 9 : C.pha === 'thu' ? 14 : 0); o.guong.rotateX(-C.qg); tay.t[0].visible = keoC || C.pha === 'thu'; tay.dat(1, h, h.clone().add(HC(.26, -.42, .3))); if (tay.t[0].visible) { const b = o.guong.localToWorld(V(-.055, .03, 0)); G.worldToLocal(b); tay.dat(0, b, b.clone().add(HC(-.34, -.36, .28))) } }
      if (k.gioiThieu) tay.visible = can.visible = day.visible = o.guong.visible = o.phao.visible = o.vong.visible = false // máy quay giới thiệu nhìn từ ngoài vào
      gon.buoc(dt); k.moi = { cho: 0, nuoc: .35, den: 0, dem: false, lua: 0 }
    },
    tat() { K.tat(); k.may = null; NUT.don(); dangChoi = false; pid = null; C.pha = ''; if (!xong) return; G.visible = false; k.cam.fov = goc0(); k.cam.updateProjectionMatrix(); $('ten').textContent = window.LANG.trang().ten; k.anhSang() },
  }
}
