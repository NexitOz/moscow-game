'use strict';
const assert=require('node:assert/strict'), V=require('./assets/survival47');
const seed=(s={})=>({minute:372,hp:22,hunger:3,thirst:3,...s});
const jump=(s,n,opt)=>{s.minute+=n;return V.sync(s,opt);};
let s=seed();assert.equal(V.sync(s).elapsed,0);assert.equal(s.hp,22);
jump(s,120,{terrain:'urban'});assert.equal(s.thirst,3);jump(s,5);assert.equal(s.thirst,4);
jump(s,55);assert.equal(s.hunger,4);
const field=seed(),shelter=seed();for(const q of [field,shelter])V.sync(q);
jump(field,120,{terrain:'field'});jump(shelter,120,{terrain:'metro'});
assert.equal(field.thirst,4);assert.equal(shelter.thirst,3);
s=seed({hunger:9,thirst:9,hp:4});assert.equal(V.sync(s).warnings.length,2);
assert.equal(s.hp,4);assert.equal(V.status(s).canRun,false);assert.equal(V.status(s).apPenalty,3);
assert.equal(V.sync(s).warnings.length,0);assert.equal(jump(s,100000).elapsed,1440);assert.equal(s.hp,4);
s=seed({hunger:9,thirst:9,hp:11});V.sync(s);jump(s,480);assert.equal(s.hp,10);
s.hunger=3;s.thirst=3;V.sync(s);assert.equal(V.status(s).canRun,true);
const a=seed({hunger:8,thirst:7}),b=seed({hunger:8,thirst:7});
V.sync(a);V.sync(b);jump(a,572);for(let i=0;i<572;i++)jump(b,1);
assert.deepEqual([a.hunger,a.thirst,a.hp],[b.hunger,b.thirst,b.hp]);
const old=JSON.parse(JSON.stringify(seed({minute:500,hunger:6,thirst:1,survival47:{
 last:500,food:.72,water:.9,strain:0,fatigue:12,stumble:true,level:4,localSteps:3
}})));
assert.deepEqual(V.status(old),V.status({...old,survival47:undefined}),'old fatigue has no effect even before the next tick');
assert.equal(V.sync(old).warnings.length,0);
assert.deepEqual(old.survival47,{last:500,food:.72,water:.9,strain:0,level:0,localSteps:3});
jump(old,51);assert.equal(old.hunger,7);assert.equal(old.thirst,2);
assert.equal(V.status(old).canRun,false);
assert.equal(V.status(old).apPenalty,1);
const oldBoth=seed({hunger:9,thirst:7,survival47:{last:372,fatigue:11,stumble:true,level:7}});
assert.deepEqual(V.sync(oldBoth).warnings,[],'already-shown need warnings stay acknowledged');
assert.equal(V.status(oldBoth).apPenalty,3);
assert.equal(V.status(seed({hunger:9,thirst:0})).apPenalty,2);
assert.equal(V.status(seed({hunger:0,thirst:9})).apPenalty,2);
s=seed({minute:22*60,hp:20});V.sync(s);
for(const act of ['wait30','wait60','wait180','sleep120','sleep360','dawn']){
 const copy=JSON.stringify(s),pre=V.forecast(s,act,{safe:true,terrain:'metro',maxHP:30});
 assert.equal(JSON.stringify(s),copy,'pure forecast');const data=JSON.parse(copy);
 assert.deepEqual(V.rest(data,act,{safe:true,terrain:'metro',maxHP:30}),pre);
 assert.equal(data.minute,s.minute+pre.minutes);
 if(act.startsWith('wait')){assert.equal(pre.before.hp,pre.after.hp);assert.ok(pre.before.hunger<=pre.after.hunger);}
}
assert.equal(V.forecast(s,'sleep360',{safe:false}).allowed,false);
assert.equal(V.forecast(s,'dawn').minutes,480);
assert.equal(V.forecast(seed({minute:360}),'dawn').minutes,0);
assert.equal(V.forecast(seed({minute:361}),'dawn').minutes,1439);
assert.equal(V.forecast(s,'sleep120',{safe:true}).after.hp,22);
const weak=seed({hunger:9,thirst:9,hp:7});V.sync(weak);
const sleep=V.rest(weak,'sleep360',{safe:true});
assert.equal(sleep.after.hp,7);assert.ok(sleep.after.weak);
assert.match(V.forecast(s,'wait180').reason,/не утоляет/);
console.log('PASS Survival47: clock partitioning, terrain, legacy severe save, bounded nonlethal pressure, legacy fatigue removal and warning bits, pure rest forecasting and safe-site constraints, dawn.');
