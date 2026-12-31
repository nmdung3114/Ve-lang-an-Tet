// Bố trí nút khi chơi: cột nút ngón cái ở góc dưới, một nút gom các mục ít dùng, tự mờ khi rảnh, cỡ nút, tay thuận, ẩn hết nút.
// Nút cũ (#tu, #toan, #ngay, #tieng, #qua, #xmlen...) giữ nguyên mã và việc làm; tệp này chỉ đổi chỗ đứng và cách hiện.
import { CAI_DAT, VONG } from './dang_ky.js'
const $ = i => document.getElementById(i), B = document.body
const anh = d => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.3' stroke-linecap='round' stroke-linejoin='round'>${d}</svg>`)}")`
const I_GOM = anh("<path d='M4 7h16M4 12h16M4 17h16'/>"), I_DONG = anh("<path d='m6 6 12 12M18 6 6 18'/>")
const I_GOC = anh("<path d='M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z'/><circle cx='12' cy='12' r='3'/>")
const I_CAI = anh("<path d='M4 7h8M18 7h2M4 17h2M12 17h8'/><circle cx='15' cy='7' r='2.6'/><circle cx='9' cy='17' r='2.6'/>")

const CSS = `
body{--ban:min(15vh,72px);--cn:48px;--cl:58px;--bd:64px;--le:calc(var(--p) + 4px);--day:calc(var(--d) + 12px + var(--nb,0px));--cot:calc(var(--cl) + 14px)}
body.co0{--cn:44px;--cl:50px;--bd:56px}body.co2{--cn:58px;--cl:70px;--bd:76px}
body.traitay{--le:calc(var(--t) + 4px)}
@media(max-height:350px){body,body.co0,body.co2{--cn:44px;--cl:50px;--bd:54px;--day:calc(var(--d) + 6px + var(--nb,0px))}}
/* góc trên trái: bản đồ, quay lại; chữ giờ và tên nơi nằm dưới */
#bdn{width:var(--bd);height:var(--bd);top:10px}
body:not(.toancanh) #lui{left:calc(var(--t) + var(--bd) + 8px);top:10px;width:44px;height:44px;padding:0;gap:0;font-size:0;justify-content:center;border-radius:50%}
#ten,#gio,.chuong #ten,.chuong #gio{left:calc(var(--t) + 2px);font-size:15px;line-height:20px;max-width:34vw;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#ten,.chuong #gio{top:calc(var(--bd) + 15px)}#gio,.chuong #ten{top:calc(var(--bd) + 36px)}
.chuong:has(#thanh.co) #ten{max-width:34vw}
#ten{transition:opacity .8s}#ten.cu{opacity:0!important}
body.traitay #ten,body.traitay #gio{left:calc(var(--t) + var(--bd) + 62px);max-width:min(24vw,calc(50vw - min(17vw,160px) - var(--t) - var(--bd) - 72px))}
body.traitay.chuong:not(.codoan) #thanh{left:auto;right:calc(var(--p) + 58px);transform:none}body.traitay.chuong:not(.codoan):has(#thanh.co) :is(#ten,#gio){max-width:calc(100vw - var(--p) - var(--t) - var(--bd) - min(34vw,320px) - 132px)}
body.traitay #bcp .vi{left:auto;right:var(--p);bottom:calc(var(--d) + var(--nh,0px))}
body.co2:not(.traitay) #meo{top:calc(var(--bd) + 42px)}
body.traitay #ten,body.traitay.chuong #gio{top:12px}body.traitay #gio,body.traitay.chuong #ten{top:33px}
/* góc trên phải: một nút gom, mở ra thành bảng nhỏ */
#gdm{position:fixed;right:var(--p);top:10px;width:44px;height:44px;padding:0;border-radius:50%;display:grid;place-items:center;visibility:hidden;color:#fff4dc;background:var(--then);border:1.5px solid #e0b26499;box-shadow:0 2px 8px #0007,inset 0 1px 0 #ffffff24;cursor:pointer;touch-action:manipulation}
.choi #gdm{visibility:visible}.chuong #gdm{z-index:4}
#gdm::before{content:"";width:22px;height:22px;background:#ffd98a;-webkit-mask:${I_GOM} center/contain no-repeat;mask:${I_GOM} center/contain no-repeat}#gdm.mo::before{-webkit-mask-image:${I_DONG};mask-image:${I_DONG}}
body:has(:is(#pmm.co,#slb .lt.co,#slb .kq.co,#pma.co,#hv.co,#tkp.co)) :is(#gdm,#dk),.chuong:has(#ketc.co) :is(#bdn,#lui){visibility:hidden}
#dk{top:10px;right:calc(var(--p) + 52px)}
#dk:not(.mo)>*{display:none!important}
#dk:not(.mo)>#tu.bat,.ruoc:not(.toiden) #dk:not(.mo)>#tu,.ruoc:not(.toiden) #dk:not(.mo)>#qua,.chuong.codoan #dk:not(.mo)>#tu,.nammoi #dk:not(.mo)>#toan{display:inline-flex!important}
.chuong:not(.codoan) #dk:not(.mo)>#tu.bat{display:none!important}
#dk.mo{top:62px;right:var(--p);z-index:4;display:grid;grid-template-columns:1fr 1fr;gap:8px;width:min(330px,calc(100vw - 28px));padding:10px;border-radius:18px;background:linear-gradient(#45201af7,#260e0af7);border:1.5px solid #e0b26499;box-shadow:0 10px 30px #000a}
body #dk.mo button,body.chuong #dk.mo #toan,body #dk.mo #tieng{width:auto;height:auto;min-height:46px;padding:0 12px;gap:9px;font-size:14.5px;justify-content:flex-start;border-radius:14px;box-shadow:none;white-space:nowrap}
body:has(#dk.mo) :is(#ntr button,#xm button,#gdxe,#goi){visibility:hidden}
#gdgoc{--i:${I_GOC}}#gdcai{--i:${I_CAI}}.khoa #gdgoc,body:has(#hai.co) #gdgoc,body:has(#chon.co) #gdgoc,.chuong:has(#ketc.co) #gdgoc{display:none!important}
/* cột nút ngón cái: dưới cùng là nhảy (còi khi đi xe), rồi vòng chọn, rồi xe */
#ntr,#xm{position:static}
#ntr button,#xm button{position:fixed;z-index:1;right:calc(var(--le) + (var(--cl) - var(--cn))/2);width:var(--cn)!important;height:var(--cn)!important;min-height:0;padding:0!important;gap:0;border-radius:50%}
#ntr #nnhay,#xm #xmcoi{right:var(--le);bottom:var(--day);width:var(--cl)!important;height:var(--cl)!important}
#ntr #nvong{bottom:calc(var(--day) + var(--cl) + 8px)}#xm #xmlen{bottom:calc(var(--day) + var(--cl) + var(--cn) + 16px)}
#ntr #ngoc,#xm #xmgoc{display:none!important}#xmlen span{display:none}
#ntr svg,#xm button::before{width:54%;height:54%}#xm button::before{max-width:30px;max-height:30px}
.dixe #xm #xmlen{background:linear-gradient(#d23a2a,#9c1d16);border-color:#ffd98a}
body:has(#hai.co) #xm,body:has(#chon.co) #xm,.dangmo #xm{display:none}
#gdxe{position:fixed;right:calc(var(--le) + var(--cl) + 6px);bottom:calc(var(--day) + var(--cl) + var(--cn) + 16px);height:var(--cn);display:flex;align-items:center;font:600 14px "Noto Sans",system-ui,sans-serif;color:#ffe9c4;text-shadow:0 1px 4px #000,0 0 3px #000;pointer-events:none;opacity:0;transition:opacity .3s;z-index:1}#gdxe.co{opacity:1}
body:not(:has(#xm.co)) #gdxe,.toancanh #gdxe,.khoa #gdxe,body:has(.hutt.co) #gdxe,body:has(#bph.co) #gdxe{display:none}
/* nút việc: đứng cạnh cột, khi không có cột thì vào góc */
#viec,.dt #viec{right:calc(var(--p) + 6px);bottom:var(--day)!important;min-height:var(--cl);max-width:min(46vw,340px);line-height:1.2;touch-action:none}
body.choi:not(.khoa):not(:has(#hai.co)) #viec{right:calc(var(--le) + var(--cl) + 10px)}
body.co0 #viec{font-size:16px;padding:0 22px}body.co2 #viec{font-size:20px}
body:has(#pma.co) #viec{right:calc(var(--p) + 6px)}
#loi{bottom:calc(var(--d) + 2px);line-height:1.35;max-width:min(58vw,640px,calc(100vw - 2*(max(var(--t),var(--p)) + 2*var(--ban) + 14px)))}
/* cần đi: trên máy tính bảng không to quá tầm ngón cái (chay.js lấy cùng cỡ) */
#can{width:calc(2*var(--ban));height:calc(2*var(--ban));margin:calc(-1*var(--ban)) 0 0 calc(-1*var(--ban));left:calc(var(--t) + var(--ban) + 10px);top:calc(100% - var(--d) - var(--ban) - 14px)}#num{width:calc(.87*var(--ban));height:calc(.87*var(--ban));margin:calc(-.435*var(--ban)) 0 0 calc(-.435*var(--ban))}#can.kc #num{transform:translateY(calc(-1*var(--ban)))}
body:has(#bph.co) #can{visibility:hidden}body:has(#sb.tran) #loi{bottom:auto;top:58px}
#goi2{white-space:normal;text-align:center;width:max-content;max-width:calc(100vw - 2*var(--p) - 210px)}
.dt.choi:has(#viec.co) #goi,.dt.choi:not(.chuong) #goi,.choi:not(.chuong) #goi,.chuong #goi{top:62px;bottom:auto;white-space:nowrap;width:auto}
.hetgoi #goi{display:none}.hetgoi2 #goi2{display:none!important}.hetmeo #meo{display:none!important}
/* rảnh thì mờ đi; chế độ ẩn thì cất hẳn, chạm hai lần để hiện */
#bdn,#lui,#gdm,#ntr button,#xm button,#can,#gio{transition:opacity .45s,transform .09s,filter .15s}
.mornut:not(.toancanh) :is(#bdn,#lui,#gdm:not(.mo),#ntr button,#xm button,#gio){opacity:.42}.mornut #can:not(.cam):not(.kc){opacity:.25}
.annut:not(.hiennut):not(.toancanh) :is(#bdn,#lui,#gdm,#ntr button,#xm button,#gio,#ten,#dk){opacity:0!important;pointer-events:none!important}.annut:not(.hiennut) #can:not(.cam):not(.kc){opacity:0}
#gdnho{position:fixed;left:50%;top:22%;transform:translateX(-50%);padding:9px 18px;border-radius:18px;background:#2a100bd9;color:#ffe9c4;font:600 15px "Noto Sans",system-ui,sans-serif;white-space:nowrap;opacity:0;transition:opacity .4s;pointer-events:none;z-index:8}#gdnho.co{opacity:1}
/* tay trái: cột nút sang trái, cần đi sang phải */
body.traitay :is(#ntr,#xm) button{right:auto;left:calc(var(--le) + (var(--cl) - var(--cn))/2)}body.traitay #ntr #nnhay,body.traitay #xm #xmcoi{right:auto;left:var(--le)}
body.traitay #gdxe{right:auto;left:calc(var(--le) + var(--cl) + 6px)}
body.traitay.choi:not(:has(#hai.co)) #viec{right:auto;left:calc(var(--t) + 6px)}body.traitay.choi:not(.khoa):not(:has(#hai.co)) #viec{right:auto;left:calc(var(--le) + var(--cl) + 10px)}
body.traitay #can{left:calc(100% - var(--p) - var(--ban) - 10px);top:calc(100% - var(--d) - var(--ban) - 14px - var(--nh,0px))}
body.traitay .hutt{right:auto!important;left:calc(var(--le) + var(--cl) + 12px)}
.hutt{bottom:max(calc(var(--d) + 78px),calc(var(--day) + var(--cl) + 8px))!important}body.traitay:has(#dk.mo) #can{visibility:hidden}
body.traitay #ngiu{right:auto;left:calc(var(--t) + 12px)}body.traitay #nphu{right:auto;left:calc(var(--t) + 134px)}body.traitay #thuoc{right:auto;left:calc(var(--t) + 146px)}body.traitay #thuoc b{right:auto;left:calc(100% + 14px);text-align:left}
body.traitay #sbc{left:auto;right:0}body.traitay #sbv{left:calc(100% - var(--p) - 19vh)}body.traitay #sbs{right:auto;left:calc(var(--t) + 8px)}body.traitay #sbp{right:auto;left:calc(var(--t) + 128px)}
#sb #sbp{font-size:15px;padding:0 10px}
body.dt #sbs{bottom:calc(var(--d) + 22px + var(--nh,0px))}body.dt #sbp{bottom:calc(var(--d) + 10px + var(--nh,0px))}
/* bốn câu trả lời vẫn nằm một hàng ở màn hẹp */
#chon div:has(>button:nth-child(4):last-child) button{flex-basis:118px;padding:8px 10px}
/* bảng chọn nơi đến: tên nhóm dính ở mép trên khi cuộn */
#bdl .ds{grid-auto-rows:max-content;grid-template-columns:repeat(auto-fill,minmax(min(150px,46%),1fr));gap:7px;padding:0 1px 18px;overscroll-behavior:contain;scrollbar-width:none;-webkit-mask:linear-gradient(#000 calc(100% - 20px),#0000);mask:linear-gradient(#000 calc(100% - 20px),#0000)}
#bdl .ds h3{position:sticky;top:0;z-index:1;display:flex;align-items:center;gap:10px;margin:0 -1px;padding:5px 1px;min-height:30px;background:#170b07;color:#ffd98a}#bdl .ds h3::after{content:"";flex:1;height:1px;background:#e0b26459}
#bdl .ds button{scroll-margin:34px 0 20px;overflow-wrap:anywhere}
/* máy tính: phím tắt ghi trên nút */
body:not(.dt) [data-phim]::after{content:attr(data-phim);font:700 11px/16px "Noto Sans",system-ui,sans-serif;color:#ffe9c4;background:#1a0805e0;border:1px solid #e0b26480;border-radius:5px;padding:0 5px}
body:not(.dt) :is(#ntr,#xm) [data-phim]::after,body:not(.dt) #bdn::after{position:absolute;left:50%;bottom:-5px;transform:translateX(-50%)}body:not(.dt) #dk [data-phim]::after{margin-left:auto}
body:not(.dt) #bdn{overflow:visible}#bdn canvas{border-radius:50%}
body:not(.dt) #viec[data-phim]::after{margin-left:10px;vertical-align:2px;background:#5a2408e0}
`
const doc = (k, m) => { try { return localStorage.getItem(k) ?? m } catch (e) { return m } }, ghi = (k, v) => { try { localStorage.setItem(k, v) } catch (e) {} }

