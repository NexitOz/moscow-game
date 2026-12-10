'use strict';
const fs=require('node:fs'),path=require('node:path');
const assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');
const {serve,host}=require('./test-v17.cjs');
const root=process.env.ASSET_ROOT||'assets',out=path.resolve(process.env.PROOF||'build/wardrobe72');
const outfits={basic:'Базовая одежда',raiderjacket:'Кожаная куртка',coat:'Рабочая куртка',vest:'Бронежилет',rig49:'«Дозор»',plate49:'«Заслон»'};
const outfit=process.env.OUTFIT||'basic',build=process.env.HERO_BODY||'middle';
assert.ok(Object.hasOwn(outfits,outfit));
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--autoplay-policy=no-user-gesture-required']});
 try{
  fs.mkdirSync(out,{recursive:true});
  const shape={width:916,height:416},p=await b.newPage({...devices['Pixel 7'],deviceScaleFactor:1,viewport:shape,screen:shape});
  p.setDefaultTimeout(28000);
  const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
  await serve(p,()=>root);await p.goto(host+'/index.html?gaitProbe=1',{waitUntil:'domcontentloaded',timeout:85000});
  const front=x=>p.locator('[data-front="'+x+'"]:visible').tap();
  const base=await p.evaluate(({outfit,build,zoom})=>({...defaults(),zone:'square',x:5,y:9,origin:'rail',ending:'Ответившие',minute:411,
   flags:{ira:true,valve:true,rat:true},red40:{outcome:'public'},inventory:{water:4,bread:4,...(outfit==='basic'?{}:{[outfit]:1})},
   hand:null,body:null,profile:{body:build},zoom:zoom,hp:23,xp:260}),{outfit,build,zoom:+(process.env.ZOOM||0)});
  const load=async(state)=>{
   await p.evaluate(s=>{if(Front.playing())Front.fromGame();localStorage.setItem('zero-line-01-v1',JSON.stringify(s));},state);
   await p.reload({waitUntil:'domcontentloaded',timeout:85000});await front('skip');await front('load');await front('load:auto');
   await p.waitForFunction(()=>Front.playing()&&cameraZone===S.zone&&plates[S.zone].naturalWidth&&!cameraMoving&&!!gaitProbe63.last);
  };
  const route={a:[5,9],b:[5,3],label:'Реальный маршрут с разворотом'};
  await load({...base,x:route.a[0],y:route.a[1]});
  const gearStatus=()=>p.evaluate(()=>[S.body,sheetBody(),Gear49.current(S,S.body)?.id??null]);
  if(outfit!=='basic'){
   const tap=x=>p.locator('[data-do="'+x+'"]:visible').first().tap();
   await p.locator('.console [data-tab="pack"]').tap();await tap('packitem:'+outfit);await tap('use:'+outfit);
   await p.waitForFunction(k=>S.body===k,outfit);
   await p.locator('#drawer-close').tap();await p.waitForFunction(()=>!drawerOpen);
  }
  const equipped=await gearStatus();
  assert.equal(equipped[0],outfit==='basic'?null:outfit);
  const title=outfits[outfit]+' · '+({heavy:'крепкий',middle:'средний',lean:'сухощавый'}[build]||build);
  const frame=async(d)=>{
   const seq=await p.evaluate(dest=>{
    const a=iso(...(motion?.draw??[S.x,S.y])),b=iso(...dest);
    panFocus=[(a[0]+b[0])*.5,(a[1]+b[1])*.5+22];requestPaint();
    return gaitProbe63.seq;
   },d);
   await p.waitForFunction(n=>gaitProbe63.seq>n+1&&!cameraMoving,seq);
  };
  const cdp=await p.context().newCDPSession(p);
  const tap=async(target,twice=false)=>{
   const v=await p.evaluate(([i,j])=>{
    const r=C.getBoundingClientRect(),[x,y]=iso(i,j);
    const clientX=r.left+(x*camera.z+camera.x)/view.w*r.width,clientY=r.top+(y*camera.z+camera.y)/view.h*r.height;
    const xy=boardCoords({clientX,clientY});
    return {element:document.elementFromPoint(clientX,clientY)?.id,hit:hitPoint(...xy)?.a,actual:Depot22.tile(S.zone,...xy),p:[clientX,clientY]};
   },target);
   assert.deepEqual(v.actual,target);assert.equal(v.element,'board',JSON.stringify(v));assert.equal(v.hit,undefined,JSON.stringify(v));
   if(twice){
    const [x,y]=v.p;
    await Promise.all([0,1,2,3].map(i=>cdp.send('Input.dispatchTouchEvent',{
     type:i%2?'touchEnd':'touchStart',touchPoints:i%2?[]:[{x,y,id:1}]
    })));
   }else await p.touchscreen.tap(...v.p);
  };
  await frame(route.b);
  await p.evaluate(title=>{
   const out=Object.assign(document.createElement('canvas'),{width:1280,height:608}),ctx=out.getContext('2d',{alpha:false}),parts=[];
   const H=490,W=300,Y=60,U=664,V=594,panels=[0,1].map(()=>Object.assign(document.createElement('canvas'),{width:W,height:H}));
   const sim=[];
   function neutral(canvas,paint,x,y){
    const c=canvas.getContext('2d',{alpha:false});c.setTransform(1,0,0,1,0,0);
    const bg=c.createLinearGradient(0,0,0,H);
    bg.addColorStop(0,'#939a96');bg.addColorStop(.80,'#78837d');bg.addColorStop(1,'#66716b');
    c.fillStyle=bg;c.fillRect(0,0,W,H);c.save();
    const scale=3.63;c.setTransform(scale,0,0,scale,W*.50-scale*x,H*.873-scale*y);
    paint(c);c.restore();
   }
   gaitProbe63.drawNeutral=(paint,x,y,h,sample)=>{
    neutral(panels[0],ctx=>StrideArt53.draw(ctx,{...sample,previewOld77:true}),x,y);
    neutral(panels[1],paint,x,y);
   };
   const rec=new MediaRecorder(out.captureStream(30),{mimeType:'video/webm;codecs=vp8',videoBitsPerSecond:5500000});
   window.film70={samples:sim,stop:false,done:new Promise(done=>{
    rec.ondataavailable=e=>e.data.size&&parts.push(e.data);
    rec.onstop=()=>{const r=new FileReader();r.onload=()=>done(r.result.split(',')[1]);r.readAsDataURL(new Blob(parts,{type:'video/webm'}));};
   })};
   let last=-1,zero=performance.now();
   const min=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
   const render=()=>{
    const [wx,wy]=iso(...(motion?.draw??[S.x,S.y])), sx=(wx*camera.z+camera.x)*view.d,sy=(wy*camera.z+camera.y)*view.d;
    const cropW=Math.min(C.width,C.height*V/H,280),cropH=cropW*H/V;
    const xx=min(sx-cropW*.48,0,C.width-cropW),yy=min(sy-cropH*.77,0,C.height-cropH);
    ctx.fillStyle='#192320';ctx.fillRect(0,0,out.width,out.height);
    ctx.fillStyle='#edf5ee';ctx.font='bold 25px sans-serif';ctx.textBaseline='middle';
    ctx.fillText('До · 0.76',22,31,W);ctx.fillText('После · 0.77',344,31,W);ctx.fillText('В игре',U,31);
    ctx.fillStyle='#b9ccba';ctx.font='500 23px sans-serif';ctx.fillText('1×',1216,31);
    ctx.drawImage(panels[0],22,Y);
    ctx.drawImage(panels[1],344,Y);
    ctx.drawImage(C,xx,yy,cropW,cropH,U,Y,V,H);
    ctx.fillStyle='#d5ded3';ctx.font='18px sans-serif';
    ctx.fillText(title+' · та же фаза шага и та же опора',22,574);
    ctx.fillText(motion?.mode==='run'?'Бег · короткая опора':motion?'Ходьба · опора стоп':'Стоп · обе стопы на земле',U,574);
    const o=gaitProbe63.last;
    if(o&&last!==gaitProbe63.seq){
     last=gaitProbe63.seq;
     const r=o.rig;
     sim.push({t:performance.now()-zero,heading:r.yaw,coat73:o.coat73,mode:motion?.mode||'rest',v:r.speed,seed:!!motion?.rail?.seed,gear:[S.body,sheetBody(),Gear49.current(S,S.body)?.id??null],
      feet:r.feet.map(f=>({p:f.plant,k:f.knee,w:f.planar,s:f.sole,start:f.window,lift:f.lift,roll:f.roll}))});
    }
    if(film70.stop)rec.stop();else requestAnimationFrame(render);
   };
   rec.start();requestAnimationFrame(render);
  },title);
  const pass=async(target,run=false)=>{
   console.log('GO',target,run);
   await frame(target);await tap(target);
   await p.waitForFunction(()=>motion?.mode==='walk'&&motion.distance>12);
   if(run){
    await frame(target);
    await p.waitForFunction(()=>motion?.mode==='walk'&&motion.distance>58);
    await tap(target,true);
    await p.waitForFunction(()=>motion?.mode==='run'&&motion.speed>141);
    await p.evaluate(()=>{panFocus=null;requestPaint();});
    if(process.env.RUN_TURN77==='1'){
     await p.waitForFunction(()=>motion?.mode==='run'&&motion.distance>120);
     await frame(route.a);await tap(route.a,true);
     await p.waitForFunction(end=>!!motion?.rail?.seed&&target?.y===end[1],route.a);
     target=route.a;
    }
   }
   await p.waitForFunction(()=>!motion);
   assert.deepEqual(await p.evaluate(()=>[S.x,S.y]),target);
   await p.waitForTimeout(330);
  };
  await p.waitForTimeout(280);
  await tap(route.b);
  await p.waitForFunction(()=>motion?.mode==='walk'&&motion.distance>150);
  await frame(route.a);await tap(route.a);
  await p.waitForFunction(end=>!!motion?.rail?.seed&&target?.y===end[1],route.a);
  await p.waitForFunction(()=>!motion);
  assert.deepEqual(await p.evaluate(()=>[S.x,S.y]),route.a);
  await p.waitForTimeout(250);await pass(route.b,true);
  const [webm,samples]=await p.evaluate(()=>{film70.stop=true;return film70.done.then(v=>[v,film70.samples]);});
  fs.writeFileSync(path.join(out,'gameplay.webm'),Buffer.from(webm,'base64'));
  fs.writeFileSync(path.join(out,'gameplay-samples.json'),JSON.stringify(samples));
  assert.ok(samples.some(s=>s.seed&&s.mode==='walk'),'real retarget while walking');
  assert.ok(samples.some(s=>s.mode==='rest'));
  if(process.env.RUN_TURN77==='1')assert.ok(samples.some(s=>s.seed&&s.mode==='run'&&s.v>100),'real retarget in the run');
  const bins=[...new Set(samples.map(s=>s.coat73).filter(Number.isInteger))].sort((a,b)=>a-b);
  console.log('Rendered coat charts',bins,'observed',samples.length,'frames');
  if(outfit==='coat')assert.ok(bins.some(i=>i<13)&&bins.some(i=>i>23)&&bins.some(i=>i>=13&&i<=23),'cover front, profile and back charts');
  assert.ok(samples.every(s=>JSON.stringify(s.gear)===JSON.stringify(equipped)));
  const turn=samples.filter(s=>s.seed&&s.mode==='walk');
  assert.ok(turn.some(s=>s.heading<-.3)&&turn.some(s=>s.heading>1.8),'turn must pass between rear and front');
  if(outfit!=='basic'){
   await p.reload({waitUntil:'domcontentloaded',timeout:85000});await front('skip');await front('load');await front('load:auto');
   assert.deepEqual(await gearStatus(),equipped);
  }
  assert.deepEqual(errors,[]);
  for(const mode of ['walk','run']){
   const counts=Object.fromEntries(['heel','flat','toe'].map(k=>[k,samples.filter(s=>s.mode===mode&&s.v>70&&s.feet.some(f=>f.p&&f.roll?.kind===k)).length]));
   assert.ok(counts.heel>=2&&counts.flat>7&&counts.toe>6,JSON.stringify({mode,counts}));console.log(mode,counts);
  }
  assert.ok(samples.every(s=>s.feet.every(f=>!f.p||Math.abs(f.roll.contact[2])<1e-8)));
  console.log('PASS real walk and faster run phases with boots seated on the actual world floor over',samples.length,'frames');
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exit(1)});
