// Đồ và con vật của màn bắt chuột đồng: chuột, chó vàng, giỏ tre, nùi rơm, quạt nan, xô nước, bờ ruộng, hang, đống rơm, bếp rơm
// Dáng hang có đất đùn, dấu chân: theo bài báo ghi ở chuot_dong.js. Còn lại là phỏng đoán.
import * as D from './main.js'
import { Khoi, dungKhoi, mMin, mBong, kep } from './c3_chung.js'
const { T, PI, V } = D
let hat = 53
export const rn = () => (hat = hat * 16807 % 2147483647) / 2147483647
export const rg = (a, b) => a + (b - a) * rn(), lay = a => a[rn() * a.length | 0]
const kc = g => { g.traverse(m => { m.userData.khongChan = true }); return g }
const nhom = (cha, x, y, z) => { const g = new T.Group(); g.position.set(x, y, z); cha.add(g); return g }

// ----- mặt cắt bờ ruộng: cao .58 m, mặt trên rộng 1 m, sườn thoải ra hai bên
export const CAO = .58, SUON = .68
export const caoBo = (x, z) => { const a = Math.abs(z), g = .04 * Math.sin(x * 1.7) + .03 * Math.sin(x * 3.1 + 1); if (a < .5) return CAO + g; return Math.max(0, CAO * (1 - (a - .5) / SUON)) + g * kep(1 - (a - .5) / SUON) }
// điểm trên sườn phía ruộng ở độ cao y; sườn nghiêng NGH so với phương ngang
export const trenSuon = (x, y) => V(x, y, .5 + SUON * (1 - y / CAO))
export const NGH = Math.atan2(CAO, SUON)

