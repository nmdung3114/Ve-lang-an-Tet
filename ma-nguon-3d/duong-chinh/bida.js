// Chơi bi-a 8 bóng với Hoàng ở quán C4: bàn, bi, cơ, máy quay, điều khiển ngón tay, tiếng.
// Vật lý ở bida_vl.js, luật ở bida_luat.js, máy đánh ở bida_may.js. Vuốt để xoay hướng ngắm, kéo thanh bên phải rồi thả để đánh.
import * as D from './main.js'
import { VIEC, MOI_KHUNG } from './dang_ky.js'
import { Nguoi, taoTieng } from './c3_chung.js'
import { HOANG, doCua } from './ban_be.js'
import { khungC4, BAN_BIA, CAO_BAN, T2, C4_KHU } from './do_thi_nha.js'
import { vao, vaoNha, C4 } from './do_thi_so.js'
import { DAI, NGANG, BK, BUOC, LO, taoBan, xep, buoc, yen, danh, duDoan, datDuoc } from './bida_vl.js'
import { vanMoi, truocCu, xetCu, datLai, conLai, hopLe, nhomCua } from './bida_luat.js'
import { chon } from './bida_may.js'
import { uDem } from './canh3.js'
const { T, PI, V } = D
const kep = (x, a, b) => Math.max(a, Math.min(b, x)), MAU = ['#f7f4ea', '#f2c21c', '#1f55bd', '#d3261c', '#4d2a80', '#ea6d18', '#17803c', '#7c1a1a', '#141414']
const mauBi = so => MAU[so > 8 ? so - 8 : so], TEN = ['Bạn', 'Hoàng']
const KHO = [.42, .62, .82], TEN_KHO = ['Dễ', 'Vừa', 'Khó']

