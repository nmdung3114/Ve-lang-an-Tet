// Sổ kỷ niệm: cuốn sổ giấy dó lật trang (các mốc của làng, ảnh của tôi, đồ mang về), khung xem ảnh, ghép bưu thiếp.
// Mở từ tủ đồ, từ vòng chọn, từ chế độ chụp. Ảnh chỉ nằm trong máy; địa chỉ ảnh tạm được thả ngay khi đóng.
import { moLop, ngoai } from './lop.js'
import { cuon } from './cuon.js'
import { VONG } from './dang_ky.js'
import { sanKho, danhSach, lay, xoa, biChan, TRAN } from './anh_kho.js'
import { CUM, MOC, oDan, soMoc, duCum, duSo, dangDan, dan, go, XU } from './anh_moc.js'
import { tatCa, VE } from './kho_do.js'
const B = document.body, PI = Math.PI, phaRe = matchMedia('(prefers-reduced-motion:reduce)').matches
const the = (t, lop, chu, cha) => { const e = document.createElement(t); if (lop) e.className = lop; if (chu) e.textContent = chu; cha && cha.append(e); return e }
const nut = (chu, lam, cha, lop = '') => { const b = the('button', lop, chu, cha); b.onclick = lam; return b }
const NET = d => `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`
const I_X = NET('<path d="m6 6 12 12M18 6 6 18"/>'), I_TR = NET('<path d="m15 5-7 7 7 7"/>'), I_PH = NET('<path d="m9 5 7 7-7 7"/>')
const nutHinh = (hinh, ten, lam, cha, lop) => { const b = the('button', lop, '', cha); b.innerHTML = hinh; b.setAttribute('aria-label', ten); b.onclick = lam; return b }
const hai = n => String(n).padStart(2, '0'), ngay = l => { const d = new Date(l); return hai(d.getDate()) + '/' + hai(d.getMonth() + 1) + '/' + d.getFullYear() }, gioPhut = l => { const d = new Date(l); return hai(d.getHours()) + ':' + hai(d.getMinutes()) }

