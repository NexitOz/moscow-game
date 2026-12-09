const assert=require('node:assert/strict');
const k=require(require('node:path').resolve(process.env.ASSET_ROOT||'assets','kursk-story50.js'));
const {street,hall,yard}=k.zones;
const newSave=()=>({zone:street,minute:370,hp:14});
function touch(s,z,id){s.zone=z;return k.inspect(s,'ks50-'+id);}
function ready(s){
 touch(s,street,'board');touch(s,yard,'ledger');touch(s,hall,'dispatcher');
 return s;
}
function choose(s,id,key){return k.choose(s,'ks50-'+id,key);}
const load=s=>JSON.parse(JSON.stringify(s));
assert.equal(k.station,'5.71');
assert.equal(k.quest,'kursk_manifest');
assert.deepEqual(k.points(newSave(),street).map(p=>p.id),['ks50-broker','ks50-board','ks50-lamps']);
const seed=newSave();
assert.equal(k.panel(seed,'ks50-dispatcher'),null);
assert.equal(k.inspect({...seed,onMap:true},'ks50-board'),null);
assert.equal(k.inspect({...seed,enemy:{id:'test'}},'ks50-board'),null);
assert.equal(k.inspect({...seed,hp:0},'ks50-board'),null);
assert.equal(k.effects(seed).tradeMultiplier,1);
assert.deepEqual(seed,newSave(),'read only probes do not write');
for(const outcome of ['public','contract']){
 const s=newSave();
 touch(s,hall,'dispatcher');assert.equal(choose(s,'dispatcher',outcome),null);
 touch(s,yard,'ledger');touch(s,hall,'dispatcher');assert.equal(choose(s,'dispatcher',outcome),null);
 touch(s,street,'board');assert.equal(choose(s,'dispatcher',outcome),null,'must still be aboard same physical dialogue');
 touch(s,hall,'dispatcher');
 assert(k.panel(s,'ks50-dispatcher').choices.some(b=>b.action==='ks50choose:'+outcome));
 const r=choose(s,'dispatcher',outcome);
 assert.equal(r.quest,'kursk_manifest');assert.equal(r.xp,55);
 assert(Object.keys(r.goods).length);
 assert(k.voices[r.voice]);
 assert.equal(choose(s,'dispatcher',outcome),null);
 const v=load(s);k.migrate(v);v.minute+=10000;
 assert(k.effects(v).completed);
 assert.equal(k.effects(v).yardShortcutOpen,outcome==='contract');
 assert.equal(k.effects(v).tradeMultiplier,outcome==='public'?.9:1);
 assert.equal(k.effects(v).expired,false);
 assert.equal(k.effects(v).recovered,false);
 assert(!Object.hasOwn(v,'flags'),'does not touch previous quests');
}
for(const outcome of ['public','contract']){
 const s=newSave();
 touch(s,street,'board');assert.equal(k.effects(s).deadline,370+k.windowMins);
 s.minute=370+k.windowMins;
 touch(s,hall,'dispatcher');assert(k.effects(s).expired);
 assert.equal(choose(s,'dispatcher',outcome),null);
 s.zone=yard;assert.equal(choose(s,'ledger','renew'),null,'need second stamp');
 touch(s,yard,'ledger');assert(k.panel(s,'ks50-ledger').choices.some(b=>b.action==='ks50choose:renew'));
 const r=choose(s,'ledger','renew');assert.equal(r.quest,undefined);
 assert.equal(choose(s,'ledger','renew'),null);
 s.minute+=12345;assert.equal(k.effects(s).expired,false);
 touch(s,hall,'dispatcher');assert(choose(s,'dispatcher',outcome));
 assert(k.effects(load(s)).recovered);
}
{
 const s=newSave();
 touch(s,street,'broker');assert.equal(choose(s,'broker','marked'),null);
 touch(s,street,'lamps');assert(choose(s,'broker','marked'));
 assert.equal(k.effects(s).tradeMultiplier,.9);assert(k.effects(s).stairMarkers);
 ready(s);assert(choose(s,'dispatcher','public'));assert.equal(k.effects(s).tradeMultiplier,.8);
}
for(const o of ['publicLabels','quietLabels']){
 const s=newSave();
 touch(s,yard,'tags');assert.equal(choose(s,'loader',o),null);
 touch(s,yard,'loader');assert(choose(s,'loader',o));assert(!choose(s,'loader',o));
 assert.equal(k.effects(load(s)).labels,o);assert.equal(k.effects(s).completed,false);
}
for(const o of ['clinicBox','fieldBox']){
 const s=newSave();
 touch(s,hall,'medic');assert.equal(choose(s,'medic',o),null);
 touch(s,hall,'cabinet');assert(choose(s,'medic',o));assert(!choose(s,'medic',o));
 assert.equal(k.effects(load(s)).medicine,o);assert.equal(k.effects(s).completed,false);
}
const corrupt={...newSave(),kurskStory50:{main:'invalid',sides:{stairs:'invalid',medicine:'fieldBox'},deadline:-3}};
assert.equal(k.migrate(corrupt).sides.stairs,null);
assert.equal(k.effects(corrupt).medicine,'fieldBox');
console.log('Kursk story: both main choices with/without expired paperwork, side variants, reward once, save migration OK');
{
 const s={...newSave(),kurskEvents50:{leads:{clinicTip:true}}};
 assert.match(touch(s,hall,'medic').log,/подсказку/);
 assert.equal(touch(s,hall,'medic').log,undefined);
 assert.equal(k.effects(s).completed,false);
 assert.equal(choose(s,'medic','nightBox'),null,'the lead cannot skip the cabinet');
 touch(s,hall,'cabinet');
 assert.equal(choose({...s,kurskEvents50:undefined},'medic','nightBox'),null,'no extra option on a save without a lead');
 assert(k.panel(s,'ks50-medic').choices.some(b=>b.action==='ks50choose:nightBox'));
 assert.deepEqual(choose(s,'medic','nightBox').goods,{rag:1});
 assert.equal(choose(s,'medic','nightBox'),null,'reward is claimed at most once');
 const saved=load(s);k.migrate(saved);
 assert.equal(k.effects(saved).medicine,'nightBox');
 assert.equal(choose(saved,'medic','fieldBox'),null,'other medicine routes remain closed');
}
