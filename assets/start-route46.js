'use strict';
// Composed vestibule and underpass describe the fictional 2041 district.
const StartRoute46=(()=>{
 const ids=Object.freeze(['komvest','komkazan']);
 const active=z=>ids.includes(z);
 const local=z=>['square',...ids,'station','service','relay','prospekt'].includes(z);
 const overview=Object.freeze({
  square:'К главному входу: ищи букву М между Ленинградским и Ярославским. В сторону Казанского есть отдельный подуличный переход.',
  komvest:'Сюда выходят с площади. Пройди через вестибюль к лестнице на Кольцевую.',
  komkazan:'С площади сюда спускаются по уцелевшей лестнице. В боковом коридоре осталась камера хранения.',
  station:'Северный эскалатор ведёт в общий вестибюль. К Казанскому есть отдельный переход, если он открыт. На Проспект Мира ведёт перегон Кольцевой.',
  service:'Этот коридор ведёт к насосу; релейная за ним. На площадь можно выйти обратно через платформу и вестибюль.',
  relay:'На поверхность отсюда не выйти: вернись к насосу, затем на платформу.',
  prospekt:'На Комсомольскую ведёт перегон Кольцевой. Свой выход на поверхность ищи у северного торца платформы.'
 });
 const info=Object.freeze({
  komvest:{name:'Общий вестибюль',tag:'КОМСОМОЛЬСКАЯ / СЕВЕРНЫЙ ВХОД',blurb:'С утра луч ложится поперёк полуразобранных турникетов. С одной стороны слышны голоса с площади; с другой работает лампа над спуском на Кольцевую.',actions:[]},
  komkazan:{name:'Переход к Казанскому',tag:'КОМСОМОЛЬСКАЯ / СТОРОНА КАЗАНСКОГО',blurb:'Бывшая камера хранения осталась сухой. За ней люди расчистили боковую галерею к пересадочному переходу. С крышки старых часов отвалилось стекло.',actions:[]}
 });
 const layout=Object.freeze({w:1440,h:840,ox:720,oy:394,dx:47,dy:23,cols:13,rows:13});
 const bounds=()=>({minX:-9,maxX:19,minY:-9,maxY:19});
 const point=(x,y)=>[layout.ox+(x-y)*layout.dx,layout.oy+(x+y)*layout.dy];
 function floor(zone,x,y){
  if(!active(zone))return false;
  const [u,v]=point(x,y);
  const lip=zone==='komvest'?(u<530?470-.19*u:u>920?462-.04*u:475):(u<540?458-.16*u:u>940?468-.05*u:462);
  const gate=gates[zone]?.some(p=>[[p.x,p.y],...(p.cells||[])].some(([a,b])=>x===a&&y===b));
  return u>=46&&u<=1394&&v<=792&&(v>=lip||gate);
 }
 const gates=Object.freeze({
  square:[
   {a:'go:komvest',x:-3,y:2,n:'М · Общий вестибюль',kind:'local',light46:true,cells:[[-4,2],[-3,1],[-3,3]]},
   {a:'go:komkazan',x:5,y:-3,n:'К Казанскому · спуск',kind:'local',light46:true,cells:[[6,-3],[6,-2],[5,-2]]},
   {a:'map',x:7,y:0,n:'В город',kind:'world'}
  ],
  komvest:[
   {a:'go:square',x:-5,y:5,n:'На площадь трёх вокзалов',kind:'local',light46:true,cells:[[-5,6],[-4,5],[-4,6]]},
   {a:'go:station',x:6,y:-5,n:'Эскалатор · Кольцевая',kind:'local',light46:true,cells:[[6,-4],[7,-5],[7,-4]]}
  ],
  komkazan:[
   {a:'go:square',x:-4,y:2,n:'К лестнице на площадь',kind:'local',light46:true,cells:[[-3,2],[-4,3],[-3,3]]},
   {a:'go:station',x:6,y:-6,n:'Боковой переход · Кольцевая',kind:'local',light46:true,cells:[[6,-5],[7,-6],[7,-5]]}
  ],
  station:[
   {a:'go:komvest',x:0,y:8,n:'Эскалатор · общий вестибюль',kind:'local',light46:true,cells:[[-1,8],[-1,9],[0,9]]},
   {a:'go:komkazan',x:7,y:7,n:'Боковой переход · к Казанскому',kind:'local',light46:true,cells:[[6,7],[6,8],[7,8]]},
   {a:'go:service',x:7,y:-2,n:'Служебная дверь · насосная',kind:'local',light46:true,cells:[[8,-2],[8,-1],[7,-1]]},
   {a:'go:prospekt',x:9,y:0,n:'Перегон Кольцевой · Проспект Мира',kind:'local',rail:true,cells:[[10,0],[9,1],[9,-1]]}
  ]
 });
 const spawn=Object.freeze({
  'square:komvest':[-2,3],'square:komkazan':[5,-1],'square:citymap':[2,4],
  'komvest:square':[-4,8],'komvest:station':[7,-2],
  'komkazan:square':[-2,6],'komkazan:station':[7,-3],
  'station:komvest':[1,7],'station:komkazan':[6,6],'station:service':[6,0],'station:prospekt':[8,1]
 });
 const mark={a:'start-kazan-sign',n:'Объявление у прохода',x:5,y:-2,prop:'sign'};
 const signs=s=>s.zone==='komkazan'?[mark]:[];
 const returnAllowed=s=>!!(s.ending||(typeof StartJobs46!=='undefined'&&StartJobs46.effects(s).kazanWayfinding));
 function allowed(s,to){
  if((s.zone==='komkazan'&&to==='station')||(s.zone==='station'&&to==='komkazan'))return returnAllowed(s);
  return null;
 }
 function hint(s,a){
  if(a==='start-map-sign')return 'Кольцевая — через работающий северный эскалатор. Боковой проход к Казанскому выведен отдельно; он не заменяет вход на красную линию.';
  if(a==='start-kazan-sign')return returnAllowed(s)?'Боковая галерея открыта в обе стороны. Через неё можно выйти к Кольцевой или вернуться к Казанскому.':'Обходчики пока не пускают сюда. Кольцевая доступна через общий вестибюль с площади. Можно помочь сверить указатели или вернуться после запуска воды и связи.';
  return '';
 }
 const instant=(from,to)=>active(from)||active(to)||((from==='station'&&to==='service')||(from==='service'&&['station','relay'].includes(to))||(from==='relay'&&to==='service'));
 return Object.freeze({ids,active,local,info,overview,layout,bounds,floor,gates,spawn,signs,returnAllowed,allowed,hint,instant});
})();
if(typeof module==='object'&&module.exports)module.exports=StartRoute46;
