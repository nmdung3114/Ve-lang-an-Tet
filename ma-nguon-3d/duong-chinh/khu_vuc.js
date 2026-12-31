// Khu dựng theo khoảng cách: tới gần mới dựng, đi xa thì bỏ hẳn khỏi bộ nhớ. Mọi khu mới phải khai ở đây.
// dangKy({ma, hop:[x0,z0,x1,z1], gan, xa, dung})
//   hop: hộp bao mặt đất (m, hệ toạ độ làng); gan: còn cách hộp bấy nhiêu mét thì dựng (mặc định 110); xa: quá bấy nhiêu thì bỏ (mặc định gan + 70)
//   dung(khu): hàm thường hoặc function* (mỗi yield nhường một khung hình). Trả về hay để vào khu.G (T.Group) mọi thứ đã dựng.
//   khu.buoc = dt => {...} nếu cần chạy mỗi khung khi khu đang hiện; khu.don = () => {...} dọn phần riêng khi bỏ khu.
//   Vật liệu, ảnh vân dùng chung nhiều khu: đặt userData.chung = true để không bị bỏ.
import * as T from 'three'
export const KHU = []
let c = null
export const dangKy = k => { KHU.push(Object.assign(k, { G: null, may: null, xong: false, gan: k.gan || 110 })); k.xa ||= k.gan + 70; return k }
export const khoiTaoKhu = o => { c = o }
const cach = (h, x, z) => Math.hypot(Math.max(h[0] - x, 0, x - h[2]), Math.max(h[1] - z, 0, z - h[3]))
const ketThuc = k => { k.may = null; k.xong = true; k.G.traverse(m => { if (m.isMesh && !m.isSkinnedMesh) { m.updateMatrixWorld(true) } }); c.sc.add(k.G); c.quet && c.quet(k.G); k.hienXong && k.hienXong(k) }
const batDau = k => { k.G = new T.Group(); k.G.name = 'khu:' + k.ma; k.xong = false; const r = k.dung(k); if (r && r.next) k.may = r; else { if (r && r.isObject3D && r !== k.G) k.G.add(r); ketThuc(k) } }
const chay = (k, han) => { const t = performance.now(); while (k.may) { const r = k.may.next(); if (r.done) { if (r.value && r.value.isObject3D && r.value !== k.G) k.G.add(r.value); ketThuc(k); return } if (performance.now() - t > han) return } }
export const boKhu = k => {
  if (!k.G) return
  k.don && k.don(k); c.sc.remove(k.G)
  const vl = new Set
  k.G.traverse(m => { if (m.geometry && !m.geometry.userData.chung) m.geometry.dispose(); if (m.isInstancedMesh) m.dispose(); if (m.isSkinnedMesh) m.skeleton.dispose(); for (const x of [].concat(m.material || [])) vl.add(x) })
  // vật liệu, ảnh vân mà chỗ khác trong làng còn dùng (cây, cỏ...) thì để yên
  const con = new Set; c.sc.traverse(o => { for (const m of [].concat(o.material || [])) if (!con.has(m)) { con.add(m); for (const i in m) if (m[i] && m[i].isTexture) con.add(m[i]) } })
  for (const m of vl) { if (m.userData.chung || con.has(m)) continue; for (const i in m) if (m[i] && m[i].isTexture && !m[i].userData.chung) { if (!con.has(m[i])) m[i].dispose() }; m.dispose() }
  k.G = k.may = null; k.xong = false; k.buoc = null
}
// dựng ngay mọi khu quanh điểm (gọi khi nhảy tới nơi khác, sau màn tối)
export const denNgay = (x, z) => { for (const k of KHU) if (cach(k.hop, x, z) < Math.min(k.gan, 60)) { if (!k.G) batDau(k); chay(k, 1e9) } }
let hen = 0
export const buocKhu = (dt, x, z) => {
  hen -= dt
  if (hen <= 0) { hen = .4; for (const k of KHU) { const d = cach(k.hop, x, z); if (!k.G && d < k.gan && !KHU.some(q => q.may)) { batDau(k); break } if (k.G && d > k.xa) boKhu(k) } }
  for (const k of KHU) { if (k.may) chay(k, 4); else if (k.xong && k.buoc) k.buoc(dt) }
}
