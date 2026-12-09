'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');
const {serve,host}=require('./test-v17.cjs');
const root=process.env.ASSET_ROOT||'assets',proof=process.env.PROOF||'build/wardrobe56-ui';
const version=/android:versionName="(\d+\.\d+)\.\d+"/u.exec(fs.readFileSync(path.join(__dirname,'AndroidManifest.xml'),'utf8'))?.[1];
assert.ok(version,'the Android manifest must specify the version being tested');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox']});
 try{
  fs.mkdirSync(proof,{recursive:true});
  const p=await browser.newPage({...devices['Pixel 7'],deviceScaleFactor:1,viewport:{width:915,height:412},screen:{width:915,height:412}});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
  await serve(p,()=>root);await p.goto(host+'/index.html');
  const front=x=>p.locator('[data-front="'+x+'"]:visible').tap();
  const tap=x=>p.locator('[data-do="'+x+'"]:visible').first().tap();
  await p.evaluate(()=>localStorage.setItem('zero-line-01-v1',JSON.stringify({...defaults(),zone:'surfaceredvillage',x:6,y:9,origin:'rail',ending:'Ответившие',minute:730,
   flags:{ira:true,valve:true,rat:true},red40:{outcome:'public'},inventory:{water:4,bread:4,knife:1,coat:1,raiderjacket:1,plate49:1},hand:'knife',
   profile:{body:'middle'},zoom:1,hp:23,xp:260})));
  await p.reload();await front('skip');
  assert.equal((await p.locator('.front-edition').innerText()).trim(),version+' · RU / EN');
  await front('load');await front('load:auto');
  await p.waitForFunction(()=>Front.playing()&&cameraZone===S.zone&&plates[S.zone].naturalWidth&&!cameraMoving);
  await p.evaluate(()=>{
   const orig=CanvasRenderingContext2D.prototype.drawImage;
   window.gearTrace56=[];
   CanvasRenderingContext2D.prototype.drawImage=function(i,...rest){
    if(this.canvas===C&&motion&&(i===actors[sheetBody()]||i.dataset?.outfit57===sheetBody()||i.dataset?.outfit59===sheetBody())&&rest.length===8)
     gearTrace56.push({key:sheetBody(),body:S.body,copy:Gear49.current(S,S.body)?.id,mode:motion.mode});
    return orig.call(this,i,...rest);
   };
  });
  const point=()=>p.evaluate(()=>{
   const rect=C.getBoundingClientRect(),choices=[],box=bounds();
   for(let x=box.minX;x<=box.maxX;x++)for(let y=box.minY;y<=box.maxY;y++){
    if(!isTile(x,y)||gateAt(x,y))continue;
    const steps=route(S,{x,y},null,true);if(!steps?.length)continue;
    const [u,v]=iso(x,y),cx=rect.left+(u*camera.z+camera.x)/view.w*rect.width,cy=rect.top+(v*camera.z+camera.y)/view.h*rect.height;
    if(cx<rect.left+36||cx>rect.right-38||cy<rect.top+91||cy>rect.bottom-20||hitPoint(u,v))continue;
    const d=Locomotion53.path([S.x,S.y],steps,iso).total;
    if(d>130&&d<430)choices.push({xy:[cx,cy],tile:[x,y],d});
   }
   return choices.sort((a,b)=>a.d-b.d)[0];
  });
  for(const [item,key] of [['coat','coated'],['raiderjacket','bodymiddle'],['plate49','bodymiddle']]){
   const dest=await point();assert.ok(dest);
   await p.locator('.console [data-tab="pack"]').tap();await tap('packitem:'+item);await tap('use:'+item);
   await p.waitForFunction(i=>S.body===i,item);
   const status=()=>p.evaluate(()=>[S.body,sheetBody(),Gear49.current(S,S.body)?.id]);
   const variant=await status();assert.deepEqual(variant.slice(0,2),[item,key]);
   await p.locator('#drawer-close').tap();
   await p.waitForFunction(()=>!drawerOpen);
   await p.evaluate(()=>{gearTrace56.length=0;});
   await p.touchscreen.tap(...dest.xy);
   await p.waitForFunction(()=>motion?.mode==='walk'&&gearTrace56.length>=2);
   await p.touchscreen.tap(...dest.xy);
   await p.waitForFunction(()=>gearTrace56.some(v=>v.mode==='run'));
   await p.locator('#board').screenshot({path:proof+'/'+item+'.png'});
   await p.waitForFunction(()=>!motion);
   assert.deepEqual(await p.evaluate(()=>[S.x,S.y]),dest.tile);
   assert.deepEqual(await status(),variant);
   assert.ok((await p.evaluate(()=>gearTrace56)).every(v=>v.key===key&&v.body===item&&v.copy===variant[2]));
  }
  await p.reload();await front('skip');await front('load');await front('load:auto');
  assert.equal(await p.evaluate(()=>S.body),'plate49');assert.deepEqual(errors,[]);
  console.log('PASS equip coat, leather jacket and plate in the real inventory; same sprite and gear copy through walk, sprint, stop, and reload.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exit(1);});
