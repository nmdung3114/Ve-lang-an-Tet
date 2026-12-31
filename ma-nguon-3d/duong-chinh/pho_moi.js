// Phố Chợ Gạo ra Phố Mới, chia khu theo khoảng cách. Số liệu nhà ở pho_moi_so.js, bộ dựng ở pho_moi_nha.js, chỗ riêng ở pho_moi_rieng.js, karaoke.js; nghĩa trang ở qua_linh.js.
// Mỗi khu có hai bản: khối nhẹ thường trực (một mesh, cũng là vật chắn và nguồn cho toàn cảnh) và bản chi tiết dựng khi tới gần.
import * as D from './main.js'
import { dangKy } from './khu_vuc.js'
import { MOI_KHUNG } from './dang_ky.js'
import { khungNha, tamR, tamDoc, DS, MAU_NHO } from './nha_cho.js'
import { NHA, NHA_SAU, CAY } from './pho_moi_so.js'
import * as X from './pho_moi_nha.js'
import { RIENG } from './pho_moi_rieng.js'
import { karaoke } from './karaoke.js'
import { uDem, laDem, SQ, SC, SN } from './canh3.js'
const { T, PI, V, M, B, K, sc, at, pt, box, add, ins, TM, SHOP } = D
const LOAI = { ...RIENG, karaoke }
const MO = ['karaoke', 'thanhtung'] // nhà đi vào được: khối nhẹ không chặn
MOI_KHUNG.push(() => { uDem.value = laDem() ? 1 : 0 })

// ---------- gộp khối: lấy phần vừa ghi vào B dưới kho riêng, nén như chay.js ----------
const CON = new Set(['tien', 'la', 'hoa']) // còn nhân bản, số khác nướng thẳng vào khối 'tron'
const BONG = { cu: 1, tuong: 1, ton: 1, ngoi: 1 }
const bo = function () { this.array = null }
export function* gopKhu(khu, kho) {
  const lay = new Map()
  for (const [k, l] of B) if (k.endsWith('|' + kho)) { lay.set(k.split('|')[0], { l, n: l }); B.delete(k) }
  const nuong = X.NUONG.splice(0)
  for (const k in DS) if (!CON.has(k)) for (const m of DS[k].splice(0)) nuong.push(['tron', MAU_NHO[k], m, m.mau])
  const nhom = {}; for (const q of nuong) (nhom[q[0]] ||= []).push(q)
  for (const k in nhom) lay.has(k) || lay.set(k, { l: [] })
  let tg = performance.now()
  for (const [k, { l }] of lay) {
    const nn = nhom[k] || []; let n = 0; for (const g of l) n += g.attributes.position.count; for (const [, g] of nn) n += (g.index || g.attributes.position).count
    const p = new Float32Array(n * 3), no = new Int8Array(n * 4), cc = new Uint16Array(n * 4), uv = M[k].map ? new Float32Array(n * 2) : null; let o = 0
    for (const g of l) {
      const a = g.attributes, c = a.position.count, N = a.normal.array, C = a.color.array
      p.set(a.position.array, o * 3); if (uv) uv.set(a.uv.array, o * 2)
      for (let i = 0; i < c; i++) { const j = (o + i) * 4, h = i * 3; no[j] = N[h] * 127; no[j + 1] = N[h + 1] * 127; no[j + 2] = N[h + 2] * 127; cc[j] = Math.min(65535, C[h] * 32767); cc[j + 1] = Math.min(65535, C[h + 1] * 32767); cc[j + 2] = Math.min(65535, C[h + 2] * 32767); cc[j + 3] = 65535 }
      o += c; if (performance.now() - tg > 3) { yield; tg = performance.now() }
    }
    const v = V(0, 0, 0), nm = new T.Matrix3()
    for (const [, g, m, mau] of nn) {
      const ix = g.index && g.index.array, a = g.attributes, c = ix ? ix.length : a.position.count; nm.getNormalMatrix(m)
      for (let i = 0; i < c; i++) { const q = ix ? ix[i] : i, j = (o + i) * 4; v.fromBufferAttribute(a.position, q).applyMatrix4(m); p[(o + i) * 3] = v.x; p[(o + i) * 3 + 1] = v.y; p[(o + i) * 3 + 2] = v.z; v.fromBufferAttribute(a.normal, q).applyMatrix3(nm).normalize(); no[j] = v.x * 127; no[j + 1] = v.y * 127; no[j + 2] = v.z * 127; const r = a.color ? a.color.getX(q) : 1, gg = a.color ? a.color.getY(q) : 1, b = a.color ? a.color.getZ(q) : 1; cc[j] = Math.min(65535, r * mau.r * 32767); cc[j + 1] = Math.min(65535, gg * mau.g * 32767); cc[j + 2] = Math.min(65535, b * mau.b * 32767); cc[j + 3] = 65535 }
      o += c; if (performance.now() - tg > 3) { yield; tg = performance.now() }
    }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setAttribute('normal', new T.BufferAttribute(no, 4, true)); g.setAttribute('color', new T.BufferAttribute(cc, 4, true)); if (uv) g.setAttribute('uv', new T.BufferAttribute(uv, 2))
    g.computeBoundingSphere(); for (const a in g.attributes) g.attributes[a].onUpload(bo)
    const m = new T.Mesh(g, M[k]); m.castShadow = !!BONG[k]; m.receiveShadow = true; m.userData.khongChan = true; khu.G.add(m); yield; tg = performance.now()
  }
  for (const k of CON) { const l = DS[k].splice(0); if (!l.length) continue; const g = MAU_NHO[k]; g.userData.chung = true; const m = new T.InstancedMesh(g, mLa, l.length); l.forEach((x, i) => { m.setMatrixAt(i, x); m.setColorAt(i, x.mau) }); m.computeBoundingSphere(); m.receiveShadow = true; m.userData.khongChan = true; khu.G.add(m) }
}
const mLa = new T.MeshStandardMaterial({ vertexColors: true, roughness: .8, side: 2 }); mLa.userData.chung = true

