// Kho tiếng dùng chung: bộ đệm tính sẵn (24 kHz, tính dần mỗi lần một cái), bộ trộn tổng, tiếng nói bập bẹ, bước chân, nút bấm.
// Mọi thứ tự tổng hợp, không dùng bản ghi nào.
const SR=24000,TAU=Math.PI*2,R=()=>Math.random()*2-1
// ===== cộng dồn tiếng vào mảng =====
// khi GHI là mảng thì chưa tính ngay mà xếp từng bước nhỏ vào đó, để làm dần mỗi khung một ít
let GHI=null;const dan=f=>(...a)=>{GHI?GHI.push(()=>f(...a)):f(...a)}
// một âm tắt dần, tính bằng truy hồi nên rất rẻ
const reo=dan((z,t,f,a,d,len=d*6)=>{const i0=t*SR|0,n=Math.min(z.length,i0+(len*SR|0)),r=Math.exp(-1/(d*SR)),w=TAU*f/SR;if(f>SR*.46)return;const c=2*r*Math.cos(w),e=r*r;let y1=0,y2=-a*Math.sin(w)/r;const m=Math.min(28,SR/f/3);for(let i=i0;i<n;i++){const y=c*y1-e*y2;y2=y1;y1=y;z[i]+=y*Math.min(1,(i-i0)/m)}})
// tiếng gõ, xì: nhiễu qua lọc cộng hưởng
const xi=dan((z,t,d,f,q,a,vao=.002)=>{const i0=Math.max(0,t*SR|0),n=Math.min(z.length,i0+(d*6*SR|0)),w=TAU*Math.min(f,SR*.45)/SR,s=Math.sin(w)/2/q,A=1+s,b=s/A*2.2*Math.sqrt(q),c1=2*Math.cos(w)/A,c2=(1-s)/A,k=Math.exp(-1/(d*SR)),va=vao*SR;let x1=0,x2=0,y1=0,y2=0,e=a;for(let i=i0;i<n;i++){const x=R(),y=b*(x-x2)+c1*y1-c2*y2;x2=x1;x1=x;y2=y1;y1=y;e*=k;z[i]+=y*e*Math.min(1,(i-i0)/va)}})
// tiếng kêu đổi cao độ: f0→f1 trong d giây, hình chuông
const keu=dan((z,t,d,f0,f1,a,h2=0)=>{const i0=t*SR|0,n=d*SR|0;let p=0;for(let i=0;i<n&&i0+i<z.length;i++){const u=i/n,e=Math.sin(Math.PI*Math.min(1,u*1.02))**.7;p+=TAU*f0*Math.pow(f1/f0,u)/SR;z[i0+i]+=a*e*(Math.sin(p)+h2*Math.sin(2*p))}})
const chuan=(z,v=.9)=>{let m=1e-6;for(const x of z)m=Math.max(m,Math.abs(x));m=v/m;for(let i=0;i<z.length;i++)z[i]*=m;return z}
// ===== công thức từng tiếng: [giây, hàm] =====
const MAU={
 xao:[2,z=>{for(let i=0;i<z.length;i++)z[i]=R()}],
 // trống cái: thân trầm, thêm hoạ âm 200-900 Hz và tiếng dùi để loa nhỏ vẫn nghe ra
 trong:[1.3,z=>{for(const[f,a,d]of[[78,.34,.24],[124,.28,.17],[167,.32,.16],[214,.45,.15],[268,.6,.14],[335,.65,.125],[428,.6,.105],[560,.5,.08],[720,.4,.06],[930,.28,.04]])reo(z,0,f,a,d);xi(z,0,.014,1500,.8,.6);xi(z,0,.05,520,.9,.7);bop(z,2.4)}],
 con:[.6,z=>{for(const[f,a,d]of[[196,.8,.09],[310,.7,.08],[452,.5,.06],[610,.4,.045],[840,.25,.03]])reo(z,0,f,a,d);xi(z,0,.02,1500,.8,.5)}],
 phach:[.25,z=>{for(const[f,a,d]of[[1180,1,.022],[1790,.6,.016],[2650,.35,.01]])reo(z,0,f,a,d);xi(z,0,.004,3000,.7,.4)}],
 mo:[.5,z=>{for(const[f,a,d]of[[520,1,.06],[790,.5,.04],[1240,.3,.02]])reo(z,0,f,a,d);xi(z,0,.005,1800,.8,.25)}],
 senh:[.4,z=>{for(let j=0;j<5;j++){const t=j*.017;for(const f of[4300,5650,7100])reo(z,t,f*(1+.03*R()),.3,.035);xi(z,t,.008,6000,.8,.3)}}],
 chieng:[3.6,z=>{for(const[m,a,d]of[[1,1,1],[1.006,.6,.95],[1.48,.7,.85],[2.03,.75,.75],[2.71,.6,.6],[3.4,.5,.45],[4.55,.34,.3],[5.8,.22,.2],[7.3,.14,.12]])reo(z,0,168*m,a,d);const n=.05*SR;dan(()=>{for(let i=0;i<n;i++)z[i]*=.35+.65*i/n})();xi(z,0,.03,700,.8,.35)}],
 chuong:[3,z=>{for(const[m,a,d]of[[1,1,.8],[1.004,.5,.8],[2.01,.55,.5],[2.76,.35,.35],[4.1,.18,.2],[5.4,.1,.12]])reo(z,0,740*m,a,d)}],
 xu:[.7,z=>{for(const[t,f]of[[0,2350],[.07,2800],[.15,3140]])for(const[m,a,d]of[[1,.7,.07],[1.52,.45,.05],[2.4,.3,.03]])reo(z,t,f*m,a,d)}],
 nut:[.12,z=>{reo(z,0,980,1,.013);reo(z,0,1960,.3,.007);xi(z,0,.003,2600,.8,.25)}],
 giay:[.5,z=>{for(let j=0;j<7;j++)xi(z,.02+j*.045+.02*Math.random(),.022,1700+j*330,.9,.3+.4*Math.random(),.008)}],
 gio:[.9,z=>{const n=z.length;let y1=0,y2=0;for(let i=0;i<n;i++){const u=i/n,w=TAU*(420+1100*Math.sin(Math.PI*u))/SR,s=Math.sin(w)/2.4,A=1+s,y=(s*R()+2*Math.cos(w)*y1-(1-s)*y2)/A;y2=y1;y1=y;z[i]=y*Math.sin(Math.PI*u)**1.5}}],
 // pháo hoa: tiếng nổ rồi lép bép
 phao1:[2,z=>{phao(z,1,46)}],phao2:[2,z=>{phao(z,1.25,30)}],
 votay:[2.6,z=>{for(let i=0;i<230;i++){const u=Math.random();xi(z,u*2.45,.007,900+Math.random()*1500,1.1,(.25+.75*Math.random())*Math.min(1,u*8)*Math.min(1,(1-u)*2.6),.001)}}],
 lua:[1.5,z=>{for(let i=0;i<26;i++)xi(z,Math.random()*1.45,.002+.006*Math.random(),900+Math.random()*3200,.9,Math.random()**2,.0005)}],
 chim1:[.9,z=>{for(let i=0;i<4;i++)keu(z,i*.17,.1,3300+i*90,2500,.6)}],chim2:[1.1,z=>{keu(z,0,.16,2300,2750,.6);keu(z,.22,.12,3100,2700,.6);keu(z,.4,.3,2500,2050,.7)}],chim3:[1,z=>{for(let i=0;i<9;i++)keu(z,i*.075,.05,3700-i*120,4200-i*140,.45)}],cu:[1.5,z=>{keu(z,0,.28,520,500,.7,.35);keu(z,.36,.5,590,520,.8,.35);keu(z,.98,.3,505,480,.55,.35)}],
 ga:[2.3,z=>ga(z)],
 de:[3,z=>{for(let j=0;j<4;j++)for(let p=0;p<3;p++)keu(z,j*.75+p*.055,.042,4150,4100,.7);for(let j=0;j<3;j++)for(let p=0;p<6;p++)keu(z,.4+j+p*.036,.026,3420,3400,.28);for(const t of[.62,2.12])keu(z,t,.11,640,560,.16,.5)}],
 b_nhua1:[.2,z=>{xi(z,0,.012,480,.8,1);xi(z,.012,.02,1300,.7,.42,.004);reo(z,0,165,.8,.018)}],b_nhua2:[.2,z=>{xi(z,0,.013,420,.8,1);xi(z,.016,.024,1650,.7,.36,.005);reo(z,0,150,.8,.018)}],
 b_gach1:[.2,z=>{xi(z,0,.008,900,.9,1);reo(z,0,390,.7,.014);reo(z,0,1240,.3,.009)}],b_gach2:[.2,z=>{xi(z,0,.008,1050,.9,1);reo(z,0,430,.7,.013);xi(z,.02,.012,2200,.8,.3)}],
 b_co1:[.3,z=>{for(let i=0;i<6;i++)xi(z,.012*i+.01*Math.random(),.014,2100+900*R(),.7,.6,.006)}],b_co2:[.3,z=>{for(let i=0;i<5;i++)xi(z,.016*i+.01*Math.random(),.016,1700+800*R(),.7,.6,.006)}]}
