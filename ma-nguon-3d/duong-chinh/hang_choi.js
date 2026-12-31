// Trò ngắn ở ba hàng ăn: tự lật bánh chưng rán, tự quạt than trở xiên, tự múc chè rồi ăn từng miếng. Hết xu thì phụ một tay hoặc được mời.
import * as D from './main.js'
import * as H from './hang_hinh.js'
import { them } from './kho_do.js'
import { nay, ra, chon } from './hang_man.js'
import { kep, dungKhoi, mMin } from './c3_chung.js'
const { T, PI, V } = D, em = u => u * u * (3 - 2 * u)

// ===== hỏi khách: trả 'mua' | 'phu' | 'moi' | 'thoi' =====
export function* hoiMua(m, { loi, mua, gia, phu, cong, moi }) {
  const { K, h } = m, het = nay().tien < gia, duoc = het || h.cong < 2; h.lam = 'choi'; h.ban.tay(0, -.14, .1, .34).tay(1, .14, .1, .34)
  yield* m.cau(het ? h.thieu : loi)
  const L = [], g = []
  if (!het) { L.push({ nhan: mua, phu: gia + ' xu' }); g.push('mua') } else if (moi) { L.push({ nhan: moi, phu: 'được mời' }); g.push('moi') }
  if (duoc) { L.push({ nhan: phu, phu: 'được ' + cong + ' xu' }); g.push('phu') }
  L.push({ nhan: 'Để lúc khác' }); g.push('thoi')
  return g[yield* K.hoi(het ? 'Ví còn ' + nay().tien + ' xu' : h.noi, L)]
}
// làm xong hỏi có làm nữa không
export function* conNua(m, chu) { m.hoan = 0; return (yield* m.K.hoi('Ví còn ' + nay().tien + ' xu', [{ nhan: chu }, { nhan: 'Đi dạo tiếp' }])) === 0 }

// ===== quạt than: giữ lửa trong khoảng xanh =====
export function* quatThan(m, cho, giay = 9) {
  const { nut, kt, h } = m, q = m.them(H.quatNho()); let v = .3, pha = 0, du = 0, t = 0, giuQ = false, tan = 0
  const than = m.them(new T.PointLight('#ff7a2a', 0, 2.2, 1.6), cho[0], cho[1] + .12, cho[2]); than.visible = false
  nut.nut('Quạt', x => { giuQ = x; if (x) { v = Math.min(1.1, v + .06); kt.xi(500, .5, .22, .06, 0, 260) } })
  m.khung = dt => { const b = m.TC(.25, -.23, -.52); pha += dt * (giuQ ? 15 : 1.2); q.position.copy(b); q.quaternion.copy(m.k.cam.quaternion); q.quaternion.premultiply(h.G.quaternion.clone().invert()); q.rotateX(PI - .5 + (giuQ ? .5 : .06) * Math.sin(pha)); q.rotateZ(.5); m.cam(null, b) }
  m.ke('Giữ nút Quạt cho than hồng, vừa vừa thôi kẻo tàn bay.', 4)
  yield dt => {
    t += dt; v = kep(v + (giuQ ? .34 : -.2) * dt, 0, 1.05); const ok = v > .48 && v < .8; if (ok) du += dt
    if (giuQ && (tan += dt) > .24) { tan = 0; kt.xi(480, .5, .2, .05, 0, 260) } if (v > .8 && Math.random() < dt * 9) kt.xi(4200, 2, .05, .04)
    if (h.s.khoi && Math.random() < dt * 6 * v) h.s.khoi.them({ p: m.W(cho[0] + ra(-.1, .1), cho[1], cho[2]), v: V(0, .4, 0), r0: .04, r1: .3, doi: 1.3, mau: v > .8 ? '#ff9a50' : '#c9c5bd', a: .12 })
    nut.thuoc(v, .48, .8, .92, v < .48 ? 'Than còn non' : v > .8 ? 'Đượm quá' : 'Vừa đẹp'); m.k.thanh(du / giay, 'Giữ lửa'); return du >= giay || t > 45
  }
  m.k.thanh(null); nut.don(); m.khung = null; m.bo(q); m.bo(than); m.cam(null, null)
}