// xếp danh sách nơi đến theo nhóm, mỗi nhóm một chỗ liền nhau
const THU = ['Trong làng', 'Cuối làng', 'Đường Chợ Gạo', 'Phố Mới', 'Đường lên cấp 2', 'Khu đô thị', 'Ngoài đồng', 'Trò chơi hội làng']
export const nhomNoi = s => s < 900 ? 'Trong làng' : s < 3000 ? 'Đường Chợ Gạo' : s < 4000 ? 'Phố Mới' : s < 5000 ? 'Cuối làng' : s < 6000 ? 'Đường lên trường cấp 2' : 'Khu đô thị'
export const xepNoi = l => {
  const co = []; for (const n of l) if (!co.includes(n.nhom)) co.push(n.nhom)
  const v = x => { const i = THU.indexOf(x); return i < 0 ? 5.5 + co.indexOf(x) / 100 : i }
  return l.sort((a, b) => v(a.nhom) - v(b.nhom))
}

// c: {moCaiDat()}
export const taoGiaoDien = c => {
  const st = document.createElement('style'); st.textContent = CSS; document.head.append(st)
  const dk = $('dk'), xe = $('xmlen')
  const nut = (id, chu, truoc) => { const b = document.createElement('button'); b.id = id; b.textContent = chu; dk.insertBefore(b, truoc); return b }

  // ----- nút gom
  const gom = document.createElement('button'); gom.id = 'gdm'; gom.setAttribute('aria-label', 'Thêm'); gom.setAttribute('aria-expanded', 'false'); dk.before(gom)
  nut('gdgoc', 'Góc nhìn', $('tieng')).onclick = () => (B.classList.contains('dixe') ? $('xmgoc') : $('ngoc')).click()
  nut('gdcai', 'Cài đặt', $('cho')).onclick = () => c.moCaiDat()
  const mo = x => { dk.classList.toggle('mo', x); gom.classList.toggle('mo', x); gom.setAttribute('aria-expanded', x) }
  gom.onclick = () => mo(!dk.classList.contains('mo'))
  dk.addEventListener('click', e => { const b = e.target.closest('button'); if (b && b.id !== 'tieng' && b.id !== 'ngay') mo(false) })
  addEventListener('pointerdown', e => { if (dk.classList.contains('mo') && !dk.contains(e.target) && e.target !== gom) mo(false) }, true)
  for (const [i, p] of [['tu', 'T'], ['toan', 'C'], ['ngay', 'N'], ['gdgoc', 'V'], ['bdn', 'M'], ['nnhay', 'Cách'], ['nvong', 'Q'], ['xmlen', 'X'], ['xmcoi', 'H'], ['viec', 'E']]) $(i).dataset.phim = p
  addEventListener('keydown', e => {
    if (e.code === 'Escape') mo(false)
    if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName) || !B.classList.contains('choi') || B.classList.contains('dangmo') || B.classList.contains('sl')) return
    if (e.code === 'KeyM' && !B.classList.contains('toancanh')) $('bdl').classList.contains('co') ? $('bddong').click() : $('bdn').click()
    if (e.code === 'KeyC' && !B.classList.contains('toancanh') && !$('bdl').classList.contains('co')) $('toan').click()
  })
  $('lui').setAttribute('aria-label', 'Quay lại')

  // ----- nút xe: bấm nhanh là gọi, lên, xuống; giữ là đổi xe
  let hen = 0, daGiu = false, x0 = 0, y0 = 0
  const thoi = () => { window.clearTimeout(hen); hen = 0 }
  xe.addEventListener('pointerdown', e => { daGiu = false; x0 = e.clientX; y0 = e.clientY; thoi(); if (window.moChonXe) hen = window.setTimeout(() => { daGiu = true; window.moChonXe() }, 480) })
  xe.addEventListener('pointermove', e => { if (hen && Math.hypot(e.clientX - x0, e.clientY - y0) > 13) thoi() })
  for (const t of ['pointerup', 'pointercancel']) xe.addEventListener(t, thoi)
  xe.addEventListener('click', e => { if (daGiu) { daGiu = false; e.stopImmediatePropagation(); e.preventDefault() } }, true)
  VONG.push({ ma: 'doixe', ten: 'Đổi xe', nhom: 'khac', an: () => !window.moChonXe, lam: () => window.moChonXe?.(), hinh: (g, w) => {
    g.lineCap = g.lineJoin = 'round'; g.lineWidth = w * .07; g.strokeStyle = '#ffe3b0'
    for (const x of [.24, .76]) { g.beginPath(); g.arc(x * w, .7 * w, .13 * w, 0, 7); g.stroke() }
    g.beginPath(); for (const [i, [x, y]] of [[.37, .7], [.58, .7], [.7, .44], [.44, .44], [.32, .36], [.2, .36]].entries()) i ? g.lineTo(x * w, y * w) : g.moveTo(x * w, y * w)
    g.moveTo(.72 * w, .58 * w); g.lineTo(.62 * w, .22 * w); g.lineTo(.78 * w, .22 * w); g.stroke()
  } })
  // tên việc của nút xe hiện cạnh nút trong mấy lần đầu
  const nx = document.createElement('div'); nx.id = 'gdxe'; B.append(nx); let henX = 0
  const tenXe = () => {
    const t = xe.textContent; xe.setAttribute('aria-label', t); if (nx.textContent === t) return
    nx.textContent = t; const k = 'lang-gao-xe-' + t.length, n = +doc(k, 0); if (n >= 4 || !$('xm').classList.contains('co')) return
    ghi(k, n + 1); nx.classList.add('co'); window.clearTimeout(henX); henX = window.setTimeout(() => nx.classList.remove('co'), 3500)
  }
  new MutationObserver(tenXe).observe($('xm'), { childList: true, characterData: true, subtree: true, attributes: true, attributeFilter: ['class'] }); tenXe()

  // ----- hướng dẫn một dòng: mỗi loại chỉ hiện ba lần đầu
  const dem = (o, lop, kieu) => { const k = 'lang-gao-' + lop; let n = +doc(k, 0); if (n >= 3) B.classList.add(lop); return () => { n++; ghi(k, n); if (n > 3) B.classList.add(lop) } }
  const goi = dem($('goi'), 'hetgoi'), goi2 = dem($('goi2'), 'hetgoi2'), meo = dem($('meo'), 'hetmeo')
  $('goi2').addEventListener('animationstart', goi2); $('meo').addEventListener('animationstart', meo)
  let dangChoi = false
  new MutationObserver(() => { const x = B.classList.contains('choi'); if (x !== dangChoi) { dangChoi = x; if (x) goi(); else mo(false); thuc() } if (B.classList.contains('toancanh')) mo(false) }).observe(B, { attributes: true, attributeFilter: ['class'] })
  // tên nơi hiện khi vừa tới rồi tan
  let henT = 0; const ten = $('ten')
  const hienTen = () => { ten.classList.remove('cu'); window.clearTimeout(henT); henT = window.setTimeout(() => ten.classList.add('cu'), 6000) }
  new MutationObserver(hienTen).observe(ten, { childList: true, characterData: true, subtree: true })

  // ----- mờ khi rảnh, ẩn hết nút
  let kieu = +doc('lang-gao-hien-nut', 0), henM = 0, henA = 0
  const nho = document.createElement('div'); nho.id = 'gdnho'; B.append(nho)
  const nhac = x => { nho.textContent = x; nho.classList.add('co'); window.setTimeout(() => nho.classList.remove('co'), 2600) }
  const thuc = () => { B.classList.remove('mornut'); window.clearTimeout(henM); if (kieu === 0) henM = window.setTimeout(() => B.classList.add('mornut'), 4500) }
  const hienNut = () => { B.classList.add('hiennut'); window.clearTimeout(henA); henA = window.setTimeout(() => dk.classList.contains('mo') ? hienNut() : B.classList.remove('hiennut'), 6000) }
  const datKieu = () => { B.classList.toggle('annut', kieu === 2); thuc() }
  let cham = 0, cx = 0, cy = 0, luc = 0
  addEventListener('pointerdown', e => { thuc(); luc = e.timeStamp; if (kieu === 2 && B.classList.contains('hiennut')) hienNut() }, true)
  addEventListener('pointerup', e => {
    if (kieu !== 2 || e.target.tagName !== 'CANVAS' || e.timeStamp - luc > 260) { cham = 0; return }
    if (e.timeStamp - cham < 340 && Math.hypot(e.clientX - cx, e.clientY - cy) < 44) { cham = 0; hienNut() } else { cham = e.timeStamp; cx = e.clientX; cy = e.clientY }
  }, true)
  addEventListener('keydown', thuc, true); addEventListener('mousemove', e => { if (e.movementX || e.movementY) thuc() })

  // ----- cài đặt
  let co = +doc('lang-gao-co-nut', 1), trai = +doc('lang-gao-tay-trai', 0)
  const datCo = () => { B.classList.toggle('co0', co === 0); B.classList.toggle('co2', co === 2); B.classList.toggle('traitay', !!trai) }
  datCo(); datKieu()
  const i = CAI_DAT.findIndex(m => m.mo)
  CAI_DAT.splice(i < 0 ? CAI_DAT.length : i, 0,
    { ma: 'conut', ten: 'Cỡ nút', luaChon: ['Nhỏ', 'Vừa', 'To'], lay: () => co, dat: x => { co = x; ghi('lang-gao-co-nut', x); datCo() } },
    { ma: 'taythuan', ten: 'Tay thuận', luaChon: ['Phải', 'Trái'], lay: () => trai, dat: x => { trai = x; ghi('lang-gao-tay-trai', x); datCo() } },
    { ma: 'hiennut', ten: 'Nút khi không chạm', luaChon: ['Mờ đi', 'Luôn rõ', 'Ẩn hết'], lay: () => kieu, dat: x => { kieu = x; ghi('lang-gao-hien-nut', x); datKieu(); if (x === 2) nhac('Chạm hai lần để hiện nút') } })
  return { moGom: mo, thuc }
}
