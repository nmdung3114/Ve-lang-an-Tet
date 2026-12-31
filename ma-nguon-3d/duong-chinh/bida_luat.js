// Luật bi-a 8 bóng bản đơn giản: hai người, bi trơn 1-7, bi sọc 9-15, hết nhóm mình thì đánh bi 8.
export const nhomCua = so => so === 8 ? 'tam' : so < 8 ? 'tron' : 'soc'
export const vanMoi = (dau = 0) => ({ luot: dau, nhom: [null, null], khai: true, tay: true, xong: false, thang: -1, cu: 0 })
export const conLai = (b, nhom) => { let n = 0; for (const q of b.bi) if (!q.roi && q.so && nhomCua(q.so) === nhom) n++; return n }
// bi được phép chạm trước
export function hopLe(v, b, so) {
  const n = v.nhom[v.luot]
  if (so < 1 || b.bi[so].roi) return false
  if (!n) return so !== 8
  return conLai(b, n) ? nhomCua(so) === n : so === 8
}
// gọi trước cú đánh để nhớ lúc đó còn bao nhiêu bi
export const truocCu = (v, b) => { const n = v.nhom[v.luot]; v.con = n ? conLai(b, n) : 9 }
// gọi khi mọi bi đã dừng. Trả về {loi, tiep, an, xong}; bi 8 rơi lúc khai cuộc thì được đặt lại
export function xetCu(v, b) {
  const ai = v.luot, n = v.nhom[ai], roi = b.roi, ra = { loi: '', tiep: false, an: [], xong: false, nhom: null, dat8: false }
  v.cu++
  if (roi.includes(0)) ra.loi = 'Rơi bi cái'
  else if (b.dau < 0) ra.loi = 'Không chạm bi nào'
  else if (!v.khai) {
    if (n ? (v.con ? nhomCua(b.dau) !== n : b.dau !== 8) : b.dau === 8) ra.loi = 'Chạm sai bi'
  }
  if (roi.includes(8)) {
    if (v.khai) ra.dat8 = true
    else { v.xong = ra.xong = true; v.thang = n && v.con === 0 && !ra.loi ? ai : 1 - ai; return ra }
  }
  ra.an = roi.filter(s => s && s !== 8)
  if (!v.khai && !n && !ra.loi && ra.an.length) { const g = nhomCua(ra.an[0]); v.nhom[ai] = g; v.nhom[1 - ai] = g === 'tron' ? 'soc' : 'tron'; ra.nhom = g }
  const m = v.nhom[ai]
  ra.tiep = !ra.loi && ra.an.some(s => !m || nhomCua(s) === m)
  v.khai = false; v.tay = !!ra.loi
  if (!ra.tiep) v.luot = 1 - ai
  return ra
}
// đưa bi về bàn: bi cái hoặc bi 8
export function datLai(b, so, x0) {
  const q = b.bi[so]; q.roi = false; q.lo = -1; q.vx = q.vz = q.wx = q.wy = q.wz = 0
  for (let i = 0; i < 80; i++) { const x = x0 + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * .02; if (Math.abs(x) < 1.22 && b.bi.every(p => p === q || p.roi || Math.hypot(p.x - x, p.z) > .0585)) { q.x = x; q.z = 0; return } }
}
