'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {chromium}=require('playwright');
const root=process.env.ASSET_ROOT||'assets';
const rep=[
 ['coated',.780,.36],['bodycoat',.796,.34],['bodymiddle',.561,.37],
 ['stationmerc',.580,.35],['roadraider',.665,.36]
];
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox']});
 try{
  const page=await browser.newPage();
  await page.addScriptTag({content:fs.readFileSync(path.join(root,'upper59.js'),'utf8')});
  for(const [key,top,flank] of rep){
   const folder=path.join(root,'art'),name=fs.readdirSync(folder).find(n=>n.startsWith(key+'.'));
   assert.ok(name,`Missing ${key} art`);
   const url=`data:image/${name.split('.').at(-1)};base64,${fs.readFileSync(path.join(folder,name),'base64')}`;
   const result=await page.evaluate(async ({key,top,flank,url})=>{
    const im=new Image();im.src=url;await im.decode();
    const w=im.naturalWidth,h=im.naturalHeight,cut=Math.round(top*h);
    const ctx=(a,b)=>Object.assign(document.createElement('canvas'),{width:a,height:b}).getContext('2d');
    const raw=ctx(w,cut+1),sub=ctx(w,cut+1),stage=ctx(w*4,h*2),rig=Upper59.prepare(im,key,cut);
    raw.drawImage(im,0,0);sub.drawImage(im,0,0);sub.globalCompositeOperation='destination-out';sub.drawImage(rig.mask,0,0);
    let restored=null,cached=false,draw=stage.drawImage.bind(stage);
    stage.drawImage=(art,...args)=>{
     if(art.dataset?.outfit59===key){
      if(restored===art)cached=true;
      restored=art;
     }
     draw(art,...args);
    };
    const motion={weight:{activity:1},arms:[{angle:-.55,bend:.78,depthY:0},{angle:.52,bend:.88,depthY:0}],
     width:1,forward:.075,chest:.02,head:0,physicalLegIndices:true,pelvisPivotY:h*.556};
    for(let i=0;i<2;i++)Upper59.paint(stage,rig,im,{motion,bearing:{rear:false},flip:1});
    const original=raw.getImageData(0,0,w,cut+1).data,
     before=sub.getImageData(0,0,w,cut+1).data,
     after=restored.getContext('2d').getImageData(0,0,w,cut+1).data,
     mask=rig.mask.getContext('2d').getImageData(0,0,w,cut+1).data;
    let filled=0,left=0,right=0,leak=0,center=0,face=0,byArm=0;
    for(let y=0;y<=cut;y++)for(let x=0;x<w;x++){
     const i=(y*w+x)*4,fresh=after[i+3]>235&&before[i+3]<35;
     if(fresh){filled++;if(x<w*.5)left++;else right++;if(!mask[i+3])leak++;}
     if(x>w*.45&&x<w*.61)for(let k=0;k<4;k++)if(after[i+k]!==original[i+k])center++;
     if(y<h*.19)for(let k=0;k<4;k++)if(after[i+k]!==original[i+k])face++;
     if(fresh&&y>h*.25&&y<h*flank)byArm++;
    }
    return {filled,left,right,byArm,leak,center,face,cached};
   },{key,top,flank,url});
   assert.ok(result.cached,`${key}: repainted stationary mask instead of caching`);
   assert.ok(result.filled>100&&result.left>45&&result.right>30&&result.byArm>20,JSON.stringify({key,...result}));
   assert.equal(result.leak+result.center+result.face,0,JSON.stringify({key,...result}));
   console.log(key,result);
  }
  console.log('PASS real Canvas: hidden flanks filled from both original garment sides; head/central layers unchanged; reconstructed cores cached.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exit(1);});
