'use strict';
// Fictional companion. Positions and turns are game tiles and abstract stats.
const Hound74=(()=>{
 const kennel='house74-07',name='Шорох', food='houndfood', jaw='biojaw74';
 const dirs=Object.freeze([[0,1],[-1,0],[1,0],[0,-1]]);
 const validPoint=p=>!!p&&Number.isInteger(p.x)&&Number.isInteger(p.y);
 const here=(p,z)=>validPoint(p)&&p.zone===z;
 const dist=(a,b)=>Math.abs(a.x-b.x)+Math.abs(a.y-b.y);
 const available=n=>Number.isSafeInteger(n)&&n>0;
 const copy=p=>({x:p.x,y:p.y});
 const free=s=>s.hp>0&&!s.enemy&&!s.onMap;
 const compatible=s=>s.flags?.futureBiojaw74===true;
 const point=(p,z)=>({x:p.x,y:p.y,zone:z});
 const result=(ok,code,log=null,extra={})=>({ok,code,log,...extra});
 function repair(s){
  const u=s.hound74;
  if(u?.version===1&&['stray','following','waiting'].includes(u.mode)){
   if(typeof u.met!=='boolean')u.met=u.mode!=='stray'||u.met===true;
   if(u.mode==='stray'){if(u.position!==null)u.position=null;if(u.equipped!==null)u.equipped=null;}
   if(u.position!==null&&(!validPoint(u.position)||typeof u.position.zone!=='string'))u.position=null;
   if(u.equipped!==null&&(u.equipped!==jaw||!compatible(s)))u.equipped=null;
   if(u.mode==='waiting'&&!u.position)u.mode='following'; // malformed or legacy snapshot must not lose him
   return u;
  }
  const oldMode=['following','waiting'].includes(u?.mode)?u.mode:'stray';
  const position=oldMode!=='stray'&&validPoint(u?.position)&&typeof u.position.zone==='string'?point(u.position,u.position.zone):null;
  return s.hound74={version:1,mode:oldMode==='waiting'&&!position?'following':oldMode,met:!!u?.met||oldMode!=='stray',
   position,equipped:oldMode!=='stray'&&compatible(s)&&u?.equipped===jaw?jaw:null};
 }
 function active(s){return repair(s).mode==='following';}
 function atKennel(s){return s.zone===kennel&&!s.onMap&&repair(s).mode==='stray';}
 function approach(s){
  if(!atKennel(s)||!free(s))return result(false,'unavailable');
  const h=repair(s), first=!h.met;h.met=true;
  return result(true,first?'met':'known',first?'Ты опускаешься на корточки и даёшь псу самому подойти. На ошейнике затёртое имя: «Шорох».':'Шорох перестал пятиться. Теперь он следит за твоими руками.');
 }
 function feed(s){
  if(!atKennel(s)||!free(s))return result(false,'unavailable');
  const h=repair(s);
  if(!available(s.inventory?.[food]))return result(false,'no-food','Шорох голоден. В доме можно поискать корм.');
  if(--s.inventory[food]===0)delete s.inventory[food];
  h.met=true;h.mode='following';h.position=null;
  return result(true,'recruited','Ты кладёшь корм на пол и отступаешь. Шорох доедает, трогает носом твою ладонь и идёт следом.');
 }
 // Walkable is required: following never invents floor or crosses barriers.
 function reach(start,max,ok,step){
  const out=[{...start,d:0,steps:[]}], visited=new Set([start.x+','+start.y]);
  for(let i=0;i<out.length;i++){
   const p=out[i];if(p.d>=max)continue;
   for(const [x,y] of dirs){
    const q={x:p.x+x,y:p.y+y,d:p.d+1,steps:[...p.steps,[p.x+x,p.y+y]]},key=q.x+','+q.y;
    if(visited.has(key)||!ok(q.x,q.y)||step&&!step(p.x,p.y,q.x,q.y))continue;
    q.followStep=p.d<2?copy(q):p.followStep;
    out.push(q);visited.add(key);
   }
  }
  return out;
 }
 function follow(s,{walkable,step,hero=s,onPath}={}){
  const h=repair(s);if(h.mode!=='following'||s.onMap||!(s.hp>0)||!validPoint(hero)||typeof walkable!=='function')return null;
  const e=s.enemy,ok=(x,y)=>(x!==hero.x||y!==hero.y)&&(!validPoint(e)||x!==e.x||y!==e.y)&&walkable(x,y);
  const old=h.position;
  if(here(old,s.zone)&&ok(old.x,old.y)){
   if(dist(old,hero)<=2&&reach(old,2,ok,step).some(p=>dist(p,hero)===1&&(!step||step(p.x,p.y,hero.x,hero.y))))return copy(old);
   if(s.enemy)return copy(old); // Don't teleport an existing companion during combat.
   const routes=reach(old,8,ok,step).filter(p=>p.d>0&&dist(p,hero)<dist(old,hero))
    .sort((a,b)=>dist(a,hero)-dist(b,hero)||a.d-b.d);
   if(!routes.length)return copy(old);
   h.position=point(routes[0].followStep,s.zone);
   onPath?.(routes[0].steps.slice(0,2));
   return copy(h.position);
  }
  const options=reach(hero,1,ok,step).slice(1);
  if(!options.length)return null;
  h.position=point(options[0],s.zone);
  return copy(h.position);
 }
 function waitingPoint(s){
  const h=repair(s);return h.mode==='waiting'&&!s.onMap&&here(h.position,s.zone)?copy(h.position):null;
 }
 function wait(s,ctx={}){
  const h=repair(s);if(h.mode!=='following'||!free(s))return result(false,'unavailable');
  const p=follow(s,ctx)??(here(h.position,s.zone)?h.position:null);
  if(!p||!validPoint(s)||dist(p,s)>2)return result(false,'no-room','Здесь Шороху негде остаться. Найди свободное место рядом.');
  h.position=point(p,s.zone);h.mode='waiting';
  return result(true,'wait','Шорох устраивается на месте и ждёт тебя.');
 }
 function rejoin(s){
  const p=waitingPoint(s);if(!p||!free(s)||!validPoint(s)||dist(p,s)>2)return result(false,'away','Подойди к Шороху, чтобы снова позвать его с собой.');
  repair(s).mode='following';
  return result(true,'rejoin','Ты окликаешь Шороха. Он встряхивается и пристраивается рядом.');
 }
 function inspect(s){
  const h=repair(s),possessed=available(s.inventory?.[jaw]);
  return {name,mode:h.mode,met:h.met,position:h.position?{...h.position}:null,
   slot:{key:jaw,label:'Биочелюсть',equipped:h.equipped===jaw,locked:!compatible(s)||!possessed&&h.equipped!==jaw}};
 }
 function equip(s,key=jaw){
  const h=repair(s);
  if(h.mode==='stray'||!free(s)||key!==jaw||!compatible(s)||!available(s.inventory?.[jaw])||h.equipped===jaw)
   return result(false,'locked','Слот «Биочелюсть» пока недоступен.');
  if(--s.inventory[jaw]===0)delete s.inventory[jaw];
  h.equipped=jaw;
  return result(true,'equipped','Биочелюсть установлена. Заряд помогает сбить противника с равновесия.');
 }
 function assist(s,e,{opening=false,round=e?.round,walkable,step,armor=0}={}){
  if(opening||s.onMap||!(s.hp>0)||!e||e!==s.enemy||!(e.hp>0)||!validPoint(e)||!validPoint(s)||!active(s)||
      !Number.isSafeInteger(round)||round<1||e.hound74Round===round||typeof walkable!=='function')
   return result(false,'inactive');
  // Save the turn marker on the actual serialized enemy; repeated end-turn
  // animation callbacks or loading mid-turn don't grant another action.
  e.hound74Round=round;
  const h=repair(s),from=follow(s,{walkable,step});
  if(!from||dist(s,e)>4||dist(s,from)>3)return result(false,'too-far');
  const ok=(x,y)=>(x!==s.x||y!==s.y)&&(x!==e.x||y!==e.y)&&walkable(x,y);
  const adjacent=p=>dist(p,e)===1&&(!step||step(p.x,p.y,e.x,e.y));
  const options=reach(from,2,ok,step);
  const to=options.find(adjacent);
  if(!to)return result(false,'blocked');
  const electric=h.equipped===jaw&&compatible(s);
  const protection=Number.isFinite(armor)?Math.max(0,Math.floor(armor)):0;
  const damage=Math.min(e.hp,Math.max(1,(electric?4:3)-protection));
  e.hp=Math.max(0,e.hp-damage);
  if(electric&&e.hp>0){
   if(!e.conditions||typeof e.conditions!=='object')e.conditions={};
   e.conditions.offBalance=true;
  }
  h.position=point(to,s.zone);
  return result(true,'hit',electric?'Шорох хватает цель: '+damage+' урона; разряд сбивает её с равновесия.':'Шорох хватает противника за ногу: '+damage+' урона.',{damage,electric,from,to:copy(to),steps:to.steps});
 }
 return Object.freeze({name,kennel,food,jaw,repair,active,atKennel,approach,feed,follow,waitingPoint,wait,rejoin,inspect,equip,assist});
})();
if(typeof module==='object'&&module.exports)module.exports=Hound74;
