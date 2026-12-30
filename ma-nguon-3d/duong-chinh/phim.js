// Máy quay dùng chung cho phim giới thiệu làng (dau.js) và mở đầu chương (mo_chuong.js).
// Mỗi cảnh: {giay, p:[[x,y,z],...] đường máy đi, n:[[x,y,z],...] đường điểm nhìn, sd:[s,d] chỗ đặt người chơi (để bóng, đèn, nước theo),
//  nhip:1 chương chạy thật | 0 chương đứng yên nhưng lửa cờ vẫn động | bỏ trống: không chạy chương, canh(): dựng cảnh lúc màn tối
//  (trả về hàm thì chờ tới khi hàm đó cho true), moi(dt,t): việc mỗi khung trước khi chương chạy, fov,
//  tc:[{x,z,r,th,ph},{...}] cảnh nhìn toàn làng, tu: cảnh tự điều khiển máy quay,
//  tha: không giữ các hẹn giờ của chương ở cảnh này (chương tự chuyển cảnh bằng hẹn giờ)}
import * as D from './main.js'
const { T, V } = D
const TOI = .3                       // giây, màn tối dần trước khi sang cảnh
const muot = u => u * u * (3 - 2 * u)

// thả các hẹn giờ đang giữ
export const nhaGio = () => { window.DUNG = false; window.HANG.splice(0).forEach(f => f()) }

export const taoPhim = ({ k, toanCanh, toi, sangCanh, het, giuGio = true }) => {
  const cam = k.cam, tay = new Set(), P = V(0, 0, 0), N = V(0, 0, 0)
  let ds = [], i = -1, ke = 0, t = 0, pha = '', dem = 0, chan = null, duong = null, fov0 = cam.fov
  const may = () => {}               // giữ chỗ trong k.may để trời và chi tiết xa đi theo máy quay
  const man = document.getElementById('man')
  const cong = l => l.map(x => typeof x === 'function' ? x() : x).map(a => a.isVector3 ? a.clone() : V(...a))
  const duongDi = l => l.length === 1 ? () => l[0] : l.length === 2 ? (u, r) => r.lerpVectors(l[0], l[1], u) : (c => (u, r) => c.getPoint(u, r))(new T.CatmullRomCurve3(l, false, 'centripetal'))

  // giấu tay, đuốc, đồ gắn trước máy quay
  const anTay = () => { for (const o of cam.children) if (o.visible && !o.isLight) { o.visible = false; tay.add(o) } }
  const hienTay = () => { for (const o of tay) o.visible = true; tay.clear() }

  // dựng cảnh thứ j, gọi lúc màn đang tối
  const dung = j => {
    const c = ds[i = j]
    t = 0; dem = 0
    if (giuGio) c.tha ? nhaGio() : window.DUNG = true
    chan = c.canh ? c.canh() : null
    if (typeof chan !== 'function') chan = null
    if (c.sd) k.diToi(c.sd[0], c.sd[1], c.sd[2] || 0)
    duong = null
    sangCanh && sangCanh(j)
  }
  // đặt máy quay theo cảnh đang chạy
  const dat = () => {
    const c = ds[i], x = Math.min(1, t / c.giay), u = x * .45 + muot(x) * .55, du = Math.max(0, t - c.giay)
    if (c.tu) return
    if (c.tc) {
      const [a, b] = c.tc, o = {}
      for (const q in a) o[q] = a[q] + (b[q] - a[q]) * u
      o.th += du * .012
      toanCanh().dat(o)
      return
    }
    if (!duong) duong = [duongDi(cong(c.p)), duongDi(cong(c.n))]
    P.copy(duong[0](u, P)); N.copy(duong[1](u, N))
    // hết cảnh mà còn giữ hình (sau thẻ giới thiệu): lắc rất nhẹ cho khỏi đứng hình
    if (du) { const a = N.clone().sub(P).normalize(), r = Math.sin(du * .22) * .22; P.x += -a.z * r; P.z += a.x * r }
    cam.position.copy(P); cam.lookAt(N)
    const f = (c.fov || 58)
    if (Math.abs(cam.fov - f) > .01) { cam.fov = f; cam.updateProjectionMatrix() }
    cam.updateMatrixWorld(true)
  }
  const buoc = (dt, chay) => {
    const c = ds[i]
    k.khoa = true
    if (!k.may) k.may = may
    if (pha === 'toi') { t += dt; dem += dt; if (dem >= TOI && (!chan || chan())) { pha = 'cho'; dung(ke); return } }
    if (pha === 'cho') { if (chan && !chan()) return; chan = null; pha = 'am'; dem = 0 }
    if (pha === 'am' && ++dem > 3 && (!man.classList.contains('co') || c.tc || c.tu)) { pha = 'quay'; t = ds[i].thu ? ds[i].giay * ds[i].thu : 0; toi(false) }
    if (pha === 'quay' && !(c.thu && t >= c.giay * c.thu)) t += dt
    if (c && !chan) {
      c.moi && c.moi(dt, t)
      if (c.nhip !== undefined) chay(c.nhip * dt)
      if (!k.may) k.may = may
      dat()
      anTay()
      if (pha === 'quay' && t >= c.giay - TOI * .8 && !c.dung) { if (i < ds.length - 1) sang(i + 1); else { pha = 'giu'; het && het() } }
      else if (pha === 'giu') t += dt
    }
  }
  // chuyển sang cảnh j: tối màn rồi dựng
  const sang = j => { if (pha === 'toi' && ke === j) return; ke = j; dem = 0; pha = 'toi'; toi(true) }
  return {
    get i() { return pha === 'toi' ? ke : i }, get pha() { return pha }, get ban() { return !!chan }, get t() { return t },
    // bắt đầu quay danh sách cảnh, từ cảnh j; màn phải đang tối sẵn
    quay(l, j = 0) { ds = l.map(c => ({ ...c })); fov0 = cam.fov; if (giuGio) window.DUNG = true; k.gioiThieu = buoc; k.khoa = true; toi(true); pha = 'cho'; dung(j) },
    sang,
    // giữ nguyên cảnh đang quay, không sang cảnh sau nữa
    giu() { if (pha === 'quay' || pha === 'am' || pha === 'cho') ds[i].dung = true; else if (pha === 'toi') ds[ke].dung = true },
    // thử: đứng ở cảnh j, phần u của đường máy đi
    dung(j, u) { ds.forEach(c => { c.dung = true }); ds[j].thu = u; sang(j) },
    // trả máy quay lại cho game
    thoi() { k.gioiThieu = null; k.may = null; k.khoa = false; hienTay(); nhaGio(); cam.fov = fov0; cam.updateProjectionMatrix(); pha = ''; i = -1 },
  }
}
