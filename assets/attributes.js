'use strict';
// Base attributes are separate from trainable skills and visual body types.
const Attributes=(()=>{
 const defs={
  strength:{name:'Сила',short:'СИЛ',hint:'Каждое очко меняет базовый урон ближнего боя на 1.'},
  perception:{name:'Восприятие',short:'ВСП',hint:'Каждое очко меняет шанс попадания на 4 п.п.'},
  endurance:{name:'Выносливость',short:'ВЫН',hint:'Каждое очко меняет максимальное здоровье на 3 ОЗ.'},
  agility:{name:'Ловкость',short:'ЛОВ',hint:'Каждые два очка дают 1 ОД; каждое очко меняет уклонение на 2 п.п.'},
  intuition:{name:'Интуиция',short:'ИНТ',hint:'5 п.п. уклонения за очко. При 8 и выше успеваешь сделать ход первым, даже если на тебя напали.'},
  intellect:{name:'Интеллект',short:'УМ',hint:'3–4: одно очко навыка за уровень; 5–6: два; 7–8: три; 9–10: четыре. Только за будущие уровни.'},
  luck:{name:'Удача',short:'УДЧ',hint:'Каждое очко меняет шанс крита после попадания на 3 п.п.'}
 };
 const keys=Object.keys(defs), initialMin=3,initialMax=8,total=40,max=10;
 const neutral=()=>Object.fromEntries(keys.map(k=>[k,5]));
 const presets={
  bruiser:{name:'Крепкий',stats:{strength:7,endurance:7,luck:6}},
  runner:{name:'Проворный',stats:{agility:8,perception:7}},
  instinct:{name:'Чуткий',stats:{intuition:8,luck:7}},
 };
 const clean=(a,cap=max)=>Object.fromEntries(keys.map(k=>[k,Math.min(cap,Math.max(initialMin,Number.isFinite(a?.[k])?Math.round(a[k]):5))]));
 const start=a=>clean(a,initialMax);
 const left=a=>total-Object.values(start(a)).reduce((x,y)=>x+y,0);
 const value=(s,k)=>cleanValue(s?.attributes?.[k]);
 const cleanValue=x=>Math.min(max,Math.max(initialMin,Number.isFinite(x)?Math.round(x):5));
 const change=(a,k,dir)=>{
  const v=start(a);if(!defs[k]||dir!==1&&dir!==-1)return v;
  if(dir>0&&left(a)<=0)return v;
  v[k]=Math.min(initialMax,Math.max(initialMin,v[k]+dir));return v;
 };
 const preset=k=>k==='reset'?neutral():presets[k]?{...neutral(),...presets[k].stats}:neutral();
 const effective=(s,k)=>value(s,k)+(typeof Gear49==='undefined'?0:Gear49.bonus(s,k));
 const delta=(s,k)=>effective(s,k)-5;
 const damage=s=>delta(s,'strength');
 const accuracy=s=>4*delta(s,'perception');
 const health=s=>3*delta(s,'endurance');
 const actions=s=>Math.floor(delta(s,'agility')/2);
 const dodge=s=>2*delta(s,'agility')+5*delta(s,'intuition');
 const initiative=s=>effective(s,'intuition')>=8;
 const skillRate=s=>value(s,'intellect')<5?1:Math.min(4,2+Math.floor((value(s,'intellect')-5)/2));
 const critical=s=>3*delta(s,'luck');
 const milestones=lv=>Math.floor(lv/2);
 const points=(s,lv)=>Math.max(0,milestones(lv)-(s.attrSpent||0));
 const signed=n=>(n>0?'+':n<0?'−':'')+Math.abs(n);
 const effect=(s,k)=>{
  switch(k){
   case 'strength':return signed(damage(s))+' к урону';
   case 'perception':return signed(accuracy(s))+' п.п. попадания';
   case 'endurance':return signed(health(s))+' ОЗ';
   case 'agility':return signed(actions(s))+' ОД · '+signed(2*delta(s,k))+' п.п. уклонения';
   case 'intuition':return signed(5*delta(s,k))+' п.п. уклонения'+(initiative(s)?' · первый ход':'');
   case 'intellect':return skillRate(s)+' очк. навыков / уровень';
   case 'luck':return signed(critical(s))+' п.п. крита';
  }
 };
 return {defs,keys,initialMin,initialMax,max,total,neutral,presets,start,left,clean,value,effective,change,preset,delta,damage,accuracy,health,actions,dodge,initiative,skillRate,critical,milestones,points,signed,effect};
})();
