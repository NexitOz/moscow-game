(function(root,factory){
 const api=factory(()=>root.Economy43||(typeof module==='object'&&module.exports?require('./economy43.js'):null));
 if(typeof module==='object'&&module.exports)module.exports=api;else root.Lantern48=api;
})(typeof globalThis==='object'?globalThis:this,function(economy){
 'use strict';
 const zones=Object.freeze({platform:'kitay48-platform',market:'kitay48-market',lantern:'kitay48-lantern'});
 const isDistrict=z=>z===zones.platform||z===zones.market||z===zones.lantern;
 const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
 const cap=(n,lo,hi)=>Math.max(lo,Math.min(hi,Number.isFinite(n)?Math.floor(n):lo));
 const minute=s=>cap(s?.minute,0,1e9);
 const clock=s=>minute(s)%1440;
 const awake=(hour,a,b)=>a>b?hour>=a||hour<b:hour>=a&&hour<b;
 const live=s=>!!s&&!s.enemy&&!s.onMap&&!(s.hp<=0);
 const option=(id,label,hint='',disabled=false)=>({id,label,hint,disabled:!!disabled});
 const frozen=(x)=>Object.freeze(x);
 const place=(id,name,age,x,y,from,to,desc,voice,art)=>frozen({
  id,name,age,x,y,zone:zones.lantern,from,to,hours:String(from/60).padStart(2,'0')+':00–'+String(to/60).padStart(2,'0')+':00',
  desc,voice,art
 });
 const people=frozen({
  'l48-manager':place('l48-manager','Валентина',49,8,11,960,300,'Хозяйка «Фонарей»','Бережёт порядок и терпеть не может лишних слов.','marta'),
  'l48-mira':place('l48-mira','Мира',31,13,9,1080,180,'Танцовщица','Считает музыку точнее, чем часы.','lida'),
  'l48-lada':place('l48-lada','Лада',38,15,6,1140,240,'Собеседница','Спрашивает прямо и слушает до конца.','vera'),
  'l48-seva':place('l48-seva','Сева',34,8,13,1200,120,'Музыкант','Из любой хлопнувшей двери умеет сделать ритм.','timur')
 });
 const manager='l48-manager';
 const person=id=>typeof id==='string'&&own(people,id)?people[id]:null;
 const active=(s,id)=>{const p=person(id);return !!p&&live(s)&&s.zone===p.zone&&awake(clock(s),p.from,p.to);};
 const peopleAt=(s,z=s?.zone)=>z===zones.lantern?Object.values(people).filter(p=>awake(clock(s),p.from,p.to)):[];
 const clues=frozen({
  'l48-platform-copy':frozen({id:'l48-platform-copy',zone:zones.platform,x:13,y:9,name:'Копия заявки питания',label:'Копия заявки питания',text:'Заявка на ремонт общего света: 18 н₽. Тот же номер дела, что в ведомости. Подпись ночной дежурной не стёрлась.'}),
  'l48-market-copy':frozen({id:'l48-market-copy',zone:zones.market,x:12,y:7,name:'Ремонтная ведомость',label:'Ремонтная ведомость',text:'В расходной книге за тот же ремонт стоит 30 н₽. Поверх первоначальной цифры другой почерк. К записи приколота квитанция поставщика.'})
 });
 const programs=frozen({
  'l48-mira':frozen({dance:frozen({price:14,title:'Один танец Миры',hint:'Короткий сольный номер за ширмой. Только выступление.',lines:frozen(['Мира отодвигает фонарь и даёт пластинке сделать полный оборот.','Последний шаг совпадает со щелчком иглы. Мира кланяется.'])}),
   company:frozen({price:9,title:'Разговор с Мирой',hint:'Десять минут разговора за отдельным столиком.',lines:frozen(['Мира говорит, что считает этажи по звуку шагов: так проще не думать, сколько их осталось.','Она допивает чай. Вы прощаетесь у фонаря.'])}), private:frozen({price:32,title:'Приватная встреча с Мирой',hint:'Взрослая близость остаётся за кадром. Вы оба можете передумать.',lines:frozen(['Мира спрашивает, точно ли ты хочешь остаться. Ты подтверждаешь.','Дверь закрывается. Затемнение. Позже вы возвращаетесь в зал по отдельности.'])})}),
  'l48-lada':frozen({company:frozen({price:11,title:'Разговор с Ладой',hint:'Разговор без обязательств за отдельным столиком.',lines:frozen(['«Если хочешь, не рассказывай, кем был раньше». Лада ставит две чашки.','Через десять минут вы возвращаетесь в зал. Она не пересказывает услышанное.'])}),private:frozen({price:28,title:'Приватная встреча с Ладой',hint:'Взрослая близость остаётся за кадром. Без скрытых доплат.',lines:frozen(['Лада предлагает сначала убедиться, что вы оба этого хотите.','Дверь закрывается. Затемнение. Чуть позже вы снова в общем зале.'])})}),
  'l48-seva':frozen({dance:frozen({price:12,title:'Танец Севы под граммофон',hint:'Один короткий сольный номер для гостя.',lines:frozen(['Сева отбивает вступление каблуком. «Вот теперь и граммофон не спорит».','Он заканчивает на той же ноте, с которой начал. За ширмой снова тихо.'])}),
   company:frozen({price:8,title:'Разговор с Севой',hint:'Десять минут музыки и разговора за отдельным столиком.',lines:frozen(['Сева напевает несколько тактов и замолкает: «Забыл, кто играл на втором голосе».','До конца встречи он перебирает мелодию, пока не находит её.'])})})
 });
 const greetings=frozen({
  'l48-mira':'Слышишь, игла шуршит ещё до музыки? Люблю этот момент. Если хочешь, сыграю один номер только для тебя. Или посидим и поговорим.',
  'l48-lada':'Я не буду развлекать тебя вопросами. Захочешь рассказать, выслушаю. Не захочешь, спокойно посидим.',
  'l48-seva':'Это не труба гудит, это ре. Я с ней полвечера спорил. Хочешь один номер или разговор за отдельным столиком?'
 });
 const quiet=frozen({
  'l48-mira':'Иглу пора менять. Если слышишь треск, это не обязательно конец света.',
  'l48-lada':'Там, где тихо, можно и не говорить. Слышно хотя бы, как кипит чай.',
  'l48-seva':'Если услышишь один и тот же мотив у выходов, не пугайся. Это просто я его пока не дописал.'
 });
 const offers=frozen({
  'l48-mira':frozen(['Хочешь сольный танец? Четырнадцать новых рублей за номер.','Если хочется тишины, поговорим за девять новых рублей.']),
  'l48-lada':frozen(['Нужен собеседник? Отдельный столик за одиннадцать новых рублей.','Могу выслушать за отдельным столиком. Одиннадцать новых рублей, если хочешь.']),
  'l48-seva':frozen(['Есть один номер. Двенадцать новых рублей, если интересно.','Музыка и разговор за столиком, восемь новых рублей.'])
 });
 const refusal=frozen({
  'l48-mira':'Хорошо. Не буду звать снова.',
  'l48-lada':'Я услышала. Оставим так.',
  'l48-seva':'Всё, убрал пластинку. Проходи спокойно.'
 });
 const margin=180, quoteTTL=20, durations=frozen({dance:6,company:10,private:20});
 const blank=()=>({version:1,offerMode:'unasked',visited:false,cooldowns:{},pending:null,receipts:0,docket:{stage:'new',notes:{},result:null},standing:0});
 const object=o=>!!o&&typeof o==='object'&&!Array.isArray(o);
 function state(s){return object(s?.lantern48)?s.lantern48:blank();}
 function migrate(s){
  if(!s||typeof s!=='object')return blank();
  const a=state(s);
  a.version=1;
  if(!['unasked','on','off','blocked'].includes(a.offerMode))a.offerMode='unasked';
  a.visited=a.visited===true;
  if(!object(a.cooldowns))a.cooldowns={};
  if(!object(a.pending)||!person(a.pending.id)||!['dance','company','private'].includes(a.pending.kind))a.pending=null;
  a.receipts=cap(a.receipts,0,1e9);
  if(!object(a.docket))a.docket=blank().docket;
  if(!['new','open','done'].includes(a.docket.stage))a.docket.stage='new';
  if(!object(a.docket.notes))a.docket.notes={};
  a.standing=cap(a.standing??0,-2,2);
  s.lantern48=a;
  return a;
 }
 const wallet=s=>economy()?.wallet(s)??0;
 const money=n=>economy()?.money(n)??n+' н₽';
 const offerAllowed=(s,id)=>active(s,id)&&!!programs[id]&&state(s).offerMode==='on'&&minute(s)>=(state(s).cooldowns?.[id]||0);
 const found=d=>!!(d?.notes?.['l48-platform-copy']&&d?.notes?.['l48-market-copy']);
 function status(s){
  const a=state(s),d=a.docket??blank().docket;
  return {balance:wallet(s),offers:a.offerMode==='on',offerMode:a.offerMode,standing:cap(a.standing,-2,2),stage:d.stage,notes:Object.keys(clues).filter(k=>d.notes?.[k]).length,outcome:d.result??null};
 }
 function entry(s){
  if(!live(s)||(s.zone!==zones.platform&&s.zone!==zones.market))return null;
  const a=state(s);
  return {title:'Китай-город · Фонари',line:'За дверью вечерний зал только для взрослых (18+). Шоу и разговоры по желанию; платить за вход не нужно. Дальше по станции можно идти, не заходя сюда.',
   choices:[option('enter','Войти без приглашений'),...(a.offerMode!=='blocked'?[option('enter-offers','Войти и разрешить приглашения','Любое предложение можно отклонить. Ничего не оплачивается автоматически.')]:[]),option('cancel','Остаться на станции')]};
 }
 function enter(s,choice){
  const opts=entry(s);
  if(!opts?.choices.some(x=>x.id===choice)||choice==='cancel')return null;
  const a=migrate(s);a.visited=true;a.pending=null;
  if(a.offerMode!=='blocked')a.offerMode=choice==='enter-offers'?'on':'off';
  return {zone:zones.lantern,target:zones.lantern,text:'Ты входишь в «Фонари». Вход свободный.'};
 }
 function bark(s,id){
  if(!offerAllowed(s,id))return null;
  const o=offers[id];
  const all=programs[id]?.private?[...o,'Есть приватная встреча. Могу назвать цену, если интересно.']:o;
  return all[Math.floor(minute(s)/50)%all.length];
 }
 function inspect(s,id){
  if(!live(s)||!own(clues,id)||s.zone!==clues[id].zone)return null;
  const a=migrate(s),d=a.docket;
  if(d.stage==='new')return {found:false,text:'На листе два номера и выцветшая печать. Валентина из «Фонарей» может знать, зачем этот лист сохранили.'};
  const added=!d.notes[id];if(d.stage==='open')d.notes[id]=true;
  return {text:clues[id].text,found:added&&d.stage==='open',complete:found(d)};
 }
 const leave=()=>option('leave','Уйти','Выход свободный.');
 const chooseMode=(a)=>a.offerMode==='on'
  ?option('stop-all','Больше не предлагать','Никто в районе не будет приглашать; включить снова можно только у Валентины.')
  :option('resume-offers','Разрешить приглашения','Платные предложения останутся добровольными и не оплачиваются автоматически.');
 const feedback=(p,line,choices,more={})=>({id:p?.id||null,name:p?.name||'Фонари',tag:p?.desc||'Китай-город / Фонари',line,choices,...more});
 const quote=(s,id,node)=>{
  const a=state(s),q=a.pending,k=node==='quote-dance'?'dance':node==='quote-company'?'company':node==='quote-private'?'private':null;
  if(!k||!q||!programs[id]?.[k]||q.id!==id||q.kind!==k||q.price!==programs[id][k].price||!Number.isSafeInteger(q.at)||q.at>minute(s)||minute(s)-q.at>quoteTTL||!offerAllowed(s,id))return null;
  return programs[id][k];
 };
 function read(s,id,node='intro'){
  const p=person(id);if(!p)return null;
  const a=state(s),d=a.docket??blank().docket;
  if(!active(s,id))return feedback(p,p.name+' сейчас не на смене. Часы: '+p.hours+'.',[leave()],{closed:true});
  if(['quote-dance','quote-company','quote-private'].includes(node)){
   const q=quote(s,id,node);
   if(!q)return feedback(p,'Приглашение уже не действует.',[leave()],{closed:true});
   const paid=wallet(s)>=q.price;
   return feedback(p,q.title+' — '+money(q.price)+'. '+q.hint+' Займёт '+durations[node.slice(6)]+' игровых мин. Списать эту сумму?',[
    option('pay','Подтвердить: '+money(q.price),paid?'Списывается один раз. Встречу можно пропустить.':'В кошельке недостаточно средств.',!paid),
    option('back','Назад без оплаты'),option('later','Нет, не сегодня'),option('stop-all','Больше не предлагать')
   ],{price:q.price,balance:wallet(s)});
  }
  if(node==='docket'&&id===manager){
   if(d.stage==='new')return feedback(p,'Посмотришь два листа? За один и тот же ремонт проходных ламп у нас два тарифа. Копия заявки у поста на платформе, расходная книга на рынке. Люди платят, думая, что это две разные работы.',[
    option('accept-work','Взяться за дело','Проверить оба листа. Плата за помощь не нужна.'),option('back','Назад'),leave()]);
   if(d.stage==='open'&&!found(d))return feedback(p,'Пока нужны оба листа. Платформа: копия заявки. Рынок: ремонтная ведомость.',[option('back','Назад'),leave()],{notes:status(s).notes});
   if(d.stage==='open')return feedback(p,'Восемнадцать в заявке, тридцать в книге. Одно и то же дело. Я могу вывесить оба листа. А посредник обещает больше, если оригинал уйдёт к нему и переплаты никто не увидит.',[
    option('publish','Открыть обе записи: +14 н₽','Дежурные пересчитают сбор. Отношение района улучшится.',!Number.isSafeInteger(wallet(s)+14)),
    option('broker','Передать копию посреднику: +22 н₽','Больше денег сразу, но переплата останется. Район этого не забудет.',!Number.isSafeInteger(wallet(s)+22)),
    option('back','Назад'),leave()]);
   return feedback(p,d.result==='publish'?'Листы теперь висят рядом. Сбор снизили. Сегодня у ламп никто не ругался.':'Посредник ушёл с копией. Ценник не сняли. Пока на нас здесь смотрят не как раньше.',[option('back','Назад'),leave()]);
  }
  if(node!=='intro')return null;
  if(id===manager){
   const line=a.standing>0?'В журнале теперь одна цифра вместо двух. Спасибо. Что хотел?':a.standing<0?'За лампы всё ещё берут лишнее. Не будем делать вид, что этого нет. Что хотел?':'Дверь без замка. Вход бесплатный. Приглашения по желанию, отказ у нас понимают с первого раза.';
   return feedback(p,line,[chooseMode(a),option('work',d.stage==='done'?'Спросить о ведомости':'Спросить о двух тарифах'),leave()]);
  }
  const enabled=offerAllowed(s,id);
  const ownOffers=enabled?Object.entries(programs[id]).map(([k,v])=>option(k,v.title+' · '+money(v.price),v.hint)):[];
  const waiting=a.offerMode==='on'&&!enabled;
  return feedback(p,enabled?greetings[id]:quiet[id],[
   ...ownOffers,...(enabled?[option('later','Пока нет','Этот человек какое-то время больше не будет приглашать.')]:[]),
   ...(a.offerMode==='on'||a.offerMode==='off'?[option('stop-all','Больше не предлагать','Валентина сможет включить приглашения только по твоей просьбе.')]:[]),
   leave()
  ],{offers:enabled,cooldown:waiting});
 }
 function choose(s,id,node='intro',choice){
  if(!active(s,id))return null;
  const before=read(s,id,node);
  if(!before?.choices.some(x=>x.id===choice&&!x.disabled))return null;
  const a=migrate(s);
  if(choice==='leave'){a.pending=null;return {close:true};}
  if(choice==='stop-all'){
   a.offerMode='blocked';a.pending=null;
   return {next:'intro',close:false,text:id===manager?'Валентина кивнула: в районе больше не будут приглашать. Вход остаётся свободным.':refusal[id]+' В районе платные приглашения отключены.'};
  }
  if(choice==='resume-offers'&&id===manager){a.offerMode='on';a.pending=null;a.cooldowns={};return {next:'intro',text:'Валентина записала: приглашать можно. Плата только после отдельного согласия.'};}
  if(choice==='later'){a.cooldowns[id]=minute(s)+margin;a.pending=null;return {close:true,text:refusal[id]};}
  if(choice==='back'){a.pending=null;return {next:'intro'};}
  if(choice==='work')return {next:'docket'};
  if(choice==='accept-work'){
   a.docket={stage:'open',notes:{},result:null};return {next:'docket',text:'Дело «Два тарифа»: осмотри заявку на платформе и расходную книгу на рынке.'};
  }
  if((choice==='publish'||choice==='broker')&&id===manager&&found(a.docket)&&a.docket.stage==='open'){
   const payout=choice==='publish'?14:22;
   if(economy()?.credit(s,payout)!==payout)return null;
   a.docket.stage='done';a.docket.result=choice;a.standing=choice==='publish'?2:-2;
   return {next:'docket',payout,standing:a.standing,text:choice==='publish'?'Обе записи вывешены. Валентина выдала гонорар: '+money(payout)+'.':'Посредник отдал '+money(payout)+'. Завышенный сбор остался.'};
  }
  if(['dance','company','private'].includes(choice)&&node==='intro'&&offerAllowed(s,id)){
   const service=programs[id][choice];if(!service)return null;
   a.pending={id,kind:choice,price:service.price,at:minute(s)};
   return {next:'quote-'+choice,price:service.price};
  }
  if(choice==='pay'){
   const service=quote(s,id,node);if(!service||!economy()?.debit(s,service.price))return null;
   const kind=a.pending.kind;a.pending=null;a.receipts=Math.min(1e9,a.receipts+1);
   s.minute=minute(s)+durations[kind];
   a.cooldowns[id]=minute(s)+25;
   return {close:true,cost:service.price,text:'Оплачено: '+money(service.price)+'.',
    scene:{id:'l48-'+a.receipts,actor:id,title:service.title,kind,lines:[...service.lines],skip:'Пропустить',optional:true,explicit:false}};
  }
  return null;
 }
 return frozen({zones,people,clues,programs,person,isDistrict,active,peopleAt,read,choose,entry,enter,bark,inspect,status,migrate,offerAllowed});
});