// bóp đỉnh cho dày tiếng
const bop=dan((z,k)=>{chuan(z,1);const m=Math.tanh(k);for(let i=0;i<z.length;i++)z[i]=Math.tanh(k*z[i])/m})
const phao=(z,k,n)=>{phao0(z,k);phaoX(z,n)},phao0=dan((z,k)=>{const m=z.length;let a=0,b=0,p=0;for(let i=0;i<m;i++){const t=i/SR,x=R(),c=Math.min(.5,.02+.42*Math.exp(-t*7));a+=(x-a)*c;b+=(a-b)*c;p+=TAU*(62+90*Math.exp(-t*22))/SR/k;z[i]=(b*3.4*Math.exp(-t*4.2/k)+.7*Math.sin(p)*Math.exp(-t*7))*Math.min(1,t*300)}});
const phaoX=(z,n)=>{xi(z,0,.12,700,.6,1.3);bop(z,2.6);for(let i=0;i<n;i++){const u=Math.random();xi(z,.3+u*1.4,.004+.008*Math.random(),2200+Math.random()*3800,.9,.5*(1-u*.7)*Math.random()*1.5,.0005)}}
// nguồn thanh quản qua hai cộng hưởng
const cong=(f,q)=>{const w=TAU*f/SR,s=Math.sin(w)/2/q,A=1+s,b=s/A,c1=2*Math.cos(w)/A,c2=(1-s)/A;let x1=0,x2=0,y1=0,y2=0;return x=>{const y=b*(x-x2)+c1*y1-c2*y2;x2=x1;x1=x;y2=y1;y1=y;return y}}
const ga=z=>{let i=0,p=0;const A=cong(950,2.2),B=cong(2300,3);for(const[d,f0,f1,h]of[[.17,480,560,.7],[.2,640,760,.9],[.2,720,740,.8],[1.05,900,560,1]]){const n=d*SR|0;for(let j=0;j<n;j++,i++){const u=j/n,f=(f0+(f1-f0)*u*u)*(1+.012*Math.sin(j*.0085));p+=f/SR;p-=Math.floor(p);const x=2*p-1;z[i]=(A(x)*1.3+B(x))*h*Math.min(1,u*9)*Math.min(1,(1-u)*4)}i+=.045*SR|0}}
const NA=[[800,1250],[600,1150],[550,1850],[430,2050],[320,2250],[560,900],[430,800],[500,1300],[340,820]]
// ồn chợ: từng giọng nói bập bẹ chồng lên nhau thành một vòng 6 giây, mỗi lượt gọi chỉ tính một giọng
const DAM=6,motGiong=(z,j)=>{const N=z.length,f=j%3?185+Math.random()*95:105+Math.random()*45,v=.35+.65*Math.random();let t=Math.random()*DAM,het=t+DAM-.5;while(t<het){const n=3+Math.random()*7|0;for(let s=0;s<n&&t<het;s++){const[a,b]=NA[Math.random()*9|0],A=cong(a*(j%3?1.12:1),5),B=cong(b*(j%3?1.1:1),6),d=.09+Math.random()*.12,g=f*(1+.22*R()),g2=g*(1+.2*R()),m=d*SR|0,i0=t*SR|0;dan(()=>{let p=0;for(let i=0;i<m;i++){const u=i/m;p+=(g+(g2-g)*u)/SR;p-=Math.floor(p);const x=2*p-1;z[(i0+i)%N]+=v*(A(x)+.6*B(x))*Math.sin(Math.PI*u)}})();t+=d+.02}t+=.3+Math.random()*1.1}}
// ===== kho theo từng AudioContext =====
const KHO=new WeakMap()
export const BO=ac=>{let K=KHO.get(ac);if(K)return K;const L={},TG={},PG={};let dam=null,dz=null
 const dem=(z,sr=SR)=>{const b=ac.createBuffer(1,z.length,sr);b.copyToChannel(z,0);return b}
 const xong=(t,z)=>{chuan(z);const n=Math.min(200,z.length);if(t!=='xao')for(let i=1;i<=n;i++)z[z.length-i]*=i/n;return L[t]=dem(z)}
 const lay=t=>{if(L[t])return L[t];const g=GHI;GHI=null;const[d,f]=MAU[t],z=new Float32Array(d*SR|0);f(z);GHI=g;return xong(t,z)}
 const layDan=t=>{if(L[t])return;const[d,f]=MAU[t],z=new Float32Array(d*SR|0);GHI=[];f(z);const b=GHI;GHI=null;b.push(()=>{L[t]||xong(t,z)});return b}
 // dây tranh Karplus-Strong, năm nốt mẫu, nốt khác thì đổi tốc độ phát
 const mauDay=m=>{if(TG[m])return TG[m];const f=440*Math.pow(2,(m-69)/12),N=Math.round(SR/f-.5),n=SR*1.9|0,z=new Float32Array(n),r=new Float32Array(N);let q=0,tb=0;for(let i=0;i<N;i++){q=q*.35+R()*.65;r[i]=q}const s=new Float32Array(N),k=Math.max(1,Math.round(N*.13));for(let i=0;i<N;i++){s[i]=r[i]-r[(i+N-k)%N]*.8;tb+=s[i]/N}for(let i=0;i<N;i++)s[i]-=tb;const g=Math.pow(.001,N/SR/(m>70?1.7:2.6));let j=0;for(let i=0;i<n;i++){const l=j+1===N?0:j+1;z[i]=s[j]*Math.min(1,(n-i)/3000);s[j]=(s[j]*.5+s[l]*.5)*g;j=l}chuan(z);return TG[m]={b:dem(z),f:SR/(N+.5)}}
 const mauPhim=m=>{if(PG[m])return PG[m];const gh=GHI;GHI=null;const f=440*Math.pow(2,(m-69)/12),z=new Float32Array(SR*1.8|0);for(const[h,a,d]of[[1,.7,.5],[1.002,.35,.55],[2,.5,.38],[3,.3,.26],[4,.22,.16],[5,.1,.1],[7,.1,.05]])reo(z,0,f*h,a,d);GHI=gh;chuan(z);return PG[m]={b:dem(z),f}}
 const NEO=[50,57,64,71,78],gan=m=>NEO.reduce((a,b)=>Math.abs(b-m)<Math.abs(a-m)?b:a)
 const phat=(b,t,v,ra,r=1,o={})=>{const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;s.playbackRate.value=r;g.gain.value=v;let x=s.connect(g);if(o.loc){const l=ac.createBiquadFilter();l.type='lowpass';l.frequency.value=o.loc;x=x.connect(l)}if(o.pan&&ac.createStereoPanner){const p=ac.createStereoPanner();p.pan.value=o.pan;x=x.connect(p)}x.connect(ra);s.onended=()=>x.disconnect();s.start(Math.max(0,t));return s}
 const nhan=(s,r,t,l)=>{if(!l)return;const p=s.playbackRate;p.setValueAtTime(r*Math.pow(2,l/12),t);p.setValueAtTime(r*Math.pow(2,l/12),t+.05);p.linearRampToValueAtTime(r,t+.13)}
 // làm sẵn dần: mỗi lần gọi tính một thứ
 const HANG=[...NEO.map(m=>()=>{mauDay(m)}),...['trong','phach','con','senh','chieng','xao','mo','chuong'].map(t=>()=>layDan(t)),...NEO.map(m=>()=>{mauPhim(m)}),...['chim1','chim2','de','nut','b_nhua1','b_nhua2','b_gach1','b_gach2','gio','chim3','cu','ga','xu','giay','votay','phao1','phao2','lua','b_co1','b_co2'].map(t=>()=>layDan(t)),...Array.from({length:9},(_,j)=>()=>{dz=dz||new Float32Array(DAM*SR);GHI=[];motGiong(dz,j);const b=GHI;GHI=null;return b}),()=>{chuan(dz);dam=dem(dz);dz=null}],CAN=18
 let hi=0,dang=[],di=0
 K={lay,phat,no:(ten,t,v,ra,r=1,o)=>phat(lay(ten),t,v,ra,r,o),
  day(m,t,v,ra,l){const k=mauDay(gan(m)),r=440*Math.pow(2,(m-69)/12)/k.f;nhan(phat(k.b,t,v,ra,r),r,t,l)},phim(m,t,v,ra){const k=mauPhim(gan(m));phat(k.b,t,v,ra,440*Math.pow(2,(m-69)/12)/k.f)},
  chuan(ms=2){if(hi>=HANG.length&&di>=dang.length)return false;const t=performance.now();do{if(di<dang.length)dang[di++]();else if(hi<HANG.length){dang=HANG[hi++]()||[];di=0}else return false}while(performance.now()-t<ms);return true},
  // đủ nhạc cụ để vào khúc chưa
  get san(){return hi>CAN},
  // null khi chưa trộn đủ giọng
  dam:()=>dam};KHO.set(ac,K);return K}