export const boRuong = (x0, x1) => {
  const P = [], C = [], U = [], I = [], nx = Math.round((x1 - x0) / .3), sz = 1 / (D.M.dat.userData.sz || 1) * 1.5, Z = [-1.25, -1, -.76, -.55, -.35, 0, .35, .55, .72, .9, 1.06, 1.25], c = new T.Color(), dat = new T.Color('#b09a80'), dat2 = new T.Color('#d2c0a2'), co = new T.Color('#a3b070'), ua = new T.Color('#c9bd84')
  for (let i = 0; i <= nx; i++) for (const z of Z) {
    const x = x0 + (x1 - x0) * i / nx, dau = kep(Math.min(x - x0, x1 - x) / .9), y = caoBo(x, z) * dau + (rn() - .5) * .06
    P.push(x + rg(-.05, .05), Math.max(.005, y), z); const len = kep((y - .2) * 3 + rg(-.35, .35)); c.copy(dat).lerp(dat2, rn()).lerp(rn() < .5 ? co : ua, Math.abs(z) < .6 ? .55 + .4 * rn() : len * .7); C.push(c.r, c.g, c.b); U.push(x * sz, (z + y * .7) * sz)
  }
  const m = Z.length; for (let i = 0; i < nx; i++) for (let j = 0; j + 1 < m; j++) { const a = i * m + j, b = a + 1, e = a + m, f = e + 1; I.push(a, b, e, b, f, e) }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('color', new T.Float32BufferAttribute(C, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals()
  const o = new T.Mesh(g, D.M.dat); o.castShadow = o.receiveShadow = true; return kc(o)
}
// mặt ruộng sau gặt: đất ẩm lẫn rơm vụn
export const matRuong = (x0, x1, z0, z1) => {
  const nx = Math.round((x1 - x0) / .8), nz = Math.round((z1 - z0) / .8), g = new T.PlaneGeometry(x1 - x0, z1 - z0, nx, nz).rotateX(-PI / 2).translate((x0 + x1) / 2, 0, (z0 + z1) / 2), p = g.attributes.position, C = [], c = new T.Color(), a = new T.Color('#c3b48c'), b = new T.Color('#e6d6a0'), d = new T.Color('#96836a'), sz = 1 / (D.M.dat.userData.sz || 1) * 1.3, U = g.attributes.uv
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), t = .5 + .5 * Math.sin(x * 1.3 + Math.sin(z * .8) * 2), e = Math.min(x - x0, x1 - x, z1 - z); c.copy(a).lerp(b, t * .7 * rn() + .15).lerp(d, z < z0 + .9 ? .6 : rn() < .12 ? .5 : 0); C.push(c.r, c.g, c.b); U.setXY(i, x * sz, z * sz); p.setY(i, e < .1 ? .006 : .028 + .018 * rn()) }
  g.setAttribute('color', new T.Float32BufferAttribute(C, 3)); g.computeVertexNormals(); const o = new T.Mesh(g, D.M.dat); o.receiveShadow = true; return kc(o)
}
// gốc rạ theo hàng, và khóm cỏ trên bờ
const cum = (n, h, w, toe, A, B) => { const p = [], nn = [], cc = [], a = new T.Color(A), b = new T.Color(B); for (let i = 0; i < n; i++) { const g = i * 2.4, c = Math.cos(g), s = Math.sin(g), H = h * (.75 + .25 * ((i * 7) % 5) / 4), r = .035 * Math.sqrt(i / n); p.push(c * r - w * s, 0, s * r + w * c, c * r + w * s, 0, s * r - w * c, c * (r + H * toe), H, s * (r + H * toe)); for (let k = 0; k < 3; k++) nn.push(0, 1, 0); for (const k of [a, a, b]) cc.push(k.r, k.g, k.b) } const q = new T.BufferGeometry(); q.setAttribute('position', new T.Float32BufferAttribute(p, 3)); q.setAttribute('normal', new T.Float32BufferAttribute(nn, 3)); q.setAttribute('color', new T.Float32BufferAttribute(cc, 3)); return q }
const rai = (h, ds, mau) => { const m = new T.InstancedMesh(h, mMin, ds.length), X = new T.Matrix4(), Q = new T.Quaternion(), U = V(0, 1, 0), c = new T.Color(); ds.forEach(([x, y, z, s], i) => { m.setMatrixAt(i, X.compose(V(x, y, z), Q.setFromAxisAngle(U, rn() * 6.3), V(s, s, s))); m.setColorAt(i, c.set(lay(mau))) }); m.computeBoundingSphere(); m.receiveShadow = true; return kc(m) }
export const gocRa = (x0, x1, z0, z1, n) => { const l = []; for (let j = 0; l.length < n; j++) { const z = z0 + j * .24; if (z > z1) break; for (let x = x0 + (j % 2) * .1; x < x1 && l.length < n; x += .23) if (rn() > .1 + .5 * kep((z - 9) / 8)) l.push([x + rg(-.04, .04), .02, z + rg(-.04, .04), rg(.75, 1.25)]) } return rai(cum(8, .17, .006, .28, '#a8925a', '#d8c284'), l, ['#ffffff', '#efe6cc', '#d9d2ae', '#cfd6a0']) }
export const coBo = (x0, x1, n) => { const l = []; for (let i = 0; i < n; i++) { const x = rg(x0 + .4, x1 - .4), z = i % 3 ? rg(-.55, .55) : rg(-1.1, 1.05); l.push([x, caoBo(x, z) - .02, z, rg(.6, 1.35)]) } return rai(cum(7, .26, .008, .5, '#7d8c44', '#b9ae6a'), l, ['#ffffff', '#e2ecc0', '#f0e2b4', '#cfd8a4']) }

// cục đất vỡ trên sườn và chân bờ
export const cucDat = (x0, x1, n) => { const l = []; for (let i = 0; i < n; i++) { const x = rg(x0 + .4, x1 - .4), z = i % 3 ? rg(.5, 1.7) : rg(-1.2, -.5); l.push([x, Math.max(.03, caoBo(x, z)), z, rg(.5, 1.6) * (i % 9 ? 1 : 1.7)]) } const h = new T.IcosahedronGeometry(.032, 0).scale(1.3, .75, 1); h.deleteAttribute('uv'); h.setAttribute('color', new T.Float32BufferAttribute(new Float32Array(h.attributes.position.count * 3).fill(1), 3)); return rai(h, l, ['#7d654a', '#8f7657', '#6b553d', '#9c8463']) }

