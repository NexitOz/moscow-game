'use strict';
const Secrets28=(()=>{
 const sites=Object.freeze([
  {id:'draincache',label:'Схрон «Белая черта»',lead:'На водостоке есть белая засечка. Рядом другой рукой нацарапано: «Ещё живые».',kind:'cache',zone:'draincache',art:'draincache',body:'В жестяной коробке записка: «Если берёшь воду, проведи черту на крышке, чтобы я не считала пустую». На крышке две старые черты. Рядом лежит перевязь, сложенная так, чтобы её можно было развернуть одной рукой.',goods:{water:2,rag:1}},
  {id:'railcache',label:'Схрон «Смена до утра»',lead:'Под выцветшей табличкой «Пост № 3» звякает металлический ящик.',kind:'cache',zone:'railcache',art:'railcache',body:'Записка засунута под ремень ящика: «Ночная смена, хлеб не выбрасывай, я его на сухари поставил». Кто-то зачеркнул слово «ночная» и написал «последняя». Аптечка так и осталась запечатанной.',goods:{bread:2,medkit:1}},
  {id:'raiderden',label:'Логово под насыпью',lead:'Под бетонным козырьком тянется нитка дыма. Следы ведут внутрь, а свежий отпечаток ботинка — к самому краю.',kind:'den',zone:'raiderden',art:'raiderden',body:'На стене висят ключи и номерки со дворов неподалёку. Поверх мешка с чужими вещами лежит дежурный фонарь, ещё тёплый. За перегородкой кто-то резко ставит кружку на пол.',goods:{water:1,rounds:3},enemy:'roadraider'}
 ].map(o=>Object.freeze({...o,goods:Object.freeze(o.goods)})));
 const points=Object.freeze({
  draincache:Object.freeze({x:390,y:310}),
  railcache:Object.freeze({x:279,y:165}),
  raiderden:Object.freeze({x:643,y:169})
 });
 const known=(obj,key)=>Object.prototype.hasOwnProperty.call(obj||{},key);
 const marked=(obj,key)=>known(obj,key)&&obj[key]===true;
 function init(s){
  const old=s.secrets28;
  const revealed={},claimed={};
  for(const {id} of sites){
   if(marked(old?.claimed,id))claimed[id]=true;
   if(marked(old?.revealed,id)||claimed[id])revealed[id]=true;
  }
  return s.secrets28={revealed,claimed};
 }
 function reveal(state,point,scout=0){
  if(!state||!Number.isFinite(point?.x)||!Number.isFinite(point?.y))return [];
  const radius=23+Math.max(0,Math.min(15,Number.isFinite(scout)?scout*.15:0));
  const discovered=[];
  for(const site of sites){
   const {x,y}=points[site.id];
   if(!marked(state.revealed,site.id)&&Math.hypot(point.x-x,point.y-y)<=radius){
    (state.revealed??={})[site.id]=true;
    discovered.push(site);
   }
  }
  return discovered;
 }
 function visible(state){return sites.filter(o=>marked(state?.revealed,o.id));}
 function claim(state,id,{defeated=[]}={}){
  const site=sites.find(o=>o.id===id);
  if(!site||!marked(state?.revealed,id)||marked(state.claimed,id))return null;
  if(site.kind==='den'&&(!Array.isArray(defeated)||!defeated.includes(site.enemy)))return null;
  (state.claimed??={})[id]=true;
  return {...site.goods};
 }
 return Object.freeze({sites,points,init,reveal,visible,claim});
})();
if(typeof module==='object'&&module.exports)module.exports=Secrets28;