// ===== bộ trộn tổng: nén nhẹ, thêm hoạ âm cho loa nhỏ, chặn đỉnh ở -1,3 dBFS =====
export const taoTong=(ac,ra)=>{const c=ac.createDynamicsCompressor();c.threshold.value=-17;c.knee.value=12;c.ratio.value=3.5;c.attack.value=.004;c.release.value=.2
 const l=ac.createBiquadFilter(),w=ac.createWaveShaper(),h=ac.createBiquadFilter(),l2=ac.createBiquadFilter(),g=ac.createGain();l.type=l2.type='lowpass';l.frequency.value=210;h.type='highpass';h.frequency.value=330;l2.frequency.value=1300;g.gain.value=.6;const u=new Float32Array(513);for(let i=0;i<513;i++){const x=i/256-1;u[i]=Math.tanh(3.2*x+.7)-Math.tanh(.7)}w.curve=u;ra.connect(l).connect(w).connect(h).connect(l2).connect(g).connect(c);ra.connect(c)
 const s=ac.createWaveShaper(),v=ac.createGain(),z=new Float32Array(2049);v.gain.value=.4;for(let i=0;i<2049;i++){const x=(i/1024-1)/.4,a=Math.abs(x);z[i]=Math.sign(x)*(a<.62?a:.62+.24*Math.tanh((a-.62)/.24))}s.curve=z;c.connect(v).connect(s);return s}
