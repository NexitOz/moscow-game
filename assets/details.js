'use strict';
// Hand-placed props and short stories for seven existing locations.
const Dressing=Object.freeze({
 surfaceprospekt:[],surfacevdnh:[],surfacebotanic:[],surfacesviblovo:[],surfacebabush:[],
 draincache:[],railcache:[],raiderden:[],
 sviblovo:[
  {id:'sorttag',sprite:'dispatch',x:579,y:555,h:27,tx:4,ty:5,label:'Бирка приёмки',note:'На бирке: «Слесарям: не плавить бронзовые номерки, даже если подвели сроки». Ниже простая подпись Марты.'}
 ],
 babush:[
  {id:'floodmark',sprite:'sign',x:885,y:474,h:31,tx:5,ty:1,label:'Отметки воды',note:'Три полоски краски. Самая высокая поставлена карандашом, до неё теперь не достать с настила.'}
 ],
 roadyard:[{sprite:'puddle',x:630,y:685,h:29,flat:true},{sprite:'crates',x:298,y:539,h:34}],
 railtunnel:[{sprite:'puddle',x:697,y:710,h:29,flat:true},{sprite:'radiobox',x:356,y:540,h:37,pallet:true}],
 square:[
  {id:'clockticket',sprite:'dispatch',x:273,y:256,h:22,tx:-3,ty:2,label:'Последний билет',note:'Москва — Ярославль. На обороте нацарапано: «Смотри под часами, если потеряемся». Часы застыли. На камне под ними ещё виден выцветший крестик.'},
  {id:'luggage',sprite:'suitcase',x:350,y:405,h:44,tx:1,ty:4,label:'Чемодан без хозяина',note:'Бирка на ручке: «Ярославль, вагон 8». Детский шарф зажат в замке. Чемодан был собран в спешке, но его так и не забрали.'},
  {sprite:'puddle',x:683,y:539,h:21,flat:true},{sprite:'puddle',x:455,y:574,h:18,flat:true}
 ],
 station:[
  {id:'board',sprite:'sign',x:299,y:419,h:60,tx:1,ty:5,label:'Табличка дежурных',note:'На обороте таблички, раньше стоявшей у колонны, насечки: «24 — фонари. 25 — воду не раздавать. 26 — дежурит Ира». Дальше пусто.'},
  {sprite:'crates',x:817,y:468,h:58}
 ],
 service:[
  {id:'gauge',sprite:'valve',x:806,y:408,h:53,tx:7,ty:1,label:'Старый манометр',note:'На стекле красная черта, выведенная лаком. Ниже неё труба дрожит. Кто-то оставил отметку, чтобы дежурный мог увидеть падение давления даже при аварийном свете.',after:'Стрелка опять держится над красной чертой. На корпусе белой краской: «Вода в зал».',flag:'valve'},
  {sprite:'puddle',x:363,y:480,h:21,flat:true}
 ],
 relay:[
  {id:'logbook',sprite:'dispatch',x:662,y:443,h:32,mount:31,tx:4,ty:1,label:'Журнал переговоров',note:'Строка перед последней: «Проспект Мира просит не выключать приём». Дальше тянется карандашная полоса, словно дежурного позвали посреди слова.'},
  {sprite:'radiobox',x:795,y:446,h:41,pallet:true}
 ],
 yard:[
  {id:'wagonwest',sprite:'suitcase',x:175,y:343,h:28,tx:-2,ty:5,label:'Сумка путейца',note:'Внутри мокрые рукавицы. На бирке к ключу: «Крайний проход. Не запирать даже на ночь».'},
  {id:'yardpack',sprite:'crates',x:322,y:407,h:58,tx:1,ty:4,label:'Ящики перегонщиков',note:'Несмазанные стропы. На крышке три отметки мелом: «еда», «перевязки», «домой». Последнее слово написано поверх прежнего назначения.'},
  {sprite:'puddle',x:620,y:538,h:17,flat:true}
 ],
 prospekt:[
  {id:'bedside',sprite:'medkit',x:283,y:396,h:50,tx:0,ty:5,label:'Вещи у койки',note:'Скрученный плед, пустая кружка и фотография у Аптекарского огорода. Вера положила всё так, чтобы человек мог дотянуться не вставая.'},
  {sprite:'radiobox',x:741,y:441,h:43}
 ],
 botanic:[
  {id:'bronzeleaf',sprite:'sign',x:708,y:530,h:42,tx:6,ty:5,label:'Бронзовый лист',note:'На обороте пластинки выбито: «Не путать проверку с подтверждением. Голос сквозь помехи может повторить автомат, бумажная строка — нет».'},
  {sprite:'puddle',x:520,y:693,h:31,flat:true},{sprite:'puddle',x:966,y:736,h:43,flat:true},
  {sprite:'radiobox',x:1097,y:724,h:49,mount:31},{sprite:'crates',x:451,y:570,h:57}
 ],
 depot:[
  {id:'anneal',sprite:'sign',x:1731,y:638,h:40,tx:17,ty:-2,label:'Дверь ангара',note:'На железке у ворот имена смены. После последнего имени стоит одна свежая отметка: «Вернулся. Остальных не видел».'},
  {id:'drainrim',sprite:'puddle',x:637,y:939,h:34,flat:true,tx:13,ty:16,label:'Кромка водоотвода',note:'У края нашли застрявшую щепку. Поток тянет её от ангара к ограде: по этому краю можно обойти двор, не выходя на открытый центр.'},
  {sprite:'puddle',x:387,y:699,h:38,flat:true},{sprite:'puddle',x:837,y:797,h:35,flat:true},{sprite:'puddle',x:1240,y:878,h:42,flat:true},
  {sprite:'dispatch',x:1195,y:575,h:35,mount:31},{sprite:'radiobox',x:1094,y:847,h:46,mount:38},
  {sprite:'medkit',x:464,y:563,h:55},{sprite:'crates',x:1427,y:684,h:51},{sprite:'radiobox',x:749,y:842,h:45,pallet:true}
 ],
 vdnh:[
  {sprite:'dispatch',x:467,y:448,h:32,mount:27},{sprite:'radiobox',x:691,y:492,h:40,mount:29},
  {sprite:'crates',x:210,y:364,h:55},{sprite:'puddle',x:493,y:545,h:17,flat:true}
 ],
 post:[
  {id:'dispatch',sprite:'radiobox',x:449,y:418,h:53,tx:2,ty:3,label:'Запасные приборы',note:'Два стрелочных прибора завёрнуты в одинаковые салфетки. На одной рука Дениса оставила пометку: «Живой. Не пускать на разбор».'},
  {sprite:'dispatch',x:731,y:452,h:31,mount:30}
 ]
});
