// Cụm nút tròn bên phải (vòng chọn, góc nhìn, nhảy), vòng chọn đồ cầm và động tác, chế độ chụp ảnh.
import { VONG } from './dang_ky.js'
const PI = Math.PI, NHOM = [['cam', 'Cầm'], ['lam', 'Làm'], ['khac', 'Khác']], TOIDA = 8
const NET = (d, them = '') => `<svg viewBox="0 0 24 24" width="25" height="25" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}${them}</svg>`
const I_VONG = NET('<circle cx="12" cy="12" r="8.6"/><circle cx="12" cy="12" r="2.8"/><path d="M12 3.4v5.8M4.6 16.3l5-2.9M19.4 16.3l-5-2.9"/>')
const I_NHAY = NET('<circle cx="13.6" cy="4.2" r="1.9"/><path d="M12.6 8.4 11 13l3.4 2.2-.6 4M11 13l-4 1.4-1.6-2.6M12.6 8.4l3.6 2 2.6-2M12.6 8.4 9 7.6 6.6 9.4"/><path d="M8 21.4h8"/>')
const I_GOC1 = NET('<path d="M2.8 12S6.2 5.8 12 5.8 21.2 12 21.2 12 17.8 18.2 12 18.2 2.8 12 2.8 12z"/><circle cx="12" cy="12" r="2.8"/>')
const I_GOC3 = NET('<circle cx="9" cy="6" r="2.5"/><path d="M4.4 20v-4.6A4.6 4.6 0 0 1 9 10.8a4.6 4.6 0 0 1 3.6 1.7"/><rect x="13.2" y="14.4" width="7.6" height="5.6" rx="1.2"/><path d="m15.4 14.4.8-1.6h1.8l.8 1.6"/>')
const CSS = `
#ntr{position:fixed;right:calc(var(--p) + 6px);bottom:calc(var(--d) + 84px + var(--nb,0px));display:none;gap:9px;z-index:1}
.choi #ntr{display:flex}
#ntr button{width:46px;height:46px;border-radius:50%;padding:0;display:grid;place-items:center;color:#ffd98a;background:var(--then);border:1.5px solid #e0b26499;box-shadow:0 2px 8px #0007,inset 0 1px 0 #ffffff24;cursor:pointer;touch-action:manipulation;transition:transform .09s,filter .15s}
#ntr button:active{transform:scale(.93)}
#ntr button:focus-visible{outline:2px solid #ffe3b0;outline-offset:2px}
.khoa #ntr,.dangmo #ntr,.toancanh #ntr,body:has(#hai.co) #ntr,body:has(#chon.co) #ntr,body:has(#ketc.co) #ntr,body:has(#ket.co) #ntr,body:has(#man.co) #ntr,body:has(#bph.co) #ntr{display:none}
.dixe #ntr #ngoc,.dixe #ntr #nnhay{display:none}
@media(max-height:350px){#ntr{bottom:calc(var(--d) + 66px + var(--nb,0px))}#ntr button{width:42px;height:42px}}
#bph .xong{grid-column:5}body:has(#bph.co) #loi{bottom:calc(var(--d) + 164px)!important}
.dt:has(#viec.co) #goi{white-space:normal;width:310px;text-align:center;line-height:1.4}
.chuong.codoan #tu{display:inline-flex!important}
.codoan.theodoan #tu{color:#2a1405;background:var(--quy)}.codoan.theodoan #tu::before{background:#5a2408}
#vch{position:fixed;inset:0;z-index:6;display:none;background:radial-gradient(circle at 50% 50%,#1a0805b0,#1a080566 60%,#1a080540);touch-action:none;font-family:"Noto Sans",system-ui,sans-serif}
#vch.co{display:block}
#vch canvas{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);touch-action:none}
#vch .the{position:absolute;left:calc(50% - 50vh - 96px);top:50%;transform:translateY(-50%);display:flex;flex-direction:column;gap:9px}
#vch .the button{min-width:88px;min-height:46px;border-radius:23px;font:700 15.5px "Noto Sans",system-ui,sans-serif;color:#fff4dc;background:var(--then);border:1.5px solid #e0b26499;cursor:pointer;touch-action:manipulation}
#vch .the button.co{color:#3a1604;background:var(--quy);border-color:#fff0c4}
#vch .the button:focus-visible{outline:2px solid #ffe3b0;outline-offset:2px}
.chupanh>:not(canvas):not(.giu),.chupanh>:not(canvas):not(.giu) *{visibility:hidden!important}
#cha{position:fixed;left:50%;bottom:calc(var(--d,10px) + 16px);transform:translateX(-50%);display:none;gap:10px;z-index:8}
.chupanh #cha.co{display:flex}
#cha button,#anh button{min-height:50px;padding:0 24px;border-radius:26px;font:700 16.5px "Noto Sans",system-ui,sans-serif;color:#fff4dc;background:var(--then);border:1.5px solid #e0b26499;box-shadow:0 2px 8px #0007;cursor:pointer;touch-action:manipulation}
#cha button:first-child{color:#3a1604;background:var(--quy);border-color:#fff0c4}
#anh{position:fixed;inset:0;z-index:9;display:none;place-items:center;align-content:center;gap:12px;background:#140603e0}
#anh.co{display:grid}#anh img{max-width:82vw;max-height:calc(100vh - 110px);border-radius:8px;border:2px solid #e0b264}
#nho{position:fixed;left:50%;top:22%;transform:translateX(-50%);padding:9px 18px;border-radius:18px;background:#2a100bd9;color:#ffe9c4;font:600 15px "Noto Sans",system-ui,sans-serif;opacity:0;transition:opacity .4s;pointer-events:none;z-index:8}
#nho.co{opacity:1}`

