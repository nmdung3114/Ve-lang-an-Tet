// Khu đô thị sau quán Phố Mới (tuyến 7): phố ô bàn cờ, nhà dân, lô đất trống, hồ hình bầu có lối dạo, đèn, cây.
// Vị trí phố, hồ, nhà theo bản đồ và ảnh vệ tinh; kiểu mặt tiền nhà dân, cây trồng, bàn trà ven hồ là đoán. MTA, Laptop NT, bi-a C4 ở do_thi_nha.js.
import * as D from './main.js'
import { uDem, laDem } from './canh3.js'
import { mauNhaPho } from './nha_pho.js'
import { dangKy } from './khu_vuc.js'
import { datVat } from './vat_xa.js'
import { NEN, CHAN, VIEC, NOI_THEM, MOI_KHUNG } from './dang_ky.js'
import { mMin } from './c3_chung.js'
import { Gom2, Nen, Nen2, khungNha, khungUV, maTran } from './do_thi_hinh.js'
import { mKhu, mNha, layAnh, O } from './do_thi_ve.js'
import { ra, vao, PHO, NHA, HO, MTA, NT, C4, GHE, DENHO, BIEN, uKenh, VN, VM, VL, VS, UW, UV, NUA, GIUA, MEP, trongNha } from './do_thi_so.js'
import { voC4, voNT, mta, laptopNT, bidaC4, trongC4, trongNT, buocNha, XE_C4, roiXanh } from './do_thi_nha.js'
const { T, PI, V, K, add, box, M, sc, DENDUONG, SHOP, CAY, MV, LEN7, at } = D
let hat = 911; const R = () => (hat = hat * 16807 % 2147483647) / 2147483647, rr = (a, b) => a + (b - a) * R(), pick = a => a[R() * a.length | 0]
const KHO = 100, W = '#efeae0'

// ===== ô phố: đa giác vát góc, vỉa hè chạy quanh =====
const lui = (P, w) => P.map((p, i) => { // dời từng cạnh vào trong w[i] mét
  const n = P.length, a = P[(i + n - 1) % n], b = P[(i + 1) % n], duong = (p, q, d) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, x = -(q[1] - p[1]) / l, y = (q[0] - p[0]) / l; return [x, y, x * p[0] + y * p[1] + d] }, A = duong(a, p, w[(i + n - 1) % n]), B = duong(p, b, w[i]), dt = A[0] * B[1] - A[1] * B[0]
  return Math.abs(dt) < 1e-6 ? [p[0] + A[0] * w[i], p[1] + A[1] * w[i]] : [(A[2] * B[1] - A[1] * B[2]) / dt, (A[0] * B[2] - A[2] * B[0]) / dt]
})
// o: [tên, đa giác bốn góc theo chiều u rồi v, bề rộng hè bốn cạnh trên phải dưới trái, phía]
const E = MEP, w0 = UW + NUA, k = (v, d = -3.2) => uKenh(v) + d
const O_PHO = [
  ['A', [[w0, VN + NUA], [-E, VN + NUA], [-E, VM - NUA], [w0, VM - NUA]], [3, 3, 3, 3], 0],
  ['B', [[w0, -91], [-E, -91], [-E, VN - NUA], [w0, VN - NUA]], [0, 3, 3, 3], 0],
  ['I', [[w0, VM + NUA], [UV - NUA, VM + NUA], [UV - NUA, VS - NUA], [w0, VS - NUA]], [3, 3, 3, 3], 0],
  ['HO', [[UV + NUA, VM + NUA], [-E, VM + NUA], [-E, VS - NUA], [UV + NUA, VS - NUA]], [3, 3, 3, 3], 0],
  ['H', [[w0, VS + NUA], [-E, VS + NUA], [-E, 168], [w0, 168]], [3, 3, 0, 3], 0],
  ['NE', [[E, -91], [k(-91), -91], [k(VN - NUA), VN - NUA], [E, VN - NUA]], [0, 3, 3, 3], 1],
  ['C', [[E, VN + NUA], [k(VN + NUA), VN + NUA], [k(VM - NUA), VM - NUA], [E, VM - NUA]], [3, 3, 3, 3], 1],
  ['D', [[E, VM + NUA], [k(VM + NUA), VM + NUA], [k(VL - NUA), VL - NUA], [E, VL - NUA]], [3, 3, 3, 3], 1],
  ['F', [[E, VL + NUA], [k(VL + NUA), VL + NUA], [k(VS - NUA), VS - NUA], [E, VS - NUA]], [3, 3, 3, 3], 1],
  ['G', [[E, VS + NUA], [k(VS + NUA), VS + NUA], [k(168), 168], [E, 168]], [3, 3, 0, 3], 1]
].map(([ten, P, w, ben]) => {
  const Q = [], he = []
  for (let i = 0; i < 4; i++) { const a = P[(i + 3) % 4], p = P[i], b = P[(i + 1) % 4], w1 = w[(i + 3) % 4], d = (q, l) => { const s = Math.hypot(q[0] - p[0], q[1] - p[1]); return [p[0] + (q[0] - p[0]) / s * l, p[1] + (q[1] - p[1]) / s * l] }; if (w1 && w[i]) { Q.push(d(a, 2.6)); he.push(3); Q.push(d(b, 2.6)); he.push(w[i]) } else { Q.push(p); he.push(w[i]) } }
  return { ten, P: Q, he, ben, trong: lui(Q, he), goc: P }
})
// ===== mặt đường, luôn có mặt =====
K(khungUV, KHO, () => {
  const pho = (P, y, c) => { const g = new T.BufferGeometry(), [a, b, d, e] = P.map(p => [p[0], y, p[1]]); g.setAttribute('position', new T.Float32BufferAttribute([...a, ...d, ...b, ...a, ...e, ...d], 3)); add('nhua', g, c) }, hc = (u0, v0, u1, v1, y, c) => pho([[u0, v0], [u1, v0], [u1, v1], [u0, v1]], y, c)
  for (const [u0, v0, u1, v1, n] of PHO) u0 === u1 ? hc(u0 - n, v0, u0 + n, v1, .013, '#dcdcda') : hc(u0, v0 - n, u1, v0 + n, .017, '#e4e4e2')
  hc(-E, -121, E, 178, .015, '#eceae6'); pho([[k(-66, -3.2), -66], [k(-66, 3), -66], [k(118, 3), 118], [k(118, -3.2), 118]], .013, '#dcdcda')
  pho([[-E - 5, -121], [-E, -121], [-E, -112], [-E, -112]], .014, '#eceae6'); pho([[E, -121], [E + 5, -121], [E, -112], [E, -112]], .014, '#eceae6')
})
export { O_PHO, vong, CAYS } // cho toàn cảnh
window.PHO_THEM = [...(window.PHO_THEM || []), ...PHO.map(p => [ra(p[0], p[1]), ra(p[2], p[3])]), [ra(0, -112), ra(0, 176)], [ra(uKenh(-66), -66), ra(uKenh(118), 118)]] // cho bản đồ

