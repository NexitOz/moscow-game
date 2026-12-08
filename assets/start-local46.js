'use strict';
// Runtime adapters, optional physical outcomes, and UI for the starting district.
const StartLocal46=(()=>{
 const jobAnchors={
  startclaim:{x:3,y:4,sprite:'marta'},
  startbaggage:{x:-3,y:8,prop:'suitcase'},
  startsign:{x:4,y:0,prop:'sign'},
  startira:{x:4,y:2,n:'Журнал Иры',prop:'dispatch'},
  startmedicine:{x:3,y:3,prop:'dispatch'},
  startvera:{x:3,y:4,n:'Ведомость приёмной',prop:'dispatch'}
 };
 const sites=Object.freeze({
  square:[[0,5],[2,2],[5,4]],komvest:[[0,5],[6,2],[8,1]],
  komkazan:[[0,7],[4,2],[7,2]],station:[[2,3],[5,4],[1,3]],service:[[3,3],[4,4]],relay:[[3,5],[5,2]]
 });
 const notes=s=>StartJobs46.effects(s), cargo=s=>s.flags||{};
 function outcomes(s){
  const n=notes(s), taken=cargo(s);
  const a=[];
  if(s.zone==='square'&&n.baggage==='rack'&&!taken.start46Part)a.push({a:'start46-rack',n:'Прокат у Нины · запасная деталь',x:3,y:3,prop:'crates'});
  if(!taken.start46Dressing&&n.medicine==='handoff'&&s.zone==='station')a.push({a:'start46-dressing',n:'Перевязь у ночной смены',x:3,y:3,prop:'medkit'});
  if(!taken.start46Dressing&&['received','dropbox'].includes(n.medicine)&&s.zone==='prospekt')a.push({a:'start46-dressing',n:n.medicine==='dropbox'?'Перевязь из сданной ведомости':'Резервная перевязь Веры',x:3,y:5,prop:'medkit'});
  return a;
 }
 function points(s){
  if(!StartRoute46.local(s.zone)||s.onMap)return [];
  return [...StartJobs46.visibleLocs(s,s.zone,jobAnchors),...StartRoute46.signs(s),...outcomes(s),StartEvents46.point(s)].filter(Boolean);
 }
 const find=(s,id)=>points(s).find(p=>p.a===id)||null;
 const owns=id=>typeof id==='string'&&(Object.hasOwn(StartJobs46.actions,id)||id.startsWith('start46-')||id.startsWith('start-'));
 const adjacent=(s,p)=>!s.enemy&&!s.onMap&&s.hp>0&&p&&Math.abs(s.x-p.x)+Math.abs(s.y-p.y)<=1;
 function arrival(s,valid){
  const a=sites[s.zone];if(!a||s.enemy||s.onMap||s.hp<=0)return null;
  return StartEvents46.arrival(s,a.filter(v=>valid(...v)));
 }
 function interact(s,id){
  const p=find(s,id);if(!adjacent(s,p))return null;
  if(id==='start46-event')return {talk:id};
  if(id==='start46-rack'){s.flags.start46Part=true;s.parts=(s.parts||0)+1;return {log:'Нина записала выдачу одной запасной детали. Инструменты остались на общем стеллаже.',loot:true};}
  if(id==='start46-dressing'){s.flags.start46Dressing=true;s.inventory.rag=(s.inventory.rag||0)+1;return {log:'Взял одну резервную перевязь. Остальной запас остаётся у смены.',loot:true};}
  if(Object.hasOwn(StartJobs46.actions,id))return StartJobs46.interact(s,id);
  const log=StartRoute46.hint(s,id);
  return log?{talk:id}:null;
 }
 function screen(s,id){
  if(id==='start46-event'){const p=StartEvents46.panel(s,id);return p&&{tag:'ВСТРЕЧА В РАЙОНЕ',title:p.title,text:p.text,choices:p.opts};}
  const job=StartJobs46.screen(s,id);if(job)return job;
  const text=StartRoute46.hint(s,id),p=find(s,id);
  return p&&text?{tag:'ПУТЕВЫЕ УКАЗАТЕЛИ',title:p.n,text,choices:[{name:'Отойти',action:'act:dismiss'}]}:null;
 }
 return Object.freeze({points,find,owns,adjacent,arrival,interact,screen});
})();
