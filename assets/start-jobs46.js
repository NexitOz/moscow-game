(function(root,factory){
 const api=factory();
 if(typeof module==='object'&&module.exports)module.exports=api;else root.StartJobs46=api;
})(typeof globalThis==='object'?globalThis:this,function(){
 'use strict';
 const add=(id,name,zone,x,y,extra=[])=>Object.freeze({id,a:id,n:name,zone,x,y,zones:Object.freeze([zone,...extra])});
 const actions=Object.freeze({
  startclaim:add('startclaim','Нина, хранительница багажа','square',4,4),
  startbaggage:add('startbaggage','Бирка от чемодана','komkazan',2,4),
  startsign:add('startsign','Перевёрнутый указатель','komvest',6,3),
  startira:add('startira','Ира: стрелки и пересменка','station',4,2),
  startmedicine:add('startmedicine','Ведомость фельдшера','relay',3,3,['service']),
  startvera:add('startvera','Вера: карточка смены','prospekt',3,4)
 });
 const jobs=Object.freeze({
  baggage:Object.freeze({title:'Чемодан № 19',description:'Найти отрывную бирку и помочь Нине решить, кому оставить инструменты.'}),
  signs:Object.freeze({title:'Стрелка в никуда',description:'Сверить ложную стрелку с дежурной и оставить понятный указатель у метро.'}),
  medicine:Object.freeze({title:'До пересменки',description:'Проверить отложенную заявку на перевязки и передать её тем, кто действительно примет.'})
 });
 const opts=Object.freeze({
  baggageOwner:Object.freeze({job:'baggage',action:'startclaim',text:'Вернуть чемодан семье',xp:13,goods:Object.freeze({bread:1}),log:'Нина записала передачу и вернула чемодан семье Романа. На стойке висит новый список одалживаемых инструментов, но этот набор в него не входит.'}),
  baggageLoan:Object.freeze({job:'baggage',action:'startclaim',text:'Оформить прокат с согласия семьи',xp:13,goods:Object.freeze({rag:1}),log:'Нина вернула семье личные вещи и с их согласия оформила общий прокат инструмента. На стойке появилась первая отметка выдачи.'}),
  signsFix:Object.freeze({job:'signs',action:'startsign',text:'Повесить исправленный указатель',xp:10,goods:Object.freeze({}),log:'На козырьке снова понятная табличка: «Кольцевая» с коричневой полосой; стрелку к грузовым воротам сняли.'}),
  medicineRelay:Object.freeze({job:'medicine',action:'startira',text:'Оставить ведомость в ящике пересменки',xp:11,goods:Object.freeze({}),log:'Ира внесла ведомость в журнал. Заявка попадёт к Вере с ближайшей сменой; до этого чистые перевязи останутся у дежурного.'}),
  medicineHand:Object.freeze({job:'medicine',action:'startvera',text:'Передать ведомость Вере',xp:11,goods:Object.freeze({}),log:'Вера сверила ведомость и забрала перевязи для ночной смены. Личные обращения она оставила в закрытой тетради.'})
 });
 const known=(obj,key)=>typeof key==='string'&&Object.prototype.hasOwnProperty.call(obj,key);
 const leads=Object.freeze({
  safe:'У метро проверь коричневый указатель. Старые стрелки с площади ведут не туда.',
  witness:'Свидетель оставил корешок на чемодан № 19. С ним Нина сверит книгу, даже если ты не спускался к камере хранения.',
  medicine:'У обходчиков должна быть бумажная ведомость. Передать можно прямо Вере или в ящик пересменки у Иры.'
 });
 function init(s){
  const v=s.startJobs46;
  if(v&&typeof v==='object'&&!Array.isArray(v)&&v.flags&&v.outcomes&&v.leads)return v;
  return s.startJobs46={flags:{},outcomes:{},leads:{}};
 }
 const data=s=>s?.startJobs46||{};
 const done=(s,job)=>known(opts,data(s).outcomes?.[job])&&opts[data(s).outcomes[job]].job===job;
 const has=(s,id)=>data(s).flags?.[id]===true;
 function hear(s,key){
  if(!known(leads,key))return null;
  const f=init(s).leads;
  if(f[key]===true)return null;
  f[key]=true;
  return leads[key];
 }
 function visibleLocs(s,zone=s?.zone,overrides={}){
  return Object.values(actions).filter(a=>(overrides[a.id]?.zone?[overrides[a.id].zone]:[a.zone]).includes(zone))
   .map(a=>{const p=overrides[a.id];return p?{...a,...p}:{...a};});
 }
 function active(s,id){
  return !!(s&&known(actions,id)&&!s.onMap&&!s.enemy&&(s.hp===undefined||s.hp>0)&&actions[id].zones.includes(s.zone));
 }
 function interact(s,id){
  if(!active(s,id))return null;
  const f=init(s).flags;
  let log;
  switch(id){
  case 'startclaim':
   if(!f.claim){f.claim=true;log='Нина ищет отрывную бирку № 19. На обороте должна быть подпись Романа.';}
   break;
  case 'startbaggage':
   if(!f.baggage){f.baggage=true;log='В накладной найдена отрывная бирка № 19 с подписью Романа; чужой чемодан вскрывать не пришлось.';}
   break;
  case 'startsign':
   if(!f.sign){f.sign=true;log='Указатель развернули: коричневая полоса кольцевой станции смотрит на грузовые ворота. Нужна проверка у Иры.';}
   break;
  case 'startira':
   if(f.sign&&!f.checked){f.checked=true;log='Ира подтвердила: коричневая линия идёт через пассажирский спуск. Грузовые ворота к метро не ведут.';}
   break;
  case 'startmedicine':
   if(!f.medicine){f.medicine=true;log='В ведомости: два свёртка чистой перевязи лежат у Иры. До Веры не дошёл лист выдачи.';}
   break;
  }
  return {talk:id,log};
 }
 function allowed(s,key){
  if(key==='useWitness')return active(s,'startclaim')&&!done(s,'baggage')&&has(s,'claim')&&!has(s,'baggage')&&!has(s,'witnessClaim')&&data(s).leads?.witness===true;
  if(key==='useGuide')return active(s,'startsign')&&!done(s,'signs')&&has(s,'sign')&&!has(s,'checked')&&data(s).leads?.safe===true;
  if(!known(opts,key))return false;
  const v=opts[key];if(!active(s,v.action)||done(s,v.job))return false;
  if(v.job==='baggage')return has(s,'claim')&&(has(s,'baggage')||has(s,'witnessClaim'));
  if(v.job==='signs')return has(s,'sign')&&has(s,'checked');
  return has(s,'medicine');
 }
 function resolve(s,key){
  if(!allowed(s,key))return null;
  const st=init(s);
  if(key==='useWitness'){st.flags.witnessClaim=true;return {log:'Нина сверяет корешок свидетеля с книгой хранения: чемодан записан на семью Романа. В спуск за биркой ходить не нужно.',goods:{}};}
  if(key==='useGuide'){st.flags.checked=true;return {log:'По схеме обходчика видно, какой проход закрыт и где люди реально ходят. Можно исправить указатель без похода к журналу Иры.',goods:{}};}
  const v=opts[key];
  st.outcomes[v.job]=key;
  if(key==='medicineHand')st.flags.veraBox=schedule(s).vera!=='сейчас в приёмной';
  return {log:result(s,key),xp:v.xp,goods:{...v.goods},job:v.job};
 }
 function schedule(s){
  const m=(((Number(s?.minute)||0)%1440)+1440)%1440;
  return {ira:m>=360&&m<1140?'на смене':'дежурит напарник',
   vera:m>=600&&m<1320?'сейчас в приёмной':'ведёт обход, работает её ящик',
   note:'Ира ведёт журнал с 06:00 до 19:00, Вера принимает с 10:00 до 22:00. Запечатанный ящик доступен всегда.'};
 }
 function result(s,key){
  if(key==='medicineHand'&&has(s,'veraBox'))return 'Ведомость в запечатанном ящике Веры. Дежурный отметил доставку, а Вера сверит число перевязей по возвращении.';
  return opts[key].log;
 }
 function goals(s){
  return Object.entries(jobs).map(([id,k])=>({id,title:k.title,text:k.description,done:done(s,id),
    started:id==='baggage'?has(s,'claim')||has(s,'baggage'):id==='signs'?has(s,'sign'):has(s,'medicine')}));
 }
 function effects(s){
  const d=data(s).outcomes||{};
  return {baggage:done(s,'baggage')?(d.baggage==='baggageLoan'?'rack':'returned'):null,
   signCorrected:done(s,'signs'),kazanWayfinding:done(s,'signs'),medicine:done(s,'medicine')?(d.medicine==='medicineHand'?(has(s,'veraBox')?'dropbox':'received'):'handoff'):null};
 }
 const close=()=>({name:'Отойти',action:'act:dismiss'});
 const pick=(s,...keys)=>keys.filter(k=>allowed(s,k)).map(k=>({name:k==='medicineHand'&&schedule(s).vera!=='сейчас в приёмной'?'Оставить ведомость в ящике Веры':opts[k].text,action:'startresolve:'+k,style:'primary'}));
 function screen(s,id){
  if(!active(s,id))return null;
  const v=(title,text,choices=[])=>({tag:'ПЕРВЫЕ ВЫЛАЗКИ',title,text,choices:[...choices,close()]});
  const report=j=>done(s,j)?result(s,data(s).outcomes[j]):'';
  switch(id){
  case 'startclaim':
   return v(jobs.baggage.title,report('baggage')||(has(s,'baggage')
    ?'«Бирка его, всё честно. Семья просит вернуть письма и фото. Инструменты они готовы либо забрать, либо подписать на общий прокат, как решишь: ключ им оставим в любом случае».'
    :'«Чемодан девятнадцать записали на меня, но он не мой. Семья Романа покажет свой корешок, если найдём половинку в накладной у казанского подхода. Чемодан пока не трогай».'),
    [...pick(s,'baggageOwner','baggageLoan'),...(allowed(s,'useWitness')?[{name:'Сверить книгу с корешком свидетеля',action:'startresolve:useWitness'}]:[])]);
  case 'startbaggage':
   return v('Накладная № 19','Нижний край листа надорван. В сгибе есть бирка «Роман К., 19» и отметка «принято на хранение». Вещи не бесхозные. Отнеси корешок Нине на площадь.');
  case 'startsign':
   return v(jobs.signs.title,report('signs')||(has(s,'checked')
    ?'Ира подписала мелом верное направление. На заводской стороне знака ещё есть коричневая полоса. Можно вернуть её на виду и зачеркнуть грузовую стрелку.'
    :'Коричневая стрелка прикручена вверх ногами. Под ней мелом написано «Через грузовые ворота». Сверь направление у дежурной Иры.'),[...pick(s,'signsFix'),...(allowed(s,'useGuide')?[{name:'Сверить со схемой обходчика',action:'startresolve:useGuide'}]:[])]);
  case 'startira':
   return v('Ира и журнал',
    (has(s,'checked')?'«Пассажиры идут под коричневую полосу. Стрелка к складу старая, убери её». ':'«На грузовом дворе наших выходов нет». ')+
    (has(s,'medicine')?(report('medicine')||'«Ведомость можешь оставить у меня в ящике или отнести Вере на Проспект Мира». ')+' '+schedule(s).note:''),pick(s,'medicineRelay'));
  case 'startmedicine':
   return v(jobs.medicine.title,'На крышке ведомости написано: «Два свёртка, не вскрывать до выдачи». День передачи зачёркнут, а номер ячейки Иры ещё читается. Можно восстановить учёт без расхода своих припасов.');
  case 'startvera':
   return v('Фельдшер Вера',(report('medicine')||(has(s,'medicine')?'«Заявку видела, лист выдачи потеряли». ':'В тетради не хватает одной ведомости обходчиков. '))+
    'Вера '+schedule(s).vera+'. '+schedule(s).note,pick(s,'medicineHand'));
  }
  return null;
 }
 return Object.freeze({actions,jobs,leads,init,hear,visibleLocs,interact,screen,resolve,allowed,goals,effects,schedule});
});
