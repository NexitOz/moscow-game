'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');
const {host,serve,instrumentation}=require('./test-v17.cjs');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||'build/chrome-headless-shell-linux64/chrome-headless-shell',args:['--no-sandbox','--autoplay-policy=no-user-gesture-required']});
 let p;const proof=process.env.PROOF||'build/district48/ui';fs.mkdirSync(proof,{recursive:true});
 try {
  const root=process.env.ASSET_ROOT||'assets';
  p=await browser.newPage({...devices['Pixel 7'],deviceScaleFactor:1,viewport:{width:915,height:412},screen:{width:915,height:412},reducedMotion:'no-preference'});
  p.setDefaultTimeout(15500);
  const errors=[],bad=[];
  p.on('pageerror',err=>{errors.push(err.message);console.error(err.stack);});p.on('response',r=>{if(r.status()>=400)bad.push(r.url())});
  await p.addInitScript(instrumentation);await serve(p,()=>root);
  const front=k=>p.locator('[data-front="'+k+'"]:visible').tap();
  const key=k=>p.locator('[data-do="'+k+'"]:visible').first(),tap=k=>key(k).tap();
  const wait=(fn,arg)=>p.waitForFunction(fn,arg);const story=()=>p.locator('.console [data-tab="story"]').tap();
  const snap=()=>p.evaluate(()=>structuredClone(S));const shot=n=>p.screenshot({path:proof+'/'+n+'.png',scale:'css'});
  const region=z=>wait(z=>S.zone===z&&!motion&&!S.onMap,z);
  async function load(seed){
   await p.evaluate(s=>{if(Front.playing())Front.fromGame();localStorage.setItem('zero-line-01-v1',JSON.stringify(s));},seed);
   await p.reload();assert.equal(await p.locator('#front').getAttribute('data-page'),'intro');await front('skip');
   await front('load');await front('load:auto');
   await wait(()=>Front.playing()&&Object.values(plates).every(i=>i.complete&&i.naturalWidth));
   await p.evaluate(()=>{Math.random=()=>.99;});
  }
  async function act(k){if(!(await key(k).isVisible()))await story();await tap(k);}
  async function to(z){console.log('go',z);await act('go:'+z);await region(z);}
  async function talk(id){console.log('talk',id);await act('act:'+id);await wait(k=>inTalk===k&&!motion,id);}
  const bye=()=>tap('act:dismiss');
  await p.goto(host+'/index.html');await front('skip');
  const basic=await p.evaluate(()=>({...defaults(),zone:'prospekt',x:3,y:4,origin:'rail',ending:'Ответившие',hp:30,run:true,minute:505,inventory:{water:2,bread:2,rag:1,moscowmap:1},flags:{ira:true,rat:true,valve:true,chapterReport:true},chapterResolution:'warm',hub34:{marks:60,outcome:'public'},seen:{square:true,station:true,prospekt:true},startJobs46:{flags:{},outcomes:{medicine:'medicineHand'},leads:{}}}));
  await load(basic);assert.equal(await p.evaluate(()=>World.gates.prospekt.some(p=>p.a==='go:vdnh')),false);
  await to('mir-passage');assert.ok(!(await snap()).campaign24.stations['6.120']);await shot('01-transfer');
  await talk('mirguard');await wait(()=>__voice.some(a=>a.id==='mir48_raya'));await bye();await talk('mirtrace');await bye();await talk('mirboard');await bye();
  await to('mir-orange');assert.equal((await snap()).campaign24.stations['6.120'],true);await shot('02-orange');
  await talk('mirsample');await bye();await talk('mirdispatch');await tap('mirresolve:runners');await bye();
  await to('mir-garden');assert.ok(await key('go:surfaceprospekt').isDisabled());await shot('03-courtyard');
  await talk('mirvendor');assert.match(await p.locator('#panel').innerText(),/передатчик там стих/);assert.match(await p.locator('#panel').innerText(),/Вера приняла ведомость лично/);await bye();
  await talk('mirledger');await bye();await talk('mirterms');await tap('mirresolve:commonStock');await bye();await act('act:mirstock48');await wait(()=>S.flags.mir48PublicRation===true);
  await talk('mirgate');await tap('mirresolve:openGarden');await bye();
  await to('surfaceprospekt');await to('mir-garden');await to('mir-orange');const t=await snap();await to('vdnh');
  let s=await snap();assert.equal(s.flags.mir48Received,true);assert.equal(s.inventory.water,t.inventory.water+1);
  assert.equal(s.campaign24.stations['6.126'],undefined,'Walking past closed platforms must not count as a visit');
  // Public transit and a completely optional 18+ door. No wallet mutation merely by arriving.
  const town={...basic,zone:'turg34',x:13,y:14,minute:1230,sukhaOutcome:'sealed',seen:{...basic.seen,turg34:true}};
  await load(town);await to('kitay48-platform');await wait(()=>__voice.some(a=>a.id==='metro_kitay48'));await shot('04-kitay-platform');
  s=await snap();assert.equal(s.campaign24.stations['6.50'],true);assert.equal(s.campaign24.stations['7.51'],undefined);
  await to('kitay48-market');await shot('05-kitay-market');await talk('k48-food');
  assert.match(await key('market48:bread').innerText(),/4 новых рубля/);await tap('market48:bread');await bye();
  assert.equal((await snap()).hub34.marks,56);
  await act('go:kitay48-lantern');await wait(()=>inTalk==='l48entry');assert.equal((await snap()).zone,'kitay48-market');
  await bye();assert.equal((await snap()).hub34.marks,56);
  await act('go:kitay48-lantern');await wait(()=>inTalk==='l48entry');await tap('l48entry:enter-offers');await region('kitay48-lantern');await shot('06-lanterns');
  await talk('l48-mira');await tap('l48:dance');await wait(()=>lanternNode48==='quote-dance');
  assert.equal((await snap()).hub34.marks,56);await tap('l48:pay');await wait(()=>inTalk==='l48scene');
  assert.match(await p.locator('.district48-interlude').innerText(),/Мира/);await shot('07-stage');await tap('l48:scene-close');
  assert.equal((await snap()).hub34.marks,42);
  await talk('l48-lada');await tap('l48:private');assert.match(await p.locator('.district48-card').innerText(),/за кадром/);
  await tap('l48:pay');await wait(()=>inTalk==='l48scene');assert.match(await p.locator('.district48-interlude').innerText(),/Затемнение/);
  await tap('l48:scene-close');assert.equal((await snap()).hub34.marks,14);
  await talk('l48-seva');await tap('l48:stop-all');assert.equal((await snap()).lantern48.offerMode,'blocked');await bye();
  await talk('l48-manager');await tap('l48:work');await tap('l48:accept-work');await bye();
  await to('kitay48-market');await talk('l48-market-copy');await bye();await to('kitay48-platform');await talk('l48-platform-copy');await bye();
  await to('kitay48-street');await shot('08-street');
  await act('citymap');await wait(()=>CityUI29.active()&&CityTravel30.active());await p.locator('#moscow29 [data-city29="enter:portal:6.50"]').tap();await region('kitay48-street');
  await to('kitay48-platform');await to('kitay48-market');await act('go:kitay48-lantern');await wait(()=>inTalk==='l48entry');
  assert.equal(await key('l48entry:enter-offers').isVisible(),false);await tap('l48entry:enter');await region('kitay48-lantern');
  await talk('l48-manager');await tap('l48:work');await tap('l48:publish');await bye();
  s=await snap();assert.equal(s.hub34.marks,28);assert.equal(s.lantern48.docket.result,'publish');
  await load(s);await talk('l48-lada');assert.equal(await key('l48:private').isVisible(),false);await bye();
  await to('kitay48-market');await talk('k48-food');assert.match(await key('market48:bread').innerText(),/3 новых рубля/);await bye();
  // Morning closes nightlife actors, never the main gates or market.
  await load({...s,zone:'kitay48-market',x:13,y:-2,minute:525,startJobs46:undefined});
  await act('go:kitay48-lantern');await wait(()=>inTalk==='l48entry');await tap('l48entry:enter');await region('kitay48-lantern');await story();assert.equal(await key('act:l48-mira').isVisible(),false);await to('kitay48-market');
  const sample=await p.evaluate(s=>{
   for(let i=0;i<4096;i++){
    const t={...structuredClone(s),x:3,y:4,mirEvents48:{seed:i}};
    const r=MirEvents48.arrival(t,[[4,4]]);
    if(r?.id==='cups')return t;
   }
   return null;
  },basic);
  assert.ok(sample);await load(sample);await talk('mir48-event');
  const code=await p.evaluate(()=>MirEvents48.current(S).code);await load(await snap());await talk('mir48-event');
  await tap('mirEvent48:carry');assert.equal(await p.evaluate(()=>MirEvents48.route(S).leads.supply),true);
  await act('enc42:journal');assert.match(await p.locator('#enc42-dialog').innerText(),new RegExp(code));
  assert.deepEqual(errors,[]);assert.deepEqual(bad,[]);
  console.log('PASS 0.48 mobile APK: real line transfer, optional shortcut, past choices, VD linkage, separate station visits, adult exit and consent, priced optional scenes, persistent refusal, daylight shift, docket affecting real market cost and atlas portal.');
 } catch(e) {if(p){await p.screenshot({path:proof+'/failed.png'}).catch(()=>{});console.error(await p.evaluate(()=>({zone:typeof S==='undefined'?'BOOT':S.zone,inTalk:typeof inTalk==='undefined'?null:inTalk,position:[S.x,S.y],hp:S.hp,flags:S.flags,prospect:S.prospect48,lantern:S.lantern48,minute:S.minute,log:S.log.slice(0,7)})).catch(()=>null));}throw e;}
 finally{await browser.close();}
})().catch(err=>{console.error(err);process.exit(1)});
