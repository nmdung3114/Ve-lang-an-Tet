// Hai dãy nhà phố Chợ Gạo dựng theo bảng số liệu nha_cho_so.js (đọc từ ảnh đường làng).
// Khung của mỗi nhà: gốc ở chân mặt tiền, giữa nhà; +x quay ra đường; đứng ngoài đường nhìn vào thì +z ở bên trái.
import * as D from './main.js'
import { NHE, taoSo, oAnh, danO, dongChu, bienCho, gBuiTron, gopMau, nhanBan, maiDao } from './bo_dung_cho.js'
import { NHA } from './nha_cho_so.js'
import { gHoaGiay } from './truong_hoc.js'
const { T, PI, V, M, K, at, add, box, limb, ball, tube, ins, TM, long, hat, led, SHOP, DANHA, hot } = D
const { r, rg, ch } = taoSo(5077)

// kính trong suốt của tủ và cửa hàng
M.kinhtrong = new T.MeshStandardMaterial({ vertexColors: true, roughness: .08, metalness: .1, transparent: true, opacity: .2, side: 2, depthWrite: false })
// lòng tiệm có đèn tuýp nên tường trong sáng hơn ngoài hiên một chút
M.trongtiem = new T.MeshStandardMaterial({ vertexColors: true, roughness: .9, side: 2, emissive: 0xffffff, emissiveIntensity: .16 })
M.trongtiem.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance*=vColor.rgb;') }

// ma trận khung mặt tiền
export const khungNha = (s, S, tr) => {
  const [p, t] = at(s)
  const q = new T.Matrix4().makeBasis(V(S * t.z, 0, -S * t.x), V(0, 1, 0), V(S * t.x, 0, S * t.z))
  return q.setPosition(p.x - t.z * S * tr, 0, p.z + t.x * S * tr)
}
const cur = () => D.L.cur
// ghi vị trí thế giới của một vật nhân bản, kèm màu
const dat = (ds, x, y, z, ry = 0, k = 1, mau, rx = 0, rz = 0) => ds.push(Object.assign(TM(V(x, y, z), ry, k, rx, rz).premultiply(cur()), { mau: new T.Color(mau || '#ffffff') }))
// tấm phẳng quay ra đường, có lặp vân ru x rv lần
const tamR = (k, w, h, x, y, z, mau, ru = 1, rv = 1, ry = PI / 2) => {
  const g = new T.PlaneGeometry(w, h), u = g.attributes.uv
  for (let i = 0; i < 4; i++) u.setXY(i, u.getX(i) * ru, u.getY(i) * rv)
  add(k, g.rotateY(ry).translate(x, y, z), mau, 1)
}
// tấm nghiêng dốc theo x từ (x0,y0) tới (x1,y1), rộng w theo z
const tamDoc = (k, w, x0, y0, x1, y1, z, mau) => {
  const g = new T.PlaneGeometry(w, Math.hypot(x1 - x0, y1 - y0)).rotateX(-PI / 2).rotateY(PI / 2)
  add(k, g.rotateZ(Math.atan2(y1 - y0, x1 - x0)).translate((x0 + x1) / 2, (y0 + y1) / 2, z), mau)
}
// tam giác đầu hồi trong mặt phẳng x
const tamGiac = (k, x, z0, z1, y, h, mau) => {
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute([x, y, z0, x, y, z1, x, y + h, (z0 + z1) / 2], 3))
  add(k, g, mau)
}
const toi = (c, k) => '#' + new T.Color(c).multiplyScalar(k).getHexString()

// ---------- mẫu nhân bản ----------
const gTien = new T.LatheGeometry([[.05, 0], [.05, .05], [.028, .09], [.06, .22], [.03, .42], [.05, .47], [.05, .54]].map(([x, y]) => new T.Vector2(x, y)), NHE ? 5 : 9)
const gAo = (() => { // áo treo mắc
  const s = new T.Shape([[-.13, .3], [-.27, .2], [-.24, .06], [-.17, .1], [-.18, -.34], [.18, -.34], [.17, .1], [.24, .06], [.27, .2], [.13, .3], [0, .25]].map(([x, y]) => new T.Vector2(x, y)))
  return gopMau([[new T.ShapeGeometry(s), '#ffffff'], [new T.ShapeGeometry(s).translate(0, 0, .035), '#e8e8e8']])
})()
const gMaNoCanh = (() => { // ma nơ canh: đầu và chân trắng, áo đổi màu theo bản
  const t = (a, b, p, q, c) => { const g = new T.CylinderGeometry(q, p, b - a, 7); return [g.translate(0, (a + b) / 2, 0), c] }
  const ds = [t(0, .04, .2, .2, '#9a9a96'), t(.04, .85, .07, .13, '#3c3f4a'), t(.85, 1.05, .15, .14, '#3c3f4a'), t(1.0, 1.42, .14, .2, '#ffffff'), t(1.42, 1.5, .2, .06, '#ffffff'), [new T.SphereGeometry(.1, 8, 6).scale(.85, 1.15, 1).translate(0, 1.64, 0), '#efece6']]
  for (const q of [-1, 1]) ds.push([new T.CylinderGeometry(.05, .035, .55, 5).rotateZ(q * .18).translate(q * .25, 1.14, 0), '#ffffff'])
  return gopMau(ds)
})()
const gQuatDien = (() => { // quạt cây bày bán
  const ds = [[new T.CylinderGeometry(.18, .2, .04, 10).translate(0, .02, 0), '#3a3d42'], [new T.CylinderGeometry(.018, .018, .75, 5).translate(0, .4, 0), '#c9ced2'], [new T.CylinderGeometry(.07, .07, .16, 8).rotateX(PI / 2).translate(0, .85, -.06), '#ffffff'], [new T.TorusGeometry(.23, .014, 4, 18).translate(0, .85, .05), '#d9dde0']]
  for (let i = 0; i < 3; i++) ds.push([new T.CircleGeometry(.12, 6).scale(1, .6, 1).translate(.1, 0, 0).rotateZ(i * 2.1).translate(0, .85, .04), '#ffffff'])
  for (let i = 0; i < 6; i++) ds.push([new T.BoxGeometry(.46, .006, .006).rotateZ(i * PI / 6).translate(0, .85, .07), '#e4e7e9'])
  return gopMau(ds)
})()
const gGheNhua = gopMau([[new T.BoxGeometry(.34, .03, .34).translate(0, .42, 0), '#ffffff'], [new T.BoxGeometry(.34, .4, .03).translate(0, .64, -.16), '#ffffff'], ...[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => [new T.BoxGeometry(.04, .42, .04).translate(a * .15, .21, b * .15), '#e8e8e8'])])
const gLop = gopMau([[new T.TorusGeometry(.24, .075, 6, 16), '#202124'], [new T.TorusGeometry(.15, .02, 4, 14), '#4a4d50']])
const gChum = gopMau([[new T.LatheGeometry([[.12, 0], [.26, .2], [.28, .4], [.19, .58], [.21, .63]].map(([x, y]) => new T.Vector2(x, y)), 12), '#ffffff'], [new T.CircleGeometry(.19, 12).rotateX(-PI / 2).translate(0, .57, 0), '#3a2c22']])
const gXo = gopMau([[new T.CylinderGeometry(.19, .14, .3, 10, 1, true).translate(0, .15, 0), '#ffffff'], [new T.CircleGeometry(.15, 10).rotateX(-PI / 2).translate(0, .04, 0), '#cfcfcf']])
const gThung = gopMau([[new T.BoxGeometry(1, 1, 1).translate(0, .5, 0), '#ffffff'], [new T.BoxGeometry(1.01, 1.01, .14).translate(0, .5, 0), '#e9dcc0']])
const gCongTo = gopMau([[new T.BoxGeometry(.13, .24, .2), '#d9d9d2'], [new T.CylinderGeometry(.06, .06, .02, 10).rotateZ(PI / 2).translate(.075, .03, 0), '#2f3336']])
const gNong = gopMau([[new T.BoxGeometry(.28, .52, .78), '#e6e7e3'], [new T.CylinderGeometry(.2, .2, .02, 14).rotateZ(PI / 2).translate(.145, 0, -.12), '#3b3f42'], [new T.BoxGeometry(.02, .4, .03).translate(.15, 0, .22), '#b9bcba']])
const gBon = gopMau([[new T.CylinderGeometry(.55, .55, 1.25, 16).rotateZ(PI / 2).translate(0, 1.05, 0), '#dfe5e9'], ...[-.62, .62].map(x => [new T.SphereGeometry(.55, 14, 6, 0, 7, 0, PI / 2).scale(1, .3, 1).rotateZ(x > 0 ? -PI / 2 : PI / 2).translate(x, 1.05, 0), '#cdd5da']), ...[-.35, 0, .35].map(x => [new T.TorusGeometry(.56, .015, 4, 18).rotateY(PI / 2).translate(x, 1.05, 0), '#b4bdc3']), ...[[-.45, -.3], [.45, -.3], [-.45, .3], [.45, .3]].map(([x, z]) => [new T.BoxGeometry(.05, .62, .05).translate(x, .31, z), '#6f7a80'])])
const gKhomLa = (() => { // khóm cây cảnh, giàn hoa trên ban công
  const ds = []
  for (let i = 0; i < (NHE ? 26 : 46); i++) {
    const a = r() * 7, b = Math.sqrt(r()) * .42, g = new T.CircleGeometry(rg(.09, .17), 4).scale(1, .6, 1).rotateX(rg(-1.6, .4)).rotateY(a)
    ds.push([g.translate(b * Math.cos(a), rg(.05, .62) - b * .3, b * Math.sin(a)), ch(['#4c7a35', '#3a6a2e', '#5f9142', '#6fa24c', '#34602b'])])
  }
  return gopMau(ds)
})()
const DS = { tien: [], ao: [], mano: [], quat: [], ghe: [], lop: [], chum: [], xo: [], thung: [], congto: [], nong: [], bon: [], la: [], hoa: [] }

