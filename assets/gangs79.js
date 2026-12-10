'use strict';
// Two optional fictional faction yards. Prices, distances and combat values are game data.
const Gangs79=(()=>{
 const ids=Object.freeze(['weigh79','cable79','repair80','drydock80']);
 const gate=(a,x,y,n,cells=[])=>({a,x,y,n,kind:'local',light46:true,cells});
 const entry={
  repair80:gate('go:repair80',1,5,'К рембоксу',[[1,4],[1,6]]),
  yard:gate('go:weigh79',7,3,'К весовой № 4',[[7,2],[7,4]]),
  'east43-yard':gate('go:cable79',26,16,'К кабельному двору',[[27,16],[26,17],[27,15]])
 };
 const gates={
  repair80:[gate('go:yard',9,23,'Назад в Грузовой двор',[[8,23],[9,24],[8,24]]),{...gate('citymap',13,26,'На карту Москвы',[[12,26],[13,27],[14,26]]),kind:'world'}],
  drydock80:[{...gate('citymap',9,23,'На карту Москвы',[[8,23],[9,24],[8,24]]),kind:'world'}],
  weigh79:[gate('go:yard',9,23,'Назад в Грузовой двор',[[8,23],[9,24],[8,24]])],
  cable79:[gate('go:east43-yard',9,23,'Назад к Преображенской',[[8,23],[9,24],[8,24]])]
 };
 const spawn={'repair80:yard':[10,22],'yard:repair80':[2,5],'repair80:citymap':[10,22],'drydock80:citymap':[10,22],'weigh79:yard':[10,22],'yard:weigh79':[6,3],
              'cable79:east43-yard':[10,22],'east43-yard:cable79':[25,17]};
 const defs={
  repair80:{
   name:'Рембокс «Последняя смена»',tag:'ТРИ ВОКЗАЛА · ПОЛЕВОЙ РЕМБОКС',blurb:'В свету депо ещё видно старую колею. За машиной присматривает механик Зоя.',
   leader:'Механик Зоя',quote:80,text:'«Машина моя, а инструменты так и остались за дальним верстаком. Принеси жёлтый ящик, и ключи твои. Или рассчитаемся рублями».',
   site:[13,21],paper:[23,18],supplies:[26,17],roster:[[[13,21],'Механик Зоя','marta',15,'pistol','coat']]
  },
  drydock80:{
   name:'Автобокс «Сухой док»',tag:'ТУШИНСКАЯ · РЖАВЫЕ',blurb:'Под мокрым бетоном прячется тяжёлый внедорожник. Пять человек делят ключи и запас топлива.',
   faction:'Ржавые',leader:'Ржавчина',quote:180,discount:0,xp:68,
   text:'«Кузов забирай только после расчёта. Ключи и рабочий блок в шкафу. Не платишь — уходи или готовься драться».',
   paid:'Ржавые открыли шкаф. Плата за машину внесена один раз.',
   won:'Ржавые больше не держат автобокс. Ключи и рабочий блок остались в шкафу.',
   note:'На карточке высохшая полоса от воды. Рабочий блок успели снять перед затоплением.',
   hint:'Обговори цену с Ржавчиной. К выходу можно отступить.',
   cache:'Шкаф с ключами и блоком',stock:{},clue:'Рабочий блок на месте. Ключи подходят к тяжёлой машине.',
   site:[13,21],paper:[12,23],supplies:[24,18],
   roster:[
    [[13,21],'Ржавчина','redsima',30,'carbine','vest'],
    [[16,19],'Сток','bodycoat',22,'pistol','raiderjacket'],
    [[16,23],'Жесть','medrival31',23,'pistol','coat'],
    [[21,21],'Сторож ворот','roadraider',20,'pistol','raiderjacket'],
    [[22,18],'Дозорный Ржавых','stationmerc',24,'carbine','vest']
   ]
  },
  weigh79:{
   name:'Весовая № 4',tag:'ГРУЗОВОЙ ДВОР · ШЛАГБАУМ',blurb:'За старой весовой четыре человека держат железнодорожную кассу. Они знают, кому увезли ремонтные детали.',
   faction:'Шлагбаум', leader:'Жестянщик', quote:18, discount:6, xp:24,
   text:'«Деньги на стол. Вагон с инструментами не наш, но без нас ты его не откроешь».',
   paid:'Жестянщик взял плату один раз и отдал ключ от почтового ящика. Дозор больше не мешает.',
   won:'Шлагбаум больше не держит весовую. Почтовый ящик теперь можно открыть.',
   note:'По накладной вагон уже оплачен. Если покажешь запись Жестянщику, он скинет цену.',
   hint:'Осмотри накладную или сразу подойди к Жестянщику. Назад можно уйти бесплатно.',
   cache:'Почтовый ящик под навесом',stock:{bread:1,water:1,rag:1},clue:'На обороте квитанции стоит печать «Медного круга». Детали ушли на кабельный двор у Преображенской.',
   site:[13,21], paper:[12,23], supplies:[22,18],
   roster:[
    [[13,21],'Жестянщик','levidle',18,'pistol','raiderjacket'],
    [[16,19],'Резчик','bodycoat',13,'pistol','coat'],
    [[16,22],'Гвоздь','medrival31',13,'pistol','coat'],
    [[19,18],'Дежурный весовой','roadraider',15,'pistol','raiderjacket']
   ]
  },
  cable79:{
   name:'Кабельный двор',tag:'ПРЕОБРАЖЕНСКАЯ · МЕДНЫЙ КРУГ',blurb:'Под ржавыми барабанами лежит снятый с районной линии кабель. Шесть человек охраняют двор и счётную книгу.',
   faction:'Медный круг',leader:'Счётчик',quote:52,discount:14,xp:58,
   text:'«За пропуск платят все. У тебя есть бумага о поставке? Тогда раскрой её, пока я не закрыл книгу».',
   paid:'Счётчик отметил пропуск и открыл склад. Повторно за этот вход платить не надо.',
   won:'Медный круг потерял двор. На складе остались груз и книга поставок.',
   note:'В копии ведомости фамилии сборщиков совпадают с печатью на весовой. Пригодится, чтобы сбить цену.',
   hint:'Со Счётчиком можно торговаться. В драку вступит весь отряд, но отступление не перекрыто.',
   cache:'Открытый склад кабеля',stock:{cartridges:5,water:1,medkit:1},clue:'Книга поставок подтверждает: с района брали дважды. Копии можно сохранить в журнале; главный маршрут от этого не закрывается.',
   site:[13,21],paper:[15,24],supplies:[24,18],
   roster:[
    [[13,21],'Счётчик','stationmerc',24,'carbine','vest'],
    [[16,19],'Медь','medrival31',19,'pistol','raiderjacket'],
    [[16,22],'Моток','bodycoat',19,'pistol','coat'],
    [[19,18],'Сторож катушек','roadraider',21,'pistol','raiderjacket'],
    [[19,23],'Боец Медного круга','stationmerc',22,'carbine','vest'],
    [[22,17],'Клёпка','levidle',18,'pistol','coat']
   ]
  }
 };
 const info=Object.fromEntries(ids.map(z=>{const {name,tag,blurb}=defs[z];return [z,{name,tag,blurb,actions:[]}];}));
 const active=z=>Object.hasOwn(defs,z);
 const cells={
  repair80:[[15,19,'cover'],[20,19,'solid'],[24,21,'cover'],[24,16,'cover']],
  drydock80:[[14,18,'cover'],[17,24,'cover'],[20,19,'solid'],[23,17,'cover'],[23,24,'cover'],[17,26,'cover']],
  weigh79:[[14,18,'cover'],[17,20,'cover'],[20,21,'solid'],[22,16,'cover'],[24,19,'cover'],[12,26,'cover']],
  cable79:[[14,18,'cover'],[17,20,'cover'],[20,21,'solid'],[23,19,'solid'],[24,15,'cover'],[23,24,'cover'],[17,26,'cover']]
 };
 const obstacles=Object.fromEntries(ids.map(z=>[z,cells[z].map(([x,y,kind])=>({x,y,kind}))]));
 const state=s=>s.sokol41?.events?.[s.zone];
 const settled=e=>e?.phase==='paid'||e?.phase==='won';
 const near=(a,b)=>Math.abs(a.x-b.x)+Math.abs(a.y-b.y);
 const item=(id,n,xy,sprite=null,prop=null)=>({a:'sok-'+id,n,x:xy[0],y:xy[1],sprite,prop});
 function arrive(s,v){
  if(Vehicles80.areas[s.zone])Vehicles80.discover(s,s.zone);
  if(v.events[s.zone]?.kind==='hold79')return v.events[s.zone];
  const d=defs[s.zone],ticket=++v.seq,variant=Economy43.draw(s.economy43?.seed||0,'hold79:'+s.zone,[0,2]);
  return v.events[s.zone]={kind:'hold79',ticket,site:d.site.slice(),phase:'open',variant,count:d.roster.length};
 }
 function quote(s,e){
  const d=defs[s.zone];
  if(!d||!e)return 0;
  const proof=e.paper||s.zone==='cable79'&&s.sokol41?.events?.weigh79?.claimed;
  if(s.zone==='drydock80')return d.quote;
  return d.quote+e.variant*(s.zone==='weigh79'?2:3)-(proof?d.discount:0);
 }
 function points(s,e=state(s)){
  const d=defs[s.zone];if(!d||!e)return [];
  const v=Vehicles80.state(s), seq=[];
  const id=Vehicles80.ownerAt(s,s.zone);
  if(id)seq.push(item('car80-'+id,'Багажник · '+Vehicles80.defs[id].name,Vehicles80.defs[id].door));
  if(s.zone==='repair80'){
   seq.push(item('mechanic80',d.leader,d.site,'marta'));
   if(!v.cars.kedr&&!v.job.tools)seq.push(item('tools80','Жёлтый ящик Зои',d.paper,null,'suitcase'));
   seq.push(item('ledger80','Заказ-наряд на Тушинскую',d.supplies,null,'radiobox'));
   return seq;
  }
  const standing=d.roster.map((row,i)=>({row,i})).filter(({i})=>!e.foes||e.foes[i]?.hp>0);
  const residents=e.phase==='open'||e.phase==='paid'?standing.map(({row:[xy,n,k],i},slot)=>item(slot?'hold79-guard-'+i:'hold79-leader',n,xy,k)):[];
  return [...seq,...residents,item('hold79-paper','Накладная',d.paper,null,'radiobox'),
   ...(settled(e)?[item('hold79-cache',d.cache,d.supplies,null,'crates')]:[])];
 }
 function at(s,id){return points(s).find(t=>t.a===id)||null;}
 function makeFoes(s,e){
  if(e.foes)return e.foes.map((f,i)=>{if(f.hp>0){[f.x,f.y]=defs[s.zone].roster[i][0];f.round=1;f.conditions={};delete f.move41;delete f.action41;}return f;});
  return defs[s.zone].roster.map(([[x,y],name,skin,hp],i)=>{
   const f={x,y,id:'sokgang41',hold79:s.zone,ticket41:e.ticket,slot41:i,name,skin,hp,max:hp,round:1,conditions:{}};
   return Loot27.seed(s,f);
  });
 }
 function kit(e){
  const d=defs[e?.hold79],a=d?.roster[e.slot41];
  if(!a)return null;
  const [,,,,weapon,clothing]=a;
  return {weapon,clothing,loaded:weapon==='carbine'?3:2,reserve:weapon==='carbine'?4:2,armor:clothing==='vest'?3:clothing==='raiderjacket'?2:1};
 }
 function pockets(s,e,f){
  const n=Economy43.draw(s.economy43?.seed||0,s.zone+':'+e.variant+':'+f.slot41,[0,9]);
  return n<3?{water:1}:n<5?{bread:1}:n===5?{medkit:1}:{};
 }
 function resolve(s,e,id,key){
  const d=defs[s.zone],p=at(s,id);
  if(!d||!e||!p||s.enemy||s.onMap||!s.hp||near(s,p)>(p.sprite?1:0))return null;
  const v=Vehicles80.state(s);
  if(s.zone==='repair80'){
   if(id==='sok-tools80'&&key==='take-tools80'&&!v.job.tools&&!v.cars.kedr){
    v.job.tools=true;return {log:'Ящик найден. Отнеси инструменты Зое.',closed:true};
   }
   if(id==='sok-ledger80'&&key==='read-dock80'&&!v.known.drydock80){
    Vehicles80.discover(s,'drydock80');v.job.dockLead=true;
    return {log:'В заказ-наряде отмечен «Сухой док» у Тушинской. Метка появилась на карте Москвы.',closed:true};
   }
   if(id==='sok-mechanic80'&&!v.cars.kedr&&(key==='trade-kedr80'&&v.job.tools||key==='buy-kedr80'&&Economy43.debit(s,d.quote))){
    Vehicles80.claim(s,'kedr');v.job.repairDone=key==='trade-kedr80'?'tools':'bought';
    return {log:'Зоя отдала ключи и заправила «Кедр». У машины можно открыть багажник или выехать в город.',xp:24,closed:true};
   }
   return null;
  }
  if(id==='sok-hold79-paper'&&key==='read79'&&!e.paper){e.paper=true;return {log:d.note,closed:true};}
  if(id==='sok-hold79-cache'&&key==='take79'&&settled(e)&&!e.claimed){
   e.claimed=true;
   if(s.zone==='drydock80'){
    Vehicles80.claim(s,'bugay');v.job.dockDone=e.phase;
    return {log:'«Бугай» на ходу. Ключи и топливо у тебя. Подойди к машине.',xp:20,closed:true};
   }
   return {log:d.clue,goods:d.stock,xp:d.xp,closed:true};
  }
  if(id!=='sok-hold79-leader'||e.phase!=='open')return null;
  if(key==='pay79'){
   const n=quote(s,e);if(!Economy43.debit(s,n))return null;
   e.phase='paid';e.paid=n;return {log:d.paid,closed:true};
  }
  if(key==='fight79'){
   e.foes=makeFoes(s,e);e.phase='fight';
   const live=e.foes.filter(f=>f.hp>0);
   return {foe:live[0],log:'Начался пошаговый бой. Противников: '+live.length+'.'};
  }
  return null;
 }
 function panel(s,e,id){
  const d=defs[s.zone],p=at(s,id);if(!d||!p)return null;
  const b=(name,key,style='',disabled=false)=>({name,action:'sok41:'+key,style,disabled});
  const view=(text,opts=[])=>({title:p.n,text,sprite:p.sprite,opts:[...opts,{name:'Отойти',action:'act:dismiss'}]});
  const v=Vehicles80.state(s);
  if(s.zone==='repair80'){
   if(id==='sok-mechanic80'){
    if(v.cars.kedr)return view('«Экономь топливо. Залить ещё можно на парковке у рембокса».');
    return view(d.text,[...(v.job.tools?[b('Вернуть инструменты','trade-kedr80','primary')]:[]),
     b('Выкупить · '+Economy43.money(d.quote),'buy-kedr80','',Economy43.wallet(s)<d.quote)]);
   }
   if(id==='sok-tools80')return view('На крышке выцарапано имя Зои.',[b('Забрать жёлтый ящик','take-tools80','primary')]);
   if(id==='sok-ledger80')return view('Под калькой осталась схема выезда к Тушинской.',v.known.drydock80?[]:[b('Отметить «Сухой док»','read-dock80','primary')]);
  }
  if(id==='sok-hold79-paper')return view(d.note,e.paper?[]:[b('Записать в журнал','read79','primary')]);
  if(id==='sok-hold79-cache')return view(d.clue,e.claimed?[]:[b(s.zone==='drydock80'?'Взять ключи и установить блок':'Осмотреть и забрать припасы','take79','primary')]);
  if(id!=='sok-hold79-leader')return view(e.phase==='paid'?'«Пропуск есть. Второй раз не берём».':'«О цене говори со старшим. Я здесь не кассир».');
  if(e.phase==='paid')return view(d.paid);
  const n=quote(s,e),wallet=Economy43.wallet(s);
  return {...view(d.text,[b('Заплатить · '+Economy43.money(n),'pay79','primary',wallet<n),b('Отказаться и начать бой','fight79','danger')]),hold79:{count:e.foes?.filter(f=>f.hp>0).length??d.roster.length,wallet,short:Math.max(0,n-wallet)}};
 }
 function defeat(s,e){
  e.phase='won';
  return {xp:defs[s.zone].xp,log:defs[s.zone].won};
 }
 function canRetreat(s,e){return near(s,gates[s.zone][0])<=3&&Sokol41.living(s).every(f=>near(s,f)>2);}
 function retreat(s,e){e.phase='open';}
 function goal(s){
  const d=defs[s.zone],e=state(s);
  if(s.zone==='repair80')return Vehicles80.state(s).cars.kedr?'Машина твоя. Проверь багажник или заказ-наряд на Тушинскую.':'Поговори с Зоей или осмотри дальний верстак.';
  if(s.zone==='drydock80')return e?.claimed?'«Бугай» готов к выезду.':settled(e)?'Забери ключи и блок из шкафа.':d.hint;
  return e?.claimed?'Дела у банды закончены. Возвращайся через зелёный выход.':settled(e)?'Забери припасы и документ в глубине двора.':d.hint;
 }
 const lights={repair80:[[790,740,260,'#e1ac6d28']],drydock80:[[910,765,230,'#6ca8b52f']],weigh79:[[820,740,240,'#e1ac6d28'],[1450,870,180,'#f8bc7825']],cable79:[[700,740,210,'#6ca8b52f'],[1710,884,175,'#c4673a2a']]};
 return Object.freeze({ids,active,info,entry,gates,spawn,obstacles,arrive,quote,points,kit,pockets,resolve,panel,defeat,canRetreat,retreat,goal,lights});
})();
