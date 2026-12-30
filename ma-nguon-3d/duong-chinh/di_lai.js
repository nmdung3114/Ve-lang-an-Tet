// Chỗ đi được khi người chơi đi tự do trên đường làng: mặt cầu, bến Đám Hát, sàn đầu làng, cổng ngõ mở.
import{pt,RB,RE,cauS}from'./main.js'
import{NEN,KHONG_CHAN}from'./dang_ky.js'

// khung chữ nhật bao quanh một mảnh đường: s từ a đến b, cách tim đường từ d0 đến d1
const bao=(a,b,d0,d1)=>{const P=[pt(a,d0),pt(a,d1),pt(b,d0),pt(b,d1)],X=P.map(p=>p.x),Z=P.map(p=>p.z);return{x0:Math.min(...X),x1:Math.max(...X),z0:Math.min(...Z),z1:Math.max(...Z)}}

// khai một mặt sàn: cao(d) trả độ cao theo khoảng cách tới tim đường
const themNen=(a,b,d0,d1,caoTheoD)=>{
  const s=(a+b)/2,o=pt(s,0),n=pt(s,1).sub(o),rong=(b-a)/2
  NEN.push({...bao(a,b,d0,d1),cao(x,z){
    const px=x-o.x,pz=z-o.z,d=px*n.x+pz*n.z,t=pz*n.x-px*n.z
    return d<d0||d>d1||Math.abs(t)>rong?null:caoTheoD(d)
  }})
}

// bốn cầu vồng qua ngòi, cùng công thức với cauG2 trong main.js
for(const[i,s]of cauS.entries()){const w=[2.8,2.6,2.6,3][i]/2;themNen(s-w,s+w,RB-1,RE+1,d=>.13+.62*Math.sin(Math.PI*(d-RB+1)/(RE-RB+2)))}
// bến Đám Hát nhô ra ao, hai tấm bê tông qua mương đầu làng
themNen(466.6,487.4,4.2,15.1,()=>.03)
themNen(-14,1.6,5.2,16.6,()=>.04)
themNen(5.2,13,5.2,16.6,()=>.04)

// cổng ngõ luôn đi qua được
for(const[s,S]of[[137.7,-1],[317.1,-1],[354,-1],[373.6,-1],[518.6,-1],[572.4,-1],[581.3,-1],[631.1,1],[682.4,1]])KHONG_CHAN.push(bao(s-.9,s+.9,S*3.6,S*6.6))
// nhóm giăng đèn đứng giữa đường trước Đền Tây: cho đi xuyên, không thì người đi bộ thẳng tim đường bị kẹt vào dây đèn
KHONG_CHAN.push(bao(85.5,91,-1.7,1.7))
