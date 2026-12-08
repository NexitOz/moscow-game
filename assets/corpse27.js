'use strict';
// Persist the defeated actor's position and facing. Never use the current camera or player pose.
const Corpse27=Object.freeze((()=>{
 const valid=r=>r&&typeof r.id==='string'&&Number.isInteger(r.x)&&Number.isInteger(r.y);
 const make=(e,dir)=>({id:e.id,x:e.x,y:e.y,dir:dir<0?-1:1});
 function record(s,e,dir){
  if(!s||!valid(e)||!s.zone)return null;
  const entry=make(e,dir);
  if(s.road25?.arena===s.zone){s.road25.bodyPose27??=entry;return s.road25.bodyPose27;}
  s.corpse27??={};s.corpse27[s.zone]??={};
  if(!s.corpse27[s.zone][e.id])s.corpse27[s.zone][e.id]=entry;
  return s.corpse27[s.zone][e.id];
 }
 function bodies(s){
  if(s.road25?.arena===s.zone)return valid(s.road25.bodyPose27)?[s.road25.bodyPose27]:[];
  return Object.values(s.corpse27?.[s.zone]||{}).filter(valid);
 }
 // from t=0 to t=1; sign is immutable once the body falls.
 function humanPose(dir,t){
  const progress=Math.max(0,Math.min(1,t)),sign=dir<0?-1:1;
  return {angle:sign*progress*1.50,dx:-sign*progress*14,ys:1-progress*.25,lift:-progress*3};
 }
 return {record,bodies,humanPose,make};
})());
