// Đường dài từ cuối làng ra Phố Mới: xemay.mjs <xe|bo> [s bắt đầu]; xe: giữ W, tới ngã ba tự gạt; bộ: đẩy cần theo tim đường từng chặng 12 m
export default async g => {
  const xe = g.ts[0] === 'xe', s0 = +(g.ts[1] || 6); await g.js('q("dao").click()'); await g.cho(1.5); await g.js(`L.den1(${s0},-1,0)`); await g.cho(1)
  const S = () => g.js('const v=k.vt();return[+v.s.toFixed(1),+v.d.toFixed(1)]'); console.log('tuyến', JSON.stringify(await g.js('return Object.keys(L).join()')))
  if (xe) {
    await g.bam('#xmlen'); await g.cho(2); await g.chup('x_len'); console.log('lên xe', await g.js('return document.body.className'), JSON.stringify(await S())); await g.toc(4); await g.p.keyboard.down('w'); let cu = [0, 0], im = 0, n = 0
    for (let i = 0; i < 400; i++) {
      await g.cho(1.5); const v = await S(); if (i % 12 === 0) { console.log('  ', JSON.stringify(v)); if (n < 14) await g.chup('x_' + String(n++).padStart(2, '0')) }
      if (v[0] > 3355 && v[0] < 3990) { console.log('TỚI Phố Mới', JSON.stringify(v)); break }
      if (Math.hypot(v[0] - cu[0], v[1] - cu[1]) < .3) im++; else im = 0; cu = v
      if (im > 2) { const w = v[0] < 990 ? 'd' : v[0] < 1990 ? 'a' : 'd', o = w === 'd' ? 'a' : 'd'; const c = im % 6 < 4 ? w : o; await g.p.keyboard.down(c); await g.cho(2); await g.p.keyboard.up(c); console.log('   dừng tại', JSON.stringify(v), 'gạt', c, JSON.stringify(await S())) }
      if (im > 14) { console.log('KẸT', JSON.stringify(v)); break }
    }
    await g.p.keyboard.up('w'); await g.toc(1); await g.cho(2); await g.chup('x_toi'); await g.bam('#xmlen'); await g.cho(2); console.log('xuống xe', JSON.stringify(await S()), JSON.stringify(await g.xem())); await g.chup('x_xuong'); return }
  await g.toc(6); let ket = 0
  for (const [a, b] of [[s0, 726], [1636, await g.js('const e=L.AT(3000,0);let s=1640;while(s<1985&&Math.hypot(L.AT(s,0).x-e.x,L.AT(s,0).z-e.z)>3)s++;return s')]].concat([[3002, 3362]])) for (let s = a + 6; s < b; s += 12) {
    const P = await g.js(`const p=L.AT(${s},-1.2);return[p.x,p.z]`), r = await g.toi(P[0], P[1], 1.5, 20)
    if (!r.toi) { ket++; console.log('  vướng ở', s, JSON.stringify(r)); await g.chup('b_' + s); const q = await g.diDuong(P[0], P[1], 1.5, 120); if (!q.toi) { console.log('KẸT', s, JSON.stringify(q)); return } }
    if ((s - a - 6) % 96 === 0) console.log('  qua', s, JSON.stringify(await S())) }
  await g.toc(1); await g.chup('b_toi'); console.log('ĐI BỘ TỚI', JSON.stringify(await S()), 'số lần vướng', ket)
}
