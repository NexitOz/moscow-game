(function(root,factory){
 const api=factory();
 if(typeof module==='object'&&module.exports)module.exports=api;else root.Sukha33=api;
})(typeof globalThis==='object'?globalThis:this,function(){
 'use strict';
 const zone='sukha',station='6.137',quest='sukha_names',tag='СУХАРЕВСКАЯ / ПАПКА БЕЗ ИМЕНИ';
 const layout=Object.freeze({w:1600,h:900,cols:15,rows:10,ox:652,oy:342,dx:50,dy:24,mini:[6,286,1590,606]});
 const points=Object.freeze(Object.fromEntries([
  ['courier','sukhacourier','Сумка курьера',1,9],['receiver','sukhareceiver','Принятая запись',6,0],
  ['contact','sukhacontact','Тамара, хранительница',3,5],['vault','sukhavault','Шкаф учёта',8,-3],
  ['wall','sukhawall','Доска объявлений',10,-7]
 ].map(([k,a,n,x,y])=>[k,Object.freeze({a,n,x,y})])));
 const locs=Object.freeze(Object.values(points)),ids=Object.freeze(locs.map(p=>p.a));
 const obstacles=Object.freeze([]);
 const outcomes=Object.freeze({
  sealed:Object.freeze({name:'Оставить имена в запечатанной папке',label:'Закрытый список',log:'Папку запечатали. На доске только число ищущих; Тамара сверяет обращения по закрытым карточкам.'}),
  memorial:Object.freeze({name:'Вывесить добровольные карточки',label:'Открытая перекличка',log:'На доске появились подписанные добровольные карточки. Закрытые записи Тамара убрала в шкаф.'})
 });
 const known=(obj,key)=>typeof key==='string'&&Object.prototype.hasOwnProperty.call(obj,key);
 const canEnter=s=>['clinic','registry'].includes(s?.rizhOutcome);
 const active=s=>s?.zone===zone&&!s.onMap&&canEnter(s);
 const canDepart=s=>known(outcomes,s?.sukhaOutcome);
 const received=s=>s?.flags?.sukhaIntake===s?.rizhOutcome&&canEnter(s);
 const intake=s=>s?.rizhOutcome==='clinic'?'sukhacourier':'sukhareceiver';
 function floor(x,y){
  const u=layout.ox+(x-y)*layout.dx,v=layout.oy+(x+y)*layout.dy;
  return u>=42&&u<=1558&&v>=502-.095*u&&v<=865;
 }
 const current=s=>canDepart(s)?s.sukhaOutcome:null;
 function effects(s){
  const route=current(s);
  return {sealed:route==='sealed',memorial:route==='memorial',courier:s?.rizhOutcome==='clinic',
   receiver:s?.rizhOutcome==='registry',received:received(s)};
 }
 function visibleLocs(s){return locs.filter(p=>!['sukhacourier','sukhareceiver'].includes(p.a)||p.a===intake(s));}
 function goal(s){
  if(!active(s))return '';
  const route=current(s);
  if(route)return outcomes[route].label+'. Следующая сверка на Тургеневской.';
  if(!received(s))return s.rizhOutcome==='clinic'?'Забери конверт из сумки в левом кармане зала.':'Прослушай запись у приёмника в правом кармане зала.';
  if(!s.flags?.sukhaBrief)return 'Передай подтверждение Тамаре.';
  return 'Реши, что увидят на доске объявлений. Шкаф учёта за столом.';
 }
 function interact(s,id){
  if(!active(s)||s.enemy||!visibleLocs(s).some(p=>p.a===id))return null;
  const f=s.flags??={};let log;
  if(id===intake(s)&&!received(s)){
   f.sukhaIntake=s.rizhOutcome;
   log=s.rizhOutcome==='clinic'?'Конверт доставлен пешком. На обороте приписка: «Передано с Рижской, в медпункте горит свет».':'Архивная линия передала оттиски. На ленте есть встречная отметка Сухаревской; живую перекличку в эфир не передавали.';
  }
  if(id==='sukhacontact'&&received(s)&&!f.sukhaBrief){
   f.sukhaBrief=true;log='Тамара просит решить, вывешивать ли добровольные карточки. Частные адреса и закрытые имена не публикуются ни в одной ветке.';
  }
  return {talk:id,log};
 }
 function resolve(s,key){
  if(!active(s)||s.enemy||canDepart(s)||!received(s)||!s.flags?.sukhaBrief||!known(outcomes,key))return null;
  s.sukhaOutcome=key;
  return {log:outcomes[key].log,xp:65,quest};
 }
 const btn=(name,action,style='')=>({name,action,style});
 const close=()=>btn('Отойти','act:dismiss');
 const next=()=>btn('Открыть маршрут проверок','campaign','primary');
 function screen(s,talk){
  if(!active(s)||!visibleLocs(s).some(p=>p.a===talk))return null;
  const route=current(s),view=(title,text,choices=[])=>({tag,title,text,choices:[...choices,close()]});
  const proof=btn(s.rizhOutcome==='clinic'?'К сумке курьера':'К приёмнику','act:'+intake(s),'primary');
  if(talk===intake(s))return view(s.rizhOutcome==='clinic'?'Сумка курьера':'Принятая запись',
   s.rizhOutcome==='clinic'?'Курьер оставил запечатанный конверт. Внутри бумажные оттиски Б‑13 и М‑81, а на обороте жирный след от воска. Кто-то приписал: «Перевязки успели. Следующая смена в порядке».':'Катушка остановилась после короткого щелчка. Записаны только Б‑13 и М‑81 и ответ местной станции. Ни одной фамилии. В кармане аппарата лежит чек о получении.',
   [btn('Отнести Тамаре','act:sukhacontact','primary')]);
  if(talk==='sukhawall')return view('Доска объявлений',route==='memorial'
   ?'На доске четыре карточки, все подписаны самими людьми. На одной записка: «Нашлись». На другой кто-то просит снять фамилию; Тамара готовит замену без имени.'
   :route==='sealed'?'На доске мелом: «Четыре семьи ищут родных». Имена видит только Тамара. Две записки о поиске ждут личной сверки.'
   :'На доске до сих пор расписание старой смены. Новые листы лежат лицом вниз.',route?[next()]:[]);
  if(talk==='sukhacontact'){
   if(!received(s))return view('Тамара','«Сначала квитанция. '+(s.rizhOutcome==='clinic'?'Курьер ушёл греться, его сумка осталась слева».':'Рижская уже отозвалась, чек у аппарата справа».'),
   [proof]);
   if(route)return view('Тамара',route==='sealed'?'«На Тургеневской знают, как искать человека без фамилии на стене. Спросишь у смотрителя, где принимали закрытые карточки».':'«Одна семья нашла друг друга прямо у доски. На Тургеневской ждут чистые карточки и копию станционной отметки; имён дальше без спроса не передадут».',[next()]);
   return view('Тамара','«Одни подписали карточку сами: им важно, чтобы родные увидели имя. Другим сейчас важнее, чтобы имя не висело на стене. Их записи всё равно остаются под замком. Нужно решить, будем ли открывать общую перекличку сейчас или продолжим принимать всех по одному».',
    [btn('К шкафу учёта','act:sukhavault','primary')]);
  }
  if(route)return view('Шкаф учёта',outcomes[route].log+' Станционная копия уходит на Тургеневскую. Это новая отметка сети, не координаты убежища.',[btn('Посмотреть на доску','act:sukhawall'),next()]);
  if(!received(s)||!s.flags?.sukhaBrief)return view('Шкаф учёта','На дверце две стопки. Прежде чем их трогать, нужно сверить приход и поговорить с хранительницей.',
    [received(s)?btn('К Тамаре','act:sukhacontact','primary'):proof]);
  return view('Шкаф учёта','Безымянная доска лучше защищает даже тех, кто готов назваться, но поиск зависит от одной хранительницы. Добровольная перекличка позволяет родным находить друг друга быстрее, но эти имена станут видны любому проходящему. Частные сведения в любом случае под замком.',
    Object.entries(outcomes).map(([id,o])=>btn(o.name,'sukharesolve:'+id)));
 }
 return Object.freeze({zone,station,quest,tag,layout,points,locs,ids,obstacles,outcomes,floor,canEnter,active,canDepart,effects,visibleLocs,goal,interact,resolve,screen});
});
