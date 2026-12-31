// Màn đầu: danh sách chương xếp theo mạch thời gian. Thêm chương thì thêm số vào NHOM; chương chưa xếp tự vào "Ngoài ra".
import { CHUONG } from './mo_chuong_ds.js'
import { cuon } from './cuon.js'
import { xemPhim } from './dau.js'
import { BIA } from './bia_chuong.js'
export const NHOM = [['Trước Tết', [15, 1, 2, 16, 3, 8]], ['Đêm 30', [4, 5, 11]], ['Ngày Tết', [9, 10, 6, 17]], ['Hội làng', [7]], ['Ngoài ra', [12, 13, 14]]]
// một dòng nói việc trong chương, thay cho lời dài
const VIEC = {
  1: 'Đi bộ vào làng, gặp người quen', 2: 'Mua hoa, lá dong, quà Tết', 3: 'Giăng đèn, thắp đôi rồng', 8: 'Dọn mộ, thắp hương',
  4: 'Nồi bánh chưng, cơm tất niên', 5: 'Rước đuốc xông đền', 11: 'Thỉnh chuông, xin lộc', 9: 'Chúc Tết nội ngoại',
  10: 'Hẹn bạn cũ, hát karaoke', 6: 'Rước kiệu, múa rồng', 7: 'Đua thuyền, đu tre, cờ đèn',
  15: 'Bày lễ, thả cá chép ra ngòi', 16: 'Quăng câu, canh phao, kéo cá', 17: 'Chạy xe đi chợ đêm, mua lấy may',
  12: 'Làm một bát phở nóng', 13: 'Quà vặt, buôn chuyện', 14: 'Đá bóng, xem văn nghệ',
}
// dựng lại danh sách trong ô #muc; CH: các chương đang có, vao(i): hàm bấm để vào chương i
export const xepMan = (o, CH, vao) => {
  const co = new Set([...Object.keys(CH).map(Number), 5]), daXep = new Set(NHOM.flatMap(n => n[1]))
  o.replaceChildren()
  for (const [ten, ds] of NHOM) {
    const l = ds.filter(i => co.has(i))
    if (ten === 'Ngoài ra') l.push(...[...co].filter(i => !daXep.has(i)).sort((a, b) => a - b))
    if (!l.length) continue
    const s = document.createElement('section'), h = document.createElement('h2'), d = document.createElement('div')
    h.textContent = ten; d.className = 'ds n' + Math.min(4, l.length)
    for (const i of l) {
      const b = document.createElement('button'), t = document.createElement('b'), m = document.createElement('span'), a = document.createElement('i'), C = CHUONG[i] || CH[i]
      b.dataset.i = i; a.className = 'bia'
      if (BIA[i]) a.style.backgroundImage = 'url(' + BIA[i] + ')'
      t.textContent = C.ten; m.textContent = VIEC[i] || (CH[i] && CH[i].mota) || ''
      b.append(a, t, m); b.onclick = vao(i); d.append(b)
    }
    s.append(h, d); o.append(s)
  }
  cuon(o)
  document.getElementById('pxem').onclick = () => xemPhim()
}
