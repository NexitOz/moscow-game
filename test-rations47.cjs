const assert=require('node:assert/strict');
const r=require('./assets/rations47');
const seed=()=>({zone:'square',minute:372,x:1,y:5,inventory:{},flags:{},hunger:8,thirst:8,hp:12});
function site(s,id){const p=r.siteBy(id);return Object.assign(s,{zone:p.zone,x:p.x,y:p.y});}
const load=s=>JSON.parse(JSON.stringify(s));
{
 let s=seed();assert.deepEqual(r.locs(s).map(o=>o.id),['ration-square']);
 assert.equal(r.restSite(s),null);
 assert.deepEqual(r.take(s,'ration-square','water').goods,{water:1});
 assert(r.take(s,'ration-square','water').reason);
 assert(r.take({...s,onMap:true},'ration-square','bread').reason);
 assert(r.take({...s,x:140},'ration-square','bread').reason);
 assert(r.take({...s,enemy:{}},'ration-square','bread').reason);
 assert.equal(r.stock(s,'hallucinated'),null);
 site(s,'ration-ira');
 assert.match(r.stock(s,'ration-ira').items.water.reason,/насоса/);
 assert.equal(r.stock(s,'ration-ira').items.bread.count,1);
 s.flags.valve=true;
 assert.deepEqual(r.take(s,'ration-ira','water').goods,{water:1});
 s=load(s);assert(r.take(s,'ration-ira','water').reason);
 site(s,'ration-vera');
 assert(r.take(s,'ration-vera','water').reason);
 s.minute=1440;assert.equal(r.stock(s,'ration-vera').items.water.count,2);
 assert(r.take(s,'ration-vera','water').goods);
 s.minute=0;assert.equal(r.stock(s,'ration-vera').items.water.count,1,'malformed backwards clock cannot reset cap');
 assert.equal(r.restSite(s).id,'ration-vera');
}
{
 const s=site(seed(),'ration-botanic');assert.equal(r.restSite(s),null);assert(r.stock(s,'ration-botanic').reason);
 s.flags={gardenSeal:true,watcher:true};assert.equal(r.restSite(s).id,'ration-botanic');
 s.enemy={};assert.equal(r.restSite(s),null);
 for(const id of ['ration-market','ration-rokclinic']){
  const v=site(seed(),id);assert.equal(r.restSite(v).id,id);assert(!r.stock(v,id).reason);
 }
}
{
 const s=seed();assert(r.canEmergency(s));assert.equal(s.rations47,undefined,'UI probe may not mutate');
 assert.deepEqual(r.emergency(s).goods,{water:1,bread:1});
 assert(!r.canEmergency(load(s)));assert(r.emergency(load(s)).reason);
 const station=site(seed(),'ration-ira');assert.deepEqual(r.emergency(station).goods,{bread:1},'no station dispensary water before pump');
 const withFood=seed();withFood.inventory.bread=1;assert(!r.canEmergency(withFood));
}
{
 const s={...seed(),onMap:true};
 assert(r.canRecover(s));assert.equal(s.rations47,undefined);
 assert(!r.canRecover({...s,journey:{}}));
 assert(!r.canRecover({...s,city30:{trip:{}}}));
 assert(!r.canRecover(s,{stationary:false}));
 assert(!r.canRecover({...s,inventory:{water:1,bread:1}}));
 assert.deepEqual(r.recover(s).relief,{hunger:true,thirst:true});
 assert.deepEqual(s.inventory,{});
 assert(!r.canRecover(load(s)));
 const later=load(s);later.minute+=1439;assert(!r.canRecover(later));
 later.minute+=1;later.inventory.water=1;
 assert.deepEqual(r.recover(later).relief,{hunger:true,thirst:false});
}
console.log('rations47: caps across sites, operational valve, late shelters, save persistence, stationary recovery, one-time emergency');
