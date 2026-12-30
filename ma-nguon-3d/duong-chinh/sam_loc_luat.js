// Luật sâm lốc miền Bắc, thuần tính toán (không vẽ gì) để chạy thử được bằng node.
// Lá bài là số 0..51: hạng = số >> 2 (0 là 3, ..., 11 là A, 12 là 2), chất = số & 3 (bích, tép, rô, cơ).
export const TEN_HANG=['3','4','5','6','7','8','9','10','J','Q','K','A','2'],HAI=12,AT=11
export const hang=la=>la>>2,chat=la=>la&3,laDo=la=>(la&3)>1
export const tenLa=la=>TEN_HANG[hang(la)]+['♠','♣','♦','♥'][chat(la)]
// các điểm mỗi nơi chơi một khác, đổi được trong bàn
export const LUAT_MAC={sanhA23:true,tuChanDoi2:false,phat2:10,cong:15,denSam:'chia'}
export const PHAT_SAM=20,PHAT_TRANG=20 // số lá mỗi nhà phải trả khi có người ăn cả làng

// xáo 52 lá, chia mỗi người 10 lá, còn dư 2 lá để riêng
export const chiaBai=(ngau=Math.random,so=5)=>{
  const bo=Array.from({length:52},(_,i)=>i)
  for(let i=51;i>0;i--){const j=Math.floor(ngau()*(i+1));[bo[i],bo[j]]=[bo[j],bo[i]]}
  return Array.from({length:so},(_,i)=>bo.slice(i*10,i*10+10))
}
// xếp tay bài: từ nhỏ tới lớn, hoặc gom bộ giống nhau lên đầu
export const xepTheoHang=tay=>[...tay].sort((a,b)=>a-b)
export const xepTheoBo=tay=>{
  const dem=demHang(tay)
  return[...tay].sort((a,b)=>dem[hang(b)]-dem[hang(a)]||a-b)
}
export const demHang=tay=>{const d=Array(13).fill(0);for(const l of tay)d[hang(l)]++;return d}

// nhận ra bộ: {loai:'rac'|'doi'|'ba'|'tu'|'sanh', n số lá, gt sức mạnh} hoặc null
export const nhanBo=(ds,luat=LUAT_MAC)=>{
  const n=ds.length;if(!n||new Set(ds).size!==n)return null
  const h=ds.map(hang).sort((a,b)=>a-b)
  if(h[0]===h[n-1])return n>4?null:{loai:['rac','doi','ba','tu'][n-1],n,gt:h[0]}
  if(n<3||new Set(h).size!==n)return null
  // sảnh thường: liền nhau, không có lá 2
  if(h[n-1]<HAI)return h[n-1]-h[0]===n-1?{loai:'sanh',n,gt:h[n-1]}:null
  if(!luat.sanhA23)return null
  // sảnh thấp: A và 2 đứng đầu, trước lá 3 (A 2 3, 2 3 4, A 2 3 4 5...)
  const t=h.map(x=>x===HAI?-1:x).sort((a,b)=>a-b)
  if(t[n-1]===AT&&t[0]===-1&&t[n-1]-t[0]!==n-1){t.pop();t.unshift(-2)}
  return t[n-1]-t[0]===n-1&&t[n-1]>=0&&t[n-1]<AT?{loai:'sanh',n,gt:t[n-1]}:null
}
const laHai=bo=>(bo.loai==='rac'||bo.loai==='doi')&&bo.gt===HAI
// bộ mới có chặn được bộ đang nằm trên bàn không
export const chanDuoc=(bo,truoc,luat=LUAT_MAC)=>{
  if(!bo)return false
  if(!truoc)return true
  if(bo.loai===truoc.loai&&bo.n===truoc.n)return bo.gt>truoc.gt
  return bo.loai==='tu'&&laHai(truoc)&&(truoc.loai==='rac'||luat.tuChanDoi2)
}
// mọi bộ đánh được từ một tay bài (mỗi kiểu lấy một đại diện): [{la:[...],bo}]
export const lietKe=(tay,truoc=null,luat=LUAT_MAC)=>{
  const o=Array.from({length:13},()=>[]),kq=[]
  for(const l of xepTheoHang(tay))o[hang(l)].push(l)
  const thu=la=>{const bo=nhanBo(la,luat);if(chanDuoc(bo,truoc,luat))kq.push({la,bo})}
  for(let r=0;r<13;r++)for(let n=1;n<=o[r].length;n++)thu(o[r].slice(0,n))
  for(let d=luat.sanhA23?-2:0;d<=AT-2;d++){
    const la=[]
    for(let r=d;r<=(d<0?AT-1:AT);r++){
      const q=o[r===-2?AT:r===-1?HAI:r]
      if(!q.length)break
      la.push(q[0]);if(la.length>=3)thu([...la])
    }
  }
  return kq
}
// ăn trắng: có sẵn bài đẹp thì thắng luôn. bac càng lớn càng được ưu tiên
export const anTrang=tay=>{
  const d=demHang(tay),bo=nhanBo(tay)
  if(bo&&bo.loai==='sanh'&&bo.n===10)return{ma:'rong',ten:'sảnh rồng',bac:4}
  if(d[HAI]===4)return{ma:'tu2',ten:'tứ quý 2',bac:3}
  if(tay.every(laDo)||!tay.some(laDo))return{ma:'dongmau',ten:'mười lá cùng màu',bac:2}
  if(d.reduce((s,x)=>s+(x>>1),0)===5)return{ma:'namdoi',ten:'năm đôi',bac:1}
  return null
}