// ----- hang trên sườn bờ. Nhóm đặt ở chân mặt nghiêng: +z hướng ra khỏi sườn
const gHang = (() => { const g = new T.CircleGeometry(1, 20), p = g.attributes.position, C = []; for (let i = 0; i < p.count; i++) { const r = Math.hypot(p.getX(i), p.getY(i)), v = r > .9 ? .035 : .004; C.push(v, v * .72, v * .5) } g.setAttribute('color', new T.Float32BufferAttribute(C, 3)); g.deleteAttribute('uv'); return g })()
const mHang = new T.MeshBasicMaterial({ vertexColors: true })
export const datSuon = (g, x, y) => { g.position.copy(trenSuon(x, y)); g.rotation.set(-PI / 2 + NGH, 0, 0); return g }
const mieng = (g, r, moi) => { const m = new T.Mesh(gHang, mHang); m.scale.set(r, r * .86, 1); m.position.z = .035; g.add(m); g.add(dungKhoi(k => { for (let i = 0; i < 15; i++) { const a = i / 15 * 6.283; k.o(r * 1.1 * Math.cos(a), r * .95 * Math.sin(a), .02, rg(.018, .036), moi ? lay(['#6a4a30', '#7a583a', '#5a3e28']) : lay(['#8f7a5a', '#a08a66', '#87734f']), [1.2, 1.2, .8], 5) } })) }
// hang đang ở: đất mới đùn thành đống ẩm, viên đất vê tròn, dấu chân, cọng lúa tha dở
export const hangMoi = () => {
  const g = new T.Group(), h = new T.Group(); datSuon(h, 0, .19); mieng(h, .115, 1); g.add(h)
  g.add(dungKhoi(k => {
    for (let i = 0; i < 46; i++) { const a = rg(-1.3, 1.3), d = rg(0, .42) * (1 - Math.abs(a) * .2); k.o(d * Math.sin(a) * 1.25, .035 + .1 * kep(1 - d / .42) * rn(), 1.17 + d * Math.cos(a), rg(.022, .055), lay(['#5c3f29', '#6b4a31', '#78573a', '#4f3623']), [1.2, .8, 1.1], 5) }
    for (let i = 0; i < 26; i++) { const t = i / 26, x = .16 * Math.sin(t * 5) + (i % 2 ? .035 : -.035), z = 1.62 + t * 1.5; for (const e of [-.011, 0, .011]) k.o(x + e, .049, z - Math.abs(e) * .5, .008, '#4a3524', [.8, .25, 1.9], 4) }
    for (let i = 0; i < 7; i++) { const a = rg(0, 6), x = rg(-.3, .3), z = rg(1.3, 1.7); k.ong([x, .07, z], [x + .13 * Math.cos(a), .075, z + .13 * Math.sin(a)], .004, .003, '#d9bc6a', 4); k.o(x + .13 * Math.cos(a), .075, z + .13 * Math.sin(a), .012, '#e3c667', [1.8, .7, .8], 5) }
  }))
  return kc(g)
}
// hang bỏ: đất bạc màu, cỏ mọc ngang miệng, mạng nhện
export const hangCu = kieu => {
  const g = new T.Group(), h = new T.Group(); datSuon(h, 0, .2); mieng(h, .1, 0); g.add(h)
  if (kieu === 0) { const p = []; for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283; p.push(0, 0, 0, .125 * Math.cos(a), .108 * Math.sin(a), 0) } for (const r of [.3, .55, .8]) for (let i = 0; i < 18; i++) { const f = j => [.115 * r * Math.cos(j / 18 * 6.283), .1 * r * Math.sin(j / 18 * 6.283), 0]; p.push(...f(i), ...f(i + 1)) } const q = new T.BufferGeometry(); q.setAttribute('position', new T.Float32BufferAttribute(p, 3)); const m = new T.LineSegments(q, new T.LineBasicMaterial({ color: 0xf2f2ea, transparent: true, opacity: .75 })); m.position.z = .055; h.add(m) }
  g.add(dungKhoi(k => { if (kieu === 1) for (let i = 0; i < 13; i++) { const x = rg(-.13, .13), z = 1.0 + rg(-.02, .1); k.day([[x, .1, z], [x + rg(-.03, .03), .22, z + .03], [x + rg(-.09, .09), rg(.3, .4), z + rg(.06, .14)]], .0045, lay(['#8a9650', '#a39a5a', '#74843f']), 4, 3) } else for (let i = 0; i < 12; i++) k.o(rg(-.2, .2), rg(.05, .1), rg(1.12, 1.35), rg(.03, .05), lay(['#8a6a3a', '#a5854a', '#6f5a34']), [1.4, .12, .8], 5, [rg(-.4, .4), rg(0, 3), rg(-.3, .3)]); for (let i = 0; i < 9; i++) k.o(rg(-.24, .24), .03, rg(1.16, 1.4), rg(.02, .04), '#a59270', [1.3, .6, 1], 5) }))
  return kc(g)
}
// ngách phụ nhỏ
export const ngach = () => { const h = new T.Group(); mieng(h, .068, 1); return kc(h) }

