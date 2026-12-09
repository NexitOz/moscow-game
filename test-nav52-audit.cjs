'use strict';
const assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');
const {host,serve,instrumentation}=require('./test-v17.cjs');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox']});
 try{
  const p=await b.newPage({...devices['Pixel 7'],deviceScaleFactor:1,viewport:{width:915,height:412},screen:{width:915,height:412}});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));await p.addInitScript(instrumentation);await serve(p,()=>process.env.ASSET_ROOT||'assets');await p.goto(host+'/index.html');await p.waitForFunction(()=>typeof iso==='function');
  const results=await p.evaluate(()=>{
   const keep=S, original=gateOpen, result=[];
   try{
   for(const z of Object.keys(zones)){
    const errors=[],all=sceneGates52[z]||[];
    S={...defaults(),zone:z,ending:'Ответившие',flags:{ira:true,valve:true,rat:true,yardrat:true},inventory:{moscowmap:1},road25:['roadyard','railtunnel'].includes(z)?{arena:z,type:'trader'}:undefined};migrate();
    gateOpen=()=>true;
    const min=bounds(), size=layout();
    if(!Navigation52.zones.includes(z))errors.push('no painted walk mask');
    const good=[], byGate=all.map(g=>({g,c:gateCells(g)}));
    for(let x=min.minX;x<=min.maxX;x++)for(let y=min.minY;y<=min.maxY;y++)if(isTile(x,y))good.push([x,y]);
    // Start near the known spawn; this is also the old-save recovery route.
    const arrival=Object.entries(World.spawn).find(([k])=>k.startsWith(z+':'))?.[1]||[2,4];
    [S.x,S.y]=arrival;
    groundArrival52();const start={x:S.x,y:S.y};
    if(!isTile(S.x,S.y)||gateAt(S.x,S.y))errors.push('invalid tile after arrival recovery');
    if(good.length<30)errors.push('painted walk area is too small: '+good.length);
    const reached=new Set([[S.x,S.y].join(',')]),queue=[[S.x,S.y]];
    for(let i=0;i<queue.length;i++){
     const [a,b]=queue[i];
     for(const [dx,dy] of dirs){
      const u=a+dx,v=b+dy,k=[u,v].join(',');
      if(!reached.has(k)&&step52(a,b,u,v)){reached.add(k);queue.push([u,v]);}
     }
    }
    const unreachable=good.filter(p=>!reached.has(p.join(',')));if(unreachable.length)errors.push('isolated floor vertices: '+JSON.stringify(unreachable));
    for(const {g,c} of byGate){
     if(!c.length)errors.push('no ground at '+g.a);
     else if(!c.some(([x,y])=>reached.has([x,y].join(','))))errors.push('unreachable '+g.a);
     if(eligible(g)&&!c.some(([x,y])=>route(start,{x,y},idleThreat(),true)))errors.push('no usable route for '+g.a);
    }
    for(const o of visualPoints().filter(p=>!isGate(p)&&eligible(p))){
     if(![...dirs,[0,0]].some(([x,y])=>reached.has([o.x+x,o.y+y].join(','))))errors.push('unreachable object '+o.a+' ('+o.x+','+o.y+')');
    }
    result.push({z,errors,floor:good.length,isolated:unreachable,gates:all.length});
   }
   }finally{S=keep;gateOpen=original;}
   return result;
  });
  const errors2=results.filter(r=>r.errors.length);console.log(JSON.stringify({scenes:results.length,thresholds:results.reduce((n,r)=>n+r.gates,0),isolated:results.filter(r=>r.isolated.length>0).map(r=>[r.z,r.isolated]),errors:errors2},null,2));
  assert.equal(errors.length,0,errors.join(';'));
  assert.equal(errors2.length,0,'some authored routes or objects cannot be reached');
 }finally{await b.close();}
})().catch(err=>{console.error(err);process.exit(1);});
