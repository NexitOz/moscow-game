'use strict';
// The Tri Svoda district. Money, tokens, stock and times exist only inside this offline game.
const Hub34=(()=>{
 const layout=Object.freeze({w:1800,h:1000,cols:29,rows:24,ox:893,oy:165,dx:50,dy:24,mini:[0,395,1800,600]});
 const bounds=()=>({minX:-8,maxX:33,minY:-9,maxY:33});
 const def={
  turg34:['Тургеневская','ЖИЛОЙ СВОД · КАЛУЖСКО-РИЖСКАЯ','За белыми пилонами сушится бельё. На плитке прописаны фамилии жильцов; очередь к воде начинается у старых часов.'],
  market34:['Чистые пруды','ТОРГОВЫЙ СВОД · СОКОЛЬНИЧЕСКАЯ','Слева бакалея, под часами оружейный верстак, дальше плечики с починенными куртками. Торговцы меняются товарами, но сдачу выдают новыми рублями.'],
  sret34:['Сретенский бульвар','НОЧНОЙ СВОД · ЛЮБЛИНСКО-ДМИТРОВСКАЯ','В старом зале пахнет медью и кофе. За баром играют на пластинках; в дальнем углу прячут игорный стол.'],
  club34:['Бордель «Тихий час»','НОЧНОЙ СВОД · ВЗРОСЛАЯ ЛОКАЦИЯ 18+','Бархатные шторы, старые пластинки и лампы с ручными диммерами. Здесь можно послушать музыку или остаться поговорить.'],
  cistern34:['Нижний коллектор','ТРИ СВОДА · СЛУЖЕБНЫЙ УРОВЕНЬ','Сюда вывели ржавый водопровод. В пустом сортировочном вагоне кто-то оставил свежие пломбы.']
 };
 const ids=Object.keys(def), active=z=>ids.includes(z), starts=s=>['sealed','memorial'].includes(s?.sukhaOutcome);
 const floor=(x,y)=>{const u=layout.ox+(x-y)*layout.dx,v=layout.oy+(x+y)*layout.dy;return u>=55&&u<=1745&&v>=520&&v<=963;};
 const gate=(to,x,y,n)=>({a:'go:'+to,x,y,n,kind:'local',cells:[[x-1,y],[x,y+1],[x-1,y+1]]});
 const gates={
  turg34:[gate('surfaceturg34',4,16,'На поверхность'),gate('market34',23,10,'На Чистые пруды'),gate('sret34',12,20,'На Сретенский бульвар')],
  market34:[gate('turg34',4,16,'На Тургеневскую'),gate('sret34',23,10,'На Сретенский бульвар'),gate('cistern34',17,17,'В нижний коллектор')],
  sret34:[gate('turg34',4,16,'На Тургеневскую'),gate('market34',12,20,'На Чистые пруды'),gate('club34',23,10,'«Тихий час» · 18+')],
  club34:[gate('sret34',4,16,'На Сретенский бульвар')],
  cistern34:[gate('market34',4,16,'На барахолку')]
 };
 const spawn={
  'turg34:market34':[21,10],'turg34:sret34':[12,18],
  'market34:turg34':[5,15],'market34:sret34':[22,9],'market34:cistern34':[17,15],
  'sret34:turg34':[5,15],'sret34:market34':[12,18],'sret34:club34':[22,9],
  'club34:sret34':[5,15],'cistern34:market34':[5,15]
 };
 const companions=[
  ['lyra','Лира',31,'Певица','Когда сломался усилитель, научилась петь так, чтобы было слышно за турникетами.','«Пластинки есть у всех. А попробуй найди в Москве тишину между двумя песнями».',7,'#406657'],
  ['rita','Рита',38,'Бывшая таксистка','Помнит город по перекрёсткам и собирает старые атласы.','«Отсюда до Пресни было двенадцать минут. Если светофоры за тебя. Я всё ещё считаю».',7,'#815333'],
  ['nora','Нора',34,'Мастер света','Починила свет в клубе и не доверяет никому трогать диммеры.','«Мне нужен был один тёплый круг на сцене. Потом люди принесли ещё семь ламп».',8,'#964a55'],
  ['taya','Тая',29,'Собирательница историй','Записывает голосовые письма для людей на других станциях.','«Знаешь самый частый первый вопрос? Не „где ты?“, а „ты ел сегодня?“».',6,'#83834e'],
  ['lida','Лида',49,'Швея','Реставрирует одежду и ставит на заплаты такие же звёзды, как на старых театральных костюмах.','«Не покупай куртку, пока не поднимешь обе руки. Любая красивая, пока в ней не приходится жить».',7,'#616e89'],
  ['vika','Вика',32,'Радиолюбительница','Отличает неисправную станцию от человека, который боится отвечать.','«Страшнее шипения только когда в эфире вдруг кто-то смеётся. Ты не знаешь, давно ли у вас одни и те же шутки».',8,'#656572'],
  ['sonya','Соня',28,'Переплётчица','Меняет корешки у размокших книг и читает вслух на вечерней смене.','«В хорошей книге половины страниц может не быть. Всё равно хочется узнать, кто дошёл».',6,'#536f41'],
  ['mira','Мира',45,'Бывшая костюмерша','Сохранила маленький шкаф с театральными программками и пьесами.','«Когда здесь впервые сыграли водевиль, дозорные стояли в проходе и делали вид, что считают народ».',7,'#773c52']
 ].map(([id,name,age,job,bio,line,price,tint],i)=>({id,name,age,job,bio,line,price,tint,portrait:'hubcast34-'+i}));
 const P=(id,n,x,y,sprite=null,text='',extra={})=>({a:'hub34-'+id,id,n,x,y,sprite,text,...extra});
 const residents={
  turg34:[
   P('chief','Глеб · смотритель',8,8,'timur','',{featured:true}),
   P('medic','Валя · фельдшер',17,7,'vera','«У нас не больница. У нас два бинта и привычка не сдаваться».',{featured:true}),
   P('porter','Гоша · носильщик',8,12,'medrival31','«Я видел, куда покатилась тележка. Иди спроси, пока не забыл».',{featured:true}),
   P('guard','Борис · дозорный',13,8,'levidle','«Привет. Если за водой, занимай очередь».',{voice:'hub_guard34'}),
   P('list','Доска у часов',13,4,null,'',{featured:true}),
   P('rest','Скамья у часов',18,12,null,'Скамья тёплая: за ней проходит труба от кухни. Можешь подождать пересменки.',{featured:true}),
   P('needle','Соседка с иголкой',7,15,'asya32','«Ступай тише. Справа половина смены спит».',{pace:true}),
   P('bucket','Житель с ведром',11,11,'denis','«Я тут второй. Был третьим, но второй пошёл искать первое ведро».',{queue:true,pace:true}),
   P('sleeper','Жилец со свёртком',11,13,'timur','«Чего хотел, чушпаныч? Шучу. Тебе воды?».',{queue:true,pace:true,voice:'hub_bark34'}),
   P('cook','Дежурная по кухне',21,9,'marta','«Один котёл на два свода. Обещать не буду, но пахнет правильно».',{pace:true}),
   P('book','Читатель',15,12,'medguide31','«Третий раз дочитываю одну главу. Дальше две страницы затёрлись».',{pace:true}),
   P('seam','Жилец в шинели',8,19,'bodycoat','«Пока дозорные меняются, дважды звенит колокол. Не пугайся».',{shift:'late',pace:true}),
   P('messenger','Курьер с вестями',14,17,'medrival31','«Вверх ещё двоих попросили не выпускать. Говорят, снизу у них родственники».',{pace:true}),
   P('carer','Дежурный у перевязочной',19,10,'bodymiddle','«Если не при смерти, по очереди. Если при смерти, зови Валю».',{pace:true})
  ],
  market34:[
   P('food','Зина · продукты и вода',6,14,'marta','«Вода, хлеб, водка. Флягу не привёз? У меня только бутылки».',{featured:true,voice:'hub_food34'}),
   P('arms','Клим · оружейник',10,10,'timur','«Смотри состояние. Цены не за красоту, а за то, что вещь ещё работает».',{featured:true,voice:'hub_arms34'}),
   P('armor','Лея · броня',17,6,'nadya','«С костюмом под мышкой ещё можно было на работу. Вот с таким жилетом хотя бы домой дойдёшь».',{featured:true}),
   P('runner','Лёва · приёмщик',11,14,'medrival31','«Беру то, что не съели, не продырявили и не привязали к себе».',{featured:true}),
   P('bookkeeper','Ланской · кладовщик',17,12,'denis','«Здесь не подают в долг. Но я всё-таки положу мел рядом с журналом».',{featured:true}),
   P('spool','Мастер по проводам',7,17,'medguide31','«Этим проводом когда-то питали щит. Сейчас на нём сушат носки».',{pace:true}),
   P('buyer1','Покупатель в плаще',15,17,'bodycoat','«Что хотел? Стой, ты не тот, кто мне сменку обещал».',{pace:true}),
   P('buyer2','Покупательница',15,9,'asya32','«Я броню буду брать, когда научусь бегать в ней до конца платформы».',{shift:'early',pace:true}),
   P('buyer3','Старьёвщик',11,18,'medrival31','«Семь переходников в кармане. Правильного нет».',{pace:true}),
   P('buyer4','Обходчица',20,13,'zoya','«Сретенский оживает вечером. Днём там монетки о сукно даже не звенят».',{shift:'late',pace:true}),
   P('scale','Весовщик',14,11,'bodyheavy','«Весы бывшие аптечные. Надо же кому-то здесь считать граммы».',{pace:true})
  ],
  sret34:[
   P('bar','Рая · бар',17,7,'zoya','«Заказов в долг не записываю. Зато пластинку по просьбе поставлю».',{featured:true,voice:'hub_bar34'}),
   P('dealer','Аркадий · подпольный стол',19,10,'timur','«В первый раз дам шесть фишек. Это не рубли: ими ни за что здесь не расплатишься».',{featured:true}),
   P('stage','Павел · пластинки',7,9,'denis','«Могу поставить быструю или тихую. И то и другое скрипит, это часть пластинки».',{featured:true}),
   P('watch','Смотритель ночного зала',10,11,'levidle','«Если хочешь просто посидеть, держись ламп. В темноте мы ставим ящики».',{pace:true}),
   P('singer','Зрительница у сцены',9,15,'nadya','«Сорок раз слышала эту мелодию. На поверхности её почти не помню».',{pace:true}),
   P('cardfan','Зритель в старом пальто',14,14,'bodycoat','«Я не ставлю. Смотрю, кому жалко проиграть».',{pace:true,shift:'late'}),
   P('visitor','Посетитель с бумагой',17,16,'medrival31','«Письмо короткое. Уже третий день не могу решить, как начать».',{pace:true}),
   P('porter2','Подносчица из бара',11,9,'medguide31','«Привет. Не знаешь, у стены свободно? Мне туда лампу поставить».',{pace:true}),
   P('duo','Посетитель с шарфом',18,12,'bodymiddle','«На поверхности по вечерам звенели трамваи. Если помнишь, покивай».',{pace:true,shift:'late'})
  ],
  club34:[
   P('madam','Роза · хозяйка',13,8,'sukhacast33','«Можно выбрать собеседницу, послушать музыку или просто посидеть в зале. Все здесь взрослые, а личные встречи возможны только по взаимному согласию».',{featured:true,voice:'hub_rose34'}),
   ...companions.map((c,i)=>P(c.id,c.name,10+Math.floor(i/2)*3+(i%2),12-(i%2)*2+(i>5?1:0),['nadya','marta','asya32','zoya','vera','medguide31','nadya','sukhacast33'][i],c.line,{adult:true,tint:c.tint})),
   P('coatroom','Гардеробщик',7,13,'denis','«Номерок не теряй. На нём фамилия прежнего владельца гардероба».',{pace:true}),
   P('guest','Гость у колонны',14,17,'bodycoat','«Здесь тихо только после последней песни. Ради этого и прихожу».',{pace:true})
  ],
  cistern34:[
   P('barrels','Ящики с пломбами',19,7,null,'На ручках сургучные печати Тургеневской, а на пломбах написано «резерв на случай перебоя».',{featured:true}),
   P('lock','Оператор у вентиля',13,11,'medrival31','«Кран работает. Спросите лучше, кто велел сварить новую задвижку».',{featured:true}),
   P('pipes','Краны старой магистрали',9,8,null,'На синей трубе старые буквы «ТУРГ», на красной свежие стрелки в сторону рынка.',{featured:true})
  ]
 };
 const info=Object.fromEntries(ids.map(z=>{const [name,tag,blurb]=def[z];return [z,{name,tag,blurb,actions:[]}];}));
 const hours=s=>(Math.floor(s.minute||0)%1440+1440)%1440;
 const late=s=>hours(s)>=1100||hours(s)<420;
 const count=v=>Number.isSafeInteger(v)&&v>0?v:0;
 const stock={
  food:{water:[4,3,7],bread:[3,2,7],vodka:[6,5,4],rag:[5,4,3],medkit:[11,8,2]},
  arms:{pistol:[24,21,1],rounds:[3,2,12],carbine:[49,43,1],cartridges:[4,3,10],knife:[8,7,3]},
  armor:{coat:[10,8,2],raiderjacket:[17,14,2],vest:[35,30,1]},
  bar:{water:[5,4,5],vodka:[7,6,5]}
 };
 const accepted={water:1,bread:1,vodka:2,rag:2,medkit:5,knife:4,pistol:11,carbine:20,scatter:18,rounds:1,cartridges:2,buckshot:1,coat:3,raiderjacket:6,vest:13};
 const m=s=>s.hub34??={marks:0,coins:0,pulls:0,rotation:0,baseStock:{}};
 function migrate(s){
  if(!s.hub34||typeof s.hub34!=='object'||Array.isArray(s.hub34))s.hub34={};
  const v=m(s);for(const k of ['marks','coins','pulls','rotation','lastVisit'])v[k]=count(v[k]);
  if(!v.baseStock||typeof v.baseStock!=='object'||Array.isArray(v.baseStock))v.baseStock={};
 }
 function points(s){
  const r=m(s);
  return (residents[s.zone]||[]).flatMap(p=>{
   if(p.shift&&(late(s)!==(p.shift==='late')))return [];
   if(p.queue&&r.outcome==='public')return [{...p,x:p.x+5,y:p.y+3}];
   return [p];
  });
 }
 const fixtures=s=>({
  turg34:[[13,4,'propsign',55],[18,12,'propcrates',34],[9,9,'propmedkit',27],[9,10,'propsuitcase',28],[11,8,'propcrates',40],[17,8,'propmedkit',35],
   [9,15,'propsuitcase',33],[13,13,'propcrates',38],...(m(s).outcome==='public'?[[21,10,'supplyclosed',34],[22,10,'supplyclosed',28]]:[])],
  market34:[[7,13,'propcrates',42],[7,14,'supplyclosed',29],[10,9,'propsuitcase',28],[16,8,'propsuitcase',32],[17,8,'propcrates',37],[17,13,'propradiobox',29]],
  sret34:[[19,11,'propcrates',33],[20,10,'propsuitcase',27],[8,9,'propradiobox',37],[18,7,'propcrates',42]],
  club34:[[6,13,'propsuitcase',27],[12,8,'propradiobox',32],[20,10,'propcrates',35]],
  cistern34:[[19,7,'supplyclosed',49],[19,8,'supplyclosed',42],[20,7,'propcrates',48],[9,8,'propvalve',52],[12,11,'propradiobox',36]]
 }[s.zone]||[]);
 let maskKey='',mask=new Set();
 function blocked(s,x,y){
  const key=s.zone+'/'+late(s)+'/'+m(s).outcome;
  if(key!==maskKey){
   maskKey=key;
   mask=new Set([...points(s).filter(p=>!p.pace).map(p=>p.x+','+p.y), ...fixtures(s).map(([i,j])=>i+','+j)]);
  }
  return mask.has(x+','+y);
 }
 const primary=s=>points(s).filter(p=>p.featured);
 const person=(s,id)=>points(s).find(p=>p.a===id)||null;
 const neighbor=(s,p)=>p&&Math.abs(s.x-p.x)+Math.abs(s.y-p.y)<=1;
 function allowed(s,z){if(!starts(s))return false;if(z==='cistern34')return !!(m(s).clue==='ledger'||m(s).porter||m(s).outcome);return active(z);}
 const enabled=(s,id)=>active(s.zone)&&s.hp>0&&!s.onMap&&!s.enemy&&neighbor(s,person(s,id));
 function interact(s,id){
  if(!enabled(s,id))return null;
  const r=m(s),p=person(s,id);
  if(p.id==='chief'){
   if(!r.welcome)r.welcome=true;
   r.brief=true;
  }
  if(p.id==='porter'&&r.brief)r.porter=true;
  if(p.id==='bookkeeper'&&r.brief)r.clue='ledger';
  if(p.id==='barrels'&&r.brief)r.proof=true;
  if(p.id==='medic'&&r.recordQuest==='asked')r.recordQuest='found';
  if(p.id==='dealer'&&!r.coinsGiven){r.coinsGiven=true;r.coins=6;}
  r.lastVisit=Math.floor(s.minute||0);
  return p;
 }
 const nice=(id)=>companions.find(v=>v.id===id)||null;
 function tip(s){
  const r=m(s);
  if(r.outcome)return (r.outcome==='public'?'Воду вернули в жилой зал.':'Новая поставка приходит через барахолку.')+' Следующая заявка: Красные Ворота.';
  if(!r.brief)return 'Найди смотрителя Глеба на Тургеневской.';
  if(r.proof)return 'Вернись к Глебу и реши, кому достанутся канистры.';
  if(r.clue||r.porter)return 'Проверь пломбы в нижнем коллекторе. Вход с барахолки.';
  return 'Спроси носильщика или проверь журнал у кладовщика на Чистых прудах.';
 }
 const stockDay=s=>Math.floor((s.minute||0)/1440);
 function prices(s,id,k){
  const v=stock[id]?.[k];if(!v)return null;
  const [clean,publicPrice,cap]=v, r=m(s),key=id+'/'+k;
  const day=stockDay(s), data=r.baseStock[key];
  const n=data?.day===day?Math.max(0,cap-count(data.sold)):cap;
  return {price:r.outcome==='public'?publicPrice:clean,n,day,key};
 }
 const sell=(s,k)=>count(s.inventory?.[k])>+(s.hand===k||s.body===k||s.reserveHand===k)?accepted[k]||0:0;
 function transact(s,talk,key,string){
  if(!enabled(s,talk))return null;
  const id=person(s,talk).id,r=m(s);
  if(key==='buy'){
   const v=prices(s,id,string);if(!v||!v.n||r.marks<v.price)return null;
   const old=r.baseStock[v.key];r.baseStock[v.key]={day:v.day,sold:(old?.day===v.day?count(old.sold):0)+1};
   r.marks-=v.price;s.inventory[string]=count(s.inventory[string])+1;
   return 'bought';
  }
  if(key==='sell'&&id==='runner'){
   const cost=sell(s,string);if(!cost)return null;
   s.inventory[string]--;r.marks+=cost;return 'sold';
  }
  if(key==='tri'&&id==='chief'&&r.proof&&!r.outcome&&['public','market'].includes(string)){
   r.outcome=string;r.marks+=string==='public'?15:22;return 'resolved';
  }
  if(key==='shift'&&id==='rest'){
   const next=late(s)?(hours(s)>=1100?1440+480-hours(s):480-hours(s)):1160-hours(s);
   s.minute+=next;return 'waited';
  }
  if(key==='dice'&&id==='dealer'&&r.coins>0){
   const sum=2+Math.floor(Math.random()*6)+Math.floor(Math.random()*6);
   r.coins=Math.min(24,r.coins-1+(sum===7||sum===11?3:0));r.pulls++;r.dice=sum;return 'played';
  }
  if(key==='record'&&id==='stage'){
   if(!r.recordQuest&&string==='ask'){r.recordQuest='asked';return 'recordAsked';}
   if(r.recordQuest==='found'&&['hall','air'].includes(string)){
    r.recordQuest=string;r.marks+=6;return 'recordDone';
   }
  }
  if(key==='music'&&['bar','stage','madam'].includes(id)&&['slow','fast'].includes(string)){r.music=string;return 'music';}
  if(key==='adult'&&id==='madam'&&string==='yes'){r.adultOptIn=true;return 'opted';}
  if(key==='adult'&&id==='madam'&&string==='no'){delete r.adultOptIn;return 'opted';}
  if(key==='leave'&&id==='madam'){r.visitNotice='';return 'dismissed';}
  const adult=nice(id);
  if(key==='private'&&r.adultOptIn&&adult&&string==='yes'&&r.marks>=adult.price){
   r.marks-=adult.price;s.minute+=30;
   r.visitNotice='Свет в зале погас. Когда ты вернулся, на старом проигрывателе уже ставили следующую пластинку.';
   return 'fade';
  }
  return null;
 }
 return {info,layout,bounds,floor,spawn,gates,ids,fixtures,blocked,active,starts,allowed,late,points,primary,person,enabled,interact,tip,migrate,m,prices,sell,stock,accepted,companions,nice,transact};
})();
