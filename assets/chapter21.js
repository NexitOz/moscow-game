'use strict';
// ВДНХ: fictional story only. Chapter 1 decisions remain untouched.
const Chapter21=(()=>{
 const title='Последний рейс';
 const lines=Object.freeze({
  story_warm:{actor:'nadya',text:'Проспект Мира не отвечает. Я вижу их лампы и знаю, что лазарет в тепле. А здесь трое ждут у развилки. Старый динамик зовёт их на последний рейс. Рельсы пустые. Проверь журнал: там Семёнов отмечал безопасный проход.'},
  story_air:{actor:'nadya',text:'Денис слышит нас. В лазарете, говорит, уже несут кровати к тёплым трубам. Здесь трое ждут у развилки. Старый динамик всё зовёт их на последний рейс. Сначала проверь журнал. Не хочу вести людей на голос, который не знает, что случилось.'},
  story_both:{actor:'nadya',text:'Денис на связи. Вера на связи тоже. В лазарете наконец тихо. Здесь обещают последний рейс. А поезда нет. У развилки трое. Посмотри, какой проход Семёнов записал перед уходом. Только после этого решим, как их вести.'},
  story_lights:{actor:'nadya',text:'Вижу все три фонаря. Дошли. У поворота оставлю дежурного с лампой. Остальные станции так и не услышат нас. Но эти трое уже здесь.'},
  story_radio:{actor:'nadya',text:'Трое на платформе. Денис подтвердил код. Его теперь знают и другие станции. Кто ещё записывал эфир, мы не знаем. Одного из нас оставлю у входа до утра.'},
  story_paired:{actor:'nadya',text:'Дошли все трое. Сигнал ушёл только Денису, а лампы вывели людей с развилки. Посмотри на последнюю строку журнала. Кто-то отметил аварийный этаж ещё до того, как включилось объявление.'}
 });
 const outcomes=Object.freeze({
  lights:{title:'Три фонаря',label:'Провести по лампам',hint:'Без передачи в эфир. Дежурный останется у поворота.',log:'Трое добрались до платформы по световым меткам. Надя оставила у поворота дежурного; эфир остался тихим.',xp:16},
  radio:{title:'Открытый эфир',label:'Передать проверенный код',hint:'Быстрее; ваш адрес услышат не только свои.',log:'Трое добрались до платформы. Код записали соседние станции; неизвестный слушатель не вышел на связь.',xp:16},
  paired:{title:'Свет в тишине',label:'Лампы и закрытый канал',hint:'Резерв держит метки и отдельную линию до Дениса.',log:'Трое добрались до платформы. Маршрут передан Денису по закрытой линии, общий эфир не выдал адрес.',xp:21}
 });
 const canEnter=s=>!!(s?.flags?.chapterReport&&['warm','air','both'].includes(s.chapterResolution));
 const active=s=>s?.zone==='vdnh'&&canEnter(s);
 function goal(s){
  if(!active(s))return '';
  if(s.vdnhOutcome&&outcomes[s.vdnhOutcome])return 'Глава «'+title+'» завершена: «'+outcomes[s.vdnhOutcome].title+'». Можно вернуться на Проспект Мира.';
  if(!s.flags.vdnhBrief)return 'Найди Надю, дежурную у прохода.';
  if(!s.flags.vdnhLog)return 'Проверь последнее место осмотра в журнале Семёнова.';
  return 'Реши, как провести троих с развилки. Пульт у платформы.';
 }
 const ids=new Set(['vdnhcontact','vdnhrecord','vdnhpanel']);
 function interact(s,id){
  if(!active(s)||!ids.has(id))return null;
  let log;
  if(id==='vdnhcontact'&&!s.flags.vdnhBrief){s.flags.vdnhBrief=true;log='Надя просит найти безопасный путь для троих людей у развилки.';}
  if(id==='vdnhrecord'&&!s.flags.vdnhLog){s.flags.vdnhLog=true;log='В журнале два совпадающих следа обхода: две короткие вспышки у синей метки. Объявление ведёт в закрытый боковой путь.';}
  return {talk:id,log};
 }
 function enabled(s,k){
  if(!active(s)||!s.flags.vdnhBrief||!s.flags.vdnhLog||s.vdnhOutcome||!Object.hasOwn(outcomes,k))return false;
  return k==='lights'||k==='radio'&&s.chapterResolution!=='warm'||k==='paired'&&s.chapterResolution==='both';
 }
 function resolve(s,k){
  if(!enabled(s,k))return null;
  s.vdnhOutcome=k;const {log,xp}=outcomes[k];return {log,xp};
 }
 const close=label=>({label,action:'act:dismiss'});
 const go=(label,id)=>({label,action:'act:'+id});
 function line(id,choices,stage='',subtitle='Дежурная Надя'){
  return {actor:'nadya',id,text:lines[id].text,title:subtitle,tag:'ВДНХ / '+title.toUpperCase(),stage,choices};
 }
 function screen(s,talk){
  if(!active(s)||!ids.has(talk))return null;
  const tag='ВДНХ / '+title.toUpperCase();
  if(talk==='vdnhrecord')return {
   actor:null,tag,title:'Журнал обхода',stage:'Бумага пахнет сыростью; две отметки сделаны разными карандашами.',
   text:'«Две короткие вспышки у синей метки. Дальше направо, к платформе. Боковой проход закрыт». Вторая запись подтверждает первую. Красная печать «Последний рейс» относится к старой автоматической записи, не к живому дежурному.',
   choices:[s.flags.vdnhBrief&&!s.vdnhOutcome?go('Подойти к пульту','vdnhpanel'):go('Вернуться к Наде','vdnhcontact'),close('Закрыть')]
  };
  if(s.vdnhOutcome&&outcomes[s.vdnhOutcome]){
   return line('story_'+s.vdnhOutcome,[close('Закрыть')],'Глава завершена · «'+outcomes[s.vdnhOutcome].title+'».');
  }
  if(talk==='vdnhcontact'){
   return line('story_'+s.chapterResolution,[s.flags.vdnhLog?go('Подойти к пульту','vdnhpanel'):go('Прочитать журнал','vdnhrecord'),close('Отойти')],'Надя не отводит взгляда от тёмного прохода.');
  }
  if(!s.flags.vdnhBrief||!s.flags.vdnhLog)return {
   actor:null,tag,title:'Пульт связи',text:'Слышно знакомое «последний рейс», но у записи нет живого ответа. Нужны слова дежурной и сверка с журналом. Таймер не запущен.',
   choices:[!s.flags.vdnhBrief?go('Поговорить с Надей','vdnhcontact'):go('Прочитать журнал','vdnhrecord'),close('Отойти')]
  };
  const backdrop={warm:'На Проспекте Мира питание оставили лазарету. Общей связи нет, но местные лампы исправны.',air:'Линия до Дениса открыта. Питание передатчика есть, отдельной тихой линии нет.',both:'Резервный блок держит местные лампы и отдельную линию до Дениса.'}[s.chapterResolution];
  const hints={radio:'Нет питания передатчика на Проспекте Мира.',paired:'Нужен работающий резервный блок на Проспекте Мира.'};
  return {actor:null,tag,title:'Пульт связи',text:backdrop+' Как провести троих?',stage:'Журнал сверён. Автоматическому объявлению не доверяем.',choices:[...Object.entries(outcomes).map(([k,o])=>({
   label:o.label,action:'vdnhresolve:'+k,hint:enabled(s,k)?o.hint:hints[k],disabled:!enabled(s,k)
  })),close('Отойти')]};
 }
 return Object.freeze({title,lines,outcomes,canEnter,goal,interact,resolve,screen});
})();
