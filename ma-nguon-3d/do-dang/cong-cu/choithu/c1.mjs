// Chương 1: Về làng, đi bộ (bấm Đi tiếp) từ cổng trường tới ngã tư chợ. ts[0]=1: chọn câu thứ hai (đi bộ, không đi nhờ xe)
export default async g=>{const n=+g.ts[0]||0;await g.mo(1);await g.cho(1);await g.toc(4);console.log(JSON.stringify(await g.tuChoi({han:500,chup:1,ten:'c1_'+n+'_',chon:d=>Math.min(n,d.length-1)})))}
