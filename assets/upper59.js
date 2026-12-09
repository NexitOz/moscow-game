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
 const maskCache=new WeakMap(),clamp=(n,l,h)=>Math.max(l,Math.min(h,n));
 const mix=(a,b,t)=>a+(b-a)*t;
 const ease=t=>t*t*(3-2*t);
 const make=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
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
   const p=[[edge,(sy-.008)*h],[(sx+q*aw*.95)*w,(sy-.011)*h],
    [(mix(sx,ex,.52)+q*aw)*w,(mix(sy,ey,.52))*h],
    [(ex+q*aw)*w,ey*h],[(wx+q*aw*.92)*w,wy*h],
    [(wx+q*aw*.80)*w,(by-.022)*h],[(wx+q*aw*.37)*w,by*h],[edge,by*h]];
   // Leave the actual shoulder seam in the front chest image. The moved sleeve
   // still has a small hidden overlap below it when the arm swings forward.
   const mov=make(w,Math.ceil(by*h+1)),c=mov.getContext('2d');
   mov.dataset.arm59=key;
   cut(c,p);c.clip();c.drawImage(image,0,0);
   context.save();cut(context,p);context.fillStyle='#fff';context.fill();context.restore();
   return {img:mov,s:hS,e:hE,w:hW,lo:Math.min(...p.map(v=>v[1])),hi:by*h,
    bx0:Math.max(0,arm===0?0:Math.floor(Math.min(...p.filter(v=>v[0]<w).map(v=>v[0])))-4),
    bx1:Math.min(w,arm===1?w:Math.ceil(Math.max(...p.map(v=>v[0])))+4)};
  });
  const m={key,w,h,top:upperTop,arms,mask,cores:new WeakMap()};maskCache.set(image,m);return m;
 }
 function core(rig,source){
  const saved=rig.cores.get(source);if(saved)return saved;
  const c=make(rig.w,rig.top+1),ctx=c.getContext('2d'),hasImage=source instanceof HTMLImageElement;
  const r=hasImage?source.naturalHeight:source.height;
  const hi=Math.min(r,rig.top+1);
  ctx.drawImage(source,0,0,rig.w,hi,0,0,rig.w,hi);
  ctx.globalCompositeOperation='destination-out';ctx.drawImage(rig.mask,0,0);
  c.dataset.outfit59=rig.key;rig.cores.set(source,c);return c;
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
   const k=(flip<0)!==bearing.rear?1-i:i,f=motion.arms[k],offset=motion.mass?.shoulders[k];
   // Quiet down the farther shoulder and preserve the original hanging
   // sleeve when it passes behind a coat or a plate carrier.
   const scale=(i===0)!==bearing.rear?1:.76,bend=-f.bend*(i===0?.85:1)*scale;
   return bind(a,f.angle*scale,bend,f.depthY*rig.h,(offset?.x??0)*rig.h*scale,(offset?.y??0)*rig.h*scale);
  });
 }
 function clothBody(c,whole,w,h,top,headY,hem){
  const cut=Math.min(top,Math.round(h*.553));
  if(!hem||top-cut<4||Math.abs(hem.x)+Math.abs(hem.y)<.0008){
   c.drawImage(whole,0,headY,w,whole.height-headY,0,headY,w,whole.height-headY);
   return;
  }
  c.drawImage(whole,0,headY,w,cut-headY+.5,0,headY,w,cut-headY+.5);
  const end=whole.height,span=end-cut,k=6;
  for(let i=0;i<k;i++){
   const a=cut+span*i/k,b=cut+span*(i+1)/k,dy=b-a;
   const f=t=>t*t*(3-2*t);
   const p=f(i/k)*h,q=f((i+1)/k)*h;
   c.save();
   c.transform(1,0,(q-p)*hem.x/dy,1+(q-p)*hem.y/dy,p*hem.x,a+p*hem.y);
   const lo=Math.max(cut,a-.55),hi=Math.min(end,b+.55);
   c.drawImage(whole,0,lo,w,hi-lo,0,lo-a,w,hi-lo);
   c.restore();
  }
 }
 function paint(c,rig,upper,{motion,bearing,flip,paintGear}){
  const {w,h,top,arms}=rig;
  const whole=core(rig,upper);
  const rear=bearing.rear;
  if(motion.weight.activity<.005&&(motion.mass?.activity??0)<.005&&Math.abs(motion.hem63?.x??0)+Math.abs(motion.hem63?.y??0)<.0008){
   // At rest preserve the normal 0.58 composition, not a reconstruction.
   c.drawImage(upper,0,0,w,top+1,0,0,w,top+1);
   // Arms below the waist cut were removed from the leg atlas, put them
   // back from the source at exactly the standing coordinates.
   for(const a of arms)if(a&&a.img.height>top+1)c.drawImage(a.img,0,top,w,a.img.height-top,0,top,w,a.img.height-top);
   paintGear?.(null);return;
  }
  const massPitch=(motion.mass?.pitch??0)*Math.min(1,h*.56/top);
  const chest=motion.chest*flip+motion.forward+massPitch,center=w*.50;
  c.save();c.translate(center,top);c.rotate(chest);
  c.scale(motion.width,1-(motion.mass?.depth??0));c.translate(-center,-top);
  const tuned=joints(rig,motion,bearing,flip);
  const far=rear?0:1,near=1-far;
  if(arms[far])paintArm(c,arms[far],tuned[far]);
  const headY=Math.round(h*.162),headX=w*.55,headRoll=motion.head*flip+(motion.mass?.head??0);
  clothBody(c,whole,w,h,top,headY,motion.hem63);
  c.save();c.translate(headX,headY);c.rotate(headRoll);c.translate(-headX,-headY);
  c.drawImage(whole,0,0,w,headY+1,0,0,w,headY+1);
  c.restore();
  if(arms[near])paintArm(c,arms[near],tuned[near]);
  const grip=tuned[1]??tuned[0],handRig={dx:(grip?.delta[0]||0)/h,dy:(grip?.delta[1]||0)/h,
   angle:(grip?.angle||0)*.62,headAngle:headRoll};
  paintGear?.(handRig);
  c.restore();
 }
 return Object.freeze({prepare,paint,bind,joints});
})();
