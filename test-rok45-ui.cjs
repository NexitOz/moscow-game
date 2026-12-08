'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');
const {host,serve,instrumentation}=require('./test-v17.cjs');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||'build/chrome-headless-shell-linux64/chrome-headless-shell',args:['--no-sandbox','--autoplay-policy=no-user-gesture-required']});
 let p;const proof=process.env.PROOF||'build/rok45/ui';fs.mkdirSync(proof,{recursive:true});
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
  async function cut(id,branch,check=null){
   await wait(()=>Film42.active());assert.equal(await film.getAttribute('data-scene'),id);
   assert.equal(await film.getAttribute('data-variant'),branch);
   if(check)await check();
   await fk('skip').tap();await wait(()=>!Film42.active());
  }
  async function pointSeed(s,id,zone){return await p.evaluate(([s,id,z])=>{
   s.zone=z;const h=Rok45.at(s,id);s.x=h.x-(h.sprite?1:0);s.y=h.y;return s;
  },[s,id,zone]);}
  await p.goto(host+'/index.html');await front('skip');
  const base=await p.evaluate(()=>({...defaults(),x:29,y:11,zone:'cherk44-street',hp:40,run:true,origin:'rail',ending:'Ответившие',xp:950,minute:505,parts:2,
    sukhaOutcome:'sealed',red40:{outcome:'public',arrived:true,parcel:'sent',record:true,defeated:true},sokol41:{brief:true,record:true,report:true},
    flags:{ira:true,moscowAtlas29:true},inventory:{moscowmap:1,water:3,bread:2,rag:2,medkit:2,carbine:1,cartridges:28,vest:1},hand:'carbine',body:'vest',loaded:{carbine:4},
    east43:{outcome:'work',branch:'work',brief:true},cherk44:{brief:true,done:true,relay:'lost'},hub34:{marks:36,outcome:'public'},
    rok45:{side:{},reputation:{},stock:{}},rokEvents45:{seed:15,zones:{},leads:{},recent:[]}}));
  await load({...base,cherk44:{brief:true,relay:'lost'}});
  await story();assert.ok(await key('go:rok45-street').isDisabled());
  await load(base);await to('rok45-street');await shot('01-street');
  assert.equal((await snap()).campaign24.stations['1.148'],undefined);
  await act('citymap');await wait(()=>CityTravel30.active()&&CityUI29.active());
  await p.locator('#moscow29 [data-city29="enter:portal:1.148"]').tap();await region('rok45-street');
  assert.equal((await snap()).campaign24.stations['1.148'],undefined);
  await to('rok45-market');await wait(()=>__voice.some(a=>a.id==='metro_rok45_market'));await shot('02-platform');
  assert.equal((await snap()).campaign24.stations['1.148'],true);
  const geography=await p.evaluate(()=>{
   const count=(b,f)=>{let n=0;for(let x=b.minX;x<=b.maxX;x++)for(let y=b.minY;y<=b.maxY;y++)if(f(x,y))n++;return n;};
   return Rok45.ids.map(zone=>count(Rok45.bounds(),(x,y)=>Rok45.floor(zone,x,y)));
  });
  assert.equal(geography.length,5);assert.ok(geography.every(n=>n>600),JSON.stringify(geography));
  await act('r45board');
  assert.equal(await p.locator('.rok-journal45 article').count(),6);
  await shot('03-side-journal');await tap('act:dismiss');
  await talk('r45-fore');await wait(()=>__voice.some(a=>a.id==='rok45_fore'));
  assert.match(await p.locator('#panel').innerText(),/закрыли эфир/);
  const start=await snap();
  await talk('r45-vendor');await tap('r45:water-start');
  await to('rok45-street');await talk('r45-courier');await tap('r45:letter-start');
  await to('rok45-loop');await shot('04-loop');
  await talk('r45-mechanic');await tap('r45:lights-start');
  await act('act:r45-rationsbox');await wait(()=>S.rok45.side.water==='found'&&!motion);
  await story();assert.ok(await key('go:rok45-pass').isDisabled());
  await to('rok45-street');await talk('r45-lampbox');assert.equal((await snap()).rok45.lampParts,true);
  await to('rok45-loop');await talk('r45-mechanic');await tap('r45:lights-finish');await to('rok45-pass');await shot('05-passage');
  await talk('r45-route');const transit=await snap();assert.equal(transit.rok45.docket,true);
  await to('rok45-loop');await to('rok45-street');await to('rok45-market');await to('rok45-clinic');await shot('06-clinic');
  await talk('r45-doc');await tap('r45:water-clinic');await talk('r45-package');
  await to('rok45-market');await talk('r45-sister');await tap('r45:letter-return');
  await cut('rokletter','given',async()=>{await wait(()=>__voice.some(a=>a.id==='rok45_film_letter'));await shot('07-letter-delivered');});
  assert.equal((await snap()).rok45.witness,true);
  await talk('r45-fore');await tap('r45:common');
  await cut('rokfinal','common',async()=>{await wait(()=>__voice.some(a=>a.id==='rok45_film_lead'));await shot('08-council');});
  let s=await snap();assert.equal(s.rok45.outcome,'common');assert.equal(s.campaign24.quests.ring_link,true);
  assert.equal(s.campaign24.signalSent,false);assert.equal(s.hub34.marks,72);
  await talk('r45-vendor');assert.match(await key('r45:buy/water').innerText(),/3 новых рубля/);
  // A fork can price a different outcome without money/witness hardlocking the story.
  const neutral={...transit,hub34:{...transit.hub34,marks:0}};
  await load(await pointSeed(neutral,'r45-fore','rok45-market'));await talk('r45-fore');
  assert.ok(await key('r45:common').isDisabled());assert.ok(await key('r45:market').isDisabled());
  await tap('r45:crew');await cut('rokfinal','crew');
  assert.equal((await snap()).hub34.marks,14);
  await load(await pointSeed(await snap(),'r45-cache','rok45-pass'));await act('act:r45-cache');await wait(()=>S.rok45.cache===true);
  const cache=await snap();assert.equal(cache.parts,4);
  await load(cache);assert.equal(await p.evaluate(()=>!!Rok45.at(S,'r45-cache')),false);
  // Selling the letter instead unlocks a no-fee market deal.
  const vendorStage={...transit,rok45:{...transit.rok45,side:{...transit.rok45.side,letter:'found'}}};
  await load(await pointSeed(vendorStage,'r45-vendor','rok45-market'));await talk('r45-vendor');
  await tap('r45:letter-sell');await cut('rokletter','sold');const before=await snap();
  await talk('r45-fore');await tap('r45:market');await cut('rokfinal','market');
  assert.equal((await snap()).hub34.marks,before.hub34.marks);
  await talk('r45-vendor');assert.match(await key('r45:buy/water').innerText(),/6 новых рублей/);
  // Player can reach the same locked passage by an actual random event instead of repair or visa.
  const scene=await p.evaluate(s=>{
   for(let seed=0;seed<8192;seed++){const s0=structuredClone(s);s0.zone=Rok45.loop;s0.rokEvents45={seed,zones:{},leads:{},recent:[]};Rok45.arrival(s0);
    const e=RokEvents45.current(s0);if(e?.id==='switch'){s0.x=e.site[0]-1;s0.y=e.site[1];return s0;}}
   return null;
  },start);
  assert.ok(scene);await load(scene);await talk('rok45-event');await shot('09-switch');
  const code=await p.evaluate(()=>RokEvents45.current(S).code);await load(await snap());
  await talk('rok45-event');assert.equal(await p.evaluate(()=>RokEvents45.current(S).code),code);
  await tap('rokEvent45:fix');assert.equal(await p.evaluate(()=>RokEvents45.route(S).leads.yardpass),true);
  await to('rok45-pass');
  await story();await tap('enc42:journal');assert.match(await p.locator('#enc42-dialog').innerText(),new RegExp(code));await p.locator('#enc42-close').tap();
  await act('film42:archive');
  for(const branch of ['common','market','crew'])assert.ok(await fk('replay:rokfinal:'+branch).isEnabled());
  for(const branch of ['given','sold'])assert.ok(await fk('replay:rokletter:'+branch).isEnabled());
  await shot('10-album');await fk('album-back').tap();
  // Late night the guide becomes visible only after a preserved tram plate; the shortcut is a real gate.
  const late={...start,minute:1230,rok45:{...start.rok45,side:{...start.rok45.side,tram:'hung'},docket:true}};
  await load(await pointSeed(late,'r45-guide','rok45-pass'));await talk('r45-guide');await tap('r45:shortcut');await to('rok45-market');
  assert.equal((await snap()).rok45.shortcut,true);
  assert.deepEqual(errors,[]);assert.deepEqual(bad,[]);
  console.log('PASS 0.45 packaged mobile UI: five wide maps, map portal, roster of side quests, six-quest rules plus chained hands-on checks, changing market prices, three council outcomes, recorded late guide shortcut, real random permit after reload, film archive and wallet.');
 }catch(e){if(p){await p.screenshot({path:proof+'/failed.png'}).catch(()=>{});console.error(await p.evaluate(()=>({zone:typeof S==='undefined'?'BOOT':S.zone,inTalk:typeof inTalk==='undefined'?null:inTalk,position:[S.x,S.y],hp:S.hp,rok:S.rok45,film:S.film42,log:S.log.slice(0,7)})).catch(()=>null));}throw e;}
 finally{await browser.close();}
})().catch(err=>{console.error(err);process.exit(1)});
