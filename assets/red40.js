'use strict';
// Fictional chapter set on the red line. No destination here is the final bunker.
const Red40=(()=>{
 const title='Чужой позывной',quest='red_corridor',boss='red_tower';
 const defs={
  redgate:['Красные Ворота','СОКОЛЬНИЧЕСКАЯ · РАДИОПОСТ','Из красного мрамора ещё можно оттереть копоть. У старых часов снова играет одно и то же объявление. У людей, которые ему поверили, по-прежнему мокрые рюкзаки.'],
  redrelay:['Подстанция Р‑17','КРАСНЫЕ ВОРОТА · СЛУЖЕБНЫЙ ЯРУС','Телетайп печатает номера, которых больше нет на дверях. За кабельной тележкой что-то тяжёлое переставляет ноги.'],
  redvillage:['Красносельская','СОКОЛЬНИЧЕСКАЯ · ПРИЁМНЫЙ ЗАЛ','Между восьмигранными колоннами висят сумки с письмами. Эта станция не обещает бункер: здесь находят человека, которому можно передать весточку.']
 };
 const ids=Object.keys(defs),active=z=>Object.hasOwn(defs,z);
 const info=Object.fromEntries(ids.map(z=>{const [name,tag,blurb]=defs[z];return [z,{name,tag,blurb,actions:[]}];}));
 const layout=Object.freeze({w:1740,h:1000,cols:27,rows:24,ox:840,oy:194,dx:47,dy:23,mini:[0,468,1740,510]});
 const bounds=()=>({minX:-8,maxX:33,minY:-9,maxY:34});
 const point=(x,y)=>[layout.ox+(x-y)*layout.dx,layout.oy+(x+y)*layout.dy];
 function floor(z,x,y){
  const [u,v]=point(x,y);
  return u>=62&&u<=1668&&v<951&&v>=(z==='redrelay'?510:z==='redgate'?515:492);
 }
 const gate=(z,x,y,n)=>({a:'go:'+z,x,y,n,kind:'local',cells:[[x-1,y],[x,y-1],[x-1,y-1]]});
 const gates={
  redgate:[...Surface30.ascent('redgate'),gate('market34',4,19,'К Чистым прудам'),gate('redrelay',20,8,'На подстанцию Р‑17')],
  redrelay:[gate('redgate',5,18,'В зал Красных Ворот')],
  redvillage:Surface30.ascent('redvillage')
 };
 const marketGate=gate('redgate',9,22,'К Красным Воротам');
 const spawn={'redgate:market34':[6,18],'market34:redgate':[10,20],'redrelay:redgate':[7,18],'redgate:redrelay':[18,9]};
 const m=s=>s.red40??={};
 function migrate(s){if(!s.red40||typeof s.red40!=='object'||Array.isArray(s.red40))s.red40={};if(!['public','quiet'].includes(s.red40.outcome))delete s.red40.outcome;}
 const starts=s=>['public','market'].includes(s?.hub34?.outcome);
 function allowed(s,z){if(z==='redgate')return starts(s);if(z==='redrelay')return starts(s)&&!!m(s).brief;if(z==='redvillage')return !!m(s).outcome;return false;}
 const item=(a,n,x,y,opt={})=>({a,n,x,y,...opt});
 const locs={
  redgate:[item('red-renat','Ренат · связист',13,13,{sprite:'redrenat',height:111}),item('red-tape','Кассета у часов',11,10,{prop:'radiobox'}),
   item('red-dry','Путник с фонарём',9,15,{sprite:'bodycoat',height:92,tint:'#af906b'}),
   item('red-roster','Дежурный у коек',16,14,{sprite:'medrival31',pace:true,height:95})],
  redrelay:[item('red-switch','Щит резерва',10,15,{prop:'dispatch'}),item('red-console','Архивный пульт',13,11,{prop:'radiobox',height:47})],
  redvillage:[item('red-sima','Сима · диспетчер',14,12,{sprite:'redsima',height:106}),item('red-parcel','Свёрток с красной нитью',21,10,{prop:'suitcase'}),
   item('red-keeper','Курьер у колонны',9,13,{sprite:'denis',height:98,pace:true}),
   item('red-wait','Промокший путник',15,15,{sprite:'medguide31',height:94,pace:true}),item('red-repair','Дежурный с термосом',16,9,{sprite:'timur',height:96}),
   item('red-bench','Пустой ящик почтальона',5,17,{prop:'crates'})]
 };
 const all=Object.values(locs).flat(),knows=id=>all.some(p=>p.a===id);
 const points=s=>(locs[s.zone]||[]).filter(p=>{
  const r=m(s);
  return p.a==='red-wait'?r.outcome==='public':p.a==='red-repair'?r.outcome==='quiet':p.a==='red-parcel'?!!r.arrived&&!r.parcel:p.a==='red-bench'?r.outcome==='quiet'&&r.arrived&&!r.bench:true;
 });
 const at=(s,id)=>points(s).find(p=>p.a===id);
 const blocked=(s,x,y)=>points(s).some(p=>p.sprite&&p.x===x&&p.y===y);
 const obstacles=Object.freeze({redgate:[],redrelay:[{x:13,y:14,kind:'cover'},{x:14,y:14,kind:'solid'},{x:18,y:11,kind:'cover'},{x:16,y:7,kind:'cover'}],redvillage:[]});
 const tower=Object.freeze({id:'redtower40',name:'Шлагбаум Р‑17',x:16,y:10,hp:44,skin:'redtower'});
 function nearby(s,id){const p=at(s,id);return !!p&&!s.onMap&&!s.enemy&&s.hp>0&&Math.abs(s.x-p.x)+Math.abs(s.y-p.y)<=(p.sprite?1:0);}
 function interact(s,id){
  if(!nearby(s,id))return null;
  const r=m(s);let log='';
  if(id==='red-tape'&&!r.tape){
   r.tape=true;log='В эфире называют одно и то же время и обещают «места в резерве». На ленте слышен щелчок склейки.';
  }else if(id==='red-renat'&&!r.brief&&r.tape){
   r.brief=true;log='Ренат дал проход на Р‑17. Оригинал журнала надо проверять на месте.';
  }else if(id==='red-console'&&r.defeated&&!r.record){
   r.record=true;log='Расшифровка Р‑17: «Места» оказались приёмочными ячейками. Жилого убежища в этом журнале нет.';
  }else if(id==='red-sima'&&!r.arrived){
   r.arrived=true;log=r.outcome==='public'?'Сима отметила людей, вернувшихся с ложного маршрута. Они остались на ночлег.':'Сима приняла копию без общего объявления. Она разместила группу за колоннами, без списка имён.';
   s.inventory.water=(s.inventory.water||0)+1;
  }else if(id==='red-parcel'&&!r.parcel){
   r.parcel='held';log='В свёртке письмо, не припасы. На нитке бирка «Сокол». Сима узнает почерк.';return {talk:'red-sima',log,close:true};
  }else if(id==='red-bench'&&!r.bench){
   r.bench=true;s.inventory.rag=(s.inventory.rag||0)+1;s.parts=(s.parts||0)+2;
   log='У Симы в ящике нашлись чистая перевязь и две детали. Больше ничего нет.';return {log,close:true};
  }
  return {talk:id,log};
 }
 function resolve(s,id,key){
  if(!nearby(s,id))return null;
  const r=m(s);
  if(id==='red-switch'&&key==='isolate'&&!r.primed&&!r.defeated&&!r.isolated){
   r.isolated=true;return {log:'Резерв отключён. Свет в дальних шкафах погас. У Шлагбаума меньше брони, и он не достанет так далеко.'};
  }
  if(id==='red-console'&&key==='start'&&!r.defeated){
   r.primed=true;return {log:'Шлагбаум проснулся. Когда он помечает пол, отойди с подсвеченных плит.',enemy:{...tower,hp:r.isolated?34:44,isolated:!!r.isolated}};
  }
  if(id==='red-renat'&&r.record&&!r.outcome&&['public','quiet'].includes(key)){
   r.outcome=key;return {quest,xp:100,log:key==='public'?'Ренат дал поправку в эфир. Ни одной фамилии не прозвучало. Пункт сбора для тех, кого сбили с пути: Красносельская.':'Ложная запись снята с повтора. Ренат отправил предупреждение через обходчиков. Отнеси запечатанную копию на Красносельскую.'};
  }
  if(id==='red-sima'&&key==='letter'&&r.parcel==='held'){
   r.parcel='sent';s.inventory.medkit=(s.inventory.medkit||0)+1;
   return {xp:34,log:'Сима берёт письмо и отдаёт аптечку. Сокол — позывной человека, который встречает курьеров у Сокольников.'};
  }
  return null;
 }
 function victory(s,e){
  if(s.zone!=='redrelay'||e.id!==tower.id||e.hp!==0||m(s).defeated)return null;
  m(s).defeated=true;s.parts=(s.parts||0)+2;
  return {boss,xp:84,log:'Шлагбаум Р‑17 остановился. Сняты две исправные детали. Забери оригинал журнала у пульта.'};
 }
 function objective(s){
  const r=m(s);
  if(s.zone==='redgate')return r.outcome?'Доберись до Красносельской по поверхности.':r.record?'Реши с Ренатом, кто услышит правду.':r.brief?'Спустись на подстанцию Р‑17 за журналом.':r.tape?'Поговори с Ренатом о записи.':'Прослушай кассету под станционными часами.';
  if(s.zone==='redrelay')return r.record?'Вернись к Ренату с оригиналом.':r.defeated?'Забери оригинал журнала из пульта.':'Доберись до архивного пульта. Щит резерва может облегчить бой.';
  return !r.arrived?'Сверь журнал с Симой в приёмном зале.':r.parcel==='held'?'Передай письмо Симе.':r.parcel==='sent'?'Письмо принято. Дальше след ведёт к Сокольникам.':'Сима ждёт пропавший свёрток. Можно поискать его у дальней стены.';
 }
 const B=(name,action,style='')=>({name,action,style});
 function panel(s,id){
  const r=m(s),p=at(s,id);if(!p)return null;
  const v=(text,opts=[],voice=null)=>({tag:info[s.zone].tag,title:p.n,text,opts:[...opts,B('Отойти','act:dismiss')],voice,actor:p.sprite});
  if(id==='red-tape')return v('«Приём открыт. Резерв свободен. Время: шесть пятнадцать». В конце каждого повтора слышна одна и та же склейка.',[B('К Ренату','act:red-renat','primary')],'red40_tape');
  if(id==='red-renat'){
   if(r.outcome)return v('',[B('Открыть карту Москвы','cityopen','primary')],r.outcome==='public'?'red40_public':'red40_quiet');
   if(r.record)return v('',[B('Предупредить всех по рации','red40:public','primary'),B('Передать предупреждение дозорам','red40:quiet')],'red40_choice');
   if(r.brief)return v('',[B('Спуститься на Р‑17','go:redrelay','primary')],'red40_brief');
   return v('',[B('Сначала послушать кассету','act:red-tape','primary')],'red40_wait');
  }
  if(id==='red-switch')return v(r.isolated?'Резерв отключён. Нужен ещё оригинал архива.':r.primed||r.defeated?'Щит не принимает команды после запуска пульта.':'Выключатель старого резервного контура. Если снять питание до первого запуска, у Шлагбаума ослабнет защита.',r.isolated||r.primed||r.defeated?[]:[B('Отключить резерв','red40:isolate','primary')]);
  if(id==='red-console'){
   if(r.record)return v('Ячейки, не койки. Утром система перенаправляла людей к пустому складу. Ренат ждёт снаружи.',[B('В зал Красных Ворот','go:redgate','primary')]);
   return v(r.isolated?'Основной контур жив, резерв отключён.':'Пульт под охраной. Сеанс сверки разбудит служебного робота.',[B('Начать сверку','red40:start','danger')]);
  }
  if(id==='red-sima'){
   if(r.parcel==='held')return v('',[B('Передать письмо','red40:letter','primary')],'red40_letter');
   if(r.parcel==='sent')return v('На обороте квитанции Сима оставила следующее имя: Сокол. Ищи его у Сокольников, когда будет открыт следующий участок.',[B('Маршрут к бункеру','campaign')]);
   return v('',[B('Искать свёрток','act:red-parcel','primary'),...(r.outcome==='quiet'?[B('Проверить ящик почтальона','act:red-bench')]:[])],r.outcome==='public'?'red40_sima_public':'red40_sima_quiet');
  }
  const bark={'red-dry':'red40_dry','red-roster':'red40_roster','red-keeper':'red40_keeper','red-wait':'red40_travel','red-repair':'red40_repair'}[id];
  return v(bark?'':'Здесь ещё пахнет мокрым картоном.',[],bark);
 }
 function sign(s){return {redgate:['КРАСНЫЕ ВОРОТА',845,416],redrelay:['Р‑17  /  АРХИВ',967,365],redvillage:['КРАСНОСЕЛЬСКАЯ',1039,397]}[s.zone];}
 return {title,quest,boss,ids,active,info,layout,bounds,floor,point,spawn,gates,marketGate,m,migrate,allowed,points,at,knows,blocked,obstacles,interact,resolve,victory,objective,panel,sign,tower};
})();
