// Mở đầu từng chương: máy quay lướt qua các nơi và các trò trong chương, rồi thẻ giới thiệu có nút Bắt đầu.
// Lần đầu xem cả đoạn lướt; những lần sau chỉ hiện thẻ ngắn, có nút Xem lại. Lời và vị trí nằm ở mo_chuong_ds.js.
import { CHUONG } from './mo_chuong_ds.js'
import { taoPhim, nhaGio } from './phim.js'
const KEY = 'lang-gao-mo-chuong', $ = i => document.getElementById(i), Q = new URLSearchParams(location.search)

// nhớ những chương đã xem đoạn lướt
const daXem = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {} } catch (e) { return {} } }
const nhoXem = i => { try { localStorage.setItem(KEY, JSON.stringify({ ...daXem(), [i]: 1 })) } catch (e) {} }
const the = (loai, lop, chu) => { const e = document.createElement(loai); if (lop) e.className = lop; if (chu) e.textContent = chu; return e }

let o = null, dang = null
// dựng khung giao diện một lần
const dungKhung = () => {
  o = the('div'); o.id = 'mc'
  o.innerHTML = '<div class=den></div><div class=tren><b></b><span></span></div><div class=diem><h3></h3><p></p></div><div class=bo>Chạm để bỏ qua</div><div class=the role=dialog aria-modal=true><div class=trong></div></div>'
  document.body.append(o)
  o.addEventListener('click', e => { if (dang && !e.target.closest('.the')) dang.boQua() })
  // phím bấm lúc này chỉ dành cho đoạn mở đầu, không lọt vào chương
  addEventListener('keydown', e => {
    if (!dang) return
    e.stopImmediatePropagation()
    if (['Enter', 'Space', 'Escape', 'KeyE'].includes(e.code)) { e.preventDefault(); if (!e.repeat) dang.phim() }
  }, true)
}

// mở đầu chương i; xong() gọi khi người chơi bấm Bắt đầu
export const moDauChuong = (i, { k, xong } = {}) => {
  const C = CHUONG[i]
  if (dang) dang.huy()
  if (!C || (Q.has('co') && !Q.has('md'))) { xong && xong(); return false }
  if (!o) dungKhung()
  let huy = false
  const canh = C.canh(k), q = s => o.querySelector(s), den = q('.den'), B = document.body
  let theHien = false, dongLai = false
  const phim = taoPhim({
    k,
    toi: x => den.classList.toggle('co', x),
    sangCanh: j => {
      const c = canh[j], d = q('.diem')
      d.classList.remove('co'); void d.offsetWidth
      q('.diem h3').textContent = c.ten; q('.diem p').textContent = c.viec
      if (!theHien) d.classList.add('co');
      [...q('.tren span').children].forEach((e, m) => e.classList.toggle('co', m <= j))
    },
    het: () => hienThe(true),
  })
  // thẻ giới thiệu: dai là thẻ đầy đủ, không thì thẻ ngắn
  const hienThe = dai => {
    if (theHien || huy) return
    theHien = true
    nhoXem(i)
    phim.giu()
    const t = q('.trong'); t.innerHTML = ''
    t.append(the('small', '', C.khi), the('h2', '', C.ten), the('p', '', C.chuyen))
    if (dai) { const l = the('ul'); C.cach.forEach(x => l.append(the('li', '', x))); t.append(l) }
    const n = the('div', 'nut'), b = the('button', 'chinh', 'Bắt đầu'), x = the('button', '', 'Xem lại')
    b.onclick = batDau; x.onclick = xemLai
    n.append(b, x)
    if (!dai) { const h = the('button', '', 'Cách chơi'); h.onclick = () => { theHien = false; hienThe(true) }; n.append(h) }
    t.append(n)
    o.classList.add('hienthe'); q('.the').classList.toggle('ngan', !dai); q('.the').scrollTop = 0
  }
  // xem lại đoạn lướt: vào lại chương trước vì các cảnh trước có thể đã đổi ngày đêm, đổi nhà
  const xemLai = () => {
    theHien = false; o.classList.remove('hienthe'); den.classList.add('co')
    window.setTimeout(() => { if (huy) return; phim.thoi(); if (k.chuongNay()) k.vaoLai(nhaGio); else if (i === 5) k.D30.bat(); phim.quay(canh) }, 320)
  }
  // vào chơi: tối màn, đưa chương về đúng lúc vừa vào, rồi trả máy quay
  const batDau = () => {
    if (dongLai) return
    dongLai = true
    den.classList.add('co')
    window.setTimeout(() => {
      if (huy) return
      phim.thoi()
      if (k.chuongNay()) k.vaoLai(nhaGio); else if (i === 5) k.D30.bat()
      B.classList.remove('dangmo')
      o.classList.remove('co', 'hienthe')
      dang = null
      C.xong && C.xong(k)
      xong && xong()
      window.setTimeout(() => den.classList.remove('co'), 120)
    }, 340)
  }
  // đang mở đầu mà bị chuyển sang đoạn khác: bỏ hẳn, trả máy quay
  const bo = () => { huy = true; phim.thoi(); B.classList.remove('dangmo'); o.classList.remove('co', 'hienthe'); dang = null }
  dang = { huy: bo, boQua: () => { if (!theHien) hienThe(true) }, phim: () => theHien ? batDau() : hienThe(true), may: phim, canh }
  window.PHIM = dang
  // các chấm nhỏ báo đang ở điểm thứ mấy
  q('.tren b').textContent = C.ten
  q('.tren span').replaceChildren(...canh.map(() => the('i')))
  o.classList.remove('hienthe'); o.classList.add('co'); B.classList.add('dangmo')
  den.classList.add('co')
  const nhanh = daXem()[i] && !Q.has('md')
  phim.quay(canh)
  if (nhanh) hienThe(false)
  return true
}