// ===== hình vẽ các mục có sẵn =====
const but = (c, w) => { c.lineCap = c.lineJoin = 'round'; c.lineWidth = w * .07; c.strokeStyle = '#ffe3b0'; c.fillStyle = '#ffe3b0' }
const net = (c, w, ds) => { for (const d of ds) { c.beginPath(); d.forEach((p, i) => i ? c.lineTo(p[0] * w, p[1] * w) : c.moveTo(p[0] * w, p[1] * w)); c.stroke() } }
const tron = (c, w, x, y, r, to) => { c.beginPath(); c.arc(x * w, y * w, r * w, 0, 7); to ? c.fill() : c.stroke() }
export const HINH = {
  vay: (c, w) => { but(c, w); tron(c, w, .45, .2, .1, 1); net(c, w, [[[.45, .38], [.45, .66], [.34, .92]], [[.45, .66], [.57, .92]], [[.45, .4], [.3, .56], [.32, .7]], [[.45, .4], [.63, .34], [.7, .14]], [[.8, .1], [.86, .2]], [[.8, .3], [.88, .32]]]) },
  ngoi: (c, w) => { but(c, w); tron(c, w, .42, .22, .1, 1); net(c, w, [[[.42, .4], [.42, .66], [.68, .66], [.68, .9]], [[.42, .46], [.6, .56]]]); c.globalAlpha *= .55; net(c, w, [[[.24, .74], [.56, .74]], [[.3, .74], [.3, .92]], [[.5, .74], [.5, .92]]]) },
  chap: (c, w) => { but(c, w); tron(c, w, .46, .2, .1, 1); net(c, w, [[[.44, .38], [.42, .66], [.36, .92]], [[.42, .66], [.52, .92]], [[.44, .42], [.5, .56], [.64, .4]]]); c.beginPath(); c.ellipse(.665 * w, .34 * w, .03 * w, .09 * w, .2, 0, 7); c.fill() },
  anh: (c, w) => { but(c, w); c.beginPath(); c.roundRect ? c.roundRect(.12 * w, .3 * w, .76 * w, .5 * w, .07 * w) : c.rect(.12 * w, .3 * w, .76 * w, .5 * w); c.stroke(); tron(c, w, .5, .55, .14); net(c, w, [[[.36, .3], [.42, .2], [.58, .2], [.64, .3]]]) },
  duong: (c, w) => { but(c, w); net(c, w, [[[.3, .9], [.42, .16]], [[.7, .9], [.58, .16]], [[.5, .84], [.5, .72]], [[.5, .58], [.5, .48]], [[.5, .36], [.5, .28]]]) },
  caidat: (c, w) => { but(c, w); for (const [y, x] of [[.26, .64], [.5, .36], [.74, .58]]) { net(c, w, [[[.16, y], [x - .1, y]], [[x + .1, y], [.84, y]]]); tron(c, w, x, y, .08) } },
  phao: (c, w) => { but(c, w); const m = ['#ff8a6a', '#ffe08a', '#9fe0ff']; for (let i = 0; i < 12; i++) { const a = i * PI / 6; c.strokeStyle = m[i % 3]; net(c, w, [[[.5 + .12 * Math.cos(a), .42 + .12 * Math.sin(a)], [.5 + (i % 2 ? .24 : .34) * Math.cos(a), .42 + (i % 2 ? .24 : .34) * Math.sin(a)]]]) } c.strokeStyle = '#ffe3b0'; net(c, w, [[[.5, .92], [.5, .66]]]) },
  tay: (c, w) => { but(c, w); net(c, w, [[[.28, .5], [.4, .64], [.4, .24]], [[.4, .5], [.4, .2]], [[.52, .48], [.52, .14]], [[.64, .5], [.64, .2]], [[.76, .56], [.76, .32]], [[.76, .54], [.74, .76], [.6, .9], [.48, .88], [.36, .74], [.24, .56]]]) }
}