// ===== ăn từng miếng: vat có vật liệu mMon; can: bốn chỗ cắn =====
export function* anMieng(m, { vat, dat, can, cham, sot, cau, chamCau }) {
  const { kt } = m; let u = 0, n = 0, dich = 0, sotCo = 0
  const lop = sot && m.them(dungKhoi(q => q.o(0, 0, 0, .017, '#c2200f', [1.25, .35, 1], 9), new T.MeshStandardMaterial({ vertexColors: true, roughness: .15 }), false)); if (lop) lop.visible = false
  m.khung = dt => { u += (dich - u) * Math.min(1, dt * 13); dat(em(kep(u))); if (lop && lop.visible) { vat.updateMatrix(); lop.position.copy(sot(n)).applyMatrix4(vat.matrix); lop.quaternion.copy(vat.quaternion) } }
  while (n < can.length) {
    const c = yield* m.hai(sotCo ? 'Chấm thêm' : cham, 'Cắn một miếng')
    if (c < 0) { m.k.haiNut(null); dich = -.55; const g = m.t; m.khung2 = 0; kt.xi(700, 1, .12, .05); yield .35; if (lop) lop.visible = true; sotCo = 1; dich = 0; if (chamCau) m.ke(chamCau, 1.8); void g; yield .3; continue }
    m.k.haiNut(null); dich = 1; m.hoan = 0; yield .22; const o = can[n]; vat.material.u.can.value[n].set(...o); kt.xi(2600, 1.2, .1, .22); kt.xi(3400, 2, .06, .16, .08); if (navigator.vibrate) navigator.vibrate(18); if (lop) lop.visible = false
    yield .12; dich = 0; n++; m.ke(cau(n, sotCo), 2); sotCo = 0; for (let i = 0; i < 3; i++) kt.xi(900, 1.4, .09, .06, .25 + i * .24); yield .75
  }
  m.k.haiNut(null); yield .4; m.khung = null; vat.visible = false; if (lop) m.bo(lop); m.cam(null, null)
}

