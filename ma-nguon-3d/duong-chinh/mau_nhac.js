// Âm sắc nhạc cụ cho các bản nhạc mới: đàn tranh, tỳ bà, nguyệt, bầu, phím điện, trầm; trống cơm, trống đế, não bạt, song loan, chuông chùa.
// Dây gảy dựng bằng mô hình dây rung (Karplus-Strong mở rộng) rồi cho qua thùng đàn; tất cả tính bằng mã.
import { CONG, themMau, BO } from './tieng_chung.js'
const { SR, TAU, R, reo, xi, dan } = CONG
const CD = m => 440 * Math.pow(2, (m - 69) / 12)

// Cộng hưởng thùng đàn: cộng thêm vài khoang [tần số, hẹp, độ to]
const thung = (z, ds) => {
  const n = z.length, goc = z.slice()
  for (const [f, q, a] of ds) {
    const w = TAU * f / SR, s = Math.sin(w) / 2 / q, A = 1 + s, b = s / A, c1 = 2 * Math.cos(w) / A, c2 = (1 - s) / A
    let x1 = 0, x2 = 0, y1 = 0, y2 = 0
    for (let i = 0; i < n; i++) { const x = goc[i], y = b * (x - x2) + c1 * y1 - c2 * y2; x2 = x1; x1 = x; y2 = y1; y1 = y; z[i] += y * a }
  }
}

// Một dây gảy: vt vị trí gảy (0..1), mem độ mềm của móng, toi độ tối của dây, t60 giây ngân
const day = (z, f, { vt = .13, mem = .35, toi = .5, t60 = 3, to = 1, tieu = 1.2 }) => {
  // nốt cao phải bớt lọc tối, nếu không dây tắt quá nhanh; tieu: mức tiêu hao vì lọc (nepe một giây)
  const o = TAU * f / SR, c = Math.min(.25, 2 * tieu / (o * o * f))
  toi = Math.min(toi, (1 - Math.sqrt(1 - 4 * c)) / 2)
  const D = SR / f - toi, N = Math.floor(D), du = D - N, ap = (1 - du) / (1 + du)
  const s = new Float32Array(N), r = new Float32Array(N), n = z.length, g = Math.pow(.001, 1 / (f * t60))
  let q = 0, tb = 0
  for (let i = 0; i < N; i++) { q += (R() - q) * (1 - mem); r[i] = q }
  const k = Math.max(1, Math.round(N * vt))
  for (let i = 0; i < N; i++) { s[i] = r[i] - r[(i + N - k) % N] * .92; tb += s[i] / N }
  for (let i = 0; i < N; i++) s[i] -= tb
  let j = 0, truoc = 0, ax = 0, ay = 0
  for (let i = 0; i < n; i++) {
    const x = s[j]
    z[i] += x * to
    const l = (x * (1 - toi) + truoc * toi) * g
    truoc = x
    // thông tất để cao độ đúng tới phần lẻ của mẫu
    const y = ap * l + ax - ap * ay
    ax = l; ay = y; s[j] = y; j = j + 1 === N ? 0 : j + 1
  }
}

