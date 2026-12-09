'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');
const {serve,host}=require('./test-v17.cjs');
const root=process.env.ASSET_ROOT||'assets';
const proof=process.env.PROOF||'build/wardrobe56';
const capture=process.env.RECORD==='1';
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox']});
 try{
  const page=await browser.newPage({...devices['Pixel 7'],deviceScaleFactor:1,viewport:{width:915,height:412}});
  const failures=[];page.on('pageerror',e=>failures.push(e.message));page.on('response',r=>{if(r.status()>=400)failures.push(r.url())});
  await serve(page,()=>root);await page.goto(host+'/index.html');
  await page.waitForFunction(()=>StrideArt53.keys.every(k=>actors[k]?.naturalWidth));
  const result=await page.evaluate(capture=>{
   const matrix=[
    ['bodylean',undefined,'knife','Лёгкий комплект'],
    ['bodymiddle','raiderjacket','pistol','Кожаная куртка'],
    ['coated','coat','knife','Длинное пальто'],
    ['bodyheavy','rig49','carbine','Разгрузка'],
    ['bodycoat','coat','carbine','Тяжёлое пальто'],
    ['wanderer','vest','scatter','Бронежилет'],
    ['levidle','coat','pistol','Лев'],
    ['roadraider','raiderjacket','pistol','Дорожный мародёр'],
    ['stationmerc','vest','pistol','Наёмник'],
    ['eastcopper43','raiderjacket','pistol','Медный'],
    ['denis',undefined,undefined,'Денис'],
    ['medrival31','raiderjacket','pistol','Часовой']
   ];
   const mk=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
   // The sample route starts at local origin, but the actor is in a centered
   // preview box. Move root and contacts together or the test draws both boots
   // as far left as the clamp allows, not under their real path.
   const place=(pose,x,y)=>({...pose,feet:pose.feet.map(f=>({...f,ground:[x+f.ground[0]-pose.root[0],y+f.ground[1]-pose.root[1]]}))});

   // Trace the production renderer, rather than snapshot a fixture that could
   // use the wrong art while rendering a plausibly brown pair of boots.
   const copy=CanvasRenderingContext2D.prototype.drawImage,sources=new Map();
   CanvasRenderingContext2D.prototype.drawImage=function(i,...rest){
    if(i instanceof HTMLImageElement&&i.src.includes('/art/'))sources.set(this.canvas,i);
    return copy.call(this,i,...rest);
   };
   const masks=StrideArt53.keys.map((key,j)=>{
    const canvas=mk(320,270),ctx=canvas.getContext('2d',{alpha:true}),[k,body,hand]=matrix.find(row=>row[0]===key),image=actors[k],h=197;
    const px=145,py=223,w=h*image.naturalWidth/image.naturalHeight, gear={body,hand};
    const dir=j%2===0?1:-1;const contexts=new Set(),orig=ctx.drawImage;
    ctx.drawImage=function(source,...args){
     if(source instanceof HTMLCanvasElement)contexts.add(source);
     return orig.call(this,source,...args);
    };
    const rail=Locomotion53.path([0,0],[[1,0],[2,0],[2,1]],(a,b)=>[a*52*dir,b*38]);
    const rest=Locomotion53.stance(rail,0);
    const start=StrideArt53.draw(ctx,{key,x:px,y:py,h,image,dir,pose:rest,gear});
    const end=StrideArt53.draw(ctx,{key,x:px,y:py,h,image,dir,pose:Locomotion53.stance(rail,rail.total),gear});
    ctx.drawImage(image,px-w/2,py-h,w,h);
    const region=()=>ctx.getImageData(40,145,240,100).data;
    const area=arr=>{let count=0;for(let i=3;i<arr.length;i+=4)if(arr[i]>225)count++;return count;};
    const base=area(region()),length=[];
    for(const mode of ['walk','run','crouch'])for(let d=20;d<120;d+=2){
     const stance=place(Locomotion53.stance(rail,d,mode),px,py);
     ctx.clearRect(0,0,320,270);
     const drawn=StrideArt53.draw(ctx,{key,x:px,y:py,h,image,dir,pose:stance,gear,ground:()=>true});
     if(!drawn)throw Error('missing rig for '+key);
     length.push(area(region())/base);
    }
    const source=contexts.size===2&&[...contexts].every(a=>sources.get(a)===image);
    return {key,start,end,source,min:Math.min(...length),max:Math.max(...length)};
   });
   const untouched=!StrideArt53.draw(mk(30,30).getContext('2d'),{
    key:'new-outfit-without-landmarks',image:actors.coated,x:20,y:25,h:20,pose:Locomotion53.stance(Locomotion53.path([0,0],[[10,1]],(x,y)=>[x*10,y]),36)
   });
   const frames=[];
   if(capture){
    const hero=mk(900,480),c=hero.getContext('2d');
    const sets=[matrix[1],matrix[2],matrix[3],matrix[6]];
    const ty=[274,274,274,274],hold=14,runAt=60,cols=[128,345,557,770];
    const travel=Locomotion53.start([0,0],[[336,0]],(x,y)=>[x,y],0,'walk');
    let after=0;
    for(let n=0;n<230&&after<16;n++){
     const now=Math.max(0,n-hold)*1000/30,cmd=n>=runAt?'run':'walk';
     if(n>=hold)Locomotion53.advance(travel,now,cmd);
     const rest=n<hold||travel.distance>=travel.rail.total;
     const mode=rest?'rest':cmd;
     if(rest&&n>=hold)after++;
     c.fillStyle='#1f221e';c.fillRect(0,0,900,480);
     c.fillStyle='#ddd0ac';c.font='bold 30px sans-serif';c.textAlign='left';
     c.fillText('Одежда не меняется в движении',39,57);
     c.font='18px sans-serif';c.fillStyle='#b8aa89';
     c.fillText('Кадры игрового рендера',40,87);
     sets.forEach(([key,body,hand,name],i)=>{
      const x=cols[i],y=ty[i]+61,h=203, img=actors[key],w=h*img.naturalWidth/img.naturalHeight;
      c.fillStyle='#30332a';c.fillRect(x-98,115,196,250);
      c.fillStyle='#24281f';c.fillRect(x-98,326,196,38);
      c.fillStyle='#ddd2b0';c.font='bold 17px sans-serif';c.textAlign='center';c.fillText(name,x,402);
      const pose=place(Locomotion53.stance(travel.rail,travel.distance,cmd,false,travel.runMix),x,y);
      if(!StrideArt53.draw(c,{key,x,y,h,image:img,dir:1,pose,gear:{body,hand}})){
       c.drawImage(img,x-w/2,y-h,w,h);GearLook49.draw(c,{x,y,h,w,key,dir:1,body,hand});
      }
     });
     c.fillStyle='#e7c583';c.font='bold 23px sans-serif';c.textAlign='center';
     c.fillText(mode==='rest'?'СТОЙКА':mode==='walk'?'ШАГ':'БЕГ',450,451);
     frames.push(hero.toDataURL('image/png').split(',')[1]);
    }
   }
   CanvasRenderingContext2D.prototype.drawImage=copy;
   return {masks,untouched,frames};
  },capture);
  assert.equal(result.untouched,true,'an unregistered outfit must never be replaced with a different lower half');
  for(const row of result.masks){
   assert.equal(row.start,false,row.key+' exact standing frame at takeoff');
   assert.equal(row.end,false,row.key+' exact standing frame on stop');
   assert.equal(row.source,true,row.key+' boots and pants must come from the same existing sprite as the torso');
   assert.ok(row.min>.56&&row.max<1.38,row.key+' lower silhouette collapsed or stretched '+JSON.stringify(row));
  }
  if(capture){
   const dir=proof+'/frames';fs.mkdirSync(dir,{recursive:true});
   result.frames.forEach((f,i)=>fs.writeFileSync(dir+'/'+String(i).padStart(3,'0')+'.png',Buffer.from(f,'base64')));
  }
  assert.deepEqual(failures,[]);
  console.log('PASS outfit sheet identity, standing endpoints and bounded silhouette: '+result.masks.map(r=>r.key+' '+r.min.toFixed(2)+'–'+r.max.toFixed(2)).join('; '));
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exit(1);});
