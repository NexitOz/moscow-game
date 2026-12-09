'use strict';
// Rear surfaces use texture taken from the same sprite (hair, hood and sleeve)
// and keep the original silhouette. They do not reuse another character's art.
const RearArt57=(()=>{
 const make=(w,h)=>Object.assign(document.createElement('canvas'),{width:Math.max(1,Math.round(w)),height:Math.max(1,Math.round(h))});
 const clamp=(n,l,h)=>Math.max(l,Math.min(n,h));
 function poly(c,p){
  c.beginPath();c.moveTo(...p[0]);for(const pt of p.slice(1))c.lineTo(...pt);c.closePath();
 }
 function create(source,top,key){
  const w=source.naturalWidth,h=source.naturalHeight,out=make(w,top+1),c=out.getContext('2d',{willReadFrequently:true});
  out.dataset.outfit57=key;
  c.drawImage(source,0,0,w,top+1,0,0,w,top+1);
  const rgba=c.getImageData(0,0,w,top+1).data;
  const span=y=>{
   let a=w,b=0,j=clamp(Math.round(y*h),0,top);
   for(let x=0;x<w;x++)if(rgba[(j*w+x)*4+3]>188){a=Math.min(a,x);b=Math.max(b,x);}
   return a<b?[a,b]:[w*.28,w*.78];
  };
  const hat=['levidle','medrival31','roadraider','stationmerc'].includes(key);
  const headY=hat?.025:.03,neckY=key==='roadraider'?.22:hat?.194:.18;
  const [hairL,hairR]=span(.061),[headL,headR]=span(.112),[shoulderL,shoulderR]=span(.264);
  const neck=(headL+headR)*.5,wide=shoulderR-shoulderL,center=(shoulderL+shoulderR)*.5;
  const tex=make(32,40),t=tex.getContext('2d');
  // Interior strip of the worn sleeve: stitches, scratches and colour of
  // the existing clothing, not the contrasting chest straps/pockets.
  t.drawImage(source,shoulderL+wide*.08,.289*h,wide*.16,.115*h,0,0,32,40);
  c.save();c.globalCompositeOperation='source-atop';
  poly(c,[[shoulderL+wide*.17,.25*h],[neck-wide*.16,.179*h],[neck+wide*.19,.178*h],
   [shoulderR-wide*.12,.249*h],[center+wide*.37,.39*h],[center+wide*.32,top+1],[center-wide*.30,top+1],[center-wide*.38,.41*h]]);
  c.save();c.clip();c.fillStyle=c.createPattern(tex,'repeat');c.fillRect(0,.15*h,w,top);
  const lit=c.createLinearGradient(shoulderL,0,shoulderR,0);
  lit.addColorStop(0,'#1c18199b');lit.addColorStop(.52,'#d4b69c19');lit.addColorStop(1,'#231d24ac');c.fillStyle=lit;c.fillRect(0,.14*h,w,top);
  c.lineCap='round';c.lineJoin='round';
  c.beginPath();c.moveTo(center-wide*.23,.274*h);c.quadraticCurveTo(center,.318*h,center+wide*.25,.263*h);c.strokeStyle='#16131875';c.lineWidth=h*.008;c.stroke();
  c.beginPath();c.moveTo(center+wide*.023,.303*h);c.quadraticCurveTo(center-wide*.012,.47*h,center+wide*.024,top);c.strokeStyle='#17141658';c.lineWidth=h*.006;c.stroke();
  c.restore();
  // The viewed face must disappear on a turn, including the nose outline.
  // Reuse small patches at their physical scale instead of stretching skin
  // from the forehead into the nape.
  c.restore();
  const xHead=(hairL+hairR)*.5,hw=clamp((headR-headL)*.46,w*.125,w*.23);
  const hh=hat?.151:.142,headEnd=hat?.181:.157;
  c.save();
  c.globalCompositeOperation='destination-out';
  poly(c,[[Math.min(headL,hairL)-6,0],[Math.max(headR,hairR)+12,0],[headR+8,.124*h],
   [headR+7,.148*h],[xHead+hw*.84,neckY*h],[xHead-hw*.7,neckY*h],[headL-3,.12*h]]);
  c.fill();
  c.restore();
  const hTex=make(Math.max(8,(hairR-hairL)*.43),h*.042),hc=hTex.getContext('2d');
  const hTexX=hairL+(hairR-hairL)*.27;
  hc.drawImage(source,hTexX,h*.043,hTex.width,hTex.height,0,0,hTex.width,hTex.height);
  const rgb=(rgb)=>'rgb('+[rgb[0],rgb[1],rgb[2]].join(',')+')';
  const texels=hc.getImageData(0,0,hTex.width,hTex.height).data,tones=[];
  for(let i=0;i<texels.length;i+=4)if(texels[i+3]>230)tones.push([...texels.slice(i,i+3)]);
  const lum=v=>v[0]*.24+v[1]*.63+v[2]*.13;
  tones.sort((a,b)=>lum(a)-lum(b));
  const sample=tones[Math.floor(tones.length*(hat?.42:.23))]||[50,39,33];
  const tone=(k,b=0)=>rgb(sample.map(v=>clamp(Math.round(v*k+b),0,255)));
  const skinX=clamp(Math.round(headR-w*.08),1,w-2),skinY=clamp(Math.round(h*.119),1,top);
  const skin=rgba.slice((skinY*w+skinX)*4,(skinY*w+skinX)*4+4);
  // Neck connects the crown to the already equipped collar.
  poly(c,[[xHead-hw*.57,(headEnd-.033)*h],[xHead+hw*.54,(headEnd-.036)*h],
   [xHead+hw*.70,(neckY+.023)*h],[xHead+hw*.16,(neckY+.034)*h],[xHead-hw*.75,(neckY+.018)*h]]);
  c.fillStyle=hat?rgb(sample):rgb(skin);c.fill();
  c.fillStyle='#32201f42';c.fill();
  c.save();c.beginPath();c.moveTo(xHead-hw*.88,.06*h);
  c.bezierCurveTo(xHead-hw*.76,.015*h,xHead+hw*.63,.004*h,xHead+hw*.94,.067*h);
  c.bezierCurveTo(xHead+hw*1.03,.099*h,xHead+hw*.67,hh*h,xHead+hw*.32,headEnd*h);
  c.quadraticCurveTo(xHead-hw*.18,(headEnd+.005)*h,xHead-hw*.54,(headEnd-.014)*h);
  c.quadraticCurveTo(xHead-hw*1.04,.111*h,xHead-hw*.88,.06*h);c.closePath();c.clip();
  const hi=c.createRadialGradient(xHead-hw*.22,.066*h,hw*.18,xHead,.078*h,hw*1.22);
  hi.addColorStop(0,tone(1.05,16));hi.addColorStop(.58,tone(.94,0));hi.addColorStop(1,tone(.48,4));
  c.fillStyle=hi;c.fillRect(0,0,w,h);
  c.save();c.globalAlpha=.16;c.globalCompositeOperation='multiply';
  c.drawImage(hTex,xHead-hw,.02*h,hw*2,hh*h);c.restore();
  if(!hat){
   c.lineWidth=Math.max(.6,h*.0016);c.lineCap='round';
   for(let i=0;i<64;i++){
    const u=((i*43+17)%71)/71,v=((i*19+3)%67)/67;
    const px=xHead+hw*(u*1.9-.94),py=(.020+v*.143)*h;
    c.beginPath();c.moveTo(px,py);c.quadraticCurveTo(px+(u-.45)*hw*.14,py+h*.015,px+(u-.50)*hw*.23,py+h*(.018+(i%5)*.003));
    c.strokeStyle=i%3?'#1a121044':'#b2987d38';c.stroke();
   }
   c.fillStyle=tone(.63,4);
   c.beginPath();c.moveTo(xHead-hw*.38,.143*h);c.quadraticCurveTo(xHead,.154*h,xHead+hw*.38,.143*h);
   c.lineTo(xHead+hw*.22,.167*h);c.lineTo(xHead-hw*.19,.173*h);c.closePath();c.fill();
  }
  if(hat){
   c.beginPath();c.moveTo(xHead-hw,.082*h);c.quadraticCurveTo(xHead,.102*h,xHead+hw,.080*h);
   c.strokeStyle='#110d1680';c.lineWidth=h*.012;c.stroke();
  }
  c.restore();
  return out;
 }
 const rotations=new WeakMap();
 function turned(source,top,key,mix){
  // Match a single shared silhouette instead of swapping the entire
  // sprite's skin at the front/back threshold. Cached direction samples
  // need no per-frame pixel work. No composited second actor or afterimage.
  const bins=10,band=Math.round(clamp(mix,0,1)*bins);
  if(!band)return source;
  const w=source.naturalWidth,h=top+1;
  let state=rotations.get(source);
  if(!state||state.top!==top){
   state={top,back:create(source,top,key),bins:new Map()};
   rotations.set(source,state);
  }
  if(band===bins)return state.back;
  const saved=state.bins.get(band);if(saved)return saved;
  if(!state.front){
   const face=make(w,h),ctx=face.getContext('2d',{willReadFrequently:true});
   ctx.drawImage(source,0,0,w,h,0,0,w,h);
   state.front=ctx.getImageData(0,0,w,h).data;
   state.rear=state.back.getContext('2d').getImageData(0,0,w,h).data;
  }
  const out=make(w,h),c=out.getContext('2d'),img=c.createImageData(w,h),p=band/bins;
  for(let i=0;i<img.data.length;i+=4){
   const a=state.front[i+3]*(1-p),b=state.rear[i+3]*p,t=a+b;
   if(t<1)continue;
   for(let j=0;j<3;j++)img.data[i+j]=(a*state.front[i+j]+b*state.rear[i+j])/t;
   img.data[i+3]=t;
  }
  c.putImageData(img,0,0);out.dataset.outfit57=key;state.bins.set(band,out);return out;
 }
 return Object.freeze({create,turned});
})();
