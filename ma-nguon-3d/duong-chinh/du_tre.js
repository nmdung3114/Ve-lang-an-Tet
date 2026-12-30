// Cây đu tre trên đảo giữa ao vuông: dựng một lần, có mặt quanh năm. Hội làng (c7_ao.js) và lúc đi dạo dùng chung hình và cách nhún này
import * as D from './main.js'
import { q, E, TAM_DU } from './cuoi_lang_so.js'
const { T, PI, V, limb, ball, box, sc } = D, { E1, E2 } = E
let hat = 23
// số ngẫu nhiên riêng, không đụng dãy số chung
const rn = () => (hat = (hat * 16807) % 2147483647) / 2147483647, rg = (a, b) => a + (b - a) * rn(), lay = a => a[rn() * a.length | 0]
const gop = f => D.mergeGeometries(D.mau1(f))

export const DU = V(q(...TAM_DU)[0], 0, q(...TAM_DU)[1]) // tâm đu
export const FW = V(-.1326 * E1[0] - .991 * E2[0], 0, -.1326 * E1[1] - .991 * E2[1]).normalize() // hướng đu bay tới: nhìn về làng
export const RT = V(-FW.z, 0, FW.x), HX = 6.9 // hướng dọc xà; độ cao xà ngang
export const TREN = 82 * PI / 180 // góc cao nhất, gần ngang xà
// điểm cách tâm đu f mét về phía làng, r mét dọc xà, cao y
export const td = (f, r, y = 0) => V(DU.x + FW.x * f + RT.x * r, y, DU.z + FW.z * f + RT.z * r)

// ----- dựng theo ảnh du-tre: mỗi bên ba cây tre chụm đầu, rơm quấn chỗ giao, xà tre ngang, hai cần đu, bàn đứng gỗ đỏ
const TRE = '#d2b268', TR2 = '#c39f55', ROM = '#cfa95a', mVat = new T.MeshStandardMaterial({ vertexColors: true, roughness: .82, side: 2 })
// một cây tre có mắt
const tre = (a, b, r1, r2, c = TRE) => {
  limb('tron', a, b, r1, r2, c, 9)
  const n = Math.floor(a.distanceTo(b) / .62)
  for (let i = 1; i < n; i++) {
    const p = a.clone().lerp(b, i / n), r = r1 + (r2 - r1) * i / n, d = b.clone().sub(a).normalize().multiplyScalar(.022)
    limb('tron', p.clone().sub(d), p.clone().add(d), r * 1.13, r * 1.13, '#a98a48', 8)
  }
}
const du = new T.Group(); du.position.copy(DU); du.rotation.y = Math.atan2(-RT.z, RT.x)
export const duN = new T.Group() // phần đu đưa: hai cần, bàn đứng, người
{
  const khung = gop(() => {
    for (const s of [-1, 1]) {
      const d = V(s * 2.15, HX + .02, 0)
      for (const [bx, bz, l] of [[3.9, -2.7, .13], [3.9, 2.7, .13], [2.35, -.5, .1]]) {
        const a = V(s * bx, -.15, bz), v = d.clone().add(V(s * (bx > 3 ? -.02 : .12), 0, Math.sign(bz) * .1)).sub(a), b = a.clone().addScaledVector(v, 1.17)
        tre(a, b, l, l * .72, bx > 3 ? TRE : TR2)
      }
      ball('tron', V(s * 2.17, HX - .13, 0), .4, ROM, [1.05, .62, 1.05], 11)
      for (let i = 0; i < 46; i++) {
        const a = rn() * 6.28, r = rg(.3, .42), y = HX - .13 + rg(-.2, .2)
        limb('tron', V(s * 2.17 + Math.cos(a) * r * .6, y + .05, Math.sin(a) * r * .6), V(s * 2.17 + Math.cos(a) * (r + rg(.08, .24)), y - rg(.05, .32), Math.sin(a) * (r + rg(.08, .24))), .014, .006, lay(['#e0c077', '#c9a24e', '#b8924a']), 3)
      }
      for (const y of [-.22, .02]) D.add('tron', new T.TorusGeometry(.36, .025, 5, 14).rotateX(PI / 2).translate(s * 2.17, HX - .13 + y, 0), '#8a6a2e')
    }
    tre(V(-3.5, HX + .12, 0), V(3.5, HX + .02, 0), .105, .085)
    // chốt gỗ và dây buộc chỗ treo cần đu
    for (const s of [-.42, -.28, .28, .42]) limb('tron', V(s, HX + .3, -.05), V(s, HX - .28, .05), .035, .03, '#8a6238', 6)
    limb('tron', V(-.6, HX - .16, .09), V(.6, HX - .16, .09), .035, .035, TR2, 6)
    limb('tron', V(-.6, HX - .16, -.09), V(.6, HX - .16, -.09), .035, .035, TR2, 6)
    for (const s of [-.36, .36]) D.add('tron', new T.TorusGeometry(.13, .03, 5, 12).rotateY(PI / 2).translate(s, HX + .06, 0), '#2f6b4a')
  })
  const m = new T.Mesh(khung, mVat); m.castShadow = true; du.add(m)
  duN.position.y = HX - .05
  const lb = duN.lb = HX - .75
  const can = new T.Mesh(gop(() => {
    for (const s of [-1, 1]) { tre(V(s * .34, .02, 0), V(s * .33, -lb, 0), .026, .022); limb('tron', V(s * .33, -lb - .06, 0), V(s * .33, -lb + .1, 0), .05, .05, '#5e2018', 7) }
    box('tron', .86, .05, .3, 0, -lb, 0, '#a8281e')
    for (const z of [.15, -.15]) box('tron', .88, .03, .05, 0, -lb - .02, z, '#7a1c14')
    limb('tron', V(-.4, -.12, 0), V(.4, -.12, 0), .03, .03, '#8a6238', 6)
  }), mVat); can.castShadow = true; duN.add(can); du.add(duN)
  // người làng đang đu (chỉ hiện trong hội), và đôi tay đôi chân của mình
  duN.ng = new T.Mesh(gop(() => D.nguoi(0, 0, PI, { ao: '#c23a2c', quan: '#efe8d6', y: -lb + .02, tay: 1, hd: [[-.33, 1.35, .02], [.33, 1.35, .02]] })), mVat); duN.ng.visible = false; duN.add(duN.ng)
  duN.ta = new T.Mesh(gop(() => {
    for (const s of [-1, 1]) {
      box('tron', .06, .12, .05, s * .362, -lb + 1.2, .012, '#d9a27c')
      for (let i = 0; i < 4; i++) { box('tron', .082, .024, .026, s * .34, -lb + 1.156 + i * .029, -.034, '#dda883'); box('tron', .024, .024, .06, s * .302, -lb + 1.156 + i * .029, -.008, '#d59c75') }
      limb('tron', V(s * .375, -lb + 1.19, .03), V(s * .41, -lb + 1.12, .14), .03, .036, '#d9a27c', 9)
      limb('tron', V(s * .405, -lb + 1.13, .12), V(s * .5, -lb + 1.0, .5), .05, .08, '#7b4a2c', 9)
      limb('tron', V(s * .12, -lb + .06, 0), V(s * .12, -lb + .62, -.1), .055, .075, '#efe8d6', 8)
      ball('tron', V(s * .12, -lb + .06, -.05), .06, '#5a4a3a', [1, .75, 1.9], 7)
    }
  }), mVat); duN.ta.visible = false; duN.add(duN.ta)
  sc.add(du)
}

