// Năm hàng quà ven đường (người dùng dặn mở thêm chỗ tiêu xu): bánh chưng rán và hoa đăng trước ao Đám Hát, xiên nướng ở cửa sân bóng,
// chè nóng ở ngã tư chợ, bóng bay với pháo bông ở bờ hồ khu đô thị. Chỗ bày, tên hàng, người bán, giá đều tự đặt.
// Mỗi hàng là một khu trong khu_vuc.js: lại gần mới dựng, đi xa thì bỏ. Trò ở từng hàng: hang_choi.js, hang_bong.js, hang_hoa.js.
import * as D from './main.js'
import { dangKy, denNgay } from './khu_vuc.js'
import { VIEC, NOI_THEM, MOI_KHUNG } from './dang_ky.js'
import { taoHat } from './hat_mem.js'
import { ra as raKhu } from './do_thi_so.js'
import * as H from './hang_hinh.js'
import { moHang, dangMan } from './hang_man.js'
import { nay, cong } from './taikhoan.js'
import { them } from './kho_do.js'
import { choiBanh, choiChe, choiXien } from './hang_choi.js'
import { choiBong, khomBong } from './hang_bong.js'
import { choiHoa, aoHoa } from './hang_hoa.js'
const { T, PI, V, at, pt, DENDUONG } = D, { rn, rg } = H
const khung = (x, z, ry) => new T.Matrix4().makeRotationY(ry).setPosition(x, 0, z)
// hàng bên đường: đứng ở (s,d), mặt quay ra lòng đường
const ven = (s, d) => { const p = pt(s, d), t = at(s)[1], e = d > 0 ? 1 : -1; return khung(p.x, p.z, Math.atan2(t.z * e, -t.x * e)) }
const oHo = (u, v, a, b) => { const [x, z] = raKhu(u, v), [i, j] = raKhu(a, b); return khung(x, z, Math.atan2(i - x, j - z)) }
const lay = a => a[rn() * a.length | 0], AO = ['#b8433a', '#35507a', '#d9a02e', '#4a6a4a', '#8a3a5a', '#5a6f84', '#c96a3a'], QUAN = ['#2b2d38', '#39404f', '#33415c', '#3a3630']
const DA = ['#dba67e', '#e2b08a', '#cf9a70', '#ecbd98'], khach = (i, o = {}) => ({ da: DA[i % 4], ao: AO[(i * 3 + 1) % 7], quan: QUAN[i % 4], kieu: i % 2 ? 'dai' : 'ngan', nu: i % 2, k: i % 2 ? .93 : 1, ...o })
const chop = (t, l, f = 1) => Math.max(0, Math.sin(t * f + l)), GHN = (q, p, c = '#d8342a') => H.ghe(q, p.g.position.x, p.g.position.z - Math.cos(p.q) * .02, c)

