// câu cá: mở từ màn đầu, chọn người, quăng, giật, kéo tới khi hết ván; arg0: người 0..2, arg1: so giây tối đa, arg2: 'thua' để cố tình giật muộn, arg3: tiền tố ảnh
export default async ({ch,ev,anh,log,xuong,re,len,o,bam,ket,fps,W,H,dt,arg,p})=>{
 const ng=+arg[0]||0,gh=(+arg[1]||150)*1000,thua=arg[2]==='thua',n=arg[3]||'e';
 await bam('button[data-i="16"]');await ch(5500);await bam(`#chon.co button:nth-child(${ng+1})`,12000);
 const S=()=>ev(()=>{const C=LANG.CH[16].thu.C;return{pha:C.pha,t:C.t,cang:C.cang,long:C.long,L:C.L,gio:C.gio.length,moi:C.moi,loai:C.loai,ny:0}});
 const t0=Date.now();let s,truoc='',giu=false,dem={},v=0;const phim=!dt;
 const nhan=async x=>{if(x===giu)return;giu=x;if(phim){x?await p.keyboard.down('Space'):await p.keyboard.up('Space')}else if(x){const r=await o('#ngiu.co');if(!r){giu=false;return}await xuong(r[0],r[1])}else await len()};
 while(Date.now()-t0<gh){s=await S();if(await ket())break;if(s.pha!==truoc){log(s.pha,s.loai,'gio',s.gio,'moi',s.moi);truoc=s.pha;if(!dem[s.pha]){dem[s.pha]=1;if(s.pha!=='chim')await anh(n+'_'+s.pha)}}
  if(s.pha==='ngam'){await nhan(false);log('bo nho',await ev(()=>{const r=LANG.KB.k.ren.info.memory;return r.geometries+'/'+r.textures+' heap '+(performance.memory?(performance.memory.usedJSHeapSize/1e6|0):0)}));await ch(500);if(!thua){ // xoay về một chỗ sủi tăm rồi quăng đúng lực
     const m=await ev(v=>{const T=LANG.CH[16].thu,q=T.VUNG[v%4];const y=Math.atan2(-(q.x-T.CAM.x),-(q.z-T.CAM.z)),r=Math.hypot(q.x-T.CAM.x,q.z-T.CAM.z);return{y,l:(r-5)/7.4}},v);v++;
     if(phim){for(let i=0;i<120;i++){const a=await ev(()=>LANG.CH[16].thu.C.ax),e=m.y-a;if(Math.abs(e)<.05)break;const k=e>0?'KeyA':'KeyD';await p.keyboard.down(k);await ch(40);await p.keyboard.up(k)}}
     else{const huong=async()=>ev(()=>{const c=LANG.KB.k.cam,q=c.getWorldDirection(new LANG.D3.T.Vector3());return LANG.CH[16].thu.C.nY=0,Math.atan2(q.x,q.z)});for(let i=0;i<8;i++){const a=await ev(()=>LANG.CH[16].thu.huong()),e=m.y-a;if(Math.abs(e)<.06)break;const d=Math.max(-260,Math.min(260,-e*230));await xuong(W*.45,H*.45);for(let j=1;j<=5;j++){await re(W*.45+d*j/5,H*.45);await ch(25)}await len();await ch(160);log('ngam lech',e.toFixed(2),d|0)}}
     await nhan(true);const g=Math.max(.05,Math.min(.95,m.l))*1250;await ch(Math.max(40,g-60));await nhan(false)}
    else{await nhan(true);await ch(500);await nhan(false)}await ch(300)}
  else if(s.pha==='chim'&&!thua){await nhan(true);log('giat luc',s.t.toFixed(2));if(!dem.g){dem.g=1;await anh(n+'_giat')}}
  else if(s.pha==='keo'){if(!dem.k2&&s.L<5){dem.k2=1;await anh(n+'_keo2')}await nhan(s.long?s.cang<.35:s.cang<.6)}
  else{if(giu)await nhan(false);if(s.pha==='len'&&!dem['l'+s.gio]){dem['l'+s.gio]=1;await ch(900);await anh(n+'_len'+s.gio)}}
  if(s.pha==='cho'&&!dem.fps){dem.fps=1;log('fps cho',await fps())}await ch(25)}
 await ch(800);await anh(n+'_ket');log('KET',(await ket()).replace(/\n+/g,' | '),'gio',s.gio,'moi',s.moi);
 if(await ket()){await bam('#ketc button:nth-child('+(thua?1:arg[4]||2)+')');await ch(3500);await anh(n+'_lai');log('sau khi bam',await ev(()=>[document.getElementById('loi').textContent,LANG.CH[16].thu.C.pha,LANG.CH[16].thu.C.moi]))}
}
