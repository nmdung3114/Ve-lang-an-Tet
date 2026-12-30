// Tiếng người nói: ưu tiên giọng đọc tiếng Việt cài sẵn trong máy, không có thì dùng tiếng giả tự tổng hợp.
// Chỉ dùng giọng có localService (đọc ngay trên máy); giọng cần mạng bị bỏ qua để lời thoại không gửi đi đâu.
import { BAN_NU, BAN_NAM } from './ban_be.js'
import { taoDoc, SRG } from './giong_gia.js'
import { CH, bienKenh, ngheCH } from './cau_hinh_am.js'

let layLoa = () => null, layAm = () => null, layNoi = l => l.ra
// tieng_chung nối vào: loa() trả {ac, ra} hoặc null khi tắt tiếng; am() là nhạc nền; noi(l) là kênh tiếng nói
export const noiVaoLoa = o => { layLoa = o.loa || layLoa; layAm = o.am || layAm; layNoi = o.noi || layNoi }

const MAY = typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance === 'function' ? window.speechSynthesis : null
let hong = 0, luot = 0, dang = null, acCuoi = null

// ===== người nói =====
const bam = ten => { let h = 7; for (const c of ten) h = (h * 31 + c.charCodeAt(0)) % 997; return h }
// Tên đứng riêng của các nhân vật nữ trong game
const TEN_NU = /(^|\s)(Linh|Hương|Lan|Mai|Thảo|Hoa|Na|Bống|Hà|Tuất|Nhàn|Nụ|Đào|Cúc|Hằng|Ngân|Thu|Yến|Trang|Vân)(\s|$)/
const TRE = /^(Bọn trẻ|Bọn|Tí|Na$|Na\s|Bống|Bé|Cu |Em |Lũ|Mấy đứa|Hai em|Trẻ|Cháu)/
const GIA_NU = /^(Bà|Cụ bà|Vãi|Cụ Nhàn)/, GIA_NAM = /^(Ông|Cụ|Sư ông|Sư|Thầy)/
const LON_NU = /^(Mẹ|Cô|Chị|Mợ|Dì|Thím|Bên nữ)/, LON_NAM = /^(Bố|Anh|Chú|Bác|Cậu|Dượng|Bên nam)/

// Suy ra giới, lứa tuổi từ tên; nơi gọi biết rõ hơn thì truyền {nu, tuoi}. tuoi: số tuổi hoặc 'tre' | 'lon' | 'gia'
export const xemNguoi = (ten, o = {}) => {
  const h = bam(ten || 'dan')
  let nu, tuoi
  if (TRE.test(ten)) { tuoi = 'tre'; nu = TEN_NU.test(ten) || h % 2 === 0 }
  else if (GIA_NU.test(ten)) { tuoi = 'gia'; nu = true }
  else if (GIA_NAM.test(ten)) { tuoi = 'gia'; nu = false }
  else { tuoi = 'lon'; nu = LON_NU.test(ten) || !LON_NAM.test(ten) && TEN_NU.test(ten) }
  // bốn người bạn: giới tính khai ở ban_be.js
  if (BAN_NU.includes(ten)) nu = true
  else if (BAN_NAM.includes(ten)) nu = false
  if (o.nu !== undefined) nu = !!o.nu
  if (typeof o.tuoi === 'number') tuoi = o.tuoi < 14 ? 'tre' : o.tuoi > 58 ? 'gia' : 'lon'
  else if (o.tuoi) tuoi = o.tuoi
  // lech, lech2: -1..1, cố định theo tên
  return { nu, tuoi, lech: h / 498.5 - 1, lech2: ((h * 37) % 997) / 498.5 - 1, h }
}

// ===== giọng của máy =====
let GIONG = []
// Đoán giới của giọng qua tên máy đặt; tên ghi rõ nam, nữ thì theo đó
const NAM = /(?:^|[^\p{L}])(nam|male|minh|an|dũng|dung|quân|quan)(?!\p{L})/iu, NU = /female|(?:^|[^\p{L}])(nữ|nu|linh|mai|hoai|hoài|my|lan|vic|vie|gft)(?!\p{L})/iu, RO_NAM = /(?:^|[^\p{L}])(nam|male)(?!\p{L})/iu
const napGiong = () => {
  if (!MAY) return GIONG
  let ds = []
  try { ds = MAY.getVoices() || [] } catch (e) { /* có máy chặn hẳn */ }
  GIONG = ds.filter(v => /^vi([-_]|$)/i.test(v.lang) && v.localService !== false)
  return GIONG
}
if (MAY) {
  napGiong()
  // nhiều máy nạp giọng muộn
  if (MAY.addEventListener) MAY.addEventListener('voiceschanged', napGiong)
  else MAY.onvoiceschanged = napGiong
  for (const ms of [400, 1500, 4000]) window.setTimeout(napGiong, ms)
}
// Máy đọc được tiếng Việt mà không cần mạng không
export const coGiongMay = () => !!MAY && hong < 3 && (GIONG.length || napGiong().length) > 0
// Kiểu đang dùng thật: 'may' | 'gia' | 'tat'
export const kieuNoi = () => CH.giong === 'tat' ? 'tat' : CH.giong !== 'gia' && coGiongMay() ? 'may' : 'gia'

