// Trang "Về người làm": vài lời, một phong bao chạm mới mở ra mã QR. Chỉ mở từ màn đầu, không hiện trong lúc chơi,
// không gắn với xu hay phần thưởng nào. Lời và chỗ đặt do chủ dự án chọn ngày 31/12/2026.
import { NHOM } from './man_dau.js'
import { cuon } from './cuon.js'
const LOI = ['Làng này mình dựng theo trí nhớ và lời các bác kể. Có chỗ nào sai, nhắn mình sửa.', 'Thích thì mời mình cốc trà đầu năm.']
const STK = '4860831982', STK_DOC = '4860 8319 82', NGAN_HANG = 'BIDV'
const TEN = '' // tên chủ tài khoản; để trống thì không hiện
// các ô đen trắng của mã QR (41x41, đọc từng hàng), vẽ ra lúc mở phong bao
const O = 41, QR = '/qxX+L/BaBThUG6ctkRLt1nxh/XboTWneuwRIJIJB/qqqqr+ASOWeQC3Tc6FpcISS9CUDJtqSwbDsPILKIBpJo3ldivfXDO9W07thotQ4wohkSJLBIYMGnQSsSKkhQiFEUgkPbLaST2ZjFurhMitCWbLXyQiYJMGNNNij/9vTtGOlDwL+c+4RJhJIowU0kgmftjeCMOnE8MeKiyYwJlMQmymeIRGaE77+gBz6+3Ff7XIcmuQUokBcZuneMKv9dfC0aBq6jRLpR8EhY0Tkv6khei1AA=='
const $ = i => document.getElementById(i)
const the = (loai, chu, lop) => { const e = document.createElement(loai); if (chu) e.textContent = chu; if (lop) e.className = lop; return e }

const CSS = `#nl{position:fixed;inset:0;z-index:5;display:none;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:26px;background:#1c0d07;color:#fff4dc;padding:10px calc(var(--p) + 10px) calc(var(--d) + 10px) calc(var(--t) + 14px);user-select:text;-webkit-user-select:text}#nl.co{display:grid}
#nl .loi{max-width:520px;max-height:100%;overflow-y:auto;scrollbar-width:none}#nl .loi::-webkit-scrollbar{display:none}
#nl h2{margin:0 0 10px;font:700 clamp(24px,7vh,34px)/1.2 "Noto Serif",serif;color:#ffe3b0}#nl p{margin:0 0 9px;font-size:17px;line-height:1.55}
#nl .ky{margin:0 0 14px;font:700 15px/1.3 "Noto Serif",serif;color:#ffd98a}
#nl .so{display:none;margin:0 0 12px;padding:10px 0 0;border-top:1px solid #e0b26440;font-size:15px;line-height:1.4}#nl .so b{display:block;font:700 25px/1.3 "Noto Sans",system-ui,sans-serif;color:#ffe3b0;letter-spacing:.02em}
#nl .cach{display:none;margin:9px 0 0;font-size:14px;line-height:1.45;color:#e9d6b4}#nl.mo .so,#nl.mo .cach{display:block}#nl.mo .an{display:none}
#nl .nut{display:flex;flex-wrap:wrap;gap:9px}#nl .nut button{font:600 15px "Noto Sans",system-ui,sans-serif;min-height:46px;padding:0 18px;border-radius:23px;cursor:pointer;color:#fff4dc;background:var(--then);border:1.5px solid #e0b26499}#nl .nut .qr{display:none}#nl.mo .nut .qr{display:block}
#nl .phai{position:relative;width:min(290px,34vw,calc((100vh - 24px)*.88));aspect-ratio:.88}
#nl .bao{position:absolute;inset:0 11%;border:0;padding:0;border-radius:12px;cursor:pointer;color:#ffe3b0;background:linear-gradient(#b8241b,#8f1712);box-shadow:0 8px 26px #000a,inset 0 0 0 2px #e0b26466;overflow:hidden;font:700 17px/1.35 "Noto Serif",serif;touch-action:manipulation}
#nl .bao::before{content:"";position:absolute;left:0;right:0;top:0;height:36%;background:#a51e16;border-radius:0 0 50% 50%/0 0 100% 100%;box-shadow:0 2px 0 #e0b264aa,0 5px 9px #0005}
#nl .bao i{position:absolute;left:50%;top:36%;width:58px;height:58px;margin:-29px 0 0 -29px;border-radius:50%;background:radial-gradient(#ffe3a0,#d99b3c);box-shadow:0 2px 5px #0007}#nl .bao i::after{content:"";position:absolute;inset:19px;background:#a51e16;transform:rotate(45deg)}
#nl .bao span{position:absolute;left:8px;right:8px;bottom:15%}#nl .bao small{display:block;margin-top:3px;font:400 13px "Noto Sans",system-ui,sans-serif;color:#ffe9c4}
#nl img{display:none;position:absolute;inset:0;width:100%;height:100%;object-fit:contain;border-radius:10px;-webkit-touch-callout:default;-webkit-user-select:auto;user-select:auto;touch-action:auto}#nl.mo img{display:block;animation:hoivao .35s both}#nl.mo .bao{display:none}
#mob #nlcam{display:none;min-height:44px;padding:4px 2px;text-align:left;background:none;border:0;border-radius:8px;font-weight:400;color:#ffe9c4}#mob #nlcam u{color:#ffd98a;text-underline-offset:3px}#mob #nlcam.co{display:block}#mob:has(#nlcam.co) #mhc{display:none}
@media(max-height:480px){#mob:has(#nlcam.co)>p{display:none}}
@media(prefers-reduced-motion:reduce){#nl.mo img{animation:none}}`

