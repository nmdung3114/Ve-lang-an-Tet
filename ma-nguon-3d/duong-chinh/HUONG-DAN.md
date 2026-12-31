# Hướng dẫn viết một chương cho "Về làng ăn Tết"

Trải nghiệm 3D trên trình duyệt (three.js r170), tái hiện không khí Tết của làng Gạo (Quả Linh, Vụ Bản). Người dùng chủ yếu chơi bằng **điện thoại xoay ngang 844x390**. Không thua, không chấm điểm, không bí ẩn. Mục tiêu là **không khí** và đúng phong tục làng. Mọi chữ trên màn hình là tiếng Việt có dấu, ngắn, ấm áp, không giảng giải, không emoji.

## Quy định
- Chỉ sửa **tệp chương được giao** (`cN.js`, được thêm tệp phụ `cN_*.js`). Không sửa tệp khác. Cần đổi khung chung thì ghi vào báo cáo.
- **Không dùng mạng** dưới mọi hình thức: không tải, không tìm kiếm, không npm, không mở máy chủ, không đưa gì lên đâu. Người dùng đang ở mạng công ty.
- Không đụng tới `/home/dungnguyen/Dung_Hinet`, git, hay tiến trình của người khác. Máy còn ít bộ nhớ (~2 GB): chỉ chạy trình duyệt qua `./chup.sh` bên dưới (đã có khoá để xếp hàng), mỗi lần dưới 90 giây.
- Tư liệu phong tục ở `/home/dungnguyen/LGAO/*.md` (đọc `00-DOC-TRUOC.md` trước). `[Bạn kể]` là đúng nhất. Không bịa phong tục, chữ Hán, lời khấn; chỗ nào tự thêm cho vui thì ghi rõ trong báo cáo. Ảnh thật dọc đường ở `/home/dungnguyen/LGAO/anh-duong-lang/`. Không đưa tên cửa hàng, số điện thoại, mặt người thật vào.
- Không ghi vào LGAO.

## Chạy thử
- `bash dong.sh` đóng gói ra `index.html` (báo lỗi cú pháp nếu có).
- `./chup.sh 844x390 "&dt" "ten1|ma js" "ten2|ma js"`: mở trang bằng card đồ hoạ, chạy lần lượt từng đoạn mã (async, có `L`=window.LANG, `D`=đoạn đêm 30, `q(id)`, `cho(ms)`), chụp `ten1.png`..., in [khung hình/giây, ..., giá trị trả về] và lỗi trang. `&dt` là chế độ điện thoại; bỏ đi là máy tính (dùng 1280x640). Đọc ảnh PNG để tự xem.
- Mở chương N: `document.querySelector('#muc button[data-i="N"]').click()` rồi `await cho(1500)`. Bấm nút việc: `q('viec').click()`. Dịch chuyển: `L.den1(s,d,yawDo)`. Trạng thái: `L.trang()`. Khung: `L.KB.k`.
- `python3 ghepdt.py xw.png a b c d` ghép nhiều ảnh 844x390 thành một tấm để xem.
- Mục tiêu tốc độ: ≥ 55 khung/giây ở `&dt` 844x390, ≥ 30 ở máy tính.

## Khung chương
```js
export const tao=k=>({ten:'Chợ Tết',mota:'Chọn đào, quất, lá dong',anDan:false, // true: ẩn người đi lại nền
  bat(){...}, buoc(dt){...}, tat(){...}})
```
`bat` có thể được gọi nhiều lần (chơi lại): phải đặt lại trạng thái. Dựng hình nặng một lần ở lần `bat` đầu, lần sau chỉ hiện lại. `tat` phải ẩn mọi thứ chương thêm vào (`nhom.visible=false`) và trả ánh sáng/đèn đã đổi (`k.den[i].userData.giu=0`, `k.anhSang()`).

