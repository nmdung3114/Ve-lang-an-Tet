// Hoàng ngồi câu ở bờ ao vuông lúc đi dạo. Hoàng là thanh niên, bạn cùng nhóm với Thủy, Vân, Ninh [Bạn kể]; tên, giới tính, quần áo lấy ở ban_be.js.
// Áo hoodie, mũ lưỡi trai, ghế nhựa, xô cá, lời thoại: tự thêm.
import * as D from './main.js'
import { dangKy } from './khu_vuc.js'
import { VIEC } from './dang_ky.js'
import { Nguoi, dungKhoi, mMin, mBong, taoKich, taoTieng, em, kep } from './c3_chung.js'
import { HOANG, NINH, VAN, THUY, doCua } from './ban_be.js'
import { q, E } from './cuoi_lang_so.js'
import { hoiMo } from './cuoi_lang.js'
import { taoMay, vaoMan, raMan } from './man_nho.js'
const { T, PI, V } = D, WY = -1.05, A = 30, B = -.72
const P = (a, b, y = 0) => { const [x, z] = q(a, b); return V(x, y, z) }, RA = Math.atan2(E.E2[0], E.E2[1]) // hướng nhìn ra ao
const G0 = P(A, B)
let H = null // {g, ng, can, ...} khi khu đang dựng
let man = null
const phao = P(A + .5, 3.1, WY + .03), ngon = V(0, 0, 0)

const caRo = () => dungKhoi(k => { // cá rô phi hai lạng
  k.o(0, 0, 0, .05, (x, y) => y > .012 ? '#5f6a4e' : '#b9bb9a', [.42, .8, 1.55], 12); k.o(0, 0, -.095, .03, '#6a7358', [.18, 1.2, .8], 7); k.o(0, .042, -.005, .03, '#56614a', [.12, .7, 1.4], 7); for (const s of [-1, 1]) k.o(s * .017, .012, .055, .006, '#141410') }, mBong)
