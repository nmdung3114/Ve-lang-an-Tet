// Đồ đạc trong phòng học, dùng chung cho các trường: bàn ghế, bảng, tủ sách, máy tính, đồ trang trí Tết.
// Mỗi hàm phòng nhận k = {X: Xay, G: chỗ gom đồ nhân bản, w, sau, h, dat(m), can(x0,z0,x1,z1)}; khung phòng: x 0..w, y từ mặt sàn, z 0 (cửa) .. -sau.
// Bảng ở vách x = 0, học sinh ngồi nhìn về phía -x. Tự thêm hoàn toàn: chưa có ảnh trong lớp của trường thật.
import * as T from 'three'
import { Xay, O, nhanRa } from './nha_truong.js'
const V = (x, y, z) => new T.Vector3(x, y, z), PI = Math.PI
const GO = '#c08a52', GO2 = '#a8713f'
const mt = (x, y, z, ry = 0, s = 1, rx = 0, rz = 0) => new T.Matrix4().compose(V(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz, 'YXZ')), Array.isArray(s) ? V(...s) : V(s, s, s))
export { mt }

// ===== khuôn đồ nhân bản: mặt nhìn về -x =====
const K = {
  // bàn đôi trung học, có hộc sách
  ban: X => { X.hop('at', -.24, .24, .71, .745, -.6, .6, GO, { o: O.go }); X.hop('at', -.2, .2, .55, .57, -.56, .56, GO2, { o: O.go, bo: 'pq' }); X.hop('at', -.215, -.2, .4, .71, -.56, .56, GO, { o: O.go, bo: 'ptsnd' }); for (const z of [-.55, .55]) { for (const x of [-.2, .2]) X.hop('at', x - .018, x + .018, 0, .71, z - .018, z + .018, '#5c6a72', { bo: 'nd' }); X.hop('at', -.2, .2, .1, .13, z - .015, z + .015, '#5c6a72', { bo: 'd' }) } },
  bang: X => { X.hop('at', -.14, .14, .42, .45, -.58, .58, GO, { o: O.go }); for (const z of [-.5, .5]) { for (const x of [-.11, .11]) X.hop('at', x - .016, x + .016, 0, .42, z - .016, z + .016, '#5c6a72', { bo: 'nd' }); X.hop('at', -.11, .11, .08, .105, z - .013, z + .013, '#5c6a72', { bo: 'd' }) } },
  // bàn ghế tiểu học, thấp, nhiều màu (màu do bản sao)
  banNho: X => { X.hop('at', -.22, .22, .5, .53, -.55, .55, '#f3e6c8', { o: O.go }); X.hop('at', -.19, .19, .36, .375, -.5, .5, '#d8c8a8', { bo: 'pq' }); for (const z of [-.5, .5]) { for (const x of [-.18, .18]) X.hop('at', x - .02, x + .02, 0, .5, z - .02, z + .02, '#ffffff', { bo: 'nd' }); X.hop('at', -.18, .18, .06, .1, z - .018, z + .018, '#ffffff', { bo: 'd' }) } },
  gheNho: X => { X.hop('at', -.15, .15, .28, .305, -.15, .15, '#ffffff'); X.hop('at', .13, .155, .305, .56, -.14, .14, '#ffffff'); for (const z of [-.12, .12]) for (const x of [-.12, .12]) X.hop('at', x - .014, x + .014, 0, .28, z - .014, z + .014, '#8a9298', { bo: 'nd' }) },
  // máy tính trên bàn dài: một chỗ ngồi rộng 0,9 m
  may: X => { X.hop('at', -.3, .3, .72, .75, -.45, .45, '#d9c7a4', { o: O.go }); for (const z of [-.43, .43]) X.hop('at', -.28, .28, 0, .72, z - .015, z + .015, '#c9b58e', { o: O.go, bo: 'nd' }); X.hop('at', -.3, -.285, .3, .72, -.43, .43, '#c9b58e', { o: O.go, bo: 'nd' }); X.hop('at', -.2, -.165, .86, 1.2, -.27, .27, '#1d2024', { bo: 'p' }); X.tam(O.man, '+x', -.163, 1.03, 0, .53, .33); X.hop('at', -.2, -.17, .77, .87, -.04, .04, '#1d2024'); X.hop('at', -.26, -.1, .75, .765, -.12, .12, '#1d2024', { bo: 'd' }); X.tam(O.phim, '+y', .1, .757, .02, .16, .44); X.hop('at', -.2, .18, .75, 1.12, .32, .42, '#2a2d32', { bo: 'd' }); X.hop('at', .06, .12, .75, .775, -.33, -.28, '#1d2024', { bo: 'd' }) },
  dau: X => { X.ong('at', [0, 0, 0], [0, .42, 0], .15, .13, '#d8322a', 8); X.hop('at', -.14, .14, .42, .44, -.14, .14, '#d8322a') },
  // quạt trần, đèn tuýp, đèn lồng, chậu cây
  quat: X => { X.ong('at', [0, 0, 0], [0, -.42, 0], .014, .014, '#e8e8e4', 5); X.ong('at', [0, -.42, 0], [0, -.52, 0], .1, .08, '#e8e8e4', 8); for (let i = 0; i < 3; i++) { const a = i * 2.094, c = Math.cos(a), s = Math.sin(a), n = [-s * .07, 0, c * .07]; X.q('at', [c * .1 - n[0], -.47, s * .1 - n[2]], [c * .62 - n[0], -.46, s * .62 - n[2]], [c * .62 + n[0], -.48, s * .62 + n[2]], [c * .1 + n[0], -.48, s * .1 + n[2]], '#dfe5e8') } },
  tuyp: X => { X.hop('at', -.62, .62, -.09, -.02, -.05, .05, '#e9ecee', { bo: 'n' }); X.ong('at', [-.58, -.115, 0], [.58, -.115, 0], .02, .02, '#ffffff', 5, 1) },
  long: X => { X.ong('at', [0, 0, 0], [0, -.1, 0], .006, .006, '#8a5a2a', 3); const P = [[.07, -.1], [.15, -.16], [.175, -.24], [.15, -.32], [.07, -.38]]; for (let i = 0; i < 4; i++) X.ong('at', [0, P[i][1], 0], [0, P[i + 1][1], 0], P[i][0], P[i + 1][0], i % 3 ? '#e0201c' : '#c41616', 9, .7, false); X.ong('at', [0, -.08, 0], [0, -.11, 0], .075, .075, '#e8b030', 8); X.ong('at', [0, -.375, 0], [0, -.4, 0], .07, .07, '#e8b030', 8); X.ong('at', [0, -.4, 0], [0, -.62, 0], .022, .03, '#d8261c', 5) },
  chau: X => { X.ong('at', [0, 0, 0], [0, .34, 0], .15, .21, '#a5563c', 9); X.ong('at', [0, .3, 0], [0, .62, 0], .025, .02, '#5c4630', 4); for (let i = 0; i < 4; i++) { const a = i * PI / 4, c = Math.cos(a) * .42, s = Math.sin(a) * .42; X.q('at', [-c, .34, -s], [c, .34, s], [c, 1.14, s], [-c, 1.14, -s], ['#4f8a3a', '#3f7634', '#5c9a44', '#47803a'][i], O.la) } X.q('at', [-.4, .82, .4], [.4, .82, .4], [.4, .86, -.4], [-.4, .86, -.4], '#5c9a44', O.la) },
  hoa: X => { X.ong('at', [0, 0, 0], [0, .2, 0], .05, .07, '#3f7fb0', 7); for (let i = 0; i < 9; i++) { const a = i * 2.4, q = .05 + .012 * i, x = q * Math.cos(a), z = q * Math.sin(a), y = .36 + .02 * (i % 3); X.ong('at', [x * .3, .18, z * .3], [x, y, z], .004, .004, '#4a7a3a', 3); X.hop('at', x - .03, x + .03, y, y + .05, z - .03, z + .03, ['#ff7ea8', '#ffd23f', '#e8323a'][i % 3]) } },
  xo: X => { X.ong('at', [0, 0, 0], [0, .26, 0], .11, .15, '#3f7fd0', 8, 0, false) },
  choi: X => { X.ong('at', [0, .1, 0], [.18, 1.15, 0], .012, .012, '#c8a060', 4); X.q('at', [-.16, 0, 0], [.12, 0, 0], [.05, .3, 0], [0, .3, 0], '#b8904a') },
  nam: X => { X.ong('at', [0, 0, 0], [0, .3, 0], .1, .08, '#f2e8d2', 7); X.ong('at', [0, .27, 0], [0, .34, 0], .24, .2, '#ffffff', 10); X.ong('at', [0, .34, 0], [0, .42, 0], .2, .07, '#ffffff', 10) }
}
// gom đồ nhân bản; xong thì ra(G, vật liệu)
export class GomDo {
  constructor() { this.L = {} }
  them(k, m, mau) { if (mau) m.mau = new T.Color(mau); (this.L[k] = this.L[k] || []).push(m) }
  ra(G, at) { for (const k in this.L) { const X = new Xay(); K[k](X); nhanRa(G, X.hinh('at'), at, this.L[k], { mau: true, bong: k === 'chau' || k === 'nam' }) } this.L = {} }
}

