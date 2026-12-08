'use strict';
// An original story on the red line. All people, commerce and incidents are fictional.
const East43=(()=>{
 const title='Чужая сдача', street='east43-street', hall='east43-market', yard='east43-yard',station='1.117',quest='eastern_archive';
 const info={
  [street]:{name:'Преображенская площадь · улица',tag:'ВОСТОК МОСКВЫ · ПРЕОБРАЖЕНСКИЙ ВАЛ',blurb:'Пути уходят от площади к Яузе. У лестницы в метро торгуют под навесом, а вечером фонари зажигают с восточного края.'},
  [hall]:{name:'Преображенская площадь',tag:'СОКОЛЬНИЧЕСКАЯ · РЫНОК ПОД ЗЕЛЁНЫМИ КОЛОННАМИ',blurb:'На белой стене мелом записаны цены. Там, где заканчивается очередь за водой, начинается очередь к Медному.'},
  [yard]:{name:'Служебный двор на Валу',tag:'ПРЕОБРАЖЕНСКИЙ ВАЛ · СЛУЖЕБНЫЙ ДВОР',blurb:'Ночью железо остывает с таким звуком, будто вагон до сих пор идёт. Внизу под стёклами кабины работает старая бухгалтерия.'},
 };
 const ids=Object.keys(info),active=z=>Object.hasOwn(info,z);
 const layout=Object.freeze({w:2460,h:1384,cols:42,rows:42,ox:1225,oy:267,dx:50,dy:24,mini:[10,620,2440,712]});
 const bounds=()=>({minX:-8,maxX:55,minY:-8,maxY:55});
 const point=(x,y)=>[layout.ox+(x-y)*layout.dx,layout.oy+(x+y)*layout.dy];
 function floor(z,x,y){const [u,v]=point(x,y);return u>=64&&u<=2398&&v>= (z===hall?702:z===yard?654:655)&&v<=1333;}
 const G=(a,x,y,n,kind='local')=>({a,x,y,n,kind,cells:[[x-1,y],[x,y+1],[x-1,y+1],[x+1,y]]});
 const gates={
  [street]:[G('go:'+hall,6,17,'М • Спуститься'),G('citymap',9,28,'На карту Москвы','world'),G('go:'+yard,29,11,'На служебный двор'),G('go:yard41',7,22,'К Сокольникам, вдоль путей')],
  [hall]:[G('go:'+street,9,23,'На Преображенский Вал')],
  [yard]:[G('go:'+street,8,22,'На Преображенскую площадь')]
 };
 const sokGate=G('go:'+street,33,12,'К Преображенской площади');
 const spawn={
  [street+':citymap']:[12,24],[street+':yard41']:[9,22],['yard41:'+street]:[30,12],
  [hall+':'+street]:[11,22],[street+':'+hall]:[8,17],
  [yard+':'+street]:[10,21],[street+':'+yard]:[27,11]
 };
 const obs=(p)=>p.map(([x,y,kind])=>({x,y,kind:kind||'cover'}));
 const obstacles={
  [street]:obs([[12,21],[17,18,'solid'],[20,16],[22,20],[24,18,'solid'],[19,13],[25,12]]),
  [hall]:obs([[13,17,'solid'],[18,14,'solid'],[23,12,'solid'],[26,17],[16,23],[16,22],[25,15],[17,16,'solid']]),
  [yard]:obs([[13,16],[14,16],[15,16,'solid'],[18,19],[20,15],[21,15,'solid'],[25,14],[26,12]])
 };
 const N=(id,n,x,y,sprite,line,plus={})=>({a:'east43-'+id,n,x,y,sprite,line,...plus});
 const P=(id,n,x,y,prop)=>({a:'east43-'+id,n,x,y,prop});
 const locs={
  [street]:[
   N('walk','Стёпа · обходчик',12,16,'denis','За сдачей иди вниз. Здесь сдачу выпрашивать не любят.',{pace:true}),
   N('coat','Валентина · ищет брата',8,20,'vera','Имя у них там в списке есть. А брата я уже три зимы не видела.'),
   N('grit','Павел · дворник',20,13,'timur','У этой линии был последний трамвай. Я так и оставил расписание, чтоб знать, сколько опоздал.',{pace:true}),
   N('porter','Гоша · возчик',26,15,'bodycoat','Колёса из подшипников, подшипники с рельс. Круговорот телеги.',{pace:true}),
   N('window','Соседка с фонарём',16,20,'medguide31','Туши свет, если увидишь один красный огонь. Это не наш патруль.',{night:true}),
   N('lean','Дежурный у навеса',12,26,'medrival31','Ночью тише. И цены выше, если знаешь, к кому пойти.',{night:true,pace:true}),
   N('tea','Лида · чай в термосе',17,12,'marta','Вчера купили тёплый чай. Сегодня продаю кипяток отдельно.'),
   P('street-note','Табличка «Преображенский Вал»',24,12,'sign')
  ],
  [hall]:[
   N('vera','Мила · учётчица насоса',13,21,'redsima',null,{main:true}),
   N('boss','Медный · хозяин восточного поста',22,17,'eastcopper43',null,{main:true}),
   N('shop','Зоя · прилавок припасов',16,17,'zoya',null,{main:true}),
   N('debt','Женщина из очереди',11,24,'nadya','В списке мой сын. Мне сказали, место есть. Теперь просят монету, чтобы прочитать фамилию.',{pace:true}),
   N('pump','Слесарь с ключами',18,20,'timur','Он и правда кормит насос. Только говорит об этом даже тогда, когда не спрашивают.'),
   N('guard','Кузьма · правая рука',24,17,'stationmerc','Скажи ему, что ищешь: проход, работу или спор. Не начинай со всех трёх разом.'),
   N('bread','Пекарша',28,14,'marta','Хлеб дешевле под конец смены. Если к тому времени останется.',{pace:true}),
   N('bag','Курьер с мешком',17,24,'bodymiddle','Сокол отправил тебя? Здесь печать не покупают. Покупают того, кто её ставит.',{pace:true}),
   N('lamps','Фонарщик',25,20,'medrival31','Тут темно, если светить только на себя.',{night:true})
  ],
  [yard]:[
   P('log','Книга уплаты · в кабине',25,12,'radiobox'),
   N('shift','Борис · ночной механик',13,19,'timur','Внизу все считают канистры. Я считаю, сколько раз насос пережил промывку. Себе врать труднее.',{pace:true}),
   N('witness','Нина · бывшая кассирша',22,18,'vera','Я считала настоящие расходы. Потом в той же книге увидела, что люди второй раз платят за своё же место.',{main:true}),
   N('meter','Обходчица у вагона',18,14,'asya32','Печать на обложке не равна подписи. Я их так и в мирное время отличала.',{pace:true}),
   N('sing','Грузчик с наушником',28,13,'bodycoat','Аудиокассета мне сигналит кашей, зато не надо разговаривать со всеми.',{pace:true}),
   N('repair','Кир · ученик механика',16,20,'denis','С утра на железе лёд. На бумаге всегда лето. Может, поэтому они обманывают.',{pace:true}),
   P('yard-mark','Красная маршрутная бирка',12,24,'sign'),
   P('seal','Пломба для смены',26,15,'suitcase')
  ],
 };
 const sites={[street]:[[15,16],[21,21],[28,14]],[hall]:[[17,20],[26,13],[15,26]]};
 const balance=s=>Number(s.hub34?.marks)||0, setBalance=(s,n)=>{const v=Hub34.m(s);v.marks=Math.max(0,Math.floor(n));};
 const cash=n=>Economy43.money(n);
 const credit=(s,id,n)=>typeof Economy43!=='undefined'&&typeof Economy43.award==='function'?Economy43.award(s,'east43-'+id,n):setBalance(s,balance(s)+n);
 const m=s=>s.east43??={}; 
 function migrate(s){if(!s.east43||typeof s.east43!=='object'||Array.isArray(s.east43))s.east43={};const v=m(s);if(!['pay','work','fight','audit'].includes(v.branch))delete v.branch;if(!['pay','work','fight','audit'].includes(v.outcome))delete v.outcome;if(!v.stock||typeof v.stock!=='object'||Array.isArray(v.stock))v.stock={};Encounters43.migrate(s);}
 const allowed=(s,z)=>z===street||active(z)&&s.sokol41?.report===true;
 const late=s=>{const n=(s.minute||0)%1440;return n<410||n>=1110;};
 const near=(a,b)=>Math.abs(a.x-b.x)+Math.abs(a.y-b.y);
 function arrival(s){if(!s.onMap&&active(s.zone)){const v=m(s);v.at=s.minute;const st=sites[s.zone];if(st&&s.sokol41?.report)Encounters43.arrival(s,st,{branch:s.red40?.outcome==='quiet'?'quiet':'public',standing:standing(s),east:v.branch});}}
 const standing=s=>m(s).outcome==='audit'?2:m(s).outcome==='work'?1:m(s).outcome==='fight'?-2:0;
 function tick(s,x,y,walking){if(!active(s.zone)||s.onMap||s.enemy||!s.hp)return null;const v=m(s);if(walking){v.walk=(v.walk||0)+1;if(v.walk>=5){s.minute++;v.walk=0;}}
  if(s.sokol41?.report&&sites[s.zone]){if(walking&&v.walk===0)arrival(s);return Encounters43.tick(s,x,y);}return null;
 }
 function points(s){
  if(!active(s.zone))return [];
  const v=m(s), group=locs[s.zone].filter(p=>(!p.night||late(s))&&(p.a!=='east43-boss'||!v.won&&s.enemy?.id!=='eastcopper43')&&(p.a!=='east43-guard'||v.outcome!=='fight')&&(p.a!=='east43-seal'||['open','held'].includes(v.second)));
  const e=Encounters43.point(s);
  return e?[...group,e]:group;
 }
 const at=(s,id)=>points(s).find(p=>p.a===id)||null;
 const blocked=(s,x,y)=> (locs[s.zone]||[]).some(p=>p.sprite&&p.x===x&&p.y===y&&(!p.night||late(s))&&(p.a!=='east43-boss'||!m(s).won&&s.enemy?.id!=='eastcopper43')&&(p.a!=='east43-guard'||m(s).outcome!=='fight'));
 const nearby=(s,id)=>{const p=at(s,id);return !!p&&!s.onMap&&!s.enemy&&s.hp&&near(s,p)<=(p.sprite||id==='east43-encounter'?1:0);};
 const foe={id:'eastcopper43',name:'Медный',hp:39};
 const bot=()=>typeof Encounters43.route==='function';
 const toll=s=>{const route=bot()?Encounters43.route(s):null;return m(s).witness?12:route?.leads?.copper?14:(route&&route.standing>=2)?15:18;};
 function interact(s,id){
  if(!nearby(s,id))return null;const v=m(s);
  if(id==='east43-vera'&&!v.brief){v.brief=true;return {log:'Мила приняла журнал Сокола. Подлинная запись о восточном пути хранится в книге уплаты.'};}
  if(id==='east43-witness'&&v.brief&&!v.witness){v.witness=true;return {log:'Нина дала свой оттиск и согласна прочитать счета при всех. С ним Медный сбавит цену.'};}
  if(id==='east43-log'&&v.brief&&!v.log){v.log=true;return {log:'Ты снял копию: тариф платят дважды, а строка «Ч‑155» указывает на восточную ретрансляцию.'};}
  if(id==='east43-seal'&&v.second==='open'){v.second='held';return {log:'Пломба у тебя. Вернись к Медному: расчёт 48 н₽, твои три четверти — 36.'};}
  return {};
 }
 function finish(s,branch){
  const v=m(s);if(v.outcome)return null;v.branch=v.outcome=branch;
  return {xp:branch==='audit'?110:90,quest,film:branch,log:({
   pay:'Медный заверил копию. Дальше по журналу: «Ч‑155», Черкизовская. Его пост остаётся на месте.',
   work:'Договор закрыт: из 80 н₽ тебе 60, посту 20. Мила передаёт копию с отметкой «Ч‑155».',
   fight:'Мила открыла книгу при свидетелях. Люди убрали знак Медного. Следующая отметка: «Ч‑155».',
   audit:'Смету вывесили у насоса, теперь её видит вся очередь. Нина передала копию с отметкой «Ч‑155».'
  })[branch]};
 }
 const itemOffer={water:[5,9],bread:[4,7],rag:[6,5],medkit:[12,3],rounds:[3,16],cartridges:[4,12]};
 const buyback={water:1,bread:1,rag:2,medkit:5,rounds:1,cartridges:2,vodka:2};
 const shopPrice=(s,k)=>{const v=itemOffer[k];return v?Math.max(1,v[0]-(m(s).outcome==='audit'&&(k==='water'||k==='bread')?1:0)+(m(s).outcome==='fight'&&k==='water'?1:0)):0;};
 const shopUsed=(s,k)=>{const o=m(s).stock[k];return o?.day===Math.floor((s.minute||0)/1440)?Number(o.n)||0:0;};
 const buyLeft=(s,k)=>Math.max(0,(itemOffer[k]?.[1]||0)-shopUsed(s,k));
 const canSell=(s,k)=>buyback[k]>0&&(s.inventory?.[k]||0)>+(s.hand===k||s.body===k||s.reserveHand===k);
 function resolve(s,id,key){
  if(!nearby(s,id))return null;const v=m(s);
  if(id==='east43-encounter'){
   const p=Encounters43.point(s);return p?Encounters43.resolve(s,p.a,key):null;
  }
  if(id==='east43-shop'){
   const [mode,k]=key.split('/');
   if(mode==='buy'&&Object.hasOwn(itemOffer,k)&&buyLeft(s,k)>0&&balance(s)>=shopPrice(s,k)){
    const cost=shopPrice(s,k),sold=shopUsed(s,k);setBalance(s,balance(s)-cost);v.stock[k]={day:Math.floor((s.minute||0)/1440),n:sold+1};
    s.inventory[k]=(s.inventory[k]||0)+1;return {log:'Куплено: '+items[k].name+' · −'+cash(cost)+'.'};
   }
   if(mode==='sell'&&Object.hasOwn(buyback,k)&&canSell(s,k)){s.inventory[k]--;setBalance(s,balance(s)+buyback[k]);return {log:'Продано: '+items[k].name+' · +'+cash(buyback[k])+'.'};}
   return null;
  }
  if(id==='east43-street-note'||id==='east43-yard-mark')return null;
  if(id==='east43-boss'&&v.outcome==='work'){
   if(key==='take-seal'&&!v.second){v.second='open';return {log:'Медный ставит условие: одна пломба со служебного двора, 36 новых рублей курьеру.'};}
   if(key==='give-seal'&&v.second==='held'){v.second='done';credit(s,'next-shift',36);return {xp:25,log:'Расчёт за вторую смену: 36 н₽ тебе, 12 н₽ посту.'};}
  }
  if(id==='east43-boss'&&v.brief&&!v.branch){
   if(key==='pay'&&balance(s)>=toll(s)){setBalance(s,balance(s)-toll(s));v.branch='pay';return {log:'Монеты ушли в кассу. Забери копию книги во дворе, если ещё не сделал этого, и покажи Миле.'};}
   if(key==='work'){v.branch='work';return {log:'Берёшь один курьерский заказ. Из выручки в 80 н₽ Медному отойдут 20 н₽, тебе 60.'};}
   if(key==='fight'){const p=at(s,id);v.battle=true;return {foe:{...foe,x:p.x,y:p.y,hp:v.witness?35:39},log:'Началась пошаговая схватка с Медным.'};}
   if(key==='audit'&&v.log&&v.witness){v.branch='audit';return {log:'Медный согласился открыть смету при людях. Мила ждёт у насоса.'};}
  }
  if(id==='east43-vera'&&v.log&&!v.outcome&&key==='finish'&&v.branch){
   if(v.branch==='work'){credit(s,'contract',60);}
   else if(v.branch==='audit'){credit(s,'audit',28);}
   return finish(s,v.branch);
  }
  return null;
 }
 function victory(s,e){if(!active(s.zone)||e?.id!==foe.id||e.hp!==0||m(s).won||!m(s).battle)return null;
  const v=m(s);v.battle=false;v.won=true;v.branch='fight';return {xp:45,log:'Медный пал. Его снаряжение осталось на месте. Миле всё ещё нужна копия книги.'};
 }
 function goal(s){const v=m(s);if(!s.sokol41?.report)return 'Сначала закончи поручение Сокола в Сокольниках.';if(v.second==='open')return 'Забери пломбу на служебном дворе.';if(v.second==='held')return 'Отнеси пломбу Медному.';if(v.outcome)return 'Восточная книга сохранена. К Черкизовской можно выйти со служебного двора или через карту.';
  if(!v.brief)return 'Спустись на станцию и передай журнал Миле.';
  if(v.branch&&v.log)return 'Отнеси копию книги Миле, к насосу.';
  if(v.branch)return 'Забери копию книги в кабине служебного двора.';
  if(v.log)return 'Поговори с Медным. Нина может подтвердить подмену.';
  return 'Реши, как пройти через пост Медного, или проверь книгу на служебном дворе.';
 }
 const B=(name,key,style='',disabled=false)=>({name,action:'east43:'+key,style,disabled});
 function panel(s,id){
  const p=at(s,id);if(!p)return null;
  if(id==='east43-encounter')return Encounters43.panel(s,p.a);
  const v=m(s), P=(text,opts=[],voice=null)=>({title:p.n,text,opts,voice});
  if(id==='east43-boss'){
   if(!v.brief)return P('Медный поднимает глаза от кассы: сначала поговори с учётчицей.',[], 'east43_now');
   if(v.outcome==='work')return P(v.second==='done'?'Второй заказ оплачен. Обе квитанции остались в книге.':v.second==='open'?'Забери пломбу для ночной смены на служебном дворе.':v.second==='held'?'Пломба цела. Нужна твоя отметка в ведомости.':'Следующая смена ищет курьера. Ставка та же: 75% тебе.', v.second==='held'?[B('Сдать пломбу · 36 н₽','give-seal','primary')]:!v.second?[B('Взять следующий заказ','take-seal','primary')]:[]);
   if(v.outcome||v.branch)return P(v.outcome==='audit'?'На гвозде у стола висит открытая смета.':v.branch==='work'?'Квитанция подписана: 80 выручки, 20 посту, 60 курьеру.':'Медная печать на пропуске ещё заметна.',[],'east43_return');
   return P('Он оплачивает насос, держит посты и берёт плату за проход. На одну и ту же запись о восточном пути можно выйти по-разному.',[
    B('Заплатить за пропуск · '+cash(toll(s)),'pay','primary',balance(s)<toll(s)),B('Взять заказ · тебе 75%','work'),...(v.witness&&v.log?[B('Открыть книгу при свидетелях','audit')]:[]),B('Отказаться и начать бой','fight','danger')
   ],'east43_boss');
  }
  if(id==='east43-vera'){
   if(v.outcome)return P('Путь на восток: Черкизовская, отметка «Ч‑155». Она ведёт к ретранслятору, а не к бункеру.',[],'east43_result');
   if(v.branch&&v.log)return P(v.branch==='work'?'Квитанция подтверждает выплату: 60 н₽ тебе, 20 н₽ посту.':v.branch==='audit'?'После сверки община даст тебе 28 н₽ из открытой кассы.':'Копия готова к подшивке. Нужна только твоя подпись.',[B('Передать копию книги','finish','primary')],'east43_turnin');
   return P('Часть квартала отлично знает, за что платит. Остальные стоят с пустыми кружками. Книга на служебном дворе покажет разницу.',[],'east43_mila');
  }
  if(id==='east43-witness')return P(v.brief?'Оттиск Нины у тебя. Медный сбавит цену; предъявишь книгу вместе с оттиском — сможешь требовать открытой проверки.':'Нина не знает, чей ты курьер. Сперва сверь журнал с Милой.',[], 'east43_witness');
  if(id==='east43-log')return P(v.log?'«Ч‑155». Суммы в двух колонках совпадают, получатели — нет. Копия уже у тебя.':'Неясно, какую из книг ищет курьер. Поговори с Милой.');
  if(id==='east43-shop'){
   const bn=k=>items[k]?.name||k;
   return P('Кошелёк: '+cash(balance(s))+'. Цена указана за штуку; запасы обновляются на следующий игровой день. Покупка дороже выкупа.',[
    ...Object.keys(itemOffer).map(k=>B('Купить '+bn(k).toLowerCase()+' · '+cash(shopPrice(s,k))+' ('+buyLeft(s,k)+')','buy/'+k,'',!buyLeft(s,k)||balance(s)<shopPrice(s,k))),
    ...Object.keys(buyback).filter(k=>canSell(s,k)).map(k=>B('Продать: '+bn(k)+' · '+cash(buyback[k]),'sell/'+k))
   ],'east43_shop');
  }
  if(id==='east43-street-note')return P('Выцветшую эмаль перерезает меловая линия. Дежурные оставляют здесь отметку, когда по Валу снова можно ходить.');
  if(id==='east43-yard-mark')return P('На обороте бирки дата отчёта, а не номер вагона. Кажется, она сорвалась с книги уплаты.');
  if(id==='east43-pump'&&v.outcome)return P({pay:'Пропуск оплатили. Старые расценки переписали обратно на стену.',work:'Медный показывает твою квитанцию новым курьерам: говорит, тут можно жить на процент.',fight:'От старой смены никого нет. Перебиваемся, пока не найдём мастера. Сегодня вода дороже.',audit:'Вода дешевле: все видят расход. Фонарщик научился читать цифры на пломбах.'}[v.outcome]);
  if(id==='east43-seal')return P('Ты взял пломбу. Ночная смена примет её у Медного.');
  return P(p.line||'Жители слушают дробь насоса, как раньше слушали часы.');
 }
 return Object.freeze({title,street,hall,yard,info,station,ids,active,layout,bounds,floor,point,gates,spawn,sokGate,obstacles,allowed,m,migrate,arrival,tick,points,at,blocked,interact,resolve,victory,goal,panel,toll,standing});
})();
