(function(root,factory){
 const api=factory();
 if(typeof module==='object'&&module.exports)module.exports=api;else root.TagEvents51=api;
})(typeof globalThis==='object'?globalThis:this,function(){
 'use strict';
 const zones={'tag51-street':'Таганская площадь','tag51-hall':'Таганская · Кольцевая','tag51-vent':'Пост вентиляции'};
 const active=z=>Object.hasOwn(zones,z),scope='tg51-event';
 const A=(id,label,pay,get,line,xp=9)=>({id,label,pay,get,line,xp});
 const cards=[
  {id:'cough',name:'Кашель у турникетов',sprite:'vera',kind:'help',where:['tag51-hall','tag51-street'],night:false,line:'У ребёнка не проходит кашель. Мать говорит, что он начался возле поста. Им нужна помощь, а не ещё одна очередь у шкафа.',choices:[
   A('assess','Проверить состояние с фельдшером · 6 мин',{skill:'medicine',minimum:2,time:6},{lead:'clinic',standing:2,items:{rag:1}},'Фельдшер отвела семью из пыльного потока, а из общего запаса отдала тебе бинт.'),
   A('escort','Проводить семью к фельдшеру · 14 мин',{time:14},{lead:'clinic',standing:1},'Ты расчистил дорогу до фельдшера. Мать успела записаться, не потеряв места в очереди.')]},
  {id:'chalk',name:'Мел на табличке',sprite:'denis',kind:'people',where:['tag51-street','tag51-vent'],night:false,line:'Бывший обходчик оставляет на доске ночные отметки. За водяным потёком не видно, когда шумят заслонки; он может показать, что значат исправления.',choices:[
   A('crosscheck','Сверить отметки обходчика · 7 мин',{skill:'trail',minimum:2,time:7},{lead:'lookout',standing:1},'Ты отличил новое время от старого и оставил рабочую памятку о шуме на посту.'),
   A('exchange','Поговорить и оставить бутылку воды',{items:{water:1}},{lead:'lookout',standing:1},'Обходчик показал, на каких отметках он сверяет шум. Памятка осталась у тебя.')]},
  {id:'cart',name:'Тележка у решётки',sprite:'marta',kind:'trade',where:['tag51-street','tag51-hall'],night:false,line:'Торговка застряла у решётки с тележкой. Она предлагает честную цену на хлеб либо кусок за помощь: самой ей не поднять колесо из выбоины.',choices:[
   A('buy','Купить хлеб · 4 новых рубля',{marks:4},{items:{bread:1}},'Ты взял хлеб по объявленной цене.',3),
   A('lift','Помочь с тележкой · 12 мин',{time:12},{standing:1,items:{bread:1}},'Тележка снова на ходу. Ты получил кусок хлеба, как договорились.')]},
  {id:'grille',name:'Треск за решёткой',sprite:'levidle',kind:'danger',where:['tag51-vent','tag51-street'],night:true,line:'За решёткой слышен треск. Дежурная уверяет, что обычно там шумят старые заслонки, но в эту смену никто их ещё не проверял.',choices:[
   A('retreat','Отойти к дежурной · обход 8 мин',{time:8},{},'Ты вернулся в освещённый коридор. Выяснять причину треска в темноте не пришлось.',0),
   A('wait','Дождаться дежурную · 13 мин',{time:13},{standing:1,lead:'lookout'},'Дежурная проверила пост и оставила тебе свою памятку о шуме.') ]},
  {id:'lostbadge',name:'Жетон на бечёвке',sprite:'nadya',kind:'people',where:['tag51-hall','tag51-vent'],night:true,line:'Ночная уборщица нашла жетон с надписью «Сменщик». Если оставить его в общей коробке, о пропаже так и не узнают на посту.',choices:[
   A('returnbadge','Передать жетон под запись · 9 мин',{time:9},{standing:2,lead:'shiftFriend'},'Жетон приняли под запись, и дежурный смог найти подмену.'),
   A('leavebadge','Положить у именной доски · 3 мин',{time:3},{standing:1},'Ты оставил жетон у доски, где его легче заметить.',3)]},
  {id:'radio',name:'Рация под навесом',sprite:'asya32',kind:'help',where:['tag51-vent','tag51-hall'],night:true,line:'Курьерка не доходит до диспетчерской: её рация глохнет посреди слова. Можно отдать запасную деталь или передать её записку вручную.',choices:[
   A('spare','Отдать одну запасную деталь',{parts:1},{standing:2,lead:'shiftFriend'},'На посту приняли деталь и обещали передать курьерке ответ.'),
   A('message','Передать записку пешком · 12 мин',{time:12},{standing:1,items:{water:1}},'Записка дошла. У поста дали бутылку воды за помощь.')]},
 ];
 const by=Object.assign(Object.create(null),Object.fromEntries(cards.map(c=>[c.id,c])));
 const count=n=>Number.isSafeInteger(n)&&n>=0?n:0;
 const mins=s=>count(Math.floor(Number(s.minute)));
 const day=t=>Math.floor(t/1440);
 const wallet=s=>typeof Economy43!=='undefined'?Economy43.wallet(s):count(s.hub34?.marks??s.marks);
 const qty=(s,k)=>count(s.inventory?.[k]);
 const skills={
  medicine:'медицина',trail:'ориентирование'
 };
 const proficiency=(s,k)=>typeof Progression!=='undefined'?Progression.value(s,k):count(s[k]);
 const fits=(s,a)=>count(s.parts)>=count(a.pay.parts)&&wallet(s)>=count(a.pay.marks)&&Object.entries(a.pay.items||{}).every(([k,n])=>qty(s,k)>=n);
 const trained=(s,a)=>!a.pay.skill||proficiency(s,a.pay.skill)>=a.pay.minimum;
 function hash(n,str){for(const c of str)n=Math.imul(n^c.charCodeAt(0),16777619);n=Math.imul(n^n>>>16,0x7feb352d);n=Math.imul(n^n>>>15,0x846ca68b);return (n^n>>>16)>>>0;}
 function object(o){return !!o&&typeof o==='object'&&!Array.isArray(o);}
 function migrate(s){
  if(!object(s.tagEvents51))s.tagEvents51={};
  const r=s.tagEvents51;
  if(!Number.isInteger(r.seed)||r.seed<0||r.seed>0xffffffff){
   const old=s.kurskEvents50?.seed??s.mirEvents48?.seed??s.rokEvents45?.seed??s.economy43?.seed;
   r.seed=Number.isInteger(old)?hash(old,'tag51'):Math.floor(Math.random()*0x100000000)>>>0;
  }
  for(const k of ['zones','leads','resolved'])if(!object(r[k]))r[k]={};
  r.history=Array.isArray(r.history)?r.history.filter(h=>by[h?.id]).slice(-cards.length):[];
  // Keep the assignment index stable if a prior save lacks the counter.
  r.seq=Math.max(count(r.seq),...Object.values(r.zones).map(z=>count(z?.ticket)));
  r.standing=Math.min(8,Math.max(-8,Math.trunc(Number(r.standing)||0)));
  return r;
 }
 const current=s=>s.tagEvents51?.zones?.[s.zone]||null;
 const route=s=>({standing:s.tagEvents51?.standing||0,leads:{...s.tagEvents51?.leads}});
 function arrival(s,validPoints,context={}){
  if(!active(s.zone)||s.onMap||s.enemy||s.hp<=0)return null;
  const r=migrate(s),now=mins(s),old=current(s),zone=s.zone;
  if(old&&by[old.id]&&old.phase!=='closed')return old;
  const isNight=typeof Daylight47!=='undefined'?['dusk','night'].includes(Daylight47.phase(s)):now%1440<330||now%1440>=1050;
  if(count(r.resolved[zone])>=2||(old&&by[old.id]&&(now<old.closedAt+140||old.night===isNight)))return null;
  if(!Array.isArray(validPoints))return null;
  const sites=validPoints.map(p=>Array.isArray(p)?p:[p?.x,p?.y]).filter(a=>a.length===2&&a.every(Number.isSafeInteger));
  if(!sites.length)return null;
  // Do not farm the same person or story across rooms, or reroll a pending spot.
  const used=new Set([...r.history.map(h=>h.id),...Object.values(r.zones).map(h=>h?.id)]);
  const pool=cards.filter(c=>c.where.includes(zone)&&!used.has(c.id)&&(!c.night||isNight));
  const recent=r.history.at(-1),weights=pool.map(c=>[c,(c.where[0]===zone?4:3)*(c.night===isNight?3:1)*(c.kind===recent?.kind?0.66:1)*(c.kind==='danger'&&context.secure?0.4:1)]);
  if(!weights.length)return null;
  const ticket=++r.seq,roll=k=>hash(r.seed,[ticket,zone,day(now),k].join('/'))/4294967296;
  let n=roll('card')*weights.reduce((sum,[,w])=>sum+w,0);
  const c=weights.find(([,w])=>(n-=w)<0)?.[0]||weights.at(-1)[0];
  const otherSites=sites.filter(a=>a.join('/')!==old?.site?.join('/'));
  const site=(otherSites[Math.floor(roll('point')*otherSites.length)]||sites[0]).slice();
  const e={id:c.id,site,ticket,code:'T51-'+hash(r.seed,zone+'/'+ticket).toString(36).toUpperCase(),phase:'idle',at:now,night:isNight};
  r.zones[zone]=e;r.history.push({id:c.id,kind:c.kind});r.history=r.history.slice(-cards.length);
  return e;
 }
 function tick(s,x,y){
  const e=current(s),c=by[e?.id];
  if(!c||!Array.isArray(e.site)||e.phase!=='idle'||s.onMap||s.enemy||s.hp<=0||Math.abs(x-e.site[0])+Math.abs(y-e.site[1])>3)return null;
  e.phase='open';e.openedAt=mins(s);
  return {noticed:true,log:c.name+'. '+(c.kind==='danger'?'Можно проверить или обойти.':'Можно подойти и поговорить.')};
 }
 function point(s){
  if(!active(s.zone)||s.onMap||s.enemy||s.hp<=0)return null;
  const e=current(s),c=by[e?.id];
  return c&&Array.isArray(e.site)&&e.phase==='open'?{a:scope,kind:scope,n:c.name,x:e.site[0],y:e.site[1],sprite:c.sprite}:null;
 }
 function near(s,id){
  const p=point(s);return !!(id===scope&&p&&s.hp>0&&Math.abs(s.x-p.x)+Math.abs(s.y-p.y)<=1);
 }
 function panel(s,id){
  const p=point(s);if(id!==scope||!p)return null;
  const c=by[current(s).id];
  const opts=c.choices.filter(a=>trained(s,a)&&fits(s,a)).map((a,i)=>({name:a.label,action:'tg51event:'+a.id,style:i===0?'primary':''}));
  const missingSkill=c.choices.find(a=>!trained(s,a));
  const hint=missingSkill?' Дополнительный вариант: '+skills[missingSkill.pay.skill]+' '+missingSkill.pay.minimum+'+.' : '';
  const supplies=c.choices.some(a=>trained(s,a)&&!fits(s,a))?' На один из вариантов не хватает припасов или денег.':'';
  return {title:p.n,sprite:p.sprite,text:c.line+hint+supplies,opts:[
   ...opts,{name:'Пройти мимо',action:'tg51event:pass',style:''},{name:'Вернуться позже',action:'act:dismiss',style:''}]};
 }
 function record(s,e,outcome,detail){
  const r=typeof Encounters42!=='undefined'?Encounters42.state(s):null;
  if(!r)return;
  const id='tg51:'+s.zone+':'+e.ticket,t=(e.openedAt??e.at)%1440;
  if(r.entries.some(x=>x.id===id))return;
  r.entries.push({id,code:e.code,title:by[e.id].name,where:zones[s.zone],day:day(e.openedAt??e.at)+1,time:[Math.floor(t/60),t%60].map(n=>String(n).padStart(2,'0')).join(':'),outcome,detail});
  r.entries=r.entries.slice(-24);
 }
 function choose(s,id,k){
  if(!near(s,id))return null;
  const r=migrate(s),e=current(s),a=by[e.id].choices.find(c=>c.id===k);
  if(k!=='pass'&&(!a||!trained(s,a)||!fits(s,a)))return null;
  const gain=a?.get;
  if(a){
   if(a.pay.marks){
    if(typeof Economy43!=='undefined'){if(!Economy43.debit(s,a.pay.marks))return null;}
    else{s.hub34??={};s.hub34.marks=wallet(s)-a.pay.marks;}
   }
   const pack=s.inventory??={};
   for(const [k,n] of Object.entries(a.pay.items||{}))pack[k]=qty(s,k)-n;
   for(const [k,n] of Object.entries(gain.items||{}))pack[k]=qty(s,k)+n;
   if(a.pay.parts)s.parts=count(s.parts)-a.pay.parts;
   if(gain.standing)r.standing=Math.min(8,r.standing+gain.standing);
   if(gain.lead)r.leads[gain.lead]=true;
   if(a.pay.time)s.minute=mins(s)+a.pay.time;
  }
  const log=a?.line||'Ты не стал вмешиваться. Путь остался свободным.';
  e.phase='closed';e.closedAt=mins(s);r.resolved[s.zone]=count(r.resolved[s.zone])+1;
  record(s,e,k==='retreat'||k==='pass'?'passed':'quiet',log);
  return {closed:true,log,note:log,xp:a?.xp||0,lead:gain?.lead||null,loot:{...gain?.items},standing:r.standing};
 }
 return Object.freeze({ids:Object.keys(zones),active,migrate,arrival,tick,current,point,near,panel,choose,resolve:choose,route});
});
