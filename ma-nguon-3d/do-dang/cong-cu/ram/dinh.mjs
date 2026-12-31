// dinh.mjs <thư mục> <truy vấn>: vẽ đường bộ nhớ thật (RSS riêng) của trang theo thời gian lúc mở, kèm việc đang chạy; đếm canvas còn sống
import {createRequire} from 'module';import path from 'path';import fs from 'fs'
const {chromium}=createRequire('/home/hieulc/.cache/ve-lang-an-tet-tam/goi/x.js')('playwright-core'),[,,dir,q,tep='index.html',js='']=process.argv
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',headless:true,args:['--use-angle=gl-egl','--ignore-gpu-blocklist','--enable-gpu','--mute-audio','--js-flags=--expose-gc']})
const c=await b.newContext({viewport:{width:844,height:390},deviceScaleFactor:2,hasTouch:true}),p=await c.newPage()
await p.addInitScript(()=>{const D=[],t0=document.createElement.bind(document);window.__cv=D;document.createElement=(n,...a)=>{const e=t0(n,...a);if(n==='canvas')D.push([new WeakRef(e),(new Error().stack.split('\n').slice(2,5).join('<').replace(/https?:|file:|\/home[^:]*/g,''))]);return e}
 let u=0,m=0;window.__buf=()=>[u,m];for(const N of['Float32Array','Uint8Array','Uint16Array','Uint32Array']){}})
const s=await b.newBrowserCDPSession(),R=async()=>{const x=await s.send('SystemInfo.getProcessInfo');return x.processInfo.filter(i=>i.type==='renderer').map(i=>i.id)}
const mem=pid=>{try{const t=fs.readFileSync(`/proc/${pid}/status`,'utf8');return +/RssAnon:\s+(\d+)/.exec(t)[1]/1024}catch(e){return 0}}
const T0=Date.now(),L=[];p.on('console',m=>L.push([Date.now()-T0,'>> '+m.text().slice(0,140)]))
let on=1;(async()=>{while(on){const P=await R().catch(()=>[]);L.push([Date.now()-T0,Math.round(Math.max(0,...P.map(mem)))]);await new Promise(k=>setTimeout(k,60))}})()
await p.goto('file://'+path.resolve(dir)+'/'+tep+'?co'+q);let f=p;if(tep!=='index.html'){await p.waitForTimeout(1500);f=p.frames().find(x=>x!==p.mainFrame())}
await f.waitForFunction(()=>window.LANG&&!document.getElementById('bat').disabled,null,{timeout:90000});L.push([Date.now()-T0,'>> xong màn đầu']);await p.waitForTimeout(6000);L.push([Date.now()-T0,'>> +6s'])
if(tep==='index.html'){const r=await f.evaluate(()=>{const G={};let t=0;for(const[w,k]of __cv){const e=w.deref();if(!e||e.width*e.height<4e3)continue;const z=e.width*e.height*4/1e6;t+=z;const h=k.replace(/\s+at /g,' ').slice(0,150);(G[h]=G[h]||[0,0,'']);G[h][0]++;G[h][1]+=z;G[h][2]=e.width+'x'+e.height}return[t.toFixed(1),Object.entries(G).sort((a,b)=>b[1][1]-a[1][1]).slice(0,14).map(([k,v])=>v[1].toFixed(1)+'MB x'+v[0]+' '+v[2]+' '+k)]});console.log('canvas còn sống MB',r[0]);console.log(r[1].join('\n'))}
await f.evaluate(()=>document.getElementById('dao').click());L.push([Date.now()-T0,'>> đi dạo']);await p.waitForTimeout(9000)
if(js){L.push([Date.now()-T0,'>> '+js.slice(0,60)]);await f.evaluate(async c=>{const L=window.LANG,q=i=>document.getElementById(i),cho=m=>new Promise(k=>setTimeout(k,m));await (0,eval)('(async(L,q,cho)=>{'+c+'})')(L,q,cho)},js)}
on=0;let cu=-99;for(const[t,v]of L){if(typeof v==='string'){console.log((t/1000).toFixed(2),v)}else if(Math.abs(v-cu)>35){console.log((t/1000).toFixed(2),v);cu=v}}
console.log('ĐỈNH',Math.max(...L.filter(x=>typeof x[1]==='number').map(x=>x[1])));await b.close()
