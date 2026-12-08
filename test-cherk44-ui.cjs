'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');
const {host,serve,instrumentation}=require('./test-v17.cjs');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||'build/chrome-headless-shell-linux64/chrome-headless-shell',args:['--no-sandbox','--autoplay-policy=no-user-gesture-required']});
 let p;const proof=process.env.PROOF||'build/cherk44/proof';fs.mkdirSync(proof,{recursive:true});
 try{
  const path=process.env.ASSET_ROOT||'assets';
  p=await browser.newPage({...devices['Pixel 7'],deviceScaleFactor:1,viewport:{width:915,height:412},screen:{width:915,height:412},reducedMotion:'no-preference'});
  p.setDefaultTimeout(13_000);
  const errors=[],bad=[];
  p.on('pageerror',err=>{errors.push(err.message);console.error(err.stack);});p.on('response',r=>{if(r.status()>=400)bad.push(r.url())});
  await p.addInitScript(instrumentation);await serve(p,()=>path);
  const front=k=>p.locator('[data-front="'+k+'"]:visible').tap();
  const key=k=>p.locator('[data-do="'+k+'"]:visible').first(),tap=k=>key(k).tap();
  const film=p.locator('#film42'),fk=k=>film.locator('[data-film42="'+k+'"]');
  const wait=(fn,arg)=>p.waitForFunction(fn,arg);
  const snap=()=>p.evaluate(()=>structuredClone(S));
  const shot=n=>p.screenshot({path:proof+'/'+n+'.png',scale:'css'});
  const story=()=>p.locator('.console [data-tab="story"]').tap();
  const region=z=>wait(z=>S.zone===z&&!motion&&!S.onMap,z);
  async function load(seed){
   await p.evaluate(s=>{if(Front.playing())Front.fromGame();localStorage.setItem('zero-line-01-v1',JSON.stringify(s));},seed);
   await p.reload();assert.equal(await p.locator('#front').getAttribute('data-page'),'intro');await front('skip');
   await front('load');await front('load:auto');
   await wait(()=>Front.playing()&&Object.values(plates).every(i=>i.complete&&i.naturalWidth));
  }
  async function act(k){if(!(await key(k).isVisible()))await story();await tap(k);}
  async function to(z){await act('go:'+z);await region(z);}
  async function talk(id,next=id){await act('act:'+id);await wait(k=>inTalk===k&&!motion,next);}
  async function roll(id,variant,extra=null){
   await wait(()=>Film42.active());assert.equal(await film.getAttribute('data-scene'),id);
   assert.equal(await film.getAttribute('data-variant'),variant);
   if(extra)await extra();
   await fk('skip').tap();await wait(()=>!Film42.active()||document.querySelector('#film42').dataset.scene!==id,id);
  }
  async function place(seed,id,z){
   const f=await p.evaluate(([s,k,z])=>{s.zone=z;const h=Cherk44.at(s,k);s.x=h.x-(h.sprite?1:0);s.y=h.y;return s;},[seed,id,z]);
   await load(f);await talk(id);
  }
  await p.goto(host+'/index.html');await front('skip');
  const base=await p.evaluate(()=>({...defaults(),x:29,y:11,zone:'east43-yard',hp:45,run:true,origin:'rail',ending:'Ответившие',xp:950,minute:505,parts:2,
    sukhaOutcome:'sealed',red40:{outcome:'public',arrived:true,parcel:'sent',record:true,defeated:true},sokol41:{brief:true,record:true,report:true},
    flags:{ira:true,moscowAtlas29:true},inventory:{moscowmap:1,water:3,bread:2,medkit:2,carbine:1,cartridges:28,vest:1},hand:'carbine',body:'vest',loaded:{carbine:4},
    east43:{outcome:'work',branch:'work',brief:true},hub34:{marks:36,outcome:'public'},enc43:{seed:15,zones:{},leads:{},recent:[]}}));
  await load({...base,east43:{brief:true}});
  await story();assert.ok(await key('go:cherk44-street').isDisabled());
  await load(base);await to('cherk44-street');await shot('01-street');
  assert.equal((await snap()).campaign24.stations['1.155'],undefined);
  await act('citymap');await wait(()=>CityTravel30.active()&&CityUI29.active());
  await p.locator('#moscow29 [data-city29="enter:portal:1.155"]').tap();await region('cherk44-street');
  assert.equal((await snap()).campaign24.stations['1.155'],undefined);
  await to('cherk44-platform');
  await wait(()=>__voice.some(a=>a.id==='metro_cherk44_platform'));await shot('02-platform');
  assert.equal((await snap()).campaign24.stations['1.155'],true);
  const geography=await p.evaluate(()=>{
   const count=(b,f)=>{let n=0;for(let x=b.minX;x<=b.maxX;x++)for(let y=b.minY;y<=b.maxY;y++)if(f(x,y))n++;return n;};
   return Cherk44.ids.map(zone=>[zone,count(Cherk44.bounds(),(x,y)=>Cherk44.floor(zone,x,y)),
     new Set([480,1240].flatMap(minute=>Cherk44.points({...S,zone,minute}).filter(p=>p.sprite&&!p.event43).map(p=>p.a))).size]);
  });
  assert.ok(geography.every(([z,n])=>n>600),JSON.stringify(geography));assert.ok(geography.reduce((n,r)=>n+r[2],0)>=21);
  const stage=await snap();
  await talk('ch44-selim');await wait(()=>__voice.some(a=>a.id==='ch44_selim'));await tap('ch44:claim');
  assert.equal((await snap()).parts,3); assert.equal(await key('ch44:claim').count(),0);
  await talk('ch44-doc');await wait(()=>__voice.some(a=>a.id==='ch44_doc'));await tap('ch44:medicine');
  await wait(()=>!document.getElementById('cherk-clock44').hidden);
  assert.match(await p.locator('#cherk-clock44').innerText(),/АПТЕЧКА · 22 мин/);
  const med=await snap();await timeoutTest();await shot('03-medicine');
  async function timeoutTest(){await p.waitForTimeout(500);assert.equal((await snap()).minute,med.minute);}
  await to('cherk44-street');await talk('ch44-patient');await tap('ch44:treat');
  await roll('aid','onTime',async()=>{await wait(()=>__voice.some(a=>a.id==='ch44_aidon'));await shot('04-med-ok');});
  assert.equal((await snap()).inventory.medkit,1);assert.equal((await snap()).hub34.marks,48);
  await to('cherk44-platform');await talk('ch44-rus');await tap('ch44:start');
  await roll('cherkintro','listen',async()=>{await wait(()=>__voice.some(a=>a.id==='ch44_intro1'));await shot('05-intro');});
  assert.match(await p.locator('#cherk-clock44').innerText(),/ОКНО СВЯЗИ/);
  await to('cherk44-relay');await shot('06-relay');
  await talk('ch44-console');assert.ok(await key('ch44:both').isDisabled());await talk('ch44-reserve');await tap('ch44:fit');
  await talk('ch44-console');assert.ok(await key('ch44:both').isEnabled());await tap('ch44:both');
  await to('cherk44-platform');await talk('ch44-rus');await tap('ch44:report');
  await roll('cherkfinal','both',async()=>{await wait(()=>__voice.some(a=>a.id==='ch44_final0'));await shot('07-good');});
  let s=await snap();assert.equal(s.cherk44.done,true);assert.equal(s.campaign24.quests.east_buffer,true);assert.equal(s.campaign24.signalSent,false);assert.equal(s.hub34.marks,80);
  // An old savable briefing cannot reroll its expiry; both clocks expire while away.
  const overdue={...stage,minute:med.minute+49,east43:{...stage.east43,outcome:'fight'},cherk44:{brief:true,until:med.minute+48,medicine:'accepted',medicineUntil:med.minute+22}};
  await load(overdue);assert.equal((await snap()).cherk44.relay,'lost');assert.equal((await snap()).cherk44.medicine,'late');
  assert.ok(await p.evaluate(()=>!!Cherk44.at(S,'ch44-oleghall')));
  await talk('ch44-doc');await tap('ch44:acklate');await roll('aid','late',async()=>{await wait(()=>__voice.some(a=>a.id==='ch44_aidlate'));await shot('08-med-late');});
  await talk('ch44-rus');assert.ok(await key('ch44:report').isDisabled());
  await to('cherk44-street');await talk('ch44-sketch');
  assert.equal((await snap()).cherk44.trace,true);await to('cherk44-platform');await talk('ch44-rus');
  await tap('ch44:report');
  await roll('cherkfinal','lost',async()=>{
   await wait(()=>document.querySelector('#film42').dataset.shot==='2');
   await wait(()=>__voice.some(a=>a.id==='ch44_final_lost'));await shot('09-recovery');
  });
  s=await snap();assert.equal(s.cherk44.done,true);assert.equal(s.campaign24.quests.east_buffer,true);assert.equal(s.hub34.marks,36);
  for(const branch of ['tape','people']){
   await place({...stage,cherk44:{brief:true,until:stage.minute+48,medicine:'off'}},'ch44-console','cherk44-relay');
   await tap('ch44:'+branch);await to('cherk44-platform');await talk('ch44-rus');await tap('ch44:report');await roll('cherkfinal',branch);
   s=await snap();assert.equal(s.cherk44.relay,branch);assert.equal(s.hub34.marks,branch==='tape'?54:58);
   assert.equal(await p.evaluate(()=>!!Cherk44.at(S,'ch44-ref')),branch==='people');
  }
  await story();await tap('film42:archive');
  for(const branch of ['tape','people','both','lost'])assert.ok(await fk('replay:cherkfinal:'+branch).isEnabled());
  for(const branch of ['onTime','late'])assert.ok(await fk('replay:aid:'+branch).isEnabled());
  assert.ok(await fk('replay:cherkintro:listen').isEnabled());await shot('10-album');
  await fk('album-back').tap();
  // Seed the already-drawn local scene to check persistence, player choice and shared journal.
  const scene=await p.evaluate(s=>{
   s.zone=Cherk44.street;s.enc43={seed:131,zones:{},leads:{},recent:[]};Cherk44.arrival(s);const at=Encounters43.current(s).site;s.x=at[0];s.y=at[1]+1;return s;
  },stage);
  await load(scene);await talk('east43-encounter');await shot('11-encounter');
  const code=await p.evaluate(()=>Encounters43.current(S).code);await load(await snap());
  await talk('east43-encounter');assert.equal(await p.evaluate(()=>Encounters43.current(S).code),code);
  await tap('enc43:pass');await story();await tap('enc42:journal');assert.match(await p.locator('#enc42-dialog').innerText(),new RegExp(code));
  assert.deepEqual(errors,[]);assert.deepEqual(bad,[]);
  console.log('PASS 0.44 packaged mobile UI: access gates, physical city entrance, 3 wide maps, inherited faction benefits, medicine success and deadline, all 4 endings, real recovery after failure, camera/audio, 7 album variants, local event persistence and journal.');
 }catch(e){if(p){await p.screenshot({path:proof+'/failed.png'}).catch(()=>{});console.error(await p.evaluate(()=>({zone:typeof S==='undefined'?'BOOT':S.zone,inTalk:typeof inTalk==='undefined'?null:inTalk,position:[S.x,S.y],hp:S.hp,cherk:S.cherk44,film:S.film42,log:S.log.slice(0,7)})).catch(()=>null));}throw e;}
 finally{await browser.close();}
})().catch(err=>{console.error(err);process.exit(1)});
