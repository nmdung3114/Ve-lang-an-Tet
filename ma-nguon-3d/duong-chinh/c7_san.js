// Chương 7, sân hội trước Đám Hát: Đình Đụn, cờ, người xem, hát trống quân
import * as D from './main.js'
import{rn,rg,lay,mt,gop}from'./c7_dung.js'
import{BC_S,BC_D}from'./c7_bc.js'
const{T,PI,V,pt,at,limb,ball,sc,CAY,MV}=D
export const taoSan=x=>{x=Object.create(x);let luot=0;{const s0=x.sau;x.sau=(f,g)=>{const l=luot;s0(()=>{if(l===luot)f()},g)}}const{k,S,am}=x,DT=k.DT,G=new T.Group();G.visible=false;sc.add(G)
const S0=477,DD=9.9,W=(a,b)=>pt(S0-b,DD+a),quay=(p,q)=>Math.atan2(q.x-p.x,q.z-p.z)
const troi=sc.children.find(o=>o.isMesh&&o.material.isShaderMaterial&&o.material.uniforms.am&&o.material.side===1)
{const[,t]=at(S0),m=S.dinhDun(),p=W(0,0);m.applyMatrix4(new T.Matrix4().makeBasis(V(-t.z,0,t.x),V(0,1,0),V(-t.x,0,-t.z)).setPosition(p));G.add(m)}
// băng rôn: dựng bằng hàm chung rồi chuyển vào nhóm của chương
const ron=(s,f)=>{const[p,t]=at(s);let b;D.K(new T.Matrix4().makeBasis(V(-t.z,0,t.x),V(0,1,0),V(-t.x,0,-t.z)).setPosition(p),0,()=>{b=f()});G.add(b);return b}
ron(465,()=>D.bien(0,4.75,0,7.4,1.05,0,'HỘI LÀNG GẠO','#c8161c','#ffe25a','THÁI BÌNH XƯỚNG CA'));ron(S0,()=>D.bien(DD-4.2,3.02,0,5.6,.6,-1,'THÁI BÌNH XƯỚNG CA','#c8161c','#ffe25a'))
{const g=gop(()=>{for(const d of[-4.15,4.15]){const p=pt(465,d);limb('tron',V(p.x,0,p.z),V(p.x,6.2,p.z),.09,.07,'#cfa85c',8);for(const y of[1.1,2.4,3.7,5.0])limb('tron',V(p.x,y,p.z),V(p.x,y+.16,p.z),.11,.11,'#c8261e',8);ball('tron',V(p.x,5.35,p.z),.26,'#d8b562',[1,.8,1],8)}const a=pt(465,-4.6),b=pt(465,4.6);for(const y of[4.15,5.35])limb('tron',V(a.x,y,a.z),V(b.x,y,b.z),.06,.06,'#cfa85c',7)
 // dây cờ đuôi nheo từ nóc Đình Đụn toả ra
 for(const[s,d,h]of[[466,-3.9,5.6],[474,-5.8,5.4],[481,-5.8,5.4],[489,-3.9,5.6]])S.dayCo(V(...Object.values(W(-.4,s>S0?-5:5).setY(7.6))),pt(s,d,h),.9,16)});const m=new T.Mesh(g,S.mVat);m.castShadow=true;G.add(m)}
// cờ hội
{const C=[];for(let s=440;s<=516;s+=7.6){if(Math.abs(s-465)<2)continue;C.push({...pt(s,-4.35),h:rg(4,4.5),s:1.25});if(s<466||s>488)C.push({...pt(s,4.95),h:rg(4,4.6),s:1.3})}for(const s of[467.2,472,477,482,486.8])C.push({...pt(s,14.6),h:4.2,s:1.35});for(const d of[7,11])for(const s of[466.9,487.1])C.push({...pt(s,d),h:4,s:1.2});S.co(C.map(a=>({x:a.x,y:0,z:a.z,h:a.h,s:a.s})),G)}
// ----- người xem quanh sân
const nguoi=[],dat=(p,q,o={})=>nguoi.push({n:lay(S.HOI),x:p.x,y:p.y,z:p.z,r:quay(p,q)+rg(-.3,.3),c:rn()<.17?rg(.6,.74):rg(.94,1.04),v:lay([.3,.6,.8,1]),...o})
const f=DT?1:1.5,rai=(s0,s1,d0,d1,n,q)=>{n=Math.round(n*f);for(let i=0;i<n;i++){const s=s0+(s1-s0)*(i+rg(.15,.85))/n;dat(pt(s,rg(d0,d1)),q(s))}}
rai(467,487,4.4,5.2,16,s=>W(-1,(S0-s)*.4));rai(468,486,-5.9,-4.3,12,s=>W(-1,0));rai(440,464,-4.3,-3.2,10,s=>pt(s+8,3));rai(490,514,-4.2,-3.2,9,s=>pt(s-8,3));rai(467.6,486.4,14,14.5,15,s=>pt(s,30));for(const z of[-8.9,8.9])for(let i=0;i<4;i++)dat(W(-3+i*1.8,z+rg(-.3,.3)),W(-1,0))
// các cụ ngồi bàn trà trước cổng: đứng chuyện trò thành nhóm
for(const[s,d]of[[452,-3.4],[459,3.6],[493,3.4],[505,-3.2]]){const c=pt(s,d);for(let i=0;i<3;i++){const a=i*2.1+s,p=V(c.x+.62*Math.cos(a),0,c.z+.62*Math.sin(a));dat(p,c,{v:.15,n:lay(['cu','cudo','nam1','nu1','nu3','nam2'])})}}
const bc=pt(BC_S,BC_D),damSan=S.dam(nguoi.filter(a=>Math.hypot(a.x-bc.x,a.z-bc.z)>3.1),G)
// người hát trên bục và người cầm trống
const hat=[];for(let i=0;i<3;i++){const a=W(-1.55-i*.42,-2.35-i*.55).setY(.76),b=W(-1.55-i*.42,2.35+i*.55).setY(.76);hat.push({n:['nu1','nu2','nu3'][i],x:a.x,y:a.y,z:a.z,r:quay(a,W(-4,1.2)),v:.5},{n:['nam1','nam3','nam2'][i],x:b.x,y:b.y,z:b.z,r:quay(b,W(-4,-1.2)),v:.5})}{const p=W(-1.42,0).setY(.76);hat.push({n:'trai',x:p.x,y:p.y,z:p.z,r:quay(p,W(-4,0)),v:.75})}const damHat=S.dam(hat,G)
const di=S.diHoi(DT?20:34,441,513,G);G.add(S.vongM,S.giotM)
// ----- hai cây bàng ở bến tạm nhấc đi để dựng Đình Đụn, tan hội trả lại
const cay=[];{const P=[pt(472,8.2),pt(484,8.4)],m=new T.Matrix4(),v=V(0,0,0);for(const o of sc.children)if(o.isInstancedMesh&&(o.material===CAY.bang[1]||o.material===MV))for(let i=0;i<o.count;i++){o.getMatrixAt(i,m);v.setFromMatrixPosition(m);if(P.some(p=>Math.hypot(p.x-v.x,p.z-v.z)<.5))cay.push([o,i,m.clone()])}}
const nhac=b=>{for(const[o,i,m]of cay){o.setMatrixAt(i,b?new T.Matrix4().makeScale(0,0,0).setPosition(m.elements[12],0,m.elements[14]):m);o.instanceMatrix.needsUpdate=true}}
const bongTai=p=>{k.nang.target.position.set(p.x,0,p.z);k.nang.position.set(p.x-78,62,p.z+34);k.nang.shadow.needsUpdate=true};let bx=1e9,bz=0
// ----- hát trống quân: mọi câu đều là câu ca của làng
const BAI=[['Vua Trần có lệnh tuyển binh','Chống giặc Nguyên thắng, thái bình xướng ca',['Kéo lên Đình Đụn cao ngây nhất trời','Đủ cho quân sĩ bốn mùa lương ăn']],['Ba năm một lệ làng ta','Dần, Thân, Tỵ, Hợi múa ca tưng bừng',['Nhớ ngày chạp Tổ rủ nhau cùng về','Cảo Linh vào đám ngất trời là cao']],['Cả làng chuyển thóc nhà Vua','Đủ cho quân sĩ bốn mùa lương ăn',['Dựng kèo, kéo cột âm thầm vui thay','Dệt ra tấm vải, công chàng công em']],['Đồng tâm kéo có một ngày','Kéo lên Đình Đụn cao ngây nhất trời',['Chống giặc Nguyên thắng, thái bình xướng ca','Nhớ ngày chạp Tổ rủ nhau cùng về']],['Tiếng đồn đã khắp mọi nơi','Cảo Linh vào đám ngất trời là cao',['Dần, Thân, Tỵ, Hợi múa ca tưng bừng','Đủ cho quân sĩ bốn mùa lương ăn']]]
let H=null;const nhip=()=>[0,.3,.6,1.05,1.35].forEach((a,i)=>x.sau(()=>H&&am.trong(i===0||i===3?.6:.35),a))
const vong=()=>{if(!H)return;if(H.i>=BAI.length){H.ket=1;k.thanh(null);S.hung.value=1;am.reo(.2,3.2);nhip();k.noi('Tiếng trống quân vừa dứt, tiếng cười còn rộn mặt ao.',6);x.sau(()=>k.viec('Về sân hội',()=>{H=null;x.xong(3)}),2);return}
 const[l,d,sai]=BAI[H.i];k.thanh(H.i/BAI.length,'Câu '+(H.i+1)+' trên '+BAI.length);const n=l.split(' ').length;k.noi('Bên nữ hát: “'+l+'”',5);am.hat(n,1);nhip();x.sau(()=>{if(!H)return;const ds=[d,...sai],vt=(H.i*2+1)%3;[ds[0],ds[vt]]=[ds[vt],ds[0]];const hoi=loi=>k.chon(loi,ds.map(a=>({nhan:a})),j=>{if(ds[j]===d){H.i++;k.thanh(H.i/BAI.length,'Câu '+Math.min(5,H.i+1)+' trên '+BAI.length);k.noi('Bên nam đáp: “'+d+'”',4.6);am.hat(8,0);nhip();S.hung.value=.9;x.sau(()=>{am.reo(.13,2);S.hung.value=.45},3.3);x.sau(vong,5)}else{am.cuoi(.1);const q=ds.splice(j,1);void q;hoi('Lạc vần rồi! “'+l+'” rồi sao nữa?')}});hoi('“'+l+'”, bạn đáp câu nào cho vần?')},3.4)}
const vaoHat=()=>{luot++;G.visible=true;H={i:0,t:0};k.khoa=true;k.diToi(S0,3,-90);k.moi={ruoc:0,cho:.45,nuoc:.2,im:true};S.hung.value=.45;const a=W(-7.1,0).setY(2.0),b=W(-1.2,0).setY(.95);k.may=dt=>{if(H)H.t+=dt;const t=H?H.t:0,u=Math.sin(t*.17)*.8,p=W(-7.0+Math.min(1,t/6)*.5,u);k.cam.position.set(p.x,1.95,p.z);k.cam.lookAt(b)};void a;k.noi('Hát trống quân: nghe câu lục, chọn câu bát cho bắt vần.',4.2);x.sau(vong,4)}
return{G,W,troi,bongTai,quay,hat:vaoHat,dam:S.dam,hien(b){luot++;G.visible=b;if(b)H=null},
 vao(){nhac(true);const u=troi.material.uniforms;u.a.value.setRGB(.84,.86,.86);u.b.value.setRGB(.24,.45,.74);u.am.value.setRGB(.42,.27,.10);sc.fog.color.setRGB(.76,.80,.83);k.nang.intensity=2.9;k.nang.color.set(0xffe6c0)},
 tat(){luot++;H=null;G.visible=false;nhac(false)},
 // giữ người chơi không đi xuyên qua bục gỗ
 chan(v){const s=v.s-S0,d=v.d-DD;if(Math.abs(s)<4.3&&d>-3.6&&d<3.5){const e=[[Math.abs(d+3.6),v.s,DD-3.61],[Math.abs(d-3.5),v.s,DD+3.51],[4.3-s,S0+4.31,v.d],[4.3+s,S0-4.31,v.d]].sort((a,b)=>a[0]-b[0])[0];k.diToi(e[1],e[2],v.yaw*180/PI,k.cam.rotation.x)}},
 buoc(dt){if(!G.visible)return;const c=x.mat;di(dt);damSan.che(c);damHat.che(c);if(!k.may)bx=1e9},
 theo(){const c=k.cam.position;troi.position.copy(c);if(!x.tuBong){const h=Math.hypot(c.x-bx,c.z-bz);if(h>14){bx=c.x;bz=c.z;const v=V(0,0,0);k.cam.getWorldDirection(v);bongTai(V(c.x+v.x*18,0,c.z+v.z*18))}}}}}
