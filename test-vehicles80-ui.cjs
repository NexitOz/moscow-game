'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');
const {host,serve,instrumentation}=require('./test-v17.cjs');
const ROOT=process.env.ASSET_ROOT||'assets', PROOF=process.env.PROOF||'build/vehicles80';
(async()=>{
 fs.mkdirSync(PROOF,{recursive:true});
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox']});
 const p=await b.newPage({...devices['Pixel 7'],deviceScaleFactor:1,viewport:{width:915,height:412},screen:{width:915,height:412},reducedMotion:'reduce'});
 p.setDefaultTimeout(15500);
 const art82=process.env.VERIFY_CAR82==='1';
 const errors=[],bad=[];
 p.on('pageerror',e=>{errors.push(e.message);console.error(e.stack)});p.on('response',r=>{if(r.status()>=400)bad.push(r.url())});
 const wait=(fn,arg)=>p.waitForFunction(fn,arg);
 const snap=()=>p.evaluate(()=>structuredClone(S));
 const shot=n=>p.screenshot({path:PROOF+'/'+n+'.png',scale:'css'});
 const front=k=>p.locator('[data-front="'+k+'"]:visible').tap();
 const key=k=>p.locator('[data-do="'+k+'"]:visible').first(),tap=k=>key(k).tap();
 const city=k=>p.locator('[data-city29="'+k+'"]:visible').first();
 const choose=id=>p.locator('[data-city-record29="'+id+'"]:visible').tap();
 const story=()=>p.locator('.console [data-tab="story"]').tap();
 async function load(seed,language='ru'){
  await p.evaluate(([seed,lang])=>{
   if(Front.playing())Front.fromGame();
   localStorage.setItem('zero-line-01-v1',JSON.stringify(seed));
   localStorage.setItem('zero-line-language-54',lang);
  },[seed,language]);
  await p.reload();await front('skip');await front('load');await front('load:auto');
  await wait(()=>Front.playing()&&Object.values(plates).every(i=>i.complete&&i.naturalWidth)&&Object.values(carArt80).every(i=>i.complete&&i.naturalWidth));
 }
 async function move(action,zone){
  if(!(await key(action).isVisible()))await story();
  await tap(action);
  if(zone)await wait(z=>S.zone===z&&!motion&&!S.onMap,zone);
  else await wait(a=>inTalk===a.slice(4)&&!motion,action);
 }
 async function inspect(id, expected){
  assert.ok(await p.evaluate(([w,h])=>Object.values(carArt80).every(i=>i.naturalWidth===w&&i.naturalHeight===h),art82?[696,576]:[464,384]));
  assert.ok(await p.evaluate(()=>!isTile(18,21)&&isTile(16,21)), 'parked footprint blocks its body but not the trunk entrance');
  const summary=p.locator('.cargo80-inspect summary');
  assert.equal(await summary.innerText(),expected);
  await summary.tap();
  const im=p.locator('.cargo80-inspect img');
  await wait(([src,width])=>{const i=document.querySelector('.cargo80-inspect[open] img');return i?.currentSrc.endsWith(src)&&i.complete&&i.naturalWidth===width;},[id+'-detail81.webp',art82?1200:900]);
  const head=await summary.boundingBox(),panel=await p.locator('#panel').boundingBox();
  assert.ok(head.y>=panel.y-1&&head.y<panel.y+panel.height);
  await im.scrollIntoViewIfNeeded();
  await shot('inspect-'+id);
  if(art82){
   const full=p.locator('.car82-enlarge');
   assert.equal(await full.innerText(),expected==='Осмотреть кузов'?'На весь экран':'Full screen');
   await full.tap();
   await wait(()=>{const im=document.querySelector('.car82-view[open] img');return im?.complete&&im.naturalWidth===1200;});
   const box=await p.locator('.car82-view img').boundingBox();
   assert.ok(box.width>=560&&box.x>=0&&box.y+box.height<=412,'full screen fits phone landscape');
   await shot('fullscreen-'+id);
   await p.locator('.car82-view header button').tap();
   await wait(()=>!document.querySelector('.car82-view'));
  }
  await summary.tap();
  assert.equal(await p.locator('.cargo80-inspect[open]').count(),0);
 }
 async function viewCar(id){
  await tap('act:dismiss');
  await wait(()=>!inTalk&&!motion);
  const originally=(await snap()).zoom;
  for(let i=originally;i!==2;i=(i+1)%3)await p.locator('#zoom').tap();
  await p.waitForTimeout(480);
  // Pan the shipped camera, keeping both bumpers and all visible tyre contact
  // points in-frame. The default max-zoom camera follows the player, not the car.
  await p.mouse.move(552,227);await p.mouse.down();await p.mouse.move(458,91,{steps:10});await p.mouse.up();
  await p.waitForTimeout(380);
  await shot('scene-'+id);
  for(let i=2;i!==originally;i=(i+1)%3)await p.locator('#zoom').tap();
  await move('act:sok-car80-'+id);
 }
 const cleanCity=()=>p.evaluate(()=>{const m=CityTravel30.data();m.riskLimit=10e6;for(const z of Entrances30.list)m.entrances[z.id]=true;CityUI29.refresh();});
 try{
  await p.addInitScript(instrumentation);await serve(p,()=>ROOT);await p.goto(host+'/index.html');await front('skip');
  const yard=await p.evaluate(()=>({...defaults(),x:2,y:5,zone:'yard',seen:{square:true,yard:true},origin:'rail',hp:40,minute:623,hunger:0,thirst:0,
   economy43:{seed:106},hub34:{marks:320},flags:{yardrat:true,ira:true},body:'coat',hand:'pistol',mag:1,inventory:{coat:1,water:5,bread:2,pistol:2}}));
  await load(yard);
  console.log('actual local gate to repair bay and tools route');
  await move('go:repair80','repair80');
  await move('act:sok-tools80');await tap('sok41:take-tools80');
  await move('act:sok-mechanic80');assert.equal(await key('sok41:trade-kedr80').isEnabled(),true);
  await tap('sok41:trade-kedr80');
  assert.equal((await snap()).vehicles80.job.repairDone,'tools');assert.equal(await p.evaluate(()=>Economy43.wallet(S)),320);
  await move('act:sok-ledger80');await tap('sok41:read-dock80');
  await move('act:sok-car80-kedr');
  assert.ok(await p.locator('.cargo80').isVisible());
  await shot('01-kedr-repair');
  if(process.env.VERIFY_CAR81||art82){await inspect('kedr','Осмотреть кузов');await viewCar('kedr');}
  const pistol=await p.evaluate(()=>{const i=Gear49.list(S,'pistol')[1];i.loaded=2;return i.id;});
  await tap('car80:kedr~in~water~5');await tap('car80:kedr~in~'+pistol+'~1');
  assert.equal((await snap()).vehicles80.cars.kedr.stock.water,5);
  assert.equal((await snap()).vehicles80.cars.kedr.gear[0].loaded,2);
  assert.equal((await snap()).inventory.pistol,1);
  await shot('02-kedr-trunk');
  await tap('car80:kedr~mount');
  await wait(()=>CityUI29.active()&&Vehicles80.current(S)==='kedr');
  await cleanCity();
  console.log('drive to a marked garage with exact fuel change and see a parked marker');
  await choose('vehicle:drydock80');
  const plan=await p.evaluate(()=>({p:CityTravel30.infoPreview().preview,start:S.minute,fuel:Vehicles80.state(S).cars.kedr.fuel}));
  assert.equal(plan.p.car,'kedr');assert.ok(plan.p.minutes<130&&plan.p.fuel>10);
  await shot('03-driven-route');await city('speed:4').tap();await city('walk').tap();
  await wait(()=>!CityTravel30.data().trip&&Vehicles80.dist(CityTravel30.current(),Vehicles80.docks.drydock80)<.1);
  const a=await snap();assert.ok(Math.abs((plan.fuel-a.vehicles80.cars.kedr.fuel)-plan.p.fuel)<.02);
  assert.ok(Math.abs(a.minute-plan.start-plan.p.minutes)<=1);
  await city('park80').tap();assert.equal((await snap()).vehicles80.active,null);
  assert.equal(await p.locator('[data-city-record29="park:kedr"]').count(),1);
  await city('garage80:vehicle:drydock80').tap();await wait(()=>S.zone==='drydock80'&&!S.onMap);
  const dock=await snap();
  await move('act:sok-hold79-leader');assert.match(await p.locator('#panel').innerText(),/Людей в банде:\s*5/);
  await shot('04-drydock-ru');await tap('sok41:pay79');
  assert.equal(await p.evaluate(()=>Economy43.wallet(S)),140);
  await move('act:sok-hold79-cache');await tap('sok41:take79');
  assert.equal((await snap()).vehicles80.job.dockDone,'paid');
  await move('act:sok-car80-bugay');
  await tap('car80:bugay~in~bread~2');assert.equal((await snap()).vehicles80.cars.bugay.stock.bread,2);
  const both=await snap();
  await load(both,'en');
  await move('act:sok-car80-bugay');assert.match(await p.locator('.cargo80 h3').innerText(),/Bugay.*Trunk/);
  assert.match(await p.locator('.cargo80-meta').innerText(),/55 kg/);
  await shot('05-bugay-trunk-en');
  if(process.env.VERIFY_CAR81||art82){await inspect('bugay','Inspect the bodywork');await viewCar('bugay');}
  await tap('car80:bugay~mount');await wait(()=>CityUI29.active()&&Vehicles80.current(S)==='bugay');
  assert.equal((await snap()).vehicles80.cars.kedr.stock.water,5);
  await city('park80').tap();
  await city('car80:kedr~open').tap();await city('car80:kedr~out~'+pistol+'~1').tap();
  assert.ok(await p.evaluate(id=>Gear49.list(S,'pistol').some(i=>i.id===id&&i.loaded===2),pistol));
  assert.equal((await snap()).vehicles80.cars.bugay.stock.bread,2);
  console.log('fight branch, fifth target and defeat unlock the same locker without paying');
  await load(dock,'en');await move('act:sok-hold79-leader');await tap('sok41:fight79');
  assert.equal(await p.locator('.sok-targets41 button').count(),5);
  assert.match(await p.locator('.sok-targets41').innerText(),/Gate Watch/);
  await shot('06-drydock-combat');
  assert.equal(await p.evaluate(()=>Economy43.wallet(S)),320);
  await p.evaluate(()=>{for(let n=0;n<5;n++){S.enemy.hp=0;finishBattle(S.enemy);}render();});
  assert.equal((await snap()).sokol41.events.drydock80.phase,'won');
  await move('act:sok-hold79-cache');await tap('sok41:take79');
  assert.equal((await snap()).vehicles80.job.dockDone,'won');
  console.log('independent buy option on old save');
  await load(yard,'en');await move('go:repair80','repair80');await move('act:sok-mechanic80');await tap('sok41:buy-kedr80');
  assert.equal(await p.evaluate(()=>Economy43.wallet(S)),240);
  assert.equal((await snap()).vehicles80.job.repairDone,'bought');
  console.log('fuel stop fully persists without teleporting the car');
  await move('act:sok-car80-kedr');await tap('car80:kedr~mount');await cleanCity();
  await p.evaluate(()=>{Vehicles80.state(S).cars.kedr.fuel=.805;Vehicles80.discover(S,'drydock80');CityUI29.refresh();});
  await choose('vehicle:drydock80');assert.match(await city('walk').innerText(),/fuel/i);await city('speed:4').tap();await city('walk').tap();
  await wait(()=>!CityTravel30.data().trip&&Vehicles80.current(S)===null);
  const empty=await snap();assert.ok(empty.vehicles80.cars.kedr.fuel<.0001);
  assert.ok(empty.vehicles80.cars.kedr.point[0]>900);
  assert.ok(await p.locator('[data-city-record29="park:kedr"]').count());
  assert.deepEqual(errors,[]);assert.deepEqual(bad,[]);
  console.log(art82?'PASS 0.82 full-screen bodywork and exact gameplay regression':process.env.VERIFY_CAR81?'PASS 0.81 mobile touch: bodywork RU and EN, parked collision, quests, cargos, map and fuel':'PASS 0.80 mobile touch, two restorative quest branches, both cargos, map and fuel');
 }finally{await b.close();}
})().catch(err=>{console.error(err);process.exit(1);});
