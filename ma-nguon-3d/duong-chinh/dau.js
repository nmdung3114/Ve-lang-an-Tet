// Dấu ấn nmdung3114 ở góc màn hình và phim giới thiệu làng
import * as D from './main.js'
import { taoPhim, nhaGio } from './phim.js'
import { taoDet } from './dau_det.js'
const KEY='lang-gao-mo-dau',$=i=>document.getElementById(i)
// ----- con dấu son: khung vuông mẻ cạnh, chữ khắc trắng trên nền đỏ
const veDau=(g,W)=>{let s=11;const r=()=>(s=s*16807%2147483647)/2147483647;g.clearRect(0,0,W,W);g.save();g.scale(W/200,W/200);g.beginPath();const P=[];for(let c=0;c<4;c++)for(let i=0;i<14;i++){const t=i/14,k=()=>r()*3.4;P.push(c===0?[10+180*t,10+k()]:c===1?[190-k(),10+180*t]:c===2?[190-180*t,190-k()]:[10+k(),190-180*t])}P.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath();g.fillStyle='#c5201b';g.fill();g.strokeStyle='#fff3dc';g.lineWidth=4.5;g.strokeRect(21,21,158,158);g.fillStyle='#fff3dc';g.textAlign='center';g.textBaseline='middle';const chu=(t,y,rong,cao)=>{g.save();g.font='800 60px "Noto Serif",Georgia,serif';const w=g.measureText(t).width;g.translate(100,y);g.scale(rong/w,cao);g.fillText(t,0,0);g.restore()};chu('nmdung',72,140,1.05);chu('3114',134,132,1.12);g.globalCompositeOperation='destination-out';for(let i=0;i<150;i++){g.globalAlpha=.25+r()*.6;g.beginPath();g.arc(10+r()*180,10+r()*180,.5+r()*1.5,0,7);g.fill()}g.restore()}
const cvDau=W=>{const c=document.createElement('canvas');c.width=c.height=W;veDau(c.getContext('2d'),W);return c}
document.documentElement.style.setProperty('--dau','url('+cvDau(320).toDataURL()+')')
// ----- phim giới thiệu làng: mỗi hồi một ý, máy quay bay qua đúng chỗ đang nói, góc trên ghi nguồn.
// Lần đầu mở trang chiếu cả phim; những lần sau chỉ hiện tên trên nền làng đêm. Xem lại bằng nút "Phim giới thiệu".
const { V, pt } = D
const den = (x, y, z) => V(x, y, z).applyMatrix4(window.MDEN)

