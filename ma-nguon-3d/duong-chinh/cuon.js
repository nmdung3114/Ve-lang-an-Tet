// cuộn danh sách bằng ngón tay, tự xử lý để chạy đúng cả khi khung game bị xoay 90 độ
export const cuon = el => {
  if (!el) return
  el.style.touchAction = 'none'
  let q = null, v = 0, ch = 0
  // trôi thêm theo đà sau khi thả tay
  const troi = () => { if (Math.abs(v) < .02) return; el.scrollTop -= v * 16; v *= .95; ch = requestAnimationFrame(troi) }
  el.addEventListener('pointerdown', e => {
    // hai danh sách lồng nhau: chỉ danh sách trong cùng còn cuộn được mới nhận ngón tay
    if (e.pointerType === 'mouse' || e.daCuon || el.scrollHeight <= el.clientHeight + 1) return
    e.daCuon = true
    cancelAnimationFrame(ch); v = 0
    q = { id: e.pointerId, y: e.clientY, t: e.timeStamp, keo: false }
  })
  el.addEventListener('pointermove', e => {
    if (!q || e.pointerId !== q.id) return
    const d = e.clientY - q.y
    if (!q.keo) { if (Math.abs(d) < 7) return; q.keo = true; try { el.setPointerCapture(e.pointerId) } catch (z) {} }
    el.scrollTop -= d
    v = v * .4 + .6 * d / Math.max(4, e.timeStamp - q.t)
    q.y = e.clientY; q.t = e.timeStamp
  })
  const het = e => {
    if (!q || e.pointerId !== q.id) return
    if (q.keo) {
      if (e.timeStamp - q.t > 90) v = 0
      ch = requestAnimationFrame(troi)
      el.dataset.keo = 1
      window.setTimeout(() => { delete el.dataset.keo }, 60)
    }
    q = null
  }
  el.addEventListener('pointerup', het)
  el.addEventListener('pointercancel', het)
  el.addEventListener('click', e => { if (el.dataset.keo) { e.stopPropagation(); e.preventDefault() } }, true)
}
