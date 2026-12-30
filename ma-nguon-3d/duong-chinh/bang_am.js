// Bảng cấu hình âm thanh: năm thanh trượt, chọn bản nhạc (nghe thử được), bộ tiếng nền, kiểu tiếng nói. Mở từ CAI_DAT.
import { CAI_DAT } from './dang_ky.js'
import { CH, datCH } from './cau_hinh_am.js'
import { DANHSACH } from './nhac.js'
import { ngheThu } from './am.js'
import { BO, layLoa, layKenh, buocChan } from './tieng_chung.js'
import { coGiongMay, kieuNoi, noiTieng, dungNoi } from './giong_noi.js'
import { cuon } from './cuon.js'

const KENH = [['tong', 'Tổng'], ['nhac', 'Nhạc'], ['nen', 'Tiếng nền làng'], ['noi', 'Tiếng nói'], ['hieu', 'Hiệu ứng']]
const BO_NEN = [['theo', 'Theo nơi'], ['lang', 'Làng quê'], ['cho', 'Chợ Tết'], ['dem30', 'Đêm ba mươi'], ['yen', 'Yên tĩnh']]
let o = null, thu = '', ve = () => {}

// tạo nhanh một phần tử
const the = (ten, lop, chu) => { const e = document.createElement(ten); if (lop) e.className = lop; if (chu !== undefined) e.textContent = chu; return e }

// Thanh trượt tự làm: chạy đúng cả khi khung game bị xoay 90 độ, và dùng được bằng phím mũi tên
const thanhTruot = (ma, ten) => {
  const h = the('div', 'hang'), n = the('span', 'nhan', ten), t = the('div', 'truot'), d = the('i'), so = the('b')
  t.tabIndex = 0; t.setAttribute('role', 'slider'); t.setAttribute('aria-label', ten); t.setAttribute('aria-valuemin', 0); t.setAttribute('aria-valuemax', 100)
  t.append(d); h.append(n, t, so)
  const hien = () => { const v = Math.round(CH[ma] * 100); t.style.setProperty('--f', CH[ma]); so.textContent = v; t.setAttribute('aria-valuenow', v) }
  const dat = x => { datCH(ma, Math.max(0, Math.min(1, Math.round(x * 20) / 20))); hien() }
  let giu = null
  const tinh = e => { const r = t.getBoundingClientRect(); dat((e.clientX - r.left - 12) / (r.width - 24)) }
  t.addEventListener('pointerdown', e => { giu = e.pointerId; try { t.setPointerCapture(giu) } catch (z) { /* trình duyệt cũ */ } tinh(e); e.stopPropagation() })
  t.addEventListener('pointermove', e => { if (e.pointerId === giu) tinh(e) })
  // thả tay thì kêu một tiếng của đúng kênh để người chơi ướm
  const tha = e => { if (e.pointerId !== giu) return; giu = null; uom(ma) }
  t.addEventListener('pointerup', tha); t.addEventListener('pointercancel', tha)
  t.addEventListener('keydown', e => { const k = { ArrowLeft: -.05, ArrowDown: -.05, ArrowRight: .05, ArrowUp: .05 }[e.key]; if (k) { dat(CH[ma] + k); e.preventDefault(); e.stopPropagation() } })
  h.hien = hien
  return h
}
// tiếng ướm cho từng kênh
const uom = ma => {
  const l = layLoa()
  if (!l) return
  if (ma === 'noi') noiTieng('Bà hàng xóm', 'Vào đây uống chén nước đã cháu.')
  else if (ma === 'nen') BO(l.ac).no('chim2', l.ac.currentTime, .12, layKenh(l.ac, l.ra).nen)
  else if (ma === 'hieu' || ma === 'tong') { buocChan('gach', 1.3); window.setTimeout(() => buocChan('gach', 1.3), 320) }
}

// Một nhóm nút chọn một
const nhomNut = (ds, lay, dat) => {
  const h = the('div', 'nut'), N = ds.map(([ma, ten]) => { const b = the('button', '', ten); b.onclick = () => { dat(ma); ve() }; h.append(b); return [ma, b] })
  h.hien = () => { for (const [ma, b] of N) { const x = lay() === ma; b.classList.toggle('chon', x); b.setAttribute('aria-pressed', x) } }
  h.N = N
  return h
}

