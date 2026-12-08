(function(root,factory){
 const api=factory();
 if(typeof module==='object'&&module.exports)module.exports=api;else root.Dispatch32=api;
})(typeof globalThis==='object'?globalThis:this,function(){
 'use strict';
 const max=6, hour=3600000, every=3*hour, cooldown=24*hour;
 const board=Object.freeze({a:'dispatch32',n:'Доска вылазок',zone:'rizh',x:6,y:8,kind:'dispatch'});
 const jobs=Object.freeze([
  ['tags','Список проверенных проходов',1,'medved',4,7,'Медведково','Сумка за скамьёй','Забери конверт с отметками о проходах из сумки за скамьёй в ближнем зале Медведкова.',{water:1,bread:1}],
  ['seals','Пломба для диспетчерской',2,'babush',5,7,'Бабушкинская','Пакет у основания колонны','У сухой колонны в ближнем зале Бабушкинской остался пакет с новой пломбой. Принеси его, не вскрывая.',{rag:1,water:1}],
  ['gauges','Дежурный манометр',2,'sviblovo',4,6,'Свиблово','Футляр у колонны','Найди футляр с манометром возле караульного поста Свиблова. По нему сверят давление на Рижской.',{rag:1,bread:1}]
 ].map(([id,title,cost,zone,x,y,site,n,text,reward])=>Object.freeze({id,title,cost,site,text,reward:Object.freeze(reward),point:Object.freeze({a:'dispatch32-'+id,n,zone,x,y,kind:'dispatch',job:id})})));
 const byId=id=>jobs.find(j=>j.id===id)||null;
 const stamp=(n,fallback)=>Number.isSafeInteger(n)&&n>=0?n:fallback;
 const amount=n=>Number.isSafeInteger(n)?Math.min(max,Math.max(0,n)):max;
 const wall=now=>stamp(now,Date.now());
 function migrate(s,now=Date.now()){
  const w=wall(now), raw=s.dispatch32, oldRefill=stamp(raw?.refillAt,w);
  const seen=Math.max(w,oldRefill,stamp(raw?.seenAt,w));
  const done={};
  for(const j of jobs){
   const t=stamp(raw?.done?.[j.id],-1);
   if(t>=0&&t<=seen)done[j.id]=t;
  }
  let refillAt=oldRefill, energy=amount(raw?.energy);
  if(energy<max){
   const ticks=Math.min(max-energy,Math.floor((seen-refillAt)/every));
   energy+=ticks;refillAt+=ticks*every;
  }
  // No idle credit accumulates at maximum. Future elapsed time never gets counted twice.
  if(energy===max)refillAt=seen;
  const j=byId(raw?.active?.id);
  const active=j?{id:j.id,found:raw.active.found===true}:null;
  return s.dispatch32={energy,refillAt,seenAt:seen,done,active};
 }
 function claim(s,now=Date.now()){
  const d=migrate(s,now);
  return {energy:d.energy,max,nextAt:d.energy===max?null:d.refillAt+every,now:d.seenAt};
 }
 const near=(s,p)=>s?.zone===p.zone&&Number.isFinite(s.hp)&&s.hp>0&&!s.enemy&&!s.onMap&&
  Number.isInteger(s.x)&&Number.isInteger(s.y)&&Math.abs(s.x-p.x)+Math.abs(s.y-p.y)<=1;
 function points(s){
  if(!s||s.onMap||s.hp<=0)return [];
  const j=byId(s.dispatch32?.active?.id);
  return [s.zone===board.zone?board:null,j&&!s.dispatch32.active.found&&s.zone===j.point.zone?j.point:null].filter(Boolean);
 }
 const open=s=>['clinic','registry'].includes(s?.rizhOutcome);
 const fail=reason=>({ok:false,reason});
 function status(d,j){
  const prev=jobs[jobs.indexOf(j)-1];
  if(prev&&d.done[prev.id]===undefined)return 'locked';
  if(d.done[j.id]!==undefined&&d.seenAt<d.done[j.id]+cooldown)return 'cooldown';
  if(d.active)return 'active';
  if(d.energy<j.cost)return 'energy';
  return null;
 }
 function accept(s,id,now=Date.now()){
  const j=byId(id);if(!j)return fail('unknown');
  if(!near(s,board))return fail('position');
  if(!open(s))return fail('story');
  const d=migrate(s,now),reason=status(d,j);if(reason)return fail(reason);
  d.energy-=j.cost;d.active={id,found:false};
  return {ok:true,job:j,log:'Взято поручение: «'+j.title+'». Цель: '+j.site+'.'};
 }
 function find(s,id,now=Date.now()){
  const j=byId(typeof id==='string'?id.replace(/^dispatch32-/,''):id);if(!j)return fail('unknown');
  if(!near(s,j.point))return fail('position');
  if(s.dispatch32?.active?.id!==j.id||s.dispatch32.active.found)return fail('inactive');
  migrate(s,now).active.found=true;
  return {ok:true,job:j,log:'Находка записана. Вернись к доске вылазок на Рижской.'};
 }
 function turnIn(s,id,now=Date.now()){
  const j=byId(id);if(!j)return fail('unknown');
  if(!near(s,board))return fail('position');
  if(s.dispatch32?.active?.id!==id||!s.dispatch32.active.found)return fail('inactive');
  const d=migrate(s,now);
  if(d.done[id]!==undefined&&d.seenAt<d.done[id]+cooldown)return fail('cooldown');
  const inv=s.inventory??={};
  for(const [k,n] of Object.entries(j.reward))inv[k]=(inv[k]||0)+n;
  d.done[id]=d.seenAt;d.active=null;
  return {ok:true,job:j,reward:j.reward,log:'Поручение «'+j.title+'» закрыто. Припасы в рюкзаке.'};
 }
 const resource={water:'вода',bread:'хлеб',rag:'перевязь'};
 const duration=ms=>{const m=Math.max(1,Math.ceil(ms/60000)),h=Math.floor(m/60);return h?h+' ч '+m%60+' мин':m+' мин';};
 function screen(s,now=Date.now()){
  const wallet=claim(s,now),d=s.dispatch32;
  const e=wallet.nextAt?'Следующая единица через '+duration(wallet.nextAt-wallet.now)+'.':'Запас полный.';
  const btn=(text,action,off=false)=>'<button type="button" class="primary" data-do="'+action+'"'+(off?' disabled':'')+'>'+text+'</button>';
  return '<section class="dispatch32"><div class="tag">РИЖСКАЯ / ПОВТОРНЫЕ ВЫЛАЗКИ</div><h3>Доска вылазок</h3><p><strong>Энергия '+wallet.energy+'/'+wallet.max+'</strong> · '+e+' Она нужна только для взятия поручений, а не для сюжета и передвижения.</p>'+
   jobs.map(j=>{
    const yes=d.active?.id===j.id,r=open(s)?status(d,j):'story',wait=r==='cooldown'?duration(d.done[j.id]+cooldown-d.seenAt):null;
    const hint=yes?(d.active.found?'Находка у тебя. Сдай её здесь.':'В пути: '+j.site+'. '+j.text):r==='story'?'Ася откроет доску после решения у распределительного щита.':r==='locked'?'Сначала выполни предыдущее поручение.':r==='active'?'Сначала закончи открытую вылазку.':r==='energy'?'Не хватает энергии.':wait?'Новый заказ через '+wait+'.':'Заказ доступен.';
    const reward=Object.entries(j.reward).map(([k,n])=>resource[k]+' ×'+n).join(', ');
    return '<article class="vdnh-brief"><h3>'+j.title+'</h3><p>'+j.site+' · энергия: '+j.cost+' · награда: '+reward+'</p><p>'+hint+'</p>'+
      (yes?(d.active.found?btn('Сдать поручение','dispatchturnin:'+j.id):''):btn('Взять поручение','dispatchaccept:'+j.id,!!r))+'</article>';
   }).join('')+btn('Отойти','act:dismiss')+'</section>';
 }
 return Object.freeze({max,every,cooldown,board,jobs,points,migrate,claim,accept,find,turnIn,screen});
});
