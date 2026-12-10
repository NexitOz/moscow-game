'use strict';
// Exercise the shipped map with actual touch and pointer controls.
const assert=require('node:assert/strict'),fs=require('node:fs');
const {chromium,devices}=require('playwright');
const {host,serve,instrumentation}=require('./test-v17.cjs');
const ROOT=process.env.ASSET_ROOT||'assets',PROOF=process.env.PROOF||'build/atlas83';
(async()=>{
 fs.mkdirSync(PROOF,{recursive:true});
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox']});
 const p=await b.newPage({...devices['Pixel 7'],deviceScaleFactor:1,viewport:{width:915,height:412},screen:{width:915,height:412},reducedMotion:'reduce'});
 p.setDefaultTimeout(15500);
 const errors=[],bad=[];
 p.on('pageerror',e=>{errors.push(e.message);console.error(e.stack)});
 p.on('response',r=>{if(r.status()>=400)bad.push(r.url())});
 const city=k=>p.locator('#moscow29 [data-city29="'+k+'"]');
 const front=k=>p.locator('[data-front="'+k+'"]:visible').tap();
 const shot=n=>p.screenshot({path:PROOF+'/'+n+'.png',scale:'css'});
 const mode=()=>p.locator('#moscow29').getAttribute('data-view83');
 const wait=(fn,arg)=>p.waitForFunction(fn,arg);
 const bounds=()=>p.evaluate(()=>CityUI29.box());
 const loc=()=>p.evaluate(()=>CityTravel30.current().slice());
 const mark=()=>p.evaluate(()=>structuredClone(CityTravel30.infoPreview().preview));
 const prepare=(en=false)=>p.evaluate(flag=>{
  const raw=Moscow29.coords(Moscow29.start.lat,Moscow29.start.lng),origin=CityWalk30.walkable(raw)?raw:CityWalk30.snap(raw,18);
  const gates=Object.fromEntries(Entrances30.list.map(e=>[e.id,true]));
  const known={...defaults(),origin:'guard',hp:30,hunger:0,thirst:0,minute:640,x:2,y:4,inventory:{moscowmap:1,water:3,bread:2},
    flags:{ira:true,moscowAtlas29:true},onMap:true,mapAt:'square',city30:{open:true,pos:origin,seen:{},entrances:gates,trip:null,riskLimit:70000}};
  Vehicles80.discover(known,'drydock80');
  if(Front.playing())Front.fromGame();
  localStorage.setItem('zero-line-01-v1',JSON.stringify(known));
  localStorage.setItem('zero-line-language-54',flag?'en':'ru');
 },en);
 async function load(en=false){
  await prepare(en);await p.reload();await front('skip');await front('load');await front('load:auto');
  await wait(()=>CityUI29.active()&&CityTravel30.active()&&!!document.querySelector('.city-labels83'));
 }
 async function tapMap(q){
  const pt=await p.evaluate(([x,y])=>{
   const svg=document.getElementById('city-svg29'),a=svg.createSVGPoint(),matrix=svg.getScreenCTM();a.x=x;a.y=y;const b=a.matrixTransform(matrix);
   return [b.x,b.y];
  },q);await p.touchscreen.tap(...pt);
 }
 try{
  await p.addInitScript(instrumentation);await serve(p,()=>ROOT);
  await p.goto(host+'/index.html');await front('skip');await load();
  assert.equal(await mode(),'near');
  const starting=await loc(), near=await bounds();
  assert.ok(near[2]<440&&near[3]<255);
  const pinWidth=()=>p.evaluate(()=>{
   const pin=document.querySelector('[data-city-pin29="district:trivokzala"] .city-hit29');
   return pin.getBoundingClientRect().width;
  });
  const a=await pinWidth();
  assert.ok(a>=41&&a<=43,'touch hit size around 40 CSS pixels');
  assert.ok((await p.locator('.city-labels83 text').count())>=2);
  await shot('01-near');
  await city('reset').tap();assert.equal(await mode(),'global');
  assert.deepEqual(await bounds(),[0,0,1500,1008]);assert.ok(Math.abs((await pinWidth())-a)<.08);
  assert.ok(await p.locator('.city-pin29.cluster83').count()>0);
  await shot('02-overview');
  const group=await p.locator('.city-pin29.cluster83').first().boundingBox();
  await p.touchscreen.tap(group.x+group.width/2,group.y+group.height/2);
  assert.equal(await mode(),'near','touch a group to view its smaller area');
  assert.equal(await mark(),null,'a cluster is a camera action, not a destination');
  await city('mode:near').tap();
  const g=await p.evaluate(()=>{
   const start=CityTravel30.current(),records=CityTravel30.list();
   for(let dy=-40;dy<=45;dy+=7)for(let dx=32;dx<=72;dx+=5){
    const q=[start[0]+dx,start[1]+dy];
    if(CityWalk30.walkable(q)&&!records.some(e=>Math.hypot(e.x-q[0],e.y-q[1])<21)&&CityWalk30.route(start,q))return q;
   }
  });
  assert.ok(g,'free navigable point');
  await tapMap(g);
  assert.match(await p.locator('.city-recordhead29 h3').innerText(),/Точка на карте/);
  const plan=await mark();assert.ok(plan?.route&&Math.hypot(plan.point[0]-g[0],plan.point[1]-g[1])<2);
  const canvas=await p.locator('#city-svg29').boundingBox();
  await p.mouse.move(canvas.x+200,canvas.y+120);await p.mouse.down();
  await p.mouse.move(canvas.x+340,canvas.y+125,{steps:10});await p.mouse.up();
  assert.ok((await bounds())[0]<near[0]-10,'swipe moves the camera to the adjacent area');
  assert.deepEqual((await mark()).point,plan.point,'swipe does not select, stop or reroute');
  await city('center').tap();
  assert.ok(Math.abs((await bounds())[0]-near[0])<.6);
  await city('mode:route').tap();assert.equal(await mode(),'route');
  for(const pt of [starting,plan.point]){
   const [x,y,w,h]=await bounds();assert.ok(pt[0]>x&&pt[0]<x+w&&pt[1]>y&&pt[1]<y+h);
  }
  await shot('03-route');
  // A distant known place remains selectable at full scale, including through the list.
  await p.locator('[data-city-record29="vehicle:drydock80"]').tap();const selected=await mark();
  assert.ok(selected?.route&&selected.route.length>=58);
  await city('walk').tap();assert.equal(await mode(),'near');
  const before=await bounds();
  await wait(([bx,by])=>{const [x,y]=CityUI29.box(),q=CityTravel30.data().trip;return !!q&&q.p>.18&&Math.hypot(x-bx,y-by)>5&&!!document.querySelector('#city-progress30');},before,{timeout:16000});
  await shot('04-following');
  await city('stop').tap();
  assert.equal(await p.evaluate(()=>CityTravel30.data().trip),null);
  const after=await loc();assert.ok(Math.hypot(after[0]-starting[0],after[1]-starting[1])>20);
  await p.setViewportSize({width:640,height:360});await load(true);assert.equal(await mode(),'near');
  assert.equal(await city('mode:near').innerText(),'Nearby');
  assert.equal(await city('center').getAttribute('aria-label'),'Recenter');
  await shot('05-compact-en');
  const layout=await p.evaluate(()=>{
   const a=document.querySelector('.city-heading29'),b=document.querySelector('.city-read29'),m=document.querySelector('.city-plate29');
   return {page:document.documentElement.scrollWidth,head:a.scrollWidth,width:a.clientWidth,map:m.clientWidth,side:b.clientWidth};
  });
  assert.equal(layout.page,640);assert.ok(layout.head<=layout.width+1&&layout.map>400&&layout.side>=200);
  assert.deepEqual(errors,[]);assert.deepEqual(bad,[]);
  console.log('PASS 0.83 phone: 3 cameras and visible label/hit scale, free touch destination, no route mutation on swipe, following/stop, EN and compact viewport');
 }catch(e){await shot('failed').catch(()=>{});console.error(await p.evaluate(()=>({zone:S.zone,xy:CityTravel30?.current(),view:CityUI29?.box(),state:CityTravel30?.infoPreview() })).catch(()=>{}));throw e;}
 finally{await b.close();}
})().catch(err=>{console.error(err);process.exit(1);});
