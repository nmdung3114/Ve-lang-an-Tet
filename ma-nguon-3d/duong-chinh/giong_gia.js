// Tiếng giả: tổng hợp giọng đọc từ âm tiết tiếng Việt thật của câu (phụ âm đầu, âm đệm, nguyên âm, âm cuối, sáu thanh).
// Thuần toán, không dùng bản ghi, không gọi mạng. Mỗi câu ra một mảng mẫu 24 kHz.
export const SRG = 24000

// Nguyên âm: ba cộng hưởng đầu (Hz) của giọng nam; giọng khác nhân thêm hệ số cỡ khoang miệng
const NGUYEN = {
  a: [790, 1330, 2550], ă: [740, 1450, 2550], â: [590, 1290, 2500], ơ: [540, 1230, 2500],
  e: [630, 1860, 2600], ê: [430, 2150, 2750], i: [290, 2300, 3050],
  o: [600, 930, 2500], ô: [430, 790, 2450], u: [310, 720, 2350], ư: [330, 1380, 2400],
}
// Nguyên âm đôi: trượt từ âm thứ nhất sang âm thứ hai
const DOI = { iê: ['i', 'ơ'], yê: ['i', 'ơ'], ia: ['i', 'ơ'], ya: ['i', 'ơ'], uô: ['u', 'ơ'], ua: ['u', 'ơ'], ươ: ['ư', 'ơ'], ưa: ['ư', 'ơ'] }
const NGAN = { ă: 1, â: 1 }

// Phụ âm đầu: k loại, g giây, l tiêu điểm cộng hưởng, x tần số xì, w bề rộng xì, a độ to xì
const DAU = {
  b: { k: 'huu', g: .065, l: [200, 900, 2250] }, đ: { k: 'huu', g: .06, l: [200, 1700, 2650] },
  p: { k: 'tac', g: .06, l: [300, 900, 2250], x: 900, w: 900, a: .25 }, t: { k: 'tac', g: .055, l: [300, 1750, 2700], x: 4200, w: 2200, a: .3 },
  c: { k: 'tac', g: .06, l: [300, 1700, 2300], x: 1700, w: 900, a: .42 },
  th: { k: 'hoi', g: .05, l: [320, 1750, 2700], x: 4200, w: 2400, a: .3 }, ch: { k: 'sat', g: .045, l: [290, 2050, 2850], x: 3700, w: 1500, a: .42 },
  m: { k: 'mui', g: .07, l: [260, 1000, 2250] }, n: { k: 'mui', g: .065, l: [260, 1600, 2650] },
  nh: { k: 'mui', g: .075, l: [260, 2080, 2900] }, ng: { k: 'mui', g: .07, l: [270, 1350, 2250] },
  l: { k: 'vang', g: .06, l: [350, 1350, 2850], v: .5 }, g: { k: 'vang', g: .06, l: [320, 1450, 2250], v: .38, x: 1500, w: 700, a: .05 },
  v: { k: 'vang', g: .06, l: [280, 1000, 2250], v: .36, x: 3200, w: 4200, a: .07 }, z: { k: 'vang', g: .065, l: [280, 1720, 2650], v: .32, x: 5600, w: 2000, a: .14 },
  x: { k: 'xi', g: .1, l: [300, 1750, 2700], x: 6300, w: 2100, a: .27 }, ph: { k: 'xi', g: .085, l: [300, 950, 2250], x: 3600, w: 5200, a: .42 },
  kh: { k: 'xi', g: .085, l: [320, 1500, 2300], x: 1550, w: 800, a: .4 }, h: { k: 'tho', g: .06 },
}
// Âm cuối
const CUOI = {
  m: { mui: 1, l: [270, 950, 2250] }, n: { mui: 1, l: [270, 1650, 2650] }, ng: { mui: 1, l: [280, 1300, 2300] }, nh: { mui: 1, l: [280, 2150, 2850] },
  p: { tac: 1, l: [320, 850, 2200] }, t: { tac: 1, l: [320, 1700, 2650] }, c: { tac: 1, l: [320, 1300, 2300] }, ch: { tac: 1, l: [300, 2100, 2850] },
  j: { l: [310, 2150, 2900] }, w: { l: [330, 800, 2350] },
}
// Sáu thanh: [điểm thời gian 0..1, nửa cung so với giọng nền], g là hệ số dài, that là chỗ thắt thanh quản [giữa, rộng, sâu]
const THANH = {
  ngang: { d: [[0, 1.8], [1, 1.5]], g: 1 },
  huyen: { d: [[0, -1.4], [.4, -2.6], [1, -5]], g: 1.08 },
  sac: { d: [[0, -.4], [.35, .2], [1, 6.2]], g: .96 },
  hoi: { d: [[0, -.6], [.3, -3.2], [.6, -6], [1, -2]], g: 1.12 },
  nga: { d: [[0, .8], [.38, .2], [.5, -2.5], [.62, 3.2], [1, 7.4]], g: 1.1, that: [.5, .1, .85] },
  nang: { d: [[0, -1.6], [.55, -4.4], [1, -7.5]], g: .68, that: [1, .26, 1] },
  sacTac: { d: [[0, 2.6], [1, 6.4]], g: .72 }, nangTac: { d: [[0, -2.8], [1, -5.6]], g: .66 },
}
const DAU_THANH = { '\u0301': 'sac', '\u0300': 'huyen', '\u0309': 'hoi', '\u0303': 'nga', '\u0323': 'nang' }
const SO = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín']

