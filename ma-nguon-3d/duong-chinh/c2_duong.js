// Hai bên đường từ ngã tư chợ lên trường cấp 2 (s 5030 -> hết tuyến 6): dãy nhà, nhà lồng Chợ Gạo mái đỏ, hàng quán theo ngõ, vườn rau, xóm sau trường.
// Vị trí, bề rộng, chiều sâu và màu mái lấy theo ảnh vệ tinh; mặt tiền, tên quán, cách bày sạp là đoán.
import * as D from './main.js'
import { tu, hop, ong, tru, rao, DO, tonSong, cau, chop } from './nha_that.js'
import { N, ng, chon, gieo } from './van_nha.js'
import { Khoi } from './hinh.js'
import * as DV from './do_vat.js'
import { quatXa, daoXa, theDao } from './vat_xa.js'
import { A6, khungS, moTho, khuMoi, hopS, khoiXa, dungXa, uvO, matDat } from './c2_bo.js'
import './c2_anh.js'
const { T, V, PI, limb } = D
const C = (k, u, y, w, h, e = {}) => ({ k, u, y, w, h, ...e }), MO = (nen, u, w, h, e = {}) => ({ k: 'trong', long: nen, u, y: 0, w, h, ...e })

// ===== mảnh dùng chung =====
export const anh = (ten, x, u0, u1, y0, y1, d = 0) => tu('anh2', [x, y0, -u0], [x, y0, -u1], [x + d, y1, -u1], [x + d, y1, -u0], '#ffffff', uvO(ten))
export const bien = (ten, x, u0, u1, y0, d = .04) => { const h = (u1 - u0) / 4.5; hop('kim', x - .09, x - .01, y0 - .03, y0 + h + .03, u0 - .03, u1 + .03, '#8a9094', ''); anh('q_' + ten, x, u0, u1, y0, y0 + h, d) }
export const vat = (tho, mt, f) => tho.sau(() => { const k = new Khoi(); f(k); tho.nap('tron', k.gop(), mt) })
// cột điện bê tông li tâm và dây võng giữa các cột: ds là [s, d]
export const cotDien = (tho, ds, tay = 1) => {
  const dinh = []
  for (const [s, d] of ds) { const m = khungS(A6 + s, d); tho.sau(() => tho.dat(m, () => { ong('ximang', [0, 0, 0], [0, 8.6, 0], .17, '#b9b4a8', 9, .1); for (const y of [7.3, 8.1]) hop('ximang', -.7, .7, y, y + .09, -.05, .05, '#8d8a82'); for (const x of [-.6, 0, .6]) for (const y of [7.39, 8.19]) ong('son', [x, y, 0], [x, y + .16, 0], .035, '#7a3b2c', 5); hop('kim', -.16, .16, 2.6, 3.2, .12, .3, '#9aa0a2', ''); if (tay) { const e = d > 0 ? -1 : 1; ong('kim', [0, 6.6, 0], [e * 1.6, 7.05, 0], .03, '#9aa0a2', 5); tu('den', [e * 1.35, 6.98, .12], [e * 1.35, 6.98, -.12], [e * 1.95, 7.06, -.12], [e * 1.95, 7.06, .12], '#ffe2a8') } })); tho.chan(m, -.18, .18, -.18, .18, 0, 3); dinh.push([-.6, 0, .6].flatMap(x => [7.55, 8.35].map(y => V(x, y, 0).applyMatrix4(m)))) }
  for (let i = 1; i < dinh.length; i++) for (const n of [0, 1]) tho.sau(() => tho.dat(new T.Matrix4(), () => dinh[i].forEach((b, j) => { if (j === 2 || j % 2 !== n) return; const a = dinh[i - 1][j]; let p = a; for (let q = 1; q <= 6; q++) { const t = q / 6, c = a.clone().lerp(b, t); c.y -= .55 * 4 * t * (1 - t); limb('tron', p, c, .013, .013, '#22211f', 3); p = c } })))
}
const AO = ['#b5402f', '#35507a', '#5c7f58', '#7a4a6d', '#c98b2f', '#d8d2c4', '#8a2f4a', '#2f6f78'], NGUOI = () => ({ ao: chon(AO), quan: chon(['#262b38', '#3a3f55', '#4a4238']), toc: chon(['#1c1714', '#2a201a', '#6b6660']) })
export const nguoiO = (tho, s, d, q, o = {}, va = 1) => tho.nguoi(khungS(A6 + s, d, 0, q), { ...NGUOI(), ...o }, va)

// ===== kiểu nhà =====
// nhà ống mái bằng có ban công
const nhaOng = (w, q = {}) => {
  const vien = q.vien || '#f3ead4', lc = q.lc || 'tien', cl = q.cl || vien, cs = q.cs || 'kinhgo', gh = q.gh || (w > 5.4 ? 2 : 1), cd = q.cd || 'xepxanh'
  return { sau: q.sau || 12, k: q.k, c: q.c || '#efe6d0', kb: q.kb || (w > 7 ? 'moc' : 'son'), cb: q.cb || (w > 7 ? '#dcd8cc' : '#cfc9ba'), tang: [{ h: 3.6, k: q.k1, c: q.c1, cua: [q.dong ? C(cd, 0, 0, w - .9, 2.7, { ghep: gh, vien }) : MO(q.long || 'hang', 0, w - .9, 2.7, { khep: [.14, .14], canh: cd, day: 3 })], gio: vien },
    ...Array.from({ length: (q.t || 2) - 1 }, (_, i) => ({ h: 3.3, dua: q.dua || 0, cua: w > 5.2 ? [C(cs, -w * .24, i ? .1 : 0, 1.7, 2.3, { vien }), C(q.cs2 || cs, w * .24, .7, 1.7, 1.6, { vien })] : [C(cs, 0, 0, Math.min(2.4, w * .55), 2.3, { vien })], bc: q.bc === 0 ? undefined : { ra: q.ra || 1, k: lc, c: cl, gio: vien }, gio: vien }))],
    mai: { k: 'bang', lc: q.tum ? undefined : lc, cl, ton: q.ton, bon: q.bon, tum: q.tum, ...q.mai }, hien: q.hien ? [{ y: 3.3, sau: 1.5, doc: .3, c: q.hien, rem: .3 }] : [],
    phu(o) { if (q.ten) bien(q.ten, q.hien ? 1.55 : q.bc === 0 ? .2 : (q.ra || 1) + .1, -Math.min(w / 2 - .3, 2.4), Math.min(w / 2 - .3, 2.4), q.hien ? 3.05 : 3.5); if (q.lgd !== 0) for (const u of [-w * .33, w * .33]) DO.denLong(q.hien ? 1.2 : .7, u, q.hien ? 2.75 : 3.3, .9); if (q.co) DO.co(.3, w / 2 - .35, 3.2); DO.congTo(0, w / 2 - .25, 2.2); if (q.lanh) DO.mayLanh(0, -w * .3, 6.2 - .4); q.phu && q.phu(o) } }
}
// nhà cấp 4 mái ngói đỏ có hiên
const cap4 = (w, q = {}) => ({ sau: q.sau || 8, k: 'moc', c: q.c || '#d9cba8', tang: [{ h: q.h || 2.9, cua: q.cua || [C(q.cd || 'gonau', 0, 0, 1.9, 2.2), C(q.cs || 'chopxanh', -w * .33, .8, 1.2, 1.3), C(q.cs || 'chopxanh', w * .33, .8, 1.2, 1.3)] }], mai: { k: 'ngoi', vn: q.vn || 'ngoicu', h: q.cao || 1.7 }, hien: q.hien === 0 ? [] : [{ y: 2.75, sau: q.hs || 1.5, doc: .3, c: q.hien || '#9a4a40', rem: q.rem ?? .2, cot: 2, k: q.hk }], phu(o) { if (q.ten) bien(q.ten, (q.hs || 1.5) + .08, -Math.min(w / 2 - .4, 2.2), Math.min(w / 2 - .4, 2.2), 2.35); DO.giay(.02, w * .16, 1.3, .5, .6); q.phu && q.phu(o) } })
// quán một tầng mái tôn
const quan = (w, q = {}) => ({ sau: q.sau || 7, k: 'moc', c: q.c || '#cfd3cc', tang: [{ h: 3, cua: [q.dong ? C(q.cd || 'cuonxanh', 0, 0, w - .8, 2.5, { ghep: w > 5 ? 2 : 1 }) : MO(q.long || 'hang', 0, w - .8, 2.5, { khep: [.1, .1], canh: q.cd || 'cuonxanh', day: 3.2 })] }], mai: { k: q.hoi ? 'tonhoi' : 'doc', ton: 1, h: .9, c: q.mai || '#4f7f9a' }, hien: [{ y: 2.95, sau: q.hs || 1.7, doc: .3, c: q.hien || '#3a6ea8', rem: .28 }], phu(o) { if (q.ten) bien(q.ten, (q.hs || 1.7) + .06, -Math.min(w / 2 - .3, 2.3), Math.min(w / 2 - .3, 2.3), 2.72); q.phu && q.phu(o) } })
// nhà tầng mái ngói kiểu mới
const maiThai = (w, q = {}) => { const o = nhaOng(w, { bc: q.bc, ...q }); o.mai = { k: 'ngoi', vn: 'ngoimoi', h: q.cao || 1.9, c: q.ngoi || '#ffffff', ra: .5 }; return o }

