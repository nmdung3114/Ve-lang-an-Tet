// Mười bản nhạc Tết tự soạn theo thang năm âm, không lấy giai điệu bài nào có sẵn. Phối bằng tranh, sáo, nhị, bầu, tỳ bà, nguyệt và bộ gõ.
// Cách ghi giai điệu: mỗi ô nhịp cách nhau một dấu cách, mỗi ký tự một bước; 0-9a-e là bậc trong thang (5 bậc một quãng tám), '-' ngân, '.' nghỉ.
import { khoDan, layVang } from './mau_nhac.js'

const BAC = [0, 2, 5, 7, 9], TRUONG = [0, 2, 4, 7, 9], NAM = [0, 3, 5, 7, 10]
// Đệm: [bước, bậc cộng vào bậc gốc của ô nhịp, độ to, mức hăng từ đâu mới có]
const DEM = {
  nhanh: [[0, 0, .9, 0], [2, 5, .45, 0], [3, 3, .3, .5], [4, 2, .6, 0], [6, 5, .45, .3], [7, 3, .32, .6]],
  hoi: [[0, 0, .9, 0], [3, 5, .4, .3], [4, 2, .55, 0], [6, 3, .5, 0], [7, 5, .3, .6]],
  rai: [[0, 0, .8, 0], [1, 3, .34, .2], [2, 5, .42, 0], [3, 7, .34, .2], [4, 8, .4, 0], [5, 7, .3, .4], [6, 5, .36, 0], [7, 3, .28, .4]],
  thua: [[0, 0, .75, 0], [3, 5, .34, .3], [5, 7, .28, .1]],
  ru: [[0, 0, .75, 0], [1, 3, .34, 0], [2, 5, .4, 0], [3, 2, .5, 0], [4, 5, .36, 0], [5, 3, .3, 0]],
  khong: [],
}
// ten, mota: chữ hiện ở bảng chọn. goc: âm của bậc 0; o: bước trong một ô nhịp; nhip: phách một phút (hai bước một phách)
// dan: [đoạn, bè hát, mức hăng 0..1]; bè: s sáo, n nhị, b bầu, t tranh, y tỳ bà, p phím điện. go: [tiếng, mẫu gõ, độ to, mức hăng từ đâu]
export const BAIMOI = {
  khaixuan: {
    ten: 'Khai xuân', mota: 'rộn ràng', goc: 62, thang: TRUONG, nhip: 122, o: 8, to: 0.75, vang: .3, dem: 'nhanh', damDem: 'g',
    doan: {
      N: ['........ ........ ........ ........', '0320'],
      A: ['5-567-6- 5-535--- 3-356-5- 3-2-1--- 5-567-6- 5-578--- 7-765-6- 5-----..', '03210340'],
      B: ['8-8-9-8- 7-5-7--- 6-6-7-6- 5-3-5--- 8-789-8- 7-578--- 6-765-3- 5-----..', '34234310'],
      C: ['3---5-6- 7-----5- 6---5-3- 2-----.. 3---5-6- 8-----7- 6-5-6-7- 5-----..', '01230140'],
    },
    dan: [['N', '', .4], ['A', 't', .5], ['A', 'ts', .75], ['B', 'sy', .85], ['C', 'n', .45], ['A', 'yt', .8], ['B', 'snt', 1], ['A', 'st', .9]],
    go: [['com1', 'x..x..x.', .5, .4], ['com2', '..x..x.x', .4, .4], ['com3', '......x.', .3, .8], ['phach', 'x.x.x.xx', .12, .45], ['trong', 'x.......', .28, .7], ['senh', '....x...', .12, .7]],
  },
  hoisong: {
    ten: 'Hội làng ven sông', mota: 'hội hè, có nhị', goc: 60, thang: BAC, nhip: 108, o: 8, to: 0.68, vang: .3, dem: 'hoi', damDem: 'g',
    doan: {
      N: ['........ ........ ........ ........', '0230'],
      A: ['5--54-3- 4-5-7--- 5--54-3- 2-3-2--- 2--23-4- 5-4-3--- 4-321-2- 0-----..', '02310230'],
      B: ['7--78-7- 5-7-8--- 9-875-7- 5-----.. 5-457-5- 4-2-4--- 3-2-3-5- 5-----..', '23402130'],
      C: ['8---7-8- 9---8--- 7---5-4- 5-----.. 4---5-7- 8---7--- 5-4-2-4- 5-----..', '30214230'],
    },
    dan: [['N', '', .5], ['A', 'n', .55], ['A', 'ns', .75], ['B', 'st', .85], ['C', 'n', .5], ['B', 'nsy', 1], ['A', 'ys', .85], ['B', 'nst', 1]],
    go: [['trong', 'x.....x.', .42, .4], ['de1', '..xx.x..', .34, .5], ['de2', 'x..x..x.', .2, .3], ['com1', '....x..x', .36, .7], ['bat', 'x.......', .1, .8], ['loan', '...x...x', .14, .4]],
  },
  giaothua: {
    ten: 'Phút giao thừa', mota: 'dâng dần', goc: 57, thang: NAM, nhip: 66, o: 8, to: 0.65, vang: .5, dem: 'rai', damDem: 't',
    doan: {
      N: ['........ ........', '00'],
      A: ['5-----6- 7---5--- 8---7-6- 7-----.. 5-----4- 3---5--- 4-3-2-3- 5-----..', '02430230'],
      B: ['8-----9- a---8--- 9-8-7-8- 7-----.. 8---7-6- 5---7--- 6-5-4-3- 5-----..', '02430230'],
      C: ['7---8-a- b---a--- 8---7-8- 6-----.. 7---8-7- 5---4-3- 4---2-1- 0-----..', '34213210'],
    },
    dan: [['N', '', .1], ['A', 'b', .15], ['A', 'bt', .35], ['B', 'n', .5], ['C', 'bs', .55], ['B', 'nst', .85], ['A', 'sb', .4]],
    go: [['dai', 'x.......', .3, 0, 4], ['trong', 'x...x...', .3, .5], ['com3', '....x.x.', .2, .5], ['bat', 'x.......', .1, .8, 2], ['mo', '......x.', .12, .3]],
  },
  khoibep: {
    ten: 'Khói bếp chiều', mota: 'êm', goc: 65, thang: TRUONG, nhip: 74, o: 8, to: 1.4, vang: .36, dem: 'rai', damDem: 't',
    doan: {
      N: ['........ ........ ........ ........', '0430'],
      A: ['..5-6-7- 8---7-5- 6---5-3- 5-----.. ..3-5-6- 7---6-5- 3---2-1- 2-----..', '04320413'],
      B: ['..8-7-8- a---8-7- 8---7-5- 6-----.. ..5-6-8- 7---5-3- 2---3-1- 0-----..', '30240310'],
    },
    dan: [['N', '', .3], ['A', 's', .4], ['A', 't', .5], ['B', 's', .6], ['A', 'b', .4], ['B', 'st', .65], ['A', 'sb', .45]],
    go: [['loan', '....x...', .07, .5], ['com3', 'x.......', .14, .55]],
  },
  huongtram: {
    ten: 'Nén hương trầm', mota: 'chuông chùa', goc: 50, thang: NAM, nhip: 46, o: 8, to: 0.62, vang: .62, dem: 'thua', damDem: 't',
    doan: {
      N: ['........ ........', '00'],
      A: ['5------- 6---5-4- 3-----.. ........ 4---5-3- 2------- 3---2-1- 0-----..', '03200310'],
      B: ['7------- 8---7-5- 6------- 5-----.. 4-----5- 3---1--- 2-----.. ........', '24303120'],
    },
    dan: [['N', '', .1], ['A', 'b', .2], ['B', 'n', .3], ['N', '', .2], ['A', 'nb', .35], ['B', 'b', .3]],
    go: [['dai', 'x.......', .34, 0, 4], ['mo', '....x...', .12, .15], ['chuong', '......x.', .06, .3, 2]],
  },
  quannuoc: {
    ten: 'Quán nước đêm xuân', mota: 'lofi', goc: 60, thang: TRUONG, nhip: 76, o: 8, lech: .17, to: 0.65, vang: .24, dem: 'khong', nen: ['dia', .22], tram: 1,
    // hợp âm mỗi ô nhịp, nửa cung tính từ goc
    hopam: { I: [-12, 4, 7, 11, 14], v: [-15, 0, 4, 7, 11], i: [-10, 5, 9, 12, 16], V: [-17, 5, 9, 12, 14] },
    doan: {
      N: ['........ ........ ........ ........', 'IviV'],
      A: ['..5-7-8- 7-5---.. ..3-5-6- 5------. ..5-7-8- a-8---.. 7-5-3-5- 2------.', 'IviVIviV'],
      B: ['8-7-8-a- 8---7--- 5-6-7-6- 5------. 3-5-6-8- 7---5--- 3-2-3-5- 5------.', 'viIVviIV'],
    },
    dan: [['N', '', .3], ['A', 't', .6], ['A', 'p', .6], ['B', 's', .75], ['N', '', .5], ['A', 'ty', .7], ['B', 'b', .7]],
    go: [['kk', 'x..x..x.', .5, .4], ['sn', '..x...x.', .22, .4], ['hh', 'x.xxx.xx', .1, .4], ['loan', '.....x..', .07, .6]],
  },
  muaxuan: {
    ten: 'Mưa bụi ngoài hiên', mota: 'lofi, sáo', goc: 58, thang: NAM, nhip: 68, o: 8, lech: .14, to: 0.68, vang: .34, dem: 'khong', nen: ['mua', .3], tram: 1,
    hopam: { i: [-12, 3, 7, 10, 14], M: [-16, 3, 8, 12, 15], T: [-9, 3, 7, 10, 14], B: [-14, 5, 8, 10, 14] },
    doan: {
      N: ['........ ........ ........ ........', 'iMTB'],
      A: ['7---5-7- 8---7--- 5---4-5- 3------. 5---4-3- 4---5--- 3-2-3-4- 5------.', 'iMTBiMTB'],
      B: ['a---8-a- b---a-8- 7---8-7- 5------. 8---7-5- 7---5-4- 3---4-2- 0------.', 'MTBiMTBi'],
    },
    dan: [['N', '', .3], ['A', 's', .5], ['A', 't', .6], ['B', 's', .7], ['N', '', .4], ['A', 'b', .55], ['B', 'st', .7]],
    go: [['kk', 'x....x..', .46, .45], ['sn', '....x...', .2, .45], ['hh', '..x...xx', .08, .45]],
  },
  chosom: {
    ten: 'Phiên chợ sớm', mota: 'tỳ bà, nhanh', goc: 62, thang: BAC, nhip: 128, o: 8, to: 0.95, vang: .24, dem: 'hoi', damDem: 'g',
    doan: {
      N: ['........ ........', '02'],
      A: ['55575-75 8-7-5--- 44454-54 7-5-4--- 33343-43 5-4-3--- 2-345-43 5-----..', '02413120'],
      B: ['8-98757- 5-7-8--- 7-87545- 4-5-7--- 5-75432- 3-4-5--- 2345432- 0-----..', '30240210'],
      C: ['5---7-5- 4---2--- 3---5-4- 2-----.. 5---7-8- 7---5--- 4-5-4-2- 5-----..', '02310230'],
    },
    dan: [['N', '', .5], ['A', 'y', .6], ['A', 'ys', .8], ['B', 'y', .75], ['C', 'n', .5], ['A', 'yt', .85], ['B', 'yst', 1], ['A', 'ys', .8]],
    go: [['phach', 'x.xxx.x.', .15, .3], ['com2', '..x...x.', .4, .5], ['com1', 'x...x..x', .42, .5], ['de2', '...x..x.', .16, .7], ['senh', 'x...x...', .12, .75]],
  },
  aoi: {
    ten: 'À ơi bên cửa', mota: 'hát ru, nhịp sáu', goc: 62, thang: BAC, nhip: 84, o: 6, to: 0.55, vang: .44, dem: 'ru', damDem: 't',
    doan: {
      N: ['...... ...... ...... ......', '0230'],
      A: ['5--7-5 4----- 5--4-2 3---.. 5--7-5 7----- 8--7-5 4---.. 5--4-2 4----- 2--1-2 0---..', '023102230120'],
      B: ['7--8-7 9----- 8--7-5 7---.. 5--7-4 5----- 4--2-1 0---..', '24320210'],
    },
    dan: [['N', '', .3], ['A', 'b', .35], ['B', 's', .45], ['A', 'sb', .5], ['N', '', .3], ['B', 'n', .45], ['A', 'b', .35]],
    go: [['loan', '...x..', .06, .4], ['chuong', 'x.....', .035, .3, 4]],
  },
  tronghoi: {
    ten: 'Trống hội xuân', mota: 'trống, sáo', goc: 65, thang: BAC, nhip: 106, o: 8, to: 0.45, vang: .3, dem: 'hoi', damDem: 'g',
    doan: {
      N: ['........ ........ ........ ........', '0020'],
      A: ['........ ........ 5-7-8--- 7-5-7--- ........ ........ 8-7-5-4- 5-----..', '00230020'],
      B: ['8-8-9-8- 7-5-7--- ........ ........ 5-5-7-5- 4-2-4--- 5-4-2-4- 5-----..', '32003210'],
    },
    dan: [['N', '', .5], ['A', 's', .7], ['B', 'sn', .85], ['N', '', .8], ['A', 'sy', .9], ['B', 'sn', 1]],
    go: [['trong', 'x..x..xx', .55, .3], ['com1', '.x..x...', .42, .4], ['com2', '..x..x.x', .36, .6], ['de1', 'x.xxx.xx', .24, .75], ['bat', 'x...x...', .1, .65], ['chieng', 'x.......', .24, .5, 2], ['de2', 'x.x.x.x.', .14, .3]],
  },
}

