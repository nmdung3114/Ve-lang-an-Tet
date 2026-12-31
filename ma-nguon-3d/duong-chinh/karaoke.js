// Karaoke Hoa Hồng Nhung: mặt tiền, sảnh có quầy, phòng hát vào được, lượt hát thử bấm theo nhịp. Vị trí theo ghim bản đồ, mặt tiền và nội thất là đoán.
// Bài hát thử (nhạc và lời) tự đặt cho game. Khung như mọi nhà: +x ra đường, +z bên trái khi nhìn vào.
import * as D from './main.js'
import { VIEC } from './dang_ky.js'
import { khungNha, tamR, toi, DS } from './nha_cho.js'
import { oBang, danBang, chan, sanTruoc, dat, trCua, longDo } from './pho_moi_nha.js'
import { dongChu } from './bo_dung_cho.js'
import { NHA } from './pho_moi_so.js'
const { T, PI, V, add, box, limb, ball, hot } = D
const NH = NHA.find(n => n.kieu === 'karaoke'), F = khungNha((NH.s0 + NH.s1) / 2, NH.S, trCua(NH)), W = (NH.s1 - NH.s0) / 2 - .02, HC = 3, SAU = 12
const TIVI = V(-11.75, 1.72, -1.95), DUNG = V(-8.1, 1.6, -1.55), MIC = V(-9.4, 0, -1.2)
const the = v => v.clone().applyMatrix4(F)
let khuHien = null

// bông hồng: ba vòng cánh
const hong = (x, y, z, k, c = '#d81e4a', ry = PI / 2) => { for (let v = 0; v < 3; v++) { const m = [7, 5, 3][v], R = k * [.5, .32, .16][v]; for (let i = 0; i < m; i++) { const a = i / m * 6.283 + v * .5; add('tron', new T.CircleGeometry(k * [.34, .26, .2][v], 6).translate(Math.cos(a) * R, Math.sin(a) * R, .02 + v * .035).rotateY(ry).translate(x, y, z), toi(c, .75 + v * .18)) } } for (const a of [-.5, 3.6]) add('tron', new T.CircleGeometry(k * .3, 4).scale(1, .5, 1).rotateZ(a).translate(Math.cos(a) * k * .95, Math.sin(a) * k * .95, 0).rotateY(ry).translate(x, y, z), '#2f7a3a') }

