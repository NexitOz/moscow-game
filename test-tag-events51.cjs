const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');
const box=vm.createContext({});
const engine=['progression','economy43','encounters42','daylight47','tag-events51'];
for(const name of engine)vm.runInContext(fs.readFileSync('assets/'+name+'.js','utf8'),box);
const E=box.TagEvents51,plain=o=>JSON.parse(JSON.stringify(o));
const grid=[[3,4],[8,7]];
const specimen=({zone='tag51-street',seed=1,minute=700,...extra}={})=>({zone,minute,hp:20,inventory:{},x:0,y:0,tagEvents51:{seed},...extra});
const approach=(s,e)=>{[s.x,s.y]=e.site;assert.ok(E.tick(s,...e.site)?.noticed);return E.panel(s,'tg51-event');};
function draw(id,opts={}){
 for(let seed=0;seed<512;seed++){const s=specimen({seed,...opts});const e=E.arrival(s,grid);if(e?.id===id)return {s,e};}
 throw new Error('Card never appeared '+id);
}
// Same seeded arrival + same saved pending spot; in a daytime visit nothing nighttime is forced on the player.
const s=specimen(),first=E.arrival(s,grid);
assert.deepEqual(plain(first),plain(E.arrival(specimen(),grid)));
assert.deepEqual(plain(first),plain(E.arrival(plain(s),[[0,0]])));
assert.deepEqual(E.current({...s,zone:'square'}),null);
assert.equal(E.point(s),null);
assert.equal(E.tick(s,0,0),null);
assert.equal(E.choose(s,'tg51-event','pass'),null);
// Medicine really uses the base+trained build, UI hints, reward once, persistence in the shared encounter log.
{
 const {s,e}=draw('cough',{zone:'tag51-hall'}),p=approach(s,e);
 assert.match(p.text,/медицина 2\+/);assert.ok(!p.opts.some(x=>x.action==='tg51event:assess'));
 assert.equal(E.choose(s,'tg51-event','assess'),null);
 s.profile={tags:['medicine']};s.medicine=1;
 assert.ok(E.panel(s,'tg51-event').opts.some(x=>x.action==='tg51event:assess'));
 const res=E.choose(s,'tg51-event','assess');
 assert.ok(res.closed);assert.equal(s.inventory.rag,1);assert.equal(s.minute,706);assert.equal(E.route(s).leads.clinic,true);
 assert.equal(s.sokol41.enc42.entries.filter(x=>x.code===e.code).length,1);
 const resumed=plain(s);
 assert.equal(E.choose(resumed,'tg51-event','assess'),null);
 assert.equal(E.arrival(resumed,grid),null);assert.equal(resumed.inventory.rag,1);
}
// Marks debit uses the game wallet and can't apply when unaffordable, out of range or busy.
{
 const {s,e}=draw('cart',{hub34:{marks:3}});const p=approach(s,e);
 assert.ok(!p.opts.some(x=>x.action==='tg51event:buy'));
 assert.equal(E.choose(s,'tg51-event','buy'),null);
 s.hub34.marks=4;s.enemy={};
 assert.equal(E.choose(s,'tg51-event','buy'),null);delete s.enemy;
 s.x+=2;assert.equal(E.choose(s,'tg51-event','buy'),null);s.x-=2;
 assert.ok(E.panel(s,'tg51-event').opts.some(x=>x.name.includes('4 новых рубля')));
 assert.ok(E.choose(s,'tg51-event','buy'));assert.equal(s.hub34.marks,0);assert.equal(s.inventory.bread,1);
}
// Timed retreat has no combat or reward, and re-entry only after a shift and cooldown.
{
 const {s,e}=draw('grille',{zone:'tag51-vent',minute:1260});approach(s,e);
 assert.equal(E.choose(s,'tg51-event','retreat')?.xp,0);assert.equal(s.minute,1268);assert.ok(!s.enemy);
 assert.equal(E.arrival(s,grid),null);
 s.minute=1268+140;
 assert.equal(E.arrival(s,grid),null); // still night
 s.minute=1440+700;
 const later=E.arrival(s,grid);assert.ok(later);assert.notEqual(later.id,e.id);
}
// Different seeds and three zones can select all cards. One selection can never recur across those zones in the same save.
const observed=new Set();
for(let seed=0;seed<64;seed++){
 const s=specimen({seed,minute:1300});
 const picked=new Set();
 for(const zone of E.ids){
  s.zone=zone;const e=E.arrival(s,grid);
  if(e){assert.ok(!picked.has(e.id));picked.add(e.id);observed.add(e.id);}
 }
}
assert.equal(observed.size,6);
assert.equal(E.arrival(specimen({onMap:true}),grid),null);
assert.equal(E.arrival(specimen(),[[NaN,3]]),null);
assert.ok(E.arrival(specimen(),[{x:2,y:4}]));
console.log('PASS Taganskaya encounters: 6 cards, deterministic persistence, shared journal, gear-independent safe exit, real Medicine skill and Economy43, cooldown and no repeat');
