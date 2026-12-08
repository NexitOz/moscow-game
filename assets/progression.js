'use strict';
// Own rules for the offline RPG, not copied character data or perk effects.
const Progression=(()=>{
 const skills={
  melee:{name:'Ближний бой',hint:'+6 п.п. к меткости',limit:5},
  agility:{name:'Проворство',hint:'+1 ОД за ход',limit:2},
  grit:{name:'Стойкость',hint:'−1 урон от укуса; выше уклонение',limit:5},
  tech:{name:'Техника',hint:'Открывает улучшения снаряжения',limit:4},
  medicine:{name:'Медицина',hint:'+1 ОЗ от перевязи',limit:4},
  trail:{name:'Ориентирование',hint:'Открывает «Следопыта»',limit:4}
 };
 const origins={
  guard:{name:'Дежурный',desc:'Знает смены караула и держит удар.',base:{melee:2,grit:1}},
  walker:{name:'Ходок',desc:'Быстрее в схватке и читает обходные пути.',base:{agility:1,trail:2}},
  mechanic:{name:'Ремонтник',desc:'Видит пользу в брошенных запчастях.',base:{tech:2,grit:1}}
 };
 const crew={
  ira:{name:'Ира',role:'Дежурная · защита',base:{grit:3,melee:1},potential:'Силач'},
  vera:{name:'Вера',role:'Фельдшер · поддержка',base:{medicine:3,trail:1},potential:'Полевой медик'},
  denis:{name:'Денис',role:'Связист · техника',base:{tech:3,agility:1},potential:'Оружейник'}
 };
 const perks={
  critical:{name:'Больше критов',level:2,text:'+12 п.п. к шансу крита после попадания.',icon:'critical'},
  blades:{name:'Мастер холодного оружия',level:2,req:{melee:2},text:'Нож: +7 п.п. к меткости и +1 к обычному базовому урону.',icon:'blades'},
  maker:{name:'Оружейник',level:2,req:{tech:2},text:'Можно один раз улучшить складной нож за 2 детали: +1 к минимуму и +2 к максимуму урона.',icon:'maker'},
  brawler:{name:'Силач',level:3,req:{grit:2},alt:{strength:8},text:'После попадания в ближнем бою: 30% шанс лишить цель двух её ходов. Не складывается.',icon:'brawler'},
  scout:{name:'Следопыт',level:2,req:{trail:2},text:'На любом маршруте по карте района жажда растёт на 1 меньше.',icon:'scout'},
  medic:{name:'Полевой медик',level:2,req:{medicine:2},text:'Перевязь восстанавливает ещё на 4 ОЗ больше, поверх навыка медицины.',icon:'medic'},
  quick:{name:'Боевой рефлекс',level:3,req:{agility:1},alt:{agility:7},text:'+1 очко действия в начале своего хода.',icon:'quick'},
  hardy:{name:'Живучий',level:2,req:{grit:1},alt:{endurance:7},text:'+4 к максимуму здоровья и к текущим ОЗ при выборе.',icon:'hardy'}
 };
 const threshold=lv=>{const n=Math.max(0,lv-1);return n<3?32*n:64+(n-2)*(36+4*(n-2));};
 const level=xp=>{const n=Math.max(0,xp||0);let lv=1;while(threshold(lv+1)<=n)lv++;return lv;};
 const spent=s=>Object.keys(skills).reduce((a,k)=>a+(s[k]||0),0);
 const bank=s=>Number.isFinite(s.skillEarned)?s.skillEarned:Math.max(spent(s),2*(level(s.xp)-1));
 const grant=(s,previousBank,before,after)=>{if(after>before)s.skillEarned=previousBank+(after-before)*Attributes.skillRate(s);};
 const has=(s,p)=>s.perks?.includes(p)||false;
 const base=(s,k)=>origins[s.origin]?.base[k]||0;
 const value=(s,k)=>Math.min(skills[k]?.limit??99,base(s,k)+(s[k]||0)+Number(Array.isArray(s.profile?.tags)&&s.profile.tags.includes(k)));
 const points=s=>Math.max(0,bank(s)-spent(s));
 const attributePoints=s=>Attributes.points(s,level(s.xp));
 const tokens=s=>Math.max(0,level(s.xp)-1-(s.perks?.length||0));
 const canTrain=(s,k)=>!!(skills[k]&&points(s)&&value(s,k)<skills[k].limit);
 const meets=(s,k)=>{const p=perks[k];return !!p&&level(s.xp)>=p.level&&(Object.entries(p.req||{}).every(([i,n])=>value(s,i)>=n)||!!p.alt&&Object.entries(p.alt).every(([i,n])=>Attributes.value(s,i)>=n));};
 const canPerk=(s,k)=>meets(s,k)&&!has(s,k)&&tokens(s)>0;
 const canImprove=s=>has(s,'maker')&&s.inventory?.knife>0&&!s.knifeUpgrade&&(s.parts||0)>=2;
 const healing=(s,k)=>k==='rag'?9+value(s,'medicine')+(has(s,'medic')?4:0):({water:2,bread:4,vodka:4}[k]||0);
 const thirst=(s,route)=>Math.max(0,(route==='alley'?2:1)-(has(s,'scout')?1:0));
 const knockout=(s,e,rng=Math.random)=>has(s,'brawler')&&!e.conditions.stagger&&!e.conditions.staggerTurns&&rng()<0.30;
 return {skills,origins,crew,perks,level,threshold,spent,bank,grant,attributePoints,has,base,value,points,tokens,canTrain,meets,canPerk,canImprove,healing,thirst,knockout};
})();
