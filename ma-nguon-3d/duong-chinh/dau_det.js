// Khung cửi trên bè giữa ao, chỉ hiện trong phim giới thiệu (trò thi dệt vải trên hồ của hội làng).
// Báo ghi: bè chừng 1 x 1,5 m, mỗi xóm một người dệt. Dáng khung cửi và số bè là tự dựng.
import * as D from './main.js'
const { T, V, mau1, box, limb, nguoi } = D

// một bè: sàn tre, khung cửi gỗ, tấm vải đang dệt, người ngồi dệt
const mot = ao => mau1(() => {
  for (let i = 0; i < 9; i++) limb('tron', V(-1.05, .06, -.64 + i * .16), V(1.05, .06, -.64 + i * .16), .075, .07, i % 2 ? '#b79a55' : '#a98a48', 7)
  for (const x of [-.8, .8]) limb('tron', V(x, .15, -.72), V(x, .15, .72), .035, .035, '#7c6232', 6)
  const go = '#7a4a25'
  for (const x of [-.18, .86]) for (const z of [-.42, .42]) box('tron', .06, x > 0 ? 1 : 1.25, .06, x, x > 0 ? .62 : .75, z, go)
  for (const z of [-.42, .42]) { box('tron', 1.1, .06, .05, .34, .62, z, go); box('tron', 1.1, .05, .05, .34, 1.1, z, go) }
  for (const [x, y] of [[-.18, .66], [.86, .7], [-.18, 1.34], [.86, 1.1]]) limb('tron', V(x, y, -.45), V(x, y, .45), .035, .035, '#8f5b30', 8)
  // sợi dọc và tấm vải đã dệt
  box('tron', .62, .012, .66, .53, .74, 0, '#efe6cf')
  box('tron', .36, .016, .66, .02, .72, 0, '#fbf7ea')
  box('tron', .03, .3, .7, .24, .86, 0, '#5e3a1c')
  limb('tron', V(.12, .77, -.1), V(.12, .77, .14), .02, .008, '#c8862f', 6)
  box('tron', .3, .05, .7, -.52, .42, 0, go)
  for (const z of [-.3, .3]) box('tron', .05, .34, .05, -.52, .25, z, go)
  nguoi(-.5, 0, Math.PI / 2, { ao, quan: '#1f1a1c', dai: 1, k: .82, ngoi: 1, y: .1 })
})

// đặt ba bè trên mặt ao, quanh điểm p; mặt người dệt quay theo góc ry
export const taoDet = (sc, p, ry, y = -1.02) => {
  const G = new T.Group(), M = new T.MeshStandardMaterial({ vertexColors: true, roughness: .85 })
  ;[['#b03a4a', 0, 0, 0], ['#3f7a5a', 1.2, 3.4, .25], ['#8a5a9a', -.6, -3.5, -.2]].forEach(([ao, x, z, r]) => {
    const m = new T.Mesh(D.mergeGeometries(mot(ao)), M)
    m.position.set(x, 0, z); m.rotation.y = r; m.castShadow = true; G.add(m)
  })
  G.position.set(p.x, y, p.z); G.rotation.y = ry
  sc.add(G)
  return { G, buoc: t => G.children.forEach((m, i) => { m.position.y = .025 * Math.sin(t * 1.3 + i * 2); m.rotation.z = .012 * Math.sin(t * 1.1 + i) }) }
}
