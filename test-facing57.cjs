'use strict';
const assert=require('node:assert/strict');
const F=require('./assets/facing57.js'),L=require('./assets/locomotion53.js');
const near=(a,b,e=1e-8)=>Math.abs(a-b)<e;
let head=null;const sectors=[];
for(let i=0;i<8;i++){
 const a=i/4*Math.PI,axis=F.axis(a),norm=F.angle(axis),v=F.view(norm);
 assert.ok(near(F.wrap(norm-a),0));assert.equal(v.sector,i);sectors.push(v.sector);
 assert.equal(v.rear,i>=5);
 const d=[7,-3],w=F.local(...d,1,norm);
 const back=F.local(...w,1,2*F.ref-norm);
 assert.ok(near(back[0],d[0])&&near(back[1],d[1]),'ground plane projection is reversible');
}
assert.equal(new Set(sectors).size,8);
const rail=L.path([0,0],[[154,0],[154,-114],[47,-114]],(x,y)=>[x,y]);
const bearings=new Set(),contacts=[null,null];
let time=0,totalAngle=0,steps=0;
for(let d=0;d<=rail.total;d+=1.2){
 time+=16;const stance=L.stance(rail,d,'walk');
 const next=F.turn(head,F.angle(stance.dir),time,stance.run);
 if(head){
  const turn=Math.abs(F.wrap(next.a-head.a));
  totalAngle+=turn;assert.ok(turn<=.206,'rotation jumps at a corner');
 }
 head=next;bearings.add(F.view(head.a).sector);
 stance.feet.forEach((f,i)=>{
  if(f.planted&&contacts[i]?.planted&&contacts[i].ground[0]===f.ground[0]&&contacts[i].ground[1]===f.ground[1]){
   assert.deepEqual(f.axis,contacts[i].axis,'planted sole must keep its own bearing as torso turns');
   steps++;
  }
  contacts[i]=f;
 });
}
assert.ok(bearings.has(0)&&bearings.has(6)&&bearings.has(4)&&bearings.size>4);
assert.ok(totalAngle>2.9&&steps>75);
const slow=F.turn({a:.03,now:0,side:1},Math.PI,17,1,true);
assert.ok(near(slow.a,Math.PI),'reduced motion should skip decorative turn easing');
assert.deepEqual(F.idle(5,7,-Math.PI/2).feet.map(f=>f.ground),[[5,7],[5,7]]);
console.log('PASS eight projected bearings; shortest-turn smoothing, planted-foot axis through two corners, discrete reduced-motion turn.');
