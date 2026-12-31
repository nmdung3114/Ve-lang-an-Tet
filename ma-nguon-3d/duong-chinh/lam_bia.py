#!/usr/bin/env python3
# Làm lại hình nhỏ cho các chương ở màn đầu: chụp cảnh trong đoạn mở đầu của chính game rồi thu nhỏ.
# Cách chạy: python3 lam_bia.py <lệnh chụp chup.sh> [số chương...]   ; ảnh ra bia/<chương>.webp
import json, subprocess, sys, tempfile, os
from PIL import Image
GOC = os.path.dirname(os.path.abspath(__file__))
# chương: (cảnh thứ mấy trong mo_chuong_ds.js, phần đường máy đi, tâm cắt theo chiều ngang, theo chiều dọc)
CANH = {1: (0, .6, .62, .4), 2: (0, .4, .5, .45), 3: (4, .5, .5, .5), 8: (2, .8, .55, .55), 4: (1, .8, .5, .4), 5: (0, .97, .5, .5), 11: (0, .5, .5, .4),
        9: (0, .7, .5, .5), 10: (0, .85, .52, .45), 6: (3, .85, .5, .5), 7: (0, .75, .42, .4), 12: (0, .4, .5, .45), 13: (0, .8, .5, .4), 14: (0, .8, .5, .5),
        15: (2, .9, .5, .5), 16: (0, .9, .5, .5), 17: (1, .85, .5, .5)}
TRUOC = {3: 3}   # cảnh phải dựng trước thì cảnh cần chụp mới đủ đồ (đèn đã đóng cầu dao)
W, H = 280, 140
chup = sys.argv[1]
for i in [int(x) for x in sys.argv[2:]] or CANH:
    j, u, cx, cy = CANH[i]
    js = ("q('dao').click();await cho(300);L.mo(%d);for(let i=0;i<80&&!(window.PHIM&&PHIM.may.pha==='quay');i++)await cho(100);for(const[j,u]of %s){PHIM.may.dung(j,u);"
          "for(let i=0;i<150&&!(PHIM.may.i===j&&PHIM.may.pha==='quay');i++)await cho(60)}q('mc').style.opacity=0;await cho(1500)") % (i, json.dumps(([[TRUOC[i], .5]] if i in TRUOC else []) + [[j, u]]))
    with tempfile.TemporaryDirectory() as t:
        subprocess.run([chup, GOC, '844x390', '&dt&md', 'bia|' + js], cwd=t, check=True, stdout=subprocess.DEVNULL)
        a = Image.open(t + '/bia.png').convert('RGB')
    w, h = 660, 330
    x, y = max(0, min(a.width - w, int(a.width * cx - w / 2))), max(0, min(a.height - h, int(a.height * cy - h / 2)))
    a.crop((x, y, x + w, y + h)).resize((W, H), Image.LANCZOS).save('%s/bia/%d.webp' % (GOC, i), quality=74, method=6)
    print(i, os.path.getsize('%s/bia/%d.webp' % (GOC, i)))
