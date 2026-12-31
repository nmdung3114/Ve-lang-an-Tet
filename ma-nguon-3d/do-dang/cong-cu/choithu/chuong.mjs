// Chơi hết một chương bằng nút: chuong.mjs <số chương> <kiểu chọn: 0,1,2 hoặc r (ngẫu nhiên)> <tua> <goc 1|3> [nấc LGTHU]
// Dùng cho các chương đi theo nút việc: 1 2 3 4 5 8 9 10 11. Trò hai nút: xem hai().
export const hai = g => async x => {
  // giữ thang (c3): thang ngả bên nào đẩy bên kia; mặc định bấm luân phiên
  const t = x.thanh
  const s = /ngả phải/.test(t) ? '#ht' : /ngả trái/.test(t) ? '#hp' : null
  if (s) return g.bam(s, 250)
  if (/Thang vững/.test(t)) return g.cho(.2)
  g._h = !g._h; await g.bam(g._h ? '#ht' : '#hp', 200)
}
export default async g => {
  const [ch, kieu = '0', tua = '4', goc = '1', nac] = g.ts
  if (goc === '3') await g.js('L.GN.dat(3)')
  if (nac) await g.js('window.LGTHU=' + nac)
  await g.mo(ch); await g.cho(1.5); await g.toc(+tua)
  const r = await g.tuChoi({ han: 900, chup: 1, ten: 'c' + ch + '_' + kieu + (goc === '3' ? 'g3' : '') + '_', hai: hai(g), chon: d => kieu === 'r' ? Math.random() * d.length | 0 : Math.min(+kieu, d.length - 1) })
  console.log('KẾT QUẢ chương', ch, JSON.stringify(r)); await g.chup('c' + ch + '_' + kieu + '_cuoi')
}
