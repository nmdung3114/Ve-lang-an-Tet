// Trường THPT Nguyễn Đức Thuận (đường Chợ Gạo, bên phải theo chiều vào làng), dựng lại 31/12/2026.
// Mặt bằng đo trên ảnh vệ tinh phóng 19, 20 và bản đồ: cổng, nhà xe tôn xanh sát hàng rào, dãy ba tầng quay lưng ra đường,
// dãy chính dài 77 m có hiên đón, dãy sau, nhà đa năng, nhà để xe mái đỏ dài dọc tường giáp ruộng, hàng cau vua. Mặt ngoài theo ảnh chụp từ đường.
// Đoán: mặt quay vào sân (không có ảnh), số ô cửa, màu cửa. Tự thêm: toàn bộ bên trong, đồ Tết, bệ đá tròn, trống.
// Khung trường: x là chiều sâu từ cổng vào (về tây nam), z sang phải khi nhìn từ cổng vào; gốc ở giữa cổng.
import * as T from 'three'
import * as D from './main.js'
import { dangKy } from './khu_vuc.js'
import { DI_XA, VIEC, NOI_THEM } from './dang_ky.js'
import { taoSo, NHE } from './bo_dung_cho.js'
import { gBachTan } from './truong_hoc.js'
import { O, Xay, LoiDi, dayNha, matNha, muonVan, traVan, nhanRa, uDemT } from './nha_truong.js'
import { GomDo, mt, lopTrungHoc, phongTin, thuVien, phongDoan, trongTruong, dui, tiengTrong } from './lop_hoc.js'
const { V, K, box, add, ins, TM, tam, limb, sc, M, pt, at } = D, PI = Math.PI
const { r, rg, ch } = taoSo(9137)
const GX = -290.4, GZ = -511, U = [-.563, .8264]
export const S3 = new T.Matrix4().makeBasis(V(U[0], 0, U[1]), V(0, 1, 0), V(-U[1], 0, U[0])).setPosition(GX, 0, GZ)
export const diem3 = (x, z, y = 0) => V(x, y, z).applyMatrix4(S3)
const cur = () => D.L.cur
const KEM = '#e0c492', VANG = '#e4c684', VCU = '#d3bb88', NGOI = '#b4543c', NGOI_CU = '#7c4a3e', CUA = '#3f7f94'
// chiều sâu (âm) của mép đường tại z cho trước
const mepDuong = (z, d = 4.4) => { const [p, t] = at(1144), f = x => { const q = diem3(x, z); return -(q.x - p.x) * t.z + (q.z - p.z) * t.x }, a = f(0), b = f(-10); return -10 * (a - d) / (a - b) }

// ===== nhà cửa trong trường: [khung, ô dọc, rộng ô, phòng sâu, hiên, cao tầng, số tầng, nền] =====
const NHA = {
  truoc: { m: matNha(1, 0, 32.8, 46.2), n: 8, bw: 3.86, sau: 6.9, hl: 2.1, h: 3.6, tang: 3, y0: .35, tuong: VCU, cot: '#d9c596', cua: CUA, chan: '#b08e58', mai: 'don', mauMai: '#a2503e', cMai: 2.2, cuLung: true, soLung: 2, vom: true, chuong: [5.5, 15.4, 25.4], thang: [7], len: 1 },
  chinh: { m: matNha(0, -1, 118, 46.4), n: 20, bw: 3.85, sau: 6.9, hl: 2.2, h: 3.6, tang: 3, y0: .45, tuong: VANG, cot: '#efdcae', cua: CUA, mai: 'don', mauMai: NGOI, cMai: 2.3, cuLung: true, vom: true, thang: [5, 13], nho: [5, 13], daNho: 1.5, len: 2 },
  sau: { m: matNha(-1, 0, 129, 16), n: 8, bw: 4.1, sau: 6.6, hl: 2, h: 3.6, tang: 3, y0: .35, tuong: VCU, cot: '#d9c596', cua: CUA, mai: 'don', mauMai: NGOI_CU, cMai: 2.1, cuLung: true, vom: true, thang: [7], len: 1 },
  haiTang: { m: matNha(0, -1, 7, 42.5), n: 4, bw: 3.5, sau: 9.3, hl: 2, h: 3.4, tang: 2, y0: .3, tuong: '#e6c98c', cot: '#eedcb4', cua: '#7a5236', mai: 'bang', san: '#e8d8b4', duMai: 1, len: 1 }
}
const MO = [{ t: 0, i: 14, ten: 4, trong: phongDoan, mau: '#f3e6cc', chan: '#c98a6a' }, { t: 0, i: 11, ten: 3, trong: thuVien, mau: '#f1ecd6', chan: '#8fae92' }, { t: 1, i: 14, ten: 0, trong: k => lopTrungHoc(k, { up: true }) }, { t: 1, i: 11, ten: 1, trong: k => lopTrungHoc(k, { b: 1 }), chan: '#8aa6bb' }, { t: 1, i: 16, ten: 2, trong: phongTin, mau: '#eef0ee', chan: '#9ab0c0' }]
NHA.chinh.mo = MO

