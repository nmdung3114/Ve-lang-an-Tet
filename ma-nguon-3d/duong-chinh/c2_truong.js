// Trường THCS xã Thành Lợi: cổng, lối cọ, sân, dãy lớp hai tầng (vào được), dãy ba tầng, nhà xe, sân thể dục.
// Cổng theo ảnh thật; vị trí các dãy, màu mái, nhà xe mái xanh, vòng cỏ và bãi cây theo ảnh vệ tinh.
// Đoán, tự thêm: số tầng, cầu thang, cách chia phòng, bục chào cờ, sân bóng chuyền, hố nhảy xa, ghế đá, băng rôn Tết.
import * as D from './main.js'
import { tu, hop, ong, tru, tuong, lanCan, cau, DO, o1, tonSong, cuaVao, thanh, maiNha, bo } from './nha_that.js'
import { ng, gieo, oCua as oC, oLuoi } from './van_nha.js'
import { NEN, NOI_THEM } from './dang_ky.js'
import { A6, khungS, moTho, khuMoi, hopS, khoiXa, dungXa, MAU } from './c2_bo.js'
import { anh, tetCay } from './c2_duong.js'
const { T, V, PI } = D, oLuoiO = oLuoi('o')
export const ST = 272 // cổng trường ở s = 5272; trong khung này x = -b (b mét tính từ tim đường vào sân), u dọc đường
export const F = (b = 0, u = 0, q = 0) => khungS(A6 + ST, -b, u, q)
const [P0, T0] = D.at(A6 + ST)
export const vaoTruong = (x, z) => { const X = x - P0.x, Z = z - P0.z; return [X * T0.x + Z * T0.z, X * T0.z - Z * T0.x] } // -> [u, b]

// ===== kích thước dãy lớp hai tầng =====
export const GIAN = [['R1', -51, 8], ['R2', -43, 8], ['R3', -35, 8], ['T1', -27, 4], ['R4', -23, 8], ['R5', -15, 8], ['R6', -7, 8], ['T2', 1, 4], ['R7', 5, 8], ['R8', 13, 8]]
const U0 = -51, U1 = 21, COT = 77, TUONG = 79.4, SAU = 86.6, Y1 = .45, Y2 = 4.05, YM = 7.65
const MO1 = { R5: 'p0', R6: 'p1', R7: 'p2' }, MO2 = { R5: 'p3', R6: 'p4' }, TEN1 = { R3: 'p5', R4: 'p8', R8: 'p9' }, TEN2 = { R1: 'p7', R8: 'p6' }
export const MO = [MO1, MO2]
const CUA_ = [[.5, 1.6], [6.4, 7.5]], SO = [[2.1, 3.7], [4.3, 5.9]]

// ===== đi lại trong dãy lớp: mặt sàn nhiều tầng và tường chặn theo tầng =====
const chanNguyen = () => window.LANG && window.LANG.DTD ? window.LANG.DTD.S : { y: 0 }
export const dang = { quet: false }
const thangCua = u => u > -27 && u < -23 ? u + 27 : u > 1 && u < 5 ? u - 1 : -1
const cacSan = (u, b, r) => { // mọi mặt sàn tại (u, b), từ thấp lên cao
  if (b < 76.6) { r.push(b < 76.25 ? .15 : .3); return r }
  const v = thangCua(u); r.push(Y1)
  if (b < 80.6 || v < 0) { if (b > COT - .3) r.push(Y2); return r }
  if (b > 84.4) r.push(2.25); else if (v < 2) r.push(Y1 + (b - 80.6) / 3.8 * 1.8); else r.push(2.25 + (84.4 - b) / 3.8 * 1.8)
  return r
}
const RS = []
{ const g = [[U0, 75.9], [U1, 75.9], [U1, SAU], [U0, SAU]].map(([u, b]) => V(0, 0, 0).applyMatrix4(F(b, u)))
  NEN.push({ x0: Math.min(...g.map(p => p.x)), x1: Math.max(...g.map(p => p.x)), z0: Math.min(...g.map(p => p.z)), z1: Math.max(...g.map(p => p.z)), loai: 'gach',
    cao: (x, z) => { const [u, b] = vaoTruong(x, z); if (u < U0 || u > U1 || b < 75.9 || b > SAU || dang.quet) return null; RS.length = 0; cacSan(u, b, RS); const y = chanNguyen().y + .6; let k = RS[0]; for (const h of RS) if (h <= y && h > k) k = h; return k } }) }
// hình chữ nhật chặn [u0, u1, b0, b1] theo tầng; phần đồ trong lớp do c2_trong.js thêm
export const VAT = [[], []]
{ const w = .1
  for (const t of [0, 1]) {
    const l = VAT[t]
    for (const [ma, u, r] of GIAN) {
      l.push([u - .15, u + .15, COT - .15, COT + .15]); if (u > U0) l.push([u - .08, u + .08, TUONG, SAU])
      if (ma[0] === 'T') continue
      if (MO[t][ma]) for (const [a, b] of [[0, .5], [1.6, 6.4], [7.5, 8]]) l.push([u + a, u + b, TUONG - w, TUONG + w]); else l.push([u, u + r, TUONG - w, TUONG + w])
    }
    l.push([U0 - .1, U0 + .1, COT - .4, SAU], [U1 - .1, U1 + .1, COT - .4, SAU], [U0, U1, SAU - .1, SAU + .12])
    if (t) l.push([U0, U1, COT - .12, COT + .12])
  }
}
const BK = .26
const cam = (x, z) => {
  const [u, b] = vaoTruong(x, z); if (u < U0 - .6 || u > U1 + .6 || b < COT - .7 || b > SAU + .6) return false
  const y = chanNguyen().y, v = thangCua(u)
  for (const q of VAT[y > 3.2 ? 1 : 0]) if (u > q[0] - BK && u < q[1] + BK && b > q[2] - BK && b < q[3] + BK) return true
  if (v >= 0 && b > 80.45) { // trong ô cầu thang
    if (b < 84.4 && Math.abs(v - 2) < BK + .04) return true
    if (b < 84.4) { if (v > 2 ? y < 1.7 : y > 2.7) return true } else if (y < 1.4 || y > 3) return true
  }
  return false
}
let daCam = false
const dangCam = () => { if (daCam || !window.LANG || !window.LANG.DTD) return; daCam = true; window.LANG.DTD.CAM.push(cam) }