// ---------- lan can ----------
// kiểu: tien con tiện, ngang ống ngang, sat song đứng, go gỗ chéo, thoi hình thoi, cong uốn cong, gach xây gạch
const lanCan = (x, y, w, b, lui) => {
  const { k, m } = b, h = .85, tay = b.tay || toi(m, 1.02), dai = Math.max(0, x - lui)
  // chạy lần lượt ba cạnh: trước, hai bên hông
  const canh = [[x, 0, w, 0]]
  if (dai > .5) canh.push([x - dai / 2, w / 2, dai, 1], [x - dai / 2, -w / 2, dai, 1])
  for (const [cx, cz, l, doc] of canh) {
    const B = (kk, d, cao, day, yy, c) => doc ? box(kk, d, cao, day, cx, yy, cz, c) : box(kk, day, cao, d, cx, yy, cz, c)
    const P = t => doc ? [cx - l / 2 + l * t, cz] : [cx, cz - l / 2 + l * t]
    if (k === 'tien') {
      B('tuong', l, .09, .18, y + .05, tay)
      B('tuong', l, .1, .2, y + h - .1, tay)
      const n = Math.max(2, Math.round(l / .24))
      for (let i = 0; i < n; i++) { const [a, c] = P((i + .5) / n); dat(DS.tien, a, y + .09, c, 0, [1, 1.2, 1], m) }
    } else if (k === 'gach') {
      B('gachmoc', l, h - .15, .16, y + (h - .15) / 2, m)
      B('tuong', l, .08, .24, y + h - .1, '#d9d2c0')
    } else if (k === 'ngang') {
      for (const q of [.28, .52, .8]) B('kim', l, .045, .045, y + q, m)
      B('tuong', l, .16, .14, y + .08, m)
      for (let i = 0; i <= Math.round(l / 1.3); i++) { const [a, c] = P(i / Math.round(l / 1.3)); box('kim', .06, h, .06, a, y + h / 2, c, m) }
    } else if (k === 'cong') continue
    else {
      B('kim', l, .05, .06, y + h, tay)
      B('kim', l, .04, .04, y + .12, tay)
      const n = k === 'sat' ? Math.round(l / (NHE ? .2 : .14)) : Math.max(1, Math.round(l / (k === 'thoi' ? .5 : .95)))
      for (let i = 0; i < n; i++) {
        const [a, c] = P(i / n), [e, f] = P((i + 1) / n)
        if (k === 'sat') limb('kim', V(a, y + .1, c), V(a, y + h, c), .011, .011, m, 4)
        else {
          limb('tron', V(a, y + .12, c), V(e, y + h, f), .025, .025, m, 4)
          limb('tron', V(e, y + .12, f), V(a, y + h, c), .025, .025, m, 4)
          if (k === 'go') box('tron', .07, h, .07, a, y + h / 2, c, m)
        }
      }
    }
  }
  if (k === 'cong') { // mặt trước uốn cong ra đường
    const n = NHE ? 10 : 16, d = b.r || 1.2, C = i => { const t = i / n * 2 - 1; return [lui + d * (.55 + .45 * Math.sqrt(1 - Math.pow(Math.abs(t), 3))), t * w / 2] }
    for (let i = 0; i < n; i++) {
      const [a, c] = C(i), [e, f] = C(i + 1), l = Math.hypot(e - a, f - c), ry = Math.atan2(e - a, f - c), mx = (a + e) / 2, mz = (c + f) / 2
      const pan = (kk, cao, yy, day, mm) => add(kk, new T.BoxGeometry(day, cao, l + .02).rotateY(ry).translate(mx, yy, mz), mm)
      pan('tuong', .22, y - .02, .16, '#d8d0be')
      if (b.dac) { pan('gachmoc', h - .3, y + .38, .14, m); pan('tuong', .08, y + h - .12, .22, toi(m, .95)) } else {
        pan('kim', .05, y + h, .05, m)
        pan('kim', .035, y + .45, .035, m)
        for (let j = 0; j < 3; j++) { const q = j / 3, X = a + (e - a) * q, Z = c + (f - c) * q; limb('kim', V(X, y + .1, Z), V(X, y + h, Z), .013, .013, m, 4) }
        if (!NHE) add('kim', new T.TorusGeometry(.11, .012, 4, 10).rotateY(ry + PI / 2).translate(mx, y + .65, mz), m)
      }
    }
    if (b.dac) add('kim', new T.TorusGeometry(.15, .03, 5, 14).rotateY(PI / 2).translate(lui + d + .08, y + .42, 0), '#4a4640')
  }
}

// ---------- cửa sổ, cửa đi tầng trên ----------
const oCua = (k, x, y, z, mau) => {
  if (k === 'cua') {
    box('tuong', .1, 2.3, 1.12, x + .01, y + 1.15, z, '#e4dfd2')
    tamR('chop', .96, 2.15, x + .07, y + 1.1, z, mau)
  } else if (k === 'chop') {
    box('tuong', .1, 1.5, 1.3, x + .01, y + 1.55, z, '#e4dfd2')
    tamR('chop', 1.12, 1.32, x + .07, y + 1.55, z, mau)
    box('tuong', .2, .07, 1.45, x + .06, y + .78, z, '#cfc8b8')
  } else if (k === 'kinh') {
    box('kim', .1, 1.75, 1.7, x + .01, y + 1.4, z, mau)
    tamR('kinh', 1.56, 1.6, x + .07, y + 1.4, z, '#ffffff')
    box('kim', .05, 1.6, .06, x + .09, y + 1.4, z, mau)
    box('kim', .05, .06, 1.6, x + .09, y + 1.85, z, mau)
  } else if (k === 'vom') {
    const g = new T.CircleGeometry(.55, 12, 0, PI).rotateY(PI / 2).translate(x + .03, y + 1.9, z)
    add('tron', g, '#3a4a48')
    tamR('tron', 1.1, 1.1, x + .03, y + 1.35, z, '#3a4a48')
    for (let i = -2; i < 3; i++) limb('kim', V(x + .08, y + .8, z + i * .21), V(x + .08, y + 1.9 + Math.sqrt(.3 - (i * .21) ** 2), z + i * .21), .012, .012, '#dfe5e0', 4)
    for (const q of [1.1, 1.5, 1.9]) box('kim', .02, .025, 1.1, x + .08, y + q, z, '#dfe5e0')
    const v = []
    for (let i = 0; i <= 8; i++) v.push(V(x + .06, y + 1.9 + .6 * Math.sin(i / 8 * PI), z + .6 * Math.cos(i / 8 * PI)))
    tube('tuong', v, .06, '#d9d2c0', NHE ? 8 : 14, 4)
  }
}

// ---------- hàng hóa trong lòng tiệm ----------
const MAU_AO = ['#f4f4f0', '#2a3f78', '#c23a4a', '#8fb4d8', '#e8c9d2', '#3a3d42', '#d9a83a', '#5f8f6a', '#b9a4d0', '#e07a4a']
const MAU_THUNG = ['#c49a64', '#b98d58', '#d0a874', '#c49a64', '#e6e8ea', '#d23a30', '#2f6ab0']
const thungHang = (x, z, n, k = 1) => { let y = .1; for (let i = 0; i < n; i++) { const h = rg(.26, .46) * k; dat(DS.thung, x + rg(-.05, .05), y, z + rg(-.05, .05), rg(-.2, .2), [rg(.4, .6) * k, h, rg(.45, .75) * k], ch(MAU_THUNG)); y += h } }
const treoAo = (x, y, z0, z1, buoc = .13, doc = 0) => { const n = Math.round(Math.abs(z1 - z0) / buoc); for (let i = 0; i <= n; i++) dat(DS.ao, x + (doc ? 0 : rg(-.03, .03)), y, z0 + (z1 - z0) * i / n, doc ? PI / 2 : rg(-.35, .35), rg(.92, 1.05), ch(MAU_AO)) }