// ===== bánh chưng rán =====
const O_BANH = [[-.075, -.075], [.075, -.07], [-.07, .078], [.08, .075]]
export function* choiBanh(m) {
  const { nut, kt, h, k } = m, y0 = .318; h.thieu = 'Thiếu xu hả cháu? Quạt bếp hộ bà rồi ăn, không thì bà mời một miếng.'
  while (true) {
    const c = yield* hoiMua(m, { loi: chon(['Bánh còn từ hôm gói, rán lên là thơm lắm. Cháu tự lật nhé?', 'Ngồi xuống đây cho ấm. Bà đổ mỡ rồi, cháu lật bánh cho vàng nhé.']), mua: 'Rán một đĩa', gia: 8, phu: 'Quạt bếp hộ bà', cong: 10, moi: 'Xin bà một miếng' })
    if (c === 'thoi') break
    if (c === 'phu') { m.may([.12, 1.0, .85], [0, .3, -.05], .9); yield* quatThan(m, [0, .26, .12]); m.thuong(10); yield* m.cau('Than đượm rồi, bà gửi cháu mười xu.'); m.may(...h.may, .8); continue }
    if (c === 'mua') m.tra(8)
    const moi = c === 'moi', so = moi ? 1 : 4, L = []; if (h.s.nen) h.s.nen.visible = false
    m.may([.01, .92, .46], [0, .3, -.03], 1); m.ke('Chạm vào miếng bánh để lật. Mặt dưới vàng thì trở.', 5)
    for (let i = 0; i < so; i++) { const vl = H.mMon(), q = H.mon(vl, g => H.mieng(g)), [x, z] = moi ? [0, 0] : O_BANH[i]; m.them(q, x, y0, z); L.push({ q, vl, x, z, c: [0, 0], tren: 0, u: 1, g0: 0, toc: ra(.105, .14) }); q.visible = false }
    yield .7; for (const p of L) { p.q.visible = true; kt.xi(5200, .8, .5, .2, 0, 3600); yield .22 }
    let gap = false, xeo = 0, bao = 0, nhac = 0
    const lat = p => { if (!p || p.u < 1) return; p.u = 0; p.tren ^= 1; kt.xi(5400, .7, .6, .24, .22, 3400); kt.xi(800, 1, .08, .1); bao = 1 }
    m.ngon = { xuong: e => { let b = null, n = 95; for (const p of L) { const d = m.gan(e, p.q.position); if (d < n) { n = d; b = p } } lat(b) } }
    nut.nut('Lật bánh', x => { if (x) lat([...L].filter(p => p.u >= 1).sort((a, b) => b.c[1 - b.tren] - a.c[1 - a.tren])[0]) })
    // c[0] mặt trên lúc mới thả, c[1] mặt dưới; tren = 0 thì mặt 1 đang nằm dưới
    m.khung = dt => {
      for (const p of L) {
        if (p.u < 1) { p.u = Math.min(1, p.u + dt / .42) } else p.c[1 - p.tren] = Math.min(1.7, p.c[1 - p.tren] + dt * p.toc)
        const e = em(p.u), a = (p.tren ? 0 : PI) + e * PI; p.q.rotation.set(p.g0 + a + (p.tren ? 0 : 0), 0, 0); if (p.u >= 1) p.q.rotation.x = p.tren ? PI : 0; p.q.position.set(p.x, y0 + .13 * Math.sin(PI * p.u) + .0012 * Math.sin(m.t * 31 + p.x * 90), p.z); p.vl.u.chin.value.set(p.c[0], p.c[1])
      }
      if ((xeo += dt) > .3) { xeo = 0; kt.xi(ra(4200, 6200), .7, .45, .055) }
      const chay = L.filter(p => p.u >= 1 && p.c[1 - p.tren] > 1.12)[0]; nhac -= dt; if (chay && nhac < 0) { nhac = 4; m.noi(chon(['Lật đi cháu, mặt dưới vàng rồi đấy!', 'Thơm rồi kìa, trở mặt đi cháu!']), 2) }
      const chin = L.every(p => p.c[0] > .72 && p.c[1] > .72); if (chin) nut.phu('Gắp ra đĩa', () => { gap = true }); k.thanh(L.reduce((a, p) => a + Math.min(1, p.c[0]) + Math.min(1, p.c[1]), 0) / so / 2, 'Độ vàng')
      if (h.s.khoi && Math.random() < dt * 5) h.s.khoi.them({ p: m.W(ra(-.12, .12), .34, ra(-.12, .12)), v: V(0, .35, 0), r0: .03, r1: .26, doi: 1.2, mau: chay ? '#8a8580' : '#f0eee8', a: .1 })
    }
    let t = 0; yield dt => gap || (t += dt) > 75; void bao
    m.ngon = null; nut.don(); k.thanh(null)
    const diem = p => Math.abs(p.c[0] - .98) + Math.abs(p.c[1] - .98), chay = L.filter(p => Math.max(...p.c) > 1.32).length; L.sort((a, b) => diem(a) - diem(b)); m.khung = null
    const D_ = m.them(dungKhoi(q => H.dia(q, 0, 0, 0, .13), mMin, false), .3, .36, .2)
    for (let i = 0; i < L.length; i++) { const p = L[i], a = p.q.position.clone(), b = V(.3 + (i % 2 ? .05 : -.05), .39 + (i / 2 | 0) * .036, .2 + (i % 2 ? .02 : -.02)); kt.xi(1500, 1, .1, .06); yield* m.K.di(.22, u => { p.q.position.lerpVectors(a, b, em(u)); p.q.position.y += .12 * Math.sin(PI * u) }) }
    yield* m.cau(chay ? chon(['Hơi cháy cạnh, mà cháy cạnh mới giòn cháu ạ.', 'Cháy tí cho có mùi. Bà ăn cả đời rồi, không sao.']) : diem(L[0]) < .28 ? 'Vàng đều hai mặt, khéo hơn cả bà!' : 'Được đấy, giòn rồi. Ăn đi kẻo nguội.')
    // ăn miếng đẹp nhất, đũa tay phải, bát tương ớt tay trái
    m.may(...h.may, .8); yield .5
    const p = L[0], tren = p.tren, dua = m.them(dungKhoi(q => H.dua(q, .25), mMin, false)), bat = m.them(dungKhoi(q => H.batSu(q, 0, 0, 0, .05, '#f2efe6', '#b81f12'), mMin, false)); D_.visible = false; for (const o of L.slice(1)) o.q.visible = false
    const qc = new T.Quaternion(), qg = h.G.quaternion.clone().invert(), hai = V(0, 0, 0)
    yield* anMieng(m, {
      vat: p.q, can: [[.05, 0, .05, .05], [-.05, 0, .05, .052], [.045, 0, -.035, .068], [-.03, 0, -.03, .1]], cham: 'Chấm tương ớt', sot: n => V([.03, -.03, .02, -.02][n] || 0, tren ? -.021 : .021, n < 2 ? .0 : -.045),
      dat: u => { const v = Math.max(0, u); p.q.position.copy(m.TC(-.01, -.1 + .03 * v, -.43 + .25 * v)); qc.copy(qg).multiply(k.cam.quaternion); p.q.quaternion.copy(qc); p.q.rotateX(.55 + (tren ? PI : 0)); hai.copy(m.TC(.11, -.18 + .03 * v, -.36 + .2 * v)); dua.position.lerpVectors(p.q.position, hai, .55); dua.quaternion.setFromUnitVectors(V(0, 1, 0), hai.clone().sub(p.q.position).normalize()); const b = m.TC(-.13, -.19, -.36); bat.position.copy(b); m.cam(b.clone().add(m.HC(-.02, -.03, .01)), hai) },
      cau: (n, s) => s ? chon(['Cay xè, thơm mùi nếp.', 'Tương ớt cay, vỏ giòn rụm.']) : [0, 'Giòn tan cái vỏ.', 'Nhân đỗ bùi, thịt mỡ ngậy.', 'Mùi lá dong còn nguyên.', 'Hết miếng rồi, thèm nữa.'][n], chamCau: ''
    })
    m.bo(dua); m.bo(bat)
    if (!moi) { them({ ma: 'banh-chung-ran', ten: 'Gói bánh chưng rán', noi: 'Hàng bà Nụ', hinh: 'banh-chung-ran' }); yield* m.cau('Còn ba miếng bà gói lá cho cháu mang về nhé.') } else yield* m.cau('Ngon thì hôm nào có xu lại ra với bà.')
    for (const o of L) m.bo(o.q); m.bo(D_); if (h.s.nen) h.s.nen.visible = true
    if (!(yield* conNua(m, 'Ngồi thêm'))) break
  }
  m.noi('Cháu đi chơi vui nhé!', 1.6); yield .9; m.ra()
}

