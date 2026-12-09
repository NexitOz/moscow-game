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
 function solve({x,y,h,pose,heading,ground}){
  const root=[x,y/plane,0],yaw=heading.a;
  const speed=pose.speed??0, run=cap(pose.run||0)*ease(cap((speed-68)/75));
  const stance=pose.crouch?profiles.crouch:speed>1&&speed<72&&pose.tired?profiles.tired:profiles.walk;
  const front=forward(yaw),events=style.events(pose.step63,speed,run,pose.calm);
  const thigh=h*.214,shin=h*.207,bootH=h*.075,maxReach=(thigh+shin)*.988;
  const active=pose.active||0,basic=pose.calm?.62:1;
  const feet=pose.feet.map((f,i)=>{
   const a=angle(f.axis||pose.dir), planar=contact(f.ground,a,i,h,ground);
   const v=f.planted?0:(f.swing??0);
   const swing=(t,r)=>Math.pow(Math.max(0,Math.sin(Math.PI*t)),mix(1.63,1.08,r))*h*mix(stance.leg,profiles.run.leg,r)*basic;
   const lift=f.planted?0:Math.max(swing(v,run)+events.lift*h,f.liftSeed?swing(f.liftSeed.swing,cap(f.liftSeed.run))*f.liftSeed.factor:0);
   // For a lifted or planted boot, this is the exact sole pivot the painter uses.
   const sole=add(planar,[0,0,lift]),toe=cap(f.roll||0,-.24,.24)*events.power,heel=forward(a);
   const ankle=add(sole,[-heel[0]*Math.sin(toe)*bootH,-heel[1]*Math.sin(toe)*bootH,Math.cos(toe)*bootH]);
   return {i,a,planar,sole,ankle,plant:f.planted,lift,window:f.window??null};
  });
  const lead=style.lead(feet.map(f=>f.ankle),front,h);
  const right=sideVector(yaw-events.power*lead*.101);
  const a=feet[0],b=feet[1],fw=a.plant&&b.plant?cap(pose.support??.5):a.plant?0:b.plant?1:.5;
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
   z=Math.min(z,f.ankle[2]+Math.sqrt(Math.max(0,maxReach*maxReach-dx*dx-dy*dy))-hipOff[f.i]);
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
 return Object.freeze({solve,solveKnee,profiles,project:p,plane,contact});
})();
if(typeof module==='object'&&module.exports)module.exports=LegRig62;

const LegPaint62=(()=>{
 const memory=new WeakMap(), colors=['#7cedc7','#ffc582'];
 function imageCanvas(w,h){return Object.assign(document.createElement('canvas'),{width:w,height:h});}
 const mix=(a,b,t)=>a+(b-a)*t;
 function texture(leg,rig,index){
  const hit=memory.get(leg.image);if(hit)return hit;
  const ctx=leg.image.getContext('2d',{willReadFrequently:true}),w=leg.image.width,end=Math.max(2,leg.cuff);
  const src=ctx.getImageData(0,0,w,end).data, out=imageCanvas(24,36),g=out.getContext('2d');
  const img=g.createImageData(24,36),fallback=rig.hem?[57,52,40]:[66,63,51];
  const samples=[];
  for(let y=0;y<end;y++){
   const center=mix((leg.x+w*.50)*.5,leg.x,end>1?y/(end-1):0),pts=[];
   for(let x=Math.max(0,Math.floor(center-w*.22));x<=Math.min(w-1,Math.ceil(center+w*.22));x++){
    const n=(y*w+x)*4;if(src[n+3]>185)pts.push(x);
   }
   if(pts.length<2)continue;
   samples.push({y,a:pts[Math.floor(pts.length*.09)],b:pts[Math.floor(pts.length*.91)]});
  }
  for(let row=0;row<36;row++){
   const q=samples[Math.min(samples.length-1,Math.floor(row/36*samples.length))];
   for(let col=0;col<24;col++){
    const k=(row*24+col)*4,pos=q?(q.y*w+Math.round(mix(q.a,q.b,col/23)))*4:-1;
    const edge=.86+.14*Math.sin(Math.PI*col/23);
    for(let i=0;i<3;i++)img.data[k+i]=edge*(pos>=0&&src[pos+3]>40?src[pos+i]:fallback[i]);
    img.data[k+3]=255;
   }
  }
  g.putImageData(img,0,0);out.dataset.legAtlas62=leg.image.dataset.legAtlas62;out.dataset.cloth62="original";
  memory.set(leg.image,out);return out;
 }
 function bone(c,A,B,w0,w1,img,sy,lines,depth){
  const dx=B[0]-A[0],dy=B[1]-A[1],l=Math.max(1,Math.hypot(dx,dy)),margin=.55;
  const s=Math.max(w0,w1);
  c.save();c.translate(...A);c.rotate(Math.atan2(dy,dx)-Math.PI/2);
  c.beginPath();c.moveTo(-w0/2,-margin);c.lineTo(w0/2,-margin);c.lineTo(w1/2,l+margin);
  c.lineTo(-w1/2,l+margin);c.closePath();c.clip();
  c.drawImage(img,0,sy,img.width,lines,-s/2,-margin,s,l+margin*2);
  if(depth){c.fillStyle='rgba(15,13,9,.16)';c.fillRect(-s/2,-margin,s,l+2*margin);}
  c.restore();
 }
 function draw(c,rig,sheet,model,body,flip){
  const ordered=[...model.feet].sort((a,b)=>a.planar[1]-b.planar[1]);
  for(let layer=0;layer<ordered.length;layer++){
   const f=ordered[layer],leg=sheet.legs[f.i],pts=f.visible;
   const shade=layer===0,tex=texture(leg,rig,f.i),base=model.h*(rig.hem?.101:.115);
   bone(c,pts.hip,pts.knee,base*1.07,base*.84,tex,0,20,shade);
   bone(c,pts.knee,pts.ankle,base*.84,base*.60,tex,16,20,shade);
   // Original rigid boot from the equipped sprite. Its sole pivot is the
   // exact debug dot; the cuff centre maps to the ankle solved above.
   const srcY=Math.max(0,leg.cuff-.5),qh=leg.image.height-srcY,span=Math.max(1,leg.sole-leg.cuff);
   const side=Math.abs(Math.cos(f.a))>.12?Math.sign(Math.cos(f.a)):flip;
   const ux=model.h/sheet.h*(.85+.15*Math.abs(Math.cos(f.a)));
   c.save();c.translate(...pts.sole);
   // Tip about the same registered sole point; the painted cuff still
   // lands on the ankle solved above, even at full push-off.
   c.transform(ux*side,0,(pts.sole[0]-pts.ankle[0])/span,(pts.sole[1]-pts.ankle[1])/span,0,0);
   c.drawImage(leg.image,0,srcY,leg.image.width,qh,-leg.x,srcY-leg.sole,leg.image.width,qh);
   c.restore();
  }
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
  }
  c.restore();
 }
 return Object.freeze({draw,debug,texture});
})();
