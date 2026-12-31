// Các chỗ đặc biệt trên đường ra Phố Mới: ngõ, vườn, bãi tre, bãi đất trống, cây xăng, trạm y tế, Mặt Trời Đỏ, Điện thoại Thanh Tùng, xưởng bên kia cầu.
// Mỗi loại có dung (chi tiết, khi tới gần) và nhe (khối nhẹ thường trực). Trong tiệm Thanh Tùng, mặt tiền Mặt Trời Đỏ, cây xăng, trạm y tế: bày theo đoán.
import * as D from './main.js'
import { tamR, tamDoc, toi, oTret, oCua, maiHien, DS } from './nha_cho.js'
import { gieo, rg, ch, r, dat, bienPho, oBang, danBang, chan, sanTruoc, longDo, banNhua, bonNuoc, datOTo, trCua, HE } from './pho_moi_nha.js'
import { dongChu } from './bo_dung_cho.js'
const { T, PI, V, add, box, limb, ball, tube, hot } = D

// ---------- ô tô ----------
// dài 4,3 theo z, mũi về +z; cao: dáng xe gầm cao; tai: xe tải nhỏ
export const oTo = (x, z, ry, c, kieu = 'con') => {
  const q = new T.Matrix4().makeRotationY(ry).setPosition(x, .05, z), g = (k, h, m) => add(k, h.applyMatrix4(q), m), L = 2.12, cao = kieu === 'cao' ? 1.7 : 1.46, W = .86
  const vo = (P, w0, w1, k, m) => { // P: đường bao trong mặt phẳng (z,y), dày theo x, thu vào phía trên
    const p = [], n = P.length, X = y => (y > .95 ? w1 : w0)
    for (let i = 0; i < n; i++) { const [a, b] = P[i], [e, f] = P[(i + 1) % n]; p.push(-X(b), b, a, X(b), b, a, X(f), f, e, -X(b), b, a, X(f), f, e, -X(f), f, e) }
    for (const t of T.ShapeUtils.triangulateShape(P.map(o => new T.Vector2(...o)), [])) for (const s of [-1, 1]) for (const i of t) p.push(s * X(P[i][1]), P[i][1], P[i][0])
    const h = new T.BufferGeometry(); h.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g(k, h, m)
  }
  if (kieu === 'tai') {
    vo([[2.1, .4], [2.1, 1], [1.95, 1.05], [1.6, 1.85], [.75, 1.9], [.75, .4]], W, .78, 'kim', c); g('kim', new T.BoxGeometry(1.7, .08, 2.8).translate(0, .75, -.7), '#6f787e')
    for (const s of [-1, 1]) g('kim', new T.BoxGeometry(.04, .42, 2.8).translate(s * .84, 1, -.7), toi(c, .85)); g('kim', new T.BoxGeometry(1.7, .42, .04).translate(0, 1, -2.1), toi(c, .85))
    g('tron', new T.PlaneGeometry(1.4, .66).rotateX(-.4).translate(0, 1.42, 1.83), '#1c2227')
    for (const s of [-1, 1]) g('tron', new T.PlaneGeometry(.62, .5).rotateY(s * PI / 2).translate(s * .81, 1.46, 1.2), '#1c2227')
  } else {
    vo([[L, .38], [L, .72], [L - .1, .84], [1.1, .98], [.45, cao - .06], [-1.2, cao], [-1.95, 1.02], [-L, .96], [-L, .38]], W, .7, 'kim', c)
    g('tron', new T.PlaneGeometry(1.26, Math.hypot(.62, cao - 1.06)).rotateX(-Math.atan2(.62, cao - 1.06)).translate(0, (cao + .96) / 2, .8), '#1b2126')
    g('tron', new T.PlaneGeometry(1.24, .74).rotateX(Math.atan2(.75, cao - 1)).rotateY(0).translate(0, (cao + 1.04) / 2, -1.6), '#1b2126')
    for (const s of [-1, 1]) for (const [a, b] of [[-.95, .82], [.05, .7]]) g('tron', new T.PlaneGeometry(b, cao - 1.14).rotateY(s * PI / 2).translate(s * .745, (cao + 1) / 2, a + .1), '#1b2126')
  }
  for (const s of [-1, 1]) { for (const a of [1.35, -1.3]) { g('tron', new T.CylinderGeometry(.32, .32, .2, 12).rotateZ(PI / 2).translate(s * .78, .32, a), '#1a1b1e'); g('kim', new T.CylinderGeometry(.19, .19, .21, 8).rotateZ(PI / 2).translate(s * .785, .32, a), '#b9bfc3') } g('den', new T.BoxGeometry(.34, .14, .05).translate(s * .6, .74, kieu === 'tai' ? 2.1 : L - .03), '#e8ecee'); g('den', new T.BoxGeometry(.26, .14, .05).translate(s * .66, .86, -L), '#b3161c') }
  g('tron', new T.BoxGeometry(1.1, .12, .05).translate(0, .55, L), '#22262a'); g('tuong', new T.BoxGeometry(.5, .13, .06).translate(0, .5, -L), '#eef0ee')
  const h = new T.Matrix4(); h.copy(q); chan(x, z, Math.abs(Math.sin(ry)) * 4.2 + Math.abs(Math.cos(ry)) * 1.7, Math.abs(Math.cos(ry)) * 4.2 + Math.abs(Math.sin(ry)) * 1.7, 1.4)
}

datOTo(oTo)

