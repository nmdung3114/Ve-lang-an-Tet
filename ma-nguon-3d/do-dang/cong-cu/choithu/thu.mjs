export default async g => {
  await g.mo(5); await g.toc(6); await g.khi('x.viec==="Nhận đuốc"', 20); await g.bam('#viec'); await g.bam('#qua'); await g.khi('/thắp nén hương/.test(x.loi)', 90)
  await g.toc(1); const h = await g.js('const p=V(-5.8,0,0).applyMatrix4(window.MDEN);return[p.x,p.z]')
  console.log(JSON.stringify(await g.toi(h[0], h[1], .5)))
  for (let i = 0; i < 4; i++) { await g.cho(.7); console.log(await g.js(`const c=k.cam.position,m=window.MDEN.clone().invert(),p=c.clone().applyMatrix4(m),s=D.st;return JSON.stringify([p.toArray().map(v=>+v.toFixed(2)),s.pha,s.huong,(s.t-s.t0).toFixed(1),q('viec').className,q('viec').textContent,L.DTD.S.x,L.DTD.S.z,c.x,c.z])`)) }
}