const tat = (z, giay) => { const n = z.length, m = giay * SR | 0; for (let i = 0; i < m; i++) z[n - 1 - i] *= i / m }
// Công thức từng loại đàn: [giây, khoảng cách nốt mẫu (nửa cung), hàm(z, f)]
const DAN = {
  // tranh: dây thép, hai lớp lệch nhau một chút cho óng
  tranh: [3.4, 5, (z, f) => {
    day(z, f, { vt: .11, mem: .12, toi: .2, t60: f > 500 ? 3 : 4, to: .62 }); day(z, f * 1.0012, { vt: .17, mem: .3, toi: .3, t60: f > 500 ? 2.2 : 3.2, to: .42 })
    thung(z, [[240, 2.5, .8], [520, 3, .7], [1150, 2, .5], [2900, 1.6, .5]]); xi(z, 0, .003, 3400, .8, .12)
  }],
  // tỳ bà: tiếng đanh, tắt nhanh
  tyba: [1.7, 5, (z, f) => {
    day(z, f, { vt: .07, mem: .05, toi: .36, t60: f > 500 ? 1.1 : 1.5, to: .8, tieu: 3 })
    thung(z, [[330, 3, 1], [690, 3, .9], [1500, 2, .8], [3200, 2, .4]]); xi(z, 0, .004, 1900, .8, .35); xi(z, 0, .002, 4600, .8, .2)
  }],
  // nguyệt: dây tơ, ấm và tròn, để đệm
  nguyet: [1.9, 6, (z, f) => { day(z, f, { vt: .2, mem: .55, toi: .5, t60: f > 300 ? 1.5 : 2, to: .9, tieu: 2.4 }); thung(z, [[190, 2.5, 1.1], [410, 3, .8], [900, 2.5, .3]]); xi(z, 0, .004, 900, .8, .15) }],
  // bầu: gảy vào điểm nút nên gần như chỉ có một âm bồi, ngân dài
  bau: [4.2, 6, (z, f) => { for (const [h, a, d] of [[1, .8, 1.35], [2, .34, .85], [3, .17, .5], [4, .08, .3], [5, .04, .2], [6.02, .03, .12]]) reo(z, 0, f * h, a, d, 4.2); thung(z, [[300, 2, .5], [820, 2, .5]]); xi(z, 0, .006, 1300, .7, .1) }],
  // phím điện: điều tần, có tiếng chuông nhỏ lúc gõ
  phim: [2.6, 6, (z, f) => {
    let a = 0, b = 0, c = 0
    const wa = TAU * f / SR, wb = TAU * f * 1.0009 / SR, wc = TAU * f * 14 / SR, cao = f * 14 < SR * .45
    for (let i = 0; i < z.length; i++) {
      const t = i / SR; a += wa; b += wb; c += wc
      z[i] = Math.sin(a + 1.15 * Math.exp(-t * 4.2) * Math.sin(b)) * Math.exp(-t * (f > 400 ? 2.4 : 1.6)) * Math.min(1, t * 260) + (cao ? .1 * Math.exp(-t * 26) * Math.sin(c) : 0)
    }
  }],
  tram: [1.3, 7, (z, f) => { reo(z, 0, f, .9, .34); reo(z, 0, f * 2, .3, .2); reo(z, 0, f * 3, .1, .1); xi(z, 0, .008, 420, .8, .12) }],
}

// Tiếng gõ mới, thêm vào kho chung
themMau({
  com1: [.6, z => { tung(z, 250, 176, .9, .13); reo(z, 0, 352, .3, .06); xi(z, 0, .012, 620, .8, .45) }],
  com2: [.4, z => { tung(z, 430, 372, .8, .07); reo(z, 0, 760, .35, .035); xi(z, 0, .007, 1500, .8, .5) }],
  com3: [.8, z => { tung(z, 330, 128, 1, .2); reo(z, 0, 260, .25, .08); xi(z, 0, .01, 480, .8, .3) }],
  de1: [.5, z => { tung(z, 330, 268, .9, .085); reo(z, 0, 455, .4, .06); reo(z, 0, 690, .25, .04); xi(z, 0, .03, 1900, .7, .4) }],
  de2: [.2, z => { for (const [f, a, d] of [[820, 1, .016], [1490, .7, .012], [2300, .4, .008]]) reo(z, 0, f, a, d); xi(z, 0, .004, 3000, .7, .5) }],
  bat: [1.5, z => { for (let j = 0; j < 16; j++) reo(z, 0, 2100 + j * 390 + 170 * R(), .22, .16 + .2 * Math.random()); xi(z, 0, .1, 6800, .6, .8); xi(z, 0, .02, 3000, .7, .5) }],
  loan: [.25, z => { for (const [f, a, d] of [[980, 1, .028], [1640, .5, .018], [2480, .25, .01]]) reo(z, 0, f, a, d); xi(z, 0, .003, 2400, .7, .3) }],
  // đại hồng chung nghe xa: âm trầm có phách, ngân bảy giây
  dai: [7, z => { for (const [f, a, d] of [[98, .8, 2.4], [98.7, .5, 2.2], [196.5, .75, 1.9], [235, .5, 1.5], [294, .42, 1.2], [392, .4, .9], [526, .26, .6], [660, .18, .4], [905, .1, .22]]) reo(z, 0, f, a, d, 7); xi(z, 0, .02, 420, .8, .3) }],
  kk: [.5, z => { tung(z, 118, 48, 1, .13); xi(z, 0, .005, 1300, .7, .15) }],
  sn: [.4, z => { xi(z, 0, .06, 1900, .6, .9, .003); xi(z, 0, .035, 4200, .6, .4, .003); reo(z, 0, 188, .4, .04) }],
  hh: [.14, z => { xi(z, 0, .014, 7600, .7, 1, .001) }],
  // rè nhẹ của đĩa than và mưa bụi ngoài hiên, hai vòng lặp
  dia: [4, z => { dan(() => { let a = 0; for (let i = 0; i < z.length; i++) { a += (R() - a) * .3; z[i] = a * .05 } })(); for (let i = 0; i < 46; i++) xi(z, Math.random() * 3.9, .0012, 2200 + 2600 * Math.random(), .8, .5 * Math.random() ** 2, .0004) }],
  mua: [4, z => { dan(() => { let a = 0; for (let i = 0; i < z.length; i++) { const x = R(); a += (x - a) * .5; z[i] = (x - a) * .16 } })(); for (let i = 0; i < 130; i++) xi(z, Math.random() * 3.9, .003, 1500 + 3500 * Math.random(), 1.4, .55 * Math.random() ** 2, .0005) }],
})
// mặt trống: cao độ tụt nhanh từ f0 xuống f1
const tung = dan((z, f0, f1, a, d) => { let p = 0; for (let i = 0; i < z.length; i++) { const t = i / SR; p += TAU * (f1 + (f0 - f1) * Math.exp(-t * 38)) / SR; z[i] += a * Math.sin(p) * Math.exp(-t / d) * Math.min(1, t * 900) } })