// một ô cửa: tâm z, bề ngang w, cao h, tường màu nền c; sau lưng là lòng nhà sâu SAU
const SAU = 3
const oTret = (o, z, w, h, c, k) => {
  const { t, m } = o, x = -.12
  const long1 = (tuong, den = 1) => { // lòng phòng
    tamR('trongtiem', w + .2, h + .5, -SAU + .02, h / 2 + .2, z, tuong)
    for (const q of [-1, 1]) add('trongtiem', new T.PlaneGeometry(SAU - .15, h + .4).translate(-SAU / 2, h / 2 + .2, z + q * (w / 2 + .08)), toi(tuong, .85))
    add('trongtiem', new T.PlaneGeometry(SAU, w + .2).rotateX(-PI / 2).translate(-SAU / 2, .115, z), '#8f897c')
    add('tron', new T.PlaneGeometry(SAU, w + .2).rotateX(PI / 2).translate(-SAU / 2, h + .35, z), '#c9c4b8')
    if (den) box('den', .06, .05, Math.min(1.2, w * .6), -1.5, h + .28, z, hot('#f4f8ff', 2.4))
  }
  const khungKinh = (mk = '#d5dadb') => { // khung nhôm kính
    for (const q of [-1, -.34, .34, 1]) box('kim', .06, h, .06, x, h / 2, z + q * (w / 2 - .03), mk)
    for (const y of [.13, h - .42, h - .03]) box('kim', .06, .06, w, x, y, z, mk)
    add('kinhtrong', new T.PlaneGeometry(w * .34, h - .1).rotateY(PI / 2).translate(x + .02, h / 2, z + w * .33), '#dfeef2')
    add('kinhtrong', new T.PlaneGeometry(w * .34, h - .1).rotateY(PI / 2).translate(x + .02, h / 2, z - w * .33), '#dfeef2')
    for (const q of [-.04, .04]) box('kim', .03, .7, .03, x + .06, 1.1, z + q * w, '#8f979a')
  }
  if (t === 'cuon') {
    tamR('cuon', w, h, x + .03, h / 2, z, m, 1, 2)
    box('kim', .1, .12, w, x + .06, .08, z, toi(m, .7))
    for (const q of [-1, 1]) box('kim', .12, h, .08, x + .06, h / 2, z + q * w / 2, toi(m, .8))
  } else if (t === 'xep') {
    tamR('xep', w, h, x + .03, h / 2, z, toi(m, 1.7), w / 1.9, 1)
    box('kim', .1, .08, w, x + .05, h - .03, z, toi(m, .7))
  } else if (t === 'xepmo') {
    const a = w * .3
    for (const q of [-1, 1]) tamR('xep', a, h, x + .03, h / 2, z + q * (w - a) / 2, toi(m, 1.6), a / 1.1, 1)
    long1(toi(c, .8))
    box('tron', .7, .72, w * .35, -2, .48, z, '#7a5a40')
    thungHang(-2.5, z + w * .2, 2)
  } else if (t === 'go') {
    tamR('tron', w, h, x, h / 2, z, toi(c, .75))
    const n = Math.max(1, Math.round(w / 1.1))
    for (let i = 0; i < n; i++) tamR('chop', w / n - .08, h - .12, x + .04, h / 2, z - w / 2 + w / n * (i + .5), m)
  } else if (t === 'ton') {
    tamR('ton', w, h, x + .03, h / 2, z, m, w / 1.4, 1)
    box('kim', .05, .06, w, x + .06, h * .5, z, toi(m, .6))
  } else if (t === 'tuong') tamR(k, w, h, x + .1, h / 2, z, m === '#ffffff' ? c : m, w / 4, h / 4)
  else if (t === 'thong') {
    tamR(k, w, h, x + .1, h / 2, z, c, w / 4, h / 4)
    const a = .85, y = 1.55
    box('tuong', .1, a + .16, a + .16, x + .12, y, z, '#efe9d8')
    tamR('tron', a, a, x + .18, y, z, '#4a463e')
    for (let i = -3; i <= 3; i++) { const q = i * a / 4, e = a / 2 - Math.abs(q) / 2; limb('tuong', V(x + .2, y - e + q / 2, z - e - q / 2), V(x + .2, y + e + q / 2, z + e - q / 2), .025, .025, '#e9e2ce', 4); limb('tuong', V(x + .2, y + e + q / 2, z - e + q / 2), V(x + .2, y - e + q / 2, z + e + q / 2), .025, .025, '#e9e2ce', 4) }
  } else if (t === 'kinh' || t === 'sach') {
    long1('#cfd4cf')
    tamR('hang', w, h - .2, -SAU + .06, h / 2, z, '#ffffff', w / 3, 1)
    if (t === 'sach') { for (const q of [-1, 1]) tamR('hang', SAU - .7, h - .3, -SAU / 2 - .2, h / 2, z + q * (w / 2 + .05), '#ffffff', .8, 1, 0); if (w > 2.4) { box('trongtiem', .5, 1.3, w * .34, -1.55, .75, z, '#e8e4da'); tamR('hang', w * .34, 1.2, -1.28, .78, z, '#ffffff', .5, .6) } }
    box('trongtiem', .5, .8, w * .4, -.75, .5, z + w * .2, '#dfe6e6')
    tamR('hang', w * .38, .45, -.49, .62, z + w * .2, '#ffffff', .6, .3)
    khungKinh()
  } else if (t === 'vai') {
    long1('#cbccc6')
    treoAo(-SAU + .25, 2.05, z - w / 2 + .3, z + w / 2 - .3)
    treoAo(-SAU + .25, 1.1, z - w / 2 + .3, z + w / 2 - .3)
    treoAo(-1, 1.45, z - w * .34, z - w * .06, .1, 1)
    treoAo(-.9, 1.4, z + w * .1, z + w * .36, .1, 1)
    for (const y of [2.42, 1.47]) box('kim', .03, .03, w - .3, -SAU + .25, y, z, '#b9bec0')
    for (const [q, e] of [[-.2, .3], [.23, .28]]) { box('kim', .03, .03, w * e + .1, -.95, 1.8, z + q * w, '#b9bec0'); for (const f of [-1, 1]) box('kim', .03, 1.7, .03, -.95, .95, z + q * w + f * w * e * .5, '#b9bec0') }
    khungKinh()
  } else if (t === 'hang') {
    long1('#d8d2c2')
    tamR('hang', w, h, -SAU + .06, h / 2 + .1, z, '#ffffff', w / 3, 1)
    for (const q of [-1, 1]) tamR('hang', SAU - .5, h, -SAU / 2, h / 2 + .1, z + q * (w / 2 + .04), '#ffffff', .8, 1, 0)
    for (let i = 0; i < 3; i++) { const a = [.5, .78, 1.05][i]; box('tron', .5, a, w * .5, .55 - i * .45, a / 2 + .1, z - w * .2, ['#b98a52', '#a87a46', '#97693a'][i]); for (let j = 0; j < Math.round(w * 2.2); j++) box('tron', .3, rg(.12, .24), .17, .55 - i * .45, a + .2, z - w * .43 + j * .215, ch(['#e8432e', '#f2a02c', '#f7d23a', '#69a83c', '#3a8ac8', '#d94f8a', '#f4f0e4'])) }
    for (let i = 0; i < Math.round(w * 2.5); i++) { const q = z - w * .45 + i * .37, n = 2 + (r() * 4 | 0); if (q < z + w * .45) for (let j = 0; j < n; j++) tamR('tron', .2, .21, -.05 + rg(-.04, .04), h - .15 - j * .23, q, ch(['#e8432e', '#f2a02c', '#f7d23a', '#4a9a4c', '#3a7ac8', '#c23a8a'])) }
    for (const q of [-1, 1]) tamR('xep', .3, h, x + .05, h / 2, z + q * (w / 2 - .15), '#8f9a94', .4, 1)
  } else if (t === 'toi') { // gian mở, bên trong lặng
    long1(m, r() < .5)
    tamR('chop', .9, 2.05, -SAU + .06, 1.15, z + w * .22, '#6a4a36')
    box('tron', .7, .74, w * .34, -2.1, .48, z - w * .18, '#6a4c36')
    for (let i = 0; i < 2; i++) dat(DS.ghe, -1.3 - i * .7, .1, z + (i ? .1 : -.25) * w, rg(0, 6), 1, ch(['#c8232c', '#2f62b0', '#c8232c']))
    if (r() < .5) thungHang(-2.4, z + w * .02, 3)
  }
}

