// Né người chơi khi đi xuyên qua đoàn: người trong đoàn dạt sang bên, người đứng xem nép nhẹ ra.
const kep = (x, a, b) => Math.max(a, Math.min(b, x))
// độ lệch ngang muốn có của người đi trong đoàn: dx,dz từ người chơi tới người ấy, g hướng đi; 0 là về chỗ cũ
export const neNgang = (dx, dz, g) => {
  const q = dx * dx + dz * dz
  if (q > 2.9) return 0
  // trục ngang bên phải hướng đi là (-cos g, sin g)
  const l = -dx * Math.cos(g) + dz * Math.sin(g)
  return (l < 0 ? -1 : 1) * .8
}
// người đứng yên: trả độ dời [x,z] để nép ra khỏi chỗ người chơi, đổi đều theo khoảng cách nên không giật
export const nep = (dx, dz) => {
  const l = Math.hypot(dx, dz)
  if (l > 1.15) return null
  const k = kep(1.15 - l, 0, .7) / (l || 1)
  return [dx * k, dz * k]
}
// ở góc thứ ba: người đứng sát ống kính thì đừng vẽ, kẻo che hết màn hình
export const satMay = (cam, x, z) => { const o = cam.userData.o3; return !!cam.userData.goc3 && !!o && (o.x - x) ** 2 + (o.z - z) ** 2 < 1.1 }
