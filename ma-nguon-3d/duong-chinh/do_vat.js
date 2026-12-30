// Đồ vật dùng chung của làng: xe máy, xe đạp, ghế đá, chậu cảnh, quất, đào, đồ thờ, đồ trà, bát đĩa, đồ gỗ.
// Mỗi mẫu là một hàm nhận bộ dựng khối k (lớp Khoi ở hinh.js hay c3_chung.js đều được), dựng quanh gốc toạ độ, đáy ở y = 0.
// Đặt vào cảnh: dat(q, mau, x, y, z, xoay, co). Máy yếu (DT) dùng ít múi hơn, dáng giữ nguyên.
import * as T from 'three'
import { Khoi, V, PI, TAU, kep, luoi, hopBo, ongCong, la, laNho, xucXac } from './hinh.js'

const TS = new URLSearchParams(location.search)
export const DT = TS.has('dt') || (!TS.has('s') && matchMedia('(pointer:coarse)').matches)
// thap: đang dựng mẫu mức vừa (máy yếu luôn dùng mức này). voiMuc dựng tạm bằng mức khác rồi trả lại
let thap = DT
export const voiMuc = (m, f) => { const cu = thap; thap = DT || m; try { return f() } finally { thap = cu } }
const n = (nhieu, it) => thap ? it : nhieu
const mau = c => new T.Color(c), pha = (a, b, t) => mau(a).lerp(mau(b), t)
const NGANG = [PI / 2, 0, 0], DOC = [0, PI / 2, 0]

// Đặt một mẫu vào bộ dựng q
export const dat = (q, f, x = 0, y = 0, z = 0, ry = 0, s = 1) => { // ry là góc quanh trục đứng hoặc [rx, ry, rz]
  const k = new Khoi(); f(k)
  q.g.push(k.gop().applyMatrix4(new T.Matrix4().compose(V(x, y, z), new T.Quaternion().setFromEuler(Array.isArray(ry) ? new T.Euler(...ry) : new T.Euler(0, ry, 0)), V(s, s, s)))); return q
}
// Vành tròn; máy yếu thì dây mảnh chỉ ba cạnh
const vg = (k, R, r, x, y, z, c, rot, m = 18, s = [1, 1, 1]) => { const g = new T.TorusGeometry(R, r, n(6, r < .012 ? 3 : 5), m).scale(...s); if (rot) g.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(...rot))); k.them(g.translate(x, y, z), c) }
// Hộp bo cạnh; món nhỏ trên máy yếu thì dùng hộp thường
export const bo = (k, w, h, d, x, y, z, c, rot, b = .012) => {
  if (thap && Math.max(w, h, d) < .13) return void (k.hopThang || k.hop).call(k, w, h, d, x, y, z, c, rot || undefined)
  const g = hopBo(w, h, d, b); if (rot) g.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(...rot)))
  k.them(g.translate(x, y, z), c)
}
// Cho bộ dựng q tự bo cạnh mọi hộp đủ dày, dùng ở nơi còn dựng đồ gỗ bằng q.hop
export const mem = q => { q.hopThang = q.hop; q.hop = (w, h, d, x, y, z, c, rot) => { const m = Math.min(w, h, d); if (m < .02) q.hopThang(w, h, d, x, y, z, c, rot); else bo(q, w, h, d, x, y, z, c, rot, Math.min(.014, m * .3)); return q }; return q }
// Khối thuôn theo trục z từ các mặt cắt [z, y giữa, nửa rộng, nửa cao], lệch ngang x
const thuon = (k, S, c, m = n(14, 8), x = 0) => k.them(luoi(S.map(([z, y, w, h]) => Array.from({ length: m }, (_, j) => { const a = j / m * TAU, p = Math.cos(a), q = Math.sin(a); return [x + w * Math.sign(q) * Math.abs(q) ** .8, y + h * Math.sign(p) * Math.abs(p) ** .8, z] })), true), c)
const oc = (k, A, r, c, d = 10, m = 6) => k.them(ongCong(A, r, n(d, Math.max(2, Math.ceil(d * .6))), n(m, Math.max(3, m - 2))), c)
// Tấm bo góc đùn dày, nằm trong mặt phẳng xy, quay lưng về z = 0
const tamBo = (k, w, h, day, r, x, y, z, c, rot) => {
  const s = new T.Shape(), a = w / 2, b = h / 2; s.moveTo(-a + r, -b); s.lineTo(a - r, -b); s.quadraticCurveTo(a, -b, a, -b + r); s.lineTo(a, b - r); s.quadraticCurveTo(a, b, a - r, b); s.lineTo(-a + r, b); s.quadraticCurveTo(-a, b, -a, b - r); s.lineTo(-a, -b + r); s.quadraticCurveTo(-a, -b, -a + r, -b)
  const g = new T.ExtrudeGeometry(s, { depth: day, bevelEnabled: false, curveSegments: n(5, 3) }); if (rot) g.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(...rot))); k.them(g.translate(x, y, z), c)
}

