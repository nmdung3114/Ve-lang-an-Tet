// Luật cờ tướng: bàn 10 hàng x 9 cột, ô = hàng*9+cột. Hàng 0 là đáy bên Đen, hàng 9 là đáy bên Đỏ.
// Quân: số dương là Đỏ, âm là Đen. 1 Tướng 2 Sĩ 3 Tượng 4 Mã 5 Xe 6 Pháo 7 Tốt
export const TEN=['','Tướng','Sĩ','Tượng','Mã','Xe','Pháo','Tốt'],GIA=[0,10000,20,20,40,90,45,10]
export const banDau=()=>{const b=new Int8Array(90),h=[5,4,3,2,1,2,3,4,5];for(let c=0;c<9;c++){b[c]=-h[c];b[81+c]=h[c]}for(const c of[1,7]){b[18+c]=-6;b[63+c]=6}for(const c of[0,2,4,6,8]){b[27+c]=-7;b[54+c]=7}return b}
const T4=[[1,0],[-1,0],[0,1],[0,-1]],C4=[[1,1],[1,-1],[-1,1],[-1,-1]]
// nước đi chưa xét chiếu
export const nuocTho=(b,ben,f)=>{for(let o=0;o<90;o++){const q=b[o]*ben;if(q<=0)continue;const r=o/9|0,c=o%9,thu=(y,x)=>{const d=y*9+x;if(b[d]*ben<=0)f(o,d)},cung=(y,x)=>x>2&&x<6&&(ben>0?y>6&&y<10:y>=0&&y<3)
 if(q===1){for(const[y,x]of T4)if(cung(r+y,c+x))thu(r+y,c+x)}
 else if(q===2){for(const[y,x]of C4)if(cung(r+y,c+x))thu(r+y,c+x)}
 else if(q===3){for(const[y,x]of C4){const R=r+2*y,C=c+2*x;if(R<0||R>9||C<0||C>8||(ben>0?R<5:R>4)||b[(r+y)*9+c+x])continue;thu(R,C)}}
 else if(q===4){for(const[y,x]of T4){const a=r+y,e=c+x;if(a<0||a>9||e<0||e>8||b[a*9+e])continue;for(const s of[-1,1]){const R=r+(y?2*y:s),C=c+(x?2*x:s);if(R>=0&&R<10&&C>=0&&C<9)thu(R,C)}}}
 else if(q===5||q===6){for(const[y,x]of T4){let R=r+y,C=c+x,ngoi=0;while(R>=0&&R<10&&C>=0&&C<9){const d=R*9+C;if(q===5){if(b[d]){if(b[d]*ben<0)f(o,d);break}f(o,d)}else if(!ngoi){if(b[d])ngoi=1;else f(o,d)}else if(b[d]){if(b[d]*ben<0)f(o,d);break}R+=y;C+=x}}}
 else if(q===7){const R=r-ben;if(R>=0&&R<10)thu(R,c);if(ben>0?r<5:r>4)for(const x of[-1,1])if(c+x>=0&&c+x<9)thu(r,c+x)}}}
export const biChieu=(b,ben)=>{let t=-1,u=-1;for(let o=0;o<90;o++){if(b[o]===ben)t=o;else if(b[o]===-ben)u=o}if(t<0)return true;if(u>=0&&t%9===u%9){let k=1;for(let o=Math.min(t,u)+9;o<Math.max(t,u);o+=9)if(b[o]){k=0;break}if(k)return true}let v=false;nuocTho(b,-ben,(a,d)=>{if(d===t)v=true});return v}
export const di=(b,m)=>{const a=b[m[1]];b[m[1]]=b[m[0]];b[m[0]]=0;return a},lui=(b,m,a)=>{b[m[0]]=b[m[1]];b[m[1]]=a}
export const nuoc=(b,ben)=>{const L=[];nuocTho(b,ben,(a,d)=>L.push([a,d]));return L.filter(m=>{const a=di(b,m),k=!biChieu(b,ben);lui(b,m,a);return k})}
// lượng giá đứng từ phía Đỏ
const viTri=(q,o)=>{const r=o/9|0,c=o%9,s=q>0?9-r:r,g=4-Math.abs(c-4);switch(Math.abs(q)){case 7:return s>4?10+g*1.5+(s===9?-8:0):s===4?2:0;case 4:return g+(s>1?4:0)+(s>4?3:0)+(s===0?-3:0);case 6:return g*.6+(c===4?4:0);case 5:return (s>0?4:0)+(s>4?3:0);case 1:return s===0?2:-6;default:return 0}}
export const giaTri=b=>{let s=0;for(let o=0;o<90;o++){const q=b[o];if(q)s+=(q>0?1:-1)*(GIA[Math.abs(q)]+viTri(q,o))}return s}
const xep=(b,L)=>L.map(m=>[b[m[1]]?GIA[Math.abs(b[m[1]])]*10-GIA[Math.abs(b[m[0]])]:0,m]).sort((x,y)=>y[0]-x[0]).map(x=>x[1])
const tim=(b,ben,s,A,B)=>{if(s===0)return ben*giaTri(b);const L=xep(b,nuoc(b,ben));if(!L.length)return -100000-s*100;let v=-1e9;for(const m of L){const a=di(b,m),t=-tim(b,-ben,s-1,-B,-A);lui(b,m,a);if(t>v)v=t;if(v>A)A=v;if(A>=B)break}return v}
export const nghi=(b,ben,sau=3,ngau=Math.random)=>{const L=xep(b,nuoc(b,ben));if(!L.length)return null;let tot=null,v=-1e9;for(const m of L){const a=di(b,m),t=-tim(b,-ben,sau-1,-1e9,-v+4)+ngau()*3;lui(b,m,a);if(t>v){v=t;tot=m}}return{m:tot,v}}
// Đỏ (hoặc ben) có chiếu hết ép buộc trong n nước không; trả danh sách nước đầu thắng
export const chieuHet=(b,ben,n)=>{const K=[];for(const m of nuoc(b,ben)){const a=di(b,m);let ok=false;const D=nuoc(b,-ben);if(!D.length)ok=true;else if(n>1){ok=true;for(const e of D){const a2=di(b,e);const x=chieuHet(b,ben,n-1).length;lui(b,e,a2);if(!x){ok=false;break}}}lui(b,m,a);if(ok)K.push(m)}return K}
// cách xướng nước cờ: "Pháo hai bình năm"
const SO=['','một','hai','ba','bốn','năm','sáu','bảy','tám','chín']
export const xuong=(b,m)=>{const q=b[m[0]],p=Math.abs(q),s=q>0?1:-1,[r,c,R,C]=[m[0]/9|0,m[0]%9,m[1]/9|0,m[1]%9],lo=x=>s>0?9-x:x+1;let dau=TEN[p]+' '+SO[lo(c)];const cung=[];for(let y=0;y<10;y++)if(y!==r&&b[y*9+c]===q)cung.push(y);if(cung.length===1&&p!==1&&p!==2&&p!==3)dau=TEN[p]+' '+((r-cung[0])*s<0?'trước':'sau');if(R===r)return dau+' bình '+SO[lo(C)];const t=(r-R)*s>0?' tấn ':' thoái ';return dau+t+(p===4||p===2||p===3?SO[lo(C)]:SO[Math.abs(R-r)])}
