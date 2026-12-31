// Ô tô con bốn cửa cỡ nhỏ: khung bao theo xe Vios (dài 4,425, rộng 1,730, cao 1,475, trục 2,550, lốp 195/50R16), dáng ước theo ảnh chụp, không phải bản vẽ.
// Gốc z = 0 ở giữa hai trục. Thân là một mặt chạy vòng từ giữa mũi xe ra sau: mat(u, y) cho điểm trên vỏ, mọi đèn, lưới, khe cửa đều dán theo mặt đó.
// Cửa trước bên trái là nhóm riêng (o.cua) để mở.
import * as T from 'three'
import { Xe, SON, NHUA, MA, KIM, SU, PI, TAU, V, kep, lay, doi, banhDuc, bienSo, den, vlKinh } from './xe_hinh.js'
import { vlGuong } from './xe_bo.js'
const N = '#2a2c2f', D = '#17181a', GHE = '#4a4742', GHE2 = '#3a3835', SAN = '#2b2a29', TRAN = '#b9b3a6'
// z, x, mép trên y, thụt trên, chỗ phình nhất y, thụt dưới, mép dưới y
const K = [
  [2.135, 0, .775, .12, .5, .05, .17], [2.115, .3, .778, .12, .5, .05, .17], [2.05, .56, .79, .125, .52, .05, .175], [1.92, .73, .815, .12, .55, .05, .18],
  [1.7, .815, .855, .09, .6, .045, .185], [1.3, .853, .905, .072, .63, .05, .19], [.85, .862, .94, .062, .64, .05, .19], [.3, .865, .952, .058, .64, .05, .19],
  [-.3, .865, .963, .058, .64, .05, .19], [-.9, .865, .982, .062, .65, .05, .19], [-1.35, .862, 1.01, .078, .66, .05, .2], [-1.75, .845, 1.045, .105, .67, .05, .22],
  [-2.05, .775, 1.07, .105, .64, .05, .23], [-2.19, .6, 1.08, .075, .58, .05, .24], [-2.262, .3, 1.085, .065, .56, .05, .24], [-2.29, 0, 1.085, .065, .56, .05, .24]]