// ==================== XE ====================
// Bánh xe: lốp, vành, nan, trục; trục nằm ngang theo x
const banh = (k, z, y, R, lop, nan, tru, { lopC = '#17181b', vanhC = '#c4c8cc', nanC = '#b9bdc2', gai = 0 } = {}) => {
  vg(k, R - lop, lop, 0, y, z, lopC, DOC, n(30, 16)); vg(k, R - lop * 2.05, lop * .42, 0, y, z, vanhC, DOC, n(30, 14))
  if (gai) for (let i = 0; i < gai; i++) { const a = i / gai * TAU; k.hop(lop * 1.5, .008, .014, 0, y + (R - .001) * Math.cos(a), z + (R - .001) * Math.sin(a), '#0c0d0f', [a, 0, 0]) }
  const r1 = R - lop * 2.2; for (let i = 0; i < nan; i++) { const a = i / nan * TAU, b = a + (i % 4 < 2 ? .55 : -.55), s = i % 2 ? 1 : -1; k.ong([s * tru * .8, y + tru * .8 * Math.cos(b), z + tru * .8 * Math.sin(b)], [0, y + r1 * Math.cos(a), z + r1 * Math.sin(a)], .0028, .0028, nanC, 3, true) }
  k.ong([-tru * 1.6, y, z], [tru * 1.6, y, z], tru * .62, tru * .62, vanhC, n(12, 7)); for (const s of [-1, 1]) k.ong([s * tru * .95, y, z], [s * tru * 1.15, y, z], tru, tru, '#8d9298', n(14, 8))
}
// Chắn bùn cong ôm bánh, từ góc a tới góc b (0 là đỉnh, dương về phía trước)
const chanBun = (k, z, y, R, w, a, b, c, m = n(12, 6)) => {
  const mat = e => Array.from({ length: m + 1 }, (_, i) => { const t = a + (b - a) * i / m, u = i / m, g = w * (.72 + .28 * Math.sin(PI * kep(u, .08, .92))); return [-1, -.55, 0, .55, 1].map(s => { const r = R + e - .3 * w * s * s; return [s * g, y + r * Math.cos(t), z + r * Math.sin(t)] }) })
  k.them(luoi(mat(0)), c); k.them(luoi(mat(-.006).map(h => h.reverse())), '#26282c')
}
// Xe số phổ thông, không nhãn hiệu. Bánh ở z = ±0,62, đầu xe về +z, yên cao 0,8. Trả hai phần: cao su và nhựa sần; sơn và kim loại.
// dangDi: xe có người đang chạy thì gập chân chống
export const xeMay = (c = '#b3242a', dangDi = false) => {
  const k = new Khoi(), t = new Khoi(), DEN = '#1a1b1f', KIM = '#c9cdd1', XAM = '#878c92', KY = n(1, 0)
  for (const z of [.62, -.62]) banh(t, z, .29, .298, .05, n(20, 10), .055, { gai: n(26, 0) })
  // phuộc trước, đĩa phanh, chắn bùn trước
  for (const s of [-1, 1]) { k.ong([s * .075, .29, .63], [s * .075, .56, .535], .021, .021, XAM, n(9, 6)); k.ong([s * .075, .54, .54], [s * .07, .8, .455], .016, .016, KIM, n(9, 5)) }
  k.ong([.045, .29, .62], [.052, .29, .62], .105, .105, '#a9aeb3', n(20, 10)); k.hop(.03, .06, .05, .062, .37, .575, '#3a3d42'); chanBun(k, .62, .29, .335, .068, -1.05, .85, c)
  // cổ lái, yếm hai cánh ôm về sau, lòng yếm đen
  k.ong([0, .56, .5], [0, .98, .385], .035, .03, DEN, n(9, 6))
  for (const s of [-1, 1]) { const mat = (d, b) => Array.from({ length: b + 1 }, (_, i) => { const v = i / b, y = .93 - .6 * v, w = .13 + .085 * Math.sin(PI * kep(v * 1.05, 0, 1)) - .03 * v; return [0, .3, .62, .88, 1].map(u => [s * (.02 + w * u), y - .05 * u * u * (v > .5 ? -1 : 1) * v, .455 - .17 * v + d - .105 * u * u - .05 * Math.sin(PI * v)]) }); const b = n(9, 5), H = mat(0, b), G = mat(-.014, b); k.them(luoi(s > 0 ? H : H.map(h => h.reverse())), c); t.them(luoi(s > 0 ? G.map(h => h.reverse()) : G), '#2a2c31'); if (KY) oc(k, H.map(h => s > 0 ? h[4] : h[0]), .006, pha(c, '#000000', .3), 9, 5); k.o(s * .075, .8, .455, .034, '#f2a53a', [1.35, .62, .5], n(10, 6)) }
  k.them(luoi([[.9, .47], [.78, .475], [.62, .44], [.45, .385]].map(([y, z], i) => [-.05, -.02, .02, .05].map((x, j) => [x * (1.1 - i * .12), y, z + (j % 3 ? .018 : 0)]))), pha(c, '#ffffff', .12))
  // cụm đầu: vỏ, chóa đèn, đồng hồ, tay lái, tay phanh, gương
  thuon(k, [[.528, .92, .05, .04], [.51, .92, .1, .075], [.44, .94, .125, .085], [.36, .965, .11, .07], [.3, .98, .05, .035]], c); k.o(0, .915, .52, .074, '#f4f2e6', [1.12, .82, .5], n(16, 9)); vg(k, .076, .008, 0, .915, .522, KIM, [0, 0, 0], n(20, 12), [1.12, .82, 1])
  bo(t, .15, .035, .085, 0, 1.022, .365, '#15161a', [-.5, 0, 0]); for (const s of [-1, 1]) k.ong([s * .036, 1.036, .356], [s * .036, 1.041, .354], .028, .028, '#e9ece6', n(14, 8)); k.hop(.003, .002, .022, .036, 1.043, .352, '#d3301f', [-.5, .5, 0])
  oc(k, [[-.33, .99, .27], [-.24, 1.0, .33], [-.1, .985, .375], [.1, .985, .375], [.24, 1.0, .33], [.33, .99, .27]], .011, XAM, 14, 7)
  for (const s of [-1, 1]) { t.ong([s * .235, 1.0, .333], [s * .345, .988, .262], .018, .019, DEN, n(10, 6)); bo(t, .05, .038, .045, s * .215, 1.0, .345, '#26282c'); oc(k, [[s * .2, 1.0, .372], [s * .27, .995, .368], [s * .335, .98, .318]], .006, KIM, 5, 5); oc(k, [[s * .19, 1.01, .345], [s * .205, 1.1, .35], [s * .255, 1.165, .335]], .006, DEN, 5, 5); t.o(s * .275, 1.195, .33, .062, DEN, [1.05, .68, .3], n(14, 8)); k.o(s * .275, 1.195, .318, .054, '#b9ccd6', [1.05, .66, .22], n(14, 8)) }
  // sườn giữa, ốp thân và đuôi, cổ yên
  thuon(t, [[.36, .5, .06, .1], [.2, .47, .065, .085], [.05, .48, .075, .09], [-.1, .5, .085, .1]], '#303238'); thuon(k, [[.1, .5, .05, .05], [-.02, .53, .115, .095], [-.22, .58, .135, .105], [-.45, .64, .135, .095], [-.66, .7, .105, .07], [-.82, .745, .06, .035], [-.86, .755, .02, .012]], c, n(16, 10))
  for (const s of [-1, 1]) { thuon(k, [[.02, .47, .008, .012], [-.12, .5, .014, .035], [-.35, .56, .014, .03], [-.58, .64, .008, .01]], '#e6e8ea', 6, s * .127); k.o(s * .095, .7, -.79, .03, '#f2a53a', [.8, .7, 1.3], n(9, 6)) }
  // yên hai tầng, viền chỉ, tay dắt sau, đèn hậu
  thuon(t, [[.06, .69, .05, .02], [-.0, .715, .1, .045], [-.18, .735, .125, .05], [-.36, .75, .135, .055], [-.44, .778, .135, .06], [-.62, .79, .125, .055], [-.74, .792, .085, .035], [-.77, .79, .03, .015]], '#1e1e22', n(16, 10)); if (KY) for (const s of [-1, 1]) oc(t, [[s * .09, .705, .0], [s * .128, .715, -.2], [s * .138, .735, -.42], [s * .126, .76, -.64]], .004, '#6b6b70', 10, 4)
  oc(k, [[-.11, .74, -.5], [-.13, .8, -.66], [-.09, .835, -.84], [.09, .835, -.84], [.13, .8, -.66], [.11, .74, -.5]], .011, KIM, 14, 6); k.o(0, .725, -.845, .055, '#d11f1a', [1.35, .72, .55], n(14, 8)); chanBun(t, -.62, .29, .34, .075, -1.95, .2, '#1c1d21')
  bo(k, .19, .135, .008, 0, .515, -.935, '#eef0ee', [-.28, 0, 0], .004); bo(t, .2, .145, .006, 0, .515, -.929, '#26282c', [-.28, 0, 0], .004)
  // máy: lốc, xi lanh nằm có cánh tản nhiệt, nắp tròn, bình chứa
  bo(k, .17, .17, .24, 0, .32, .02, '#8f9499', null, .035); for (let i = 0; i < n(7, 4); i++) bo(k, .13, .12, .009, 0, .36 + i * .004, .16 + i * n(.02, .034), '#a7acb1', null, .003); k.ong([0, .375, .15], [0, .4, .33], .05, .046, '#7b8086', n(10, 6)); for (const s of [-1, 1]) { k.ong([s * .08, .32, .02], [s * .112, .32, .02], .085, .075, '#a2a7ac', n(18, 10)); k.ong([s * .112, .32, .02], [s * .118, .32, .02], .04, .036, '#6d7278', n(12, 7)) }
  // ống xả bên phải, nắp che nóng, càng sau, hộp xích bên trái, giảm xóc lò xo
  oc(k, [[-.03, .34, .33], [-.07, .22, .33], [-.13, .17, .2], [-.15, .175, -.1], [-.155, .2, -.3]], .017, KIM, 12, 7); k.ong([-.158, .195, -.26], [-.175, .3, -.86], .036, .046, '#d2d5d8', n(14, 8)); k.ong([-.175, .3, -.86], [-.176, .305, -.885], .03, .02, '#33363b', n(12, 7)); bo(t, .02, .05, .3, -.205, .252, -.52, '#24262a', [.18, 0, 0], .008)
  bo(t, .03, .075, .62, .115, .3, -.32, '#1d1e22', [.02, 0, 0], .014); k.ong([-.1, .31, -.05], [-.1, .29, -.62], .019, .017, XAM, 7)
  for (const s of [-1, 1]) { const A = V(s * .125, .32, -.57), B = V(s * .12, .62, -.43); k.ong(A.toArray(), B.toArray(), .013, .013, KIM, n(8, 5)); for (let i = 0; i < n(9, 4); i++) { const p = A.clone().lerp(B, .22 + i * n(.075, .17)), q = p.clone().lerp(B, .07); if (thap) k.ong(p.toArray(), q.toArray(), .03, .022, '#c23a2c', 5, true); else vg(k, .024, .006, p.x, p.y, p.z, '#c23a2c', [PI / 2 - .44, 0, 0], 12) } k.ong([s * .1, .235, .1], [s * .24, .225, .1], .01, .01, XAM, 6); bo(t, .09, .022, .045, s * .215, .235, .1, '#1b1c1f', null, .008) }
  oc(k, [[.12, .24, .12], [.13, .22, .22], [.16, .235, .27]], .007, KIM, 5, 5); oc(k, [[-.13, .23, .12], [-.14, .2, .2], [-.18, .21, .25]], .007, KIM, 5, 5); 
  oc(t, dangDi ? [[.1, .22, -.05], [.13, .2, -.2], [.15, .21, -.3]] : [[.1, .22, -.05], [.17, .06, -.12], [.2, .0, -.1]], .01, DEN, 5, 5)
  return { tron: t.gop(), kim: k.gop() }
}
// Xe đạp mi-ni: khung hạ, nan hoa, xích, giỏ, đèo hàng. Bánh ở z = ±0,5
export const xeDap = (c = '#3b6fa8', dangDi = false) => {
  const k = new Khoi(), t = new Khoi(), KIM = '#c6cace', y = .33, TR = [0, .28, -.03]
  for (const z of [.5, -.5]) banh(t, z, y, .33, .017, n(28, 14), .026, { vanhC: '#d3d6d9', nanC: '#cfd3d6' })
  const o = (a, b, r = .016, m = c) => k.ong(a, b, r, r, m, n(9, 5)); // khung
  oc(k, [[0, .74, .375], [0, .55, .27], [0, .38, .1], TR], .019, c, 10, 8); oc(k, [[0, .68, .385], [0, .5, .22], [0, .42, .0], [0, .44, -.09]], .015, c, 10, 7); o(TR, [0, .8, -.165], .017); o([0, .62, .405], [0, .8, .355], .022)
  for (const s of [-1, 1]) { o([s * .045, y, -.5], [s * .03, .29, -.05], .01); o([s * .045, y, -.5], [s * .02, .66, -.14], .009); oc(k, [[s * .045, y, .5], [s * .045, .55, .425], [s * .03, .63, .405]], .012, c, 5, 6); for (const z of [.5, -.5]) for (const e of [-1, 1]) if (!thap || e > 0) k.ong([s * .045, y, z], [s * .032, y + .345 * Math.cos(.9), z + e * .345 * Math.sin(.9)], .003, .003, KIM, 3) }
  chanBun(k, .5, y, .352, .03, -1.2, .65, c); chanBun(k, -.5, y, .352, .032, -1.6, .75, c)
  // cổ tay lái, ghi đông cong, tay nắm, phanh, chuông
  o([0, .78, .36], [0, 1.0, .29], .013, KIM); oc(k, [[-.27, .99, .12], [-.25, 1.02, .2], [-.12, 1.0, .29], [.12, 1.0, .29], [.25, 1.02, .2], [.27, .99, .12]], .01, KIM, 14, 6); for (const s of [-1, 1]) { t.ong([s * .262, 1.01, .175], [s * .272, .985, .07], .016, .017, '#26272b', n(9, 6)); oc(k, [[s * .235, 1.0, .235], [s * .25, .985, .17], [s * .255, .965, .1]], .005, KIM, 4, 4) } k.o(.15, 1.025, .275, .024, '#d6d9dc', [1, .75, 1], n(12, 7))
  // giỏ mây nhựa đan nan
  { const G = '#d9d6cc', q = (u, h) => { const a = u * TAU, w = .1 + .055 * h, d = .075 + .045 * h; return [w * Math.sign(Math.cos(a)) * Math.abs(Math.cos(a)) ** .5, .735 + h * .2, .51 + .02 * h + d * Math.sign(Math.sin(a)) * Math.abs(Math.sin(a)) ** .5] }, m = n(26, 14), vg = n(5, 3); for (let i = 0; i < m; i++) k.ong(q(i / m, 0), q(i / m, 1), .0032, .0032, G, 3, true); for (let j = 0; j <= vg; j++) { const P = Array.from({ length: n(20, 12) + 1 }, (_, i) => q(i / n(20, 12), j / vg)); for (let i = 0; i < P.length - 1; i++) k.ong(P[i], P[i + 1], j === vg ? .0075 : .0034, j === vg ? .0075 : .0034, j === vg ? '#efece2' : G, 4, true) } for (let i = -2; i <= 2; i++) k.ong([i * .035, .735, .45], [i * .035, .735, .57], .003, .003, G, 3, true); o([0, .79, .37], [0, .79, .45], .006, KIM) }
  // yên lò xo, cọc yên
  o([0, .78, -.16], [0, .87, -.185], .013, KIM); thuon(t, [[.0, .9, .012, .012], [-.05, .905, .03, .024], [-.14, .91, .055, .03], [-.24, .92, .095, .036], [-.3, .925, .085, .03], [-.325, .922, .04, .014]], '#241f1e'); for (const s of [-1, 1]) for (let i = 0; i < n(3, 2); i++) vg(k, .016, .004, s * .055, .872 + i * .012, -.27, KIM, NGANG, n(10, 6))
  // đùi đĩa, xích, líp, hộp che xích, bàn đạp
  vg(k, .082, .006, .045, TR[1], TR[2], KIM, DOC, n(24, 12)); for (let i = 0; i < 5; i++) { const a = i * TAU / 5; k.ong([.045, TR[1], TR[2]], [.045, TR[1] + .08 * Math.cos(a), TR[2] + .08 * Math.sin(a)], .006, .005, KIM, 4) } vg(k, .035, .006, .045, y, -.5, '#8d9298', DOC, n(14, 8)); for (const e of [-1, 1]) for (let i = 0; i < n(20, 1); i++) { const m = n(20, 1), a = [.045, TR[1] + e * .084, TR[2]], b = [.045, y + e * .038, -.5], p = u => a.map((v, j) => v + (b[j] - v) * u); k.ong(p(i / m), p((i + n(.72, 1)) / m), .0055, .0055, '#4a4d52', 4) }
  { const mat = d => [0, .5, 1].map(u => [[d, TR[1] + .115 - .055 * u, TR[2] + .06 - .5 * u], [d, TR[1] + .02 + .02 * u, TR[2] + .085 - .52 * u]]); k.them(luoi(mat(.056)), c) }
  for (const s of [-1, 1]) { const e = [s * .075, TR[1] - s * .155, TR[2] + s * .055]; k.ong([s * .055, TR[1], TR[2]], e, .009, .008, KIM, 6); bo(t, .085, .02, .055, s * .125, e[1], e[2], '#2b2c30', null, .005) } k.ong([-.06, TR[1], TR[2]], [.06, TR[1], TR[2]], .018, .018, KIM, 8)
  // đèo hàng, đèn trước, mắt mèo, chân chống
  for (const s of [-1, 1]) { oc(k, [[s * .02, .7, -.17], [s * .055, .71, -.3], [s * .055, .71, -.72], [s * .02, .71, -.75]], .007, KIM, 8, 5); k.ong([s * .05, y, -.5], [s * .055, .71, -.62], .006, .006, KIM, 5) } for (let i = 0; i < 4; i++) k.ong([-.055, .712, -.33 - i * .12], [.055, .712, -.33 - i * .12], .005, .005, KIM, 5); k.ong([0, .7, .46], [0, .7, .5], .02, .034, KIM, n(12, 7)); k.o(0, .7, .5, .031, '#f6f3e2', [1, 1, .35], n(12, 7)); k.o(0, .6, -.742, .022, '#d3201c', [1, 1, .6], n(10, 6))
  k.ong([.05, y, -.5], dangDi ? [.07, y + .04, -.82] : [.11, .01, -.42], .008, .008, KIM, 5)
  return { tron: t.gop(), kim: k.gop() }
}

