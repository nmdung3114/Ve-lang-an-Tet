// TOÀN CẢNH: nhìn cả làng từ trên cao; kéo để di chuyển, chụm để thu phóng, chạm địa danh để bay tới.
// Dựng dần lúc máy rảnh (toancanh_dung.js); lại gần thì đổi sang chính lưới nhà của cảnh đi bộ.
import * as D from './main.js'
import * as P4 from './canh3.js'
import { P as PS } from './san_bong.js'
import { N as PN } from './nghia_trang_ls.js'
import { DU } from './du_tre.js'
import { dungToanCanh } from './toancanh_dung.js'
import { taoDong } from './toancanh_dong.js'
import { U } from './toancanh_nen.js'
import * as SO from './toancanh_so.js'
import { KHO } from './toancanh_gom.js'
import { sapHien, catNgay, theoAnh, giuGan } from './bo_nho.js'
const { T, PI, V, pt, px, rr } = D

const CSS = `#nhan{z-index:1}#nhan div.dd{pointer-events:none;padding:7px 9px 0;font:600 clamp(12.5px,1.6vh + 6.5px,17px)/1.15 "Noto Serif",Georgia,serif;color:#fff3d4;transition:opacity .22s}#nhan div.dd.an{opacity:0}#nhan div.dd::after{height:var(--c,14px);margin-top:3px;position:relative;left:var(--l,0px)}#nhan div.dd.chon{color:#ffd36a}`
// góc nhìn mở đầu: từ cánh đồng phía tây nam, thấy cuối làng ở gần và đường làng chạy lên chợ
const GOC = { x: -82, z: 168, r: 880, th: Math.atan2(-375, 598), ph: .43 }
const CAO_NHAN = 21, KIEU_NHAN = [[0, 0], [CAO_NHAN, 0], [0, -17], [0, 17], [CAO_NHAN, -17], [CAO_NHAN, 17]] // [cột cao thêm, chữ xê ngang], điểm ảnh
const muot = u => u * u * u * (u * (u * 6 - 15) + 10)

