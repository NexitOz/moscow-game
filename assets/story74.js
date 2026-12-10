'use strict';
// Side story at the surface of Sviblovo. No dependency on the main bunker quest.
const Story74=(()=>{
 const locale={
  'Эхо на лестнице':'Echo on the Stairwell',
  'Свиблово / Эхо на лестнице':'Sviblovo / Echo on the Stairwell',
  'Одиннадцатиэтажный дом':'Eleven-storey block',
  'Свежие следы лап':'Fresh paw prints',
  'Свежие следы лап тянутся от двора к лестнице.':'Fresh paw prints lead from the courtyard to the stairs.',
  'Ты прошёл все одиннадцать этажей.':'You explored all eleven floors.',
  'Ищи Шороха у синей двери на седьмом этаже.':'Look for Shorokh at the blue door on the seventh floor.',
  'Корм лежит на четвёртом этаже. Шорох ждёт у синей двери.':'The food is on the fourth floor. Shorokh is waiting by the blue door.',
  'Шорох с тобой. На последнем этаже осталась запись механика.':'Shorokh is with you. The mechanic left a note on the top floor.',
  'Ты нашёл запись о биочелюсти. Самого модуля в доме нет.':'You found a note about the bio-jaw. The module is not in this building.',
  'Пакет сухого корма':'Bag of dry dog food','Еда для Шороха.':'Food for Shorokh.',
  'Шорох':'Shorokh','Пёс-спутник':'Canine companion','Спутник':'Companion',
  'Идёт с тобой':'Following you','Ждёт на месте':'Waiting here','Ждёт в другой локации':'Waiting in another location',
  'Биочелюсть':'Bio-jaw','Биочелюсть · пустой слот':'Bio-jaw · empty slot',
  'Биочелюсть · установлена':'Bio-jaw · equipped',
  'Биочелюсть с электрическим зарядом':'Bio-jaw with an electric charge',
  'Пока недоступна. Сам модуль появится в более поздней главе.':'Unavailable for now. The module will appear in a later chapter.',
  'На последнем этаже нашли запись о модуле. В этом доме его нет.':'A note about the module was found upstairs. The module is not in this building.',
  'Шорох помогает, когда противник близко и к нему есть проход. До одного укуса за конец твоего хода.':'Shorokh helps when an enemy is close and there is a clear path. Up to one bite when you end your turn.',
  'Шорох не участвует, пока ждёт.':'Shorokh does not fight while waiting.',
  'Оставить здесь':'Wait here','Позвать с собой':'Come with me','Покормить Шороха':'Feed Shorokh',
  'Сначала поищи пакет сухого корма на четвёртом этаже.':'First look for a bag of dry dog food on the fourth floor.',
  'Он позволяет разглядеть ошейник, но остаётся у стены.':'He lets you see his collar but stays by the wall.',
  'Пёс ждёт, пока ты отойдёшь от миски.':'The dog waits for you to step away from the bowl.',
  'Спросить о доме наверху':'Ask about the building upstairs',
  'С улицы сверни направо от спуска. Старый дом легко узнать: у входа до сих пор кто-то отряхивает пыль с коврика. Только это не человек.':'On the surface, turn right from the stairs. You’ll recognise the old building: someone still shakes dust off the doormat. Only it isn’t a person.',
  'Марта рассказала про следы у дома на поверхности.':'Marta mentioned tracks by the building above ground.',
  'Профили героев пока для будущих глав.':'Other character profiles are planned for future chapters.',
  'Пошаговая схватка на площадке. Шорох поможет, если успеет подойти.':'Turn-based fight on the landing. Shorokh can help if he can get close enough.',
  'Шорох · спутник':'Shorokh · companion',
  'Пошаговая схватка на площадке.':'Turn-based fight on the landing.',
  'ДВОР':'COURTYARD',
  'В бою Шорох слушает тебя, но до цели ему нужен проход.':'Shorokh listens to you in a fight, but needs a route to the target.',
  'Осмотреть следы':'Inspect the tracks','Выбрать обход':'Take the far route','Вступить в бой':'Start the fight',
  'Крыса под плитой':'Rat under the slab','Мутировавшая крыса':'Mutant rat',
  'Крыса больше не шевелится. Лестница свободна.':'The rat is no longer moving. The stairs are clear.',
  'Сюда можно вернуться позже. Дом не перекрывает путь в метро.':'You can return later. The metro remains accessible.',
  'Не с кем идти.':'No companion has joined you yet.',
  'Ты опускаешься на корточки и даёшь псу самому подойти. На ошейнике затёртое имя: «Шорох».':'You crouch and let the dog come to you. A name is worn into his collar: “Shorokh.”',
  'Шорох перестал пятиться. Теперь он следит за твоими руками.':'Shorokh stops backing away. He watches your hands now.',
  'Шорох голоден. В доме можно поискать корм.':'Shorokh is hungry. Search the building for food.',
  'Ты кладёшь корм на пол и отступаешь. Шорох доедает, трогает носом твою ладонь и идёт следом.':'You set the food down and step back. Shorokh finishes it, nudges your hand, and follows.',
  'Здесь Шороху негде остаться. Найди свободное место рядом.':'There is no room for Shorokh to wait here. Find an open spot nearby.',
  'Шорох устраивается на месте и ждёт тебя.':'Shorokh settles down and waits for you.',
  'Подойди к Шороху, чтобы снова позвать его с собой.':'Go to Shorokh to ask him to follow you again.',
  'Ты окликаешь Шороха. Он встряхивается и пристраивается рядом.':'You call to Shorokh. He shakes himself off and falls in beside you.',
  'Слот «Биочелюсть» пока недоступен.':'The bio-jaw slot is not available yet.',
  'Биочелюсть установлена. Заряд помогает сбить противника с равновесия.':'Bio-jaw equipped. The charge can unbalance an enemy.'
 };
 function translation(s){
  if(Object.hasOwn(locale,s))return locale[s];
  if(House74.en&&Object.hasOwn(House74.en,s))return House74.en[s];
  const floor=/^(↑ |↓ )?(\d+) этаж$/u.exec(s);if(floor)return (floor[1]||'')+'Floor '+floor[2];
  const floors=/^Этажи: (\d+) из 11$/u.exec(s);if(floors)return 'Floors explored: '+floors[1]+'/11';
  const bite=/^Шорох хватает противника за ногу: (\d+) урона\.$/u.exec(s);if(bite)return 'Shorokh bites the enemy’s leg for '+bite[1]+' damage.';
  const zap=/^Шорох хватает цель: (\d+) урона; разряд сбивает её с равновесия\.$/u.exec(s);if(zap)return 'Shorokh deals '+zap[1]+' damage and unbalances the enemy with a pulse.';
  return null;
 }
 function points(s){
  const local=House74.points(s).filter(p=>p.a!=='house74-dog'||Hound74.atKennel(s));
  const dog=Hound74.waitingPoint(s);
  if(dog)local.push({...dog,a:'hound74-waiting',n:Hound74.name,prop:'dog',kind:'hound74'});
  return local;
 }
 function goal(s){
  if(s.house74?.jawLead)return 'Ты нашёл запись о биочелюсти. Самого модуля в доме нет.';
  if(Hound74.inspect(s).mode!=='stray')return 'Шорох с тобой. На последнем этаже осталась запись механика.';
  if(s.hound74?.met&&!s.inventory.houndfood)return 'Корм лежит на четвёртом этаже. Шорох ждёт у синей двери.';
  return 'Ищи Шороха у синей двери на седьмом этаже.';
 }
 function foe(s){
  if(s.house74?.foeDown)return null;
  const p=House74.points(s).find(p=>p.a==='house74-foe');
  return p?{id:'house-rat74',flag:'house74FoeDown',name:p.n,x:p.x,y:p.y,hp:14}:null;
 }
 function crew(s,B,A){
  const d=Hound74.inspect(s);if(d.mode==='stray')return '';
  const wait=d.mode==='waiting',here=wait&&d.position?.zone===s.zone,free=!!s.hp&&!s.enemy&&!s.onMap;
  const place=wait?(here?'Ждёт на месте':'Ждёт в другой локации'):'Идёт с тобой';
  const equipment=d.slot.equipped?'Биочелюсть · установлена':'Биочелюсть · пустой слот';
  const hint=s.house74?.jawLead?'На последнем этаже нашли запись о модуле. В этом доме его нет.':'Пока недоступна. Сам модуль появится в более поздней главе.';
  const actions=[];
  if(wait&&here)actions.push(B('Позвать с собой','act:hound74-waiting','primary',!free));
  if(!wait)actions.push(B('Оставить здесь','hound74:wait','',!free));
  if(!d.slot.locked&&!d.slot.equipped)actions.push(B('Биочелюсть с электрическим зарядом','hound74:equip','primary',!free));
  return '<section class="hound74-card"><img class="hound74-portrait" src="art/hound74.webp" alt=""><small class="tag">Пёс-спутник</small><h3>'+d.name+'</h3><b>'+place+'</b><p>'+(wait?'Шорох не участвует, пока ждёт.':'Шорох помогает, когда противник близко и к нему есть проход. До одного укуса за конец твоего хода.')+'</p><div class="hound74-equipment"><strong>'+equipment+'</strong>'+(!d.slot.equipped?'<p>'+hint+'</p>':'')+'</div>'+A(actions)+'</section>';
 }
 return Object.freeze({translation,points,goal,foe,crew});
})();
