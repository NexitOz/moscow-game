'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=process.env.ASSET_ROOT||'assets';
const R=vm.runInNewContext(fs.readFileSync(root+'/daylight47.js','utf8')+'\nDaylight47;');
const state=(minute,zone='square')=>({minute,zone});
const times=[[0,'night'],[329,'night'],[330,'dawn'],[479,'dawn'],[480,'day'],[1049,'day'],[1050,'dusk'],[1259,'dusk'],[1260,'night'],[1439,'night'],[1440,'night'],[1770,'dawn']];
for(const [t,p] of times)assert.equal(R.phase(state(t)),p,t);
const f=[350,600,1150,1330];
assert.equal(new Set(f.map(m=>R.conditions(state(m)).tint)).size,4);
assert.equal(new Set(f.map(m=>R.conditions(state(m)).label)).size,4);
for(const [zone,env] of [['square','outdoor'],['komkazan','outdoor'],['komvest','lit'],['station','lit'],['surfacebotanic','outdoor'],['redvillage','lit'],['service','dim'],['relay','dim'],['roadyard','outdoor'],['railtunnel','dim'],['rok45-market','lit']]){
 assert.equal(R.conditions(state(1350,zone)).environment,env);
}
assert.equal(R.conditions({zone:'service',minute:480,flags:{valve:true}}).environment,'lit');
assert.equal(R.conditions({zone:'relay',minute:480,flags:{radio:true}}).environment,'lit');
assert.equal(R.conditions({zone:'station',minute:480,onMap:true}).environment,'outdoor');
for(const t of f)for(const z of ['square','station','relay'])for(const d of [0,1,2,-1,Infinity,NaN])assert.equal(R.ranged(state(t,z),d),0);
const outDay=state(600),outNight=state(1300),dimNight=state(1300,'railtunnel'),litNight=state(1300,'komvest');
assert.equal(R.ranged(outDay,12),0);
assert.ok(R.ranged(outNight,5)<R.ranged(outDay,5));
assert.ok(R.ranged(outNight,7)<R.ranged(litNight,7));
assert.ok(R.ranged(dimNight,7)<R.ranged(litNight,7));
assert.ok(R.ranged(outNight,7,{lit:true})>R.ranged(outNight,7));
assert.equal(R.ranged(outNight,12),-32);
assert.equal(R.ranged(outNight,12,{source:'melee'}),0);
for(const scene of [outDay,outNight,dimNight,litNight])
 for(let i=3;i<19;i++)assert.ok(R.ranged(scene,i)>=R.ranged(scene,i+1));
const s=state(1259,'turg34');
for(const key of R.sleeperIds)assert.equal(R.schedule(s,key).available,true,key);
s.minute=1260;
for(const key of R.sleeperIds){
 const a=R.schedule(s,key);assert.ok(!a.available&&a.note);assert.equal(a.state,'asleep');
 assert.equal(a.nextWake,s.minute+a.waitMinutes);
 assert.ok(a.waitMinutes>0&&a.waitMinutes<740);
 assert.ok(a.label.includes(R.format(a.nextWake)));
 assert.equal(R.schedule(state(a.nextWake),key).available,true,key);
 assert.equal(R.schedule(state(a.nextWake-1),key).available,false,key);
}
assert.equal(R.schedule(state(359),'hub34-book').available,false);
assert.equal(R.schedule(state(489),'hub34-book').available,false);
assert.equal(R.schedule(state(490),'hub34-book').available,true);
for(const id of ['ira','startira','vera','startvera','hub34-chief','hub34-medic','hub34-guard','sok-sokol','east43-vera','r45-doc','r45-patient','r45-fore']){
 assert.equal(R.schedule(state(1320),{a:id}).state,'shift',id);
 assert.equal(R.schedule(state(1320),id).available,true,id);
}
for(const id of [null,'constructor','not-an-npc','unknown/main'])assert.equal(R.schedule(state(1320),id).available,true);
console.log('daylight47: four exact clock boundaries, scene palettes and power, ranged distance/lamps, 10 sleepers with overnight wake times, main quests still on shift');
