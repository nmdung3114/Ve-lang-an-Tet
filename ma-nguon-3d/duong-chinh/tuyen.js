// Các tuyến đường của làng và chỗ chúng nối nhau, dùng chung cho đi bộ, xe máy, bản đồ.
// Tuyến 5 (s từ 4000, ra đường vành đai) chỉ có khi main.js đã xuất C5 và LEN5.
import * as D from './main.js'
import { CUOI } from './canh3.js'
export const CO5 = !!D['C5'], DAI5 = D['LEN5'] || 0
export const JA = 1634, JB = 1506
export const NGA = [[731, JA], [JB, 2006]] // ngã tư chợ; ngã ba Đền Đông
export const GH = [[-8, 731], [1006, 1000 + D.LEN2], [2004, 2196], [3000, CUOI]]
if (CO5) { GH.push([4000, 4000 + DAI5 - 2]); GH[0][0] = 0 }
// tuyến số mấy ứng với s
export const tuyen = x => x >= 3990 ? 4 : x >= 2990 ? 3 : x >= 1990 ? 2 : x >= 990 ? 1 : 0
// hai đầu mút nối thẳng vào nhau: [s ở tuyến này, s ở tuyến kia]
export const NOI_DAU = [[1000 + D.LEN2, 3000]]
if (CO5) NOI_DAU.push([0, 4000])