const KHU_ = dangKy({
  ma: 'hoang-cau', hop: [G0.x - 2, G0.z - 2, G0.x + 2, G0.z + 2], gan: 60, xa: 85,
  *dung(khu) {
    const g = new T.Group(); khu.G.add(g); g.position.copy(G0); g.rotation.y = RA
    // ghế nhựa thấp, xô, hộp mồi, vợt
    const gan = m => { m.userData.khongChan = true; g.add(m); return m }
    gan(dungKhoi(k => {
      k.hop(.34, .035, .3, 0, .27, -.05, '#2f6fb8'); for (const x of [-.14, .14]) for (const z of [-.17, .07]) k.ong([x * 1.12, 0, z * 1.05 - .005], [x, .26, z], .02, .017, '#2a63a6', 6)
      k.tien([[0, .01], [.13, .01], [.17, .3], [.178, .305], [.162, .3], [.125, .03], [0, .03]], .62, 0, .1, '#d8dde0', 18); k.vong(.17, .006, .62, .3, .1, '#8f9599', [PI / 2, 0, 0], 20); k.o(.62, .2, .1, .15, '#5f7a78', [1, .03, 1], 14)
      k.hop(.2, .09, .14, -.5, .045, .16, '#c23a3a'); k.hop(.21, .02, .15, -.5, .1, .16, '#e8e4da')
      k.ong([-.75, .02, -.5], [-.42, .03, .5], .011, .009, '#8a6a3c', 6); k.vong(.16, .008, -.38, .03, .64, '#7d8388', [PI / 2, 0, 0], 16)
    })); yield
    const ng = new Nguoi({ ...doCua(HOANG, 'cauCa'), tu: 'thap', ct: 1 }); ng.dat(0, 0, 0, 0); g.add(ng.g); yield
    ng.g.traverse(m => { m.userData.khongChan = true })
    // cần trúc thuôn, dây cước, phao
    const can = gan(dungKhoi(k => { const N = 7; for (let i = 0; i < N; i++) { const a = i / N * 3.6, b = (i + 1) / N * 3.6, r = .015 * (1 - i / N * .8); k.ong([0, .012 * i * i * .3, a], [0, .012 * (i + 1) ** 2 * .3, b], r, r * .92, i % 2 ? '#c9a45e' : '#b8924e', 6); k.o(0, .012 * i * i * .3, a, r * 1.25, '#9a7638', [1, 1, .5], 6) } }))
    can.position.set(.1, .5, .3); can.rotation.x = -.42
    const day = new T.Mesh(new T.CylinderGeometry(.0028, .0028, 1, 4).translate(0, .5, 0), new T.MeshBasicMaterial({ color: 0xe6e8e4 })); day.userData.khongChan = true; khu.G.add(day)
    const ph = dungKhoi(k => { k.o(0, .02, 0, .022, '#e23a2a', [1, 1.2, 1], 10); k.o(0, -.012, 0, .02, '#f6f2e8', [1, 1, 1], 10); k.ong([0, .03, 0], [0, .1, 0], .004, .003, '#f2c84a', 5) }); ph.scale.setScalar(1.9); ph.userData.khongChan = true; khu.G.add(ph)
    const song = [0, 1].map(() => { const m = new T.Mesh(new T.RingGeometry(.9, 1, 28).rotateX(-PI / 2), new T.MeshBasicMaterial({ color: 0xf2f6f4, transparent: true, opacity: 0, depthWrite: false })); m.userData.khongChan = true; m.position.set(phao.x, WY + .02, phao.z); khu.G.add(m); return m })
    const ca = caRo(); ca.scale.setScalar(1.6); ca.visible = false; khu.G.add(ca)
    H = { g, ng, can, day, ph, song, ca, tS: 9, nhun: 0, keo: 0, nang: 0, len: 0, t: 0 }
    khu.don = () => { H = null }
    khu.buoc = dt => { khu.G.visible = !hoiMo; if (!hoiMo) song_(dt) }
  }
})
const UP = V(0, 1, 0), t1 = V(0, 0, 0)
const song_ = dt => {
  const h = H; h.t += dt
  // cá rỉa: phao nhấp vài nhịp rồi thôi
  h.tS -= dt; if (h.tS < 0) { h.tS = 6 + (h.t * 7.3 % 6); h.nhun = 1.5 }
  h.nhun = Math.max(0, h.nhun - dt)
  const lun = h.keo ? .12 * h.keo : h.nhun ? .035 * Math.abs(Math.sin(h.nhun * 9)) : 0
  h.can.rotation.x = -.42 - h.nang * .3 + .012 * Math.sin(h.t * 1.1) + (h.keo ? .03 * Math.sin(h.t * 31) * h.keo : 0)
  h.can.updateMatrixWorld(true); h.can.localToWorld(ngon.set(0, .176, 3.6))
  const p = h.ph.position; p.set(phao.x + .03 * Math.sin(h.t * .7), phao.y + .008 * Math.sin(h.t * 1.7) - lun, phao.z + .03 * Math.cos(h.t * .5))
  if (h.len > 0) { t1.copy(ngon); t1.y -= 1.95 - .3 * h.len; p.lerp(t1, em(kep(h.len))); p.x += .1 * Math.sin(h.t * 5) * h.len; h.ca.position.copy(p); h.ca.position.y -= .2; h.ca.rotation.set(-PI / 2 + .3 * Math.sin(h.t * 22), h.t * 2, .2 * Math.sin(h.t * 17)) }
  t1.copy(p).sub(ngon); const l = t1.length(); h.day.position.copy(ngon); h.day.scale.set(1, l, 1); h.day.quaternion.setFromUnitVectors(UP, t1.normalize())
  h.song.forEach((m, i) => { const u = (h.t * .55 + i * .5) % 1, manh = h.keo || (h.nhun ? .7 : .12); m.scale.setScalar(.05 + u * .45); m.material.opacity = h.len > .2 ? 0 : (1 - u) * .5 * manh })
  // tay cầm cần, mắt nhìn phao; có người tới gần thì ngẩng lên
  const c = h.can.localToWorld(t1.set(0, 0, .02)); h.ng.voi(1, c); h.ng.voi(0, h.can.localToWorld(ngon.set(0, .005, .3))); h.ng.nam(0).nam(1)
  const m = window.LANG.KB.k.cam.position; h.ng.nhinDi = man || m.distanceTo(h.g.position) < 6 ? m : h.ph.position
  h.ng.cui = .1 + (h.keo ? .1 : 0) - h.nang * .16; h.ng.buoc(dt, h.t)
}

