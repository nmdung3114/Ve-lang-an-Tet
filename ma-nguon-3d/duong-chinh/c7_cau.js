// Chương 7, trò cầu kiều (cầu tùm), dựng theo ảnh: một thân tre dài, đầu trong gác bờ kè, đầu ngoài treo dây vào hai cây tre cao bắt chéo
import * as D from './main.js'
import{rn,rg,gop}from'./c7_dung.js'
const{T,PI,V,limb,ball,WY}=D
export const taoCau=({x,san,k,S,am,A})=>{const DT=k.DT,{q,e1,e2}=A;let R=null,g,toi,ta,ca,coT,day,cu,nenB=true,tn=0
const K0=q(114.35,9),U=V(-e1.x,0,-e1.z),LT=e2,W=(u,l=0,y=0)=>V(K0.x+U.x*u+LT.x*l,y,K0.z+U.z*u+LT.z*l) // u: từ bờ ra ngoài, l: sang trái
const Lp=16.6,ZX=14.3,CH=5.4,yT=u=>.09-.93*u/16,KT=13.35,U0=.75,U1=.55
const dung=()=>{const G=A.G,TRE='#cfae62';g=new T.Group();g.position.copy(K0);g.rotation.y=Math.atan2(U.x,U.z);G.add(g)
 const dot=(a,b,r1,r2,c)=>{limb('tron',a,b,r1,r2,c,9);const n=Math.floor(a.distanceTo(b)/.75),d=b.clone().sub(a).normalize().multiplyScalar(.024);for(let i=1;i<n;i++){const p=a.clone().lerp(b,i/n),r=(r1+(r2-r1)*i/n)*1.13;limb('tron',p.clone().sub(d),p.clone().add(d),r,r,'#a08040',8)}}
 // hai cây tre cao bắt chéo và một cây dựng sau, đều cắm xuống đáy ao
 const N1=V(-3.3,11,ZX+.12),N2=V(3.5,10.7,ZX-.12),N3=V(.25,12,ZX+.7)
 const m=new T.Mesh(gop(()=>{dot(V(4,-2.4,ZX+.12),N1,.13,.06,TRE);dot(V(-4,-2.4,ZX-.12),N2,.13,.06,'#c4a052');dot(V(.1,-2.4,ZX+.75),N3,.09,.045,'#b8944c');for(let i=0;i<5;i++)D.add('tron',new T.TorusGeometry(.2,.028,5,12).rotateX(PI/2+(i-2)*.16).translate(.02,CH-.1+i*.06,ZX+.05),'#7a5a2a')
  // dây cờ đuôi nheo quấn dọc hai cây tre
  for(const[a,b]of[[V(3.6,-1,ZX+.16),N1],[V(-3.6,-1,ZX-.16),N2]])S.dayCo(a,b.clone().add(V(0,-.6,0)),-.06,20)
  // đầu trong gác bờ: hai cọc kẹp
  for(const s of[-.24,.24])limb('tron',V(s,-.5,.15),V(s,.55,.15),.055,.045,'#b8944c',7);limb('tron',V(-.3,.02,.15),V(.3,.02,.15),.05,.05,'#b8944c',6)}),S.mVat);m.castShadow=true;g.add(m)
 const the=p=>g.localToWorld(p.clone());g.updateMatrixWorld(true);const t1=the(N1),t2=the(N2),t3=the(N3)
 S.co([[t1,1.5],[t2,1.5],[t3,1.35]].map(([p,s])=>({x:p.x,y:p.y-1.1,z:p.z,h:2.1,s})),G)
 // dây cờ giăng từ bờ lên ngọn
 G.add(new T.Mesh(gop(()=>{const c=q(98,-1.1,3.4),d=q(82,-1.1,3),e=q(116.2,2.6,3.2),f=q(116.8,17,3.2);for(const p of[c,d,e,f])limb('tron',V(p.x,0,p.z),V(p.x,p.y+.1,p.z),.045,.035,'#c8a25a',6);S.dayCo(c,t2.clone().setY(8.8),1.1,22);S.dayCo(d,t1.clone().setY(8.4),1.4,26);S.dayCo(e,t1.clone().setY(9.4),1.2,26);S.dayCo(f,t2.clone().setY(9),1.3,26);S.dayCo(d,c,.5,16)}),S.mVat))
 // thân tre đung đưa quanh đầu gác bờ
 toi=new T.Group();const t=new T.Mesh(gop(()=>{dot(V(0,yT(-.5),-.5),V(0,yT(Lp),Lp),.115,.085,TRE);for(const z of[ZX-.1,ZX+.1])D.add('tron',new T.TorusGeometry(.13,.025,5,12).translate(0,yT(z),z),'#7a5a2a')}),S.mVat);t.castShadow=true;toi.add(t);g.add(toi)
 // chùm cờ thưởng buộc ở dây treo
 coT=new T.Mesh(gop(()=>{[['#e02020',0],['#ffd21f',2.1],['#2fa04a',4.2]].forEach(([c,a])=>{const h=new T.BufferGeometry(),r=(d,y)=>[d*Math.cos(a),y,ZX+d*Math.sin(a)];h.setAttribute('position',new T.Float32BufferAttribute([...r(.02,yT(ZX)+1.95),...r(.02,yT(ZX)+1.45),...r(.7,yT(ZX)+1.68)],3));D.add('tron',h,c)});ball('tron',V(0,yT(ZX)+1.35,ZX),.13,'#e02020',[1,1,1],8);limb('tron',V(0,yT(ZX)+1.3,ZX),V(0,yT(ZX)+.95,ZX),.05,.012,'#ffcf3a',6)}),S.mVat);toi.add(coT)
 day=[-1,1].map(()=>{const m=new T.Mesh(new T.CylinderGeometry(.018,.018,1,5,1,true),new T.MeshStandardMaterial({color:0xd9c9a0,roughness:1}));g.add(m);return m})
 // người đi cầu, mặc đồ đỏ
 const bd=gop(()=>{D.nguoi(0,0,0,{ao:'#d3201c',quan:'#c41c1a',tay:1,hd:[[-.72,1.34,.06],[.72,1.34,.06]]});D.add('tron',new T.CylinderGeometry(.165,.172,.09,9,1,true).translate(0,.99,0),'#ffcf3a')});bd.setAttribute('pha',new T.InstancedBufferAttribute(new Float32Array([-1]),1));bd.setAttribute('vui',new T.InstancedBufferAttribute(new Float32Array([0]),1));ca=new T.InstancedMesh(bd,S.mNg,1);ca.setMatrixAt(0,new T.Matrix4());ca.frustumCulled=false;ta=new T.Group();ta.rotation.order='YXZ';ta.add(ca);cu=new T.Mesh(gop(()=>{limb('tron',V(0,-.35,0),V(0,1.15,0),.02,.015,'#c9a24e',6);const h=new T.BufferGeometry();h.setAttribute('position',new T.Float32BufferAttribute([0,1.13,0,0,.6,0,.72,.86,-.1],3));D.add('tron',h,'#e02020')}),S.mVat);cu.position.set(.72,1.34,.06);cu.visible=false;ta.add(cu);toi.add(ta)}
const pha=v=>{ca.geometry.attributes.pha.setX(0,v);ca.geometry.attributes.pha.needsUpdate=true}
// đung đưa: quay quanh đầu bờ, nhún theo bước chân
const dua=(t,u,g0,bu)=>{const e=.5+.5*Math.min(1,u/9);toi.rotation.y=(.030*Math.sin(t*1.15)+.013*Math.sin(t*2.05+1))*e-g0*.045;toi.rotation.x=.006*Math.sin(t*1.7)+.0045*Math.sin(bu||0)+.008*Math.min(1,u/12);toi.updateMatrix();const a=V(0,0,0),b=V(0,0,0),up=V(0,1,0);day.forEach((m,i)=>{a.set((i?.09:-.09),CH,ZX);b.set((i?.05:-.05),yT(ZX),ZX).applyMatrix4(toi.matrix);const d=b.clone().sub(a),l=d.length();m.position.copy(a).addScaledVector(d,.5);m.scale.set(1,l,1);m.quaternion.setFromUnitVectors(up,d.normalize())})}
// ve: 1 lượt ra, -1 lượt về. R.g luôn tính theo người: dương là ngả sang trái của người đi, cũng là trái màn hình vì máy quay ở sau lưng
const batDi=()=>{Object.assign(R,{pha:'di',u:R.ve>0?U0:KT,g:0,w:0,giu:0,tg:0,ph:0,lech:rg(0,6)});k.haiNut('Nghiêng trái','Nghiêng phải',(b,xg)=>{if(!R||R.pha!=='di')return;if(xg){R.giu=b;R.w+=-b*.05}else if(R.giu===b)R.giu=0})}
const vao=()=>{R={t:0,pha:'cho',ve:1,u:U0,g:0,w:0,nga:0,ph:0};cu.visible=false;coT.visible=true;pha(-1);san.bongTai(W(8));S.hung.value=.7;k.noi('Ra đầu treo giật cờ, rồi đi ngược về bờ mới là thắng.',4.4);x.sau(()=>{if(!R)return;k.noi('Người ngả bên nào thì giữ nút bên kia.',5);batDi()},4.2);k.may=may}
const nghi=()=>{R=null;if(ta){cu.visible=false;coT.visible=true;ta.visible=nenB}}
const buoc=dt=>{tn+=dt;if(!R){if(!nenB){dua(tn,0,0);return}
  // người làng đi thử: ra rồi quay vào
  const v=tn%26,u=v<11?.8+v*1.02:v<13?12.02:v<24?12.02-(v-13)*1.02:.8,di=v<11||(v>13&&v<24),h=v<12?0:v<13?(v-12)*PI:v<24?PI:v<25?PI*(1-(v-24)):0,gg=.17*Math.sin(tn*1.9)+.07*Math.sin(tn*3.1);dua(tn,u,gg,tn*4);pha(di?tn*4.2:-1);ta.visible=true;ta.position.set(0,yT(u)+.11,u);ta.rotation.set(0,h,h>1.6?gg:-gg);return}
 R.t+=dt;ta.visible=true
 const ve=R.ve,HY=ve>0?0:PI
 if(R.pha==='di'){R.tg+=dt;const kh=1/(1+R.nga*.5),xa=Math.min(1,R.u/9),n2=ve<0?1.22:1,gio=(.55*Math.sin(R.tg*.9*n2+R.lech)+.42*Math.sin(R.tg*1.73*n2+1.3+R.lech*2)+(ve<0?.34*Math.sin(R.tg*2.9+R.lech):0))*(.4+.6*xa)*kh*Math.min(1,R.tg/2.5);R.w+=(.55*kh*R.g+gio*(ve>0?.5:.56)-1.5*R.w-R.giu*.85)*dt;R.g+=R.w*dt;const ch=Math.max(.28,1-Math.abs(R.g)*1.5);R.u+=ve*dt*(ve>0?.74:.82)*ch;R.ph+=dt*4.6*ch;pha(R.ph);dua(tn,R.u,R.g*ve,R.ph);k.thanh(ve>0?(R.u-U0)/(KT-U0):1-(R.u-U1)/(KT-U1),Math.abs(R.g)>.34?'Nghiêng quá!':ve>0?'Đi ra giật cờ':'Đi về bờ');x.sang(Math.abs(R.g)>.13?(R.g>0?1:-1):0);S.hung.value=.55+Math.min(.45,Math.abs(R.g)*1.2)
  if(Math.abs(R.g)>.2&&R.t-(R.tr||0)>5){R.tr=R.t;am.reo(.08,1)}if(!R.n1&&ve>0&&R.u>7&&R.nga<1){R.n1=1;k.noi('Càng ra xa cầu càng đung đưa, cứ đi chậm mà chắc.',3.5)}if(!R.n2&&ve<0&&R.u<5){R.n2=1;k.noi('Sắp tới bờ rồi, giữ thẳng người!',3)}
  if(ve>0&&R.u>=KT){R.pha='quay';R.td=R.t;R.giu=0;k.haiNut(null);x.sang(0);k.thanh(null);coT.visible=false;cu.visible=true;S.hung.value=1;pha(-1);am.reo(.2,2.6);const a=k.am();if(a)a.trong(.7);k.noi('Giật được cờ! Mới được nửa đường, quay về bờ nào.',4);x.sau(()=>{R.ve=-1;batDi();k.noi('Lượt về cầu lắc nhanh hơn đấy.',3)},3.1)}
  else if(ve<0&&R.u<=U1){R.pha='toi';R.td=R.t;R.giu=0;k.haiNut(null);x.sang(0);k.thanh(null);S.hung.value=1;pha(-1);am.reo(.27,4);const a=k.am();if(a)a.hoi();k.noi(R.nga?'Chạm bờ, thắng rồi! Ướt áo mà vui.':'Chạm bờ, thắng rồi! Đi về trọn vẹn, không ngã lần nào.',6);x.sau(()=>am.reo(.18,3),2.2);x.sau(()=>k.viec('Chọn trò khác',()=>x.xong(1)),2.8)}
  else if(Math.abs(R.g)>.62){R.pha='nga';R.td=R.t;R.nga++;R.giu=0;k.haiNut(null);x.sang(0);k.thanh(null);R.ben=Math.sign(R.g);R.tum=0;pha(-1)}}
 else dua(tn,R.u,R.pha==='toi'||R.pha==='quay'?.1*Math.sin(tn*1.6):0,0)
 const b2=R.ben*ve // bên ngã theo khung cầu: dương là +x
 if(R.pha==='nga'){const u=R.t-R.td;if(u>.55&&!R.tum){R.tum=1;const p=W(R.u,b2*1.25);for(let i=0;i<3;i++)x.sau(()=>S.song(p.x,p.z,1.1+i*.5),i*.22);S.toe(p.x,WY+.05,p.z,DT?36:64,4.8);am.toe(.32);x.sau(()=>am.cuoi(.17),.45);x.sau(()=>am.cuoi(.13),1.6);S.hung.value=1;k.noi(['Tùm! Cả bờ ao cười vang.','Tùm lần nữa! Bà con cười nghiêng ngả.','Lại tùm! Nước ao mát lắm.'][(R.nga-1)%3],4.5);x.sau(()=>R.pha==='nga'&&k.viec(ve>0?'Leo lên đi lại':'Bám dây trèo lên',()=>{k.viec('');batDi();k.noi(ve<0?'Cờ vẫn còn trên tay, đi lại lượt về thôi.':R.nga>1?'Lần này đi vững hơn rồi đấy.':'Đi lại nào, mắt nhìn về phía chùm cờ.',3.5)}),1.5)}
  const y0=yT(R.u)+.11;if(u<.55){const e=(u/.55)**2;ta.position.set(b2*1.25*e,y0-1.25*e,R.u);ta.rotation.set(.3*e,HY,-R.ben*(.62+1.1*e))}else{const n=Math.min(1,(u-.55)/.9);ta.position.set(b2*1.25,WY-1.5+(n<.35?-.5*Math.sin(n/.35*PI):.07*Math.sin(u*3.2)),R.u);ta.rotation.set(0,HY-R.ben*1.9*n,.06*Math.sin(u*2.6));if(u>1.5&&Math.floor(u*1.4)!==R.vs){R.vs=Math.floor(u*1.4);const p=W(R.u,b2*1.25);S.song(p.x,p.z,.8)}}}
 else if(R.pha==='quay'){const u=R.t-R.td,e=Math.min(1,Math.max(0,(u-.9)/1.5)),h=e*e*(3-2*e);ta.position.set(0,yT(R.u)+.11,R.u);ta.rotation.set(0,PI*h,.09*Math.sin(u*4)*(1-h*.5))}
 else{const e=R.pha==='toi'?Math.min(1,(R.t-R.td)/1.3):0,h=e*e*(3-2*e);ta.position.set(0,R.pha==='toi'?yT(R.u)+.11+(.02-yT(R.u)-.11)*h+.12*Math.abs(Math.sin(tn*5))*h:yT(R.u)+.11,R.u-h*1.0);ta.rotation.set(0,HY+h*(PI-.35),-R.g*(1-h)*1.05)}}
const pc=V(0,0,0),lc=V(0,0,0);const may=dt=>{if(!R)return;const u=R.u,ve=R.ve,y=yT(u),sw=toi.rotation.y*u*.45,lat=ve>0?1.05:1.05+Math.max(0,u-8)*.13;let P=W(u-ve*3.9,lat+sw,y+2.0),L=W(u+ve*4,-.75+sw*.6,y+.75);if(R.pha==='cho'){const e=Math.min(1,R.t/4.2),s=1-e*e*(3-2*e);P=W(u-3.9+s*8,1.05+s*9,y+2.0+s*1.6);L=W(u+4+s*5,-.75*(1-s),y+.75+s*2.4)}else if(R.pha==='nga'){const b2=R.ben*ve;P=W(u-ve*2.7,-b2*.9,y+2.1);L=W(u+ve*.7,b2*.9,WY+.5)}
 else if(R.pha==='quay'){const e=Math.min(1,Math.max(0,(R.t-R.td-.5)/2.3)),a=PI*e*e*(3-2*e);P=W(u-3.9*Math.cos(a),1.05+.65*(a/PI)+3.4*Math.sin(a),y+2+.3*Math.sin(a));L=W(u+4*Math.cos(a),-.75*Math.abs(Math.cos(a)),y+.75+.25*Math.sin(a))}
 else if(R.pha==='toi'){const e=Math.min(1,(R.t-R.td)/2.2),h=e*e*(3-2*e);P=W(u+3.9-.7*h,1.05+.9*h,y+2-.35*h);L=W(u-4+3*h,-.75+.55*h,y+.75+.35*h)}if(!R.mc){R.mc=1;pc.copy(P);lc.copy(L)}const e=1-Math.exp(-dt*(R.pha==='quay'?9:5));pc.lerp(P,e);lc.lerp(L,e);k.cam.position.copy(pc);k.cam.lookAt(lc);if(R.pha==='di')k.cam.rotateZ(R.g*.2)}
return{dung,vao,buoc,nghi,nen(b){nenB=b},GIUA:q(101,9),get R(){return R}}}
