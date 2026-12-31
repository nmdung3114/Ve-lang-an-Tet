// Bảng cài đặt: gom các mục khai trong CAI_DAT, mở từ vòng chọn hoặc từ bản đồ lớn.
import { CAI_DAT } from './dang_ky.js'
const CSS = `
#cdb{position:fixed;inset:0;z-index:7;display:none;place-items:center;background:#1a0805b8;font-family:"Noto Sans",system-ui,sans-serif}
#cdb.co{display:grid}
#cdb>div{width:min(620px,calc(100vw - 32px));max-height:calc(100vh - 28px);display:flex;flex-direction:column;border-radius:18px;background:linear-gradient(#45201af7,#260e0af7);border:1.5px solid #e0b26499;box-shadow:0 14px 40px #000a;color:#fff4dc}
#cdb header{display:flex;align-items:center;justify-content:space-between;padding:10px 12px 8px 20px;border-bottom:1px solid #e0b26440}
#cdb h2{margin:0;font-size:19px;color:#ffe3b0;font-family:"Noto Serif",serif}
#cdb .ds{overflow:auto;padding:4px 20px 12px;overscroll-behavior:contain;-webkit-overflow-scrolling:touch}
#cdb .dong{display:flex;align-items:center;justify-content:space-between;gap:14px;min-height:54px;border-bottom:1px solid #ffffff14}
#cdb .dong:last-child{border:0}
#cdb .dong>span{font-size:16px}
#cdb .chon{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end}
#cdb button{min-height:44px;min-width:44px;padding:0 14px;border-radius:20px;font:600 14.5px "Noto Sans",system-ui,sans-serif;color:#fff4dc;background:#ffffff12;border:1.5px solid #e0b26459;cursor:pointer;touch-action:manipulation}
#cdb button.co{color:#3a1604;background:linear-gradient(#ffe39a,#f5b63e 55%,#e39a22);border-color:#fff0c4}
#cdb button:focus-visible{outline:2px solid #ffe3b0;outline-offset:2px}
#cdb header button{min-width:72px}`

export const taoCaiDat = () => {
  const st = document.createElement('style'); st.textContent = CSS; document.head.append(st)
  const o = document.createElement('div'); o.id = 'cdb'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-label', 'Cài đặt')
  document.body.append(o)
  const the = (t, chu, cha) => { const e = document.createElement(t); if (chu) e.textContent = chu; cha && cha.append(e); return e }
  const dong = () => o.classList.remove('co')
  // dựng lại danh sách mỗi lần mở, vì các nhóm có thể khai thêm muộn
  const mo = () => {
    o.textContent = ''; const h = the('div', '', o), d = the('header', '', h); the('h2', 'Cài đặt', d); the('button', 'Xong', d).onclick = dong
    const ds = the('div', '', h); ds.className = 'ds'
    for (const m of CAI_DAT) {
      const r = the('div', '', ds); r.className = 'dong'; the('span', m.ten, r); const q = the('div', '', r); q.className = 'chon'
      if (m.mo) { the('button', 'Mở', q).onclick = () => { dong(); m.mo() }; continue }
      const nut = m.luaChon.map((x, i) => { const b = the('button', x, q); b.onclick = () => { m.dat(i); ve() }; return b })
      const ve = () => { const i = m.lay(); nut.forEach((b, j) => { b.classList.toggle('co', i === j); b.setAttribute('aria-pressed', i === j) }) }; ve()
    }
    o.classList.add('co')
  }
  o.addEventListener('click', e => { if (e.target === o) dong() })
  addEventListener('keydown', e => { if (e.code === 'Escape' && o.classList.contains('co')) dong() })
  return { mo, dong, get bat() { return o.classList.contains('co') } }
}