const CSS = `
#knho{position:fixed;left:50%;top:70px;transform:translateX(-50%);width:max-content;max-width:min(70vw,520px);padding:9px 18px;border-radius:18px;background:#2a100bee;color:#ffe9c4;font:600 15px/1.35 "Noto Sans",system-ui,sans-serif;text-align:center;opacity:0;transition:opacity .3s;pointer-events:none;z-index:12}#knho.co{opacity:1}#knho.duoi{top:auto;bottom:22px}
#sokn,#knx{position:fixed;inset:0;display:none;font-family:"Noto Sans",system-ui,sans-serif}#sokn{z-index:9;background:#2b130c;color:#3a2415}#sokn.co{display:block}
#sokn canvas{position:static;cursor:inherit}#sokn button{font:600 14.5px "Noto Sans",system-ui,sans-serif;cursor:pointer;touch-action:manipulation}#sokn button:focus-visible,#knx button:focus-visible{outline:2px solid #b3261e;outline-offset:2px}#knx button:focus-visible{outline-color:#ffe3b0}
#sokn .the{position:absolute;left:var(--t);right:calc(var(--p) + 54px);top:8px;display:flex;gap:6px}#sokn .the button{height:46px;padding:0 17px 5px;border:0;border-radius:12px 12px 0 0;color:#f3dcb4;background:#5a2a1c}#sokn .the button.co{background:#f0e3c4;color:#7d1d14}
#sokn .dg,#knx .dg{position:absolute;right:var(--p);top:6px;width:46px;height:46px;padding:0;display:grid;place-items:center;border-radius:50%;color:#fff4dc;background:#a8281d;border:1.5px solid #ffd98a}
#sokn .sach{position:absolute;left:var(--t);right:var(--p);top:52px;bottom:max(10px,var(--d));display:grid;grid-template-columns:1fr 1fr;border-radius:4px 12px 12px 12px;background:var(--giay) #f0e3c4;box-shadow:0 3px 0 #d8c69c,0 6px 0 #c9b588,0 14px 30px #0009;perspective:1800px}
#sokn .sach::after{content:"";position:absolute;left:50%;top:0;bottom:0;width:54px;margin-left:-27px;pointer-events:none;background:linear-gradient(90deg,#7a5a3000,#7a5a3033 42%,#4a2c1477 50%,#7a5a3033 58%,#7a5a3000)}#sokn .sach.lien{grid-template-columns:1fr}#sokn .sach.lien::after{display:none}
#sokn .trang{min-width:0;min-height:0;padding:12px 20px 10px 18px;display:grid;gap:8px 14px;align-content:space-between}#sokn .trang+.trang{padding:12px 18px 10px 24px}
#sokn .trang.t{grid-template:minmax(0,1fr) minmax(0,1.12fr)/1fr 1fr}#sokn .trang.p{grid-template:minmax(0,1fr) minmax(0,1fr)/1fr 1fr}
#sokn .mo{grid-column:1/-1;min-width:0}#sokn h2{margin:0;font:700 clamp(20px,6vh,27px)/1.2 "Noto Serif",Georgia,serif;color:#7d1d14}#sokn .mo p{margin:5px 0 0;font-size:14px;line-height:1.42;color:#54371f}#sokn .mo .dem{font-weight:700;color:#3a2415}
#sokn .oa{min-width:0;min-height:0;display:flex;flex-direction:column;padding:0;border:0;background:none;color:inherit;text-align:left}#sokn div.oa{cursor:default}
#sokn .kh{position:relative;flex:1 1 0;min-height:44px;border-radius:2px;background:#e2d2ab;border:1.5px dashed #a88a58;display:grid;place-items:center;color:#9a7c4c}#sokn .oa.co .kh{border:4px solid #fffdf5;background:#cdb98c center/cover;box-shadow:0 1px 5px #0006;transform:rotate(var(--ng,0deg))}
#sokn .oa b{font-size:13.5px;line-height:1.25;margin-top:5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#sokn .oa small{font-size:12.5px;line-height:1.28;color:#6b4c2e;min-height:16px;overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
#sokn .dau{position:absolute;right:-3px;bottom:-4px;padding:3px 6px 2px;border:2px solid #c5201b;border-radius:4px;background:#fff6e6d9;color:#c5201b;font:700 11px/1.15 "Noto Serif",Georgia,serif;text-align:center;transform:rotate(-7deg)}
#sokn .giua{position:absolute;right:calc(var(--p) + 58px);top:6px;display:flex;align-items:center;gap:4px;font:600 14.5px "Noto Sans",system-ui,sans-serif;color:#f3dcb4}#sokn .lien~.giua{display:none}#sokn .lat{width:46px;height:46px;padding:0;display:grid;place-items:center;border:1.5px solid #e0b26466;border-radius:50%;color:#ffe3b0;background:#5a2a1c}#sokn .lat:disabled{opacity:.35}
#sokn .trang.it{grid-template-rows:minmax(0,1fr)}#sokn .trang.it .oa{align-self:center}#sokn .trang.it .kh{flex:none;aspect-ratio:1.55}#sokn .trang.it .oa:only-child{grid-column:1/-1;justify-self:center;width:min(82%,72vh)}
#sokn .to{position:absolute;top:0;bottom:0;left:50%;width:50%;transform-origin:0 50%;background:linear-gradient(90deg,#b99f6c,#f0e3c4 30%,#e9d9b2);border-radius:0 12px 12px 0;box-shadow:0 0 18px #0006;pointer-events:none;z-index:3;backface-visibility:visible}
#sokn .hang{display:flex;align-items:center;gap:8px;padding:9px 14px 5px 18px;min-height:58px}#sokn .hang p{flex:1;min-width:0;margin:0;font-size:14px;line-height:1.35;color:#54371f}#sokn .hang button{height:44px;padding:0 16px;border-radius:22px;color:#fff4dc;background:#a8281d;border:1.5px solid #7d1d14;flex:none}#sokn .hang button.phu{color:#7d1d14;background:#e6d5ab;border-color:#b99f6c}#sokn .hang button:disabled{opacity:.45}
#sokn .ruot{min-height:0;display:grid;grid-template-rows:auto minmax(0,1fr)}#sokn .luoi{overflow:auto;scrollbar-width:none;display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:11px;align-content:start;padding:5px 18px 20px}#sokn .luoi.nho{grid-template-columns:repeat(auto-fill,minmax(112px,1fr))}
#sokn .an{position:relative;aspect-ratio:2.05;padding:0;border:4px solid #fffdf5;border-radius:2px;background:#cdb98c center/cover;box-shadow:0 1px 5px #0006}#sokn .an.co{outline:3px solid #c5201b;outline-offset:1px}#sokn .an i{position:absolute;right:4px;top:4px;min-width:24px;height:24px;border-radius:12px;background:#c5201b;color:#fff;font:700 14px/24px "Noto Sans",sans-serif;text-align:center}
#sokn .mon{display:flex;flex-direction:column;align-items:center;text-align:center;gap:1px;padding:8px 6px;border-radius:8px;background:#e9d9b2;border:1px solid #cdb98c}#sokn .mon canvas{width:64px;height:64px}#sokn .mon b{font-size:13.5px;line-height:1.25}#sokn .mon small{font-size:12px;line-height:1.25;color:#6b4c2e}
#sokn .trong{margin:auto;max-width:430px;padding:0 20px 24px;text-align:center;font-size:15.5px;line-height:1.5;color:#54371f}
#knx{z-index:11;background:#120805;color:#fff4dc}#knx.co{display:block}#knx .kh{position:absolute;left:0;right:0;top:56px;bottom:calc(var(--d) + 64px);display:grid;grid-template:minmax(0,1fr)/minmax(0,1fr);place-items:center;touch-action:none}
#knx img{max-width:calc(100vw - var(--t) - var(--p) - 108px);max-height:100%;display:block;border-radius:4px;border:3px solid #fffdf5;-webkit-touch-callout:default;-webkit-user-select:auto;user-select:auto;-webkit-user-drag:none;touch-action:none}#knx img:not([src]){visibility:hidden}
#knx .chu{position:absolute;left:var(--t);right:calc(var(--p) + 58px);top:7px;height:44px;display:flex;align-items:center;gap:12px;white-space:nowrap;overflow:hidden}#knx .chu b{font:600 18px "Noto Serif",Georgia,serif;color:#ffe3b0;overflow:hidden;text-overflow:ellipsis}#knx .chu span{font-size:14px;color:#eed9b4}
#knx .nut{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(var(--d) + 6px);display:flex;gap:9px;white-space:nowrap}#knx .nut button{height:48px;padding:0 18px;border-radius:24px;font:700 15px "Noto Sans",system-ui,sans-serif;color:#fff4dc;background:var(--then);border:1.5px solid #e0b26499;cursor:pointer;touch-action:manipulation}#knx .nut button.ch{color:#3a1604;background:var(--quy);border-color:#fff0c4}#knx .nut button:disabled{opacity:.45}#knx .nut button.xo{color:#ffd0c4}
#knx .lat{position:absolute;top:calc(50% - 28px);width:48px;height:48px;padding:0;display:grid;place-items:center;border-radius:50%;color:#ffe3b0;background:#2a100bcc;border:1.5px solid #e0b26466;cursor:pointer}#knx .lat.tr{left:var(--t)}#knx .lat.ph{right:var(--p)}#knx .lat:disabled{visibility:hidden}
@media(max-width:700px){#sokn .the button{padding:0 12px 5px;font-size:13.5px}#knx .nut button{padding:0 13px;font-size:14px}#sokn .trang,#sokn .trang+.trang{padding-left:14px;padding-right:14px;gap:6px 10px}#sokn .trang+.trang{padding-left:20px}#sokn .mo p{font-size:13.5px;line-height:1.35}}`
let xongCss = false
const css = () => { if (xongCss) return; xongCss = true; the('style', '', CSS, document.head) }

