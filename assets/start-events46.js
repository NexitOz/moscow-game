'use strict';
// Early district encounter director. Results are optional; the key, pump and radio are never touched here.
const StartEvents46=(()=>{
 const labels={square:'Площадь трёх вокзалов',vestibule:'Вестибюль Комсомольской',hall:'Зал Комсомольской',service:'Служебный коридор',relay:'Релейная',yard:'Проход у Казанского вокзала'};
 const zoneMap={square:'square',komvest:'vestibule',komkazan:'yard',station:'hall',service:'service',relay:'relay'};
 const eventAction='start46-event', S=(id,label,pay,get,line,xp=9)=>({id,label,pay,get,line,xp});
 const cards=[
  {id:'signs',kind:'paths',zones:['square','vestibule'],w:8,name:'Два указателя в темноте',sprite:'denis',age:'any',
   line:'На площади одна стрелка ведёт к вокзальным платформам, другая к метро. Дежурный Саша просит помочь протереть таблички, чтобы новенькие не сворачивали к закрытым дверям.',choices:[
   S('sign','Потратить 6 мин и помочь',{time:6},{lead:'safePassage',stand:1},'Саша отметил действующий вход и короткий проход между ограждениями. Герой запомнил путь.'),
   S('ask','Спросить, где вход',{}, {},'Дежурный показал обычный вход в метро. Боковой проход остался непроверенным.',3)]},
  {id:'supply',kind:'supply',zones:['square','yard'],w:7,name:'Хлеб за работу',sprite:'bodycoat',age:'dry',
   line:'У закрытого киоска пожилой кладовщик пытается убрать мешки с прохода. Кладовщик обещает один ломоть за помощь, ничего отдавать ему не нужно.',choices:[
   S('carry','Помочь разобрать два мешка · 8 мин',{time:8},{items:{bread:1},stand:1},'Проход освободили, а герой получил обещанный ломоть.'),
   S('water','Поделиться бутылкой воды',{items:{water:1}},{lead:'witness',stand:2},'Кладовщик отдал копию корешка: видел, как семья Романа сдавала багаж № 19. Этого хватит, чтобы Нина проверила запись.')]},
  {id:'lamp',kind:'paths',zones:['vestibule','hall'],w:8,name:'У последней лампы',sprite:'asya32',age:'any',
   line:'Смотрительница меняет лампу сразу у двух дорожек. Одну держат свободной для выхода, вторая ведёт к людям у турникетов. Она просит подержать стремянку.',choices:[
   S('hold','Помочь у лампы · 5 мин',{time:5},{lead:'safePassage',stand:1},'Смотрительница показала общественный проход, за который не берут плату.'),
   S('wait','Дождаться, пока освободят проход · 4 мин',{time:4},{},'Проход открыли после смены лампы. Герой пропустил очередь вперёд.',4)]},
  {id:'queue',kind:'people',zones:['hall'],w:9,name:'Последний в очереди',sprite:'vera',age:'any',
   line:'Люди не помнят, кто обещал прийти с обхода первым. Смотрительница держит записку со временем смены, но не хочет оставлять своё место.',choices:[
   S('listen','Остаться и сверить записи · 7 мин',{time:7},{lead:'witness',stand:1},'В старом журнале смен нашёлся дубликат корешка хранения № 19. Теперь Нина сможет сверить запись.'),
   S('bring','Поделиться куском хлеба',{items:{bread:1}},{stand:1,items:{rag:1}},'За хлеб смотрительница отдала чистую перевязь из своей сумки.')]},
  {id:'cup',kind:'supply',zones:['hall','vestibule','square'],w:8,name:'Кружки для смены',sprite:'marta',age:'wet',
   line:'У восстановленной воды появилась очередь. Дежурная раз в несколько минут выносит кружки тем, кто дальше от крана. Для неё важнее чистая тара, чем деньги.',choices:[
   S('fetch','Собрать кружки · 6 мин',{time:6},{thirst:-2,stand:1},'Дежурная дала напиться и попросила зайти, если кому-то ещё нужна вода.'),
   S('help','Помочь донести воду до фельдшера · 9 мин',{time:9},{lead:'medicine',stand:1},'На обратном пути дежурная показала, у кого можно спросить про аптечку.')]},
  {id:'bandage',kind:'care',zones:['service','hall'],w:8,name:'Запас бинтов у обходчика',sprite:'medguide31',age:'secure',
   line:'Обходчица Рая нашла в журнале имя бывшей фельдшерки. Саму аптечку уже забрали, но у Раи есть чистая перевязь и примета того места, где теперь держат общий запас.',choices:[
   S('record','Записать примету · 5 мин',{time:5},{lead:'medicine',stand:1},'Рая указала на медпункт. Теперь герой может спросить о запасе у нужного человека.'),
   S('wash','Помочь промыть лоток · 8 мин',{time:8},{items:{rag:1},hp:2},'Рая отдала чистую перевязь и обработала мелкие царапины.')]},
  {id:'double',kind:'people',zones:['service','relay'],w:8,name:'Записка сменщика',sprite:'timur',age:'wet',
   line:'Путевой сменщик вернулся к насосу за запиской. До ремонта он слышал, кто первым ходил в релейную, но доверяет памяти меньше, чем карандашной отметке в журнале.',choices:[
   S('compare','Сверить записку и журнал · 8 мин',{time:8},{lead:'witness',stand:1},'Сменщик восстановил порядок событий и выдал копию корешка № 19 для Нины.'),
   S('leavecopy','Оставить копию у насоса · 6 мин',{time:6},{stand:1},'Копия останется следующей смене. Имена в ней не подписали.',6)]},
  {id:'quiet',kind:'paths',zones:['relay'],w:10,name:'Схема под рамкой',sprite:'denis',age:'radio',
   line:'У отслужившей радиостойки техник разбирает личные бумаги. В рамке лежит не военная карта, а схема безопасных служебных дорожек для ремонтников.',choices:[
   S('copy','Перерисовать безопасный участок · 8 мин',{time:8},{lead:'safePassage',stand:1},'Техник показал, где кончается служебный обход и начинается обычный путь. Герой перенёс отметку в свою тетрадь.'),
   S('sort','Помочь убрать бумаги · 5 мин',{time:5},{items:{water:1}},'За помощь техник поделился запечатанной бутылкой воды.')]},
  {id:'courier',kind:'care',zones:['yard','square'],w:8,name:'Сумка у скамейки',sprite:'nadya',age:'any',
   line:'Курьерка не хочет оставлять чужую сумку под открытым небом. Ищет того, кто помнит, у какой стойки встречают старую смену.',choices:[
   S('escort','Дождаться владельца · 9 мин',{time:9},{lead:'medicine',stand:1},'За сумкой пришла фельдшерка. Она объяснила, где раньше собирали перевязочные материалы.'),
   S('dry','Переставить сумку под навес · 4 мин',{time:4},{stand:1},'Сумку не залило. Курьерка осталась дождаться владельца.',6)]}
 ];
 const by=Object.fromEntries(cards.map(c=>[c.id,c]));
 const number=x=>Number.isSafeInteger(x)&&x>=0?x:0, min=s=>Math.max(0,Math.floor(Number(s.minute)||0)), day=t=>Math.floor(t/1440);
 const key=(z,seg)=>z+':'+seg;
 const owned=(s,k)=>number(s.inventory?.[k]);
 const active=z=>Object.hasOwn(zoneMap,z);
 function hash(n,str){for(const c of str)n=Math.imul(n^c.charCodeAt(0),16777619);n=Math.imul(n^(n>>>16),0x7feb352d);n=Math.imul(n^(n>>>15),0x846ca68b);return (n^(n>>>16))>>>0;}
 function migrate(s){
  if(!s.startEvents46||typeof s.startEvents46!=='object'||Array.isArray(s.startEvents46))s.startEvents46={};
  const r=s.startEvents46;
  if(!Number.isInteger(r.seed)||r.seed<0||r.seed>0xffffffff){
   const old=s.sokol41?.enc42?.seed??s.economy43?.seed;
   r.seed=Number.isInteger(old)?hash(old,'start46'):typeof globalThis.crypto?.getRandomValues==='function'?globalThis.crypto.getRandomValues(new Uint32Array(1))[0]:(Math.random()*0x100000000)>>>0;
  }
  for(const k of ['zones','focus','leads','resolved'])if(!r[k]||typeof r[k]!=='object'||Array.isArray(r[k]))r[k]={};
  r.history=Array.isArray(r.history)?r.history.filter(h=>by[h?.id]).slice(-12):[];
  r.seq=number(r.seq);r.standing=Math.min(8,Math.max(-8,Math.trunc(Number(r.standing)||0)));
  return r;
 }
 const current=s=>{const r=s.startEvents46;return r?.zones?.[key(s.zone,r.focus?.[s.zone]||zoneMap[s.zone])]||null;};
 const route=s=>({standing:s.startEvents46?.standing||0,leads:{...s.startEvents46?.leads}});
 const fits=(s,a)=>Object.entries(a.pay.items||{}).every(([k,n])=>owned(s,k)>=n);
 function phase(s){
  const f=s.flags||{};
  return {wet:f.valve===true,safe:f.rat===true,radio:!!s.ending};
 }
 function arrival(s,sites,context={}){
  if(!active(s.zone)||s.onMap)return null;
  const r=migrate(s),seg=Object.hasOwn(labels,context.segment)?context.segment:zoneMap[s.zone],k=key(s.zone,seg),now=min(s),old=r.zones[k],p=phase(s);
  // A new area may be adjacent to a playable room in the same scene. Do not hide its opened event.
  const prev=current(s);
  if(prev?.phase==='open'&&prev.seg!==seg)return prev;
  r.focus[s.zone]=seg;
  if(old&&old.phase!=='closed')return old;
  if(!Array.isArray(sites)||!(sites=sites.filter(a=>Array.isArray(a)&&a.length===2&&a.every(Number.isSafeInteger))).length)return null;
  if((seg==='service'&&!p.safe)||(seg==='relay'&&!p.radio))return null;
  if((old?.closedAt!==undefined&&(now<old.closedAt+180||old.wet===p.wet))||number(r.resolved[k])>=2)return null;
  const options=cards.filter(c=>c.zones.includes(seg)&&
   (c.age==='any'||c.age==='wet'&&p.wet||c.age==='dry'&&!p.wet||c.age==='secure'&&p.safe||c.age==='radio'&&p.radio)&&
   c.id!==old?.id);
  if(!options.length)return null;
  const h=r.history.at(-1),ticket=++r.seq,night=now%1440<410||now%1440>=1100;
  const roll=purpose=>hash(r.seed^2166136261,[ticket,s.zone,seg,day(now),purpose].join('/'))/4294967296;
  const picks=options.map(c=>{
   let w=c.w*(c.zones[0]===seg?2:1);
   if(h?.id===c.id)w*=.3;
   if(h?.kind===c.kind)w*=.65;
   if(night)w*=c.kind==='paths'?1.5:c.kind==='supply'?.65:1;
   if((s.ending==='Ответившие'&&c.kind==='people')||(s.ending==='Тишина'&&c.kind==='paths'))w*=1.6;
   if(r.standing>=2&&c.kind==='care')w*=1.5;
   if(c.choices.some(a=>Object.keys(a.pay.items||{}).length&&fits(s,a)))w*=1.4;
   if(c.choices.some(a=>a.get.lead&&r.leads[a.get.lead]))w*=.9;
   return [c,w];
  });
  let n=roll('card')*picks.reduce((v,[,w])=>v+w,0);
  const c=picks.find(([,w])=>(n-=w)<0)?.[0]||picks.at(-1)[0];
  const permitted=sites.filter(a=>a.join('/')!==old?.site?.join('/'));
  const site=(permitted[Math.floor(roll('spot')*permitted.length)]||sites[0]).slice();
  const e={id:c.id,ticket,code:'K'+hash(r.seed,k+'/'+ticket).toString(36).toUpperCase(),site,key:k,seg,phase:'idle',at:now,wet:p.wet};
  r.zones[k]=e;r.history.push({id:c.id,kind:c.kind});r.history=r.history.slice(-12);return e;
 }
 function tick(s,x,y){
  const e=current(s),c=by[e?.id];
  if(!c||e.phase!=='idle'||s.onMap||s.enemy||s.hp<=0||Math.abs(x-e.site[0])+Math.abs(y-e.site[1])>2)return null;
  e.phase='open';e.openedAt=min(s);
  return {log:c.name+'. Можно подойти и поговорить.',noticed:true};
 }
 function point(s){
  const e=current(s),c=by[e?.id];
  return c&&e.phase==='open'?{a:eventAction,n:c.name,x:e.site[0],y:e.site[1],sprite:c.sprite,kind:'start46',startEvent46:true}:null;
 }
 function near(s,id){
  const p=point(s);return id===eventAction&&p&&!s.onMap&&!s.enemy&&s.hp>0&&Math.abs(s.x-p.x)+Math.abs(s.y-p.y)<=1;
 }
 function panel(s,id){
  const p=point(s);if(id!==eventAction||!p)return null;
  const c=by[current(s).id],opts=c.choices.filter(a=>fits(s,a)).map((a,i)=>({name:a.label,action:'startEvent46:'+a.id,style:i===0?'primary':''}));
  return {title:p.n,sprite:p.sprite,text:c.line+(opts.length<c.choices.length?' Для некоторых ответов не хватает припасов.':''),
   opts:[...opts,{name:'Пройти мимо',action:'startEvent46:pass'},{name:'Вернуться позже',action:'act:dismiss'}]};
 }
 function record(s,e,outcome,detail){
  const r=typeof Encounters42!=='undefined'?Encounters42.state(s):null;
  if(!r)return;
  const id='start46:'+e.key+':'+e.ticket,t=(e.openedAt??e.at)%1440;
  if(r.entries.some(x=>x.id===id))return;
  r.entries.push({id,code:e.code,title:by[e.id].name,where:labels[e.seg],day:day(e.openedAt??e.at)+1,time:[Math.floor(t/60),t%60].map(n=>String(n).padStart(2,'0')).join(':'),outcome,detail});r.entries=r.entries.slice(-24);
 }
 function resolve(s,id,k,context={}){
  if(!near(s,id))return null;
  const r=migrate(s),e=current(s),a=by[e.id].choices.find(c=>c.id===k);
  if(k!=='pass'&&(!a||!fits(s,a)))return null;
  const gain=a?.get;
  if(a){
   const pack=s.inventory??={};
   for(const [k,n] of Object.entries(a.pay.items||{}))pack[k]=owned(s,k)-n;
   for(const [k,n] of Object.entries(gain.items||{}))pack[k]=owned(s,k)+n;
   if(gain.hp){
    const max=typeof context.maxHP==='function'?context.maxHP(s):typeof Combat!=='undefined'?Combat.maxHP(s):26;
    s.hp=Math.min(Math.max(s.hp,max),s.hp+gain.hp);
   }
   if(gain.thirst)s.thirst=Math.max(0,number(s.thirst)+gain.thirst);
   if(gain.stand)r.standing=Math.min(8,r.standing+gain.stand);
   if(gain.lead)r.leads[gain.lead]=true;
   if(a.pay.time)s.minute=min(s)+a.pay.time;
  }
  const log=a?.line||'Разговор отложили. Путь остался свободным.';
  e.phase='closed';e.closedAt=min(s);r.resolved[e.key]=number(r.resolved[e.key])+1;
  record(s,e,a?'quiet':'passed',log);
  return {closed:true,log,xp:a?.xp||0,lead:gain?.lead||null};
 }
 return Object.freeze({ids:Object.keys(zoneMap),active,migrate,arrival,tick,current,point,near,panel,resolve,route});
})();
