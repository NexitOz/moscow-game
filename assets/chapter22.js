'use strict';
// Fictional third chapter. No fight, timer or resource check is required to resolve it.
const Chapter22=(()=>{
 const title='Чужой маяк';
 const lines=Object.freeze({
  depot_lights:{actor:'timur',text:'Твои три фонаря вывели людей к нам. Они принесли обрывок схемы. Смотри: дверь на схеме была открыта ещё до первого сигнала. В журнале должна быть запись. По одному маяку я бы никого не повёл.'},
  depot_radio:{actor:'timur',text:'Я слышал твой код в открытом эфире. Кто-то повторил его нашим голосом. Люди нашли дверь раньше, чем мы приняли ответ. Проверь журнал: там можно сверить, кто её открыл.'},
  depot_paired:{actor:'timur',text:'Денис передал твой сигнал на закрытой линии. А этот маяк ему не принадлежит. Люди нашли открытую дверь ещё до передачи. Проверь журнал: я оставил его у верстака.'},
  depot_shelter:{actor:'timur',text:'Люди ушли через мастерские. Будем держать им свет до утра. Маяк сегодня молчит. Если соседям нужно найти нас, придётся прислать человека.'},
  depot_beacon:{actor:'timur',text:'Маяк включён. Соседи ответили двумя короткими. Люди пока остаются у нас, подальше от ворот. Утром сам проведу их через мастерские.'},
  depot_relay:{actor:'timur',text:'Люди вышли через мастерские. Денис передал координаты соседям, а чужой маяк остался без питания. Вот только кто открыл нам дверь раньше всех? Подпись в журнале не моя.'}
 });
 const outcomes=Object.freeze({
  shelter:{title:'Свет в мастерских',label:'Открыть проход людям',hint:'Люди уйдут сейчас. Двор погасит маяк до утра.',log:'Группа ушла через мастерские при свете дежурных ламп. Соседний район пока не получил координаты.',xp:24},
  beacon:{title:'Ответ из района',label:'Включить свой маяк',hint:'Соседи получат координаты. Люди переждут в укрытии.',log:'Соседний район ответил на новый маяк. Люди остались в укрытии; Тимур берётся провести их утром.',xp:24},
  relay:{title:'Сигнал без маяка',label:'Вывести людей и связаться через Дениса',hint:'Лампы питаются от двора, связь идёт по закрытой линии.',log:'Люди вышли через мастерские, а Денис передал координаты по закрытой линии. Чужой маяк отключён.',xp:29}
 });
 const canEnter=s=>!!(s?.vdnhOutcome&&['lights','radio','paired'].includes(s.vdnhOutcome));
 const active=s=>s?.zone==='depot'&&canEnter(s);
 function goal(s){
  if(!active(s))return '';
  if(s.depotOutcome&&outcomes[s.depotOutcome])return 'Глава «'+title+'» завершена: «'+outcomes[s.depotOutcome].title+'». Можно вернуться на ВДНХ.';
  if(!s.flags.depotBrief)return 'Найди Тимура, смотрителя ремонтного двора.';
  if(!s.flags.depotRecord)return 'Сверь время в журнале у верстака.';
  return 'Реши, куда направить питание двора. Щит у мастерских.';
 }
 const ids=new Set(['depotcontact','depotrecord','depotpanel']);
 function interact(s,id){
  if(!active(s)||!ids.has(id))return null;
  let log;
  if(id==='depotcontact'&&!s.flags.depotBrief){s.flags.depotBrief=true;log='Тимур рассказал: люди нашли аварийную дверь раньше, чем заработал маяк.';}
  if(id==='depotrecord'&&!s.flags.depotRecord){s.flags.depotRecord=true;log='Сверены две записи: аварийную дверь открыли в 05:41, маяк включился в 05:47. Подпись неразборчива.';}
  return {talk:id,log};
 }
 function enabled(s,k){
  if(!active(s)||!s.flags.depotBrief||!s.flags.depotRecord||s.depotOutcome||!Object.hasOwn(outcomes,k))return false;
  return k!=='relay'||s.vdnhOutcome==='paired';
 }
 function resolve(s,k){
  if(!enabled(s,k))return null;
  s.depotOutcome=k;const {log,xp}=outcomes[k];return {log,xp};
 }
 const close=label=>({label,action:'act:dismiss'});
 const go=(label,id)=>({label,action:'act:'+id});
 const tag='РЕМОНТНЫЙ ДВОР / '+title.toUpperCase();
 function line(id,choices,stage=''){
  return {actor:'timur',id,text:lines[id].text,title:'Смотритель Тимур',tag,stage,choices};
 }
 function screen(s,talk){
  if(!active(s)||!ids.has(talk))return null;
  if(talk==='depotrecord')return {
   actor:null,tag,title:'Журнал ремонтного двора',
   text:'05:41. Аварийная дверь открыта вручную из двора. 05:47. Первый сигнал маяка. На полях записано: «Старая петля. После ответа повторяет любой принятый голос». Открытие двери и сигнал не связаны.',
   stage:'Под первой записью неразборчивая подпись. Время подтверждено на бумажной ленте.',
   choices:[s.flags.depotBrief&&!s.depotOutcome?go('Подойти к щиту','depotpanel'):go('Вернуться к Тимуру','depotcontact'),close('Закрыть')]
  };
  if(s.depotOutcome&&outcomes[s.depotOutcome]){
   return line('depot_'+s.depotOutcome,[close('Закрыть')],'Глава завершена · «'+outcomes[s.depotOutcome].title+'».');
  }
  if(talk==='depotcontact'){
   return line('depot_'+s.vdnhOutcome,[s.flags.depotRecord?go('Подойти к щиту','depotpanel'):go('Прочитать журнал','depotrecord'),close('Отойти')],'Тимур держит у стены свёрнутый план мастерских.');
  }
  if(!s.flags.depotBrief||!s.flags.depotRecord)return {
   actor:null,tag,title:'Щит ремонтного двора',text:'По проводам идёт зацикленный сигнал. Сначала поговори с Тимуром и сверь записи.',
   choices:[!s.flags.depotBrief?go('Поговорить с Тимуром','depotcontact'):go('Прочитать журнал','depotrecord'),close('Отойти')]
  };
  const backdrop={lights:'Благодаря лампам на ВДНХ люди успели к мастерским до сигнала. Дальняя связь всё ещё молчит.',radio:'Соседи уже знают старый код. Если запустить свой маяк, они смогут прислать ответ.',paired:'Закрытая линия до Дениса работает и здесь. Гул старого маяка для этой связи не нужен.'}[s.vdnhOutcome];
  return {actor:null,tag,title:'Щит ремонтного двора',text:backdrop+' Генератор держит либо проход, либо наш маяк.',
   stage:'Дверь открыли раньше передачи. Старой записи не доверяем.',choices:[...Object.entries(outcomes).map(([k,o])=>({
    label:o.label,action:'depotresolve:'+k,hint:enabled(s,k)?o.hint:'Нужен закрытый канал, оставленный на ВДНХ.',disabled:!enabled(s,k)
   })),close('Отойти')]};
 }
 return Object.freeze({title,lines,outcomes,canEnter,goal,interact,resolve,screen});
})();