// Bè: k 'gay' nốt gảy từ kho mẫu, 'ngan' một dao động ngân liên tục. thap, cao: tầm âm đẹp; vang: phần gửi vào vang
const BE = {
  t: { k: 'gay', loai: 'tranh', thap: 62, cao: 86, to: .4, pan: -.32, vang: 1 },
  y: { k: 'gay', loai: 'tyba', thap: 60, cao: 84, to: .36, pan: .22, vang: .7 },
  b: { k: 'gay', loai: 'bau', thap: 57, cao: 79, to: .42, pan: -.05, vang: 1.2 },
  p: { k: 'gay', loai: 'phim', thap: 62, cao: 84, to: .3, pan: .12, vang: .8 },
  g: { k: 'gay', loai: 'nguyet', thap: 45, cao: 72, to: .34, pan: .12, vang: .6 },
  s: { k: 'ngan', thap: 72, cao: 93, to: .13, pan: .2, vang: 1.1 },
  n: { k: 'ngan', thap: 64, cao: 86, to: .12, pan: -.18, vang: 1 },
}
const bam = (a, b) => { let x = (a * 374761393 + b * 668265263) | 0; x = Math.imul(x ^ x >>> 13, 1274126177); return ((x ^ x >>> 16) >>> 0) / 4294967296 }

