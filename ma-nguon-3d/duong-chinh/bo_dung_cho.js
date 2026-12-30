// Bộ đồ dựng dùng chung cho khu chợ, đền Đông, ủy ban, nghĩa trang: biển chữ gộp một ảnh, mái đao, bụi cây tròn, trắc bách diệp
import * as D from './main.js'
const { T, PI, V, M, I, sc, add, limb, box, TM } = D

// điện thoại thì vẽ ít chi tiết hơn
export const NHE = D.Q.has('dt') || matchMedia('(pointer:coarse)').matches

// dãy số ngẫu nhiên riêng cho từng tệp, không đụng tới dãy chung
export const taoSo = hat => {
  let h = hat
  const r = () => (h = h * 16807 % 2147483647) / 2147483647
  return { r, rg: (a, b) => a + (b - a) * r(), ch: a => a[r() * a.length | 0] }
}
const so = taoSo(4123)

// ---------- biển chữ: mọi biển vẽ chung vào một tấm ảnh lớn để chỉ tốn một lượt vẽ ----------
const CO = NHE ? 1536 : 2048
const NET = NHE ? 34 : 52 // số điểm ảnh trên một mét biển
const ANH = document.createElement('canvas')
ANH.width = ANH.height = CO
const BUT = ANH.getContext('2d')
BUT.fillStyle = '#888'
BUT.fillRect(0, 0, CO, CO)
const VAN = new T.CanvasTexture(ANH)
VAN.colorSpace = T.SRGBColorSpace
VAN.anisotropy = 8
M.biencho = new T.MeshStandardMaterial({ vertexColors: true, roughness: .55, side: 2, map: VAN, emissive: 0xffffff, emissiveMap: VAN, emissiveIntensity: .1 })
let keX = 2, keY = 2, keCao = 0

// tường gạch mộc: viên 21 x 6 cm, mạch vữa xám
M.gachmoc = new T.MeshStandardMaterial({ vertexColors: true, roughness: .95, side: 2, map: D.tex(256, 256, (c, w, h) => {
  c.fillStyle = '#a79d8e'
  c.fillRect(0, 0, w, h)
  for (let j = 0; j < 16; j++) for (let i = -1; i < 6; i++) { const v = so.rg(-34, 26) | 0; c.fillStyle = `rgb(${212 + v},${206 + v},${200 + v})`; c.fillRect(i * 51.2 + (j % 2) * 25.6 + 1.5, j * 16 + 1.5, 48, 13) }
}) })
M.gachmoc.userData.sz = 1.15

// xin một ô trong ảnh lớn rồi vẽ vào đó; trả về khung toạ độ vân
export const oAnh = (w, h, ve, net = 1) => {
  const a = Math.min(CO - 6, Math.round(w * NET * net)), b = Math.round(h * NET * net)
  if (keX + a + 3 > CO) { keX = 2; keY += keCao + 3; keCao = 0 }
  if (keY + b > CO) { console.error('het cho tren anh bien cho'); return [0, 0, .01, .01] }
  BUT.save()
  BUT.beginPath()
  BUT.rect(keX, keY, a, b)
  BUT.clip()
  BUT.translate(keX, keY)
  ve(BUT, a, b)
  BUT.restore()
  const o = [(keX + .5) / CO, 1 - (keY + b - .5) / CO, (keX + a - .5) / CO, 1 - (keY + .5) / CO]
  keX += a + 3
  keCao = Math.max(keCao, b)
  return o
}

// dán ô ảnh lên một tấm phẳng; ry=0 là quay mặt về +z của khung đang dựng
export const danO = (o, w, h, x, y, z, ry = 0, mau = '#ffffff', nghieng = 0) => {
  const g = new T.PlaneGeometry(w, h), u = g.attributes.uv
  for (let i = 0; i < 4; i++) u.setXY(i, o[0] + (o[2] - o[0]) * u.getX(i), o[1] + (o[3] - o[1]) * u.getY(i))
  add('biencho', g.rotateX(nghieng).rotateY(ry).translate(x, y, z), mau, 1)
}

