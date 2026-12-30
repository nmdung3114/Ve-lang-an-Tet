// Đồ của chương "Ông Công ông Táo": mũ hàng mã, chậu cá, góc bếp có kệ thờ, bến nước ở con ngòi. Hàng mã không ghi chữ.
import * as D from './main.js'
import { dungKhoi, mMin, mBong, kep } from './c3_chung.js'
import * as DV from './do_vat.js'
const { T, PI, V, tex } = D
const VANG = '#e8b93a', DAT = DV.dat

// một chiếc mũ giấy: canh=true có hai cánh chuồn (mũ ông), không thì là mũ bà
export const mu = (mau, canh) => dungKhoi(q => {
  const toi = new T.Color(mau).multiplyScalar(.7)
  // đế giấy và vành mũ
  q.hop(.2, .012, .16, 0, .006, 0, '#d9a24a')
  q.tien([[.07, .012], [.078, .02], [.08, .06], [.074, .062]], 0, 0, 0, mau, 22); q.vong(.0795, .004, 0, .022, 0, VANG, [PI / 2, 0, 0], 24); q.vong(.0795, .004, 0, .058, 0, VANG, [PI / 2, 0, 0], 24)
  if (canh) {
    // chỏm hai bậc
    q.o(0, .06, 0, .072, mau, [1, .85, 1], 18); q.o(0, .1, -.024, .052, toi, [1.05, 1.1, .7], 16); q.vong(.05, .004, 0, .1, .012, VANG, [.35, 0, 0], 20)
    for (const s of [-1, 1]) { // cánh chuồn viền vàng
      const h = new T.Shape(); h.ellipse(0, 0, .075, .026, 0, PI * 2, false, 0)
      for (const [k, d, m] of [[1.14, .003, VANG], [1, .006, mau]]) q.them(new T.ExtrudeGeometry(h, { depth: d, bevelEnabled: false, curveSegments: 12 }).scale(k, k, 1).translate(0, 0, -d / 2).rotateZ(s * .16).translate(s * .152, .052, -.035), m)
      q.ong([s * .07, .045, -.03], [s * .095, .047, -.034], .004, .004, VANG, 5)
      for (const x of [-.03, .012, .045]) q.o(s * .152 + x, .052 + s * x * .16, -.029, .007, '#dff0f4', [1, 1, .35], 8)
    }
  } else {
    // mũ bà: chỏm tròn, dải lá vàng xoè như nan quạt
    q.o(0, .058, 0, .07, mau, [1, .95, 1], 18)
    for (let i = 0; i < 9; i++) { const a = (i - 4) * .3; q.o(.088 * Math.sin(a), .085 + .052 * Math.cos(a), .0, .017, i % 2 ? VANG : '#f2e2a4', [.62, 1.5, .3], 8, [0, 0, -a]) }
    q.o(0, .15, 0, .012, '#e23a4c', [1, 1, .6], 10)
  }
  // gương tròn, bông giấy trước trán, tua hai bên
  q.o(0, .045, .078, .015, '#e9f4f6', [1, 1, .3], 12); q.vong(.017, .0035, 0, .045, .08, VANG, [0, 0, 0], 14)
  for (const s of [-1, 1]) { q.o(s * .037, .042, .07, .01, '#e23a4c', [1, 1, .5], 8); q.o(s * .058, .042, .053, .008, '#59b36a', [1, 1, .6], 8); for (let i = 0; i < 4; i++) q.ong([s * .083, .03, .012 - i * .008], [s * .09, -.0, .014 - i * .009], .0022, .0016, i % 2 ? '#e23a4c' : VANG, 4) }
}, mBong)
// bộ ba mũ trên khay giấy, trước mỗi mũ là áo giấy gấp; trả nhóm, .mu là ba món để hoá lần lượt
export const boMu = () => {
  const g = new T.Group(); g.mu = []
  for (const [i, m, c] of [[0, '#d23a2c', 1], [1, '#e0a01e', 0], [2, '#2f6fb0', 1]]) {
    const b = new T.Group(); b.add(mu(m, c))
    b.add(dungKhoi(q => { q.hop(.15, .014, .1, 0, .007, .125, new T.Color(m).multiplyScalar(.9)); for (const s of [-1, 1]) q.hop(.046, .008, .078, s * .05, .018, .127, m, [0, s * .16, 0]); q.hop(.012, .003, .1, 0, .0225, .125, VANG); q.hop(.15, .003, .009, 0, .0155, .168, VANG); q.o(0, .024, .115, .013, VANG, [1, .3, 1], 10) }, mBong))
    b.position.x = (i - 1) * .27; b.scale.setScalar(i === 1 ? .94 : 1); b.p0 = b.position.clone(); g.add(b); g.mu.push(b)
  }
  return g
}
// chậu nhôm đựng cá: thành chậu, mặt nước riêng để nghiêng độc lập
export const chau = (r = .23, mau = '#c3ccd2') => {
  const g = new T.Group()
  g.add(dungKhoi(q => q.tien([[0, 0], [r * .72, 0], [r * .8, .015], [r * .97, .13], [r * 1.07, .142], [r * 1.08, .15], [r * 1.0, .152], [r * .93, .135], [r * .76, .02], [0, .012]], 0, 0, 0, mau, 34), mBong))
  const n = g.nuoc = new T.Mesh(new T.CircleGeometry(r * .91, 30).rotateX(-PI / 2), new T.MeshStandardMaterial({ color: 0x7fb0b4, roughness: .08, metalness: .2, transparent: true, opacity: .5, depthWrite: false })); n.position.y = .108; n.renderOrder = 3; g.add(n)
  return g
}
// góc bếp: kệ thờ trên tường, kiềng đun ấm nước, rổ rá, chạn bát; toạ độ nhà, bệ bếp cao .845
export const gocBep = () => {
  const g = new T.Group()
  g.add(dungKhoi(q => {
    // vách sau trát vôi cho sáng, kệ gỗ treo trên tường
    q.hop(.02, 2.0, 4.7, -9.4, 1.84, 2.62, (x, y) => new T.Color('#dccfae').lerp(new T.Color('#b5a582'), kep(1.5 - y) * .7))
    q.hop(.5, .045, 1.75, -9.14, 1.4, 2.35, '#7a4428'); q.hop(.03, .07, 1.75, -8.9, 1.385, 2.35, '#5c3019'); q.hop(.5, .03, .05, -9.14, 1.36, 1.56, '#5c3019')
    for (const z of [1.62, 3.08]) { q.hop(.42, .05, .05, -9.18, 1.35, z, '#5c3019'); q.ong([-9.36, 1.08, z], [-8.98, 1.36, z], .018, .018, '#5c3019', 6) }
    // tấm nền đỏ viền vàng sau bát hương
    q.hop(.02, .52, 1.3, -9.375, 1.72, 2.35, '#a8261c'); for (const y of [1.47, 1.97]) q.hop(.03, .022, 1.32, -9.37, y, 2.35, '#d9a53a'); for (const z of [1.7, 3.0]) q.hop(.03, .52, .022, -9.37, 1.72, z, '#d9a53a')
    // hoa giấy trang trí giữa tấm nền
    for (let i = 0; i < 8; i++) { const a = i * PI / 4; q.o(-9.355, 1.75 + .055 * Math.sin(a), 2.35 + .055 * Math.cos(a), .03, '#f0c04a', [.25, 1, 1], 8) } q.o(-9.35, 1.75, 2.35, .03, '#e8503a', [.4, 1, 1], 10)
    // kiềng ba chân, củi, ấm nước
    const z = 1.38; q.vong(.15, .012, -8.98, 1.0, z, '#3a3633', [PI / 2, 0, 0], 20); for (let i = 0; i < 3; i++) { const a = i * 2.09 + .5; q.ong([-8.98 + .15 * Math.cos(a), 1.0, z + .15 * Math.sin(a)], [-8.98 + .19 * Math.cos(a), .845, z + .19 * Math.sin(a)], .012, .012, '#3a3633', 6) }
    for (let i = 0; i < 4; i++) q.ong([-8.98 + .05 * Math.cos(i * 1.7), .87, z + .05 * Math.sin(i * 1.7)], [-8.98 + .3 * Math.cos(i * 1.7 + .3), .885, z + .3 * Math.sin(i * 1.7 + .3)], .021, .019, i % 2 ? '#8a6644' : '#6f4e33', 7)
    q.tien([[0, 0], [.12, 0], [.145, .03], [.14, .12], [.09, .175], [.05, .185], [.02, .2], [0, .2]], -8.98, 1.012, z, (x, y) => y < 1.06 ? '#4b4744' : '#9aa0a3', 24); q.o(-8.98, 1.222, z, .016, '#26221f'); q.ong([-8.98, 1.08, z + .12], [-8.98, 1.17, z + .24], .025, .013, '#9aa0a3', 9); q.day([[-8.98, 1.17, z - .1], [-8.98, 1.3, z - .06], [-8.98, 1.3, z + .06], [-8.98, 1.17, z + .1]], .008, '#3a3633', 12, 6)
    // muội khói trên vách, rổ rá treo, xâu tỏi
    for (const [y, zz, r] of [[2.02, 1.12, .2], [1.66, .82, .15]]) { q.tien([[0, 0], [r * .55, .0], [r, .07], [r * .97, .075], [r * .5, .014], [0, .012]], 0, 0, 0, '#c29c58', 22); const h = q.g[q.g.length - 1]; h.rotateZ(-PI / 2).translate(-9.38, y, zz); q.vong(r * .7, .005, -9.33, y, zz, '#a87f40', [0, PI / 2, 0], 20) }
    for (let i = 0; i < 9; i++) q.o(-9.33 + .02 * (i % 2), 2.1 - i * .045, 3.7 + .02 * ((i % 3) - 1), .026, i % 2 ? '#efe6d2' : '#e2cfc4', [1, .9, 1], 8)
    // lọ muối, chai mắm, thớt dựng, rổ rau ở đầu bệ
    q.ong([-9.2, .845, 3.62], [-9.2, .99, 3.62], .05, .05, '#8a5636', 14); q.ong([-9.2, .99, 3.62], [-9.2, 1.01, 3.62], .045, .04, '#5a3522', 14)
    q.tien([[0, 0], [.035, 0], [.037, .01], [.037, .14], [.014, .19], [.013, .22], [0, .222]], -9.05, .845, 3.66, '#7a3a1a', 14); q.ong([-9.05, 1.065, 3.66], [-9.05, 1.085, 3.66], .015, .015, '#c8322a', 10)
    q.ong([-9.36, 1.0, 1.02], [-9.33, 1.0, 1.02], .15, .15, '#b98a58', 20)
  }))
  // bát hương nhỏ, hai chén nước trên kệ
  g.add(dungKhoi(q => { DAT(q, k => DV.luHuong(k, '#d8dfe6', '#3d62a0', 0), -9.16, 1.4225, 2.35, 0, .8); for (let i = 0; i < 3; i++) DAT(q, k => DV.chenTra(k, '#f4f0e6', '#3d62a0', 0), -8.985, 1.4225, 2.25 + i * .1, 0, .8) }, mBong))
  return g
}
export const MIENG_LU = V(-9.16, 1.5, 2.35)
// tờ lịch: đúng ngày 23
export const lich23 = () => { const m = new T.Mesh(new T.PlaneGeometry(.23, .23), new T.MeshStandardMaterial({ roughness: .8, map: tex(96, 96, (c, w) => { c.fillStyle = '#fbf7ec'; c.fillRect(0, 0, w, w); c.fillStyle = '#c9221e'; c.font = '800 62px "Noto Sans",sans-serif'; c.textAlign = 'center'; c.fillText('23', 48, 70) }) })); m.position.set(2.35, 2.186, -5.112); return m }
// bến nước: khung riêng, x hướng ra ngòi (0 là mép kè), y theo thế giới, z dọc bờ
export const BEN = { s: 222.45, d: 5, y: -.8, x: 2.4, z0: -3.5, z1: 3.1 }
export const benNuoc = () => {
  const vm = new T.MeshStandardMaterial({ map: D.M.via.map || null, color: 0xb9b4a6, roughness: .95 }), g = new T.Group()
  const hop = (w, h, d, x, y, z, m = vm) => { const q = new T.BoxGeometry(w, h, d), P = q.attributes.position, N = q.attributes.normal, U = q.attributes.uv; for (let i = 0; i < P.count; i++) { const a = [P.getX(i) + x, P.getY(i) + y, P.getZ(i) + z], n = [N.getX(i), N.getY(i), N.getZ(i)]; U.setXY(i, (Math.abs(n[0]) > .5 ? a[2] : a[0]) / 1.6, (Math.abs(n[1]) > .5 ? a[2] : a[1]) / 1.6) } const o = new T.Mesh(q.translate(x, y, z), m); o.castShadow = o.receiveShadow = true; g.add(o) }
  const dz = BEN.z1 - BEN.z0, mz = (BEN.z0 + BEN.z1) / 2
  hop(BEN.x + .1, .9, dz, BEN.x / 2 - .05, BEN.y - .45, mz)
  for (const [a, b] of [[BEN.z0, -.9], [.9, BEN.z1]]) hop(.86, .36, b - a, .38, BEN.y + .18, (a + b) / 2) // bệ thấp sát chân kè, chỗ để đồ
  for (let i = 0; i < 3; i++) hop(.36 * (3 - i), .2, 1.8, .36 * (3 - i) / 2 - .05, BEN.y + .1 + i * .2, 0)
  // vệt rêu sát mép nước, mép kè chỗ xuống bến
  g.add(dungKhoi(q => { q.hop(.02, .2, dz + .01, BEN.x + .003, BEN.y - .16, mz, '#5d6b45'); q.hop(.09, .012, dz, BEN.x - .045, BEN.y + .004, mz, '#8b8d72'); q.hop(.3, .02, 1.8, -.12, .05, 0, '#a9a392'); for (let i = 0; i < 26; i++) q.o(BEN.x + .01, BEN.y - .1 - .1 * (i % 3) / 2, BEN.z0 + .1 + i * .25, .035, i % 2 ? '#5f7a3c' : '#718a4a', [.4, .8, 2.2], 6) }))
  return g
}