// vẽ mã QR và số tài khoản thành một ảnh nền trắng, để lưu về vẫn đọc được
const veAnh = () => {
  const b = atob(QR), m = 20, l = 4 * m, r = (O + 8) * m, c = document.createElement('canvas'), g = c.getContext('2d')
  c.width = r; c.height = r + 130
  g.fillStyle = '#fff'; g.fillRect(0, 0, r, c.height); g.fillStyle = '#1a0f0a'
  for (let y = 0; y < O; y++) for (let x = 0; x < O; x++) { const i = y * O + x; if (b.charCodeAt(i >> 3) >> (7 - (i & 7)) & 1) g.fillRect(l + x * m, l + y * m, m, m) }
  g.textAlign = 'center'; g.font = '700 62px "Noto Sans",system-ui,sans-serif'
  g.fillText(NGAN_HANG + '  ' + STK_DOC, r / 2, r + (TEN ? 22 : 42))
  if (TEN) { g.font = '600 44px "Noto Sans",system-ui,sans-serif'; g.fillText(TEN, r / 2, r + 88) }
  return c
}

let o = null, anh = null, tep = null, cach = null, soB = null
const CACH = 'Đang cầm một máy: lưu ảnh, mở app ngân hàng, vào quét QR rồi chọn ảnh vừa lưu.'
const moBao = () => {
  if (!tep) {
    const c = veAnh(); anh.src = c.toDataURL('image/png')
    c.toBlob(x => { if (x) tep = new File([x], 'qr-li-xi.png', { type: 'image/png' }) }, 'image/png')
  }
  cach.textContent = CACH; o.classList.add('mo')
}
// iPhone không tải thẳng vào thư viện được nên mở bảng Chia sẻ (có mục Lưu hình ảnh); máy khác tải về luôn
const luu = () => {
  const iphone = /iP(hone|ad|od)/.test(navigator.userAgent) || navigator.maxTouchPoints > 1 && /Mac/.test(navigator.platform)
  cach.textContent = 'Lưu xong, mở app ngân hàng, vào quét QR rồi chọn ảnh. Chưa thấy ảnh thì giữ ngón tay vào mã để lưu.'
  try {
    if (iphone && tep && navigator.canShare && navigator.canShare({ files: [tep] })) { navigator.share({ files: [tep] }).catch(() => {}); return }
  } catch (e) {}
  const a = document.createElement('a'); a.href = anh.src; a.download = 'qr-li-xi.png'; document.body.append(a); a.click(); a.remove()
}
// chép số; máy chặn thì bôi đen sẵn cho người chơi tự chép
const chep = async nut => {
  let duoc = false
  try { await Promise.race([navigator.clipboard.writeText(STK), new Promise((_, h) => window.setTimeout(h, 1200))]); duoc = true } catch (e) {}
  if (!duoc) {
    const t = document.createElement('textarea'); t.value = STK; t.readOnly = true; t.style.cssText = 'position:fixed;left:0;top:0;opacity:0;font-size:16px'
    o.append(t); t.select(); t.setSelectionRange(0, 99)
    try { duoc = document.execCommand('copy') } catch (e) {}
    t.remove()
  }
  if (duoc) { nut.textContent = 'Đã chép'; window.setTimeout(() => { nut.textContent = 'Chép số tài khoản' }, 2200); return }
  const s = getSelection(), r = document.createRange(); r.selectNodeContents(soB); s.removeAllRanges(); s.addRange(r)
  cach.textContent = 'Máy này không cho chép tự động. Số đã bôi đen, giữ ngón tay vào số để chép.'
}
const dung = () => {
  o = the('div'); o.id = 'nl'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-label', 'Về người làm')
  const l = the('div', '', 'loi'), so = the('div', '', 'so'), nut = the('div', '', 'nut'), p = the('div', '', 'phai'), bao = the('button', '', 'bao'), chu = the('span', 'Lì xì đầu năm')
  l.append(the('h2', 'Về người làm')); LOI.forEach(x => l.append(the('p', x, 'an'))); l.append(the('div', 'nmdung3114', 'ky an'))
  soB = the('b', STK_DOC); so.append(NGAN_HANG, soB); if (TEN) so.append(TEN)
  const c = the('button', 'Chép số tài khoản', 'qr'), t = the('button', 'Lưu ảnh QR', 'qr'), d = the('button', 'Đóng')
  c.onclick = () => chep(c); t.onclick = luu; d.id = 'nldong'; d.onclick = dongNguoiLam
  nut.append(t, c, d); cach = the('p', '', 'cach'); cach.setAttribute('role', 'status'); l.append(so, nut, cach)
  chu.append(the('small', 'Chạm để mở')); bao.append(the('i'), chu); bao.onclick = moBao
  anh = the('img'); anh.alt = 'Mã QR ' + NGAN_HANG + ' ' + STK
  // trang chặn giữ ngón tay ở mọi nơi; riêng mã QR thì cho hiện bảng lưu ảnh của máy
  anh.addEventListener('contextmenu', e => e.stopPropagation())
  p.append(bao, anh); o.append(l, p); $('mo').parentElement.append(o); cuon(l)
  addEventListener('keydown', e => { if (!o.classList.contains('co')) return; e.stopImmediatePropagation(); if (e.code === 'Escape') dongNguoiLam() }, true)
  o.addEventListener('wheel', e => e.stopPropagation(), { passive: true })
}
export const dongNguoiLam = () => { o.classList.remove('co', 'mo'); anh.removeAttribute('src'); tep = null }
export const moNguoiLam = () => { if (!o) dung(); o.classList.add('co') }

