'use strict';
// Registered hero proportions: the body rotates in depth; the body type
// and wardrobe don't change. Source landmarks measured on the owned art.
const BodyTurn77=(()=>{
 const clamp=(n,l,h)=>Math.max(l,Math.min(h,n));
 const smooth=t=>{t=clamp(t,0,1);return t*t*(3-2*t);};
 const mix=(a,b,t)=>a+(b-a)*t;
 const extent=(v,ratio)=>Math.hypot(ratio*Math.sqrt(Math.max(0,1-v*v)),v);
 const chosen=(k)=>Object.hasOwn(stock,k);
 // [belt centre, crown centre at .105H, crown width front, rear, anatomical target width].
 const stock=Object.freeze({
  wanderer:[61.1,72.5,38,33,41],
  bodylean:[54.5,67.5,36,26,38],
  bodymiddle:[61,73,59,33,48],
  bodyheavy:[70.5,83,57,50,53],
  coated:[64,70,44,35,43],
  bodycoat:[81,91,63,53,57]
 });
 // Shoulder and belt measurements are in source pixels (all sheets 340px
 // high). The final shoulder is one projection of a common body, not
 // one shrink factor on one drawing and another on the next drawing.
 const regular={
  base:[61,113,73,59],
  side:[60,69,67,47],
  front:[64.5,79,64,23],
  rear:[67.5,103,67.5,32],
  back:[67.5,103,67.5,32]
 };
 const coats={
  coated:{span:[44,44,44,44,44,44,44,44,44,44,44,42,40,37,34,32,32,31,30,29,29,29,28,29,30,32,32,33,34,34,34,34,34,35,35,35,35],
   center:[70,70,70,70,70,70,70,70,70,70,70,70,70,70,70,71,71,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72]},
  bodycoat:{span:[63,63,63,63,63,63,63,63,63,63,63,63,61,57,53,50,47,45,44,44,43,43,43,43,45,47,48,49,51,52,53,53,53,53,53,53,53],
   center:[91,91,91,91,91,91,91,91,91,91,91,91,91,90,90,90,90,91,92,91,92,92,92,92,92,92,92,92,92,92,92,92,92,92,92,92,92]}
 };
 const width=(key,v)=>{
  // Keep the relative proportions of lean / medium / heavy at our usual
  // three-quarter view. The side has real chest depth; the front is wider.
  const k=key==='bodyheavy'||key==='bodycoat'?.82:.77;
  return extent(v,k)/extent(Math.sin(.68),k);
 };
 function bridge(key,body){
  if(key!=='bodylean'&&key!=='bodyheavy'&&key!=='wanderer')return null;
  if(Math.abs(body.u)>=.26)return null;
  const w=smooth((body.u+.26)/.52);
  return [{name:'stock',flip:-1,weight:1-w},{name:'stock',flip:1,weight:w}];
 }
 function fit(key,name,bearing,flip,chartIndex){
  if(!chosen(key))return null;
  const [belt,crown,f,b,target]=stock[key],a=Math.round(smooth((-bearing.v-.035)/.56)*10)*.10;
  let x=belt,center=crown,span=mix(f,b,a),scale=width(key,bearing.v);
  if(key==='bodymiddle'&&regular[name]){
   const [q,shoulder,p,s]=regular[name];
   x=q;center=p;span=s;scale=110*extent(bearing.v,.775)/shoulder;
  }else if(coats[key]&&Number.isInteger(chartIndex)&&chartIndex>=0&&chartIndex<37){
   center=coats[key].center[chartIndex];span=coats[key].span[chartIndex];
  }
  // Stabilise the skull separately; it should not acquire the full shoulder
  // foreshortening or jump when the rear photo is selected.
  const headGoal=target*extent(bearing.v,.84);
  const headScale=clamp(headGoal/Math.max(1,span*scale),.73,1.51);
  const headX=x+6.6*bearing.u*flip/scale;
  return {x,scale,headScale,headX,sourceHead:center};
 }
 return Object.freeze({chosen,fit,width,bridge});
})();
if(typeof module==='object'&&module.exports)module.exports=BodyTurn77;
