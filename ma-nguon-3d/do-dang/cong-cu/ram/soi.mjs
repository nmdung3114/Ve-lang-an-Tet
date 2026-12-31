// soi.mjs <thư mục> <truy vấn> <js>...: bảng bộ nhớ thật của trang theo từng loại (memory-infra), sau mỗi đoạn js
import {createRequire} from 'module';import path from 'path'
const {chromium}=createRequire('/home/hieulc/.cache/ve-lang-an-tet-tam/goi/x.js')('playwright-core'),[,,dir,q,...kb]=process.argv
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',headless:true,args:['--use-angle=gl-egl','--ignore-gpu-blocklist','--enable-gpu','--mute-audio']})
const c=await b.newContext({viewport:{width:844,height:390},deviceScaleFactor:2,hasTouch:true}),p=await c.newPage(),loi=[];p.on('pageerror',e=>loi.push(String(e).slice(0,200)))
const s=await b.newBrowserCDPSession()
const dump=async ten=>{const ev=[];const on=e=>ev.push(...e.value);s.on('Tracing.dataCollected',on);await s.send('Tracing.start',{transferMode:'ReportEvents',traceConfig:{includedCategories:['disabled-by-default-memory-infra'],excludedCategories:['*'],memoryDumpConfig:{triggers:[]}}});
 await s.send('Tracing.requestMemoryDump',{deterministic:ten.includes('gc'),levelOfDetail:'detailed'});const x=new Promise(k=>s.once('Tracing.tracingComplete',k));await s.send('Tracing.end');await x;s.off('Tracing.dataCollected',on)
 const ten2={};for(const e of ev)if(e.name==='process_name')ten2[e.pid]=e.args.name
 const G={};for(const e of ev)if(e.ph==='v'){const d=e.args.dumps,o=G[e.pid]=G[e.pid]||{};if(d.process_totals)o.rss=parseInt(d.process_totals.resident_set_bytes||d.process_totals.private_footprint_bytes||0,16)/1e6;if(d.process_totals?.private_footprint_bytes)o.pf=parseInt(d.process_totals.private_footprint_bytes,16)/1e6;for(const[k,v]of Object.entries(d.allocators||{})){const z=v.attrs?.effective_size||v.attrs?.size;if(!z)continue;const t=k.split('/').slice(0,k.startsWith('v8')||k.startsWith('gpu')||k.startsWith('partition')?3:1).join('/');if(k.split('/').length===t.split('/').length)o[t]=(o[t]||0)+parseInt(z.value,16)/1e6}}
 console.log('## '+ten);for(const[pid,o]of Object.entries(G)){if((o.pf||o.rss||0)<120)continue;console.log(' '+(ten2[pid]||pid),'chung',(o.pf||0).toFixed(0),'rss',(o.rss||0).toFixed(0),Object.entries(o).filter(([k,v])=>v>4&&k!=='rss'&&k!=='pf').sort((a,b)=>b[1]-a[1]).slice(0,16).map(([k,v])=>k+' '+v.toFixed(0)).join(', '))}}
await p.goto('file://'+path.resolve(dir)+'/index.html?co'+q);await p.waitForFunction(()=>window.LANG&&!document.getElementById('bat').disabled,null,{timeout:90000});await p.waitForTimeout(4000);await dump('màn đầu gc')
for(const k of kb){await p.evaluate(async c=>{const L=window.LANG,q=i=>document.getElementById(i),cho=m=>new Promise(k=>setTimeout(k,m));await (0,eval)('(async(L,q,cho)=>{'+c+'})')(L,q,cho)},k);await dump(k.slice(0,40)+' gc')}
console.log('loi',loi);await b.close()
