// Danh sách xe chọn được và chỗ ráp một chiếc: thân, phần quay theo tay lái, hai bánh, đèn, gương, đồng hồ.
import * as T from 'three'
import { Xe, PI, V, den, matKinh, vlXe } from './xe_hinh.js'
import { SH } from './xe_sh.js'
import { AB } from './xe_ab.js'
import { WAVE } from './xe_wave.js'
import { XMEN } from './xe_xmen.js'
import { DAP } from './xe_dap.js'
import { OTO } from './xe_oto.js'
export const XE = [SH, AB, WAVE, XMEN, DAP, OTO]
export const xeTheoMa = m => XE.find(x => x.ma === m) || XE[0]

let mG = null
// mặt gương: chuyển sắc trời xuống đường, dùng chung mọi xe
export const vlGuong = () => mG || (mG = new T.MeshBasicMaterial({ map: (() => { const c = document.createElement('canvas'); c.width = 64; c.height = 48; const g = c.getContext('2d'), q = g.createLinearGradient(0, 0, 0, 48); q.addColorStop(0, '#dfe5ea'); q.addColorStop(.5, '#b9c0bd'); q.addColorStop(.56, '#6f7568'); q.addColorStop(1, '#8b887f'); g.fillStyle = q; g.fillRect(0, 0, 64, 48); g.fillStyle = '#7c796f'; g.beginPath(); g.moveTo(30, 27); g.lineTo(34, 27); g.lineTo(52, 48); g.lineTo(12, 48); g.fill(); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t })() }))

// đồng hồ: canvas nhỏ, chỉ vẽ lại khi số đổi. kieu 'so': màn hình số; 'kim': mặt số có kim
const dongHo = (kieu, max) => {
  const c = document.createElement('canvas'), W = c.width = 192, H = c.height = 96, g = c.getContext('2d'), t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4
  const m = new T.MeshStandardMaterial({ map: t, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: .25, roughness: .35 }), F = (p, s) => { g.font = `${p} ${s}px "Noto Sans",sans-serif` }
  let cu = -1
  const ve = v => {
    v = Math.round(v); if (v === cu) return; cu = v; g.fillStyle = '#0c0e11'; g.fillRect(0, 0, W, H); g.textAlign = 'center'; g.textBaseline = 'middle'
    if (kieu === 'so') {
      g.fillStyle = '#bfd2d6'; g.fillRect(10, 8, W - 20, H - 16); g.fillStyle = '#14191b'; F(700, 50); g.fillText(v, W * .47, H * .5); F(600, 13); g.fillText('km/h', W * .78, H * .64)
      for (let i = 0; i < 7; i++) { g.globalAlpha = i < 5 ? 1 : .18; g.fillRect(18, H - 20 - i * 9, 9, 6) } g.globalAlpha = 1; F(600, 12); g.fillText('E', 34, H - 17); g.fillText('F', 34, H - 71)
      const n = Math.round(v / max * 14); for (let i = 0; i < 14; i++) { g.globalAlpha = i < n ? 1 : .15; g.fillRect(48 + i * 9, 14, 6, 8) } g.globalAlpha = 1
    } else {
      const x = W * .42, y = H * .56, r = 40; g.strokeStyle = '#4d525a'; g.lineWidth = 3; g.beginPath(); g.arc(x, y, r + 2, 0, 7); g.stroke()
      const A = k => (-215 + k * 250) * PI / 180; for (let i = 0; i <= 12; i++) { const a = A(i / 12), l = i % 2 === 0; g.strokeStyle = l ? '#fff' : '#9aa0a8'; g.lineWidth = l ? 2.4 : 1.4; g.beginPath(); g.moveTo(x + r * .96 * Math.cos(a), y + r * .96 * Math.sin(a)); g.lineTo(x + r * .78 * Math.cos(a), y + r * .78 * Math.sin(a)); g.stroke(); if (l) { g.fillStyle = '#fff'; F(700, 10); g.fillText(Math.round(i / 12 * max), x + r * .57 * Math.cos(a), y + r * .57 * Math.sin(a)) } }
      const a = A(Math.min(1, v / max)); g.strokeStyle = '#ff4a30'; g.lineWidth = 3; g.beginPath(); g.moveTo(x - 6 * Math.cos(a), y - 6 * Math.sin(a)); g.lineTo(x + r * .84 * Math.cos(a), y + r * .84 * Math.sin(a)); g.stroke(); g.fillStyle = '#d8dcdf'; g.beginPath(); g.arc(x, y, 4, 0, 7); g.fill()
      g.strokeStyle = '#cfd4da'; g.lineWidth = 2.4; g.beginPath(); g.arc(W * .82, H * .62, 20, PI * 1.12, PI * 1.88); g.stroke(); g.strokeStyle = '#ff4a30'; g.beginPath(); g.moveTo(W * .82, H * .64); g.lineTo(W * .82 + 11, H * .64 - 14); g.stroke(); g.fillStyle = '#fff'; F(700, 10); g.fillText('E', W * .73, H * .72); g.fillText('F', W * .91, H * .72)
      for (const [i, q] of ['#2f8f45', '#3a5aa0', '#2f8f45'].entries()) { g.fillStyle = q; g.beginPath(); g.arc(W * .74 + i * 15, 18, 4, 0, 7); g.fill() }
    }
    t.needsUpdate = true
  }
  ve(0); return { m, ve, bo() { t.dispose(); m.dispose() } }
}

