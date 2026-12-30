// Việc "Thắp hương" ở nghĩa trang liệt sĩ: châm ba nén, vái ba vái, cắm vào lư đá, đứng lặng một lúc. Không có lời khấn.
import * as D from './main.js'
import { LU, N } from './nghia_trang_ls.js'
import { gioAo } from './bo_dung_cho.js'
import { nenHuong } from './c8_dong.js'
import { khoi, lua } from './c4_nha.js'
import { tayMinh } from './c3_chung.js'
import { VIEC, MOI_KHUNG, NV } from './dang_ky.js'
const { T, PI, V, sc } = D

const kep = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), muot = x => { x = kep(x); return x * x * (3 - 2 * x) }
const DUNG = N(0, 0, 47.9), NHIN = N(0, 1.5, 55.5), LEN = N(0, 6.8, 55.5) // chỗ đứng, chỗ nhìn, tấm biển trên đài
const DAU_HUONG = V(LU.x, 1.05, LU.z)
let o = null, t = -1, k = null, cu = null

// dựng tay, nén hương, khói, lửa; chỉ làm khi cần tới lần đầu
const dung = () => {
  o = { g: new T.Group(), tay: tayMinh('#2f3f52'), nen: nenHuong(3), khoiTay: khoi(4, 0xe6e4de), lua: null, cam: [], khoiLu: khoi(D.Q.has('dt') ? 5 : 8, 0xdedcd6), dom: [] }
  o.g.add(o.tay, o.nen, o.khoiTay)
  o.lua = lua(gioAo, .05, .09)
  o.g.add(o.lua)
  const m = new T.MeshBasicMaterial({ color: 0xff5a1c })
  for (let i = 0; i < 3; i++) { const q = new T.Mesh(new T.SphereGeometry(.0065, 6, 5), m); o.dom.push(q); o.g.add(q) }
  o.g.visible = false
  o.khoiLu.position.set(LU.x, 1.35, LU.z)
  o.khoiLu.visible = false
  sc.add(o.g, o.khoiLu)
}

// bắt đầu: khóa bước chân, đứng ngay ngắn trước lư hương
export const thapHuong = k_ => {
  if (t >= 0) return
  if (!o) dung()
  k = k_
  t = 0
  cu = { p: k.cam.position.clone(), q: k.cam.quaternion.clone() }
  k.khoa = true
  k.viec('')
  k.noi('Bạn châm ba nén hương.', 3.4)
}

const LOI = [[3.6, 'Bạn cúi đầu trước đài.', 4.6], [9.4, 'Hương cắm xuống, khói lên thẳng.', 3.6], [13, 'Gió nhẹ đi qua những hàng mộ.', 3.6]]
const HET = 17
const Q0 = new T.Quaternion(), M4 = new T.Matrix4(), LENN = V(0, 1, 0)

