// Các mốc của làng để chụp dán vào sổ kỷ niệm. Toạ độ lấy theo tuyến đường và số đo sẵn có trong mã dựng cảnh.
// Khu mộ và nghĩa trang không làm mốc. Tên cụm, lời gợi ý, lời khen, số xu và món quà cuối sổ là tự thêm.
import { q } from './cuoi_lang_so.js'
import { ra, HO, C4 } from './do_thi_so.js'
import { HOANG } from './ban_be.js'
import { cong } from './taikhoan.js'
const KHOA = 'lang-gao-moc'
// tệp này nạp rất sớm (tủ đồ gọi tới) nên không import tệp dựng cảnh, kẻo đảo thứ tự dựng; số đo tuyến hỏi window.LANG lúc cần
const cau = i => () => [window.LANG.D3.cauS[i], 11], P4 = f => () => f(window.LANG.P4)
export const XU = 20
// sd: hàm trả [s,d] theo tuyến; p: [s,d], hoặc hàm trả thẳng [x,z]; xa: đứng cách bao nhiêu mét vẫn tính; trong: đã ở ngay trong chỗ ấy thì hướng nào cũng được
export const CUM = [
  { ma: 'ngoi', ten: 'Dọc ngòi', loi: 'Bốn cây cầu, một ao sen, đi một lượt là thuộc cả làng.', moc: [
    { ma: 'cau1', ten: 'Cầu 1, xóm Đông', goi: 'Cây cầu gần chợ nhất', sd: cau(3), xa: 34, trong: 6 },
    { ma: 'cau2', ten: 'Cầu 2, xóm Bến', goi: 'Qua Đám Hát một quãng', sd: cau(2), xa: 34, trong: 6 },
    { ma: 'cau3', ten: 'Cầu 3', goi: 'Ngay chỗ ao sen', sd: cau(1), xa: 34, trong: 6 },
    { ma: 'cau4', ten: 'Cầu 4', goi: 'Xóm Cuối, gần Đền Tây', sd: cau(0), xa: 34, trong: 6 },
    { ma: 'aosen', ten: 'Ao sen', goi: 'Phía dãy nhà, đối diện Cầu 3', p: [302.8, -16], xa: 32 }] },
  { ma: 'den', ten: 'Đền, chùa, sân hội', loi: 'Đầu năm đã qua đủ cửa đền, cửa chùa.', moc: [
    { ma: 'dentay', ten: 'Cổng Đền Tây', goi: 'Cuối làng, trông ra đôi rồng đèn', p: [101, -6.2], xa: 34 },
    { ma: 'dendong', ten: 'Cổng Đền Đông', goi: 'Đường Chợ Gạo, sau hồ bán nguyệt', p: () => [window.MDEN.elements[12], window.MDEN.elements[14]], xa: 42 },
    { ma: 'chua', ten: 'Chùa Gạo', goi: 'Gần chợ, lối vào phía dãy nhà', p: [672.5, -13], xa: 36 },
    { ma: 'damhat', ten: 'Đám Hát', goi: 'Giữa làng, có bến nhô ra ao', p: [477, 9], xa: 40, trong: 9 }] },
  { ma: 'cuoi', ten: 'Cuối làng, ngoài đồng', loi: 'Ra tận bờ ruộng thế này là đi chơi thật rồi.', moc: [
    { ma: 'daodu', ten: 'Đảo đu và cầu tre', goi: 'Ao vuông cuối làng, sang bằng cầu tre', p: () => q(55, 36), xa: 58, trong: 10 },
    { ma: 'hoang', ten: 'Chỗ ' + HOANG + ' câu cá', goi: 'Bờ ao vuông, gần đường vào', p: () => q(30, -.72), xa: 20 },
    { ma: 'boruong', ten: 'Bờ ruộng bắt chuột', goi: 'Đường ra vành đai, ngó xuống ruộng', p: () => q(-1, 134), xa: 34, trong: 9 }] },
  { ma: 'cho', ten: 'Chợ Gạo', loi: 'Quanh cái chợ này, mùi gì cũng quen.', moc: [
    { ma: 'congcho', ten: 'Cổng chợ Tết', goi: 'Đầu đường làng, chỗ cổng chào', p: [722, 0], xa: 36 },
    { ma: 'ngatu', ten: 'Ngã tư chợ', goi: 'Bốn đường gặp nhau, đông nhất chợ', p: [1634, 0], xa: 34, trong: 5 },
    { ma: 'trangduong', ten: 'Tạp hóa Trang Đương', goi: 'Đúng góc ngã tư', p: [1644, -8], xa: 24 },
    { ma: 'pho', ten: 'Phở Đăng', goi: 'Cách Trang Đương mấy bước', p: [1660.5, -8], xa: 24 },
    { ma: 'maido', ten: 'Chợ mái đỏ', goi: 'Từ ngã tư lên phía trường cấp 2', p: [5111, -14], xa: 40, trong: 12 }] },
  { ma: 'truong', ten: 'Trường và sân', loi: 'Sân trường ngày nghỉ, nghe rõ cả tiếng chim.', moc: [
    { ma: 'cap1', ten: 'Trường cấp 1', goi: 'Đường bên hông Đền Đông', p: [2081, 6], xa: 36, trong: 8 },
    { ma: 'cap2', ten: 'Trường cấp 2', goi: 'Quá chợ mái đỏ, gần hết đường', p: [5272, -8.5], xa: 40 },
    { ma: 'cap3', ten: 'Trường cấp 3', goi: 'Đầu đường Chợ Gạo', p: [1153, 20], xa: 48, trong: 12 },
    { ma: 'uyban', ten: 'Ủy ban', goi: 'Đường Chợ Gạo, trông sang sân bóng', p: [1348, -14], xa: 44 },
    { ma: 'sanbong', ten: 'Sân bóng', goi: 'Đối diện ủy ban', p: [1380, 22], xa: 46, trong: 14 }] },
  { ma: 'phomoi', ten: 'Phố Mới, khu đô thị', loi: 'Đi hết bên này mới thấy làng mình rộng ra nhiều.', moc: [
    { ma: 'phomoi', ten: 'Quán Phố Mới', goi: 'Từ ngã tư đi mãi về phía kênh', sd: P4(q => [q.SQ - 5, 9]), xa: 34, trong: 5 },
    { ma: 'hhn', ten: 'Karaoke Hoa Hồng Nhung', goi: 'Vừa qua ngã tư, biển sáng nhất phố', p: [1679.5, -9.6], xa: 28 },
    { ma: 'caugao', ten: 'Cầu Gạo', goi: 'Cuối phố, bắc qua kênh', sd: P4(q => [q.SC, 0]), xa: 42, trong: 12 },
    { ma: 'ho', ten: 'Hồ khu đô thị', goi: 'Giữa khu đô thị, có ghế đá quanh hồ', p: () => { const n = HO.length; return ra(HO.reduce((a, h) => a + h[0], 0) / n, HO.reduce((a, h) => a + h[1], 0) / n) }, xa: 52 },
    { ma: 'c4', ten: 'Bida C4', goi: 'Trong khu đô thị, phía sau hồ', p: () => ra(C4[0], C4[1] + 3), xa: 36, trong: 6 }] }]