export const karaoke = {
  dung(n) {
    const X = sanTruoc(n), H0 = 4.3, DO = '#3a1428', neon = (a, b, c, k = 2.2) => limb('den', a, b, .022, .022, hot(c, k), 5)
    // vỏ: tường sau, hai hông, trần
    box('cu', SAU, H0 + 3.2, .14, -SAU / 2, (H0 + 3.2) / 2, W - .07, '#b9a9a4'); box('cu', SAU, H0 + 3.2, .14, -SAU / 2, (H0 + 3.2) / 2, -W + .07, '#b9a9a4'); box('cu', .14, H0 + 3.2, 2 * W, -SAU, (H0 + 3.2) / 2, 0, '#a99c96')
    box('cu', SAU, .16, 2 * W, -SAU / 2, H0 + 3.28, 0, '#a99c96'); box('cu', .14, .5, 2 * W, -.07, H0 + 3.6, 0, '#4a1f38'); box('cu', 5, 3, 2 * W * .9, -SAU - 2.5, 1.5, 0, '#aaa29a')
    for (const q of [-1, 1]) chan(-SAU / 2, q * (W - .07), SAU, .16, 2.8); chan(-SAU, 0, .2, 2 * W, 2.8)
    // mặt tiền ốp tối, cửa kính mở giữa, hai mảng kính mờ ánh hồng
    for (const q of [-1, 1]) {
      box('da', .16, HC, W - 1.05, 0, HC / 2, q * (W + 1.05) / 2, DO); chan(0, q * (W + 1.05) / 2, .18, W - 1.05, 2.8)
      tamR('den', 1.7, 1.9, .1, 1.55, q * 2.7, hot('#7a1f4a', .55)); for (const y of [.6, 2.5]) neon(V(.13, y, q * 1.85), V(.13, y, q * 3.55), '#ff5aa0'); for (const z of [1.85, 3.55]) neon(V(.13, .6, q * z), V(.13, 2.5, q * z), '#ff5aa0')
      hong(.12, 1.5, q * 2.7, .62, '#f03a6a'); box('kim', 1, HC - .4, .05, .5, HC / 2 - .1, q * 1.02, '#c9a04a'); add('kinhtrong', new T.PlaneGeometry(.92, HC - .6).translate(.5, HC / 2 - .1, q * .99), '#ffd9e6')
      box('tuong', .55, .6, .55, .9, .3, q * 1.75, '#2a1a22'); dat(DS.la, .9, .55, q * 1.75, q, 1.6); chan(.9, q * 1.75, .55, .55, 1)
    }
    box('da', .16, H0 - HC, 2 * W, 0, (H0 + HC) / 2, 0, DO); box('via', 1, .06, 2.4, .5, .03, 0, '#a03048')
    // biển lớn tầng trên
    box('tron', .12, 3.3, 2 * W, .02, H0 + 1.6, 0, '#2a0f1e')
    const o = oBang(8.4, 2.6, (c, a, b) => {
      const g = c.createLinearGradient(0, 0, a, b); g.addColorStop(0, '#4a0f2c'); g.addColorStop(.5, '#7a1440'); g.addColorStop(1, '#3a0c2a'); c.fillStyle = g; c.fillRect(0, 0, a, b)
      for (let i = 0; i < 60; i++) { c.fillStyle = `rgba(255,${120 + i % 5 * 25},${160 + i % 3 * 30},${.12 + i % 4 * .06})`; c.beginPath(); c.arc(i * 97 % a, i * 53 % b, 2 + i % 5, 0, 7); c.fill() }
      const boH = (x, y, R) => { for (let v = 0; v < 4; v++) for (let i = 0; i < 8 - v; i++) { const t = i / (8 - v) * 6.283 + v * .6, q = R * (.72 - v * .2); c.fillStyle = ['#b0173c', '#d42350', '#f0486e', '#ff8aa4'][v]; c.beginPath(); c.ellipse(x + Math.cos(t) * q, y + Math.sin(t) * q, R * (.42 - v * .06), R * (.3 - v * .04), t + 1.57, 0, 7); c.fill() } }
      for (const [x, y, R] of [[.09, .62, .27], [.17, .8, .17], [.91, .62, .27], [.83, .8, .17]]) { c.fillStyle = '#2f7a3a'; c.beginPath(); c.ellipse(a * x, b * y + R * b * .8, R * b * .5, R * b * .2, .5, 0, 7); c.fill(); boH(a * x, b * y, R * b) }
      c.shadowColor = '#ff4a90'; c.shadowBlur = 14; dongChu(c, 'KARAOKE', a / 2, b * .24, a * .4, b * .24, '#ffe9a0', 900); dongChu(c, 'HOA HỒNG NHUNG', a / 2, b * .6, a * .6, b * .32, '#ffffff', 900); c.shadowBlur = 0; dongChu(c, 'PHÒNG LẠNH - ÂM THANH HAY', a / 2, b * .88, a * .44, b * .11, '#ffc2d8', 600)
    }, 50)
    danBang(o, 8.4, 2.6, .1, H0 + 1.65, 0)
    for (const y of [H0 + .28, H0 + 3.02]) neon(V(.14, y, -W + .2), V(.14, y, W - .2), '#ff3a8a'); for (const z of [-W + .2, W - .2]) neon(V(.14, H0 + .28, z), V(.14, H0 + 3.02, z), '#ff3a8a')
    // sàn, trần sảnh
    add('gach', new T.PlaneGeometry(SAU, 2 * W - .2).rotateX(-PI / 2).translate(-SAU / 2, .045, 0), '#6a4654'); add('trongtiem', new T.PlaneGeometry(SAU, 2 * W - .2).rotateX(PI / 2).translate(-SAU / 2, HC + .3, 0), '#2a1a2c')
    const vach = (x0, x1, z0, z1, c, y0 = 0, y1 = HC + .3) => add('trongtiem', new T.BoxGeometry(Math.abs(x1 - x0) || .1, y1 - y0, Math.abs(z1 - z0) || .1).translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2), c)
    for (const q of [-1, 1]) vach(-.1, -4.75, q * (W - .16), q * (W - .16), '#6a2f4c')
    // vách ngăn sảnh với hai phòng
    const VN = -4.8; vach(VN, VN, -W + .1, -2.65, '#7a3558'); vach(VN, VN, -1.35, 1.35, '#7a3558'); vach(VN, VN, 2.65, W - .1, '#7a3558'); vach(VN, VN, -2.65, -1.35, '#7a3558', 2.25); vach(VN, VN, 1.35, 2.65, '#7a3558', 2.25)
    chan(VN, (-W - 2.65) / 2, .12, W - 2.65, 2.8); chan(VN, 0, .12, 2.7, 2.8); chan(VN, (W + 1.35) / 2, .12, W - 1.35, 2.8)
    box('tron', .08, 2.2, 1.26, VN, 1.1, 2, '#3a1a14'); add('den', new T.CircleGeometry(.2, 16).rotateY(PI / 2).translate(VN + .06, 1.65, 2), hot('#ffb04a', 1)); box('kim', .1, .3, .05, VN + .08, 1.05, 1.5, '#d9b04a')
    for (const q of [-2.65, -1.35]) neon(V(VN + .08, .05, q), V(VN + .08, 2.25, q), '#46d8ff'); neon(V(VN + .08, 2.25, -2.65), V(VN + .08, 2.25, -1.35), '#46d8ff')
    const so = (t, z) => danBang(oBang(1, .3, (c, a, b) => { c.fillStyle = '#1a0f1c'; c.fillRect(0, 0, a, b); dongChu(c, t, a / 2, b * .55, a * .9, b * .7, '#ffe08a') }), 1, .3, VN + .07, 2.55, z); so('PHÒNG 1', -2); so('PHÒNG 2', 2)
    // quầy lễ tân cong, kệ nước, ghế chờ
    for (let i = 0; i < 6; i++) { const t = -.75 + i * .3, x = -2.7 - Math.cos(t) * .9 + .9, z = 2.75 + Math.sin(t) * 1.25; add('trongtiem', new T.BoxGeometry(.5, 1.02, .46).rotateY(-t * .8).translate(x, .55, z), i % 2 ? '#8a3a5c' : '#a04a6e'); add('da', new T.BoxGeometry(.62, .06, .5).rotateY(-t * .8).translate(x, 1.09, z), '#e8dcd4') }
    chan(-2.6, 2.75, .7, 2.6, 1.1); neon(V(-2.05, .2, 1.8), V(-2.05, .2, 3.7), '#ff5aa0', 1.6)
    box('tron', .3, .26, .4, -2.75, 1.26, 2.3, '#1b1c20'); tamR('den', .36, .22, -2.93, 1.27, 2.3, '#9fd0ff', 1, 1, -PI / 2); for (const z of [3.1, 3.3]) add('tron', new T.CylinderGeometry(.035, .045, .16, 6).translate(-2.7, 1.2, z), '#c8232c')
    for (let j = 0; j < 4; j++) { box('tron', .32, .04, 2.2, -4.5, 1 + j * .42, 3.2, '#4a2a1c'); for (let i = 0; i < 13; i++) add('tron', new T.CylinderGeometry(.04, .045, .24, 6).translate(-4.48, 1.14 + j * .42, 2.2 + i * .165), ['#c8232c', '#2f7a3a', '#e8a02c', '#f0f0ec', '#2f62b0'][(i + j * 2) % 5]) }
    const sofa = (x, z, l, doc, c) => { const B = (a, h, b, dx, y, dz, m) => doc ? box('trongtiem', b, h, a, x + dz, y, z + dx, m) : box('trongtiem', a, h, b, x + dx, y, z + dz, m), s = doc ? 1 : Math.sign(-z) || 1; B(l, .4, .8, 0, .24, 0, c); B(l, .55, .22, 0, .7, -s * .32, toi(c, .85)); const m = Math.round(l / .75); for (let i = 0; i < m; i++) B(l / m - .05, .12, .55, (i + .5) * l / m - l / 2, .49, s * .08, toi(c, 1.15)); doc ? chan(x, z, .8, l, .9) : chan(x, z, l, .8, .9) }
    sofa(-2.4, -W + .65, 2.6, false, '#a02848'); box('kinh', .9, .05, .5, -2.4, .42, -2.7, '#cfe0e6'); for (const a of [-.35, .35]) box('kim', .05, .4, .4, -2.4 + a, .2, -2.7, '#c9a04a'); chan(-2.4, -2.7, .9, .5, .7)
    hong(-.6 - 1.8, 1.9, -W + .28, .6, '#f03a6a', 0); longDo(-1.6, HC + .2, 0, 1); longDo(-3.4, HC + .2, 0, 1)
    // ===== phòng 1 =====
    const zP = .35; vach(-4.86, -SAU + .1, zP, zP, '#3a2350'); chan((-4.86 - SAU) / 2, zP, SAU - 4.86, .14, 2.8)
    for (let i = 0; i < 9; i++) { const x = -5.3 - i * .76; vach(x - .33, x + .33, -W + .2, -W + .26, i % 2 ? '#4a2a66' : '#5c3278', .1, HC); vach(x - .33, x + .33, zP - .08, zP - .12, i % 2 ? '#4a2a66' : '#5c3278', .1, HC) }
    vach(-SAU + .12, -SAU + .16, -W + .1, zP, '#2f1c44'); vach(VN - .08, VN - .1, -W + .1, -2.65, '#4a2a66'); vach(VN - .08, VN - .1, -1.35, zP, '#4a2a66')
    // ti vi, loa, đèn viền
    box('tron', .1, 1.5, 2.6, -11.82, 1.72, TIVI.z, '#0c0c10'); for (const q of [-1, 1]) { box('tron', .42, 1.1, .4, -11.5, .6, TIVI.z + q * 1.75, '#15151a'); for (const [y, a] of [[.42, .15], [.84, .1]]) add('tron', new T.CylinderGeometry(a, a, .02, 14).rotateZ(PI / 2).translate(-11.28, y, TIVI.z + q * 1.75), '#4a4c54'); chan(-11.5, TIVI.z + q * 1.75, .42, .4, 1.2) } box('tron', .4, .4, 1.6, -11.6, .3, TIVI.z, '#22181c'); for (let i = 0; i < 3; i++) box('kim', .3, .1, .5, -11.55, .56, TIVI.z - .5 + i * .5, '#33353c')
    for (const [y, c] of [[HC + .12, '#b04aff'], [.12, '#3a8aff']]) { neon(V(-4.95, y, -W + .32), V(-SAU + .25, y, -W + .32), c); neon(V(-4.95, y, zP - .16), V(-SAU + .25, y, zP - .16), c); neon(V(-SAU + .25, y, -W + .32), V(-SAU + .25, y, zP - .16), c) }
    sofa(-8.2, -W + .75, 5, false, '#7a1f3a'); box('tron', 1.7, .06, .7, -8, .5, -2.95, '#241418'); for (const a of [-.7, .7]) box('kim', .06, .46, .5, -8 + a, .25, -2.95, '#c9a04a'); chan(-8, -2.95, 1.7, .7, .8)
    // đĩa quả, lon nước, micro, sổ bài
    add('tron', new T.CylinderGeometry(.24, .16, .06, 12).translate(-8.3, .57, -2.95), '#f0f0ec'); for (let i = 0; i < 9; i++) ball('tron', V(-8.3 + .13 * Math.cos(i * 2.4) * (i > 5 ? .4 : 1), .64 + (i > 5 ? .07 : 0), -2.95 + .13 * Math.sin(i * 2.4) * (i > 5 ? .4 : 1)), .055, i % 3 ? '#f28a1c' : '#c8232c', [1, 1, 1], 5)
    for (let i = 0; i < 5; i++) add('kim', new T.CylinderGeometry(.033, .033, .13, 7).translate(-7.7 + (i % 3) * .12, .6, -3.1 + (i > 2 ? .16 : 0)), ['#c8232c', '#2f7a3a', '#e8a02c'][i % 3]); box('tron', .3, .03, .22, -7.45, .55, -2.8, '#8a2038')
    limb('kim', V(MIC.x, .04, MIC.z), V(MIC.x, 1.25, MIC.z), .015, .012, '#c9ced2', 5); add('kim', new T.CylinderGeometry(.18, .2, .03, 12).translate(MIC.x, .06, MIC.z), '#3a3d44'); limb('tron', V(MIC.x, 1.25, MIC.z), V(MIC.x + .13, 1.36, MIC.z), .02, .027, '#1b1c20', 6); ball('kim', V(MIC.x + .16, 1.385, MIC.z), .045, '#8f979c', [1, 1, 1], 6); chan(MIC.x, MIC.z, .25, .25, 1.2)
    limb('kim', V(-8.3, HC + .3, -1.7), V(-8.3, HC - .02, -1.7), .012, .012, '#8f979c', 4)
    void X
  },
  // những thứ chuyển động: ti vi, quả cầu gương, đốm sáng
  song(khu) {
    const G = new T.Group(); G.matrixAutoUpdate = false; G.matrix.copy(F); khu.G.add(G)
    const cv = document.createElement('canvas'); cv.width = 512; cv.height = 288
    const vt = new T.CanvasTexture(cv); vt.colorSpace = T.SRGBColorSpace
    const tv = new T.Mesh(new T.PlaneGeometry(2.44, 1.36).rotateY(PI / 2), new T.MeshBasicMaterial({ map: vt })); tv.position.copy(TIVI); tv.position.x = -11.76
    const cau = new T.Mesh(new T.IcosahedronGeometry(.2, 1), new T.MeshStandardMaterial({ color: 0xdfe4ee, roughness: .15, metalness: .5, flatShading: true, emissive: 0x6a5a8a, emissiveIntensity: .5 })); cau.position.set(-8.3, HC - .2, -1.7)
    const N = 22, dom = new T.InstancedMesh(new T.CircleGeometry(.16, 7).rotateX(-PI / 2), new T.MeshBasicMaterial({ transparent: true, opacity: .5, depthWrite: false, blending: T.AdditiveBlending }), N), m = new T.Matrix4(), M = [0xff4a90, 0x4ac0ff, 0xffd24a, 0x8a5aff, 0x5aff9a]
    for (let i = 0; i < N; i++) dom.setColorAt(i, new T.Color(M[i % 5])); dom.frustumCulled = false
    G.add(tv, cau, dom); for (const x of [tv, cau, dom]) x.userData.khongChan = true
    let t = 0
    khuHien = { cv, vt, ve: (d1 = '', d2 = '', f = 0) => veTivi(cv, vt, d1, d2, f), nhip: 0 }; khuHien.ve()
    return { buoc(dt) { t += dt; cau.rotation.y = t * .7; for (let i = 0; i < N; i++) { const a = t * .35 + i * 1.7, R = .5 + (i * .37 % 1) * 2, x = -8.3 + Math.cos(a) * R * 1.4, z = -1.95 + Math.sin(a) * Math.min(R, 2.05), k = 1 + khuHien.nhip * .8; m.makeScale(k, 1, k); m.setPosition(x, .06, z); dom.setMatrixAt(i, m) } dom.instanceMatrix.needsUpdate = true; khuHien.nhip *= .92 }, don() { khuHien = null } }
  },
  nhe(N) { // khối nhẹ không chặn đường, hai lớp tường mỏng
    const H = 7.5, m = '#4a1f38'; N.hop(-SAU, -.02, 3.1, H, -W, W, m, '', '#9a8a88'); for (const q of [-1, 1]) { N.mat([[0, 0, q * W], [-SAU, 0, q * W], [-SAU, 3.1, q * W], [0, 3.1, q * W]], '#a89a94'); N.tam(0, 0, 3.1, q > 0 ? 1.05 : -W, q > 0 ? W : -1.05, m); N.tam(.06, .6, 2.5, q * 2.7 - .85, q * 2.7 + .85, '#8a2a58', .9) } N.tam(-4.8, 0, 3.1, -W, W, '#7a3558', .5); N.tam(-SAU, 0, 3.1, -W, W, '#a89a94'); N.tam(.12, 4.65, 7.2, -4.1, 4.1, '#a01c50', .9); N.hop(-SAU - 5, -SAU, 0, 3, -W * .9, W * .9, '#aaa29a', 't')
  }
}