// các hồi; L là window.LANG
const cacHoi = L => {
  const k = L.KB.k, TC = L.tc(); let det = null, cho = 0
  const X = k.DT ? 175.4 : 183       // đầu đoàn xông đền lúc chờ xuất phát
  // rời chương đang mượn cảnh, thả hẹn giờ, trả làng về ban ngày
  const roi = () => { if (k.chuongNay()) k.raChuong(); if (L.D30.st.bat) L.D30.tat(); if (TC.bat) TC.ra(); nhaGio(); if (det) det.G.visible = false }
  const ngay = () => { roi(); k.datDem(false) }
  // mượn cảnh của một chương, giữ các hẹn giờ để chuyện trong chương không tự chạy
  const muon = i => () => { roi(); window.DUNG = true; k.vaoChuong(L.CH[i]) }
  // nền chung cho vài hồi liền nhau; bấm Tiếp nhanh bỏ qua hồi dựng nền thì dựng bù ở đây
  const nenNgay = () => { if (k.chuongNay() || L.D30.st.bat || TC.bat || k.laDem()) ngay() }
  const nen7 = () => { if (k.chuongNay() !== L.CH[7]) muon(7)() }
  const nen30 = () => { if (!L.D30.st.bat) { roi(); window.DUNG = true; L.D30.bat() } }
  const gan6 = s => () => { const st = L.CH[6].st, U = L.CH[6].us(s); st.soi = true; st.bo = 0; st.up = U; st.bp = st.u - U }
  // vào cảnh nhìn toàn làng; chỉ đi tiếp khi màn chuyển của nó đã xong
  const vaoTC = f => () => { let x = 0; roi(); k.datDem(false); f(); window.setTimeout(() => { x = 1 }, 760); return () => x }
  return { roi: ngay, ds: [
    { tieude: 1, giay: 5, tu: 1, canh: vaoTC(() => TC.bay(7.5)) },
    { h: 'Làng Gạo', c: 'Tên chữ là Quả Linh, ở xã Thành Lợi, miền hạ huyện Vụ Bản, Nam Định. Từ năm 2025 thuộc phường Trường Thi, Ninh Bình.', ng: 'Kinh tế & Đô thị, 4/2025. Nhân Dân, 4/2025',
      giay: 7.5, nhan: 1, tc: [{ x: -60, z: 150, r: 760, th: -.62, ph: .36 }, { x: -30, z: 110, r: 690, th: -.36, ph: .4 }], canh: () => { TC.xongBay(); return vaoTC(() => TC.vao())() } },
    { h: 'Kẻ Gạo, Cảo Linh, Quả Linh', c: 'Xưa gọi là Kẻ Gạo, tên chữ Cảo Linh, sau đổi là Quả Linh. Theo Báo Nam Định, làng mang tên Gạo vì có chợ bán nhiều gạo.', ng: 'Hà Nội Mới, 12/2024. Báo Nam Định, 2/2012',
      giay: 6.5, canh: muon(2), nhip: 1, sd: [712, 0], p: [pt(738, -.6, 5.4), pt(722, .4, 3.4), pt(704, .6, 3.2)], n: [pt(716, 0, 4.4), pt(700, 0, 2.4), pt(680, 0, 1.6)] },
    { h: 'Mười tám dòng họ', c: 'Tương truyền từ thời Hùng Vương, mười tám dòng họ về đây khai đất, dựng nhà, lập nên làng.', ng: 'Báo Nam Định, 1/2025',
      giay: 6, canh: ngay, sd: [262, 0], p: [pt(296, 9.6, 3.4), pt(276, 9, 3.6), pt(260, 5.4, 3.4)], n: [pt(270, 2, 2.4), pt(254, -5, 2.8), pt(252, -9, 3)] },
    { h: 'Đền Đông', c: 'Ở đầu làng, thờ Đô Thiên tôn thần, vị thần nông nghiệp, cùng mười tám cụ tổ. Di tích quốc gia từ năm 1993.', ng: 'Báo Nam Định, 4/2025',
      giay: 6.5, canh: nenNgay, sd: [1500, 2], p: [den(26, 4.4, 5), den(22, 4, 2.4), den(17, 3.4, .5)], n: [den(2, 3, 0), den(0, 3.2, 0), den(-6, 3.4, 0)] },
    { h: 'Đền Tây', c: 'Ở cuối làng, nhìn ra con ngòi. Đền từng bị chiến tranh phá, người làng đã dựng lại.', ng: 'Người làng kể. Báo Nam Định, 3/2023',
      giay: 6, canh: nenNgay, sd: [95, 1], p: [pt(84, 15, 4.4), pt(94, 13.4, 4), pt(101, 9.6, 3.4)], n: [pt(100, -5, 3), pt(101, -8, 3.2), pt(101, -12, 3.4)] },
    { h: 'Kho lương nhà Trần', c: 'Tương truyền làng là nơi triều đình đặt kho lương. Đội thuyền nan chở thóc theo đường sông, nuôi quân đánh giặc Nguyên Mông.', ng: 'Báo Nam Định, 3/2023 và 4/2025',
      giay: 7, canh: nen7, nhip: 1, p: [pt(420, 30, 2.4), pt(434, 31, 3.4), pt(452, 32, 4.4)], n: [pt(440, 20, 0), pt(452, 18, .4), pt(470, 14, 1.4)] },
    { h: 'Hội Thái bình xướng ca', c: 'Ba năm một lần, tháng Ba âm lịch năm Dần, Thân, Tỵ, Hợi. Tương truyền vua Trần cho làng mở hội sau trận Bạch Đằng 1288.', ng: 'Báo Nam Định, 3/2023. Di sản quốc gia, QĐ 155 ngày 2/2/2023',
      giay: 8, nhip: 1, canh: nen7, p: [pt(497, 3.6, 4.7), pt(489, 4, 4.4), pt(479, 5, 4)], n: [pt(476, -8, 2.6), pt(477, -10, 3), pt(478, -10, 3.4)] },
    { h: 'Nghề dệt vải', c: 'Làng có nghề dệt truyền thống. Ngày hội, mỗi xóm cử một người ngồi khung cửi trên bè giữa ao, thi dệt một vuông vải.', ng: 'Báo Nam Định, 3/2023',
      giay: 6.5, nhip: 1, canh: () => { nen7(); if (!det) det = taoDet(k.sc, pt(503, 21, 0), 2.6); det.G.visible = true }, moi: () => det.buoc(k.gioU.value),
      p: [pt(511, 27.5, 2.4), pt(506, 27.4, 1.3), pt(501, 26.4, .9)], n: [pt(504, 21, -.3), pt(503, 21, -.3), pt(502.6, 21, -.3)] },
    { h: 'Rước kiệu mùng 6', c: 'Sáng mùng 6 Tết, kiệu rước từ Đền Đông về Đền Tây, có rồng vàng, rồng xanh và rồng mây bện bằng cây mây của xóm Bến.', ng: 'Người làng kể. Báo Nam Định, 2/2020',
      giay: 7, canh: muon(6), nhip: 1, sd: [1500, -2], moi: gan6(1500), p: [pt(1530, -3, 3.4), pt(1520, -3, 3), pt(1511, -2.4, 2.9)], n: [pt(1512, 0, 1.6), pt(1500, 0, 2.2), pt(1484, 0, 2)] },
    { h: 'Đêm Ba mươi xông đền', c: 'Đoàn rước đuốc đi từ Đền Tây tới Đền Đông cho kịp giao thừa. Các dòng họ cũng rước đi xông nhà thờ họ.', ng: 'Người làng kể. Báo Nam Định, 1/2025. Di sản quốc gia, QĐ 3990 ngày 10/12/2024',
      giay: 7, canh: nen30, nhip: 1, sd: [168, 2.6], p: [pt(X + 14, 2.6, 4), pt(X + 4, 2.4, 3), pt(X - 8, 3.4, 3.2)], n: [pt(X - 5, 0, 1.6), pt(X - 14, 0, 1.6), pt(X - 26, 0, 1.6)] },
    { h: '“Dù ai đi đâu, về đâu', c: 'Nhớ ngày chạp Tổ rủ nhau cùng về.”', ng: 'Câu ca của làng Gạo. Báo Nam Định, 1/2025', tho: 1,
      giay: 6.5, canh: nen30, sd: [1500, 2], nhip: 1, moi: dt => { cho -= dt; if (cho <= 0) { cho = .34; const p = den(-24 - Math.random() * 24, 0, Math.random() * 56 - 28); L.D30.banLen(V(p.x, 0, p.z), 24 + Math.random() * 16, 1.3) } },
      p: [den(23, 2.4, -7), den(28, 4, -3)], n: [den(0, 9, 0), den(-4, 15, 0)] },
  ] }
}

