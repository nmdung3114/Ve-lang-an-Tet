#!/bin/bash
# tatca.sh [góc 1|3] [các mục...]: chơi lại toàn bộ, mỗi mục một tệp ghi tc_<mục>.txt, cuối cùng in tóm tắt. Mục: 1 2 3 4 5 6 7a 7b 7c 8 9 10 11 12 13 14 quan san dao xe bo mo
W=/home/hieulc/.cache/ve-lang-an-tet-tam; cd $W/choithu/ra; G=${1:-3}; shift; L=../lai.sh; export HAN=${HAN:-420}
for m in ${@:-1 2 3 4 5 6 7a 7b 7c 8 9 10 11 12 13 14 quan san dao xe bo mo}; do O=$PWD/tc_$m.txt
case $m in 1|2|3|4|8|11|15|16) $L $O chuong $m ${CHON:-1} 3 $G;; 5) $L $O c5 $G;; 6) $L $O c6 $G dam;; 9) $L $O c9 0 3;; 7a) $L $O c7 dua,hat,co,bc,tan thang $G;; 7b) $L $O c7 cau,du,vit thang $G;; 7c) $L $O c7 lon,nieu,ga thang $G;; 10) $L $O c10 uong,vat,chuyen,xu,bac,anh,sam,hat,cau $G;; 12|13) $L $O c1213 $m $G;; 14) $L $O c14;; quan) $L $O quan $G ngay;; san) $L $O lensan;; dao) $L $O dao $G dentay damhat nhahat dendong chua nghiatrang du;; xe|bo) $L $O xemay $m;; mo) $L $O mo 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16;; esac
echo "== $m: $(grep -hE '^KẾT|tan hội|^ván|TỚI Phố|ĐI BỘ|đi tiếp|bước tiếp|KHÔNG|KẸT|HỎNG|LỖI TRANG|^== ' $O | cut -c1-150 | tail -4 | tr '\n' ' ')"; done
