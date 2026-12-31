// Đêm 30, nửa sau: nhận đuốc, đi bộ tự do cắt ngang đoàn, rồi "Tới đền luôn", chờ giao thừa, tự đi vào sân đền thắp hương tới màn kết. ts[0]=3: góc nhìn sau lưng
export default async g => {
  const g3 = g.ts[0] === '3', T = 'c5b' + (g3 ? 'g3' : '') + '_'
  if (g3) await g.js('L.GN.dat(3)')
  await g.mo(5); await g.toc(3)
  await g.khi('x.viec==="Nhận đuốc"', 20); await g.chup(T + '0'); await g.bam('#viec'); await g.cho(6); await g.chup(T + '1')
  const v = await g.js('const v=k.vt();const P=L.AT(v.s+5,-2.6),Q=L.AT(v.s+12,3);return[P.x,P.z,Q.x,Q.z]')
  console.log('cắt ngang đoàn', JSON.stringify(await g.toi(v[0], v[1], .8, 15))); await g.chup(T + '2'); console.log('sang bên kia', JSON.stringify(await g.toi(v[2], v[3], .8, 20))); await g.chup(T + '3')
  await g.cho(1); console.log('nút', JSON.stringify(await g.xem())); await g.nk()
  await g.toc(6); await g.bam('#qua'); await g.khi('L.D30.st.pha>=4&&!x.man', 20); await g.chup(T + '4')
  await g.khi('/thắp nén hương/.test(x.loi)', 90); await g.nk(); await g.chup(T + '5')
  const h = await g.js('const p=V(-5.8,0,0).applyMatrix4(window.MDEN);return[p.x,p.z]')
  await g.toc(3); const r = await g.diDuong(h[0], h[1], .5); console.log('vào sân đền', JSON.stringify(r)); await g.chup(T + '6')
  await g.khi('x.viec==="Thắp hương"', 5) ? await g.bam('#viec') : console.log('  ?? không thấy nút Thắp hương', JSON.stringify(await g.xem()))
  await g.cho(3); await g.chup(T + '7'); console.log('KẾT', await g.khi('x.ket', 40), JSON.stringify(await g.xem())); await g.chup(T + '8')
}
