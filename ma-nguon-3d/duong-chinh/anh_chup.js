// Chế độ chụp ảnh: nút chụp to, phóng, nghiêng, tự chụp mình; ảnh tự cất vào sổ, chụp xong chơi tiếp ngay. Nút thoát lúc nào cũng hiện.
import { MOI_KHUNG } from './dang_ky.js'
import { moLop } from './lop.js'
import { sanKho, danhSach, cat, lay, xoa, biChan, TRAN } from './anh_kho.js'
import { nhin, gan, dan, dangDan, XU } from './anh_moc.js'
import { moSo, xemAnh, tiengChup, nhac, capNhat } from './so_ky_niem.js'
const B = document.body, PI = Math.PI, DAI = 1280, DAINHO = 288, kep = (x, a, b) => Math.max(a, Math.min(b, x))
const NET = d => `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`
const I_X = NET('<path d="m6 6 12 12M18 6 6 18"/>'), I_TU = NET('<circle cx="12" cy="10" r="3"/><path d="M6.5 18a5.6 5.6 0 0 1 11 0"/><path d="M3 9V5.5A2.5 2.5 0 0 1 5.500 3H8M16 3h2.500A2.500 2.500 0 0 1 21 5.500V9"/>')
const I_SO = NET('<path d="M5 4.500A1.500 1.500 0 0 1 6.500 3H19v18H6.500A1.500 1.500 0 0 1 5 19.500z"/><path d="M8.500 3v18"/><rect x="11" y="7" width="5.600" height="4.400"/>'), I_MAY = NET('<rect x="3" y="7" width="18" height="12.500" rx="2"/><circle cx="12" cy="13" r="3.600"/><path d="m8 7 1.400-2.600h5.200L16 7"/>')
const CSS = `
.chupanh>:not(canvas):not(.giu),.chupanh>:not(canvas):not(.giu) *{visibility:hidden!important}
#cha{position:fixed;inset:0;z-index:8;display:none;pointer-events:none;font-family:"Noto Sans",system-ui,sans-serif;color:#fff4dc}.chupanh #cha{display:block}
#cha button{pointer-events:auto;position:absolute;padding:0;display:grid;place-items:center;border-radius:50%;width:50px;height:50px;color:#ffe3b0;background:var(--then);border:1.5px solid #e0b26499;box-shadow:0 2px 8px #0007;cursor:pointer;touch-action:manipulation;font:700 15px "Noto Sans",system-ui,sans-serif}
#cha button:focus-visible,#cha .ktr:focus-visible,#kngoi:focus-visible{outline:2px solid #ffe3b0;outline-offset:2px}
#cha .thoat{left:var(--t);top:10px}#cha .so{left:calc(var(--t) + 2px);bottom:calc(var(--d) + 6px)}
#cha .bam{right:calc(var(--p) + 4px);top:50%;width:78px;height:78px;margin-top:-39px;border:4px solid #fff;background:radial-gradient(circle,#d8362a 0 58%,#0000 60%);box-shadow:0 2px 10px #0009,inset 0 0 0 2px #0005}#cha .bam:active{transform:scale(.92)}
#cha .tu{right:calc(var(--p) + 18px);top:calc(50% - 101px)}#cha .tu.co{color:#3a1604;background:var(--quy);border-color:#fff0c4}
#cha .cuoi{right:calc(var(--p) + 16px);top:calc(50% + 51px);width:54px;height:54px;border-radius:11px;border:2px solid #fff4dc;overflow:hidden;display:none}#cha .cuoi.co{display:block}#cha .cuoi canvas{position:static;width:100%;height:100%;object-fit:cover;cursor:pointer}
#cha .dang{position:absolute;right:var(--p);top:10px;display:none;gap:7px}#cha .dang.co{display:flex}#cha .dang button{position:static;width:auto;height:44px;padding:0 15px;border-radius:22px}#cha .dang button.co{color:#3a1604;background:var(--quy);border-color:#fff0c4}
#cha .ten{position:absolute;left:calc(var(--t) + 60px);top:12px;height:46px;max-width:min(38vw,300px);display:flex;align-items:center;gap:8px;font:600 14.5px/1.25 "Noto Sans",system-ui,sans-serif;text-shadow:0 1px 4px #000,0 0 3px #000;opacity:0;transition:opacity .3s}#cha .ten.co{opacity:1}#cha .ten::before{content:"";width:10px;height:10px;flex:none;border-radius:50%;border:2px solid #ffe3b0;box-shadow:0 0 3px #000}#cha .ten.vao::before{background:#ffc65a}
#cha .chinh{position:absolute;left:50%;bottom:calc(var(--d) + 6px);transform:translateX(-50%);display:flex;gap:16px}
#cha .ktr{pointer-events:auto;position:relative;width:min(23vw,176px);height:46px;touch-action:none;cursor:ew-resize;text-align:center;font:600 13px/20px "Noto Sans",system-ui,sans-serif;text-shadow:0 1px 3px #000,0 0 3px #000}
#cha .ktr::before{content:"";position:absolute;left:8px;right:8px;top:31px;height:4px;border-radius:2px;background:#fff9;box-shadow:0 0 3px #000}#cha .ktr i{position:absolute;top:22px;left:8px;width:22px;height:22px;margin-left:-11px;border-radius:50%;background:#ffd98a;border:2px solid #fff;box-shadow:0 1px 4px #000a}
#cha .chop{position:absolute;inset:0;background:#fff;opacity:0}#cha .bay{position:absolute;left:0;top:0;width:288px;height:auto;inset:auto;border:4px solid #fff;border-radius:6px;box-shadow:0 4px 18px #000a}
#cha .day{pointer-events:auto;position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(400px,62vw);padding:14px 16px;border-radius:16px;background:linear-gradient(#45201af7,#260e0af7);border:1.5px solid #e0b26499;text-align:center;font:600 15.5px/1.4 "Noto Sans",system-ui,sans-serif;display:none}#cha .day.co{display:block}#cha .day div{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:11px}#cha .day button{position:static;width:auto;height:46px;padding:0 15px;border-radius:23px}
#kngoi{position:fixed;right:var(--p);top:62px;width:46px;height:46px;padding:0;display:none;place-items:center;border-radius:50%;color:#ffe3b0;background:#2a100b99;border:1.5px solid #e0b26480;opacity:0;transition:opacity .6s;pointer-events:none;z-index:1;cursor:pointer;touch-action:manipulation}
.choi #kngoi{display:grid}#kngoi.co{opacity:.72;pointer-events:auto}.khoa #kngoi,.toancanh #kngoi,.annut #kngoi,.dangmo #kngoi,body:has(:is(#dk.mo,#hai.co,#chon.co,#ketc.co,#man.co,#bph.co)) #kngoi{display:none}
body.traitay #cha .bam{right:auto;left:calc(var(--t) + 4px)}body.traitay #cha .tu{right:auto;left:calc(var(--t) + 68px);top:calc(50% - 82px)}body.traitay #cha .cuoi{right:auto;left:calc(var(--t) + 16px)}body.traitay #cha .so{left:auto;right:calc(var(--p) + 2px)}
@media(max-height:350px){#cha .bam{width:66px;height:66px;margin-top:-33px}#cha .tu{top:calc(50% - 90px)}#cha .cuoi{top:calc(50% + 40px)}}
@media(prefers-reduced-motion:reduce){#cha .chop{display:none}}`