// ráp xe. nhe: bản đỗ xa, một lưới duy nhất. Trả nhóm và các phần cần điều khiển
export const rapXe = (x, iMau = 0, nhe = 0) => {
  const [, c, c2] = x.mau[iMau] || x.mau[0], goc = new T.Group(), than = new T.Group(), lai = new T.Group(), laiR = new T.Group(), kT = new Xe(x.giua, nhe), kL = new Xe(x.giua, nhe), Z = z => z - x.giua; kT.tho = kL.tho = x.tho
  goc.add(than); than.add(lai); lai.add(laiR)
  x.than(kT, c, c2); x.lai(kL, c, c2); than.add(kT.luoi()); if (kL.g.length) laiR.add(kL.luoi())
  const xL = x.laiX || 0, P0 = V(xL, x.truc[0][1], Z(x.truc[0][0])), truc = V(xL, x.truc[1][1], Z(x.truc[1][0])).sub(P0).normalize().negate(); lai.position.copy(P0); laiR.position.copy(P0).negate()
  const bT = x.banhT(nhe), bS = x.banhS ? x.banhS(nhe) : new T.Mesh(bT.geometry, bT.material); bT.position.set(0, x.banh[0], Z(x.truoc)); bS.position.set(0, x.banh[1], Z(x.sauZ)); const banhXe = [bT, bS], chot = []
  if (x.vet) { // bốn bánh: hai bánh trước nằm trong chốt lái
    for (const s of [1, -1]) { const g = new T.Group(); g.position.set(s * x.vet, x.banh[0], Z(x.truoc)); than.add(g); chot.push(g); const m = s > 0 ? bT : new T.Mesh(bT.geometry, bT.material); m.position.set(0, 0, 0); if (s < 0) m.scale.x = -1; g.add(m); s < 0 && banhXe.push(m); const n = s > 0 ? bS : new T.Mesh(bT.geometry, bT.material); n.position.set(s * x.vet, x.banh[1], Z(x.sauZ)); if (s < 0) n.scale.x = -1; than.add(n); s < 0 && banhXe.push(n) }
  } else { laiR.add(bT); than.add(bS) }
  const mP = den('#e9ecef'), mH = den('#a81410'), mXT = den('#c9862a'), mXP = den('#c9862a'), pha = x.den.pha && x.den.pha(mP), hau = x.den.hau && x.den.hau(mH)
  if (pha) (x.den.tren === 'lai' ? laiR : than).add(pha); if (hau) than.add(hau)
  if (!nhe) { const k = new Xe(x.giua); x.den.phaKhung && x.den.phaKhung(k); if (k.g.length) (x.den.tren === 'lai' ? laiR : than).add(k.luoi()) }
  let dh = null
  if (!nhe) {
    if (x.guongTam) for (const s of [1, -1]) laiR.add(matKinh(x.guongP(s), [x.guongTam[0], x.guongTam[1], s * x.guongTam[2]], x.giua, vlGuong()))
    if (x.dongHo) { const [z, y, w, h, ng, kieu = 'so', max = 120] = x.dongHo; dh = dongHo(kieu, max); const m = new T.Mesh(new T.PlaneGeometry(w, h), dh.m), q = new T.Group(); q.position.set(xL, y, Z(z)); q.rotation.set(-ng, PI, 0, 'YXZ'); q.add(m); (x.vet ? than : laiR).add(q) }
  }
  const o = { x, goc, than, lai, laiR, truc, bT, bS, banhXe, chot, mP, mH, mXT, mXP, dh, nhe, tamGiac: 0,
    bo() { goc.removeFromParent(); goc.traverse(m => { if (m.isMesh && m.geometry && !m.geometry.userData.chung) m.geometry.dispose() }); for (const m of [mP, mH, mXT, mXP]) m.dispose(); dh && dh.bo() } }
  x.them && x.them(o, c, nhe, c2)
  goc.traverse(m => { if (m.isMesh) { o.tamGiac += (m.geometry.index ? m.geometry.index.count : m.geometry.attributes.position.count) / 3 } })
  return o
}
export { vlXe }