// viết một dòng chữ vừa khít bề ngang
export const dongChu = (c, t, x, y, rong, cao, mau, dam = 800) => {
  let f = cao
  do { c.font = `${dam} ${f}px "Noto Sans",sans-serif`; f *= .94 } while (c.measureText(t).width > rong && f > 4)
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  c.fillStyle = mau
  c.fillText(t, x, y)
}

// biển cửa hàng: o = {nen, chu, phu, mau, mau2, vien, vach (màu dải chân biển), trong (biển trắng không chữ)}
const NHO_BIEN = new Map()
export const bienCho = (x, y, z, w, h, ry, o) => {
  const khoa = JSON.stringify([w, h, o])
  let oBien = NHO_BIEN.get(khoa)
  if (!oBien) {
    oBien = oAnh(w, h, (c, a, b) => {
      c.fillStyle = o.nen
      c.fillRect(0, 0, a, b)
      if (o.vach) { c.fillStyle = o.vach; c.fillRect(0, b * .74, a, b * .26) }
      if (o.trai) { c.fillStyle = o.trai; c.fillRect(0, 0, b * .9, b); c.fillStyle = '#fff'; c.beginPath(); c.arc(b * .45, b * .5, b * .29, 0, 7); c.fill(); c.fillStyle = o.trai; if (/THUỐC/.test(o.chu)) { c.fillRect(b * .39, b * .3, b * .12, b * .4); c.fillRect(b * .25, b * .44, b * .4, b * .12) } else { c.beginPath(); c.arc(b * .45, b * .5, b * .17, 0, 7); c.fill() } }
      if (o.vien) { c.strokeStyle = o.vien; c.lineWidth = Math.max(2, b * .06); c.strokeRect(b * .05, b * .05, a - b * .1, b * .9) }
      const lech = o.trai ? b * .45 : 0
      if (o.trong) { c.strokeStyle = 'rgba(90,100,110,.45)'; c.lineWidth = 2; for (const x of [.32, .66]) { c.beginPath(); c.moveTo(a * x, 0); for (let i = 1; i < 9; i++) c.lineTo(a * x + (i * 37 % 11 - 5) * .8, b * i / 8); c.stroke() } for (let i = 0; i < 18; i++) { c.fillStyle = `rgba(120,130,140,${.05 + i % 4 * .03})`; c.fillRect(i * 53 % a, 0, 3 + i % 5, b * (.2 + i % 7 * .1)) } }
      if (o.chu) dongChu(c, o.chu, a / 2 + lech, b * (o.phu ? .4 : .53), (a - lech * 2) * .86, b * (o.phu ? .46 : .6), o.mau || '#fff')
      if (o.phu) dongChu(c, o.phu, a / 2 + lech, b * .8, (a - lech * 2) * .8, b * .19, o.mau2 || o.mau || '#fff', 600)
    })
    NHO_BIEN.set(khoa, oBien)
  }
  danO(oBien, w, h, x, y, z, ry, o.sang || '#ffffff')
}

