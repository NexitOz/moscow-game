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
 const sheets=new WeakMap();
 function splitAt(rig,y){
  const g=rig.gap;if(y<=g[0][0])return g[0][1];
  for(let i=1;i<g.length;i++)if(y<=g[i][0]){
   const [a,u]=g[i-1],[b,v]=g[i];return mix(u,v,(y-a)/(b-a));
  }
  return g.at(-1)[1];
 }
 function prepare(image,key){
  const existing=sheets.get(image);
  if(existing?.key===key)return existing;
  const rig=rigs[key],w=image.naturalWidth,h=image.naturalHeight,top=Math.round(h*rig.top);
  const legs=[rig.near,rig.far].map(([cuff,x,sole],i)=>{
   const leg=document.createElement('canvas');leg.width=w;leg.height=h-top;
   const ctx=leg.getContext('2d',{alpha:true});
   const left=rig.nearRight?i===1:i===0,edge=left?0:w;
   const rows=[[top/h,splitAt(rig,top/h)],...rig.gap.filter(([y])=>y>top/h),[1,splitAt(rig,1)]];
   // Both halves use exactly the same partition. The thin folded fabric
   // along it is an overlap, not a second set of pants showing underneath.
   const overlap=Math.max(1,w*.012)*(left?1:-1);
   ctx.beginPath();ctx.moveTo(edge,0);
   for(const [y,u] of rows)ctx.lineTo(u*w+overlap,y*h-top);
   ctx.lineTo(edge,h-top);ctx.closePath();ctx.clip();ctx.drawImage(image,0,-top);
   return {image:leg,cuff:clamp(Math.round(h*cuff)-top,2,h-top-1),x:x*w,sole:sole*h-top};
  });
  const result={key,top,w,h,legs};sheets.set(image,result);return result;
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
 function draw(c,{key,x,y,h,image,dir=1,pose,gear,ground,widthScale=1}){
  // Never borrow another actor's lower body for new content. Until a new
  // sprite has landmarks, its own full sheet remains the safe fallback.
  if(!Object.hasOwn(rigs,key)||!image?.naturalWidth||!pose||pose.active<.003&&pose.crouch===0)return false;
  const sheet=prepare(image,key),rig=rigs[key],unit=h/sheet.h,ux=unit*widthScale,w=sheet.w*ux;
  const flip=dir<0?-1:1,lean=flip*pose.lean*.68,pivot=h*.43,cos=Math.cos(lean),sin=Math.sin(lean);
  const px=x-sin*pivot,py=y+pose.dip+pose.crouch+pivot*(cos-1);
  const feet=sheet.legs.map((leg,i)=>{
   const f=pose.feet[i],bx=(leg.x-sheet.w*.5)*ux*flip,by=(sheet.top+leg.sole)*unit-h;
   const gx=f.ground[0]+bx,gy=f.ground[1]+by;
   // At start and stop both feet converge exactly to the standing sprite's
   // contact points. Otherwise the stance rail anchors them to the map.
   const anchor=ground&&!ground(gx,gy)?[x+bx,y+by]:[gx,gy];
   let tx=mix(x+bx,anchor[0],pose.active)-px,ty=mix(y+by,anchor[1],pose.active)-py;
   const lift=f.lift*(rig.hem?.70:.86)*pose.active;
   ty-=lift;
   const dx=(tx*cos+ty*sin)*flip/ux-(leg.x-sheet.w*.5);
   const dy=(-tx*sin+ty*cos-by)/unit;
   const reach=rig.hem?.102:.134;
   const ox=clamp(dx,-sheet.h*reach,sheet.h*reach),oy=clamp(dy,-leg.cuff*(rig.hem?.37:.43),leg.cuff*.34);
   const fx=bx+ox*ux*flip,fy=by+oy*unit;
   return {dx:ox,dy:oy,f,gx:px+fx*cos-fy*sin,gy:py+fx*sin+fy*cos};
  });
  Visuals.soft(c,x,y+1,w*.52,4.7,'#17171062');
  for(const a of feet)if(a.f.planted)Visuals.soft(c,a.gx+1,a.gy+1,h*.069,2.4,'#12140fd0');
  c.save();c.translate(px,py);c.rotate(lean);c.scale(ux*flip,unit);
  c.translate(-sheet.w*.5,-sheet.h);
  c.imageSmoothingEnabled=true;c.imageSmoothingQuality='medium';
  c.save();c.translate(0,sheet.top);
  // Paint hidden/far fabric before the foreground leg, using the source
  // depth order even when the swing foot passes in front on screen.
  for(const i of [1,0]){
   const leg=sheet.legs[i],p=feet[i],drive=pose.dir[0]*flip;
   const fold=Math.sin(p.f.swing*Math.PI)*drive*pose.active*sheet.h*(rig.hem?.011:.020);
   const pos=t=>[p.dx*t+fold*4*t*(1-t),p.dy*t];
   const band=7;
   for(let j=0;j<band;j++){
    const t=j/band,u=(j+1)/band;
    patch(c,leg.image,t*leg.cuff,u*leg.cuff,...pos(t),...pos(u));
   }
   patch(c,leg.image,leg.cuff,leg.image.height,p.dx,p.dy,p.dx,p.dy);
  }
  c.restore();
  // Draw the whole jacket, hands, torso and head from the very same sheet.
  c.drawImage(image,0,0,sheet.w,sheet.top+1,0,0,sheet.w,sheet.top+1);
  c.restore();
  if(gear)GearLook49.draw(c,{x:px,y:py,h,w,key,dir:flip,pose:{angle:lean},...gear});
  return true;
 }
 const keys=Object.freeze(Object.keys(rigs));
 return Object.freeze({draw,keys});
})();