// ===== nhà dân =====
const CUA = { cuon: 1, xep: 0, kA: 2, kB: 6, kC: 3, go: 4 }, LAN = ['#3a4048', '#ece6d8', '#e9c9a8', '#5a6f84'], CD = [['diKinh', 'kinh'], ['diChop', 'chop'], ['diKinh', 'kinh'], ['diSang', 'sang']]
const DAN = NHA.map(([u, v, bu, bv, h, tg, mai, mm, o], i) => {
  const ngang = h === 'E' || h === 'W', w = ngang ? bv : bu, d = ngang ? bu : bv, q = [h === 'E' ? u + bu : h === 'W' ? u : u + bu / 2, h === 'S' ? v + bv : h === 'N' ? v : v + bv / 2, h]
  return { i, w, d, q, tg, mai, mm, o, u, v, bu, bv, ben: u > 0 ? 1 : 0, H: 3.5 + (tg - 1) * 3.3, mt: khungNha(q) }
})
// lõi đặc nằm trong mỗi nhà: thấy từ rất xa, và là tường chặn người
for (const n of DAN) K(n.mt, KHO + 1 + n.ben, () => { const z = n.w - .3, c = n.o.mau || W, x = n.d - 1.5; box('tuong', n.d - .6, 3.2, z, -n.d / 2 - .15, 1.6, 0, c); if (n.tg > 1) box('tuong', x, n.H - 3.4, z, -n.d / 2 - .6, (n.H + 3.2) / 2 - .05, 0, c) })
const nhaDan = (P, S, n) => {
  const { w, d, tg, o, i } = n, bay = o.dai || 1, b = w / bay, kC = CD[i % 4], tang = []
  for (let t = 1; t < tg; t++) { const kieu = ['bancong', 'lom', 'phang', 'bancong'][(i + t * 3) % 4], hep = b < 5.4, z = b * .22; tang.push({ kieu, cua: hep ? [[kC[0], -z * .9, 1.3], [kC[1], z * 1.1, 1.1]] : b < 8 ? [[kC[0], -z, 1.5], [kC[1], z * 1.1, 1.5]] : [[kC[1], -b * .34, 1.6], [kC[0], 0, 1.7], [kC[1], b * .34, 1.6]], lan: LAN[(i + t) % 4], tien: i % 3 === 0, tuong: i % 5 === 2, cucNong: (i + t) % 3 === 0, cay: (i + t) % 2 }) }
  const bang = n.mai === 'bang', mai = n.mai === 'thai' || n.mai === 'ngoi' ? n.mai : bang ? 'bang' : 'ton'
  for (let j = 0; j < bay; j++) {
    const g = mauNhaPho(Gom2, b, d, { tg, cua: CUA[o.cua] ?? 4, tang: tg > 1 ? tang.map((t, q) => ({ ...t, kieu: bay > 1 ? 'phang' : t.kieu, cay: t.cay && !j })) : [], hien: !o.bien && (o.cua === 'cuon' || o.cua === 'xep') && i % 2 ? ['#8a4a3c', '#4a6a80', '#5a7a5a'][i % 3] : 0, mai, mauTon: n.mm, tranCong: i % 3 === 1, tum: bang && b > 5 && j === 0 && i % 2, bon: bang || i % 4 === 1 && bang, gian: bang && i % 2 === 0 ? n.mm : 0, son: i % 4 === 3 ? '#8a8f94' : '#f1ece0', cu: 0 })
    P.nhan(g, n.mt.clone().multiply(maTran(0, 0, -w / 2 + b * (j + .5))), o.mau || W)
  }
  if (o.bien) { const s = Math.min(w * .84, 7.4), h = s * .194 + .06, y = 3.02, g = new Gom2(O.trang); g.h(.02, .16, y - .05, y + h + .05, -s / 2 - .05, s / 2 + .05, '#3a3d42', undefined, 's'); g.tam(.17, y, y + h, -s / 2, s / 2, O.bien(o.bien), '#fff', [.85, 0, .12]); S.nhan(g, n.mt); }
  if (bang) return
  const g = new Gom2(); if (i % 3 === 0) { g.ong([-d * .5, n.H + .7, -w * .2], [-d * .5, n.H + .7, w * .06], .4, .4, '#c4ccd1', 8, undefined, true); for (const z of [-.17, .03]) g.h(-d * .5 - .3, -d * .5 + .3, n.H - .1, n.H + .4, w * z - .03, w * z + .03, '#7d8488') } P.nhan(g, n.mt)
}
for (const n of DAN) if (n.o.bien || n.o.cua === 'kC') { const p = V(1.6, 2.5, 0).applyMatrix4(n.mt); SHOP.push(p) }
// rào thấp quanh biệt thự
const RAO = DAN.filter(n => n.o.hangRao)
for (const n of RAO) { const W2 = n.w / 2 + 1, c = (x0, z0, x1, z1) => CHAN.push({ hinh: [[x0, z0], [x1, z0], [x1, z1], [x0, z1]].map(([x, z]) => { const p = V(x, 0, z).applyMatrix4(n.mt); return [p.x, p.z] }) }); c(5, -W2, 5.3, -1.6); c(5, 1.6, 5.3, W2); c(-n.d, -W2 - .15, 5.3, -W2 + .15); c(-n.d, W2 - .15, 5.3, W2 + .15) }
const rao = (P, n) => {
  const g = new Gom2(), W2 = n.w / 2 + 1, doan = (x0, z0, x1, z1) => { const doc = Math.abs(z1 - z0) > Math.abs(x1 - x0), l = Math.max(Math.abs(z1 - z0), Math.abs(x1 - x0)), a = doc ? .11 : 0, b = doc ? 0 : .11; g.h(Math.min(x0, x1) - a, Math.max(x0, x1) + a, 0, .62, Math.min(z0, z1) - b, Math.max(z0, z1) + b, '#ded6c4'); g.h(Math.min(x0, x1) - a * .3, Math.max(x0, x1) + a * .3, 1.42, 1.48, Math.min(z0, z1) - b * .3, Math.max(z0, z1) + b * .3, '#2b3036'); const m = Math.floor(l / .34); for (let i = 1; i < m; i++) { const x = x0 + (x1 - x0) * i / m, z = z0 + (z1 - z0) * i / m; g.h(x - .014, x + .014, .62, 1.62, z - .014, z + .014, '#2b3036', undefined, 'dn') } }
  doan(5.15, -W2, 5.15, -1.75); doan(5.15, 1.75, 5.15, W2); doan(-n.d * .3, -W2, 5.15, -W2); doan(-n.d * .3, W2, 5.15, W2)
  for (const z of [-1.75, 1.75, -W2, W2]) { g.h(4.92, 5.38, 0, 1.95, z - .23, z + .23, '#efe8d8'); g.h(4.86, 5.44, 1.95, 2.06, z - .29, z + .29, '#a8644a') } P.nhan(g, n.mt)
}