// ===== hình: bi, cơ, đường ngắm =====
let N = null, bi = null, bong = null, co = null, ngam = [], vong = null, nguoi = null, coH = null
const Qb = Array.from({ length: 16 }, () => new T.Quaternion()), roiT = new Float32Array(16), MT = new T.Matrix4(), Q1 = new T.Quaternion(), P1 = V(0, 0, 0), S1 = V(1, 1, 1), P2 = V(0, 0, 0), TR = V(0, 1, 0)
const anhBi = () => { // mười sáu quả, mỗi quả một ô; số ở hai phía
  const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const x = c.getContext('2d'); x.textAlign = 'center'; x.textBaseline = 'middle'
  for (let s = 0; s < 16; s++) {
    const u = (s % 4) * 256, v = (s >> 2) * 128; x.save(); x.beginPath(); x.rect(u, v, 256, 128); x.clip(); x.fillStyle = s > 8 ? '#f7f4ea' : mauBi(s); x.fillRect(u, v, 256, 128); if (s > 8) { x.fillStyle = mauBi(s); x.fillRect(u, v + 33, 256, 62) }
    if (s) for (const k of [64, 192]) { x.fillStyle = '#f7f4ea'; x.beginPath(); x.arc(u + k, v + 64, 21, 0, 7); x.fill(); x.fillStyle = '#17171a'; x.font = `800 ${s > 9 ? 23 : 27}px "Noto Sans",sans-serif`; x.fillText(s, u + k, v + 66); if (s === 6 || s === 9) x.fillRect(u + k - 7, v + 77, 14, 2) } else for (const [k, m] of [[64, 64], [192, 64], [128, 30], [10, 98]]) { x.fillStyle = '#c4302a'; x.beginPath(); x.arc(u + k, v + m, 4, 0, 7); x.fill() }
    x.restore()
  }
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t
}
const dungHinh = khu => {
  N = new T.Group(); N.name = 'ban-bi-a'; N.applyMatrix4(khungC4.clone().multiply(new T.Matrix4().makeTranslation(BAN_BIA[0][0], T2 + CAO_BAN, BAN_BIA[0][1])))
  const m = new T.MeshStandardMaterial({ map: anhBi(), roughness: .22 }); m.onBeforeCompile = s => { s.uniforms.uDem = uDem; s.vertexShader = 'attribute vec2 lech;\n' + s.vertexShader.replace('#include <uv_vertex>', '#include <uv_vertex>\nvMapUv=uv*.25*vec2(1.,1.)+lech;'); s.fragmentShader = 'uniform float uDem;\n' + s.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n{vec3 e=normalize(vViewPosition),u=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);float h=max(dot(normal,normalize(e+u)),0.);totalEmissiveRadiance+=vec3(1.,.95,.84)*pow(h,240.)*1.3+diffuseColor.rgb*(.10+.22*max(dot(normal,u),0.))*(1.+.8*uDem);}') }
  const g = new T.SphereGeometry(BK, 24, 16), L = new Float32Array(32); for (let i = 0; i < 16; i++) { L[i * 2] = (i % 4) / 4; L[i * 2 + 1] = 1 - ((i >> 2) + 1) / 4 } g.setAttribute('lech', new T.InstancedBufferAttribute(L, 2))
  bi = new T.InstancedMesh(g, m, 16); bi.frustumCulled = false; bi.instanceMatrix.setUsage(T.DynamicDrawUsage)
  { const p = new T.CircleGeometry(.5, 20).rotateX(-PI / 2), c = new Float32Array(p.attributes.position.count * 4); c[3] = 1; p.setAttribute('color', new T.BufferAttribute(c, 4)); bong = new T.InstancedMesh(p, new T.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: .8, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }), 16); bong.frustumCulled = false; bong.renderOrder = 2 }
  for (let i = 0; i < 16; i++) Qb[i].setFromEuler(new T.Euler(i * 1.3, i * 2.1, i))
  const mCo = new T.MeshStandardMaterial({ vertexColors: true, roughness: .4 }); mCo.onBeforeCompile = s => { s.uniforms.uDem = uDem; s.fragmentShader = 'uniform float uDem;\n' + s.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*.18*uDem;') }; const thanCo = () => { const L = [], o = (r1, r2, l, z, mau) => { const q = new T.CylinderGeometry(r2, r1, l, 12).rotateX(-PI / 2).translate(0, 0, -z - l / 2), c = new T.Color(mau), n = q.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) c.toArray(a, i * 3); q.setAttribute('color', new T.BufferAttribute(a, 3)); L.push(q) }; o(.0062, .0060, .012, 0, '#3f7fb0'); o(.0072, .0062, .022, .012, '#f4efe2'); o(.0105, .0072, .72, .034, '#dcb77c'); o(.0125, .0105, .3, .754, '#5a1a14'); o(.0145, .0125, .36, 1.054, '#1c1c20'); return new T.Mesh(D.mergeGeometries(L), mCo) } // đầu cơ ở gốc, thân kéo về -z
  co = thanCo(); coH = thanCo(); const mv = o => new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: o, depthWrite: false, toneMapped: false })
  ngam = [.8, .7, .4].map(o => { const q = new T.Mesh(new T.BoxGeometry(1, .0008, .0042).translate(.5, 0, 0), mv(o)); q.renderOrder = 3; return q }); vong = new T.Mesh(new T.RingGeometry(BK * .86, BK, 28).rotateX(-PI / 2), mv(.8)); vong.renderOrder = 3
  nguoi = new Nguoi(doCua(HOANG)); nguoi.dat(.6, -CAO_BAN, -1.35, 0)
  N.add(bi, bong, co, coH, ...ngam, vong, nguoi.g); N.traverse(q => { q.userData.khongChan = true; if (q.isMesh) q.castShadow = false }); khu.G.add(N); an(); xepDau()
  khu.don = () => { if (dang) ra(); N = null; C4_KHU.v = null }
}
const an = () => { co.visible = vong.visible = false; for (const q of ngam) q.visible = false }
let B = taoBan(), v = null
const xepDau = () => { xep(B); for (let i = 0; i < 16; i++) roiT[i] = 0 }
const veBi = dt => {
  for (let i = 0; i < 16; i++) {
    const q = B.bi[i]; let y = BK, s = 1
    if (q.roi) { roiT[i] += dt; const t = roiT[i], l = LO[Math.max(0, q.lo)]; y = BK - Math.min(.16, t * t * 3.4); q.x += (l.x - q.x) * Math.min(1, dt * 16); q.z += (l.z - q.z) * Math.min(1, dt * 16); if (t > .3) s = 0 } else { roiT[i] = 0; const w = Math.hypot(q.wx, q.wy, q.wz); if (w > .01 && dt) { P1.set(q.wx / w, q.wy / w, q.wz / w); Qb[i].premultiply(Q1.setFromAxisAngle(P1, w * dt * toc)) } }
    S1.setScalar(s); bi.setMatrixAt(i, MT.compose(P1.set(q.x, y, q.z), Qb[i], S1)); S1.set(q.roi ? 0 : BK * 3.3, 1, q.roi ? 0 : BK * 3.3); bong.setMatrixAt(i, MT.compose(P1.set(q.x, .0012, q.z), Q1.identity(), S1))
  }
  bi.instanceMatrix.needsUpdate = bong.instanceMatrix.needsUpdate = true; S1.set(1, 1, 1)
}
// đặt cơ: đầu cơ cách bi một đoạn, nâng nhẹ cho khỏi chạm băng
const datCo = (c, x, z, g, lui, xn = 0, xd = 0) => {
  const dx = Math.cos(g), dz = Math.sin(g), up = .055 + .03 * Math.max(0, -xd), l = BK + .008 + lui; c.position.set(x - dx * l * Math.cos(up) - dz * xn * BK * .5, BK + xd * BK * .5 + Math.sin(up) * l + .004, z - dz * l * Math.cos(up) + dx * xn * BK * .5); c.rotation.set(0, 0, 0); P2.set(dx * Math.cos(up), -Math.sin(up), dz * Math.cos(up)); c.quaternion.setFromUnitVectors(P1.set(0, 0, 1), P2); c.visible = true
}
const NG = {}, veNgam = (sai) => {
  const c = B.bi[0], dx = Math.cos(goc), dz = Math.sin(goc); duDoan(B, dx, dz, NG); const y = .0022, th = (q, x, z, ux, uz, l) => { q.visible = l > .004; q.position.set(x, y, z); q.scale.set(Math.max(.001, l), 1, 1); q.rotation.y = Math.atan2(-uz, ux) }
  th(ngam[0], c.x + dx * BK, c.z + dz * BK, dx, dz, Math.hypot(NG.x - c.x, NG.z - c.z) - BK * 2); vong.visible = true; vong.position.set(NG.x, y, NG.z)
  if (NG.bi >= 0) { const q = B.bi[NG.bi], l = Math.hypot(NG.tx, NG.tz) || 1; th(ngam[1], q.x + NG.nx * BK, q.z + NG.nz * BK, NG.nx, NG.nz, .12 + .42 * NG.day); th(ngam[2], NG.x, NG.z, NG.tx / l, NG.tz / l, .34 * l) } else ngam[1].visible = ngam[2].visible = false
  const m = NG.bi >= 0 && v && !v.khai && !hopLe(v, B, NG.bi) ? 0xff5a4a : 0xffffff; for (const q of ngam) q.material.color.set(m); vong.material.color.set(m)
}

