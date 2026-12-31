// Khu chợ Viềng đêm: cổng, phố hàng hai dãy, vườn cây giống, ngõ đồ xưa thắp đèn dầu, bãi gửi xe, mái phủ viền đèn ở xa.
// Hàng, bạt, đèn, cổng dựng theo ảnh báo năm 2024-2026 (xem CHO-VIENG.md). Mặt bằng rút gọn, tự xếp. Chỉ dựng khi đang chơi chương 17.
import * as T from 'three'
import * as D from './main.js'
import { dangKy, boKhu } from './khu_vuc.js'
import { DI_XA } from './dang_ky.js'
import { Xay, van, BIEN, ngau } from './c17_xay.js'
import { xeGon, mauXe } from './c17_dam.js'
const PI = Math.PI, V = (x, y, z) => new T.Vector3(x, y, z)
export const X0 = 744, X1 = 918, Z0 = 530, Z1 = 636, ZT = 580 // hộp khu, tim phố
export const HOP = [X0, Z0, X1, Z1]
export const DANG = { mo: false }                          // đang trong chương 17
// chỗ đi được: phố, cửa chợ và bãi xe, vườn cây, ngõ đồ xưa; trừ các ô có hàng
const DI = [[750, 577, 886, 583], [883, 558, 914, 583], [837.2, 548, 850.8, 578], [805.6, 582, 811.4, 627]]
const VUONG = [[842.2, 552, 845.8, 572.5], [893.5, 560.6, 911, 565.4], [893.5, 569.6, 911, 574.2], [750, 577, 752, 583]]
export const diDuoc = (x, z, e = .28) => DI.some(r => x > r[0] + e && x < r[2] - e && z > r[1] + e && z < r[3] - e) && !VUONG.some(r => x > r[0] - e && x < r[2] + e && z > r[1] - e && z < r[3] + e)
DI_XA.push({ x0: X0, z0: Z0, x1: 1400, z1: Z1 })
window.setTimeout(() => window.LANG.DTD.CAM.push((x, z) => x > X0 - 4 && x < 1404 && z > Z0 && z < Z1 && (!DANG.mo || !diDuoc(x, z))), 0)
// chỗ của các quầy mua được: [x, z đứng, hướng nhìn vào quầy]
export const QUAY = { cay: { x: 840.4, z: 562, n: [841.4, 564.6] }, bo: { x: 823.2, z: 578, n: [823.9, 574.3] }, may: { x: 867, z: 581.9, n: [868.9, 583.2] }, xua: { x: 807, z: 604.4, n: [804.6, 604.5] }, che: { x: 789, z: 578, n: [788.6, 575] }, keo: { x: 797, z: 582, n: [797, 586] } }
export const XE_MINH = { x: 890.6, z: 567.5 }

const TRANG = [1, .96, .86], VANG = [1, .72, .36], DAU = [1, .56, .2], DO = [1, .22, .1], TIM = [.8, .5, 1]
const HO = '#d29a38', HO2 = '#b07a28', DOTHAM = '#c8202a'

