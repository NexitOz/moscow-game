'use strict';
const assert=require('node:assert/strict');
const path=require('node:path');
const L=require(path.resolve(process.env.ASSET_ROOT||'assets','locomotion53.js'));
const cases={
 short:[[43,100]],straight:[[80,100],[150,100],[220,100],[290,100]],
 corner:[[80,100],[150,100],[150,135],[150,180],[220,180]],
 switchback:[[65,100],[65,135],[30,135],[30,170],[64,170]],
 diagonal:[[60,65],[110,32],[130,20]]
};
function trial(steps,fps,mode,pause=0){
 const m=L.start([30,100],steps,(x,y)=>[x,y],0,mode);
 assert.equal(m.speed,0);
 let frames=0,now=0,gapStep=0,lastContacts=0;
 while(m.distance<m.rail.total&&frames<fps*20){
  const before=m.distance;
  now+=1000/fps;
  if(++frames===5)now+=pause;
  const sm=L.advance(m,now,mode);
  if(pause&&frames===5)gapStep=m.distance-before;
  const [x,y]=sm.xy;
  assert.ok(m.rail.points.some(([ax,ay],i)=>{
   const end=m.rail.points[i+1];if(!end)return false;
   const dx=end[0]-ax,dy=end[1]-ay,t=((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy);
   return t>=-1e-6&&t<=1+1e-6&&Math.hypot(ax+t*dx-x,ay+t*dy-y)<1e-5;
  }),'travel must stay on the collision-tested tile chain');
  const contacts=L.countContacts(m.rail,m.distance);
  assert.ok(contacts>=lastContacts&&m.distance>=before);
  lastContacts=contacts;
  assert.ok(m.speed*m.speed<=2*405*(m.rail.total-m.distance)+1e-6,'must be able to stop before the goal');
 }
 assert.equal(m.distance,m.rail.total);
 assert.equal(m.speed,0);
 for(let i=1;i<30;i++){
  const sm=L.advance(m,now+i*50,mode);
  assert.deepEqual(sm.xy,steps.at(-1));
  assert.equal(m.speed,0);
 }
 return {ms:frames*1000/fps,gapStep};
}
for(const steps of Object.values(cases))for(const mode of ['walk','run','tired']){
 const base=trial(steps,60,mode).ms;
 for(const fps of [30,90,120])assert.ok(Math.abs(trial(steps,fps,mode).ms-base)<60);
}
assert.ok(trial(cases.straight,60,'run',1600).gapStep<=L.speeds.run*.05+1e-7);
const m=L.start([30,100],cases.straight,(x,y)=>[x,y],0,'walk');
for(let frame=1;frame<=60;frame++){
 const d=m.distance;
 L.advance(m,frame*1000/60,frame<15?'walk':frame<44?'run':'walk');
 assert.ok(m.distance>=d);
}
assert.ok(m.runMix<.20);
console.log('PASS 60 route/rate cases, walk/run transition, bounded background gap, no off-route movement or creep after arrival.');