// ===== xiên nướng =====
export function* choiXien(m) {
  const { nut, kt, h, k } = m, y0 = .945; h.thieu = 'Hết xu à? Quạt lò giúp anh một lúc, anh trả công. Không thì ăn tạm một xiên anh mời.'
  while (true) {
    const c = yield* hoiMua(m, { loi: chon(['Tự nướng cho nó thích em ạ. Quạt đều tay, trở luôn tay.', 'Than đang đượm. Em cầm quạt, anh đưa xiên.']), mua: 'Tự nướng một xiên', gia: 6, phu: 'Quạt lò giúp anh', cong: 10, moi: 'Ăn xiên anh mời' })
    if (c === 'thoi') break
    if (c === 'phu') { m.may([.1, 1.5, .72], [0, .9, -.02], .9); yield* quatThan(m, [0, .9, .05]); m.thuong(10); yield* m.cau('Khỏe tay đấy! Mười xu của em đây.'); m.may(...h.may, .8); continue }
    const loai = yield* m.K.hoi('Em ăn gì?', [{ nhan: 'Xúc xích' }, { nhan: 'Thịt xiên' }]); if (c === 'mua') m.tra(6)
    if (h.s.nen) h.s.nen.visible = false
    m.may([.02, 1.44, .42], [0, .92, -.02], .9); yield* m.cau('Trông ba xiên này nhé, xiên nào đẹp nhất là của em.')
    const L = [-.17, 0, .17].map(x => { const vl = H.mMon({ vang: loai ? '#9a4f22' : '#a8401f' }), q = H.mon(vl, loai ? H.thitXien : H.xucXich, H.que), w = new T.Group(); w.rotation.y = -PI / 2; w.add(q); m.them(w, x, y0, 0); return { q, w, vl, x, c: [0, 0], tren: 0, u: 1, toc: ra(.12, .15) } })
    const quat = m.them(H.quatNho())
    let nong = .45, giuQ = false, pha = 0, gap = false, tan = 0, xeo = 0, nhac = 0, bung = 0
    const tro = p => { if (!p || p.u < 1) return; p.u = 0; p.tren ^= 1; kt.xi(5000, .8, .4, .2, .12, 3300) }
    m.ngon = { xuong: e => { let b = null, n = 90; for (const p of L) { const d = m.gan(e, p.w.position); if (d < n) { n = d; b = p } } tro(b) } }
    nut.nut('Quạt', x => { giuQ = x }); m.ke('Giữ Quạt cho than hồng, chạm vào xiên để trở.', 4.5)
    m.khung = dt => {
      nong = kep(nong + (giuQ ? .3 : -.12) * dt, .12, 1.1); if (nong > .95 && bung <= 0) { bung = .7; kt.xi(1500, .6, .5, .3, 0, 700) } bung -= dt
      if (giuQ && (tan += dt) > .24) { tan = 0; kt.xi(480, .5, .2, .05, 0, 260) }
      for (const p of L) { if (p.u < 1) p.u = Math.min(1, p.u + dt / .3); else p.c[1 - p.tren] = Math.min(1.7, p.c[1 - p.tren] + dt * p.toc * (.25 + 1.15 * nong) * (bung > 0 ? 2 : 1)); p.q.rotation.x = (p.tren ? 0 : PI) + em(p.u) * PI; if (p.u >= 1) p.q.rotation.x = p.tren ? PI : 0; p.w.position.y = y0 + .03 * Math.sin(PI * p.u); p.vl.u.chin.value.set(p.c[0], p.c[1]) }
      if ((xeo += dt) > .34) { xeo = 0; kt.xi(ra(3800, 5600), .8, .4, .03 + .05 * nong) }
      const b = m.TC(.29, -.25, -.52); pha += dt * (giuQ ? 16 : 1.5); quat.position.copy(b); quat.quaternion.copy(h.G.quaternion).invert().multiply(k.cam.quaternion); quat.rotateX(PI - .4 + (giuQ ? .5 : .06) * Math.sin(pha)); quat.rotateZ(.75); m.cam(null, b)
      if (h.s.khoi && Math.random() < dt * (4 + 12 * nong)) h.s.khoi.them({ p: m.W(ra(-.28, .28), .93, ra(-.1, .1)), v: V(0, .5, 0), r0: .03, r1: bung > 0 ? .2 : .34, doi: bung > 0 ? .5 : 1.4, mau: bung > 0 ? '#ff8a2a' : '#dcd8d0', a: bung > 0 ? .5 : .13 })
      nut.thuoc(nong, .5, .88, .95, nong < .5 ? 'Than nguội' : nong > .88 ? 'Bén lửa' : 'Than hồng')
      nhac -= dt; if (nhac < 0 && L.some(p => p.u >= 1 && p.c[1 - p.tren] > 1.12)) { nhac = 4; m.noi(chon(['Trở đi em, cháy bây giờ!', 'Mỡ chảy rồi kìa, lật nhanh!']), 1.8) }
      k.thanh(L.reduce((a, p) => a + Math.min(1, p.c[0]) + Math.min(1, p.c[1]), 0) / 6, 'Độ chín'); if (L.every(p => p.c[0] > .74 && p.c[1] > .74)) gap = true
    }
    let t = 0; yield dt => gap || (t += dt) > 80
    m.ngon = m.khung = null; nut.don(); k.thanh(null); m.bo(quat); m.cam(null, null)
    const diem = p => Math.abs(p.c[0] - .98) + Math.abs(p.c[1] - .98), chay = L.filter(p => Math.max(...p.c) > 1.32).length; L.sort((a, b) => diem(a) - diem(b)); m.may(...h.may, .8)
    yield* m.cau(chay > 1 ? 'Hơi xém, dân sành toàn thích thế này!' : chay ? 'Cháy có một xiên, anh ăn hộ. Xiên của em đẹp.' : 'Chín đều, thơm nức. Hay ở lại bán với anh luôn?')
    for (const o of L.slice(1)) o.w.visible = false
    const p = L[0], bat = m.them(dungKhoi(q => H.batSu(q, 0, 0, 0, .05, '#f2efe6', '#b81f12'), mMin, false)), w = p.w, q = p.q, hai = V(0, 0, 0); w.remove(q); m.them(q); const tren = p.tren, qx = new T.Quaternion()
    yield* anMieng(m, {
      vat: q, can: [[-.078, 0, 0, .031], [-.036, 0, 0, .03], [.006, 0, 0, .03], [.058, 0, 0, .042]], cham: 'Chấm tương ớt', sot: n => V([-.06, -.018, .024, .064][n] || 0, tren ? -.02 : .02, 0),
      dat: u => { const v = Math.max(0, u), x = Math.max(0, -u); hai.copy(m.TC(.15 - .06 * v, -.16 + .05 * v, -.34 + .06 * v)); const d = m.HC(.8, -.34 + .1 * v, .3 + .5 * v).normalize(); q.position.copy(hai).addScaledVector(d, -.17); q.position.add(m.HC(-.03 * x, -.05 * x, 0)); q.quaternion.setFromUnitVectors(V(1, 0, 0), d); q.quaternion.multiply(qx.setFromAxisAngle(V(1, 0, 0), .3 + (tren ? PI : 0))); const b = m.TC(-.15, -.19, -.36); bat.position.copy(b); m.cam(b.clone().add(m.HC(-.02, -.03, .01)), hai) },
      cau: (n, s) => s ? chon(['Cay cay, nóng hổi.', 'Tương ớt thêm tí đường, hợp ghê.']) : [0, loai ? 'Mỡ xém cạnh, thơm mùi sả.' : 'Vỏ nổ cái tách, nóng quá!', loai ? 'Thịt mềm, đậm mắm tỏi.' : 'Ngọt thịt, vừa thổi vừa ăn.', 'Đứng xem bóng mà có xiên này thì nhất.', 'Còn mỗi cái que.'][n], chamCau: ''
    })
    m.bo(bat); m.bo(q); for (const o of L) m.bo(o.w); if (h.s.nen) h.s.nen.visible = true
    yield* m.cau(chon(['Ngon thì gọi bạn ra nhé!', 'Ăn xiên nữa không em?'])); if (!(yield* conNua(m, 'Ăn xiên nữa'))) break
  }
  m.noi('Chơi vui nhé em!', 1.5); yield .9; m.ra()
}