const cotHang = (u, C_ = ['#e0532a', '#f0b429', '#7fae3a']) => { for (let j = 0; j < 3; j++) { hop('ximang', .35 + j * .02, 1.05, j * .26, j * .26 + .24, u - .4, u + .4, chon(['#b98a55', '#a87a4a', '#c79a62'])); } for (let i = 0; i < 9; i++) cau('son', .5 + (i % 3) * .2, .82, u - .26 + (i / 3 | 0) * .26, .1, chon(C_)) }

// [s, bề rộng, bên, lùi, mô tả]
const NHA = {
  a: [
    [31.4, 5.3, 1, 5, () => nhaOng(5.3, { c: '#d6e0cc', t: 2, long: 'gas', ten: 'ga', cd: 'xepxanh', ton: '#8f3a33' })],
    [33, 5.2, -1, 5.2, () => nhaOng(5.2, { c: '#ecd7b4', t: 2, dong: 1, cd: 'xepvang', ton: '#3a7a9a' })],
    [38, 4.4, -1, 5.2, () => cap4(4.4, { sau: 10, c: '#cfc6ad', cua: [C('gonau', 0, 0, 2, 2.1)] })],
    [36.6, 4.9, 1, 4.6, () => nhaOng(4.9, { c: '#e9d9b0', t: 2, ten: 'xoi', long: 'phong', hien: '#b0402f', cd: 'xepvang', phu() { cotHang(-1.2); } })],
    [41.7, 5, 1, 4.6, () => nhaOng(5, { c: '#c7dbe2', t: 3, vien: '#ffffff', cs: 'nhomtrang', lc: 'inox', cl: '#c2c9cc', ten: 'dien', long: 'xuong', cd: 'cuonkem', ton: '#8f3a33' })],
    [48.3, 7.6, 1, 2.9, () => nhaOng(7.6, { c: '#efe2c2', t: 3, sau: 16, long: 'quanao', ten: 'quanao', cd: 'xepvang', bon: 'inox', tum: 1, lanh: 1, dua: .3, co: 1 })],
    [54.6, 4.7, 1, 4.4, () => nhaOng(4.7, { c: '#f0f0ea', t: 2, vien: '#9fb7a0', dong: 1, cd: 'xepxanh', ten: 'manh', lc: 'thang', cl: '#3f7a5a', ton: '#3a7a9a' })],
    [59.4, 4.8, 1, 4.4, () => nhaOng(4.8, { c: '#e8c9a0', t: 2, vien: '#fff4dc', ten: 'nhan', long: 'hang', cd: 'cuonxam', bon: 'xanh', phu() { cotHang(1.3, ['#d9d0a8', '#e9e6da']) } })],
    [45, 9.6, -1, 5, () => nhaOng(9.6, { c: '#dfe6dc', t: 3, sau: 18, vien: '#ffffff', cs: 'nhomtrang', cs2: 'kinhgo', long: 'hang', ten: 'tham', cd: 'xepxanh', gh: 3, bon: 'inox', tum: 1, co: 1 })],
    [57.6, 8.2, -1, 5, () => nhaOng(8.2, { c: '#f1dfc0', t: 2, sau: 20, vien: '#b5563e', cl: '#f3ead4', cs: 'chopnau', dong: 1, gh: 3, cd: 'xepvang', ton: '#a8443a' })],
  ],
  b: [
    [79, 5.9, 1, 3.2, () => nhaOng(5.9, { c: '#f2cf5a', t: 3, sau: 15, vien: '#fff3cf', cs: 'kinhgo', long: 'hangtreo', ten: 'yen', cd: 'xepvang', bon: 'inox', co: 1 })],
    [85.3, 6.4, 1, 3, () => quan(6.4, { sau: 6, c: '#d8c6a4', long: 'phong', ten: 'bun', hien: '#9a4438', mai: '#8f3f36', phu() { } })],
    [92.1, 6.7, 1, 4.6, () => nhaOng(6.7, { c: '#e3ecea', t: 2, vien: '#6fa0b0', cs: 'nhomtrang', dong: 1, cd: 'cuonkem', gh: 2, lc: 'inox', cl: '#c2c9cc' })],
    [99.2, 7, 1, 5.4, () => cap4(7, { c: '#d6c79f', ten: 'xuanloc' })],
    [106.6, 5.6, 1, 3, () => nhaOng(5.6, { c: '#d9ead2', t: 3, sau: 14, vien: '#ffffff', long: 'hang', ten: 'huong', cd: 'xepxanh', ton: '#3a7a5a', phu() { for (let i = 0; i < 4; i++) ong('son', [.5, 0, -1.8 + i * .5], [.5, .42, -1.8 + i * .5], .14, '#3f6fa0', 7) } })],
    [113, 6.4, 1, 5, () => cap4(6.4, { c: '#c9c2b0', cd: 'goxanh', hien: '#a5a398', hk: 'fibro', rem: 0 })],
    [119.9, 6.6, 1, 4.6, () => quan(6.6, { c: '#c9ccc4', long: 'xuong', ten: 'toan', cd: 'cuonxanh', phu() { for (let i = 0; i < 5; i++) ong('son', [.3 + i * .02, .32, 2.6 + i * .06], [.42 + i * .02, .32, 2.6 + i * .06], .3, '#1c1c1e', 10) } })],
    [128, 7.4, 1, 6, () => maiThai(7.4, { c: '#efe6d4', t: 2, sau: 9, dong: 1, cd: 'gokinh', gh: 2, vien: '#a5563c', cl: '#f3ead4' })],
    [135.6, 7, 1, 5, () => nhaOng(7, { c: '#f3f5f0', t: 2, sau: 8, vien: '#2f8a5e', cs: 'nhomtrang', long: 'kinh', ten: 'minhtam', cd: 'xepbac', lc: 'inox', cl: '#c2c9cc' })],
  ],
  c: [
    [162, 7.6, -1, 5, () => nhaOng(7.6, { c: '#e8dcc0', t: 2, sau: 10, long: 'hang', ten: 'hoctro', cd: 'xepxanh', ton: '#a8443a' })],
    [189.5, 12.6, -1, 5.4, () => cap4(12.6, { sau: 7, c: '#d5cfbe', vn: 'ngoimoi', cua: [C('gonau', -3.6, 0, 1.6, 2.2), C('gonau', 3.6, 0, 1.6, 2.2), C('chopxanh', -1.2, .8, 1.3, 1.3), C('chopxanh', 1.2, .8, 1.3, 1.3), C('chopxanh', -5.4, .8, 1, 1.3), C('chopxanh', 5.4, .8, 1, 1.3)] })],
    [153.5, 9, 1, 5, () => quan(9, { sau: 8, c: '#b9bcb4', long: 'xuong', ten: 'luc', hoi: 1, mai: '#3f74a4', phu() { for (let i = 0; i < 7; i++) ong('kim', [.4, 0, -3.8 + i * .12], [.05, 2.4, -3.9 + i * .14], .02, '#6d6f70', 4); tu('luoi', [.9, .05, -2.2], [.9, .05, -4], [.5, 2, -4], [.5, 2, -2.2], '#8a9094', [0, .5, .1, .9]) } })],
    [170.4, 10, 1, 4, () => nhaOng(10, { c: '#f0d9a8', t: 3, sau: 11, vien: '#fff6dc', cs: 'kinhgo', long: 'kinh', ten: 'anloc', cd: 'xepvang', gh: 3, bon: 'inox', co: 1, lanh: 1, tum: 1 })],
    [180.6, 9.6, 1, 4.4, () => maiThai(9.6, { c: '#f4f1e6', t: 2, sau: 17, dong: 1, cd: 'gokinh', gh: 3, vien: '#8f5a3c', cl: '#ffffff', ngoi: '#ffd9c8' })],
    [189.5, 7.4, 1, 6, () => cap4(7.4, { sau: 10, c: '#cbb98e', cd: 'gonau', hien: '#a5a398', hk: 'fibro', rem: 0 })],
    [210.5, 13, 1, 4.6, () => ({ sau: 26, k: 'moc', c: '#dfe3e2', kb: 'ton', cb: '#7f98a8', tang: [{ h: 4.6, cua: [C('kinh', -3.2, 0, 4.6, 2.9, { ghep: 2, vien: '#20242c' }), C('kinh', 3, .7, 4.6, 2.2, { ghep: 2, vien: '#20242c' })] }], mai: { k: 'tonhoi', h: 1.7, c: '#3c6fa6', mh: '#d6dcdd' }, phu() { bien('tap', .12, -3.6, 3.6, 3.15); for (const u of [-5.4, 5.4]) DO.denLong(.5, u, 3.1, 1) } })],
  ],
  d: [
    [225.6, 7, 1, 4.8, () => nhaOng(7, { c: '#e6d2ae', t: 2, sau: 18, dong: 1, cd: 'xepvang', gh: 2, ton: '#8f3a33' })],
    [235, 7.4, 1, 7.5, () => cap4(7.4, { c: '#d9d1bb', vn: 'ngoimoi', cs: 'chopnau' })],
    [247, 8, 1, 4.5, () => nhaOng(8, { c: '#d4e3ea', t: 2, sau: 17, vien: '#ffffff', long: 'hang', ten: 'bich', cd: 'xepxanh', gh: 2, bon: 'inox', phu() { cotHang(-2.6); cotHang(2.6, ['#c8322a', '#e9e6da']) } })],
    [262, 7.8, 1, 6, () => maiThai(7.8, { c: '#f5ecd6', t: 2, sau: 14, dong: 1, cd: 'gokinh', gh: 2, vien: '#6f8a5a', cl: '#ffffff' })],
    [271, 8, 1, 5, () => nhaOng(8, { c: '#efe9da', t: 3, sau: 18, vien: '#b5563e', cl: '#f3ead4', long: 'phong', ten: 'sen', cd: 'xepvang', gh: 2, tum: 1 })],
    [281, 4.2, 1, 7, () => quan(4.2, { sau: 5, dong: 1, c: '#c4bca6', mai: '#8f3f36', hien: '#8f3f36' })],
    [287, 4.4, 1, 10, () => cap4(4.4, { sau: 9, cua: [C('gonau', 0, 0, 1.8, 2.1)], hien: 0 })],
    [295.6, 6, 1, 12, () => nhaOng(6, { c: '#eadfc6', t: 2, sau: 12, dong: 1, cd: 'xepxanh', gh: 2 })],
  ],
  e: [
    [309.6, 7, 1, 6.6, () => nhaOng(7, { c: '#dcd2ba', t: 2, sau: 18, dong: 1, cd: 'cuonkem', gh: 2, vien: '#8a6a4a', cl: '#f3ead4' })],
    [321.4, 4.8, 1, 10, () => cap4(4.8, { sau: 8, cua: [C('goxanh', 0, 0, 1.8, 2.1)] })],
    [328.4, 7.8, 1, 13, () => maiThai(7.8, { c: '#e9efe6', t: 2, sau: 17, dong: 1, cd: 'gokinh', gh: 2, vien: '#5a7f6a', cl: '#ffffff' })],
    [335.4, 5.6, 1, 7.6, () => nhaOng(5.6, { c: '#f0e2c0', t: 2, sau: 15, long: 'hang', ten: 'dochoi', cd: 'xepxanh' })],
    [348, 8, 1, 6.4, () => quan(8, { sau: 6.4, c: '#dbe5d6', long: 'phong', ten: 'luan', mai: '#5a8a5e', hien: '#3f8a6a' })],
    [358, 6, 1, 5, () => nhaOng(6, { c: '#e2c9b2', t: 2, sau: 12, dong: 1, cd: 'xepvang', gh: 2, ton: '#3a7a9a' })],
    [364.2, 6, 1, 6, () => cap4(6, { sau: 11, vn: 'ngoimoi' })],
    [317, 7.6, -1, 5.4, () => nhaOng(7.6, { c: '#e9e4d2', t: 2, sau: 20, vien: '#a5563c', cl: '#f3ead4', dong: 1, cd: 'xepvang', gh: 2, bon: 'inox' })],
    [327, 9, -1, 6.4, () => cap4(9, { sau: 9, c: '#d2c7a6', vn: 'ngoimoi' })],
    [335.6, 6.2, -1, 9.4, () => cap4(6.2, { sau: 9, c: '#c9c2ae', hien: '#a5a398', hk: 'fibro', rem: 0 })],
    [341.6, 5.2, -1, 9, () => nhaOng(5.2, { c: '#cfe0d2', t: 2, sau: 15, dong: 1, cd: 'xepxanh', vien: '#ffffff' })],
    [351.5, 7, -1, 8, () => maiThai(7, { c: '#f2ead6', t: 2, sau: 16, dong: 1, cd: 'gokinh', gh: 2, vien: '#8a5a3a', cl: '#ffffff' })],
  ],
  f: [
    [383, 7.8, 1, 5, () => cap4(7.8, { sau: 9, c: '#d9c79c' })],
    [391.4, 7, 1, 7, () => cap4(7, { sau: 8, c: '#cfc8b2', cs: 'chopnau', hien: '#a5a398', hk: 'fibro', rem: 0 })],
    [403.4, 8.6, 1, 4.6, () => nhaOng(8.6, { c: '#e9d6b4', t: 2, sau: 13, dong: 1, cd: 'xepvang', gh: 3, ton: '#a8443a' })],
    [411.8, 7.8, 1, 4.6, () => cap4(7.8, { sau: 10, vn: 'ngoimoi' })],
    [420.4, 8, 1, 4.6, () => maiThai(8, { c: '#e6ece4', t: 2, sau: 12, dong: 1, cd: 'gokinh', gh: 2, vien: '#6f8a5a', cl: '#ffffff' })],
    [382, 5.6, -1, 4.6, () => nhaOng(5.6, { c: '#ead9b6', t: 2, sau: 10, dong: 1, cd: 'xepxanh' })],
    [387.4, 4.8, -1, 4.6, () => cap4(4.8, { sau: 8, cua: [C('gonau', 0, 0, 1.8, 2.1)] })],
    [392.6, 5, -1, 4.6, () => nhaOng(5, { c: '#d0dfe4', t: 2, sau: 10, vien: '#ffffff', long: 'hang', ten: 'nga', cd: 'cuonxam' })],
    [397.6, 4.6, -1, 4.8, () => quan(4.6, { sau: 7, dong: 1, c: '#c8c2b0', mai: '#8f3f36' })],
    [404.8, 8.6, -1, 5, () => cap4(8.6, { sau: 8.5, c: '#d6c9a4' })],
    [412.4, 5.8, -1, 4.8, () => nhaOng(5.8, { c: '#efe3c6', t: 2, sau: 9, dong: 1, cd: 'xepvang' })],
  ],
}
const MAI = { bang: '#a9a294', ngoi: '#a5604a', tonhoi: '#4a7ba6', doc: '#6f8a98' }
const nhaXa = ds => { for (const [s, w, S, lui, f] of ds) { const o = f(), H = .14 + o.tang.reduce((a, t) => a + (t.h || 3.2), 0), k = o.mai.k; khoiXa(khungS(A6 + s, S * lui, 0, S > 0 ? PI : 0), -o.sau, 0, -w / 2, w / 2, H, o.c || '#efe6d0', o.mai.ton && k === 'bang' ? o.mai.ton : k === 'doc' || k === 'tonhoi' ? o.mai.c : k === 'ngoi' && o.mai.vn === 'ngoimoi' ? '#b0573f' : MAI[k], k === 'ngoi' ? 'ngoi' : k === 'tonhoi' ? 'hoi' : 'bang') } }
function* dungNha(tho, ds) { for (const [s, w, S, lui, f] of ds) { tho.nha(s, w, { ...f(), S, lui }); yield } }