let nho = null, hen = 0
// một câu nhắc ngắn, tự tan
export const nhac = (x, g = 2400) => { css(); if (!nho) { nho = the('div', 'giu', '', B); nho.id = 'knho'; nho.setAttribute('role', 'status') } nho.textContent = x; nho.classList.toggle('duoi', !!(S && S.mo)); nho.classList.add('co'); window.clearTimeout(hen); hen = window.setTimeout(() => nho.classList.remove('co'), g) }

// ===== tiếng: máy ảnh, giấy lật =====
const rao = (l, t, dai, tan, q, to) => { const { ac, ra } = l, b = ac.createBuffer(1, ac.sampleRate * dai | 0, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 2.2); const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = b; f.type = 'bandpass'; f.frequency.value = tan; f.Q.value = q; g.gain.value = to; s.connect(f).connect(g).connect(ra); s.start(t) }
export const tiengChup = l => { if (!l) return; const t = l.ac.currentTime + .005; rao(l, t, .022, 3400, .9, .3); rao(l, t + .012, .03, 1500, 1.1, .22); rao(l, t + .085, .026, 2500, .9, .26); rao(l, t + .1, .045, 900, 1.2, .16) }
const tiengGiay = () => { const L = window.LANG, l = L && L.KB.k.loa(); if (!l) return; const t = l.ac.currentTime; rao(l, t, .26, 2600, .5, .09); rao(l, t + .16, .16, 1700, .6, .07) }

