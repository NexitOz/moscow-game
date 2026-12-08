(function(root,factory){
 const api=factory(typeof module==='object'&&module.exports ? ()=>require('./sviblovo27.js') : ()=>Sviblovo27);
 if(typeof module==='object'&&module.exports)module.exports=api;
 else root.Babush27=api;
})(typeof globalThis==='object'?globalThis:this,function(sviblovo){
 'use strict';
 const zone='babush',station='6.13',next='6.81',quest='babush_archive',tag='БАБУШКИНСКАЯ / ЗАТОПЛЕННАЯ ПЛАТФОРМА';
 const layout=Object.freeze({cols:15,rows:10,w:1600,h:900,ox:652,oy:342,dx:50,dy:24,mini:[6,286,1590,606]});
 const points=Object.freeze({
  trace:Object.freeze({a:'babushtrace',n:'Провод и свежие следы',x:3,y:7}),
  contact:Object.freeze({a:'babushcontact',n:'Наёмник у настила',x:7,y:6}),
  bypass:Object.freeze({a:'babushbypass',n:'Кабельная галерея',x:7,y:8}),
  archive:Object.freeze({a:'babusharchive',n:'Штамп у диспетчерской',x:12,y:4})
 });
 const locs=Object.freeze(Object.values(points));
 function locate(overrides={}){return Object.entries(points).map(([k,p])=>{const v=overrides[k],pair=Array.isArray(v)?v:[v?.x,v?.y];return pair.every(Number.isInteger)?{...p,x:pair[0],y:pair[1]}:{...p};});}
 const merc=Object.freeze({
  id:'stationmerc',name:'Наёмник',flag:'babushMercDefeated',skin:'stationmerc',human:true,hp:24,xp:28,sight:0,speed:1,
  x:points.contact.x,y:points.contact.y,
  loadout:Object.freeze({weapon:'pistol',clothing:'vest',loaded:3,reserve:2})
 });
 const ids=Object.freeze(['babushtrace','babushcontact','babushbypass','babusharchive','babushforce','babushcross']);
 function flags(s){return s?.flags||{};}
 function canEnter(s){return sviblovo().canLeave(s);}
 function active(s){return s?.zone===zone&&!s.onMap;}
 function clear(f){return f.babushMercDefeated===true||f.babushRoute==='bypass';}
 function canDepart(s){return flags(s).babushSeal===true;}
 function goal(s){
  const f=flags(s);
  if(!f.babushTrace)return 'У кромки воды виден свежий след. Проверь провод, уходящий под платформу.';
  if(!clear(f))return 'Расспроси наёмника о настиле или найди обход через сухую кабельную галерею.';
  if(!f.babushSeal)return 'Доберись до диспетчерской и сверь штамп.';
  return 'След штампа ведёт в дежурный архив Медведкова. Адрес убежища всё ещё неизвестен.';
 }
 function interact(s,id){
  if(!active(s)||s.enemy||!ids.includes(id))return null;
  const f=s.flags??={};let log,quest=false;
  if(id==='babushtrace'&&!f.babushTrace){
   f.babushTrace=true;log='Помеху даёт оборванный провод. На жестяном ярлыке: «Б‑13 / второй оттиск — М‑81». Следы ведут к настилу.';
  }
  if(id==='babushcontact'&&f.babushTrace&&!clear(f)&&!f.babushMeet){
   f.babushMeet=true;log='Наёмник держит единственный сухой настил. Через кабельную галерею можно обойти его, не вступая в бой.';
  }
  if(id==='babushcross'){
   if(!f.babushTrace||clear(f))return null;
   f.babushRoute='bypass';log='Через кабельную галерею найден обход. Наёмник остаётся у своего настила.';
  }
  if(id==='babushforce'){
   if(!f.babushTrace||!f.babushMeet||clear(f))return null;
   return {talk:null,encounter:merc,log:'Ты не отступаешь. Наёмник бросает фонарь на ящик и тянется за оружием.'};
  }
  if(id==='babusharchive'&&f.babushTrace&&clear(f)&&!f.babushSeal){
   f.babushSeal=true;quest=true;log='Снят оттиск Б‑13. Его контрольная копия должна лежать в дежурном архиве Медведкова. Это учетная запись, не координаты убежища.';
  }
  return {talk:id==='babushcross'?'babushbypass':id,log,quest};
 }
 function victory(s,e){
  if(!active(s)||e?.id!==merc.id||e.hp!==0)return null;
  const f=s.flags??={};if(clear(f))return null;
  f.babushMercDefeated=true;f.babushRoute='fight';
  return {merc,xp:merc.xp,log:'Наёмник повержен. Настил свободен. Снаряжение осталось на месте боя.'};
 }
 const btn=(name,action,style='')=>({name,action,style});
 const close=()=>btn('Отойти','act:dismiss');
 function screen(s,talk){
  if(!active(s)||!ids.includes(talk))return null;
  const f=flags(s);
  const echo=s.sviblovoOutcome==='escort'?' На сухой полке оставили коробку с сохранённой пружиной для местного бака.':' У сухой полки мелом отмечено: «Створка в Свиблово держит». ';
  const step=(title,text,choices,face)=>({tag,title,text,choices:[...choices,close()],...(face?{face}:{})});
  if(talk==='babushtrace')return step('На краю воды','Бумажные двери вагонных шкафов размокли. Только свежие следы сапог не заплыли грязью. Оборванный провод касается воды в каждом прибое; помеха повторяет его ритм. На бирке стоит Б‑13 и ссылка на контрольный оттиск М‑81. Это не координаты.',[
   btn('Расспросить наёмника','act:babushcontact'),btn('Осмотреть галерею','act:babushbypass')
  ]);
  if(talk==='babushcontact'){
   if(!f.babushTrace)return step('Фонарь на ящике','Наёмник направляет фонарь тебе под ноги: «Там на проводе бирка. Сперва разберись, за чем пришёл. На настил не ступай».',[btn('Проверить бирку','act:babushtrace','primary')]);
   if(f.babushMercDefeated)return step('Свободный настил','Над настилом пусто. До диспетчерской два сухих пролёта.',[btn('К диспетчерской','act:babusharchive','primary')]);
   if(f.babushRoute==='bypass')return step('У настила','Наёмник заметил тебя на другой стороне. Он молча опускает фонарь. Настил ему больше не нужен, чтобы тебя остановить.',[]);
   return step('Наёмник у настила','«У меня за спиной не склад. Там диспетчерская. Пять минут — и я вынесу вещь, за которой нанялся». Он не выглядит так, будто собирается уступить. «Штамп нужен? По кабельной галерее можно пройти. Только не тронь провод в воде».',[btn('Обойти через галерею','act:babushbypass','primary'),btn('Не отступать — начать бой','act:babushforce')],'art/stationmercface.webp');
  }
  if(talk==='babushbypass'||talk==='babushcross'){
   if(!f.babushTrace)return step('Кабельная галерея','У старого шлюза непонятно, какие провода ещё дают помеху. Сначала осмотри бирку и следы на платформе.',[]);
   if(clear(f))return step('Сухая сторона','По левой стене кабели уходят к диспетчерской. Из воды на этой стороне не тянется ни одного оборванного провода.'+echo,[btn('К диспетчерской','act:babusharchive','primary')]);
   return step('Обход по стене','Над водой держится сухая техполка. По ней можно пройти к диспетчерской без боя. Снаряжение наёмника останется у него.',[btn('Пройти по техполке','act:babushcross','primary')]);
  }
  if(!f.babushSeal)return step('Диспетчерская за водой','К красному штампу над затопленным столом пока не подойти. Можно пересечь настил после боя или обойти его по сухой галерее.',[btn('Отметить обход','act:babushbypass')]);
  return step('Контрольный оттиск','Станционный оттиск Б‑13 совпадает с жестяной биркой. В журнале дежурств есть строка: «Контрольная копия — М‑81, Медведково. Сверить на месте». Адреса бункера здесь нет.',[btn('Открыть маршрут проверок','campaign','primary')]);
 }
 return Object.freeze({zone,station,next,quest,tag,layout,points,locs,locate,ids,merc,canEnter,active,canDepart,goal,interact,screen,victory});
});