// ===== vật nhỏ trước nhà =====
export const tetCay = (tho, s, d, i, z = 1.3) => { const q = khungS(A6 + s, d, 0, i * 2.4).scale(V(z, z, z)); vat(tho, q, k => i % 2 ? daoXa(k, k, theDao(i % 4 + 1), i % 4 + 1) : quatXa(k, k, i % 2 + 1)); tho.chan(q, -.25, .25, -.25, .25, 0, 1.2) }
const banGhe = (tho, s, d, c = '#2f62b0') => { vat(tho, khungS(A6 + s, d), k => { DV.dat(k, q => DV.banNhua(q, c)); for (const [x, z] of [[.6, 0], [-.6, .1], [0, .62], [.1, -.6]]) DV.dat(k, q => DV.gheNhua(q, chon(['#c23a30', '#2f62b0', '#2f8a5a'])), x, 0, z) }); tho.chan(khungS(A6 + s, d), -.35, .35, -.35, .35, 0, .6) }
const rungXe = (tho, s, d, n, q, b = .75, dx = 0) => { for (let i = 0; i < n; i++) tho.xe(khungS(A6 + s + i * b, d + i * dx, 0, q + ng(-.12, .12)), chon(['#b3242a', '#2f4a7a', '#1f2226', '#d9d9d4', '#6a6a68', '#3f7a5a'])) }

