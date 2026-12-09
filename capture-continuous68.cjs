'use strict';
const fs=require('node:fs'),path=require('node:path');
const assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');
const {serve,host}=require('./test-v17.cjs');
const root=process.env.ASSET_ROOT||'assets',out=path.resolve(process.env.PROOF||'build/continuous68');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--autoplay-policy=no-user-gesture-required']});
 try{
  fs.mkdirSync(out,{recursive:true});
  const shape={width:916,height:416},p=await b.newPage({...devices['Pixel 7'],deviceScaleFactor:1,viewport:shape,screen:shape});
  p.setDefaultTimeout(11000);
  const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
  await serve(p,()=>root);await p.goto(host+'/index.html?gaitProbe=1');
  const front=x=>p.locator('[data-front="'+x+'"]:visible').tap();
  await p.evaluate(()=>localStorage.setItem('zero-line-01-v1',JSON.stringify({...defaults(),zone:'square',x:5,y:9,origin:'rail',ending:'Ответившие',minute:411,
   flags:{ira:true,valve:true,rat:true},red40:{outcome:'public'},inventory:{water:4,bread:4},
   hand:null,body:null,profile:{body:'middle'},zoom:1,hp:23,xp:260})));
  await p.reload();await front('skip');await front('load');await front('load:auto');
  await p.waitForFunction(()=>Front.playing()&&cameraZone===S.zone&&plates[S.zone].naturalWidth&&!cameraMoving&&!!gaitProbe63.last);
  const frame=async(d)=>{
   const seq=await p.evaluate(dest=>{
    const a=iso(...(motion?.draw??[S.x,S.y])),b=iso(...dest);
    panFocus=[(a[0]+b[0])*.5,(a[1]+b[1])*.5+22];requestPaint();
    return gaitProbe63.seq;
   },d);
   await p.waitForFunction(n=>gaitProbe63.seq>n+1&&!cameraMoving,seq);
  };
  const tap=async(target)=>{
   const v=await p.evaluate(([i,j])=>{
    const r=C.getBoundingClientRect(),[x,y]=iso(i,j);
    const clientX=r.left+(x*camera.z+camera.x)/view.w*r.width,clientY=r.top+(y*camera.z+camera.y)/view.h*r.height;
    const xy=boardCoords({clientX,clientY});
    return {element:document.elementFromPoint(clientX,clientY)?.id,hit:hitPoint(...xy)?.a,actual:Depot22.tile(S.zone,...xy),p:[clientX,clientY]};
   },target);
   assert.deepEqual(v.actual,target);assert.equal(v.element,'board',JSON.stringify(v));assert.equal(v.hit,undefined,JSON.stringify(v));
   await p.touchscreen.tap(...v.p);
  };
  await frame([5,3]);
  await p.evaluate(()=>{
   const out=Object.assign(document.createElement('canvas'),{width:1280,height:656}),ctx=out.getContext('2d',{alpha:false}),parts=[];
   const H=560,W=340,Y=63,U=737,V=521;
   const layers=[0,1].map(()=>Object.assign(document.createElement('canvas'),{width:W,height:H}));
   const sim=[];
   function neutral(canvas,paint,x,y){
    const c=canvas.getContext('2d',{alpha:false});c.setTransform(1,0,0,1,0,0);
    const bg=c.createLinearGradient(0,0,0,H);
    bg.addColorStop(0,'#939a96');bg.addColorStop(.79,'#757f79');bg.addColorStop(1,'#66716b');
    c.fillStyle=bg;c.fillRect(0,0,W,H);c.save();
    const scale=3.82;c.setTransform(scale,0,0,scale,W*.50-scale*x,H*.91-scale*y);
    paint(c);c.restore();
   }
   gaitProbe63.drawNeutral=(paint,x,y,h,sample)=>{
    neutral(layers[0],c=>StrideArt53.draw(c,{...sample,previewOld68:true}),x,y);
    neutral(layers[1],paint,x,y);
   };
   const rec=new MediaRecorder(out.captureStream(60),{mimeType:'video/webm;codecs=vp8',videoBitsPerSecond:8800000});
   window.film68={samples:sim,stop:false,done:new Promise(done=>{
    rec.ondataavailable=e=>e.data.size&&parts.push(e.data);
    rec.onstop=()=>{const r=new FileReader();r.onload=()=>done(r.result.split(',')[1]);r.readAsDataURL(new Blob(parts,{type:'video/webm'}));};
   })};
   let last=-1,zero=performance.now();
   const min=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
   const render=()=>{
    const [wx,wy]=iso(...(motion?.draw??[S.x,S.y])), sx=(wx*camera.z+camera.x)*view.d,sy=(wy*camera.z+camera.y)*view.d;
    const cropW=Math.min(C.width,C.height*V/H,294),cropH=cropW*H/V;
    const xx=min(sx-cropW*.47,0,C.width-cropW),yy=min(sy-cropH*.86,0,C.height-cropH);
    ctx.fillStyle='#192320';ctx.fillRect(0,0,out.width,out.height);
    ctx.fillStyle='#edf5ee';ctx.font='bold 25px sans-serif';ctx.textBaseline='middle';
    ctx.fillText('До · 0.67',22,31);ctx.fillText('Исправлено · 0.68',377,31);ctx.fillText('В игре',U,31);
    ctx.fillStyle='#b9ccba';ctx.font='500 23px sans-serif';ctx.fillText('1×',1216,31);
    ctx.drawImage(layers[0],22,Y);ctx.drawImage(layers[1],377,Y);
    ctx.drawImage(C,xx,yy,cropW,cropH,U,Y,V,H);
    const o=gaitProbe63.last;
    if(o&&last!==gaitProbe63.seq){
     last=gaitProbe63.seq;
     const r=o.rig;
     sim.push({t:performance.now()-zero,heading:r.yaw,course:heroFace57.wanted,mode:motion?.mode||'rest',v:r.speed,views:o.views68,
      feet:r.feet.map(f=>({p:f.plant,k:f.knee,w:f.planar,s:f.sole,start:f.window,lift:f.lift})),arm:o.arms});
    }
    if(film68.stop)rec.stop();else requestAnimationFrame(render);
   };
   rec.start();requestAnimationFrame(render);
  });
  const pass=async(target,run=false)=>{
   console.log('GO',target,run);
   await frame(target);await tap(target);
   await p.waitForFunction(()=>motion?.mode==='walk'&&motion.distance>12);
   if(run){
    // Reframe after the real walk input; use two identical touch retaps
    // to request sprint without injecting movement or setting a fake speed.
    await frame(target);
    await p.waitForFunction(()=>motion?.mode==='walk'&&motion.distance>65);
    await tap(target);await tap(target);
    await p.waitForFunction(()=>motion?.mode==='run'&&motion.speed>141);
   }
   await p.waitForFunction(()=>!motion);
   assert.deepEqual(await p.evaluate(()=>[S.x,S.y]),target);
   await p.waitForTimeout(240);
  };
  await p.waitForTimeout(390);await pass([5,3],false);
  await pass([5,9],false);
  await pass([5,3],true);
  const [webm,samples]=await p.evaluate(()=>{film68.stop=true;return film68.done.then(v=>[v,film68.samples]);});
  assert.deepEqual(errors,[]);
  assert.ok(samples.filter(s=>s.views?.length===2).length>=5);
  assert.ok(samples.filter(s=>s.mode==='run'&&s.v>145).length>=35);
  assert.ok(samples.some(s=>s.mode==='rest'));
  fs.writeFileSync(path.join(out,'gameplay.webm'),Buffer.from(webm,'base64'));
  fs.writeFileSync(path.join(out,'gameplay-samples.json'),JSON.stringify(samples));
  console.log('PASS real walk, stop, reverse and sprint; actual terrain and synchronized comparison across',samples.length,'frames');
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exit(1)});