// ===== phần thường trực: mặt đất, tường rào, cây, vỏ nhà nhìn từ xa =====
const L3 = new LoiDi(S3, [-4, -17, 168, 57])
const mat3 = (k, P, c, y) => { const g = new T.BufferGeometry(), p = []; for (let i = 1; i + 1 < P.length; i++) for (const q of [P[0], P[i], P[i + 1]]) p.push(q[0], q[2] ?? y, q[1]); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); add(k, g, c) }
// vỉa gờ thấp dọc theo một dãy điểm
const vien = (P, c = '#a9a398') => { for (let i = 0; i + 1 < P.length; i++) { const [a, b] = [P[i], P[i + 1]], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz), n = [-dz / l * .09, dx / l * .09], p = []; const q = (A, B, C, E) => p.push(...A, ...B, ...C, ...A, ...C, ...E), f = (s, o, y) => [s[0] + n[0] * o, y, s[1] + n[1] * o]; q(f(a, -1, 0), f(b, -1, 0), f(b, -1, .17), f(a, -1, .17)); q(f(a, 1, 0), f(b, 1, 0), f(b, 1, .17), f(a, 1, .17)); q(f(a, -1, .17), f(b, -1, .17), f(b, 1, .17), f(a, 1, .17)); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); add('cu', g, c) } }
// bãi cỏ giữa hàng rào và mép đường; e(t): mép phía cổng uốn cong ra đường
const baiCo = (e, z1, n) => { const G = [], m = 6; for (let j = 0; j <= m; j++) { const t = j / m, h = []; for (let i = 0; i <= n; i++) { const z = e(t) + (z1 - e(t)) * i / n; h.push([-2.3 + (mepDuong(z, 5.1) + 2.3) * t, z]) } G.push(h) } for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) mat3('co', [G[j][i], G[j][i + 1], G[j + 1][i + 1], G[j + 1][i]], j > 4 ? '#b9b27c' : '#93a45f', .1); vien(G.map(h => h[0])); vien(G[m]); return G }
const cayGoc = (k, x, z, s) => ins('cay_' + k, TM(V(x, 0, z), r() * 7, [s, s * rg(.92, 1.08), s]).premultiply(cur()))
const mai4 = (k, x0, x1, z0, z1, y, h, c) => { const d = x1 - x0 >= z1 - z0, u = Math.min(x1 - x0, z1 - z0) / 2, A = d ? [x0 + u, (z0 + z1) / 2, y + h] : [(x0 + x1) / 2, z0 + u, y + h], B = d ? [x1 - u, (z0 + z1) / 2, y + h] : [(x0 + x1) / 2, z1 - u, y + h], a = [x0, z0, y], b = [x1, z0, y], e = [x1, z1, y], f = [x0, z1, y]; if (d) { mat3(k, [a, b, B, A], c); mat3(k, [e, f, A, B], c); mat3(k, [b, e, B], c); mat3(k, [f, a, A], c) } else { mat3(k, [b, e, B, A], c); mat3(k, [f, a, A, B], c); mat3(k, [a, b, A], c); mat3(k, [e, f, B], c) } }

