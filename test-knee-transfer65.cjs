'use strict';
const assert=require('node:assert/strict');
const path=require('node:path');
const L=require('./assets/locomotion53.js'),K=require('./assets/leg-rig62.js');
const old=process.env.KNEE_BASELINE?require(path.resolve(process.env.KNEE_BASELINE)):null;
const gap=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i])), h=109;
const EPS=.001;
let edges=0,flight=0,contacts=0,maxKnee=0,maxHip=0,oldKnee=0,oldHip=0;
for(const mode of ['walk','run'])for(let i=0;i<8;i++){
 const a=.66+Math.PI/4*i,to=x=>[Math.cos(a)*x,Math.sin(a)*x*L.plane];
 const r=L.path([0,0],[[510,0]],to,mode);
 const pose=d=>({...L.stance(r,d,mode,false,+(mode==='run')),speed:L.speeds[mode]});
 const solve=(d,rig=K)=>{
  const [x,y]=L.sample(r,d).xy;
  const got=rig.solve({x,y,h,pose:pose(d),heading:{a}});
  assert.ok(got,'all poses have two reachable knees');
  return got;
 };
 const outer=r.contacts.flatMap(f=>[f.land,f.takeoff]).filter(d=>d>90&&d<450);
 for(const d of outer){
  const before=solve(d-EPS),after=solve(d+EPS);
  if(before.feet.every((f,j)=>f.plant===after.feet[j].plant))continue;
  const knee=(b,c)=>Math.max(...b.feet.map((p,f)=>gap(p.knee,c.feet[f].knee)));
  const hip=gap(before.center,after.center),delta=knee(before,after);
  maxHip=Math.max(maxHip,hip);maxKnee=Math.max(maxKnee,delta);
  if(old){
   const b=solve(d-EPS,old),c=solve(d+EPS,old);
   oldHip=Math.max(oldHip,gap(b.center,c.center));oldKnee=Math.max(oldKnee,knee(b,c));
   for(const [now,past] of [[before,b],[after,c]])for(const [j,f] of now.feet.entries()){
    assert.equal(f.plant,past.feet[j].plant);
    assert.deepEqual(f.planar,past.feet[j].planar,'floor path unchanged');
    if(f.plant){assert.deepEqual(f.sole,past.feet[j].sole,'exact same planted sole');contacts++;}
   }
  }
  for(const sample of [before,after])for(const f of sample.feet){
    assert.ok(Math.abs(gap(f.hip,f.knee)-h*.214)<1e-6,'unchanged thigh');
    assert.ok(Math.abs(gap(f.knee,f.ankle)-h*.207)<1e-6,'unchanged shin');
    if(f.plant)assert.deepEqual(f.sole,f.planar,'planted boot exactly on floor');
  }
  edges++;
  if(before.feet.every(f=>!f.plant)||after.feet.every(f=>!f.plant))flight++;
  assert.ok(hip<.02&&delta<.02,JSON.stringify({d,mode,yaw:a,hip,delta}));
 }
}
assert.ok(edges>=140&&flight>=50);
if(old)assert.ok(contacts>100&&oldKnee>1&&oldHip>1,'the old snapshot reproduces the defect');
console.log('PASS continuous weight transfer across exact takeoff/landing boundaries in eight bearings',
 JSON.stringify({edges,flight,maxKnee,maxHip,...(old?{oldKnee,oldHip,contacts}:{})}));