// ===== tiếng =====
let tg = null, luc = 0
const tieng = (loai, d) => {
  const t = performance.now(); if (!tg || loai !== 'lo' && loai !== 'co' && t - luc < 16) return; luc = t; const a = kep(d / 3.2, .05, 1)
  if (loai === 'bi') { tg.keng(2350 + Math.random() * 260, .085 * a, .045, 0, 'triangle'); tg.xi(4200, 1.1, .022, .05 * a) }
  else if (loai === 'bang') { tg.keng(170, .1 * a, .09); tg.xi(520, .9, .06, .05 * a) }
  else if (loai === 'lo') { tg.xi(700, 1, .09, .05); tg.keng(130, .13, .16, .05); tg.xi(260, 1.4, .5, .035, .12, 190) }
  else { tg.keng(880, .06 + .07 * a, .05, 0, 'triangle'); tg.xi(2100, .9, .03, .05 + .05 * a) }
}

// ===== giao diện =====
const CSS = `#bida{position:fixed;inset:0;z-index:4;display:none;touch-action:none;font-family:"Noto Sans",system-ui,sans-serif;color:#fff8e8;user-select:none}#bida.co{display:block}
body.bd>*:not(canvas):not(#bida):not(#man):not(#xoay){visibility:hidden!important}
#bida button{font:700 15px "Noto Sans",system-ui,sans-serif;color:#fff4dc;background:var(--then);border:1.5px solid #e0b26499;border-radius:13px;min-height:44px;padding:0 15px;cursor:pointer;touch-action:manipulation;box-shadow:0 2px 8px #0007}#bida button.ch{color:#3a1604;background:var(--quy);border-color:#fff0c4}#bida button:active{filter:brightness(1.18)}
#bida .tr{position:absolute;left:var(--t);top:10px;display:flex;gap:8px}#bida .bd{position:absolute;left:50%;top:10px;transform:translateX(-50%);display:flex;gap:10px;pointer-events:none}
#bida .ng{display:grid;grid-template-columns:auto auto;gap:1px 9px;align-items:center;min-width:142px;padding:5px 12px 6px;border-radius:12px;background:#1a0e08c4;border:1.5px solid #ffffff2b;font:700 14px "Noto Sans",system-ui,sans-serif;opacity:.72}#bida .ng.co{border-color:#ffd35a;opacity:1;background:#3a1a0ee0}#bida .ng small{font:600 12px "Noto Sans",system-ui,sans-serif;color:#ffdf9e;text-align:right}#bida .ng div{grid-column:1/3;display:flex;gap:3px;height:13px}#bida .ng i{width:13px;height:13px;border-radius:50%;box-shadow:inset 0 0 0 1px #0006}
#bida .tin{position:absolute;left:50%;top:78px;transform:translateX(-50%);background:#1a0e08c9;border-radius:12px;padding:6px 15px;font:600 15px "Noto Sans",system-ui,sans-serif;white-space:nowrap;opacity:0;transition:opacity .25s;pointer-events:none}#bida .tin.co{opacity:1}
#bida .luc{position:absolute;right:calc(var(--p) + 4px);top:66px;bottom:calc(var(--d) + 6px);width:70px;border-radius:18px;background:#1a0e08c4;border:1.5px solid #e0b26499;overflow:hidden;touch-action:none;cursor:grab}#bida .luc s{position:absolute;left:12px;right:12px;top:10px;height:0;border-radius:10px;background:linear-gradient(#ffe39a,#f5a13e 55%,#d8321e);background-size:100% var(--cao)}#bida .luc b{position:absolute;left:6px;right:6px;top:8px;height:46px;border-radius:12px;background:var(--quy);display:grid;place-items:center;color:#3a1604;font:800 13px "Noto Sans",system-ui,sans-serif;will-change:transform}#bida .luc span{position:absolute;left:0;right:0;bottom:9px;text-align:center;font:600 12px/1.25 "Noto Sans",system-ui,sans-serif;color:#ffe9c0;pointer-events:none}
#bida .xo{position:absolute;left:calc(var(--t) + 2px);bottom:calc(var(--d) + 4px);width:88px;height:88px;border-radius:50%;background:radial-gradient(circle at 38% 32%,#fff,#e9e3d2 60%,#b9b09a);box-shadow:0 2px 9px #000a;touch-action:none;cursor:pointer}#bida .xo i{position:absolute;left:50%;top:50%;width:20px;height:20px;margin:-10px;border-radius:50%;background:#c4302a;will-change:transform}
#bida .nh{position:absolute;left:var(--t);top:64px;width:112px;display:flex;flex-wrap:wrap;gap:8px}#bida .nh button{width:52px;min-height:52px;padding:0;font-size:22px}#bida .nh button.nhin{width:112px;min-height:46px;font-size:15px;order:-1}#bida .dat{position:absolute;right:calc(var(--p) + 2px);bottom:calc(var(--d) + 10px);display:none}#bida .dat button{min-height:56px;width:108px;padding:0;font-size:16px}
#bida .an{visibility:hidden}#bida.tay .dat{display:block}#bida.tay .luc,#bida.tay .xo,#bida.tay .nh{visibility:hidden}
#bida .bg{position:absolute;inset:0;display:none;place-items:center;background:#0d060399}#bida .bg.co{display:grid}#bida .bg>div{background:#2a130cf5;border:1.5px solid #e0b26499;border-radius:16px;padding:16px 22px;max-width:min(560px,88vw);text-align:center}#bida .bg h3{margin:0 0 8px;font:700 24px "Noto Serif",Georgia,serif;color:#ffe3a0}#bida .bg p{margin:0 0 6px;font:500 15px/1.45 "Noto Sans",system-ui,sans-serif;text-align:left}#bida .bg .hg{display:flex;gap:10px;justify-content:center;margin-top:13px;flex-wrap:wrap}`
let o = null, e = {}
const dungGiaoDien = () => {
  const s = document.createElement('style'); s.textContent = CSS; document.head.append(s); o = document.createElement('div'); o.id = 'bida'
  o.innerHTML = '<div class=tr><button class=ve>Thôi chơi</button><button class=lu>Luật</button></div><div class=bd><div class=ng></div><div class=ng></div></div><div class=tin></div><div class=luc><s></s><span>Kéo xuống<br>rồi thả</span><b>LỰC</b></div><div class=xo aria-label="Chấm xoáy"><i></i></div><div class=nh><button aria-label="Chỉnh sang trái">‹</button><button aria-label="Chỉnh sang phải">›</button><button class=nhin>Nhìn trên</button></div><div class=dat><button class=ch>Đặt ở đây</button></div><div class=bg><div></div></div>'
  document.body.append(o); const $ = c => o.querySelector(c); e = { ng: [...o.querySelectorAll('.ng')], tin: $('.tin'), luc: $('.luc'), s: $('.luc s'), b: $('.luc b'), chu: $('.luc span'), xo: $('.xo'), cham: $('.xo i'), nh: $('.nh'), nhin: $('.nhin'), bg: $('.bg'), bt: $('.bg>div') }
  $('.ve').onclick = () => ra(); $('.lu').onclick = () => bangLuat(); e.nhin.onclick = () => { tren = !tren; e.nhin.textContent = tren ? 'Nhìn ngang' : 'Nhìn trên' }
  $('.dat button').onclick = () => { if (st !== 'dat') return; const c = B.bi[0]; if (!datDuoc(B, c.x, c.z)) return bao('Vướng bi khác, dời ra chút nhé'); vaoNgam() }
  // vuốt trên bàn: xoay hướng ngắm, hoặc dời bi cái khi được đặt bi
  let t = null
  o.addEventListener('pointerdown', q => { if (q.target !== o || t) return; t = { id: q.pointerId, x: q.clientX, y: q.clientY, t: q.timeStamp, a: tren ? gocManHinh(q.clientX, q.clientY) : 0 }; o.setPointerCapture(q.pointerId); if (st === 'dat') doiBi(q.clientX, q.clientY) })
  o.addEventListener('pointermove', q => {
    if (!t || q.pointerId !== t.id) return; const dx = q.clientX - t.x, dy = q.clientY - t.y, g = Math.max(4, q.timeStamp - t.t)
    if (st === 'dat') doiBi(q.clientX, q.clientY)
    else if (st === 'ngam' && tren) { const a = gocManHinh(q.clientX, q.clientY); let d = Math.atan2(Math.sin(a - t.a), Math.cos(a - t.a)); const vt = Math.abs(d) / g; goc += d * kep(.3 + vt * 260, .3, 1); t.a = a }
    else if (st === 'ngam') { const nhanh = Math.abs(dx) / g; goc += dx * .0021 * kep(.3 + nhanh * 1.5, .3, 2.4); ngang = kep(ngang + dy * .004, .2, 1.15) }
    else { xemY += dx * .004; ngang = kep(ngang + dy * .004, .2, 1.15) }
    t.x = q.clientX; t.y = q.clientY; t.t = q.timeStamp
  }); const het = q => { if (t && q.pointerId === t.id) t = null }; o.addEventListener('pointerup', het); o.addEventListener('pointercancel', het)
  // thanh lực
  let l = null; const keo = y => { const c = e.luc.clientHeight - 62; luc_ = kep((y - l.y) / c, 0, 1); veLuc() }
  e.luc.addEventListener('pointerdown', q => { if (st !== 'ngam' || l) return; l = { id: q.pointerId, y: q.clientY }; e.luc.setPointerCapture(q.pointerId); q.stopPropagation() }); e.luc.addEventListener('pointermove', q => { if (l && q.pointerId === l.id && st === 'ngam') keo(q.clientY) })
  e.luc.addEventListener('pointerup', q => { if (!l || q.pointerId !== l.id) return; l = null; const p = luc_; if (st === 'ngam' && p > .04) danhMinh(p); else { luc_ = 0; veLuc() } }); e.luc.addEventListener('pointercancel', () => { l = null; luc_ = 0; veLuc() })
  // chấm xoáy: chạm hai lần thì về giữa
  let x = null, cu = 0; const chinh = q => { const r = e.xo.getBoundingClientRect(); let a = (q.clientX - r.left) / r.width * 2 - 1, b = (q.clientY - r.top) / r.height * 2 - 1; const d = Math.hypot(a, b); if (d > .72) { a *= .72 / d; b *= .72 / d } xn = a / .72; xd = -b / .72; if (Math.hypot(xn, xd) < .12) xn = xd = 0; veXoay() }
  e.xo.addEventListener('pointerdown', q => { q.stopPropagation(); if (q.timeStamp - cu < 320) { xn = xd = 0; veXoay(); cu = 0; return } cu = q.timeStamp; x = q.pointerId; e.xo.setPointerCapture(x); chinh(q) }); e.xo.addEventListener('pointermove', q => { if (x === q.pointerId) chinh(q) }); for (const k of ['pointerup', 'pointercancel']) e.xo.addEventListener(k, () => { x = null })
  // chỉnh từng chút, giữ thì chạy liên tục
  ;[...e.nh.querySelectorAll('button')].slice(0, 2).forEach((b, i) => { b.addEventListener('pointerdown', q => { q.stopPropagation(); vi = (i ? 1 : -1); viT = 0; if (st === 'ngam') goc += vi * .0022; b.setPointerCapture(q.pointerId) }); for (const k of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(k, () => { vi = 0 }) })
}
const veLuc = () => { const c = e.luc.clientHeight - 62; e.b.style.transform = `translateY(${luc_ * c}px)`; e.s.style.height = luc_ * c + 'px'; e.s.style.setProperty('--cao', c + 'px'); e.b.textContent = luc_ > .02 ? Math.round(luc_ * 100) : 'LỰC'; e.chu.style.opacity = luc_ > .02 ? 0 : 1 }
const veXoay = () => { e.cham.style.transform = `translate(${xn * 31}px,${-xd * 31}px)` }
let tinT = 0; const bao = (t, g = 2.4) => { e.tin.textContent = t; e.tin.classList.add('co'); tinT = g }
const veDiem = () => e.ng.forEach((q, i) => {
  const n = v.nhom[i], ds = n ? B.bi.filter(b => b.so && nhomCua(b.so) === n && !b.roi).map(b => b.so) : []; if (n && !ds.length) ds.push(8)
  q.classList.toggle('co', v.luot === i && !v.xong); q.innerHTML = `<span>${TEN[i]}</span><small>${n ? (ds[0] === 8 ? 'Bi 8' : n === 'tron' ? 'Bi trơn' : 'Bi sọc') : thang[i] + ' ván'}</small><div>${ds.map(s => `<i style="background:${s > 8 ? `linear-gradient(#f7f4ea 26%,${mauBi(s)} 26% 74%,#f7f4ea 74%)` : mauBi(s)}"></i>`).join('')}</div>`
})
const bang_ = (h, p, nut) => { e.bt.innerHTML = `<h3>${h}</h3>${p.map(t => `<p>${t}</p>`).join('')}<div class=hg></div>`; const g = e.bt.querySelector('.hg'); for (const [t, f, c] of nut) { const b = document.createElement('button'); b.textContent = t; if (c) b.className = 'ch'; b.onclick = () => { e.bg.classList.remove('co'); f && f() }; g.append(b) } e.bg.classList.add('co') }
const bangLuat = () => bang_('Luật 8 bóng', ['Ai ăn được bi trước thì nhận nhóm đó: bi trơn (1 đến 7) hoặc bi sọc (9 đến 15).', 'Ăn hết nhóm của mình rồi mới được đánh bi 8. Ăn bi 8 là thắng, ăn sớm là thua.', 'Rơi bi cái, không chạm bi nào hoặc chạm sai nhóm trước thì mất lượt, người kia được đặt bi cái.'], [...KHO.map((k, i) => ['Hoàng: ' + TEN_KHO[i], () => { kho = i; bao('Hoàng đánh mức ' + TEN_KHO[i].toLowerCase()) }, i === kho]), ['Đóng', null]])

// ===== diễn biến ván =====
let dang = false, k = null, st = '', goc = 0, luc_ = 0, xn = 0, xd = 0, tren = false, ngang = .36, xemY = 0, vi = 0, viT = 0, dem = 0, thang = [0, 0], kho = 1, dau = 0, may = null, cu = null, toc = 1, mau_ = 1, tich = 0, gioT = 0, luiCo = 0
const vaoNgam = () => { st = 'ngam'; o.classList.remove('tay'); luc_ = 0; veLuc(); if (!goc || v.khai) goc = 0; const d = huongHop(); if (d !== null) goc = d; e.luc.classList.remove('an'); e.nh.classList.remove('an'); e.xo.classList.remove('an') }
// hướng sẵn về bi hợp lệ gần nhất cho đỡ phải xoay nhiều
const huongHop = () => { const c = B.bi[0]; let m = 9, g = null; if (v.khai) return 0; for (const q of B.bi) if (hopLe(v, B, q.so)) { const d = Math.hypot(q.x - c.x, q.z - c.z); if (d < m) { m = d; g = Math.atan2(q.z - c.z, q.x - c.x) } } return g }
const batLuot = () => {
  veDiem(); an(); coH.visible = true; xn = xd = 0; veXoay(); dem = 0
  if (v.luot === 0) { if (v.tay) { st = 'dat'; o.classList.add('tay'); tren = true; e.nhin.textContent = 'Nhìn ngang'; bao(v.khai ? 'Kéo bi cái tới chỗ muốn đặt sau vạch' : 'Bạn được đặt bi cái', 3) } else { vaoNgam(); bao('Tới lượt bạn', 1.4) } }
  else { st = 'nghi'; o.classList.remove('tay'); for (const q of [e.luc, e.nh, e.xo]) q.classList.add('an'); may = chon(v, B, KHO[kho]); cu = null; if (!v.khai) bao('Hoàng đang ngắm', 1.4) }
}
const vanDau = () => { xepDau(); v = vanMoi(dau); goc = 0; batLuot() }
const danhMinh = p => { truocCu(v, B); cu = { dx: Math.cos(goc), dz: Math.sin(goc), v: .35 + 7.2 * Math.pow(p, 1.55), xn, xd }; st = 'vung'; dem = 0; luiCo = p * .3; for (const q of [e.luc, e.nh, e.xo]) q.classList.add('an') }
const phang = () => { danh(B, cu.dx, cu.dz, cu.v, cu.xn, cu.xd); tieng('co', cu.v); B.nghe = tieng; st = 'lan'; dem = 0; tich = 0; luc_ = 0; veLuc(); an() }
const LOI = { an: ['Vào rồi nhé!', 'Quả này ngọt thật.', 'Đường này tớ quen rồi.'], hut: ['Ôi, lệch tí thôi mà.', 'Tiếc thế nhỉ.', 'Tay hôm nay hơi run.'], khen: ['Đẹp đấy!', 'Quả ấy khó mà cậu ăn được.', 'Ghê thật.'] }, noi = t => { bao('Hoàng: ' + t[Math.random() * t.length | 0], 2.2); nguoi.noi(1.4) }
const xong = () => {
  const ai = v.luot, r = xetCu(v, B); if (r.dat8) datLai(B, 8, DAI / 2); if (B.bi[0].roi) datLai(B, 0, -DAI / 2)
  if (v.xong) { thang[v.thang]++; dau = v.thang; veDiem(); st = 'het'; an(); const m = v.thang === 0; bang_(m ? 'Bạn thắng ván này' : 'Hoàng thắng ván này', [m ? 'Hoàng: Cậu đánh hay thật, làm ván nữa gỡ nào!' : 'Hoàng: Suýt nữa là cậu ăn rồi, ván nữa nhé?', `Bạn ${thang[0]} - ${thang[1]} Hoàng`], [['Ván nữa', vanDau, 1], ['Thôi chơi', () => ra()]]); return }
  batLuot(); if (r.loi) bao(r.loi + (ai ? ', bạn được đặt bi cái' : ', Hoàng được đặt bi cái'), 3); else if (r.nhom) bao(`${TEN[ai]} nhận ${r.nhom === 'tron' ? 'bi trơn' : 'bi sọc'}`, 2.6); else if (r.tiep) ai ? noi(LOI.an) : Math.random() < .5 && noi(LOI.khen); else if (ai && Math.random() < .4) noi(LOI.hut)
}
// ===== máy quay =====
const cP = V(0, 0, 0), cN = V(0, 0, 0), mP = V(0, 0, 0), mN = V(0, 0, 0), R3 = V(0, 0, 0); let vaoT = 0, gocM = 0
const datMay = dt => {
  const c = B.bi[0], xaTren = 1.86, W = innerWidth / innerHeight
  let nhanh = 5
  if (tren && (st === 'dat' || st === 'ngam' || st === 'lan' || st === 'vung')) { cN.set(0, 0, -.1); cP.set(0, Math.max(xaTren, 3.3 / W / 2 / Math.tan(k.cam.fov * PI / 360) * 1.02), -.09) }
  else if (st === 'ngam' || st === 'vung') { const l = 1.2 - .25 * (1 - ngang), dx = Math.cos(goc), dz = Math.sin(goc); cP.set(c.x - dx * l * Math.cos(ngang), .06 + l * Math.sin(ngang), c.z - dz * l * Math.cos(ngang)); cN.set(c.x + dx * .55, .0, c.z + dz * .55); nhanh = 12 }
  else { const a = gocM + xemY, l = 2.15; cP.set(-Math.cos(a) * l * .92, .72 + ngang * .5, -Math.sin(a) * l * .62); cN.set(.1 * Math.cos(a), -.05, .1 * Math.sin(a)); nhanh = 2.6 }
  if (st === 'ngam') { gocM = goc; xemY = 0 }
  const f = vaoT < .05 ? 1 : 1 - Math.exp(-dt * nhanh); mP.lerp(cP, f); mN.lerp(cN, f); vaoT += dt
  const cam = k.cam; N.updateWorldMatrix(true, false); cam.position.copy(mP).applyMatrix4(N.matrixWorld); R3.copy(mN).applyMatrix4(N.matrixWorld)
  // nhìn thẳng từ trên thì cạnh trên màn hình là phía xa của bàn
  P1.set(0, 0, -1).transformDirection(N.matrixWorld); const doc = kep((mP.y - .9) / .9, 0, 1); cam.up.set(0, 1, 0).lerp(P1, doc).normalize(); cam.lookAt(R3); cam.up.set(0, 1, 0); cam.updateMatrixWorld()
  if (C4_KHU.v && C4_KHU.v.den) C4_KHU.v.den.visible = mP.y < .8
}
const gocManHinh = (x, y) => { const c = B.bi[0]; P1.set(c.x, 0, c.z).applyMatrix4(N.matrixWorld).project(k.cam); return Math.atan2(y - (1 - P1.y) / 2 * innerHeight, x - (P1.x + 1) / 2 * innerWidth) }
const tia = new T.Raycaster(), mP2 = new T.Vector2(), nghich = new T.Matrix4()
const doiBi = (x, y) => { mP2.set(x / innerWidth * 2 - 1, 1 - y / innerHeight * 2); tia.setFromCamera(mP2, k.cam); nghich.copy(N.matrixWorld).invert(); const r = tia.ray.applyMatrix4(nghich); if (r.direction.y > -.05) return; const t = (BK - r.origin.y) / r.direction.y, c = B.bi[0], a = kep(r.origin.x + r.direction.x * t, -DAI + BK, v.khai ? -DAI / 2 : DAI - BK), b = kep(r.origin.z + r.direction.z * t, -NGANG + BK, NGANG - BK); if (datDuoc(B, a, b)) { c.x = a; c.z = b } }
// ===== Hoàng: đứng xem hoặc cúi ngắm =====
const tV = V(0, 0, 0), chanH = (dt) => {
  const p = nguoi, W2 = (x, y, z) => tV.set(x, y, z).applyMatrix4(N.matrixWorld)
  if (v && v.luot === 1 && cu && (st === 'nham' || st === 'vung' || st === 'lan' && dem < .7)) {
    const c = st === 'lan' ? choDanh : B.bi[0], g = Math.atan2(cu.dz, cu.dx), dx = -cu.dx, dz = -cu.dz; let l = .78; while (l < 3 && Math.abs(c.x + dx * l) < DAI + .4 && Math.abs(c.z + dz * l) < NGANG + .4) l += .05
    const x = c.x + dx * l - cu.dz * .16, z = c.z + dz * l + cu.dx * .16; p.g.position.lerp(tV.set(x, -CAO_BAN, z), Math.min(1, dt * 7)); p.xoay = Math.atan2(cu.dx, cu.dz); p.cui = kep(.55 + l * .28, .7, 1.12); p.nhinDi = null
    const xa = Math.min(l - .28, .62), up = .1; p.voi(0, W2(c.x + dx * (l - xa), BK + .05, c.z + dz * (l - xa))); p.voi(1, W2(c.x + dx * (l + .16 + luiCo * .6), BK + up + .12, c.z + dz * (l + .16 + luiCo * .6)))
    datCo(coH, c.x, c.z, g, st === 'lan' ? -.05 : luiCo, cu.xn, cu.xd)
  } else {
    p.g.position.lerp(tV.set(.55, -CAO_BAN, -NGANG - .82), Math.min(1, dt * 4)); p.xoay = 0; p.cui = .02; p.nghi(); const q = p.g.position; p.voi(1, W2(q.x - .2, .3, q.z + .3)); p.nhinDi = W2(B.bi[0].x, 0, B.bi[0].z).clone(); coH.visible = true; coH.position.set(q.x - .2, .66, q.z + .33); coH.quaternion.setFromUnitVectors(P1.set(0, 0, 1), P2.set(0, 1, -.03).normalize())
  }
  p.g.visible = p.g.position.distanceTo(mP) > 1.0 || !dang; if (!p.g.visible) coH.visible = false; p.buoc(dt, gioT)
}, choDanh = { x: 0, z: 0 }

const vaoChoi = K => {
  if (dang || !N) return; k = K; if (!o) dungGiaoDien(); tg = tg || taoTieng(k); dang = true; k.khoa = true; k.may = () => {}; vaoT = 0; o.classList.add('co'); document.body.classList.add('bd'); tren = false; if (!v || v.xong) vanDau(); else { for (const q of B.bi) q.vx = q.vz = q.wx = q.wy = q.wz = 0; batLuot() }
}
const ra = () => { if (!dang) return; if (st === 'lan') while (!yen(B)) buoc(B, 1 / 400); if (st === 'lan') { const r = xetCu(v, B); if (r.dat8) datLai(B, 8, DAI / 2); if (B.bi[0].roi) datLai(B, 0, -DAI / 2) } dang = false; st = ''; k.khoa = false; k.may = null; o.classList.remove('co', 'tay'); e.bg.classList.remove('co'); document.body.classList.remove('bd'); if (N) an(); B.nghe = null; if (C4_KHU.v && C4_KHU.v.den) C4_KHU.v.den.visible = true }
VIEC.push({ gan: (s, d, p) => { if (s < 5990 || p.y < 3 || dang || !N) return false; const [a, b] = vaoNha(C4, ...vao(p.x, p.z)); return Math.abs(a - BAN_BIA[0][0]) < 2.5 && Math.abs(b - BAN_BIA[0][1]) < 1.9 }, chu: 'Đánh bida với Hoàng', lam: K => { if (window.LANG.XM && window.LANG.XM.dang) return; vaoChoi(K) } })
MOI_KHUNG.push((dt, c) => {
  if (!N) { if (C4_KHU.v && C4_KHU.v.xong) dungHinh(C4_KHU.v); return }
  dt *= mau_; gioT += dt
  if (!dang) { if (c.p.y > 2) { veBi(0); mP.set(9, 9, 9); chanH(dt) } return }
  dem += dt; if (tinT > 0 && (tinT -= dt) <= 0) e.tin.classList.remove('co')
  if (st === 'ngam') { if (vi) { viT += dt; if (viT > .28) goc += vi * dt * .11 } luiCo = luc_ * .3; datCo(co, B.bi[0].x, B.bi[0].z, goc, luiCo + .012 + Math.sin(gioT * 2) * .003, xn, xd); veNgam() }
  else if (st === 'dat') { co.visible = false }
  else if (st === 'nghi') { const r = may ? may.next() : null; if (r && r.done) { cu = r.value; may = null } if (cu && dem > .9) { st = 'nham'; dem = 0; truocCu(v, B) } }
  else if (st === 'nham') { luiCo = .06 + .05 * Math.sin(dem * 5.2) + (dem > 1.3 ? Math.min(.16, (dem - 1.3) * .5) : 0); if (dem > 1.7) { st = 'vung'; dem = 0 } }
  else if (st === 'vung') { const l = Math.max(0, luiCo - dt * (1.2 + cu.v * .5)); luiCo = l; if (v.luot === 0) datCo(co, B.bi[0].x, B.bi[0].z, goc, l, cu.xn, cu.xd); if (l <= 0) { choDanh.x = B.bi[0].x; choDanh.z = B.bi[0].z; phang() } }
  else if (st === 'lan') { toc = B.t > 7 ? 1.7 : 1; tich += Math.min(dt, .05 * mau_) * toc; let n = 0; while (tich >= BUOC && n++ < 60 * mau_) { buoc(B); tich -= BUOC } if (yen(B) && dem > .5) { toc = 1; xong() } }
  if (!dang) return
  veBi(Math.min(dt, .05)); chanH(dt); datMay(dt)
})
// cho bài thử tự động
export const BIDA = { get st() { return st }, get v() { return v }, get B() { return B }, get goc() { return goc }, dat: g => { goc = g }, danh: p => { if (st === 'ngam') danhMinh(p) }, xacNhan: () => { if (st === 'dat') vaoNgam() }, chon, ra, get dang() { return dang }, vao: vaoChoi, set kho(x) { kho = x }, set nhanh(x) { mau_ = x } }
window.BIDA = BIDA
