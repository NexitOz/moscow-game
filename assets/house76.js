'use strict';
// Scene-only presentation. Canonical stairs, saves, geometry and actors still live in House74.
const HouseMotion76=(()=>{
 const pi=Math.PI, clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
 const ease=x=>{x=clamp(x);return x*x*(3-2*x);};
 const pulse=(p,a,b,c,d)=>ease((p-a)/(b-a))*(1-ease((p-c)/(d-c)));
 const waterFloor='house74-03';
 const stairMs=Object.freeze({leave:290,enter:335}), feedMs=1560;
 const wetCenters=[
  {x:3.93,y:4.91,u:83,v:29,a:.16},
  {x:5.15,y:2.10,u:27,v:12,a:.17},
  {x:2.09,y:3.99,u:23,v:9,a:-.22},
  {x:6.37,y:5.46,u:30,v:11,a:-.31}
 ];
 function mask(p,xy,shrink=1){
  const [u,v]=House74.point(p.x,p.y),d=[xy[0]-u,xy[1]-v];
  const a=d[0]*Math.cos(p.a)+d[1]*Math.sin(p.a),b=-d[0]*Math.sin(p.a)+d[1]*Math.cos(p.a);
  return Math.hypot(a/(p.u*shrink),b/(p.v*shrink))<1;
 }
 function stair(phase,age,up){
  const p=ease(age/stairMs[phase]), wash=phase==='leave'?p:1-p;
  const dim=Math.pow(wash,1.55);
  const sign=up?-1:1;
  return {dim,dy:sign*(phase==='leave'?10:-8)*wash,dx:(up?1:-1)*4*wash,scale:1+(.018*wash)};
 }
 function veil(g,w,h,look){
  if(look.dim<.003)return;
  g.save();
  const grad=g.createRadialGradient(w*.50,h*.51,30,w*.50,h*.51,w*.57);
  grad.addColorStop(0,'rgba(9,12,12,'+(.91*look.dim)+')');
  grad.addColorStop(1,'rgba(7,9,10,'+(.99*look.dim)+')');
  g.fillStyle=grad;g.fillRect(0,0,w,h);g.restore();
 }
 function feed(age){
  const p=clamp(age/feedMs);
  // Listens, lowers its head in two short sniffs, then raises it and looks up.
  const base=pulse(p,.13,.43,.70,.94);
  const sniff=Math.sin(p*9*pi)*.085*pulse(p,.41,.50,.66,.76);
  return {head:clamp(base*.94+sniff-.14*pulse(p,0,.09,.13,.24),-.18,1),
   tail:.19*Math.sin(age*.021)*pulse(p,.54,.67,.91,1),
   reach:pulse(p,0,.25,.30,.48),
   grains:p>=.22&&p<.78?1-ease((p-.57)/.21):0,
   bag:pulse(p,.015,.16,.28,.40)};
 }
 function watch(now,near,alert,walking){
  const clock=(now%5170)/5170;
  return {head:walking?.10*Math.sin(now*.023):alert?-.145+.075*Math.sin(now*.010):near?.38*pulse(clock,.07,.17,.22,.38):0,
   tail:walking?.115*Math.sin(now*.030):(alert?.125:near?.071:.038)*Math.sin(now*.014), pace:walking?.8+.2*Math.sin(now*.024):0};
 }
 function arc(g,x,y,r,a,alpha){
  if(r<.2||alpha<.004)return;
  g.save();g.translate(x,y);g.scale(1,.37);g.rotate(a);
  g.lineWidth=clamp(2.2-r*.036,.6,1.85);
  g.strokeStyle='rgba(6,21,24,'+(alpha*.83)+')';
  g.beginPath();g.ellipse(.5,2,r+1.3,r*.94,0,.12,pi*.94);g.stroke();
  g.strokeStyle='rgba(203,225,230,'+alpha+')';
  g.beginPath();g.ellipse(0,0,r,r*.94,0,pi*1.04,pi*1.86);g.stroke();
  g.strokeStyle='rgba(178,208,215,'+(alpha*.46)+')';
  g.beginPath();g.ellipse(0,0,r,r*.94,0,.36,pi*.86);g.stroke();
  g.restore();
 }
 function rockRing(g,x,y,age,r=34,cap=.43){
  if(age<0||age>940)return;
  const t=age/940;
  arc(g,x,y,2+r*Math.sqrt(t),.1,cap*(1-t)*Math.min(1,t*20));
  if(t>.13)arc(g,x,y,1+r*.75*Math.sqrt(t-.13),-.09,cap*(1-t)*.52);
 }
 function clipWet(g,p){
  const [u,v]=House74.point(p.x,p.y);
  g.beginPath();g.ellipse(u,v,p.u,p.v,p.a,0,2*pi);g.clip();
 }
 function wetAt(x,y){return wetCenters.findIndex(p=>mask(p,[x,y],.86));}
 function water(g,now,marks){
  const main=wetCenters[0],[mx,my]=House74.point(main.x,main.y);
  g.save();clipWet(g,main);
  // Moving reflected bands remain entirely on the back of the painted pool.
  const phase=(now%3140)/3140;
  const u=mx-30+17*Math.sin(phase*2*pi);
  const shine=g.createLinearGradient(u-18,my,u+18,my-5);
  shine.addColorStop(0,'rgba(170,213,225,0)');shine.addColorStop(.51,'rgba(185,221,231,.16)');shine.addColorStop(1,'rgba(170,213,225,0)');
  g.fillStyle=shine;g.fillRect(u-22,my-18,44,37);
  rockRing(g,mx-46,my-7,(now+460)%2260,25,.35);
  for(const p of marks)if(p.pool===0)rockRing(g,p.x,p.y,now-p.at,38,.50);
  g.restore();
  for(let i=1;i<wetCenters.length;i++)if(marks.some(p=>p.pool===i)){
   g.save();clipWet(g,wetCenters[i]);for(const p of marks)if(p.pool===i)rockRing(g,p.x,p.y,now-p.at,28,.46);g.restore();
  }
  const [dx,dy]=House74.point(.82,3.015);
  const cycle=(now+280)%1660;
  if(cycle<360){
   const f=cycle/360, fall=f*f;
   g.save();g.strokeStyle='rgba(190,219,220,'+(.12+.46*f)+')';g.lineWidth=1.05;
   g.beginPath();g.moveTo(dx+2,dy-44+fall*44-Math.min(11,2+f*10));g.lineTo(dx+2,dy-44+fall*44);g.stroke();g.restore();
  }else if(cycle<1230){
   g.save();g.beginPath();g.ellipse(dx+2,dy,13,6,0,0,2*pi);g.clip();
   rockRing(g,dx+2,dy,cycle-360,11,.48);g.restore();
  }
 }
 // Very small local tungsten changes on the two imagined surviving lamps. No full-screen flashing.
 function light(g,z,now,nearby){
  if(z!=='house74-07'&&z!=='house74-10')return;
  const seven=z==='house74-07';
  const [x,y]=House74.point(seven?5.14:2.22,seven?6.01:1.06);
  const gain=.10+.023*Math.sin(now*.009)+.020*Math.sin(now*.021)+(nearby?.024:0);
  const cy=y-(seven?1.63:1.07)*80.87;
  g.save();g.globalCompositeOperation='screen';
  const grad=g.createRadialGradient(x,cy,1,x,cy,38);
  grad.addColorStop(0,'rgba(246,175,97,'+gain+')');grad.addColorStop(.33,'rgba(233,157,72,'+gain*.54+')');
  grad.addColorStop(1,'rgba(233,142,57,0)');g.fillStyle=grad;g.fillRect(x-39,cy-39,78,78);g.restore();
 }
 function food(g,x,y,face,pose){
  if(pose.grains<=0)return;
  g.save();g.translate(x+face*27,y-7);
  for(let i=0;i<8;i++){
   const k=(i*17%11)-5,h=(i*9%7)-3;
   g.globalAlpha=clamp(pose.grains*(1.56-i*.10));
   g.fillStyle='#24201a89';g.beginPath();g.ellipse(k+.71,h+.75,1.72,.84,i*.31,0,pi*2);g.fill();
   g.fillStyle=i%3?'#8b6a45':'#b28b5b';g.beginPath();g.ellipse(k,h,1.42,.77,i*.31,0,pi*2);g.fill();
  }
  g.restore();
 }
 return Object.freeze({waterFloor,stair,stairMs,feed,feedMs,watch,veil,wetAt,water,light,food});
})();
if(typeof module==='object'&&module.exports)module.exports=HouseMotion76;