// ===== nói chuyện =====
const noiChuyen = k => {
  const K = taoKich(k), M = taoMay(k), kt = taoTieng(k)
  const noi = (loi, g) => { g = g || 1.7 + loi.length * .055; k.noi(HOANG + ': ' + loi, g); H && H.ng.noi(g - .5); return g + .15 }
  // các chuyện; mỗi mục hỏi một lần
  const CHUYEN = [
    { nhan: 'Câu được gì chưa?', *f() { yield noi('Ba con rô phi, hai con bằng bàn tay. Con còn lại thì to lắm.'); yield noi('To nên nó đi mất rồi.') } },
    { nhan: 'Đàn vịt nhà cậu đâu?', *f() { yield noi('Nhốt trong chuồng cả. Thả ra đây thì chúng nó câu nhanh hơn tớ.'); yield noi('Mùng Bốn sang nhà tớ, tớ đãi trứng lộn.') } },
    { nhan: `${NINH} với ${VAN} đâu rồi?`, *f() { yield noi(`Ngoài bờ ruộng cạnh đường ra vành đai ấy, rủ nhau bắt chuột đồng.`); yield noi(`${NINH} quên cả giỏ, phải chạy về lấy. Cậu ra đấy mà xem.`) } },
    { nhan: 'Tối nay có đi đâu không?', *f() { yield noi(`${THUY} rủ cả bọn ra Phố Mới uống nước.`); yield noi('Cậu ra nhé. Ai đến sau người ấy trả tiền.') } }]
  const giatCan = function* () {
    yield noi('Đây, cầm hộ tớ. Bao giờ phao chìm hẳn thì giật.')
    H.ng.tay(0, -.2, .1, .3); M.toi(P(A - .5, -.25, 1.3).toArray(), phao.clone().setY(WY + .5).toArray(), 1.3); H.tS = 99; yield 2 + Math.random() * 2
    H.nhun = 1.1; kt.xi(900, 2, .2, .04); yield 1.6 + Math.random() * 1.6
    for (let lan = 0; ; lan++) {
      K.dan(.25, u => { if (H) H.keo = u }); kt.xi(500, 1.2, .5, .12, 0, 260)
      let bam = 0; k.viec('Giật cần', () => { bam = 1 }); let t = 0; yield dt => { t += dt; return bam || t > 2.6 }; k.viec('')
      if (bam) break
      H.keo = 0; H.nhun = .6; yield noi(lan ? 'Lại nhả rồi. Kệ, nó đói nó quay lại.' : 'Chậm một nhịp rồi. Chờ nó quay lại.'); yield 1.4
    }
    H.keo = 0; H.ca.visible = true; kt.xi(1500, .9, .6, .2, 0, 700); kt.keng(660, .03, .2)
    yield* K.di(1.1, u => { if (H) { H.nang = em(u); H.len = kep(u * 1.25) } }); M.toi(P(A - 1.7, -1.5, 1.5).toArray(), P(A + .35, .9, .95).toArray(), .9); yield noi('Được đấy! Rô phi, chừng hai lạng.')
    yield* K.di(.8, u => { if (H) H.nang = 1 - em(u) * .3 }); H.ca.visible = false; H.len = 0; kt.xi(700, 1, .3, .16, 0, 380); yield* K.di(.7, u => { if (H) H.nang = .7 * (1 - em(u)) })
    H.tS = 8; yield noi('Bỏ xô rồi. Tính là cậu câu, tớ ăn.')
  }
  function* kich() {
    M.toi(P(A - 1.75, .1 - 1.15, 1.32).toArray(), P(A + .05, B + .12, .86).toArray(), 0); yield .5
    yield noi('Ơ, cậu đấy à? Ngồi xuống đây, khẽ thôi, cá đang rỉa.')
    const con = [...CHUYEN]; let daGiat = false
    while (true) {
      const ds = [...con.slice(0, 2), ...(daGiat ? [] : [{ nhan: 'Cho tớ câu thử', f: giatCan, giat: 1 }]), { nhan: 'Thôi, tớ đi tiếp' }], i = yield* K.hoi('Nói gì với Hoàng?', ds), m = ds[i]
      if (!m.f) break
      yield* m.f(); if (m.giat) { daGiat = true; M.toi(P(A - 1.75, -1.05, 1.32).toArray(), P(A + .05, B + .12, .86).toArray(), 1.1); yield 1 } else con.splice(con.indexOf(m), 1)
    }
    yield noi('Ừ, đi đi. Được con nào to tớ gọi.', 2.6); raMan(k, mm)
  }
  const mm = { ten: 'Bờ ao vuông', bat() { man = mm; k.moi = { ruoc: 0, cho: .1, nuoc: .7, den: 0, dem: k.laDem() }; K.bat(kich); k.may = dt => M.buoc(dt) }, buoc(dt) { if (H) K.buoc(dt) }, tat() { K.tat(); man = null; if (H) { H.keo = H.nang = H.len = 0; H.ca.visible = false; H.tS = 5; H.ng.noi(0) } }, lui() { raMan(k, mm); return true } }
  return mm
}
VIEC.push({ gan: (s, d, p) => !man && !hoiMo && !!H && Math.hypot(p.x - G0.x, p.z - G0.z) < 4.2, chu: 'Nói chuyện với ' + HOANG, lam: k => vaoMan(k, noiChuyen) })
void mMin; void KHU_