D.giuR(() => {
  K(S3, 19, () => {
    mat3('via', [[-1.8, -15.6], [-1.8, 55.4], [166, 55.4], [166, -15.6]], '#c9c0ac', .02)
    mat3('gach', [[37, 1.4], [37, 44.4], [126.6, 44.4], [126.6, 1.4]], '#dccaa6', .035)
    mat3('nhua', [[-1.9, -4.8], [-1.9, 1.2], [128, 1.2], [128, -4.8]], '#dcdcda', .045)
    mat3('nhua', [[-1.9, 1.2], [-1.9, 6.6], [12, 1.2]], '#dcdcda', .043)
    // lối vào loe ra đường
    { const E = t => 7.2 + 6.5 * t * t, m = 6; for (let j = 0; j < m; j++) { const q = [j / m, (j + 1) / m].map(t => { const a = -E(t), b = E(t); return [[-2.3 + (mepDuong(a, 3.5) + 2.3) * t, a], [-2.3 + (mepDuong(b, 3.5) + 2.3) * t, b]] }); mat3('nhua', [q[0][0], q[0][1], q[1][1], q[1][0]], '#e2e2e0', .03) } mat3('nhua', [[-1.8, -7.2], [-1.8, 7.2], [-2.4, 7.2], [-2.4, -7.2]], '#dcdcda', .04)
      const G = baiCo(E, 37, 8), H = baiCo(t => -E(t), -17.4, 3); for (const [h, n] of [[G, NHE ? 260 : 520], [H, NHE ? 90 : 180]]) for (let i = 0; i < n; i++) { const a = r() * 5.6 | 0, b = r() * (h[0].length - 1) | 0, u = r(), v = r(), A = h[a][b], B = h[a][b + 1], C = h[a + 1][b], x = A[0] + (B[0] - A[0]) * u + (C[0] - A[0]) * v, z = A[1] + (B[1] - A[1]) * u + (C[1] - A[1]) * v; ins('ma', TM(V(x, .09, z), r() * 6, rg(.35, .8)).premultiply(cur())) } }
    // tường xi măng cũ giáp ruộng, tường sau
    box('cu', 145, 1.95, .2, 70.8, .97, -15.7, '#aaa292'); for (let x = -1.4; x < 144; x += 3.7) { box('cu', .3, 2.2, .3, x, 1.1, -15.7, '#a29a88'); box('cu', .42, .1, .42, x, 2.25, -15.7, '#8f887a') }
    box('cu', .2, 1.9, 71, 166.2, .95, 20, '#b3a98f'); box('cu', 24, 1.9, .2, 154.4, .95, -15.7, '#b3a98f'); box('cu', 158, 1.9, .2, 87.4, .95, 55.6, '#b3a98f'); box('cu', .2, 1.9, 3.4, 8.3, .95, 53.8, '#b3a98f')
    // bồn cây viền gạch dọc lối, hàng cây cảnh ngang sân
    for (const [x0, x1, z0, z1] of [[57, 76, 2, 5.6], [83, 102, 2, 5.6], [110, 117, 3, 5.4], [71.6, 73.6, 9.4, 27.4], [87.8, 89.8, 9.6, 26.4]]) { box('cu', x1 - x0, .24, z1 - z0, (x0 + x1) / 2, .12, (z0 + z1) / 2, '#b9795e'); box('co', x1 - x0 - .24, .3, z1 - z0 - .24, (x0 + x1) / 2, .16, (z0 + z1) / 2, '#6f8a48') }
    // cau vua hai bên lối vào
    for (let i = 0; i < 10; i++) ins('cau', TM(V(25.7 + i * 9.1, 0, -6.1), r() * 6, [1.75, rg(1.18, 1.3), 1.75]).premultiply(cur())); for (const x of [34, 44, 53, 62, 71, 86, 96]) ins('cau', TM(V(x, 0, x > 56 ? 3.8 : 3.4), r() * 6, [1.6, rg(.8, 1.05), 1.6]).premultiply(cur()))
    for (const [k, x, z, s] of [['lon', 45, 33, 1.25], ['xoai', 44, 12.4, 1.15], ['xoai', 60, 27, 1.1], ['xoai', 58.6, 12.6, 1], ['lon', 116.5, 34.4, 1.3], ['xoai', 103, 28, 1], ['xoai', 102, 20.4, 1], ['xoai', 103.4, 11.4, 1], ['nho', 116.6, 12.8, 1.4], ['lon', 18.4, 19.2, 1.05], ['lon', 19, 11.4, .85], ['phuong', 8.6, 10.6, .62], ['nho', 7, 20, 1.3], ['nho', 9.6, 30, 1.3], ['lon', .6, -12.4, 1], ['xoai', 142, 1, 1.2], ['xoai', 151, -4, 1.3], ['lon', 160, -8, 1.1], ['xoai', 22, 50, .9]]) cayGoc(k, x, z, s)
    for (const [x, z] of [[14.5, 6.1], [31, 5], [57, 36], [100, 35.5], [120, 8]]) D.ghe && ins('cay_bui', TM(V(x, 0, z), r() * 6, .9).premultiply(cur()))
    D.quat(-3.2, 4.4, 1.35); D.quat(-3.2, -4.4, 1.35); D.dao(-3.6, 8.6, 1.3)
    // mấy bạn học cũ hẹn nhau về trường chụp ảnh
    D.nguoi(-7.6, -1.6, 1.3, { ao: '#a83a4a', quan: '#26324a', dai: 1 }); D.nguoi(-7.2, -2.6, 1.7, { ao: '#e8e4da', quan: '#1f2b48' }); D.nguoi(-9.8, -2.2, -1.5, { ao: '#3f6a8a', quan: '#23262e' })
    for (const [z, a] of [[13, 1.6], [14.2, 1.5], [15.5, 1.62], [19, 1.56]]) ins('xedung', Object.assign(TM(V(2.2, 0, z), a).premultiply(cur()), { mau: new T.Color(ch(['#b3242a', '#23262b', '#2c4a86', '#d8d8d4'])) }))
    // ruộng lúa sát tường trường
    { const P = [[-9, -18.6], [150, -18.6]].map(q => { const v = diem3(...q); return v }), N = S3.clone().invert(), Q = [pt(1186, 150), pt(1186, 7)].map(p => p.applyMatrix4(N)); mat3('lua', [[P[0].clone().applyMatrix4(N).x, -18.6], [150, -18.6], [Q[0].x, Q[0].z], [Q[1].x, Q[1].z]], '#ffffff', -.018); box('cu', 150, .3, .24, 72, .08, -18.4, '#9d9686')
      for (let i = 0; i < (NHE ? 420 : 900); i++) { const x = -6 + Math.pow(r(), 1.6) * 46, z = -19 - r() * 17; const w = diem3(x, z), q = V(w.x, 0, w.z); if (x < mepDuong(z, 7)) continue; ins('ma', TM(q, r() * 6, rg(.8, 1.2))) } }
  })
  // vỏ nhà nhìn từ xa: chỉ hiện khi khu chi tiết chưa dựng
  K(S3, 'v1', () => {
    const than = (x0, x1, z0, z1, h, tg, c, mm, hm, e = .55) => { box('tuong', x1 - x0, h, z1 - z0, (x0 + x1) / 2, h / 2, (z0 + z1) / 2, c); box('tuong', x1 - x0 + 2 * e, .3, z1 - z0 + 2 * e, (x0 + x1) / 2, h + .15, (z0 + z1) / 2, '#e3d3a6'); if (mm) mai4('ngoi', x0 - e, x1 + e, z0 - e, z1 + e, h + .3, hm, mm) }
    const den = (x, z, w, h, y, n) => { const g = new T.PlaneGeometry(w, h); if (n === '-z') g.rotateY(PI); else if (n === '-x') g.rotateY(-PI / 2); else if (n === '+x') g.rotateY(PI / 2); add('kinh', g.translate(x, y, z), '#c8c8c0', 1) }
    than(25.9, 34.9, 15.3, 46.2, 11.15, 3, VCU, '#a2503e', 2.2); than(41, 118, 44.2, 53.3, 11.25, 3, VANG, NGOI, 2.3); than(127, 135.6, 16, 48.8, 11.15, 3, VCU, NGOI_CU, 2.1); than(-7, 7, 40.5, 51.8, 7.1, 2, '#e6c98c', null, 0, 1); than(146.3, 164.5, 12, 47.5, 6.4, 1, '#e8cf98', '#c4553f', 2.6)
    for (let t = 0; t < 3; t++) { for (let i = 0; i < 16; i++) den(25.86, 16.3 + i * 1.93, 1.4, 1.5, 2.1 + t * 3.6, '-x'); for (let i = 0; i < 20; i++) { den(42.9 + i * 3.85, 44.15, 3.2, 2.5, 1.9 + t * 3.6, '-z') } for (let i = 0; i < 8; i++) { den(34.95, 17.3 + i * 3.86, 3.2, 2.5, 1.9 + t * 3.6, '+x'); den(126.95, 18 + i * 4.1, 3.4, 2.5, 1.9 + t * 3.6, '-x') } }
    box('tuong', 18, 3.4, 7.5, 23, 1.7, 50.7, '#e0c898'); mai4('ngoi', 13.6, 32.4, 46.4, 55, 3.4, 1.4, '#b8483c')
    const tamMai = (k, a, b, e, f, c) => mat3(k, [a, b, e, f], c); tamMai('ton', [-1.2, 10.4, 2.75], [-1.2, 37.6, 2.75], [5.4, 37.6, 2.95], [5.4, 10.4, 2.95], '#7f97cc'); tamMai('ton', [11, -15.3, 2.25], [118, -15.3, 2.25], [118, -10.6, 2.75], [11, -10.6, 2.75], '#b0433c'); tamMai('ton', [118, -15.3, 2.25], [142, -15.3, 2.25], [142, -10.6, 2.75], [118, -10.6, 2.75], '#c07a70')
    for (const s of [-1, 1]) { box('tuong', .7, 4.1, .7, 0, 2.05, s * 3.35, KEM); box('tuong', .7, 3.1, .7, 0, 1.55, s * 6.1, KEM); mai4('ngoi', -1.35, 1.35, s * 4.95 - 2.1, s * 4.95 + 2.1, 3.2, .7, NGOI) } box('tuong', .9, 1.5, 6.4, 0, 4.0, 0, KEM); mai4('ngoi', -1.7, 1.7, -4.3, 4.3, 4.8, .95, NGOI)
    box('tuong', 4.4, 3, 4.4, 8, 1.5, -12.1, VANG); mai4('ngoi', 5.2, 10.8, -14.9, -9.3, 3, 1.3, '#b8483c')
  })
})
export const voNha = (ma, hien) => { for (const o of sc.children) if (o.userData.khoi && o.userData.khoi.endsWith('|' + ma)) o.visible = hien }
L3.khaiSan()
{ const [x0, z0, x1, z1] = L3.bao(); DI_XA.push({ x0, z0, x1, z1 }) }

