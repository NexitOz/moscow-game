'use strict';
// Player-facing events and outcomes for the fictional district. Saved separately from its campaign.
const RokEvents45=(()=>{
 const zones={'rok45-street':'Бульвар Рокоссовского','rok45-market':'Трамвайный рынок','rok45-loop':'Старое трамвайное кольцо','rok45-clinic':'Пункт обогрева','rok45-pass':'Путевой коридор'};
 const active=z=>Object.hasOwn(zones,z);
 const m=s=>s.rokEvents45;
 const item=(s,k)=>count(s.inventory?.[k]);
 const count=n=>Number.isSafeInteger(n)&&n>=0?n:0;
 const minute=s=>Math.max(0,Math.floor(Number(s.minute)||0));
 const day=t=>Math.floor(t/1440);
 const A=(id,name,needs,changes,line,xp=12)=>({id,name,needs,changes,line,xp});
 const cards=[
  {id:'switch',name:'Стрелочник на последнем круге',kind:'service',branch:'tape',main:'rok45-loop',alt:['rok45-pass','rok45-street'],sprite:'timur',limit:24,intro:'Последний вагон ржавеет на стрелке. Стрелочник хочет вручную размотать заклинивший механизм и обещает личную отметку тем, кто достанет крепёж.',menu:[
   A('fix','Отдать деталь и помочь · 7 мин',{parts:1,time:7},{standing:1,lead:'yardpass'},'Стрелочник выдал пропуск к служебным воротам. Теперь не придётся искать поручителя.'),
   A('keepwatch','Подменить стрелочника · 11 мин',{time:11},{standing:1,marks:3},'Стрелочник забрал инструменты. На обход ворот времени уже нет, но смену он принял.')],expired:'Стрелочник ушёл в обход. Ворота можно открыть обычным поручением.'},
  {id:'stamp',name:'Смена у дальних ворот',kind:'authority',branch:'people',main:'rok45-pass',alt:['rok45-loop'],sprite:'levidle',intro:'Дежурный закрывает ворота с наветренной стороны. На доске два незаполненных места: поручитель и вода для смены.',menu:[
   A('promise','Отдать 2 бутылки за поручительство',{items:{water:2}},{standing:1,lead:'yardpass'},'Дежурный выдал пропуск в служебный проход и записал имя героя.'),
   A('note','Сверить список смен · 12 мин',{time:12},{standing:1},'Список сверили. Без поручительства дежурный не выпустит за ворота, но теперь знает, кто помог.') ]},
  {id:'observer',name:'Дежурная слышала два голоса',kind:'people',branch:'people',main:'rok45-street',alt:['rok45-market','rok45-pass'],sprite:'nadya',intro:'Марина помнит сразу два голоса в последнем эфире. Если её не торопить, назовёт имена перед всеми. Рыночные хотят купить её записку и не поднимать шум.',menu:[
   A('open','Записать показания для совета · 10 мин',{time:10},{standing:2,lead:'witness'},'Марина согласилась выступить на открытом совете. У совета теперь есть свидетель.',21),
   A('sell','Передать записку артели · +5 новых рублей',{}, {marks:5,standing:-2},'Артель убрала записку. Марина решила больше не говорить об эфире.')]},
  {id:'correspondent',name:'Чужая подпись под эфиром',kind:'record',branch:'tape',main:'rok45-loop',alt:['rok45-street','rok45-pass'],sprite:'denis',intro:'На листе эфирной записи затёрли фамилию. Переписчик опознал почерк по квитанциям и готов подтвердить правку на совете, если ему дадут время всё сверить.',menu:[
   A('attest','Сверить подписи · 14 мин',{time:14},{lead:'witness',standing:1},'Переписчик поставит свою подпись и подтвердит показания на совете.',18),
   A('shelve','Спрятать спорный лист в архив',{}, {standing:-1,items:{rag:1}},'Лист убрали. Переписчик дал перевязь за помощь, но открытого показания не будет.')]},
  {id:'thermos',name:'Термокороб без адреса',kind:'aid',branch:'people',rare:true,main:'rok45-clinic',alt:['rok45-market'],sprite:'vera',limit:27,intro:'Фельдшер переставила лекарства в термокороб. Если успеть переписать две фамилии до ухода санитарной тележки, можно использовать этот канал для следующей доставки.',menu:[
   A('relay','Отдать перевязь и сверить список · 6 мин',{items:{rag:1},time:6},{standing:2,lead:'medic'},'Фельдшер закрепила за героем окно санитарной доставки. Появился обходной путь для лекарств.',24),
   A('rest','Заплатить за перевязку · 6 новых рублей',{marks:6,time:7},{hp:7},'Фельдшер обработала раны. Термокороб отправили обычным путём.')],expired:'Тележка ушла. Санитарный маршрут сегодня больше не принимает новые доставки.'},
  {id:'impasse',name:'Медик у закрытого турникета',kind:'aid',branch:'people',rare:true,main:'rok45-pass',alt:['rok45-clinic'],sprite:'medguide31',intro:'Юля несёт бинты в клинику. У неё есть обратный бланк санитарной доставки, но пропуск действует только на снабжение. Она предлагает честный обмен за аптечку.',menu:[
   A('trade','Передать аптечку в общий запас',{items:{medkit:1}},{standing:2,lead:'medic'},'Юля заверила обратный бланк: лекарство можно передать через санитарный пост.',24),
   A('carry','Помочь разобрать коробки · 9 мин',{time:9},{hp:3,items:{rag:1}},'Коробки открыли. Юля дала перевязь и наспех обработала ссадины.') ]},
  {id:'scales',name:'Весы считают по-разному',kind:'trade',branch:'tape',main:'rok45-market',alt:['rok45-street'],sprite:'marta',intro:'На трёх лотках одинаковые гири, а вода выходит разная. Продавщица просит помощника прочитать метки. Если разоблачить обман спокойно, она даст жетон честной цены.',menu:[
   A('weigh','Сверить гири · 10 мин',{time:10},{standing:1,lead:'market'},'Рыночная артель признала сверку и дала жетон честной цены. Теперь у героя особые условия.'),
   A('buy','Взять воду и хлеб · 7 новых рублей',{marks:7},{items:{water:1,bread:1}},'Куплены вода и хлеб. Остальные весы никто не проверял.')]},
  {id:'watchcard',name:'Место под навесом',kind:'trade',main:'rok45-market',alt:['rok45-pass','rok45-street'],sprite:'bodycoat',intro:'У одного из лотков освободилось место. Старший рынка согласен вписать нового помощника в свою книгу, если тот внесёт плату за ремонт навеса.',menu:[
   A('register','Внести 5 новых рублей в ремонт',{marks:5},{lead:'market',standing:1},'Рынок внёс героя в список своих. Жетон пригодится при покупках или разговоре с караулом.'),
   A('work','Разгрузить три ящика · 15 мин',{time:15},{marks:4,hunger:1},'Герой заработал четыре новых рубля, но проголодался.')]},
  {id:'warm',name:'Кружка на ночь',kind:'service',main:'rok45-clinic',alt:['rok45-street'],sprite:'asya32',intro:'У последней работающей печки кто-то оставил свободный стул. Дежурная не берёт деньги за тепло, но просит принести воды для общего чайника.',menu:[
   A('share','Поделиться бутылкой и отогреться',{items:{water:1},time:12},{standing:1,hp:5,thirst:-2},'Снова слышно, как гудит печка. Герой восстановил силы и помог обогреву.'),
   A('wait','Подождать у печки · 16 мин',{time:16},{hp:2},'Стало немного теплее, но жажда не прошла.')]},
  {id:'signal',name:'Позывной на старой схеме',kind:'record',branch:'tape',main:'rok45-loop',alt:['rok45-street'],sprite:'medrival31',intro:'Сборщик хранит кусок схемы со старыми позывными. Один совпадает с отметкой, оставленной в Черкизовской. Транзитная артель предлагает за схему деньги.',menu:[
   A('study','Перерисовать схему · 11 мин',{time:11},{standing:1,lead:'signal'},'Схему перерисовали: помечен переход, который обходили смены.',17),
   A('auction','Отдать схему артели · +7 новых рублей',{}, {marks:7,standing:-1},'Артель заплатила. Куда теперь уйдёт копия, никто не сказал.')]},
  {id:'chairs',name:'Несостоявшаяся очередь',kind:'people',main:'rok45-clinic',alt:['rok45-market','rok45-street'],sprite:'bodymiddle',limit:22,intro:'Люди не могут решить, кто попадёт к фельдшеру первым. Объявление размокло. Чужой голос здесь может остановить спор, если сперва выслушает очередь.',menu:[
   A('organize','Составить новый список · 10 мин',{time:10},{standing:2},'В очередь вернулись те, кто уже собрался уйти. Ко мнению героя теперь прислушиваются.',19),
   A('arrange','Выкупить свободное окно · 8 новых рублей',{marks:8,time:5},{hp:8,standing:-1},'Фельдшер помог, но люди у входа решили, что герой влез без очереди.')],expired:'Очередь разошлась по домам. Открытый приём уже закрыт.'},
  {id:'crate',name:'Ящик с двумя пломбами',kind:'authority',main:'rok45-pass',alt:['rok45-market','rok45-loop'],sprite:'stationmerc',intro:'На ящике стоит пломба артели и пломба караула. Обе стороны утверждают, что внутри их паёк. На бирке едва виден старый номер путевого коридора.',menu:[
   A('return','Сверить отметку и вернуть ящик · 8 мин',{time:8},{standing:1,items:{bread:1},lead:'stamp'},'Ящик вернули законному получателю. Герою достались хлеб и запись в ведомости.'),
   A('split','Договориться о разделе · 5 мин',{time:5},{items:{water:1,bread:1},standing:-1},'Паёк разделили. Одна из сторон осталась недовольна, а у героя появились припасы.') ]}
 ];
 const by=Object.fromEntries(cards.map(c=>[c.id,c]));
 function hash(n,str){for(const c of str)n=Math.imul(n^c.charCodeAt(0),16777619);n=Math.imul(n^(n>>>16),0x7feb352d);n=Math.imul(n^(n>>>15),0x846ca68b);return (n^(n>>>16))>>>0;}
 function migrate(s){
  if(!s.rokEvents45||typeof s.rokEvents45!=='object'||Array.isArray(s.rokEvents45))s.rokEvents45={};
  const r=m(s);
  if(!Number.isInteger(r.seed)||r.seed<0||r.seed>0xffffffff){
   const old=s.enc43?.seed??s.sokol41?.enc42?.seed??s.economy43?.seed;
   r.seed=Number.isInteger(old)?hash(old,'rok45'):typeof globalThis.crypto?.getRandomValues==='function'?globalThis.crypto.getRandomValues(new Uint32Array(1))[0]:(Math.random()*0x100000000)>>>0;
  }
  for(const k of ['zones','leads'])if(!r[k]||typeof r[k]!=='object'||Array.isArray(r[k]))r[k]={};
  r.seq=count(r.seq);r.regionalUntil=count(r.regionalUntil);
  r.standing=Math.min(10,Math.max(-10,Math.trunc(Number(r.standing)||0)));
  r.recent=Array.isArray(r.recent)?r.recent.filter(e=>e&&by[e.id]).slice(-10):[];
  return r;
 }
 const current=s=>m(s)?.zones?.[s.zone]||null;
 const route=s=>({standing:m(s)?.standing||0,leads:{...m(s)?.leads}});
 const money=s=>typeof Economy43!=='undefined'?Economy43.wallet(s):count(s.hub34?.marks??s.marks);
 const hpmax=(s,c)=>typeof c?.maxHP==='function'?c.maxHP(s):typeof Combat!=='undefined'?Combat.maxHP(s):Math.max(s.hp,26);
 function afford(s,a){
  return money(s)>=count(a.needs.marks)&&count(s.parts)>=count(a.needs.parts)&&Object.entries(a.needs.items||{}).every(([k,n])=>item(s,k)>=n);
 }
 function changeMoney(s,n){
  if(typeof Economy43!=='undefined')return n<0?Economy43.debit(s,-n):n===0||Economy43.credit(s,n)===n;
  s.hub34??={};if(money(s)+n<0)return false;s.hub34.marks=money(s)+n;return true;
 }
 function arrival(s,sites,context={}){
  if(!active(s.zone)||s.onMap)return null;
  const r=migrate(s),existing=current(s),now=minute(s);
  if(existing&&existing.phase!=='closed')return existing;
  if(now<r.regionalUntil||existing?.nextAt>now)return null;
  if(!Array.isArray(sites)||!(sites=sites.filter(p=>Array.isArray(p)&&p.length===2&&p.every(Number.isSafeInteger))).length)return null;
  const turn=++r.seq,zone=s.zone,hour=now%1440,night=hour<395||hour>=1120;
  const outcome=context.branch||s.cherk44?.relay,rep=r.standing+Math.trunc(Number(context.standing)||0);
  const recent=r.recent.at(-1),lastRare=r.recent.findLast(e=>by[e.id].rare),local=r.recent.findLast(e=>e.zone===zone);
  const weighted=cards.filter(c=>!r.recent.slice(-2).some(p=>p.id===c.id)&&!(c.rare&&lastRare&&now-lastRare.at<2160)).map(c=>{
   let w=c.main===zone?12:c.alt.includes(zone)?5:.35;
   if(c.kind===by[recent?.id]?.kind)w*=.3;
   if(c.kind===by[local?.id]?.kind)w*=.64;
   if(c.rare)w*=.22;
   if(night)w*=c.kind==='trade'?.55:c.kind==='aid'||c.kind==='record'?1.5:1;
   if(outcome==='both'&&c.branch||outcome==='tape'&&c.branch==='tape'||outcome==='people'&&c.branch==='people'||outcome==='public'&&c.kind==='authority'||outcome==='quiet'&&c.kind==='service')w*=1.7;
   if(outcome==='lost'&&(c.kind==='people'||c.kind==='authority'))w*=1.43;
   if(rep>=3&&(c.kind==='authority'||c.kind==='aid')||rep<0&&c.kind==='trade')w*=1.35;
   if(c.menu.some(a=>(a.needs.parts||a.needs.items)&&afford(s,a)))w*=1.33;
   if(c.menu.some(a=>a.changes.lead&&!r.leads[a.changes.lead]))w*=1.12;
   if(c.menu.some(a=>a.changes.lead&&r.leads[a.changes.lead]))w*=.58;
   return [c,w];
  });
  const roll=purpose=>hash(r.seed^2166136261,[turn,zone,day(now),purpose].join('/'))/4294967296;
  let n=roll('card')*weighted.reduce((sum,[,w])=>sum+w,0);
  const card=weighted.find(([,w])=>(n-=w)<0)?.[0]||weighted.at(-1)[0];
  const spots=sites.filter(p=>p.join('/')!==local?.site?.join('/'));
  const site=(spots[Math.floor(roll('position')*spots.length)]||sites[0]).slice();
  const e={id:card.id,ticket:turn,code:'R'+hash(r.seed,zone+'/'+turn).toString(36).toUpperCase(),site,phase:'idle',at:now,openedAt:null};
  r.zones[zone]=e;r.recent.push({id:card.id,zone,site:site.slice(),at:now});r.recent=r.recent.slice(-10);
  r.regionalUntil=now+120;
  return e;
 }
 function recap(s,zone,e,outcome,detail){
  const r=typeof Encounters42!=='undefined'?Encounters42.state(s):null;
  if(!r)return;
  const id='rok45:'+zone+':'+e.ticket,t=(e.openedAt??e.at)%1440;
  if(r.entries.some(x=>x.id===id))return;
  r.entries.push({id,code:e.code,title:by[e.id].name,where:zones[zone],day:day(e.openedAt??e.at)+1,time:[Math.floor(t/60),t%60].map(n=>String(n).padStart(2,'0')).join(':'),outcome,detail});
  r.entries=r.entries.slice(-24);
 }
 function close(s,zone,e,outcome,detail){
  e.phase='closed';e.nextAt=(day(minute(s))+1)*1440+360;
  m(s).regionalUntil=Math.max(m(s).regionalUntil,minute(s)+120);
  recap(s,zone,e,outcome,detail);
 }
 function prune(s){
  const expired=[];
  for(const [zone,e] of Object.entries(m(s)?.zones||{})){
   if(e.phase!=='open'||!by[e.id]?.limit||!Number.isInteger(e.openedAt)||minute(s)<e.openedAt+by[e.id].limit)continue;
   const line=by[e.id].expired;close(s,zone,e,'passed',line);
   if(s.zone===zone)expired.push(line);
  }
  return expired;
 }
 function ticksLeft(s,e){return e&&by[e.id]?.limit&&e.openedAt!==null?Math.max(0,e.openedAt+by[e.id].limit-minute(s)):null;}
 function tick(s,x,y){
  if(!active(s.zone)||s.onMap||s.enemy||s.hp<=0)return null;
  const expiry=prune(s),e=current(s),c=by[e?.id];
  if(expiry.length)return {log:expiry.join(' '),expired:true};
  if(e?.phase!=='idle'||!c||Math.abs(x-e.site[0])+Math.abs(y-e.site[1])>5)return null;
  e.openedAt=minute(s);e.phase='open';
  return {log:c.name+'. Подойди разобраться.'+(c.limit?' Время ограничено: '+c.limit+' игровых мин.':''),noticed:true};
 }
 function point(s){
  const e=current(s),c=by[e?.id];
  return c&&e.phase==='open'&&ticksLeft(s,e)!==0?{a:'rok45-event',n:c.name,x:e.site[0],y:e.site[1],sprite:c.sprite,event45:true}:null;
 }
 function near(s,id){
  const p=point(s);return id==='rok45-event'&&p&&!s.onMap&&!s.enemy&&s.hp>0&&Math.abs(s.x-p.x)+Math.abs(s.y-p.y)<=1;
 }
 function panel(s,id){
  const p=point(s);if(id!=='rok45-event'||!p)return null;
  const e=current(s),c=by[e.id],left=ticksLeft(s,e);
  const stock=c.menu.filter(a=>afford(s,a)&&(left===null||count(a.needs.time)<left));
  return {title:p.n,sprite:p.sprite,text:c.intro+(left===null?'':' До ухода осталось '+left+' игровых мин.')+(stock.length<c.menu.length?' На часть вариантов сейчас не хватает припасов, денег или времени.':''),
   opts:[...stock.map((a,i)=>({name:a.name,action:'rokEvent45:'+a.id,style:i===0?'primary':''})),{name:'Пройти мимо',action:'rokEvent45:pass'},{name:'Пока не решать',action:'act:dismiss'}]};
 }
 function resolve(s,id,key,context={}){
  if(!near(s,id))return null;
  const r=migrate(s),e=current(s),c=by[e.id],left=ticksLeft(s,e),a=c.menu.find(o=>o.id===key);
  if(key!=='pass'&&(!a||!afford(s,a)||left!==null&&count(a.needs.time)>=left))return null;
  const d=a?.changes,n=a?Math.trunc(d.marks||0)-count(a.needs.marks):0;
  if(n&&!changeMoney(s,n))return null;
  if(a){
   const inv=s.inventory??={};
   for(const [k,q] of Object.entries(a.needs.items||{}))inv[k]=item(s,k)-q;
   for(const [k,q] of Object.entries(d.items||{}))inv[k]=item(s,k)+q;
   if(a.needs.parts)s.parts=count(s.parts)-a.needs.parts;
   if(d.hp)s.hp=Math.min(Math.max(s.hp,hpmax(s,context)),s.hp+d.hp);
   if(d.thirst)s.thirst=Math.min(9,Math.max(0,count(s.thirst)+d.thirst));
   if(d.hunger)s.hunger=Math.min(9,Math.max(0,count(s.hunger)+d.hunger));
   if(d.standing)r.standing=Math.max(-10,Math.min(10,r.standing+d.standing));
   if(d.lead)r.leads[d.lead]=true;
   if(a.needs.time)s.minute=minute(s)+a.needs.time;
  }
  const log=a?.line||'Ты не стал вмешиваться. Жизнь района идёт дальше.';
  close(s,s.zone,e,a?'quiet':'passed',log);
  return {log,closed:true,xp:a?.xp||0,lead:d?.lead||null,standing:r.standing};
 }
 return Object.freeze({ids:Object.keys(zones),active,migrate,arrival,tick,current,point,near,panel,resolve,route});
})();
