'use strict';
// Pure tactical game logic: the engine owns movement, HP mitigation and visuals.
const Boss24=(()=>{
 const definition=Object.freeze({id:'watcher',name:'Садовник',skin:'gardenwatcher',hp:50,max:50,xp:58,sight:3,tells:'Кора защищает корпус. Целься в лапы или светящийся шов. Уйди с отмеченного участка или за преграду.'});
 const armored=Object.freeze({id:1,name:'Под корой',speed:1,armor:3,damage:5,slam:11});
 const exposed=Object.freeze({id:2,name:'Открытый шов',speed:2,armor:1,damage:6,slam:13});
 const phase=e=>Number(e?.hp??definition.hp)<=25?exposed:armored;
 const armor=(e,zone='body')=>e?.id!=='watcher'||['fore','hind','seam','eyes','belly'].includes(zone)?0:Math.max(0,phase(e).armor-(zone==='head'?1:0));
 const target=(label,mod,critical,scale,armor,info,mark,effect)=>Object.freeze({label,mod,critical,scale,armor,info,mark,effect});
 const targets=Object.freeze({
  body:target('Кора',0,7,1,1,'Корпус защищён корой.',[51,52]),
  fore:target('Передние лапы',-14,20,.88,0,'Без брони. Крит ослабляет обычный удар.',[82,74],'maul'),
  hind:target('Задние лапы',-10,20,.84,0,'Без брони. Крит замедляет подход.',[18,79],'limp'),
  head:target('Голова',-26,18,1,1,'Маленькая цель под корой.',[83,36]),
  seam:target('Светящийся шов',-18,20,1.15,0,'Обходит броню. Особенно выгоден до раскрытия коры.',[70,43])
 });
 const isPoint=p=>Number.isSafeInteger(p?.x)&&Number.isSafeInteger(p?.y);
 const distance=(a,b)=>Math.abs(a.x-b.x)+Math.abs(a.y-b.y);
 const cross=(x,y)=>[{x,y},{x:x+1,y},{x:x-1,y},{x,y:y+1},{x,y:y-1}];
 function migrate(e){
  if(e?.id!==definition.id)return e;
  const w=e.watcher??{}, warning=isPoint(w.warning)&&[1,2].includes(w.warning.phase)
   ?{x:w.warning.x,y:w.warning.y,phase:w.warning.phase}:null;
  const nonneg=n=>Number.isSafeInteger(n)&&n>=0?n:0;
  return {...e,watcher:{turns:nonneg(w.turns),cooldown:Math.min(2,nonneg(w.cooldown)),warning}};
 }
 function create(x,y){
  return migrate({id:definition.id,name:definition.name,x,y,hp:definition.hp,max:definition.hp,conditions:{},round:1});
 }
 function warningCells(e){
  const w=migrate(e)?.watcher?.warning;
  return w?cross(w.x,w.y):[];
 }
 function step(e,hero,{covered=false}={}){
  if(e?.id!==definition.id||!isPoint(e)||!isPoint(hero)||!(e.hp>0))return {enemy:e,event:'idle',cells:[],damage:0};
  const enemy=migrate(e),w=enemy.watcher,p=phase(enemy),d=distance(e,hero);
  const event=(name,damage=0,cells=[])=>({enemy,event:name,cells,damage,phase:p,speed:enemy.conditions?.limp?1:p.speed});
  w.turns++;
  if(w.warning){
   const cells=cross(w.warning.x,w.warning.y),damage=w.warning.phase===1?armored.slam:exposed.slam;
   w.warning=null;w.cooldown=2;
   if(!cells.some(c=>c.x===hero.x&&c.y===hero.y))return event('dodged',0,cells);
   if(covered)return event('blocked',0,cells);
   return event('slam',damage,cells);
  }
  if(w.cooldown===2){w.cooldown--;return event('recover');}
  if(w.cooldown===0&&d<=3){
   w.warning={x:hero.x,y:hero.y,phase:p.id};
   return event('warning',0,warningCells(enemy));
  }
  if(w.cooldown>0)w.cooldown--;
  if(d===1)return event('strike',Math.max(1,p.damage-(enemy.conditions?.maul?2:0)));
  return event('advance');
 }
 return Object.freeze({definition,targets,phase,armor,create,migrate,warningCells,step});
})();
if(typeof module==='object'&&module.exports)module.exports=Boss24;
