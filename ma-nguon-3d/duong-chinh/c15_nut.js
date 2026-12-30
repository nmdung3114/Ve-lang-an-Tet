// Nút to để giữ, thước đo nghiêng/căng và dòng đếm; dùng cho chương 15 (thả cá chép) và 16 (câu cá)
const CSS = `#ngiu{position:fixed;right:calc(var(--p) + 12px);bottom:calc(var(--d) + 20px + var(--nb,0px));width:108px;height:108px;padding:0;border-radius:50%;border:2px solid #fff0c4;font:700 20px/1.12 "Noto Sans",system-ui,sans-serif;color:#3a1604;background:linear-gradient(#ffe39a,#f5b63e 55%,#e39a22);box-shadow:0 3px 0 #a8650f,0 6px 14px #0008;cursor:pointer;touch-action:none;display:none;z-index:2;-webkit-user-select:none;user-select:none}
#ngiu.co{display:block}#ngiu.nhan{transform:scale(.94);filter:brightness(1.12)}#ngiu.gap{animation:ngiu .28s infinite alternate}@keyframes ngiu{to{transform:scale(1.09);filter:brightness(1.2)}}
#ngiu::before{content:"";position:absolute;inset:-10px;border-radius:50%;background:conic-gradient(#ff3b22 calc(var(--l,0)*360deg),#0000 0);-webkit-mask:radial-gradient(closest-side,#0000 86%,#000 87%);mask:radial-gradient(closest-side,#0000 86%,#000 87%)}
#nphu{position:fixed;right:calc(var(--p) + 134px);bottom:calc(var(--d) + 20px + var(--nb,0px));min-height:48px;padding:0 18px;border-radius:24px;font:600 15px "Noto Sans",system-ui,sans-serif;color:#fff4dc;background:var(--then);border:1.5px solid #e0b26499;box-shadow:0 2px 8px #0007;cursor:pointer;touch-action:manipulation;display:none;z-index:2}#nphu.co{display:block}
#thuoc{position:fixed;right:calc(var(--p) + 146px);bottom:calc(var(--d) + 20px + var(--nb,0px));width:26px;height:min(46vh,250px);border-radius:14px;background:#160c08d9;border:1.5px solid #e0b264;display:none;z-index:2;pointer-events:none;overflow:visible}
#thuoc.co{display:block}#thuoc i{position:absolute;left:3px;right:3px;border-radius:9px}#thuoc .do{background:linear-gradient(#e8301f,#c4531f);top:3px}#thuoc .xanh{background:#58b34a}
#thuoc .kim{left:-9px;right:-9px;height:7px;margin-bottom:-3.5px;border-radius:4px;background:#fff6dc;box-shadow:0 0 0 1.5px #3a1604,0 1px 6px #000}
#thuoc b{position:absolute;right:calc(100% + 14px);bottom:0;font:600 14px/1.3 "Noto Sans",system-ui,sans-serif;color:#ffe9c4;text-align:right;white-space:nowrap;text-shadow:0 1px 5px #000,0 0 2px #000}
#dem15{position:fixed;left:50%;top:12px;transform:translateX(-50%);display:none;align-items:center;gap:14px;height:38px;padding:0 18px;border-radius:19px;background:#2a100be0;border:1.5px solid #e0b26499;color:#ffe9c4;font:700 16px "Noto Sans",system-ui,sans-serif;white-space:nowrap;font-variant-numeric:tabular-nums;pointer-events:none;z-index:1}#dem15.co{display:flex}
#dem15 em{font-style:normal;font-weight:600;font-size:14px;color:#ffcf8a}
#hieu15{position:fixed;left:50%;top:24%;transform:translate(-50%,-50%) scale(.7);font:800 clamp(28px,10.5vh,54px) "Noto Serif",Georgia,serif;color:#ffe14d;text-shadow:0 3px 0 #8c1410,0 0 22px #000b;opacity:0;transition:opacity .18s,transform .18s;white-space:nowrap;pointer-events:none;z-index:1}#hieu15.co{opacity:1;transform:translate(-50%,-50%) scale(1)}
.chuong:has(#dem15.co) #ten,.chuong:has(#dem15.co) #thanh{visibility:hidden}
.dangmo #ngiu,.dangmo #nphu,.dangmo #thuoc,.dangmo #dem15,.dangmo #hieu15,.toancanh #ngiu,.toancanh #nphu,.toancanh #thuoc,.toancanh #dem15,.chuong:has(#ketc.co) #ngiu,.chuong:has(#ketc.co) #nphu,.chuong:has(#ketc.co) #thuoc,.chuong:has(#chon.co) #ngiu,.chuong:has(#chon.co) #nphu{visibility:hidden}
.chuong:has(#ngiu.co) #loi{max-width:min(44vw,560px)}.chuong:has(#ngiu.co) #goi,.chuong:has(#ngiu.co) #can{display:none!important}
@media(prefers-reduced-motion:reduce){#ngiu.gap{animation:none}}`
let o = null
// dựng một lần, hai chương dùng chung
export const taoNutGiu = () => {
  if (o) return o
  const st = document.createElement('style'); st.textContent = CSS; document.head.append(st)
  const the = (loai, id, trong = '') => { const e = document.createElement(loai); e.id = id; e.innerHTML = trong; document.body.append(e); return e }
  const nut = the('button', 'ngiu'), phu = the('button', 'nphu'), thuoc = the('div', 'thuoc', '<i class=xanh></i><i class=do></i><i class=kim></i><b></b>'), dem = the('div', 'dem15'), hieu = the('div', 'hieu15')
  dem.setAttribute('role', 'status')
  let nghe = null, bat = false, tay = null, hetH = 0
  // đổi trạng thái nhấn, báo cho chương
  const bam = x => { if (bat === x || x && !nghe) return; bat = x; nut.classList.toggle('nhan', x); nghe && nghe(x) }
  nut.addEventListener('pointerdown', e => { e.preventDefault(); tay = e.pointerId; try { nut.setPointerCapture(tay) } catch (z) {} bam(true) })
  for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) nut.addEventListener(t, e => { if (e.pointerId === tay) { tay = null; bam(false) } })
  nut.addEventListener('contextmenu', e => e.preventDefault())
  const PHIM = ['Space', 'Enter', 'KeyE'], cho = () => nghe && !document.body.classList.contains('dangmo') && !document.body.classList.contains('toancanh') && document.getElementById('ketc').classList.contains('co') === false
  addEventListener('keydown', e => { if (!PHIM.includes(e.code) || !cho()) return; e.preventDefault(); if (!e.repeat) bam(true) })
  addEventListener('keyup', e => { if (PHIM.includes(e.code)) bam(false) })
  addEventListener('blur', () => bam(false))
  return o = {
    bam, get giu() { return bat },
    // hiện nút giữ; chu='' là ẩn
    nut(chu, f) { nut.classList.toggle('co', !!chu); if (nut.textContent !== chu) nut.textContent = chu || ''; if (!chu) { bam(false); this.luc(0); this.gap(false) } nghe = chu ? f : null },
    luc(v) { nut.style.setProperty('--l', v.toFixed(3)) },
    gap(x) { nut.classList.toggle('gap', x) },
    // nút nhỏ bên cạnh, bấm một cái
    phu(chu, f) { phu.classList.toggle('co', !!chu); if (phu.textContent !== chu) phu.textContent = chu || ''; phu.onclick = chu ? f : null },
    // thước dọc: v kim, [a,b] khoảng xanh, d từ đâu trở lên là đỏ; null thì ẩn
    thuoc(v, a, b, d, chu = '') {
      thuoc.classList.toggle('co', v !== null); if (v === null) return
      const [x, r, m, c] = thuoc.children, p = u => Math.max(0, Math.min(1, u)) * 100 + '%'
      x.style.bottom = p(a); x.style.height = p(b - a); r.style.height = 'calc(' + p(1 - d) + ' - 3px)'; m.style.bottom = p(v)
      if (c.textContent !== chu) c.textContent = chu
    },
    // dòng đếm giữa trên: [[chữ, số],...]
    dem(ds) {
      dem.classList.toggle('co', !!ds); if (!ds) return
      const k = JSON.stringify(ds); if (dem._k === k) return
      dem._k = k; dem.replaceChildren(...ds.map(([a, b]) => { const e = document.createElement('span'), m = document.createElement('em'); m.textContent = a + ' '; e.append(m, String(b)); return e }))
    },
    // chữ lớn nháy giữa màn
    hieu(chu, g = 1.1) { if (chu) hieu.textContent = chu; hieu.classList.toggle('co', !!chu); clearTimeout(hetH); if (chu) hetH = setTimeout(() => hieu.classList.remove('co'), g * 1000) },
    don() { this.nut(''); this.phu(''); this.thuoc(null); this.dem(null); this.hieu('') },
  }
}
