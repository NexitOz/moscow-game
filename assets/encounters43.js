'use strict';
// Eastern surface district: original, campaign-local RPG vignettes.
const Encounters43=(()=>{
 const zones={'east43-street':'Преображенская площадь','east43-market':'Преображенский рынок','cherk44-street':'Черкизовская · стадион','cherk44-platform':'Черкизовская · платформа'};
 const active=z=>Object.hasOwn(zones,z);
 const parts=(rub=0,stock={},part=0,time=0)=>({rub,stock,part,time});
 const action=(id,name,cost,delta,text,xp=12)=>({id,name,cost,delta,text,xp});
 const events=[
  {id:'wires',kind:'service',rarity:'usual',street:8,market:3,title:'Сорванный провод',sprite:'timur',text:'Путейщик Фёдор поднял лампу на столб и ждёт, когда отпустит дождь. Без света дозор закроет нижний проход и ночная смена пойдёт через всю площадь.',actions:[
   action('restore','Отдать деталь и починить лампу',parts(0,{},1,12),{standing:1,lead:'lit'},'Лампа ожила. Фёдор отметил героя в списке помощников дозора.'),
   action('wait','Довести путейщика до поста',parts(0,{},0,35),{standing:1},'Путейщик дошёл, но лампу отложили до следующей смены.')]},
  {id:'letter',kind:'people',rarity:'usual',street:6,market:5,title:'Конверт для дежурной',sprite:'denis',text:'Промокший почтальон предлагает передать конверт дежурной. На конверте нет фамилии, зато известны номер поста и старая отметка Сокола.',actions:[
   action('relay','Потратить 18 мин и вернуть письмо',parts(0,{},0,18),{standing:1,lead:'post'},'Дежурная приняла письмо и показала запасной пост.'),
   action('broker','Сдать письмо посреднику · +6 новых рублей',parts(),{rub:6,standing:-1},'Посредник заплатил. Дежурная больше не доверяет этому маршруту.')]},
  {id:'stall',kind:'trade',rarity:'usual',street:2,market:7,title:'Последний горячий чай',sprite:'marta',text:'Женщина у термоса закрывает лавку. За рубли нальёт чай сейчас, за хлеб предложит посидеть рядом и выслушает новости с площади.',actions:[
   action('tea','Выпить чай · 4 новых рубля',parts(4),{thirst:-3,hp:3},'Горячий чай утолил жажду и немного восстановил здоровье.'),
   action('bread','Поделиться хлебом и передохнуть',parts(0,{bread:1},0,20),{thirst:-2,hp:4,standing:1},'У лавки стало теплее. Хозяйка запомнила имя героя.')]},
  {id:'tally',kind:'authority',rarity:'usual',street:4,market:8,title:'Две ведомости',sprite:'nadya',text:'Груз уже на прилавке, а накладных две. Рыночная артель просит тихо вернуть лишнее. Дозор требует вывесить сверку, чтобы покупатели поняли, куда пропали припасы.',actions:[
   action('public','Провести открытую сверку · 15 мин',parts(0,{},0,15),{standing:2,lead:'ledger'},'Список стал общим. Дозор запомнил, кто настоял на проверке.'),
   action('quiet','Вернуть половину втихую · +8 новых рублей',parts(),{rub:8,standing:-1,lead:'backroom'},'Артель договорилась за закрытыми дверями. Дозор недоволен.')]},
  {id:'clinic',kind:'service',rarity:'uncommon',street:3,market:6,title:'Фельдшер без света',sprite:'vera',text:'В фургоне фельдшер держит фонарик зубами. Аптечка нужна её пациенту, зато своим временем она готова поделиться.',actions:[
   action('aid','Отдать аптечку и помочь',parts(0,{medkit:1},0,20),{standing:2,hp:5,lead:'clinic'},'Пациента перевязали. Фельдшер обработала раны героя и запомнила его.'),
   action('heal','Попросить помощь · 9 новых рублей',parts(9,{},0,10),{hp:10},'Фельдшер обработала раны героя, но попросила не занимать фургон дольше.')]},
  {id:'runner',kind:'people',rarity:'uncommon',street:7,market:2,title:'Курьер у закрытого поста',sprite:'medguide31',text:'Курьер не знает, действительно ли дальняя сторожка закрыта. Пойти вместе дольше, но вдвоём можно разобраться, где последний дозор.',actions:[
   action('escort','Проводить курьера · 25 мин',parts(0,{},0,25),{standing:1,rub:4,lead:'lookout'},'Курьер дошёл и отметил в журнале обход. Герою достались путевые деньги.'),
   action('sell','Выдать устаревший маршрут за новый · +5 новых рублей',parts(),{standing:-2,rub:5},'Курьер ушёл по старой отметке. Смотрители узнали, чей это был совет.')]},
  {id:'canner',kind:'trade',rarity:'uncommon',street:3,market:7,title:'Сундук с мятыми бирками',sprite:'bodycoat',text:'У бывшего кладовщика запас старых консервов и запечатанный ящик. Купить можно сразу, а если достать инструмент, он обменяет припасы на помощь.',actions:[
   action('buy','Взять воду и хлеб · 7 новых рублей',parts(7),{stock:{bread:1,water:1}},'Кладовщик открыл запас: вода и хлеб в рюкзаке.'),
   action('open','Потратить деталь и помочь с ящиком',parts(0,{},1,10),{stock:{bread:1,water:1},standing:1},'Ящик открыт. Припасы разделили без денег.')]},
  {id:'bells',kind:'authority',rarity:'rare',street:4,market:2,title:'Колокольчик на остановке',sprite:'levidle',text:'Сторож вешает на пустой остановке колокольчик. Одни по нему договариваются о смене, другие слышат в его звоне сигнал, что маршрут открыли публично.',actions:[
   action('hang','Поставить сигнал для всех · 20 мин',parts(0,{},0,20),{standing:2,lead:'bell'},'Дозор принял общий сигнал. Теперь этим маршрутом пользуются и незнакомые курьеры.',22),
   action('keep','Оставить условный знак только проводникам',parts(0,{},0,10),{standing:-1,lead:'backroom'},'У маршрута не будет общего сигнала. Проводники запомнили тихий знак.',18)]},
  {id:'copper',kind:'authority',rarity:'rare',street:8,market:0,title:'Медный без свиты',sprite:'eastcopper43',text:'За старой остановкой Медный сам считает канистры. На платформе за него обычно говорят подручные. Здесь он ждёт, когда придёт мастер насоса, и не спешит тебя прогонять.',actions:[
   action('ask-tariff','Дождаться мастера и сверить тариф · 25 мин',parts(0,{},0,25),{standing:1,lead:'copper'},'Мастер назвал цену при тебе. Медный сбавит сбор, если напомнить ему разговор у остановки.',25),
   action('refuse-tally','Сказать, что платить второй раз никто не обязан',parts(),{standing:-1,lead:'tape'},'Медный ушёл, не дописав ведомость. Перед этим назвал тот же восточный номер, что на маршрутных бирках.',16)]},
  {id:'tin',kind:'relic',rarity:'rare',street:2,market:5,title:'Голос из жестяной коробки',sprite:'asya32',text:'Архивистка принесла повреждённый магнитофон. Внутри чужой голос перечисляет места работы, но на середине плёнка заминается. Отдельно его готов купить перекупщик.',actions:[
   action('repair','Восстановить запись · 1 деталь и 15 мин',parts(0,{},1,15),{standing:2,lead:'tape'},'Сохранили адрес старого восточного склада. Запись осталась у архивистки.',23),
   action('trade','Продать коробку перекупщику · +11 новых рублей',parts(),{standing:-1,rub:11},'Перекупщик заплатил. Голос так и не дослушали.',14)]},
 ];

 const ch=[
  {id:'ch44bag',kind:'people',rarity:'usual',street:8,market:4,title:'Чужая сумка у турникета',sprite:'asya32',text:'Регина нашла сумку с тремя адресами. Можно тратить время на хозяина или купить у смотрителя адрес нужной двери. Без хозяина лекарства переждут у дежурного.',actions:[
   action('escort','Остаться и дождаться хозяйки · 12 мин',parts(0,{},0,12),{standing:2,lead:'ch44name'},'Сумку забрала сама хозяйка. Регина записала имя в список живых.'),
   action('ask','Оплатить справку · 3 новых рубля',parts(3),{standing:1,lead:'ch44name'},'Проводник нашёл хозяйку на соседней лавке. Имя в списке исправили.')]},
  {id:'ch44bread',kind:'trade',rarity:'usual',street:3,market:9,title:'Хлеб для второй смены',sprite:'marta',text:'Последняя буханка сделана на два поста. Очередь ждёт, кто разделит её. Можно заплатить за всю партию или добавить свою еду.',actions:[
   action('buy','Оплатить общую буханку · 6 новых рублей',parts(6),{standing:2,stock:{bread:1}},'Хлеб разделили между сменами. Тебе достался кусок из середины.'),
   action('share','Поделиться своим хлебом · 7 мин',parts(0,{bread:1},0,7),{standing:3},'Запас второй смены не тронули. Люди запомнили, кто остался рядом.')]},
  {id:'ch44paper',kind:'authority',rarity:'usual',street:5,market:8,title:'Спор на перекличке',sprite:'nadya',text:'Табло закрыло строку, а женщина всё ещё ждёт брата. Можно выслушать всех или оставить пометку, чтобы не запаздывать самому.',actions:[
   action('listen','Переписать все имена · 18 мин',parts(0,{},0,18),{standing:2,lead:'ch44name'},'Лишние имена вернулись в список. Очередь пропустила дежурного.'),
   action('mark','Оставить пометку · 3 мин',parts(0,{},0,3),{standing:1},'Дежурный продолжит после смены. Ты сохранил своё время.')]},
  {id:'ch44lantern',kind:'service',rarity:'uncommon',street:8,market:5,title:'Фонарь на трибуне',sprite:'timur',text:'Стадионный обходчик видит только один ряд ступеней. Ему можно оставить запасную деталь или провести людей с его фонарём.',actions:[
   action('fix','Отдать деталь · 9 мин',parts(0,{},1,9),{standing:2,lead:'ch44lamp'},'Лампу у прохода починили. К утру здесь уже видно очередь.'),
   action('party','Проводить смену · 17 мин',parts(0,{},0,17),{standing:1,rub:5},'Смена добралась без задержек и оставила путевые деньги.')]},
  {id:'ch44signal',kind:'relic',rarity:'rare',street:5,market:5,title:'Позывной на обороте билета',sprite:'vera',text:'Смотрительница вырвала из старого блокнота билет и пишет на обороте то, что услышала. Слова не совпадают с автоматической записью.',actions:[
   action('read','Дослушать её · 12 мин',parts(0,{},0,12),{standing:2,lead:'ch44tape'},'Сохранил позывной живого дежурного. При пропаже плёнки эта записка заменит часть архива.',24),
   action('passnote','Передать билет в дежурку · 5 мин',parts(0,{},0,5),{standing:1,rub:7},'Билет приняли под расписку. Себе копию ты не взял.',15)]},
  {id:'ch44blanket',kind:'service',rarity:'uncommon',street:5,market:7,title:'Тёплый угол для дежурной',sprite:'medguide31',text:'У Лены одеяла на исходе. Дежурная предлагает поменять перевязь на место, где можно минуту выдохнуть. Или просто помочь перенести вещи.',actions:[
   action('help','Помочь руками · 10 мин',parts(0,{},0,10),{standing:1,hp:3},'Койку освободили. Пока ты отдыхал, смена сверила список.'),
   action('cloth','Отдать перевязь · 5 мин',parts(0,{rag:1},0,5),{standing:2,hp:5},'Перевязь осталась на столе, а тебя усадили возле тёплой стены.')]}
 ];
 const all=[...events,...ch];
 const byId=Object.fromEntries(all.map(e=>[e.id,e]));
 const totalMinute=s=>Math.max(0,Math.floor(Number(s.minute)||0));
 const day=t=>Math.floor(t/1440);
 const count=x=>Math.max(0,Math.floor(Number(x)||0));
 function hash(n,str){for(const c of str)n=Math.imul(n^c.charCodeAt(0),16777619);n=Math.imul(n^(n>>>16),0x7feb352d);n=Math.imul(n^(n>>>15),0x846ca68b);return (n^(n>>>16))>>>0;}
 function migrate(s){
  if(!s.enc43||typeof s.enc43!=='object'||Array.isArray(s.enc43))s.enc43={};
  const m=s.enc43;
  if(!Number.isInteger(m.seed)||m.seed<0||m.seed>0xffffffff){
   const old=s.sokol41?.enc42?.seed;
   m.seed=Number.isInteger(old)?hash(old,'east43'):typeof globalThis.crypto?.getRandomValues==='function'?globalThis.crypto.getRandomValues(new Uint32Array(1))[0]:(Math.random()*0x100000000)>>>0;
  }
  if(!m.zones||typeof m.zones!=='object'||Array.isArray(m.zones))m.zones={};
  if(!m.leads||typeof m.leads!=='object'||Array.isArray(m.leads))m.leads={};
  m.seq=count(m.seq);m.standing=Math.min(8,Math.max(-8,Math.trunc(Number(m.standing)||0)));m.regionalUntil=count(m.regionalUntil);
  m.recent=Array.isArray(m.recent)?m.recent.filter(e=>e&&byId[e.id]).slice(-8):[];
  return m;
 }
 const current=s=>s.enc43?.zones?.[s.zone]||null;
 const route=s=>({standing:s.enc43?.standing||0,leads:{...s.enc43?.leads}});
 const wallet=s=>typeof Hub34!=='undefined'?Hub34.m(s):(s.hub34??={});
 const balance=(s,c)=>typeof c?.payment?.balance==='function'?count(c.payment.balance(s)):typeof Economy43!=='undefined'?Economy43.wallet(s):count(s.hub34?.marks);
 function charge(s,n,c){
  if(!n)return true;
  if(typeof c?.payment?.adjust==='function')return c.payment.adjust(s,n)!==false;
  if(typeof Economy43!=='undefined')return n<0?Economy43.debit(s,-n):Economy43.credit(s,n)===n;
  const w=wallet(s);if(count(w.marks)+n<0)return false;w.marks=count(w.marks)+n;return true;
 }
 function afford(s,a,c){return balance(s,c)>=a.cost.rub&&count(s.parts)>=a.cost.part&&Object.entries(a.cost.stock).every(([k,n])=>count(s.inventory?.[k])>=n);}
 function arrival(s,sites,context={}){
  if(!active(s.zone)||s.onMap)return null;
  const m=migrate(s),existing=current(s),now=totalMinute(s);
  if(existing&&existing.phase!=='closed'){if(existing.id!=='copper'||!s.east43?.outcome)return existing;existing.phase='closed';existing.nextAt=(day(now)+1)*1440+360;}
  if(!Array.isArray(sites)||!(sites=sites.filter(p=>Array.isArray(p)&&p.length===2&&p.every(Number.isSafeInteger))).length)return null;
  if(now<m.regionalUntil||existing?.nextAt>now)return null;
  const seq=++m.seq,zone=s.zone,hour=now%1440,night=hour<390||hour>=1120,street=zone.endsWith('-street'),pool=zone.startsWith('cherk44-')?ch:events;
  const branch=context.branch||s.red40?.outcome,standing=route(s).standing+Math.trunc(Number(context.standing)||0);
  const recent=m.recent.slice(-1)[0],previous=m.recent.filter(e=>e.zone===zone).slice(-1)[0],lastRare=m.recent.findLast(e=>e.rarity==='rare');
  const roll=purpose=>hash(m.seed^2166136261,[seq,zone,day(now),purpose].join('/'))/4294967296;
  const weighted=pool.filter(e=>(e.id!=='copper'||street&&!s.east43?.outcome&&!s.east43?.branch)&&!m.recent.slice(-2).some(p=>p.id===e.id)&&!(e.rarity==='rare'&&lastRare&&now-lastRare.at<2160)).map(e=>{
   let w=(street?e.street:e.market)*({usual:1,uncommon:.55,rare:.20}[e.rarity]);
   if(e.kind===recent?.kind)w*=.26;
   if(e.kind===previous?.kind)w*=.70;
   if(night)w*=e.kind==='people'||e.kind==='relic'?1.5:e.kind==='trade'?.62:1;
   if(branch==='public'&&e.kind==='authority'||branch==='quiet'&&e.kind==='people')w*=1.6;
   if(standing>=3&&e.kind==='service'||standing<=-2&&e.kind==='trade')w*=1.35;
   if(e.actions.some(a=>a.cost.part&&count(s.parts)>=a.cost.part||Object.keys(a.cost.stock).length&&afford(s,a,context)))w*=1.3;
   return [e,w];
  });
  let n=roll('event')*weighted.reduce((sum,[,w])=>sum+w,0);
  const selected=weighted.find(([,w])=>(n-=w)<0)?.[0]||weighted.at(-1)[0];
  const spots=sites.filter(p=>p.join('/')!==previous?.site?.join('/'));
  const site=(spots[Math.floor(roll('position')*spots.length)]||sites[0]).slice();
  m.recent.push({id:selected.id,zone,kind:selected.kind,rarity:selected.rarity,site:[...site],at:now});m.recent=m.recent.slice(-8);
  const e={id:selected.id,ticket:seq,code:'E'+hash(m.seed,zone+'/'+seq).toString(36).toUpperCase(),site,phase:'idle',at:now};
  m.zones[zone]=e;m.regionalUntil=now+180;
  return e;
 }
 function tick(s,x,y){
  const e=current(s),card=byId[e?.id];
  if(!e||!card||e.phase!=='idle'||s.onMap||s.enemy||s.hp<=0||Math.abs(x-e.site[0])+Math.abs(y-e.site[1])>5)return null;
  e.phase='open';return {log:card.title+'. Подойди, чтобы узнать, что случилось.',noticed:true};
 }
 function point(s){
  const e=current(s),card=byId[e?.id];
  return e?.phase==='open'&&card?{a:'east43-encounter',n:card.title,x:e.site[0],y:e.site[1],sprite:card.sprite,event43:true}:null;
 }
 function near(s,id){
  const p=point(s);return id==='east43-encounter'&&p&&!s.onMap&&!s.enemy&&s.hp>0&&Math.abs(s.x-p.x)+Math.abs(s.y-p.y)<=1;
 }
 function panel(s,id,context={}){
  if(id!=='east43-encounter'||!point(s))return null;
  const card=byId[current(s).id];
  const options=card.actions.filter(a=>afford(s,a,context));
  return {title:card.title,text:card.text+(options.length<card.actions.length?' На часть вариантов сейчас не хватает припасов или денег.':''),sprite:card.sprite,opts:[
   ...options.map((a,i)=>({name:a.name,action:'enc43:'+a.id,style:i===0?'primary':''})),
   {name:'Пройти мимо',action:'enc43:pass',style:''},{name:'Отойти, не решая',action:'act:dismiss',style:''}
  ]};
 }
 function recap(s,e,card,outcome,detail){
  const r=typeof Encounters42!=='undefined'?Encounters42.state(s):null;
  if(!r)return;
  const id='east43:'+s.zone+':'+e.ticket,t=e.at%1440;
  if(r.entries.some(x=>x.id===id))return;
  r.entries.push({id,code:e.code,title:card.title,where:zones[s.zone],day:day(e.at)+1,time:[Math.floor(t/60),t%60].map(n=>String(n).padStart(2,'0')).join(':'),outcome,detail});
  r.entries=r.entries.slice(-24);
 }
 function resolve(s,id,key,context={}){
  if(!near(s,id))return null;
  const m=migrate(s),e=current(s),card=byId[e.id],a=card.actions.find(x=>x.id===key);
  if(key!=='pass'&&(!a||!afford(s,a,context)))return null;
  let log='Ты прошёл мимо. У района продолжается свой день.',xp=0;
  if(a){
   const d=a.delta,g=Math.trunc(d.rub||0)-a.cost.rub;
   if(!charge(s,g,context))return null;
   const pack=s.inventory??={};for(const [k,n] of Object.entries(a.cost.stock))pack[k]=count(pack[k])-n;
   for(const [k,n] of Object.entries(d.stock||{}))pack[k]=count(pack[k])+n;
   if(a.cost.part)s.parts=count(s.parts)-a.cost.part;
   if(d.thirst)s.thirst=Math.max(0,count(s.thirst)+d.thirst);
   if(d.hp)s.hp=Math.min(typeof context.maxHP==='function'?context.maxHP(s):typeof Combat!=='undefined'?Combat.maxHP(s):Math.max(s.hp,26),s.hp+d.hp);
   if(a.cost.time)s.minute=totalMinute(s)+a.cost.time;
   if(d.standing)m.standing=Math.min(8,Math.max(-8,m.standing+d.standing));
   if(d.lead)m.leads[d.lead]=true;
   log=a.text;xp=a.xp;
  }
  e.phase='closed';e.nextAt=(day(totalMinute(s))+1)*1440+360;
  m.regionalUntil=Math.max(m.regionalUntil,totalMinute(s)+180);
  recap(s,e,card,a?'quiet':'passed',log);
  return {closed:true,log,xp,lead:a?.delta.lead||null,standing:m.standing};
 }
 return Object.freeze({ids:Object.keys(zones),active,migrate,arrival,tick,current,point,near,panel,resolve,route});
})();
