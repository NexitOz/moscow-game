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
  const results=await p.evaluate(()=>{
   const origin=[93,117],sets=[
    [[253,117],[253,66],[144,66]],
    [[93,54],[174,110],[253,159]],
    [[54,146],[52,93],[108,57]]
   ];
   let stable=0,maxDrift=0,projectError=0,wallViolations=0,renderAudit=0;
   const source=new Map(),orig=CanvasRenderingContext2D.prototype.drawImage;
   const canvas=Object.assign(document.createElement('canvas'),{width:360,height:260}),ctx=canvas.getContext('2d');
   CanvasRenderingContext2D.prototype.drawImage=function(i,...rest){
    if(i instanceof HTMLImageElement&&i.src.includes('/art/'))source.set(this.canvas,i);
    return orig.call(this,i,...rest);
   };
   const maxDelta=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
   for(const key of StrideArt53.keys)for(const mode of ['walk','run','crouch'])for(const steps of sets){
    const geometry=Locomotion53.path(origin,steps,(x,y)=>[x,y],mode,[.8,.4]), image=actors[key];
    let last=[],heading=null,n=0;
    for(let d=0;d<=geometry.total;d+=1.2){
     const stance=Locomotion53.stance(geometry,d,mode);
     const [x,y]=stance.root;
     heading=Facing57.turn(heading,Facing57.angle(stance.dir),16*(++n),stance.run);
     const ground=(x,y)=>x>=48&&y>=50&&x<=285&&y<=164;
     const args={key,x,y,h:109,image,dir:heading.side,pose:stance,heading,ground};
     const out=StrideArt53.project(args);
     if(!out?.physical)throw Error('Missing physical rig: '+key);
     for(const sample of out.feet){
      if(!sample.f.planted)continue;
      const actual=[sample.gx,sample.gy];
      if(!ground(...actual))wallViolations++;
      projectError=Math.max(projectError,maxDelta(sample.anchor,actual));
      const prev=last[sample.anatomy];
      if(prev?.f.planted&&maxDelta(prev.f.ground,sample.f.ground)<1e-6){
       stable++;maxDrift=Math.max(maxDrift,maxDelta(actual,[prev.gx,prev.gy]));
      }
     }
     last=out.feet.slice().sort((a,b)=>a.anatomy-b.anatomy);
     if(n===18||n===64){
      const seen=new Set(),m=ctx.drawImage;
      ctx.drawImage=function(i,...rest){
       // Cloth mesh and unscaled footwear are both prepared from the
       // equipped actor's source. Don't treat the rear head as leg art.
       if(i instanceof HTMLCanvasElement&&!i.dataset.outfit57&&!i.dataset.outfit59&&!i.dataset.arm59)seen.add(i);
       return m.call(this,i,...rest);
      };
      ctx.clearRect(0,0,360,260);StrideArt53.draw(ctx,args);ctx.drawImage=m;
      if(seen.size!==4||[...seen].some(a=>a.dataset.legAtlas62!==key||!a.dataset.cloth62&&source.get(a)!==image))throw Error('Direction changed outfit for '+key);
      renderAudit++;
     }
    }
   }
   CanvasRenderingContext2D.prototype.drawImage=orig;
   return {stable,maxDrift,projectError,wallViolations,renderAudit};
  });
  assert.ok(results.stable>6000&&results.renderAudit>=190,JSON.stringify(results));
  assert.ok(results.maxDrift<.006&&results.projectError<.006,JSON.stringify(results));
  assert.equal(results.wallViolations,0,JSON.stringify(results));
  assert.deepEqual(failures,[]);
  console.log('PASS actual renderer sole anchors through direction changes, across equipment meshes and terrain edges: '+JSON.stringify(results));
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exit(1);});
