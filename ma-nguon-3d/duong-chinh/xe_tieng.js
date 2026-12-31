// Tiếng từng loại xe, tổng hợp hết: xe ga, xe số, xe điện, xe đạp (xích, líp nhả), ô tô; còi, chuông, đóng cửa, xi nhan.
const PI = Math.PI
let kho = null
// vòng tám nhịp nổ của máy một xi lanh, 22 nhịp mỗi giây khi phát tốc độ 1
const khoNo = ac => {
  if (kho && kho.ac === ac) return kho
  const sr = ac.sampleRate; let sd = 9; const R = () => (sd = sd * 16807 % 2147483647) / 2147483647 * 2 - 1
  const n = Math.round(sr / 22), N = 8, b = ac.createBuffer(1, n * N, sr), z = b.getChannelData(0); let q = 0
  for (let j = 0; j < N; j++) { const am = 1 + .12 * R(); for (let i = 0; i < n; i++) { const t = i / sr, p = i / n; q = q * .8 + R() * .2; z[j * n + i] = am * (.55 * Math.sin(2 * PI * 88 * t) * Math.exp(-t * 62) + .5 * Math.sin(2 * PI * 171 * t + .6) * Math.exp(-t * 95) + .5 * q * Math.exp(-t * 70) + .62 * Math.sin(2 * PI * 352 * t) * Math.exp(-t * 85) + .5 * Math.sin(2 * PI * 540 * t + 1) * Math.exp(-t * 110) + .34 * Math.sin(2 * PI * 830 * t) * Math.exp(-t * 150)) * Math.min(1, i / 40) * Math.min(1, (1 - p) * 8) } }
  // tiếng líp nhả: mười tiếng tách mỗi giây
  const m = Math.round(sr / 10), l = ac.createBuffer(1, m * 2, sr), y = l.getChannelData(0); for (let j = 0; j < 2; j++) for (let i = 0; i < 900; i++) { const t = i / sr; y[j * m + i] = (.8 * Math.sin(2 * PI * (3300 + j * 260) * t) + .5 * R()) * Math.exp(-t * 420) }
  // tiếng ồn mềm cho lốp, gió, chổi than
  const o = ac.createBuffer(1, sr, sr), w = o.getChannelData(0); let a = 0; for (let i = 0; i < sr; i++) { a = a * .6 + R() * .4; w[i] = a * Math.min(1, i / 400, (sr - i) / 400) }
  return kho = { ac, no: b, lip: l, on: o }
}
const SO = [0, 3.1, 5.6, 8.2, 12.6]
// kieu: ga, so, dien, dap, oto. Trả {chay({v, a, day, an}), tat()}; day: đang nhấn ga hay đạp
export const taoMay = (kieu, l, cao = 1) => {
  const { ac, ra } = l, K = khoNo(ac), g = ac.createGain(), f = ac.createBiquadFilter(), nguon = []; g.gain.value = 0; f.type = 'lowpass'; f.connect(g).connect(ra)
  const vong = (b, muc, dich = f) => { const x = ac.createBufferSource(), m = ac.createGain(); x.buffer = b; x.loop = true; m.gain.value = muc; x.connect(m).connect(dich); x.start(); nguon.push(x); return { x, g: m.gain, r: x.playbackRate } }
  const dao = (kieuSong, hz, muc, dich = f) => { const x = ac.createOscillator(), m = ac.createGain(); x.type = kieuSong; x.frequency.value = hz; m.gain.value = muc; x.connect(m).connect(dich); x.start(); nguon.push(x); return { x, g: m.gain, r: x.frequency } }
  let n = .6; const S = {}
  if (kieu === 'so' || kieu === 'ga') { S.no = vong(K.no, 1); S.tr = dao('triangle', 60, .05); if (kieu === 'ga') S.day = dao('sawtooth', 300, 0); S.gio = vong(K.on, 0) }
  if (kieu === 'dien') { S.a = dao('sine', 200, 0); S.b = dao('triangle', 400, 0); S.c = dao('sine', 1200, 0); S.gio = vong(K.on, 0) }
  if (kieu === 'dap') { S.lip = vong(K.lip, 0); S.gio = vong(K.on, 0) }
  if (kieu === 'oto') { S.no = vong(K.no, .5); S.no2 = vong(K.no, .4); S.tr = dao('sine', 52, .3); S.gio = vong(K.on, 0) }
  const chay = ({ v, day, an, trong }) => {
    const t = ac.currentTime, D = (p, x, k = .07) => p.setTargetAtTime(x, t, k); let to = 0
    if (kieu === 'so') { let i = 0; while (i < 3 && v > SO[i + 1]) i++; const u = (v - SO[i]) / (SO[i + 1] - SO[i]), q = v < .2 ? .6 : (i ? 1.12 : .72) + (i ? .62 : .85) * u + i * .07; n += (q - n) * .12; D(S.no.r, n, .05); D(S.tr.r, 88 * n, .05); D(f.frequency, 1300 + 1100 * n); to = .17 + .08 * Math.min(1, v / 8) }
    // xe ga: vòng máy lên nhanh rồi giữ, êm hơn, có tiếng dây đai
    if (kieu === 'ga') { const q = v < .2 && !day ? .72 : 1.35 + .1 * v + (day ? .28 : -.18); n += (q - n) * .07; D(S.no.r, n * cao, .05); D(S.no.g, .8); D(S.tr.r, 96 * n * cao, .05); D(S.day.r, 210 * n * cao); D(S.day.g, v > .3 ? .012 : 0); D(f.frequency, 700 + 620 * n); to = .15 + .06 * Math.min(1, v / 9) }
    if (kieu === 'dien') { const h = 130 + 78 * v; D(S.a.r, h); D(S.b.r, h * 2.02); D(S.c.r, h * 5.4); const x = v < .1 ? 0 : day ? 1 : .45; D(S.a.g, .24 * x); D(S.b.g, .06 * x); D(S.c.g, .035 * x); f.frequency.value = 5200; to = .3 }
    if (kieu === 'dap') { D(S.lip.r, Math.max(.2, v * .62)); D(S.lip.g, v > .5 && !day ? .5 : 0, .04); f.frequency.value = 6000; to = .3 }
    if (kieu === 'oto') { const s = v < .3 ? 0 : v < 3.4 ? v / 3.4 : v < 7 ? .35 + (v - 3.4) / 5 : .45 + (v - 7) / 7, q = 1.15 + s * 1.25 + (day ? .12 : 0); n += (q - n) * .08; D(S.no.r, n); D(S.no2.r, n * 1.985); D(S.tr.r, 25 * n * 2); D(f.frequency, (trong ? 260 : 420) + 260 * n); to = trong ? .3 : .24 }
    D(S.gio.r, .5 + v * .05); D(S.gio.g, (kieu === 'oto' ? .012 : .008) * v); D(g.gain, an ? 0 : to, .12)
  }
  return { ac, kieu, chay, tat() { try { g.gain.setTargetAtTime(0, ac.currentTime, .12); for (const x of nguon) x.stop(ac.currentTime + .8) } catch (e) {} setTimeout(() => { try { g.disconnect() } catch (e) {} }, 1200) } }
}
const am = (l, muc, dai) => { const g = l.ac.createGain(), t = l.ac.currentTime + .01; g.gain.setValueAtTime(muc, t); g.gain.exponentialRampToValueAtTime(.0004, t + dai); g.connect(l.ra); return [g, t] }
export const coiXe = (kieu, l) => {
  const { ac, ra } = l, t = ac.currentTime + .01
  if (kieu === 'dap') { for (const [k, d0] of [[1, 0], [.94, .17]]) for (const [h, m, d] of [[2093, .12, 1.1], [3140, .07, .7], [5230, .04, .4]]) { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = h * k; g.gain.setValueAtTime(m, t + d0); g.gain.exponentialRampToValueAtTime(.0003, t + d0 + d); o.connect(g).connect(ra); o.start(t + d0); o.stop(t + d0 + d + .05) } return }
  const [H, fq, dai] = { so: [[438, 554], 1150, .26], ga: [[415, 523], 1050, .3], dien: [[620, 784], 1700, .2], oto: [[349, 440], 900, .42] }[kieu], g = ac.createGain(), f = ac.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = fq; f.Q.value = .7
  g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.21, t + .015); g.gain.setValueAtTime(.21, t + dai); g.gain.exponentialRampToValueAtTime(.0004, t + dai + .1); for (const h of H) { const o = ac.createOscillator(); o.type = 'square'; o.frequency.value = h; o.connect(f); o.start(t); o.stop(t + dai + .15) } f.connect(g).connect(ra)
}
// cánh cửa ô tô: mở (lách cách) hay đóng (thịch)
export const cuaXe = (l, dong) => {
  const K = khoNo(l.ac), [g, t] = am(l, dong ? .5 : .16, dong ? .28 : .12), x = l.ac.createBufferSource(), f = l.ac.createBiquadFilter(); x.buffer = K.on; f.type = dong ? 'lowpass' : 'bandpass'; f.frequency.value = dong ? 420 : 2100; x.connect(f).connect(g); x.start(t, .1, .3)
  if (dong) { const [g2] = am(l, .5, .2), o = l.ac.createOscillator(); o.frequency.setValueAtTime(110, t); o.frequency.exponentialRampToValueAtTime(48, t + .16); o.connect(g2); o.start(t); o.stop(t + .25) }
}
// rơ le xi nhan: tách, tạch
export const xiNhan = (l, len, muc = .05) => { const [g, t] = am(l, muc, .03), o = l.ac.createOscillator(); o.type = 'triangle'; o.frequency.value = len ? 1500 : 1150; o.connect(g); o.start(t); o.stop(t + .05) }
