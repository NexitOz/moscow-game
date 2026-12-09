(function(root,factory){
 const api=factory();
 if(typeof module==='object'&&module.exports)module.exports=api;else root.TagStory51=api;
})(typeof globalThis==='object'?globalThis:this,function(){
 'use strict';
 const zones=Object.freeze({street:'tag51-street',hall:'tag51-hall',vent:'tag51-vent'});
 const station='5.76',quest='taganskaya_dead_air';
 const def=(id,n,zone,x,y,sprite=null)=>Object.freeze({a:id,id,n,zone,x,y,sprite});
 const actors=Object.freeze({
  'tg51-caretaker':def('tg51-caretaker','Зоя · архивист',zones.hall,7,6,'vera'),
  'tg51-mechanic':def('tg51-mechanic','Савва · механик',zones.vent,6,10,'timur'),
  'tg51-courier':def('tg51-courier','Рита · курьер',zones.street,6,8,'asya32'),
  'tg51-notice':def('tg51-notice','Афиша смены',zones.street,4,7),
  'tg51-recorder':def('tg51-recorder','Ведомость эфира',zones.vent,10,6),
  'tg51-battery':def('tg51-battery','Чужой аккумулятор',zones.vent,4,9),
  'tg51-tags':def('tg51-tags','Сменные отметки',zones.street,10,7)
 });
 const clues=Object.freeze({
  notice:'На доске сохранилась приписка от руки: не все дворы слышат общий эфир. Трижды кто-то просил повторить список пропавших.',
  recorder:'В папке ведомости лежит катушка с двумя записями. Первая полна помех, зато во второй разобрать можно всё: Таганская отвечала соседней смене, просто свой ответ здесь так и не услышали.',
  battery:'Под ручкой свежая бирка: «Рита. На одну смену». Аккумулятор не бесхозный. Савва оставил его отключённым рядом с ведомостью.',
  tags:'Курьерские талоны лежат среди старых писем. На каждом разное имя получателя, но одна и та же отметка: «вернулся» вместо «выдано».'
 });
 const steps=Object.freeze({'tg51-notice':'notice','tg51-recorder':'recorder','tg51-battery':'battery','tg51-tags':'tags'});
 const folks=Object.freeze({'tg51-caretaker':'caretaker','tg51-mechanic':'mechanic','tg51-courier':'courier'});
 const has=(o,k)=>typeof k==='string'&&Object.prototype.hasOwnProperty.call(o||{},k);
 const pickOne=(v,allowed)=>allowed.includes(v)?v:null;
 const slice=s=>s?.tagStory51||{};
 const mains=['public','shift'],batteryEnds=['returnBattery','loanBattery'],mailEnds=['markReturns','traceReturns'];
 const valid=(s,id)=>!!(s&&has(actors,id)&&s.zone===actors[id].zone&&!s.onMap&&!s.enemy&&(s.hp===undefined||s.hp>0));
 const proof=s=>slice(s).evidence?.notice===true&&slice(s).evidence?.recorder===true;
 const safe=s=>s?.tagRisk51?.resolved===true;
 const skill=(s,k)=>typeof Progression!=='undefined'&&typeof Progression.value==='function'?Progression.value(s,k):(Number.isFinite(s[k])?s[k]:0);
 function migrate(s){
  const v=slice(s);
  function clean(record,keys){return Object.fromEntries(keys.filter(k=>record?.[k]===true).map(k=>[k,true]));}
  return s.tagStory51={
   main:pickOne(v.main,mains),
   evidence:clean(v.evidence,Object.values(steps)),
   people:clean(v.people,[...Object.values(folks),'batteryConsent']),
   sides:{battery:pickOne(v.sides?.battery,batteryEnds),mail:pickOne(v.sides?.mail,mailEnds)}
  };
 }
 function points(s,zone=s?.zone,overrides={}){
  return Object.values(actors).filter(x=>x.zone===zone).map(x=>{
   const p=overrides[x.id];
   return Number.isInteger(p?.x)&&Number.isInteger(p.y)?{...x,x:p.x,y:p.y}:{...x};
  });
 }
 function inspect(s,id){
  if(!valid(s,id))return null;
  const a=migrate(s),prop=steps[id],human=folks[id];
  if(prop&&!a.evidence[prop]){a.evidence[prop]=true;return {talk:id,log:clues[prop]};}
  if(human){
   a.people[human]=true;
   if(human==='courier'&&a.evidence.battery===true)a.people.batteryConsent=true;
  }
  return {talk:id};
 }
 const entry=(part,actor,name,xp,log,goods)=>Object.freeze({part,actor,name,xp,log,goods:Object.freeze(goods)});
 const decisions=Object.freeze({
  public:entry('main','tg51-caretaker','Открыть эфир для всех дворов',68,'Зоя вывесила время общей переклички. Теперь семьи могут оставить сообщение сами, а не просить смену. В первой передаче прозвучал условный позывной следующего узла — «Часы».',{water:2,rag:1}),
  shift:entry('main','tg51-caretaker','Доверить эфир дежурным сменам',68,'Дежурные начали передавать сообщения по очереди, не заглушая друг друга. Для курьеров открыли дежурный запас, но семьям всё ещё приходится ждать записи. В журнале отметили позывной следующего узла — «Часы».',{medkit:1,bread:1}),
  returnBattery:entry('battery','tg51-mechanic','Вернуть аккумулятор хозяйке',18,'Савва подписал возврат на имя Риты. Она снова сможет брать ночные маршруты, а смена остаётся со своим старым запасом.',{water:1,parts:1}),
  loanBattery:entry('battery','tg51-mechanic','Попросить Риту одолжить его на одну смену',22,'Рита согласилась на одну смену: к утру аккумулятор вернут под её подпись. Савва записал срок на бирке и отдал лишнюю запчасть.',{parts:2}),
  markReturns:entry('mail','tg51-courier','Вписать фамилии в список возвратов',18,'Рита прикрепила список к доске. Теперь люди знают, какие письма вернулись, и могут прийти за ними сами.',{bread:1,marks:5}),
  traceReturns:entry('mail','tg51-courier','Восстановить цепочку отметок · Ориентирование 2',22,'По отметкам удалось восстановить порядок обхода. Рита разложила письма по дворам: не нужно ждать, пока получатели увидят доску.',{bread:1,marks:8})
 });
 function allowed(s,actor,key){
  if(!has(decisions,key)||!valid(s,actor)||decisions[key].actor!==actor)return false;
  const a=slice(s),part=decisions[key].part;
  if(part==='main')return !a.main&&a.people?.caretaker===true&&proof(s)&&safe(s);
  if(a.sides?.[part])return false;
  if(part==='battery')return a.people?.mechanic===true&&a.evidence?.battery===true&&(key!=='loanBattery'||a.people?.batteryConsent===true);
  return a.people?.courier===true&&a.evidence?.tags===true&&(key!=='traceReturns'||skill(s,'trail')>=2);
 }
 function choose(s,actor,key){
  if(!allowed(s,actor,key))return null;
  const a=migrate(s),d=decisions[key];
  if(d.part==='main')a.main=key;else a.sides[d.part]=key;
  return {log:d.log,xp:d.xp,goods:{...d.goods},effect:d.part,...(d.part==='main'?{quest}:{})};
 }
 function effects(s){
  const a=slice(s),main=pickOne(a.main,mains);
  return {main,completed:main!==null,openAir:main==='public',shiftSupply:main==='shift',
   routeClear:safe(s),evidenceReady:proof(s),notice:a.evidence?.notice===true,recorder:a.evidence?.recorder===true,
   battery:pickOne(a.sides?.battery,batteryEnds),mail:pickOne(a.sides?.mail,mailEnds)};
 }
 const btn=(name,action,style='')=>({name,action,style});
 const options=(s,id,...keys)=>keys.filter(k=>allowed(s,id,k)).map(k=>btn(decisions[k].name,'tg51choose:'+k,'primary'));
 const card=(id,text,choices=[])=>({tag:'ТАГАНСКАЯ / ГЛУХОЙ ЭФИР',title:actors[id].n,text,choices:[...choices,btn('Отойти','act:dismiss')]});
 function panel(s,id){
  if(!valid(s,id))return null;
  const a=slice(s),fx=effects(s);
  if(has(steps,id))return card(id,clues[steps[id]]);
  if(id==='tg51-caretaker'){
   if(fx.completed)return card(id,fx.openAir?'— Теперь у семей есть свой час в эфире. У меня уже трое переписали сообщение, потому что услышали собственное имя. Позывной «Часы» я занесла в журнал.':'— Дежурные услышали ответ друг друга, и наутро курьеры вышли с полными сумками. Позывной «Часы» пока записан только в журнале, но я его не потеряю.');
   const prior=s.kurskStory50?.main==='public'?'С Курской по общей выдаче наконец дошёл список дворов. ':s.kurskStory50?.main==='contract'?'С Курской подрядчики прислали свой график связи. ':'';
   if(!fx.notice||!fx.recorder||!fx.routeClear){
    const tasks=[!fx.notice?'Прочитай объявление наверху.':'',!fx.recorder?'Найди запись переговоров у Саввы в служебном секторе.':'',!fx.routeClear?'Осмотри «Глухой контур» в служебном секторе. Там можно поискать обход: драка не обязательна.':''].filter(Boolean).join(' ');
    return card(id,prior+'В архиве осталось два сообщения с одним временем, а ответ почему-то записали на разные смены. '+tasks);
   }
   return card(id,'— Помеха больше не отрезает служебный сектор. Если открыть общий эфир, семьи смогут говорить сами. Если держать эфир по расписанию, дежурные не перекричат друг друга и пустят следующий груз. Послушать всех сразу не получится. Решай.',options(s,id,'public','shift'));
  }
  if(id==='tg51-mechanic'){
   if(fx.battery)return card(id,decisions[fx.battery].log);
   const detail=a.evidence?.battery===true?'Аккумулятор Риты лежит у ведомости. Верну сейчас, если так решишь. Если обсудил с ней находку, можем оформить заём на одну смену.':'Посмотри бирку на аккумуляторе, прежде чем решать, чей он. Тут чужая вещь легко становится ничьей.';
   return card(id,detail,options(s,id,'returnBattery','loanBattery'));
  }
  if(id==='tg51-courier'){
   const battery=fx.battery==='returnBattery'?'— Спасибо за аккумулятор. На ночном маршруте теперь не придётся искать зарядку. ':fx.battery==='loanBattery'?'— Пусть побудет у Саввы. В утренний обход заберу его по бирке. ':a.evidence?.battery===true?'— Да, батарея моя. Савва может одолжить её на одну смену, но к утру она мне нужна. ':'';
   if(fx.mail)return card(id,battery+decisions[fx.mail].log);
   return card(id,battery+'— Талоны от вернувшихся писем лежат у доски. Сверить имена сможет любой, а разобраться в порядке отметок — кто знает маршруты.',options(s,id,'markReturns','traceReturns'));
  }
  return null;
 }
 return Object.freeze({zones,station,quest,actors,points,migrate,inspect,panel,choose,effects});
});
