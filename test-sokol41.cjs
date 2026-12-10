'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');
const {host,serve,instrumentation}=require('./test-v17.cjs');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||'build/chrome-headless-shell-linux64/chrome-headless-shell',args:['--no-sandbox','--autoplay-policy=no-user-gesture-required']});
 let p;const proof=process.env.PROOF||'build/sokol41/proof';fs.mkdirSync(proof,{recursive:true});
 try{
  const root=process.env.ASSET_ROOT||'assets';
  p=await browser.newPage({...devices['Pixel 7'],deviceScaleFactor:1,viewport:{width:915,height:412},screen:{width:915,height:412},reducedMotion:'reduce'});
  p.setDefaultTimeout(9500);
  const errors=[],bad=[];
  p.on('pageerror',err=>{errors.push(err.message);console.error(err.stack);});p.on('response',r=>{if(r.status()>=400)bad.push(r.url())});
  await p.addInitScript(instrumentation);await serve(p,()=>root);
  const front=k=>p.locator('[data-front="'+k+'"]:visible').tap();
  const key=k=>p.locator('[data-do="'+k+'"]:visible').first(),tap=k=>key(k).tap();
  const wait=(fn,arg)=>p.waitForFunction(fn,arg);
  const snap=()=>p.evaluate(()=>structuredClone(S));
  const shot=n=>p.screenshot({path:proof+'/'+n+'.png',scale:'css'});
  const story=()=>p.locator('.console [data-tab="story"]').tap();
  const region=z=>wait(z=>S.zone===z&&!motion&&!S.onMap,z);
  async function load(seed,roll=.03){
   await p.evaluate(s=>{if(Front.playing())Front.fromGame();localStorage.setItem('zero-line-01-v1',JSON.stringify(s));},seed);
   await p.reload();await front('skip');await p.evaluate(v=>{Math.random=()=>v},roll);
   await front('load');await front('load:auto');
   await wait(()=>Front.playing()&&Object.values(plates).every(i=>i.complete&&i.naturalWidth));
  }
  async function to(z){
   if(!(await key('go:'+z).isVisible()))await story();
   await tap('go:'+z);await region(z);
  }
  async function talk(id,next=id){
   if(!(await key('act:'+id).isVisible()))await story();
   await tap('act:'+id);await wait(k=>inTalk===k&&!motion,next);
  }
  const turn=async()=>{await tap('turn');await wait(()=>!enemyAnim&&!turnAnim);};
  async function win(){
   for(let i=0;i<42;i++){
    const a=await p.evaluate(()=>({alive:S.hp,on:!!S.enemy,ap:S.ap,mag:mag(),can:currentAttack().chance}));
    if(!a.on)return;
    assert.ok(a.alive,'Player must survive actual turns');
    if(a.mag&&a.can&&a.ap>=5){await tap('attack');continue;}
    if(!a.mag&&a.ap>=2){await tap('reload');continue;}
    if(!a.can&&a.ap>=2&&await key('close').isEnabled()){
     await tap('close');await wait(()=>!turnAnim);
    }
    await turn();
   }
   throw Error('Battle did not resolve: '+JSON.stringify(await snap()));
  }
  await p.goto(host+'/index.html');await front('skip');
  const base=await p.evaluate(()=>({...defaults(),x:7,y:19,zone:'surfacesokol41',hp:60,run:true,origin:'rail',ending:'Ответившие',xp:950,minute:480,
    sukhaOutcome:'sealed',red40:{outcome:'public',arrived:true,parcel:'sent',record:true,defeated:true},flags:{ira:true,moscowAtlas29:true},
    inventory:{moscowmap:1,water:1,carbine:1,cartridges:28,vest:1},hand:'carbine',body:'vest',loaded:{carbine:4},
    hub34:{marks:64,showCount35:2,meetCount39:3,adultOptIn:true,outcome:'public'},
    dispatch32:{energy:0,refillAt:Date.now(),seenAt:Date.now(),done:{},active:null}}));
  await load({...base,red40:{}});assert.ok(await key('go:sokol41').isDisabled());
  await load({...base,sokol41:{deck:['dogs']}});
  assert.equal((await snap()).campaign24.stations['1.134'],undefined);
  await shot('01-square');await to('sokol41');
  await wait(()=>__voice.some(a=>a.id==='metro_sokol41'));await shot('02-platform');
  assert.equal((await snap()).campaign24.stations['1.134'],true);
  const geography=await p.evaluate(()=>{
   const area=(test,b)=>{let n=0;for(let x=b.minX;x<=b.maxX;x++)for(let y=b.minY;y<=b.maxY;y++)if(test(x,y))n++;return n;};
   const legacy=area((x,y)=>Red40.floor('redgate',x,y),Red40.bounds());
   return {legacy,areas:Sokol41.ids.map(z=>area((x,y)=>Sokol41.floor(z,x,y),Sokol41.bounds())),residents:Sokol41.ids.map(zone=>new Set([480,1240].flatMap(minute=>Sokol41.points({...S,zone,minute}).filter(p=>p.sprite&&!p.event41).map(p=>p.a))).size)};
  });
  assert.ok(geography.areas.every(n=>n>1.8*geography.legacy),JSON.stringify(geography));
  assert.ok(geography.residents.reduce((a,b)=>a+b)>=30,JSON.stringify(geography));
  await talk('sok-sokol');await wait(()=>__voice.some(a=>a.id==='sok41_sokol'));
  await to('surfacesokol41');await to('yard41');await shot('03-yard');await talk('sok-ledger');
  await to('surfacesokol41');await to('sokol41');await talk('sok-sokol');await tap('sok41:report');
  assert.equal((await snap()).sokol41.report,true);assert.match(await p.locator('#panel').innerText(),/Преображенской/);
  const eventSeed=(zone,deck,x,y,extra={})=>({...base,zone,x,y,sokol41:{deck},...extra});
  // Rescue: take the route engine through a discovery, not a random popup at load.
  await load(eventSeed('park41',['rescue'],19,9),.43);await shot('04-park');
  assert.equal(await p.evaluate(()=>Sokol41.event(S).phase),'idle');
  assert.equal(await p.evaluate(()=>Sokol41.event(S).gift),2);
  const localTap=await p.evaluate(()=>{
   const v=Sokol41.event(S),[sx,sy]=v.site;
   const box=C.getBoundingClientRect(),choices=[];
   for(let x=sx-7;x<=sx+7;x++)for(let y=sy-7;y<=sy+7;y++){
    if(Math.abs(x-sx)+Math.abs(y-sy)>7||!isTile(x,y))continue;
    const dest={x,y},[u,w]=iso(x,y),cx=box.left+(u*camera.z+camera.x)*box.width/view.w,cy=box.top+(w*camera.z+camera.y)*box.height/view.h;
    if(document.elementFromPoint(cx,cy)!==C)continue;
    const path=route(S,dest,null,true);
    if(path?.length)choices.push({xy:[cx,cy],cost:path.length});
   }
   return choices.sort((a,b)=>a.cost-b.cost)[0]?.xy;
  });
  assert.ok(localTap);await p.touchscreen.tap(...localTap);
  await wait(()=>Sokol41.event(S).phase==='open'&&!motion);await shot('05-rescue-world');
  await talk('sok-incident');await tap('sok41:fight');await wait(()=>Sokol41.enemy(S.enemy));await story();
  assert.ok(await p.evaluate(()=>Sokol41.living(S).length>=2));await shot('06-group-battle');
  const active0=(await snap()).enemy.slot41;
  const choose=p.locator('.sok-targets41 button:not(:disabled)').first();
  await choose.tap();assert.notEqual((await snap()).enemy.slot41,active0);
  const inCombat=await snap();await load(inCombat,.04);
  assert.notEqual((await snap()).enemy.slot41,active0);
  assert.ok(await p.evaluate(()=>Sokol41.living(S).includes(S.enemy)));
  await win();
  assert.equal(await p.evaluate(()=>Sokol41.event(S).phase),'reward');
  if(process.env.PUBLIC_ARTIFACT==='1'){
   const same=await p.evaluate(()=>{
    const event=Sokol41.event(S);
    return event.foes.every(f=>{
     const d=Sokol41.cache(S,'sok-cache-'+f.ticket41+'-'+(f.slot41+1)),l=f.loadout;
     return l&&d.stock[l.clothing]===1&&d.stock[l.weapon]===1&&l.loaded===d.loaded&&d.gear49[l.clothing].id===l.gear49[l.clothing].id&&d.gear49[l.weapon].id===l.gear49[l.weapon].id;
    });
   });
   assert.equal(same,true,'group combat: loot corresponds to each individual equipment and current ammo');
  }
  await talk('sok-incident');await tap('sok41:gift');
  let s=await snap();assert.equal(s.inventory.grenade41,2);assert.equal(s.sokol41.events.park41.phase,'closed');
  await load(s,.78);assert.equal((await snap()).inventory.grenade41,2);assert.equal((await snap()).sokol41.events.park41.gift,2);
  // Dogs: win against the whole pack and separately loot the soldier's actual bag.
  await load(eventSeed('yard41',['dogs'],14,19,{inventory:{...base.inventory,grenade41:2}}),.02);
  await wait(()=>Sokol41.event(S).phase==='open');await talk('sok-incident');await tap('sok41:fight');
  await wait(()=>S.enemy?.id==='sokdog41');await shot('07-dogs');
  const before=await snap();assert.ok(await key('use:grenade41').isEnabled());
  await tap('use:grenade41');s=await snap();assert.equal(s.inventory.grenade41,1);assert.equal(s.ap,before.ap-4);
  await win();
  const bag=await p.evaluate(()=>Object.values(Sokol41.m(S).loot).find(x=>x.kind===0));
  assert.ok(bag?.stock.vest&&bag.stock.carbine);
  await talk(bag.id,'loot:'+bag.id);await shot('08-loot');await tap('loottake:all');
  s=await snap();assert.equal(s.inventory.vest,2);assert.equal(s.inventory.carbine,2);
  await load(s,.99);assert.equal((await snap()).inventory.vest,2);
  // The encounter decision is reversible only via a prior save; one outcome per event.
  await load(eventSeed('park41',['gang'],22,17),.65);
  await talk('sok-incident');const gang=await snap();await tap('sok41:refuse');
  await wait(()=>S.enemy?.id==='sokgang41');assert.ok(await p.evaluate(()=>Sokol41.living(S).length>=2));await shot('10-refusal');await p.evaluate(()=>Math.random=()=>.045);await win();
  await load(gang,.20);await talk('sok-incident');await tap('sok41:accept');
  await wait(()=>Dream41.active());if(process.env.PUBLIC_ARTIFACT==='1')assert.equal(await p.locator('#dream41 video').count(),0);else await wait(()=>document.querySelector('#dream41 video')?.currentTime>.08);await shot('09-dream');
  const d=await snap();assert.equal(d.minute-gang.minute,3*1440);if(process.env.PUBLIC_ARTIFACT==='1')assert.ok(d.hp<=gang.hp-5&&d.hp>=10,'survival drain also applies when several days pass');else assert.equal(d.hp,gang.hp-5);assert.equal(d.dispatch32.energy,0);
  assert.equal(Object.hasOwn(d.sokol41,'recoveryUntil'),false);
  assert.equal(await p.evaluate(()=>Combat.maxAP({...S,sokol41:{}})-Combat.maxAP(S)),0,'only current needs, not an extra timed AP penalty');
  assert.match(await p.locator('#dream41 footer p').innerText(),/голод и жажда/);
  await p.evaluate(()=>handleAppVisibility(false));assert.equal(await p.locator('[data-dream41=pause]').innerText(),'Продолжить');
  await p.evaluate(()=>handleAppVisibility(true));await p.evaluate(()=>handleGameBack());
  await wait(()=>!Dream41.active());assert.equal((await snap()).minute,d.minute);
  await load(await snap());assert.equal(await p.evaluate(()=>Dream41.active()),false);
  // Restricted presentation does not alter the 2–3 in-game-day rule.
  await load({...gang,hub34:{...gang.hub34,adultOptIn:false}},.18);await talk('sok-incident');await tap('sok41:accept');
  await wait(()=>Dream41.active());assert.equal(await p.locator('#dream41 video').count(),0);
  await p.locator('[data-dream41=end]').tap();
  assert.equal((await snap()).hub34.showCount35,2);assert.equal((await snap()).hub34.meetCount39,3);
  const gifts=await p.evaluate(()=>Sokol41.gifts.map((g,i)=>{
   const fake={zone:'park41',x:17,y:22,hp:30,inventory:{},flags:{},sokol41:{events:{park41:{kind:'rescue',phase:'reward',ticket:1,site:[17,21],gift:i}}}};
   Sokol41.resolve(fake,'sok-incident','gift');
   const once=Sokol41.resolve(fake,'sok-incident','gift')===null;
   const focal=Object.keys(g.stock)[0], gun=Arsenal22.get(focal);
   return [g.name,fake.inventory[focal],once,!!(gun?.capacity&&gun.ammo)||focal==='grenade41'];
  }));
  assert.equal(gifts.length,5);assert.ok(gifts.every(g=>g[1]>0&&g[2]&&g[3]));
  assert.deepEqual(errors,[]);assert.deepEqual(bad,[]);
  console.log('PASS 0.41: four connected large areas, more than 27 residents, courier story, visible random event discovery, multiple enemies/selection and save, rescue reward fixed, grenade, dog pack and gear, refusal combat, appropriate dream presentation and opt-in, time/AP penalties, old save.');
 }catch(e){if(p){await p.screenshot({path:proof+'/failed.png'}).catch(()=>{});console.error(await p.evaluate(()=>({zone:typeof S==='undefined'?'BOOT':S.zone,inTalk:typeof inTalk==='undefined'?null:inTalk,position:[S.x,S.y],hp:S.hp,enemy:S.enemy,sok:S.sokol41,log:S.log.slice(0,7)})).catch(()=>null));}throw e;}
 finally{await browser.close();}
})().catch(err=>{console.error(err);process.exit(1)});
