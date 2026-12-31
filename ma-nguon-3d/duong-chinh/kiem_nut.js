// Thử mọi nút bằng chuỗi sự kiện chạm giả (pointerdown, move, up, click) ngay trong trang: NT.het() trả [việc, đạt hay không, chi tiết]
window.NT = (() => {
  const q = i => document.getElementById(i), cho = ms => new Promise(k => window.setTimeout(k, ms)), L = window.LANG, B = document.body
  Element.prototype.setPointerCapture = function () {} // ngón tay giả không có thật nên không bắt giữ được
  const bd = (e, t, id, x, y) => e.dispatchEvent(new PointerEvent(t, { bubbles: true, cancelable: true, pointerId: id, pointerType: 'touch', clientX: x, clientY: y, isPrimary: id === 1 }))
  const giua = e => { const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2] }
  // chạm như người chơi: phần tử nằm trên cùng tại giữa nút phải đúng là nút đó
  const cham = async (e, giu = 60) => { const [x, y] = giua(e), t = document.elementFromPoint(x, y); if (!e.contains(t)) return false; bd(t, 'pointerdown', 1, x, y); await cho(giu); bd(t, 'pointerup', 1, x, y); t.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, clientX: x, clientY: y })); await cho(120); return true }
  const keo = async (e, dx, dy, id = 1) => { const [x, y] = giua(e), t = document.elementFromPoint(x, y); bd(t, 'pointerdown', id, x, y); for (let i = 1; i <= 8; i++) { bd(t, 'pointermove', id, x + dx * i / 8, y + dy * i / 8); await cho(16) } bd(t, 'pointerup', id, x + dx, y + dy); t.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true })); await cho(300) }
  const het = async () => {
    const R = [], ghi = (t, d, c = '') => R.push((d ? 'dat  ' : 'HONG ') + t + (c !== '' ? ' ' + c : '')), cv = L.ren.domElement, trai = B.classList.contains('traitay')
    const mo = async i => { await cham(q('gdm')); return cham(q(i)) }
    L.den1(600, 0, 0); await cho(500)
    let c = await cham(q('nnhay')); ghi('nhảy', c && L.DI.nhay > 0); await cho(900)
    c = await cham(q('nvong')); ghi('mở vòng chọn', c && L.VC.bat); L.VC.dong()
    let y0 = L.trang().yaw; await keo(q('nnhay'), -90, 0); ghi('vuốt nhìn bắt đầu trên nút nhảy', Math.abs(L.trang().yaw - y0) > .2 && L.DI.nhay === 0, (L.trang().yaw - y0).toFixed(2))
    y0 = L.trang().yaw; const x0 = q('xmlen').textContent; await keo(q('xmlen'), -90, 0); ghi('vuốt nhìn bắt đầu trên nút xe', Math.abs(L.trang().yaw - y0) > .2 && q('xmlen').textContent === x0)
    y0 = L.trang().yaw; await keo(q('gdm'), -90, 0); ghi('vuốt nhìn bắt đầu trên nút gom', Math.abs(L.trang().yaw - y0) > .2 && !q('dk').classList.contains('mo'))
    // hai ngón: một ngón giữ cần, ngón kia vuốt nhìn rồi bấm nhảy
    L.den1(600, 0, 0); await cho(300); const [X, Y] = [trai ? innerWidth - 90 : 90, innerHeight - 90], s0 = L.trang().s; y0 = L.trang().yaw
    bd(cv, 'pointerdown', 7, X, Y); bd(cv, 'pointermove', 7, X, Y - 40); await cho(500); const vx = innerWidth / 2
    bd(cv, 'pointerdown', 8, vx, 150); for (let i = 1; i < 9; i++) { bd(cv, 'pointermove', 8, vx + i * 8, 150); await cho(16) } bd(cv, 'pointerup', 8, vx + 64, 150); await cho(200)
    const nh = await cham(q('nnhay')); const len = L.DI.nhay > 0; await cho(200); bd(cv, 'pointerup', 7, X, Y - 40); await cho(200)
    ghi('hai ngón: đi, nhìn và nhảy cùng lúc', L.trang().s - s0 > .8 && Math.abs(L.trang().yaw - y0) > .1 && nh && len, [(L.trang().s - s0).toFixed(1), (L.trang().yaw - y0).toFixed(2), len])
    L.den1(600, 0, 0); await cho(300)
    c = await mo('tu'); await cho(700); ghi('tự đi', c && q('tu').classList.contains('bat')); c = await cham(q('tu')); ghi('tắt tự đi ngay trên màn', c && !q('tu').classList.contains('bat'))
    let d = L.trang().dem; c = await mo('ngay'); ghi('đổi ngày đêm', c && L.trang().dem !== d); await cham(q('ngay')); await cham(q('gdm'))
    c = await mo('tieng'); ghi('tắt tiếng', c && q('tieng').classList.contains('im')); await cham(q('tieng')); ghi('bật tiếng', !q('tieng').classList.contains('im')); await cham(q('gdm'))
    let g = L.GN.goc; c = await mo('gdgoc'); await cho(300); ghi('đổi góc nhìn', c && L.GN.goc !== g); await mo('gdgoc')
    c = await mo('gdcai'); ghi('cài đặt', c && L.CDAT.bat); L.CDAT.dong()
    await cham(q('gdm')); bd(cv, 'pointerdown', 1, 300, 200); bd(cv, 'pointerup', 1, 300, 200); await cho(100); ghi('chạm ra ngoài thì đóng bảng gom', !q('dk').classList.contains('mo'))
    c = await cham(q('bdn')); ghi('mở bản đồ', c && q('bdl').classList.contains('co'))
    const n = [...q('bdl').querySelectorAll('.ds button')].find(b => b.textContent === 'Đền Tây'); n.scrollIntoView({ block: 'center' }); await cho(100); await cham(n); await cham(q('bddi')); await cho(2600); ghi('bản đồ đưa tới Đền Tây', Math.abs(L.trang().s - 80) < 3, L.trang().s.toFixed(0))
    c = await cham(q('lui')); await cho(2600); ghi('quay lại chỗ cũ', c && Math.abs(L.trang().s - 600) < 12, L.trang().s.toFixed(0))
    // xe: gọi, lên, còi, đổi góc, giữ để đổi xe, xuống
    L.den1(600, 0, 0); await cho(400); for (let i = 0; i < 3 && !B.classList.contains('dixe'); i++) { await cham(q('xmlen')); await cho(1700) } ghi('gọi xe, lên xe', B.classList.contains('dixe'))
    c = await cham(q('xmcoi')); ghi('còi', c); c = await mo('gdgoc'); ghi('góc nhìn trên xe', c)
    let gx = 0; const cu = window.moChonXe; window.moChonXe = () => { gx++ }; await cham(q('xmlen'), 620); ghi('giữ nút xe: đổi xe, không xuống xe', gx === 1 && B.classList.contains('dixe')); window.moChonXe = cu
    c = await cham(q('xmlen')); await cho(1500); ghi('xuống xe', c && !B.classList.contains('dixe'))
    L.den1(L.P4.SQ, 0, 90); await cho(900); y0 = L.trang().yaw; await keo(q('viec'), -90, 0); ghi('vuốt nhìn bắt đầu trên nút việc', Math.abs(L.trang().yaw - y0) > .2 && !B.classList.contains('gn'))
    L.den1(600, 0, 0); await cho(300); c = await mo('toan'); for (let i = 0; i < 40 && !B.classList.contains('toancanh'); i++) await cho(400); await cho(1500); ghi('toàn cảnh', c && B.classList.contains('toancanh')); c = await cham(q('lui')); await cho(1800); ghi('rời toàn cảnh', c && !B.classList.contains('toancanh'))
    // ẩn hết nút, chạm hai lần để hiện
    localStorage.setItem('x', 1); await mo('gdcai'); const mucAn = [...document.querySelectorAll('#cdb button')].find(b => b.textContent === 'Ẩn hết'); mucAn.click(); L.CDAT.dong(); await cho(900)
    const an = getComputedStyle(q('nnhay')).opacity === '0', xq = document.elementFromPoint(...giua(q('nnhay'))) === cv
    for (let i = 0; i < 2; i++) { bd(cv, 'pointerdown', 1, 420, 150); bd(cv, 'pointerup', 1, 420, 150); await cho(120) } await cho(600)
    ghi('ẩn hết nút rồi chạm hai lần để hiện', an && xq && +getComputedStyle(q('nnhay')).opacity > .9, [an, xq, getComputedStyle(q('nnhay')).opacity])
    ;[...document.querySelectorAll('#cdb button')].find(b => b.textContent === 'Mờ đi').click()
    return R
  }
  return { het }
})()