// ===== khu a: hai dãy phố sát ngã tư =====
const xa = {}
const khu = (ma, hop, dung, ve, gan = 95, them = {}) => { if (ve) { ve(); xa[ma] = dungXa(ma) } khuMoi({ ma: 'c2_' + ma, hop, gan, xa: gan + 55, *dung(q) { gieo(ma.charCodeAt(0) * 31); const t = moTho(q); yield* dung(t); yield* t.xong() }, ...them }, xa[ma]) }
khu('a', hopS([[29, -24], [29, 20], [66, -24], [66, 20]]), function* (t) {
  yield* dungNha(t, NHA.a)
  cotDien(t, [[33, 3.6], [66.5, 3.6], [101, 3.6]]); yield
  rungXe(t, 43.4, -4.5, 3, PI / 2); rungXe(t, 55.6, 3.9, 2, -PI / 2); yield
  tetCay(t, 40.3, -4.4, 1); tetCay(t, 49.7, -4.4, 2); tetCay(t, 44.6, 3.7, 4, 1.2); tetCay(t, 61.6, 4, 3); yield
  nguoiO(t, 38, 4.2, PI / 2); nguoiO(t, 47, -4.3, -PI / 2, { tay: 1 }); nguoiO(t, 58.8, 4, PI); yield
}, () => nhaXa(NHA.a))

// ===== khu b: dãy bên phải đối diện chợ =====
khu('b', hopS([[72, 3], [72, 20], [140, 3], [140, 20]]), function* (t) {
  yield* dungNha(t, NHA.b)
  cotDien(t, [[101, 3.6], [140.5, 3.6], [175.5, 3.4]]); yield
  banGhe(t, 84, 3.9, '#c23a30'); banGhe(t, 86.6, 4, '#2f62b0'); rungXe(t, 88.8, 4, 4, -PI / 2); rungXe(t, 117.6, 4, 3, -PI / 2, .9); yield
  for (const [s, i] of [[82, 1], [95.6, 2], [103, 3], [110, 2], [124, 1], [131.8, 4]]) { tetCay(t, s, 4.1, i); yield }
  nguoiO(t, 84.9, 4.4, 0, { ngoi: 1 }); nguoiO(t, 107, 3.7, -PI / 2, { tay: 1 }); nguoiO(t, 120.5, 4.2, .4); yield
  t.cay('nho', khungS(A6 + 125.2, 4.6), .9, 1); t.cay('nho', khungS(A6 + 141.4, 6.5), 1, 2)
}, () => nhaXa(NHA.b))