// mỗi khung hình: máy quay, tay, hương, khói theo mốc thời gian
const chay = (dt, ctx) => {
  gioAo.value += dt
  if (!o) return
  const g = gioAo.value
  if (o.khoiLu.visible) o.khoiLu.buoc(g, 2.4, .5, .34, .13)
  if (t < 0) return
  const t0 = t
  t += dt
  for (const [m, chu, giay] of LOI) if (t0 < m && t >= m) k.noi(chu, giay)
  const cam = k.cam
  if (NV.v && NV.v.hien) NV.v.hien(false) // nhìn bằng mắt mình cho trang nghiêm
  // ba vái từ giây 3,8 tới 8,6; một lần cúi đầu sau khi cắm hương
  const vai = t > 3.8 && t < 8.6 ? Math.pow(Math.sin(((t - 3.8) / 1.6 % 1) * PI), 1.4) : 0
  const cui = t > 11 && t < 15 ? muot((t - 11) / 1.2) * muot((15 - t) / 1.2) : 0
  const camXuong = t > 8.6 && t < 11 ? muot((t - 8.6) / .9) * muot((11 - t) / .8) : 0
  const vao = muot(t / 1.4), nhinLen = muot((t - 15) / 1.2)
  const p = V(DUNG.x, 1.6, DUNG.z).lerp(V(LU.x, 1.6, LU.z), camXuong * .34)
  p.y -= vai * .16 + cui * .1 + camXuong * .12
  const d = NHIN.clone().lerp(V(LU.x, 1.05, LU.z), Math.max(vai * .8, camXuong, cui * .75)).lerp(LEN, nhinLen)
  M4.lookAt(p, d, LENN)
  Q0.setFromRotationMatrix(M4)
  cam.position.lerpVectors(cu.p, p, vao)
  cam.quaternion.slerpQuaternions(cu.q, Q0, vao)
  cam.updateMatrixWorld()
  const huong = (x, y, z) => V(x, y, z).applyQuaternion(cam.quaternion), cho = (x, y, z) => huong(x, y, z).add(cam.position)
  // hai bàn tay chắp, kẹp nén hương; sau khi cắm thì chắp tay không
  const hien = muot((t - .8) / .8) * (1 - muot((t - 15.2) / .9)), daCam = t > 9.7
  const giu = cho(0, -.215 - .5 * (1 - hien), -.55), tayP = giu.clone().lerp(DAU_HUONG.clone().add(V(0, .1, 0)), camXuong)
  o.g.visible = true
  o.nen.visible = true
  o.nen.position.copy(daCam ? V(DAU_HUONG.x, DAU_HUONG.y, DAU_HUONG.z) : tayP.clone().add(huong(0, camXuong ? -.05 : 0, 0)))
  o.nen.quaternion.setFromEuler(new T.Euler(daCam ? 0 : -.12 - vai * .5, daCam ? 0 : cam.rotation.y, 0, 'YXZ'))
  if (daCam) o.nen.rotation.set(0, 0, 0)
  o.tay.visible = hien > .02
  const tron = (a, b) => a + (b - a) * camXuong // lúc cắm hương thì tay vươn ngang, không chạm thành lư
  const e = daCam && camXuong < .05 ? .026 : .03
  o.tay.dat(0, tayP.clone().add(huong(-e, .03, .02)), tayP.clone().add(huong(-.18, tron(-.31, .06), tron(.2, .42))))
  o.tay.dat(1, tayP.clone().add(huong(e, .04, .02)), tayP.clone().add(huong(.18, tron(-.31, .06), tron(.2, .42))))
  // đầu hương bén lửa, đỏ, có khói
  const chayR = t > 2.4, P = V(0, 0, 0)
  o.nen.updateMatrixWorld(true)
  for (let i = 0; i < 3; i++) { o.nen.dau(i, P); o.dom[i].position.copy(P); o.dom[i].visible = chayR && hien > .02 || daCam }
  o.lua.visible = t > 1.5 && t < 2.8
  if (o.lua.visible) { o.lua.position.copy(P).add(V(0, .03, 0)); o.lua.quaternion.copy(cam.quaternion) }
  o.khoiTay.visible = chayR
  if (chayR) { o.khoiTay.position.copy(P); o.khoiTay.buoc(g, daCam ? 1.5 : .6, daCam ? .3 : .12, .42, .2) }
  if (daCam) o.khoiLu.visible = true
  if (t > HET) {
    // trả lại lối đi; ba nén hương vẫn cháy trong lư
    t = -1
    k.khoa = false
    o.tay.visible = o.lua.visible = false
    k.noi('')
    if (NV.v && NV.v.hien) NV.v.hien(!!ctx && ctx.goc === 3)
  }
}
MOI_KHUNG.push(chay)
window.THAP_HUONG = { bat: thapHuong, buoc: chay, dang: () => t >= 0 } // để chạy thử, và để khung gọi khi cần

VIEC.push({
  gan: (s, d, p) => t < 0 && !!p && Math.hypot(p.x - LU.x, p.z - LU.z) < 4.2,
  chu: 'Thắp hương',
  lam: thapHuong
})
