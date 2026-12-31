// Bộ dựng nhà phố ra Phố Mới: bản chi tiết (dựng khi tới gần) và bản khối nhẹ thường trực, cùng đọc pho_moi_so.js.
// Khung mỗi nhà: gốc ở chân mặt tiền, giữa nhà; +x quay ra đường, mép ngoài vỉa hè ở x = tr - 3.7; đứng ngoài đường nhìn vào thì +z ở bên trái.
import * as D from './main.js'
import { khungNha, tamR, tamDoc, tamGiac, toi, lanCan, oCua, oTret, maiHien, maiNha, DS } from './nha_cho.js'
import { NHE, dongChu, gopMau } from './bo_dung_cho.js'
import { uDem } from './canh3.js'
const { T, PI, V, K, add, box, limb, ball, tube, TM, hot } = D
export const HE = 5.9 // mép trong vỉa hè, cách tim đường
export const trCua = n => n.tr || 6.3
export const sauCua = n => n.sau || 11
let hat = 1
export const gieo = x => { hat = Math.round(x * 97) % 2147483646 + 1 }
export const r = () => (hat = hat * 16807 % 2147483647) / 2147483647
export const rg = (a, b) => a + (b - a) * r(), ch = a => a[r() * a.length | 0]
export const cur = () => D.L.cur
export const dat = (ds, x, y, z, ry = 0, k = 1, mau, rx = 0, rz = 0) => ds.push(Object.assign(TM(V(x, y, z), ry, k, rx, rz).premultiply(cur()), { mau: new T.Color(mau || '#ffffff') }))

// ---------- biển: mỗi khu một tấm ảnh 1024, vẽ lúc dựng, bỏ cùng khu ----------
const CO = 1024
let bang = null
export const moBang = () => { const cv = document.createElement('canvas'); cv.width = cv.height = CO; const c = cv.getContext('2d'); c.fillStyle = '#777'; c.fillRect(0, 0, CO, CO); bang = { cv, c, x: 2, y: 2, cao: 0, ds: [], nho: new Map() }; return bang }
export const oBang = (w, h, ve, net = 58) => {
  const a = Math.min(CO - 6, Math.round(w * net)), b = Math.round(h * net), q = bang
  if (q.x + a + 3 > CO) { q.x = 2; q.y += q.cao + 3; q.cao = 0 }
  if (q.y + b > CO) { console.error('phố mới: hết chỗ trên ảnh biển'); return [0, 0, .01, .01] }
  const c = q.c; c.save(); c.beginPath(); c.rect(q.x, q.y, a, b); c.clip(); c.translate(q.x, q.y); ve(c, a, b); c.restore()
  const o = [(q.x + .5) / CO, 1 - (q.y + b - .5) / CO, (q.x + a - .5) / CO, 1 - (q.y + .5) / CO]
  q.x += a + 3; q.cao = Math.max(q.cao, b)
  return o
}
export const danBang = (o, w, h, x, y, z, ry = PI / 2) => {
  const g = new T.PlaneGeometry(w, h).rotateY(ry).translate(x, y, z).applyMatrix4(cur()).toNonIndexed(), u = g.attributes.uv
  for (let i = 0; i < u.count; i++) u.setXY(i, o[0] + (o[2] - o[0]) * u.getX(i), o[1] + (o[3] - o[1]) * u.getY(i))
  bang.ds.push(g)
}
export const veBien = (c, a, b, o) => {
  c.fillStyle = o.nen; c.fillRect(0, 0, a, b)
  if (o.vach) { c.fillStyle = o.vach; c.fillRect(0, b * .78, a, b * .22) }
  let l = 0
  if (o.trai) { l = b * .9; c.fillStyle = o.trai; c.fillRect(0, 0, l, b); c.fillStyle = '#fff'; c.fillRect(l * .42, b * .24, l * .16, b * .52); c.fillRect(l * .24, b * .42, l * .52, b * .16) }
  if (o.vien) { c.strokeStyle = o.vien; c.lineWidth = Math.max(3, b * .08); c.strokeRect(b * .05, b * .05, a - b * .1, b * .9) }
  dongChu(c, o.chu, l + (a - l) / 2, b * (o.phu ? .4 : .54), (a - l) * .88, b * (o.phu ? .52 : .66), o.mau)
  if (o.phu) dongChu(c, o.phu, l + (a - l) / 2, b * .82, (a - l) * .8, b * .22, o.mau2 || o.mau, 600)
}
export const bienPho = (x, y, z, w, h, ry, o, net) => {
  const k = o.chu + w.toFixed(2) + h, q = bang.nho.get(k) || oBang(w, h, (c, a, b) => veBien(c, a, b, o), net)
  bang.nho.set(k, q); danBang(q, w, h, x, y, z, ry)
}
export const lamBang = () => {
  if (!bang.ds.length) return null
  const v = new T.CanvasTexture(bang.cv); v.colorSpace = T.SRGBColorSpace; v.anisotropy = 4
  const m = new T.Mesh(D.mergeGeometries(bang.ds), new T.MeshStandardMaterial({ map: v, roughness: .6, side: 2, emissive: 0xffffff, emissiveMap: v, emissiveIntensity: .12 }))
  m.onBeforeRender = () => { m.material.emissiveIntensity = uDem.value ? .85 : .12 }
  m.userData.khongChan = true; bang = null
  return m
}

// ---------- vật chắn thay thế: hộp đơn giản cho rào, bàn, xe; quét một lần khi khu dựng xong ----------
const HOP = []
export const chan = (x, z, dx, dz, h = 1.3, y = 0) => { const g = new T.BoxGeometry(dx, h, dz); g.deleteAttribute('uv'); g.deleteAttribute('normal'); HOP.push(g.translate(x, y + h / 2, z).applyMatrix4(cur())) }
export const lamChan = () => { if (!HOP.length) return null; const m = new T.Mesh(D.mergeGeometries(HOP)); m.material.dispose(); HOP.length = 0; m.visible = false; return m }

// ---------- mẫu nhỏ nướng thẳng vào khối chung ----------
const gLong = gopMau([[new T.SphereGeometry(.25, NHE ? 9 : 14, NHE ? 6 : 9).scale(1, .86, 1).translate(0, -.31, 0), '#e0201a'], ...[-.1, -.525].map(y => [new T.CylinderGeometry(.11, .11, .05, 8).translate(0, y, 0), '#d9a02c']), [new T.CylinderGeometry(.03, .05, .3, 5).translate(0, -.7, 0), '#c9301c']])
// hình có sẵn màu đỉnh: ghi vào danh sách, lúc gộp khu thì nướng vào khối cùng vật liệu
export const NUONG = [] // [vật liệu, hình, ma trận, màu nhân]
const TRANG = new T.Color(1, 1, 1)
export const longDo = (x, y, z, k = 1) => NUONG.push(['den', gLong, TM(V(x, y, z), 0, k).premultiply(cur()), TRANG])

