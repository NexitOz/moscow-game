'use strict';
// Fictional neighborhood simulation. Positions, damage, loot and time are game values only.
const Sokol41=(()=>{
 const defs={
  sokol41:['Сокольники','СОКОЛЬНИЧЕСКАЯ · КУРЬЕРСКИЙ ЗАЛ','Колонны разбивают станцию на три длинных прохода. По одному идут курьеры, в другом сортируют ящики; дальняя сторона ещё пригодна для обхода.'],
  surfacesokol41:['Сокольники · площадь','МОСКВА 2041 · СОКОЛЬНИЧЕСКАЯ ПЛОЩАДЬ','От вестибюля можно уйти к парку, трамвайному двору или на общую карту. Не всё, что происходит возле путей, касается тебя.'],
  park41:['Сокольники · парк','СТАРЫЕ АЛЛЕИ · ПОВЕРХНОСТЬ','За мокрыми фонарями расходятся аллеи. У дальнего павильона видны огонь и несколько фигур, а на дорожках рядом уже никто не ходит.'],
  yard41:['Русаковский двор','ТРАМВАЙНЫЙ РЕМОНТНЫЙ ДВОР · ПОВЕРХНОСТЬ','Укрытия из пустых вагонов и стеллажей. Между путями можно обойти двор с любой стороны, но часть ящиков ещё не успели проверить.']
 };
 const extras=typeof Gangs79!=='undefined'?Gangs79:null;
 const ids=[...Object.keys(defs),...(extras?.ids||[])], active=z=>Object.hasOwn(defs,z)||!!extras?.active(z);
 const info={...Object.fromEntries(Object.keys(defs).map(z=>{const [name,tag,blurb]=defs[z];return [z,{name,tag,blurb,actions:[]}];})),...extras?.info};
 const layout=Object.freeze({w:2540,h:1440,cols:42,rows:40,ox:1260,oy:210,dx:50,dy:24,mini:[10,580,2520,820]});
 const bounds=()=>({minX:-8,maxX:55,minY:-8,maxY:55});
 const point=(x,y)=>[layout.ox+(x-y)*layout.dx,layout.oy+(x+y)*layout.dy];
 function floor(z,x,y){
  const [u,v]=point(x,y);
  const lip=extras?.active(z)?714:z==='park41'?656+.055*Math.abs(u-1160):z==='yard41'?654:z==='sokol41'?684:626;
  return u>=72&&u<=2468&&v>=lip&&v<=1389;
 }
 const gate=(a,x,y,n,kind='local')=>({a,x,y,n,kind,cells:[[x-1,y],[x,y+1],[x-1,y+1],[x+1,y]]});
 const gates={
  ...extras?.gates,
  surfacesokol41:[gate('go:sokol41',12,11,'М • Спуститься'),gate('citymap',6,24,'На карту Москвы','world'),gate('go:park41',11,30,'В парк'),gate('go:yard41',30,12,'В трамвайный двор')],
  sokol41:[gate('go:surfacesokol41',9,22,'На Сокольническую площадь')],
  park41:[gate('go:surfacesokol41',7,22,'На Сокольническую площадь'),gate('go:yard41',30,13,'Тропа к трамвайному двору')],
  yard41:[gate('go:surfacesokol41',7,22,'На Сокольническую площадь'),gate('go:park41',30,13,'К парковым аллеям')]
 };
 const spawn={...extras?.spawn,'surfacesokol41:citymap':[7,19],'sokol41:surfacesokol41':[11,22],'surfacesokol41:sokol41':[14,12],
  'park41:surfacesokol41':[9,22],'surfacesokol41:park41':[12,28],'yard41:surfacesokol41':[9,22],'surfacesokol41:yard41':[28,12],
  'park41:yard41':[28,13],'yard41:park41':[28,13]};
 const obstacles=Object.freeze({...extras?.obstacles,
  sokol41:[{x:12,y:15,kind:'solid'},{x:17,y:12,kind:'solid'},{x:22,y:13,kind:'solid'},{x:17,y:25,kind:'cover'}],
  surfacesokol41:[{x:9,y:23,kind:'cover'},{x:20,y:12,kind:'cover'},{x:23,y:17,kind:'solid'},{x:14,y:20,kind:'cover'}],
  park41:[{x:15,y:16,kind:'cover'},{x:17,y:15,kind:'solid'},{x:19,y:23,kind:'cover'},{x:25,y:13,kind:'cover'},{x:12,y:24,kind:'cover'}],
  yard41:[{x:19,y:15,kind:'solid'},{x:15,y:20,kind:'cover'},{x:16,y:20,kind:'cover'},{x:23,y:18,kind:'solid'},{x:26,y:15,kind:'cover'},{x:15,y:12,kind:'cover'}]
 });
 const N=(id,n,x,y,sprite=null,p={})=>({a:'sok-'+id,n,x,y,sprite,...p});
 const P=(id,n,x,y,prop)=>N(id,n,x,y,null,{prop});
 const locs={
  sokol41:[
   N('sokol','Сокол · старший курьер',22,19,'redrenat',{main:true,voice:'sok41_sokol'}),
   N('guard','Кира · дозор',10,20,'redsima',{line:'Курьеров не держу. Если знаешь кого ищешь, проходи дальше.'}),
   N('needle','Илья · ремонт',24,16,'timur',{line:'Не трогай провода над лавкой: это звонок, не сушилка.',pace:true}),
   N('drink','Тоня · чай',27,17,'marta',{line:'Кружки справа. Воду никто не считает, пока ты здесь.'}),
   N('crate','Носящий ящики',15,24,'medrival31',{line:'Поставь ящик у бежевой стены. У серой подтекает.',pace:true}),
   N('map','Мастер разметки',18,12,'asya32',{line:'Мы чертим мелом, потому что расписание меняется чаще краски.',pace:true}),
   N('sort','Лида · сортировка',29,12,'nadya',{line:'Левые сумки на Преображенскую. Правые никто не забрал.'}),
   N('mender','Швея у лампы',24,21,'vera',{line:'Приходи с курткой после смены. Сейчас у меня руки в машинном масле.',night:true}),
   N('post','Почтальон с сумкой',12,15,'denis',{line:'Конверт без адреса всё равно можно донести, если помнишь человека.',pace:true}),
   N('sleep','Усталый путник',15,18,'bodycoat',{line:'Я спал? Не говори смотрителю.',pace:true}),
   N('note','Сани · расписание',22,21,'bodymiddle',{line:'Перед первым звоном никого не выпускают через парк.',pace:true}),
   N('help','Смотрительница',32,12,'medguide31',{line:'Не стой под гудком, он просыпается громче человека.'}),
   P('board','Ведомость маршрутов',13,17,'dispatch')
  ],
  surfacesokol41:[
   N('at-dawn','Антон · обходчик',10,22,'denis',{line:'Трамвайный двор дальше вдоль рельсов. Парковую аллею узнаешь по старым фонарям.',pace:true}),
   N('watch','Сторож вестибюля',15,12,'levidle',{line:'Вниз можешь. Шум и хвост с собой не тащи.'}),
   N('bread','Пекарь без печи',15,22,'marta',{line:'Нормальное тесто будем ставить, как только принесут муку. Уже третью зиму.',pace:true}),
   N('roof','Дворник с совком',25,20,'timur',{line:'А что ещё делать? Если дорогу не чистить, глядишь, и дорога исчезнет.',pace:true}),
   N('light','Путница со свечой',22,12,'medguide31',{line:'В эти фонари можно ставить свечки. Ничего лучше старый парк пока не придумал.',night:true,pace:true}),
   N('stretch','Дозорная под козырьком',18,19,'nadya',{line:'Большинство идут там, где светло. Поэтому не всегда иди там, где светло.',pace:true}),
   N('rags','Человек с тряпками',16,27,'bodycoat',{line:'Мне бы сумку, которая не течёт второй день.',pace:true}),
   N('trams','Счётчик вагонов',26,14,'medrival31',{line:'Кузовов — четыре. Ходовых — ни одного. Всё ещё считаю.',pace:true})
  ],
  park41:[
   N('fire','Грета · смотрительница',11,21,'redsima',{line:'Подальше от глухой дорожки. Если зверь не один, услышишь раньше, чем увидишь.',pace:true}),
   N('glass','Сборщик стекла',10,28,'bodycoat',{line:'Беру только толстое стекло. Тонкое уже давно в земле.',pace:true}),
   N('leaves','Сторож деревьев',17,12,'denis',{line:'Всегда видно, если кто прошёл поперёк аллеи. Листья ложатся иначе.',pace:true}),
   N('cross','Дозорный у ворот',24,13,'levidle',{line:'На перекрёстке изредка появляются люди из ремонтного двора.',night:true}),
   N('route','Женщина с одеялом',25,17,'vera',{line:'Из-за ветра здесь холоднее, чем в тоннеле. Не обманись осенним солнцем.',pace:true})
  ],
  yard41:[
   N('welding','Арсений · мастер',12,19,'timur',{line:'Оставь табличку с номером вагона. Мы по ней собираем историю депо.',pace:true}),
   N('bolt','Сменщик в плаще',15,24,'bodycoat',{line:'С утра снова ищем катушку. Вчера думали, её просто унесли в подсобку.',pace:true}),
   N('posts','Мастер по грузам',25,11,'medrival31',{line:'Всё, что не лежит на поддоне, уже кто-то потерял.',pace:true}),
   N('track','Путевая дежурная',21,20,'asya32',{line:'Красные шторы в сервисной не означают, что там безопасно.',pace:true}),
   N('lamp','Человек с кружкой',10,22,'bodymiddle',{line:'Не светить в вагон. Просто не светить.',night:true,pace:true}),
   P('ledger','Путевой журнал в кабине',27,13,'radiobox')
  ]
 };
 const siteCoords={surfacesokol41:[[14,23],[23,14],[18,26]],park41:[[14,20],[23,14],[19,27]],yard41:[[14,23],[23,14],[20,25]]};
 const cardInfo={
  rescue:{title:'Торговца зажали',notice:'Из-за ящиков зовёт торговец. Двое налётчиков уже у тележки.',foe:'sokraider41'},
  dogs:{title:'Стая у солдата',notice:'Стая кружит у погибшего солдата. Рядом его сумка с военным снаряжением.',foe:'sokdog41'},
  gang:{title:'Компания у огня',notice:'Чужая компания машет тебе из-за бочки. Они предлагают остаться с ними.',foe:'sokgang41'}
 };
 const cards=Object.keys(cardInfo);
 const gifts=[
  {name:'Снайперская винтовка «Иней»',stock:{frost41:1,cartridges:5}},
  {name:'Автомат «Штрих»',stock:{stroke41:1,rounds:9}},
  {name:'Две гранаты',stock:{grenade41:2}},
  {name:'Лазерный пистолет «Светляк»',stock:{glow41:1,cells41:6}},
  {name:'Лазерная винтовка «Луч»',stock:{ray41:1,cells41:5}}
 ];
 const cacheNames=['Военная сумка','Снаряжение налётчика','Снаряжение бойца у огня'];
 const day=s=>Math.floor((Number(s.minute)||0)/1440);
 const m=s=>s.sokol41??={};
 const events42=()=>typeof Encounters42==='undefined'?null:Encounters42;
 const scene=e=>events42()?.cardFor(e);
 const record=(s,e,outcome,detail)=>events42()?.record(s,e,outcome,detail);
 const title=e=>scene(e)?.title||cardInfo[e.kind].title;
 const enough=(s,c)=>!c.need||(c.need==='parts'?Number(s.parts)||0:Number(s.inventory?.[c.need])||0)>=c.cost;
 const between=(a,b)=>Math.abs(a.x-b.x)+Math.abs(a.y-b.y);
 const random=(max,rng=Math.random)=>Math.max(0,Math.min(max-1,Math.floor(rng()*max)));
 function migrate(s){
  if(!s.sokol41||typeof s.sokol41!=='object'||Array.isArray(s.sokol41))s.sokol41={};
  const v=m(s);for(const k of ['events','loot'])if(!v[k]||typeof v[k]!=='object'||Array.isArray(v[k]))v[k]={};
  if(Object.hasOwn(v,'recoveryUntil'))delete v.recoveryUntil; // Legacy fatigue after the blackout.
  if(!Array.isArray(v.deck)||!v.deck.every(k=>cards.includes(k)))v.deck=[];
  if(!Number.isSafeInteger(v.seq)||v.seq<0)v.seq=0;
  events42()?.state(s);
  if(enemy(s.enemy)){
   const r=v.events[s.zone],i=s.enemy.slot41;
   if(r?.phase==='fight'&&r.ticket===s.enemy.ticket41&&r.foes?.[i])r.foes[i]=s.enemy;
   else s.enemy=null;
  }
 }
 const allowed=(s,z)=>active(z)&&(extras?.active(z)||z==='surfacesokol41'||s.red40?.arrived===true||s.red40?.parcel==='sent');
 function event(s){return m(s).events?.[s.zone]||null;}
 function arrival(s,rng=Math.random){
  if(s.onMap||!active(s.zone))return null;
  const state=m(s);state.shiftAt=s.minute;
  if(extras?.active(s.zone))return extras.arrive(s,state);
  const sites=siteCoords[s.zone];if(!sites||!allowed(s,s.zone))return null;
  const v=m(s),prior=event(s);
  if(prior&&(!['closed','missed'].includes(prior.phase)||day(s)<=prior.day))return prior;
  if(events42()&&!v.deck.length){
   const e={...Encounters42.pick(s,++v.seq,sites,rng),phase:'idle',steps:0};
   v.events[s.zone]=e;return e;
  }
  if(!v.deck.length)v.deck=cards.slice();
  const kind=v.deck.splice(random(v.deck.length,rng),1)[0],p=sites[random(sites.length,rng)],dayLength=2+random(2,rng),gift=random(gifts.length,rng);
  const e={kind,ticket:++v.seq,day:day(s),site:p.slice(),count:2+random(2,rng),gift,variant:random(3,rng),dayLength,phase:'idle',steps:0};
  v.events[s.zone]=e;return e;
 }
 function tick(s,x,y){
  const e=event(s);if(!e||e.kind==='hold79'||!['idle','open'].includes(e.phase))return null;
  const d=between({x,y},{x:e.site[0],y:e.site[1]});
  if(e.phase==='idle'&&d<=7){e.phase='open';return {log:scene(e)?scene(e).title+'. Подойди разобраться, пока не поздно.':e.kind==='rescue'&&e.count===3?'Из-за ящиков зовёт торговец. У тележки трое налётчиков.':cardInfo[e.kind].notice,noticed:true};}
  if(e.kind==='rescue'&&e.phase==='open'&&d>2&&d<=9&&++e.steps>=(scene(e)?.limit||26)){e.phase='missed';record(s,e,'missed','Налётчики увели торговца, пока ты обходил тележку.');return {log:'Тележка брошена. Налётчики увели торговца, пока ты обходил место.'};}
  return null;
 }
 function registerCache(s,e,loc,slot,kind,stock){
  const a='sok-cache-'+e.ticket+'-'+slot, v=m(s).loot;
  if(!v[a])v[a]={id:a,zone:s.zone,x:loc.x,y:loc.y,title:cacheNames[kind],hint:'Снаряжение осталось на месте. Можно брать по одному или всё сразу.',stock,kind,skin:loc.skin||'bodycoat',...(loc.loadout?{weapon:loc.loadout.weapon,loaded:loc.loadout.loaded,gear49:loc.loadout.gear49,clothing:loc.loadout.clothing}:{})};
  return a;
 }
 function cache(s,id){return /^sok-cache-\d+-\d+$/.test(id||'')?m(s).loot?.[id]||null:null;}
 function resident(s,p,i){
  if(!p.pace)return p;
  const tide=(Math.floor((m(s).shiftAt??s.minute??0)/(12+i%4))+i)%3;
  const sign=tide===0?-1:tide===2?1:0;
  const a={...p,x:p.x+sign,paceBase:p.x};
  return floor(s.zone,a.x,a.y)&&!obstacles[s.zone].some(t=>t.x===a.x&&t.y===a.y)?a:p;
 }
 function points(s){
  if(!active(s.zone))return [];
  const clock=((s.minute||0)%1440+1440)%1440,late=clock<410||clock>=1110;
  const e=event(s);
  const people=(locs[s.zone]||[]).filter(p=>(!p.night||late)&&(p.a!=='sok-ledger'||m(s).brief)).map((p,i)=>resident(s,p,i));
  const loot=Object.values(m(s).loot||{}).filter(o=>o.zone===s.zone&&!s.flags?.[o.id]).map(o=>({a:o.id,n:o.title,x:o.x,y:o.y,corpse:true,sokBody:true}));
  if(extras?.active(s.zone))return [...extras.points(s,e),...loot];
  if(e&&['open','reward'].includes(e.phase))people.push({a:'sok-incident',n:e.phase==='reward'?'Торговец · награда':title(e),x:e.site[0],y:e.site[1],sprite:e.kind==='rescue'?'zoya':e.kind==='gang'?'bodycoat':null,event41:true});
  return [...people,...loot];
 }
 const at=(s,id)=>points(s).find(p=>p.a===id)||null;
 function blocked(s,x,y){
  const parked=extras?.active(s.zone)&&typeof Vehicles80!=='undefined'&&Vehicles80.visible(s,s.zone);
  if(parked){
   const [cx,cy]=Vehicles80.defs[parked].body;
   if(y===cy&&Math.abs(x-cx)<=1)return true; // door landing is two tiles out, free to interact
  }
  return points(s).some(p=>p.sprite&&p.x===x&&p.y===y);
 }
 const enemy=e=>['sokraider41','sokdog41','sokgang41'].includes(e?.id);
 const living=s=>event(s)?.foes?.filter(e=>e.hp>0)||[];
 const other=s=>s.enemy&&enemy(s.enemy)?living(s).filter(e=>e.slot41!==s.enemy.slot41):[];
 const blockedFoe=(s,x,y)=>other(s).some(e=>e.x===x&&e.y===y);
 function makeFoes(s,e){
  const [x,y]=e.site, order=e.style42==='medicine'?[[1,3],[-2,2],[2,-1],[-1,-2],[3,1],[-3,0]]:scene(e)?.flank?[[-3,0],[1,3],[2,-1],[-1,-2],[3,1],[-2,2]]:[[2,-1],[-1,-2],[3,1],[1,3],[-3,0],[-2,2]];
  const terrain=obstacles[s.zone];
  const positions=order.map(([u,v])=>({x:x+u,y:y+v})).filter(p=>floor(s.zone,p.x,p.y)&&between(p,s)>0&&!terrain.some(t=>t.x===p.x&&t.y===p.y)&&!blocked(s,p.x,p.y)&&!gates[s.zone].some(g=>between(g,p)<2)).slice(0,e.count);
  return positions.map((p,i)=>{
   const dog=e.kind==='dogs', hp=(dog?13:e.kind==='gang'?16:20)+((i+e.variant)%3)*3;
   const name=dog?['Старый кобель','Мутировавшая собака','Сторожевой пёс'][i]:e.kind==='gang'?['Заводила','Боец у бочки','Тот, кто сторожил тропу'][i]:['Налётчик','Подручный','Налётчик с дальней стороны'][i];
   const foe={...p,id:cardInfo[e.kind].foe,name,hp,max:hp,conditions:{},round:1,ticket41:e.ticket,slot41:i,skin:dog?'sokdog':e.kind==='gang'?(i%2?'bodycoat':'medrival31'):(i%2?'stationmerc':'roadraider')};
   return typeof Loot27!=='undefined'&&typeof Gear49!=='undefined'?Loot27.seed(s,foe):foe;
  });
 }
 function focus(s,k){
  const e=event(s),id=Number(k),f=e?.foes?.find(x=>x.slot41===id&&x.hp>0);
  if(e?.phase!=='fight'||!enemy(s.enemy)||!f)return false;
  f.round=s.enemy.round;s.enemy=f;return true;
 }
 function soldierCache(s,e){
  const weapon=['carbine','stroke41','frost41'][e.variant];
  const bonus=e.style42==='medicine'?{medkit:2}:[{}, {medkit:1}, {grenade41:1}][e.variant];
  return registerCache(s,e,{x:e.site[0],y:e.site[1],skin:'bodyheavy'},0,0,{vest:1,[weapon]:1,[weapon==='stroke41'?'rounds':'cartridges']:5,...bonus});
 }
 function defeat(s,foe){
  const e=event(s);
  if(e?.phase!=='fight'||e.ticket!==foe.ticket41||!e.foes?.[foe.slot41]||foe.hp>0)return null;
  e.foes[foe.slot41]=foe;
  if(e.kind!=='dogs'){
   const med=(e.variant+foe.slot41)%3===0;
   if(typeof Loot27!=='undefined'&&typeof Gear49!=='undefined')Loot27.seed(s,foe);
   const l=foe.loadout, ammo=l&&Arsenal22.get(l.weapon).ammo;
   registerCache(s,e,foe,foe.slot41+1,e.kind==='gang'?2:1,{[l?.weapon||'pistol']:1,[l?.clothing||(foe.slot41%2?'coat':'raiderjacket')]:1,...(l?.reserve?{[ammo]:l.reserve}:{...(!l&&!med?{rounds:2}:{})}),...(e.kind==='hold79'?extras.pockets(s,e,foe):med?{rag:1}:{})});
  }
  const next=e.foes.find(x=>x.hp>0);
  if(next){next.round=foe.round;return {next,log:'Один противник повержен. В схватке ещё '+e.foes.filter(x=>x.hp>0).length+'.'};}
  if(e.kind==='hold79')return extras.defeat(s,e);
  e.phase=e.kind==='rescue'?'reward':'closed';
  if(e.kind==='dogs')soldierCache(s,e);
  if(e.kind==='rescue')record(s,e,'rescued','Торговца отбили в пошаговом бою.');
  else record(s,e,e.bluffed42?'bluff':'won',e.kind==='dogs'?'Открылась военная сумка.':e.bluffed42?'Один противник ушёл до боя.':'Оставшиеся освободили проход.');
  return {xp:e.kind==='rescue'?57:e.kind==='dogs'?44:49,log:e.kind==='rescue'?'Торговец выжил. Подойди к его тележке за обещанной наградой.':e.kind==='dogs'?'Стая больше не угрожает. У солдата можно проверить военную сумку.':'Компания разбежалась. Выход со двора свободен.'};
 }
 function canRetreat(s){
  const e=event(s);
  return e?.phase==='fight'&&enemy(s.enemy)&&s.hp>0&&s.ap>=2&&(e.kind==='hold79'?extras.canRetreat(s,e):between(s,{x:e.site[0],y:e.site[1]})>=8&&other(s).every(f=>between(s,f)>2)&&between(s,s.enemy)>2);
 }
 function retreat(s){
  if(!canRetreat(s))return false;
  const e=event(s);
  if(e.kind==='hold79')extras.retreat(s,e);
  else{e.phase=e.kind==='rescue'?'missed':'closed';record(s,e,'retreated',e.kind==='rescue'?'Торговец остался с налётчиками.':'Встреча не закончилась победой.');}
  s.enemy=null;s.ap-=2;s.stance='stand';return true;
 }
 function nearby(s,id){
  const p=at(s,id);return !!p&&!s.onMap&&!s.enemy&&s.hp>0&&between(s,p)<=(p.sprite||p.corpse||p.event41?1:0);
 }
 function interact(s,id){
  if(!nearby(s,id))return null;
  const p=at(s,id), v=m(s);
  if(p.sokBody)return {cache:id};
  if(id==='sok-sokol'&&!v.brief){v.brief=true;return {log:'Сокол ждёт путевой журнал из старого трамвая в Русаковском дворе.'};}
  if(id==='sok-ledger'&&v.brief&&!v.record){v.record=true;return {log:'В журнале маршрутные отметки обрываются на Преображенской площади.'};}
  return {};
 }
 function resolve(s,id,key){
  if(!nearby(s,id))return null;
  const e=event(s),v=m(s);
  if(extras?.active(s.zone))return extras.resolve(s,e,id,key);
  if(id==='sok-sokol'&&key==='report'&&v.brief&&v.record&&!v.report){
   v.report=true;return {xp:75,log:'Сокол принял журнал. Следующий контакт — Мила на Преображенской площади. Путь вдоль рельсов открыт из трамвайного двора.'};
  }
  if(id!=='sok-incident'||!e)return null;
  if(key==='pass'&&e.phase==='open'){
   e.phase=e.kind==='rescue'?'missed':'closed';
   const tolled=e.style42==='toll';if(tolled)s.minute+=30;
   record(s,e,e.kind==='rescue'?'missed':'passed',e.kind==='rescue'?'Герой решил не вмешиваться.':tolled?'Обход занял лишние 30 игровых минут.':'Герой не начал бой.');
   return {closed:true,log:e.kind==='rescue'?'Ты не вмешался. Торговец исчез за вагоном.':tolled?'Ты обошёл пост. Потрачено 30 игровых минут.':'Ты обошёл место стороной.'};
  }
  if(key==='gift'&&e.phase==='reward'&&e.kind==='rescue'){
   e.phase='closed';
   const g=gifts[e.gift];for(const [k,n] of Object.entries(g.stock))s.inventory[k]=(s.inventory[k]||0)+n;
   record(s,e,'reward','Торговец отдал: '+g.name+'.');
   return {log:'Торговец отдал за спасение: '+g.name+'.',gift:g.name};
  }
  const card=scene(e);
  if(e.phase==='open'&&card?.key===key&&key&&enough(s,card)){
   if(key==='bluff'){
    const foes=makeFoes(s,e);if(foes.length<2)return null;
    e.foes=foes.slice(0,2);e.bluffed42=true;e.phase='fight';
    return {foe:e.foes[0],log:'Один ушёл проверять дозор. Оставшиеся двое начинают пошаговый бой.'};
   }
   if(card.need==='parts')s.parts-=card.cost;
   else if(card.need)s.inventory[card.need]-=card.cost;
   const line={settle:'Ты отдал две бутылки. Налётчики ушли, торговец остался цел.',repair:'Вы открыли боковую створку, и торговец выбрался без боя.',lure:'Стая отошла от погибшего. Военная сумка осталась на месте.',toll:'Компания взяла воду и освободила тропу.'}[key];
   if(e.kind==='rescue'){
    e.phase='reward';record(s,e,'rescued',line);
    return {xp:40,log:line+' Торговец хочет отблагодарить тебя.'};
   }
   if(e.kind==='dogs')soldierCache(s,e);
   e.phase='closed';record(s,e,'quiet',line);return {closed:true,xp:e.kind==='dogs'?35:20,log:line};
  }
  if(key==='accept'&&e.kind==='gang'&&e.phase==='open'&&(!card||card.id==='dream')){
   e.phase='closed';s.minute+=e.dayLength*1440;
   s.hp=Math.max(1,s.hp-5);s.thirst=Math.min(9,s.thirst+3);s.hunger=Math.min(9,s.hunger+2);
   if(!card)v.dream={days:e.dayLength,clip:['porog','lampa','koridor'][e.variant]};
   record(s,e,'lostTime','Прошло игровых суток: '+e.dayLength+'. Герой проснулся ослабленным.');
   return {closed:true,dream:!card,log:'Герой очнулся спустя '+e.dayLength+' игровых суток. Голод и жажда усилились.'};
  }
  if(e.phase==='open'&&(key==='fight'&&e.kind!=='gang'||key==='refuse'&&e.kind==='gang')){
   e.foes=makeFoes(s,e);if(!e.foes.length)return null;
   e.phase='fight';return {foe:e.foes[0],log:e.kind==='gang'?'На отказ отвечают угрозами. Начался пошаговый бой.':'Ты вмешался. Начался пошаговый бой.'};
  }
  return null;
 }
 function goal(s){
  if(extras?.active(s.zone))return extras.goal(s);
  const v=m(s),e=event(s);
  if(e?.phase==='reward')return 'Спасённый торговец ждёт у тележки.';
  if(e?.phase==='open')return title(e)+'. Подойди, чтобы решить, что делать.';
  if(s.zone==='sokol41')return v.report?'Следующий контакт: Преображенская площадь.':v.record?'Отдай путевой журнал Соколу.':v.brief?'Обыщи кабину трамвая в Русаковском дворе.':'Найди Сокола в дальнем проходе платформы.';
  if(s.zone==='yard41'&&v.brief&&!v.record)return 'Найди журнал в трамвайной кабине. Держись проходов вдоль рельсов.';
  return s.zone==='surfacesokol41'?'Разведай площадь: спуск к Соколу, парк и трамвайный двор.':'Исследуй дальние проходы. Случайные встречи открываются, когда подойдёшь.';
 }
 const b=(name,key,style='')=>({name,action:'sok41:'+key,style});
 function panel(s,id){
  const p=at(s,id);if(!p)return null;
  if(extras?.active(s.zone))return extras.panel(s,event(s),id);
  const v=m(s),e=event(s), back={name:'Отойти',action:'act:dismiss'};
  const view=(text,opts=[],voice=null)=>({title:p.n,text,opts:[...opts,back],voice,sprite:p.sprite});
  if(id==='sok-incident'){
   if(e.phase==='reward')return view('«Из моего груза осталась одна целая вещь. После того, что ты сделал, она твоя».',[b('Взять награду','gift','primary')]);
   const c=scene(e);
   if(c){
    const blockedByCost=c.name&&!enough(s,c);
    const option=c.name&&!blockedByCost?[b(c.name,c.key,'primary')]:[];
    const gear=e.kind==='rescue'?b('Прикрыть торговца','fight',option.length?'':'primary'):
     e.kind==='dogs'?b('Прогнать стаю боем','fight',option.length?'':'primary'):
     b('Отказать компании','refuse','danger');
    if(c.id==='dream')option.push(b('Остаться у огня','accept'));
    return view(c.text+(blockedByCost?' Нужных припасов у тебя нет.':''),[...option,gear,b(c.id==='toll'?'В обход · +30 мин':'Уйти в обход','pass')]);
   }
   if(e.kind==='rescue')return view('Торговца зажали у тележки. Если вмешаться сейчас, его ещё можно вытащить.',[b('Прикрыть торговца','fight','primary'),b('Не вмешиваться','pass')],'sok41_rescue');
   if(e.kind==='dogs')return view('Собаки не подпускают к погибшему. На его сумке сохранилась военная бирка.',[b('Прогнать стаю боем','fight','primary'),b('Обойти место','pass')]);
   return view('«Останешься с нами?» Если согласиться, у героя выпадут два или три игровых дня. Можно отвернуться и уйти до ответа.',[b('Остаться','accept'),b('Отказаться им в лицо','refuse','danger'),b('Уйти, не вступая в разговор','pass')],'sok41_gang');
  }
  if(id==='sok-sokol'){
   if(v.report)return view('«На Преображенской ждут того, кто помнит номер вагона. Сохрани журнал. Понадобится».');
   if(v.record)return view('«Смотри: вагон пересекал наш участок, а потом исчез из учёта. Неси журнал ко мне».',[b('Передать путевой журнал','report','primary')]);
   return view(s.red40?.parcel==='sent'?'«Письмо Симы я получил. Теперь помоги сверить одну накладную: журнал остался в трамвайной кабине».':'«Если ты от Симы, найди мой журнал в трамвайной кабине. С ним поймём, куда увели вагон».',[],'sok41_sokol');
  }
  if(id==='sok-board')return view('Мелом: «Если кто видит тележку с красной сумкой, сообщить Соколу. В журнале никого из пропавших не вычёркивать».');
  if(id==='sok-ledger')return view('Последняя читаемая строка: «Следующий пост — Преображенская площадь». Сокол ждёт оригинал.');
  return view('«'+p.line+'»');
 }
 return {info,ids,active,layout,bounds,floor,point,gates,spawn,obstacles,m,migrate,allowed,arrival,tick,event,points,at,blocked,enemy,living,other,blockedFoe,focus,defeat,canRetreat,retreat,interact,resolve,panel,goal,cache,cards,cardInfo,gifts};
})();
