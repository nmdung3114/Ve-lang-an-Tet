// Màn chọn xe: soi xe xoay được, đổi màu, lấy xe. Vẽ bằng chính bộ vẽ của game trong lúc cảnh làng tạm dừng; đóng màn thì bỏ hết xe đã dựng.
import * as T from 'three'
import { XE, rapXe } from './xe_bo.js'
import { demXe } from './xe_hinh.js'
const PI = Math.PI
const CSS = `.dangchonxe>*:not(canvas):not(.chonxe):not(style):not(script){visibility:hidden!important}
.chonxe{position:fixed;inset:0;z-index:7;display:none;font-family:"Noto Sans",system-ui,sans-serif;color:#fff4dc}.chonxe.co{display:block}
.chonxe .xem{position:absolute;inset:0;touch-action:none;cursor:grab}
.chonxe button{font:600 15px "Noto Sans",system-ui,sans-serif;color:#fff4dc;border:0;padding:0;cursor:pointer;touch-action:manipulation}
.chonxe .bang{position:absolute;right:0;top:0;bottom:0;width:min(42%,370px);display:flex;flex-direction:column;justify-content:center;gap:14px;padding:12px max(16px,var(--p,16px)) 12px 26px;background:linear-gradient(270deg,#2a100bf5 80%,#2a100b00)}
.chonxe .ds{display:grid;grid-template-columns:1fr 1fr;gap:8px}.chonxe .ds button{min-height:48px;border-radius:12px;background:#47241a;border:1.5px solid #e0b26444}.chonxe .ds button.co{background:#a8281d;border-color:#ffd98a}
.chonxe .mau{display:flex;gap:11px;min-height:44px;align-items:center}.chonxe .mau button{width:40px;height:40px;border-radius:50%;border:2px solid #0007;box-shadow:inset 0 0 0 1px #fff3}.chonxe .mau button.co{border-color:#ffd98a;box-shadow:0 0 0 2px #ffd98a}
.chonxe .duoi{display:flex;gap:9px}.chonxe .duoi button{min-height:50px;border-radius:25px;padding:0 20px;background:var(--then,#5a2a1c);border:1.5px solid #e0b26499}.chonxe .duoi .lay{flex:1;background:linear-gradient(#dc4030,#a81e17);border-color:#ffd98a;color:#fff;font-size:16px}
.chonxe .ten{position:absolute;left:var(--t,16px);top:12px;margin:0;font:700 24px "Noto Serif",Georgia,serif;color:#ffe3b0}
#xmdoi{width:46px;padding:0!important;--i:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.3' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M4 8h14M14 4l4 4-4 4M20 16H6M10 12l-4 4 4 4'/%3E%3C/svg%3E")}.dixe #xmdoi{display:none!important}`
let c = null, hop = null, SC = null, cam = null, X = null, mo = false, ma = '', mau = 0, xoay = .7, xoayD = .7, keo = null, truoc = 0, cu = null, nen = null, ranh = 0, xa = 4, cao = .5
{ const s = document.createElement('style'); s.textContent = CSS; document.head.append(s) }
export const noiChonXe = x => { c = x }
const dungHop = () => {
  if (hop) return; hop = document.createElement('div'); hop.className = 'chonxe'
  hop.innerHTML = `<div class=xem></div><h2 class=ten></h2><div class=bang><div class=ds>${XE.map(x => `<button data-x=${x.ma}>${x.ten}</button>`).join('')}</div><div class=mau></div><div class=duoi><button class=thoi>Đóng</button><button class=lay>Lấy xe này</button></div></div>`
  ;(document.getElementById('mo')?.parentElement || document.body).append(hop); const q = s => hop.querySelector(s), xem = q('.xem')
  q('.ds').onclick = e => { const b = e.target.closest('button'); if (b) { ma = b.dataset.x; mau = 0; ve() } }; q('.mau').onclick = e => { const b = e.target.closest('button'); if (b) { mau = +b.dataset.m; ve() } }
  q('.thoi').onclick = () => dongChonXe(); q('.lay').onclick = () => { const a = ma, b = mau; dongChonXe(); c.lay(a, b) }
  xem.onpointerdown = e => { keo = { id: e.pointerId, x: e.clientX }; try { xem.setPointerCapture(e.pointerId) } catch (z) {} }; xem.onpointermove = e => { if (keo && keo.id === e.pointerId) { xoayD += (e.clientX - keo.x) * .011; keo.x = e.clientX; ranh = 0 } }; xem.onpointerup = xem.onpointercancel = () => { keo = null }
  for (const t of ['pointerdown', 'pointermove', 'pointerup', 'touchstart', 'touchmove', 'wheel']) hop.addEventListener(t, e => e.stopPropagation(), { passive: true })
}
const dungPhong = () => {
  if (SC) return; SC = new T.Scene(); SC.add(new T.HemisphereLight('#fff1dc', '#8a6a58', 1.9)); const d = new T.DirectionalLight('#fff0d8', 2.6); d.position.set(2.4, 3.4, 2.2); SC.add(d); const d2 = new T.DirectionalLight('#a8c4ff', 1.1); d2.position.set(-2.5, 2, -2); SC.add(d2)
  const s = new T.Mesh(new T.CircleGeometry(1, 56).rotateX(-PI / 2), new T.MeshStandardMaterial({ color: '#7d2a1c', roughness: .7 })), v = new T.Mesh(new T.RingGeometry(.985, 1, 56).rotateX(-PI / 2), new T.MeshBasicMaterial({ color: '#e0b264' })); v.position.y = .002; s.position.y = -.002; const n = new T.Group(); n.add(s, v); SC.add(n); SC.userData.san = n
  cam = new T.PerspectiveCamera(28, 2, .1, 60)
}
const bo = () => { if (X) { X.bo(); X = null } }
const ve = () => {
  const x = XE.find(q => q.ma === ma) || XE[0]; bo(); X = rapXe(x, mau); X.goc.rotation.y = xoay; SC.add(X.goc); X.mP.color.setScalar(.95); xa = x.dai * 2.25 + .35; cao = x.cao * .5; SC.userData.san.scale.setScalar(x.dai * .6); hop.querySelector('.ten').textContent = x.ten
  for (const b of hop.querySelectorAll('.ds button')) b.classList.toggle('co', b.dataset.x === x.ma)
  hop.querySelector('.mau').innerHTML = x.mau.map((m, i) => `<button data-m=${i} aria-label="${m[0]}" class="${i === mau ? 'co' : ''}" style="background:${m[2] ? `linear-gradient(135deg,${m[1]} 62%,${m[2]} 62%)` : m[1]}"></button>`).join('')
}
const vong = () => {
  if (!mo) return; requestAnimationFrame(vong); const b = performance.now(), dt = Math.min(.05, (b - truoc) / 1000); truoc = b; ranh += dt; if (!keo && ranh > 1.2) xoayD += dt * .35; xoay += (xoayD - xoay) * (1 - Math.exp(-12 * dt))
  const R = c.ren, z = R.getSize(new T.Vector2()), w = hop.querySelector('.bang').offsetWidth - 16; if (X) X.goc.rotation.y = xoay; cam.aspect = z.x / z.y; const rong = (z.x - w) / z.y, k = Math.max(1, 1.45 / rong); cam.position.set(0, cao + xa * .2 * k, xa * k); cam.lookAt(0, cao, 0); cam.setViewOffset(z.x, z.y, w / 2, 0, z.x, z.y); cam.updateProjectionMatrix()
  R.setRenderTarget(null); R.setClearColor('#33160f', 1); R.setViewport(0, 0, z.x, z.y); R.clear(); R.render(SC, cam)
}
const phim = e => { if (!mo) return; e.stopPropagation(); if (e.key === 'Escape') dongChonXe() }
// mở màn chọn xe; gọi được từ bất cứ nút nào
export const moChonXe = () => {
  if (mo || !c || !c.duoc()) return false; dungHop(); dungPhong(); ({ ma, mau } = c.dangChon()); mo = true; xoay = xoayD = .7; ranh = 0; demXe(false); cu = window.LANG && window.LANG.nhanh; if (window.LANG) window.LANG.nhanh = true; nen = [c.ren.getClearColor(new T.Color()), c.ren.getClearAlpha(), c.ren.autoClear]; c.ren.autoClear = true
  hop.classList.add('co'); hop.parentElement.classList.add('dangchonxe'); ve(); truoc = performance.now(); addEventListener('keydown', phim, true); requestAnimationFrame(vong); return true
}
export const dongChonXe = () => { if (!mo) return; mo = false; bo(); keo = null; hop.classList.remove('co'); hop.parentElement.classList.remove('dangchonxe'); removeEventListener('keydown', phim, true); if (window.LANG) window.LANG.nhanh = cu; c.ren.setClearColor(nen[0], nen[1]); c.ren.autoClear = nen[2] }
export const dangChonXe = () => ({ mo, X })