const KIEU_CSS = `#bam{position:fixed;inset:0;display:none;z-index:9;background:#0b0705a8;font-family:"Noto Sans",system-ui,sans-serif}#bam.co{display:grid;place-items:center}
#bam .to{display:flex;flex-direction:column;width:min(760px,calc(100% - var(--t) - var(--p)));max-height:calc(100% - 16px);background:#2f140d;border:2px solid var(--vien);border-radius:18px;overflow:hidden}
#bam header{display:flex;align-items:center;padding:6px 8px 6px 18px;border-bottom:1px solid #ffffff1f}#bam h2{flex:1;margin:0;font:600 19px "Noto Serif",Georgia,serif;color:#ffe3b0}
#bam .than{display:grid;grid-template-columns:1fr 1fr;gap:0 4px;min-height:0;flex:1}#bam .cot{min-width:0;overflow:hidden auto;padding:10px 16px 14px}
#bam h3{margin:12px 0 6px;font:600 14px "Noto Sans",system-ui,sans-serif;color:#d9c39a}#bam h3:first-child{margin-top:2px}
#bam button{font:600 14px "Noto Sans",system-ui,sans-serif;color:#fff4dc;background:var(--then);border:1px solid #e0b26466;border-radius:20px;min-height:40px;white-space:nowrap;padding:0 12px;cursor:pointer;touch-action:manipulation}#bam button.chon{background:linear-gradient(#d23a2a,#9c1d16);border-color:#ffd98a}#bam button:disabled{opacity:.42;cursor:default}
#bam .dong{min-height:44px;background:none;border-color:transparent}#bam .nut{display:flex;flex-wrap:wrap;gap:7px}
#bam .hang{display:flex;align-items:center;gap:10px;min-height:40px;font-size:14px}#bam .nhan{width:106px;flex:none}#bam .hang b{width:28px;text-align:right;font-weight:600;font-variant-numeric:tabular-nums;color:#d9c39a}
#bam .truot{position:relative;flex:1;height:40px;touch-action:none;cursor:pointer}#bam .truot::before{content:"";position:absolute;left:0;right:0;top:17px;height:6px;border-radius:3px;background:linear-gradient(90deg,#d9a24a,#d9a24a) 0/calc(12px + (100% - 24px)*var(--f,0)) 100% no-repeat,#ffffff26}#bam .truot i{position:absolute;top:8px;left:calc((100% - 24px)*var(--f,0));width:24px;height:24px;border-radius:50%;background:#ffe3b0;box-shadow:0 1px 4px #0008}#bam .truot:focus-visible{outline:2px solid #ffd98a;outline-offset:-4px;border-radius:8px}
#bam .ban{display:grid;grid-template-columns:minmax(0,1fr);gap:0;margin-top:7px;border:1px solid #e0b26444;border-radius:12px;overflow:hidden}#bam .ban>div{display:flex;align-items:stretch}#bam .ban>div+div{border-top:1px solid #ffffff14}#bam .ban button{border:0;border-radius:0;background:none}#bam .ban .t{flex:1;min-width:0;min-height:44px;display:flex;align-items:baseline;gap:8px;text-align:left;padding:10px 12px}#bam .ban .t span{font-weight:400;font-size:13px;color:#ffffff99;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#bam .ban .chon{background:#9c1d16}#bam .ban .chon span{color:#ffe0d2}#bam .ban .n{flex:none;width:96px;padding:0 8px;color:#ffd98a;border-left:1px solid #ffffff14}#bam .ban .n.keu{background:#ffd98a;color:#2a1405}
#bam p{margin:6px 0 0;font-size:13px;color:#ffffffa6}@media(max-width:620px){#bam .than{grid-template-columns:1fr;overflow:hidden auto}#bam .cot{overflow:visible}}`

