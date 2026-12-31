// Kiểm chồng lấn giao diện, chạy ngay trong trang: KT.xem() trả danh sách lỗi của trạng thái đang hiện.
// Bốn loại lỗi: DE (hai thứ đè nhau), CHE (nút bị thứ khác phủ), RA (lọt ra ngoài màn), NHO (vùng chạm dưới 44), CAT (chữ bị cắt)
window.KT = (() => {
  const BANG = '#bdl.co,#cdb.co,#vch.co,.tudo.co,#bam.co,#pmm.co,#tkp.co,#hv.co,#hd.co,#slb .kq.co,#slb .lt.co,#pma.co,#mo,#doixe.co,#sokn.co,#knx.co'
  const CHU = '#gdxe,#gdnho,#ten,#gio,#loi,#goi,#goi2,#meo,#thanh,#can,#c9vi,#c11vi,#dem15,#hieu15,#sbt,#sbv,#thuoc,#thuoc b,#nho,#chon p,#ketc h2,#ketc p,#bcp .ng span,#slb .ng>div,#slb .nhac,#slb .vs,#slb .gi div,#nhan div:not(.an),h2,h3,#bdbao,.o span,#cdb .dong>span,.gachu,#pmm small,#bam .nhan'
  const hien = e => e.checkVisibility({ opacityProperty: true, visibilityProperty: true, contentVisibilityAuto: true })
  // ô chữ nhật thật sự nhìn thấy: chữ thì ôm sát chữ, trong khung cuộn thì cắt theo khung
  const o = e => {
    let r = e.getBoundingClientRect()
    if (!/^(BUTTON|CANVAS)$/.test(e.tagName) && !['can', 'sbv', 'thanh', 'thuoc', 'sbt', 'dem15'].includes(e.id) && e.textContent.trim()) { const g = document.createRange(); g.selectNodeContents(e); r = g.getBoundingClientRect() }
    let [a, b, c, d] = [r.left, r.top, r.right, r.bottom]
    for (let p = e.tagName === 'BUTTON' ? e.parentElement : e; p && p !== document.body; p = p.parentElement) { const s = getComputedStyle(p); if (s.overflowX === 'visible' && s.overflowY === 'visible') continue; const q = p.getBoundingClientRect(); a = Math.max(a, q.left); b = Math.max(b, q.top); c = Math.min(c, q.right); d = Math.min(d, q.bottom) }
    return { a, b, c, d, w: c - a, h: d - b, that: r }
  }
  const ten = e => (e.id ? '#' + e.id : e.className ? '.' + String(e.className).split(' ')[0] : e.tagName) + (e.textContent.trim() ? '"' + e.textContent.trim().slice(0, 18) + '"' : '')
  const xem = (bo = '') => {
    const L = [], W = innerWidth, H = innerHeight, dt = document.body.classList.contains('dt')
    const m = [...document.querySelectorAll(BANG)].filter(hien).pop(), goc = m || document
    let D = [...new Set([...goc.querySelectorAll('button'), ...goc.querySelectorAll(CHU)])].filter(e => hien(e) && !(bo && e.matches(bo)))
    D = D.map(e => ({ e, r: o(e) })).filter(x => x.r.w > 3 && x.r.h > 3)
    for (const { e, r } of D) {
      const n = e.tagName === 'BUTTON', cuon = r.that.height - r.h > 2 || r.that.width - r.w > 2
      if (r.that.left < -1 && !cuon || r.a < -1 || r.b < -1 || r.c > W + 1 || r.d > H + 1) L.push('RA ' + ten(e) + ' ' + [r.a, r.b, r.c, r.d].map(Math.round))
      if (!n) continue
      if (dt && !cuon && !e.closest('.mau,#bam,#hd,#cl,#slb .lt') && (r.w < 43.5 || r.h < 43.5)) L.push('NHO ' + ten(e) + ' ' + Math.round(r.w) + 'x' + Math.round(r.h))
      if (e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > e.clientHeight + 1) if (getComputedStyle(e, '::before').position !== 'absolute' && getComputedStyle(e, '::after').position !== 'absolute') L.push('CAT ' + ten(e) + ' ' + e.scrollWidth + '/' + e.clientWidth + ' ' + e.scrollHeight + '/' + e.clientHeight)
      if (cuon && r.h < 20) continue
      for (const [u, v] of [[.5, .5], [.2, .2], [.8, .2], [.2, .8], [.8, .8]]) { const t = document.elementFromPoint(r.a + r.w * u, r.b + r.h * v); if (t && !t.closest('#bdl h3') && !e.contains(t) && !t.contains(e)) { L.push('CHE ' + ten(e) + ' bởi ' + ten(t)); break } }
    }
    for (let i = 0; i < D.length; i++) for (let j = i + 1; j < D.length; j++) {
      const A = D[i], B = D[j]; if (A.e.closest('#bdl h3') || B.e.closest('#bdl h3') || A.e.contains(B.e) || B.e.contains(A.e)) continue
      const x = Math.min(A.r.c, B.r.c) - Math.max(A.r.a, B.r.a), y = Math.min(A.r.d, B.r.d) - Math.max(A.r.b, B.r.b)
      if (x > 2 && y > 2) L.push('DE ' + ten(A.e) + ' × ' + ten(B.e) + ' ' + Math.round(x) + 'x' + Math.round(y))
    }
    return [...new Set(L)]
  }
  // tên trong ô tủ đồ: chữ phải nằm trọn trong ô và không bị gì phủ lên
  const oDo = () => {
    const L = [], l = document.querySelector('.tudo .luoi'); let n = 0
    for (const b of l.querySelectorAll('.o')) {
      b.scrollIntoView({ block: 'nearest' }); const s = b.querySelector('span'), g = document.createRange(); g.selectNodeContents(s); const r = g.getBoundingClientRect(), q = b.getBoundingClientRect(), k = l.getBoundingClientRect(); n++
      const lo = []
      if (r.bottom > q.bottom - 1 || r.top < q.top || r.left < q.left || r.right > q.right) lo.push('chữ lọt khỏi ô ' + Math.round(r.bottom - q.bottom + 1))
      if (s.scrollWidth > s.clientWidth + 1 || b.scrollHeight > b.clientHeight + 1) lo.push('cắt ' + b.scrollHeight + '/' + b.clientHeight)
      for (const c of g.getClientRects()) for (const u of [.1, .5, .9]) { const y = (c.top + c.bottom) / 2; if (y > k.bottom || y < k.top) { lo.push('ngoài khung cuộn'); break } const t = document.elementFromPoint(c.left + c.width * u, y); if (t !== s) { lo.push('bị phủ bởi ' + (t ? ten(t) : 'ngoài')); break } }
      if (lo.length) L.push(s.textContent + ': ' + [...new Set(lo)].join(', '))
    }
    return { so: n, loi: L }
  }
  return { xem, oDo }
})()
