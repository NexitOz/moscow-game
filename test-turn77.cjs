'use strict';
const fs=require('node:fs'),path=require('node:path');
const assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');
const {serve,host}=require('./test-v17.cjs');
const root=process.env.ASSET_ROOT||'assets';
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox']});
 try{
  const viewport={width:916,height:416},p=await b.newPage({...devices['Pixel 7'],deviceScaleFactor:1,viewport});
  const bad=[];p.on('pageerror',err=>bad.push(err.message));
  await serve(p,()=>root);
  await p.goto(host+'/index.html',{waitUntil:'domcontentloaded',timeout:85000});
  await p.waitForFunction(()=>['bodylean','bodymiddle','bodyheavy','coated','bodycoat','wanderer'].every(k=>actors[k]?.naturalWidth)&&Upper59.turnCoat('bodycoat',{v:0}));
  const result=await p.evaluate(async()=>{
   await Promise.all(['front','side','rear'].map(sc=>{const im=new Image();im.src='art/bodymiddle66'+sc+'.webp';return im.decode();}));
   const oldCases=[['bodylean',null],['bodymiddle',null],['bodyheavy',null],
    ['coated','coat'],['bodycoat','coat'],['bodyheavy','plate49'],['bodymiddle','raiderjacket'],['bodymiddle','vest']];
   const cv=Object.assign(document.createElement('canvas'),{width:274,height:286});
   const c=cv.getContext('2d',{willReadFrequently:true});
   const x=137,y=245,h=192,n=96;
   let reports=[],poses=0,touch=0;
   const prepare=(key,body,a,mode=null)=>{
    let pose=Facing57.idle(x,y,a),rail;
    if(mode){
     rail=Locomotion53.path([0,0],[[446,0]],j=>[j*Math.cos(a),j*Math.sin(a)*Locomotion53.plane],mode);
     const r=Locomotion53.stance(rail,152,mode,false,Number(mode==='run'));
     pose={...r,speed:mode==='run'?177:102,feet:r.feet.map(f=>({...f,ground:[f.ground[0]-r.root[0]+x,f.ground[1]-r.root[1]+y]}))};
    }
    const trousers=key==='bodycoat'?'bodymiddle':'wanderer';
    return {key,image:actors[key],x,y,h,pose,heading:{a,wanted:mode?a+.8:a},widthScale:1,preview68:true,
     gear:{body,hand:null},trouserArt:body==='coat'?{key:trousers,image:actors[trousers]}:null};
   };
   const summarize=(arr)=>({min:Math.min(...arr),max:Math.max(...arr),adjacent:Math.max(...arr.map((v,i)=>Math.abs(v-arr[(i+1)%arr.length])))});
   const outline=(py)=>{
    const im=c.getImageData(0,0,cv.width,cv.height).data;
    return [.105,.255,.355,.49].map(yf=>{
     const cy=Math.round(py-h+h*yf),w=[];
     for(let j=cy-3;j<=cy+3;j++){
      let lo=cv.width,hi=0;
      for(let i=35;i<cv.width-35;i++)if(im[(j*cv.width+i)*4+3]>188){lo=Math.min(lo,i);hi=Math.max(hi,i);}
      if(hi>lo)w.push(hi-lo+1);
     }
     return w.sort((a,b)=>a-b)[Math.floor(w.length/2)]||0;
    });
   };
   const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
   for(const [key,body] of oldCases){
    const inputs=Array.from({length:n},(_,i)=>prepare(key,body,-Math.PI+2*Math.PI*i/n));
    const a=inputs.map(o=>{
     const row=[];
     for(const old of [true,false]){
      const args={...o,previewOld77:old};
      c.clearRect(0,0,cv.width,cv.height);
      if(!StrideArt53.draw(c,args))throw Error('Missing hero renderer');
      row.push(outline(StrideArt53.project({...args,measured:true,footfall69:true}).py));
     }
     return row;
    });
    const dimensions=[0,1,2,3].map(plane=>[0,1].map(j=>summarize(a.map(f=>f[j][plane]))));
    reports.push({key,body,head:dimensions[0],shoulder:dimensions[1],torso:dimensions[2],belt:dimensions[3]});
    for(const mode of ['walk','run'])for(let i=0;i<48;i++){
     const a=-Math.PI+2*Math.PI*i/48,o=prepare(key,body,a,mode);
     const old=StrideArt53.project({...o,previewOld77:true,measured:true,footfall69:true}).physical;
     const current=StrideArt53.project({...o,measured:true,footfall69:true}).physical;
     if(!same(old,current))throw Error('World-space anatomy/contact altered: '+key+' '+mode+' '+a);
     poses++;touch+=current.feet.filter(f=>f.plant&&Math.abs(f.roll.contact[2])<1e-8).length;
     c.clearRect(0,0,cv.width,cv.height);StrideArt53.draw(c,o);
    }
   }
   return {reports,poses,touch};
  });
  assert.deepEqual(bad,[]);
  const medium=result.reports.find(r=>r.key==='bodymiddle'&&!r.body);
  const old=medium.shoulder[0],nu=medium.shoulder[1],head=medium.head[1];
  assert.ok(old.adjacent>=5&&nu.adjacent<=3&&nu.min/nu.max>.71,JSON.stringify(medium));
  assert.ok(head.min/head.max>.82&&head.adjacent<=3);
  assert.ok(result.poses>=760&&result.touch>=295);
  const stock=result.reports.filter(d=>d.body===null);
  assert.ok(stock[0].shoulder[1].max<medium.shoulder[1].max&&stock[2].shoulder[1].min>medium.shoulder[1].max);
  if(process.env.STATS)fs.writeFileSync(process.env.STATS,JSON.stringify(result,null,2));
  console.log(JSON.stringify(result,null,2));
  console.log('PASS stable player contour, distinct physiques, unchanged knees and planted contacts across walk/run angles');
 }finally{await b.close();}
})().catch(err=>{console.error(err);process.exit(1);});
