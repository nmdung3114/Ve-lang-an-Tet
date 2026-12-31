// Mùng 1. c9.mjs <việc bắt đầu> <tua>: chơi từ việc ấy tới màn kết,
// lần lượt ô ăn quan (đánh thật, hướng ngẫu nhiên, 3 nước rồi nghỉ), ném vòng, vào ăn cỗ
export default async g => {
  const [bd = '0', tua = '6'] = g.ts
  await g.mo(9); await g.cho(1.5)
  if (+bd) await g.js(`L.CH[9].thu.chay(${bd})`)
  await g.toc(+tua); let hub = 0, nuoc = 0
  const r = await g.tuChoi({ han: 1500, chup: 1, ten: 'c9b_', nhip: .3, chon: (d) => /Ô ăn quan/.test(d[0]) ? Math.min(hub++, 2) : 0,
    viec: async x => true,
    hai: async x => g.bam(Math.random() < .5 ? '#ht' : '#hp', 200),
    dung: async x => { // tới lượt mình trong ván ô ăn quan: chạm một ô có sỏi
      const o = await g.js('const B=L.CH[9].thu.quan;if(!B||!B.B.visible||!B.b||B.b.luot!==0||B.dangRai>=0)return null;const b=B.b,i=[1,2,3,4,5].filter(i=>b.d[i]>0);if(!i.length)return null;const j=i[Math.random()*i.length|0];const m=B.B.children.find(o=>o.isMesh&&o.renderOrder===2&&o.visible);if(!m)return null;const ds=B.B.children.filter(o=>o.isMesh&&o.renderOrder===2&&o.visible),e=ds[Math.random()*ds.length|0],p=e.getWorldPosition(V(0,0,0)).project(k.cam);return[(p.x+1)/2*innerWidth,(1-p.y)/2*innerHeight]')
      if (o && !x.hai) { nuoc++; await g.cham(o[0], o[1]); await g.cho(.3) } return false } })
  console.log('KẾT QUẢ', JSON.stringify(r), 'nước đi', nuoc); await g.chup('c9b_cuoi')
}