Hàm trong `k`:
- `k.noi(chu,giay)` câu dẫn dưới màn hình (≤ 80 ký tự). `k.gio(chu)` chữ nhỏ góc trái (giờ, ngày). `k.viec(chu,ham)` nút vàng góc phải dưới, gọi mỗi khung được; `k.viec('')` ẩn. `k.chon(cauHoi,[{nhan,phu}],(i,m)=>{})` 2–4 lựa chọn. `k.haiNut('Trái','Phải',(ben,xuong)=>{})` hai nút to cho hai ngón cái (A/D trên bàn phím), `k.haiNut(null)` tắt. `k.thanh(0..1|null,chu)` thanh tiến độ. `k.man(ham)` tối màn, chạy hàm, sáng lại (chừng 1 giây). `k.ket(tieuDe,chu,[[nut,ham],...])` tấm kết chương; nút đầu nên là đoạn tiếp theo `()=>k.tiep(N)`, nút cuối `['Về màn đầu',()=>k.veDau()]`. Chuỗi: 1 Về làng → 2 Chợ Tết → 3 Giăng đèn → 4 Chiều 30 → 5 Đêm 30 (đã xong) → 6 Mùng 6 → 7 Hội làng.
- `k.diToi(s,d,yawDo,pitch)` đặt người chơi. `k.vt()` → `{s,d,yaw,huong,buoc}` (`huong` = góc thế giới; hướng nhìn là `(-sin huong, -cos huong)` theo x,z). `k.tuDi(bat,huong)` tự đi, huong 1 hoặc -1. `k.khoa=true` khoá đi lại (vẫn quay nhìn được). `k.may=dt=>{...}` tự điều khiển `k.cam` mỗi khung (đặt `k.cam.position`, `k.cam.lookAt`), đặt `null` để trả lại. `k.ngua(goc)` ngẩng nhìn từ từ. `k.datDem(true|false)`, `k.laDem()`.
- `k.sc` (scene), `k.cam`, `k.ren`, `k.T` (THREE), `k.D` (mọi thứ xuất từ `main.js`), `k.DT` (đang ở điện thoại → giảm chi tiết/số lượng), `k.gioU` (uniform thời gian giây), `k.he` HemisphereLight, `k.nang` DirectionalLight, `k.den` mảng PointLight dùng chung (4 ở điện thoại, 7 ở máy tính; muốn dùng đèn i thì đặt `k.den[i].userData.giu=1`, chỉnh `position,intensity,color,distance`; **không tạo thêm đèn mới** vì phải biên dịch lại shader). Ban ngày đèn điểm bị tắt.
- `k.am()` → null hoặc đối tượng âm thanh có `.trong(v)`, `.hoi()`, `.no(tre,v)`, `.rit(v)`; `k.loa()` → `{ac,ra}` để tự tổng hợp tiếng bằng WebAudio (nối vào `ra`, đỉnh ≤ 0.3). `k.moi={cho,nuoc,den,dem,ruoc,lua,im}` (0..1) để đổi tiếng nền: `ruoc` là nhạc rước (trống chiêng, sáo), `im:true` tắt đàn nền. Đặt `null` để trả lại.
- Pháo hoa: `k.D30.banLen(V(x,0,z),cao,co)`, `k.D30.phun(p,cao,soHat)`.

## Toạ độ và tuyến đường
Mét; x sang đông, z xuống nam, y lên. `D.pt(s,d,y)` điểm cách tâm đường `d` mét (dương = bên phải khi s tăng); `D.at(s)`→`[viTri,tiepTuyen]`.
- Tuyến 1, đường làng, s 0 (cuối làng) → 731 (ngã tư chợ). **Trái (d<0) là nhà, phải là sông tới s≈404, ao trước Đám Hát 404–553, từ 557 nhà hai bên.** Mặt nước y=-1.05, sông từ d=5 đến 16.5. Lòng đường |d|<2.45, vỉa hè tới -4.6 và 5.2. Mốc: Đền Tây 101 (cổng d=-6.2; đôi rồng đèn dưới sông d=11.6), cầu 4 s=166, nơi thờ có hồ 185, nhà văn hoá xóm Cuối 233, từ đường 253, ao sen 303, cầu 3 s=309, nhà văn hoá xóm Hát 381, cầu 2 xóm Bến 409, Đám Hát 477 (bến nhô ra ao d 4..15), cầu 1 xóm Đông 549, từ đường 599, chùa Gạo 672, chợ 640–728, cổng chào 722.
- Tuyến 2, đường Chợ Gạo, s = 1000 + mét, từ tây sang đông: trường cấp 3 s=1153 (bên phải, cổng lùi 20 m), lúa 1186–1318 (phải), UBND 1348 (trái), Đền Đông (phải, quanh 1495; khung riêng `window.MDEN`: x dương ra trước cổng, cổng ở x=0, hồ bán nguyệt x 5..13, tiền đường x≈-15), phố chợ 1434 trở đi, ngã tư 1634.
- Tuyến 3, cạnh Đền Đông, s = 2000 + mét: trường cấp 1 cổng s=2081 bên phải.
Người chơi chỉ đi được trong lòng đường và vỉa hè (d khoảng -3.4..4.2 ở tuyến 1; -5..5 tuyến 2).

