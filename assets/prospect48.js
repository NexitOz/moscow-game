(function(root,factory){
 const api=factory();
 if(typeof module==='object'&&module.exports)module.exports=api;else root.Prospect48=api;
})(typeof globalThis==='object'?globalThis:this,function(){
 'use strict';
 const zones=Object.freeze({passage:'mir-passage',orange:'mir-orange',garden:'mir-garden'});
 const action=(a,n,zone,x,y,part,actor)=>Object.freeze({a,id:a,n,zone,x,y,part,...(actor?{actor}:{})});
 const actions=Object.freeze({
  mirguard:action('mirguard','Рая · обходчица',zones.passage,4,7,'shortcut','mirraya'),
  mirtrace:action('mirtrace','Замеры двери',zones.passage,8,5,'shortcut'),
  mirgate:action('mirgate','Дверь садового двора',zones.garden,11,4,'shortcut'),
  mirvendor:action('mirvendor','Грач · раздатчик',zones.garden,5,7,'stock','mirgrach'),
  mirledger:action('mirledger','Ведомость двора',zones.garden,7,7,'stock'),
  mirterms:action('mirterms','Стол выдачи',zones.garden,9,5,'stock'),
  mirboard:action('mirboard','Табло перехода',zones.passage,5,8,'dispatch'),
  mirsample:action('mirsample','Контрольная лента',zones.orange,5,6,'dispatch'),
  mirdispatch:action('mirdispatch','Окно диспетчера',zones.orange,10,4,'dispatch')
 });
 const jobs=Object.freeze({
  shortcut:Object.freeze({title:'Дворовой ключ',text:'Проверь замеры с Раей и освободи необязательную дверь у садового двора.'}),
  stock:Object.freeze({title:'Пайки по второму списку',text:'Узнай, почему Грач считает общие припасы своими, и поставь условие выдачи.'}),
  dispatch:Object.freeze({title:'Запись не голос',text:'Сверь табло и ленту. Выбери способ подтверждать сообщения между платформами.'})
 });
 const make=(part,a,label,xp,goods,log)=>Object.freeze({part,a,label,xp,goods:Object.freeze(goods),log});
 const choices=Object.freeze({
  openGarden:make('shortcut','mirgate','Открыть дворовой проход',11,{},'Рая сняла ложную пломбу, а дверь оставили на дневной защёлке. Из двора можно выйти к городскому вестибюлю и возвращаться этой дверью.'),
  commonStock:make('stock','mirterms','Вести общую выдачу под счёт Раи',17,{bread:1},'Грач убрал личный ценник. Сегодняшние пайки выдают по общей черте на доске; завтра Рае нужен напарник для новой доставки.'),
  guaranteeStock:make('stock','mirterms','Оставить Грача доставщиком под расписку',17,{rag:1},'Грач отвечает за доставку и получает одну оговорённую долю. Остальное выдаётся по видимому списку; свою строчку он подписал первым.'),
  runners:make('dispatch','mirdispatch','Передавать подтверждения с обходчиками',13,{},'Старую ленту пометили как запись. Бумажные подтверждения теперь ходят с обходчиками; жители ждут курьера вместо голоса из динамика.'),
  checkIn:make('dispatch','mirdispatch','Назначить живую перекличку',13,{},'На табло появились два коротких сеанса проверки. Дежурные отвечают своими словами, старая зацикленная лента больше не считается подтверждением.')
 });
 const known=(obj,key)=>typeof key==='string'&&Object.prototype.hasOwnProperty.call(obj||{},key);
 const data=s=>s?.prospect48||{},has=(s,k)=>data(s).flags?.[k]===true;
 function init(s){
  const v=s.prospect48;
  if(v&&typeof v==='object'&&!Array.isArray(v)&&v.flags&&v.outcomes)return v;
  return s.prospect48={flags:{},outcomes:{}};
 }
 const active=z=>Object.values(zones).includes(z);
 const at=(s,id)=>!!(s&&known(actions,id)&&actions[id].zone===s.zone&&!s.onMap&&!s.enemy&&(s.hp===undefined||s.hp>0));
 function locs(s,zone=s?.zone,overrides={}){
  return Object.values(actions).filter(v=>v.zone===zone).map(v=>{
   const p=overrides[v.a];
   return Number.isInteger(p?.x)&&Number.isInteger(p.y)?{...v,x:p.x,y:p.y}:{...v};
  });
 }
 function result(s,k){
  const code=data(s).outcomes?.[k];
  return known(choices,code)&&choices[code].part===k?code:null;
 }
 function prior(s){
  const echoes={
   warm:'Свет в старом лазарете остался, но передатчик там стих. Рая записала доставку вручную; Грач пользуется тем, что радиоподтверждения нет.',
   air:'Передатчик работает, но людей из лазарета перенесли к тёплым трубам. Часть пайков действительно пришлось носить через холодный двор.',
   both:'Лазарет сохранил свет, Денис не потерял связь. Доступны и живые свидетели, и подтверждение доставки; Грач уже не может списать недостачу на тишину.',
   pending:'Отчёта по старой диспетчерской пока нет. Рая принимает местную ведомость и подпись тех, кто действительно видел выдачу.'
  };
  const chapter=known(echoes,s?.chapterResolution)?echoes[s.chapterResolution]:echoes.pending;
  const delivery=s?.startJobs46?.outcomes?.medicine,box=s?.startJobs46?.flags?.veraBox;
  const medicine=delivery==='medicineHand'
   ?(box?' Ведомость Веры ждёт в запечатанном ящике, её ещё не считают выданным запасом.':' Вера приняла ведомость лично; записанные для ночной смены перевязи исключены из спора.')
   :delivery==='medicineRelay'?' В пересменочном ящике Иры есть ведомость; чистую перевязь пометили «передать Вере».':' Медицинский короб опечатан: его не раздают как обычные пайки.';
  return {chapter:chapter||'Отчёта по диспетчерской пока нет. Разбираются по местным записям.',medicine};
 }
 const evidence=Object.freeze({
  mirguard:['heardGuard','Рая показала подпись пожарного обхода: проём свободен, но кто-то повесил вчерашнюю пломбу.'],
  mirtrace:['trace','Замеры подтверждают: этот проём ведёт в садовый двор, а не к вентиляции или под землю.'],
  mirvendor:['heardVendor','Грач требует считать сушёный хлеб своей платой за перенос ящика. Договор о такой плате никто не подписывал.'],
  mirledger:['ledger','В ведомости ящик проходит как общий. Переносчик имеет право на оговорённую долю, но не на всю выдачу.'],
  mirboard:['board','Табло обещает живой ответ, хотя повторяется один и тот же старый номер.'],
  mirsample:['sample','На контрольной ленте один и тот же голос дважды повторяет оговорку. Это запись, а не живой диспетчер.']
 });
 function interact(s,id){
  if(!at(s,id))return null;
  let log;
  const step=evidence[id],st=init(s);
  if(step&&st.flags[step[0]]!==true){st.flags[step[0]]=true;log=step[1];}
  return {talk:id,log};
 }
 function allowed(s,key){
  if(!known(choices,key))return false;
  const c=choices[key];
  if(!at(s,c.a)||result(s,c.part))return false;
  if(c.part==='shortcut')return has(s,'heardGuard')&&has(s,'trace');
  if(c.part==='stock')return has(s,'heardVendor')&&has(s,'ledger');
  return has(s,'board')&&has(s,'sample');
 }
 function resolve(s,key){
  if(!allowed(s,key))return null;
  const c=choices[key];
  init(s).outcomes[c.part]=key;
  return {log:c.log,xp:c.xp,goods:{...c.goods},effect:c.part};
 }
 function effects(s){
  return {shortcutOpen:result(s,'shortcut')==='openGarden',
   stock:result(s,'stock')==='commonStock'?'public':result(s,'stock')==='guaranteeStock'?'guarantee':null,
   dispatch:result(s,'dispatch')==='runners'?'runners':result(s,'dispatch')==='checkIn'?'live':null};
 }
 const begun={shortcut:['heardGuard','trace'],stock:['heardVendor','ledger'],dispatch:['board','sample']};
 function goals(s){
  return Object.entries(jobs).map(([id,j])=>({id,title:j.title,text:j.text,started:begun[id].some(k=>has(s,k)),done:!!result(s,id)}));
 }
 const btn=(name,action,style='')=>({name,action,style});
 const close=()=>btn('Отойти','act:dismiss');
 const dialog=(title,text,buttons=[],actor=null)=>({tag:'ПРОСПЕКТ МИРА / СОСЕДНИЕ ДВОРЫ',title,text,choices:[...buttons,close()],...(actor?{actor}:{})});
 const pick=(s,...keys)=>keys.filter(k=>allowed(s,k)).map(k=>btn(choices[k].label,'mirresolve:'+k,'primary'));
 const after=(s,k)=>{const code=result(s,k);return code?choices[code].log:'';};
 function screen(s,id){
  if(!at(s,id))return null;
  switch(id){
  case 'mirguard':
   return dialog('Рая, обходчица',after(s,'shortcut')||'«Основной переход открыт. А короткая дверь во двор зря запломбирована: кто-то перепутал сад с вентиляцией. Я держу старые замеры на стене. Проверь их перед тем, как рвать бумагу».',[btn('Проверить замеры','act:mirtrace')],'mirraya');
  case 'mirtrace':
   return dialog('Замеры обхода','На схеме карандашом отмечено: «Во двор, вверх, выход к вестибюлю». Рядом лежит подпись обходчицы. Путь между кольцевым и радиальным залами идёт отдельно.');
  case 'mirgate':
   return dialog(jobs.shortcut.title,after(s,'shortcut')||(allowed(s,'openGarden')?'Замеры сходятся. Бумажная пломба ложная, замок не нужен. Рая попросила оставить ручку со двора, чтобы дверь не зависела от одного ключа.':'Дверь во двор запломбирована бумажкой про вентиляцию. Основной выход свободен; правду о двери можно спросить у Раи.'),pick(s,'openGarden'));
  case 'mirvendor':{
   const p=prior(s);
   return dialog('Грач, раздатчик',(after(s,'stock')||'«Кто понёс коробку, тому и раздавать. Наверху за неё никто спасибо не скажет». Ты замечаешь, что Грач уже переписал цену мелом.')+' '+p.chapter+p.medicine,[btn('Сверить ведомость','act:mirledger')],'mirgrach');}
  case 'mirledger':{
   const p=prior(s);
   return dialog('Ведомость двора','Подписи подтверждают общий запас хлеба. Медицинские свёртки посчитаны отдельно. '+p.chapter+p.medicine,[btn('К столу выдачи','act:mirterms')]);}
  case 'mirterms':
   return dialog(jobs.stock.title,after(s,'stock')||(allowed(s,'commonStock')
    ?'Можно убрать Грача из выдачи: запас станет общим, но Рае придётся искать нового переносчика. Или оставить его на доставке, заранее оговорить долю и вынести остальную выдачу в открытый список.'
    :'Полка есть, но у каждого своя версия о ящике. Проверь бумагу и поговори с раздатчиком.'),pick(s,'commonStock','guaranteeStock'));
  case 'mirboard':
   return dialog('Табло перехода',after(s,'dispatch')||'«Живой ответ через две минуты». Надпись не меняется. На радиальной платформе ещё можно проверить ленту, которая ей командует.');
  case 'mirsample':
   return dialog('Контрольная лента','Один голос дважды оговаривается: «Пятый… простите, седьмой вагон». Пауза между словами до доли секунды одинаковая. Внизу видна отметка «автовоспроизведение».',[btn('К окну диспетчера','act:mirdispatch')]);
  case 'mirdispatch':
   return dialog(jobs.dispatch.title,after(s,'dispatch')||(allowed(s,'runners')
    ?'Блоку не доверяют. Бумага с обходчиком медленнее, зато без ложного эфира. Живая перекличка быстрее, но дежурные смогут держать лишь два коротких окна за смену.'
    :'Дежурный просит сравнить табло и контрольную ленту, прежде чем менять порядок связи.'),pick(s,'runners','checkIn'));
  }
  return null;
 }
 return Object.freeze({zones,actions,jobs,locs,active,init,prior,goals,effects,interact,screen,resolve,allowed});
});
