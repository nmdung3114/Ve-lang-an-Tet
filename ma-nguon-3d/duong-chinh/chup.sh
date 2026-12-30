# mỗi tham số: ten|chuoi-truy-van
for a in "$@"; do n=${a%%|*}; q=${a#*|}; cat > sh_$n.mjs <<J
export default async p=>{const e=[];p.on('pageerror',x=>e.push(String(x).slice(0,300)));await p.setViewportSize({width:1920,height:1080});await p.goto('file://$PWD/index.html?$q');await p.waitForFunction(()=>document.title.startsWith('xong'),null,{timeout:75000}).catch(()=>{});await p.addStyleTag({content:'#dk,#ten,#mo,#can,#goi{display:none!important}'});await p.screenshot({path:'$n.png',timeout:60000});return [await p.title(),e]}
J
(timeout 100 node /home/dungnguyen/.claude/skills/browser-automation/browser.mjs about:blank --script ./sh_$n.mjs | tr '\n' ' ' | grep -oE 'script.*' | cut -c1-500) & done; wait