// ===== nền giấy dó: một tấm nhỏ có xơ, vẽ một lần =====
const giay = () => {
  const c = document.createElement('canvas'); c.width = c.height = 160; const g = c.getContext('2d'); let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647
  for (let i = 0; i < 90; i++) { g.strokeStyle = r() < .5 ? '#a98a5426' : '#fff8e244'; g.lineWidth = .5 + r() * .9; const x = r() * 160, y = r() * 160; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + r() * 20 - 10, y + r() * 20 - 10, x + r() * 34 - 17, y + r() * 34 - 17); g.stroke() }
  return 'url(' + c.toDataURL() + ')'
}
// dừng vẽ làng khi đang bị che kín
let cheKin = 0, veCu = false
const che = x => { const L = window.LANG; if (!L) return; if (x) { if (!cheKin++) { veCu = L.nhanh; L.nhanh = true } } else if (cheKin && !--cheKin) L.nhanh = veCu }

// ===== khung xem ảnh =====
let X = null
const dungX = () => {
  css(); const o = the('div', 'giu', '', B); o.id = 'knx'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-label', 'Xem ảnh')
  const chu = the('div', 'chu', '', o), kh = the('div', 'kh', '', o), im = the('img', '', '', kh); im.alt = ''; im.draggable = false; im.addEventListener('contextmenu', e => e.stopPropagation()) // cho nhấn giữ để lưu ảnh
  const tr = nutHinh(I_TR, 'Ảnh trước', () => doi(-1), o, 'lat tr'), ph = nutHinh(I_PH, 'Ảnh sau', () => doi(1), o, 'lat ph'), n = the('div', 'nut', '', o); nutHinh(I_X, 'Đóng', () => dongX(), o, 'dg')
  let q = null; kh.addEventListener('pointerdown', e => { q = { x: e.clientX, y: e.clientY } }); addEventListener('pointerup', e => { if (!q) return; const dx = e.clientX - q.x; if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(e.clientY - q.y) * 1.4) doi(dx < 0 ? 1 : -1); q = null }); addEventListener('pointercancel', () => { q = null })
  return { o, ten: the('b', '', '', chu), luc: the('span', '', '', chu), im, tr, ph, n, url: '', tep: null, ds: [], i: 0, lan: 0, xong: null, dong: null, mo: false }
}
const thaUrl = () => { if (X.url) { X.im.removeAttribute('src'); URL.revokeObjectURL(X.url); X.url = '' } X.tep = null }
const doi = b => { const i = X.i + b; if (X.mo && i >= 0 && i < X.ds.length) { X.i = i; hienX() } }
const dungTep = (b, ten) => { try { return new File([b], ten, { type: 'image/jpeg' }) } catch (e) { return null } }
const chiaDuoc = t => { try { return !!(t && navigator.share && navigator.canShare && navigator.canShare({ files: [t] })) } catch (e) { return false } }
// gọi ngay trong cú bấm: tệp đã sẵn, không chờ gì trước khi gọi share; bảng chia sẻ có treo thì khung xem vẫn đóng được
const chiaSe = (n = navigator, lan = 0) => {
  if (!X.tep) return; let p; try { p = Promise.resolve(n.share({ files: [X.tep] })) } catch (e) { p = Promise.reject(e) }
  p.catch(e => { const t = e && e.name; if (t === 'AbortError') return; if (t === 'NotAllowedError' && !lan && ngoai !== window && ngoai.navigator.share) { chiaSe(ngoai.navigator, 1); return } nhac(t === 'InvalidStateError' ? 'Bảng chia sẻ đang mở rồi' : 'Ở đây chưa chia sẻ được, thử Tải về máy nhé') })
}
const taiVe = () => {
  if (!X.url) return; const a = the('a', '', '', B); a.href = X.url; a.download = X.tep ? X.tep.name : 've-lang-an-tet.jpg'; a.target = '_blank'; a.rel = 'noopener' // _blank: trình duyệt không biết tải thì cũng không thay mất trang game
  a.click(); a.remove(); nhac(matchMedia('(pointer:coarse)').matches ? 'Không thấy ảnh tải về thì nhấn giữ vào ảnh để lưu' : 'Đã tải ảnh về máy', 3600)
}
const hienX = async () => {
  const m = X.ds[X.i], lan = ++X.lan; X.tr.disabled = X.i <= 0; X.ph.disabled = X.i >= X.ds.length - 1
  X.ten.textContent = m.noi; X.luc.textContent = m.luc ? ngay(m.luc) + ', ' + gioPhut(m.luc) + (m.dem ? ', cảnh đêm' : '') : ''; nutX(m, false)
  const b = m.blob || await lay(m.id, 'to'); if (lan !== X.lan || !X.mo) return
  thaUrl(); if (!b) { nhac('Ảnh này không còn trong máy'); return }
  X.url = URL.createObjectURL(b); X.im.src = X.url; X.im.alt = 'Ảnh chụp ở ' + m.noi; X.tep = dungTep(b, m.ten || 'lang-gao-' + ngay(m.luc).split('/').reverse().join('-') + '-' + gioPhut(m.luc).replace(':', 'h') + '.jpg'); nutX(m, true)
}
const nutX = (m, san) => {
  X.n.replaceChildren(); const t = nut('Tải về máy', taiVe, X.n, 'ch'); t.disabled = !san; if (san ? chiaDuoc(X.tep) : navigator.share) nut('Chia sẻ', () => chiaSe(), X.n).disabled = !san
  if (m.blob) return
  const o = m.moc && MOC.find(x => x.ma === m.moc), d = o && oDan(o.ma); if (d && d.anh !== m.id) nut('Dán vào sổ', () => { dan(o, m.id, m.luc); nhac('Đã dán vào ô ' + o.ten); nutX(m, true) }, X.n)
  nut('Xoá', () => hoiXoa(m), X.n, 'xo')
}
const hoiXoa = m => {
  X.n.replaceChildren(); nut('Giữ lại', () => nutX(m, !!X.url), X.n)
  nut('Xoá hẳn ảnh này', async e => { e.currentTarget.disabled = true; go(m.id); await xoa(m.id); X.doiDs = true; const i = X.ds.indexOf(m); X.ds = X.ds.filter(x => x !== m); thaUrl(); if (!X.ds.length) { dongX(); return } X.i = Math.min(i, X.ds.length - 1); hienX() }, X.n, 'xo')
}
const dongX = () => { if (!X || !X.mo) return; X.mo = false; X.lan++; thaUrl(); X.o.classList.remove('co'); X.ds = []; che(false); X.dong(); const f = X.xong; X.xong = null; f && f(X.doiDs) }
// ds: danh sách mục ảnh; xong(doiDs) gọi khi đóng
export const xemAnh = (ds, i = 0, xong) => { X ||= dungX(); if (X.mo || !ds.length) return; Object.assign(X, { ds: [...ds], i, xong, mo: true, doiDs: false }); X.o.classList.add('co'); che(true); X.dong = moLop({ dong: dongX, phim: e => { if (e.code === 'ArrowLeft') doi(-1); if (e.code === 'ArrowRight') doi(1); return false } }); hienX() }