// ----- nùi rơm, đống rơm
const soi = (k, n, r, dai, m = ['#d9bd6e', '#c9a956', '#e6cf8a', '#b8954a']) => { for (let i = 0; i < n; i++) { const a = rg(0, 6.283), b = rg(-1.2, 1.2), x = r * Math.cos(a) * Math.cos(b), y = r * Math.sin(b), z = r * Math.sin(a) * Math.cos(b), c = rg(0, 6.283); k.ong([x, y, z], [x + dai * Math.cos(c), y + rg(-.3, .3) * dai, z + dai * Math.sin(c)], .0035, .002, lay(m), 3) } }
export const nuiRom = () => kc(dungKhoi(k => { k.o(0, 0, 0, .085, (x, y, z) => Math.sin(x * 140 + y * 90) + Math.sin(z * 120) > .2 ? '#d9bd6e' : '#b8954a', [1.1, .9, 1], 9); soi(k, 34, .075, .1) }))
export const dongRom = () => kc(dungKhoi(k => { k.o(0, .18, 0, .62, (x, y, z) => Math.sin(x * 34 + y * 50) + Math.sin(z * 38 + x * 9) > .1 ? '#d8bd70' : '#bb9a50', [1.25, .62, 1], 18); for (let i = 0; i < 90; i++) { const a = rg(0, 6.283), h = rg(0, 1.2), x = .74 * Math.cos(a) * Math.cos(h), z = .6 * Math.sin(a) * Math.cos(h), y = .18 + .37 * Math.sin(h), c = a + rg(-1, 1); k.ong([x, y, z], [x + .22 * Math.cos(c), Math.max(.03, y + rg(-.12, .05)), z + .22 * Math.sin(c)], .005, .003, lay(['#e2c97e', '#cbab58', '#d9bd6e']), 3) } }))
// bó rơm un khói: đầu cháy âm ỉ
export const buiRom = () => kc(dungKhoi(k => { for (let i = 0; i < 46; i++) { const a = rg(0, 6.283), r = .05 * Math.sqrt(rn()), x = r * Math.cos(a), y = r * Math.sin(a); k.ong([x, y, 0], [x * 2.1, y * 2.1, rg(.26, .4)], .005, .004, lay(['#d9bd6e', '#c9a956', '#e6cf8a']), 3) } k.vong(.056, .009, 0, 0, .12, '#a8843f', [0, 0, 0], 12); k.o(0, 0, -.005, .058, '#2a2320', [1, 1, .5], 9); for (let i = 0; i < 8; i++) k.o(rg(-.04, .04), rg(-.04, .04), -.03, .012, lay(['#ff7a2a', '#d8481a', '#3a2a22']), [1, 1, .6], 5) }))
// quạt nan
export const quatNan = () => { const g = new T.Group(); g.add(dungKhoi(k => { k.ong([0, -.17, 0], [0, .06, 0], .011, .009, '#a87f40', 7); const n = 15; for (let i = 0; i < n; i++) { const a = -1.25 + i / (n - 1) * 2.5; k.ong([0, .03, .002], [.2 * Math.sin(a), .03 + .22 * Math.cos(a), .002], .006, .008, i % 2 ? '#d8b875' : '#c49f58', 4) } for (const r of [.1, .15, .2]) k.day(Array.from({ length: 9 }, (_, i) => { const a = -1.25 + i / 8 * 2.5; return [r * Math.sin(a), .03 + r * 1.1 * Math.cos(a), .004] }), .004, '#e6cd92', 14, 4) })); return kc(g) }
// giỏ tre úp có cán dài: nan thưa, nhìn thấy con chuột bên trong. Điểm nắm cách miệng giỏ l mét: canGio(l)
export const canGio = l => V(0, .43 + .6 * l, .8 * l)
export const gioTre = () => { const R = t => .27 - .13 * t ** 1.5, Y = t => t * .44; return kc(dungKhoi(k => { const n = 22; for (let i = 0; i < n; i++) { const a = i / n * 6.283; k.day([0, .25, .5, .75, 1].map(t => [R(t) * Math.cos(a), Y(t), R(t) * Math.sin(a)]), .0062, i % 2 ? '#c9a45a' : '#b48c44', 5, 4) } for (const t of [.02, .2, .38, .56, .74, .9]) k.vong(R(t) + .003, .006, 0, Y(t), 0, t < .1 ? '#8f6a30' : '#d8b872', [PI / 2, 0, 0], 26); k.vong(.145, .016, 0, .445, 0, '#8f6a30', [PI / 2, 0, 0], 20); k.vong(.27, .013, 0, .01, 0, '#8f6a30', [PI / 2, 0, 0], 28); k.ong([0, .4, -.02], canGio(1.25).toArray(), .017, .014, '#b8924e', 8); for (let i = 0; i < 5; i++) k.o(...canGio(.12 + i * .26).toArray(), .019, '#93702f', [1, .8, 1], 7); for (const x of [-.14, .14]) k.ong([x, .445, 0], canGio(.16).toArray(), .006, .006, '#8f6a30', 5) }, mMin)) }
// xô nhựa, và lồng tre đựng chuột
export const xoNuoc = () => { const g = new T.Group(); g.add(dungKhoi(k => { k.tien([[0, .01], [.1, .01], [.135, .25], [.143, .255], [.128, .25], [.095, .03], [0, .03]], 0, 0, 0, '#c8372f', 18); k.vong(.14, .007, 0, .25, 0, '#a82a24', [PI / 2, 0, 0], 20); k.day([[-.14, .25, 0], [-.1, .37, 0], [0, .42, 0], [.1, .37, 0], [.14, .25, 0]], .005, '#8f9599', 12, 5) })); const n = g.nuoc = new T.Mesh(new T.CircleGeometry(.125, 18).rotateX(-PI / 2), new T.MeshStandardMaterial({ color: 0x8c8a70, roughness: .15 })); n.position.y = .21; g.add(n); return kc(g) }
export const longTre = () => kc(dungKhoi(k => { k.hop(.62, .03, .4, 0, .03, 0, '#a8843f'); for (let i = 0; i < 9; i++) k.hop(.62, .012, .028, 0, .365, -.186 + i * .0465, i % 2 ? '#c9a45a' : '#b48c44'); for (const x of [-.25, 0, .25]) k.hop(.03, .012, .4, x, .377, 0, '#9a7638'); for (let i = 0; i <= 12; i++) for (const z of [-.19, .19]) k.ong([-.3 + i * .05, .03, z], [-.3 + i * .05, .36, z], .006, .006, i % 2 ? '#c9a45a' : '#b48c44', 4); for (let i = 1; i < 8; i++) for (const x of [-.3, .3]) k.ong([x, .03, -.19 + i * .0475], [x, .36, -.19 + i * .0475], .006, .006, '#c9a45a', 4); k.day([[-.1, .37, 0], [-.06, .46, 0], [.06, .46, 0], [.1, .37, 0]], .009, '#8f6a30', 8, 5) }))

