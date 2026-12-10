'use strict';
const Loot27=(()=>{
 const defs=Object.freeze({
  eastcopper43:{weapon:'pistol',clothing:'raiderjacket',loaded:3,reserve:3,armor:2,title:'Снаряжение Медного'},
  lev:{weapon:'pistol',clothing:'coat',loaded:3,reserve:2,armor:1,title:'Снаряжение Льва'},
  roadraider:{weapon:'pistol',clothing:'raiderjacket',loaded:3,reserve:1,armor:1,title:'Снаряжение мародёра'},
  stationmerc:{weapon:'pistol',clothing:'vest',loaded:3,reserve:2,armor:2,title:'Снаряжение наёмника'}
 });
 const has=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
 const spec=id=>has(defs,id)?defs[id]:null;
 const sokSpec=e=>['sokraider41','sokgang41'].includes(e?.id)?{weapon:e.id==='sokraider41'&&e.slot41===1?'carbine':'pistol',clothing:e.slot41===1?(e.id==='sokraider41'?'vest':'coat'):'raiderjacket',loaded:3,reserve:2,armor:e.slot41===1?(e.id==='sokraider41'?3:1):2}:null;
 const specFor=e=>spec(e?.id)||(typeof Gangs79!=='undefined'?Gangs79.kit(e):null)||sokSpec(e);
 const number=(n,max)=>Number.isInteger(n)?Math.min(max,Math.max(0,n)):0;
 function seed(s,e){
  arm(e);if(typeof Gear49==='undefined'||!specFor(e))return e;
  const l=e.loadout,d=specFor(e);
  const road=e.id==='roadraider'&&s.road25;
  if(road&&!road.gearEncounter49){s.gearRoadSeq49=(s.gearRoadSeq49||0)+1;road.gearEncounter49=s.gearRoadSeq49;}
  const key=sokSpec(e)?'sok-cache-'+e.ticket41+'-'+(e.slot41+1):road?'road:'+road.gearEncounter49:'body-'+e.id;
  const tier=['stationmerc','eastcopper43'].includes(e.id)?'rare':undefined;
  if(l.gear49?.[d.weapon]&&l.gear49?.[d.clothing])return e;
  l.gear49=Object.fromEntries([d.weapon,d.clothing].map(k=>[k,Gear49.roll(s,k,key,0,tier)]));
  return e;
 }
 function arm(e){
  const d=specFor(e);if(!d)return e;
  const w=Arsenal22.get(d.weapon),l=e.loadout;
  e.loadout=l?.weapon===d.weapon&&l?.clothing===d.clothing
    ?{weapon:d.weapon,clothing:d.clothing,loaded:number(l.loaded,w.capacity),reserve:number(l.reserve,d.reserve),...(l.gear49?{gear49:l.gear49}:{})}
    :{weapon:d.weapon,clothing:d.clothing,loaded:d.loaded,reserve:d.reserve};
  return e;
 }
 const armor=(e,zone)=>{
  if(zone!=='body')return 0;
  const d=specFor(e), k=d?.clothing;
  if(!k)return 0;
  const v=e.loadout?.gear49?.[k];
  return typeof Gear49==='undefined'?d.armor:Gear49.armor(Gear49.preview({},k,v))||Math.max(d.armor,k==='vest'?3:k==='raiderjacket'?2:1);
 };
 function fire(e){
  const l=e?.loadout;if(!l?.loaded)return false;l.loaded--;return true;
 }
 function reload(e){
  const l=e?.loadout,w=Arsenal22.get(l?.weapon);
  if(!w||l.loaded||!l.reserve)return 0;
  const n=Math.min(w.capacity,l.reserve);l.loaded=n;l.reserve-=n;return n;
 }
 function record(s,e,roll=Math.random){
  const d=spec(e?.id);if(!d||e.hp!==0||!s.hp||!Number.isInteger(e.x)||!Number.isInteger(e.y)||e.id==='roadraider'&&!s.road25)return null;
  const key='body-'+e.id, prior=definition(s,key);
  if(prior)return null;
  const l=seed(s,e).loadout,w=Arsenal22.get(l.weapon),stock={[l.weapon]:1,[l.clothing]:1};
  if(l.reserve)stock[w.ammo]=l.reserve;
  if(roll()<.42)stock.water=1;
  if(roll()<.32)stock.bread=1;
  if(roll()<.17)stock.medkit=1;
  if(roll()<.09)stock.knife=1;
  const body={id:e.id,zone:s.zone,x:e.x,y:e.y,title:d.title,hint:'Добыча с поверженного противника. Припасы остаются здесь, пока их не заберёшь.',stock,weapon:l.weapon,loaded:l.loaded,gear49:l.gear49};
  if(e.id==='roadraider')s.road25.corpse=body;
  else (s.loot27??={})[key]=body;
  delete s.flags?.[key];delete s.caches?.[key];
  return key;
 }
 function definition(s,k){
  if(typeof k!=='string'||!k.startsWith('body-')||!spec(k.slice(5)))return null;
  const b=k==='body-roadraider'?s?.road25?.corpse:s?.loot27?.[k];
  return b?.id===k.slice(5)&&b.stock&&Array.isArray(b.stock)===false?b:null;
 }
 function points(s){
  const keys=['body-lev','body-stationmerc','body-roadraider','body-eastcopper43'];
  return keys.flatMap(a=>{const b=definition(s,a);return b&&b.zone===s.zone&&!s.flags?.[a]?[{a,n:b.title,x:b.x,y:b.y,corpse:true}]:[]});
 }
 function restoreOld(s){
  if(!s||s.enemy||s.onMap)return;
  // 0.26 remembered victory but not the final opponent tile or charges. Restore old unclaimed equipment once, with an empty magazine and no extra supplies.
  if(s.road25?.type==='raider'&&s.road25?.cleared&&s.zone===s.road25.arena&&!definition(s,'body-roadraider')){
   const d=spec('roadraider'), v=RoadScene25.types.raider.foe;
   s.road25.corpse={id:v.id,zone:s.zone,x:v.x,y:v.y,title:d.title,hint:'Экипировка из старого сохранения. Остаток зарядов не был записан.',stock:{[d.weapon]:1,[d.clothing]:1},weapon:d.weapon,loaded:0};
  }
  if(s.zone==='yard'&&s.yardDeal==='won'&&!definition(s,'body-lev')){
   const d=spec('lev');
   (s.loot27??={})['body-lev']={id:'lev',zone:'yard',x:6,y:2,title:d.title,hint:'Экипировка из старого сохранения. Остаток зарядов не был записан.',stock:{[d.weapon]:1,[d.clothing]:1},weapon:d.weapon,loaded:0};
  }
 }
 function receive(s,b,key){
  const w=Arsenal22.get(key);if(!w)return;
  if(!b){if(!s.inventory[key])Arsenal22.addLoaded(s,key);return;}
  if(key!==b.weapon)return;
  const n=number(b.loaded,w.capacity);
  if(!s.inventory[key])Arsenal22.set(s,key,n);
  else if(n)s.inventory[w.ammo]=(s.inventory[w.ammo]||0)+n;
 }
 return Object.freeze({spec,specFor,seed,arm,armor,fire,reload,record,definition,points,restoreOld,receive});
})();
