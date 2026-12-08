'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');
const {host,serve,instrumentation}=require('./test-v17.cjs');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||'build/chrome-headless-shell-linux64/chrome-headless-shell',args:['--no-sandbox','--autoplay-policy=no-user-gesture-required']});
 let p;const proof=process.env.PROOF||'build/east43/proof';fs.mkdirSync(proof,{recursive:true});
 try{
  const path=process.env.ASSET_ROOT||'assets';
  p=await browser.newPage({...devices['Pixel 7'],deviceScaleFactor:1,viewport:{width:915,height:412},screen:{width:915,height:412},reducedMotion:'reduce'});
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
  async function load(seed,roll=.03){
   await p.evaluate(s=>{if(Front.playing())Front.fromGame();localStorage.setItem('zero-line-01-v1',JSON.stringify(s));},seed);
   await p.reload();assert.equal(await p.locator('#front').getAttribute('data-page'),'intro');await front('skip');
   await p.evaluate(v=>{Math.random=()=>v},roll);
   await front('load');await front('load:auto');
   await wait(()=>Front.playing()&&Object.values(plates).every(i=>i.complete&&i.naturalWidth));
  }
  async function act(k){if(!(await key(k).isVisible()))await story();await tap(k);}
  async function to(z){await act('go:'+z);await region(z);}
  async function talk(id,next=id){await act('act:'+id);await wait(k=>inTalk===k&&!motion,next);}
  async function finish(variant,talked=false,photo=false){
   if(!talked)await talk('east43-vera');
   await tap('east43:finish');
   await wait(()=>Film42.active());assert.equal(await film.getAttribute('data-scene'),'east');
   assert.equal(await film.getAttribute('data-variant'),variant);
   if(photo){await wait(()=>__voice.some(a=>a.id==='east43_film_lead'&&a.a.currentTime>.09));await shot('06-film-lead');
    await wait(()=>document.querySelector('#film42').dataset.shot==='2');
    await wait(id=>__voice.some(a=>a.id===id&&a.a.currentTime>.08),'east43_film_'+variant);await shot('07-film-ending');}
   await fk('skip').tap();await wait(()=>!Film42.active());
   const s=await snap();assert.equal(s.east43.outcome,variant);assert.equal(s.campaign24.quests.eastern_archive,true);
   assert.equal(s.campaign24.signalSent,false);assert.equal(s.film42.seen['east:'+variant],true);
   return s;
  }
  async function win(){
   for(let i=0;i<34;i++){
    const a=await p.evaluate(()=>({alive:S.hp,on:!!S.enemy,ap:S.ap,mag:mag(),can:currentAttack().chance}));
    if(!a.on)return;
    assert.ok(a.alive,'Player must survive actual turns');
    if(a.mag&&a.can&&a.ap>=4){await tap('attack');await wait(()=>!turnAnim);continue;}
    if(!a.mag&&a.ap>=2){await tap('reload');continue;}
    if(!a.can&&a.ap>=2&&await key('close').isEnabled()){
     await tap('close');await wait(()=>!turnAnim);
    }
    await tap('turn');await wait(()=>!turnAnim&&!enemyAnim);
   }
   throw Error('Battle did not resolve: '+JSON.stringify(await snap()));
  }
  await p.goto(host+'/index.html');await front('skip');
  const base=await p.evaluate(()=>({...defaults(),x:29,y:12,zone:'yard41',hp:70,run:true,origin:'rail',ending:'Ответившие',xp:950,minute:505,
    sukhaOutcome:'sealed',red40:{outcome:'public',arrived:true,parcel:'sent',record:true,defeated:true},sokol41:{brief:true,record:true,report:true},
    flags:{ira:true,moscowAtlas29:true},inventory:{moscowmap:1,water:3,bread:2,medkit:2,carbine:1,cartridges:28,vest:1},hand:'carbine',body:'vest',loaded:{carbine:5},
    hub34:{marks:42,outcome:'public'},enc43:{seed:15,zones:{},leads:{},recent:[]}}));
  await load({...base,sokol41:{brief:true,record:true}});
  await story();assert.ok(await key('go:east43-street').isDisabled());
  await load(base);await to('east43-street');
  assert.equal((await snap()).campaign24.stations['1.117'],undefined);await shot('01-street');
  await act('citymap');await wait(()=>CityTravel30.active()&&CityUI29.active());
  const arrival=p.locator('#moscow29 [data-city29="enter:portal:1.117"]');
  await arrival.tap();await region('east43-street');
  assert.equal((await snap()).campaign24.stations['1.117'],undefined);
  await to('east43-market');await wait(()=>__voice.some(a=>a.id==='metro_east43_market'));await shot('02-platform');
  assert.equal((await snap()).campaign24.stations['1.117'],true);
  assert.equal(await p.evaluate(()=>CityTravel30.list().some(g=>g.id==='portal:1.117')||!!Entrances30.siteByID('1.117')),true);
  const geography=await p.evaluate(()=>{
   const count=(b,f)=>{let n=0;for(let x=b.minX;x<=b.maxX;x++)for(let y=b.minY;y<=b.maxY;y++)if(f(x,y))n++;return n;};
   return East43.ids.map(zone=>[zone,count(East43.bounds(),(x,y)=>East43.floor(zone,x,y)&&!East43.blocked({...S,zone},x,y)),
   new Set([480,1240].flatMap(minute=>East43.points({...S,zone,minute}).filter(p=>p.sprite&&!p.event43).map(p=>p.a))).size]);
  });
  assert.ok(geography.every(([z,n])=>n>600),JSON.stringify(geography));assert.ok(geography.reduce((n,r)=>n+r[2],0)>=21);
  await talk('east43-vera');await wait(()=>__voice.some(a=>a.id==='east43_mila'));
  await talk('east43-shop');const r0=(await snap()).hub34.marks;
  await tap('east43:buy/water');assert.equal((await snap()).hub34.marks,r0-5);
  await tap('east43:sell/water');assert.equal((await snap()).hub34.marks,r0-4);
  await shot('03-market-trade');
  await p.locator('.console [data-tab="pack"]').tap();
  await tap('packitem:water');
  assert.match(await p.locator('#panel').innerText(),/Оценка на рынке: 4 новых рубля/);
  await shot('03b-appraisal');

  await talk('east43-boss');await wait(()=>__voice.some(a=>a.id==='east43_boss'));await shot('04-medny');
  const checkpoint=await snap();
  await tap('east43:pay');assert.equal((await snap()).hub34.marks,r0-4-18);
  await to('east43-street');await to('east43-yard');await shot('05-yard');
  await talk('east43-log');await to('east43-street');await to('east43-market');
  let s=await finish('pay',false,true);assert.equal(s.hub34.marks,r0-4-18);
  // Start the alternate paths from the same uncommitted checkpoint.
  await load({...checkpoint,hub34:{...checkpoint.hub34,marks:0}});await talk('east43-boss');
  assert.ok(await key('east43:pay').isDisabled());await tap('east43:work');
  await to('east43-street');await to('east43-yard');await talk('east43-log');await to('east43-street');await to('east43-market');
  s=await finish('work');assert.equal(s.hub34.marks,60);
  await talk('east43-boss');await tap('east43:take-seal');await to('east43-street');await to('east43-yard');await talk('east43-seal');
  await to('east43-street');await to('east43-market');await talk('east43-boss');await tap('east43:give-seal');
  s=await snap();assert.equal(s.hub34.marks,96);await load(s);await talk('east43-boss');assert.equal(await key('east43:give-seal').count(),0);
  // The pressuring boss uses existing tactical turns, with actual weapon and coat loot after the fight.
  await load({...checkpoint,east43:{...checkpoint.east43,log:true}});await talk('east43-boss');await tap('east43:fight');
  await wait(()=>S.enemy?.id==='eastcopper43');await shot('08-battle');
  await win();await wait(()=>!S.enemy&&S.east43.branch==='fight');
  assert.ok(await p.evaluate(()=>Loot27.definition(S,'body-eastcopper43').money43>=8));await talk('body-eastcopper43','loot:body-eastcopper43');
  await tap('loottake:all');s=await snap();assert.equal(s.inventory.pistol,1);assert.equal(s.inventory.raiderjacket,1);assert.ok(s.hub34.marks>=r0-4+8);
  await finish('fight');
  // Open audit earns a different epilogue and alters the same vendor's water price.
  await load(checkpoint);await to('east43-street');await to('east43-yard');await talk('east43-witness');await talk('east43-log');await to('east43-street');await to('east43-market');
  await talk('east43-boss');assert.match(await key('east43:pay').innerText(),/12 новых рублей/);
  await tap('east43:audit');s=await finish('audit');assert.equal(s.hub34.marks,r0-4+28);
  await talk('east43-shop');assert.match(await key('east43:buy/water').innerText(),/4 новых рубля/);
  await story();await tap('film42:archive');assert.ok(await fk('replay:east:work').isEnabled());
  assert.ok(await fk('replay:east:pay').isEnabled());assert.ok(await fk('replay:east:fight').isEnabled());assert.ok(await fk('replay:east:audit').isEnabled());
  await shot('09-album');await fk('album-back').tap();
  // Same incident and payout persist across loads, and the recap joins the existing journal.
  const seeded=await p.evaluate(s=>{s.zone=East43.street;s.x=25;s.y=20;s.east43={};s.enc43={seed:15,zones:{},leads:{},recent:[]};East43.arrival(s);const at=Encounters43.current(s).site;s.x=at[0];s.y=at[1]+1;return s;},structuredClone(base));
  await load(seeded);await wait(()=>Encounters43.current(S)?.phase==='open');await talk('east43-encounter');await shot('10-encounter');
  const code=await p.evaluate(()=>Encounters43.current(S).code);await load(await snap());
  await talk('east43-encounter');assert.equal(await p.evaluate(()=>Encounters43.current(S).code),code);
  await tap('enc43:pass');await story();await tap('enc42:journal');assert.match(await p.locator('#enc42-dialog').innerText(),new RegExp(code));await shot('11-journal');
  assert.deepEqual(errors,[]);assert.deepEqual(bad,[]);
  console.log('PASS 0.43 / live mobile-landscape UI: Sokol gate, actual station ascent, 3 large maps, vendor and old wallet, all 4 story routes and cut variants, contract returns 60+36 once, combat and corpse gear/cash, audit discount, film gallery, same encounter save and journal.');
 }catch(e){if(p){await p.screenshot({path:proof+'/failed.png'}).catch(()=>{});console.error(await p.evaluate(()=>({zone:typeof S==='undefined'?'BOOT':S.zone,inTalk:typeof inTalk==='undefined'?null:inTalk,position:[S.x,S.y],hp:S.hp,enemy:S.enemy,east:S.east43,log:S.log.slice(0,7)})).catch(()=>null));}throw e;}
 finally{await browser.close();}
})().catch(err=>{console.error(err);process.exit(1)});
