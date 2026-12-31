// Kiểm vật lý, luật và máy đánh bi-a: node kiem_bida.mjs
import { build } from 'esbuild'
import { mkdtempSync, writeFileSync } from 'fs'
import { tmpdir } from 'os'
const r = await build({ stdin: { contents: "export*from'./bida_vl.js';export*from'./bida_luat.js';export*as May from'./bida_may.js'", resolveDir: import.meta.dirname }, bundle: true, format: 'esm', write: false })
const tep = mkdtempSync(tmpdir() + '/bida-') + '/a.mjs'; writeFileSync(tep, r.outputFiles[0].text)
const m = await import(tep)
let ok = 0, sai = 0; const kiem = (t, d, them = '') => { d ? ok++ : sai++; if (!d || them) console.log(d ? 'đạt ' : 'SAI ', t, them) }
let hat = 7; const rnd = () => (hat = hat * 16807 % 2147483647) / 2147483647
const trong = () => { const b = m.taoBan(); for (const q of b.bi) q.roi = true; return b }, de = (b, so, x, z) => { const q = b.bi[so]; q.roi = false; q.x = x; q.z = z; return q }
{ // va thẳng: động lượng giữ, bi cái gần đứng lại
  const b = trong(), c = de(b, 0, -.5, 0), q = de(b, 3, 0, 0); let truoc, sau; m.danh(b, 1, 0, 2)
  while (b.dau < 0) { truoc = c.vx; m.buoc(b) } sau = c.vx + q.vx
  kiem('giữ động lượng', Math.abs(truoc - sau) < .01, `${truoc.toFixed(3)} ${sau.toFixed(3)}`); kiem('bi cái truyền hết lực', c.vx < .1 * truoc)
}
{ // va xiên: hai bi tách nhau gần 90 độ
  const b = trong(), c = de(b, 0, -.3, .0286), q = de(b, 3, 0, 0); m.danh(b, 1, 0, 2, 0, 0); while (b.dau < 0) m.buoc(b)
  const g = Math.acos((c.vx * q.vx + c.vz * q.vz) / Math.hypot(c.vx, c.vz) / Math.hypot(q.vx, q.vz)) * 57.3; kiem('góc tách', g > 80 && g < 95, g.toFixed(1))
}
{ // băng: góc ra gần góc vào; xoáy ngang làm lệch
  const di = xn => { const b = trong(), c = de(b, 0, -.5, 0); m.danh(b, 1, 1, 2, xn); let n = 0; b.nghe = t => { if (t === 'bang') n++ }; while (!n) m.buoc(b); for (let i = 0; i < 60; i++) m.buoc(b); return Math.atan2(-c.vz, c.vx) * 57.3 }
  const a = di(0), p = di(1), q = di(-1); kiem('băng', a > 25 && a < 55 && Math.abs(p - q) > 6, [a, p, q].map(x => x.toFixed(1)).join(' '))
}
{ // cu-lê, a-la-sít
  const di = xd => { const b = trong(), c = de(b, 0, -.4, 0); de(b, 3, 0, 0); m.danh(b, 1, 0, 2.4, 0, xd); m.chayHet(b); return c.x }
  const k = di(-1), g = di(0), t = di(1); kiem('kéo lùi, đẩy theo', k < g - .1 && t > g + .1, [k, g, t].map(x => x.toFixed(2)).join(' '))
}
{ // lăn thẳng vào từng lỗ với ba lực
  let n = 0; for (let i = 0; i < 6; i++) for (const v of [1, 2.2, 4]) { const b = trong(), l = m.LO[i]; de(b, 0, l.x - l.nx * .5, l.z - l.nz * .4); m.danh(b, l.nx * .5, l.nz * .4, v); m.chayHet(b); if (b.bi[0].roi && b.bi[0].lo === i) n++ } kiem('vào sáu lỗ', n === 18, n + '/18')
}
{ // ba trăm cú mạnh: không văng, không lồng nhau, dừng hẳn, năng lượng không tăng
  let lau = 0, tang = 0, xa = 0, long = 0, chua = 0
  for (let k = 0; k < 300; k++) {
    const b = m.xep(m.taoBan(), rnd), g = rnd() * 6.283; m.danh(b, k % 3 ? 1 : Math.cos(g), k % 3 ? (rnd() - .5) * .1 : Math.sin(g), 3 + rnd() * 5, rnd() * 2 - 1, rnd() * 2 - 1)
    let e = m.nangLuong(b), i = 0
    while (!m.yen(b) && b.t < 40) { m.buoc(b); if (++i % 20 === 0) { const e2 = m.nangLuong(b); if (e2 > e + 1e-3) tang++; e = e2; for (const q of b.bi) if (!q.roi && (!isFinite(q.x) || Math.abs(q.x) > 1.36 || Math.abs(q.z) > .73)) xa++ } }
    if (!m.yen(b)) chua++; lau = Math.max(lau, b.t); for (const p of b.bi) for (const q of b.bi) if (p.so < q.so && !p.roi && !q.roi && Math.hypot(p.x - q.x, p.z - q.z) < 2 * m.BK - .0015) long++
  }
  kiem('300 cú mạnh', !tang && !xa && !long && !chua, `tăng ${tang} văng ${xa} lồng ${long} chưa dừng ${chua} lâu nhất ${lau.toFixed(1)} s`)
}
{ // đường ngắm khớp với bi chạy thật
  let n = 0, N = 0; const ra = {}; for (let k = 0; k < 200; k++) { const b = trong(); de(b, 0, rnd() * 2 - 1, rnd() - .5); for (let s = 1; s < 8; s++) { const x = rnd() * 2.2 - 1.1, z = rnd() * 1.1 - .55; if (m.datDuoc(b, x, z) && Math.hypot(x - b.bi[0].x, z - b.bi[0].z) > .06) de(b, s, x, z) } const g = rnd() * 6.283; m.duDoan(b, Math.cos(g), Math.sin(g), ra); if (ra.bi < 0) continue; N++; m.danh(b, Math.cos(g), Math.sin(g), 3); while (b.dau < 0 && b.t < 3) m.buoc(b); if (b.dau === ra.bi) n++ } kiem('đường ngắm', n >= N - 1, `${n}/${N}`)
}
{ // luật
  const cu = (v, b, dau, roi) => { m.truocCu(v, b); b.dau = dau; b.roi = roi; for (const s of roi) b.bi[s].roi = true; return m.xetCu(v, b) }
  let b = m.xep(m.taoBan(), rnd), v = m.vanMoi(), k = cu(v, b, 1, [8]); kiem('khai cuộc rơi bi 8 thì đặt lại', k.dat8 && !v.xong && v.luot === 1); m.datLai(b, 8, .635)
  k = cu(v, b, 3, [3, 12]); kiem('ăn bi đầu thì nhận nhóm', v.nhom[1] === 'tron' && v.nhom[0] === 'soc' && k.tiep && v.luot === 1)
  k = cu(v, b, 11, []); kiem('chạm sai nhóm', k.loi && v.tay && v.luot === 0)
  k = cu(v, b, 9, [0, 9]); kiem('rơi bi cái mất lượt', k.loi && v.luot === 1 && v.tay); m.datLai(b, 0, -.6); kiem('đặt lại bi cái', !b.bi[0].roi && m.datDuoc(b, b.bi[0].x, 0))
  k = cu(v, b, 1, [1, 2, 4, 5, 6, 7]); kiem('hết nhóm thì tới bi 8', m.hopLe(v, b, 8) && !m.hopLe(v, b, 10) && v.luot === 1)
  k = cu(v, b, 8, [8]); kiem('ăn bi 8 đúng lúc là thắng', v.xong && v.thang === 1)
  b = m.xep(m.taoBan(), rnd); v = m.vanMoi(); cu(v, b, 1, []); cu(v, b, 1, [1]); k = cu(v, b, 2, [8]); kiem('ăn bi 8 sớm là thua', v.xong && v.thang === 0)
  b = m.xep(m.taoBan(), rnd); v = m.vanMoi(); k = cu(v, b, -1, []); kiem('không chạm bi', k.loi && v.luot === 1)
}
{ // máy tự đấu
  const thang = [0, 0]; let cu = 0, dai = 0, loi = 0, ms = 0
  for (let g = 0; g < 30; g++) {
    const b = m.xep(m.taoBan(), rnd), v = m.vanMoi(g % 2)
    while (!v.xong && v.cu < 200) {
      const it = m.May.chon(v, b, v.luot ? .55 : .9, rnd); let s; for (;;) { const t0 = performance.now(); s = it.next(); ms = Math.max(ms, performance.now() - t0); if (s.done) break } const c = s.value
      m.truocCu(v, b); m.danh(b, c.dx, c.dz, c.v, c.xn, c.xd); m.chayHet(b, 1 / 400); const k = m.xetCu(v, b); if (k.loi) loi++
      if (k.dat8) m.datLai(b, 8, .635); if (b.bi[0].roi) m.datLai(b, 0, -.635)
    }
    cu += v.cu; dai = Math.max(dai, v.cu); if (v.xong) thang[v.thang]++
  }
  kiem('30 ván máy đấu máy', thang[0] + thang[1] === 30, `thắng ${thang}, trung bình ${(cu / 30).toFixed(0)} cú, dài nhất ${dai}, lỗi ${loi}, một bước nghĩ lâu nhất ${ms.toFixed(1)} ms`)
}
console.log(`${ok} đạt, ${sai} sai`); process.exit(sai ? 1 : 0)
