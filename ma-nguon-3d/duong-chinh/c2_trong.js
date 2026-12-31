// Bên trong dãy lớp hai tầng của trường cấp 2: phòng truyền thống, lớp 9A, thư viện (tầng một), lớp 8A, lớp 8B đang tất niên (tầng hai).
// Cách bày bàn ghế, hiện vật, sách, báo tường đều là đoán. Chỉ dựng khi tới gần, tách khỏi khu ngoài sân.
import * as D from './main.js'
import { tu, hop, ong, cau, chop, DO } from './nha_that.js'
import { N, ng, chon, gieo } from './van_nha.js'
import { moTho, khuMoi, hopS, uvO, MAU } from './c2_bo.js'
import { F, ST, VAT } from './c2_truong.js'
const { T, PI } = D
const Y = [.45, 4.05], B0 = 79.4, B1 = 86.6, X = b => -b
// ảnh dán lên vách ngang (vách ở u, mặt quay về phía tăng u nếu e = 1), trải theo b
const dan = (ten, u, b0, b1, y0, y1, e) => { const a = e > 0 ? b1 : b0, c = e > 0 ? b0 : b1; tu('anh2', [X(c), y0, -u], [X(a), y0, -u], [X(a), y1, -u], [X(c), y1, -u], '#ffffff', uvO(ten)) }
// ảnh dán lên vách sau hoặc mặt trong vách trước
const danDoc = (ten, b, u0, u1, y0, y1, e) => { const a = e > 0 ? u0 : u1, c = e > 0 ? u1 : u0; tu('anh2', [X(b), y0, -a], [X(b), y0, -c], [X(b), y1, -c], [X(b), y1, -a], '#ffffff', uvO(ten)) }

// bàn đôi kèm ghế băng, nhìn về phía u giảm; dài 1.2 m theo x
const khoiMau = ds => { const l = ds.map(([w, h, d, x, y, z, c]) => { const g = new T.BoxGeometry(w, h, d).translate(x, y, z).toNonIndexed(); g.deleteAttribute('uv'); const q = new T.Color(c).multiplyScalar(.5), a = new Float32Array(108); for (let i = 0; i < 108; i += 3) { a[i] = q.r; a[i + 1] = q.g; a[i + 2] = q.b } g.setAttribute('color', new T.BufferAttribute(a, 3)); return g }); return D.mergeGeometries(l) }
MAU.bandoi = [() => khoiMau([[1.2, .035, .42, 0, .73, 0, '#c58a4c'], [1.12, .03, .32, 0, .58, .01, '#a87038'], [1.12, .28, .02, 0, .56, .19, '#b07a40'], [.04, .72, .36, -.54, .36, 0, '#4a5f78'], [.04, .72, .36, .54, .36, 0, '#4a5f78'], [1.2, .035, .26, 0, .44, -.52, '#c58a4c'], [.04, .43, .22, -.5, .21, -.52, '#4a5f78'], [.04, .43, .22, .5, .21, -.52, '#4a5f78']]), 'tron']
MAU.ghegap = [() => khoiMau([[.4, .035, .38, 0, .44, 0, '#c58a4c'], [.4, .3, .03, 0, .76, -.19, '#c58a4c'], [.03, .92, .03, -.18, .46, -.19, '#4a5f78'], [.03, .92, .03, .18, .46, -.19, '#4a5f78'], [.03, .43, .03, -.18, .21, .16, '#4a5f78'], [.03, .43, .03, .18, .21, .16, '#4a5f78']]), 'tron']
MAU.sachvo = [() => khoiMau([[.19, .02, .26, 0, .76, 0, '#e8e4d6'], [.18, .015, .24, .02, .777, .01, '#3f74b0'], [.05, .012, .17, .22, .755, .02, '#c8322a']]), 'tron']

