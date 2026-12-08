'use strict';
const Sviblovo27=(()=>{
 const title='Чужой номерок';
 const tag='СВИБЛОВО / '+title.toUpperCase();
 const actions=Object.freeze({
  svibcontact:Object.freeze({point:'marta',name:'Марта, приёмщица'}),
  svibledger:Object.freeze({point:'ledger',name:'Доска заказов'}),
  svibgate:Object.freeze({point:'winch',name:'Ручной вороток'})
 });
 const outcomes=Object.freeze({
  repair:Object.freeze({name:'Починить стопор воротка',hint:'Обмен: латунь останется у двора, владелица номерка не получит свою пружину сегодня.',log:'Марта выточила новый стопор из латуни. Вороток держит створку; по этому проходу могут ходить все.',after:'Прокрути ещё раз. Слышишь? Не щёлкает. Теперь через двор ходят все, не только свои. А номерок пусть висит. Я должна этой женщине пружину.'}),
  escort:Object.freeze({name:'Сохранить заказ и пройти с обходчицей',hint:'Марта поднимет створку вручную только для проводки; на Бабушкинской сохранят запасную пружину.',log:'Марта оставила пружину хозяйке заказа и открыла временный проход. На Бабушкинской ждут целую пружину для бака.',after:'Номерок не снимай. Пружина для женщины с Бабушкинской, её заберёт обходчица. Вороток подержу я, пока вы пройдёте. Потом ход опять закроется.'})
 });
 const known=(obj,key)=>typeof key==='string'&&Object.prototype.hasOwnProperty.call(obj,key);
 const canEnter=s=>s?.flags?.gardenSeal===true;
 const active=s=>s?.zone==='sviblovo'&&canEnter(s);
 const canLeave=s=>canEnter(s)&&known(outcomes,s.sviblovoOutcome);
 function locs(points={}){
  return Object.entries(actions).flatMap(([a,v])=>{
   const p=points[v.point];
   const [x,y]=Array.isArray(p)?p:[p?.x,p?.y];
   return Number.isInteger(x)&&Number.isInteger(y)?[{a,n:v.name,x,y}]:[];
  });
 }
 function goal(s){
  if(!active(s))return '';
  if(canLeave(s))return 'Свиблово ответило. Переход на Бабушкинскую открыт.';
  if(!s.flags.svibBrief)return 'Найди Марту у прилавка сухой сортировочной.';
  if(!s.flags.svibLedger)return 'Сверь номерок на доске заказов.';
  return 'Реши, как открыть ход на Бабушкинскую. Ручной вороток у створки.';
 }
 function interact(s,id){
  if(!active(s)||!known(actions,id))return null;
  let log;
  if(id==='svibcontact'&&!s.flags.svibBrief){
   s.flags.svibBrief=true;log='Марта узнала отметку Инги и показала закрытый ход на Бабушкинскую.';
  }
  if(id==='svibledger'&&!s.flags.svibLedger){
   s.flags.svibLedger=true;log='Номерок 17 принадлежит заказу Бабушкинской: там ждут именно эту пружину для ручного клапана бака.';
  }
  return {talk:id,log};
 }
 function resolve(s,key){
  if(!active(s)||!s.flags.svibBrief||!s.flags.svibLedger||canLeave(s)||!known(outcomes,key))return null;
  s.sviblovoOutcome=key;
  return {log:outcomes[key].log,xp:55,quest:'sviblovo_sort'};
 }
 const btn=(name,action,style='',hint='')=>({name,action,style,hint});
 const close=()=>btn('Отойти','act:dismiss');
 function screen(s,talk){
  if(!active(s)||!known(actions,talk))return null;
  if(talk==='svibledger')return {tag,title:actions[talk].name,
   text:'«№17. Бабушкинская, дежурная Вера. Пружина ручного клапана. Сейчас бак перекрывают вдвоём. Не плавить». Под номерком лежит жёлтая пружина, отмытая до блеска.',
   choices:[btn(s.flags.svibBrief?'К воротку':'К Марте',s.flags.svibBrief?'act:svibgate':'act:svibcontact','primary'),close()]};
  if(talk==='svibcontact')return {tag,title:'Марта',actor:'marta',
   text:canLeave(s)?outcomes[s.sviblovoOutcome].after:'У меня тут не свалка. Свалка — это когда у вещи хозяина нет. Видишь номерки? За каждой железкой кто-то придёт. Инга прислала тебя к Бабушкинской? Створку закусило. Подходящий металл у меня один, под семнадцатым номером. Прочти, чей.',
   choices:[...(!canLeave(s)?[btn(s.flags.svibLedger?'К воротку':'Прочитать доску',s.flags.svibLedger?'act:svibgate':'act:svibledger','primary')]:[]),close()]};
  if(canLeave(s))return {tag,title:actions[talk].name,text:outcomes[s.sviblovoOutcome].after,choices:[close()]};
  if(!s.flags.svibBrief||!s.flags.svibLedger)return {tag,title:actions[talk].name,
   text:'Створка поднимается, но сразу падает: сломан стопор. Марта не позволяет трогать ящик с железом, пока не сверены заказы.',
   choices:[btn(!s.flags.svibBrief?'К Марте':'Прочитать доску',!s.flags.svibBrief?'act:svibcontact':'act:svibledger','primary'),close()]};
  return {tag,title:actions[talk].name,
   text:'Из латуни номера 17 можно выточить стопор, и створка останется открытой для всего двора. Если не трогать заказ, Марта предлагает держать вороток, пока вы с обходчицей пройдёте по переходу. Потом створка опустится.',
   choices:[...Object.entries(outcomes).map(([k,o])=>btn(o.name,'svibresolve:'+k,'',o.hint)),close()]};
 }
 return Object.freeze({title,actions,outcomes,locs,canEnter,canLeave,goal,interact,resolve,screen});
})();
if(typeof module==='object'&&module.exports)module.exports=Sviblovo27;
