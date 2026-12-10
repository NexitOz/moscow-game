'use strict';
// 0.56: one actor sheet for rest, walking and running. Rigs describe
// landmarks only: every thread, seam and sole is taken from the equipped art.
const StrideArt53=(()=>{
 // Fractional image coordinates, local X before mirroring. near and far hold
 // [boot cuff Y, sole X, sole Y]. Boundaries follow the gap between the legs.
 // A long coat stays whole all the way down to its central opening.
 const rigs=Object.freeze({
  wanderer:     {top:.556,gap:[[.556,.535],[.690,.540],[.805,.512],[.910,.513]],near:[.858,.322,.996],far:[.802,.735,.931]},
  bodylean:     {top:.562,gap:[[.562,.545],[.665,.538],[.777,.488],[.905,.493]],near:[.835,.306,.994],far:[.756,.735,.887]},
  bodymiddle:   {top:.561,gap:[[.561,.546],[.668,.536],[.785,.493],[.906,.484]],near:[.834,.318,.995],far:[.756,.737,.887]},
  bodymiddle66rear:{top:.561,gap:[[.561,.438],[.632,.46],[.710,.466],[.785,.44],[.860,.394],[.936,.382]],near:[.829,.600,.944],far:[.785,.223,.901],nearRight:true},
  bodymiddle66side:{top:.561,gap:[[.561,.588],[.691,.560],[.777,.522],[.840,.595],[.907,.748],[.955,.765]],near:[.834,.498,.948],far:[.756,.656,.835]},
  bodymiddle66front:{top:.561,gap:[[.561,.50],[.675,.503],[.802,.501],[.941,.500]],near:[.824,.365,.981],far:[.823,.614,.983]},
  bodyheavy:    {top:.571,gap:[[.571,.544],[.695,.537],[.792,.493],[.914,.480]],near:[.838,.301,.993],far:[.764,.728,.889]},
  coated:       {top:.780,gap:[[.780,.542],[.835,.528],[.910,.530]],near:[.856,.319,.996],far:[.816,.739,.933],hem:true},
  bodycoat:     {top:.796,gap:[[.796,.515],[.847,.509],[.908,.520]],near:[.860,.298,.995],far:[.814,.717,.889],hem:true},
  denis:        {top:.603,gap:[[.603,.547],[.698,.541],[.812,.477],[.907,.477]],near:[.851,.322,.993],far:[.797,.754,.902]},
  levidle:      {top:.579,gap:[[.579,.526],[.700,.509],[.798,.475],[.905,.492]],near:[.883,.352,.995],far:[.809,.748,.913]},
  roadraider:   {top:.665,gap:[[.665,.532],[.725,.503],[.839,.471],[.934,.456]],near:[.861,.305,.981],far:[.814,.727,.913],hem:true},
  stationmerc:  {top:.580,gap:[[.580,.550],[.690,.546],[.808,.519],[.911,.548]],near:[.801,.286,.996],far:[.765,.769,.950]},
  eastcopper43: {top:.651,gap:[[.651,.561],[.754,.553],[.865,.550],[.944,.565]],near:[.826,.715,.996],far:[.813,.304,.975],nearRight:true,hem:true},
  medrival31:   {top:.728,gap:[[.728,.548],[.788,.537],[.850,.493],[.929,.481]],near:[.856,.285,.990],far:[.803,.724,.902],hem:true}
 });
 const clamp=(n,l,h)=>Math.max(l,Math.min(h,n));
 const mix=(a,b,t)=>a+(b-a)*t;
 const sheets=new WeakMap(),animatedSheets=new WeakMap(),hems63=new WeakMap();
 const portrait66={};
 for(const name of ['rear','side','front']){
  const key='bodymiddle66'+name;
  const image=new Image();image.src='art/'+key+'.webp';portrait66[name]={key,image};
 }
 function angleArt66(key,body){
  if(key!=='bodymiddle')return null;
  const name=body.v<-.39?'rear':body.v>.895?'front':Math.abs(body.v)<.39?'side':null;
  if(!name)return null;
  const v=portrait66[name];
  return v.image.complete&&v.image.naturalWidth===130&&v.image.naturalHeight===340?v:null;
 }
 function splitAt(rig,y){
  const g=rig.gap;if(y<=g[0][0])return g[0][1];
  for(let i=1;i<g.length;i++)if(y<=g[i][0]){
   const [a,u]=g[i-1],[b,v]=g[i];return mix(u,v,(y-a)/(b-a));
  }
  return g.at(-1)[1];
 }
 function prepare(image,key,articulated){
  const cache=articulated?animatedSheets:sheets,existing=cache.get(image);
  if(existing?.key===key)return existing;
  const rig=rigs[key],w=image.naturalWidth,h=image.naturalHeight,top=Math.round(h*rig.top);
  const upper=articulated?Upper59.prepare(image,key,top):null;
  const legs=[rig.near,rig.far].map(([cuff,x,sole],i)=>{
   const leg=document.createElement('canvas');leg.width=w;leg.height=h-top;leg.dataset.legAtlas62=key;
   const ctx=leg.getContext('2d',{alpha:true});
   const left=rig.nearRight?i===1:i===0,edge=left?0:w;
   const rows=[[top/h,splitAt(rig,top/h)],...rig.gap.filter(([y])=>y>top/h),[1,splitAt(rig,1)]];
   // Both halves use exactly the same partition. The thin folded fabric
   // along it is an overlap, not a second set of pants showing underneath.
   const overlap=Math.max(1,w*.012)*(left?1:-1);
   ctx.beginPath();ctx.moveTo(edge,0);
   for(const [y,u] of rows)ctx.lineTo(u*w+overlap,y*h-top);
   ctx.lineTo(edge,h-top);ctx.closePath();ctx.clip();ctx.drawImage(image,0,-top);
   if(upper){ctx.globalCompositeOperation='destination-out';ctx.drawImage(upper.mask,0,-top);}
   return {image:leg,cuff:clamp(Math.round(h*cuff)-top,2,h-top-1),x:x*w,sole:sole*h-top};
  });
  const result={key,top,w,h,legs,upper,art:image};cache.set(image,result);return result;
 }
 // Piecewise linear deformation in the original sprite's local axes. Width is
 // never warped; shoe/sole is drawn as a single unscaled patch.
 // Two bands share an edge. Less than a source pixel of coverage prevents
 // subpixel gaps between bands, even during a camera pan.
 function patch(c,image,a,b,x0,y0,x1,y1){
  const height=b-a;
  if(height<.01)return;
  c.save();
  c.transform(1,0,(x1-x0)/height,1+(y1-y0)/height,x0,a+y0);
  const start=Math.max(0,a-.55),end=Math.min(image.height,b+.55);
  c.drawImage(image,0,start,image.width,end-start,0,start-a,image.width,end-start);
  c.restore();
 }
 function project({key,x,y,h,image,dir=1,pose,gear,ground,widthScale=1,heading=null,trouserArt=null,measured=false,footfall69=false,debugActor=false,preview68=false,previewOld77=false}){
  // Never borrow another actor's lower body for new content. Until a new
  // sprite has landmarks, its own full sheet remains the safe fallback.
  if(!Object.hasOwn(rigs,key)||!image?.naturalWidth||!pose||!heading&&pose.active<.003&&pose.crouch===0)return false;
  const sheet=prepare(image,key,!!heading),rig=rigs[key],unit=h/sheet.h,body=heading?Facing57.view(heading.a,heading.side):null,ux=unit*widthScale*(body?.width||1),w=sheet.w*ux;
  if(body&&rig.hem&&trouserArt?.image?.naturalWidth&&Object.hasOwn(rigs,trouserArt.key)){
   sheet.trouserLegs??=prepare(trouserArt.image,trouserArt.key,true).legs;
  }
  const flip=body?.direction??(dir<0?-1:1);
  if(body){
   const physical=LegRig62.solve({x,y,h,pose,heading,ground,measured,footfall69});
   if(!physical)return false;
   const steady=!!(debugActor||preview68)&&measured&&!previewOld77&&BodyTurn77.chosen(key);
   const projection=steady?unit*widthScale*BodyTurn77.width(key,body.v):ux;
   const feet=physical.feet.map(f=>({f:pose.feet[f.i],anatomy:f.i,
     anchor:f.visible.planar,gx:f.visible.sole[0],gy:f.visible.sole[1]}));
   return {sheet,rig,unit,ux,w:steady?sheet.w*projection:w,body,flip,lean:0,px:physical.pelvis[0],
    py:physical.pelvis[1]+h*.444,feet,physical,steady,widthScale};
  }

  const lean=flip*pose.lean*.68,pivot=h*.43,cos=Math.cos(lean),sin=Math.sin(lean);
  const px=x-sin*pivot,py=y+pose.dip+pose.crouch+pivot*(cos-1);
  const feet=sheet.legs.map((leg,i)=>{
   const f=pose.feet[i],bx=(leg.x-sheet.w*.5)*ux*flip,by=(sheet.top+leg.sole)*unit-h;
   const anchor=Footwork58.support(f.ground,[bx,by],ground);
   const tx=mix(x+bx,anchor[0],pose.active)-px;
   const ty=mix(y+by,anchor[1],pose.active)-py-f.lift*(rig.hem?.70:.86)*pose.active;
   const reach=rig.hem?.102:.134;
   const dx=clamp((tx*cos+ty*sin)*flip/ux-(leg.x-sheet.w*.5),-sheet.h*reach,sheet.h*reach);
   const dy=clamp((-tx*sin+ty*cos-by)/unit,-leg.cuff*(rig.hem?.37:.43),leg.cuff*.34);
   const fx=bx+dx*ux*flip,fy=by+dy*unit;
   return {dx,dy,f,anchor,anatomy:i,gx:px+fx*cos-fy*sin,gy:py+fx*sin+fy*cos};
  });
  return {sheet,rig,unit,ux,w,body,flip,lean,px,py,feet};
 }
 // The blend lives on a small character canvas. Both pictures are
 // grounded by the same world pose. Register the shoulder and collar
 // outlines before mixing the two illustrations.
 const portraitMetrics68={
  base:{width:1,anchor:65},front:{width:1.16,anchor:64.5},
  side:{width:1.08,anchor:70},rear:{width:1.01,anchor:64},back:{width:1.02,anchor:65}
 };
 let surfaces68=null;
 function scratch68(w,h){
  if(!surfaces68)surfaces68=[0,1,2].map(()=>document.createElement('canvas').getContext('2d',{willReadFrequently:true}));
  for(const ctx of surfaces68)if(ctx.canvas.width!==w||ctx.canvas.height!==h){ctx.canvas.width=w;ctx.canvas.height=h;}
  return surfaces68;
 }
 // Row contour registration: align two lit surfaces to the same outline
 // before mixing. Simple alpha overlays produce translucent duplicate
 // arms at the exact moment the player complained the hero lost shape.
 function morph68(dst,images,w,h,t,seam77=false){
  const [a,b]=images.map(ctx=>ctx.getImageData(0,0,w,h).data);
  const out=dst.createImageData(w,h),p=out.data,nearest=.45;
  for(let y=0;y<h;y++){
   const k=y*w*4;
   let al=0,ar=w-1,bl=0,br=w-1;
   while(al<w&&a[k+al*4+3]<38)al++;
   while(ar>=al&&a[k+ar*4+3]<38)ar--;
   while(bl<w&&b[k+bl*4+3]<38)bl++;
   while(br>=bl&&b[k+br*4+3]<38)br--;
   if(ar<al&&br<bl)continue;
   if(ar<al||br<bl){
    const src=ar<al?b:a,l=ar<al?bl:al,r=ar<al?br:ar,weight=ar<al?t:1-t;
    for(let x=l;x<=r;x++){
     const i=k+x*4;
     p[i]=src[i];p[i+1]=src[i+1];p[i+2]=src[i+2];p[i+3]=src[i+3]*weight;
    }
    continue;
   }
   const lo=mix(al,bl,t),hi=mix(ar,br,t),denom=Math.max(1,hi-lo);
   for(let x=Math.floor(lo);x<=Math.ceil(hi);x++){
    const u=clamp((x-lo)/denom,0,1),ax=mix(al,ar,u),bx=mix(bl,br,u),i=k+x*4;
    const ai=k+Math.floor(ax)*4,bi=k+Math.floor(bx)*4,af=ax-Math.floor(ax),bf=bx-Math.floor(bx);
    const an=ai+(ax<ar?4:0),bn=bi+(bx<br?4:0);
    const aa=mix(a[ai+3],a[an+3],af),ba=mix(b[bi+3],b[bn+3],bf);
    // A short seam exchange on mirrored stock avoids a second face
     // at the midpoint. The outline itself stays on the continuous blend.
     const seam=seam77?
      (y<seam77.neck?Number(t>=.50):clamp(.5+(u-(1.14-1.28*t))/.18,0,1)):t;
     const aw=(1-seam)*aa,bw=seam*ba,alpha=aw+bw;
    if(alpha<1)continue;
    const bound=clamp(Math.min(x-lo+1,hi-x+1),0,1);
    // Clothing remains solid in the occupied contour. Only the exact
    // antialiased edge may be soft; no shadow of a second silhouette.
    p[i+3]=bound*mix(alpha,Math.max(aa,ba),nearest*4*t*(1-t));
    for(let j=0;j<3;j++)p[i+j]=(aw*mix(a[ai+j],a[an+j],af)+bw*mix(b[bi+j],b[bn+j],bf))/alpha;
   }
  }
  dst.putImageData(out,0,0);
 }
 function draw(c,args){
  const measured=!!(args.debugActor||args.preview68)&&!args.previewOld68&&!args.previewLegacy&&!args.previewWaist66;
  const footfall69=measured&&!args.previewOld69,joined70=footfall69&&!args.previewOld70,volume71=joined70&&!args.previewOld71;
  const state=project({...args,measured,footfall69});if(!state)return false;
  const {key,x,y,h,image,pose,gear}=args,{body,physical,w}=state;
  const newGait=!!physical&&!args.previewLegacy&&!!(args.debugActor||args.preview66||args.preview68);
  const oldProfile=newGait?angleArt66(key,body):null;
  const portraitReady=measured&&body&&key==='bodymiddle'&&Object.values(portrait66).every(p=>p.image.naturalWidth===130);
  const activeYaw=state.steady&&Math.abs(Facing57.wrap((args.heading?.wanted??body.a)-body.a))>.035;
  const views=portraitReady?Gait66.portraits(body.a):activeYaw?BodyTurn77.bridge(key,body):null;
  Visuals.soft(c,x,y+1,w*.52,4.7,'#17171062');
  if(physical)for(const f of physical.feet)if(f.plant){
   const q=f.roll?LegRig62.project(f.roll.contact):f.visible.planar;
   // Contact shadow hugs the tread, not an oval permanently centered
   // under the moving ankle. A flat sole has a slightly broader patch.
   const flat=!f.roll||f.roll.kind==='flat';
   Visuals.soft(c,q[0]+.65,q[1]+.65,h*(flat?.063:.043),flat?2.45:1.75,'#12140fd0');
  }
  // Compute cloth lag once for the frame. The old/new comparison uses
  // the actual lag, and two view paintings cannot advance it twice.
  let hem=args.previewCloth;
  if(!hem&&newGait&&state.rig.hem&&args.actorToken&&Number.isFinite(args.stamp)){
   const prior=hems63.get(args.actorToken);
   hem=Stride63.cloth(prior&&args.stamp-prior.now<360?prior:null,
    {now:args.stamp,lead:physical.lead,speed:physical.speed,run:physical.events.power,bearing:body,calm:pose.calm});
   hems63.set(args.actorToken,hem);
  }
  let applied;
  if(views){
   // Feet, knees and trousers are painted once from the same material
   // atlas. Camera art can never move the visible sole or change pants.
   const back=portraitReady?prepare(portrait66.rear.image,portrait66.rear.key,true):null;
   const stock=prepare(image,key,true);
   LegPaint62.draw(c,state.rig,stock,physical,body,body.direction,true,w,back,joined70,volume71,state.steady);
   if(views.length===2){
    const scale=1.48,originX=x-h*.75-8,originY=y-h*1.125-5,
     sw=Math.ceil((h*1.5+16)*scale),sh=Math.ceil((h*.94+15)*scale);
    const [painted,...pieces]=scratch68(sw,sh);
    views.forEach((v,i)=>{
     const one=pieces[i];
     one.setTransform(1,0,0,1,0,0);one.clearRect(0,0,sw,sh);
     one.setTransform(scale,0,0,scale,-originX*scale,-originY*scale);
     const z=layer(one,args,state,newGait,hem,portrait66[v.name==='back'?'rear':v.name]??null,v,true);
     if(v.weight>=.5)applied=z;
    });
    morph68(painted,pieces,sw,sh,views[1].weight,state.steady&&!portraitReady?{neck:(state.py-h*.817-originY)*scale}:false);
    c.drawImage(painted.canvas,originX,originY,sw/scale,sh/scale);
   }else{
    const v=views[0];applied=layer(c,args,state,newGait,hem,portrait66[v.name==='back'?'rear':v.name]??null,v,true);
   }
  }else applied=layer(c,args,state,newGait,hem,oldProfile,null,false,joined70,volume71);
  if(physical&&applied?.motion&&args.debugActor&&globalThis.gaitProbe63){
   const proof=globalThis.gaitProbe63,m=applied.motion;
   proof.seq++;proof.last={rig:physical,bend:m.arms.map(a=>a.bend),arms:m.arms.map(a=>a.angle),
    coat:m.hem63??null,lean:m.forward,view66:applied.key,views68:views,coat73:applied.coat73};
   if(proof.drawNeutral){
    const sample={...args,debugActor:false,actorToken:null,previewCloth:m.hem63,preview66:newGait,preview68:measured};
    proof.drawNeutral(ctx=>draw(ctx,sample),x,y,h,sample);
   }
  }
  if(physical)LegPaint62.debug(c,physical,args.debugActor);
  return true;
 }
 function layer(c,args,state,newGait,hem,profile,portrait,upperOnly=false,joined70=false,volume71=false){
  const {key,x,y,h,image,pose,gear}=args,{rig,unit,ux,w,lean,px,py,feet,physical}=state;
  let {sheet,body,flip}=state,motion=null;
  if(profile){
   sheet=prepare(profile.image,profile.key,true);
   body={...body,rear:profile===portrait66.rear,straight66:profile===portrait66.front};
   if(body.straight66)flip=1;
  }
  if(portrait){
   flip=portrait.flip;
   body={...body,rear:portrait.name==='stock'?body.rear:portrait.name==='rear'||portrait.name==='back',continuous68:true,visualFlip:flip};
  }
  if(state.steady)body={...body,continuous68:true,visualFlip:flip};
  if(physical&&!upperOnly){
   LegPaint62.draw(c,rig,sheet,physical,body,flip,newGait,args.previewWaist66?null:w,null,joined70,volume71,state.steady);
  }
  const coatView=body&&newGait&&(args.debugActor||args.preview68)&&!args.previewOld73?Upper59.turnCoat(key,body):null;
  const fit=state.steady?BodyTurn77.fit(key,portrait?.name??'base',body,flip,coatView?.index):null;
  const attitude=portraitMetrics68[portrait?.name],center=fit?.x??attitude?.anchor??sheet.w*.5;
  c.save();c.translate(px,py);c.rotate(lean);
  c.scale(flip*(fit?unit*state.widthScale*fit.scale:ux*(attitude?.width??1)),unit);
  c.translate(-center,-sheet.h);
  c.imageSmoothingEnabled=true;c.imageSmoothingQuality='medium';
  if(!physical){
  c.save();c.translate(0,sheet.top);
  // Paint hidden/far fabric before the foreground leg, using the source
  // depth order even when the swing foot passes in front on screen.
  for(const i of [1,0]){
   const leg=sheet.legs[i],p=feet[i],drive=pose.dir[0]*flip;
   const fold=Math.sin(p.f.swing*Math.PI)*drive*pose.active*sheet.h*(rig.hem?.011:.020);
   const point=t=>[p.dx*t+fold*4*t*(1-t),p.dy*t];
   for(let j=0;j<7;j++){
    const t=j/7,u=(j+1)/7;
    patch(c,leg.image,t*leg.cuff,u*leg.cuff,...point(t),...point(u));
   }
   patch(c,leg.image,leg.cuff,leg.image.height,p.dx,p.dy,p.dx,p.dy);
  }
  c.restore();
  }
  // Draw the whole jacket, hands, torso and head from the very same sheet.
  const coatTurn=coatView;
  const upper=profile?.image??((portrait&&portrait.name!=='stock')||coatTurn?image:newGait?RearArt57.turned(image,sheet.top,key,Gait66.turnTexture(body.v)):
   body?.rear?(sheet.rear??=RearArt57.create(image,sheet.top,key)):image);
  if(body&&sheet.upper){
   const speed=pose.speed??(pose.active*(Locomotion53.speeds.walk+
     (Locomotion53.speeds.run-Locomotion53.speeds.walk)*pose.run));
   motion=Motion59.pose({speed,phase:pose.phase,active:pose.active,
    crouch:pose.crouch>0,hand:gear?.held===false?null:gear?.hand,bearing:body,calm:pose.calm,
    strideAmplitude:Mass61.amplitude(speed)});
   const frozen=args.debugActor&&globalThis.moscowRig62?.freezeUpper;
   if(!frozen)motion.mass=Mass61.upper({mass:pose.mass,phase:pose.phase,speed,bearing:body,flip,hand:gear?.hand,calm:pose.calm});
   if(physical){
    motion.physicalLegIndices=true;
    // Invert the source-to-world Y transform used by project()/draw().
    // A garment's texture cut is not an anatomical joint.
    motion.pelvisPivotY=sheet.h+(physical.pelvis[1]-py)/unit;
    if(fit)motion.pelvisPivotX=center;
   }
   if(physical&&!frozen){
    if(newGait)Gait66.upper(motion,physical,pose,body,args.heading,gear?.hand);
    else Stride63.upper(motion,physical,pose,body,flip,gear?.hand);
    if(hem)motion.hem63=hem;
    else if(rig.hem&&args.actorToken&&Number.isFinite(args.stamp)){
     const prior=hems63.get(args.actorToken);
     const cloth=Stride63.cloth(prior&&args.stamp-prior.now<360?prior:null,
      {now:args.stamp,lead:physical.lead,speed,run:physical.events.power,bearing:body,calm:pose.calm});
     hems63.set(args.actorToken,cloth);motion.hem63=cloth;
    }
   }
   const paintGear=gear?motionHand59=>GearLook49.draw(c,{x:fit?.x??sheet.w*.5,y:sheet.h,h:sheet.h,w:sheet.w,
    key,dir:1,bearing57:body,motionHand59,armorScale77:fit?BodyTurn77.width(key,body.v)/fit.scale:1,...gear}):null;
   Upper59.paint(c,sheet.upper,upper,{motion,bearing:body,flip,paintGear,tailored67:newGait&&!args.previewWaist66,coatTurn,fit77:fit});
  }else c.drawImage(upper,0,0,sheet.w,sheet.top+1,0,0,sheet.w,sheet.top+1);
  c.restore();
  if(gear&&!(body&&sheet.upper))GearLook49.draw(c,{x:px,y:py,h,w,key,dir:flip,pose:{angle:lean},bearing57:body,...gear});
  return {motion,key:profile?.key??key,coat73:coatTurn?.index};
 }
 // Registered characters stay distinct from their alternate camera art.
 const keys=Object.freeze(Object.keys(rigs).filter(k=>!/^bodymiddle66(?:front|rear|side)$/.test(k)));
 return Object.freeze({draw,project,keys});
})();
