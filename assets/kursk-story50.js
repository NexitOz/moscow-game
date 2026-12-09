(function(root,factory){
 const api=factory();
 if(typeof module==='object'&&module.exports)module.exports=api;else root.KurskStory50=api;
})(typeof globalThis==='object'?globalThis:this,function(){
 'use strict';
 const zones=Object.freeze({street:'kursk50-street',hall:'kursk50-hall',yard:'kursk50-yard'});
 const station='5.71',quest='kursk_manifest', windowMins=240;
 const def=(id,n,zone,x,y,sprite=null)=>Object.freeze({a:id,id,n,zone,x,y,sprite});
 const actors=Object.freeze({
  'ks50-dispatcher':def('ks50-dispatcher','Ника · диспетчер',zones.hall,5,4,'asya32'),
  'ks50-broker':def('ks50-broker','Федот · перевозчик',zones.street,4,4,'stationmerc'),
  'ks50-loader':def('ks50-loader','Булат · грузчик',zones.yard,5,10,'timur'),
  'ks50-medic':def('ks50-medic','Яна · фельдшер',zones.hall,2,9,'vera'),
  'ks50-board':def('ks50-board','Площадная доска',zones.street,1,8),
  'ks50-ledger':def('ks50-ledger','Грузовая ведомость',zones.yard,9,4),
  'ks50-lamps':def('ks50-lamps','Метки на лестнице',zones.street,7,6),
  'ks50-tags':def('ks50-tags','Две грузовые бирки',zones.yard,6,3),
  'ks50-cabinet':def('ks50-cabinet','Шкаф перевязочной',zones.hall,9,3)
 });
 const voices=Object.freeze({
  ks50_nika_intro:'За фильтры уже расписались дважды. Один раз на площади, второй во дворе. Сверь обе записи. Я без бумаги никому ящик не отдам.',
  ks50_nika_public:'Открываю общую выдачу. Кто пришёл без денег, тоже получит фильтр. Только в следующий раз нам придётся договариваться о ремонте с нуля.',
  ks50_nika_contract:'Диспетчерская получит свою долю и пришлёт ремонтника. Я оставляю очередь на доске, чтобы никто не вычеркнул людей, которые пришли первыми.',
  ks50_nika_expired:'Старая подпись больше не действует. Ящик всё ещё закрыт. Принеси свежий оттиск из двора, и решим без спешки.',
  ks50_fedot_intro:'Не обещаю чудес. Но если по лестнице снова можно пройти с грузом, я не буду брать с людей за крюк через двор.',
  ks50_bulat_intro:'На бирках три стойки, а ящиков два. Я бы сказал, один украли. Только вчера один и тот же ящик возили туда и обратно.',
  ks50_yana_intro:'Пустые коробки поставили в лазарете, чтобы очередь не разбежалась. Проверь шкаф. Если найдём перевязи, разберёмся без драки.'
 });
 const has=(o,k)=>typeof k==='string'&&Object.prototype.hasOwnProperty.call(o||{},k);
 const one=(v,a)=>a.includes(v)?v:null;
 const slice=s=>s?.kurskStory50||{};
 const now=s=>Number.isFinite(s?.minute)?Math.max(0,Math.floor(s.minute)):0;
 function migrate(s){
  const v=slice(s);
  function clean(obj,keys){
   const f={};for(const k of keys)if(obj?.[k]===true)f[k]=true;
   return f;
  }
  const main=one(v.main,['public','contract']);
  const expired=v.expired===true;
  const renewed=v.renewed===true;
  const deadline=!main&&!renewed&&Number.isFinite(v.deadline)?Math.max(0,Math.floor(v.deadline)):null;
  return s.kurskStory50={main,expired,renewed,deadline,
   evidence:clean(v.evidence,['board','ledger','lamps','tags','cabinet']),
   people:clean(v.people,['dispatcher','broker','loader','medic']),
   sides:{stairs:one(v.sides?.stairs,['marked']),labels:one(v.sides?.labels,['publicLabels','quietLabels']),
    medicine:one(v.sides?.medicine,['clinicBox','fieldBox','nightBox'])}
  };
 }
 const at=(s,id)=>!!(s&&has(actors,id)&&s.zone===actors[id].zone&&!s.onMap&&!s.enemy&&(s.hp===undefined||s.hp>0));
 const accepted=s=>slice(s).evidence?.board===true&&slice(s).evidence?.ledger===true;
 const overdue=s=>{
  const a=slice(s);
  return !a.main&&!a.renewed&&(a.expired===true||Number.isFinite(a.deadline)&&now(s)>=a.deadline);
 };
 const toTime=m=>[Math.floor(m/60)%24,m%60].map(n=>String(n).padStart(2,'0')).join(':');
 const points=(s,zone=s?.zone,overrides={})=>Object.values(actors).filter(x=>x.zone===zone).map(x=>{
  const p=overrides[x.id];return Number.isInteger(p?.x)&&Number.isInteger(p.y)?{...x,x:p.x,y:p.y}:{...x};
 });
 const steps=Object.freeze({
  'ks50-board':['board','На доске первый оттиск: фильтры ждут три общие очереди. В графе оплаты пусто.'],
  'ks50-ledger':['ledger','В грузовой ведомости второй оттиск. У ящика тот же номер, но рядом карандашом подписан подряд диспетчерской.'],
  'ks50-lamps':['lamps','На старой лестнице перепутаны стрелки. Ступени целы: надо переставить метки, чтобы тележки не шли в тупик.'],
  'ks50-tags':['tags','Две бирки с одним номером. На обороте одной прибытие, на другой возврат. Ящик не украли; в счёт попали обе поездки.'],
  'ks50-cabinet':['cabinet','В шкафу три перевязи. Две записаны на ночную смену, третья пока лежит в общем запасе.']
 });
 const folks=Object.freeze({
 'ks50-dispatcher':['dispatcher','ks50_nika_intro'],'ks50-broker':['broker','ks50_fedot_intro'],
 'ks50-loader':['loader','ks50_bulat_intro'],'ks50-medic':['medic','ks50_yana_intro']
 });
 function inspect(s,id){
  if(!at(s,id))return null;
  const a=migrate(s);
  let log,voice;
  if(overdue(s)&&!a.expired){a.expired=true;log='Срок старой накладной вышел. Груз не пропал: Булат может обновить оттиск в ведомости.';}
  if(has(steps,id)){
   const [key,line]=steps[id];
   if(!a.evidence[key]){
    a.evidence[key]=true;
    log=log?log+' '+line:line;
    if((key==='board'||key==='ledger')&&!a.main&&!a.renewed&&!a.expired&&a.deadline===null){
     a.deadline=now(s)+windowMins;
     log+=' Старая накладная действительна до '+toTime(a.deadline)+'. После этого её можно сверить заново.';
    }
   }
  }
  if(has(folks,id)){
   const [key,line]=folks[id];
   if(!a.people[key]){
    a.people[key]=true;voice=line;
    if(key==='medic'&&s.kurskEvents50?.leads?.clinicTip===true){
     const tip='Яна подтвердила подсказку ночной смены: после отбоя перевязи выдают по отдельной ведомости. Осмотри шкаф и реши, кому оставишь общий свёрток.';
     log=log?log+' '+tip:tip;
    }
   }
   if(key==='dispatcher'&&overdue(s))voice='ks50_nika_expired';
   if(key==='dispatcher'&&a.main)voice='ks50_nika_'+a.main;
  }
  return {talk:id,...(log?{log}:{}),...(voice?{voice}:{})};
 }
 const C=(part,actor,name,xp,log,goods={})=>Object.freeze({part,actor,name,xp,log,goods:Object.freeze(goods)});
 const decisions=Object.freeze({
  public:C('main','ks50-dispatcher','Выдать фильтры по общей очереди',55,'Фильтры открыли для всех трёх очередей. Федот снижает наценку на обычные припасы. Ремонт общей системы пока держится на местной смене.',{water:2,rag:1}),
  contract:C('main','ks50-dispatcher','Заключить открытый договор',55,'Диспетчерская подписала подряд под общим списком. Приходит ремонтник, служебная створка во двор открывается. На доске остаются те же очереди.',{medkit:1}),
  renew:C('renew','ks50-ledger','Попросить свежий оттиск у Булата',0,'Булат обновил номер и поставил свежий оттиск. Ника примет оба решения; у новой бумаги нет повторного таймера.'),
  marked:C('stairs','ks50-broker','Переставить метки вместе с Федотом',14,'Метки ведут к целой лестнице. Федот убрал надбавку за лишний круг и подписал новый тариф на доске.'),
  publicLabels:C('labels','ks50-loader','Зачеркнуть повторную строку при всех',15,'Булат зачеркнул вторую строку на доске. Переплачивать за несуществующий ящик больше не будут.',{bread:1}),
  quietLabels:C('labels','ks50-loader','Попросить Булата сверить строку без толпы',15,'Булат исправил журнал перед следующей сменой. Никого не выставили вором, но на доске ошибка исчезнет не сразу.',{rag:1}),
  clinicBox:C('medicine','ks50-medic','Оставить общий свёрток в лазарете',15,'Яна открыла запас для тех, кого меняют после полуночи. На шкафу появилась пометка «брать с записью».'),
  fieldBox:C('medicine','ks50-medic','Отнести общий свёрток дозору',15,'Дозор получил запасную перевязь для дальнего обхода. Две ночные перевязи Яна оставила в лазарете.',{water:1}),
  nightBox:C('medicine','ks50-medic','Записать перевязь на ночную смену',15,'Яна добавила перевязь в ночную ведомость. Теперь её выдадут тем, кто приходит после отбоя, а не первому в дневной очереди. За помощь тебе дали чистый бинт из отдельного запаса.',{rag:1})
 });
 function allowed(s,actor,key){
  if(!has(decisions,key)||!at(s,actor)||decisions[key].actor!==actor)return false;
  const a=slice(s),part=decisions[key].part;
  if(part==='main')return !a.main&&a.people?.dispatcher===true&&accepted(s)&&!overdue(s);
  if(part==='renew')return overdue(s)&&accepted(s);
  if(a.sides?.[part])return false;
  if(part==='stairs')return a.people?.broker===true&&a.evidence?.lamps===true;
  if(part==='labels')return a.people?.loader===true&&a.evidence?.tags===true;
  return a.people?.medic===true&&a.evidence?.cabinet===true&&(key!=='nightBox'||s.kurskEvents50?.leads?.clinicTip===true);
 }
 function choose(s,actor,key){
  if(!allowed(s,actor,key))return null;
  const a=migrate(s),d=decisions[key];
  if(d.part==='main'){a.main=key;a.deadline=null;}
  else if(d.part==='renew'){a.renewed=true;a.expired=true;a.deadline=null;}
  else a.sides[d.part]=key;
  return {log:d.log,xp:d.xp,goods:{...d.goods},effect:d.part,...(d.part==='main'?{quest,voice:'ks50_nika_'+key}:{})};
 }
 function effects(s){
  const a=slice(s),stairs=a.sides?.stairs==='marked',common=a.main==='public';
  return {main:one(a.main,['public','contract']),completed:a.main==='public'||a.main==='contract',
   expired:overdue(s),recovered:a.renewed===true,deadline:a.deadline??null,
   yardShortcutOpen:a.main==='contract',publicQueue:common,
   tradeMultiplier:common?(stairs?0.80:0.90):(stairs?0.90:1),
   stairMarkers:stairs,labels:a.sides?.labels??null,medicine:a.sides?.medicine??null};
 }
 const btn=(name,action,style='')=>({name,action,style});
 const close=()=>btn('Отойти','act:dismiss');
 const pick=(s,actor,...keys)=>keys.filter(k=>allowed(s,actor,k)).map(k=>btn(decisions[k].name,'ks50choose:'+k,'primary'));
 const panelLine=(id,text,options=[],voice=null)=>({tag:'КУРСКАЯ / ПОСЛЕДНЯЯ НАКЛАДНАЯ',title:actors[id].n,text,choices:[...options,close()],...(voice?{voice}:{})});
 function panel(s,id){
  if(!at(s,id))return null;
  const a=slice(s);
  if(id==='ks50-dispatcher'){
   if(a.main){const voice='ks50_nika_'+a.main;return panelLine(id,voices[voice],[],voice);}
   if(overdue(s))return panelLine(id,voices.ks50_nika_expired,[],'ks50_nika_expired');
   if(!accepted(s))return panelLine(id,voices.ks50_nika_intro,[],'ks50_nika_intro');
   return panelLine(id,'Первый оттиск подтверждает общую очередь, второй допускает подряд. Прямо сейчас можно открыть выдачу без посредника. Или отдать часть на договор с диспетчерской: она пришлёт ремонтника, но получит свою долю.',
    pick(s,id,'public','contract'));
  }
  if(id==='ks50-ledger'&&overdue(s))return panelLine(id,
   'Булат оставил свежий оттиск в конверте. Когда сверишь обе отметки, переподпиши накладную. Закрыто только оформление, не дверь и не проход во двор.',
   pick(s,id,'renew'));
  if(has(steps,id))return panelLine(id,steps[id][1]+(id==='ks50-board'&&a.deadline&&!a.main&&!a.renewed?' Срок до '+toTime(a.deadline)+'.':''));
  if(id==='ks50-broker')return panelLine(id,a.sides?.stairs?decisions.marked.log:voices.ks50_fedot_intro,pick(s,id,'marked'),a.sides?.stairs?null:'ks50_fedot_intro');
  if(id==='ks50-loader')return panelLine(id,a.sides?.labels?decisions[a.sides.labels].log:voices.ks50_bulat_intro,pick(s,id,'publicLabels','quietLabels'),a.sides?.labels?null:'ks50_bulat_intro');
  if(id==='ks50-medic')return panelLine(id,a.sides?.medicine?decisions[a.sides.medicine].log:voices.ks50_yana_intro,pick(s,id,'clinicBox','fieldBox','nightBox'),a.sides?.medicine?null:'ks50_yana_intro');
  return null;
 }
 return Object.freeze({zones,station,quest,windowMins,actors,voices,points,migrate,inspect,choose,panel,effects});
});