// iPhone chỉ cho đọc sau khi đã gọi một lần trong cú chạm, nên chạm đầu tiên đọc một câu trống không tiếng
let daMo = false
const moKhoa = () => {
  if (daMo || !MAY || CH.giong === 'tat' || CH.giong === 'gia') return
  daMo = true
  try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; u.lang = 'vi-VN'; MAY.speak(u) } catch (e) { daMo = false }
}
if (typeof document !== 'undefined') {
  for (const t of ['touchend', 'click', 'keydown']) addEventListener(t, moKhoa, true)
  document.addEventListener('visibilitychange', () => document.hidden && dungNoi())
}

// Chọn giọng theo giới; máy có một giọng thì đổi cao độ để phân biệt
const chonGiong = n => {
  const nam = GIONG.filter(v => RO_NAM.test(v.name) || NAM.test(v.name) && !NU.test(v.name)), nu = GIONG.filter(v => NU.test(v.name) && !nam.includes(v))
  const dung = n.nu || n.tuoi === 'tre' ? nu : nam
  if (dung.length) return [dung[n.h % dung.length], true]
  // không rõ giới của giọng: iPhone chỉ có một giọng nữ
  return [GIONG[GIONG.length > 1 ? n.h % GIONG.length : 0], false]
}
// Cao độ, tốc độ ổn định cho từng người
const chinhMay = n => {
  const [v, khop] = chonGiong(n)
  let cao = n.tuoi === 'tre' ? 1.55 : n.nu ? (n.tuoi === 'gia' ? .86 : 1.06) : khop ? (n.tuoi === 'gia' ? .84 : 1) : n.tuoi === 'gia' ? .52 : .66
  let toc = n.tuoi === 'gia' ? .86 : n.tuoi === 'tre' ? 1.08 : 1
  cao += .09 * n.lech; toc += .06 * n.lech2
  return { v, cao: Math.max(.1, Math.min(2, cao)), toc }
}
export const chinhGia = n => {
  const g = n.tuoi === 'tre' ? { f0: 292, k: 1.3, toc: 1.06, khan: .1 }
    : n.nu ? n.tuoi === 'gia' ? { f0: 184, k: 1.12, toc: .9, khan: .4 } : { f0: 212, k: 1.15, toc: 1.02, khan: .14 }
      : n.tuoi === 'gia' ? { f0: 106, k: .98, toc: .88, khan: .42 } : { f0: 122, k: 1, toc: 1, khan: .14 }
  return { f0: g.f0 * (1 + .11 * n.lech), k: g.k * (1 + .035 * n.lech2), toc: g.toc * (1 + .05 * n.lech2), khan: g.khan }
}

