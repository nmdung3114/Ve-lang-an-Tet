// Chạy: node kiem_sam_loc.mjs [số ván]. Kiểm luật sâm lốc và cho máy tự đánh để bắt treo, sai tiền, nước đi sai luật
import assert from 'node:assert/strict'
import{registerHooks}from 'node:module'
// các tệp .js của game viết kiểu module nhưng package.json không khai, nên báo cho node biết
registerHooks({load:(u,c,tiep)=>tiep(u,u.endsWith('.js')?{...c,format:'module'}:c)})
const L=await import('./sam_loc_luat.js'),M=await import('./sam_loc_may.js')
const la=s=>{const dung={};return s.trim().split(/\s+/).map(x=>{const m=/^(10|[2-9JQKA])([btrc])?$/.exec(x),h=L.TEN_HANG.indexOf(m[1]);const c=m[2]?'btrc'.indexOf(m[2]):(dung[h]=(dung[h]??-1)+1);return h*4+c})}
const bo=(s,l)=>L.nhanBo(la(s),l),chan=(a,b,l)=>L.chanDuoc(bo(a,l),bo(b,l),{...L.LUAT_MAC,...l})
let dem=0;const thu=(ten,f)=>{f();dem++;console.log('đạt:',ten)}
// bộ ngẫu nhiên có hạt giống để lặp lại được
const gieo=h=>()=>{h=h*48271%2147483647;return h/2147483647}