// ---------- mái đao: bốn mái dốc lõm, góc hất lên, bờ nóc và diềm xanh xám ----------
// o = {ry, up độ hất góc, noc tỉ lệ bờ nóc, mau ngói, vien màu diềm, rong:true vẽ đôi rồng chầu}
export const maiDao = (x, y, z, w, d, h, o = {}) => {
  const { ry = 0, up = .35, noc = .5, mau = '#b5503a', vien = '#8fa3b0' } = o
  const N = NHE ? 6 : 10, K = NHE ? 2 : 4, q = new T.Matrix4().makeRotationY(ry).setPosition(x, y, z)
  // điểm trên mái: mặt i, t dọc diềm -1..1, v từ diềm lên nóc
  const diem = (i, t, v) => {
    const a = w / 2 + (w / 2 * noc - w / 2) * v, b = d / 2 * (1 - v), n = up * Math.pow(Math.abs(t), 4) * (1 - v) * (1 - v), cao = h * Math.pow(v, 1.3) + n, loe = 1 + .04 * Math.pow(Math.abs(t), 4) * (1 - v)
    return i < 2 ? [t * a * loe, cao, (i ? -1 : 1) * b * loe] : [(i === 2 ? 1 : -1) * a * loe, cao, t * b * loe]
  }
  for (let i = 0; i < 4; i++) {
    const n = i < 2 ? N : Math.max(4, N - 2), p = [], u = [], r = [], l = i < 2 ? w : d
    for (let j = 0; j < n; j++) {
      const t0 = j / n * 2 - 1, t1 = (j + 1) / n * 2 - 1
      for (let k = 0; k < K; k++) {
        const v0 = k / K, v1 = (k + 1) / K, A = diem(i, t0, v0), B = diem(i, t1, v0), C = diem(i, t1, v1), E = diem(i, t0, v1)
        const uv = (t, v) => [t * l / 2 / 2.6, v * Math.hypot(d / 2, h) / 2.6]
        for (const [P, U] of [[A, uv(t0, v0)], [B, uv(t1, v0)], [C, uv(t1, v1)], [A, uv(t0, v0)], [C, uv(t1, v1)], [E, uv(t0, v1)]]) { p.push(...P); u.push(...U) }
      }
      const A = diem(i, t0, 0), B = diem(i, t1, 0), H = .16
      r.push(...A, ...B, B[0], B[1] - H, B[2], ...A, B[0], B[1] - H, B[2], A[0], A[1] - H, A[2])
    }
    const g = new T.BufferGeometry()
    g.setAttribute('position', new T.Float32BufferAttribute(p, 3))
    g.setAttribute('uv', new T.Float32BufferAttribute(u, 2))
    add('ngoi', g.applyMatrix4(q), mau, 1)
    const g2 = new T.BufferGeometry()
    g2.setAttribute('position', new T.Float32BufferAttribute(r, 3))
    add('da', g2.applyMatrix4(q), vien)
  }
  add('tuong', new T.PlaneGeometry(w * .97, d * .97).rotateX(PI / 2).translate(0, -.04, 0).applyMatrix4(q), '#cfc6b2')
  const Q = (a, b, c) => V(a, b, c).applyMatrix4(q)
  // bờ nóc, bờ guột và đầu đao cong
  add('da', new T.BoxGeometry(w * noc + .2, .2, .16).translate(0, h + .06, 0).applyMatrix4(q), vien)
  for (const a of [-1, 1]) for (const b of [-1, 1]) {
    const m = [0, .3, .65, 1].map(v => { const P = diem(b > 0 ? 0 : 1, a, v); return Q(P[0], P[1] + .05, P[2]) })
    const e = Q(a * (w / 2 * 1.04 + .24), up + .3, b * (d / 2 * 1.04 + .24)), f = Q(a * (w / 2 + .12), up + .52, b * (d / 2 + .12))
    limb('da', m[0], m[1], .07, .07, vien, 5)
    limb('da', m[1], m[3], .07, .07, vien, 5)
    limb('da', m[0], e, .08, .05, vien, 5)
    limb('da', e, f, .05, .015, vien, 5)
  }
  for (const a of [-1, 1]) limb('da', Q(a * w * noc / 2, h + .1, 0), Q(a * (w * noc / 2 + .16), h + .5, 0), .1, .03, vien, 5)
  if (o.rong) {
    const l = w * noc / 2
    for (const a of [-1, 1]) {
      const P = [[.92, .2], [.72, .55], [.56, .22], [.4, .5], [.26, .34], [.17, .62]].map(([i, j]) => Q(a * l * i, h + j, 0))
      for (let i = 0; i < 5; i++) limb('da', P[i], P[i + 1], .075 - i * .004, .07 - i * .004, vien, 5)
      for (let i = 0; i < 4; i++) limb('da', P[i], P[i].clone().setY(P[i].y + .3), .05, .01, vien, 4)
    }
    limb('da', Q(0, h + .1, 0), Q(0, h + .42, 0), .12, .16, vien, 7)
    limb('da', Q(0, h + .42, 0), Q(0, h + .92, 0), .15, .01, vien, 6)
  }
}

