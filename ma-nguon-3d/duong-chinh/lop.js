// Lớp phủ đang mở (chụp ảnh, xem ảnh, sổ kỷ niệm): phím Escape và nút quay lại của trình duyệt luôn đóng lớp trên cùng.
// moLop({dong, phim}): dong() đóng lớp; phim(e) trả true thì phím ấy vẫn đi tiếp tới trò chơi. Trả về hàm gọi khi lớp đã đóng.
export const ngoai = (() => { try { return window.parent && window.parent.document ? window.parent : window } catch (e) { return window } })()
const L = []
let du = 0 // số mục lịch sử đã thêm mà chưa bị lùi qua; đóng bằng nút thì để dành cho lần mở sau
export const moLop = l => {
  L.push(l)
  if (du < L.length) try { ngoai.history.pushState({ lang: du + 1 }, ''); du++ } catch (e) { /* không có lịch sử thì vẫn còn nút thoát và Escape */ }
  return () => { const i = L.indexOf(l); if (i >= 0) L.splice(i, 1) }
}
ngoai.addEventListener('popstate', () => {
  if (!du) return
  du--; const l = L[L.length - 1]
  if (l) l.dong(); else try { ngoai.history.back() } catch (e) {}
})
addEventListener('keydown', e => {
  const l = L[L.length - 1]; if (!l) return
  if (e.code === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); if (!e.repeat) l.dong(); return }
  if (!l.phim || l.phim(e) !== true) e.stopImmediatePropagation()
}, true)
