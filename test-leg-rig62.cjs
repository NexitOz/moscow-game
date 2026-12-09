'use strict';
const assert=require('node:assert/strict');
const L=require('./assets/locomotion53.js'),K=require('./assets/leg-rig62.js'),F=require('./assets/facing57.js');
const project=(x,y)=>[x,y*L.plane];
const l=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
const modeList=['walk','run','tired','tactical','crouch'];
const eps=1e-6,dilate=1.56;
let plants=0,bones=0,flight=0;
function audit(model,prior){
 assert.ok(model, 'Unreachable rig should never fall back to stretching');
 for(const f of model.feet){
  assert.ok(Math.abs(l(f.hip,f.knee)-model.thigh)<eps&&Math.abs(l(f.knee,f.ankle)-model.shin)<eps, 'no bone stretching');
  assert.ok(l(K.project(f.sole),f.visible.sole)<eps,'sole paint pivot differs from solved sole');
  if(f.plant)assert.deepEqual(f.sole,f.planar);
  const old=prior?.feet[f.i];
  if(f.plant&&old?.plant&&f.window===old.window){
   assert.ok(l(f.planar,old.planar)*dilate<eps,'a planted world contact drifted');
   plants++;
  }
  bones+=2;
 }
 return model;
}
for(let i=0;i<8;i++){
 const a=i*Math.PI/4,c=Math.cos(a),s=Math.sin(a),at=(d,t=0)=>[d*c-t*s,d*s+t*c];
 for(const r of [[at(59),at(118),at(177),at(236),at(295)], [at(72),at(142),at(142,74),at(142,146)],
                  [at(81),at(162),at(94),at(25)] ,[at(13)], [at(64),at(95,55),at(180,45)]]){
  for(const mode of modeList)for(const hz of [30,60]){
   const m=L.start([0,0],r,project,0,mode,F.axis(a));
   let model=null,heading={a,side:Math.sign(c)||1,now:0},elapsed=0,speed=0,prevDistance=0,prevPhase=-1,h=109;
   for(let f=1;f<hz*15&&m.distance<m.rail.total;f++){
    elapsed=f*1000/hz;
    const loc=L.advance(m,elapsed,mode), pose=L.stance(m.rail,m.distance,mode,false,m.runMix);
    heading=F.turn(heading,F.angle(pose.dir),elapsed,pose.run,false);
    assert.ok(pose.distance>=prevDistance&&pose.phase>=prevPhase);
    if(pose.flight){flight++; assert.ok(mode==='run'&&m.distance>52&&m.rail.total-m.distance>38);}
    pose.speed=m.speed;prevDistance=pose.distance;prevPhase=pose.phase;
    model=audit(K.solve({x:loc.xy[0],y:loc.xy[1],h,pose,heading}),model);
    speed=Math.max(speed,m.speed);
   }
   assert.equal(m.speed,0);assert.equal(m.distance,m.rail.total);
   assert.ok(model?.feet.every(f=>f.plant),'final pair must both be planted');
  }
 }
}
const long=L.path([0,0],[[400,0]],project,'run'),short=L.path([0,0],[[400,0]],project,'walk');
assert.ok(long.contacts.length<short.contacts.length);
const overlap=r=>r.contacts[1].takeoff-r.contacts[0].land;
assert.ok(overlap(long)<overlap(short)&&flight>0);
for(const [d,goal] of [[61,[60,100]],[105,[0,0]],[212,[212,-142]]]){
 const ax=F.axis(0),trail=L.path([0,0],[[384,0]],project,'run',ax);
 const old=L.stance(trail,d,'run');
 const first=old.feet.findIndex(f=>!f.planted);
 const seed={feet:old.feet,active:old.active,run:old.run,distance:old.distance,phase:old.phase,first:first>=0?first:0};
 const rail=L.path([d,0],[goal],project,'walk',ax,seed);
 const next=L.stance(rail,0,'walk');
 const m0=audit(K.solve({x:d,y:0,h:109,pose:{...old,speed:162},heading:{a:0}}));
 let m1=audit(K.solve({x:d,y:0,h:109,pose:{...next,speed:0},heading:{a:0}}));
 assert.equal(next.distance,old.distance);
 for(const f of m0.feet)if(f.plant)assert.deepEqual(f.planar,m1.feet[f.i].planar,'retarget re-seeded a locked foot');
 for(let s=.5;s<=rail.total;s+=.5){
  const n=L.stance(rail,s,'walk'),p=L.sample(rail,s),a=F.angle(n.dir);
  m1=audit(K.solve({x:p.xy[0],y:p.xy[1],h:109,pose:{...n,speed:89},heading:{a}}),m1);
 }
}
console.log(JSON.stringify({plants,bones,flight}), 'PASS fixed IK in eight bearings, turn, reversal, short goal, start, stop, 30/60 Hz and retap continuity');
