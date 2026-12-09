'use strict';
const assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');
const {serve,host}=require('./test-v17.cjs');
const root=process.env.ASSET_ROOT||'assets';
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox']});
 try{
  const p=await browser.newPage({...devices['Pixel 7'],deviceScaleFactor:1,viewport:{width:915,height:412}});
  const failures=[];p.on('pageerror',e=>failures.push(e.message));p.on('response',r=>{if(r.status()>=400)failures.push(r.url())});
  await serve(p,()=>root);await p.goto(host+'/index.html');
  await p.waitForFunction(()=>StrideArt53.keys.every(k=>actors[k]?.naturalWidth));
  const measured=await p.evaluate(()=>{
   const c=document.createElement('canvas');c.width=420;c.height=320;const ctx=c.getContext('2d'),out=[];
   const origin=[199,250],rail=Locomotion53.path(origin,[[380,250],[380,190]],(x,y)=>[x,y],'walk');
   for(const name of StrideArt53.keys){
    const src=actors[name],pose=Locomotion53.stance(rail,35,'walk'),gear={body:'raiderjacket',hand:'knife'};
    const [x,y]=pose.root;
    const args={key:name,image:src,x,y,h:155,pose,heading:{a:.22,side:1},gear};
    const geom=StrideArt53.project(args),rig=geom.sheet.upper,arms=rig.arms.filter(Boolean).length;
    const phases=new Array(32).fill().map((_,i)=>i/16);
    const distances=(speed)=>phases.map(phase=>{
     const m=Motion59.pose({phase,speed,bearing:geom.body,hand:'knife'});
     return Upper59.joints(rig,m,geom.body,1).map(j=>j?j.delta:null);
    });
    const detect=rows=>[0,1].map(i=>{
     const x=rows.map(r=>r[i]?.[0]).filter(Number.isFinite);
     return x.length?Math.max(...x)-Math.min(...x):0;
    });
    const slow=detect(distances(88)),fast=detect(distances(168));
    let painted=0,unexpected=0;
    const raw=ctx.drawImage;
    ctx.drawImage=function(i,...rest){
     if(i.dataset?.arm59) i.dataset.arm59===name?painted++:unexpected++;
     return raw.call(this,i,...rest);
    };
    for(let i=0;i<8;i++){
     ctx.clearRect(0,0,c.width,c.height);
     StrideArt53.draw(ctx,{...args,pose:{...pose,speed:138,phase:i/4}});
    }
    ctx.drawImage=raw;
    out.push({name,arms,slow,fast,painted,unexpected});
   }
   return out;
  });
  assert.equal(measured.length,12);
  for(const a of measured){
   assert.ok(a.arms>0&&a.painted>=36&&a.unexpected===0,JSON.stringify(a));
   assert.ok(a.fast[0]>a.slow[0]*1.3&&a.slow[0]>4,JSON.stringify(a));
  }
  assert.deepEqual(failures,[]);
  console.log('PASS actual original sleeve textures and speed-driven elbow/wrist travel on all 12 character rigs.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exit(1);});
