'use strict';
// Separate the two sleeves and original hands from the body sprite. The
// shoulders and elbows bend those same pixels; no replacement costume art.
const Upper59=(()=>{
 // (shoulder x/y, elbow x/y, wrist x/y, bottom y, inner offset in sprite width).
 // X and Y are measured against the authored image, not the tile/camera.
 const specs={
  wanderer:     [[.226,.218,.153,.407,.196,.537,.627,.107],[.801,.237,.880,.362,.921,.460,.539,.064]],
  bodylean:     [[.235,.220,.140,.412,.180,.538,.618,.099],[.826,.252,.908,.360,.931,.440,.505,.057]],
  bodymiddle:   [[.249,.216,.147,.410,.204,.523,.602,.107],[.818,.235,.898,.357,.939,.427,.497,.063]],
  bodymiddle66rear:[[.147,.235,.107,.368,.115,.441,.498,.084],[.727,.226,.804,.377,.854,.482,.552,.082]],
  bodymiddle66side:[[.348,.235,.295,.382,.326,.494,.582,.119],null],
  bodymiddle66front:[[.245,.224,.205,.356,.204,.488,.582,.074],[.746,.225,.777,.359,.795,.489,.582,.073]],
  bodyheavy:    [[.245,.205,.135,.408,.206,.554,.645,.112],[.822,.240,.900,.375,.936,.464,.525,.067]],
  coated:       [[.237,.230,.137,.415,.187,.546,.637,.115],[.847,.254,.907,.372,.928,.464,.548,.067]],
  bodycoat:     [[.253,.206,.151,.426,.201,.553,.637,.104],[.837,.238,.891,.381,.929,.470,.537,.067]],
  denis:        [[.217,.224,.139,.429,.173,.539,.603,.095],[.833,.254,.897,.360,.934,.465,.545,.063]],
  levidle:      [[.255,.232,.235,.422,.312,.563,.618,.077],[.828,.254,.899,.388,.929,.483,.557,.050]],
  roadraider:   [[.214,.254,.165,.438,.181,.546,.633,.090],[.840,.271,.923,.403,.944,.470,.554,.052]],
  stationmerc:  [[.221,.221,.145,.423,.127,.548,.653,.103],[.822,.257,.906,.384,.908,.483,.577,.060]],
  eastcopper43: [[.189,.229,.106,.423,.094,.515,.577,.095],[.823,.248,.917,.415,.889,.537,.599,.066]],
  medrival31:   [[.197,.248,.130,.452,.171,.577,.656,.102],null]
 };
 // Original garment flank contours hidden by posed sleeves: cap, shoulder
 // root, armpit, waist and hem. Each is a fraction of its own sprite width.
 // In particular, a long coat widens below the waist; it is not a vest.
 const flanks={
  wanderer:     [[.138,.192,.250,.241,.247],[.879,.858,.823,.859,.842]],
  bodylean:     [[.141,.200,.252,.230,.224],[.889,.868,.821,.865,.838]],
  bodymiddle:   [[.149,.206,.263,.240,.233],[.885,.854,.817,.860,.825]],
  bodymiddle66rear:[[.093,.138,.222,.187,.178],[.841,.792,.766,.794,.798]],
  bodymiddle66side:[[.267,.312,.405,.395,.393],null],
  bodymiddle66front:[[.233,.269,.306,.30,.297],[.767,.735,.697,.703,.701]],
  bodyheavy:    [[.148,.206,.268,.230,.224],[.892,.865,.830,.868,.833]],
  coated:       [[.132,.172,.226,.198,.097],[.901,.866,.823,.840,.869]],
  bodycoat:     [[.146,.190,.239,.214,.064],[.899,.864,.826,.843,.885]],
  denis:        [[.135,.181,.227,.211,.207],[.904,.865,.832,.859,.857]],
  levidle:      [[.156,.223,.275,.277,.243],[.892,.866,.829,.865,.862]],
  roadraider:   [[.119,.165,.234,.207,.169],[.893,.872,.830,.864,.868]],
  stationmerc:  [[.136,.180,.235,.215,.194],[.880,.850,.811,.835,.847]],
  eastcopper43: [[.111,.165,.217,.179,.146],[.899,.866,.833,.862,.890]],
  medrival31:   [[.111,.164,.225,.209,.166],null]
 };
 // The near hand overlaps the painted skirt on these source coats. A cut
 // extending to the canvas edge would move a rectangular chunk of skirt;
 // a narrow straight cut would instead leave the thumb baked into the coat.
 const foldedCuffs={
  coated:[[.273,.502],[.289,.537],[.285,.567],[.292,.594],[.273,.614],[.250,.624],
   [.222,.611],[.154,.593],[.115,.562],[.083,.543],[.049,.522],[.014,.496],[-.008,.455]],
  bodycoat:[[.312,.498],[.321,.537],[.356,.552],[.372,.574],[.363,.592],[.343,.617],
   [.323,.627],[.261,.620],[.204,.601],[.175,.576],[.136,.547],[.086,.517],[.025,.485]]
 };
 const maskCache=new WeakMap(),clamp=(n,l,h)=>Math.max(l,Math.min(h,n));
 const mix=(a,b,t)=>a+(b-a)*t;
 const ease=t=>t*t*(3-2*t);
 const make=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
 // A single, pre-registered coat/head surface per yaw. The sleeves,
 // shoulder motion and hem lag remain animated, not baked in the sheet.
 const coat73={};
 for(const [key,w,top] of [['coated',128,265],['bodycoat',162,271]]){
  const image=new Image();
  const frames=37,columns=7,h=top+1,pad=2;
  coat73[key]={image,frames,columns,w,h,pad};
  image.onload=()=>{if(typeof requestPaint==='function')requestPaint();};
  image.src='art/turn73-'+key+'.webp';
 }
 function turnCoat(key,bearing){
  const a=coat73[key];if(!a)return null;
  const cellW=a.w+a.pad*2,cellH=a.h+a.pad*2;
  if(a.image.naturalWidth!==cellW*a.columns||
   a.image.naturalHeight!==cellH*Math.ceil(a.frames/a.columns))return null;
  const angle=Math.acos(clamp(bearing.v,-1,1)),index=Math.round(angle/Math.PI*(a.frames-1));
  return {image:a.image,x:index%a.columns*cellW+a.pad,y:Math.floor(index/a.columns)*cellH+a.pad,h:a.h,index};
 }
 function cut(c,points){
  c.beginPath();c.moveTo(...points[0]);for(const p of points.slice(1))c.lineTo(...p);c.closePath();
 }
 function prepare(image,key,upperTop){
  if(!Object.hasOwn(specs,key))return null;
  const cached=maskCache.get(image);if(cached?.key===key)return cached;
  const w=image.naturalWidth,h=image.naturalHeight,mask=make(w,h),context=mask.getContext('2d');
  const arms=specs[key].map((row,arm)=>{
   if(!row)return null;
   const q=arm===0?1:-1,edge=arm===0?-1:w+1;
   const [sx,sy,ex,ey,wx,wy,by,aw]=row;
   const hS=[sx*w,sy*h],hE=[ex*w,ey*h],hW=[wx*w,(wy+.022)*h];
   const cuff=arm===0&&foldedCuffs[key];
   const p=[[edge,(sy-.008)*h],[(sx+q*aw*.95)*w,(sy-.011)*h],
    [(mix(sx,ex,.52)+q*aw)*w,(mix(sy,ey,.52))*h],
    [(ex+q*aw)*w,ey*h],...(cuff?cuff.map(([x,y])=>[x*w,y*h]):[[(wx+q*aw*.92)*w,wy*h],
    [(wx+q*aw*.80)*w,(by-.022)*h],[(wx+q*aw*.37)*w,by*h],[edge,by*h]])];
   // Leave the actual shoulder seam in the front chest image. The moved sleeve
   // still has a small hidden overlap below it when the arm swings forward.
   const mov=make(w,Math.ceil(by*h+1)),c=mov.getContext('2d');
   mov.dataset.arm59=key.replace(/66(?:front|rear|side)$/,'');
   cut(c,p);c.clip();c.drawImage(image,0,0);
   context.save();cut(context,p);context.fillStyle='#fff';context.fill();
   if(cuff){
    // Remove the premultiplied edge of the baked hand from the body as
    // well, without adding that fringe to the independently moving sleeve.
    context.save();
    context.beginPath();context.rect(0,(wy-.014)*h,w,h);context.clip();
    context.strokeStyle='#fff';context.lineWidth=Math.max(2,w*.027);context.lineJoin='round';
    cut(context,p);context.stroke();context.restore();
   }
   context.restore();
   return {img:mov,s:hS,e:hE,w:hW,lo:Math.min(...p.map(v=>v[1])),hi:by*h,flank:flanks[key][arm],
    bx0:Math.max(0,arm===0?0:Math.floor(Math.min(...p.filter(v=>v[0]<w).map(v=>v[0])))-4),
    bx1:Math.min(w,arm===1?w:Math.ceil(Math.max(...p.map(v=>v[0])))+4)};
  });
  const m={key,w,h,top:upperTop,arms,mask,cores:new WeakMap(),tailoredCores:new WeakMap()};maskCache.set(image,m);return m;
 }
 function rebuildFlanks(ctx,rig,w,h){
  if(!flanks[rig.key])return;
  const core=ctx.getImageData(0,0,w,h),dst=core.data,src=new Uint8ClampedArray(dst);
  const cutMask=rig.mask.getContext('2d').getImageData(0,0,w,h).data;
  for(const [i,arm] of rig.arms.entries()){
   if(!arm?.flank)continue;
   const side=i===0?1:-1;
   const end=arm.hi+(i===0&&foldedCuffs[rig.key]?2:0);
   const ys=[arm.lo,arm.s[1]+rig.h*.047,arm.s[1]+rig.h*.135,Math.min(end-3,arm.s[1]+rig.h*.259),end];
   for(let y=Math.max(0,Math.floor(arm.lo));y<Math.min(h,Math.ceil(end));y++){
    const py=y+.5;
    let b=1;
    while(b<4&&py>ys[b])b++;
    const f=clamp((py-ys[b-1])/(ys[b]-ys[b-1]),0,1);
    const edge=mix(arm.flank[b-1],arm.flank[b],ease(f))*w;
    // Sample the intact side of the same garment; mirror a small strip of
    // nearby cloth, with darkening towards the hidden roll at the edge.
    // The alpha and bounds come from the restored torso, never the old arm.
    const begin=clamp(Math.round(edge)-side,0,w-1);
    let seam=begin,found=false;
    const valid=x=>x>=0&&x<w&&(x-w*.5)*side<0;
    const idx=x=>(y*w+x)*4;
    for(let x=begin;valid(x);x+=side)if(cutMask[idx(x)+3]>2){seam=x+side;found=true;}
    if(!found)continue;
    while(valid(seam)&&src[idx(seam)+3]<241)seam+=side;
    if(!valid(seam))continue;
    if(i===0&&foldedCuffs[rig.key]&&py>arm.s[1]+rig.h*.053){
     for(let x=0;x<begin;x++)dst[idx(x)+3]=0;
     dst[idx(begin)+3]*=clamp(begin+1-edge,0,1);
    }
    for(let x=begin;x!==seam+side;x+=side){
     if(x<0||x>=w)continue;
     const pos=idx(x),mask=cutMask[pos+3];
     if(!mask)continue;
     const alpha=clamp(side*(x+.5-edge)+.5,0,1)*255;
     if(alpha<=dst[pos+3])continue;
     const width=Math.max(1,Math.abs(seam-edge)),distance=Math.abs(seam-x);
     const fade=ease(clamp(distance/width,0,1)),shade=1-.18*fade;
     let sample=seam+side*Math.min(Math.round(w*.075),Math.round(distance*.55));
     if(!valid(sample)||src[idx(sample)+3]<241)sample=seam;
     const q=idx(sample),keep=src[pos+3]/alpha;
     for(let ch=0;ch<3;ch++)dst[pos+ch]=src[pos+ch]*keep+src[q+ch]*shade*(1-keep);
     dst[pos+3]=alpha;
    }
   }
  }
  ctx.putImageData(core,0,0);
 }
 // Keep the rear hem and bag on the torso, but not the static patch
 // of trousers below them. The real moving seat owns that material.
 const belt67={
  bodymiddle66rear:[[0,158],[13,158],[23,162],[37,166],[56,169],[68,168],
   [76,173],[86,178],[95,176],[102,171],[109,164],[130,160]]
 };
 function core(rig,source,tailored=false){
  const seam=tailored?belt67[rig.key]:null,cache=seam?rig.tailoredCores:rig.cores;
  const saved=cache.get(source);if(saved)return saved;
  const c=make(rig.w,rig.top+1),ctx=c.getContext('2d'),hasImage=source instanceof HTMLImageElement;
  const r=hasImage?source.naturalHeight:source.height;
  const hi=Math.min(r,rig.top+1);
  ctx.drawImage(source,0,0,rig.w,hi,0,0,rig.w,hi);
  ctx.globalCompositeOperation='destination-out';ctx.drawImage(rig.mask,0,0);
  rebuildFlanks(ctx,rig,rig.w,c.height);
  if(seam){
   ctx.globalCompositeOperation='destination-in';
   cut(ctx,[[0,0],[rig.w,0],...seam.slice().reverse()]);
   ctx.fillStyle='#fff';ctx.fill();
  }
  c.dataset.outfit59=(rig.key??'').replace(/66(?:front|rear|side)$/,'');cache.set(source,c);return c;
 }
 const rot=(x,y,a)=>{
  const cs=Math.cos(a),sn=Math.sin(a);return [x*cs-y*sn,x*sn+y*cs];
 };
 function bind(arm,angle,bend,rise=0,shift=0,depth=0){
  const [sx,sy]=arm.s,[ex,ey]=arm.e,[wx,wy]=arm.w;
  const [rx,ry]=rot(ex-sx,ey-sy,angle),jx=sx+rx,jy=sy+ry+rise*.42;
  function transform(x,y){
   const blend=ease(clamp((y-ey+8)/16,0,1)),a=angle+bend*blend;
   const [p,q]=rot(x-ex,y-ey,a);
   const up=clamp((y-sy)/Math.max(1,ey-sy),0,1);
   return [jx+p+shift,jy+q+depth-rise*.42*(1-up)+rise*.58*clamp((y-ey)/Math.max(1,wy-ey),0,1)];
  }
  const wrist=transform(wx,wy);
  return {transform,wrist,delta:[wrist[0]-wx,wrist[1]-wy],angle:angle+bend};
 }
 function triangle(c,img,ss,dd){
  const [a,b,e]=ss,[p,q,r]=dd,uu=b[0]-a[0],uv=b[1]-a[1],vu=e[0]-a[0],vv=e[1]-a[1],det=uu*vv-uv*vu;
  const tx=q[0]-p[0],ty=q[1]-p[1],ux=r[0]-p[0],uy=r[1]-p[1];
  if(det<.001||tx*uy-ty*ux<.001)return;
  const a1=(tx*vv-ux*uv)/det,b1=(ty*vv-uy*uv)/det,c1=(ux*uu-tx*vu)/det,d1=(uy*uu-ty*vu)/det;
  const cx=(p[0]+q[0]+r[0])/3,cy=(p[1]+q[1]+r[1])/3;
  const ov=b=>[b[0]+(b[0]-cx)*.009,b[1]+(b[1]-cy)*.009];
  c.save();cut(c,dd.map(ov));c.clip();
  c.transform(a1,b1,c1,d1,p[0]-a1*a[0]-c1*a[1],p[1]-b1*a[0]-d1*a[1]);
  c.drawImage(img,0,0);c.restore();
 }
 function paintArm(c,arm,best){
  const {bx0:l,bx1:r}=arm,mid=arm.e[1];
  const rows=[arm.lo,mid-9,mid,mid+9,arm.w[1],arm.hi].sort((a,b)=>a-b);
  for(let i=1;i<rows.length;i++){
   const a=rows[i-1],b=rows[i];
   if(b-a<.25)continue;
   const p=[l,a],q=[r,a],s=[r,b],t=[l,b];
   const x=best.transform(...p),y=best.transform(...q),u=best.transform(...s),v=best.transform(...t);
   triangle(c,arm.img,[p,q,s],[x,y,u]);triangle(c,arm.img,[p,s,t],[x,u,v]);
  }
 }
 function joints(rig,motion,bearing,flip){
  return rig.arms.map((a,i)=>{
   if(!a)return null;
   const legacy=(flip<0)!==bearing.rear?1-i:i;
   // The grounded rig numbers its lateral lanes opposite to the source
   // sleeve order. Bind each visible arm to its own anatomical leg before
   // applying the counter-swing; otherwise the visible near arm and leg
   // move together even though the numerical channels oppose each other.
   const k=motion.physicalLegIndices?1-legacy:legacy;
   const f=motion.arms[k],offset=motion.mass?.shoulders[k];
   // Quiet down the farther shoulder and preserve the original hanging
   // sleeve when it passes behind a coat or a plate carrier.
   const scale=(i===0)!==bearing.rear?1:motion.structured66?.58:.76,bend=-f.bend*(i===0?.85:1)*scale;
   return bind(a,f.angle*scale,bend,f.depthY*rig.h,(offset?.x??0)*rig.h*scale,(offset?.y??0)*rig.h*scale);
  });
 }
 function band(c,whole,w,y,h,to=y){
  if(h<=0)return;
  c.drawImage(whole.image,whole.x,whole.y+y,w,h,0,to,w,h);
 }
 function clothBody(c,whole,w,h,top,headY,hem){
  const cut=Math.min(top,Math.round(h*.553));
  if(!hem||top-cut<4||Math.abs(hem.x)+Math.abs(hem.y)<.0008){
   band(c,whole,w,headY,whole.h-headY);
   return;
  }
  band(c,whole,w,headY,cut-headY+.5);
  const end=whole.h,span=end-cut,k=6;
  for(let i=0;i<k;i++){
   const a=cut+span*i/k,b=cut+span*(i+1)/k,dy=b-a;
   const f=t=>t*t*(3-2*t);
   const p=f(i/k)*h,q=f((i+1)/k)*h;
   c.save();
   c.transform(1,0,(q-p)*hem.x/dy,1+(q-p)*hem.y/dy,p*hem.x,a+p*hem.y);
   const lo=Math.max(cut,a-.55),hi=Math.min(end,b+.55);
   band(c,whole,w,lo,hi-lo,lo-a);
   c.restore();
  }
 }
 function head77(c,whole,w,headY,fit){
  // Ease the separate skull projection back into the existing neckline.
  // Overlaps are subpixel; no cut-out split when leaning over the pelvis.
  const count=11;
  for(let i=0;i<count;i++){
   const a=headY*i/count,b=headY*(i+1)/count,y=(a+b)*.5;
   const f=1-ease(clamp((y/headY-.59)/.44,0,1));
   const scale=mix(1,fit.headScale,f);
   c.save();c.translate(mix(fit.sourceHead,fit.headX,f),0);
   c.scale(scale,1);c.translate(-fit.sourceHead,0);
   const lo=Math.max(0,a-.46),hi=Math.min(headY+1,b+(i+1===count?1:.46));
   band(c,whole,w,lo,hi-lo);c.restore();
  }
 }
 function paint(c,rig,upper,{motion,bearing,flip,paintGear,tailored67=false,coatTurn=null,fit77=null}){
  const {w,h,top,arms}=rig;
  const rear=bearing.rear;
  const cutAtBelt=tailored67&&Object.hasOwn(belt67,rig.key);
  if(!fit77&&!coatTurn&&!cutAtBelt&&motion.weight.activity<.005&&(motion.mass?.activity??0)<.005&&Math.abs(motion.hem63?.x??0)+Math.abs(motion.hem63?.y??0)<.0008){
   // At rest preserve the normal 0.58 composition, not a reconstruction.
   c.drawImage(upper,0,0,w,top+1,0,0,w,top+1);
   // Arms below the waist cut were removed from the leg atlas, put them
   // back from the source at exactly the standing coordinates.
   for(const a of arms)if(a&&a.img.height>top+1)c.drawImage(a.img,0,top,w,a.img.height-top,0,top,w,a.img.height-top);
   paintGear?.(null);return;
  }
  const painted=coatTurn?null:core(rig,upper,cutAtBelt);
  const whole=coatTurn??{image:painted,x:0,y:0,h:painted.height};
  const massPitch=(motion.mass?.pitch??0)*Math.min(1,h*.56/top);
  const chest=motion.chest*flip+motion.forward+massPitch,center=motion.pelvisPivotX??w*.50;
  // `top` is a texture cut, which lies near the knee on a long coat.
  // A physical pose supplies the actual pelvis pivot in source space.
  const pivotY=motion.pelvisPivotY??top;
  c.save();c.translate(center,pivotY);c.rotate(chest);
  c.scale(motion.width,1-(motion.mass?.depth??0));c.translate(-center,-pivotY);
  const tuned=joints(rig,motion,bearing,flip);
  const far=rear?0:1,near=1-far;
  if(arms[far])paintArm(c,arms[far],tuned[far]);
  const headY=Math.round(h*.162),headX=fit77?.headX??w*.55,headRoll=motion.head*flip+(motion.mass?.head??0);
  clothBody(c,whole,w,h,top,headY,motion.hem63);
  c.save();c.translate(headX,headY);c.rotate(headRoll);c.translate(-headX,-headY);
  if(fit77)head77(c,whole,w,headY,fit77);else band(c,whole,w,0,headY+1);
  c.restore();
  if(arms[near])paintArm(c,arms[near],tuned[near]);
  const grip=tuned[1]??tuned[0],handRig={dx:(grip?.delta[0]||0)/h,dy:(grip?.delta[1]||0)/h,
   angle:(grip?.angle||0)*.62,headAngle:headRoll,headX:fit77?fit77.headX:null};
  paintGear?.(handRig);
  c.restore();
 }
 return Object.freeze({prepare,paint,bind,joints,turnCoat});
})();
