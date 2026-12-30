// Âm thanh nền: bộ tiếng nền của làng (gió, nước, chim, gà, chó, loa phường, xe qua, chợ, dế, pháo xa) và người chọn khúc nhạc.
// Tự tổng hợp hết, không dùng bản ghi nào.
import { BO, layKenh, CONG, themMau } from './tieng_chung.js'
import { phatXa, dangNoi } from './giong_noi.js'
import { taoBan, DANHSACH } from './nhac.js'
import { CH } from './cau_hinh_am.js'
import { MOI_KHUNG } from './dang_ky.js'
const { reo, xi, keu, R } = CONG

// ===== tiếng mới của làng =====
const sua = (z, t, f, a) => { keu(z, t, .13, f * 1.35, f * .8, a, .7); keu(z, t + .01, .11, f * 2.9, f * 1.8, a * .5, .4); xi(z, t, .03, 900, .8, a * .6, .006) }
themMau({
  cho1: [1.7, z => { sua(z, 0, 390, .8); sua(z, .26, 410, .9); sua(z, .95, 380, .7); sua(z, 1.2, 395, .8) }],
  cho2: [1.5, z => { sua(z, 0, 560, .7); sua(z, .17, 590, .8); sua(z, .34, 570, .7); sua(z, .86, 600, .8); sua(z, 1.05, 560, .6) }],
  se: [1.6, z => { for (let i = 0; i < 17; i++) { const t = i * .085 + .03 * Math.random(), f = 3600 + 1500 * Math.random(); keu(z, t, .045 + .03 * Math.random(), f, f * (.75 + .4 * Math.random()), .3 + .4 * Math.random()) } }],
  choe: [2.4, z => { let t = 0; for (const [f0, f1, d] of [[2100, 2500, .14], [2900, 2500, .12], [2300, 2300, .2], [3100, 2700, .1], [2700, 3200, .1], [2400, 1950, .3], [2800, 3300, .09], [3100, 2500, .26]]) { keu(z, t, d, f0, f1, .6, .06); t += d + .05 + .05 * Math.random() } }],
  vo: [5, z => { for (let i = 0; i < 9; i++) { const t = i * .53 + .2 * Math.random(); xi(z, t, .09, 420 + 260 * Math.random(), .7, .7, .06); for (let j = 0; j < 4; j++) keu(z, t + .05 + .3 * Math.random(), .05, 380 + 420 * Math.random(), 700 + 700 * Math.random(), .12) } }],
  thot: [1.9, z => { for (let i = 0; i < 8; i++) { const t = i * .215 + .012 * R(); reo(z, t, 270, .7, .03); reo(z, t, 610, .5, .018); xi(z, t, .008, 1500, .8, .5) } }],
  keng: [.9, z => { for (const t of [0, .13, .34, .47]) for (const f of [2620, 3910, 5300]) reo(z, t, f, .3, .09) }],
  // xe số nhỏ nổ đều: chuỗi xung qua ống pô, lặp một giây
  may: [1, z => { for (let i = 0; i < 48; i++) { const t = i / 48, a = i % 2 ? .75 : 1; reo(z, t, 96, a * .38, .011, .05); reo(z, t, 235, a * .6, .008, .04); reo(z, t, 520, a * .45, .005, .03); xi(z, t, .003, 1500, .7, .22) } }],
  xa: [3, z => { reo(z, 0, 47, .9, .22); reo(z, .02, 71, .6, .16); xi(z, 0, .22, 150, .7, .8, .02); xi(z, .35, .5, 110, .7, .3, .2) }],
  phuong: [2.2, z => { [659, 523, 784].forEach((f, i) => { for (const [h, a, d] of [[1, .7, .3], [2, .25, .2], [3, .12, .12]]) reo(z, i * .42, f * h, a, d) }) }],
})

