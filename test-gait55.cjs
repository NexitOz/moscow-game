'use strict';
const assert=require('node:assert/strict');
const gait=require('./assets/locomotion53.js');
const project=(i,j)=>[570+49*(i-j),310+22*(i+j)];
for(const steps of [[[1,0]],[[1,1],[2,2],[3,2],[3,3],[2,3]],[[1,0],[2,0],[3,0],[4,0],[5,0],[6,0]],[[0,-1],[0,-2],[-1,-3],[-2,-3]]]){
 const rail=gait.path([0,0],steps,project);
 for(const mode of ['walk','run','tired','tactical','crouch']){
  const end=gait.stance(rail,rail.total,mode);
  assert.deepEqual(end.feet.map(f=>f.ground),[end.root,end.root]);
  assert.ok(end.feet.every(f=>f.planted&&f.lift===0));
  let prev=gait.stance(rail,0,mode),maxReach=0,maxLift=0;
  for(let d=.125;d<=rail.total;d+=.125){
   const pose=gait.stance(rail,d,mode);
   assert.ok(pose.feet.some(f=>f.planted),'both soles in air');
   for(let i=0;i<2;i++){
    const a=prev.feet[i],b=pose.feet[i],delta=Math.hypot(a.ground[0]-b.ground[0],a.ground[1]-b.ground[1]);
    if(a.planted&&b.planted)assert.ok(delta<.001,'support foot drift');
    assert.ok(delta<1.6,'foot teleports at change of support');
    maxReach=Math.max(maxReach,Math.hypot(...b.ground.map((n,k)=>n-pose.root[k])));
    maxLift=Math.max(maxLift,b.lift);
   }
   prev=pose;
  }
  assert.ok(maxReach<31,mode+': reach '+maxReach);
  assert.ok(maxLift<=(mode==='run'?10:6),mode+': lift '+maxLift);
  assert.equal(gait.countContacts(rail,rail.total),rail.contacts.length);
 }
}
const straight=[[1,0],[2,0],[3,0],[4,0],[5,0]];
const motion=gait.start([0,0],straight,project,0,'walk');
gait.advance(motion,120);
const before=motion.distance,pose=gait.stance(motion.rail,before,'walk',false,motion.runMix);
gait.advance(motion,120,'run');
assert.equal(motion.distance,before);
assert.deepEqual(gait.stance(motion.rail,before,'run',false,motion.runMix),pose);
gait.advance(motion,170,'run');
assert.ok(motion.runMix>0&&motion.runMix<.5);
console.log('PASS short and turning routes, both feet settle, pixel-stable stance, bounded lift and reach, smooth walk-to-run transition.');
