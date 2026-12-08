const assert=require('node:assert/strict');
const p=require('./assets/prospect48');
const seed=()=>({zone:'mir-passage',onMap:false,hp:18,chapterResolution:'air'});
const go=(s,z,id)=>{s.zone=z;return p.interact(s,id);};
assert.equal(p.active('mir-passage'),true);
assert.equal(p.active('prospekt'),false);
assert.deepEqual(p.locs(seed(),'mir-orange').map(o=>o.a),['mirsample','mirdispatch']);
assert.equal(p.locs(seed(),'mir-orange',{mirdispatch:{x:1,y:2}}).at(-1).x,1);
{
 const s=seed();assert.equal(p.resolve(s,'openGarden'),null);
 assert(p.interact(s,'mirtrace').log);assert(p.interact(s,'mirguard').log);
 assert(!p.resolve(s,'openGarden'));
 go(s,'mir-garden','mirgate');
 assert.equal(p.effects(s).shortcutOpen,false);
 assert.equal(p.resolve(s,'openGarden').xp,11);
 assert.equal(p.effects(JSON.parse(JSON.stringify(s))).shortcutOpen,true);
 assert.equal(p.resolve(s,'openGarden'),null);
 assert(!Object.hasOwn(s,'flags'),'does not touch existing main story flags');
}
for(const [key,effect] of [['commonStock','public'],['guaranteeStock','guarantee']]){
 const s=seed();s.zone='mir-garden';
 assert(!p.interact({...s,onMap:true},'mirvendor'));
 assert(!p.interact({...s,enemy:{}},'mirvendor'));
 assert(p.interact(s,'mirledger').log);
 assert.equal(p.resolve(s,key),null);
 assert(p.interact(s,'mirvendor').log);
 assert.match(p.screen(s,'mirterms').text,/долю/);
 assert.equal(p.resolve(s,'toString'),null);
 assert.equal(p.resolve(s,key).xp,17);
 assert.equal(p.effects(s).stock,effect);
 assert.equal(p.resolve(s,'guaranteeStock'),null);
 assert.equal(p.effects(s).shortcutOpen,false);
}
for(const [key,effect] of [['runners','runners'],['checkIn','live']]){
 const s=seed();
 go(s,'mir-orange','mirsample');assert.equal(p.resolve(s,key),null);
 go(s,'mir-passage','mirboard');assert.equal(p.resolve(s,key),null);
 go(s,'mir-orange','mirdispatch');assert(p.resolve(s,key));
 assert.equal(p.effects(JSON.parse(JSON.stringify(s))).dispatch,effect);
 assert.equal(p.effects(s).shortcutOpen,false);
 assert(!p.resolve(s,key));
}
assert.match(p.prior({chapterResolution:'warm'}).chapter,/стих/);
assert.match(p.prior({chapterResolution:'air'}).chapter,/перенесли/);
assert.match(p.prior({chapterResolution:'both'}).chapter,/не потерял связь/);
assert.match(p.prior({chapterResolution:'__proto__'}).chapter,/Отчёта/);
assert.match(p.prior({startJobs46:{outcomes:{medicine:'medicineHand'},flags:{veraBox:true}}}).medicine,/запечатанном/);
assert.match(p.prior({startJobs46:{outcomes:{medicine:'medicineHand'}}}).medicine,/лично/);
assert.match(p.prior({startJobs46:{outcomes:{medicine:'medicineRelay'}}}).medicine,/пересменочном/);
console.log('prospect48: independent side routes, proof, branches, late/old state, effects and clock-free one reward OK');
