// Trường tiểu học Lê Lợi: bề ngoài giữ như cũ (truong_hoc.js, canh2.js), dãy cuối sân thay bằng bản vào được khi lại gần.
// Vị trí sân, ba dãy, mái che xanh theo ảnh vệ tinh. Tự thêm: bên trong lớp, thư viện xanh dưới mái che, trống trường, ô nhảy lò cò, đồ Tết.
// Khung: x hướng ra đường (gốc ở tim đường s 2081), z theo chiều s tăng.
import * as T from 'three'
import * as D from './main.js'
import { dangKy } from './khu_vuc.js'
import { VIEC, NOI_THEM } from './dang_ky.js'
import { O, Xay, LoiDi, dayNha, matNha, muonVan, traVan, uDemT } from './nha_truong.js'
import { GomDo, mt, lopTieuHoc, phongVe, giaNha, trongTruong, dui, tiengTrong } from './lop_hoc.js'
import { voNha, suyS } from './truong_c3.js'
const { V, M, at } = D, PI = Math.PI
const [P0, T0] = at(2081)
export const S1 = new T.Matrix4().makeBasis(V(T0.z, 0, -T0.x), V(0, 1, 0), V(T0.x, 0, T0.z)).setPosition(P0.x, 0, P0.z)
const diem = (x, z, y = 0) => V(x, y, z).applyMatrix4(S1), I0 = new T.Matrix4()
const DAY = { m: matNha(1, 0, -56, 21), n: 14, bw: 50 / 14, sau: 7.9, hl: 2.1, h: 3.5, tang: 2, y0: .3, tuong: '#efcf82', cot: '#e8c878', cua: '#2f6fb0', chan: '#d9b468', san: '#d8d0bd', lan: '#efe2bd', mai: 'hoi', mauMai: '#c46a4c', gio: '#efcf82', cMai: 1.8, thang: [6], len: 2 }
const MO = [{ t: 0, i: 4, ten: 5, trong: k => lopTieuHoc(k), mau: '#fbf3da', chan: '#8cc0e0' }, { t: 0, i: 7, ten: 6, trong: k => lopTieuHoc(k, { up: true }), mau: '#f6f3e2', chan: '#a8d08c' }, { t: 1, i: 4, ten: 7, trong: k => lopTieuHoc(k, { up: true }), mau: '#fdf0e2', chan: '#f0b878' }, { t: 1, i: 7, ten: 8, trong: phongVe, mau: '#f4f4ec', chan: '#d8a8c0' }]
DAY.mo = MO
const L1 = new LoiDi(S1, [-64.5, -30, -20, 24])
L1.khaiSan()