// ---------- khối nhẹ ----------
const luoiNhe = (N, chan) => { const m = new T.Mesh(N.xong(), X.mNhe); m.receiveShadow = true; m.castShadow = false; m.userData.khongChan = !chan; m.matrixAutoUpdate = false; sc.add(m); return m }
// khu chi tiết hiện thì khối nhẹ nằm im: tắt lớp vẽ chứ không ẩn, để toàn cảnh vẫn đọc được
export const doiNhe = (l, hien) => { for (const m of l) hien ? m.layers.enable(0) : m.layers.disable(0) }
export const taoKhuNha = (ma, loc, them = {}) => {
  const ds = NHA.filter(loc), sau = NHA_SAU.filter(([S, s0, s1]) => loc({ S, s0, s1 })), N = new X.Nhe(), Nm = new X.Nhe(), hop = [1e9, 1e9, -1e9, -1e9]
  for (const n of ds) {
    const L = LOAI[n.kieu], q = MO.includes(n.kieu) ? Nm : N
    if (L) { q.m.copy(khungNha((n.s0 + n.s1) / 2, n.S, X.trCua(n))); L.nhe(q, n) } else X.nheNha(q, n)
    for (const s of [n.s0, n.s1]) for (const d of [4, 20]) { const p = pt(s, n.S * d); hop[0] = Math.min(hop[0], p.x); hop[1] = Math.min(hop[1], p.z); hop[2] = Math.max(hop[2], p.x); hop[3] = Math.max(hop[3], p.z) }
    if (n.cua.some(c => 'hang sach kinh vai toi'.includes(c.t)) || L && n.bien) SHOP.push(V(1.5, 2.4, 0).applyMatrix4(khungNha((n.s0 + n.s1) / 2, n.S, X.trCua(n))))
  }
  for (const q of sau) X.nheSau(N, q)
  const nhe = [luoiNhe(N, true)]; if (Nm.p.length) nhe.push(luoiNhe(Nm, false))
  return dangKy({ ma, hop, gan: 72, xa: 118, so: ds.length, nhe,
    *dung(khu) {
      const kho = 'pm' + ma; for (const k in DS) DS[k].length = 0; X.moBang(); const bang = khu.bang = null; void bang
      for (const n of ds) { const L = LOAI[n.kieu]; K(khungNha((n.s0 + n.s1) / 2, n.S, X.trCua(n)), kho, () => { X.gieo(n.s0); L ? L.dung(n) : X.dungNha(n) }); yield }
      for (const q of sau) { K(khungNha((q[1] + q[2]) / 2, q[0], q[3]), kho, () => X.dungSau(q)); yield }
      if (them.dung) { K(new T.Matrix4(), kho, them.dung); yield }
      const b = X.lamBang(); if (b) khu.G.add(b); yield
      const c = X.lamChan(); if (c) khu.G.add(c); yield
      yield* gopKhu(khu, kho)
      if (ds.some(n => n.kieu === 'karaoke')) { const s = karaoke.song(khu); khu.buoc = s.buoc; khu.donRieng = s.don }
    },
    hienXong() { doiNhe(nhe, false) },
    don(khu) { doiNhe(nhe, true); khu.donRieng && khu.donRieng(); khu.donRieng = null }
  })
}
void tamR; void tamDoc; void PI; void SN; void at; void add; void box

