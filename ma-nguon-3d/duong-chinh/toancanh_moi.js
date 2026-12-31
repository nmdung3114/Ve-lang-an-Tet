// Toàn cảnh, phần các khu mở rộng: đường lên trường cấp 2 và chợ, khu đô thị, Cồn Chùa, nghĩa trang Quả Linh, ruộng bắt chuột.
// Mọi vị trí, cỡ, màu mái đọc từ tệp số của từng khu; ở đây chỉ dựng bản khối nhẹ gộp chung và vẽ nền đất.
// Tự thêm: chỗ đặt cửa sổ, ban công, bồn nước, cây vườn sau nhà dọc tuyến 6, đốm hương ở hai khu mộ.
import * as D from './main.js'
import { MOI } from './toancanh_so.js'
import * as DO from './do_thi_so.js'
import * as CON from './con_chua_so.js'
import { O_PHO, vong, CAYS as CAY_DT, LO_TRONG } from './do_thi.js'
import { SO_XA, khungS, A6 } from './c2_bo.js'
import { VUON } from './c2_duong.js'
import { F as SAN2, NEN_SAN, CAY_SAN, BON } from './c2_truong.js'
import { TD } from './qua_linh.js'
import { S_TAP, D_TAP, S_PHO, D_PHO } from './nga_tu.js'
import { NHA as NHA_PM } from './pho_moi_so.js'
import { q as cuoi } from './cuoi_lang_so.js'
const { T, V, PI, pt } = D

// nhà của khu đô thị trong bảng khối (kho 101 tới 104) chỉ là lõi trắng: bỏ, dựng lại ở đây
const BO_KHO = new Set(['101', '102', '103', '104'])
// cảnh đang đứng: khu chi tiết và khối tạm của tuyến 6 cũng bỏ, tránh dựng hai lần
const boQua = o => /^(khu|xa):/.test(o.name)

const F2 = (b, u) => { const p = V(0, 0, 0).applyMatrix4(SAN2(b, u)); return [p.x, p.z] }
const P6 = (s, d) => { const p = pt(A6 + s, d); return [p.x, p.z] }
const daC = P => P.map(p => CON.ra(...p)), o4 = (a, b, c, d) => [[a, c], [b, c], [b, d], [a, d]]
const HALL = SO_XA.filter(q => q[6] === '#8f8a80' && q[8] === 'ngoi') // nhà lồng chợ
const goc4 = ([m, x0, x1, u0, u1]) => o4(x0, x1, u0, u1).map(([x, u]) => { const p = V(x, 0, -u).applyMatrix4(m); return [p.x, p.z] })
// đất chợ: bao quanh các nhà lồng, tính trong khung đường
const CHO_ = (() => { const [p, t] = D.at(A6 + 105), l = HALL.flatMap(goc4).map(([x, z]) => [(x - p.x) * t.x + (z - p.z) * t.z, -(x - p.x) * t.z + (z - p.z) * t.x]), a = l.map(q => q[0]), b = l.map(q => q[1]); return o4(Math.min(...a) - 4, Math.max(...a) + 5, Math.min(...b) - 5, -4).map(([s, d]) => [p.x + t.x * s - t.z * d, p.z + t.z * s + t.x * d]) })()
const DT4 = o4(DO.UW - 8, DO.uKenh(40) + 6, -91, 174).map(p => DO.ra(...p))
const CHUOT = o4(-17, 23, 133, 150).map(p => cuoi(...p))
const kieu = k => { const n = NHA_PM.find(n => n.kieu === k); return pt((n.s0 + n.s1) / 2, n.S * ((n.tr || 8) + 3)) }
const giua = P => V(P.reduce((s, p) => s + p[0], 0) / P.length, 0, P.reduce((s, p) => s + p[1], 0) / P.length), tai = ([x, z]) => V(x, 0, z)

// địa danh: [tên, chỗ, cao nhãn, mức quan trọng, khoảng cách khi bay tới, chỉ hiện khi máy quay gần hơn]
const NOI_MOI = [
  ['Chợ Gạo', giua(CHO_), 9, 8, 165], ['Trường cấp 2', tai(F2(48, -8)), 12, 7.6, 190], ['Khu đô thị', tai(DO.ra(0, -26)), 14, 7.4, 260], ['Hồ khu đô thị', tai(DO.ra(-46, 62)), 5, 6.4, 150, 620],
  ['MTA Building', tai(DO.ra(DO.MTA[0], DO.MTA[1] - 8)), 23, 5.8, 130, 560], ['Laptop NT', tai(DO.ra(DO.NT[0] + 8, DO.NT[1])), 11, 5.5, 120, 460], ['Bida C4', tai(DO.ra(DO.C4[0], DO.C4[1] + 8)), 10, 5.4, 125, 460],
  ['Tạp hoá Trang Đương', pt(S_TAP, D_TAP - 3), 9, 5.6, 110, 400], ['Phở Đăng', pt(S_PHO, D_PHO - 3), 8, 5.5, 110, 330], ['Hoa Hồng Nhung', kieu('karaoke'), 13, 5.3, 115, 460],
  ['Mặt Trời Đỏ', kieu('mattroido'), 10, 5.4, 110, 380], ['Điện thoại Thanh Tùng', kieu('thanhtung'), 14, 5.2, 110, 380], ['Cây xăng', kieu('xang'), 8, 5.6, 125, 520], ['Trạm y tế', kieu('tramyte'), 8, 5.6, 130, 560],
  ['Bờ ruộng bắt chuột', giua(CHUOT), 5, 5.2, 120, 520]
]
const CHO_CON = tai(CON.ra(15, 5))