// c: {ctx(), dungDuoc(), gocNhin, nhay(), doiGoc(), cv}
export const taoVongChon = c => {
  const st = document.createElement('style'); st.textContent = CSS; document.head.append(st)
  const the = (t, id, chu, cha = document.body) => { const e = document.createElement(t); if (id) e.id = id; if (chu) e.textContent = chu; cha.append(e); return e }
  const o = the('div', 'ntr'), nut = (id, ten, hinh) => { const b = the('button', id, '', o); b.setAttribute('aria-label', ten); b.innerHTML = hinh; return b }
  const nNhay = nut('nnhay', 'Nhảy', I_NHAY), nGoc = nut('ngoc', 'Đổi góc nhìn', I_GOC1), nVong = nut('nvong', 'Vòng chọn', I_VONG)
  nNhay.onclick = () => c.nhay(); nGoc.onclick = () => c.doiGoc()
  const veGoc = g => { nGoc.innerHTML = g === 3 ? I_GOC3 : I_GOC1; nGoc.setAttribute('aria-label', g === 3 ? 'Nhìn từ mắt mình' : 'Nhìn từ sau lưng') }
  veGoc(c.gocNhin.goc); c.gocNhin.khiDoi(veGoc)

  // ----- vòng chọn
  const v = the('div', 'vch'), cv = the('canvas', '', '', v), g = cv.getContext('2d'), tb = the('div', '', '', v); tb.className = 'the'
  v.setAttribute('role', 'dialog'); v.setAttribute('aria-label', 'Vòng chọn')
  let nhom = 1, trang = 0, tro = -1, R = 170, dsN = []
  try { const x = +localStorage.getItem('lang-gao-vong'); if (x >= 0 && x < 3) nhom = x } catch (e) {}
  const NT = NHOM.map(([, ten], i) => { const b = the('button', '', ten, tb); b.onclick = () => { nhom = i; trang = 0; tro = -1; try { localStorage.setItem('lang-gao-vong', i) } catch (e) {} ve() }; return b })
  // các mục của nhóm đang mở, tối đa tám ô một trang
  const danhSach = () => {
    const l = VONG.filter(m => m.nhom === NHOM[nhom][0])
    if (nhom === 0 && l.length) l.unshift({ ma: '', ten: 'Tay không', hinh: HINH.tay, lam: q => q.NV && q.NV.cam(null) })
    if (l.length <= TOIDA) return l
    const n = TOIDA - 1, t = Math.ceil(l.length / n); trang %= t
    return [...l.slice(trang * n, trang * n + n), { ten: 'Xem thêm', them: 1, hinh: (c2, w) => { but(c2, w); for (const u of [.25, .5, .75]) tron(c2, w, u, .5, .07, 1) } }]
  }
  const dung = m => { try { return !m.co || !!m.co(c.ctx()) } catch (e) { return false } }
  const ve = () => {
    const ti = Math.min(devicePixelRatio || 1, 2); R = Math.min(178, innerHeight / 2 - 12, innerWidth / 2 - 12)
    cv.width = cv.height = R * 2 * ti; cv.style.width = cv.style.height = R * 2 + 'px'; NT.forEach((b, i) => b.classList.toggle('co', i === nhom))
    dsN = danhSach(); const n = Math.max(dsN.length, 1), r0 = R * .36, tay = c.ctx().tay
    g.setTransform(ti, 0, 0, ti, R * ti, R * ti); g.clearRect(-R, -R, R * 2, R * 2); g.textAlign = 'center'; g.textBaseline = 'middle'
    dsN.forEach((m, i) => {
      const a0 = -PI / 2 + (i - .5) * 2 * PI / n, a1 = a0 + 2 * PI / n, a = (a0 + a1) / 2, k = n > 1 ? .017 : 0, ok = dung(m), dang = m.ma !== undefined && nhom === 0 && (tay || '') === m.ma
      g.beginPath(); g.arc(0, 0, R - 3, a0 + k, a1 - k); g.arc(0, 0, r0, a1 - k * 2.6, a0 + k * 2.6, true); g.closePath()
      g.fillStyle = i === tro && ok ? '#f0b440' : dang ? '#6b3020f2' : '#36150ee8'; g.fill(); g.lineWidth = dang ? 2.6 : 1.4; g.strokeStyle = i === tro && ok || dang ? '#ffe9b8' : '#e0b26480'; g.stroke()
      const rr = R * .69, x = Math.cos(a) * rr, y = Math.sin(a) * rr, w = R * (n > 6 ? .25 : .3)
      g.save(); g.globalAlpha = ok ? 1 : .32; g.translate(x - w / 2, y - w / 2 - R * .06); g.beginPath(); g.rect(-w * .1, -w * .1, w * 1.2, w * 1.2); g.clip()
      if (i === tro && ok) { g.shadowColor = '#5a2408'; g.shadowBlur = 5 } try { m.hinh && m.hinh(g, w) } catch (e) {} g.restore()
      g.save(); g.globalAlpha = ok ? 1 : .45; g.fillStyle = i === tro && ok ? '#3a1604' : '#fff4dc'; let f = 13.5; const rong = R * Math.min(.62, 2 * .69 * Math.sin(Math.min(PI / 2, PI / n)) + .12)
      do { g.font = `600 ${f}px "Noto Sans",system-ui,sans-serif`; f -= .5 } while (g.measureText(m.ten).width > rong && f > 9.5)
      g.fillText(m.ten, x, y + w / 2 + R * .035); g.restore()
    })
    g.beginPath(); g.arc(0, 0, r0 - 6, 0, 7); g.fillStyle = '#250d08f0'; g.fill(); g.lineWidth = 1.4; g.strokeStyle = '#e0b26499'; g.stroke()
    g.fillStyle = '#ffe3b0'; g.font = '700 15px "Noto Sans",system-ui,sans-serif'; g.fillText(dsN.length ? 'Đóng' : 'Chưa có gì', 0, 0)
  }
  // ô đang trỏ tới: -1 giữa vòng, -2 ngoài vòng
  const oTai = (x, y) => { const X = x - innerWidth / 2, Y = y - innerHeight / 2, l = Math.hypot(X, Y); if (l < R * .33) return -1; if (l > R * 1.12 || !dsN.length) return -2; const n = dsN.length; return Math.floor(((Math.atan2(Y, X) + PI / 2 + PI / n + 4 * PI) % (2 * PI)) / (2 * PI / n)) % n }
  const mo = () => { if (!c.dungDuoc()) return; tro = -1; if (!danhSach().length) nhom = 1; v.classList.add('co'); c.moRa && c.moRa(); ve() }, dong = () => v.classList.remove('co')
  const chon = i => { const m = dsN[i]; if (!m || !dung(m)) return; if (m.them) { trang++; tro = -1; ve(); return } dong(); m.lam && m.lam(c.ctx()) }
  v.addEventListener('pointermove', e => { if (e.target.closest('.the')) return; const i = oTai(e.clientX, e.clientY); if (i !== tro) { tro = i; ve() } })
  v.addEventListener('click', e => { if (e.target.closest('.the')) return; const i = oTai(e.clientX, e.clientY); i < 0 ? dong() : chon(i) })
  // chạm nút thì mở; giữ rồi kéo tới ô nào, thả ra là chọn ô ấy
  let giu = null
  nVong.addEventListener('pointerdown', e => { giu = { id: e.pointerId, x: e.clientX, y: e.clientY, keo: false }; try { nVong.setPointerCapture(e.pointerId) } catch (z) {} })
  nVong.addEventListener('pointermove', e => {
    if (!giu || e.pointerId !== giu.id) return
    if (!giu.keo && Math.hypot(e.clientX - giu.x, e.clientY - giu.y) > 26) { giu.keo = true; mo() }
    if (giu.keo) { const i = oTai(e.clientX, e.clientY); if (i !== tro) { tro = i; ve() } }
  })
  const thaRa = e => { if (!giu || e.pointerId !== giu.id) return; const k = giu.keo; giu = null; if (k && e.type === 'pointerup') { const i = oTai(e.clientX, e.clientY); if (i >= 0) chon(i); nVong.dataset.bo = 1; window.setTimeout(() => { delete nVong.dataset.bo }, 60) } }
  nVong.addEventListener('pointerup', thaRa); nVong.addEventListener('pointercancel', thaRa)
  nVong.addEventListener('click', () => { if (!nVong.dataset.bo) mo() })
  addEventListener('keydown', e => { if (e.repeat || /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) return; if (e.code === 'KeyQ' && document.body.classList.contains('choi')) v.classList.contains('co') ? dong() : mo(); if (e.code === 'Escape') { dong(); raAnh() } })
  addEventListener('resize', () => { if (v.classList.contains('co')) ve() })

  // ----- chụp ảnh
  const b = the('div', 'cha'); b.className = 'giu'; const bLuu = the('button', '', 'Lưu ảnh', b), bXong = the('button', '', 'Xong', b)
  const nho = the('div', 'nho'); nho.className = 'giu'; const oa = the('div', 'anh'); oa.className = 'giu'; const im = the('img', '', '', oa); im.alt = 'Ảnh vừa chụp'; the('button', '', 'Đóng', oa).onclick = () => oa.classList.remove('co')
  let hen = 0, dangCho = false; const nhac = x => { nho.textContent = x; nho.classList.add('co'); window.clearTimeout(hen); hen = window.setTimeout(() => nho.classList.remove('co'), 2200) }
  const vaoAnh = () => { document.body.classList.add('chupanh'); b.classList.remove('co'); nhac('Chạm màn hình để hiện nút lưu') }
  const raAnh = () => { document.body.classList.remove('chupanh'); b.classList.remove('co'); nho.classList.remove('co') }
  let cham = null
  c.cv.addEventListener('pointerdown', e => { cham = { x: e.clientX, y: e.clientY, t: e.timeStamp } })
  c.cv.addEventListener('pointerup', e => { if (cham && document.body.classList.contains('chupanh') && Math.hypot(e.clientX - cham.x, e.clientY - cham.y) < 9 && e.timeStamp - cham.t < 400) b.classList.toggle('co'); cham = null })
  bXong.onclick = raAnh; bLuu.onclick = () => { dangCho = true; b.classList.remove('co') }
  // gọi ngay sau khi vẽ xong một khung, lúc ảnh còn nằm trong khung vẽ
  const sauVe = () => {
    if (!dangCho) return; dangCho = false
    c.cv.toBlob(async x => {
      if (!x) { nhac('Máy này chưa lưu được ảnh'); return }
      const ten = 'lang-gao-' + new Date().toISOString().slice(0, 19).replace(/[:T]/g, '-') + '.png', url = URL.createObjectURL(x)
      try { const f = new File([x], ten, { type: 'image/png' }); if (matchMedia('(pointer:coarse)').matches && navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f] }); return } } catch (e) { if (e && e.name === 'AbortError') return }
      const a = document.createElement('a'); a.href = url; a.download = ten; document.body.append(a); a.click(); a.remove()
      // trang nằm trong khung không cho tải thì vẫn còn ảnh để nhấn giữ mà lưu
      im.src = url; oa.classList.add('co'); window.setTimeout(() => { if (im.src !== url) URL.revokeObjectURL(url) }, 60000)
    }, 'image/png')
  }
  return { mo, dong, vaoAnh, raAnh, sauVe, get bat() { return v.classList.contains('co') } }
}
