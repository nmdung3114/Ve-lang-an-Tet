// Máy đánh sâm lốc. Chỉ nhìn bài của chính mình, số lá còn lại của người khác và các lá đã đánh ra.
import{lietKe,demHang,hang,keTiep,LUAT_MAC,HAI,AT}from'./sam_loc_luat.js'
// nết chơi: giu quý lá to tới mức nào, nong nóng ruột đánh sớm, sam ngưỡng dám báo sâm, quen xác suất lơ đãng
export const NET={
  lieu:{giu:.3,nong:2.5,sam:.22,quen:0,nho:1},
  chac:{giu:.95,nong:.75,sam:.8,quen:0,nho:1},
  quen:{giu:.7,nong:1,sam:.62,quen:.14,nho:0},
  tinh:{giu:.5,nong:1.9,sam:.42,quen:0,nho:1}}

// những gì mình biết: mỗi hạng còn mấy lá chưa thấy, xác suất một lá nằm ở tay từng người
const nhinBan=(v,i,net)=>{
  const con=Array(13).fill(4)
  for(const l of v.tay[i])con[hang(l)]--
  if(net.nho)for(const l of v.daRa)con[hang(l)]--
  const u=Math.max(1,con.reduce((a,b)=>a+b,0)),q=[]
  for(let j=0;j<v.so;j++)if(j!==i)q.push(Math.min(.9,v.tay[j].length/u))
  return{con,q,nho:new Map()}
}
// xác suất có người cầm từ k lá cùng hạng, khi hạng ấy còn c lá chưa thấy
const coBoGiong=(c,k,q)=>{
  if(c<k)return 0
  let p=[1];const gt=[1,1,2,6,24],le=Math.max(0,1-q.reduce((a,b)=>a+b,0))
  const nhan=f=>{const r=Array(c+1).fill(0);for(let a=0;a<=c;a++)for(let b=0;a+b<=c;b++)r[a+b]+=(p[a]||0)*f(b);p=r}
  for(const x of q)nhan(b=>b<k?x**b/gt[b]:0)
  nhan(b=>le**b/gt[b])
  return Math.max(0,1-p[c]*gt[c])
}
// xác suất bộ này bị người khác chặn
const biChan=(bo,b)=>{
  const khoa=bo.loai+bo.n+'_'+bo.gt
  if(b.nho.has(khoa))return b.nho.get(khoa)
  let khong=1;const{con,q}=b
  if(bo.loai==='sanh'){
    for(let t=bo.gt+1;t<=AT;t++)for(const x of q){let p=1;for(let r=t-bo.n+1;r<=t;r++)p*=1-(1-x)**con[(r+13)%13];khong*=1-p}
  }else{
    const k={rac:1,doi:2,ba:3,tu:4}[bo.loai]
    for(let r=bo.gt+1;r<13;r++)khong*=1-coBoGiong(con[r],k,q)
    if(bo.loai==='rac'&&bo.gt===HAI)for(let r=0;r<HAI;r++)khong*=1-coBoGiong(con[r],4,q)
  }
  const p=1-khong;b.nho.set(khoa,p);return p
}
// chia tay bài thành các bộ sao cho tổng giá nhỏ nhất; bộ yếu nhất để đánh cuối nên gần như không mất gì
const chiaBo=(dem,gia,luat)=>{
  const nho=new Map()
  const lay=(d,conCuoi)=>{
    const khoa=d.join('')+conCuoi;if(nho.has(khoa))return nho.get(khoa)
    let r=0;while(r<13&&!d[r])r++
    if(r===13)return{g:0,bo:[]}
    let tot={g:1e9,bo:[]}
    const thu=(cac,bo)=>{
      const e=[...d];for(const x of cac)e[x]--
      const c=gia(bo),a=lay(e,conCuoi);if(c+a.g<tot.g)tot={g:c+a.g,bo:[bo,...a.bo]}
      if(conCuoi){const z=lay(e,0);if(.04+z.g<tot.g)tot={g:.04+z.g,bo:[...z.bo,bo]}}
    }
    for(let n=1;n<=d[r];n++)thu(Array(n).fill(r),{loai:['rac','doi','ba','tu'][n-1],n,gt:r})
    const day=[]
    for(let x=r;x<=AT&&d[x];x++){day.push(x);if(day.length>=3)thu([...day],{loai:'sanh',n:day.length,gt:x})}
    // sảnh có A, 2 đứng đầu
    if(luat.sanhA23&&d[HAI]&&r===0)for(const dau of[[AT,HAI],[HAI]]){
      if(!dau.every(x=>d[x]))continue
      const s=[...dau];for(let x=0;x<AT&&d[x];x++){s.push(x);if(s.length>=3)thu([...s],{loai:'sanh',n:s.length,gt:x})}
    }
    nho.set(khoa,tot);return tot
  }
  return lay(dem,1)
}
// khả năng đánh một mạch hết bài mà không ai chặn được
export const coHoiSam=(v,i,net=NET.tinh)=>{
  const b=nhinBan(v,i,net),k=chiaBo(demHang(v.tay[i]),bo=>-Math.log(Math.max(1e-6,1-biChan(bo,b))),v.luat)
  return{p:Math.exp(-(k.g-.04)),bo:k.bo}
}
export const muonSam=(v,i,ten='tinh',ngau=Math.random)=>{
  const net=NET[ten]
  return coHoiSam(v,i,net).p>net.sam+(ngau()-.5)*.06
}
// giá của một bộ trong tay: bộ yếu tốn một lượt xin lại, bộ mạnh lấy lại được lượt nên giá âm
const giaBo=(b,net)=>bo=>{
  const p=biChan(bo,b),lay={rac:1,doi:.6,ba:.35,sanh:.2,tu:.9}[bo.loai]
  return .12+p-(1-p)*net.giu*lay-.012*bo.n
}
// chọn nước đi: trả về các lá đánh ra, hoặc null là bỏ lượt
export const chonNuoc=(v,i,ten='tinh',ngau=Math.random)=>{
  const net=NET[ten]||NET.tinh,truoc=v.ban&&v.ban.bo,ds=lietKe(v.tay[i],truoc,v.luat)
  if(!ds.length)return null
  // đang bị báo sâm: chặn được là chặn ngay
  if(v.sam>=0&&v.sam!==i)return ds.sort((a,b)=>a.bo.gt-b.bo.gt)[0].la
  const b=nhinBan(v,i,net),dem=demHang(v.tay[i])
  if(v.sam===i){
    const bo=coHoiSam(v,i,net).bo[0],m=ds.find(x=>x.bo.loai===bo.loai&&x.bo.n===bo.n&&x.bo.gt===bo.gt)
    return(m||ds[0]).la
  }
  const gia=giaBo(b,net),sau=la=>{const d=[...dem];for(const l of la)d[hang(l)]--;return chiaBo(d,gia,v.luat).g}
  const nguoi=v.tay.map((t,j)=>j===i?99:t.length),it=Math.min(...nguoi),nguy=it<=2?1:it<=4?.7:it<=7?.38:.2
  const ke=keTiep(v,i),bao=ke!==i&&v.tay[ke].length===1&&!(net.quen&&ngau()<.3),to=Math.max(...v.tay[i].map(hang)),chuBan1=v.ban&&v.tay[v.ban.ai].length===1
  const diem=ds.map(({la,bo})=>{
    if(la.length===v.tay[i].length)return{la,g:-99}
    const p=biChan(bo,b);let g=sau(la)+(truoc?p:gia(bo))-.02*la.length
    if(!truoc)g+=(1-p)*.12 // còn bài yếu thì đánh bài yếu trước, giữ bài mạnh
    if(truoc&&bo.loai==='tu')g-=.9
    if(bo.loai==='rac'){
      if(bao)g+=bo.gt<to?6:truoc?0:2.5
      else if(it===1&&!truoc)g+=1.2*(1-bo.gt/HAI)+.6
    }
    return{la,g}
  }).sort((x,y)=>x.g-y.g)
  if(diem[0].g<=-99)return diem[0].la
  // lơ đãng: thỉnh thoảng quên mất nước hay
  if(net.quen&&ngau()<net.quen){if(truoc&&ngau()<.5&&!bao)return null;return diem[Math.min(diem.length-1,1)].la}
  if(!truoc)return diem[0].la
  let bo=chiaBo(dem,gia,v.luat).g+(.1+.9*nguy)*net.nong+(nguy>=.7?.25*dem[HAI]:0)
  if(chuBan1)bo+=1.5
  if(bao&&truoc.loai==='rac'&&to>truoc.gt)bo+=6
  return diem[0].g<bo?diem[0].la:null
}