// ===== các loại hàng: gốc giữa mép trước quầy, +z ra phố, w bề ngang =====
const doTre = (b, x, y, z, s, R) => { const k = R() * 4 | 0; if (k < 2) b.tien([[.02, 0], [.12, .1], [.17, .32], [.13, .6], [.06, .76], [.1, .84]], x, y - .84 * s, z, R.lay([HO, '#e0ac4a', '#c48c30']), 7, 'dan', s); else if (k === 2) b.tien([[.2, 0], [.19, .1], [.08, .42], [.05, .5]], x, y - .5 * s, z, '#e0b050', 8, 're', s); else b.tien([[.1, 0], [.15, .12], [.11, .26], [.13, .3]], x, y - .3 * s, z, HO, 7, 'dan', s); if (R() < .6) { b.hop(.11 * s, .05, .02, x, y - .2 * s, z + .17 * s, '#e0202c'); b.tam([x - .02, y - .36 * s, z + .17 * s], [x + .02, y - .36 * s, z + .17 * s], [x + .02, y - .2 * s, z + .17 * s], [x - .02, y - .2 * s, z + .17 * s], '#e0202c') } }
const HANG = {
  dan(b, w, R, L) { for (let j = 0; j < 3; j++) for (let i = 0; i < 8; i++) doTre(b, -w / 2 + .5 + i * (w - 1) / 7 + R.r(-.1, .1), 2.42 - j * .1, -.35 - j * .75, R.r(.75, 1.2), R); b.hop(w - .5, .5, 1.1, 0, .25, -1.1, '#d9481f'); for (let i = 0; i < 16; i++) { const x = R.r(-w / 2 + .5, w / 2 - .5), z = R.r(-1.5, -.65), s = R.r(.7, 1.3); b.tien([[.09, 0], [.15, .1], [.12, .2], [.14, .22]], x, .5, z, R.lay([HO, '#e4b458', HO2]), 7, 'dan', s); if (i % 3 === 0) b.hop(.1, .05, .04, x, .5 + .17 * s, z + .13 * s, '#e0202c') } },
  bo(b, w, R, L) {
    b.hop(w - .4, .8, 1.15, 0, .4, -.85, '#9c1a20'); b.tam([-w / 2 + .2, .815, -.28], [w / 2 - .2, .815, -.28], [w / 2 - .2, .815, -1.42], [-w / 2 + .2, .815, -1.42], '#b8b2a4')
    // bê thui nằm trên bàn: mình, cổ, đầu, bốn chân co
    b.khung(new T.Matrix4().makeRotationZ(PI / 2).setPosition(.3, 1.08, -.9), () => b.tien([[.02, 0], [.19, .06], [.25, .25], [.23, .5], [.27, .8], [.25, 1.05], [.14, 1.22], [.03, 1.27]], 0, 0, 0, '#d8b078', 10, 'da', 1, .82)); b.ong([.18, 1.14, -.9], [.52, 1.38, -.8], .17, .105, '#d0a468', 8, 'da')
    b.cau(.62, 1.44, -.77, .125, '#d8a868', [1.15, .95, .85], 8, 'da'); b.ong([.66, 1.43, -.76], [.88, 1.33, -.68], .092, .062, '#c89458', 7, 'da'); b.cau(.89, 1.325, -.675, .064, '#8a5a34', [.7, .9, 1], 6); for (const e of [-1, 1]) b.cau(.57, 1.5, -.79 + e * .13, .06, '#b88448', [.5, .55, 1.3], 5, 'da')
    for (const [x, z, d] of [[.12, -.62, .2], [.02, -1.14, .2], [-.82, -.62, .16], [-.86, -1.12, .16]]) { b.ong([x, 1.0, z], [x + d, .9, z + .05], .085, .05, '#c08a4c', 6, 'da'); b.ong([x + d, .9, z + .05], [x - .1, .86, z + .1], .048, .03, '#a87440', 5, 'da') }
    for (let i = 0; i < 9; i++) { const x = i < 5 ? -w / 2 + .5 + i * .27 : w / 2 - 1.5 + (i - 5) * .3; b.cau(x, .87, -.5 - (i % 2) * .42, R.r(.12, .16), i % 3 ? '#c8b8b0' : '#c8a090', [1.1, .42, .95], 7, 'thit') }
    for (let i = 0; i < 5; i++) { const x = -w / 2 + .5 + i * .62; b.ong([x, 2.25, -1.55], [x, 2.05, -1.55], .01, .01, '#555', 3); b.tien([[.02, 0], [.085, .1], [.1, .3], [.06, .55], [.03, .68]], x, 1.4, -1.55, i % 2 ? '#c0b0a8' : '#c09c90', 7, i === 2 ? 'da' : 'thit', 1, .7) } b.hop(w - .6, .04, .04, 0, 2.27, -1.55, '#777')
    b.hop(.3, .12, .3, w / 2 - .55, .88, -1.1, '#d8dce0'); b.tien([[.02, 0], [.17, .02]], w / 2 - .55, .95, -1.1, '#cfd3d6', 9); b.tien([[.17, 0], [.17, .1]], -w / 2 + .5, .82, -1.15, '#7a5228', 9, 'go')
  },
  dao(b, w, R) { b.hop(w - .3, .74, 1.7, 0, .37, -1.05, '#c93a1c'); b.tam([-w / 2 + .15, .755, -.2], [0, .755, -.2], [0, .755, -1.9], [-w / 2 + .15, .755, -1.9], '#fff', 'dao'); b.tam([0, .755, -.2], [w / 2 - .15, .755, -.2], [w / 2 - .15, .755, -1.9], [0, .755, -1.9], '#fff', 'kim'); for (let i = 0; i < 6; i++) { const x = w / 2 - .3 - i * .11; b.ong([x, 0, -.02], [x - .2, 1.35, -2.2], .016, .014, '#8a6238', 4); b.hop(.2, .02, .13, x - .2, 1.36, -2.2, '#6a7074') } for (let i = 0; i < 6; i++) b.hop(R.r(.18, .3), R.r(.12, .22), .2, R.r(-w / 2 + .4, w / 2 - .4), .86, R.r(-1.8, -1.4), R.lay(['#2a2c30', '#e2b020', '#2a5a9a', '#8a9096'])) },
  keo(b, w, R) { for (let j = 0; j < 3; j++) { const z = -.45 - j * .5, h = .62 + j * .26; b.hop(w - .4, h, .5, 0, h / 2, z, '#e8562a'); for (let i = 0; i < 9; i++) { const x = -w / 2 + .5 + i * (w - 1) / 8; if (j < 2 && i % 2) b.hop(.34, .1, .3, x, h + .05, z, '#c88a3c', 'da', 'da'); else b.hop(.36, R.r(.12, .3), .3, x, h + .1, z, '#fff', 'keo') } } for (let i = 0; i < 7; i++) b.tam([-w / 2 + .5 + i * .8, 1.6, -1.9], [-w / 2 + 1.1 + i * .8, 1.6, -1.9], [-w / 2 + 1.1 + i * .8, 2.2, -1.9], [-w / 2 + .5 + i * .8, 2.2, -1.9], '#fff', 'keo') },
  bong(b, w, R) { b.hop(w - .8, .6, 1, 0, .3, -.8, '#2f62b8'); for (let i = 0; i < 22; i++) { const x = R.r(-w / 2 + .5, w / 2 - .5), y = R.r(1.6, 2.7), z = R.r(-1.3, .1); b.cau(x, y, z, R.r(.15, .22), R.lay(['#e23b46', '#f2c21c', '#3f9ae0', '#e85a9a', '#5ac05a', '#f08a2a', '#e8c040']), [1, 1.15, 1], 7); if (i % 3 === 0) b.ong([x, y - .2, z], [x * .4, .7, -.8], .004, .004, '#ddd', 3) } for (let i = 0; i < 14; i++) b.hop(.14, R.r(.14, .26), .1, -w / 2 + .7 + i * (w - 1.4) / 13, .7, R.r(-1.1, -.5), R.lay(['#e23b46', '#f2c21c', '#3f9ae0', '#e85a9a', '#fff'])) },
  nuong(b, w, R, L) { b.hop(w - 1, .75, .9, 0, .37, -.8, '#8a9096'); b.hop(1.3, .2, .5, -.6, .84, -.7, '#3a3a3a', 'trang', 'lua'); for (let i = 0; i < 8; i++) b.ong([-1.15 + i * .16, .98, -.9], [-1.15 + i * .16, .98, -.5], .035, .035, i % 3 ? '#e8b83a' : '#c8582a', 5); for (let i = 0; i < 10; i++) b.ong([.4 + i % 5 * .2, .79, -.6 - (i / 5 | 0) * .3], [.4 + i % 5 * .2, .84, -.42 - (i / 5 | 0) * .3], .05, .05, R.lay(['#c8582a', '#d8a04a', '#a8421c']), 5); b.tien([[.16, 0], [.2, .3], [.2, .34]], w / 2 - 1, .75, -1, '#b8bec2', 9) },
  lan(b, w, R) { for (let j = 0; j < 3; j++) { b.hop(w - .4, .28 + j * .2, .5, 0, (.28 + j * .2) / 2, -.45 - j * .6, '#c8a878', 'go'); for (let i = 0; i < 11; i++) { const x = -w / 2 + .45 + i * (w - .9) / 10 + R.r(-.08, .08), y = .28 + j * .2; b.tien([[.07, 0], [.1, .14]], x, y, -.45 - j * .6, '#f0ece4', 6); b.la(x, y + .1, -.45 - j * .6, .62, .85, 'lan', 2, R() < .25 ? '#fff6c0' : '#fff', R.r(0, 1.5)) } } },
  che(b, w, R) { b.hop(1.3, .06, .7, 0, .46, -.7, '#8a6238', 'go'); for (const x of [-.55, .55]) for (const z of [-.95, -.45]) b.ong([x, 0, z], [x, .45, z], .03, .025, '#6b4826', 4); b.tien([[.09, 0], [.12, .06], [.1, .15], [.04, .19], [.02, .22]], -.25, .49, -.7, '#7a4a2a', 9); b.ong([-.14, .56, -.7], [-.04, .64, -.7], .02, .012, '#7a4a2a', 5); for (let i = 0; i < 5; i++) b.tien([[.018, 0], [.032, .05]], .05 + i * .1, .49, -.6 - (i % 2) * .16, '#eef0ea', 6); b.tien([[.08, 0], [.08, .3], [.05, .36], [.05, .42]], .5, .49, -.85, '#c8202a', 9); for (const [x, z] of [[-1.3, -.3], [-1.5, -1], [1.3, -.4], [1.45, -1.1], [-.4, .1], [.5, .1], [2.2, -.7]]) { b.hop(.3, .05, .3, x, .25, z, R.lay(['#2a62b0', '#c8202a'])); for (const p of [-1, 1]) b.hop(.03, .23, .26, x + p * .12, .12, z, '#1f4a8a') } b.hop(1.1, .8, .5, 1.9, .4, -1.9, '#a07848', 'go'); b.tien([[.13, 0], [.15, .3], [.05, .36]], 1.9, .8, -1.9, '#b8bec2', 9) }
}
const TEN = { dan: BIEN.dan, bo: BIEN.bo, dao: BIEN.nong, keo: BIEN.keo, nuong: BIEN.an, che: BIEN.che, lan: BIEN.cay }
const BAT_M = { dan: ['#2f5fae', 'trang'], bo: ['#c85a1a', 'trang'], dao: ['#b8521a', 'trang'], keo: ['#b8b8b8', 'sockx'], bong: ['#c0c0c0', 'sockx'], nuong: ['#2f8f7a', 'trang'], che: ['#8a8f86', 'trang'], lan: ['#98a4aa', 'trang'] }
// một gian: cọc, bạt mái võng, bạt sau lưng, biển, bóng đèn, hàng
const gian = (b, S, den, loai, w, R) => {
  const h = 2.95 + R.r(-.15, .25), h2 = h - .55, [m, o] = BAT_M[loai]
  for (const x of [-w / 2 + .08, w / 2 - .08]) { b.ong([x, 0, .5], [x, h, .5], .035, .03, '#8a7a58', 5); b.ong([x, 0, -2.6], [x, h2, -2.6], .035, .03, '#8a7a58', 5) }
  b.bat([-w / 2, h, .85], [w / 2, h, .85], [w / 2, h2, -2.7], [-w / 2, h2, -2.7], m, o, 4, 2, R.r(.16, .3)); b.tam([-w / 2, .1, -2.65], [w / 2, .1, -2.65], [w / 2, h2, -2.65], [-w / 2, h2, -2.65], R.lay(['#1f3f78', '#5a626c', '#2a4c64', '#3a3f48']), R() < .4 ? 'sockx' : 'trang')
  if (TEN[loai]) { const q = Math.min(w * .82, 4.6), y = h - .42; b.hop(q + .06, q * .164 + .06, .05, 0, y, .78, '#333'); b.tam([-q / 2, y - q * .082, .82], [q / 2, y - q * .082, .82], [q / 2, y + q * .082, .82], [-q / 2, y + q * .082, .82], '#fff', TEN[loai]) }
  const nd = w > 5 ? 2 : 1; for (let i = 0; i < nd; i++) den((i - (nd - 1) / 2) * w * .5, h2 - .1, -.75, R() < .62 ? TRANG : VANG, 2.6, .075)
  HANG[loai](b, w, R)
}
const denDau = (b, S, den, x, y, z) => { b.tien([[.055, 0], [.06, .015], [.025, .03], [.05, .06], [.05, .1], [.022, .125]], x, y, z, '#7a8a5a', 7); b.tien([[.02, .125], [.04, .17], [.03, .22], [.02, .3]], x, y, z, '#e8c890', 6); den(x, y + .19, z, DAU, 1.5, .02, 1) }

