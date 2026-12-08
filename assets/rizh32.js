(function(root,factory){
 const api=factory();
 if(typeof module==='object'&&module.exports)module.exports=api;else root.Rizh32=api;
})(typeof globalThis==='object'?globalThis:this,function(){
 'use strict';
 const zone='rizh',station='6.126',quest='rizh_dispatch',tag='РИЖСКАЯ / ЯНТАРНЫЙ ЗАЛ';
 const layout=Object.freeze({w:1600,h:900,cols:15,rows:10,ox:652,oy:342,dx:50,dy:24,mini:[6,286,1590,606]});
 const points=Object.freeze(Object.fromEntries([
  ['contact','rizhcontact','Ася, диспетчер',0,7],['ledger','rizhledger','Ведомость нагрузки',2,7],
  ['panel','rizhpanel','Распределительный щит',6,-2],['clinic','rizhclinic','Медпункт',2,3],
  ['registry','rizhregistry','Архивное окно',9,-7]
 ].map(([k,a,n,x,y])=>[k,Object.freeze({a,n,x,y})])));
 const locs=Object.freeze(Object.values(points)),ids=Object.freeze(locs.map(p=>p.a));
 const board=Object.freeze({x:6,y:8});
 const obstacles=Object.freeze([{x:9,y:4,kind:'cover'},{x:12,y:6,kind:'cover'}]);
 const outcomes=Object.freeze({
  clinic:Object.freeze({name:'Оставить ток медпункту',label:'Свет в медпункте',log:'На кушетке загорелась лампа. Медпункт продолжит приём. Встречную проверку Ася отправила с курьером.'}),
  registry:Object.freeze({name:'Дать ток архивной сети',label:'Голос в сети',log:'Пошла бумажная лента. Сухаревская подтвердила приём. Медпункт отложил плановые перевязки до смены, а единственный аккумулятор оставил для срочного случая.'})
 });
 const known=(obj,key)=>typeof key==='string'&&Object.prototype.hasOwnProperty.call(obj,key);
 const canEnter=s=>s?.flags?.medvedSeal===true;
 const active=s=>s?.zone===zone&&!s.onMap&&canEnter(s);
 const canDepart=s=>known(outcomes,s?.rizhOutcome);
 function floor(x,y){
  const u=layout.ox+(x-y)*layout.dx,v=layout.oy+(x+y)*layout.dy;
  return u>=42&&u<=1558&&v>=502-.095*u&&v<=865;
 }
 const current=s=>canDepart(s)?s.rizhOutcome:null;
 // Also usable by a scene compositor to draw the real effect of the branch.
 function effects(s){
  const route=current(s);
  return {clinicLit:route==='clinic',registryLit:route==='registry',courier:route==='clinic'};
 }
 function goal(s){
  if(!active(s))return '';
  const route=current(s);
  if(route)return outcomes[route].label+'. Следующая проверка — на Сухаревской.';
  if(!s.flags.rizhBrief)return 'Покажи Асе контрольный оттиск М‑81.';
  if(!s.flags.rizhLedger)return 'Сверь ведомость питания у лампы.';
  return 'Реши, куда подать ток. Распределительный щит в дальнем проходе.';
 }
 function interact(s,id){
  if(!active(s)||s.enemy||!ids.includes(id))return null;
  let log;
  if(id==='rizhcontact'&&!s.flags.rizhBrief){
   s.flags.rizhBrief=true;log='Ася принимает М‑81 вместе с Б‑13. Для следующей сверки нужен или живой курьер, или питание архивной линии.';
  }
  if(id==='rizhledger'&&!s.flags.rizhLedger){
   s.flags.rizhLedger=true;log='Нагрузка проверена: источник тянет медпункт либо архив. Одновременно обе линии вырубаются. Срочный аккумулятор в расчёт не входит.';
  }
  return {talk:id,log};
 }
 function resolve(s,key){
  if(!active(s)||s.enemy||canDepart(s)||!s.flags.rizhBrief||!s.flags.rizhLedger||!known(outcomes,key))return null;
  s.rizhOutcome=key;
  return {log:outcomes[key].log,xp:60,quest};
 }
 const btn=(name,action,style='')=>({name,action,style});
 const close=()=>btn('Отойти','act:dismiss');
 const next=()=>btn('Открыть маршрут проверок','campaign','primary');
 function screen(s,talk){
  if(!active(s)||!ids.includes(talk))return null;
  const route=current(s),view=(title,text,choices=[])=>({tag,title,text,choices:[...choices,close()]});
  if(talk==='rizhclinic')return view('Медпункт',route==='clinic'
    ?'Лампа над кушеткой больше не мигает. Фельдшер выкладывает чистые перевязи для ночной смены.'
    :route==='registry'?'На столе оставили фонарь и закрытый аварийный аккумулятор. Плановые перевязки записали на следующую смену.'
    :'Под лампой пустая кушетка. Рядом тетрадь: вечерние перевязки, три имени. Аккумулятор запечатан для срочного случая.');
  if(talk==='rizhregistry')return view('Архивное окно',route==='registry'
    ?'Лента из аппарата тёплая: «Сухаревская приняла. Сверка на месте».'
    :route==='clinic'?'Аппарат молчит. Крючок над окном пуст: курьер забрал сумку с бумажным дубликатом на Сухаревскую.'
    :'На крючке висит пустая курьерская сумка. На аппарате липкая бумажка: «Встречный канал: Сухаревская».',route?[next()]:[]);
  if(talk==='rizhcontact')return view('Ася, диспетчер',route
    ?(route==='clinic'?'«Дежурный сунул дубликат под куртку, чтобы не намок. Линию он не заменит, но Сухаревская получит запись».':'«Сухаревская ответила раньше, чем я успела надеть наушники. Медпункт до смены отложил плановые перевязки».')
    :'«Дай посмотреть Б‑13 и М‑81. Да, пара совпала. Дальше Сухаревская. Туда можно отправить бумагу с дежурным или поднять архивную линию. Вот только лампы в медпункте с ней делят один источник. Не верь мне на слово: посмотри ведомость».',
    route?[next()]:[btn(s.flags.rizhLedger?'К щиту':'К ведомости',s.flags.rizhLedger?'act:rizhpanel':'act:rizhledger','primary')]);
  if(talk==='rizhledger')return view('Ведомость нагрузки','Один рабочий источник, два ввода. Пробу обеих линий зачеркнули дважды. На полях: «Аккумулятор медпункта для срочного случая. К магистрали не подключать».',
    [btn(s.flags.rizhBrief?'К щиту':'К Асе',s.flags.rizhBrief?'act:rizhpanel':'act:rizhcontact','primary')]);
  if(route)return view('Распределительный щит',outcomes[route].log+' Ни одна из полученных отметок не указывает, где находится убежище.',[
    btn('Осмотреть медпункт','act:rizhclinic'),btn('Проверить окно архива','act:rizhregistry'),next()]);
  if(!s.flags.rizhBrief||!s.flags.rizhLedger)return view('Распределительный щит','Обе линии подписаны, но состояние источника не ясно. Нужны Ася и свежая ведомость.',
    [btn(!s.flags.rizhBrief?'Позвать Асю':'Сверить ведомость',!s.flags.rizhBrief?'act:rizhcontact':'act:rizhledger','primary')]);
  return view('Распределительный щит','Свет в медпункте позволит провести вечерние перевязки, но подтверждение придётся нести с курьером. Питание архива даст немедленный ответ Сухаревской, но медпункт отложит плановые перевязки. Срочная помощь не отключается.',[
    ...Object.entries(outcomes).map(([id,o])=>btn(o.name,'rizhresolve:'+id))]);
 }
 return Object.freeze({zone,station,quest,tag,layout,points,locs,ids,board,obstacles,outcomes,floor,canEnter,active,canDepart,effects,goal,interact,resolve,screen});
});