// Đọc số thành chữ, đủ dùng tới hàng nghìn tỷ
export const docSo = n => {
  if (n < 10) return SO[n]
  if (n < 100) {
    const c = Math.floor(n / 10), d = n % 10
    const duoi = d === 0 ? '' : d === 5 ? ' lăm' : d === 1 && c > 1 ? ' mốt' : ' ' + SO[d]
    return (c === 1 ? 'mười' : SO[c] + ' mươi') + duoi
  }
  for (const [bac, ten] of [[1e9, 'tỷ'], [1e6, 'triệu'], [1e3, 'nghìn'], [100, 'trăm']]) if (n >= bac) {
    const du = n % bac
    return docSo(Math.floor(n / bac)) + ' ' + ten + (du ? (du < 10 && bac >= 100 ? ' linh ' : ' ') + docSo(du) : '')
  }
}

// Tách một âm tiết thành {dau, dem, chinh, cuoi, thanh}; không phải tiếng Việt thì đọc gần đúng
export const tachAm = tu => {
  let thanh = 'ngang'
  let w = tu.toLowerCase().normalize('NFD').replace(/[\u0300\u0301\u0303\u0309\u0323]/g, c => { thanh = DAU_THANH[c]; return '' }).normalize('NFC')
  w = w.replace(/[^a-zăâđêôơư]/g, '')
  if (!w) return null
  let dau = '', dem = false
  const m = /^(ngh|ng|nh|th|tr|ch|ph|kh|gh|gi|qu|[bcdđghklmnpqrstvxfjwz])/.exec(w)
  if (m) { dau = m[1]; w = w.slice(dau.length) }
  if (dau === 'gi' && !/^[aăâeêioôơuưy]/.test(w)) w = 'i' + w
  if (dau === 'qu') dem = true
  dau = { ngh: 'ng', gh: 'g', gi: 'z', d: 'z', r: 'z', tr: 'ch', s: 'x', k: 'c', q: 'c', qu: 'c', f: 'ph', j: 'z', w: 'v' }[dau] || dau
  const r = /^([aăâeêioôơuưy]*)(.*)$/.exec(w)
  let v = r[1], cuoi = r[2]
  // âm đệm tròn môi: oa, oă, oe, uy, uê, uâ, uơ
  if (!dem && /^(o[aăe]|u[yêâơ])/.test(v)) { dem = true; v = v.slice(1) }
  // bán nguyên âm cuối
  if (!cuoi && v.length > 1) {
    const c = v[v.length - 1], tr = v.slice(0, -1)
    if ((c === 'i' || c === 'y') && !/^[iy]$/.test(tr)) { cuoi = 'j'; v = c === 'y' && tr === 'a' ? 'ă' : tr }
    else if ((c === 'u' || c === 'o') && !DOI[v]) { cuoi = 'w'; v = c === 'u' && tr === 'a' ? 'ă' : tr }
  }
  if (v === 'y') v = 'i'
  if (v === 'a' && (cuoi === 'nh' || cuoi === 'ch')) v = 'ă'
  if (dau === 'z' && v === 'ê' && /^gi/.test(tu.normalize('NFD').toLowerCase())) v = 'iê'
  let chinh = DOI[v] ? DOI[v] : NGUYEN[v] ? [v] : [...v].filter(c => NGUYEN[c]).slice(0, 2)
  if (!chinh.length) chinh = ['ơ']
  if (!CUOI[cuoi]) cuoi = ''
  if (cuoi && CUOI[cuoi].tac) thanh = thanh === 'nang' ? 'nangTac' : 'sacTac'
  return { dau: DAU[dau] ? dau : '', dem, chinh, cuoi, thanh, ngan: NGAN[v] && cuoi ? 1 : 0 }
}