// ==================== NGOÀI TRỜI ====================
// Ghế đá mài: mặt bo tròn, lưng vồng có khung chạm hoa chanh, hai chân lượn. Dài 1,5 theo x, lưng ở z = -0,22
export const gheDa = k => {
  const A = '#c8bfae', B = '#b3aa98', C = '#d8d0c0'
  bo(k, 1.5, .085, .44, 0, .452, .005, A, null, .028); bo(k, 1.42, .03, .36, 0, .4, 0, B, null, .01)
  { const s = new T.Shape(); s.moveTo(-.75, 0); s.lineTo(.75, 0); s.lineTo(.75, .3); s.quadraticCurveTo(.74, .385, .64, .385); s.bezierCurveTo(.4, .385, .3, .46, 0, .46); s.bezierCurveTo(-.3, .46, -.4, .385, -.64, .385); s.quadraticCurveTo(-.74, .385, -.75, .3); s.lineTo(-.75, 0); const g = new T.ExtrudeGeometry(s, { depth: .05, bevelEnabled: true, bevelThickness: .014, bevelSize: .014, bevelSegments: n(3, 1), curveSegments: n(12, 6) }); g.applyMatrix4(new T.Matrix4().makeRotationX(-.09)).translate(0, .5, -.245); k.them(g, A) }
  // khung chìm và hoa chạm ở lưng
  const L = (x, y) => [x, .5 + y, -.176 - .09 * y]; oc(k, [L(-.66, .06), L(-.66, .32), L(-.6, .335), L(-.3, .37), L(0, .4), L(.3, .37), L(.6, .335), L(.66, .32), L(.66, .06), L(.6, .055), L(-.6, .055), L(-.66, .06)], .009, C, 40, 5)
  for (const [x, r] of [[0, .085], [-.4, .055], [.4, .055]]) { for (let i = 0; i < 4; i++) { const a = i * PI / 2 + PI / 4; k.o(x + r * .62 * Math.cos(a), .71 + r * .62 * Math.sin(a), -.192, r * .5, C, [1, .6, .22], n(10, 6), [0, 0, a]) } k.o(x, .71, -.19, r * .28, C, [1, 1, .4], n(10, 6)); vg(k, r * 1.12, .006, x, .71, -.192, C, [-.09, 0, 0], n(26, 14)) }
  // chân: mặt nghiêng lượn chữ S, đế rộng
  for (const x of [-.55, .55]) { const s = new T.Shape(); s.moveTo(-.2, 0); s.lineTo(.2, 0); s.lineTo(.2, .05); s.bezierCurveTo(.12, .08, .1, .16, .12, .23); s.bezierCurveTo(.13, .31, .19, .33, .2, .4); s.lineTo(-.2, .4); s.bezierCurveTo(-.19, .33, -.13, .31, -.12, .23); s.bezierCurveTo(-.1, .16, -.12, .08, -.2, .05); k.them(new T.ExtrudeGeometry(s, { depth: .1, bevelEnabled: !thap, bevelThickness: .008, bevelSize: .008, bevelSegments: 1, curveSegments: n(8, 4) }).rotateY(PI / 2).translate(x - .05, 0, 0), B); for (const e of [-1, 1]) vg(k, .045, .008, x + e * .058, .21, 0, C, DOC, n(16, 8)) }
}
// Chậu: 0 đất nung vành dày, 1 sứ trắng vẽ lam, 2 xi măng sáu cạnh. Miệng rộng 0,3, cao 0,42
export const chauTrong = (k, kieu = 0) => {
  const M = [['#a5563c', '#8d4530', '#bd6b4e'], ['#e9e6dc', '#3f63a4', '#f5f3ec'], ['#8b9aa0', '#75848a', '#a3b0b5']][kieu], m = kieu === 2 ? 6 : n(26, 14)
  k.tien([[0, 0], [.19, 0], [.205, .012], [.2, .035], [.185, .045], [.205, .1], [.245, .24], [.27, .345], [.272, .36], [.302, .365], [.308, .385], [.306, .412], [.296, .42], [.268, .42], [.262, .4], [.255, .37], [0, .37]], 0, 0, 0, (x, y, z) => y < .045 ? M[1] : y > .362 && Math.hypot(x, z) > .262 ? M[2] : y > .36 ? '#4a3526' : M[0], m)
  for (const [y, r] of [[.12, .215], [.335, .27]]) vg(k, r, .005, 0, y, 0, M[1], NGANG, m); const h = n(10, 6)
  if (kieu < 2) for (let i = 0; i < h; i++) { const a = i / h * TAU, r = .245, P = (u, y, d = 0) => { const R = r + (y - .23) * .27 + .004 + d; return [R * Math.cos(a + u), y, R * Math.sin(a + u)] }; if (kieu) { for (let j = 0; j < 5; j++) { const b = j * TAU / 5; k.o(...P(.075 * Math.cos(b), .23 + .02 * Math.sin(b)), .0125, M[1], [1, 1, 1], 5) } k.o(...P(0, .23), .008, '#c8a23a', [1, 1, 1], 5) } else oc(k, [P(-.2, .2), P(-.1, .26), P(0, .2), P(.1, .26), P(.2, .2)], .006, M[2], 8, 5) }
  // sỏi mặt chậu, rêu
  const { rr } = xucXac(5 + kieu); for (let i = 0; i < n(16, 6); i++) { const a = rr(0, TAU), r = rr(.05, .24); k.o(r * Math.cos(a), .372, r * Math.sin(a), rr(.014, .026), ['#6d6458', '#8c8474', '#5f7a3e'][i % 3], [1.2, .6, 1], 5) }
}
// Một chùm lá mọc quanh điểm p theo hướng h
const chumLa = (k, X, p, h, sl, dai, rong, C, day = !thap) => { for (let i = 0; i < sl; i++) { const d = V(X.rr(-1, 1), X.rr(-.35, 1), X.rr(-1, 1)).normalize().multiplyScalar(.9).add(h).normalize(), g = p.clone().add(V(X.rr(-1, 1), X.rr(-1, 1), X.rr(-1, 1)).multiplyScalar(dai * .3)), v = V(X.rr(-.5, .5), 1, X.rr(-.5, .5)), a = dai * X.rr(.75, 1.2), b = rong * X.rr(.85, 1.15); k.them(day ? la(g, d, v, a, b, { doan: 2, map: .72, cong: -.18, long: .3 }) : laNho(g, d, v, a, b), X.pick(C)) } }
// Lõi tán lá: khối sần sẫm màu nằm trong cho tán khỏi rỗng
const loiLa = (k, X, c, r, s, C, m = n(12, 8)) => { const g = new T.SphereGeometry(1, m, Math.ceil(m * .7)), p = g.attributes.position, S = new Map(); for (let i = 0; i < p.count; i++) { const t = [p.getX(i), p.getY(i), p.getZ(i)].map(e => e.toFixed(3)).join(); if (!S.has(t)) S.set(t, X.rr(.82, 1.12)); const e = S.get(t) * r; p.setXYZ(i, c.x + p.getX(i) * e * s[0], c.y + p.getY(i) * e * s[1], c.z + p.getZ(i) * e * s[2]) } g.computeVertexNormals(); k.them(g, () => X.pick(C)) }
// Hoa năm cánh ở p, quay mặt về h
export const hoa5 = (k, p, h, r, c, nh = '#f6d34a', canh = 5, chum = .25) => {
  h = h.clone().normalize(); const u = V(h.y, h.z, -h.x).cross(h).normalize(), v = h.clone().cross(u), P = [], I = []; P.push(...p.toArray())
  for (let i = 0; i < canh; i++) for (const [e, q, l] of [[-.36, .78, .16], [0, 1.02, chum], [.36, .78, .16]]) { const a = (i + e) / canh * TAU, s = p.clone().addScaledVector(u, r * q * Math.cos(a)).addScaledVector(v, r * q * Math.sin(a)).addScaledVector(h, r * l); P.push(s.x, s.y, s.z) }
  for (let i = 0; i < canh; i++) { const a = 1 + i * 3; I.push(0, a, a + 1, 0, a + 1, a + 2) }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); const t = mau(c), d = nh && thap ? pha(c, nh, .3).multiplyScalar(.75) : pha(c, '#7a1030', .35); let i = 0; k.them(g, () => i++ ? t : d)
  if (nh && !thap) k.o(p.x + h.x * r * .12, p.y + h.y * r * .12, p.z + h.z * r * .12, r * .24, nh, [1, 1, 1], 4)
}
// Cây cảnh trong chậu: thân uốn, nhiều tán lá, có hoa thì điểm hoa
export const chauCay = (k, kieu = 0, hoa = 0, hat = 1) => {
  chauTrong(k, kieu); const X = xucXac(hat * 97 + 11), C = [['#3f6d33', '#4f8040', '#5e9149'], ['#35622f', '#477a3a', '#6b9a4c']][hat % 2], T0 = [V(0, .37, 0), V(.05, .5, .02), V(-.03, .64, .01), V(.02, .8, -.02)]
  oc(k, T0, t => .03 * (1 - t * .55), '#6a4e38', 8, 7); const tan = [[0, .98, 0, .2], [.2, .74, .06, .17], [-.2, .8, -.04, .17], [.05, .7, -.2, .15], [-.05, .66, .2, .15], [.14, .92, -.12, .14], [-.14, .93, .12, .14]]
  for (const [x, y, z, r] of tan) { const c = V(x, y, z); oc(k, [T0[2].clone().lerp(T0[1], X.R()), c.clone().multiplyScalar(.6).add(V(0, y * .36, 0)), c], t => .013 * (1 - t * .6), '#6a4e38', 4, 5); loiLa(k, X, c, r * .8, [1, .78, 1], ['#2c5226', '#345c2c', '#3b6a32']); const m = n(38, 26); for (let i = 0; i < m; i++) { const q = 1 - 2 * (i + .5) / m, a = i * 2.4, s = Math.sqrt(1 - q * q), h = V(s * Math.cos(a), q * .8, s * Math.sin(a)); chumLa(k, X, c.clone().addScaledVector(h, r * .7), h, n(2, 2), .115, .056, C); if (hoa && i % n(3, 3) === 0 && q > -.4) hoa5(k, c.clone().addScaledVector(h, r * 1.06), h.clone().add(V(0, .3, 0)), .05, hoa) } }
}
// Chậu cúc mâm xôi: tán tròn kín hoa nhiều lớp cánh. Dáng giống bản cũ của chương 4
export const chauCuc = (k, m1 = '#ffc21f', m2 = '#f5a81a', hat = 1) => {
  dat(k, q => chauTrong(q, 0), 0, 0, 0, 0, .78); const X = xucXac(hat * 31 + 3), C = ['#3b6a30', '#4a7f3a', '#5b9147'], m = n(84, 46); loiLa(k, X, V(0, .43, 0), .245, [1, .84, 1], ['#2f5a28', '#3b6a30', '#447a38'], n(16, 10))
  for (let i = 0; i < m; i++) { const u = (i + .5) / m, a = i * 2.4, s = Math.sin(u * 1.75), h = V(s * Math.cos(a), Math.cos(u * 1.75), s * Math.sin(a)), p = V(0, .45, 0).add(V(h.x * .27, h.y * .24, h.z * .27)); chumLa(k, X, p.clone().addScaledVector(h, -.03), h, n(2, 1), .1, .05, C); const c = X.R() < .3 ? m2 : m1; hoa5(k, p, h, .056, c, 0, n(9, 6), .1); hoa5(k, p.clone().addScaledVector(h, .008), h, .036, pha(c, '#ffffff', .18), '#d98a1a', n(8, 5), .45) }
}
// Cây quất tán nón: chậu, thân, lá nhỏ dày, quả chín vàng cam lẫn quả xanh. Trả lá thân (k) và quả (q) riêng để quả hắt sáng nhẹ
export const cayQuat = (k, q, hat = 1) => {
  const X = xucXac(hat * 53 + 7), C = ['#2f6230', '#3d7a3a', '#4b8a42', '#5b994c'], G = '#5a4632'; dat(k, c => chauTrong(c, hat % 2), 0, 0, 0, 0, .92)
  oc(k, [V(0, .34, 0), V(.02, .6, .01), V(-.01, 1.0, 0), V(0, 1.5, 0)], t => .032 * (1 - t * .8), G, 8, 7); const L = ['#24502a', '#2b5a2e', '#326635']; for (const [y, r, e] of [[.68, .27, .6], [.9, .215, .8], [1.14, .15, 1.05], [1.36, .085, 1.4]]) loiLa(k, X, V(0, y, 0), r, [1, e, 1], L, n(12, 7)); const m = n(190, 130)
  for (let i = 0; i < m; i++) { const t = (i + X.R()) / m, a = i * 2.4 + X.R(), R = (.41 - .345 * t) * (i % 3 ? .9 + .16 * X.R() : .7), y = .5 + t * 1.06, h = V(Math.cos(a), .25, Math.sin(a)), p = V(R * Math.cos(a), y, R * Math.sin(a)); if (i % 5 === 0) k.ong([0, y - .12, 0], p.toArray(), .008, .003, G, 3, true); chumLa(k, X, p, h, n(4, 3), n(.105, .125), n(.05, .062), C) }
  const s = n(60, 40); for (let i = 0; i < s; i++) { const t = (i + .5) / s, a = i * 2.4 + .8, R = (.49 - .38 * t) * X.rr(.94, 1.08), y = .46 + t * 1.04, r = X.rr(.032, .041), c = X.R() < .07 ? '#b3a83a' : X.pick(['#ff8a1a', '#ff9a26', '#f97c12']), x = R * Math.cos(a), z = R * Math.sin(a); q.o(x, y, z, r, c, [1, .94, 1], n(9, 6)); k.ong([x, y + r * .85, z], [x * .93, y + r * 1.9, z * .93], .0025, .0025, '#4f7a30', 3, true); if (i % 3 === 0) k.them(laNho(V(x, y + r, z), V(Math.cos(a + 1), .2, Math.sin(a + 1)), V(0, 1, 0), .08, .04), C[2]) }
}
// Cây đào thế: gốc xù, chín cành toả tới các điểm E (toạ độ đỉnh cành), hoa năm cánh, nụ, lộc non. Hoa ở q để hắt sáng nhẹ
export const cayDao = (k, q, E, hat = 1) => {
  const X = xucXac(hat * 71 + 5), G = '#4d3328', G2 = '#6a4a3a', H = ['#ff6f9c', '#ff8fb3', '#f2557f', '#ffa9c4']; dat(k, c => chauTrong(c, 0), 0, 0, 0, .3, .95)
  oc(k, [V(0, .34, 0), V(.045, .46, .02), V(-.035, .6, -.02), V(.01, .74, 0)], t => .058 * (1 - t * .3) + .008 * Math.sin(t * 19), G, 10, 8); for (let i = 0; i < 3; i++) k.o(.05 * Math.cos(i * 2.2), .4 + i * .1, .05 * Math.sin(i * 2.2), .028, G2, [1, .8, 1], 6)
  for (const e of E) { const goc = V(X.rr(-.02, .02), X.rr(.56, .74), X.rr(-.02, .02)), d = e.clone().sub(goc), l = d.length(), ng = V(-d.z, 0, d.x).normalize(), cv = new T.CatmullRomCurve3([goc, goc.clone().addScaledVector(d, .3).addScaledVector(ng, X.rr(-.08, .08) * l).add(V(0, -.05 * l, 0)), goc.clone().addScaledVector(d, .65).addScaledVector(ng, X.rr(-.07, .07) * l), e]); oc(k, cv.getPoints(4), t => .024 * (1 - t) + .005, G, 7, 5)
    // nhánh con mang hoa
    for (let j = 0; j < n(9, 7); j++) { const t = X.rr(.3, .95), p = cv.getPoint(t), h = V(X.rr(-1, 1), X.rr(-.1, 1.1), X.rr(-1, 1)).normalize().addScaledVector(d.clone().normalize(), .7).normalize(), dai = l * X.rr(.16, .3), v = p.clone().addScaledVector(h, dai); k.ong(p.toArray(), v.toArray(), .006, .0025, G2, n(5, 3), true); for (let i = 0; i < n(8, 6); i++) { const u = X.rr(.15, 1), b = V(X.rr(-1, 1), X.rr(-.4, 1), X.rr(-1, 1)).normalize(), g = p.clone().lerp(v, u).addScaledVector(b, .022); if (X.R() < .7) hoa5(q, g, b, X.rr(.04, .053), X.pick(H), '#ffe08a', 5, .32); else { const c = X.pick(['#e23c6c', '#d12c5c']); if (thap) q.ong(g.toArray(), g.clone().addScaledVector(b, .034).toArray(), .015, .003, c, 4, true); else q.o(g.x, g.y, g.z, .014, c, [1, 1.35, 1], 6) } } if (X.R() < .75) k.them(laNho(v, h, V(0, 1, .2), .075, .026), X.pick(['#8fb04a', '#a3bf58'])) }
    for (let i = 0; i < n(14, 11); i++) { const u = X.rr(.3, 1), b = V(X.rr(-1, 1), X.rr(-.5, 1), X.rr(-1, 1)).normalize(); hoa5(q, cv.getPoint(u).addScaledVector(b, .03), b, X.rr(.043, .056), X.pick(H), '#ffe08a', 5, .3) } }
}