let dang = null
// chiếu phim; ngan: chỉ hồi tên, dùng cho những lần mở trang sau
const chieu = (ngan, xong) => {
  const L = window.LANG, o = $('gt'), q = s => o.querySelector(s), B = document.body, k = L.KB.k
  const { ds, roi } = cacHoi(L), canh = ngan ? [ds[0]] : ds, daChoi = B.classList.contains('choi'), mo = q('.den')
  let het = false
  const phim = taoPhim({
    k, giuGio: false, toanCanh: () => L.tc(),
    toi: x => mo.classList.toggle('co', x),
    sangCanh: j => {
      const c = canh[j], e = q('.hoi')
      o.classList.toggle('tieude', !!c.tieude); B.classList.toggle('hiennhan', !!c.nhan)
      e.classList.remove('co'); void e.offsetWidth
      q('.hoi h2').textContent = c.h || ''; q('.hoi p').textContent = c.c || ''; q('.nguon').textContent = c.ng ? 'Nguồn: ' + c.ng : ''
      if (c.h) e.classList.add('co');
      [...q('.cham').children].forEach((x, m) => x.classList.toggle('co', m <= j))
    },
    het: () => ket(),
  })
  // hết phim hoặc bấm Bỏ qua: đợi toàn cảnh dựng xong (nếu đang dở) rồi trả làng về màn đầu
  const ket = () => {
    if (het) return
    het = true; mo.classList.add('co')
    const thu = () => {
      if (phim.ban) return window.setTimeout(thu, 60)
      roi(); phim.thoi(); k.diToi(1088, -1.2, 0)
      B.classList.remove('dangmo', 'hiennhan'); if (!daChoi) B.classList.remove('choi')
      dang = null
      window.setTimeout(() => { o.classList.remove('co', 'tieude'); mo.classList.remove('co'); xong && xong() }, 60)
    }
    window.setTimeout(thu, 340)
  }
  dang = { may: phim, canh, tiep: () => { if (het) return; const j = phim.i + 1; j < canh.length ? phim.sang(j) : ket() }, ket }
  window.PHIM = dang
  q('.cham').replaceChildren(...(ngan ? [] : canh).map(() => document.createElement('i')))
  $('gttiep').style.display = ngan ? 'none' : ''
  B.classList.add('dangmo', 'choi'); o.classList.add('co'); mo.classList.add('co')
  phim.quay(canh)
}
// nối nút một lần
let noi = false
const noiNut = () => {
  if (noi) return
  noi = true
  $('gtbo').onclick = e => { e.stopPropagation(); dang && dang.ket() }
  $('gt').addEventListener('click', () => dang && dang.tiep())
  addEventListener('keydown', e => {
    if (!dang) return
    e.stopImmediatePropagation()
    if (e.repeat) return
    if (e.code === 'Escape') dang.ket(); else if (['Enter', 'Space', 'ArrowRight'].includes(e.code)) { e.preventDefault(); dang.tiep() }
  }, true)
}
export const xemPhim = xong => { noiNut(); if (!dang) chieu(false, xong) }
// khung gọi lúc mở trang
export const moDau = ({ xong }) => {
  noiNut()
  let lan = 0
  try { lan = +localStorage.getItem(KEY) || 0; localStorage.setItem(KEY, 2) } catch (e) {}
  document.body.classList.add('dangmo'); $('gt').classList.add('co', 'tieude'); $('gt').querySelector('.den').classList.add('co')
  // window.LANG gán ngay sau lời gọi này trong chay.js
  window.setTimeout(() => chieu(lan >= 2 && !new URLSearchParams(location.search).has('gt'), xong), 0)
}