// ===== các khối nhỏ dựng khi tới gần =====
const congTruong = X => {
  X.dat(S3)
  const tru = (z, h, w = .72) => { X.hop('at', -w / 2, w / 2, 0, h, z - w / 2, z + w / 2, KEM, { o: O.voi, bo: 'nd' }); X.hop('at', -w / 2 - .06, w / 2 + .06, 0, .28, z - w / 2 - .06, z + w / 2 + .06, '#b79f78', { o: O.voiCu, bo: 'd' }); for (const e of [-1, 1]) L3.can(-1, new T.Matrix4(), -w / 2, z - w / 2, w / 2, z + w / 2) }
  for (const s of [-1, 1]) {
    tru(s * 3.35, 4.75); tru(s * 6.1, 3.2)
    const z0 = s * 4.95; X.hop('at', -1.1, 1.1, 2.98, 3.26, z0 - 1.85, z0 + 1.85, '#e9d3a4', { o: O.voi }); X.hop('at', -1.3, 1.3, 3.26, 3.36, z0 - 2.05, z0 + 2.05, '#f0e0ba'); X.mai('ngoi', -1.38, 1.38, z0 - 2.12, z0 + 2.12, 3.36, .72, NGOI)
    for (const [y0, y1] of [[.08, 2.3]]) X.tam(O.cong, '-x', -.02, (y0 + y1) / 2, s * 4.73, 1.98, y1 - y0, '#aab4b8') // cổng phụ đóng
    L3.can(-1, new T.Matrix4(), -.06, Math.min(s * 3.7, s * 5.75), .06, Math.max(s * 3.7, s * 5.75))
    // cánh cổng chính mở ép vào trong
    for (let k = 0; k < 2; k++) X.tam(O.cong, s > 0 ? '-z' : '+z', .5 + 1.35 * (k + .5), 1.15, s * (2.98 - .05 * k), 1.35, 2.15, '#b4bec2'); L3.can(-1, new T.Matrix4(), .4, s > 0 ? 2.92 : -3.05, 3.2, s > 0 ? 3.05 : -2.92)
  }
  // dầm biển chữ, bảng điện tử, mái giữa
  X.hop('at', -.42, .42, 3.72, 4.78, -3, 3, KEM, { o: O.voi }); X.tam(O.bienCong, '-x', -.44, 4.3, 0, 5.7, .94, '#ffffff', .5); X.hop('at', -.52, -.4, 3.02, 3.72, -2.95, 2.95, '#22262a'); X.tam(O.led, '-x', -.54, 3.37, 0, 5.7, .6, '#ffffff', 2.2); X.tam(O.tet, '+x', .44, 4.25, 0, 5.4, .72, '#ffffff', .3)
  X.hop('at', -1.35, 1.35, 4.78, 5.1, -4.05, 4.05, '#e9d3a4', { o: O.voi }); X.hop('at', -1.6, 1.6, 5.1, 5.22, -4.3, 4.3, '#f0e0ba'); X.mai('ngoi', -1.7, 1.7, -4.4, 4.4, 5.22, 1.05, NGOI)
}
const hangRao = X => {
  X.dat(S3)
  const doan = (z0, z1) => { const n = Math.round((z1 - z0) / 2.95), w = (z1 - z0) / n; for (let i = 0; i <= n; i++) { const z = z0 + w * i; X.hop('at', -1.95, -1.51, 0, 1.92, z - .22, z + .22, '#a89c80', { o: O.voiCu, bo: 'nd' }); X.hop('at', -2.01, -1.45, 1.92, 2.05, z - .28, z + .28, '#b5a98c', { o: O.voi }); X.mai('at', -1.97, -1.49, z - .24, z + .24, 2.05, .12, '#9a8f74') } X.hop('at', -1.86, -1.6, 0, .46, z0, z1, '#a89c80', { o: O.voiCu, bo: 'd' }); for (let i = 0; i < n; i++) for (let k = 0; k < 2; k++) { const a = z0 + w * i + .22 + (w - .44) * k / 2, b = a + (w - .44) / 2; X.tam(O.rao, '-x', -1.73, 1.12, (a + b) / 2, b - a, 1.34, '#2f3f3c') } L3.can(-1, new T.Matrix4(), -1.95, z0, -1.51, z1); L3.vach(new T.Matrix4(), -1.73, z0, -1.73, z1) }
  doan(6.75, 40.2); doan(-15.5, -6.75)
  // bảng xanh gắn rào và bảng nhỏ trên cột
  X.hop('at', -2.6, -2.5, .62, 1.52, -14.2, -8, '#1f6fc0'); X.tam(O.xanh, '-x', -2.62, 1.07, -11.1, 6.1, .84); X.tam(O.xanh, '+x', -2.48, 1.07, -11.1, 6.1, .84); for (const z of [-13.8, -8.4]) X.ong('at', [-2.45, 0, z], [-2.45, 1.5, z], .03, .03, '#8a9298', 5)
  X.hop('at', -4.2, -4.12, .75, 1.7, 7.6, 9.6, '#2f7fc8'); X.tam(O.tet, '-x', -4.22, 1.22, 8.6, 1.9, .5); for (const z of [7.7, 9.5]) X.ong('at', [-4.08, 0, z], [-4.08, 1.7, z], .03, .03, '#8a9298', 5)
  // hàng rào cây cắt phẳng trước rào bên trái và sau rào bên phải
  X.hop('co', -3.6, -2.75, .08, .78, -15, -7.8, '#5a7a3c', { bo: 'd' }); X.hop('co', 6.3, 7.1, .02, .7, 11, 36, '#5f7f40', { bo: 'd' })
}
const nhaXe = X => {
  X.dat(S3)
  // nhà xe tôn xanh sát rào: khung ống thép, mái dốc một chiều
  X.q('ton', [-1.25, 2.72, 37.6], [-1.25, 2.72, 10.4], [5.4, 3.15, 10.4], [5.4, 3.15, 37.6], '#7f97cc'); X.q('ton', [-1.25, 2.52, 10.4], [-1.25, 2.72, 10.4], [-1.25, 2.72, 37.6], [-1.25, 2.52, 37.6], '#5f86cc')
  for (let i = 0; i <= 9; i++) { const z = 10.7 + i * 2.95; for (const [x, h] of [[-.9, 2.72], [5.1, 3.1]]) { X.ong('at', [x, 0, z], [x, h, z], .045, .045, '#6f8290', 6); L3.tron(x, z, .08) } X.ong('at', [-1.2, 2.66, z], [5.35, 3.08, z], .03, .03, '#6f8290', 4); X.ong('at', [-.9, 2.1, z], [.2, 2.76, z], .022, .022, '#6f8290', 4) } for (const x of [-.9, 1.2, 3.2, 5.1]) X.ong('at', [x, 2.7 + (x + .9) * .065, 10.4], [x, 2.7 + (x + .9) * .065, 37.6], .022, .022, '#6f8290', 4)
  for (let i = 0; i < 4; i++) X.ong('at', [2.4, .32, 24 + i * 3.2], [2.4, .32, 26.6 + i * 3.2], .025, .025, '#9aa2a6', 5)
  // nhà xe mái đỏ dài dọc tường giáp ruộng; đoạn cuối lợp tấm sáng màu
  for (const [a, b, c] of [[11, 118, '#b0433c'], [118, 142, '#c98a80']]) { X.q('ton', [a, 2.75, -10.6], [b, 2.75, -10.6], [b, 2.28, -15.4], [a, 2.28, -15.4], c); X.q('ton', [a, 2.55, -10.58], [b, 2.55, -10.58], [b, 2.76, -10.58], [a, 2.76, -10.58], c) }
  for (let i = 0; i <= 33; i++) { const x = 11.2 + i * 3.95; X.ong('at', [x, 0, -10.8], [x, 2.7, -10.8], .05, .05, '#7d6a62', 5); X.ong('at', [x, 2.24, -15.3], [x, 2.68, -10.7], .03, .03, '#7d6a62', 4); L3.tron(x, -10.8, .09); X.ong('at', [x, .75, -15.2], [x, .75, -12.6], .02, .02, '#8a9298', 4) } for (const z of [-15.2, -13, -10.8]) X.ong('at', [11, 2.28 + (z + 15.4) * .098, z], [142, 2.28 + (z + 15.4) * .098, z], .028, .028, '#7d6a62', 4)
}
const nhaNho = X => {
  X.dat(S3); const I0 = new T.Matrix4()
  const nha = (x0, x1, z0, z1, h, c, mm, hm, cua, o = O.voi, k = 'ngoi') => { X.hop('at', x0, x1, 0, h, z0, z1, c, { o, bo: 'nd' }); X.hop('at', x0 - .02, x1 + .02, 0, .4, z0 - .02, z1 + .02, '#a58a62', { o: O.voi, bo: 'nd' }); X.mai(k, x0 - .55, x1 + .55, z0 - .55, z1 + .55, h, hm, mm, false); X.q('at', [x0 - .5, h + .01, z0 - .5], [x1 + .5, h + .01, z0 - .5], [x1 + .5, h + .01, z1 + .5], [x0 - .5, h + .01, z1 + .5], '#e6dcc4'); L3.can(-1, I0, x0, z0, x1, z1); L3.vach(I0, x0, z0, x1, z0); L3.vach(I0, x0, z1, x1, z1); L3.vach(I0, x0, z0, x0, z1); L3.vach(I0, x1, z0, x1, z1); for (const [w, h2, d, x, y, z, a, b, cl] of cua) X.tam(w, d, x, y, z, a, b, cl) }
  nha(5.8, 10.2, -14.3, -9.9, 3, VANG, '#b8483c', 1.5, [[O.cua, 0, '+z', 6.8, 1.12, -9.87, .95, 2.15, CUA], [O.so, 0, '+z', 8.8, 1.6, -9.87, 1.4, 1.2, CUA], [O.kinh, 0, '-x', 5.77, 1.6, -12.1, 1.6, 1.2, '#ffffff'], [O.ten(10), 0, '+z', 6.8, 2.42, -9.86, .95, .26, '#ffffff']])
  nha(14, 32, 47.2, 54.4, 3.3, '#e0c898', '#b8483c', 1.5, [...[16, 22, 28].map(x => [O.cua, 0, '-z', x, 1.2, 47.17, 1.1, 2.3, CUA]), ...[19, 25, 31].map(x => [O.so, 0, '-z', x - .2, 1.6, 47.17, 1.4, 1.3, CUA])])
  nha(9.4, 15.6, 35.4, 39.8, 2.7, '#d8c49c', '#8a4a40', .9, [[O.cua, 0, '-z', 11, 1.1, 35.37, .9, 2.1, '#6a7a80'], [O.so, 0, '-z', 13.6, 1.5, 35.37, 1.2, 1, '#6a7a80']], O.voi, 'ton')
  // nhà đa năng: tường cao, mái tôn đỏ, cửa sắt lớn
  nha(146.3, 164.5, 12, 47.5, 6.4, '#e8cf98', '#c4553f', 2.9, [[O.cong, 0, '-z', 155.4, 1.7, 11.97, 4.4, 3.4, '#5f8a96'], ...Array.from({ length: 8 }, (_, i) => [O.kinh, 0, '-x', 146.27, 4.4, 14.4 + i * 4.3, 2.4, 1.5, '#ffffff'])], O.voi, 'ton'); X.hop('at', 150, 160.8, 3.6, 3.75, 10.2, 12, '#e6dcc4'); for (const x of [150.3, 160.5]) { X.ong('at', [x, 0, 10.4], [x, 3.6, 10.4], .12, .12, '#efe0b8', 8); L3.tron(x, 10.4, .15) }
  // bảng tin có mái cạnh lối vào
  X.hop('at', 10.6, 14.4, .85, 2.2, 3.5, 3.6, '#6d4f38', { o: O.go }); X.tam(O.tin, '-z', 12.5, 1.53, 3.48, 3.6, 1.25, '#ffffff', .3); X.tam(O.tin, '+z', 12.5, 1.53, 3.62, 3.6, 1.25); for (const x of [10.6, 14.4]) X.hop('at', x - .07, x + .07, 0, 2.5, 3.48, 3.62, '#8a9298'); X.q('ngoi', [10.1, 2.4, 2.95], [10.1, 2.72, 3.55], [14.9, 2.72, 3.55], [14.9, 2.4, 2.95], NGOI); X.q('ngoi', [14.9, 2.4, 4.15], [14.9, 2.72, 3.55], [10.1, 2.72, 3.55], [10.1, 2.4, 4.15], NGOI); L3.can(-1, I0, 10.5, 3.45, 14.5, 3.65)
}
// sân khấu trước dãy chính, cột cờ, bệ đá tròn, trống
export const TRONG3 = [80.5, 41.2]
const sanChinh = X => {
  X.dat(S3); const I0 = new T.Matrix4(), DO = '#a65a48', XAM = '#9a969c'
  for (const [x0, x1, z0] of [[60, 100.6, 36.2], [69.5, 91, 33.8]]) { X.hop('at', x0, x1, 0, .45, z0, 44.2, DO, { bo: 'nd' }); X.hop('at', x0 - .35, x1 + .35, 0, .22, z0 - .35, 44.2, '#b87a64', { bo: 'd' }); X.q('at', [x0, .45, z0], [x0, .45, z0 + .4], [x1, .45, z0 + .4], [x1, .45, z0], '#b8705a'); L3.san(I0, x0, z0, x1, 44.2, .45) }
  for (let i = 0; i < 10; i++) for (let j = 0; j < 2; j++) X.q('at', [60.4 + i * 4, .456, 36.6 + (j + 1) * 3.8], [60.4 + (i + 1) * 4, .456, 36.6 + (j + 1) * 3.8], [60.4 + (i + 1) * 4, .456, 36.6 + j * 3.8], [60.4 + i * 4, .456, 36.6 + j * 3.8], XAM, O.gach); for (let i = 0; i < 5; i++) X.q('at', [70 + i * 4.1, .455, 36.7], [70 + (i + 1) * 4.1, .455, 36.7], [70 + (i + 1) * 4.1, .455, 34.2], [70 + i * 4.1, .455, 34.2], XAM, O.gach)
  // cột cờ
  X.hop('at', 79.2, 81.8, 0, .3, 28.7, 31.3, DO, { bo: 'd' }); X.hop('at', 79.7, 81.3, .3, .6, 29.2, 30.8, '#d9cbb0', { o: O.voi, bo: 'd' }); X.ong('at', [80.5, .6, 30], [80.5, 11.4, 30], .06, .035, '#dfe4e6', 7); X.ong('at', [80.5, 11.4, 30], [80.5, 11.55, 30], .09, .04, '#e8b83a', 7); L3.can(-1, I0, 79.2, 28.7, 81.8, 31.3)
  // bệ đá tròn cuối sân
  const N = 24, C = [115.5, 22.3]; for (let i = 0; i < N; i++) { const f = (a, R, y) => [C[0] + R * Math.cos(a), y, C[1] + R * Math.sin(a)], a = i / N * 2 * PI, b = (i + 1) / N * 2 * PI; X.q('at', f(b, 4.6, .16), f(a, 4.6, .16), f(a, 2.2, .16), f(b, 2.2, .16), i % 2 ? '#a9a6a8' : '#97949a', O.voi); X.q('at', f(b, 2.2, .165), f(a, 2.2, .165), [C[0], .165, C[1]], [C[0], .165, C[1]], '#b9b4b0', O.voi); X.q('at', f(a, 4.6, 0), f(b, 4.6, 0), f(b, 4.6, .16), f(a, 4.6, .16), '#b9795e') } L3.san(I0, C[0] - 4, C[1] - 4, C[0] + 4, C[1] + 4, .16)
  for (const [a, y0, y1] of [[1.2, .16, .5], [.85, .5, .84], [.55, .84, 1.5]]) X.hop('at', C[0] - a, C[0] + a, y0, y1, C[1] - a, C[1] + a, '#8f8c90', { o: O.voi, bo: 'd' }); L3.can(-1, I0, C[0] - 1.2, C[1] - 1.2, C[0] + 1.2, C[1] + 1.2)
  // phông Tết và ghế đá, trống trường
  X.hop('at', 76, 85, 2.1, 3.3, 44.16, 44.2, '#b80f18'); X.tam(O.tet, '-z', 80.5, 2.7, 44.12, 8.8, 1.05, '#ffffff', .4)
  trongTruong(X, S3, mt(TRONG3[0], .45, TRONG3[1], .5)); L3.can(-1, mt(TRONG3[0], 0, TRONG3[1], .5), -.45, -.45, .45, .45); X.dat(S3)
  for (const [x, z, n] of [[50, 27, 1], [52, 14, 1], [66, 20, 0], [94, 16, 0], [108, 30, 1], [109, 14, 1]]) { const [a, b] = n ? [.75, .22] : [.22, .75]; X.hop('at', x - a, x + a, .4, .48, z - b, z + b, '#c9c2b4', { o: O.voi }); for (const q of [-.5, .5]) X.hop('at', x + (n ? q : 0) - .09, x + (n ? q : 0) + .09, 0, .4, z + (n ? 0 : q) - .09, z + (n ? 0 : q) + .09, '#b3aa98'); L3.can(-1, I0, x - a, z - b, x + a, z + b) }
}
// cây phượng mùa đông: cành trơ, quả đậu khô treo lủng lẳng
const phuongTro = () => {
  const X = new Xay(), so = taoSo(551), { r: q, rg: g } = so
  const nhanh = (a, d, l, w, n) => { const b = a.clone().addScaledVector(d, l); X.ong('at', a.toArray(), b.toArray(), w, w * .66, n > 2 ? '#6d6155' : '#7a6e62', n > 3 ? 6 : n > 1 ? 4 : 3, 0, false); if (!n) { if (q() < .4) { const k = g(.25, .5), e = g(-.1, .1); X.q('at', [b.x - .025, b.y - k, b.z + e], [b.x + .035, b.y - k * .96, b.z + e], [b.x + .02, b.y, b.z], [b.x - .02, b.y, b.z], '#2f2620') } return } const m = n > 3 ? 4 : n > 1 ? 3 : 2; for (let i = 0; i < m; i++) { const u = i / m * 2 * PI + q() * 1.3, s = n > 3 ? g(.55, .85) : g(.45, .9), v = V(Math.cos(u) * s, 0, Math.sin(u) * s).add(d.clone().multiplyScalar(.8)); v.y = Math.max(v.y * .9, n > 2 ? .35 : .06) + g(-.05, .2); nhanh(b, v.normalize(), l * g(.62, .84), w * .6, n - 1) } }
  nhanh(V(0, -.1, 0), V(.08, 1, .05).normalize(), 2.1, .2, 5); return X.hinh('at')
}
const TRO = [[-5.6, 9.8, 1.12, .3], [-7.4, 17.5, 1.02, 2.1], [-7.6, 24.6, .95, 4], [-8, 31.4, .72, 5.2], [-7.2, 36, .66, 1.2], [-6.4, -10.4, .95, 3.1]]