// Chơi một bản mới; cùng hình dạng với taoBan trong nhac.js
export const taoBanMoi = (ac, ra, ten, K, t0) => {
  const B = BAIMOI[ten], o = 60 / B.nhip / 2, M = khoDan(ac), bus = ac.createGain(), vang = layVang(ac), vVang = ac.createGain(), nut = []
  bus.gain.value = B.to; vVang.gain.value = B.vang; vang.connect(vVang).connect(bus); bus.connect(ra)
  const kenh = {}
  // mỗi bè một nút đặt trái phải và phần gửi vào vang
  const raBe = (ma, pan, gui) => {
    if (kenh[ma]) return kenh[ma]
    const g = ac.createGain(), v = ac.createGain()
    let x = g
    if (pan && ac.createStereoPanner) { const p = ac.createStereoPanner(); p.pan.value = pan; x = g.connect(p) }
    x.connect(bus); v.gain.value = gui; g.connect(v).connect(vang); nut.push(g, v)
    return kenh[ma] = g
  }
  const midi = b => B.goc + B.thang[b % 5] + 12 * Math.floor(b / 5)
  // trải các đoạn thành danh sách ô nhịp
  const O = []
  B.dan.forEach(([d, be, hang], i) => {
    const [c, r] = B.doan[d], cac = c.split(' '), lien = cac.join('')
    const ns = [...lien].filter(x => x !== '-' && x !== '.').map(x => midi(parseInt(x, 16))), tb = ns.length ? ns.reduce((a, b) => a + b, 0) / ns.length : 0
    // dời quãng tám để cả đoạn nằm giữa tầm âm của từng bè
    const doi = {}
    for (const m of be) { const giua = (BE[m].thap + BE[m].cao) / 2; doi[m] = 12 * Math.round((giua - 1 - tb) / 12) }
    cac.forEach((x, j) => O.push({ i, d, j, n: cac.length, lien, vt: j * B.o, be, doi, hang, r: r[j] }))
  })
  // giọng ngân: sáo có hơi thở, nhị có thùng đàn; mỗi bè một bộ nút dùng suốt bản
  const NGAN = {}
  const giong = ma => {
    if (NGAN[ma]) return NGAN[ma]
    const f = ac.createOscillator(), r = ac.createOscillator(), rg = ac.createGain(), g = ac.createGain(), hoi = ac.createBufferSource(), hf = ac.createBiquadFilter(), hg = ac.createGain(), dich = raBe(ma, BE[ma].pan, BE[ma].vang)
    f.frequency.value = 440; g.gain.value = 0; rg.gain.value = 0; r.frequency.value = ma === 's' ? 5 : 5.7; r.connect(rg).connect(f.detune)
    hoi.buffer = K.lay('xao'); hoi.loop = true; hf.type = 'bandpass'; hoi.connect(hf).connect(hg)
    if (ma === 's') {
      f.setPeriodicWave(ac.createPeriodicWave(new Float32Array(8), new Float32Array([0, 1, .34, .2, .05, .035, .012, .006])))
      hf.frequency.value = 2300; hf.Q.value = 1.1; hg.gain.value = .1; f.connect(g); hg.connect(g); g.connect(dich)
    } else {
      const im = new Float32Array(22), re = new Float32Array(22)
      for (let h = 1; h < 22; h++) im[h] = Math.pow(h, -1.05) * (h % 2 ? 1 : .85)
      f.setPeriodicWave(ac.createPeriodicWave(re, im)); hf.frequency.value = 3000; hf.Q.value = .8; hg.gain.value = .035
      let x = f
      for (const [fr, q, db] of [[480, 2.2, 7], [1180, 2.6, 8], [2700, 2.4, 5]]) { const p = ac.createBiquadFilter(); p.type = 'peaking'; p.frequency.value = fr; p.Q.value = q; p.gain.value = db; x = x.connect(p) }
      const lp = ac.createBiquadFilter(), hp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 4300; hp.type = 'highpass'; hp.frequency.value = 260
      x.connect(lp).connect(hp).connect(g); hg.connect(g); const k = ac.createGain(); k.gain.value = .55; g.connect(k).connect(dich)
    }
    for (const x of [f, r, hoi]) x.start(Math.max(t0, ac.currentTime))
    return NGAN[ma] = { f, r, rg, g, hoi, cu: 0, hetCu: 0 }
  }
  // một nốt ngân: vuốt vào, rung về cuối, láy ở nốt dài
  const ngan = (ma, m, t, l, v, lay, treo) => {
    const q = giong(ma), f = 440 * Math.pow(2, (m - 69) / 12), p = q.f.frequency, a = q.g.gain, nhi = ma === 'n', lien = q.cu && t - q.hetCu < .06
    if (lien && nhi) p.setTargetAtTime(f, t, .03)
    else if (treo) { p.setValueAtTime(440 * Math.pow(2, (treo - 69) / 12), t); p.setTargetAtTime(f, t + .055, .012) }
    else { p.setValueAtTime(f * (nhi ? .955 : .975), t); p.setTargetAtTime(f, t, nhi ? .035 : .02) }
    if (lay && l > o * 2.6) { const x = t + l * .5; p.setTargetAtTime(440 * Math.pow(2, (lay - 69) / 12), x, .01); p.setTargetAtTime(f, x + .085, .012) }
    q.cu = f; q.hetCu = t + l
    q.rg.gain.setValueAtTime(0, t); if (l > .28) q.rg.gain.linearRampToValueAtTime(l > .7 ? (nhi ? 30 : 24) : 9, t + Math.min(l * .75, .8))
    a.setTargetAtTime(v, t, nhi ? .045 : .03)
    if (l > .6) { a.setTargetAtTime(v * 1.16, t + l * .25, .18); a.setTargetAtTime(v * .7, t + l * .62, .2) }
    a.setTargetAtTime(lien || l > .5 ? v * .12 : 0, t + l * .92, .035); a.setTargetAtTime(0, t + l + .03, .04)
  }
  // nhấn dây: vào từ dưới, hoặc rung ở đuôi
  const nhan = (kieu, l) => (p, r, t) => {
    if (kieu === 1) { p.setValueAtTime(r * .89, t); p.setValueAtTime(r * .89, t + .05); p.linearRampToValueAtTime(r, t + .13) }
    else if (kieu === 2) { p.setValueAtTime(r, t); const n = Math.min(9, Math.floor((l - .3) * 5.4)); for (let i = 0; i < n; i++) p.linearRampToValueAtTime(r * (i % 2 ? 1 : 1.022), t + .3 + (i + 1) * .092) }
    else if (kieu === 3) { p.setValueAtTime(r, t + l * .45); p.linearRampToValueAtTime(r * 1.122, t + l * .45 + .1); p.linearRampToValueAtTime(r, t + l * .45 + .24) }
  }
  // bầu trượt cần từ nốt trước sang và rung nhẹ
  let bauCu = 0
  const canBau = (m, l) => (p, r, t) => {
    const cu = bauCu && Math.abs(bauCu - m) < 8 ? r * Math.pow(2, (bauCu - m) / 12) : r * .944
    p.setValueAtTime(cu, t); p.setValueAtTime(cu, t + .03); p.linearRampToValueAtTime(r, t + .12)
    const n = Math.min(12, Math.floor((l - .35) * 5.2) * 2)
    for (let i = 0; i < n; i++) p.linearRampToValueAtTime(r * (i % 2 ? .992 : 1.011), t + .35 + (i + 1) * .095)
  }
  const gay = (ma, m, t, v, uon) => { const d = BE[ma]; return M.gay(d.loai, m, t, v * d.to, raBe(ma, d.pan, d.vang), uon) }

  // làm sẵn mọi nốt mẫu cần dùng, từng ít một, xong mới bắt đầu
  const CAN = new Set()
  for (const x of O) {
    for (const ma of x.be) if (BE[ma].k === 'gay') for (const c of x.lien) if (c !== '-' && c !== '.') CAN.add(BE[ma].loai + '|' + M.neo(BE[ma].loai, midi(parseInt(c, 16)) + x.doi[ma]))
    if (B.hopam) { const h = B.hopam[x.r]; CAN.add('tram|' + M.neo('tram', B.goc + h[0])); for (const q of h.slice(1)) CAN.add('phim|' + M.neo('phim', B.goc + q)) }
    else for (const [, b] of DEM[B.dem]) CAN.add(BE[B.damDem].loai + '|' + M.neo(BE[B.damDem].loai, midi(+x.r + b) - 12))
  }
  if (B.dan.some(d => d[1].includes('t')) || B.damDem === 't') for (let m = 60; m < 92; m += 5) CAN.add('tranh|' + M.neo('tranh', m))
  const VIEC = [...CAN].map(x => { const [l, m] = x.split('|'); return () => M.san(l, +m) })
  for (const g of B.go) VIEC.push(() => K.lay(g[0]))
  if (B.nen) VIEC.push(() => K.lay(B.nen[0]))
  let het = false, hen = 0, tn = t0, c = 0, vong = 0, nenS = null
  const san = (ms = 1e9) => { const t = performance.now(); while (VIEC.length) { VIEC.pop()(); if (performance.now() - t > ms) return !VIEC.length } return true }
  const sanDan = () => { if (!het && !san(4)) window.setTimeout(sanDan, 16) }

  const batNen = t => { if (!B.nen || nenS) return; nenS = ac.createBufferSource(); nenS.buffer = K.lay(B.nen[0]); nenS.loop = true; const g = ac.createGain(); g.gain.value = B.nen[1]; nenS.connect(g).connect(bus); nenS.start(t); nut.push(g) }
  // tranh vuốt á: chạy nhanh qua các dây để mở đoạn
  const vuot = (t, len, v) => { for (let i = 0; i < 9; i++) gay('t', midi(len ? 4 + i : 13 - i), t + i * .038, v * (.35 + .05 * i)) }

  // xếp một bước nhạc
  const motBuoc = () => {
    const x = O[Math.floor(c / B.o)], oo = c % B.o, r1 = bam(c, vong + 1), r2 = bam(c, vong + 77), le = oo % 2 ? (B.lech || .02) * o * 2 : 0, t = tn + le + r1 * .01, hg = x.hang
    const cau = Math.sin(Math.PI * (x.j + oo / B.o) / x.n), nhe = .82 + .22 * cau, manh = (oo === 0 ? 1 : oo === B.o / 2 ? .9 : .78) * nhe
    // giai điệu, nhiều bè cùng hát mỗi bè một lối tô điểm
    const vt = x.vt + oo, k = x.lien[vt]
    if (k !== '-' && k !== '.') {
      let l = 1
      while (vt + l < x.lien.length && x.lien[vt + l] === '-') l++
      const bac = parseInt(k, 16), L = l * o, be = vong % 2 && x.be.length > 1 ? [...x.be].reverse().join('') : x.be
      ;[...be].forEach((ma, thu) => {
        const m = midi(bac) + x.doi[ma], tren = midi(bac + 1) + x.doi[ma], duoi = midi(Math.max(0, bac - 1)) + x.doi[ma], v = manh * (thu ? .72 : 1), tt = t + thu * .012, q = bam(c * 3 + thu, vong + 9)
        if (BE[ma].k === 'ngan') { ngan(ma, m, tt, L, BE[ma].to * v, q > .45 ? tren : 0, oo % 4 === 0 && q < .3 ? (q < .15 ? tren : duoi) : 0); return }
        if (ma === 'b') { gay('b', m, tt, v, canBau(m, L)); bauCu = m; return }
        gay(ma, m, tt, v, nhan(l >= 3 ? (q < .4 ? 2 : q < .7 ? 1 : 3) : l >= 2 && q > .82 ? 1 : 0, L))
        // tỳ bà vê nốt dài, tranh nhắc quãng tám hoặc rung ngón
        if (ma === 'y' && l >= 3) for (let i = 1; i < l * 2 - 1; i++) gay('y', m, tt + i * o / 2, v * (.36 + .22 * i / l / 2))
        else if (ma === 't' && l >= 4 && !thu) { if (q > .5) gay('t', m - 12, tt + o * 2, v * .5); else for (let i = 0; i < 3; i++) gay('t', [m, tren, m][i], tt + o * (l - 1.5) + i * o / 2, v * .34) }
        else if ((ma === 't' || ma === 'y') && l === 2 && q < .28) gay(ma, q < .14 ? tren : duoi, tt + o * 1.5, v * .4)
      })
    }
    // đệm
    if (B.hopam) {
      const h = B.hopam[x.r]
      if (oo === 0) h.slice(1).forEach((q, i) => M.gay('phim', B.goc + q, t + i * .016, .1 * (.8 + .3 * hg), raBe('ha', -.1, .7)))
      if (oo === 5 && r2 < .6) h.slice(2).forEach((q, i) => M.gay('phim', B.goc + q, t + i * .012, .065, raBe('ha', -.1, .7)))
      if (B.tram && hg > .35 && (oo === 0 || oo === 3 && r1 < .7 || oo === 6 && r2 < .5)) M.gay('tram', B.goc + h[0] + (oo === 6 ? 12 : 0), t, oo ? .2 : .3, raBe('tr', 0, .1))
    } else for (const [q, b, v, tu] of DEM[B.dem]) if (q === oo && hg >= tu && (v > .4 || r1 < .85)) gay(B.damDem, midi(+x.r + b) - 12, t, v * (.5 + .35 * hg) * nhe)
    // bộ gõ; ô cuối đoạn gõ dồn
    for (const [tieng, mau, v, tu, cach] of B.go) if (mau[oo % mau.length] === 'x' && hg >= tu && !(cach && x.j % cach)) K.no(tieng, t, v * (.8 + .3 * r1) * (oo === 0 ? 1.1 : .95), raBe('go' + tieng, { phach: .35, loan: .3, com1: -.2, com2: -.28, de1: .24, senh: .3, hh: .2 }[tieng] || 0, tieng === 'dai' || tieng === 'mo' ? 1 : .4), .985 + .03 * r2)
    if (x.j === x.n - 1 && oo >= B.o - 3 && hg > .6 && O[Math.floor(c / B.o) + 1]) { const g = B.go.find(q => /com1|de1|trong/.test(q[0])); if (g) { K.no(g[0], t + o * .5, g[2] * .7, raBe('go' + g[0], 0, .4), 1.04); if (oo === B.o - 1) K.no('com2', t, .3, raBe('gocom2', -.28, .4)) } }
    if (x.j === 0 && oo === 0 && c && hg > .45 && CAN.has('tranh|60') && r2 < .75) vuot(t - .3, x.i % 2, .3 + .2 * hg)
    // chậm lại ở hai ô cuối bản
    const con = O.length * B.o - c
    tn += o * (con < B.o * 1.5 ? 1 + .22 * (1 - con / (B.o * 1.5)) : 1)
    if (++c >= O.length * B.o) { c = 0; vong++; tn += o * 4 }
  }
  const buoc = t => {
    if (het) return
    // khung ngừng gọi quá ba giây thì tự tắt; dựng ra bộ đệm để đo thì không cần
    window.clearTimeout(hen); if (!ac.startRendering) hen = window.setTimeout(() => tat(ac.currentTime, .2), 3000)
    if (VIEC.length) { tn = Math.max(tn, t + .25); return }
    batNen(Math.max(t, t0))
    if (tn < t - .05) tn = t + .08
    while (tn < t + 1.05) motBuoc()
  }
  const tat = (t, tau = .6) => {
    if (het) return
    het = true; window.clearTimeout(hen); bus.gain.setTargetAtTime(0, t, tau)
    for (const k in NGAN) for (const x of [NGAN[k].f, NGAN[k].r, NGAN[k].hoi]) x.stop(t + tau * 6)
    if (nenS) nenS.stop(t + tau * 6)
    window.setTimeout(() => { try { bus.disconnect(); vang.disconnect(); vVang.disconnect(); nut.forEach(x => x.disconnect()) } catch (e) { /* đã gỡ */ } }, tau * 6500 + 1500)
  }
  sanDan()
  // vong: số lượt đã chơi hết; dai: số giây một lượt; san: tính nốt mẫu ngay một lần (dùng khi đo)
  return { ten, bus, buoc, tat, san, dai: O.length * B.o * o, get vong() { return vong }, get het() { return het } }
}
