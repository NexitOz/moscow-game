'use strict';
const assert=require('node:assert/strict');
const path=require('node:path');
const T=require(path.resolve(process.env.ASSET_ROOT||'assets','tag-story51.js'));
const base=()=>({zone:T.zones.street,hp:28,inventory:{},flags:{irrelevantOldProgress:true}});
const move=(s,zone)=>{s.zone=T.zones[zone];return s;};
const hasChoice=(s,actor,key)=>T.panel(s,actor)?.choices.some(b=>b.action==='tg51choose:'+key);
const readAll=s=>{
 T.inspect(move(s,'street'),'tg51-notice');
 T.inspect(move(s,'vent'),'tg51-recorder');
 T.inspect(move(s,'hall'),'tg51-caretaker');
 return s;
};

const old=base();
T.migrate(old);
assert.deepEqual(old.flags,{irrelevantOldProgress:true});
assert.equal(T.station,'5.76');
assert.equal(T.effects(old).completed,false);
assert.equal(T.inspect(old,'tg51-recorder'),null,'wrong scene cannot unlock evidence');
assert.equal(T.inspect({...old,enemy:{}},'tg51-notice'),null,'combat does not permit evidence');
assert.equal(T.inspect({...old,hp:0},'tg51-notice'),null);
assert.equal(T.inspect({...old,onMap:true},'tg51-notice'),null);

for(const key of ['public','shift']){
 const s=base();
 move(s,'hall');
 s.tagRisk51={resolved:true};
 T.inspect(s,'tg51-caretaker');
 assert.equal(T.choose(s,'tg51-caretaker',key),null,'safety resolution alone is insufficient');
 s.tagRisk51.resolved=false;
 readAll(s);
 assert.match(T.panel(s,'tg51-caretaker').text,/обход/);
 assert.equal(T.choose(s,'tg51-caretaker',key),null,'both clues without route resolution are insufficient');
 s.tagRisk51.resolved=true;
 assert.equal(hasChoice(s,'tg51-caretaker',key),true);
 assert.equal(T.choose(move(s,'vent'),'tg51-caretaker',key),null,'choice must happen in the hall');
 move(s,'hall');
 const result=T.choose(s,'tg51-caretaker',key);
 assert.equal(result.quest,'taganskaya_dead_air');
 assert.equal(result.effect,'main');
 assert.match(result.log,/Часы/);
 assert.equal(T.choose(s,'tg51-caretaker',key==='public'?'shift':'public'),null,'main choice cannot be paid twice');
 const reloaded=JSON.parse(JSON.stringify(s));
 T.migrate(reloaded);
 assert.deepEqual(T.effects(reloaded),{main:key,completed:true,openAir:key==='public',shiftSupply:key==='shift',
  routeClear:true,evidenceReady:true,notice:true,recorder:true,battery:null,mail:null});
 assert.deepEqual(reloaded.flags,{irrelevantOldProgress:true},'does not fake progress towards the bunker');
 assert.ok(T.panel(reloaded,'tg51-caretaker').text.includes('Часы'));
}

{
 const s=move(base(),'vent');
 T.inspect(s,'tg51-mechanic');
 assert.equal(T.choose(s,'tg51-mechanic','returnBattery'),null);
 T.inspect(s,'tg51-battery');
 assert.equal(hasChoice(s,'tg51-mechanic','returnBattery'),true);
 assert.equal(hasChoice(s,'tg51-mechanic','loanBattery'),false);
 T.inspect(move(s,'street'),'tg51-courier');
 move(s,'vent');
 assert.equal(hasChoice(s,'tg51-mechanic','loanBattery'),true);
 assert.deepEqual(T.choose(s,'tg51-mechanic','loanBattery').goods,{parts:2});
 assert.equal(T.choose(s,'tg51-mechanic','returnBattery'),null);
 assert.equal(T.effects(JSON.parse(JSON.stringify(s))).battery,'loanBattery');
}
for(const [trail,key] of [[0,'markReturns'],[2,'traceReturns']]){
 const s={...base(),trail};
 T.inspect(s,'tg51-courier');
 assert.equal(T.choose(s,'tg51-courier',key),null);
 T.inspect(s,'tg51-tags');
 assert.equal(hasChoice(s,'tg51-courier','traceReturns'),trail>=2);
 assert.equal(hasChoice(s,'tg51-courier','markReturns'),true);
 assert.ok(T.choose(s,'tg51-courier',key).goods.marks>0);
 assert.equal(T.choose(s,'tg51-courier','markReturns'),null);
 assert.equal(T.effects(s).mail,key);
}
console.log('PASS TagStory51: physical story gating, safe-route options, both persistent outcomes, old saves, both side quests and a skill path.');
