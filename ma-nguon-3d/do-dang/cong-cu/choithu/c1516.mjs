// Chương 15 (tiễn ông Táo), 16 (câu cá) chơi trọn: c1516 <15|16> [tham số của k15/k16]. Mượn kịch bản của nhóm chương mới, chạy trên người chơi máy này (bàn phím)
export default async g => {
  const [m, ...arg] = g.ts, nap = (await import(`./k${m}.mjs`)).default, { p, W, H } = g, ch = ms => g.cho(ms / 1000), ev = (f, ...a) => p.evaluate(f, ...a)
  const o = s => ev(s => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return r.width ? [r.left + r.width / 2, r.top + r.height / 2, e.textContent.trim()] : null }, s)
  const bam = async (s, han = 8000) => { if (/data-i/.test(s)) { await g.mo(+m); return true } for (let i = 0; i < han / 100; i++) { if (await o(s)) { await ch(400); return g.bam(s) } await ch(100) } console.log('  ?? không thấy', s); return false }
  const viec = async (chu, han = 15000) => { for (let i = 0; i < han / 100; i++) { const r = await o('#viec.co'); if (r && r[2] === chu) { await ch(300); return g.bam('#viec') } await ch(100) } console.log('  ?? không thấy việc', chu); return false }
  const ket = () => ev(() => { const e = document.getElementById('ketc'); return e.classList.contains('co') ? e.innerText : '' })
  await nap({ p, W, H, arg, ch, ev, o, bam, viec, ket, dt: 0, log: (...a) => console.log(...a), anh: t => g.chup('m' + m + '_' + t), fps: async () => '-', xuong: async (x, y) => { await p.mouse.move(x, y); await p.mouse.down() }, re: (x, y) => p.mouse.move(x, y), len: () => p.mouse.up() })
}