const FM = F()
const dat = (t, ten, b, u, y, q = 0, mau) => { const m = F(b, u, q).multiply(new T.Matrix4().makeTranslation(0, y, 0)); if (mau) m.mau = new T.Color(mau); t.them(ten, m) }
// phần chung của một phòng: quạt trần, đèn ống, công tắc
const tran = (t, u, y, den = 1) => t.dat(FM, () => {
  for (const [b, v] of [[81.4, 2.6], [81.4, 5.6], [84.6, 2.6], [84.6, 5.6]]) { hop('den', X(b) - .6, X(b) + .6, y + 3.3, y + 3.35, u + v - .03, u + v + .03, den ? '#f4f8ff' : '#fff0d0', ''); hop('son', X(b) - .64, X(b) + .64, y + 3.35, y + 3.42, u + v - .05, u + v + .05, '#e9e6dc', '') }
  for (const v of [2.6, 5.6]) { const b = 83; ong('kim', [X(b), y + 3.45, u + v], [X(b), y + 2.95, u + v], .02, '#dfe3e3', 5); ong('son', [X(b), y + 2.86, u + v], [X(b), y + 2.96, u + v], .1, '#e6e9e4', 8); for (let i = 0; i < 3; i++) { const a = i * 2.094 + v, c = Math.cos(a), s = Math.sin(a), P = (r, w) => [X(b) + c * r - s * w, y + 2.9, -(u + v) + s * r + c * w]; tu('son', P(.1, -.05), P(.62, -.09), P(.62, .09), P(.1, .05), '#dfe6e4') } }
  hop('son', X(B0 + .12), X(B0 + .1), y + 1.2, y + 1.34, u + 1.75, u + 1.87, '#f2f2ee', '')
})
// một lớp học: bảng ở vách u thấp, học sinh nhìn về phía đó
const lopHoc = (t, tg, u, { bang, bao, khau, tet, hs = [] }) => {
  const y = Y[tg]
  tran(t, u, y, !tet)
  t.dat(FM, () => {
    const w = u + .09; dan(bang, w, 81.2, 84.8, y + .95, y + 2.3, 1); hop('son', X(84.8), X(81.2), y + .88, y + .94, w - .01, w + .09, '#a9743e'); for (let i = 0; i < 4; i++) hop('son', X(82 + i * .3) - .04, X(82 + i * .3) + .04, y + .94, y + .955, w + .03, w + .05, chon(['#ffffff', '#ffe07a', '#ffb3c0']))
    dan(khau, w, 80.8, 85.2, y + 2.66, y + 3.05, 1); hop('ximang', X(85.6), X(80.6), y, y + .06, u + .08, u + 1.7, '#cdb89c', 'd')
    // bàn giáo viên có khăn, lọ hoa đào
    hop('son', X(86) , X(84.8), y + .74, y + .78, u + .75, u + 1.35, '#a8653a', ''); for (const b of [84.86, 85.94]) hop('son', X(b) - .03, X(b) + .03, y, y + .74, u + .78, u + 1.32, '#8a5230', 'td'); hop('son', X(86), X(84.8), y + .25, y + .74, u + 1.31, u + 1.33, '#9a5c34', '')
    ong('son', [X(85.7), y + .78, u + .95], [X(85.7), y + 1, u + .95], .05, '#3d62a0', 8, .07); for (let i = 0; i < 6; i++) { const a = i * 1.05, r = .14 + (i % 2) * .08; ong('ximang', [X(85.7), y + .98, u + .95], [X(85.7) + Math.cos(a) * r, y + 1.34 + (i % 3) * .1, u + .95 + Math.sin(a) * r], .006, '#5a4030', 3); for (let k = 0; k < 3; k++) cau('son', X(85.7) + Math.cos(a) * r * (.6 + k * .2), y + 1.2 + k * .09 + (i % 3) * .06, u + .95 + Math.sin(a) * r * (.6 + k * .2), .035, k % 2 ? '#ff8fb3' : '#f2557f', 1, 4) }
    hop('son', X(85.25), X(85), y + .78, y + .8, u + .95, u + 1.15, '#c8322a', '')
    // vách cuối lớp: báo tường, thời khoá biểu, nội quy
    const v = u + 7.91; dan(bao[0], v, 80.6, 82.5, y + 1.1, y + 2.48, -1); dan(bao[1], v, 83.3, 85.2, y + 1.1, y + 2.48, -1); for (const [a, b] of [[80.6, 82.5], [83.3, 85.2]]) { hop('son', X(b + .04), X(a - .04), y + 1.05, y + 1.1, v - .03, v + .01, '#8a5230'); hop('son', X(b + .04), X(a - .04), y + 2.48, y + 2.53, v - .03, v + .01, '#8a5230') }
    danDoc('tkb', B0 + .1, u + 1.95 + .0, u + 1.65, y + 1.5, y + 1.9, -1); danDoc('noiquy', B0 + .1, u + 4.2, u + 3.8, y + 1.45, y + 1.98, -1)
    // rèm hoa giấy cho lớp tất niên
    if (tet) for (const [p, q] of [[[81, 1.2], [85.8, 7.4]], [[85.8, 1.2], [81, 7.4]], [[80.2, 4.2], [86, 4.2]]]) { const n = 12; for (let i = 0; i < n; i++) { const a = i / n, c = (i + 1) / n, P = w => [X(p[0] + (q[0] - p[0]) * w), y + 3.25 - .5 * 4 * w * (1 - w) * .6, -(u + p[1] + (q[1] - p[1]) * w)], A = P(a), B_ = P(c), m = ['#e8486a', '#ffd34a', '#3f9a6a', '#4a8ad0'][i % 4]; tu('son', [A[0], A[1] - .07, A[2]], [B_[0], B_[1] - .07, B_[2]], [B_[0], B_[1] + .07, B_[2]], [A[0], A[1] + .07, A[2]], m) } }
    if (tet) for (const [b, v_] of [[80.6, .6], [80.8, .9], [86.1, .5], [86, 7.5], [80.7, 7.5]]) for (let k = 0; k < 3; k++) cau('son', X(b) + (k - 1) * .16, y + 2.3 + (k % 2) * .24, u + v_ + (k - 1) * .1, .16, chon(['#e8322a', '#ffd34a', '#4a8ad0', '#e86a9a', '#3f9a6a']), 1.18, 8)
  })
  VAT[tg].push([u + .7, u + 1.4, 84.7, 86.05])
  if (!tet) for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) { const b = 80.95 + c * 2.05 + .25, v = u + 2.62 + r * 1.1; dat(t, 'bandoi', b, v, y); VAT[tg].push([v - .22, v + .68, b - .6, b + .6]); if (N() < .8) dat(t, 'sachvo', b - .28, v, y, ng(-.2, .2)); if (N() < .5) dat(t, 'sachvo', b + .3, v, y, ng(-.2, .2)) }
  else { // kê bàn thành hai dãy dài, bày bánh kẹo
    for (const c of [81.6, 84.6]) { for (let r = 0; r < 4; r++) dat(t, 'bandoi', c, u + 2.6 + r * 1.2, y, PI / 2); VAT[tg].push([u + 2, u + 6.8, c - .3, c + .7]) }
    t.dat(FM, () => { for (const c of [81.6, 84.6]) { hop('son', X(c) - .26, X(c) + .26, y + .75, y + .765, u + 1.98, u + 6.82, '#f6eef0', ''); for (let i = 0; i < 9; i++) { const v = u + 2.3 + i * .53, x = X(c) + ng(-.08, .08); if (i % 3 === 0) { ong('son', [x, y + .765, v], [x, y + 1.02, v], .045, '#e07a2a', 7, .035); ong('son', [x + .14, y + .765, v + .1], [x + .14, y + 1.02, v + .1], .045, '#4a2a1a', 7, .035) } else if (i % 3 === 1) { hop('son', x - .1, x + .1, y + .765, y + .84, v - .1, v + .1, '#3f7a35', ''); hop('son', x - .102, x + .102, y + .8, y + .806, v - .102, v + .102, '#e9d9a0', '') } else { ong('son', [x, y + .765, v], [x, y + .79, v], .13, '#f2f2ee', 9, .15); for (let k = 0; k < 6; k++) cau('son', x + .07 * Math.cos(k), y + .81, v + .07 * Math.sin(k), .035, chon(['#e8322a', '#ffd34a', '#3f9a6a', '#e86a9a']), 1, 5) } } } })
  }
  for (const [b, v, q, o] of hs) t.nguoi(F(b, u + v, q).multiply(new T.Matrix4().makeTranslation(0, y, 0)), o, 0)
}
const HS = (o = {}) => ({ ao: '#f4f4f0', quan: '#22304a', k: .88, ...o })