thu('nhận bộ',()=>{
  assert.deepEqual(bo('3'),{loai:'rac',n:1,gt:0});assert.equal(bo('7 7').loai,'doi');assert.equal(bo('K K K').loai,'ba');assert.equal(bo('9 9 9 9').loai,'tu')
  assert.deepEqual(bo('3 4 5'),{loai:'sanh',n:3,gt:2});assert.equal(bo('Q K A').gt,L.AT)
  assert.equal(bo('3 4'),null);assert.equal(bo('3 3 4'),null);assert.equal(bo('3 4 6'),null);assert.equal(bo('3 3 4 5'),null)
})
thu('sảnh có 2',()=>{
  assert.equal(bo('K A 2'),null);assert.equal(bo('Q K A 2'),null);assert.equal(bo('K A 2 3'),null)
  assert.equal(bo('A 2 3').gt,0);assert.equal(bo('2 3 4').gt,1);assert.deepEqual(bo('A 2 3 4 5'),{loai:'sanh',n:5,gt:2})
  const l={...L.LUAT_MAC,sanhA23:false};assert.equal(bo('A 2 3',l),null);assert.equal(bo('2 3 4 5',l),null);assert.equal(bo('3 4 5',l).gt,2)
})
thu('chặn',()=>{
  assert(chan('4','3'));assert(!chan('3','3b'));assert(chan('2','A'));assert(chan('A A','K K'));assert(!chan('A A','K'))
  assert(chan('4 5 6','3 4 5'));assert(chan('3 4 5','A 2 3'));assert(!chan('4 5 6 7','3 4 5'));assert(!chan('5 5 5 5','A'))
  assert(chan('3 3 3 3','2'));assert(!chan('3 3 3 3','2 2'));assert(chan('3 3 3 3','2 2',{tuChanDoi2:true}));assert(chan('5 5 5 5','4 4 4 4'));assert(!chan('5 5 5 5','4 4 4'))
})
thu('ăn trắng',()=>{
  assert.equal(L.anTrang(la('3 4 5 6 7 8 9 10 J Q')).ma,'rong');assert.equal(L.anTrang(la('A 2 3 4 5 6 7 8 9 10')).ma,'rong');assert.equal(L.anTrang(la('2 2 2 2 3 4 5 7 8 9')).ma,'tu2')
  assert.equal(L.anTrang(la('3r 5r 6c 7r 9c 9r Jr Qc Kr 2c')).ma,'dongmau');assert.equal(L.anTrang(la('3 3 5 5 7 7 9 9 Kr Kc')).ma,'namdoi');assert.equal(L.anTrang(la('3 3 3 3 7 7 9 9 K K')).ma,'namdoi')
  assert.equal(L.anTrang(la('3 4 5 6 7 9 10 J Qc K')),null)
})
// ván dựng tay: năm người, bài cho sẵn
const van=(tay,o={})=>L.taoVan({tay:tay.map(la),...o})
const RAC=['3b 3t 5b 6t 8b 9c Jb Qr Kb 2b','3r 4b 5t 7b 8t 10c Jt Kr Ab 2t','3c 4t 6b 7t 9b 10b Jr Qb Kt Ac','4r 5r 6r 8r 9t 10t Jc Qt Ar 2r','4c 5c 6c 7r 8c 9r 10r Qc Kc At']
thu('chia đủ 50 lá không trùng',()=>{const n=gieo(5);for(let i=0;i<500;i++){const t=L.chiaBai(n);assert.equal(t.length,5);assert(t.every(x=>x.length===10));assert.equal(new Set(t.flat()).size,50);assert(t.flat().every(x=>x>=0&&x<52))}})
thu('tính tiền: còn lá, cóng, thối 2',()=>{
  const v=van(RAC);L.khongAiSam(v);v.tay[0]=la('2b');v.tay[1]=la('5t 7b 2t');v.soLan=[3,1,0,2,2];v.tay[3]=la('4r');v.tay[4]=la('6c 7r');L.danh(v,0,la('2b'))
  const t=L.tinhTien(v);assert.deepEqual(t.la,[13+15+1+2,-13,-15,-1,-2])
})
thu('báo sâm được và hụt',()=>{
  let v=van(RAC);L.baoSam(v,3);assert.equal(v.luot,3);v.tay[3]=la('2r');L.danh(v,3,la('2r'));assert.deepEqual(L.tinhTien(v).la,[-20,-20,-20,80,-20])
  v=van(RAC);L.baoSam(v,3);L.danh(v,3,la('4r'));L.danh(v,4,la('5c'));assert.equal(v.kq.kieu,'samhut');assert.deepEqual(L.tinhTien(v).la,[20,20,20,-80,20])
  v=van(RAC,{luat:{denSam:'chan'}});L.baoSam(v,3);L.danh(v,3,la('4r'));L.boLuot(v,4);L.danh(v,0,la('5b'));assert.deepEqual(L.tinhTien(v).la,[80,0,0,-80,0])
})
thu('báo một: đền làng',()=>{
  const dung=()=>{const v=van(RAC);L.khongAiSam(v);v.soLan.fill(1);v.tay[1]=la('Ab');return v}
  let v=dung();L.danh(v,0,la('3b'));L.danh(v,1,la('Ab'));assert.equal(v.kq.den,0);const t=L.tinhTien(v).la;assert.equal(t[1],-t[0]);assert.deepEqual(t.slice(2),[0,0,0])
  v=dung();L.danh(v,0,la('2b'));for(const i of[1,2,3,4])L.boLuot(v,i);assert.equal(v.luot,0);assert.equal(v.ban,null)
  v=dung();L.danh(v,0,la('3b 3t'));L.boLuot(v,1);assert.equal(v.loiBao,null)
  // bỏ lượt dù chặn được, người sau về
  v=van(RAC,{dau:4});L.khongAiSam(v);v.soLan.fill(1);v.tay[1]=la('Ab');L.danh(v,4,la('10r'));L.boLuot(v,0);L.danh(v,1,la('Ab'));assert.equal(v.kq.den,0)
})
thu('chặn 2 bị phạt',()=>{
  const v=van(RAC);L.khongAiSam(v);v.tay[1]=la('3 3 3 3 5t 6t');L.danh(v,0,la('2b'));L.danh(v,1,la('3 3 3 3'));assert.deepEqual(v.phat,[{tu:0,den:1,la:10,vi:'bị chặn 2'}])
})
thu('sai luật thì không cho',()=>{
  const v=van(RAC);assert.throws(()=>L.danh(v,0,la('3b')));L.khongAiSam(v);assert.throws(()=>L.danh(v,1,la('3r')));assert.throws(()=>L.boLuot(v,0));assert.throws(()=>L.danh(v,0,la('3b 5b')));assert.throws(()=>L.danh(v,0,la('4r')))
  L.danh(v,0,la('5b'));assert.throws(()=>L.danh(v,1,la('4b')));L.boLuot(v,1);L.danh(v,2,la('6b'));L.boLuot(v,3);L.danh(v,4,la('7r'));assert.equal(v.luot,0,'người đã bỏ phải được bỏ qua')
})
// ===== máy tự đánh =====
const SO=+process.argv[2]||3000,NETS=['tinh','chac','tinh','quen','lieu'],kieu={},thang=Array(5).fill(0),tong=Array(5).fill(0),sam={},n=gieo(20261230);let dau=0,buocMax=0,den=0,chan2=0,lau=0
for(let g=0;g<SO;g++){
  const luat={sanhA23:g%3!==0,tuChanDoi2:g%4===0,phat2:g%2?10:5,cong:g%5?15:20,denSam:g%7?'chia':'chan'},v=L.taoVan({tay:L.chiaBai(n),dau,luat})
  if(v.pha==='sam'){for(let k=0;k<5;k++){const i=(dau+k)%5;if(M.muonSam(v,i,NETS[i],n)){L.baoSam(v,i);break}}L.khongAiSam(v)}
  let b=0
  while(v.pha!=='xong'){
    assert(++b<400,'treo ở ván '+g)
    const i=v.luot,t=performance.now(),m=M.chonNuoc(v,i,NETS[i],n);lau=Math.max(lau,performance.now()-t)
    if(m)L.danh(v,i,m);else L.boLuot(v,i) // sai luật là ném lỗi
    assert.equal(new Set([...v.tay.flat(),...v.daRa]).size,50,'mất lá ở ván '+g)
  }
  const t=L.tinhTien(v);assert.equal(t.la.reduce((a,x)=>a+x,0),0,'lệch tiền ở ván '+g)
  t.la.forEach((x,i)=>tong[i]+=x);kieu[v.kq.kieu]=(kieu[v.kq.kieu]||0)+1;thang[v.kq.thang]++;dau=v.kq.thang;buocMax=Math.max(buocMax,b);if(v.kq.den>=0)den++;chan2+=v.phat.length
  if(v.sam>=0){const s=sam[NETS[v.sam]]||(sam[NETS[v.sam]]=[0,0]);s[v.kq.kieu==='sam'?0:1]++}
}
// người đánh ngây thơ (luôn ra bộ nhỏ nhất chặn được) phải thua máy về lâu dài
{let t=0,dau=0;const N=1000;for(let g=0;g<N;g++){const v=L.taoVan({tay:L.chiaBai(n),dau}),x=g%5;L.khongAiSam(v);while(v.pha!=='xong'){const i=v.luot,m=i===x?(L.lietKe(v.tay[i],v.ban&&v.ban.bo,v.luat).sort((a,b)=>a.bo.gt-b.bo.gt)[0]||{}).la:M.chonNuoc(v,i,'tinh',n);m?L.danh(v,i,m):L.boLuot(v,i)}t+=L.tinhTien(v).la[x];dau=v.kq.thang}console.log('người đánh ngây thơ lãi mỗi ván:',(t/N).toFixed(2),'lá');assert(t<0,'máy đánh kém hơn cả đánh bừa')}
console.log('máy tự đánh',SO,'ván, không treo, không lệch tiền. Dài nhất',buocMax,'nước; nghĩ lâu nhất',lau.toFixed(1),'ms');console.log('kết thúc',kieu,'thắng',thang,'lãi lá',tong,'báo sâm [được,hụt]',sam,'đền báo',den,'chặn 2',chan2);console.log(dem+' phần luật đạt')