// ===== khu bên ngoài =====
const G3 = V(0, 0, 0); let duiT = null, tDanh = 9, coN = null
const bbox = (x0, z0, x1, z1) => { const P = [[x0, z0], [x1, z0], [x1, z1], [x0, z1]].map(p => diem3(...p)); return [Math.min(...P.map(p => p.x)), Math.min(...P.map(p => p.z)), Math.max(...P.map(p => p.x)), Math.max(...P.map(p => p.z))] }
const lech = (m, x, y, z) => V(x, y, z).applyMatrix4(m)
dangKy({
  ma: 'thpt', hop: bbox(-2, -15, 140, 52), gan: 62, xa: 105,
  *dung(k) {
    const vlT = muonVan(), X = new Xay(), G = k.G, Do = new GomDo(); L3.xoa(); k.don = () => { traVan(); voNha('v1', true); duiT = null }
    sanChinh(X); congTruong(X); yield; hangRao(X); nhaXe(X); yield; nhaNho(X); yield
    yield* dayNha(X, L3, NHA.chinh.m, NHA.chinh); yield* dayNha(X, L3, NHA.truoc.m, NHA.truoc); yield* dayNha(X, L3, NHA.sau.m, NHA.sau); yield* dayNha(X, L3, NHA.haiTang.m, NHA.haiTang)
    // điều hoà gắn lưng dãy trước, dây cờ, đèn lồng hành lang
    X.dat(S3); for (const [z, y] of [[31.6, 5.2], [31.6, 6.1], [24, 5.1], [40, 5.3]]) { X.hop('at', 25.5, 25.82, y, y + .62, z - .42, z + .42, '#e4e4de', { o: O.voi }); X.ong('at', [25.47, y + .31, z], [25.49, y + .31, z], .24, .24, '#5a6064', 10) }
    const mC = NHA.chinh.m, h1 = .45 + 3.6; for (let i = 0; i < 20; i++) for (const t of [0, 1]) if (i % 2 === t) Do.them('long', mt(...lech(mC, (i + .5) * 3.85, .45 + (t + 1) * 3.6 - .16, 1.05).toArray(), i).premultiply(S3))
    for (const [x, z] of [[53.2, 2.9], [57.2, 2.9], [22.2, 2.9], [18.2, 2.9]]) { const p = lech(mC, x, .45, z - .7); Do.them('chau', mt(p.x, .45, p.z, x).premultiply(S3)) }
    for (const s of [-1, 1]) for (const x of [-2.1]) Do.them('long', mt(x + .9, 2.98, s * 4.9, 1, 1.25).premultiply(S3));
    X.ra(G, vlT); yield
    nhanRa(G, phuongTro(), vlT, TRO.map(([x, z, s, a]) => mt(x, 0, z, a, s).premultiply(S3)), { bong: true }); yield
    const mBT = new T.MeshStandardMaterial({ vertexColors: true, side: 2, roughness: .95 }); gBachTan.userData.chung = true; nhanRa(G, gBachTan, mBT, [mt(3.4, 0, -8.4, 1, 1), mt(4.4, 0, 9.4, 2, .92)].map(m => m.premultiply(S3)), { bong: true }); L3.tron(3.4, -8.4, .3); L3.tron(4.4, 9.4, .3)
    // cờ đuôi nheo từ cột cờ toả ra, cờ dọc lan can tầng hai
    { const g = new T.BufferGeometry(), m = [], C7 = ['#e2382c', '#f39a2b', '#ffd935', '#3fae4d', '#3b83d6', '#8d4fc0', '#ef7fb0']; g.setAttribute('position', new T.Float32BufferAttribute([-.17, 0, 0, .17, 0, 0, 0, -.42, 0], 3)); g.setAttribute('normal', new T.Float32BufferAttribute([0, 0, 1, 0, 0, 1, 0, 0, 1], 3))
      const day = (a, b, v, n) => { for (let i = 0; i < n; i++) { const t = (i + .5) / n; m.push(Object.assign(mt(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - 4 * v * t * (1 - t), a[2] + (b[2] - a[2]) * t, Math.atan2(-(b[2] - a[2]), b[0] - a[0])).premultiply(S3), { mau: new T.Color(C7[i % 7]) })) } }
      for (const [x, z] of [[60, 44], [71, 44], [90, 44], [101, 44], [66, 6], [95, 6], [58, 24], [103, 24]]) day([80.5, 10.6, 30], [x, z > 40 ? 7.2 : 4.6, z], .9, 22)
      for (let i = 0; i < 3; i++) day([14 + i * 8, 5.6, -5.8], [14 + i * 8, 5.4, 3.4], .5, 14)
      nhanRa(G, g, new T.MeshStandardMaterial({ side: 2, roughness: .85 }), m, { mau: true }) }
    { const X2 = new Xay(); X2.q('at', [0, -.5, 0], [1.5, -.5, 0], [1.5, .5, 0], [0, .5, 0], '#ffffff', O.co, .3); coN = new T.Mesh(X2.hinh('at'), vlT); coN.applyMatrix4(mt(80.55, 10.75, 30, 0).premultiply(S3)); coN.userData.khongChan = true; G.add(coN)
      duiT = new T.Mesh(dui(), vlT); duiT.userData.khongChan = true; duiT.matrixAutoUpdate = false; G.add(duiT); datDui(0) }
    Do.ra(G, vlT); L3.khaiTuong()
  },
  hienXong(k) { voNha('v1', false); let t = 0; k.buoc = dt => { t += dt; uDemT.value = M.den.emissiveIntensity > 1 ? 1 : 0; voNha('v1', false); if (coN) coN.rotation.y = coN.userData.g ??= coN.rotation.y, coN.rotation.y += .12 * Math.sin(t * 1.7) * dt; if (tDanh < .5) { tDanh += dt; datDui(Math.max(0, 1 - Math.abs(tDanh - .07) / .1)) } } }
})
// dùi nghỉ cạnh mặt trống; k = 1 là lúc chạm mặt trống
const datDui = k => { if (!duiT) return; duiT.matrix.copy(S3).multiply(mt(TRONG3[0], .45, TRONG3[1], .5)).multiply(mt(.1, 1.0, -.78 + .06 * k, 0, 1, .35 + .75 * k)); duiT.matrixWorldNeedsUpdate = true }