// ---------- màn ti vi ----------
const veTivi = (cv, vt, d1, d2, f) => {
  const c = cv.getContext('2d'), a = cv.width, b = cv.height, g = c.createLinearGradient(0, 0, 0, b); g.addColorStop(0, '#1b2a5a'); g.addColorStop(.6, '#7a4a7a'); g.addColorStop(1, '#2a1a3a'); c.fillStyle = g; c.fillRect(0, 0, a, b)
  c.fillStyle = '#ffd9a0'; c.beginPath(); c.arc(a * .76, b * .3, 26, 0, 7); c.fill(); c.fillStyle = '#22183a'; c.beginPath(); c.moveTo(0, b * .62); for (let i = 0; i <= 16; i++) c.lineTo(i * a / 16, b * (.56 + .05 * Math.sin(i * 1.3))); c.lineTo(a, b); c.lineTo(0, b); c.fill()
  c.strokeStyle = '#4d3328'; c.lineWidth = 6; c.beginPath(); c.moveTo(30, b); c.quadraticCurveTo(60, b * .5, 130, b * .22); c.stroke(); for (let i = 0; i < 40; i++) { c.fillStyle = ['#ff8fb3', '#ff6f9c', '#ffc2d4'][i % 3]; c.beginPath(); c.arc(40 + (i * 37 % 120), b * .12 + (i * 53 % 120), 5, 0, 7); c.fill() }
  if (!d1) { dongChu(c, 'TẾT VỀ TRÊN NGÕ', a / 2, b * .5, a * .8, 44, '#fff', 800); dongChu(c, 'Chọn "Hát thử" để bắt đầu', a / 2, b * .82, a * .7, 22, '#ffe08a', 600) } else { dongChu(c, d1, a / 2, b * .66, a * .92, 34, '#ffe04a', 800); dongChu(c, d2, a / 2, b * .86, a * .88, 28, '#ffffff', 700); c.fillStyle = '#ffffff55'; c.fillRect(20, b - 10, a - 40, 4); c.fillStyle = '#ff5a90'; c.fillRect(20, b - 10, (a - 40) * f, 4) }
  vt.needsUpdate = true
}

