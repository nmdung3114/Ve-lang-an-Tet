// ông Công ông Táo: mở từ màn đầu, kéo từng món bằng ngón/chuột (hoặc bấm nút), đi hết năm việc; arg0: 'thua' để cố nghiêng quá tay, arg1: tiền tố ảnh, arg2: 'vuot' nghiêng bằng vuốt dọc
export default async ({ch,ev,anh,log,xuong,re,len,o,bam,viec,ket,fps,W,H,dt,arg,p})=>{
 const thua=arg[0]==='thua',n=arg[1]||'f',vuot=arg[2]==='vuot';
 await bam('button[data-i="15"]');if(arg[3]==='ben'){await ch(1500);await ev(()=>LANG.CH[15].thu.chay(4))}else{
 // chỗ đặt chiếu lên màn
 const cho=()=>ev(()=>{const m=LANG.CH[15].thu.diem();return m});
 for(const chu of['Đặt mũ áo lên kệ','Đặt đĩa quả','Đặt mâm cỗ','Đặt chậu cá']){for(let i=0;i<200;i++){const r=await o('#viec.co');if(r&&r[2]===chu)break;await ch(80)}await ch(700);
  if(chu==='Đặt mâm cỗ'){await viec(chu)}else{const q=await cho();await xuong(q.a[0],q.a[1]);for(let j=1;j<=12;j++){await re(q.a[0]+(q.b[0]-q.a[0])*j/12,q.a[1]+(q.b[1]-q.a[1])*j/12);await ch(35);if(j===8)await anh(n+'_keo_'+chu.length)}await len();log('keo',chu,q.a.map(Math.round),q.b.map(Math.round))}await ch(900)}
 log('fps bep',await fps());await anh(n+'_bay');
 await viec('Châm hương');await viec('Cắm ba nén');await viec('Chắp tay');await bam('#chon.co button:nth-child(1)',20000);await ch(1500);await anh(n+'_huong');await viec('Mang mũ áo ra sân',25000);
 await viec('Hoá mũ áo');await ch(500);await anh(n+'_hoa');await viec('Thả bộ nữa');await viec('Thả nốt');await viec('Bưng chậu cá đi');await ch(5000);await anh(n+'_di');await viec('Xuống bến',25000)}
 let giu=false,t0=Date.now(),lan=0;const phim=!dt&&!vuot;
 const S=()=>ev(()=>{const F=LANG.CH[15].thu.F;return{bat:F.bat,ng:F.ng,q:F.q,so:F.so,nuoc:F.nuoc,cho:F.cho,v:F.v}});for(let i=0;i<100&&!(await S()).bat;i++)await ch(80);log('fps ben',await fps());
 const nhan=async x=>{if(x===giu)return;giu=x;if(phim){x?await p.keyboard.down('Space'):await p.keyboard.up('Space')}else if(x){const r=await o('#ngiu.co');if(!r){giu=false;return}await xuong(r[0],r[1])}else await len()};
 let y=0;while(Date.now()-t0<70000){const s=await S();if(await ket()||!s.bat&&s.so>=3)break;const dich=thua?1:[.49,.53,.565][Math.min(2,s.so)];
  if(vuot){if(s.cho>0){if(giu){giu=false;await len()}}else{if(!giu){giu=true;y=H*.4;await xuong(W*.35,y);y+=14;await re(W*.35,y)}const e=dich-s.ng;y+=Math.max(-5,Math.min(5,e*H*.12));await re(W*.35,y)}}
  else await nhan(s.cho<=0&&s.ng+s.v*.12<dich);
  if(s.q>.6&&lan<1){lan=1;await anh(n+'_nghieng')}if(s.so===1&&lan<2){lan=2;await ch(350);await anh(n+'_tha1')}if(thua&&s.nuoc<3&&lan<3){lan=3;await anh(n+'_quay')}await ch(20)}
 if(vuot&&giu)await len();else await nhan(false);const s=await S();log('xong tha',s.so,'nuoc',s.nuoc,((Date.now()-t0)/1000).toFixed(1)+'s');await ch(thua?2500:3500);await anh(n+'_cuoi');for(let i=0;i<120&&!(await ket());i++)await ch(100);await ch(700);await anh(n+'_ket');log('KET',(await ket()).replace(/\n+/g,' | '));
 await bam('#ketc button:nth-child('+(thua?1:3)+')');await ch(3500);await anh(n+'_sau');log('sau',await ev(()=>[document.body.className,document.getElementById('loi').textContent]))
}
