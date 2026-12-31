// Quán Phố Mới lúc đi dạo: quan.mjs <góc 1|3> <ngày|toi> [vừa vào sâm lốc: sam]
// gọi nước, uống, rủ bạn, đánh hết một ván sâm lốc, đổi góc nhìn trong lúc ngồi, đứng dậy, đi tiếp
export const bamChu = async (g, goc, re) => {
  const co = await g.p.evaluate(([s, r]) => { document.querySelectorAll('[data-bam]').forEach(e => delete e.dataset.bam); const b = [...document.querySelectorAll(s)].find(e => new RegExp(r).test(e.textContent) && e.offsetWidth && !e.disabled); if (!b) return 0; b.dataset.bam = 1; b.scrollIntoView({ block: 'nearest' }); return 1 }, [goc, re])
  if (!co) { console.log('  ?? không thấy nút', goc, re); return false }
  return g.bam('[data-bam]')
}
// đánh một ván sâm lốc bằng nút Gợi ý, Đánh, Bỏ lượt; trả về kết quả
export const danhVan = async (g, ten = 'sl') => {
  let n = 0, luot = 0
  for (let i = 0; i < 900; i++) {
    const s = await g.p.evaluate(() => { const q = s => document.querySelector('#slb ' + s), v = q('.kq').classList.contains('co'); return { kq: v ? q('.kq h3').textContent + ' | ' + q('.kq ol').textContent : '', sam: q('.sm').classList.contains('co'), ph: q('.ph').classList.contains('co2') && q('.dn').offsetWidth > 0, nhac: q('.nhac').textContent } })
    if (s.kq) { await g.cho(.6); await g.chup(ten + '_kq'); return { kq: s.kq, luot } }
    if (s.sam) { if (!n++) await g.chup(ten + '_sam'); await bamChu(g, '#slb .sm button', 'Không báo'); await g.cho(.5); continue }
    const minh = await g.js('const s=(L.CH[10].sam&&L.CH[10].sam.dang?L.CH[10].sam:null);return document.querySelector("#slb .tg").classList.contains("co")&&!document.querySelector("#slb .sm").classList.contains("co")')
    if (minh && s.ph) {
      luot++; if (luot < 3) await g.chup(ten + '_l' + luot)
      if (/Không có bài chặn/.test(s.nhac)) await bamChu(g, '#slb .bl', 'Bỏ')
      else { await bamChu(g, '#slb .goi', 'Gợi'); await g.cho(.2); await bamChu(g, '#slb .dn', 'Đánh') }
      await g.cho(.6); continue
    }
    await g.cho(.3)
  }
  return { treo: 1, luot }
}
export default async g => {
  const [goc = '1', luc = 'ngay', sam] = g.ts, T = 'q' + goc + luc[0] + (sam ? 's' : '') + '_', an = () => g.js('return[L.NV.v&&L.NV.v.nhom?L.NV.v.nhom.visible:null,L.GN.goc,L.GN.dangGoc,k.khoa]')
  await g.js('q("dao").click()'); await g.cho(1.5); if (luc === 'toi') { await g.bam('#ngay'); await g.cho(2) }
  await g.js(`L.den1(L.P4.SQ-9,1,0)`); await g.cho(1); if (goc === '3') { await g.p.keyboard.press('v'); await g.cho(1) }
  await g.chup(T + '0')
  console.log(await g.js('return Object.keys(L.NV.v||{}).join()')); const V = await g.js('const p=L.AT(L.P4.SQ-1,4.5);return[p.x,p.z]'); console.log('đi vào', JSON.stringify(await g.diDuong(V[0], V[1], .8)), JSON.stringify(await g.xem()), await an()); await g.chup(T + '1')
  if (sam) { // lên cầu thang tới cạnh bàn
    const P = await g.js('return[[2,-1],[-2,-.9],[-10,-.9],[-10,-5.7],[-8.6,-6.7],[-3.4,-6.7],[-1.9,-6.1],[-1.75,-4.8],[-9.6,-4.76],[-10.35,-4.6],[-10.35,-1.6],[-9.4,-.1],[-7.2,.35]].map(([x,z])=>{const p=L.AT(L.P4.SQ+z,L.P4.DQ-x);return[p.x,p.z]})')
    for (const p of P) { const r = await g.toi(p[0], p[1], .5, 12); if (!r.toi) console.log('  đường lên', JSON.stringify(p), JSON.stringify(r)) } await g.chup(T + 'len')
  }
  await g.khi('x.viec', 3); console.log('nút việc', (await g.xem()).viec); await g.bam('#viec'); await g.khi('q("gnb")&&document.getElementById("gnb").classList.contains("co")||document.getElementById("slb")&&document.getElementById("slb").classList.contains("co")', 25); await g.cho(1); await g.chup(T + '2'); console.log('ngồi', await an())
  if (!sam) {
    await bamChu(g, '#gnb button', 'Gọi nước'); await g.cho(.5); await g.chup(T + '3'); await bamChu(g, '#pmm .ds button', '.'); await bamChu(g, '#pmm .ds button', 'Hướng dương'); await bamChu(g, '#pmm button', 'Gọi'); await g.toc(3)
    console.log('nước ra', await g.khi('document.getElementById("gnb").classList.contains("co")', 40)); await g.toc(1); await g.chup(T + '4')
    await bamChu(g, '#gnb button', 'Uống nước'); await g.cho(1.2); await g.chup(T + '5'); await g.khi('document.getElementById("gnb").classList.contains("co")', 15)
    await g.p.keyboard.press('v'); await g.cho(1); console.log('V khi ngồi', await an()); await g.chup(T + '6'); await g.p.keyboard.press('v'); await g.cho(.5); console.log('V lần nữa', await an())
    if (luc === 'ngay') { await bamChu(g, '#gnb button', 'Rủ bạn'); await g.cho(5); await g.khi('document.getElementById("gnb").classList.contains("co")', 20); await g.chup(T + '7') }
    await bamChu(g, '#gnb button', 'Trò chuyện'); await g.khi('x.chon', 5); await g.bam('#chon div button:nth-child(1)'); await g.cho(1.5); await g.chup(T + '8')
    for (let i = 0; i < 25 && !(await g.js('return document.getElementById("gnb").classList.contains("co")')); i++) { const x = await g.xem(); if (x.chon) await g.bam('#chon div button:nth-child(1)'); else await g.cham(420, 120); await g.cho(1) }
    await bamChu(g, '#gnb button', 'Sâm lốc'); await g.cho(2)
  }
  await g.toc(3); const r = await danhVan(g, T); console.log('ván', JSON.stringify(r)); await g.toc(1)
  await bamChu(g, '#slb .kq button', 'Ván nữa'); await g.cho(4); await g.chup(T + '9'); await bamChu(g, '#slb .ra', 'Đứng'); await g.cho(1.5); console.log('rời ván', await an()); await g.chup(T + 'a')
  await bamChu(g, '#gnb button', 'Đứng dậy'); await g.cho(2.5); console.log('đứng dậy', await an(), JSON.stringify(await g.xem())); await g.chup(T + 'b')
  const s0 = await g.js('return k.vt()'); const Q = await g.js('const p=L.AT(L.P4.SQ+14,0);return[p.x,p.z]'); console.log('đi tiếp', JSON.stringify(await g.diDuong(Q[0], Q[1], .8))); await g.chup(T + 'c')
}
