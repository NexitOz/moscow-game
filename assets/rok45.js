'use strict';
// An original 2041 district. Per-campaign choices change resources and access, not real-world infrastructure.
const Rok45=(()=>{
 const title='У кого ключи',street='rok45-street',market='rok45-market',loop='rok45-loop',clinic='rok45-clinic',pass='rok45-pass',station='1.148',quest='ring_link';
 const info={
  [street]:{name:'Открытое шоссе',tag:'БУЛЬВАР РОКОССОВСКОГО · ПОВЕРХНОСТЬ',blurb:'На остановке остались две полосы старых маршрутов. Под навесом записывают, кто прошёл из Черкизова. В обход рельсов можно уйти к трамвайному кругу.'},
  [market]:{name:'Бульвар Рокоссовского',tag:'СОКОЛЬНИЧЕСКАЯ · РЫНОК У СВЕТЛЫХ КОЛОНН',blurb:'Платформа давно стала жилым кварталом. На одном конце меняют припасы, на другом обсуждают, у кого останутся ключи от перехода.'},
  [loop]:{name:'Трамвайный круг',tag:'ВЕРХНЯЯ ПЛОЩАДКА · ПОСЛЕДНЯЯ ПЕТЛЯ',blurb:'Трамвай стоял здесь последним. Из его окон сделали сторожку, а стрелку очистили, чтобы ночью видно было дорогу.'},
  [clinic]:{name:'Ночная амбулатория',tag:'СТАРАЯ МАСТЕРСКАЯ · МЕДПУНКТ',blurb:'Приёмная живёт от чайника до чайника. На входной двери четыре настоящих имени, хотя в машинной сводке все четыре уже списаны.'},
  [pass]:{name:'Кольцевой переход',tag:'НАД ПУТЯМИ · КОЛЬЦО',blurb:'В решётке по очереди виден свет с обеих сторон. За дальней стойкой лежат журналы, которые никто ещё не сверял.'},
 };
 const ids=Object.keys(info),active=z=>Object.hasOwn(info,z);
 const layout=Object.freeze({w:2460,h:1384,cols:42,rows:42,ox:1225,oy:267,dx:50,dy:24,mini:[10,620,2440,712]});
 const bounds=()=>({minX:-8,maxX:55,minY:-8,maxY:55});
 const point=(x,y)=>[layout.ox+(x-y)*layout.dx,layout.oy+(x+y)*layout.dy];
 function floor(z,x,y){const [u,v]=point(x,y);const lip=z===market?702:z===pass?676:655;return u>=64&&u<=2398&&v>=lip&&v<=1333;}
 const G=(a,x,y,n,kind='local')=>({a,x,y,n,kind,cells:[[x-1,y],[x,y+1],[x-1,y+1],[x+1,y]]});
 const gates={
  [street]:[G('go:'+market,6,17,'М • Спуститься'),G('citymap',9,28,'На карту Москвы','world'),G('go:'+loop,29,11,'На трамвайный круг'),G('go:cherk44-street',7,22,'К Черкизовской')],
  [market]:[G('go:'+street,9,23,'На Открытое шоссе'),G('go:'+clinic,29,12,'В амбулаторию')],
  [loop]:[G('go:'+street,8,22,'К вестибюлю'),G('go:'+pass,29,12,'В кольцевой переход')],
  [clinic]:[G('go:'+market,10,23,'На платформу')],
  [pass]:[G('go:'+loop,9,23,'На трамвайный круг'),G('go:'+market,31,11,'На платформу короткой тропой')],
 };
 const chGate=G('go:'+street,32,12,'К Бульвару Рокоссовского');
 const spawn={
  [street+':citymap']:[12,24],[street+':cherk44-street']:[9,22],['cherk44-street:'+street]:[29,11],
  [market+':'+street]:[11,22],[street+':'+market]:[8,17],
  [loop+':'+street]:[10,21],[street+':'+loop]:[27,11],
  [clinic+':'+market]:[12,22],[market+':'+clinic]:[26,12],
  [pass+':'+loop]:[11,23],[loop+':'+pass]:[26,12],[market+':'+pass]:[26,12],
 };
 const obs=a=>a.map(([x,y,kind])=>({x,y,kind:kind||'cover'}));
 const obstacles={
  [street]:obs([[12,21],[18,18,'solid'],[20,16],[22,20],[24,18,'solid'],[19,13],[25,12]]),
  [market]:obs([[13,17,'solid'],[18,14,'solid'],[23,12],[26,17],[16,23],[16,22],[25,15],[17,16,'solid']]),
  [loop]:obs([[13,16],[14,16],[15,16,'solid'],[18,19],[20,15],[21,15,'solid'],[25,14],[26,12]]),
  [clinic]:obs([[14,14],[13,17,'solid'],[18,16],[17,19],[22,18,'solid'],[24,14],[26,12]]),
  [pass]:obs([[12,16],[16,16,'solid'],[22,16],[23,14],[25,14,'solid'],[21,22]])
 };
 const N=(id,n,x,y,sprite,line,plus={})=>({a:'r45-'+id,n,x,y,sprite,line,...plus}), P=(id,n,x,y,prop)=>({a:'r45-'+id,n,x,y,prop});
 const locs={
  [street]:[
   N('courier','Тим · курьер без печати',12,20,'denis','У меня всё по адресу. Вот только адрес последнего письма затёрся.',{main:true}),
   N('patient','Марат · у старой остановки',22,18,'medrival31',null,{main:true}),
   N('guard','Кира · у входа',14,16,'redsima','Если в журнале нет фамилии, спрашивай, кто тебя ждёт. Иногда так точнее.'),
   N('cook','Нина · печёт лепёшки',20,13,'marta','Вчера лепёшками отдали долг за дрова. Сегодня очередь принесла свои.',{pace:true}),
   N('caretaker','Коля · ставит лампы',26,15,'timur','Свои окна люди моют даже здесь. Мимо чужих грязных стараются не смотреть.',{pace:true}),
   N('sweep','Дворник Артур',13,26,'bodycoat','Я один остался из всей бригады. Иногда всё равно пишу в журнале «мы».',{night:true}),
   P('lampbox','Разобранный фонарь у будки',24,14,'crates')
  ],
  [market]:[
   N('fore','Лида · председатель смены',18,21,'nadya',null,{main:true}),
   N('vendor','Аркадий · прилавок припасов',13,21,'zoya',null,{main:true}),
   N('registry','Яна · сверяет пропуска',20,17,'asya32',null,{main:true}),
   N('mover','Данила · тележка на смену',23,19,'bodymiddle','Мои колёса знают, где треснул гранит. Когда меня нет, они всё равно туда ведут.',{pace:true}),
   N('sister','Саша · шьёт сумки',24,16,'vera',null,{main:true}),
   N('bark','Митя · у плитки с расписанием',9,25,'denis','В маршрутной карте нарисовали одну дверь. Когда приходит толпа, всем сразу нужно две.',{pace:true}),
   N('bar','Люся · чайный угол',28,14,'marta','Я не ставлю второй чайник, пока кто-нибудь не даст воды в первый.'),
   N('scribe','Павел · пишет рядом со светом',22,20,'medguide31','За совет монет не беру. Всё равно редко слушают.',{night:true}),
   P('board','Доска поручений',17,12,'dispatch')
  ],
  [loop]:[
   N('keeper','Юра · смотритель перехода',13,19,'levidle',null,{main:true}),
   N('mechanic','Михаил · ремонтная смена',22,18,'timur',null,{main:true}),
   N('boxer','Айдар · кладовщик',18,14,'medrival31','Печать на доске есть. Доску я уже прибил. Главное, чтоб теперь принесли ящик.',{pace:true}),
   N('tramboy','Роман · списывает номера вагонов',26,14,'denis','Если переписать цифры точно, потом будет что рассказать про тех, кто вёз.',{pace:true}),
   N('walk','Сторож в плаще',16,20,'bodycoat','Я знаю три правды про последний вагон. Ни одна мне не нравится.',{night:true}),
   P('barrel','Ведомость у трамвая',25,12,'radiobox'),
   P('rationsbox','Подписанный ящик с водой',21,19,'crates')
  ],
  [clinic]:[
   N('doc','Варвара · ночная медсестра',13,21,'redsima',null,{main:true}),
   N('helper','Вика · помощница',18,21,'vera','Имя у одного спроси два раза. Он до сих пор отвечает номером талона.',{pace:true}),
   N('boarder','Тимур · сидит у чистых кружек',25,16,'medguide31','Мне сказали дышать по очереди. Теперь я всем отвечаю только после вдоха.'),
   N('transferred','Марат · щадящий режим',22,18,'medrival31','Я пропустил свою очередь, пока ждал. Не надо извиняться второй раз.'),
   N('reader','Соседка с тетрадью',23,20,'marta','Меня просили считать, кто пришёл. Я стала записывать, кому тут есть о ком спросить.',{night:true}),
   P('ledger','Дежурный журнал амбулатории',25,12,'dispatch'),
   P('package','Свёрток из ночного ящика',21,22,'suitcase')
  ],
  [pass]:[
   N('witness','Серафим · последний свидетель',16,21,'redrenat','Если спросят, чья подпись, зови меня. В бумагах сочли, что я уже не отвечу.',{main:true}),
   N('guide','Роман · проводник от петли',26,16,'denis','Юра вывесил табличку. Я нашёл людской проход обратно к рынку, пока не перекрыли двор.',{main:true}),
   N('night','Ночной обходчик',24,18,'stationmerc','С утра переход был общий. К вечеру у каждого начальника своя половина.',{pace:true}),
   N('listener','Слушатель с чайником',20,13,'timur','С кольца когда-то был виден двор. Сейчас, если никого не ждёшь, тоже видно.',{night:true}),
   P('route','Журнал доступа к кольцу',25,12,'dispatch'),
   P('tram-sign','Табличка последнего трамвая',27,13,'sign'),
   P('cache','Ящик ремонтной смены',26,18,'crates')
  ],
 };
 const site={[street]:[[15,20],[21,21],[28,14]],[market]:[[17,20],[26,13],[15,26]],[loop]:[[17,18],[24,16],[16,24]],[clinic]:[[16,19],[23,13],[19,24]],[pass]:[[17,17],[24,17],[16,24]]};
 const money=n=>Economy43.money(n),time=s=>Math.max(0,Math.floor(Number(s.minute)||0)), pack=(s,k)=>Number(s.inventory?.[k])||0;
 const old=s=>s.cherk44?.relay, permit=s=>s.cherk44?.done===true, v=s=>s.rok45??={};
 const R=s=>RokEvents45.route(s)||{leads:{}};
 const lead=(s,k)=>R(s).leads?.[k]===true;
 const late=s=>{const mm=time(s)%1440;return mm<400||mm>=1130;};
 const dist=(a,b)=>Math.abs(a.x-b.x)+Math.abs(a.y-b.y);
 const reward=(s,id,n)=>Economy43.award(s,'rok45-'+id,n);
 const support=(s,k,n=1)=>{const a=v(s);a.reputation[k]=Math.max(-8,Math.min(8,(a.reputation[k]||0)+n));};
 const sideDefs={
  water:['Канистра для двоих','Аркадий на рынке','Проверить ящик на трамвайном круге.'],
  lights:['Лампа до рассвета','Михаил у трамвая','Найти разобранный фонарь на Открытом шоссе или отдать две детали.'],
  letter:['Без фамилии','Курьер Тим на площади','Найти свёрток в амбулатории. Решить, отдать Саше или продать Аркадию.'],
  roster:['Пропуск на двоих','Яна у стола на платформе','Сверить фамилии у Варвары в амбулатории.'],
  aid:['Пока ждёт Марат','Варвара в амбулатории','Передать Марату перевязь у остановки. Если есть помощник, можно провести его в клинику.'],
  tram:['Имя на борту','Юра у трамвайной петли','Найти табличку в кольцевом переходе и решить её судьбу.'],
 };
 const eligiblePublic=s=>v(s).witness||lead(s,'witness')||(v(s).reputation.common||0)>=3||['people','both'].includes(old(s));
 const eligibleMarket=s=>lead(s,'market')||(v(s).reputation.market||0)>=2||Economy43.wallet(s)>=15;
 const canPass=s=>!!v(s).brief&&(v(s).escort||v(s).lights||v(s).witness||v(s).rosterPass||lead(s,'yardpass')||old(s)==='both');
 function migrate(s){
  if(!s.rok45||typeof s.rok45!=='object'||Array.isArray(s.rok45))s.rok45={};
  const r=v(s);
  for(const key of ['side','reputation','stock'])if(!r[key]||typeof r[key]!=='object'||Array.isArray(r[key]))r[key]={};
  if(!['common','crew','market'].includes(r.outcome))delete r.outcome;
  if(r.side.aid==='active'&&!Number.isSafeInteger(r.aidUntil))r.side.aid='failed';
  if(typeof RokEvents45!=='undefined')RokEvents45.migrate(s);
 }
 const allowed=(s,z)=>z===street||active(z)&&permit(s)&&(z!==pass||canPass(s))&&(z!==market||s.zone!==pass||v(s).shortcut);
 function arrival(s){
  if(!active(s.zone)||s.onMap)return;const r=v(s);r.last=time(s);
  if(site[s.zone]&&permit(s))RokEvents45.arrival(s,site[s.zone],{standing:r.reputation.common||0});
 }
 function checkClock(s){
  const r=v(s),now=time(s);
  if(r.side.aid==='active'&&now>=r.aidUntil){
   r.side.aid='failed';return 'Марата перевели в амбулаторию. Поручение просрочено: очередь сменилась, второй талон не выдают.';
  }
  return '';
 }
 function tick(s,x,y,walking){
  if(!active(s.zone)||s.onMap||s.enemy||!s.hp)return null;
  const r=v(s);if(walking){r.walk=(r.walk||0)+1;if(r.walk>=4){s.minute++;r.walk=0;arrival(s);}}
  const change=checkClock(s),event=permit(s)&&site[s.zone]?RokEvents45.tick(s,x,y):null;
  return change||event?.log?{...event,log:[change,event?.log].filter(Boolean).join(' ')}:null;
 }
 function points(s){
  if(!active(s.zone))return [];const r=v(s);
  const pts=locs[s.zone].filter(p=>{
   if(p.night&&!late(s))return false;
   if(p.a==='r45-patient')return ['active'].includes(r.side.aid);
   if(p.a==='r45-guide')return r.side.tram==='hung'&&(late(s)||r.shortcut);
   if(p.a==='r45-transferred')return r.side.aid==='closed'||r.side.aid==='failed';
   if(p.a==='r45-lampbox')return r.side.lights==='active'&&!r.lights;
   if(p.a==='r45-rationsbox')return r.side.water==='active';
   if(p.a==='r45-package')return ['active','found'].includes(r.side.letter);
   if(p.a==='r45-tram-sign')return ['active','found'].includes(r.side.tram);
   if(p.a==='r45-cache')return r.outcome==='crew'&&!r.cache;
   return true;
  });
  const a=RokEvents45.point(s);return a?[...pts,a]:pts;
 }
 const at=(s,id)=>points(s).find(p=>p.a===id)||null;
 const blocked=(s,x,y)=>points(s).some(p=>p.sprite&&p.x===x&&p.y===y);
 const near=(s,id)=>{const p=at(s,id);return !!p&&!s.onMap&&!s.enemy&&s.hp>0&&dist(s,p)<=(p.sprite?1:0);};
 const pick=(add,k,n=1)=>{add.inventory[k]=pack(add,k)+n;};
 const B=(name,key,style='',disabled=false)=>({name,action:'r45:'+key,style,disabled});
 const start=(r,k)=>{if(r.side[k])return false;r.side[k]='active';return true;};
 function interact(s,id){
  if(!near(s,id))return null;const r=v(s),a=checkClock(s);if(a&&id==='r45-patient')return {log:a,closed:true};
  if(id==='r45-fore'&&!r.brief&&permit(s)){r.brief=true;return {log:'Лида ждёт журнал из кольцевого перехода. Если никто не поручится, Юра всё равно проведёт тебя с обходной сменой.'};}
  if(id==='r45-route'&&r.brief&&!r.docket){r.docket=true;return {log:'В журнале два действующих ключа и один подставной допуск. Без общей системы проход скоро закроют снова.'};}
  if(id==='r45-lampbox'&&r.side.lights==='active'&&!r.lampParts){r.lampParts=true;return {log:'У фонаря целы крепёж и запасная линза. Михаилу не придётся тратить твой запас деталей.'};}
  if(id==='r45-rationsbox'&&r.side.water==='active'){r.side.water='found';return {log:'Канистры приняты по описи. Теперь реши, кому их оставить.'};}
  if(id==='r45-package'&&r.side.letter==='active'){r.side.letter='found';return {log:'На свёртке имя Саши. Внутри письмо, а не товар.'};}
  if(id==='r45-ledger'&&r.side.roster==='active'){r.side.roster='found';return {log:'Варвара записала двух живых людей на один старый пропуск. Один ещё ждёт у платформы.'};}
  if(id==='r45-tram-sign'&&r.side.tram==='active'){r.side.tram='found';return {log:'Табличка снята с дальней стойки. Юра просил не переписывать номер поверх имени.'};}
  if(id==='r45-cache'&&r.outcome==='crew'&&!r.cache){r.cache=true;s.parts=(s.parts||0)+2;pick(s,'rag');return {log:'Смена оставила тебе две детали и чистую перевязь.',closed:true};}
  return {log:a};
 }
 function resolve(s,id,k){
  if(!near(s,id))return null;const r=v(s),a=checkClock(s);
  if(id==='rok45-event'){
   const x=RokEvents45.resolve(s,id,k);
   if(x){const t=checkClock(s);if(t)x.log=[x.log,t].filter(Boolean).join(' ');}return x;
  }
  if(id==='r45-guide'&&k==='shortcut'&&r.side.tram==='hung'&&!r.shortcut){r.shortcut=true;return {log:'Роман расставил знакомые метки. Теперь с перехода можно выйти прямо на платформу.',xp:16};}
  if(id==='r45-board'&&k==='shift'){const h=time(s)%1440,next=h<400?400:h<1130?1130:1840;s.minute+=next-h;const t=checkClock(s);arrival(s);return {log:[late(s)?'За окнами стемнело, в квартале другая смена.':'У платформы снова утро.',t].filter(Boolean).join(' ')};}
  if(id==='r45-keeper'&&k==='escort'&&r.brief&&!canPass(s)){
   r.escort=true;s.minute+=22;const t=checkClock(s);
   return {log:['Юра провёл сверку на посту. Кольцевой переход открыт без денег и поручителей.',t].filter(Boolean).join(' '),xp:10};
  }
  if(id==='r45-fore'&&r.brief&&r.docket&&!r.outcome&&['common','crew','market'].includes(k)){
   if(k==='common'&&!eligiblePublic(s)||k==='market'&&!eligibleMarket(s))return null;
   if(k==='market'&&!lead(s,'market')&&(r.reputation.market||0)<2&&!Economy43.debit(s,15))return null;
   r.outcome=k;
   if(k==='common')reward(s,'shared-vote',18);
   else if(k==='crew')reward(s,'crew-vote',14);
   const txt={
    common:'Ключи остаются у двух дежурных от разных дворов. Вода дешевле, проход свободен.',
    crew:'Ремонтная смена берёт ночной караул. Михаил оставил ящик в переходе, цены не меняются.',
    market:'Торговцы содержат переход, зато сами назначают цену воды. Договор вывесили на платформе.',
   };
   return {log:txt[k]+' Следующая запись уходит на Белокаменную.',quest,xp:75,film:k,closed:true};
  }
  if(id==='r45-doc'&&k==='aid-start'&&start(r,'aid')){r.aidUntil=time(s)+25;return {log:'У Марата осталось 25 игровых минут до перевода. Ищи его у остановки на поверхности.'};}
  if(id==='r45-patient'&&r.side.aid==='active'&&['aid-rag','aid-guide'].includes(k)){
   if(k==='aid-rag'){if(!pack(s,'rag'))return null;s.inventory.rag--;}
   if(k==='aid-guide'&&!lead(s,'medic'))return null;
   r.side.aid='closed';support(s,'common',2);s.hp=Math.min(Combat.maxHP(s),s.hp+6);reward(s,'aid',8);
   return {log:'Марат добрался до койки без ожидания. Варвара подлечила тебя и оставила 8 новых рублей.',xp:24,closed:true};
  }
  if(id==='r45-vendor'){
   if(k==='water-start'&&start(r,'water'))return {log:'У трамвая лежит подписанный ящик. Не перепутай с запасом обходчиков.'};
   if(k==='water-market'&&r.side.water==='found'){
    r.side.water='market';support(s,'market',2);reward(s,'rations-market',18);
    return {log:'Аркадий забрал ящик на рынок. Тебе 18 новых рублей; торговцы выступят за тебя на сходе.',xp:24,closed:true};
   }
   if(k==='letter-sell'&&r.side.letter==='found'){
    r.side.letter='sold';support(s,'market',2);support(s,'common',-1);reward(s,'letter-sold',12);
    return {log:'Аркадий взял письмо за 12 новых рублей. Саша не придёт подтверждать твои слова.',xp:14,film:['rokletter','sold'],closed:true};
   }
   if(k.startsWith('buy/')){
    const name=k.slice(4),p=tradeQuote(s,name);if(!p||!p.left||!Economy43.debit(s,p.price))return null;
    r.stock[name]={day:p.day,sold:p.sold+1};pick(s,name);
    return {log:'Куплено: '+items[name].name+' · −'+money(p.price)+'.'};
   }
  }
  if(id==='r45-doc'&&k==='water-clinic'&&r.side.water==='found'){
   r.side.water='clinic';support(s,'common',2);reward(s,'rations-clinic',8);
   return {log:'Ящик остался у Варвары. Воды хватит медпункту, а Аркадию пришлось снизить цену за запас.',xp:29,closed:true};
  }
  if(id==='r45-mechanic'){
   if(k==='lights-start'&&start(r,'lights'))return {log:'Михаил ждёт две детали или годное железо из разобранного фонаря на площади.'};
   if(k==='lights-finish'&&r.side.lights==='active'&&(r.lampParts||s.parts>=2)){
    if(!r.lampParts)s.parts-=2;
    r.lights=true;r.side.lights='closed';support(s,'crew',2);reward(s,'lights',10);s.minute+=10;
    const t=checkClock(s);
    return {log:['Лампы у петли зажглись. Смотритель открывает переход, не дожидаясь обхода.',t].filter(Boolean).join(' '),xp:27,closed:true};
   }
  }
  if(id==='r45-courier'&&k==='letter-start'&&start(r,'letter'))return {log:'В ночном ящике амбулатории лежит чужое письмо без подписи.'};
  if(id==='r45-sister'&&k==='letter-return'&&r.side.letter==='found'){
   r.side.letter='delivered';r.witness=true;support(s,'common',2);
   return {log:'Саша прочла письмо и придёт свидетельствовать. Это открывает предложение общего караула.',xp:30,film:['rokletter','given'],closed:true};
  }
  if(id==='r45-registry'){
   if(k==='roster-start'&&start(r,'roster'))return {log:'Один пропуск записан на двоих. Реальную ведомость ищи в амбулатории.'};
   if(r.side.roster==='found'&&['roster-restore','roster-seal'].includes(k)){
    r.side.roster=k==='roster-restore'?'restored':'sealed';r.rosterPass=true;
    if(k==='roster-restore'){support(s,'common',1);r.witness=true;}
    else{support(s,'crew',1);reward(s,'roster',12);}
    return {log:k==='roster-restore'?'Яна вернула второе имя в список и открыла переход. Люди готовы говорить при всех.':'Яна закрыла запись от чужих глаз, выписала допуск и 12 новых рублей за сверку.',xp:28,closed:true};
   }
  }
  if(id==='r45-keeper'){
   if(k==='tram-start'&&start(r,'tram'))return {log:'У дальнего пролёта проверь табличку последнего вагона. Юра ждёт её на трамвайном круге.'};
   if(r.side.tram==='found'&&['tram-keep','tram-sell'].includes(k)){
    r.side.tram=k==='tram-keep'?'hung':'sold';support(s,k==='tram-keep'?'crew':'market',2);reward(s,'tram',k==='tram-keep'?9:20);
    return {log:k==='tram-keep'?'Табличка осталась у входа. На петле появится ночной проводник Роман.':'Юра продал табличку перекупщику. Ты получил 20 новых рублей, но ночная смена не станет водить чужих.',xp:29,closed:true};
   }
  }
  return a?{log:a}:null;
 }
 const base={water:[5,5],bread:[4,6],rag:[6,5],medkit:[12,2],rounds:[3,12]};
 function tradeQuote(s,k){
  if(!Object.hasOwn(base,k))return null;const r=v(s),day=Math.floor(time(s)/1440),state=r.stock[k],sold=state?.day===day?Number(state.sold)||0:0;
  let p=base[k][0];
  if(k==='water'){p+=(r.outcome==='market'?1:r.outcome==='common'?-1:0)+(r.side.water==='clinic'?-1:0);}
  if(lead(s,'market'))p--;if(k==='rag'&&r.side.aid==='closed')p--;
  return {price:Math.max(1,p),day,sold,left:Math.max(0,base[k][1]-sold)};
 }
 function journal(s){
  const r=v(s), translate={active:'В работе',found:'Находка у тебя',failed:'Срок пропущен'};
  return Object.entries(sideDefs).map(([k,[name,giver,step]])=>{
   const d=r.side[k],open=['active','found'].includes(d);
   return {name,giver,step:open?step:d==='failed'?'Возврата к исходному сроку нет.':d?'Решение принято.':step,status:translate[d]||(d?'Завершено':'Доступно')};
  });
 }
 const relations=s=>({market:v(s).reputation.market||0,common:v(s).reputation.common||0,crew:v(s).reputation.crew||0});
 function panel(s,id){
  const p=at(s,id);if(!p)return null;
  if(id==='rok45-event')return RokEvents45.panel(s,id);
  const r=v(s),P=(text,opts=[],voice=null)=>({title:p.n,text,opts,voice});
  const st=(k)=>r.side[k], tt=(k)=>st(k)==='active';
  const origin={
   both:'С Черкизовской передали запись и звали нас по имени. Со стороны петли тебе уже открыли проход.',
   people:'Черкизовская знает живые имена. Их показаний хватит, чтобы выслушали общий караул.',
   tape:'Запись принята, но без голосов никого не хотят дописывать. Свидетеля можно найти в районе.',
   lost:'В Черкизове закрыли эфир. Юра проверит проход сам, даже если у тебя нет печати.',
  }[old(s)]||'Диспетчеры ждут подтверждение с Черкизовской.';
  if(id==='r45-fore'){
   if(r.outcome)return P(({common:'Два двора держат ключи порознь. Тариф на воду снизился.',crew:'Смена приняла ночной караул и оставила для тебя ящик в переходе.',market:'Торговцы поставили лампы. Вода подорожала, зато караул теперь не пропускает смену.'})[r.outcome]+' На кольце ищут журнал Белокаменной.',[], 'rok45_after');
   if(r.docket)return P('Все варианты удержат переход открытым. Разница — кто держит ключи и кто платит за свет. Сделанное в районе даёт тебе поддержку.',[
    B('Оставить ключи общему караулу','common','primary',!eligiblePublic(s)),
    B('Поручить проход ремонтной смене','crew'),
    B(lead(s,'market')||(r.reputation.market||0)>=2?'Заключить договор с торговцами':'Договор с торговцами · взнос 15 новых рублей','market','',!eligibleMarket(s))
   ],'rok45_vote');
   return P(origin+' Найди журнал доступа в кольцевом переходе. Через Трамвайный круг туда ведёт Юра.',[],'rok45_fore');
  }
  if(id==='r45-keeper'){
   return P(canPass(s)?'Проход открыт. Там теперь слышно обе станции.':r.brief?'Поручительство, исправный свет или допуск ускорят вход. Если их нет, проведу тебя на своей смене.':'Сначала спроси Лиду, зачем открывать переход.',[
    ...(r.brief&&!canPass(s)?[B('Пройти с обходом · 22 игровых мин','escort','primary')]:[]),
    ...(!st('tram')?[B('Взять «Имя на борту»','tram-start')]:[]),
    ...(st('tram')==='found'?[B('Повесить табличку у прохода','tram-keep','primary'),B('Отдать перекупщику · +20 новых рублей','tram-sell')]:[])
   ],'rok45_yura');
  }
  if(id==='r45-vendor'){
   const h=['water','bread','rag','medkit','rounds'].map(k=>{const p=tradeQuote(s,k);return B('Купить '+items[k].name.toLowerCase()+' · '+money(p.price),'buy/'+k,'',!p.left||Economy43.wallet(s)<p.price);});
   return P('В кошельке '+money(Economy43.wallet(s))+'. Цены зависят от того, как район делит воду и относились ли к торговцам справедливо.',[
    ...(!st('water')?[B('Спросить о канистрах','water-start','primary')]:[]),...(st('water')==='found'?[B('Отдать воду рынку · +18 новых рублей','water-market','primary')]:[]),...(st('letter')==='found'?[B('Продать чужое письмо · +12 новых рублей','letter-sell')]:[]),...h
   ],'rok45_vendor');
  }
  if(id==='r45-doc')return P(st('aid')==='failed'?'Марата уже перевели. Ему можно поговорить, но поручение больше не восстановится.':'У ночной смены нет перевязи для Марата. Канистры тоже пригодятся: эту воду больные могут пить.',[
   ...(!st('aid')?[B('Отнести перевязь · 25 игровых мин','aid-start','primary')]:[]),
   ...(st('water')==='found'?[B('Отдать воду амбулатории','water-clinic','primary')]:[])
  ],'rok45_doc');
  if(id==='r45-mechanic')return P(r.lights?'Лампы перекинули на обе стороны. У Юры теперь открытая дорожка.':'Фонарь просят до рассвета. Две детали или снятая линза, больше ничего умного не нужно.',[
   ...(!st('lights')?[B('Взять «Лампа до рассвета»','lights-start','primary')]:[]),
   ...(tt('lights')?[B(r.lampParts?'Поставить найденное железо':'Отдать 2 детали','lights-finish','primary',!r.lampParts&&(s.parts||0)<2)]:[])
  ],'rok45_mech');
  if(id==='r45-patient')return P('Марат ждёт перевязь. До перевода '+Math.max(0,r.aidUntil-time(s))+' игровых мин.',[
   B('Передать перевязь','aid-rag','primary',!pack(s,'rag')),...(lead(s,'medic')?[B('Позвать знакомого санитара','aid-guide')]:[])
  ],'rok45_marat');
  if(id==='r45-courier')return P(p.line,!st('letter')?[B('Взять «Без фамилии»','letter-start','primary')]:[], 'rok45_tim');
  if(id==='r45-sister')return P(st('letter')==='sold'?'Она узнала, куда ушло письмо. Сейчас не хочет с тобой говорить.':'Брат обещал написать, если увидит старый номер на вагоне.',st('letter')==='found'?[B('Отдать личное письмо','letter-return','primary')]:[]);
  if(id==='r45-registry')return P('Ведомости живых и вчерашние пропуска расходятся. Реши, вернуть ли имя в общий список или защитить его от посторонних.',[
   ...(!st('roster')?[B('Взять «Пропуск на двоих»','roster-start','primary')]:[]),
   ...(st('roster')==='found'?[B('Вернуть имя с согласия владельца','roster-restore','primary'),B('Закрыть фамилию и выписать допуск','roster-seal')]:[])
  ]);
  if(id==='r45-tramboy'&&st('tram')==='hung')return P('Юра сохранил табличку. Когда будет ночь, я проведу новых ребят домой по свету.');
  if(id==='r45-guide')return P(p.line,r.shortcut?[]:[B('Попросить показать выход','shortcut','primary')]);
  if(id==='r45-board')return P('Здесь записаны местные дела и фамилии тех, кто готов принять помощь. Если ждать смену, активные задания могут просрочиться.',[{name:'Открыть поручения района',action:'r45board',style:'primary'},B(late(s)?'Подождать до утра':'Подождать до ночной смены','shift')]);
  if(p.prop)return P(({ 'r45-route':'Имена дежурных на месте. Кто будет держать ключи, ещё можно решить.', 'r45-rationsbox':'Печать относится к рынку, но внутри только вода.', 'r45-package':'На бумаге различима фамилия получателя.', 'r45-ledger':'Здесь отмечают людей, а не номера пропусков.', 'r45-tram-sign':'На обороте старой маршрутной таблички имя трамвайщицы.', 'r45-lampbox':'Михаил узнает детали по цветной ленте.'})[id]||'Вещь осталась на месте. Потёртые метки понятны только местным.');
  return P(p.line||'Поговорим после смены. Сейчас люди стоят у выхода.');
 }
 function goal(s){const r=v(s);
  if(!permit(s))return 'Сначала закончи дело Руслана на Черкизовской.';
  if(r.outcome)return 'Кольцевой переход открыт. Следующий адрес: Белокаменная.';
  if(r.docket)return 'Отнеси журнал Лиде и реши, кто берёт ключи. Выбор зависит от сторонников.';
  if(r.brief)return canPass(s)?'Доберись из трамвайного круга до журнала в кольцевом переходе.':'На трамвайном круге договорись с Юрой или найди поручительство.';
  return 'Спустись на платформу и поговори с Лидой. Местные поручения записаны на доске.';
 }
 return Object.freeze({title,street,market,loop,clinic,pass,station,info,ids,active,layout,bounds,floor,point,gates,spawn,chGate,obstacles,allowed,permit,m:v,migrate,arrival,tick,checkClock,points,at,blocked,interact,resolve,panel,goal,journal,relations});
})();