// ===== hồ =====
const cong = (P, n) => { const c = new T.CatmullRomCurve3(P.map(p => V(p[0], 0, p[1])), true, 'centripetal'); return c.getPoints(n).slice(0, n).map(p => [p.x, p.z]) }
const BO = cong(HO, 84), noi = d => BO.map((p, i) => { const a = BO[(i + 83) % 84], b = BO[(i + 1) % 84], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [p[0] + (b[1] - a[1]) / l * d, p[1] - (b[0] - a[0]) / l * d] })
const huong = (() => { let s = 0; BO.forEach((p, i) => { const q = BO[(i + 1) % 84]; s += p[0] * q[1] - q[0] * p[1] }); return s > 0 ? 1 : -1 })(), vong = d => noi(d * huong), Y_NUOC = -.62
window.AO_THEM = [...(window.AO_THEM || []), vong(.85).map(p => { const [x, z] = ra(...p); return { x, z } })]
{ // khoét mặt đất
  for (const m of sc.children.filter(q => q.isMesh && q.geometry.type === 'ShapeGeometry' && Math.abs(q.position.y + .03) < .001 && q.material.map === M.dat.map)) {
    const S = m.geometry.parameters.shapes, [hx, hz] = ra(-46, 50), trong = P => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if (P[i].y > -hz !== P[j].y > -hz && hx < (P[j].x - P[i].x) * (-hz - P[i].y) / (P[j].y - P[i].y) + P[i].x) c = !c; return c }
    const s = [].concat(S).find(q => trong(q.getPoints())); if (s) { s.holes.push(new T.Path(vong(.3).map(p => { const [x, z] = ra(...p); return new T.Vector2(x, -z) }))); const g = new T.ShapeGeometry(S), P = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < P.count; i++) u.setXY(i, P.getX(i) / 5, P.getY(i) / 5); m.geometry.dispose(); m.geometry = g }
  }
}
{ // các dải cỏ, ruộng của phố Chợ Gạo và đường thôn đè qua hồ: bỏ tam giác nằm trên mặt nước
  const P2 = vong(.6), trong = (x, z) => { const [u, v] = vao(x, z); if (u < -95 || u > 0 || v < 5 || v > 105) return false; let c = false; for (let i = 0, j = 83; i < 84; j = i++) if (P2[i][1] > v !== P2[j][1] > v && u < (P2[j][0] - P2[i][0]) * (v - P2[i][1]) / (P2[j][1] - P2[i][1]) + P2[i][0]) c = !c; return c }
  // tuyến 4 dài 1150 m nhưng at() chỉ nhận tới s 3990: dải nào vẽ quá đó thành tam giác dài cả cây số phủ ngang khu, cũng bỏ
  const XA2 = 36e4, dai = (p, i, j) => (p[i] - p[j]) ** 2 + (p[i + 2] - p[j + 2]) ** 2 > XA2
  for (const [k, l] of D.B) if (/^(co|lua|dat|nuoc|nhua)\|/.test(k)) for (const g of l) {
    const p = g.attributes.position.array, giu = []
    for (let i = 0; i < p.length; i += 9) { let bo = dai(p, i, i + 3) || dai(p, i + 3, i + 6) || dai(p, i, i + 6); if (!bo && !k.startsWith('nhua') && Math.max(p[i + 1], p[i + 4], p[i + 7]) < -.001) for (let a = 0; a <= 12 && !bo; a++) for (let b = 0; a + b <= 12 && !bo; b++) { const e = a / 12, f = b / 12, h = 1 - e - f; bo = trong(p[i] * h + p[i + 3] * e + p[i + 6] * f, p[i + 2] * h + p[i + 5] * e + p[i + 8] * f) } if (!bo) giu.push(i / 3) }
    if (giu.length * 9 < p.length) for (const t in g.attributes) { const a = g.attributes[t], n = a.itemSize, o = new a.array.constructor(giu.length * 3 * n); giu.forEach((i, j) => o.set(a.array.subarray(i * n, (i + 3) * n), j * 3 * n)); g.setAttribute(t, new T.BufferAttribute(o, n, a.normalized)) }
  }
}
// mặt nước: soi trời, hàng cây nhà quanh hồ và vệt đèn
const DEN_HO = DENHO.map(p => { const [x, z] = ra(...p); return V(x, 3.5, z) })
for (const p of DEN_HO) DENDUONG.push(p.clone().add(V(0, .5, 0)))
const uH = { gio: { value: 0 }, dem: uDem, den: { value: DEN_HO }, sm: { value: new T.Color() } }
const mHo = new T.ShaderMaterial({ side: 2, uniforms: uH, vertexShader: 'varying vec3 w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}', fragmentShader: `uniform float gio,dem;uniform vec3 den[10],sm;varying vec3 w;float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec3 e=w-cameraPosition;float xa=length(e);vec3 v=e/xa;vec2 p=w.xz;float t=gio*.45,k=1./(1.+xa*.05);vec3 N=normalize(vec3(((n(p*1.1+t)-.5)*.1+(n(p*3.7-t*1.4)-.5)*.09)*k,1.,((n(p*.9-t)-.5)*.1+(n(p*3.1+t*1.7)-.5)*.09)*k));vec3 r=reflect(v,N);float f=.08+.92*pow(1.-max(-v.y,0.),3.6);
vec3 troi=mix(mix(vec3(.66,.69,.68),vec3(.36,.47,.6),clamp(r.y*1.7,0.,1.)),mix(vec3(.055,.055,.09),vec3(.012,.018,.05),clamp(r.y*2.,0.,1.)),dem);
float g=atan(r.z,r.x)*9.,c0=.13+.10*n(vec2(g,3.))+.07*n(vec2(g*4.,9.)),b=1.-smoothstep(c0-.03,c0+.03,r.y);vec3 cay=mix(mix(vec3(.13,.19,.10),vec3(.34,.33,.29),step(.62,n(vec2(g*.55,1.)))),vec3(.012,.018,.02),dem);troi=mix(troi,cay,b*.8);
vec3 c=mix(mix(vec3(.10,.17,.12),vec3(.006,.012,.014),dem),troi,f);
if(dem>.5)for(int i=0;i<10;i++){vec3 l=den[i]-w;float d=length(l);l/=d;vec3 q=r;q.y*=.42;q=normalize(q);vec3 m=l;m.y*=.42;m=normalize(m);c+=vec3(1.,.74,.42)*pow(max(dot(q,m),0.),420.)*1.7*min(1.,26./d);}
c=mix(c,sm,smoothstep(40.,165.,xa));gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}` })
{ const P = vong(.32), g = new T.ShapeGeometry(new T.Shape(P.map(p => new T.Vector2(...ra(...p))))), a = g.attributes.position; for (let i = 0; i < a.count; i++) a.setXYZ(i, a.getX(i), Y_NUOC, a.getY(i)); g.deleteAttribute('normal'); g.deleteAttribute('uv'); g.computeBoundingSphere(); const m = new T.Mesh(g, mHo); m.name = 'mat-ho'; m.userData.khongChan = true; m.onBeforeRender = () => { uDem.value = laDem() ? 1 : 0; uH.gio.value = performance.now() / 1000 % 1000; if (sc.fog) uH.sm.value.copy(sc.fog.color) }; sc.add(m) }
const HA = [[-85.8, 53], [-74.3, 50.8], [-64, 58], [-68, 72], [-76.2, 73.8], [-85.8, 64]], HB = [[-36.4, 43], [-31, 36], [-24.7, 44], [-15, 44], [-9.6, 48], [-9.6, 60.4], [-16.7, 77.3], [-26, 72], [-26, 58], [-35, 51]]

