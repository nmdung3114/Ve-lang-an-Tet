// Bờ bên kia ngòi (s -20 tới 404) và lớp nhà thứ hai phía sau: nhà kín đủ mặt, có ngõ đi vào, theo phần nhìn thấy trong ảnh; chỗ không thấy thì nội suy.
import{C,MO,nenSan,tuongThap,tuongDoc,chauCay,cayTai,xeMay,khung,hop,ong,tu,tru,rao,canhCong,maiVong,DO,tonSong,cau,nhaThat,tuongTru,datCay,ng,N,chon}from'./do_lang.js'
import{gieo}from'./van_nha.js'
import{pt}from'./main.js'
const X0=19.6 // mép trong đường nhỏ ven bờ kia
// nhà bờ kia: mặt quay ra ngòi
const nha=(s,w,o)=>nhaThat(s,w,{S:1,lui:X0,...o}),kh=(s,l,f)=>khung(s,1,l,f)
const CUASO=(us,y=.8,k='nhomtrang',w=1.4,h=1.4,o)=>us.map(u=>C(k,u,y,w,h,o))
const N1=(k,c,cua,mai,x={})=>({k,c,tang:[{h:3.2,cua}],mai,...x})
// ----- s -20 → 160 -----
nha(-14,9,N1('moc','#cdc7b6',[C('gonau',0,0,1.8,2.1),...CUASO([-2.8,2.8],.8,'chopxanh',1.2,1.2)],{k:'ngoi',h:1.9}))
nha(7,10,{lui:22,sau:10,c:'#eceae2',tang:[{h:3.4,cua:[C('gonau',0,0,2,2.4),...CUASO([-3.2,3.2])]},{h:3.3,cua:CUASO([-3.2,0,3.2],.5,'nhomtrang',1.5,1.8),bc:{ra:1,k:'tien',c:'#e8e4d8'}}],mai:{k:'bang',lc:'tien'},phu(){rao(2.2,-5,5,{h:1.7,be:['moc','#cfcabb',.7],c:'#8fa3b0',k:'thang',d:.18,tru:{c:'#e3dfd2',mu:'chop'},nt:3});tu('son',[2.35,1.9,2.6],[2.35,1.9,-2.6],[2.35,2.6,-2.6],[2.35,2.6,2.6],'#c4202a')}})
nha(24,9,{lui:21,k:'moc',c:'#a9b6bd',sau:9,tang:[{h:3.3,cua:[C('chopnau',-2.6,.7,1.4,1.5),C('gonau',0,0,1.8,2.3),C('chopnau',2.6,.7,1.4,1.5)]}],mai:{k:'bang',tt:.5,bon:'inox'},phu(){tuongThap(1.3,-4.4,-1.2,1.5,'#b5b0a2');tuongThap(1.3,1.2,4.4,1.5,'#b5b0a2');canhCong(1.3,-1.1,1.1,{k:'dung',c:'#5a6a74',h:1.8})}})
kh(33.4,X0,()=>{tuongThap(0,-3.6,3.8,1.7,'#c9c3b4');cayTai('xoai',-3,1.4,1);cayTai('nho',-2.4,-2,1.1)})
nha(44,10,N1('moc','#e2ddcf',[C('gonau',-1,0,2,2.2),...CUASO([-3.5,2.6],.8,'chopdo',1.3,1.3)],{k:'ngoi',vn:'ngoimoi',h:2},{lui:23}))
kh(44,X0,()=>{tuongThap(0,-5.4,-1.2,1.6,'#d8d3c6');tuongThap(0,1.2,5.4,1.6,'#d8d3c6');for(const u of[-1.2,1.2])tru(0,u,.2,2.2,{k:'moc',c:'#cfcabb',mu:'chop'});canhCong(0,-1,1,{k:'cong',c:'#5a6f62',h:1.9});cayTai('nho',-1.6,3.5,1);cayTai('phuong',-1.9,-3.6,.6)})
nha(57,11,{lui:22.5,sau:9,k:'moc',c:'#ece6d4',tang:[{h:3.3,cua:[C('kinhgo',0,0,2.4,2.3),...CUASO([-3.6,3.6],.7,'chopxanh',1.4,1.4)]}],mai:{k:'ngoi',vn:'ngoimoi',h:2.2},phu(){rao(2.6,-5.6,5.6,{h:1.65,be:['son','#9fb2bd',.6],c:'#8fa3b0',k:'thang',d:.17,tru:{c:'#a9bccb',mu:'chop'},nt:2.8});cayTai('xoai',1,-4,.75);cayTai('nho',1,3.4,.9)}})
nha(70,9.6,{lui:21.5,sau:9,c:'#efe9da',tang:[{h:3.3,cua:[C('gonau',0,0,2,2.3),...CUASO([-3,3])]},{h:3.2,cua:CUASO([-2.6,0,2.6],.5,'chopnau',1.3,1.7),bc:{ra:.9,k:'inox',c:'#c9d0d3'}}],mai:{k:'ngoi',vn:'ngoimoi',h:1.8},phu(){tuongThap(1.8,-4.8,4.8,1.5,'#cfcabc')}})
kh(79.5,X0,()=>{nenSan(-16,0,-1.4,1.4,'via','#b2ada1',.04);tuongDoc(1.6,-14,0,1.7,'#bdb7a8');tuongDoc(-1.6,-14,0,1.7,'#c9c3b4')})
nha(87,11,N1('moc','#cfc9ba',[C('gonau',-1.4,0,1.8,2.1),C('song',1.6,.8,1.4,1.2),C('song',-4,.8,1.2,1.2)],{k:'ngoi',h:1.9}))
nha(99,10,{lui:23,sau:9,c:'#e6d9b0',tang:[{h:3.3,cua:[C('kinhgo',0,0,2.4,2.4),...CUASO([-3.2,3.2])]},{h:3.2,cua:CUASO([-3,0,3],.5,'nhomtrang',1.5,1.8),bc:{ra:1,k:'tien'}}],mai:{k:'bang',lc:'tien'}})
kh(99,X0,()=>{tuongThap(0,-5.5,5.5,1.6,'#d6d1c3');cayTai('nho',-1.6,-3,1);cayTai('xoai',-1.8,3.4,.75)})
nha(109.6,7.6,N1('moc','#c4beae',[C('gonau',0,0,1.6,2),C('chopxanh',2.4,.8,1.2,1.1),C('chopxanh',-2.4,.8,1.2,1.1)],{k:'doc',fibro:1,h:1.1,ra:.7}))
nha(122,12,{lui:24,sau:11,c:'#a9bccb',tang:[{h:3.5,cua:[C('nhomtrang',0,0,3,2.6,{ghep:2,vien:'#dfe7ea'}),...CUASO([-4,4],.7,'nhomtrang',1.6,1.5,{vien:'#dfe7ea'})],gio:'#dfe7ea'},{h:3.3,cua:CUASO([-4,0,4],.4,'nhomtrang',1.7,1.9,{vien:'#dfe7ea'}),bc:{ra:1.2,k:'tien',c:'#e6ecee'},gio:'#dfe7ea'}],mai:{k:'bang',lc:'tien',tum:1}})
kh(122,X0,()=>{tuongThap(0,-6.2,-1.5,1.9,'#aab0ae');tuongThap(0,1.5,6.2,1.9,'#e6d8cc','gachdo');for(const u of[-1.5,1.5])tru(0,u,.26,2.5,{c:'#a9b4bd',go:1,mu:'chop'});canhCong(0,-1.24,1.24,{k:'cong',c:'#4a5358',h:2.2});cayTai('nho',-2,-4.6,1)})
kh(131.4,X0,()=>{tuongThap(0,-2.8,2.8,1.8,'#e6d8cc','gachdo');datCay('leo',.12,.6,-1,[1,.8,1],0);cayTai('xoai',-2.6,0,1.05)})
nha(141.6,9,{lui:21.6,sau:10,k:'moc',c:'#ecebe5',tang:[{h:3.3,cua:[C('goxanh',0,0,1.8,2.3),...CUASO([-2.8,2.8],.8,'chopduong',1.3,1.3)]}],mai:{k:'tonhoi',h:1.6,c:'#3f73ae'},phu(){tuongThap(1.9,-4.4,4.4,1.5,'#c9c5b8')}})
nha(151,7.6,{lui:22.5,sau:8,c:'#e8c86a',tang:[{h:3,cua:[C('gonau',0,0,1.8,2.2,{vien:'#f4ecd4'}),...CUASO([-2.4,2.4],.8,'chopxanh',1.2,1.2,{vien:'#f4ecd4'})]}],mai:{k:'ngoi',vn:'ngoimoi',h:1.7},phu(){tuongThap(2.8,-3.9,-1.2,1.6,'#e3cf90','son');tuongThap(2.8,1.2,3.9,1.6,'#e3cf90','son');for(const u of[-1.2,1.2])tru(2.8,u,.22,2.4,{c:'#e8d69a',mu:'chop'});maiVong(2.8,-1.7,1.7,2.55,{d:.5,h:.4,up:.12});canhCong(2.8,-1,1,{k:'cong',c:'#6b4634',h:2})}})
// ----- s 160 → 404 -----
nha(176.5,13,N1('moc','#dedacd',[C('gonau',-2,0,1.8,2.1),C('goxanh',3,0,1.6,2.1),...CUASO([-5,.6],.8,'song',1.3,1.2)],{k:'bang',tt:.3}))
nha(190,11.6,{k:'moc',c:'#e9e6dc',sau:9,tang:[{h:3.2,cua:[C('goxanh',1.5,0,1.7,2.2,{mc:'#7fb0f0'}),C('chopduong',-2,.8,1.4,1.3),C('chopduong',4.3,.8,1.2,1.3)]}],mai:{k:'bang',tt:.35,bon:'xanh'}})
kh(198,X0,()=>{nenSan(-18,0,-1.5,1.5,'via','#b2ada1',.04);tuongDoc(-1.7,-15,0,1.8,'#cfcabb')})
nha(206,12,{lui:22,k:'moc',c:'#d9d4c6',sau:8,tang:[{h:2.9,cua:[C('gonau',0,0,2,2.1),...CUASO([-3.8,3.8],.8,'chopnau',1.4,1.2)]}],mai:{k:'ngoi',vn:'ngoicu',h:2},phu(){tuongThap(2.3,-6,6,1.4,'#bdb7a8');chauCay(1,-2,1.2)}})
kh(218,X0,()=>{tuongThap(0,-5.2,5.4,1.7,'#e3dcc4');cayTai('xoai',-2.6,-2.4,1.05);cayTai('lon',-4.4,2.4,.8)})
nha(219,8,{lui:29,sau:9,c:'#ece4cf',tang:[{h:3.3,cua:CUASO([-2.4,0,2.4])},{h:3.2,cua:CUASO([-2.4,0,2.4])}],mai:{k:'ngoi',vn:'ngoimoi',h:1.8}})
kh(236,X0,()=>{tuongThap(0,-11,-1.6,1.75,'#b9bab4');tuongThap(0,1.6,11,1.75,'#e0d5b4');for(let i=0;i<9;i++)datCay('leo',.1,.75,-9.6+i*1.05+(i>4?6:0),[1,.75,.8],0);for(const u of[-1.6,1.6])tru(0,u,.22,2.3,{k:'moc',c:'#c5c0b2',mu:'chop'});canhCong(0,-1.36,1.36,{k:'dung',c:'#6a7a80',h:2});cayTai('nho',-2,-6,1.1);cayTai('nho',-2,6.4,1.2)})
nha(232,9,{lui:27,k:'moc',c:'#d4cebf',sau:8,tang:[{h:3,cua:[C('gonau',0,0,2,2.1),...CUASO([-3,3],.8,'song',1.3,1.2)]}],mai:{k:'ngoi',h:1.9}})
nha(243,8,{lui:26,c:'#cfe0dc',sau:9,tang:[{h:3.3,cua:[C('kinhgo',0,0,2.2,2.4),...CUASO([-2.7,2.7])]},{h:3.2,cua:CUASO([-2.4,2.4],.5,'nhomtrang',1.6,1.7),bc:{ra:1,k:'tien'}}],mai:{k:'bang',lc:'tien'}})
kh(254,X0,()=>{tuongThap(0,-6,5.6,1.7,'#c5bfae');cayTai('xoai',-3,-3,1);cayTai('phuong',-3.6,3,.75)})
nha(266,9.6,{lui:23,sau:10,c:'#f0ead8',tang:[{h:3.5,cua:[C('kinhgo',0,0,2.6,2.6,{vien:'#fffaf0'}),...CUASO([-3.2,3.2],.7,'nhomtrang',1.5,1.6,{vien:'#fffaf0'})],gio:'#fffaf0'},{h:3.4,cua:CUASO([-3.2,0,3.2],.3,'nhomtrang',1.6,2,{vien:'#fffaf0'}),bc:{ra:1.2,k:'tien',c:'#f2ecdc'},gio:'#fffaf0'}],mai:{k:'bang',lc:'tien',cl:'#f2ecdc'}})
kh(266,X0,()=>{for(const[a,b]of[[-5.4,-1.7],[1.7,5.4]])rao(0,a,b,{h:1.8,be:['son','#efe7d2',.7],c:'#2b2e31',k:'mac',d:.16,tru:{c:'#efe7d2',go:1},nt:2});canhCong(0,-1.5,1.5,{k:'cong',c:'#26292c',h:2.3});chauCay(.5,-1.9,1.4);chauCay(.5,1.9,1.4)})
nha(278,9,N1('moc','#d6d0c0',[C('gonau',-1,0,1.8,2.1),...CUASO([-3.2,2.4],.8,'chopxanh',1.3,1.2)],{k:'ngoi',h:1.9},{lui:21}))
kh(287.6,X0,()=>{nenSan(-20,0,-1.5,1.5,'via','#b2ada1',.04);tuongDoc(1.7,-16,0,1.7,'#c5bfae');tuongDoc(-1.7,-16,0,1.8,'#cfcabb')})
nha(297.6,15.6,{lui:20,k:'moc',c:'#e3e1d8',cb:'#bdb8aa',sau:9,tang:[{h:3.7,cua:[C('goxam',-4,0,1.8,2.4),C('goxam',4,0,1.8,2.4),...CUASO([-6.4,-1.3,1.3,6.4],.9,'song',1.2,1.3,{ov:.35})]}],mai:{k:'bang',tt:.4},phu(){datCay('hoacam',.4,2.9,-7,1.3);datCay('hoacam',.4,2.2,-6.3,1.1)}})
nha(318.4,8.6,{lui:21.4,sau:10,c:'#dfe4e6',tang:[{h:3.3,cua:[C('xepxanh',0,0,3,2.4),C('nhomtrang',3,.7,1.4,1.4)]},{h:3.2,cua:CUASO([-2.4,2.4],.6,'nhomtrang',1.6,1.5)}],mai:{k:'bang',ton:'#9aa3a6'}})
nha(331,8.4,{lui:21.6,k:'moc',c:'#d9a65a',sau:10,tang:[{h:3.4,cua:[C('chopdo',-2.2,.7,1.4,1.5),C('godo',0,0,1.7,2.3),C('chopdo',2.2,.7,1.4,1.5)]}],mai:{k:'hoi',vn:'ngoimoi',h:2.4,ra:.4},phu(){tuongThap(1.9,-4.2,4.2,1.3,'#cbbf9c');cayTai('nho',1,-3.2,.8)}})
kh(341.6,X0,()=>{tuongThap(0,-4,4.2,1.7,'#c9c3b4');cayTai('lon',-4,0,.95)})
nha(352,9.4,{lui:22,sau:11,c:'#dfe9f0',tang:[{h:3.5,cua:[C('satduong',-2,0,2.4,2.6),C('nhomtrang',2,.7,2,1.6)],gio:'#4f86bd'},{h:3.3,cua:CUASO([-2.4,2.4],.5,'nhomtrang',1.8,1.7,{vien:'#4f86bd'}),gio:'#4f86bd'}],mai:{k:'bang',tt:.6}})
// nhà đang xây: khung cột, gạch mộc, giàn giáo, đống gạch
nha(363.4,8,{lui:22,k:'gachdo',c:'#d9c4b4',kb:'gachdo',cb:'#cdb8a8',sau:9,tang:[{h:3.4,cua:[MO('xuong',0,3,2.6,{day:3})]},{h:3.2,cua:[MO('xuong',-2,1.6,1.7,{y:.7,day:2}),MO('xuong',2,1.6,1.7,{y:.7,day:2})]}],mai:{k:'bang',tt:0},phu(){for(const u of[-3.9,0,3.9])for(const x of[-.1,-4,-8.8]){hop('ximang',x-.12,x+.12,6.7,7.6,u-.12,u+.12,'#a8a59c','');for(const e of[-.06,.06])ong('kim',[x+e,7.6,u+e],[x+e,8.3,u+e],.012,'#7a4a34',3)}for(const u of[-3.6,-1.2,1.2,3.6]){ong('ximang',[1.1,0,u],[1.1,6.4,u],.045,'#a88a58',4)}for(const y of[1.9,3.8,5.7]){ong('ximang',[1.1,y,-3.8],[1.1,y,3.8],.04,'#a88a58',4);hop('ximang',.35,1.1,y,y+.05,-3.6,3.6,'#a08a68','')}for(let i=0;i<6;i++)hop('ximang',1.6,2.3,i*.12,i*.12+.11,-3.4+(i%2)*.05,-1.8,'#a8553c','');for(let i=0;i<4;i++)cau('ximang',1.9+ng(-.2,.2),0,2.2+ng(-.4,.4),ng(.4,.7),'#c4ab7a',.5,6)}})
nha(375.6,9,{lui:25,k:'moc',c:'#e2dcc8',sau:9,tang:[{h:3.3,cua:[C('gonau',0,0,2,2.3),...CUASO([-3,3],.8,'chopnau')]},{h:3.2,cua:CUASO([-3,0,3],.6,'chopnau',1.3,1.5)}],mai:{k:'ngoi',vn:'ngoicu',h:2.1}})
kh(375.6,X0,()=>{tuongThap(0,-5.6,5.6,1.5,'#bdb7a8');cayTai('lon',-2.4,-3.4,.85);cayTai('xoai',-2.2,1,1.05);cayTai('xoai',-2.4,4.6,.95)})
nha(388.4,8.6,N1('moc','#c9c2ae',[C('gonau',0,0,1.8,2.05),...CUASO([-2.8,2.8],.8,'song',1.2,1.1)],{k:'ngoi',vn:'ngoicu',h:1.9},{lui:21}))
nha(398.4,8.4,{lui:24,sau:10,c:'#bcd6e4',tang:[{h:3.4,cua:[C('nhomtrang',0,0,2.6,2.5,{vien:'#eef4f6'}),...CUASO([-2.8,2.8],.7,'nhomtrang',1.4,1.5,{vien:'#eef4f6'})]},{h:3.3,cua:CUASO([-2.6,0,2.6],.4,'nhomtrang',1.5,1.8,{vien:'#eef4f6'}),bc:{ra:1,k:'tien',c:'#eef2f2'}}],mai:{k:'bang',lc:'tien'}})
kh(398.4,X0,()=>{tuongThap(0,-4.2,-1.4,1.8,'#dfe7ea','son');tuongThap(0,1.4,4.2,1.8,'#dfe7ea','son');for(const u of[-1.4,1.4])tru(0,u,.25,2.6,{c:'#cfe0e8',go:1,mu:'cau'});canhCong(0,-1.15,1.15,{k:'cong',c:'#6a7a84',h:2.3})})
// ===== lớp nhà thứ hai: kín bốn mặt, chừa ngõ ở những chỗ ảnh có ngõ =====
const MAUT=['#e6dcc0','#dcd8cb','#e9e4d6','#cfd8d8','#e2c98a','#d8c4b4','#c9d6cc','#d9d3c2']
const phu2=(s,S,l,w,sau)=>{gieo(Math.round(s*31+l*7+(S>0?999:0)));const t=N(),c=chon(MAUT),kk=N()<.5?'moc':'son',cs=chon(['nhomtrang','chopxanh','chopnau','song']),us=w>9?[-3.2,0,3.2]:[-2.2,2.2],hai=t>.5
  const tang=[{h:3.2,cua:[C('gonau',us.length>2?1.6:0,0,1.7,2.1),...us.filter(u=>u).map(u=>C(cs,u*1.05,.8,1.2,1.3))]}];if(hai)tang.push({h:3.1,cua:us.map(u=>C(cs,u,.7,1.3,1.4)),bc:N()<.5?{ra:.9,k:N()<.5?'tien':'inox'}:0})
  const m=N();nhaThat(s,w,{S,lui:l,sau,k:kk,c,tang,mai:hai&&m<.5?{k:'bang',lc:m<.25?'tien':'xay',bon:m<.12?'inox':m>.4?'xanh':0,ton:m>.3?chon(['#8f3a33','#3f73ae','#8f989c']):0}:{k:m<.72?'ngoi':'hoi',vn:m<.6?'ngoicu':'ngoimoi',h:ng(1.5,2.1)},ben:[{p:1,x:-sau*.4,y:1,w:1.1,h:1.1,k:cs},{p:-1,x:-sau*.4,y:1,w:1.1,h:1.1,k:cs}]})}
