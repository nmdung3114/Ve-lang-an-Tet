// Kho lùi: mỗi mục là cách đưa cảnh về lúc trước. dau=true là mốc đầu một chặng, còn lại là trước một việc
export const taoNgan=gio=>{let N=[];return{xoa(){N=[]},luu(f,dau=false){N.push({f,dau,t:gio()});if(N.length>40)N.splice(1,1)},lui(){let m=N[N.length-1];if(!m)return false;if(m.dau&&gio()-m.t<4){if(N.length<2)return false;N.pop();m=N[N.length-1]}if(m.dau)m.t=gio();else N.pop();m.f();if(m.dau&&!N.includes(m))N.push(m);return true}}}
// Bộ khung chương: mỗi chương là một tệp c*.js, dùng các hàm trong k để dựng chuyện
export const taoKhung=c=>{const $=i=>document.getElementById(i),B=document.body;let cur=null,hetLoi=0,t=0,nghe=null,meo=0,manL=0
const ngan=taoNgan(()=>performance.now()/1000);const k={...c,luu:ngan.luu,may:null,khoa:false,moi:null,dangChay:()=>!!cur,
 // máy quay giới thiệu (phim.js) đang giữ khung hình: hàm nhận (dt, chạy chương); null là chơi bình thường
 gioiThieu:null,vaoLai:truoc=>KH.vaoLai(truoc),vaoChuong:m=>KH.vao(m),chuongNay:()=>cur,raChuong:()=>KH.ra(),
 // câu dẫn, đồng hồ, nút việc
 noi(x,g=6){$('loi').textContent=x||'';$('loi').classList.toggle('co',!!x);hetLoi=x?t+g:0},
 gio(x){$('gio').textContent=x||''},
 viec(x,f){const b=$('viec');if((b.dataset.x||'')===(x||'')){if(f)b.onclick=f;return}b.dataset.x=x||'';b.textContent=x||'';b.classList.toggle('co',!!x);b.onclick=f||null},
 // hỏi chọn một trong vài mục: ds=[{nhan,phu}]
 chon(cau,ds,f){const o=$('chon');o.innerHTML='';const h=document.createElement('p');h.textContent=cau;o.append(h);const r=document.createElement('div');ds.forEach((m,i)=>{const b=document.createElement('button');const s=document.createElement('b');s.textContent=m.nhan;b.append(s);if(m.phu){const q=document.createElement('span');q.textContent=m.phu;b.append(q)}b.onclick=()=>{k.dongChon();f(i,m)};r.append(b)});o.append(r);o.classList.add('co')},
 dongChon(){$('chon').classList.remove('co')},
 // hai nút to ở hai góc cho ngón cái; f(ben,xuong): ben -1 trái, 1 phải; xuong true khi nhấn, false khi thả
 haiNut(a,b,f){const o=$('hai');if(a&&!o.classList.contains('co')&&meo<3){meo++;$('meo').classList.remove('co');void $('meo').offsetWidth;$('meo').classList.add('co')}o.classList.toggle('co',!!a);nghe=a?f:null;$('ht').textContent=a||'';$('hp').textContent=b||''},
 // thanh báo tiến độ 0..1, hoặc null để ẩn
 thanh(v,nhan=''){const o=$('thanh');o.classList.toggle('co',v!==null);if(v!==null){o.firstElementChild.style.width=(Math.max(0,Math.min(1,v))*100).toFixed(1)+'%';o.lastElementChild.textContent=nhan}},
 // tối màn hình, làm việc, rồi sáng lại
 // đi sang chỗ xa thì giữ màn tối thêm một nhịp, hiện giờ và tên nơi để người chơi biết mình đang ở đâu
 man(f,ms=900){const P=c.cam.position.clone(),m=$('man');m.classList.add('co');const luot=++manL;setTimeout(()=>{f&&f();setTimeout(()=>{if(luot!==manL)return;const xa=c.cam.position.distanceTo(P)>38,g=$('gio').textContent,t=$('ten').textContent;if(xa&&cur&&(g||t)&&!c.nhanhGon){$('mant').textContent=t||g;$('mans').textContent=t?g:'';m.classList.add('chu');setTimeout(()=>{if(luot===manL)m.classList.remove('co','chu')},1250)}else m.classList.remove('co','chu')},130)},ms)},
 // tấm kết: nut=[[chu,ham],...]
 ket(tieu,chu,nut){const o=$('ketc');o.innerHTML='';const d=document.createElement('div'),h=document.createElement('h2'),p=document.createElement('p'),r=document.createElement('div');h.textContent=tieu;p.textContent=chu;r.className='hai';nut.forEach(([x,f])=>{const b=document.createElement('button');b.textContent=x;b.onclick=()=>{o.classList.remove('co');f&&f()};r.append(b)});d.append(h,p,r);o.append(d);o.classList.add('co')},
 don(){k.noi('');k.viec('');k.dongChon();k.haiNut(null);k.thanh(null);k.may=null;k.khoa=false;k.moi=null;$('ketc').classList.remove('co')}}
for(const[i,s]of[['ht',-1],['hp',1]]){const b=$(i),x=e=>{e.preventDefault();b.classList.add('nhan');nghe&&nghe(s,true)},y=()=>{if(b.classList.contains('nhan')){b.classList.remove('nhan');nghe&&nghe(s,false)}};b.addEventListener('pointerdown',x);b.addEventListener('pointerup',y);b.addEventListener('pointercancel',y);b.addEventListener('pointerleave',y)}
// chạm thẳng lên màn: giữ nửa trái hoặc nửa phải, hoặc kéo ngón sang bên nào thì như bấm nút bên đó; vuốt nhanh lên là bấm nút giữa
{const cv=c.ren.domElement;let q=null;const bam=(s,x)=>{if(!nghe)return;$(s<0?'ht':'hp').classList.toggle('nhan',x);nghe(s,x)},tha=()=>{if(q&&q.s){bam(q.s,false);q.s=0}},doi=s=>{if(q.s===s)return;tha();q.s=s;bam(s,true)};
cv.addEventListener('pointerdown',e=>{if(!nghe||q||!cur)return;const o=q={id:e.pointerId,x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,t:performance.now(),s:0,keo:false};window.setTimeout(()=>{if(q===o&&!o.keo&&!o.s&&nghe)doi(o.x0<innerWidth/2?-1:1)},110)});
cv.addEventListener('pointermove',e=>{if(!q||e.pointerId!==q.id)return;const dx=e.clientX-q.x,dy=e.clientY-q.y0;if(!nghe){q=null;return}if(Math.abs(e.clientX-q.x0)>12||Math.abs(dy)>12)q.keo=true;if(Math.abs(dx)>16){doi(dx<0?-1:1);q.x=e.clientX-Math.sign(dx)*16}});
const het=e=>{if(!q||e.pointerId!==q.id)return;const o=q,dy=e.clientY-o.y0,dx=e.clientX-o.x0,g=performance.now()-o.t;tha();q=null;if(!nghe||e.type==='pointercancel')return;const v=$('viec');if(dy<-42&&Math.abs(dy)>Math.abs(dx)*1.3&&g<600){if(v.classList.contains('co'))v.click()}else if(!o.keo&&!o.s&&g<=112){const s=o.x0<innerWidth/2?-1:1;bam(s,true);window.setTimeout(()=>bam(s,false),90)}};cv.addEventListener('pointerup',het);cv.addEventListener('pointercancel',het)}
const ph={};addEventListener('keydown',e=>{const s={KeyA:-1,ArrowLeft:-1,KeyD:1,ArrowRight:1}[e.code];if(s&&nghe&&!ph[e.code]){ph[e.code]=1;nghe(s,true)}});addEventListener('keyup',e=>{const s={KeyA:-1,ArrowLeft:-1,KeyD:1,ArrowRight:1}[e.code];if(s&&ph[e.code]){ph[e.code]=0;nghe&&nghe(s,false)}})
const KH={k,get cur(){return cur},
 vao(m){if(cur)this.ra();k.don();ngan.xoa();cur=m;B.classList.add('chuong');k.anDan(!!m.anDan);m.bat()},
 ra(){if(!cur)return;const m=cur;cur=null;m.tat&&m.tat();k.don();k.gio('');B.classList.remove('chuong');k.anDan(false);k.veDuong()},
 // lùi một việc; false khi đã ở đầu chương
 lui(){if(!cur)return false;$('ketc').classList.remove('co');if(cur.lui)return!!cur.lui();return ngan.lui()},
 // đưa chương về đúng lúc vừa vào; truoc: việc làm giữa lúc ra và vào (vd nhả các hẹn giờ đang giữ)
 vaoLai(truoc){const m=cur;if(!m)return;this.ra();truoc&&truoc();this.vao(m)},
 buoc(dt){t+=dt;if(k.gioiThieu){k.gioiThieu(dt,x=>{if(cur&&cur.buoc)cur.buoc(x)});return}if(hetLoi&&t>hetLoi&&cur)k.noi('');if(cur){cur.buoc&&cur.buoc(dt);if(cur&&k.may)k.may(dt)}}};return KH}
