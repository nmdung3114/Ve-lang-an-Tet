// Nối nhân vật chính vào khung: tạo nhân vật, tủ đồ, hút thuốc, và cửa thử qua window.LANG
import{NV,MOI_KHUNG}from'./dang_ky.js'
import{taoNhanVat}from'./nhan_vat.js'
import{noiTuDo,moTuDo,dongTuDo}from'./tu_do.js'
import{noiThuocLa,hutThuoc,thoiHut}from'./thuoc_la.js'
export const noiNhanVat=({T,D,sc,DT,k})=>{
  const nv=NV.v||taoNhanVat({T,D,sc,DT,k})
  // thử không cần khung: tự dựng máy quay quanh nhân vật và tự chạy mỗi khung
  const thu={dt:1/60,v:0,chay:false,nhay:false,ngoi:false,xa:3,goc:.6,cao:1.1,nhin:1,fov:38,mot:false,chay_:0,p:null}
  const vong=()=>{
    if(!thu.chay_)return;requestAnimationFrame(vong);const bay=performance.now(),dt=Math.min(.05,(bay-thu.truoc)/1000||.016);thu.truoc=bay
    const c=thu.cam,p=thu.p;if(thu.mot){const m=k.cam;m.position.set(p.x,p.y+1.6,p.z);m.rotation.set(thu.pit||0,thu.huong,0,'YXZ');m.updateMatrixWorld()}nv.dat(p.x,p.y,p.z,thu.huong);nv.hien(!thu.mot);nv.buoc(dt,thu)
    for(const f of MOI_KHUNG)f(dt,{k,dt,p,huong:thu.huong,dem:!!k.laDem(),dao:true,goc:thu.mot?1:3,NV:nv,tay:nv.dangCam()})
    const m=k.cam;if(thu.mot){m.position.set(p.x,p.y+1.6,p.z);m.rotation.set(thu.pit||0,thu.huong,0,'YXZ');m.fov=62}else{const a=thu.huong+Math.PI+thu.goc;m.position.set(p.x+Math.sin(a)*thu.xa,p.y+thu.cao,p.z+Math.cos(a)*thu.xa);m.lookAt(p.x,p.y+thu.nhin,p.z);m.fov=thu.fov}
    m.updateProjectionMatrix();m.updateMatrixWorld();thu.so=(thu.so||0)+1;k.ren.render(k.sc,m)}
  window.LANG.NV=nv;window.LANG.thuoc={...noiThuocLa(k),hut:hutThuoc,thoi:thoiHut}
  noiTuDo(k);window.LANG.tuDo=moTuDo;window.LANG.dongTuDo=dongTuDo
  window.LANG.thuNV=x=>{Object.assign(thu,x);if(!thu.chay_){thu.chay_=1;window.LANG.nhanh=true;thu.truoc=performance.now();requestAnimationFrame(vong)}return thu}
  return nv
}
