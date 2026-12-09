'use strict';
// Expressive gait is layered over the grounded 0.62 rig. Events are read
// from that rig's contact cycle; this code never edits a contact or path.
const Stride63=(()=>{
 const cap=(n,lo=0,hi=1)=>Math.max(lo,Math.min(hi,n));
 const mix=(a,b,t)=>a+(b-a)*t,ease=t=>t*t*(3-2*t);
 function events(step,speed,run,calm=false){
  const u=cap(step?.phase??0), lift=step?.takeoff, marks=step?.landings??0;
  const power=ease(cap((speed-94)/61))*cap(run);
  const loaded=marks>0?Math.sin(Math.PI*cap(u/.31))**1.25:0;
  const hasAir=Number.isFinite(lift)&&lift<1;
  const f=hasAir?cap((u-lift)/Math.max(.001,1-lift)):0;
  const give=hasAir?ease(cap((u-(lift-.27))/.27)):ease(cap((u-.62)/.28))*(1-ease(cap((u-.91)/.09)));
  const air=hasAir&&u>=lift;
  // At takeoff the pelvis is already rising. Both ends of the aerial
  // curve agree with the surrounding poses; landing then compresses.
  const up=air?.014*(1-f)+.046*4*f*(1-f):.014*give;
  const gain=calm?.53:1;
  return {power,flight:air,progress:f,
   rise:power*(up-.031*loaded)*gain,
   lift:power*(air?(.016*Math.sin(Math.PI*f)):0)*gain,
   push:power*give*(air?1-f:1),load:power*loaded};
 }
 // Difference in the two ankle positions relative to heading, measured
 // after IK, not a second oscillator disconnected from the actual step.
 function lead(feet,front,h){
  const drive=(feet[0][0]-feet[1][0])*front[0]+(feet[0][1]-feet[1][1])*front[1];
  return cap(drive/(h*.35),-1,1);
 }
 function upper(motion,rig,pose,bearing,flip,hand){
  const b=rig.events,run=b.power,turn=rig.lead;
  const depth=mix(.35,1,Math.abs(bearing.u)),long=['carbine','scatter','glow41','ray41'].includes(hand);
  const quiet=pose.calm?.62:1;
  for(let i=0;i<2;i++){
   const counter=turn*(i===0?1:-1), carry=long?.62:hand&&i===1?.79:1, arm=motion.arms[i];
   // In source space a positive shoulder angle sends a hanging arm back.
   arm.angle=mix(arm.angle,counter*.52*depth*carry*quiet,run);
   arm.bend=mix(arm.bend,(.93-.21*counter)*carry*quiet,run);
   arm.depthY+=counter*bearing.v*.018*run*quiet;
  }
  // Opposite axial signals in the pelvis and shoulders. The pitch stays
  // forward in a run, deepens under push and recovers on the landing.
  motion.chest=mix(motion.chest,-turn*.103*depth*quiet,run);
  motion.forward+=run*(.114+.052*b.push-.029*b.load)*depth*quiet;
  motion.width*=1-.031*run*Math.abs(turn)*Math.abs(bearing.v);
  return motion;
 }
 // Delayed tail of the same coat image; shoulders never wait on cloth.
 function cloth(prev,{now,lead,speed,run,bearing,calm}){
  const dt=prev?cap((now-prev.now)/1000,0,.06):1/60;
  const v=ease(cap(speed/143)), gain=calm?.36:1;
  const goalX=(-lead*mix(.013,.029,run)-.014*run)*v*gain;
  const goalY=(.008*lead*bearing.v-.005*run)*v*gain;
  const a=1-Math.exp(-dt/.097);
  return {now,x:mix(prev?.x??0,goalX,a),y:mix(prev?.y??0,goalY,a),goalX,goalY};
 }
 return Object.freeze({events,lead,upper,cloth});
})();
if(typeof module==='object'&&module.exports)module.exports=Stride63;