// ===== phần dùng lại trong các phòng =====
const treo = (k, o, z, y, w, h, s = .4) => { k.X.tam(o, '+x', .125, y, z, w, h, '#ffffff', s) } // vách bảng
const treoSau = (k, o, z, y, w, h, s = .4) => k.X.tam(o, '-x', k.w - .125, y, z, w, h, '#ffffff', s)
const denQuat = (k, nx = 2) => { for (let i = 0; i < nx; i++) for (const u of [.28, .74]) { k.G.them('tuyp', k.dat(mt(k.w * (i + .5) / nx, k.h - .02, -k.sau * u, PI / 2))) } for (let i = 0; i < nx; i++) k.G.them('quat', k.dat(mt(k.w * (i + .5) / nx, k.h, -k.sau * .5, i))) }
const dayCo = (k, x0, z0, x1, z1, y, n) => { const M = ['#d8322a', '#f2b020', '#2f9a4c', '#3f6fd0', '#e8609a']; let p = null; for (let i = 0; i <= n; i++) { const t = i / n, q = [x0 + (x1 - x0) * t, y - .9 * t * (1 - t), z0 + (z1 - z0) * t]; if (p) { const a = p, dx = (q[0] - a[0]) * .8, dz = (q[2] - a[2]) * .8; k.X.q('at', [a[0] + dx * .5, a[1] - .26, a[2] + dz * .5], [a[0] + dx * .5 + .001, a[1] - .26, a[2] + dz * .5], [a[0] + dx, (a[1] + q[1]) / 2, a[2] + dz], [a[0], a[1], a[2]], M[i % 5], O.trang, .3) } p = q } }
const lich = k => { k.X.tam(O.anh(7), '-z', 2.94, 1.75, -.215, .46, .35, '#ffffff', .4) }
// bảng, khẩu hiệu, cờ, bàn giáo viên
const dauLop = (k, bang, o = {}) => {
  const { X } = k, zm = -k.sau / 2, y = o.y || 1.62
  X.tam(bang, '+x', .14, y, zm, 3.5, 1.26, '#ffffff', .45); X.hop('at', .1, .24, y - .7, y - .66, zm - 1.75, zm + 1.75, GO2, { o: O.go })
  treo(k, O.co, zm, y + 1.02, .72, .48); treo(k, O.tienhoc, zm + 1.75, y + .98, 2.1, .2); treo(k, O.thidua, zm - 1.75, y + .98, 2.1, .2)
  treo(k, O.doi1, zm + 2.12, y, .3, 1.16); treo(k, O.doi2, zm - 2.12, y, .3, 1.16)
  X.hop('at', .1, 1.35, 0, .12, zm - 2.6, zm + 2.3, '#c9ab86', { o: O.gach, bo: 'dq' })
  // bàn giáo viên phủ khăn, lọ hoa
  const z = -k.sau + 1.25; X.hop('at', 1.5, 2.1, 0, .76, z - .6, z + .6, '#2f6fb0', { bo: 'd' }); X.hop('at', 1.46, 2.14, .76, .78, z - .64, z + .64, '#f4f0e4'); k.can(1.46, z - .64, 2.14, z + .64); k.G.them('hoa', k.dat(mt(1.75, .78, z + .3))); X.hop('at', 1.62, 1.86, .78, .83, z - .4, z - .1, '#c8322a')
  k.G.them('dau', k.dat(mt(1.1, .12, z)), '#7a9ad8')
}