const RAO = ['Ai mua lá dong nào!', 'Đào đây, quất đây!', 'Mứt gừng, mứt dừa đi!', 'Hoa tươi đây, mời bà con!', 'Cá chép tươi đây bác ơi!', 'Bánh kẹo Tết đây!']
const LOA_PHUONG = ['A lô, a lô. Chúc bà con năm mới mạnh khoẻ, vạn sự như ý.', 'A lô. Mời bà con ra sân chung xem văn nghệ tối nay.']
// Mỗi nơi, mỗi lúc một danh sách bản; chơi hết một lượt thì sang bản kế
const THEO = {
  lang: ['lang', 'khoibep', 'khaixuan'], cho: ['cho', 'chosom', 'hoisong'], dem: ['dem', 'khoibep', 'aoi'], xuan: ['giaothua', 'xuan', 'khaixuan'],
  chua: ['chua', 'huongtram'], nghiatrang: ['huongtram'], quan: ['quan', 'quannuoc', 'muaxuan'], hoi: ['hoi'], hoilang: ['hoi', 'tronghoi', 'hoisong'],
}
const LUOT = {}
let VT = { s: 0, d: 0 }, buocThu = null, iXoay = Math.floor(Date.now() / 6e5) % DANHSACH.length
MOI_KHUNG.push((dt, c) => { VT = c })
// Vùng nghĩa trang liệt sĩ, bên phải đường Chợ Gạo
export const trongNghiaTrang = (s, d) => s >= 1300 && s <= 1420 && d > 5

// Mã bản cho một chỗ, theo lựa chọn của người chơi; '' là lặng
export const khucO = cho => {
  if (!cho || CH.ban === 'tat') return ''
  if (cho === 'hoi') return 'hoi' // đám rước luôn có trống chiêng của nó
  if (CH.ban === 'xoay') return DANHSACH[iXoay % DANHSACH.length].ma
  if (CH.ban !== 'theo' && DANHSACH.some(x => x.ma === CH.ban)) return CH.ban
  const L = THEO[cho] || [cho]
  return L[(LUOT[cho] || 0) % L.length]
}
// Chơi hết một lượt thì chuyển sang bản kế trong danh sách
const sangBan = cho => { if (CH.ban === 'xoay') iXoay++; else LUOT[cho] = (LUOT[cho] || 0) + 1 }
// Nghe thử ngay một bản trong bảng cài đặt; null là thôi
export const ngheThu = ma => { buocThu = ma }

