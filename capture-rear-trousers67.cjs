'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');
const zone=process.env.GAIT_SCENE||'square';
const {serve,host}=require('./test-v17.cjs');
const dir=path.resolve(process.env.PROOF||'../gait67-review'),root=process.env.ASSET_ROOT||'assets';
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--autoplay-policy=no-user-gesture-required']});
 try{
  fs.mkdirSync(dir,{recursive:true});
  const shape={width:916,height:416},p=await b.newPage({...devices['Pixel 7'],deviceScaleFactor:1,viewport:shape,screen:shape});
  p.setDefaultTimeout(9500);
  const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
  await serve(p,()=>root);await p.goto(host+'/index.html?gaitProbe=1');
  const front=x=>p.locator('[data-front="'+x+'"]:visible').tap();
  const base=await p.evaluate(zone=>({...defaults(),zone,x:6,y:9,origin:'rail',ending:'Ответившие',minute:411,
   flags:{ira:true,valve:true,rat:true},red40:{outcome:'public'},inventory:{water:4,bread:4},
   hand:null,body:null,profile:{body:'middle'},zoom:0,hp:23,xp:260}),zone);
  const load=async(state)=>{
   await p.evaluate(s=>{if(Front.playing())Front.fromGame();localStorage.setItem('zero-line-01-v1',JSON.stringify(s));},state);
   await p.reload();await front('skip');await front('load');await front('load:auto');
   await p.waitForFunction(()=>Front.playing()&&cameraZone===S.zone&&plates[S.zone].naturalWidth&&!cameraMoving&&!!gaitProbe63.last);
  };
  await load(base);
  const route=await p.evaluate(()=>{
   const box=bounds(),out=[],offsets=[[1,-1],[1,0],[0,1],[-1,1],[-1,0],[0,-1],[1,1],[-1,-1]];
   for(let x=box.minX;x<=box.maxX;x++)for(let y=box.minY;y<=box.maxY;y++){
    if(!isTile(x,y)||gateAt(x,y))continue;
    for(const [dx,dy] of offsets)for(let d=4;d<=10;d++){
     const ex=x+dx*d,ey=y+dy*d;
     if(!isTile(ex,ey)||gateAt(ex,ey)||hitPoint(...iso(ex,ey)))continue;
     const r=route({x,y},{x:ex,y:ey},null,true);
     if(!r?.length||r.length!==d||!r.every(([i,j],k)=>i===x+(k+1)*dx&&j===y+(k+1)*dy))continue;
     const a=iso(x,y),b=iso(ex,ey),length=Locomotion53.path([x,y],r,iso).total;
     if(length<295||length>540||Math.abs(b[1]-a[1])>229)continue;
     const facing=Facing57.view(Facing57.angle([b[0]-a[0],b[1]-a[1]]));
     const a0=Facing57.angle([b[0]-a[0],b[1]-a[1]]);
     if(!facing.rear||facing.direction<0||a0< -1.32||a0>-.47)continue;
     // Choose the visible three-quarter diagonal from the diagnosis, not a pure side or rear view.
     const score=160-Math.abs(a0+.73)*90-Math.abs(length-405)*.17-Math.hypot(x-6,y-9)*.3;
     out.push({from:[x,y],to:[ex,ey],length,r,score});
    }
   }
   return out.sort((a,b)=>b.score-a.score)[0];
  });
  assert.ok(route,'No long straight portrait-safe route on the actual map');console.log(route);
  await load({...base,x:route.from[0],y:route.from[1]});
  const stamp=await p.evaluate(t=>{
    const a=iso(S.x,S.y),b=iso(...t);panFocus=[(a[0]+b[0])*.5,(a[1]+b[1])*.5+22];
    requestPaint();
    return gaitProbe63.seq;
  },route.to);
  await p.waitForFunction(s=>gaitProbe63.seq>s+2&&!cameraMoving,stamp);
  const point=xy=>p.evaluate(([i,j])=>{
   const r=C.getBoundingClientRect(),[x,y]=iso(i,j);
   return [r.left+(x*camera.z+camera.x)/view.w*r.width,r.top+(y*camera.z+camera.y)/view.h*r.height];
  },xy);
  const tap=async(t=route.to)=>{
   const pxy=await point(t);
   const pinfo=await p.evaluate(([clientX,clientY])=>{
    const xy=boardCoords({clientX,clientY});
    return {tile:Depot22.tile(S.zone,...xy),action:hitPoint(...xy)?.a,element:document.elementFromPoint(clientX,clientY)?.id,tag:document.elementFromPoint(clientX,clientY)?.outerHTML?.slice(0,200),p:[clientX,clientY],S:[S.x,S.y]};
   },pxy);
   assert.deepEqual(pinfo.tile,t);assert.equal(pinfo.element,'board',JSON.stringify(pinfo));assert.equal(pinfo.action,undefined);
   await p.touchscreen.tap(...pxy);
  };
  await p.evaluate(()=>{
   const original=true;
   const out=Object.assign(document.createElement('canvas'),{width:1280,height:640});
   const ctx=out.getContext('2d',{alpha:false}),chunks=[];
   const W=original?346:492,H=556,L=22,T=62,R=original?755:534,RW=1258-R;
   const make=()=>Object.assign(document.createElement('canvas'),{width:W,height:H});
   const plate=make(),prevPlate=original?make():null;
   const flat=plate.getContext('2d',{alpha:false}),previous=prevPlate?.getContext('2d',{alpha:false});
   let closeFrames=0;
   const onNeutral=(flat,paint,x,y)=>{
    flat.setTransform(1,0,0,1,0,0);
    const bg=flat.createLinearGradient(0,0,0,H);
    bg.addColorStop(0,'#939a96');bg.addColorStop(.79,'#757f79');bg.addColorStop(1,'#66716b');
    flat.fillStyle=bg;flat.fillRect(0,0,W,H);
    flat.save();
    const scale=3.82;
    flat.setTransform(scale,0,0,scale,W*.50-scale*x,H*.875-scale*y);
    paint(flat);flat.restore();
   };
   gaitProbe63.drawNeutral=(paint,x,y,h,sample)=>{
    onNeutral(flat,paint,x,y);
    if(original)onNeutral(previous,c=>StrideArt53.draw(c,{...sample,previewWaist66:true}),x,y);
    closeFrames++;
   };
   const rec=new MediaRecorder(out.captureStream(60),{mimeType:'video/webm;codecs=vp8',videoBitsPerSecond:8400000});
   window.film63={stop:false,start:performance.now(),samples:[],done:new Promise(done=>{
    rec.ondataavailable=e=>e.data.size&&chunks.push(e.data);
    rec.onstop=()=>{const r=new FileReader();r.onload=()=>done(r.result.split(',')[1]);r.readAsDataURL(new Blob(chunks,{type:'video/webm'}));};
   })};
   let last=-1,originalRail=null;
   const frame=()=>{
    const [wx,wy]=iso(...(motion?.draw??[S.x,S.y]));
    const sx=(wx*camera.z+camera.x)*view.d,sy=(wy*camera.z+camera.y)*view.d;
    const min=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
    const cw=Math.min(C.width,C.height*RW/H,original?239:334),ch=cw*H/RW;
    const x=min(sx-cw*.5,0,C.width-cw),y=min(sy-ch*.79,0,C.height-ch);
    ctx.fillStyle='#192320';ctx.fillRect(0,0,out.width,out.height);
    ctx.font='600 25px sans-serif';ctx.fillStyle='#ecf5ed';ctx.textBaseline='middle';
    ctx.fillText('До · 0.66',L,32);
    ctx.fillText('Новый пояс и бёдра',L+W+20,32);
    ctx.fillText('В игре',R,32);
    ctx.font='500 20px sans-serif';ctx.fillStyle='#c1d9c9';ctx.textAlign='right';
    ctx.fillText('1×',R+RW,33);ctx.textAlign='left';
    if(original)ctx.drawImage(prevPlate,L,T);
    ctx.drawImage(plate,original?L+W+20:L,T);
    ctx.drawImage(C,x,y,cw,ch,R,T,RW,H);
    if(closeFrames)film63.closeFrames=closeFrames;
    if(gaitProbe63.last&&last!==gaitProbe63.seq){
     last=gaitProbe63.seq;
     if(!originalRail&&motion)originalRail=motion.rail;
     const q=gaitProbe63.last,g=q.rig;
     film63.samples.push({t:performance.now()-film63.start,mode:motion?.mode||'rest',yaw:g.yaw,hand:!!S.hand,same:!motion||originalRail===motion.rail,seed:!!motion?.rail?.seed,
      d:g.phaseDistance,v:g.speed,phase:g.phase,ev:g.events,lead:g.lead,z:g.center[2],feet:g.feet.map(f=>({p:f.plant,w:f.planar,s:f.sole,start:f.window,h:f.hip,k:f.knee,a:f.ankle})),
      bend:q.bend,arms:q.arms,coat:q.coat,lean:q.lean,view66:q.view66});
    }
    if(film63.stop)rec.stop();else requestAnimationFrame(frame);
   };
   rec.start();requestAnimationFrame(frame);
  });
  await p.waitForTimeout(380);await tap();
  // Walk resets camera panning. Restore the framing, not the route or input,
  // so the genuine sprint retaps stay above the game's touch HUD.
  await p.evaluate(t=>{const b=iso(...t);const a=iso(...motion.draw);panFocus=[(a[0]+b[0])*.5,(a[1]+b[1])*.5+22];requestPaint();},route.to);
  await p.waitForFunction(()=>motion?.mode==='walk'&&motion.distance>70);
  console.log('before sprint',await p.evaluate(()=>({mode:motion.mode,d:motion.distance})));
  await tap();await tap();
  await p.waitForFunction(()=>motion?.mode==='run'&&motion.speed>142);
  await p.waitForFunction(()=>!motion);
  await p.waitForTimeout(320);
  const back=route.r[Math.max(0,route.r.length-3)];
  const prev=await p.evaluate(t=>{const [x,y]=iso(...t);panFocus=[x,y+48];requestPaint();return gaitProbe63.seq;},back);
  await p.waitForFunction(prev=>gaitProbe63.seq>prev+2&&!cameraMoving,prev);
  await tap(back);
  await p.waitForFunction(()=>motion?.mode==='walk'&&motion.distance>6);
  await p.waitForFunction(()=>!motion);
  await p.waitForTimeout(350);
  const [webm,samples,tile,closeFrames]=await p.evaluate(()=>{film63.stop=true;return film63.done.then(v=>[v,film63.samples,[S.x,S.y],film63.closeFrames]);});
  assert.ok(closeFrames>=100,'neutral camera did not receive live frames');
  assert.deepEqual(tile,back);assert.deepEqual(errors,[]);
  fs.writeFileSync(path.join(dir,'rear-trousers67-1x.webm'),Buffer.from(webm,'base64'));
  fs.writeFileSync(path.join(dir,'rear-trousers67-1x.json'),JSON.stringify(samples));
  const walk=samples.filter(x=>x.mode==='walk'&&x.v>75),run=samples.filter(x=>x.mode==='run'&&x.v>145);
  const flights=run.filter(x=>x.ev.flight&&x.feet.every(f=>!f.p));
  assert.ok(walk.length>=17&&run.length>=32&&flights.length>=4,JSON.stringify({walk:walk.length,run:run.length,flight:flights.length}));
  assert.ok(run.some(x=>x.bend.some(v=>v>.62)));
  assert.ok(samples.some(x=>x.yaw<-.35||x.yaw>1.82),'recording must show the turned body');
  assert.ok(samples.filter(x=>x.view66==='bodymiddle66rear'&&x.mode==='run').length>30,'capture must run in the actual rear portrait');
  let d=0,pairs=0,last=null,knees=0,armMatch=0;
  const length=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
  for(const s of samples){
   for(const [i,t] of s.feet.entries()){
    if(last&&t.p&&last.feet[i].p&&t.start===last.feet[i].start&&s.mode!=='rest'&&last.mode!=='rest'&&s.same===last.same){d=Math.max(d,length(t.w,last.feet[i].w));pairs++;}
    assert.ok(Math.abs(length(t.h,t.k)-109*.214)<1e-6&&Math.abs(length(t.k,t.a)-109*.207)<1e-6);
    knees++;
   }
   if(s.v>145&&Math.abs(s.lead)>.22&&Math.sign(s.arms[0]-s.arms[1])===Math.sign(s.lead))armMatch++;
   last=s;
  }
  assert.ok(d<1e-6&&armMatch>=18,JSON.stringify({d,armMatch}));
  console.log('PASS actual floor contacts, arm counter-phase, toe-off/flight/landing model and coat on one live route',
   JSON.stringify({walk:walk.length,run:run.length,air:flights.length,locked:pairs,maxDrift:d,knees,armMatch,
    bends:Math.max(...run.map(x=>Math.max(...x.bend))),subject:'bodymiddle'}));
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exit(1)});
