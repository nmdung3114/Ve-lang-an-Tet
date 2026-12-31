// Tìm hình có đỉnh NaN: mở lần lượt các chương rồi quét cả cảnh
export default async g => {
  for (const ch of g.ts.length ? g.ts : [0, 1, 11]) {
    if (+ch) { await g.mo(ch); await g.cho(2) }
    console.log('chương', ch, JSON.stringify(await g.js(`
    const r=[];k.sc.traverse(o=>{const G=o.geometry,P=G&&G.attributes.position;if(!P||!P.array||!P.array.length)return;let n=0,i0=-1;const C=G.attributes.color,mau={};for(let i=0;i<P.count;i++)if(isNaN(P.getX(i))||isNaN(P.getY(i))||isNaN(P.getZ(i))){n++;if(i0<0)i0=i;if(C){const m=new k.T.Color(C.getX(i),C.getY(i),C.getZ(i)).getHexString();mau[m]=(mau[m]||0)+1}}
    if(n){G.boundingBox=null;const b=[1e9,-1e9,1e9,-1e9];for(let i=0;i<P.count;i++){const y=P.getY(i),x=P.getX(i);if(isNaN(y)||isNaN(x))continue;b[0]=Math.min(b[0],x);b[1]=Math.max(b[1],x);b[2]=Math.min(b[2],y);b[3]=Math.max(b[3],y)}const w=o.getWorldPosition(V(0,0,0));r.push({n,P:P.count,i0,mau,b:b.map(x=>+x.toFixed(2)),w:[w.x,w.y,w.z].map(x=>+x.toFixed(1)),truoc:i0>0?[P.getX(i0-1),P.getY(i0-1),P.getZ(i0-1)].map(x=>+x.toFixed(3)):0,sau:(()=>{for(let i=i0;i<P.count;i++)if(!isNaN(P.getX(i)))return[P.getX(i),P.getY(i),P.getZ(i)].map(x=>+x.toFixed(3))})()})}});return r`)))
  }
}
