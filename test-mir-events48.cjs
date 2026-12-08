'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=process.env.ASSET_ROOT||'assets',context=vm.createContext({});
const json=x=>JSON.stringify(x),clone=x=>JSON.parse(json(x));
for(const file of ['encounters42.js','economy43.js','mir-events48.js'])vm.runInContext(fs.readFileSync(root+'/'+file,'utf8'),context,{filename:file});
const [journal,Bank,R]=vm.runInContext('[Encounters42,Economy43,MirEvents48]',context);
const sites=[[13,14],[18,10],[9,9]],actionId='mir48-event';
const game=(seed,zone='prospekt',minute=510)=>({zone,x:0,y:0,minute,hp:20,thirst:6,hunger:3,parts:3,inventory:{bread:3,medkit:2,water:3,rag:2},hub34:{marks:20},flags:{},ending:'Ответившие',mirEvents48:{seed}});
function open(s){
 const e=R.current(s);
 assert.equal(R.point(s),null);
 assert.equal(R.tick(s,0,0),null);
 [s.x,s.y]=[e.site[0]-1,e.site[1]];
 assert.ok(R.tick(s,s.x,s.y).noticed);
 assert.equal(R.tick(s,s.x,s.y),null);
 const p=R.point(s),v=R.panel(s,p.a);
 assert.equal(p.a,actionId);assert.equal(p.kind,'mir48');assert.equal(v.title,p.n);assert.match(v.opts[0].action,/^mirEvent48:/);
 return e;
}
const templates=new Set(),positions=new Set(),w={warm:0,air:0,both:0,blank:0,nightTrade:0,dayTrade:0};
for(let i=0;i<512;i++){
 const a=game(i,'mir-passage'),b=game(i,'mir-passage'),c=game(i,'mir-passage'),d=game(i,'mir-passage');
 a.chapterResolution='warm';b.chapterResolution='air';c.chapterResolution='both';
 for(const [fixture,branch] of [[a,'warm'],[b,'air'],[c,'both'],[d,'blank']]){
  const copy=clone(fixture),e=R.arrival(fixture,sites),same=R.arrival(copy,sites);assert.equal(json(e),json(same));
  templates.add(e.id);positions.add(e.site.join('-'));
  if(e.id==='runner')w[branch]++;
 }
 for(const zone of ['prospekt','mir-garden','mir-orange'])templates.add(R.arrival(game(i,zone),sites).id);
 if(R.arrival(game(i,'prospekt',1350),sites).id==='swap')w.nightTrade++;
 if(R.arrival(game(i,'prospekt',480),sites).id==='swap')w.dayTrade++;
}
assert.equal(templates.size,7);assert.equal(positions.size,3);
assert.ok(w.air>w.warm&&w.both>w.blank&&w.nightTrade<w.dayTrade,JSON.stringify(w));
function find(id,zone){
 for(let seed=0;seed<8192;seed++){
  const s=game(seed,zone);
  if(R.arrival(s,sites).id===id){open(s);return s;}
 }
 throw Error('Fixture unreachable: '+id);
}
{
 const s=find('whistle','mir-passage'),d=clone(s),e=R.current(s);
 assert.ok(R.panel(s,actionId).opts.some(a=>a.name.includes('18')));
 assert.equal(R.resolve(s,actionId,'clock').lead,'platform');
 assert.equal(R.route(s).leads.platform,true);
 assert.equal(s.minute,515);assert.equal(Bank.wallet(s),20);
 assert.ok(R.resolve(d,actionId,'shortcut').closed);assert.equal(d.minute,528);
 assert.equal(Bank.wallet(d),20);assert.equal(d.hp,20);assert.equal(d.thirst,6);assert.equal(R.route(d).leads.platform,undefined);
 assert.ok(R.resolve(d,actionId,'shortcut')===null);assert.equal(d.sokol41.enc42.entries.length,1);
 assert.match(journal.recap(d.sokol41.enc42.entries[0]),/18 игровых минут/);
 d.minute+=2880;assert.equal(R.arrival(d,sites),null);
 d.chapterResolution='warm';assert.notEqual(R.arrival(d,sites).id,e.id);
 assert.notEqual(R.current(d).site.join('/'),e.site.join('/'));
}
{
 const s=find('labels','mir-garden');s.inventory.rag=0;
 assert.match(R.panel(s,actionId).text,/не хватает/);assert.equal(R.resolve(s,actionId,'rag'),null);
 const e=R.current(s);s.chapterResolution='both';s.minute+=1500;
 assert.equal(R.arrival(s,sites).code,e.code);assert.equal(R.current(s).phase,'open');
 assert.equal(R.resolve(s,actionId,'sort').lead,'gardener');
}
{
 const s=find('swap','mir-orange');s.hub34.marks=4;s.x+=8;assert.equal(R.resolve(s,actionId,'bargain'),null);s.x-=8;
 assert.ok(R.resolve(s,actionId,'bargain').closed);assert.equal(Bank.wallet(s),0);assert.equal(s.inventory.bread,4);
 assert.equal(R.resolve(s,actionId,'bargain'),null);
}
{
 const s=find('cups','prospekt');s.inventory.water=0;
 assert.equal(R.resolve(s,actionId,'carry').lead,'supply');assert.equal(s.inventory.water,0);
 assert.deepEqual(s.flags,{});assert.equal(s.ending,'Ответившие');
}
{
 const s=find('runner','mir-orange');assert.equal(R.route(s).standing,0);
 assert.ok(R.resolve(s,actionId,'witness').closed);assert.equal(R.route(s).standing,-1);
 assert.equal(R.route(s).leads.platform,undefined);
}
{
 const s=game(33,'mir-passage');delete s.ending;assert.equal(R.arrival(s,sites),null);s.ending='Тишина';assert.ok(R.arrival(s,sites));
 s.zone='station';assert.equal(R.arrival(s,sites),null);assert.equal(R.point(s),null);
 s.zone='mir-orange';assert.ok(R.arrival(s,sites));
 s.zone='mir-garden';assert.ok(R.arrival(s,sites));
}
console.log('mir48: seven authored scenes across four areas, branch and night weights, no-goods choices, limited explicit negative effects, three leads, stable journal and no farming');
