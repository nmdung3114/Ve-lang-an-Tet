#!/bin/bash
# chup.sh <thư mục> <WxH> <truy vấn> "ten|js"...: tối đa 2 trình duyệt, chỉ mở khi RAM trống > 3,5 GB, mỗi cái nằm riêng một nhóm bộ nhớ (hết bộ nhớ thì chỉ nó bị tắt, không kéo theo VSCode)
W=/home/hieulc/.cache/ve-lang-an-tet-tam; t0=$SECONDS
while :; do
  if (( $(awk '/MemAvailable/{print int($2/1024)}' /proc/meminfo) > 3500 )); then
    for i in 1 2 $( (( $(awk '/MemAvailable/{print int($2/1024)}' /proc/meminfo) > 4600 )) && echo 3 ); do exec 9>$W/khoa$i; if flock -n 9; then
      systemd-run --user --scope -q --collect -p MemoryMax=2800M -p MemorySwapMax=400M timeout ${HAN:-170} node ${CHUP:-$W/chup.mjs} "$@"; exit; fi; done
  fi
  (( SECONDS - t0 > 420 )) && { echo "CHUA CHAY: máy đang thiếu bộ nhớ hoặc kín chỗ, đợi rồi gọi lại"; exit 75; }
  sleep 2
done
