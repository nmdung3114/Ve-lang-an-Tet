// Máy đánh bi-a: tìm bi và lỗ thẳng nhất, thử trước vài lực, rồi lệch tay một chút cho giống người.
import { LO, BK, DAI, NGANG, chep, danh, chayHet, datDuoc } from './bida_vl.js'
import { hopLe, nhomCua } from './bida_luat.js'
const thoang = (b, x0, z0, x1, z1, tru, tru2) => {
  const ex = x1 - x0, ez = z1 - z0, L = ex * ex + ez * ez || 1e-9
  for (const q of b.bi) if (!q.roi && q.so !== tru && q.so !== tru2) { let k = ((q.x - x0) * ex + (q.z - z0) * ez) / L; k = k < 0 ? 0 : k > 1 ? 1 : k; if (Math.hypot(q.x - x0 - ex * k, q.z - z0 - ez * k) < 2 * BK * .985) return false }
  return true
}
// các đường ăn bi thẳng từ chỗ bi cái (cx, cz), tốt nhất đứng đầu
export function timDuong(v, b, cx = b.bi[0].x, cz = b.bi[0].z) {
  const ra = []
  for (const q of b.bi) if (hopLe(v, b, q.so)) for (let i = 0; i < 6; i++) {
    const l = LO[i], dx0 = l.x - l.nx * .02 - q.x, dz0 = l.z - l.nz * .02 - q.z, d1 = Math.hypot(dx0, dz0), ax = dx0 / d1, az = dz0 / d1
    const vao = ax * l.nx + az * l.nz; if (vao < (l.goc ? .72 : .6)) continue
    const gx = q.x - ax * 2 * BK, gz = q.z - az * 2 * BK
    if (Math.abs(gx) > DAI - BK || Math.abs(gz) > NGANG - BK) continue
    const ex = gx - cx, ez = gz - cz, d2 = Math.hypot(ex, ez), cat = d2 > .001 ? (ex * ax + ez * az) / d2 : 1
    if (cat < .28 || !thoang(b, q.x, q.z, l.x - l.nx * .06, l.z - l.nz * .06, q.so, 0) || !thoang(b, cx, cz, gx, gz, 0, q.so)) continue
    ra.push({ so: q.so, lo: i, dx: ex, dz: ez, diem: cat * vao / (.35 + d1 * .8 + d2 * .5) , xa: d1 / cat + d2 * .4 })
  }
  return ra.sort((p, q) => q.diem - p.diem)
}
// chọn cú đánh, làm dần từng bước để không khựng hình. khéo từ 0 tới 1
export function* chon(v, b, kheo = .6, rnd = Math.random) {
  const c = b.bi[0]
  if (v.khai) return { dx: 1, dz: (rnd() - .5) * .02, v: 6.6 + rnd() * .8, xn: 0, xd: 0 }
  if (v.tay) { // được đặt bi: thử vài chỗ
    let hay = -1, hx = c.x, hz = c.z
    for (let i = 0; i < 60; i++) { const x = (rnd() * 2 - 1) * (DAI - .12), z = (rnd() * 2 - 1) * (NGANG - .12); if (!datDuoc(b, x, z)) continue; const d = timDuong(v, b, x, z)[0], h = d ? d.diem : 0; if (h > hay) { hay = h; hx = x; hz = z } if (i % 8 === 7) yield }
    c.x = hx; c.z = hz
  }
  const D = timDuong(v, b); let hay = null, diem = -1e9
  const lech = (1 - kheo) * .022 + .0012
  for (const d of D.slice(0, 3)) for (const [h, xd] of [[1, 0], [1.5, -.5], [1.35, .5]]) {
    const V = Math.min(5.5, (.9 + d.xa * .85) * h), t = chep(b); danh(t, d.dx, d.dz, V, 0, xd); chayHet(t, 1 / 260, 14)
    const s = xem(v, b, t) + d.diem * 3; if (s > diem) { diem = s; hay = { dx: d.dx, dz: d.dz, v: V, xn: 0, xd } }
    yield
  }
  if (diem < 0) for (let i = 0; i < 26; i++) { // không có đường thẳng: dò cú chạm đúng bi, kể cả qua băng
    const muc = b.bi.filter(q => hopLe(v, b, q.so)), q = muc[i % muc.length], bang = i > 8 ? i % 4 : -1
    let x = q.x, z = q.z; if (bang === 0) x = 2 * (DAI - BK) - x; else if (bang === 1) x = -2 * (DAI - BK) - x; else if (bang === 2) z = 2 * (NGANG - BK) - z; else if (bang === 3) z = -2 * (NGANG - BK) - z
    const g = Math.atan2(z - c.z, x - c.x) + (rnd() - .5) * .03, V = 1.4 + rnd() * 2.6, t = chep(b)
    danh(t, Math.cos(g), Math.sin(g), V); chayHet(t, 1 / 260, 14)
    const s = xem(v, b, t); if (s > diem) { diem = s; hay = { dx: Math.cos(g), dz: Math.sin(g), v: V, xn: 0, xd: 0 } }
    yield
  }
  const g = Math.atan2(hay.dz, hay.dx) + (rnd() + rnd() + rnd() - 1.5) * lech
  hay.dx = Math.cos(g); hay.dz = Math.sin(g); hay.v *= 1 + (rnd() - .5) * .16 * (1 - kheo)
  return hay
}
function xem(v, b, t) {
  let s = 0; const n = v.nhom[v.luot]
  if (t.bi[0].roi) s -= 60
  if (!hopLe(v, b, t.dau)) s -= 45
  for (const so of t.roi) if (so) { if (so === 8) s += hopLe(v, b, 8) && !t.bi[0].roi ? 200 : -300; else s += !n || nhomCua(so) === n ? 22 : -9 }
  return s
}