export const taoToanCanh = c => {
  const { cam, DT, he, nang, ren, $ } = c, sc = D.sc
  let L = null, may = null, bat = false, luu = null, an = [], tren = [], ngay = false, B = null, bay = null, cho = 0, nhan = [], dong = null, troi = null, chon = null
  const m = { ...GOC }, d = { ...GOC }
  document.head.append(Object.assign(document.createElement('style'), { textContent: CSS }))

  // ----- địa danh: chỗ đứng lấy từ cảnh thật; r, ph, th là khoảng cách và góc khi bay tới
  const den = V(-6, 0, 0).applyMatrix4(window.MDEN), CHO = SO.MOI.NOI_MOI[0][1]
  const NOI = [
    ['Đền Đông', den, 11, 10, 120], ['Đền Tây', pt(101, -14), 10, 10, 115], ['Chùa Gạo', pt(672, -27), 19, 9.9, 130], ['Đám Hát', pt(477, -9), 10, 9, 135], ['Đảo đu', DU.clone(), 8, 9, 130], ['Nghĩa trang liệt sĩ', PN(0, 0, 34), 12, 8, 140],
    ['Phố Mới', pt(P4.SQ, 12.5), 11, 8, 150], ['Sân bóng', PS(38, 0, 4), 9, 7, 150], ['Cuối làng', pt(4014, 0), 6, 6, 150], ['Ngã tư chợ', pt(1634, 0), 9, 6, 125], ['Ủy ban', pt(1348, -27), 11, 5, 135],
    ['Trường cấp 1', pt(2066, 26), 11, 4, 130], ['Trường cấp 3', pt(1140, 22), 11, 5, 150], ['Cầu Gạo', pt(P4.SC, 0), 6, 5, 145], ['Nghĩa trang Quả Linh', pt(P4.SM, 52), 5, 3, 165], ['Cồn Chùa', SO.MOI.CHO_CON, 4, 5, 170], ...SO.MOI.NOI_MOI
  ]
  // chỗ hắt sáng ban đêm: sân đền, sân bóng, quán... [x, y, z, bán kính, độ sáng, màu hắt, màu điểm sáng]
  const sang = () => {
    const l = [], t = (p, r, s, a, b) => l.push([p.x, p.y || 0, p.z, r, s, a, b])
    t(den, 46, .5, '255,160,80'); t(pt(101, -6), 40, .55, '255,150,70'); t(pt(101, D.RXX), 26, .6, '255,120,70'); t(pt(95, D.RXX), 15, .5, '90,255,110'); t(pt(672, -20), 42, .5, '255,185,100'); t(pt(477, -4), 40, .55, '255,165,85')
    for (const [x, z] of [[12, -19], [64, -19], [12, 19], [64, 19]]) t(PS(x, 13, z), 34, .42, '215,232,255', '#eaf3ff')
    t(PS(40, 5, 42), 26, .5, '255,120,110'); t(pt(P4.SQ, 6), 28, .7, '255,190,95'); t(pt(1634, 0), 30, .5, '255,190,110'); t(DU, 26, .4, '255,165,80'); t(PN(0, 0, 34), 34, .34, '255,190,120'); t(CHO, 46, .36, '255,180,100')
    return l
  }
  const taoMay = () => { const r = pt(101, D.RXX); return dungToanCanh({ SN: P4.SN, sang: sang(), rong: p => (p.x - r.x) ** 2 + (p.z - r.z) ** 2 < 260 && p.y < 9 }) }
  // chạy các bước dựng trong tối đa ms mili giây; hết việc thì gắn nhãn
  const dung = ms => {
    if (L) return true
    may = may || taoMay()
    const t0 = performance.now(); let r
    do r = may.next(); while (!r.done && performance.now() - t0 < ms)
    if (!r.done) return false
    L = r.value; may = { next: () => ({ done: true, value: L }) }; KHO.clear(); for (const e of L.anh) e.userData = {} // thả các thùng tam giác và canvas nháp
    dong = taoDong(L, DT); L.G.add(dong.G)
    for (const q of L.DOAN) { const b = new T.Box3(); for (const o of [...q.gon]) b.union(new T.Box3().setFromBufferAttribute(o.geometry.attributes.position)); q.b = b; q.gan = false }
    nhan = NOI.map(([t, p, y, u, r, g]) => taoNhan(t, p, y, u, r, g))
    for (const e of L.anh) theoAnh(e, () => bat || dangVao || viec.length > 0)
    chuanBi()
    window.__TC = { L, cam, dat: x => { bay = null; Object.assign(m, x); Object.assign(d, x) } }
    return true
  }
  // đang ở trên cao thì hình của toàn cảnh nằm yên trên card, đóng lại mới cho nhả
  const giuCard = x => L.G.traverse(o => { o.userData.giuBoNho = x })
  // tắt các đèn điểm của cảnh đi bộ khi ở trên cao, trả danh sách để bật lại
  const tatDen = () => { const l = []; sc.traverse(o => { if (o.isPointLight && o.visible) { o.visible = false; l.push(o) } }); return l }
  // đưa dần ảnh, lưới và mã vật liệu lên card đồ hoạ để lúc mở không khựng; mỗi việc một lượt
  let viec = [], vlCho = [], dangVao = 0, luot = 0
  const chuanBi = lai => {
    const S = new T.Scene(), b = new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType }), k = new T.PerspectiveCamera(60, 1, .1, 10); S.matrixWorldAutoUpdate = false; S.overrideMaterial = new T.MeshBasicMaterial()
    const ve = f => { const r = ren.getRenderTarget(); ren.setRenderTarget(b); f(); ren.setRenderTarget(r) }, anh = new Set()
    L.G.traverse(o => {
      if (!o.isMesh && !o.isPoints) return
      const u = o.material.uniforms || {}; for (const e of Object.values(u)) if (e && e.value && e.value.isTexture) anh.add(e.value)
      if (o.material.map) anh.add(o.material.map)
      viec.push(() => { const f = o.frustumCulled, p = S.children; o.frustumCulled = false; S.children = [o]; ve(() => ren.render(S, k)); S.children = p; o.frustumCulled = f })
    })
    for (const e of [...L.anh, ...anh]) viec.push(() => ren.initTexture(e))
    if (lai) { viec.push(() => b.dispose()); return } // mở lại: mã vật liệu còn đó, chỉ đưa hình và ảnh lên card
    viec.push(() => { const s = nang.castShadow, that = new T.Object3D(), f = () => { ren.compile(L.G, cam, sc); ren.compile(that, cam, sc) }; that.children = L.DOAN.flatMap(q => q.that); nang.castShadow = true; const l = tatDen(); if (DT) f(); else ve(f); nang.castShadow = s; l.forEach(o => { o.visible = true }); b.dispose(); const v = new Set(); L.G.traverse(o => { if (o.material) v.add(o.material) }); vlCho = [...v] })
  }
  // mã vật liệu biên dịch ngầm xong chưa
  const maXong = () => { vlCho = vlCho.filter(v => { const p = ren.properties.get(v).currentProgram; return p && !p.isReady() }); return !vlCho.length }
  // dựng dần khi màn đầu đã hiện hoặc người chơi đang đi; ở màn đầu làm nhanh hơn
  const ranh = () => {
    const choi = document.body.classList.contains('choi')
    if (window.LANG && !document.hidden && performance.now() > 1500 && !bat) { if (!L) dung(choi ? 5 : 10); else { const t = performance.now(); while (viec.length && performance.now() - t < 4) viec.shift()() } }
    if (!L || viec.length) window.setTimeout(ranh, choi ? 24 : 12)
  }
  window.setTimeout(ranh, 900)

  // ----- nhãn
  const taoNhan = (t, p, y, uu, r, gan = 1e9) => {
    const e = document.createElement('div'); e.className = 'dd an'; e.textContent = t; $('nhan').append(e)
    const n = { t, e, v: V(p.x, y, p.z), p, r, uu, gan, hien: false }
    return n
  }
  const q3 = V(0, 0, 0)
  const veNhan = () => {
    const W = innerWidth, H = innerHeight, da = []
    for (const n of nhan) { q3.copy(n.v).project(cam); n.X = (q3.x + 1) / 2 * W; n.Y = (1 - q3.y) / 2 * H; n.ok = q3.z < 1 && (m.r < n.gan || n === chon) && n.X > 20 && n.X < W - 20 && n.Y > 34 && n.Y < H - 40; n.w = n.w || n.e.offsetWidth || n.t.length * 8 + 18; n.h = n.h || (n.e.offsetHeight || 40) - (n.cao || 0) }
    // xếp theo mức quan trọng, nhãn đang hiện được ưu tiên chút để khỏi nhấp nháy
    for (const n of [...nhan].sort((a, b) => b.uu + (b.hien ? .8 : 0) + (b === chon ? 20 : 0) - a.uu - (a.hien ? .8 : 0) - (a === chon ? 20 : 0))) {
      const w = n.w / 2 - 5
      // vướng nhãn khác thì thử dựng cột cao hơn một nấc, hoặc xê chữ sang bên một chút
      let ok = false, cao = n.cao || 0, lech = n.lech || 0
      for (const [e, l] of [[cao, lech], ...KIEU_NHAN]) {
        const x0 = n.X + l - w, x1 = n.X + l + w, y0 = n.Y - n.h - e - 1, y1 = n.Y - 10 - e
        if (!n.ok || x0 < 2 || x1 > W - 2 || y0 < 2 || x1 > W - 92 && y1 > H - 250 || x0 < 129 && y0 < 47 || da.some(k => x0 < k[1] && x1 > k[0] && y0 < k[3] && y1 > k[2])) continue
        ok = true; cao = e; lech = l; n.o = [x0, x1, y0, y1]; da.push(n.o); break
      }
      if (cao !== n.cao) { n.cao = cao; n.e.style.setProperty('--c', 14 + cao + 'px') }
      if (lech !== n.lech) { n.lech = lech; n.e.style.setProperty('--l', -lech + 'px') }
      if (ok !== n.hien) { n.hien = ok; n.e.classList.toggle('an', !ok) }
      if (n.ok) n.e.style.transform = `translate(-50%,-100%) translate(${(n.X + lech).toFixed(1)}px,${n.Y.toFixed(1)}px)`
    }
  }

  // ----- máy quay
  const kep = o => { o.r = Math.max(70, Math.min(1500, o.r)); o.ph = Math.max(.14, Math.min(1.4, o.ph)); o.x = Math.max(-620, Math.min(1330, o.x)); o.z = Math.max(-680, Math.min(620, o.z)) }
  // bỏ qua cú bay đang chạy: dừng ngay tại chỗ, cú lướt mở đầu thì về góc nhìn chính
  const boQua = () => { if (!bay) return; const b = bay; bay = null; if (b.mo) Object.assign(d, GOC); else Object.assign(d, m) }
  const dang = () => { if (bay) { const mo = bay.mo; bay = null; if (!mo) Object.assign(d, m); else Object.assign(d, GOC) } if (chon) { chon.e.classList.remove('chon'); chon = null } }
  // bay từ chỗ đang đứng tới một góc nhìn, giữa đường nâng cao lên một chút
  const bayToi = (b, giay, cong, mo) => { const a = { ...m }; b = { ...b }; b.th = a.th + Math.atan2(Math.sin(b.th - a.th), Math.cos(b.th - a.th)); bay = { t: 0, giay, a, b, cong, mo } }
  const toi = n => {
    if (chon) chon.e.classList.remove('chon'); chon = n; n.e.classList.add('chon')
    const l = Math.hypot(n.p.x - m.x, n.p.z - m.z)
    bayToi({ x: n.p.x, z: n.p.z, r: n.r, ph: .52, th: m.th }, 1.3 + Math.min(1.2, l / 700), Math.min(170, l * .28))
  }
  // chạm một cái lên nhãn thì bay tới; kéo, chụm bắt đầu trên nhãn vẫn là kéo, chụm cảnh
  let cham = null
  const nhanTai = (x, y) => nhan.filter(n => n.hien && x > n.o[0] - 4 && x < n.o[1] + 4 && y > n.o[2] - 5 && y < n.o[3] + 9).sort((a, b) => Math.abs(a.o[2] + a.o[3] - 2 * y) - Math.abs(b.o[2] + b.o[3] - 2 * y))[0]
  // khung giữ riêng pointer event trên mặt vẽ, nên ở đây nghe touchstart, mousedown và click
  let lucNgon = -1e9
  const xuong = (v, x, y, mot) => { if (!bat) return; const mo = bay && bay.mo; if (mo) boQua(); cham = mot && !mo && v.target === ren.domElement ? { x, y, t: v.timeStamp } : null }
  addEventListener('touchstart', v => { lucNgon = v.timeStamp; const t = v.touches[0]; xuong(v, t.clientX, t.clientY, v.touches.length === 1) }, { capture: true, passive: true })
  addEventListener('mousedown', v => { if (v.timeStamp - lucNgon > 900) xuong(v, v.clientX, v.clientY, v.button === 0 && !v.shiftKey) }, true)
  addEventListener('click', v => { const c = cham; cham = null; if (!bat || !c || v.timeStamp - c.t > 700 || Math.hypot(v.clientX - c.x, v.clientY - c.y) > 9) return; const n = nhanTai(c.x, c.y); if (n) toi(n) }, true)

  // ----- ngày, đêm
  const SANG = { den: [.7, 1.8], hang: [.25, .85], kinh: [.08, 1] }
  const doiNgay = x => {
    ngay = x; U.dem.value = x ? 0 : 1; L.den.visible = L.sao.visible = !x
// màu sương trùng màu chân trời; máy tính phủ sắc độ sau cùng nên lấy số trước khi phủ
    const [r, g, b] = x ? (DT ? [.64, .672, .69] : [.77, .85, .92]) : DT ? [.0072, .0185, .055] : [.0125, .0225, .047]
    sc.fog = new T.Fog(new T.Color().setRGB(r, g, b), x ? 520 : 560, x ? 3900 : 3000)
    c.troi(true, x)
    if (troi) { troi.scale.setScalar(30000 / troi.geometry.parameters.radius); const u = troi.material.uniforms; if (x) { u.a.value.setRGB(.62, .76, .9); u.b.value.setRGB(.16, .38, .74); u.am.value.setRGB(.42, .25, .08) } U.troiA.value.copy(u.a.value); U.troiB.value.copy(u.b.value); if (!x) { U.troiA.value.setRGB(.03, .045, .085); U.troiB.value.setRGB(.012, .022, .055) } }
    U.nangM.value.setRGB(...(x ? [1, .82, .5] : [.35, .42, .6]))
    for (const k in SANG) if (D.M[k]) D.M[k].emissiveIntensity = SANG[k][x ? 0 : 1]
    document.body.classList.toggle('tcngay', x); $('tcdoi').textContent = x ? 'Ban đêm' : 'Ban ngày'; bong.cu = null
  }
  // ----- bóng đổ: một tấm bóng tĩnh ôm vùng đang nhìn, chỉ vẽ lại khi đi xa hoặc phóng nhiều
  const HN = V(-.72, .5, .5).normalize(), bong = { cu: null }
  U.nangH.value.copy(HN)
  const datBong = () => {
    const h = Math.max(120, Math.min(720, m.r * .92)), f = m.r * .12, x = m.x - Math.sin(m.th) * f, z = m.z - Math.cos(m.th) * f, b = bong.cu
    if (b && Math.abs(h / b.h - 1) < .22 && Math.hypot(x - b.x, z - b.z) < b.h * .2 || b && bay && performance.now() - b.t < 260) return
    bong.cu = { x, z, h, t: performance.now() }
    const k = nang.shadow.camera; k.left = k.bottom = -h; k.right = k.top = h; k.near = 50; k.far = 2600; k.updateProjectionMatrix()
    nang.target.position.set(x, 0, z); nang.position.copy(HN).multiplyScalar(1200).add(nang.target.position); nang.target.updateMatrixWorld(); nang.updateMatrixWorld()
    nang.shadow.normalBias = h / 420; nang.shadow.bias = -.0004; nang.shadow.needsUpdate = true
  }
  const coBong = n => { const s = nang.shadow; if (s.map) { s.map.dispose(); s.map = null } s.mapSize.set(n, n) }

  // ----- ban ngày lại gần thì dùng lưới thật; ban đêm giữ bản gọn vì chỉ bản gọn nhận đèn hắt
  const doiGan = () => {
    const tam = DT ? 175 : 250
    for (const q of L.DOAN) {
      const l = q.b.distanceToPoint(cam.position), g = ngay && m.r < tam * 1.25 && l < (q.gan ? tam * 1.12 : tam)
      if (!g && ngay && m.r < tam * 2 && l < tam * 1.5 && !(q.sap > performance.now())) { q.sap = performance.now() + 4000; for (const o of q.that) sapHien(o) }
      if (g === q.gan) continue
      q.gan = g; for (const o of q.gon) o.visible = !g; for (const o of q.that) { o.visible = g; if (g) o.layers.mask = 1 }
    }
  }

  const TC = {
    get bat() { return bat }, get sanSang() { return !!L }, get diaDanh() { return nhan }, get goc() { return { ...m } },
    doi() { if (bat) doiNgay(!ngay) },
    // bay mở đầu của phim giới thiệu, dai giây: từ cánh đồng tây nam vào sát mặt ao Đám Hát
    bay(dai) { this.vao(() => { if (ngay) doiNgay(false); B = { t: 0, dai }; bay = null; U.den.value = 0 }) }, xongBay() { B = null; U.den.value = 1; this.ra() },
    vao(xong) {
      if (bat || dangVao) return
      $('man').classList.add('co')
      const lan = dangVao = ++luot, t0 = performance.now(), sap = L ? sapHien(L.G, L.anh) : () => true; let lai = L && !viec.length
      // chưa dựng xong thì dựng nốt từng lượt ngắn sau màn đen
      const tiep = () => {
        if (lan !== dangVao) return
        const t = performance.now()
        if (lai) { if (sap() || t - t0 > 4000) { lai = false; chuanBi(true) } } else if (!L) dung(45); else while (viec.length && performance.now() - t < 40) viec.shift()()
        if (!L || lai || viec.length || !maXong() && t - t0 < 6000) { window.setTimeout(tiep, 4); return }
        giuGan(true); giuCard(true); dangVao = 0; bat = true; c.luuCanh(); an = []
        troi = troi || sc.children.find(o => o.material && o.material.uniforms && o.material.uniforms.am && o.geometry.type === 'SphereGeometry')
        luu = { fog: sc.fog, far: cam.far, fov: cam.fov, near: cam.near, he: null, lop: new Map(), em: Object.fromEntries(Object.keys(SANG).map(k => [k, D.M[k] && D.M[k].emissiveIntensity])), bong: [nang.shadow.mapSize.x, nang.shadow.bias, nang.shadow.normalBias, nang.castShadow, ...['left', 'right', 'top', 'bottom', 'near', 'far'].map(k => nang.shadow.camera[k])] }
        for (const q of L.DOAN) for (const o of q.that) luu.lop.set(o, o.layers.mask)
        for (const o of sc.children) if (o !== L.G && o.visible && !o.isLight && !o.userData.giuLai && o !== cam && o !== troi) { o.visible = false; an.push(o) }
        tren = cam.children.filter(o => o.visible); tren.forEach(o => { o.visible = false })
        luu.den = tatDen(); L.G.visible = true
        Object.assign(m, GOC); Object.assign(d, GOC); chon = null; for (const n of nhan) n.e.classList.remove('chon')
        cam.far = 34000; cam.near = 40; nang.castShadow = true; coBong(2048); doiNgay(!c.dem())
        document.body.classList.add('toancanh'); c.vaoXong(true)
        if (xong) xong(); else { const a = { x: 170, z: -60, r: 1480, th: GOC.th - .62, ph: .8 }; Object.assign(m, a); bayToi(GOC, 3, 0, true) }
        datBong(); $('man').classList.remove('co')
      }
      window.setTimeout(tiep, 350)
    },
    ra() {
      if (dangVao && !bat) { dangVao = 0; $('man').classList.remove('co') }
      if (!bat) return
      bat = false; bay = null; L.G.visible = false; giuCard(false); catNgay(L.G); giuGan(false)
      for (const q of L.DOAN) if (q.gan) { q.gan = false; for (const o of q.gon) o.visible = true; for (const o of q.that) o.visible = false }
      for (const [o, k] of luu.lop) o.layers.mask = k
      luu.den.forEach(o => { o.visible = true }); an.forEach(o => { o.visible = true }); tren.forEach(o => { o.visible = true })
      sc.fog = luu.fog; cam.far = luu.far; cam.fov = luu.fov; cam.near = luu.near
      const s = nang.shadow, [n, a, b, x, ...k] = luu.bong; coBong(n); s.bias = a; s.normalBias = b; nang.castShadow = x;['left', 'right', 'top', 'bottom', 'near', 'far'].forEach((e, i) => { s.camera[e] = k[i] }); s.camera.updateProjectionMatrix(); s.needsUpdate = true
      for (const e in luu.em) if (D.M[e]) D.M[e].emissiveIntensity = luu.em[e]
      cam.updateProjectionMatrix(); document.body.classList.remove('toancanh', 'tcngay')
      const f = cam.fov; c.troi(false); c.vaoXong(false, f)
    },
    veGoc() { dang(); bayToi(GOC, 1.4, 0) }, dat(x) { bay = null; Object.assign(d, x); kep(d) },
    phong(k) { dang(); d.r *= k; kep(d) }, xoay(a, b) { dang(); d.th -= a; d.ph += b; kep(d) },
    keo(x, y) { if (!x && !y) return; dang(); const k = 2 * Math.tan(cam.fov * PI / 360) * m.r / innerHeight, s = Math.sin(m.th), q = Math.cos(m.th), b = y * k / Math.max(.35, Math.sin(m.ph)); d.x -= x * k * q + b * s; d.z -= -x * k * s + b * q; kep(d) },
    toi(t) { const n = nhan.find(n => n.t === t); if (n) toi(n) },
    buoc(dt, D30) {
      if (B) {
        B.t += dt; const u = Math.min(1, B.t / B.dai), w = u * u * (3 - 2 * u), l = (a, b) => a + (b - a) * w
        Object.assign(d, { x: l(-150, 40), z: l(330, -20), r: l(560, 250), th: l(GOC.th - .35, GOC.th + .25), ph: l(.24, .4) }); if (B.t < .1) Object.assign(m, d)
        U.den.value = Math.min(1, u * 1.5)
      }
      if (bay) {
        bay.t += Math.min(dt, .05); const u = Math.min(1, bay.t / bay.giay), w = muot(u)
        for (const k in m) m[k] = bay.a[k] + (bay.b[k] - bay.a[k]) * w
        m.r += bay.cong * Math.sin(PI * w); Object.assign(d, m); if (u >= 1) { Object.assign(d, bay.b); bay = null }
      } else { const e = 1 - Math.exp(-dt * 9); for (const k in m) m[k] += (d[k] - m[k]) * e }
      cam.fov = innerWidth / innerHeight > 1.9 ? 31 : 34.5; cam.near = Math.max(4, m.r * .1); cam.updateProjectionMatrix()
      const h = Math.cos(m.ph) * m.r; cam.position.set(m.x + Math.sin(m.th) * h, Math.sin(m.ph) * m.r, m.z + Math.cos(m.th) * h); cam.lookAt(m.x, 0, m.z); cam.updateMatrixWorld(true)
      L.vlDen.uniforms.k.value = ren.domElement.height / 2 / Math.tan(cam.fov * PI / 360); c.to.value = m.r > 300 ? 2.3 : 1.5
      U.gio.value = c.gio.value
      if (ngay) { he.color.set(0xc3d8f2); he.groundColor.set(0x7d7452); he.intensity = 1.75; nang.color.set(0xffdfa8); nang.intensity = 3.4 } else { he.color.set(0x6a82b0); he.groundColor.set(0x221f1c); he.intensity = 1.12 + Math.min(.8, D30.chop) * .55; nang.color.set(0xa6bcf0); nang.intensity = 1 }
      datBong(); doiGan(); dong.buoc(dt, !ngay, L.vlDen.uniforms.k.value)
      if (D30.st.bat && D30.st.pha >= 5) { cho -= dt; if (cho <= 0) { cho = rr(.12, .34); const p = px(rr(470, 1170), rr(230, 900)); D30.banLen(V(p[0], 0, p[1]), rr(60, 135), rr(2, 5)) } }
      veNhan()
    }
  }
  return TC
}
