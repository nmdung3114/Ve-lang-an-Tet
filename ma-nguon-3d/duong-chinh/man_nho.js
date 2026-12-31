// Đồ dùng chung cho mấy màn ngắn lúc đi dạo (bắt chuột đồng, nói chuyện với Hoàng): vào ra màn, máy quay dời êm
import * as D from './main.js'
import { em } from './c3_chung.js'
import { NV } from './dang_ky.js'
const { V } = D
export const taoMay = k => {
  let a = null, b = null, t = 1, g = 1, lac = 0
  const nay = () => { const e = em(t); return { p: a.p.clone().lerp(b.p, e), t: a.t.clone().lerp(b.t, e) } }
  return {
    // dời máy tới p, nhìn t trong s giây (0: đặt ngay)
    toi(p, h, s = 1.2) { const c = b && nay(); b = { p: V(...p), t: V(...h) }; a = s && c || b; t = s && c ? 0 : 1; g = s || 1 },
    buoc(dt) { if (!b) return; t = Math.min(1, t + dt / g); lac += dt; const c = nay(); k.cam.position.set(c.p.x + Math.sin(lac * .6) * .006, c.p.y + Math.sin(lac * .9) * .006, c.p.z); k.cam.up.set(0, 1, 0); k.cam.lookAt(c.t); k.cam.updateMatrixWorld() },
    get xong() { return t >= 1 }, bo() { b = a = null }
  }
}
// vào một màn ngắn từ nút việc; m: màn theo bộ khung chương
export const vaoMan = (kk, tao) => { const k = kk || window.LANG.KB.k; k.man(() => { const m = tao(k), tat = m.tat, bat = m.bat; m.bat = () => { k.khoa = true; NV.v && NV.v.hien && NV.v.hien(false); bat() }; m.tat = () => { NV.v && NV.v.hien && NV.v.hien(true); tat() }; window.LANG.KB.vao(m) }, 350) }
export const raMan = (k, m) => k.man(() => { if (window.LANG.KB.cur === m) window.LANG.KB.ra() }, 350)