export const MOC = CUM.flatMap(c => c.moc.map(m => Object.assign(m, { cum: c })))
const cho = m => { if (!m.x) { if (typeof m.p === 'function') [m.x, m.z] = m.p(); else { const o = window.LANG.AT(...(m.sd ? m.sd() : m.p)); m.x = o.x; m.z = o.z } } return m }

// đã dán những gì: m: {mã mốc: {luc, anh}}, c: {mã cụm: lúc đủ}, ca: lúc đủ cả sổ
let so = { m: {}, c: {}, ca: 0 }
try { const x = JSON.parse(localStorage.getItem(KHOA) || '{}'); if (x && x.m) so = { m: x.m, c: x.c || {}, ca: x.ca || 0 } } catch (e) {}
const ghi = () => { try { localStorage.setItem(KHOA, JSON.stringify(so)) } catch (e) { /* chặn lưu thì giữ trong lượt chơi */ } }
export const oDan = ma => so.m[ma]
export const soMoc = () => MOC.reduce((n, m) => n + (so.m[m.ma] ? 1 : 0), 0)
export const duCum = c => c.moc.every(m => so.m[m.ma])
export const duSo = () => !!so.ca
// ảnh này đang dán ở mốc nào (để không tự xoá)
export const dangDan = id => MOC.find(m => so.m[m.ma] && so.m[m.ma].anh === id)

const goc = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b))
let huong = null
// mốc nằm trong khung hình của máy quay cam: {moc, lech, xa, trong}; moi: chỉ xét mốc chưa có ảnh trong sổ
export const nhin = (cam, moi) => {
  huong ||= cam.position.clone(); cam.getWorldDirection(huong); const w = Math.atan2(huong.x, huong.z), nua = Math.atan(Math.tan(cam.fov * Math.PI / 360) * cam.aspect), P = cam.position
  let tot = null
  for (const m of MOC) {
    if (moi && so.m[m.ma] && so.m[m.ma].anh) continue
    cho(m); const dx = m.x - P.x, dz = m.z - P.z, xa = Math.hypot(dx, dz); if (xa > m.xa) continue
    const lech = goc(Math.atan2(dx, dz), w), vao = Math.abs(lech) < nua * .92 || xa < (m.trong || 0), diem = (vao ? 0 : 2) + Math.abs(lech) / nua * .8 + xa / m.xa
    if (!tot || diem < tot.diem) tot = { moc: m, lech, xa, vao, diem }
  }
  return tot
}
// mốc chưa dán ở gần chỗ đứng
export const gan = (x, z) => { let t = null, g = 1e9; for (const m of MOC) { if (so.m[m.ma]) continue; cho(m); const l = Math.hypot(m.x - x, m.z - z); if (l < Math.min(26, m.xa * .75) && l < g) { g = l; t = m } } return t }
// dán ảnh vào ô; trả {moi, cum: cụm vừa đủ, ca: vừa đủ cả sổ}
export const dan = (m, id, luc) => {
  const cu = so.m[m.ma]; so.m[m.ma] = { luc: cu ? cu.luc : luc, anh: id }; const r = { moi: !cu, cum: null, ca: false }
  if (!so.c[m.cum.ma] && duCum(m.cum)) { so.c[m.cum.ma] = luc; r.cum = m.cum; cong(XU) }
  if (!so.ca && soMoc() === MOC.length) { so.ca = luc; r.ca = true }
  ghi(); return r
}
// ảnh bị xoá: gỡ khỏi ô nhưng dấu đỏ vẫn còn
export const go = id => { const m = dangDan(id); if (m) { so.m[m.ma].anh = null; ghi() } }
