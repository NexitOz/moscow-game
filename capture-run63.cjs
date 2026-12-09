'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');
const {serve,host}=require('./test-v17.cjs');
const dir=path.resolve(process.env.PROOF||'../moscow-motion-063-review'),root=process.env.ASSET_ROOT||'assets';
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--autoplay-policy=no-user-gesture-required']});
 try{
  fs.mkdirSync(dir,{recursive:true});
  const shape={width:916,height:416},p=await b.newPage({...devices['Pixel 7'],deviceScaleFactor:1,viewport:shape,screen:shape});
  p.setDefaultTimeout(9500);
  const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
  await serve(p,()=>root);await p.goto(host+'/index.html?gaitProbe=1');
  const front=x=>p.locator('[data-front="'+x+'"]:visible').tap();
  const base=await p.evaluate(()=>({...defaults(),zone:'surfaceredvillage',x:6,y:9,origin:'rail',ending:'Ответившие',minute:730,
   flags:{ira:true,valve:true,rat:true},red40:{outcome:'public'},inventory:{water:4,bread:4,coat:1},
   hand:null,body:'coat',profile:{body:'middle'},zoom:0,hp:23,xp:260}));
  const load=async(state)=>{
   await p.evaluate(s=>{if(Front.playing())Front.fromGame();localStorage.setItem('zero-line-01-v1',JSON.stringify(s));},state);
   await p.reload();await front('skip');await front('load');await front('load:auto');
   await p.waitForFunction(()=>Front.playing()&&cameraZone===S.zone&&plates[S.zone].naturalWidth&&!cameraMoving&&!!gaitProbe63.last);
  };
  await load(base);
  const route=await p.evaluate(()=>{
   const box=bounds(),out=[],offsets=[[1,-1],[1,0],[0,1],[-1,1],[-1,0],[0,-1]];
   for(let x=box.minX;x<=box.maxX;x++)for(let y=box.minY;y<=box.maxY;y++){
    if(!isTile(x,y)||gateAt(x,y))continue;
    for(const [dx,dy] of offsets)for(let d=5;d<=10;d++){
     const ex=x+dx*d,ey=y+dy*d;
     if(!isTile(ex,ey)||gateAt(ex,ey)||hitPoint(...iso(ex,ey)))continue;
     const r=route({x,y},{x:ex,y:ey},null,true);
     if(!r?.length||r.length!==d||!r.every(([i,j],k)=>i===x+(k+1)*dx&&j===y+(k+1)*dy))continue;
     const a=iso(x,y),b=iso(ex,ey),length=Locomotion53.path([x,y],r,iso).total;
     if(length<387||length>520||Math.abs(b[1]-a[1])>229)continue;
     const facing=Facing57.view(Facing57.angle([b[0]-a[0],b[1]-a[1]]));
     const score=Math.abs(facing.u)*40+facing.v*8-Math.abs(length-480)*.20-Math.hypot(x-6,y-9)*.3;
     out.push({from:[x,y],to:[ex,ey],length,r,score});
    }
   }
   return out.sort((a,b)=>b.score-a.score)[0];
  });
  assert.ok(route,'No long straight portrait-safe route on the actual map');console.log(route);
  await load({...base,x:route.from[0],y:route.from[1]});
  const stamp=await p.evaluate(t=>{
    const a=iso(S.x,S.y),b=iso(...t);panFocus=[(a[0]+b[0])*.5,(a[1]+b[1])*.5+14];
    requestPaint();
    return gaitProbe63.seq;
  },route.to);
  await p.waitForFunction(s=>gaitProbe63.seq>s+2&&!cameraMoving,stamp);
  const point=xy=>p.evaluate(([i,j])=>{
   const r=C.getBoundingClientRect(),[x,y]=iso(i,j);
   return [r.left+(x*camera.z+camera.x)/view.w*r.width,r.top+(y*camera.z+camera.y)/view.h*r.height];
  },xy);
  const tap=async()=>{
   const pxy=await point(route.to);
   const pinfo=await p.evaluate(([clientX,clientY])=>{
    const xy=boardCoords({clientX,clientY});
    return {tile:Depot22.tile(S.zone,...xy),action:hitPoint(...xy)?.a,element:document.elementFromPoint(clientX,clientY)?.id,S:[S.x,S.y]};
   },pxy);
   assert.deepEqual(pinfo.tile,route.to);assert.equal(pinfo.element,'board');assert.equal(pinfo.action,undefined);
   await p.touchscreen.tap(...pxy);
  };
  await p.evaluate(()=>{
   const out=Object.assign(document.createElement('canvas'),{width:720,height:420});
   const ctx=out.getContext('2d'),chunks=[];
   const rec=new MediaRecorder(out.captureStream(60),{mimeType:'video/webm;codecs=vp8',videoBitsPerSecond:5800000});
   window.film63={stop:false,start:performance.now(),samples:[],done:new Promise(done=>{
    rec.ondataavailable=e=>chunks.push(e.data);
    rec.onstop=()=>{const r=new FileReader();r.onload=()=>done(r.result.split(',')[1]);r.readAsDataURL(new Blob(chunks,{type:'video/webm'}));};
   })};
   let last=-1,originalRail=null;
   const frame=()=>{
    const [wx,wy]=iso(...(motion?.draw??[S.x,S.y]));
    const sx=(wx*camera.z+camera.x)*view.d,sy=(wy*camera.z+camera.y)*view.d;
    const w= Math.min(344,C.width),h=w*out.height/out.width;
    const x=Math.min(C.width-w,Math.max(0,sx-w*.5)),y=Math.min(C.height-h,Math.max(0,sy-h*.795));
    ctx.drawImage(C,x,y,w,h,0,0,out.width,out.height);
    if(gaitProbe63.last&&last!==gaitProbe63.seq){
     last=gaitProbe63.seq;
     if(!originalRail&&motion)originalRail=motion.rail;
     const q=gaitProbe63.last,g=q.rig;
     film63.samples.push({t:performance.now()-film63.start,mode:motion?.mode||'rest',same:!motion||originalRail===motion.rail,seed:!!motion?.rail?.seed,
      d:g.phaseDistance,v:g.speed,phase:g.phase,ev:g.events,lead:g.lead,z:g.center[2],feet:g.feet.map(f=>({p:f.plant,w:f.planar,s:f.sole,start:f.window,h:f.hip,k:f.knee,a:f.ankle})),
      bend:q.bend,arms:q.arms,coat:q.coat,lean:q.lean});
    }
    if(film63.stop)rec.stop();else requestAnimationFrame(frame);
   };
   rec.start();requestAnimationFrame(frame);
  });
  await p.waitForTimeout(380);await tap();
  await p.waitForFunction(()=>motion?.mode==='walk'&&motion.distance>94);
  console.log('before sprint',await p.evaluate(()=>({mode:motion.mode,d:motion.distance})));
  await tap();await tap();
  await p.waitForFunction(()=>motion?.mode==='run'&&motion.speed>142);
  await p.waitForFunction(()=>!motion);
  await p.waitForTimeout(420);
  const [webm,samples,tile]=await p.evaluate(()=>{film63.stop=true;return film63.done.then(v=>[v,film63.samples,[S.x,S.y]]);});
  assert.deepEqual(tile,route.to);assert.deepEqual(errors,[]);
  fs.writeFileSync(path.join(dir,'walk-then-run.webm'),Buffer.from(webm,'base64'));
  fs.writeFileSync(path.join(dir,'walk-then-run.json'),JSON.stringify(samples));
  assert.ok(samples.every(x=>x.same),'same-goal retap restarted the route');
  const walk=samples.filter(x=>x.mode==='walk'&&x.v>75),run=samples.filter(x=>x.mode==='run'&&x.v>145);
  const flights=run.filter(x=>x.ev.flight&&x.feet.every(f=>!f.p));
  assert.ok(walk.length>=22&&run.length>=32&&flights.length>=7,JSON.stringify({walk:walk.length,run:run.length,flight:flights.length}));
  assert.ok(run.some(x=>x.bend[0]>.82&&x.bend[1]>.8));
  let d=0,pairs=0,last=null,knees=0,armMatch=0;
  const length=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
  for(const s of samples){
   for(const [i,t] of s.feet.entries()){
    if(last&&t.p&&last.feet[i].p&&t.start===last.feet[i].start&&s.mode!=='rest'&&last.mode!=='rest'){d=Math.max(d,length(t.w,last.feet[i].w));pairs++;}
    assert.ok(Math.abs(length(t.h,t.k)-109*.214)<1e-6&&Math.abs(length(t.k,t.a)-109*.207)<1e-6);
    knees++;
   }
   if(s.v>145&&Math.abs(s.lead)>.22&&Math.sign(s.arms[0]-s.arms[1])===Math.sign(s.lead))armMatch++;
   last=s;
  }
  assert.ok(d<1e-6&&armMatch>=20);
  console.log('PASS actual floor contacts, arm counter-phase, toe-off/flight/landing model and coat on one live route',
   JSON.stringify({walk:walk.length,run:run.length,air:flights.length,locked:pairs,maxDrift:d,knees,armMatch,
    bends:Math.max(...run.map(x=>Math.max(...x.bend))),coat:Math.max(...run.map(x=>Math.hypot(x.coat.x,x.coat.y)))}));
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exit(1)});