// ===== bánh chưng rán =====
const banh = q => {
  H.du(q, -.5, -.82, '#c8281f', '#f4e6c4', 1.36); H.bienTreo(q, 0, -.5, 1.72, .5, 1.45); for (const x of [-1.1, .1]) q.ong([x, 1.85, .48], [x, 2.08, .42], .006, .006, '#6a6258', 3)
  H.bongDen(q, -.12, 1.62, -.2, 2.2)
  // bếp than, chảo mỡ
  q.tien([[.2, 0], [.225, .03], [.21, .2], [.225, .25], [.17, .25], [.16, .16]], 0, 0, 0, '#a5583a', 14); q.sang(.8, 1.3, () => q.them(new T.CircleGeometry(.165, 10).rotateX(-PI / 2).translate(0, .2, 0), (x, y, z) => Math.sin(x * 90) * Math.sin(z * 80) > 0 ? '#ff6a1a' : '#5a1c0c'))
  q.tien([[0, .272], [.2, .272], [.29, .318], [.315, .326], [.312, .334], [.285, .326], [.2, .284], [0, .284]], 0, 0, 0, '#2c2a2a', 20); q.them(new T.CircleGeometry(.25, 18).rotateX(-PI / 2).translate(0, .297, 0), '#b87a22'); q.ong([.3, .32, 0], [.5, .36, .04], .014, .017, '#3a2418', 6)
  // bàn gỗ thấp bên trái: bánh chưng, dưa góp, tương ớt, chồng đĩa
  q.hop(.66, .03, .5, -.72, .32, -.12, '#8a6038'); for (const a of [-1, 1]) for (const b of [-1, 1]) q.hop(.04, .32, .04, -.72 + a * .29, .16, -.12 + b * .21, '#6f4a2a')
  for (const [x, y, z, r] of [[-.88, .365, -.22, .1], [-.88, .425, -.2, .3], [-.71, .365, -.24, -.15]]) q.o_(x, y, z, r, () => { q.hop(.145, .055, .145, 0, 0, 0, '#3f6b34'); for (const s of [-.03, .03]) { q.hop(.148, .058, .005, 0, 0, s, '#d9c88a'); q.hop(.005, .058, .148, s, 0, 0, '#d9c88a') } })
  H.batSu(q, -.55, .336, -.02, .075, '#f2efe6', '#e88a3a'); H.batSu(q, -.72, .336, .03, .055, '#f2efe6', '#c2281c'); H.chai(q, -.5, .336, -.24, '#c8261a'); H.chai(q, -.58, .336, -.27, '#4a2414', .18); for (let i = 0; i < 4; i++) H.dia(q, -.92, .337 + i * .012, .03, .095)
  // thúng lá bên phải, ống đũa
  q.tien([[.15, 0], [.2, .17], [.21, .18], [.19, .17], [.14, .02]], .62, 0, -.3, '#b58a48', 12); q.o(.62, .15, -.3, .17, '#4f7d3c', [1, .45, 1], 8); q.tien([[.035, 0], [.035, .13], [.03, .13]], .42, 0, -.28, '#c9a45a', 8); for (let i = 0; i < 5; i++) q.ong([.42, .02, -.28], [.4 + i * .012, .24, -.3 + (i % 3) * .015], .004, .003, '#7a3b22', 3)
  H.bangGia(q, 0, 1.02, .42, -.15); H.ban(q, 2, -.2, '#2467b8')
  for (const x of [1.86, 2.12]) { H.dia(q, x, .437, -.16, .085); q.hop(.05, .028, .05, x - .015, .462, -.16, '#d0902e'); q.hop(.05, .028, .045, x + .035, .46, -.18, '#c8862a') } H.batSu(q, 2, .437, -.32, .05, '#f2efe6', '#c2281c')
}
const nguoiBanh = q => {
  const p = H.nguoi({ ct: 1, nu: 1, da: '#cf9f78', ao: '#6a3f52', quan: '#2a2630', kieu: 'khan', khanDau: '#4a2a3c', nhan: 1, toc: '#8a8684', tapde: '#b8433a', k: .92 }, 'thap', 0, -.66, 0); H.ghe(q, 0, -.7, '#8a5a34', .24)
  const d = new T.Mesh((() => { const g = new H.KH(); g.ong([-.008, .06, 0], [-.004, -.3, .02], .005, .003, '#8a4a28', 4); g.ong([.01, .06, 0], [.006, -.3, .02], .005, .003, '#8a4a28', 4); return g.gop() })()); H.nam(p, 1, d, -.29, .02)
  const L = [[1.52, -.2, PI / 2], [2.05, -.72, 0], [2.5, -.16, -PI / 2]].map(([x, z, r], i) => H.nguoi(khach(i), 'thap', x, z, r)); L.forEach((n, i) => GHN(q, n, H.GHE[i])); return [p, ...L]
}
// ===== chè nóng =====
const che = q => {
  H.du(q, .5, -.84, '#2f7a4a', '#f3ead0', 1.36); H.bienTreo(q, 1, .45, 1.72, .48, 1.3); for (const x of [-.1, 1]) q.ong([x, 1.84, .46], [x, 2.08, .4], .006, .006, '#6a6258', 3); H.bongDen(q, .1, 1.62, -.2, 2.2)
  const noi = (x, z, r, h, c) => { q.tien([[r * 1.05, 0], [r * 1.12, .02], [r * 1.05, .15], [r * .8, .16]], x, 0, z, '#8f5436', 12); q.sang(.8, 1.2, () => q.hop(r * .7, .05, .01, x, .07, z + r * 1.09, '#ff6a1a')); q.tien([[r * .8, .15], [r, .19], [r, .15 + h], [r * 1.05, .16 + h], [r * .95, .16 + h], [r * .94, .13 + h]], x, 0, z, '#b9bcc0', 16); q.them(new T.CircleGeometry(r * .95, 14).rotateX(-PI / 2).translate(x, .12 + h, z), c); for (const s of [-1, 1]) q.hop(.05, .015, .07, x + s * (r + .02), .1 + h, z, '#8d9196') }
  noi(0, -.02, .2, .22, '#2e1416'); noi(-.6, -.12, .18, .2, '#b06a22')
  // hạt đỗ, xôi vò nổi trên mặt
  for (let i = 0; i < 12; i++) { const a = rn() * 6.28, r = .16 * Math.sqrt(rn()); q.o(r * Math.cos(a), .342, -.02 + r * Math.sin(a), .009, '#4a1c20', [1.3, .7, 1], 4) } for (let i = 0; i < 9; i++) { const a = rn() * 6.28, r = .13 * Math.sqrt(rn()); q.o(-.6 + r * Math.cos(a), .322, -.12 + r * Math.sin(a), .01, '#e8c060', [1.2, .7, 1], 4) }
  // mẹt chè kho rắc vừng, chồng bát, gừng, dừa
  q.hop(.62, .03, .5, .68, .3, -.1, '#8a6038'); for (const a of [-1, 1]) for (const b of [-1, 1]) q.hop(.04, .3, .04, .68 + a * .27, .15, -.1 + b * .2, '#6f4a2a')
  for (const [x, z] of [[.5, -.2], [.72, -.22], [.52, 0]]) { H.dia(q, x, .317, z, .1); q.tien([[0, .035], [.06, .034], [.075, .024], [.078, .008]], x, .317, z, (X, Y, Z) => Math.sin(X * 330) * Math.sin(Z * 300) > .55 ? '#f7ecd0' : '#d9a22c', 12) }
  for (let i = 0; i < 5; i++) H.batSu(q, .88, .317 + i * .022, -.02, .058); H.batSu(q, .73, .317, .06, .05, '#f2efe6', '#e8c46a'); H.batSu(q, .88, .317, -.2, .05, '#f2efe6', '#fbfaf4')
  H.bangGia(q, 1, 1.12, .42, -.2); H.ban(q, -2.5, -.2, '#e0a81e'); for (const x of [-2.64, -2.38]) H.batSu(q, x, .437, -.16, .058, '#f2efe6', '#2e1416'); H.dia(q, -2.5, .437, -.33, .08); q.o(-2.5, .455, -.33, .05, '#d9a22c', [1, .5, 1], 7)
  // đòn gánh dựng sau lưng
  q.ong([.95, 0, -.7], [1.12, 1.5, -.86], .02, .016, '#c49a52', 5)
}
const nguoiChe = q => {
  const p = H.nguoi({ ct: 1, nu: 1, da: '#dba983', ao: '#3f7a5a', quan: '#2b2630', kieu: 'bui', nhan: 1, tapde: '#d9a02e', co: 'khan', khan: '#c2453a', k: .94 }, 'thap', 0, -.68, 0); H.ghe(q, 0, -.72, '#8a5a34', .24)
  const m = new T.Mesh((() => { const g = new H.KH(); g.ong([0, .05, 0], [0, -.3, .02], .007, .006, '#c9ccd0', 5); g.tien([[0, 0], [.03, .006], [.045, .03]], 0, -.31, .05, '#c9ccd0', 8); return g.gop() })()); H.nam(p, 1, m, -.29, .02)
  const L = [[-3, -.2, PI / 2], [-2.45, -.72, 0], [-2.0, -.16, -PI / 2]].map(([x, z, r], i) => H.nguoi(khach(i + 3), 'thap', x, z, r)); L.forEach((n, i) => GHN(q, n, H.GHE[(i + 1) % 4])); return [p, ...L]
}
// ===== xiên nướng: xe đẩy =====
const xien = q => {
  q.hop(2.1, .04, .7, 0, .8, 0, '#c9ccd0'); q.hop(2.04, .5, .62, 0, .53, 0, '#a5281f'); q.hop(2.06, .05, .64, 0, .3, 0, '#8d9196'); q.sang(.9, .04, () => q.tam(1.9, .36, 0, .55, .316, H.O_BIEN(2)))
  for (const x of [-.75, .75]) { q.them(new T.CylinderGeometry(.19, .19, .05, 12).rotateX(PI / 2).translate(x, .19, .34), '#26282c'); q.them(new T.CylinderGeometry(.08, .08, .06, 8).rotateX(PI / 2).translate(x, .19, .345), '#c9ccd0') } for (const x of [-.8, .8]) q.hop(.04, .3, .04, x, .15, -.28, '#8d9196')
  for (const x of [-1.02, 1.02]) for (const z of [-.32, .32]) q.ong([x, .8, z], [x, 2.1, z], .014, .014, '#c9ccd0', 4)
  q.hop(2.4, .04, 1.2, 0, 2.12, .05, '#c8281f', [-.07, 0, 0]); for (let i = 0; i < 6; i++) q.hop(.4, .16, .012, -1 + i * .4, 2.0, .65, i % 2 ? '#f4e6c4' : '#c8281f'); q.sang(3, .25, () => { for (let i = 0; i < 7; i++) q.o(-1.08 + i * .36, 1.9, .62, .034, i % 2 ? '#ffd890' : '#8fd0ff', [1, 1, 1], 5) }); H.bongDen(q, .62, 1.74, -.1, 2.08)
  // lò than, vỉ
  q.hop(1.02, .012, .3, 0, .832, 0, '#1d1a19'); q.hop(1.04, .1, .02, 0, .87, .15, '#4a4d52'); q.hop(1.04, .1, .02, 0, .87, -.15, '#4a4d52'); for (const x of [-.52, .52]) q.hop(.02, .1, .3, x, .87, 0, '#4a4d52'); q.sang(.5, 1.1, () => { for (let i = 0; i < 20; i++) q.o(rg(-.47, .47), .852, rg(-.11, .11), rg(.024, .036), i % 3 ? '#d8380c' : '#3a120a', [1.2, .7, 1], 4) }); for (let i = 0; i < 9; i++) q.ong([-.48 + i * .12, .925, -.15], [-.48 + i * .12, .925, .15], .003, .003, '#2a2c30', 3)
  // tủ kính que sống, hộp tương, giấy
  q.hop(.4, .02, .34, -.8, .83, 0, '#e8ecee'); for (let i = 0; i < 7; i++) { q.ong([-.95 + i * .05, .86, -.14], [-.95 + i * .05, .86, .16], .003, .003, '#d9b878', 3); q.ong([-.95 + i * .05, .862, -.08], [-.95 + i * .05, .862, .08], .015, .015, i % 2 ? '#c4523c' : '#a8544a', 6) }
  H.chai(q, .7, .82, -.12, '#c8261a', .22); H.chai(q, .78, .82, -.15, '#e0a81e', .22); H.chai(q, .86, .82, -.12, '#3a1c12', .2); H.batSu(q, .76, .82, .1, .07, '#f2efe6', '#c2281c'); q.hop(.12, .05, .12, .93, .845, .12, '#f4f0e6')
  H.bangGia(q, 2, -1.35, .3, .2); H.ban(q, 2.15, -.1, '#d8342a'); H.dia(q, 2.05, .437, -.05, .1); for (const z of [-.08, -.03]) q.ong([1.96, .462, z], [2.13, .462, z], .014, .014, '#8a3a1c', 6); H.batSu(q, 2.28, .437, -.18, .05, '#f2efe6', '#c2281c'); q.tien([[.028, 0], [.034, .1]], 2.3, .437, .05, '#d8b04a', 7)
}
const nguoiXien = q => {
  const p = H.nguoi({ ct: 1, da: '#c98f66', ao: '#2c5a8a', quan: '#26282e', kieuAo: 'hoodie', mu: 'luoi', mauMu: '#b8322c', tapde: '#23262b', k: 1 }, 'dung', -.05, -.72, 0)
  H.nam(p, 1, H.quatNho()); const L = [[1.62, -.1, PI / 2], [2.2, -.62, 0], [2.7, -.05, -PI / 2]].map(([x, z, r], i) => H.nguoi(khach(i + 5), 'thap', x, z, r)); L.forEach((n, i) => GHN(q, n, H.GHE[(i + 2) % 4])); return [p, ...L]
}
// ===== bóng bay, pháo bông =====
const bong = q => {
  // cọc giữ chùm bóng, bình khí, bàn bày pháo bông
  q.ong([-.95, 0, -.35], [-.95, 1.5, -.35], .02, .016, '#c9a45a', 6); q.tien([[.24, 0], [.24, .05], [.05, .09]], -.95, 0, -.35, '#6b6e72', 10)
  q.tien([[0, 0], [.12, 0], [.12, .72], [.09, .82], [.035, .87], [.035, .93]], 0, 0, -.05, '#2467b8', 14); q.hop(.09, .025, .025, 0, .92, -.05, '#c9ccd0'); q.ong([0, .92, -.05], [0, .97, .03], .009, .007, '#1c1c1e', 6); q.hop(.242, .1, .01, 0, .45, .07, '#f2efe6')
  q.hop(.95, .03, .5, .85, .66, -.1, '#f2ead6'); q.hop(.96, .42, .012, .85, .46, .15, '#1f58a8'); q.sang(1.1, .05, () => q.tam(.92, .2, .85, .52, .16, H.O_BIEN(3))); for (const a of [-1, 1]) for (const b of [-1, 1]) q.ong([.85 + a * .43, 0, -.1 + b * .2], [.85 + a * .43, .66, -.1 + b * .2], .013, .013, '#8d9196', 4)
  for (let i = 0; i < 6; i++) { const x = .5 + i * .13; q.hop(.1, .012, .26, x, .685, -.12, i % 2 ? '#c8281f' : '#e0a81e', [0, rg(-.1, .1), 0]); for (let j = 0; j < 4; j++) q.ong([x - .03 + j * .02, .695, -.24], [x - .03 + j * .02, .695, .04], .003, .003, '#8d9196', 3) }
  q.tien([[.03, 0], [.03, .06]], 1.24, .675, .04, '#f4f0e6', 7); q.sang(3, 1.6, () => q.o(1.24, .755, .04, .012, '#ffb040', [1, 2, 1], 5))
  q.ong([1.36, 0, -.35], [1.36, 1.95, -.35], .016, .014, '#8d9196', 5); q.ong([.36, .66, -.35], [.36, 1.95, -.35], .014, .012, '#8d9196', 5); q.ong([1.36, 1.93, -.35], [.36, 1.93, -.35], .005, .005, '#2a2a2a', 3); H.bongDen(q, .85, 1.62, -.35, 1.85); q.sang(3, .3, () => { for (let i = 0; i < 6; i++) { const u = (i + .5) / 6; q.o(1.36 - u, 1.88, -.35, .03, H.GHE[i % 4], [1, 1.2, 1], 5) } }); H.bangGia(q, 3, 1.62, .25, -.25)
}
const nguoiBong = () => {
  const p = H.nguoi({ ct: 1, da: '#cf9a70', ao: '#5a6a3a', quan: '#33363e', kieuAo: 'bodoi', nhan: 1, toc: '#6a6664', mu: 'len', mauMu: '#b8322c', k: 1 }, 'dung', -.1, -.68, 0)
  return [p, H.nguoi({ da: DA[1], ao: '#e8628f', quan: '#39404f', nu: 1, kieu: 'hai', k: .64 }, 'dung', -1.35, .75, 2.5), H.nguoi({ da: DA[0], ao: '#e0a81e', quan: '#2b3142', k: .7 }, 'dung', 1.5, .85, -2.5), H.nguoi(khach(1), 'dung', 1.95, 1.0, -2.2)]
}
// ===== hoa đăng =====
const hoa = q => {
  H.du(q, .85, -.72, '#8f2458', '#f8dbe6', 1.3); H.bienTreo(q, 4, .75, 1.72, .5, 1.2); for (const x of [.25, 1.25]) q.ong([x, 1.84, .48], [x, 2.08, .42], .006, .006, '#6a6258', 3); H.bongDen(q, .4, 1.62, -.1, 2.2)
  q.hop(1.3, .03, .56, 0, .36, 0, '#8a6038'); q.hop(1.32, .1, .012, 0, .31, .28, '#8f2458'); for (const a of [-1, 1]) for (const b of [-1, 1]) q.hop(.04, .36, .04, a * .59, .18, b * .23, '#6f4a2a')
  // rổ nến, tập giấy màu, lọ hồ
  q.tien([[.09, 0], [.12, .07], [.11, .07]], .5, .375, -.14, '#b58a48', 10); for (let i = 0; i < 7; i++) q.ong([.5 + rg(-.06, .06), .39, -.14 + rg(-.06, .06)], [.5 + rg(-.06, .06), .46, -.14 + rg(-.06, .06)], .011, .011, '#fff3d8', 5); H.MAU_HOA.forEach((m, i) => q.hop(.15, .006, .11, -.5 + i * .012, .379 + i * .006, -.16, m.c, [0, i * .2, 0])); q.tien([[0, 0], [.03, 0], [.03, .05], [.02, .06]], -.34, .375, -.2, '#dfeeea', 7)
  H.bangGia(q, 4, -.95, .35, .2)
  // cầu ao: ba bậc ván xuống mặt nước
  const X = -3.6; for (let i = 0; i < 4; i++) q.hop(1.3, .06, .34, X, -.13 - i * .2, -1.0 - i * .3, i % 2 ? '#9a7a50' : '#8a6a42'); for (let i = 0; i < 5; i++) q.hop(1.7, .05, .21, X, -.84, -2.1 - i * .225, i % 2 ? '#a08258' : '#8f7048', [0, .012 * (i % 3 - 1), 0]); for (const x of [-.8, .8]) for (const z of [-2.0, -3.0]) q.ong([X + x, -1.9, z], [X + x, z < -2.5 ? -.35 : -.6, z], .045, .04, '#6f5434', 6); for (const x of [-.62, .62]) q.ong([X + x, -.05, -.85], [X + x, -.85, -2.0], .035, .035, '#6f5434', 5)
}
const nguoiHoa = q => {
  const p = H.nguoi({ ct: 1, nu: 1, da: '#ecbd98', ao: '#c25574', quan: '#2b2d38', kieu: 'buoc', co: 'khan', khan: '#f3e6d0', k: .93 }, 'thap', 0, -.62, 0); H.ghe(q, 0, -.66, '#d8342a')
  // khách: một đứa bé đứng xem, một người ngồi ở cầu ao
  return [p, H.nguoi({ da: DA[3], ao: '#e8362c', quan: '#2b3142', k: .66 }, 'dung', -.9, .95, 2.6), H.nguoi(khach(5), 'thap', -4.2, -2.6, PI - .25, -.8)]
}