## Dựng hình
Các hàm trong `D`: `mau1(()=>{...})` chạy các hàm dựng khối rồi trả mảng BufferGeometry (chỉ có position/normal/color/kh) → `D.mergeGeometries(...)` → `new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.85}))`. Bên trong dùng toạ độ cục bộ và: `box('tron',rong,cao,sau,x,y,z,mau)`, `limb('tron',A,B,r1,r2,mau,canh)` (thanh tròn), `ball('tron',p,r,mau,[sx,sy,sz],doPhan)`, `tube('tron',[diem],r,mau,n)`, `add('tron',geometry,mau)`, `nguoi(x,z,ry,{ao,quan,toc,dai:tóc dài,non:nón lá,k:cỡ,ngoi:1,di:1,y,hd:[[tay trái],[tay phải]],tay:1})` (người cao ~1.8, mặt nhìn +z khi ry=0, tay ở khoảng [±.29,.88,.08]), `xe(x,z,ry,mau,{ao,mu})` xe máy, `xd(...)` xe đạp, `quat(x,z,co)` cây quất, `dao(x,z,co)` cây đào, `chau`, `ghe`. **Phải** dùng 'tron' làm vật liệu khi ở trong mau1. `V(x,y,z)` tạo Vector3. Màu phát sáng: dùng MeshBasicMaterial riêng.
Đặt vật theo khung đường: vị trí `D.pt(s,d)`, góc quay để vật có +x quay ra đường (bên trái) lấy từ tiếp tuyến: `t=D.at(s)[1]; ry=Math.atan2(-t.z,... )` — dễ nhất là dùng ma trận: `new T.Matrix4().makeBasis(V(-t.z,0,t.x),V(0,1,0),V(-t.x,0,-t.z)).setPosition(p)` với +x sang phải đường, -z là chiều s tăng.
Vật lặp nhiều: InstancedMesh. Người bước đi: vật liệu `k.mDi` cùng thuộc tính `pha` (InstancedBufferAttribute 1 số, tăng theo bước; -1 là đứng yên), khuôn từ `mau1(()=>nguoi(...))` không đặt `di`. Xem `chay.js` (đoạn `LOAI`, `diChuyen`) và `dem30.js` (đoàn rước, lân, kiệu, dân đi theo) làm mẫu.
Không để người hoặc vật đứng che sát máy quay (ẩn khi cách < 1.2 m).

## Báo cáo cuối (ngắn)
Đường dẫn tệp, diễn biến chương, số khung/giây đo được, những gì tự thêm không có trong tư liệu, việc cần sửa ở khung chung, chỗ chưa chắc.

## Bổ sung khung mới (nút Quay lại, ví xu, bản đồ)
- `k.luu(ham, dau)`: ghi mốc để nút Quay lại lùi. `dau=true` là mốc đầu một chặng (gọi ngay khi vừa vào chặng), bỏ trống là mốc trước một việc (gọi ngay trước khi làm). `ham` phải đưa cảnh về đúng lúc đó. Khung tự xoá mốc khi vào đoạn mới. Đoạn phức tạp có thể tự viết `lui()` trả true/false.
- `taikhoan.js`: `nay()` người đang chơi `{ten,tien}`, `cong(n)` thêm xu vào ví, `bang()` mở bảng chọn người.
- Góc trên trái có bản đồ tròn, cạnh nó là nút Quay lại; chữ `k.gio` nằm dưới bản đồ. Góc trên phải là nút ba gạch, cạnh dưới phải là cột nút xe, vòng chọn, nhảy. Đừng đặt gì vào đó.
- Bố cục nút ở `giao_dien.js`. Đổi gì trên màn hình thì chạy `kiem_giao_dien.sh <thư mục ảnh>` (5 cỡ màn, phải ra 0 lỗi); thử nút: nạp `kiem_nut.js` rồi gọi `NT.het()`.

## Bổ sung 30/12/2026 (bản nâng cấp lớn)
- **Đóng gói:** `npm i` trong thư mục này một lần (three, esbuild), rồi `bash dong.sh`. Ra `index.html` (để thử) và `phathanh.html` (để phát hành).
- **Mở chương trong lúc thử:** `L.mo(N)` với N từ 1 đến 17. `L.GN.dat(1|3)` đổi góc nhìn. `L.DTD.S` là vị trí người chơi (x, z), `L.den1(s,d,yawĐộ)` dịch chuyển.
- **Người chơi đi theo toạ độ thế giới** (`di_tu_do.js`), không còn bị khoá vào dải đường. Tường và cây tự dò; muốn khai thêm thì dùng `dang_ky.js`:
  - `NEN` mặt cao (cầu, bậc, sàn), `NUOC` vùng nước, `CHAN` vật chặn, `KHONG_CHAN` lối luôn qua được. Đồ nhỏ không muốn chặn: đặt `userData.khongChan=true`.
  - `VIEC` nút việc khi đi dạo, `VONG` mục trong vòng tùy chọn, `CAI_DAT` mục cài đặt, `NOI_THEM` địa danh, `MOI_KHUNG` hàm gọi mỗi khung.
