'use strict';
// Route velocity and cadence use ground-plane units. The isometric projection
// belongs to drawing: a slope on screen is not a longer/shorter human stride.
const Locomotion53=(()=>{
 const plane=.56;
 const speeds=Object.freeze({walk:89,run:169,tired:68,tactical:113,crouch:79});
 const lengths=Object.freeze({walk:34,run:44,tired:30,tactical:35,crouch:29});
 const step=lengths.walk;
 const clamp=(n,lo=0,hi=1)=>Math.max(lo,Math.min(hi,n));
 const mix=(a,b,t)=>a+(b-a)*t;
 const ease=t=>t*t*(3-2*t);
 const distance=(ax,ay,bx,by)=>Math.hypot(bx-ax,(by-ay)/plane);
 function configure(rail,mode,keep=[]){
  const first=keep.at(-1)?.land??0,remain=rail.total-first,nominal=lengths[mode]||lengths.walk;
  const contacts=[...keep],legs=[[],[]];
  for(const f of keep)legs[f.side].push(f);
  const count=Math.max(2,Math.round(remain/nominal)+1),stride=remain/(count-(keep.length?.78:.93));
  const lead=mode==='run'?.43:.47,hold=mode==='run'?.052:mode==='tired'?.22:mode==='crouch'?.20:.16;
  if(remain>0)for(let j=0;j<count;j++){
   const k=contacts.length,side=(k+(rail.seed?.first??0))%2,previous=contacts.at(-1);
   const land=j===count-1?rail.total:Math.min(rail.total,first+(j+(keep.length?.74:.51))*stride);
   const at=j>=count-2?rail.total:Math.min(rail.total,land+lead*stride);
   const from=legs[side].at(-1)?.at??0;
   const last=previous?.land??first;
   // The next heel strikes before the trailing foot leaves the floor.
   // Brisk running has much less overlap than a slow/tired walking step.
   const airborne=mode==='run'&&k>1&&last>52&&rail.total-land>38&&stride>33&&cornerFactor(rail,last,1)>.94;
   const lifted=rail.seed&&k===0&&!rail.seed.feet[side]?.planted;
   const takeoff=previous?last+(airborne?-stride*.195:Math.min((land-last)*.28,stride*hold)):lifted?0:Math.max(0,land*.08);

   const foot={side,takeoff,land,from,at};
   contacts.push(foot);legs[foot.side].push(foot);
  }
  rail.contacts=contacts;rail.legs=legs;rail.stride=stride;rail.mode=mode;return rail;
 }
 function path(from,steps,project,mode='walk',startAxis=null,seed=null){
  const tiles=[from,...steps],points=tiles.map(t=>project(...t)),ends=[0],units=[];
  for(let i=1;i<points.length;i++){
   const [u,v]=points[i-1],[x,y]=points[i],d=distance(u,v,x,y);
   ends.push(ends.at(-1)+d);units.push(d?[(x-u)/d,(y-v)/(d*plane)]:[1,0]);
  }
  return configure({tiles,points,ends,units,total:ends.at(-1),startAxis,seed},mode);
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
 function start(from,steps,project,now,mode,startAxis=null,seed=null){
  return {rail:path(from,steps,project,mode,startAxis,seed),from,steps,draw:from,start:now,clock:now,mode,
   speed:0,runMix:mode==='run'?.24:0,distance:0,done:0,sounded:0};
 }
 function cornerFactor(rail,d,run=0){
  const sm=sample(rail,d),a=sm.at-1,here=rail.units[a];if(!here)return 1;
  const dot=(u,v)=>clamp(u[0]*v[0]+u[1]*v[1],-1,1);
  let cost=0;
  if(rail.units[a+1])cost=Math.max(cost,(1-dot(here,rail.units[a+1]))*.5*ease(clamp(1-(rail.ends[a+1]-d)/(28+run*12))));
  if(rail.units[a-1])cost=Math.max(cost,(1-dot(here,rail.units[a-1]))*.5*ease(clamp(1-(d-rail.ends[a])/(15+run*7))));
  return 1-cost*(.35+.24*run);
 }
 function retune(rail,d,mode){
  if(rail.mode===mode||rail.pendingMode===mode)return;
  rail.pendingMode=mode;
  // Retain every committed contact and one upcoming landing, so neither the
  // supporting sole nor the leg already swinging changes course on a retap.
  let count=countContacts(rail,d);
  while(rail.contacts[count]?.takeoff<=d)count++;
  count=Math.min(rail.contacts.length,count+1);
  const keep=rail.contacts.slice(0,count);
  if(rail.total-(keep.at(-1)?.land??0)>(lengths[mode]||step)*1.45)configure(rail,mode,keep);
 }
 function advance(m,now,mode=m.mode){
  const dt=clamp((now-m.clock)*.001,0,.05);
  m.clock=now;m.mode=mode;
  retune(m.rail,m.distance,mode);
  // The controller advances only along the verified chain of cells.
  // Turn/look-ahead belong to rendering; they never steer into a wall.
  const accel=750,brake=405;
  for(let left=dt;left>1e-7;){
   const h=Math.min(left,1/120),remain=m.rail.total-m.distance;
   left-=h;
   if(remain<1e-7){m.distance=m.rail.total;m.speed=0;break;}
   const top=speeds[mode]*cornerFactor(m.rail,m.distance,m.runMix);
   const goal=Math.min(top,Math.sqrt(2*brake*remain));
   const next=m.speed+clamp(goal-m.speed,-brake*h,accel*h);
   // Integrate within the endpoint braking curve. If frame duration
   // straddles arrival, all remaining time is spent stationary.
   const stop=Math.max(0,Math.sqrt(remain)-Math.sqrt(brake/2)*h)**2;
   const progress=Math.min(remain-stop,(m.speed+next)*.5*h);
   const after=remain-progress;
   m.distance=m.rail.total-after;
   m.speed=Math.min(next,Math.sqrt(2*brake*after));
  }
  m.runMix+=((mode==='run'?1:0)-m.runMix)*(1-Math.exp(-dt*8.6));
  return sample(m.rail,m.distance);
 }
 function changed(a,b){
  return !!a&&a.zone===b.zone&&b.at-a.at<=385&&b.at>=a.at&&
    (a.key===b.key||Math.hypot(a.x-b.x,a.y-b.y)<=27);
 }
 function direction(rail,n,window=17){
  const a=sample(rail,n-window).xy,b=sample(rail,n+window).xy;
  const x=b[0]-a[0],y=b[1]-a[1],l=Math.hypot(x,y);
  return l>.01?[x/l,y/l]:sample(rail,n).unit;
 }
 const footAxis=(rail,d)=>d<=0&&rail.startAxis?rail.startAxis:direction(rail,d,12);
 function countContacts(rail,d){
  let i=0;
  while(i<rail.contacts.length&&rail.contacts[i].land<=d+1e-5)i++;
  return i;
 }
 function stance(rail,d,mode='walk',calm=false,runMix=mode==='run'?1:0){
  const n=clamp(d,0,rail.total),root=sample(rail,n),dir=direction(rail,n);
  const e=ease(clamp(n/17)),active=mix(rail.seed?.active??0,1,e)*ease(clamp((rail.total-n)/23));
  const run=clamp(runMix),tired=mode==='tired',crouch=mode==='crouch';
  const foot=(side)=>{
   const seed=rail.seed?.feet?.[side];
   let anchor=0,landed=null,following=null;
   for(const f of rail.legs[side]){
    if(n>=f.land){anchor=f.at;landed=f;continue;}
    following=f;
    if(n<=f.takeoff)break;
    const t=clamp((n-f.takeoff)/Math.max(.001,f.land-f.takeoff));
    // Toe leaves the floor, draws a low arc over the path, and extends
    // before contact. The two easing ends are also zero-velocity joins.
    const sweep=mix(ease(t),t*t*t*(t*(6*t-15)+10),.28);
    const position=mix(f.from,f.at,sweep);
    const profile=Math.pow(Math.sin(Math.PI*t),1.52)*(1.10-.22*t);
    const height=(crouch?3.7:tired?3.9:4.7)+run*3.70;
    const origin=sample(rail,0).xy,target=sample(rail,position).xy;
    const ground=!landed&&seed?target.map((v,i)=>v+(seed.ground[i]-origin[i])*(1-sweep)):target;
    const liftSeed=!landed&&seed&&!seed.planted?{swing:seed.swing,run:rail.seed.run||0,factor:Math.cos(Math.PI*.5*clamp(t))**4}:null;
    const a=footAxis(rail,position);
    const blendAxis=!landed&&seed?t=>{
     const src=Math.atan2(seed.axis[1]/plane,seed.axis[0]),end=Math.atan2(a[1]/plane,a[0]);
     const diff=Math.atan2(Math.sin(end-src),Math.cos(end-src)),ang=src+diff*t;
     return [Math.cos(ang),Math.sin(ang)*plane];
    }:null;
    return {ground,axis:blendAxis?blendAxis(sweep):a,
     lift:profile*height*(calm?.43:1),liftSeed,planted:false,swing:t,window:f.land,
     floor69:{lifted:true,t,depart:!!landed||!!seed?.floor69?.landed},
     roll:calm?0:(f.from>0?(.15+run*.07)*(1-ease(clamp(t/.29))):0)+Math.sin(2*Math.PI*t)*(.11+run*.08)};
   }
   const progress=landed&&following?clamp((n-landed.land)/Math.max(.001,following.takeoff-landed.land)):0;
   // Slope of the boot around its contact. The planted floor point is not
   // advanced along the path again when the heel comes up.
   const roll=landed&&following&&!calm ? (.15+run*.07)*ease(clamp((progress-.64)/.36)) : 0;
   const carried=!landed&&seed;
   const holdEnd=following?.takeoff??Math.min(rail.total,(landed?.land??0)+rail.stride*.68);
   const rollProgress=landed?clamp((n-landed.land)/Math.max(.001,holdEnd-landed.land)):0;
   return {ground:carried?carried.ground:sample(rail,anchor).xy,axis:carried?carried.axis:footAxis(rail,anchor),
    lift:0,planted:carried?carried.planted:true,swing:carried?carried.swing:0,window:landed?.land??seed?.window??0,roll,
    floor69:{lifted:!!(carried&&!carried.planted),landed:!!landed,release:!!following,t:rollProgress,
     previous:carried?.floor69&&e<1?{...carried.floor69,previous:null,run:rail.seed.run,gain:rail.seed.active??1}:null,
     settle:e}};

  };
  const last=countContacts(rail,n),before=rail.contacts[last-1]?.land??0,after=rail.contacts[last]?.land??rail.total;
  const gap=Math.max(.001,after-before),f=clamp((n-before)/gap);
  const release=rail.contacts[last+1]?.takeoff;
  const takeoff=Number.isFinite(release)&&release<after&&release>before?(release-before)/gap:null;
  const heldUntil=rail.contacts[last]?.takeoff;
  const overlap=last>0&&heldUntil>before&&heldUntil<=after?(heldUntil-before)/gap:null;
  const feet=[foot(0),foot(1)],accepted=rail.contacts[last-1]?.side??(1-(rail.seed?.first??0));
  const transfer=ease(clamp(f/(.29-run*.10)));
  const loading=1-Math.sin(Math.PI*f);
  const support=feet[0].planted&&feet[1].planted?mix(1-accepted,accepted,transfer):feet[0].planted?0:feet[1].planted?1:.5;
  const weight=[mix(feet[0].ground[0],feet[1].ground[0],support)-root.xy[0],mix(feet[0].ground[1],feet[1].ground[1],support)-root.xy[1]];
  return {root:root.xy,dir,feet,weight,support,tired,step63:{phase:f,takeoff,overlap,landings:last,fromLeg:accepted,toLeg:rail.contacts[last]?.side??accepted},flight:feet.every(f=>!f.planted),distance:n+(rail.seed?.distance??0),dip:calm?0:active*(loading*(1.9+1.15*run)-run*.35),
   lean:calm?0:active*(tired?.058:.028+.113*run),
   sway:calm?0:(support-.5)*active*(crouch?2.2:3.3-run*.90),push:calm?0:active*(.26+run*.82)*Math.sin(Math.PI*f),
   crouch:crouch?7:0,active,run,phase:(rail.seed?.phase??rail.seed?.first??0)+last+f};
 }
 return Object.freeze({speeds,lengths,plane,step,path,sample,start,advance,changed,stance,countContacts,direction,cornerFactor});
})();
if(typeof module==='object'&&module.exports)module.exports=Locomotion53;
