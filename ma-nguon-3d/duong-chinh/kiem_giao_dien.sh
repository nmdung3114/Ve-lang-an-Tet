#!/bin/bash
# Kiểm chồng lấn ở nhiều cỡ màn: kiem_giao_dien.sh <thư mục ảnh> [cỡ...]; cuối cùng in các trạng thái có lỗi và tổng số.
# Cần chup.sh ở thư mục cha. Biến TT chọn bộ trạng thái: A (đi dạo, bảng), B (trong chương), C (trò có nút riêng)
G=$(cd "$(dirname "$0")" && pwd); R=$1; shift; CO=${@:-844x390 667x375 932x430 1024x768 1280x720}
K="_k|$(cat $G/kiem_giao_dien.js);localStorage.clear();${DAU:-};return 1"
DAO="_v|q('dao').click();await cho(1500);return 1"
A=("$DAO"
 "dao|L.den1(5100,0,0);await cho(1500);return KT.xem()"
 "viec|L.den1(L.P4.SQ,0,90);await cho(1800);return KT.xem()"
 "gom|q('gdm').click();await cho(400);return KT.xem()"
 "mo|q('gdm').click();await cho(5600);return [document.body.classList.contains('mornut'),KT.xem()]"
 "xe|L.den1(600,0,0);await cho(400);q('xmlen').click();await cho(1600);if(!document.body.classList.contains('dixe'))q('xmlen').click();await cho(1200);return [document.body.className,KT.xem()]"
 "vong0|q('xmlen').click();await cho(1500);L.VC.mo();document.querySelectorAll('#vch .the button')[0].click();await cho(300);return KT.xem()"
 "vong2|document.querySelectorAll('#vch .the button')[2].click();await cho(300);return KT.xem()"
 "bando|L.VC.dong();q('bdn').click();await cho(400);document.querySelectorAll('#bdl .ds button')[9].click();await cho(200);return KT.xem()"
 "bando2|q('bdl').querySelector('.ds').scrollTop=9999;await cho(300);return KT.xem()"
 "caidat|q('bddong').click();L.CDAT.mo();await cho(300);return KT.xem()"
 "caidat2|document.querySelector('#cdb .ds').scrollTop=9999;await cho(300);return KT.xem()"
 "amthanh|L.CDAT.dong();[...document.querySelectorAll('#cdb .dong')].find(x=>x.textContent.startsWith('Âm')).querySelector('button').click();await cho(400);return KT.xem()"
 "phao|document.querySelector('#bam .dong').click();L.den1(1290,0,0);await cho(300);L.VONG.find(v=>v.ma=='phao').lam(L.ctx?.()||{k:L.KB.k,s:600,d:0,p:L.DTD.S,huong:0});await cho(600);return KT.xem()"
 "thuoc|document.querySelector('#bph .xong')?.click();L.den1(L.P4.SQ,0,90);await cho(300);L.thuoc.hut('thuoc');await cho(7000);return [!!document.querySelector('.hutt.co'),KT.xem()]"
 "chup|L.thuoc.thoi();L.VC.vaoAnh();await cho(300);await cho(200);return KT.xem()"
 "chuptu|document.querySelector('#cha .tu').click();await cho(900);return KT.xem()"
 "so1|L.VC.raAnh();L.VONG.find(v=>v.ma=='so-ky-niem').lam();await cho(500);return KT.xem()"
 "so2|document.querySelector('#sokn [data-t=anh]').click();await cho(300);return KT.xem()"
 "so3|document.querySelector('#sokn [data-t=do]').click();await cho(300);const r=KT.xem();document.querySelector('#sokn .dg').click();return r"
 "toan|L.VC.raAnh();q('toan').click();for(let i=0;i<40&&!document.body.classList.contains('toancanh');i++)await cho(500);await cho(6000);return KT.xem()"
 "tudo|q('lui').click();await cho(1500);L.VONG.find(v=>v.ma=='tu_do').lam();await cho(1500);const R=[];for(const b of document.querySelectorAll('.tudo .cot button:not([data-l=kyniem])')){b.click();await cho(700);const r=KT.oDo();R.push(b.textContent+' '+r.so,...r.loi,...KT.xem())}document.querySelector('[data-l=dau]').click();await cho(900);return R"
 "tudonu|document.querySelector('.tudo [data-g=\"1\"]').click();const R=[];for(const b of document.querySelectorAll('.tudo .cot button:not([data-l=kyniem])')){b.click();await cho(700);const r=KT.oDo();R.push(b.textContent+' '+r.so,...r.loi,...KT.xem())}document.querySelector('[data-l=ao]').click();await cho(1500);return R"
)
CAU="Bà Tư hỏi: cháu về từ hôm nào, có mua được cành đào nào đẹp không?"
B=("$DAO" "_c|L.mo(2);await cho(2500);return document.body.className"
 "chuong|const k=L.KB.k;L.KB.cur.buoc=()=>{};k.khoa=false;k.may=null;k.dongChon();k.noi('$CAU',60);k.gio('Trưa 28 Tết, phiên chợ cuối năm');k.viec('Mua cành đào phai');await cho(400);return KT.xem()"
 "thanh|L.KB.k.thanh(.6,'Đã gói được 6 chiếc');await cho(300);return KT.xem()"
 "chon4|const k=L.KB.k;k.chon('$CAU',[{nhan:'Về từ sáng hai tám',phu:'Kể chuyện đi xe khách'},{nhan:'Hôm giăng đèn là có mặt rồi'},{nhan:'Bận nhà suốt, giờ mới ra được'},{nhan:'Cháu mới về',phu:'Hỏi thăm bà'}],()=>{});await cho(300);return KT.xem()"
 "chon2|const k=L.KB.k;k.chon('$CAU',[{nhan:'Vâng ạ'},{nhan:'Dạ chưa'}],()=>{});await cho(300);return KT.xem()"
 "hainut|const k=L.KB.k;k.dongChon();k.khoa=true;k.haiNut('Nghiêng trái','Nghiêng phải',()=>{});k.viec('Vồ');await cho(300);q('loi').classList.remove('co');k.viec('');await cho(900);return KT.xem()"
 "hainut2|const k=L.KB.k;k.noi('$CAU',60);await cho(900);return KT.xem()"
 "gomch|const k=L.KB.k;k.haiNut(null);k.khoa=false;q('gdm').click();await cho(500);return KT.xem()"
 "ket|const k=L.KB.k;q('gdm').click();k.ket('Hết phiên chợ','Tay xách nách mang, trời đã ngả chiều. Tối nay trước Đền Tây anh em hẹn nhau giăng đèn.',[['Sang đoạn Giăng đèn'],['Dạo thêm một vòng'],['Về màn đầu']]);await cho(400);return KT.xem()"
 "ruoc|L.mo(5);await cho(3500);return [document.body.className,KT.xem()]"
 "ruoc2|q('viec').click();await cho(5000);return [q('gio').textContent,KT.xem()]"
 "mung6|L.mo(6);await cho(3500);return [document.body.className,KT.xem()]"
 "mung6b|L.KB.k.theoDoan(true);await cho(500);return KT.xem()"
)
C=("$DAO" "bong|L.mo(14);await cho(3500);return KT.xem()"
 "bong2|const b=q('chon').querySelector('button')||q('viec');b.click();await cho(5000);return [q('sb').className,KT.xem()]"
 "cau|L.mo(16);await cho(4000);return KT.xem()"
 "cau2|q('viec').click();await cho(3000);const v=q('ngiu');return [v&&v.className,KT.xem()]"
 "cau3|document.querySelector('#chon.co button')?.click();for(let i=0;i<16&&!document.querySelector('#ngiu.co');i++){await cho(800);const v=q('viec');v.classList.contains('co')&&v.click();document.querySelector('#chon.co button')?.click()}await cho(400);return [!!document.querySelector('#ngiu.co'),KT.xem()]"
 "ongcong|L.mo(15);await cho(4000);return KT.xem()"
 "baucua|L.mo(7);await cho(3000);L.CH[7].den('bc');await cho(5500);return KT.xem()"
 "duathuyen|L.CH[7].den('san');await cho(5000);return KT.xem()"
 "aovuong|L.CH[7].den('ao');await cho(5000);return KT.xem()"
 "mung1|L.mo(9);await cho(4500);return KT.xem()"
 "chua|L.mo(11);await cho(4500);return KT.xem()"
 "pho|L.mo(12);await cho(4500);return KT.xem()"
 "taphoa|L.mo(13);await cho(4500);return KT.xem()"
)
D=("$DAO" "phomoi|L.mo(10);await cho(3500);return KT.xem()"
 "banuoc|L.CH[10].thu('ban');await cho(5000);return KT.xem()"
 "samloc|const b=[...document.querySelectorAll('#pmb button')].find(b=>/[Ss]âm|bài/.test(b.textContent));b?.click();for(let i=0;i<30&&!document.querySelector('#slb.co');i++){await cho(400);const c=document.querySelector('#chon.co button');c&&c.click()}await cho(5000);return [!!document.querySelector('#slb.co'),KT.xem()]"
 "samloc2|document.querySelector('#slb .sm.co button:last-child')?.click();for(let i=0;i<60&&!document.querySelector('#slb .ph button')?.offsetWidth;i++)await cho(400);await cho(600);return KT.xem()"
 "samluat|document.querySelector('#slb .lu')?.click();await cho(500);return KT.xem()"
 "goinuoc|L.KB.ra();await cho(300);q('lui').click();L.den1(L.P4.SQ,0,90);await cho(1500);q('viec').click();await cho(5000);return [q('viec').textContent,KT.xem()]"
 "thucdon|const b=[...document.querySelectorAll('#gnb button')].find(b=>/Gọi|menu|nước/i.test(b.textContent));b?.click();for(let i=0;i<20&&!document.querySelector('#pmm.co');i++){await cho(400);const c=document.querySelector('#chon.co button');c&&c.click()}await cho(400);return [!!document.querySelector('#pmm.co'),KT.xem()]"
)
# chạy lần lượt từng cái cho nhẹ máy; tệp đã xong (có dòng "loi") thì bỏ qua, muốn đo lại thì xóa thư mục ảnh
for c in $CO; do mkdir -p $R/$c; q="&dt"; case $c in 1280*|1440*|1920*) q="";; esac
 for b in ${TT:-A B C D}; do declare -n M=$b; f=$R/$c/$b.txt; for lan in 1 2 3 4; do grep -qs "^loi" $f && break; (cd $R/$c; $G/../chup.sh $G $c "$q" "$K" "${M[@]}" > $b.txt 2>&1); done; done; done
python3 -I - $R <<'P'
import glob,json,sys
F=sorted(glob.glob(sys.argv[1]+'/*/*.txt'));n=h=0
for f in F:
    T=open(f).read().splitlines()
    if not any(l.startswith('loi ') for l in T): print(f,'CHUA CHAY XONG');h+=1
    for l in T:
        t,_,r=l.partition(' ')
        if t=='mo' or t[:1]=='_' and 'Error' not in r: continue
        try: k=json.loads(r)
        except Exception: print(f,l[:300]);h+=1;continue
        if t!='loi':
            n+=1;k=k['kq'] if isinstance(k,dict) else k
            if t[:4]=='tudo' and isinstance(k,list): k=[x for x in k if not x.rsplit(' ',1)[-1].isdigit() or len(x)>14]
            if isinstance(k,list) and len(k)==2 and k[1]==[] and k[0] is not False: k=[]
        if k!=[]: print(f,t,json.dumps(k,ensure_ascii=False)[:500]);h+=1
print(len(F),'tệp',n,'trạng thái',h,'lỗi')
P