// ===== xe đạp học sinh, dựng thưa nét, nhân bản =====
MAU.xedap = [() => {
  const l = [], C = '#ffffff', D_ = '#26262a'
  const mau = (g, m) => { g = g.index ? g.toNonIndexed() : g; g.deleteAttribute('uv'); const q = new T.Color(m).multiplyScalar(.5), a = new Float32Array(g.attributes.position.count * 3); for (let i = 0; i < a.length; i += 3) { a[i] = q.r; a[i + 1] = q.g; a[i + 2] = q.b } g.setAttribute('color', new T.BufferAttribute(a, 3)); l.push(g) }
  const th = (a, b, r, m) => { const A = V(...a), d = V(...b).sub(A), h = d.length(), g = new T.CylinderGeometry(r, r, h, 3, 1, true).translate(0, h / 2, 0); g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize())); mau(g.translate(A.x, A.y, A.z), m) }
  for (const z of [.52, -.52]) { mau(new T.TorusGeometry(.31, .02, 3, 12).rotateY(PI / 2).translate(0, .33, z), D_); for (let i = 0; i < 3; i++) { const a = i * PI / 3; th([0, .33 - .3 * Math.cos(a), z - .3 * Math.sin(a)], [0, .33 + .3 * Math.cos(a), z + .3 * Math.sin(a)], .005, '#b9bdc0') } }
  th([0, .33, .52], [0, .95, .36], .018, C); th([0, .32, 0], [0, .72, .41], .02, C); th([0, .32, 0], [0, .82, -.14], .018, C); th([0, .33, -.52], [0, .32, 0], .013, C); th([0, .33, -.52], [0, .68, -.1], .013, C); th([-.26, .98, .28], [.26, .98, .28], .014, '#8a9094')
  mau(new T.BoxGeometry(.15, .05, .24).translate(0, .85, -.17), D_); mau(new T.BoxGeometry(.13, .02, .34).translate(0, .67, -.52), '#8a9094'); mau(new T.BoxGeometry(.28, .2, .2).translate(0, .82, .52), '#c4c8ca')
  return D.mergeGeometries(l)
}, 'kim']

// ===== cổng =====
const DO_GACH = '#8f2a24', CAM = '#e29a34'
const cong = t => {
  t.dat(F(8.5), () => {
    for (const e of [-1, 1]) {
      tru(0, e * 2.98, .475, 5.2, { k: 'gachtrang', c: '#912a26', cm: CAM }); hop('son', -.62, .62, 5.3, 5.46, e * 2.98 - .62, e * 2.98 + .62, CAM); hop('son', -.72, .72, 5.46, 5.58, e * 2.98 - .72, e * 2.98 + .72, '#f0b04a')
      tru(0, e * 5, .45, 3.3, { k: 'gachtrang', c: '#912a26', cm: CAM })
      // mái ngói nhỏ che cửa bên, hai hồi cong viền vàng
      const a = e > 0 ? 3.42 : -6.35, b = e > 0 ? 6.35 : -3.42; hop('son', -.62, .62, 3.4, 3.56, a, b, CAM); hop('son', -.5, .5, 3.28, 3.4, e > 0 ? 4.4 : -5.6, e > 0 ? 5.6 : -4.4, CAM, 't')
      const z = 1 / 3.2; for (const s of [1, -1]) { const A = [s * .85, 3.56, -a], B = [s * .85, 3.56, -b], C = [0, 4.3, -b], D_ = [0, 4.3, -a], uv = [0, 0, (b - a) * z * 1.6, 1.13 * z * 1.6]; s > 0 ? tu('ngoimoi', A, B, C, D_, '#ffffff', uv) : tu('ngoimoi', B, A, D_, C, '#ffffff', uv) }
      for (const u of [a, b]) { bo('son', [.9, 3.6, u], [.42, 3.86, u], .09, .13, '#f2b84a'); bo('son', [.42, 3.86, u], [0, 4.34, u], .09, .13, '#f2b84a'); bo('son', [-.9, 3.6, u], [-.42, 3.86, u], .09, .13, '#f2b84a'); bo('son', [-.42, 3.86, u], [0, 4.34, u], .09, .13, '#f2b84a') }
      bo('son', [0, 4.28, a], [0, 4.28, b], .09, .14, CAM)
      // cổng sắt xanh ngọc: cửa bên khép, cửa chính mở vào trong
      const g0 = e > 0 ? 3.46 : -4.55, g1 = e > 0 ? 4.55 : -3.46
      for (const y of [.12, 1, 1.18, 2.1]) hop('kim', -.02, .02, y, y + .045, g0, g1, '#3fb3a0'); for (let i = 0; i <= 9; i++) thanh(0, g0 + (g1 - g0) * i / 9, .1, 2.12, .013, '#3fb3a0', .16)
      const x0 = -.5, x1 = -2.9, u = e * 2.42; for (const y of [.14, 1.2, 1.4, 2.7]) hop('kim', x1, x0, y, y + .05, u - .02, u + .02, '#3fb3a0'); for (let i = 0; i <= 14; i++) thanh(x1 + (x0 - x1) * i / 14, u, .12, 2.74, .013, '#3fb3a0', .16)
      // trụ con nối với xà biển
      hop('son', -.25, .25, 4.35, 4.55, e > 0 ? 2.05 : -2.505, e > 0 ? 2.505 : -2.05, CAM)
    }
    hop('son', -.24, .24, 4.5, 5.2, -2.505, 2.505, DO_GACH); hop('son', -.28, .28, 4.44, 4.52, -2.505, 2.505, '#e9e2d2')
    anh('congtruong', .245, -2.5, 2.5, 4.54, 5.18); hop('son', -.2, .2, 5.2, 5.28, -2.4, 2.4, CAM)
  })
  for (const e of [-1, 1]) { t.chan(F(8.5, e * 2.98), -.475, .475, -.475, .475, 0, 3); t.chan(F(8.5, e * 5), -.45, .45, -.45, .45, 0, 3); t.chan(F(8.5, e * 4), -.06, .06, -.6, .6, 0, 1.6); t.chan(F(10.2, e * 2.42), -1.2, 1.2, -.05, .05, 0, 1.6) }
}
const tuongRao = (t, b, u, L, doc, c = '#a7a59d', h = 1.95) => { const m = F(b, u, doc ? PI / 2 : 0); t.dat(m, () => { tuong('moc', .09, -L / 2, .09, L / 2, 0, h, c); tuong('moc', -.09, L / 2, -.09, -L / 2, 0, h, c); hop('ximang', -.13, .13, h, h + .07, -L / 2, L / 2, '#b9b4a6') }); t.chan(m, -.12, .12, -L / 2, L / 2, 0, 1.95) }

