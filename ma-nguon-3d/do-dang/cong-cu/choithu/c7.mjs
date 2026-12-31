// Chương 7: chơi các trò trong hội. c7.mjs <danh sách trò cách nhau dấu phẩy> <thang|thua> [góc] [tua]
// trò: dua cau du hat lon nieu vit co ga bc ; thêm "tan" để tan hội tới màn kết (cần chơi đủ ba trò)
import { bamChu } from './quan.mjs'
const TEN = { dua: 'Đua thuyền', cau: 'Đi cầu kiều', du: 'Đu tre', hat: 'Hát trống quân', lon: 'Bắt lợn', nieu: 'Đập niêu', vit: 'Bắt vịt', co: 'Cờ đèn trên ao', ga: 'Đá gà', bc: 'Bầu cua' }, SO = { dua: 0, cau: 1, du: 2, hat: 3, lon: 4, nieu: 5, vit: 6, co: 7, ga: 8, bc: 9 }
export default async g => {
  const [ds, kieu = 'thang', goc = '1', tua = '2'] = g.ts, tot = kieu === 'thang'
  if (goc === '3') await g.js('L.GN.dat(3)')
  await g.mo(7); await g.cho(2); await g.chup('c7_mo'); await g.bam('#viec'); await g.khi('L.CH[7].trong.pha==="san"&&!x.man', 20); await g.cho(1); await g.chup('c7_san')
  const c = await g.cdp(); let giu = ''
  const nha = async () => { if (giu) { giu = ''; await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }) } }
  const giuNut = async s => { if (giu === s) return; await nha(); const r = await g.p.evaluate(s => { const b = document.querySelector(s).getBoundingClientRect(), x = b.left + b.width / 2, y = b.top + b.height / 2, t = document.elementFromPoint(x, y); return [x, y, t && t.closest(s) ? '' : t && (t.id || t.tagName)] }, s); if (r[2]) console.log('  ** nút', s, 'bị che bởi', r[2]); await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: r[0], y: r[1] }] }); giu = s }
  const xem = () => g.js('const h=i=>q(i).style.boxShadow.includes("6px 8px")||q(i).style.boxShadow.includes("26px"),x=N.xem(),t=L.CH[7].trong;return{ht:x.hai&&h("ht"),hp:x.hai&&h("hp"),vg:x.viec&&h("viec"),...x,pha:t.pha,choi:[...t.choi].join()}')
  const vaoTro = async ten => {
    for (let i = 0; i < 12; i++) {
      const x = await xem(); if (x.man) { await g.cho(.4); continue }
      if (x.chon) { const m = x.chon.split(' | '); const j = m.findIndex(a => a === TEN[ten]), v = m.findIndex(a => a === (['dua', 'hat', 'co', 'bc'].includes(ten) ? (x.pha === 'ao' ? 'Về Đám Hát' : '') : x.pha === 'san' ? 'Ra ao vuông' : '')), k = m.findIndex(a => a === 'Trò khác'), l = m.findIndex(a => a === 'Chơi tiếp'), z = [j, v, k, l].find(a => a >= 0); await g.bam(`#chon div button:nth-child(${(z ?? 0) + 1})`); if (j >= 0) { await g.cho(1.5); return true } await g.cho(1.2); continue }
      if (x.viec === 'Chọn trò chơi') { await g.bam('#viec'); await g.cho(.5); continue }
      if (x.viec) { await g.js(`L.CH[7].den&&0`); const s = await g.js('const v=k.vt();return[v.s,v.d]'); console.log('  đang có nút', x.viec, JSON.stringify(s)); await g.vuot(200, 290, 200, 200); await g.cho(1) } else await g.cho(.5)
    } return false }
  let TK = null
  const co = async () => { // cờ đèn: chọn "Thế cờ", đi theo nước chiếu hết của máy tính; thua: cả ván, đi nước dở rồi lên bờ
    await g.khi('x.chon', 12); await bamChu(g, '#chon button', tot ? 'Thế cờ' : 'Cả ván'); await g.cho(.7); if (tot) { await g.bam('#chon div button:nth-child(1)') } await g.cho(4); await g.chup('c7_co_ban'); let n = 0
    for (let i = 0; i < 160; i++) {
      const m = await g.js(`const t=L.CH[7].trong.H.co.trong,P=t.P;if(!P)return'het';if(P.pha!=='toi'||P.chay)return{pha:P.pha};const a=t.LU.chieuHet(P.b,1,2)[0]||t.LU.nghi(P.b,1,2).m,s=o=>{const p=t.cho(o).applyMatrix4(t.M);p.y+=.35;p.project(k.cam);return[(p.x+1)/2*innerWidth,(1-p.y)/2*innerHeight]};return{m:a,a:s(a[0]),b:s(a[1]),pha:'toi'}`)
      if (m === 'het') return; const x = await xem()
      if (x.chon) { await g.chup('c7_co_het'); console.log('  hết ván:', x.chon, 'sau', n, 'nước'); await bamChu(g, '#chon button', 'Lên bờ'); return }
      if (m.pha === 'toi') { if (n >= (tot ? 8 : 6)) { await g.bam('#viec'); await g.cho(.6); const y = await xem(); console.log('  tuỳ chọn:', y.chon); await bamChu(g, '#chon button', 'Lên bờ|Về'); return } n++; await g.cham(...m.a); await g.cho(.3); if (n === 1) await g.chup('c7_co_chon'); await g.cham(...m.b); await g.cho(.5); const s = await g.js('return L.CH[7].trong.H.co.trong.P?.pha'); if (s === 'toi') console.log('  ?? chạm ô không đi được', JSON.stringify(m)) }
      await g.cho(.6)
    } }
  const bc = async () => { for (let v = 0; v < 3; v++) { await g.khi('x.viec==="Xem mở bát"||x.viec==="Mở bát"', 15); await g.cho(.5); if (!v) await g.chup('c7_bc'); for (const [x, y] of [[330, 250], [422, 250], [510, 250], [340, 200], [430, 200]].slice(0, tot ? 5 : 1)) await g.cham(x, y); console.log('  bầu cua:', JSON.stringify(await g.js('const P=L.CH[7].trong.H.bc.dang;return[P.pha,P.dat.length]')), (await xem()).loi); if (!v) await g.chup('c7_bc2'); await g.bam('#viec'); await g.khi('x.viec==="Ván nữa"', 15); console.log('  ', (await xem()).loi); if (!v) await g.chup('c7_bc3'); if (v < 2) await g.bam('#viec'); await g.cho(1) } await g.bam('#lui'); await g.cho(1.5) }
  for (const ten of ds.split(',')) {
    if (ten === 'tan') { await g.toc(1); for (let i = 0; i < 12; i++) { const x = await xem(); if (x.ket) break; if (/Tan hội/.test(x.chon)) await bamChu(g, '#chon button', 'Tan hội'); else if (x.viec === 'Chọn trò chơi') await g.bam('#viec'); await g.cho(1.5) } await g.chup('c7_tan'); console.log('tan hội', (await xem()).ket); continue }
    await g.toc(1); const v = await vaoTro(ten); if (!v) { console.log('KHÔNG VÀO ĐƯỢC', ten, JSON.stringify(await xem())); await g.chup('c7_hong_' + ten); continue }
    await g.khi('!x.man', 5); await g.cho(3); await g.nk(false); await g.chup(`c7_${ten}_${kieu}_0`)
    if (ten === 'co') await co(); else if (ten === 'bc') await bc(); else {
      await g.toc(+tua); let n = 0, cuoi = 0, dich = 0, sai = 0, tk = await g.js('return N.t'); const t0 = tk
      for (;;) {
        const x = await xem(), t = await g.js('return N.t'); if (t - t0 > 170) { console.log('  hết giờ', JSON.stringify(x)); await nha(); break }
        if (n === 25 || n === 80) await g.chup(`c7_${ten}_${kieu}_${n}`); n++
        if (x.chon) { await nha(); if (ten === 'hat') { await g.cho(.6); await g.bam(`#chon div button:nth-child(${tot ? 1 : x.chon.split(' | ').length})`); await g.cho(1); continue } await g.chup(`c7_${ten}_${kieu}_x`); if (/Chọn trò khác/.test(x.chon)) { console.log('  ', x.chon); await bamChu(g, '#chon button', 'Chọn trò khác'); break } await g.bam('#chon div button:nth-child(1)'); await g.cho(1); continue }
        if (/^(Lên bờ|Chọn trò khác|Xuống đu|Thả chú|Về sân)/.test(x.viec)) { await nha(); await g.cho(.5); await g.chup(`c7_${ten}_${kieu}_x`); await g.bam('#viec'); break }
        if (/^(Leo lên|Bám dây|Cho uống)/.test(x.viec)) { await nha(); await g.bam('#viec'); await g.cho(1); continue }
        const chay = tot || sai > 5 || ['dua', 'du'].includes(ten) && t - t0 > 60 || ten === 'ga' && t - t0 > 120
        if (!chay) { // cố tình chơi dở
          if (ten === 'cau' && x.hai) { await giuNut('#ht'); cuoi ||= t; if (/ùm|ngã|rơi|Ướt/i.test(x.loi) && t - cuoi > 4 || t - cuoi > 40) { console.log('   ngã?', x.loi); await g.chup('c7_cau_nga'); sai = 9 } await g.cho(.3) }
          else if (ten === 'ga' && x.hp) { await g.bam('#hp'); await g.cho(2) } else if (/Vồ|Đập/.test(x.viec) && !x.vg) { await g.bam('#viec'); sai += 2; await g.cho(3.5) }
          else if (ten === 'dua' && x.hai) { await g.bam('#ht'); await g.cho(1.2) } else if (ten === 'du' && x.hai) { await g.bam(x.ht ? '#hp' : '#ht'); await g.cho(1) } else await g.cho(.3)
          continue }
        if (x.vg) { await nha(); await g.bam('#viec'); await g.cho(.4) }
        else if (ten === 'dua') { if ((x.ht || x.hp) && t - cuoi > .42) { cuoi = t; await g.bam(x.ht ? '#ht' : '#hp') } }
        else if (ten === 'ga') { if (x.ht) { await nha(); await g.bam('#ht') } else if (giu === '#hp') { if (t - cuoi > .75) await nha() } else if (x.hp) { cuoi = t; await giuNut('#hp') } }
        else if (x.ht) await giuNut('#ht'); else if (x.hp) await giuNut('#hp'); else await nha()
        await g.cho(.03)
      } }
    await g.toc(1); await nha(); await g.khi('!x.man', 5); await g.cho(1.6); const x = await xem(); console.log('==', ten, kieu, '-> đã chơi:', x.choi, 'pha', x.pha); await g.nk()
  }
}