// ===== nền đất, vẽ bằng mét thế giới; ky: tấm rõ =====
const veNenMoi = (c, ky, { rr, R, ch }) => {
  const da = (P, m) => { c.beginPath(); for (const p of P) c.lineTo(p[0], p[1]); c.closePath(); c.fillStyle = m; c.fill() }, net = (P, w, m) => { c.beginPath(); for (const p of P) c.lineTo(p[0], p[1]); c.lineWidth = w; c.strokeStyle = m; c.stroke() }
  // loang màu trong một đa giác
  const loang = (P, n, M, a, b) => { if (!ky) return; c.save(); c.beginPath(); for (const p of P) c.lineTo(...p); c.clip(); const X = P.map(p => p[0]), Z = P.map(p => p[1]), x0 = Math.min(...X), x1 = Math.max(...X), z0 = Math.min(...Z), z1 = Math.max(...Z); for (let i = 0; i < n; i++) { c.fillStyle = ch(M); c.beginPath(); c.ellipse(rr(x0, x1), rr(z0, z1), rr(a, b), rr(a, b) * .7, R() * 3, 0, 7); c.fill() } c.restore() }
  const CO_ = ['rgba(120,134,66,.5)', 'rgba(98,122,54,.5)', 'rgba(156,142,98,.42)', 'rgba(84,108,48,.45)', 'rgba(168,152,112,.35)'], CAT = ['rgba(206,198,178,.5)', 'rgba(150,140,118,.35)', 'rgba(188,176,150,.45)']
  c.lineJoin = c.lineCap = 'round'
  // khu đô thị: hè, lô đất cỏ, vườn quanh hồ
  da(DT4, '#7c8850'); loang(DT4, 500, CO_, 2, 8)
  for (const o of O_PHO) {
    const N = o.trong.map(p => DO.ra(...p)); da(o.P.map(p => DO.ra(...p)), '#b7b0a1'); da(N, o.ten === 'HO' ? '#7b984a' : '#87934f'); loang(N, o.ten === 'HO' ? 160 : 300, o.ten === 'HO' ? CO_.slice(0, 2) : CO_, 1.5, 6)
    if (o.ten === 'HO') { for (const [d, m, w] of [[3.8, '#cbc4b6', 3.3], [3.8, '#c48b74', 2.7], [.5, '#b5b0a2', 1.1]]) { const l = vong(d).map(p => DO.ra(...p)); net([...l, l[0]], w, m) } da(vong(0).map(p => DO.ra(...p)), '#26392f') }
  }
  if (ky) for (const l of LO_TRONG) for (const [u, v, a, b] of l) { const P = o4(u, u + a, v, v + b).map(p => DO.ra(...p)); da(P, 'rgba(150,140,92,.4)'); net([...P, P[0]], .35, 'rgba(214,206,186,.7)'); loang(P, 30, CO_, 1, 3.4) }
  // đồng đất trần lớn phía đông đường lên trường cấp 2, có vết cày theo chiều đường
  { const n = 12, l = d => Array.from({ length: n + 1 }, (_, i) => P6(28 + (D.LEN6 - 40) * i / n, d)), P = [...l(22), ...l(176).reverse()]; da(P, '#877759'); loang(P, 260, ['rgba(116,100,74,.3)', 'rgba(160,144,112,.28)', 'rgba(120,122,70,.3)', 'rgba(140,122,92,.3)'], 3, 13); if (ky) for (let d = 25; d < 174; d += 3.1) net(l(d), .5, d % 2 > 1 ? 'rgba(88,74,50,.38)' : 'rgba(182,166,132,.3)'); net([...P, P[0]], 2.2, '#6b7a42') }
  // chợ, vườn rau, sân trường cấp 2
  da(CHO_, '#aaa292'); loang(CHO_, 200, CAT, 1, 5)
  const r6 = (a, b, x, y) => o4(a, b, x, y).map(p => P6(...p))
  for (const [a, b, x, y] of VUON) { da(r6(a - 2, b, x - 34, y), '#8a7a56'); loang(r6(a - 2, b, x - 34, y), 200, CO_, 1, 4); let i = 0; for (let e = y - 1; e > x - 30; e -= 2.1, i++) net([P6(a + 1, e), P6(b - 1, e)], 1.25, i % 4 === 3 ? '#776440' : ['#7f9c4c', '#9fae5e', '#68873e'][i % 3]) }
  const s2 = (u0, u1, b0, b1) => [[b0, u0], [b0, u1], [b1, u1], [b1, u0]].map(q => F2(...q))
  da(s2(-54, 45, 6, 112), '#8d8f5e'); for (const [m, u0, u1, b0, b1, , mau] of NEN_SAN) { const P = s2(u0, u1, b0, b1); da(P, m === 'co' ? '#9a9c66' : m === 'dat' ? '#978f66' : '#c2b9a4'); void mau; loang(P, 60, m === 'co' ? CO_ : CAT, 1, 4) }
  { const [x, z] = F2(24, 19); c.beginPath(); c.arc(x, z, 8, 0, 7); c.fillStyle = '#7f9c4c'; c.fill(); c.lineWidth = .9; c.strokeStyle = '#4f7034'; c.stroke() }
  // Cồn Chùa: ba mảnh đất cỏ úa, lối xe và lối đi giữa các lô
  const CD = CON.DAT.map(([a, b, x, y]) => daC(o4(a, b, x, y))); for (const P of CD) net([...P, P[0]], 7, '#66723c'); for (const P of CD) da(P, '#8c8a5a'); for (const P of CD) loang(P, 220, CO_, 1, 5)
  net(daC(CON.LANE), 3.6, '#a39270'); for (const l of CON.NGANG) net(daC(l), 1.5, '#aaa084')
  // ruộng đã gặt cạnh đường ra vành đai: gốc rạ từng hàng, bờ cỏ
  da(CHUOT, '#b39d64'); net([...CHUOT, CHUOT[0]], 1.6, '#6d8040'); if (ky) for (let i = 1; i < 23; i++) net([cuoi(-16, 133 + i * .73), cuoi(22, 133 + i * .73)], .25, i % 2 ? '#c9b67c' : '#94804c')
  // nghĩa trang Quả Linh và vườn rau hai bên lối vào
  const M_ = TD.flat().map(m => m.elements), X = M_.map(e => e[12]), Z = M_.map(e => e[14]); 
  if (M_.length) { const h = bao(TD.flat()); da(h, '#7f9450'); loang(h, 500, CO_, 1, 5) }
}
// hình chữ nhật ôm các ngôi mộ, theo hướng của chính chúng
const bao = l => { const e = l[0].elements, L_ = Math.hypot(e[0], e[2]), cx = e[0] / L_, cz = e[2] / L_; const U = l.map(m => m.elements[12] * cx + m.elements[14] * cz), W = l.map(m => -m.elements[12] * cz + m.elements[14] * cx); return o4(Math.min(...U) - 4, Math.max(...U) + 4, Math.min(...W) - 4, Math.max(...W) + 4).map(([u, w]) => [u * cx - w * cz, u * cz + w * cx]) }