// ===== dãy lớp hai tầng =====
const VANG = '#f3e2ae', KE = '#c98a3a', KEM = '#efe9da'
function* dayLop(t) {
  const X = b => -b, G = F()
  // nền, bậc tam cấp, sàn tầng hai, trần
  t.dat(G, () => {
    hop('ximang', X(SAU + .1), X(76.6), 0, .44, U0 - .15, U1 + .15, '#b5afa2', 'd'); hop('ximang', X(76.6), X(76.25), 0, .3, U0, U1, '#b9b3a6', 'sd'); hop('ximang', X(76.25), X(75.9), 0, .15, U0, U1, '#bdb7aa', 'sd')
    hop('gach', X(SAU), X(76.6), .44, Y1, U0, U1, '#e4d3bb', 'd')
    hop('son', X(TUONG + 1.2), X(COT - .3), 3.88, Y2 - .005, U0 - .1, U1 + .1, KEM)
    for (const [a, b] of [[U0 - .1, -27], [-23, 1], [5, U1 + .1]]) hop('son', X(SAU), X(TUONG + 1.2), 3.88, Y2 - .005, a, b, KEM)
    tu('gach', [X(COT), Y2, -U0], [X(COT), Y2, -U1], [X(TUONG + 1.2), Y2, -U1], [X(TUONG + 1.2), Y2, -U0], '#e4d3bb'); for (const [a, b] of [[U0, -27], [-23, 1], [5, U1]]) tu('gach', [X(TUONG + 1.2), Y2, -a], [X(TUONG + 1.2), Y2, -b], [X(SAU), Y2, -b], [X(SAU), Y2, -a], '#e4d3bb')
    hop('son', X(SAU + .1), X(COT - .45), 7.5, YM, U0 - .3, U1 + .3, KEM); hop('son', X(COT - .4), X(COT - .52), 7.36, 7.8, U0 - .3, U1 + .3, KE)
    hop('son', X(COT - .28), X(COT - .36), 3.8, 4.12, U0 - .1, U1 + .1, KE)
  }); yield
  for (const y of [Y1, Y2]) {
    const H = 3.45, tg = y > 1 ? 1 : 0
    t.dat(G, () => {
      for (const [ma, u, r] of GIAN) {
        hop('son', X(COT + .15), X(COT - .15), y, y + H, u - .15, u + .15, VANG, 'td')
        hop('son', X(SAU), X(TUONG), y, y + H, u - .07, u + .07, KEM, 'td')
        if (ma[0] === 'T') continue
        const mo = MO[tg][ma], lo = [...CUA_.map(([a, b]) => [a, b, y, y + 2.4]), ...SO.map(([a, b]) => [a, b, y + .95, y + 2.4])]
        tuong('son', X(TUONG), u, X(TUONG), u + r, y, y + H, VANG, lo)
        for (const [i, [a, b]] of CUA_.entries()) mo ? (tu('cua', [X(TUONG), y, -(u + (i ? b : a))], [X(TUONG + 1.05), y, -(u + (i ? b + .12 : a - .12))], [X(TUONG + 1.05), y + 2.4, -(u + (i ? b + .12 : a - .12))], [X(TUONG), y + 2.4, -(u + (i ? b : a))], '#ffffff', oC('chopduong'))) : cuaVao(X(TUONG), { k: 'chopduong', u: u + (a + b) / 2, y, w: b - a, h: 2.4, sau: .08, vien: '#dfe6e6' }, VANG)
        for (const [a, b] of SO) if (mo) { for (let i = 1; i < 9; i++) thanh(X(TUONG), u + a + (b - a) * i / 9, y + .95, y + 2.4, .011, '#7f97a4'); for (const h of [.97, 1.65, 2.36]) hop('kim', X(TUONG) - .02, X(TUONG) + .02, y + h, y + h + .03, u + a, u + b, '#7f97a4') } else cuaVao(X(TUONG), { k: 'chopduong', u: u + (a + b) / 2, y: y + .95, w: b - a, h: 1.45, sau: .08, vien: '#dfe6e6' }, VANG)
        hop('son', X(TUONG), X(TUONG) + .05, y, y + .5, u, u + .5, '#9fb0b4', 's'); hop('son', X(TUONG), X(TUONG) + .05, y, y + .5, u + 1.6, u + 6.4, '#9fb0b4', 's'); hop('son', X(TUONG), X(TUONG) + .05, y, y + .5, u + 7.5, u + 8, '#9fb0b4', 's')
        const ten = mo || (tg ? TEN2 : TEN1)[ma]; if (ten) anh(ten, X(TUONG) + .04, u + 1.72, u + 2.72, y + 2.62, y + 2.86)
        // tường sau, cửa sổ sau
        tuong('son', X(SAU), u + r, X(SAU), u, y, y + H, '#e2d3a6'); for (const a of [1.6, 4.8]) { o1('chopduong', X(SAU) - .02, u + a, u + a + 1.6, y + 1, y + 2.4); o1('nhomtrang', X(SAU) + .03, u + a, u + a + 1.6, y + 1, y + 2.4, '#ffffff', 'cuasang') }
      }
      hop('son', X(COT + .15), X(COT - .15), y, y + H, U1 - .15, U1 + .15, VANG, 'td')
      for (const u of [U0, U1]) hop('moc', X(SAU), X(COT), y - (tg ? .2 : 0), y + H + (tg ? .1 : 0), u - .08, u + .08, '#eadcb0', 'td')
    }); yield
    // ô cầu thang
    for (const u of [-27, 1]) {
      t.dat(G, () => {
        tuong('son', X(SAU), u + 4, X(SAU), u, y, y + H, '#e2d3a6', [[1.2, 2.8, y + 1.4, y + 2.6]]); tu('luoi', [X(SAU), y + 1.4, -(u + 1.2)], [X(SAU), y + 1.4, -(u + 2.8)], [X(SAU), y + 2.6, -(u + 2.8)], [X(SAU), y + 2.6, -(u + 1.2)], '#b9b0a0', oLuoiO)
        if (tg) return
        const n = 12, cb = '#cfc6b2'
        for (let i = 0; i < n; i++) { const b = 80.6 + 3.8 * i / n, h = Y1 + 1.8 * (i + 1) / n; hop('ximang', X(b + 3.8 / n), X(b), Math.max(Y1, h - .34), h, u + .1, u + 1.92, cb); const c = 84.4 - 3.8 * i / n, k = 2.25 + 1.8 * (i + 1) / n; hop('ximang', X(c), X(c - 3.8 / n), k - .34, k, u + 2.08, u + 3.92, cb) }
        hop('ximang', X(SAU), X(84.4), 2.08, 2.25, u + .07, u + 3.93, cb)
        for (const [v, b0, y0, b1, y1] of [[1.94, 80.6, Y1, 84.4, 2.25], [2.06, 84.4, 2.25, 80.6, Y2]]) { ong('kim', [X(b0), y0 + .9, u + v], [X(b1), y1 + .9, u + v], .035, '#9a5a34', 6); for (let i = 0; i <= 8; i++) { const w = i / 8, b = b0 + (b1 - b0) * w, h = y0 + (y1 - y0) * w; thanh(X(b), u + v, h, h + .9, .012, '#6f8a94') } }
        hop('kim', X(80.62), X(80.56), Y2 + .86, Y2 + .92, u, u + 2, '#9a5a34'); for (let i = 0; i <= 10; i++) thanh(X(80.6), u + i * .2, Y2, Y2 + .9, .012, '#6f8a94')
      }); yield
    }
  }
  // lan can tầng hai, mái ngói, băng rôn
  t.dat(G, () => {
    for (const [ma, u, r] of GIAN) { lanCan('xay', X(COT), Y2, u + .15, u + r - .15, VANG, .92); hop('son', X(COT) + .07, X(COT) + .09, Y2 + .3, Y2 + .42, u + .15, u + r - .15, KE, 's'); void ma }
    anh('mungxuan', X(COT) + .12, -10.6, -2.4, Y2 + .14, Y2 + .86); anh('tienhocle', X(COT) + .12, -34.6, -27.4, Y2 + .16, Y2 + .8); anh('thidua', X(COT) + .12, 5.4, 12.6, Y2 + .16, Y2 + .8)
  }); yield
  t.dat(F(COT - .35, (U0 + U1) / 2), () => maiNha(U1 - U0 + .5, SAU - COT + .5, YM + .02, { k: 'ngoi', vn: 'ngoimoi', h: 2.1, ra: .55, c: '#e8b8a4' }, 'moc', '#eadcb0')); yield
  // tường, cột cao để máy quay không xuyên; không chặn người (người do hàm cam lo)
  for (const [ma, u, r] of GIAN) { if (u > U0) t.chan(G, X(SAU), X(TUONG), u - .05, u + .05, 1.7, 2.45); if (ma[0] !== 'T') { t.chan(G, X(TUONG) - .05, X(TUONG) + .05, u + 1.6, u + 6.4, 2.4, 2.49); t.chan(G, X(TUONG) - .05, X(TUONG) + .05, u + 1.6, u + 2.1, 1.7, 2.45) } }
  t.chan(G, X(SAU) - .1, X(SAU) + .05, U0, U1, 1.7, 2.45); t.chan(G, X(SAU), X(COT), U0 - .1, U0 + .05, 1.7, 2.45); t.chan(G, X(SAU), X(COT), U1 - .05, U1 + .1, 1.7, 2.45)
}