// ---------- ngõ ----------
const ngo = {
  dung(n) {
    const w = n.s1 - n.s0, L = n.dai, mau = n.cong ? '#a59c8a' : '#b3ab9a'
    // tường hai bên từ sau lưng nhà mặt đường
    for (const q of [-1, 1]) { const x0 = -13, x1 = -L + 1; if (x0 - x1 > 1) { box('cu', x0 - x1, 1.9, .2, (x0 + x1) / 2, .95, q * (w / 2 - .05), mau); box('cu', x0 - x1, .1, .32, (x0 + x1) / 2, 1.92, q * (w / 2 - .05), toi(mau, .8)); chan((x0 + x1) / 2, q * (w / 2 - .05), x0 - x1, .2, 1.8); for (let i = 0; i < 4; i++) dat(DS.la, x0 - 1 - i * (x0 - x1) / 4, 1.3 + r() * .4, q * (w / 2 - .2), r() * 6, rg(1, 1.7)) } }
    for (let i = 0; i < 3; i++) limb('tron', V(0, 4.6 + i * .3, -w / 2), V(-L, 4.4 + i * .3, w / 2 - .4), .012, .012, '#1c1d20', 3)
    if (n.bien) { limb('kim', V(.5, 0, w / 2 - .3), V(.5, 3.4, w / 2 - .3), .05, .05, '#5f666a', 6); for (const q of [PI, 0]) bienPho(.5, 2.75, w / 2 - .3 + (q ? -.06 : .06), 1.3, 1, q, n.bien); box('kim', 1.3, 1, .09, .5, 2.75, w / 2 - .3, '#2b2e31'); tamR('den', .9, .14, .57, 3.4, w / 2 - .3, hot('#46ff8a', 1.6)) }
    if (n.hoagiay) { // bụi hoa giấy trùm đầu tường, ô tô trắng đỗ trong ngõ
      box('cu', .24, 1.9, 1.6, -.2, .95, w / 2 - .8, '#b9ad98'); chan(-.2, w / 2 - .8, .3, 1.6, 1.8)
      for (let i = 0; i < 26; i++) { const a = r() * 6.3, b = Math.sqrt(r()); dat(DS.hoa, -.4 + b * Math.cos(a) * 1.7, 1.7 + r() * 1.9, w / 2 - .9 + b * Math.sin(a) * 1.25, r() * 6, rg(1.1, 1.8)) }
      for (let i = 0; i < 8; i++) dat(DS.la, -.4 + rg(-1.3, 1.3), 1.5 + r() * 1.3, w / 2 - .9 + rg(-.9, .9), r() * 6, rg(1.4, 2.1))
      oTo(-6.2, -w / 2 + 1.25, PI / 2, '#eef0f0')
    }
    if (n.cong) for (const q of [-1, 1]) { box('cu', .5, 2.5, .5, -.4, 1.25, q * (w / 2 - .3), '#b8ad96'); box('tuong', .66, .12, .66, -.4, 2.55, q * (w / 2 - .3), '#d9cfb8'); ball('tuong', V(-.4, 2.78, q * (w / 2 - .3)), .18, '#d9cfb8', [1, 1, 1], 7); chan(-.4, q * (w / 2 - .3), .5, .5, 2) }
    if (n.muong) { // bờ mương: kè đá, rau muống nước, cầu ván
      box('da', L - 6, .3, .3, -L / 2 - 3, .1, w / 2 - .9, '#8f8a7e'); for (let i = 0; i < 16; i++) dat(DS.la, -7 - i * 1.1, 0, w / 2 - .2 + r() * .6, r() * 6, rg(.7, 1.2))
    }
  },
  nhe() {}
}

