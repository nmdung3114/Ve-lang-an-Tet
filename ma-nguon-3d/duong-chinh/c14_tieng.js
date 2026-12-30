// Sân bóng, tiếng: bóng, còi, vỗ tay, trống hội, đàn. Tất cả tự tổng hợp
import{taoTieng}from'./c7_tieng.js'
import{taoBoc,BO}from'./tieng_chung.js'
export const taoTiengSan=k=>{const c7=taoTieng(k),B=taoBoc(k);let nb=null,bo=null;const lay=()=>{const l=B.lay();if(!l)return null;if(bo!==l.ac){bo=l.ac;nb=l.ac.createBuffer(1,l.ac.sampleRate*2,l.ac.sampleRate);const z=nb.getChannelData(0);for(let i=0;i<z.length;i++)z[i]=Math.random()*2-1}return l}
const xi=(l,t,d,f,q,v,kieu='bandpass')=>{const s=l.ac.createBufferSource(),b=l.ac.createBiquadFilter(),g=l.ac.createGain();s.buffer=nb;b.type=kieu;b.frequency.value=f;b.Q.value=q;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0005,t+d);s.connect(b).connect(g).connect(l.ra);s.start(t,Math.random()*1.5,d+.02)}
const am=(l,t,d,f,f2,v,kieu='sine')=>{const o=l.ac.createOscillator(),g=l.ac.createGain();o.type=kieu;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f2,t+d*.4);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.006);g.gain.exponentialRampToValueAtTime(.0005,t+d);o.connect(g).connect(l.ra);o.start(t);o.stop(t+d+.02)}
const lam=f=>(...a)=>{const l=lay();if(l)f(l,l.ac.currentTime,...a)}
return B.boc({da:lam((l,t,v=.2)=>{BO(l.ac).no('con',t,v*1.1,l.ra,1.15);am(l,t,.13,190,70,v);xi(l,t,.05,1400,.7,v*.6)}),nay:lam((l,t)=>{am(l,t,.09,150,80,.07);BO(l.ac).no('con',t,.07,l.ra,1.3)}),luoi:lam((l,t)=>xi(l,t,.35,3200,.6,.09)),cot:lam((l,t)=>{am(l,t,.5,880,860,.16);am(l,t,.35,2210,2180,.07)}),
 coi:lam((l,t,n=1)=>{for(let i=0;i<n;i++){const u=t+i*.32,d=i===n-1?.55:.2,o=l.ac.createOscillator(),r=l.ac.createOscillator(),q=l.ac.createGain(),g=l.ac.createGain();o.type='square';o.frequency.value=2350;r.frequency.value=38;q.gain.value=110;r.connect(q);q.connect(o.frequency);g.gain.setValueAtTime(.0001,u);g.gain.linearRampToValueAtTime(.045,u+.02);g.gain.setValueAtTime(.045,u+d-.04);g.gain.linearRampToValueAtTime(.0001,u+d);o.connect(g).connect(l.ra);for(const x of[o,r]){x.start(u);x.stop(u+d+.02)}}}),
 voTay:lam((l,t,d=2,v=.06)=>BO(l.ac).no('votay',t,v*3.4,l.ra,2.6/Math.max(1.5,Math.min(3.6,d)))),
 o:v=>c7.o(v),reo:(v,d)=>c7.reo(v,d),
 // tre: giây nữa mới kêu
 trong:lam((l,t,tre,v,f=74)=>BO(l.ac).no('trong',t+tre,v*1.4,l.ra,f/78)),tang:lam((l,t,tre,v)=>xi(l,t+tre,.045,1900,3,v)),
 dan:lam((l,t,tre,f,v)=>BO(l.ac).day(69+12*Math.log2(f/440),t+tre,v*3.5,l.ra)),
 sao:lam((l,t,tre,f,d,v)=>{t+=tre;const o=l.ac.createOscillator(),r=l.ac.createOscillator(),q=l.ac.createGain(),g=l.ac.createGain();o.frequency.value=f;r.frequency.value=5.4;q.gain.setValueAtTime(0,t);q.gain.linearRampToValueAtTime(f*.012,t+d*.7);r.connect(q);q.connect(o.frequency);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.09);g.gain.setValueAtTime(v,t+d*.75);g.gain.linearRampToValueAtTime(.0001,t+d);o.connect(g).connect(l.ra);for(const x of[o,r]){x.start(t);x.stop(t+d+.03)}})},{da:3.5,nay:5,luoi:5,cot:1.7,coi:1.6,voTay:2,trong:1.3,tang:2,dan:2.2,sao:2.2})}
