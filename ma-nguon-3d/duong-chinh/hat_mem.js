// Hạt mềm luôn quay mặt về máy quay: khói, hơi thở, tàn lửa, tia pháo bông. Mỗi loại chỉ tốn một lượt vẽ.
import * as T from 'three'
const VS=`attribute vec4 cho;attribute vec4 sac;attribute float xoay;attribute float hs;varying vec2 u;varying vec4 c;varying float so;
void main(){u=position.xy*2.;so=hs;c=sac;float a=cos(xoay),b=sin(xoay);vec2 q=mat2(a,b,-b,a)*position.xy*cho.w;
vec4 m=modelViewMatrix*vec4(cho.xyz,1.);m.xy+=q;gl_Position=projectionMatrix*m;}`
const FS=`varying vec2 u;varying vec4 c;varying float so;uniform float cung;
float n(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
float v(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(n(i),n(i+vec2(1,0)),f.x),mix(n(i+vec2(0,1)),n(i+vec2(1,1)),f.x),f.y);}
void main(){float r=length(u);if(r>1.)discard;float a=1.-r;a=mix(a*a*(3.-2.*a),pow(a,3.)*1.6+smoothstep(.72,1.,a),cung);
if(cung<.5)a*=.12+1.15*smoothstep(.15,.9,v(u*1.9+so*7.)*.65+v(u*4.3-so*5.)*.35);gl_FragColor=vec4(c.rgb,c.a*a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`
// so: số hạt tối đa; sang: true thì cộng sáng (lửa, tia), false thì khói mờ
export const taoHat=({cha,so=80,sang=false})=>{
  const g=new T.InstancedBufferGeometry(),goc=new T.PlaneGeometry(1,1);g.index=goc.index;g.setAttribute('position',goc.attributes.position)
  const thuoc=(ten,n)=>{const a=new T.InstancedBufferAttribute(new Float32Array(so*n),n);a.setUsage(T.DynamicDrawUsage);g.setAttribute(ten,a);return a}
  const cho=thuoc('cho',4),sac=thuoc('sac',4),xoay=thuoc('xoay',1),hs=thuoc('hs',1),ds=[]
  const m=new T.Mesh(g,new T.ShaderMaterial({vertexShader:VS,fragmentShader:FS,uniforms:{cung:{value:sang?1:0}},transparent:true,depthWrite:false,blending:sang?T.AdditiveBlending:T.NormalBlending}))
  m.frustumCulled=false;m.renderOrder=7;m.visible=false;g.instanceCount=0;cha.add(m)
  return{luoi:m,
    // thêm một hạt: p vị trí, v vận tốc, r0→r1 cỡ, doi số giây sống, mau, a độ đậm, can sức cản, noi lực nổi (âm là rơi), theo gió bao nhiêu
    them(h){if(ds.length>=so)ds.shift();ds.push({p:h.p.clone(),v:h.v?h.v.clone():new T.Vector3(),r0:h.r0??.02,r1:h.r1??.2,doi:h.doi??2,t:0,m:h.mau&&h.mau.isColor?h.mau.clone():new T.Color(h.mau||'#ffffff'),a:h.a??.4,can:h.can??1.2,noi:h.noi??.1,gio:h.gio??1,q:Math.random()*6.28,w:(Math.random()-.5)*(h.lan??.8),s:Math.random()*9})},
    // mỗi khung: gio là vectơ gió thế giới
    buoc(dt,gio){
      let n=0
      for(let i=0;i<ds.length;i++){
        const h=ds[i];h.t+=dt;if(h.t>=h.doi)continue
        const k=Math.exp(-h.can*dt);h.v.multiplyScalar(k);h.v.y+=h.noi*dt
        if(gio){h.v.x+=(gio.x*h.gio-h.v.x)*(1-k)*.55;h.v.z+=(gio.z*h.gio-h.v.z)*(1-k)*.55}
        // cuộn nhẹ cho khói không bay thẳng đuột
        if(!sang){h.v.x+=Math.sin(h.t*2.3+h.s)*.06*dt;h.v.z+=Math.cos(h.t*1.9+h.s*1.7)*.06*dt}
        h.p.addScaledVector(h.v,dt);h.q+=h.w*dt;ds[n]=h
        const u=h.t/h.doi,r=h.r0+(h.r1-h.r0)*Math.pow(u,.65),a=h.a*Math.min(1,u*9)*Math.pow(1-u,1.4)
        cho.setXYZW(n,h.p.x,h.p.y,h.p.z,r);sac.setXYZW(n,h.m.r,h.m.g,h.m.b,a);xoay.setX(n,h.q);hs.setX(n,h.s);n++
      }
      ds.length=n;g.instanceCount=n;m.visible=n>0;if(n)cho.needsUpdate=sac.needsUpdate=xoay.needsUpdate=hs.needsUpdate=true
    },
    don(){ds.length=0;g.instanceCount=0;m.visible=false},so:()=>ds.length}
}
