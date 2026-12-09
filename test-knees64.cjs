'use strict';
// Exercise the real Canvas mesh, including its antialias coverage and source
// provenance. IK invariants are checked separately by test-leg-rig62.cjs.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {chromium}=require('playwright');
const source=fs.readFileSync('assets/leg-rig62.js','utf8');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox']});
 try{
  const p=await b.newPage();
  await p.addScriptTag({path:'assets/stride63.js'});
  await p.addScriptTag({content:source+'\nglobalThis.drawLegs64=LegPaint62;'});
  const result=await p.evaluate(()=>{
   const canvas=Object.assign(document.createElement('canvas'),{width:240,height:200});
   const c=canvas.getContext('2d',{willReadFrequently:true});
   const make=(key,mat,boot)=>{
    const image=Object.assign(document.createElement('canvas'),{width:40,height:92});
    const g=image.getContext('2d');image.dataset.legAtlas62=key;
    g.fillStyle=mat;g.fillRect(10,0,20,68);g.fillStyle=boot;g.fillRect(13,68,16,24);
    return {image,x:21,cuff:68,sole:91};
   };
   const pants=[make('coated','#963c31','#c5a141'),make('coated','#4b7142','#9d8b63')];
   const mats=[make('wanderer','#745235','#202020'),make('wanderer','#293e72','#250020')];
   const v=[{h:[107,48],k:[107,92],a:[107,133]}, {h:[98,50],k:[123,87],a:[92,120]}, {h:[105,49],k:[125,88],a:[91,101]}];
   const cases=[];
   for(const p of v){
    c.clearRect(0,0,240,200);
    const foot=(i,h,k,a,z)=>({i,a:Math.PI*.2,planar:[0,z],visible:{hip:h,knee:k,ankle:a,sole:[a[0]+3,a[1]+18]}});
    const f=foot(0,p.h,p.k,p.a,1),other=foot(1,[170,52],[174,94],[168,136],0);
    const m={feet:[f,other],h:112};const s={legs:pants,trouserLegs:mats,h:104};
    drawLegs64.draw(c,{hem:true},s,m,{},1);
    const rgba=(xy)=>Array.from(c.getImageData(Math.round(xy[0]),Math.round(xy[1]),1,1).data);
    const lerp=(a,b,t)=>a.map((n,i)=>n+(b[i]-n)*t);
    // Opposite sides of the actual transition, not just an opacity check on
    // the boots. Front material intentionally differs from original leg tile.
    const probes=[lerp(p.h,p.k,.25),lerp(p.h,p.k,.74),lerp(p.k,p.a,.25),lerp(p.k,p.a,.66)];
    cases.push({cloth:probes.map(rgba),boot:rgba([p.a[0]+2,p.a[1]+12]),
     back:rgba([171,84])});
   }
   const t=drawLegs64.texture(pants[0],{hem:true},0,mats[0]);
   return {cases,source:t.dataset.legAtlas62,original:t.dataset.cloth62};
  });
  assert.equal(result.source,'coated');assert.equal(result.original,'original');
  for(const a of result.cases){
   assert.ok(a.cloth.every(p=>p[3]===255&&p[0]>p[1]&&p[1]>p[2]),JSON.stringify(a));
   assert.deepEqual(a.boot,[197,161,65,255]);
   assert.ok(a.back[3]===255&&a.back[2]>a.back[0],JSON.stringify(a));
  }
  console.log('PASS Canvas cloth coverage and original boot registration in three bends, including replacement undercoat texture provenance.');
 }finally{await b.close();}
})().catch(err=>{console.error(err);process.exit(1);});
