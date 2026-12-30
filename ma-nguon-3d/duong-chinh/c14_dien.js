// Ngồi xem văn nghệ Tết trên sân khấu ngoài trời: múa quạt hoặc trống hội, nhạc tự soạn theo nhịp
import{SKX,SKZ}from'./san_bong.js'
const DAI=48,THANG=[293.7,329.6,392,440,493.9,587.3,659.3,784]
// câu nhạc tự đặt: [bậc, phách]; hai câu hỏi đáp, lặp có đổi đuôi
const CAU=[[[2,1],[4,1],[5,1.5],[4,.5],[3,1],[2,1],[1,2]],[[1,1],[2,1],[4,1.5],[5,.5],[6,1],[5,1],[4,2]],[[6,1],[5,.5],[4,.5],[5,1],[3,1],[2,1.5],[1,.5],[2,2]],[[2,1],[3,1],[1,1.5],[2,.5],[0,1],[1,1],[2,2]]]
const TR=[[0,1,0],[.75,.5,1],[1,.8,2],[1.5,.6,3],[1.75,.6,4],[2,1,0],[2.5,.6,2],[2.75,.5,1],[3,.8,3],[3.25,.5,4],[3.5,.7,2],[3.75,.7,1]]
export const taoDien=x=>{const{k,san,tieng,V,P}=x;let kieu=0,t=0,ke=0,cau=0,dai=[],bat=false,het=false,xong=null
const ghi=[],buocNhac=()=>{while(ke<t+.15&&ke<DAI-3){if(kieu===1){const p=.46,c=CAU[cau%4];let u=ke;for(const[b,d]of c){const f=THANG[Math.min(7,b)];ghi.push([u,()=>{tieng.dan(.02,f,.1);if(cau%8>=4)tieng.sao(.02,f*2,d*p*.95,.022)}]);if(d>=1.5)ghi.push([u+p*.5,()=>tieng.dan(.02,f/2,.05)]);u+=d*p}for(let i=0;i<8;i++)ghi.push([ke+i*p,()=>{i%2?tieng.tang(.02,.04):tieng.trong(.02,i%4?.06:.11,96)}]);ke=u;cau++}
 else{const p=cau<2?.62:Math.max(.4,.6-cau*.02);for(const[a,v,i]of TR){if(cau<2&&i)continue;ghi.push([ke+a*p,()=>{tieng.trong(.02,i?.13*v:.3*v,i?118+i*9:66);san.nhip(i,1)}])}if(cau%4===3)for(let j=0;j<8;j++)ghi.push([ke+(4+j/8)*p,()=>{tieng.tang(.02,.08);for(let i=1;i<5;i++)san.nhip(i,.6)}]);ke+=(cau%4===3?5:4)*p;cau++}}
 for(let i=ghi.length;i--;)if(ghi[i][0]<=t)ghi.splice(i,1)[0][1]()}
return{vao(m,f){kieu=m;t=0;ke=1.2;cau=0;ghi.length=0;het=false;bat=true;xong=f;san.mua=m;k.noi(m===1?'Đội múa quạt của làng ra sân khấu.':'Trống hội nổi lên, cả sân cùng vỗ tay.',5);k.viec('Đứng dậy',()=>f(false))
  let g=0;k.may=dt=>{g+=dt;const q=Math.min(1,g/30),a=Math.sin(g*.13)*2.2,s=P(SKX-14.5+q*2.6,1.95+.25*q,SKZ+a),n=P(SKX,2.75,SKZ+a*.2);k.cam.position.copy(s);k.cam.lookAt(n);const v=46-q*5;if(Math.abs(k.cam.fov-v)>.02){k.cam.fov=v;k.cam.updateProjectionMatrix()}}},
 buoc(dt){if(!bat)return;t+=dt;buocNhac();if(!het&&t>DAI-1.5){het=true;tieng.voTay(3,.08);tieng.reo(.1,2);san.reo(3)}if(t>DAI+1.6){bat=false;xong(true)}},tat(){bat=false;ghi.length=0;san.mua=0}}}
