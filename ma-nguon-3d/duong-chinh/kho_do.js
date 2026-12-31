// Đồ người chơi mua, nhận được dọc đường (cây ở chợ Viềng, bóng bay, hoa đăng...). Nhớ trong máy, màn Kỷ niệm ở tủ đồ đọc ra để bày.
// them({ma, ten, noi, hinh}): hinh là tên khoá vẽ hình nhỏ trong VE; noi là chỗ mua. Trả về món đã cất.
const KHOA = 'lang-gao-kho-do', TRAN = 120
let ds = []
try { const c = JSON.parse(localStorage.getItem(KHOA) || '[]'); if (Array.isArray(c)) ds = c.filter(m => m && m.ma && m.ten) } catch (e) { ds = [] }
const cat = () => { try { localStorage.setItem(KHOA, JSON.stringify(ds)) } catch (e) { /* máy chặn lưu thì chỉ giữ trong lượt chơi */ } }
// cùng một món mua nhiều lần thì cộng số
export const them = m => { let c = ds.find(x => x.ma === m.ma); if (c) { c.so = (c.so || 1) + (m.so || 1); c.luc = Date.now() } else { c = { ma: m.ma, ten: m.ten, noi: m.noi || '', hinh: m.hinh || m.ma, so: m.so || 1, luc: Date.now() }; ds.push(c); if (ds.length > TRAN) ds.shift() } cat(); return c }
export const dem = ma => (ds.find(x => x.ma === ma) || { so: 0 }).so
export const bot = (ma, n = 1) => { const c = ds.find(x => x.ma === ma); if (!c || c.so < n) return false; c.so -= n; if (!c.so) ds.splice(ds.indexOf(c), 1); cat(); return true }
export const tatCa = () => ds.map(m => ({ ...m }))
// VE[hinh] = (g, w) => vẽ hình nhỏ vuông cạnh w lên canvas g; nhóm nào thêm món thì khai hình ở đây
export const VE = {}