// ---------- cây cảnh nhân bản: khối trong sẫm, lá phủ ngoài ----------
const toMau = (g, c) => {
  g = g.index ? g.toNonIndexed() : g
  g.deleteAttribute('uv')
  if (!g.attributes.normal) g.computeVertexNormals()
  const n = g.attributes.position.count, a = new Float32Array(n * 3), k = new T.Color(c)
  for (let i = 0; i < n; i++) a.set([k.r, k.g, k.b], i * 3)
  g.setAttribute('color', new T.BufferAttribute(a, 3))
  return g
}
export const gopMau = ds => D.mergeGeometries(ds.map(([g, c]) => toMau(g, c)))
const MLA = new T.MeshStandardMaterial({ vertexColors: true, roughness: .75, side: 2 })
// phủ lá quanh một mặt tròn xoay: r(v) bán kính theo độ cao v 0..1
const phuLa = (n, cao, r, co, mau) => {
  const ds = [], n0 = V(0, 0, 1)
  for (let i = 0; i < n; i++) {
    const v = so.r(), a = i * 2.4, R = r(v), g = new T.CircleGeometry(co * so.rg(.6, 1), 4).scale(1, so.rg(.5, .8), 1)
    const h = V(Math.cos(a) + so.rg(-.35, .35), (r(Math.max(0, v - .05)) - r(Math.min(1, v + .05))) / (.1 * cao) + .35 + so.rg(-.3, .4), Math.sin(a) + so.rg(-.35, .35)).normalize()
    g.applyQuaternion(new T.Quaternion().setFromUnitVectors(n0, h)).rotateY(so.rg(-.3, .3)).translate(R * Math.cos(a), v * cao, R * Math.sin(a))
    ds.push([g, so.ch(mau)])
  }
  return ds
}
const cau = v => Math.sqrt(Math.max(0, 1 - (v * 1.7 - .7) ** 2))
// bụi dâm bụt cắt tròn trước ủy ban
export const gBuiTron = (() => {
  const g = new T.SphereGeometry(1, NHE ? 9 : 13, NHE ? 6 : 9)
  g.scale(1.12, .92, 1.12).translate(0, .66, 0)
  const ds = [[g, '#2f5a28'], ...phuLa(NHE ? 190 : 340, 1.6, v => 1.17 * cau(v), .2, ['#3f7a33', '#4f8f3d', '#366b2d', '#66a34a', '#2f5f29'])]
  for (let i = 0; i < 5; i++) { const a = i * 1.9, v = .3 + .12 * i; ds.push([new T.OctahedronGeometry(.075).translate(1.2 * cau(v) * Math.cos(a), v * 1.6, 1.2 * cau(v) * Math.sin(a)), '#d3202c']) }
  return gopMau(ds)
})()
// trắc bách diệp, tùng tháp dọc tường nghĩa trang
export const gTung = (() => {
  const r = v => .72 * Math.pow(1 - v, .7) * (v < .12 ? .5 + v * 4 : 1) + .03
  const g = new T.ConeGeometry(.62, 4.3, 7, 1).translate(0, 2.4, 0)
  return gopMau([[g, '#1f3a1f'], [new T.CylinderGeometry(.09, .12, .6, 5).translate(0, .3, 0), '#5c4a38'], ...phuLa(NHE ? 90 : 170, 4.6, r, .3, ['#35602f', '#2b5229', '#44743a', '#3a6a35']).map(([q, c]) => [q.translate(0, .3, 0), c])])
})()
// chậu cúc vàng ngày Tết
export const gCuc = (() => {
  const ds = [[new T.CylinderGeometry(.2, .15, .3, 8).translate(0, .15, 0), '#a4533a'], [new T.SphereGeometry(.27, 7, 5).scale(1, .75, 1).translate(0, .44, 0), '#4d7a35']]
  for (let i = 0; i < (NHE ? 20 : 34); i++) { const v = (i + .5) / (NHE ? 20 : 34), a = i * 2.4, q = Math.acos(1 - v * 1.1); ds.push([new T.OctahedronGeometry(.075).scale(1.1, .7, 1.1).translate(.3 * Math.sin(q) * Math.cos(a), .48 + .25 * Math.cos(q), .29 * Math.sin(q) * Math.sin(a)), i % 4 ? '#f2bd1c' : '#ffd84a']) }
  return gopMau(ds)
})()