// ===== lớp trung học: up = ghế úp lên bàn vì nghỉ Tết =====
export const lopTrungHoc = (k, o = {}) => {
  dauLop(k, O.bang12); denQuat(k)
  const cot = [-1.25, -k.sau / 2 + .12, -k.sau + 1.0]
  for (let i = 0; i < 4; i++) { const x = 3.05 + i * 1.12; if (x > k.w - .7) break; for (const z of cot) { if (i === 0 && z === cot[2]) continue; k.G.them('ban', k.dat(mt(x, 0, z))); k.G.them('bang', k.dat(o.up ? mt(x + .02, 1.195, z, 0, 1, PI) : mt(x + .5, 0, z))); k.can(x - .24, z - .6, x + (o.up ? .24 : .64), z + .6) } }
  treoSau(k, O.tin, -k.sau * .5, 1.75, 2.2, 1.1); treoSau(k, O.anh(o.b || 0), -1.3, 1.75, 1.25, .94); treoSau(k, O.anh(2), -k.sau + 1.2, 1.75, 1.25, .94); treoSau(k, O.dongho, -k.sau * .5, 2.72, .4, .4)
  lich(k); dayCo(k, .3, -.4, k.w - .3, -k.sau + .4, k.h - .1, 26); dayCo(k, .3, -k.sau + .4, k.w - .3, -.4, k.h - .1, 26)
  for (const [x, z] of [[2.4, -1.4], [k.w - 1.2, -1.4], [2.4, -k.sau + 1.4], [k.w - 1.2, -k.sau + 1.4]]) k.G.them('long', k.dat(mt(x, k.h, z, x)))
  k.G.them('xo', k.dat(mt(k.w - .4, 0, -k.sau + .5))); k.G.them('choi', k.dat(mt(k.w - .75, 0, -k.sau + .32)))
}
export const phongTin = k => {
  treo(k, O.xanh, -k.sau / 2, 2.62, 2.8, .33); k.X.tam(O.trang, '+x', .14, 1.72, -k.sau / 2, 2.6, 1.3, '#f6f8f8', .5); k.X.hop('at', .1, .2, 1.02, 1.07, -k.sau / 2 - 1.3, -k.sau / 2 + 1.3, '#8a9298')
  treo(k, O.co, -k.sau / 2 + 2.3, 2.3, .72, .48); denQuat(k)
  for (let i = 0; i < 4; i++) { const x = 2.75 + i * 1.3; if (x > k.w - .75) break; for (const z0 of [-.95, -k.sau + .75 + 1.8]) { for (let j = 0; j < 3; j++) { const z = z0 - j * .9; k.G.them('may', k.dat(mt(x, 0, z))); k.G.them('dau', k.dat(mt(x + .5, 0, z)), '#3f7fd0') } k.can(x - .3, z0 - 2.25, x + .62, z0 + .45) } }
  k.X.hop('at', 1.1, 1.7, 0, .76, -k.sau + .6, -k.sau + 1.8, '#d9c7a4', { o: O.go, bo: 'd' }); k.can(1.1, -k.sau + .6, 1.7, -k.sau + 1.8); k.X.hop('at', 1.25, 1.55, .76, 1.0, -k.sau + .8, -k.sau + 1.2, '#e4e6e6'); k.G.them('hoa', k.dat(mt(1.4, .76, -k.sau + 1.5)))
  treoSau(k, O.tet, -k.sau / 2, 2.55, 3.4, .42); treoSau(k, O.anh(3), -1.6, 1.7, 1.3, .98); treoSau(k, O.anh(1), -k.sau + 1.6, 1.7, 1.3, .98); treoSau(k, O.dongho, -k.sau / 2, 1.9, .42, .42); lich(k)
  k.X.hop('at', k.w - .35, k.w - .12, k.h - .42, k.h - .14, -k.sau / 2 - .45, -k.sau / 2 + .45, '#f4f6f6') // điều hoà
}
// giá sách hai mặt dọc theo z, cao c
const giaSach = (k, x, z0, z1, c, haiMat = true) => {
  const { X } = k, n = Math.round((c - .1) / .36); X.hop('at', x - .2, x + .2, 0, .08, z0, z1, GO2, { o: O.go }); for (let i = 1; i <= n; i++) X.hop('at', x - .2, x + .2, i * .36 + .04, i * .36 + .065, z0, z1, GO2, { o: O.go, bo: '' })
  X.hop('at', x - .2, x + .2, 0, n * .36 + .09, z0 - .025, z0, GO, { o: O.go }); X.hop('at', x - .2, x + .2, 0, n * .36 + .09, z1, z1 + .025, GO, { o: O.go })
  const m = Math.max(1, Math.round((z1 - z0) / 1.25)); for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) for (const s of haiMat ? [1, -1] : [1]) X.tam((i + j) % 2 ? O.sach : O.sach2, s > 0 ? '+x' : '-x', x + s * .12, i * .36 + .23, z0 + (z1 - z0) * (j + .5) / m, (z1 - z0) / m - .02, .29, '#ffffff', .4)
  k.can(x - .2, z0, x + .2, z1)
}
export const thuVien = k => {
  denQuat(k); giaSach(k, .34, -k.sau + .4, -.5, 1.95, false); for (const x of [k.w - .5, k.w - 1.95]) giaSach(k, x, -k.sau + .5, -2.6, 1.95, x < k.w - 1)
  k.X.tam(O.tet, '+x', .13, 2.62, -k.sau / 2, 3.2, .4, '#ffffff', .4)
  for (const z of [-k.sau * .36, -k.sau * .74]) { const x = k.w * .4; k.X.hop('at', x - 1.1, x + 1.1, .7, .74, z - .5, z + .5, '#d9b478', { o: O.go }); for (const a of [-1, 1]) for (const b of [-.42, .42]) k.X.hop('at', x + a - .03, x + a + .03, 0, .7, z + b - .03, z + b + .03, GO2, { bo: 'nd' }); k.can(x - 1.1, z - .5, x + 1.1, z + .5)
    for (const a of [-.7, 0, .7]) for (const b of [-.74, .74]) k.G.them('dau', k.dat(mt(x + a, 0, z + b)), '#e0b060'); k.G.them('hoa', k.dat(mt(x, .74, z))); for (const [a, b, m] of [[-.6, .2, '#d8322a'], [.55, -.2, '#2f6fb0'], [.5, .24, '#2f8a4c']]) k.X.hop('at', x + a - .14, x + a + .14, .74, .775, z + b - .1, z + b + .1, m, { bo: 'd' }) }
  // bàn thủ thư cạnh cửa, giá báo
  k.X.hop('at', 2.7, 3.9, 0, .8, -1.15, -.65, '#b98452', { o: O.go, bo: 'd' }); k.can(2.7, -1.15, 3.9, -.65); k.X.hop('at', 3.0, 3.3, .8, .92, -1, -.8, '#2f6fb0'); k.G.them('hoa', k.dat(mt(3.6, .8, -.9)))
  for (const x of [1.6, k.w - 1.25]) k.G.them('chau', k.dat(mt(x === 1.6 ? .75 : x, 0, x === 1.6 ? -.32 : -.5, 1))); lich(k)
  for (const x of [k.w * .25, k.w * .6]) k.G.them('long', k.dat(mt(x, k.h, -k.sau * .5, x)))
}
export const phongDoan = k => {
  const zm = -k.sau / 2; treo(k, O.co, zm, 2.2, 1.5, 1); treo(k, O.tet, zm, 2.98, 3.2, .38); treo(k, O.doi1, zm + 1.2, 2.0, .34, 1.3); treo(k, O.doi2, zm - 1.2, 2.0, .34, 1.3); denQuat(k)
  // bàn họp dài phủ khăn, ghế đẩu
  const x = k.w * .5; k.X.hop('at', x - 1.7, x + 1.7, 0, .76, zm - .55, zm + .55, '#b8202a', { bo: 'd' }); k.X.hop('at', x - 1.75, x + 1.75, .76, .785, zm - .6, zm + .6, '#e8dcc0', { o: O.go }); k.can(x - 1.75, zm - .6, x + 1.75, zm + .6)
  for (let i = 0; i < 5; i++) for (const s of [-1, 1]) k.G.them('dau', k.dat(mt(x - 1.4 + i * .7, 0, zm + s * .85)), '#2f6fb0'); k.G.them('hoa', k.dat(mt(x, .785, zm)))
  for (let i = 0; i < 6; i++) k.X.ong('at', [x - 1.2 + i * .45, .785, zm + (i % 2 ? .3 : -.3)], [x - 1.2 + i * .45, .86, zm + (i % 2 ? .3 : -.3)], .03, .036, '#f6f6f0', 7)
  // tủ cúp, cờ thi đua, trống đội
  k.X.hop('at', k.w - .55, k.w - .12, 0, 1.9, zm - 1.2, zm + 1.2, GO2, { o: O.go, bo: 'dp' }); for (const y of [.75, 1.3]) for (let i = 0; i < 5; i++) { const z = zm - .95 + i * .47, c = i % 2 ? '#e8b83a' : '#d8dcde'; k.X.ong('at', [k.w - .62, y, z], [k.w - .62, y + .1, z], .05, .02, c, 6); k.X.ong('at', [k.w - .62, y + .1, z], [k.w - .62, y + .27, z], .03, .08, c, 7) } for (const y of [.72, 1.27]) k.X.hop('at', k.w - .74, k.w - .55, y, y + .03, zm - 1.2, zm + 1.2, GO, { o: O.go }); k.can(k.w - .74, zm - 1.2, k.w - .12, zm + 1.2)
  treoSau(k, O.tin, zm, 2.5, 2.2, .95)
  for (let i = 0; i < 3; i++) { const z = -k.sau + .55, X0 = 1.0 + i * .62; k.X.ong('at', [X0, .5, z], [X0, .72, z], .2, .2, ['#d8322a', '#2f6fb0', '#e8b030'][i], 10); k.X.ong('at', [X0, 0, z], [X0, .5, z], .03, .03, '#9aa2a6', 4); } k.can(.7, -k.sau + .2, 2.5, -k.sau + .8)
  for (let i = 0; i < 3; i++) { const a = [k.w - .4, 0, -k.sau + .45 + i * .16]; k.X.ong('at', a, [a[0] - .15, 2.3, a[2]], .016, .014, '#d9bd7a', 4); k.X.q('at', [a[0] - .75, 1.6, a[2]], [a[0] - .12, 1.7, a[2]], [a[0] - .14, 2.2, a[2]], [a[0] - .74, 2.05, a[2]], '#ffffff', O.co) } k.can(k.w - .6, -k.sau + .2, k.w - .1, -k.sau + .95)
  lich(k); k.G.them('chau', k.dat(mt(.5, 0, -k.sau + .55 + .0, 1))); k.G.them('chau', k.dat(mt(k.w - .5, 0, -.55, 1))); for (const u of [.3, .7]) k.G.them('long', k.dat(mt(k.w * u, k.h, zm, u)))
}
// ===== tiểu học =====
const dayTranh = (k, x0, x1, z, y, n) => { let p = null; for (let i = 0; i < n; i++) { const t = (i + .5) / n, x = x0 + (x1 - x0) * t, yy = y - .5 * t * (1 - t); k.X.tam(O.tranh(i % 8), '+z', x, yy - .27, z, .62, .47, '#ffffff', .35); k.X.hop('at', x - .02, x + .02, yy - .06, yy + .02, z - .015, z + .015, '#e8b030'); if (p) k.X.ong('at', p, [x, yy, z], .004, .004, '#6a5a48', 3); p = [x, yy, z] } }
const MN = ['#3f8fd0', '#e8a020', '#4fae5a', '#e0605a']
export const lopTieuHoc = (k, o = {}) => {
  dauLop(k, O.bang1, { y: 1.5 }); denQuat(k)
  const cot = [-1.3, -k.sau / 2 + .1, -k.sau + 1.1]; for (let i = 0; i < 4; i++) { const x = 3.0 + i * 1.02; if (x > k.w - .75) break; cot.forEach((z, j) => { if (i === 0 && j === 2) return; k.G.them('banNho', k.dat(mt(x, 0, z)), MN[(i + j) % 4]); for (const q of [-.28, .28]) k.G.them('gheNho', k.dat(o.up ? mt(x + .1, .835, z + q, 0, 1, PI) : mt(x + .42, 0, z + q, .1 * q)), MN[(i + j + 1) % 4]); k.can(x - .22, z - .55, x + (o.up ? .22 : .58), z + .55) }) }
  treoSau(k, O.anh(5), -1.5, 1.6, 1.5, 1.12); treoSau(k, O.anh(6), -k.sau / 2, 1.6, 1.5, 1.12); treoSau(k, O.anh(4), -k.sau + 1.5, 1.6, 1.5, 1.12); treoSau(k, O.dongho, -k.sau / 2, 2.5, .4, .4)
  dayTranh(k, .6, k.w - .6, -k.sau * .5, k.h - .35, 9)
  // góc đọc sách: giá thấp, chiếu
  giaSach(k, k.w - .38, -1.2, -.4, 1.05, false); k.X.tam(O.chieu, '+y', k.w - 1.3, .02, -k.sau + .9, 1.5, 1.3, '#ffffff', .4)
  for (const [x, z] of [[2.2, -1.2], [k.w - 1.1, -k.sau + 1.2], [k.w - 1.1, -1.2]]) k.G.them('long', k.dat(mt(x, k.h, z, x))); k.G.them('chau', k.dat(mt(.5, 0, -.5, 1, .8))); lich(k)
}
export const phongVe = k => {
  denQuat(k); treo(k, O.tet, -k.sau / 2, 2.5, 3.4, .42); treo(k, O.co, -k.sau / 2, 2.95, .6, .36)
  for (let i = 0; i < 12; i++) k.X.tam(O.tranh(i % 8), '+x', .13, i < 6 ? 1.95 : 1.25, -k.sau / 2 + 2.5 - (i % 6), .86, .6, '#ffffff', .4)
  for (let i = 0; i < 12; i++) k.X.tam(O.tranh((i + 3) % 8), '-x', k.w - .13, i < 6 ? 1.95 : 1.25, -k.sau / 2 + 2.5 - (i % 6), .86, .6, '#ffffff', .4)
  for (const [x, z] of [[2.6, -2.7], [5, -2.7], [2.6, -5.4], [5, -5.4]]) { for (const q of [-.25, .25]) k.G.them('banNho', k.dat(mt(x + q * .88, 0, z)), MN[(x + z * -1) % 4 | 0]); k.can(x - .46, z - .55, x + .46, z + .55); for (const a of [-.72, .72]) for (const b of [-.3, .3]) k.G.them('gheNho', k.dat(mt(x + a, 0, z + b, a > 0 ? 0 : PI)), MN[(a > 0 ? 0 : 2) + (b > 0 ? 1 : 0)]); for (let i = 0; i < 4; i++) k.X.tam(O.tranh((i * 3 + x | 0) % 8), '+y', x + (i % 2 - .5) * .44, .535, z + ((i >> 1) - .5) * .5, .34, .26, '#ffffff', .3); for (let i = 0; i < 5; i++) k.X.ong('at', [x - .06 + i * .03, .53, z], [x - .08 + i * .04, .66, z + .02 * (i % 2)], .007, .007, ['#d8322a', '#f2b020', '#2f9a4c', '#3f6fd0', '#e8609a'][i], 3) }
  dayTranh(k, .6, k.w - .6, -k.sau * .5, k.h - .3, 9); for (const u of [.25, .75]) k.G.them('long', k.dat(mt(k.w * u, k.h, -1.3, u))); k.G.them('chau', k.dat(mt(k.w - .5, 0, -.5, 1, .8)))
}
// giá sách hình ngôi nhà cho thư viện xanh ngoài sân; m là khung đặt
export const giaNha = (X, m0, m, c) => { X.dat(m0.clone().multiply(m)); for (const y of [.12, .5, .88, 1.26]) X.hop('at', -.7, .7, y, y + .03, -.16, .16, c, { bo: '' }); for (const x of [-.7, .7]) X.hop('at', x - .03, x + .03, 0, 1.3, -.17, .17, c); X.q('at', [.7, .12, -.15], [-.7, .12, -.15], [-.7, 1.3, -.15], [.7, 1.3, -.15], '#f4ecd8', O.go); for (let i = 0; i < 3; i++) X.tam(i % 2 ? O.sach : O.sach2, '+z', 0, .15 + i * .38 + .15, .06, 1.34, .29); X.q('at', [-.85, 1.24, .2], [-.85, 1.24, -.2], [0, 1.78, -.2], [0, 1.78, .2], '#d8482f'); X.q('at', [.85, 1.24, -.2], [.85, 1.24, .2], [0, 1.78, .2], [0, 1.78, -.2], '#d8482f'); X.q('at', [-.7, 1.29, .1], [.7, 1.29, .1], [0, 1.74, .1], [0, 1.74, .1], c); X.tam(O.tranh(7), '+z', 0, 1.42, .11, .34, .24) }