// nhớ những chương đã tới tấm kết; đủ các chương kể chuyện (không tính mục "Ngoài ra") thì màn đầu có thêm một dòng cảm ơn
const KHOA = 'lang-gao-da-choi', da = new Set()
try { for (const i of JSON.parse(localStorage.getItem(KHOA)) || []) da.add(i) } catch (e) {}
const CAN = NHOM.filter(n => n[0] !== 'Ngoài ra').flatMap(n => n[1])
const xet = () => $('nlcam').classList.toggle('co', CAN.every(i => da.has(i)))
const ghi = i => { if (!i || da.has(i)) return; da.add(i); try { localStorage.setItem(KHOA, JSON.stringify([...da])) } catch (e) {} xet() }
export const theoDoiChuong = chuong => {
  for (const id of ['ketc', 'ket']) new MutationObserver(() => { if ($(id).classList.contains('co')) ghi(chuong()) }).observe($(id), { attributes: true, attributeFilter: ['class'] })
}
{
  const s = the('style', CSS); document.head.append(s)
  const c = $('nlcam'); c.append('Bạn đã đi hết làng rồi. Cảm ơn bạn nhé. ', the('u', 'Đôi lời của người làm')); c.onclick = moNguoiLam
  $('nlmo').onclick = moNguoiLam; xet()
}
