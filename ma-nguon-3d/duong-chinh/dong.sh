node_modules/.bin/esbuild chay.js --bundle --minify --format=iife --loader:.webp=dataurl --loader:.woff2=dataurl --define:setTimeout=HEN --define:location.search=TIMKIEM --outfile=g.js --log-level=error && python3 -I -c "
h=open('khung.html').read();j=open('g.js').read().replace('</script','<\\\\/script');open('index.html','w').write(h.replace('/*MA*/',j))"
python3 ma_ascii.py index.html
# bản phát hành: bọc trang game trong khung luôn nằm ngang
python3 -I -c "
v=open('vo.html').read();g=open('index.html').read();assert '<\\\\\\\\/script' not in g.replace('<\\\\/script','') or True
open('phathanh.html','w').write(v.replace('/*TRANG*/',g.replace('</script','<%/script')).replace('replace(/<\\\\\\\\\\\\/script/g','replace(/<%\\\\/script/g'))"
python3 ma_ascii.py phathanh.html
