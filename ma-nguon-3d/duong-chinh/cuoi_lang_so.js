// Số đo khu cuối làng, lấy từ ảnh vệ tinh 10 và 11 (3,60 điểm ảnh một mét). Chỉ có số, không dựng hình.
// Khung riêng (a,b) tính bằng mét: +a chạy theo bờ bắc ao vuông về phía đông nam, +b chạy từ làng ra đồng.
// Cả khu được dời 19 m sang tây, 12 m xuống nam so với ảnh, để ngã ba khớp đầu đường làng sẵn có trong game.
const O=[-286.1,341.9],E1=[.841,.541],E2=[-.541,.841]
export const E={O,E1,E2}
// khung (a,b) sang toạ độ thế giới [x,z] và ngược lại
export const q=(a,b)=>[O[0]+E1[0]*a+E2[0]*b,O[1]+E1[1]*a+E2[1]*b]
export const nguoc=(x,z)=>[(x-O[0])*E1[0]+(z-O[1])*E1[1],(x-O[0])*E2[0]+(z-O[1])*E2[1]]
// tim đường: từ đầu đường làng cũ ra ngã giao vành đai 2
export const DUONG5=[[-5.6,-11.85],[-9.4,6],[-12.6,28],[-15.6,58],[-18.6,90],[-20.8,115],[-24.6,150],[-28,182],[-29.8,204],[-30.6,221],[-33,238],[-35,252]]
// đường nhỏ bên kia vành đai, chạy tiếp vào xóm ngoài đồng
export const DUONG_NGOAI=[[-33,238],[-36,257],[-39.1,303],[-43,360]]
// tim đường vành đai 2
export const VANH_DAI=[[-262,56],[-215,91],[-156.2,132.8],[-117.7,160.9],[-79.4,189.1],[-48.7,209],[-30,220.1],[16.2,249.9],[56.2,272],[100.8,297.8],[170,338],[230,373]]
// ----- bờ ao vuông, đi vòng theo chiều kim đồng hồ khi nhìn từ trên xuống
export const BO={
 bac:[[9,0],[108,0]],
 dong:[[108,0],[113,20],[120,50],[126,76]],
 nam:[[126,76],[125.6,81],[121,84.5],[90,86.5],[75,87.5],[51,88.5]],
 ngan:[[51,88.5],[51,67.5]],
 // từ đây là bờ đảo và dải bờ cây nối đảo với đường
 daoNam:[[51,67.5],[52,66.4],[66,66],[79,65.6]],
 daoDong:[[79,65.6],[82,62],[82.6,45],[81.6,26],[79,23]],
 daoBac:[[79,23],[60,22.6],[39,23.2]],
 daoTay:[[39,23.2],[36.4,26],[36,42],[36.4,54.5]],
 deBac:[[36.4,54.5],[33,57.2],[16,57.6],[0,58.2],[-8,57]],
 tay:[[-8,57],[-6.8,38],[-5.2,12]],
 gocTB:[[-5.2,12],[-1,9.6],[4,6.6],[9,0]]}
export const AO_LON=Object.values(BO).flatMap(l=>l.slice(0,-1))
// viền đảo khép kín (cạnh tây nam giáp dải bờ cây)
export const DAO=[...BO.daoBac,...BO.daoTay.slice(1),[37,60],[44,66],...BO.daoNam.slice(1),...BO.daoDong.slice(1,-1)]
export const AO_NHO=[[13,70],[14.4,65.6],[36,66],[45.4,68],[45.4,91],[12,92]]
export const AO_CA=[[-110,122],[-95,123],[-99,149],[-113,147]]
export const AO_NHA=[[-57,173],[-42,174],[-42.6,184.5],[-55,184]]
// ----- mương: dọc đường nhỏ bờ bắc ao; và mương phía tây chạy cạnh nhà góc ngã ba (tính theo s,d kéo thẳng từ đầu đường làng)
export const KENH_BAC=[[3,-9],[113.6,-9],[113.6,-6.4],[3,-6.4]]
export const KENH_BAC2=[[117.6,-9],[215,-9],[215,-6.4],[117.6,-6.4]]
const G=(s,d)=>[-5.6+.205*s+.976*d,-11.85-.98*s+.205*d]
export const gocLang=G
export const KENH_TAY=[G(-2.4,-5.4),G(-2.4,-52),G(-5.4,-52),G(-5.4,-5.4)]
// các hố phải khoét trên nền đất
export const HO=[AO_LON,AO_NHO,AO_CA,AO_NHA,KENH_BAC,KENH_BAC2,KENH_TAY]
// ----- cầu tre ra đảo: đầu cầu ở bờ bắc (vị trí phỏng đoán, ảnh vệ tinh không thấy cầu)
export const CAU={a:49.6,b0:-.5,b1:23.6}
export const TAM_DU=[58.6,43.5]
// chỗ sông làng dừng lại trước đường nhỏ bờ bắc
export const DAU_SONG=[4.8,7.1]