// ---------- vườn, vườn rau, bãi tre, bãi đất ----------
const vuon = {
  dung(n) { const w = n.s1 - n.s0; box('cu', .2, 1.5, w, 0, .75, 0, n.mau); box('cu', .32, .1, w, 0, 1.52, 0, toi(n.mau, .8)); chan(0, 0, .25, w, 1.7); for (let i = 0; i < 6; i++) dat(DS.la, -.4 - r() * 2, 1 + r() * .7, rg(-.45, .45) * w, r() * 6, rg(1.5, 2.4)); if (r() < .6) dat(DS.hoa, -.1, 1.55, 0, 0, 1.4) },
  nhe(N, n) { const w = (n.s1 - n.s0) / 2; N.hop(-.1, .1, 0, 1.5, -w, w, n.mau) }
}
const rau = {
  dung(n) {
    const w = n.s1 - n.s0, n1 = Math.round(w / .55)
    for (let i = 0; i <= n1; i++) limb('tron', V(0, 0, w / 2 - i * .55), V(rg(-.05, .05), rg(.85, 1.1), w / 2 - i * .55), .025, .02, '#8f7a50', 4)
    for (const y of [.35, .8]) limb('tron', V(0, y, -w / 2), V(0, y, w / 2), .018, .018, '#a08a5a', 4)
    chan(0, 0, .15, w, 1.1)
    for (let l = 0; l < 4; l++) { const x = -1.3 - l * 1.9; box('dat', 1.2, .22, w * .86, x, .09, 0, '#8a6a4a'); const c = [['#5f9a3a', '#7fb84a'], ['#3f7a3a', '#5a9a4a'], ['#8fae3a', '#a9c44a'], ['#4a8a3f', '#6faa4a']][l]; for (let i = 0; i < 24; i++) for (const q of [-.3, .3]) add('tron', new T.ConeGeometry(.17, .22, 5, 1, true).rotateX(PI).translate(x + q + rg(-.05, .05), .3, (i / 24 - .48) * w * .84), ch(c)) }
    // giàn mướp, chuồng gà
    for (const [x, z] of [[-9.5, -w * .4], [-9.5, w * .1], [-12, -w * .4], [-12, w * .1]]) limb('tron', V(x, 0, z), V(x, 2.1, z), .04, .035, '#8f7a50', 5)
    for (let i = 0; i < 9; i++) dat(DS.la, rg(-12, -9.5), 2.05, rg(-.4, .1) * w, r() * 6, rg(1.3, 1.9))
    box('tron', 1.6, .9, 2, -10.5, .7, w * .34, '#9a8258'); tamDoc('ton', 2.4, -11.6, 1.75, -9.4, 1.35, w * .34, '#8f8a80'); chan(-10.5, w * .34, 1.6, 2, 1.4)
  },
  nhe(N, n) { const w = (n.s1 - n.s0) / 2; for (let l = 0; l < 4; l++) N.mat([[-.8 - l * 1.9, .22, w * .86], [-.8 - l * 1.9, .22, -w * .86], [-2 - l * 1.9, .22, -w * .86], [-2 - l * 1.9, .22, w * .86]], '#5f8f3f') }
}
const tre = {
  dung(n) { // tre nứa chồng nằm, tre dựng vào giá, tấm fibro xi măng
    const w = n.s1 - n.s0
    for (let i = 0; i < 46; i++) { const t = i < 20 ? 0 : i < 35 ? 1 : i < 43 ? 2 : 3, k = i - [0, 20, 35, 43][t]; limb('tron', V(-.9 - k * .11 - t * .1, .1 + t * .11, -w * .48 + rg(0, .3)), V(-.9 - k * .11 - t * .1 + rg(-.05, .05), .1 + t * .11, w * .2 + rg(0, .8)), .055, .04, ch(['#b8a860', '#a89850', '#8fa04a', '#c4b478']), 5) }
    chan(-2, -w * .1, 2.4, w * .72, .9)
    limb('tron', V(-4, 0, -w * .42), V(-4, 2.6, -w * .42), .07, .06, '#7a6a48', 5); limb('tron', V(-4, 0, w * .4), V(-4, 2.6, w * .4), .07, .06, '#7a6a48', 5); limb('tron', V(-4, 2.3, -w * .45), V(-4, 2.3, w * .45), .05, .05, '#7a6a48', 5)
    for (let i = 0; i < 30; i++) limb('tron', V(-3.3 + rg(-.15, .15), .02, -w * .4 + i * w * .027), V(-4.4 + rg(-.2, .2), rg(4.2, 5.6), -w * .38 + i * w * .026), .045, .02, ch(['#a9a858', '#8fa04a', '#b8a860']), 4)
    chan(-3.8, 0, .9, w * .9, 1.8)
    for (let i = 0; i < 9; i++) add('cu', new T.BoxGeometry(1.1, .03, 1.8).rotateZ(.02 * (i % 3)).translate(-.75, .08 + i * .045, w * .34 + rg(-.05, .05)), i % 2 ? '#a9aaa4' : '#989a94')
    chan(-.75, w * .34, 1.1, 1.8, .7)
    bienPho(.2, 1.7, w * .44, 1, .55, PI / 2, { nen: '#e6dcc0', chu: 'TRE - NỨA', mau: '#5a3a1c' }); limb('tron', V(.15, 0, w * .44), V(.15, 1.5, w * .44), .03, .03, '#8f7a50', 4)
    tamDoc('ton', w * .9, -9, 3.4, -5.4, 2.8, 0, '#8f9498'); for (const z of [-w * .4, w * .4]) for (const x of [-5.6, -8.8]) limb('tron', V(x, 0, z), V(x, 3, z), .06, .05, '#8f7a50', 5)
  },
  nhe(N, n) { const w = (n.s1 - n.s0) / 2; N.hop(-3, -.9, 0, .5, -w * .9, w * .6, '#b0a058'); N.mat([[-5.4, 2.8, w * .9], [-5.4, 2.8, -w * .9], [-9, 3.4, -w * .9], [-9, 3.4, w * .9]], '#8f9498') }
}
const bai = {
  dung(n) {
    const w = n.s1 - n.s0, W = w / 2
    for (const [a, b] of [[W, 4], [-3, -W]]) { tamR('ton', a - b, 1.9, 0, 1, (a + b) / 2, '#7f98a4', (a - b) / 1.4, 1); for (let z = b; z <= a; z += 2.4) limb('kim', V(-.05, 0, z), V(-.05, 2.05, z), .035, .035, '#7f868a', 5); chan(0, (a + b) / 2, .15, a - b, 1.9) }
    for (const [x, z, a, h, c] of [[-7, 8, 3.4, 2, '#d8c08c'], [-11, 4.5, 2.8, 1.6, '#c9b07c'], [-6.5, -9, 2.4, 1.4, '#9a958a']]) { const g = new T.ConeGeometry(a, h, 14, 3), p = g.attributes.position; for (let i = 0; i < p.count; i++) if (p.getY(i) < h * .45) p.setXYZ(i, p.getX(i) * (1 + .12 * Math.sin(i * 7)), p.getY(i) + .1 * Math.sin(i * 3), p.getZ(i) * (1 + .12 * Math.cos(i * 5))); add('dat', g.translate(x, h / 2 - .05, z), c); chan(x, z, a * 1.1, a * 1.1, 1.5) }
    for (let i = 0; i < 5; i++) { const x = -4 - (i % 2) * 1.6, z = -4.5 - (i >> 1) * 1.7; box('gachmoc', 1.1, 1.05, 1.2, x, .52, z, ch(['#b5573f', '#a84e38', '#bd6248'])); chan(x, z, 1.1, 1.2, 1.1) }
    for (let i = 0; i < 6; i++) add('cu', new T.CylinderGeometry(.42, .42, .95, 12, 1, true).translate(-13 + (i % 3) * 1.1, .48, -7 - (i > 2 ? 1.1 : 0)), '#b4b0a6'); chan(-12, -7.5, 3.2, 2, 1)
    box('cu', 4, 2.6, 6, -20, 1.3, 6, '#b9b2a0'); tamDoc('ton', 6.6, -22.4, 3.5, -17.6, 2.7, 6, '#7f8f98'); tamR('chop', 1, 2, -17.98, 1, 5, '#6a5a48'); chan(-20, 6, 4, 6, 2)
    for (let i = 0; i < 14; i++) dat(DS.la, rg(-22, -2), 0, rg(-W, W), r() * 6, rg(.7, 1.6))
    oTo(-9, -1, .4, '#3f6fa8', 'tai')
  },
  nhe(N, n) { const W = (n.s1 - n.s0) / 2; N.tam(0, .05, 1.95, 4, W, '#7f98a4'); N.tam(0, .05, 1.95, -W, -3, '#7f98a4'); N.hop(-22, -18, 0, 2.7, 3, 9, '#b9b2a0'); N.mai(-10.4, -3.6, 0, 1.9, 4.6, 11.4, '#d8c08c', '#cdb680') }
}