// ===== trống trường: mặt trống ở z = +-.42, tâm cao 1,15 m =====
export const trongTruong = (X, m0, m) => {
  X.dat(m0.clone().multiply(m)); const P = [[.34, -.42], [.41, -.2], [.43, 0], [.41, .2], [.34, .42]]
  for (let i = 0; i < 4; i++) X.ong('at', [0, 1.15, P[i][1]], [0, 1.15, P[i + 1][1]], P[i][0], P[i + 1][0], '#a8281c', 16, 0, false)
  for (const s of [-1, 1]) { const n = 16, e = 1.15; for (let i = 0; i < n; i += 2) { const f = q => [.345 * Math.cos(q * s), e + .345 * Math.sin(q * s), s * .425], a = i / n * 2 * PI, b = (i + 1) / n * 2 * PI, c = (i + 2) / n * 2 * PI; const g = X.kho('at'), z = X.N, nn = V(0, 0, s).applyMatrix3(z).normalize(), co = new T.Color('#ffffff'), uv = q => [(O.trong[0] + 32 + 30 * Math.cos(q)) / 1024, 1 - (O.trong[1] + 32 + 30 * Math.sin(q)) / 1024], o0 = X.dinh(g, [0, e, s * .425], nn, co, (O.trong[0] + 32) / 1024, 1 - (O.trong[1] + 32) / 1024, 0), id = [a, b, c].map(q => X.dinh(g, f(q), nn, co, ...uv(q), 0)); g.i.push(o0, id[0], id[1], o0, id[1], id[2]) } for (let i = 0; i < 14; i++) { const a = i / 14 * 2 * PI; X.hop('at', .36 * Math.cos(a) - .012, .36 * Math.cos(a) + .012, e + .36 * Math.sin(a) - .012, e + .36 * Math.sin(a) + .012, s * .38 - .012, s * .38 + .012, '#e8c04a') } }
  for (const z of [-.3, .3]) { X.hop('at', -.42, -.35, 0, 1.3, z - .035, z + .035, GO2, { o: O.go }); X.hop('at', .35, .42, 0, 1.3, z - .035, z + .035, GO2, { o: O.go }); X.hop('at', -.42, .42, .62, .72, z - .03, z + .03, GO2, { o: O.go }) } for (const x of [-.385, .385]) X.hop('at', x - .04, x + .04, .1, .17, -.5, .5, GO2, { o: O.go })
}
export const dui = () => { const X = new Xay(); X.ong('at', [0, 0, 0], [0, .42, 0], .014, .018, '#c89a5a', 6); X.ong('at', [0, .4, 0], [0, .47, 0], .032, .032, '#b8202a', 8); return X.hinh('at') }
// một tiếng trống tổng hợp: thân trầm tụt tần số, tiếng da và dùi, vang ngắn ngoài sân
export const tiengTrong = (loa, tre = 0, to = 1) => {
  if (!loa) return
  const { ac, ra } = loa, t = ac.currentTime + tre, tong = ac.createGain(); tong.gain.value = .3 * to; tong.connect(ra)
  for (const [f, k, d, v] of [[96, .55, .85, 1], [152, .6, .34, .4], [61, .8, 1.1, .5]]) { const o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(f * 1.7, t); o.frequency.exponentialRampToValueAtTime(f * k + f * .3, t + .07); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * .6, t + .004); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g).connect(tong); o.start(t); o.stop(t + d + .05) }
  const n = ac.createBufferSource(), b = ac.createBuffer(1, ac.sampleRate * .12 | 0, ac.sampleRate), a = b.getChannelData(0); for (let i = 0; i < a.length; i++) a[i] = (Math.random() * 2 - 1) * Math.exp(-i / a.length * 7)
  n.buffer = b; const l = ac.createBiquadFilter(), g = ac.createGain(); l.type = 'bandpass'; l.frequency.value = 900; l.Q.value = .7; g.gain.value = .5; n.connect(l).connect(g).connect(tong); n.start(t)
  const e = ac.createDelay(.5), eg = ac.createGain(); e.delayTime.value = .19; eg.gain.value = .16; tong.connect(e).connect(eg).connect(ra); setTimeout(() => { tong.disconnect(); eg.disconnect() }, (tre + 1.8) * 1000)
}