const TR = 1.275, RV = .338, key = u => lay(K, u)
// tra u theo z ở hông xe
const UZ = (() => { const A = []; for (let i = 0; i <= 600; i++) A.push(key(i / 600)[0]); return z => { let a = 0, b = 600; while (b - a > 1) { const m = (a + b) >> 1; if (A[m] > z) a = m; else b = m } return (a + (A[a] - z) / Math.max(1e-6, A[a] - A[b])) / 600 } })()
// tra u theo x ở mặt trước (truoc = 1) hoặc mặt sau
const UX = (x, truoc) => { let a = truoc ? 0 : 1, b = truoc ? .26 : .74; for (let i = 0; i < 22; i++) { const m = (a + b) / 2; if (key(m)[1] < x) a = m; else b = m } return (a + b) / 2 }
export const mat = (u, y, ra = 0) => {
  const k = key(u), e = .002, p = key(Math.max(0, u - e)), q = key(Math.min(1, u + e)); let tz = q[0] - p[0], tx = q[1] - p[1]; const l = Math.hypot(tz, tx) || 1; tz /= l; tx /= l
  const nz = u < .001 ? 1 : u > .999 ? -1 : tx, nx = u < .001 || u > .999 ? 0 : -tz, len = y > k[4] ? kep((y - k[4]) / (k[2] - k[4]), 0, 1.3) : 0, xuong = y < k[4] ? kep((k[4] - y) / (k[4] - k[6]), 0, 1.2) : 0
  const hong = kep((.35 - Math.abs(u - .5)) * 10, 0, 1), g = hong * .011 * Math.exp(-(((y - .805) / .028) ** 2)) - hong * .01 * Math.exp(-(((y - .4) / .06) ** 2)) // đường gân hông và chỗ lõm trên bậu
  const d = k[3] * len ** 1.9 + k[5] * xuong ** 2.2 - g - ra; return [k[0] - nz * d, y, Math.max(0, k[1] - nx * d)]
}
const day0 = u => { const k = key(u), z = k[0]; let y = k[6]; for (const a of [TR, -TR]) if (Math.abs(z - a) < RV && k[1] > .7) y = Math.max(y, .3 + Math.sqrt(RV * RV - (z - a) ** 2)); return y }
const mep = u => mat(u, key(u)[2])
const theo = P => { const A = Array.from({ length: 161 }, (_, i) => lay(P, i / 160)); return z => { let i = 0; while (i < 159 && A[i + 1][0] > z) i++; const a = A[i], b = A[i + 1], t = kep((a[0] - z) / ((a[0] - b[0]) || 1), 0, 1); return a.map((v, j) => v + (b[j] - v) * t) } }
// nẹp nóc và đường giữa nóc
const RP = [[.93, .955, .738], [.7, 1.112, .69], [.42, 1.272, .637], [.16, 1.37, .598], [-.15, 1.414, .58], [-.5, 1.42, .575], [-.85, 1.392, .577], [-1.15, 1.318, .592], [-1.45, 1.195, .63], [-1.76, 1.068, .7]], R = theo(RP)
const TP = [[1.08, .972, 0], [.8, 1.142, 0], [.5, 1.3, 0], [.2, 1.418, 0], [-.1, 1.463, 0], [-.4, 1.475, 0], [-.75, 1.462, 0], [-1.05, 1.408, 0], [-1.4, 1.245, 0], [-1.74, 1.085, 0]]
// điểm trên nóc: i theo chiều dài (0 kính trước .. 9 kính sau), f từ giữa ra nẹp
const noc = (i, f, ra = 0) => { const a = lay(TP, i / 9), b = lay(RP, i / 9); return [a[0] + (b[0] - a[0]) * f * f, a[1] + (b[1] - a[1]) * f ** 2.4 + ra, b[2] * f] }
// mặt bên khoang: t 0 mép cửa, 1 nẹp nóc
const ben = (z, t, ra = 0) => { const a = mep(UZ(z)), b = R(z); return [z, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t + Math.sin(t * PI) * .018 + ra] }
const day1 = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n)), tr = (a, b, t) => a + (b - a) * t
// mảng dán trên vỏ: trên và dưới là danh sách [u, y]
const dan = (k, A, B, c, pb, ra, o = {}) => k.da(day1(o.m || 2, j => A.map((a, i) => mat(tr(a[0], B[i][0], j), tr(a[1], B[i][1], j), ra + (o.phong || 0) * Math.sin(j * PI)))), c, pb, { nu: o.nu || A.length * 3, nv: o.nv || 3, mot: o.mot, benPhai: o.benPhai })
const vach = (k, P, r, c = D, s = 0) => { for (const b of s ? [s] : [1, -1]) k.day(P.map(([u, y]) => { const q = mat(u, y, .0005); return [q[0], q[1], q[2] * b] }), r, c, .05, P.length * 3, 4) }
const chau = (k, v) => { const e = v - .012; for (const s of [-1, 1]) k.tam([[s * .006, .03], [s * .03, .035], [s * .062, e], [s * .024, e]], .045, .068, '#b9bec4', .6) }
// ngả vỏ giữa hai u, từ y dưới tới y trên
const vo = (k, u0, u1, n, c, { duoi, tren, m = 9, mot, benPhai, ra = 0, pb = SON } = {}) => { const U = day1(k.n(n, Math.max(4, n >> 1)), i => tr(u0, u1, i)); if (!k.nhe) for (const a of [TR, -TR]) for (let i = 0; i < U.length; i++) for (const e of [RV, -RV]) { const ue = UZ(a + e); if (Math.abs(U[i] - ue) < .5 * (u1 - u0) / n) U[i] = ue + (e > 0 ? 1e-4 : -1e-4) } const mm = k.n(m, 4); const H = day1(mm, j => U.map(u => { const a = duoi ? duoi(u) : day0(u), b = tren ? tren(u) : key(u)[2]; return mat(u, tr(a, b, j), ra) })); luoiThang(k, H, c, pb, mot, benPhai) }
// lưới đã đủ điểm, không căng lại
const luoiThang = (k, H, c, pb, mot, benPhai) => { for (const s of mot ? [benPhai ? -1 : 1] : [1, -1]) { const n = H.length, m = H[0].length, p = [], ix = []; for (const h of H) for (const q of h) p.push(q[2] * s, q[1], q[0]); for (let i = 0; i < n - 1; i++) for (let j = 0; j < m - 1; j++) { const a = i * m + j; ix.push(a, a + m, a + 1, a + 1, a + m, a + m + 1) } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); const Q = g.attributes.position, M = g.attributes.normal; if (!mot) for (let i = 0; i < Q.count; i++) if (Math.abs(Q.getX(i)) < 1e-4) { const y = M.getY(i), z = M.getZ(i), l = Math.hypot(y, z) || 1; M.setXYZ(i, 0, y / l, z / l) } k.them(g, c, pb) } }
const CZ = [.8, -.2] // mép trước, mép sau cửa trước
const BAU = .275
// phần cửa trước một bên: vỏ, khung kính, tay nắm, ốp trong
const cuaTruoc = (k, s, c) => {
  const o = { mot: 1, benPhai: s < 0 }, u0 = UZ(CZ[0]), u1 = UZ(CZ[1])
  vo(k, u0, u1, 9, c, { ...o, duoi: () => BAU, m: 11 }); vo(k, u0, u1, 6, GHE2, { ...o, duoi: () => BAU, m: 5, ra: -.055, pb: .08 })
  // mép dày cánh cửa, khung kính đen
  for (const z of CZ) k.da([[mat(UZ(z), BAU), mat(UZ(z), .6), mep(UZ(z))], [mat(UZ(z), BAU, -.055), mat(UZ(z), .6, -.055), mat(UZ(z), key(UZ(z))[2], -.05)]].map(C => C.map(p => p)), c, SON, { ...o, nu: 6, nv: 1 })
  k.da([day1(4, i => ben(tr(CZ[0], CZ[1], i), 0)), day1(4, i => { const p = ben(tr(CZ[0], CZ[1], i), 0); return [p[0], p[1] - .004, p[2] - .055] })], N, NHUA, { ...o, nu: 4, nv: 1 })
  k.da([day1(6, i => ben(tr(CZ[0] - .02, CZ[1] + .012, i), .0, .004)), day1(6, i => ben(tr(CZ[0] - .02, CZ[1] + .012, i), .035, .004))], '#8f959b', .8, { ...o, nu: 8, nv: 1 })
  k.da([day1(6, i => ben(tr(.76, CZ[1], i), .9, .003)), day1(6, i => ben(tr(.8, CZ[1], i), .965, .003))], D, .25, { ...o, nu: 14, nv: 1 }); k.da([day1(4, t => ben(CZ[1] + .055, t, .003)), day1(4, t => ben(CZ[1] + .004, t, .003))], D, .3, { ...o, nu: 4, nv: 1 }); k.da([day1(3, t => ben(.8, t, .002)), day1(3, t => ben(.66, t, .002))], D, .2, { ...o, nu: 3, nv: 2 })
  tayMo(k, -.075, s)
  // tay kê trong, loa
  k.ct(() => { k.hop(.22, .7, s * .745, .5, .05, .07, GHE2, .12); k.hop(.35, .78, s * .772, .09, .025, .015, '#b9bec3', KIM); k.tien([[0, 0], [0, .075], [s * -.012, .07], [s * -.012, 0]], .5, .42, D, .1, 18, s * .775) })
}
const tayMo = (k, z, s) => { const u = UZ(z), p = mat(u, .845, .012); k.noi([[p[0] - .1, .845, .004, .008, s * (p[2] - .012)], [p[0] - .085, .846, .012, .014, s * p[2]], [p[0] + .07, .846, .012, .014, s * p[2]], [p[0] + .09, .845, .004, .008, s * (p[2] - .012)]], '#c9ced2', MA, { nu: 10 }); k.ct(() => k.o(z, .843, s * (p[2] - .02), [.012, .024, .07], D, .1, 12)) }
export const OTO = {
  tho: .62, ma: 'oto', ten: 'Ô tô', dai: 4.425, rong: 1.73, cao: 1.475, cs: 2.55, yen: .5, giua: 0, banh: [.3, .3], truoc: TR, sauZ: -TR, vet: .735,
  ngoi: { hong: [-.22, .5], lung: -.3, chan: [.62, .3, .36, -.55], goi: .1, x: .36, muTran: 1 }, chay: { vt: 11, ga: 3, phanh: 7.5, nghieng: -.12, tieng: 'oto', hep: 4.2, rong: .87 },
  mau: [['Trắng', '#eceeee'], ['Bạc', '#a9aeb3'], ['Đỏ', '#a51620'], ['Đen', '#1c1d20'], ['Xanh đậm', '#1f3a5f']],
  cuaO: [mep(UZ(CZ[0]))[2] - .03, 0, CZ[0]],
  than(k, c) {
    const u0 = UZ(CZ[0]), u1 = UZ(CZ[1])
    vo(k, 0, u0, 34, c); vo(k, u1, 1, 42, c); vo(k, u0, u1, 6, c, { tren: () => BAU, m: 2 }); cuaTruoc(k, -1, c); if (k.nhe) cuaTruoc(k, 1, c)
    // gầm, hốc bánh
    k.noi([[2.0, .24, .55, .06], [1.7, .22, .5, .05], [.9, .2, .76, .035], [-.9, .2, .76, .035], [-1.7, .25, .5, .05], [-2.1, .3, .5, .07]], D, .05, { e: 5, nu: 12, m: 1 })
    for (const a of [TR, -TR]) { const n = 10, E = day1(n, i => { const w = tr(-PI / 2, PI / 2, i); return [a + RV * Math.sin(w) * .998, .3 + RV * Math.cos(w) * .998 - (i === 0 || i === n ? .1 : 0)] }); luoiThang(k, [E.map(p => { const q = mat(UZ(p[0]), Math.max(p[1], .22)); return [p[0], p[1], q[2] - .002] }), E.map(p => [p[0], p[1], .5])], D, .03); luoiThang(k, [E.map(p => [p[0], p[1], .5]), E.map(p => [p[0], .2, .5])], D, .03)
      k.ct(() => { for (const s of [1, -1]) k.day(day1(12, i => { const w = tr(-PI * .47, PI * .47, i), z = a + RV * Math.sin(w), y = .3 + RV * Math.cos(w), q = mat(UZ(z), y, .001); return [z, y, q[2] * s] }), .007, c, SON, 20, 5); k.ong([a, .3, -.7], [a, .3, .7], .03, .03, D, .1, 8) }) }
    // nắp ca pô
    const tram = [[2.02, .775], [1.95, .812], [1.75, .872], [1.5, .915], [1.27, .945], [1.08, .962]], ZE = [1.86, 1.72, 1.5, 1.28, 1.08, .9], uG = UZ(ZE[0]), CP = [0, .35, .7, .9, 1].map(f => tram.map((p, i) => { if (i === 0) { const x = f * mep(uG)[2]; let a = 0, b = uG; for (let q = 0; q < 20; q++) { const m = (a + b) / 2; mep(m)[2] < x ? a = m : b = m } return mep(f === 1 ? uG : a) } const e = mep(UZ(ZE[i])); return [p[0] + (e[0] - p[0]) * f * f, p[1] + (e[1] - p[1]) * f ** 3 - (f === .7 ? -.006 : 0), e[2] * f] }))
    k.da(CP, c, SON, { nu: 24, nv: 20 }); k.ct(() => doi(s => k.day(CP[3].slice(0).map((p, i) => [p[0], p[1] + .001, p[2] * s]), .0035, D, .05, 24, 4)))
    // chân kính, cần gạt nước
    k.da([CP.map(q => q[5]), [0, .35, .7, .9, 1].map(f => { const p = noc(0, f); return [p[0] + .005, p[1] - .004, p[2]] })], D, .1, { nu: 12, nv: 1 })
    k.ct(() => { k.day([[1.045, .985, .02], [.98, 1.03, .3], [.93, 1.045, .56]], .006, D, .1, 8, 5); k.day([[1.045, .985, -.6], [1.03, 1.0, -.35], [1.0, 1.025, -.1]], .006, D, .1, 8, 5) })
    // nóc, trần trong, cột chữ A
    const dai = (i0, i1, f0, f1, cc, pb, ra, nu, nv) => k.da(day1(3, f => day1(5, i => noc(tr(i0, i1, i), tr(f0, f1, f), ra))), cc, pb, { nu, nv })
    dai(2.95, 7.1, 0, 1, c, SON, 0, 16, 14); dai(2.95, 7.1, 0, .97, TRAN, .03, -.03, 8, 8); dai(0, 3, .93, 1, c, SON, .002, 12, 2); dai(0, 3, .9, .985, TRAN, .03, -.018, 6, 1); k.da([day1(6, i => ben(tr(.88, -1.15, i), .97, -.02)), day1(6, i => ben(tr(.88, -1.15, i), .9, -.03))], TRAN, .03, { nu: 10, nv: 1 }); dai(7, 9, .9, 1, c, SON, .002, 10, 2); dai(2.75, 3, 0, .95, D, .2, .003, 2, 8); dai(7, 7.2, 0, .92, D, .2, .003, 2, 8)
    k.da([day1(8, i => { const p = lay(RP, i * .72); return [p[0], p[1] + .003, p[2] - .003] }), day1(8, i => { const p = lay(RP, i * .72), q = ben(p[0], .93, .004); return [p[0] - .01, q[1], q[2]] })], c, SON, { nu: 22, nv: 2 })
    // chỗ tam giác trước cửa, cột B, cửa sau và cột C
    k.da([day1(3, i => ben(tr(.92, .8, i), 0)), day1(3, i => ben(tr(.925, .8, i), 1))], c, SON, { nu: 3, nv: 1 })
    k.da([day1(4, t => ben(CZ[1], t, .003)), day1(4, t => ben(CZ[1] - .06, t, .003))], D, .3, { nu: 4, nv: 1 }); k.da([day1(4, t => ben(CZ[1] + .05, t, -.045)), day1(4, t => ben(CZ[1] - .07, t, -.045))], GHE2, .08, { nu: 4, nv: 1 })
    const zc = t => tr(-1.37, -1.17, t)
    k.da([day1(6, i => ben(tr(-.26, -1.36, i), 0, .004)), day1(6, i => ben(tr(-.26, -1.36, i), .035, .004))], '#8f959b', .8, { nu: 8, nv: 1 }); k.da([day1(6, i => ben(tr(-.24, -1.18, i), .9, .003)), day1(6, i => ben(tr(-.24, -1.2, i), .965, .003))], D, .25, { nu: 12, nv: 1 })
    k.da([day1(4, t => ben(-.98 + t * .06, t, .003)), day1(4, t => ben(-1.015 + t * .06, t, .003))], D, .3, { nu: 4, nv: 1 })
    k.da([day1(5, t => ben(zc(t * .985), t * .985, .002)), day1(5, t => ben(tr(-1.56, -1.36, t), t, .002)), day1(5, t => ben(tr(-1.755, -1.75, t), t, 0))], c, SON, { nu: 10, nv: 6 })
    // nắp cốp
    const ZT = [-1.745, -1.9, -2.03], CO = [0, .4, .75, 1].map(f => [0, 1, 2].map(i => { const e = mep(UZ(ZT[i])), z = [-1.74, -1.98, -2.215][i], y = [1.082, 1.103, 1.09][i]; if (i === 2) { const x = f * e[2]; let a = 1, b = UZ(ZT[2]); for (let q = 0; q < 20; q++) { const m = (a + b) / 2; mep(m)[2] < x ? a = m : b = m } return mep(f === 1 ? UZ(ZT[2]) : a) } return [z + (e[0] - z) * f * f, y + (e[1] - y) * f ** 2.6, e[2] * f] }))
    k.da(CO, c, SON, { nu: 10, nv: 16 })
    // ----- mặt trước
    const x1 = x => UX(x, 1), x2 = x => UX(x, 0)
    dan(k, [[0, .755], [x1(.25), .757], [x1(.45), .765]], [[0, .655], [x1(.25), .665], [x1(.45), .7]], D, .15, .009, { m: 2, nu: 9 }); dan(k, [[0, .715], [x1(.25), .722], [x1(.46), .742]], [[0, .7], [x1(.25), .708], [x1(.46), .73]], '#c5cacf', MA, .012, { m: 1, nu: 9, nv: 1 }); k.o(2.075, .708, 0, [.05, .034, .02], '#c5cacf', MA, 18)
    dan(k, [[0, .52], [x1(.3), .515], [x1(.5), .49]], [[0, .245], [x1(.3), .245], [x1(.58), .27]], D, .1, .008, { m: 2, nu: 9, nv: 5 })
    k.ct(() => { for (let i = 0; i < 6; i++) { const y = .272 + i * .043, w = .56 - i * .016; dan(k, [[0, y + .012], [x1(w * .6), y + .012], [x1(w), y + .01]], [[0, y], [x1(w * .6), y], [x1(w), y]], '#3a3d41', .3, .018, { m: 1, nu: 8, nv: 1 }) } })
    doi(s => { k.da([[mat(x1(.63), .47, .012), mat(UZ(1.86), .52, .012)], [mat(x1(.61), .33, .012), mat(UZ(1.88), .36, .012)]].map(C => [C[0], lay([C[0], mat(UZ(1.97), (C[0][1] + C[1][1]) / 2, .016), C[1]], .5), C[1]]), D, .1, { nu: 5, nv: 4, mot: 1, benPhai: s < 0 }); k.ct(() => { const p = mat(UZ(2.0), .4, .018); k.o(p[0], .4, s * p[2], [.032, .032, .014], '#dfe5e8', .8, 14) }) }); bienSo(k, 2.153, .44, .47, .11, PI + .02)
    // đèn pha: chụp tối, mặt kính
    const PT = [[x1(.44), .762], [x1(.56), .778], [UZ(1.93), .8], [UZ(1.78), .83], [UZ(1.56), .872]], PD = [[x1(.47), .678], [x1(.58), .672], [UZ(1.93), .69], [UZ(1.78), .738], [UZ(1.56), .866]]
    dan(k, PT, PD, '#3b4147', .75, .008, { m: 3, nu: 16, nv: 5, phong: .012 }); k.ct(() => { doi(s => { for (const [x, r] of [[.56, .03], [.655, .028]]) { const u = x1(x), p = mat(u, .728, .014); k.o(p[0], .726, s * p[2], [r, r, .014], '#e6ecef', MA, 16) } const p = mat(UZ(1.72), .81, .012); k.o(p[0], .806, s * p[2], [.012, .016, .05], '#dd9a3c', .6, 10) }); vach(k, PD, .003, '#c5cacf') })
    // ----- mặt sau
    k.ct(() => { dan(k, [[1, .885], [x2(.3), .885], [x2(.36), .875]], [[1, .7], [x2(.27), .7], [x2(.3), .705]], N, .15, .014, { m: 1, nu: 6, nv: 2 }); vach(k, [[x2(.02), .665], [x2(.3), .665], [x2(.52), .69], [x2(.56), .78]], .004); vach(k, [[UZ(-1.86), 1.045], [UZ(-1.86), .985]], .003); dan(k, [[1, .92], [x2(.35), .92]], [[1, .893], [x2(.35), .893]], '#c5cacf', MA, .012, { m: 1, nu: 5, nv: 1 }) }); bienSo(k, -2.292, .795, .3, .165, .04)
    dan(k, [[1, .4], [x2(.4), .4], [x2(.56), .38]], [[1, .25], [x2(.4), .25], [x2(.62), .26]], D, .1, .014, { m: 1, nu: 7, nv: 3 }); k.ct(() => { k.ong([-2.16, .22, -.42], [-2.3, .215, -.42], .028, .03, '#aab0b5', MA, 14, true) })
    // cụm đèn hậu
    const HT = [[UZ(-1.72), .985], [UZ(-1.9), 1.0], [UZ(-2.05), 1.0], [x2(.56), .985], [x2(.4), .965]], HD = [[UZ(-1.74), .965], [UZ(-1.9), .88], [UZ(-2.05), .82], [x2(.6), .795], [x2(.42), .85]]
    dan(k, HT, HD, '#5f1012', .75, .008, { m: 2, nu: 14, nv: 4, phong: .01 })
    k.ct(() => { dan(k, [[UZ(-2.09), .85], [x2(.6), .84], [x2(.45), .87]], [[UZ(-2.09), .82], [x2(.6), .81], [x2(.45), .85]], '#e3e6e6', .7, .017, { m: 1, nu: 6, nv: 1 }) })
    // khe cửa, tay nắm cửa sau, nắp xăng, nẹp bậu
    k.ct(() => {
      for (const z of CZ) vach(k, day1(5, i => [UZ(z), tr(BAU, key(UZ(z))[2] - .004, i)]), .0036); vach(k, day1(6, i => [UZ(tr(.8, -.92, i)), BAU]), .0036)
      vach(k, [[UZ(-1.16), key(UZ(-1.16))[2]], [UZ(-1.15), .86], [UZ(-1.08), .7], [UZ(-.97), .55], [UZ(-.93), .42], [UZ(-.925), .29]], .0036); const uf = i => [UZ(-1.55 + .065 * Math.cos(i * TAU)), .845 + .065 * Math.sin(i * TAU)]; vach(k, day1(16, uf), .003, D, 1)
      for (const s of [1, -1]) tayMo(k, -.88, s)
      k.da([[[-.95, 1.475, .001], [-1.05, 1.45, .001]], [[-.93, 1.44, .03], [-1.1, 1.39, .03]]], D, .3, { nu: 3, nv: 2 })
      doi(s => { const p = mat(UZ(1.12), .78, .004); k.o(1.0, .8, s * mat(UZ(1.0), .8, .004)[2], [.006, .012, .03], '#dd9a3c', .5, 10) })
    })
    // ----- trong xe
    if (k.nhe) { k.noi([[.8, .75, .74, .2], [-.3, .72, .74, .2], [-1.4, .78, .7, .2]], D, .05, { e: 5, nu: 8, m: 1 }); return }
    vo(k, u1, UZ(-1.35), 8, GHE2, { m: 4, ra: -.055, pb: .08, duoi: u => Math.max(BAU, day0(u)) })
    k.hop(-.1, .255, 0, 2.1, .02, 1.56, SAN, .04); k.hop(.9, .55, 0, .03, .6, 1.5, D, .03); k.hop(-1.42, .72, 0, .04, .66, 1.3, SAN, .03, -.28)
    // bảng táp lô: mặt trên vồng, hộc giữa, cửa gió
    k.da([[[1.03, .93, 0], [.85, .96, 0], [.66, .945, 0], [.6, .9, 0], [.6, .78, 0], [.66, .62, 0], [.78, .52, 0]], [[1.0, .93, .36], [.84, .965, .36], [.65, .955, .36], [.6, .91, .36], [.6, .78, .36], [.66, .62, .36], [.78, .52, .36]], [[.93, .92, .7], [.8, .945, .72], [.66, .93, .735], [.62, .89, .745], [.62, .78, .75], [.67, .62, .75], [.78, .52, .75]]], '#3b3a39', .1, { nu: 22, nv: 14 })
    k.noi([[.72, .95, .19, .02, .36], [.66, .965, .185, .045, .36], [.585, .96, .175, .05, .36], [.565, .955, .16, .04, .36]], '#2d2d2e', .1, { e: 3, nu: 20 })
    k.hop(.605, .87, 0, .02, .16, .27, D, .35, .1); k.hop(.59, .885, 0, .006, .11, .21, '#1d2a33', .7, .1); k.hop(.61, .7, 0, .03, .14, .24, '#2b2b2c', .15, -.1); for (const x of [-.055, 0, .055]) k.tien([[0, 0], [0, .02], [.02, .018], [.02, 0]], 0, 0, '#8d9297', KIM, 14, 0) && k.g[k.g.length - 1].rotateY(PI / 2).translate(x, .7, .6)
    for (const x of [-.68, -.17, .17, .68]) k.hop(.605, .87, x, .02, .075, .1, '#1f2021', .2, .1), k.hop(.594, .87, x, .006, .006, .09, '#8d9297', KIM); k.hop(.598, .8, -.42, .01, .008, .5, '#9aa0a5', KIM)
    // bệ giữa, cần số, phanh tay, bàn đạp
    k.noi([[.66, .5, .1, .2], [.4, .43, .1, .13], [.1, .42, .1, .12], [-.35, .43, .1, .15], [-.42, .42, .09, .13]], '#333231', .1, { e: 5, nu: 12 }); k.ong([.26, .54, 0], [.23, .67, 0], .009, .009, '#b9bec3', MA, 8); k.o(.228, .69, 0, [.024, .032, .026], '#1d1e1f', .4, 14); k.ong([-.02, .55, .045], [.14, .6, .045], .013, .015, '#262627', .1, 8)
    k.hop(.78, .37, .3, .03, .07, .1, D, .1, .4); k.hop(.76, .36, .44, .03, .13, .05, D, .1, .4)
    // ghế: hai ghế trước, băng sau
    for (const s of [1, -1]) { const x = s * .36
      k.noi([[.2, .44, .2, .05, x], [.17, .45, .25, .075, x], [-.05, .43, .255, .08, x], [-.26, .41, .25, .075, x], [-.3, .4, .2, .05, x]], GHE, .09, { e: 3.4, nu: 20 }); k.trong(new T.Matrix4().makeTranslation(x, .44, -.29).multiply(new T.Matrix4().makeRotationX(PI / 2 - .36 + PI)), () => k.noi([[-.02, 0, .2, .05], [.02, 0, .24, .07], [.3, -.005, .25, .065], [.5, .005, .21, .055], [.58, .01, .15, .04]], GHE, .09, { e: 3.2, nu: 20 }))
      k.o(-.555, 1.105, x, [.13, .09, .055], GHE, .09, 16); doi(b => k.ong([-.52, .97, x + b * .05], [-.55, 1.06, x + b * .05], .006, .006, '#b9bec3', MA, 6)); k.hop(-.05, .32, x, .4, .12, .4, D, .05) }
    k.noi([[-.72, .44, .62, .07], [-.76, .46, .66, .09], [-1.1, .43, .66, .09], [-1.2, .42, .6, .07]], GHE, .09, { e: 5, nu: 22 }); k.trong(new T.Matrix4().makeTranslation(0, .46, -1.17).multiply(new T.Matrix4().makeRotationX(PI / 2 - .42 + PI)), () => k.noi([[0, 0, .64, .06], [.05, 0, .66, .07], [.5, 0, .6, .06], [.56, 0, .56, .04]], GHE, .09, { e: 5, nu: 22 })); for (const x of [-.36, .36]) k.o(-1.42, 1.07, x, [.13, .07, .05], GHE, .09, 14)
    k.da([[[-1.4, 1.0, 0], [-1.74, 1.06, 0]], [[-1.38, .98, .62], [-1.7, 1.04, .66]]], D, .03, { nu: 2, nv: 3 })
    // gương trong xe
    k.day([[.32, 1.36, 0], [.36, 1.32, 0], [.36, 1.3, 0]], .008, D, .1, 6, 5); k.noi([[.352, 1.285, .11, .03], [.372, 1.285, .115, .034], [.385, 1.285, .09, .022]], D, .2, { e: 3, nu: 16, m: 1 })
    // dây an toàn ghế lái phụ
    k.day([[-.24, 1.18, -.66], [-.24, .8, -.71], [-.24, .4, -.72]], .008, D, .05, 6, 4)
  },
  // vô lăng
  lai(k) {
    if (k.nhe) return
    const x = .36, C = V(x, .885, .43), n = V(0, .42, -1).normalize(), q = new T.Quaternion().setFromUnitVectors(V(0, 0, 1), n), M = new T.Matrix4().compose(C, q, V(1, 1, 1))
    k.trong(M, () => {
      k.them(new T.TorusGeometry(.182, .0155, 10, 40), '#222223', .14); k.noi([[-.03, 0, .055, .045], [0, -.004, .075, .062], [.014, -.004, .06, .05]], '#2b2b2c', .14, { e: 2.6, nu: 18 }); k.o(.018, 0, 0, [.018, .013, .004], '#9aa0a5', MA, 12)
      for (const s of [1, -1]) { k.noi([[-.008, -.006, .006, .014, s * .172], [.004, -.006, .006, .016, s * .174]], '#2b2b2c', .14, { nu: 8 }); k.hop(0, .0, s * .118, .014, .034, .1, '#333436', .2); k.hop(.009, 0, s * .1, .004, .02, .04, '#5a5d61', .3) } k.hop(0, -.115, 0, .014, .11, .036, '#8d9297', KIM)
    })
    k.ong([.44, .88, x], [.66, .78, x], .035, .04, D, .1, 12)
    k.ct(() => doi(s => k.ong([.47, .885, x + s * .04], [.475, .9, x + s * .18], .007, .008, D, .2, 7)))
  },
  banhT: nhe => banhDuc(nhe, { tho: .7, gai: 10, R: .3, b: .095, vanh: .208, so: 5, chan: chau, c: '#8f959b', pb: .5, moay: .04, phu: k => { k.tien([[-.02, 0], [-.02, .2]], 0, 0, D, .05, 24); k.tien([[.05, 0], [.072, .02], [.074, .035], [.06, .045]], 0, 0, '#a9aeb3', .6, 18); k.ct(() => { for (let i = 0; i < 5; i++) { const a = (i + .5) / 5 * TAU; k.tien([[.05, 0], [.05, .009], [.066, .008], [.066, 0]], .058 * Math.sin(a), .058 * Math.cos(a), '#6d7277', KIM, 6) } k.tien([[.012, .06], [.016, .13], [.02, .13], [.02, .06]], 0, 0, '#a7acb1', KIM, 28); k.tien([[.066, .205], [.074, .212], [.066, .216]], 0, 0, '#d5d9dc', .7, 36) }) } }),
  den: { tren: 'than' }, laiX: .36, truc: [[.43, .885], [.66, .7885]], dongHo: [.583, .955, .25, .085, .38, 'kim', 180],
  // kính, đèn, cửa mở, gương
  them(o, c, nhe) {
    const them = (P, M, noi, dv = 1) => { const k = new Xe(0, nhe); P(k); const g = k.gop(); g.deleteAttribute('pb'); if (dv) g.deleteAttribute('color'); const m = new T.Mesh(g, M); noi.add(m); return m }
    const kinhBen = (k, z0, z1, ben2, s) => k.da(day1(3, t => day1(5, i => ben(tr(z0(t), z1(t), i), t * .94, -.004))), '#ffffff', 0, { nu: 9, nv: 4, mot: !!s, benPhai: s < 0 })
    const cua = new T.Group(), CO = OTO.cuaO; o.kinh = []
    if (!nhe) {
      cua.position.set(...CO); o.than.add(cua); o.cua = cua; const k = new Xe(0, 0); k.M = new T.Matrix4().makeTranslation(-CO[0], 0, -CO[2]); cuaTruoc(k, 1, c); guongNgoai(k, 1, c); cua.add(k.luoi())
      const m = them(k => { k.M = new T.Matrix4().makeTranslation(-CO[0], 0, -CO[2]); kinhBen(k, () => .79, () => CZ[1] + .03, 0, 1) }, vlKinh(), cua); o.kinh.push(m)
      const g = kinhGuong(1); g.position.set(g.position.x - CO[0], g.position.y, g.position.z - CO[2]); cua.add(g); o.than.add(kinhGuong(-1))
      const t = new T.Mesh(new T.PlaneGeometry(.2, .052), vlGuong()); t.rotation.y = PI; t.position.set(0, 1.285, .3505); o.than.add(t)
    }
    const k2 = new Xe(0, nhe); guongNgoai(k2, -1, c); if (nhe) guongNgoai(k2, 1, c); o.than.add(k2.luoi())
    o.kinh.push(them(k => { const mg = (i0, i1, f1) => k.da(day1(3, f => day1(4, i => noc(tr(i0, i1, i), f * f1, -.003))), '#ffffff', 0, { nu: 8, nv: 10 }); mg(0, 2.98, .95); mg(7.05, 8.95, .93); kinhBen(k, () => .79, () => CZ[1] + .03, 0, nhe ? 0 : -1); kinhBen(k, () => -.255, t => -.985 + t * .06, 0, 0); kinhBen(k, t => -1.01 + t * .06, t => tr(-1.36, -1.18, t), 0, 0) }, vlKinh(), o.than))
    const u = x => UX(x, 1), v = x => UX(x, 0)
    o.than.add(them(k => dan(k, [[u(.5), .748], [u(.6), .755], [UZ(1.94), .765]], [[u(.5), .7], [u(.6), .697], [UZ(1.94), .708]], '#fff', 0, .021, { m: 1, nu: 7, nv: 2 }), o.mP, o.than))
    them(k => dan(k, [[UZ(-1.84), .97], [UZ(-2.0), .978], [v(.58), .965], [v(.45), .945]], [[UZ(-1.84), .93], [UZ(-2.0), .905], [v(.58), .885], [v(.45), .89]], '#fff', 0, .017, { m: 1, nu: 9, nv: 2 }), o.mH, o.than)
    // xi nhan: trước, sau từng bên
    for (const [s, M] of [[1, o.mXT], [-1, o.mXP]]) them(k => { const z = { mot: 1, benPhai: s < 0, m: 1, nu: 3, nv: 1 }; dan(k, [[UZ(1.86), .782], [UZ(1.68), .83]], [[UZ(1.86), .75], [UZ(1.68), .806]], '#fff', 0, .02, z); dan(k, [[UZ(-2.08), .88], [v(.52), .86]], [[UZ(-2.08), .857], [v(.52), .848]], '#fff', 0, .02, z) }, M, o.than)
  }
}
const GZ = .7, GY = 1.0
const guongNgoai = (k, s, c) => { const x = s * .93; k.noi([[GZ + .02, .965, .05, .02, s * .83], [GZ, .965, .05, .018, s * .8]], D, .15, { nu: 8, m: 1 }); k.ong([GZ, .96, s * .79], [GZ, .975, s * .87], .02, .022, D, .15, 8); k.noi([[GZ - .035, GY, .098, .062, x], [GZ, GY, .1, .066, x], [GZ + .05, GY - .003, .078, .052, x - s * .008], [GZ + .08, GY - .006, .04, .026, x - s * .015]], c, SON, { e: 3, nu: 20 }) }
const kinhGuong = s => { const h = new T.Shape(), w = .086, y = .05, r = .025; h.moveTo(-w + r, -y); h.lineTo(w - r, -y); h.quadraticCurveTo(w, -y, w, -y + r); h.lineTo(w, y - r); h.quadraticCurveTo(w, y, w - r, y); h.lineTo(-w + r, y); h.quadraticCurveTo(-w, y, -w, y - r); h.lineTo(-w, -y + r); h.quadraticCurveTo(-w, -y, -w + r, -y); const g = new T.ShapeGeometry(h), U = g.attributes.uv, P = g.attributes.position; for (let i = 0; i < U.count; i++) U.setXY(i, .5 + P.getX(i) * 5, .5 + P.getY(i) * 9); const m = new T.Mesh(g, vlGuong()); m.rotation.y = PI; m.position.set(s * .93, GY, GZ - .0375); return m }
