'use strict';
// Strategic map. Geography and revealing/standings are intentionally independent of local walking.
const Moscow29=Object.freeze((()=>{
 const w=1500,h=1008,frame={west:36.72,east:38.18,south:55.10,north:56.09};
 const coords=(lat,lng)=>[(lng-frame.west)/(frame.east-frame.west)*w,(frame.north-lat)/(frame.north-frame.south)*h];
 const start=Object.freeze({id:'district:trivokzala',name:'Район Трёх вокзалов',detail:'Вокзалы, железная насыпь и дворы. По этому району можно ходить свободно.',lat:55.7771,lng:37.6561,kind:'surface'});
 const key='moscowmap';
 function has(s){return !!(s?.flags?.moscowAtlas29||s?.inventory?.[key]>0);}
 function give(s){
  if(has(s))return false;
  (s.flags??={}).moscowAtlas29=true;
  (s.inventory??={})[key]=1;
  return true;
 }
 function migrate(s){
  if(!s||!s.flags||!s.inventory)return;
  // Old saves had no map token, but the key proves that the player already spoke to Ira.
  if(s.flags.ira===true&&!has(s))give(s);
  if(has(s)){s.flags.moscowAtlas29=true;s.inventory[key]=1;}
 }
 function known(s,metro){
  if(!has(s))return [];
  const stations=s.campaign24?.stations||{};
  const stationPoints=(metro||[]).flatMap(l=>l.stations.filter(n=>stations[n.station]===true&&Number.isFinite(n.lat)&&Number.isFinite(n.lng))
   .map(n=>({id:n.station,name:n.name,detail:l.name+' линия. Станция посещена. Сюда нельзя перенестись с карты.',lat:n.lat,lng:n.lng,kind:'station'})));
  return [start,...stationPoints].map((node,i)=>({...node,x:coords(node.lat,node.lng)[0],y:coords(node.lat,node.lng)[1],index:i}));
 }
 const status=s=>has(s)?'Получена у Иры':'Спроси карту у Иры на Комсомольской';
 return {w,h,frame,coords,start,key,has,give,migrate,known,status};
})());
if(typeof module==='object'&&module.exports)module.exports=Moscow29;
