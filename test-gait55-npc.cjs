'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');
const {serve,host}=require('./test-v17.cjs');
const root=process.env.ASSET_ROOT||'assets',proof=process.env.PROOF||'build/gait55/npc';
(async()=>{
 fs.mkdirSync(proof,{recursive:true});
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox']});
 try{
  const page=await browser.newPage({...devices['Pixel 7'],deviceScaleFactor:1,viewport:{width:915,height:412},screen:{width:915,height:412}});
  const failures=[];page.on('pageerror',e=>failures.push(e.message));page.on('response',r=>{if(r.status()>=400)failures.push(r.url())});
  await serve(page,()=>root);await page.goto(host+'/index.html');
  const front=x=>page.locator('[data-front="'+x+'"]:visible').tap();
  const load=async(state)=>{
   await page.evaluate(s=>{if(Front.playing())Front.fromGame();localStorage.setItem('zero-line-01-v1',JSON.stringify(s));},state);
   await page.reload();await front('skip');await front('load');await front('load:auto');
   await page.waitForFunction(()=>Front.playing()&&cameraZone===S.zone&&plates[S.zone].naturalWidth&&!cameraMoving);
  };
  const base=await page.evaluate(()=>({...defaults(),zone:'yard',x:2,y:4,origin:'rail',ending:'Ответившие',minute:730,
   flags:{ira:true,valve:true,rat:true,yardrat:true},inventory:{water:2,bread:2,knife:1},hand:'knife',
   profile:{body:'middle'},zoom:1,hp:22,xp:260}));
  await load(base);
  const fixture=await page.evaluate(()=>{
   const line=(e,s)=>Tactics.tile(e,s,terrain()),out=[];
   const box=bounds(),cells=[];
   for(let x=box.minX;x<=box.maxX;x++)for(let y=box.minY;y<=box.maxY;y++)if(isTile(x,y)&&!gateAt(x,y))cells.push({x,y});
   for(const hero of cells)for(const e of cells){
    const l=line(e,hero),o=dirs.map(([dx,dy])=>({x:e.x+dx,y:e.y+dy})).filter(p=>step52(e.x,e.y,p.x,p.y)&&!point(p.x,p.y,hero));
    if((!l.blocked&&!l.cover&&l.distance<=Arsenal22.get('pistol').range)||l.distance<3||l.distance>6)continue;
    const dest=Tactics.chooseStep(e,hero,o,terrain());
    if(!dest)continue;
    const pos=iso(e.x,e.y),target=iso(hero.x,hero.y);
    if(Math.abs(pos[0]-target[0])>240||Math.abs(pos[1]-target[1])>120)continue;
    out.push({hero,foe:e,dest,distance:l.distance});
   }
   return out.sort((a,b)=>a.distance-b.distance)[0];
  });
  assert.ok(fixture,'could not find a legal encounter for screenshot');
  const enemy={id:'lev',name:'Лев',hp:24,max:24,...fixture.foe,round:1,conditions:{}};
  for(const [name,loaded,mode] of [['walk',3,'tactical'],['run',0,'run']]){
   const state={...base,...fixture.hero,enemy:{...enemy,loadout:{clothing:'coat',weapon:'pistol',loaded,reserve:0}}};
   await load(state);
   await page.evaluate(()=>{
    window.actor55=[];let last=-Infinity;
    const record=t=>{
     if(enemyAnim?.rail&&enemyAnim.at<=t&&t-enemyAnim.at<enemyAnim.ms&&t-last>=19){
      last=t;
      const a=enemyAnim,n=animDistance53(a,t),p=Locomotion53.stance(a.rail,n,a.mode),[x,y]=p.root;
      const canvas=document.createElement('canvas'),s=canvas.getContext('2d'),d=view.d,z=camera.z;
      canvas.width=170;canvas.height=195;
      s.drawImage(C,((x-84)*z+camera.x)*d,((y-147)*z+camera.y)*d,170*z*d,195*z*d,0,0,170,195);
      actor55.push({mode:a.mode,d:n,p,frame:canvas.toDataURL('image/png').split(',')[1]});
     }
     requestAnimationFrame(record);
    };requestAnimationFrame(record);
   });
   await page.locator('[data-do="turn"]:visible').tap();
   await page.waitForFunction(()=>window.actor55.length>2,null,{timeout:8500});
   await page.waitForFunction(()=>!enemyAnim,null,{timeout:8500});
   const frames=await page.evaluate(()=>actor55);
   assert.ok(frames.every(a=>a.mode===mode));
   assert.ok(frames.some(a=>a.p.feet.some(f=>f.lift>2)));
   assert.ok(frames.every(a=>a.p.feet.some(f=>f.planted)||a.mode==='run'&&a.p.flight));
   assert.deepEqual(await page.evaluate(()=>[S.enemy.x,S.enemy.y]),[fixture.dest.x,fixture.dest.y]);
   const dir=proof+'/'+name;fs.mkdirSync(dir,{recursive:true});
   frames.forEach((v,i)=>fs.writeFileSync(dir+'/'+String(i).padStart(3,'0')+'.png',Buffer.from(v.frame,'base64')));
  }
  assert.deepEqual(failures,[]);
  console.log('PASS real End Turn taps: human NPC walks with a loaded firearm and runs without ammo, no route state changes or render errors.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exit(1);});
