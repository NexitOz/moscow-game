'use strict';
// Fictional 2041 panel block, above ground near the existing Sviblovo exit.
const House74=(()=>{
 const ids=Object.freeze(Array.from({length:11},(_,i)=>'house74-'+String(i+1).padStart(2,'0')));
 const floorNo=z=>ids.indexOf(z)+1;
 const active=z=>floorNo(z)>0;
 const title='Эхо на лестнице',street='surfacesviblovo';
 const layout=Object.freeze({w:1440,h:840,ox:720,oy:277,dx:65,dy:31,cols:9,rows:9,mini:[140,205,1160,610]});
 const bounds=()=>({minX:0,maxX:8,minY:0,maxY:8});
 const floor=(z,x,y)=>active(z)&&x>=-.44&&x<=8.44&&y>=-.44&&y<=8.44;
 const point=(x,y)=>[layout.ox+(x-y)*layout.dx,layout.oy+(x+y)*layout.dy];
 const ground=(z,u,v)=>{
  const a=(u-layout.ox)/layout.dx,b=(v-layout.oy)/layout.dy;
  return floor(z,(a+b)*.5,(b-a)*.5);
 };
 const corners=[[-.44,-.44],[8.44,-.44],[8.44,8.44],[-.44,8.44]];
 function trace(g,z){
  g.beginPath();
  if(!active(z))return;
  const [a,...rest]=corners.map(([x,y])=>point(x,y));
  g.moveTo(...a);for(const q of rest)g.lineTo(...q);g.closePath();
 }
 const down=[1,6],up=[7,1],fromBelow=[2,5],fromAbove=[6,2];
 const entranceName='Двор · заброшенная многоэтажка';
 const surfaceGate=Object.freeze({a:'go:'+ids[0],x:10,y:0,n:entranceName,kind:'local',light46:true,cells:[[9,0],[10,1]]});
 const stairs=(a,[x,y],n,dir)=>{
  const [u,v]=point(x,y);
  return Object.freeze({a,x,y,n,kind:'local',light46:true,sx:u,sy:v-24,stair74:dir,
   cells:dir==='up'?[[x-1,y],[x,y+1]]:[[x+1,y],[x,y-1]]});
 };
 const gates=Object.freeze(Object.fromEntries(ids.map((z,i)=>{
  const q=[stairs('go:'+(ids[i-1]??street),down,i===0?'Во двор Свиблова':'↓ '+i+' этаж','down')];
  if(i<10)q.push(stairs('go:'+ids[i+1],up,'↑ '+(i+2)+' этаж','up'));
  return [z,q];
 })));
 const spawn=Object.freeze(Object.fromEntries(ids.flatMap((z,i)=>{
  const p=[[z+':'+(ids[i-1]??street),fromBelow]];
  if(i<10)p.push([z+':'+ids[i+1],fromAbove]);
  if(i===0)p.push([street+':'+z,[9,1]]);
  return p;
 })));
 const f=(id,n,x,y,prop,log,en,supplies=null)=>({a:'house74-'+id,n,x,y,prop,kind:prop,log,en,supplies});
 const floors=[
  {name:'Домофон',theme:'lobby',clue:f('mail','Щиток консьержки',3,2,'desk','В журнале дежурств пожелтевшая строчка: «Если Шорох опять уйдёт, ищите у синей двери». Ниже след грязной лапы.','The duty book has one faded line: “If Shorokh slips out again, look for the blue door.” A muddy paw print stains the page.'),
   note:'За домофоном давно никто не отвечает. На пыльном полу следы лап ведут вверх.',en:'The entry phone has been silent for years. Paw prints in the dust lead upstairs.',props:[[2,1,'rubble'],[5,3,'bench'],[7,6,'crate']]},
  {name:'Семейный',theme:'family',clue:f('portrait','Рамка с фотографией',2,3,'frame','У девочки на руках щенок. С обратной стороны: «Перестал лаять, когда услышал грозу. Мама постелила ему у синей двери».','A girl holds a puppy. On the back: “He stopped barking when the storm started. Mum made him a bed at the blue door.”'),
   note:'На стене висит детский ростомер. Последняя отметка сделана в день тревоги.',en:'A child’s height chart still hangs on the wall. The last mark was made on alarm day.',props:[[1,2,'cabinet'],[4,4,'rug'],[6,6,'bench']]},
  {name:'Затопленный',theme:'water',clue:f('tap','Чистая бутылка у трубы',2,4,'bottle','Из перекрытия всё ещё капает вода. Под трубой кто-то оставил запечатанную бутылку.','Water still drips from the ceiling. Someone left a sealed bottle under the pipe.',{water:1}),
   note:'Разбитая труба затопила квартиры. Вода на лестничной площадке потемнела.',en:'A burst pipe flooded the flats. Dark water has collected on the landing.',props:[[3,3,'pool'],[5,2,'pool'],[6,6,'rubble']]},
  {name:'Кладовая',theme:'pantry',clue:f('food','Пакет сухого корма',3,3,'food','В шкафу целый пакет сухого корма. Кто-то карандашом подписал: «Шороху».','The cabinet holds an unopened bag of dry dog food. “For Shorokh,” someone wrote in pencil.',{houndfood:1}),
   note:'Кладовая пережила сырость лучше квартир. Между банками виден пакет с рыжим псом.',en:'The pantry stayed drier than the flats. A bag with a ginger dog on it stands between the jars.',props:[[2,1,'shelves'],[5,3,'crate'],[6,6,'cabinet']]},
  {name:'Мастерская',theme:'work',clue:f('tools','План жильца-механика',2,3,'tools','На чертеже две стрелки: «Синий тамбур — убежище. Вход приоткрыт». На столе остался чистый бинт.','The drawing has two arrows: “Blue vestibule — shelter. Door ajar.” A clean bandage remains on the table.',{rag:1}),
   note:'Квартира механика. На верстаке отпечаталась ладонь, под ней лежит план дома.',en:'The mechanic’s flat. A handprint marks the bench; a floor plan lies beneath it.',props:[[2,1,'desk'],[5,4,'crate'],[6,6,'bench']]},
  {name:'Питомник',theme:'nest',clue:f('chain','Пустая миска',3,2,'bowl','Пустая миска так чисто вылизана, что блестит. Отсюда в пыли только одна цепочка свежих следов — наверх.','The bowl is licked clean. A single fresh trail of paw prints heads upstairs.'),
   note:'Под окном лежат одеяла. Сквозняк гоняет по площадке пустую миску.',en:'Blankets lie under the window. A draft nudges an empty bowl across the landing.',props:[[2,1,'rug'],[5,3,'cabinet'],[5,6,'rubble']]},
  {name:'Синяя дверь',theme:'blue',clue:f('dog','Шорох',4,3,'dog','У синей двери сидит пёс. Он отодвигается, но не убегает. Положи корм на пол и дай ему подойти самому.','A dog stands by the blue door. He backs away, but does not flee. Set the food down and let him come to you.'),
   note:'У синей двери скребут когти. Когда ты останавливаешься, звук тоже затихает.',en:'Claws scrape at the blue door. When you stop moving, the sound stops too.',props:[[2,1,'blue'],[2,4,'rug'],[5,6,'cabinet']]},
  {name:'Пункт первой помощи',theme:'aid',clue:f('bandage','Аптечный футляр',3,3,'med','На футляре от руки: «Взять, если нужно». Внутри перевязочный пакет.','A handwritten note on the case says “Take if needed.” A field dressing is still inside.',{medkit:1}),
   note:'Жильцы устроили здесь медпункт. Бумажные бирки до сих пор висят над полками.',en:'The residents made a first-aid post here. Paper tags still hang above the shelves.',props:[[2,1,'shelves'],[4,4,'bench'],[6,6,'cabinet']]},
  {name:'Осевшие плиты',theme:'crack',clue:f('foe','Мутировавшая крыса',4,4,'foe','Между плитами ворочается крупная крыса. Её можно обойти вдоль дальней стены или вступить в бой.','A large rat shifts between the slabs. Skirt it along the far wall, or start a fight.'),
   note:'Опустившаяся плита раздавила дверь. Под ней скребётся крыса. Дальняя стена свободна.',en:'A collapsed slab crushed a door. A rat scratches beneath it. The far wall is clear.',props:[[2,2,'rubble'],[5,3,'rubble'],[6,6,'crate']]},
  {name:'Радиокружок',theme:'radio',clue:f('radio','Кассета у приёмника',2,3,'radio','На кассете мужской голос: «Если устанет, не тащи его дальше. Он идёт за своим, а не для того, чтобы драться».','A man on the tape says: “If he’s tired, don’t drag him on. He follows his person, not a fight.”'),
   note:'Антенна обломана вровень с окном. В магнитофоне ещё осталась кассета.',en:'The antenna has snapped at the window. A cassette is still inside the recorder.',props:[[2,1,'desk'],[5,4,'shelves'],[6,6,'crate']]},
  {name:'Смотровая',theme:'roof',clue:f('jaw-note','Запись о биочелюсти',5,4,'tools','В журнале механика описана биочелюсть с импульсным зарядом. На полях: «Сам модуль увезли. Зацепка для дальнейшего поиска». Здесь оборудование не найти.','The mechanic’s notebook describes a bio-jaw with a pulse charge. A margin note says: “The module was taken away.” It is not in this building.'),
   note:'Из последнего окна видно метро. На столе механика остался последний лист журнала.',en:'The station is visible through the last window. The mechanic’s final notebook page lies on the table.',props:[[2,1,'radio'],[3,3,'pool'],[5,5,'desk']]},
 ];
 // Each floor retains a small architectural footprint; low obstacles
 // are separate from walkable marks. Passage cells and spawns stay open.
 const features=[
  [[4,1,'partition'],[5,1,'mailboxes'],[2,7,'desk']],
  [[3,5,'sofa'],[4,2,'partition'],[5,2,'partition'],[5,5,'frame']],
  [[1,3,'pipe'],[3,5,'pool'],[4,5,'pool'],[4,6,'pool'],[5,6,'pool'],[4,3,'rubble']],
  [[1,3,'shelves'],[2,2,'shelves'],[5,5,'crate'],[5,6,'shelves']],
  [[2,2,'tools'],[4,2,'partition'],[5,2,'partition'],[3,5,'desk']],
  [[2,3,'bed'],[3,4,'bed'],[4,5,'rug'],[5,5,'bowl']],
  [[3,2,'partition'],[4,2,'sidedoor'],[5,2,'partition'],[2,2,'shelves']],
  [[2,3,'bed'],[4,2,'curtain'],[5,2,'curtain'],[5,5,'med'],[5,6,'med']],
  [[3,2,'slab'],[4,2,'slab'],[5,2,'slab'],[6,4,'rubble'],[6,5,'slab']],
  [[3,2,'radio'],[3,4,'desk'],[4,2,'antenna'],[4,5,'cabinet']],
  [[2,2,'rubble'],[4,2,'antenna'],[5,2,'partition'],[6,3,'crate']]
 ];
 for(const [i,p] of floors.entries())p.props.push(...features[i]);
 const enFloor=['Entry Phone','Family Landing','Flooded Landing','Pantry','Workshop','Dog’s Corner','Blue Door','First-Aid Post','Collapsed Slabs','Radio Club','Lookout'];
 const enClue=['Caretaker’s Duty Board','Framed Photograph','Bottle Beside the Pipe','Bag of Dry Dog Food','Mechanic’s Floor Plan','Empty Bowl','Shorokh','First-Aid Case','Mutated Rat','Cassette by the Receiver','Bio-Jaw Notes'];
 const obstacles=Object.freeze(Object.fromEntries(ids.map((id,i)=>[id,Object.freeze(floors[i].props.filter(([,,t])=>!['pool','rug','blue','bowl','frame','pipe','med','tools'].includes(t)).map(([x,y,prop])=>Object.freeze({x,y,prop,kind:['rubble','shelves','cabinet','partition','mailboxes','sofa','bed','sidedoor','curtain','slab'].includes(prop)?'solid':'cover'})))])));
 const info=Object.freeze(Object.fromEntries(ids.map((z,i)=>{
  const p=floors[i],number=i+1;
  return [z,Object.freeze({name:number+' этаж · '+p.name,tag:'СВИБЛОВО / '+title.toUpperCase(),blurb:p.note,actions:[[p.clue.a,p.clue.n]]})];
 })));
 const en=Object.freeze(Object.fromEntries([
  [title,'Echo on the Stairs'],['СВИБЛОВО / '+title.toUpperCase(),'SVIBLOVO / ECHO ON THE STAIRS'],
  [entranceName,'Courtyard · Abandoned apartment block'],
  ['Во двор Свиблова','Back to the Sviblovo courtyard'],
  ['Пустой шкаф','Empty cupboard'],['Пустой аптечный футляр','Empty first-aid case'],['Место под трубой','Spot under the pipe'],
  ['Здесь уже ничего не осталось.','Nothing remains here.'],
  ...ids.flatMap((id,i)=>[
   [info[id].name,'Floor '+(i+1)+' · '+enFloor[i]],
   [info[id].blurb,floors[i].en],[floors[i].clue.n,enClue[i]],[floors[i].clue.log,floors[i].clue.en],
   ...gates[id].filter(p=>p.stair74==='up'||i>0).map(p=>[p.n,p.stair74==='up'?'↑ Floor '+(i+2):'↓ Floor '+i])
  ])
 ]));
 function state(s){
  if(!s.house74||typeof s.house74!=='object'||Array.isArray(s.house74))s.house74={};
  if(!s.house74.seen||typeof s.house74.seen!=='object'||Array.isArray(s.house74.seen))s.house74.seen={};
  if(!s.house74.read||typeof s.house74.read!=='object'||Array.isArray(s.house74.read))s.house74.read={};
  return s.house74;
 }
 function enter(s,z=s.zone){
  const n=floorNo(z);
  if(!n)return null;
  const h=state(s),first=!h.seen[n];
  h.seen[n]=true;
  return {floor:n,first,total:ids.length,seen:Object.keys(h.seen).length};
 }
 function points(s){
  const n=floorNo(s.zone);
  if(!n)return [];
  const p=floors[n-1].clue;
  if((p.a==='house74-dog'&&s.hound74?.recruited)||(p.a==='house74-foe'&&s.house74?.foeDown))return [];
  if(p.supplies&&s.house74?.read?.[p.a])return [{...p,n:p.a==='house74-food'?'Пустой шкаф':p.a==='house74-bandage'?'Пустой аптечный футляр':'Место под трубой'}];
  return [p];
 }
 function inspect(s,a){
  const p=points(s).find(q=>q.a===a);if(!p)return null;
  const h=state(s),first=!h.read[a];
  h.read[a]=true;
  if(a==='house74-jaw-note')h.jawLead=true;
  const taken=p.supplies&&!first;
  return {log:taken?'Здесь уже ничего не осталось.':p.log,en:taken?'Nothing remains here.':p.en,
   ...(first&&p.supplies?{supplies:{...p.supplies}}:{}),
   ...(first&&a==='house74-jaw-note'?{quest:'jaw-lead'}:first&&a==='house74-mail'?{quest:'find-shorokh'}:{})};
 }
 return Object.freeze({ids,active,floorNo,title,street,layout,bounds,floor,ground,trace,point,entranceName,surfaceGate,gates,spawn,obstacles,info,floors,en,points,inspect,enter});
})();
if(typeof module==='object'&&module.exports)module.exports=House74;
