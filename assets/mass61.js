'use strict';
// Visual response to route velocity. No forces are fed back into grid position,
// and none of these offsets can translate or detach a planted boot.
const Mass61=(()=>{
 const clamp=(n,lo=0,hi=1)=>Math.max(lo,Math.min(hi,n));
 const ease=t=>t*t*(3-2*t);
 const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
 const amplitude=speed=>.25+.75*ease(clamp(speed/169));
 // A bounded critically damped-looking pulse: first momentum catches up,
 // then a much smaller return; exactly neutral at 260 ms.
 function settle(elapsed){
  const t=clamp(elapsed/.26);
  if(t===0||t===1)return 0;
  return Math.sin(2*Math.PI*t)*Math.exp(-4.4*t)*Math.sin(Math.PI*t)*2.1;
 }
 function step(prior,speed,heading,now,moving,calm=false){
  const prev=prior&&now-prior.now<230?prior:null;
  const dt=prev?clamp((now-prev.now)/1000,0,.05):1/60;
  const peak=moving?Math.max(prev?.moving?prev.peak:0,speed):prev?.peak??0;
  const stop=moving?null:prev?.moving&&peak>19?now:prev?.stop??null;
  const settling=!moving&&stop!==null&&now-stop<260;
  const dv=speed-(prev?.speed??0);
  const accel=dt>0?clamp(dv/dt,-850,850):prev?.accel??0;
  const kick=clamp(accel/750,-1,1);
  const target=moving?kick*(kick<0?.102:.158):0;
  const pitch=(prev?.pitch??0)+(target-(prev?.pitch??0))*(1-Math.exp(-dt/(moving?.056:.05)));
  const a=prev?.headYaw??heading;
  const headYaw=wrap(a+wrap(heading-a)*(1-Math.exp(-dt/.031)));
  const headLag=clamp(wrap(headYaw-heading),-.13,.13);
  const rest=settling?settle((now-stop)/1000)*clamp(peak/112,.26,1):0;
  return {now,speed,heading,moving,accel,peak,stop,headYaw,pitch,settling,
   pose:calm?null:{pitch:pitch+rest*.067,turnLag:headLag,activity:settling?Math.max(.006,Math.abs(rest)*.17,Math.abs(pitch)*1.5):moving?Math.abs(pitch)*.67:0}};
 }
 function upper({mass,phase,speed,bearing,flip,hand,calm}){
  if(!mass||calm)return {pitch:0,head:0,depth:0,activity:0,shoulders:[{x:0,y:0},{x:0,y:0}]};
  const u=bearing?.u??1,v=bearing?.v??0;
  const twist=Math.cos(phase*Math.PI)*amplitude(speed)*ease(clamp(speed/46))*(hand?.76:1);
  const shoulders=[1,-1].map(side=>({x:side*twist*u*flip*.0175,y:side*twist*v*.0075}));
  return {pitch:mass.pitch*u*flip,head:(-.46*mass.pitch*u+.44*mass.turnLag)*flip,
   depth:mass.pitch*v*.135,activity:mass.activity,shoulders};
 }
 return Object.freeze({step,settle,amplitude,upper});
})();
if(typeof module==='object'&&module.exports)module.exports=Mass61;
