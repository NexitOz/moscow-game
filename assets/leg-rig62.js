'use strict';
// Coordinates are (ground X, ground depth, height). Only the projector knows
// about isometric compression. The collision root never moves in this solver.
const LegRig62=(()=>{
 const style=typeof Stride63!=='undefined'?Stride63:require('./stride63.js');
 const plane=.56, cap=(v,l=0,h=1)=>Math.max(l,Math.min(h,v)),mix=(a,b,t)=>a+(b-a)*t;
 const ease=t=>t*t*(3-2*t);
 const profiles=Object.freeze({
  stand:{hip:.476},walk:{hip:.476,leg:.045,plant:.16,shift:.23},
  run:{hip:.453,leg:.091,plant:.052,shift:.13},tired:{hip:.463,leg:.032,plant:.22,shift:.24},
  crouch:{hip:.414,leg:.032,plant:.20,shift:.21}
 });
 const p=(a)=>[a[0],a[1]*plane-a[2]], E=(v)=>Math.hypot(...v);
 const sub=(a,b)=>a.map((v,i)=>v-b[i]);const add=(a,b)=>a.map((v,i)=>v+b[i]);
 const mul=(a,k)=>a.map(v=>v*k);const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
 const unit=(a)=>mul(a,1/(E(a)||1));
 const angle=(a)=>Math.atan2(a?.[1]/plane||0,a?.[0]??1);
 const sideVector=a=>[-Math.sin(a),Math.cos(a),0];
 const forward=a=>[Math.cos(a),Math.sin(a),0];
 const floor=(a)=>[a[0],a[1]/plane,0];
 const smoother=t=>t*t*t*(t*(6*t-15)+10);
 function swingArc(t,run,measured=false){
  // The heel folds early in recovery, then the knee opens gradually
  // while the same upcoming floor point stays fixed. Zero join speeds
  // avoid popping the shin either at peak flex or at contact.
  const apex=.40;
  const fast=t<=apex?Math.sin(Math.PI*.5*cap(t/apex))**2:
   Math.cos(Math.PI*.5*cap((t-apex)/(1-apex)))**2;
  return mix(Math.sin(Math.PI*cap(t))**1.63*(measured?.037:.045),fast*(measured?.055:.076),run);
 }
 function reachCeiling(a,b,band){
  const d=Math.max(0,band-Math.abs(a-b));
  return Math.min(a,b)-(band>0?d*d/(4*band):0);
 }
 function contact(ground,a,i,h,contains){
  const side=i===0?-1:1,base=floor(ground),right=sideVector(a);
  for(const k of [1,.75,.45,0]){
   const w=add(base,mul(right,side*h*.074*k));
   if(!contains||contains(...p(w)))return w;
  }
  return base;
 }
 function solveKnee(hip,ankle,a,b,pole){
  const axis=sub(ankle,hip),d=E(axis);
  if(!d||d>a+b+1e-6||d<Math.abs(a-b)-1e-6)return null;
  const u=mul(axis,1/d);
  let pr=sub(pole,mul(u,dot(pole,u)));
  if(E(pr)<1e-4){const fallback=[0,0,1];pr=sub(fallback,mul(u,dot(fallback,u)));if(E(pr)<1e-4)pr=[1,0,0];}
  const midway=(a*a-b*b+d*d)/(2*d),height=Math.sqrt(Math.max(0,a*a-midway*midway));
  return add(hip,add(mul(u,midway),mul(unit(pr),height)));
 }
 // A boot is rigid. Rotating around the end of the tread that is
 // bearing weight keeps that point attached to the floor, independently
 // of the player/camera moving. Negative pitch = heel, positive = toe.
 function boot69(anchor,a,h,bootH,pitch){
  const u=forward(a),heel=-h*.039,tip=h*.066,angle=cap(pitch,-.38,.38);
  const pivot=angle<0?heel:angle>0?tip:0,cs=Math.cos(angle),sn=Math.sin(angle);
  const local=(v,z)=>{
   const d=pivot+(v-pivot)*cs+z*sn;
   return [anchor[0]+u[0]*d,anchor[1]+u[1]*d,anchor[2]+z*cs-(v-pivot)*sn];
  };
  return {pitch:angle,contact:local(pivot,0),heel:local(heel,0),tip:local(tip,0),
   center:local(0,0),ankle:local(0,bootH),length:tip-heel,
   kind:angle<-.025?'heel':angle>.025?'toe':'flat'};
 }
 function pitch69(f,run,active,speed,calm){
  if(calm||!f.floor69)return 0;
  const gain=ease(cap(speed/78))*ease(cap(active));
  const options=f.floor69;
  const profile=(s,r)=>{
   const heel=mix(.235,.083,r),toe=mix(.240,.313,r),p=cap(s.t);
   if(s.lifted){
    return (s.depart?toe*(1-smoother(cap(p/.32))):0)-heel*smoother(cap((p-.70)/.30));
   }
   if(!s.landed)return 0;
   return -heel*(1-smoother(cap(p/mix(.21,.135,r))))+
    (s.release?toe*smoother(cap((p-mix(.68,.57,r))/mix(.32,.43,r))):0);
  };
  const now=profile(options,run)*gain;
  const old=options.previous;
  if(!old||options.lifted)return now;
  return mix(profile(old,cap(old.run||0))*ease(cap(old.gain)),now,cap(options.settle??1));
 }
 function solve({x,y,h,pose,heading,ground,measured=false,footfall69=false}){
  const root=[x,y/plane,0],yaw=heading.a;
  const speed=pose.speed??0, run=cap(pose.run||0)*ease(cap((speed-68)/75));
  const stance=pose.crouch?profiles.crouch:speed>1&&speed<72&&pose.tired?profiles.tired:profiles.walk;
  const front=forward(yaw),events=style.events(pose.step63,speed,run,pose.calm);
  const thigh=h*.214,shin=h*.207,bootH=h*.075,maxReach=(thigh+shin)*.988;
  const active=pose.active||0,basic=pose.calm?.62:1;
  const feet=pose.feet.map((f,i)=>{
   const a=angle(f.axis||pose.dir), planar=contact(f.ground,a,i,h,ground);
   const v=f.planted?0:(f.swing??0);
   const swing=(t,r)=>{
    const old=Math.pow(Math.max(0,Math.sin(Math.PI*t)),mix(1.63,1.08,r))*mix(stance.leg,profiles.run.leg,r);
    if(measured)return h*basic*swingArc(t,r,true);
    return h*basic*mix(old,swingArc(t,r),ease(cap((speed-89)/53)));
   };
   const lift=f.planted?0:Math.max(swing(v,run)+events.lift*h*(measured?.67:1),f.liftSeed?swing(f.liftSeed.swing,cap(f.liftSeed.run))*f.liftSeed.factor:0);
   // For a lifted or planted boot, this is the exact sole pivot the painter uses.
   const sole=add(planar,[0,0,lift]),toe=cap(f.roll||0,-.24,.24)*events.power,heel=forward(a);
   const roll=footfall69?boot69(sole,a,h,bootH,pitch69(f,run,active,speed,pose.calm)):null;
   const ankle=roll?.ankle??add(sole,[-heel[0]*Math.sin(toe)*bootH,-heel[1]*Math.sin(toe)*bootH,Math.cos(toe)*bootH]);
   return {i,a,planar,sole,ankle,roll,plant:f.planted,lift,window:f.window??null};
  });
  const lead=style.lead(feet.map(f=>f.ankle),front,h);
  const right=sideVector(yaw-events.power*lead*.101);
  const a=feet[0],b=feet[1],oldWeight=a.plant&&b.plant?cap(pose.support??.5):a.plant?0:b.plant?1:.5;
  const step=pose.step63;
  // The old neutral (.5) during flight snapped to 0/1 on touchdown.
  // Transfer over the real time between release and contact, reaching
  // the incoming leg by touchdown instead of teleporting the pelvis.
  const handover=events.flight&&!a.plant&&!b.plant&&
   (step?.fromLeg===0||step?.fromLeg===1)&&(step?.toLeg===0||step?.toLeg===1)&&step.fromLeg!==step.toLeg;
  // Where both boots touch, finish transfer within their *actual* overlap.
  // A fixed phase length outlasts the short running overlap and snaps when
  // the trailing boot releases before that arbitrary phase is complete.
  const overlap=a.plant&&b.plant&&step?.overlap>0&&(step.fromLeg===0||step.fromLeg===1);
  const fw=handover?mix(step.fromLeg,step.toLeg,smoother(cap(events.progress))):
   overlap?mix(1-step.fromLeg,step.fromLeg,smoother(cap(step.phase/step.overlap))):oldWeight;
  const supported=a.planar.map((v,i)=>mix(v,b.planar[i],fw));
  const diff=sub(supported,root),lateral=cap(dot(diff,right)*mix(stance.shift,profiles.run.shift,run),-h*.022,h*.022);
  const fore=cap(dot(diff,front)*mix(.12,.07,run),-h*.021,h*.021);
  const center=add(root,add(mul(right,lateral*active),mul(front,fore*active)));
  // A single pelvis serves both legs. Move it inside both reach discs, then
  // lower it as needed. Never pull a contact toward an unreachable hip.
  const orbit=[mul(right,-h*.068),mul(right,h*.068)];
  for(let n=0;n<8;n++)for(const f of feet){
   const o=orbit[f.i],dx=f.ankle[0]-center[0]-o[0],dy=f.ankle[1]-center[1]-o[1],d=Math.hypot(dx,dy);
   const span=maxReach*.94;
   if(d>span){center[0]+=dx*(1-span/d);center[1]+=dy*(1-span/d);}
  }
  const transfer=2*fw-1;
  const split=cap(active*transfer*h*(.009+.003*run),-h*.014,h*.014);
  const hipOff=[-split,split];
  const gait=pose.phase||0,impact=Math.pow(Math.abs(Math.cos(Math.PI*gait)),2);
  const spring=active*h*((pose.calm?0:(1-events.power)*(mix(.010,.018,run)-impact*mix(.018,.034,run)))+events.rise);
  let z=h*mix(stance.hip,profiles.run.hip,run)+spring;
  for(const f of feet){
   const o=orbit[f.i],dx=f.ankle[0]-center[0]-o[0],dy=f.ankle[1]-center[1]-o[1];
   const ceiling=f.ankle[2]+Math.sqrt(Math.max(0,maxReach*maxReach-dx*dx-dy*dy))-hipOff[f.i];
   // A conservative soft minimum stays inside both reach limits while
   // avoiding a hinge at the point where the limiting leg changes.
   z=reachCeiling(z,ceiling,h*.021*events.power*active);
  }
  center[2]=z;
  for(const f of feet){
   const o=orbit[f.i],hip=add(center,[o[0],o[1],hipOff[f.i]]);
   const own=forward(f.a),follow=.25*ease(cap(dot(front,own)/.55));
   const axis=unit(add(mul(front,1-follow),mul(own,follow)));
   // Use a continuous knee pole in world space, not screen-facing mirror sign.
   const pole=add(axis,mul(right,(f.i===0?-1:1)*.12));
   const knee=solveKnee(hip,f.ankle,thigh,shin,pole);
   if(!knee)return null;
   f.hip=hip;f.knee=knee;f.visible={hip:p(hip),knee:p(knee),ankle:p(f.ankle),sole:p(f.sole),planar:p(f.planar)};
  }
  return {x,y,h,center,pelvis:p(center),feet,bootH,thigh,shin,yaw,run,speed,events,lead,phase:gait,phaseDistance:pose.distance??null};
 }
 return Object.freeze({solve,solveKnee,profiles,project:p,plane,contact,boot69,pitch69});
})();
if(typeof module==='object'&&module.exports)module.exports=LegRig62;