// ----- một lượt đu. x: {k, noi, sang, reo, cheo, hung, xong, hoi?}; hoi=true là đang giữa hội, có bà con reo
export const taoLuot = x => {
  const { k } = x, R = { t: 0, th: .05, w: 0, bien: 0, nua: 0 }
  let fov = 0
  // mở rộng góc nhìn khi đu, trả lại khi xuống
  const datFov = f => { if (f) { fov = fov || k.cam.fov; k.cam.fov = f } else if (fov) { k.cam.fov = fov; fov = 0 } k.cam.updateProjectionMatrix() }
  // bước lên bàn đu, trao hai nút nhún
  const len = () => {
    R.xem = 0; duN.ng.visible = false; duN.ta.visible = true; R.th = .05; R.w = .5; R.t = 3
    k.noi('Bấm “Nhún tới” khi đu lao lên trước, “Nhún lui” khi lùi về sau.', 7)
    k.haiNut('Nhún lui', 'Nhún tới', (b, xuong) => xuong && nhun(b))
  }
  const nhun = b => {
    if (R.xong || R.xem) return
    const h = R.w >= 0 ? 1 : -1
    if (b !== h && Math.abs(R.w) > .12) { R.w *= .985; R.sai = (R.sai || 0) + 1; if (R.sai === 4) k.noi('Chờ nút sáng lên rồi hãy nhún.', 3); return }
    if (R.nh === h) return
    R.nh = h; R.sai = 0
    const he = R.th * h <= .06 ? 1 : .55, G2 = 9.8 / 5.6, E = R.w * R.w / 2 + G2 * (1 - Math.cos(R.th)), a = Math.min(TREN + .02, Math.acos(Math.max(-1, 1 - E / G2)) + .125 * he), e = 2 * G2 * (Math.cos(R.th) - Math.cos(a))
    R.w = h * Math.sqrt(Math.max(R.w * R.w, e)); R.nhun = 1; x.cheo(.045)
    if (R.bien > 45 * PI / 180) x.reo(.05 + .05 * R.bien, .9)
  }
  const buoc = dt => {
    R.t += dt
    if (R.xem) { R.th = .95 * Math.sin(R.t * 1.2); duN.rotation.x = R.th; return }
    const n = 4, h = dt / n
    for (let i = 0; i < n; i++) {
      const w0 = R.w
      R.w += (-9.8 / 5.6 * Math.sin(R.th) - .018 * R.w) * h
      if (R.cham) R.w *= 1 - h * R.cham
      R.th += R.w * h
      if (w0 * R.w < 0) { R.bien = Math.abs(R.th); R.nh = 0; R.nua++; if (R.t > 5 && !R.cham && R.bien < .2) R.w += Math.sign(R.w || 1) * .1; if (R.cao && !R.cham) R.sauCao = (R.sauCao || 0) + 1 }
      if (Math.abs(R.th) > TREN + .03) { R.th = Math.sign(R.th) * (TREN + .03); R.w *= -.02 }
    }
    const b = Math.max(R.bien, Math.abs(R.th))
    if (!R.xong) {
      k.thanh(Math.min(1, R.bien / TREN), R.bien < .35 ? 'Mới nhún' : R.bien < .8 ? 'Đu bay cao dần' : R.bien < 1.2 ? 'Cao hơn mái nhà' : 'Sắp ngang xà')
      x.hung(.35 + .6 * Math.min(1, b / 1.3))
      const hh = R.w >= 0 ? 1 : -1
      x.sang(R.t > 3.4 && R.nh !== hh && R.th * hh < .1 ? hh : 0)
      for (const [g, c] of [[.62, x.hoi ? 'Nhún khéo lắm, đu bay qua đầu người xem rồi.' : 'Nhún khéo lắm, đu bay qua ngọn chuối rồi.'], [1.02, 'Cao hơn mái nhà rồi! Thấy cả làng kia kìa.']]) if (R.bien > g && !R['m' + g]) { R['m' + g] = 1; k.noi(c, 4); x.reo(.12, 2) }
      if (R.bien > TREN - .06) { R.xong = 1; R.cao = 1; k.haiNut(null); x.sang(0); k.thanh(null); x.hung(1); x.reo(.26, 4); x.trong(); k.noi('Ngang xà rồi! Cả làng ở dưới chân mình.', 7) }
    } else {
      if (!R.cham && (R.sauCao || 0) < 4 && R.bien > .5 && R.w) R.w += Math.sign(R.w) * dt * .03
      if (R.sauCao >= 4 && !R.cham) { R.cham = .32; k.noi('Đu chậm dần rồi. Lần sau rủ thêm người đu cùng.', 5) }
      if (R.cham && !R.nut && R.bien < .5) { R.nut = 1; R.cham = .7; k.viec('Xuống đu', x.xong) }
    }
    R.nhun = Math.max(0, (R.nhun || 0) - dt * 2.2); duN.rotation.x = R.th
  }
  // máy quay: lúc đầu đứng dưới sân nhìn lên, sau đó là mắt người đứng trên bàn đu
  const may = () => {
    if (R.xem) { const e = R.t / 4.6, p = td(-9.5 + e * 2, -8.5 + e * 3, 2.2 + e * .8); k.cam.position.copy(p); k.cam.lookAt(DU.x, 3.7, DU.z); return }
    const r = duN.lb - 1.52 + .16 * Math.sin(PI * (R.nhun || 0)), th = R.th, o = .5, c = Math.cos(th), s = Math.sin(th), p = td(s * r - c * o, 0, HX - .05 - c * r - s * o)
    k.cam.position.copy(p)
    const ng = .2 * th - .1 - (R.xong && th > .6 ? .05 : 0), nx = .05 * Math.sin(R.t * .5) + (R.xong ? .12 * Math.sin(R.t * .45) : 0), d = FW.clone().multiplyScalar(Math.cos(ng)).addScaledVector(RT, nx)
    d.y = Math.sin(ng); k.cam.lookAt(p.x + d.x, p.y + d.y, p.z + d.z)
  }
  datFov(k.cam.aspect > 1.9 ? 64 : 68); k.may = may
  // xem: đứng dưới ngắm một nhịp rồi mới lên (trong hội)
  if (x.hoi) { R.xem = 1; duN.ng.visible = true; duN.ta.visible = false; k.noi('Đu tre dựng trên đảo giữa ao vuông cuối làng.', 4.4) } else len()
  return { R, len, nhun, buoc, dung() { datFov(0); duN.ta.visible = false; x.sang(0) } }
}
// đu đưa nhẹ khi không có ai: v=1 là có người làng đang đu
export const lacKhong = (t, v) => { duN.rotation.x = v ? .72 * Math.sin(t * 1.18) : .035 * Math.sin(t * 1.25) + .015 * Math.sin(t * .6) }
