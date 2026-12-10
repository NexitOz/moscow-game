'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');
const {host,serve,instrumentation}=require('./test-v17.cjs');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||'build/chrome-headless-shell-linux64/chrome-headless-shell',args:['--no-sandbox','--autoplay-policy=no-user-gesture-required']});
 let p;const proof=process.env.PROOF||'build/pulse47/ui';fs.mkdirSync(proof,{recursive:true});
 try {
  const root=process.env.ASSET_ROOT||'assets';
  p=await browser.newPage({...devices['Pixel 7'],deviceScaleFactor:1,viewport:{width:915,height:412},screen:{width:915,height:412},reducedMotion:'no-preference'});
  p.setDefaultTimeout(11500);
  const errors=[],bad=[];
  p.on('pageerror',err=>{errors.push(err.message);console.error(err.stack);});p.on('response',r=>{if(r.status()>=400)bad.push(r.url())});
  await p.addInitScript(instrumentation);await serve(p,()=>root);
  const front=k=>p.locator('[data-front="'+k+'"]:visible').tap();
  const key=k=>p.locator('[data-do="'+k+'"]:visible').first(),tap=k=>key(k).tap();
  const wait=(fn,arg)=>p.waitForFunction(fn,arg);const story=()=>p.locator('.console [data-tab="story"]').tap();
  const snap=()=>p.evaluate(()=>structuredClone(S));const shot=n=>p.screenshot({path:proof+'/'+n+'.png',scale:'css'});
  const pulse=()=>p.locator('#pulse47-btn').tap();
  async function load(seed){
   await p.evaluate(s=>{if(Front.playing())Front.fromGame();localStorage.setItem('zero-line-01-v1',JSON.stringify(s));},seed);
   await p.reload();assert.equal(await p.locator('#front').getAttribute('data-page'),'intro');await front('skip');
   await front('load');await front('load:auto');
   await wait(()=>Front.playing()&&Object.values(plates).every(i=>i.complete&&i.naturalWidth));
  }
  async function act(k){if(!(await key(k).isVisible()))await story();await tap(k);}
  const status=()=>p.evaluate(()=>Survival47.status(S));
  const f=(t,u)=>p.evaluate(([h,m])=>S.minute%1440===h*60+m,[t,u]);
  await p.goto(host+'/index.html');await front('skip');
  const basic=await p.evaluate(()=>({...defaults(),x:2,y:4,origin:'guard',hp:21,minute:640,inventory:{},flags:{}}));
  console.log('legacy max');
  await load({...basic,hunger:9,thirst:9,run:true});
  assert.equal((await snap()).hp,21);assert.equal((await snap()).run,false);assert.equal((await status()).apPenalty,3);
  assert.ok(await key('pace').isDisabled());assert.match(await p.locator('#state').innerText(),/СЛАБОСТЬ/);
  await pulse();assert.match(await p.locator('.pulse47').innerText(),/Бег недоступен/);
  await shot('01-critical');await tap('p47:recover');assert.equal((await snap()).thirst,5);assert.equal((await snap()).hunger,5);
  assert.equal((await snap()).inventory.water,undefined);assert.equal(await key('p47:recover').isVisible(),false);
  await tap('p47:close');
  await act('act:ration-square');await wait(()=>inTalk==='ration-square'&&!motion);
  await tap('ration47:water');await tap('ration47:bread');assert.equal((await snap()).inventory.water,1);assert.equal((await snap()).inventory.bread,1);
  assert.ok(await key('ration47:water').isDisabled());await pulse();
  await tap('p47:eat-water');await wait(()=>S.thirst===0&&!useScene&&drawerOpen);await tap('p47:eat-bread');await wait(()=>S.hunger===0&&!useScene&&drawerOpen);
  await tap('p47:close');
  console.log('dusk -> night -> dawn and sleeping NPC');
  await load({...basic,minute:1185,hunger:1,thirst:1});
  assert.match(await p.locator('#state').innerText(),/ЗАКАТ/);await shot('02-evening');
  await pulse();assert.ok(await key('p47:sleep360').isDisabled());await tap('p47:wait180');
  assert.ok(await f(19,45));assert.match(await p.locator('.p47-preview').innerText(),/19:45 → 22:45/);
  await tap('p47:commit');assert.ok(await f(22,45));assert.equal((await snap()).thirst,2);
  assert.match(await p.locator('#state').innerText(),/НОЧЬ/);await tap('p47:close');await shot('03-night');
  await act('act:startclaim');await wait(()=>inTalk==='off47/startclaim'&&!motion);
  assert.match(await p.locator('.p47-ration').innerText(),/Нина отдыхает/i);
  await pulse();await tap('p47:dawn');assert.match(await p.locator('.p47-preview').innerText(),/22:45 → 06:00/);
  await tap('p47:commit');assert.ok(await f(6,0));await tap('p47:close');assert.match(await p.locator('#state').innerText(),/РАССВЕТ/);
  await act('act:startclaim');await wait(()=>inTalk==='startclaim'&&!motion);
  console.log('legacy fatigue removed, safe sleep preserved');
  const old={...basic,minute:500,hunger:2,thirst:4,survival47:{last:500,fatigue:12,stumble:true,level:4},sokol41:{recoveryUntil:1220}};
  await load(old);
  const oldSaved=await snap();assert.deepEqual([oldSaved.hunger,oldSaved.thirst,oldSaved.hp],[2,4,21]);
  assert.ok(!Object.hasOwn(oldSaved.survival47,'fatigue')&&!Object.hasOwn(oldSaved.survival47,'stumble')&&!Object.hasOwn(oldSaved.sokol41,'recoveryUntil'));
  assert.ok(await key('pace').isEnabled());assert.equal((await status()).apPenalty,0);
  assert.doesNotMatch(await p.locator('#state').innerText(),/ИСТОЩЕНИЕ|СЛАБОСТЬ/);
  await pulse();assert.deepEqual((await p.locator('.p47-grid label').allInnerTexts()).map(v=>v.replace(/\s+/g,' ')),['Голод 2/9','Жажда 4/9']);
  await shot('07-survival-ru');await tap('p47:close');
  const station={...basic,zone:'station',seen:{square:true,station:true},x:3,y:1,minute:1260,hunger:0,thirst:0,hp:17,flags:{ira:true,valve:true},survival47:{last:1260,fatigue:11}};
  await load(station);await pulse();assert.ok(await key('p47:sleep360').isEnabled());await tap('p47:sleep360');
  assert.match(await p.locator('.p47-preview').innerText(),/ОЗ 17 → 23/);await shot('04-sleep-forecast');
  await tap('p47:commit');assert.ok(await f(3,0));assert.equal((await snap()).hp,23);assert.equal((await status()).canRun,true);
  await load({...station,hp:7,hunger:9,thirst:9});await pulse();await tap('p47:sleep120');await tap('p47:commit');
  assert.equal((await snap()).hp,7);assert.equal((await status()).canRun,false);
  await load(station);await p.evaluate(()=>Locale54.set('en'));await pulse();await tap('p47:sleep360');
  assert.deepEqual((await p.locator('.p47-grid label').allInnerTexts()).map(v=>v.replace(/\s+/g,' ')),['Hunger 0/9','Thirst 0/9']);
  assert.match(await p.locator('.p47-preview').innerText(),/HP 17 → 23/);
  assert.match(await p.locator('.p47-preview').innerText(),/Sleep restores some health/);
  assert.doesNotMatch(await p.locator('.p47-preview').innerText(),/fatigue|exhaustion|[А-Яа-яЁё]/i);
  await shot('08-survival-en');await p.evaluate(()=>Locale54.set('ru'));
  console.log('ranged chance and combat guard');
  const battle={...basic,hunger:0,thirst:0,x:1,y:4,hand:'carbine',inventory:{carbine:1,cartridges:4},loaded:{carbine:3},enemy:{id:'roadraider',name:'Мародёр',hp:24,max:24,x:7,y:4,round:1,conditions:{}}};
  await load(battle);let full=await p.evaluate(()=>currentAttack().chance);assert.ok(full>0);
  assert.match(await key('attack').innerText(),new RegExp(full+'%'));
  const combat=()=>p.evaluate(()=>[Combat.maxAP(S),currentAttack().chance,currentAttack().min]);
  const healthy=await combat(), outfitted=await snap();
  await load({...outfitted,survival47:{last:outfitted.minute,fatigue:12,stumble:true},sokol41:{...outfitted.sokol41,recoveryUntil:outfitted.minute+720}});
  assert.deepEqual(await combat(),healthy,'no attacks, accuracy or AP penalties from legacy fatigue');
  await load({...outfitted,hunger:9,thirst:9});
  const hungry=await combat();assert.ok(hungry[0]<healthy[0]&&hungry[1]<healthy[1],'needs still affect combat');
  await pulse();assert.ok(await key('p47:wait30').isDisabled());assert.ok(await key('p47:sleep360').isDisabled());
  await load({...outfitted,minute:1320,survival47:{...outfitted.survival47,last:1320}});const night=await p.evaluate(()=>currentAttack().chance);assert.ok(night>0&&night<full,[night,full]);
  assert.match(await key('attack').innerText(),new RegExp(night+'%'));await shot('05-night-combat');
  console.log('blackout preserves consequences without a timed fatigue penalty');
  const gang={...basic,zone:'park41',x:13,y:20,minute:640,hunger:1,thirst:1,
   red40:{arrived:true,parcel:'sent'},sokol41:{events:{park41:{
    kind:'gang',ticket:1,day:0,site:[14,20],phase:'open',dayLength:2,count:2,variant:0
   }}}};
  await load(gang);await act('act:sok-incident');await wait(()=>inTalk==='sok-incident'&&!motion);
  await tap('sok41:accept');await wait(()=>Dream41.active());
  const aftermath=await snap();assert.equal(aftermath.minute,gang.minute+2880);
  assert.ok(aftermath.hunger>gang.hunger&&aftermath.thirst>gang.thirst&&aftermath.hp<gang.hp);
  assert.equal(aftermath.sokol41.recoveryUntil,undefined);
  assert.match(await p.locator('#dream41 footer p').innerText(),/голод и жажда/);
  assert.doesNotMatch(await p.locator('#dream41 footer p').innerText(),/усталость|−1 ОД/i);
  await p.locator('[data-dream41=end]').tap();await wait(()=>!Dream41.active());
  await load(await snap());assert.equal(await p.evaluate(()=>Dream41.active()),false);
  console.log('stationary world-map supplies');
  const city=await p.evaluate(s=>{
   const at=Moscow29.coords(Moscow29.start.lat,Moscow29.start.lng);
   return {...s,flags:{ira:true},minute:660,inventory:{water:1,moscowmap:1},thirst:8,onMap:true,mapAt:'square',city30:{open:true,pos:at,seen:{},entrances:{},trip:null}};
  },basic);
  await load(city);
  await p.locator('[data-city29="pulse47"]').tap();
  await p.locator('#moscow29 [data-do="p47:eat-water"]').tap();
  assert.equal((await snap()).inventory.water,0);assert.equal((await snap()).thirst,2);
  assert.ok(await p.locator('#moscow29 [data-do="p47:sleep120"]').isDisabled());await shot('06-atlas');
  await p.locator('#moscow29 [data-do="p47:close"]').tap();assert.equal(await p.locator('#moscow29 .pulse47').count(),0);
  assert.deepEqual(errors,[]);assert.deepEqual(bad,[]);
  console.log('PASS .78 mobile UI: legacy 9/9 penalties, fallback, finite supplies and animation, sunset-to-night visuals, sleeping/awake NPC, rest forecast and shelter, legacy fatigue removal, actual ranged accuracy, and stationary atlas food.');
 } catch(e) {if(p){await p.screenshot({path:proof+'/failed.png'}).catch(()=>{});console.error(await p.evaluate(()=>({zone:typeof S==='undefined'?'BOOT':S.zone,inTalk:typeof inTalk==='undefined'?null:inTalk,position:[S.x,S.y],hp:S.hp,s:Survival47.status(S),minute:S.minute,log:S.log.slice(0,7)})).catch(()=>null));}throw e;}
 finally{await browser.close();}
})().catch(err=>{console.error(err);process.exit(1)});