// ===== dãy ba tầng bên phải sân: chỉ xem ngoài =====
function* day3(t) {
  const W = 71, m = F(71, 33, -PI / 2), n = 9, w = W / n // +x quay ra sân
  t.dat(m, () => { hop('ximang', -11.4, .2, 0, .45, -W / 2 - .1, W / 2 + .1, '#b5afa2', 'd'); hop('ximang', .2, .6, 0, .22, -W / 2, W / 2, '#bdb7aa', 'sd') }); yield
  for (let i = 0; i < 3; i++) {
    const y = .45 + i * 3.5; t.dat(m, () => {
      tuong('son', -2.2, -W / 2, -2.2, W / 2, y, y + 3.38, '#f1d98e'); tuong('moc', 0, W / 2, -11.2, W / 2, y - (i ? .12 : 0), y + 3.4, '#e7d49a'); tuong('moc', -11.2, -W / 2, 0, -W / 2, y - (i ? .12 : 0), y + 3.4, '#e7d49a'); tuong('moc', -11.2, W / 2, -11.2, -W / 2, y - (i ? .12 : 0), y + 3.4, '#e0cd96')
      hop('son', -2.3, .1, y + 3.36, y + 3.5, -W / 2 - .05, W / 2 + .05, '#ece4cf'); hop('son', .1, .16, y + 3.3, y + 3.56, -W / 2 - .05, W / 2 + .05, '#b5563e')
      for (let j = 0; j <= n; j++) hop('son', -.15, .15, y, y + 3.38, Math.min(W / 2 - .3, -W / 2 + j * w - (j ? .15 : 0)), Math.min(W / 2, -W / 2 + j * w + .3 - (j ? .15 : 0)), '#f1d98e', 'td')
      for (let j = 0; j < n; j++) { const u = -W / 2 + j * w; if (j === 2 || j === 6) { o1('song', -2.17, u + 1.4, u + 6.4, y, y + 2.6, '#8a8a80'); continue } o1('chopduong', -2.16, u + .7, u + 1.8, y, y + 2.4); o1('chopduong', -2.16, u + w - 1.8, u + w - .7, y, y + 2.4); for (const v of [2.3, 4.3]) o1('nhomtrang', -2.16, u + v, u + v + 1.4, y + .95, y + 2.4, '#ffffff', 'cuasang'); o1('chopduong', -11.23, u + 1.4, u + 3, y + 1, y + 2.4); o1('chopduong', -11.23, u + 4.8, u + 6.4, y + 1, y + 2.4) }
      if (i) lanCan('xay', 0, y, -W / 2 + .1, W / 2 - .1, '#ece4cf', .9)
    }); yield
  }
  t.dat(m, () => maiNha(W + .3, 11.6, .45 + 10.5, { k: 'ngoi', vn: 'ngoimoi', h: 2.2, ra: .4, c: '#d9a08c' }, 'moc', '#e7d49a')); t.chan(m, -11.2, -2, -W / 2, W / 2, 0, 3); for (let j = 0; j <= n; j++) t.chan(m, -.15, .15, -W / 2 + j * w - .15, -W / 2 + j * w + .15, 0, 3); t.chan(m, -.1, .1, -W / 2, W / 2, 0, .9); yield
}

