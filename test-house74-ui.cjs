'use strict';
// Walk through the actual layered game and persistent save, not direct zone loading.
const fs=require('node:fs'),path=require('node:path');
const assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');
const {serve,host}=require('./test-v17.cjs');
const root=path.resolve(process.env.ASSET_ROOT||'assets'),out=path.resolve(process.env.OUT||'build/proof-house74');
const chair=id=>'[data-do="'+id+'"]:visible';
const label=t=>t.toString().padStart(2,'0');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--autoplay-policy=no-user-gesture-required']});
 try{
  fs.mkdirSync(out,{recursive:true});
  const viewport={width:916,height:416};
  const p=await b.newPage({...devices['Pixel 7'],deviceScaleFactor:1,viewport,screen:viewport,reducedMotion:'reduce'});
  p.setDefaultTimeout(28000);
  const errors=[],missing=[];
  p.on('pageerror',e=>errors.push(String(e)));p.on('response',x=>{if(x.status()>=400)missing.push(x.url());});
  await serve(p,()=>root);
  const front=x=>p.locator('[data-front="'+x+'"]:visible').tap();
  const tap=x=>p.locator(chair(x)).first().tap();
  const testZone=async z=>p.waitForFunction(z=>Front.playing()&&S.zone===z&&!motion&&cameraZone===z,z,{timeout:42000});
  await p.goto(host+'/index.html',{waitUntil:'domcontentloaded',timeout:85000});
  await p.evaluate(()=>{const a={...defaults(),zone:'surfacesviblovo',x:9,y:1,origin:'rail',ending:'Ответившие',minute:462,inventory:{},xp:90,hp:26,
   flags:{ira:true,rat:true,valve:true},red40:{outcome:'public'},seen:{square:true,sviblovo:true,surfacesviblovo:true},profile:{body:'middle'}};
   delete a.hound74;delete a.house74;localStorage.setItem('zero-line-01-v1',JSON.stringify(a));});
  await p.reload({waitUntil:'domcontentloaded',timeout:85000});
  await front('skip');await front('load');await front('load:auto');
  await testZone('surfacesviblovo');
  assert.equal(await p.evaluate(()=>S.hound74.mode),'stray');
  console.log('Legacy start: existing Sviblovo surface save');
  const hd=process.env.HOUSE_ART75_ASSERT==='1';
  const go=async z=>{await tap('go:'+z);await testZone(z);
   if(hd&&z.startsWith('house74-')){
    await p.waitForFunction(()=>HouseVisual75.ready(S.zone));
    const layers=await p.evaluate(()=>{const q=[];HouseVisual75.occlude(g,S.zone,q);return q.map(k=>k.y);});
    assert.ok(layers.length>=3&&layers.every(k=>Number.isFinite(k)),'registered foreground art');
    await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
   }
  };
  const journal=async()=>{if(!await p.locator('#drawer').isVisible()){await p.locator('.console [data-tab="story"]').tap();}};
  const inspect=async k=>{await journal();await tap('act:'+k);await p.waitForFunction(k=>inTalk===k&&!motion,k,{timeout:43000});};
  const close=async()=>{if(await p.locator('#drawer-close').isVisible())await p.locator('#drawer-close').tap();};
  const snap=async n=>p.screenshot({path:path.join(out,n+'.png')});
  await snap('00-surface');
  for(let f=1;f<=11;f++){
   await go('house74-'+label(f));
   console.log('Entered floor',f);
   if(hd)await snap('floor-'+label(f));
   if(f===1){await inspect('house74-mail');await close();}
   if(f===3)await snap('03-flooded');
   if(f===4){await inspect('house74-food');assert.equal(await p.evaluate(()=>S.inventory.houndfood),1);await close();}
   if(f===7){
    await inspect('house74-dog');await snap('07-introduction');
    await tap('hound74:feed');
    await p.waitForFunction(()=>S.hound74.mode==='following'&&!S.inventory.houndfood);
    assert.ok(await p.locator('#hound74-profile').isVisible());
    await p.locator('#hound74-profile').tap();
    assert.match(await p.locator('#panel').innerText(),/Биочелюсть · пустой слот/);
    await tap('hound74:wait');
    assert.equal(await p.evaluate(()=>S.hound74.mode),'waiting');
    await tap('act:hound74-waiting');
    await p.waitForFunction(()=>S.hound74.mode==='following');
    await close();
    await snap('07-following');
    if(hd){
     const on=await p.evaluate(()=>{
      const r=C.getBoundingClientRect();
      const p=iso(5,3);const x=r.left+(camera.z*p[0]+camera.x)*r.width/1040;
      const y=r.top+(camera.z*p[1]+camera.y)*r.width/1040;
      return {x,y,before:[S.x,S.y]};
     });
     assert.notDeepEqual(on.before,[5,3]);
     await p.touchscreen.tap(on.x,on.y);
     await p.waitForFunction(()=>S.x===5&&S.y===3&&!motion,null,{timeout:24000});
     await snap('07-ground-tap');
    }
   }
   if(f===9){
    await inspect('house74-foe');await tap('hound74:battle');
    await p.waitForFunction(()=>S.enemy?.id==='house-rat74');
    let assist=0;
    for(let i=0;i<8;i++){
     if(!await p.evaluate(()=>S.enemy))break;
     await tap('turn');
     if(await p.evaluate(()=>S.log.some(x=>x.startsWith('Шорох хватает противника'))))assist++;
     if(i===2){await p.locator('#scope-log').tap();await snap('09-combat');}
    }
    assert.ok(assist>=1,'dog must land a bounded assist through the real end-turn UI');
    assert.ok(await p.evaluate(()=>S.hp>0&&!S.enemy&&S.house74.foeDown),'house rat resolution and living hero');
    await close();
   }
   if(f===11){await inspect('house74-jaw-note');assert.match(await p.locator('#panel').innerText(),/Сам модуль увезли/);await snap('11-clue');await close();}
  }
  assert.deepEqual(await p.evaluate(()=>({seen:Object.keys(S.house74.seen).length,jaw:S.house74.jawLead,dog:S.hound74.mode,stock:S.inventory.biojaw74??0})),{seen:11,jaw:true,dog:'following',stock:0});
  await p.evaluate(()=>save());await p.reload({waitUntil:'domcontentloaded',timeout:85000});await front('skip');await front('load');await front('load:auto');await testZone('house74-11');
  assert.ok(await p.evaluate(()=>S.hound74.mode==='following'&&S.house74.jawLead&&Object.keys(S.house74.seen).length===11));
  console.log('Save/load retains floor, visited floors and companion');
  if(typeof process.env.WALK_DOWN==='string'&&process.env.WALK_DOWN==='1'){
   for(let f=10;f>=1;f--)await go('house74-'+label(f));
   await go('surfacesviblovo');
   assert.equal(await p.evaluate(()=>S.hound74.position?.zone),'surfacesviblovo');
   console.log('Walked all ten return flights and reached same exterior with dog');
  }
  await p.evaluate(()=>Locale54.set('en'));
  await p.waitForFunction(()=>document.querySelector('#hound74-profile').textContent==='Shorokh');
  await p.locator('#hound74-profile').tap();
  assert.match(await p.locator('#panel').innerText(),/Bio-jaw · empty slot/);
  assert.deepEqual(errors,[]);
  assert.deepEqual(missing.filter(x=>x.includes('hound74')||x.includes('house74')||x.includes('house75')),[]);
  console.log('PASS mobile touch route: eleven floors, food, recruit, wait/rejoin, combat, future clue, reload and English interface');
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exit(1)});
