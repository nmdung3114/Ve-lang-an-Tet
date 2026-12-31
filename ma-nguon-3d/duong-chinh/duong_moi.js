// Mặt đường tuyến 6 (lên trường cấp 2) và tuyến 7 (vòng khu đô thị). Nhà cửa hai bên do tệp của từng khu dựng.
import * as D from './main.js'
import { NUOC } from './dang_ky.js'
const { dai, LEN6 } = D
dai(-3, 3, .016, 5000, 5000 + LEN6, 'nhua', '#f2efe8')
// mặt đường tuyến 7 nằm trong do_thi.js (cả lưới phố)
// lề hai bên đường lên trường cấp 2 (đầu đường s<5030 để nhóm ngã tư), ruộng mới cày phía đông
dai(3, 6, .012, 5030, 5371, 'via', '#cbc6b9'); dai(3, 5, .012, 5371, 5000 + LEN6, 'via', '#c4bfb2'); dai(-6, -3, .012, 5030, 5312, 'via', '#cbc6b9'); dai(-5.2, -3, .012, 5312, 5000 + LEN6, 'via', '#c4bfb2')
dai(34, 90, .004, 5150, 5000 + LEN6, 'dat', '#b09a78')
// mương dẫn nước chạy sau dãy nhà, sát ruộng
dai(31, 33.2, .02, 5150, 5000 + LEN6, 'nuoc', '#6f8f8c'); dai(30.2, 31, .04, 5150, 5000 + LEN6, 'co', '#a9b57c'); dai(33.2, 34.2, .04, 5150, 5000 + LEN6, 'co', '#a9b57c')
{ const l = [], S = 5150, E = 4999 + LEN6; for (let i = 0; i <= 24; i++) { const p = D.pt(S + (E - S) * i / 24, 31.2); l.push([p.x, p.z]) } for (let i = 24; i >= 0; i--) { const p = D.pt(S + (E - S) * i / 24, 33); l.push([p.x, p.z]) } NUOC.push({ hinh: l }) }
