// Mùng 6. c6.mjs <góc 1|3> <kieu>: "dam": tới đoạn múa ở Đám Hát rồi đi quanh, chui qua đoàn, đi tiếp tới màn kết; "het": chơi cả chương bằng nút
export default async g => {
  const [goc = '1', kieu = 'dam'] = g.ts, T = 'c6' + kieu[0] + goc + '_'
  if (goc === '3') await g.js('L.GN.dat(3)')
  await g.mo(6); await g.cho(1); const st = 'const st=L.CH[6].st;'
  if (kieu === 'dam') {
    await g.bam('#viec'); await g.cho(1); await g.toc(4)
    await g.js(st + 'const C=L.CH[6];st.pha=3;st.t0=st.t;st.n=2;st.nl=1;st.xk=-1;st.tb=st.bp;st.theo=true;st.u=C.us(571)+st.bp;st.up=C.us(571)') // tua tới sát Đám Hát
    console.log('tới Đám Hát', await g.khi('L.CH[6].st.pha===5&&!x.man', 60)); await g.toc(1); await g.cho(1); await g.chup(T + '0')
    const d = async (s, d) => { const p = await g.js(`const p=L.AT(${s},${d});return[p.x,p.z]`); const r = await g.toi(p[0], p[1], .7, 12); const v = await g.js('const v=k.vt();return[+v.s.toFixed(1),+v.d.toFixed(1),k.khoa,!!k.may]'); console.log('đi tới', s, d, JSON.stringify(r), JSON.stringify(v)) }
    await d(478, .3); await g.chup(T + '1'); await d(477, -5.2); await g.chup(T + '2'); await d(495, 1); await g.chup(T + '3'); console.log(JSON.stringify(await g.xem())); await g.nk()
    await g.bam('#lui'); await g.cho(2.5); console.log('quay lại', await g.js(st + 'return[st.pha,k.khoa]')); await g.cho(10); await g.chup(T + '4')
    await g.toc(4); await g.bam('#viec'); console.log('về gần Đền Tây', await g.khi('L.CH[6].st.pha===6&&!x.man', 10)); await g.cho(2); await g.chup(T + '5')
  } else await g.toc(5)
  const r = await g.tuChoi({ han: 900, chup: 1, ten: T, nhip: 1, viec: async x => { if (/Tới Đền Tây/.test(x.viec)) { await g.cho(kieu === 'het' ? 4 : 1); return kieu !== 'het' } return true }, hai: async x => { const b = await g.js(st + 'const r=L.CH[6].rg[0];return st.nx-r.lech'); if (Math.abs(b) > .15) await g.bam(b < 0 ? '#ht' : '#hp', 150); else await g.cho(.1) } })
  console.log('KẾT QUẢ', JSON.stringify(r)); await g.chup(T + 'cuoi')
}
