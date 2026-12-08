'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');
const {host,serve,instrumentation}=require('./test-v17.cjs');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||'build/chrome-headless-shell-linux64/chrome-headless-shell',args:['--no-sandbox','--autoplay-policy=no-user-gesture-required']});
 let p;const proof=process.env.PROOF||'build/film42/proof';fs.mkdirSync(proof,{recursive:true});
 try{
  const path=process.env.ASSET_ROOT||'assets';
  p=await browser.newPage({...devices['Pixel 7'],deviceScaleFactor:1,viewport:{width:915,height:412},screen:{width:915,height:412},reducedMotion:'reduce'});
  p.setDefaultTimeout(9500);
  const errors=[],bad=[];
  p.on('pageerror',err=>{errors.push(err.message);console.error(err.stack);});p.on('response',r=>{if(r.status()>=400)bad.push(r.url())});
  await p.addInitScript(instrumentation);await serve(p,()=>path);
  const front=k=>p.locator('[data-front="'+k+'"]:visible').tap();
  const key=k=>p.locator('[data-do="'+k+'"]:visible').first(),tap=k=>key(k).tap();
  const film=p.locator('#film42'),fk=k=>film.locator('[data-film42="'+k+'"]'),f=k=>fk(k).tap();
  const wait=(fn,arg)=>p.waitForFunction(fn,arg);
  const snap=()=>p.evaluate(()=>structuredClone(S));
  const shot=n=>p.screenshot({path:proof+'/'+n+'.png',scale:'css'});
  const story=()=>p.locator('.console [data-tab="story"]').tap();
  const visible=(id,phase)=>wait(([id,phase])=>Film42.active()&&document.querySelector('#film42').dataset.scene===id&&(!phase||document.querySelector('#film42').dataset.phase===phase),[id,phase]);
  async function load(seed){
   await p.evaluate(s=>{if(Front.playing())Front.fromGame();localStorage.setItem('zero-line-01-v1',JSON.stringify(s));},seed);
   await p.reload();await front('skip');await front('load');await front('load:auto');
   await wait(()=>Front.playing()&&Object.values(plates).every(i=>i.complete&&i.naturalWidth));
  }
  async function create(){
   await front('play');await front('preset:instinct');
   for(const k of ['agility','medicine','melee'])await front('special:'+k);
   await front('deploy');await visible('wake','lead');
  }
  async function closeFilm(){
   await f('skip');await wait(()=>!Film42.active());
  }
  async function speakIra(){
   await tap('go:station');await wait(()=>S.zone==='station'&&!motion);
   await story();await tap('act:ira');await wait(()=>inTalk==='ira'&&!motion);
  }
  await p.goto(host+'/index.html');
  assert.equal(await p.locator('#front').getAttribute('data-page'),'intro');
  await front('skip');await create();
  assert.equal((await snap()).zone,'square');assert.equal(await p.locator('.shell').evaluate(el=>el.inert),true);
  assert.equal(await film.getAttribute('data-shot'),'1');
  await wait(()=>__voice.some(x=>x.id==='film42_dawn'&&x.a.currentTime>.04));await shot('01-dawn');
  await f('pause');let elapsed=await film.locator('progress').evaluate(el=>el.value);await p.waitForTimeout(330);
  assert.equal(await film.locator('progress').evaluate(el=>el.value),elapsed);
  await f('pause');await wait(()=>document.querySelector('#film42').dataset.shot==='2');
  await wait(()=>__voice.some(x=>x.id==='film42_knock'&&x.a.currentTime>.04));
  await f('skip');await visible('wake','choose');assert.match(await film.innerText(),/Ответить по рации/);
  await shot('02-choice');
  await f('pick:answer');await visible('wake','end');
  assert.equal(await film.getAttribute('data-variant'),'answer');
  await wait(()=>__voice.some(x=>x.id==='film42_open_answer'));
  await p.waitForTimeout(430);await shot('03-lamp');
  // The pending choice and animation survive a reload; completion goes into the album once.
  const interrupted=await snap();assert.equal(interrupted.film42.opening,'answer');
  await load(interrupted);await visible('wake','end');
  assert.equal(await film.getAttribute('data-variant'),'answer');await closeFilm();
  const first=await snap();assert.equal(first.film42.seen['wake:answer'],true);assert.equal(first.film42.pending,undefined);
  await speakIra();assert.equal((await snap()).inventory.rag,1);
  assert.match(await p.locator('#panel').innerText(),/Так это ты ответил/);
  await wait(()=>__voice.some(x=>x.id==='film42_ira_answer'));assert.ok(await key('act:favor').isEnabled());
  await shot('04-ira');await p.evaluate(()=>handleGameBack());await story();await tap('act:ira');
  assert.equal((await snap()).inventory.rag,1);
  await p.evaluate(()=>Front.fromGame());await create();
  await p.evaluate(()=>handleAppVisibility(false));assert.equal(await fk('pause').innerText(),'Продолжить');
  await p.evaluate(()=>handleAppVisibility(true));await f('skip');await visible('wake','choose');
  await f('pick:quiet');await wait(()=>__voice.some(x=>x.id==='film42_open_quiet'));
  assert.equal(await fk('pause').innerText(),'Пауза');assert.equal(await film.getAttribute('data-paused'),'false');
  await p.waitForTimeout(430);await shot('05-silence');await closeFilm();
  await story();await tap('film42:archive');assert.equal(await film.getAttribute('data-mode'),'album');
  assert.ok(await fk('replay:wake:answer').isEnabled());assert.ok(await fk('replay:wake:quiet').isEnabled());assert.ok(await fk('replay:relay:quiet').isDisabled());
  await shot('06-library');
  const before=await snap();await f('replay:wake:answer');await visible('wake','lead');
  await f('skip');await wait(()=>document.querySelector('#film42').dataset.mode==='album');
  await f('album-back');assert.deepEqual((await snap()).film42,before.film42);
  await speakIra();assert.equal((await snap()).inventory.water,1);
  assert.match(await p.locator('#panel').innerText(),/не дождалась ответа/);
  const current=await snap();
  const relay={...current,zone:'relay',x:3,y:1,seen:{...current.seen,relay:true},flags:{...current.flags,ira:true,rat:true,valve:true,radio:true}};
  await load(relay);await story();await tap('act:reply');await visible('relay','lead');
  let s=await snap();assert.equal(s.ending,'Ответившие');
  await wait(()=>document.querySelector('#film42').dataset.shot==='2');
  await wait(()=>__voice.some(x=>x.id==='film42_relay_answer'&&x.a.currentTime>.04));
  await shot('07-relay-answer');await closeFilm();
  s=await snap();assert.equal(s.film42.seen['relay:answer'],true);assert.equal(s.campaign24.quests.prologue,true);
  await load(relay);await story();await tap('act:silent');await visible('relay','lead');
  assert.equal((await snap()).ending,'Тишина');
  await wait(()=>document.querySelector('#film42').dataset.shot==='2');
  await wait(()=>__voice.some(x=>x.id==='film42_relay_quiet'&&x.a.currentTime>.04));
  await shot('08-relay-quiet');await closeFilm();
  const late={...first,zone:'sokol41',x:21,y:19,ending:'Ответившие',red40:{outcome:'quiet',arrived:true,parcel:'sent'},sokol41:{brief:true,record:true}};
  await load(late);await story();await tap('act:sok-sokol');await wait(()=>inTalk==='sok-sokol'&&!motion);await tap('sok41:report');await visible('sokol','lead');
  assert.equal(await film.getAttribute('data-variant'),'quiet');await wait(()=>document.querySelector('#film42').dataset.shot==='2');
  await shot('09-sokol-quiet');await closeFilm();
  s=await snap();assert.equal(s.sokol41.report,true);assert.equal(s.film42.seen['sokol:quiet'],true);assert.equal(s.campaign24.signalSent,false);
  const old=structuredClone(late);delete old.film42;await load(old);assert.equal(await p.evaluate(()=>Film42.active()),false);
  assert.deepEqual(errors,[]);assert.deepEqual(bad,[]);
  console.log('PASS 0.42 cinematics: cold intro retained; creator, both wake choices, voice, pause/back, pending save, Ira rewards and key, both relay end variants, Sokol consequence, replay-only local album and legacy save.');
 }catch(e){if(p){await p.screenshot({path:proof+'/failed.png'}).catch(()=>{});console.error(await p.evaluate(()=>({zone:typeof S==='undefined'?'BOOT':S.zone,inTalk:typeof inTalk==='undefined'?null:inTalk,film:typeof S==='undefined'?null:S.film42,opening:document.querySelector('#film42')?.dataset,log:typeof S==='undefined'?null:S.log.slice(0,5)})).catch(()=>null));}throw e;}
 finally{await browser.close();}
})().catch(err=>{console.error(err);process.exit(1)});
