// Nhạc nền Tết: các khúc ngũ cung tự sáng tác, chơi bằng đàn tranh, sáo, đàn bầu, trống nhỏ. Không lấy giai điệu bài nào có sẵn.
// Cách ghi: mỗi ô nhịp 8 ký tự (8 móc đơn), 0-9a-e là bậc trong thang năm âm (5 bậc một quãng tám), '-' ngân tiếp, '.' nghỉ.
// goc: âm thấp nhất; thang: khoảng cách năm bậc; hoa: bậc gốc đệm cho 4 ô nhịp; dan: thứ tự đoạn; ai: s sáo, t tranh, b bầu, p phím
import{BAIMOI,taoBanMoi}from'./nhac_moi.js'
const BAC=[0,2,5,7,9],TRUONG=[0,2,4,7,9],NAM=[0,3,5,7,10]
export const BAI={
 // sáng làng quê: thong thả, tranh hát câu trước, sáo đáp câu sau
 lang:{goc:62,thang:BAC,nhip:80,to:1,sao:1,doan:{A:['3-4-5---6-5-4-3-2-3-5-3-2-----1-','0320'],B:['2-2-3---5-6-5-3-4-3-2-1-0-----..','2310'],C:['5-6-7---6-7-6-5-3-5-6-5-3-----..','0203'],E:['6-5-3---5-3-2---1-2-3-2-0-----..','3210'],N:['................................','0302']},
  dan:'NABACEBNCEABACE',ai:'.ttstts.sststts',dem:[[0,0,.8],[2,5,.45],[3,7,.35],[4,3,.5],[6,5,.45],[7,8,.3]],trong:['c...c.c.','........']},
 // chợ Tết: nhanh, đàn chạy đôi, phách và trống con
 cho:{goc:67,thang:BAC,nhip:116,to:.95,sao:.8,doan:{A:['2-234-3-2-1-2---3-345-4-3-2-3---','2023'],B:['5-5-4-345---6-5-4-3-2-123---.3.3','0321'],C:['4-432-1-0-1-2-2-3-2-1-210---..0-','2010'],E:['2-3-4-5-6-654-5-4-3-1-2-2---2...','2302'],N:['................................','2020']},
  dan:'NABACEABECABCE',ai:'.ttsttssttstst',dem:[[0,0,.7],[1,5,.3],[2,3,.45],[3,5,.3],[4,2,.6],[5,5,.3],[6,7,.45],[7,5,.3]],trong:['T.cst.cs','T.ctT.cs']},
 // đêm 30: chậm, trầm, đàn bầu ngân dài trên tiếng tranh rải
 dem:{goc:57,thang:NAM,nhip:62,to:1.05,sao:1.15,doan:{A:['5---6-5-4---3---2-3-4-3-2-------','0320'],B:['3---5---4-3-2---1-2-3-1-0-------','3210'],C:['7---6-5-6---5---4-5-4-3-5-------','2310'],E:['3-4-5---4-3-1---2---1-0-0-------','3120'],N:['................................','0303']},
  dan:'NABACBNECAB',ai:'.bbsbt.sbts',dem:[[0,0,.9],[1,3,.4],[2,5,.5],[3,7,.4],[4,8,.45],[5,7,.35],[6,5,.45],[7,3,.3]],trong:['........','T.......']},
 // sau giao thừa, mùng một: tươi, sáo và tranh cùng hát
 xuan:{goc:60,thang:TRUONG,nhip:108,to:.95,sao:.9,doan:{A:['5-675-4-3-4-5---6-6-7-876-----5-','0301'],B:['7-875-6-5-4-3---4-5-6-455-----..','2310'],C:['8-8-9-8-7-6-7---6-765-4-3-4-6---','0241'],E:['4-5-6-5-7---6-5-3-5-4-6-5-----..','4130'],N:['................................','0310']},
  dan:'NABCEABCBEAC',ai:'.tstdtsdstdt',dem:[[0,0,.75],[2,5,.4],[3,3,.35],[4,2,.55],[5,5,.35],[6,7,.45],[7,5,.3]],trong:['T.scc.s.','T.scT.cs']},
 // chùa: thưa, tiếng tranh rơi từng giọt, chuông nhỏ và mõ
 chua:{goc:62,thang:NAM,nhip:50,to:.95,sao:.8,doan:{A:['3-------4---3---2-------0-------','0320'],B:['2---3---5-------4---2---3-------','2303'],C:['5---4---3---2---1---2---0-------','3210'],N:['................................','0202']},
  dan:'NABNCANB',ai:'.ts.tt.s',dem:[[0,0,.7],[3,5,.35],[5,7,.3]],trong:['b.......','....m...','........','....m...']},
 // Phố Mới: êm, tiếng phím điện, trống chổi, hợp âm rộng
 quan:{goc:60,thang:TRUONG,nhip:78,to:1,sao:.7,doan:{A:['..7-6-5-7---..5-..6-5-4-3-----..','0413'],B:['..4-5-7-6---5---4-5-6-8-7-----..','4130'],C:['8-7-5---6-5-3---..4-5-6-5-----..','0431'],N:['................................','0413']},
  dan:'NABACBNCAB',ai:'.ppspt.sps',hopAm:1,dem:[[0,0,.8],[3,3,.3],[5,5,.35]],trong:['k..xt.kx','k.x.t..x']},
 // hội làng, rước: trống cái, chiêng, sáo lên cao
 hoi:{goc:65,thang:BAC,nhip:100,to:1,sao:1.35,doan:{A:['4-4-5-4-3-234---5-654-3-4-----..','2320'],B:['6-6-5-456---4---3-4-5-432-----..','0432'],C:['2-343-2-1-2-3---4-5-6-545-----..','2130'],E:['7---6-5-6-5-4---3-432-3-2-----..','0232'],N:['................................','2020']},
  dan:'NABACEBCAE',ai:'.sdsdssdsd',dem:[[0,0,.6],[2,5,.4],[4,3,.5],[6,5,.4]],trong:['G.ctT.tt','D.ctD.D.','T.ctD.tt','D.ttDtD.']}}
