// Bốn người bạn trong game: đổi tên, giới tính, trang phục ở đúng chỗ này, mọi nơi khác đều lấy từ đây.
// Thủy, Vân là nữ [Bạn kể]. Ninh, Hoàng là nam: giả định, người dùng chưa nói; đổi "nu" thì đổi giọng nói, tóc và trang phục đổi ở cùng dòng.
// Bốn người bằng tuổi nhau, xưng "tớ", gọi "cậu" hoặc gọi tên.
export const BAN=[
  {ten:'Thủy',nu:1,net:'chac', // đầu têu, hay rủ rê, thương bạn; đánh bài chắc tay
    toiDi:{da:'#ecbd98',ao:'#c2283a',quan:'#2b2d38',kieu:'dai',k:.94,co:'khan',khan:'#f3e6d0'}},
  {ten:'Vân',nu:1,net:'tinh', // tỉnh bơ, nói câu nào trúng câu ấy; đánh bài tính kỹ
    toiDi:{da:'#e8b993',ao:'#e3b23c',quan:'#39404f',kieu:'buoc',k:.92,co:'len'},
    giangDen:{da:'#e6b48e',ao:'#e2a83c',quan:'#39404f',kieu:'buoc',co:'khan',khan:'#f0e6d6',k:.94},
    raDong:{da:'#e8b993',ao:'#b9566a',quan:'#39404f',kieu:'buoc',k:.92,kieuAo:'khoac',kieuQuan:'thethao',kieuGiay:'ung',giay:'#3a4a5c'}},
  {ten:'Ninh',nu:0,net:'quen', // đi làm xa mới về, hiền, hay quên
    toiDi:{da:'#d6a27c',ao:'#3a5a82',quan:'#23262e',phao:1,k:1.02},
    giangDen:{ao:'#b5382f',quan:'#2a3348',mu:'len',mauMu:'#e0d6c0',co:'len',phao:1},
    raDong:{da:'#d6a27c',ao:'#5a6a48',quan:'#3a3f4a',k:1.02,kieuAo:'bodoi',kieuQuan:'kaki',kieuGiay:'ung'}},
  {ten:'Hoàng',nu:0,net:'lieu', // ở nhà chăn vịt, hay đùa, thích chơi lớn
    toiDi:{da:'#cf9a70',ao:'#4a6a4a',quan:'#3a3630',k:1,co:'len',vien:'#d8c8a0',mu:'len',mauMu:'#8a3a2a'},
    cauCa:{da:'#cf9a70',ao:'#5b7f96',quan:'#3b4a63',k:1,kieuAo:'hoodie',kieuQuan:'bo',kieuGiay:'thethao',giay:'#e6e2d8',mu:'luoi',mauMu:'#2b3340'}}]
export const [THUY,VAN,NINH,HOANG]=BAN.map(b=>b.ten)
// cho phần tiếng nói biết ai giọng nữ, ai giọng nam
export const BAN_NU=BAN.filter(b=>b.nu).map(b=>b.ten),BAN_NAM=BAN.filter(b=>!b.nu).map(b=>b.ten)
// trang phục theo tên; mac: 'toiDi' (đi chơi tối), 'giangDen', 'raDong' (Ninh, Vân ra đồng bắt chuột), hoặc 'cauCa' (Hoàng ngồi câu ban ngày)
export const doCua=(ten,mac='toiDi')=>{const b=BAN.find(x=>x.ten===ten);return b[mac]||b.toiDi}
