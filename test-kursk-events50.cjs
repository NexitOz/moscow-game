'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=process.env.ASSET_ROOT||'assets',stage=process.env.EVENT_ROOT||root,context=vm.createContext({});
const json=x=>JSON.stringify(x),clone=x=>JSON.parse(json(x));
for(const file of ['encounters42.js','economy43.js','daylight47.js'])vm.runInContext(fs.readFileSync(root+'/'+file,'utf8'),context,{filename:file});
vm.runInContext(fs.readFileSync(stage+'/kursk-events50.js','utf8'),context,{filename:'kursk-events50.js'});
const [journal,Bank,R]=vm.runInContext('[Encounters42,Economy43,KurskEvents50]',context);
const sites=[[13,14],{x:18,y:10},[9,9]],actionId='ks50-event';
const game=(seed,zone='kursk50-street',minute=1300)=>({zone,x:0,y:0,minute,hp:20,thirst:6,hunger:3,parts:3,inventory:{bread:3,medkit:2,water:3,rag:2},hub34:{marks:20},flags:{},ending:'Ответившие',kurskEvents50:{seed}});
function open(s){
 const e=R.current(s);
 assert.equal(R.point(s),null);
 assert.equal(R.tick(s,0,0),null);
 [s.x,s.y]=[e.site[0]-1,e.site[1]];
 assert.ok(R.tick(s,s.x,s.y).noticed);
 assert.equal(R.tick(s,s.x,s.y),null);
 const p=R.point(s),v=R.panel(s,p.a);
 assert.equal(p.a,actionId);assert.equal(p.kind,'ks50-event');assert.equal(v.title,p.n);assert.match(v.opts[0].action,/^ksEvent50:/);
 return e;
}
const templates=new Set(),positions=new Set();let nightDanger=0,dayDanger=0;
for(let i=0;i<512;i++){
 for(const zone of R.ids){
  const a=game(i,zone),copy=clone(a),e=R.arrival(a,sites),same=R.arrival(copy,sites);assert.equal(json(e),json(same));
  templates.add(e.id);positions.add(e.site.join('-'));
 }
 if(R.arrival(game(i,'kursk50-yard',1350),sites).id==='gate')nightDanger++;
 if(R.arrival(game(i,'kursk50-yard',480),sites).id==='gate')dayDanger++;
}
assert.equal(templates.size,7);assert.equal(positions.size,3);assert.ok(nightDanger>dayDanger);
function find(id,zone){
 for(let seed=0;seed<8192;seed++){
  const s=game(seed,zone);
  if(R.arrival(s,sites).id===id){open(s);return s;}
 }
 throw Error('Fixture unreachable: '+id);
}
{
 const s=find('gate','kursk50-yard'),d=clone(s),e=R.current(s);
 assert.ok(R.panel(s,actionId).opts.some(a=>a.name.includes('Отступить')));
 assert.equal(R.choose(s,actionId,'wait').lead,'gatePass');
 assert.equal(R.route(s).leads.gatePass,true);
 assert.equal(s.minute,1315);assert.equal(Bank.wallet(s),20);
 assert.ok(R.choose(d,actionId,'retreat').closed);assert.equal(d.minute,1309);
 assert.equal(Bank.wallet(d),20);assert.equal(d.hp,20);assert.equal(R.route(d).leads.gatePass,undefined);
 assert.ok(R.choose(d,actionId,'retreat')===null);assert.equal(d.sokol41.enc42.entries.length,1);
 assert.match(journal.recap(d.sokol41.enc42.entries[0]),/девять игровых минут/);
 d.minute+=2880;assert.equal(R.arrival(d,sites),null);
 d.minute=3400;assert.notEqual(R.arrival(d,sites).id,e.id);
 assert.notEqual(R.current(d).site.join('/'),e.site.join('/'));
}
{
 const s=find('cups','kursk50-street');s.inventory.water=0;
 assert.match(R.panel(s,actionId).text,/не хватает/);assert.equal(R.choose(s,actionId,'gift'),null);
 const e=R.current(s);s.minute+=1500;
 assert.equal(R.arrival(s,sites).code,e.code);assert.equal(R.current(s).phase,'open');
 assert.equal(R.choose(s,actionId,'carry').lead,'clinicTip');assert.equal(s.thirst,5);
}
{
 const s=find('scale','kursk50-yard');s.hub34.marks=4;s.x+=8;assert.equal(R.choose(s,actionId,'bargain'),null);s.x-=8;
 const r=R.choose(s,actionId,'bargain');assert.ok(r.closed);assert.equal(r.loot.bread,1);assert.equal(Bank.wallet(s),0);assert.equal(s.inventory.bread,4);
 assert.equal(R.choose(s,actionId,'bargain'),null);
}
{
 const s=find('note','kursk50-hall');
 assert.equal(R.choose(s,actionId,'listen').lead,'tramContact');
 assert.deepEqual(s.flags,{});assert.equal(s.ending,'Ответившие');
}
{
 const s=game(33,'kursk50-street');s.onMap=true;assert.equal(R.arrival(s,sites),null);s.onMap=false;assert.ok(R.arrival(s,sites));
 s.zone='station';assert.equal(R.arrival(s,sites),null);assert.equal(R.point(s),null);
 s.zone='kursk50-hall';assert.ok(R.arrival(s,sites));
 s.zone='kursk50-yard';assert.ok(R.arrival(s,sites));
}
// Exercise the real world entry seam with the authored locations and floor.
if(fs.existsSync(stage+'/kursk-world50.js')){
 const W=require(require('node:path').resolve(stage,'kursk-world50.js'));
 for(const zone of W.ids){
  const origin=W.spawn[zone+':'+(zone===W.street?'citymap':W.street)];
  for(let seed=0;seed<12;seed++){
   const s=game(seed,zone),e=R.arrival(s,W.eventSites[zone]);assert.ok(e);
   assert.ok(W.floor(zone,...e.site));assert.ok(!W.points[zone].some(p=>p.x===e.site[0]&&p.y===e.site[1]));
   const q=[[origin,[]]],seen=new Set();let route;
   for(let i=0;i<q.length;i++){
    const [xy,steps]=q[i];if(seen.has(json(xy)))continue;seen.add(json(xy));
    if(Math.abs(xy[0]-e.site[0])+Math.abs(xy[1]-e.site[1])===1){route=[...steps,xy];break;}
    for(const [dx,dy] of [[-1,0],[1,0],[0,-1],[0,1]]){
     const x=xy[0]+dx,y=xy[1]+dy;
     if(W.floor(zone,x,y)&&!W.points[zone].some(p=>p.x===x&&p.y===y))q.push([[x,y],[...steps,xy]]);
    }
   }
   assert.ok(route,zone+' site has real walkable approach');
   for(const xy of route){[s.x,s.y]=xy;R.tick(s,...xy);}
   assert.equal(R.current(s).phase,'open');
   const p=R.panel(s,actionId);assert.ok(p.opts.length>=2);
   assert.ok(R.choose(s,actionId,'pass').closed);
  }
 }
}
assert.deepEqual(require(require('node:path').resolve(stage,'kursk-events50.js')).ids,['kursk50-street','kursk50-hall','kursk50-yard']);
console.log('kursk50: seven encounters / three areas, repeatable entry as saved, deliberate resource and time costs, safe retreat, friendly leads, journal and UMD');
