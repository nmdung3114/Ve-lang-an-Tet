// Người mặc áo Tết cho đoạn Mùng 1: thêm tà áo dài, cổ đứng, hoa văn, khăn đóng vào khung người có khớp
import*as D from'./main.js'
import{Khoi,mMin,mBong,dungKhoi,Nguoi}from'./c3_chung.js'
import{Gom}from'./hinh_nguoi.js'
import{dungTa}from'./quan_ao.js'
const{T,PI,V}=D
const VANG='#e2b54a'
// hoa văn tròn: vành và nhị, áp lên mặt vải
const hoa=(q,x,y,z,r,c=VANG,n=0)=>{q.vong(r,r*.13,x,y,z,c,[n,0,0],14,[1,1,.5]);for(let i=0;i<4;i++){const a=i*PI/2+PI/4;q.o(x+r*.48*Math.cos(a),y+r*.48*Math.sin(a)*Math.cos(n),z+r*.48*Math.sin(a)*Math.sin(n),r*.3,c,[1,1,.3],6)}q.o(x,y,z,r*.2,'#f6e2a0',[1,1,.5],6)}
// dải vải: P là đường giữa [[y,z,nửa bề rộng],...], cong theo bề ngang
const vai=(P,cong,gon=0)=>{const n=P.length,m=10,p=[],id=[];for(let i=0;i<n;i++)for(let j=0;j<=m;j++){const u=j/m*2-1,[y,z,w]=P[i],s=Math.sign(cong);p.push(u*w,y+(gon?gon*Math.sin(u*9)*i/n:0),z-cong*u*u+s*.007*Math.sin(u*11)*i/n)}for(let i=0;i<n-1;i++)for(let j=0;j<m;j++){const a=i*(m+1)+j;id.push(a,a+m+1,a+1,a+1,a+m+1,a+m+2)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(id);g.computeVertexNormals();return g}
// tà áo khi ngồi: vắt qua đùi; lúc đứng dùng tà liền áo của quan_ao.js
export const taDang=(tu,o,th)=>{const k=new Khoi(),a=o.ao,v=o.vien||VANG,w=th.rw(-.03)*.86,z=th.rf(-.03)-.012
 if(tu==='dung'){const g=new Gom();dungTa(g,{...o,ta:o.ngan?-.34:o.nu?-.74:-.56},2,th);return g.khuon()}
 if(tu==='bet'){k.them(vai([[.06,w,z],[.085,.2,.3],[.09,.31,.44],[.04,.42,.47],[-.09,.47,.46]],.1),a);k.them(vai([[-.066,.468,.461],[-.092,.476,.461]],.1),v);if(o.hoa)for(const x of[-.13,.13])hoa(k,x,.106,.29,.04,o.hoa,-PI/2)}
 else{const h=tu==='thap'?.14:0;k.them(vai([[.05,w,z],[.1+h*.4,.2,.225],[.09+h,.235,.36],[.07+h,.245,.45],[-.02+h*.8,.25,.492],[-.14+h*.6,.255,.5],[-.3+h*.3,.262,.505]],.02),a);k.them(vai([[-.28+h*.3,.263,.506],[-.302+h*.3,.263,.506]],.02),v);if(o.hoa)for(const[x,y]of[[-.1,-.06],[.1,-.06],[0,-.19]])hoa(k,x,y+h*.5,.505,.034,o.hoa)}
 return k.gop()}
const caiToc=()=>{const k=new Khoi();for(const[x,y]of[[.088,.075],[.075,.1]]){for(let i=0;i<5;i++)k.o(x+.004,y+.013*Math.sin(i*1.26),.04+.013*Math.cos(i*1.26),.009,'#ff8fb2',[.6,1,1],6);k.o(x+.01,y,.04,.006,'#ffe070')}return k.gop()}
export class NguoiTet extends Nguoi{
 constructor(o){const nu=['dai','buoc','hai','bui','khan'].includes(o.kieu)?1:0;super({khoa:0,co:'coc',...o,...(o.thuong?{}:{nu,kieuAo:nu?'aodai':'aodainam',kieuQuan:'lua',kieuGiay:(o.k||1)<.78?'haigom':nu?'guoc':'da',vien:o.vien||VANG,hoa:o.hoa===0?0:o.van||VANG,...(o.khanDong?{mu:'xep',mauMu:o.khanDong}:{})})});const m=x=>{const q=new T.Mesh(x,mMin);q.castShadow=true;return q};if(o.cai){const q=m(caiToc());q.position.y=.125;this.dau.add(q)}
  this.vui=0;this.roi=0;this.nay=0}
 tuThe(t,c){super.tuThe(t,c);if(this.o.thuong)return this;this.ta=this.ta||{};for(const i in this.ta)this.ta[i].visible=false;if(!this.ta[t]){const q=this.ta[t]=new T.Mesh(taDang(t,{...this.o2,ao:this.o.ao},this.dangThan),mMin);q.castShadow=true;q.position.y=this.h;this.g.add(q)}this.ta[t].visible=true;return this}
 // nhảy cẫng lên trong n giây
 mung(n=2){this.vui=n;this.y0=this.g.position.y}
 buoc(dt,t){if(this.vui>0){this.vui-=dt;const a=Math.min(1,this.vui*2);this.g.position.y=this.y0+Math.abs(Math.sin(t*7.5))*.12*a;this.tay(0,-.24,.72,.12).tay(1,.24,.72,.12);if(this.vui<=0){this.nghi();this.g.position.y=this.y0}}super.buoc(dt,t)}
}
// phong bao đỏ
export const phongBao=(c='#d3201c')=>dungKhoi(q=>{q.hop(.088,.15,.006,0,0,0,c);q.hop(.09,.004,.0075,0,.045,0,VANG);for(const s of[-1,1]){q.hop(.003,.142,.0074,s*.039,0,0,VANG);q.hop(.081,.003,.0074,0,s*.07,0,VANG)}for(const s of[-1,1]){q.vong(.021,.0022,0,-.012,s*.0036,VANG,[0,0,0],16);for(let i=0;i<5;i++){const a=i*1.257+PI/2;q.o(.0105*Math.cos(a),-.012+.0105*Math.sin(a),s*.0038,.0066,'#ffc3cf',[1,1,.3],7)}q.o(0,-.012,s*.0045,.004,'#ffe070',[1,1,.5],6)}},mBong)