// ===== khu bên trong: đồ đạc năm phòng của dãy chính =====
dangKy({
  ma: 'thpt-trong', hop: bbox(48, 43, 76, 54), gan: 15, xa: 34,
  *dung(k) {
    const vlT = muonVan(), G = k.G, Do = new GomDo(), c = NHA.chinh, X = new Xay(); k.don = () => { traVan(); L3.bo('trong') }
    for (const p of MO) {
      const m = c.m.clone().multiply(mt(p.i * c.bw, c.y0 + p.t * c.h + .006, 0)), mS = S3.clone().multiply(m); X.dat(mS)
      L3.ten = 'trong'; p.trong({ X, G: Do, w: c.bw * 2, sau: c.sau, h: c.h - .15, dat: q => q.premultiply(mS), can: (a, b, e, f) => L3.can(p.t, m, a, b, e, f) }); L3.ten = null; yield
    }
    X.ra(G, vlT, false); Do.ra(G, vlT)
  }
})
const xaTrong = () => { const p = window.LANG.DTD.S, [x, z] = L3.ve(p.x, p.z); return Math.hypot(x - TRONG3[0], z - TRONG3[1]) }
VIEC.push({ gan: () => duiT && xaTrong() < 2, chu: 'Đánh trống trường', lam: k => { tDanh = 0; tiengTrong(k.loa()) } })
NOI_THEM.push(...[['Sân trường cấp 3', 48, 7, 58], ['Sảnh cầu thang trường cấp 3', 66, 41.4, 90]].map(([ten, x, z, y]) => { const p = diem3(x, z); return { ten, p, x, z, y } }).map(({ ten, p, y }) => ({ ten, ...suyS(p), y })))
// (s, d) theo tuyến 2 của một điểm
export function suyS(p, s = 1100) { for (let i = 0; i < 6; i++) { const [q, t] = at(s); s += (p.x - q.x) * t.x + (p.z - q.z) * t.z } const [q, t] = at(s); return { s, d: -(p.x - q.x) * t.z + (p.z - q.z) * t.x } }