// ===== chuột đồng: lưng nâu xám, bụng nhạt, đuôi dài; chạy kiểu phóng, hai chân trước rồi hai chân sau =====
let GC = null
const khuonChuot = () => {
  if (GC) return GC
  const mau = (x, y) => y < -.012 ? '#cbb89a' : y > .02 ? '#5f4a34' : '#7d6448', K = f => { const k = new Khoi(); f(k); return k.gop() }
  GC = {
    than: K(k => { k.o(0, .004, -.03, .046, mau, [.92, .95, 1.6], 12); k.o(0, 0, .035, .037, mau, [.9, .92, 1.5], 11); for (const s of [-1, 1]) k.o(s * .026, -.012, -.055, .028, '#745c42', [.6, 1, 1.35], 8) }),
    dau: K(k => { k.o(0, .004, .018, .028, mau, [.88, .88, 1.35], 11); k.ong([0, -.002, .034], [0, -.007, .068], .018, .007, '#8a7052', 9); k.o(0, -.005, .069, .006, '#c98a80', [1, .9, 1], 7); for (const s of [-1, 1]) { k.o(s * .02, .026, 0, .0155, '#a98a78', [.9, 1.05, .3], 9, [0, s * .5, 0]); k.o(s * .0165, .012, .037, .0052, '#0d0a08', [1, 1, 1], 7); k.o(s * .0185, .0145, .04, .0014, '#ffffff', [1, 1, 1], 4); for (let i = 0; i < 4; i++) k.ong([s * .008, -.004, .06], [s * .045, .008 - i * .008, .062 - i * .005], .0006, .0003, '#d8cbb4', 3) } }),
    duoi: K(k => { const n = 9; for (let i = 0; i < n; i++) { const f = t => [.028 * Math.sin(t * 2.6) * t, -.014 - .012 * t + .03 * t * t, -t * .19], a = i / n, b = (i + 1) / n; k.ong(f(a), f(b), .0078 * (1 - a * .82), .0078 * (1 - b * .82), i % 2 ? '#7d6a58' : '#6b5a4a', 6) } }),
    chan: K(k => { k.ong([0, 0, 0], [0, -.024, .006], .0085, .0055, '#6e573f', 6); k.o(0, -.028, .012, .0062, '#c9a08c', [.9, .55, 2], 6) })
  }
  for (const i in GC) GC[i].userData.chung = true
  return GC
}
export const taoChuot = () => {
  const G = khuonChuot(), g = new T.Group(), th = nhom(g, 0, .046, 0), M = (h, cha) => { const m = new T.Mesh(h, mMin); m.castShadow = true; cha.add(m); return m }
  M(G.than, th); const dau = nhom(th, 0, .008, .078), duoi = nhom(th, 0, 0, -.095); M(G.dau, dau); M(G.duoi, duoi)
  const ch = [[-.022, -.014, .052], [.022, -.014, .052], [-.027, -.014, -.055], [.027, -.014, -.055]].map(p => { const c = nhom(th, ...p); M(G.chan, c); return c })
  g.f = 0; g.scale.setScalar(1.35)
  // v: mét mỗi giây; đứng thì đánh hơi, chạy thì phóng
  g.buoc = (dt, v, t) => {
    if (v > .05) { g.f += dt * (9 + v * 5.5); const f = g.f, s = Math.sin(f); th.position.y = .05 + .02 * Math.max(0, s) * Math.min(1, v); th.rotation.x = .2 * Math.cos(f); dau.rotation.set(-.16 * Math.cos(f), .06 * Math.sin(t * 5), 0); ch.forEach((c, i) => { c.rotation.x = (i < 2 ? 1 : -1) * 1.05 * Math.sin(f + (i % 2) * .5 + (i < 2 ? 0 : .5)) }); duoi.rotation.set(.28 + .1 * s, .22 * Math.sin(f * .5), 0) }
    else { th.position.y = .046 + .002 * Math.sin(t * 9); th.rotation.x = -.05; dau.rotation.set(-.18 + .09 * Math.sin(t * 17) * (Math.sin(t * 2.1) > 0 ? 1 : .2), .5 * Math.sin(t * 2.7), 0); ch.forEach(c => { c.rotation.x = 0 }); duoi.rotation.set(.1, .3 * Math.sin(t * 1.6), 0) }
  }
  return kc(g)
}