// ---------- mái hiên ----------
const maiHien = (e, w, y) => { // y: chỗ mái gắn vào tường; trả về mép ngoài
  const R1 = e.r || 1.15
  if (e.k === 'ton') {
    const y1 = y - R1 * .2
    tamDoc('ton', w + .1, .02, y, R1, y1, 0, e.m)
    tamR('ton', w + .1, .26, R1 + .01, y1 - .11, 0, e.m, w / 1.5, 1)
    for (const q of [-1, 1]) box('kim', R1, .05, .05, R1 / 2, (y + y1) / 2 - .08, q * (w / 2 - .15), '#7f868a')
    if (R1 >= 1.5) for (const q of [-1, 1]) limb('kim', V(R1 - .1, .06, q * (w / 2 - .12)), V(R1 - .1, y1, q * (w / 2 - .12)), .035, .035, e.cot || '#9aa0a4', 6)
    return [R1, y1 - .12]
  }
  if (e.k === 'betong') {
    box('cu', R1, .16, w + .06, R1 / 2, y, 0, e.m)
    add('cu', new T.CylinderGeometry(.17, .17, w + .06, NHE ? 8 : 12).rotateX(PI / 2).translate(R1, y, 0), e.m)
    return [R1, y - .16]
  }
  // bạt căng, võng giữa
  const g = new T.PlaneGeometry(w + .1, R1 * 1.06, 8, 4).rotateX(-PI / 2).rotateY(PI / 2), p = g.attributes.position
  for (let i = 0; i < p.count; i++) { const a = p.getX(i) / R1 + .5, b = p.getZ(i) / (w / 2); p.setXYZ(i, p.getX(i) + R1 / 2, y - a * R1 * .32 - .16 * Math.sin(a * PI) * (1 - b * b), p.getZ(i)) }
  g.computeVertexNormals()
  add('tron', g, e.m)
  for (const q of [-1, 1]) limb('kim', V(R1, y - R1 * .32, q * w / 2), V(R1 * .2, y + .5, q * w / 2), .008, .008, '#3b3f42', 3)
  return [R1, y - R1 * .34]
}

// ---------- mái nhà ----------
const maiNha = (n, w, x0, sau, H) => {
  const c = n.mm || '#a85a48', dai = sau + x0, xm = (x0 - sau) / 2
  if (n.mai === 'ngoi') {
    const h = 1.5
    for (const q of [-1, 1]) tamDoc('ngoi', w + .3, xm, H + h, xm + q * (dai / 2 + .4), H - .12, 0, c)
    for (const q of [-1, 1]) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([x0, H, q * w / 2, -sau, H, q * w / 2, xm, H + h, q * w / 2], 3)); add('cu', g, '#b5ae9f') }
    box('cu', .24, .18, w + .3, xm, H + h + .02, 0, toi(c, .75))
  } else if (n.mai === 'hoi' || n.mai === 'hoi2') { // đầu hồi quay ra đường
    const m = n.mai === 'hoi2' ? 2 : 1, b = w / m, h = b * .36
    for (let i = 0; i < m; i++) {
      const z = -w / 2 + b * (i + .5)
      for (const q of [-1, 1]) add('ngoi', new T.PlaneGeometry(dai + .9, Math.hypot(b / 2 + .22, h * 1.1)).rotateX(-PI / 2).rotateX(q * Math.atan2(h, b / 2)).translate(xm + .3, H + h / 2 - .02, z + q * (b / 4 + .08)), c)
      tamGiac(n.cu ? 'cu' : 'tuong', x0 + .02, z - b / 2, z + b / 2, H, h, n.lau.at(-1).mau)
      for (const q of [-1, 1]) limb('tuong', V(x0 + .72, H - .14, z + q * (b / 2 + .2)), V(x0 + .72, H + h + .02, z), .06, .06, '#d8cfb8', 4)
      add('tron', new T.CircleGeometry(.16, 10).rotateY(PI / 2).translate(x0 + .05, H + h * .42, z), '#4a463e')
    }
  } else if (n.mai === 'doc') {
    tamDoc('ton', w + .2, -sau * .5, H + 1.25, x0 + .5, H + .02, 0, c)
    tamDoc('ton', w + .2, -sau * .5, H + 1.25, -sau - .2, H + .1, 0, toi(c, .9))
    for (const q of [-1, 1]) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([x0, H, q * w / 2, -sau, H, q * w / 2, -sau * .5, H + 1.25, q * w / 2], 3)); add('cu', g, '#b5ae9f') }
  } else {
    box('cu', dai + .15, .14, w + .06, xm + .05, H + .07, 0, '#b0a999')
    if (n.mai === 'ton') { // khung tôn chống nóng trên nóc
      tamDoc('ton', w + .3, x0 + .7, H + 2.2, xm - 1, H + 2.65, 0, c)
      tamR('ton', w + .3, .3, x0 + .71, H + 2.08, 0, c, w / 1.5, 1)
      for (const x of [x0 - .1, xm - .8]) for (const q of [-1, 0, 1]) limb('kim', V(x, H, q * (w / 2 - .2)), V(x, H + 2.35, q * (w / 2 - .2)), .035, .035, '#7f868a', 5)
      box('cu', .12, .55, w, x0 - .06, H + .38, 0, n.lau ? n.lau.at(-1).mau : n.mau)
    } else {
      box('cu', .12, .5, w, x0 - .06, H + .35, 0, n.lau ? n.lau.at(-1).mau : n.mau)
      for (const q of [-1, 1]) box('cu', dai, .4, .12, xm, H + .3, q * (w / 2 - .06), '#b5ae9f')
      if (r() < .45 && !n.bon) dat(DS.bon, x0 - 2, H + .1, rg(-1, 1) * w * .2, PI / 2, .85)
    }
  }
}

const XE = ['#b8242a', '#23262b', '#e6e6e2', '#2a4a8a', '#7a1f24', '#3b3f45', '#c9ccd0']
// xe máy dựng chéo trước cửa
const xeMay = (x, z, ry) => ins('xedung', Object.assign(TM(V(x, .06, z), ry, 1).premultiply(cur()), { mau: new T.Color(ch(XE)) }))