// ===== khu chợ: nhà lồng Chợ Gạo mái tôn đỏ =====
const DO_MAI = '#b2392c'
// nhà lồng: khung mt, x là bề ngang (hai mái dốc), u là chiều dài
const nhaLong = (t, mt, B, L, q = {}) => {
  const h = q.h || 3.1, c = q.cao || 1.6, W = B / 2, m = q.mau || DO_MAI, nc = Math.max(1, Math.round(L / 4.6))
  t.dat(mt, () => {
    hop('ximang', -W, W, 0, .12, -L / 2, L / 2, '#b3aea2', 'd')
    for (let i = 0; i <= nc; i++) { const u = -L / 2 + .25 + (L - .5) * i / nc; for (const x of [-W + .3, W - .3]) hop('son', x - .12, x + .12, .12, h, u - .12, u + .12, '#d9d4c4', 'd'); ong('kim', [-W + .3, h, u], [W - .3, h, u], .05, '#7a8a94', 4); for (const e of [-1, 1]) { ong('kim', [e * (W - .3), h, u], [0, h + c, u], .05, '#7a8a94', 4); ong('kim', [e * W * .5, h, u], [e * W * .5, h + c * .5, u], .03, '#7a8a94', 4) } }
    for (const e of [-1, 1]) tonSong(0, h + c + .06, e * (W + .55), h - c * .55 / W + .06, -L / 2 - .4, L / 2 + .4, m, { b: .5, a: .035 })
    hop('kim', -.22, .22, h + c + .04, h + c + .13, -L / 2 - .4, L / 2 + .4, '#96301f', 'd')
    for (const s of [-1, 1]) { const u = s * (L / 2 + .3); tu('kim', [-W, h, -u], [W, h, -u], [0, h + c, -u], [0, h + c, -u], '#a33a2c') }
    for (let i = 0; i < nc; i++) { const u = -L / 2 + L * (i + .5) / nc; tu('den', [-.05, h - .02, -(u - .5)], [.05, h - .02, -(u - .5)], [.05, h - .02, -(u + .5)], [-.05, h - .02, -(u + .5)], '#dfe9ff') }
  })
  for (let i = 0; i <= nc; i++) for (const x of [-W + .3, W - .3]) { const u = -L / 2 + .25 + (L - .5) * i / nc; t.chan(mt, x - .12, x + .12, u - .12, u + .12, 0, 3) }
}
// một sạp bê tông bày hàng: loại rau, quả, thịt, khô, vải
const QUA = [['#e0532a', '#f0b429'], ['#f2d34a', '#e8c02a'], ['#c8202a', '#a8182a'], ['#7fae3a', '#4f8a2f'], ['#f08a2a', '#e86a1a']]
const sap = (t, mt, x, u, loai) => {
  t.dat(mt, () => {
    hop('ximang', x - .5, x + .5, .12, .8, u - .95, u + .95, '#c9c5ba', 'd'); hop('son', x - .54, x + .54, .8, .85, u - .98, u + .98, '#e8e4d8', 'd')
    if (loai === 'qua' || loai === 'rau') for (let i = 0; i < 3; i++) { const v = u - .62 + i * .62, m = chon(QUA); hop('ximang', x - .4, x + .4, .85, 1, v - .28, v + .28, '#b98a55', 'd'); if (loai === 'qua') for (let j = 0; j < 7; j++) cau('son', x - .24 + (j % 3) * .24, 1.02 + (j > 5 ? .1 : 0), v - .16 + (j / 3 | 0) * .16, .1, chon(m), 1, 6); else for (let j = 0; j < 5; j++) chop('son', x - .28 + j * .14, 1, v + ng(-.12, .12), .13, ng(.14, .26), chon(['#4f8a2f', '#6fa83a', '#3f7a35', '#8fb84a']), 5) }
    else if (loai === 'thit') { hop('ximang', x - .42, x + .42, .85, .91, u - .8, u + .8, '#a87a4a', 'd'); for (let i = 0; i < 5; i++) hop('son', x - .3, x + ng(.05, .3), .91, .98, u - .7 + i * .29, u - .5 + i * .29, chon(['#c9584e', '#b8433c', '#e3a39a', '#d9776c']), 'd') }
    else if (loai === 'kho') for (let i = 0; i < 6; i++) { const a = x - .24 + (i % 2) * .48, v = u - .6 + (i / 2 | 0) * .6; ong('ximang', [a, .85, v], [a, 1.12, v], .2, '#d8cdb0', 7, .22); cau('son', a, 1.12, v, .2, chon(['#8a5a34', '#c8a03a', '#e9e2cc', '#6a3a24', '#c8322a']), .35, 6) }
    else for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) hop('son', x - .36, x + .36, .85 + j * .09, .93 + j * .09, u - .85 + i * .44, u - .47 + i * .44, chon(['#c8323a', '#2f62b0', '#e8c02a', '#7a4a8a', '#e9e6da', '#3f8a6a']), 'd')
  })
  t.chan(mt, x - .5, x + .5, u - .95, u + .95, 0, 1)
}
const doVai = (t, mt, x, u0, u1) => { t.dat(mt, () => { for (const u of [u0, u1]) ong('kim', [x, 0, u], [x, 2.1, u], .025, '#8a9094', 5); ong('kim', [x, 2.1, u0], [x, 2.1, u1], .022, '#8a9094', 5); const n = Math.round((u1 - u0) / .2); for (let i = 0; i < n; i++) { const u = u0 + .1 + i * .2, h = ng(.75, 1.15), m = chon(['#c8323a', '#2f62b0', '#e8c02a', '#7a4a8a', '#e9e6da', '#3f8a6a', '#e88aa0', '#26262c']); tu('son', [x - .24, 2.05 - h, -u], [x + .24, 2.05 - h, -u - .03], [x + .2, 2.05, -u - .03], [x - .2, 2.05, -u], m) } }); t.chan(mt, x - .15, x + .15, u0, u1, 0, 1.4) }
const o_ = (t, s, d, m, r = 1.35) => { const mt = khungS(A6 + s, d); t.dat(mt, () => { ong('kim', [0, 0, 0], [0, 2.5, 0], .025, '#c9cdd0', 5); const n = 8; for (let i = 0; i < n; i++) { const a = i / n * 2 * PI, b = (i + 1) / n * 2 * PI; tu('son', [Math.cos(a) * r, 2.12, Math.sin(a) * r], [Math.cos(b) * r, 2.12, Math.sin(b) * r], [0, 2.52, 0], [0, 2.52, 0], i % 2 ? m : '#f2ead8') } }); t.chan(mt, -.08, .08, -.08, .08, 0, 1.6) }
const sapDat = (t, s, d, q) => { const mt = khungS(A6 + s, d, 0, q), m = chon(QUA); t.dat(mt, () => { hop('son', -.6, .6, 0, .03, -.9, .9, chon(['#2f62b0', '#c8c2b0', '#3f8a6a']), 'd'); for (let i = 0; i < 6; i++) { const x = -.3 + (i % 2) * .6, u = -.6 + (i / 2 | 0) * .6; ong('ximang', [x, .03, u], [x, .16, u], .2, '#b98a55', 8, .26); for (let j = 0; j < 4; j++) i % 2 ? cau('son', x + (j % 2 ? .08 : -.08), .2, u + (j > 1 ? .08 : -.08), .1, chon(m), 1, 6) : chop('son', x + (j % 2 ? .07 : -.07), .15, u + (j > 1 ? .07 : -.07), .12, .22, chon(['#4f8a2f', '#6fa83a', '#8fb84a']), 5) } }); t.chan(mt, -.6, .6, -.9, .9, 0, .6) }
const LONG = [[93.5, -12.5, 7, 27], [127, -15.5, 7, 22], [91, -36, 8, 28], [91, -45, 8, 28], [123.5, -42, 8.4, 27], [123.5, -51.5, 8.4, 27]]
khu('cho', hopS([[66, -4], [66, -62], [141, -4], [141, -62]]), function* (t) {
  matDat(t, 'via', 66, 141.5, -60, -6, .012, '#cdc8bb'); yield
  const LOAI = [['qua', 'rau'], ['kho', 'vai'], ['thit', 'rau'], ['kho', 'qua'], ['vai', 'vai'], ['thit', 'thit']]
  for (const [i, [s, d, B, L]] of LONG.entries()) {
    const mt = khungS(A6 + s, d); nhaLong(t, mt, B, L); yield
    const gan = i < 2, n = Math.floor((L - 2) / (gan ? 2.5 : 3.6))
    for (let j = 0; j < n; j++) { const u = -L / 2 + 1.6 + j * (L - 3.2) / (n - 1); for (const [e, x] of [[0, -B / 2 + 1.35], [1, B / 2 - 1.35]]) if (N() < .9) sap(t, mt, x, u, LOAI[i][e]); if (j % 2) yield }
  }
  for (const d of [-20, -37.5]) { nhaLong(t, khungS(A6 + 69.4, d, 0, PI / 2), 6, 16.5, { h: 2.9, cao: 1.2 }); yield; for (let j = 0; j < 4; j++) sap(t, khungS(A6 + 69.4, d, 0, PI / 2), 1.4, -6 + j * 4, j % 2 ? 'kho' : 'vai'); yield }
  // cổng chợ mở ra đường
  t.dat(khungS(A6 + 111.4, -5.2), () => { for (const u of [-3.4, 3.4]) { hop('son', -.22, .22, 0, 3.9, u - .22, u + .22, '#b5563e', 'd'); chop('son', 0, 3.9, u, .42, .3, '#d9a63a') } for (const y of [3.1, 3.95]) hop('kim', -.05, .05, y, y + .07, -3.2, 3.2, '#8a9094'); anh('q_cho', .07, -2.3, 2.3, 3.16, 3.94); tu('anh2', [-.07, 3.16, -2.3], [-.07, 3.16, 2.3], [-.07, 3.94, 2.3], [-.07, 3.94, -2.3], '#ffffff', uvO('q_cho')); for (const u of [-2.7, 2.7]) DO.denLong(.1, u, 3.05, 1.1) })
  for (const u of [-3.4, 3.4]) t.chan(khungS(A6 + 111.4, -5.2, u), -.22, .22, -.22, .22, 0, 3); yield
  // hàng ngồi dọc mép đường, ô che
  for (let i = 0; i < 9; i++) { const s = 79 + i * 3.6 + (i > 7 ? 9 : 0); sapDat(t, s, -6.3, (i % 3) * .2); if (i % 2) o_(t, s + .9, -7.3, chon(['#c8322a', '#2f62b0', '#e8a02a', '#3f8a5a'])); yield }
  doVai(t, khungS(A6 + 121, -8.6), 0, -3, 0); doVai(t, khungS(A6 + 126, -8.6), 0, -3, 0); doVai(t, khungS(A6 + 124, -7), 0, -3, 1); yield
  // góc đào quất Tết
  for (let i = 0; i < 9; i++) { tetCay(t, 130.6 + (i % 5) * 1.7, -6.6 - (i / 5 | 0) * 1.8, i, 1.45); yield }
  for (const [s, d, q] of [[82, -29, 0], [96, -28.5, 1], [104, -29.6, 2], [110, -33, .4], [116, -30, 1.4], [122, -32, .1]]) { sapDat(t, s, d, q); yield }
  o_(t, 97, -29.8, '#2f62b0', 1.6); o_(t, 117, -31.2, '#c8322a', 1.6)
  for (const [s, d, q, o] of [[80.2, -7.4, PI / 2, { ngoi: 1, non: 1 }], [87.4, -7.4, PI / 2, { ngoi: 1, non: 1 }], [94.8, -7.4, PI / 2, { ngoi: 1, non: 1 }], [83.4, -5.3, -PI / 2, { tay: 1 }], [98, -12.5, 0, {}], [91, -12.4, PI, { tay: 1 }], [104, -5.4, 1, {}], [111, -9, .3, {}], [120, -15.6, 0, { tay: 1 }], [128, -15.4, PI, {}], [132.6, -5.1, -PI / 2, {}], [134, -9.8, PI / 2, { non: 1 }], [96.6, -30.8, 0, { non: 1, ngoi: 1 }], [92, -36, .6, {}], [112, -31, 2, { tay: 1 }], [118, -42, 0, {}], [74.6, -22, 1.2, {}], [72.2, -31, 2.2, { tay: 1 }]]) { nguoiO(t, s, d, q, o); yield }
  rungXe(t, 104.8, -7.6, 3, 0, .8, .1); rungXe(t, 115.4, -5.9, 4, 0); yield
  t.dat(new T.Matrix4(), () => { const a = i => V(0, 4.4, 0).applyMatrix4(khungS(A6 + i, -7)), b = i => V(0, 4.8, 0).applyMatrix4(khungS(A6 + i, 3.4)); D.nheo(a(84), b(88), .5, 16); D.nheo(b(112), a(116), .5, 16) }); yield
  // dãy lều sau chợ và rặng cây ven kênh
  for (let i = 0; i < 6; i++) { t.nhaO(khungS(A6 + 82 + i * 8.6, -61.4), 7.4, quan(7.4, { sau: 5, dong: 1, c: ['#c4bca6', '#cfd3cc', '#b9b4a2'][i % 3], mai: i % 2 ? '#8f3f36' : '#7f8f98', hien: i % 2 ? '#8f3a33' : '#4f7f9a', cd: i % 2 ? 'cuonkem' : 'cuonxanh' }), i + 3); yield }
  for (let i = 0; i < 7; i++) t.cay(i % 3 ? 'xoai' : 'bang', khungS(A6 + 70 + i * 11, -70 - (i % 2) * 4), 1 + (i % 3) * .12, i)
  t.cay('bang', khungS(A6 + 109.6, -24), 1, 1, .3); t.cay('bang', khungS(A6 + 75, -29), .9, 3)
}, () => { for (const [s, d, B, L] of LONG) khoiXa(khungS(A6 + s, d), -B / 2 - .5, B / 2 + .5, -L / 2, L / 2, 2.9, '#8f8a80', DO_MAI, 'ngoi', 1.7); for (const d of [-20, -37.5]) khoiXa(khungS(A6 + 69.4, d, 0, PI / 2), -3.4, 3.4, -8.2, 8.2, 2.7, '#8f8a80', DO_MAI, 'ngoi', 1.3) }, 90)