// ---------- rào, cổng trước sân ----------
export const rao = (x, w, kieu, mau, zc = 0, rc = 2.6) => {
  const Z = [[w / 2, zc + rc / 2], [zc - rc / 2, -w / 2]], tru = kieu === 'gach' ? 'gachmoc' : 'tuong'
  for (const q of [-1, 1]) {
    const z = zc + q * (rc / 2 + .2)
    box(tru, .42, 2.05, .42, x, 1.02, z, kieu === 'gach' ? '#b5674c' : mau)
    box('tuong', .58, .1, .58, x, 2.1, z, toi(mau, 1.05))
    add('tuong', new T.ConeGeometry(.36, .22, 4).rotateY(PI / 4).translate(x, 2.26, z), toi(mau, .9))
    chan(x, z, .42, .42, 2)
    // cánh cổng mở gập vào trong
    const inox = kieu === 'opthap' ? '#3f8fc8' : kieu === 'daothap' ? '#3a3f44' : '#7a8288'
    for (let i = 0; i < 7; i++) limb('kim', V(x - .2 - i * .17, .1, z - q * .25), V(x - .2 - i * .17, 1.75, z - q * .25), .014, .012, inox, 4)
    for (const y of [.2, .95, 1.7]) box('kim', 1.15, .045, .035, x - .75, y, z - q * .25, inox)
    chan(x - .75, z - q * .25, 1.1, .08, 1.7)
  }
  for (const [a, b] of Z) {
    const l = a - b - .4; if (l < .3) continue
    const z = a > zc ? a - l / 2 : b + l / 2
    chan(x, z, .2, l, 1.4)
    if (kieu === 'gach' || kieu === 'daothap') {
      box(kieu === 'gach' ? 'gachmoc' : 'tuong', .2, .95, l, x, .47, z, kieu === 'gach' ? '#b0644a' : mau)
      box('tuong', .3, .08, l, x, .98, z, toi(mau, 1.02))
      if (kieu === 'daothap') for (let i = 0; i < l / .5; i++) box('kim', .03, .5, .03, x, 1.25, z - l / 2 + .2 + i * .5, '#3a3f44')
      if (kieu === 'daothap') box('kim', .04, .04, l, x, 1.5, z, '#3a3f44')
    } else {
      box('cu', .22, .5, l, x, .25, z, toi(mau, .9))
      const M = kieu === 'opthap' ? ['#e8432e', '#f2b02c', '#3f9a4a', '#3a7ac8'] : ['#6f787e']
      const m = Math.round(l / .18)
      for (let i = 0; i <= m; i++) limb('kim', V(x, .5, z - l / 2 + l * i / m), V(x, 1.5, z - l / 2 + l * i / m), .014, .01, M[i % M.length], 4)
      for (const y of [.65, 1.35]) box('kim', .03, .045, l, x, y, z, M[0] === '#6f787e' ? '#6f787e' : '#f2f2ee')
    }
  }
}

// ---------- mái Thái: hai mái dốc lớn quay trước sau, thêm đầu hồi nhỏ phía trước ----------
const maiThai = (n, w, x0, sau, H) => {
  const c = n.mm, dai = sau + x0, xm = (x0 - sau) / 2, h = Math.min(2.3, dai * .24), e = .55
  for (const q of [-1, 1]) tamDoc('ngoi', w + .7, xm, H + h, xm + q * (dai / 2 + e), H - .16, 0, c)
  for (const q of [-1, 1]) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([x0, H, q * w / 2, -sau, H, q * w / 2, xm, H + h, q * w / 2], 3)); add('tuong', g, toi(n.mau, .95)); limb('tuong', V(x0 + e, H - .18, q * (w / 2 + .32)), V(xm, H + h, q * (w / 2 + .32)), .07, .07, '#e9e2d2', 4) }
  box('cu', .26, .2, w + .7, xm, H + h + .02, 0, toi(c, .7))
  const b = w > 7 ? w * .42 : w * .56, z = w > 7 ? w * .22 : 0, k = b * .38, L = Math.min(dai * .45, 3.6)
  for (const q of [-1, 1]) add('ngoi', new T.PlaneGeometry(L + .9, Math.hypot(b / 2 + .3, k * 1.12)).rotateX(-PI / 2).rotateX(q * Math.atan2(k, b / 2)).translate(x0 + .55 - L / 2, H + k / 2 + .2, z + q * (b / 4 + .1)), c)
  tamGiac('tuong', x0 + .5, z - b / 2, z + b / 2, H + .2, k, n.mau)
  for (const q of [-1, 1]) limb('tuong', V(x0 + .98, H + .1, z + q * (b / 2 + .24)), V(x0 + .98, H + k + .24, z), .06, .06, '#efe8d8', 4)
  add('tron', new T.CircleGeometry(.2, 10).rotateY(PI / 2).translate(x0 + .53, H + .2 + k * .42, z), '#4a4440')
}

