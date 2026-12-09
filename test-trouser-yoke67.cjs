'use strict';
const fs=require('node:fs'),path=require('node:path');
const assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');
const {serve,host}=require('./test-v17.cjs');
const root=process.env.ASSET_ROOT||'assets';
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox']});
 try{
  const p=await browser.newPage({...devices['Pixel 7'],deviceScaleFactor:1,viewport:{width:916,height:416}});
  const failures=[];p.on('pageerror',e=>failures.push(e.message));p.on('response',r=>{if(r.status()>=400)failures.push(r.url())});
  await serve(p,()=>root);await p.goto(host+'/index.html');
  await p.waitForFunction(()=>actors.bodymiddle.naturalWidth===130);
  const proof=await p.evaluate(async()=>{
   await Promise.all(['front','side','rear'].map(sc=>new Promise((resolve,reject)=>{
    const im=new Image();im.onload=resolve;im.onerror=reject;im.src='art/bodymiddle66'+sc+'.webp';
   })));
   const canvas=Object.assign(document.createElement('canvas'),{width:380,height:290});
   const c=canvas.getContext('2d',{willReadFrequently:true});
   const out=[];
   for(const a of [-.70,-2.36,-.46,.65,.02,1.58]){
    let low=1,avg=0,old=0,frameCount=0,maxLost=0;
    for(const mode of ['walk','run']){
     const rail=Locomotion53.path([0,0],[[510,0]],x=>[x*Math.cos(a),x*Math.sin(a)*Locomotion53.plane],mode);
     for(const d of [83,95,107,119,131,143,155,167,179,191,203,215,227,239,251]){
      const raw=Locomotion53.stance(rail,d,mode,false,+(mode==='run'));
      const pose={...raw,speed:Locomotion53.speeds[mode],feet:raw.feet.map(f=>({...f,ground:[f.ground[0]-raw.root[0]+185,f.ground[1]-raw.root[1]+252]}))};
      const args={key:'bodymiddle',image:actors.bodymiddle,x:185,y:252,h:153,pose,heading:{a,wanted:a},preview66:true};
      const state=StrideArt53.project(args),[px,py]=state.physical.pelvis;
      const w=Math.round(state.w*.33),h=Math.round(args.h*.052);
      function inspect(legacy){
       c.clearRect(0,0,380,290);
       if(!StrideArt53.draw(c,{...args,previewWaist66:legacy}))throw Error('Missing real actor');
       const {data}=c.getImageData(Math.round(px-w*.5),Math.round(py-2.5),w,h);
       let n=0;for(let i=3;i<data.length;i+=4)if(data[i]>210)n++;
       return n/(w*h);
      }
      const b=inspect(true),v=inspect(false);
      frameCount++;old+=b;avg+=v;low=Math.min(low,v);maxLost=Math.max(maxLost,b-v);
     }
    }
    out.push({a,frameCount,old:old/frameCount,avg:avg/frameCount,low,maxLost});
   }
   return out;
  });
  assert.deepEqual(failures,[]);
  for(const row of proof)assert.ok(row.avg>=.975&&row.low>=.90&&row.maxLost<.043,JSON.stringify(row));
  assert.ok(proof.filter(x=>x.a<-.4).every(x=>x.avg>=x.old-.01),'rear waistband must not lose coverage');
  console.log('PASS real Canvas seat continuity through walk and sprint, six bearings',JSON.stringify(proof));
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exit(1)});
