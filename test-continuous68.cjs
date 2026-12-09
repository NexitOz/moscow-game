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
  await p.waitForFunction(()=>['bodymiddle','coated','wanderer','bodyheavy'].every(k=>actors[k]?.naturalWidth));
  const result=await p.evaluate(async()=>{
   await Promise.all(['front','side','rear'].map(sc=>new Promise((resolve,reject)=>{
    const im=new Image();im.onload=resolve;im.onerror=reject;im.src='art/bodymiddle66'+sc+'.webp';
   })));
   const png=(g,W,H)=>Object.assign(document.createElement('canvas'),{width:W,height:H});
   const cv=png(0,272,264),c=cv.getContext('2d',{willReadFrequently:true});
   const sheet=png(0,1056,605),g=sheet.getContext('2d');
   g.fillStyle='#242e28';g.fillRect(0,0,sheet.width,sheet.height);
   g.font='20px sans-serif';g.fillStyle='#f0eee3';g.fillText('0.67 · дискретные ракурсы',10,22);g.fillText('0.68 · согласованные ракурсы',10,314);
   const W=132,x=136,y=230,h=195,ctxBounds=[72,28,128,100],angles=[];
   function render(a,d,mode,old){
    const vel=mode==='run'?178:105,run=Number(mode==='run');
    const rail=Locomotion53.path([0,0],[[550,0]],(t,j)=>[t*Math.cos(a),t*Math.sin(a)*Locomotion53.plane],mode);
    const raw=Locomotion53.stance(rail,d,mode,false,run);
    const pose={...raw,speed:vel,feet:raw.feet.map(f=>({...f,ground:[f.ground[0]-raw.root[0]+x,f.ground[1]-raw.root[1]+y]}))};
    const args={key:'bodymiddle',image:actors.bodymiddle,x,y,h,pose,heading:{a,wanted:a},preview66:true,preview68:!old,previewOld68:old};
    if(!StrideArt53.draw(c,args))throw Error('Missing production renderer');
    return StrideArt53.project({...args,measured:!old}).physical;
   }
   function frame(a,d,mode,old){
    c.clearRect(0,0,cv.width,cv.height);render(a,d,mode,old);
    return c.getImageData(...ctxBounds).data;
   }
   function delta(a,b){
    let change=0,total=0;
    for(let i=0;i<a.length;i+=4){
     const u=a[i+3]/255,v=b[i+3]/255;
     total+=Math.max(u,v);
     change+=Math.abs(u-v)+.35*Math.min(u,v)*(Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2]))/765;
    }
    return change/total;
   }
   // Cross the old side/rear/front thresholds and both mirror axes. Use
   // the exact same gait phase, equipped player and camera for each pair.
   let maxOld=0,maxNew=0;
   for(let j=0;j<288;j++){
    const a=-Math.PI+2*Math.PI*j/288,d=119;
    const old=delta(frame(a,d,'walk',true),frame(a+.022,d,'walk',true));
    const next=delta(frame(a,d,'walk',false),frame(a+.022,d,'walk',false));
    maxOld=Math.max(maxOld,old);maxNew=Math.max(maxNew,next);
    angles.push({a,old,next});
   }
   let contactCount=0,maxDrift=0,soles=0,oldLift=0,nextLift=0,bones=0;
   const length=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
   for(const a of [-2.4,-1.62,-1.54,-1.15,-.65,0,.8,1.54,1.63,2.4])for(const mode of ['walk','run']){
    for(let d=38;d<290;d+=3.5){
     c.clearRect(0,0,cv.width,cv.height);
     const o=render(a,d,mode,true);
     c.clearRect(0,0,cv.width,cv.height);
     const n=render(a,d,mode,false);
     for(const [i,f] of n.feet.entries()){
      const q=o.feet[i];if(f.plant!==q.plant)throw Error('contact');
      if(f.plant){
       contactCount++;maxDrift=Math.max(maxDrift,length(f.planar,q.planar),length(f.sole,q.sole));
      }else if(mode==='run'){
       oldLift=Math.max(oldLift,q.lift);nextLift=Math.max(nextLift,f.lift);soles++;
      }
      if(Math.abs(length(f.hip,f.knee)-h*.214)>1e-6||Math.abs(length(f.knee,f.ankle)-h*.207)>1e-6)throw Error('bone length');
      bones++;
     }
    }
   }
   const shown=[-.65,-.401,-.381,.401,1.10,1.13,-1.59,-1.55];
   for(let j=0;j<shown.length;j++)for(const old of [true,false]){
    c.clearRect(0,0,cv.width,cv.height);render(shown[j],187,'run',old);
    const k=j*W,top=old?32:322;
    g.fillStyle='#798078';g.fillRect(k+2,top,W-4,252);
    g.drawImage(cv,66,8,140,246,k+2,top+3,W-4,230);
    g.font='15px sans-serif';g.fillStyle='#f0eee3';g.fillText(shown[j].toFixed(3),k+8,top+242);
   }
   return {contactCount,maxDrift,soles,oldLift,nextLift,bones,maxOld,maxNew,
    trouble:angles.sort((a,b)=>b.old-a.old).slice(0,10),png:sheet.toDataURL('image/png').split(',')[1]};
  });
  assert.deepEqual(failures,[]);
  const {png,...stats}=result;
  if(process.env.PROOF){fs.mkdirSync(process.env.PROOF,{recursive:true});fs.writeFileSync(path.join(process.env.PROOF,'angles.png'),Buffer.from(png,'base64'));}
  console.log(stats);
  assert.ok(stats.maxOld>.13&&stats.maxNew<stats.maxOld*.58,JSON.stringify(stats.trouble));
  assert.ok(stats.maxDrift===0&&stats.contactCount>950&&stats.bones>2000);
  assert.ok(stats.nextLift<stats.oldLift*.80&&stats.nextLift>stats.oldLift*.52);
  console.log('PASS photo-matched yaw thresholds, unchanged contact pivots, fixed bones and lower recovery in actual renderer');
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exit(1)});
