'use strict';
const fs=require('node:fs'),path=require('node:path');
const assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');
const {serve,host}=require('./test-v17.cjs');
const root=process.env.ASSET_ROOT||'assets',out=path.resolve(process.env.PROOF||'build/boots71');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--autoplay-policy=no-user-gesture-required']});
 try{
  fs.mkdirSync(out,{recursive:true});
  const shape={width:916,height:416},p=await b.newPage({...devices['Pixel 7'],deviceScaleFactor:1,viewport:shape,screen:shape});
  p.setDefaultTimeout(12500);
  const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
  await serve(p,()=>root);await p.goto(host+'/index.html?gaitProbe=1');
  const front=x=>p.locator('[data-front="'+x+'"]:visible').tap();
  const base=await p.evaluate(()=>({...defaults(),zone:'square',x:5,y:9,origin:'rail',ending:'Ответившие',minute:411,
   flags:{ira:true,valve:true,rat:true},red40:{outcome:'public'},inventory:{water:4,bread:4},
   hand:null,body:null,profile:{body:'middle'},zoom:0,hp:23,xp:260}));
  const load=async(state)=>{
   await p.evaluate(s=>{if(Front.playing())Front.fromGame();localStorage.setItem('zero-line-01-v1',JSON.stringify(s));},state);
   await p.reload();await front('skip');await front('load');await front('load:auto');
   await p.waitForFunction(()=>Front.playing()&&cameraZone===S.zone&&plates[S.zone].naturalWidth&&!cameraMoving&&!!gaitProbe63.last);
  };
  await load(base);
  const rear=process.env.MOTION_VIEW==='rear';
  const route=await p.evaluate(rear=>{
   if(rear)return {a:[5,9],b:[5,3],label:'Диагональ со спины'};
   const box=bounds(),out=[];
   for(let x=box.minX;x<=box.maxX;x++)for(let y=box.minY;y<=box.maxY;y++){
    if(!isTile(x,y)||gateAt(x,y)||hitPoint(...iso(x,y)))continue;
    for(const [dx,dy] of [[1,-1],[-1,1],[1,0],[0,-1]])for(let d=3;d<=7;d++){
     const a=[x,y],b=[x+dx*d,y+dy*d];
     if(!isTile(...b)||gateAt(...b)||hitPoint(...iso(...b)))continue;
     const r=route({x,y},{x:b[0],y:b[1]},null,true);
     if(!r?.length||r.length!==d||!r.every(([i,j],k)=>i===x+(k+1)*dx&&j===y+(k+1)*dy))continue;
     const length=Locomotion53.path(a,r,iso).total;
     if(length<286||length>460)continue;
     const span=Math.abs(iso(...b)[0]-iso(...a)[0]);
     const score=(dx===-dy?160:60)-Math.abs(length-329)*.2-Math.abs(x-5)-Math.abs(y-9)-span*.04;
     out.push({a,b,length,score});
    }
   }
   return out.sort((a,b)=>b.score-a.score)[0];
  },rear);
  assert.ok(route);console.log(route);
  await load({...base,x:route.a[0],y:route.a[1]});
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
  await frame(route.b);
  await p.evaluate(rear=>{
   const out=Object.assign(document.createElement('canvas'),{width:1280,height:608}),ctx=out.getContext('2d',{alpha:false}),parts=[];
   const H=490,W=352,Y=60,U=756,V=505,panels=[0,1].map(()=>Object.assign(document.createElement('canvas'),{width:W,height:H}));
   const sim=[];
   function neutral(canvas,paint,x,y){
    const c=canvas.getContext('2d',{alpha:false});c.setTransform(1,0,0,1,0,0);
    const bg=c.createLinearGradient(0,0,0,H);
    bg.addColorStop(0,'#939a96');bg.addColorStop(.80,'#78837d');bg.addColorStop(1,'#66716b');
    c.fillStyle=bg;c.fillRect(0,0,W,H);c.save();
    const scale=4.97;c.setTransform(scale,0,0,scale,W*.50-scale*x,H*.82-scale*y);
    paint(c);c.restore();
   }
   gaitProbe63.drawNeutral=(paint,x,y,h,sample)=>{
    neutral(panels[0],c=>StrideArt53.draw(c,{...sample,previewOld71:true}),x,y);
    neutral(panels[1],paint,x,y);
   };
   const rec=new MediaRecorder(out.captureStream(60),{mimeType:'video/webm;codecs=vp8',videoBitsPerSecond:8400000});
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
    ctx.fillText('0.70 · плоский ботинок',22,31);ctx.fillText('0.71 · объёмная форма',389,31);ctx.fillText(rear?'В игре · диагональ':'В игре · профиль',U,31);
    ctx.fillStyle='#b9ccba';ctx.font='500 23px sans-serif';ctx.fillText('1×',1216,31);
    ctx.drawImage(panels[0],22,Y);ctx.drawImage(panels[1],389,Y);
    ctx.drawImage(C,xx,yy,cropW,cropH,U,Y,V,H);
    ctx.fillStyle='#d5ded3';ctx.font='18px sans-serif';
    ctx.fillText('Те же шаги и точки опоры',22,574);
    ctx.fillText(motion?.mode==='run'?'Бег · короткая опора':motion?'Ходьба · край штанины на голенище':'Стоп · обе стопы на земле',389,574);
    const o=gaitProbe63.last;
    if(o&&last!==gaitProbe63.seq){
     last=gaitProbe63.seq;
     const r=o.rig;
     sim.push({t:performance.now()-zero,heading:r.yaw,mode:motion?.mode||'rest',v:r.speed,
      feet:r.feet.map(f=>({p:f.plant,k:f.knee,w:f.planar,s:f.sole,start:f.window,lift:f.lift,roll:f.roll}))});
    }
    if(film70.stop)rec.stop();else requestAnimationFrame(render);
   };
   rec.start();requestAnimationFrame(render);
  },rear);
  const pass=async(target,run=false)=>{
   console.log('GO',target,run);
   await frame(target);await tap(target);
   await p.waitForFunction(()=>motion?.mode==='walk'&&motion.distance>12);
   if(run){
    await frame(target);
    await p.waitForFunction(()=>motion?.mode==='walk'&&motion.distance>58);
    await tap(target);await tap(target);
    await p.waitForFunction(()=>motion?.mode==='run'&&motion.speed>141);
    await p.evaluate(()=>{panFocus=null;requestPaint();});
   }
   await p.waitForFunction(()=>!motion);
   assert.deepEqual(await p.evaluate(()=>[S.x,S.y]),target);
   await p.waitForTimeout(330);
  };
  await p.waitForTimeout(350);await pass(route.b,false);await pass(route.a,true);
  const [webm,samples]=await p.evaluate(()=>{film70.stop=true;return film70.done.then(v=>[v,film70.samples]);});
  assert.deepEqual(errors,[]);
  for(const mode of ['walk','run']){
   const counts=Object.fromEntries(['heel','flat','toe'].map(k=>[k,samples.filter(s=>s.mode===mode&&s.v>70&&s.feet.some(f=>f.p&&f.roll?.kind===k)).length]));
   assert.ok(counts.heel>=2&&counts.flat>7&&counts.toe>6,JSON.stringify({mode,counts}));console.log(mode,counts);
  }
  assert.ok(samples.every(s=>s.feet.every(f=>!f.p||Math.abs(f.roll.contact[2])<1e-8)));
  fs.writeFileSync(path.join(out,'gameplay.webm'),Buffer.from(webm,'base64'));
  fs.writeFileSync(path.join(out,'gameplay-samples.json'),JSON.stringify(samples));
  console.log('PASS real walk and faster run phases with boots seated on the actual world floor over',samples.length,'frames');
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exit(1)});
