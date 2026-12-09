'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');
const {host,serve,instrumentation}=require('./test-v17.cjs');
const root=process.env.ASSET_ROOT||'assets', out=process.env.PROOF||'build/tag51/qa';
const street='tag51-street',hall='tag51-hall',vent='tag51-vent';
(async()=>{
 fs.mkdirSync(out,{recursive:true});
 const browser=await chromium.launch({executablePath:process.env.CHROME||undefined,args:['--no-sandbox','--autoplay-policy=no-user-gesture-required']});let p;
 try{
  p=await browser.newPage({...devices['Pixel 7'],deviceScaleFactor:1,viewport:{width:915,height:412},screen:{width:915,height:412}});
  p.setDefaultTimeout(15500);
  const errors=[],bad=[];
  p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400)bad.push(r.url())});
  await p.addInitScript(instrumentation);await serve(p,()=>root);
  const front=x=>p.locator('[data-front="'+x+'"]:visible').tap();
  const key=x=>p.locator('[data-do="'+x+'"]:visible').first(),tap=x=>key(x).tap();
  const wait=(fn,arg)=>p.waitForFunction(fn,arg);const story=()=>p.locator('.console [data-tab="story"]').tap();
  const shot=n=>p.screenshot({path:out+'/'+n+'.png',scale:'css'});
  const snap=()=>p.evaluate(()=>structuredClone(S));
  const region=z=>wait(id=>S.zone===id&&!S.onMap&&!motion,z);
  const action=async k=>{if(!(await key(k).isVisible()))await story();await tap(k);};
  const go=async z=>{await action('go:'+z);await region(z);};
  const talk=async k=>{await action('act:'+k);await wait(k=>inTalk===k&&!motion,k);};
  const bye=async()=>{if(await key('act:dismiss').isVisible())await tap('act:dismiss');};
  async function reopen(){
   await p.reload();assert.equal(await p.locator('#front').getAttribute('data-page'),'intro');
   await front('skip');await front('load');await front('load:auto');
   await wait(()=>Front.playing()&&Object.values(plates).every(i=>i.complete&&i.naturalWidth));
  }
  async function load(seed){await p.evaluate(s=>{if(Front.playing())Front.fromGame();localStorage.setItem('zero-line-01-v1',JSON.stringify(s));},seed);await reopen();}
  async function heavy(){
   await talk('tg51-hazard');
   const armor=await p.evaluate(()=>TagRisk51.armor(S)),grit=await p.evaluate(()=>Progression.value(S,'grit'));
   assert.match(await p.locator('#panel').innerText(),new RegExp('Текущая защита: '+armor));
   await tap('tg51risk:fight');await wait(()=>S.enemy?.id==='tagRelay51');
   const before=await snap();assert.equal(before.enemy.max,42);
   await tap('turn');await wait(()=>S.enemy?.round===2);
   await tap('turn');await wait(()=>S.enemy?.apex?.warning&&S.enemy.round===3);
   await shot('warning-'+armor);
   assert.equal((await snap()).hp,before.hp,'warning must not yet deal damage');
   await tap('turn');await wait(()=>S.enemy?.round===4);
   const v=await snap();assert.equal(await p.evaluate(()=>Apex33.armor(S.enemy,'body')),0);
   assert.equal(before.hp-v.hp,Math.max(1,14-armor-grit));
   return before.hp-v.hp;
  }
  await p.goto(host+'/index.html');await front('skip');
  const base=await p.evaluate(()=>({...defaults(),zone:'kursk50-hall',x:3,y:9,origin:'guard',run:true,hp:30,xp:84,hunger:0,thirst:0,minute:730,hand:'knife',body:'coat',inventory:{knife:1,coat:1,moscowmap:1,water:3,bread:2,rag:1},flags:{ira:true,ks50Chapter:true},kurskStory50:{main:'public'},kurskFilm50:{seen:{opening:true,public:true},pending:[]},hub34:{marks:45}}));
  await load(base);await go(hall);
  assert.equal((await snap()).campaign24.stations['5.76'],true);
  assert.equal((await snap()).campaign24.stations['7.77'],undefined);
  await talk('tg51-caretaker');assert.match(await p.locator('#panel').innerText(),/Курской/);assert.match(await key('tg51market:water').innerText(),/6 новых рублей/);await bye();
  await go(street);await talk('tg51-notice');await bye();
  await talk('tg51-tags');await bye();await talk('tg51-courier');
  assert.equal(await key('tg51choose:traceReturns').count(),0);
  await tap('tg51choose:markReturns');await bye();await go(hall);await go(vent);
  assert.equal(await p.evaluate(()=>TagRisk51.state(S).resolved),false);
  await talk('tg51-battery');await bye();await talk('tg51-mechanic');await tap('tg51choose:returnBattery');await bye();
  console.log('weak build: direct danger and escape');
  const weak=await heavy();
  assert.ok(weak>=10);
  await tap('tg51evade');await wait(()=>!S.enemy&&!motion);
  assert.equal(await p.evaluate(()=>TagRisk51.state(S).resolved),false);
  await talk('tg51-hazard');assert.equal(await key('tg51risk:tech').isDisabled(),true);assert.equal(await key('tg51risk:trail').isDisabled(),true);
  const t=(await snap()).minute;await tap('tg51risk:guided');
  assert.equal((await snap()).minute,t+36);
  await talk('tg51-recorder');await bye();await go(hall);await talk('tg51-caretaker');
  await tap('tg51choose:public');await talk('tg51-caretaker');
  const cash=await p.evaluate(()=>Economy43.wallet(S));assert.match(await key('tg51market:water').innerText(),/4 новых рубля/);await tap('tg51market:water');
  assert.equal(await p.evaluate(()=>Economy43.wallet(S)),cash-4);await bye();await reopen();await region(hall);
  const a=await snap();assert.equal(a.tagStory51.main,'public');assert.equal(a.tagRisk51.method,'guided');assert.equal(a.tagStory51.sides.battery,'returnBattery');
  await go('kursk50-hall');await go(hall);await go(street);await action('citymap');await wait(()=>CityUI29.active());await p.locator('#moscow29 [data-city29="enter:portal:5.76"]').tap();await region(street);
  console.log('trained build: same robot, less damage, actual skill route');
  const strong={...base,zone:vent,x:7,y:4,origin:'mechanic',grit:3,tech:1,trail:2,hand:'carbine',body:'vest',loaded:{carbine:4},inventory:{...base.inventory,vest:1,carbine:1,cartridges:28}};
  await load(strong);const trained=await heavy();assert.ok(trained<weak-3);
  await tap('tg51evade');await wait(()=>!S.enemy);
  await talk('tg51-hazard');assert.ok(await key('tg51risk:tech').isEnabled());await tap('tg51risk:tech');
  await talk('tg51-recorder');await bye();await go(hall);await go(street);await talk('tg51-notice');await bye();
  await talk('tg51-tags');await bye();await talk('tg51-courier');assert.ok(await key('tg51choose:traceReturns').isEnabled());await tap('tg51choose:traceReturns');await bye();
  await go(hall);await talk('tg51-caretaker');await tap('tg51choose:shift');await talk('tg51-caretaker');
  assert.match(await key('tg51market:rag').innerText(),/4 новых рубля/);await shot('dispatch-shift');
  assert.equal((await snap()).tagStory51.main,'shift');
  console.log('prepared combat resolves without grinding enemy HP');
  await load({...strong,x:7,y:4,hp:44,attributes:{strength:7,agility:8,intuition:7,endurance:7},agility:2,grit:4,perks:['quick','critical']});
  await talk('tg51-hazard');await tap('tg51risk:fight');
  await p.evaluate(()=>{Math.random=()=>.03;});
  let fired=0;
  for(let turn=0;turn<8&&await p.evaluate(()=>!!S.enemy);turn++){
   for(let j=0;j<2&&await p.evaluate(()=>!!S.enemy);j++){
    if(await key('attack').isEnabled()){await tap('attack');fired++;}
    else if(await key('reload').isVisible()&&await key('reload').isEnabled())await tap('reload');
   }
   if(await p.evaluate(()=>!!S.enemy)){const n=(await snap()).enemy.round;await tap('turn');await wait(n=>!S.enemy||S.enemy.round>n,n);}
  }
  assert.ok(fired>=3);assert.equal((await snap()).enemy,null);assert.equal((await snap()).tagRisk51.method,'won');assert.equal((await snap()).parts,2);
  console.log('random encounter: actual resource choice and no reroll');
  const eventFixture=await p.evaluate(b=>{
   const zone='tag51-street';
   for(let seed=0;seed<200;seed++){
    const v={...structuredClone(b),zone,tagEvents51:{seed}};
    const r=TagEvents51.arrival(v,TagWorld51.eventSites[zone]);
    if(r?.id!=='chalk')continue;
    return {...structuredClone(b),zone,x:r.site[0],y:r.site[1],tagEvents51:{seed}};
   }
   return null;
  },base);
  assert.ok(eventFixture);await load(eventFixture);await region(street);
  await talk('tg51-event');await shot('chance-encounter');
  const old=await snap(),id=old.tagEvents51.zones[street].code;
  assert.equal(await key('tg51event:crosscheck').count(),0);
  await reopen();await talk('tg51-event');
  assert.equal((await snap()).tagEvents51.zones[street].code,id);
  await tap('tg51event:exchange');const resolved=await snap();
  assert.equal(resolved.inventory.water,old.inventory.water-1);
  assert.equal(resolved.tagEvents51.leads.lookout,true);
  await reopen();await action('enc42:journal');
  assert.match(await p.locator('#enc42-dialog').innerText(),new RegExp(id));
  assert.deepEqual(errors,[]);assert.deepEqual(bad,[]);
  console.log('PASS landscape 0.51: physical transfer and atlas, legacy progress, both quest outcomes, two side quests and skill choices, fight/retreat/bypass, fixed enemy, real armor and live victory.');
 } catch(e){if(p){await p.screenshot({path:out+'/failed.png'}).catch(()=>{});console.error(await p.evaluate(()=>typeof S==='undefined'?null:({zone:S.zone,xy:[S.x,S.y],hp:S.hp,ap:S.ap,inTalk,enemy:S.enemy,tag:S.tagStory51,risk:S.tagRisk51,log:S.log.slice(0,7)})).catch(()=>null));}throw e;}
 finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1)});
