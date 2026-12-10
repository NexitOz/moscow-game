'use strict';
const fs=require('node:fs'),path=require('node:path');
const assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');
const {serve,host}=require('./test-v17.cjs');
const root=path.resolve(process.env.ASSET_ROOT||'assets'),out=path.resolve(process.env.OUT||'build/house76-motion');
const svg=p=>p&&[p.x,p.y,p.zone];
const chair=id=>'[data-do="'+id+'"]:visible';
const delay=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--autoplay-policy=no-user-gesture-required']});
 try{
  fs.mkdirSync(out,{recursive:true});
  const viewport={width:916,height:416};
  const p=await b.newPage({...devices['Pixel 7'],deviceScaleFactor:1,viewport,screen:viewport,reducedMotion:'no-preference'});
  p.setDefaultTimeout(28000);
  const errors=[],missing=[];
  p.on('pageerror',e=>errors.push(String(e)));
  p.on('response',x=>{if(x.status()>=400)missing.push(x.url());});
  await serve(p,()=>root);
  const c=await p.context().newCDPSession(p);
  const front=x=>p.locator('[data-front="'+x+'"]:visible').tap();
  const tap=x=>p.locator(chair(x)).first().tap();
  const start=async (zone,x,y,zoom=0,food=0)=>{
   await p.goto(host+'/index.html',{waitUntil:'domcontentloaded'});
   await p.evaluate(({zone,x,y,zoom,food})=>{
    const a={...defaults(),zone,x,y,zoom,origin:'rail',ending:'Ответившие',minute:462,inventory:food?{houndfood:food}:{},xp:90,hp:26,
     flags:{ira:true,rat:true,valve:true},red40:{outcome:'public'},seen:{square:true,sviblovo:true,surfacesviblovo:true,[zone]:true},profile:{body:'middle'}};
    localStorage.setItem('zero-line-01-v1',JSON.stringify(a));
   },{zone,x,y,zoom,food});
   await p.reload({waitUntil:'domcontentloaded'});await front('skip');await front('load');await front('load:auto');
   await p.waitForFunction(z=>Front.playing()&&S.zone===z&&!motion&&cameraZone===z&&HouseVisual75.ready(z),zone);
  };
  let token=null;
  const frame=({data,metadata,sessionId})=>{
   c.send('Page.screencastFrameAck',{sessionId}).catch(()=>{});
   if(!token)return;
   token.frames.push({at:metadata.timestamp,data});
  };
  c.on('Page.screencastFrame',frame);
  const record=async (key,fn)=>{
   token={key,frames:[]};
   if(process.env.RECORD_H76==='1')await c.send('Page.startScreencast',{format:'jpeg',quality:90,maxWidth:916,maxHeight:416,everyNthFrame:1});
   await fn();
   const copy=token;
   if(process.env.RECORD_H76==='1')await c.send('Page.stopScreencast');
   token=null;
   if(process.env.RECORD_H76==='1'){
    const dest=path.join(out,key);fs.mkdirSync(dest,{recursive:true});
    const basis=copy.frames[0]?.at,last=copy.frames.at(-1)?.at;
    assert.ok(copy.frames.length>=20&&last-basis>=1.15,'captured actual client frames');
    const arr=[];
    for(const [i,f] of copy.frames.entries()){
     const file=path.join(dest,String(i).padStart(5,'0')+'.jpg');
     fs.writeFileSync(file,Buffer.from(f.data,'base64'));
     arr.push([file,f.at-basis]);
    }
    fs.writeFileSync(path.join(dest,'frames.json'),JSON.stringify(arr));
    console.log('Actual UI frames:',key,copy.frames.length,(last-basis).toFixed(2)+'s');
   }
  };
  await start('house74-02',6,2);
  await record('01-stairs-water',async()=>{
   await delay(390);
   await tap('go:house74-03');
   await p.waitForFunction(()=>houseFlight76?.phase==='leave');
   assert.equal(await p.evaluate(()=>S.zone),'house74-02');
   await p.waitForFunction(()=>houseFlight76?.phase==='enter'&&S.zone==='house74-03');
   await p.waitForFunction(()=>!houseFlight76&&HouseVisual75.ready(S.zone));
   assert.equal(await p.evaluate(()=>S.minute),463);
   await delay(1280);
   const pxy=await p.evaluate(()=>{
    const r=C.getBoundingClientRect(),[u,v]=iso(4,5);
    return [r.left+(u*camera.z+camera.x)*r.width/1040,r.top+(v*camera.z+camera.y)*r.width/1040];
   });
   await p.touchscreen.tap(...pxy);
   await p.waitForFunction(()=>S.x===4&&S.y===5&&!motion);
   assert.ok(await p.evaluate(()=>houseRipples76.some(p=>p.pool===0)),'footfall in the main puddle');
   await delay(1220);
   await p.screenshot({path:path.join(out,'03-water.png')});
  });
  await start('house74-07',4,4,1,1);
  await p.locator('.console [data-tab="story"]').tap();
  await tap('act:house74-dog');
  await p.waitForFunction(()=>inTalk==='house74-dog'&&!motion);
  const dogTile=await p.evaluate(()=>{const q=Story74.points(S).find(p=>p.a==='house74-dog');return [q.x,q.y,S.zone];});
  await record('02-shorokh',async()=>{
   await delay(350);
   await tap('hound74:feed');
   await p.waitForFunction(()=>houseFeed76&&S.hound74.mode==='following'&&!S.inventory.houndfood);
   assert.deepEqual(svg(await p.evaluate(()=>S.hound74.position)),dogTile);
   await p.waitForFunction(()=>{const f=houseFeed76;return f&&HouseMotion76.feed(performance.now()-f.at).head>.76;});
   await p.screenshot({path:path.join(out,'07-feeding.png')});
   await p.waitForFunction(()=>!houseFeed76);
   assert.deepEqual(svg(await p.evaluate(()=>S.hound74.position)),dogTile);
   await delay(860);
  });
  await p.emulateMedia({reducedMotion:'reduce'});
  await p.waitForFunction(()=>Visuals.reduced.matches);
  await tap('go:house74-08');
  await p.waitForFunction(()=>S.zone==='house74-08'&&!motion&&cameraZone===S.zone);
  assert.equal(await p.evaluate(()=>houseFlight76),null,'reduced motion is an immediate transition');
  assert.equal(await p.evaluate(()=>S.hound74.mode),'following');
  assert.deepEqual(errors,[]);
  assert.deepEqual(missing.filter(x=>x.includes('house76')||x.includes('hound76')),[]);
  console.log('PASS actual touch: staged stairs, puddle response, feeding at the same paw position, reduced motion and companion continuity');
 }finally{await b.close();}
})().catch(err=>{console.error(err);process.exit(1);});
