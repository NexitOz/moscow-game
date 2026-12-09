'use strict';
// Hand-authored, phase-aligned key poses for upper body locomotion. Use
// measured route velocity rather than a "run button pressed" animation flag.
const Motion59=(()=>{
 const clamp=(n,l=0,h=1)=>Math.max(l,Math.min(h,n));
 const mix=(a,b,t)=>a+(b-a)*t;
 const ease=t=>t*t*(3-2*t);
 // [shoulder arc, elbow flex, shoulder yaw, head stabilization].
 // One loop consists of the two opposite heel contacts used by the leg rig.
 const walk=Object.freeze([
  [-.175,.075,-.028,.018],[-.103,.091,-.019,.009],[.034,.112,.006,-.007],[.164,.146,.027,-.016],
  [.181,.119,.030,-.019],[.10,.087,.015,-.006],[-.046,.072,-.007,.008],[-.155,.068,-.024,.018]
 ]);
 const run=Object.freeze([
  [-.33,.364,-.062,.026],[-.229,.412,-.044,.018],[.053,.491,.010,-.006],[.334,.542,.058,-.024],
  [.373,.560,.064,-.029],[.205,.478,.041,-.015],[-.077,.395,-.009,.008],[-.282,.356,-.053,.026]
 ]);
 function sample(keys,phase){
  const p=((phase%1)+1)%1*keys.length,u=Math.floor(p),t=p-u;
  const a=keys[(u+keys.length-1)%keys.length],b=keys[u],c=keys[(u+1)%keys.length],d=keys[(u+2)%keys.length];
  const harmonic=(i)=>.5*((2*b[i])+(-a[i]+c[i])*t+
   (2*a[i]-5*b[i]+4*c[i]-d[i])*t*t+(-a[i]+3*b[i]-3*c[i]+d[i])*t*t*t);
  return [0,1,2,3].map(harmonic);
 }
 function weights(speed,active=1,crouch=false){
  const blend=ease(clamp((Math.abs(speed)-83)/77));
  const move=ease(clamp((Math.abs(speed)-4)/61))*ease(clamp(active))*(crouch?.65:1);
  return {idle:1-move,walk:move*(1-blend),run:move*blend,activity:move};
 }
 const carry=hand=>!hand?'free':['carbine','scatter','glow41','ray41'].includes(hand)?'long':'short';
 function pose({speed=0,phase=0,active=1,crouch=false,hand=null,bearing=null,calm=false,strideAmplitude=1}={}){
  const w=weights(speed,active,crouch),pr=phase*.5,stance=carry(hand),u=bearing?.u??1,v=bearing?.v??.5;
  const depth=mix(.29,1,clamp(Math.abs(u))),soft=calm?.40:1;
  const values=t=>{const a=sample(walk,t),b=sample(run,t);return a.map((v,i)=>w.walk*v+w.run*b[i]);};
  const arms=[0,1].map(i=>{
   // Each arm counter-swings against the leg on that side. The two
   // anatomical keys keep the exact phase under a walk-to-run crossfade.
   const [arc,flex]=values(pr+(i===0?0:.5));
   const free=stance==='free'?1:stance==='long'?.39:i===1?.63:1;
   // With a downward sleeve in source space, positive shoulder rotation
   // puts it behind the actor. On foot-0 contact (phase 1), its own arm
   // must sweep back and the opposite arm must be forward.
   return {angle:arc*depth*free*soft*strideAmplitude,
    bend:flex*mix(.66,1,depth)*free*soft*(.58+.42*strideAmplitude),
    depthY:-arc*v*.067*free*soft};
  });
  const [, ,twist,head]=values(pr);
  const axial=twist*soft,stabilize=head*soft;
  return {arms,weight:w,chest:axial*(.72+Math.abs(v)*.28),
   width:1+(.34*axial*v),head:stabilize-.43*axial,forward:(w.walk*.020+w.run*.079)*depth*soft,
   pace:w.run>.52?'run':w.walk>.06||w.run>.06?'walk':'idle'};
 }

 return Object.freeze({sample,weights,pose});
})();
if(typeof module==='object'&&module.exports)module.exports=Motion59;
