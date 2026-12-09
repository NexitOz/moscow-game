'use strict';
const assert=require('node:assert/strict');
const L=require('./assets/locomotion53.js'),K=require('./assets/leg-rig62.js'),F=require('./assets/facing57.js');
const M=require('./assets/motion59.js'),U=require('./assets/gait66.js');
const lower=argv=>JSON.stringify(argv);
let states=0,maxWalk=0,minRun=1,maxRun=0;
for(const speed of [89,169]) for(let i=0;i<8;i++){
 const yaw=.66+i*Math.PI/4,b=F.view(yaw),heading={a:yaw,wanted:yaw};
 const mode=speed>100?'run':'walk';
 const rail=L.path([0,0],[[510,0]],x=>[x*Math.cos(yaw),x*Math.sin(yaw)*L.plane],mode);
 for(let d=91;d<410;d+=3){
  const pose={...L.stance(rail,d,mode,false,+(speed>100)),speed},[x,y]=L.sample(rail,d).xy;
  const landed=K.solve({x,y,h:109,pose,heading}),snap=lower(landed);
  const old=M.pose({speed,phase:pose.phase,active:pose.active,bearing:b});
  old.mass={pitch:.076,head:.02,depth:.03,shoulders:[{x:1,y:0},{x:-1,y:0}]};
  const fixed=U.upper(old,landed,pose,b,heading,null);
  assert.equal(fixed.width,1);assert.equal(fixed.mass.depth,0);
  assert.equal(fixed.arms[0].angle,-fixed.arms[1].angle);
  assert.ok(fixed.arms.every(f=>f.depthY===0&&Math.abs(f.angle)<.44));
  assert.equal(lower(landed),snap,'upper visual pass must not move legs, contacts or collider');
  if(speed<100)maxWalk=Math.max(maxWalk,fixed.forward);
  else {maxRun=Math.max(maxRun,fixed.forward);minRun=Math.min(minRun,fixed.forward);}
  states++;
 }
}
assert.ok(minRun>maxWalk*2&&maxRun>minRun*1.5);
assert.ok(U.pass(-.29,.95,1)<.25,'turn must relax sleeves around view handover');
assert.equal(U.turnAmount({a:.7,wanted:.7}),0);assert.equal(U.turnAmount({a:.7,wanted:3.3}),1);
for(let s=-1;s<.99;s+=.02)assert.ok(U.turnTexture(s)>=U.turnTexture(s+.02));
console.log('PASS undistorted upper shape, opposite arm swing, distinct running posture and unchanged lower solve', {states,maxWalk,minRun,maxRun});