// ---------- cây xăng ----------
const xang = {
  dung(n) {
    const w = n.s1 - n.s0, X = trCua(n) - HE
    box('cu', 17 + X, .06, w, -8.5 + X / 2, .03, 0, '#b4b1a8')
    // mái che
    box('tuong', 8, .75, 15, -4.6, 5.1, 1, '#f0f2f2'); box('tron', 8.06, .3, 15.06, -4.6, 5, 1, '#1c5fae'); box('tron', 8.08, .1, 15.08, -4.6, 4.8, 1, '#e0792a')
    for (const x of [-2, -7.2]) for (const z of [-3.6, 5.6]) { box('tuong', .42, 4.8, .42, x, 2.4, z, '#eef0ee'); box('tron', .46, .9, .46, x, .45, z, '#e0792a'); chan(x, z, .45, .45, 2) }
    for (const x of [-2.6, -6.6]) for (const z of [-3, 1, 5]) box('den', 1.1, .05, .5, x, 4.7, z, hot('#f4f8ff', 1.8))
    bienPho(-.52, 5.12, 1, 6, .62, PI / 2, n.bien)
    // trụ bơm trên bệ
    for (const x of [-2, -7.2]) for (const z of [-1, 3]) {
      box('via', 1, .18, 1.9, x, .1, z, '#c9c4b6'); box('kim', .5, 1.5, .85, x, .9, z, '#eef0ee'); box('tron', .52, .32, .87, x, .42, z, '#1c5fae'); box('tron', .52, .16, .87, x, 1.6, z, '#e0792a')
      for (const q of [-1, 1]) { tamR('den', .6, .3, x + q * .265, 1.3, z, '#8fb8d8', 1, 1, q * PI / 2); tube('tron', [V(x + q * .3, 1.3, z + .5), V(x + q * .55, .45, z + .55), V(x + q * .5, .3, z + .2), V(x + q * .3, .9, z + .48)], .02, '#17181b', 10, 4) }
      chan(x, z, .9, 1.7, 1.5)
    }
    // nhà bán hàng
    box('tuong', 5.4, 3.7, w * .8, -14.2, 1.85, 0, '#e8eaea'); box('cu', 5.8, .16, w * .83, -14.2, 3.75, 0, '#b9b4a8'); box('tron', .1, .5, w * .8, -11.46, 3.3, 0, '#1c5fae')
    for (let i = 0; i < 5; i++) { const z = w * .32 - i * w * .16; i === 2 ? tamR('kinh', 2, 2.5, -11.48, 1.3, z, '#e6eef0') : i % 2 ? tamR('cuon', 2.6, 2.5, -11.47, 1.3, z, '#9fb0b8', 1, 2) : tamR('hang', 2.6, 2.3, -11.48, 1.35, z, '#ffffff', 1, .8) }
    bonNuoc(-14, 3.8, -5); oTo(-4.6, 1, 0, '#c9ccd0'); chan(-14.2, 0, 5.4, w * .8, 2)
    // cột biển đầu sân
    box('tron', .3, 6, 1.6, -.3, 3, -w / 2 + 1.4, '#1c5fae'); chan(-.3, -w / 2 + 1.4, .3, 1.6, 2)
    { const o = oBang(1.4, 2.6, (c, a, b) => { c.fillStyle = '#f4f6f8'; c.fillRect(0, 0, a, b); ['XĂNG', 'DẦU', 'DẦU NHỚT', 'NƯỚC MÁT'].forEach((t, i) => dongChu(c, t, a / 2, b * (.14 + i * .24), a * .84, b * .1, i % 2 ? '#1c4a96' : '#d8501c')) }); for (const q of [PI, 0]) danBang(o, 1.4, 2.6, -.3, 4.2, -w / 2 + 1.4 + (q ? -.82 : .82), q); danBang(o, 1.4, 2.6, -.14, 4.2, -w / 2 + 1.4) }
    for (let i = 0; i < 10; i++) box('tron', .16, .22, .5, X - .1, .14, w / 2 - .4 - i * .5, i % 2 ? '#1f2124' : '#e8c22a')
  },
  nhe(N, n) { const w = (n.s1 - n.s0) / 2; N.hop(-8.6, -.6, 4.7, 5.5, -6.5, 8.5, '#e6e9ea', '', '#1c5fae'); for (const x of [-2, -7.2]) for (const z of [-3.6, 5.6]) N.hop(x - .2, x + .2, 0, 4.7, z - .2, z + .2, '#e6e8e6', 'ns'); N.hop(-17, -11.4, 0, 3.8, -w * .8, w * .8, '#e2e6e6'); N.tam(-11.3, .1, 2.5, -w * .7, w * .7, '#8f9a98', .6); N.hop(-.45, -.15, 0, 6, -w + .6, -w + 2.2, '#1c5fae') }
}