// ===== cây, đèn, ghế: chỗ đặt tính một lần =====
let demCay = 0 // nửa có hồ bớt hai phần bảy số cây cho vừa trần tam giác
const CAYS = [[], []], DENS = [], cay = (ben, u, v, loai, z = 1) => { if (!ben && loai !== 'bui' && (demCay = (demCay + 1) % 7) % 3 === 2) return; const [x, y] = ra(u, v); CAYS[ben].push([loai, x, y, z]); CHAN.push({ x, z: y, r: loai === 'bui' ? .5 : .24 }) }
const cam = [[...trongNha(C4, 4, 0), 10], [...trongNha(MTA, 5, 0), 11], [...trongNha(NT, 2, 0), 5]], vuong = (u, v) => cam.some(q => Math.hypot(u - q[0], v - q[1]) < q[2])
for (const o of O_PHO) o.P.forEach((p, i) => {
  const b = o.P[(i + 1) % o.P.length], l = Math.hypot(b[0] - p[0], b[1] - p[1]); if (o.he[i] < 3 || l < 12) return
  const du = (b[0] - p[0]) / l, dv = (b[1] - p[1]) / l
  for (let t = 5, j = 0; t < l - 3; t += 9.5, j++) { const u = p[0] + du * t - dv * .75, v = p[1] + dv * t + du * .75; if (vuong(u, v)) continue; if (j % 4 === 2) { if (o.ten !== 'HO' || Math.abs(du) > .5) DENS.push([u, v, -dv, du, o.ben]) } else if (j % 2 === 0 || o.ten === 'HO' && j % 4 === 1) cay(o.ben, u, v, pick(['nho', 'nho', 'bang', 'sua']), rr(.72, .95)) }
})
for (const z of [7.9, -9.7]) cay(0, ...trongNha(MTA, 6.5, z), 'nho', .95)
for (const [u, v] of [[-31, 21], [-27, 14], [-22, 17], [-36, 10], [-52, 11], [-62, 14], [-70, 22], [-74, 34], [-73, 44], [-79, 80], [-74, 88], [-20, 91], [-30, 97], [-14, 84], [-78, 20], [-15, 28], [-20, 35]]) cay(0, u, v, pick(['bang', 'nho', 'sua', 'phuong']), rr(.7, 1))
vong(1.55).forEach((p, i) => { if (i % 3 === 0 && !GHE.some(g => Math.hypot(g[0] - p[0], g[1] - p[1]) < 5.5) && !(p[0] > -38 && p[1] > 40 && p[1] < 58)) cay(0, p[0], p[1], 'bui', rr(.42, .62)) })
vong(6.4).forEach((p, i) => { if (i % 6 === 2 && !(p[0] > -38 && p[1] > 36 && p[1] < 78) && !(p[0] < -62 && p[1] > 48 && p[1] < 76)) cay(0, p[0], p[1], i % 4 ? 'nho' : 'bang', rr(.6, .85)) })
for (let v = -104; v < 166; v += 9) if (![VN, VM, VL, VS].some(q => Math.abs(v - q) < 8)) { const j = Math.round((v + 104) / 9); if (j % 3 === 1) { DENS.push([0, v, 0, 0, v < 53 ? 1 : 0, 1]); const [x, z] = ra(0, v); CHAN.push({ x, z, r: .2 }) } else cay(v < 53 ? 1 : 0, 0, v, 'nho', rr(.6, .78)) }
for (const [u, v, du, dv, , doi] of DENS) { const [x, z] = ra(u, v); if (!doi) CHAN.push({ x, z, r: .15 }); for (const s of doi ? [-1, 1] : [1]) { const [a, b] = doi ? ra(u + s * 2.3, v) : ra(u - du * 1.9, v - dv * 1.9); DENDUONG.push(V(a, 6.6, b)) } }
const gocNhin = (u, v, du, dv) => { const a = ra(u, v), b = ra(u + du, v + dv); return Math.atan2(b[0] - a[0], b[1] - a[1]) }
export const GHE_HO = GHE.map(([u, v], i) => { // ghế quay ra mặt nước
  let m = 1e9, q = null; for (const p of BO) { const d = Math.hypot(p[0] - u, p[1] - v); if (d < m) { m = d; q = p } }
  const w = gocNhin(u, v, q[0] - u, q[1] - v), [x, z] = ra(u, v); datVat(['ghe'], maTran(x, 0, z, w), KHO); for (const s of [-.5, 0, .5]) CHAN.push({ x: x + Math.cos(w) * s, z: z - Math.sin(w) * s, r: .24 }); return { x, z, w }
})
// xe dựng trước cửa hàng, chậu quất, đào trước nhà
const MX = ['#b3242a', '#23262b', '#2c4a86', '#d8d8d4', '#6a6a68']
export const xeDung = (mt, x, z, ry = PI / 2, chan = 1) => { const m = mt.clone().multiply(maTran(x, .05, z, ry + rr(-.12, .12))); datVat(['xe', pick(MX)], m, KHO); if (chan) for (const t of [-.55, 0, .55]) { const p = V(0, 0, t).applyMatrix4(m); CHAN.push({ x: p.x, z: p.z, r: .24 }) } }
for (const n of DAN) { const z = n.w / 2 - .9; if (n.o.bien) for (let j = 0; j < 2; j++) xeDung(n.mt, 2, -z + 1 + j * .85); if (n.i % 2 === 0 && !n.o.hangRao) for (const s of n.i % 4 ? [1] : [-1, 1]) { const m = n.mt.clone().multiply(maTran(.95, 0, s * z, n.i)); datVat(n.i % 3 ? ['quat', 1 + n.i % 2] : ['dao', 1 + n.i % 4], m, KHO); const p = V(0, 0, 0).applyMatrix4(m); CHAN.push({ x: p.x, z: p.z, r: .32 }) } }
for (let j = 0; j < 15; j++) { const z = j < 7 ? -8.4 + j * .82 : 2.6 + (j - 7) * .82; xeDung(khungNha(MTA), 5.3, z) }
for (const [x, z] of XE_C4) xeDung(khungNha(C4), x, z, PI / 2, 0)
xeDung(khungNha(NT), 1.4, 2.1, PI)
voC4(); voNT()

