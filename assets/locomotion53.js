'use strict';
// Movement is clocked in native scene pixels, not in grid cells or animation frames.
const Locomotion53=(()=>{
 const speeds=Object.freeze({walk:123,run:220,tired:89,tactical:154,crouch:107});
 const step=46,duty=.61;
 const clamp=(n,lo=0,hi=1)=>Math.max(lo,Math.min(hi,n));
 const mix=(a,b,t)=>a+(b-a)*t;
 const ease=t=>t*t*(3-2*t);
 function path(from,steps,project){
  const tiles=[from,...steps],points=tiles.map(t=>project(...t)),ends=[0];
  for(let i=1;i<points.length;i++){
   const [u,v]=points[i-1],[x,y]=points[i];ends.push(ends.at(-1)+Math.hypot(u-x,v-y));
  }
  const total=ends.at(-1),count=Math.max(2,Math.round(total/step));
  return {tiles,points,ends,total,stride:total/count};
 }
 function sample(p,d){
  const n=clamp(d,0,p.total);let at=1;
  while(at<p.ends.length-1&&p.ends[at]<n)at++;
  const dist=p.ends[at]-p.ends[at-1]||1,f=(n-p.ends[at-1])/dist;
  const [a,b]=p.points[at-1],[c,e]=p.points[at];
  const [i,j]=p.tiles[at-1],[u,v]=p.tiles[at];
  return {xy:[mix(a,c,f),mix(b,e,f)],tile:[mix(i,u,f),mix(j,v,f)],unit:[(c-a)/dist,(e-b)/dist],at,frac:f};
 }
 function start(from,steps,project,now,mode){
  return {rail:path(from,steps,project),from,steps,draw:from,start:now,clock:now,mode,speed:speeds[mode],distance:0,done:0,sounded:0};
 }
 function advance(m,now,mode=m.mode){
  const dt=Math.max(0,now-m.clock)*.001;
  m.clock=now;m.mode=mode;
  // Analytic short acceleration gives double taps continuity even when the camera moves.
  const goal=speeds[mode]*clamp(.39+(m.rail.total-m.distance)/28,.39,1),end=goal+(m.speed-goal)*Math.exp(-dt*12.5);
  m.distance=clamp(m.distance+goal*dt+(m.speed-end)/12.5,0,m.rail.total);
  m.speed=end;
  return sample(m.rail,m.distance);
 }
 function changed(a,b){
  return !!a&&a.zone===b.zone&&b.at-a.at<=385&&b.at>=a.at&&
    (a.key===b.key||Math.hypot(a.x-b.x,a.y-b.y)<=27);
 }
 function stance(rail,d,mode='walk',calm=false){
  const n=clamp(d,0,rail.total),root=sample(rail,n);
  const energy=mode==='run'?1:mode==='tired'?.22:mode==='crouch'?.24:.48;
  const active=Math.min(1,n/16,(rail.total-n)/17);
  const step=rail.stride,cycle=step*2,toeLead=cycle*.25;
  const foot=(side)=>{
   const offset=side===0?0:step,k=Math.floor((n-offset)/cycle)*cycle+offset;
   const q=(n-k)/cycle, t=clamp((q-duty)/(1-duty)),planted=q<=duty||n===rail.total;
   const anchor=a=>sample(rail,a>=rail.total-.001?rail.total:a>=rail.total-step-.001?rail.total-.082*step:a+toeLead*clamp(a/step)).xy;
   const a=anchor(k),b=anchor(k+cycle),a0=planted?0:ease(t);
   const p=[mix(a[0],b[0],a0),mix(a[1],b[1],a0)];
   // The support foot stays fixed in world coordinates through turns. Near the end,
   // the free leg finishes landing alongside the actor rather than reaching beyond the goal.
   const swing=calm?.58:1;
   const lift=planted?0:Math.pow(Math.sin(Math.PI*t),1.25)*(5+energy*14)*active*swing;
   return {ground:n===rail.total?root.xy:p,lift,planted,swing:t};
  };
  const nudge=calm?0:active*(mode==='run'?2.15:1.55);
  const compression=Math.max(0,Math.sin(n/step*Math.PI*2));
  return {root:root.xy,dir:root.unit,feet:[foot(0),foot(1)],dip:nudge*compression,
   lean:calm?0:active*(mode==='run'?.14:mode==='tired'?.07:.038),
   crouch:mode==='crouch'?9:0,active,run:mode==='run'};
 }
 return Object.freeze({speeds,step,path,sample,start,advance,changed,stance});
})();
if(typeof module==='object'&&module.exports)module.exports=Locomotion53;