// ===== khu c: ngõ hàng quán cạnh chợ, tiệm vàng, phòng tập, vườn rau trước cổng trường =====
const NGO = [['quanao', '#e9d9b0', 2, 'hangtreo'], [0, '#cfd6cc', 1], ['nhan', '#d9e4ea', 2, 'hang'], [0, '#efe0c4', 2], ['manh', '#d6cdb6', 1, 'phong'], [0, '#dfe6dc', 2], ['dien', '#e8d2b0', 1, 'xuong'], [0, '#ede6d2', 2], [0, '#cdd8dc', 1]]
const ngoNha = (i) => { const [ten, c, t_, lg] = NGO[i]; return t_ > 1 ? nhaOng(6.6, { c, t: 2, sau: 9, ten: ten || undefined, long: lg, dong: !ten, cd: i % 4 ? 'xepvang' : 'xepxanh', gh: 2, ton: i % 3 ? undefined : '#a8443a' }) : quan(6.6, { sau: 8.6, c, ten: ten || undefined, long: lg, dong: !ten, mai: i % 2 ? '#a8443a' : '#4f7f9a', hien: i % 2 ? '#8f3a33' : '#3a6ea8' }) }
export const VUON = [[160, 219, -44, -13]] // vườn rau trước cổng trường [s0, s1, d0, d1]
const ngoO = i => khungS(A6 + 147.4, -9.6 - i * 6.75, 0, -PI / 2)
khu('c', hopS([[143, -66], [143, 24], [221, -66], [221, 30]]), function* (t) {
  matDat(t, 'via', 141.5, 147.3, -66, -6, .012, '#c4bfb2'); yield
  yield* dungNha(t, NHA.c)
  for (let i = 0; i < NGO.length; i++) { t.nhaO(ngoO(i), 6.6, ngoNha(i), i); yield }
  // mái bạt và hàng quà vặt cạnh ngõ, chỗ học trò hay ngồi
  t.dat(khungS(A6 + 174.5, -6), () => { for (const u of [-6, -2, 2, 6]) for (const x of [-3.6, 0]) ong('kim', [x, 0, u], [x, x ? 2.9 : 2.4, u], .03, '#8a9094', 5); tonSong(-3.8, 3, .5, 2.4, -6.3, 6.3, '#3a78b0', { b: .4 }) })
  for (const u of [-6, -2, 2, 6]) for (const x of [-3.6, 0]) t.chan(khungS(A6 + 174.5 + u, -6 + x), -.05, .05, -.05, .05, 0, 2); yield
  for (const [s, d, c] of [[169.6, -7, '#c23a30'], [172.4, -8, '#2f62b0'], [175.6, -7, '#c23a30'], [178.8, -7.9, '#2f8a5a']]) { banGhe(t, s, d, c); yield }
  // xe hàng rong bán xiên, chè
  t.dat(khungS(A6 + 181.4, -5), () => { hop('kim', -.45, .45, .5, 1, -.8, .8, '#c9cdd0'); for (const u of [-.6, .6]) ong('kim', [-.45, .32, u], [.45, .32, u], .3, '#26262a', 9); for (const x of [-.42, .42]) for (const u of [-.75, .75]) ong('kim', [x, 1, u], [x, 2.05, u], .018, '#8a9094', 4); tu('son', [-.7, 2.05, 1], [.7, 2.05, 1], [.7, 2.2, -1], [-.7, 2.2, -1], '#c8322a'); anh('q_xoi', .46, -.75, .75, .58, .92); tu('cuasang', [.45, 1, .75], [.45, 1, -.75], [.45, 1.45, -.75], [.45, 1.45, .75], '#dfe9ea', [.01, .01, .02, .02]) }); t.chan(khungS(A6 + 181.4, -5), -.45, .45, -.8, .8, 0, 1.5); yield
  nguoiO(t, 182.8, -5, 0, { ngoi: 0 }); nguoiO(t, 180, -4.4, .2, { ao: '#f2f2ee', quan: '#22304a', k: .86 }); nguoiO(t, 180.2, -5.3, .1, { ao: '#f2f2ee', quan: '#22304a', k: .84 }); nguoiO(t, 172.9, -8.6, 0, { ao: '#f2f2ee', quan: '#22304a', k: .86, ngoi: 1 }); nguoiO(t, 169.7, -5.9, PI, { ao: '#c23a30', quan: '#22304a', k: .86 }); nguoiO(t, 145.6, -22, -.3, { tay: 1 }); nguoiO(t, 144, -34, 2.8); nguoiO(t, 170.6, 3.6, -PI / 2, { ao: '#b0305a' }); yield
  // vườn rau từng luống, bờ rào
  for (const [a, b, c, d] of VUON) { matDat(t, 'dat', a, b, c, d, .006, '#a8946e'); let i = 0; for (let x = d - 1; x > c; x -= 2.1, i++) { matDat(t, 'dat', a + 1, b - 1, x - 1.4, x, .05, i % 3 ? '#8a7450' : '#99825a', 30); if (i % 4 !== 3) matDat(t, 'co', a + 1.2, b - 1.2, x - 1.2, x - .2, .1, ['#8fbf6a', '#c5d88a', '#7aa85a'][i % 3], 30); if (i % 3 === 2) yield } }
  matDat(t, 'dat', 158, 219, -78, -45, .006, '#9a8a68'); yield
  t.dat(khungS(A6 + 208, -4.8), () => rao(0, -10.6, 12.6, { h: 1.3, k: 'thang', c: '#6f8a6a', be: ['moc', '#b9b2a0', .4], d: .2 })); t.chan(khungS(A6 + 208, -4.8), -.1, .1, -10.6, 12.6, 0, 1.4); yield
  t.dat(khungS(A6 + 200, 4.8), () => rao(0, -3.4, 3.4, { h: 1.6, k: 'xay', c: '#c9c2ae', be: ['moc', '#c9c2ae', 1.6] })); t.chan(khungS(A6 + 200, 4.8), -.1, .1, -3.4, 3.4, 0, 1.6); yield
  for (const [s, d, k, z] of [[197.4, 8, 'xoai', .8], [201.6, 9, 'nho', 1.1], [199, 14, 'xoai', .95], [198.4, -9, 'nho', 1], [218.4, -9, 'xoai', .7], [159, -16, 'nho', .9], [222.2, 8, 'nho', 1]]) t.cay(k, khungS(A6 + s, d), z, s)
  rungXe(t, 206, 4.1, 6, -PI / 2, .8); rungXe(t, 168, 3.7, 2, -PI / 2, .8); yield
  for (const [s, d, i] of [[166.4, 3.8, 1], [174.8, 3.8, 3], [184.8, 4, 2], [157.4, -4.6, 2], [165.6, -4.6, 1]]) { tetCay(t, s, d, i); yield }
  cotDien(t, [[175.5, 3.4], [203, 3.4], [240, 3.5]]); yield
}, () => { nhaXa(NHA.c); for (let i = 0; i < NGO.length; i++) { const t_ = NGO[i][2]; khoiXa(ngoO(i), -8.8, 0, -3.3, 3.3, t_ > 1 ? 7 : 3.2, NGO[i][1], t_ > 1 ? '#a9a294' : i % 2 ? '#a8443a' : '#4f7f9a') } }, 90)