// Kho nốt mẫu theo từng AudioContext
const KHO = new WeakMap()
export const khoDan = ac => {
  let M = KHO.get(ac)
  if (M) return M
  const K = BO(ac), S = {}
  // nốt mẫu gần nhất của loại đàn
  const neo = (loai, m) => { const b = DAN[loai][1]; return Math.round(m / b) * b }
  const lay = (loai, m0) => {
    const k = loai + m0
    if (S[k]) return S[k]
    const [giay, , f] = DAN[loai], z = new Float32Array(giay * SR | 0)
    CONG.tinhNgay(() => f(z, CD(m0))); tat(z, Math.min(.5, giay * .3)); CONG.chuan(z)
    return S[k] = K.dem(z)
  }
  M = {
    neo, co: (loai, m) => !!S[loai + neo(loai, m)], san: (loai, m) => lay(loai, neo(loai, m)),
    // gảy một nốt vào nút ra; uon: hàm(param, tốc độ gốc, t) để nhấn nhá
    gay(loai, m, t, v, ra, uon) {
      const m0 = neo(loai, m), b = lay(loai, m0), s = ac.createBufferSource(), g = ac.createGain(), r = Math.pow(2, (m - m0) / 12)
      s.buffer = b; s.playbackRate.value = r; g.gain.value = v; s.connect(g).connect(ra); s.onended = () => g.disconnect()
      if (uon) uon(s.playbackRate, r, t)
      s.start(t); return { s, g }
    },
  }
  KHO.set(ac, M)
  return M
}

// Vang của sân, ngõ: đáp ứng xung tự sinh, đuôi tối dần; trả về một nút mới dùng chung bộ đệm
const VANG = new WeakMap()
export const layVang = (ac, giay = 2.3) => {
  const moi = b => { const v = ac.createConvolver(); v.normalize = true; v.buffer = b; return v }
  if (VANG.has(ac)) return moi(VANG.get(ac))
  const sr = ac.sampleRate, n = giay * sr | 0, b = ac.createBuffer(2, n, sr)
  for (let c = 0; c < 2; c++) {
    const z = b.getChannelData(c)
    let q = 0
    for (let i = 0; i < n; i++) { const t = i / sr, k = .12 + .6 * Math.exp(-t * 3.2); q += ((Math.random() * 2 - 1) - q) * k; z[i] = q * Math.exp(-t * 3) * (t < .012 ? t / .012 * .4 : 1) }
    // vài tiếng dội sớm
    for (const [t, a] of c ? [[.017, .5], [.031, .34], [.053, .25]] : [[.013, .5], [.037, .36], [.047, .22]]) z[t * sr | 0] += a
  }
  VANG.set(ac, b)
  return moi(b)
}
