'use strict';
// In-game sunlight, station power and noncritical station schedules.
const Daylight47=(()=>{
 const timings={dawn:330,day:480,dusk:1050,night:1260};
 const names={dawn:'Рассвет',day:'День',dusk:'Закат',night:'Ночь'};
 const outside=new Set(['square','yard','weigh79','cable79','repair80','drydock80','depot','sviblovo','komkazan','road','road25','roadscene','roadyard','park41','yard41','east43-street','east43-yard','cherk44-street','rok45-street','rok45-loop','mir-garden','kitay48-street','kursk50-street','kursk50-yard','tag51-street']);
 const lamps=new Set(['komvest','station','prospekt','post','vdnh','turg34','market34','sret34','club34','cistern34','sokol41','redgate','redvillage','east43-market','cherk44-platform','rok45-market','rok45-clinic','mir-passage','mir-orange','kitay48-platform','kitay48-market','kitay48-lantern','kursk50-hall','tag51-hall','sukha','rizh','medved']);
 const palettes={
  outdoor:{
   dawn:['rgba(216,135,88,.19)','rgba(91,110,155,.16)','rgba(246,164,101,.33)','rgba(44,40,59,.29)',.95,6,2,11],
   day:['rgba(238,220,165,.035)','rgba(168,185,194,.06)','rgba(244,220,151,.15)','rgba(52,47,38,.15)',1,8,0,0],
   dusk:['rgba(232,102,51,.21)','rgba(103,59,103,.22)','rgba(245,134,71,.34)','rgba(61,40,68,.42)',.84,5,4,19],
   night:['rgba(30,52,109,.42)','rgba(14,24,64,.55)','rgba(242,155,91,.38)','rgba(11,18,42,.61)',.68,3,7,32]
  },
  lit:{
   dawn:['rgba(187,151,108,.045)','rgba(90,94,116,.06)','rgba(243,182,117,.25)','rgba(52,51,70,.15)',.97,7,1,7],
   day:['rgba(234,197,122,.025)','rgba(108,105,98,.05)','rgba(245,194,118,.2)','rgba(51,48,42,.13)',1,8,0,0],
   dusk:['rgba(166,111,113,.08)','rgba(73,64,100,.10)','rgba(245,168,93,.26)','rgba(60,40,64,.18)',.94,6,2,11],
   night:['rgba(41,58,102,.14)','rgba(24,36,70,.21)','rgba(246,163,86,.32)','rgba(18,26,46,.31)',.90,5,3,15]
  },
  dim:{
   dawn:['rgba(113,108,119,.14)','rgba(64,67,89,.18)','rgba(242,161,99,.20)','rgba(46,45,63,.32)',.84,5,3,18],
   day:['rgba(113,119,124,.12)','rgba(63,68,84,.16)','rgba(242,164,95,.21)','rgba(45,50,59,.30)',.88,5,3,16],
   dusk:['rgba(104,79,115,.19)','rgba(54,48,79,.24)','rgba(241,147,84,.26)','rgba(40,34,61,.38)',.77,4,5,24],
   night:['rgba(36,48,92,.30)','rgba(19,31,66,.39)','rgba(241,153,84,.30)','rgba(16,23,49,.47)',.70,3,6,29]
  }
 };
 const counts=s=>Number.isFinite(s?.minute)?Math.max(0,Math.floor(s.minute)):timings.day;
 const clock=s=>counts(s)%1440;
 function phase(s){const t=clock(s);return t<timings.dawn||t>=timings.night?'night':t<timings.day?'dawn':t<timings.dusk?'day':'dusk';}
 function environment(s){
  const z=s?.zone||'';
  if(s?.onMap||outside.has(z)||z.startsWith('surface'))return 'outdoor';
  if(lamps.has(z)||z==='service'&&s?.flags?.valve||z==='relay'&&s?.flags?.radio)return 'lit';
  return 'dim';
 }
 function conditions(s,options={}){
  const p=phase(s),env=environment(s);
  // A local lamp can brighten a shooting lane, but does not erase the outdoor sky or all falloff.
  const [tint,layer,lamp,shadow,rangeScale,softRange,penalty,cap]=palettes[env][p];
  const [litScale,litSoft,litRate,litCap]=palettes.lit[p].slice(4);
  const localLight=options.lit===true&&env!=='lit';
  return {phase:p,label:names[p],environment:env,caption:env==='outdoor'?names[p]+' на поверхности':env==='lit'?'Станционные лампы · '+names[p].toLowerCase():'Слабый свет · '+names[p].toLowerCase(),
   tint,layer,lamp,shadow,
   rangeScale:localLight?Math.max(rangeScale,litScale*.96):rangeScale,
   softRange:localLight?Math.max(softRange,litSoft-1):softRange,
   penalty:localLight?Math.min(penalty,Math.max(2,litRate)):penalty,
   cap:localLight?Math.min(cap,litCap+5):cap};
 }
 function ranged(s,distance,options={}){
  if(!Number.isFinite(distance)||distance<=2||options.source==='melee')return 0;
  const c=conditions(s,options),dist=Math.floor(distance),penalty=Math.max(0,dist-c.softRange)*c.penalty;
  return penalty? -Math.min(c.cap,penalty):0;
 }
 const dayWorkers=Object.freeze({
  startclaim:[360,'Нина отдыхает после смены. Чемоданы не трогали, книга лежит у её стула. Вернётся к шести утра.','stall'],
  'hub34-needle':[355,'Соседка ушла спать. Корзинка с нитками осталась у входа. Утром снова будет на месте.'],
  'hub34-sleeper':[445,'Жилец спит за перегородкой. Свёрток он положил себе под голову.','bunk'],
  'hub34-book':[490,'На скамье лежит закрытая книга. Читатель ушёл отсыпаться.'],
  'hub34-spool':[435,'На столе свернули провод. Мастер вернётся после утренней смены.','stall'],
  'hub34-scale':[460,'Весовщик повесил табличку «До утра». Весы стоят под чехлом.','stall'],
  'hub34-buyer1':[430,'Покупатель ушёл ночевать. Разговор можно продолжить утром.'],
  'sok-needle':[420,'Илья спит после ремонтной смены. Провода оставили до утра.','bunk'],
  'east43-grit':[350,'Павел отдыхает. Метла лежит у стены, рядом старое расписание.'],
  'r45-cook':[400,'Кухня закрыта, Нина отдыхает. Тесто начнут ставить утром.','stall'],
  'r45-caretaker':[375,'Коля ушёл спать. Дежурные фонари на ночь он уже зажёг.']
 });
 const shifts=Object.freeze({
  ira:'Ира на дежурстве. Когда ей нужно отдохнуть, связь остаётся через тот же пост.',
  startira:'Ящик пересменки и дежурный стол работают даже ночью.',
  vera:'Связь с лазаретом открыта круглосуточно.',
  startvera:'Ночную ведомость принимает дежурный у перевязочной.',
  'hub34-chief':'Смотрительский пост не закрывается на ночь.',
  'hub34-medic':'Фельдшер или дежурный всегда на посту.',
  'hub34-guard':'На смене ночной дозор.',
  'hub34-food':'У продуктового прилавка остаётся дежурный.',
  'sok-sokol':'Курьерское дежурство продолжается и ночью.',
  'east43-vera':'У журнала насоса остаётся дежурная смена.',
  'r45-doc':'Пункт обогрева держит дежурство ночью.',
  'r45-patient':'Важный разговор доступен независимо от часа.',
  'r45-fore':'Председателя или сменщика можно найти здесь и ночью.'
 });
 function schedule(s,pointId){
  const id=typeof pointId==='string'?pointId:pointId?.a;
  const row=Object.hasOwn(dayWorkers,id)?dayWorkers[id]:null;
  const shift=Object.hasOwn(shifts,id)?shifts[id]:null;
  const now=counts(s),time=now%1440,p=phase(s);
  if(row&&(time>=timings.night||time<row[0])){
   const nextWake=now-time+row[0]+(time>=timings.night?1440:0);
   return {state:'asleep',available:false,nextWake,waitMinutes:nextWake-now,note:row[1],visual:row[2]||'quiet',label:'До '+hhmm(nextWake)};
  }
  if(shift&&(p==='night'||p==='dawn'))return {state:'shift',available:true,nextWake:null,waitMinutes:0,note:shift,visual:'duty',label:'Дежурный пост'};
  return {state:'awake',available:true,nextWake:null,waitMinutes:0,note:'',visual:'awake',label:''};
 }
 function hhmm(minute){const t=minute%1440;return [Math.floor(t/60),t%60].map(n=>String(n).padStart(2,'0')).join(':');}
 return Object.freeze({phase,conditions,environment,ranged,schedule,format:hhmm,timings:Object.freeze(timings),sleeperIds:Object.keys(dayWorkers)});
})();
