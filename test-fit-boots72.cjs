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
   const dist=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
   const out=[];
   for(const [key,outfit,under] of set){
    let motion=0,bearing=0,total=0,painted=0,anchors=0,collars=0,minAlpha=255,minZ=0,profile=[],fitWidths=[];
    for(const yaw of directions)for(const mode of ['walk','run']){
     const speed=mode==='run'?184:111,run=Number(mode==='run');
     const rail=Locomotion53.path([0,0],[[510,0]],x=>[x*Math.cos(yaw),x*Math.sin(yaw)*Locomotion53.plane],mode);
     for(const d of [89,109,129,149,169,189,209,229,249,269]){
      const raw=Locomotion53.stance(rail,d,mode,false,run),x=137,y=205,h=129;
      const pose={...raw,speed,feet:raw.feet.map(f=>({...f,ground:[f.ground[0]-raw.root[0]+x,f.ground[1]-raw.root[1]+y]}))};
      const args={key,image:actors[key],x,y,h,pose,heading:{a:yaw,wanted:yaw,side:Math.sign(Math.cos(yaw))},preview68:true,gear:{body:outfit,hand:null},
       ...(under?{trouserArt:{key:under,image:actors[under]}}:{})};
      const {physical,sheet}=StrideArt53.project({...args,measured:true,footfall69:true});
      const fit=LegPaint62.fitBoot72(sheet);
      if(key==='bodymiddle'&&fit!==null)throw Error('accepted medium changed');
      if(key!=='bodymiddle'&&fit?.key!==key)throw Error('body lost custom fit');
      if(fit)fitWidths.push(fit.cuff);
      const boots=physical.feet.map(f=>{
       const a=LegPaint62.modelBoot71(f,h,fit);
       const outer=a.rings[0],z=Math.min(...outer.map(p=>p.world[2]));
       minZ=Math.min(minZ,z);
       if(dist(outer[0].world,f.roll.tip)>1e-8||dist(outer[6].world,f.roll.heel)>1e-8)throw Error('ground tread moved');
       anchors+=2;
       if(f.plant&&Math.abs(z)>1e-8)throw Error('bearing foot is not touching');
       const outline=outer.map(p=>p.point[0]);
       if(d===149&&mode==='walk'&&f.i===0)profile.push({yaw,width:Math.max(...outline)-Math.min(...outline)});
       if(dist(a.seam[0].p,f.visible.ankle)>h*.026)throw Error('seam strayed from the ankle');
       collars++;
       return a;
      });
      c.clearRect(0,0,canvas.width,canvas.height);
      const start=performance.now();
      if(!StrideArt53.draw(c,args))throw Error('did not draw actor');
      motion+=performance.now()-start;
      for(const a of boots){
       const hem=a.seam[0].p,base=LegRig62.project(a.center),mid=hem.map((v,i)=>(v+base[i])*.5);
       const data=c.getImageData(Math.round(mid[0])-1,Math.round(mid[1])-1,3,3).data;
       let n=0;for(let i=3;i<data.length;i+=4)n+=data[i];
       const value=n/9;minAlpha=Math.min(minAlpha,value);
       if(value>210)painted++;
       total++;
      }
     }
     bearing++;
    }
    out.push({key,outfit,bearing,anchors,collars,painted,total,minAlpha,minZ,profile,fit:fitWidths[0]??1,drawMs:motion/(total/2)});
   }
   return out;
  });
  assert.deepEqual(failures,[]);
  for(const s of result){
   assert.ok(s.painted===s.total&&s.minZ>=-1e-8,s.key+JSON.stringify(s));
   const a=s.profile.map(x=>x.width);
   assert.ok(Math.max(...a)>1.65*Math.min(...a),s.key+' boots were not foreshortened');
  }
  assert.ok(result.find(r=>r.key==='bodyheavy').fit>result.find(r=>r.key==='bodylean').fit);
  console.log(result.map(({profile,...s})=>s));
  console.log('PASS outfit-specific shaft and hem from eight directions, same ground points and an unchanged approved default');
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exit(1)});
