// quay.mjs <thư mục game> <phần a|b|c> <tệp mp4 ra>: quay video từng khung bằng đồng hồ ảo (30 khung/giây), máy chậm vẫn ra hình mượt
import {createRequire} from 'module';import {spawn} from 'child_process';import fs from 'fs'
const W='/home/hieulc/.cache/ve-lang-an-tet-tam',{chromium}=createRequire(W+'/goi/x.js')('playwright-core'),[,,dir,phan,ra]=process.argv,FF=W+'/video-cc/node_modules/ffmpeg-static/ffmpeg'
const src=fs.readFileSync(W+'/choithu/choi.mjs','utf8'),i=src.indexOf('await p.addInitScript(() => {')+'await p.addInitScript(() => {'.length,j=src.indexOf('  // cho phép chạm giả'),INIT=src.slice(i,j).replace(/const chinh = t => \{[\s\S]*?\n  that\(chinh\)/,`window.__buoc=n=>{for(let i=0;i<n;i++){if(window.LANG)window.LANG.nhanh=i<n-1;buoc()}if(window.LANG)window.LANG.nhanh=false};window.__tu=1;const chinh=()=>{that(chinh);if(window.__tu)buoc()};that(chinh)`)
if(!INIT.includes('__buoc'))throw 'không thay được đồng hồ'
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',headless:true,args:['--use-angle=gl-egl','--ignore-gpu-blocklist','--enable-gpu','--mute-audio']}),p=await(await b.newContext({viewport:{width:1280,height:720}})).newPage(),loi=[];p.on('pageerror',e=>loi.push(String(e).slice(0,200)))
await p.addInitScript(INIT);await p.goto('file://'+dir+'/index.html?co&md');await p.waitForFunction(()=>window.LANG&&!document.getElementById('bat').disabled,null,{timeout:120000,polling:200})
const js=c=>p.evaluate(async c=>{const L=window.LANG,q=i=>document.getElementById(i),cho=m=>new Promise(k=>setTimeout(k,m));return await(0,eval)('(async(L,q,cho)=>{'+c+'})')(L,q,cho)},c)
await js(`const s=document.createElement('style');s.textContent='#vd{position:fixed;left:56px;bottom:52px;z-index:99;color:#ffe3b0;font:700 44px/1.2 "Noto Serif",serif;text-shadow:0 2px 4px #000,0 0 22px #000}#vd small{display:block;font:400 24px "Noto Sans",sans-serif;color:#fff4dc}#vk{position:fixed;inset:0;z-index:100;background:#150a06;display:none;place-content:center;text-align:center;color:#ffe3b0;font:700 84px "Noto Serif",serif}#vk small{display:block;margin-top:18px;font:400 28px "Noto Sans",sans-serif;color:#fff4dc}.quay>:not(canvas):not(#vd):not(#vk):not(#man):not(#gt):not(#mc):not(#mo){visibility:hidden!important}.quay #mo{display:none!important}#gt button,#mc .bo,#mc .tren,#gt .cham{display:none!important}';document.head.append(s);const d=document.createElement('div');d.id='vd';const k=document.createElement('div');k.id='vk';document.body.append(d,k)`)
const ff=spawn(FF,['-v','error','-y','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','19','-pix_fmt','yuv420p',ra]),c=await p.context().newCDPSession(p);let N=0,t0=Date.now()
const khung=async n=>{for(let k=0;k<n;k++){await p.evaluate(()=>window.__buoc(2));const r=await c.send('Page.captureScreenshot',{format:'jpeg',quality:92,optimizeForSpeed:true});if(!ff.stdin.write(Buffer.from(r.data,'base64')))await new Promise(k=>ff.stdin.once('drain',k));N++}}
const dung=x=>p.evaluate(x=>{window.__tu=x},x)
const canh=async(chu,phu,den,tu,toi,nhin0,nhin1,giay=4.5,dem=0)=>{ // tu, toi, nhin: [s,d,y]
 await dung(1);await js(`q('vd').innerHTML='';L.KB.k.gioiThieu=null;L.den1(${den});if(L.KB.k.laDem()!==!!${dem})L.KB.k.datDem(!!${dem});await cho(4500)`)
 await js(`const k=L.KB.k,A=L.AT,P=[A(...${JSON.stringify(tu)}),A(...${JSON.stringify(toi)}),A(...${JSON.stringify(nhin0)}),A(...${JSON.stringify(nhin1||nhin0)})],T=${giay};let t=0;const n=P[2].clone();k.gioiThieu=dt=>{t+=dt;const u=Math.min(1,t/T),e=u*u*(3-2*u)*.6+u*.4;k.cam.position.lerpVectors(P[0],P[1],e);n.lerpVectors(P[2],P[3],e);k.cam.lookAt(n);for(const o of k.cam.children)if(!o.isLight)o.visible=false};document.body.classList.add('quay');q('vd').innerHTML=${JSON.stringify(chu+(phu?'<small>'+phu+'</small>':''))};await cho(150)`)
 await dung(0);await khung(Math.round(giay*30))}
const chuong=async(i,giay)=>{await dung(1);await js(`q('vd').innerHTML='';L.KB.k.gioiThieu=null;document.body.classList.add('quay');L.mo(${i});await cho(2600)`);await dung(0);await khung(Math.round(giay*30))}
await js(`q('dao').click();await cho(1500);document.body.classList.add('quay')`)
if(phan==='a'){await js(`L.DAU.xemPhim()`);await js('await cho(300)');await dung(0);await khung(19*30);await p.keyboard.press('Escape');await dung(1);await js('await cho(1500)')
 await canh('Cổng Đền Tây','','94,1,45',[88,2,1.8],[96,1.5,2.4],[101,-7,3])
 await canh('Đôi rồng đèn','Thanh niên trong làng giăng đón Tết','101,-1,-90',[96,-2.6,1.7],[104,-2.6,2],[100.5,8,1.8],null,4.5,1)
 await canh('Ngã tư chợ Gạo','Tạp hoá Trang Đương, phở Đăng','1636,1,70',[1628,2.5,2],[1640,2,2.4],[1646,-8,2.4],[1656,-8,2.4])}
if(phan==='b'){await canh('Trường cấp 3','','1131,-1,-40',[1128,-1,2],[1138,0,2.6],[1153,20,3])
 await canh('Trường cấp 2','','5264,2,40',[5256,2.5,2],[5264,1.5,2.4],[5273,-9,3])
 await canh('Phố Mới','Hẹn bạn cũ, uống cốc nước','3452,-1,-38',[3440,-1,2],[3449,-.5,2.3],[3455,10,2.2],null,4.5,1)
 await canh('Karaoke Hoa Hồng Nhung','','1679.5,2,90',[1672,3,1.9],[1679,2.4,2.2],[1680,-9.6,3.2],null,4,1)
 await canh('Thả hoa đăng','Hàng quán dọc đường, tối mới đông','458,0,-60',[454,.4,1.8],[459,1.2,2],[461.5,9,.9],null,5,1)
 await canh('Bánh chưng rán','','489,0,-60',[486,.8,1.7],[489.5,1.2,1.8],[491.4,5,1],null,4,1)}
if(phan==='c'){for(const[i,g]of[[2,5.5],[5,8],[6,7],[7,8],[17,8]])await chuong(i,g)
 await dung(1);await js(`q('vk').style.display='grid';q('vk').innerHTML='Về làng ăn Tết<small>Làng Gạo, Tết Đinh Mùi</small><small style="font-size:22px;opacity:.8">nmdung3114</small>';await cho(200)`);await dung(0);await khung(100)}
ff.stdin.end();await new Promise(k=>ff.on('close',k));console.log(phan,N,'khung',((Date.now()-t0)/1000).toFixed(0)+'s','lỗi',loi);await b.close()