const LegPaint62=(()=>{
 const memory=new WeakMap(), dye68=new WeakMap(), colors=['#7cedc7','#ffc582'];
 const cap=(n,lo,hi)=>Math.max(lo,Math.min(hi,n)),mix=(a,b,t)=>a+(b-a)*t;
 const lerp=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t)];
 const add=(a,b,k)=>[a[0]+b[0]*k,a[1]+b[1]*k];
 const unit=(a,b)=>{const d=Math.hypot(b[0]-a[0],b[1]-a[1]);return d>.001?[(b[0]-a[0])/d,(b[1]-a[1])/d]:[0,1];};
 const normal=v=>[-v[1],v[0]];
 function imageCanvas(w,h){return Object.assign(document.createElement('canvas'),{width:w,height:h});}
 function texture(leg,rig,index,material=leg){
  if(!memory.has(leg.image))memory.set(leg.image,new WeakMap());
  const cache=memory.get(leg.image),hit=cache.get(material.image);if(hit)return hit;
  const w=material.image.width,end=Math.max(2,material.cuff);
  const src=material.image.getContext('2d',{willReadFrequently:true}).getImageData(0,0,w,end).data;
  const out=imageCanvas(44,100),g=out.getContext('2d'),img=g.createImageData(out.width,out.height);
  const fallback=rig.hem?[57,52,40]:[66,63,51];
  const samples=[];
  for(let y=0;y<end;y++){
   const t=y/Math.max(1,end-1);
   const center=mix((material.x+w*.49)*.53,material.x,t),runs=[];
   let a=-1;
   for(let x=Math.max(0,Math.floor(center-w*.22));x<=Math.min(w-1,Math.ceil(center+w*.22));x++){
    const opaque=src[(y*w+x)*4+3]>185;
    if(opaque&&a<0){a=x;runs.push([x,x]);}
    if(opaque)runs.at(-1)[1]=x;
    else a=-1;
   }
   const best=runs.reduce((a,b)=>{
    const score=q=>q[1]-q[0]-.85*Math.abs((q[0]+q[1])*.5-center);
    return !a||score(b)>score(a)?b:a;
   },null);
   if(!best||best[1]-best[0]<2)continue;
   const width=best[1]-best[0],trim=Math.max(1,width*.06);
   samples.push({a:best[0]+trim,b:best[1]-trim,y,width});
  }
  const span=samples.map(q=>q.width).sort((a,b)=>a-b);
  const scale=span[Math.floor(span.length*.55)]||1;
  function channel(q,u,i){
   if(!q)return fallback[i];
   const p=mix(q.a,q.b,u),l=Math.floor(p),r=Math.ceil(p);
   return mix(src[(q.y*w+l)*4+i],src[(q.y*w+r)*4+i],p-l);
  }
  const widths=[];
  for(let row=0;row<out.height;row++){
   const s=row/(out.height-1),r=s*Math.max(0,samples.length-1);
   const a=samples[Math.floor(r)],b=samples[Math.ceil(r)],t=r-Math.floor(r);
   widths.push(cap(mix(a?.width??scale,b?.width??scale,t)/scale,.75,1.3));
   for(let col=0;col<out.width;col++){
    const u=col/(out.width-1),k=(row*out.width+col)*4;
    // Cloth from the original outfit, wrapped across a rounded section.
    // The soft broad highlight stays continuous through the knee.
    const wrap=.78+.22*Math.pow(Math.sin(Math.PI*u),.58)+.035*Math.exp(-((u-.35)**2)/.031);
    for(let i=0;i<3;i++)img.data[k+i]=wrap*mix(channel(a,u,i),channel(b,u,i),t);
    img.data[k+3]=255;
   }
  }
  g.putImageData(img,0,0);
  out.dataset.legAtlas62=leg.image.dataset.legAtlas62;out.dataset.cloth62='original';
  out.clothWidths64=widths;cache.set(material.image,out);return out;
 }
 // The back of these trousers catches less light in the original art.
 // Keep the same cloth mesh and boots throughout the turn; only mix the
 // source folds and lighting, not a second lower body or its silhouette.
 function clothDye68(front,back,amount){
  const step=Math.round(cap(amount,0,1)*18);
  if(!step)return front;
  if(!dye68.has(front))dye68.set(front,new WeakMap());
  const bank=dye68.get(front);
  if(!bank.has(back))bank.set(back,[]);
  const layers=bank.get(back);
  if(!layers[step]){
   const out=imageCanvas(front.width,front.height),c=out.getContext('2d');
   c.drawImage(front,0,0);c.globalAlpha=step/18;c.drawImage(back,0,0);c.globalAlpha=1;
   out.clothWidths64=front.clothWidths64;layers[step]=out;
  }
  return layers[step];
 }
 // The source x-coordinate marks the FOOT, not the top of its shaft.
 // Measure the opaque original shaft and tread once for each equipped boot.
 const collars70=new WeakMap();
 function collar70(leg){
  if(collars70.has(leg.image))return collars70.get(leg.image);
  const c=leg.image.getContext('2d',{willReadFrequently:true}),w=leg.image.width,h=leg.image.height;
  const data=c.getImageData(0,0,w,h).data;
  function band(y){
   if(y<0||y>=h)return null;
   let from=-1,best=null;
   for(let x=0;x<=w;x++){
    if(x<w&&data[(y*w+x)*4+3]>158){
     if(from<0)from=x;
    }else if(from>=0){
     const n=x-from,mid=(from+x)*.5,score=n-.45*Math.abs(mid-leg.x);
     if(n>=4&&(!best||score>best.score))best={n,mid,score};
     from=-1;
    }
   }
   return best;
  }
  const spans=[0,2,4,6].map(d=>band(Math.round(leg.cuff)+d)).filter(Boolean);
  const top=spans.length?spans.reduce((a,b)=>a+b.mid,0)/spans.length:leg.x;
  const width=spans.length?spans.reduce((a,b)=>a+b.n,0)/spans.length:w*.19;
  // A few source atlases marked the sole below the last opaque block.
  // Ignore stray isolated edge pixels or leftover clipped fabric.
  let sole=leg.sole,center=leg.x;
  for(let y=Math.min(h-1,Math.ceil(leg.sole+7));y>=Math.max(leg.cuff+8,leg.sole-13);y--){
   const b=band(y);if(b?.n>=Math.max(5,width*.24)){sole=y+.8;center=mix(leg.x,b.mid,.38);break;}
  }
  const m={top,width,sole,center};collars70.set(leg.image,m);return m;
 }
 function bootFit70(leg,sheet,f,bodyFlip,h,base){
  const A=f.visible.ankle,K=f.visible.knee,raw=collar70(leg),stem=unit(K,A),ns=normal(stem);
  const direction=Math.cos(f.a),side=Math.abs(direction)>.12?Math.sign(direction):bodyFlip;
  const pitch=f.roll.pitch,u=h/sheet.h*(.85+.15*Math.abs(direction));
  const O=LegRig62.project(f.roll.center),U=[u*side*Math.cos(pitch),-u*Math.sin(pitch)*(.63+.37*Math.abs(direction))];
  const span=Math.max(9,raw.sole-leg.cuff),V=add(O,A,-1).map(d=>d/span);
  const oldCross=unit([0,0],U),sign=oldCross[0]*ns[0]+oldCross[1]*ns[1]<0?-1:1;
  const turned=unit([0,0],[mix(oldCross[0],ns[0]*sign,.47),mix(oldCross[1],ns[1]*sign,.47)]);
  const shaft=cap(raw.width*Math.hypot(...U),base*.50,base*.75);
  const mouth=add(A,unit(A,O),base*.115);
  // Only the very end changes direction to meet the collar. An extra
  // band higher up the leg would make a second false cuff in the calf.
  const blend=.74;
  const hemNormal=unit([0,0],[mix(ns[0],turned[0]*sign,blend),mix(ns[1],turned[1]*sign,blend)]);
  const sewn=[{p:mouth,n:hemNormal,width:shaft+base*.088,t:1}];
  const bottom=Math.min(leg.image.height-1,leg.cuff+Math.max(6,span*.43));
  const rigid=(x,y)=>add(add(O,U,x-raw.center),V,y-raw.sole);
  const shaftXY=(x,y)=>{
   const a=cap((y-leg.cuff)/(bottom-leg.cuff),0,1),t=a*a*(3-2*a);
   const p=add(add(A,turned,(x-raw.top)*shaft/Math.max(1,raw.width)),V,y-leg.cuff);
   return lerp(p,rigid(x,y),t);
  };
  return {raw,O,U,V,rigid,shaftXY,bottom,sewn,A,shaft,turned,mouth};
 }
 function paintBoot70(c,leg,p){
  const {O,U,V,raw,shaftXY,bottom}=p,image=leg.image,w=image.width,start=Math.max(0,leg.cuff-.5);
  // Rigid heel and toe keep the previous step. The short shaft can turn
  // under the trouser hem instead of leaving a rectangular disjoint lip.
  c.save();c.transform(U[0],U[1],V[0],V[1],...O);
  c.drawImage(image,0,bottom,w,image.height-bottom,-raw.center,bottom-raw.sole,w,image.height-bottom);
  c.restore();
  const left=Math.max(0,Math.floor(Math.min(raw.center,raw.top)-raw.width*.92)),
   right=Math.min(w,Math.ceil(Math.max(raw.center,raw.top)+raw.width*1.12));
  for(let i=0;i<5;i++){
   const sy=mix(start,bottom+.12,i/5),ty=mix(start,bottom+.12,(i+1)/5);
   const a=[left,sy],b=[right,sy],d=[left,ty],e=[right,ty];
   const q=shaftXY(...a),r=shaftXY(...b),s=shaftXY(...d),t=shaftXY(...e);
   triangle(c,image,a,b,d,q,r,s);
   triangle(c,image,e,d,b,t,s,r);
  }
 }
 // A real projected volume, not a tilted crop of the old side view.
 // The outline and sole use the grounded foot frame that also drives IK.
 const bootMats71=new WeakMap(),segments71=12;
 const detail71=new Map(),fitCache72=new WeakMap();
 const outlines71=[
  [-.039,.066,.024,.000],[-.039,.066,.025,.0066],
  [-.037,.067,.024,.012],[-.034,.065,.022,.028],
  [-.031,.024,.0198,.049],[-.026,.018,.0175,.073]
 ];
 function bootMaterial71(leg){
  if(bootMats71.has(leg.image))return bootMats71.get(leg.image);
  const a=collar70(leg),w=leg.image.width,y0=Math.max(0,leg.cuff),y1=Math.min(leg.image.height,Math.ceil(a.sole)+2);
  const buf=leg.image.getContext('2d',{willReadFrequently:true}).getImageData(0,y0,w,y1-y0).data;
  let l=w,r=0,total=0,rgb=[0,0,0];
  for(let y=0;y<y1-y0;y++)for(let x=0;x<w;x++){
   const k=(y*w+x)*4;
   if(buf[k+3]<215)continue;
   l=Math.min(l,x);r=Math.max(r,x);
   const p=(buf[k]+buf[k+1]+buf[k+2])/3;
   if(p<22||p>144)continue;
   for(let i=0;i<3;i++)rgb[i]+=buf[k+i];
   total++;
  }
  if(!total||r<=l){l=0;r=w-1;rgb=[61,45,38];total=1;}
  rgb=rgb.map(n=>n/total);
  const avg=rgb.reduce((s,n)=>s+n,0)/3;
  // Retain the source boot's material family, with the original oxblood
  // kept muted like worn leather under the game's flat daylight.
  const tone=rgb.map((v,i)=>cap(mix(v,avg,.32)*1.13+[7,5,-2][i],30,128));
  const atlas=imageCanvas(72,52),c=atlas.getContext('2d'),img=c.createImageData(72,52);
  for(let y=0;y<52;y++){
   const ys=Math.min(y1-y0-1,Math.round(mix(.13,.96,y/51)*(y1-y0-1)));
   let lo=w,hi=-1;
   for(let x=l;x<=r;x++)if(buf[(ys*w+x)*4+3]>202){lo=Math.min(lo,x);hi=x;}
   const inset=Math.min(2,(hi-lo)*.085);
   if(hi-lo<3){lo=l;hi=r;}
   else{lo+=inset;hi-=inset;}
   for(let x=0;x<72;x++){
    const xs=Math.round(mix(lo,hi,x/71)),k=(ys*w+xs)*4,j=(y*72+x)*4;
    const alpha=buf[k+3]/255;
    const tint=(buf[k]+buf[k+1]+buf[k+2])/3-avg;
    const grain=((x*109+y*71+x*y*9)%21-10)*.59;
    for(let ch=0;ch<3;ch++)img.data[j+ch]=tone[ch]+tint*alpha*.86+grain;
    img.data[j+3]=255;
   }
  }
  c.putImageData(img,0,0);
  const m={tone,atlas};bootMats71.set(leg.image,m);return m;
 }
 const worldPoint71=(f,u,v,z)=>{
  const roll=f.roll,p=roll.pitch,co=Math.cos(p),si=Math.sin(p),d=u*co+z*si;
  const x=Math.cos(f.a),y=Math.sin(f.a);
  return [roll.center[0]+x*d-y*v,roll.center[1]+y*d+x*v,roll.center[2]+z*co-u*si];
 };
 const cross71=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
 const sub71=(a,b)=>a.map((v,i)=>v-b[i]);
 // Measure pairs once per body atlas. Outerwear that only overlays
 // the torso shares the same lower silhouette; coats/body variants have
 // their own shaft and hem. A clipped heavy coat can hide one shaft, so
 // use the lower measurement as the reliable side of the pair.
 function fitBoot72(sheet){
  if(!sheet?.legs||sheet.key==='bodymiddle')return null; // approved 0.71 shape
  if(fitCache72.has(sheet))return fitCache72.get(sheet);
  const two=sheet.legs.map(collar70),norm=sheet.h*.074;
  const widths=two.map(m=>m.width).sort((a,b)=>a-b);
  const spread=mix(widths[0],widths[1],.28)/norm;
  const cuff=cap(spread,.85,1.20),foot=cap(1+(cuff-1)*.52,.92,1.12);
  const heelRoom=two.reduce((s,m,i)=>s+(m.sole-sheet.legs[i].cuff),0)/2/sheet.h;
  const drop=cap((.145-heelRoom)*.105,-.003,.009);
  const result=Object.freeze({key:sheet.key,foot,cuff,drop});
  fitCache72.set(sheet,result);return result;
 }
 function modelBoot71(f,h,fit=null){
  const shin=sub71(f.knee,f.ankle),sh=Math.hypot(...shin)||1,angle=f.a;
  const ax=Math.cos(angle),ay=Math.sin(angle);
  const ahead=cap((shin[0]*ax+shin[1]*ay)/sh,-.58,.58),across=cap((-shin[0]*ay+shin[1]*ax)/sh,-.58,.58);
  const rings=outlines71.map(([left,right,width,high],j)=>{
   return Array.from({length:segments71},(_,i)=>{
    const a=2*Math.PI*i/segments71,ct=Math.cos(a),st=Math.sin(a);
    const u=(mix(left,right,(1+ct)*.5))*h;
    const waist=1-.152*Math.exp(-((ct+.02)**2)/.11);
    const v=st*width*(1+.10*ct)*waist*h*mix(fit?.foot??1,fit?.cuff??1,j>=4?(j-3)*.5:0);
    const z=(high+(j===3?-.0075*ct:j===4?-.010*ct:0)-(fit?.drop??0)*(j>=4?(j-3)*.5:0))*h;
    const weight=j===5?.58:j===4?.25:0;
    const nu=u+ahead*(z-h*.073)*weight,nv=v+across*(z-h*.073)*weight;
    const nz=z-(u*ahead+v*across)*weight;
    const world=worldPoint71(f,nu,nv,nz);
    return {world,local:[u/h,v/h,z/h],point:LegRig62.project(world),uv:[cap((u/h+.043)/.112,.015,.985)*71,
     cap(.12+(1-z/(h*.081))*.72+v/h*.84,.015,.985)*51]};
   });
  });
  const a=f.visible.ankle,rear=f.visible.knee;
  const inward=unit(a,rear),shaft=normal(unit(rear,a));
  const top=LegRig62.project(worldPoint71(f,-ahead*h*.003,-across*h*.003,h*(.053-(fit?.drop??0)*.62)));
  // The actual cuff hangs a little lower than the ankle joint so it
  // covers the boot's rim; bias it back toward the shin at deep flex.
  const center=lerp(add(a,inward,-h*.018),top,.55);
  const p=rings[5].map(q=>q.point);
  // Cross-section of the actual shaft in the pant's cross direction.
  const dots=p.map(q=>(q[0]-center[0])*shaft[0]+(q[1]-center[1])*shaft[1]);
  const range=Math.max(...dots)-Math.min(...dots);
  const width=cap(Math.max(h*.064*(fit?.cuff??1),range*1.22+h*.013),h*.056,h*(fit?.cuff>1?.086:.076));
  const seam=[{p:center,n:shaft,width,t:1}];
  const warp=(u,v,z)=>{
   const w=.58*cap((z-.031)/.042,0,1);
   return [u+ahead*(z-.073)*w,v+across*(z-.073)*w,z-(u*ahead+v*across)*w];
  };
  return {rings,seam,front:f.roll.tip,back:f.roll.heel,center:f.roll.center,warp,fit72:fit};
 }
 function materialTriangle71(c,img,s0,s1,s2,d0,d1,d2){
  const sx=s1[0]-s0[0],sy=s1[1]-s0[1],tx=s2[0]-s0[0],ty=s2[1]-s0[1],det=sx*ty-sy*tx;
  if(Math.abs(det)<.01||Math.abs(area(d0,d1,d2))<.055)return;
  const px=d1[0]-d0[0],py=d1[1]-d0[1],qx=d2[0]-d0[0],qy=d2[1]-d0[1];
  const a=(px*ty-qx*sy)/det,b=(py*ty-qy*sy)/det,u=(sx*qx-tx*px)/det,v=(sx*qy-tx*py)/det;
  c.save();polygon(c,[d0,d1,d2]);c.clip();
  c.transform(a,b,u,v,d0[0]-a*s0[0]-u*s0[1],d0[1]-b*s0[0]-v*s0[1]);
  c.drawImage(img,0,0);c.restore();
 }
 function paintBoot71(c,leg,p,f,h,far){
  const {rings}=p,m=bootMaterial71(leg);c.save();
  const facets=[];
  const face=(q,kind)=>{
   const [a,b,e]=q.map(v=>v.world);
   const n=cross71(sub71(b,a),sub71(e,a)),nlen=Math.hypot(...n);
   if(nlen<.0005||n[1]+.56*n[2]<.0001)return;
   const shade=cap((n[0]*-.27+n[1]*.32+n[2]*.86)/nlen,-.45,1);
   const depth=q.reduce((d,v)=>d+v.world[1]+.56*v.world[2],0)/q.length;
   facets.push({q,kind,shade,depth});
  };
  for(let j=0;j<rings.length-1;j++){
   const low=rings[j],up=rings[j+1];
   for(let i=0;i<segments71;i++){
    const n=(i+1)%segments71;
    face([low[i],low[n],up[n],up[i]],j);
   }
  }
  face(rings.at(-1),5);
  facets.sort((a,b)=>a.depth-b.depth);
  const fill=(tone,amount)=>'rgb('+tone.map(v=>Math.round(cap(v*amount,0,255))).join(',')+')';
  for(const {q,kind,shade} of facets){
   const pts=q.map(v=>v.point);
   const avg=pts.reduce((a,b)=>[a[0]+b[0]/pts.length,a[1]+b[1]/pts.length],[0,0]);
   // Tiny stencil overlap fills facet joins without a thick cartoon stroke.
   const border=pts.map(v=>add(v,unit(avg,v),.10));
   const dim=far?.87:1,body=dim*(.77+.47*shade);
   const value=kind===0?.39+.17*shade:kind===1?.65+.16*shade:body;
   polygon(c,border);c.fillStyle=fill(m.tone,value);c.fill();
   if(kind>=2&&kind<5){
    c.globalAlpha=far?.46:.59;
    for(let i=1;i<q.length-1;i++){
     materialTriangle71(c,m.atlas,q[0].uv,q[i].uv,q[i+1].uv,...[pts[0],pts[i],pts[i+1]]);
    }
    c.globalAlpha=1;
   }
  }
  // Stitching lies on the actual material. Invariant local roof samples
  // are built once; only the grounded pose is projected while moving.
  const fitKey=p.fit72?.key??'bodymiddle';
  if(!detail71.has(fitKey)){
   const roof=(u,v)=>{
    let best=0;
    for(let j=2;j<5;j++)for(let i=0;i<segments71;i++){
     const n=(i+1)%segments71,lo=rings[j],hi=rings[j+1];
     for(const [a,b,c] of [[lo[i],lo[n],hi[n]],[lo[i],hi[n],hi[i]]].map(t=>t.map(p=>p.local))){
      const k=area(a,b,c);if(Math.abs(k)<1e-8)continue;
      const bs=area(a,[u,v],c)/k,ct=area(a,b,[u,v])/k;
      if(bs<-.001||ct<-.001||bs+ct>1.001)continue;
      best=Math.max(best,a[2]+bs*(b[2]-a[2])+ct*(c[2]-a[2]));
     }
    }
    return [u,v,best+.0008];
   };
   const stitch=[-.014,-.008,0,.008,.014].map(v=>roof(.041+.004*(1-Math.abs(v)/.014),v));
   const lace=Array.from({length:3},(_,i)=>{
    const u=.025-i*.0044;return [roof(u,-.011),roof(u+.0039,0),roof(u+.0006,.0102)];
   });
   const sides=[-.014,.014].map(v=>[roof(.028,v),roof(.018,v),roof(.009,v)]);
   detail71.set(fitKey,{stitch,lace,sides});
  }
  const detail=detail71.get(fitKey);
  const at=v=>LegRig62.project(worldPoint71(f,...p.warp(...v).map(x=>h*x)));
  const ink=(path,amount,w)=>{
   const points=path.map(at);c.strokeStyle=fill(m.tone,amount);c.lineWidth=h*w;c.lineCap='round';c.lineJoin='round';
   c.beginPath();c.moveTo(...points[0]);points.slice(1).forEach(p=>c.lineTo(...p));c.stroke();
  };
  ink(detail.stitch,far?.82:1.04,.0028);
  for(const path of detail.lace){
   ink(path,far?.61:.66,.0064);ink(path,far?1.09:1.34,.0028);
  }
  detail.sides.forEach(path=>ink(path,far?.83:1.08,.0027));c.restore();
 }
 function clothRings(A,J,B,base,tex,bend,waist=false,tailor=null,seam=null){
  const thigh=unit(A,J),shin=unit(J,B),ntl=normal(thigh),nsl=normal(shin);
  const bisect=unit([0,0],[thigh[0]+shin[0],thigh[1]+shin[1]]);
  const r=Math.min(base*.64,Math.hypot(J[0]-A[0],J[1]-A[1])*.29,
   Math.hypot(B[0]-J[0],B[1]-J[1])*.29);
  const I=add(J,thigh,-r),O=add(J,shin,r);
  const samples=[
   // The gait atlas starts its trousers inside a shared waist, not at a
   // slice perpendicular to a thigh that can swing horizontally.
   // Match the winding of the thigh rings: the old horizontal root
   // points the other way and can cross its own edges below the belt.
   [0,tailor?.root??(waist?add(A,[0,-1],base*.45):add(A,thigh,-base*.14)),tailor?[-1,0]:waist?[1,0]:ntl,1.03],
   [.17,lerp(A,I,.36),tailor?unit([0,0],[mix(-1,ntl[0],.78),ntl[1]*.78]):ntl,1.08],
   [.32,lerp(A,I,.72),ntl,.98],
   [.43,I,ntl,.87],
   [.48,lerp(lerp(I,J,.28),lerp(J,O,.28),.28),normal(unit(lerp(I,J,.28),lerp(J,O,.28))),.88],
   [.53,lerp(lerp(I,J,.50),lerp(J,O,.50),.50),normal(bisect),.91],
   [.58,lerp(lerp(I,J,.73),lerp(J,O,.73),.73),normal(unit(lerp(I,J,.73),lerp(J,O,.73))),.88],
   [.63,O,nsl,.86],
   [.75,lerp(O,B,.36),nsl,.88],
   [.91,lerp(O,B,.86),nsl,.70],
   ...(seam?seam.map(q=>[q.t,q.p,q.n,q.width/base]):[[1,add(B,shin,base*.18),nsl,.63]])
  ];
  return samples.map(([t,p,n,f])=>{
   const profile=tex.clothWidths64[Math.round(t*(tex.height-1))];
   const limbWidth=base*f*(seam&&t>.99?1:mix(1,profile,.24));
   const half=(tailor&&t<.27?mix(tailor.width,limbWidth,t/.27):limbWidth)*.5;
   // A bent knee fills on the exposed side, without an unbounded miter or a
   // circular patch pasted onto two flat shafts. Art/articulation only.
   const cross=thigh[0]*shin[1]-thigh[1]*shin[0];
   const round=(Math.abs(t-.53)<.11)?base*.105*bend*(1-Math.abs(t-.53)/.11):0;
   return {t,p,left:add(p,n,-half-(cross>0?round:0)),right:add(p,n,half+(cross<0?round:0))};
  });
 }
 function polygon(c,points){c.beginPath();c.moveTo(...points[0]);for(let i=1;i<points.length;i++)c.lineTo(...points[i]);c.closePath();}
 function area(a,b,c){return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);}
 function triangle(c,img,s0,s1,s2,d0,d1,d2){
  if(Math.abs(area(d0,d1,d2))<.025)return;
  // Source triangles are right angled; solve their affine map without
  // touching the skeleton or re-sampling a synthetic generic garment.
  const sh=s2[1]-s0[1],ow=s1[0]-s0[0];
  const a=(d1[0]-d0[0])/ow,b=(d1[1]-d0[1])/ow;
  const x=(d2[0]-d0[0]-a*(s2[0]-s0[0]))/sh,y=(d2[1]-d0[1]-b*(s2[0]-s0[0]))/sh;
  const e=d0[0]-a*s0[0]-x*s0[1],f=d0[1]-b*s0[0]-y*s0[1];
  // Small overlap eliminates anti-aliased mesh stitches. The one outer
  // silhouette clip prevents that overlap from thickening the leg.
  const mid=[(d0[0]+d1[0]+d2[0])/3,(d0[1]+d1[1]+d2[1])/3];
  const expand=p=>add(p,unit(mid,p),.45);
  c.save();
  polygon(c,[d0,d1,d2].map(expand));c.clip();c.transform(a,b,x,y,e,f);
  c.drawImage(img,0,0);c.restore();
 }
 function textile(c,A,J,B,base,img,far,waist,tailor,seam=null){
  const u=unit(A,J),v=unit(J,B),bend=cap((1-u[0]*v[0]-u[1]*v[1])*.65,0,1);
  const rings=clothRings(A,J,B,base,img,bend,waist,tailor,seam);
  c.save();
  if(seam){
   const hem=rings.at(-1),turned=unit(rings.at(-2).p,hem.p),round=add(hem.p,turned,base*.086);
   c.beginPath();c.moveTo(...rings[0].left);
   for(const r of rings.slice(1))c.lineTo(...r.left);
   c.quadraticCurveTo(...round,...hem.right);
   for(const r of rings.slice(0,-1).reverse())c.lineTo(...r.right);
   c.closePath();
  }else polygon(c,[...rings.map(q=>q.left),...rings.map(q=>q.right).reverse()]);
  c.clip();
  // Colour undercoat protects the silhouette in near-edge-on frames without
  // leaving the background visible through subpixel triangle joints.
  const x=Math.min(A[0],J[0],B[0])-base*2,y=Math.min(A[1],J[1],B[1])-base*2;
  const w=Math.max(A[0],J[0],B[0])-x+base*2,h=Math.max(A[1],J[1],B[1])-y+base*2;
  c.drawImage(img,x,y,w,h);
  for(let i=1;i<rings.length;i++){
   const q=rings[i-1],r=rings[i],sy=q.t*img.height,ty=r.t*img.height,iw=img.width;
   triangle(c,img,[0,sy],[iw,sy],[0,ty],q.left,q.right,r.left);
   triangle(c,img,[iw,ty],[0,ty],[iw,sy],r.right,r.left,q.right);
  }
  if(bend>.01&&typeof c.createRadialGradient==='function'){
   // Compression shadow, not a hard transverse seam.
   const p=lerp(rings[5].p,J,.35),radius=base*.59,g=c.createRadialGradient(...p,0,...p,radius);
   g.addColorStop(0,'rgba(24,16,11,'+(.11*bend)+')');g.addColorStop(1,'rgba(24,16,11,0)');
   c.fillStyle=g;c.fillRect(p[0]-radius,p[1]-radius,radius*2,radius*2);
  }
  if(far){c.fillStyle='rgba(15,13,9,.16)';c.fillRect(x,y,w,h);}
  c.restore();
  return rings;
 }
 function waistCloth(c,model,base,tex){
  const [x,y]=model.pelvis,hips=model.feet.map(f=>f.visible.hip);
  const lo=Math.min(...hips.map(p=>p[0]))-base*.42,hi=Math.max(...hips.map(p=>p[0]))+base*.43;
  const top=Math.min(y,...hips.map(p=>p[1]))-base*.48;
  const lower=Math.max(y,...hips.map(p=>p[1]))+base*.56;
  // Under the tunic and the two legs, draw the unbroken waistband from
  // the same garment. Its lower edge rounds into the leg roots.
  const round=base*.26;
  c.save();c.beginPath();c.moveTo(lo+round,top);
  c.quadraticCurveTo(x,top-1,hi-round,top);
  c.bezierCurveTo(hi,top+round,hi,lower-round*.25,hi-round*1.35,lower);
  c.quadraticCurveTo(x,lower+.8,lo+round*1.30,lower-.3);
  c.bezierCurveTo(lo,lower-round*.25,lo,top+round,lo+round,top);
  c.closePath();c.clip();c.drawImage(tex,0,0,tex.width,Math.ceil(tex.height*.31),lo,top-1,hi-lo,lower-top+3);
  c.restore();
 }
 // Per-view cut of the real waistband, seat and leading folds, in
 // source pixels. The shared waistband follows garment width rather than
 // two projected joints that can nearly coincide in a rear/side view.
 const seat67=Object.freeze({
  bodymiddle:{crop:[26,166,77,52],width:.585,bias:.018,top:.64,drop:.70},
  bodymiddle66front:{crop:[33,170,64,52],width:.505,bias:0,top:.61,drop:.73},
  bodymiddle66side:{crop:[34,171,56,50],width:.423,bias:-.016,top:.61,drop:.67},
  bodymiddle66rear:{crop:[21,166,82,56],width:.609,bias:-.011,top:.61,drop:.78}
 });
 const seatImages67=new WeakMap();
 function seatImage(art,spec){
  if(seatImages67.has(art))return seatImages67.get(art);
  const [x,y,w,h]=spec.crop,atlas=imageCanvas(w,h),c=atlas.getContext('2d');
  c.drawImage(art,x,y,w,h,0,0,w,h);
  // Soft lower join into both thigh meshes, not a second square of fabric.
  const edge=c.createLinearGradient(0,0,0,h);
  edge.addColorStop(0,'#000');edge.addColorStop(.69,'#000');
  edge.addColorStop(.87,'#0008');edge.addColorStop(1,'#0000');
  c.globalCompositeOperation='destination-in';c.fillStyle=edge;c.fillRect(0,0,w,h);
  seatImages67.set(art,atlas);return atlas;
 }
 function tailoring(sheet,model,base,w,flip,neutralProfile,steady77=false){
  const spec=seat67[sheet.key];
  if(!spec||!sheet.art||!Number.isFinite(w)||w<=0)return null;
  const width=Math.max(base*1.31,w*(neutralProfile?(steady77?.545:mix(.445,.60,Math.abs(Math.sin(model.yaw)))):spec.width)),
   x=model.pelvis[0]+(neutralProfile?0:w*spec.bias*flip),y=model.pelvis[1];
  const feet=[...model.feet].sort((a,b)=>a.visible.hip[0]-b.visible.hip[0]);
  const tilt=cap((feet[1].visible.hip[1]-feet[0].visible.hip[1])/width,-.17,.17)*.41;
  const shared=[null,null];
  for(const [j,f] of feet.entries()){
   const px=x+(j===0?-1:1)*width*.226;
   shared[f.i]={root:[mix(f.visible.hip[0],px,.72),y-base*.41+(px-x)*tilt],width:width*.555};
  }
  return {x,y,width,tilt,cap:base*spec.top,drop:base*spec.drop,flip:neutralProfile?1:flip,shared,image:seatImage(sheet.art,spec)};
 }
 function pantsOutline(c,mesh){
  // Use the very same visible leg polygons as the cloth passes. Do not
  // feather the fabric onto the floor where a lifted thigh leaves room.
  c.beginPath();
  for(const rings of mesh){
   let loop=[...rings.map(q=>q.left),...rings.map(q=>q.right).reverse()];
   const winding=loop.reduce((q,p,i)=>{
    const n=loop[(i+1)%loop.length];return q+p[0]*n[1]-p[1]*n[0];
   },0);
   if(winding<0)loop=loop.reverse();
   c.moveTo(...loop[0]);for(const pt of loop.slice(1))c.lineTo(...pt);c.closePath();
  }
  c.clip();
 }
 function paintSeat(c,p,legs=null){
  const {x,y,width,tilt,cap:up,drop,flip,image}=p;
  const l=-width*.5,r=width*.5;
  c.save();
  if(legs)pantsOutline(c,legs);
  c.translate(x,y);c.transform(flip,tilt*flip,0,1,0,0);
  if(!legs){
   // The solid part is the seat itself. Its edge turns into the upper
   // thighs rather than leaving a horizontal rectangular flap.
   c.beginPath();c.moveTo(l+width*.11,-up);c.lineTo(r-width*.10,-up);
   c.quadraticCurveTo(r,0,r-width*.14,drop*.35);
   c.quadraticCurveTo(0,drop*.34,l+width*.13,drop*.35);
   c.quadraticCurveTo(l,0,l+width*.11,-up);c.closePath();c.clip();
  }
  c.beginPath();c.moveTo(l+width*.11,-up);c.quadraticCurveTo(0,-up-1,r-width*.10,-up);
  c.bezierCurveTo(r,-up*.48,r,drop*.50,r-width*.12,drop);
  c.quadraticCurveTo(0,drop+1,l+width*.11,drop);
  c.bezierCurveTo(l,drop*.48,l,-up*.46,l+width*.11,-up);c.closePath();
  c.clip();c.drawImage(image,l,-up,width,up+drop);
  c.restore();
 }
 function draw(c,rig,sheet,model,body,flip,whole66=false,garmentWidth=null,seatSource=null,joined70=false,volume71=false,steady77=false){
  const ordered=[...model.feet].sort((a,b)=>whole66&&Math.abs(body?.u??0)>.16?
   a.hip[1]-b.hip[1]:a.planar[1]-b.planar[1]);
  // Both near and far sleeves share an anatomical depth order with their
  // thighs. During a step one boot cannot move the whole leg in front.
  const base=model.h*(rig.hem?.115:.121);
  const tailored=whole66?tailoring(seatSource??sheet,model,base,garmentWidth,flip,!!seatSource,steady77):null;
  const mesh=tailored?[]:null;
  if(whole66&&!tailored){
   const near=sheet.legs[ordered[1].i],material=sheet.trouserLegs?.[ordered[1].i]??near;
   waistCloth(c,model,base,texture(near,rig,ordered[1].i,material));
  }
  if(tailored)paintSeat(c,tailored);
  for(let layer=0;layer<ordered.length;layer++){
   const f=ordered[layer],leg=sheet.legs[f.i],pts=f.visible;
   const shade=layer===0,material=texture(leg,rig,f.i,sheet.trouserLegs?.[f.i]??leg);
   const tex=seatSource?clothDye68(material,texture(leg,rig,f.i,seatSource.legs[f.i]),(-body.v+.09)/.83):material;
   const volume=volume71&&f.roll?modelBoot71(f,model.h,fitBoot72(sheet)):null;
   const boot=!volume&&joined70&&f.roll?bootFit70(leg,sheet,f,flip,model.h,base):null;
   if(volume)paintBoot71(c,leg,volume,f,model.h,shade);
   else if(boot)paintBoot70(c,leg,boot);
   const rings=textile(c,pts.hip,pts.knee,pts.ankle,base,tex,shade,whole66,tailored?.shared[f.i],volume?.seam??boot?.sewn);
   mesh?.push(rings);
   if(boot||volume)continue;
   // Original rigid boot from the equipped sprite. Its sole pivot is the
   // exact debug dot; the cuff centre maps to the ankle solved above.
   const srcY=Math.max(0,leg.cuff-.5),qh=leg.image.height-srcY,span=Math.max(1,leg.sole-leg.cuff);
   const side=Math.abs(Math.cos(f.a))>.12?Math.sign(Math.cos(f.a)):flip;
   const ux=model.h/sheet.h*(.85+.15*Math.abs(Math.cos(f.a)));
   const contact=f.roll;
   const origin=contact?LegRig62.project(contact.center):pts.sole;
   // Pitch the boot along the ground heading, but keep front-on shoes
   // wide enough to remain visible near the isometric depth axis. Its
   // painted cuff and mechanical ankle still share the exact same point.
   const pitch=contact?.pitch??0,cs=Math.cos(pitch),sn=Math.sin(pitch);
   c.save();c.translate(...origin);
   c.transform(ux*side*cs,-ux*sn*(.63+.37*Math.abs(Math.cos(f.a))),
    (origin[0]-pts.ankle[0])/span,(origin[1]-pts.ankle[1])/span,0,0);
   c.drawImage(leg.image,0,srcY,leg.image.width,qh,-leg.x,srcY-leg.sole,leg.image.width,qh);
   c.restore();
  }
  if(tailored)paintSeat(c,tailored,mesh);
 }
 function debug(c,m,hero,force=false){
  const state=hero&&globalThis.moscowRig62;
  if(!state)return;
  if(!force){state.last=m;state.seq=(state.seq??0)+1;}
  if(!force&&!state.on)return;
  c.save();c.lineJoin='round';c.lineCap='round';
  const dot=(pt,r,fill)=>{c.fillStyle=fill;c.strokeStyle='#151c18';c.lineWidth=1.5;c.beginPath();c.arc(...pt,r,0,Math.PI*2);c.fill();c.stroke();};
  c.strokeStyle='#e7e9bc';c.lineWidth=2.2;c.beginPath();c.moveTo(...m.feet[0].visible.hip);c.lineTo(...m.feet[1].visible.hip);c.stroke();
  dot(m.pelvis,4,'#ffffe9');
  for(const f of m.feet){
   const q=f.visible,color=colors[f.i];c.lineWidth=2.3;c.strokeStyle=color;
   c.beginPath();c.moveTo(...q.hip);c.lineTo(...q.knee);c.lineTo(...q.ankle);c.lineTo(...q.sole);c.stroke();
   dot(q.hip,3,color);dot(q.knee,3.8,color);dot(q.ankle,3.2,color);
   if(!f.plant){c.strokeStyle=color;c.lineWidth=1;c.setLineDash([2,3]);c.beginPath();c.moveTo(...q.sole);c.lineTo(...q.planar);c.stroke();c.setLineDash([]);}
   dot(q.sole,f.plant?4.5:2.6,f.plant?'#91f266':color);
   if(f.roll){
    const from=LegRig62.project(f.roll.heel),to=LegRig62.project(f.roll.tip);
    c.strokeStyle=f.plant?'#f8e98b':color;c.lineWidth=1.5;
    c.beginPath();c.moveTo(...from);c.lineTo(...to);c.stroke();
    if(f.plant)dot(LegRig62.project(f.roll.contact),3.7,'#f8e98b');
   }
  }
  c.restore();
 }
 return Object.freeze({draw,debug,texture,bootFit70,modelBoot71,fitBoot72});
})();
