'use strict';
// Fictional inventory/combat numbers only, not specifications for real equipment.
const Arsenal22 = (() => {
 const guns=Object.freeze({
  pistol:Object.freeze({label:'Пистолет «Кордон»',short:'«Кордон»',ap:4,lo:7,hi:9,acc:0,ranged:true,capacity:3,ammo:'rounds',range:6}),
  carbine:Object.freeze({label:'Карабин «Сыч»',short:'«Сыч»',ap:5,lo:10,hi:13,acc:7,ranged:true,capacity:4,ammo:'cartridges',range:8}),
  scatter:Object.freeze({label:'Дробовик «Раскат»',short:'«Раскат»',ap:5,lo:12,hi:16,acc:-5,ranged:true,capacity:2,ammo:'buckshot',range:3}),
  frost41:Object.freeze({label:'Снайперская винтовка «Иней»',short:'«Иней»',ap:6,lo:16,hi:20,acc:10,ranged:true,capacity:3,ammo:'cartridges',range:12}),
  stroke41:Object.freeze({label:'Автомат «Штрих»',short:'«Штрих»',ap:5,lo:12,hi:18,acc:1,ranged:true,capacity:9,ammo:'rounds',range:7,burst:3}),
  glow41:Object.freeze({label:'Лазерный пистолет «Светляк»',short:'«Светляк»',ap:4,lo:8,hi:12,acc:8,ranged:true,capacity:5,ammo:'cells41',range:7,laser:true}),
  ray41:Object.freeze({label:'Лазерная винтовка «Луч»',short:'«Луч»',ap:5,lo:13,hi:17,acc:7,ranged:true,capacity:4,ammo:'cells41',range:9,laser:true})
 });
 const items=Object.freeze({
  carbine:Object.freeze({name:guns.carbine.label,slot:'hand',act:'В руку',desc:'Дальний бой · 5 ОД · до 8 клеток · заряды «Сыча»'}),
  scatter:Object.freeze({name:guns.scatter.label,slot:'hand',act:'В руку',desc:'Дальний бой · 5 ОД · до 3 клеток · заряды «Раската»'}),
  cartridges:Object.freeze({name:'Заряды «Сыча»',stock:true,desc:'Используются только карабином «Сыч».'}),
  buckshot:Object.freeze({name:'Заряды «Раската»',stock:true,desc:'Используются только дробовиком «Раскат».'}),
  frost41:Object.freeze({name:guns.frost41.label,slot:'hand',act:'В руку',desc:'Длинная дистанция · сильный одиночный выстрел · 6 ОД.'}),
  stroke41:Object.freeze({name:guns.stroke41.label,slot:'hand',act:'В руку',desc:'Обычная атака: очередь из трёх зарядов. С прицелом: одиночный выстрел.'}),
  glow41:Object.freeze({name:guns.glow41.label,slot:'hand',act:'В руку',desc:'Точный короткий импульс · 4 ОД · расходует энергоячейки.'}),
  ray41:Object.freeze({name:guns.ray41.label,slot:'hand',act:'В руку',desc:'Сильный дальний импульс · 5 ОД · расходует энергоячейки.'}),
  cells41:Object.freeze({name:'Энергоячейки',stock:true,desc:'Общий запас для импульсного оружия.'}),
  grenade41:Object.freeze({name:'Граната «Гул»',act:'Бросить',desc:'В пошаговом бою: бросок по выбранной цели за 4 ОД, до 5 клеток. Взрыв задевает соседей и героя, если он рядом.'})
 });
 const get=k=>Object.prototype.hasOwnProperty.call(guns,k)?guns[k]:null;
 const integer=n=>Math.max(0,Number.isFinite(Number(n))?Math.floor(Number(n)):0);
 function count(s,k=s.hand){
  const w=get(k);
  const own=typeof Gear49==='undefined'||!Gear49.current(s,k)?null:Gear49.getLoaded(s,k);
  return w?Math.min(w.capacity,integer(own??(k==='pistol'?s.mag:s.loaded?.[k]))):0;
 }
 function migrate(s){
  const old=s.loaded;
  s.loaded=Object.fromEntries(Object.keys(guns).filter(k=>k!=='pistol').map(k=>[k,0]));
  for(const k of Object.keys(s.loaded))s.loaded[k]=Math.min(guns[k].capacity,integer(old?.[k]));
  s.mag=count(s,'pistol');
 }
 function set(s,k,n){
  const w=get(k);if(!w)return 0;
  n=Math.min(w.capacity,integer(n));if(typeof Gear49!=='undefined')Gear49.setLoaded(s,k,n);
  if(k==='pistol')s.mag=n;
  else{if(!s.loaded||typeof s.loaded!=='object'||Array.isArray(s.loaded))migrate(s);s.loaded[k]=n;}
  return n;
 }
 function addLoaded(s,k){const w=get(k);return w?set(s,k,w.capacity):0;}
 function reserve(s,k=s.hand){const w=get(k);return w?integer(s.inventory?.[w.ammo]):0;}
 function reload(s,k=s.hand){
  const w=get(k);if(!w)return 0;
  const n=Math.min(w.capacity-count(s,k),reserve(s,k));if(!n)return 0;
  s.inventory[w.ammo]=reserve(s,k)-n;set(s,k,count(s,k)+n);return n;
 }
 function shot(base,line,stance,defenderStance,range=6){
  if(range===Tactics.range)return Tactics.shot(base,line,stance,defenderStance);
  if(!Number.isFinite(base)||base<=0||!line||line.blocked||!Number.isFinite(line.distance)||line.distance<1||line.distance>range)return 0;
  const m=Tactics.modifiers;
  const n=base-Math.max(0,line.distance-1)*m.rangeStep-Number(!!line.cover)*m.cover
     +(stance==='crouch'?m.crouchAim:0)-(defenderStance==='crouch'?m.crouchDefense:0);
  return Math.max(m.minimum,Math.min(m.maximum,Math.round(n)));
 }
 return Object.freeze({guns,items,get,count,migrate,set,addLoaded,reserve,reload,shot});
})();
