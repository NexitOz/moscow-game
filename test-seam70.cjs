'use strict';
const fs=require('node:fs'),path=require('node:path');
const assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');
const {serve,host}=require('./test-v17.cjs');
const root=process.env.ASSET_ROOT||'assets';
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox']});
 try{
  const p=await b.newPage({...devices['Pixel 7'],deviceScaleFactor:1,viewport:{width:916,height:416}});
  const failures=[];p.on('pageerror',e=>failures.push(e.message));p.on('response',r=>{if(r.status()>=400)failures.push(r.url())});
  await serve(p,()=>root);await p.goto(host+'/index.html');
  await p.waitForFunction(()=>['bodymiddle','coated','bodylean','bodyheavy','bodycoat','wanderer'].every(k=>actors[k]?.naturalWidth));
  const result=await p.evaluate(async()=>{
   await Promise.all(['front','side','rear'].map(sc=>new Promise((resolve,reject)=>{
    const im=new Image();im.onload=resolve;im.onerror=reject;im.src='art/bodymiddle66'+sc+'.webp';
   })));
   const canvas=Object.assign(document.createElement('canvas'),{width:274,height:250});
   const c=canvas.getContext('2d',{willReadFrequently:true});
   const set=[
    ['bodymiddle',null],['bodymiddle','raiderjacket'],['bodymiddle','plate49'],
    ['coated','coat','wanderer'],['bodylean',null],['bodyheavy','rig49'],['bodycoat','coat','bodymiddle']
   ];
   const directions=[0,.64,1.51,2.38,3.14159265,-2.36,-1.58,-.63];
   const distance=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
   const out=[];
   for(const [key,outfit,under] of set){
    let before=0,after=0,closed=0,maxOld=-1,frames=0,rigSamples=0,gap=0,min=1,maxPixels=0;
    for(const yaw of directions)for(const mode of ['walk','run']){
     const speed=mode==='run'?184:111,run=Number(mode==='run');
     const rail=Locomotion53.path([0,0],[[510,0]],x=>[x*Math.cos(yaw),x*Math.sin(yaw)*Locomotion53.plane],mode);
     for(const d of [89,109,129,149,169,189,209,229,249,269]){
      const raw=Locomotion53.stance(rail,d,mode,false,run),x=137,y=205,h=129;
      const pose={...raw,speed,feet:raw.feet.map(f=>({...f,ground:[f.ground[0]-raw.root[0]+x,f.ground[1]-raw.root[1]+y]}))};
      const args={key,image:actors[key],x,y,h,pose,heading:{a:yaw,wanted:yaw,side:Math.sign(Math.cos(yaw))},preview68:true,gear:{body:outfit,hand:null},
       ...(under?{trouserArt:{key:under,image:actors[under]}}:{})};
      const armature=StrideArt53.project({...args,measured:true,footfall69:true});
      const {sheet,physical,rig,flip}=armature;
      const current=[];
      for(const f of physical.feet){
       const leg=sheet.legs[f.i],base=h*(rig.hem?.115:.121);
       const fit=LegPaint62.bootFit70(leg,sheet,f,flip,h,base);
       const collar=fit.shaftXY(fit.raw.top,leg.cuff);
       const sole=fit.rigid(fit.raw.center,fit.raw.sole);
       if(distance(collar,f.visible.ankle)>1e-8||distance(sole,LegRig62.project(f.roll.center))>1e-8)throw Error('artwork/rig mismatch');
       if(Math.abs(distance(f.hip,f.knee)-h*.214)>1e-7||Math.abs(distance(f.knee,f.ankle)-h*.207)>1e-7)throw Error('physical length');
       if(f.plant&&Math.abs(f.roll.contact[2])>1e-7)throw Error('ground');
       maxOld=Math.max(maxOld,Math.abs(leg.x-fit.raw.top)*h/sheet.h);
       current.push(fit);rigSamples++;
      }
      const inspect=legacy=>{
       c.clearRect(0,0,canvas.width,canvas.height);
       if(!StrideArt53.draw(c,{...args,previewOld70:legacy}))throw Error('did not draw actor');
       const data=c.getImageData(0,0,canvas.width,canvas.height).data;
       const alpha=(u,v)=>data[(u+v*canvas.width)*4+3]/255;
       return current.map(fit=>{
        const m=fit.A,t=fit.turned,w=fit.shaft;
        let cover=0;
        for(const lateral of [-.22,-.11,0,.11,.22])for(const y of [-1,0,1]){
         cover+=alpha(Math.round(m[0]+t[0]*w*lateral),Math.round(m[1]+t[1]*w*lateral+y));
        }
        let count=0;for(let i=3;i<data.length;i+=4)if(data[i]>210)count++;
        return {cover:cover/15,count};
       });
      };
      const a=inspect(true),b=inspect(false);
      for(const [i,v] of b.entries()){
       before+=a[i].cover;after+=v.cover;min=Math.min(min,v.cover);
       maxPixels=Math.max(maxPixels,Math.abs(v.count-a[i].count)/Math.max(1,a[i].count));
       if(v.cover>.95)closed++;if(v.cover<.75)gap++;
      }
      frames++;
     }
    }
    out.push({key,outfit,frames,rigSamples,meanOld:before/rigSamples,meanNew:after/rigSamples,
     fullyClosed:closed,gap,min,maxOld,maxPixels});
   }
   return out;
  });
  assert.deepEqual(failures,[]);
  console.log(result);
  for(const s of result){
   assert.ok(s.meanNew>.977&&s.gap===0,s.key+JSON.stringify(s));
   assert.ok(s.maxPixels<.10,s.key+' whole silhouette changed '+JSON.stringify(s));
   assert.ok(s.maxOld>1.3,s.key+' fixture lacked original collar offset');
  }
  console.log('PASS the ankle collar and sole are registered to their own joints in artwork, with the trousers overlapping the real boot in eight bearings');
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exit(1)});
