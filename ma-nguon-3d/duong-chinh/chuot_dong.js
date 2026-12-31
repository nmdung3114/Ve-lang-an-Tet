// Bắt chuột đồng ở bờ ruộng cạnh đường ra vành đai, sau vụ gặt: tìm hang, bịt ngách, hun khói rơm hoặc đổ nước, úp giỏ, rồi nướng rơm nếu muốn.
// Cách làm theo báo: Thái Bình có đào hang, hun khói, đổ nước, chó đánh hơi, đắp lại bờ sau khi bắt (vietnamnet.vn 152529, danviet.vn 7777903475);
// bịt ngách bằng rơm chừa một cửa, úp giỏ ở cửa ra lấy từ bài về Đồng Tháp (sggp.org.vn 450718, baophapluat.vn 225835), chưa thấy bài nào tả riêng cho Bắc Bộ.
// Chỗ ruộng, con chó Vàng, lời thoại, giỏ úp: tự thêm. Không dùng điện, không dùng thuốc.
import * as D from './main.js'
import { dangKy } from './khu_vuc.js'
import { VIEC, NOI_THEM, NEN, CHAN } from './dang_ky.js'
import { Nguoi, taoKich, taoTieng, tayMinh, kep, em, dungKhoi, chanBuoc } from './c3_chung.js'
import { khoi, lua } from './c4_nha.js'
import { taoNutGiu } from './c15_nut.js'
import { NINH, VAN, doCua } from './ban_be.js'
import { q, nguoc, E } from './cuoi_lang_so.js'
import { hoiMo } from './cuoi_lang.js'
import { taoMay, vaoMan, raMan } from './man_nho.js'
import * as X from './chuot_do.js'
const { T, PI, V, at } = D, DTM = /[?&]dt\b/.test(location.search) || typeof matchMedia !== 'undefined' && matchMedia('(pointer:coarse)').matches
// khung riêng: +x dọc bờ ra phía đồng, +z sang thửa đã gặt; gốc ở (a,b) = (-4,132) của khung cuối làng
const [GX, GZ] = q(-4, 132), RY = Math.atan2(-E.E1[1], E.E1[0]), DAI = [-12, 30]
const vao = (x, z) => { const [a, b] = nguoc(x, z); return [a + 4, b - 132] }
const xa = (p, x, z) => { const [a, b] = vao(p.x, p.z); return Math.hypot(a - x, b - z) }
const CHO_HANG = [-6, 0, 6], ra = (a, b) => a + (b - a) * Math.random(), chon = l => l[Math.random() * l.length | 0]
// chỗ các ngách so với cửa chính: ba ngách phải bịt, một ngách chừa để hun
const NGACH = [[.95, .4], [-.62, .47], [1.62, .24]], CUA_KHOI = [-1.45, .2]
let S = null, man = null

