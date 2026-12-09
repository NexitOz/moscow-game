'use strict';
// Fictional monsters for the road encounters; all values are in game tiles/turns.
const Apex33=(()=>{
 const entries=Object.freeze({
  tagRelay51:Object.freeze({id:'tagRelay51',name:'Релейный сторож',skin:'sentinel31',hp:42,xp:62,damage:7,heavy:14,armor:3,speed:2,windup:7,recovery:1,openArmor:0,mark:'cross',tells:'Строит крест из красных клеток. Сойди с отметок; после удара защита корпуса исчезает на ход.'}),
  elite33:Object.freeze({id:'elite33',name:'Рваный Гривень',skin:'apexelite33',hp:38,xp:38,damage:6,heavy:10,armor:1,speed:2,windup:3,recovery:1,openArmor:0,mark:'lane',tells:'Перед броском припадает к земле. Уйди поперёк отмеченной полосы; после прыжка открыта грудь.'}),
  apex33:Object.freeze({id:'apex33',name:'Плитолом',skin:'apexalpha33',hp:57,xp:63,damage:8,heavy:15,armor:3,speed:1,windup:3,recovery:2,openArmor:1,mark:'cross',tells:'Поднимает передние лапы перед ударом по площади. Уйди из креста или за преграду; открытые лапы не защищены.'})
 });
 const has=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
 const spec=id=>has(entries,id)?entries[id]:null;
 const integer=n=>Number.isSafeInteger(n)&&n>=0?n:0;
 const point=p=>Number.isSafeInteger(p?.x)&&Number.isSafeInteger(p?.y);
 const dist=(a,b)=>Math.abs(a.x-b.x)+Math.abs(a.y-b.y);
 function migrate(e){
  const d=spec(e?.id);if(!d)return e;
  const a=e.apex??{},warning=point(a.warning)&&['x','y'].includes(a.warning.axis)?{x:a.warning.x,y:a.warning.y,axis:a.warning.axis}:null;
  return {...e,apex:{turns:integer(a.turns),stage:warning?'aim':a.stage==='recover'?'recover':'ready',remaining:Math.min(d.recovery,integer(a.remaining)),warning}};
 }
 function create(id,x,y){
  const d=spec(id);return d&&migrate({id,name:d.name,x,y,hp:d.hp,max:d.hp,conditions:{},round:1});
 }
 function warningCells(e){
  const w=e?.apex?.warning,d=spec(e?.id);
  if(!d||!point(w)||!['x','y'].includes(w.axis))return [];
  const offsets=d.mark==='cross'?[[0,0],[1,0],[-1,0],[0,1],[0,-1]]:w.axis==='x'?[[0,0],[1,0],[-1,0]]:[[0,0],[0,1],[0,-1]];
  return offsets.map(([x,y])=>({x:w.x+x,y:w.y+y}));
 }
 function armor(e,zone){
  const d=spec(e?.id);if(!d||['fore','hind','eyes','belly'].includes(zone))return 0;
  const n=e.apex?.stage==='recover'?d.openArmor:d.armor;
  return Math.max(0,n-(zone==='head'?1:0));
 }
 function step(e,hero,{covered=false}={}){
  const d=spec(e?.id);
  if(!d||!point(e)||!point(hero)||!(e.hp>0))return {enemy:e,event:'idle',cells:[],damage:0,speed:0};
  const enemy=migrate(e),a=enemy.apex;
  a.turns++;
  function ev(event,damage=0,cells=[],speed=0){return {enemy,event,cells,damage,speed:enemy.conditions?.limp?Math.min(speed,1):speed};}
  const warn=()=>{
   a.stage='aim';a.warning={x:hero.x,y:hero.y,axis:Math.abs(e.x-hero.x)>=Math.abs(e.y-hero.y)?'x':'y'};
   return ev('warning',0,warningCells(enemy));
  };
  if(a.turns<=2){ // telegraph at the earliest on turn 2; never deal damage on either turn
   if(a.turns===2&&dist(e,hero)<=d.windup)return warn();
   return ev('stalk',0,[],dist(e,hero)>1?1:0);
  }
  if(a.warning){
   const cells=warningCells(enemy);
   a.warning=null;a.stage='recover';a.remaining=d.recovery;
   if(!cells.some(p=>p.x===hero.x&&p.y===hero.y))return ev('dodged',0,cells);
   if(covered)return ev('blocked',0,cells);
   return ev('slam',d.heavy,cells);
  }
  if(a.stage==='recover'&&a.remaining>0){
   a.remaining--;return ev('recover');
  }
  if(a.stage==='recover'){
   a.stage='ready';
   if(dist(e,hero)===1)return ev('strike',Math.max(1,d.damage-(enemy.conditions?.maul?2:0)));
   return ev('advance',0,[],d.speed);
  }
  if(dist(e,hero)<=d.windup)return warn();
  return ev('advance',0,[],d.speed);
 }
 return Object.freeze({entries,spec,migrate,create,step,warningCells,armor});
})();
if(typeof module==='object'&&module.exports)module.exports=Apex33;