// ---------- trạm y tế: nhà chữ L mái đỏ quanh sân ----------
const tramyte = {
  dung(n) {
    const w = n.s1 - n.s0, X = trCua(n) - HE, M = '#a8432f', T0 = '#efe6c8'
    box('gach', X + 17, .06, w, X / 2 - 8.5, .03, 0, '#c8a890')
    const nha = (x0, x1, z0, z1, doc) => { // doc: mái chạy dọc x
      const L = x0 - x1, B = z1 - z0, xm = (x0 + x1) / 2, zm = (z0 + z1) / 2, H = 3.6
      box('tuong', L, H, B, xm, H / 2, zm, T0); box('da', L + .06, .6, B + .06, xm, .3, zm, '#b9ad94'); chan(xm, zm, L, B, 2.4)
      if (doc) { for (const q of [-1, 1]) add('ngoi', new T.PlaneGeometry(L + 1, Math.hypot(B / 2 + .5, 2)).rotateX(-PI / 2).rotateX(q * Math.atan2(2, B / 2 + .5)).translate(xm, H + .9, zm + q * (B / 4 + .25)), M); for (const x of [x0 + .02, x1 - .02]) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([x, H, z0, x, H, z1, x, H + 1.8, zm], 3)); add('tuong', g, T0) } } else { for (const q of [-1, 1]) tamDoc('ngoi', B + 1, xm, H + 1.95, xm + q * (L / 2 + .5), H - .1, zm, M); for (const z of [z0, z1]) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([x0, H, z, x1, H, z, xm, H + 1.8, z], 3)); add('tuong', g, T0) } }
    }
    const W = w / 2
    nha(-2, -24, W - 9, W - .6, 1); nha(-17, -26, -W + .6, W - 9, 0)
    // hiên cột trước dãy sau
    box('tuong', 1.8, .14, w - 11, -16, 3.2, -4, '#e2d8ba'); for (let i = 0; i < 7; i++) limb('tuong', V(-15.3, .06, -W + 1.4 + i * 2.9), V(-15.3, 3.2, -W + 1.4 + i * 2.9), .12, .12, '#f4ecd4', 7)
    for (let i = 0; i < 6; i++) oCua(i % 2 ? 'cua' : 'kinh', -16.98, 0, -W + 2.5 + i * 2.9, i % 2 ? '#4a7a8a' : '#c9d2d6')
    for (const z of [W - 7, W - 4.8, W - 2.6]) oCua(z === W - 4.8 ? 'cua' : 'chop', -1.98, 0, z, '#4a7a8a')
    for (let i = 0; i < 5; i++) tamR('kinh', 1.5, 1.4, -4.5 - i * 3, 1.9, W - 9.03, '#cfd8da', 1, 1, 0)
    bienPho(-1.9, 3.05, W - 4.8, 6, .7, PI / 2, n.bien)
    box('den', .06, .9, .28, -1.9, 4.5, W - 4.8, hot('#d81c22', 1)); box('den', .06, .28, .9, -1.9, 4.5, W - 4.8, hot('#d81c22', 1))
    // tường rào, cổng
    for (const [a, b] of [[W, 2.4], [-2.4, -W]]) { box('tuong', .22, .7, a - b, X, .35, (a + b) / 2, '#e8dcb8'); for (let z = b + .15; z < a; z += .2) limb('kim', V(X, .7, z), V(X, 1.55, z), .014, .01, '#3f7a9a', 4); box('kim', .04, .05, a - b, X, 1.4, (a + b) / 2, '#3f7a9a'); chan(X, (a + b) / 2, .22, a - b, 1.6) }
    for (const q of [-1, 1]) { box('tuong', .6, 2.9, .6, X, 1.45, q * 2.6, '#f0e6c8'); box('ngoi', .9, .14, .9, X, 2.95, q * 2.6, M); chan(X, q * 2.6, .6, .6, 2.4) }
    box('tuong', .3, .75, 5.6, X, 3.5, 0, '#f4f0e4'); box('ngoi', .9, .14, 6.2, X, 3.95, 0, M); bienPho(X + .17, 3.5, 0, 5.2, .62, PI / 2, { ...n.bien, nen: '#1f6a9a', mau: '#ffffff' })
    for (let i = 0; i < 6; i++) { const z = -W + 3 + i * 3; if (Math.abs(z) > 3) { box('cu', 1.2, .4, 1.2, X - 3, .2, z, '#c9b9a0'); dat(DS.la, X - 3, .4, z, i, 1.8) } }
    limb('kim', V(X - 6, 0, -5), V(X - 6, 7, -5), .06, .04, '#d9dde0', 6); { const g = new T.PlaneGeometry(1.5, 1, 6, 1).rotateY(PI / 2), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setX(i, .1 * Math.sin(p.getZ(i) * 4)); add('tron', g.translate(X - 6, 6.4, -4.25), '#d91414'); add('tron', new T.CircleGeometry(.26, 5).rotateY(PI / 2).translate(X - 5.88, 6.4, -4.25), '#ffe11a') }
    oTo(-9, -8, 0, '#f0f2f2', 'cao'); box('tron', 1.75, .14, 3.6, -9, .95, -8, '#c8202a')
  },
  nhe(N, n) {
    const W = (n.s1 - n.s0) / 2, M = '#a8432f', X = trCua(n) - HE; N.hop(-24, -2, 0, 3.6, W - 9, W - .6, '#efe6c8', 'n'); N.hop(-26, -17, 0, 3.6, -W + .6, W - 9, '#efe6c8', 'n'); N.mai(-26.5, -16.5, 3.5, 1.9, -W, W - 8, M, '#efe6c8')
    const z0 = W - 9.4, z1 = W - .2, zm = (z0 + z1) / 2; N.mat([[-1.6, 3.5, z1], [-1.6, 5.4, zm], [-24.5, 5.4, zm], [-24.5, 3.5, z1]], M); N.mat([[-1.6, 5.4, zm], [-1.6, 3.5, z0], [-24.5, 3.5, z0], [-24.5, 5.4, zm]], M); N.mat([[-2, 3.5, z1], [-2, 3.5, z0], [-2, 5.3, zm]], '#efe6c8')
    N.tam(X, 0, 1.4, 2.4, W, '#d9d2b8'); N.tam(X, 0, 1.4, -W, -2.4, '#d9d2b8'); N.tam(X, 3.1, 4, -2.9, 2.9, '#1f6a9a')
  }
}

