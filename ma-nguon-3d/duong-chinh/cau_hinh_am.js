// Cấu hình âm thanh dùng chung: mức các kênh, bản nhạc, bộ tiếng nền, kiểu tiếng nói. Lưu trong máy người chơi.
const KHOA = 'lang-gao-am'
// Mức thanh trượt 0..1. ban: 'theo' (theo nơi), 'xoay' (xoay vòng), 'tat', hoặc mã một bản. giong: 'tu' (tự chọn), 'may', 'gia', 'tat'
const MAC_DINH = { tong: 1, nhac: .7, nen: .7, noi: .7, hieu: .7, ban: 'theo', boNen: 'theo', giong: 'tu', dan: false }

const doc = () => { try { return JSON.parse(localStorage.getItem(KHOA)) || {} } catch (e) { return {} } }
export const CH = { ...MAC_DINH, ...doc() }
const NGHE = new Set()

// Gọi f mỗi khi cấu hình đổi; trả về hàm gỡ
export const ngheCH = f => { NGHE.add(f); return () => NGHE.delete(f) }

// Đổi một mục rồi lưu
export const datCH = (ma, v) => {
  if (CH[ma] === v) return
  CH[ma] = v
  try { localStorage.setItem(KHOA, JSON.stringify(CH)) } catch (e) { /* máy cấm lưu: vẫn dùng được trong phiên này */ }
  for (const f of NGHE) f(ma, v)
}

// Đổi mức thanh trượt ra độ khuếch đại: Tổng tối đa bằng 1 để không vỡ tiếng, kênh con ở mức 0,7 là vừa
export const bienKenh = ma => ma === 'tong' ? Math.pow(CH.tong, 1.6) : Math.pow(CH[ma] / .7, 1.6)
