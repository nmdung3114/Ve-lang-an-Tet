// Đồ câu của chương "Câu cá ao làng": cần trúc uốn được, dây, phao, giỏ, hộp mồi, bèo và lá súng, chiếc dép
import * as D from './main.js'
import { dungKhoi, mMin, mBong } from './c3_chung.js'
const { T, PI, V } = D
// cần trúc dài L mét: ve(goc, huong, keo, luc) uốn cần từ tay cầm theo huong, ngọn bị kéo về phía keo; trả vị trí ngọn
export const taoCan = (L = 3.5, r = .012) => {
  const N = 18, g = new T.CylinderGeometry(1, 1, 1, 7, N, true).translate(0, .5, 0), P = g.attributes.position, G = new Float32Array(P.array), n = P.count, C = new Float32Array(n * 3), c = new T.Color()
  for (let i = 0; i < n; i++) { const u = G[i * 3 + 1], dot = Math.abs((u * 9) % 1 - .5) > .455; c.set(dot ? '#6d5426' : u < .06 ? '#5a4026' : '#cfae60').multiplyScalar(1 - .2 * u); C.set([c.r, c.g, c.b], i * 3) }
  g.setAttribute('color', new T.BufferAttribute(C, 3)); const m = new T.Mesh(g, mMin); m.frustumCulled = false; m.castShadow = true; m.ngon = V(0, 0, 0)
  const a = V(0, 0, 0), t = V(0, 0, 0), x = V(0, 0, 0), z = V(0, 0, 0), q = V(0, 0, 0)
  m.ve = (goc, huong, keo, luc) => {
    const diem = u => q.copy(goc).addScaledVector(huong, L * (u - .22 * luc * u * u * u)).addScaledVector(keo, L * .62 * luc * u * u * (.55 + .45 * u))
    for (let i = 0; i <= N; i++) {
      const u = i / N; a.copy(diem(u)); t.copy(diem(Math.min(1, u + .02))).sub(diem(Math.max(0, u - .02)).clone()).normalize(); if (i === N) m.ngon.copy(a)
      x.set(-t.z, 0, t.x).normalize(); z.crossVectors(x, t); const R = r * (1.05 - .82 * u)
      for (let j = 0; j < 8; j++) { const k = (N - i) * 8 + j, X = G[k * 3] * R, Z = G[k * 3 + 2] * R; P.setXYZ(k, a.x + x.x * X + z.x * Z, a.y + x.y * X + z.y * Z, a.z + x.z * X + z.z * Z) }
    }
    P.needsUpdate = true; g.computeVertexNormals(); return m.ngon
  }
  return m
}
// dây câu: nét mảnh, chùng nhiều hay ít theo do
export const taoDay = () => {
  const N = 20, P = new Float32Array(N * 3 + 3), g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(P, 3)); const m = new T.Line(g, new T.LineBasicMaterial({ color: 0xf2f4ee, transparent: true, opacity: .75 })); m.frustumCulled = false
  m.ve = (a, b, vo) => { for (let i = 0; i <= N; i++) { const u = i / N; P[i * 3] = a.x + (b.x - a.x) * u; P[i * 3 + 1] = a.y + (b.y - a.y) * u - 4 * u * (1 - u) * vo; P[i * 3 + 2] = a.z + (b.z - a.z) * u } g.attributes.position.needsUpdate = true }
  return m
}
// phao: thân trắng, chóp đỏ, vạch vàng; gốc toạ độ ở mực nước
export const phao = () => dungKhoi(q => { q.tien([[0, -.12], [.012, -.11], [.034, -.03], [.038, .01], [.03, .05], [.012, .075], [0, .076]], 0, 0, 0, (x, y) => y > .012 ? '#ff3b1e' : y > -.004 ? '#ffd23a' : '#f7f4ea', 14); q.ong([0, .07, 0], [0, .24, 0], .011, .009, '#ff5a1e', 7); q.o(0, .25, 0, .02, '#ffe14d', [1, 1, 1], 10); q.ong([0, -.2, 0], [0, -.11, 0], .004, .006, '#2a2622', 5) }, mBong, false)
// giỏ tre eo thắt, có hom miệng
export const gio = () => dungKhoi(q => {
  const f = y => .155 + .05 * Math.sin(y * 9 + .5) - (y > .24 ? (y - .24) * .7 : 0)
  for (let i = 0; i < 17; i++) { const y = .01 + i * .02; q.vong(f(y), .0085, 0, y, 0, i % 2 ? '#b98f4c' : '#a27a3c', [PI / 2, 0, 0], 26) }
  for (let i = 0; i < 20; i++) { const a = i * PI / 10, P = []; for (let j = 0; j < 7; j++) { const y = .01 + j * .055; P.push([(f(y) + .006) * Math.cos(a), y, (f(y) + .006) * Math.sin(a)]) } q.day(P, .006, '#caa25c', 8, 4) }
  q.vong(f(.34) + .006, .014, 0, .345, 0, '#8a632c', [PI / 2, 0, 0], 26); q.tien([[0, .02], [.13, .02]], 0, 0, 0, '#5a4322', 18); q.day([[.13, .33, 0], [.2, .45, .04], [.0, .5, .1], [-.2, .45, .04], [-.13, .33, 0]], .008, '#7a5a34', 16, 5)
})
// lon mồi: đất ẩm với mấy con giun
export const lonMoi = () => dungKhoi(q => { q.tien([[0, 0], [.05, 0], [.052, .005], [.052, .1], [.055, .104], [.05, .104], [.049, .07], [0, .07]], 0, 0, 0, (x, y) => y > .06 && Math.hypot(x, 0) < .04 ? '#4b3420' : '#a9b0b2', 20); for (let i = 0; i < 4; i++) q.day([[-.03 + i * .016, .073, -.02], [-.02 + i * .012, .085, .0], [.0 + i * .008, .076, .02], [.02, .08, .01 + i * .006]], .004, '#b0604e', 9, 5) })
// đám bèo tấm lẫn bèo cái, bán kính r
export const beo = (r, hat = 3) => { let h = hat * 7919; const n = () => (h = h * 16807 % 2147483647) / 2147483647; return dungKhoi(q => { for (let i = 0; i < 90 * r; i++) { const a = n() * 6.28, d = r * Math.sqrt(n()), x = d * Math.cos(a), z = d * Math.sin(a) * .8, s = .035 + .05 * n(); for (let j = 0; j < 4; j++) { const b = j * 1.57 + a; q.o(x + s * .6 * Math.cos(b), .012, z + s * .6 * Math.sin(b), s * .62, ['#5f8f3a', '#79a848', '#8fb858', '#6b9a40'][(i + j) % 4], [1, .28, .8], 6, [0, -b, .25]) } } }, mMin, false) }
// lá súng nổi, một hai bông hồng
export const sung = (r, hat = 5) => { let h = hat * 6151; const n = () => (h = h * 16807 % 2147483647) / 2147483647; return dungKhoi(q => {
  for (let i = 0; i < 26; i++) { const a = n() * 6.28, d = r * Math.sqrt(n()), s = .12 + .1 * n(), g = new T.CircleGeometry(s, 16, .25, 5.85).rotateX(-PI / 2).rotateY(n() * 6).translate(d * Math.cos(a), .012 + .006 * (i % 4), d * Math.sin(a) * .8); q.them(g, ['#3f7a3a', '#4f8d42', '#5e9a4a', '#6a5a3a'][i % 9 === 8 ? 3 : i % 3]) }
  for (const [x, z] of [[-.3, .1], [.35, -.25]]) { for (let k = 0; k < 2; k++) for (let i = 0; i < 8; i++) { const a = i * PI / 4 + k * .4, d = .055 - .02 * k; q.o(x + d * Math.cos(a), .06 + .025 * k, z + d * Math.sin(a), .035, k ? '#ffc2d8' : '#f08ab4', [.42, 1.15, .42], 7, [d * 9 * Math.sin(a), 0, -d * 9 * Math.cos(a)]) } q.o(x, .08, z, .018, '#ffd24a') } }, mMin, false) }
// chiếc dép nhựa cũ: món câu nhầm
export const dep = () => dungKhoi(q => { const h = new T.Shape(); h.moveTo(-.035, -.12); h.bezierCurveTo(-.05, -.02, -.055, .06, -.04, .11); h.bezierCurveTo(-.02, .15, .03, .15, .045, .1); h.bezierCurveTo(.055, .03, .035, -.04, .035, -.12); h.bezierCurveTo(.02, -.145, -.02, -.145, -.035, -.12); q.them(new T.ExtrudeGeometry(h, { depth: .022, bevelEnabled: false, curveSegments: 8 }), '#e2dcc0'); for (const y of [.03, .055, .08]) q.day([[-.05, y, .02], [-.03, y, .055], [.01, y, .065], [.04, y, .05], [.05, y, .02]], .008, '#d6cfae', 10, 5); q.o(.01, -.06, .024, .018, '#5a6a3c', [1.6, 1, .4], 8); q.day([[-.02, -.1, .024], [-.05, -.16, .03], [-.03, -.22, .02]], .005, '#4f6a34', 8, 4) })
