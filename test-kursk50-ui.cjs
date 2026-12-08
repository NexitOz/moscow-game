'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');
const {host,serve,instrumentation}=require('./test-v17.cjs');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||'build/chrome-headless-shell-linux64/chrome-headless-shell',args:['--no-sandbox','--autoplay-policy=no-user-gesture-required']});
 let p;const proof=process.env.PROOF||'build/night50/qa/ui';fs.mkdirSync(proof,{recursive:true});
 try {
  const root=process.env.ASSET_ROOT||'assets';
  p=await browser.newPage({...devices['Pixel 7'],deviceScaleFactor:1,viewport:{width:915,height:412},screen:{width:915,height:412},reducedMotion:'no-preference'});
  p.setDefaultTimeout(15500);
  const errors=[],bad=[];
  p.on('pageerror',err=>{errors.push(err.message);console.error(err.stack);});p.on('response',r=>{if(r.status()>=400)bad.push(r.url())});
  await p.addInitScript(instrumentation);await serve(p,()=>root);
  const front=k=>p.locator('[data-front="'+k+'"]:visible').tap();
  const key=k=>p.locator('[data-do="'+k+'"]:visible').first(),tap=k=>key(k).tap();
  const watch=(fn,arg)=>p.waitForFunction(fn,arg);const story=()=>p.locator('.console [data-tab="story"]').tap();
  const snap=()=>p.evaluate(()=>structuredClone(S));const shot=n=>p.screenshot({path:proof+'/'+n+'.png',scale:'css'});
  const region=z=>watch(z=>S.zone===z&&!motion&&!S.onMap,z);
  async function load(seed){
   await p.evaluate(s=>{if(Front.playing())Front.fromGame();localStorage.setItem('zero-line-01-v1',JSON.stringify(s));},seed);
   await p.reload();assert.equal(await p.locator('#front').getAttribute('data-page'),'intro');await front('skip');
   await front('load');await front('load:auto');
   await watch(()=>Front.playing()&&Object.values(plates).every(i=>i.complete&&i.naturalWidth));
  }
  async function act(k){if(!(await key(k).isVisible()))await story();await tap(k);}
  async function to(z){console.log('go',z);await act('go:'+z);await region(z);}
  async function talk(id){console.log('talk',id);await act('act:'+id);await watch(k=>inTalk===k&&!motion,id);}
  const bye=()=>tap('act:dismiss');
  async function film(k){
   await watch(k=>KurskFilm50.active()&&q('#film42').dataset.scene==='kursk50-'+k,k);
   await shot('film-'+k);
   await p.locator('[data-kurskfilm50="skip"]').tap();
   await watch(()=>!KurskFilm50.active()&&!q('.shell').inert);
  }
  await p.goto(host+'/index.html');await front('skip');
  const basic=await p.evaluate(()=>({...defaults(),zone:'kursk50-street',x:2,y:12,origin:'rail',ending:'Ответившие',hp:30,run:true,minute:505,inventory:{water:2,bread:2,rag:1,moscowmap:1,coat:1,knife:1},hand:'knife',body:'coat',flags:{ira:true,rat:true,valve:true,chapterReport:true},chapterResolution:'warm',hub34:{marks:60,outcome:'public'},seen:{square:true,station:true,'kursk50-street':true}}));
  await load(basic);assert.ok(!(await snap()).campaign24.stations['5.71']);await shot('01-street');
  // From the exterior, the travel UI returns to the real independent street and never counts a descent.
  await act('citymap');await watch(()=>CityUI29.active()&&CityTravel30.active());
  await p.locator('#moscow29 [data-city29="enter:portal:5.71"]').tap();await region('kursk50-street');
  assert.equal((await snap()).campaign24.stations['5.71'],undefined);
  await talk('ks50-board');await bye();
  await talk('ks50-broker');const old=await key('ksMarket50:water').innerText();assert.match(old,/6 новых рублей/);await bye();
  await to('kursk50-hall');await film('opening');
  const arrived=await snap();assert.equal(arrived.campaign24.stations['5.71'],true);
  assert.equal(arrived.campaign24.stations['3.70'],undefined);
  assert(await key('ks50-short-yard').isDisabled());
  await talk('ks50-dispatcher');await watch(()=>__voice.some(a=>a.id==='ks50_nika_intro'));await bye();await shot('02-hall');
  await to('kursk50-yard');await talk('ks50-ledger');await bye();await shot('03-yard');
  await to('kursk50-hall');await talk('ks50-dispatcher');const before=await snap();
  await tap('ks50choose:public');await film('public');
  const a=await snap();assert.equal(a.kurskStory50.main,'public');assert.equal(a.inventory.water,before.inventory.water+2);
  assert(await key('ks50-short-yard').isDisabled());
  await to('kursk50-street');await talk('ks50-broker');assert.match(await key('ksMarket50:water').innerText(),/5 новых рублей/);
  const coins=(await snap()).hub34.marks;
  await tap('ksMarket50:water');assert.equal((await snap()).hub34.marks,coins-5);await bye();
  await talk('ks50-lamps');await bye();await talk('ks50-broker');await tap('ks50choose:marked');assert.match(await key('ksMarket50:water').innerText(),/4 новых рубля/);await bye();
  await to('kursk50-hall');await talk('ks50-cabinet');await bye();await talk('ks50-medic');await tap('ks50choose:clinicBox');await bye();
  await to('kursk50-yard');await talk('ks50-tags');await bye();await talk('ks50-loader');await tap('ks50choose:quietLabels');await bye();
  const publicSave=await snap();await load(publicSave);
  assert((await snap()).kurskStory50.sides.medicine==='clinicBox');
  assert(await p.evaluate(()=>!KurskFilm50.active()));
  await to('kursk50-hall');assert(await p.evaluate(()=>!KurskFilm50.active()));await to('kursk50-street');
  // Same unfinished save, but now beyond its original deadline. Read the failure and recover the real paper.
  await load({...before,minute:before.kurskStory50.deadline+3});
  await talk('ks50-dispatcher');assert.match(await p.locator('#panel').innerText(),/Старая подпись/);
  assert.equal(await key('ks50choose:public').count(),0);await bye();
  await to('kursk50-yard');await talk('ks50-ledger');await tap('ks50choose:renew');await bye();
  await to('kursk50-hall');await talk('ks50-dispatcher');await tap('ks50choose:contract');await film('contract');
  assert.equal((await snap()).kurskStory50.main,'contract');
  await tap('ks50-short-yard');await region('kursk50-yard');assert.equal(await p.evaluate(()=>S.x===4&&S.y===0),true);
  await to('kursk50-street');await act('citymap');await watch(()=>CityUI29.active());await shot('04-atlas');
  assert.deepEqual(errors,[]);assert.deepEqual(bad,[]);
  console.log('PASS 0.50 mobile route: real atlas surface entry and correct line, all three open floors, cinematics and current bank, stalls with tested prices and items, three side jobs, sealed optional shortcut, persistent public or late contract, route back.');
 } catch(e) {if(p){await p.screenshot({path:proof+'/failed.png'}).catch(()=>{});console.error(await p.evaluate(()=>({zone:typeof S==='undefined'?'BOOT':S.zone,inTalk:typeof inTalk==='undefined'?null:inTalk,position:[S.x,S.y],hp:S.hp,flags:S.flags,kursk:S.kurskStory50,film:S.kurskFilm50,minute:S.minute,log:S.log.slice(0,7)})).catch(()=>null));}throw e;}
 finally{await browser.close();}
})().catch(err=>{console.error(err);process.exit(1)});
