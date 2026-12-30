# Nhúng phông vào khung.html: đọc các tệp woff2 trong phong/, ghi thành một dòng <style id=phong> ngay trước thẻ <style> chính.
# Chạy lại khi đổi phông: python3 nhung_phong.py
import base64, re
CO = {'latin': 'U+0-FF,U+131,U+152-153,U+2BB-2BC,U+2C6,U+2DA,U+2DC,U+2002,U+2009,U+200B,U+2013-2014,U+2018-201A,U+201C-201E,U+2022,U+2026,U+2032-2033,U+2039-203A,U+2044,U+20AC,U+2122,U+2212,U+FEFF,U+FFFD',
      'vietnamese': 'U+102-103,U+110-111,U+128-129,U+168-169,U+1A0-1A1,U+1AF-1B0,U+300-301,U+303-304,U+306,U+308-309,U+31B,U+323,U+329,U+1EA0-1EF9,U+20AB'}
LOAI = [('Noto Serif', 'noto-serif', 700, '100 900'), ('Noto Sans', 'noto-sans', 400, '100 500'), ('Noto Sans', 'noto-sans', 700, '600 900')]
ra = '/* Noto Serif, Noto Sans: giấy phép OFL 1.1, xem phong/OFL-*.txt. Sinh bằng nhung_phong.py */'
for ten, tep, dam, khoang in LOAI:
    for tap, vung in CO.items():
        b = base64.b64encode(open(f'phong/{tep}-{tap}-{dam}-normal.woff2', 'rb').read()).decode()
        ra += f'@font-face{{font-family:"{ten}";font-weight:{khoang};font-display:block;src:url(data:font/woff2;base64,{b}) format("woff2");unicode-range:{vung}}}'
h = open('khung.html', encoding='utf8').read()
h = re.sub(r'<style id=phong>.*?</style>\n', '', h, flags=re.S)
h = h.replace('<style>:root{', f'<style id=phong>{ra}</style>\n<style>:root{{', 1)
open('khung.html', 'w', encoding='utf8').write(h)
print(len(ra) // 1024, 'KB')
