'use strict';
// All signs and props are anchored in world coordinates. Residents use small independent walking loops.
function paintHub34(renderers,hero,fx,now){
 const zone=S.zone,m=Hub34.m(S),evening=Hub34.late(S);
 const lights={turg34:[[325,484,178,'#ffd18d24'],[1230,386,175,'#e1cc9a20']],market34:[[420,511,164,'#ffb65e29'],[1274,472,120,'#e2cb8d26']],sret34:[[290,560,178,'#c961d932'],[1370,526,160,'#ecae5932']],club34:[[840,549,186,'#953d662c'],[1330,471,150,'#ecac5732']],cistern34:[[555,523,147,'#6cc7ca23']]};
 for(const [u,v,r,ink] of lights[zone])lightPool(u,v,r,ink);
 if(zone==='sret34'||zone==='club34'){
  if(evening){lightPool(488,664,260,'#bf5db945');lightPool(1400,708,272,'#e9b46b3c');}
  else {g.fillStyle='#19233021';g.fillRect(0,0,1800,1000);}
 }
 const signs={
  turg34:[[292,427,'ЖИЛОЙ ЗАЛ','#e0c591'],[991,411,'ТУРГЕНЕВСКАЯ','#dfc19b'],[1540,422,'МЕДПУНКТ','#dfc193']],
  market34:[[314,403,'ВОДА И ХЛЕБ','#e4c384'],[905,394,'ОРУЖЕЙНАЯ','#e0bc81'],[1460,412,'БРОНЯ','#e7c68e']],
  sret34:[[716,423,'СРЕТЕНСКИЙ БУЛЬВАР','#efbb85'],[1430,435,'БАР','#ecc282']],
  club34:[[1220,371,'ТИХИЙ ЧАС','#e9ba8a']],
  cistern34:[[980,414,'УЗЕЛ ВОДОСНАБЖЕНИЯ','#b9cebe']]
 };
 for(const [u,v,label,ink] of signs[zone]){
  g.save();g.font='800 16px system-ui';g.textAlign='center';const w=g.measureText(label).width+24;
  g.fillStyle='#1d211df0';g.fillRect(u-w/2,v-20,w,29);g.strokeStyle=ink+'8c';g.strokeRect(u-w/2,v-20,w,29);
  g.fillStyle=ink;g.fillText(label,u,v);g.restore();
 }
 for(const [i,j,k,h] of Hub34.fixtures(S)){
  const [u,v]=iso(i,j);renderers.push({y:v,draw:()=>sprite(k,u,v,h)});
 }
 for(const [idx,p] of Hub34.points(S).entries()){
  if(sleepAt47(p.a)){const [x,y]=iso(p.x,p.y);renderers.push({y,draw:()=>drawSleepingPlace47(p,x,y)});continue;}
  if(!p.sprite)continue;
  const phase=now/(1850+(idx%4)*430)+idx*2;
  const moving=ambientOn&&p.pace&&p.a!==inTalk&&Math.abs(S.x-p.x)+Math.abs(S.y-p.y)>2;
  const drift=moving?.39*Math.sin(phase):0;
  const [u,v]=iso(p.x+drift,p.y-(idx%3===0?drift*.25:0));
  const anim=moving?Math.sin(now/90+idx):0, h=90+(idx*3)%13, found=p.a===inTalk;
  const breath=ambientOn?Math.sin(now/570+idx)*.008:0;
  renderers.push({y:v,draw:()=>{
   sprite(p.sprite,u,v,h,()=>person(u,v,p.tint||'#8a7b65',false),found?hero[0]<u:idx%3===1,.94,{angle:.017*anim,ys:1+breath+.012*anim});
   if(p.tint){
    g.save();g.globalCompositeOperation='screen';Visuals.soft(g,u,v-h*.52,18,23,p.tint+'35');g.restore();
   }
  }});
 }
}
