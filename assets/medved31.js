(function(root,factory){
 const api=factory();
 if(typeof module==='object'&&module.exports)module.exports=api;else root.Medved31=api;
})(typeof globalThis==='object'?globalThis:this,function(){
 'use strict';
 const zone='medved',station='6.81',quest='medved_archive',tag='МЕДВЕДКОВО / ПУНКТ ВЫДАЧИ';
 const layout=Object.freeze({w:1600,h:900,cols:15,rows:10,ox:652,oy:342,dx:50,dy:24,mini:[6,286,1590,606]});
 const points=Object.freeze(Object.fromEntries([
  ['trace','medvedtrace','Квитанция Б‑13',4,6],['contact','medvedcontact','Нина, выдача',6,7],
  ['panel','medvedpanel','Будка выдачи',8,5],['alcove','medvedalcove','Вентиляционная ниша',9,8],
  ['archive','medvedarchive','Шкаф М‑81',12,4]
 ].map(([k,a,n,x,y])=>[k,Object.freeze({a,n,x,y})])));
 const locs=Object.freeze(Object.values(points));
 const ids=Object.freeze([...locs.map(o=>o.a),'medvedguide','medvedguard','medvedforce','medvedhunt']);
 const encounters=Object.freeze({
  robot:Object.freeze({id:'rover31',name:'Взбесившийся ровер Яндекса',skin:'rover31',hp:23,xp:32,x:9,y:5,sight:0,speed:1,profile:'robot'}),
  sentinel:Object.freeze({id:'sentinel31',name:'Робот-сторож',skin:'sentinel31',hp:28,xp:38,x:9,y:5,sight:0,speed:1,profile:'robot'}),
  mutant:Object.freeze({id:'burrow31',name:'Ушастый мутант',skin:'burrow31',hp:18,xp:24,x:10,y:8,sight:0,speed:1,profile:'mutant'})
 });
 const flags=s=>s?.flags||{};
 const canEnter=s=>flags(s).babushSeal===true;
 const active=s=>s?.zone===zone&&!s.onMap&&canEnter(s);
 const canDepart=s=>flags(s).medvedSeal===true;
 const open=f=>['quiet','guard','force'].includes(f.medvedRoute);
 function floor(x,y){
  const u=layout.ox+(x-y)*layout.dx,v=layout.oy+(x+y)*layout.dy;
  return u>=42&&u<=1558&&v>=502-.095*u&&v<=865;
 }
 const obstacles=Object.freeze([{x:8,y:4,kind:'cover'},{x:9,y:4,kind:'solid'},{x:11,y:7,kind:'cover'}]);
 function goal(s){
  const f=flags(s);
  if(!active(s))return '';
  if(canDepart(s))return 'М‑81 сверено. Отметка станции принята; убежище ещё не найдено.';
  if(!f.medvedTrace)return 'У пункта выдачи проверь квитанцию Б‑13.';
  if(!f.medvedBrief)return 'Спроси Нину, почему робот не отдаёт коробку.';
  if(!open(f))return 'У будки выдачи реши, как пройти к шкафу М‑81.';
  return 'Сверь контрольный оттиск в шкафу М‑81.';
 }
 const btn=(name,action,style='')=>({name,action,style});
 const close=()=>btn('Отойти','act:dismiss');
 function interact(s,id){
  if(!active(s)||s.enemy||!ids.includes(id))return null;
  const f=s.flags;
  let log,questDone=false;
  if(id==='medvedtrace'&&!f.medvedTrace){f.medvedTrace=true;log='Квитанция Б‑13 выдана до аварии. Получатель М‑81 — архив, не человек.';}
  if(id==='medvedcontact'&&f.medvedTrace&&!f.medvedBrief){f.medvedBrief=true;log='Нина помнит: получателя посылки приходится подтверждать вручную. Робот считает любые руки попыткой кражи.';}
  if(['medvedguide','medvedguard','medvedforce'].includes(id)){
   if(open(f)||!f.medvedTrace||!f.medvedBrief)return null;
   // Confirmed quiet handling, or separate combat variants with support metadata.
   if(id==='medvedguide'){f.medvedRoute='quiet';return {talk:'medvedpanel',log:'Нина сверяет старую квитанцию. Робот признаёт возврат и отъезжает от шкафа.',support:'ally'};}
   const side=id==='medvedguard'?'ally':'enemy';
   const support=side==='ally'?{side,x:6,y:7,name:'Нина',sprite:'medguide31'}:{side,x:11,y:5,name:'Дежурный пункта выдачи',sprite:'medrival31'};
   return {talk:null,encounter:{...(side==='ally'?encounters.robot:encounters.sentinel),support},support,log:side==='ally'?'Нина отказывается уходить. Она покажет, когда доставщик разворачивается.':'Ты тянешься к коробке. Дежурный отводит доставщика и запускает робота-сторожа.'};
  }
  if(id==='medvedhunt'){
   if(f.medvedMutantDefeated)return null;
   return {talk:null,encounter:encounters.mutant,log:'Мутант выскакивает из вентиляционной ниши. Это не путь к архиву; можно было пройти мимо.'};
  }
  if(id==='medvedarchive'&&open(f)&&!f.medvedSeal){f.medvedSeal=true;questDone=true;log='М‑81 совпал с Б‑13. Архив исправил сломанную связку отметок; адрес убежища в бумагах не указан.';}
  return {talk:id,log,quest:questDone};
 }
 function victory(s,e){
  if(!active(s)||!e||e.hp>0||e.hp!==0)return null;
  const f=s.flags;
  if(e.id===encounters.mutant.id&&!f.medvedMutantDefeated){f.medvedMutantDefeated=true;return {xp:encounters.mutant.xp,log:'Вентиляционная ниша стихла. Проход к архиву от этого не изменился.'};}
  if([encounters.robot.id,encounters.sentinel.id].includes(e.id)&&!open(f)&&f.medvedTrace&&f.medvedBrief){
   f.medvedRoute=e.id===encounters.robot.id?'guard':'force';
   return {xp:f.medvedRoute==='guard'?encounters.robot.xp:encounters.sentinel.xp,log:'Робот остановился. Шкаф М‑81 теперь доступен.'};
  }
  return null;
 }
 function screen(s,talk){
  if(!active(s)||!ids.includes(talk))return null;
  const f=flags(s),view=(title,text,choices)=>({tag,title,text,choices:[...choices,close()]});
  if(talk==='medvedtrace')return view('Квитанция Б‑13','На квитанции нет имени. В графе «получатель» указан архив М‑81. Внизу чужая приписка: «Сверить оригинал, копия застряла на выдаче».',[btn('К Нине','act:medvedcontact','primary')]);
  if(talk==='medvedcontact')return view('Нина','«Три года эта коробка ездит на метр туда и обратно. Руки ей не нравятся, зато бумагу помнит. Если дадим ему старую квитанцию, он признает возврат. Если полезешь первым, сторож начнёт защищать выдачу. Решай у будки: я отсюда вижу его повороты».',[
   btn(f.medvedTrace?'К будке':'К квитанции',f.medvedTrace?'act:medvedpanel':'act:medvedtrace','primary')
  ]);
  if(talk==='medvedalcove')return view('Вентиляционная ниша',f.medvedMutantDefeated?'В нише тихо.':'Между прутьями белеют уши. Следы отходят от решётки, но не пересекают путь к архиву.',f.medvedMutantDefeated?[]:[btn('Проверить нишу','act:medvedhunt')]);
  if(talk==='medvedpanel'){
   if(open(f))return view('Будка выдачи',f.medvedRoute==='quiet'?'Платформа робота пуста. Он катит возвратную коробку за штриховую линию.':'Платформа робота замерла. Контрольная коробка осталась у архива.',[btn('К шкафу М‑81','act:medvedarchive','primary')]);
   if(!f.medvedTrace||!f.medvedBrief)return view('Будка выдачи','Робот застывает на каждом коротком движении. Сначала узнай, что принимает за свой заказ.',[btn('Проверить квитанцию и поговорить с Ниной','act:'+(!f.medvedTrace?'medvedtrace':'medvedcontact'),'primary')]);
   return view('Будка выдачи','Индикатор считает одну и ту же посылку непринятой. За будкой дежурит сторож. Нина ждёт твоего сигнала.',[
    btn('Вернуть посылку с Ниной','act:medvedguide','primary'),btn('Попросить Нину помочь в бою','act:medvedguard'),btn('Забрать коробку силой','act:medvedforce')
   ]);
  }
  if(!canDepart(s))return view('Шкаф М‑81','Дверь шкафа перекрывает тележка робота. Разберись с выдачей.',[btn('К будке выдачи','act:medvedpanel')]);
  const echo=s.flags.babushRoute==='bypass'?' На обороте старой копии замечена пометка наёмника: «Я забрал только чужую коробку».':' На обороте есть список рабочих мест без имён. Старый настил значится как закрытый.';
  return view('Контрольный оттиск М‑81','Оттиски Б‑13 и М‑81 совпали. В журнале открывается строка для следующего подтверждения: «Рижская, сверка карточек у городского диспетчера». Это очередная проверка, не координаты убежища.'+echo,[btn('Открыть маршрут проверок','campaign','primary')]);
 }
 return Object.freeze({zone,station,quest,tag,layout,points,locs,ids,obstacles,encounters,floor,canEnter,active,canDepart,goal,interact,screen,victory});
});