// ===== phát =====
// Đợi máy đọc trả lời rồi mới biết hỏng hay không
const docMay = (n, chu, ma, thay) => {
  const c = chinhMay(n), u = new SpeechSynthesisUtterance(chu.replace(/[“”"«»()]/g, ' ').replace(/…|\.{3,}/g, ', ').replace(/\s+/g, ' ').trim())
  u.voice = c.v; u.lang = c.v.lang.replace('_', '-'); u.pitch = c.cao; u.rate = c.toc
  u.volume = Math.max(0, Math.min(1, Math.min(1.2, bienKenh('noi')) * bienKenh('tong')))
  const uoc = .5 + chu.length * .068 / c.toc, d = dang = { ma, u, may: true, uoc }
  let bat = false, xong = false
  const nhuong = s => { const a = layAm(); if (a && a.nhuong) a.nhuong(s, .32) }
  const het = loi => {
    if (xong) return
    xong = true; window.clearTimeout(d.hen)
    if (dang === d) dang = null
    if (loi && ma === luot) { hong++; thay() } else if (ma === luot) nhuong(0)
    // iPhone có thể ngắt WebAudio khi máy đọc, đọc xong thì bật lại
    if (acCuoi && acCuoi.state === 'interrupted' && !document.hidden) acCuoi.resume().catch(() => {})
  }
  u.onstart = () => { bat = true; hong = 0; nhuong(uoc + 1.5) }
  u.onend = () => het(false)
  u.onerror = e => het(!/interrupted|canceled/.test(e.error || ''))
  d.hen = window.setTimeout(() => { if (!bat) { try { MAY.cancel() } catch (e) { /* bỏ qua */ } het(true) } }, 2600)
  nhuong(uoc)
  const noi = () => { if (ma !== luot) return; try { MAY.resume(); MAY.speak(u) } catch (e) { het(true) } }
  // vừa cắt câu trước thì vài trình duyệt nuốt câu sau, nên nhường một nhịp
  if (MAY.speaking || MAY.pending) { MAY.cancel(); window.setTimeout(noi, 70) } else noi()
  return uoc
}

// Phát tiếng giả: tính dần từng ít một để không giật hình, xong thì mới kêu
const docGia = (n, chu, ma, dong) => {
  const l = layLoa()
  if (!l) return 0
  const d = taoDoc(chu, chinhGia(n), n.h), b2 = dong ? taoDoc(chu, chinhGia(xemNguoi(n.ten + ' hai', { nu: !n.nu, tuoi: n.tuoi })), n.h + 5) : null
  if (!d) return 0
  const s = dang = { ma, may: false, uoc: d.dai }, a = layAm()
  if (a && a.nhuong) a.nhuong(d.dai + .2, .45)
  const lam = () => {
    if (ma !== luot) return
    if (!d.lam(4) || b2 && !b2.lam(4)) { window.setTimeout(lam, 0); return }
    const { ac } = l, z = d.z
    if (b2) for (let i = 0; i < z.length - 900 && i < b2.z.length; i++) z[i + 900] = z[i + 900] * .75 + b2.z[i] * .5
    const b = ac.createBuffer(1, z.length, SRG), o = ac.createBufferSource(), v = ac.createGain()
    b.copyToChannel(z, 0); o.buffer = b; v.gain.value = .62
    o.connect(v).connect(layNoi(l)); o.onended = () => { v.disconnect(); if (dang === s) dang = null }
    o.start(); s.g = v; s.o = o; s.ac = ac
  }
  lam()
  return d.dai
}

// Câu nói vọng từ xa (rao chợ, loa phường): phát thẳng vào l.ra bằng tiếng giả, không cắt lời thoại
export const phatXa = (l, ten, chu, to = 1, o = {}) => {
  const d = taoDoc(chu, { ...chinhGia(xemNguoi(ten, o)), ...o.giong }, Math.random() * 900 | 0)
  if (!d) return 0
  const lam = () => {
    if (!d.lam(3)) { window.setTimeout(lam, 0); return }
    const b = l.ac.createBuffer(1, d.z.length, SRG), s = l.ac.createBufferSource(), v = l.ac.createGain()
    b.copyToChannel(d.z, 0); s.buffer = b; v.gain.value = to; s.connect(v).connect(l.ra); s.onended = () => v.disconnect(); s.start()
  }
  lam()
  return d.dai
}

// Nói một câu bằng giọng của nhân vật; trả về số giây ước chừng. o: {nu, tuoi, dong: nhiều người cùng nói}
export const noiTieng = (ten, chu, o = {}) => {
  dungNoi()
  const kieu = kieuNoi(), l = layLoa()
  if (!chu || kieu === 'tat' || !l) return 0
  acCuoi = l.ac
  const n = { ...xemNguoi(ten, o), ten: ten || '' }, ma = luot
  return kieu === 'may' ? docMay(n, chu, ma, () => docGia(n, chu, ma, o.dong)) : docGia(n, chu, ma, o.dong)
}

// Dừng câu đang nói
export const dungNoi = () => {
  luot++
  const d = dang
  dang = null
  if (!d) return
  const a = layAm(); if (a && a.nhuong) a.nhuong(0)
  if (d.may) { window.clearTimeout(d.hen); try { MAY.cancel() } catch (e) { /* bỏ qua */ } }
  else if (d.g) { d.g.gain.setTargetAtTime(0, d.ac.currentTime, .02); try { d.o.stop(d.ac.currentTime + .15) } catch (e) { /* đã dừng */ } }
}
export const dangNoi = () => !!dang

// Tắt tiếng nói hoặc đổi kiểu giữa chừng thì cắt câu đang đọc
ngheCH(ma => { if (ma === 'giong' || (ma === 'noi' || ma === 'tong') && !CH[ma]) dungNoi() })
