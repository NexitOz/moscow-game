'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const context=vm.createContext({});
const json=x=>JSON.stringify(x),clone=x=>JSON.parse(json(x));
for(const file of ['encounters42.js','economy43.js','rok-events45.js'])vm.runInContext(fs.readFileSync('assets/'+file,'utf8'),context,{filename:file});
const [journal,Bank,R]=vm.runInContext('[Encounters42,Economy43,RokEvents45]',context);
const sites=[[13,14],[18,10],[9,9]],actionId='rok45-event';
const game=(seed,zone='rok45-loop',minute=510)=>({zone,x:0,y:0,minute,hp:20,thirst:6,hunger:3,parts:3,inventory:{bread:3,medkit:2,water:3,rag:2},hub34:{marks:20},rokEvents45:{seed}});
function open(s){
 const e=R.current(s);
 assert.equal(R.point(s),null);
 assert.equal(R.tick(s,0,0),null);
 [s.x,s.y]=[e.site[0]-1,e.site[1]];
 assert.ok(R.tick(s,s.x,s.y).noticed);
 assert.equal(R.tick(s,s.x,s.y),null);
 const p=R.point(s),v=R.panel(s,p.a);
 assert.equal(p.a,actionId);assert.equal(v.title,p.n);assert.match(v.opts[0].action,/^rokEvent45:/);
 return e;
}
const templates=new Set(),positions=new Set(),weighted={tape:0,people:0,tapeElse:0,peopleElse:0,healthNearby:0,healthElse:0,nightTrade:0,dayTrade:0};
for(let i=0;i<2048;i++){
 const a=game(i,'rok45-market'),c=clone(a);
 const b=game(i,'rok45-market',1200),d=game(i,'rok45-loop'),p=game(i,'rok45-loop'),health=game(i,'rok45-clinic');
 d.cherk44={relay:'tape'};p.cherk44={relay:'people'};
 const first=R.arrival(a,sites),same=R.arrival(c,sites),night=R.arrival(b,sites);
 const tape=R.arrival(d,sites),people=R.arrival(p,sites),med=R.arrival(health,sites);
 assert.equal(json(first),json(same));for(const e of [first,night,tape,people,med]){templates.add(e.id);positions.add(e.site.join('-'));}
 for(const [e,k] of [[tape,'tape'],[people,'peopleElse']])if(['switch','correspondent','scales','signal'].includes(e.id))weighted[k]++;
 for(const [e,k] of [[tape,'tapeElse'],[people,'people']])if(['stamp','observer','thermos','impasse'].includes(e.id))weighted[k]++;
 if(['thermos','impasse'].includes(med.id))weighted.healthNearby++;
 if(['thermos','impasse'].includes(first.id))weighted.healthElse++;
 if(['scales','watchcard'].includes(first.id))weighted.dayTrade++;
 if(['scales','watchcard'].includes(night.id))weighted.nightTrade++;
}
assert.equal(templates.size,12);assert.equal(positions.size,3);
assert.ok(weighted.tape>weighted.peopleElse&&weighted.people>weighted.tapeElse,json(weighted));
assert.ok(weighted.healthNearby>weighted.healthElse&&weighted.healthNearby<350&&weighted.nightTrade<weighted.dayTrade,json(weighted));
function find(id,zone='rok45-loop'){
 for(let seed=0;seed<8192;seed++){
  const s=game(seed,zone);
  if(R.arrival(s,sites).id===id){open(s);return s;}
 }
 throw Error('Fixture unreachable: '+id);
}
{
 const s=find('switch');assert.equal(R.resolve(s,actionId,'fix').lead,'yardpass');
 assert.equal(R.route(s).leads.yardpass,true);assert.equal(R.route(s).standing,1);
 assert.equal(s.parts,2);assert.equal(s.minute,517);assert.equal(R.resolve(s,actionId,'fix'),null);
 const e=R.current(s),cloneAfter=clone(s),id=e.id;assert.equal(R.arrival(cloneAfter,sites),null);
 assert.equal(cloneAfter.sokol41.enc42.entries.length,1);assert.match(journal.recap(cloneAfter.sokol41.enc42.entries[0]),/служебным воротам/);
 cloneAfter.minute+=2880;assert.notEqual(R.arrival(cloneAfter,sites).id,id);
 assert.notEqual(R.current(cloneAfter).site.join('/'),e.site.join('/'));
}
{
 const s=find('observer','rok45-street'),d=clone(s);
 assert.equal(R.resolve(s,actionId,'open').lead,'witness');
 assert.equal(R.route(s).standing,2);assert.equal(R.route(s).leads.witness,true);
 assert.equal(R.resolve(d,actionId,'sell').lead,null);assert.equal(R.route(d).standing,-2);assert.equal(d.hub34.marks,25);assert.equal(R.route(d).leads.witness,undefined);
 assert.ok(R.resolve(d,actionId,'sell')===null);assert.equal(Bank.wallet(d),25);
}
{
 const s=find('thermos','rok45-clinic'),d=clone(s);
 assert.ok(R.resolve(s,actionId,'relay').lead==='medic');assert.equal(s.inventory.rag,1);
 d.minute+=23;assert.match(R.panel(d,actionId).text,/4 игровых мин/);
 assert.equal(R.resolve(d,actionId,'relay'),null);assert.equal(d.inventory.rag,2);
 d.minute+=4;assert.equal(R.point(d),null);
 assert.equal(R.tick(d,d.x,d.y).expired,true);assert.equal(R.tick(d,d.x,d.y),null);
 assert.equal(R.current(d).phase,'closed');assert.equal(R.route(d).leads.medic,undefined);
 assert.match(journal.recap(d.sokol41.enc42.entries[0]),/Тележка ушла/);
}
{
 const s=find('watchcard','rok45-market');s.hub34.marks=4;
 assert.equal(R.resolve(s,actionId,'register'),null);assert.equal(s.hub34.marks,4);
 s.hub34.marks=5;s.x+=4;assert.equal(R.resolve(s,actionId,'register'),null);s.x-=4;
 assert.equal(R.resolve(s,actionId,'register').lead,'market');assert.equal(Bank.wallet(s),0);
}
{
 const s=find('warm','rok45-clinic');s.hp=24;const maxHP=()=>25;
 assert.ok(R.resolve(s,actionId,'share',{maxHP}).closed);assert.equal(s.hp,25);assert.equal(s.thirst,4);assert.equal(s.inventory.water,2);
 s.zone='rok45-market';assert.equal(R.arrival(s,sites),null);s.minute+=120;assert.ok(R.arrival(s,sites));
}
{
 const s=find('crate','rok45-pass'),d=clone(s);
 d.minute+=4000;assert.equal(R.arrival(d,sites).code,R.current(s).code);
 const a=R.resolve(s,actionId,'pass');assert.ok(a.closed);assert.equal(a.xp,0);assert.equal(s.sokol41.enc42.entries[0].outcome,'passed');
 assert.equal(R.resolve(s,actionId,'return'),null);assert.equal(s.hub34.marks,20);
 d.zone='surfacesokol41';assert.equal(R.arrival(d,sites),null);assert.equal(R.point(d),null);
}
{
 const s=find('thermos','rok45-clinic');assert.ok(R.resolve(s,actionId,'relay').lead==='medic');
 s.minute+=150;s.zone='rok45-pass';assert.notEqual(R.arrival(s,sites).id,'impasse');
}
{
 const distinct=[
  ['stamp','rok45-pass','promise','yardpass','water',2],
  ['correspondent','rok45-loop','attest','witness',null,0],
  ['impasse','rok45-clinic','trade','medic','medkit',1],
  ['scales','rok45-market','weigh','market',null,0],
  ['signal','rok45-loop','study','signal',null,0],
 ];
 for(const [id,zone,key,lead,k,cost] of distinct){
  const s=find(id,zone),amt=s.inventory[k];assert.equal(R.resolve(s,actionId,key).lead,lead);
  assert.equal(R.route(s).leads[lead],true);if(k)assert.equal(s.inventory[k],amt-cost);
 }
 const s=find('chairs','rok45-clinic');
 assert.ok(R.resolve(s,actionId,'organize').closed);assert.equal(R.route(s).standing,2);
}
console.log('rok45 encounters: 12 authored scenes, all weighted, saves/timers/gates, distinct lead paths, real shared wallet, one-time effects and shared journal');
