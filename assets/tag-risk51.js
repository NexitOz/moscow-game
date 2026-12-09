(function(root,factory){
 const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.TagRisk51=api;
})(typeof globalThis==='object'?globalThis:this,function(){
 'use strict';
 const foe='tagRelay51',zone='tag51-vent',start='tg51-hazard';
 const routes=Object.freeze({
  fight:{label:'Вступить в бой',minutes:0},
  tech:{label:'Остановить сторожа · Техника 3',minutes:6},
  trail:{label:'Провести за перегородку · Ориентирование 3',minutes:12},
  guided:{label:'Обойти со сменой · 36 мин, +1 жажда',minutes:36},
  won:{label:'Сторож остановлен в бою',minutes:0}
 });
 const own=(o,k)=>Object.hasOwn(o,k);
 function state(s){
  const t=s.tagRisk51;
  if(!t||typeof t!=='object'||Array.isArray(t))return s.tagRisk51={resolved:false,method:null,attempts:0};
  t.method=own(routes,t.method)&&t.method!=='fight'?t.method:null;
  t.resolved=!!t.method&&t.resolved===true;
  t.attempts=Number.isSafeInteger(t.attempts)&&t.attempts>=0?Math.min(t.attempts,999):0;
  if(!t.resolved)t.method=null;return t;
 }
 const safe=s=>s?.zone===zone&&!s.onMap&&!s.enemy&&s.hp>0;
 const rank=(s,k)=>typeof Progression!=='undefined'?Progression.value(s,k):(Number(s?.[k])||0);
 const armor=s=>typeof Gear49!=='undefined'?Gear49.armor(s):(s?.body==='plate49'?5:s?.body==='vest'?3:s?.body==='coat'?1:0);
 const canTrail=s=>rank(s,'trail')>=3||rank(s,'trail')>=2&&s?.tagEvents51?.leads?.lookout===true;
 function offered(s){
  const lookout=s?.tagEvents51?.leads?.lookout===true;
  return [{id:'fight',label:routes.fight.label},{id:'tech',label:routes.tech.label,disabled:rank(s,'tech')<3},{id:'trail',label:lookout?'Пройти по отметке · Ориентирование 2':routes.trail.label,disabled:!canTrail(s)},{id:'guided',label:routes.guided.label}];
 }
 function take(s,id){
  if(!safe(s)||!own(routes,id)||id==='won')return null;
  const t=state(s);if(t.resolved||id==='tech'&&rank(s,'tech')<3||id==='trail'&&!canTrail(s))return null;
  if(id==='fight'){t.attempts++;return {fight:true,log:'Сторож встал поперёк прохода. Следи за подсвеченными клетками.'};}
  t.method=id;t.resolved=true;s.minute=(Number(s.minute)||0)+routes[id].minutes;
  if(id==='guided')s.thirst=Math.min(9,Math.max(0,Number(s.thirst)||0)+1);
  return {resolved:true,xp:id==='guided'?14:27,log:{
   tech:'Релейный сторож перешёл в режим обслуживания. Угроза снята без боя.',
   trail:'Ты провёл сторожа в пустую боковую секцию. До записи можно дойти в тишине.',
   guided:'Смена провела тебя длинным обходом. Сторож остался за перегородкой, но к записи теперь можно пройти.'
  }[id]};
 }
 function victory(s,e){
  if(s?.zone!==zone||e?.id!==foe||e.hp>0||s.onMap)return null;
  const t=state(s);if(t.resolved)return null;
  t.method='won';t.resolved=true;return {xp:62,parts:2,log:'Релейный сторож замер. Две рабочие детали и свободный доступ к записи.'};
 }
 function hit(s,base){
  return Math.max(1,base-armor(s)-rank(s,'grit'));
 }
 return Object.freeze({foe,zone,start,routes,state,safe,rank,armor,canTrail,offered,take,victory,hit});
});