const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), chonMot = a => a[Math.random() * a.length | 0]
export const taoAm = (ac, ra) => {
  const K = BO(ac), kenh = layKenh(ac, ra), nhacRa = ac.createGain(), nenRa = ac.createGain()
  nhacRa.connect(kenh.nhac); nenRa.connect(kenh.nen)
  K.xep(['cho1', 'se', 'choe', 'vo', 'cho2', 'may', 'thot', 'keng', 'xa', 'phuong', 'b_dat1', 'b_dat2', 'b_tre1', 'b_tre2', 'b_go1', 'b_go2', 'b_nuoc1', 'b_nuoc2'])

  // tiếng nền lặp: chỉ có nút khi đang kêu, im thì gỡ hẳn
  const vong = (lay, o = {}) => {
    let s = null, g = null, im = 0
    return (v, t) => {
      if (v > .0005) {
        im = 0
        if (!s) {
          const b = lay()
          if (!b) return
          s = ac.createBufferSource(); s.buffer = b; s.loop = true; if (o.r) s.playbackRate.value = o.r
          g = ac.createGain(); g.gain.value = 0
          if (o.f) { const l = ac.createBiquadFilter(); l.type = o.k || 'bandpass'; l.frequency.value = o.f; l.Q.value = o.q || .7; s.connect(l).connect(g) } else s.connect(g)
          g.connect(nenRa); s.start(t, Math.random() * b.duration)
        }
        g.gain.setTargetAtTime(v, t, .5)
      } else if (s) {
        g.gain.setTargetAtTime(0, t, .35)
        if (++im > 12) { const x = s, y = g; s = null; im = 0; try { x.stop() } catch (e) { /* đã dừng */ } y.disconnect() }
      }
    }
  }
  const xao = () => K.lay('xao'), neuCo = ten => () => K.co(ten) ? K.lay(ten) : null
  const gio = vong(xao, { f: 480, q: .5 }), la = vong(xao, { f: 2600, q: .5, r: .9 }), nuoc = vong(xao, { f: 760, q: .8, r: .8 }), vo = vong(neuCo('vo')), de = vong(neuCo('de')), dam = vong(() => K.dam()), dam2 = vong(xao, { f: 950, q: .6 }), lua = vong(neuCo('lua'))

  // tiếng lẻ vào kênh nền, chỉ kêu khi đã tính xong mẫu
  const le = (ten, t, v, r, o) => { if (K.co(ten)) K.no(ten, t, v, nenRa, r, o) }
  const no = (ten, t, v, r, o) => K.no(ten, t, v, ra, r, o)
  const lech = () => Math.random() * 1.4 - .7
  // hẹn giờ cho tiếng lẻ: tới giờ thì gọi f rồi hẹn lại
  const HEN = {}
  const hen = (ma, t, a, b, f, dau = a * .4) => { if (!HEN[ma]) HEN[ma] = t + dau + Math.random() * b * .5; else if (HEN[ma] < t) { HEN[ma] = t + a + Math.random() * b; f(t + .05) } }

  // xe máy chạy qua: to dần rồi xa dần, cao độ tụt khi vượt qua mặt
  const xeQua = t => {
    if (!K.co('may')) return
    const s = ac.createBufferSource(), l = ac.createBiquadFilter(), g = ac.createGain(), d = 3.4 + Math.random() * 2, r = .85 + .4 * Math.random(), h = Math.random() < .5 ? 1 : -1, to = .1 + .07 * Math.random()
    s.buffer = K.lay('may'); s.loop = true; l.type = 'lowpass'
    const n = 24, V = new Float32Array(n), F = new Float32Array(n), P = new Float32Array(n), C = new Float32Array(n)
    for (let i = 0; i < n; i++) { const x = (i / (n - 1) - .5) * 2 * 6, k = 1 / Math.sqrt(1 + x * x); V[i] = to * k ** 1.25 * Math.sin(Math.PI * i / (n - 1)) ** .4; F[i] = 420 + 3200 * k; P[i] = h * x * k * .85; C[i] = r * (1 - .055 * x * k) }
    V[0] = V[n - 1] = 0
    g.gain.setValueCurveAtTime(V, t, d); l.frequency.setValueCurveAtTime(F, t, d); s.playbackRate.setValueCurveAtTime(C, t, d)
    let x = s.connect(l).connect(g)
    if (ac.createStereoPanner) { const p = ac.createStereoPanner(); p.pan.setValueCurveAtTime(P, t, d); x = x.connect(p) }
    x.connect(nenRa); s.onended = () => x.disconnect(); s.start(t, Math.random()); s.stop(t + d + .05)
  }
  // loa phường: ba tiếng chuông báo rồi giọng đọc qua loa nén, vọng hai nhịp
  let loaNen = null
  const loaPhuong = t => {
    if (!K.co('phuong') || dangNoi()) return
    if (!loaNen) {
      const vao = ac.createGain(), b = ac.createBiquadFilter(), hp = ac.createBiquadFilter(), v = ac.createGain(), d = ac.createDelay(1), dg = ac.createGain()
      b.type = 'peaking'; b.frequency.value = 1250; b.Q.value = 1; b.gain.value = 9; hp.type = 'bandpass'; hp.frequency.value = 1100; hp.Q.value = .8; v.gain.value = .1; d.delayTime.value = .31; dg.gain.value = .42
      vao.connect(b).connect(hp).connect(v).connect(nenRa); hp.connect(d).connect(dg).connect(v); dg.connect(d)
      loaNen = vao
    }
    K.no('phuong', t, .5, loaNen)
    window.setTimeout(() => { if (ac.state === 'running') phatXa({ ac, ra: loaNen }, 'Cô loa', chonMot(LOA_PHUONG), .8, { nu: true, tuoi: 'lon' }) }, 1700)
  }
  // giọng rao ngoài chợ, lệch trái phải
  const rao = () => {
    let r = nenRa
    if (ac.createStereoPanner) { r = ac.createStereoPanner(); r.pan.value = lech(); r.connect(nenRa) }
    phatXa({ ac, ra: r }, chonMot(['Bà rao', 'Cô rao', 'Anh rao', 'Chị rao']), chonMot(RAO), .09 + .05 * Math.random(), { giong: { toc: .82 } })
  }

  let ban = null, muon = '', cho0 = 0, choKhuc = '', trongDen = 0, daVong = 0, nh = 0, hetNh = 0
  // nơi đang đứng ứng với danh sách bản nào
  const chon = m => {
    if (m.nhac !== undefined) return m.nhac
    const r = m.ruoc || 0
    if (r > .1 || r > .04 && m.im) return m.cho > .6 ? 'hoilang' : 'hoi'
    if (m.im) return ''
    const s = m.s
    if (s > 645 && s < 692) return 'chua'
    if (trongNghiaTrang(s, VT.d)) return 'nghiatrang'
    if (s >= 2990 && s < 4000) return 'quan'
    if (m.cho > (choKhuc === 'cho' ? .25 : .5)) return 'cho'
    return m.dem ? 'dem' : 'lang'
  }
  // đổi m theo bộ tiếng nền người chơi chọn; trả về bản sao
  const theoBo = m => {
    if (m.im || CH.boNen === 'theo') return m
    if (CH.boNen === 'lang') return { ...m, cho: 0, dem: false, den: 0, nuoc: Math.max(.4, m.nuoc || 0), que: 1 }
    if (CH.boNen === 'cho') return { ...m, cho: Math.max(.85, m.cho || 0), dem: false, den: 0 }
    if (CH.boNen === 'dem30') return { ...m, cho: Math.max(.12, Math.min(.3, m.cho || 0)), dem: true, phaoXa: 1 }
    return { s: m.s, cho: 0, nuoc: (m.nuoc || 0) * .5, den: 0, dem: false, lua: m.lua, yen: 1 }
  }

  const f = m0 => {
    const t = ac.currentTime, m = theoBo(m0), c = m.cho || 0, dem = !!m.dem, den = m.den || 0, r = m.ruoc || 0, lang = trongNghiaTrang(m.s, VT.d) ? .35 : 1
    K.chuan()
    const giat = 1 + .5 * Math.sin(t * .31) + .3 * Math.sin(t * .83), manh = Math.max(0, Math.sin(t * .117) + .4 * Math.sin(t * .29))
    gio((m.yen ? .035 : .05) * giat, t); la(.012 * manh * manh * (m.yen ? .6 : 1), t)
    nuoc((m.nuoc || 0) * (.035 + .014 * Math.sin(t * .9)), t); vo((m.nuoc || 0) * .05, t)
    de(dem ? .055 * (1 - .6 * c) * (m.im ? .6 : 1) : 0, t); dam(c > .03 ? .15 * c * lang : 0, t); dam2(c > .03 ? .02 * c * lang : 0, t); lua(.09 * (m.lua || 0), t)

    // nhạc: đổi nơi ít nhất hơn một giây mới đổi khúc, khúc cũ lịm dần rồi khúc mới vào
    const cho = chon(m0)
    if (ban && ban.vong > daVong && !buocThu && cho === choKhuc && (CH.ban === 'xoay' || CH.ban === 'theo') && cho !== 'hoi') { daVong = ban.vong; sangBan(cho) }
    if (cho) choKhuc = cho
    const w = buocThu || khucO(cho)
    if (!K.san) { /* chưa đủ nhạc cụ */ } else if (w !== muon) { muon = w; cho0 = w && ban && !buocThu ? 5 : 0 } else if (cho0 > 0) cho0--
    if ((ban ? ban.ten : '') !== muon && !cho0 && K.san) {
      const co = !!ban
      if (ban) { ban.tat(t, muon ? (buocThu ? .15 : .5) : .3); ban = null }
      daVong = 0
      if (muon) ban = taoBan(ac, nhacRa, muon, K, t + (buocThu ? .3 : co ? 1.1 : .25))
    }
    if (t >= hetNh) nh = 0
    if (ban && ban.het) ban = null
    nenRa.gain.setTargetAtTime(nh ? .62 : 1, t, nh ? .1 : .5)
    if (ban) {
      const v = ban.ten === 'hoi' && !buocThu ? .3 + .7 * Math.pow(r || .6, .7) : cho === 'chua' || buocThu ? 1 : 1 - .35 * den
      nhacRa.gain.setTargetAtTime(v * (nh || 1), t, nh ? .08 : .4); ban.buoc(t)
    }

    // trống đền: thưa, chậm, xa xa
    if (den > .08 && !m.im) {
      if (trongDen < t) trongDen = t + .2
      while (trongDen < t + .9) { const v = .3 * den; for (const [a, b] of [[0, 1], [.9, .5], [1.35, .5], [1.8, .85]]) le('trong', trongDen + a, v * b, .95); le('chieng', trongDen, .26 * den); trongDen += 7.2 }
    }
    if (m.im) return
    // ban ngày: chim, gà, chó xa, xe qua, loa phường
    if (!dem && !m.yen) {
      const xa = (1 - c * .7) * lang
      hen('chim', t, 1.8, 5, u => { const q = chonMot(['chim1', 'chim2', 'chim3', 'se', 'se', 'choe', 'cu']); le(q, u, (q === 'cu' ? .09 : .065) * xa * (.5 + .5 * Math.random()), .9 + .25 * Math.random(), { pan: lech() }) }, .5)
      if (c < .4) hen('ga', t, 24, 30, u => { le('ga', u, .07 + .05 * Math.random(), .92 + .16 * Math.random(), { pan: lech(), loc: 1900 }); if (Math.random() < .5) le('ga', u + 2.8, .035, 1.08, { pan: lech(), loc: 1200 }) })
      if (c < .6 && lang === 1) hen('cho', t, 26, 40, u => le(Math.random() < .6 ? 'cho1' : 'cho2', u, .06 + .05 * Math.random(), .9 + .2 * Math.random(), { pan: lech(), loc: 1300 }))
      if (!m.que && lang === 1) hen('xe', t, m.s > 1000 ? 13 : 26, 26, xeQua)
      if (m.s < 760 && c < .5) hen('loa', t, 110, 90, loaPhuong, 35)
    }
    // đêm: chó sủa xa, pháo xa của làng bên (bộ Đêm ba mươi)
    if (dem) {
      hen('chodem', t, 38, 50, u => le('cho1', u, .035 + .03 * Math.random(), .85 + .2 * Math.random(), { pan: lech(), loc: 900 }))
      if (m.phaoXa) hen('xa', t, 2.5, 7, u => { const p = lech(), v = .1 + .12 * Math.random(); le('xa', u, v, .8 + .4 * Math.random(), { pan: p }); if (Math.random() < .5) le('xa', u + .35 + .5 * Math.random(), v * .7, .9 + .4 * Math.random(), { pan: p }) })
    }
    // chợ: rao hàng, dao thớt, chuông xe đạp, gà trong lồng
    if (c > .45 && !r && lang === 1) {
      hen('rao', t, 6, 8, rao, 2)
      hen('thot', t, 9, 12, u => le('thot', u, .06 + .05 * Math.random(), .9 + .25 * Math.random(), { pan: lech(), loc: 2600 }), 3)
      hen('keng', t, 14, 16, u => le('keng', u, .04, .95 + .1 * Math.random(), { pan: lech() }))
      hen('gacho', t, 12, 16, u => { for (let i = 0; i < 4; i++) le('b_co1', u + i * .13, .03, 2.2 + Math.random(), { pan: .4 }); le('chim3', u, .03, .32, { pan: .4 }) })
    }
  }
  // các hàm gọi lẻ, giữ như cũ
  f.no = (tre, v) => { const t = ac.currentTime + tre, q = Math.sqrt(Math.max(0, v) / .34); no(Math.random() < .5 ? 'phao1' : 'phao2', t, .62 * q, .75 + Math.random() * .45, { pan: Math.random() * .8 - .4, loc: v < .12 ? 1500 : 0 }) }
  f.rit = v => { const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain(); o.type = 'triangle'; o.frequency.setValueAtTime(600, t); o.frequency.exponentialRampToValueAtTime(2300, t + 1.1); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v * 3, t + .3); g.gain.exponentialRampToValueAtTime(.0003, t + 1.2); o.connect(g).connect(ra); o.onended = () => g.disconnect(); o.start(t); o.stop(t + 1.25) }
  f.trong = (v = .9) => { const t = ac.currentTime + .02; no('trong', t, .85 * Math.pow(v / .9, .7), .8); if (v > .3) no('chieng', t, .3) }
  f.hoi = () => { const t = ac.currentTime + .05; let u = 0, k = .42; for (let i = 0; i < 22; i++) { no('trong', t + u, .42 + .016 * i, .92); u += k; k = Math.max(.085, k * .86) } no('chieng', t + u, .42); no('trong', t + u, .95, .76); f.nhuong(u + 1) }
  // nhạc nhường tiếng khác trong d giây, còn lại muc lần; d = 0 là thôi nhường
  f.nhuong = (d, muc = .55) => {
    const t = ac.currentTime
    if (!d) { hetNh = t; return }
    nh = nh ? Math.min(nh, muc) : muc; hetNh = Math.max(hetNh, t + d); nhacRa.gain.setTargetAtTime(nh, t, .08); nenRa.gain.setTargetAtTime(.62, t, .1)
  }
  // mã bản đang chơi
  f.khuc = () => ban ? ban.ten : ''
  return f
}
