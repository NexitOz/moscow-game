'use strict';
// Coverage gate: the full frozen metro atlas matters, not how many maps the current APK ships.
const Campaign24=(()=>{
 const policy=Object.freeze({
  '1':27,'2':24,'3':22,'4':13,'5':12,'6':24,'7':23,'8':8,'9':25,'10':26,
  '12':7,'97':29,'98':8,'133':14,'137':11,'171':3
 });
 const expected=Object.values(policy).reduce((a,b)=>a+b,0);
 const running=(l,s)=>!!(s?.station&&!l.closed&&!l.future&&!s.closed&&!s.future&&!s.retired);
 const atlas=Array.isArray(window.METRO)?window.METRO:[];
 const requiredStations=[], counts={};
 for(const l of atlas){
  const line=String(l.id);
  if(!Object.prototype.hasOwnProperty.call(policy,line))continue;
  for(const s of l.stations||[])if(running(l,s)){
   requiredStations.push(Object.freeze({id:String(s.station),line,name:s.name.trim()}));
   counts[line]=(counts[line]||0)+1;
  }
 }
 const stations=Object.freeze(requiredStations);
 const ids=(list)=>Object.freeze(list.map(x=>typeof x==='string'?x:x.id));
 const knownStations=new Set(ids(stations));
 const atlasReady=stations.length===expected&&knownStations.size===expected
  &&Object.entries(policy).every(([line,n])=>counts[line]===n)
  &&stations.every(s=>s.id.startsWith(s.line+'.'));
 const zones=Object.freeze({station:'5.55',prospekt:'5.119',vdnh:'6.27',botanic:'6.24',sviblovo:'6.129',babush:'6.13',medved:'6.81',rizh:'6.126',sukha:'6.137',turg34:'6.144',market34:'1.143',sret34:'10.175',redgate:'1.61',redvillage:'1.60',sokol41:'1.134','east43-market':'1.117','cherk44-platform':'1.155','rok45-market':'1.148','mir-orange':'6.120','kitay48-platform':'6.50','kursk50-hall':'5.71','tag51-hall':'5.76'});
 const quests=Object.freeze([
  'prologue','two_lights','last_train','foreign_beacon','botanic_seal','sviblovo_sort','babush_archive',
  'red_corridor','river_lights','eastern_archive','west_supply','violet_caravan',
  'yellow_bypass','gray_pressure','lime_air','butovo_signal','ring_link','medved_archive','rizh_dispatch','sukha_names','tri_water',
  'east_buffer','solar_spur','trinity_fields','west_rescue','central_locks'
 ]);
 const bosses=Object.freeze([
  'pump','watcher','red_tower','river_keeper','east_echo','west_split','violet_stalker',
  'gray_hush','lime_foundry','ring_switch','east_ridge','solar_wraith','trinity_root','west_gate'
 ]);
 const knownQuests=new Set(quests),knownBosses=new Set(bosses);
 const signal='Вход в главный бункер нашли на Площади Революции.';
 const own=(a,k)=>Object.prototype.hasOwnProperty.call(a,k);
 function init(s){
  if(!s||typeof s!=='object')return null;
  let c=s.campaign24;
  if(!c||typeof c!=='object'||Array.isArray(c))c=s.campaign24={version:1};
  for(const key of ['stations','quests','bosses'])if(!c[key]||typeof c[key]!=='object'||Array.isArray(c[key]))c[key]={};
  if(c.signalSent!==true)c.signalSent=false;
  return c;
 }
 function mark(s,group,key,known){
  if(!known.has(key))return false;
  const c=init(s);if(!c||c[group][key]===true)return false;
  c[group][key]=true;return true;
 }
 function trackArrival(s,zone){
  if(!s||s.onMap||s.zone!==zone)return false;
  // New real maps can use the authored zone key metro:<station-id>. Atlas selection never calls this.
  const mapped=own(zones,zone)?zones[zone]:typeof zone==='string'&&zone.startsWith('metro:')?zone.slice(6):undefined;
  return mark(s,'stations',mapped,knownStations);
 }
 const recordQuest=(s,id)=>mark(s,'quests',id,knownQuests);
 const recordBoss=(s,id)=>mark(s,'bosses',id,knownBosses);
 function fromLegacy(s){
  const c=init(s);
  if(!c)return null;
  // Legacy 'seen' is written on enterZone, unlike map selection or an express transit stop.
  for(const [zone,id] of Object.entries(zones)){
   if(zone==='botanic')continue; // existed only after tracker arrived
   if((s.seen&&own(s.seen,zone)&&s.seen[zone]===true)||(!s.onMap&&s.zone===zone))mark(s,'stations',id,knownStations);
  }
  const f=s.flags||{};
  if(f.rat===true)recordBoss(s,'pump');
  if(['Тишина','Ответившие'].includes(s.ending))recordQuest(s,'prologue');
  if(f.chapterReport===true&&['warm','air','both'].includes(s.chapterResolution))recordQuest(s,'two_lights');
  if(['lights','radio','paired'].includes(s.vdnhOutcome))recordQuest(s,'last_train');
  if(['shelter','beacon','relay'].includes(s.depotOutcome))recordQuest(s,'foreign_beacon');
  if(f.gardenSeal===true)recordQuest(s,'botanic_seal');
  if(['repair','escort'].includes(s.sviblovoOutcome))recordQuest(s,'sviblovo_sort');
  if(f.babushSeal===true)recordQuest(s,'babush_archive');
  if(f.medvedSeal===true)recordQuest(s,'medved_archive');
  if(['clinic','registry'].includes(s.rizhOutcome))recordQuest(s,'rizh_dispatch');
  if(['sealed','memorial'].includes(s.sukhaOutcome))recordQuest(s,'sukha_names');
  if(['public','market'].includes(s.hub34?.outcome))recordQuest(s,'tri_water');
  if(['public','quiet'].includes(s.red40?.outcome))recordQuest(s,'red_corridor');
  if(s.red40?.defeated===true)recordBoss(s,'red_tower');
  if(['pay','work','fight','audit'].includes(s.east43?.outcome))recordQuest(s,'eastern_archive');
  if(s.cherk44?.done===true&&['tape','people','both','lost'].includes(s.cherk44.relay))recordQuest(s,'east_buffer');
  if(['common','crew','market'].includes(s.rok45?.outcome))recordQuest(s,'ring_link');
  return c;
 }
 function status(s){
  const c=s?.campaign24;
  const count=(required,group)=>required.filter(id=>c?.[group]?.[id]===true).length;
  const met={stations:{done:count(ids(stations),'stations'),total:expected},quests:{done:count(quests,'quests'),total:quests.length},bosses:{done:count(bosses,'bosses'),total:bosses.length}};
  const lines=Object.keys(policy).map(id=>({id,done:count(stations.filter(x=>x.line===id).map(x=>x.id),'stations'),total:policy[id]}));
  const blockers=[];
  if(!atlasReady)blockers.push('Полный список станций не подтверждён');
  if(met.stations.done<met.stations.total)blockers.push('Не все станции метро посещены');
  if(met.quests.done<met.quests.total)blockers.push('Не все сюжетные задания завершены');
  if(met.bosses.done<met.bosses.total)blockers.push('Не все обязательные боссы побеждены');
  const ready=!blockers.length;
  return {...met,lines,visited:met.stations.done,totalStations:met.stations.total,completedQuests:met.quests.done,totalQuests:met.quests.total,
   defeatedBosses:met.bosses.done,totalBosses:met.bosses.total,ready,locked:!ready,blockers,signalSent:c?.signalSent===true};
 }
 function checkSignal(s){
  const c=init(s);
  if(!c||c.signalSent||!status(s).ready)return null;
  c.signalSent=true;return signal;
 }
 return Object.freeze({policy,stations,quests,bosses,zones,signal,fromLegacy,trackArrival,recordQuest,recordBoss,status,checkSignal});
})();