// ===== phòng truyền thống =====
const tuKinh = (u0, u1, b0, b1, y) => { hop('son', X(b1), X(b0), y, y + .82, u0, u1, '#8a4a2a', 'd'); hop('son', X(b1) + .02, X(b0) - .02, y + .82, y + .84, u0 + .02, u1 - .02, '#d9c9b0', 'd'); for (const [x, u] of [[X(b1) + .02, u0 + .02], [X(b0) - .02, u0 + .02], [X(b1) + .02, u1 - .02], [X(b0) - .02, u1 - .02]]) hop('kim', x - .012, x + .012, y + .84, y + 1.2, u - .012, u + .012, '#c9cdd0', 'td'); hop('kim', X(b1), X(b0), y + 1.2, y + 1.215, u0, u1, '#b9c9cc', '') }
const cup = (x, y, u, s, m = '#e0b23a') => { ong('kim', [x, y, u], [x, y + .05 * s, u], .07 * s, '#4a2a1a', 8); ong('kim', [x, y + .05 * s, u], [x, y + .15 * s, u], .014 * s, m, 5); ong('kim', [x, y + .15 * s, u], [x, y + .32 * s, u], .035 * s, m, 8, .08 * s); for (const e of [-1, 1]) { ong('kim', [x, y + .29 * s, u + e * .08 * s], [x, y + .25 * s, u + e * .13 * s], .01 * s, m, 4); ong('kim', [x, y + .25 * s, u + e * .13 * s], [x, y + .18 * s, u + e * .05 * s], .01 * s, m, 4) } }
const truyenThong = (t, u) => {
  const y = Y[0]; tran(t, u, y, 0)
  t.dat(FM, () => {
    // vách chính: phông đỏ, cờ, khẩu hiệu, bục sen
    const w = u + .1; tu('son', [X(85.4), y + .2, -w], [X(80.6), y + .2, -w], [X(80.6), y + 3, -w], [X(85.4), y + 3, -w], '#b3211b'); for (let i = 0; i < 16; i++) hop('son', X(85.4) + i * .3, X(85.4) + i * .3 + .05, y + .2, y + 3, w, w + .035, '#9a1a15', 'td'); dan('co', w + .05, 81.9, 84.1, y + 1.45, y + 2.9, 1); dan('sen', w + .06, 82.65, 83.35, y + .62, y + 1.3, 1)
    hop('son', X(83.7), X(82.3), y, y + .5, w + .02, w + .5, '#8a4a2a', 'd'); for (const b of [82.1, 83.9]) { ong('son', [X(b), y, w + .4], [X(b), y + .5, w + .4], .16, '#3d62a0', 10, .2); for (let i = 0; i < 10; i++) { const a = i * 2.4; cau('son', X(b) + Math.cos(a) * .16, y + .66 + (i % 3) * .1, w + .4 + Math.sin(a) * .16, .075, i % 2 ? '#ffc21f' : '#f5a81a', .8, 6) } }
    dan('thidua', u + 7.91, 80.8, 85.2, y + 2.7, y + 3.08, -1)
    // vách cuối: giấy khen, cờ thi đua, ảnh trường ngày trước
    const v = u + 7.9; for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) dan(j ? 'khen' : i % 2 ? 'anhcu' : 'khen', v, 80.7 + i * .95, 81.42 + i * .95, y + 1.4 + j * .62, y + 1.92 + j * .62, -1)
    for (let i = 0; i < 4; i++) { const a = u + 3.0 + i * 1.0 - (i < 1 ? .2 : 0); danDoc(i % 2 ? 'cothidua' : 'anhcu', B1 - .1, a, a + .62, y + 2.5, y + 3.02, 1) }
    // tủ kính hai bên và tủ giữa phòng
    tuKinh(u + 2.1, u + 6.3, 85.7, 86.45, y); tuKinh(u + 7.2, u + 7.85, 81, 85.4, y); tuKinh(u + 3.4, u + 5.2, 82.2, 83.4, y)
    for (let i = 0; i < 7; i++) cup(X(86.08), y + .84, u + 2.45 + i * .58, .85 + (i % 3) * .12, i % 3 === 1 ? '#c9cdd0' : '#e0b23a')
    for (let i = 0; i < 6; i++) { const b = 81.4 + i * .72; if (i % 2) cup(X(b), y + .84, u + 7.52, .9); else { hop('son', X(b) - .16, X(b) + .16, y + .845, y + .87, u + 7.35, u + 7.6, chon(['#7a2a1a', '#24513f', '#1f3f7a']), ''); hop('son', X(b) - .14, X(b) + .14, y + .87, y + .885, u + 7.37, u + 7.59, '#efe6cc', '') } }
    // giữa phòng: mô hình trường, sổ vàng
    hop('son', X(83.3), X(82.3), y + .845, y + .86, u + 3.5, u + 5.1, '#7fa85a', ''); hop('son', X(83.2), X(83), y + .86, y + 1, u + 3.7, u + 4.7, '#f1d98e', ''); hop('son', X(83.22), X(82.98), y + 1, y + 1.03, u + 3.68, u + 4.72, '#b0573f', ''); hop('son', X(83.1), X(82.6), y + .86, y + 1.05, u + 4.85, u + 5, '#f1d98e', ''); ong('kim', [X(82.7), y + .86, u + 4.2], [X(82.7), y + 1.12, u + 4.2], .005, '#e9e9e4', 4); for (let i = 0; i < 6; i++) cau('son', X(82.45) - (i % 2) * .15, y + .9, u + 3.65 + i * .2, .045, '#3f7a35', 1.1, 5)
    for (const a of [2.6, 6]) DO.denLong(X(80.6), u + a, y + 3.2, .9)
  })
  VAT[0].push([u + 2.1, u + 6.3, 85.6, 86.5], [u + 7.2, u + 7.9, 81, 85.4], [u + 3.4, u + 5.2, 82.2, 83.4], [u, u + .65, 82, 84.1])
}
// ===== thư viện =====
const ke = (x0, x1, u0, u1, y, h = 2.1) => { hop('son', x0, x1, y, y + h, u0, u1, '#6b4326', 'd') }
const thuVien = (t, u) => {
  const y = Y[0]; tran(t, u, y)
  t.dat(FM, () => {
    // kệ dựa vách cuối và vách sau
    const v = u + 7.92; ke(X(86.2), X(80.9), v - .34, v, y); for (let i = 0; i < 3; i++) dan('kesach', v - .35, 81 + i * 1.72, 82.68 + i * 1.72, y + .12, y + 2.02, -1)
    ke(X(86.52), X(86.18), u + .3, u + 1.5, y); danDoc('kesach', 86.17, u + .35, u + 1.45, y + .12, y + 2.02, 1); ke(X(86.52), X(86.18), u + 3.25, u + 4.7, y); danDoc('kesach', 86.17, u + 3.3, u + 4.65, y + .12, y + 2.02, 1)
    // kệ giữa hai mặt
    ke(X(84.9), X(82.3), u + 5.6, u + 6, y, 1.55); for (const e of [-1, 1]) for (let i = 0; i < 2; i++) dan('kesach', e < 0 ? u + 5.59 : u + 6.01, 82.35 + i * 1.27, 83.58 + i * 1.27, y + .1, y + 1.48, e)
    for (let i = 0; i < 4; i++) hop('son', X(82.6 + i * .6) - .1, X(82.6 + i * .6) + .1, y + 1.55, y + 1.8, u + 5.75, u + 5.79, chon(['#c8322a', '#2f62b0', '#e8a02a', '#3f8a5a']), '')
    // bàn đọc dài
    for (const b of [82.2, 84.4]) { hop('son', X(b) - .4, X(b) + .4, y + .72, y + .76, u + 2.2, u + 4.6, '#c58a4c', ''); for (const x of [-.34, .34]) for (const w of [2.28, 4.52]) hop('son', X(b) + x - .025, X(b) + x + .025, y, y + .72, u + w - .025, u + w + .025, '#4a5f78', 'td'); for (let i = 0; i < 4; i++) { const w = u + 2.5 + i * .55, x = X(b) + (i % 2 ? .18 : -.18); if (i === 1) { tu('son', [x - .12, y + .765, -w], [x + .12, y + .765, -w], [x + .12, y + .79, -w - .16], [x - .12, y + .79, -w - .16], '#f6f2e4'); tu('son', [x - .12, y + .79, -w + .16], [x + .12, y + .79, -w + .16], [x + .12, y + .765, -w], [x - .12, y + .765, -w], '#efe9d8') } else hop('son', x - .09, x + .09, y + .76, y + .76 + .03 * (1 + i), w - .13, w + .13, chon(['#7a2a1a', '#24513f', '#1f3f7a', '#c98b2f']), '') } }
    // bàn thủ thư, tủ phiếu
    hop('son', X(81), X(80.1), y, y + .95, u + .4, u + .8 - .3, '#a8653a', 'd'); hop('son', X(83.6), X(81.6), y, y + .78, u + .95, u + 1.4, '#a8653a', 'd'); hop('son', X(82.9), X(82.5), y + .78, y + .98, u + 1.0, u + 1.3, '#d9d3c4', ''); hop('son', X(82.2), X(81.9), y + .78, y + .92, u + 1.05, u + 1.25, '#1f3f7a', '')
    const w = u + .09; dan('bao3', w, 81.4, 83, y + 1.5, y + 2.66, 1); dan('sen', w, 83.6, 84.4, y + 1.6, y + 2.4, 1); danDoc('noiquy', B0 + .1, u + 4.2, u + 3.8, y + 1.45, y + 1.98, -1)
    chop('son', X(85.9), y + .0, u + 2.4, .22, .3, '#a5563c', 8); for (let i = 0; i < 9; i++) { const a = i * .7; tu('son', [X(85.9), y + .25, -(u + 2.4)], [X(85.9) + Math.cos(a) * .3, y + .9, -(u + 2.4) + Math.sin(a) * .3], [X(85.9) + Math.cos(a) * .46, y + 1.05, -(u + 2.4) + Math.sin(a) * .46], [X(85.9) + Math.cos(a + .3) * .3, y + .9, -(u + 2.4) + Math.sin(a + .3) * .3], '#3f7a35') }
  })
  for (const b of [82.2, 84.4]) for (const e of [-1, 1]) for (const w of [2.8, 4]) dat(t, 'ghegap', b + e * .62, u + w, y, e > 0 ? PI / 2 : -PI / 2)
  VAT[0].push([u + 7.5, u + 8, 80.8, 86.3], [u + .2, u + 1.55, 86.1, 86.6], [u + 3.2, u + 4.75, 86.1, 86.6], [u + 5.55, u + 6.05, 82.2, 85], [u + 2.2, u + 4.6, 81.45, 82.95], [u + 2.2, u + 4.6, 83.65, 85.15], [u + .9, u + 1.45, 81.5, 83.7], [u + 2.2, u + 2.6, 85.7, 86.1])
  t.nguoi(F(82.6, u + .62, PI).multiply(new T.Matrix4().makeTranslation(0, y, 0)), { ao: '#7a4a6d', quan: '#2a2a33' }, 0)
  t.nguoi(F(84.4 + .6, u + 4, PI / 2).multiply(new T.Matrix4().makeTranslation(0, y, 0)), HS({ ngoi: 1 }), 0)
}

