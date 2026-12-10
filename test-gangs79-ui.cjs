'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');
const {host,serve,instrumentation}=require('./test-v17.cjs');
const ROOT=process.env.ASSET_ROOT||'assets', PROOF=process.env.PROOF||'build/gangs79';
(async()=>{
 fs.mkdirSync(PROOF,{recursive:true});
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox']});
 const p=await b.newPage({...devices['Pixel 7'],deviceScaleFactor:1,viewport:{width:915,height:412},screen:{width:915,height:412},reducedMotion:'reduce'});
 p.setDefaultTimeout(15500);
 const errors=[],bad=[];
 p.on('pageerror',e=>{errors.push(e.message);console.error(e.stack)});p.on('response',r=>{if(r.status()>=400)bad.push(r.url())});
 const wait=(fn,arg)=>p.waitForFunction(fn,arg);
 const snap=()=>p.evaluate(()=>structuredClone(S));
 const shot=n=>p.screenshot({path:PROOF+'/'+n+'.png',scale:'css'});
 const front=k=>p.locator('[data-front="'+k+'"]:visible').tap();
 const key=k=>p.locator('[data-do="'+k+'"]:visible').first(),tap=k=>key(k).tap();
 const story=()=>p.locator('.console [data-tab="story"]').tap();
 async function load(seed,language='ru'){
  await p.evaluate(([seed,lang])=>{
   if(Front.playing())Front.fromGame();
   localStorage.setItem('zero-line-01-v1',JSON.stringify(seed));
   localStorage.setItem('zero-line-language-54',lang);
  },[seed,language]);
  await p.reload();await front('skip');await front('load');await front('load:auto');
  await wait(()=>Front.playing()&&Object.values(plates).every(i=>i.complete&&i.naturalWidth));
 }
 async function move(action,zone){
  if(!(await key(action).isVisible()))await story();
  await tap(action);
  if(zone)await wait(z=>S.zone===z&&!motion&&!S.onMap,zone);
  else await wait(a=>inTalk===a.slice(4)&&!motion,action);
 }
 const state=()=>p.evaluate(()=>({event:Sokol41.event(S),wallet:Economy43.wallet(S),live:Sokol41.living(S).length}));
 try{
  await p.addInitScript(instrumentation);await serve(p,()=>ROOT);await p.goto(host+'/index.html');await front('skip');
  const base=await p.evaluate(()=>({...defaults(),x:2,y:4,origin:'rail',hp:24,minute:640,hunger:0,thirst:0,economy43:{seed:106}}));
  console.log('regional map gives the atlas hint, legacy ownership removes it');
  const district={...base,zone:'yard',mapAt:'yard',onMap:true,seen:{square:true,yard:true}};
  await load(district);assert.ok(await key('cityopen').isDisabled());
  assert.match(await p.locator('.atlas-hint79').innerText(),/Иры на Комсомольской/);await shot('01-atlas-ru');
  await load(district,'en');assert.equal(await p.locator('.atlas-hint79').innerText(),'Ask Ira for the Moscow atlas at Komsomolskaya');
  await load({...district,flags:{ira:true}});assert.equal(await p.locator('.atlas-hint79').count(),0);
  await tap('cityopen');await wait(()=>CityUI29.active()&&CityTravel30.canWalk());
  const station={...base,zone:'station',seen:{square:true,station:true},x:4,y:1};
  await load(station);await move('act:ira');
  assert.equal((await snap()).inventory.moscowmap,1);assert.equal((await snap()).flags.valve,undefined);
  await tap('cityopen');await wait(()=>CityUI29.active()&&!CityTravel30.canWalk());
  console.log('early physical gate, no money loss on approach, discount, permanent pass');
  const yard={...base,zone:'yard',x:6,y:3,seen:{square:true,yard:true},hub34:{marks:33},flags:{yardrat:true}};
  await load(yard);await move('go:weigh79','weigh79');
  assert.equal((await state()).wallet,33);assert.equal((await state()).event.count,4);
  assert.equal((await snap()).flags.valve,undefined);
  await move('act:sok-hold79-leader');const high=await p.evaluate(()=>Gangs79.quote(S,Sokol41.event(S)));
  assert.match(await p.locator('#panel').innerText(),/Людей в банде:\s*4/);
  await shot('02-weigh-dialogue');
  await tap('act:dismiss');await move('act:sok-hold79-paper');await tap('sok41:read79');
  await move('act:sok-hold79-leader');const low=await p.evaluate(()=>Gangs79.quote(S,Sokol41.event(S)));
  assert.equal(high-low,6);await tap('sok41:pay79');let save=await snap();
  assert.equal((await state()).wallet,33-low);assert.equal((await state()).event.phase,'paid');assert.equal(save.enemy,null);
  await load(save);await move('act:sok-hold79-leader');assert.equal(await key('sok41:pay79').count(),0);
  await tap('act:dismiss');await move('act:sok-hold79-cache');await tap('sok41:take79');save=await snap();
  assert.ok(save.sokol41.events.weigh79.claimed&&save.inventory.water===1&&save.inventory.bread===1);
  await move('act:sok-hold79-cache');assert.equal(await key('sok41:take79').count(),0);
  await tap('act:dismiss');await move('go:yard','yard');
  console.log('separate east yard gate, six actual enemies, EN controls and retreat');
  const loaded={...base,zone:'east43-yard',x:25,y:17,hp:44,xp:420,flags:{ira:true,valve:true,rat:true},
   red40:{parcel:'sent',arrived:true,outcome:'public'},sokol41:{...save.sokol41,report:true},east43:{outcome:'pay'},
   hub34:{marks:0},inventory:{carbine:1,cartridges:28,vest:1,medkit:3},hand:'carbine',body:'vest',loaded:{carbine:4}};
  await load(loaded,'en');await move('go:cable79','cable79');await move('act:sok-hold79-leader');
  assert.match(await p.locator('#panel').innerText(),/Gang members:\s*6/);
  assert.match(await key('sok41:fight79').innerText(),/Refuse and fight/);
  assert.ok(await key('sok41:pay79').isDisabled());
  assert.ok(await p.evaluate(()=>Gangs79.quote(S,Sokol41.event(S))<=44));
  await shot('03-cable-dialogue-en');await tap('sok41:fight79');
  let combatSave=await snap();
  assert.equal((await state()).live,6);assert.equal(combatSave.enemy.hold79,'cable79');
  assert.equal(combatSave.enemy.round,1);
  assert.equal(await p.locator('.sok-targets41 button').count(),6);
  await story();await tap('soktarget:4');assert.equal((await snap()).enemy.slot41,4);
  await shootTest();
  await shot('04-cable-combat');
  await load(combatSave);
  await p.evaluate(()=>{[S.x,S.y]=[10,22];render();});
  assert.ok(await key('sokretreat').isEnabled());await tap('sokretreat');
  assert.equal((await state()).event.phase,'open');assert.equal((await snap()).enemy,null);assert.equal((await state()).wallet,0);
  const post=await snap();await load(post);assert.equal((await state()).live,6);
  await move('go:east43-yard','east43-yard');
  console.log('victory, persisted individual loot and single pickup');
  await load(combatSave);
  // Deterministic accelerated resolution checks all six defeat transitions and then actually loots through the UI.
  const victory=await p.evaluate(()=>{
   const initial=Sokol41.living(S).map(f=>[f.slot41,f.name,f.loadout.weapon,f.loadout.clothing,f.loadout.gear49]);
   for(let i=0;i<6;i++){const f=S.enemy;f.hp=0;finishBattle(f);}
   save();render();
   return {initial,loot:Object.values(Sokol41.m(S).loot).filter(v=>v.zone==='cable79'),phase:Sokol41.event(S).phase};
  });
  assert.equal(victory.phase,'won');assert.equal(victory.loot.length,6);
  victory.loot.forEach((v,i)=>{assert.equal(v.weapon,victory.initial[i][2]);assert.equal(v.clothing,victory.initial[i][3]);assert.deepEqual(v.gear49,victory.initial[i][4]);});
  const body=victory.loot[0];
  await p.evaluate(body=>{[S.x,S.y]=[body.x-1,body.y];render();},body);
  if(!(await key('act:'+body.id).isVisible()))await story();
  await tap('act:'+body.id);await wait(a=>inTalk==='loot:'+a,body.id);
  const w=(await snap()).inventory[body.weapon]||0;await tap('loottake:all');assert.equal((await snap()).inventory[body.weapon],w+1);
  const winner=await snap();await load(winner);
  assert.equal((await state()).event.phase,'won');assert.equal((await state()).live,0);assert.equal((await snap()).flags[body.id],true);
  assert.equal(errors.length,0,errors.join('; '));assert.equal(bad.length,0,bad.join('\n'));
  console.log('PASS 0.79: atlas grant and surface guard; both optional physical entrances; localized pricing; discount, agreement, retry-safe supplies; group combat, retreat, corpses and gear persist.');
 }catch(e){await shot('failed').catch(()=>{});console.error(await p.evaluate(()=>({zone:S.zone,talk:inTalk,position:[S.x,S.y],target,motion:!!motion,event:Sokol41.event(S),log:S.log.slice(0,7)})).catch(()=>null));throw e;}
 finally{await b.close();}
 async function shootTest(){
  // Move to an in-game legal position before tapping an actual combat action.
  const setup=await p.evaluate(()=>{
   const e=S.enemy;return [[1,0],[-1,0],[0,1],[0,-1]].map(([u,v])=>[e.x+u,e.y+v]).find(([x,y])=>isTile(x,y));
  });
  assert.ok(setup);await p.evaluate(([x,y])=>{[S.x,S.y]=[x,y];Math.random=()=>.013;render();},setup);
  const before=await snap();
  const can=await key('attack').isEnabled();
  if(can){await tap('attack');const next=await snap();assert.ok(next.ap<before.ap||next.enemy?.hp<before.enemy.hp);await wait(()=>!turnAnim);}
  else {await tap('turn');await wait(()=>S.enemy?.round>=2);}
 }
})().catch(e=>{console.error(e);process.exit(1);});
