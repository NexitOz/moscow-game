(function(root,factory){
 const api=factory();
 if(typeof module==='object'&&module.exports)module.exports=api;
 else root.Road25=api;
})(typeof globalThis==='object'?globalThis:this,function(){
 'use strict';
 // Percentages are unconditional, ordered as trader/raider/beast.
 const tables=Object.freeze({
  verge:Object.freeze([8,24,16]), alley:Object.freeze([13,7,9]), metro:Object.freeze([9,11,22])
 });
 const types=['trader','raider','beast'];
 const templates=Object.freeze({
  trader:Object.freeze({label:'Попутный торговец',hostile:false}),
  raider:Object.freeze({label:'Мародёр',hostile:true}),
  beast:Object.freeze({label:'Мутант',hostile:true})
 });
 const validId=x=>typeof x==='string'&&x.trim().length>0;
 const validRoll=x=>Number.isFinite(x)&&x>=0&&x<1;
 function plan(leg,rng=Math.random){
  if(!leg||leg.local||!validId(leg.from)||!validId(leg.to)||leg.from===leg.to)return null;
  const {kind,route}=leg;
  if(!(kind==='surface'&&(route==='verge'||route==='alley')||kind==='metro'&&route==='metro'))return null;
  const r=rng();
  if(!validRoll(r))return null;
  let ceiling=0;
  let type=null;
  for(let i=0;i<types.length;i++){
   ceiling+=tables[route][i];
   if(r<ceiling/100){type=types[i];break;}
  }
  if(!type)return null;
  const point=rng();
  if(!validRoll(point))return null;
  return {type,at:(24+Math.floor(point*53))/100,arena:kind==='metro'?'railtunnel':'roadyard'};
 }
 function encounterAt(trip,nextProgress){
  if(!trip||trip.encountered||!trip.event)return null;
  const {event}=trip;
  if(!Number.isFinite(nextProgress)||nextProgress<0||nextProgress>1)return null;
  if(!Number.isFinite(event.at)||event.at<.24||event.at>.76||nextProgress<event.at)return null;
  if(!types.includes(event.type)||!['roadyard','railtunnel'].includes(event.arena))return null;
  return event;
 }
 function canEscape({exit,player,combat,pathCost=0,resolved=false}={}){
  if(resolved||!exit||exit.enabled!==true||!player)return false;
  if(!Number.isInteger(exit.x)||!Number.isInteger(exit.y)||player.x!==exit.x||player.y!==exit.y)return false;
  if(!combat)return true;
  return combat.turn==='player'&&Number.isInteger(player.ap)&&player.ap>=0&&Number.isInteger(pathCost)&&pathCost>=0&&player.ap>=pathCost;
 }
 return Object.freeze({plan,templates,encounterAt,canEscape});
});