const tao = function* (khu) {
  const { m, s } = van(), R = ngau(2027), DEN = [], S = new Xay(), KH = [], QS = [] // QS: chỗ có quầng sáng [x,y,z,r,g,b,cỡ]
  const moi = () => { const b = new Xay(); KH.push(b); return b }
  let nay = null; const MT = V(0, 0, 0)
  const den = (x, y, z, mau, manh, r = .07, lua = 0) => { MT.set(x, y, z); if (nay.t) MT.applyMatrix4(nay.t); DEN.push([MT.x, MT.y, MT.z, ...mau, manh]); const c = new T.Color(Math.min(1, mau[0] * 1.1), Math.min(1, mau[1] * 1.12), Math.min(1, mau[2] * 1.15)); if (lua) S.cau(MT.x, MT.y, MT.z, r, '#ffd070', [1, 2, 1], 5); else S.cau(MT.x, MT.y, MT.z, r, c, [1, 1.2, 1], 6); QS.push([MT.x, MT.y, MT.z, ...mau, lua ? .34 : r > .1 ? .7 : .85, lua]) }
  // ----- hai dãy hàng dọc phố
  const DAY = [
    [-1, 880, ['keo', 'dan', 'nuong', 'lan', 'bong'], [852, 6]], [-1, 834.6, ['dao', 'bo', 'bo', 'dan', 'keo', 'nuong', 'che', 'dan', 'bo', 'dao', 'bong', 'keo', 'lan']],
    [1, 881, ['nuong', 'dao', 'dan', 'keo', 'bo', 'dao', 'lan', 'bong', 'dan', 'keo', 'dao']], [1, 804, ['keo', 'dan', 'dao', 'bo', 'nuong', 'dan', 'bong', 'dao', 'keo']]]
  const HAN = { '-1': [[822, 'bo'], [789, 'che']], 1: [[866, 'dan'], [797, 'keo']] }
  for (const [ben, x1, ds] of DAY) {
    const moc = ben < 0 && x1 > 850 ? 852.4 : ben > 0 && x1 > 850 ? 813.4 : 752.5; let x = x1, i = 0, b = null, dau = 1e9
    while (x > moc + 3.2) {
      let w = Math.min(R.r(5.2, 6.4), x - moc), loai = ds[i++ % ds.length]; const h = HAN[ben].find(q => q[0] < x && q[0] > x - 9.5); if (h) { if (x - h[0] < 5.2) { w = Math.min(6.2, (x - h[0]) * 2); loai = h[1] } else w = Math.min(w, x - h[0] - 3) } else if (loai === 'che') loai = 'keo'
      if (!b || dau - x > 26) { b = moi(); dau = x } nay = b; const X = x - w / 2
      b.dat(X, 0, ZT + ben * 3.75, ben < 0 ? 0 : PI, 1, () => gian(b, S, den, loai, w - .15, R)); x -= w; yield
    }
  }
  // ----- cổng: hai trụ, băng chữ, cờ ngũ sắc, dây cờ
  { const b = nay = moi(), x = 885.5; for (const z of [575.6, 584.4]) { b.hop(1.1, 6.2, 1.1, x, 3.1, z, '#c8161e'); b.hop(1.16, .2, 1.16, x, 6.1, z, '#ffd83a'); b.hop(1.14, .12, 1.14, x, .9, z, '#ffd83a'); for (let j = 0; j < 4; j++) b.la(x + .58, 1.3 + j * 1.05, z, .8, .8, 'hoa', 1, '#fff', PI / 2) } b.hop(.9, 1.75, 9.9, x, 6.6, 580, '#c8161e'); for (const s of [1, -1]) b.tam([x + s * .47, 5.85, 580 + s * 4.8], [x + s * .47, 5.85, 580 - s * 4.8], [x + s * .47, 7.35, 580 - s * 4.8], [x + s * .47, 7.35, 580 + s * 4.8], '#fff', BIEN.cong)
    for (let i = 0; i < 9; i++) { const z = 575.6 + i * 1.1; S.cau(x + .5, 7.56, z, .06, '#fff0b0', [1, 1, 1], 5); S.cau(x - .5, 7.56, z, .06, '#fff0b0', [1, 1, 1], 5) } den(x + 1.6, 5.4, 577, VANG, 4, .09); den(x + 1.6, 5.4, 583, VANG, 4, .09); den(x - 1.6, 5.2, 580, TRANG, 3.4, .09)
    for (const [cx, z] of [[888.5, 574.6], [888.5, 585.4], [896, 585.6], [904, 585.6], [912, 585.6]]) { b.ong([cx, 0, z], [cx, 6, z], .045, .03, '#c8b890', 5); for (const [i, c] of ['#2f62b8', '#e8c030', '#c8202a', '#3f9a50', '#fff4d0'].entries()) { const a = .75 - i * .15, y = 5; b.tam([cx + .06 + .75 - a, y - a, z], [cx + .06 + .75 + a * .9, y - a + .1, z + .1], [cx + .06 + .75 + a * .9, y + a, z + .1], [cx + .06 + .75 - a, y + a, z], c); if (i) for (const e of [-1, 1]) b.tam([cx + .81 - a, y - a, z + e * .012 * i], [cx + .81 + a * .9, y - a + .1, z + .1 + e * .012 * i], [cx + .81 + a * .9, y + a, z + .1 + e * .012 * i], [cx + .81 - a, y + a, z + e * .012 * i], c) } }
    // bãi gửi xe: dây chăng, biển, lán soát vé
    b.ong([892.6, 0, 559.4], [892.6, 2.4, 559.4], .04, .04, '#8a7a58', 5); b.ong([912, 0, 559.4], [912, 2.4, 559.4], .04, .04, '#8a7a58', 5); b.tam([893, 1.75, 576.2], [896.2, 1.75, 576.2], [896.2, 2.3, 576.2], [893, 2.3, 576.2], '#fff', BIEN.xe); b.tam([896.2, 1.75, 576.17], [893, 1.75, 576.17], [893, 2.3, 576.17], [896.2, 2.3, 576.17], '#fff', BIEN.xe); b.ong([893, 0, 576.15], [893, 2.35, 576.15], .03, .03, '#8a7a58', 4); b.ong([896.2, 0, 576.15], [896.2, 2.35, 576.15], .03, .03, '#8a7a58', 4); for (const x2 of [896, 903, 910]) { b.ong([x2, 0, 567.5], [x2, 3.6, 567.5], .04, .035, '#8a7a58', 5); den(x2, 3.55, 567.5, x2 === 903 ? VANG : TRANG, 6, .1) } yield }
  // ----- đèn lồng và dây đèn chăng ngang phố
  for (let i = 0; i < 9; i++) { const x = 876 - i * 14.5; for (let j = 0; j < 7; j++) { const u = (j + .5) / 7, z = 576.2 + 7.6 * u, y = 4.1 - .75 * Math.sin(u * PI), q = (i + j) % 3; S.cau(x, y, z, .17, q ? '#e02a1a' : '#f0a028', [1, .82, 1], 7); S.ong([x, y + .13, z], [x, y + .3, z], .012, .012, '#5a1a10', 3); S.hop(.05, .1, .05, x, y - .19, z, '#ffc040') } S.ong([x, 4.25, 576.2], [x, 3.6, 580], .012, .012, '#3a2a1a', 3); S.ong([x, 3.6, 580], [x, 4.25, 583.8], .012, .012, '#3a2a1a', 3); DEN.push([x, 3.4, 580, ...DO, 2]); QS.push([x, 3.5, 580, 1, .16, .06, .9, 0]) }
  yield
  // ----- vườn cây giống: luống giữa và hai bên, giàn bạt cao, cây thế trên kệ
  { let b = nay = moi(); const cay = (x, z, i) => { const k = i % 5, s = R.r(.8, 1.2), h = [.95, .8, .85, 1.1, .6][k] * s; b.tien([[.09, 0], [.12, .1], [.1, .2]], x, 0, z, R.lay(['#c8c2b0', '#9a5a3a', '#b8b4a4']), 4); b.la(x, .12, z, h * .85, h, ['la', 'quat', 'hoa', 'la', 'la'][k], 3, R.lay(['#fff', '#e8f0d8', '#d8e8c8']), R.r(0, 1)) }
    for (let i = 0; i < 6; i++) for (let j = 0; j < 27; j++) cay(842.5 + i * .62 + R.r(-.08, .08), 552.4 + j * .74 + R.r(-.1, .1), j / 5.4 | 0); yield
    b = nay = moi(); for (const [x0, x1] of [[832.6, 836.8], [851.2, 855]]) for (let j = 0; j < 27; j++) for (let x = x0; x < x1; x += .7) cay(x + R.r(-.1, .1), 549 + j * .82, (j + 7) / 4 | 0); yield
    for (let j = 0; j < 6; j++) { const z = 551 + j * 4; b.hop(1.1, .7, 1.3, 836.4, .35, z, '#a07848', 'go'); b.tien([[.2, 0], [.27, .14], [.29, .16]], 836.4, .7, z, '#5a6f8a', 9); b.ong([836.4, .84, z], [836.55, 1.15, z + .1], .035, .025, '#6a5a44', 5); b.ong([836.55, 1.15, z + .1], [836.35, 1.4, z - .1], .025, .015, '#6a5a44', 5); for (const [a, y, c] of [[-.2, 1.2, .1], [.25, 1.3, -.1], [0, 1.5, 0]]) b.la(836.4 + a, y - .12, z + c, .5, .34, 'la', 2) }
    for (const x of [837, 844, 851]) for (const z of [550, 560, 570]) b.ong([x, 0, z], [x, 3.7, z], .04, .035, '#8a7a58', 5)
    for (const z of [550, 560]) for (const x of [837, 844]) b.bat([x, 3.7, z], [x + 7, 3.7, z], [x + 7, 3.7, z + 10], [x, 3.7, z + 10], (x + z) % 2 ? '#d8742a' : '#c8ccc8', 'trang', 3, 3, .35)
    for (const [x, z] of [[840.5, 552], [847.5, 556], [840.5, 561], [847.5, 566], [840.5, 571]]) den(x, 2.9, z, z % 3 ? TRANG : VANG, 3, .085)
    b.hop(4.1, .7, .06, 844, 4.0, 574.2, '#333'); b.tam([842, 3.66, 574.25], [846, 3.66, 574.25], [846, 4.32, 574.25], [842, 4.32, 574.25], '#fff', BIEN.cay); for (const x of [841.8, 846.2]) b.ong([x, 0, 574.2], [x, 4.4, 574.2], .045, .04, '#8a7a58', 5); den(844, 3.4, 574.6, TRANG, 3, .085); yield }
  // ----- ngõ đồ xưa: bạt trải đất hai bên, đồ đồng xếp hàng, đèn dầu và nến
  { const b = nay = moi(), DONG = ['#4f6a58', '#5a6a4a', '#3a4a44', '#7a6a3a', '#8a7030', '#465a52', '#a8842c'], bay = (x, z) => { const k = R() * 7 | 0, c = R.lay(DONG), s = R.r(.7, 1.25)
      if (k === 0) b.tien([[.07, 0], [.1, .05], [.05, .1], [.12, .2], [.13, .28], [.06, .36], [.08, .42]], x, .05, z, c, 6, 'trang', s) // lọ
      else if (k === 1) { for (const a of [0, 2.1, 4.2]) b.ong([x + .1 * s * Math.cos(a), .05, z + .1 * s * Math.sin(a)], [x + .08 * s * Math.cos(a), .15, z + .08 * s * Math.sin(a)], .02, .025, c, 4); b.tien([[.02, .08], [.13, .14], [.14, .24], [.1, .27], [.12, .3]], x, .05, z, c, 7, 'trang', s) } // vạc ba chân
      else if (k === 2) b.tien([[.09, 0], [.03, .05], [.025, .3], [.07, .34], [.03, .37], [.02, .42]], x, .05, z, c, 5, 'trang', s) // chân đèn
      else if (k === 3) b.tien([[.15, 0], [.16, .03], [.13, .2], [.09, .28], [.02, .31], [.03, .35]], x, .05, z, c, 7, 'trang', s) // chuông
      else if (k === 4) { b.hop(.22 * s, .05, .16 * s, x, .07, z, '#5a3a20'); b.cau(x, .19 * s + .05, z, .1 * s, c, [1.3, .8, .7], 6); b.cau(x + .13 * s, .28 * s + .05, z, .055 * s, c, [1, 1, 1], 5); for (const a of [-1, 1]) b.ong([x + a * .07 * s, .08, z], [x + a * .07 * s, .18, z], .02, .02, c, 4) } // con giống
      else if (k === 5) b.tien([[.02, 0], [.14, .02], [.15, .04], [.03, .045]], x, .05, z, c, 9, 'trang', s) // đĩa, chiêng
      else b.tien([[.06, 0], [.11, .08], [.1, .16], [.05, .2]], x, .05, z, R.lay(['#e6ecf0', '#3a5aa0', '#d8dccc']), 7, 'trang', s) } // đồ sứ
    for (const e of [-1, 1]) for (let i = 0; i < 6; i++) { const z = 588 + i * 6.6, xa = e < 0 ? 803.9 : 813.1, w = 3.1; b.tam([xa - w / 2, .03, z + 2.8], [xa + w / 2, .03, z + 2.8], [xa + w / 2, .03, z - 2.8], [xa - w / 2, .03, z - 2.8], ['#c4521e', '#2c4a7a', '#8a4a2a', '#c4521e'][i % 4], i % 3 === 1 ? 'ruc' : 'trang'); for (let j = 0; j < 8; j++) for (let q = 0; q < 3; q++) if (R() < .92) bay(xa - 1.1 + q * 1.05 + R.r(-.12, .12), z - 2.45 + j * .7 + R.r(-.12, .12)); denDau(b, S, den, xa - e * 1.35, .05, z - 1.4); denDau(b, S, den, xa - e * 1.2, .05, z + 1.6); if (i % 2) { b.tien([[.025, 0], [.025, .16]], xa, .05, z, '#f0e6d0', 5); den(xa, .24, z, DAU, 1, .016, 1) } if (i % 3 === 0) { const y = 2.5; for (const a of [-1.5, 1.5]) for (const c of [-2.7, 2.7]) b.ong([xa + a, 0, z + c], [xa + a, y, z + c], .03, .03, '#8a7a58', 4); b.bat([xa - 1.6, y, z + 2.8], [xa + 1.6, y, z + 2.8], [xa + 1.6, y + .1, z - 2.8], [xa - 1.6, y + .1, z - 2.8], '#7a8290', i ? 'trang' : 'sockx', 3, 2, .2) } if (i % 2 === 0) yield }
    // cuối ngõ: dãy chum và cối đá
    for (let i = 0; i < 6; i++) b.tien([[.14, 0], [.3, .2], [.32, .45], [.2, .66], [.23, .7]], 805.6 + i * 1.2, 0, 628.4, i % 2 ? '#6a4a34' : '#7a7a74', 9); for (const x of [805.2, 811.8]) b.ong([x, 0, 584.6], [x, 4, 584.6], .05, .04, '#8a7a58', 5); b.hop(5.6, .84, .06, 808.5, 3.6, 584.6, '#2a1a10'); b.tam([811.2, 3.2, 584.55], [805.8, 3.2, 584.55], [805.8, 4, 584.55], [811.2, 4, 584.55], '#fff', BIEN.dong); den(808.5, 3.05, 584.2, VANG, 2.2); yield }
  // ----- mặt đất chợ: đất nện lẫn cỏ, có ánh đèn nướng sẵn
  { const o = (b, x0, z0, x1, z1, c = 1.6) => { for (let z = z0; z < z1 - .01; z += c) for (let x = x0; x < x1 - .01; x += c) { const y = .02, k = R() * 4 | 0, t = R.lay(['#7e7868', '#7a7464', '#7c7664', '#787260']); const UV = [[0, 0], [1, 0], [1, 1], [0, 1]], i = b.dinh(x, y, z + c, 0, 1, 0, ...UV[k], 'dat', t); b.dinh(x + c, y, z + c, 0, 1, 0, ...UV[(k + 1) % 4], 'dat', t); b.dinh(x + c, y, z, 0, 1, 0, ...UV[(k + 2) % 4], 'dat', t); b.dinh(x, y, z, 0, 1, 0, ...UV[(k + 3) % 4], 'dat', t); b.ix.push(i, i + 1, i + 2, i, i + 2, i + 3) } }
    let b = moi(); for (let x = 640; x < 960; x += 40) for (let z = 480; z < 700; z += 40) b.tam([x, -.04, z + 40], [x + 40, -.04, z + 40], [x + 40, -.04, z], [x, -.04, z], R.lay(['#3a3c2a', '#33382a', '#40402e']), 'dat'); b = moi(); o(b, 744, 572, 830.4, 588); b = moi(); o(b, 830.4, 572, 918.4, 588); o(b, 832, 546, 856, 572); b = moi(); o(b, 800.8, 588, 816.8, 630); o(b, 884, 552.8, 918, 572); yield }
  // ----- mái phủ viền đèn ở xa, sau ngọn cây: chỉ thấy bóng, không vào
  { const b = nay = moi(), x = 722, z = 583, D_ = '#ff4a18', V_ = '#ffd050'; b.hop(10, 5, 17, x, 2.5, z, '#3a1a12'); b.hop(7, 3, 11, x, 8, z, '#3a1a12'); for (const [y, h, w, d] of [[5, 2.2, 8, 12], [9.4, 2.4, 5.6, 8.2]]) { const N = 10, dg = (u, t) => { const e = Math.abs(u) ** 3 * 1.1; return [x + t * w * (1 - .55 * 0), y + e, z + u * d] }; for (const t of [-1, 1]) for (let i = 0; i < N; i++) { const u = -1 + 2 * i / N, u2 = u + 2 / N, a = dg(u, t), c = dg(u2, t), e = [x, y + h, z + u * d * .7], f = [x, y + h, z + u2 * d * .7]; b.tam(a, c, f, e, '#7a2a16'); S.ong(a, c, .07, .07, i % 2 ? D_ : V_, 3); if (i % 2) S.ong(a, e, .045, .045, D_, 3) } S.ong([x, y + h, z - d * .7], [x, y + h, z + d * .7], .08, .08, V_, 3) } DEN.push([x + 9, 6, z, ...DO, 9]); QS.push([x + 9, 8, z, 1, .3, .12, 9, 0]); for (let i = 0; i < 12; i++) b.la(R.r(734, 742), 0, 560 + i * 4 + R.r(-1, 1), R.r(4, 6), R.r(4, 7), 'la', 2, '#5a6a50'); yield }
  // gộp, nướng ánh đèn
  for (const b of KH) { if (!b.p.length) continue; const o = new T.Mesh(b.gop(DEN, .012), m); o.receiveShadow = false; o.userData.khongChan = true; khu.G.add(o); yield }
  { const o = new T.Mesh(S.gop([], 0), s); o.userData.khongChan = true; khu.G.add(o) }
  yield
  // xe trong bãi
  { const n = 58, o = new T.InstancedMesh(xeGon(false), new T.MeshStandardMaterial({ vertexColors: true, roughness: .55, metalness: .1, emissive: 0x2a2620 }), n), M = new T.Matrix4(), Q = new T.Quaternion(), U = V(0, 1, 0), I = V(1, 1, 1); let i = 0; for (const [z, h] of [[561.6, 0], [564.4, PI], [570.6, 0], [573.3, PI]]) for (let x = 894; x < 911 && i < n; x += .98 + R() * .22) { Q.setFromEuler(new T.Euler(0, h + R.r(-.12, .12), .1)); o.setColorAt(i, mauXe(R)); o.setMatrixAt(i++, M.compose(V(x, 0, z), Q, I)) } o.count = i; o.computeBoundingSphere(); o.userData.khongChan = true; khu.G.add(o); yield }
  // khối ẩn để máy quay sau lưng không chui vào gian hàng
  { const L = []; for (const [x0, x1, z0, z1] of [[752, 836, 572.6, 575.6], [852, 882, 572.6, 575.6], [752, 805, 584.4, 587.4], [812, 882, 584.4, 587.4]]) L.push(new T.BoxGeometry(x1 - x0, 2.9, z1 - z0).translate((x0 + x1) / 2, 1.45, (z0 + z1) / 2)); const o = new T.Mesh(D.mergeGeometries(L)); o.visible = false; khu.G.add(o) }
  khu.den = DEN; khu.quang = QS
}
export const KHU_CHO = dangKy({ ma: 'vieng-cho', hop: HOP, gan: 150, xa: 420, *dung(khu) { if (!DANG.mo) return; yield* tao(khu) } })
export const boCho = () => { if (KHU_CHO.G) boKhu(KHU_CHO); KHU_CHO.den = KHU_CHO.quang = null }
