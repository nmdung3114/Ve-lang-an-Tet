// Vật liệu rồng múa: thân uốn theo đường cong, lông vây rung, mắt chớp, tai vẫy, râu lượn đều tính trong shader
import { T } from './main.js'
import { MAT, TAI } from './rong_dau.js'
export const NS = 44, NANG = .28 // số điểm trên đường cong; thân nâng cao thêm để lộ người múa
const S = x => x.toFixed(4), v3 = a => `vec3(${a.map(S)})`
// phần tô màu chung: lông dán vân sợi, chỉ kim tuyến bắt sáng, viền hắt nhẹ
const toMau = (s, vien) => {
  s.fragmentShader = 'varying float vLoai;\n' + s.fragmentShader
    .replace('#include <normal_fragment_begin>', T.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0', '1.0') + '\n{vec3 vv=normalize(vViewPosition);float k=dot(normal,vv);if(k<.12)normal=normalize(normal+vv*(.12-k));}')
    .replace('#include <map_fragment>', '{vec4 t=texture2D(map,vMapUv);if(vLoai>.4&&vLoai<.6){diffuseColor.rgb*=.42+.78*t.r;diffuseColor.a=sqrt(t.g);}else diffuseColor*=t;}')
    .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=vLoai>.9?.24:vLoai>.6?.16:vLoai>.4?1.:vLoai>.2?.4:.6;')
    .replace('#include <emissivemap_fragment>', `{vec3 vv=normalize(vViewPosition);float e=1.-clamp(dot(normal,vv),0.,1.);totalEmissiveRadiance+=diffuseColor.rgb*${v3(vien)}*(.1+.15*e*e);if(vLoai>.9){vec3 r=reflect(-vv,normal);totalEmissiveRadiance+=diffuseColor.rgb*(.5*smoothstep(.25,.95,r.y)+.12*smoothstep(-.2,-.8,r.y));}}`)
}
const goc = map => new T.MeshStandardMaterial({ vertexColors: true, map, roughness: .6, side: 2, alphaTest: .34, alphaToCoverage: true })
const XOAY = `vec3 lX(vec3 p,float a){float c=cos(a),n=sin(a);return vec3(p.x,c*p.y-n*p.z,n*p.y+c*p.z);}
vec3 lY(vec3 p,float a){float c=cos(a),n=sin(a);return vec3(c*p.x+n*p.z,p.y,c*p.z-n*p.x);}
vec3 lZ(vec3 p,float a){float c=cos(a),n=sin(a);return vec3(c*p.x-n*p.y,n*p.x+c*p.y,p.z);}
`
export const vlDau = (map, u, vien) => {
  const m = goc(map); m.onBeforeCompile = s => {
    Object.assign(s.uniforms, u)
    s.vertexShader = 'attribute vec4 dv;uniform float gio,le;varying float vLoai;\n' + XOAY + `void cuDong(inout vec3 p,inout vec3 n){float w=gio+le,f=dv.x;
 if(f<.5||f>1.5&&f<2.5)p+=dv.y*vec3(sin(w*9.+p.y*11.+p.z*7.),.6*sin(w*11.+p.x*9.),sin(w*8.+p.x*10.+p.y*6.));
 if(f>.5&&f<1.5||f>4.5){float sx=p.x<0.?-1.:1.;vec3 t=vec3(${S(MAT[0])}*sx,${S(MAT[1])},${S(MAT[2])});
  if(f<1.5){float c=max(smoothstep(.93,.985,sin(w*.83)),smoothstep(.96,.99,sin(w*.83+.42)));float a=mix(-.62,1.3,c);p=t+lX(p-t,a);n=lX(n,a);}
  else{float y=.2*sin(w*.9)+.1*sin(w*2.3),x=.12*sin(w*1.3);p=t+lY(lX(p-t,x),y);n=lY(lX(n,x),y);}}
 else if(f>1.5&&f<2.5){vec3 t=vec3(${S(TAI[0])}*dv.w,${S(TAI[1])},${S(TAI[2])});float a=dv.w*(.12*sin(w*3.7+dv.w)+.34*pow(max(0.,sin(w*1.1+dv.w*.8)),6.)),b=.16*sin(w*4.3+dv.w*2.);p=t+lX(lZ(p-t,a),b);n=lX(lZ(n,a),b);}
 else if(f>2.5&&f<3.5)p+=dv.y*vec3(sin(w*3.1+dv.z+p.z*2.2),.85*sin(w*2.7+dv.z*1.3+p.x*1.5),.55*cos(w*2.9+dv.z));
 else if(f>3.5&&f<4.5){p.y+=dv.y*.075*sin(w*6.);p.x+=dv.y*.05*sin(w*4.1);}}
` + s.vertexShader.replace('#include <beginnormal_vertex>', 'vec3 lP=position,objectNormal=normal;cuDong(lP,objectNormal);vLoai=color.a;').replace('#include <begin_vertex>', 'vec3 transformed=lP;').replace('#include <color_vertex>', 'vColor=vec4(color.rgb,1.);')
    toMau(s, vien)
  }; m.customProgramCacheKey = () => 'rongdau2' + vien; return m
}
// thân: position.z là quãng cách sau đầu; đường cong bậc hai qua các điểm sp, khung chỉ xoay theo hướng ngang nên không xoắn
const UON = `uniform vec3 sp[${NS}];uniform float hb,gio,le;attribute vec4 dv;varying float vLoai;\n`
const uon = phang => `float f_=position.z/hb+1.;float k_=floor(f_+.5);int i_=int(clamp(k_,1.,${NS - 2}.));float x_=f_-float(i_);
 vec3 A_=sp[i_-1],B_=sp[i_],C_=sp[i_+1];vec3 P_=A_*.5*(.5-x_)*(.5-x_)+B_*(.75-x_*x_)+C_*.5*(.5+x_)*(.5+x_);vec3 D_=-A_*(.5-x_)-2.*B_*x_+C_*(.5+x_);
 float l_=max(1e-4,length(D_.xz));vec3 t_=vec3(D_.x/l_,0.,D_.z/l_),r_=vec3(t_.z,0.,-t_.x);float m_=D_.y/l_;float w_=gio+le;
 vec3 q_=vec3(position.xy,0.);${phang ? 'q_.y=.045-P_.y;' : `q_.y+=${S(NANG)};
 if(dv.x<.5)q_+=dv.y*vec3(sin(w_*9.+position.y*11.+position.z*7.),.6*sin(w_*11.+position.z*9.),sin(w_*8.+position.z*10.));
 else if(dv.x<1.5){float s_=position.x<0.?-1.:1.;q_.x+=dv.y*(.045*sin(position.z*5.-w_*4.2)+.03*sin(position.z*11.+w_*6.)+s_*.035);q_.y+=dv.y*.018*sin(position.z*9.-w_*5.);q_.z+=dv.y*.05*sin(position.z*3.-w_*3.4);}
 else if(dv.x<2.5){q_.x+=dv.y*sin(position.z*2.6-w_*6.+dv.z);q_.z+=dv.y*.4*sin(position.z*3.1-w_*5.+dv.z);}
 else if(dv.x>3.5){q_.x+=dv.y*sin(w_*3.4+dv.z);q_.y+=dv.y*.7*sin(w_*2.7+dv.z*1.4);}`}
 vec3 W_=vec3(P_.x,P_.y+q_.y,P_.z)+r_*q_.x+t_*q_.z;`
export const vlThan = (map, u, vien) => {
  const m = goc(map); m.onBeforeCompile = s => {
    Object.assign(s.uniforms, u)
    s.vertexShader = UON + s.vertexShader.replace('#include <beginnormal_vertex>', uon(0) + 'vec3 objectNormal=r_*normal.x+vec3(0.,normal.y,0.)+t_*(normal.z-m_*normal.y);vLoai=color.a;').replace('#include <begin_vertex>', 'vec3 transformed=W_;').replace('#include <color_vertex>', 'vColor=vec4(color.rgb,1.);')
    toMau(s, vien)
  }; m.customProgramCacheKey = () => 'rongthan2' + vien; return m
}
export const vlBong = u => { const m = new T.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3 }); m.onBeforeCompile = s => { Object.assign(s.uniforms, u); s.vertexShader = UON.replace('attribute vec4 dv;varying float vLoai;', '') + s.vertexShader.replace('#include <begin_vertex>', uon(1) + 'vec3 transformed=W_;') }; m.customProgramCacheKey = () => 'rongbong2'; return m }