khuMoi({
  ma: 'c2_trong', hop: hopS([[ST - 15, -76.8], [ST - 15, -86.6], [ST + 13, -76.8], [ST + 13, -86.6]]), gan: 26, xa: 48,
  *dung(q) {
    gieo(99); const t = moTho(q), n = VAT.map(l => l.length); q.traVat = () => VAT.forEach((l, i) => { l.length = n[i] })
    truyenThong(t, -15); yield
    lopHoc(t, 0, -7, { bang: 'bangtoan', bao: ['bao1', 'bao2'], khau: 'tienhocle', hs: [[81.2, 3.12, 0, HS({ ngoi: 1 })], [85.3, 4.22, 0, HS({ ngoi: 1, ao: '#c8322a' })], [83, 1.3, PI, { ao: '#3f5f8a', quan: '#26262c', tay: 1 }]] }); yield
    thuVien(t, 5); yield
    lopHoc(t, 1, -15, { bang: 'bangvan', bao: ['bao4', 'bao3'], khau: 'tienhocle', hs: [[83.2, 5.32, 0, HS({ ngoi: 1 })]] }); yield
    lopHoc(t, 1, -7, { bang: 'bangtatnien', bao: ['bao2', 'bao1'], khau: 'tatnien', tet: 1, hs: [[83.1, 3.4, 1.4, HS({ ao: '#c8322a' })], [83.2, 5.6, -1.5, HS({ ao: '#e8a02a' })], [82.6, 1.7, PI, { ao: '#d8486a', quan: '#26262c' }], [80.3, 4.6, -PI / 2, HS({ tay: 1 })], [86.1, 2.6, PI / 2, HS()]] }); yield
    yield* t.xong({ bong: false })
  },
  don(q) { q.traVat && q.traVat() },
})