// ==================== ĐỒ THỜ ====================
// Bánh chưng vuông cạnh w, gói lá dong có gân, buộc lạt chẻ hai chiều và mối xoắn. Dày 0,056
export const banhChung = (k, w = .19) => {
  const a = '#3f6b33', b = '#4a7a3c', d = '#365e2c'; bo(k, w, .052, w, 0, .028, 0, a, null, .012); bo(k, w * .97, .057, w * .46, 0, .028, w * .1, b, null, .008); bo(k, w * .4, .0585, w * .96, w * .14, .0285, 0, '#456f38', null, .006)
  for (let i = -3; i <= 3; i++) k.hop(w * .94, .0008, .0016, 0, .0572, w * .1 + i * w * .06, d); k.them(la(V(-w * .5, .058, -w * .2), V(1, 0, .28), V(0, 1, 0), w * .62, w * .24, { doan: 3, map: .8 }), '#54863f')
  for (const s of [-.27, .27]) for (const e of [-.007, .007]) { const L = e > 0 ? '#e9e0b6' : '#d8cd98'; k.hop(w * 1.025, .0605, .0045, 0, .0285, s * w + e, L); k.hop(.0045, .0618, w * 1.025, s * w + e, .0285, 0, L) }
  for (const [x, z] of [[-.27, -.27], [.27, .27]]) { oc(k, [[x * w - .012, .0605, z * w], [x * w, .069, z * w + .004], [x * w + .014, .062, z * w - .003], [x * w + .034, .066, z * w + .012]], .0028, '#e6dcae', 5, 4) }
}
// Quả chuối cong có cạnh, cuống và rốn đen
const chuoi = (k, P, c) => { const cv = new T.CatmullRomCurve3(P.map(p => V(...p))); k.them(ongCong(P, t => .0215 * Math.pow(Math.sin(PI * kep(t * .86 + .1, 0, 1)), .45) + .002, n(9, 6), n(6, 5), .92), c); const e = cv.getPoint(1), s = cv.getPoint(0); k.o(e.x, e.y, e.z, .0065, '#3a2c1c', [1, 1, 1], 5); void s }
// Mâm ngũ quả: đế bồng chân cao, nải chuối đỡ dưới, bưởi giữa, quýt hồng, táo và ớt xen. Cao 0,45; miệng đế rộng 0,18
export const mamNguQua = k => {
  k.tien([[0, 0], [.13, 0], [.135, .008], [.12, .018], [.05, .035], [.032, .06], [.04, .075], [.032, .09], [.05, .115], [.155, .15], [.185, .165], [.188, .172], [.178, .174], [.15, .16], [0, .155]], 0, 0, 0, '#d4b05a', n(30, 16)); for (const [r, y] of [[.128, .012], [.186, .17]]) vg(k, r, .0035, 0, y, 0, '#a8322a', NGANG, n(30, 16)); for (let i = 0; i < 12; i++) { const a = i * TAU / 12; k.o(.115 * Math.cos(a), .137, .115 * Math.sin(a), .013, '#b8402f', [1, .35, .7], 6, [0, -a, .3]) }
  const Y = .165; k.o(0, Y + .03, .02, .05, '#7a8a3a', [1.6, .55, 1], n(12, 7)); for (const [m, r, h, z] of [[n(11, 9), .2, .0, .03], [n(8, 6), .165, .045, .005]]) for (let i = 0; i < m; i++) { const a = -1.35 + 2.7 * i / (m - 1), s = Math.sin(a), c = Math.cos(a); chuoi(k, [[s * r * .35, Y + .02 + h * .5, z + c * r * .3], [s * r * .85, Y + .02 + h, z + c * r * .72], [s * r * 1.08, Y + .07 + h, z + c * r * .92], [s * r * 1.0, Y + .15 + h, z + c * r * .84]], i % 3 ? pha('#6c9a35', '#93b045', (i % 4) / 4) : '#a9b548') }
  k.o(0, Y + .135, -.02, .092, (x, y) => pha('#c9c241', '#e3d765', kep((y - Y - .06) / .16, 0, 1)), [1, 1.04, 1], n(24, 14)); k.ong([0, Y + .222, -.02], [.006, Y + .25, -.022], .007, .005, '#5b7a34', 6); for (const a of [.4, 2.6]) k.them(la(V(0, Y + .235, -.02), V(Math.cos(a), .25, Math.sin(a)), V(0, 1, 0), .1, .045, { doan: n(5, 3), map: .7, cong: -.25 }), '#3f7a34')
  for (const [a, r, h, c, R] of [[.35, .125, .065, '#ee8a22', .043], [1.15, .135, .06, '#e2452c', .04], [1.95, .13, .066, '#f09a2c', .042], [2.8, .125, .065, '#d63a2a', .042], [3.7, .115, .06, '#ee8a22', .042], [5.6, .12, .06, '#e88226', .042], [.75, .1, .125, '#f0a030', .036], [2.35, .1, .125, '#d8402c', .036]]) { const x = r * Math.cos(a), z = r * Math.sin(a) - .01, y = Y + h; k.o(x, y, z, R, c, [1, .9, 1], n(14, 9)); k.o(x, y + R * .86, z, R * .2, '#5f7f38', [1, .5, 1], 5); if (R > .039) k.them(la(V(x, y + R * .85, z), V(Math.cos(a + .8), .35, Math.sin(a + .8)), V(0, 1, 0), .055, .026, { doan: 2, map: .7 }), '#4a8038') }
  for (let i = 0; i < n(7, 4); i++) { const a = i * 1.9; k.them(ongCong([[.115 * Math.cos(a), Y + .115, .11 * Math.sin(a)], [.14 * Math.cos(a), Y + .135, .13 * Math.sin(a)], [.155 * Math.cos(a), Y + .125, .15 * Math.sin(a)]], t => .009 * (1 - t) + .001, 3, 5), i % 2 ? '#cf2a1e' : '#e0402a') }
}
// Bát hương (lư hương) đồng hay sứ: thân phình có dải hoa văn, quai cuộn, ba chân, tro và chân nhang. Miệng rộng 0,13, cao 0,18
export const luHuong = (k, c = '#c9973a', v = '#9a6c22', nhang = 14) => {
  k.tien([[0, .03], [.085, .03], [.1, .036], [.122, .06], [.138, .095], [.136, .13], [.115, .15], [.108, .16], [.13, .172], [.136, .18], [.132, .186], [.115, .184], [.108, .165], [0, .162]], 0, 0, 0, (x, y, z) => y > .158 && Math.hypot(x, z) < .11 ? '#a49a8a' : c, n(30, 16)); for (const [r, y] of [[.128, .068], [.139, .112], [.112, .155]]) vg(k, r, .0035, 0, y, 0, v, NGANG, n(30, 16))
  for (let i = 0; i < n(14, 8); i++) { const a = i * TAU / n(14, 8); vg(k, .0135, .0032, .1365 * Math.cos(a), .09, .1365 * Math.sin(a), v, [0, PI / 2 - a, 0], n(12, 7)) } k.o(0, .1, .138, .02, v, [1.2, 1, .35], n(12, 7))
  for (let i = 0; i < 3; i++) { const a = i * TAU / 3 + PI / 2; oc(k, [[.09 * Math.cos(a), .05, .09 * Math.sin(a)], [.112 * Math.cos(a), .03, .112 * Math.sin(a)], [.1 * Math.cos(a), .0, .1 * Math.sin(a)]], t => .02 - .006 * t, c, 5, 7) }
  for (const s of [-1, 1]) oc(k, [[s * .125, .12, 0], [s * .172, .125, 0], [s * .19, .165, 0], [s * .17, .2, 0], [s * .15, .185, 0], [s * .162, .17, 0]], t => .0115 - .005 * t, c, 14, 6)
  const X = xucXac(9); for (let i = 0; i < nhang; i++) { const a = X.rr(0, TAU), r = X.rr(0, .07), x = r * Math.cos(a), z = r * Math.sin(a), h = X.rr(.05, .1); k.ong([x, .16, z], [x * 1.25, .16 + h, z * 1.25], .0017, .0017, '#b8281f', 3) }
}
// Đỉnh đồng ba chân có nắp, núm hình hoa sen; hai quai. Cao 0,42
export const dinhDong = (k, c = '#b98a35', v = '#8a6020') => {
  k.tien([[0, .105], [.06, .105], [.095, .125], [.112, .165], [.108, .205], [.088, .232], [.1, .24], [.102, .25], [.09, .256]], 0, 0, 0, c, n(28, 14)); k.tien([[.094, .256], [.088, .275], [.06, .305], [.034, .32], [.03, .33], [.036, .338], [.02, .348], [0, .35]], 0, 0, 0, c, n(28, 14)); for (const [r, y] of [[.106, .15], [.111, .19], [.076, .292]]) vg(k, r, .003, 0, y, 0, v, NGANG, n(28, 14))
  for (let i = 0; i < 8; i++) { const a = i * PI / 4; vg(k, .014, .003, .111 * Math.cos(a), .17, .111 * Math.sin(a), v, [0, PI / 2 - a, 0], n(10, 6)); k.them(la(V(.008 * Math.cos(a), .345, .008 * Math.sin(a)), V(Math.cos(a) * .55, 1, Math.sin(a) * .55), V(-Math.cos(a), .3, -Math.sin(a)), .045, .022, { doan: 2, map: .6 }), c) } k.o(0, .372, 0, .016, c, [1, 1.4, 1], n(10, 6))
  for (let i = 0; i < 3; i++) { const a = i * TAU / 3 + PI / 2; oc(k, [[.07 * Math.cos(a), .125, .07 * Math.sin(a)], [.105 * Math.cos(a), .085, .105 * Math.sin(a)], [.092 * Math.cos(a), .03, .092 * Math.sin(a)], [.108 * Math.cos(a), .0, .108 * Math.sin(a)]], t => .021 - .009 * Math.sin(t * PI), c, 8, 7) } for (const s of [-1, 1]) oc(k, [[s * .1, .2, 0], [s * .148, .205, 0], [s * .155, .255, 0], [s * .125, .275, 0], [s * .118, .25, 0]], .0085, c, 12, 6)
}
// Chân nến tiện nhiều ngấn, cắm cây nến đỏ đã cháy dở. Cao 0,36 kể cả nến; nen rỗng thì chỉ có chân (để gắn đèn thờ)
export const chanNen = (k, c = '#d2a244', nen = '#c2281f') => { k.tien([[0, 0], [.068, 0], [.07, .008], [.056, .018], [.03, .034], [.018, .055], [.026, .07], [.026, .08], [.014, .095], [.012, .13], [.024, .15], [.024, .16], [.013, .175], [.015, .205], [.045, .228], [.05, .238], [.046, .24], [.02, .232], [0, .23]], 0, 0, 0, c, n(20, 11)); if (!nen) return; k.tien([[.0145, .23], [.0145, .33], [.012, .336], [.004, .333], [0, .331]], 0, 0, 0, nen, n(12, 8)); for (let i = 0; i < 4; i++) k.o(.0145 * Math.cos(i * 1.7), .318 - .012 * i, .0145 * Math.sin(i * 1.7), .004, pha(nen, '#ffffff', .15), [1, 2, 1], 5); k.ong([0, .33, 0], [.001, .345, 0], .0015, .001, '#2a211b', 4) }
// Đèn dầu: bầu dầu, cổ đồng, núm vặn, bóng thông phong. Bóng dựng bằng khung vành và mặt sáng nhạt vì gộp chung vật liệu đục
export const denDau = (k, c = '#5f9aa8') => {
  k.tien([[0, 0], [.055, 0], [.057, .008], [.045, .016], [.022, .03], [.018, .05], [.03, .06], [.052, .08], [.056, .1], [.046, .12], [.026, .13]], 0, 0, 0, (x, y) => y > .06 ? c : '#cfd6d4', n(22, 12)); k.tien([[.026, .128], [.031, .134], [.031, .146], [.04, .15], [.042, .158], [.034, .16]], 0, 0, 0, '#c79a3c', n(18, 10)); k.ong([.03, .14, 0], [.05, .14, 0], .003, .003, '#c79a3c', 5); k.ong([.05, .14, 0], [.054, .14, 0], .009, .009, '#b0842c', n(10, 6))
  k.tien([[.03, .158], [.036, .175], [.042, .2], [.036, .225], [.022, .25], [.019, .285], [.02, .31]], 0, 0, 0, (x, y) => y < .23 ? pha('#ffe9ae', '#f4efe0', kep((y - .17) / .06, 0, 1)) : '#dfe6e2', n(20, 11)); vg(k, .02, .0018, 0, .31, 0, '#f4f7f4', NGANG, n(16, 8))
}
// Cây đèn, bình hoa sứ vẽ lam: thân, dải men, hoa cắm. hoaM: danh sách màu hoa. Cao thân 0,3k
export const lucBinh = (k, s = 1, c = '#eef1f2', v = '#2f58a0') => {
  k.tien([[0, 0], [.05, 0], [.054, .008], [.05, .02], [.068, .07], [.094, .14], [.104, .2], [.098, .25], [.066, .3], [.046, .335], [.042, .375], [.056, .405], [.072, .42], [.069, .424], [.05, .405], [.036, .37]].map(p => p.map(e => e * s)), 0, 0, 0, c, n(28, 20)); for (const [r, y, d] of [[.054, .024, .003], [.075, .085, .0022], [.0985, .255, .003], [.048, .332, .003], [.0725, .421, .0025]]) vg(k, r * s, d * s, 0, y * s, 0, v, NGANG, n(28, 15))
  for (let i = 0; i < 6; i++) { const a = i * TAU / 6, R = .102 * s, P = (u, y) => { const r = (y > .2 ? .104 - (y - .2) * .12 : .104 - (.2 - y) * .17) + .0015; return [r * s * Math.cos(a + u), y * s, r * s * Math.sin(a + u)] }; for (let j = 0; j < 5; j++) { const b = j * TAU / 5 + 1.57; k.o(...P(.13 * Math.cos(b), .18 + .013 * Math.sin(b)), .0075 * s, v, [1, 1, 1], 5) } oc(k, [P(.2, .15), P(.32, .17), P(.42, .21), P(.52, .2)], .002 * s, v, 6, 3); void R; k.them(la(V(...P(.36, .185)), V(-Math.sin(a), 1, Math.cos(a)), V(Math.cos(a), 0, Math.sin(a)), .024 * s, .012 * s, { doan: 2 }), v) }
}
// Bó hoa cắm bình: gốc ở miệng bình, cao h
export const boHoa = (k, h = .34, C = ['#f2c21f', '#e0483a', '#f7a8bf'], sl = 9, hat = 3) => { const X = xucXac(hat), m = n(sl, sl); for (let i = 0; i < m; i++) { const a = i * 2.4, r = .03 + .12 * Math.sqrt((i + .5) / m), y = h * X.rr(.72, 1.05) * (1 - r * 1.2), p = V(r * Math.cos(a), y, r * Math.sin(a)), d = V(Math.cos(a) * .6, 1, Math.sin(a) * .6); oc(k, [[0, -.05, 0], [p.x * .35, y * .5, p.z * .35], p], .0035, '#4f8a3a', 4, 4); hoa5(k, p, d, .043, C[i % C.length], 0, n(10, 8), .1); hoa5(k, p.clone().add(V(0, .006, 0)), d, .03, pha(C[i % C.length], '#ffffff', .2), '#e8a81f', n(8, 6), .5); for (let j = 0; j < n(3, 2); j++) { const b = a + X.rr(-1, 1); k.them(la(V(p.x * .4, y * X.rr(.25, .7), p.z * .4), V(Math.cos(b), .7, Math.sin(b)), V(0, 1, 0), X.rr(.07, .12), .03, { doan: 2, map: .7, cong: -.2 }), X.pick(['#3f7a34', '#5a9444'])) } } }
// Câu đối: ván cong sơn son, khung thếp, hoa sen đầu và chân, dải mây chạm; không có chữ. Rộng w, cao h, tâm ở gốc, mặt về +z
export const cauDoi = (k, w = .24, h = 1.5, son = '#8e1f1a', vang = '#d9a63a') => {
  const m = n(8, 5), R = []; for (const y of [-h / 2, h / 2]) R.push(Array.from({ length: m + 1 }, (_, i) => { const u = i / m * 2 - 1; return [u * w / 2, y, .022 * (1 - u * u)] })); k.them(luoi(R), son)
  for (const s of [-1, 1]) { bo(k, .018, h + .02, .03, s * w / 2, 0, .004, vang, null, .006); bo(k, w + .05, .03, .045, 0, s * (h / 2 + .012), .01, vang, null, .009); k.hop(w * .74, .004, .003, 0, s * (h / 2 - .05), .018, vang) } for (const s of [-1, 1]) k.hop(.003, h - .1, .003, s * w * .37, 0, .0125, vang)
  // sen ở hai đầu, dây mây giữa
  for (const s of [-1, 1]) { const y = s * (h / 2 - .13); for (let i = -2; i <= 2; i++) k.them(la(V(i * .008, y - s * .035, .022), V(i * .42, s, 0), V(0, 0, 1), .075 - Math.abs(i) * .009, .034, { doan: 3, map: .6, long: .5 }), pha(vang, '#fff0c0', .15 * (2 - Math.abs(i)))); k.them(la(V(0, y - s * .04, .02), V(1, -s * .25, 0), V(0, 0, 1), .07, .03, { doan: 2 }), vang); k.them(la(V(0, y - s * .04, .02), V(-1, -s * .25, 0), V(0, 0, 1), .07, .03, { doan: 2 }), vang) }
  const v = Math.max(3, Math.round((h - .5) / .16)); for (let i = 0; i < v; i++) { const y = (i - (v - 1) / 2) * .16, s = i % 2 ? 1 : -1; oc(k, [[s * .055, y - .05, .02], [s * .01, y - .062, .025], [-s * .05, y - .02, .021], [-s * .035, y + .03, .024], [s * .015, y + .025, .026], [s * .02, y - .012, .026], [-s * .012, y - .012, .026]], t => .0068 * (1 - t * .45), vang, 14, 5); k.o(s * .052, y + .03, .02, .011, pha(vang, '#fff0c0', .3), [1, 1, .5], 6) }
}
// Hoành phi: ván sơn son khung chạm, bông sen giữa, rồng mây cách điệu thành dây cuộn; không có chữ. Tâm ở gốc, mặt về +z
export const hoanhPhi = (k, w = 2.5, h = .5, son = '#8e1f1a', vang = '#d9a63a') => {
  bo(k, w, h, .04, 0, 0, 0, son, null, .008); for (const s of [-1, 1]) { bo(k, w + .1, .055, .07, 0, s * h / 2, .012, vang, null, .016); bo(k, .055, h + .1, .07, s * w / 2, 0, .012, vang, null, .016); k.hop(w - .16, .006, .004, 0, s * (h / 2 - .065), .022, vang); k.hop(.006, h - .13, .004, s * (w / 2 - .08), 0, .022, vang) }
  const m = Math.round(w / n(.075, .15)); for (const s of [-1, 1]) for (let i = 0; i < m; i++) k.o((i - (m - 1) / 2) * w / m, s * h / 2, .048, n(.014, .02), pha(vang, '#fff0c0', .25), [1.3, .8, .5], 6)
  for (let l = 0; l < 2; l++) for (let i = -3; i <= 3; i++) k.them(la(V(i * .012, -.09, .024 + l * .008), V(i * (.34 - l * .1), 1, 0), V(0, 0, 1), (.2 - Math.abs(i) * .018) * (1 - l * .28), .07, { doan: 4, map: .6, long: .45 }), l ? pha(vang, '#fff2c8', .4) : vang)
  for (const s of [-1, 1]) for (let i = 0; i < Math.floor((w / 2 - .3) / .22); i++) { const x = s * (.27 + i * .22), e = i % 2 ? 1 : -1; oc(k, [[x - s * .1, -e * .06, .024], [x, -e * .09, .028], [x + s * .09, -e * .02, .026], [x + s * .06, e * .07, .028], [x - s * .02, e * .07, .03], [x - s * .035, e * .005, .03], [x + s * .015, -e * .015, .03]], t => .0125 * (1 - t * .45), vang, 16, 6); k.them(la(V(x + s * .05, e * .06, .024), V(s * .7, e, 0), V(0, 0, 1), .085, .04, { doan: 3, map: .6, long: .4 }), vang) }
}

