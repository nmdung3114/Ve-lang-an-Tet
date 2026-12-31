// Sân bóng (14): sút phạt đền (5 sút, 5 bắt), văn nghệ hai tiết mục, đá giao hữu tới hết giờ, Quay lại, về đi dạo. c14.mjs <den,dien,tran>
import { bamChu } from './quan.mjs'
export default async g => {
  const ds = (g.ts[0] || 'den,dien,tran').split(','), X = () => g.js('const x=L.CH[14].xem();return{che:x.che,con:x.con,ti:x.ti,den:x.den}')
  await g.js('q("dao").click()'); await g.cho(1); await g.js('L.den1(1384,3,-90)'); await g.cho(1); await g.js('L.mo(14)'); await g.khi('x.chon', 15); await g.cho(1); await g.chup('c14_sanh')
  const c = await g.cdp()
  for (const v of ds) {
    await g.toc(2); await g.khi('x.chon', 15); console.log('sảnh:', (await g.xem()).chon)
    if (v === 'den') {
      await bamChu(g, '#chon button', 'phạt đền'); await g.cho(2); let cu = ''; const T = await g.js('return N.t')
      for (;;) { const x = await X(), d = x.den, ky = d.vai + '.' + d.i + d.buoc; if (x.che !== 'den' || (await g.xem()).ket || await g.js('return N.t') - T > 200) break
        if (d.buoc === 'ngam' && !d.vai && ky !== cu) { cu = ky; await g.cho(.4); await g.vuot(300, 200, 300 + [160, -160, 200, -90, 60][d.i], 170, 6); await g.chup('c14_sut' + d.i); await g.bam('#sbs', 620); await g.cho(1); if (d.i < 2) await g.chup('c14_sutb' + d.i) }
        else if (d.vai && d.buoc === 'bay' && d.sut && d.sut.pv !== undefined && ky !== cu) { cu = ky; if (d.i !== 3) await g.vuot(420, 250, 420 + (d.sut.pv - d.gv) / .0135, 250 - (d.sut.py - d.gy) / .0115, 4); if (d.i < 2) await g.chup('c14_bat' + d.i) }
        else await g.cho(.05) }
      await g.toc(1); await g.cho(1.5); console.log('phạt đền:', (await g.xem()).ket, JSON.stringify((await X()).den?.kq)); await g.chup('c14_den_kq'); await bamChu(g, '#ketc button', 'Trò khác')
    } else if (v === 'dien') {
      for (const t of ['Múa quạt', 'Trống']) { await g.khi('x.chon.includes("văn nghệ")', 15); await g.cho(1); await bamChu(g, '#chon button', 'văn nghệ'); await g.khi('x.chon.includes("Múa quạt")', 5); await g.cho(.5); await bamChu(g, '#chon button', t); await g.cho(6); await g.chup('c14_dien_' + t.slice(0, 2)); await g.toc(5); const T = await g.js('return N.t'); while (!(await g.xem()).ket && await g.js('return N.t') - T < 240) await g.cho(2); await g.toc(1); console.log('văn nghệ', t, (await g.xem()).ket); await g.cho(1); await g.chup('c14_dien_kq'); await bamChu(g, '#ketc button', 'Ra sân bóng') }
    } else {
      await g.khi('x.chon', 15); await bamChu(g, '#chon button', 'giao hữu'); await g.cho(2); await g.chup('c14_tran0'); await g.toc(3); const T = await g.js('return N.t'); let n = 0
      const D = await g.js('const s=L.CH[14].xem().san.tran;return Object.keys(s).join()'); console.log(D)
      while (!(await g.xem()).ket && await g.js('return N.t') - T < 420) {
        // đẩy cần về phía bóng (không có bóng) hoặc về khung thành bên phải (đang có bóng), gần thì giữ Sút
        const s = await g.js('const s=L.CH[14].xem().san.tran,p=s.P[s.cam];return p?{co:s.B.chu===s.cam,u:p.u,v:p.v,bu:s.B.u,bv:s.B.v,pha:s.pha,ti:s.ti}:null'); if (!s) { await g.cho(.3); continue }
        let dx = s.co ? 1 : s.bu - s.u, dy = s.co ? -s.v * .1 : (s.bv - s.v), l = Math.hypot(dx, dy) || 1; const x = 150, y = 280, R = 50
        await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] }); await c.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x + dx / l * R, y: y - dy / l * R }] }); await g.cho(.5); await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
        if (s.co && s.u > 12) await g.bam('#sbs', 400); else if (n % 3 === 0) await g.bam(s.co ? '#sbp' : '#sbs', 60)
        if (++n % 15 === 1 && n < 60) await g.chup('c14_tran' + n) }
      await g.toc(1); await g.cho(1); console.log('trận:', (await g.xem()).ket, JSON.stringify((await X()).ti)); await g.chup('c14_tran_kq'); await bamChu(g, '#ketc button', 'Trò khác') }
    await g.khi('x.chon', 15)
  }
  await g.cho(1); await bamChu(g, '#chon button', 'Về chỗ cũ|Chơi lại'); await g.cho(3); await g.chup('c14_ve'); console.log('về', JSON.stringify(await g.xem()), await g.js('return[document.body.className,k.khoa]'))
  const p = await g.js('const S=L.DTD.S;return[S.x,S.z]'); await g.p.keyboard.down('ArrowUp'); await g.cho(2); await g.p.keyboard.up('ArrowUp'); console.log('bước tiếp', JSON.stringify(p), JSON.stringify(await g.js('const S=L.DTD.S;return[S.x,S.z]'))); await g.chup('c14_buoc')
}
