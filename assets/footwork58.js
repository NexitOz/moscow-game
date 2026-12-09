'use strict';
// Foot IK for the 2-D textured rig. The contact is solved first; the hip
// and knee follow it. Project the pressure point independently of body yaw.
const Footwork58=(()=>{
 const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
 const mix=(a,b,t)=>a+(b-a)*t;
 function support(ground,offset,contains){
  for(const ratio of [1,.68,.38,0]){
   const x=ground[0]+offset[0]*ratio,y=ground[1]+offset[1]*ratio;
   if(!contains||contains(x,y))return [x,y];
  }
  return ground;
 }
 function bend(hx,hy,ax,ay,upper,lower,sign){
  const u=ax-hx,v=ay-hy,d=Math.hypot(u,v)||.00001;
  // Reach beyond both joint segments by unbending, not by jumping the sole.
  // Some isometric directions are foreshortened, so the joint can extend
  // all the way without the extra length being rendered as a second leg.
  const length=clamp(d,Math.abs(upper-lower)+.0001,upper+lower-.0001);
  const a=clamp((length*length+upper*upper-lower*lower)/(2*length),0,length);
  const fold=Math.sqrt(Math.max(0,upper*upper-a*a))*sign;
  return {x:hx+u/d*a+v/d*fold,y:hy+v/d*a-u/d*fold,reach:d,fold};
 }
 function joint(hipX,ankleX,cuff,dx,dy,axis,run,hem,height,amplitude=1){
  const span=Math.hypot(ankleX-hipX,cuff);
  const upper=span*.549,lower=span*.471;
  const polarity=axis.u<0?-1:1;
  const rest=bend(hipX,0,ankleX,cuff,upper,lower,polarity);
  const live=bend(hipX,0,ankleX+dx,cuff+dy,upper,lower,polarity);
  const legMotion=clamp(.39+.61*Math.abs(axis.u),0,1)*amplitude;
  const k=.54,maxX=(hem?.026:.067)*height,maxY=Math.max(1,cuff*.24);
  const px=k*dx+clamp((live.x-rest.x-k*dx)*legMotion,-maxX,maxX);
  const py=clamp(k*dy+clamp((live.y-rest.y-k*dy)*(.65+.25*run)*amplitude,-maxY,maxY),
   -.38*cuff,Math.max(-.37*cuff,.16*cuff+dy));
  // The maximum joint curve is bounded; torso/hem hides the rest of the leg.
  const shift=t=>t<=k?[mix(0,px,t/k),mix(0,py,t/k)]:[mix(px,dx,(t-k)/(1-k)),mix(py,dy,(t-k)/(1-k))];
  return {shift,px,py,hinge:k,rest,live};
 }
 return Object.freeze({support,bend,joint});
})();
if(typeof module==='object'&&module.exports)module.exports=Footwork58;
