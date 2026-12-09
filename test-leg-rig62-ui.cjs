'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');
const {serve,host}=require('./test-v17.cjs');
const root=process.env.ASSET_ROOT||'assets',proof=process.env.PROOF||'build/rig62';
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox']});
 fs.mkdirSync(proof,{recursive:true});
 try {
  const shape={width:916,height:416};
  const page=await browser.newPage({...devices['Pixel 7'],deviceScaleFactor:1,viewport:shape,screen:shape});
  const failures=[];page.on('pageerror',e=>failures.push(e.message));page.on('response',r=>{if(r.status()>=400)failures.push(r.url())});
  await serve(page,()=>root);await page.goto(host+'/index.html?rig62=trace');
  const front=x=>page.locator('[data-front="'+x+'"]:visible').tap();
  const base=await page.evaluate(()=>({...defaults(),zone:'surfaceredvillage',x:6,y:9,origin:'rail',ending:'Ответившие',minute:730,
   flags:{ira:true,valve:true,rat:true},red40:{outcome:'public'},inventory:{water:4,bread:4,knife:1,raiderjacket:1},
   hand:'knife',body:'raiderjacket',profile:{body:'middle'},zoom:1,hp:23,xp:260}));
  const load=async(state)=>{
   await page.evaluate(s=>{if(Front.playing())Front.fromGame();localStorage.setItem('zero-line-01-v1',JSON.stringify(s));},state);
   await page.reload();await front('skip');await front('load');await front('load:auto');
   await page.waitForFunction(()=>Front.playing()&&cameraZone===S.zone&&plates[S.zone].naturalWidth&&!cameraMoving&&!!moscowRig62.last);
  };
  await load(base);
  const routes=await page.evaluate(()=>{
   const box=bounds(),out=Array(8).fill(null),offsets=[[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]];
   for(let x=box.minX;x<=box.maxX;x++)for(let y=box.minY;y<=box.maxY;y++){
    if(!isTile(x,y)||gateAt(x,y))continue;
    for(const [dx,dy] of offsets)for(const d of [2,3]){
     const ex=x+dx*d,ey=y+dy*d;
     if(!isTile(ex,ey)||gateAt(ex,ey)||hitPoint(...iso(ex,ey)))continue;
     const r=route({x,y},{x:ex,y:ey},null,true);
     if(!r?.length||r.length!==d||!r.every(([i,j],k)=>i===x+(k+1)*dx&&j===y+(k+1)*dy))continue;
     const a=iso(x,y),b=iso(ex,ey),length=Locomotion53.path([x,y],r,iso).total;
     const bearing=Facing57.view(Facing57.angle([b[0]-a[0],b[1]-a[1]])).sector;
     const score=100-Math.abs(length-151)*.24-Math.hypot(x-6,y-9)*3;
     if(!out[bearing]||score>out[bearing].score)out[bearing]={from:[x,y],to:[ex,ey],bearing,score};
    }
   }
   return out;
  });
  assert.equal(routes.filter(Boolean).length,8,JSON.stringify(routes));
  const result=[];
  const point=xy=>page.evaluate(([i,j])=>{
   const r=C.getBoundingClientRect(),[x,y]=iso(i,j);
   return [r.left+(x*camera.z+camera.x)/view.w*r.width,r.top+(y*camera.z+camera.y)/view.h*r.height];
  },xy);
  for(const [n,r] of routes.entries()){
   const gear=['coat','raiderjacket','plate49'][n%3];
   await load({...base,x:r.from[0],y:r.from[1],body:gear,inventory:{...base.inventory,[gear]:1}});
   const stamp=await page.evaluate(t=>{
    const a=iso(S.x,S.y),b=iso(...t);panFocus=[(a[0]+b[0])*.5,(a[1]+b[1])*.5];
    requestPaint();
    window.rigSamples62=[];let last=-1;
    function frame(){
     const m=moscowRig62.last;
     if(m&&motion&&m.phaseDistance!==null&&moscowRig62.seq!==last){
      last=moscowRig62.seq;
      rigSamples62.push({d:m.phaseDistance,phase:m.phase,v:m.speed,sector:Facing57.view(m.yaw).sector,
       feet:m.feet.map(f=>({p:f.plant,start:f.window,world:f.planar,hip:f.hip,knee:f.knee,ankle:f.ankle})),
       z:camera.z,gear:S.body});
     }
     requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
    return moscowRig62.seq;
   },r.to);
   await page.waitForFunction(seq=>!cameraMoving&&moscowRig62.seq>seq+2,stamp,{timeout:8000});
   const pxy=await point(r.to);
   assert.ok(pxy[0]>25&&pxy[0]<891&&pxy[1]>69&&pxy[1]<354,JSON.stringify({r,pxy}));
   const mode=n%2?'run':'walk';
   const picked=await page.evaluate(([clientX,clientY])=>{
    const xy=boardCoords({clientX,clientY});
    return {tile:Depot22.tile(S.zone,...xy),action:hitPoint(...xy)?.a,element:document.elementFromPoint(clientX,clientY)?.id,S:[S.x,S.y]};
   },pxy);
   assert.deepEqual(picked.S,r.from);assert.deepEqual(picked.tile,r.to);assert.equal(picked.action,undefined);
   console.log('tap',n,mode,r,pxy,picked);
   await page.touchscreen.tap(...pxy);
   if(mode==='run')await page.touchscreen.tap(...pxy);
   try {await page.waitForFunction(()=>motion&&moscowRig62.last?.speed>8,undefined,{timeout:6000});}
   catch(e){console.error(await page.evaluate(()=>({tile:[S.x,S.y],target,intent,lastTap,motion:motion?.distance,
    speed:moscowRig62.last?.speed,n:rigSamples62.length,log:S.log.slice(0,3)})));throw e;}
   await page.waitForFunction(t=>motion?.distance>12&&Facing57.view(moscowRig62.last.yaw).sector===t,n);
   if(process.env.RECORD==='1')await page.locator('#board').screenshot({path:path.join(proof,`bearing-${n}.png`)});
   await page.waitForFunction(()=>!motion);
   const data=await page.evaluate(()=>({tile:[S.x,S.y],samples:rigSamples62,still:moscowRig62.last}));
   assert.deepEqual(data.tile,r.to);assert.equal(data.samples.at(-1).gear,gear);assert.ok(data.samples.length>10);
   assert.ok(data.samples.some(v=>v.sector===n&&v.v>35));
   if(mode==='run')assert.ok(data.samples.some(v=>v.v>122));
   let locked=0,drift=0,previous=null;
   const length=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
   for(const f of data.samples){
    assert.ok(!previous||f.d>=previous.d-1e-6&&f.phase>=previous.phase-1e-6);
    for(const [i,t] of f.feet.entries()){
      const prior=previous?.feet[i];
      if(t.p&&prior?.p&&t.start===prior.start){drift=Math.max(drift,length(t.world,prior.world)*f.z);locked++;}
      assert.ok(Math.abs(length(t.hip,t.knee)-.214*109)<1e-6);
      assert.ok(Math.abs(length(t.knee,t.ankle)-.207*109)<1e-6);
    }
    previous=f;
   }
   assert.ok(locked>6&&drift<1e-6);
   assert.ok(data.still.feet.every(f=>f.plant));
   result.push({dir:n,mode,gear,locked,pixelUpperBound:drift});
  }
  await load({...base,zone:'surfaceredgate',x:10,y:0,zoom:1});
  const capture=()=>page.evaluate(()=>({tile:[S.x,S.y],f:moscowRig62.last.feet.map(v=>v.planar),
    phase:moscowRig62.last.phase,camera:[camera.x,camera.y,camera.z],speed:moscowRig62.last.speed,motion:!!motion}));
  const old=await capture();
  const wall=await page.evaluate(()=>{
   const r=C.getBoundingClientRect(),l=layout();
   return [r.left+(l.w*.91*camera.z+camera.x)/view.w*r.width,r.top+(l.h*.50*camera.z+camera.y)/view.h*r.height];
  });
  await page.touchscreen.tap(...wall);
  await page.waitForFunction(()=>!motion&&!cameraMoving);
  let stop=await capture();assert.deepEqual(stop.tile,old.tile);assert.deepEqual(stop.f,old.f);
  assert.equal(stop.phase,old.phase);assert.equal(stop.speed,0);
  await page.locator('#zoom').tap();await page.waitForFunction(()=>!cameraMoving);
  stop=await capture();assert.notDeepEqual(stop.camera,old.camera);assert.deepEqual(stop.f,old.f);
  assert.deepEqual(failures,[]);
  console.log('PASS actual taps in eight distinct bearings; planted contact, original outfit, blocked wall, camera change and stop',JSON.stringify(result));
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exit(1)});
