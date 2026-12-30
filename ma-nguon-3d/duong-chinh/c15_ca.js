// Cá dựng bằng mã: chép đỏ, chép, diếc, rô, trê, quả. Đầu quay về +z, bơi bằng cách uốn thân trong shader.
import * as D from './main.js'
import { Khoi } from './c3_chung.js'
const { T, PI, V, tex } = D
// vảy: vân sáng tối nhân lên màu thân
let vay = null
const vanVay = () => vay || (vay = (() => {
  const t = tex(256, 128, (c, w, h) => {
    c.fillStyle = '#e9e9e9'; c.fillRect(0, 0, w, h)
    for (let j = 0; j < 9; j++) for (let i = -1; i < 17; i++) { const x = i * 16 + (j % 2) * 8, y = j * 16, g = c.createRadialGradient(x + 8, y, 1, x + 8, y, 12); g.addColorStop(0, '#fff'); g.addColorStop(.7, '#e2e2e2'); g.addColorStop(1, '#8b8b8b'); c.fillStyle = g; c.beginPath(); c.ellipse(x + 8, y, 9, 10, 0, 0, 7); c.fill() }
  }); t.wrapS = t.wrapT = T.RepeatWrapping; return t
})())
const muot = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t) }
const noi = (P, u) => { let i = 0; while (i < P.length - 2 && u > P[i + 1][0]) i++; const [a, x] = P[i], [b, y] = P[i + 1], t = Math.max(0, Math.min(1, (u - a) / (b - a))); return x + (y - x) * t * t * (3 - 2 * t) }
// mỗi loài: dài (m), cao/rộng theo thân (u=0 mõm, 1 gốc đuôi), màu lưng, sườn, bụng, vây
export const LOAI = {
  do: { ten: 'cá chép đỏ', dai: .2, cao: [[0, .05], [.12, .17], [.38, .27], [.7, .19], [1, .085]], rong: .56, lung: '#d8391a', suon: '#f0642a', bung: '#ffc489', vayM: '#f4793a', vayS: 1 },
  chep: { ten: 'cá chép', dai: .36, cao: [[0, .05], [.12, .17], [.38, .28], [.7, .19], [1, .085]], rong: .54, lung: '#5a5230', suon: '#b08c46', bung: '#e9d7a2', vayM: '#b8683a', vayS: 1, rau: .05 },
  diec: { ten: 'cá diếc', dai: .19, cao: [[0, .05], [.13, .2], [.4, .35], [.72, .22], [1, .09]], rong: .42, lung: '#59614e', suon: '#b9bba4', bung: '#eeeadb', vayM: '#8f8c74', vayS: 1 },
  ro: { ten: 'cá rô', dai: .17, cao: [[0, .07], [.14, .2], [.4, .29], [.75, .23], [1, .12]], rong: .55, lung: '#3f4626', suon: '#7c7a3c', bung: '#cdb36a', vayM: '#5f5a30', vayS: 1, gai: 1, van: 1 },
  tre: { ten: 'cá trê', dai: .32, cao: [[0, .06], [.1, .13], [.3, .16], [.7, .13], [1, .06]], rong: .95, lung: '#2f2b22', suon: '#5a5138', bung: '#d8cfae', vayM: '#4a4430', vayS: 0, rau: .16, dai2: 1, det: 1 },
  qua: { ten: 'cá quả', dai: .42, cao: [[0, .05], [.12, .12], [.4, .16], [.75, .135], [1, .075]], rong: .85, lung: '#2c2f22', suon: '#5f6142', bung: '#ddd6bd', vayM: '#4c4d36', vayS: 1, dai2: 1, van: 2 },
}
const KHUON = {}
// hình của một loài, dài 1 đơn vị từ mõm tới gốc đuôi; dùng lại cho mọi con
const khuon = m => {
  if (KHUON[m]) return KHUON[m]
  const L = LOAI[m], A = new T.Color(L.lung), B = new T.Color(L.suon), C = new T.Color(L.bung), N = 26, R = 18, P = [], U = [], M = [], X = [], c = new T.Color()
  for (let i = 0; i <= N; i++) {
    const u = i / N, h = noi(L.cao, u) / 2 * Math.min(1, Math.pow(u * 14 + .02, .5)), w = h * L.rong * (L.det && u < .3 ? 1.25 : 1), z = .5 - u
    for (let j = 0; j <= R; j++) {
      const a = j / R * 2 * PI, y = Math.sin(a), x = Math.cos(a), t = (y + 1) / 2
      P.push(x * w, y * h + (L.det ? -.01 : .012) * (1 - u), z); U.push(u * (L.vayS ? 2.1 : .02), a / PI * 1.6)
      c.copy(C).lerp(B, muot(.12, .42, t)).lerp(A, muot(.62, .92, t))
      if (L.van === 1) c.multiplyScalar(1 - .22 * muot(.2, .8, Math.sin(u * 46)) * muot(.3, .6, t))
      if (L.van === 2) c.multiplyScalar(1 - .5 * muot(.1, .5, Math.sin(u * 34 + Math.sin(t * 9) * 1.4)) * muot(.25, .5, t) * (1 - .5 * muot(.8, 1, t)))
      if (u < .22) c.multiplyScalar(.93); if (u > .2 && u < .235) c.multiplyScalar(.7) // nắp mang
      M.push(c.r, c.g, c.b)
    }
  }
  for (let i = 0; i < N; i++) for (let j = 0; j < R; j++) { const a = i * (R + 1) + j, b = a + R + 1; X.push(a, a + 1, b, a + 1, b + 1, b) }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); g.setAttribute('color', new T.Float32BufferAttribute(M, 3)); g.setIndex(X); g.computeVertexNormals()
  // vây, đuôi, mắt, râu: khối nhỏ gom riêng
  const k = new Khoi(), vm = L.vayM, toi = new T.Color(vm).multiplyScalar(.62)
  const vayDung = (ds, day = .006) => { const s = new T.Shape(ds.map(p => new T.Vector2(p[0], p[1]))); k.them(new T.ExtrudeGeometry(s, { depth: day, bevelEnabled: false, curveSegments: 3 }).translate(0, 0, -day / 2).rotateY(-PI / 2), (x, y, z) => new T.Color(vm).lerp(toi, .5 + .5 * Math.sin(z * 150 + y * 60))) }
  const cao = u => noi(L.cao, u) / 2, y1 = u => cao(u) * .94 + .012 * (1 - u), y0 = u => -cao(u) * .9
  // shape vẽ theo (z, y)
  const O = L.dai2 ? .13 : .2
  if (m === 'tre' || m === 'qua') { vayDung([[.5 - .36, y1(.36)], [.5 - .4, y1(.4) + .055], [.5 - .9, y1(.9) + .05], [.5 - .97, y1(.97)]]); vayDung([[.5 - .56, y0(.56)], [.5 - .6, y0(.6) - .045], [.5 - .9, y0(.9) - .04], [.5 - .96, y0(.96)]]); vayDung([[-.48, -.03], [-.48, .03], [-.58, .085], [-.68, .07], [-.71, 0], [-.68, -.07], [-.58, -.085]]) }
  else {
    if (L.gai) { const d = [[.5 - .3, y1(.3)]]; for (let i = 0; i < 8; i++) { const u = .33 + i * .062; d.push([.5 - u, y1(u) + .075 - .003 * i], [.5 - u - .03, y1(u) + .035]) } d.push([.5 - .88, y1(.88)]); vayDung(d) } else vayDung([[.5 - .34, y1(.34)], [.5 - .4, y1(.4) + .1], [.5 - .55, y1(.55) + .05], [.5 - .78, y1(.78) + .035], [.5 - .8, y1(.8)]])
    vayDung([[.5 - .7, y0(.7)], [.5 - .76, y0(.76) - .075], [.5 - .86, y0(.86) - .03], [.5 - .88, y0(.88)]])
    vayDung([[-.47, -.03], [-.47, .03], [-.6, O * .72], [-.76, O], [-.69, .02], [-.67, 0], [-.69, -.02], [-.76, -O], [-.6, -O * .72]])
  }
  // vây ngực, vây bụng xoè hai bên
  for (const s of [-1, 1]) { const w = cao(.26) * L.rong; const q = (u, y, l, r) => { const h = new T.SphereGeometry(1, 8, 5).scale(.006, l * .42, l).rotateX(.5).rotateY(s * -.7).rotateZ(s * .5).translate(s * (w + l * .35), y, .5 - u - l * .7); k.them(h, vm); void r }; q(.27, -cao(.27) * .45, .075); q(.5, -cao(.5) * .82, .055) }
  for (const s of [-1, 1]) { const u = L.det ? .1 : .1, w = cao(u) * L.rong * (L.det ? 1.05 : .86), y = L.det ? .02 : cao(u) * .35; k.o(s * w, y, .5 - u, L.det ? .013 : .021, '#e8d9a0', [.55, 1, 1], 10); k.o(s * (w + .006), y, .5 - u + .001, L.det ? .008 : .0135, '#0d0c0a', [.5, 1, 1], 8) }
  if (L.rau) for (const s of [-1, 1]) for (const e of L.rau > .1 ? [0, 1] : [0]) k.day([[s * .025, -.01 - e * .015, .49], [s * (.06 + e * .02), -.03 - e * .03, .49 + L.rau * .3], [s * (.1 + e * .06), -.05 - e * .02, .47 + L.rau * (.3 - e * .9)]], .0045, toi, 8, 4)
  const v = k.gop(), nv = v.attributes.position.count; v.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(nv * 2), 2))
  return KHUON[m] = D.mergeGeometries([g, v])
}
// một con cá; f là cỡ so với mức thường. ca.uon: biên độ quẫy, ca.nhip: tốc độ quẫy
export const taoCa = (m, f = 1) => {
  const L = LOAI[m], pha = { value: Math.random() * 6 }, uon = { value: .03 }, mt = new T.MeshStandardMaterial({ vertexColors: true, map: vanVay(), roughness: .34, metalness: .05, side: 2 })
  mt.onBeforeCompile = s => { s.uniforms.pha = pha; s.uniforms.uon = uon; s.vertexShader = 'uniform float pha,uon;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n {float u=.5-position.z,k=u*u*1.3+.12;transformed.x+=sin(pha-u*3.6)*uon*k;}') }
  mt.customProgramCacheKey = () => 'ca15'
  const o = new T.Mesh(khuon(m), mt), g = new T.Group(); o.castShadow = true; o.scale.setScalar(L.dai * f); g.add(o)
  g.loai = m; g.dai = L.dai * f; g.than = o; g.uon = .1; g.nhip = 6
  g.buoc = dt => { pha.value += dt * g.nhip; uon.value += (g.uon - uon.value) * Math.min(1, dt * 8) }
  return g
}