const MC = [-32, -23, -18.4, -12.8] // mái che thư viện xanh: x0, x1, z0, z1
const TRONG = [-51.2, 3.4]
const sanChoi = (X, Do) => {
  X.dat(S1); const [x0, x1, z0, z1] = MC, xm = (x0 + x1) / 2
  // mái vòm tôn xanh trên khung thép
  const N = 8, y = i => 2.75 + .75 * Math.sin(i / N * PI); for (let i = 0; i < N; i++) { const a = z0 + (z1 - z0) * i / N, b = z0 + (z1 - z0) * (i + 1) / N; X.q('ton', [x1, y(i), a], [x0, y(i), a], [x0, y(i + 1), b], [x1, y(i + 1), b], '#3f9a7a') } for (let j = 0; j < 4; j++) { const x = x0 + .3 + (x1 - x0 - .6) * j / 3; for (const z of [z0 + .1, z1 - .1]) { X.ong('at', [x, 0, z], [x, 2.75, z], .045, .045, '#e8ecec', 6); L1.tron(x, z, .08) } for (let i = 0; i < N; i++) X.ong('at', [x, y(i) - .03, z0 + (z1 - z0) * i / N], [x, y(i + 1) - .03, z0 + (z1 - z0) * (i + 1) / N], .025, .025, '#e8ecec', 4) }
  X.q('at', [x0, .075, z1], [x1, .075, z1], [x1, .075, z0], [x0, .075, z0], '#9fc88a', O.gach)
  // biển treo, giá sách hình ngôi nhà, chiếu, ghế nấm
  X.hop('at', xm - 1.7, xm + 1.7, 2.25, 2.72, z1 - .12, z1 - .08, '#2f8a4c'); X.tam(O.ten(3), '+z', xm, 2.485, z1 - .07, 1.7, .44, '#ffffff', .3); for (const s of [-1, 1]) X.tam(O.tranh(s > 0 ? 0 : 5), '+z', xm + s * 1.26, 2.485, z1 - .07, .5, .38)
  ;[[x0 + 1.4, 0, '#e8b030'], [x0 + 3.5, 0, '#3f8fd0'], [x0 + 5.6, 0, '#e0605a'], [x0 + 7.6, 0, '#4fae5a']].forEach(([x, a, c]) => { giaNha(X, S1, mt(x, .07, z0 + .5, a), c); L1.can(-1, I0, x - .75, z0 + .3, x + .75, z0 + .7) }); X.dat(S1)
  for (const x of [xm - 2.2, xm + 2.2]) { X.tam(O.chieu, '+y', x, .085, z0 + 2.9, 2.6, 1.9); X.hop('at', x - .5, x + .5, .3, .34, z0 + 2.6, z0 + 3.2, '#d9b478', { o: O.go }); for (const a of [-.42, .42]) X.hop('at', x + a - .03, x + a + .03, .08, .3, z0 + 2.64, z0 + 3.16, '#a8713f'); for (const [a, b, m] of [[-.2, .1, '#d8322a'], [.22, -.1, '#2f6fb0']]) X.hop('at', x + a - .12, x + a + .12, .34, .37, z0 + 2.9 + b - .09, z0 + 2.9 + b + .09, m); L1.can(-1, I0, x - .5, z0 + 2.6, x + .5, z0 + 3.2) }
  for (let i = 0; i < 6; i++) { const x = x0 + .9 + i * 1.44, z = z1 - .7 + (i % 2) * .15; Do.them('nam', mt(x, .07, z, i).premultiply(S1), ['#e85a4a', '#f2b83a', '#5fae6a', '#5a9fe0', '#e88ab0', '#f2884a'][i]); L1.tron(x, z, .2) }
  for (const [x, z] of [[x0 - .5, z0 + .6], [x1 + .5, z0 + .6], [x0 - .5, z1 - .5], [x1 + .5, z1 - .5], [-53.2, -9], [-53.2, -5.2], [-53.2, 8.5], [-53.2, 12], [-53.2, -13], [-53.2, 16]]) { Do.them('chau', mt(x, 0, z, x + z, 1.15).premultiply(S1)); L1.tron(x, z, .25) }
  for (let i = 0; i < 5; i++) Do.them('long', mt(x0 + .8 + i * 1.85, 2.76, z1 - .1, i, .9).premultiply(S1))
  // ô nhảy lò cò kẻ vôi
  const net = (a, b, c, d) => X.q('at', [a, .072, d], [c, .072, d], [c, .072, b], [a, .072, b], '#f6f4ea'), o = (x, z, s = .7) => { net(x, z, x + s, z + .05); net(x, z + s, x + s, z + s + .05); net(x, z, x + .05, z + s); net(x + s, z, x + s + .05, z + s) }; for (let i = 0; i < 8; i++) if (i % 3 === 2) { o(-38 - i * .7, 5.65); o(-38 - i * .7, 6.35) } else o(-38 - i * .7, 6)
  // trống trường trước hiên
  trongTruong(X, S1, mt(TRONG[0], .06, TRONG[1], PI / 2)); L1.can(-1, mt(TRONG[0], 0, TRONG[1], PI / 2), -.45, -.45, .45, .45)
}
let duiT = null, tDanh = 9
const datDui = k => { if (!duiT) return; duiT.matrix.copy(S1).multiply(mt(TRONG[0], .06, TRONG[1], PI / 2)).multiply(mt(.1, 1.0, .78 - .06 * k, 0, 1, -.35 - .75 * k)); duiT.matrixWorldNeedsUpdate = true }
const bao = (x0, z0, x1, z1) => { const P = [[x0, z0], [x1, z0], [x1, z1], [x0, z1]].map(p => diem(...p)); return [Math.min(...P.map(p => p.x)), Math.min(...P.map(p => p.z)), Math.max(...P.map(p => p.x)), Math.max(...P.map(p => p.z))] }
dangKy({
  ma: 'tieuhoc', hop: bao(-64, -29, -22, 21), gan: 34, xa: 62,
  *dung(k) {
    const vlT = muonVan(), X = new Xay(), Do = new GomDo(); L1.xoa(); k.don = () => { traVan(); voNha('v2', true); duiT = null }
    yield* dayNha(X, L1, DAY.m, DAY); sanChoi(X, Do); yield
    X.dat(S1); for (let i = 0; i < 14; i++) if (i % 2) Do.them('long', mt(-54.9, .3 + 3.5 - .16, 21 - (i + .5) * DAY.bw, i).premultiply(S1))
    X.hop('at', -53.86, -53.8, 4.0, 4.75, -2.6, 5.4, '#b80f18'); X.tam(O.tet, '+x', -53.78, 4.37, 1.4, 7.8, .7, '#ffffff', .4)
    X.ra(k.G, vlT); duiT = new T.Mesh(dui(), vlT); duiT.userData.khongChan = true; duiT.matrixAutoUpdate = false; k.G.add(duiT); datDui(0); Do.ra(k.G, vlT); L1.khaiTuong()
  },
  hienXong(k) { voNha('v2', false); k.buoc = dt => { uDemT.value = M.den.emissiveIntensity > 1 ? 1 : 0; voNha('v2', false); if (tDanh < .5) { tDanh += dt; datDui(Math.max(0, 1 - Math.abs(tDanh - .07) / .1)) } } }
})
dangKy({
  ma: 'tieuhoc-trong', hop: bao(-64, -12.5, -54, 8), gan: 13, xa: 30,
  *dung(k) {
    const vlT = muonVan(), Do = new GomDo(), X = new Xay(), c = DAY; k.don = () => { traVan(); L1.bo('trong') }
    for (const p of MO) { const m = c.m.clone().multiply(mt(p.i * c.bw, c.y0 + p.t * c.h + .006, 0)), mS = S1.clone().multiply(m); X.dat(mS); L1.ten = 'trong'; p.trong({ X, G: Do, w: c.bw * 2, sau: c.sau, h: c.h - .15, dat: q => q.premultiply(mS), can: (a, b, e, f) => L1.can(p.t, m, a, b, e, f) }); L1.ten = null; yield }
    X.ra(k.G, vlT, false); Do.ra(k.G, vlT)
  }
})
VIEC.push({ gan: () => { if (!duiT) return false; const p = window.LANG.DTD.S, [x, z] = L1.ve(p.x, p.z); return Math.hypot(x - TRONG[0], z - TRONG[1]) < 2 }, chu: 'Đánh trống trường', lam: k => { tDanh = 0; tiengTrong(k.loa()) } })
NOI_THEM.push({ ten: 'Sân trường cấp 1', ...suyS(diem(-22, 5), 2081), y: -90 })
