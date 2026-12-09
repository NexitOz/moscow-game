'use strict';
// Original game balance. Values describe fictional enemies and combat only.
const Combat = (() => {
 const weapons={
  fists:{label:'Кулаки',ap:3,lo:2,hi:4,acc:-5},
  knife:{label:'Складной нож',ap:3,lo:4,hi:7,acc:5},
  pistol:{label:'Пистолет «Кордон»',short:'«Кордон»',ap:4,lo:7,hi:9,acc:0,ranged:true,capacity:3,ammo:'rounds',range:6},
  ...(typeof Arsenal22==='undefined'?{}:Arsenal22.guns)
 };
 const targets={
  body:{label:'Корпус',mod:0,critical:7,scale:1,armor:1,info:'Самая доступная цель.'},
  fore:{label:'Передние лапы',mod:-16,critical:18,scale:.82,armor:0,effect:'maul',info:'При крите: слабее укус.',mark:[28,86]},
  hind:{label:'Задние лапы',mod:-12,critical:22,scale:.82,armor:0,effect:'limp',info:'При крите: медленнее подход.',mark:[67,69]},
  head:{label:'Голова',mod:-22,critical:26,scale:1.28,armor:1,effect:'stagger',info:'При крите: пропуск следующего хода.',mark:[14,72]},
  eyes:{label:'Глаза',mod:-38,critical:38,scale:1.4,armor:0,effect:'blind',info:'При крите: хуже меткость.',mark:[13,73]}
 };
 const humanTargets={
  body:{...targets.body,info:'Проще попасть, чем по руке или голове.',mark:[53,46]},
  fore:{...targets.fore,label:'Руки',info:'При крите: ослабляет следующую атаку.',mark:[76,56]},
  hind:{...targets.hind,label:'Ноги',info:'При крите: ограничивает движение.',mark:[57,82]},
  head:{...targets.head,mark:[49,17]},
  eyes:{...targets.eyes,mark:[50,20]}
 };
 const targetList=e=>typeof Contacts31!=='undefined'&&(Contacts31.machine(e?.id)||e?.id==='tagRelay51')?Contacts31.machineTargets(targets):['lev','roadraider','stationmerc','eastcopper43','sokraider41','sokgang41'].includes(e?.id)?humanTargets:e?.id==='watcher'&&typeof Boss24!=='undefined'?Boss24.targets:targets;
 const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
 const level=Progression.level;
 const maxHP=s=>26+3*(level(s.xp)-1)+Attributes.health(s)+(Progression.has(s,'hardy')?4:0);
 const maxAP=s=>Math.max(3,Math.max(4,6+Progression.value(s,'agility')+Attributes.actions(s)+(Progression.has(s,'quick')?1:0)-(s.sokol41?.recoveryUntil>s.minute?1:0))-(typeof Survival47==='undefined'?0:Survival47.status(s).apPenalty));
 const unspent=Progression.points;
 function describe(s,zone='body',aimed=false,line=null){
  const blade=s.hand==='knife',master=blade&&Progression.has(s,'blades'),modded=blade&&s.knifeUpgrade;
  const w={...(weapons[s.hand]||weapons.fists)}, t=targetList(s.enemy)[zone];
  if(!t)return null;
  if(aimed&&w.burst){w.lo=7;w.hi=10;}
  if(typeof Gear49!=='undefined')Object.assign(w,Gear49.weapon(s,w));
  if(master){w.acc+=7;w.lo++;w.hi++;}
  if(modded){w.label='Складной нож · усиленный';w.lo++;w.hi+=2;}
  const survival=typeof Survival47==='undefined'?null:Survival47.status(s);
  if(!w.ranged){const weak=survival?.exhausted||survival?.hunger>=9?1:0;const strength=Attributes.damage(s)-weak;w.lo=Math.max(1,w.lo+strength);w.hi=Math.max(w.lo,w.hi+strength);}
  const fatigue=survival?Math.max(0,s.thirst-6)*3+Math.max(0,s.hunger-6)*2+(survival.exhausted?8:0):Math.max(0,s.thirst-6)*4,base=(w.ranged?71:79)+Attributes.accuracy(s)+w.acc+(w.ranged?Number(aimed)*8:6*Progression.value(s,'melee'))-fatigue+t.mod+(w.ranged&&line&&typeof Daylight47!=='undefined'?Daylight47.ranged(s,line.distance):0);
  const chance=w.ranged&&line?(typeof Arsenal22==='undefined'?Tactics.shot(base,line,s.stance,s.enemy?.stance):Arsenal22.shot(base,line,s.stance,s.enemy?.stance,w.range)):clamp(base,8,95);
  const beastArmor=typeof Apex33!=='undefined'&&Apex33.spec(s.enemy?.id)?Apex33.armor(s.enemy,zone):s.enemy?.id==='watcher'&&typeof Boss24!=='undefined'?Boss24.armor(s.enemy,zone):typeof Fauna22==='undefined'?0:(Fauna22.armor(s.enemy?.id,zone)||0);
  const clothing=(typeof Loot27==='undefined'?0:Loot27.armor(s.enemy,zone))+(typeof Contacts31==='undefined'?0:Contacts31.armor(s.enemy,zone));
  const dmg=(n,c)=>Math.max(1,Math.round(n*t.scale*(c?1.65:1))-t.armor-beastArmor-clothing);
  return {t,w,chance,crit:clamp(t.critical+Attributes.critical(s)+(Progression.has(s,'critical')?12:0)+(w.critBonus||0),1,95),min:dmg(w.lo,false),max:dmg(w.hi,false),ap:w.ap+Number(aimed),dmg};
 }
 function strike(s,zone,aimed,rng=Math.random,line=null){
  const a=describe(s,zone,aimed,line);
  if(!a||!a.chance||s.ap<a.ap)return null;
  if(rng()*100>=a.chance)return {hit:false,ap:a.ap};
  const critical=rng()*100<a.crit;
  const raw=a.w.lo+Math.floor(rng()*(a.w.hi-a.w.lo+1));
  return {hit:true,ap:a.ap,critical,damage:a.dmg(raw,critical),effect:critical?a.t.effect:null,t:a.t};
 }
 return {weapons,targets,targetList,level,maxHP,maxAP,unspent,describe,strike};
})();
