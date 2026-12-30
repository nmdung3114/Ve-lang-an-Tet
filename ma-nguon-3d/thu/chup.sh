#!/bin/bash
# xếp hàng để mỗi lúc chỉ một trình duyệt chạy
cd "$(dirname "$0")"; exec flock -w 400 /tmp/claude-1002/s/726779428209/scratchpad/trinhduyet.lock timeout 95 node gpu.mjs "$@"
