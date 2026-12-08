const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const p=require((process.env.ASSET_ROOT?'./'+process.env.ASSET_ROOT:'./assets')+'/depots49.js');
const src=fs.readFileSync((process.env.ASSET_ROOT||'assets')+'/cache.js','utf8');
const env=vm.createContext({Depots49:p});
vm.runInContext(src+';globalThis.cache=Cache',env);
const Cache=env.cache;
const ready=(zone,more={})=>({zone,hp:20,flags:{},caches:{},...more});
const plain=x=>JSON.parse(JSON.stringify(x));
for(const [id,zone,meta,arm,ox,oy,cx,cy] of [
 ['depot49-yard','yard',{},'raiderjacket',1,3,3,4],
 ['depot49-recon','depot',{depotOutcome:'relay'},'rig49',10,3,16,3],
 ['depot49-heavy','rok45-pass',{rok45:{outcome:'common'}},'plate49',17,20,25,15]
]){
 const s=ready(zone,meta), def=p.definition(s,id), note=p.points(s)[0];
 assert.equal(def.zone,zone);
 assert.equal(def.stock[arm],1);
 assert.deepEqual([note.x,note.y],[ox,oy]);
 assert(!Cache.available(s,id));
 assert.equal(p.inspect({...s,onMap:true},note.a),null);
 assert.equal(p.inspect({...s,enemy:{}},note.a),null);
 assert.equal(p.inspect({...s,zone:'square'},note.a),null);
 assert(p.inspect(s,note.a).log);
 assert(!p.inspect(s,note.a).log);
 const point=p.points(s).find(o=>o.a===id);assert.deepEqual([point.x,point.y],[cx,cy]);
 assert(Cache.open(s,id));
 let first=Cache.take(s,id,arm);assert.equal(first.got[arm],1);assert.equal(first.xp,def.xp);
 const saved=plain(s);
 Cache.migrate(saved);
 assert.equal(Cache.take(saved,id,arm),null);
 let rest=Cache.take(saved,id,'all');assert.equal(rest.xp,0);assert(rest.drained);
 assert(!p.points(saved).some(o=>o.a===id));
 Cache.migrate(saved);assert.equal(Cache.open(saved,id),null);
}
assert.deepEqual(p.points(ready('depot')),[]);
assert.deepEqual(p.points(ready('rok45-pass',{rok45:{witness:true}})),[]);
for(const outcome of ['common','crew','market'])assert.equal(p.points(ready('rok45-pass',{rok45:{outcome}})).length,1);
for(const depotOutcome of ['shelter','beacon','relay'])assert.equal(p.points(ready('depot',{depotOutcome})).length,1);
assert.equal(p.definition(ready('yard'),'constructor'),null);
console.log('depots49: physical points, gates, all outcomes, reload-depletion and XP once via real Cache OK');