// biển đứng, chữ xếp từng tiếng từ trên xuống
const chuDoc = (w, h, o) => oAnh(w, h, (c, a, b) => { c.fillStyle = o.nen; c.fillRect(0, 0, a, b); const t = o.chu.split(' '); t.forEach((x, i) => dongChu(c, x, a / 2, b * (i + .7) / (t.length + .4), a * .84, a * .42, o.mau)) })
// ---------- dựng một nhà ----------
const DIEM_DEN = []
const dungNha = n => {
  const w = n.s1 - n.s0 - .04, sM = (n.s0 + n.s1) / 2, tr = n.tr || 6.1, F = khungNha(sM, n.S, tr), co = n.bien
  K(F, Math.floor(sM / 60), () => {
    DANHA.push(V(-4.5, 0, 0).applyMatrix4(cur()))
    const kt = n.cu ? 'cu' : 'tuong', lau = n.lau || [], hB = co ? co.h : 0
    const hc = 2.62, sau = n.sau || 10.5
    // tầng trệt cao vừa đủ cho biển nằm dưới sàn trên (trừ khi biển quá to thì cho biển trùm lên)
    const bc0 = lau[0] && lau[0].bc && lau[0].bc.r > 0 && !(lau[0].lui > .8)
    const H0 = n.thap ? 2.75 : lau.length || !co ? (co && bc0 ? Math.max(3.45, hc + hB + (n.hien && n.hien.k !== 'betong' ? .62 : .32)) : 3.45) : Math.max(3.3, 2.85 + hB * .8)
    box('via', tr > 9 ? 1.5 : .9, .1, w, .4, .05, 0, '#cfc6b6')
    box('cu', sau - SAU, H0, w, -(sau + SAU) / 2, H0 / 2, 0, '#b5ae9f')
    for (const q of [-1, 1]) box('cu', SAU, H0, .1, -SAU / 2, H0 / 2, q * (w / 2 - .05), n.cu ? '#a9a294' : '#b9b2a4')
    box('cu', SAU, .12, w, -SAU / 2, H0 - .06, 0, '#b5ae9f')
    // mảng tường trên cửa, trụ giữa các ô cửa
    box(kt, .14, H0 - hc, w, -.05, (H0 + hc) / 2, 0, n.mau)
    const T1 = n.cua.reduce((a, c) => a + c.w, 0), tru = Math.min(.34, w * .05), con = w - tru * (n.cua.length + 1)
    let z = w / 2
    const dai = z1 => { box(n.tru ? 'da' : kt, .22, hc, tru, -.03, hc / 2, z1 - tru / 2, n.tru || n.mau); if (n.tru) for (let y = .5; y < hc; y += .52) box('tron', .235, .02, tru + .01, -.03, y, z1 - tru / 2, toi(n.tru, .6)) }
    for (const c of n.cua) {
      dai(z)
      z -= tru
      const b = con * c.w / T1
      oTret(c, z - b / 2, b, hc, n.mau, kt)
      z -= b
    }
    dai(z)
    if (n.othoang) for (let i = 0; i < n.othoang; i++) { const q = (i + .5) / n.othoang * w - w / 2; box('tuong', .08, .34, 1.05, .03, hc + .28, q, '#f2f0ea'); tamR('tron', .92, .22, .08, hc + .28, q, '#3b4448') }
    if (n.dai) box('gach', .1, .32, w, .06, H0 - .16, 0, n.dai)
    // mái hiên, biển
    const mep = lau[0] && lau[0].bc && lau[0].bc.r > 0 && !(lau[0].lui > .8) ? lau[0].bc.r : 0
    let yB = hc + .12, xB = .1, mh = null
    if (n.hien) {
      if (n.hien.k === 'betong') mh = maiHien(n.hien, w, co ? hc + hB + .28 : hc + .2)
      else { mh = maiHien(n.hien, w, hc + .38); yB = hc + .42; xB = .16 }
    }
    if (n.kieu === 'xang') { yB = hc - .02; xB = .3 }
    if (co) {
      if (mep && yB + hB > H0) xB = mep + .1
      const nghi = co.len ? .9 : 0
      box('kim', .1, hB + .08, w * .97 + .08, xB, yB + hB / 2 + nghi, 0, '#5f666a')
      bienCho(xB + .07, yB + hB / 2 + nghi, 0, w * .97, hB, PI / 2, co)
      if (hB > 1.4) for (const q of [-.3, .3]) { limb('kim', V(xB, yB + hB, q * w), V(xB + .75, yB + hB + .35, q * w), .018, .018, '#5f666a', 4); box('kim', .22, .09, .3, xB + .8, yB + hB + .33, q * w, '#2b2e31') }
      if (n.vienBien) for (let i = 0; i < 60; i++) { const u = i / 60 * 2 * (w + hB), p = u < w ? [u - w / 2, 0] : u < w + hB ? [w / 2, u - w] : u < 2 * w + hB ? [w * 1.5 + hB - u, hB] : [-w / 2, 2 * w + 2 * hB - u]; led.push([V(xB + .12, yB + p[1], p[0] * .98).applyMatrix4(cur()), new T.Color('#3a6aff'), .03]) }
    }
    if (n.khung) { // khung biển sắt bỏ trống
      for (const y of [hc + .5, hc + 2.4]) box('kim', .06, .07, w * .96, .12, y, 0, '#7a5a48')
      for (let i = 0; i <= 4; i++) limb('kim', V(.12, hc + .5, (i / 4 - .5) * w * .95), V(.12, hc + 2.4, (i / 4 - .5) * w * .95), .025, .025, '#7a5a48', 4)
      for (let i = 0; i < 4; i += 1.5) limb('kim', V(.1, hc + 2.3, (i / 4 - .45) * w * .95), V(-1.6, hc + .7, (i / 4 - .45) * w * .95), .025, .025, '#7a5a48', 4)
    }
    if (n.vach) for (const q of [-1, 1]) { const o = oAnh(.6, .8, (c, a, b) => { c.fillStyle = n.mau; c.fillRect(0, 0, a, b); n.vach[0].split(' ').forEach((t, i) => dongChu(c, t, a / 2, b * (.28 + i * .46), a * .92, b * .42, n.vach[1])) }); danO(o, .5, .68, .14, 1.5, q * w * .41, PI / 2) }
    if (n.dung) for (const q of [PI, 0]) { // biển đứng thò ra đường, đọc được từ hai đầu phố
      const z1 = w / 2 - .25 + (q ? -.035 : .035)
      bienCho(.62 + (mh ? .5 : 0), 1.75, z1, .95, 1.25, q, n.dung)
      if (q) box('kim', .95, 1.25, .05, .62 + (mh ? .5 : 0), 1.75, w / 2 - .25, '#7f868a')
    }
    if (n.dung) limb('kim', V(.62 + (mh ? .5 : 0), .06, w / 2 - .25), V(.62 + (mh ? .5 : 0), 1.2, w / 2 - .25), .03, .03, '#7f868a', 5)
    if (n.cotBien) for (const q of [PI, 0]) { danO(chuDoc(.7, 2.7, n.cotBien), .7, 2.7, .5, 1.5, -w / 2 + .3 + (q ? -.035 : .035), q); if (q) box('kim', .7, 2.7, .05, .5, 1.5, -w / 2 + .3, '#c9b92a') }
    if (n.riem) { const m = Math.round(w / .42); for (let i = 0; i < m; i++) add('tuong', new T.CylinderGeometry(.2, .2, .25, 10, 1, false, 0, PI).rotateX(PI / 2).rotateZ(-PI / 2).translate(xB + .1, yB + hB + .32, (i + .5) / m * w - w / 2).rotateX(0), i % 2 ? n.riem : toi(n.riem, .92)); box('tuong', .4, .12, w + .1, xB + .05, yB + hB + .42, 0, toi(n.riem, 1.06)) }
    if (n.phu) { // phù điêu hoa lá thạch cao
      for (const q of [-1, 1]) for (let i = 0; i < 3; i++) add('tuong', new T.TorusGeometry(.13 - i * .025, .028, 5, 12, 5).rotateY(PI / 2).translate(.09, H0 - .42 + (i % 2) * .08, q * (.2 + i * .23)), '#c9c6be')
      ball('tuong', V(.09, H0 - .4, 0), .13, '#c9c6be', [.5, 1, 1], 7)
      const v = []
      for (let i = 0; i <= 10; i++) v.push(V(.08, H0 - .95 + .85 * Math.sin(i / 10 * PI), Math.cos(i / 10 * PI) * w * .44))
      tube('tuong', v, .05, '#d9d6cc', 16, 4)
    }
    if (n.lanh) dat(DS.nong, .24, H0 - .42, -w * .3)
    if (n.gian) { // giàn giáo gỗ tre
      for (const x of [.35, 1.1]) for (let i = 0; i <= 4; i++) limb('tron', V(x, .06, (i / 4 - .5) * w), V(x + rg(-.1, .1), 6.7, (i / 4 - .5) * w + rg(-.1, .1)), .05, .04, ch(['#a58a5c', '#8f7448', '#b59a6a']), 5)
      for (const y of [2.9, 4.4, 6]) { for (const x of [.35, 1.1]) limb('tron', V(x, y, -w / 2), V(x, y + rg(-.1, .1), w / 2), .04, .04, '#a58a5c', 5); if (y < 5) box('tron', .8, .05, w * .9, .72, y + .06, 0, '#8f7448') }
      for (let i = 0; i < 4; i++) limb('tron', V(1.12, 3, (i / 4 - .5) * w), V(1.12, 6, (i / 4 - .25) * w), .035, .035, '#9a7f52', 4)
    }
    // các tầng trên
    let y = H0, x0 = 0, luiTruoc = 0
    lau.forEach((l, i) => {
      const lui = l.lui || 0, k = l.ton ? 'ton' : l.cu ? 'cu' : 'tuong', h = 3.25, b = l.bc
      if (lui > luiTruoc + .5) { box('cu', lui - luiTruoc + .1, .12, w, -(lui + luiTruoc) / 2, y + .02, 0, '#a9a294'); if (!(b && b.r === 0)) box('cu', .12, .45, w, -luiTruoc - .06, y + .24, 0, i ? lau[i - 1].mau : n.mau) }
      box('cu', sau - lui - .1, h, w, -(sau + lui + .1) / 2, y + h / 2, 0, l.cu ? '#a39c8d' : '#b9b2a4')
      box(k, .12, h, w, -lui - .06, y + h / 2, 0, l.mau)
      box('tuong', .1, .16, w + .02, -lui + .02, y + h - .1, 0, toi(l.mau, .88))
      const m = l.cs.length
      l.cs.forEach((c, j) => oCua(c, -lui, y, w / 2 - w * (j + .5) / m, l.mc || '#7a5a42'))
      if (b) {
        const xl = b.r === 0 ? -.12 : -lui + b.r
        if (b.r > 0 && b.k !== 'cong') { box('tuong', b.r + .1, .16, w, -lui + b.r / 2, y - .02, 0, toi(l.mau, .92)); box('tuong', .14, .26, w + .02, xl, y - .04, 0, toi(b.m, .96)) }
        if (b.k === 'cong') box('tuong', b.r * .55, .16, w, -lui + b.r * .27, y - .02, 0, toi(l.mau, .92))
        lanCan(xl, y + .06, w - .16, b, -lui)
        const hoa = l.la ? 5 : r() < .5 ? 1 : 0
        for (let j = 0; j < hoa; j++) dat(DS.la, xl - rg(-.1, .25), y + rg(.25, .75), rg(-.46, .46) * w, r() * 6, rg(.8, 1.5))
        if (l.la) for (let j = 0; j < 3; j++) dat(DS.hoa, xl + .05, y + rg(.5, .9), rg(-.45, .45) * w, r() * 6, rg(.45, .7))
        if (r() < .35) treoAo(xl - .3, y + 1.75, -w * .1, w * .3, .28)
      }
      if (l.cot) for (let j = 0; j < l.cot; j++) { const q = (j / (l.cot - 1) - .5) * (w - .3), xl = b && b.r > 0 ? -lui + b.r : -.15; limb('tuong', V(xl, y, q), V(xl, y + h, q), .11, .1, '#ece4d6', NHE ? 7 : 10); box('tuong', .3, .14, .3, xl, y + h - .1, q, '#e4dac8'); box('tuong', .28, .5, .28, xl, y + .28, q, '#e4dac8') }
      if (l.cot && i === lau.length - 1) { box('tuong', (b && b.r > 0 ? b.r : lui) + .2, .14, w + .1, (b && b.r > 0 ? -lui + b.r / 2 : -lui / 2), y + h, 0, '#d8cfbc') }
      if (l.luoi) { // lưới xanh che nắng buông trước ban công
        const xl = (b && b.r > 0 ? -lui + b.r : -lui) + .12, g = new T.PlaneGeometry(w * .62, 1.9, 8, 5).rotateY(PI / 2), p = g.attributes.position
        for (let j = 0; j < p.count; j++) p.setX(j, p.getX(j) + .13 * Math.sin(p.getZ(j) * 3.1) * (1 - p.getY(j)) + .05 * Math.sin(p.getY(j) * 5))
        g.computeVertexNormals()
        add('tron', g.translate(xl, y + 1.5, w * .14), '#2f9a62')
      }
      y += h
      luiTruoc = lui
      x0 = -lui
    })
    maiNha(n, w, x0, sau, y)
    if (n.luoiTren) { ball('tron', V(.1, H0 + .75, -w * .22), .75, '#2f8f5c', [.7, .75, 1.6], 8) }
    if (n.bon) for (let i = 0; i < n.bon; i++) dat(DS.bon, -1.2 - i * .3, H0 + .1, (i ? -1 : 1) * w * .24, 0, .95)
    if (n.la) for (let i = 0; i < 6; i++) dat(DS.la, rg(-.5, .1), H0 + .3, rg(-.45, .45) * w, r() * 6, rg(1.1, 1.9))
    // dây bóng đèn màu và đèn lồng dưới mép hiên
    const xD = mh ? mh[0] + .04 : Math.max(.3, xB + .1), yD = mh ? mh[1] - .06 : hc + .04, MD = ['#ff4a3a', '#ffd34a', '#46d868', '#4a8aff']
    if (n.s0 < 2000) for (let i = 0; i < Math.round(w / .62); i++) { const q = -w / 2 + .3 + i * .62, c = MD[i % 4]; ball('den', V(xD, yD - .1, q), .045, hot(c, 1.3), [1, 1.3, 1], 5); if (i % 2) led.push([V(xD, yD - .1, q).applyMatrix4(cur()), new T.Color(c), .034]) }
    limb('tron', V(xD, yD, -w / 2), V(xD, yD, w / 2), .008, .008, '#26282a', 3)
    if (n.long) long(V(xD - .1, 2.35, -w * .28), 1.15)
    if (n.long && w > 6) long(V(xD - .1, 2.35, w * .3), 1.15)
    if (n.cua.some(c => 'hang sach kinh vai toi'.includes(c.t))) SHOP.push(V(.9, 2.3, 0).applyMatrix4(cur()))
    dat(DS.congto, .06, 2.25, -w / 2 + .12)
    if (r() < .5) D.coTo(.2, 2.6, w / 2 - .12, 1)
    // đồ bày trước cửa, đều nằm trên vỉa hè (cách tim đường trên 4.3 m)
    const xT = 1.05
    if (n.trongTruoc) ; else if (n.xe) for (let i = 0; i < n.xe; i++) xeMay(xT + rg(-.1, .15), w / 2 - .6 - i * .72, PI / 2 + rg(-.25, .25))
    else if (r() < (n.s0 > 2000 ? .3 : .5) && n.s0 > 1452) xeMay(xT, rg(-.3, .3) * w, PI / 2 + rg(-.4, .4))
    if (n.nguoiMau) for (let i = 0; i < n.nguoiMau; i++) dat(DS.mano, .55, .1, -w / 2 + .5 + i * .62, PI / 2 + rg(-.3, .3), 1, ch(['#f4f4f0', '#ffffff', '#3b3e45', '#a8323a', '#3a5a98']))
    if (n.thung) { for (let i = 0; i < 5; i++) thungHang(rg(.35, .8), (i / 5 - .45) * w, 1 + (r() * 3 | 0)); for (let i = 0; i < 3; i++) dat(DS.quat, 1.15, .06, (i * .13 - .05) * w, PI / 2 + rg(-.3, .3), .9, ch(['#e06a2a', '#3a7ac8', '#c23a4a'])); for (let i = 0; i < 3; i++) dat(DS.ghe, 1.1, .06 + i * .07, w * .42, PI / 2, 1, '#c8232c') }
    if (n.lop) for (let i = 0; i < 6; i++) dat(DS.lop, -SAU + .2, .7 + (i % 3) * .62, (i < 3 ? -.2 : .2) * w, PI / 2)
    if (n.chum) { for (let i = 0; i < 7; i++) dat(DS.chum, rg(.5, 1.2), .06, (i / 7 - .5) * w * .9, 0, rg(.7, 1.15), ch(['#8a4a2c', '#7a3f26', '#a05c38'])); for (let i = 0; i < 9; i++) dat(DS.xo, rg(.5, 1.3), .06 + (i % 3) * .1, (.5 - i / 14) * w * .9, 0, 1, ch(['#e6e8ea', '#c8232c', '#2f62b0', '#e6e8ea'])) }
    if (n.ghe) for (let i = 0; i < 4; i++) dat(DS.ghe, rg(.6, 1.1), .06, (i / 4 - .3) * w, rg(0, 6), 1, ch(['#c8232c', '#2f62b0', '#e6e6e2']))
    if (n.du) { limb('kim', V(1.3, .06, w * .3), V(1.3, 2.35, w * .3), .025, .025, '#9aa0a4', 5); add('tron', new T.ConeGeometry(1.15, .42, 8, 1, true).translate(1.0, 2.35, w * .3), '#5f6a78'); box('tron', .7, .6, 1.3, .75, .36, w * .3, '#8a6a44'); for (let i = 0; i < 16; i++) ball('tron', V(.75 + rg(-.28, .28), .72, w * .3 + rg(-.55, .55)), .1, ch(['#e8432e', '#f2a02c', '#69a83c', '#f7d23a']), [1, 1, 1], 5) }
    if (!n.trongTruoc && !n.xe && !n.thung && !n.nguoiMau && !n.chum && !n.du) { const k = r(); if (k < .3) D.quat(xT, -w * .34, rg(.8, 1.15)); else if (k < .5) D.dao(xT, -w * .34, rg(.8, 1.1)); else if (k < .62) D.chau(xT, -w * .34, 1, '#ffb52e') }
    if (n.kieu === 'xang') { // hai cây bơm và cột bảng dịch vụ
      box('via', 1.1, .16, w * .72, .7, .1, w * .1, '#b9b4a8')
      for (const q of [.27, -.12]) { const zz = q * w; box('kim', .42, 1.05, .6, .7, .7, zz, '#eef0ee'); box('kim', .44, .3, .62, .7, .42, zz, '#e0792a'); box('kim', .4, .55, .58, .7, 1.5, zz, '#3f4a52'); tamR('den', .34, .2, .91, 1.58, zz, '#8fb8d8'); tube('tron', [V(.92, 1.2, zz + .22), V(1.15, .5, zz + .34), V(1.05, .22, zz + .1), V(.92, .8, zz + .27)], .022, '#17181b', 12, 5) }
      const o = oAnh(.6, 2.1, (c, a, b) => { c.fillStyle = '#eef2f6'; c.fillRect(0, 0, a, b); c.fillStyle = '#1d5fae'; c.fillRect(0, 0, a, b * .12); ['DỊCH VỤ', 'XĂNG DẦU', 'DẦU NHỜN', 'ẮC QUY', 'RỬA XE'].forEach((t, i) => { dongChu(c, t, a / 2, b * (.22 + i * .165), a * .86, b * .07, '#1d4a96'); c.fillStyle = '#c9d4e0'; c.fillRect(a * .08, b * (.295 + i * .165), a * .84, 2) }) })
      danO(o, .6, 2.1, .16, 1.35, w * .075, PI / 2)
      for (let i = 0; i < 12; i++) box('tron', .12, .17, .42, 1.28, .1, w * .44 - i * .42, i % 2 ? '#1f2124' : '#e8c22a')
    }
    if (n.raot) raoTruoc(n, w, tr)
    if (n.vachton) { tamR('ton', w, .95, .1, H0 - .5, 0, n.vachton, w / 1.4, 1); box('kim', .06, .05, w, .12, hc + .05, 0, '#7f868a') }
    if (n.hong) { // mặt hông trông ra ngã ba Đền Đông: tường quét vôi, cửa, mái tôn xanh che lối
      const q = -w / 2 - .03
      box('tuong', 7.4, H0, .06, -3.8, H0 / 2, q, '#c9c1ae')
      box('cu', 7.4, .9, .08, -3.8, .45, q - .01, '#8f887a')
      for (const [x, k, m, rr1] of [[-1.7, 'xep', '#8f9a94', 1.2], [-4.6, 'chop', '#6a4a36', 1]]) { tamR(k, 1.9, 2.4, x, 1.2, q - .06, m, rr1, 1, PI); box('kim', 2, .1, .1, x, 2.44, q - .06, '#5f666a') }
      const g = new T.PlaneGeometry(6.6, 1.9).rotateX(-PI / 2).rotateX(.2)
      add('ton', g.translate(-3.6, 2.85, q - .93), '#2f5f9c')
      tamR('ton', 6.6, .3, -3.6, 2.52, q - 1.86, '#2f5f9c', 5, 1, PI)
      for (const x of [-.5, -6.7]) limb('kim', V(x, 0, q - 1.8), V(x, 2.6, q - 1.8), .035, .035, '#9aa0a4', 6)
      for (let i = 0; i < 3; i++) xeMay(-2.6 - i * .8, q - .95, rg(-.2, .2))
    }
    if (n.cay) ins('cay_' + n.cay[0], TM(V(.85, 0, -w * .22), r() * 6, n.cay[1]).premultiply(cur()))
  })
}

