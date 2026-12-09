'use strict';
// Pixel-distance contact schedule. Walking and running share world-space anchors
// so a second tap changes momentum, not the current placement of either foot.
const Locomotion53=(()=>{
 const speeds=Object.freeze({walk:92,run:163,tired:68,tactical:112,crouch:79});
 const step=33;
 const clamp=(n,lo=0,hi=1)=>Math.max(lo,Math.min(hi,n));
 const mix=(a,b,t)=>a+(b-a)*t;
 const ease=t=>t*t*(3-2*t);
 function path(from,steps,project){
  const tiles=[from,...steps],points=tiles.map(t=>project(...t)),ends=[0];
  for(let i=1;i<points.length;i++){
   const [u,v]=points[i-1],[x,y]=points[i];ends.push(ends.at(-1)+Math.hypot(u-x,v-y));
  }
  const total=ends.at(-1),count=Math.max(2,Math.round(total/step)+1),stride=total/(count-.96);
  const contacts=[],legs=[[],[]];
  if(total>0)for(let i=0;i<count;i++){
   const land=i===count-1?total:(i+.48)*stride;
   const at=i>=count-2?total:Math.min(total,land+.54*stride);
   const from=legs[i%2].at(-1)?.at??0;
   // Swing finishes before the other sole leaves the ground, including close-out steps.
   const takeoff=Math.max(contacts.at(-1)?.land??0,land-.78*stride);
   const foot={side:i%2,takeoff,land,from,at};
   contacts.push(foot);legs[foot.side].push(foot);
  }
  return {tiles,points,ends,total,stride,contacts,legs};
 }
 function sample(p,d){
  if(p.total<=0)return {xy:p.points[0],tile:p.tiles[0],unit:[1,0],at:0,frac:0};
  const n=clamp(d,0,p.total);let at=1;
  while(at<p.ends.length-1&&p.ends[at]<n)at++;
  const dist=p.ends[at]-p.ends[at-1]||1,f=(n-p.ends[at-1])/dist;
  const [a,b]=p.points[at-1],[c,e]=p.points[at];
  const [i,j]=p.tiles[at-1],[u,v]=p.tiles[at];
  return {xy:[mix(a,c,f),mix(b,e,f)],tile:[mix(i,u,f),mix(j,v,f)],unit:[(c-a)/dist,(e-b)/dist],at,frac:f};
 }
 function start(from,steps,project,now,mode){
  return {rail:path(from,steps,project),from,steps,draw:from,start:now,clock:now,mode,speed:speeds[mode]*.52,runMix:mode==='run'?.25:0,distance:0,done:0,sounded:0};
 }
 function advance(m,now,mode=m.mode){
  const dt=Math.max(0,now-m.clock)*.001;
  m.clock=now;m.mode=mode;
  const goal=speeds[mode]*mix(.34,1,ease(clamp((m.rail.total-m.distance)/34)));
  const response=1-Math.exp(-dt*12.5),end=m.speed+(goal-m.speed)*response;
  m.distance=clamp(m.distance+goal*dt+(m.speed-end)/12.5,0,m.rail.total);
  m.speed=end;
  m.runMix+=((mode==='run'?1:0)-m.runMix)*(1-Math.exp(-dt*9));
  return sample(m.rail,m.distance);
 }
 function changed(a,b){
  return !!a&&a.zone===b.zone&&b.at-a.at<=385&&b.at>=a.at&&
    (a.key===b.key||Math.hypot(a.x-b.x,a.y-b.y)<=27);
 }
 function direction(rail,n,window=13){
  const a=sample(rail,n-window).xy,b=sample(rail,n+window).xy;
  const x=b[0]-a[0],y=b[1]-a[1],l=Math.hypot(x,y);
  return l>.01?[x/l,y/l]:sample(rail,n).unit;
 }
 function countContacts(rail,d){
  let i=0;
  while(i<rail.contacts.length&&rail.contacts[i].land<=d+1e-5)i++;
  return i;
 }
 function stance(rail,d,mode='walk',calm=false,runMix=mode==='run'?1:0){
  const n=clamp(d,0,rail.total),root=sample(rail,n),dir=direction(rail,n);
  const active=ease(clamp(n/17))*ease(clamp((rail.total-n)/19));
  const run=clamp(runMix),tired=mode==='tired',crouch=mode==='crouch';
  const foot=(side)=>{
   let anchor=0;
   for(const f of rail.legs[side]){
    if(n>=f.land){anchor=f.at;continue;}
    if(n<=f.takeoff)break;
    const t=clamp((n-f.takeoff)/Math.max(.001,f.land-f.takeoff));
    // Follow the polyline. Interpolating screen XY would cut the inside of a corner.
    const position=mix(f.from,f.at,ease(t));
    const profile=Math.pow(Math.sin(Math.PI*t),1.25);
    const height=(crouch?4.1:tired?4.4:5.8)+run*4.1;
    return {ground:sample(rail,position).xy,axis:direction(rail,position),lift:profile*height*(calm?.43:1),planted:false,swing:t};
   }
   return {ground:sample(rail,anchor).xy,axis:direction(rail,anchor),lift:0,planted:true,swing:0};
  };
  const last=countContacts(rail,n),before=rail.contacts[last-1]?.land??0,after=rail.contacts[last]?.land??rail.total;
  const f=clamp((n-before)/Math.max(.001,after-before));
  const load=Math.cos(f*Math.PI*2)*.5+.5;
  return {root:root.xy,dir,feet:[foot(0),foot(1)],dip:calm?0:active*(load*(1.15+1.85*run)-run*.8),
   lean:calm?0:active*(tired?.055:.023+.10*run),
   crouch:crouch?7:0,active,run,phase:last+f};
 }
 return Object.freeze({speeds,step,path,sample,start,advance,changed,stance,countContacts,direction});
})();
if(typeof module==='object'&&module.exports)module.exports=Locomotion53;