const KHU_ = dangKy({
  ma: 'chuot-dong', hop: [GX - 14, GZ - 6, GX + 26, GZ + 22], gan: 70, xa: 100,
  *dung(khu) {
    const g = new T.Group(); g.position.set(GX, 0, GZ); g.rotation.y = RY; khu.G.add(g); g.updateMatrixWorld(true)
    const s = { g, t: 0, chuot: [] }, them = (m, x = 0, y = 0, z = 0) => { m.position.set(x, y, z); g.add(m); return m }
    g.add(X.boRuong(...DAI)); yield
    g.add(X.matRuong(-12, 26, 1.15, 17)); yield
    g.add(X.gocRa(-11.4, 25.4, 1.7, 16.4, DTM ? 1100 : 2600)); yield
    g.add(X.coBo(...DAI, DTM ? 420 : 900), X.cucDat(...DAI, DTM ? 420 : 800)); yield
    // ba hang: một hang đang ở, hai hang bỏ; mỗi lượt đổi chỗ
    s.moi = X.hangMoi(); s.cu = [X.hangCu(0), X.hangCu(1)]; g.add(s.moi, ...s.cu); s.ng = [...NGACH, CUA_KHOI].map(() => { const h = X.ngach(); g.add(h); return h }); yield
    s.rom = [0, 1, 2].map(() => them(X.nuiRom())); them(X.dongRom(), 9.6, 0, 3.6); them(X.dongRom(), 11.3, 0, 4.4).rotation.y = 1.2; yield
    for (let i = 0; i < 5; i++) { s.chuot.push(them(X.taoChuot())); s.chuot[i].visible = false } yield
    s.cho = them(X.taoCho(), -2.6, 0, 1.9); yield
    s.gio = them(X.gioTre(), 1.9, 0, 2.5); s.long = them(X.longTre(), 2.7, 0, 2.7); yield
    s.bui = them(X.buiRom()); s.quat = them(X.quatNan()); s.xo = them(X.xoNuoc(), 3.4, 0, 2.3); s.bun = them(dungKhoi(k => { for (let i = 0; i < 26; i++) k.o(X.rg(-.17, .17), X.rg(-.13, .13), X.rg(-.01, .03), X.rg(.03, .06), X.lay(['#5c3f29', '#6b4a31', '#78573a']), [1.2, 1, .6], 6) }))
    s.dong = them(new T.Mesh(new T.CylinderGeometry(1, .8, 1, 7, 1, true).translate(0, -.5, 0), new T.MeshStandardMaterial({ color: 0xa9a78a, roughness: .15, transparent: true, opacity: .75, side: 2 }))); s.vung = them(new T.Mesh(new T.CircleGeometry(1, 24).rotateX(-PI / 2), new T.MeshStandardMaterial({ color: 0x5a5340, roughness: .05 }))); yield
    s.kh = khoi(DTM ? 9 : 13, 0xf4f1ea); s.ro = khoi(5, 0xf4f1ea); s.kc = khoi(5, 0xf4f1ea); g.add(s.kh, s.ro, s.kc)
    s.tay = tayMinh('#4a5f7a'); for (const t of s.tay.t) t.add(dungKhoi(k => k.ong([0, .3, 0], [0, 2.6, 0], .062, .09, '#4a5f7a', 10))); g.add(s.tay); yield
    s.ninh = new Nguoi({ ...doCua(NINH, 'raDong'), ct: 1 }); chanBuoc(s.ninh); g.add(s.ninh.g); yield
    s.van = new Nguoi({ ...doCua(VAN, 'raDong'), ct: 1 }); chanBuoc(s.van); g.add(s.van.g); yield
    // bếp rơm, ba xiên
    const bep = s.bep = new T.Group(); bep.position.set(2, 0, 6.2); g.add(bep)
    bep.add(dungKhoi(k => { k.o(0, .02, 0, .5, (x, y, z) => Math.hypot(x, z) < .3 ? '#1e1a17' : '#4a4038', [1.15, .09, 1], 16); for (let i = 0; i < 90; i++) { const a = X.rg(0, 6.283), r = X.rg(.05, .5), c = a + X.rg(-1, 1); k.ong([r * Math.cos(a), .05 + .1 * X.rn(), r * Math.sin(a)], [r * Math.cos(a) + .16 * Math.cos(c), .05 + .12 * X.rn(), r * Math.sin(a) + .16 * Math.sin(c)], .005, .003, r < .3 ? X.lay(['#3a2c20', '#ff8a2a', '#5a4430']) : X.lay(['#d9bd6e', '#b8954a', '#8a6f3c']), 3) } for (const z of [-.3, .2]) { for (const x of [-.66, .66]) k.ong([x, 0, z], [x, .46, z], .016, .013, '#7a5c3c', 6); k.ong([-.72, .43, z], [.72, .43, z], .012, .011, '#8a6a44', 6) } }))
    s.lua = [lua({ value: 0 }, .95, .42), lua({ value: 0 }, .75, .36)]; s.lua.forEach((l, i) => { l.position.set(i ? .12 : -.08, .06, i ? .1 : -.05); bep.add(l) }); s.xien = [-.36, 0, .36].map(x => { const n = X.xienNuong(); n.position.set(x, .465, 0); n.scale.setScalar(1.45); bep.add(n); return n })
    bep.traverse(m => { m.userData.khongChan = true }); g.traverse(m => { m.userData.khongChan = true })
    S = khu.canh = s; nghi(); khu.don = () => { S = khu.canh = null }
    khu.buoc = dt => { khu.G.visible = !hoiMo; if (!hoiMo) buoc(dt) }
  }
})
// xếp chỗ hang cho một lượt: i là hang đang có chuột
const xepHang = i => { const s = S, l = [0, 1, 2].filter(j => j !== i); s.i = i; s.x = CHO_HANG[i]; s.moi.position.x = s.x; s.moi.scale.y = 1; s.moi.visible = true; s.cu.forEach((c, j) => { c.position.x = CHO_HANG[l[j]] }); [...NGACH, CUA_KHOI].forEach(([x, y], j) => { X.datSuon(s.ng[j], s.x + x, y); s.ng[j].visible = true }); s.bun.visible = false }
// lúc chưa chơi: Ninh, Vân đứng ngó bờ, chó đi đánh hơi
const nghi = () => { const s = S; xepHang(2); s.ninh.tuThe('dung').dat(-1.7, .03, 2.7, 2.7); s.van.tuThe('dung').dat(.7, .03, 2.9, -2.8); for (const p of [s.ninh, s.van]) { p.di = null; p.vui = 0; p.lam = ''; p.an = 0; p.ch.dung.visible = true; p.g.visible = true } for (const c of s.chuot) c.visible = false; s.rom.forEach((r, i) => { r.position.set(1.2 + i * .28, .08, 2.35 + .1 * (i % 2)); r.visible = true; r.scale.setScalar(1) }); for (const m of [s.bui, s.quat, s.dong, s.vung, s.kh, s.ro, s.kc, s.tay, s.bep]) m.visible = false; s.gio.position.set(1.9, .03, 2.5); s.gio.rotation.set(0, 0, 0); s.long.position.set(2.7, .03, 2.7); s.xo.position.set(3.4, .03, 2.3); s.xo.rotation.set(0, 0, 0); s.xo.visible = s.gio.visible = s.long.visible = true; s.cho.di = null; s.cho.lam = ''; s.cho.y0 = 0 }
// mặt đất dưới chân: ruộng hoặc mặt bờ
const san = (x, z) => .03 + X.caoBo(x, z)
const buocNguoi = (p, dt, t) => {
  let d = false; const g = p.g.position, y0 = san(g.x, g.z); g.y = y0
  if (p.di) { const x = p.di[0] - g.x, z = p.di[1] - g.z, l = Math.hypot(x, z), v = Math.min(l, 1.5 * dt); if (l < .05) { p.di = null } else { g.x += x / l * v; g.z += z / l * v; p.xoay = Math.atan2(x, z); d = true } }
  for (const c of p.cd) c.visible = d; if (p.tu === 'dung') p.ch.dung.visible = !d
  if (d) { const f = t * 5.4; p.nghi(); for (const i of [0, 1]) { const a = f + i * PI; p.cd[i].rotation.x = -Math.sin(a) * .46; p.cd[i].g.rotation.x = .12 + .75 * Math.max(0, Math.cos(a + .35)); p.tay(i, (i ? 1 : -1) * .25, -.03, .06 - .2 * Math.sin(a)) } }
  else if (p.vui > 0) { p.vui -= dt; g.y = y0 + Math.abs(Math.sin(t * 7)) * .08 * Math.min(1, p.vui); p.tay(0, -.24, .66, .2).tay(1, .24, .66, .2); if (p.vui <= 0) p.nghi() }
  else if (p.lam === 'cui') { p.cui = .5; p.tay(0, -.12, -.02, .42).tay(1, .12, -.02, .42) } else if (p.lam === 'xien') { p.cui = .15; p.tay(0, -.1, .1, .42).tay(1, .14, .12 + .02 * Math.sin(t * 2), .44) } else { p.cui = p.tu === 'dung' ? .05 : .12; p.nghi() }
  p.buoc(dt, t)
}
const buocCho = (c, dt, t) => { // chó: đi tới c.di = [x,z,tốc độ]
  let v = 0; const g = c.position; c.y0 ??= 0
  if (c.di) { const x = c.di[0] - g.x, z = c.di[1] - g.z, l = Math.hypot(x, z); if (l < .08) { const f = c.toi; c.di = c.toi = null; f && f() } else { v = c.di[2]; const w = Math.atan2(x, z), e = Math.atan2(Math.sin(w - c.rotation.y), Math.cos(w - c.rotation.y)); c.rotation.y += e * Math.min(1, dt * 8); const m = Math.min(l, v * dt) * Math.max(.25, Math.cos(e)); g.x += Math.sin(c.rotation.y) * m * .4 + x / l * m * .6; g.z += Math.cos(c.rotation.y) * m * .4 + z / l * m * .6 } } else if (c.nhin !== undefined) { const e = Math.atan2(Math.sin(c.nhin - c.rotation.y), Math.cos(c.nhin - c.rotation.y)); c.rotation.y += e * Math.min(1, dt * 6) }
  g.y = .03 + X.caoBo(g.x, g.z) * (g.z < 1.2 ? 1 : 0); c.buoc(dt, v, t)
}
const buoc = dt => {
  const s = S; s.t += dt; const t = s.t
  if (!man) { const xn = xa(window.LANG.KB.k.cam.position, 0, 2.5); for (const m of [s.ninh.g, s.van.g, s.cho, s.gio, s.long, s.xo, s.moi, ...s.ng, ...s.cu, ...s.rom]) m.visible = xn < 42; if (xn >= 42) return; const c = s.cho; c.hit = c.di || Math.sin(t * .5) > 0 ? 1 : 0; c.vay = .6; c.ngoi = 0; if (!c.di && Math.sin(t * .37) > .6) c.di = [ra(-5, 4), ra(1.6, 2.3), .7]; const m = window.LANG.KB.k.cam.position, gan = xa(m, 0, 2.5) < 9; for (const p of [s.ninh, s.van]) p.nhinDi = gan ? m : null }
  buocNguoi(s.ninh, dt, t); buocNguoi(s.van, dt, t + 1.3); buocCho(s.cho, dt, t)
}

