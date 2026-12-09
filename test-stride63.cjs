'use strict';
const assert=require('node:assert/strict');
const L=require('./assets/locomotion53.js'),K=require('./assets/leg-rig62.js');
const E=require('./assets/stride63.js'),M=require('./assets/motion59.js');
const line=(x,y)=>[x,y*L.plane],looks={u:1,v:0,side:1};
let plants=0;
for(const fps of [30,60]){
 const a=L.start([0,0],[[84,0],[168,0],[252,0],[336,0],[420,0],[504,0]],line,0,'walk',[1,0]);
 let times=0,air=0,left=0,right=0,maxElbow=0,prev=null,flight=0,floor=true,cloth=null,impact=false,push=false,lag=false;
 while(a.distance<a.rail.total&&times<500){
  const at=++times*1000/fps;
  const mode=a.distance>92?'run':'walk';
  const position=L.advance(a,at,mode),pose=L.stance(a.rail,a.distance,mode,false,a.runMix);
  pose.speed=a.speed;const m=K.solve({x:position.xy[0],y:position.xy[1],h:109,pose,heading:{a:0,side:1}});
  assert.ok(m);
  const old=M.pose({speed:a.speed,phase:pose.phase,active:pose.active,bearing:looks}),anim=E.upper(old,m,pose,looks,1,null);
  cloth=E.cloth(cloth,{now:at,lead:m.lead,speed:a.speed,run:m.events.power,bearing:looks});
  if(m.speed>146){
   if(m.events.flight&&m.feet.every(f=>!f.plant)){air++;if(floor)flight++;floor=false;}else floor=true;
   if(m.lead>.35&&anim.arms[0].angle>anim.arms[1].angle)left++;
   if(m.lead<-.35&&anim.arms[0].angle<anim.arms[1].angle)right++;
   if(m.events.push>.5)push=true;
   if(m.events.load>.5)impact=true;
   lag||=Math.abs(cloth.x-cloth.goalX)>.01;
   maxElbow=Math.max(maxElbow,...anim.arms.map(a=>a.bend));
  }
  for(const [i,f] of m.feet.entries()){
   const p=prev?.feet[i];
   if(p?.plant&&f.plant&&p.window===f.window){assert.deepEqual(p.sole,f.sole);plants++;}
   assert.ok(f.hip.every(Number.isFinite)&&f.knee.every(Number.isFinite)&&f.ankle.every(Number.isFinite));
  }
  prev=m;
 }
 assert.equal(a.speed,0);assert.ok(a.rail.total===a.distance&&prev.feet.every(f=>f.plant));
 assert.ok(air>=3&&flight>=2&&left>=7&&right>=7&&maxElbow>.9&&impact&&push&&lag,
  JSON.stringify({fps,air,flight,left,right,maxElbow,impact,push,lag}));
}
assert.ok(plants>100);
console.log('PASS 30 and 60 Hz: planted toe pivot, clear running compression/push/flight, bent elbows, opposite arms and delayed cloth.');