// ==================== ĐỒ TRÀ, BÁT ĐĨA ====================
// Chén trà có đường vẽ lam và nước chè. Cao 0,042, miệng 0,03
export const chenTra = (k, c = '#f3efe3', v = '#3d62a0', che = '#b5992f') => { k.tien([[0, .004], [.0135, .004], [.014, 0], [.0165, 0], [.0168, .005], [.026, .02], [.0295, .038], [.0305, .042], [.0285, .042], [.0245, .022], [.014, .009], [0, .008]], 0, 0, 0, c, n(18, 14)); vg(k, .0297, .0013, 0, .0385, 0, v, NGANG, n(18, 14)); vg(k, .0178, .0011, 0, .0075, 0, v, NGANG, n(16, 9)); if (che) k.tien([[0, .031], [.027, .031]], 0, 0, 0, che, n(16, 10)); if (!thap) for (let i = 0; i < 4; i++) { const a = i * PI / 2; k.o(.0272 * Math.cos(a), .024, .0272 * Math.sin(a), .0035, v, [1, 1, 1], 5); for (const s of [-.2, .2]) k.o(.0268 * Math.cos(a + s), .021, .0268 * Math.sin(a + s), .002, v, [1, 1, 1], 4) } }
// Ấm trà: bụng tròn, vòi cong, quai, nắp có núm, hoa vẽ. Rộng 0,16, cao 0,145; vòi về +x
export const amTra = (k, c = '#f1ece0', v = '#3d62a0') => {
  k.tien([[0, .003], [.042, .003], [.044, 0], [.05, 0], [.052, .006], [.07, .024], [.081, .05], [.079, .074], [.062, .098], [.036, .11], [.034, .114]], 0, 0, 0, c, n(28, 20)); k.tien([[.038, .1125], [.036, .119], [.022, .128], [.008, .131], [.006, .135], [.0115, .14], [.011, .147], [0, .15]], 0, 0, 0, (x, y) => y > .134 ? v : c, n(22, 12)); vg(k, .0375, .0016, 0, .113, 0, v, NGANG, n(24, 13)); vg(k, .0535, .0014, 0, .0085, 0, v, NGANG, n(24, 13))
  oc(k, [[.07, .04, 0], [.098, .048, 0], [.112, .075, 0], [.128, .102, 0]], t => .0155 - .008 * t, c, 9, 8); vg(k, .0078, .0014, .128, .102, 0, v, [0, 0, -.95], n(12, 7)); oc(k, [[-.064, .092, 0], [-.105, .1, 0], [-.122, .07, 0], [-.108, .036, 0], [-.072, .032, 0]], t => .0066 + .0015 * Math.sin(t * PI), c, 12, 7)
  for (const s of [-1, 1]) { const P = (u, y, d = 0) => { const r = .0805 - Math.abs(y - .056) ** 1.6 * 1.5 + d, a = s * PI / 2 + u; return V(r * Math.cos(a), y, r * Math.sin(a)) }; hoa5(k, P(0, .06, .001), P(0, .06).setY(.01), .017, v, '#d9a63a'); oc(k, [P(.18, .05), P(.45, .066), P(.7, .055)], .0014, v, 5, 3); oc(k, [P(-.18, .066), P(-.45, .05), P(-.68, .064)], .0014, v, 5, 3); for (const u of [.35, .58, -.35, -.56]) k.them(la(P(u, .056, .001), V(-Math.sin(s * PI / 2 + u) * Math.sign(u), .9, Math.cos(s * PI / 2 + u) * Math.sign(u)), P(u, 0).setY(0), .02, .01, { doan: 2 }), v) }
}
// Bộ ấm chén trên khay gỗ khảm. Chỗ đặt giống bản cũ: ấm lệch trái, bốn chén quanh. Khay tròn bán kính 0,18
export const boAmChen = (k, c = '#f1ece0', v = '#3d62a0', go = '#40200f') => {
  k.tien([[0, 0], [.168, 0], [.178, .006], [.184, .024], [.179, .025], [.17, .009], [0, .008]], 0, 0, 0, go, n(36, 18)); vg(k, .1815, .003, 0, .0245, 0, '#7a4a28', NGANG, n(36, 18)); for (let i = 0; i < n(12, 6); i++) { const a = i * TAU / n(12, 6); k.o(.152 * Math.cos(a), .0085, .152 * Math.sin(a), .008, i % 2 ? '#dfe9e2' : '#bfe0d8', [1.5, .12, .7], 6, [0, -a + PI / 2, 0]) }
  dat(k, q => amTra(q, c, v), -.04, .008, 0); for (const [a, b] of [[.08, -.09], [.11, .06], [.02, .12], [-.08, .115]]) { k.tien([[0, .008], [.022, .008], [.034, .0125], [.0335, .014], [.02, .0105], [0, .0105]], a, 0, b, c, n(18, 10)); dat(k, q => chenTra(q, c, v), a, .01, b) }
}
// Phích nước vỏ hoa: thân, vành thép, vai, cổ, nút, quai xách và quai tay. Cao 0,36, bán kính 0,08
export const phichNuoc = (k, c = '#c8323a') => {
  k.tien([[0, 0], [.074, 0], [.08, .006], [.08, .03], [.0765, .034]], 0, 0, 0, '#c9cdd1', n(26, 14)); k.tien([[.0765, .032], [.0775, .05], [.0775, .22], [.0765, .236]], 0, 0, 0, c, n(26, 14)); k.tien([[.08, .234], [.081, .25], [.072, .268], [.05, .29], [.042, .3], [.042, .312], [.046, .315]], 0, 0, 0, '#c9cdd1', n(26, 14)); k.tien([[.046, .313], [.047, .33], [.044, .352], [.036, .36], [0, .362]], 0, 0, 0, pha(c, '#ffffff', .08), n(22, 12)); for (const y of [.036, .234]) vg(k, .0795, .0022, 0, y, 0, '#eef0f2', NGANG, n(26, 14)); for (let i = 0; i < 3; i++) vg(k, .0468, .001, 0, .325 + i * .008, 0, pha(c, '#000000', .3), NGANG, n(20, 10))
  // hoa in trên vỏ
  for (let i = 0; i < 3; i++) { const a = i * TAU / 3 + .5, P = (u, y) => V(.0785 * Math.cos(a + u), y, .0785 * Math.sin(a + u)), h = P(0, 0); hoa5(k, P(0, .14), h, .03, '#ffd9df', '#f2b92c', 5, .02); hoa5(k, P(.42, .098), P(.42, 0), .018, '#ffe6b8', '#e8892c', 5, .02); oc(k, [P(-.1, .115), P(-.3, .085), P(-.42, .1)], .0018, '#5fa04a', 5, 3); for (const [u, y, e] of [[-.32, .12, 1], [-.3, .155, .6], [.3, .165, -1], [.2, .19, -.4]]) k.them(la(P(u * .6, y), V(-Math.sin(a) * -e, .6, Math.cos(a) * -e), h, .034, .015, { doan: 2, map: .7, long: 0 }), '#6fae52') }
  oc(k, [[-.079, .262, 0], [-.076, .33, 0], [-.045, .392, 0], [0, .405, 0], [.045, .392, 0], [.076, .33, 0], [.079, .262, 0]], .0045, '#dfe2e5', 14, 5); bo(k, .07, .014, .018, 0, .405, 0, '#2b2c30', null, .005); oc(k, [[0, .222, .079], [0, .22, .112], [0, .17, .12], [0, .1, .112], [0, .085, .079]], .0072, '#e8e9ea', 10, 6)
}
// Bát sứ, miệng r: chân bát, hai đường chỉ, chùm hoa vẽ
export const batSu = (k, r = .06, c = '#f4f1e8', v = '#3d62a0') => {
  k.tien([[0, r * .07], [r * .4, r * .07], [r * .41, 0], [r * .48, 0], [r * .5, r * .1], [r * .74, r * .26], [r * .93, r * .52], [r, r * .72], [r * .965, r * .725], [r * .89, r * .52], [r * .7, r * .3], [r * .46, r * .17], [0, r * .15]], 0, 0, 0, c, n(26, 18)); vg(k, r * .985, r * .016, 0, r * .67, 0, v, NGANG, n(26, 18)); vg(k, r * .515, r * .014, 0, r * .12, 0, v, NGANG, n(22, 12)); const m = n(6, 3)
  for (let i = 0; i < m; i++) { const a = i * TAU / m, R = r * .885, y = r * .44; for (let j = 0; j < 5; j++) { const b = j * TAU / 5; k.o((R + r * .035 * Math.sin(b)) * Math.cos(a + .085 * Math.cos(b)), y + r * .07 * Math.sin(b), (R + r * .035 * Math.sin(b)) * Math.sin(a + .085 * Math.cos(b)), r * .038, v, [1, 1, 1], 4) } if (!thap) for (const s of [-.3, .3]) k.o(R * .985 * Math.cos(a + s), y - r * .03, R * .985 * Math.sin(a + s), r * .03, '#4f8a5a', [1, 1, 1], 4) }
}
// Đĩa sứ bán kính r: gờ chân, lòng trũng, viền chỉ đôi, hoa vẽ quanh vành
export const diaSu = (k, r = .12, c = '#f6f3ea', v = '#3d62a0') => { k.tien([[0, .003], [r * .52, .003], [r * .53, 0], [r * .58, 0], [r * .62, .006], [r * .8, .014], [r, .027], [r * .985, .031], [r * .8, .0185], [r * .64, .011], [0, .009]], 0, 0, 0, c, n(32, 24)); vg(k, r * .97, .0018, 0, .0295, 0, v, NGANG, n(32, 24)); vg(k, r * .66, .0012, 0, .0125, 0, v, NGANG, n(28, 16)); const m = n(10, 5); for (let i = 0; i < m; i++) { const a = i * TAU / m; k.o(r * .84 * Math.cos(a), .0215, r * .84 * Math.sin(a), r * .045, v, [1, .16, 1], 6); for (const s of [-.14, .14]) k.o(r * .84 * Math.cos(a + s), .0215, r * .84 * Math.sin(a + s), r * .026, pha(v, '#ffffff', .25), [1.3, .16, .8], 5) } }
// Đôi đũa tre dài 0,23, đầu về -z, chuôi ở gốc
export const doiDua = (k, c = '#a8703a') => { for (const [x, d] of [[0, -.004], [.016, -.002]]) { k.ong([x, .004, 0], [x + d, .004, -.17], .0042, .0031, c, n(7, 4)); k.ong([x + d, .004, -.17], [x + d * 1.4, .004, -.23], .0031, .0022, pha(c, '#e8c98a', .5), n(7, 4)); k.ong([x, .004, .001], [x, .004, -.02], .0046, .0046, '#5a2c1a', n(7, 4)) } }
// Mâm nhôm tròn bán kính r: vành cuộn, vòng dập nổi, hoa giữa mâm
export const mamNhom = (k, r = .47, c = '#c3c8cc') => { k.tien([[0, 0], [r * .9, 0], [r * .935, .006], [r * .98, .034], [r, .04], [r * 1.005, .046], [r * .99, .05], [r * .968, .042], [r * .92, .012], [0, .009]], 0, 0, 0, c, n(48, 26)); for (const [a, d] of [[.89, .003], [.87, .002], [.32, .003]]) vg(k, r * a, d, 0, .0095, 0, pha(c, '#ffffff', .3), NGANG, n(44, 24)); if (!thap) for (let i = 0; i < 24; i++) { const a = i * TAU / 24; k.o(r * .7 * Math.cos(a), .009, r * .7 * Math.sin(a), .016, pha(c, '#ffffff', .22), [1.5, .15, .7], 6, [0, -a, 0]) } }
// Khay mứt sáu ngăn có nắp thếp: đáy sơn son, vách, viền vàng, chân. Mứt do nơi dùng rải vào
export const khaySau = (k, r = .17, son = '#b3241d', vang = '#d9a63a') => { k.tien([[0, .004], [r * .92, .004], [r * .93, 0], [r * .98, 0], [r, .008], [r * 1.09, .044], [r * 1.1, .05], [r * 1.06, .05], [r * .97, .014], [0, .012]], 0, 0, 0, son, n(36, 26)); vg(k, r * 1.08, .0042, 0, .05, 0, vang, NGANG, n(36, 26)); vg(k, r * .985, .0025, 0, .006, 0, vang, NGANG, n(36, 26)); for (let i = 0; i < 6; i++) { const a = i * PI / 3; bo(k, r * .98, .034, .007, r * .5 * Math.cos(a), .028, -r * .5 * Math.sin(a), son, [0, a, 0], .003); k.hop(r * .98, .004, .008, r * .5 * Math.cos(a), .046, -r * .5 * Math.sin(a), vang, [0, a, 0]); const b = a + PI / 6; k.o(r * 1.062 * Math.cos(b), .028, -r * 1.062 * Math.sin(b), .012, vang, [.3, .8, 1.5], 7, [0, b, 0]) } k.ong([0, .01, 0], [0, .05, 0], r * .1, r * .09, son, n(14, 8)); k.o(0, .053, 0, r * .085, vang, [1, .5, 1], n(12, 7)) }
// Hoa quả mứt: hạt sen, mứt dừa sợi, hạt dưa... rải đều sáu ngăn, dùng số ngẫu nhiên riêng
export const rotMut = (k, r = .17, hat = 5) => {
  const X = xucXac(hat), sl = n(13, 8); for (let j = 0; j < 6; j++) for (let i = 0; i < (j === 2 ? sl * 2 : sl); i++) { const a = j * PI / 3 + PI / 6 + X.rr(-.37, .37), b = r * X.rr(.24, .86), x = b * Math.cos(a), z = -b * Math.sin(a), y = .02 + .009 * (i % 3), t = X.rr(0, 3)
    if (j === 0) k.o(x, y, z, .013, i % 2 ? '#f2dfae' : '#ead08c', [1.15, .9, .9], n(9, 6), [0, t, 0])
    else if (j === 1) oc(k, [[x - .02 * Math.cos(t), y, z - .02 * Math.sin(t)], [x, y + .009, z + .004], [x + .02 * Math.cos(t), y + .002, z + .02 * Math.sin(t)]], .0048, ['#f9f6ec', '#fbd3dc', '#f3f0c8'][i % 3], 4, 4)
    else if (j === 2) k.o(x, y - .004, z, .0085, i % 5 ? '#8a1c18' : '#2a1512', [1.5, .35, .85], 6, [X.rr(-.4, .4), t, 0])
    else if (j === 3) bo(k, .024, .009, .015, x, y, z, i % 2 ? '#8fbf5a' : '#a9d070', [X.rr(-.3, .3), t, 0], .003)
    else if (j === 4) k.tien([[.006, -.003], [.0145, -.003], [.0145, .003], [.006, .003], [.006, -.003]], x, y + .002, z, i % 2 ? '#f5efdc' : '#efe0b8', n(10, 7))
    else k.o(x, y, z, .0135, i % 2 ? '#e2572b' : '#f07a3a', [1.2, .7, .8], n(8, 6), [X.rr(-.3, .3), t, 0]) }
}

