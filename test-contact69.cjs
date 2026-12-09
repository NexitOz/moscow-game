'use strict';
const a=require('node:assert/strict');
const L=require('./assets/locomotion53.js');
const R=require('./assets/leg-rig62.js');
const h=109,len=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i])),tol=1e-8;
const projections=[
 {name:'side',xy:(p,q)=>[p*80,q*80*.56]},
 {name:'rear',xy:(p,q)=>[q*40,-p*80*.56]},
 {name:'diagonal',xy:(p,q)=>[(p-q)*67,(p+q)*25]},
 {name:'alternate',xy:(p,q)=>[(p+q)*57,(-p+q)*42]}
];
let planted=0,held=0,strict=0,bones=0,starts=0,stops=0,air=0,minHeight=0,ankleJoin=0;
const aggregate={};
for(const {name,xy} of projections)for(const mode of ['walk','run']){
 const run=+(mode==='run'),speed=L.speeds[mode];
 const rail=L.path([0,0],Array.from({length:6},(_,i)=>[i+1,0]),xy,mode);
 const window=new Map(),modeCounts=aggregate[mode]??={heel:0,flat:0,toe:0,heelAngle:0,toeAngle:0,afterSequence:0};
 let prev;
 const at=d=>{
  const raw=L.stance(rail,d,mode,false,run);
  const a=Math.atan2(raw.dir[1]/.56,raw.dir[0]);
  const pose={...raw,speed:Math.min(speed,Math.sqrt(Math.max(0,rail.total-d)*810),d*13)};
  const args={x:pose.root[0],y:pose.root[1],h,pose,heading:{a,wanted:a},measured:true};
  return [R.solve({...args,footfall69:true}),R.solve(args),pose];
 };
 for(let d=0;d<=rail.total+1e-8;d+=.25){
  const [pose,old,raw]=at(d);
  a.ok(pose&&old);
  for(const [i,f] of pose.feet.entries()){
   const q=f.roll,v=old.feet[i],z=prev?.feet[i],contact=raw.feet[i].floor69;
   a.ok(q&&q.heel.every(Number.isFinite)&&q.tip.every(Number.isFinite));
   a.equal(f.plant,v.plant);
   a.ok(Math.abs(len(q.heel,q.tip)-q.length)<tol,'rigid tread');
   a.ok(Math.abs(len(f.knee,f.ankle)-h*.207)<tol&&Math.abs(len(f.hip,f.knee)-h*.214)<tol,'rigid leg');
   minHeight=Math.min(minHeight,q.heel[2],q.tip[2]);bones++;
   if(f.plant){
    planted++;a.equal(len(f.planar,v.planar),0);a.equal(len(f.sole,v.sole),0);
    a.ok(Math.abs(q.contact[2])<tol);
    if(contact.landed&&d>75&&d<rail.total-45){
     modeCounts[q.kind]++;const key=i+':'+f.window;
     const order=window.get(key)??[];if(order.at(-1)!==q.kind)order.push(q.kind);
     window.set(key,order);
     modeCounts.heelAngle=Math.min(modeCounts.heelAngle,q.pitch);modeCounts.toeAngle=Math.max(modeCounts.toeAngle,q.pitch);
    }
    if(z?.plant&&f.window===z.window){
     held++;
     a.equal(len(f.planar,z.planar),0);
     if(q.kind===z.roll.kind&&q.pitch*z.roll.pitch>0){
      strict++;a.ok(len(q.contact,z.roll.contact)<tol,name+': fixed heel/toe pivot');
     }
    }
   }else{
    air++;a.ok(q.heel[2]>=-tol&&q.tip[2]>=-tol,'air boot crossed the floor');
   }
   if(z&&z.plant!==f.plant&&d>72&&d<rail.total-60){
    ankleJoin=Math.max(ankleJoin,len(f.ankle,z.ankle));
   }
  }
  prev=pose;
 }
 for(const seq of window.values())if(seq.join(',').includes('heel,flat,toe'))modeCounts.afterSequence++;
 for(const d of [0,rail.total]){
  const [p]=at(d);
  for(const f of p.feet){a.ok(Math.abs(f.roll.pitch)<tol);}
  d?stops++:starts++;
 }
 // Preserve the anchored material point on each side of zero roll.
 for(const sign of [-1,1]) {
  const x=R.boot69([49,-21,0],-1.6,h,h*.075,sign*.15),y=R.boot69([49,-21,0],-1.6,h,h*.075,sign*.19);
  a.ok(len(x.contact,y.contact)<tol);
 }
}
a.ok(strict>1000&&held>3000&&planted>4000&&air>2000&&bones>10000);
a.ok(minHeight>=-tol&&ankleJoin<3.1,JSON.stringify({minHeight,ankleJoin}));
a.ok(aggregate.walk.afterSequence>=14&&aggregate.run.afterSequence>=14);
a.ok(aggregate.walk.heelAngle<aggregate.run.heelAngle*2&&aggregate.run.toeAngle>aggregate.walk.toeAngle);
console.log({planted,held,strict,bones,starts,stops,air,minHeight,ankleJoin,aggregate});
console.log('PASS heel settles to flat and pushes off at toe, with exact stationary bearing points');
