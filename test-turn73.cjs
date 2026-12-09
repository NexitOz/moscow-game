'use strict';
const fs=require('node:fs'),path=require('node:path');
const assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');
const {serve,host}=require('./test-v17.cjs');
const root=path.resolve(process.env.ASSET_ROOT||'assets');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox']});
 try{
  const viewport={width:916,height:416},p=await b.newPage({...devices['Pixel 7'],deviceScaleFactor:1,viewport});
  const bad=[];p.on('pageerror',err=>bad.push(err.message));
  await serve(p,()=>root);
  await p.goto(host+'/index.html',{waitUntil:'domcontentloaded',timeout:85000});
  await p.waitForFunction(()=>['coated','bodycoat'].every(k=>actors[k].naturalWidth&&Upper59.turnCoat(k,{v:0})),null,{timeout:55000});
  const result=await p.evaluate(async()=>{
   const cvs=Object.assign(document.createElement('canvas'),{width:580,height:500}),c=cvs.getContext('2d',{alpha:false,willReadFrequently:true});
   const keys={coated:'wanderer',bodycoat:'bodymiddle'},report=[];
   const orig=CanvasRenderingContext2D.prototype.getImageData;
   let reads=0,pixels=0,poses=0,touch=0;
   CanvasRenderingContext2D.prototype.getImageData=function(...a){
    if(this!==c){reads++;pixels+=a[2]*a[3];}
    return orig.apply(this,a);
   };
   const samePoint=(a,b)=>a.every((v,i)=>Math.abs(v-b[i])<1e-8);
   try {
    for(const [key,trousers] of Object.entries(keys)){
     const a0=Upper59.turnCoat(key,{v:1}),am=Upper59.turnCoat(key,{v:0}),a1=Upper59.turnCoat(key,{v:-1});
     if(a0.index!==0||am.index!==18||a1.index!==36)throw Error('Incorrect coat frame chart');
     for(const scale of [1,2.1]){
      const args=Array.from({length:132},(_,i)=>{
       const yaw = -Math.PI*.61 + (Math.PI*1.25)*(i/131),mode=i%3?'run':'walk';
       const run=Number(mode==='run'),h=109,x=137,y=205,speed=run?175:110;
       const rail=Locomotion53.path([0,0],[[510,0]],j=>[j*Math.cos(yaw),j*Math.sin(yaw)*Locomotion53.plane],mode);
       const raw=Locomotion53.stance(rail,66+i*2.35,mode,false,run);
       const pose={...raw,speed,feet:raw.feet.map(f=>({...f,ground:[f.ground[0]-raw.root[0]+x,f.ground[1]-raw.root[1]+y]}))};
       const k={key,image:actors[key],x,y,h,pose,heading:{a:yaw,wanted:yaw+.8},preview68:true,gear:{body:'coat',hand:null},
        trouserArt:{key:trousers,image:actors[trousers]}};
       const physical=StrideArt53.project({...k,measured:true,footfall69:true})?.physical;
       const old=StrideArt53.project({...k,previewOld73:true,measured:true,footfall69:true})?.physical;
       if(!physical||!old)throw Error('Missing physical rig');
       for(let j=0;j<2;j++){
        const f=physical.feet[j],o=old.feet[j];
        if(!samePoint(f.visible.sole,o.visible.sole)||!samePoint(f.knee,o.knee))throw Error('Anatomy moved');
        if(f.plant){if(Math.abs(f.roll.contact[2])>1e-8||!samePoint(f.roll.contact,o.roll.contact))throw Error('Ground contact moved');touch++;}
       }
       poses++;
       return k;
      });
      const draw=(a,old)=>{
       c.setTransform(1,0,0,1,0,0);c.fillStyle='#777b6e';c.fillRect(0,0,cvs.width,cvs.height);
       c.setTransform(scale,0,0,scale,0,0);
       StrideArt53.draw(c,{...a,previewOld73:old});orig.call(c,a.x*scale,a.y*scale-22,1,1);
      };
      // Alternate order per pass to avoid comparing cold startup against
      // warmed frames. Metrics here are renderer microbench, not app FPS.
      for(const old of [true,false])for(const a of args)draw(a,old);
      const samples=[[],[]],numbers=[0,0],totalPixels=[0,0];
      for(const old of [false,true,true,false]){
       await new Promise(resolve=>requestAnimationFrame(resolve));
       const j=Number(old);reads=0;pixels=0;
       for(const a of args){const t=performance.now();draw(a,old);samples[j].push(performance.now()-t);}
       numbers[j]+=reads;totalPixels[j]+=pixels;
      }
      const quant=(a,q)=>a[Math.ceil(a.length*q)-1];
      for(const old of [true,false]){
       const j=Number(old),samplesJ=samples[j].sort((a,b)=>a-b);
       report.push({coat:key,zoom:scale,version:old?'0.72':'0.73',samples:samplesJ.length,
        median:quant(samplesJ,.5),p95:quant(samplesJ,.95),pixelReads:numbers[j],totalPixels:totalPixels[j]});
       if(!old&&numbers[j]!==0)throw Error('Unexpected pixel read during a turn');
      }
     }
    }
   }finally{CanvasRenderingContext2D.prototype.getImageData=orig;}
   return {platform:'mobile-layout Chromium canvas, isolated hero',poses,groundContacts:touch,report};
  });
  assert.deepEqual(bad,[]);
  console.log(JSON.stringify(result,null,2));
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exit(1)});
