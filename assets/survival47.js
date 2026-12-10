'use strict';
// Minute-based survival. No DOM, random numbers, date, or gameplay globals.
const Survival47=Object.freeze((()=>{
 const names=Object.freeze({wait30:30,wait60:60,wait180:180,sleep120:120,sleep360:360,dawn:0});
 const terrainRate=Object.freeze({urban:125,road:122,forest:135,field:115,bridge:119,hot:105,indoor:135,metro:135,shelter:135});
 const cap=(n,lo,hi)=>Math.max(lo,Math.min(hi,Number.isFinite(n)?n:lo));
 const minute=s=>Math.floor(cap(s?.minute,0,1e9));
 function status(s){
  const h=cap(s?.hunger,0,9),t=cap(s?.thirst,0,9);
  const weak=h>=7||t>=7;
  const apPenalty=Math.min(3,Number(h>=7)+Number(t>=7)+Number(t>=9||h>=9));
  const reasons=[];
  if(h>=7)reasons.push('голод');if(t>=7)reasons.push('жажда');
  return {hunger:h,thirst:t,weak,canRun:!weak,apPenalty,reason:reasons.join(', ')};
 }
 function state(s){
  const now=minute(s);let o=s.survival47;
  if(!o||typeof o!=='object'||Array.isArray(o))o=s.survival47={last:now};
  if(!Number.isFinite(o.last)||o.last<0)o.last=now;
  o.food=cap(o.food,0,.999999999);o.water=cap(o.water,0,.999999999);o.strain=cap(o.strain,0,.999999999);
  // Strip legacy fatigue while preserving the food/water clock, step counter and warning bits.
  if(Object.hasOwn(o,'fatigue'))delete o.fatigue;
  if(Object.hasOwn(o,'stumble'))delete o.stumble;
  o.level=Number.isInteger(o.level)?o.level&3:0;
  s.hunger=cap(s.hunger,0,9);s.thirst=cap(s.thirst,0,9);
  return o;
 }
 function signals(s,o){
  const old=o.level;
  const n=Number(s.hunger>=7)+2*Number(s.thirst>=7),warnings=[];
  if(n&1&&!(old&1))warnings.push('Сильный голод: шаг тяжелеет, бег недоступен.');
  if(n&2&&!(old&2))warnings.push('Сильная жажда: нужна вода. Бег недоступен.');
  o.level=n;return warnings;
 }
 function clock(s,o,elapsed,terrain,mode='walk'){
  if(!elapsed)return;
  // Dehydration is slower underground and in shelter; resource pressure still
  // accumulates during both waiting and sleeping.
  const sleep=mode==='sleep', hf=sleep?220:180, tw=(terrainRate[terrain]||125)*(sleep?1.12:1);
  const atMax=Math.max(0,elapsed-Math.max(0,Math.min((9-s.hunger-o.food)*hf,(9-s.thirst-o.water)*tw)));
  o.food+=elapsed/hf;
  o.water+=elapsed/tw;
  const food=Math.floor(o.food+1e-10),water=Math.floor(o.water+1e-10);
  if(food){s.hunger=Math.min(9,s.hunger+food);o.food=Math.max(0,o.food-food);}
  if(water){s.thirst=Math.min(9,s.thirst+water);o.water=Math.max(0,o.water-water);}
  if(mode==='walk'&&(s.hunger>=9||s.thirst>=9)&&s.hp>10){
   // Time at the cap is not lethal; the HP floor protects old saves and avoids
   // unexpectedly trapping a player after a trip. It never heals existing HP.
   o.strain+=atMax/240;
   const hit=Math.floor(o.strain+1e-10);
   if(hit){s.hp=Math.max(10,s.hp-hit);o.strain=Math.max(0,o.strain-hit);}
  }else if(s.hunger<9&&s.thirst<9)o.strain=0;
 }
 function sync(s,{terrain='urban'}={}){
  const before=JSON.stringify([s.hunger,s.thirst,s.survival47,s.hp]);
  const o=state(s),now=minute(s),elapsed=Math.min(1440,Math.max(0,now-o.last));
  o.last=Math.max(o.last,now);clock(s,o,elapsed,terrain);
  const warnings=signals(s,o);
  return {elapsed,warnings,changed:before!==JSON.stringify([s.hunger,s.thirst,o,s.hp])};
 }
 function view(s){
  const q=status(s);return {...q,hp:Number(s.hp)||0,minute:minute(s)};
 }
 function predict(s,action,{safe=false,terrain='urban',maxHP=30}={}){
  const now=minute(s),before=view(s);
  if(!Object.prototype.hasOwnProperty.call(names,action))
   return {allowed:false,reason:'Неизвестный режим отдыха.',minutes:0,warnings:[],before,after:before};
  const sleeping=action.startsWith('sleep');
  if(sleeping&&!safe)return {allowed:false,reason:'Спать можно только в безопасном месте.',minutes:0,warnings:[],before,after:before};
  const dur=action==='dawn'?(360-(now%1440)+1440)%1440:names[action];
  if(!dur)return {allowed:true,reason:'Уже рассвет. Время не меняется.',minutes:0,warnings:[],before,after:before};
  const o=state(s),past=sync(s,{terrain});
  clock(s,o,dur,sleeping?'shelter':terrain,sleeping?'sleep':'wait');
  s.minute=now+dur;o.last=Math.max(o.last,s.minute);
  const nourished=s.hunger<=5&&s.thirst<=5;
  if(sleeping&&nourished&&s.hp>0&&s.hp<maxHP)s.hp=Math.min(maxHP,s.hp+(dur===120?2:6));
  const reason=sleeping?(nourished?'Сон восстанавливает немного здоровья. Голод и жажда продолжают расти.':'При сильном голоде или жажде сон не восстановит здоровье.') :
   'Ожидание не утоляет голод и жажду.';
  return {allowed:true,reason,minutes:dur,warnings:[...past.warnings,...signals(s,o)],before,after:view(s)};
 }
 function forecast(s,action,opts){
  return predict({...s,survival47:s.survival47&&{...s.survival47}},action,opts);
 }
 function rest(s,action,opts){return predict(s,action,opts);}
 return {status,sync,forecast,rest};
})());
if(typeof module==='object'&&module.exports)module.exports=Survival47;