// ---------- ngõ nhỏ và rào cổng ----------
const dungNgo = n => K(khungNha((n.s0 + n.s1) / 2, n.S, 6.1), Math.floor(n.s0 / 60), () => {
  const w = n.s1 - n.s0
  add('via', new T.PlaneGeometry(14, w).rotateX(-PI / 2).translate(-6, .04, 0), '#c9c2b2')
  tamDoc('ton', w, -3.4, 2.75, -.6, 2.45, 0, n.mau)
  tamDoc('ton', w * .9, -2.2, 3.15, .1, 2.85, .1, '#c9ccc4')
  tamR('chop', w * .8, 2.2, -3.2, 1.1, 0, '#7a4a36')
  tamR('cu', w, 3, -3.3, 1.5, 0, '#a9a294')
  xeMay(-.6, 0, PI / 2)
})
const dungRao = n => K(khungNha((n.s0 + n.s1) / 2, n.S, 6.1), Math.floor(n.s0 / 60), () => {
  const w = n.s1 - n.s0, c = n.mau
  // cổng sắt vàng bên trái, rào con tiện bên phải
  const z1 = w / 2 - 3
  for (const q of [w / 2 - .25, z1 + .15]) { box('cu', .5, 2.3, .5, 0, 1.15, q, c); for (let i = 0; i < 3; i++) box('tuong', .62 + i * .08, .1, .62 + i * .08, 0, 2.32 + i * .1, q, toi(c, 1.05)) }
  for (let i = 0; i < 16; i++) box('kim', .035, 2, .035, 0, 1.1, w / 2 - .6 - i * .135, '#c99a2c')
  for (const y of [.25, 1.05, 2.05]) box('kim', .05, .06, 2.2, 0, y, w / 2 - 1.55, '#c99a2c')
  tamR('kim', 2.2, .8, -.02, .65, w / 2 - 1.55, '#b98a24')
  box('cu', .28, .75, z1 + w / 2, 0, .37, (z1 - w / 2) / 2, c)
  box('tuong', .36, .08, z1 + w / 2, 0, .78, (z1 - w / 2) / 2, toi(c, 1.05))
  for (let i = 0; i < Math.round((z1 + w / 2) / .16); i++) limb('kim', V(0, .8, z1 - i * .16), V(0, 1.6, z1 - i * .16), .013, .01, '#c99a2c', 4)
  box('kim', .04, .05, z1 + w / 2, 0, 1.45, (z1 - w / 2) / 2, '#c99a2c')
  for (const q of [-w / 2 + .2, (z1 - w / 2) / 2]) { box('cu', .4, 1.9, .4, 0, .95, q, c); box('tuong', .5, .1, .5, 0, 1.95, q, toi(c, 1.05)) }
  for (const [x, z, k, l] of [[-2.4, 1.6, 1.05, 'lon'], [-2.2, -2.6, 1, 'xoai'], [-6, 0, 1.15, 'lon'], [-9, 2.5, 1, 'xoai']]) ins('cay_' + l, TM(V(x, 0, z), r() * 6, k).premultiply(cur()))
  K(cur().clone().multiply(TM(V(-13, 0, 0), 0)), Math.floor(n.s0 / 60), () => { box('tuong', 6, 3.4, w - 1, -3, 1.7, 0, '#d9cfb0'); for (const q of [-1, 1]) tamDoc('ngoi', w - .4, -3, 5, -3 + q * 3.5, 3.3, 0, '#a85a48') })
})


