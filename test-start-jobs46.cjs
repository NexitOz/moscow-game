const assert=require('node:assert/strict');
const a=require('./assets/start-jobs46');
const seed=()=>({zone:'square',minute:372,inventory:{bread:3,medkit:1}});
const touch=(s,zone,id)=>{s.zone=zone;return a.interact(s,id);};
assert.equal(a.visibleLocs(seed(),'komvest')[0].a,'startsign');
assert.equal(a.visibleLocs(seed(),'komkazan')[0].a,'startbaggage');
assert.deepEqual(a.visibleLocs(seed(),'yard'),[]);
assert.equal(a.visibleLocs(seed(),'service',{startmedicine:{zone:'service',x:2,y:4}})[0].x,2);
assert.equal(a.interact({...seed(),onMap:true},'startclaim'),null);
assert.equal(a.interact({...seed(),enemy:{}},'startclaim'),null);
assert.equal(a.interact({...seed(),hp:0},'startclaim'),null);
for(const [k,effect,take] of [['baggageOwner','returned',{bread:1}],['baggageLoan','rack',{rag:1}]]){
 const s=seed();assert.equal(a.resolve(s,k),null);
 assert(a.hear(s,'witness'));assert.equal(a.hear(s,'witness'),null);
 assert(!a.goals(s).some(j=>j.started));
 assert(a.interact(s,'startclaim').log);
 assert(!a.resolve(s,k));
 assert.equal(touch(s,'yard','startbaggage'),null);
 assert(touch(s,'komkazan','startbaggage').log);
 assert(!a.resolve(s,k));
 touch(s,'square','startclaim');
 const r=a.resolve(s,k);assert.deepEqual(r.goods,take);assert.equal(r.xp,13);
 assert.deepEqual(s.inventory,seed().inventory);
 assert.equal(a.effects(s).baggage,effect);
 assert.equal(a.resolve(JSON.parse(JSON.stringify(s)),k),null);
}
{
 const s=seed();
 assert(!a.effects(s).kazanWayfinding);
 touch(s,'station','startira');assert(!a.resolve(s,'signsFix'));
 touch(s,'komvest','startsign');assert(!a.resolve(s,'signsFix'));
 touch(s,'station','startira');
 assert(!a.resolve(s,'signsFix'));
 touch(s,'komvest','startsign');
 assert(a.resolve(s,'signsFix'));
 assert(a.effects(s).kazanWayfinding);
 assert(!a.resolve(s,'signsFix'));
 assert.deepEqual(a.goals(s).filter(k=>k.done).map(k=>k.id),['signs']);
}
for(const [k,zone,id,effect] of [['medicineRelay','station','startira','handoff'],['medicineHand','prospekt','startvera','dropbox']]){
 const s=seed();
 touch(s,zone,id);assert(!a.resolve(s,k));
 touch(s,'relay','startmedicine');
 s.minute=6*1440+1370;
 touch(s,zone,id);
 assert.notEqual(a.schedule(s).ira,'на смене');
 assert.equal(a.resolve(s,k).job,'medicine');
 assert.equal(a.effects(s).medicine,effect);
 assert(!a.resolve(s,k));
 assert.deepEqual(s.inventory,seed().inventory);
}
console.log('start-jobs46: districts, hints, both baggage/medicine routes, optional sign, off-shift fail-forward, one reward passed');

{const s=seed(); touch(s,"relay","startmedicine");s.minute=710; touch(s,"prospekt","startvera");assert(a.resolve(s,"medicineHand"));assert.equal(a.effects(s).medicine,"received");}