// ==================== ĐỒ GỖ, ĐỒ ĐIỆN ====================
// Cánh tủ khảm trai: ô lõm, khung nổi, cành hoa bằng mảnh trai. Rộng w cao h, mặt về +z
export const oKham = (k, w, h, go, go3, trai = 1) => {
  bo(k, w, h, .024, 0, 0, 0, go, null, .006); bo(k, w * .8, h * .84, .012, 0, 0, .012, go3, null, .004); for (const s of [-1, 1]) { bo(k, w * .82, .013, .012, 0, s * h * .42, .017, go, null, .004); bo(k, .013, h * .84, .012, s * w * .4, 0, .017, go, null, .004) } if (!trai) return
  const T1 = '#e6f1ea', T2 = '#bfe0d8', T3 = '#f3e6ee', z = .0195, r = Math.min(w, h) * .26; for (let i = 0; i < 6; i++) { const a = i * TAU / 6 + .5; k.o(r * .5 * Math.cos(a), h * .07 + r * .5 * Math.sin(a), z, r * .32, i % 2 ? T1 : T3, [1.25, .75, .08], n(9, 6), [0, 0, a]) } k.o(0, h * .07, z + .001, r * .17, '#f7e8c8', [1, 1, .15], 7)
  oc(k, [[0, h * .07 - r * .6, z], [-r * .3, -h * .17, z], [r * .1, -h * .32, z]], .0035, T2, 6, 4); oc(k, [[-r * .25, -h * .15, z], [-r * .9, -h * .06, z], [-r * 1.1, h * .08, z]], .0028, T2, 6, 4); oc(k, [[-r * .1, -h * .22, z], [r * .7, -h * .16, z], [r * 1.05, -h * .02, z]], .0028, T2, 6, 4)
  for (const [x, y, a] of [[-.55, -.1, 2.4], [-1.0, .02, 1.9], [.5, -.17, .7], [.95, -.05, 1.2], [.35, -.28, -.2], [-.4, -.25, 3.4]]) k.them(la(V(r * x, h * y, z), V(Math.cos(a), Math.sin(a), 0), V(0, 0, 1), r * .5, r * .22, { doan: 2, map: .7, long: .1 }), x > 0 ? T1 : T2); for (const [x, y] of [[-1.12, .12], [1.08, .02]]) for (let i = 0; i < 5; i++) k.o(r * x + r * .13 * Math.cos(i * 1.257), h * y + r * .13 * Math.sin(i * 1.257), z, r * .085, T3, [1, 1, .15], 5)
}
// Tủ chè gụ khảm trai bốn cánh, diềm chạm, chân quỳ, khoá đồng. Rộng w (1,7), cao 1,045; mặt về +z, sâu 0,4
export const tuChe = (k, w = 1.7, go = '#7d4526', go2 = '#5f3019', go3 = '#40200f', vang = '#d9a63a') => {
  bo(k, w + .1, .05, .44, 0, 1.02, 0, go3, null, .016); bo(k, w + .02, .03, .4, 0, .982, 0, go2, null, .01); bo(k, w - .02, .7, .36, 0, .63, 0, go, null, .01); bo(k, w + .03, .06, .41, 0, .26, 0, go3, null, .016)
  const m = 4, b = (w - .06) / m; for (let i = 0; i < m; i++) { const x = (i - (m - 1) / 2) * b; dat(k, q => oKham(q, b - .04, .6, go2, go3), x, .63, .186); if (i % 2 === 0) { const X = x + b / 2; k.ong([X, .63, .2], [X, .63, .206], .024, .024, vang, n(16, 9)); vg(k, .011, .0028, X, .612, .211, vang, [.35, 0, 0], n(12, 7)) } for (const y of [.42, .84]) k.hop(.014, .045, .006, x + (i % 2 ? 1 : -1) * (b / 2 - .02), y, .2, vang) }
  // diềm lượn và chân quỳ
  const P = Array.from({ length: n(25, 13) }, (_, i) => { const u = i / (n(25, 13) - 1) * 2 - 1; return [u * (w / 2 - .06), .215 - .03 * Math.abs(Math.cos(u * PI * 2.5)), .185] }); k.them(luoi([P.map(p => [p[0], .24, .185]), P]), go2); k.them(luoi([P.map(p => [p[0], .24, .172]).reverse(), P.map(p => [p[0], p[1], .172]).reverse()]), go3)
  for (const s of [-1, 1]) for (const e of [-1, 1]) oc(k, [[s * (w / 2 - .05), .25, e * .15], [s * (w / 2 - .01), .17, e * .175], [s * (w / 2 - .06), .07, e * .16], [s * (w / 2 - .02), .015, e * .175]], t => .042 - .016 * Math.sin(t * PI) + .004 * t, go3, 9, 8)
}
// Sập gụ (phản) chân quỳ dạ cá: mặt ghép ba tấm, diềm chạm, chiếu hoa trải trên. Dài w sâu d, mặt ở y = 0,485
export const sapGu = (k, w = 2.1, d = 1.45, go = '#5a2a16', go3 = '#40200f', vang = '#d9a63a', chieu = 1) => {
  for (let i = 0; i < 3; i++) bo(k, w, .06, d / 3 - .003, 0, .452, (i - 1) * d / 3, i % 2 ? go : pha(go, '#7d4526', .25), null, .01); bo(k, w - .06, .05, d - .06, 0, .4, 0, go3, null, .014)
  const diem = (L, f) => { const m = n(29, 15), P = [], Q = []; for (let i = 0; i < m; i++) { const u = i / (m - 1) * 2 - 1, y = .3 - .055 * Math.pow(Math.abs(u), 6) - .022 * Math.cos(u * PI * 3) ** 2; P.push(f(u * L, .385)); Q.push(f(u * L, y)) } k.them(luoi([P, Q]), go); const v = Math.round(L * 2 / .34); for (let i = 0; i < v; i++) { const c = f((i - (v - 1) / 2) * L * 1.8 / v, .345), e = f((i - (v - 1) / 2) * L * 1.8 / v + .05, .345), dx = [e[0] - c[0], 0, e[2] - c[2]]; for (const s of [-1, 1]) k.o(c[0] + dx[0] * s * .7, .345, c[2] + dx[2] * s * .7, .024, pha(go, '#9a5a34', .4), [dx[0] ? 1.4 : .35, .7, dx[2] ? 1.4 : .35], 7); k.o(c[0], .345, c[2], .016, vang, [dx[0] ? 1 : .4, 1, dx[2] ? 1 : .4], 7) } }
  for (const s of [-1, 1]) { diem(w / 2 - .08, (u, y) => [u, y, s * (d / 2 - .035)]); diem(d / 2 - .08, (u, y) => [s * (w / 2 - .035), y, u]) }
  for (const s of [-1, 1]) for (const e of [-1, 1]) { const x = s * (w / 2 - .09), z = e * (d / 2 - .09); k.them(ongCong([[x, .39, z], [x + s * .05, .29, z + e * .05], [x + s * .045, .15, z + e * .045], [x - s * .04, .05, z - e * .04], [x - s * .02, .02, z - e * .02]], t => .082 - .032 * t + .012 * Math.sin(t * PI * 2), n(12, 7), n(9, 6)), go3); k.o(x + s * .055, .29, z + e * .055, .035, go, [1, 1.1, 1], n(10, 6)); k.o(x - s * .015, .024, z - e * .015, .052, go3, [1, .5, 1], n(10, 6)) }
  if (chieu) chieuHoa(k, w - .12, d - .12, .4835)
}
// Chiếu cói: sợi dọc nhạt đậm, viền vải đỏ, hoa văn dệt
export const chieuHoa = (k, w, d, y = 0, c = '#d9b56a', v = '#b8342a') => { k.hop(w, .01, d, 0, y + .005, 0, c); const m = n(18, 9); for (let i = 0; i < m; i++) k.hop(w * .985, .0006, d / m * .42, 0, y + .0103, (i + .5 - m / 2) * d / m, pha(c, '#a8823c', .28)); for (const s of [-1, 1]) { k.hop(w + .004, .0125, .055, 0, y + .0055, s * (d / 2 - .026), v); k.hop(.055, .0125, d, s * (w / 2 - .026), y + .0055, 0, v); k.hop(w * .88, .0012, .012, 0, y + .0108, s * (d / 2 - .1), v); k.hop(.012, .0012, d - .2, s * w * .44, y + .0108, 0, v) } for (const [x, z] of [[0, 0], [-.32, -.24], [.32, -.24], [-.32, .24], [.32, .24]]) { const r = x ? .05 : .085; for (let i = 0; i < 8; i++) { const a = i * PI / 4; k.o(x * w + r * Math.cos(a), y + .0105, z * d + r * Math.sin(a), r * .42, i % 2 ? v : '#3f7a4a', [1, .03, .5], 7, [0, -a, 0]) } k.o(x * w, y + .011, z * d, r * .4, v, [1, .04, 1], 8) } }
// Gối xếp năm lá bọc vải, đầu gối thêu. Rộng w theo z
export const goiXep = (k, w = .36, c = '#b3261f', v = '#d9a63a') => { for (let i = 0; i < 5; i++) bo(k, .042, .15 - .012 * Math.abs(i - 2), w, (i - 2) * .043, .076, 0, i % 2 ? pha(c, '#000000', .14) : c, null, .013); for (const s of [-1, 1]) { vg(k, .034, .004, 0, .078, s * (w / 2 + .001), v, [0, 0, 0], n(16, 9)); k.o(0, .078, s * (w / 2), .015, v, [1, 1, .2], 7) } }
// Ghế gỗ tựa chạm: mặt bo, tựa cong có hoa tròn, tay vịn, chân có giằng. Mặt cao 0,48, lưng ở -z
export const gheTua = (k, go = '#7d4526', go3 = '#40200f', vang = '#d9a63a', tay = 1) => {
  bo(k, .54, .045, .48, 0, .462, 0, go, null, .015); bo(k, .48, .05, .42, 0, .418, 0, go3, null, .01); const T_ = (x, y) => [x, y, -.2 - .13 * (y - .48) - .03 * Math.sin((y - .48) * 5)]
  for (const s of [-1, 1]) { k.ong([s * .235, 0, .2], [s * .235, .44, .2], .02, .025, go3, n(9, 6)); oc(k, [[s * .235, 0, -.2], [s * .235, .46, -.2], T_(s * .235, .8), T_(s * .235, 1.05)], .021, go3, 9, 7); k.hop(.022, .03, .38, s * .235, .14, 0, go3); if (tay) { oc(k, [T_(s * .25, .7), [s * .275, .71, -.06], [s * .28, .7, .12], [s * .27, .675, .2]], .018, go3, 9, 7); k.ong([s * .245, .47, .16], [s * .272, .69, .15], .014, .014, go3, 7) } } k.hop(.45, .03, .022, 0, .14, -.19, go3)
  oc(k, [T_(-.265, 1.03), T_(-.14, 1.075), T_(0, 1.1), T_(.14, 1.075), T_(.265, 1.03)], .026, go3, 10, 7); for (const y of [.58, .97]) oc(k, [T_(-.23, y), T_(.23, y)], .013, go3, 2, 6); k.them(luoi([.58, .7, .84, .97].map(y => [-.09, 0, .09].map(x => { const p = T_(x, y); return [p[0], p[1], p[2] + .008] }))), go); for (let i = 0; i < 2; i++) for (const s of [-1, 1]) oc(k, [T_(s * (.13 + i * .055), .58), T_(s * (.13 + i * .055), .97)], .008, go, 4, 5); const p = T_(0, .8); vg(k, .055, .006, 0, .8, p[2] + .016, vang, [-.14, 0, 0], n(20, 11)); for (let i = 0; i < 6; i++) k.o(.028 * Math.cos(i * 1.047), .8 + .028 * Math.sin(i * 1.047), p[2] + .014, .014, vang, [1, .7, .3], 6, [0, 0, i * 1.047])
}
// Trường kỷ dài L theo z, tựa ở phía +x·s; mặt cao 0,44
export const truongKy = (k, s = 1, L = 1.6, go = '#8a5230', go3 = '#4d2817', go1 = '#a0653a') => {
  bo(k, .52, .045, L, 0, .445, 0, go, null, .014); bo(k, .45, .05, L - .08, 0, .4, 0, go3, null, .01); const X = y => s * (.215 + .16 * (y - .47)), m = Math.round(L / .1)
  oc(k, [[X(.98), .95, -L / 2 - .01], [X(1.0), .985, -L * .3], [X(1.02), 1.01, 0], [X(1.0), .985, L * .3], [X(.98), .95, L / 2 + .01]], .024, go3, 14, 7); k.ong([X(.55), .55, -L / 2 + .02], [X(.55), .55, L / 2 - .02], .014, .014, go3, 6); k.ong([X(.88), .88, -L / 2 + .02], [X(.88), .88, L / 2 - .02], .013, .013, go3, 6)
  for (let i = 1; i < m; i++) { const z = -L / 2 + i * L / m; k.ong([X(.55), .55, z], [X(.88), .88, z], .009, .009, i % 2 ? go : go1, 5) } for (const c of [-L / 3.2, 0, L / 3.2]) { bo(k, .018, .29, .2, X(.715), .715, c, go, [0, 0, -s * .16], .006); for (let i = 0; i < 6; i++) k.o(X(.715) - s * .012, .715 + .045 * Math.sin(i * 1.047), c + .045 * Math.cos(i * 1.047), .022, go1, [.3, .7, 1], 6, [i * -1.047, 0, 0]); k.o(X(.715) - s * .013, .715, c, .016, '#d9b04a', [.4, 1, 1], 7) }
  for (const z of [-L / 2 + .04, L / 2 - .04]) { oc(k, [[s * .22, 0, z], [s * .22, .44, z], [X(.8), .8, z], [X(.98), .98, z]], .025, go3, 8, 7); k.ong([-s * .21, 0, z], [-s * .21, .44, z], .022, .027, go3, n(9, 6)); oc(k, [[X(.68), .69, z], [0, .7, z], [-s * .2, .69, z], [-s * .245, .66, z]], .021, go3, 8, 7); k.ong([-s * .2, .46, z], [-s * .205, .69, z], .017, .017, go3, 7); k.hop(.4, .035, .022, 0, .13, z, go3) }
}
// Tủ ly: trên là hai cánh kính thấy ly tách, dưới hai cánh gỗ khảm. Rộng w cao h, sâu 0,45, mặt về +z
export const tuLy = (k, w = 1.3, h = 1.8, go = '#8a5230', go2 = '#6b3a22', go3 = '#4d2817') => {
  bo(k, w + .08, .055, .5, 0, h, 0, go2, null, .016); for (const s of [-1, 1]) bo(k, .04, h - .06, .44, s * (w / 2 - .02), h / 2, 0, go, null, .01); bo(k, w - .02, h - .08, .02, 0, h / 2, -.2, go3, null, .004); bo(k, w, .07, .45, 0, .05, 0, go2, null, .014); bo(k, w + .02, .04, .46, 0, h * .46, 0, go2, null, .012)
  for (const s of [-1, 1]) { dat(k, q => oKham(q, w / 2 - .05, h * .36, go2, go3), s * (w / 4 - .01), h * .26, .215); k.o(s * .035, h * .28, .24, .013, '#d9b04a', [1, 1, 1], n(10, 6)) }
  // khung cánh kính, nẹp chéo
  const y0 = h * .48, y1 = h - .025, ym = (y0 + y1) / 2, H = y1 - y0; for (const s of [-1, 1]) { const x = s * w / 4; for (const e of [-1, 1]) { bo(k, .035, H, .025, x + e * (w / 4 - .035), ym, .215, go, null, .008); bo(k, w / 2 - .04, .035, .025, x, ym + e * (H / 2 - .018), .215, go, null, .008) } k.o(s * .025, ym, .234, .012, '#d9b04a', [1, 1, 1], n(10, 6)) }
  // hàng trên bộ ấm, hàng dưới ly
  bo(k, w - .08, .018, .36, 0, y0 + H * .5, -.01, go3, null, .004); const C = ['#e8eef2', '#c8d8e4', '#f0e0c0']
  for (let i = 0; i < 6; i++) k.tien([[0, 0], [.027, 0], [.028, .004], [.008, .012], [.007, .04], [.03, .06], [.036, .1], [.034, .1], [.027, .062], [0, .05]], (i - 2.5) * w * .145, y0 + .02, i % 2 ? .06 : -.04, C[i % 3], n(14, 8)); dat(k, q => amTra(q, '#e9eef2', '#b0402f'), -.12, y0 + H * .5 + .01, 0, .3, .95); for (let i = 0; i < 4; i++) dat(k, q => chenTra(q, '#e9eef2', '#b0402f', 0), [-.42, -.33, .16, .27][i], y0 + H * .5 + .01, i % 2 ? .06 : 0, 0, 1.1); dat(k, q => diaSu(q, .1, '#f3f1e8', '#b0402f'), .45, y0 + H * .5 + .12, -.1, [1.35, 0, 0])
}
// Chăn bông gấp, chần ô, và gối. Tâm giường ở gốc, mặt đệm y = 0; dài theo x, rộng theo z 1,4
export const chanGoi = k => {
  const X = n(26, 13), Z = n(22, 12), W = 1.22, D = 1.36, H = []; for (let i = 0; i <= X; i++) H.push(Array.from({ length: Z + 1 }, (_, j) => { const u = i / X, v = j / Z, m = Math.min(1, Math.min(u, 1 - u, v, 1 - v) * 9), p = Math.abs(Math.sin(u * PI * 5) * Math.sin(v * PI * 6)); return [-.2 + u * W, .02 + Math.sqrt(m) * .1 + .035 * p * m, (v - .5) * D] })); k.them(luoi(H), (x, y, z) => pha('#c23a4a', '#8f2536', kep((.12 - y) * 7, 0, .8)))
  for (const j of [0, Z]) oc(k, H.map(h => [h[j][0], h[j][1] + .004, h[j][2]]), .012, '#e8b84a', X, 5); oc(k, H[0].map(p => [p[0], p[1] + .004, p[2]]), .012, '#e8b84a', Z, 5)
  bo(k, .34, .09, D - .02, .82, .16, 0, '#b8323f', null, .035); for (let i = 0; i < 5; i++) k.hop(.345, .012, .02, .82, .206, -.5 + i * .25, '#e8b84a')
  for (const s of [-1, 1]) { k.them(luoi(Array.from({ length: n(13, 8) }, (_, i) => { const u = i / (n(13, 8) - 1) * 2 - 1, r = Math.pow(1 - Math.pow(Math.abs(u), 4), .5); return Array.from({ length: n(14, 9) }, (_, j) => { const a = j / n(14, 9) * TAU, c = Math.cos(a), q = Math.sin(a); return [-.72 + .17 * Math.sign(c) * Math.abs(c) ** .7 * (.5 + .5 * r), .085 + .075 * q * r, s * .34 + u * .29] }) }), true), (x, y, z) => Math.abs(Math.abs(z - s * .34) - .25) < .02 ? '#d98a9a' : '#f1ead8') }
}
// Bàn nước gỗ: mặt bo viền kép, ngăn dưới, bốn chân tiện. Rộng w dài d cao h (mặt trên ở h)
export const banNuoc = (k, w = .62, d = 1.15, h = .52, go = '#7b4427', go3 = '#4d2817') => { bo(k, w, .032, d, 0, h - .016, 0, go, null, .012); bo(k, w - .05, .035, d - .05, 0, h - .048, 0, go3, null, .01); bo(k, w - .1, .022, d - .1, 0, .17, 0, go, null, .008); for (const s of [-1, 1]) for (const e of [-1, 1]) k.tien([[0, 0], [.022, 0], [.028, .02], [.02, .045], [.027, .1], [.027, .24], [.02, .27], [.03, .3], [.026, .34], [.03, h - .05]], s * (w / 2 - .06), 0, e * (d / 2 - .06), go3, n(12, 7)); for (const s of [-1, 1]) { k.hop(w - .16, .004, .004, 0, h + .0005, s * (d / 2 - .05), pha(go, '#d9a63a', .5)); k.hop(.004, .004, d - .1, s * (w / 2 - .05), h + .0005, 0, pha(go, '#d9a63a', .5)) } }
// Tivi màn phẳng có chân, viền bo, khe loa, nút, đèn báo; màn hình do nơi dùng vẽ đè ở z = 0. Khung rộng w cao h, tâm khung ở y0
export const khungTivi = (k, w = 1.3, h = .78, y0 = .5, c = '#17181b') => { const v = .032; tamBo(k, w, h, .022, .018, 0, y0, -.048, c); bo(k, w * .9, h * .8, .04, 0, y0 - .02, -.065, '#101114', null, .015); for (const s of [-1, 1]) { bo(k, w, v, .02, 0, y0 + s * (h / 2 - v / 2), -.006, c, null, .006); bo(k, v, h, .02, s * (w / 2 - v / 2), y0, -.006, c, null, .006) } bo(k, w * .3, .012, .012, 0, y0 - h / 2 + .012, .005, '#3a3d42', null, .003); k.o(w * .42, y0 - h / 2 + .016, .005, .0045, '#e0402f', [1, 1, .5], 6); for (let i = 0; i < 4; i++) k.o(w * .36 - i * .022, y0 - h / 2 + .016, .005, .005, '#6b6f75', [1, 1, .4], 6); k.ong([0, .02, -.035], [0, y0 - h / 2 + .02, -.035], .045, .03, c, n(14, 8)); k.tien([[0, 0], [.3, 0], [.31, .006], [.3, .014], [.06, .024], [0, .025]], 0, 0, -.02, c, n(28, 14), [1, 1, .42]); if (!thap) for (let i = 0; i < 9; i++) k.hop(w * .5, .006, .004, 0, y0 + .12 + i * .016, -.0865, '#2a2c31') }