// ---------- nhà hai tầng tầng trên ốp tôn / kính, dùng cho hai tiệm cạnh nhau ----------
const tangTren = (w, H0, l, n) => {
  const h = 3.3
  box('cu', 10.9, h, w, -5.55, H0 + h / 2, 0, '#b5b0a4'); return h
}
// Mặt Trời Đỏ: không tìm thấy trên bản đồ; mặt tiền trung tính theo dải biển đỏ cạnh Thanh Tùng trong ảnh P-04
const mattroido = {
  dung(n) {
    const w = n.s1 - n.s0 - .04, hc = 2.7, H0 = 4.1; gieo(n.s0); sanTruoc(n)
    box('via', .8, .14, w, .3, .07, 0, '#8f4a3c'); box('cu', 8, H0, w, -7, H0 / 2, 0, '#b5ae9f'); for (const q of [-1, 1]) box('tuong', 3, H0, .1, -1.5, H0 / 2, q * (w / 2 - .05), '#c9c4b8'); box('cu', 3, .12, w, -1.5, H0 - .06, 0, '#b5ae9f')
    // hai cột ốp đá, cửa kính
    for (const q of [-1, 1]) { box('da', .4, hc, .5, 0, hc / 2, q * (w / 2 - .27), '#7a3a34'); for (let y = .45; y < hc; y += .45) box('tron', .42, .02, .52, 0, y, q * (w / 2 - .27), '#4a201c') }
    oTret({ t: 'kinh', m: '#ffffff' }, 0, w - 1.1, hc, '#e8dcc8', 'tuong')
    // dải biển đỏ, mặt trời nhô khỏi mép biển
    box('tron', .16, 1.5, w, .06, hc + .75, 0, '#8f0f14')
    const o = oBang(w - .06, 1.44, (c, a, b) => {
      const g = c.createLinearGradient(0, 0, 0, b); g.addColorStop(0, '#d81a20'); g.addColorStop(1, '#a80f16'); c.fillStyle = g; c.fillRect(0, 0, a, b)
      const x = b * .62, y = b * .5; c.fillStyle = '#ffd23a'; for (let i = 0; i < 16; i++) { const t = i * PI / 8; c.beginPath(); c.moveTo(x + Math.cos(t - .09) * b * .3, y + Math.sin(t - .09) * b * .3); c.lineTo(x + Math.cos(t) * b * (i % 2 ? .4 : .47), y + Math.sin(t) * b * (i % 2 ? .4 : .47)); c.lineTo(x + Math.cos(t + .09) * b * .3, y + Math.sin(t + .09) * b * .3); c.fill() }
      c.beginPath(); c.arc(x, y, b * .29, 0, 7); c.fillStyle = '#ffe9a0'; c.fill(); c.beginPath(); c.arc(x, y, b * .25, 0, 7); c.fillStyle = '#f0281c'; c.fill()
      dongChu(c, n.bien.chu, x + b * .5 + (a - x - b * .6) / 2, b * .54, a - x - b * .72, b * .5, '#ffffff', 900)
    }, 78)
    danBang(o, w - .06, 1.44, .15, hc + .75, 0)
    for (let i = 0; i < 6; i++) { limb('kim', V(.1, hc + 1.5, (i / 5 - .5) * w * .9), V(.65, hc + 1.75, (i / 5 - .5) * w * .9), .015, .015, '#3a3d40', 4); box('den', .16, .08, .2, .68, hc + 1.72, (i / 5 - .5) * w * .9, hot('#ffe0b0', 1.8)) }
    const h = tangTren(w, H0); box('tuong', .12, h, w, -.06, H0 + h / 2, 0, '#eceae4'); oCua('kinh', 0, H0 + .1, w * .24, '#8f979a'); oCua('kinh', 0, H0 + .1, -w * .24, '#8f979a'); box('tuong', .2, .2, w, .04, H0 + h, 0, '#d8d4c8'); box('cu', 11, .14, w, -5.5, H0 + h + .07, 0, '#b0a999'); box('cu', .12, .5, w, -.06, H0 + h + .3, 0, '#e2dfd6')
    for (const q of [-1, 1]) { box('tuong', .5, .5, .5, .75, .3, q * (w / 2 - .45), '#d9d4c8'); dat(DS.la, .75, .5, q * (w / 2 - .45), q, 1.5) }
    longDo(.55, 2.9, -w * .36, .95); longDo(.55, 2.9, w * .36, .95)
  },
  nhe(N, n) { const w = (n.s1 - n.s0) / 2 - .02; N.hop(-11, 0, 0, 7.4, -w, w, '#eceae4', '', '#c4c0b4'); N.tam(.05, .1, 2.6, -w * .85, w * .85, '#8a8f88', .7); N.tam(.16, 2.7, 4.2, -w, w, '#c0141a', .7); for (const q of [-1, 1]) N.tam(.04, 5, 6.8, q * w * .5 - .8, q * w * .5 + .8, '#59666b', q > 0 ? .5 : 0) }
}

