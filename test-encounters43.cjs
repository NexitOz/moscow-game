'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const context=vm.createContext({});
const json=x=>JSON.stringify(x),clone=x=>JSON.parse(json(x));
for(const file of ['encounters42.js','economy43.js','encounters43.js'])vm.runInContext(fs.readFileSync('assets/'+file,'utf8'),context,{filename:file});
const [old,E]=vm.runInContext('[Encounters42,Encounters43]',context);
const sites=[[13,14],[18,10],[9,9]],actionId='east43-encounter';
const game=(seed,zone='east43-street',minute=510)=>({zone,x:0,y:0,minute,hp:20,thirst:6,parts:3,inventory:{bread:3,medkit:2},hub34:{marks:20},enc43:{seed}});
function open(s){
 const e=E.current(s);
 assert.equal(E.point(s),null);
 assert.equal(E.tick(s,0,0),null);
 [s.x,s.y]=[e.site[0]-1,e.site[1]];
 assert.ok(E.tick(s,s.x,s.y).noticed);
 assert.equal(E.tick(s,s.x,s.y),null);
 const p=E.point(s),v=E.panel(s,p.a);
 assert.equal(p.a,actionId);assert.equal(v.title,p.n);assert.match(v.opts[0].action,/^enc43:/);
 return e;
}
let rare=0;
const templates=new Set(),positions=new Set(),counts={nightPeople:0,dayPeople:0,quietPeople:0,publicPeople:0,nightTrade:0,dayTrade:0};
for(let seed=0;seed<1024;seed++){
 const daytime=game(seed),control=clone(daytime),night=game(seed,'east43-street',1220),quiet=game(seed),publ=game(seed);
 const first=E.arrival(daytime,sites),same=E.arrival(control,sites);assert.equal(json(first),json(same));
 templates.add(first.id);positions.add(first.site.join('-'));
 if(['bells','tin','copper'].includes(first.id))rare++;
 if(['letter','runner'].includes(first.id))counts.dayPeople++;
 if(['stall','canner'].includes(first.id))counts.dayTrade++;
 const n=E.arrival(night,sites);if(['letter','runner'].includes(n.id))counts.nightPeople++;if(['stall','canner'].includes(n.id))counts.nightTrade++;
 if(['letter','runner'].includes(E.arrival(quiet,sites,{branch:'quiet'}).id))counts.quietPeople++;
 if(['letter','runner'].includes(E.arrival(publ,sites,{branch:'public'}).id))counts.publicPeople++;
}
assert.equal(templates.size,10);assert.equal(positions.size,3);assert.ok(rare>4&&rare<145,rare);
assert.ok(counts.nightPeople>counts.dayPeople&&counts.nightTrade<counts.dayTrade&&counts.quietPeople>counts.publicPeople,json(counts));
function find(id){
 for(let seed=0;seed<8192;seed++){
  const s=game(seed,id==='stall'||id==='tally'?'east43-market':'east43-street');
  if(E.arrival(s,sites).id===id){open(s);return s;}
 }
 throw Error('Fixture unreachable: '+id);
}
{
 const s=find('wires'),event=E.current(s);
 const snap=clone(s),res=E.resolve(s,actionId,'restore');
 assert.ok(res.closed&&res.xp);assert.equal(res.lead,'lit');
 assert.equal(E.route(s).leads.lit,true);assert.equal(s.parts,2);assert.equal(s.minute,522);
 assert.equal(E.resolve(s,actionId,'restore'),null);
 assert.equal(s.sokol41.enc42.entries.length,1);assert.match(old.recap(s.sokol41.enc42.entries[0]),/Лампа ожила/);
 assert.equal(E.arrival(s,sites),null);
 s.minute+=2880;assert.notEqual(E.arrival(s,sites).id,event.id);
 assert.notEqual(E.current(s).site.join('/'),event.site.join('/'));
 snap.minute+=2880;assert.equal(E.arrival(snap,sites).id,event.id);assert.equal(E.arrival(snap,sites).code,event.code);
}
{
 const s=find('tally'),other=clone(s);
 assert.ok(E.resolve(s,actionId,'public').lead==='ledger');assert.equal(E.route(s).standing,2);
 assert.ok(E.resolve(other,actionId,'quiet').lead==='backroom');assert.equal(other.hub34.marks,28);assert.equal(E.route(other).standing,-1);
 assert.equal(E.route(other).leads.ledger,undefined);
}
{
 const s=find('stall');s.hub34.marks=3;s.inventory.bread=0;
 assert.match(E.panel(s,actionId).text,/не хватает/);assert.equal(E.resolve(s,actionId,'tea'),null);s.hub34.marks=10;
 s.x+=4;++s.y;assert.equal(E.resolve(s,actionId,'tea'),null);
 s.x-=4;--s.y;
 assert.ok(E.resolve(s,actionId,'tea').closed);
 assert.equal(s.hub34.marks,6);assert.equal(s.thirst,3);assert.equal(s.hp,23);
}
{
 const s=find('clinic'),adapter={balance:()=>99,adjust:()=>false};
 assert.equal(E.resolve(s,actionId,'heal',{payment:adapter}),null);
 assert.equal(s.hp,20);assert.equal(E.current(s).phase,'open');
 adapter.adjust=(_,amount)=>{adapter.amount=amount;return true};
 assert.ok(E.resolve(s,actionId,'heal',{payment:adapter,maxHP:()=>24}).closed);assert.equal(s.hp,24);assert.equal(adapter.amount,-9);assert.equal(s.hub34.marks,20);
}
{
 const s=find('runner');assert.ok(E.resolve(s,actionId,'escort').closed);
 assert.equal(s.hub34.marks,24);assert.equal(E.route(s).leads.lookout,true);
 s.zone='east43-market';assert.equal(E.arrival(s,sites),null);
 s.minute+=180;assert.ok(E.arrival(s,sites));assert.notEqual(E.current(s).id,'runner');
}
{
 const s=find('letter');assert.ok(E.resolve(s,actionId,'pass').closed);
 assert.equal(s.sokol41.enc42.entries[0].outcome,'passed');
 assert.equal(E.route(s).standing,0);assert.equal(s.hub34.marks,20);
 s.zone='surfacesokol41';assert.equal(E.arrival(s,sites),null);
}
{
 const s=game(0);s.onMap=true;assert.equal(E.arrival(s,sites),null);s.onMap=false;
 E.arrival(s,sites);s.enemy={hp:1};[s.x,s.y]=E.current(s).site;
 assert.equal(E.tick(s,s.x,s.y),null);
}

{
 const s=find('copper');s.east43={};const w=s.hub34.marks;
 assert.ok(E.resolve(s,actionId,'ask-tariff').closed);
 assert.equal(s.hub34.marks,w);assert.equal(E.route(s).leads.copper,true);
 assert.match(s.sokol41.enc42.entries[0].title,/Медный/);
 for(let seed=0;seed<256;seed++){
  const r=game(seed);r.east43={outcome:'fight'};assert.notEqual(E.arrival(r,sites).id,'copper');
 }
}
console.log('encounters43: ten events, 1024 seeds, rarity/time/branch weights, deterministic saves, context and guards, LP/lead/costs, cross-zone cooldown and shared journal');