// ===== lượt chơi =====
const batChuot = k => {
  const K = taoKich(k), M = taoMay(k), kt = taoTieng(k), nut = taoNutGiu(), cv = k.ren.domElement, s = S, tn = D.V(0, 0, 0)
  let tay = null, trongTay = null, khung = null, bat = 0, chao = 0, lan = 0
  const W = (x, y, z) => s.g.localToWorld(V(x, y, z)).toArray(), may = (p, h, g) => M.toi(W(...p), W(...h), g)
  const ai = { [NINH]: s.ninh, [VAN]: s.van }, noi = (ten, loi, g) => { g = g || 1.5 + loi.length * .055; k.noi(ten + ': ' + loi, g); for (const n in ai) { ai[n].noiT = 0; ai[n].nhinDi = null } ai[ten].noi(g - .5); ai[ten].nhinDi = k.cam.position; return g + .1 }
  const chit = (v = .035) => { for (let i = 0; i < 2 + (Math.random() * 2 | 0); i++) kt.keng(ra(3000, 4200), v, .07, i * .09 + Math.random() * .03, 'triangle') }, gau = (n = 1) => { for (let i = 0; i < n; i++) { kt.giong(330, .13, .22, i * .3, 620, 1250, 210); kt.xi(900, 1, .1, .1, i * .3, 500) } }
  // ----- ngón tay: toạ độ màn hình và tia vào khung ruộng
  const tia = (x, y) => { const o = k.cam.position.clone(), d = V(x / innerWidth * 2 - 1, 1 - y / innerHeight * 2, .5).unproject(k.cam).sub(o).normalize(), i = s.g.matrixWorld.clone().invert(); return [o.applyMatrix4(i), d.transformDirection(i)] }
  const catY = (x, y, h) => { const [o, d] = tia(x, y); if (d.y > -.02) return null; return o.addScaledVector(d, (h - o.y) / d.y) }
  const catSuon = (x, y) => { const [o, d] = tia(x, y), n = V(0, X.SUON, X.CAO).normalize(), a = X.trenSuon(0, 0).addScaledVector(n, .07), c = d.dot(n); if (c < -.02) { const p = o.clone().addScaledVector(d, a.sub(o).dot(n) / c); if (p.y > .09) return p.y < .62 ? p : p.setY(.62) } return catY(x, y, .1) }
  const chieu = (x, y, z) => { const p = s.g.localToWorld(tn.set(x, y, z)).project(k.cam); return [(p.x + 1) / 2 * innerWidth, (1 - p.y) / 2 * innerHeight] }, gan = (e, p) => { const [x, y] = chieu(p.x, p.y, p.z); return Math.hypot(x - e.x, y - e.y) }
  const nghe = { pointerdown: e => { if (tay) return; tay = { id: e.pointerId, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, dx: 0, dy: 0, xa: 0 }; trongTay && trongTay.xuong && trongTay.xuong(tay) }, pointermove: e => { if (!tay || e.pointerId !== tay.id) return; tay.dx = e.clientX - tay.x; tay.dy = e.clientY - tay.y; tay.x = e.clientX; tay.y = e.clientY; tay.xa = Math.max(tay.xa, Math.hypot(tay.x - tay.x0, tay.y - tay.y0)); trongTay && trongTay.keo && trongTay.keo(tay) }, pointerup: e => { if (!tay || e.pointerId !== tay.id) return; const o = tay; tay = null; trongTay && trongTay.tha && trongTay.tha(o) } }; nghe.pointercancel = nghe.pointerup
  // hai tay cầm đồ: a, b là chỗ nắm trong khung ruộng
  const cam = (a, b) => { const c = s.g.worldToLocal(k.cam.position.clone()), w = V(1, 0, 0).applyQuaternion(k.cam.quaternion).transformDirection(s.g.matrixWorld.clone().invert()); s.tay.visible = !!(a || b); [a, b].forEach((p, i) => { s.tay.t[i].visible = !!p; if (p) s.tay.dat(i, p, p.clone().lerp(c, .45).add(V(0, -.42, 0)).addScaledVector(w, i ? .24 : -.24)) }) }
  const an = () => { for (const m of [s.bui, s.quat, s.dong, s.vung, s.kh, s.ro, s.kc, s.tay, s.bep]) m.visible = false }
  const doi = function* (f, goi) { let t = 0; yield dt => { t += dt; return f(t) }; void goi }

  // 1. tìm hang: kéo ngang để men theo bờ, chó đi trước đánh hơi
  const timHang = function* () {
    an(); lan++; const cu = s.i; xepHang(lan === 1 ? chon([0, 2]) : chon([0, 1, 2].filter(i => i !== cu))); let x = lan === 1 ? 0 : CHO_HANG[cu], X_ = x, xem = -1, bao = 0
    s.ninh.lam = s.van.lam = ''; s.ninh.dat(x - 2.3, .6, 0, .25); s.van.dat(x + 2.5, .6, .05, -.3); s.gio.position.set(x + 2.9, .03, 3.1); s.long.position.set(x + 3.5, .03, 3); s.xo.visible = false; s.rom.forEach(r => { r.visible = false }); const c = s.cho; c.ngoi = 0; c.hit = 1; c.vay = .7
    may([x, 1.6, 4.9], [x, .3, .6], lan === 1 ? 0 : 1); khung = dt => { X_ += (x - X_) * Math.min(1, dt * 7); if (xem < 0) M.toi(W(X_, 1.6, 4.9), W(X_, .3, .6), 0) }
    noi(lan === 1 ? NINH : VAN, lan === 1 ? 'Gặt xong là nó rúc hết vào bờ này. Hang nào đất còn mới là hang có chuột.' : 'Bờ này còn hang nữa. Đi dọc ra xem.')
    trongTay = { keo: e => { if (xem < 0) x = kep(x - e.dx * .0135, -7.2, 7.2) }, tha: e => { if (e.xa > 12 || xem >= 0) return; const i = CHO_HANG.findIndex(h => gan(e, V(h, .2, 1)) < 95); if (i >= 0) xem = i } }
    let tq = 0
    while (true) {
      xem = -1; yield dt => {
        tq -= dt; const i = CHO_HANG.findIndex(h => Math.abs(h - X_) < 1.9); k.viec(i < 0 ? '' : 'Soi hang này', () => { xem = i })
        if (Math.abs(s.x - X_) < 3.2) { if (!bao) { bao = 1; c.di = [s.x + .55, 1.75, 2.2]; c.toi = () => { c.nhin = -2.4; c.vay = 1.3; gau(2) } } } else if (!c.di && tq < 0) { tq = 1.2; bao = 0; c.di = [X_ + ra(-1.6, 1.6), ra(1.5, 1.9), 1.3] } else if (c.di && Math.abs(c.di[0] - X_) > 4) c.di = null
        return xem >= 0
      }
      k.viec(''); const h = CHO_HANG[xem]; may([h + .25, .95, 2.6], [h, .16, 1.0], .8); c.di = [h + (X_ > h ? 1.5 : -1.5), 1.9, 2.6]; c.toi = () => { c.nhin = h > c.position.x ? 1.9 : -1.9 }; yield 1
      if (xem === s.i) break
      yield noi(VAN, xem === (s.i === 0 ? 1 : 0) ? 'Mạng nhện còn nguyên thế kia, bỏ lâu rồi.' : 'Cỏ mọc kín cửa, chẳng con nào ra vào.'); M.toi(W(X_, 1.6, 4.9), W(X_, .3, .6), .7); yield .7
    }
    trongTay = null; khung = null; chit(); yield noi(NINH, 'Đất còn ướt, có cả dấu chân. Đúng nó rồi!')
  }
  // 2. bịt ngách: cầm nùi rơm kéo vào từng lỗ
  const bitNgach = function* () {
    const x = s.x, cho = NGACH.map(([a, b]) => X.trenSuon(x + a, b).add(V(0, .02, .03))), xong = [0, 0, 0], R = s.rom, goc = R.map((_, i) => V(x - .55 + i * .5, .1, 2.02 + .08 * (i % 2)))
    may([x + .1, 1.28, 3.5], [x + .05, .28, .95], 1.1); s.cho.di = [x + 2.35, 2.2, 1.8]; s.cho.toi = () => { s.cho.nhin = -1.9; s.cho.ngoi = 1; s.cho.hit = 0 }; s.ninh.di = [x - 2.35, 0]; s.van.di = [x + 2.5, .05]
    R.forEach((r, i) => { r.position.copy(goc[i]); r.visible = true; r.scale.setScalar(1) }); yield 1.1; noi(VAN, 'Có ba ngách thông ra ngoài. Lấy rơm nhét kín đi, kẻo nó chuồn.')
    let g = -1, im = 0, tho = 0, tt = 0; const c = s.chuot[0], nha = (i, j) => { if (xong[j]) return false; xong[j] = 1; R[i].xong = 1; kt.xi(1600, .8, .3, .12, 0, 700); K.dan(.22, u => { R[i].position.lerp(cho[j], u); R[i].scale.setScalar(1 - .12 * u) }); im = 0; if (Math.random() < .7) chit(.02); return true }
    R.forEach(r => { r.xong = 0 })
    trongTay = { xuong: e => { let b = 120; R.forEach((r, i) => { if (r.xong) return; const l = gan(e, r.position); if (l < b) { b = l; g = i } }); if (g >= 0) kt.xi(2400, .9, .15, .05) }, keo: e => { if (g < 0) return; const p = catSuon(e.x, e.y - 14); if (p) R[g].position.set(kep(p.x, x - 2.4, x + 2.6), p.y, kep(p.z, .5, 2.4)) }, tha: () => { if (g < 0) return; const i = g; g = -1; const [px, py] = chieu(...R[i].position.toArray()); let j = -1, b = 78; cho.forEach((h, n) => { if (xong[n]) return; const l = gan({ x: px, y: py }, h); if (l < b) { b = l; j = n } }); if (j < 0 || !nha(i, j)) { const p = R[i].position.clone(); K.dan(.3, u => R[i].position.lerpVectors(p, goc[i], em(u))) } } }
    yield dt => {
      im += tay ? 0 : dt; tt += dt; const con = [0, 1, 2].filter(j => !xong[j])
      // chuột ló mũi ở ngách chưa bịt
      const j = con[Math.floor(tt / 2.2) % (con.length || 1)], u = Math.sin(kep((tt % 2.2) / 1.5) * PI); if (con.length && u > .02) { tho = 1; c.visible = true; c.position.copy(cho[j]).add(V(0, -.075, -.17 + .12 * u)); c.rotation.set(0, .3 * Math.sin(tt * 3), 0); c.buoc(dt, 0, tt) } else c.visible = false
      k.viec(im > 6 && con.length ? 'Nhét rơm' : '', () => { const i = R.findIndex(r => !r.xong); i >= 0 && nha(i, con[0]) }); return !con.length
    }
    void tho; c.visible = false; trongTay = null; k.viec(''); yield .5
  }
  // 3a. hun khói: phẩy ngón tay qua lại để quạt
  const hunKhoi = function* () {
    const x = s.x + CUA_KHOI[0], h = X.trenSuon(x, CUA_KHOI[1]); let muc = 0, ro = -1, daRo = 0, qx = .2, qd = 0, huong = 0, t = 0, im = 0, tk = 0
    may([x + .55, 1.18, 3.05], [x + .5, .3, .95], 1); s.bui.position.set(h.x, h.y - .01, h.z + .06); s.bui.rotation.set(-.28, 0, 0); s.bui.visible = s.quat.visible = s.kh.visible = true; s.kh.position.set(h.x, h.y + .02, h.z + .05); yield .5
    kt.xi(2600, .8, .5, .06, 0, 900); noi(NINH, 'Rơm ẩm cho nhiều khói. Phẩy quạt qua lại, đẩy khói vào hang.')
    const them = d => { muc = Math.min(ro >= 0 ? Math.min(muc + 1, .46) : 1, muc + d); chao = Math.min(1, chao + d * 9); if (ro < 0) im = 0 }, nhet = () => { if (ro < 0) return; const r = s.rom.find((_, i) => i === ro); kt.xi(1600, .8, .3, .12, 0, 700); K.dan(.3, u => r.scale.setScalar(.88 + .45 * u)); ro = -1; noi(VAN, 'Kín rồi, quạt tiếp đi.', 2.4) }
    trongTay = { keo: e => { qx = kep(qx + e.dx * .0042, -.32, .5); if (Math.abs(e.dx) > 1) { const n = Math.sign(e.dx); if (n !== huong) { huong = n; kt.xi(700, .7, .28, .09, 0, 1500) } them(Math.min(.02, Math.abs(e.dx) * .00052)) } }, tha: e => { if (ro >= 0 && e.xa < 16 && gan(e, s.rom[ro].position) < 95) nhet() } }
    yield dt => {
      t += dt; im += dt; chao = Math.max(0, chao - dt * .9); k.thanh(muc, 'Khói trong hang'); qd += (qx - qd) * Math.min(1, dt * 16)
      if (!daRo && muc > .44) { daRo = 1; ro = chon([0, 1, 2]); noi(VAN, 'Khói xì ra ngách kia kìa, nhét thêm rơm!'); s.ro.position.copy(s.rom[ro].position).add(V(0, .05, .05)) }
      s.ro.visible = ro >= 0; if (ro >= 0) s.ro.buoc(t, .9, .42, 1, .5); tk += dt * (.3 + .4 * chao); s.kh.buoc(tk, .75 + .35 * chao, .42 + .4 * chao, .75 + .5 * chao, 1)
      s.kc.visible = muc > .6; s.kc.position.copy(X.trenSuon(s.x, .2)); if (s.kc.visible) s.kc.buoc(t, .8, .34, 1.8 * (muc - .5), .4)
      const p = V(h.x + .12 + qd, .46, h.z + .72); s.quat.position.copy(p); s.quat.rotation.set(-1.0, .25 * huong * chao, -.5 + qd * .9); cam(null, V(0, -.13, .01).applyEuler(s.quat.rotation).add(p))
      k.viec(ro >= 0 && im > 3 ? 'Nhét thêm rơm' : ro < 0 && im > 6 ? 'Quạt khói' : '', () => { if (ro >= 0) nhet(); else { huong = -huong || 1; qx = .1 + .3 * huong; kt.xi(700, .7, .28, .09, 0, 1500); them(.13) } }); if (muc > .75 && Math.random() < dt * 1.2) chit(.02)
      return muc >= 1
    }
    trongTay = null; k.viec(''); k.thanh(null); s.quat.visible = false; cam()
  }
  // 3b. đổ nước: vuốt lên để nghiêng xô, nghiêng quá thì trào ra ngoài
  const doNuoc = function* () {
    const x = s.x + CUA_KHOI[0], h = X.trenSuon(x, CUA_KHOI[1]); let muc = 0, con = 1, ng = 0, dich = 0, xo = 1, thay = 0, tr = 0, daNhac = 0, im = 0, tu = 0, tk = 0
    may([x + .3, 1.32, 3.0], [x + .3, .3, .9], 1); s.xo.visible = true; s.vung.visible = true; s.vung.position.set(h.x, .055, 1.45); s.vung.scale.setScalar(.01); yield .5
    noi(NINH, 'Vuốt lên để nghiêng xô. Rót từ từ cho nước vào hết hang.')
    trongTay = { keo: e => { dich = kep(dich - e.dy * .0072); im = 0; tu = 0 }, tha: () => { dich = 0 } }
    yield dt => {
      im += dt; if (tu > 0) { tu -= dt; dich = tu > 0 ? .66 : 0 } ng += (dich - ng) * Math.min(1, dt * 7); let chay = 0
      if (thay > 0) { thay -= dt; if (thay <= 0) { con = 1; xo++; kt.xi(500, 1, .4, .16, 0, 900) } } else if (ng > .38 && con > 0) { chay = (ng - .3) * .95; con -= chay * dt; const vaoHang = ng > .84 ? .35 : 1; muc += chay * dt * vaoHang * .36; tr = ng > .84 ? 1 : 0; if (tr && !daNhac) { daNhac = 1; noi(VAN, 'Nghiêng vừa thôi, trào hết ra ngoài kìa.', 2.6) } if ((tk -= dt) < 0) { tk = .16; kt.xi(ra(700, 1300), .9, .28, .07 + chay * .1, 0, 420) } if (con <= 0) { thay = 1.1; dich = 0; if (tay) tay = null } }
      k.thanh(Math.min(1, muc), 'Nước trong hang'); const xuong = thay > 0 ? Math.sin(thay / 1.1 * PI) * .7 : 0, p = V(h.x + .02, .66 - xuong, h.z + .36 + xuong * .5); s.xo.position.copy(p); s.xo.rotation.set(-ng * 1.75, 0, 0); s.xo.nuoc.visible = con > .05 && thay <= 0; s.xo.nuoc.position.y = .06 + .15 * con; s.xo.nuoc.rotation.x = ng * 1.2 * (con > .2 ? 1 : .5)
      const m = V(0, .25, -.13).applyEuler(s.xo.rotation).add(p); s.dong.visible = chay > 0; if (chay > 0) { const d = V(h.x, h.y + (tr ? .16 : 0), h.z + (tr ? .12 : .01)).sub(m), l = d.length(), r = .012 + .03 * chay; s.dong.position.copy(m); s.dong.scale.set(r * 1.5, l, r); s.dong.quaternion.setFromUnitVectors(V(0, -1, 0), d.normalize()) }
      s.vung.scale.set(.1 + .5 * kep(muc) + .2 * tr, 1, .1 + .26 * kep(muc)); cam(V(-.13, .24, 0).applyEuler(s.xo.rotation).add(p), V(.13, .06, .04).applyEuler(s.xo.rotation).add(p))
      k.viec(im > 6 && thay <= 0 ? 'Rót nước' : '', () => { tu = 1.3 }); if (muc > .7 && Math.random() < dt * 1.2) chit(.02)
      return muc >= 1
    }
    trongTay = null; k.viec(''); k.thanh(null); s.dong.visible = false; cam(); s.xo.position.set(s.x - 2.6, .03, 1.9); s.xo.rotation.set(0, 0, 0)
  }
  // 4. úp giỏ: chuột ló ra, khựng, rồi vọt; chạm đúng chỗ nó chạy
  const upGio = function* () {
    const x = s.x, N = 6, G = s.gio, ds = [], g = { p: V(x, .75, 2.15), d: V(x, .75, 2.15), t: 0, lam: '', con: null }; let ra_ = 0, cho_ = .6, truot = 0
    may([x + .05, 1.78, 4.35], [x, .06, 1.95], .9); s.ninh.di = [x - 2.2, .05]; s.van.di = [x + 2.3, 0]; s.long.position.set(x + 1.75, .03, 2.0); const c = s.cho; c.ngoi = 0; c.hit = 0; c.di = [x - 1.9, 2.5, 2]; c.toi = () => { c.nhin = 1.6 }
    k.noi(''); yield .7; noi(NINH, 'Sắp ra đấy! Nó chạy đằng nào thì úp giỏ đằng ấy.', 3); nut.dem([['Bắt được', bat]])
    const up = (px, pz) => { if (g.lam) return; let q = null, b = .75; for (const r of ds) { if (r.tt === 'cho' || r.tt === 'het') continue; const l = Math.hypot(r.o.position.x - px, r.o.position.z - pz); if (l < b) { b = l; q = r } } if (q) { const v = q.tt === 'chay' ? q.v * .13 : 0; px += (q.o.position.x + Math.sin(q.w) * v - px) * .75; pz += (q.o.position.z + Math.cos(q.w) * v - pz) * .75 } g.d.set(kep(px, x - 2.6, x + 2.6), .03, kep(pz, 1.3, 3.5)); g.lam = 'xuong'; g.t = 0; g.a = g.p.clone(); kt.xi(900, .8, .14, .08, 0, 1800) }
    trongTay = { xuong: e => { const p = catY(e.x, e.y, .05); if (p) up(p.x, p.z) } }
    const moi = () => { const o = s.chuot.find(o => !o.visible && !o.nhot); if (!o) return; ra_++; o.visible = true; o.rotation.set(0, 0, 0); o.position.set(x, .12, .82); ds.push({ o, tt: 'tho', t: ra(.7, 1.3), w: ra(-.55, .55), v: 0, lech: ra(0, 6), dich: ra(2.3, 3) + bat * .06 }); chit(.03); kt.xi(400, 1, .2, .05) }
    yield dt => {
      const t = s.t; cho_ -= dt; if (ra_ < N && cho_ < 0 && ds.filter(r => r.tt !== 'het').length < (ra_ > 3 ? 2 : 1)) { moi(); cho_ = ra(.9, 1.8) }
      for (const r of ds) {
        if (r.tt === 'het') continue; const o = r.o, p = o.position; r.t -= dt; let v = 0
        if (r.tt === 'tho') { p.z = .8 + .1 * Math.sin(Math.min(1, (1.3 - r.t)) * 1.5); p.y = .13; if (r.t < 0) { r.tt = 'ra'; r.t = .26 } }
        else if (r.tt === 'ra') { v = 1.7; p.z += v * dt; p.y = Math.max(.045, X.caoBo(p.x, p.z) + .03); if (r.t < 0) { r.tt = 'khung'; r.t = ra(.22, .5) } }
        else if (r.tt === 'khung') { o.rotation.y += (r.w - o.rotation.y) * Math.min(1, dt * 9); if (r.t < 0) { r.tt = 'chay'; r.t = 4; chit(.025) } }
        else if (r.tt === 'chay') { r.v += (r.dich - r.v) * Math.min(1, dt * 9); v = r.v; r.w += Math.cos(t * 9 + r.lech) * dt * 3.4 + (p.z > 3.1 ? Math.sign(p.x - x || 1) * dt * 2.6 : 0); o.rotation.y = r.w; p.x += Math.sin(r.w) * v * dt; p.z += Math.cos(r.w) * v * dt; p.y = .045
          if (!r.duoi && p.z > 3.2) { r.duoi = 1; truot++; r.vang = Math.random() < .4 ? 1 : 0; c.di = [p.x + Math.sin(r.w) * 1.2, p.z + 1, 4.2]; c.con = r; c.toi = null; gau(1); if (truot === 1) noi(VAN, 'Nhanh thế! Vàng ơi, đuổi!', 2.2) }
          if (r.duoi && c.con === r) { c.di = [p.x, p.z, 4.6]; if (r.vang && Math.hypot(c.position.x - p.x, c.position.z - p.z) < .55) { r.tt = 'het'; o.visible = false; bat++; nut.dem([['Bắt được', bat]]); noi(NINH, 'Vàng tóm được một con!', 2.2); s.ninh.vui = 1.2; c.con = null; ve() } }
          if (p.z > 7.5 || Math.abs(p.x - x) > 6.5) { r.tt = 'het'; o.visible = false; if (c.con === r) { c.con = null; ve() } } }
        else if (r.tt === 'nhot') { p.x = g.p.x + .1 * Math.sin(t * 7); p.z = g.p.z + .1 * Math.cos(t * 6.1); p.y = .045 + Math.max(0, g.p.y - .03); o.rotation.y = t * 7; v = 1.2 }
        o.buoc(dt, v, t + r.lech)
      }
      // giỏ: chờ trên tay, úp xuống, giữ, nhấc lên
      g.t += dt; const ts = t * 1.4
      if (!g.lam) { const h = V(x + .05 * Math.sin(ts), .62 + .015 * Math.sin(ts * 1.7), 2.55); g.p.lerp(h, Math.min(1, dt * 6)); G.rotation.set(.28, 0, 0) }
      else if (g.lam === 'xuong') { const u = Math.min(1, g.t / .13); g.p.lerpVectors(g.a, g.d, u * u); G.rotation.x = .28 * (1 - u); if (u >= 1) { kt.keng(150, .16, .16); kt.xi(500, .8, .16, .16, 0, 250); g.lam = 'giu'; g.t = 0; const r = ds.find(r => r.tt !== 'het' && r.tt !== 'nhot' && Math.hypot(r.o.position.x - g.p.x, r.o.position.z - g.p.z) < .31); if (r) { r.tt = 'nhot'; g.con = r; bat++; nut.dem([['Bắt được', bat]]); nut.hieu(chon(['Trúng rồi!', 'Dính!', 'Được!']), .8); chit(.05); (bat % 2 ? s.van : s.ninh).vui = 1.1 } } }
      else if (g.lam === 'giu') { const l = g.con ? .85 : .22; G.rotation.z = g.con ? .05 * Math.sin(g.t * 40) * (1 - g.t / l) : 0; if (g.t > l) { g.lam = 'len'; g.t = 0; g.a = g.p.clone(); if (g.con) { const o = g.con.o, n = s.chuot.filter(o => o.nhot).length; g.con.tt = 'het'; g.con = null; if (n < 3) { o.nhot = 1; o.position.set(s.long.position.x - .17 + n * .17, .09, s.long.position.z + .05 * (n % 2)); o.rotation.y = 1.2 + n * 2 } else o.visible = false } } }
      else if (g.t > .28) g.lam = ''; else { g.p.y = .03 + .6 * em(g.t / .28) }
      G.position.copy(g.p); G.rotation.y = .2 * Math.sin(ts); const n = (l, x) => X.canGio(l).add(V(x, 0, 0)).applyEuler(G.rotation).add(g.p); cam(n(.82, -.02), n(1.15, .02)); for (const o of s.chuot) if (o.nhot) o.buoc(dt, 0, t + o.position.x * 9)
      if (s.kh.visible) s.kh.buoc(t, .6, .4, .55, .3); if (s.kc.visible) s.kc.buoc(t, .8, .4, .7, .4)
      return ra_ >= N && !g.lam && ds.every(r => r.tt === 'het')
    }
    trongTay = null; cam(); s.kh.visible = s.kc.visible = s.bui.visible = false; G.position.set(x + 2.4, .03, 2.2); G.rotation.set(0, 0, 0)
  }
  const ve = () => { const c = s.cho; c.di = [s.x - 1.9, 2.5, 2.4]; c.toi = () => { c.nhin = 1.6 } }
  // 5. đắp lại bờ cho chủ ruộng
  const dapBo = function* () {
    const x = s.x, m = bat; may([x + .2, 1.2, 3.3], [x, .2, .95], 1); s.ninh.di = [x - 1.5, 2.2]; s.van.di = [x + 2.1, 2.5]; ve()
    yield noi(m > 3 ? NINH : VAN, m > 4 ? `${m} con! Vụ sau lúa đỡ bị cắn rồi.` : m > 2 ? `${m} con, thế là được một bữa.` : m ? `${m} con thôi à? Bọn nó chạy cũng khôn.` : 'Chạy sạch rồi. Kệ, lúc khác mình lại rình.'); s.ninh.lam = 'cui'; s.ninh.xoay = 2.6
    noi(NINH, 'Đắp lại bờ đã, không thì mất nước ruộng người ta.', 3.6); X.datSuon(s.bun, x, .19); s.bun.position.z += .03
    for (let i = 0; i < 2; i++) { yield* K.bam(i ? 'Nện cho chặt' : 'Đắp lại bờ'); s.bun.visible = true; kt.xi(350, .8, .3, .2, 0, 200); kt.keng(110, .12, .2); yield* K.di(.45, u => { s.bun.scale.setScalar(i ? 1 + .25 * u : .3 + .7 * em(u)); s.moi.scale.y = i ? .3 - .25 * u : 1 - .7 * u; if (i) s.bun.scale.z = 1 - .5 * u }) }
    s.vung.visible = false; s.ninh.lam = ''; yield .5
  }
  // 6. nướng rơm: chạm vào xiên để trở mặt
  const nuong = function* () {
    const B = s.bep.position, x = B.x, mat = [0, 0, 0], v = [[0, 0], [0, 0], [0, 0]], qu = [0, 0, 0], tocDo = [.15, .19, .165], c = s.cho; let t = 0, nong = 0, nhac = 0, xong = 0
    yield* K.toi(() => { an(); s.bep.visible = s.kh.visible = true; s.kh.position.set(x, .5, B.z); s.ninh.tuThe('thap').dat(x - 1.25, .03, B.z - .25, 1.3); s.van.tuThe('thap').dat(x + 1.3, .03, B.z - .3, -1.25); s.ninh.di = s.van.di = null; s.ninh.lam = s.van.lam = 'xien'; c.di = c.toi = null; c.position.set(x + 1.2, 0, B.z - 1.35); c.rotation.y = c.nhin = -.75; c.ngoi = 1; c.hit = 0; c.vay = 1.1; s.gio.visible = s.long.visible = false; for (const o of s.chuot) { o.visible = false; o.nhot = 0 } s.xien.forEach(n => { n.to(0, 0); n.to(1, 0); n.rotation.z = 0 }); may([x + .05, 1.28, B.z + 1.95], [x, .42, B.z - .25], 0); nut.dem(null) }, 500)
    kt.xi(1200, .6, 1.2, .1, 0, 2200); noi(NINH, 'Rơm bén rồi. Mặt nào vàng thì trở nhé, chạm vào xiên ấy.')
    const lat = i => { if (qu[i]) return; qu[i] = .001; kt.xi(3200, .8, .35, .09, 0, 2000) }
    trongTay = { xuong: e => { let j = -1, b = 95; s.xien.forEach((n, i) => { const l = gan(e, V(x + n.position.x, .47, B.z + .05)); if (l < b) { b = l; j = i } }); if (j >= 0) lat(j) } }
    yield dt => {
      t += dt; nong = Math.min(1, nong + dt * .6); s.lua.forEach((l, i) => { l.u.gio.value = t + i * 3; l.u.to.value = .35 + .6 * nong; l.u.op.value = .5 + .1 * Math.sin(t * 9 + i); const p = s.g.worldToLocal(k.cam.position.clone()); l.rotation.y = Math.atan2(p.x - x, p.z - B.z) }); s.kh.buoc(t, 1.6, .6, .5, .22); if (Math.random() < dt * 5) kt.keng(ra(1400, 2600), .012, .04, 0, 'square')
      s.xien.forEach((n, i) => { if (qu[i]) { qu[i] = Math.min(1, qu[i] + dt * 3.2); n.rotation.z = (mat[i] + em(qu[i])) * PI; n.position.y = .465 + .1 * Math.sin(qu[i] * PI); if (qu[i] >= 1) { mat[i]++; qu[i] = 0 } } else { const m = mat[i] % 2 ? 0 : 1; v[i][m] += dt * tocDo[i] * nong; n.to(m, v[i][m]); n.position.y = .465 } })
      const chay = v.findIndex((a, i) => a[mat[i] % 2 ? 0 : 1] > 1.12); if (chay >= 0 && nhac < 2 && !qu[chay]) { nhac++; noi(nhac === 1 ? VAN : NINH, nhac === 1 ? 'Xiên kia sém rồi, trở mau!' : 'Lại sém nữa kìa!', 2.2) }
      const du = v.every(a => a[0] > .82 && a[1] > .82); k.viec(du ? 'Nhấc xuống' : t > 16 ? 'Trở xiên' : '', () => { if (du) xong = 1; else { let j = 0, b = -1; v.forEach((a, i) => { const q = a[mat[i] % 2 ? 0 : 1]; if (q > b) { b = q; j = i } }); lat(j) } }); return xong || t > 45
    }
    trongTay = null; k.viec(''); const sem = v.flat().filter(a => a > 1.45).length; s.van.vui = 0; gau(1)
    yield noi(VAN, sem > 2 ? 'Cạo chỗ cháy đi, bên trong vẫn ngon.' : sem ? 'Hơi sém một tí, thế mới ra mùi rơm.' : 'Vàng đều. Thơm mùi rơm, chấm muối ớt là hết ngay.'); yield noi(NINH, 'Phần con Vàng đâu? Công nó đánh hơi đấy.')
    yield* K.toi(() => { s.ninh.tuThe('dung'); s.van.tuThe('dung'); s.ninh.lam = s.van.lam = ''; s.bep.visible = s.kh.visible = false; s.gio.visible = s.long.visible = true; c.ngoi = 0; dungNgam(0) }, 500)
  }
  const dungNgam = g => { const x = s.x; s.ninh.dat(x - 1.3, .6, .05, .2); s.van.dat(x + 1.2, .6, 0, -.2); may([x, 1.6, 4.6], [x, .95, 0], g) }
  function* kich() {
    while (true) {
      yield* timHang(); yield* bitNgach(); const c = yield* K.hoi('Đuổi chuột ra bằng cách nào?', [{ nhan: 'Hun khói rơm' }, { nhan: 'Đổ nước' }])
      yield* (c ? doNuoc() : hunKhoi()); bat = 0; for (const o of s.chuot) { o.nhot = 0; o.visible = false } yield* upGio(); yield* dapBo(); nut.dem(null)
      let nua = 0, da = 0; dungNgam(1)
      while (true) { const ds = [...(bat && !da ? [{ nhan: 'Nướng rơm', f: 'n' }] : []), { nhan: 'Tìm hang nữa', f: 't' }, { nhan: 'Thôi, đi tiếp' }], i = yield* K.hoi(da ? 'No rồi, giờ làm gì?' : 'Giờ làm gì?', ds), f = ds[i].f; if (f === 'n') { da = 1; yield* nuong(); continue } nua = f === 't'; break }
      if (!nua) break
    }
    yield noi(NINH, 'Hôm nào rảnh lại ra nhé!', 2.4); raMan(k, mm)
  }
  void doi
  const mm = {
    ten: 'Bờ ruộng', anDan: true,
    bat() { man = mm; for (const m of [s.ninh.g, s.van.g, s.cho, s.gio, s.long, s.moi, ...s.ng, ...s.cu]) m.visible = true; k.moi = { ruoc: 0, cho: 0, nuoc: .1, den: 0, dem: k.laDem() }; for (const e in nghe) cv.addEventListener(e, nghe[e]); lan = 0; s.i = 1; K.bat(kich); k.may = dt => { khung && khung(dt); M.buoc(dt) } },
    buoc(dt) { M.buoc(0); /* khung vừa đặt máy về chỗ người chơi, trả lại trước khi tính tay và ngón */ if (S === s) K.buoc(dt); else raMan(k, mm) },
    tat() { K.tat(); man = null; trongTay = khung = null; for (const e in nghe) cv.removeEventListener(e, nghe[e]); nut.don(); for (const o of s.chuot) o.nhot = 0; if (S === s) nghi() },
    lui() { raMan(k, mm); return true }
  }
  return mm
}
VIEC.push({ gan: (s, d, p) => !man && !hoiMo && !!S && xa(p, -1, 2) < 19 && !window.LANG.trang().dem, chu: 'Bắt chuột đồng', lam: k => vaoMan(k, batChuot) })
// mặt bờ đi lên được; người, chó, đống rơm thì chặn
{ const g = [[DAI[0], -1.3], [DAI[1], -1.3], [DAI[1], 1.3], [DAI[0], 1.3]].map(([x, z]) => q(x - 4, z + 132)), x = g.map(p => p[0]), z = g.map(p => p[1]); NEN.push({ x0: Math.min(...x), x1: Math.max(...x), z0: Math.min(...z), z1: Math.max(...z), loai: 'dat', cao: (X_, Z_) => { const [a, b] = vao(X_, Z_); return a > DAI[0] && a < DAI[1] && Math.abs(b) < 1.2 ? X.caoBo(a, b) : null } }) }
for (const [x, z, r] of [[9.6, 3.6, .75], [11.3, 4.4, .75]]) { const [a, b] = q(x - 4, z + 132); CHAN.push({ x: a, z: b, r }) }
// chỗ tới: đứng trên đường, nhìn dọc bờ ruộng
{ let b = 4100, m = 1e9; const [x, z] = q(-19, 134); for (let s = 4100; s < 4190; s += .5) { const p = at(s)[0], l = (p.x - x) ** 2 + (p.z - z) ** 2; if (l < m) { m = l; b = s } } const [p, t] = at(b), [u, w] = q(-3, 134), h = Math.atan2(-(u - p.x), -(w - p.z)) - Math.atan2(-t.x, -t.z), d = -1.5 * Math.sign((u - p.x) * t.z - (w - p.z) * t.x); NOI_THEM.push({ ten: 'Bờ ruộng bắt chuột', s: b, d: d, y: Math.atan2(Math.sin(h), Math.cos(h)) * 180 / PI, nhom: 'Ngoài đồng' }) }
void KHU_