// Điện thoại Thanh Tùng: cửa mở, trong có tủ kính hai bên và quầy cuối tiệm, đi vào xem được
export const TT = { w: 5.96, hc: 2.8, sau: 5.4 }
const MAY = ['#15161a', '#e8e6e0', '#2a3f78', '#c8ccd4', '#3a2f4a', '#d8b8b0', '#1f4a3f', '#b8242c']
const thanhtung = {
  dung(n) {
    const { w, hc, sau } = TT, W = w / 2, H0 = 4.2; gieo(n.s0); sanTruoc(n)
    box('via', .9, .08, w, .2, .04, 0, '#c9c4ba')
    // vỏ nhà, lòng tiệm sáng đèn
    box('cu', 11 - sau, H0, w, -(11 + sau) / 2, H0 / 2, 0, '#b5ae9f'); for (const q of [-1, 1]) box('cu', sau, H0, .12, -sau / 2, H0 / 2, q * (W - .06), '#c9c4b6')
    add('gach', new T.PlaneGeometry(sau, w - .2).rotateX(-PI / 2).translate(-sau / 2, .05, 0), '#e8e6e0'); add('trongtiem', new T.PlaneGeometry(sau, w - .2).rotateX(PI / 2).translate(-sau / 2, hc + .25, 0), '#eef0ee')
    for (const q of [-1, 1]) add('trongtiem', new T.PlaneGeometry(sau, hc + .3).translate(-sau / 2, hc / 2 + .1, q * (W - .13)), '#dfe6ea'); tamR('trongtiem', w - .2, hc + .3, -sau + .02, hc / 2 + .1, 0, '#d8e4ee')
    for (const x of [-1.2, -3.2]) for (const z of [-1.3, 1.3]) box('den', .12, .04, 1.3, x, hc + .22, z, hot('#f8fbff', 2.4))
    for (const q of [-1, 1]) chan(-sau / 2, q * (W - .06), sau, .14, 2.6); chan(-(11 + sau) / 2, 0, 11 - sau, w, 2.6)
    // mặt tiền: trụ hai bên, một cánh cửa kính mở gập mỗi bên
    for (const q of [-1, 1]) { box('tuong', .3, hc, .34, -.05, hc / 2, q * (W - .17), '#e6e2d6'); chan(-.05, q * (W - .17), .3, .34, 2.4); box('kim', 1.1, hc - .3, .05, .5, hc / 2, q * (W - .02), '#aeb5b8'); add('kinhtrong', new T.PlaneGeometry(1, hc - .5).translate(.5, hc / 2, q * (W - .05)), '#dfeef2') }
    // tủ kính: thân dưới, hai tầng kính, điện thoại nằm nghiêng có bảng giá trắng
    const may = (x, y, z, ry, i) => { const c = MAY[i % MAY.length], g = (a, b, d, X, Y, Z, m, k = 'tron') => add(k, new T.BoxGeometry(a, b, d).translate(X, Y, Z).rotateX(-.42).rotateY(ry).translate(x, y, z), m); g(.085, .012, .17, 0, 0, 0, c); g(.076, .002, .155, 0, .0075, 0, ['#2f5fb0', '#0d0e12', '#7a3a8a', '#0d0e12', '#1f7a7a', '#b04a2c'][i % 6], i % 2 ? 'den' : 'tron'); g(.06, .03, .004, 0, .02, .11, '#ffffff') }
    const tuKinh = (x, z, l, doc, ry) => { // doc: tủ chạy theo x
      const B = (k, L, h, d, y, c, e = 0) => doc ? box(k, L, h, d, x, y, z + e, c) : box(k, d, h, L, x + e, y, z, c)
      B('trongtiem', l, .5, .56, .3, '#e4eaee'); B('tron', l + .02, .08, .5, .08, '#3a4a5a'); B('trongtiem', l - .04, .02, .5, .57, '#f8fafb'); B('trongtiem', l - .04, .012, .4, .78, '#dfeaf0')
      const g = doc ? new T.BoxGeometry(l, .44, .58) : new T.BoxGeometry(.58, .44, l); add('kinhtrong', g.translate(x, .78, z), '#dff0f6')
      B('kim', l + .02, .025, .025, 1, '#c9d0d4', doc ? Math.cos(ry) * .29 : Math.sin(ry) * .29); B('kim', l + .02, .025, .025, 1, '#c9d0d4', -(doc ? Math.cos(ry) * .29 : Math.sin(ry) * .29))
      for (const t of [-1, 1]) for (const f of [-1, 1]) doc ? box('kim', .025, .46, .025, x + t * l / 2, .78, z + f * .28, '#c9d0d4') : box('kim', .025, .46, .025, x + f * .28, .78, z + t * l / 2, '#c9d0d4')
      const m = Math.floor(l / .19); for (let t = 0; t < 2; t++) for (let i = 0; i < m; i++) { const u = -l / 2 + .14 + i * .19, y = t ? .83 : .62, e = t ? -.08 : .1; doc ? may(x + u, y, z + Math.cos(ry) * e, ry, i * 5 + t * 3) : may(x + Math.sin(ry) * e, y, z + u, ry, i * 3 + t) }
      doc ? chan(x, z, l, .6, 1) : chan(x, z, .6, l, 1)
    }
    tuKinh(-2.3, W - .95, 3.2, true, PI); tuKinh(-2.3, -W + .95, 3.2, true, 0); tuKinh(-4.2, 0, 2.4, false, PI / 2)
    // vách treo ốp lưng, sạc, tai nghe; tranh quảng cáo tự vẽ
    for (const q of [-1, 1]) { for (let j = 0; j < 4; j++) for (let i = 0; i < 12; i++) box('tron', .1, .17, .012, -.9 - i * .24, 1.35 + j * .28, q * (W - .16), ch(['#e8485a', '#4a8ad8', '#f2c230', '#5fb88a', '#2b2d36', '#f0f0f0', '#b07ad0'])); }
    const tranh = (i, a, b, chu) => oBang(1.1, .85, (c, A, B) => { const g = c.createLinearGradient(0, 0, A, B); g.addColorStop(0, a); g.addColorStop(1, b); c.fillStyle = g; c.fillRect(0, 0, A, B); c.save(); c.translate(A * .74, B * .5); c.rotate(.25); c.fillStyle = '#101216'; c.fillRect(-A * .11, -B * .34, A * .22, B * .68); c.fillStyle = i ? '#7fd0ff' : '#ff9ac0'; c.fillRect(-A * .095, -B * .31, A * .19, B * .62); c.restore(); chu.split(' ').forEach((t, j, l) => dongChu(c, t, A * .32, B * (.5 + (j - (l.length - 1) / 2) * .26), A * .5, B * .24, '#fff')) })
    danBang(tranh(0, '#c81e4a', '#5a1a6a', 'MÁY MỚI VỀ'), 1.5, 1.15, -sau + .05, 1.95, 1.2); danBang(tranh(1, '#0f4a9a', '#1aa0c0', 'DÁN KÍNH NHANH'), 1.5, 1.15, -sau + .05, 1.95, -1.2)
    box('tron', .4, .5, .05, -4.7, 1.25, .1, '#22262c'); for (const z of [-.9, .9]) { limb('kim', V(-4.75, .05, z), V(-4.75, .5, z), .03, .03, '#8f979a', 5); add('tron', new T.CylinderGeometry(.19, .19, .07, 10).translate(-4.75, .53, z), '#c8232c') }
    // biển vàng chữ đỏ, logo tròn đơn giản
    box('kim', .16, 1.55, w, .1, hc + .86, 0, '#6f6a4a')
    const o = oBang(w - .04, 1.5, (c, a, b) => { c.fillStyle = '#f4c61e'; c.fillRect(0, 0, a, b); c.fillStyle = '#c81e26'; c.fillRect(0, b * .73, a, b * .27); c.beginPath(); c.arc(b * .44, b * .37, b * .3, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(b * .44, b * .37, b * .24, 0, 7); c.fill(); c.fillStyle = '#c81e26'; c.fillRect(b * .35, b * .2, b * .18, b * .34); c.fillStyle = '#fff'; c.fillRect(b * .375, b * .235, b * .13, b * .23); dongChu(c, 'ĐIỆN THOẠI', b * .8 + (a - b * .9) / 2, b * .15, a - b * 1.3, b * .2, '#c81e26', 800); dongChu(c, 'THANH TÙNG', b * .8 + (a - b * .9) / 2, b * .47, a - b * 1.02, b * .42, '#c81e26', 900); dongChu(c, 'MÁY MỚI - PHỤ KIỆN - SỬA CHỮA', a / 2, b * .87, a * .92, b * .17, '#fff', 700) }, 82)
    danBang(o, w - .04, 1.5, .19, hc + .86, 0); for (let i = 0; i < 5; i++) { limb('kim', V(.12, hc + 1.6, (i / 4 - .5) * w * .9), V(.7, hc + 1.85, (i / 4 - .5) * w * .9), .015, .015, '#3a3d40', 4); box('den', .16, .08, .22, .72, hc + 1.82, (i / 4 - .5) * w * .9, hot('#f4f8ff', 1.8)) }
    // tầng trên ốp tôn, cửa sổ khung đỏ, mái tôn xanh
    const h = tangTren(w, H0 + .2) + .2; tamR('ton', w, h, .02, H0 + h / 2, 0, '#c4cac8', w / 1.4, 1)
    for (const z of [-1.5, 1.5]) { box('kim', .1, 1.5, 1.7, .03, H0 + 1.75, z, '#b03028'); tamR('kinh', 1.5, 1.3, .1, H0 + 1.75, z, '#e6eef0'); for (const y of [0, 1]) box('kim', .04, y ? .05 : 1.3, y ? 1.5 : .05, .12, H0 + 1.75, z, '#b03028') }
    tamDoc('ton', w + .3, -9, H0 + h + 1.2, .8, H0 + h + .15, 0, '#2f7ab8'); tamR('ton', w + .3, .3, .81, H0 + h + .05, 0, '#2f7ab8', 4, 1)
    // biển cột ngoài hè và biển dựng đỏ
    const xh = .75
    limb('kim', V(xh, 0, W - .3), V(xh, 3.1, W - .3), .05, .05, '#7f868a', 6); box('kim', .9, 1.5, .1, xh, 2.45, W - .3, '#8a6a1c')
    const bc = oBang(.9, 1.5, (c, a, b) => { c.fillStyle = '#f4c61e'; c.fillRect(0, 0, a, b); c.fillStyle = '#c81e26'; c.fillRect(0, b * .62, a, b * .38); dongChu(c, 'THANH', a / 2, b * .2, a * .86, b * .2, '#c81e26', 900); dongChu(c, 'TÙNG', a / 2, b * .45, a * .8, b * .22, '#c81e26', 900); dongChu(c, 'MUA - BÁN', a / 2, b * .74, a * .8, b * .12, '#fff'); dongChu(c, 'SỬA CHỮA', a / 2, b * .89, a * .8, b * .12, '#fff') })
    for (const q of [PI, 0]) danBang(bc, .9, 1.5, xh, 2.45, W - .3 + (q ? -.06 : .06), q)
    chan(xh, W - .3, .2, .2, 2); chan(xh, -W + .45, .3, .7, 1.4)
    box('kim', .06, 1.3, .75, xh, .72, -W + .45, '#8f979a'); const bd = oBang(.75, 1.3, (c, a, b) => { c.fillStyle = '#c81e26'; c.fillRect(0, 0, a, b); ['ĐIỆN', 'THOẠI', 'THẺ', 'SẠC'].forEach((t, i) => dongChu(c, t, a / 2, b * (.15 + i * .235), a * .84, b * .18, i % 2 ? '#ffe04a' : '#fff')) }); danBang(bd, .72, 1.26, xh + .04, .72, -W + .45); danBang(bd, .72, 1.26, xh - .04, .72, -W + .45, -PI / 2)
  },
  nhe(N) { const W = TT.w / 2; N.hop(-11, -TT.sau, 0, 4.2, -W, W, '#b5ae9f', 'n'); N.hop(-TT.sau, 0, 4.2, 7.6, -W, W, '#c4cac8', '', '#a9aca6'); N.hop(-11, -TT.sau, 4.2, 7.6, -W, W, '#b5b0a4', 't'); for (const q of [-1, 1]) N.mat([[0, 0, q * W], [-TT.sau, 0, q * W], [-TT.sau, 4.2, q * W], [0, 4.2, q * W]], '#c9c4b6'); N.tam(-TT.sau + .05, .1, 2.8, -W + .2, W - .2, '#c9d4da', .9); N.tam(.19, 2.9, 4.4, -W, W, '#f0c21e', .7); for (const z of [-1.5, 1.5]) N.tam(.05, 5.2, 6.7, z - .8, z + .8, '#8a3a34'); N.mat([[.8, 7.7, W], [.8, 7.7, -W], [-9, 8.8, -W], [-9, 8.8, W]], '#2f7ab8') }
}

// ---------- xưởng mái tôn xanh bên kia cầu ----------
const xuong = {
  dung(n) {
    const w = n.s1 - n.s0, X = trCua(n) - HE, L = 26, H = 5.6
    box('cu', X, .05, w, X / 2, .03, 0, '#aaa69a')
    tamR('ton', w, H - 1, 0, H / 2 + .5, 0, '#c4d0d4', w / 1.6, 1); box('cu', .25, 1, w, 0, .5, 0, '#b4aea0'); for (const q of [-1, 1]) add('ton', new T.PlaneGeometry(L, H).translate(-L / 2, H / 2, q * w / 2), '#b4c0c4'); tamR('ton', w, H, -L, H / 2, 0, '#b4c0c4', 8, 1)
    for (const q of [-1, 1]) add('ton', new T.PlaneGeometry(L + 1.6, Math.hypot(w / 2 + .5, 3)).rotateX(-PI / 2).rotateX(q * Math.atan2(3, w / 2)).translate(-L / 2, H + 1.4, q * (w / 4 + .15)), '#2f6fb0')
    { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([.02, H, -w / 2, .02, H, w / 2, .02, H + 2.95, 0], 3)); add('ton', g, '#c4d0d4') }
    for (const z of [-6, 5]) { tamR('cuon', 5, 4.2, .05, 2.1, z, '#7f98a4', 2, 3); for (const q of [-1, 1]) box('kim', .16, 4.3, .16, .06, 2.15, z + q * 2.55, '#5f7884') } for (let i = 0; i < 6; i++) tamR('kinh', 1.6, .7, .06, 4.9, -w / 2 + 2 + i * 4, '#cfd8da')
    // đống vật liệu, gỗ ván, xe tải
    for (let i = 0; i < 5; i++) { const z = -w * .42 + i * 1.7; for (let j = 0; j < 5; j++) box('tron', 1.1, .12, 1.4, X * .4, .16 + j * .15, z, ch(['#c49a64', '#b98d58', '#d0a874'])); chan(X * .4, z, 1.1, 1.4, 1) }
    { const g = new T.ConeGeometry(2.6, 1.6, 12).translate(X * .5, .75, w * .36); add('dat', g, '#cdb684'); chan(X * .5, w * .36, 3, 3, 1.5) }
    oTo(X * .55, w * .06, .3, '#e6e8ea', 'tai')
  },
  nhe(N, n) { const w = (n.s1 - n.s0) / 2; N.hop(-26, 0, 0, 5.6, -w, w, '#c4d0d4', 'n', '#aebabe'); N.mat([[.8, 5.5, w + .4], [.8, 8.6, 0], [-26.8, 8.6, 0], [-26.8, 5.5, w + .4]], '#2f6fb0'); N.mat([[.8, 8.6, 0], [.8, 5.5, -w - .4], [-26.8, 5.5, -w - .4], [-26.8, 8.6, 0]], '#2f6fb0'); N.mat([[0, 5.5, w], [0, 5.5, -w], [0, 8.5, 0]], '#c4d0d4'); for (const z of [-6, 5]) N.tam(.05, 0, 4.2, z - 2.5, z + 2.5, '#7f98a4') }
}
void banNhua; void maiHien
export const RIENG = { ngo, vuon, rau, tre, bai, xang, tramyte, mattroido, thanhtung, xuong }
