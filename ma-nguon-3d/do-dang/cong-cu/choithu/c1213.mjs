// Phở Đăng (12), Tạp hóa Trang Đương (13): chơi hết rồi rời quán về đi dạo, bước thử mấy bước. c1213.mjs <12|13> <góc>
export default async g => {
  const ch = +g.ts[0], goc = g.ts[1] || '1'; await g.js('q("dao").click()'); await g.cho(1.5); await g.js('L.den1(' + (ch === 12 ? 1660.5 : 1644) + ',0,-88)'); await g.cho(1); if (goc === '3') await g.p.keyboard.press('v'); await g.cho(.6); await g.chup('c' + ch + '_dao'); console.log('nút khi đi dạo:', JSON.stringify(await g.xem()))
  await g.js('L.mo(' + ch + ')'); await g.cho(1.5); await g.toc(2)
  let n = 0, a = 0, mon = 0
  const r = await g.tuChoi({ han: 500, chup: 1, ten: 'c' + ch + '_', nghi: 90, hai: async x => { a++; await g.bam(a % 3 === 0 ? '#ht' : '#hp'); await g.cho(1) },
    dung: async x => await g.js('return !document.body.classList.contains("choi")||!L.KB.cur||L.KB.cur!==L.CH[' + ch + ']'),
    chon: d => { console.log('   chọn:', d.join(' | ')); if (ch === 12) return d.length > 2 ? 1 : 0; if (/Mua quà/.test(d[0])) { const i = [0, 1, 2, 0, 0, 0, 3][n++]; return i ?? 3 } if (d.length > 2) return mon++ % d.length; return /túi/.test(d[1]) ? mon % 2 : 0 } })
  console.log('KẾT QUẢ', ch, JSON.stringify(r)); await g.toc(1); await g.cho(2); await g.chup('c' + ch + '_xong')
  const p = await g.js('const S=L.DTD.S;return[S.x,S.z,k.khoa,k.may?1:0]'); await g.p.keyboard.down('ArrowUp'); await g.cho(2); await g.p.keyboard.up('ArrowUp'); const q = await g.js('const S=L.DTD.S;return[S.x,S.z]'); console.log('bước tiếp', JSON.stringify(p), JSON.stringify(q)); await g.chup('c' + ch + '_buoc')
}