// ---------- một nhà ----------
const SAU = 3, HC = 2.62
export const caoTret = n => {
  const l = n.lau[0], co = n.bien, hB = co ? co.h : 0, bc0 = l && l.bc && l.bc.r > 0 && !(l.lui > .8)
  return n.kho ? Math.max(4.2, HC + hB + .7) : l || !co ? (co && bc0 ? Math.max(3.45, HC + hB + (n.hien && n.hien.k !== 'betong' ? .62 : .32)) : 3.45) : Math.max(3.3, 2.85 + hB * .8)
}
let xe_ = null
export const datOTo = f => { xe_ = f }
export const sanTruoc = n => {
  const tr = trCua(n), X = tr - HE, w = n.s1 - n.s0
  if (X > .05) box('via', X + .1, .05, w + .1, X / 2, .03, 0, n.san ? n.san[0] : '#c9c2b4')
  if (n.san && n.san[1] && X > 2.4) rao(X - .15, w, n.san[1], n.san[2], w * .08, n.kieu2 === 'truong' ? 3.2 : 2.6)
  if (n.cay2) for (const [k, x, z, c] of n.cay2) if (k === 'nho') { box('tuong', 1.5, .45, 1.5, x, .24, z, '#d9d2c2'); chan(x, z, 1.5, 1.5, .8) }
  if (n.oto) for (const o of n.oto) xe_(...o)
  // sân rộng: vệt nối tấm bê tông, rãnh nước dọc mép hè
  if (X > 1.4) { for (let z = -w / 2 + 1.5; z < w / 2; z += 3) box('tron', X - .2, .012, .025, X / 2 + .1, .058, z, '#8f897c'); box('cu', .5, .03, w * .9, X + .35, .075, 0, '#a59f92') }
  // bồn cây xây đá, hàng chậu xốp trồng rau
  if (n.bonda) { const x = Math.max(1.6, X - .9), z = w * .3; add('da', new T.CylinderGeometry(.72, .56, .6, 6).translate(x, .32, z), '#8f7f6c'); add('da', new T.CylinderGeometry(.78, .78, .1, 6).translate(x, .64, z), '#a89a86'); limb('tron', V(x, .6, z), V(x + .1, 1.7, z), .07, .045, '#5a4634', 5); for (let i = 0; i < 7; i++) dat(DS.la, x + rg(-.5, .5), 1.4 + r() * .7, z + rg(-.5, .5), r() * 6, rg(1, 1.6)); chan(x, z, 1.3, 1.3, 1.4); for (let i = 0; i < 4; i++) { box('tron', .4, .28, .62, x + .2, .2, z - 1.5 - i * .7, i % 2 ? '#e6e4de' : '#d9d4c8'); dat(DS.la, x + .2, .3, z - 1.5 - i * .7, i, .7) } chan(x + .2, z - 2.5, .4, 2.7, .6) }
  return X
}
export const dungNha = n0 => {
  const n = n0.lau.length ? n0 : { ...n0, lau: undefined }, lau = n0.lau, w = n.s1 - n.s0 - .04, tr = trCua(n), sau = sauCua(n), co = n.bien, hB = co ? co.h : 0
  gieo(n.s0)
  const kt = n.kho ? 'ton' : n.cu ? 'cu' : 'tuong', H0 = caoTret(n0), X = sanTruoc(n), k = '#b5ae9f'
  box('via', .7, .12, w, .3, .06, 0, '#c4bcac')
  box('cu', sau - SAU, H0, w, -(sau + SAU) / 2, H0 / 2, 0, k)
  for (const q of [-1, 1]) box(kt, SAU, H0, .1, -SAU / 2, H0 / 2, q * (w / 2 - .05), n.cu ? '#a9a294' : toi(n.mau, .88))
  box('cu', SAU, .12, w, -SAU / 2, H0 - .06, 0, k)
  // nhà phụ phía sau, mái tôn thấp
  const dp = n.phu === 0 ? 0 : 5 + r() * 5
  if (dp) box('cu', dp, 2.9, w * .92, -sau - dp / 2, 1.45, 0, toi(k, .95)); if (dp) tamDoc('ton', w * .98, -sau, 3.5, -sau - dp - .4, 2.95, 0, ch(['#8a9298', '#a0584a', '#5f7f98', '#8f8a80']))
  // mặt trệt
  box(kt, .14, H0 - HC, w, -.05, (H0 + HC) / 2, 0, n.mau)
  const T1 = n.cua.reduce((a, c) => a + c.w, 0), tru = Math.min(.34, w * .05), con = w - tru * (n.cua.length + 1)
  let z = w / 2
  const cot = z1 => { box(kt === 'ton' ? 'cu' : kt, .22, HC, tru, -.03, HC / 2, z1 - tru / 2, toi(n.mau, .97)); box('da', .25, .5, tru + .03, -.02, .25, z1 - tru / 2, toi(n.mau, .72)) }
  for (const c of n.cua) { cot(z); z -= tru; const b = con * c.w / T1; oTret(c, z - b / 2, b, HC, n.mau, kt); z -= b }
  cot(z)
  if (n.rem) for (let i = 0; i < 9; i++) box('tron', .06 + .04 * (i % 2), 2.3, w * .55 / 9 + .01, -.02, 1.4, w * .44 - i * w * .55 / 9, i % 2 ? n.rem : toi(n.rem, .84))
  // hiên, biển
  const mep = lau[0] && lau[0].bc && lau[0].bc.r > 0 && !(lau[0].lui > .8) ? lau[0].bc.r : 0
  let yB = HC + .12, xB = .1, mh = null
  if (n.hien) { if (n.hien.k === 'betong') mh = maiHien(n.hien, w, co ? HC + hB + .28 : HC + .2); else { mh = maiHien(n.hien, w, HC + .38); yB = HC + .42; xB = .16 } }
  if (co) {
    if (mep && yB + hB > H0) xB = mep + .1
    box('kim', .1, hB + .08, w * .97 + .06, xB, yB + hB / 2, 0, '#5f666a')
    bienPho(xB + .07, yB + hB / 2, 0, w * .97, hB, PI / 2, co)
    if (hB > 2) for (const q of [-.4, 0, .4]) limb('kim', V(-.02, yB + hB, q * w), V(-1.6, H0 + .1, q * w), .03, .03, '#5f666a', 4)
    if (hB > 1.25) for (const q of [-.3, .3]) { limb('kim', V(xB, yB + hB, q * w), V(xB + .7, yB + hB + .3, q * w), .018, .018, '#5f666a', 4); box('den', .2, .08, .3, xB + .74, yB + hB + .28, q * w, hot('#f4f8ff', 1.6)) }
  }
  if (n.dung) for (const q of [PI, 0]) { const x = .62 + (mh ? .4 : 0), z1 = w / 2 - .25; bienPho(x, 1.75, z1 + (q ? -.035 : .035), .95, 1.25, q, n.dung); if (q) { box('kim', .95, 1.25, .05, x, 1.75, z1, '#7f868a'); limb('kim', V(x, .06, z1), V(x, 1.2, z1), .03, .03, '#7f868a', 5) } }
  if (n.lanh) for (const q of [-.3, .3]) { box('kim', .3, .55, .8, .22, H0 - .35, q * w, '#e6e7e3'); add('tron', new T.CylinderGeometry(.2, .2, .02, 12).rotateZ(PI / 2).translate(.385, H0 - .35, q * w - .1), '#3b3f42') }
  // các tầng trên
  let y = H0, x0 = 0, lt = 0
  lau.forEach((l, i) => {
    const lui = l.lui || 0, h = 3.2, b = l.bc, m = l.cs.length
    if (lui > lt + .5) { box('cu', lui - lt + .1, .12, w, -(lui + lt) / 2, y + .02, 0, '#a9a294'); box('cu', .12, .45, w, -lt - .06, y + .24, 0, i ? lau[i - 1].mau : n.mau) }
    box('cu', sau - lui - .1, h, w, -(sau + lui + .1) / 2, y + h / 2, 0, l.cu ? '#a39c8d' : toi(l.mau, .82))
    box(l.ton ? 'ton' : l.cu ? 'cu' : 'tuong', .12, h, w, -lui - .06, y + h / 2, 0, l.mau)
    box('tuong', .1, .16, w + .02, -lui + .02, y + h - .1, 0, toi(l.mau, .88))
    l.cs.forEach((c, j) => oCua(c, -lui, y, w / 2 - w * (j + .5) / m, l.mc))
    // cửa sổ hông, thấy khi đứng đầu ngõ
    for (const q of [-1, 1]) if (r() < .5) tamR('kinh', .9, 1.1, -lui - 3 - r() * 3, y + 1.5, q * (w / 2 + .012), '#cfd6d8', 1, 1, 0)
    if (b) {
      const xl = -lui + b.r
      if (b.k !== 'cong') { box('tuong', b.r + .1, .16, w, -lui + b.r / 2, y - .02, 0, toi(l.mau, .92)); box('tuong', .14, .26, w + .02, xl, y - .04, 0, toi(b.m, .96)) } else box('tuong', b.r * .55, .16, w, -lui + b.r * .27, y - .02, 0, toi(l.mau, .92))
      lanCan(xl, y + .06, w - .16, b, -lui)
      if (r() < .6) for (let j = 0; j < 3; j++) dat(DS.la, xl - rg(-.1, .25), y + rg(.25, .6), rg(-.46, .46) * w, r() * 6, rg(.7, 1.3))
    }
    if (l.cot) for (let j = 0; j < l.cot; j++) { const q = (j / (l.cot - 1) - .5) * (w - .3), xl = b && b.r > 0 ? -lui + b.r : -.15; limb('tuong', V(xl, y, q), V(xl, y + h, q), .11, .1, '#ece4d6', 7) }
    y += h; lt = lui; x0 = -lui
  })
  const gia = lau.length ? n : { ...n, lau: [{ mau: n.mau }] }
  if (n.mai === 'thai') maiThai(gia, w, x0, sau, y)
  else if (n.mai === 'cheo') { tamDoc('ton', w + .3, -sau, y + 1.5, x0 + .8, y + .25, 0, n.mm); box('cu', sau, .16, w, -sau / 2, y + .08, 0, k); for (const q of [-1, 1]) limb('kim', V(x0 + .6, y, q * (w / 2 - .2)), V(x0 + .6, y + .3, q * (w / 2 - .2)), .04, .04, '#7f868a', 5) }
  else maiNha({ ...gia, bon: 1 }, w, x0, sau, y)
  if (n.tum || n.tumngoi) { const c = n.tum || '#9a4a3a'; box('tuong', 3.4, 2.5, w * .8, x0 - 3.6, y + 1.3, -w * .06, toi(gia.lau.at(-1).mau, .95)); tamR('chop', .8, 1.9, x0 - 1.88, y + 1.1, -w * .2, '#7a5a42'); for (const q of [-1, 1]) tamDoc('ngoi', w * .92, x0 - 3.6, y + 3.4, x0 - 3.6 + q * 2.1, y + 2.5, -w * .06, c) }
  if (n.bon) bonNuoc(x0 - 2.2, y + .1, w * .1)
  dayNha(n, w, tr, lau.length ? H0 + 1.4 : H0 - .2)
  if (n.bat) { const g = new T.PlaneGeometry(2.6, 3.2, 5, 5).rotateX(-PI / 2), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, 2.55 - (p.getX(i) + 1.3) * .14 - .2 * Math.cos(p.getX(i) * 1.1) * Math.cos(p.getZ(i))); g.computeVertexNormals(); add('tron', g.translate(3.3, 0, w * .32), n.bat); for (const a of [-1.4, 1.4]) limb('tron', V(4.5, 0, w * .32 + a), V(4.5, 2.25, w * .32 + a), .03, .03, '#8f7a50', 4) }
  doTruoc(n, w, X, mh, xB)
}
// dây điện rẽ từ đường dây phía bắc (d -5,4) vào mặt nhà, hơi võng
const dayNha = (n, w, tr, y) => { const x = tr + n.S * 5.4; for (let i = 0; i < 2; i++) { const z = (r() - .5) * w * .7, a = V(x, 6.6 + r() * .9, z + (r() - .5) * 7), b = V(.1, y + r() * .4, z), m = a.clone().lerp(b, .55); m.y -= .22 + r() * .2; limb('tron', a, m, .011, .011, '#17181b', 3); limb('tron', m, b, .011, .011, '#17181b', 3) } }
export const bonNuoc = (x, y, z) => {
  for (const [a, b] of [[-.45, -.45], [.45, -.45], [-.45, .45], [.45, .45]]) box('kim', .06, .8, .06, x + a, y + .4, z + b, '#6f7a80')
  add('kim', new T.CylinderGeometry(.55, .55, 1.3, 12).rotateX(PI / 2).translate(x, y + 1.35, z), '#e4eaee')
  for (const q of [-1, 1]) add('kim', new T.ConeGeometry(.55, .16, 12).rotateX(q * PI / 2).translate(x, y + 1.35, z + q * .73), '#cdd5da')
}
const MD = ['#ff4a3a', '#ffd34a', '#46d868', '#4a8aff']
// hàng bày, đèn, đồ trước cửa (đều nằm trên sân hoặc vỉa hè, cách tim đường trên 4.3 m)
const doTruoc = (n, w, X, mh, xB) => {
  const xD = mh ? mh[0] + .04 : Math.max(.3, xB + .1), yD = mh ? mh[1] - .06 : HC + .04, x = .95
  for (let i = 0; i < Math.round(w / .8); i++) ball('den', V(xD, yD - .1, -w / 2 + .4 + i * .8), .045, hot(MD[i % 4], 1.3), [1, 1.3, 1], 5)
  limb('tron', V(xD, yD, -w / 2), V(xD, yD, w / 2), .008, .008, '#26282a', 3)
  const lon = n.long ? Math.round(w / 1.15) : r() < .7 ? 2 : 0
  for (let i = 0; i < lon; i++) longDo(xD - .16, yD + .02, lon > 2 ? -w / 2 + .6 + i * 1.12 : (i ? .3 : -.3) * w, .8)
  if (r() < .6) { limb('tron', V(.1, 2.2, w / 2 - .12), V(.95, 3.1, w / 2 - .12), .018, .012, '#b58a4a', 4); const g = new T.PlaneGeometry(.78, .52, 4, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, .05 * Math.sin(p.getX(i) * 6)); add('tron', g.translate(.62, 2.52, w / 2 - .12), '#d91414'); add('tron', new T.CircleGeometry(.13, 5).translate(.62, 2.52, w / 2 - .055), '#ffe11a') }
  if (n.den2) for (let i = 0; i < Math.round(w); i++) box('den', .05, .05, .12, xB + .14, HC + .1, -w / 2 + .5 + i, hot('#ffdca0', 1.8))
  const thung = (a, z, m) => { let y = .06; for (let i = 0; i < m; i++) { const h = rg(.26, .46); box('tron', rg(.38, .56), h, rg(.42, .7), a + rg(-.04, .04), y + h / 2, z + rg(-.05, .05), ch(['#c49a64', '#b98d58', '#d0a874', '#e6e8ea', '#d23a30', '#2f6ab0'])); y += h } }
  if (n.gas) for (let i = 0; i < 12; i++) { const a = .45 + (i % 2) * .4, z = w * .42 - (i >> 1) * .42, c = ch(['#d6382c', '#2f6ab0', '#8a9398', '#d6382c', '#e6a22c']); add('kim', new T.CylinderGeometry(.16, .16, .46, NHE ? 8 : 12).translate(a, .3, z), c); add('kim', new T.CylinderGeometry(.09, .15, .1, NHE ? 8 : 12).translate(a, .58, z), c); add('kim', new T.CylinderGeometry(.1, .1, .07, 7, 1, true).translate(a, .67, z), '#c9ced2') }
  if (n.noithat) { // tủ, ghế gỗ, bàn trà bày trước cửa
    const g = ['#7a4a28', '#8a5a34', '#5f3a20'], z0 = w * .22, z1 = -w * .24
    box('tron', .55, 1.75, 1.2, .5, .92, z0, g[0]); for (const q of [-.29, .29]) { box('tron', .03, 1.5, .5, .79, .95, z0 + q, g[1]); box('den', .04, .16, .03, .82, .95, z0 + q * .25, '#d9b45a') }
    box('tron', .6, .1, 1.5, .55, .42, z1, g[1]); box('tron', .08, .6, 1.5, .28, .75, z1, g[1]); for (const q of [-.7, .7]) { box('tron', .6, .3, .07, .55, .58, z1 + q, g[2]); for (const x of [.3, .8]) box('tron', .07, .4, .07, x, .2, z1 + q, g[2]) }
    box('tron', .5, .06, .9, 1.25, .42, z1, g[0]); for (const q of [-.38, .38]) box('tron', .4, .4, .06, 1.25, .2, z1 + q, g[2])
    chan(.5, z0, .7, 1.3, 1.6); chan(.8, z1, 1.3, 1.6, .9)
  }
  if (n.gas) chan(.65, w * .42 - 1.05, .8, 2.6, .9)
  if (n.dua) { for (let i = 0; i < 26; i++) { const t = i < 14 ? 0 : i < 22 ? 1 : 2; ball('tron', V(.5 + (i % 3) * .24 + rg(-.03, .03), .16 + t * .2, w * .36 - ((i / 3 | 0) % 5) * .26), .135, ch(['#5f8f3a', '#6f9f44', '#8aa84e', '#7a9a40']), [1, 1.12, 1], 6) } chan(.75, w * .2, .8, 1.5, .8) }
  if (n.dep) for (let j = 0; j < 4; j++) { box('tron', .28, .03, w * .5, .85 - j * .2, .35 + j * .33, w * .2, '#c9ced2'); for (let i = 0; i < w * 1.8; i++) box('tron', .22, .07, .1, .85 - j * .2, .4 + j * .33, w * .44 - i * .27, ch(['#2b2b30', '#8a5a34', '#c23a4a', '#3f5a8a', '#e2a83c', '#f0f0ec'])) }
  if (n.thung) { for (let i = 0; i < 6; i++) thung(rg(.35, .75), (i / 6 - .42) * w, 1 + (r() * 3 | 0)); chan(.55, 0, .5, w * .8, .9) }
  if (n.thungnhua) { for (let i = 0; i < 14; i++) { const z = -w * .46 + i * w * .068, c = ch(['#c8232c', '#2f62b0', '#3f9a5a', '#e6a22c', '#e6e8ea']); for (let j = 0; j < 4; j++) add('tron', new T.CylinderGeometry(.3, .22, .16, 9, 1, true).translate(1.1, .14 + j * .11, z), c) } for (let i = 0; i < 4; i++) { const z = w * (.4 - i * .24); for (let j = 0; j < 6; j++) { box('tron', .4, .03, .4, 2, .42 + j * .1, z, '#c8232c'); box('tron', .03, .36, .4, 1.8, .66 + j * .1, z, '#c8232c') } for (const [a, b] of [[-.16, -.16], [.16, -.16], [-.16, .16], [.16, .16]]) box('tron', .035, .42, .035, 2 + a, .21, z + b, '#c8232c'); chan(2, z, .4, .4, 1) } chan(1.1, 0, .6, w * .96, .8) }
  if (n.lop) for (let i = 0; i < 6; i++) add('tron', new T.TorusGeometry(.24, .08, NHE ? 5 : 7, NHE ? 10 : 16).rotateX(PI / 2).translate(.55 + (i > 3 ? .55 : 0), .1 + (i > 3 ? i - 4 : i) * .16, -w * .38), '#1f2023')
  if (n.chum) for (let i = 0; i < 6; i++) { const z = (i / 6 - .42) * w * .9, a = rg(.5, 1), q = rg(.8, 1.15), g = new T.LatheGeometry([[.12, 0], [.26, .2], [.28, .4], [.19, .58], [.21, .63]].map(([u, v]) => new T.Vector2(u, v)), NHE ? 8 : 12).scale(q, q, q).translate(a, .06, z); add('tron', g, ch(['#8a4a2c', '#7a3f26', '#a05c38'])); add('tron', new T.CylinderGeometry(.19, .14, .3, 8, 1, true).translate(a + .1, .2, z + .5), ch(['#e6e8ea', '#c8232c', '#2f62b0'])) }
  if (n.chum) chan(.75, 0, .6, w * .8, .9)
  if (n.nguoiMau) for (let i = 0; i < n.nguoiMau + 1; i++) maNoCanh(.5, -w / 2 + .5 + i * .62, ch(['#f4f4f0', '#c23a4a', '#3b3e45', '#e8c9d2', '#3a5a98']))
  if (n.thep) for (let i = 0; i < 12; i++) limb('kim', V(.35 + i * .03, .06, w * .46 - i * .05), V(.1, 2.5 + rg(0, .4), w * .46 - i * .05), .022, .022, ch(['#8a9398', '#a8583c', '#6f787e']), 4)
  if (n.go) { banGhe(.95, w * .24, '#7a3f1e', '#8a4a24'); banGhe(.95, -w * .12, '#6a3418', '#7a3f1e'); add('tron', new T.CylinderGeometry(.16, .26, 1.3, 7).translate(.6, .7, -w * .4), '#a8622e'); ball('tron', V(.6, 1.42, -w * .4), .2, '#a8622e', [1, 1, 1], 7) }
  if (n.hoa) for (let i = 0; i < 15; i++) { const a = .4 + (i % 3) * .34, z = w * .42 - (i / 3 | 0) * .5, c = ch(['#e8305a', '#f2c21c', '#f4f0f4', '#e86a2c', '#b04ac0']); add('tron', new T.CylinderGeometry(.13, .1, .3, 7).translate(a, .2 + (2 - i % 3) * .14, z), '#3a4a52'); ball('tron', V(a, .48 + (2 - i % 3) * .14, z), .19, c, [1, .7, 1], 6); ball('tron', V(a, .38 + (2 - i % 3) * .14, z), .16, '#3f7a35', [1, .6, 1], 5) }
  if (n.ghe) banNhua(x + (X > 1 ? .5 : 0), -w * .1, 2, w)
  if (n.boncay) { add('da', new T.CylinderGeometry(.42, .34, .5, 9).translate(.85, .3, w * .3), '#a9a498'); for (let i = 0; i < 3; i++) dat(DS.la, .85, .55 + i * .2, w * .3, i * 2, 1.3 - i * .2); chan(.85, w * .3, .8, .8, .8); for (let i = 0; i < 3; i++) { box('tron', .42, .26, .6, .8, .19, -w * .1 - i * .68, '#ece8e0'); dat(DS.la, .8, .3, -w * .1 - i * .68, i, .7) } }
  if (n.banhtrang) { box('kim', .55, .85, 1.1, 1.6, .55, -w * .25, '#c9ced2'); add('kinhtrong', new T.BoxGeometry(.5, .5, 1.05).translate(1.6, 1.24, -w * .25), '#dfeef2'); bienPho(1.89, .6, -w * .25, 1, .4, PI / 2, { nen: '#c8202a', chu: 'BÁNH TRÁNG', mau: '#ffe26a' }); chan(1.6, -w * .25, .6, 1.1, 1.4); xeDua(1.8, w * .26) }
  if (n.tramsac) { box('kim', .5, 1.7, 1.2, .5, .9, -w * .4, '#2f9a6a'); for (let i = 0; i < 6; i++) box('den', .02, .3, .3, .76, .5 + (i % 3) * .45, -w * .4 + (i > 2 ? .28 : -.28), hot('#8fffc0', .6)); chan(.5, -w * .4, .5, 1.2, 1.7) }
  if (n.ruaxe) { tube('tron', [V(.6, .1, 1), V(1.2, .1, .4), V(1.6, .12, 1.2), V(.9, .6, 1.5), V(.2, 1.3, 1.6)], .025, '#d8b21c', 14, 4); box('kim', .5, .5, .7, .3, .35, w * .4, '#c8232c') }
  if (n.kieu2 === 'truong') { for (let i = 0; i < 3; i++) { const z = -w * .3 + i * 1.1; add('tron', new T.TorusGeometry(.5, .05, 5, 12, PI).translate(3.4, .08, z), ['#e8432e', '#f2b02c', '#3a7ac8'][i]) } box('tron', .5, .06, 2.2, 2.6, 1.05, w * .32, '#f2c21c'); limb('tron', V(2.6, 0, w * .32), V(2.6, 1.05, w * .32), .07, .07, '#3a7ac8', 6); chan(3.4, 0, .4, 3, .8) }
  if (n.cay2 || n.la) for (let i = 0; i < 5; i++) dat(DS.la, n.la ? rg(-.4, .1) : X * .7, n.la ? caoTret(n.lau ? n : { ...n, lau: [] }) + .2 : .1, rg(-.45, .45) * w, r() * 6, rg(1.1, 1.8))
  // vài chậu quất, đào trước cửa: khối gọn
  if (!n.thung && !n.gas && !n.ghe && !n.chum && !n.noithat && r() < .75) (r() < .55 ? quat : dao)(.75, -w * .36)
}
const quat = (x, z) => { // tán tròn ba tầng, quả dày
  add('tron', new T.CylinderGeometry(.25, .18, .38, 8).translate(x, .25, z), ch(['#a5563c', '#d8d2c2', '#8b4a34'])); limb('tron', V(x, .4, z), V(x, .7, z), .03, .025, '#5a4632', 4)
  const L = ['#2a5c2e', '#336c34', '#3f7a3a'], q = V(0, 0, 0)
  for (const [y, R, e] of [[.82, .4, .72], [1.12, .33, .8], [1.4, .21, 1]]) {
    const g = new T.IcosahedronGeometry(1, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) { q.fromBufferAttribute(p, i); const k = 1 + .16 * Math.sin(q.x * 9 + q.y * 7 + y * 5) * Math.cos(q.z * 8); p.setXYZ(i, x + q.x * R * k, y + q.y * R * e * k, z + q.z * R * k) } add('tron', g, L[y > 1.3 ? 2 : y > 1 ? 1 : 0])
    for (let i = 0; i < R * 46; i++) { const a = i * 2.4 + y, v = 1 - 1.7 * (i + .5) / (R * 46), w = Math.sqrt(1 - v * v); add('tron', new T.OctahedronGeometry(.045, 0).translate(x + w * Math.cos(a) * R * 1.08, y + v * R * e, z + w * Math.sin(a) * R * 1.08), i % 3 ? '#ff941f' : '#f97c12') }
  }
  chan(x, z, .5, .5, 1)
}
const dao = (x, z) => { add('tron', new T.CylinderGeometry(.24, .17, .36, 8).translate(x, .24, z), '#d8d2c2'); limb('tron', V(x, .4, z), V(x, .95, z), .05, .035, '#4d3328', 5); for (let i = 0; i < 6; i++) { const a = i * 1.05, e = V(x + Math.cos(a) * rg(.35, .55), rg(1.35, 1.95), z + Math.sin(a) * rg(.35, .55)); limb('tron', V(x, .85, z), e, .022, .006, '#4d3328', 3); for (let j = 0; j < 7; j++) { const t = .35 + j * .1; add('tron', new T.OctahedronGeometry(.055, 0).translate(x + (e.x - x) * t + rg(-.07, .07), .85 + (e.y - .85) * t + rg(-.05, .09), z + (e.z - z) * t + rg(-.07, .07)), ch(['#ff6f9c', '#ff8fb3', '#f2557f'])) } } chan(x, z, .5, .5, 1) }
export const maNoCanh = (x, z, c) => { add('tron', new T.CylinderGeometry(.2, .2, .03, 8).translate(x, .08, z), '#9a9a96'); add('tron', new T.CylinderGeometry(.15, .07, .85, 6).translate(x, .5, z), '#3c3f4a'); add('tron', new T.CylinderGeometry(.19, .14, .5, 7).translate(x, 1.17, z), c); ball('tron', V(x, 1.62, z), .11, '#efece6', [.85, 1.15, 1], 6); for (const q of [-1, 1]) limb('tron', V(x, 1.36, z + q * .2), V(x, .92, z + q * .28), .045, .035, c, 4) }
export const banGhe = (x, z, c, c2) => { box('tron', .6, .07, 1, x, .46, z, c); for (const [a, b] of [[-.24, -.42], [.24, -.42], [-.24, .42], [.24, .42]]) box('tron', .08, .43, .08, x + a, .22, z + b, c2); for (const q of [-1, 1]) { box('tron', .55, .07, .5, x, .42, z + q * .95, c2); box('tron', .55, .6, .07, x, .72, z + q * 1.2, c); for (const a of [-.22, .22]) box('tron', .07, .42, .4, x + a, .21, z + q * .95, c) } chan(x, z, .6, 2.3, .8) }
// bàn nhựa thấp và ghế đẩu
export const banNhua = (x, z, m, w) => { for (let i = 0; i < m; i++) { const zz = z + (i - (m - 1) / 2) * Math.min(2.1, w * .4), c = ch(['#2f62b0', '#c8232c', '#e6e6e2']); box('tron', .62, .04, .62, x, .5, zz, c); for (const [a, b] of [[-.25, -.25], [.25, -.25], [-.25, .25], [.25, .25]]) box('tron', .04, .5, .04, x + a, .25, zz + b, toi(c, .85)); for (const q of [-1, 1]) { box('tron', .28, .03, .28, x, .3, zz + q * .55, '#c8232c'); for (const [a, b] of [[-.1, -.1], [.1, -.1], [-.1, .1], [.1, .1]]) box('tron', .03, .3, .03, x + a, .15, zz + q * .55 + b, '#a81c24') } for (let j = 0; j < 3; j++) add('kinh', new T.CylinderGeometry(.032, .026, .12, 6).translate(x + rg(-.2, .2), .58, zz + rg(-.2, .2)), '#e8d8a8'); chan(x, zz, .6, .6, .8) } }
const xeDua = (x, z) => { box('kim', .9, .08, 1.6, x, .72, z, '#8a9398'); for (const q of [-1, 1]) add('tron', new T.TorusGeometry(.3, .035, 5, 14).translate(x + .2, .33, z + q * .7).rotateY(0), '#1f2023'); for (const [a, b] of [[-.4, -.7], [-.4, .7]]) box('kim', .04, .7, .04, x + a, .36, z + b, '#6f787e'); for (let i = 0; i < 22; i++) ball('tron', V(x - .3 + (i % 4) * .2, .86 + (i > 11 ? .18 : 0), z - .6 + ((i / 4 | 0) % 6) * .24), .12, ch(['#6f9f44', '#8aa84e', '#5f8f3a']), [1, 1.1, 1], 5); limb('kim', V(x - .3, .7, z), V(x - .3, 2.3, z), .025, .025, '#c9ced2', 5); add('tron', new T.ConeGeometry(1.2, .42, 8, 1, true).translate(x - .3, 2.4, z), '#c8402c'); chan(x, z, .9, 1.6, 1.2) }

