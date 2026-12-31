// Bóng pháo hoa dưới nước: ban đêm đứng bờ ao Đám Hát, bờ ngòi, hồ Đền Đông, ao vuông; bắn mấy quả rồi chụp lúc nở
export default async g => {
  await g.js('q("dao").click()'); await g.cho(1); await g.bam('#ngay'); await g.cho(2)
  for (const [t, e, h, xa] of [['ao', 'L.den1(440,4.4,-90)', -90, 80], ['ngoi', 'L.den1(600,4.6,-90)', -90, 50], ['ho', 'L.den1(1500,0,0)', 'h', 60], ['vuong', 'L.den1(4060,0,90)', 'v', 80]]) {
    await g.js(e); await g.cho(1); if (h === 'v') { const q = await g.diDuong(-292, 398, 1.2, 200); console.log(JSON.stringify(q)) }
    if (h === 'h') { const Q = await g.js('const p=V(16,0,3).applyMatrix4(window.MDEN);return[p.x,p.z]'); console.log(JSON.stringify(await g.diDuong(Q[0], Q[1], 1, 200))) }
    if (typeof h === 'number') await g.js(`L.nhin(${h}*Math.PI/180,-.1)`); else { const M = h === 'v' ? 'V(-243,0,404)' : 'V(-4,0,0).applyMatrix4(window.MDEN)'; await g.js(`const v=k.vt(),p=k.cam.position,m=${M},w=Math.atan2(p.x-m.x,p.z-m.z);L.nhin(v.yaw+w-v.huong,-.1)`) }; await g.cho(.3)
    for (let i = 0; i < 3; i++) await g.js(`const v=k.vt(),p=k.cam.position,w=v.huong+(${i}-1)*.25;L.D30.banLen(V(p.x-Math.sin(w)*${xa},0,p.z-Math.cos(w)*${xa}),${22 + i * 6},1.3)`)
    for (let j = 0; j < 4; j++) { await g.cho(.7); await g.chup('ph_' + t + j) } }
}
