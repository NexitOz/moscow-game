'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');
const {host,serve,instrumentation}=require('./test-v17.cjs');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||'build/chrome-headless-shell-linux64/chrome-headless-shell',args:['--no-sandbox','--autoplay-policy=no-user-gesture-required']});
 let p;const proof=process.env.PROOF||'build/start46/ui';fs.mkdirSync(proof,{recursive:true});
 try {
  const root=process.env.ASSET_ROOT||'assets';
  p=await browser.newPage({...devices['Pixel 7'],deviceScaleFactor:1,viewport:{width:915,height:412},screen:{width:915,height:412},reducedMotion:'no-preference'});
  p.setDefaultTimeout(10500);
  const errors=[],bad=[];
  p.on('pageerror',err=>{errors.push(err.message);console.error(err.stack);});p.on('response',r=>{if(r.status()>=400)bad.push(r.url())});
  await p.addInitScript(instrumentation);await serve(p,()=>root);
  const front=k=>p.locator('[data-front="'+k+'"]:visible').tap();
  const key=k=>p.locator('[data-do="'+k+'"]:visible').first(),tap=k=>key(k).tap();
  const fk=k=>p.locator('#film42 [data-film42="'+k+'"]:visible').tap();
  const wait=(fn,arg)=>p.waitForFunction(fn,arg);
  const snap=()=>p.evaluate(()=>structuredClone(S));
  const shot=n=>p.screenshot({path:proof+'/'+n+'.png',scale:'css'});
  const tab=k=>p.locator('.console [data-tab="'+k+'"]').tap();
  const story=()=>tab('story');
  async function act(k){if(!(await key(k).isVisible()))await story();await tap(k);}
  const region=z=>wait(z=>S.zone===z&&!motion&&!S.onMap,z);
  async function to(z){console.log('go',z);await act('go:'+z);await region(z);}
  async function talk(id){console.log('talk',id);await act('act:'+id);await wait(k=>inTalk===k&&!motion,id);}
  async function load(seed){
   await p.evaluate(s=>{if(Front.playing())Front.fromGame();localStorage.setItem('zero-line-01-v1',JSON.stringify(s));},seed);
   await p.reload();assert.equal(await p.locator('#front').getAttribute('data-page'),'intro');await front('skip');
   await front('load');await front('load:auto');
   await wait(()=>Front.playing()&&Object.values(plates).every(i=>i.complete&&i.naturalWidth));
  }
  await p.goto(host+'/index.html');
  assert.equal(await p.locator('#front').getAttribute('data-page'),'intro');await front('skip');
  await front('play');await front('preset:bruiser');for(const k of ['melee','grit','agility'])await front('special:'+k);await front('deploy');
  await wait(()=>Film42.active());await fk('skip');await fk('pick:answer');await fk('skip');
  await region('square');
  const first=await snap(), visited=()=>p.evaluate(()=>!!S.campaign24.stations['5.55']);
  assert.ok(!(await visited()));
  assert.equal(await p.evaluate(()=>World.gates.square.some(x=>x.a==='go:station')),false);
  await shot('01-square');
  await act('start46journal');assert.equal(await p.locator('.start46-job').count(),3);await tap('act:dismiss');
  await talk('startclaim');await wait(()=>__voice.some(x=>x.id==='start46_nina'));await tap('act:dismiss');
  await to('komkazan');assert.ok(!(await visited()));assert.ok(await key('go:station').isDisabled());await shot('02-kazan');
  await talk('startbaggage');await tap('act:dismiss');await to('square');await talk('startclaim');
  await tap('startresolve:baggageLoan');assert.equal((await snap()).startJobs46.outcomes.baggage,'baggageLoan');await tap('act:dismiss');
  let parts=(await snap()).parts;await act('act:start46-rack');await wait(()=>S.flags.start46Part);
  assert.equal((await snap()).parts,parts+1);
  await to('komvest');assert.ok(!(await visited()));await shot('03-north');
  await talk('startsign');await tap('act:dismiss');
  await to('station');assert.ok(await visited());await wait(()=>__voice.some(x=>x.id==='metro_komsomol'));
  assert.ok(await key('go:komkazan').isDisabled());await shot('04-platform');
  await talk('startira');await tap('act:dismiss');await to('komvest');await talk('startsign');
  await tap('startresolve:signsFix');await wait(()=>StartJobs46.effects(S).kazanWayfinding);
  await tap('act:dismiss');await to('station');await to('komkazan');await to('station');
  await talk('ira');assert.ok((await snap()).flags.moscowAtlas29);await tap('act:favor');assert.ok((await snap()).flags.ira);
  await to('komvest');await to('square');
  await act('act:locker');await key('loottake:all').waitFor();await tap('loottake:all');
  await tab('pack');
  await tap('packitem:knife');await tap('use:knife');
  if(await key('packitem:coat').isVisible()){await tap('packitem:coat');await tap('use:coat');}
  await to('komvest');await to('station');await to('service');
  await act('engage');await wait(()=>S.enemy?.id==='pump');
  await p.evaluate(()=>{window.originalRNG=Math.random;Math.random=()=>.025;}); // fixed test rolls, unchanged game rules
  for(let i=0;i<8&&(await snap()).enemy;i++){
   if(await key('attack').isEnabled())await tap('attack'); else if(await key('close').isEnabled())await tap('close');else await tap('turn');
  }
  await wait(()=>S.flags.rat&&!S.enemy);await p.evaluate(()=>{Math.random=window.originalRNG;});
  await act('act:pump');await wait(()=>S.flags.valve);
  await to('relay');await talk('startmedicine');await tap('act:dismiss');await talk('radio');await tap('act:reply');
  await fk('skip');await wait(()=>!Film42.active()&&S.ending==='Ответившие');
  await to('service');await to('station');await talk('startira');await tap('startresolve:medicineRelay');await tap('act:dismiss');
  await act('act:start46-dressing');await wait(()=>S.flags.start46Dressing);
  const branched=await snap();
  await p.evaluate(()=>{Math.random=()=>.99;});await to('prospekt');await shot('05-prospekt');
  let s=await snap();assert.equal(s.campaign24.stations['5.119'],true);
  assert.equal(s.campaign24.quests.prologue,true);assert.equal(s.campaign24.signalSent,false);
  // A 0.45 save with no new state still has a physical path to the surface and stays in the same game.
  let old=await p.evaluate(s=>({...s,zone:'station',x:1,y:5,startJobs46:undefined,startEvents46:undefined}),branched);
  await load(old);assert.equal((await snap()).ending,branched.ending);assert.ok(await visited());
  await to('komvest');await to('square');
  await act('map');await wait(()=>S.onMap);
  await p.evaluate(()=>CityTravel30.setSurface('5.55'));
  await p.locator('#moscow29 [data-city29="enter:portal:5.55"]').tap();
  await region('square');assert.deepEqual([(await snap()).x,(await snap()).y],[2,4]);await to('komvest');
  // Force a particular saved seed, then use only actual taps to receive and redeem its lead.
  const scene=await p.evaluate(s=>{
   for(let seed=0;seed<4096;seed++){
    const a=structuredClone(s);a.startEvents46={seed};a.zone='square';a.run=true;
    const ev=StartEvents46.arrival(a,[[2,2]]);if(ev?.id==='signs'){a.x=1;a.y=2;return a;}
   }
  },first);
  await load(scene);await talk('start46-event');const code=await p.evaluate(()=>StartEvents46.current(S).code);await shot('06-saved-encounter');
  await load(await snap());await talk('start46-event');assert.equal(await p.evaluate(()=>StartEvents46.current(S).code),code);
  await tap('startEvent46:sign');assert.ok((await snap()).startJobs46.leads.safe);
  await to('komvest');await talk('startsign');await tap('startresolve:useGuide');await tap('startresolve:signsFix');await wait(()=>StartJobs46.effects(S).kazanWayfinding);
  assert.equal((await snap()).seen.station,undefined);await tap('act:dismiss');
  await act('enc42:journal');assert.match(await p.locator('#enc42-dialog').innerText(),new RegExp(code));
  assert.deepEqual(errors,[]);assert.deepEqual(bad,[]);
  console.log('PASS 0.46: cold start and creator; separate surface and subway arrivals; both physical entrances; three side quests with actual outcomes; combat, relay and ring progression; 0.45 migration; atlas entry; persistent encounter and optional lead.');
 } catch(e) {if(p){await p.screenshot({path:proof+'/failed.png'}).catch(()=>{});console.error(await p.evaluate(()=>({zone:typeof S==='undefined'?'BOOT':S.zone,inTalk:typeof inTalk==='undefined'?null:inTalk,position:[S.x,S.y],hp:S.hp,enemy:S.enemy,flags:S.flags,jobs:S.startJobs46,film:S.film42,log:S.log.slice(0,7)})).catch(()=>null));}throw e;}
 finally{await browser.close();}
})().catch(err=>{console.error(err);process.exit(1)});