// nhà xe mái tôn xanh: khung m, x 0..-B, u ±L/2
const nhaXe = (t, m, B, L, sl, c = '#3b6ca8') => {
  const n = Math.round(L / 4)
  t.dat(m, () => { hop('ximang', -B, 0, 0, .05, -L / 2, L / 2, '#b9b4a6', 'd'); for (let i = 0; i <= n; i++) { const u = -L / 2 + .15 + (L - .3) * i / n; ong('kim', [-B + .2, 0, u], [-B + .2, 2.35, u], .05, '#8a9094', 6); ong('kim', [-.3, 0, u], [-.3, 2.75, u], .05, '#8a9094', 6); ong('kim', [-B, 2.33, u], [.1, 2.8, u], .04, '#8a9094', 4) } tonSong(-B - .2, 2.42, .3, 2.92, -L / 2 - .2, L / 2 + .2, c, { b: .5 }) })
  for (let i = 0; i <= n; i++) for (const x of [-B + .2, -.3]) { const u = -L / 2 + .15 + (L - .3) * i / n; t.chan(m, x - .06, x + .06, u - .06, u + .06, 0, 2.6) }
  const MX = ['#c8322a', '#2f62b0', '#3f8a5a', '#8a4a9a', '#e0a02a', '#4a4f56', '#d86a9a']; for (let i = 0; i < sl; i++) { if ((i * 7) % 11 === 3) continue; const u = -L / 2 + .7 + (L - 1.4) * i / (sl - 1), q = m.clone().multiply(new T.Matrix4().makeTranslation(-B / 2 - .1, .05, -u)).multiply(new T.Matrix4().makeRotationY(PI / 2 + ng(-.1, .1))); q.mau = new T.Color(MX[(i * 5) % 7]); t.them('xedap', q) }
  t.chan(m, -B / 2 - .95, -B / 2 + .75, -L / 2 + .4, L / 2 - .4, 0, 1)
}
const bonCay = (t, b, u, loai, z, q, r = 1) => { const m = F(b, u); t.dat(m, () => { const n = 8; for (let i = 0; i < n; i++) { const a = i / n * 2 * PI, c = (i + 1) / n * 2 * PI, P = (k, y, w) => [Math.cos(w) * k, y, Math.sin(w) * k]; tu('son', P(r, 0, c), P(r, 0, a), P(r, .36, a), P(r, .36, c), i % 2 ? '#e9e4d6' : '#d9d3c4'); tu('son', P(r, .36, c), P(r, .36, a), P(r - .16, .36, a), P(r - .16, .36, c), '#efeadd'); tu('dat', P(r - .16, .3, c), P(r - .16, .3, a), [0, .34, 0], [0, .34, 0], '#7d6a4c', [0, 0, .2, 0, .1, .2, .1, .2]) } }); t.cay(loai, m, z, q, 0); t.chan(m, -r * .8, r * .8, -r * .8, r * .8, 0, 1.2) }
const gheDa = (t, b, u, q = 0) => { const m = F(b, u, q); t.dat(m, () => { hop('son', -.22, .22, .4, .47, -.72, .72, '#cfc8b8'); for (const v of [-.5, .5]) hop('son', -.17, .17, 0, .4, v - .08, v + .08, '#b9b2a2', 'td'); hop('son', -.26, -.18, .47, .86, -.72, .72, '#cfc8b8') }); t.chan(m, -.26, .22, -.72, .72, 0, .8) }

