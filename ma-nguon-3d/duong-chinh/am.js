// Âm thanh nền: gió, nước, dế, chim, ồn chợ, trống đền, lửa và người chọn khúc nhạc. Tự tổng hợp hết, không dùng bản ghi nào.
import{BO,bapBe}from'./tieng_chung.js'
import{taoBan}from'./nhac.js'
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x))
export const taoAm=(ac,ra)=>{const K=BO(ac),nhacRa=ac.createGain(),nenRa=ac.createGain();nhacRa.gain.value=1;nhacRa.connect(ra);nenRa.connect(ra)
 // tiếng nền lặp: chỉ có nút khi đang kêu, im thì gỡ hẳn
 const vong=(lay,o={})=>{let s=null,g=null,l=null,im=0;return(v,t)=>{if(v>.0005){im=0;if(!s){const b=lay();if(!b)return;s=ac.createBufferSource();s.buffer=b;s.loop=true;if(o.r)s.playbackRate.value=o.r;g=ac.createGain();g.gain.value=0;l=null;if(o.f){l=ac.createBiquadFilter();l.type=o.k||'bandpass';l.frequency.value=o.f;l.Q.value=o.q||.7;s.connect(l).connect(g)}else s.connect(g);g.connect(nenRa);s.start(t,Math.random()*b.duration)}g.gain.setTargetAtTime(v,t,.5)}else if(s){g.gain.setTargetAtTime(0,t,.35);if(++im>12){const x=s,y=g;s=null;im=0;try{x.stop()}catch(e){}y.disconnect()}}}}
 const xao=()=>K.lay('xao'),gio=vong(xao,{f:480,q:.5}),nuoc=vong(xao,{f:760,q:.8,r:.8}),de=vong(()=>K.lay('de')),dam=vong(()=>K.dam()),dam2=vong(xao,{f:950,q:.6}),lua=vong(()=>K.lay('lua'))
 let ban=null,muon='',cho0=0,tt=0,tc=0,tg=0,tr=0,tb=0,nh=0,hetNh=0,t0=0
 const no=(ten,t,v,r,o)=>K.no(ten,t,v,ra,r,o)
 // chọn khúc theo nơi và lúc
 const chon=m=>{if(m.nhac!==undefined)return m.nhac;const r=m.ruoc||0;if(r>.15||r>.04&&m.im)return'hoi';if(m.im)return'';const s=m.s;if(s>645&&s<692)return'chua';if(s>=2990)return'quan';if(m.cho>(ban&&ban.ten==='cho'?.25:.5))return'cho';return m.dem?'dem':'lang'}
 const f=m=>{const t=ac.currentTime,c=m.cho||0,dem=!!m.dem,den=m.den||0,r=m.ruoc||0;K.chuan()
  gio(.05*(1+.5*Math.sin(t*.31)+.3*Math.sin(t*.83)),t);nuoc((m.nuoc||0)*(.05+.02*Math.sin(t*.9)),t);de(dem?.055*(1-.6*c)*(m.im?.6:1):0,t);dam(c>.03?.15*c:0,t);dam2(c>.03?.02*c:0,t);lua(.09*(m.lua||0),t)
  // nhạc: đổi nơi ít nhất hơn một giây mới đổi khúc, khúc cũ lịm dần rồi khúc mới vào
  const w=chon(m);if(!K.san){}else if(w!==muon){muon=w;cho0=w&&ban?5:0}else if(cho0>0)cho0--;if((ban?ban.ten:'')!==muon&&!cho0&&K.san){const co=!!ban;if(ban){ban.tat(t,muon?.5:.3);ban=null}if(muon)ban=taoBan(ac,nhacRa,muon,K,t+(co?1.1:.25))}
  if(t>=hetNh)nh=0;if(ban&&ban.het)ban=null;if(ban){const v=ban.ten==='hoi'?.3+.7*Math.pow(r||.6,.7):muon==='chua'?1:1-.35*den;nhacRa.gain.setTargetAtTime(1.0*v*(nh?.55:1),t,nh?.08:.4);ban.buoc(t)}
  // trống đền: thưa, chậm, xa xa
  if(den>.08&&!m.im){if(tt<t)tt=t+.2;while(tt<t+.9){const v=.3*den;for(const[a,b]of[[0,1],[.9,.5],[1.35,.5],[1.8,.85]])no('trong',tt+a,v*b,.95);no('chieng',tt,.26*den);tt+=7.2}}
  // chim, cu gáy, gà gáy xa; đêm thì thôi
  if(!dem&&!m.im&&tc<t){const q=['chim1','chim2','chim3','chim1','cu'][Math.random()*5|0];no(q,t+.05,(q==='cu'?.09:.07)*(1-c*.7)*(.5+.5*Math.random()),.9+.25*Math.random(),{pan:Math.random()*1.4-.7});tc=t+2+Math.random()*5}
  if(!dem&&!m.im&&c<.4){if(!tg)tg=t+5+Math.random()*8;else if(tg<t){no('ga',t+.05,.07+.05*Math.random(),.92+.16*Math.random(),{pan:Math.random()*1.4-.7,loc:1900});tg=t+28+Math.random()*30}}
  // rao chợ: giọng bập bẹ ngân dài
  if(c>.45&&!r){if(!tr)tr=t+3+Math.random()*4;else if(tr<t){const l={ac,ra:nenRa};bapBe(l,['Bà rao','Cô rao','Anh rao','Chị rao'][Math.random()*4|0],['Ai mua lá dong nào','Đào đây quất đây','Mứt gừng mứt dừa đi','Hoa tươi đây mời bà con'][Math.random()*4|0]+'!',.38);tr=t+6+Math.random()*8}}}
 // các hàm gọi lẻ, giữ như cũ
 f.no=(tre,v)=>{const t=ac.currentTime+tre,q=Math.sqrt(Math.max(0,v)/.34);no(Math.random()<.5?'phao1':'phao2',t,.62*q,.75+Math.random()*.45,{pan:Math.random()*.8-.4,loc:v<.12?1500:0})}
 f.rit=v=>{const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.setValueAtTime(600,t);o.frequency.exponentialRampToValueAtTime(2300,t+1.1);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v*3,t+.3);g.gain.exponentialRampToValueAtTime(.0003,t+1.2);o.connect(g).connect(ra);o.onended=()=>g.disconnect();o.start(t);o.stop(t+1.25)}
 f.trong=(v=.9)=>{const t=ac.currentTime+.02;no('trong',t,.85*Math.pow(v/.9,.7),.8);if(v>.3)no('chieng',t,.3)}
 f.hoi=()=>{const t=ac.currentTime+.05;let u=0,k=.42;for(let i=0;i<22;i++){no('trong',t+u,.42+.016*i,.92);u+=k;k=Math.max(.085,k*.86)}no('chieng',t+u,.42);no('trong',t+u,.95,.76);f.nhuong(u+1)}
 // nhạc nhường tiếng khác trong d giây
 f.nhuong=d=>{nh=1;hetNh=Math.max(hetNh,ac.currentTime+d);nhacRa.gain.setTargetAtTime(.55,ac.currentTime,.08)}
 f.khuc=()=>ban?ban.ten:'';return f}
