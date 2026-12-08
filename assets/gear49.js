(function(root,factory){
 const api=factory();
 if(typeof module==='object'&&module.exports)module.exports=api;else root.Gear49=api;
})(typeof globalThis==='object'?globalThis:this,function(){
 'use strict';
 const armorBase=Object.freeze({coat:1,raiderjacket:2,vest:3,rig49:4,plate49:5});
 const capacities=Object.freeze({knife:0,pistol:3,carbine:4,scatter:2,frost41:3,stroke41:9,glow41:5,ray41:4});
 const bases=Object.freeze([...Object.keys(capacities),...Object.keys(armorBase)]);
 const statNames=Object.freeze({strength:'Сила',perception:'Восприятие',endurance:'Выносливость',agility:'Ловкость',intuition:'Интуиция',intellect:'Интеллект',luck:'Удача',stealth:'Скрытность'});
 const tiers=Object.freeze(['plain','field','rare','elite']);
 const tierNames=Object.freeze({plain:'Обычное',field:'Улучшенное',rare:'Редкое',elite:'Элитное'});
 const weaponProfiles={
  field:[['Пристрелянное',0,4,0],['Усиленное',1,0,0],['Сбалансированное',0,1,2]],
  rare:[['Точный экземпляр',0,9,3],['Тяжёлый экземпляр',3,-3,1],['Удачный экземпляр',1,2,7]],
  elite:[['Метка мастера',1,13,5],['Ударный экземпляр',5,-5,2],['Последний шанс',2,1,12]]
 };
 const armorProfiles={
  field:[['Лёгкая подгонка',0,{agility:1}],['Дополнительная накладка',1,{}],['Тихий крой',0,{stealth:1}]],
  rare:[['Крой обходчика',0,{strength:2,stealth:2}],['Тяжёлая подкладка',2,{agility:-1}],['Усиленные швы',1,{endurance:1}]],
  elite:[['Тихий силовой комплект',1,{strength:2,stealth:2}],['Панцирь хранителя',3,{endurance:2,agility:-1,stealth:-1}],['Строй разведчика',1,{perception:2,agility:1,stealth:1}]]
 };
 const initialized=new WeakSet();
 const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
 const number=(n,lo,hi,fallback=0)=>Number.isInteger(n)?Math.min(hi,Math.max(lo,n)):fallback;
 const isGear=k=>bases.includes(k);
 const validId=id=>typeof id==='string'&&/^[a-z0-9][a-z0-9-]{0,119}$/i.test(id);
 const quantity=(s,k)=>number(s.inventory?.[k],0,2000);
 const object=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:{};
 const seed=()=>Math.floor(Math.random()*0x100000000)>>>0;
 function hash(n,label){
  let x=(n^2166136261)>>>0;
  for(let i=0;i<label.length;i++)x=Math.imul(x^label.charCodeAt(i),16777619)>>>0;
  x=Math.imul(x^(x>>>16),0x7feb352d);x=Math.imul(x^(x>>>15),0x846ca68b);
  return (x^(x>>>16))>>>0;
 }
 function plain(id,base){
  return {id,base,tier:'plain',name:'Обычное',stats:{},damage:0,accuracy:0,crit:0,protection:armorBase[base]||0,loaded:0};
 }
 function sanitize(i,base){
  if(!i||i.base!==base||!validId(i.id))return null;
  const tier=tiers.includes(i.tier)?i.tier:'plain', out=plain(i.id,base);
  if(tier!=='plain'){
   out.tier=tier;
   const hit=own(armorBase,base)?armorProfiles[tier].find(x=>x[0]===i.name):weaponProfiles[tier].find(x=>x[0]===i.name);
   if(hit)profile(out,tier,hit);
   else profile(out,tier,(own(armorBase,base)?armorProfiles:weaponProfiles)[tier][0]);
  }
  out.loaded=number(i.loaded,0,capacities[base]||0);
  return out;
 }
 function profile(out,tier,p){
  out.tier=tier;out.name=p[0];
  if(own(armorBase,out.base)){out.protection+=p[1];out.stats={...p[2]};}
  else {out.damage=p[1];out.accuracy=p[2];out.crit=p[3];}
  return out;
 }
 function init(s){
  if(initialized.has(s)&&s.gear49)return s.gear49;
  const raw=object(s.gear49), data=s.gear49={seed:Number.isInteger(raw.seed)?raw.seed>>>0:seed(),seq:number(raw.seq,0,Number.MAX_SAFE_INTEGER-1),pool:{},equipped:{},claimed:{}};
  for(const [id,yes] of Object.entries(object(raw.claimed)))if(validId(id)&&yes===true)data.claimed[id]=true;
  const ids=new Set();
  for(const k of bases){
   const list=Array.isArray(raw.pool?.[k])?raw.pool[k]:[];
   data.pool[k]=list.flatMap(i=>{const out=sanitize(i,k);if(!out||ids.has(out.id))return [];ids.add(out.id);return [out];});
   if(data.pool[k].some(i=>i.id===raw.equipped?.[k]))data.equipped[k]=raw.equipped[k];
  }
  initialized.add(s);
  return data;
 }
 function roll(s,base,source,index=0,tier){
  if(!isGear(base))return null;
  const value=typeof source==='string'?source:String(source??'loot'), n=Number.isSafeInteger(index)?index:0;
  const d=s.gear49?.pool?init(s):migrate(s), label=base+'|'+value+'|'+n, a=hash(d.seed,label), b=hash(d.seed^0x9e3779b9,label);
  const out=plain('g49-'+a.toString(36)+'-'+b.toString(36),base);
  const rng=a%100;
  const t=tiers.includes(tier)?tier:Number.isInteger(tier)?tiers[number(tier,0,3)]:rng<70?'field':rng<97?'rare':'elite';
  if(t==='plain')return out;
  const table=(own(armorBase,base)?armorProfiles:weaponProfiles)[t];
  return profile(out,t,table[b%table.length]);
 }
 function next(d,k){
  let id;
  do{id='old49-'+(++d.seq).toString(36)+'-'+k;}while(d.pool[k].some(i=>i.id===id));
  return id;
 }
 function reconcile(s,d,k,target,legacy){
  const list=d.pool[k];
  while(list.length>target){
   let i=-1;
   for(let j=list.length-1;j>=0;j--)if(list[j].id!==d.equipped[k]){i=j;break;}
   list.splice(i<0?list.length-1:i,1);
  }
  if(!list.some(i=>i.id===d.equipped[k]))delete d.equipped[k];
  while(list.length<target){
   const i=next(d,k);
   list.push(legacy?plain(i,k):roll(s,k,'unaware-'+i));
  }
  if(list.length&&!d.equipped[k])d.equipped[k]=list[0].id;
  return list;
 }
 function migrate(s){
  const legacy=!s.gear49||!s.gear49.pool, d=init(s);
  for(const k of bases){
   const copies=reconcile(s,d,k,quantity(s,k),legacy);
   if(legacy&&copies.length&&capacities[k]){
    const i=copies.find(i=>i.id===d.equipped[k]);
    if(i)i.loaded=number(k==='pistol'?s.mag:s.loaded?.[k],0,capacities[k]);
   }
  }
  return d;
 }
 const sync=migrate;
 function list(s,base){
  if(!isGear(base))return [];
  return migrate(s).pool[base].slice();
 }
 function current(s,base){
  if(!isGear(base))return null;
  const d=s?.gear49,list=d?.pool?.[base];
  return Array.isArray(list)?list.find(i=>i.id===d?.equipped?.[base])||null:null;
 }
 function select(s,base,id){
  const i=list(s,base).find(x=>x.id===id);if(!i)return null;
  s.gear49.equipped[base]=i.id;return i;
 }
 function receive(s,base,instance){
  if(!isGear(base)||!quantity(s,base))return null;
  const legacy=!s.gear49||!s.gear49.pool, d=init(s), list=d.pool[base], target=quantity(s,base);
  const item=sanitize(instance,base);
  if(list.length>=target||item&&(own(d.claimed,item.id)||bases.some(k=>d.pool[k].some(i=>i.id===item.id))))return null;
  reconcile(s,d,base,target-1,legacy);
  const chosen=item||roll(s,base,'unaware-'+next(d,base));
  list.push(chosen);
  if(item)Object.defineProperty(d.claimed,item.id,{value:true,writable:true,configurable:true,enumerable:true});
  if(!d.equipped[base])d.equipped[base]=chosen.id;
  return chosen;
 }
 function preview(s,base,instance){
  const cand=isGear(base)&&sanitize(instance,base);if(!cand)return s;
  const raw=object(s.gear49),d={...raw,seed:Number.isInteger(raw.seed)?raw.seed:0,pool:{...object(raw.pool)},equipped:{...object(raw.equipped)}};
  for(const k of bases){d.pool[k]=Array.isArray(d.pool[k])?d.pool[k].slice():[];}
  if(!d.pool[base].some(i=>i.id===cand.id))d.pool[base].push(cand);
  d.equipped[base]=cand.id;
  const inv={...object(s.inventory),[base]:Math.max(quantity(s,base),d.pool[base].length)};
  const clone={...s,inventory:inv,gear49:d,[own(armorBase,base)?'body':'hand']:base};
  return clone;
 }
 function bonus(s,stat){
  if(!own(statNames,stat))return 0;
  return (current(s,s.body)?.stats[stat]||0)+(current(s,s.hand)?.stats[stat]||0);
 }
 const armorOf=i=>i?.protection||0;
 function armor(s){return current(s,s.body)?.protection??armorBase[s.body]??0;}
 function weapon(s,spec){
  const i=current(s,s.hand);if(!i||!spec)return spec;
  return {...spec,lo:Math.max(1,spec.lo+i.damage),hi:Math.max(1,spec.hi+i.damage),acc:(spec.acc||0)+i.accuracy,critBonus:(spec.critBonus||0)+i.crit};
 }
 function getLoaded(s,base){return current(s,base)?.loaded||0;}
 function setLoaded(s,base,n){
  const i=current(s,base);if(!i)return 0;
  return i.loaded=number(n,0,capacities[base]||0);
 }
 function describe(i){
  if(!i)return '';
  const sign=n=>(n>0?'+':'')+n;
  const mods=[i.protection?'Броня '+i.protection:null,i.damage?'Урон '+sign(i.damage):null,i.accuracy?'Точность '+sign(i.accuracy)+' п.п.':null,i.crit?'Крит '+sign(i.crit)+' п.п.':null,...Object.entries(i.stats||{}).map(([k,v])=>statNames[k]+' '+sign(v))].filter(Boolean);
  return [tierNames[i.tier],i.tier!=='plain'?i.name:null,...mods].filter(Boolean).join(' · ');
 }
 return Object.freeze({migrate,sync,list,current,select,roll,receive,preview,bonus,armor,armorOf,weapon,getLoaded,setLoaded,describe,isGear,bases,armorBase,capacities,tierNames,statNames});
});
