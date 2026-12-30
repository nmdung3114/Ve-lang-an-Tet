// Chương 7, trò đá gà (chọi gà): sới tròn quây cót cạnh chỗ bắt lợn. Không máu, không cá cược; con thua quay đầu chạy ra mép sới
import * as D from './main.js'
import{rn,rg,lay,gop}from'./c7_dung.js'
import{chuan}from'./c7_do.js'
const{T,PI,V,limb,ball,tex}=D,$=i=>document.getElementById(i)
export const taoGa=({x,san,k,S,am,A})=>{const TAM=[-12.6,-3.4],BK=2.15,c0=A.td(...TAM),DT=k.DT;let R=null,g,GA=[],bat,nenB=true,t=0,hud=null
// ba con gà: màu lông và sức vóc
const LOAI=[{ten:'Gà tía',phu:'Nhanh nhẹn, ra đòn mau',nhanh:1.2,khoe:.95,ben:.96,m:{than:'#7a2416',nguc:'#5c1a12',co:['#e08a22','#d86a1c','#f0a838','#c9481c'],canh:['#8e2c18','#b8541e','#2a3a34'],duoi:['#14382c','#1d4a3a','#0f2620'],chan:'#e8b43c'}},
 {ten:'Gà ô',phu:'Đá khỏe, đòn nặng',nhanh:.92,khoe:1.2,ben:.96,m:{than:'#1a1d22',nguc:'#121418',co:['#23272e','#2c3a40','#1b2024','#31444a'],canh:['#1c2026','#26343a','#14181c'],duoi:['#16302c','#1f423c','#10201e'],chan:'#5a5a52'}},
 {ten:'Gà xám',phu:'Bền sức, lâu mệt',nhanh:.96,khoe:.95,ben:1.24,m:{than:'#7f868c',nguc:'#5d646a',co:['#d9dcd8','#c2c7c6','#eceae0','#a9b0b2'],canh:['#8d949a','#a7adb0','#4a5056'],duoi:['#33393f','#4a5157','#262b30'],chan:'#d9c06a'}}]
// một chiếc lông: dải cong theo các điểm P, rộng w theo hướng h
const longVu=(P,w,m,h)=>{const c=new T.CatmullRomCurve3(P),n=6,v=[];for(let i=0;i<n;i++){const a=c.getPoint(i/n),b=c.getPoint((i+1)/n),wa=w*Math.sin(PI*Math.min(1,.16+i/n*.82)),wb=w*Math.sin(PI*Math.min(1,.16+(i+1)/n*.82)),q=(p,s,u)=>[p.x+h.x*s*u,p.y+h.y*s*u,p.z+h.z*s*u];v.push(...q(a,-1,wa),...q(a,1,wa),...q(b,1,wb),...q(a,-1,wa),...q(b,1,wb),...q(b,-1,wb))}const e=new T.BufferGeometry();e.setAttribute('position',new T.Float32BufferAttribute(v,3));D.add('tron',e,m)}
const DO='#d8231c',mk=f=>{const m=new T.Mesh(gop(f),S.mVat);m.castShadow=true;return m},nhom=(p,...c)=>{const o=new T.Group();o.position.copy(p);o.rotation.order='YZX';if(c.length)o.add(...c);return o}
const dungGa=L=>{const M=L.m,a={L,g:new T.Group()};a.g.rotation.order='YXZ'
 // thân, ức, đuôi cong
 const than=mk(()=>{ball('tron',V(0,.0,-.02),.155,M.than,[.82,.92,1.42],13);ball('tron',V(0,.03,.12),.13,M.nguc,[.86,1.05,1],12);ball('tron',V(0,.06,-.2),.09,M.than,[.8,.9,1.2],9);for(let i=0;i<11;i++){const s=(i-5)/5,l=1-.25*Math.abs(s),r=.05*s;longVu([V(r*.4,.08,-.2),V(r,.24*l+.06,-.3),V(r*1.6,.36*l,-.44),V(r*2.2,.3*l,-.6),V(r*2.6,.1*l,-.68)],.032,M.duoi[i%3],V(.5,.35,.6).normalize())}for(let i=0;i<8;i++){const s=(i-3.5)/3.5;longVu([V(s*.05,.1,-.14),V(s*.12,.04,-.24),V(s*.15,-.08,-.3)],.022,M.co[i%4],V(1,0,.2))}})
 a.than=nhom(V(0,.4,0),than)
 // cổ và đầu
 const dau=mk(()=>{limb('tron',V(0,-.02,0),V(0,.2,.05),.066,.04,M.co[0],9);ball('tron',V(0,.235,.07),.05,DO,[.88,1,1.15],10);limb('tron',V(0,.228,.115),V(0,.21,.185),.022,.004,'#e8c05a',7);const h=new T.Shape([[-.05,0],[-.055,.05],[-.03,.032],[-.012,.072],[.008,.04],[.028,.075],[.042,.036],[.062,.055],[.06,0]].map(p=>new T.Vector2(...p)));D.add('tron',new T.ExtrudeGeometry(h,{depth:.014,bevelEnabled:false}).translate(0,0,-.007).rotateY(-PI/2).translate(0,.27,.07),DO);for(const s of[-1,1]){ball('tron',V(s*.018,.175,.12),.02,DO,[.7,1.7,.9],7);ball('tron',V(s*.04,.225,.045),.016,'#f0c8b0',[.5,1.1,1],6);ball('tron',V(s*.04,.247,.088),.0135,'#f2b02c',[.6,1,1],6);ball('tron',V(s*.047,.247,.09),.007,'#0c0c0c',[.6,1,1],5)}})
 // lông cổ, xù được
 const xu=mk(()=>{for(let j=0;j<3;j++)for(let i=0;i<12;i++){const e=(i+j*.5)/12*6.283,c=Math.cos(e),s=Math.sin(e),y=.19-j*.055,r=.036+j*.012;longVu([V(c*r,y,.05+s*r-j*.012),V(c*(r+.032),y-.05,.045+s*(r+.032)-j*.016),V(c*(r+.045),y-.13,.02+s*(r+.05)-j*.02)],.016,M.co[(i+j)%4],V(-s,0,c))}});a.xu=xu;a.co=nhom(V(0,.09,.16),dau,xu);a.than.add(a.co)
 // cánh: xòe theo trục x, gập lại dọc thân
 a.canh=[-1,1].map(s=>{const w=nhom(V(s*.1,.07,.09),mk(()=>{for(let i=0;i<9;i++){const u=i/8;longVu([V(s*.01,0,.03-u*.05),V(s*(.16+.05*(1-u)),.015,-.02-u*.1),V(s*(.42-.2*u),-.005,-.06-u*.22)],.034,M.canh[i<4?2:i%2],V(0,0,1))}for(let i=0;i<6;i++)longVu([V(s*.01,.012,.05-i*.022),V(s*.1,.025,.03-i*.03),V(s*.19,.015,-.01-i*.034)],.026,M.canh[1-i%2],V(0,0,1))}));w.s=s;a.than.add(w);return w})
 // chân: đùi, ống, ngón, cựa
 a.dui=[-1,1].map(s=>{const ong=nhom(V(0,-.15,.05),mk(()=>{limb('tron',V(0,.01,0),V(0,-.185,-.03),.018,.013,M.chan,7);for(const e of[-.5,0,.5])limb('tron',V(0,-.188,-.03),V(Math.sin(e)*.085,-.2,-.03+Math.cos(e)*.095),.011,.004,M.chan,5);limb('tron',V(0,-.188,-.03),V(0,-.2,-.085),.01,.004,M.chan,5);limb('tron',V(0,-.12,-.03),V(-s*.006,-.105,-.085),.011,.0015,'#f1ead2',6);for(let i=0;i<4;i++)limb('tron',V(0,-.04-i*.035,-.004-i*.005),V(0,-.052-i*.035,-.006-i*.005),.0185,.0185,'#b8923a',6)}));const d=nhom(V(s*.068,-.02,.01),mk(()=>{limb('tron',V(0,.02,0),V(0,-.15,.05),.07,.026,M.than,9);ball('tron',V(0,.0,0),.072,M.than,[.8,1.1,1.05],9)}),ong);d.ong=ong;d.s=s;a.g.add(d);return d})
 a.g.add(a.than);a.g.scale.setScalar(1.32);a.g.visible=false;g.add(a.g);a.st='cho';a.t=0;a.p=rn()*6;a.ph=0;return a}
const dat=(a,st)=>{a.st=st;a.t=0}
// ----- dáng điệu. o: {x,z: chỗ đứng, h: hướng nhìn, ben: hướng né}
const muot=u=>u*u*(3-2*u),kep=u=>Math.max(0,Math.min(1,u)),DA=.66,CHAM=.28
const dang=(a,dt,o)=>{a.t+=dt;a.p+=dt;const u=a.t;let y=0,f=0,l=0,ng=.1,co=.42,xu=.6,w=0,fl=0,h=[0,0],ong=[0,0],lac=.03*Math.sin(a.p*3.1),v=a.v||0;const nh=Math.sin(a.p*5.2)
 if(a.st==='cho'){co=.42+.13*nh;ng=.12+.03*Math.sin(a.p*2.6);w=.07}
 else if(a.st==='lay'){const c=kep(u/.55);y=-.075*c;ng=.12+.24*c;co=.42-.62*c;xu=.6+.5*c;w=.07+.2*c+.04*Math.sin(a.p*38)*c}
 else if(a.st==='da'){const q=kep(u/DA),s=Math.sin(PI*q);y=.5*s;f=.4*Math.sin(PI*Math.min(1,q*1.06));ng=-.85*s+.1;co=.1-.45*s;xu=1.1;w=s>.05?1:.2;fl=.75*Math.sin(u*46)*s;const d=kep((u-.1)/.16)*kep((DA-u)/.2);h=[-1.75*d,-1.35*d+.5*Math.sin(PI*kep(u/.3))*(1-d)];ong=[.5*(1-d)*s,.75*(1-d)*s];if(q>=1)dat(a,a.sau||'cho')}
 else if(a.st==='ne'){const q=kep(u/.88),s=Math.sin(PI*q);l=.42*s;y=.1*Math.sin(PI*kep(u/.35));ng=.42*s+.1;co=.42+.75*s;w=.35*s;fl=.2*Math.sin(u*40)*s;if(q>=1)dat(a,'cho')}
 else if(a.st==='dau'){const q=kep(u/.55),s=1-muot(q);f=-.42*Math.sin(PI*.5*kep(u/.16))*(q<.3?1:1-muot((q-.3)/.7));y=.13*Math.sin(PI*kep(u/.3));ng=-.42*s+.1;co=.42-.5*s;w=.85*s;fl=.5*Math.sin(u*44)*s;xu=1;if(q>=1)dat(a,'cho')}
 else if(a.st==='hut'){const q=kep(u/1.3),s=1-q;ng=.36*s+.1;co=.42+.35*s;lac=.17*Math.sin(u*9)*s;w=.4*s;fl=.15*Math.sin(u*20)*s;xu=.4;if(q>=1)dat(a,'cho')}
 else if(a.st==='chay'){ng=.3;co=.75;xu=0;w=.3;fl=.25*Math.sin(u*30)*kep(2-u);y=.02*Math.abs(Math.sin(a.ph))}
 else if(a.st==='gay'){const q=u%4.6,c=q<.9?0:kep((q-.9)/.35)*kep((3.2-q)/.4);ng=-.02-.12*c;co=.16-.3*c;xu=.2+.35*c;w=q<.9?1:.06;fl=q<.9?.8*Math.sin(u*34):0;y=q<.9?.02:0}
 else if(a.st==='uong'){const c=.5+.5*Math.sin(a.p*2.2);co=.5+1.25*muot(c);ng=.1+.35*muot(c);xu=.1}
 else if(a.st==='dung'){co=.05+.1*Math.sin(a.p*1.7);ng=-.12;xu=.12;w=.03}
 if(v>.02){a.ph+=v*dt*13;const s=Math.sin(a.ph);h=[h[0]-.6*s,h[1]+.6*s];ong=[ong[0]+Math.max(0,s)*.7,ong[1]+Math.max(0,-s)*.7]}
 const sh=Math.sin(o.h),ch=Math.cos(o.h);a.x=o.x+sh*f+ch*l*(o.ben||1);a.z=o.z+ch*f-sh*l*(o.ben||1);const K=1.32;a.g.position.set(a.x,y,a.z);a.g.rotation.set(0,o.h,lac*.6);a.than.position.y=.4+Math.min(0,y)*.0+(y<0?y*.4:0);a.than.rotation.set(ng-.28,0,lac);a.co.rotation.set(co,.22*Math.sin(a.p*2.3)*(a.st==='cho'?1:.2),0);a.xuF=(a.xuF||0)+(xu-(a.xuF||0))*Math.min(1,dt*9);const X=1+a.xuF*.85;a.xu.scale.set(X,1-.16*a.xuF,X);a.xu.position.z=-.05*a.xuF*.85
 for(const c of a.canh){const s=c.s,e=1-w;c.rotation.y=s*(1.32*e+.62*w);c.rotation.x=-1.25*e-.62*w;c.rotation.z=s*(-.16*e+.72*w*w+fl)}
 a.dui.forEach((d,i)=>{const nen=y<0?-y*5:0;d.position.y=.38+(y<0?y:0);d.rotation.x=h[i]+nen*.9;d.ong.rotation.x=ong[i]-nen*1.8});void K}
// ----- dựng sới
const dung=()=>{g=new T.Group();g.position.copy(c0);A.G.add(g)
 const cot=tex(256,64,(c,w,h)=>{c.fillStyle='#b98f4e';c.fillRect(0,0,w,h);for(let i=0;i<32;i++)for(let j=0;j<8;j++){const n=(i+j)%2;c.fillStyle=n?['#dcb873','#cfa75e','#e4c482'][(i*3+j)%3]:['#b48743','#a67a3a','#c0944e'][(i+j*2)%3];c.fillRect(i*8+.7,j*8+.7,7,7)}});cot.repeat.set(9,1)
 const tuong=new T.Mesh(new T.CylinderGeometry(BK,BK,.5,40,1,true).translate(0,.25,0),new T.MeshStandardMaterial({map:cot,side:2,roughness:.9}));tuong.castShadow=tuong.receiveShadow=true;g.add(tuong)
 g.add(new T.Mesh(gop(()=>{D.add('tron',new T.TorusGeometry(BK,.028,5,40).rotateX(PI/2).translate(0,.5,0),'#a9823c');for(let i=0;i<14;i++){const a=i/14*6.283;limb('tron',V((BK+.05)*Math.cos(a),-.1,(BK+.05)*Math.sin(a)),V((BK+.05)*Math.cos(a),.58,(BK+.05)*Math.sin(a)),.026,.022,'#8f6a30',6)}}),S.mVat))
 const san_=new T.Mesh(gop(()=>{const o=(r,m,y,x0=0,z0=0)=>{const h=new T.CircleGeometry(r,26),p=h.attributes.position;for(let i=1;i<p.count;i++){const e=Math.atan2(p.getY(i),p.getX(i)),q=x0||z0?1+.14*Math.sin(e*4+x0*7):1;p.setXY(i,p.getX(i)*q,p.getY(i)*q)}D.add('tron',h.rotateX(-PI/2).translate(x0,y,z0),m)};o(BK,'#a88458',.02);o(1.45,'#b08d62',.026);for(let i=0;i<7;i++)o(rg(.1,.26),lay(['#977349','#a07c50']),.03+i*.001,rg(-1.2,1.2)||.1,rg(-1.2,1.2))}),new T.MeshStandardMaterial({vertexColors:true,roughness:1,side:2}));san_.receiveShadow=true;g.add(san_)
 bat=[-1,1].map(()=>{const m=new T.Mesh(gop(()=>{D.add('tron',new T.CylinderGeometry(.11,.07,.07,14,1,true).translate(0,.035,0),'#d9d4c4');D.add('tron',new T.CircleGeometry(.1,14).rotateX(-PI/2).translate(0,.055,0),'#7fa3ad');D.add('tron',new T.TorusGeometry(.11,.008,5,16).rotateX(PI/2).translate(0,.07,0),'#3f6a9a')}),S.mVat);m.visible=false;g.add(m);return m})
 GA=LOAI.map(dungGa)}
// ----- bảng sức hai con, làm bằng thẻ riêng của trò này
const bang=b=>{if(b&&!hud){hud=document.createElement('div');hud.style.cssText='position:fixed;left:calc(var(--t) + 250px);right:calc(var(--p) + 112px);top:10px;max-width:460px;display:none;gap:14px;pointer-events:none;font:600 14px "Noto Sans",system-ui,sans-serif;color:#fff;text-shadow:0 1px 4px #000';for(let i=0;i<2;i++){const o=document.createElement('div'),n=document.createElement('div'),v=document.createElement('div'),r=document.createElement('i');o.style.cssText='flex:1;min-width:0';n.style.cssText='margin-bottom:3px;white-space:nowrap;text-align:'+(i?'right':'left');v.style.cssText='position:relative;height:13px;border-radius:7px;background:#11151cc4;border:1px solid #ffffff66;overflow:hidden';r.style.cssText='position:absolute;top:0;bottom:0;'+(i?'right':'left')+':0;width:100%;border-radius:7px;background:'+(i?'linear-gradient(#e58a5a,#b8481f)':'linear-gradient(#ffd976,#d9962a)');v.append(r);o.append(n,v);hud.append(o)}$('thanh').after(hud)}if(hud)hud.style.display=b?'flex':'none'}
const veBang=()=>{[R.ta,R.dich].forEach((a,i)=>{const o=hud.children[i];o.firstChild.textContent=a.L.ten+(i?'':' của bạn');o.lastChild.firstChild.style.width=Math.max(0,a.hp).toFixed(1)+'%'})}
const nutDa=c=>{const s=$('hp').style;if(c===null){s.background='';return}const p=(kep(c/1.35)*100).toFixed(0),dep=c>=.5&&c<=1;s.background=`linear-gradient(90deg,${dep?'#ff8a3c':'#ffe9b8'} ${p}%,#ffc65ae6 ${p}%)`}
// ----- vào trò: chọn gà
const GOC=(()=>{const a=A.td(TAM[0]-1,TAM[1]+1.05);return Math.atan2(a.x-c0.x,a.z-c0.z)})() // hướng đặt máy quay, nhìn về phía vòng bắt lợn
const vao=()=>{R={t:0,pha:'chon',goc:GOC,tg:0};bang(false);san.bongTai(c0);S.hung.value=.5;for(const b of bat)b.visible=false;GA.forEach((a,i)=>{a.g.visible=true;dat(a,'dung');a.v=0;a.xuF=0;a.cx=i-1});k.may=may;k.noi('Sới gà đã quây xong. Bà con ngồi kín quanh sới.',3);am.cuc();x.sau(()=>k.chon('Bạn thả con nào vào sới?',LOAI.map(l=>({nhan:l.ten,phu:l.phu})),i=>tha(i)),2.6)}
const tha=i=>{const j=lay([0,1,2].filter(a=>a!==i));Object.assign(R,{pha:'tha',tp:R.t,ta:GA[i],dich:GA[j],hiep:1,mo:0,cd:0,giu:-1,keo:0,hd:2.6,lt:0});GA.forEach((a,n)=>{a.g.visible=n===i||n===j;a.hp=100;a.sau='';a.v=0;a.chua=0});R.ta.vt=-1;R.dich.vt=1;bang(true);veBang();am.cuc();am.reo(.1,2);k.noi(LOAI[i].ten+' của bạn gặp '+LOAI[j].ten.toLowerCase()+'. Hai con gườm nhau!',3);x.sau(()=>{k.noi('Giữ “Đá” dồn sức, thả ra khi nút đỏ cam. Nút “Né” sáng thì bấm né.',5.5);vaoHiep()},3)}
const vaoHiep=()=>{R.pha='da';R.th=R.t;R.hd=R.hiep>1?1.6:3.4;R.giu=-1;R.cd=0;R.doi='';dat(R.ta,'cho');dat(R.dich,'cho');const a=k.am();if(a)a.trong(.6);k.haiNut('Né','Đá',(b,xg)=>{if(!R||R.pha!=='da')return;if(b<0){if(xg)ne()}else if(xg)giuDa();else thaDa()})}
const roi=a=>a.st==='cho'||a.st==='lay'||a.st==='hut'
const ne=()=>{const a=R.ta;R.giu=-1;nutDa(null);if(!roi(a))return;dat(a,'ne');am.quat(.05)}
const giuDa=()=>{const a=R.ta;if(!(a.st==='cho'||a.st==='lay')||R.cd>0)return;R.giu=0;dat(a,'lay')}
const thaDa=()=>{const a=R.ta;if(R.giu<0||a.st!=='lay')return;const c=R.giu;R.giu=-1;nutDa(null);R.luc=c<.22?.5:c<.5?.8:c<=1?1.25:.7;R.cd=1.25/a.L.nhanh;dat(a,'da');a.sau='cho';a.cham=0;am.quat(.12);const d=R.dich;if(R.mo<=0&&d.st==='cho'&&rn()<.2+(d.L.nhanh>1?.1:0))x.sau(()=>R&&R.pha==='da'&&d.st==='cho'&&dat(d,'ne'),.1)}
// lông bay, bụi đất
const longBay=(a,n)=>{S.manh(c0.x+a.x,.62,c0.z+a.z,n,1.25,[a.L.m.than,...a.L.m.co],.09,.42)},bui=a=>S.manh(c0.x+a.x,.06,c0.z+a.z,4,.8,['#b08d62','#977349'],.5,.5)
// b trúng đòn của a
const trung=(a,b,sm,giuThe)=>{if(R.hiep>1)sm*=1.25;b.hp-=sm;if(!giuThe)dat(b,'dau');longBay(b,sm>11?11:7);bui(b);am.quat(.13);am.bup(.2);R.rung=.6}
const cham=(a,b)=>{const ta=a===R.ta;if(b.st==='ne'&&b.t<.86){a.sau='hut';if(ta)k.noi(b.L.ten+' né được rồi!',1.6);else{R.mo=1.7;k.noi('Né đẹp! Đá trả ngay!',1.8);am.reo(.12,1.3);S.hung.value=1}return}
 if(b.st==='da'&&b.t<.5&&b.t>.02){const s=6;trung(b,a,s*b.L.khoe);trung(a,b,s*a.L.khoe);k.noi('Hai con cùng bay lên, chạm chân giữa trời!',1.8);am.reo(.14,1.5);R.hd=Math.max(R.hd,1.4);return}
 if(ta){const mo=R.mo>0,lay_=b.st==='lay',chan=lay_&&(R.luc>1.2||mo),sm=6.4*R.luc*a.L.khoe/b.L.ben*(mo?1.45:1);trung(a,b,sm,lay_&&!chan);if(chan||mo)R.hd=rg(1.6,2.4);R.mo=0;k.noi(mo?'Đòn đáp trả trúng đích!':chan?'Đá chặn trước, hay quá!':R.luc>1.2?'Cú đá đẹp! Cả sới ồ lên.':R.luc>.75?'Trúng rồi!':'Đá nhẹ quá, dồn thêm sức nào.',1.7);am.reo(R.luc>1.2||mo?.16:.07,1.5)}
 else{trung(a,b,17*a.L.khoe/b.L.ben);R.giu=-1;nutDa(null);k.noi(lay(['Trúng đòn rồi! Nhìn nút “Né” sáng nhé.','Gà mình bị đá trúng, giữ vững nào!']),1.8);am.o(.12)}}
const nghiHiep=()=>{R.pha='nghi';R.tn=R.t;R.uong=0;k.haiNut(null);x.sang(0);nutDa(null);const a=k.am();if(a)a.trong(.7);for(const b of[R.ta,R.dich])if(b.st!=='da'&&b.st!=='dau')dat(b,'dung');k.noi('Hết hiệp một, cho gà nghỉ uống nước.',3.2);x.sau(()=>{if(R.pha!=='nghi')return;bat.forEach(b=>b.visible=true);dat(R.dich,'uong');k.viec('Cho uống nước',()=>{k.viec('');R.uong=1;R.ut=R.t;dat(R.ta,'uong');am.toe(.05);S.toe(c0.x+R.ta.x,.5,c0.z+R.ta.z,10,1.2);k.noi(R.ta.L.ten+' uống nước, tỉnh hẳn ra.',2.6)})},1.6)}
const hetHiep=()=>{bat.forEach(b=>b.visible=false);R.hiep=2;k.viec('');k.noi('Vào hiệp hai!',2);vaoHiep()}
const xongTran=()=>{const thua=R.ta.hp<=0?R.ta:R.dich,th=thua===R.ta?R.dich:R.ta;R.pha='het';R.te=R.t;R.thua=thua;R.th2=th;k.haiNut(null);x.sang(0);nutDa(null);dat(thua,'chay');thua.cx=thua.x;thua.cz=thua.z;S.hung.value=1;const a=k.am();if(a)a.hoi();am.reo(.24,3.6);k.noi(th===R.ta?thua.L.ten+' quay đầu chạy. '+th.L.ten+' của bạn thắng rồi!':thua.L.ten+' nhà mình chạy ra mép sới. Đá hay lắm, bà con khen!',5);x.sau(()=>{dat(th,'gay')},1.3);x.sau(()=>am.gay(.13),2.3);x.sau(()=>{k.noi('');k.chon(th===R.ta?'Gà nhà thắng, gáy vang cả sới.':'Thua một trận vẫn vui. Đá lại chứ?',[{nhan:'Đá trận nữa',phu:'Chọn lại gà'},{nhan:'Chọn trò khác',phu:'Ra khỏi sới'}],i=>{if(i)x.xong(8);else{bang(false);vao()}})},5.6)}
// ----- từng khung hình
const O=(a,r,h)=>({x:Math.sin(a)*r,z:Math.cos(a)*r,h})
const buocDa=dt=>{const a=R.ta,d=R.dich;R.cd=Math.max(0,R.cd-dt);R.mo=Math.max(0,R.mo-dt);if(R.giu>=0){R.giu+=dt*a.L.nhanh;nutDa(R.giu);if(R.giu>1.35)thaDa()}
 if(a.st==='da'&&!a.cham&&a.t>=CHAM){a.cham=1;cham(a,d)}if(d.st==='da'&&!d.cham&&d.t>=CHAM){d.cham=1;cham(d,a)}
 // con kia: chờ, rình (báo trước), rồi bay lên đá
 const RINH=.98/Math.sqrt(d.L.nhanh);if(d.st==='dau')R.hd-=dt;if(d.st==='cho'){R.hd-=dt;if(R.hd<=0&&a.st!=='da'){dat(d,'lay');R.hd=rg(2.3,3.6)/d.L.nhanh}}else if(d.st==='lay'&&d.t>=RINH){dat(d,'da');d.sau='cho';d.cham=0;am.quat(.12)}
 const con=d.st==='lay'?RINH-d.t+CHAM:d.st==='da'&&!d.cham?CHAM-d.t:9,can=con<.86&&a.st!=='ne'&&a.st!=='da';if(can&&!R.cn){R.cn=1;k.noi('Né!',.8)}if(con>2)R.cn=0;x.sang(can?-1:R.giu<0&&R.cd<=0&&a.st==='cho'&&con>1?1:0);S.hung.value=R.mo>0||can?1:.6
 veBang();if((a.hp<=0||d.hp<=0)&&a.st!=='da'&&d.st!=='da'){xongTran();return}if(R.hiep===1&&(R.t-R.th>19||a.hp<48||d.hp<48)&&roi(a)&&roi(d)&&a.st!=='lay'&&d.st!=='lay')nghiHiep()}
const buoc=dt=>{t+=dt;if(!R){// hai con người làng thả, đá chơi cho bà con xem
  if(!nenB){for(const a of GA)a.g.visible=false;return}GA.forEach((a,i)=>a.g.visible=i<2);const w=t*.22,a=GA[0],b=GA[1];a.hen=(a.hen||2)-dt;if(a.hen<0){a.hen=rg(2.2,4.2);const[p,q]=rn()<.5?[a,b]:[b,a];if(p.st==='cho'&&q.st==='cho'){dat(p,'da');p.sau='cho';p.cham=0;p.q=q}}for(const p of[a,b]){if(!['cho','da','dau'].includes(p.st))dat(p,'cho');if(p.st==='da'&&p.q&&!p.cham&&p.t>CHAM){p.cham=1;dat(p.q,'dau');longBay(p.q,3)}p.v=.16}dang(a,dt,O(w,.52,w+PI));dang(b,dt,O(w+PI,.52,w));return}
 R.t+=dt;R.rung=Math.max(0,(R.rung||0)-dt*2.4)
 if(R.pha==='chon'){const phai=R.goc+PI/2;GA.forEach((a,i)=>{const p=O(phai,(i-1)*.78,0);dang(a,dt,{x:p.x,z:p.z,h:R.goc+(1-i)*.28+.25*Math.sin(t*.5+i*2)})});return}
 if(R.pha==='da')buocDa(dt);if(!R)return;const w=R.goc+.3*Math.sin(R.t*.33),ph=w+PI/2,tha_=R.pha==='tha'?1-muot(kep((R.t-R.tp)/2.4)):0,xa=R.pha==='nghi'?muot(kep((R.t-R.tn)/1.2))*.42:0
 for(const a of[R.ta,R.dich]){const s=a.vt,r=.56+tha_*.9+xa;a.v=R.pha==='da'?.13+.05*Math.sin(R.t*1.3):R.pha==='tha'?.35*(tha_>.01?1:0):xa>0&&xa<.42?.3:0;if(R.pha==='het'&&a===R.thua){const u=kep((R.t-R.te)/1.5),h=ph+(s<0?PI:0),e=muot(u),dx=Math.sin(h),dz=Math.cos(h),r1=1.82;a.v=u<1?1.3:0;const px=a.cx+(dx*r1-a.cx)*e,pz=a.cz+(dz*r1-a.cz)*e;if(u>=1&&a.st==='chay'&&a.t>2.2)dat(a,'dung');dang(a,dt,{x:px,z:pz,h:h+(u>=1?.5*Math.sin(t*1.2)*s:0)});continue}
  if(R.pha==='het'){const u=muot(kep((R.t-R.te-.3)/1.2)),p=O(ph,s*r*(1-u*.8),0);dang(a,dt,{x:p.x,z:p.z,h:ph+(s<0?0:PI)+chuan(w+.5*-s-(ph+(s<0?0:PI)))*u});continue}
  const p=O(ph,s*r,0);dang(a,dt,{x:p.x,z:p.z,h:ph+(s<0?0:PI),ben:s<0?1:-1})}
 bat.forEach((b,i)=>{const s=i?1:-1,p=O(ph,s*(.56+xa-.36),0);b.position.set(p.x,.03,p.z)})
 if(R.pha==='nghi'){for(const[a,m]of[[R.ta,R.uong?20*a_(R.ta):0],[R.dich,12*a_(R.dich)]])a.hp=Math.min(100,a.hp+m*dt/3);veBang();const u=R.t-R.tn;if((R.uong&&R.t-R.ut>3.2)||u>9)hetHiep()}}
const a_=a=>a.L.ben
// máy quay ngang tầm sới, luôn để gà của mình bên trái
const pc=V(0,0,0),lc=V(0,0,0);const may=dt=>{if(!R)return;const w=R.goc+(R.pha==='chon'?.12*Math.sin(R.t*.5):.3*Math.sin(R.t*.33)),C=(a,r,y)=>V(c0.x+Math.sin(a)*r,y,c0.z+Math.cos(a)*r);let r=2.6,y=1.06,L=V(c0.x,.52,c0.z);if(R.pha==='chon'){const e=muot(kep(R.t/2.6));r=5.2-2.6*e;y=2.5-1.45*e;L.y=.2}else if(R.pha==='nghi'){r=2.3;y=.95;L.set(c0.x+R.ta.x*.6,.3,c0.z+R.ta.z*.6)}else if(R.pha==='het'){const e=muot(kep((R.t-R.te)/2)),a=R.th2;r=2.6-.3*e;y=1.06-.05*e;L.set(c0.x+a.x*.8*e,.52-.24*e,c0.z+a.z*.7*e)}const P=C(w,r,y);if(!R.mc){R.mc=1;pc.copy(P);lc.copy(L)}const e=1-Math.exp(-dt*4.5);pc.lerp(P,e);lc.lerp(L,e);const q=R.rung*.02;k.cam.position.set(pc.x+q*Math.sin(R.t*61),pc.y+q*Math.sin(R.t*73),pc.z);k.cam.lookAt(lc)}
return{TAM,BK,GOC,dung,vao,buoc,tha,nen(b){nenB=b},nghi(){if(R)nutDa(null);R=null;bang(false);if(bat)for(const b of bat)b.visible=false;for(const a of GA){dat(a,'cho');a.sau='';a.v=0}},get R(){return R}}}
