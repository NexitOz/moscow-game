'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');
const {serve,host}=require('./test-v17.cjs');
const proof=path.resolve('../moscow-motion-062-review'), root=process.env.ASSET_ROOT||path.join(proof,'new','assets');
const shape={width:916,height:416};
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--autoplay-policy=no-user-gesture-required']});
 let aim=null, routeID=null;
 try{
 for(const mode of ['walk','run']){
  const p=await b.newPage({...devices['Pixel 7'],deviceScaleFactor:1,viewport:shape,screen:shape});
  let errors=[];p.on('pageerror',e=>errors.push(e.message));await serve(p,()=>root);
  const url=host+'/index.html?rig62=trace';
  await p.goto(url);
  const front=s=>p.locator('[data-front="'+s+'"]:visible').tap();
  await front('skip');
  await p.evaluate(()=>localStorage.setItem('zero-line-01-v1',JSON.stringify({...defaults(),zone:'surfaceredgate',
    x:10,y:0,origin:'rail',ending:'Ответившие',minute:730,flags:{ira:true,valve:true,rat:true},
    inventory:{moscowmap:1,water:3,bread:2,coat:1},body:'coat',profile:{body:'middle'},zoom:1,hp:22,xp:260})));
  await p.reload();await front('skip');await front('load');await front('load:auto');
  await p.waitForFunction(()=>Front.playing()&&cameraZone===S.zone&&plates[S.zone].naturalWidth&&!cameraMoving&&actors[sheetBody()]?.naturalWidth);
  const target=await p.evaluate(want=>{
   const rect=C.getBoundingClientRect(),a=iso(S.x,S.y),out=[];
   for(let x=0;x<18;x++)for(let y=0;y<18;y++){
    if(!isTile(x,y)||gateAt(x,y))continue;
    const r=route(S,{x,y},null,true);if(!r?.length)continue;
    const [u,v]=iso(x,y),cx=rect.left+(u*camera.z+camera.x)/view.w*rect.width,cy=rect.top+(v*camera.z+camera.y)/view.h*rect.height;
    if(cx<rect.left+22||cx>rect.right-26||cy<rect.top+55||cy>rect.bottom-12||hitPoint(u,v))continue;
    const rail=Locomotion53.path([S.x,S.y],r,iso,'run');
    if(rail.total<125||rail.total>380)continue;
    const [x0,y0]=a,xx=u-x0,yy=v-y0;
    const first=rail.units[0],change=rail.units.slice(1).some(d=>d[0]*first[0]+d[1]*first[1]<.90);
    // Need an actual diagonal on screen, not an axis-aligned shot.
    if(Math.abs(xx)<60||Math.abs(yy)<27)continue;
    out.push({tile:[x,y],xy:[cx,cy],route:r,total:rail.total,
      score:(change?-170:0)-Math.abs(rail.total-240)*.15});
   }
   return out.sort((a,b)=>b.score-a.score).find(o=>!want||o.tile.join(',')===want.join(','));
  },aim);
  assert.ok(target, 'diagonal is not visible');
  if(!aim){aim=target.tile;routeID=JSON.stringify(target.route);}
  else assert.equal(JSON.stringify(target.route),routeID);
  console.log(mode, target);
  await p.evaluate(()=>{
   moscowRig62.on=false;moscowRig62.freezeUpper=true;
   const out=document.createElement('canvas');out.width=960;out.height=332;
   const ctx=out.getContext('2d');const stream=out.captureStream(30);
   const mime='video/webm;codecs=vp8',rec=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:4100000});
   const chunks=[];rec.ondataavailable=e=>chunks.push(e.data);
   window.review62={samples:[],start:performance.now(),done:new Promise(done=>{
    rec.onstop=()=>{const f=new FileReader();f.onload=()=>done(f.result.split(',')[1]);f.readAsDataURL(new Blob(chunks,{type:'video/webm'}));};
   })};
   rec.start();
   function frame(){
    const sample=moscowRig62.last,rt=review62;
    const tile=motion?.draw??[S.x,S.y],[x,y]=iso(...tile);
    const px=(x*camera.z+camera.x)*view.d,py=(y*camera.z+camera.y)*view.d;
    const width=Math.min(437,C.width),height=width*out.height/(out.width*.5);
    const ix=Math.max(0,Math.min(C.width-width,px-width*.51));
    const iy=Math.max(0,Math.min(C.height-height,py-height*.77));
    ctx.drawImage(C,ix,iy,width,height,0,0,480,out.height);
    ctx.drawImage(C,ix,iy,width,height,480,0,480,out.height);
    if(sample){
     const s=480/width,dy=out.height/height;
     ctx.save();ctx.translate(480-ix*s,-iy*dy);ctx.scale(s,dy);ctx.scale(view.d,view.d);ctx.translate(camera.x,camera.y);ctx.scale(camera.z,camera.z);
     LegPaint62.debug(ctx,sample,true,true);
     ctx.restore();
     if(motion)rt.samples.push({t:performance.now()-rt.start,s:sample.speed,d:sample.phaseDistance,
      phase:sample.phase,feet:sample.feet.map(f=>({p:f.plant,w:f.planar,start:f.window,h:f.hip,k:f.knee,a:f.ankle})),
      cam:[camera.x,camera.y,camera.z],position:tile});
    }
    if(performance.now()-rt.start<4300)requestAnimationFrame(frame);else rec.stop();
   }
   requestAnimationFrame(frame);
  });
  await p.waitForTimeout(430);await p.touchscreen.tap(...target.xy);if(mode==='run')await p.touchscreen.tap(...target.xy);
  const data=await p.evaluate(async()=>[await review62.done,review62.samples,[S.x,S.y]]);
  assert.deepEqual(errors,[]);
  assert.deepEqual(data[2],target.tile);
  assert.ok(data[1].length>40,'not enough real rendered frames');assert.ok(data[1].some(row=>mode==='run'?row.s>120:row.s>75));
  const dist=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i])), frames=data[1];
  let maxDrift=0, contacts=0, metrics=0;
  for(let i=1;i<frames.length;i++){
    const prev=frames[i-1],next=frames[i];assert.ok(next.d+1e-7>=prev.d&&next.phase+1e-6>=prev.phase);
    for(let k=0;k<2;k++){
     const a=prev.feet[k],b=next.feet[k];
     if(a.p&&b.p&&a.start===b.start){maxDrift=Math.max(maxDrift,dist(a.w,b.w));contacts++;}
     assert.ok(Math.abs(dist(b.h,b.k)-109*.214)<1e-6);
     assert.ok(Math.abs(dist(b.k,b.a)-109*.207)<1e-6);metrics++;
    }
  }
  assert.ok(maxDrift<1e-6&&contacts>15);
  console.log(mode,JSON.stringify({maxDrift,contacts,metrics,fps:frames.length/(frames.at(-1).t/1e3-frames[0].t/1e3)}));
  fs.writeFileSync(path.join(proof,mode+'.webm'),Buffer.from(data[0],'base64'));
  fs.writeFileSync(path.join(proof,mode+'-frames.json'), JSON.stringify(data[1]));
  await p.close();
 }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)});