// c: {ctx(), cv, cam, gocNhin, DTD, xe(), dungDuoc(), moRa(), ve(), net(t): đặt độ nét và trả độ nét cũ}
export const taoChupAnh = c => {
  const st = document.createElement('style'); st.textContent = CSS; document.head.append(st)
  const the = (t, lop, chu, cha) => { const e = document.createElement(t); if (lop) e.className = lop; if (chu) e.textContent = chu; cha && cha.append(e); return e }
  const o = the('div', 'giu', '', B); o.id = 'cha'
  const nut = (lop, ten, hinh, lam, cha = o) => { const b = the('button', lop, hinh ? '' : ten, cha); if (hinh) { b.innerHTML = hinh; b.setAttribute('aria-label', ten) } b.onclick = lam; return b }
  const chop = the('div', 'chop', '', o), nTen = the('div', 'ten', '', o)
  nut('thoat', 'Thoát chụp ảnh', I_X, () => ra()); nut('so', 'Sổ kỷ niệm', I_SO, () => moSo())
  const nTu = nut('tu', 'Tự chụp mình', I_TU, () => datTu(!tuChup)), nBam = nut('bam', 'Chụp', ' ', () => bam())
  const nCuoi = nut('cuoi', 'Xem ảnh vừa chụp', ' ', () => { const d = danhSach(); d.length && xemAnh(d, 0, x => x && napCuoi()) }), cvCuoi = document.createElement('canvas'); nCuoi.replaceChildren(cvCuoi)
  const hDang = the('div', 'dang', '', o), DANG = [['vay', 'Vẫy tay'], ['chap', 'Chắp tay'], ['hai', 'Hai ngón']], nDang = DANG.map(([ma, ten]) => nut('', ten, '', () => datDang(dang === ma ? '' : ma), hDang))
  let bat = false, dong_ = null, dangCho = 0, luc = 0, dangLuu = 0, tuChup = false, dang = '', phong = 1, nghieng = 0, gocCu = 0, daDoi = false, daNoi = false
  // ----- thanh kéo: phóng, nghiêng
  const hChinh = the('div', 'chinh', '', o)
  const thanh = (ten, a, b, buoc, lay_, dat, chu, nam) => {
    const e = the('div', 'ktr', '', hChinh), s = the('span', '', '', e), n = the('i', '', '', e); e.tabIndex = 0; e.setAttribute('role', 'slider'); e.setAttribute('aria-label', ten); e.setAttribute('aria-valuemin', a); e.setAttribute('aria-valuemax', b)
    const ve = () => { const v = lay_(), u = (v - a) / (b - a); n.style.left = `calc(8px + (100% - 16px)*${u})`; s.textContent = ten + ' ' + chu(v); e.setAttribute('aria-valuenow', v.toFixed(1)); e.setAttribute('aria-valuetext', chu(v)) }
    const theo = x => { const r = e.getBoundingClientRect(); let v = a + kep((x - r.left - 8) / (r.width - 16), 0, 1) * (b - a); if (Math.abs(v - nam) < (b - a) * .045) v = nam; dat(v); ve() }
    e.onpointerdown = q => { q.stopPropagation(); try { e.setPointerCapture(q.pointerId) } catch (z) {} e.dataset.keo = 1; theo(q.clientX) }
    e.onpointermove = q => { if (e.dataset.keo) theo(q.clientX) }; e.onpointerup = e.onpointercancel = () => { delete e.dataset.keo }
    e.onkeydown = q => { const h = q.code === 'ArrowRight' || q.code === 'ArrowUp' ? 1 : q.code === 'ArrowLeft' || q.code === 'ArrowDown' ? -1 : 0; if (h) { q.preventDefault(); dat(kep(lay_() + h * buoc, a, b)); ve() } }
    ve(); return ve
  }
  const datPhong = v => { phong = kep(v, 1, 3.2) }
  const vePhong = thanh('Phóng', 1, 3.2, .2, () => phong, datPhong, v => v.toFixed(1).replace('.', ',') + '×', 1), veNghieng = thanh('Nghiêng', -20, 20, 2, () => nghieng, v => { nghieng = v }, v => Math.round(v) + '°', 0)
  // hai ngón chụm ở nửa phải màn, hoặc lăn chuột, cũng phóng được; ngón đang chụm thì không xoay góc nhìn
  const tay = new Map(), nuot = new Set()
  const cachTay = () => { const [p, q] = [...tay.values()]; return Math.hypot(p.x - q.x, p.y - q.y) }
  addEventListener('pointerdown', e => { if (!bat || e.target !== c.cv || e.pointerType === 'mouse' || !document.body.classList.contains('traitay') === e.clientX < innerWidth * .42) return; tay.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (tay.size === 2) for (const i of tay.keys()) nuot.add(i) }, true)
  addEventListener('pointermove', e => { const t = tay.get(e.pointerId); if (!t) return; const co = tay.size === 2, l = co && cachTay(); t.x = e.clientX; t.y = e.clientY; if (co && l > 20) { datPhong(phong * cachTay() / l); vePhong() } if (nuot.has(e.pointerId)) e.stopImmediatePropagation() }, true)
  for (const t of ['pointerup', 'pointercancel']) addEventListener(t, e => { tay.delete(e.pointerId); nuot.delete(e.pointerId) }, true)
  c.cv.addEventListener('wheel', e => { if (bat) { e.preventDefault(); datPhong(phong * Math.exp(-e.deltaY * .001)); vePhong() } }, { passive: false })

  // ----- tự chụp mình
  const duocTu = () => c.dungDuoc() && !c.xe() && !!c.ctx().NV
  const datDang = m => {
    const ng = c.ctx().NV; if (!ng) return; if (dang && dang !== 'hai') ng.lam(''); if (dang === 'hai') ng.tayToi(1, null)
    dang = m; nDang.forEach((b, i) => { b.classList.toggle('co', DANG[i][0] === m); b.setAttribute('aria-pressed', DANG[i][0] === m) })
    if (m === 'hai') ng.tayToi(1, { ba: c.V(.27, .5, .24), cuc: c.V(.55, -1, -.1), nam: 'haingon', nhanh: 12 }); else if (m) ng.lam(m, 1e9)
  }
  const datTu = x => {
    if (x && !duocTu()) { nhac(c.xe() ? 'Xuống xe rồi tự chụp nhé' : 'Chỗ này chưa tự chụp được'); return }
    if (x === tuChup) return; tuChup = x; nTu.classList.toggle('co', x); nTu.setAttribute('aria-pressed', x); hDang.classList.toggle('co', x)
    if (x) { gocCu = c.gocNhin.goc; c.gocNhin.dungLen(); if (gocCu !== 3) c.gocNhin.dat(3) } else { datDang(''); if (gocCu !== 3) c.gocNhin.dat(gocCu) }
  }
  // đặt máy quay cho khung sắp vẽ; vẽ xong traVe() trả lại nguyên chỗ
  const cam = c.cam, P0 = cam.position.clone(), Q0 = cam.quaternion.clone(), nhinToi = P0.clone(); let F0 = cam.fov
  const truocVe = dt => {
    if (!bat) return
    if (!B.classList.contains('choi') || B.classList.contains('toancanh')) { ra(); return }
    if (tuChup && !duocTu()) datTu(false)
    P0.copy(cam.position); Q0.copy(cam.quaternion); F0 = cam.fov; daDoi = true
    if (tuChup) {
      const q = c.ctx(), S = q.p, w = q.huong, sn = Math.sin(w), cs = Math.cos(w), p = kep(cam.rotation.x, -.5, .4), R = Math.max(.75, Math.min(1.8, c.DTD.lui(S.x, S.z, -sn, -cs, 2.1) - .3)), l = .24 * R
      cam.position.set(S.x - sn * R * Math.cos(p) + cs * l, S.y + 1.5 - Math.sin(p) * R, S.z - cs * R * Math.cos(p) - sn * l); nhinToi.set(S.x + cs * l, S.y + 1.36, S.z - sn * l); cam.up.set(0, 1, 0); cam.lookAt(nhinToi)
      q.NV.dat(S.x, S.y, S.z, w); q.NV.hien(true)
    }
    if (nghieng) cam.rotateZ(nghieng * PI / 180)
    if (phong !== 1) { cam.fov = Math.atan(Math.tan(F0 * PI / 360) / phong) * 360 / PI } cam.updateProjectionMatrix()
    nhip -= dt; if (nhip <= 0) { nhip = .25; cam.updateMatrixWorld(); nhanMoc() }
  }
  const traVe = () => { if (!daDoi) return; daDoi = false; cam.position.copy(P0); cam.quaternion.copy(Q0); if (cam.fov !== F0) { cam.fov = F0; cam.updateProjectionMatrix() } }

  // ----- bấm chụp
  const hoi = the('div', 'day', '', o)
  const hoiDay = () => {
    const cu = danhSach().filter(m => !dangDan(m.id)).pop(); hoi.replaceChildren('Sổ đã đủ ' + TRAN + ' ảnh.'); const h = the('div', '', '', hoi), het = () => hoi.classList.remove('co')
    if (cu) nut('', 'Bỏ ảnh cũ nhất', '', async () => { het(); await xoa(cu.id); bam() }, h); nut('', 'Mở sổ chọn ảnh bỏ', '', () => { het(); moSo('anh') }, h); nut('', 'Thôi', '', het, h); hoi.classList.add('co')
  }
  const bam = () => {
    if (!bat || dangCho >= 5) return
    if (danhSach().length + dangLuu + dangCho >= TRAN) { hoiDay(); return }
    dangCho++ // bấm nhanh hơn máy vẽ thì xếp hàng, không bỏ cú bấm nào
  }
  // gọi ngay sau khi vẽ xong một khung, lúc ảnh còn nằm trong khung vẽ
  const sauVe = () => { const n = performance.now(); if (!dangCho || n - luc < 320) return; luc = n; dangCho--; if (bat) chup() }
  const chup = () => {
    // máy đang chạy độ nét thấp thì vẽ riêng khung này cho nét
    const cu = c.net(), can = DAI / innerWidth; let doi = false; if (cu < can * .92) { c.net(can); c.ve(); doi = true }
    const v = c.cv, W = DAI, H = Math.round(DAI * v.height / v.width), to = document.createElement('canvas'), nh = document.createElement('canvas'); to.width = W; to.height = H; nh.width = DAINHO; nh.height = Math.round(DAINHO * H / W)
    const g = to.getContext('2d', { alpha: false }); g.drawImage(v, 0, 0, W, H); if (doi) { c.net(cu); c.ve() }
    nh.getContext('2d').drawImage(to, 0, 0, nh.width, nh.height)
    g.font = '600 18px "Noto Serif",Georgia,serif'; g.textAlign = 'right'; g.textBaseline = 'alphabetic'; g.shadowColor = '#000'; g.shadowBlur = 4; g.fillStyle = '#ffffffb0'; g.fillText('nmdung3114', W - 20, H - 14)
    let n = nhin(cam, true); if (!n || !n.vao) n = nhin(cam); const moc = n && n.vao ? n.moc : null, t = c.ctx(), ten = document.getElementById('ten')
    hieuUng(nh); tiengChup(t.k.loa()); luu(to, nh, { luc: Date.now(), w: W, h: H, moc: moc ? moc.ma : '', noi: moc ? moc.ten : ten && ten.textContent || 'Làng Gạo', dem: t.dem ? 1 : 0 }, moc)
  }
  const hieuUng = nh => {
    chop.animate([{ opacity: .75 }, { opacity: 0 }], { duration: 260, easing: 'ease-out' })
    const b = document.createElement('canvas'); b.width = nh.width; b.height = nh.height; b.getContext('2d').drawImage(nh, 0, 0); b.className = 'bay'; o.append(b)
    const r = nBam.getBoundingClientRect(), x0 = innerWidth / 2 - 144, y0 = innerHeight / 2 - 70, x1 = r.left + r.width / 2 - 144, y1 = r.bottom + 40 - 68
    const a = b.animate([{ transform: `translate(${x0}px,${y0}px) scale(1.25)`, opacity: 1 }, { transform: `translate(${x0}px,${y0}px) scale(1.1)`, opacity: 1, offset: .35 }, { transform: `translate(${x1}px,${y1}px) scale(.17)`, opacity: .9 }], { duration: 620, easing: 'ease-in' })
    a.onfinish = a.oncancel = () => { b.remove(); b.width = 0 }; veCuoi(nh)
  }
  const veCuoi = nh => { cvCuoi.width = cvCuoi.height = 108; const g = cvCuoi.getContext('2d'), k = Math.max(108 / nh.width, 108 / nh.height); g.drawImage(nh, (108 - nh.width * k) / 2, (108 - nh.height * k) / 2, nh.width * k, nh.height * k); nCuoi.classList.add('co') }
  const nen = (cv, q) => new Promise(x => cv.toBlob(x, 'image/jpeg', q))
  const luu = async (to, nh, m, moc) => {
    dangLuu++
    try {
      const [a, b] = await Promise.all([nen(to, .87), nen(nh, .8)]); to.width = nh.width = 0
      if (!a || !b) { nhac('Máy này chưa lưu được ảnh'); return }
      const muc = await cat(m, a, b), con = TRAN - danhSach().length
      let g = 0, r = null; if (moc && !dangDanO(moc)) { r = dan(moc, muc.id, m.luc); g = r.cum || r.ca ? 5200 : 2600; nhac(r.ca ? 'Đủ cả cuốn sổ rồi. Trong Tủ đồ, mục Đồ cầm, có thêm chiếc máy ảnh.' : r.cum ? r.cum.loi + ' Thêm ' + XU + ' xu.' : moc.ten + ' đã dán vào sổ', g) }
      if (muc.tam && !daNoi) { daNoi = true; const x = biChan() ? 'Trình duyệt đang chặn lưu, ảnh chỉ còn trong lượt chơi này. Tải về máy nếu muốn giữ.' : 'Máy hết chỗ lưu, ảnh này chỉ còn trong lượt chơi. Tải về máy nếu muốn giữ.'; if (g) window.setTimeout(() => nhac(x, 5200), g); else nhac(x, 5200) }
      else if (!g && con <= 5) nhac(con ? 'Sổ còn chỗ cho ' + con + ' ảnh' : 'Sổ vừa đủ ' + TRAN + ' ảnh')
      capNhat()
    } catch (e) { console.error(e); nhac('Chưa cất được ảnh này') } finally { dangLuu-- }
  }
  const dangDanO = m => danhSach().find(x => { const d = dangDan(x.id); return d && d.ma === m.ma })

  // ----- vào, ra
  const phim = e => {
    if (e.code === 'Space' || e.code === 'Enter') { if (e.target.tagName !== 'BUTTON') { e.preventDefault(); if (!e.repeat) bam() } return false }
    return !e.target.closest?.('.ktr') && /^(Key[WASD]|Arrow|Shift)/.test(e.code)
  }
  // ảnh gần nhất hiện ở góc
  const napCuoi = async () => { const m = danhSach()[0]; if (!m) { nCuoi.classList.remove('co'); return } const b = await lay(m.id, 'nho'); if (b && !dangLuu) try { const i = await createImageBitmap(b); veCuoi(i); i.close() } catch (e) { /* máy không giải được ảnh thì để ô trống */ } }
  const vao = () => {
    if (bat) return; bat = true; dangCho = 0; phong = 1; nghieng = 0; vePhong(); veNghieng(); hoi.classList.remove('co'); an()
    B.classList.add('chupanh'); dong_ = moLop({ dong: ra, phim }); c.moRa && c.moRa()
    sanKho().then(napCuoi)
  }
  const ra = () => {
    if (!bat) return
    if (dangCho) { dangCho = 0; truocVe(0); c.ve(); chup() } // bấm chụp rồi thoát ngay: vẽ và chụp nốt tấm đang chờ
    datTu(false); bat = false; dangCho = 0; traVe(); tay.clear(); nuot.clear(); hoi.classList.remove('co')
    B.classList.remove('chupanh'); if (dong_) { dong_(); dong_ = null }
  }
  // tên mốc trong khung, bốn lần một giây
  let nhip = 0, tenCu = ''
  const nhanMoc = () => {
    const n = nhin(cam, true); let x = '', v = false
    if (n) { v = n.vao; x = n.moc.ten + (v ? '' : tuChup ? ', xoay người lại' : Math.abs(n.lech) > 2.3 ? ', ở sau lưng' : n.lech > 0 ? ', bên trái' : ', bên phải') }
    if (x === tenCu) return; tenCu = x; if (x) nTen.textContent = x; nTen.classList.toggle('co', !!x); nTen.classList.toggle('vao', v)
  }

  // ----- đi ngang mốc chưa chụp: dấu máy ảnh mờ ở góc trong vài giây, mỗi lần tới một lần
  const goi = the('button', '', '', B); goi.id = 'kngoi'; goi.innerHTML = I_MAY; goi.onclick = () => vao(); goi.tabIndex = -1
  let nhipG = 0, henG = 0, mocG = null; const an = () => { goi.classList.remove('co'); goi.tabIndex = -1; window.clearTimeout(henG) }
  MOI_KHUNG.push((dt, q) => {
    if (bat) return
    nhipG -= dt; if (nhipG > 0) return; nhipG = .7
    const m = q.dao && B.classList.contains('choi') ? gan(q.p.x, q.p.z) : null
    if (m === mocG) return; mocG = m; if (!m) { an(); return }
    goi.setAttribute('aria-label', 'Chụp ' + m.ten); goi.tabIndex = 0; goi.classList.add('co'); window.clearTimeout(henG); henG = window.setTimeout(an, 5000)
  })
  return { vaoAnh: vao, raAnh: ra, truocVe, traVe, sauVe, bam, get dangChup() { return bat } }
}
