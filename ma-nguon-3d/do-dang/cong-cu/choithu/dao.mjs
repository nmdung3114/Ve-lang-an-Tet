// Đi dạo bằng chân vào từng nơi: dao.mjs [góc] <nơi...>; nơi: dentay damhat dendong chua nghiatrang du truong uyban
// Tìm đường trên lưới rồi đẩy cần đi thật; vào xong đi ra lại
export default async g => {
  const goc = g.ts[0] || '1', ds = g.ts.slice(1)
  const NOI = {
    dentay: { den: [92, 0, 0], vao: 'L.AT(101,-9)', trong: 'L.AT(101,-14)' }, damhat: { den: [470, 0, 0], vao: 'L.AT(477,-7)', trong: 'L.AT(477,-11)' }, nhahat: { den: [452, 0, 0], vao: 'V(26,0,-31.5)', trong: 'V(29.5,0,-29.3)' },
    dendong: { den: [1505, 0, 0], vao: 'V(4,0,0).applyMatrix4(window.MDEN)', trong: 'V(-9,0,0).applyMatrix4(window.MDEN)' }, chua: { den: [672, 0, 0], vao: 'V(124.24-.9852*8,0,-198.22-.1715*8)', trong: 'V(103,0,-200)' },
    nghiatrang: { den: [1301.5, 0, 0], vao: 'L.AT(1301.5,4.2)', trong: 'L.AT(1309,48)' }, du: { den: [4040, 0, 0], vao: 'V(-243.5,0,404)', trong: 'V(-250,0,412)' }, pho: { den: [3340, 0, 0], vao: 'L.AT(L.P4.SQ-1,5)', trong: 'V(549.88-.3506*4,0,-64.84+.9365*4)' } }
  await g.js('q("dao").click()'); await g.cho(1.5); if (goc === '3') { await g.p.keyboard.press('v'); await g.cho(.5) } await g.toc(3)
  for (const n of ds) { const N = NOI[n]; if (!N) { console.log('?', n); continue }
    await g.js(`L.den1(${N.den.join()})`); await g.cho(1.2); const p0 = await g.js('const S=L.DTD.S;return[S.x,S.z]')
    for (const b of ['vao', 'trong']) { const P = await g.js('const p=' + N[b] + ';return[p.x,p.z]'); const r = await g.diDuong(P[0], P[1], .8, 420); console.log(n, b, r.toi ? 'TỚI' : 'KHÔNG', JSON.stringify(r)); if (r.toi || b === 'trong') { await g.js(`const p=k.cam.position;0`); await g.cho(.3); await g.chup('d_' + n + '_' + b) } }
    const r = await g.diDuong(p0[0], p0[1], 1, 420); console.log(n, 'ra lại', r.toi ? 'TỚI' : 'KHÔNG', JSON.stringify(r)); const x = await g.xem(); if (x.viec) console.log('   nút', x.viec) }
}