// ===== hình khối =====
// K: đồ nghề của toancanh_dung.js {Thung, khung, tu, hop, mau, dayLong, R, rr, ch, o, toDa, chiem, CAYS, DOI, NHA, SM}. Trả {th: các thùng, den, hat}
function* dungMoi(K) {
  const { Thung, khung, tu, hop, mau, R, rr, ch, o, toDa, chiem, CAYS, DOI, NHA } = K, KINH = mau('#4c5f66'), INOX = mau('#cfd5d8'), TRAN = mau('#8f8b80'), XAM = mau('#a9aeb0'), TOI = mau('#2b2d31'), GO = mau('#6b4a36')
  const nhat = (m, k = .8) => mau(m).map(v => v * k), den = [], hat = [], cay = (l, x, z, s) => CAYS[DOI[l] ? DOI[l][0] : l].push([x, z, s * (DOI[l] ? DOI[l][1] : 1)])
  // hai mái dốc; doc 'x': nóc chạy ngang mặt nhà, 'z': nóc chạy sâu vào trong. m: màu mái, t: màu đầu hồi (bỏ trống nếu hở)
  const mai2 = (X, Z, y, h, e, doc, m, t) => {
    if (doc === 'x') { tu([-X - e, y, Z + e], [X + e, y, Z + e], [X + e, y + h, 0], [-X - e, y + h, 0], m); tu([X + e, y, -Z - e], [-X - e, y, -Z - e], [-X - e, y + h, 0], [X + e, y + h, 0], m, 0, .94); if (t) for (const s of [-1, 1]) tu([s * X, y, s * Z], [s * X, y, -s * Z], [s * X, y + h - .05, 0], [s * X, y + h - .05, 0], t, 0, .95) }
    else { tu([X + e, y, Z + e], [X + e, y, -Z - e], [0, y + h, -Z - e], [0, y + h, Z + e], m); tu([-X - e, y, -Z - e], [-X - e, y, Z + e], [0, y + h, Z + e], [0, y + h, -Z - e], m, 0, .94); if (t) for (const s of [-1, 1]) tu([-s * X, y, s * Z], [s * X, y, s * Z], [0, y + h - .05, s * Z], [0, y + h - .05, s * Z], t, 0, .95) }
  }
  const CUA = { cuon: '#8f969a', xep: '#5f7f6c', go: '#6b4a36', kA: '#5b6e76', kB: '#5b6e76', kC: '#5b6e76' }
  // một căn: q {w, d, tg, H, tuong, mai, mm, cua, dai, bien, san}; a hướng mặt tiền
  const nha = (th, x, z, a, q) => {
    khung(th, x, z, a); const X = q.w / 2, Z = q.d / 2, { tg, H } = q, t = nhat(q.tuong), m = nhat(q.mm, .92), c = (H - .2) / tg, k = q.dai || 1, b = q.w / k, bang = q.mai === 'bang'
    hop(-X, X, 0, H, -Z, Z, t, bang ? m : q.mai === 'ton' ? TRAN : null)
    for (let i = 0; i < k; i++) {
      const u = -X + b * (i + .5), sang = /^k/.test(q.cua || '') ? .44 : R() < .4 ? rr(.3, .5) : 0; tu([u - b * .4, .05, Z + .05], [u + b * .4, .05, Z + .05], [u + b * .4, 2.6, Z + .05], [u - b * .4, 2.6, Z + .05], mau(CUA[q.cua] || '#7b5b44'), sang)
      for (let f = 1; f < tg; f++) {
        const y = .1 + f * c, n = Math.max(1, Math.round(b / 2.9)); for (let j = 0; j < n; j++) { const v = u - b / 2 + b * (j + .5) / n; tu([v - .62, y + .5, Z + .05], [v + .62, y + .5, Z + .05], [v + .62, y + 2.2, Z + .05], [v - .62, y + 2.2, Z + .05], j % 2 ? GO : KINH, R() < .4 ? rr(.3, .5) : 0) }
        if ((f + i) % 2 || k === 1) { tu([u - b * .47, y, Z + 1.05], [u + b * .47, y, Z + 1.05], [u + b * .47, y, Z], [u - b * .47, y, Z], t, 0, .9); tu([u - b * .47, y - .1, Z + 1.05], [u + b * .47, y - .1, Z + 1.05], [u + b * .47, y + .8, Z + 1.05], [u - b * .47, y + .8, Z + 1.05], t, 0, 1.08) }
      }
    }
    for (let f = 0; f < tg; f++) for (const s of [-1, 1]) if (R() < .7) { const v = rr(-Z * .6, Z * .6), y = f * c + 1; tu([s * (X + .05), y, v + s * .6], [s * (X + .05), y, v - s * .6], [s * (X + .05), y + 1.3, v - s * .6], [s * (X + .05), y + 1.3, v + s * .6], KINH, R() < .3 ? .4 : 0) }
    if (q.bien) tu([-X * .92, 2.85, Z + .2], [X * .92, 2.85, Z + .2], [X * .92, 3.75, Z + .2], [-X * .92, 3.75, Z + .2], nhat(q.bien, .9), .8)
    if (bang) { for (const [p, r] of [[[-X, Z], [X, Z]], [[X, Z], [X, -Z]], [[X, -Z], [-X, -Z]], [[-X, -Z], [-X, Z]]]) tu([p[0], H, p[1]], [r[0], H, r[1]], [r[0], H + .7, r[1]], [p[0], H + .7, p[1]], t, 0, .95); if (q.d > 8 && R() < .7) hop(-X * .1, X, H, H + 2.3, -Z, -Z + 3.6, t, TRAN); if (R() < .7) hop(-X * .8, -X * .8 + 1.3, H + .5, H + 1.6, -Z + 1, -Z + 2.2, INOX) }
    else if (q.mai === 'ton') { const n = Math.min(X, Z), l = X > Z ? 'x' : 'z'; mai2(X, Z, H + .75, .35 + n * .16, .3, l, m); if (R() < .3) hop(X * .3, X * .3 + 1.2, H + 1.2, H + 2.6, -Z + 1, -Z + 2.1, INOX) }
    else if (q.mai === 'thai') { const e = .7, h = Math.min(X, Z) * .62, d = X > Z, A = d ? [-(X - Z) - .01, H + h, 0] : [0, H + h, Z - X + .01], B = d ? [X - Z + .01, H + h, 0] : [0, H + h, -(Z - X) - .01], p = [-X - e, H - .15, Z + e], r = [X + e, H - .15, Z + e], s = [X + e, H - .15, -Z - e], v = [-X - e, H - .15, -Z - e]; if (d) { tu(p, r, B, A, m); tu(s, v, A, B, m, 0, .94); tu(r, s, B, B, m, 0, 1.05); tu(v, p, A, A, m, 0, .98) } else { tu(p, r, A, A, m); tu(s, v, B, B, m, 0, .94); tu(r, s, B, A, m, 0, 1.05); tu(v, p, A, B, m, 0, .98) } }
    else mai2(X, Z, H - .1, q.noc || (q.mai === 'hoi' ? X * .5 : Z * .5), .45, q.mai === 'hoi' ? 'z' : 'x', m, t)
    chiem(x, z, a, q.w, q.d); if (q.san !== null) NHA.push({ x, z, a, w: q.w, d: q.d, tg, p: [x * .9 + 750, z * .9 + 500], san: q.san || ch(['#a9a08c', '#b3a994', '#9c9484']), sau: 2.6 })
  }
  // ---- đường lên trường cấp 2 và chợ: từng khối đã khai cho cảnh đi bộ
  const C2 = new Thung(9000)
  for (const [mt, x0, x1, u0, u1, h, c, m, k, noc] of SO_XA) {
    const p = V((x0 + x1) / 2, 0, -(u0 + u1) / 2).applyMatrix4(mt), e = mt.elements, a = Math.atan2(e[0], e[2]), w = u1 - u0, d = x1 - x0
    if (HALL.some(q => q[0] === mt)) { K.dayLong(C2, p.x, p.z, a, w, d, mau(m), noc); chiem(p.x, p.z, a, w, d); hat.push([p.x, p.z, 17, .3, '255,190,115']); continue }
    if (h < 2.2 || d < 1.2) { khung(C2, p.x, p.z, a); hop(-w / 2, w / 2, 0, h, -d / 2, d / 2, nhat(c), nhat(m)); continue }
    if (h < 2.7) { khung(C2, p.x, p.z, a); tu([-w / 2, h, d / 2], [w / 2, h, d / 2], [w / 2, h + .25, -d / 2], [-w / 2, h + .25, -d / 2], nhat(m, .75)); const n = Math.round(w / 4.5); for (let i = 0; i <= n; i++) for (const s of [-1, 1]) { const u = -w / 2 + .1 + (w - .2) * i / n; tu([u - .08, 0, s * d * .45], [u + .08, 0, s * d * .45], [u + .08, h, s * d * .45], [u - .08, h, s * d * .45], XAM) } chiem(p.x, p.z, a, w, d); continue }
    nha(C2, p.x, p.z, a, { w, d, H: h, tg: Math.max(1, Math.round((h - .2) / 3.5)), tuong: c, mm: m, mai: k, noc: k === 'bang' ? 0 : noc, dai: Math.max(1, Math.round(w / 7)), cua: R() < .3 ? 'kA' : R() < .6 ? 'cuon' : 'xep', san: w > 30 ? null : 0, bien: w < 12 && R() < .3 ? ch(['#b5402f', '#2f5fa0', '#c98a3a', '#2f7a5a']) : 0 })
  }
  yield
  const cho4 = CHO_, tam = giua(CHO_)
  { // hàng quán dưới bạt trong sân chợ
    const B = ['#3f6fa8', '#b5402f', '#c98a3a', '#5a8f6a', '#c9c4b4'].map(mau), [p, r, , s] = cho4, g = Math.atan2(r[0] - p[0], r[1] - p[1]); for (let i = 0; i < 150; i++) { const a = R(), b = R(), x = p[0] + (r[0] - p[0]) * a + (s[0] - p[0]) * b, z = p[1] + (r[1] - p[1]) * a + (s[1] - p[1]) * b; if (o(x, z) || o(x + 2, z) || o(x - 2, z) || o(x, z + 2) || o(x, z - 2)) continue; khung(C2, x, z, g); const w = rr(1.2, 1.8), d = rr(.9, 1.4), m = ch(B); tu([-w, 2.2, d], [w, 2.2, d], [w, 2.6, -d], [-w, 2.6, -d], m); hop(-w * .8, w * .8, 0, .8, -d * .6, d * .6, mau('#8a7a5c'), ch(B)); chiem(x, z, g, 2 * w, 2 * d) } }
  toDa(cho4, 2); void tam
  toDa(o4(-54, 45, 6, 112).map(([u, b]) => F2(b, u)), 4); for (const [a, b, x, y] of VUON) toDa(o4(a - 2, b, x - 34, y).map(p => P6(...p)), 4)
  // cây: sân trường, hai hàng cau vua dọc lối, vườn sau dãy nhà
  BON.forEach(([b, u], i) => cay(['bang', 'phuong', 'xoai'][i % 3], ...F2(b, u), .85)); for (const [b, u, l, s] of CAY_SAN) cay(l, ...F2(b, u), s)
  { const [, u0, u1, b0, b1] = NEN_SAN[1]; for (let i = 0; i < 9; i++) for (const u of [u0 - 1, u1 + 1]) CAYS.cau.push([...F2(b0 + 3.4 + i * (b1 - b0 - 6) / 8, u), .92]) }
  for (let s = 30; s < D.LEN6 - 4; s += 5) for (const e of [-1, 1]) for (const d of [rr(13, 19), rr(20, 28)]) { const [x, z] = P6(s + rr(-2, 2), e * d); if (o(x, z) || o(x + 2, z) || o(x, z + 2) || o(x - 2, z) || o(x, z - 2) || R() < .35) continue; cay(ch(['xoai', 'nho', 'chuoi', 'cau', 'lon']), x, z, rr(.65, 1)) }
  // đèn đường tuyến 6, cổng và sân trường, đèn chợ
  for (let s = 33, i = 0; s < D.LEN6; s += 35, i++) { const [x, z] = P6(s, i % 5 === 4 ? 2.4 : 2); den.push([x, 6.9, z, '#ffd9a0', 3]); hat.push([x, z, 20, .55, '255,190,110']) }
  for (const [b, u, r] of [[9, 0, 16], [56, -6, 26], [62, 22, 20], [60, -34, 22]]) { const [x, z] = F2(b, u); den.push([x, 6, z, '#ffe2b4', 2.6]); hat.push([x, z, r, .36, '255,205,140']) }
  yield

  // ---- khu đô thị
  const DT_ = new Thung(16000), dat = (q, w, d) => { const [f, g] = DO.HUONG[q[2]], [x, z] = DO.ra(q[0] - f * d / 2, q[1] - g * d / 2), [a, b] = DO.ra(q[0], q[1]); return [x, z, Math.atan2(a - x, b - z)] }
  for (const [u, v, bu, bv, h, tg, mai, mm, e] of DO.NHA) {
    const ng = h === 'E' || h === 'W', w = ng ? bv : bu, d = ng ? bu : bv, q = [h === 'E' ? u + bu : h === 'W' ? u : u + bu / 2, h === 'S' ? v + bv : h === 'N' ? v : v + bv / 2, h]
    nha(DT_, ...dat(q, w, d), { w: w - .15, d: d - .15, tg, H: 3.5 + (tg - 1) * 3.3, tuong: e.mau || '#efeae0', mai, mm, cua: e.cua, dai: e.dai, bien: e.bien ? DO.BIEN[e.bien][1] : 0 })
  }
  yield
  { // MTA Building: khối kính cao, trụ hai bên, trán cong, nhà phụ mái đỏ
    const [, , , w, d] = DO.MTA, [x, z, a] = dat(DO.MTA, w, d), H = 19.5, X = w / 2, Z = d / 2, t = nhat('#c9c9c6', .82), k = mau('#4a7389'); khung(DT_, x, z, a)
    hop(-X, X, 0, H, -Z, Z, t, mau('#8f8b80')); for (const s of [-1, 1]) hop(Math.min(s * 7.3, s * X), Math.max(s * 7.3, s * X), 0, 18.6, Z, Z + .6, t)
    for (let i = 0; i < 7; i++) for (let j = 0; j < 5; j++) { const u = -7.2 + i * 2.06, y = 5.5 + j * 2.62; tu([u, y, Z + .1], [u + 1.96, y, Z + .1], [u + 1.96, y + 2.5, Z + .1], [u, y + 2.5, Z + .1], k, R() < .4 ? rr(.2, .45) : 0, rr(.85, 1.15)) }
    tu([-7.3, 0, Z + .1], [7.3, 0, Z + .1], [7.3, 4, Z + .1], [-7.3, 4, Z + .1], TOI, .3); tu([-7.6, 4.2, Z + 2.1], [7.6, 4.2, Z + 2.1], [7.6, 4.7, Z], [-7.6, 4.7, Z], mau('#6d7177')); tu([-3, 4.85, Z + .7], [3, 4.85, Z + .7], [3, 5.4, Z + .7], [-3, 5.4, Z + .7], mau('#e8ecef'), .8)
    for (let i = 0; i < 6; i++) { const f = e => 20.6 + 1.35 * (1 - (e / X) ** 2), p = -X + i * w / 6, r = p + w / 6; tu([p, H, Z + .3], [r, H, Z + .3], [r, f(r), Z + .3], [p, f(p), Z + .3], t, 0, 1.06) }
    for (const s of [-1, 1]) for (let i = 0; i < 4; i++) for (let j = 0; j < 5; j++) { const v = -Z + 3 + i * 3.6, y = 5.9 + j * 2.7; tu([s * (X + .06), y, v + s * .7], [s * (X + .06), y, v - s * .7], [s * (X + .06), y + 1.5, v - s * .7], [s * (X + .06), y + 1.5, v + s * .7], KINH, R() < .3 ? .4 : 0) }
    hop(-X - 17.6, -X - .6, 0, 3.4, -2, Z + 2, mau('#33363d')); hop(-X - 17.4, -X - 5, 3.4, 6.5, -2, Z + 1.6, nhat('#e2dcc8'), null); khung(DT_, x - Math.cos(a) * (X + 11.2) + Math.sin(a) * 4.2, z + Math.sin(a) * (X + 11.2) + Math.cos(a) * 4.2, a); mai2(6.4, 6.4, 6.6, 1.3, .4, 'x', nhat('#b0453a')); chiem(x, z, a, w, d)
    den.push([x + Math.sin(a) * (Z + 3), 4.6, z + Math.cos(a) * (Z + 3), '#e8f2ff', 3]); hat.push([x + Math.sin(a) * (Z + 4), z + Math.cos(a) * (Z + 4), 18, .5, '225,232,255'])
  }
  { // Laptop NT và bida C4: nhà ống mặt kính sáng đèn; nhà hai tầng, dưới để xe
    const n = DO.NT; nha(DT_, ...dat(n, n[3], n[4]), { w: n[3], d: n[4], tg: 2, H: 9.1, tuong: '#ecebe6', mai: 'bang', mm: '#8f949c', cua: 'kA', bien: '#2f6fc0' })
    const c = DO.C4, [x, z, a] = dat(c, c[3], c[4]), X = c[3] / 2, Z = c[4] / 2, t = nhat('#e9e3d4'); khung(DT_, x, z, a); hop(-X, X, 0, 7.4, -Z, Z, t, null); mai2(X, Z, 7.5, 1.7, .4, 'z', mau('#8d949d'), t)
    tu([-X + .6, .05, Z + .06], [X - .6, .05, Z + .06], [X - .6, 3.4, Z + .06], [-X + .6, 3.4, Z + .06], TOI, .24); for (let i = 0; i < 5; i++) { const u = -X + 1.2 + i * (c[3] - 2.4) / 5; tu([u, 4.3, Z + .06], [u + 2.6, 4.3, Z + .06], [u + 2.6, 6.7, Z + .06], [u, 6.7, Z + .06], KINH, .46) } tu([-3.4, 3.5, Z + .5], [3.4, 3.5, Z + .5], [3.4, 4.3, Z + .5], [-3.4, 4.3, Z + .5], mau('#2f9a5a'), .8); chiem(x, z, a, c[3], c[4])
    for (const q of [n, c]) { const [f, g] = DO.HUONG[q[2]], [e, h] = DO.ra(q[0] + f * 3, q[1] + g * 3); hat.push([e, h, 14, .5, '215,232,255']) }
  }
  { // dải phân cách trồng cỏ giữa đại lộ
    const L = [-112, DO.VN, DO.VM, DO.VL, DO.VS, 172], g = DO.GIUA, m = mau('#7ba04e'), v = mau('#c4beb2'), Q = new Float32Array(12), tam4 = (P, y, c) => { P.forEach(([a, b], i) => { const [x, z] = DO.ra(a, b); Q.set([x, y, z], i * 3) }); DT_.them(Q, 0, 6, 3, ...c, 0); DT_.them(Q, 0, 9, 6, ...c, 0) }
    for (let i = 0; i < 5; i++) { const a = L[i] + (i ? 7.35 : 4), b = L[i + 1] - (i < 4 ? 7.35 : 0); tam4(o4(-g, g, a, b), .14, v); tam4(o4(-g + .25, g - .25, a + .25, b - .25), .2, m); for (const s of [-1, 1]) for (let e = a; e < b; e += 6) tam4(o4(s * 4.9 - .1, s * 4.9 + .1, e, e + 2.6), .05, v) }
  }
  toDa(DT4, 4); for (const l of CAY_DT) for (const [k, x, z, s] of l) cay(k, x, z, s)
  yield

  // ---- Cồn Chùa: đủ từng ngôi, từng lô theo bảng số
  const CC = new Thung(16000), DA = { 0: '#a9bcc4', 1: '#e6eae6', 2: '#b5604a', 4: '#b7b2a4', 5: '#8a6258', 9: '#dbe6e2', 12: '#dcc07c' }, MOI = mau('#a8432f'), CO_ = mau('#76904a'), a0 = -PI * .75
  let dem = 0
  for (const n of CON.MO) {
    const [x, z] = CON.ra(n.x, n.z), [w0, d0] = CON.KIEU[n.k], w = w0 * n.s * .92, d = d0 * n.s * .92, y = CON.GY + n.y, m = mau(n.mau), k = mau(DA[n.o] || '#d0ccc0').map((v, i) => v * (.35 + .65 * m[i]) * .82)
    khung(CC, x, z, a0 + n.r)
    if (n.k === 4) { hop(-w, w, 0, y + .25, -d, d, CO_); hop(-w * .6, w * .6, y + .25, y + .55, -d * .6, d * .6, CO_) }
    else if (n.k === 5) { hop(-w, w, 0, y + 1.5, -d, d, k, null); mai2(w, d, y + 1.45, .5, .25, 'x', MOI, k); hop(-w * .5, w * .5, y + 1.8, y + 2.3, -d * .4, d * .4, k, null); mai2(w * .5, d * .4, y + 2.3, .4, .2, 'x', MOI, k) }
    else if (n.k === 6) { hop(-w, w, 0, y + 1.9, -d, d, k, null); tu([-w - .3, y + 1.85, d + .3], [w + .3, y + 1.85, d + .3], [0, y + 3, 0], [0, y + 3, 0], MOI); tu([w + .3, y + 1.85, d + .3], [w + .3, y + 1.85, -d - .3], [0, y + 3, 0], [0, y + 3, 0], MOI, 0, .93); tu([w + .3, y + 1.85, -d - .3], [-w - .3, y + 1.85, -d - .3], [0, y + 3, 0], [0, y + 3, 0], MOI, 0, .9); tu([-w - .3, y + 1.85, -d - .3], [-w - .3, y + 1.85, d + .3], [0, y + 3, 0], [0, y + 3, 0], MOI, 0, 1.05) }
    else { hop(-w, w, 0, y + .55, -d, d, k); hop(-w * .8, w * .8, y + .55, y + 1.15, -d, -d + .22, k); if (n.k === 2) mai2(w * .95, d * .95, y + 1.55, .42, .1, 'x', MOI) }
    if (n.le && dem++ % 7 === 0) den.push([x, y + .7, z, '#ff7a3a', 1.7])
    if (dem % 60 === 59) yield
  }
  for (const l of CON.LO) {
    const Q = new Float32Array(12), t = mau(l.tuong).map(v => v * .85), y1 = CON.GY + l.y, cao = y1 + l.cao, dat4 = (P, m) => { P.forEach(([a, b, y], i) => { const [x, z] = CON.ra(a, b); Q.set([x, y, z], i * 3) }); CC.them(Q, 0, 3, 6, ...m, 0); CC.them(Q, 0, 6, 9, ...m, 0) }
    dat4([[l.x0, l.z0, y1], [l.x0, l.z1, y1], [l.x1, l.z1, y1], [l.x1, l.z0, y1]], mau(l.san)); const g = (l.x0 + l.x1) / 2, c = l.cua / 2
    for (const [a, b, e, f] of [[l.x0, l.z0, l.x1, l.z0], [l.x0, l.z0, l.x0, l.z1], [l.x1, l.z0, l.x1, l.z1], [l.x0, l.z1, g - c, l.z1], [g + c, l.z1, l.x1, l.z1]]) { const dx = a === e ? .12 : 0, dz = b === f ? .12 : 0; dat4([[a, b, 0], [e, f, 0], [e, f, cao], [a, b, cao]], t); dat4([[a - dx, b - dz, cao], [e - dx, f - dz, cao], [e + dx, f + dz, cao], [a + dx, b + dz, cao]], t) }
  }
  for (const [k, x, z, s] of CON.CAY_) { const [a, b] = CON.ra(x, z); k === 'tung' ? CAYS.tron.push([a, b, s * .55]) : cay(k, a, b, s) }
  { const [x, z] = CON.ra(0, -10); khung(CC, x, z, a0); hop(-2.9, 2.9, 0, 2.9, -1.2, 1.2, nhat('#e6d9b0'), null); mai2(2.9, 1.2, 2.9, 1.1, .5, 'x', MOI, nhat('#e6d9b0')) } // lăng thờ giữa khu mộ nhà
  for (const D_ of CON.DAT) toDa(daC(o4(...D_)), 4)
  yield

  // ---- nghĩa trang Quả Linh: thân mộ thấp cho từng ngôi (mái, tường, cổng lấy từ khối nhẹ của cảnh)
  const QL = new Thung(14000), MQ = ['#d9d4c6', '#4a4d52', '#c7a294', '#7f9a4f'].map(m => nhat(m, .85)), E = new T.Vector3(), Q8 = new Float32Array(24); let i8 = 0
  TD.forEach((l, k) => { for (const m of l) {
    const h = k === 3 ? .5 : .62, X = k === 3 ? .95 : 1.05, Z = k === 3 ? .6 : .56; [[-X, 0, -Z], [X, 0, -Z], [X, 0, Z], [-X, 0, Z], [-X, h, -Z], [X, h, -Z], [X, h, Z], [-X, h, Z]].forEach((p, i) => E.set(...p).applyMatrix4(m).toArray(Q8, i * 3))
    for (const [a, b, c, d] of [[4, 7, 6, 5], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]]) { QL.them(Q8, a * 3, b * 3, c * 3, ...MQ[k], 0); QL.them(Q8, a * 3, c * 3, d * 3, ...MQ[k], 0) }
    if (i8++ % 23 === 0) den.push([m.elements[12], .8, m.elements[14], '#ff7a3a', 1.7])
  } })
  // hai đống rơm bên ruộng đã gặt
  for (const [a, b] of [[5.6, 135.6], [7.3, 136.4]]) { const [x, z] = cuoi(a, b); khung(CC, x, z, a); hop(-1.1, 1.1, 0, .9, -1.1, 1.1, mau('#c9ab5c'), null); mai2(1.1, 1.1, .9, 1, .1, 'x', mau('#d3b869'), mau('#c9ab5c')) }
  yield
  return { th: [C2, DT_, CC, QL], den, hat }
}
// toancanh*.js đọc qua MOI để tệp này nạp sau cùng, không đổi thứ tự dựng của các khu
Object.assign(MOI, { BO_KHO, boQua, NOI_MOI, CHO_CON, veNenMoi, dungMoi })
