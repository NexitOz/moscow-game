'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');
const {serve,host}=require('./test-v17.cjs');
const root=process.env.ASSET_ROOT||'assets',proof=process.env.PROOF||'build/facing57-ui';
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox']});
 try{
  fs.mkdirSync(proof,{recursive:true});
  const p=await browser.newPage({...devices['Pixel 7'],deviceScaleFactor:1,viewport:{width:915,height:412},screen:{width:915,height:412}});
  const failures=[];p.on('pageerror',e=>failures.push(e.message));p.on('response',r=>{if(r.status()>=400)failures.push(r.url())});
  await serve(p,()=>root);await p.goto(host+'/index.html');
  const front=x=>p.locator('[data-front="'+x+'"]:visible').tap();
  const base=await p.evaluate(()=>({...defaults(),zone:'surfaceredvillage',x:6,y:9,origin:'rail',ending:'Ответившие',minute:730,
   flags:{ira:true,valve:true,rat:true},red40:{outcome:'public'},inventory:{water:4,bread:4,knife:1,raiderjacket:1},hand:'knife',body:'raiderjacket',
   profile:{body:'middle'},zoom:1,hp:23,xp:260}));
  const load=async(state)=>{
   await p.evaluate(s=>{if(Front.playing())Front.fromGame();localStorage.setItem('zero-line-01-v1',JSON.stringify(s));},state);
   await p.reload();await front('skip');await front('load');await front('load:auto');
   await p.waitForFunction(()=>Front.playing()&&cameraZone===S.zone&&plates[S.zone].naturalWidth&&!cameraMoving);
  };
  const discover=()=>p.evaluate(()=>{
   const rect=C.getBoundingClientRect(),choices=[],box=bounds();
   for(let x=box.minX;x<=box.maxX;x++)for(let y=box.minY;y<=box.maxY;y++){
    if(!isTile(x,y)||gateAt(x,y))continue;
    const steps=route(S,{x,y},null,true);if(!steps?.length)continue;
    const [u,v]=iso(x,y),cx=rect.left+(u*camera.z+camera.x)/view.w*rect.width,cy=rect.top+(v*camera.z+camera.y)/view.h*rect.height;
    if(cx<rect.left+54||cx>rect.right-56||cy<rect.top+71||cy>rect.bottom-28||hitPoint(u,v))continue;
    const rail=Locomotion53.path([S.x,S.y],steps,iso),d=rail.total;
    if(d<155||d>365)continue;
    const sectors=Array.from({length:Math.floor(d/7)},(_,i)=>Facing57.view(Facing57.angle(Locomotion53.direction(rail,7*(i+1)))).sector);
    const rear=sectors.filter(s=>s>=5).length;
    choices.push({xy:[cx,cy],tile:[x,y],d,front:sectors.length-rear,rear,turns:new Set(sectors).size,final:sectors.at(-1)});
   }
   return choices;
  });
  const capture=process.env.RECORD==='1';const runs=[];
  for(const [name,mode,wanted] of [['toward','walk','front'],['away','run','rear'],['corner','walk','turns']]){
   await load(base);
   const options=await discover();
   const dest=options.sort((a,b)=>b[wanted]-a[wanted]||b.d-a.d)[0];
   assert.ok(dest&&dest[wanted]>=(wanted==='turns'?2:3),JSON.stringify(options.slice(0,3)));
   await p.evaluate((capture)=>{
    let time=-1e9;
    window.run57=[];window.shots57=[];
    const frame=t=>{
     if(motion&&heroFace57&&t-time>31){
      time=t;
      const view57=Facing57.view(heroFace57.a,heroFace57.side);
      const n=motion.distance,pose=Locomotion53.stance(motion.rail,n,motion.mode);
      run57.push({a:heroFace57.a,goal:heroFace57.wanted,view:view57,phase:pose.phase,feet:pose.feet,flight:pose.flight,mode:motion.mode,n,t,gear:S.body});
      if(capture&&(run57.length%2===0)){
       const canvas=document.createElement('canvas'),s=canvas.getContext('2d');
       canvas.width=C.width;canvas.height=C.height;s.drawImage(C,0,0);shots57.push(canvas.toDataURL('image/png').split(',')[1]);
      }
     }
     requestAnimationFrame(frame);
    };requestAnimationFrame(frame);
   },capture);
   await p.touchscreen.tap(...dest.xy);
   if(mode==='run'){
    await p.waitForFunction(()=>motion?.mode==='walk'&&motion.distance>4);
    await p.touchscreen.tap(...dest.xy);
    await p.waitForFunction(()=>motion?.mode==='run');
   }else await p.waitForFunction(()=>motion?.mode==='walk');
   await p.waitForFunction(()=>!motion);
   assert.deepEqual(await p.evaluate(()=>[S.x,S.y]),dest.tile);
   const observed=await p.evaluate(()=>({samples:run57,finished:heroFace57}));
   assert.ok(observed.samples.length>10,JSON.stringify({name,frames:observed.samples.length}));
   assert.ok(observed.samples.every(v=>v.gear==='raiderjacket'&&(v.feet.some(f=>f.planted)||v.mode==='run'&&v.flight)));
   assert.ok(observed.samples.some(v=>v.mode===mode));
   if(name==='toward')assert.ok(observed.samples.some(v=>!v.view.rear&&v.view.v>.20));
   if(name==='away')assert.ok(observed.samples.some(v=>v.mode==='run'&&v.view.rear));
   if(name==='corner')assert.ok(new Set(observed.samples.map(v=>v.view.sector)).size>1,
    'corner should visibly change the heading across frames: '+JSON.stringify(observed.samples.map(v=>v.view.sector)));
   assert.ok(observed.finished,'the actor must keep its direction after stopping');
   const final=observed.finished.wanted;
   await p.waitForFunction(end=>Math.abs(Facing57.wrap(heroFace57.a-end))<.055,final);
   runs.push({name,frames:observed.samples.length,angles:[...new Set(observed.samples.map(v=>v.view.sector))]});
   await p.locator('#board').screenshot({path:proof+'/'+name+'-stop.png'});
   if(capture){
    const dir=proof+'/'+name;fs.mkdirSync(dir,{recursive:true});
    const frames=await p.evaluate(()=>shots57);
    frames.forEach((f,i)=>fs.writeFileSync(dir+'/'+String(i).padStart(3,'0')+'.png',Buffer.from(f,'base64')));
   }
  }
  assert.deepEqual(failures,[]);
  console.log('PASS real scene taps: toward, away on a sprint, turning on a route, retained orientation and outfit at rest.',JSON.stringify(runs));
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exit(1);});