// nút phụ với độ to riêng, dùng lại theo mức
export const kenh=(l,v)=>{if(!l||v===1)return l;const m=l.ra._k||(l.ra._k=new Map());let g=m.get(v);if(!g){g=l.ac.createGain();g.gain.value=v;g.connect(l.ra);m.set(v,g)}return{ac:l.ac,ra:g}}
// bọc một bộ tiếng để mỗi hàm có độ to riêng: MUC={ten:hệ số}; hàm bên trong lấy loa bằng boc.lay()
export const taoBoc=(k,chung=1)=>{let he=1;return{lay:()=>kenh(k.loa(),Math.round(chung*he*100)/100),boc(o,MUC){for(const n in MUC){const f=o[n];if(f)o[n]=function(...a){const c=he;he=MUC[n];try{return f.apply(this,a)}finally{he=c}}}return o}}}
// ===== tiếng nói bập bẹ: lấy dấu thanh và nguyên âm của câu làm cao độ, không thành lời =====
const NG={a:0,ă:1,â:1,e:2,ê:3,i:4,y:4,o:5,ô:6,ơ:7,u:8,ư:7},THANH={'\u0301':[1.02,1.38],'\u0300':[.88,.74],'\u0309':[.95,.92],'\u0303':[1.05,1.32],'\u0323':[.86,.66]}
const am=w=>{let th=[1,1.02],v=0;const d=w.toLowerCase().normalize('NFD').replace(/[\u0300\u0301\u0303\u0309\u0323]/g,c=>{th=THANH[c];return''}).normalize('NFC');for(const c of d)if(c in NG){v=NG[c];break}return[th,v]}
const nguoi=ten=>{let h=7;for(const c of ten)h=(h*31+c.charCodeAt(0))%997;const e=(h/997-.5)*.26;if(/^(Bọn|Tí|Na\b|Bé|Cu |Em|Lũ|Mấy đứa|Hai em)/.test(ten))return[305*(1+e),1.22,.105];if(/^(Bà|Cụ bà|Vãi)/.test(ten))return[188*(1+e),1.1,.15];if(/^(Mẹ|Cô|Chị|Mợ|Dì|Thím|Linh|Bên nữ|Hương|Lan|Mai|Thảo)/.test(ten))return[222*(1+e),1.14,.125];if(/^(Ông|Cụ|Sư|Bác|Thầy)/.test(ten))return[112*(1+e),.98,.155];if(/^Mình/.test(ten))return[165,1.06,.115];return[(h%2?205:135)*(1+e*.7),h%2?1.12:1,.13]}
let truoc=null
export const bapBe=(l,ten,cau,to=1)=>{const{ac,ra}=l,t0=ac.currentTime+.03,W=cau.split(/\s+/).map(w=>w.replace(/[^\p{L}]/gu,'')).filter(Boolean),n=Math.min(11,Math.max(2,Math.round(W.length*.75)));if(!W.length)return 0;let[f,k,d]=nguoi(ten);const cuoi=/!\s*$/.test(cau)?1.08:/\?\s*$/.test(cau)?1.18:.92
 const o=ac.createOscillator(),lp=ac.createBiquadFilter(),A=ac.createBiquadFilter(),B=ac.createBiquadFilter(),ga=ac.createGain(),gb=ac.createGain(),e=ac.createGain(),ra2=ac.createGain();o.type='sawtooth';lp.type='lowpass';lp.frequency.value=2900;A.type=B.type='bandpass';A.Q.value=3.2;B.Q.value=5;ga.gain.value=1;gb.gain.value=.55;e.gain.value=0;ra2.gain.value=.44*to;o.connect(A).connect(ga).connect(e);o.connect(B).connect(gb).connect(e);e.connect(lp).connect(ra2).connect(ra);let t=t0;o.frequency.setValueAtTime(f,t0)
 for(let i=0;i<n;i++){const[th,v]=am(W[Math.floor(i*W.length/n)]),h=d*(.85+.35*Math.random())*(i===n-1?1.45:1),q=f*(i>=n-2?cuoi:1)*(1+.05*R());o.frequency.setValueAtTime(q*th[0],t);o.frequency.linearRampToValueAtTime(q*th[1],t+h*.85);A.frequency.setTargetAtTime(NA[v][0]*k,t,.014);B.frequency.setTargetAtTime(NA[v][1]*k,t,.014);e.gain.setTargetAtTime(1,t,.012);e.gain.setTargetAtTime(.0,t+h*.62,.022);t+=h}
 o.start(t0);o.stop(t+.15);const m={g:ra2,het:t+.15};if(truoc&&truoc.ac===ac&&truoc.het>t0)truoc.g.gain.setTargetAtTime(0,t0,.02);m.ac=ac;truoc=m;o.onended=()=>ra2.disconnect();return t-t0}
