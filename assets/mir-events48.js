'use strict';
// Local encounters for the fictional 2041 district. They do not unlock or block the main plot.
const MirEvents48=(()=>{
 const zones={prospekt:'Проспект Мира · Кольцевая','mir-passage':'Переход между линиями','mir-orange':'Проспект Мира · Калужско-Рижская','mir-garden':'Проход у Ботанического сада'};
 const active=z=>Object.hasOwn(zones,z);
 const trigger='mir48-event';
 const A=(id,label,pay,get,line,xp=12)=>({id,label,pay,get,line,xp});
 const cards=[
  {id:'cups',name:'Поднос к лазарету',kind:'help',where:['prospekt','mir-passage'],branch:['warm','both'],sprite:'marta',
   line:'Дежурная носит тёплую воду к временным койкам. На подносе лишняя кружка, а последнему в очереди негде сесть. Она просит убрать сумки с прохода, а не просит припасов.',choices:[
   A('carry','Освободить проход · 7 мин',{time:7},{standing:1,lead:'supply'},'Очередь снова движется. Дежурная дала подписанную расписку о честной выдаче припасов.'),
   A('offer','Отдать бутылку в общий запас',{items:{water:1}},{standing:2,lead:'supply'},'Бутылка ушла к тёплым койкам. Дежурная дала подписанную расписку о выдаче, чтобы во дворе сверили списки.')]},
  {id:'runner',name:'Курьер с двумя адресами',kind:'people',where:['mir-passage','mir-orange'],branch:['air','both'],sprite:'denis',
   line:'Курьер переписал слова с Кольцевой, но на обороте оказался старый адрес. Он готов открыть свою маршрутную тетрадь тому, кто просто прочитает обе записки вместе с ним.',choices:[
   A('check','Сверить адреса · 9 мин',{time:9},{standing:1,lead:'platform'},'Курьер исправил адрес и передал копию контрольной отметки: табло повторяет старую запись.'),
   A('witness','Подписать не читая · потеря доверия',{}, {standing:-1},'Курьер ушёл по старой отметке. Подпись приняли, но доверять герою теперь будут меньше.',3)]},
  {id:'whistle',name:'Проводник с мелом',kind:'warning',where:['mir-passage','prospekt'],branch:['warm','air'],sprite:'bodycoat',
   line:'У перехода мужчина обещает короткий путь. Он честно говорит, что ближнюю калитку могли уже запереть: если поверить ему, обход займёт лишние 18 минут. У часов можно проверить бесплатную схему.',choices:[
   A('clock','Проверить схему у часов · 5 мин',{time:5},{lead:'platform',standing:1},'На схеме отмечен общий вход, а рядом приколота копия журнала с повтором объявления. Герой не стал рисковать.'),
   A('shortcut','Рискнуть обходом · потеря 18 мин',{time:18},{},'Калитку уже заперли. Пришлось вернуться; герой потерял только оговорённые 18 игровых минут.',2)]},
  {id:'lantern',name:'Знак над платформой',kind:'help',where:['mir-orange','mir-passage'],branch:['both','air'],sprite:'asya32',
   line:'Монтажница не уверена, что новый знак видно из-под свода. С текущей позиции видит угол таблички, а ей нужен кто-то, кто прочитает надпись со стороны лестницы.',choices:[
   A('read','Проверить табличку с лестницы · 6 мин',{time:6},{standing:1,lead:'platform'},'Стрелку повернули к лестнице. Монтажница внесла имя героя в журнал и отдала копию проверки старой записи.'),
   A('part','Отдать деталь для крепления',{parts:1},{standing:2,lead:'platform'},'Монтажница закрепила табличку и отдала выписку с повтором старой записи.')]},
  {id:'labels',name:'Бирки на садовой сетке',kind:'help',where:['mir-garden','mir-orange'],branch:[],sprite:'medguide31',
   line:'Садовница привязала бумажные ярлыки к сетке. Ветер переставил их местами, и теперь она не может разобрать, откуда вернутся сборщики. Никто не просит идти в заросли.',choices:[
   A('sort','Разобрать бирки · 8 мин',{time:8},{standing:1,lead:'gardener'},'Садовница нашла свою отметку и выдала копию замеров дворовой двери.'),
   A('rag','Отдать чистую перевязь для ярлыков',{items:{rag:1}},{standing:2,lead:'gardener'},'Бирки прикрепили полосами ткани. Садовница отдала копию замеров дворовой двери, заверенную сменщиком.')]},
  {id:'swap',name:'Больше одной меры',kind:'trade',where:['mir-orange','prospekt'],branch:['warm'],sprite:'vera',
   line:'Раздатчица и перекупщик предлагают разные условия. У неё вода на обмен, у него хлеб за деньги. Можно попросить показать открытые расценки и ничего не покупать.',choices:[
   A('prices','Сверить открытые расценки · 5 мин',{time:5},{lead:'supply',standing:1},'Раздатчица подписала открытую ведомость. Её можно приложить к спискам дворовой выдачи.'),
   A('bargain','Купить хлеб · 4 новых рубля',{marks:4},{items:{bread:1}},'Хлеб куплен по объявленной цене. Больше за сделку не списали.',5)]},
  {id:'frame',name:'Тетрадь на сухой скамейке',kind:'people',where:['mir-garden'],branch:[],sprite:'nadya',
   line:'Бывшая смотрительница сада выносит на просушку записи смен. В тетради не сокровища, а заметки о том, кто оставляет лейку и когда можно встретить нынешнего садовника.',choices:[
   A('copy','Переписать смены · 8 мин',{time:8},{standing:1,lead:'gardener'},'Смотрительница разрешила переписать две строки. Вместе со сменами нашлась копия замеров дворовой двери.'),
   A('warm','Принести сухую перевязь для обложки',{items:{rag:1}},{standing:2,lead:'gardener'},'Тетрадь спасли от сырости. Смотрительница отдала копию замеров дворовой двери.')]}
 ];
 const by=Object.fromEntries(cards.map(c=>[c.id,c]));
 const count=n=>Number.isSafeInteger(n)&&n>=0?n:0, mins=s=>Math.max(0,Math.floor(Number(s.minute)||0)), day=t=>Math.floor(t/1440);
 const wallet=s=>typeof Economy43!=='undefined'?Economy43.wallet(s):count(s.hub34?.marks??s.marks);
 const qty=(s,k)=>count(s.inventory?.[k]);
 const fits=(s,a)=>count(s.parts)>=count(a.pay.parts)&&wallet(s)>=count(a.pay.marks)&&Object.entries(a.pay.items||{}).every(([k,n])=>qty(s,k)>=n);
 function hash(n,str){for(const c of str)n=Math.imul(n^c.charCodeAt(0),16777619);n=Math.imul(n^(n>>>16),0x7feb352d);n=Math.imul(n^(n>>>15),0x846ca68b);return (n^(n>>>16))>>>0;}
 function migrate(s){
  if(!s.mirEvents48||typeof s.mirEvents48!=='object'||Array.isArray(s.mirEvents48))s.mirEvents48={};
  const r=s.mirEvents48;
  if(!Number.isInteger(r.seed)||r.seed<0||r.seed>0xffffffff){
   const old=s.startEvents46?.seed??s.sokol41?.enc42?.seed??s.economy43?.seed;
   r.seed=Number.isInteger(old)?hash(old,'mir48'):typeof globalThis.crypto?.getRandomValues==='function'?globalThis.crypto.getRandomValues(new Uint32Array(1))[0]:(Math.random()*0x100000000)>>>0;
  }
  for(const k of ['zones','leads','resolved'])if(!r[k]||typeof r[k]!=='object'||Array.isArray(r[k]))r[k]={};
  r.history=Array.isArray(r.history)?r.history.filter(h=>by[h?.id]).slice(-7):[];
  r.seq=count(r.seq);r.standing=Math.min(8,Math.max(-8,Math.trunc(Number(r.standing)||0)));
  return r;
 }
 const current=s=>s.mirEvents48?.zones?.[s.zone]||null;
 const route=s=>({standing:s.mirEvents48?.standing||0,leads:{...s.mirEvents48?.leads}});
 function arrival(s,sites,context={}){
  if(!active(s.zone)||s.onMap||!s.ending)return null;
  const r=migrate(s),now=mins(s),old=current(s),zone=s.zone;
  if(old&&old.phase!=='closed')return old;
  const currentBranch=context.branch||s.chapterResolution||'unresolved';
  if(count(r.resolved[zone])>=2||(old&&(now<old.closedAt+180||currentBranch===old.branch)))return null;
  if(!Array.isArray(sites)||!(sites=sites.filter(a=>Array.isArray(a)&&a.length===2&&a.every(Number.isSafeInteger))).length)return null;
  let cands=cards.filter(c=>c.id!==old?.id&&c.where.includes(zone));
  const recent=r.history.at(-1),other=cands.filter(c=>c.id!==recent?.id);if(other.length)cands=other;
  if(!cands.length)return null;
  const night=now%1440<330||now%1440>=1260,ticket=++r.seq;
  const weights=cands.map(c=>{
   let w=c.where[0]===zone?8:4;
   if(c.branch.includes(currentBranch))w*=1.8;
   if(c.kind===recent?.kind)w*=.7;
   if(night)w*=c.kind==='help'?1.1:c.kind==='trade'?.58:.93;
   if(r.standing>=2&&c.kind==='people')w*=1.35;
   if(c.choices.some(a=>Object.keys(a.pay.items||{}).length&&fits(s,a)))w*=1.15;
   if(c.choices.some(a=>a.get.lead&&!r.leads[a.get.lead]))w*=1.12;
   return [c,w];
  });
  const roll=purpose=>hash(r.seed^2166136261,[ticket,zone,day(now),purpose].join('/'))/4294967296;
  let n=roll('card')*weights.reduce((sum,[,w])=>sum+w,0);
  const c=weights.find(([,w])=>(n-=w)<0)?.[0]||weights.at(-1)[0],otherSites=sites.filter(a=>a.join('/')!==old?.site?.join('/'));
  const site=(otherSites[Math.floor(roll('spot')*otherSites.length)]||sites[0]).slice();
  const e={id:c.id,site,ticket,code:'M'+hash(r.seed,zone+'/'+ticket).toString(36).toUpperCase(),phase:'idle',at:now,branch:currentBranch};
  r.zones[zone]=e;r.history.push({id:c.id,kind:c.kind});r.history=r.history.slice(-7);return e;
 }
 function tick(s,x,y){
  const e=current(s),c=by[e?.id];
  if(!c||e.phase!=='idle'||s.onMap||s.enemy||s.hp<=0||Math.abs(x-e.site[0])+Math.abs(y-e.site[1])>3)return null;
  e.phase='open';e.openedAt=mins(s);return {noticed:true,log:c.name+'. Можно подойти и поговорить.'};
 }
 function point(s){
  const e=current(s),c=by[e?.id];
  return c&&e.phase==='open'?{a:trigger,kind:'mir48',n:c.name,x:e.site[0],y:e.site[1],sprite:c.sprite}:null;
 }
 function near(s,id){
  const p=point(s);return id===trigger&&p&&!s.onMap&&!s.enemy&&s.hp>0&&Math.abs(s.x-p.x)+Math.abs(s.y-p.y)<=1;
 }
 function panel(s,id){
  const p=point(s);if(id!==trigger||!p)return null;
  const c=by[current(s).id],opts=c.choices.filter(a=>fits(s,a)).map((a,i)=>({name:a.label,action:'mirEvent48:'+a.id,style:i===0?'primary':''}));
  return {title:p.n,sprite:p.sprite,text:c.line+(opts.length<c.choices.length?' На часть вариантов сейчас не хватает припасов или денег.':''),opts:[
   ...opts,{name:'Пройти мимо',action:'mirEvent48:pass',style:''},{name:'Вернуться позже',action:'act:dismiss',style:''}]};
 }
 function record(s,e,outcome,detail){
  const r=typeof Encounters42!=='undefined'?Encounters42.state(s):null;
  if(!r)return;
  const id='mir48:'+s.zone+':'+e.ticket,t=(e.openedAt??e.at)%1440;
  if(r.entries.some(x=>x.id===id))return;
  r.entries.push({id,code:e.code,title:by[e.id].name,where:zones[s.zone],day:day(e.openedAt??e.at)+1,time:[Math.floor(t/60),t%60].map(n=>String(n).padStart(2,'0')).join(':'),outcome,detail});r.entries=r.entries.slice(-24);
 }
 function resolve(s,id,k){
  if(!near(s,id))return null;
  const r=migrate(s),e=current(s),a=by[e.id].choices.find(c=>c.id===k);
  if(k!=='pass'&&(!a||!fits(s,a)))return null;
  const gain=a?.get;
  if(a){
   if(a.pay.marks){
    if(typeof Economy43!=='undefined'){if(!Economy43.debit(s,a.pay.marks))return null;}
    else{const rest=wallet(s)-a.pay.marks;s.hub34??={};s.hub34.marks=rest;}
   }
   const pack=s.inventory??={};
   for(const [k,n] of Object.entries(a.pay.items||{}))pack[k]=qty(s,k)-n;
   for(const [k,n] of Object.entries(gain.items||{}))pack[k]=qty(s,k)+n;
   if(a.pay.parts)s.parts=count(s.parts)-a.pay.parts;
   if(gain.standing)r.standing=Math.max(-8,Math.min(8,r.standing+gain.standing));
   if(gain.lead)r.leads[gain.lead]=true;
   if(a.pay.time)s.minute=mins(s)+a.pay.time;
  }
  const log=a?.line||'Ты не стал вмешиваться. Путь остался свободным.';
  e.phase='closed';e.closedAt=mins(s);r.resolved[s.zone]=count(r.resolved[s.zone])+1;
  record(s,e,a?'quiet':'passed',log);
  return {closed:true,log,xp:a?.xp||0,lead:gain?.lead||null,standing:r.standing};
 }
 return Object.freeze({ids:Object.keys(zones),active,migrate,arrival,tick,current,point,near,panel,resolve,route});
})();