// ===== bưu thiếp: ghép 1–4 ảnh vào khung Tết =====
const anhTu = b => new Promise((xong, loi) => { const u = URL.createObjectURL(b), i = new Image(); i.onload = () => { URL.revokeObjectURL(u); xong(i) }; i.onerror = () => { URL.revokeObjectURL(u); loi(new Error('Ảnh hỏng')) }; i.src = u })
const CHO = { 1: [[40, 40, 1200, 660, 0]], 2: [[44, 46, 700, 350, -1.6], [536, 352, 700, 350, 1.6]], 3: [[190, 40, 900, 390, 0], [44, 452, 580, 268, -1.2], [656, 452, 580, 268, 1.2]], 4: [[44, 44, 584, 312, -1], [652, 44, 584, 312, 1], [44, 384, 584, 312, .8], [652, 384, 584, 312, -.8]] }
const ghepThiep = async ds => {
  const A = []; for (const m of ds) { const b = await lay(m.id, 'to'); if (b) A.push(await anhTu(b)) } if (!A.length) throw new Error('Không còn ảnh')
  const W = 1280, H = 854, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'); g.fillStyle = '#a61e17'; g.fillRect(0, 0, W, H); g.strokeStyle = '#e8b84c'; g.lineWidth = 5; g.strokeRect(14, 14, W - 28, H - 28); g.lineWidth = 1.5; g.strokeRect(23, 23, W - 46, H - 46)
  CHO[A.length].forEach(([x, y, w, h, q], i) => { const a = A[i], k = Math.max(w / a.width, h / a.height), sw = w / k, sh = h / k; g.save(); g.translate(x + w / 2, y + h / 2); g.rotate(q * PI / 180); g.shadowColor = '#0008'; g.shadowBlur = 14; g.shadowOffsetY = 4; g.fillStyle = '#fffaf0'; g.fillRect(-w / 2, -h / 2, w, h); g.shadowColor = 'transparent'; g.drawImage(a, (a.width - sw) / 2, (a.height - sh) / 2, sw, sh, -w / 2 + 10, -h / 2 + 10, w - 20, h - 20); g.restore() })
  // cành đào ở hai góc dưới
  let s = 21; const r = () => (s = s * 16807 % 2147483647) / 2147483647, hoa = (x, y, R) => { const q = r() * 6.28; for (let i = 0; i < 5; i++) { const a = q + i * PI * .4; g.fillStyle = i % 2 ? '#ffb3cb' : '#ff9dbd'; g.beginPath(); g.ellipse(x + Math.cos(a) * R * .55, y + Math.sin(a) * R * .55, R * .52, R * .42, a, 0, 7); g.fill() } g.fillStyle = '#ffe27a'; g.beginPath(); g.arc(x, y, R * .2, 0, 7); g.fill() }
  for (const d of [-1, 1]) { g.save(); g.translate(d < 0 ? 0 : W, H); g.scale(-d, 1); g.strokeStyle = '#4a2a1c'; g.lineCap = 'round'; for (const [w, P] of [[9, [20, -18, 120, -70, 250, -58]], [6, [90, -52, 120, -120, 66, -168]], [5, [170, -66, 220, -104, 296, -104]]]) { g.lineWidth = w; g.beginPath(); g.moveTo(P[0], P[1]); g.quadraticCurveTo(...P.slice(2)); g.stroke() } for (const [x, y] of [[66, -166], [88, -122], [118, -88], [48, -40], [152, -64], [200, -70], [248, -58], [292, -104], [226, -98], [104, -60]]) hoa(x, y, 13 + r() * 9); g.restore() }
  g.textAlign = 'center'; g.fillStyle = '#ffe3a0'; g.font = '700 50px "Noto Serif",Georgia,serif'; g.fillText('Tết Đinh Mùi', W / 2, 776); g.font = '600 24px "Noto Serif",Georgia,serif'; g.fillStyle = '#fff1d2'; g.fillText('Về làng Gạo ăn Tết', W / 2, 814); g.textAlign = 'right'; g.font = '600 17px "Noto Serif",Georgia,serif'; g.fillStyle = '#fff1d2c0'; g.fillText('nmdung3114', W - 34, H - 32)
  const b = await new Promise(x => c.toBlob(x, 'image/jpeg', .9)); c.width = 0; for (const a of A) a.src = ''; if (!b) throw new Error('Không tạo được ảnh'); return b
}

