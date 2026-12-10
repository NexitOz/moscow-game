'use strict';
const assert=require('node:assert/strict');
global.House74=require('./assets/house74.js');
const m=require('./assets/house76.js'), d=require('./assets/hound76-art.js');
function close(x,y){assert.ok(Math.abs(x-y)<1e-8);}
for(const up of [false,true]){
 const leave=m.stair('leave',0,up),dark=m.stair('leave',m.stairMs.leave,up);
 const enter=m.stair('enter',0,up),settled=m.stair('enter',m.stairMs.enter,up);
 close(leave.dim,0);close(dark.dim,1);close(enter.dim,1);close(settled.dim,0);
 assert.equal(Math.sign(dark.dy),up?-1:1);
 assert.equal(Math.sign(enter.dy),up?1:-1);
}
assert.equal(m.wetAt(...House74.point(3.93,4.91)),0);
assert.equal(m.wetAt(...House74.point(5.15,2.1)),1);
assert.equal(m.wetAt(...House74.point(0,0)),-1);
const reach=m.feed(m.feedMs*.28),eat=m.feed(m.feedMs*.57),done=m.feed(m.feedMs);
assert.ok(reach.reach>.9&&eat.head>.75&&eat.grains>.5);
assert.ok(done.head===0&&done.reach===0&&done.grains===0);
const pins=[[.218,.957],[.422,.892],[.584,.656],[.765,.713]];
for(let t=-2;t<=2;t++)for(let n=-2;n<=10;n++){
 for(const [x,y] of pins){
  const [u,v]=d.warp(x,y,n/10,t/9);close(u,x);close(v,y);
 }
 // No cell flips over as the dog lowers the head.
 for(let y=.04;y<=.96;y+=.04)for(let x=.04;x<=.96;x+=.04){
  const a=d.warp(x,y,n/10,t/9),b=d.warp(x+.008,y,n/10,t/9),c=d.warp(x,y+.008,n/10,t/9);
  assert.ok((b[0]-a[0])*(c[1]-a[1])-(c[0]-a[0])*(b[1]-a[1])>1e-6);
 }
}
console.log('PASS House76 animation timing, puddle projection, anchored paws and non-folding texture mesh');