// ===== khu d: dãy đối diện trường =====
khu('d', hopS([[222, 3.4], [222, 28], [300, 3.4], [300, 28]]), function* (t) {
  yield* dungNha(t, NHA.d)
  cotDien(t, [[240, 3.5], [276.4, 3.5], [303, 3.5]]); yield
  for (const [s, w, d] of [[241, 3.6, 4.4], [254.6, 5, 4.4], [278.6, .1, 0], [289, 12, 4.6]]) if (w > 1) { t.dat(khungS(A6 + s, d), () => rao(0, -w / 2, w / 2, { h: 1.5, k: 'xay', be: ['moc', chon(['#c9c2ae', '#d8cfae', '#c2beb0']), 1.5] })); t.chan(khungS(A6 + s, d), -.1, .1, -w / 2, w / 2, 0, 1.5) } yield
  for (const [s, d, k, z] of [[230.6, 8, 'nho', 1.2], [241.4, 7, 'xoai', .8], [255.6, 8, 'xoai', .85], [276.6, 9, 'nho', 1], [290, 7.4, 'nho', 1.1], [300.4, 9, 'xoai', .9], [284, 17, 'xoai', 1]]) t.cay(k, khungS(A6 + s, d), z, s)
  banGhe(t, 268.8, 4.3, '#2f8a5a'); banGhe(t, 272.6, 4.4, '#c23a30'); rungXe(t, 274.4, 4.2, 2, -PI / 2, .8); rungXe(t, 249.4, 4, 2, -PI / 2, .8); yield
  for (const [s, d, i] of [[244, 4.1, 2], [250.4, 4.1, 1], [266.6, 4.6, 3], [229.8, 4.3, 4]]) { tetCay(t, s, d, i); yield }
  const HS = { ao: '#f2f2ee', quan: '#22304a', k: .86 }; nguoiO(t, 268.8, 4.9, 0, { ...HS, ngoi: 1 }); nguoiO(t, 272.6, 5, 0, { ...HS, ngoi: 1, ao: '#c23a30' }); nguoiO(t, 246.6, 4.2, -PI / 2, { non: 1 }); yield
}, () => nhaXa(NHA.d), 90)

