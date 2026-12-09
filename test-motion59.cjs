'use strict';
const assert=require('node:assert/strict');
const M=require('./assets/motion59.js');
const range=series=>Math.max(...series)-Math.min(...series);
const axis={u:.83,v:.56,rear:false};
const weights=s=>M.weights(s);
for(let s=0;s<210;s++){
 const w=weights(s);
 assert.ok(Math.abs(w.idle+w.walk+w.run-1)<1e-10);
 assert.ok(w.idle>=0&&w.run>=0&&w.walk>=0);
}
assert.deepEqual(weights(0),{idle:1,walk:0,run:0,activity:0});
assert.ok(weights(89).walk>.90&&weights(89).run<.05);
assert.ok(weights(119).run>.40&&weights(119).walk>.45);
assert.ok(weights(165).run>.95);
const contact=M.pose({speed:89,phase:1,bearing:axis});
assert.ok(contact.arms[0].angle>0&&contact.arms[1].angle<0,'first heel needs the matching arm back');
assert.ok(contact.arms[0].depthY<0&&contact.arms[1].depthY>0,'project diagonal shoulder motion opposite to the foot');
const W=[],R=[],CL=[],HE=[],left=[],right=[];
for(let p=0;p<2;p+=.031){
 const a=M.pose({speed:89,phase:p,bearing:axis}),b=M.pose({speed:169,phase:p,bearing:axis});
 W.push(a.arms[0].angle);R.push(b.arms[0].angle);CL.push(b.chest);HE.push(b.head);
 assert.ok(Math.abs(a.arms[0].angle-a.arms[1].angle)<.45);
 assert.ok(Math.abs(b.arms[0].angle-b.arms[1].angle)<.80);
 left.push(b.arms[0].angle);right.push(b.arms[1].angle);
 const rifle=M.pose({speed:169,phase:p,hand:'carbine',bearing:axis});
 const settled=M.pose({speed:145,phase:p,active:0,bearing:axis});
 assert.ok(Math.abs(rifle.arms[0].angle)<=Math.abs(b.arms[0].angle)*.40+1e-7);
 assert.equal(settled.weight.idle,1);
}
assert.ok(range(W)>.28&&range(R)>range(W)*1.8);
assert.ok(range(CL)>.06&&range(HE)>.04);
const opposite=left.reduce((s,v,i)=>s+v*right[i],0);
assert.ok(opposite<-1.9,'shoulders are moving together, not counter-swinging');
assert.ok(M.pose({speed:169,bearing:axis}).forward>M.pose({speed:89,bearing:axis}).forward*2.7);
for(let s=22;s<175;s++){
 const a=M.pose({speed:s,phase:.81,bearing:axis}),b=M.pose({speed:s+1,phase:.81,bearing:axis});
 assert.ok(Math.abs(a.arms[0].angle-b.arms[0].angle)<.012);
 const c=M.pose({speed:s,phase:2-.0001,bearing:axis}),d=M.pose({speed:s,phase:2+.0001,bearing:axis});
 assert.ok(Math.abs(c.arms[0].angle-d.arms[0].angle)<.0006);
}
console.log('PASS original phase-consistent poses, measured speed blend, independent head and shoulders, carried item limits and smooth rest.');
