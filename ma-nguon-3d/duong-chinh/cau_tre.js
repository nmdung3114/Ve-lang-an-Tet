// Cầu tre từ bờ bắc ao vuông ra đảo: cọc chéo chữ X, mặt cầu ghép cây tre, tay vịn hai bên, rung nhẹ theo bước chân
import * as D from './main.js'
import { q, CAU } from './cuoi_lang_so.js'
import { NEN } from './dang_ky.js'
const { T, PI, V, limb, sc } = D, DT = typeof matchMedia !== 'undefined' && (matchMedia('(pointer:coarse)').matches || /[?&]dt\b/.test(location.search))
let hat = 71
const rn = () => (hat = (hat * 16807) % 2147483647) / 2147483647, lay = a => a[rn() * a.length | 0]
export const RONG = .95, DAI = CAU.b1 - CAU.b0 // nửa bề rộng mặt cầu; chiều dài
const [x0, z0] = q(CAU.a, CAU.b0), [x1, z1] = q(CAU.a, CAU.b1), ux = (x1 - x0) / DAI, uz = (z1 - z0) / DAI
// hai đầu cầu loe ra cho dễ bước vào
const loe = u => .5 * Math.max(0, 1 - Math.min(u + .4, DAI + .4 - u) / 1.5), rong = u => RONG + loe(u)
// độ vồng của mặt cầu tại u mét tính từ bờ
export const vong = u => .05 + .62 * Math.sin(PI * Math.max(0, Math.min(1, u / DAI)))
const so = { gio: { value: 0 }, cho: { value: -9 }, manh: { value: 0 } }
// độ nhún tại u: võng xuống dưới chân người, cộng nhịp rung
const nhun = u => { const w = Math.sin(PI * Math.max(0, Math.min(1, u / DAI))), g = Math.exp(-((u - so.cho.value) ** 2) / 14); return w * so.manh.value * (-.035 * g + .022 * Math.sin(so.gio.value * 8.5 - u * .7)) }
// (x,z) ra [dọc cầu, lệch ngang]
export const theoCau = (x, z) => [(x - x0) * ux + (z - z0) * uz, (x - x0) * uz - (z - z0) * ux]
{
  const TRE = ['#cfae62', '#c09c50', '#d9bd78', '#b8944c'], g = D.mergeGeometries(D.mau1(() => {
    // khung dựng: x ngang cầu, z dọc cầu
    const cay = (a, b, r1, r2, c, n = 6) => { limb('tron', a, b, r1, r2, c, n); const l = a.distanceTo(b), m = Math.floor(l / 1.1), v = b.clone().sub(a).normalize().multiplyScalar(.02); if (!DT) for (let i = 1; i < m; i++) { const p = a.clone().lerp(b, i / m), r = (r1 + (r2 - r1) * i / m) * 1.14; limb('tron', p.clone().sub(v), p.clone().add(v), r, r, '#94773a', n) } }
    // mặt cầu: thân tre xếp ngang trên ba cây đà dọc
    for (let u = -.35; u < DAI + .35; u += DT ? .17 : .13) { const y = vong(u) - .05, k = (rn() - .5) * .1; limb('tron', V(-rong(u) - .06 + k, y, u), V(rong(u) + .06 + k, y + (rn() - .5) * .012, u + (rn() - .5) * .03), .06, .055, lay(TRE), 6) }
    const N = 10, M = DAI / N
    for (let i = 0; i < N; i++) {
      const a = i * M, b = a + M
      for (const x of [-.6, 0, .6]) cay(V(x, vong(a) - .15, a - .15), V(x, vong(b) - .15, b + .15), .06, .05, '#b08c45')
      for (const s of [-1, 1]) { for (const [h, r1, r2, c] of [[.92, .042, .036, '#cfae62'], [.48, .032, .028, '#b8944c']]) for (const [e, f] of i === 0 ? [[-.4, 1.1], [1.1, b]] : i === N - 1 ? [[a, DAI - 1.1], [DAI - 1.1, DAI + .4]] : [[a, b]]) cay(V(s * rong(e), vong(e) + h, e - .1), V(s * rong(f), vong(f) + h, f + .1), r1, r2, c) }
    }
    for (let i = 0; i <= N; i++) {
      const u = i * M, y = vong(u), day = i === 0 || i === N ? -.5 : D.WY - 1.1
      // cọc chéo chữ X cắm xuống bùn, bắt chéo ngay dưới mặt cầu rồi vươn lên đỡ tay vịn
      for (const s of [-1, 1]) {
        if (i > 0 && i < N) cay(V(-s * (RONG + .75), day, u + s * .06), V(s * (RONG + .1), y - .02, u + s * .06), .062, .05, '#b8944c')
        { const e = i === 0 ? -.4 : i === N ? DAI + .4 : u, x = s * (rong(e) + .03); cay(V(x, i > 0 && i < N ? y - .5 : day, e), V(x, y + 1.02, e), .05, .042, '#c4a255'); if (i === 0 || i === N) { const g = i ? DAI - 1.1 : 1.1; cay(V(s * (RONG + .03), -1.6, g), V(s * (RONG + .03), vong(g) + 1.02, g), .05, .042, '#c4a255') } }
      }
      cay(V(-RONG - .2, y - .2, u + .1), V(RONG + .2, y - .2, u + .1), .052, .048, '#a8843f')
      for (const s of [-1, 1]) for (const h of [.92, .48]) D.add('tron', new T.TorusGeometry(.06, .016, 4, 7).rotateX(PI / 2).translate(s * (rong(i ? i === N ? DAI + .4 : u : -.4) + .01), y + h, i ? i === N ? DAI + .4 : u : -.4), '#6d5428')
    }
  }))
  const vl = new T.MeshStandardMaterial({ vertexColors: true, roughness: .85, side: 2 })
  vl.onBeforeCompile = s => { Object.assign(s.uniforms, so); s.vertexShader = 'uniform float gio,cho,manh;\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
 {float u=position.z,m=sin(3.14159*clamp(u/${DAI.toFixed(2)},0.,1.))*smoothstep(-1.6,-.2,position.y)*manh;transformed.y+=m*(-.035*exp(-(u-cho)*(u-cho)/14.)+.022*sin(gio*8.5-u*.7));transformed.x+=m*.012*sin(gio*5.1+u*.4);}`) }
  // trục x của khung là bên phải khi đi ra đảo
  const m = new T.Mesh(g, vl); m.matrixAutoUpdate = false; m.matrix.makeBasis(V(uz, 0, -ux), V(0, 1, 0), V(ux, 0, uz)).setPosition(x0, 0, z0); m.castShadow = m.receiveShadow = true; sc.add(m)
}
NEN.push({ x0: Math.min(x0, x1) - 2, x1: Math.max(x0, x1) + 2, z0: Math.min(z0, z1) - 2, z1: Math.max(z0, z1) + 2,
  cao(x, z) { const [u, l] = theoCau(x, z); return u < -.4 || u > DAI + .4 || Math.abs(l) > rong(u) + .12 ? null : vong(u) + nhun(u) } })
// mỗi khung: có người trên cầu thì cầu rung theo, hết người thì lặng dần
let t0 = 0, xT = 0, zT = 0
export const rung = p => {
  const t = performance.now() / 1000, dt = Math.min(.1, t - t0); if (dt < .001) return
  t0 = t; so.gio.value = t % 1000
  const [u, l] = theoCau(p.x, p.z), tren = Math.abs(l) < RONG + .2 && u > 0 && u < DAI, v = Math.hypot(p.x - xT, p.z - zT) / dt; xT = p.x; zT = p.z
  so.manh.value += ((tren ? .35 + .65 * Math.min(1, v / 2) : 0) - so.manh.value) * Math.min(1, dt * 3); if (tren) so.cho.value = u
}
NEN.find(n => n.cao(x0 + ux * 3, z0 + uz * 3) !== null).loai = 'tre' // tiếng bước trên tre