const dung = () => {
  const s = the('style'); s.textContent = KIEU_CSS; document.head.append(s)
  o = the('div'); o.id = 'bam'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-label', 'Âm thanh')
  const to = the('div', 'to'), dau = the('header'), than = the('div', 'than'), trai = the('div', 'cot'), phai = the('div', 'cot'), dong = the('button', 'dong', 'Đóng')
  dau.append(the('h2', '', 'Âm thanh'), dong); dong.onclick = dongBangAm
  const V = []
  const truot = KENH.map(([ma, ten]) => { const h = thanhTruot(ma, ten); V.push(h); return h })
  const nen = nhomNut(BO_NEN, () => CH.boNen, m => datCH('boNen', m)); V.push(nen)
  const noi = nhomNut([['may', 'Giọng máy'], ['gia', 'Tiếng giả'], ['tat', 'Tắt']], kieuNoi, m => { datCH('giong', m); if (m !== 'tat') uom('noi') }); V.push(noi)
  const ghi = the('p'), dan = nhomNut([[true, 'Có'], [false, 'Không']], () => CH.dan, m => datCH('dan', m)), hDan = the('h3', '', 'Đọc cả lời dẫn'); V.push(dan)
  trai.append(the('h3', '', 'Âm lượng'), ...truot, the('h3', '', 'Tiếng nền'), nen, the('h3', '', 'Tiếng người nói'), noi, ghi, hDan, dan)

  // nhạc: ba cách chơi rồi tới từng bản, bấm tên để chọn, bấm Nghe thử để nghe ngay
  const cach = nhomNut([['theo', 'Theo nơi'], ['xoay', 'Xoay vòng'], ['tat', 'Tắt nhạc']], () => CH.ban, m => { thuBan(''); datCH('ban', m) }); V.push(cach)
  const ban = the('div', 'ban')
  const N = DANHSACH.map(({ ma, ten, mota }) => {
    const h = the('div'), t = the('button', 't', ten), n = the('button', 'n', 'Nghe thử')
    t.append(the('span', '', mota)); t.onclick = () => { if (thu && thu !== ma) thuBan(''); datCH('ban', ma); ve() }; n.onclick = () => { thuBan(thu === ma ? '' : ma); ve() }
    h.append(t, n); ban.append(h)
    return [ma, t, n]
  })
  phai.append(the('h3', '', 'Nhạc'), cach, ban)
  than.append(trai, phai); to.append(dau, than); o.append(to); document.body.append(o)
  o.addEventListener('pointerdown', e => { if (e.target === o) dongBangAm() }); o.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Escape') dongBangAm() })
  for (const c of [trai, phai, than]) cuon(c)
  ve = () => {
    for (const x of V) x.hien()
    const may = coGiongMay()
    noi.N[0][1].disabled = !may; ghi.textContent = may ? '' : 'Máy này chưa cài giọng đọc tiếng Việt.'; ghi.style.display = may ? 'none' : ''
    hDan.style.display = dan.style.display = kieuNoi() === 'may' ? '' : 'none'
    for (const [ma, t, n] of N) { const x = CH.ban === ma; t.classList.toggle('chon', x); t.setAttribute('aria-pressed', x); n.classList.toggle('keu', thu === ma); n.textContent = thu === ma ? 'Dừng' : 'Nghe thử' }
  }
}
// ở màn đầu khung đang đóng tiếng, nên mở tạm ba kênh nhạc, nền, nói trong lúc ướm
const moTam = x => { const l = layLoa(); if (!l || document.body.classList.contains('choi')) return; const K = layKenh(l.ac, l.ra); if (K.cong) K.cong.gain.setTargetAtTime(x ? .9 : 0, l.ac.currentTime, .1) }
const thuBan = ma => { thu = ma; ngheThu(ma || null); if (ma) moTam(true) }

// Mở bảng âm thanh
export const moBangAm = () => { if (!o) dung(); o.classList.add('co'); ve(); moTam(true); window.setTimeout(ve, 600) }
// Đóng bảng, thôi nghe thử
export const dongBangAm = () => { if (!o) return; o.classList.remove('co'); thuBan(''); dungNoi(); moTam(false) }

CAI_DAT.push({ ma: 'am', ten: 'Âm thanh', mo: moBangAm })