// ==================== HÀNG QUÁN: để các nhóm khác lấy dùng ====================
// Điếu cày: ống tre có mấu, nõ, khoá đồng. Cao 0,72, đáy ở gốc
export const dieuCay = k => { const c = '#b98a3e'; k.tien([[0, 0], [.03, 0], [.033, .01], [.0325, .1], [.034, .222], [.0325, .232], [.032, .43], [.0335, .442], [.0315, .452], [.0305, .65], [.032, .662], [.03, .672], [.029, .72], [.024, .72], [.023, .69]], 0, 0, 0, (x, y) => [.225, .445, .665].some(m => Math.abs(y - m) < .012) ? '#8a6428' : pha(c, '#d2ab5c', .5 + .5 * Math.sin(y * 9)), n(18, 10)); for (const y of [.03, .68]) vg(k, .0325, .0035, 0, y, 0, '#c79a3c', NGANG, n(18, 10)); k.ong([0, .165, .02], [0, .225, .075], .013, .011, '#6a4522', n(9, 6)); k.tien([[.006, 0], [.012, .004], [.017, .02], [.021, .032], [.016, .032], [.01, .014]], 0, .222, .076, '#3a2614', n(12, 7)); k.o(0, .165, .024, .017, '#5a3a1c', [1, 1, .6], 7) }
// Cốc thuỷ tinh quán nước: vỏ mờ nhạt có khía, nước chè xanh, đá. Cao 0,12
export const cocNuoc = (k, che = '#a8a648') => { const m = n(12, 8); k.tien([[0, 0], [.029, 0], [.031, .006], [.0305, .02], [.037, .115], [.0355, .118], [.0345, .112], [.028, .014], [0, .012]], 0, 0, 0, (x, y) => y > .1 || y < .014 ? '#e4efec' : pha(che, '#e4efec', .22), m); k.tien([[0, .098], [.034, .098]], 0, 0, 0, che, m); for (let i = 0; i < 3; i++) bo(k, .017, .014, .016, .013 * Math.cos(i * 2.1), .1, .013 * Math.sin(i * 2.1), '#eef7f8', [i, i * 2, .3], .003) }
// Ghế nhựa đẩu không tựa: mặt có lỗ tròn, thành loe, bốn chân bẻ góc. Cao 0,28, rộng 0,34
export const gheNhua = (k, c = '#c23a30') => { const d = pha(c, '#000000', .3); bo(k, .31, .022, .31, 0, .272, 0, c, null, .03); k.ong([0, .282, 0], [0, .2845, 0], .03, .03, d, n(16, 8)); for (let i = 0; i < 8; i++) { const a = i * PI / 4; k.ong([.085 * Math.cos(a), .282, .085 * Math.sin(a)], [.085 * Math.cos(a), .2842, .085 * Math.sin(a)], .009, .009, d, 6) } for (let i = 0; i < 4; i++) { const g = luoi([[.268, .15, 0], [.225, .156, .0], [.215, .158, .06], [.0, .172, .098]].map(([y, r, v]) => { const m = [-1, -.7, .7, 1]; return m.map(e => { const ngoai = Math.abs(e) === 1 ? r : r; return [e * r, v && Math.abs(e) < 1 ? y + (y < .2 ? .21 : 0) : y, ngoai] }) })); k.them(g.rotateY(i * PI / 2), c) } for (const s of [-1, 1]) for (const e of [-1, 1]) k.ong([s * .168, 0, e * .168], [s * .152, .25, e * .152], .014, .012, c, 5) }
// Ghế nhựa có tựa, nan dọc. Mặt cao 0,42
export const gheNhuaTua = (k, c = '#2f62b0') => { bo(k, .4, .026, .4, 0, .42, 0, c, null, .035); for (const s of [-1, 1]) { k.ong([s * .185, 0, .19], [s * .165, .41, .165], .017, .02, c, 6); oc(k, [[s * .19, 0, -.2], [s * .17, .42, -.175], [s * .165, .66, -.215], [s * .13, .83, -.25]], .019, c, 8, 6) } oc(k, [[-.135, .82, -.25], [0, .86, -.258], [.135, .82, -.25]], .022, c, 6, 6); for (let i = -2; i <= 2; i++) k.them(luoi([[.44, -.18], [.62, -.21], [.835, -.252]].map(([y, z]) => [[i * .058 - .019, y, z], [i * .058 + .019, y, z]])), c) }
// Bàn nhựa thấp vuông cho quán vỉa hè. Rộng w, cao h
export const banNhua = (k, c = '#2f62b0', w = .6, h = .5) => { bo(k, w, .028, w, 0, h - .014, 0, c, null, .03); bo(k, w * .92, .05, w * .92, 0, h - .05, 0, pha(c, '#000000', .12), null, .02); for (const s of [-1, 1]) { k.hop(w * .8, .003, .006, 0, h + .0005, s * w * .4, pha(c, '#ffffff', .25)); k.hop(.006, .003, w * .8, s * w * .4, h + .0005, 0, pha(c, '#ffffff', .25)); for (const e of [-1, 1]) k.ong([s * w * .45, 0, e * w * .45], [s * w * .4, h - .04, e * w * .4], .021, .027, c, 7) } }

// ==================== DÀNH CHO main.js ====================
// Mẫu dựng một lần theo tên, lần sau lấy bản đã dựng
const KHO = new Map(), kho = (t, f) => { let g = KHO.get(t); if (!g) KHO.set(t, g = f()); return g }
export const MAU_MAIN = {
  xe: (c, di) => kho('xe' + c + !!di, () => voiMuc(1, () => xeMay(c, di))), xd: (c, di) => kho('xd' + c + !!di, () => voiMuc(1, () => xeDap(c, di))),
}
// Cây quất trong nhà ở chương 4, gộp một khối
export const QUAT_NHA = () => { const k = new Khoi(); cayQuat(k, k, 2); return k.gop() }