// Tách câu thành các cụm giữa dấu câu: [{am:[...], nghi:giây, hoi, cam}]
export const tachCau = cau => {
  const cum = []
  const x = cau.replace(/(\d)[.](\d{3})/g, '$1$2').replace(/\d+/g, n => ' ' + (+n < 1e12 ? docSo(+n) : n) + ' ')
  for (const m of x.matchAll(/([^,.;:!?…\n]+)([,.;:!?…\n]*)/g)) {
    const am = m[1].split(/[\s\-–"“”'()]+/).map(t => t && tachAm(t) ? { ...tachAm(t), tu: t.toLowerCase() } : null).filter(Boolean)
    if (am.length) cum.push({ am, nghi: /[.!?…\n]/.test(m[2]) ? .26 : m[2] ? .15 : .05, hoi: /\?/.test(m[2]), cam: /!/.test(m[2]) })
  }
  return cum
}

// Tiếng đệm thì đọc lướt hơn
const LUOT = new Set('là thì mà của và có cho đi ạ nhé nhỉ à ơi với ở được cứ cũng đã sẽ rồi'.split(' '))

// Dựng đường điều khiển: các mốc [t, f1, f2, f3, giọng, hơi, xì, tần số xì, rộng xì, độ mũi] và đường cao độ
const dungDuong = (cum, g, ngau) => {
  const M = [], F = []
  let t = .03, c = [500, 1500, 2500], ff = [4000, 3000]
  const moc = (dt, o) => {
    t += dt
    if (o.l) c = o.l
    if (o.x) ff = [o.x, o.w]
    M.push([t, c[0] * g.k, c[1] * g.k, c[2] * g.k, o.v || 0, o.h || 0, o.a || 0, ff[0] * (g.k * .4 + .6), ff[1], o.m || 0])
  }
  moc(0, {})
  for (const cu of cum) {
    const N = cu.am.length
    cu.am.forEach((s, i) => {
      const cuoiCum = i === N - 1, D = DAU[s.dau], C = CUOI[s.cuoi], T = THANH[s.thanh]
      const nhanh = 1 / g.toc * (1 + .07 * ngau()) * (LUOT.has(s.tu) && !cuoiCum ? .82 : 1)
      const V0 = NGUYEN[s.chinh[0]], V1 = NGUYEN[s.chinh[s.chinh.length - 1]], W = [330, 760, 2300], mo = s.dem ? W : V0
      // tiêu điểm chuyển tiếp nằm giữa phụ âm và nguyên âm
      const pha = (a, b, q) => a.map((x, j) => x + (b[j] - x) * q)
      const lD = D && D.l ? (s.dau === 'c' || s.dau === 'kh' || s.dau === 'g' || s.dau === 'ng' ? pha([D.l[0], mo[1] * 1.12, D.l[2]], D.l, .35) : D.l) : mo
      const n = nhanh
      if (D) {
        if (D.k === 'huu') { moc(.012, { l: lD, v: .1 }); moc(D.g * n, { v: .26 }) }
        else if (D.k === 'tac') { moc(.01, { l: lD }); moc(D.g * n, {}); moc(.002, { a: D.a, x: D.x, w: D.w, h: .1 }); moc(.012, { a: D.a * .4, h: .2 }) }
        else if (D.k === 'hoi') { moc(.01, { l: lD }); moc(D.g * n, {}); moc(.002, { a: D.a, x: D.x, w: D.w, h: .2 }); moc(.02, { h: .5 }); moc(.045 * n, { l: pha(lD, mo, .5), h: .45 }) }
        else if (D.k === 'sat') { moc(.01, { l: lD }); moc(D.g * n, {}); moc(.004, { a: D.a, x: D.x, w: D.w }); moc(.045 * n, { a: D.a * .7, h: .1 }) }
        else if (D.k === 'mui') { moc(.012, { l: lD, v: .36, m: 1 }); moc(D.g * n, { v: .44, m: 1 }) }
        else if (D.k === 'vang') { moc(.014, { l: lD, v: D.v * .8, a: D.a, x: D.x, w: D.w }); moc(D.g * n, { v: D.v, a: D.a }) }
        else if (D.k === 'xi') { moc(.02, { l: lD, a: D.a * .7, x: D.x, w: D.w }); moc(D.g * n, { a: D.a }); moc(.012, { a: D.a * .3, h: .12 }) }
        else { moc(.02, { l: mo, h: .4 }); moc(D.g * n, { h: .5, v: .08 }) }
      } else moc(.012, { l: mo })
      // vần: từ đây tính cao độ
      const t0 = t, keo = (cuoiCum ? 1.42 : 1) * T.g * n, dai = (s.ngan ? .082 : s.chinh.length > 1 ? .15 : .132) * keo
      moc(.018, { l: pha(lD, mo, .45), v: .8 }); moc(.028, { l: mo, v: 1 })
      if (s.dem) moc(.055 * n, { l: V0, v: 1 })
      if (s.chinh.length > 1) { moc(dai * .3, { l: V0, v: 1 }); moc(dai * .45, { l: V1, v: .95 }); moc(dai * .25, { l: V1, v: .9 }) }
      else { moc(dai * .6, { l: V0, v: 1 }); moc(dai * .4, { l: C ? pha(V0, C.l, .18) : V0, v: .92 }) }
      let hetThanh
      if (!C) { hetThanh = t + .02; moc(.045 * keo, { v: cuoiCum ? .3 : .5 }) }
      else if (C.tac) { moc(.03, { l: pha(V1, C.l, .75), v: .8 }); hetThanh = t + .012; moc(.012, { l: C.l, v: 0 }); moc(.04 * n, {}) }
      else if (C.mui) {
        // anh, ach: nguyên âm lướt về i trước khi khép
        if (s.cuoi === 'nh') moc(.03, { l: [420, 1950, 2700], v: .85 })
        moc(.028, { l: pha(V1, C.l, .7), v: .75, m: .3 }); moc(.014, { l: C.l, v: .5, m: 1 }); moc((cuoiCum ? .12 : .06) * keo, { v: .42, m: 1 }); hetThanh = t; moc(.02, { v: .1, m: 1 })
      } else { moc(.07 * keo, { l: C.l, v: .85 }); moc(.035 * keo, { v: .65 }); hetThanh = t; moc(.02, { v: .2 }) }
      const L = hetThanh - t0, ha = -2.2 * (N > 1 ? i / (N - 1) : .5), nhan = cu.hoi && cuoiCum ? 2.6 : cu.cam ? .9 : 0, bien = cu.cam ? 1.18 : 1
      F.push({ t0, L, T, them: ha + nhan + .35 * ngau(), bien })
    })
    moc(.03, {}); moc(cu.nghi / g.toc, {})
  }
  moc(.05, {})
  return { M, F, dai: t }
}

// Cao độ (nửa cung) và mức thắt thanh quản tại thời điểm t
const caoDo = (F, t, o) => {
  let a = null, b = null
  for (let j = o.i; j < F.length; j++) if (F[j].t0 <= t) { a = F[j]; o.i = j } else { b = F[j]; break }
  if (!a) return [b ? b.T.d[0][1] : 0, 0]
  const u = (t - a.t0) / a.L, d = a.T.d, cuoi = d[d.length - 1][1] * a.bien + a.them
  if (u >= 1) {
    if (!b) return [cuoi, 0]
    const q = Math.min(1, (t - a.t0 - a.L) / Math.max(.02, b.t0 - a.t0 - a.L))
    return [cuoi + (b.T.d[0][1] * b.bien + b.them - cuoi) * q, 0]
  }
  let k = 0
  while (k < d.length - 2 && d[k + 1][0] < u) k++
  const q = (u - d[k][0]) / (d[k + 1][0] - d[k][0]), e = q * q * (3 - 2 * q)
  const th = a.T.that ? a.T.that[2] * Math.exp(-(((u - a.T.that[0]) / a.T.that[1]) ** 2)) : 0
  return [(d[k][1] + (d[k + 1][1] - d[k][1]) * e) * a.bien + a.them, th]
}

// Bộ đọc: trả về vật có lam(ms) tính dần và z là mảng mẫu; giong = {f0, k, toc, khan} (khan: độ khàn 0..1)
export const taoDoc = (cau, giong, hat = 1) => {
  let s0 = hat * 7919 + 13
  const ngau = () => { s0 = (s0 * 16807) % 2147483647; return s0 / 1073741823.5 - 1 }
  const g = { f0: 130, k: 1, toc: 1, khan: .15, ...giong }, cum = tachCau(cau)
  if (!cum.length) return null
  const { M, F, dai } = dungDuong(cum, g, ngau), n = Math.ceil(dai * SRG), z = new Float32Array(n)
  const KHUC = 96, P2 = Math.PI * 2, BT = [70, 95, 140], o = { i: 0 }
  let i = 0, j = 0, p = 0, dinh = 1e-6, loc = 0, rung = 0
  // năm khoang cộng hưởng nối tiếp và một khoang xì
  const y1 = new Float64Array(6), y2 = new Float64Array(6), A = new Float64Array(6), B = new Float64Array(6), C = new Float64Array(6)
  const dat = (q, f, w) => { const r = Math.exp(-Math.PI * w / SRG); C[q] = -r * r; B[q] = 2 * r * Math.cos(P2 * Math.min(f, SRG * .47) / SRG); A[q] = 1 - B[q] - C[q] }
  dat(3, 3500 * (g.k * .6 + .4), 260); dat(4, 4500 * (g.k * .6 + .4), 380)
  const cu = new Float64Array(9), moi = new Float64Array(9)
  const mau = (t, ra) => { while (j < M.length - 2 && M[j + 1][0] <= t) j++; const a = M[j], b = M[j + 1], q = Math.min(1, Math.max(0, (t - a[0]) / Math.max(1e-6, b[0] - a[0]))); for (let e = 0; e < 9; e++) ra[e] = a[e + 1] + (b[e + 1] - a[e + 1]) * q }
  mau(0, cu)
  const motKhuc = () => {
    const t = i / SRG, m = Math.min(KHUC, n - i)
    mau(t + KHUC / SRG, moi)
    const [nc, th] = caoDo(F, t, o), mui = cu[8]
    dat(0, cu[0], BT[0] + 60 * mui); dat(1, cu[1], BT[1] + 160 * mui); dat(2, cu[2], BT[2] + 180 * mui); dat(5, cu[6], cu[7])
    rung += (ngau() - rung) * .3
    const f = g.f0 * Math.pow(2, nc / 12) * (1 + .012 * rung) * (1 - .3 * th), khan = g.khan + .5 * th, mo = .56 + .12 * g.khan
    const kf = Math.min(3, 1200 / cu[7]) * .9 + .5
    for (let e = 0; e < m; e++) {
      const q = e / m, v = (cu[3] + (moi[3] - cu[3]) * q) * (1 - .82 * th), h = cu[4] + (moi[4] - cu[4]) * q, a = cu[5] + (moi[5] - cu[5]) * q
      p += f / SRG
      if (p >= 1) { p -= 1; if (th > .3 && ngau() > .2) p -= .35 }
      const u = p / mo, xung = p > 0 && u < 1 ? (2 * u - 3 * u * u) : 0, r = ngau()
      loc += (xung - loc) * .62
      let x = loc * v * 1.5 + r * (h * .16 + v * khan * .06 * (u < 1 ? 1 : .3))
      for (let c = 0; c < 5; c++) { const y = A[c] * x + B[c] * y1[c] + C[c] * y2[c]; y2[c] = y1[c]; y1[c] = y; x = y }
      const yx = A[5] * r + B[5] * y1[5] + C[5] * y2[5]; y2[5] = y1[5]; y1[5] = yx
      x += (yx - y2[5] * .6) * a * kf
      z[i + e] = x; const b = x < 0 ? -x : x; if (b > dinh) dinh = b
    }
    cu.set(moi); i += m
  }
  // nén nhẹ cho câu to đều, nghe rõ ở loa nhỏ
  const xong = () => { const k = 2.1 / dinh, e = Math.tanh(2.1); for (let q = 0; q < n; q++) z[q] = Math.tanh(z[q] * k) / e * .92 }
  let het = false
  return { z, dai, get xong() { return het }, lam(ms = 1e9) { const t = performance.now(); while (i < n) { motKhuc(); if (performance.now() - t > ms) return false } if (!het) { het = true; xong() } return true } }
}
