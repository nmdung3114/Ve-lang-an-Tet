// Sổ đăng ký chung: các phần của game ghi vào đây để khung (chay.js) dùng, khỏi phải sửa chéo tệp của nhau
export const NEN=[]        // mặt đi được không nằm ở y=0 (cầu, sàn, bậc, đảo): {x0,z0,x1,z1,cao(x,z)->số hoặc null}
export const NUOC=[]       // vùng nước không lội được, trừ chỗ có NEN: {hinh:[[x,z],...]}
export const CHAN=[]       // vật chặn khai thêm: {x,z,r} hoặc {hinh:[[x,z],...]}; tường nhà, cây trong B được khung tự dò
export const KHONG_CHAN=[] // vùng luôn đi qua được dù có hình khối (cổng, mái hiên): {x0,z0,x1,z1}
export const DI_XA=[]      // vùng dựng sâu, đi xa đường hơn mức thường: {x0,z0,x1,z1}
export const VIEC=[]       // nút việc khi đi dạo: {gan(s,d,p)->bool, chu:'...' hoặc ()=>'...', lam(k)}
export const VONG=[]       // mục trong vòng tùy chọn: {ma,ten,nhom:'cam'|'lam'|'khac',hinh(c,w){vẽ canvas 2D},co?:()=>bool,lam(ctx)}
export const MOI_KHUNG=[]  // hàm gọi mỗi khung: (dt,ctx)
export const CAI_DAT=[]    // mục cài đặt: {ma,ten,mo()} mở bảng riêng, hoặc {ma,ten,luaChon:['...'],lay()->i,dat(i)}
export const NOI_THEM=[]   // nơi thêm vào bản đồ và DIA: {ten,s,d,y,nhom}
export const NV={v:null}   // nhân vật chính, nhan_vat.js gán vào đây (xem hợp đồng)
