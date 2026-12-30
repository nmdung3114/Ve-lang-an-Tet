// Luật ô ăn quan, tách riêng để kiểm bằng node.
// Bàn 12 ô vòng tròn: 0 là quan trái, 1..5 dân phía mình (trái sang phải), 6 là quan phải, 7..11 dân phía bạn (phải sang trái).
// Hướng 1: tay mình rải sang phải; hướng -1: rải sang trái.
export const QUAN=10,laQuan=i=>i===0||i===6,di=(i,h)=>(i+h+12)%12,cua=p=>p?[7,8,9,10,11]:[1,2,3,4,5]
export const moi=()=>({d:[0,5,5,5,5,5,0,5,5,5,5,5],q:[1,0,0,0,0,0,1,0,0,0,0,0],dan:[0,0],quan:[0,0],luot:0})
export const chep=b=>({d:[...b.d],q:[...b.q],dan:[...b.dan],quan:[...b.quan],luot:b.luot})
export const trong=(b,i)=>!b.d[i]&&!b.q[i],diem=(b,p)=>b.dan[p]+b.quan[p]*QUAN,het=b=>trong(b,0)&&trong(b,6)
export const nuoc=b=>cua(b.luot).filter(i=>b.d[i]>0).flatMap(i=>[[i,1],[i,-1]])
// đến lượt mà năm ô nhà trống: bỏ mỗi ô một viên từ số đã ăn, thiếu thì vay
export const canGieo=b=>!het(b)&&cua(b.luot).every(i=>!b.d[i])
export const gieo=b=>{for(const i of cua(b.luot))b.d[i]=1;b.dan[b.luot]-=5}
// đi một nước, sửa thẳng vào b, trả danh sách việc để diễn: boc {o,n}, tha {o}, an {o,n,q}, nghi
export const diNuoc=(b,o,h)=>{const p=b.luot,V=[];if(!cua(p).includes(o)||!b.d[o])throw new Error('nước sai');let i=o
 for(let v=0;v<300;v++){let n=b.d[i];V.push({k:'boc',o:i,n});b.d[i]=0;while(n--){i=di(i,h);b.d[i]++;V.push({k:'tha',o:i})}
  i=di(i,h);if(laQuan(i)&&!trong(b,i))break // gặp ô quan có quân: mất lượt
  if(!trong(b,i))continue // ô dân có quân: bốc rải tiếp
  while(trong(b,i)){const t=di(i,h);if(trong(b,t))break;V.push({k:'an',o:t,n:b.d[t],q:b.q[t]});b.dan[p]+=b.d[t];b.quan[p]+=b.q[t];b.d[t]=b.q[t]=0;i=di(t,h)}break}
 V.push({k:'nghi'});b.luot=1-p;return V}
// hết quan: dân ô nhà ai về nhà nấy
export const thuQuan=b=>{const V=[];for(const p of[0,1])for(const i of cua(p))if(b.d[i]){V.push({k:'thu',o:i,n:b.d[i],p});b.dan[p]+=b.d[i];b.d[i]=0}return V}
// máy: nhìn trước một nước của mình và một nước trả lại; kho 0..1 là độ chắc tay
export const mayDi=(b,kho=.6,R=Math.random)=>{const p=b.luot,l=nuoc(b).map(m=>{const c=chep(b);diNuoc(c,...m);let v=diem(c,p)-diem(b,p);if(!het(c)){let x=0;for(const m2 of nuoc(c)){const e=chep(c);diNuoc(e,...m2);x=Math.max(x,diem(e,1-p)-diem(c,1-p))}v-=x*.6}return{m,v:v+R()*.5}}).sort((a,b)=>b.v-a.v);return(R()<kho?l[0]:l[Math.min(l.length-1,1+(R()*3|0))]).m}
