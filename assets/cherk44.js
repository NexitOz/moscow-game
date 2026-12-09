'use strict';
// Fictional 2041 communications story. Jobs, clocks and repairs are game abstractions.
const Cherk44=(()=>{
 const title='Пока горит окно', street='cherk44-street', hall='cherk44-platform', relay='cherk44-relay', station='1.155', quest='east_buffer';
 const info={
  [street]:{name:'Черкизовская · стадион',tag:'БОЛЬШАЯ ЧЕРКИЗОВСКАЯ · ПОД СТАРЫМИ ПРОЖЕКТОРАМИ',blurb:'Бетонные трибуны темнеют над площадью. Дежурные оставили одно окно с красной занавеской для тех, кому нужен медпункт.'},
  [hall]:{name:'Черкизовская',tag:'СОКОЛЬНИЧЕСКАЯ · ПЛАТФОРМА ПОД ВИТРАЖОМ',blurb:'На тёмном металле проступает отражение аварийных ламп. Диспетчер читает позывные, а в медпункте отвечают настоящими именами.'},
  [relay]:{name:'Боковой эфир Ч‑155',tag:'ЧЕРКИЗОВСКАЯ · КОМНАТА СВЯЗИ',blurb:'Из динамика повторяется один и тот же голос. На бирках рядом с архивом чья-то рука зачеркнула слово «выбыли».'},
 };
 const ids=Object.keys(info),active=z=>Object.hasOwn(info,z);
 const layout=Object.freeze({w:2460,h:1384,cols:42,rows:42,ox:1225,oy:267,dx:50,dy:24,mini:[10,620,2440,712]});
 const bounds=()=>({minX:-8,maxX:55,minY:-8,maxY:55});
 const point=(x,y)=>[layout.ox+(x-y)*layout.dx,layout.oy+(x+y)*layout.dy];
 function floor(z,x,y){const [u,v]=point(x,y);return u>=64&&u<=2398&&v>=(z===hall?702:655)&&v<=1333;}
 const G=(a,x,y,n,kind='local')=>({a,x,y,n,kind,cells:[[x-1,y],[x,y+1],[x-1,y+1],[x+1,y]]});
 const gates={
  [street]:[G('go:'+hall,6,17,'М • Спуститься'),G('citymap',9,28,'На карту Москвы','world'),G('go:east43-yard',7,22,'На Преображенский Вал')],
  [hall]:[G('go:'+street,9,23,'Наверх к стадиону'),G('go:'+relay,29,12,'В комнату связи')],
  [relay]:[G('go:'+hall,8,22,'На платформу')],
 };
 const eastGate=G('go:'+street,32,12,'К Черкизовской');
 const spawn={
  [street+':citymap']:[12,24],[street+':east43-yard']:[9,22],['east43-yard:'+street]:[29,11],
  [hall+':'+street]:[11,22],[street+':'+hall]:[8,17],
  [relay+':'+hall]:[10,21],[hall+':'+relay]:[26,12],
 };
 const obs=a=>a.map(([x,y,kind])=>({x,y,kind:kind||'cover'}));
 const obstacles={
  [street]:obs([[12,21],[18,18,'solid'],[20,16],[22,20],[24,18,'solid'],[19,13],[25,12]]),
  [hall]:obs([[13,17,'solid'],[18,14,'solid'],[23,12],[26,17],[16,23],[16,22],[25,15],[17,16,'solid']]),
  [relay]:obs([[13,16],[14,16],[15,16,'solid'],[18,19],[20,15],[21,15,'solid'],[25,14],[26,12]])
 };
 const N=(id,n,x,y,sprite,line,plus={})=>({a:'ch44-'+id,n,x,y,sprite,line,...plus}), P=(id,n,x,y,prop)=>({a:'ch44-'+id,n,x,y,prop});
 const locs={
  [street]:[
   N('patient','Олег · мастер эфира',22,18,'timur',null,{main:true}),
   N('carrier','Регина · дежурная у арены',10,20,'nadya','На старом табло пропал счёт. Теперь туда мелом пишут, кто вернулся.'),
   N('gala','Галя · у входа к ночлегу',18,24,'vera','Кассету сохранили, но разговор так и не состоялся. Жду здесь: родным проще найти меня у стадиона.'),
   N('cook','Сандро · полевой котёл',16,19,'bodycoat','За пустую кружку денег не беру. Если чай нужен, сядь и скажи.',{pace:true}),
   N('sign','Зина · смотрит за списком',20,13,'marta','Одни снимают нелепые прозвища, другие оставляют имена. Имён больше.'),
   N('rope','Лёва · чинит носилки',26,15,'levidle','Нас здесь зовут санитарами, пока хватает носилок и не кончились люди.',{pace:true}),
   N('late','Уставший дозорный',29,13,'medrival31','Если горит три лампы, ребята уже вышли с обхода.',{night:true}),
   N('spectator','Бывший стюард трибуны',13,26,'bodymiddle','Когда я на этом месте работал, билет был бумажный, а очередь была такая же.',{pace:true}),
   P('note','Список у проходной',19,21,'dispatch'),
   P('sketch','Полевой блокнот на подоконнике',24,14,'radiobox')
  ],
  [hall]:[
   N('rus','Руслан · дежурный связи',18,21,'redrenat',null,{main:true}),
   N('doc','Лена · медпункт',13,21,'redsima',null,{main:true}),
   N('selim','Селим · проводник и обмен',20,17,'denis',null,{main:true,pace:true}),
   N('ref','Галя · у изолированной двери',24,16,'vera','Имя у брата в книге есть. Я не уйду, пока не услышу его в эфире.'),
   N('oleghall','Олег · под витражом',25,20,'timur',null,{main:true}),
   N('aid','Дежурная смены',9,25,'asya32','На эту койку был список. Потом мы поняли, что список не знает, кому хуже.',{pace:true}),
   N('boy','Антон · разводит людей по залам',28,14,'bodymiddle','Койки справа, эфир в конце. Если кто замёрз, садись у меня за спиной.',{pace:true}),
   N('paint','Нелли · реставратор',16,25,'medguide31','Я подсвечиваю витраж не для красоты. Когда люди выходят, знают, где остался дом.'),
   N('watch','Смотритель за стеклом',22,20,'stationmerc','Смену здесь принимают по списку голосов, не по часам.',{pace:true}),
   N('night','Слушатель с блокнотом',25,10,'bodycoat','К ночи вклеиваю чистые листы. Днём они пригодятся.',{night:true}),
   P('ledger','Доска вызовов',17,12,'dispatch')
  ],
  [relay]:[
   N('tech','Тоня · держит резерв',13,19,'nadya',null,{main:true}),
   N('port','Сторож у ящиков',18,14,'levidle','Олег просил не выдёргивать бирку, пока не успеет записать, кто пришёл.'),
   N('kira','Кира · помощница смены',23,16,'medguide31','Когда я читаю список вслух, он перестаёт быть просто цифрами.',{pace:true}),
   N('yak','Яков · слушает два канала',26,14,'medrival31','Они выключили музыку и оставили этот голос. Он повторяется с утра.',{pace:true}),
   N('wire','Человек с термосом',16,20,'bodycoat','Хоть раз бы голос назвал правильное число. Мы опять пересчитываем людей.',{night:true}),
   P('console','Приёмник Ч‑155',25,12,'radiobox'),
   P('reserve','Шкаф резерва',21,19,'dispatch')
  ]
 };
 const site={[street]:[[15,20],[21,21],[28,14]],[hall]:[[17,20],[26,13],[15,26]]};
 const v=s=>s.cherk44??={};
 const isInt=n=>Number.isSafeInteger(n)&&n>=0, minute=s=>Math.max(0,Math.floor(Number(s.minute)||0));
 const traceLead=s=>Encounters43.route(s).leads.ch44tape===true;
 const prev=s=>s.east43?.outcome||null, permitted=s=>['pay','work','fight','audit'].includes(prev(s));
 function migrate(s){
  if(!s.cherk44||typeof s.cherk44!=='object'||Array.isArray(s.cherk44))s.cherk44={};
  const r=v(s);
  if(!['off','accepted','treated','late','reported'].includes(r.medicine))r.medicine='off';
  if(r.medicine==='accepted'&&!isInt(r.medicineUntil))r.medicine='off';
  if(!['tape','people','both','lost'].includes(r.relay))delete r.relay;
  if(r.brief===true&&!isInt(r.until))r.until=minute(s)+48;
  if(r.done&&!r.relay)delete r.done;
 }
 const canEnter=(s,z)=>z===street||active(z)&&permitted(s)&&(z!==relay||v(s).brief);
 const ttl=(s,key='until')=>Math.max(0,(v(s)[key]||0)-minute(s));
 const late=s=>{const t=minute(s)%1440;return t<410||t>=1110;};
 const dist=(a,b)=>Math.abs(a.x-b.x)+Math.abs(a.y-b.y);
 const stood=s=>({pay:0,work:1,fight:-2,audit:2})[prev(s)]||0;
 function arrival(s){
  if(!active(s.zone)||s.onMap)return;const r=v(s);r.last=minute(s);
  if(site[s.zone]&&permitted(s))Encounters43.arrival(s,site[s.zone],{branch:s.red40?.outcome,standing:stood(s)});
 }
 function clock(s){
  const r=v(s),updates=[];
  if(r.medicine==='accepted'&&ttl(s,'medicineUntil')===0){r.medicine='late';updates.push('Срок доставки вышел. Олега перевели на платформу. Лена ждёт твой отчёт.');}
  if(r.brief&&!r.relay&&ttl(s)===0){r.relay='lost';updates.push('Окно связи закрылось. Архив не восстановить, но на площади могли записать последние слова.');}
  return updates;
 }
 function tick(s,x,y,walking){
  if(!active(s.zone)||s.onMap||s.enemy||!s.hp)return null;
  const r=v(s);
  if(walking){r.walk=(r.walk||0)+1;if(r.walk>=4){s.minute++;r.walk=0;arrival(s);}}
  const updates=clock(s);
  const event=permitted(s)&&site[s.zone]?Encounters43.tick(s,x,y):null;
  if(event?.log)updates.push(event.log);
  return updates.length?{log:updates.join(' '),noticed:!!event?.noticed}:null;
 }
 function points(s){
  if(!active(s.zone))return [];const r=v(s);
  const all=locs[s.zone].filter(p=>{
   if(p.night&&!late(s))return false;
   if(p.a==='ch44-patient')return permitted(s)&&r.medicine!=='late'&&r.medicine!=='reported'&&r.medicine!=='treated';
   if(p.a==='ch44-oleghall')return ['late','reported','treated'].includes(r.medicine);
   if(p.a==='ch44-ref'&&r.done&&r.relay==='tape')return false;
   if(p.a==='ch44-gala')return r.done&&r.relay==='tape';
   if(p.a==='ch44-sketch')return r.relay==='lost'&&(prev(s)!=='audit'||!r.askedTrace);

   return true;
  });
  const e=Encounters43.point(s);return e?[...all,e]:all;
 }
 const at=(s,id)=>points(s).find(p=>p.a===id)||null;
 // Static resident locations bound pathfinding while rendering gestures separately.
 const blocked=(s,x,y)=>points(s).some(p=>p.sprite&&p.x===x&&p.y===y);
 const near=(s,id)=>{const p=at(s,id);return !!p&&!s.onMap&&!s.enemy&&s.hp>0&&dist(s,p)<=(p.sprite?1:0);};
 const pay=(s,id,n)=>Economy43.award(s,'cherk44-'+id,n);
 const ted=s=>Combat.maxHP(s);
 const branchLine={
  pay:'У тебя пропуск Медного. Бумага здесь не командует, но Селим за старое знакомство уступит на воде.',
  work:'Селим знает, чья подпись в книге. Курьер Медного может получить запасную деталь без оплаты.',
  fight:'Здесь уже слышали, что пост остался без Медного. Без записи или живого свидетеля словам не поверят.',
  audit:'Открытую книгу из Преображенской мы прочли. Если эфир потеряем, Регина пришлёт копию заметки к диспетчеру.'
 };
 function interact(s,id){if(!near(s,id))return null;
  const r=v(s);const ups=clock(s);
  if(id==='ch44-sketch'&&r.relay==='lost'&&!r.trace){r.trace=true;return {log:'Блокнот: «Машина закрыла дело. Люди ушли к записям нового дежурного, Бульвар Рокоссовского».'};}
  if(id==='ch44-rus'&&r.relay==='lost')r.askedTrace=true;
  return {log:ups.join(' ')};
 }
 const B=(name,key,style='',disabled=false)=>({name,action:'ch44:'+key,style,disabled});
 const note=(r,k)=>r.relay===k;
 const item=(s,k)=>Number(s.inventory?.[k])||0;
 function restoreCheck(s){const r=v(s);return r.reserve&&(r.witness||r.medicine==='treated');}
 const branchEffect={
  tape:'Запись у Руслана. Семью из очереди принял стадионный приют; знакомые голоса ушли с платформы.',
  people:'Список был восстановлен по голосам. Лена открыла дополнительную койку, но оригинал больше не прозвучит.',
  both:'Ушли и люди, и запись. Ремонтники перевели одну лампу на постоянный свет.',
  lost:'Копии кассеты нет. Маршрут восстановил живой свидетель или блокнот. Черкизовская помнит, что окно погасло.',
 };
 function resolve(s,id,key){
  if(!near(s,id))return null;const r=v(s);const updates=clock(s);
  if(id==='east43-encounter'){
   const event=Encounters43.resolve(s,id,key);if(event){const delta=clock(s);if(delta.length)event.log+=' '+delta.join(' ');}return event;
  }
  if(id==='ch44-doc'&&key==='medicine'&&r.medicine==='off'){
   r.medicine='accepted';r.medicineUntil=minute(s)+22;
   return {log:'Олег у стадиона. До перевода на платформу 22 игровых минуты.',xp:8};
  }
  if(id==='ch44-patient'&&key==='treat'&&r.medicine==='accepted'&&item(s,'medkit')>0){
   s.inventory.medkit--;r.medicine='treated';r.witness=true;pay(s,'medicine',12);
   return {log:'Олег получил аптечку вовремя и согласился вместе сверить эфир. Лена передала 12 новых рублей.',xp:28,film:['aid','onTime'],closed:true};
  }
  if(id==='ch44-doc'&&key==='acklate'&&r.medicine==='late'){
   r.medicine='reported';return {log:'Лена оставила Олега под витражом. Сегодня он не пойдёт к пульту. Дело в эфире остаётся открытым.',film:['aid','late'],closed:true};
  }
  if(id==='ch44-oleghall'&&key==='remember'&&['late','reported','treated'].includes(r.medicine)&&!r.lostWitness){
   r.lostWitness=true;s.minute+=4;return {log:'Олег повторил позывной следующего поста: Бульвар Рокоссовского. Теперь маршрутом можно доказать смысл последней записи.',xp:15};
  }
  if(id==='ch44-rus'&&key==='start'&&!r.brief&&permitted(s)){
   r.brief=true;r.until=minute(s)+48;return {log:'Диспетчер запустил окно Ч‑155: 48 игровых минут. Можно осмотреть резерв и поговорить с Тоней.',film:['cherkintro','listen'],closed:true};
  }
  if(id==='ch44-selim'){
   if(key==='claim'&&prev(s)==='work'&&!r.workSupply){r.workSupply=true;s.parts=(s.parts||0)+1;return {log:'Селим выдал одну деталь по курьерской ведомости.'};}
   if(key==='buykit'&&!r.soldKit&&Economy43.debit(s,11)){r.soldKit=true;s.inventory.medkit=item(s,'medkit')+1;return {log:'Аптечка: −11 новых рублей.'};}
   if(key==='buywater'){
    const price=prev(s)==='pay'?3:5;
    if(r.soldWater||!Economy43.debit(s,price))return null;
    r.soldWater=true;s.inventory.water=item(s,'water')+1;return {log:'Вода: −'+Economy43.money(price)+'.'};
   }
  }
  if(id==='ch44-tech'&&key==='listen'&&!r.witness&&!r.relay){
   s.minute+=6;r.witness=true;const changed=clock(s);
   return {log:'Тоня записала позывные от руки и останется к концу окна. '+changed.join(' '),xp:13};
  }
  if(id==='ch44-reserve'&&key==='fit'&&!r.reserve&&!r.relay&&s.parts>=2){s.parts-=2;r.reserve=true;return {log:'Резерв собран из двух деталей. Для сохранения обоих каналов всё ещё нужен второй человек.'};}
  if(id==='ch44-console'&&r.brief&&!r.relay&&['tape','people','both'].includes(key)){
   if(key==='both'&&!restoreCheck(s))return null;
   r.relay=key;
   return {log:key==='both'?'Олег или Тоня удержали второй канал. Запись переснята, людям ответили.':key==='tape'?'Копия сохранена. Разговор с зовущими уже не вернуть.':'На зов ответили, но окно по записи погасло. Сообщи Руслану.',xp:key==='both'?55:35,closed:true};
  }
  if(id==='ch44-rus'&&key==='report'&&r.relay&&!r.done){
   if(r.relay==='lost'&&!(r.trace||r.lostWitness||traceLead(s)||prev(s)==='audit'&&r.askedTrace))return null;
   r.done=true;
   if(r.relay!=='lost')pay(s,'report',r.relay==='both'?32:r.relay==='people'?22:18);
   return {log:branchEffect[r.relay]+' Следующий адрес: Бульвар Рокоссовского.',film:['cherkfinal',r.relay],quest,xp:r.relay==='lost'?28:64,closed:true};
  }
  return updates.length?{log:updates.join(' ')}:null;
 }
 function panel(s,id){
  const p=at(s,id);if(!p)return null;
  if(id==='east43-encounter')return Encounters43.panel(s,p.a);
  const r=v(s),hasTail=r.trace||r.lostWitness||traceLead(s)||prev(s)==='audit'&&r.askedTrace;
  const P=(text,opts=[],voice=null)=>({title:p.n,text,opts,voice});
  const med=r.medicine==='accepted'?' До перевода '+ttl(s,'medicineUntil')+' мин.':'';
  const timer=r.brief&&!r.relay?' До закрытия окна '+ttl(s)+' мин.':'';
  if(id==='ch44-rus'){
   if(r.done)return P(branchEffect[r.relay]+' Следующая запись уходит на Бульвар Рокоссовского.',[],'ch44_after');
   if(r.relay)return P(r.relay==='lost'?(hasTail?'Копии нет, но показаний хватит, чтобы не потерять следующую станцию.':'Эфир закрылся. Можно спросить Олега под витражом или найти блокнот у стадиона.'):'Приём закрыт. Решение увидят все, кому мы ответили, и те, кому не смогли.',[B('Сдать итог','report','primary',r.relay==='lost'&&!hasTail)],r.relay==='lost'?'ch44_ruslost':'ch44_rusend');
   if(r.brief)return P('Проверь комнату связи через служебный проход.'+timer,[], 'ch44_ruswait');
   return P((branchLine[prev(s)]||'Сначала принеси отметку «Ч‑155».')+' Запуск окна даёт 48 игровых минут. Если хочешь помочь Лене, начни с медпункта.',[B('Открыть окно связи · 48 мин','start','primary',!permitted(s))],'ch44_rus');
  }
  if(id==='ch44-doc'){
   if(r.medicine==='off')return P('Аптечку надо отнести Олегу на поверхность. Отсчёт пойдёт после согласия, не в реальном времени.',[B('Взять поручение · 22 мин','medicine','primary')],'ch44_doc');
   if(r.medicine==='late')return P('Олег выжил, но к эфиру уже не выйдет. Список закрывают без него.',[B('Сказать, что не успел','acklate','primary')],'ch44_medlate');
   if(r.medicine==='accepted')return P('Олег ждёт у стадиона. Аптечка нужна из рюкзака.'+med,[], 'ch44_doc');
   return P(r.medicine==='treated'?'Олег двигается сам. Он попросил оставить для него место у пульта.':'Лена оставила ему койку. Позывной можно спросить здесь, если связь оборвалась.');
  }
  if(id==='ch44-patient')return r.medicine==='accepted'?P('Нужна аптечка. Если её нет, можно сначала найти в рюкзаке или вернуться с припасами.'+med,[B('Передать аптечку','treat','primary',!item(s,'medkit'))],'ch44_oleg'):P('Олег не отпускает ключ от ящика. Он не хочет отвлекать смену.');
  if(id==='ch44-oleghall')return P(r.lostWitness?'Олег вспомнил позывной. Дольше он не может говорить.':'Он может вспомнить, какой позывной услышал с последней волной.',r.lostWitness?[]:[B('Спросить последнее слово · 4 мин','remember')]);
  if(id==='ch44-selim')return P(branchLine[prev(s)]||'Меняю припасы у платформы.',[
   ...(prev(s)==='work'&&!r.workSupply?[B('Забрать деталь по ведомости','claim','primary')]:[]),
   B('Купить воду · '+Economy43.money(prev(s)==='pay'?3:5),'buywater','',r.soldWater||Economy43.wallet(s)<(prev(s)==='pay'?3:5)),
   B('Купить аптечку · 11 новых рублей','buykit','',r.soldKit||Economy43.wallet(s)<11)
  ],'ch44_selim');
  if(id==='ch44-tech')return P((r.witness?'Второй голос уже готов к разговору.':'Тоня может остаться на втором канале, если рассказать, кого ищут.')+timer,r.witness||r.relay?[]:[B('Сверить позывные · 6 мин','listen','primary')],'ch44_tonya');
  if(id==='ch44-reserve')return P((r.reserve?'Разъём резерва собран.':'Для второй линии нужны две детали.')+timer,r.relay||r.reserve?[]:[B('Собрать резерв · 2 детали','fit','primary',(s.parts||0)<2)]);
  if(id==='ch44-console'){
   if(r.relay)return P(r.relay==='lost'?'На ленте остался только шум. Живой свидетель ещё слышал часть вызова.':'Ты уже выбрал, что сохранить. Дальше решает отчёт Руслану.');
   return P('Хватит времени только на одну передачу.'+timer+(restoreCheck(s)?' Резерв и второй голос готовы.':' Для обеих нужны резерв и помощник.'),[
    B('Снять копию записи','tape','primary'),B('Ответить живым людям','people'),B('Удержать оба канала','both','',!restoreCheck(s))
   ],'ch44_console');
  }
  if(id==='ch44-sketch')return P(r.trace?'Позывной отмечен в журнале. Возвращайся к Руслану.':'Блокнот заслонили пустыми банками. На листе есть слова, которых нет в архиве.');
  if(id==='ch44-note')return P('Сегодня на доске есть имена, а не цена места. Имена пишут только с разрешения.');
  if(id==='ch44-ledger')return P('В графе машинного архива стоит «дело закрыто». В бумажной ведомости ещё восемь живых голосов.');
  return P(r.done&&id==='ch44-ref'?(note(r,'tape')?'Галя осталась ждать родных у стадиона, здесь ещё видна её кружка.':note(r,'lost')?'Галя всё ещё ждёт у двери. Она просит вписать живых по именам.':'Галя уже проводила родных на тепло. Теперь может не спешить.'):p.line||'В дежурной смене на свет никто не рассчитывает, пока не услышит свой позывной.');
 }
 function goal(s){const r=v(s);
  if(!permitted(s))return 'Сначала закончи дело Медного на Преображенской площади.';
  if(r.done)return 'Восточная связь нанесена на карту. К Бульвару Рокоссовского ведёт путь от стадиона.';
  if(r.relay==='lost')return r.trace||r.lostWitness||traceLead(s)||prev(s)==='audit'&&r.askedTrace?'Сдай Руслану восстановленный маршрут.':'Эфир погас. Найди блокнот у стадиона или расспроси Олега под витражом.';
  if(r.relay)return 'Вернись к Руслану с результатом вызова.';
  if(r.brief)return 'Реши, что сохранить на Ч‑155. Осталось '+ttl(s)+' игровых мин.';
  return r.medicine==='accepted'?'Олег ждёт у стадиона. Осталось '+ttl(s,'medicineUntil')+' игровых мин.':'Найди Руслана под витражом. С Леной можно поговорить отдельно.';
 }
 return Object.freeze({title,street,hall,relay,station,info,ids,active,layout,bounds,floor,point,gates,spawn,eastGate,obstacles,allowed:canEnter,permitted,m:v,migrate,arrival,tick,clock,points,at,blocked,interact,resolve,panel,goal});
})();