const bam=(a,b)=>{let x=(a*374761393+b*668265263)|0;x=Math.imul(x^x>>>13,1274126177);return((x^x>>>16)>>>0)/4294967296}
const TRONG={T:['trong',.24,1],D:['trong',.5,1],t:['con',.22,1],c:['phach',.16,1],s:['senh',.13,1],k:['trong',.16,1.25],x:['senh',.07,.8],m:['mo',.3,1],b:['chuong',.2,1],G:['chieng',.36,1]}
// chữ hiện ở bảng chọn của bảy khúc đầu
const CU={lang:['Sáng làng quê','thong thả'],cho:['Chợ Tết','nhanh, vui'],dem:['Đêm ba mươi','trầm, đàn bầu'],xuan:['Mùng một','tươi'],chua:['Sân chùa','thưa, chuông nhỏ'],quan:['Phố Mới','êm, phím điện'],hoi:['Đám rước','trống chiêng']}
// mọi bản để chọn: [{ma,ten,mota}]
export const DANHSACH=[...Object.keys(BAIMOI).map(ma=>({ma,ten:BAIMOI[ma].ten,mota:BAIMOI[ma].mota})),...Object.keys(CU).map(ma=>({ma,ten:CU[ma][0],mota:CU[ma][1]}))]
export const taoBan=(ac,ra,ten,K,t0)=>{if(BAIMOI[ten])return taoBanMoi(ac,ra,ten,K,t0);const B=BAI[ten],o=60/B.nhip/2,bus=ac.createGain();bus.gain.value=B.to;bus.connect(ra)
 // vọng nhẹ cho ấm
 const v1=ac.createDelay(1),v2=ac.createGain(),v3=ac.createBiquadFilter(),v4=ac.createGain();v1.delayTime.value=Math.min(.9,o*1.5);v2.gain.value=ten==='chua'?.42:.24;v4.gain.value=ten==='chua'?.4:.26;v3.type='lowpass';v3.frequency.value=2300;v4.connect(v1).connect(v3).connect(v2).connect(v1);v3.connect(bus);const vao=ac.createBiquadFilter();vao.type='lowshelf';vao.frequency.value=300;vao.gain.value=-6;vao.connect(bus);vao.connect(v4)
 const hz=b=>B.goc+B.thang[b%5]+12*Math.floor(b/5)
 // giọng ngân một bè (sáo hoặc bầu): một bộ nút dùng suốt khúc
 let G=null;const giong=()=>{if(G)return G;const f=ac.createOscillator(),r=ac.createOscillator(),rg=ac.createGain(),g=ac.createGain(),h=ac.createBufferSource(),hf=ac.createBiquadFilter(),hg=ac.createGain(),bau=B.ai.includes('b');f.setPeriodicWave(ac.createPeriodicWave(new Float32Array(bau?[0,0,0,0,0,0,0]:[0,0,0,0,0,0]),new Float32Array(bau?[0,1,.5,.3,.16,.1,.05]:[0,1,.42,.2,.07,.04])));f.frequency.value=440;r.frequency.value=5.1;rg.gain.value=0;r.connect(rg).connect(f.detune);g.gain.value=0;f.connect(g);h.buffer=K.lay('xao');h.loop=true;hf.type='bandpass';hf.frequency.value=2100;hf.Q.value=.9;hg.gain.value=.12;h.connect(hf).connect(hg).connect(g);g.connect(vao);for(const x of[f,r,h])x.start(t0);return G={f,r,rg,g,h,cu:0}}
 const ngan=(m,t,l,v,bau)=>{const q=giong(),f=440*Math.pow(2,(m-69)/12),p=q.f.frequency,a=q.g.gain;if(q.cu&&bau){p.setTargetAtTime(f,t,.045)}else{p.setValueAtTime(f*.972,t);p.setTargetAtTime(f,t,.025)}q.cu=f;q.rg.gain.setValueAtTime(0,t);q.rg.gain.linearRampToValueAtTime(l>o*2.5?26:9,t+Math.min(l*.7,.8));a.setTargetAtTime(v,t,bau?.012:.04);if(bau)a.setTargetAtTime(v*.42,t+.09,.5);else a.setTargetAtTime(v*.8,t+l*.45,.2);a.setTargetAtTime(0,t+l*.93,.045)}
 const day=(m,t,v,luyen)=>K.day(m,t,v,vao,luyen),phim=(m,t,v)=>K.phim(m,t,v,vao)
 let c=0,tn=t0,het=false,hen=0;const N=B.dan.length*32
 const buoc=t=>{if(het)return;window.clearTimeout(hen);if(!ac.startRendering)hen=window.setTimeout(()=>tat(ac.currentTime,.2),3000);if(tn<t-.05)tn=t+.08;while(tn<t+1.05){const w=c%N,V=Math.floor(c/N),i=w>>5,D=B.doan[B.dan[i]],x=w&31,oo=x&7,nh=x>>3,ch=D[0],r=+D[1][nh],r1=bam(c,V+1),r2=bam(c,V+77),t1=tn+(oo%2?.012:0)+r1*.012,manh=oo===0?1:oo===4?.9:.76;let ai=B.ai[i];if(V%2&&ai!=='.')ai={t:'s',s:'t',b:'s',p:'t',d:'d'}[ai]||ai
   // giai điệu
   const k=ch[x];if(k!=='-'&&k!=='.'){let l=1;while(x+l<32&&ch[x+l]==='-')l++;const m=hz(parseInt(k,16)),L=l*o;if(ai==='s'||ai==='d')ngan(m+(m<67?12:0),t1,L,.1*B.sao*manh,false);if(ai==='b')ngan(m+(m<60?12:0),t1,L*1.02,.15*manh,true)
    if(ai==='t'||ai==='d'){const v=.62*manh*(ai==='d'?.7:1);day(m,t1,v,l>=3&&r1<.55?-2:l>=2&&r1>.86?-3:0);if(l>=4&&r2<.45)for(let j=0;j<4;j++)day(m,t1+o*(l-2)+j*o/2,v*(.34+.1*j));else if(l>=4&&V%2===0&&r2>.72)day(m-12,t1+o*2,v*.55);else if(l===2&&r2>.8)day(hz(parseInt(k,16)+1),t1+o*1.5,v*.45)}
    if(ai==='p'){phim(m,t1,.26*manh);if(l>=4&&r2<.4)phim(hz(parseInt(k,16)+2),t1+o*2,.2)}}
   // đệm rải theo bậc gốc của ô nhịp
   if(B.hopAm&&oo===0)[0,2,4,6].forEach((q,j)=>phim(hz(r+q)-(j?0:12),t1+j*.018,.11));for(const[q,b,v]of B.dem)if(q===oo&&(v>.4||r1<.8)){const m=hz(r+b)-12;if(m>44)(B.hopAm?phim:day)(m,t1,v*(ai==='.'?.55:.4)*(B.hopAm?.55:1),0)}
   // gõ
   const T=B.trong[(nh+(i&1)*2)%B.trong.length][oo];if(T!=='.'&&!(T==='b'&&nh))(p=>K.no(p[0],t1,p[1]*(.85+.15*manh)*(ten==='hoi'?1.25:1),bus,p[2]*(.99+.02*r1)))(TRONG[T]);tn+=o;c++}}
 const tat=(t,tau=.6)=>{if(het)return;het=true;window.clearTimeout(hen);bus.gain.setTargetAtTime(0,t,tau);if(G)for(const x of[G.f,G.r,G.h])x.stop(t+tau*6);window.setTimeout(()=>{try{bus.disconnect();v4.disconnect();v1.disconnect();v2.disconnect();v3.disconnect();vao.disconnect()}catch(e){}},tau*6500+1500)}
 return{ten,bus,buoc,tat,dai:N*o,get vong(){return Math.floor(c/N)},get het(){return het}}}
