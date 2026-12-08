(function(root,factory){
 const api=factory();
 if(typeof module==='object'&&module.exports)module.exports=api;else root.Depots49=api;
})(typeof globalThis==='object'?globalThis:this,function(){
 'use strict';
 const known=(obj,key)=>typeof key==='string'&&Object.prototype.hasOwnProperty.call(obj,key);
 const depotFinished=s=>['shelter','beacon','relay'].includes(s?.depotOutcome);
 const rokFinished=s=>['common','crew','market'].includes(s?.rok45?.outcome);
 const make=(key,zone,title,hint,stock,xp,clue,mark,build,ready)=>Object.freeze({
  key,zone,title,hint,stock:Object.freeze(stock),xp,
  clue:Object.freeze(clue),mark:Object.freeze(mark),build,ready
 });
 const sites=Object.freeze({
  'depot49-yard':make('depot49-yard','yard','Шкафчик путевой смены',
   'Крышка откинулась. За потёртой курткой лежит записка: «Лёгкое оставил дозорному. Дальше ребята сами решат, что спасать».',
   {raiderjacket:1,rag:1},7,
   {a:'depot49-yard-note',n:'Бирка смены',x:1,y:3,sprite:'propradiobox',h:23},
   {x:3,y:4,sprite:'supplyclosed',h:37},
   'Ведомость путевой смены: «Шкафчик с белым стежком у прохода. Открывать тем, кому в ночь». Внизу обозначили ремонтный двор ВДНХ: туда ушла следующая смена.',
   ()=>true),
  'depot49-recon':make('depot49-recon','depot','Запечатанный ящик обходчиков',
   'Внутри подогнанный комплект разведчика. На кармане тот же белый стежок. Запас оставила смена, которая переносила журнал между дворами.',
   {rig49:1,cartridges:5},16,
   {a:'depot49-recon-note',n:'Карточка обходчиков',x:10,y:3,sprite:'propradiobox',h:23},
   {x:16,y:3,sprite:'supplyclosed',h:40},
   'После закрытия местной смены журнал подписали две стороны. Карточка привязывает номер ящика к ангару. Последняя строка: «Тяжёлое отправили тем, кто держит общий переход. Не перепутайте помощь с платой за вход».',
   depotFinished),
  'depot49-heavy':make('depot49-heavy','rok45-pass','Резерв перехода',
   'После сверки отметок ящик открывается. Под тяжёлой защитой лежит сложенная бумажка: «Белый стежок — чтобы своё не утащить. Чужим своё отдали».',
   {plate49:1,scatter:1,buckshot:4},23,
   {a:'depot49-heavy-note',n:'Последняя подпись смены',x:17,y:20,sprite:'propradiobox',h:23},
   {x:25,y:15,sprite:'supplyclosed',h:43},
   'Резерв записан на смену перехода, а не на одного караульного. После решения о ключах подпись стала действительной; на обороте помечена дальняя стойка.',
   rokFinished)
 });
 const clues=Object.freeze(Object.fromEntries(Object.values(sites).map(v=>[v.clue.a,v])));
 const flagged=(s,k)=>s?.depots49?.evidence?.[k]===true;
 function available(s,k){const v=sites[k];return !!(s&&v?.ready(s)&&flagged(s,k));}
 const defs=Object.freeze(Object.fromEntries(Object.values(sites).map(v=>[v.key,Object.freeze({
  zone:v.zone,title:v.title,hint:v.hint,stock:v.stock,xp:v.xp,gate:s=>available(s,v.key)
 })])));
 const definition=(s,id)=>known(defs,id)?defs[id]:null;
 function points(s){
  if(!s||s.onMap)return [];
  return Object.values(sites).filter(v=>v.zone===s.zone&&v.ready(s)).flatMap(v=>{
   const note={...v.clue,kind:'clue'};
   // Existing cache migration owns partial stock and depletion state.
   if(!flagged(s,v.key)||s.flags?.[v.key])return [note];
   return [note,{...v.mark,a:v.key,n:v.title,kind:'cache'}];
  });
 }
 function inspect(s,id){
  if(!known(clues,id)||!s||s.onMap||s.enemy||s.hp===0)return null;
  const v=clues[id];
  if(s.zone!==v.zone||!v.ready(s))return null;
  const first=!flagged(s,v.key);
  if(!s.depots49||typeof s.depots49!=='object'||Array.isArray(s.depots49))s.depots49={};
  const state=s.depots49;
  if(!state.evidence||typeof state.evidence!=='object'||Array.isArray(state.evidence))state.evidence={};
  state.evidence[v.key]=true;
  return {title:v.clue.n,text:v.build,...(first?{log:v.build}:{})};
 }
 return Object.freeze({points,definition,inspect,sites});
});
