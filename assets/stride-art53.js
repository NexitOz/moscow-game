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
 const sheets=new WeakMap(),animatedSheets=new WeakMap();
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
   if(upper){ctx.globalCompositeOperation='destination-out';ctx.drawImage(upper.mask,0,-top);}
   return {image:leg,cuff:clamp(Math.round(h*cuff)-top,2,h-top-1),x:x*w,sole:sole*h-top};
  });
  const result={key,top,w,h,legs,upper};cache.set(image,result);return result;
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
 // Warp textured cross-sections around the knee instead of shearing the
 // whole trouser leg. Neighbouring strips share their exact mesh vertices.
 function triangle(c,img,uv,xy){
  const [a,b,d]=uv,[q,r,s]=xy;
  const u=b[0]-a[0],v=b[1]-a[1],w=d[0]-a[0],z=d[1]-a[1],det=u*z-v*w;
  if(Math.abs(det)<.001)return;
  const ux=r[0]-q[0],uy=r[1]-q[1],vx=s[0]-q[0],vy=s[1]-q[1];
  const a1=(ux*z-vx*v)/det,b1=(uy*z-vy*v)/det,c1=(vx*u-ux*w)/det,d1=(vy*u-uy*w)/det;
  const area=(r[0]-q[0])*(s[1]-q[1])-(r[1]-q[1])*(s[0]-q[0]);
  if(area<=.001)return;
  const cx=(q[0]+r[0]+s[0])/3,cy=(q[1]+r[1]+s[1])/3;
  const edge=(p)=>[p[0]+(p[0]-cx)*.004,p[1]+(p[1]-cy)*.004];
  c.save();
  c.beginPath();c.moveTo(...edge(q));c.lineTo(...edge(r));c.lineTo(...edge(s));c.closePath();c.clip();
  c.transform(a1,b1,c1,d1,q[0]-a1*a[0]-c1*a[1],q[1]-b1*a[0]-d1*a[1]);
  // Clip once more at the source cuff so the rigid boot is never repainted.
  c.drawImage(img,0,0,img.width,Math.ceil(Math.max(a[1],b[1],d[1])),
   0,0,img.width,Math.ceil(Math.max(a[1],b[1],d[1])));
  c.restore();
 }
 function skin(c,leg,ik,hipX,ankleX,hem,topShift=0,hemShift=0){
  const width=leg.image.width,span=leg.cuff,center=t=>mix(hipX,ankleX,t);
  const move=t=>{
   const [x,y]=ik.shift(t);
   return [x+hemShift*(1-t),y+topShift];
  };
  const sections=[0,.18,.36,ik.hinge,.70,.85,1];
  const row=(t)=>{
   const [x,y]=move(t),s=center(t),cy=t*span;
   const lo=Math.max(0,t-.11),hi=Math.min(1,t+.11),p=move(lo),q=move(hi);
   const roll=clamp(Math.atan2(q[0]-p[0],Math.max(1,(hi-lo)*span+q[1]-p[1])),
    hem?-.17:-.31,hem?.17:.31)*Math.sin(Math.PI*t);
   const sn=Math.sin(roll),cs=Math.cos(roll);
   return [[s+x-s*cs,cy+y+s*sn],[s+x+(width-s)*cs,cy+y-(width-s)*sn]];
  };
  for(let i=1;i<sections.length;i++){
   const a=sections[i-1],b=sections[i],s0=[0,a*span],s1=[width,a*span],s2=[width,b*span],s3=[0,b*span];
   const [x0,x1]=row(a),[x3,x2]=row(b);
   triangle(c,leg.image,[s0,s1,s2],[x0,x1,x2]);triangle(c,leg.image,[s0,s2,s3],[x0,x2,x3]);
  }
 }
 // The boot sole stays attached to its ground anchor. Yaw changes the view
 // of the intact boot; the cuff above it is blended into the original fabric.
 function toe(c,leg,p,forward,body,flip,lean){
  const a=Math.max(0,leg.cuff-.50),height=leg.image.height-a;
  c.save();
  c.translate(leg.x+p.dx,leg.sole+p.dy);
  const weight=.89+.11*Math.abs(forward.u);
  const pitch=clamp((forward.v-body.v*.14)*.29-.10,-.31,.24);
  c.rotate((p.f.roll||0)*flip*(.28+.72*Math.abs(forward.u))-lean*flip);
  c.transform(weight,flip*pitch,0,1,0,0);
  c.drawImage(leg.image,0,a,leg.image.width,height,-leg.x,a-leg.sole,leg.image.width,height);
  c.restore();
 }
 function project({key,x,y,h,image,dir=1,pose,gear,ground,widthScale=1,heading=null}){
  // Never borrow another actor's lower body for new content. Until a new
  // sprite has landmarks, its own full sheet remains the safe fallback.
  if(!Object.hasOwn(rigs,key)||!image?.naturalWidth||!pose||!heading&&pose.active<.003&&pose.crouch===0)return false;
  const sheet=prepare(image,key,!!heading),rig=rigs[key],unit=h/sheet.h,body=heading?Facing57.view(heading.a,heading.side):null,ux=unit*widthScale*(body?.width||1),w=sheet.w*ux;
  const flip=body?.direction??(dir<0?-1:1);
  const cadence=body?Math.sin(pose.phase*Math.PI)*pose.active:0;
  const lean=body?(body.u*pose.lean*.76+cadence*.020):flip*pose.lean*.68;
  const pivot=h*.43,cos=Math.cos(lean),sin=Math.sin(lean);
  const liftBody=body?pose.active*(body.v*pose.run*1.1+cadence*.42):0;
  const load=pose.sway||0,push=pose.push||0,weight=pose.weight||[0,0],follow=body&&pose.active?pose.active*.18:0;
  const lateralX=body?-body.v*load+body.u*push+clamp(weight[0]*follow,-h*.042,h*.042):0;
  const lateralY=body?(body.u*load+body.v*push)*Facing57.depth+clamp(weight[1]*follow,-h*.028,h*.028):0;
  const px=x-sin*pivot+lateralX,py=y+pose.dip+pose.crouch+pivot*(cos-1)-liftBody+lateralY;
  const midpoint=sheet.legs.reduce((s,leg)=>s+(sheet.top+leg.sole)*unit-h,0)*.5;
  const local57=(leg,a)=>Facing57.local((leg.x-sheet.w*.5)*unit*widthScale,(sheet.top+leg.sole)*unit-h-midpoint,1,a);
  // Project the stance first, then assign visible near/far texture panels.
  // We do not draw a trouser leg diagonally across the pelvis just because
  // its source pixels were originally in front instead of behind.
  const sourceOrder=[0,1].sort((a,b)=>flip*(sheet.legs[a].x-sheet.legs[b].x));
  const stanceOrder=body?[0,1].sort((a,b)=>local57(sheet.legs[a],body.a)[0]-local57(sheet.legs[b],body.a)[0]):[0,1];
  const feet=sheet.legs.map((leg,i)=>{
   // Limb artwork swaps depth when we cross the camera axis; the contacts
   // do not. Keep the anatomical left/right identities independent of mirroring.
   const anatomy=body?stanceOrder[sourceOrder.indexOf(i)]:i,original=sheet.legs[anatomy];
   const f=pose.feet[anatomy],bx=(leg.x-sheet.w*.5)*ux*flip,by=(sheet.top+leg.sole)*unit-h;
   const sourceX=(original.x-sheet.w*.5)*unit*widthScale,sourceY=(sheet.top+original.sole)*unit-h-midpoint;
   const sole=body?Facing57.local(sourceX,sourceY,1,body.a).map((u,i)=>i?u+midpoint:u):[bx,by];
   const groundAngle=body?Facing57.angle(f.axis||pose.dir):0;
   const bearing=body?Facing57.view(groundAngle,flip):null;
   const pad=body?Facing57.local(sourceX,sourceY,1,groundAngle).map((u,i)=>i?u+midpoint:u):sole;
   // A footprint is on the map, including its lateral stance offset. It
   // must not follow the torso's temporary angle, animation envelope or x/y.
   const anchor=Footwork58.support(f.ground,pad,ground);
   const tx=(body?anchor[0]:mix(x+sole[0],anchor[0],pose.active))-px;
   let ty=(body?anchor[1]:mix(y+sole[1],anchor[1],pose.active))-py;
   const lift=f.lift*(rig.hem?.70:.86)*pose.active;
   ty-=lift;
   const dx=(tx*cos+ty*sin)*flip/ux-(leg.x-sheet.w*.5);
   const dy=(-tx*sin+ty*cos-by)/unit;
   const reach=rig.hem?.102:.134;
   const ox=body?dx:clamp(dx,-sheet.h*reach,sheet.h*reach);
   const oy=body?dy:clamp(dy,-leg.cuff*(rig.hem?.37:.43),leg.cuff*.34);
   const fx=bx+ox*ux*flip,fy=by+oy*unit;
   return {dx:ox,dy:oy,f,bearing,anchor,anatomy,gx:px+fx*cos-fy*sin,gy:py+fx*sin+fy*cos};
  });
  return {sheet,rig,unit,ux,w,body,flip,lean,px,py,feet};
 }
 function draw(c,args){
  const state=project(args);if(!state)return false;
  const {key,x,y,h,image,pose,gear}=args,{sheet,rig,unit,ux,w,body,flip,lean,px,py,feet}=state;
  Visuals.soft(c,x,y+1,w*.52,4.7,'#17171062');
  for(const a of feet)if(a.f.planted)Visuals.soft(c,a.gx+1,a.gy+1,h*.069,2.4,'#12140fd0');
  c.save();c.translate(px,py);c.rotate(lean);c.scale(ux*flip,unit);
  c.translate(-sheet.w*.5,-sheet.h);
  c.imageSmoothingEnabled=true;c.imageSmoothingQuality='medium';
  c.save();c.translate(0,sheet.top);
  // Paint hidden/far fabric before the foreground leg, using the source
  // depth order even when the swing foot passes in front on screen.
  const layers=body?[0,1].sort((a,b)=>feet[a].gy-feet[b].gy):[1,0];
  for(const i of layers){
   const leg=sheet.legs[i],p=feet[i],drive=(p.bearing?.u??pose.dir[0])*flip;
   const limb=Number.isFinite(pose.speed)?Mass61.amplitude(pose.speed):1;
   const fold=Math.sin(p.f.swing*Math.PI)*drive*pose.active*sheet.h*limb*(rig.hem?.011:.020);
   const depth=body?Math.sin(p.f.swing*Math.PI)*p.bearing.v*pose.active*sheet.h*.011:0;
   const hipX=leg.x+(sheet.w*.5-leg.x)*.30,ankleX=leg.x-sheet.h*.018;
   if(body){
    // If a raised knee disappears into a long coat, move the hidden seam
    // under the hem. The visible fabric must never be vertically inverted.
    const inset=Math.min(0,p.dy+leg.cuff*.57);
    const hemShift=rig.hem?clamp(p.dx*.35,-sheet.h*.040,sheet.h*.040):0;
    const ik=Footwork58.joint(hipX,ankleX,leg.cuff,p.dx,p.dy-inset,
     {u:p.bearing.u*flip},pose.run,!!rig.hem,sheet.h,limb);
    skin(c,leg,ik,hipX,ankleX,!!rig.hem,inset,hemShift);
    toe(c,leg,p,p.bearing,body,flip,lean);
   }else{
    const pos=t=>[p.dx*t+fold*4*t*(1-t),p.dy*t+depth*4*t*(1-t)];
    const band=7;
    for(let j=0;j<band;j++){
     const t=j/band,u=(j+1)/band;
     patch(c,leg.image,t*leg.cuff,u*leg.cuff,...pos(t),...pos(u));
    }
    patch(c,leg.image,leg.cuff,leg.image.height,p.dx,p.dy,p.dx,p.dy);
   }
  }
  c.restore();
  // Draw the whole jacket, hands, torso and head from the very same sheet.
  const upper=body?.rear?(sheet.rear??=RearArt57.create(image,sheet.top,key)):image;
  if(body&&sheet.upper){
   const speed=pose.speed??(pose.active*(Locomotion53.speeds.walk+
     (Locomotion53.speeds.run-Locomotion53.speeds.walk)*pose.run));
   const motion=Motion59.pose({speed,phase:pose.phase,active:pose.active,
    crouch:pose.crouch>0,hand:gear?.held===false?null:gear?.hand,bearing:body,calm:pose.calm,
    strideAmplitude:Mass61.amplitude(speed)});
   motion.mass=Mass61.upper({mass:pose.mass,phase:pose.phase,speed,bearing:body,flip,hand:gear?.hand,calm:pose.calm});
   const paintGear=gear?motionHand59=>GearLook49.draw(c,{x:sheet.w*.5,y:sheet.h,h:sheet.h,w:sheet.w,
    key,dir:1,bearing57:body,motionHand59,...gear}):null;
   Upper59.paint(c,sheet.upper,upper,{motion,bearing:body,flip,paintGear});
  }else c.drawImage(upper,0,0,sheet.w,sheet.top+1,0,0,sheet.w,sheet.top+1);
  c.restore();
  if(gear&&!(body&&sheet.upper))GearLook49.draw(c,{x:px,y:py,h,w,key,dir:flip,pose:{angle:lean},bearing57:body,...gear});
  return true;
 }
 const keys=Object.freeze(Object.keys(rigs));
 return Object.freeze({draw,project,keys});
})();
