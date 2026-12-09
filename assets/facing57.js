'use strict';
// Facing lives on the ground plane, not in the sprite's mirror bit. This is
// the elevation of the character art, distinct from pathfinder tile coords.
const Facing57=(()=>{
 const depth=.56,ref=.66,pi=Math.PI,wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
 const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
 const angle=(axis)=>Math.atan2(axis[1]/depth,axis[0]);
 const axis=a=>[Math.cos(a),Math.sin(a)*depth];
 function view(a,side=1){
  const u=Math.cos(a),v=Math.sin(a);
  const direction=Math.abs(u)>.09?Math.sign(u):side;
  return {a,u,v,direction,width:.83+.27*Math.abs(v),rear:v<-.29,
   sector:(Math.round(a/(pi*.25))+8)%8};
 }
 function turn(state,wanted,now,run=0,calm=false){
  if(!state)return {a:wanted,now,side:view(wanted).direction};
  const dt=clamp((now-state.now)*.001,0,.048),delta=wrap(wanted-state.a);
  const rate=run>.45?10.4:12.8;
  const a=calm?wanted:wrap(state.a+clamp(delta,-rate*dt,rate*dt));
  return {a,now,side:view(a,state.side).direction};
 }
 // Screen-space projection of a stance offset as the actor changes bearing.
 function local(dx,dy,sourceSide,a){
  const from=sourceSide<0?pi-ref:ref,step=wrap(a-from),c=Math.cos(step),s=Math.sin(step);
  return [dx*c-dy/depth*s,(dx*s+dy/depth*c)*depth];
 }
 function idle(x,y,a,crouch=false){
  const d=axis(a);
  return {dir:d,dip:0,lean:0,active:0,phase:0,run:0,crouch:crouch?7:0,
   feet:[0,1].map(()=>({ground:[x,y],axis:d,planted:true,swing:0,lift:0}))};
 }
 return Object.freeze({depth,ref,wrap,angle,axis,view,turn,local,idle});
})();
if(typeof module==='object'&&module.exports)module.exports=Facing57;
