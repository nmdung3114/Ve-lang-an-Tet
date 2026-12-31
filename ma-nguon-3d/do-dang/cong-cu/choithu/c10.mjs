// Chương 10 Phố Mới: từ đầu tới kết, qua mọi việc ở bàn. c10.mjs <việc,...> [góc] ; việc: uong vat chuyen xu hat bac anh sam cau
import fs from 'fs'
import { bamChu, danhVan } from './quan.mjs'
export default async g => {
  const viec = (g.ts[0] || 'uong,vat,chuyen,xu,hat,bac,anh,sam,cau').split(','), goc = g.ts[1] || '1'
  const t0 = fs.readFileSync(g.dir + '/c10_hat.js', 'utf8'), NOT = (0, eval)('(()=>{' + t0.slice(0, t0.indexOf('export const TONG')).replace(/export /g, '') + ';return NOT.filter(n=>n.bam).map(n=>[n.t,n.b])})()')
  if (goc === '3') await g.js('L.GN.dat(3)')
  const co = 'document.getElementById("pmb").classList.contains("co")', pmm = 'document.querySelector("#pmm")&&document.querySelector("#pmm").offsetWidth>0'
  let so = 0; const chup = t => g.chup('c10_' + t)
  await g.mo(10); await g.cho(1.5); await g.toc(2)
  // chạy tới khi thanh việc ở bàn hiện; chọn câu đầu, bấm nút việc, gọi món khi thực đơn mở
  const toiBan = async (ten, han = 200) => { const T = await g.js('return N.t'); let cu = ''
    for (;;) { const x = await g.xem(); if (await g.js('return ' + co)) return true; if (x.ket) return x.ket; if (await g.js('return N.t') - T > han) { console.log('HẾT GIỜ', ten, JSON.stringify(x)); await chup('hong_' + ten); return false }
      if (await g.js('return !!(' + pmm + ')')) { await chup(ten + '_thucdon'); await bamChu(g, '#pmm .ds button', '.'); await bamChu(g, '#pmm .ds button', 'Hướng dương'); await bamChu(g, '#pmm button', 'Gọi'); await g.cho(1); continue }
      const ky = x.viec + x.chon + x.hai; if (ky && ky !== cu && !x.man) { cu = ky; await g.cho(.5); await chup(ten + '_' + so++) }
      if (x.chon) { await g.cho(.4); await g.bam('#chon div button:nth-child(' + (ten === 'bac' ? Math.min(4, bac++) : /Thôi, uống/.test(x.chon) ? (xu++ < 3 ? 1 : 2) : /Nhường micro/.test(x.chon) ? 2 : 1) + ')'); await g.cho(.8); continue }
      if (x.hai) { if (ten === 'bac') await g.bam('#ht', 900); else await g.cho(.3); continue }
      if (x.viec && !x.man) { await g.bam('#viec'); await g.cho(.8); continue }
      await g.cho(.3) } }
  let bac = 1, xu = 0
  console.log('tới bàn', await toiBan('mo')); await g.nk(); await chup('ban')
  const TEN = { uong: 'Uống nước|Gọi', vat: 'Hướng dương|Gọi hướng|Ăn vặt', chuyen: 'Trò chuyện', xu: 'Đoán xu', hat: 'Karaoke', bac: 'Các bác', anh: 'Chụp ảnh', sam: 'Sâm lốc', cau: 'Ra cầu' }
  for (const v of viec) {
    await g.khi(co, 20); if (!await bamChu(g, '#pmb button', TEN[v])) continue
    if (v === 'hat') {
      await g.toc(1); await g.khi('x.viec==="Bắt đầu hát"', 20); await g.cho(.5); await chup('hat0'); await g.bam('#viec'); let T = await g.js('return N.t') - .06, i = 0; await g.nk(false)
      // hát trúng phần lớn, cứ nốt thứ năm thì bỏ
      while (i < NOT.length) { const t = await g.js('return N.t') - T; if (t >= NOT[i][0] - .03) { if (i % 5 !== 4) await g.bam(NOT[i][1] < 0 ? '#ht' : '#hp'); if (i === 12) await chup('hat1'); i++ } else await g.cho(.03) }
      await g.toc(2) }
    if (v === 'anh') { await g.khi('x.chon', 15); await g.bam('#chon div button:nth-child(1)'); await g.khi('document.getElementById("pma").classList.contains("co")', 15); await g.cho(1); await chup('anh'); console.log('nút ở ảnh', await g.js('return [...document.querySelectorAll("#pma button")].map(b=>b.textContent).join("|")')) ; if (await g.js('return !!document.querySelector("#pma button")')) await g.bam('#pma button'); else await g.cham(420, 100) }
    if (v === 'sam') { await g.cho(2); await g.toc(3); console.log('ván', JSON.stringify(await danhVan(g, 'c10_sam'))); await bamChu(g, '#slb .kq button', 'Đứng|Thôi|Về'); await g.cho(1); await bamChu(g, '#slb .ra', '.'); await g.toc(2) }
    const r = await toiBan(v); console.log('==', v, '->', r); await g.nk(); if (r && r !== true) { await chup('ket'); return }
  }
}