const nenDat = (t, k, u0, u1, b0, b1, y, c) => t.dat(F(), () => tu(k, [-b0, y, -u0], [-b0, y, -u1], [-b1, y, -u1], [-b1, y, -u0], c))
const HS = () => ({ ao: '#f4f4f0', quan: '#22304a', k: .88 })
export const DC = { u: 12, b: 63 } // sân đá cầu

khoiXa(F(), -SAU, -COT, U0, U1, 7.6, '#e9dcb4', '#b0604a', 'ngoi', 2.1); khoiXa(F(71, 33, -PI / 2), -11.2, 0, -35.5, 35.5, 10.9, '#ead694', '#a5604a', 'ngoi', 2.2)
khoiXa(F(13, -28), 0, 3.2, -14, 14, 2.6, '#7f8a94', '#3b6ca8'); khoiXa(F(44, -46.4), -29, 29, -1.8, 1.8, 2.6, '#7f8a94', '#3b6ca8')
khoiXa(F(8.5, -28), -.1, .1, -22, 22, 1.95, '#a7a59d', '#b9b4a6'); khoiXa(F(8.5, 23), -.1, .1, -17.5, 17.5, 1.95, '#a7a59d', '#b9b4a6'); for (const e of [-1, 1]) khoiXa(F(8.5, e * 2.98), -.5, .5, -.5, .5, 5.4, DO_GACH, CAM); khoiXa(F(8.5), -.2, .2, -2.5, 2.5, 5.2, DO_GACH, CAM)
// mặt sân [chất, u0, u1, b0, b1, cao, màu], chỗ trồng cây [b, u, loại, cỡ], bồn cây [b, u]; toàn cảnh cũng đọc
export const NEN_SAN = [['via', -5.4, 5.4, 5.8, 9.6, .016, '#cfcabd'], ['via', -2.7, 2.7, 9.6, 45, .02, '#d2cdc0'], ['co', -49, -2.7, 9, 45, .008, '#b9b68a'], ['co', 2.7, 41, 9, 45, .008, '#b9b68a'], ['via', -49, 33.4, 45, 76.5, .014, '#d8d0bd'], ['dat', -49, 45, 86, 108, .006, '#a8a07a'], ['via', 21, 33.4, 76.5, 96, .012, '#c9c3b4'], ['via', -54.5, -50.2, 5, 112, .012, '#bfb9ab']]
export const CAY_SAN = [[17, -9.6, 'xoai', .7], [30, -7.6, 'xoai', .8], [40, -10, 'phuong', .7], [38, 8, 'phuong', .8], [15, 34, 'xoai', .9], [30, 37, 'bang', .9], [40, 36, 'xoai', .85], [42, -43, 'xoai', .8], [96, -20, 'xoai', 1], [99, 6, 'phuong', .9], [94, -44, 'xoai', .9]]
export const BON = []
for (const b of [49.5, 58, 67.5]) for (let u = -42; u <= 29; u += 8.6) { const v = u + (b > 57 && b < 60 ? 3.6 : 0); if (Math.abs(v) < 5 || v > 30 || b > 48 && b < 72 && v > 6.4 && v < 18.6 || b > 60 && v > -9 && v < 4) continue; BON.push([b, v]) }
const xa = dungXa('truong')
khuMoi({
  ma: 'c2_truong', hop: hopS([[222, -8], [222, -108], [318, -8], [318, -108]]), gan: 80, xa: 135,
  *dung(q) {
    gieo(4242); const t = moTho(q)
    // mặt sân
    for (const q of NEN_SAN) nenDat(t, ...q); yield
    cong(t); yield
    // bó vỉa hai bên lối, hai hàng cau vua
    t.dat(F(), () => { for (const e of [-1, 1]) hop('ximang', -44.6, -11.6, 0, .17, e > 0 ? 2.7 : -2.86, e > 0 ? 2.86 : -2.7, '#b3ada0', 'd') })
    for (let i = 0; i < 9; i++) for (const e of [-1, 1]) { const b = 13 + i * 3.7, z = .92 + ((i * 5 + (e > 0 ? 3 : 0)) % 7) * .025; t.them('cauvua', F(b, e * 3.75).multiply(new T.Matrix4().makeRotationY(i * 1.9 + e)).multiply(new T.Matrix4().makeScale(z, z, z))); t.chan(F(b, e * 3.75), -.24, .24, -.24, .24, 0, 2.8) } yield
    // tường rào quanh trường
    tuongRao(t, 8.5, -27.4, 43.9); tuongRao(t, 8.5, 23.2, 35.4); yield
    tuongRao(t, 58.3, -49.4, 99.6, 1); tuongRao(t, 21.6, 41, 26.2, 1); tuongRao(t, 108, -2.2, 94.4); tuongRao(t, 34.8, 37.4, 7.4); yield
    // phòng bảo vệ
    t.dat(F(10.9, -9.8, PI), () => { hop('ximang', -3.6, .2, 0, .15, -2.1, 2.1, '#b3aea2', 'd'); const cc = '#f0e0b0'; tuong('son', 0, -2, 0, 2, .15, 2.95, cc); tuong('son', -3.4, -2, 0, -2, .15, 2.95, cc); tuong('son', 0, 2, -3.4, 2, .15, 2.95, cc); tuong('son', -3.4, 2, -3.4, -2, .15, 2.95, cc); hop('son', -3.8, .6, 2.95, 3.1, -2.3, 2.3, '#d8d2c2'); o1('chopduong', .02, -1.6, -.7, .15, 2.3); o1('nhomtrang', .02, .1, 1.6, 1, 2.2, '#ffffff', 'cuasang'); anh('p10', .03, -.5, .5, 2.42, 2.66) })
    t.dat(F(12.6, -7.78, -PI / 2), () => { o1('nhomtrang', .03, -.8, .8, 1, 2.2, '#ffffff', 'cuasang') }); t.chan(F(10.9, -9.8, PI), -3.4, 0, -2, 2, 0, 3); yield
    // nhà xe mái xanh
    nhaXe(t, F(9.6, -28.4, PI), 3.4, 27, 34); yield; nhaXe(t, F(44, -48.6, PI / 2), 3.6, 56, 60); yield
    t.dat(F(9.6, -28.4, PI), () => anh('p11', -3.5, -.9, .9, 2.0, 2.4)); yield
    yield* dayLop(t); yield* day3(t)
    // bục chào cờ, cột cờ
    t.dat(F(66, -3), () => { for (const [r, y, h] of [[1.7, 0, .22], [1.2, .22, .22], [.7, .44, .24]]) hop('son', -r, r, y, y + h, -r, r, '#c9b8a4', 'd'); ong('kim', [0, .68, 0], [0, 11.6, 0], .06, '#dfe3e5', 8, .035); cau('kim', 0, 11.7, 0, .09, '#d9a63a') }); t.them('co', F(66, -3).multiply(new T.Matrix4().makeRotationY(-.6)).multiply(new T.Matrix4().makeTranslation(1.02, 10.7, 0)).multiply(new T.Matrix4().makeScale(2, 2, 2))); t.chan(F(66, -3), -1.7, 1.7, -1.7, 1.7, 0, 1.2); yield
    // cây trong sân, bồn trắng
    const CAY_ = ['bang', 'phuong', 'xoai', 'bang', 'phuong']; let k = 0
    for (const [b, v] of BON) { bonCay(t, b + ng(-1, 1), v, CAY_[k % 5], ng(.72, .98), k * 1.7); k++; if (k % 4 === 0) yield }
    for (const [b, u, l, z] of CAY_SAN) t.cay(l, F(b, u), z, u); yield
    // vòng cỏ tròn có hàng rào cây thấp, chậu đào giữa
    t.dat(F(24, 19), () => { const n = 24; for (let i = 0; i < n; i++) { const a = i / n * 2 * PI, c = (i + 1) / n * 2 * PI, P = (r, y, w) => [Math.cos(w) * r, y, Math.sin(w) * r]; tu('co', P(8, .03, c), P(8, .03, a), [0, .03, 0], [0, .03, 0], '#a9c878', [Math.cos(c) * 3, Math.sin(c) * 3, Math.cos(a) * 3, Math.sin(a) * 3, 0, 0, 0, 0]); if (i % 6) { const w = (a + c) / 2; cau('tron', Math.cos(w) * 8, .22, Math.sin(w) * 8, .62, i % 2 ? '#3f7a35' : '#4b8a3f', .62, 6) } } }); yield
    // sân bóng chuyền và hố nhảy xa
    nenDat(t, 'via', -38, -12, 18, 34, .024, '#c4b8a0'); t.dat(F(), () => { const l = (u0, u1, b0, b1) => tu('son', [-b0, .03, -u0], [-b0, .03, -u1], [-b1, .03, -u1], [-b1, .03, -u0], '#f2f2ea'); l(-34, -16, 21.5, 21.6); l(-34, -16, 30.4, 30.5); for (const u of [-34, -28, -25.05, -22, -16.1]) l(u, u + .1, 21.5, 30.5); for (const b of [21, 31]) ong('kim', [-b, 0, -25], [-b, 2.45, -25], .05, '#c8322a', 7); tu('luoi', [-21.1, 1.45, 25], [-30.9, 1.45, 25], [-30.9, 2.4, 25], [-21.1, 2.4, 25], '#e9e9e4', oLuoi('mat')); hop('ximang', -42.6, -38.4, 0, .1, -34, -26, '#b9b4a6', 'd'); tu('dat', [-38.6, .11, 33.8], [-38.6, .11, 26.2], [-42.4, .11, 26.2], [-42.4, .11, 33.8], '#e0cfa0') }); for (const b of [21, 31]) t.chan(F(b, -25), -.08, .08, -.08, .08, 0, 2.4); t.chan(F(26, -25), -5, 5, -.05, .05, 1.44, 1.59); yield
    // vạch sân đá cầu
    t.dat(F(), () => { const n = 20, r = 3; for (let i = 0; i < n; i++) { const a = i / n * 2 * PI, c = (i + 1) / n * 2 * PI, P = (k, w) => [-DC.b + Math.cos(w) * k, .025, -DC.u + Math.sin(w) * k]; tu('son', P(r, c), P(r, a), P(r - .09, a), P(r - .09, c), '#f2f2ea') } }); yield
    // ghế đá, chậu quất trước hiên, trống trường, cờ dây
    for (const [b, u, q] of [[46.4, -14, PI], [46.4, -24, PI], [46.4, 12, PI], [54, 20.4, PI / 2], [73.4, -20, 0], [73.4, 10, 0], [36, 12, 0], [14, 6.4, -PI / 2]]) gheDa(t, b, u, q); yield
    for (const [u, i] of [[-22, 1], [-8, 2], [-.4, 3], [12.6, 4]]) { tetCay(t, ST + u, -75.2, i, 1.5); yield }
    t.dat(F(78.2, 4.2), () => { for (const v of [-.45, .45]) for (const x of [-.35, .35]) ong('ximang', [x, Y1, v], [x * .6, 1.35, v], .035, '#7d4526', 5); ong('son', [0, 1.55, -.5], [0, 1.55, .5], .46, '#b3261f', 14); for (const v of [-.505, .505]) ong('son', [0, 1.55, v - .01], [0, 1.55, v + .01], .43, '#e9d8b0', 14, .43); for (const v of [-.51, .52]) { const n = 12; for (let i = 0; i < n; i++) { const a = i / n * 2 * PI, c = (i + 1) / n * 2 * PI; tu('son', [Math.cos(a) * .43, 1.55 + Math.sin(a) * .43, -v], [Math.cos(c) * .43, 1.55 + Math.sin(c) * .43, -v], [0, 1.55, -v], [0, 1.55, -v], '#ead9b2') } } }); yield
    t.dat(new T.Matrix4(), () => { const p = (b, u, y) => V(0, y, 0).applyMatrix4(F(b, u)); for (const [a, b] of [[p(66, -3, 9), p(77.4, -20, 7.4)], [p(66, -3, 9), p(77.4, 14, 7.4)], [p(66, -3, 9), p(46, -22, 4)], [p(66, -3, 9), p(46, 20, 4)]]) D.nheo(a, b, .7, 24) }); yield
    t.dat(F(COT - .4), () => { for (const u of [-31, -19, -11, -3, 9, 17]) for (const y of [3.7]) DO.denLong(.16, u, y, 1.2); for (const u of [-39, -7, 17]) DO.co(.1, u, 6.4) }); yield
    // học sinh, thầy cô, bác bảo vệ
    for (const [b, u, q, o] of [[67.6, 13.8, .5, { ...HS() }], [66.6, 14.6, -2.6, { ...HS(), ao: '#c8322a' }], [46, -23.6, -PI / 2, { ...HS(), ngoi: 1 }], [46, -24.4, -PI / 2, { ...HS(), ngoi: 1 }], [47.4, 3.4, 2, HS()], [48, 4.1, -1, HS()], [71, 6, .4, { ...HS(), ao: '#2f62b0' }], [70.4, 6.8, 3, HS()], [40, -1, -PI / 2, HS()], [39.4, .1, -PI / 2, HS()], [11.4, -7, PI / 2, { ao: '#4a6a4a', quan: '#2a3a2a', tay: 1 }], [73, -6, PI / 2, { ao: '#d8486a', dai: 1 }], [27, -20, .4, { ...HS(), ao: '#c98b2f' }], [24, -29, PI, { ...HS(), ao: '#2f62b0' }]]) { t.nguoi(F(b, u, q), o); yield }
    dang.quet = true; yield* t.xong()
  },
  hienXong() { dang.quet = false; dangCam() }, don() { dang.quet = false },
}, xa)
NOI_THEM.push({ ten: 'Nhà lồng Chợ Gạo', s: A6 + 111, d: 1.5, y: 90, nhom: 'Đường lên trường cấp 2' }, { ten: 'Trường cấp 2', s: A6 + ST, d: 1.5, y: 90, nhom: 'Đường lên trường cấp 2' }, { ten: 'Sân trường cấp 2', s: A6 + ST, d: -47, y: 90, nhom: 'Đường lên trường cấp 2' })
