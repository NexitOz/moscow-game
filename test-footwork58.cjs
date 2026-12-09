'use strict';
const assert=require('node:assert/strict');
const gait=require('./assets/locomotion53.js'),footwork=require('./assets/footwork58.js');
const same=(a,b,tol=1e-8)=>Math.abs(a-b)<=tol;
const units=(x,y)=>[x,y*gait.plane];
const h=gait.path([0,0],[[320,0]],units);
const v=gait.path([0,0],[[0,-320]],units);
assert.ok(same(h.total,v.total));assert.equal(h.contacts.length,v.contacts.length);
const run=gait.path([0,0],[[320,0]],units,'run');
assert.ok(run.contacts.length<h.contacts.length);
const corner=gait.path([0,0],[[128,0],[128,-108],[35,-108]],units,'run',[1,0]);
assert.ok(gait.cornerFactor(corner,126,1)<gait.cornerFactor(corner,60,1)-.2,'a running hard corner must brake');
assert.ok(gait.cornerFactor(corner,126,1)<gait.cornerFactor(corner,126,0),'run brakes more than walk');
let minimum=1e9,maxLift=0,rolls=0;
for(const rail of [h,v,run,corner]){
 let prior=gait.stance(rail,0,rail.mode),dual=0,single=0,flight=0;
 for(let d=.2;d<rail.total;d+=.2){
  const q=gait.stance(rail,d,rail.mode);
  if(q.flight){assert.equal(rail.mode,'run');assert.ok(d>52&&rail.total-d>38);flight++;}
  else if(q.feet.every(f=>f.planted))dual++;else single++;
  for(let i=0;i<2;i++){
   const f=q.feet[i],prev=prior.feet[i];
   maxLift=Math.max(maxLift,f.lift);if(f.roll)rolls++;
   if(f.planted&&prev.planted){assert.deepEqual(f.ground,prev.ground);assert.deepEqual(f.axis,prev.axis);}
  }
  prior=q;
 }
 assert.ok(dual>10&&single>dual);minimum=Math.min(minimum,dual);
 if(rail===run)assert.ok(flight>0&&flight<single*.26);
}
assert.ok(maxLift>6&&maxLift<10&&rolls>500);
const moving=gait.start([0,0],[[320,0]],units,0,'walk');
gait.advance(moving,586);
const old=moving.rail.contacts.slice(),d=moving.distance;
const p=gait.stance(moving.rail,d,'walk',false,moving.runMix);
gait.advance(moving,586,'run');
assert.ok(same(moving.distance,d));assert.ok(moving.rail.contacts.length<old.length);
assert.deepEqual(gait.stance(moving.rail,d,'run',false,moving.runMix),p);
assert.ok(old.filter(c=>c.takeoff<=d).every((c,i)=>c===moving.rail.contacts[i]),'planned contacts rewritten while a leg was in motion');
const j=footwork.joint(30,26,81,18,-17,{u:.76},.8,false,300);
assert.deepEqual(j.shift(0),[0,0]);assert.deepEqual(j.shift(1),[18,-17]);
assert.ok(Number.isFinite(j.live.fold)&&Math.abs(j.px-.54*18)>0.1);
assert.deepEqual(footwork.support([3,5],[-10,1],(x,y)=>x>=0&&y>=0),[3,5]);
console.log('PASS projected gait distance, different run cadence, braking before a corner, two-foot loading, locked contacts and live retap.');