// ===== dựng chi tiết từng nửa khu =====
const bienHo = (u, v) => vao(u, v)
const MAUHE = '#c9bdab', dat = (ben, P2, viaH, coH, daH) => {
  for (const o of O_PHO) if (o.ben === ben) {
    const n = o.P.length, tr = o.trong
    o.P.forEach((p, i) => { const b = o.P[(i + 1) % n]; if (!o.he[i]) return; const m1 = lui(o.P, o.he.map(h => h ? .28 : 0)), a1 = m1[i], b1 = m1[(i + 1) % n]; daH.phang([p, b, b1, a1], .1, '#cfcac0'); daH.dung(p[0], p[1], b[0], b[1], 0, .1, '#b9b3a8'); viaH.phang([a1, b1, tr[(i + 1) % n], tr[i]], .085, MAUHE) })
    if (o.ten !== 'HO') { coH.phang(tr, .0, '#b4bd86'); continue }
    const lo = vong(.8), V2 = a => a.map(p => new T.Vector2(...p)), A = V2(tr), B = V2(lo); if (T.ShapeUtils.isClockWise(A)) A.reverse(); if (!T.ShapeUtils.isClockWise(B)) B.reverse(); const D_ = [...A, ...B]; for (const t of T.ShapeUtils.triangulateShape(A, [B])) coH.phang(t.map(i => [D_[i].x, D_[i].y]), 0, '#a9c47a')
  }
}
// sân trước nhà
const san = (ben, da) => { for (const n of DAN) if (n.ben === ben) { const o = O_PHO.find(q => { const [u, v] = [n.u + n.bu / 2, n.v + n.bv / 2]; return u > q.goc[0][0] && u < q.goc[1][0] && v > q.goc[0][1] && v < q.goc[2][1] }); if (!o) continue; const T_ = o.trong, xs = T_.map(p => p[0]), ys = T_.map(p => p[1]), kp = (a, l) => Math.max(Math.min(...l), Math.min(Math.max(...l), a)), h = n.q[2], u0 = h === 'E' ? n.u + n.bu - .5 : h === 'W' ? n.u - 9 : n.u, u1 = h === 'W' ? n.u + .5 : h === 'E' ? n.u + n.bu + 9 : n.u + n.bu, v0 = h === 'S' ? n.v + n.bv - .5 : h === 'N' ? n.v - 9 : n.v, v1 = h === 'N' ? n.v + .5 : h === 'S' ? n.v + n.bv + 9 : n.v + n.bv; da.o(kp(u0, xs), kp(v0, ys), kp(u1, xs), kp(v1, ys), .045, ['#c8c2b4', '#b9b4aa', '#c9b8a4'][n.i % 3]) } }
const denDuong = (P, ben) => {
  for (const [u, v, du, dv, b, doi] of DENS) if (b === ben) {
    const g = new Gom2(), c = '#8b9ba5'; g.ong([0, 0, 0], [0, 6.4, 0], .085, .055, c, 6); g.h(-.16, .16, 0, .34, -.16, .16, '#6d777e')
    for (const s of doi ? [-1, 1] : [1]) { g.ong([0, 6.35, 0], [s * 1.5, 6.95, 0], .04, .035, c, 5); g.h(s * 1.4 - .1, s * 2.2, 6.9, 7, -.13, .13, '#d9dde0'); g.mat([[s * 1.5, 6.89, .11], [s * 2.15, 6.89, .11], [s * 2.15, 6.89, -.11], [s * 1.5, 6.89, -.11]].reverse(), g.tr, '#fff2d2', [1, 0, 0]); g.mat([[s * 1.5, 6.89, .11], [s * 2.15, 6.89, .11], [s * 2.15, 6.89, -.11], [s * 1.5, 6.89, -.11]], g.tr, '#fff2d2', [1, 0, 0]) }
    const [x, z] = ra(u, v), [a, e] = doi ? ra(u + 1, v) : ra(u - du, v - dv); P.nhan(g, maTran(x, .06, z, -Math.atan2(e - z, a - x)))
  }
}
// cờ đỏ trước nhà, dây cờ đuôi nheo ngang phố
const co = (S, P, ben) => {
  for (const n of DAN) if (n.ben === ben && n.i % 2) { const g = new Gom2(O.trang), z = -n.w / 2 + .35, y = 2.7; g.ong([.05, y, z], [1.25, y + 1.75, z], .018, .014, '#d8d2c2', 4); const a = [.62, y + .84, z], b = [1.2, y + 1.68, z]; g.hai([[a[0] + .06, a[1] - .02, z + .02], [a[0] + .75, a[1] - .42, z + .1], [b[0] + .62, b[1] - .52, z - .04], b], O.co, '#fff', [.12, 0, 0]); S.nhan(g, n.mt) }
  const g = new Gom2(), C = ['#d91c1c', '#f2c21c', '#2f8a4a', '#2f62b4', '#e8702a']; let q = 0
  const day = (a, b, y) => { const n = 16, l = Math.hypot(b[0] - a[0], b[1] - a[1]), p = t => { const [x, z] = ra(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t); return [x, y - 2.2 * t * (1 - t), z] }; for (let i = 0; i < n; i++) { const c = p(i / n), d = p((i + 1) / n), e = p((i + .5) / n); g.hai([[c[0], c[1] - .02, c[2]], [d[0], d[1] - .02, d[2]], d, c], g.tr, '#e8e2d0'); const u = [c[0] * .8 + d[0] * .2, c[1] * .8 + d[1] * .2, c[2] * .8 + d[2] * .2], w = [c[0] * .2 + d[0] * .8, c[1] * .2 + d[1] * .8, c[2] * .2 + d[2] * .8]; { const a = [e[0], e[1] - .42, e[2]], m = C[q++ % 5]; g.mat([a, w, u, u], g.tr, m); g.mat([a, u, w, w], g.tr, m) } } }
  if (ben) { for (let v = -48; v < 40; v += 17) if (Math.abs(v) > 7) day([-E - 1, v], [E + 1, v + 1], 5.9); for (const u of [40, 66, 92]) day([u, VM - NUA - .8], [u + 1, VM + NUA + .8], 5.6) } else { for (let u = -136; u < -16; u += 21) { day([u, VM - NUA - .8], [u + 1, VM + NUA + .8], 5.6); day([u + 6, VS - NUA - .8], [u + 5, VS + NUA + .8], 5.6) } }
  P.nhan(g)
}
const vachDuong = (P, ben) => {
  const g = new Gom2(), t = (u0, v0, u1, v1, y = .03) => { const q = [[u0, v1], [u1, v1], [u1, v0], [u0, v0]].map(p => { const [x, z] = ra(...p); return [x, y, z] }); g.mat(q, g.tr, '#dedcd4') }
  const ngang = (v, a, b) => { for (let u = a; u < b; u += 6) t(u, v - .06, u + 2.6, v + .06) }, doc = (u, a, b) => { for (let v = a; v < b; v += 6) t(u - .06, v, u + .06, v + 2.6) }
  if (ben) { for (const v of [VN, VM, VL, VS]) ngang(v, E + 7, uKenh(v) - 6) } else { for (const v of [VN, VM, VS]) ngang(v, UW + 9, -E - 7); doc(UW, -108, 172); doc(UV, 9, 102) }
  for (const v of ben ? [VN, VM, VL, VS] : [VN, VM, VS]) { const s = ben ? 1 : -1; for (let q = -3; q <= 3; q += .95) t(s * (E + 3.2), v + q - .24, s * (E + 5.8), v + q + .24); for (const r of [-1, 1]) for (let u = GIUA + .7; u < E - .4; u += .95) t(s * u - .24, v + r * (NUA + 2) - 1.3, s * u + .24, v + r * (NUA + 2) + 1.3) }
  for (const s of ben ? [1] : [-1]) for (let v = -106; v < 172; v += 6) if (![VN, VM, VL, VS].some(q => Math.abs(v + 1.3 - q) < 9)) t(s * 4.9 - .06, v, s * 4.9 + .06, v + 2.6)
  P.nhan(g)
}
const giaiPhanCach = (daH, coH, ben) => { const M_ = [-112, VN, VM, VL, VS, 172]; for (let i = 0; i < 5; i++) { if ((i < 3 ? 1 : 0) !== ben) continue; const a = M_[i] + (i ? NUA + 3.6 : 4), b = M_[i + 1] - (i < 4 ? NUA + 3.6 : 0), g = GIUA; for (const [u0, v0, u1, v1] of [[-g, a, -g, b], [g, a, g, b], [-g, a, g, a], [-g, b, g, b]]) daH.dung(u0, v0, u1, v1, 0, .2, '#c4beb2'); daH.o(-g, a, -g + .22, b, .2, '#d6d1c6'); daH.o(g - .22, a, g, b, .2, '#d6d1c6'); daH.o(-g, a, g, a + .22, .2, '#d6d1c6'); daH.o(-g, b - .22, g, b, .2, '#d6d1c6'); coH.o(-g + .2, a + .2, g - .2, b - .2, .19, '#8fbb5e') } }
for (const [a, b] of [[-108, VN - 7.4], [VN + 7.4, VM - 7.4], [VM + 7.4, VL - 7.4], [VL + 7.4, VS - 7.4], [VS + 7.4, 172]]) CHAN.push({ hinh: [[-1.1, a], [1.1, a], [1.1, b], [-1.1, b]].map(p => ra(...p)) })
// cây của nửa khu: mỗi loại hai lượt vẽ, dùng hình của làng
const dungCay = (khu, ben) => {
  const L = {}; for (const c of CAYS[ben]) (L[c[0]] = L[c[0]] || []).push(c)
  for (const k in L) { const [[la, go], mt] = CAY[k]; for (const [g, m] of [[la, mt], [go, MV]]) { g.userData.chung = m.userData.chung = true; const n = new T.InstancedMesh(g, m, L[k].length); L[k].forEach((c, i) => n.setMatrixAt(i, maTran(c[1], 0, c[2], i * 2.4, c[3]))); n.castShadow = n.receiveShadow = true; n.computeBoundingSphere(); khu.G.add(n) } }
}
// cỏ dại, gạch, cát, biển bán đất ở lô trống
export const LO_TRONG = [[[-60, -28, 22, 14], [-140, -28, 10, 12], [-108, -30, 7, 16], [-96, 28, 8, 14], [-140, 30, 18, 22], [-142, 62, 18, 14], [-40, 128, 26, 20], [-104, 142, 20, 18], [-86, -78, 10, 12]], [[44, -80, 60, 14], [44, -26, 12, 18], [80, -28, 20, 18], [36, 12, 22, 22], [76, 14, 20, 24], [16, 64, 40, 26], [16, 92, 36, 12], [20, 124, 10, 24], [50, 124, 60, 26], [90, 62, 20, 16]]]
const loTrong = (khu, P, S, ben) => {
  const L = LO_TRONG[ben], g = new Gom2(); let sl = 0; const D_ = []
  const co1 = (() => { const q = [], n = []; for (let i = 0; i < 5; i++) { const a = i * 1.26, c = Math.cos(a), s = Math.sin(a), h = .34 + .12 * (i % 3), r = .16; q.push(-.03 * s + c * .05, 0, .03 * c + s * .05, .03 * s + c * .05, 0, -.03 * c + s * .05, c * r * 1.5, h, s * r * 1.5); n.push(0, 1, 0, 0, 1, 0, 0, 1, 0) } const b = new T.BufferGeometry(); b.setAttribute('position', new T.Float32BufferAttribute(q, 3)); b.setAttribute('normal', new T.Float32BufferAttribute(n, 3)); return b })()
  L.forEach(([u, v, a, b], i) => {
    const m = Math.min(70, a * b * .16 | 0); for (let j = 0; j < m; j++) { const [x, z] = ra(u + R() * a, v + R() * b); D_.push(maTran(x, 0, z, R() * 6, rr(.8, 2))) }
    for (const [p, q] of [[u, v], [u + a, v], [u + a, v + b], [u, v + b]]) { const [x, z] = ra(p, q); g.h(x - .07, x + .07, 0, .55, z - .07, z + .07, '#d8d2c6') }
    if (i % 3 === 0) { const [x, z] = ra(u + a * .3, v + b * .5); for (let e = 0; e < 3; e++) g.h(x - 1 + e * .12, x + 1 - e * .12, e * .32, e * .32 + .32, z - .45 + e * .05, z + .45 - e * .05, ['#a85a40', '#b4654a', '#9c4f38'][e]); g.cau(x + 3, -.2, z + 1, 1.7, '#cbb58a', undefined, 9, 6, .55) }
    if (i % 4 === 1) { const q = new Gom2(O.trang); q.h(-.04, .04, 0, 1.5, -.75, -.67, '#8a8f94'); q.h(-.04, .04, 0, 1.5, .67, .75, '#8a8f94'); q.h(-.03, .03, 1.1, 1.6, -1.25, 1.25, '#e8e0c0'); q.tam(.04, 1.11, 1.59, -1.24, 1.24, O.bien(14), '#fff'); const [x, z] = ra(u + a * .5, v + b * .2); S.nhan(q, maTran(x, 0, z, -PI / 2 - .35 + (i % 2) * PI)) }
  })
  const n = new T.InstancedMesh(co1, new T.MeshStandardMaterial({ color: 0x8fb04a, side: 2, roughness: .8 }), D_.length); D_.forEach((m, i) => n.setMatrixAt(i, m)); n.computeBoundingSphere(); khu.G.add(n); P.nhan(g)
}
// quầng sáng dưới chân đèn, chỉ hiện ban đêm
const quang = (khu, ben) => {
  const L = DENS.filter(d => d[4] === ben).flatMap(([u, v, du, dv, , doi]) => doi ? [ra(u - 2.3, v), ra(u + 2.3, v)] : [ra(u - du * 1.9, v - dv * 1.9)]).map(p => [...p, 5.4]); if (!ben) for (const p of DENHO) L.push([...ra(...p), 3.8])
  const g = new T.PlaneGeometry(2, 2).rotateX(-PI / 2), r = O.vong, u = g.attributes.uv; for (let i = 0; i < 4; i++) u.setXY(i, (r[0] + u.getX(i) * r[2]) / 2048, 1 - (r[1] + r[3] - u.getY(i) * r[3]) / 1024)
  const m = new T.MeshBasicMaterial({ map: layAnh(), color: 0x7a5a30, transparent: true, blending: T.AdditiveBlending, depthWrite: false, fog: false, polygonOffset: true, polygonOffsetFactor: -3 }), n = new T.InstancedMesh(g, m, L.length); L.forEach((p, i) => n.setMatrixAt(i, maTran(p[0], .125, p[1], 0, p[2]))); n.renderOrder = 3; n.computeBoundingSphere(); khu.G.add(n); khu.quang = n
}
const hoChiTiet = (khu, P, S, da, ga, coH) => {
  const vg = (f, a, b, ya, yb, m, dung) => { const A = vong(a), B = vong(b); for (let i = 0; i < 84; i++) { const j = (i + 1) % 84; dung ? f.dung(A[i][0], A[i][1], A[j][0], A[j][1], ya, yb, m, B[i][0], B[i][1], B[j][0], B[j][1]) : f.phang([A[i], A[j], B[j], B[i]], ya, m) } }
  vg(da, .1, .38, -.9, .12, '#a9a598', 1); vg(da, .38, .8, .12, 0, '#c4bfb2'); vg(da, .8, .8, 0, .12, '#a8a294', 1)
  vg(ga, 2.4, 5.1, .06, 0, '#d9a08c'); vg(da, 2.24, 2.4, .075, 0, '#cfc8ba'); vg(da, 5.1, 5.26, .075, 0, '#cfc8ba')
  for (const [H, m] of [[HA, '#b0705a'], [HB, '#a9654f']]) for (const t of T.ShapeUtils.triangulateShape(H.map(p => new T.Vector2(...p)), [])) ga.phang(t.map(i => H[i]), .04, m)
  ga.o(-37, 6.75, -34.4, 15.4, .045, '#cfa694'); ga.o(-48.5, 94.6, -46, 103.8, .045, '#cfa694'); ga.o(-83.3, 57, -80, 60, .046, '#b0705a')
  const g = new Gom2()
  for (const [u, v] of DENHO) { const [x, z] = ra(u, v), q = new Gom2(); q.ong([0, 0, 0], [0, .5, 0], .13, .08, '#2f3a3a', 7); q.ong([0, .5, 0], [0, 3.1, 0], .05, .04, '#2f3a3a', 6); q.ong([0, 3.1, 0], [0, 3.2, 0], .12, .16, '#2f3a3a', 7); q.cau(0, 3.42, 0, .24, '#fff0d0', [1, 0, 0], 9, 6); q.ong([0, 3.62, 0], [0, 3.76, 0], .13, .02, '#2f3a3a', 7); P.nhan(q, maTran(x, 0, z)) }
  // sân trà: bàn nhựa xanh đỏ, ghế đẩu, dây bóng đèn
  BAN_TRA.forEach(([u, v], i) => { const [x, z] = ra(u, v), q = new Gom2(), c = i % 2 ? '#1f5fae' : '#c0261c', d = i % 2 ? '#c0261c' : '#1f5fae'; q.h(-.36, .36, .5, .54, -.36, .36, c); for (const a of [-.3, .3]) for (const b of [-.3, .3]) q.h(a - .025, a + .025, 0, .5, b - .025, b + .025, c, undefined, 'n'); for (let j = 0; j < 4; j++) { const a = j * PI / 2 + .3, X = Math.cos(a) * .72, Z = Math.sin(a) * .72; q.ong([X, 0, Z], [X, .3, Z], .17, .13, d, 7, undefined, true); } q.ong([0, .54, 0], [0, .76, 0], .06, .05, '#e8e2d0', 7, undefined, true); for (let j = 0; j < 3; j++) q.ong([.17 * Math.cos(j * 2 + 1), .54, .17 * Math.sin(j * 2 + 1)], [.17 * Math.cos(j * 2 + 1), .64, .17 * Math.sin(j * 2 + 1)], .03, .036, '#c98b3a', 6, undefined, true); P.nhan(q, maTran(x, .04, z, i)) })
  const COT = [[-31, 38.6], [-24, 45.4], [-11, 47], [-11, 59.6], [-17.4, 75.4], [-25.2, 71]].map(p => ra(...p)); COT.forEach(([x, z], i) => { g.ong([x, 0, z], [x, 3.5, z], .04, .03, '#5a646c', 5); if (!i) return; const a = COT[i - 1]; for (let j = 0; j < 13; j++) { const t = j / 12, y = 3.45 - 2.4 * t * (1 - t), u = a[0] + (x - a[0]) * t, w = a[1] + (z - a[1]) * t; g.cau(u, y - .07, w, .055, '#ffdf9a', [1, 0, 0], 5, 3); if (j < 12) { const s = (j + 1) / 12, y2 = 3.45 - 2.4 * s * (1 - s), e = a[0] + (x - a[0]) * s, f = a[1] + (z - a[1]) * s; g.hai([[u, y - .012, w], [e, y2 - .012, f], [e, y2 + .012, f], [u, y + .012, w]], g.tr, '#1c1d20') } } })
  P.nhan(g)
  { // quầy trà đá
    const q = new Gom2(O.trang); q.h(-2, 0, 0, .95, -1.6, 1.6, '#2a6a7e'); q.h(-2.05, .12, .95, 1, -1.65, 1.65, '#e8e2d2'); for (const x of [-2, .3]) for (const z of [-1.6, 1.6]) q.h(x - .04, x + .04, 0, 2.6, z - .04, z + .04, '#7d868c'); q.h(-2.5, .9, 2.6, 2.68, -2, 2, '#b3382c'); q.h(-2.45, .85, 2.52, 2.6, -1.95, 1.95, '#f2ead6'); q.h(.86, .94, 2.2, 2.75, -1.6, 1.6, '#2a3036'); q.tam(.95, 2.22, 2.73, -1.55, 1.55, O.bien(13), '#fff', [.9, 0, .1]); q.tam(-1.9, 1.05, 2.4, -1.5, 1.5, O.tu, '#fff', [.7, 0, .1]); for (let i = 0; i < 5; i++) q.ong([-.5, 1, -1.2 + i * .28], [-.5, 1.32, -1.2 + i * .28], .07, .07, ['#d8b04a', '#8a3a1c', '#d8d2c4', '#4a7a3a', '#c8641c'][i], 7, undefined, true); S.nhan(q, khungNha(QUAY))
  }
}
const QUAY = [-12.4, 70, 'W'], BAN_TRA = [[-28.6, 41.4], [-31.6, 45.6], [-21.8, 48.4], [-17, 48.6], [-21, 53.6], [-15.4, 54.4], [-19.6, 59.4], [-14.6, 61.6], [-20.8, 66.4]]
for (const [u, v] of BAN_TRA) { const [x, z] = ra(u, v); CHAN.push({ x, z, r: .62 }) }
for (const z of [-1.2, 0, 1.2]) for (const x of [-1.5, -.4]) { const p = V(x, 0, z).applyMatrix4(khungNha(QUAY)); CHAN.push({ x: p.x, z: p.z, r: .7 }) } DENDUONG.push(V(.4, 2.6, 0).applyMatrix4(khungNha(QUAY)))
// người quanh hồ
const nguoiHo = khu => {
  const N = [[-28.6, 42.12, PI, 1, { nu: 1, ao: '#b8322c', dai: 1 }], [-27.88, 41.4, -PI / 2, 1, { ao: '#35507a' }], [-21.1, 48.4, -PI / 2, 1, { ao: '#4a5a3a' }], [-20.3, 53.6, -PI / 2, 1, { nu: 1, ao: '#e6c23a' }], [-21.7, 53.6, PI / 2, 1, { ao: '#23262b' }], [-16.2, 70.8, -PI / 2, 0, { nu: 1, ao: '#7a3a5a' }], [-29, 61.5, -PI / 2, 0, { ao: '#6a7a8a' }], [-65.4, 88.8, 2.4, 0, { nu: 1, ao: '#d86a8a' }], [-64.6, 89.4, 2.4, 0, { ao: '#2c4a6a' }], [-47, 14.4, 0, 0, { ao: '#8a4a2a', k: .72 }]]
  const g = []; for (const [u, v, w, ngoi, o] of N) { const [x, z] = ra(u, v); for (const q of D.mau1Xa(() => D.nguoi(0, 0, 0, { ...o, ngoi }))) { q.deleteAttribute('uv'); q.applyMatrix4(maTran(x, ngoi ? -.12 : .06, z, w - .35)); g.push(q) } }
  const m = new T.Mesh(D.mergeGeometries(g), mMin); mMin.userData.chung = true; m.castShadow = true; m.userData.khongChan = true; khu.G.add(m)
}
const hop = (u0, v0, u1, v1) => { const P = [[u0, v0], [u1, v0], [u1, v1], [u0, v1]].map(p => ra(...p)), x = P.map(p => p[0]), z = P.map(p => p[1]); return [Math.min(...x), Math.min(...z), Math.max(...x), Math.max(...z)] }
const dungNua = ben => function* (khu) {
  const P = new Nen, S = new Nen, da = new Nen2(2), ga = new Nen2(1.6), coH = new Nen2(2.4), via = new Nen2(M.via && M.via.userData.sz || 2), them = m => m && khu.G.add(m)
  dat(ben, null, ga, coH, da); san(ben, da); giaiPhanCach(da, coH, ben); yield
  for (const n of DAN) if (n.ben === ben) { nhaDan(P, S, n); if (n.o.hangRao) rao(P, n); yield }
  if (!ben) { hoChiTiet(khu, P, S, da, ga, coH); yield; mta(P, S, da); yield; bidaC4(P, S, da); yield } else { laptopNT(P, S, da); khu.G.add(khu.xanh = roiXanh()); yield }
  denDuong(P, ben); vachDuong(P, ben); yield; co(S, P, ben); loTrong(khu, P, S, ben); yield
  them(P.hinh(mNha)); yield; them(S.hinh(mKhu())); yield; them(da.hinh(M.da, { tk: 0, lap: 1, nua: 1, bong: false })); them(ga.hinh(M.gach, { tk: 0, lap: 1, nua: 1, bong: false })); them(coH.hinh(M.co, { tk: 0, lap: 1, nua: 1, bong: false })); yield
  dungCay(khu, ben); quang(khu, ben); yield; if (!ben) { nguoiHo(khu); yield }
  khu.buoc = () => { uDem.value = laDem() ? 1 : 0; khu.quang.visible = uDem.value > 0; if (khu.xanh) khu.xanh.visible = khu.quang.visible }
}
dangKy({ ma: 'dothi-tay', hop: hop(-150, -88, -9, 150), gan: 70, xa: 120, dung: dungNua(0) })
dangKy({ ma: 'dothi-dong', hop: hop(9, -88, 126, 150), gan: 70, xa: 120, dung: dungNua(1) })
dangKy({ ma: 'c4-trong', hop: hop(-88, 118, -71, 137), gan: 26, xa: 44, dung: trongC4 })
dangKy({ ma: 'laptop-trong', hop: hop(11, 34, 33, 41), gan: 26, xa: 44, dung: trongNT })

