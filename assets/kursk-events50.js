(function(root,factory){
 const api=factory();
 if(typeof module==='object'&&module.exports)module.exports=api;else root.KurskEvents50=api;
})(typeof globalThis==='object'?globalThis:this,function(){
 'use strict';
 const zones={'kursk50-street':'У Курского вокзала','kursk50-hall':'Курская · Большой зал','kursk50-yard':'Грузовой двор Курской'};
 const active=z=>Object.hasOwn(zones,z);
 const scope='ks50-event';
 const A=(id,label,pay,get,line,xp=12)=>({id,label,pay,get,line,xp});
 const cards=[
  {id:'cups',name:'Два термоса на смену',kind:'help',where:['kursk50-street','kursk50-hall'],night:true,sprite:'marta',
   line:'Дежурная Неля поставила два термоса под фонарь. Один остыл, второй предназначен для санитарной смены. Она просит убрать тележку с прохода, а не платить за чай.',choices:[
   A('carry','Помочь дежурной · 6 мин',{time:6},{standing:1,lead:'clinicTip',thirst:-1},'Неля дала напиться и подсказала, где найти фельдшера после пересменки.'),
   A('gift','Оставить бутылку смене',{items:{water:1}},{standing:2,lead:'clinicTip'},'Дежурная поставила бутылку к санитарным запасам и дала наводку на фельдшера.')]},
  {id:'gate',name:'Скрежет у грузовых ворот',kind:'danger',where:['kursk50-yard','kursk50-street'],night:true,sprite:'levidle',
   line:'В темноте слышен металл, затем тяжёлый шаг. Ночной грузчик шепчет, что за воротами кто-то толкает незакреплённую тележку. Можно отступить в освещённый проход или дождаться его сигнала. Вслепую лучше не идти.',choices:[
   A('retreat','Отступить к лампам · обход 9 мин',{time:9},{},'Герой отступил в освещённый проход. Угроза осталась позади, потрачено девять игровых минут.',4),
   A('wait','Дождаться сигнала грузчика · 15 мин',{time:15},{standing:1,lead:'gatePass'},'Грузчик дождался, когда проход освободят, и показал открытый служебный обход.'),
   A('light','Отдать деталь для лампы поста',{parts:1},{standing:2,lead:'gatePass'},'Дежурный восстановил свет и дал отметку для спокойного обхода.')]},
  {id:'note',name:'Последний лист диспетчера',kind:'people',where:['kursk50-hall'],night:true,sprite:'asya32',
   line:'Диспетчер оставил незаполненный лист расписания. Женщина у часов помнит имя курьера, который должен был расписаться, но не хочет пускать его имя в общие разговоры.',choices:[
   A('listen','Записать имя только для диспетчера · 8 мин',{time:8},{standing:1,lead:'tramContact'},'Женщина назвала ночного курьера. Записка осталась закрытой, в неё не заглянет весь зал.'),
   A('shift','Подменить у часов · 12 мин',{time:12},{standing:1,items:{bread:1}},'Из общей корзины дали хлеб. Курьера женщина дождётся сама.')]},
  {id:'tape',name:'Клочок под вывеской',kind:'people',where:['kursk50-street','kursk50-yard'],night:true,sprite:'denis',
   line:'Курьер спрятал записку от дождя под вывеской. Его просят идти к человеку, который уже два дня не выходит на смену. Денег за совет он не предлагает.',choices:[
   A('copy','Сверить старый и новый адрес · 10 мин',{time:10},{standing:1,lead:'tramContact'},'Курьер исправил записку и оставил рабочий контакт ночной смены.'),
   A('roof','Оставить записку под сухим навесом · 3 мин',{time:3},{standing:1},'Записка не промокнет, но курьер проверит адрес сам.',5)]},
  {id:'scale',name:'Хлеб без сдачи',kind:'trade',where:['kursk50-yard','kursk50-hall'],night:false,sprite:'bodycoat',
   line:'Перекупщик говорит, что сдачи нет, и толкает в руки лишний товар. Рядом висит открытая расценка. Можно купить один ломоть по цене на табличке или просто уйти.',choices:[
   A('bargain','Купить хлеб · 4 новых рубля',{marks:4},{items:{bread:1}},'Один ломоть за заявленную цену. Заранее не оговорённых списаний не было.'),
   A('audit','Попросить сверить расценку · 4 мин',{time:4},{standing:1,lead:'gatePass'},'Дежурный у весов подтвердил цену и подсказал служебный обход мимо перекупщиков.')]},
  {id:'boxes',name:'Пустая полка санитаров',kind:'aid',where:['kursk50-hall','kursk50-street'],night:false,sprite:'vera',
   line:'Помощница фельдшера переставляет коробки. Перевязочные уже использовали, но адрес ночного фельдшера можно взять за простую помощь со списком.',choices:[
   A('write','Сверить список · 7 мин',{time:7},{standing:1,lead:'clinicTip'},'В списке нашлось нужное имя. Теперь понятно, у кого спросить о санитарной смене.'),
   A('bandage','Передать одну перевязь',{items:{rag:1}},{standing:2,lead:'clinicTip'},'Помощница записала перевязь в общую выдачу и оставила имя фельдшера.')]},
  {id:'bench',name:'Забытые рукавицы',kind:'help',where:['kursk50-yard'],night:false,sprite:'nadya',
   line:'У скамьи лежат сухие рукавицы с пришитой меткой. Грузчица узнаёт знак, но просит принести вещь не ей, а сторожу в начале следующей смены.',choices:[
   A('return','Вернуть вещь сторожу · 11 мин',{time:11},{standing:1,lead:'gatePass'},'Сторож забрал рукавицы и отметил служебный обход на стороне с освещением.'),
   A('keepdry','Убрать рукавицы под навес · 3 мин',{time:3},{standing:1},'Под навесом вещи не намокнут. Грузчица передаст их, когда освободится.',5)]}
 ];
 const by=Object.fromEntries(cards.map(c=>[c.id,c]));
 const count=n=>Number.isSafeInteger(n)&&n>=0?n:0, mins=s=>Math.max(0,Math.floor(Number(s.minute)||0)), day=t=>Math.floor(t/1440);
 const wallet=s=>typeof Economy43!=='undefined'?Economy43.wallet(s):count(s.hub34?.marks??s.marks);
 const qty=(s,k)=>count(s.inventory?.[k]);
 const fits=(s,a)=>count(s.parts)>=count(a.pay.parts)&&wallet(s)>=count(a.pay.marks)&&Object.entries(a.pay.items||{}).every(([k,n])=>qty(s,k)>=n);
 function hash(n,str){for(const c of str)n=Math.imul(n^c.charCodeAt(0),16777619);n=Math.imul(n^(n>>>16),0x7feb352d);n=Math.imul(n^(n>>>15),0x846ca68b);return (n^(n>>>16))>>>0;}
 function migrate(s){
  if(!s.kurskEvents50||typeof s.kurskEvents50!=='object'||Array.isArray(s.kurskEvents50))s.kurskEvents50={};
  const r=s.kurskEvents50;
  if(!Number.isInteger(r.seed)||r.seed<0||r.seed>0xffffffff){
   const old=s.mirEvents48?.seed??s.rokEvents45?.seed??s.sokol41?.enc42?.seed??s.economy43?.seed;
   r.seed=Number.isInteger(old)?hash(old,'kursk50'):typeof globalThis.crypto?.getRandomValues==='function'?globalThis.crypto.getRandomValues(new Uint32Array(1))[0]:(Math.random()*0x100000000)>>>0;
  }
  for(const k of ['zones','leads','resolved'])if(!r[k]||typeof r[k]!=='object'||Array.isArray(r[k]))r[k]={};
  r.history=Array.isArray(r.history)?r.history.filter(h=>by[h?.id]).slice(-7):[];
  r.seq=count(r.seq);r.standing=Math.min(8,Math.max(-8,Math.trunc(Number(r.standing)||0)));
  return r;
 }
 const current=s=>s.kurskEvents50?.zones?.[s.zone]||null;
 const route=s=>({standing:s.kurskEvents50?.standing||0,leads:{...s.kurskEvents50?.leads}});
 function arrival(s,validPoints,context={}){
  if(!active(s.zone)||s.onMap)return null;
  const r=migrate(s),now=mins(s),old=current(s),zone=s.zone;
  if(old&&old.phase!=='closed')return old;
  const isNight=typeof Daylight47!=='undefined'?['dusk','night'].includes(Daylight47.phase(s)):now%1440<330||now%1440>=1050;
  if(count(r.resolved[zone])>=2||(old&&(now<old.closedAt+180||old.night===isNight)))return null;
  if(!Array.isArray(validPoints))return null;
  const sites=validPoints.map(p=>Array.isArray(p)?p:[p?.x,p?.y]).filter(a=>a.length===2&&a.every(Number.isSafeInteger));
  if(!sites.length)return null;
  let cands=cards.filter(c=>c.id!==old?.id&&c.where.includes(zone));
  const recent=r.history.at(-1),others=cands.filter(c=>c.id!==recent?.id);if(others.length)cands=others;
  if(!cands.length)return null;
  const ticket=++r.seq;
  const weights=cands.map(c=>{
   let w=c.where[0]===zone?8:4;
   if(c.night===isNight)w*=2.0;
   if(c.kind==='danger'&&!isNight)w*=.3;
   if(c.kind==='danger'&&context.secure)w*=.65;
   if(c.kind===recent?.kind)w*=.72;
   if(r.standing>=2&&c.kind==='people')w*=1.35;
   if(c.choices.some(a=>Object.keys(a.pay.items||{}).length&&fits(s,a)))w*=1.18;
   if(c.choices.some(a=>a.get.lead&&!r.leads[a.get.lead]))w*=1.10;
   return [c,w];
  });
  const roll=p=>hash(r.seed^2166136261,[ticket,zone,day(now),p].join('/'))/4294967296;
  let n=roll('card')*weights.reduce((sum,[,w])=>sum+w,0);
  const c=weights.find(([,w])=>(n-=w)<0)?.[0]||weights.at(-1)[0],otherSites=sites.filter(a=>a.join('/')!==old?.site?.join('/'));
  const site=(otherSites[Math.floor(roll('spot')*otherSites.length)]||sites[0]).slice();
  const e={id:c.id,site,ticket,code:'K50-'+hash(r.seed,zone+'/'+ticket).toString(36).toUpperCase(),phase:'idle',at:now,night:isNight};
  r.zones[zone]=e;r.history.push({id:c.id,kind:c.kind});r.history=r.history.slice(-7);return e;
 }
 function tick(s,x,y){
  const e=current(s),c=by[e?.id];
  if(!c||e.phase!=='idle'||s.onMap||s.enemy||s.hp<=0||Math.abs(x-e.site[0])+Math.abs(y-e.site[1])>3)return null;
  e.phase='open';e.openedAt=mins(s);
  return {noticed:true,log:c.name+'. '+(c.kind==='danger'?'Впереди можно остановиться или отступить.':'Можно подойти и поговорить.')};
 }
 function point(s){
  const e=current(s),c=by[e?.id];
  return c&&e.phase==='open'?{a:scope,kind:'ks50-event',n:c.name,x:e.site[0],y:e.site[1],sprite:c.sprite}:null;
 }
 function near(s,id){
  const p=point(s);return id===scope&&p&&!s.onMap&&!s.enemy&&s.hp>0&&Math.abs(s.x-p.x)+Math.abs(s.y-p.y)<=1;
 }
 function panel(s,id){
  const p=point(s);if(id!==scope||!p)return null;
  const c=by[current(s).id],opts=c.choices.filter(a=>fits(s,a)).map((a,i)=>({name:a.label,action:'ksEvent50:'+a.id,style:i===0?'primary':''}));
  return {title:p.n,sprite:p.sprite,text:c.line+(opts.length<c.choices.length?' На часть вариантов сейчас не хватает припасов или денег.':''),opts:[
   ...opts,{name:'Пройти мимо',action:'ksEvent50:pass',style:''},{name:'Вернуться позже',action:'act:dismiss',style:''}]};
 }
 function record(s,e,outcome,detail){
  const r=typeof Encounters42!=='undefined'?Encounters42.state(s):null;
  if(!r)return;
  const id='ks50:'+s.zone+':'+e.ticket,t=(e.openedAt??e.at)%1440;
  if(r.entries.some(x=>x.id===id))return;
  r.entries.push({id,code:e.code,title:by[e.id].name,where:zones[s.zone],day:day(e.openedAt??e.at)+1,time:[Math.floor(t/60),t%60].map(n=>String(n).padStart(2,'0')).join(':'),outcome,detail});r.entries=r.entries.slice(-24);
 }
 function choose(s,id,k){
  if(!near(s,id))return null;
  const r=migrate(s),e=current(s),a=by[e.id].choices.find(c=>c.id===k);
  if(k!=='pass'&&(!a||!fits(s,a)))return null;
  const gain=a?.get;
  if(a){
   if(a.pay.marks){
    if(typeof Economy43!=='undefined'){if(!Economy43.debit(s,a.pay.marks))return null;}
    else{const rest=wallet(s)-a.pay.marks;s.hub34??={};s.hub34.marks=rest;}
   }
   const pack=s.inventory??={};
   for(const [k,n] of Object.entries(a.pay.items||{}))pack[k]=qty(s,k)-n;
   for(const [k,n] of Object.entries(gain.items||{}))pack[k]=qty(s,k)+n;
   if(a.pay.parts)s.parts=count(s.parts)-a.pay.parts;
   if(gain.thirst)s.thirst=Math.max(0,count(s.thirst)+gain.thirst);
   if(gain.standing)r.standing=Math.max(-8,Math.min(8,r.standing+gain.standing));
   if(gain.lead)r.leads[gain.lead]=true;
   if(a.pay.time)s.minute=mins(s)+a.pay.time;
  }
  const log=a?.line||'Ты не стал вмешиваться. Путь остался свободным.';
  e.phase='closed';e.closedAt=mins(s);r.resolved[s.zone]=count(r.resolved[s.zone])+1;
  record(s,e,k==='retreat'?'retreated':a?'quiet':'passed',log);
  return {closed:true,log,note:log,xp:a?.xp||0,lead:gain?.lead||null,loot:{...gain?.items},standing:r.standing};
 }
 return Object.freeze({ids:Object.keys(zones),active,migrate,arrival,tick,current,point,near,panel,choose,resolve:choose,route});
});