const KHONG=/nhắn|hát|đáp|^(cờ|luật|cách|thi|trò|ván|kết|quà|đặt|bấm|giữ|chạm|còn|giá|tổng|món|việc|hết|mùng|đêm|sáng)(?![\p{L}])/iu,DONG=/^(Cả|Mọi|Bọn|Mấy|Các)/
export const tachLoi=x=>{const m=/^\s*(\p{Lu}[^:“"!?.]{0,24}):\s*(.+)$/su.exec(x||'');return m&&!KHONG.test(m[1])?[m[1].trim(),m[2]]:null}
// ===== bước chân, nút bấm, chuyển cảnh, xu, lời thoại: tự nghe trang, không cần sửa nơi gọi =====
// loa(): {ac,ra} hoặc null khi tắt tiếng; am(): đối tượng nền
export const taoTiengChung=({loa,am})=>{const $=i=>document.getElementById(i);let cu='',tl=0,bu=0,bx=0,tn=0
 const no=(ten,v,r=1,tre=0,o)=>{const l=loa();if(l)BO(l.ac).no(ten,l.ac.currentTime+tre,v,l.ra,r,o)}
 const noi=x=>{const t=performance.now();if(!x||x===cu&&t-tl<9000)return;cu=x;tl=t;const m=tachLoi(x);if(!m)return;const l=loa();if(!l)return;const d=bapBe(l,m[0],m[1]);if(DONG.test(m[0])){truoc=null;bapBe(l,m[0]+'2',m[1],.6)}const a=am();if(a&&a.nhuong)a.nhuong(d)}
 const bam={bdn:()=>no('giay',.32),bddong:()=>no('giay',.24,1.25),viec:()=>{no('nut',.45);no('nut',.32,1.5,.07)},lui:()=>no('nut',.4,.75),ht:null,hp:null,xmcoi:null,num:null}
 document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button');if(!b)return;const t=performance.now();if(t-tn<60)return;tn=t;const f=b.id in bam?bam[b.id]:()=>no('nut',.4);if(f)f()},true)
 const xem=(id,f)=>{const o=$(id);if(!o||!window.MutationObserver)return;let c=o.classList.contains('co');new MutationObserver(()=>{const x=o.classList.contains('co');if(x!==c){c=x;if(x)f()}}).observe(o,{attributes:true,attributeFilter:['class']})}
 xem('man',()=>no('gio',.3));xem('chon',()=>{no('nut',.16,1.2);no('nut',.14,1.6,.09)});const mung=()=>{const l=loa();if(l)[74,78,81,86].forEach((m,i)=>BO(l.ac).day(m,l.ac.currentTime+.05+i*.11,.3,l.ra))};xem('ketc',mung);xem('ket',mung)
 {const o=$('loi');if(o&&window.MutationObserver)new MutationObserver(()=>noi(o.textContent)).observe(o,{childList:true,characterData:true,subtree:true})}
 addEventListener('xu',e=>{const n=e.detail||0;no('xu',n>0?.3:.2,n>0?1:.82);if(n>=20)no('xu',.22,1.12,.16)})
 return{noi,no,
  // gọi mỗi khung: s,d vị trí; b pha bước; xe: đang ngồi xe
  buoc(s,d,b,xe){const l0=loa();if(l0)BO(l0.ac).chuan();const n=Math.floor(b/Math.PI);if(n===bu)return;bu=n;if(xe)return;const t=performance.now();if(t-bx<170)return;bx=t;const a=Math.abs(d),m=s<800?(d>5.2||d<-4.8?'co':a<2.5?'nhua':'gach'):s<1430?(a<4?'nhua':'co'):a<4.6?'nhua':'gach';no('b_'+m+(n&1?1:2),m==='co'?.2:.4,.92+.16*Math.random(),0,{pan:n&1?-.12:.12})}}}
// để đo: các tiếng mới
export const CA=mot=>{const no=(t,v,d=1)=>[d,mot(e=>BO(e.ac).no(t,.1,v,e.ra))];return{'mới: nút':no('nut',.4,.6),'mới: bản đồ':no('giay',.32),'mới: chuyển cảnh':no('gio',.3,1.2),'mới: xu':no('xu',.3),'mới: bước nhựa':no('b_nhua1',.4,.6),'mới: bước gạch':no('b_gach1',.4,.6),'mới: bước cỏ':no('b_co1',.2,.6),
 'mới: lời bà':[2.5,mot(e=>bapBe({ac:e.ac,ra:e.ra},'Bà hàng xóm','Tối nay nhà bà gói bánh chưng, rỗi thì sang trông nồi với bà.'))],'mới: lời bác':[2.5,mot(e=>bapBe({ac:e.ac,ra:e.ra},'Bác bảo vệ','Cây phượng trong sân vẫn còn đấy. Hè nào cũng đỏ rực.'))],'mới: lời trẻ':[2,mot(e=>bapBe({ac:e.ac,ra:e.ra},'Bọn trẻ','A, có người về ăn Tết chúng mày ơi!'))]}}
