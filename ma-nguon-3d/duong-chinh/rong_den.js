// Đôi rồng đèn và hình bát quái dựng nổi dưới ngòi trước Đền Tây.
// Mỗi con là khung thép căng vải có vảy, sáng từ trong ra, viền bằng các chấm đèn led; đặt trên bè tre.
// Chấm led vẫn đi vào mảng `led` của main.js như cũ nên chương Giăng đèn tắt, bật được; phần vải tự sáng theo các chấm đó.
import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { V, PI, TAU, luoi, ongCong, la, kep } from './hinh.js'

const K = 1.35, gio = { value: 0 }
const nhay = { tam: { value: new T.Vector3() }, truc: { value: new T.Vector3(1, 0, 0) } }

// ===== vật liệu vải căng: vảy vẽ bằng phép tính, độ sáng lấy từ chấm led ở đầu, giữa, đuôi =====
const vaiDen = () => {
  const sang = { value: new T.Vector3() }, m = new T.MeshStandardMaterial({ vertexColors: true, roughness: .62, side: 2 })
  m.userData.sang = sang
  m.onBeforeCompile = s => {
    s.uniforms.sang = sang; s.uniforms.gio = gio
    s.vertexShader = 'attribute vec4 hv;varying vec4 vHv;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvHv=hv;')
    s.fragmentShader = 'uniform vec3 sang;uniform float gio;varying vec4 vHv;\n' + s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
      float vien=0.,trong=1.;
      if(vHv.z>.5&&vHv.z<1.5){ // vảy cá xếp lớp
        float r=floor(vHv.x),f=fract(vHv.x),y=fract(vHv.y+.5*mod(r,2.))-.5,c=.98-2.*y*y;
        if(f>c){r+=1.;f-=1.;y=fract(vHv.y+.5*mod(r,2.))-.5;c=.98-2.*y*y;}
        float e=c-f;vien=1.-smoothstep(.0,.16,e);trong=.62+.38*smoothstep(1.1,.1,e);
      }else if(vHv.z>1.5){float f=fract(vHv.x*1.);vien=smoothstep(.86,.97,f);trong=.72+.28*f;} // đốt bụng
      diffuseColor.rgb*=trong*(1.-.25*vien);`).replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
      float muc=vHv.w<.5?mix(sang.x,sang.y,vHv.w*2.):mix(sang.y,sang.z,vHv.w*2.-1.);
      float song=.82+.18*sin(vHv.w*16.+gio*2.6);
      totalEmissiveRadiance+=vColor.rgb*muc*song*(trong*trong*.7+vien*.8);`).replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
      reflectedLight.directDiffuse=min(reflectedLight.directDiffuse,diffuseColor.rgb*.75); // đèn điểm đặt sát thân không làm cháy màu
      reflectedLight.directSpecular=min(reflectedLight.directSpecular,vec3(.12));`)
  }
  return m
}

// Tìm chấm led gần các điểm P để biết đèn đang bật hay tắt
const timLed = (sc, P) => {
  const X = new T.Matrix4(), p = new T.Vector3(), ra = P.map(() => ({ m: 1e9 }))
  for (const o of sc.children) if (o.isInstancedMesh && o.geometry.type === 'OctahedronGeometry') for (let i = 0; i < o.count; i++) { o.getMatrixAt(i, X); p.setFromMatrixPosition(X); P.forEach((q, j) => { const d = q.distanceToSquared(p); if (d < ra[j].m) { ra[j] = { m: d, o, i } } }) }
  return ra
}

// Gộp các mảnh thành một khối, tự cập nhật độ sáng mỗi khung hình
class May {
  constructor(D) { this.D = D; this.G = [] }
  // hv: [hàng vảy, ô vảy, kiểu (0 trơn, 1 vảy, 2 bụng), dọc thân] hoặc hàm theo số thứ tự đỉnh
  them(g, c, hv = [0, 0, 0, 0]) {
    if (!g.index) g.setIndex([...Array(g.attributes.position.count).keys()])
    g.deleteAttribute('uv'); const n = g.attributes.position.count, P = g.attributes.position, a = new Float32Array(n * 3), b = new Float32Array(n * 4), m = new T.Color()
    for (let i = 0; i < n; i++) { m.set(typeof c === 'function' ? c(P.getX(i), P.getY(i), P.getZ(i), i) : c); a.set([m.r, m.g, m.b], i * 3); b.set(typeof hv === 'function' ? hv(i, P.getZ(i)) : hv, i * 4) }
    g.setAttribute('color', new T.BufferAttribute(a, 3)); g.setAttribute('hv', new T.BufferAttribute(b, 4)); this.G.push(g)
  }
  xong(P) {
    const { D } = this, g = mergeGeometries(this.G), M = D.L.cur, o = new T.Mesh(g.applyMatrix4(M), vaiDen()), s = o.material.userData.sang.value, c = new T.Color(); P = P.map(p => p.clone().applyMatrix4(M)); let L = null
    o.onBeforeRender = () => { gio.value = performance.now() / 1000; if (!L) L = timLed(D.sc, P); L.forEach((e, i) => { if (!e.o) return; e.o.getColorAt(e.i, c); const l = Math.min(1, Math.max(c.r, c.g, c.b)), n = e.o.material.color.r; s.setComponent(i, e.o.visible ? l * (n < 1 ? .1 : D.DT ? .36 : .5) : 0) }) }
    D.sc.add(o); return o
  }
}

// Cho các chấm led quanh đôi rồng chạy sáng lấp lánh; chay.js gọi một lần với vật liệu chấm led
export const nhayRong = m => {
  m.onBeforeCompile = s => {
    s.uniforms.gio = gio; s.uniforms.tamR = nhay.tam; s.uniforms.trucR = nhay.truc
    s.vertexShader = 'uniform float gio;uniform vec3 tamR,trucR;\n' + s.vertexShader.replace('#include <color_vertex>', `#include <color_vertex>
      vec3 dR=instanceMatrix[3].xyz-tamR;float kR=length(dR);
      if(kR<11.5){float u=abs(dot(dR,trucR)),h=fract(sin(dot(floor(dR*37.),vec3(12.9,78.2,37.7)))*43758.5);
        float chay=pow(.5+.5*sin(u*2.4+gio*3.4),3.),lap=.5+.5*sin(gio*(3.+5.*h)+h*40.);
        vColor.rgb*=.3+.8*chay+.5*lap;}`)
  }
}

// ===== một con rồng: dir hướng về bát quái, zc chỗ đặt đầu; A thân, B2 bờm, C2 vây và sừng =====
export const rongDen = (D, dir, zc, A, B2, C2) => {
  const { DT, led, add, limb, RXX, WY: WR, L } = D, m = new May(D), yc = WR + 2.15, KHUNG = L.cur.clone(), nen = DT ? .7 : 1, sl = n => Math.max(3, Math.round(n * nen))
  const U = (u, v, w = 0) => V(RXX - w, yc + v * K, zc + dir * u * K), H = (u, v, w = 0) => V(-w, v, dir * u) // w dương là phía mặt đường
  const toi = (c, k) => new T.Color(c).multiplyScalar(k), DO = '#d3301f', TRANG = '#fff4dc'
  // hàng chấm led theo đường cong
  const chuoi = (P, c, k = 1, st = .075, to = 1.3) => { const cv = new T.CatmullRomCurve3(P, false, 'centripetal'), n = Math.max(2, Math.round(cv.getLength() / st)), q = new T.Color(c).lerp(new T.Color('#fff6d8'), DT ? .3 : .04).multiplyScalar(Math.max(DT ? .75 : .5, k)); for (let i = 0; i <= n; i++) led.push([cv.getPoint(i / n).applyMatrix4(KHUNG), q, .022 * to]) }
  // đường sống thân: uốn ba khúc, hơi đưa sang hai bên cho nổi khối
  const LL = 5.7, giua = t => [-.02 - t * LL, .1 + (.62 * Math.sin(t * TAU * 1.55 + .12)) * Math.min(1, t * 4.5) * (1 - .22 * t), .14 * Math.sin(t * 9)], bk = t => .335 * Math.pow(1 - t, .5) * (1 + .12 * Math.sin(Math.min(1, t * 3) * PI)) + .05
  const kh = t => { const p = giua(t), q = giua(t + .004), o = giua(t - .004); let x = q[0] - o[0], y = q[1] - o[1]; const l = Math.hypot(x, y); x /= l; y /= l; return { p, x, y, r: bk(t) } } // (x,y) là chiều về đuôi; lưng là (-y... ) hướng lên
  const N = DT ? 46 : 72, M = DT ? 12 : 18, dai = [0]; for (let i = 1; i <= N; i++) { const a = giua((i - 1) / N), b = giua(i / N); dai.push(dai[i - 1] + Math.hypot(a[0] - b[0], a[1] - b[1])) }
  const diem = (t, a, k = 1) => { const { p, x, y, r } = kh(t), nu = y, nv = -x, s = nv < 0 ? -1 : 1, c = Math.cos(a) * r * k * s; return U(p[0] + nu * c, p[1] + nv * c, p[2] * .6 + Math.sin(a) * r * .86 * k * K) }
  { const R = []; for (let i = 0; i <= N; i++) { const h = []; for (let j = 0; j <= M; j++) { const q = diem(i / N, j / M * TAU); h.push([q.x, q.y, q.z]) } R.push(h) }
    const bung = j => { const a = j / M * TAU; return Math.cos(a) < -.6 }, w = M + 1, nong = new T.Color(B2), dam = new T.Color(A)
    m.them(luoi(R), (x, y, z, k) => { const j = k % w, a = j / M * TAU, c = Math.cos(a); return bung(j) ? nong.clone().lerp(new T.Color('#fff2c8'), .35) : dam.clone().multiplyScalar(.78 + .22 * Math.abs(c)).lerp(new T.Color(C2), c > .8 ? .35 : 0) }, k => { const i = k / w | 0, j = k % w; return [dai[i] * (bung(j) ? 7 : 8.5), j / M * 12, bung(j) ? 2 : 1, .15 + .85 * i / N] }) }
  // led viền lưng, viền bụng và các hàng vảy phía mặt đường
  const doc = (a, c, k, st, to, k2 = 1.02) => chuoi(Array.from({ length: 41 }, (_, i) => diem(i / 40, a, k2)), c, k, st, to)
  doc(0, A, 1.05, .07, 1.35); doc(PI, A, 1, .075, 1.3); doc(PI * .7, B2, .6, .12, .9)
  { const n = DT ? 25 : 32; for (let i = 1; i < n; i++) for (let j = 0; j < 4; j++) { const t = i / n * .93, a = .42 + (j + (i % 2) * .5) * .43, d = .028; if (a > 2.1) continue; chuoi([-1, -.5, 0, .5, 1].map(e => diem(t + d * .55 * (1 - e * e) - d * .3, a + e * .2, 1.03)), j % 2 ? A : B2, .5, .085, .85) } }
  // vây lưng hình ngọn lửa ngả về đuôi
  { const n = DT ? 15 : 21; for (let i = 0; i < n; i++) { const t = .06 + .86 * i / n, { r } = kh(t), g = diem(t, 0, .96), h = diem(t, 0, 2).sub(diem(t, 0, 1)).normalize().add(diem(t + .02, 0).sub(diem(t, 0)).normalize().multiplyScalar(.75)).normalize(), l = (.2 + r * .55) * K, b = l * .75
      m.them(la(g, h, H(0, 0, 1), l, b, { doan: 4, map: .62, xoe: .28 * dir }), (x, y, z, k) => k > 8 ? toi(C2, 1.15) : toi(C2, .8), [0, 0, 0, .15 + .85 * t])
      chuoi([diem(t - .012, 0, 1), g.clone().addScaledVector(h, l * .55).add(H(.03, .03, 0)), g.clone().addScaledVector(h, l * 1.02), g.clone().addScaledVector(h, l * .45).add(H(-.05, -.02, 0)), diem(t + .024, 0, 1)], C2, .95, .085, 1.05) } }
  // đuôi xoè nhiều ngọn
  { const g = U(...giua(.985)), T5 = [[-.35, .95, .9], [-.75, .62, 1.15], [-1, .15, 1.35], [-.8, -.35, 1], [-.35, -.75, .7]]
    T5.forEach(([x, y, l], i) => { const h = H(x, y).normalize(); m.them(la(g, h, H(0, 0, 1), l * .8, .3, { doan: 5, map: .55, xoe: (i % 2 ? .22 : -.22), cong: .06 * (i - 2) }), (a, b, c, k) => k > 9 ? C2 : B2, [0, 0, 0, 1]); const q = g.clone().addScaledVector(h, l * .8), b = H(-y, x).normalize().multiplyScalar(.13); chuoi([g, g.clone().lerp(q, .5).add(b), q, g.clone().lerp(q, .45).sub(b), g], C2, 1, .085, 1.15) }) }
  // bốn chân: đùi có vảy, khuỷu có mồng lửa, bàn chân bốn vuốt quặp
  for (const [t, huong] of [[.17, 1], [.56, .7]]) for (const ben of [1, -1]) {
    const { p, r } = kh(t), a = U(p[0], p[1] - r * .45, ben * r * .75 * K), kh1 = a.clone().add(H(-.3 * huong, -.34, .16 * ben)), co = kh1.clone().add(H(.36, -.3, .08 * ben)), w = .15 + .85 * t
    m.them(ongCong([a, a.clone().lerp(kh1, .5).add(H(-.05, .04, .05 * ben)), kh1, kh1.clone().lerp(co, .5), co], q => .16 * (1 - q * .62) + .03 * Math.sin(q * PI), sl(10), 8), A, k => [(k / 8 | 0) * .8, k % 8 * .75, 1, w])
    m.them(la(kh1, H(-.8, .45, .2 * ben), H(0, .2, 1), .42, .2, { doan: 4, map: .55, xoe: .2 }), C2, [0, 0, 0, w])
    for (let i = 0; i < 4; i++) { const g = (i - 1.35) * .5, h = i === 3 ? H(-.75, -.35, .1 * ben) : H(Math.cos(g) * .9, -.12, Math.sin(g) * .75), q = co.clone().addScaledVector(h, .16).add(H(0, .05)), e = co.clone().addScaledVector(h, .27).add(H(0, -.09)); m.them(ongCong([co, q, e], s => .045 * (1 - s) + .012, sl(6), 6), (x, y, z, k) => k > 20 ? TRANG : A, [0, 0, 0, w]); if (ben > 0) chuoi([co, q, e], B2, 1.1, .08, 1.05) }
    if (ben > 0) { const x = H(-.07, 0, .16); chuoi([a, kh1.clone().add(x), co].map(q => q.clone()), A, 1, .075, 1.2); chuoi([a.clone().add(H(.2, .02, .04)), kh1.clone().add(H(.17, .06, .08)), co.clone().add(H(.06, .03, .05))], A, .8, .085, 1.05) }
  }
  // ===== đầu =====
  // mặt cắt: [u, tâm v, nửa rộng, cao trên, sâu dưới]
  const lof = (S, mau, n = DT ? 14 : 20, muot = DT ? 2 : 3) => { const R = [], cr = (i, k, t) => { const a = S[Math.max(0, i - 1)][k], b = S[i][k], c = S[i + 1][k], d = S[Math.min(S.length - 1, i + 2)][k]; return .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t) }
    for (let i = 0; i < S.length - 1; i++) for (let e = 0; e < muot + (i === S.length - 2 ? 1 : 0); e++) { const s = [0, 1, 2, 3, 4].map(k => cr(i, k, e / muot)), h = []; for (let j = 0; j < n; j++) { const a = j / n * TAU, c = Math.cos(a), q = Math.sin(a); const p = U(s[0], s[1] + (c > 0 ? s[3] * c ** .9 : -s[4] * (-c) ** .55), s[2] * Math.sign(q) * Math.abs(q) ** .85 * K); h.push([p.x, p.y, p.z]) } R.push(h) }
    m.them(luoi(R, true), (x, y, z, k) => mau(k % n / n * TAU), k => [0, 0, 0, .05]) }
  lof([[-.22, .1, .27, .3, .3], [.0, .2, .36, .32, .36], [.2, .28, .38, .32, .2], [.42, .3, .34, .3, .1], [.62, .28, .28, .2, .07], [.84, .27, .25, .14, .06], [1.02, .28, .26, .17, .06], [1.16, .29, .2, .15, .05], [1.24, .3, .06, .05, .03]], a => Math.cos(a) < -.72 ? '#b01d18' : Math.cos(a) > .72 ? toi(B2, .95) : A)
  lof([[-.12, -.1, .22, .12, .2], [.12, -.17, .26, .07, .15], [.4, -.24, .24, .05, .1], [.68, -.24, .22, .05, .09], [.9, -.18, .19, .05, .09], [1.02, -.13, .07, .03, .04]], a => Math.cos(a) > .6 ? '#b01d18' : A)
  // lưỡi, răng, môi
  m.them(la(U(.25, -.13), H(1, .12), H(0, 1), .98, .22, { doan: 5, map: .5, cong: .16, long: .25 }), '#ff5a48', [0, 0, 0, 0])
  for (const s of [1, -1]) {
    for (let i = 0; i < 7; i++) { const u = .38 + i * .12, d = i === 5 ? .19 : i === 1 ? .13 : .075; m.them(ongCong([U(u, .24, s * .235 * K), U(u + .01, .24 - d * .6, s * .24 * K), U(u - .02, .24 - d, s * .225 * K)], q => .032 * (1 - q) + .004, 3, 5), TRANG); if (i < 6) m.them(ongCong([U(u + .02, -.2, s * .19 * K), U(u + .03, -.2 + (i === 4 ? .15 : .065), s * .2 * K)], q => .028 * (1 - q) + .004, 2, 5), TRANG) }
    m.them(ongCong([U(.12, .12, s * .37 * K), U(.38, .22, s * .345 * K), U(.62, .235, s * .28 * K), U(.86, .22, s * .255 * K), U(1.04, .22, s * .26 * K), U(1.2, .26, s * .13 * K)], .034, sl(14), 6), C2)
    m.them(ongCong([U(.1, -.06, s * .3 * K), U(.4, -.2, s * .25 * K), U(.7, -.2, s * .225 * K), U(.92, -.14, s * .18 * K), U(1.02, -.12, s * .06 * K)], .03, sl(12), 6), C2)
    // lỗ mũi, má xoáy
    m.them(new T.SphereGeometry(.13, 10, 7).scale(.8, .75, 1.05).translate(...U(1.06, .37, s * .15 * K).toArray()), B2); m.them(new T.SphereGeometry(.055, 8, 6).translate(...U(1.13, .36, s * .2 * K).toArray()), '#5a120c')
    // mắt lồi, tròng xanh, con ngươi; mí và mày cuộn
    const e = U(.5, .46, s * .3 * K), hm = H(.42, .12, s).normalize(); m.them(new T.SphereGeometry(.155, DT ? 12 : 16, DT ? 9 : 12).translate(e.x, e.y, e.z), '#ffffff')
    for (const [r, z, c] of [[.095, .1, C2], [.052, .135, '#120c0a']]) { const q = e.clone().addScaledVector(hm, z); m.them(new T.SphereGeometry(r, 10, 7).scale(1, 1, 1).translate(q.x, q.y, q.z), c) }
    m.them(ongCong([U(.7, .42, s * .27 * K), U(.62, .6, s * .33 * K), U(.44, .64, s * .36 * K), U(.26, .55, s * .4 * K), U(.1, .66, s * .46 * K)], q => .062 * (1 - q * .75), sl(12), 6), C2)
    // tai, mồng lửa quanh má thành bờm hai lớp
    m.them(la(U(.12, .42, s * .36 * K), H(-.7, .5, s * .7), H(.3, .3, s), .42, .24, { doan: 4, map: .6, cong: -.1 }), A)
    const nb = DT ? 9 : 13; for (let lop = 0; lop < 2; lop++) for (let i = 0; i < nb; i++) { const a = -.25 + i / (nb - 1) * 2.9, c = Math.cos(a), q = Math.sin(a), dg = .48 + .16 * ((i * 7 + lop * 3) % 5) / 4 - lop * .1, g = U(-.02 - lop * .16, .14 + .32 * c, s * .34 * q * K), h = H(-.82, .62 * c + .12, s * (.6 * Math.max(.1, q))); m.them(la(g, h, H(.4, .5 * c, s * (.3 + q)), dg * K * .8, .2, { doan: DT ? 3 : 5, map: .5, cong: .1, xoe: .22 * (i % 2 ? 1 : -1) }), (x, y, z, k) => k > (DT ? 5 : 8) ? (lop ? C2 : B2) : A, [0, 0, 0, .12]); if (s > 0 && !lop) { const d = g.clone().addScaledVector(h, dg * K * .78), b = H(.05, .1); chuoi([g, g.clone().lerp(d, .5).add(b), d], i % 2 ? C2 : B2, .85, .09, 1.05) } }
    // sừng nai hai nhánh vút về sau
    const g0 = U(.2, .56, s * .2 * K), g1 = U(-.02, .84, s * .3 * K), g2 = U(-.36, 1.02, s * .4 * K), g3 = U(-.72, 1.08, s * .42 * K); m.them(ongCong([g0, g1, g2, g3], q => .062 * (1 - q * .85), sl(14), 7), C2); m.them(ongCong([g1, U(.02, 1.06, s * .33 * K), U(-.08, 1.24, s * .36 * K)], q => .042 * (1 - q * .85), sl(8), 6), C2); m.them(ongCong([g2, U(-.4, 1.2, s * .44 * K), U(-.54, 1.32, s * .47 * K)], q => .034 * (1 - q * .85), sl(7), 6), C2)
    if (s > 0) { chuoi([g0, g1, g2, g3].map(q => q.clone().add(H(0, 0, .07))), C2, 1, .075, 1.3); chuoi([g1, U(.02, 1.06, .46), U(-.08, 1.24, .5)], C2, 1, .08, 1.2); chuoi([g2, U(-.4, 1.2, .62), U(-.54, 1.32, .66)], C2, 1, .08, 1.2) } else chuoi([g0, g1, g2, g3], C2, .55, .11, 1.05)
    // râu mép dài lượn
    const ra = [U(1.05, .22, s * .24 * K), U(1.32, .34, s * .42 * K), U(1.5, .14, s * .5 * K), U(1.42, -.18, s * .54 * K), U(1.6, -.42, s * .56 * K), U(1.5, -.68, s * .5 * K)]; m.them(ongCong(ra, q => .028 * (1 - q * .7), sl(22), 5), C2); if (s > 0) chuoi(ra, C2, 1, .08, 1.15)
  }
  // râu cằm
  for (let i = 0; i < 5; i++) m.them(la(U(.42 + i * .1, -.32, (i % 2 ? 1 : -1) * .05 * i / 2), H(-.35 + i * .1, -1), H(0, 0, 1), .42 + .08 * (i % 3), .15, { doan: 4, map: .5, xoe: i % 2 ? .25 : -.25 }), i % 2 ? B2 : C2)
  // led viền mặt phía đường
  { const s = K; chuoi([U(-.1, .5, .28 * s), U(.18, .62, .27 * s), U(.42, .62, .3 * s)], A, 1.05); chuoi([U(.62, .5, .24 * s), U(.84, .42, .2 * s), U(1.04, .47, .16 * s), U(1.22, .36, .1 * s), U(1.24, .27, .1 * s)], A, 1.1); chuoi([U(1.22, .24, .13 * s), U(1.02, .2, .28 * s), U(.7, .21, .29 * s), U(.38, .2, .37 * s), U(.12, .08, .4 * s), U(.16, -.1, .33 * s), U(.4, -.22, .28 * s), U(.7, -.22, .25 * s), U(.92, -.15, .2 * s), U(1.03, -.1, .05 * s)], C2, 1.05); chuoi([U(1.0, -.2, .1 * s), U(.72, -.33, .16 * s), U(.4, -.34, .2 * s), U(.12, -.3, .24 * s), U(-.1, -.26, .25 * s)], A, 1); chuoi(Array.from({ length: 13 }, (_, i) => U(.5 + .125 * Math.cos(i / 12 * TAU), .46 + .125 * Math.sin(i / 12 * TAU), .335 * s + .06)), '#ffffff', 1.25, .06, 1.05); chuoi([U(.3, -.12, .12), U(.7, -.06, .13), U(1.1, .02, .1), U(1.24, .12, .06)], '#ff3b2a', 1, .08); chuoi([U(.68, .6, .47), U(.44, .7, .5), U(.24, .62, .55), U(.08, .72, .62)], C2, 1, .07, 1.25) }
  m.xong([U(.6, .3, .3), diem(.4, 0, 1), diem(.95, 0, 1)])
  // ===== bè tre và cọc đỡ, giữ đúng chỗ bè cũ =====
  const fr = q => zc + dir * q, y = WR + .1, TRE = '#a98f4e'
  for (let i = 0; i < 5; i++) { const x = RXX - .56 + i * .28; limb('tron', V(x, y, fr(1.45)), V(x + .02, y, fr(-8.7)), .075, .062, i % 2 ? TRE : '#97803f', 8); if (!DT) for (let q = 1; q > -8.5; q -= .7) add('tron', new T.TorusGeometry(.073, .008, 4, 10).translate(x, y, fr(q + i * .1)), '#7d6933') }
  for (let q = 1.2; q > -8.6; q -= 1.35) limb('tron', V(RXX - .68, y + .09, fr(q)), V(RXX + .68, y + .09, fr(q)), .035, .035, '#8c7640', 6)
  for (const t of [.05, .2, .34, .5, .66, .84]) { const p = diem(t, PI, .9); for (const s of [-1, 1]) limb('kim', V(RXX + s * .4, y + .08, p.z), V(p.x + s * .06, p.y, p.z), .02, .016, '#5a5148', 5) }
  for (const s of [-.62, .62]) chuoi([V(RXX + s, y + .13, fr(1.3)), V(RXX + s, y + .13, fr(-8.6))], A, .7, .16, 1)
  nhay.tam.value.copy(V(RXX, yc, 0).applyMatrix4(KHUNG)); nhay.truc.value.copy(V(0, 0, 1).transformDirection(KHUNG))
}

// ===== hình bát quái: viền tám cạnh, tám quẻ như bản cũ, thái cực hai nửa, đặt trên bè =====
export const batQuaiDen = D => {
  const { DT, led, add, limb, RXX, WY: WR, L } = D, m = new May(D), KHUNG = L.cur.clone(), yc = WR + 2.3, U = (u, v, w = 0) => V(RXX - w, yc + v, -u)
  const duong = (P, c, k = 1, st = .07, to = 1.3, w = .09) => { for (let j = 0; j < P.length - 1; j++) { const a = U(...P[j], w), b = U(...P[j + 1], w), n = Math.max(1, Math.round(a.distanceTo(b) / st)), q = new T.Color(c).multiplyScalar(k); for (let i = 0; i <= n; i++) led.push([a.clone().lerp(b, i / n).applyMatrix4(KHUNG), q, .022 * to]) } }
  const oc = r => Array.from({ length: 9 }, (_, i) => { const a = PI / 8 + i * PI / 4; return [r * Math.cos(a), r * Math.sin(a)] }), ci = (x, y, r, a, b, n = 30) => Array.from({ length: n + 1 }, (_, i) => { const t = a + (b - a) * i / n; return [x + r * Math.cos(t), y + r * Math.sin(t)] })
  // tấm phẳng dày từ đường viền
  const tam = (P, w0, day, c) => { const g = new T.ExtrudeGeometry(new T.Shape(P.map(p => new T.Vector2(...p))), { depth: day, bevelEnabled: false, curveSegments: 4 }), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const q = U(p.getX(i), p.getY(i), w0 + p.getZ(i)); p.setXYZ(i, q.x, q.y, q.z) } m.them(g, c) }
  // mặt nền tám cạnh ghép tám múi đậm nhạt
  const O8 = oc(1.5), I8 = oc(.8); for (let i = 0; i < 8; i++) tam([I8[i], O8[i], O8[i + 1], I8[i + 1]], -.04, .08, i % 2 ? '#7a1510' : '#8f1b13'); tam(oc(.8).slice(0, 8), -.04, .08, '#5f120e')
  // khung viền nổi
  for (const [r, d, c] of [[1.54, .05, '#e0a92c'], [1.4, .028, '#d3301f'], [.8, .035, '#e0a92c']]) { const P = oc(r); for (let i = 0; i < 8; i++) for (const w of [.05, -.05]) m.them(ongCong([U(...P[i], w), U(...P[i + 1], w)], d, 1, 6), c) }
  for (const p of oc(1.54).slice(0, 8)) m.them(new T.SphereGeometry(.085, 10, 7).translate(...U(...p, 0).toArray()), '#ffd23a')
  ;[1.55, 1.45, .78].forEach(r => duong(oc(r), '#ff2a1a'))
  const QUE = [[1, 1, 1], [0, 1, 1], [0, 1, 0], [0, 0, 1], [0, 0, 0], [1, 0, 0], [1, 0, 1], [1, 1, 0]]
  QUE.forEach((q, i) => { const a = PI / 2 - i * PI / 4, c = Math.cos(a), s = Math.sin(a); q.forEach((b, j) => { const r = .92 + j * .16, P = (t, e = 0) => [(r + e) * c - t * s, (r + e) * s + t * c]; (b ? [[-.27, .27]] : [[-.27, -.05], [.05, .27]]).forEach(z => { for (const w of [.04, -.08]) tam([P(z[0], -.045), P(z[1], -.045), P(z[1], .045), P(z[0], .045)], w, .04, '#f2b62a'); duong([P(z[0] + .02), P(z[1] - .02)], '#ffd23a', 1.1, .06, 1.2, .1) }) }) })
  // thái cực: nửa trắng bằng vải sáng, nửa đỏ giữ vật liệu đèn cũ để chương Giăng đèn ẩn hiện được
  const nua = g => [...ci(0, 0, .6, PI / 2, PI * 1.5, 24), ...ci(0, -.31, .31, -PI / 2, -PI * 1.5, 16), ...ci(0, .31, .31, -PI / 2, PI / 2, 16)].map(p => g ? [-p[0], -p[1]] : p)
  tam(nua(1), -.07, .14, '#fff2d8'); for (const w of [.075, -.075]) { const g = new T.ShapeGeometry(new T.Shape(nua(0).map(p => new T.Vector2(...p)))), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const q = U(p.getX(i), p.getY(i), w); p.setXYZ(i, q.x, q.y, q.z) } add('den', g, '#c8180f') }
  for (const w of [.09, -.09]) for (const [y, c] of [[.31, '#fff2d8'], [-.31, '#c8180f']]) m.them(new T.SphereGeometry(.09, 12, 8).scale(.35, 1, 1).translate(...U(0, y, w).toArray()), c)
  m.them(new T.TorusGeometry(.64, .035, 6, DT ? 28 : 44).rotateY(PI / 2).translate(RXX, yc, 0), '#ffd23a')
  duong(ci(0, 0, .62, 0, TAU, 40), '#fff', 1, .08); duong([...ci(0, .31, .31, PI / 2, -PI / 2, 14), ...ci(0, -.31, .31, PI / 2, PI * 1.5, 14)], '#fff', 1, .08); duong(ci(0, .31, .1, 0, TAU, 9), '#fff', 1.2, .06, 1.1, .12); duong(ci(0, -.31, .1, 0, TAU, 9), '#ff2a1a', 1.2, .06, 1.1, .12)
  // mồng lửa quanh viền
  for (let i = 0; i < 16; i++) { const a = PI / 8 * i + PI / 16, r = i % 2 ? 1.5 : 1.46, g = U(r * Math.cos(a), r * Math.sin(a)), h = V(0, Math.sin(a), -Math.cos(a)); m.them(la(g, h, V(-1, 0, 0), .24, .2, { doan: 3, map: .5, xoe: .2 }), i % 2 ? '#ff8a2a' : '#ffc53a') }
  m.xong([U(1.45, 0, .1), U(0, 1.0, .1), U(.6, 0, .1)])
  const y = WR + .1; for (let i = 0; i < 6; i++) limb('tron', V(RXX - .6 + i * .24, y, -1.85), V(RXX - .6 + i * .24, y, 1.85), .07, .062, i % 2 ? '#a98f4e' : '#97803f', 8)
  for (const z of [-1.5, 0, 1.5]) limb('tron', V(RXX - .75, y + .09, z), V(RXX + .75, y + .09, z), .035, .035, '#8c7640', 6)
  for (const u of [-.7, .7]) { limb('kim', V(RXX, y, u), V(RXX, yc - 1.35, u * .85), .035, .03, '#6a5148', 6); for (const s of [-1, 1]) limb('kim', V(RXX + s * .55, y + .08, u), V(RXX, yc - 1.2, u * .85), .018, .018, '#6a5148', 5) }
}
