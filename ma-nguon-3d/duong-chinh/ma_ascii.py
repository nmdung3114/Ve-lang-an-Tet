# Đổi mọi chữ có dấu trong tệp html đã đóng gói sang dạng thoát (html, css, js đều hiểu y như cũ).
# Trình duyệt giữ mã nguồn 1 byte mỗi chữ khi toàn chữ thường, còn dính một chữ có dấu là thành 2 byte: tiết kiệm gần 4 MB mỗi bản.
import re, sys
js = lambda t: re.sub(r'[^\x00-\x7f]', lambda m: ''.join('\\u%04x' % int.from_bytes(m[0].encode('utf-16-be')[i:i + 2], 'big') for i in range(0, len(m[0].encode('utf-16-be')), 2)), t)
css = lambda t: re.sub(r'[^\x00-\x7f]', lambda m: '\\%06x' % ord(m[0]), t)
def doi(h):
    r, i = [], 0
    for m in re.finditer(r'(<(style|script)\b[^>]*>)(.*?)(</\2>)', h, re.S):
        r += [html(h[i:m.start(3)]), (css if m[2] == 'style' else js)(m[3]), m[4]]; i = m.end()
    return ''.join(r) + html(h[i:])
html = lambda t: t.encode('ascii', 'xmlcharrefreplace').decode()
for f in sys.argv[1:]:
    h = doi(open(f, encoding='utf8').read()); h.encode('ascii'); open(f, 'w').write(h)
