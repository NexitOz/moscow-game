'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');
const {host,serve,instrumentation}=require('./test-v17.cjs');
const root=process.env.ASSET_ROOT||'assets',out=process.env.PROOF||'build/gait53/proof';
(async()=>{
 fs.mkdirSync(out,{recursive:true});
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox']});
 try{
  const p=await b.newPage({...devices['Pixel 7'],deviceScaleFactor:1,viewport:{width:915,height:412},screen:{width:915,height:412}});
  const error=[],failed=[];p.on('pageerror',err=>error.push(err.message));p.on('response',r=>{if(r.status()>=400)failed.push(r.url())});
  await p.addInitScript(instrumentation);await serve(p,()=>root);await p.goto(host+'/index.html');
  const front=x=>p.locator('[data-front="'+x+'"]:visible').tap();
  await front('skip');
  const base=await p.evaluate(()=>({...defaults(),zone:'surfaceredvillage',x:6,y:9,origin:'rail',ending:'Ответившие',minute:730,
   flags:{ira:true,valve:true,rat:true},red40:{outcome:'public'},inventory:{moscowmap:1,water:3,bread:2,knife:1,raiderjacket:1},hand:'knife',body:'raiderjacket',
   profile:{body:'middle'},run:true,hp:21,xp:260}));
  const load=async state=>{
   await p.evaluate(s=>{if(Front.playing())Front.fromGame();localStorage.setItem('zero-line-01-v1',JSON.stringify(s));},state);
   await p.reload();await front('skip');await front('load');await front('load:auto');
   await p.waitForFunction(()=>Front.playing()&&cameraZone===S.zone&&plates[S.zone].complete&&!cameraMoving);
  };
  const wait=(cb,a)=>p.waitForFunction(cb,a,{timeout:8500});
  const read=()=>p.evaluate(()=>({mode:motion?.mode||'',dist:motion?.distance||0,slot:[S.x,S.y],run:running53(),zone:S.zone}));
  const candidate=()=>p.evaluate(()=>{
   const r=C.getBoundingClientRect(),choices=[],init=iso(S.x,S.y),box=q('.location').getBoundingClientRect();
   for(let x=0;x<=16;x++)for(let y=0;y<=17;y++){
    if(!isTile(x,y)||gateAt(x,y))continue;
    const steps=route(S,{x,y},null,true);if(!steps?.length)continue;
    const [u,v]=iso(x,y),cx=r.left+(u*camera.z+camera.x)/view.w*r.width,cy=r.top+(v*camera.z+camera.y)/view.h*r.height;
    if(cx<r.left+32||cx>r.right-35||cy<r.top+90||cy>r.bottom-17||hitPoint(u,v))continue;
    const distance=Locomotion53.path([S.x,S.y],steps,iso).total;
    if(distance>170)choices.push({touch:[cx,cy],tile:[x,y],distance,end:[u,v]});
   }
   return choices.sort((a,b)=>a.distance-b.distance).find(c=>c.distance>255)||choices.at(-1);
  });
  const canvasShot=path=>p.locator('#board').screenshot({path:out+'/'+path+'.png'});
  const monitor=()=>p.evaluate(()=>{
   window.gaitSamples53=[];window.shots53=[];
   const record=()=>{if(motion){
    const sample=Locomotion53.stance(motion.rail,motion.distance,motion.mode);
    gaitSamples53.push({d:motion.distance,mode:motion.mode,feet:sample.feet});
    if(window.keepFrames53&&gaitSamples53.length%4===0){
     const x=sample.root[0]*camera.z+camera.x,y=sample.root[1]*camera.z+camera.y,z=camera.z,d=view.d,c=document.createElement('canvas');
     c.width=170;c.height=195;const ctx=c.getContext('2d');ctx.drawImage(C,(x-84*z)*d,(y-147*z)*d,170*z*d,195*z*d,0,0,170,195);
     shots53.push(c.toDataURL('image/png').split(',')[1]);
    }
   }requestAnimationFrame(record);};requestAnimationFrame(record);
  });
  const frames=async(name)=>{if(!process.env.RECORD)return;const f=await p.evaluate(()=>shots53);fs.mkdirSync(out+'/'+name,{recursive:true});f.forEach((v,i)=>fs.writeFileSync(out+'/'+name+'/'+String(i).padStart(3,'0')+'.png',Buffer.from(v,'base64')));};
  await load(base);await monitor();if(process.env.RECORD)await p.evaluate(()=>window.keepFrames53=true);
  const target=await candidate();assert.ok(target?.distance>170,JSON.stringify(target));
  await p.touchscreen.tap(...target.touch);await wait(()=>motion?.mode==='walk'&&motion.distance>12);
  await canvasShot('01-single-walk');await wait(()=>!motion);
  assert.deepEqual((await read()).slot,target.tile);
  const walkSamples=await p.evaluate(()=>gaitSamples53);
  assert.ok(walkSamples.length>10&&walkSamples.every(s=>s.mode==='walk'),'legacy run mode leaked to a single tap');
  assert.ok(walkSamples.some(s=>s.feet[0].lift>1)&&walkSamples.some(s=>s.feet[1].lift>1),'both legs must swing');
  await frames('walk');

  await load({...base,hunger:0,thirst:0,survival47:{last:base.minute,fatigue:12,stumble:true,level:4}});await monitor();if(process.env.RECORD)await p.evaluate(()=>window.keepFrames53=true);
  await p.touchscreen.tap(...target.touch);await wait(()=>motion?.mode==='walk'&&motion.distance>11);
  const before=await read();
  await p.touchscreen.tap(target.touch[0]+5,target.touch[1]+4);await wait(()=>motion?.mode==='run');
  assert.ok((await read()).dist>=before.dist,'retap must never reset distance');
  await canvasShot('02-double-run');await wait(()=>!motion);assert.deepEqual((await read()).slot,target.tile);
  await frames('run');
  const runSamples=await p.evaluate(()=>gaitSamples53);
  assert.ok(runSamples.some(s=>s.mode==='run'&&s.feet.some(f=>f.lift>7)),'running should visibly pick up a leg');
  assert.ok(runSamples.slice(1).every((v,i)=>v.d>=runSamples[i].d),'sprint rewinds movement');
  
  const next=await candidate();assert.ok(next);
  await p.touchscreen.tap(...next.touch);await wait(()=>motion?.mode==='walk');
  await wait(()=>!motion);assert.deepEqual((await read()).slot,next.tile,'next route should walk again');
  await load({...base,hunger:8,thirst:1});
  assert.equal(await p.evaluate(()=>Survival47.status(S).canRun),false);
  await p.touchscreen.tap(...target.touch);await wait(()=>motion?.mode==='tired');
  await p.touchscreen.tap(...target.touch);assert.equal((await read()).run,false);
  await wait(()=>!motion);assert.deepEqual((await read()).slot,target.tile);
  assert.equal(error.length,0,error.join(';'));assert.equal(failed.length,0,failed.join('\n'));
  console.log('PASS real mobile touch: one tap walks; second same-area tap accelerates without rewinding; next move walks again; severe hunger vetoes sprint but legacy fatigue does not; legs alternate.');
 }finally{await b.close();}
})().catch(err=>{console.error(err);process.exit(1);});
