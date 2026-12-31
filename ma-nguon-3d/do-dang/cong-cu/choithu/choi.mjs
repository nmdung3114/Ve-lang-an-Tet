// Người chơi máy: node choi.mjs <thư mục có index.html> <kịch bản .mjs> [tham số...]
// Chạy qua choi.sh để xếp hàng chung với chup.sh. Ảnh ra $PWD.
// Mọi thao tác đi qua đúng đường người chơi dùng: chạm nút (CDP), cần đi, vuốt nhìn, phím.
// Đồng hồ trang là đồng hồ ảo nên tua nhanh được (g.toc) mà vật lý vẫn từng bước 1/60 giây.
import { createRequire } from 'module'
import path from 'path'
import { pathToFileURL } from 'url'
const rq = createRequire('/home/hieulc/.cache/ve-lang-an-tet-tam/goi/x.js'), { chromium } = rq('playwright-core')
const [,, dir, kb, ...ts] = process.argv
const nap = await import(pathToFileURL(path.resolve(kb)))
const W = nap.rong || 844, H = nap.cao || 390
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true, args: ['--use-angle=gl-egl', '--ignore-gpu-blocklist', '--enable-gpu', '--mute-audio', '--autoplay-policy=no-user-gesture-required'] })
const ctx = await b.newContext({ viewport: { width: W, height: H }, hasTouch: true })
const p = await ctx.newPage(), loi = [], t0 = Date.now()
const ghiLoi = x => { if (!loi.includes(x)) { loi.push(x); console.log('  !! LỖI', x) } }
p.on('pageerror', e => ghiLoi(String(e.stack || e).slice(0, 500)))
p.on('console', m => ['error', 'warning'].includes(m.type()) && !/GPU stall|GL Driver|swiftshader/i.test(m.text()) && ghiLoi('[' + m.type() + '] ' + m.text().slice(0, 1200)))
await p.addInitScript(() => {
  { const e0 = console.error; console.error = (...a) => e0(...a, /NaN/.test(String(a[0])) ? new Error().stack.split('\n').slice(2, 9).join(' < ') : '') }
  // đồng hồ ảo
  let ao = 0, id = 1, cu = 0; const RAF = [], HEN = new Map(), that = window.requestAnimationFrame.bind(window), pn = performance.now.bind(performance)
  window.__toc = 1; performance.now = () => ao; const d0 = Date.now(); Date.now = () => d0 + ao
  window.requestAnimationFrame = f => { RAF.push([id, f]); return id++ }
  window.cancelAnimationFrame = i => { const k = RAF.findIndex(r => r[0] === i); if (k >= 0) RAF.splice(k, 1) }
  const hen = (f, ms, lap, a) => { HEN.set(id, { f, t: ao + Math.max(0, +ms || 0), lap: lap ? Math.max(4, +ms || 4) : 0, a }); return id++ }
  window.setTimeout = (f, ms, ...a) => hen(f, ms, 0, a); window.setInterval = (f, ms, ...a) => hen(f, ms, 1, a)
  window.clearTimeout = window.clearInterval = i => HEN.delete(i)
  window.__that = that
  const buoc = () => {
    ao += 1000 / 60
    for (const [i, h] of [...HEN].sort((x, y) => x[1].t - y[1].t)) if (h.t <= ao && HEN.has(i)) { if (h.lap) h.t += h.lap; else HEN.delete(i); try { typeof h.f === 'function' ? h.f(...h.a) : 0 } catch (e) { console.error(String(e.stack || e)) } }
    const l = RAF.splice(0); for (const [, f] of l) try { f(ao) } catch (e) { console.error(String(e.stack || e)) }
    for (const f of window.__moi || []) f(1 / 60)
  }
  const chinh = t => { that(chinh); const n = window.__toc || 1; for (let i = 0; i < n; i++) { if (window.LANG) window.LANG.nhanh = i < n - 1; buoc() } if (window.LANG) window.LANG.nhanh = false; cu = t }
  that(chinh)
  // cho phép chạm giả trong trang giữ con trỏ
  const g0 = Element.prototype.setPointerCapture; Element.prototype.setPointerCapture = function (i) { try { g0.call(this, i) } catch (e) {} }
})
const q = nap.truyVan !== undefined ? nap.truyVan : 'co&dt'
if (nap.truocKhiMo) await nap.truocKhiMo(p)
await p.goto('file://' + path.resolve(dir) + '/index.html?' + q)
await p.waitForFunction(() => window.LANG && !document.getElementById('bat').disabled, null, { timeout: 90000, polling: 200 }).catch(() => ghiLoi('không mở được trang'))
console.log('mở', ((Date.now() - t0) / 1000).toFixed(1) + 's')
// phần chạy trong trang: theo dõi chữ, nút, máy quay; cần đi giả; tìm đường
await p.evaluate(() => {
  const L = window.LANG, $ = i => document.getElementById(i), N = window.__N = { nk: [], cu: {}, tuong: 0, di: null }
  const co = i => $(i) && $(i).classList.contains('co')
  N.xem = () => ({ loi: co('loi') ? $('loi').textContent : '', viec: co('viec') ? $('viec').textContent : '', chon: co('chon') ? [...$('chon').querySelectorAll('button b')].map(x => x.textContent).join(' | ') : '',
    hai: co('hai') ? $('ht').textContent + ' / ' + $('hp').textContent : '', ket: $('ketc').classList.contains('co') ? $('ketc').querySelector('h2').textContent : co('ket') ? 'đêm 30: ' + $('ket').textContent.slice(0, 60) : '', thanh: co('thanh') ? $('thanh').lastElementChild.textContent : '', gio: $('gio').textContent, ten: $('ten').textContent, man: $('man').classList.contains('co') })
  let t = 0
  window.__moi = [dt => {
    t += dt; N.t = t; const x = N.xem(), c = L.KB.k.cam, m = c.position
    for (const k of ['loi', 'viec', 'chon', 'hai', 'ket', 'gio']) if (x[k] !== N.cu[k]) { N.cu[k] = x[k]; if (x[k]) N.nk.push(t.toFixed(1) + ' ' + k + ': ' + x[k]) }
    if (!(isFinite(m.x) && isFinite(m.y) && isFinite(c.quaternion.x))) N.nan = 1
    // máy quay ở trong ô tường cao (chỉ tính trong làng, dưới 2,5 m)
    if (!x.man && m.y < 2.5 && L.DTD && L.DTD.o(m.x, m.z) & 4) { N.tuong += dt; if (N.tuong > .5 && !N.bao) { N.bao = 1; N.nk.push(t.toFixed(1) + ' ** máy quay trong tường tại ' + m.x.toFixed(1) + ',' + m.z.toFixed(1)) } } else { N.tuong = 0; N.bao = 0 }
    if (N.di) N.di(dt)
  }]
  // cần đi: chạm nửa trái rồi kéo theo hướng muốn đi, bằng đúng sự kiện pointer
  const cv = L.KB.k.ren.domElement, pe = (k, x, y, i = 77) => cv.dispatchEvent(new PointerEvent(k, { pointerId: i, pointerType: 'touch', clientX: x, clientY: y, bubbles: true, cancelable: true, isPrimary: true }))
  const C0 = [120, innerHeight - 100]
  N.nha = () => { if (N.giu) { pe('pointerup', ...N.giu); N.giu = null } N.di = null }
  // đi tới (x,z) theo đường thẳng; xong khi tới gần r mét, hết giờ thì thôi
  N.toi = (x, z, r = .6, han = 30, nhanh = 1) => new Promise(xong => {
    let het = 0, moc = 0, X0 = L.DTD.S.x, Z0 = L.DTD.S.z, dung = 0
    N.di = dt => {
      const S = L.DTD.S, dx = x - S.x, dz = z - S.z, l = Math.hypot(dx, dz); het += dt; moc += dt
      if (moc > 1) { if (Math.hypot(S.x - X0, S.z - Z0) < .25) dung++; else dung = 0; moc = 0; X0 = S.x; Z0 = S.z }
      if (l < r || het > han || dung >= 3) { N.nha(); xong({ toi: l < r, con: +l.toFixed(2), giay: +het.toFixed(1), ket: dung >= 3, tai: [+S.x.toFixed(1), +S.z.toFixed(1)] }); return }
      const w = L.KB.k.vt().huong, g = Math.atan2(-dx, -dz) - w, R = Math.min(innerWidth, innerHeight) * .15 * (nhanh ? 1 : .8)
      if (!N.giu) { N.giu = C0; pe('pointerdown', ...C0) }
      const e = [C0[0] - Math.sin(g) * R, C0[1] - Math.cos(g) * R]; pe('pointermove', ...e); N.giu = e
    }
  })
  // tìm đường trên lưới đi được của trò chơi
  N.duong = (x1, z1, xaMax = 260) => {
    const S = L.DTD.S, B = .5, x0 = S.x, z0 = S.z, key = (i, j) => i * 100000 + j, T = L.DTD.trong
    const mo = [[0, 0, 0]], G = new Map([[key(0, 0), 0]]), Cha = new Map(), ti = Math.round((x1 - x0) / B), tj = Math.round((z1 - z0) / B); let dem = 0
    const day = a => { mo.push(a); let i = mo.length - 1; while (i) { const c = i - 1 >> 1; if (mo[c][0] <= mo[i][0]) break; [mo[c], mo[i]] = [mo[i], mo[c]]; i = c } }
    const lay = () => { const r = mo[0], e = mo.pop(); if (mo.length) { mo[0] = e; let i = 0; for (;;) { let c = 2 * i + 1; if (c >= mo.length) break; if (c + 1 < mo.length && mo[c + 1][0] < mo[c][0]) c++; if (mo[c][0] >= mo[i][0]) break; [mo[c], mo[i]] = [mo[i], mo[c]]; i = c } } return r }
    while (mo.length && dem++ < 400000) {
      const [, i, j] = lay(); if (Math.abs(i - ti) < 2 && Math.abs(j - tj) < 2) { const P = []; let k = [i, j]; while (k) { P.push([x0 + k[0] * B, z0 + k[1] * B]); k = Cha.get(key(...k)) } P.reverse(); const R = []; let a = 0; while (a < P.length - 1) { let e = Math.min(P.length - 1, a + 40); for (; e > a + 1; e--) { let ok = 1; const n = Math.ceil(Math.hypot(P[e][0] - P[a][0], P[e][1] - P[a][1]) / .3); for (let u = 1; u < n; u++) { const x = P[a][0] + (P[e][0] - P[a][0]) * u / n, z = P[a][1] + (P[e][1] - P[a][1]) * u / n; if (!T(x, z, L.DTD.sanTai(x, z) || 0)) { ok = 0; break } } if (ok) break } R.push(P[e]); a = e } return R }
      const g = G.get(key(i, j)), y = L.DTD.sanTai(x0 + i * B, z0 + j * B) || 0
      for (const [u, v, c] of [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, 1.42], [1, -1, 1.42], [-1, 1, 1.42], [-1, -1, 1.42]]) {
        const a = i + u, d = j + v, x = x0 + a * B, z = z0 + d * B; if (Math.hypot(a, d) * B > xaMax || !T(x, z, y) || !T(x - u * B / 2, z - v * B / 2, y)) continue
        const n = g + c, k = key(a, d); if (G.has(k) && G.get(k) <= n) continue
        G.set(k, n); Cha.set(k, [i, j]); day([n + Math.hypot(a - ti, d - tj), a, d])
      }
    }
    return null
  }
})
const g = { p, b, ts, loi, W, H, dir,
  js: (f, ...a) => typeof f === 'string' ? p.evaluate(c => (0, eval)('(async()=>{const L=window.LANG,D=L.D30,N=window.__N,k=L.KB.k,V=(x,y,z)=>new k.T.Vector3(x,y,z),q=i=>document.getElementById(i);' + c + '})')(), f) : p.evaluate(f, ...a),
  toc: n => p.evaluate(n => { window.__toc = n }, n),
  // chờ n giây trong trò chơi
  cho: s => p.evaluate(s => new Promise(k => setTimeout(k, s * 1000)), s),
  xem: () => p.evaluate(() => window.__N.xem()),
  async nk(inRa = true) { const l = await p.evaluate(() => window.__N.nk.splice(0)); if (inRa) for (const x of l) console.log('   ', x); return l },
  async chup(ten) { await p.screenshot({ path: ten + '.png', timeout: 60000 }) },
  // chạm vào giữa một nút; báo khi nút bị che, ra ngoài màn hay quá nhỏ
  async bam(sel, giu = 60) {
    const r = await p.evaluate(s => { const e = typeof s === 'string' ? document.querySelector(s) : null; if (!e) return null; const c = e.getBoundingClientRect(), x = c.left + c.width / 2, y = c.top + c.height / 2, t = document.elementFromPoint(x, y); return { x, y, w: c.width, h: c.height, che: t && t !== e && !e.contains(t) && !t.contains(e) ? (t.id || t.className || t.tagName) : '' } }, sel)
    if (!r || !r.w) { console.log('  ?? không thấy nút', sel); return false }
    if (r.che) console.log('  ** nút', sel, 'bị che bởi', r.che)
    if (r.x < 0 || r.y < 0 || r.x > W || r.y > H) console.log('  ** nút', sel, 'ngoài màn', r.x | 0, r.y | 0)
    await g.cham(r.x, r.y, giu); return !r.che },
  async cham(x, y, giu = 60) { const c = await g.cdp(); await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] }); if (giu > 60) await g.cho(giu / 1000); await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await g.cho(.05) },
  async vuot(x, y, x2, y2, n = 8) { const c = await g.cdp(); await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] }); for (let i = 1; i <= n; i++) { await c.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x + (x2 - x) * i / n, y: y + (y2 - y) * i / n }] }); await g.cho(.03) } await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await g.cho(.2) },
  _c: null, async cdp() { return g._c || (g._c = await ctx.newCDPSession(p)) },
  // chờ tới khi điều kiện (chuỗi js) đúng, tối đa s giây trò chơi
  khi: (dk, s = 20) => p.evaluate(([c, s]) => new Promise(k => { const f = (0, eval)('(()=>{const L=window.LANG,N=window.__N,D=L.D30,k=L.KB.k,x=N.xem();return(' + c + ')})'); let t = 0; const h = setInterval(() => { t += .1; let r = false; try { r = f() } catch (e) {} if (r || t > s) { clearInterval(h); k(!!r) } }, 100) }), [dk, s]),
  mo: i => g.js('const b=q("muc").querySelector(\'button[data-i="' + i + '"]\');b?b.click():L.mo(' + i + ')'),
  // đi thẳng tới một điểm; hoặc theo đường tìm trên lưới
  toi: (x, z, r, han) => p.evaluate(([x, z, r, h]) => window.__N.toi(x, z, r, h), [x, z, r, han]),
  async diDuong(x, z, r = .8, xaMax) {
    const d = await p.evaluate(([x, z, m]) => window.__N.duong(x, z, m), [x, z, xaMax]); if (!d) return { toi: false, khongCoDuong: true }
    let k; for (let i = 0; i < d.length; i++) { k = await g.toi(d[i][0], d[i][1], i === d.length - 1 ? r : .35, 40); if (k.ket) { const s = await p.evaluate(([x, z, m]) => window.__N.duong(x, z, m), [x, z, xaMax]); if (!s) return { ...k, khongCoDuong: true }; g._ket = (g._ket || 0) + 1; if (g._ket > 6) return k; return g.diDuong(x, z, r, xaMax) } } g._ket = 0; const c = await g.toi(x, z, r, 6); return c.toi ? c : { ...c, toi: c.con < 1.2 } },
  dem: 0,
  // chơi máy: cứ thấy nút thì bấm. o: {chon(ds,x)->i, nghi, han, chup, viec(x)->bool, hai(x), ten, dung(x)}
  async tuChoi(o = {}) {
    const han = o.han || 600, T0 = await p.evaluate(() => window.__N.t); let im = 0, cuKy = ''
    for (;;) {
      const x = await g.xem(), t = await p.evaluate(() => window.__N.t), ky = JSON.stringify([x.loi, x.viec, x.chon, x.hai, x.ket])
      if (ky !== cuKy) { cuKy = ky; im = t; if (o.chup && !x.man && (x.viec || x.chon || x.ket || x.hai)) { await g.chup((o.ten || 'a') + String(g.dem++).padStart(3, '0')) } }
      if (x.ket) { await g.nk(); return { ket: x.ket, giay: +(t - T0).toFixed(1) } }
      if (o.dung && await o.dung(x)) { await g.nk(); return { dung: 1, giay: +(t - T0).toFixed(1) } }
      if (t - T0 > han) { await g.nk(); return { hetGio: 1, x } }
      if (t - im > (o.nghi || 260)) { await g.nk(); return { dungIm: 1, x } }
      if (x.man) { await g.cho(.3); continue }
      if (x.chon) { const n = o.chon ? await o.chon(x.chon.split(' | '), x) : 0; if (n >= 0) { await g.cho(.5); await g.bam('#chon div button:nth-child(' + (n + 1) + ')'); await g.cho(.4); continue } }
      else if (x.hai && o.hai) { await o.hai(x); continue }
      else if (x.viec && (!o.viec || await o.viec(x) !== false)) { await g.cho(o.nhip || .5); const y = await g.xem(); if (y.viec === x.viec && !y.man) await g.bam('#viec'); await g.cho(.3); continue }
      await g.cho(.4)
    } },
}
let ma = 0
try { await nap.default(g) } catch (e) { console.log('HỎNG', String(e.stack || e).slice(0, 900)); ma = 1; await g.chup('hong').catch(() => {}) }
await g.nk().catch(() => {})
if (loi.some(x => /NaN/.test(x))) console.log('hình NaN:', JSON.stringify(await p.evaluate(() => { const r = []; window.LANG.KB.k.sc.traverse(o => { const g = o.geometry, b = g && g.boundingSphere, b2 = o.boundingSphere; if (b && isNaN(b.radius) || b2 && isNaN(b2.radius)) { const c = []; for (let q = o; q; q = q.parent) c.push(q.type + (q.name ? ':' + q.name : '') + (q.isInstancedMesh ? 'x' + q.count : '')); const P = g.attributes.position; let n = 0; if (P.array) for (const v of P.array) if (isNaN(v)) n++; r.push([c.join('<'), 'dinh ' + P.count, 'NaN ' + n, Object.keys(g.attributes).join(','), o.material.type, o.parent.children.length, o.visible]) } }); return r })))
if (await p.evaluate(() => window.__N.nan).catch(() => 0)) console.log('!! toạ độ máy quay thành NaN')
console.log('LỖI TRANG', loi.length, JSON.stringify(loi)); console.log('xong', ((Date.now() - t0) / 1000).toFixed(1) + 's'); await b.close(); process.exit(ma)
