// Người mặc áo Tết cho đoạn Mùng 1: thêm tà áo dài, cổ đứng, hoa văn, khăn đóng vào khung người có khớp
import*as D from'./main.js'
import{Khoi,mMin,mBong,dungKhoi,Nguoi}from'./c3_chung.js'
const{T,PI,V}=D
const VANG='#e2b54a'
// hoa văn tròn: vành và nhị, áp lên mặt vải
const hoa=(q,x,y,z,r,c=VANG,n=0)=>{q.vong(r,r*.13,x,y,z,c,[n,0,0],14,[1,1,.5]);for(let i=0;i<4;i++){const a=i*PI/2+PI/4;q.o(x+r*.48*Math.cos(a),y+r*.48*Math.sin(a)*Math.cos(n),z+r*.48*Math.sin(a)*Math.sin(n),r*.3,c,[1,1,.3],6)}q.o(x,y,z,r*.2,'#f6e2a0',[1,1,.5],6)}
// dải vải: P là đường giữa [[y,z,nửa bề rộng],...], cong theo bề ngang
const vai=(P,cong,gon=0)=>{const n=P.length,m=10,p=[],id=[];for(let i=0;i<n;i++)for(let j=0;j<=m;j++){const u=j/m*2-1,[y,z,w]=P[i],s=Math.sign(cong);p.push(u*w,y+(gon?gon*Math.sin(u*9)*i/n:0),z-cong*u*u+s*.007*Math.sin(u*11)*i/n)}for(let i=0;i<n-1;i++)for(let j=0;j<m;j++){const a=i*(m+1)+j;id.push(a,a+m+1,a+1,a+1,a+m+1,a+m+2)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(id);g.computeVertexNormals();return g}
const taDang=(tu,o)=>{const k=new Khoi(),a=o.ao,r=o.beo||1,v=o.vien||VANG,dai=o.ngan?.3:.74
 if(tu==='dung'){for(const s of[1,-1]){const P=[[.035,s*.128*r,.18*r],[-.03,s*.148*r,.19*r],[-.1,s*.156*r,.194*r],[-.3*dai/.74,s*.164*r,.197*r],[-.55*dai/.74,s*.172*r,.2*r],[-dai,s*.178*r,.206*r]];k.them(vai(P,s*.07),a);k.them(vai([[-dai+.022,s*(.178*r+.003),.206*r],[-dai,s*(.178*r+.003),.206*r]],s*.07),v)}if(o.hoa!==0)for(const[x,y]of o.ngan?[[-.08,-.16],[.08,-.16]]:[[0,-.2],[-.095,-.36],[.095,-.36],[0,-.53]])hoa(k,x,y*(dai/.74),.166*r+.018*-y-.07*(x/.2)**2,.034,o.van||VANG)}
 else if(tu==='bet'){k.them(vai([[.1,.138*r,.2*r],[.105,.2,.32],[.1,.31,.45],[.04,.42,.47],[-.09,.47,.46]],.1),a);k.them(vai([[-.066,.468,.461],[-.092,.476,.461]],.1),v);if(o.hoa!==0)for(const x of[-.13,.13])hoa(k,x,.106,.29,.04,o.van||VANG,-PI/2)}
 else{const h=tu==='thap'?.14:0;k.them(vai([[.1,.14*r,.2*r],[.125+h*.4,.22,.225],[.09+h,.4,.2],[.055+h,.475,.2],[-.12+h*.6,.49,.2],[-.3+h*.3,.5,.205]],.012),a);k.them(vai([[-.28+h*.3,.503,.206],[-.302+h*.3,.503,.206]],.012),v);if(o.hoa!==0)for(const[x,y]of[[-.1,-.06],[.1,-.06],[0,-.19]])hoa(k,x,y+h*.5,.505,.034,o.van||VANG)}
 return k.gop()}
const than=o=>{const k=new Khoi(),r=o.beo||1,v=o.vien||VANG,z=(x,y)=>.68*Math.sqrt(Math.max(.001,(.171*r)**2-x*x))+.004
 k.tien([[.056,.525],[.061,.59],[.056,.592]],0,0,.012,o.ao,16);k.vong(.059,.0045,0,.59,.012,v,[PI/2,0,0],16)
 // vạt cài chéo, khuy
 k.day([[0,.53,.075],[.05,.47,z(.05,.47)-.012],[.11,.4,z(.11,.4)+.002],[.15,.3,z(.15,.3)+.006]],.005,v,10,4);for(const[x,y]of[[.03,.5],[.1,.415],[.143,.32]])k.o(x,y,z(x,y)+.004,.011,'#fff0c0',[1,1,.7],7)
 if(o.hoa!==0)for(const[x,y,s]of[[-.075,.36,1],[.03,.25,1.15],[-.085,.15,1],[.09,.12,1]])hoa(k,x,y,z(x,y)+.002,.029*s,o.van||VANG)
 return k.gop()}
// khăn đóng xếp nếp, đầu tính từ tâm đầu
const khanDong=c=>new Khoi().vong(.103,.017,0,.05,-.006,c,[PI/2-.1,0,0],22).vong(.105,.017,0,.071,-.008,new T.Color(c).multiplyScalar(1.25),[PI/2-.1,0,0],22).vong(.104,.017,0,.092,-.01,c,[PI/2-.1,0,0],22).vong(.1,.016,0,.112,-.012,new T.Color(c).multiplyScalar(1.25),[PI/2-.1,0,0],22).gop()
const caiToc=()=>{const k=new Khoi();for(const[x,y]of[[.088,.075],[.075,.1]]){for(let i=0;i<5;i++)k.o(x+.004,y+.013*Math.sin(i*1.26),.04+.013*Math.cos(i*1.26),.009,'#ff8fb2',[.6,1,1],6);k.o(x+.01,y,.04,.006,'#ffe070')}return k.gop()}
export class NguoiTet extends Nguoi{
 constructor(o){super({khoa:0,co:'coc',...o});const m=x=>{const q=new T.Mesh(x,mMin);q.castShadow=true;return q};if(!o.thuong)this.than.add(m(than(this.o)));if(o.khanDong){const q=m(khanDong(o.khanDong));q.position.y=.125;this.dau.add(q)}if(o.cai){const q=m(caiToc());q.position.y=.125;this.dau.add(q)}
  // miệng cười: vệt cong hồng ngoài khung miệng cũ
  this.vui=0;this.roi=0;this.nay=0}
 tuThe(t,c){super.tuThe(t,c);if(this.o.thuong)return this;this.ta=this.ta||{};for(const i in this.ta)this.ta[i].visible=false;if(!this.ta[t]){const q=this.ta[t]=new T.Mesh(taDang(t,this.o),mMin);q.castShadow=true;q.position.y=this.h;this.g.add(q)}this.ta[t].visible=true;return this}
 // nhảy cẫng lên trong n giây
 mung(n=2){this.vui=n;this.y0=this.g.position.y}
 buoc(dt,t){if(this.vui>0){this.vui-=dt;const a=Math.min(1,this.vui*2);this.g.position.y=this.y0+Math.abs(Math.sin(t*7.5))*.12*a;this.tay(0,-.24,.72,.12).tay(1,.24,.72,.12);if(this.vui<=0){this.nghi();this.g.position.y=this.y0}}super.buoc(dt,t)}
}
// phong bao đỏ
export const phongBao=(c='#d3201c')=>dungKhoi(q=>{q.hop(.088,.15,.006,0,0,0,c);q.hop(.09,.004,.0075,0,.045,0,VANG);for(const s of[-1,1]){q.hop(.003,.142,.0074,s*.039,0,0,VANG);q.hop(.081,.003,.0074,0,s*.07,0,VANG)}for(const s of[-1,1]){q.vong(.021,.0022,0,-.012,s*.0036,VANG,[0,0,0],16);for(let i=0;i<5;i++){const a=i*1.257+PI/2;q.o(.0105*Math.cos(a),-.012+.0105*Math.sin(a),s*.0038,.0066,'#ffc3cf',[1,1,.3],7)}q.o(0,-.012,s*.0045,.004,'#ffe070',[1,1,.5],6)}},mBong)
