'use strict';
// Exercise the first discovery via a real atlas touch, not a pre-discovered portal.
const assert=require('node:assert/strict'),fs=require('node:fs');
const {chromium,devices}=require('playwright');
const {host,serve,instrumentation}=require('./test-v17.cjs');
const ROOT=process.env.ASSET_ROOT||'assets',PROOF=process.env.PROOF||'build/kursk50-atlas';
(async()=>{
 fs.mkdirSync(PROOF,{recursive:true});
 const browser=await chromium.launch({executablePath:process.env.CHROME||undefined,args:['--no-sandbox','--autoplay-policy=no-user-gesture-required']});
 let p;
 try{
  p=await browser.newPage({...devices['Pixel 7'],deviceScaleFactor:1,viewport:{width:915,height:412},screen:{width:915,height:412}});
  p.setDefaultTimeout(15500);
  const errors=[],bad=[];
  p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400)bad.push(r.url())});
  await p.addInitScript(instrumentation);await serve(p,()=>ROOT);
  const front=k=>p.locator('[data-front="'+k+'"]:visible').tap();
  const city=k=>p.locator('#moscow29 [data-city29="'+k+'"]');
  const key=k=>p.locator('[data-do="'+k+'"]:visible').first(),tap=k=>key(k).tap();
  const wait=(fn,arg)=>p.waitForFunction(fn,arg);const story=()=>p.locator('.console [data-tab="story"]').tap();
  const save=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('zero-line-01-v1')));
  const shot=n=>p.screenshot({path:PROOF+'/'+n+'.png',scale:'css'});
  const region=z=>wait(id=>S.zone===id&&!S.onMap&&!motion,z);
  async function reopen(){
   await p.reload();assert.equal(await p.locator('#front').getAttribute('data-page'),'intro');
   await front('skip');await front('load');await front('load:auto');
   await wait(()=>Front.playing()&&Object.values(plates).every(i=>i.complete&&i.naturalWidth));
  }
  async function load(seed){await p.evaluate(s=>localStorage.setItem('zero-line-01-v1',JSON.stringify(s)),seed);await reopen();}
  async function tapMap(point){
   const xy=await p.evaluate(([x,y])=>{
    const svg=document.getElementById('city-svg29'),a=svg.createSVGPoint(),matrix=svg.getScreenCTM();a.x=x;a.y=y;const b=a.matrixTransform(matrix);
    return [b.x,b.y];
   },point);
   await p.touchscreen.tap(...xy);
  }
  async function compact(name){
   await story();
   await wait(()=>!motion&&document.querySelector('.shell').classList.contains('has-terminal'));
   assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),640);
   const layout=await p.evaluate(()=>{
    const title=document.querySelector('#place'),tools=document.querySelector('.scene-tools'),a=title.getBoundingClientRect(),b=tools.getBoundingClientRect();
    const maxRight=Math.max(...[title,document.querySelector('#district')].flatMap(e=>{
     const range=document.createRange();range.selectNodeContents(e);
     return Array.from(range.getClientRects(),r=>r.right);
    }));
    return {text:title.textContent,visible:a.width>80&&a.height>9,margin:b.left-maxRight,scroll:title.scrollWidth-a.width};
   });
   await shot(name);
   assert.ok(layout.visible&&layout.margin>=2&&layout.scroll<1,JSON.stringify(layout));
   await p.locator('#drawer-close').tap();
  }
  await p.goto(host+'/index.html');await front('skip');
  const f=await p.evaluate(()=>{
   const raw=Moscow29.coords(KurskWorld50.portal.lat,KurskWorld50.portal.lng);
   const goal=CityWalk30.walkable(raw)?raw:CityWalk30.snap(raw,28);
   const origin=Moscow29.coords(Moscow29.start.lat,Moscow29.start.lng);
   const other=[...Entrances30.list.filter(e=>e.id!==KurskWorld50.portal.id)].map(e=>[e.id,true]);
   // Start with Ira's atlas. Existing entrances may be known, but never Kurskaya.
   return {goal,seed:{...defaults(),origin:'guard',run:true,hp:26,hunger:0,thirst:0,minute:640,x:2,y:4,inventory:{moscowmap:1,water:3,bread:2},flags:{ira:true,moscowAtlas29:true},onMap:true,mapAt:'square',city30:{open:true,pos:origin,seen:{},entrances:Object.fromEntries(other),trip:null,riskLimit:70000}}};
  });
  assert.ok(f.goal);
  await load(f.seed);await wait(()=>CityUI29.active()&&CityTravel30.active());
  const pin=p.locator('#moscow29 [data-city-pin29="portal:5.71"]');
  assert.equal(await pin.count(),0);assert.equal((await save()).campaign24.stations['5.71'],undefined);
  await city('speed:4').tap();assert.equal(await city('speed:4').getAttribute('aria-pressed'),'true');
  await city('plus').tap();await tapMap(f.goal);
  await city('walk').waitFor();
  assert.equal(await pin.count(),0,'Planning from the surface may not reveal the station');
  await city('walk').tap();await city('foundinspect').waitFor({timeout:17000});
  const found=await save();
  assert.equal(found.city30.discovery.id,'5.71');assert.equal(found.city30.entrances['5.71'],true);
  assert.ok(found.city30.trip&&found.city30.trip.p<1,'Travel must stop for discovery before its destination');
  assert.equal(found.campaign24.stations['5.71'],undefined);
  assert.match(await p.locator('.city-discovery31').innerText(),/СТАНЦИЯ ОБНАРУЖЕНА[\s\S]*Курская[\s\S]*Земляной Вал/);
  await city('foundinspect').tap();assert.equal((await save()).city30.discovery.stage,'inspect');
  await reopen();await wait(()=>CityUI29.active()&&CityTravel30.active());
  assert.equal((await save()).city30.discovery.stage,'inspect');await city('foundapproach').tap();
  if(await p.evaluate(()=>CityTravel30.active())){
   await city('enter:portal:5.71').waitFor();
   await city('enter:portal:5.71').tap();
  }
  await region('kursk50-street');
  assert.equal((await save()).campaign24.stations['5.71'],undefined);
  await p.setViewportSize({width:640,height:360});
  await compact('01-compact-street');
  await tap('go:kursk50-yard');await region('kursk50-yard');await compact('02-compact-yard');
  await tap('go:kursk50-hall');await region('kursk50-hall');
  await p.locator('#film42[data-scene="kursk50-opening"] [data-kurskfilm50=skip]:visible').tap();
  assert.equal((await save()).campaign24.stations['5.71'],true);
  assert.equal((await save()).campaign24.stations['3.70'],undefined);
  await tap('go:kursk50-street');await region('kursk50-street');await tap('citymap');await wait(()=>CityUI29.active()&&CityTravel30.active());
  assert.ok(await p.evaluate(()=>!!CityTravel30.data().entrances['5.71']&&!CityTravel30.discovery()));
  assert.deepEqual(errors,[]);assert.deepEqual(bad,[]);
  console.log('PASS real atlas fog/discovery and stop, save and approach, compact controls, correct platform visit, map return.');
 }catch(e){if(p){await p.screenshot({path:PROOF+'/failed.png'}).catch(()=>{});console.error(await p.evaluate(()=>typeof S==='undefined'?null:({zone:S.zone,xy:[S.x,S.y],city:CityTravel30.data(),d:CityTravel30.discovery(),log:S.log.slice(0,4)})).catch(()=>null));}throw e;}
 finally{await browser.close();}
})().catch(err=>{console.error(err);process.exit(1);});
