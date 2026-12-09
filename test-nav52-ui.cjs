'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');
const {host,serve,instrumentation}=require('./test-v17.cjs');
const out=process.env.PROOF||'build/nav52/proof',root=process.env.ASSET_ROOT||'assets';
(async()=>{
 fs.mkdirSync(out,{recursive:true});
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox']});
 try{
 const p=await b.newPage({...devices['Pixel 7'],deviceScaleFactor:1,viewport:{width:915,height:412},screen:{width:915,height:412}});p.setDefaultTimeout(13000);
 const errors=[],bad=[];p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400)bad.push(r.url())});
 await p.addInitScript(instrumentation);await serve(p,()=>root);
 const front=k=>p.locator('[data-front="'+k+'"]:visible').tap();
 const shot=name=>p.screenshot({path:out+'/'+name+'.png',scale:'css'});
 const region=z=>p.waitForFunction(z=>S.zone===z&&!S.onMap&&!motion,z);
 await p.goto(host+'/index.html');await front('skip');
 const base=await p.evaluate(()=>({...defaults(),zone:'surfaceredgate',x:10,y:0,origin:'rail',ending:'Ответившие',minute:730,flags:{ira:true,valve:true,rat:true},inventory:{moscowmap:1,water:3,bread:2,knife:1,coat:1},hand:'knife',body:'coat'}));
 const load=async state=>{
  await p.evaluate(s=>{if(Front.playing())Front.fromGame();localStorage.setItem('zero-line-01-v1',JSON.stringify(s));},state);
  await p.reload();await front('skip');await front('load');await front('load:auto');
  await p.waitForFunction(()=>Front.playing()&&cameraZone===S.zone&&plates[S.zone].complete&&!cameraMoving);
 };
 const coords=uv=>p.evaluate(([u,v])=>{
  const r=C.getBoundingClientRect(),l=layout();
  return {x:r.left+(u*l.w/100*camera.z+camera.x)/view.w*r.width,
          y:r.top+(v*l.h/100*camera.z+camera.y)/view.h*r.height,
          top:r.top,bottom:r.bottom,left:r.left,right:r.right};
 },uv);
 const tapNorm=async(u,v)=>{
  const c=await coords([u,v]);assert.ok(c.x>c.left&&c.x<c.right&&c.y>c.top&&c.y<c.bottom,'canvas tap outside viewport '+JSON.stringify(c)+' '+[u,v]);
  await p.touchscreen.tap(c.x,c.y);
 };
 const pos=()=>p.evaluate(()=>[S.x,S.y]);
 const settled=()=>p.waitForFunction(()=>!motion&&!cameraMoving);
 await load(base);
 const monitorGreen=()=>p.evaluate(()=>{
  window.gatesDrawn52=[];
  // Record actual paint calls without trying to infer a glow from background art.
  const ctx=CanvasGradient.prototype,old=ctx.addColorStop;
  ctx.addColorStop=function(pos,color){
   if(S.zone==='surfaceredgate'&&['#9ae6b0d1','#93d9aba6'].includes(color))gatesDrawn52.push(color);
   return old.call(this,pos,color);
  };
 });
 await monitorGreen();
 const oldPos=await pos();
 await tapNorm(91,50);await settled();assert.deepEqual(await pos(),oldPos,'standing on the iron fence');
 await tapNorm(74,49);await settled();assert.deepEqual(await pos(),oldPos,'standing on the pavilion wall');
 assert.equal(await p.evaluate(()=>gatesDrawn52.length),0,'locked descent must not paint the green threshold');
 await shot('01-fence-solid');
 await tapNorm(46,45);
 await p.waitForFunction(()=>S.log[0]?.includes('Вход закрыт')&&!motion);
 assert.equal(await p.evaluate(()=>S.zone),'surfaceredgate');
 assert.equal(await p.evaluate(()=>inGate(sceneGates52[S.zone][0],S.x,S.y)),false,'feet must stop before the locked threshold');
 assert.equal(await p.evaluate(()=>isTile(S.x,S.y)),true);
 await shot('02-locked');

 // Exact legacy save on the old fence recovers to ground without progress loss.
 const fence=await p.evaluate(()=>Depot22.tile('surfaceredgate',layout().w*.89,layout().h*.46));
 await load({...base,x:fence[0],y:fence[1],xp:123});
 assert.notDeepEqual(await pos(),fence);assert.equal(await p.evaluate(()=>S.xp),123);assert.equal(await p.evaluate(()=>isTile(S.x,S.y)),true);
 await load({...base,hub34:{outcome:'public'},x:7,y:6});
 assert.equal(await p.evaluate(()=>isGate(hitPoint(layout().w*.46,layout().h*.46))&&eligible(hitPoint(layout().w*.46,layout().h*.46))),true);
 await monitorGreen();
 await p.waitForFunction(()=>gatesDrawn52.length>0);
 await shot('03-open-green-stairs');
 await tapNorm(46,46);await region('redgate');
 assert.equal(await p.evaluate(()=>S.campaign24.stations['1.61']),true,'physical descent must visit station ID');
 await shot('04-platform');
 await p.locator('[data-do="go:surfaceredgate"]:visible').first().tap();await region('surfaceredgate');
 assert.equal(await p.evaluate(()=>isTile(S.x,S.y)&&!gateAt(S.x,S.y)),true,'return must plant feet outside active trigger');
 await settled();await shot('05-return');
 
 // Rapid retargeting at a boundary and changing camera zoom never changes physical coordinates.
 await p.evaluate(()=>{
  window.badFeet52=[];const old=smoothXY;
  smoothXY=function(){const z=S.zone,result=old();if(z===S.zone&&!S.onMap&&!Navigation52.at(z,layout(),...result))badFeet52.push(result);return result;};
 });
 await tapNorm(66,72);await tapNorm(41,76);await tapNorm(72,73);await settled();
 assert.equal(await p.evaluate(()=>badFeet52.length),0);
 await p.locator('#zoom').tap();await settled();
 assert.equal(await p.evaluate(()=>isTile(S.x,S.y)),true);
 await shot('06-zoom');

 // The atlas Exit button must resolve the relocated platform door as well.
 await load({...base,zone:'kitay48-platform',x:5,y:11});
 await p.locator('.console [data-tab="maps"]').tap();
 await p.locator('[data-tab="moscow"]:visible').first().tap();
 await p.waitForFunction(()=>CityUI29.active());
 await p.locator('[data-city29="street"]:visible').tap();
 await region('kitay48-street');
 assert.equal(await p.evaluate(()=>isTile(S.x,S.y)&&!gateAt(S.x,S.y)),true);
 await shot('07-atlas-platform-exit');
 assert.equal(errors.length,0,errors.join(';'));
 assert.equal(bad.length,0,bad.join('\n'));
 console.log('PASS: screenshot repro with real mobile taps, fence and wall solid, locked stops, open threshold + arrival, old save, return and safe retarget while camera moves, and atlas exit on relocated steps.');
 }finally{await b.close();}
})().catch(err=>{console.error(err);process.exit(1);});
