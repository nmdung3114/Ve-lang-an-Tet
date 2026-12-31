// node chup.mjs <thư mục> <WxH> <truy vấn> "ten|js" ... ảnh ra $PWD. js có L,q,cho
import {createRequire} from 'module';import path from 'path';
const rq=createRequire('/home/hieulc/.cache/ve-lang-an-tet-tam/goi/x.js');const {chromium}=rq('playwright-core');
const [,,dir,w,q,...kb]=process.argv,[W,H]=w.split('x').map(Number);
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',headless:true,args:['--use-angle=gl-egl','--ignore-gpu-blocklist','--enable-gpu','--mute-audio','--autoplay-policy=no-user-gesture-required','--enable-precise-memory-info']});
const p=await b.newPage({viewport:{width:W,height:H}});const loi=[];p.on('pageerror',e=>loi.push(String(e).slice(0,300)));p.on('console',m=>m.type()==='error'&&loi.push('C:'+m.text().slice(0,300)));
const t0=Date.now();await p.goto('file://'+path.resolve(dir)+'/index.html?co'+q);
await p.waitForFunction(()=>window.LANG&&!document.getElementById('bat').disabled,null,{timeout:90000}).catch(e=>loi.push('khong mo duoc'));console.log('mo',((Date.now()-t0)/1000).toFixed(1)+'s');
for(const k of kb){const i=k.indexOf('|'),n=k.slice(0,i),c=k.slice(i+1);let r;try{r=await p.evaluate(async c=>{const L=window.LANG,D=L.D30,q=i=>document.getElementById(i),cho=ms=>new Promise(k=>setTimeout(k,ms));let f=0,o=1;const g=()=>{f++;o&&requestAnimationFrame(g)};const kq=await (0,eval)('(async(L,D,q,cho)=>{'+c+'})')(L,D,q,cho);const u=performance.now();g();await cho(1000);o=0;return{fps:Math.round(f*1000/(performance.now()-u)),kq}},c)}catch(e){r=String(e).slice(0,300)}
if(n[0]!=='_')await p.screenshot({path:n+'.png',timeout:60000});console.log(n,JSON.stringify(r))}
console.log('loi',JSON.stringify([...new Set(loi)]));await b.close()