// ===== cuốn sổ =====
let S = null
const TAB = [['moc', 'Các mốc'], ['anh', 'Ảnh của tôi'], ['do', 'Đồ mang về']]
const dungS = () => {
  css(); const o = the('div', 'giu', '', B); o.id = 'sokn'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-label', 'Sổ kỷ niệm'); o.style.setProperty('--giay', giay())
  const t = the('div', 'the', '', o); for (const [ma, ten] of TAB) nut(ten, () => { if (S.tab !== ma) { S.chon = null; S.tab = ma; tiengGiay(); veSo() } }, t).dataset.t = ma
  nutHinh(I_X, 'Đóng sổ', () => dongSo(), o, 'dg'); const sach = the('div', 'sach', '', o)
  const gi = the('div', 'giua', '', o), tr = nutHinh(I_TR, 'Trang trước', () => lat(-1), gi, 'lat tr'), so = the('span', '', '', gi), ph = nutHinh(I_PH, 'Trang sau', () => lat(1), gi, 'lat ph')
  let q = null; sach.addEventListener('pointerdown', e => { q = { x: e.clientX, y: e.clientY } }); sach.addEventListener('pointerup', e => { if (q && S.tab === 'moc') { const dx = e.clientX - q.x; if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(e.clientY - q.y) * 1.4) { S.vuot = performance.now(); lat(dx < 0 ? 1 : -1) } } q = null })
  sach.addEventListener('click', e => { if (performance.now() - (S.vuot || -1e9) < 350) { e.stopPropagation(); e.preventDefault() } }, true)
  for (const t of ['pointerdown', 'pointermove', 'touchstart', 'touchmove', 'wheel']) o.addEventListener(t, e => e.stopPropagation(), { passive: true })
  return { o, t, sach, tr, so, ph, tab: 'moc', i: 0, url: [], lan: 0, chon: null, mo: false, dong: null }
}
const thaAnh = () => { for (const u of S.url) URL.revokeObjectURL(u); S.url = [] }
// nạp ảnh nhỏ làm nền cho một ô
const nen = async (e, id) => { const lan = S.lan, b = await lay(id, 'nho'); if (lan !== S.lan || !S.mo) return false; if (!b) return false; const u = URL.createObjectURL(b); S.url.push(u); e.style.backgroundImage = 'url(' + u + ')'; return true }
const lat = b => {
  const i = S.i + b; if (i < 0 || i >= CUM.length) return; S.i = i; tiengGiay(); veSo(); if (phaRe) return
  const t = the('div', 'to', '', S.sach), a = t.animate(b > 0 ? [{ transform: 'rotateY(0)' }, { transform: 'rotateY(-180deg)' }] : [{ transform: 'rotateY(-180deg)' }, { transform: 'rotateY(0)' }], { duration: 430, easing: 'ease-in-out' }); a.onfinish = a.oncancel = () => t.remove()
}
const oMoc = (m, cha, i) => {
  const d = oDan(m.ma), o = the(d && d.anh ? 'button' : 'div', 'oa' + (d ? ' co' : ''), '', cha), k = the('span', 'kh', '', o); o.style.setProperty('--ng', [-1.2, .9, .7, -.8, 1.1][i % 5] + 'deg'); the('b', '', m.ten, o); const s = the('small', '', d ? ngay(d.luc) : m.goi, o)
  if (!d) { k.innerHTML = NET('<rect x="3" y="7" width="18" height="12.500" rx="2"/><circle cx="12" cy="13" r="3.600"/><path d="m8 7 1.400-2.600h5.200L16 7"/>'); return }
  const u = the('span', 'dau', '', k), n = new Date(d.luc); the('span', '', 'Đã ghé', u); the('br', '', '', u); u.append(hai(n.getDate()) + '.' + hai(n.getMonth() + 1) + '.' + n.getFullYear())
  const mat = () => { s.textContent = 'Ảnh đã xoá, ghé chụp lại nhé' }
  if (!d.anh) { mat(); return } nen(k, d.anh).then(x => { if (!x && o.isConnected) mat() })
  o.onclick = () => { const l = danhSach().filter(x => x.id === d.anh); l.length ? xemAnh(l, 0, x => x && veSo()) : mat() }
}
const veMoc = () => {
  const c = CUM[S.i], n = c.moc.filter(m => oDan(m.ma)).length, t = the('div', 'trang t', '', S.sach), p = the('div', 'trang p' + (c.moc.length < 5 ? ' it' : ''), '', S.sach), h = the('div', 'mo', '', t)
  the('h2', '', c.ten, h); const a = the('p', '', '', h); the('span', 'dem', n + '/' + c.moc.length + ' chỗ', a); a.append(', cả sổ ' + soMoc() + '/' + MOC.length + '.')
  the('p', '', duCum(c) ? c.loi : soMoc() ? 'Đủ trang này được ' + XU + ' xu, đủ cả sổ có quà trong Tủ đồ.' : 'Tới gần, hướng máy vào rồi chụp, ảnh sẽ tự dán vào ô.', h)
  if (duSo()) the('p', '', 'Đủ cả sổ. Chiếc máy ảnh nằm trong mục Đồ cầm.', h)
  c.moc.forEach((m, i) => oMoc(m, i < 2 ? t : p, i))
  S.tr.disabled = S.i === 0; S.ph.disabled = S.i === CUM.length - 1; S.so.textContent = S.i + 1 + '/' + CUM.length
}
const veAnh = () => {
  const ds = danhSach(), r = the('div', 'ruot', '', S.sach), h = the('div', 'hang', '', r), p = the('p', '', '', h), c = S.chon
  if (!ds.length) { p.remove(); the('p', 'trong', 'Chưa có ảnh nào. Mở vòng chọn, bấm Chụp ảnh, ảnh sẽ nằm ở đây.', r); return }
  if (c) { p.textContent = 'Chọn từ 1 đến 4 ảnh.'; const g = nut(c.length ? 'Ghép ' + c.length + ' ảnh' : 'Ghép', lamThiep, h); g.disabled = !c.length; nut('Thôi', () => { S.chon = null; veSo() }, h, 'phu') }
  else { p.textContent = ds.length + ' ảnh, còn chỗ cho ' + Math.max(0, TRAN - ds.length) + '.' + (biChan() ? ' Trình duyệt đang chặn lưu, thoát trò chơi là mất ảnh.' : ''); nut('Ghép bưu thiếp', () => { S.chon = []; veSo() }, h) }
  const l = the('div', 'luoi', '', r); cuon(l)
  ds.forEach((m, i) => { const b = the('button', 'an', '', l), k = c ? c.indexOf(m) : -1; b.setAttribute('aria-label', m.noi + ', ' + ngay(m.luc)); nen(b, m.id); if (k >= 0) { b.classList.add('co'); the('i', '', k + 1 + '', b) } b.onclick = () => { if (!c) { xemAnh(ds, i, x => x && veSo()); return } k >= 0 ? c.splice(k, 1) : c.length < 4 && c.push(m); const y = l.scrollTop; veSo(); const l2 = S.sach.querySelector('.luoi'); if (l2) l2.scrollTop = y } })
}
const lamThiep = async e => {
  const b = e.currentTarget, c = S.chon; b.disabled = true; b.textContent = 'Đang ghép…'
  try { const t = await ghepThiep(c); if (S.mo) { S.chon = null; veSo(); xemAnh([{ blob: t, noi: 'Bưu thiếp Tết', ten: 'buu-thiep-lang-gao.jpg' }], 0) } } catch (z) { nhac('Chưa ghép được, thử ít ảnh hơn nhé'); if (S.mo) veSo() }
}
const veDo = () => {
  const ds = tatCa().sort((a, b) => b.luc - a.luc), r = the('div', 'ruot', '', S.sach), h = the('div', 'hang', '', r)
  if (!ds.length) { the('p', 'trong', 'Chưa có gì. Ghé chợ, ghé hàng quán, món nào mang về sẽ nằm ở đây.', r); return }
  the('p', '', ds.length + ' món mang về.', h); const l = the('div', 'luoi nho', '', r); cuon(l)
  for (const m of ds) { const o = the('div', 'mon', '', l), c = the('canvas', '', '', o), g = c.getContext('2d'); c.width = c.height = 128; try { if (VE[m.hinh]) VE[m.hinh](g, 128); else { g.strokeStyle = '#a88a58'; g.lineWidth = 6; g.strokeRect(30, 40, 68, 62); g.beginPath(); g.moveTo(48, 40); g.quadraticCurveTo(64, 8, 80, 40); g.stroke() } } catch (e) {} the('b', '', m.ten + (m.so > 1 ? ' ×' + m.so : ''), o); the('small', '', m.noi, o) }
}
const veSo = () => { S.lan++; thaAnh(); S.sach.replaceChildren(); S.sach.classList.toggle('lien', S.tab !== 'moc'); for (const b of S.t.children) { b.classList.toggle('co', b.dataset.t === S.tab); b.setAttribute('aria-pressed', b.dataset.t === S.tab) } ;({ moc: veMoc, anh: veAnh, do: veDo })[S.tab]() }
// mở sổ; tab: 'moc' | 'anh' | 'do'
export const moSo = tab => {
  S ||= dungS(); if (S.mo) return; if (tab) S.tab = tab; S.mo = true; S.chon = null; S.o.classList.add('co'); che(true); if (nho) nho.classList.remove('co')
  S.dong = moLop({ dong: dongSo, phim: e => { if (S.tab === 'moc') { if (e.code === 'ArrowLeft') lat(-1); if (e.code === 'ArrowRight') lat(1) } return false } }); veSo(); sanKho().then(() => { if (S.mo) veSo() })
}
export const dongSo = () => { if (!S || !S.mo) return; S.mo = false; S.lan++; S.o.classList.remove('co'); S.sach.replaceChildren(); thaAnh(); che(false); S.dong() }
// ảnh vừa cất xong mà sổ đang mở: vẽ lại trang (đang chọn ảnh ghép thì thôi)
export const capNhat = () => { if (S && S.mo && !S.chon) veSo() }
// hình cuốn sổ cho vòng chọn
VONG.push({ ma: 'so-ky-niem', ten: 'Sổ kỷ niệm', nhom: 'khac', lam: () => moSo(), hinh: (c, w) => { c.lineCap = c.lineJoin = 'round'; c.lineWidth = w * .07; c.strokeStyle = '#ffe3b0'; c.strokeRect(.2 * w, .14 * w, .6 * w, .72 * w); c.beginPath(); c.moveTo(.32 * w, .14 * w); c.lineTo(.32 * w, .86 * w); c.stroke(); c.strokeRect(.43 * w, .3 * w, .26 * w, .2 * w) } })
