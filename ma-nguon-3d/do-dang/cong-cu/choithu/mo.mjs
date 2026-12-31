// Đoạn máy quay mở chương: mo.mjs <chương...>; mỗi cảnh chụp hai lần (30% và 90%), báo máy quay nằm trong ô tường và số tam giác vật ngay sát mắt. Rồi bấm Bắt đầu
export const truyVan = 'co&dt&md'
export default async g => {
  for (const ch of g.ts) {
    await g.mo(ch); await g.khi('window.PHIM&&document.querySelector(".diem h3")&&document.body.classList.contains("dangmo")', 10)
    const C = await g.js('return window.PHIM.canh.map(c=>[c.ten,c.giay])')
    for (let i = 0; i < C.length; i++) {
      await g.khi(`document.querySelector(".tren span").children[${i}].classList.contains("co")${i + 1 < C.length ? `&&!document.querySelector(".tren span").children[${i + 1}].classList.contains("co")` : ''}`, 15)
      await g.cho(C[i][1] * .32); await g.chup(`m${String(ch).padStart(2, '0')}_${i}a`)
      const t = await g.js('const p=k.cam.position;return{o:L.DTD.o(p.x,p.z),y:+p.y.toFixed(2)}')
      await g.cho(C[i][1] * .5); await g.chup(`m${String(ch).padStart(2, '0')}_${i}b`); console.log(ch, i, C[i][0], JSON.stringify(t), t.o & 4 && t.y < 3 ? '** trong tường' : '')
    }
    await g.khi('document.querySelector(".the")&&document.querySelector(".nut .chinh")&&document.querySelector(".nut .chinh").offsetWidth', 8); await g.cho(.6); await g.chup(`m${String(ch).padStart(2, '0')}_the`)
    await g.bam('.nut .chinh'); await g.cho(2); console.log(ch, 'vào chơi', JSON.stringify(await g.xem()))
  }
}
