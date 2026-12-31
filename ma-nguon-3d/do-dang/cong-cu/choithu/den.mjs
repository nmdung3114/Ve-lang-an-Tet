// In bản đồ chỗ đi được quanh cửa Đền Đông: hàng là x trong khung đền, cột là z (# chặn, ~ nước, . đi được, O chỗ đóng tạm)
export default async g => { await g.mo(5); await g.cho(1); await g.bam('#viec'); await g.bam('#qua'); await g.cho(3)
 for (const s of [1, 40]) { await g.cho(s); console.log(await g.js(`const R=[];for(let x=14;x>=-14;x-=.5){let h=String(x).padStart(6)+' ';for(let z=-9;z<=9;z+=.25){const p=V(x,0,z).applyMatrix4(window.MDEN),o=L.DTD.o(p.x,p.z);h+=o&1?'#':o&2?'~':L.DTD.trong(p.x,p.z,L.DTD.sanTai(p.x,p.z)||0)?'.':'o'}R.push(h)}return R.join('\\n')`)) } }
