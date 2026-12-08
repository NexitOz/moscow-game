'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');
const {host,serve}=require('./test-v17.cjs');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||'build/chrome-headless-shell-linux64/chrome-headless-shell',args:['--no-sandbox']});
 const proof=process.env.PROOF||'build/gear49/ui';fs.mkdirSync(proof,{recursive:true});
 let p;
 try{
  p=await browser.newPage({...devices['Pixel 7'],deviceScaleFactor:1,viewport:{width:915,height:412},screen:{width:915,height:412},reducedMotion:'no-preference'});
  p.setDefaultTimeout(11000);
  const errors=[],bad=[];
  p.on('pageerror',e=>{errors.push(e.message);console.error(e.stack);});
  p.on('response',r=>{if(r.status()>=400)bad.push(r.url())});
  await serve(p,()=>process.env.ASSET_ROOT||'assets');
  const key=k=>p.locator('[data-do="'+k+'"]:visible').first(),tap=k=>key(k).tap(),front=k=>p.locator('[data-front="'+k+'"]:visible').tap();
  const wait=(fn,arg)=>p.waitForFunction(fn,arg);
  const snap=()=>p.evaluate(()=>structuredClone(S));
  const shot=n=>p.screenshot({path:proof+'/'+n+'.png',scale:'css'});
  const story=()=>p.locator('.console [data-tab="story"]').tap();
  const pack=()=>p.locator('.console [data-tab="pack"]').tap();
  async function load(seed){
   await p.evaluate(s=>{if(Front.playing())Front.fromGame();localStorage.setItem('zero-line-01-v1',JSON.stringify(s));},seed);
   await p.reload();assert.equal(await p.locator('#front').getAttribute('data-page'),'intro');await front('skip');
   await front('load');await front('load:auto');
   await wait(()=>Front.playing()&&Object.values(plates).every(i=>i.complete&&i.naturalWidth));
  }
  async function act(k){if(!(await key(k).isVisible()))await story();await tap(k);}
  async function visit(id,realTap=false){
   console.log('visit',id);
   if(realTap){
    await wait(id=>{const a=visualPoints().find(v=>v.a===id);if(!a)return false;const m=marker(a), x=m.x*camera.z+camera.x,y=m.y*camera.z+camera.y;return x>44&&x<view.w-35&&y>65&&y<view.h-35},id);
    const xy=await p.evaluate(id=>{const a=visualPoints().find(v=>v.a===id),m=marker(a),r=C.getBoundingClientRect();return [r.left+(m.x*camera.z+camera.x)*r.width/view.w,r.top+(m.y*camera.z+camera.y)*r.height/view.h]},id);
    await p.touchscreen.tap(...xy);
   }else await act('act:'+id);
   await wait(id=>!motion&&(inTalk===id||inTalk==='loot:'+id),id);
  }
  const close=()=>tap('lootclose');
  await p.goto(host+'/index.html');await front('skip');
  const early=await p.evaluate(()=>({...defaults(),x:2,y:3,zone:'yard',ending:'Ответившие',hp:24,
   zoom:1,flags:{yardrat:true},inventory:{knife:1,coat:1,raiderjacket:1,pistol:1,rounds:2},body:'coat',hand:'knife',mag:2,
   attributes:Attributes.neutral(),seen:{square:true,yard:true}}));
  await load(early);
  assert.equal(await p.evaluate(()=>bodyArmor()),1);
  assert.equal(await p.evaluate(()=>Gear49.current(S,'pistol').loaded),2);
  assert.equal(await p.evaluate(()=>Gear49.current(S,'raiderjacket').tier),'plain');
  assert.equal(await p.evaluate(()=>Depots49.points(S).some(p=>p.kind==='cache')),false);
  await visit('depot49-yard-note',true);assert.match(await p.locator('#panel').innerText(),/белым стежком/); await close();
  await visit('depot49-yard',true);const jacket=await p.evaluate(()=>sourceGear49('depot49-yard','raiderjacket'));
  assert.ok(jacket.protection>=2);assert.equal(jacket.tier,'rare');
  await tap('lootpick:raiderjacket');await tap('compare:raiderjacket');assert.match(await p.locator('.compare19').innerText(),/Поглощение урона/);
  await shot('01-loot-compare');
  await tap('compareback');await tap('loottake:raiderjacket');await close();
  await pack();await tap('packitem:raiderjacket');
  assert.equal(await p.locator('.gear-copy49').count(),2);
  await tap('gearcopy:raiderjacket~'+jacket.id);await tap('gearwear:raiderjacket~'+jacket.id);
  await wait(v=>S.body==='raiderjacket'&&Gear49.current(S,'raiderjacket').id===v.id&&bodyArmor()===v.protection,jacket);
  await wait(()=>[...q('#gear-doll49').getContext('2d').getImageData(80,40,65,136).data].some(v=>v!==0));
  await shot('02-worn-leather');
  const shotBefore=await snap();
  await load(shotBefore);
  assert.deepEqual(await p.evaluate(()=>Gear49.current(S,'raiderjacket')),jacket);
  await visit('depot49-yard');assert.equal(await key('lootpick:raiderjacket').isVisible(),false);await close();
  const combat={...shotBefore,x:5,y:2,hand:'knife',ap:7,enemy:{id:'lev',name:'Дозорный Лев',x:6,y:2,hp:3,max:21,round:2,conditions:{},loadout:{weapon:'pistol',clothing:'coat',loaded:1,reserve:2}}};
  await load(combat);
  const foe=await p.evaluate(()=>structuredClone(S.enemy.loadout));await shot('03-opponent');
  await p.evaluate(()=>{Math.random=()=>0;});await tap('attack');await wait(()=>!S.enemy&&!!Loot27.definition(S,'body-lev'));
  await visit('body-lev');
  assert.match(await p.locator('#panel').innerText(),/Заряжено: 1/);
  await tap('loottake:all');await close();await pack();await tap('packitem:pistol');
  assert.equal(await p.locator('.gear-copy49').count(),2);
  const gun=foe.gear49.pistol.id;
  await tap('gearcopy:pistol~'+gun);await tap('gearwear:pistol~'+gun);
  assert.equal(await p.evaluate(()=>mag()),1);
  assert.equal(await p.evaluate(()=>Gear49.current(S,'pistol').id),gun);
  await tap('reload');assert.equal(await p.evaluate(()=>mag()),3);
  const old=await p.evaluate(()=>Gear49.list(S,'pistol').find(i=>i.tier==='plain').id);
  await tap('gearcopy:pistol~'+old);await tap('gearwear:pistol~'+old);
  assert.equal(await p.evaluate(()=>mag()),2,'each copy has distinct loaded ammo');
  await tap('gearcopy:pistol~'+gun);await tap('compare:pistol');
  assert.match(await p.locator('.compare19').innerText(),/Дальность/);
  assert.match(await p.locator('.compare19').innerText(),/Крит после попадания/);
  await tap('comparewear:pistol');assert.equal(await p.evaluate(()=>mag()),3);
  assert.deepEqual(await p.evaluate(()=>Gear49.list(S,'coat').map(i=>i.id)),[shotBefore.gear49.pool.coat[0].id,foe.gear49.coat.id]);
  const after=await snap();
  await load({...after,zone:'depot',x:9,y:3,depotOutcome:'relay',flags:{...after.flags,depotBlind:true,depotShell:true}});
  await visit('depot49-recon-note');await close();await visit('depot49-recon');
  assert.equal(await p.evaluate(()=>sourceGear49('depot49-recon','rig49').tier),'elite');await tap('loottake:all');await close();
  await pack();await tap('packitem:rig49');await tap('use:rig49');await wait(()=>S.body==='rig49');await shot('04-recon');
  const recon=await snap();
  await load({...recon,zone:'rok45-pass',x:18,y:20,rok45:{...recon.rok45,outcome:'common'}});
  await visit('depot49-heavy-note');await close();await visit('depot49-heavy');
  assert.equal(await p.evaluate(()=>sourceGear49('depot49-heavy','plate49').tier),'elite');
  await tap('loottake:all');await close();await pack();await tap('packitem:plate49');await tap('use:plate49');
  await tap('packitem:scatter');await tap('use:scatter');await wait(()=>S.body==='plate49'&&S.hand==='scatter');
  await shot('05-elite-panel');await p.locator('#drawer-close').tap();await shot('06-elite-world');
  const final=await snap();await load(final);
  assert.equal(await p.evaluate(()=>S.body),'plate49');assert.equal(await p.evaluate(()=>bodyArmor()),final.gear49.pool.plate49[0].protection);
  assert.equal(await p.evaluate(()=>Depots49.points(S).some(o=>o.a==='depot49-heavy')),false);
  assert.deepEqual(errors,[]);assert.deepEqual(bad,[]);
  console.log('PASS gear 0.49 mobile: legacy copy and ammo migration; physical clue and three authored stashes; previews; new elite kit; opponent exact loot, duplicate gun rounds separate, actual armor stat and canvas render; saved pickup.');
 }catch(e){if(p){await p.screenshot({path:proof+'/failed.png'}).catch(()=>{});console.error(await p.evaluate(()=>({zone:typeof S==='undefined'?'BOOT':S.zone,inTalk,tab,motion,position:[S.x,S.y],hp:S.hp,enemy:S.enemy,flags:S.flags,log:S.log.slice(0,6)})).catch(()=>null));}throw e;}
 finally{await browser.close();}
})().catch(err=>{console.error(err);process.exit(1);});