// ===== khu e: xóm ngay sau trường =====
khu('e', hopS([[303, -28], [303, 30], [371, -28], [371, 30]]), function* (t) {
  yield* dungNha(t, NHA.e)
  cotDien(t, [[303, 3.5], [338.6, 3.5], [372, 3.5]]); yield
  for (const [s, w, d, S] of [[303.4, 4.4, 4.6], [316, 5, 5], [341.4, 4, 4.8], [327, 9, -4.4], [335.6, 5.8, -4.6], [346, 3.4, -4.6], [352, 6.6, -4.8]]) { t.dat(khungS(A6 + s, d), () => rao(0, -w / 2, w / 2, { h: 1.55, k: s % 2 > .8 ? 'mac' : 'xay', c: '#7d8f86', be: ['moc', chon(['#c9c2ae', '#d8cfae', '#cfc6b0']), s % 2 > .8 ? .6 : 1.55], d: .18 })); if (w > 5) t.dat(khungS(A6 + s, d), () => { for (const u of [-w / 2, w / 2]) tru(0, u, .2, 1.9, { k: 'moc', c: '#d0c7ae', mu: 'chop' }) }); t.chan(khungS(A6 + s, d), -.1, .1, -w / 2, w / 2, 0, 1.6) } yield
  for (const [s, d, k, z] of [[303, 8, 'xoai', .8], [313.8, 8, 'nho', 1.1], [322, -5.6, 'nho', 1], [331.6, -7, 'xoai', .8], [346.4, -9, 'xoai', .9], [341.6, 9, 'nho', 1.1], [353, 9, 'xoai', .8], [356.4, -7, 'nho', 1.2], [368.6, 8, 'nho', 1]]) t.cay(k, khungS(A6 + s, d), z, s)
  // ao sen nhỏ cạnh quán: chỉ là khoảnh vườn có chum nước
  for (const [s, d, i] of [[343.4, 5, 1], [352.8, 5.2, 2], [332, 5.6, 3], [313, -4.6, 4], [321.4, -4.6, 1]]) { tetCay(t, s, d, i); yield }
  banGhe(t, 346.4, 4.9, '#2f8a5a'); banGhe(t, 349.6, 4.9, '#2f8a5a'); rungXe(t, 337.6, 5.4, 2, -PI / 2, .8); nguoiO(t, 346.4, 5.5, 0, { ngoi: 1 }); nguoiO(t, 319, -4.3, -PI / 2, { tay: 1 }); yield
}, () => nhaXa(NHA.e), 90)

// ===== khu f: cuối tuyến, chỗ quay đầu xe, ruộng =====
khu('f', hopS([[374, -20], [374, 20], [424, -30], [424, 30]]), function* (t) {
  yield* dungNha(t, NHA.f)
  cotDien(t, [[372, 3.5], [398.6, 3.5], [424, 3.6]]); yield
  for (const [s, d, k, z] of [[377, 7, 'xoai', .8], [397.4, 8, 'nho', 1.1], [377.4, -7, 'xoai', .85], [399.4, -6, 'nho', .9], [416.4, -8, 'xoai', 1], [424, -16, 'nho', 1.2]]) t.cay(k, khungS(A6 + s, d), z, s)
  // chỗ quay đầu: sân bê tông tròn, bờ rào cây và ruộng phía sau
  t.dat(khungS(A6 + 419.6, -4), () => { const n = 20, r = 7.4; for (let i = 0; i < n; i++) { const a = i / n * 2 * PI, b = (i + 1) / n * 2 * PI, P = q => [Math.cos(q) * r, .02, Math.sin(q) * r]; tu('via', P(b), P(a), [0, .02, 0], [0, .02, 0], '#cfcabd', [Math.cos(b) * 2.4, Math.sin(b) * 2.4, Math.cos(a) * 2.4, Math.sin(a) * 2.4, 0, 0, 0, 0]) } }); yield
  const r = khungS(A6 + 424.4, 0, 3.2); t.dat(r, () => { for (let i = 0; i < 26; i++) { const x = -12.5 + i; cau('tron', x, .5, ng(-.12, .12), ng(.5, .72), chon(['#3f6b30', '#4b7a38', '#35602b']), 1.1, 6) } }); t.chan(khungS(A6 + 424.4, 0, 3.2), -13, 13, -.4, .4, 0, 1.2); yield
  for (const [s, d, i] of [[407.6, 4, 2], [416.2, 4, 1], [395.2, -4, 3]]) { tetCay(t, s, d, i); yield }
  rungXe(t, 400.8, 4.1, 2, -PI / 2, .8); nguoiO(t, 409, -4.2, 0); nguoiO(t, 409.9, -4.4, PI, { tay: 1 }); yield
}, () => nhaXa(NHA.f), 90)
