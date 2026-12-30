// Ba con rồng múa của đoạn rước mùng 6: rồng vàng, rồng xanh (vải may), rồng mây xóm Bến (mây bện, tàu dừa, mắt đèn pin).
// Thân dựng thẳng một lần (x ngang, y so với tâm thân, z = khoảng cách sau đầu), uốn theo đường cong ngay trong shader.
import { T, PI, V, tex } from './main.js'
import { anhThan, anhDau, OT } from './rong_ve.js'
import { Gom, dungDau, KHOP } from './rong_dau.js'
import { NS, NANG, vlDau, vlThan, vlBong } from './rong_vl.js'
export { NS }
const em = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t) }
const CO_DAU = 1.32 // cỡ đầu
export const KIEU = {
  vang: {
    so: 18, le: 0, vien: [1.5, 1, .55], ngoc: '#e8201c',
    vay: { nen: '#f6b31a', sang: '#ffe06a', toi: '#b8480c', net: '#8a2208', kim: '#fff0a0', nhan: '#e02818' }, vay2: { nen: '#f0921a', sang: '#ffc23a', toi: '#a82a0c', net: '#7a1608', kim: '#fff0a0', nhan: '#e8281a' },
    bung: { bung: '#fff2c4', bung2: '#e8b050', bung3: '#ffdf8a', net: '#c02a14', kim: '#ffc93a' }, lua: { a: '#c4140e', b: '#ff5a14', c: '#ffd23c', kim: '#ffe88a', net: '#8a0c08', sang: '#ffdf6a' },
    diem: { nen: '#d81c14', dam: '#a00e0c', net: '#6e0806', kim: '#ffd445', theu: '#ffe27a', nhan: '#2f9a5a', tua: '#ffcf3a', tua2: '#e23a1c' },
    mat: { nen: '#f8b21a', sang: '#ffd956', dam: '#e86a12', moi: '#c81a12', net: '#8e2408', kim: '#fff2a8', trang: '#fffbe8', do: '#d81c14' },
    dau: { long: ['#d8240e', '#ff8a24', '#ea8606', '#ffd662'], vang: '#ffcf3c', sung: ['#c8802a', '#fff4d2'], tai: ['#f4a616', '#d81c14'], do: '#d6180f', rau: ['#fff0c8', '#ffffff'] }, than: ['#d8280c', '#ff9a26', '#ea8a08', '#ffdc6a']
  },
  xanh: {
    so: 15, le: 2.3, vien: [.95, 1.25, .75], ngoc: '#ffb01c',
    vay: { nen: '#18a052', sang: '#7ee08a', toi: '#06502c', net: '#043a20', kim: '#ffe884', nhan: '#ffb81c' }, vay2: { nen: '#0f8a5a', sang: '#46cf8c', toi: '#044030', net: '#03301c', kim: '#ffe884', nhan: '#e8301c' },
    bung: { bung: '#fdf6cc', bung2: '#d8c060', bung3: '#eee39a', net: '#0a6a38', kim: '#ffc93a' }, lua: { a: '#e8380e', b: '#ff9a18', c: '#fff08a', kim: '#fff6c0', net: '#a01c08', sang: '#fff2a0' },
    diem: { nen: '#128a48', dam: '#07582c', net: '#033a1c', kim: '#ffd445', theu: '#ffe27a', nhan: '#e02a18', tua: '#ffd23a', tua2: '#17994f' },
    mat: { nen: '#1ea458', sang: '#62d47e', dam: '#0a6a3a', moi: '#c81a12', net: '#043a20', kim: '#ffe884', trang: '#fdfbe4', do: '#d81c14' },
    dau: { long: ['#0a7a3c', '#4fcf6a', '#e8980a', '#ffe07a'], vang: '#ffcf3c', sung: ['#d89a2c', '#fff8dc'], tai: ['#1ea458', '#d81c14'], do: '#d6180f', rau: ['#fff0c8', '#ffffff'] }, than: ['#0c8a44', '#8aec8c', '#f0a010', '#fff08c']
  },
  may: {
    la: 1, sungMay: 1, so: 20, le: 4.1, vien: [1.2, 1.1, .7], ngoc: '#d8a24a', vay: {}, vay2: {},
    bung: { bung: '#d2a862', bung2: '#8a6228', bung3: '#b98a44', net: '#5a3c14', kim: '#e8c888' }, lua: { a: '#4c5c20', b: '#8a9a40', c: '#d6cc80', kim: '#c8b868', net: '#343f12', sang: '#c9d07a' },
    diem: { nen: '#b9853c', dam: '#7a5422', net: '#4b3012', kim: '#e4c07c', theu: '#e4c07c', nhan: '#6b7a2c' },
    mat: { nen: '#8a9642', sang: '#a5b052', dam: '#5c6a26', moi: '#6a4418', net: '#3a4414', kim: '#d2a358', trang: '#e8dcae', do: '#a0522a' },
    dau: { long: ['#4a5a1c', '#9aa84a', '#6c7a2a', '#d0c478'], vang: '#d2a358', sung: ['#a87430', '#e4c07c'], tai: ['#7f8d38', '#b98138'], do: '#a86a2c', rau: ['#8a9642', '#d8cc88'] }, than: ['#50601e', '#a4b050', '#75843a', '#d8cc84']
  }
}
// ===== thân: vảy xếp lớp, bụng khoanh, vây lưng, lông viền, diềm tua, đai nối khúc, cán gậy, đuôi xoè
const dungThan = (k, L, DT) => {
  const b = new Gom(DT), w = '#ffffff', [H1, H2, H3, H4] = k.than; b.trang = [320, 320]; b.soi = OT.soi; b.lua = OT.lua
  const r = q => .4 * (.74 + .26 * em(-.1, 1.7, q)) * (1 - .8 * em(L * .74, L + .1, q)), P = (a, R, z) => V(Math.sin(a) * R, Math.cos(a) * R * 1.03, z), A0 = 2.2, dz = DT ? .205 : .165, n = Math.floor((L - .1) / dz), nS = DT ? 11 : 13
  const o4 = (a, c, d, e, f) => { for (const x of [a, c, d, a, d, e]) f(x) }
  // lưng: từng hàng vảy may chồng lên nhau như lợp ngói, đầu vảy vểnh
  for (let i = 0; i < n; i++) {
    const z0 = i * dz, z1 = Math.min(L, z0 + dz * (k.la ? 1.18 : 1.62)), R0 = r(z0) * .975, R1 = r(z1) * (k.la ? 1.05 : 1.075), bs = 2 * A0 / nS
    for (let s = 0; s < nS; s++) {
      const a0 = -A0 + (s + (i % 2 && !k.la ? .5 : 0)) * bs - (i % 2 && !k.la ? bs * .25 : 0), o = (s * 2 + i) % 3 === 0 ? OT.vay2 : OT.vay, sg = b.rr(.9, 1.08) * (.86 + .14 * Math.cos(a0 * .8))
      for (let h = 0; h < 2; h++) o4([h, 0], [h + 1, 0], [h + 1, 1], [h, 1], ([x, y]) => { const a = a0 + x * bs / 2, g = x === 1, R = y ? R1 * (g ? 1.02 : .985) : R0, p = P(a, R, y ? z1 : z0), e = P(a + (x - 1) * .16, 1, 0); e.z = y ? .32 : -.12; b.dinh(p, e, o[0] + (o[2] - o[0]) * x / 2, o[1] + (o[3] - o[1]) * y, w, sg * (y ? 1.05 : .8), 0, k.la ? .1 : .3) })
    }
    // bụng khoanh
    const nb = 4, a1 = A0 - .05, ab = (2 * PI - 2 * a1) / nb, o = OT.bung, zz = z0 + dz * 1.12; for (let s = 0; s < nb; s++) o4([s, 0], [s + 1, 0], [s + 1, 1], [s, 1], ([x, y]) => { const a = a1 + x * ab, p = P(a, r(z0) * (y ? 1.03 : .97), y ? zz : z0), e = P(a, 1, 0); e.z = y ? .35 : -.1; b.dinh(p, e, o[0] + (o[2] - o[0]) * x / nb, o[1] + (o[3] - o[1]) * y, w, .92, 0, 0) })
  }
  // vây lưng: hàng giữa cao, hai hàng bên thấp, ngả về sau
  const vayLung = (q, a, cao, dai, lat) => { const R = r(q) * .95, o = OT.lua, ng = V(Math.cos(a), -Math.sin(a), 0), up = V(Math.sin(a), Math.cos(a), 0), H = []; for (let i = 0; i <= 2; i++) { const t = i / 2; H.push([0, .5, 1].map(s => [up.clone().multiplyScalar(R + cao * t).addScaledVector(ng, (s === .5 ? .035 : 0) * (1 - t) * lat).setZ(q + dai * s + cao * .95 * t ** 1.3 - dai * .12), s, t])) } b.phan = 2; b.pha = a * 2; for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) o4([i, j], [i, j + 1], [i + 1, j + 1], [i + 1, j], ([x, y]) => { const [p, s, t] = H[x][y]; b.dinh(p, V(up.x * .8 + ng.x * .5 * lat, up.y + .3, (s - .5) * .8), o[0] + (o[2] - o[0]) * s, o[1] + (o[3] - o[1]) * (.02 + .97 * t), w, .82 + .25 * t, .05 * t * t, 0) }); b.phan = b.pha = 0 }
  const bv = DT ? .36 : .3; for (let q = .5, i = 0; q < L - .35; q += bv, i++) { const c = (.72 + .28 * em(0, 4, q)) * (1 - .5 * em(L * .74, L, q)); vayLung(q, 0, (i % 2 ? .4 : .34) * c, .46 * (.6 + .4 * c), i % 2 ? 1 : -1); for (const s of [-1, 1]) if ((i + (s > 0)) % 2 || !DT) vayLung(q + .1, s * .52, .21 * c, .36 * (.6 + .4 * c), s) }
  // lông: hai bên gốc vây lưng, dọc mép trên diềm
  const long = (sl, a0, a1, dai, c1, c2, ngua) => { for (let i = 0; i < sl * L; i++) { const q = .05 + (L - .3) * (i + b.R()) / (sl * L), a = b.rr(a0, a1), e = P(a, 1, 0).setZ(0).normalize(), co = 1 - .55 * em(L * .74, L, q); b.chom(P(a, r(q) * .98, q), e.clone().multiplyScalar(ngua).add(V(b.rr(-.3, .3), b.rr(-.2, .2), 1)).normalize(), dai * b.rr(.75, 1.25) * co, .11 * (.55 + .45 * co), e.clone().add(V(0, .2, .2)).normalize(), c1, c2, b.rr(.86, 1.12), .012) } }
  const md = DT ? .55 : 1; for (const s of [-1, 1]) { long(17 * md, s * .1, s * .34, .15, H1, H2, .9); long(24 * md, s * 1.72, s * 1.98, .15, H3, H4, 1.1); long(15 * md, s * 1.62, s * 1.8, .13, H1, H2, .8) }
  // diềm lụa hai bên, tua rủ, bay theo gió
  const AF = 1.88, cd = DT ? .25 : .16, o = OT.diem, nd = Math.round((L - .15) / cd); for (const s of [-1, 1]) for (let i = 0; i < nd; i++) for (let j = 0; j < 2; j++) o4([i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1], ([x, y]) => { const q = .08 + x * cd, t = [0, .45, 1][y], cao = .43 * (1 - .62 * em(L * .72, L, q)), g = P(s * AF, r(q) * 1.03, q); g.x += s * (.035 + .05 * Math.sin(t * PI * .7)); g.y -= cao * t; const u = i * cd % 1, u1 = u + (x - i) * cd; b.phan = 1; b.dinh(g, V(s, .2 - .15 * t, 0), o[0] + (o[2] - o[0]) * Math.min(1, u1), o[1] + (o[3] - o[1]) * t, w, 1, t * t, .1); b.phan = 0 })
  // từng khúc: đai vải thêu, cán gậy sơn khoanh đỏ vàng, quả bông buộc gậy, vây sườn
  const kc = (L - 3.2) / (k.so - 1), m = DT ? 14 : 20; for (let j = 0; j < k.so; j++) {
    const q = 1.15 + j * kc, O = OT.bang, R = r(q); for (let i = 0; i < m; i++) for (let h = 0; h < 2; h++) o4([i, h], [i + 1, h], [i + 1, h + 1], [i, h + 1], ([x, y]) => { const a = -PI + 2 * PI * x / m, e = P(a, 1, 0); e.z = (y - 1) * .7; b.dinh(P(a, R * [1.07, 1.14, 1.09][y], q + (y - 1) * .065), e, O[0] + (O[2] - O[0]) * (i % 2 * .5 + (x - i) * .5), O[1] + (O[3] - O[1]) * y / 2, w, 1, 0, .3) })
    const zg = q - .2, y0 = -R * .9, y1 = -.98; for (let i = 0; i < 6; i++) { const a = y0 + (y1 - y0) * i / 6, e = y0 + (y1 - y0) * (i + 1) / 6; b.khoi(new T.CylinderGeometry(.021, .021, a - e, DT ? 5 : 7, 1, true).translate(0, (a + e) / 2, zg), k.la ? (i % 2 ? '#c99548' : '#a8742f') : i % 2 ? '#ffcf3c' : '#c8180f', { loai: .3 }) } b.bong([0, y0 - .06, zg], .055, H3, H4, 30)
    if (j < k.so - 2) for (const s of [-1, 1]) { const z = q + kc * .42, g = P(s * 1.35, r(z) * 1.02, z), e = P(s * 1.35, 1, 0).setZ(0); b.phan = 2; b.pha = j; for (const [d, l] of [[.3, .5], [-.25, .42]]) b.vay(g, V(s * .42, d, 1), e, l, .2, { cong: .06, rung: .04, lat: d > 0 ? s : -s }); b.phan = b.pha = 0 }
  }
  // đuôi xoè: quạt vây lửa đứng và ngang, lông dài, bông cuối
  b.phan = 4; for (let i = 0; i < 9; i++) { const g = (i - 4) * .3, d = 1.32 - .13 * Math.abs(i - 4); b.pha = i * .35; b.vay(V(0, .06 * Math.sin(g), L - .42), V(0, Math.sin(g), Math.cos(g)), V(1, 0, 0), d, .36, { cong: i % 2 ? .05 : -.05, rung: .13, lat: g > 0 ? 1 : -1 }) }
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const g = .3 + i * .42; b.pha = i + s; b.vay(V(s * .03, 0, L - .5), V(s * Math.sin(g), .1, Math.cos(g)), V(0, 1, 0), 1.0 - .14 * i, .32, { cong: .05, rung: .12, lat: s }) } b.phan = b.pha = 0
  b.dai(t => V(0, 0, L - 1.05 + .75 * t), t => V(0, 1, 0), 150, .085, .2, { c1: H1, c2: H2, goc: [-PI, PI], xuoi: [0, 0, 1.1], rung: .02 }); b.bong([0, 0, L - .3], .13, H3, H4, 90, .02)
  return b.xuat()
}
// bóng mờ dưới thân
const bongRong = L => { const p = [], c = [], I = [], n = Math.round(L / .6); for (let i = 0; i <= n; i++) { const q = i * L / n, w = .72 * (1 - .8 * em(L * .85, L, q));[-1, -.45, .45, 1].forEach((x, j) => { p.push(x * w, 0, q); c.push(0, 0, 0, j % 3 ? .4 * Math.min(1, i / 1.5, (n - i) / 2) : 0) }); if (i < n) for (let j = 0; j < 3; j++) { const a = i * 4 + j; I.push(a, a + 4, a + 1, a + 1, a + 4, a + 5) } } const G = new T.BufferGeometry(); G.setAttribute('position', new T.Float32BufferAttribute(p, 3)); G.setAttribute('color', new T.Float32BufferAttribute(c, 4)); G.setIndex(I); return G }
// quầng sáng hai đèn pin của rồng mây
const quangDen = nhom => { const t = tex(64, 64, c => { const g = c.createRadialGradient(32, 32, 1, 32, 32, 31); g.addColorStop(0, 'rgba(255,255,240,1)'); g.addColorStop(.22, 'rgba(255,248,205,.7)'); g.addColorStop(1, 'rgba(255,240,170,0)'); c.fillStyle = g; c.fillRect(0, 0, 64, 64) }), m = new T.SpriteMaterial({ map: t, transparent: true, depthWrite: false, blending: T.AdditiveBlending, toneMapped: false, opacity: .5 }); for (const s of [-1, 1]) { const q = new T.Sprite(m); q.position.set(s * .27, .36, .62); q.scale.setScalar(.36); nhom.add(q) } }
export const taoRong = (ten, L, nhom) => {
  const k = KIEU[ten], DT = !!taoRong.DT, sp = Array.from({ length: NS }, () => V(0, 2, 0)), hb = (L + 1.7) / (NS - 3), u = { sp: { value: sp }, hb: { value: hb }, gio: taoRong.gio || { value: 0 }, le: { value: k.le } }
  const than = new T.Mesh(dungThan(k, L, DT), vlThan(anhThan(k), u, k.vien)), bong = new T.Mesh(bongRong(L), vlBong(u)); for (const m of [than, bong]) { m.frustumCulled = false; m.matrixAutoUpdate = false; nhom.add(m) } than.receiveShadow = true; bong.renderOrder = 2
  // c6.js đặt vị trí, hướng cho `dau`; phần bên trong nâng theo thân
  const { so, ham: gHam } = dungDau(k, DT), mt = vlDau(anhDau(k), u, k.vien), dau = new T.Group(), trong = new T.Group(), ham = new T.Mesh(gHam, mt); trong.add(new T.Mesh(so, mt), ham); trong.position.y = NANG; trong.scale.setScalar(CO_DAU); ham.position.set(...KHOP); dau.add(trong); nhom.add(dau); if (k.la) quangDen(trong)
  return { k: ten, L, sp, hb, than, bong, dau, ham, soTam: [than, trong.children[0], ham].map(m => m.geometry.attributes.position.count / 3), hien(x) { than.visible = bong.visible = dau.visible = x } }
}