// ---------- cổng rào trước nhà lùi sâu ----------
const raoTruoc = (n, w, tr) => { // khung nhà; hàng rào ở x = tr - 5.9
  const x = tr - 5.9, o = n.raot, zc = w * .12, rc = Math.min(2.6, w * .42)
  box('gach', x, .06, w, x / 2, .04, 0, o.nen)
  const tru = z => {
    if (o.tru === 'gach') { box('gachmoc', .48, 2, .48, x, 1, z, '#c4583f') } else if (o.tru === 'opda') { box('da', .56, 2.1, .56, x, 1.05, z, o.m); for (let i = 0; i < 8; i++) for (const f of [-1, 1]) box('tron', .57, .22, .24, x, .16 + i * .26, z + f * .14, ch(['#5f6c7a', '#8794a2', '#a9b5c0', '#6d7a88'])) } else if (o.tru === 'da') for (let i = 0; i < 5; i++) box('cu', .52 + (i % 2) * .06, .4, .52 + (i % 2) * .06, x, .2 + i * .42, z, toi(o.m, i % 2 ? 1 : .9))
    else box('tuong', .4, 1.9, .4, x, .95, z, o.m)
    box('da', .66, .1, .66, x, 2.12, z, '#d9d4c8')
    add('da', new T.ConeGeometry(.42, .24, 4).rotateY(PI / 4).translate(x, 2.28, z), '#c9c4b8')
  }
  const z0 = zc + rc / 2 + .25, z1 = zc - rc / 2 - .25
  tru(z0); tru(z1)
  if (o.tru === 'da') { const v = []; for (let i = 0; i <= 10; i++) v.push(V(x, 2.05 + .75 * Math.sin(i / 10 * PI), zc + (rc / 2 + .2) * Math.cos(i / 10 * PI))); tube('cu', v, .14, '#b5a98e', 14, 5) }
  const inox = o.tru === 'opda' ? '#c9cfd2' : '#8f979c'
  for (const q of [-1, 1]) { // hai cánh cổng khép hờ
    for (let i = 0; i < 9; i++) { const z = zc + q * (.06 + i * rc / 2 / 9), h = 1.65 + .35 * (1 - i / 9); limb('kim', V(x, .12, z), V(x, h, z), .018, .015, inox, 4) }
    for (const y of [.2, .9, 1.6]) box('kim', .04, .05, rc / 2, x, y, zc + q * rc / 4, inox)
  }
  if (o.tru === 'opda') add('kim', new T.TorusGeometry(.48, .035, 5, 20).rotateY(PI / 2).translate(x + .03, .95, zc), inox)
  for (const [a, b] of [[w / 2 - .1, z0 + .3], [z1 - .3, -w / 2 + .1]]) {
    const l = a - b
    if (l < .5) continue
    box('cu', .22, .7, l, x, .35, (a + b) / 2, o.tru === 'gach' ? '#c9c2b2' : o.m)
    for (let i = 0; i <= Math.round(l / .17); i++) { const z = b + i * .17; if (z < a) { limb('kim', V(x, .7, z), V(x, 1.6, z), .016, .016, inox, 4); limb('kim', V(x, 1.6, z), V(x, 1.75, z), .03, .003, inox, 4) } }
    for (const y of [.85, 1.45]) box('kim', .035, .045, l, x, y, (a + b) / 2, inox)
    if (o.hoa) for (let i = 0; i < Math.round(l * 3); i++) dat(DS.hoa, x + rg(-.3, .3), rg(1, 1.6), b + r() * l, r() * 6, rg(.7, 1.1), '#ffffff')
  }
  for (let i = 0; i < 4; i++) dat(DS.la, x * rg(.2, .8), .1, (i % 2 ? 1 : -1) * w * rg(.36, .46), r() * 6, rg(1.3, 2.2))
}
// tường vườn cũ, lều tôn chứa gỗ, hàng cau trên vỉa hè
const dungVuon = n => K(khungNha((n.s0 + n.s1) / 2, n.S, 6.1), Math.floor(n.s0 / 60), () => {
  const w = n.s1 - n.s0, z0 = w / 2 - 3.2
  box('cu', .22, 1.55, z0 + w / 2, 0, .78, (z0 - w / 2) / 2, n.mau)
  box('cu', 2.6, 2.4, .2, -1.3, 1.2, z0, n.mau); box('cu', .2, 2.4, 3, -2.6, 1.2, w / 2 - 1.5, n.mau); box('cu', 2.6, 2.4, .2, -1.3, 1.2, w / 2 - .1, n.mau)
  tamDoc('ton', 3.4, -2.8, 2.75, .5, 2.4, w / 2 - 1.55, '#a59d92')
  for (let i = 0; i < 7; i++) box('tron', .06, rg(1.6, 2.1), .26, -.7 - i * .13, 1, w / 2 - 1 - i * .16, ch(['#7a4a30', '#9a6240', '#b57f52']))
  for (let i = 0; i < 4; i++) ins('cay_' + ch(['xoai', 'lon', 'nho', 'xoai']), TM(V(-3.5 - (i % 2) * 3, 0, z0 - 2 - i * 2.6), r() * 6, rg(.75, 1)).premultiply(cur()))
  for (let i = 0; i < 4; i++) { const z = z0 - .6 - i * 3; box('cu', 1.1, .12, 1.1, 1.35, .08, z, '#b5ada0'); dat(DS.la, 1.35, .1, z, r() * 6, 1.1); ins(i % 2 ? 'cay_nho' : 'cau', TM(V(1.35, 0, z), r() * 6, i % 2 ? .7 : [.95, .62 + i * .08, .95]).premultiply(cur())) }
})
// dãy nhà gạch dài mái ngói cũ
const dungDayCu = n => {
  const l = n.s1 - n.s0, m = 5
  for (let i = 0; i < m; i++) { const s = n.s0 + l * (i + .5) / m; K(khungNha(s, n.S, n.tr), Math.floor(s / 60), () => {
    const w = l / m + .12, h = i > 2 ? 2.7 : 2.95
    box('gachmoc', 5.6, .75, w, -2.8, .37, 0, '#a5624a'); box('cu', 5.5, h, w, -2.8, h / 2, 0, n.mau)
    for (let k = 0; k < 12; k++) box('gachmoc', .02, rg(.12, .55), rg(.3, 1.3), .005 + k * .0008, rg(.7, 1.5), rg(-.43, .43) * w, ch(['#b5674c', '#a05a42', '#bd7658'])) // chỗ vữa bong lộ gạch
    for (const q of [-1, 1]) tamDoc('ngoi', w + .05, -2.8, h + 1.9, -2.8 + q * 3.3, h - .1, 0, i % 2 ? n.mm : toi(n.mm, .92))
    box('cu', .26, .2, w, -2.8, h + 1.93, 0, '#5f5046')
    for (const q of [-1, 1]) limb('cu', V(-2.8 + q * 3.3, h - .02, w / 2), V(-2.8, h + 1.98, w / 2), .09, .09, '#5f5046', 4)
    for (const q of [-.28, .24]) { tamR('chop', .85, q > 0 && i === 2 ? 1.9 : 1.15, .06, q > 0 && i === 2 ? 1 : 1.5, q * w, ch(['#5f4438', '#7a4a3c', '#6a6258'])); box('cu', .12, .08, 1.05, .05, 2.14, q * w, '#8f8370') }
    if (i % 2 === 0) { box('da', .4, .09, 1.5, 1, .45, w * .2, '#c9a08f'); box('da', .08, .5, 1.5, .8, .8, w * .2, '#c9a08f'); for (const q of [-.5, .5]) box('da', .34, .42, .12, 1, .21, w * .2 + q, '#b3aa98') }
    if (i === 1) { // bộ bàn ghế gốc cây
      limb('tron', V(2.4, .05, 0), V(2.4, .62, 0), .28, .2, '#a8451f', 9); limb('tron', V(2.4, .62, 0), V(2.4, .7, 0), .62, .6, '#c4602c', 12)
      for (const [x, z, a] of [[2.4, 1.15, 0], [2.4, -1.15, PI], [3.4, .1, PI / 2]]) { const g = (W, H, dd, X, Y, Z, c) => add('tron', new T.BoxGeometry(W, H, dd).translate(X, Y, Z).rotateY(a).translate(x, 0, z), c); g(.75, .1, .5, 0, .45, 0, '#b04a22'); g(.75, .5, .09, 0, .75, .24, '#b04a22'); for (const q of [-.3, .3]) g(.1, .45, .4, q, .22, 0, '#94401e') }
      for (const q of [-1.9, 2.2]) { limb('da', V(1.5, .05, q), V(1.5, .5, q), .42, .5, '#8a8578', 10); dat(DS.la, 1.5, .5, q, 1, 1.9) }
    }
    if (i !== 1) { box('cu', 1.2, .14, 1.2, 3.6, .1, -w * .25, '#b5ada0'); dat(DS.la, 3.6, .12, -w * .25, 1, 1.2); ins('cay_nho', TM(V(3.6, 0, -w * .25), r() * 6, rg(.6, .8)).premultiply(cur())) }
  }) }
}
// nhà đang xây
const dungXay = n => K(khungNha((n.s0 + n.s1) / 2, n.S, 6.6), Math.floor(n.s0 / 60), () => {
  const w = n.s1 - n.s0
  box('cu', 9, .2, w, -4.5, .06, 0, '#a59d8c'); box('gachmoc', .22, 2.3, w * .45, 0, 1.15, w * .26, n.mau); box('gachmoc', 7, 3, .2, -3.6, 1.5, w / 2 - .1, n.mau); box('gachmoc', 7, 3.3, .2, -3.6, 1.6, -w / 2 + .1, n.mau)
  for (const q of [-1, 0, 1]) box('cu', .22, 3.6, .22, -1, 1.8, q * (w / 2 - .3), '#a39d92')
  for (let i = 0; i < 5; i++) limb('tron', V(.7, .06, w / 2 - .3 - i * .8), V(.6, 4.4, w / 2 - .4 - i * .8), .045, .035, '#a58a5c', 5)
  for (const y of [1.7, 3.1]) { limb('tron', V(.7, y, w / 2), V(.7, y, -w * .3), .04, .04, '#a58a5c', 5); box('tron', .7, .05, w * .7, .35, y + .06, w * .12, '#8f7448') }
  add('dat', new T.ConeGeometry(1.25, .8, 12).translate(.4, .4, -w * .22), '#d9c49a')
  for (let i = 0; i < 4; i++) box('gachmoc', .5, .9, .75, 1.15, .5, w * .38 - i * .02, ch(['#b5573f', '#a84e38']))
  limb('kim', V(.5, 1.1, w * .1 - .3), V(.75, .75, w * .1 + .35), .34, .42, '#d98a2a', 10); box('kim', .5, .5, .6, .5, .3, w * .1, '#4a4e52')
})
const KIEU = { ngo: dungNgo, raocong: dungRao, vuon: dungVuon, daycu: dungDayCu, xay: dungXay }
for (const n of NHA) (KIEU[n.kieu] || dungNha)(n)
const G = { tien: gTien, ao: gAo, mano: gMaNoCanh, quat: gQuatDien, ghe: gGheNhua, lop: gLop, chum: gChum, xo: gXo, thung: gThung, congto: gCongTo, nong: gNong, bon: gBon, la: gKhomLa, hoa: gHoaGiay }
gTien.deleteAttribute('uv')
gTien.setAttribute('color', new T.BufferAttribute(new Float32Array(gTien.attributes.position.count * 3).fill(1), 3))
const XA = { tien: 95, bon: 170, la: 95 } // đồ to nhìn xa hơn
const CO_BONG = { bon: 1, chum: 1, thung: 1, mano: 1 }
for (const k in G) if (DS[k].length) nhanBan(G[k], DS[k], { mau: 1, bong: !NHE && !!CO_BONG[k], xa: (NHE ? 1 : 1.8) * (XA[k] || 75), o: NHE ? 45 : 60 })
window.DS_NHA_CHO = Object.fromEntries(Object.entries(DS).map(([k, v]) => [k, v.length]))
export { tamR, tamDoc, tamGiac, toi, lanCan, oCua, oTret, maiHien, maiNha, DS, G as MAU_NHO } // pho_moi_nha.js dùng lại