const MOC = [1660, 1800, 3045, 3102, 3148, 3204, 3268, 3332, 3392, 3479, 3545, SC - 16, SC + 60]
taoKhuNha('phomoi1', n => n.s0 < 1800 || n.s0 >= 3000 && n.s0 < 3020)
taoKhuNha('phomoi2', n => n.s0 >= 3020 && n.s0 < 3078)
taoKhuNha('phomoi3', n => n.s0 >= 3078 && n.s0 < 3131)
taoKhuNha('phomoi4', n => n.s0 >= 3131 && n.s0 < 3188)
taoKhuNha('phomoi5', n => n.s0 >= 3188 && n.s0 < 3254)
taoKhuNha('phomoi6', n => n.s0 >= 3254 && n.s0 < 3320)
taoKhuNha('phomoi7', n => n.s0 >= 3320 && n.s0 < 3393)
taoKhuNha('phomoi8', n => n.s0 >= 3393 && n.s0 < 3480)
taoKhuNha('phomoi9', n => n.s0 >= 3480 && n.s0 < 3553)
taoKhuNha('phomoi10', n => n.s0 >= 3553 && n.s0 < SC + 60)
void MOC

// ---------- đồ thường trực: ngõ, cây, xe dựng ----------
for (const n of NHA) if (n.kieu === 'ngo') { const s = (n.s0 + n.s1) / 2, F = khungNha(s, n.S, 0), w = n.s1 - n.s0 + .4; K(F, Math.floor(s / 60), () => { add(n.muong ? 'via' : 'nhua', new T.PlaneGeometry(n.dai + 8, w).rotateX(-PI / 2).translate(-(n.dai + 8) / 2 - 3.6, .075, 0), n.muong ? '#c9bfa8' : '#dcdad4') }) }
for (const [k, s, d, z] of CAY) ins('cay_' + k, TM(pt(s, d), s * 1.7 % 6.3, [z, z * (1 + .08 * Math.sin(s)), z]))
for (const n of NHA) if (n.cay2) { const F = khungNha((n.s0 + n.s1) / 2, n.S, X.trCua(n)); for (const [k, x, z, c] of n.cay2) ins('cay_' + k, TM(V(x, k === 'nho' ? .3 : 0, z), x, c).premultiply(F)) }
const MX = ['#b3242a', '#23262b', '#2c4a86', '#d8d8d4', '#6a6a68', '#7a1f24']
export const xeDung = (F, x, z, ry, i) => ins('xedung', Object.assign(TM(V(x, .06, z), ry).premultiply(F), { mau: new T.Color(MX[i % 6]) }))
{ let i = 0; const KH = { xe: 1 }; void KH
  for (const n of NHA) {
    if (LOAI[n.kieu] && !['mattroido', 'karaoke', 'thanhtung'].includes(n.kieu)) continue
    const F = khungNha((n.s0 + n.s1) / 2, n.S, X.trCua(n)), w = n.s1 - n.s0, x = X.trCua(n) - 4.75, h = Math.abs(Math.sin(n.s0 * 12.9)); i++
    const m = n.xe || (n.kieu ? 2 : n.ghe ? 2 : h < .42 ? 1 : 0)
    for (let j = 0; j < m; j++) xeDung(F, x, n.kieu === 'karaoke' ? 3.6 - j * .75 : (n.kieu ? -.1 : w * .3) - j * .78, PI / 2 + .2 * Math.sin(i * 3 + j), i + j)
  } }
window.PHO_MOI = { NHA, SQ }
