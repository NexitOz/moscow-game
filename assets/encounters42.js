'use strict';
// Variant and recap state lives inside the existing campaign save. No network.
const Encounters42=(()=>{
 const kinds=['rescue','dogs','gang'];
 const zones={surfacesokol41:'Сокольническая площадь',park41:'Старые аллеи Сокольников',yard41:'Русаковский двор'};
 const cards={
  rescue:[
   {id:'debt',title:'Торговец в долгу',text:'Тележка поперёк прохода. Торговец шепчет: «Они пришли за водой, не за мной». У налётчиков пустые фляги. Две бутылки могут закончить дело без боя.',name:'Отдать 2 бутылки воды',need:'water',cost:2,key:'settle'},
   {id:'gate',title:'Тележка у ворот',text:'Торговец спрятался в боковом проходе, но створку заклинило. Он держит её плечом и просит две детали, чтобы открыть путь до подхода налётчиков.',name:'Отдать 2 детали и открыть выход',need:'parts',cost:2,key:'repair'},
   {id:'signal',title:'Тревога у тележки',text:'Торговец трижды стучит в крышку ящика. Налётчики уже рядом. Если вмешаешься, придётся иметь дело со всеми сразу. Времени на обход почти нет.',limit:16,count:3}
  ],
  dogs:[
   {id:'guard',title:'Стая всё ещё на посту',text:'Псы не трогают погибшего: стерегут форму и сумку. Один реагирует на шелест припасов. Можно отвлечь стаю и забрать сумку без боя.',name:'Оставить хлеб и забрать сумку',need:'bread',cost:1,key:'lure'},
   {id:'patrol',title:'Стая обходит двор',text:'Рядом с погибшим одна собака, остальные идут по проходам и отрезают путь к сумке. Если решишь драться, следи за тылом.',count:3,flank:true},
   {id:'medicine',title:'Утерянная аптечка',text:'В просвете виден погибший солдат. Красная аптечка вывалилась из его сумки, пока двое псов стаскивали её под навес. Уходить надо по той же дороге.',count:2}
  ],
  gang:[
   {id:'toll',title:'Чужая тропа',text:'Люди у огня объявили переход своим. Заводила предлагает пропустить тебя без драки за две бутылки воды. Отказ в лицо они воспримут как вызов.',name:'Отдать 2 бутылки за проход',need:'water',cost:2,key:'toll'},
   {id:'dream',title:'Огонь без дыма',text:'Люди у бочки предлагают посидеть до рассвета. Что-то не так: дым не поднимается, а голоса повторяются. Если остаться, можно потерять несколько игровых дней.'},
   {id:'split',title:'Спор у бочки',text:'Двое у огня спорят, кто теперь главный. Если завести разговор, один уйдёт, но второй и его приятель останутся. Или можно обойти их сейчас.',name:'Сказать, что дозор уже в пути',cost:0,key:'bluff',count:3}
  ]
 };
 const legacy={rescue:'Торговца зажали',dogs:'Стая у солдата',gang:'Компания у огня'};
 const outcomes={missed:'Торговца не удалось спасти',passed:'Ушёл в обход',retreated:'Вышел из боя',rescued:'Торговец спасён, награда ждёт',reward:'Получена награда',won:'Выиграл бой',quiet:'Решил без боя',lostTime:'Вернулся спустя несколько суток',bluff:'Расколол компанию и вступил в бой'};
 const modDay=x=>(((Number(x)||0)%1440)+1440)%1440;
 const ticketId=(z,t)=>z+':'+t;
 function hash(n,str){
  for(const c of str)n=Math.imul(n^c.charCodeAt(0),16777619);
  n=Math.imul(n^(n>>>16),0x7feb352d);n=Math.imul(n^(n>>>15),0x846ca68b);
  return (n^(n>>>16))>>>0;
 }
 function state(s,rng=Math.random){
  const v=s.sokol41??={};
  if(!v.enc42||!Number.isInteger(v.enc42.seed)||v.enc42.seed<0||v.enc42.seed>0xffffffff){
   const secure=rng===Math.random&&typeof globalThis.crypto?.getRandomValues==='function';
   v.enc42={seed:secure?globalThis.crypto.getRandomValues(new Uint32Array(1))[0]:Math.floor(rng()*0x100000000)>>>0,recent:[],entries:[]};
   Object.entries(v.events||{}).filter(([z,e])=>zones[z]&&kinds.includes(e?.kind)).sort((a,b)=>a[1].ticket-b[1].ticket)
    .forEach(([zone,e])=>v.enc42.recent.push({zone,kind:e.kind,style:e.style42||null,site:e.site}));
  }
  v.enc42.recent=Array.isArray(v.enc42.recent)?v.enc42.recent.slice(-9):[];
  v.enc42.entries=Array.isArray(v.enc42.entries)?v.enc42.entries.slice(-24):[];
  return v.enc42;
 }
 function weighted(ns,roll){
  let x=roll*ns.reduce((sum,o)=>sum+o[1],0);
  for(const [k,w] of ns){x-=w;if(x<0)return k;}
  return ns[ns.length-1][0];
 }
 function pick(s,ticket,sites,rng){
  const r=state(s,rng), zone=s.zone, hour=modDay(s.minute), day=Math.floor((Number(s.minute)||0)/1440), night=hour<410||hour>=1110;
  const roll=purpose=>hash(r.seed^2166136261,[ticket,zone,day,purpose].join('/'))/4294967296;
  const w={surfacesokol41:[6,3,3],park41:[3,7,3],yard41:[5,4,5]}[zone].slice();
  w[night?2:0]+=3;
  const tail=r.recent.slice(-1)[0],local=r.recent.filter(x=>x.zone===zone).slice(-1)[0];
  const kind=weighted(kinds.map((k,i)=>[k,w[i]*(local?.kind===k?0.45:1)]).filter(([k])=>k!==tail?.kind),roll('kind'));
  const prev=r.recent.filter(x=>x.kind===kind).slice(-1)[0];
  const favorites=(kind==='rescue'?[s.inventory?.water>=2?6:3,s.parts>=2?6:3,night?5:3]:
    kind==='dogs'?[s.inventory?.bread>=1?6:3,night?6:3,4]:[s.inventory?.water>=2?6:3,night?6:3,4]);
  const card=weighted(cards[kind].map((c,i)=>[c,favorites[i]]).filter(([c])=>c.id!==prev?.style),roll('style'));
  const spots=sites.filter(p=>p.join('/')!==local?.site?.join('/'));
  const p=spots[Math.floor(roll('position')*spots.length)]||sites[0];
  r.recent.push({zone,kind,style:card.id,site:p.slice()});
  r.recent=r.recent.slice(-9);
  return {kind,ticket,day,site:p.slice(),count:card.count||2+Math.floor(roll('foes')*2),gift:Math.floor(roll('gift')*5),variant:Math.floor(roll('gear')*3),dayLength:2+Math.floor(roll('days')*2),style42:card.id,minute42:Number(s.minute)||0,code42:'S'+hash(r.seed,String(ticket)+'/'+zone).toString(36).toUpperCase()};
 }
 const cardFor=e=>cards[e?.kind]?.find(c=>c.id===e.style42)||null;
 function record(s,e,outcome,detail=''){
  if(!s||!e||!zones[s.zone]||!outcomes[outcome])return;
  const r=state(s),id=ticketId(s.zone,e.ticket);
  const old=r.entries.findIndex(x=>x.id===id);
  if(old>=0){
   if(r.entries[old].outcome!=='rescued'||outcome!=='reward')return r.entries[old];
   detail=[r.entries[old].detail,detail].filter(Boolean).join(' ');
  }
  const time=modDay(e.minute42??(e.day===Math.floor((Number(s.minute)||0)/1440)?s.minute:0));
  const entry={id,code:e.code42||'S41-'+e.ticket,title:cardFor(e)?.title||legacy[e.kind]||'Встреча в районе',where:zones[s.zone],day:Number(e.day||0)+1,time:Math.floor(time/60).toString().padStart(2,'0')+':'+Math.floor(time%60).toString().padStart(2,'0'),outcome,detail};
  if(old>=0)r.entries[old]=entry;
  else r.entries.push(entry);
  r.entries=r.entries.slice(-24);
  return entry;
 }
 function recap(e){return ['Москва: Нулевая линия • '+e.code,e.title+' / '+e.where,'День '+e.day+', '+e.time+'. '+(outcomes[e.outcome]||'')+'.',e.detail].filter(Boolean).join('\n');}
 let restore=null;
 const retainFocus=e=>{if(active()&&!modal().contains(e.target))document.getElementById('enc42-close').focus();};
 const modal=()=>document.getElementById('enc42-overlay');
 const active=()=>typeof document!=='undefined'&&!!modal();
 function close(){
  if(!active())return false;
  document.removeEventListener('focusin',retainFocus);modal().remove();const prev=restore;restore=null;prev?.isConnected&&prev.focus();return true;
 }
 function el(tag,id,copy){const o=document.createElement(tag);if(id)o.id=id;if(copy)o.textContent=copy;return o;}
 function show(s){
  if(active())return;
  restore=document.activeElement;
  const data=s.sokol41?.enc42?.entries||[],root=el('div','enc42-overlay'),box=el('section','enc42-dialog');
  root.setAttribute('role','presentation');box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-labelledby','enc42-title');
  const top=el('header','enc42-head'),title=el('h2','enc42-title','Истории района'),x=el('button','enc42-close','Закрыть'),list=el('div','enc42-list');
  x.type='button';x.onclick=close;
  top.append(title,x);box.append(top,list);
  if(!data.length)list.append(el('p',null,'Здесь появятся итоги встреч в районах Москвы. Дойди до конца встречи, чтобы записать её.'));
  for(const e of [...data].reverse()){
   const article=el('article'),h=el('h3',null,e.title),p=el('p',null,e.where+' · День '+e.day+' · '+e.time+' · '+e.code),result=el('div',null,[outcomes[e.outcome],e.detail].filter(Boolean).join('. ')),copy=el('button',null,'Копировать историю'),status=el('div');
   copy.type='button';status.setAttribute('role','status');
   copy.onclick=async()=>{
    const str=recap(e);
    try{if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(str);status.textContent='История скопирована';return;}}catch{}
    let manual=article.querySelector('textarea');if(!manual){manual=el('textarea');manual.readOnly=true;manual.setAttribute('aria-label','Текст истории для копирования');article.append(manual);}
    manual.value=str;manual.focus();manual.select();
    let ok=false;try{ok=document.execCommand('copy');}catch{}
    status.textContent=ok?'История скопирована':'Выдели текст и скопируй его через меню телефона.';
   };
   article.append(h,p,result,copy,status);list.append(article);
  }
  root.append(box);root.onclick=e=>{if(e.target===root)close();};
  root.addEventListener('keydown',e=>{
   if(e.key==='Escape'){e.preventDefault();e.stopPropagation();close();return;}
   if(e.key!=='Tab')return;
   const targets=[...box.querySelectorAll('button,textarea')],first=targets[0],last=targets[targets.length-1];
   if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
   else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
  });
  document.body.append(root);document.addEventListener('focusin',retainFocus);x.focus();
 }
 return Object.freeze({state,pick,cardFor,record,recap,show,close,active});
})();
