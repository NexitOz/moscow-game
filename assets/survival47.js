'use strict';
// Minute-based survival. No DOM, random numbers, date, or gameplay globals.
const Survival47=Object.freeze((()=>{
 const names=Object.freeze({wait30:30,wait60:60,wait180:180,sleep120:120,sleep360:360,dawn:0});
 const terrainRate=Object.freeze({urban:125,road:122,forest:135,field:115,bridge:119,hot:105,indoor:135,metro:135,shelter:135});
 const cap=(n,lo,hi)=>Math.max(lo,Math.min(hi,Number.isFinite(n)?n:lo));
 const minute=s=>Math.floor(cap(s?.minute,0,1e9));
 function status(s){
  const h=cap(s?.hunger,0,9),t=cap(s?.thirst,0,9),f=cap(s?.survival47?.fatigue,0,12);
  const weak=h>=7||t>=7||f>=8,exhausted=f>=10;
  const apPenalty=Math.min(3,Number(h>=7)+Number(t>=7)+Number(f>=8)+Number(t>=9||h>=9||exhausted));
  const reasons=[];
  if(h>=7)reasons.push('голод');if(t>=7)reasons.push('жажда');if(f>=8)reasons.push(exhausted?'истощение':'усталость');
  return {hunger:h,thirst:t,fatigue:Math.round(f*10)/10,weak,exhausted,canRun:!weak,apPenalty,
   stumble:!!s?.survival47?.stumble&&exhausted,reason:reasons.join(', ')};
 }
 function state(s){
  const now=minute(s);let o=s.survival47;
  if(!o||typeof o!=='object'||Array.isArray(o))o=s.survival47={last:now};
  if(!Number.isFinite(o.last)||o.last<0)o.last=now;
  o.food=cap(o.food,0,.999999999);o.water=cap(o.water,0,.999999999);o.strain=cap(o.strain,0,.999999999);
  o.fatigue=cap(o.fatigue,0,12);o.stumble=o.stumble===true;
  o.level=Number.isInteger(o.level)?cap(o.level,0,7):0;
  s.hunger=cap(s.hunger,0,9);s.thirst=cap(s.thirst,0,9);
  return o;
 }
 function signals(s,o){
  const old=o.level;
  const n=Number(s.hunger>=7)+2*Number(s.thirst>=7)+4*Number(o.fatigue>=10),warnings=[];
  if(n&1&&!(old&1))warnings.push('Сильный голод: шаг тяжелеет, бег недоступен.');
  if(n&2&&!(old&2))warnings.push('Сильная жажда: нужна вода. Бег недоступен.');
  if(n&4&&!(old&4)){warnings.push('Истощение: дай себе передышку или найди безопасное место для сна.');o.stumble=true;}
  if(!(n&4))o.stumble=false;
  o.level=n;return warnings;
 }
 function clock(s,o,elapsed,terrain,mode='walk'){
  if(!elapsed)return;
  // Dehydration is slower underground and in shelter; resource pressure still
  // accumulates during both waiting and sleeping. Fatigue is not a death timer.
  const sleep=mode==='sleep', hf=sleep?220:180, tw=(terrainRate[terrain]||125)*(sleep?1.12:1);
  const atMax=Math.max(0,elapsed-Math.max(0,Math.min((9-s.hunger-o.food)*hf,(9-s.thirst-o.water)*tw)));
  o.food+=elapsed/hf;
  o.water+=elapsed/tw;
  const food=Math.floor(o.food+1e-10),water=Math.floor(o.water+1e-10);
  if(food){s.hunger=Math.min(9,s.hunger+food);o.food=Math.max(0,o.food-food);}
  if(water){s.thirst=Math.min(9,s.thirst+water);o.water=Math.max(0,o.water-water);}
  if(mode==='walk')o.fatigue=cap(o.fatigue+elapsed/180,0,12);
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
  return {elapsed,warnings,fatigue:status(s).fatigue,changed:before!==JSON.stringify([s.hunger,s.thirst,o,s.hp])};
 }
 function exert(s,{tiles=0,running=false,combat=0}={}){
  const o=state(s),old=o.fatigue;
  const stress=s.hunger>=9&&s.thirst>=9?2:s.hunger>=9||s.thirst>=9?1.5:1;
  o.fatigue=cap(o.fatigue+(cap(tiles,0,256)*(running?.085:.045)+cap(combat,0,20)*.20)*stress,0,12);
  const warnings=signals(s,o);
  return {elapsed:0,warnings,fatigue:status(s).fatigue,changed:o.fatigue!==old||warnings.length>0};
 }
 function acknowledgeStumble(s){
  const o=state(s),was=status(s).stumble;o.stumble=false;return was;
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
  if(sleeping){
   o.fatigue=Math.max(0,o.fatigue-(dur===120?3.5:8));
   if(nourished&&safe&&s.hp>0&&s.hp<maxHP)s.hp=Math.min(maxHP,s.hp+(dur===120?2:6));
  }else if(safe){o.fatigue=Math.max(0,o.fatigue-Math.min(2,dur/90));}
  const reason=sleeping?(nourished?'Сон снимает усталость и немного лечит. Расход еды и воды продолжается.':'Сон снимает усталость, но без еды или воды здоровье не восстановится.') :
   'Ожидание не утоляет голод и жажду.'+(safe?' В безопасном месте можно немного передохнуть.':'');
  return {allowed:true,reason,minutes:dur,warnings:[...past.warnings,...signals(s,o)],before,after:view(s)};
 }
 function forecast(s,action,opts){
  return predict({...s,survival47:s.survival47&&{...s.survival47}},action,opts);
 }
 function rest(s,action,opts){return predict(s,action,opts);}
 return {status,sync,exert,acknowledgeStumble,forecast,rest};
})());
if(typeof module==='object'&&module.exports)module.exports=Survival47;
