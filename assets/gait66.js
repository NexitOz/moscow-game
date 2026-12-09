'use strict';
// The grounded legs still own position and contacts. This is the visual
// upper-body choreography and orientation of the same equipped silhouette.
const Gait66=(()=>{
 const cap=(n,lo=0,hi=1)=>Math.max(lo,Math.min(hi,n));
 const fade=t=>{t=cap(t);return t*t*(3-2*t);};
 const mix=(a,b,t)=>a+(b-a)*t;
 const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
 const turnAmount=(heading)=>fade((Math.abs(wrap((heading.wanted??heading.a)-heading.a))-.12)/1.70);
 const turnTexture=v=>fade((-v-.035)/.56);
 // Allow the two arm layers to exchange depth only near a neutral arm
 // pose during a turn. In straight runs natural counter-swing continues.
 const pass=(v,u,turn)=>1-turn*Math.max(.90*(1-fade(Math.abs(v+.29)/.48)),.78*(1-fade(Math.abs(u)/.35)));
 // The source is four registered illustrations, not a fully rotated body.
 // Choose adjacent views on the same angle circle. Do not mirror a whole
 // painted silhouette instantaneously when a heading crosses the axis.
 const views=[
  [-Math.PI,'side',-1],[-2.34,'rear',-1],[-Math.PI*.50,'back',1],[-.83,'rear',1],[0,'side',1],
  [.68,'base',1],[Math.PI*.5,'front',1],[Math.PI-.68,'base',-1],[Math.PI,'side',-1]
 ];
 function portraits(a){
  const wanted=wrap(a);
  for(let i=1;i<views.length;i++){
   const from=views[i-1],to=views[i];
   if(wanted>to[0])continue;
   const mix=fade(((wanted-from[0])/(to[0]-from[0])-.24)/.52);
   if(mix<=1e-5)return [{name:from[1],flip:from[2],weight:1}];
   if(mix>=1-1e-5)return [{name:to[1],flip:to[2],weight:1}];
   return [{name:from[1],flip:from[2],weight:1-mix},{name:to[1],flip:to[2],weight:mix}];
  }
  return [{name:'side',flip:-1,weight:1}];
 }
 function upper(source,rig,pose,body,heading,hand){
  const turn=turnAmount(heading),weight=source.weight,bodyScale=pose.calm?.44:1;
  const proj=mix(body.straight66?.26:.55,1,Math.abs(body.u)),step=pose.step63??{},evt=rig.events;
  const [a,b]=rig.feet.map(f=>f.ankle),forward=(a[0]-b[0])*body.u+(a[1]-b[1])*body.v;
  // Do not clamp onto a fixed arm pose at the two extreme steps. A soft
  // saturation keeps the shoulder moving through the whole stride.
  const actual=Math.tanh(forward/(rig.h*.43));
  const stance=step.fromLeg===1?1:-1;
  const pathPhase=-stance*Math.cos(Math.PI*(step.phase??0));
  const counter=mix(actual,pathPhase,.15);
  const walk=weight.walk,run=weight.run;
  const turnGain=(1-turn*.71)*pass(body.v,body.u,turn),reach=bodyScale*proj*turnGain;
  const long=['carbine','scatter','glow41','ray41'].includes(hand);
  const mass=source.mass;
  source.structured66=true;
  for(let i=0;i<2;i++){
   const side=i===0?1:-1,carry=long?.50:hand&&i===1?.71:1;
   const f=source.arms[i],drive=side*counter;
   f.angle=drive*(walk*.245+run*.435)*reach*carry;
   f.bend=(walk*(.10-.027*drive)+run*(.73-.16*drive))*carry*bodyScale*mix(.68,1,turnGain);
   f.depthY=0;
  }
  // Draw a rigid torso from the solved pelvis. Loading eases the forward
  // lean; push returns it. Do not deform a garment when the root turns.
  source.chest=-counter*(walk*.024+run*.032)*reach;
  source.width=1;
  source.forward=bodyScale*proj*(walk*.021+run*(.148+.048*evt.push-.049*evt.load))*(1-turn*.50);
  if(body.continuous68){
   // Pitch along actual screen travel, never along the selected mirror.
   // Broad fore/aft views cannot show pitch as a full sideways bend.
   source.forward=bodyScale*(walk*.021+run*(.126+.036*evt.push-.036*evt.load))*body.u*body.visualFlip*(1-turn*.58);
  }else if(body.straight66)source.forward*=body.u;
  source.head=cap(-source.forward*.27+(mass?.head??0)*.32,-.049,.049);
  sourcesMass(source,mass,turn);
  return source;
 }
 function sourcesMass(source,mass,turn){
  if(!mass)return;
  source.mass={...mass,pitch:cap(mass.pitch,-.084,.084)*mix(.48,.25,turn),head:0,depth:0,
   shoulders:[{x:0,y:0},{x:0,y:0}]};
 }
 return Object.freeze({upper,turnAmount,turnTexture,pass,portraits});
})();
if(typeof module==='object'&&module.exports)module.exports=Gait66;
