'use strict';
// Fictional creature balance; radii and speed refer to tiles and turns.
const Fauna22=(()=>{
 const entries=Object.freeze({
  blind:Object.freeze({
   id:'blind',name:'Слепень',hp:21,sight:3,speed:3,xp:18,skin:'mutantblind',
   damage:5,armor:0,accuracy:78,
   tells:'Прислушивается к шагам. На бег реагирует раньше остальных; обходи его шагом или сбей темп, попав по задним лапам.'
  }),
  shell:Object.freeze({
   id:'shell',name:'Панцирник',hp:31,sight:2,speed:1,xp:24,skin:'mutantshell',
   damage:8,armor:3,accuracy:69,
   tells:'Медленно разворачивается, зато прикрыт панцирем. Передние и задние лапы не закрыты бронёй.'
  })
 });
 const safe=id=>Object.hasOwn(entries,id)?entries[id]:null;
 const armor=(id,zone)=>{
  const d=safe(id);
  if(!d)return 0;
  if(zone==='fore'||zone==='hind'||zone==='eyes'||zone==='belly')return 0;
  return zone==='head'?Math.max(0,d.armor-1):d.armor;
 };
 const aggression=(id,run)=>{
  const d=safe(id);
  return d?d.sight+(run?(id==='blind'?2:1):0):0;
 };
 const roadmap=Object.freeze([
  Object.freeze({name:'Фонарник',habitat:'Сухие кабельные галереи',sign:'Под стеной два отражённых пятна, которые перемещаются не вместе со светом.',mechanic:'Стоит неподвижно, пока луч не задержится на нём. Первый ход тратит на замах; его можно переждать за углом.',status:'концепт'}),
  Object.freeze({name:'Гулец',habitat:'Затопленные камеры',sign:'В неподвижной воде расходятся несколько волн.',mechanic:'В воде сокращает дистанцию быстрее. Сухая площадка заставляет его заходить обходом.',status:'концепт'}),
  Object.freeze({name:'Нитевик',habitat:'Пустые павильоны с высокими потолками',sign:'На оконной раме видны ленты оболочки.',mechanic:'Держится у укрытий и один раз меняет позицию после ранения. Путь назад не перекрывает.',status:'концепт'})
 ]);
 return Object.freeze({entries,armor,aggression,roadmap});
})();
