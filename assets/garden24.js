'use strict';
// Fictional chapter on the 1978 Kaluzhsko-Rizhskaya Line platform. The atlas is not a teleport menu.
const Garden24=(()=>{
 const title='Печать на бронзе';
 const layout=Object.freeze({cols:15,rows:10,w:1600,h:900,ox:656,oy:350,dx:49,dy:22,mini:[15,245,1570,640]});
 const poly=[[21,500],[179,449],[331,420],[585,396],[849,356],[1140,316],[1530,275],[1578,268],[1578,883],[21,883]];
 const obstacles=Object.freeze([
  {x:7,y:6,kind:'cover'},{x:8,y:5,kind:'solid'},{x:8,y:6,kind:'cover'},
  {x:11,y:3,kind:'cover'},{x:11,y:6,kind:'cover'},{x:12,y:7,kind:'solid'}
 ]);
 const locs=Object.freeze([
  {a:'gardencontact',n:'Инга',x:4,y:8},
  {a:'gardensupply',n:'Ящик обходчиков',x:4,y:7},
  {a:'gardenpanel',n:'Щит регистрации',x:13,y:4}
 ]);
 const lines=Object.freeze({
  garden_intro_shelter:{actor:'inga',text:'Тимур пришёл пешком. Сказал, ты сначала вывел людей. На старой схеме есть место, где фильтры пережили аварию. Но адреса нет.'},
  garden_intro_beacon:{actor:'inga',text:'Твой маяк здесь слышали. Я ответила двумя короткими. На старой схеме есть место, где фильтры пережили аварию. Но адреса нет.'},
  garden_intro_relay:{actor:'inga',text:'Денис передал твой код по закрытой линии. Вот схема: где-то фильтры пережили аварию. А где именно, по этому обрывку не понять.'},
  garden_prepared:{actor:'inga',text:'Садовник охраняет дальний щит. Когда корни натянутся, не стой на отмеченном месте. В ящике у этой колонны есть припасы. Вернуться на ВДНХ можно в любой момент, пока не начал бой.'},
  garden_defeated:{actor:'inga',text:'Слышишь? Тихо. Теперь можно подойти к щиту. Забери ведомость. Главное там не штамп, а пометки станций на обороте.'},
  garden_complete:{actor:'inga',text:'Это маршрут проверок, не адрес бункера. Каждая станция должна отозваться и поставить свою отметку. Следующий узел по линии — Свиблово. Когда сеть соберётся, дождись живого голоса.'}
 });
 const canEnter=s=>['shelter','beacon','relay'].includes(s?.depotOutcome);
 const active=s=>s?.zone==='botanic'&&canEnter(s);
 function floor(x,y){
  const px=layout.ox+(x-y)*layout.dx,py=layout.oy+(x+y)*layout.dy;
  return [[0,0],[12,0],[-12,0],[0,6],[0,-6]].every(([dx,dy])=>{
   const a=px+dx,b=py+dy;let inside=false;
   for(let i=0,j=poly.length-1;i<poly.length;j=i++){
    const [u,v]=poly[i],[w,z]=poly[j];
    if((v>b)!==(z>b)&&a<(w-u)*(b-v)/(z-v)+u)inside=!inside;
   }
   return inside;
  });
 }
 function goal(s){
  if(!s.flags.gardenBrief)return 'Найди смотрительницу Ингу на платформе.';
  if(!s.flags.watcher)return 'Подготовься и освободи путь к щиту регистрации.';
  if(!s.flags.gardenSeal)return 'Забери маршрутную ведомость из дальнего щита.';
  return 'Ведомость найдена. Следующий узел по линии: Свиблово.';
 }
 const ids=new Set(['gardencontact','gardenprep','gardenpanel']);
 function interact(s,id){
  if(!active(s)||!ids.has(id))return null;
  let log,quest=false;
  if(id==='gardencontact'&&!s.flags.gardenBrief){
   s.flags.gardenBrief=true;
   log={shelter:'Тимур отправил весть с обходчиком. Инга встретила его у платформы.',beacon:'Инга отозвалась на маяк: два коротких щелчка были её ответом.',relay:'Инга подтвердила закрытый код Дениса. Старая запись на ВДНХ его не перехватила.'}[s.depotOutcome];
  }
  if(id==='gardenprep'&&!s.flags.gardenBrief)return null;
  if(id==='gardenpanel'&&s.flags.gardenBrief&&s.flags.watcher&&!s.flags.gardenSeal){
   s.flags.gardenSeal=true;quest=true;
   log='Забрана ведомость проверок. Для ответа сети нужны отметки всех станций. Адрес подземного убежища в бумагах не указан.';
  }
  return {talk:id,log,quest};
 }
 const label='БОТАНИЧЕСКИЙ САД / '+title.toUpperCase();
 const btn=(name,action,style='')=>({name,action,style});
 const close=()=>btn('Отойти','act:dismiss');
 function screen(s,talk){
  if(!active(s)||!ids.has(talk))return null;
  if(talk==='gardenpanel')return {
   tag:label,title:'Щит регистрации',
   text:!s.flags.gardenBrief?'Инга оставила на щите записку: «Не подключать линию, пока не сверены отметки». Сначала найди её.':!s.flags.watcher?'Тяжёлые корни ещё держат защитный кожух. Щит нельзя открыть, пока Садовник стоит на платформе.':'Старая ведомость не указывает адрес убежища. На обороте есть список станционных проверок. Каждый узел подтверждается на месте. Только после последней отметки сеть сможет принять живой ответ.',
   choices:s.flags.gardenSeal?[btn('Открыть маршрут проверок','campaign','primary'),btn('Поговорить с Ингой','act:gardencontact'),close()]:[btn('Вернуться к Инге','act:gardencontact'),close()]
  };
  const id=s.flags.gardenSeal?'garden_complete':s.flags.watcher?'garden_defeated':talk==='gardenprep'?'garden_prepared':'garden_intro_'+s.depotOutcome;
  const choices=id==='garden_complete'?[btn('Открыть маршрут проверок','campaign','primary'),close()]
   :id==='garden_defeated'?[btn('К щиту регистрации','act:gardenpanel','primary'),close()]
   :id==='garden_prepared'?[btn('Осмотреть припасы','act:gardensupply','primary'),close()]
   :[btn('Как пройти к щиту?','act:gardenprep','primary'),close()];
  return {tag:label,id,text:lines[id].text,choices};
 }
 return Object.freeze({title,layout,poly,obstacles,locs,lines,canEnter,floor,goal,interact,screen});
})();
