#!/bin/bash
# lai.sh <tệp ghi> <kịch bản> [ts]: chạy qua chup.sh; hết chỗ (75) thì đợi tiếp, mất WebGL thì chạy lại tối đa 3 lần. Bản game: $BAN
W=/home/hieulc/.cache/ve-lang-an-tet-tam; O=$1; k=$2; shift 2; n=0
while :; do CHUP=$W/choithu/choi.mjs $W/chup.sh ${BAN:-$W/kho} $W/choithu/$k.mjs "$@" > $O 2>&1; r=$?; [ $r = 75 ] && continue; grep -q "CONTEXT_LOST\|Shader Error 1282" $O || break; n=$((n+1)); echo "mất WebGL, lần $n" >> $O.lai; [ $n = 3 ] && break; done; echo "HET ma $r" >> $O