// khoảng trống giữ lại cho đền, chùa, sân, ao và ngõ sâu: [s0,s1,sâu nhất]
const TRONG=[[-2,8,60],[62,92,48],[86,93.5,60],[92,112,34],[178,195,40],[226,241,24],[246,258,26],[278,292,28],[296,309,42],[374,387,26],[460,494,40],[527,541,26],[592,606,30],[611,625,28],[660,684,70]],NGO=[89.5,137.7,317.1,354,373.6,581.3,518.6,574]
// hai dãy nhà men theo ngõ sâu và căn chắn cuối ngõ
const CHIEM=[]
for(const n of NGO)for(const[e,l,w]of[[-1,17,7.4],[1,17.5,7],[-1,27,8],[1,26.5,8.4],[0,39,9]]){const s=n+e*(1.45+w/2);if(n===574||n===581.3&&e<0&&l<20||n===373.6&&e>0||n===89.5&&(e>0||!e)||n===317.1&&e<0||n===518.6&&e>0)continue;CHIEM.push([s-w/2,s+w/2,l]);phu2(s,-1,l,w,ng(8,9))}
const duoc=(s,w,d,TR)=>!TR.some(([a,b,x])=>s+w/2>a&&s-w/2<b&&d<x)
for(const[l,so]of[[17.5,3],[31,41],[44.5,17]]){let s=10+so%7;while(s<726){gieo(Math.round(s*13+l));const w=ng(8,11.5);if(duoc(s+w/2,w,l,TRONG)&&!CHIEM.some(([a,b,x])=>s+w>a-.3&&s<b+.3&&Math.abs(x-l)<9.5)&&!NGO.some(n=>Math.abs(n-s-w/2)<w/2+1.3))phu2(s+w/2,-1,l,w,ng(8,9.5));else if(l>30&&duoc(s+w/2,4,l,TRONG)&&N()<.6)khung(s+w/2,-1,l+2,()=>cayTai(chon(['xoai','lon','nho']),0,0,ng(.8,1.1)));s+=w+ng(1.2,3.4)}}
for(const l of[37,51]){let s=-18;while(s<398){gieo(Math.round(s*17+l));const w=ng(8.5,12);if(![79.5,198,287.6].some(n=>Math.abs(n-s-w/2)<w/2+1.4))phu2(s+w/2,1,l,w,ng(8,10));s+=w+ng(1.5,5)}}
// chỗ phố chợ Gạo (tuyến 2) chạy chéo qua: bỏ nhà để không đè lên lòng đường và dãy phố
const raPho=(s,d)=>{const p=pt(s,d);for(let k=1640;k<1710;k+=3)if(pt(k,0).distanceTo(p)<21)return true;return false}
for(const l of[20,33.5]){let s=l<25?592:566;while(s<722){gieo(Math.round(s*19+l));const w=ng(7.5,10);if(![630.8,682.4].some(n=>Math.abs(n-s-w/2)<w/2+1.3)&&!(l<25&&Math.abs(s+w/2-627)<14)&&!raPho(s+w/2,l+4.5))phu2(s+w/2,1,l,w,ng(8,9.5));s+=w+ng(1,3)}}
// cây và cau trong vườn sau
for(let s=6;s<726;s+=9.3){gieo(Math.round(s*7));const d=ng(15.5,29);if(duoc(s,2,d,TRONG.filter(t=>t[0]!==62)))khung(s,-1,d,()=>{N()<.35?0:cayTai(chon(['nho','xoai','nho']),0,0,ng(.7,1))})}
for(let s=-14;s<400;s+=13.7){gieo(Math.round(s*9+3));khung(s,1,ng(33,36),()=>cayTai(chon(['xoai','nho','lon']),0,0,ng(.8,1.05)))}
void[tonSong,tuongTru,xeMay,DO]