// đặt nhiều bản của một hình: ds là các ma trận thế giới; chia theo ô 60 m để máy bỏ qua phần khuất
// xa: quá khoảng này (mét, tính từ tâm ô) thì thôi vẽ, dùng cho đồ nhỏ
export const nhanBan = (g, ds, { mat = MLA, bong = !NHE, o = 60, mau, xa } = {}) => {
  const nhom = new Map()
  for (const m of ds) { const e = m.elements, k = Math.round(e[12] / o) + ',' + Math.round(e[14] / o); nhom.has(k) || nhom.set(k, []); nhom.get(k).push(m) }
  const ra = []
  for (const l of nhom.values()) {
    const m = new T.InstancedMesh(g, mat, l.length)
    l.forEach((x, i) => { m.setMatrixAt(i, x); mau && m.setColorAt(i, x.mau || new T.Color(1, 1, 1)) })
    m.castShadow = bong
    m.receiveShadow = true
    m.computeBoundingSphere()
    if (xa) {
      const tam = m.boundingSphere.center.clone(), lop = new T.LOD()
      lop.position.copy(tam)
      m.position.copy(tam).negate()
      lop.addLevel(m, 0)
      lop.addLevel(new T.Object3D(), xa)
      lop.updateMatrixWorld(true)
      sc.add(lop)
    } else sc.add(m)
    ra.push(m)
  }
  return ra
}

// ---------- khoét thêm ao vào nền đất chung ----------
export const khoetAo = ds => {
  const nen = sc.children.find(o => o.isMesh && o.geometry.type === 'ShapeGeometry' && o.material.map === M.dat.map)
  const hinh = nen.geometry.parameters.shapes
  const h = Array.isArray(hinh) ? hinh[0] : hinh
  for (const P of ds) h.holes.push(new T.Path(P.map(([x, z]) => new T.Vector2(x, -z))))
  const g = new T.ShapeGeometry(h), P = g.attributes.position, u = g.attributes.uv
  for (let i = 0; i < P.count; i++) u.setXY(i, P.getX(i) / 5, P.getY(i) / 5)
  nen.geometry.dispose()
  nen.geometry = g
}

// mặt ao: nước sẫm, càng nhìn xiên càng ánh màu trời, có gợn nhẹ
const GIO = { value: 0 }
export const nuocAo = (hinh, y, mau = 0x2c3a30) => {
  const m = new T.MeshStandardMaterial({ color: mau, roughness: .22, metalness: .1 })
  m.onBeforeCompile = s => {
    s.uniforms.gioAo = GIO
    s.vertexShader = 'varying vec3 vTG;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vTG=(modelMatrix*vec4(position,1.)).xyz;')
    s.fragmentShader = 'uniform float gioAo;varying vec3 vTG;\n' + s.fragmentShader.replace('#include <normal_fragment_begin>', `#include <normal_fragment_begin>
      vec2 gn=vec2(sin(vTG.x*2.1+gioAo*1.1+sin(vTG.z*1.3))+.5*sin(vTG.z*5.3-gioAo*1.7),cos(vTG.z*2.4-gioAo*.9+sin(vTG.x*1.7))+.5*sin(vTG.x*4.7+gioAo*1.4))*.012;
      normal=normalize(normal+(viewMatrix*vec4(gn.x,0.,gn.y,0.)).xyz);`)
      .replace('#include <opaque_fragment>', `vec3 nx=normalize(cameraPosition-vTG);float xien=pow(1.-max(nx.y+gn.x*2.,0.),3.);
      outgoingLight=mix(outgoingLight,outgoingLight*.4+irradianceTroi*vec3(.5,.56,.58),xien*.55);
      #include <opaque_fragment>`)
      .replace('void main() {', 'vec3 irradianceTroi;\nvoid main() {')
      .replace('#include <lights_fragment_begin>', '#include <lights_fragment_begin>\n #if NUM_HEMI_LIGHTS > 0\n irradianceTroi=hemisphereLights[0].skyColor*.32;\n #else\n irradianceTroi=vec3(.3);\n #endif')
  }
  const o = new T.Mesh(new T.ShapeGeometry(new T.Shape(hinh.map(([x, z]) => new T.Vector2(x, -z)))).rotateX(-PI / 2), m)
  o.position.y = y
  o.receiveShadow = true
  sc.add(o)
  return o
}
export const gioAo = GIO
