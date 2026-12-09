'use strict';
const assert=require('node:assert/strict');
const M=require('./assets/mass61.js');
const L=require('./assets/locomotion53.js');
const F=require('./assets/facing57.js');
const init=[20,0],tiles=[[90,0],[160,0],[230,0],[300,0]];
for(const hz of [30,60,90,120]){
 const m=L.start(init,tiles,(x,y)=>[x,y],0,'run');
 let state=M.step(null,0,0,0,false),i=0,forward=0,brake=0;
 while(m.distance<m.rail.total&&i<hz*10){
  L.advance(m,++i*1000/hz,'run');
  state=M.step(state,m.speed,0,i*1000/hz,m.distance<m.rail.total);
  forward=Math.max(forward,state.pitch);brake=Math.min(brake,state.pitch);
 }
 const stop=state.now;
 let displacement=0,weighed=false;
 for(let j=1;j<=hz;j++){
  state=M.step(state,0,0,stop+j*1000/hz,false);
  const x=M.settle(j/hz)*.067*109*.53;
  displacement=Math.max(displacement,x);
  assert.equal(m.speed,0); // inertial response cannot translate feet
  if(j/hz<.22)weighed||=state.settling;
 }
 assert.ok(forward>.08&&forward<.16,JSON.stringify({hz,forward}));
 assert.ok(brake<-.045&&brake>-.105,JSON.stringify({hz,brake}));
 assert.ok(weighed&&!state.settling&&state.pose.activity===0);
 assert.ok(displacement>1.3&&displacement<3.6,JSON.stringify({hz,displacement}));
}
const still=M.step(null,40,Math.PI-.03,0,true),changed=M.step(still,42,-Math.PI+.30,16,true);
assert.ok(M.upper({mass:changed.pose,phase:0,speed:45,bearing:F.view(-Math.PI+.3),flip:-1}).head!==0);
assert.ok(Math.abs(F.wrap(changed.headYaw-changed.heading))<.32);
const arm=k=>M.upper({mass:{pitch:0,turnLag:0,activity:0},phase:k,speed:169,bearing:F.view(.16),flip:1}).shoulders;
assert.ok(arm(1)[0].x<0&&arm(1)[1].x>0&&arm(2)[0].x>0&&arm(2)[1].x<0);
assert.ok(M.amplitude(0)===.25&&M.amplitude(89)<M.amplitude(168));
assert.ok(M.upper({mass:changed.pose,calm:true}).shoulders.every(s=>s.x===0&&s.y===0));
assert.equal(M.settle(.26),0);
console.log('PASS actual acceleration and braking drive opposite pitch, capped follow-through, wrapped head lag, opposite shoulders and reduced motion.');
