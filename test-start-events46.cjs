'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=process.env.ASSET_ROOT||'assets',context=vm.createContext({});
const json=x=>JSON.stringify(x),clone=x=>JSON.parse(json(x));
for(const file of ['encounters42.js','start-events46.js'])vm.runInContext(fs.readFileSync(root+'/'+file,'utf8'),context,{filename:file});
const [journal,E]=vm.runInContext('[Encounters42,StartEvents46]',context);
const sites=[[2,3],[4,2],[5,4]],actionId='start46-event';
const game=(seed,zone='square',minute=500)=>({zone,x:0,y:0,minute,hp:20,thirst:6,hunger:3,flags:{},inventory:{bread:3,water:3,rag:2},startEvents46:{seed}});
function open(s){
 const e=E.current(s);
 assert.equal(E.point(s),null);
 assert.equal(E.tick(s,0,0),null);
 [s.x,s.y]=[e.site[0]-1,e.site[1]];
 assert.ok(E.tick(s,s.x,s.y).noticed);
 assert.equal(E.tick(s,s.x,s.y),null);
 const p=E.point(s),v=E.panel(s,p.a);
 assert.equal(p.a,actionId);assert.equal(p.kind,'start46');assert.equal(v.title,p.n);assert.match(v.opts[0].action,/^startEvent46:/);
 return e;
}
const templates=new Set(),positions=new Set();
let daySigns=0,nightSigns=0,wetCup=0,withSupply=0,withoutSupply=0;
for(let seed=0;seed<512;seed++){
 const states=E.ids.map(z=>{
  const s=game(seed,z);s.flags={valve:true,rat:true};s.ending='Ответившие';return s;
 });
 states.push(game(seed,'square'));
 for(const s of states){
  const copy=clone(s),e=E.arrival(s,sites);
  assert.equal(json(e),json(E.arrival(copy,sites)));
  templates.add(e.id);positions.add(e.site.join('-'));
 }
 const a=game(seed),b=game(seed,'square',1160),d=game(seed,'square',500),wet=game(seed,'komvest');d.inventory.water=0;wet.flags.valve=true;
 const e=E.arrival(a,sites),late=E.arrival(b,sites);
 if(e.id==='signs')daySigns++;if(late.id==='signs')nightSigns++;
 if(e.id==='supply')withSupply++;if(E.arrival(d,sites).id==='supply')withoutSupply++;
 if(E.arrival(wet,sites).id==='cup')wetCup++;
}
assert.equal(templates.size,9);assert.equal(positions.size,3);
assert.ok(nightSigns>daySigns&&withSupply>withoutSupply&&wetCup>0);
function find(id,zone='square',flags={}){
 for(let seed=0;seed<8192;seed++){
  const s=game(seed,zone);s.flags=flags;
  if(zone==='relay')s.ending='Тишина';
  if(E.arrival(s,sites)?.id===id){open(s);return s;}
 }
 throw Error('Fixture unreachable: '+id);
}
{
 const s=find('signs'),e=E.current(s),cloneBefore=clone(s);
 assert.equal(E.resolve(s,actionId,'sign').lead,'safePassage');
 assert.ok(E.route(s).leads.safePassage);assert.equal(E.route(s).standing,1);
 assert.equal(s.minute,506);assert.equal(E.resolve(s,actionId,'sign'),null);
 assert.deepEqual(s.flags,{});assert.equal(s.ending,undefined);
 assert.equal(s.sokol41.enc42.entries.length,1);assert.match(journal.recap(s.sokol41.enc42.entries[0]),/действующий вход/);
 assert.equal(E.arrival(s,sites),null);
 s.minute+=2880;assert.equal(E.arrival(s,sites),null);
 s.flags.valve=true;assert.ok(E.arrival(s,sites));assert.notEqual(E.current(s).id,e.id);assert.notEqual(E.current(s).site.join('/'),e.site.join('/'));
 assert.ok(E.tick(s,...E.current(s).site).noticed);[s.x,s.y]=E.current(s).site;E.resolve(s,actionId,'pass');
 s.minute+=2880;assert.equal(E.arrival(s,sites),null);
 cloneBefore.flags.valve=true;cloneBefore.minute+=2880;
 assert.equal(E.arrival(cloneBefore,sites).code,e.code);
 assert.equal(E.current(cloneBefore).phase,'open');
}
{
 const s=find('supply');s.inventory.water=0;
 assert.match(E.panel(s,actionId).text,/не хватает/);assert.equal(E.resolve(s,actionId,'water'),null);
 s.inventory.water=1;s.x+=8;assert.equal(E.resolve(s,actionId,'water'),null);s.x-=8;
 assert.equal(E.resolve(s,actionId,'water').lead,'witness');assert.equal(s.inventory.water,0);
}
{
 const s=find('courier','komkazan');
 assert.equal(E.resolve(s,actionId,'escort').lead,'medicine');
 assert.equal(s.sokol41.enc42.entries[0].where,'Проход у Казанского вокзала');
}
{
 const s=find('bandage','service',{rat:true});s.hp=24;
 assert.ok(E.resolve(s,actionId,'wash',{maxHP:()=>25}).closed);assert.equal(s.hp,25);assert.equal(s.inventory.rag,3);
}
{
 const s=game(33,'service');assert.equal(E.arrival(s,sites),null);s.flags.rat=true;assert.ok(E.arrival(s,sites));
 s.zone='relay';assert.equal(E.arrival(s,sites),null);s.ending='Ответившие';s.flags.valve=true;assert.ok(E.arrival(s,sites));
 s.zone='yard';assert.equal(E.arrival(s,sites),null);assert.equal(E.point(s),null);
 s.zone='komkazan';assert.ok(E.arrival(s,sites));s.zone='komvest';assert.ok(E.arrival(s,sites));
 s.zone='station';assert.ok(E.arrival(s,sites));
}
console.log('start46: all nine seeded scenes, six segments, progression conditions, same-scene saves, no farm or introductory lock changes, three leads and recap');
