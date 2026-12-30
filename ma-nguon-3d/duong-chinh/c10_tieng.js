import{taoBan}from'./nhac.js'
import{BO,layKenh}from'./tieng_chung.js'
import{khucO}from'./am.js'
// Nhạc nền quán: khúc “quan” trong nhac.js; tiếng rít nước, hút trân châu, tách hạt
export const taoNhac=(k,kt0)=>{const kt=kt0.voi?kt0.voi(2):kt0;let ban=null,g=null,nghi=0
return{buoc(dt,to){const l=k.loa();if(!l||to<=.02||!khucO('quan')){if(ban&&l){ban.tat(l.ac.currentTime);ban=null}return}if((nghi-=dt)>0)return;nghi=.2;const t=l.ac.currentTime;if(!ban||ban.het){g=l.ac.createGain();g.gain.value=0;g.connect(layKenh(l.ac,l.ra).nhac);ban=taoBan(l.ac,g,khucO('quan'),BO(l.ac),t+.2)}g.gain.setTargetAtTime(Math.min(1,to),t,.3);ban.buoc(t)},
 hut(){kt.xi(620,2.5,.9,.06,0,1100);kt.keng(260,.02,.12,.75);kt.keng(330,.02,.1,.86)},tach(){kt.xi(4200,1.2,.05,.12);kt.xi(2600,1,.05,.07,.09)},rit(l){for(let i=0;i<l*17;i++)kt.keng(150+Math.random()*240,.045,.07,i/17+Math.random()*.03,'triangle');kt.xi(520,1.2,l,.07,0,900)},ho(n=3){for(let i=0;i<n;i++){kt.giong(190,.16,.12,i*.42,700,1100,110);kt.xi(1500,.6,.16,.14,i*.42,700)}},rot(){kt.xi(1400,3,1.1,.05,0,2500)},bam(){kt.xi(3200,1.4,.05,.12);kt.xi(2200,1.4,.07,.1,.09)}}}