- **Tuyến 4** Phố Mới s = 3000 + mét, **tuyến 5** cuối làng ra vành đai s = 4000 + mét.
- **Dựng cảnh theo khu:** `lang_trai.js`, `lang_phai.js`, `lang_bo_kia.js` (đường làng), `nha_cho*.js` (chợ), `nghia_trang_ls.js`, `cuoi_lang.js`, `cau_tre.js`, `du_tre.js`, `uy_ban.js`, `den_dong.js`. Bảng nhà đối chiếu ảnh: `BANG-NHA.md`, `BANG-NHA-CHO.md`.
- **Trường học vào được:** `nha_truong.js` (tấm vân chung, bộ dựng dãy phòng nhiều tầng `dayNha`, lối đi theo tầng `LoiDi`), `lop_hoc.js` (đồ trong lớp, phòng tin, thư viện, trống), `truong_c3.js` (THPT), `truong_c1.js` (tiểu học).
- **Đồ vật dùng chung:** `do_vat.js` (xe, chậu cây, bàn ghế nhựa, cốc nước, điếu cày…). `voiMuc(1, …)` dựng bản nhẹ cho đồ đứng xa.
- **Cồn Chùa:** `con_chua_so.js` (chỗ từng ngôi mộ, lô, lối đi), `con_chua.js` (hình; dùng chung cho đi dạo và chương 8).
- **Màn ngắn khi đi dạo:** `man_nho.js` (vào ra màn, máy quay); `chuot_dong.js` + `chuot_do.js` bắt chuột đồng; `hoang_cau.js` Hoàng ngồi câu.
- **Hàng quán:** `hang_rong.js` năm hàng (khu dựng gần, nút việc, nơi đến); `hang_man.js` khung màn; `hang_choi.js` bánh rán, xiên, chè; `hang_bong.js` bóng, pháo bông cầm tay; `hang_hoa.js` hoa đăng thả ao; `hang_hinh.js` hình khối; `hang_ve.js` hình nhỏ trong kho đồ.
- **Nhân vật chính:** `nhan_vat.js`, `quan_ao.js` (đồ mặc), `do_cam.js` (đồ cầm), `tu_do.js` (tủ đồ), `thuoc_la.js`.
- **Chợ Viềng (chương 17):** `c17.js` mạch chuyện, `c17_cho.js` khu chợ (x 744..918, z 530..636), `c17_duong.js` đường đêm (tới x 1400), `c17_dam.js` đám đông và dòng xe, `c17_lai.js` lái xe trên đường cho sẵn (dùng lại được: `k.lai`, `k.nguoiXe`), `c17_xay.js` tấm vân và nướng đèn, `c17_cay.js` món mua và cây đặt trước ngõ. Tư liệu ở `CHO-VIENG.md`. Hai khu chỉ dựng khi đang trong chương.
- **Sâm lốc:** `sam_loc_luat.js` luật, `sam_loc_may.js` máy đánh, `sam_loc.js` bàn chơi. Kiểm luật: `node kiem_sam_loc.mjs`.
- **Mở chương:** thêm cảnh máy quay trong `mo_chuong_ds.js`; làm lại ảnh bìa bằng `lam_bia.py`.
- **Toàn cảnh:** `toancanh*.js` tự lấy nhà, cây từ cảnh thật nên đổi làng thì toàn cảnh đổi theo.
- Tệp `*.cu.js`, `*.v2.js`, `gd.js` là bản cũ giữ lại, không được đóng gói.
- **Bộ nhớ (`bo_nho.js`, `muc_may.js`):** hình khối và ảnh vân tự gói nén, ở xa hoặc đang ẩn thì tự rời card đồ hoạ, tới gần tự bung lại; tệp cảnh không phải làm gì. Cần giữ nguyên một vật: `userData.giuBoNho=true`. Đừng giữ riêng canvas hay mảng đỉnh trong biến sau khi dựng xong. Xem số: `L.soBoNho()`; tắt để so sánh: `?khongnen`; ép mức nhẹ: `?nhe=0|1|2`; thử vào lại sau khi văng: `?co&vaolai`.
- **Chụp ảnh, sổ kỷ niệm:** `anh_chup.js` màn chụp, `so_ky_niem.js` cuốn sổ và màn xem ảnh, `anh_kho.js` cất ảnh trong máy (IndexedDB `lang-gao-anh`, tối đa 60), `anh_moc.js` danh sách mốc (thêm mốc thì sửa ở đây; tệp này được nạp sớm nên không được import tệp dựng cảnh). `lop.js`: màn nào phủ lên trò chơi thì gọi `moLop({dong})` để Escape và nút quay lại của máy đóng được. Kiểm: `CHUP=$PWD/kiem_ky_niem.mjs ../chup.sh $PWD <thoat|luu|chan|chan2|nho|boc|moc|du>`.