// ===== danh sách hàng =====
const DEN1 = (x, z, v = 1) => [[x, 1.7, z + .35, '#ffd9a0', 4.2 * v, 7], [x + .5, 1.3, 1.7, '#ffc890', 3.4 * v, 7]]
export const HANG = [
  { ma: 'banh', ten: 'Bà Nụ', noi: 'Bánh chưng rán', nut: 'Ăn bánh chưng rán', M: ven(491, 4.25), dung: banh, dan: nguoiBanh, choi: choiBanh, may: [[.05, 1.2, 1.12], [0, .62, -.35]], den: DEN1(-.1, -.1), reo: ['Bánh chưng rán nóng giòn đây!', 'Vào ăn miếng bánh cho ấm bụng cháu ơi!'], khoi: [0, .34, 0, 3], bong: [[0, 0, .8], [-.7, -.1, 1], [2, -.2, .9], [0, -.6, .9, .8], [1.5, -.2, .7], [2.05, -.7, .7], [2.5, -.15, .7]], chan: [[-1.05, -.2, .45], [-.45, -.3, .5], [.2, -.3, .5], [.75, -.2, .4], [1.5, -.25, .45], [2.1, -.35, .5], [2.6, -.2, .35]] },
  { ma: 'hoa', ten: 'Chị Thơm', noi: 'Hoa đăng', nut: 'Xem hoa đăng', M: ven(460.6, 4.2), dung: hoa, dan: nguoiHoa, choi: choiHoa, may: [[.05, 1.22, 1.15], [0, .55, -.3]], den: DEN1(.2, -.1), reo: ['Hoa đăng thả ao đây em ơi!', 'Thả một bông cho nhẹ lòng không em?'], bong: [[0, 0, 1.5, .8], [0, -.6, .8], [-.9, .95, .5]], chan: [[-.5, -.15, .4], [0, -.3, .5], [.5, -.15, .4], [.9, -.6, .3]] },
  { ma: 'xien', ten: 'Anh Tuyển', noi: 'Xiên nướng', nut: 'Ăn xiên nướng', M: ven(1362.6, 7.4), dung: xien, dan: nguoiXien, choi: choiXien, may: [[.04, 1.6, 1.22], [0, 1.08, -.2]], den: DEN1(0, .1, .55), reo: ['Xiên nướng nóng đây!', 'Xúc xích, thịt xiên, vào làm vài que em!'], khoi: [0, .93, 0, 7], bong: [[0, 0, 2.4, 1], [-.05, -.75, .8], [2.15, -.1, .9], [1.6, -.1, .7], [2.2, -.6, .7], [2.7, 0, .7]], chan: [[-.85, 0, .4], [-.4, -.1, .45], [.1, -.1, .45], [.6, -.1, .45], [.95, 0, .4], [1.65, -.1, .4], [2.2, -.3, .5], [2.75, -.1, .35]] },
  { ma: 'che', ten: 'Cô Mận', noi: 'Chè nóng', nut: 'Ăn chè nóng', M: ven(1616, 4.2), dung: che, dan: nguoiChe, choi: choiChe, may: [[.05, 1.2, 1.1], [0, .58, -.35]], den: DEN1(.1, -.1), reo: ['Chè nóng đây! Đỗ đen, bà cốt, chè kho.', 'Rét thế này làm bát chè nóng đi cháu!'], khoi: [0, .4, -.02, 4], bong: [[0, 0, .7], [-.6, -.1, .6], [.7, -.1, .9], [-2.5, -.2, .9], [0, -.65, .9, .8], [-3, -.2, .7], [-2.45, -.7, .7], [-2, -.15, .7]], chan: [[1, -.2, .4], [.6, -.25, .45], [0, -.3, .5], [-.6, -.25, .45], [-2, -.25, .4], [-2.5, -.35, .5], [-3.05, -.2, .4]] },
  { ma: 'bong', ten: 'Chú Lượng', noi: 'Bóng bay, pháo bông', nut: 'Mua bóng bay, pháo bông', M: oHo(-23.5, 35, -26, 48), dung: bong, dan: nguoiBong, choi: choiBong, may: [[.15, 1.55, 1.35], [0, 1.12, -.3]], den: DEN1(.3, -.1), reo: ['Bóng bay đây! Thỏ, cá chép, ngôi sao đủ cả!', 'Pháo bông que, đốt cho sáng tay nào!'], bong: [[-.95, -.35, .6], [0, 0, .5], [.85, -.1, 1.2, .7], [-.1, -.68, .8], [-1.35, .75, .5], [1.5, .85, .5], [1.95, 1, .7]], chan: [[-.95, -.35, .35], [-.4, -.4, .35], [0, -.2, .35], [.55, -.1, .35], [1.1, -.1, .4]] }
]
// lượt vẽ phụ của từng hàng
const datNguoi = (h, dem) => { h.ng.forEach((p, i) => { p.g.visible = i === 0 || dem || i === 1 }) }
const songNguoi = (h, dt, t) => {
  const [b, ...L] = h.ng, m = window.LANG.KB.k.cam.position, xa = m.distanceTo(h.tam), G = h.G, w = h.w_
  if (xa > 24) return
  b.nhinDi = xa < 5.5 || dangMan.v === h ? m : null
  if (h.lam !== 'choi') { // việc quen tay của người bán
    if (h.ma === 'banh') { b.cui = .16; w.set(.1 * Math.sin(t * .8), .42 + .04 * chop(t, 0, 3), .06 * Math.cos(t * .8) - .06); b.voi(1, G.localToWorld(w)); b.tay(0, -.2, .02, .34) }
    else if (h.ma === 'che') { b.cui = .15; w.set(.09 * Math.sin(t * 1.7), .5, .09 * Math.cos(t * 1.7) - .1); b.voi(1, G.localToWorld(w)); b.tay(0, -.2, .02, .34) }
    else if (h.ma === 'xien') { b.cui = .1; b.tay(1, .16 + .1 * Math.sin(t * 7), .16, .4); w.set(-.25 + .4 * Math.floor(t / 2.4 % 2), .95, -.12); b.voi(0, G.localToWorld(w)) }
    else if (h.ma === 'bong') { if (xa < 9 && Math.sin(t * .45) > .55) b.tay(1, .3 + .08 * Math.sin(t * 8), .62, .2); else b.tay(1, .16, .1, .34); b.tay(0, -.34, .3, .24) }
    else { b.cui = .14; b.tay(0, -.07 + .02 * Math.sin(t * 2.2), .08, .37).tay(1, .07 + .025 * Math.sin(t * 2.2 + 1), .09 + .03 * chop(t, 1, 2.2), .37) }
  } else { b.cui = .1; if (h.ma === 'xien') b.tay(1, .34, -.1, .06) }
  b.buoc(dt, t)
  L.forEach((p, i) => {
    if (!p.g.visible) return
    const l = i * 2.1
    if (p.tu === 'thap' && !(h.ma === 'hoa')) { const u = Math.sin(t * .55 + l); p.cui = .12; if (u > .45) p.tay(1, .05, .42, .24); else p.tay(1, .13, .12, .36); p.tay(0, -.13, .1, .36); if (Math.sin(t * .31 + l) > .8 && p.noiT <= 0) p.noi(1.4) }
    else if (h.ma === 'hoa' && i === 1) { p.cui = .35; p.tay(1, .1, -.12, .42).tay(0, -.1, -.1, .4) }
    else if (p.k < .8) p.tay(1, .18, chop(t, l, 1.3) > .5 ? .5 : .05, .24)
    p.buoc(dt, t + l)
  })
}
const NGUOI_XA = 24
HANG.forEach((h, so) => {
  h.cong = 0; h.lam = ''; h.w_ = V(0, 0, 0); h.t = so * 3; const P = V(0, 0, 0).applyMatrix4(h.M); h.x = P.x; h.z = P.z; h.tam = P.clone().setY(1.2)
  h.khu = dangKy({
    ma: 'hang-' + h.ma, hop: [P.x - 4, P.z - 4, P.x + 4, P.z + 4], gan: h.ma === 'hoa' ? 75 : 62, xa: h.ma === 'hoa' ? 110 : 90,
    *dung(khu) {
      const G = new T.Group(); G.position.copy(P); G.rotation.y = new T.Euler().setFromRotationMatrix(h.M, 'YXZ').y; khu.G.add(G); G.updateMatrixWorld(true); const s = {}
      const q = new H.KH(); h.dung(q); yield
      const ng = h.dan(q); yield; const vat = q.luoi(); G.add(vat); G.add(H.gopBong(h.bong)); yield
      for (const p of ng) { G.add(p.g); p.g.updateMatrixWorld(true) } const dam = H.gopNguoi(ng); khu.G.add(dam); yield
      if (h.khoi) { s.khoi = taoHat({ cha: khu.G, so: 26 }); s.khoi.luoi.userData.khongChan = true; s.kp = G.localToWorld(V(h.khoi[0], h.khoi[1], h.khoi[2])) }
      if (h.ma === 'banh') { const m = H.mMon(); m.u.chin.value.set(.85, .7); s.nen = H.mon(m, g => { for (const [x, z] of [[-.075, -.075], [.075, -.07], [-.07, .078], [.08, .075]]) H.mieng(g, x, .318, z) }); G.add(s.nen) }
      if (h.ma === 'xien') { const m = H.mMon({ vang: '#9a4a20' }); m.u.chin.value.set(.8, .7); s.nen = H.mon(m, g => { for (let i = 0; i < 6; i++) { const n = g.g.length; (i % 2 ? H.xucXich : H.thitXien)(g, 1); const M = new T.Matrix4().makeRotationY(PI / 2 + rg(-.04, .04)).setPosition(-.38 + i * .15, .945, .0); for (let j = n; j < g.g.length; j++) g.g[j].applyMatrix4(M) } }, g => { for (let i = 0; i < 6; i++) g.ong([-.38 + i * .15, .945, .12], [-.38 + i * .15, .945, -.24], .003, .003, '#d9b878', 3) }); G.add(s.nen) }
      if (h.ma === 'bong') { s.chum = khomBong(); s.chum.position.set(-.95, 1.5, -.35); G.add(s.chum) }
      if (h.ma === 'hoa') { yield; s.ao = aoHoa(h, G, khu) }
      yield; G.traverse(o => { o.userData.khongChan = true })
      h.G = G; h.ng = ng; h.ban = ng[0]; h.s = s; h.dam = dam; h.dem = null; h.nghi = () => { if (s.nen) s.nen.visible = true }; khu.don = () => { h.G = null; h.s = null; s.ao && s.ao.don() }
      khu.buoc = dt => {
        const k = window.LANG.KB.k, dem = !!k.laDem(), c = k.cam.position, hien = dao || !!dangMan.v, xa = c.distanceTo(h.tam); khu.G.visible = hien; if (!hien) return
        h.t += dt; H.uDem.value = dem ? 1 : 0; if (h.dem !== dem) { h.dem = dem; datNguoi(h, dem) }
        dam.visible = xa < 55; songNguoi(h, dt, h.t)
        if (s.khoi) { const v = h.khoi[3]; if (xa < NGUOI_XA && Math.random() < dt * v) s.khoi.them({ p: s.kp.clone().add(h.w_.set(rg(-.12, .12) * (h.ma === 'xien' ? 3 : 1), 0, rg(-.1, .1))), v: h.w_.set(0, .28, 0), r0: .06, r1: .42, doi: 2.1, mau: dem ? '#8a8690' : '#eceae4', a: h.ma === 'xien' ? .2 : .13, noi: .12, gio: .5 }); s.khoi.buoc(dt, GIO) }
        if (s.chum) s.chum.dua(h.t)
        if (s.ao) s.ao.buoc(dt, h.t, dem)
      }
    }
  })
  DENDUONG.push(V(.2, 3.4, 1.9).applyMatrix4(h.M))
  VIEC.push({ gan: (s, d, p) => dao && !dangMan.v && !!h.G && Math.hypot(p.x - h.x, p.z - h.z) < 3.5, chu: h.nut, lam: k => moHang(k, h, h.choi) })
  // chỗ tới: đứng trước hàng hai mét rưỡi, nhìn vào hàng
  const q = V(-.5, 0, 3.1).applyMatrix4(h.M), dau = so === 4 ? [6000, 6000 + D.LEN7] : [P.x > 40 || so === 2 || so === 3 ? 1000 : 0, 0]; if (so < 2) { dau[0] = 400; dau[1] = 560 } else if (so < 4) { dau[0] = 1300; dau[1] = 1640 }
  let b = dau[0], n = 1e9; for (let s = dau[0]; s < dau[1]; s += .5) { const e = at(s)[0], l = (e.x - q.x) ** 2 + (e.z - q.z) ** 2; if (l < n) { n = l; b = s } } const [p0, t] = at(b)
  NOI_THEM.push(h.toi = { ten: h.noi, s: b, d: +(-(q.x - p0.x) * t.z + (q.z - p0.z) * t.x).toFixed(2), y: Math.round(((Math.atan2(-(P.x - q.x), -(P.z - q.z)) - Math.atan2(-t.x, -t.z)) * 180 / PI + 540) % 360 - 180), nhom: 'Hàng quán' })
})
void denNgay
const GIO = V(.35, 0, .2)
let dao = false, daChan = false, reoCon = 0, loiReo = '', reoO = V(0, 0, 0)
MOI_KHUNG.push((dt, c) => {
  dao = c.dao
  if (!daChan) { daChan = true; for (const h of HANG) for (const [x, z, r] of h.chan) { const p = V(x, 0, z).applyMatrix4(h.M); window.LANG.DTD.DONG.push({ x: p.x, z: p.z, r, khi: () => dao && !!h.G }) } }
  // tối đi ngang thì người bán gọi một câu
  if (reoCon > 0 && ((reoCon -= dt) <= 0 || Math.hypot(c.p.x - reoO.x, c.p.z - reoO.z) > 14 && (reoCon = 0, 1)) && document.getElementById('loi').textContent === loiReo) c.k.noi('')
  if (!dao || document.body.classList.contains('dixe')) return
  for (const h of HANG) { if (!h.G) continue; const l = Math.hypot(c.p.x - h.x, c.p.z - h.z); if (l > 26) h.daReo = 0; else if (l < 8 && l > 3 && !h.daReo && reoCon <= 0) { h.daReo = 1; reoO.set(h.x, 0, h.z); loiReo = h.ten + ': ' + h.reo[c.dem ? 1 : 0]; reoCon = 3.2; c.k.noi(loiReo, 3.2); h.ban.noi(2.2) } }
})
if (typeof window !== 'undefined') setTimeout(() => { if (window.LANG) window.LANG.HANG = thuHang }, 0)
export const thuHang = { HANG, tk: { nay, cong }, them, get noi() { return HANG.map(h => h.toi) }, get man() { return dangMan.v }, mo: ma => { const h = HANG.find(x => x.ma === ma); moHang(window.LANG.KB.k, h, h.choi) } }