// ---------- bài hát thử: [phách, nốt midi, độ dài, tiếng]; 96 nhịp mỗi phút ----------
const NHIP = 60 / 96, CAU = [
  ['Tết về trên ngõ nhỏ', [[0, 67, 1, 'Tết'], [1, 69, 1, 'về'], [2, 71, .5, 'trên'], [2.5, 74, 1, 'ngõ'], [3.5, 71, 1.5, 'nhỏ']]],
  ['hoa đào nở bên sân', [[8, 74, 1, 'hoa'], [9, 71, 1, 'đào'], [10, 76, .5, 'nở'], [10.5, 74, 1, 'bên'], [11.5, 69, 1.5, 'sân']]],
  ['Mẹ ngồi trông nồi bánh', [[16, 67, 1, 'Mẹ'], [17, 64, 1, 'ngồi'], [18, 67, .5, 'trông'], [18.5, 69, 1, 'nồi'], [19.5, 71, 1.5, 'bánh']]],
  ['khói thơm bay rất gần', [[24, 74, 1, 'khói'], [25, 71, 1, 'thơm'], [26, 69, .5, 'bay'], [26.5, 71, 1, 'rất'], [27.5, 67, 1.5, 'gần']]],
  ['Đường xa con lại về', [[32, 71, 1, 'Đường'], [33, 74, 1, 'xa'], [34, 76, .5, 'con'], [34.5, 74, 1, 'lại'], [35.5, 71, 1.5, 'về']]],
  ['cả nhà cười bên hiên', [[40, 76, 1, 'cả'], [41, 74, 1, 'nhà'], [42, 71, .5, 'cười'], [42.5, 69, 1, 'bên'], [43.5, 67, 2.5, 'hiên']]]
], NOT = CAU.flatMap(([, l], c) => l.map(([p, m, d, x]) => ({ p: p + 4, m, d, x, c }))), HOP_AM = [[43, 59, 62], [40, 59, 64], [36, 60, 64], [38, 57, 62]], TONG = 4 + 48
const tanSo = m => 440 * 2 ** ((m - 69) / 12)
const nhacCu = (o, t, m, d, v, kieu) => { const { ac, ra } = o, g = ac.createGain(), a = ac.createOscillator(); a.frequency.value = tanSo(m); g.gain.setValueAtTime(0, t); g.connect(ra)
  if (kieu === 'giong') { a.type = 'sawtooth'; const f = ac.createBiquadFilter(), l = ac.createOscillator(), lg = ac.createGain(); f.type = 'lowpass'; f.frequency.value = 1500; f.Q.value = 2; l.frequency.value = 5.4; lg.gain.value = tanSo(m) * .008; l.connect(lg); lg.connect(a.frequency); l.start(t); l.stop(t + d + .2); a.connect(f); f.connect(g); g.gain.linearRampToValueAtTime(v, t + .05); g.gain.setValueAtTime(v, t + d * .8); g.gain.linearRampToValueAtTime(0, t + d + .1) } else { a.type = kieu === 'tram' ? 'triangle' : 'sine'; a.connect(g); g.gain.linearRampToValueAtTime(v, t + .01); g.gain.exponentialRampToValueAtTime(.001, t + d) }
  a.start(t); a.stop(t + d + .2) }