// ===== chè nóng =====
const CHE = [{ ten: 'chè đỗ đen', c: '#3a181a', noi: [0, -.02, .34] }, { ten: 'chè bà cốt', c: '#b8702a', noi: [-.6, -.12, .32] }]
// bát có mặt nước dâng: muc(0..1)
const batChe = (m, c) => { const g = new T.Group(), b = dungKhoi(q => q.tien([[.026, 0], [.03, .006], [.056, .03], [.066, .055], [.063, .055], [.053, .031], [.026, .01], [0, .01]], 0, 0, 0, '#f4f1e8', 20), mMin, false), n = new T.Mesh(new T.CircleGeometry(1, 20).rotateX(-PI / 2), new T.MeshStandardMaterial({ color: c, roughness: .18 })), v = dungKhoi(q => { for (let i = 0; i < 9; i++) q.hop(.011, .004, .004, .03 * Math.cos(i * 2.4) * Math.sqrt(i / 9), 0, .03 * Math.sin(i * 2.4) * Math.sqrt(i / 9), '#f0c860', [0, i, 0]) }, mMin, false), d = dungKhoi(q => { for (let i = 0; i < 12; i++) q.hop(.022, .002, .0035, .034 * Math.cos(i * 2.1 + 1) * Math.sqrt(i / 12), .001, .034 * Math.sin(i * 2.1 + 1) * Math.sqrt(i / 12), '#fffdf4', [0, i * 1.7, 0]) }, mMin, false); g.add(b, n, v, d); v.visible = d.visible = false; g.gung = v; g.dua = d; g.muc = x => { n.visible = x > .02; const y = .011 + .038 * x; n.position.y = y; n.scale.setScalar(.028 + .034 * Math.sqrt(x)); v.position.y = d.position.y = y + .002 }; g.muc(0); return m.them(g) }
// múc một bát: giữ nút tới khoảng xanh thì buông; trả về độ đầy
function* muc(m, bat, noi) {
  const { nut, kt } = m; let v = 0, giu = false, xong = false, am = 0, t = 0; const mu = m.them(dungKhoi(q => { q.ong([0, .0, 0], [.03, .3, .02], .005, .006, '#c9ccd0', 6); q.tien([[0, 0], [.028, .008], [.04, .03], [.037, .03], [0, .006]], 0, -.012, 0, '#c9ccd0', 12) }, mMin, false))
  nut.nut('Giữ để múc', x => { giu = x; if (!x && v > .12) xong = true })
  m.khung = dt => { if (giu) { v = Math.min(1.1, v + dt * .36); if ((am += dt) > .2) { am = 0; kt.xi(600 + 700 * v, 3, .22, .09, 0, 800 + 800 * v) } } bat.muc(Math.min(1, v)); const a = giu ? em(.5 + .5 * Math.sin(m.t * 7)) : 0, p = V(noi[0], noi[2] + .02, noi[1]).lerp(bat.position.clone().add(V(-.02, .11, 0)), a); mu.position.copy(p); mu.rotation.z = -.9 * a; m.cam(null, V(.026, .26, .02).applyEuler(mu.rotation).add(p)); nut.thuoc(v, .68, .88, .95, v < .68 ? 'Đang múc' : v > .88 ? 'Đầy quá' : 'Vừa bát') }
  yield dt => xong || (t += dt) > 40 || v >= 1.09
  nut.don(); m.khung = null; m.bo(mu); m.cam(null, null); if (v > .95) kt.xi(500, 1, .3, .12); return Math.min(1, v || .8)
}
export function* choiChe(m) {
  const { nut, kt, h, k } = m; h.thieu = 'Quên ví hả? Múc hộ cô ba bát cho khách, cô trả công. Hay cô mời một bát nhỏ?'
  while (true) {
    const c = yield* hoiMua(m, { loi: chon(['Rét thế này phải bát chè nóng. Cháu ăn chè gì?', 'Chè vừa bắc ra, còn sôi lục bục đây cháu.']), mua: 'Ăn một bát chè', gia: 7, phu: 'Múc hộ cô ba bát', cong: 10, moi: 'Ăn bát nhỏ cô mời' })
    if (c === 'thoi') break
    const cho = [.27, .33, .16]
    if (c === 'phu') {
      m.may([.06, .98, .66], [.08, .33, .02], .9); m.ke('Giữ để múc, tới khoảng xanh thì buông tay.', 4); let dep = 0
      for (let i = 0; i < 3; i++) { const b = batChe(m, CHE[0].c); b.position.set(...cho); nut.dem([['Bát', i + 1 + ' trên 3']]); const v = yield* muc(m, b, CHE[0].noi); if (v > .66 && v < .9) dep++; m.ke(v > .95 ? 'Tràn ra một tí.' : v < .66 ? 'Hơi vơi, cô múc thêm cho.' : 'Vừa khéo.', 1.4); const a = b.position.clone(); yield* m.K.di(.5, u => b.position.set(a.x - .9 * em(u), a.y + .12 * Math.sin(PI * u), a.z)); m.bo(b) }
      nut.don(); m.thuong(10); yield* m.cau(dep === 3 ? 'Ba bát đều tăm tắp! Mười xu của cháu.' : 'Đỡ cô một tay rồi. Mười xu của cháu nhé.'); m.may(...h.may, .8); continue
    }
    const l = yield* m.K.hoi('Cháu ăn chè gì?', [{ nhan: 'Chè đỗ đen' }, { nhan: 'Chè bà cốt' }, { nhan: 'Chè kho' }]); if (c === 'mua') m.tra(7)
    if (l === 2) yield* anCheKho(m); else {
      const L = CHE[l], b = batChe(m, L.c), cx = L.noi[0] ? -.33 : cho[0]; b.position.set(cx, cho[1], cho[2]); m.may([cx * .4 + L.noi[0] * .4, .98, .66], [cx * .5 + L.noi[0] * .5, .33, .02], .9); m.ke('Tự múc nhé. Giữ tới khoảng xanh thì buông tay.', 4)
      let v = yield* muc(m, b, L.noi); yield* m.cau(v > .95 ? 'Đầy có ngọn! Bưng khéo kẻo bỏng tay.' : v < .6 ? 'Ăn thế ít quá, cô thêm cho đầy.' : 'Múc khéo đấy, vừa bát.'); v = Math.max(.75, Math.min(1, v)); b.muc(v)
      const g = yield* m.hai('Thả sợi gừng', 'Rắc dừa nạo'); k.haiNut(null); b[g < 0 ? 'gung' : 'dua'].visible = true; kt.xi(2600, 1, .15, .05); m.ke(g < 0 ? 'Gừng cay ấm cổ.' : 'Dừa bùi bùi, thơm.', 1.6)
      m.may(...h.may, .8); let nong = 1, u = 0, dich = 0, n = 0, thoi = 0; const a0 = b.position.clone(); let vao = 0, hoi = 0
      m.khung = dt => { vao = Math.min(1, vao + dt * 1.6); nong = Math.max(0, nong - dt * .025); u += (dich - u) * Math.min(1, dt * 9); thoi -= dt; const e = em(kep(u)), p = m.TC(0, -.17 + .08 * e, -.34 + .15 * e); b.position.lerpVectors(a0, p, em(vao)); b.quaternion.copy(h.G.quaternion).invert().multiply(k.cam.quaternion); b.rotateX(.42 + .55 * e); if (vao > .8) m.cam(b.position.clone().add(m.HC(-.07, .01, .01)), b.position.clone().add(m.HC(.07, .01, .01))); else m.cam(null, null)
        if (h.s.khoi && (hoi += dt * (2 + 7 * nong)) > 1) { hoi = 0; h.s.khoi.them({ p: h.G.localToWorld(b.position.clone().add(V(ra(-.03, .03), .05, ra(-.03, .03)))), v: thoi > 0 ? m.HC(0, .1, -1.1).applyQuaternion(h.G.quaternion) : V(0, .16, 0), r0: .012, r1: .11, doi: 1.1, mau: '#ffffff', a: .06 + .16 * nong, noi: .05, gio: .3 }) } }
      yield .8; let bong = 0
      while (n < 4) {
        const q = yield* m.hai('Thổi cho nguội', 'Húp một ngụm'); k.haiNut(null)
        if (q < 0) { thoi = .7; nong = Math.max(.1, nong - .34); kt.xi(1100, .5, .7, .16, 0, 700); m.ke(nong > .5 ? 'Phù... còn nóng lắm.' : 'Phù... vừa miệng rồi.', 1.4); yield .8; continue }
        dich = 1; yield .35; if (nong > .55 && !bong) { bong = 1; dich = 0; kt.xi(2400, 1, .2, .15); if (navigator.vibrate) navigator.vibrate(40); m.ke('Ui, nóng! Phải thổi đã.', 1.8); nong -= .12; yield .8; continue }
        kt.xi(900, 2.2, .45, .22, 0, 1700); const v0 = v, v1 = v - .24; n++; m.hoan = 0; yield* m.K.di(.45, x => { v = v0 + (v1 - v0) * x; b.muc(n === 4 ? Math.max(0, v * (1 - x)) : v) }); dich = 0; m.ke([0, l ? 'Mật ngọt sánh, nếp dẻo.' : 'Đỗ bở tơi, ngọt thanh.', g < 0 ? 'Cay ấm xuống tận bụng.' : 'Dừa béo, ăn không ngán.', 'Tay ấm hẳn lên.', 'Sạch bát!'][n], 1.9); yield .7
      }
      k.haiNut(null); yield .5; m.khung = null; m.bo(b); m.cam(null, null)
    }
    yield* m.cau(chon(['Ăn chè đầu năm cho ngọt cả năm cháu nhé.', 'Bát để đấy cô rửa. Ấm người chưa?'])); if (!(yield* conNua(m, 'Ăn thêm bát nữa'))) break
  }
  m.noi('Đi khéo nhé cháu, trời rét đấy!', 1.8); yield .9; m.ra()
}
// chè kho: đĩa đặc rắc vừng, xắn từng miếng
function* anCheKho(m) {
  const { kt, h, k } = m, vl = H.mMon({ vang: '#d9a22c', ruot: '#e8bc58', nham: .7 }), q = m.them(H.mon(vl, g => g.tien([[0, .015], [.013, .0152], [.026, .015], [.039, .0152], [.05, .0148], [.059, .0125], [.066, .004], [.071, -.013], [0, -.014]], 0, 0, 0, (x, y, z) => y > .01 && Math.sin(x * 420) * Math.sin(z * 390) > .45 ? '#fbf2da' : '#d9a22c', 30))), d = m.them(dungKhoi(g => H.dia(g, 0, 0, 0, .1), mMin, false)), th = m.them(dungKhoi(g => { g.ong([0, 0, 0], [.085, .07, .03], .003, .004, '#c9ccd0', 5); g.o(0, -.006, -.008, .015, '#c9ccd0', [.8, .3, 1.2], 8) }, mMin, false))
  yield* m.cau('Chè kho cô quấy từ sáng, đỗ xanh với đường thôi. Xắn từng miếng mà ăn.')
  let u = 0, dich = 0, n = 0; const C = [[.05, .01, .045, .045], [-.04, .01, .05, .045], [.05, .01, -.02, .05], [-.03, .01, -.02, .075]]
  m.khung = dt => { u += (dich - u) * Math.min(1, dt * 11); const e = em(kep(u)); d.position.copy(m.TC(-.05, -.17, -.5)); d.quaternion.copy(h.G.quaternion).invert().multiply(k.cam.quaternion); d.rotateX(.55); q.quaternion.copy(d.quaternion); q.position.copy(d.position).addScaledVector(V(0, 1, 0).applyQuaternion(d.quaternion), .027); const c = C[Math.min(3, n)], t = V(c[0], .03, c[2]).applyQuaternion(q.quaternion).add(q.position); th.position.lerpVectors(m.TC(.05, -.12, -.46), t, e); th.quaternion.copy(d.quaternion); m.cam(d.position.clone().add(m.HC(-.09, -.015, .01)), th.position.clone().add(V(.085, .065, .03).applyQuaternion(th.quaternion))) }
  while (n < 4) {
    const c = yield* m.hai('Nhấp ngụm nước vối', 'Xắn một miếng'); k.haiNut(null)
    if (c < 0) { kt.xi(900, 2.2, .4, .15, 0, 1500); m.ke(n ? 'Nước vối chát nhẹ, hợp với đồ ngọt.' : 'Nước vối nóng, ấm bụng.', 1.8); yield .9; continue }
    dich = 1; m.hoan = 0; yield .3; vl.u.can.value[n].set(...C[n]); kt.xi(1300, 1, .12, .08); n++; dich = 0; m.ke([0, 'Mịn như bột, tan ngay trong miệng.', 'Vừng rang thơm quá.', 'Ngọt đậm, ăn với nước vối mới đúng.', 'Hết veo cả đĩa.'][n], 2); yield .9
  }
  m.khung = null; m.bo(q); m.bo(d); m.bo(th); m.cam(null, null)
}
