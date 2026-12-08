'use strict';
// NPCs on the sides of a single tactical encounter. All pressure and sprites are fictional.
const Contacts31=(()=>{
 const entries=Object.freeze({
  rover31:{skin:'rover31',kind:'machine',height:49,speed:2,damage:6,armor:1,tell:'Ровер светит жёлтым перед рывком. Уйди с подсвеченного участка.'},
  sentinel31:{skin:'sentinel31',kind:'machine',height:100,speed:1,damage:8,armor:2,tell:'Служебный робот заряжает дугу. Сместись с подсвеченного участка или за сплошную преграду.'},
  redtower40:{skin:'redtower',kind:'machine',height:127,speed:1,damage:10,armor:3,tell:'Перед ударом Шлагбаум помечает пол. Когда корпус треснет, опасный участок станет шире.'},
  sokdog41:{skin:'sokdog',kind:'animal',height:64,speed:2,damage:5,armor:0,tell:'Собаки заходят с разных сторон. Выбирай ближайшую цель или меняй позицию.'},
  sokraider41:{skin:'roadraider',kind:'human',reach:5,height:105,speed:1,damage:7,armor:1,tell:'У налётчиков разные углы обзора. Переключай цель или уходи за укрытие.'},
  sokgang41:{skin:'bodycoat',kind:'human',reach:3,height:103,speed:1,damage:6,armor:1,tell:'Компания действует сообща. Не давай противникам обойти тебя.'},
  burrow31:{skin:'burrow31',kind:'animal',height:83,speed:3,damage:7,armor:0,tell:'Этот мутант быстро сокращает дистанцию. Прицельный удар по ногам замедляет его.'}
 });
 const entry=id=>Object.hasOwn(entries,id)?entries[id]:null;
 const machine=id=>entry(id)?.kind==='machine';
 const starts=(p,q)=>p.x===q.x&&p.y===q.y;
 const dist=(p,q)=>Math.abs(p.x-q.x)+Math.abs(p.y-q.y);
 const axial=[[1,0],[-1,0],[0,1],[0,-1]];
 const machineTargets=t=>({
  body:{...t.body,label:'Обшивка',info:'Самая доступная цель.'},
  fore:{...t.fore,label:'Привод атаки',info:'При крите: ослабляет атаку.',mark:[68,56]},
  hind:{...t.hind,label:'Ходовая',info:'При крите: ограничивает движение.',mark:[72,88]},
  head:{...t.head,label:'Контроллер',info:'При крите: сбой на следующий ход.',mark:[48,25]},
  eyes:{...t.eyes,label:'Оптика',info:'При крите: снижает точность.',mark:[24,38]}
 });
 function init(e,source){
  if(!entry(e?.id))return e;
  if(e.id==='redtower40')e.isolated40=source?.isolated===true;
  const a=source?.support;
  if((a?.side==='ally'||a?.side==='enemy')&&Number.isInteger(a.x)&&Number.isInteger(a.y)){
   e.support31={side:a.side,x:a.x,y:a.y,name:a.name,sprite:a.sprite,charges:3};
  }
  return e;
 }
 function warning(e){
  const w=e?.warning31;
  if(!w||!entry(e.id))return [];
  if(e.id==='rover31'||(e.id==='redtower40'&&w.wide))return [w,...axial.map(([x,y])=>({x:w.x+x,y:w.y+y}))];
  return [w];
 }
 function armor(e,part){return entry(e?.id)&&part==='body'?(e.id==='redtower40'&&e.isolated40?1:entry(e.id).armor)+(e.support31?.brace?2:0):0;}
 function turn(e,p,env){
  const d=entry(e.id),c=e.conditions,red=e.id==='redtower40',ranged=e.id==='sentinel31'||red||d?.reach>1,reach=red?(e.isolated40?4:6):d?.reach||(ranged?5:1);
  if(!d)return null;
  const wide=red&&e.hp<=Math.ceil(e.max/2),speed=wide?2:d.speed;
  if(e.warning31){
   const threatened=warning(e).some(q=>starts(q,p)),line=env.line(e,p);
   delete e.warning31;
   if(!threatened||line.blocked||line.distance>reach+1)return {kind:'evaded'};
   if(c.blind&&env.random()<.30)return {kind:'evaded'};
   return {kind:'attack',hit:true,ranged,damage:Math.max(1,d.damage-(red&&e.isolated40?2:0)-env.armor-(c.maul?2:0)-(line.cover&&reach>1?2:0))};
  }
  let steps=[],line=env.line(e,p);
  if(line.blocked||line.distance>reach||(reach===1&&dist(e,p)>1)){
   steps=env.path(e,p).slice(0,c.limp||env.off?1:speed);
   if(steps.length){[e.x,e.y]=steps.at(-1);line=env.line(e,p);}
  }
  if(line.blocked||line.distance>reach||(reach===1&&dist(e,p)>1))return {kind:steps.length?'advance':'wait',steps};
  if(machine(e.id)){e.warning31={x:p.x,y:p.y,...(wide?{wide:true}:{})};return {kind:'warning',steps};}
  const hit=env.random()*100<Math.max(14,86-5*env.guard-env.dodge-(c.blind?30:0)-(env.off?19:0)-(ranged&&line.cover?19:0));
  return {kind:'attack',hit,steps,ranged,damage:hit?Math.max(1,d.damage-env.armor-(c.maul?3:0)):0};
 }
 function aid(e,p,line){
  const a=e.support31;
  if(!a||!a.charges||!p.hp)return null;
  if(a.side==='ally'){
   const sight=line(a,e);
   if(sight.blocked||sight.distance>9)return null;
   a.charges--;
   const damage=Math.min(e.hp,sight.cover?2:4);
   e.hp-=damage;
   return {actor:a,damage,log:a.name+' отвлекает противника и наносит '+damage+' урона.'};
  }
  const sight=line(a,e);
  if(sight.blocked||sight.distance>9)return null;
  if(machine(e.id)&&e.hp<e.max){
   const recovery=Math.min(4,e.max-e.hp);
   e.hp+=recovery;a.charges--;
   return {actor:a,log:a.name+' восстанавливает роботу '+recovery+' ОЗ.'};
  }
  a.charges--;a.brace=true;
  return {actor:a,log:a.name+' помогает цели укрыться. Корпус лучше защищён до конца твоего хода.'};
 }
 return Object.freeze({entry,init,machine,machineTargets,warning,armor,turn,aid});
})();
