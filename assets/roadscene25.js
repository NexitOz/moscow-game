'use strict';
// Short tactical detours off the travel map. They are not metro stations and do not count as visits.
const RoadScene25=(()=>{
 const surface=Object.freeze({cols:14,rows:10,w:1440,h:840,ox:627,oy:272,dx:49,dy:22});
 const tunnel=Object.freeze({...surface,oy:294});
 const arena=zone=>zone==='roadyard'||zone==='railtunnel'||SiteScene28.zone(zone);
 const layout=zone=>SiteScene28.zone(zone)?SiteScene28.layout:zone==='railtunnel'?tunnel:surface;
 const bounds=()=>({minX:-8,maxX:22,minY:-9,maxY:18});
 const spawn=Object.freeze([2,7]);
 const trader=Object.freeze({a:'roadtrade',n:'Торговка Зоя',x:4,y:6});
 const types=Object.freeze({
  trader:{label:'Попутная торговка',intro:'У стены сидит Зоя: меняется с попутчиками и не препятствует проходу.'},
  raider:{label:'Мародёр',intro:'Из-за груды бетона вышел мародёр. Он требует отдать рюкзак. Можно дать отпор или добраться до дальней зоны в обход.',foe:{id:'roadraider',name:'Мародёр',x:7,y:6,hp:24,skin:'roadraider',xp:16}},
  beast:{label:'Степной слепень',intro:'Из-за старых ящиков выскочил слепень. Можно сражаться или добежать до зелёной полосы по ходам.',foe:{id:'roadbeast',name:'Слепень у путей',x:7,y:6,hp:21,xp:13,skin:'mutantblind',speed:2,damage:5,accuracy:75}},
  ...(typeof Apex33==='undefined'?{}:Object.fromEntries(Object.values(Apex33.entries).map(d=>[d.id,{
   label:d.name, intro:d.id==='apex33'?'Плитолом заслонил улицу. Отход назад ещё открыт. Следи за отмеченным участком, если решишь драться.':'Гривень вышел из укрытия. Если не готов к бою, отступи к ближней зелёной полосе.',
   foe:{...d,x:7,y:6}
  }])))
 });
 const speech=Object.freeze({
  road_hello:{actor:'zoya',text:'Не тянись к оружию. Я Зоя. Есть вода, перевязи и патроны. Покажи, что у тебя в сумке. Если ничего не нужно, дорога свободна.'},
  road_bye:{actor:'zoya',text:'Удачной дороги. Если услышишь шаги за спиной, не жди, пока окликнут.'}
 });
 const gate=(rear=false)=>[{a:'roadexit',x:12,y:5,n:'Продолжить путь',kind:'local'},...(rear?[{a:'roadback33',x:1,y:8,n:'Отступить назад',kind:'local',cells:[[0,8],[0,9],[1,9]]}]:[])];
 const rails=[{x:6,y:5,kind:'solid'},{x:6,y:6,kind:'solid'},{x:7,y:4,kind:'cover'},{x:8,y:4,kind:'cover'},{x:9,y:7,kind:'solid'},{x:9,y:8,kind:'cover'},{x:11,y:7,kind:'cover'}];
 const yard=[{x:6,y:4,kind:'solid'},{x:6,y:5,kind:'solid'},{x:7,y:4,kind:'cover'},{x:8,y:7,kind:'cover'},{x:9,y:8,kind:'solid'},{x:10,y:5,kind:'cover'},{x:9,y:3,kind:'cover'}];
 const terrain=zone=>SiteScene28.zone(zone)?SiteScene28.block[zone]:zone==='railtunnel'?rails:yard;
 function floor(zone,x,y){
  if(SiteScene28.zone(zone))return SiteScene28.floor(zone,x,y);
  const a=layout(zone),u=a.ox+(x-y)*a.dx,v=a.oy+(x+y)*a.dy;
  // Margins use the visibly paved ground of the original scene, not backdrop scenery.
  return u>=25&&u<=a.w-24&&v<=a.h-23&&v>=(zone==='railtunnel'?272:480-.166*u);
 }
 const metro=(from,to)=>[['station','prospekt'],['prospekt','vdnh'],['mir-orange','vdnh'],['turg34','kitay48-platform'],['vdnh','botanic'],['botanic','sviblovo'],['sviblovo','babush']].some(([a,b])=>from===a&&to===b||from===b&&to===a);
 return Object.freeze({arena,layout,bounds,spawn,trader,types,speech,gate,terrain,floor,metro});
})();