// ---------- bản khối nhẹ: mặt phẳng tô màu, kênh thứ tư đánh dấu ô sáng đèn ban đêm ----------
export class Nhe {
  constructor() { this.p = []; this.c = []; this.m = new T.Matrix4(); this.q = new T.Color(); this.v = V(0, 0, 0) }
  mat(P, mau, sang = 0) { this.q.set(mau); const l = P.length === 3 ? [0, 1, 2] : [0, 1, 2, 0, 2, 3]; for (const i of l) { this.v.set(...P[i]).applyMatrix4(this.m); this.p.push(this.v.x, this.v.y, this.v.z); this.c.push(this.q.r, this.q.g, this.q.b, 1 - sang) } }
  // bo: mặt bỏ t trước, s sau, n trên
  hop(x0, x1, y0, y1, z0, z1, mau, bo = '', hong) { const h = hong || mau; bo.includes('t') || this.mat([[x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]], mau); bo.includes('s') || this.mat([[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]], h); this.mat([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], h); this.mat([[x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]], h); bo.includes('n') || this.mat([[x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]], h) }
  tam(x, y0, y1, z0, z1, mau, sang) { this.mat([[x, y0, z1], [x, y0, z0], [x, y1, z0], [x, y1, z1]], mau, sang) }
  mai(x0, x1, y, h, z0, z1, mau, tuong) { const m = (x0 + x1) / 2; this.mat([[x1, y, z1], [x1, y, z0], [m, y + h, z0], [m, y + h, z1]], mau); this.mat([[x0, y, z0], [x0, y, z1], [m, y + h, z1], [m, y + h, z0]], mau); this.mat([[x0, y, z1], [x1, y, z1], [m, y + h, z1]], tuong); this.mat([[x1, y, z0], [x0, y, z0], [m, y + h, z0]], tuong) }
  xong() { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(this.p, 3)); g.setAttribute('color', new T.Float32BufferAttribute(this.c, 4)); g.computeVertexNormals(); const n = g.attributes.normal, a = new Int8Array(n.count * 4); for (let i = 0; i < n.count; i++) { a[i * 4] = n.getX(i) * 127; a[i * 4 + 1] = n.getY(i) * 127; a[i * 4 + 2] = n.getZ(i) * 127 } g.setAttribute('normal', new T.BufferAttribute(a, 4, true)); g.computeBoundingSphere(); return g }
}
export const mNhe = new T.MeshStandardMaterial({ vertexColors: true, roughness: .9, side: 2 })
mNhe.userData.chung = true
mNhe.onBeforeCompile = s => { s.uniforms.uDem = uDem; s.fragmentShader = 'uniform float uDem;\n' + s.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance+=vColor.rgb*(1.-vColor.a)*uDem*.8;') }
const MC = c => ({ cuon: c.m, xep: c.m, go: c.m, ton: c.m, tuong: null, thong: null, toi: '#3a332c', kinh: '#8a8f88', sach: '#a08c70', vai: '#a0948c', hang: '#94704a', xepmo: '#5a4a3c' })[c.t]
const SANG = 'kinh sach vai hang toi'
export const nheNha = (N, n) => {
  const w = n.s1 - n.s0 - .04, W = w / 2, tr = trCua(n), sau = sauCua(n), H0 = caoTret(n), lau = n.lau
  N.m.copy(khungNha((n.s0 + n.s1) / 2, n.S, tr))
  N.hop(-sau, 0, 0, H0, -W, W, n.mau, lau.length ? 'n' : '', toi(n.mau, .84))
  gieo(n.s0); const dp = n.phu === 0 ? 0 : 5 + r() * 5
  if (dp) N.hop(-sau - dp, -sau, 0, 3.1, -W * .92, W * .92, '#aaa396', 't')
  const T1 = n.cua.reduce((a, c) => a + c.w, 0); let z = W - .15
  for (const c of n.cua) { const b = (w - .3) * c.w / T1, m = MC(c); if (m) N.tam(.04, .05, 2.6, z - b + .12, z - .12, m, SANG.includes(c.t) ? .8 : 0); z -= b }
  const xb = n.hien ? n.hien.r : .12
  if (n.hien) N.mat([[xb, 2.75, W], [xb, 2.75, -W], [.03, 3.02, -W], [.03, 3.02, W]], n.hien.m)
  if (n.bien) { N.tam(n.lau[0] && n.lau[0].bc ? n.lau[0].bc.r + .16 : .2, 2.95, 2.95 + n.bien.h, -W * .95, W * .95, n.bien.nen, .7) }
  let y = H0, x0 = 0
  lau.forEach((l, i) => {
    x0 = -(l.lui || 0)
    N.hop(-sau, x0, y, y + 3.2, -W, W, l.mau, (i < lau.length - 1 ? 'n' : ''), toi(l.mau, .84))
    const m = l.cs.length; l.cs.forEach((c, j) => { const zc = W - w * (j + .5) / m; N.tam(x0 + .04, y + (c === 'cua' ? .1 : .8), y + 2.3, zc - .52, zc + .52, c === 'kinh' ? '#59666b' : l.mc, (j + i) % 2 ? .5 : 0) })
    if (l.bc) { const a = x0 + l.bc.r; N.mat([[a, y + .05, W], [a, y + .05, -W], [x0, y + .05, -W], [x0, y + .05, W]], toi(l.mau, .8)); N.tam(a, y - .1, y + .85, -W, W, toi(l.bc.m, .9)) }
    y += 3.2
  })
  const c = n.mm || '#a85a48', t = toi(n.mau, .85)
  if (n.mai === 'ngoi' || n.mai === 'thai') N.mai(-sau - .5, x0 + .5, y - .1, n.mai === 'thai' ? 2.4 : 1.6, -W - .2, W + .2, c, t)
  else if (n.mai === 'doc') N.mai(-sau - .2, x0 + .5, y, 1.25, -W - .1, W + .1, c, t)
  else if (n.mai === 'ton') N.mat([[x0 + .7, y + 2.2, W], [x0 + .7, y + 2.2, -W], [-sau * .5, y + 2.65, -W], [-sau * .5, y + 2.65, W]], c)
  else if (n.mai === 'cheo') N.mat([[x0 + .8, y + .25, W], [x0 + .8, y + .25, -W], [-sau, y + 1.5, -W], [-sau, y + 1.5, W]], c)
  else if (n.mai === 'hoi') { const h = w * .36, m = [[x0 + .5, y, W], [x0 + .5, y, -W], [x0 + .5, y + h, 0]]; N.mat(m, n.mau); N.mat([[x0 + .7, y, W], [x0 + .7, y + h, 0], [-sau, y + h, 0], [-sau, y, W]], c); N.mat([[x0 + .7, y + h, 0], [x0 + .7, y, -W], [-sau, y, -W], [-sau, y + h, 0]], c) } else N.hop(x0 - .14, x0, y, y + .55, -W, W, n.lau.length ? n.lau.at(-1).mau : n.mau, 's')
}
// nhà sau dãy: khối nhẹ và bản chi tiết gọn
export const nheSau = (N, [S, a, b, d0, d1, tg, tuong, mai, mm]) => { const w = (b - a) / 2, L = d1 - d0, H = tg * 3.2; N.m.copy(khungNha((a + b) / 2, S, d0)); N.hop(-L, 0, 0, H, -w, w, tuong, 'n', toi(tuong, .85)); N.mai(-L - .4, .4, H - .08, mai === 'ngoi' ? L * .2 : 1, -w - .2, w + .2, mm, toi(tuong, .9)) }
export const dungSau = ([S, a, b, d0, d1, tg, tuong, mai, mm]) => {
  const w = b - a, L = d1 - d0, H = tg * 3.2, h = mai === 'ngoi' ? L * .2 : 1
  box('cu', L, H, w, -L / 2, H / 2, 0, tuong)
  for (const q of [-1, 1]) { tamDoc(mai, w + .4, -L / 2, H + h, -L / 2 + q * (L / 2 + .4), H - .08, 0, mm); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([0, H, q * w / 2, -L, H, q * w / 2, -L / 2, H + h, q * w / 2], 3)); add('cu', g, toi(tuong, .92)) }
  for (const x of [.03, -L - .03]) for (const q of [-.3, 0, .3]) tamR('chop', q ? .9 : 1, q ? 1.2 : 2.1, x, q ? 1.6 : 1.05, q * w, '#6a4a34')
}