// ===== chó vàng: chân rời khớp, đuôi, đầu cúi đánh hơi =====
export const taoCho = () => {
  const v = '#a67c49', v2 = '#d3b388', v3 = '#7d5a33', g = new T.Group(), th = nhom(g, 0, .4, 0), mau = (x, y) => y < -.05 ? v2 : y > .07 ? v3 : v
  th.add(dungKhoi(k => { k.o(0, .01, .13, .125, mau, [.84, 1.02, 1.25], 14); k.o(0, .025, -.05, .108, mau, [.8, .92, 1.6], 14); k.o(0, .02, -.2, .108, mau, [.84, .98, 1.05], 12); k.o(0, .06, .22, .09, mau, [.85, 1, 1], 11) }))
  const co = nhom(th, 0, .06, .22); co.add(dungKhoi(k => { k.ong([0, -.02, -.02], [0, .13, .11], .088, .06, v, 12); k.o(0, .13, .11, .062, v, [1, 1, 1], 11); k.vong(.08, .008, 0, .055, .045, '#b3242a', [.72, 0, 0], 16) }))
  const dau = nhom(co, 0, .13, .11); dau.add(dungKhoi(k => { k.o(0, .02, .02, .078, v, [.92, .92, 1.05], 14); k.ong([0, .0, .06], [0, -.022, .17], .046, .03, v2, 10); k.o(0, -.018, .172, .03, v2, [1, .85, .8], 9); k.o(0, -.004, .197, .0135, '#17110e', [1.15, .85, .8], 8); for (const s of [-1, 1]) { k.o(s * .036, .038, .078, .0095, '#120d0a', [1, 1, .7], 7); k.o(s * .038, .041, .085, .0026, '#fff', [1, 1, 1], 4); k.ong([s * .045, .07, -.005], [s * .068, .15, -.012], .034, .006, v3, 7); k.o(s * .03, -.03, .13, .012, '#3a2a22', [.4, .3, 1.8], 5) } }))
  const luoi = new T.Mesh(new Khoi().o(0, -.052, .155, .016, '#e08a8a', [.9, .35, 1.7], 7).gop(), mMin); dau.add(luoi)
  const duoi = nhom(th, 0, .07, -.29); duoi.add(dungKhoi(k => { k.day([[0, 0, 0], [0, .09, -.07], [0, .19, -.06], [0, .24, .02]], .026, v, 9, 7); k.o(0, .245, .03, .028, v2, [1, 1, 1], 7) }))
  const ch = [[-.06, -.03, .16], [.06, -.03, .16], [-.06, -.02, -.21], [.06, -.02, -.21]].map((p, i) => { const a = nhom(th, ...p), b = nhom(a, 0, -.17, i < 2 ? 0 : .02), s = i > 1; a.add(dungKhoi(k => k.ong([0, .03, 0], [0, -.17, s ? .02 : 0], s ? .06 : .043, .026, v, 8))); b.add(dungKhoi(k => { k.ong([0, .005, 0], [0, -.165, s ? -.015 : 0], .025, .018, v2, 7); k.o(0, -.182, .014, .025, v2, [1, .6, 1.5], 8) })); a.b = b; return a })
  g.f = 0; g.hit = 0; g.vay = 1; g.ngoi = 0; let H = 0, N = 0
  g.buoc = (dt, v, t) => {
    H += (g.hit - H) * Math.min(1, dt * 5); N += (g.ngoi - N) * Math.min(1, dt * 4); if (v > .03) g.f += dt * (5 + v * 3.2)
    const a = Math.min(1, v * .8), f = g.f; ch.forEach((c, i) => { const p = f + [0, PI, PI, 0][i] + (v > 2 ? (i < 2 ? .6 : -.6) : 0); c.rotation.x = -.62 * a * Math.sin(p) - (i > 1 ? 1.15 * N : -.42 * N) ; c.b.rotation.x = .75 * a * Math.max(0, Math.cos(p)) + (i > 1 ? 1.5 * N : -.05 * N) })
    th.position.y = .4 - .085 * N + .018 * a * Math.abs(Math.sin(f)) - .05 * H; th.rotation.x = -.42 * N + .12 * H + (v > 2 ? .07 * Math.sin(f) : 0)
    co.rotation.set(1.25 * H + .1 * N, .12 * Math.sin(t * 1.1), 0); dau.rotation.set(-.15 * H + .3 * N + .07 * Math.sin(t * (H > .5 ? 13 : 2)) * (H > .5 ? 1 : .5), .22 * Math.sin(t * (H > .5 ? 2.3 : .9)), 0)
    duoi.rotation.set(-.2, 0, .55 * Math.sin(t * (6 + 7 * g.vay)) * g.vay); luoi.visible = H < .4
  }
  return kc(g)
}
// xiên thịt nướng: miếng vuông vàng dần theo muc 0..1 từng mặt; không giống con vật nào
export const xienNuong = () => {
  const g = new T.Group(), M = [0, 1].map(() => new T.MeshStandardMaterial({ roughness: .45, color: 0xd9a27c })); g.add(dungKhoi(k => { k.ong([0, 0, -.42], [0, 0, .26], .0075, .006, '#c9a45a', 6); k.ong([.012, 0, -.36], [.012, 0, .25], .004, .004, '#b48c44', 5) }))
  const h = [0, 1].map(m => { const p = []; for (let i = 0; i < 5; i++) { const q = new T.SphereGeometry(.036, 10, 7, 0, 6.283, m ? PI / 2 : 0, PI / 2).scale(1.25, .62, .82).rotateY(i * .5 - 1).translate((i % 2 ? .006 : -.006), 0, -.12 + i * .078); p.push(q) } return D.mergeGeometries(p) })
  h.forEach((q, m) => { const o = new T.Mesh(q, M[m]); o.castShadow = true; g.add(o) }); g.add(dungKhoi(k => { for (let i = 0; i < 4; i++) k.o(0, .001, -.081 + i * .078, .016, i % 2 ? '#5f7a34' : '#7a8f3e', [1.7, .35, .5], 6) }))
  const A = new T.Color('#d9a27c'), B = new T.Color('#c9782e'), E = new T.Color('#2e1c12'), c = new T.Color()
  g.to = (m, v) => { c.copy(A).lerp(B, kep(v)); if (v > 1.15) c.lerp(E, kep((v - 1.15) * 1.6)); M[m].color.copy(c); M[m].roughness = .5 - .22 * kep(v) }
  return kc(g)
}
void mBong
