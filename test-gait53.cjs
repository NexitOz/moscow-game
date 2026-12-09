'use strict';
const assert=require('node:assert/strict');
const gait=require('./assets/locomotion53.js');
const project=(i,j)=>[570+49*(i-j),310+22*(i+j)];
const steps=[[1,0],[2,0],[3,0],[4,1],[4,2],[4,3],[5,4]];
const rail=gait.path([0,0],steps,project);
assert.deepEqual(gait.sample(rail,0).tile,[0,0]);
assert.deepEqual(gait.sample(rail,rail.total).tile,steps.at(-1));
for(let d=0;d<rail.total;d++){
 const pose=gait.stance(rail,d),next=gait.stance(rail,d+.3);
 assert.ok(pose.feet.some(f=>f.planted),'ground contact absent at '+d);
 for(let i=0;i<2;i++){
  const a=pose.feet[i],b=next.feet[i];
  if(a.planted&&b.planted&&d+.3<rail.total)assert.ok(Math.hypot(a.ground[0]-b.ground[0],a.ground[1]-b.ground[1])<.01);
 }
}
assert.deepEqual(gait.stance(rail,0).feet.map(f=>f.lift),[0,0]);
assert.deepEqual(gait.stance(rail,rail.total).feet.map(f=>f.lift),[0,0]);
const a=gait.start([0,0],steps,project,0,'walk'),b=gait.start([0,0],steps,project,0,'walk');
gait.advance(a,150);gait.advance(b,150);const first=a.distance;
gait.advance(a,150,'run');assert.equal(a.distance,first);
gait.advance(a,800,'run');gait.advance(b,800,'walk');
assert.ok(a.distance>b.distance*1.5&&a.speed>b.speed*1.7);
const tap={zone:'square',at:10,x:90,y:100,key:'1,2'};
assert.equal(gait.changed(tap,{...tap,at:265,x:118,key:'1,3'}),false);
assert.equal(gait.changed(tap,{...tap,at:265,x:113,key:'1,3'}),true);
assert.equal(gait.changed(tap,{...tap,at:415}),false);
assert.equal(gait.changed(tap,{...tap,zone:'station',at:125}),false);
console.log('PASS continuous grounds, support feet and acceleration on straight and turning terrain.');
