// nhac.mjs <thư mục game> <tệp wav ra>: phối nhạc cho video giới thiệu, dùng nhạc cụ và khúc tự soạn sẵn có trong game (AMT.ghi)
import{createRequire}from'module';import fs from'fs'
const W='/home/hieulc/.cache/ve-lang-an-tet-tam',{chromium}=createRequire(W+'/goi/x.js')('playwright-core'),[,,dir,ra]=process.argv,SR=44100
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',headless:true,args:['--use-angle=gl-egl','--ignore-gpu-blocklist','--enable-gpu','--mute-audio']}),p=await b.newPage({viewport:{width:640,height:360}}),loi=[];p.on('pageerror',e=>loi.push(String(e).slice(0,200)))
await p.goto('file://'+dir+'/index.html?co');await p.waitForFunction(()=>window.AMT&&window.LANG&&!document.getElementById('bat').disabled,null,{timeout:120000,polling:200})
const n=await p.evaluate(async SR=>{const A=window.AMT,DAI=94.3
 const r=await A.ghi(DAI,async({ac,ra,K,kenh})=>{
  while(K.chuan(1e9)){}
  const nut=(v,d)=>{const g=ac.createGain();g.gain.value=v;g.connect(d);return g}
  const bai=(ma,t0,tu,vao,het,tat,go,to)=>{const g0=nut(to,kenh.nhac),g=nut(0,g0),K2=Object.create(K);K2.no=(t,l,v,...x)=>K.no(t,l,v*go,...x);g.gain.setValueAtTime(0,tu);g.gain.linearRampToValueAtTime(1,tu+vao);g.gain.setTargetAtTime(0,het,tat);const n=A.taoBan(ac,g,ma,K2,t0);if(typeof n.san==='function')n.san();return{n,tu:t0,het:het+tat*5}}
  // Khai xuân: 4 ô dạo dưới cảnh làng từ trên cao, câu hát vào đúng giây 14 lúc hiện chợ. Đám rước (100 phách, 9,6 giây một đoạn): trống dạo đầu đêm 30, sáo vào 61,25, dứt câu đúng 90,05 lúc hiện tấm kết
  const oK=60/122*4,ds=[bai('khaixuan',14-4*oK,6.05,.25,58.35,.22,.5,1.75),bai('hoi',90.05-38.4,58.45,.4,90.02,.03,.75,.78)]
  const buoc=t=>{for(const d of ds)if(t>=d.tu-1&&t<d.het)d.n.buoc(Math.max(t,0))}
  // tựa đề và tấm kết: chiêng, tranh, sáo hơi
  const N=nut(1,kenh.nhac),vong=ac.createDelay(1),v2=nut(.34,vong);vong.delayTime.value=.42;vong.connect(v2);vong.connect(nut(.5,N));const T=nut(.8,N);T.connect(vong)
  K.no('dai',.35,.16,N);[[1,62],[1.45,69],[1.9,71],[2.35,74],[3.25,71],[3.7,69],[4.15,66],[4.6,64]].forEach(([t,m],i)=>K.day(m,t,.62+.04*(i%4),T,i===3||i===7?-2:0));for(let i=0;i<9;i++)K.day([57,59,62,64,66,69,71,74,76][i],5.35+i*.075,(.2+.03*i)*1.2,T)
  const E=90.05;K.no('dai',E,.24,N);K.no('trong',E,.4,N);[[.0,65],[.0,53],[.5,72],[.95,74],[1.4,77],[2.1,74],[2.55,72],[3.1,77],[3.1,65]].forEach(([t,m])=>K.day(m,E+t,.72,T,m===77?-2:0))
  // tiếng cảnh, để nhỏ dưới nhạc
  const C=nut(1,kenh.nen),lap=(b,t0,t1,v)=>{if(!b)return;const s=ac.createBufferSource(),g=nut(0,C);s.buffer=b;s.loop=true;s.connect(g);g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(v,t0+.5);g.gain.setValueAtTime(v,t1-.5);g.gain.linearRampToValueAtTime(0,t1);s.start(t0);s.stop(t1+.1)}
  K.no('ga',6.7,.16,C,1,{pan:-.4});K.no('chim1',9.4,.1,C,1,{pan:.4});K.no('chim2',11.2,.1,C,1,{pan:-.3});K.no('chim3',20.2,.09,C,1,{pan:.3});K.no('chim1',34,.09,C,1,{pan:-.4});K.no('chim2',38.6,.09,C,1,{pan:.4})
  const D=K.dam();for(const[a,z,v]of[[14,19,.13],[28,32.5,.07],[54.4,58.9,.12],[73.5,81.5,.12],[81.5,90,.12]])lap(D,a,z,v)
  const de=K.lay('de');for(const[a,z]of[[.2,6],[23.5,28],[41.5,54.4]])lap(de,a,z,.05)
  for(const[t,v]of[[72.2,.13],[79,.14]])K.no('votay',t,v,C);for(const t of[5.3,13.55])K.no('gio',t,.1,C)
  buoc(0);for(let t=.5;t<DAI-.3;t+=.5)ac.suspend(t).then(()=>{buoc(t);ac.resume()})
 },true,SR)
 window.__lr=r.lr;return{n:r.lr.length,dinh:r.dinh}},SR)
const B=[];for(let i=0;i<n.n;i+=1<<20)B.push(Buffer.from(await p.evaluate(([i,n])=>window.AMT.chuoi(window.__lr.subarray(i,i+n)),[i,1<<20]),'base64'))
const d=Buffer.concat(B),h=Buffer.alloc(44);h.write('RIFF',0);h.writeUInt32LE(36+d.length,4);h.write('WAVEfmt ',8);h.writeUInt32LE(16,16);h.writeUInt16LE(1,20);h.writeUInt16LE(2,22);h.writeUInt32LE(SR,24);h.writeUInt32LE(SR*4,28);h.writeUInt16LE(4,32);h.writeUInt16LE(16,34);h.write('data',36);h.writeUInt32LE(d.length,40);fs.writeFileSync(ra,Buffer.concat([h,d]))
console.log('xong',(d.length/SR/4).toFixed(2)+'s','đỉnh',n.dinh.toFixed(3),'lỗi',loi);await b.close()
