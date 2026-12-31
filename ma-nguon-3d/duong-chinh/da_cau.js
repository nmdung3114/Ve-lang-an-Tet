// Tâng cầu ở sân trường cấp 2: vào vòng tròn vạch trắng, bấm Đá cầu, cầu rơi ngang gối thì bấm Tâng. Chỉ đếm số quả, rơi thì đá lại.
import * as D from './main.js'
import { VIEC, MOI_KHUNG } from './dang_ky.js'
import { F, DC } from './c2_truong.js'
const { T, V, PI } = D
const TAM = V(0, 0, 0).applyMatrix4(F(DC.b, DC.u)), G = 5.4, THAP = .22 // trọng lực nhẹ hơn thật cho dễ đỡ
let cau = null, giay = null, dang = false, y = 0, vy = 0, lx = 0, lz = 0, vx = 0, vz = 0, so = 0, daT = 9, k0 = null, quay = 0, ky = 0
try { ky = +localStorage.getItem('tangCau') || 0 } catch (e) { ky = 0 }
const mau = (g, m) => { g = g.index ? g.toNonIndexed() : g; g.deleteAttribute('uv'); const q = new T.Color(m).multiplyScalar(.5), a = new Float32Array(g.attributes.position.count * 3); for (let i = 0; i < a.length; i += 3) { a[i] = q.r; a[i + 1] = q.g; a[i + 2] = q.b } g.setAttribute('color', new T.BufferAttribute(a, 3)); return g }
const dung = () => {
  const l = [mau(new T.CylinderGeometry(.05, .05, .012, 12), '#26262a'), mau(new T.CylinderGeometry(.042, .046, .012, 12).translate(0, .012, 0), '#c8322a'), mau(new T.CylinderGeometry(.014, .02, .05, 8).translate(0, .04, 0), '#e8c02a')]
  for (let i = 0; i < 4; i++) { const a = i * PI / 2, g = new T.PlaneGeometry(.07, .17, 1, 3).translate(0, .085, 0).rotateX(.34).translate(0, .05, .008).rotateY(a); l.push(mau(g, ['#e8486a', '#ffd34a', '#3f9a6a', '#4a8ad0'][i])) }
  cau = new T.Mesh(D.mergeGeometries(l), D.M.tron); cau.scale.setScalar(1.3); cau.castShadow = true
  // bàn chân đưa ra đỡ cầu, chỉ hiện khi nhìn từ mắt mình
  const q = [mau(new T.BoxGeometry(.1, .07, .27).translate(0, 0, -.06), '#f2f2ee'), mau(new T.BoxGeometry(.104, .025, .28).translate(0, -.04, -.06), '#c8322a'), mau(new T.CylinderGeometry(.062, .05, .5, 9).rotateX(.95).translate(0, .16, .26), '#26314a')]
  giay = new T.Mesh(D.mergeGeometries(q), D.M.tron); giay.visible = false
}
const tieng = (f, l, a) => { const o = k0 && k0.loa && k0.loa(); if (!o) return; const c = o.ac, t = c.currentTime, s = c.createOscillator(), g = c.createGain(); s.type = 'triangle'; s.frequency.setValueAtTime(f, t); s.frequency.exponentialRampToValueAtTime(f * .5, t + l); g.gain.setValueAtTime(a, t); g.gain.exponentialRampToValueAtTime(.001, t + l); s.connect(g).connect(o.ra); s.start(t); s.stop(t + l + .02) }
const thoi = chu => { dang = false; D.sc.remove(cau, giay); k0 && k0.noi(chu, 3.2) }
const tung = () => { lx = lz = 0; vx = vz = 0; y = .7; vy = 4.3; daT = 0; so = 0; tieng(260, .09, .25) }
const bam = k => {
  k0 = k
  if (!dang) { if (!cau) dung(); dang = true; D.sc.add(cau, giay); tung(); k.noi('Cầu rơi ngang gối thì bấm Tâng', 2.6); return }
  daT = 0
  if (vy < .6 && y > THAP && y < 1.5) { // đỡ được; càng gần ngang gối cầu bay càng thẳng
    const lech = Math.min(1, Math.abs(y - .62) / .7); so++; vy = 4.15 + Math.random() * .5; vx = -lx * .8 + (Math.random() - .5) * .5 * lech; vz = -lz * .8 + (Math.random() - .5) * .5 * lech; quay = 1
    tieng(230 + Math.random() * 60, .08, .3); k.noi(so % 10 ? so + ' quả' : so + ' quả liền, giỏi quá', 1.6)
  } else tieng(120, .05, .08)
}
const gan = (s, d, p) => !!p && s > 5200 && s < 5330 && Math.hypot(p.x - TAM.x, p.z - TAM.z) < 3.3
VIEC.push({ gan, chu: () => dang ? 'Tâng' : 'Đá cầu', lam: bam })
MOI_KHUNG.push((dt, c) => {
  if (!dang) return
  if (!c.dao || !gan(c.s, c.d, c.p)) { thoi(so ? 'Nghỉ chân, được ' + so + ' quả' : ''); return }
  dt = Math.min(dt, .05); vy -= G * dt; y += vy * dt; lx += vx * dt; lz += vz * dt; daT += dt; quay = Math.max(0, quay - dt * 1.6)
  if (y < .06) { const moi = so > ky; if (moi) { ky = so; try { localStorage.setItem('tangCau', ky) } catch (e) { ky = so } } tieng(90, .12, .2); thoi(so ? 'Rơi rồi, được ' + so + ' quả' + (moi ? ', nhiều nhất từ trước tới giờ' : '. Nhiều nhất ' + ky + ' quả') : 'Rơi rồi, đá lại nhé'); return }
  const cam = c.k.cam, w = cam.rotation.order === 'YXZ' ? cam.rotation.y : c.huong, nha = c.goc === 3 ? .55 : 1.75, X = c.p.x - Math.sin(w) * nha + Math.cos(w) * lx - Math.sin(w) * lz, Z = c.p.z - Math.cos(w) * nha - Math.sin(w) * lx - Math.cos(w) * lz
  cau.position.set(X, y, Z); cau.rotation.set(vy > 0 ? quay * 5 : 0, daT * 3, 0)
  giay.visible = c.goc !== 3 && daT < .32; if (giay.visible) { const u = Math.sin(Math.min(1, daT / .32) * PI); giay.position.set(X + Math.sin(w) * .1, .16 + u * .42, Z + Math.cos(w) * .1); giay.rotation.set(-.25 * u, w, 0, 'YXZ') }
})
window.DA_CAU = { xem: () => ({ dang, so, y, vy, ky }), bam } // để chạy thử