// ===== nơi đến =====
const toi = (ten, u, v, nu, nv) => {
  const [x, z] = ra(u, v), [a, b] = ra(nu, nv); let s = 6000, m = 1e9; for (let i = 6000; i < 6000 + LEN7; i += 1) { const p = at(i)[0], d = (p.x - x) ** 2 + (p.z - z) ** 2; if (d < m) { m = d; s = i } }
  const [p, t] = at(s), d = -(x - p.x) * t.z + (z - p.z) * t.x; let y = (Math.atan2(-(a - x), -(b - z)) - Math.atan2(-t.x, -t.z)) * 180 / PI; y = Math.round(((y + 540) % 360) - 180)
  NOI_THEM.push({ ten, s, d: +d.toFixed(2), y, nhom: 'Khu đô thị' })
}
toi('Laptop NT', 5.4, 37, 14, 36.4); toi('MTA Building', -106, 2.4, -116, -14); toi('Hồ khu đô thị', -31.4, 53.8, -50, 60); toi('Bida C4', -79, 112, -80, 122)

// ===== ngồi ghế đá ngắm hồ =====
let ngoi = null, X0 = 0
const nut = document.createElement('button'); nut.textContent = 'Đứng dậy'; nut.id = 'dtdung'
{ const s = document.createElement('style'); s.textContent = '#dtdung{position:fixed;z-index:3;right:calc(var(--p,14px) + 6px);bottom:calc(var(--d,12px) + 10px);display:none;min-height:48px;padding:0 20px;border:1.5px solid #e0b26499;border-radius:14px;background:#2a130ce6;color:#fff4dc;font:700 16px "Noto Sans",system-ui,sans-serif}body.nh #dtdung{display:block}body.nh #viec,body.nh #can,body.nh #tu,body.nh #lui,body.nh #xm,body.nh #xmlen{display:none!important}'; document.head.append(s) }
document.body.append(nut)
const gheGan = p => GHE_HO.find(g => (g.x - p.x) ** 2 + (g.z - p.z) ** 2 < 2.4)
VIEC.push({ gan: (s, d, p) => s >= 5990 && !ngoi && !!gheGan(p), chu: 'Ngồi ngắm hồ', lam: k => { const L = window.LANG, g = gheGan(L.DTD.S); if (!g || L.XM && L.XM.dang) return; ngoi = { g, k, t: 0 }; k.khoa = true; k.may = () => {}; document.body.classList.add('nh'); const t = L.trang(), f = Math.atan2(-at(t.s)[1].x, -at(t.s)[1].z); L.nhin(Math.atan2(-Math.sin(g.w), -Math.cos(g.w)) - f, -.09) } })
nut.onclick = () => { if (!ngoi) return; const { k } = ngoi; k.khoa = false; k.may = null; ngoi = null; document.body.classList.remove('nh') }
MOI_KHUNG.push((dt, c) => {
  buocNha(dt)
  if (!ngoi) return
  ngoi.t += dt; const g = ngoi.g, cam = c.cam || ngoi.k.cam, e = Math.min(1, ngoi.t * 1.6), y = 1.62 - .46 * e * (2 - e); if (cam) cam.position.set(g.x + Math.sin(g.w) * .12, y + Math.sin(ngoi.t * .8) * .006, g.z + Math.cos(g.w) * .12)
})