const trong = (o, t, nang) => { const { ac, ra } = o, g = ac.createGain(), a = ac.createOscillator(); a.type = nang ? 'sine' : 'triangle'; a.frequency.setValueAtTime(nang ? 120 : 5200, t); if (nang) a.frequency.exponentialRampToValueAtTime(45, t + .12); g.gain.setValueAtTime(nang ? .3 : .025, t); g.gain.exponentialRampToValueAtTime(.001, t + (nang ? .18 : .05)); a.connect(g); g.connect(ra); a.start(t); a.stop(t + .25) }

let dang = false
const maHat = k => {
  const KB = window.LANG.KB, $ = i => document.getElementById(i), cam = k.cam
  let t, dv, trung, kq, cau, o2, q, hetTay, xong = false, lop = null
  const cu = { p: cam.position.clone(), q: cam.quaternion.clone() }, P = the(DUNG), Q = new T.Quaternion(), dich = the(V(TIVI.x, 1.62, TIVI.z))
  { const m = new T.Matrix4().lookAt(P, dich, V(0, 1, 0)); Q.setFromRotationMatrix(m) }
  const datLai = () => { t = -1.2; dv = 0; trung = 0; kq = NOT.map(() => 0); cau = -1; q = ''; hetTay = 0; xong = false; khuHien && khuHien.ve() }
  const ra = () => { if (dang) k.man(() => { if (dang) KB.ra() }, 300) }
  // một băng nốt chạy từ phải sang trái, chạm vạch thì bấm
  const taoLop = () => { lop = document.createElement('canvas'); lop.width = 900; lop.height = 130; lop.style.cssText = 'position:absolute;left:50%;top:max(60px,14%);width:min(62vw,560px);transform:translateX(-50%);z-index:6;pointer-events:none;border-radius:14px'; ($('viec').parentElement || document.body).appendChild(lop) }
  const veLop = p => {
    const c = lop.getContext('2d'); c.clearRect(0, 0, 900, 130); c.fillStyle = 'rgba(24,12,30,.74)'; c.fillRect(0, 0, 900, 130); c.fillStyle = '#ff5a90'; c.fillRect(148, 8, 5, 88)
    for (let i = 0; i < NOT.length; i++) { const n = NOT[i], x = 150 + (n.p - p) * 128, y = 78 - (n.m - 64) * 4.6, w = n.d * 128 - 14; if (x > 900 || x + w < 0) continue; c.fillStyle = kq[i] > 0 ? '#ffe04a' : kq[i] < 0 ? '#6a5a70' : '#8fd0ff'; c.beginPath(); c.roundRect(x, y, Math.max(16, w), 17, 8); c.fill(); c.font = '700 25px "Noto Sans",sans-serif'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(n.x, x, 113) }
    c.fillStyle = '#fff'; c.font = '700 24px "Noto Sans",sans-serif'; c.textAlign = 'right'; c.fillText(Math.round(trung / NOT.length * 100) + ' điểm', 886, 22); if (q) { c.textAlign = 'left'; c.fillStyle = '#ffe04a'; c.fillText(q, 14, 22) }
  }
  const bam = () => { const p = t / NHIP; let b = -1, m = .42; NOT.forEach((n, i) => { const e = Math.abs(n.p - p); if (!kq[i] && e < m) { m = e; b = i } }); if (b < 0) { q = 'Chưa tới'; hetTay = .5; return } const d = m < .16 ? 1 : .7; kq[b] = d; trung += d; q = d === 1 ? 'Hay!' : 'Được'; hetTay = .6; if (khuHien) khuHien.nhip = 1; const o = k.loa(); if (o) nhacCu(o, o.ac.currentTime, NOT[b].m, NOT[b].d * NHIP, d === 1 ? .16 : .1, 'giong') }
  const phim = e => { if (e.code === 'Space' && !e.repeat) { e.preventDefault(); bam() } }
  const nut = () => { k.haiNut('Hát', 'Hát', (s, x) => { if (x && !xong) bam() }); k.viec('Thôi hát', ra) }
  return {
    ten: 'Hát thử',
    bat() { dang = true; k.khoa = true; datLai(); taoLop(); nut(); addEventListener('keydown', phim); k.noi('Nốt chạm vạch hồng thì bấm Hát.', 4); o2 = 0 },
    buoc(dt) {
      if (!dang) return
      cam.position.lerp(P, Math.min(1, dt * 5)); cam.quaternion.slerp(Q, Math.min(1, dt * 5)); cam.updateMatrixWorld()
      if (xong) return
      const c = t / NHIP; t += dt; const p = t / NHIP, o = k.loa()
      // đệm: trầm và rải, xếp trước từng nửa phách
      while (o2 < TONG * 2 && o2 / 2 < p + .3) { const i = o2++, g = i / 2; if (o && g >= p - .1) { const h = HOP_AM[(g / 4 | 0) % 4], s = o.ac.currentTime + Math.max(0, (g - p) * NHIP); if (i % 4 === 0) nhacCu(o, s, h[0], .7, .16, 'tram'); nhacCu(o, s, h[1 + i % 2] + (i % 4 === 3 ? 12 : 0), .4, .05, 'rai'); if (i % 8 === 0) trong(o, s, 1); if (i % 2) trong(o, s, 0) } }
      NOT.forEach((n, i) => { if (!kq[i] && p > n.p + .45) { kq[i] = -1; q = 'Lỡ nhịp'; hetTay = .5 } })
      const m = NOT.findIndex(n => n.p + n.d > p), v = m < 0 ? CAU.length - 1 : NOT[m].c; if (v !== cau || Math.floor(p / 4) !== Math.floor(c / 4)) { cau = v; khuHien && khuHien.ve(CAU[v][0], CAU[v + 1] ? CAU[v + 1][0] : '', Math.min(1, Math.max(0, p / TONG))) }
      hetTay -= dt; if (hetTay <= 0) q = ''; veLop(p)
      if (p > TONG) { xong = true; const d = Math.round(trung / NOT.length * 100); k.haiNut(null); k.ket(d + ' điểm', d > 85 ? 'Cả phòng vỗ tay, đòi hát bài nữa.' : d > 55 ? 'Hát được đấy, chỉ hơi vội nhịp.' : 'Hát cho vui, Tết mà.', [['Hát lại', () => { datLai(); o2 = 0; nut() }], ['Thôi', ra]]) }
    },
    tat() { dang = false; removeEventListener('keydown', phim); lop && lop.remove(); lop = null; k.khoa = false; k.haiNut(null); cam.position.copy(cu.p); cam.quaternion.copy(cu.q); khuHien && khuHien.ve() },
    lui() { ra(); return true }, _bam: bam, _tt: () => ({ t, trung, kq })
  }
}
const TAM = the(V(-8.3, 0, -1.5))
VIEC.push({ gan: (s, d, p) => !dang && !!khuHien && !!p && Math.hypot(p.x - TAM.x, p.z - TAM.z) < 2.6, chu: 'Hát thử', lam: k => { const b = k || window.LANG.KB.k; b.man(() => window.LANG.KB.vao(window.HAT_THU = maHat(b)), 300) } })