// ===== một ván =====
// pha: 'sam' đang chờ báo sâm, 'danh' đang đánh, 'xong'
export const taoVan=({tay,dau=0,luat=LUAT_MAC})=>{
  const so=tay.length,v={so,tay:tay.map(t=>[...t]),dau,luot:dau,luat:{...LUAT_MAC,...luat},pha:'sam',sam:-1,ban:null,bo:Array(so).fill(false),soLan:Array(so).fill(0),daRa:[],phat:[],loiBao:null,kq:null}
  let t=null
  for(let k=0;k<so;k++){const i=(dau+k)%so,a=anTrang(v.tay[i]);if(a&&(!t||a.bac>t.a.bac))t={i,a}}
  if(t)xong(v,{kieu:'trang',thang:t.i,ten:t.a.ten})
  return v
}
const xong=(v,kq)=>{v.pha='xong';v.kq={den:-1,...kq}}
// người còn trong vòng ngay sau i
export const keTiep=(v,i)=>{for(let k=1;k<v.so;k++){const j=(i+k)%v.so;if(!v.bo[j])return j}return i}
// có người báo sâm: được đánh trước
export const baoSam=(v,i)=>{if(v.pha!=='sam')throw Error('hết giờ báo sâm');v.sam=v.luot=i;v.pha='danh'}
export const khongAiSam=v=>{if(v.pha==='sam')v.pha='danh'}
// lá rác to nhất trong tay
const toNhat=tay=>Math.max(...tay.map(hang))
// đánh một bộ; sai luật thì ném lỗi
export const danh=(v,i,la)=>{
  if(v.pha!=='danh'||v.luot!==i)throw Error('chưa tới lượt')
  if(!la.every(l=>v.tay[i].includes(l)))throw Error('không có lá này')
  const bo=nhanBo(la,v.luat)
  if(!bo)throw Error('không thành bộ')
  if(!chanDuoc(bo,v.ban&&v.ban.bo,v.luat))throw Error('không chặn được')
  const truoc=v.ban,to=toNhat(v.tay[i])
  v.tay[i]=v.tay[i].filter(l=>!la.includes(l));v.soLan[i]++;v.daRa.push(...la)
  // tứ quý chặn 2, hoặc tứ quý đè tứ quý: phạt ngay người bị chặn
  if(truoc&&bo.loai==='tu')v.phat.push({tu:truoc.ai,den:i,la:v.luat.phat2*(truoc.bo.loai==='doi'?2:1),vi:truoc.bo.loai==='tu'?'tứ quý bị đè':'bị chặn 2'})
  v.ban={ai:i,la:[...la],bo}
  if(v.sam>=0&&i!==v.sam)return xong(v,{kieu:'samhut',thang:i,sam:v.sam})
  if(!v.tay[i].length)return xong(v,{kieu:v.sam===i?'sam':'het',thang:i,den:v.loiBao&&v.loiBao.cua===i?v.loiBao.ai:-1})
  const j=keTiep(v,i)
  // người ngồi trước người báo một phải đánh lá rác to nhất
  v.loiBao=v.sam<0&&j!==i&&v.tay[j].length===1&&bo.loai==='rac'&&bo.gt<to?{ai:i,cua:j}:null
  v.luot=j
  if(j===i)moVong(v)
}
// bỏ lượt: nghỉ tới hết vòng
export const boLuot=(v,i)=>{
  if(v.pha!=='danh'||v.luot!==i)throw Error('chưa tới lượt')
  if(!v.ban)throw Error('đang cầm lượt, phải đánh')
  const j=keTiep(v,i)
  v.loiBao=v.sam<0&&v.tay[j].length===1&&v.ban.bo.loai==='rac'&&toNhat(v.tay[i])>v.ban.bo.gt?{ai:i,cua:j}:null
  v.bo[i]=true;v.luot=j
  if(j===v.ban.ai)moVong(v)
}
const moVong=v=>{v.ban=null;v.bo.fill(false)}

// ===== tính tiền: đổi hết ra số lá, ai trả ai, vì sao =====
export const tinhTien=v=>{
  const{kq,luat,so}=v,ds=v.phat.map(p=>({...p})),nhan=kq.thang,la=Array(so).fill(0)
  const tra=(tu,den,n,vi)=>{if(n&&tu!==den)ds.push({tu,den,la:n,vi})}
  for(let j=0;j<so;j++){
    if(kq.kieu==='samhut'){
      if(j!==kq.sam)tra(kq.sam,luat.denSam==='chia'?j:nhan,PHAT_SAM,'đền sâm')
      continue
    }
    if(j===nhan)continue
    if(kq.kieu==='trang'){tra(j,nhan,PHAT_TRANG,kq.ten);continue}
    if(kq.kieu==='sam'){tra(j,nhan,PHAT_SAM,'bị ăn sâm');continue}
    const n=v.tay[j].length,hai=v.tay[j].filter(l=>hang(l)===HAI).length,ai=kq.den>=0?kq.den:j,them=ai!==j?', đền hộ':''
    tra(ai,nhan,v.soLan[j]?n:luat.cong,(v.soLan[j]?'còn '+n+' lá':'cóng')+them)
    tra(ai,nhan,hai*luat.phat2,'thối '+hai+' lá 2'+them)
  }
  for(const d of ds){la[d.tu]-=d.la;la[d.den]+=d.la}
  return{la,ds}
}
