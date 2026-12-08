'use strict';
const ksCast50=Object.freeze({
 'ks50-dispatcher':{sprite:'nadya',name:'Ника, дежурная',height:101,tint:'#728083'},
 'ks50-broker':{sprite:'lev',name:'Федот, посредник',height:109,tint:'#82644a',art:'levidle'},
 'ks50-loader':{sprite:'timur',name:'Булат, грузчик',height:106,tint:'#8e7556'},
 'ks50-medic':{sprite:'vera',name:'Яна, фельдшер',height:101,tint:'#91987c'}
});
const ksProp50={'ks50-board':'dispatch','ks50-lamps':'radiobox','ks50-cabinet':'medkit','ks50-ledger':'dispatch','ks50-tags':'crates'};
function ksAmbient50(){
 const effect=ksQuest50(),phase=Daylight47.conditions(S).phase;
 if(S.zone===KurskWorld50.hall){
  const n=['ks50-watch','ks50-queue'];
  const list=[{a:n[0],x:0,y:10,n:'Валерий, сторож',sprite:'denis',height:101,line:effect.expired?'Подпись просрочена, но я людей не запираю. Булат во дворе оставит свежий оттиск.':'Вокзальная лестница свободна. Закрыто только то, что за стойкой, пока Ника сверяет бумагу.'}];
  if(effect.publicQueue)list.push({a:n[1],x:4,y:7,n:'Катя из прачечной',sprite:'marta',height:96,line:'В нашем доме после обвала воды по две кружки на этаж. Фильтр впервые дали не по знакомству. Подожду остальных.'});
  return list;
 }
 if(S.zone===KurskWorld50.yard){
  const list=[];
  if(effect.yardShortcutOpen)list.push({a:'ks50-mender',x:7,y:5,n:'Кирилл, ремонтник',sprite:'timur',height:98,line:'Скоба держится, створку можно не обходить. За остальное отчитываюсь на общем столе, не у посредника.'});
  if(phase==='night')list.push({a:'ks50-night',x:3,y:8,n:'Пахом, ночной обход',sprite:'levidle',height:103,line:'Я здешний до рассвета. Смотри на крайние бирки, а не на то, кто громче всех спорит.'});
  return list;
 }
 return [];
}
function ksPoints50(){
 if(!KurskWorld50.active(S.zone))return [];
 const p=(KurskWorld50.points[S.zone]||[]).map(o=>({...o,...(ksCast50[o.a]||{kind:'kursk-object',gearBox:ksProp50[o.a]})}));
 const extra=ksAmbient50(),e=KurskEvents50.point(S);return e?[...p,...extra,e]:[...p,...extra];
}
const ksAt50=id=>ksPoints50().find(p=>p.a===id)||null;
const ksQuest50=()=>KurskStory50.effects(S);
function ksArrival50(){
 if(!KurskWorld50.active(S.zone))return;
 KurskStory50.migrate(S);
 KurskEvents50.arrival(S,KurskWorld50.eventSites[S.zone],{secure:!!ksQuest50().yardShortcutOpen});
 if(S.zone===KurskWorld50.hall&&!S.flags.ks50Chapter){
  S.flags.ks50Chapter=true;
  say('Глава «Последняя накладная». Под колоннами дежурит Ника.');
  if(typeof KurskFilm50==='undefined')NpcVoice.world('ks50_radio_open');
  else KurskFilm50.queue(S,'opening');
 }
}
function ksWalk50(x,y){
 if(!KurskWorld50.active(S.zone)||S.enemy||S.onMap||!S.hp)return;
 const e=KurskEvents50.tick(S,x,y);
 const lapsed=ksQuest50().expired&&S.kurskStory50?.expired!==true;
 if(e)say(e.log);
 if(lapsed){
  S.kurskStory50.expired=true;
  const line='Накладная просрочена. Свежий оттиск ждёт во дворе у грузовой ведомости.';
  say(line);showDistrictNotice(line);
 }else if(e)showDistrictNotice(e.log);
 if(e||lapsed)save();
}
function ksInteract50(id){
 const p=ksAt50(id);if(!p||S.enemy||!S.hp||dist(S,p)>1||motion)return;
 const r=p.line?{}:id==='ks50-event'?KurskEvents50.panel(S,id):KurskStory50.inspect(S,id);if(!r)return;
 if(r.log)say(r.log);
 inTalk=id;drawerOpen=false;tab='story';q('#panel').scrollTop=0;sceneCue(id,p.sprite?'talk':'inspect');
}
const ksShop50=Object.freeze({water:[6,5],bread:[5,5],rag:[8,3]});
function ksStock50(k){
 const d=ksShop50[k];if(!d)return null;
 const night=Math.floor(S.minute/1440),v=S.kurskMarket50?.[k];
 return {night,left:Math.max(0,d[1]-(v?.night===night?v.n:0)),price:Math.max(1,Math.floor(d[0]*ksQuest50().tradeMultiplier))};
}
function ksPanel50(id){
 const event=id==='ks50-event',ambient=ksAmbient50().find(a=>a.a===id);
 const p=event?KurskEvents50.panel(S,id):ambient?{title:ambient.n,tag:'КУРСКАЯ / НОЧНАЯ СМЕНА',text:ambient.line}:KurskStory50.panel(S,id);if(!p)return '';
 const b=(p.opts||p.choices||[]).map(v=>B(v.name,v.action,v.style||''));
 if(id==='ks50-broker')for(const [k,d] of Object.entries(ksShop50)){
  const s=ksStock50(k);b.push(B(items[k].name+' · '+Economy43.money(s.price),'ksMarket50:'+k,'',!s.left||Economy43.wallet(S)<s.price));
 }
 if(!event&&!p.choices?.some(v=>v.action==='act:dismiss'))b.push(B('Отойти','act:dismiss'));
 const voice=p.voice&&SpeechBank[p.voice]?p.voice:null;
 return '<section class="district48-card"'+(voice?' data-speech="'+voice+'"':'')+'><span class="tag">'+(p.tag||'КУРСКАЯ / СЛУЧАЙНАЯ ВСТРЕЧА')+'</span><h3>'+p.title+'</h3><div class="district48-body">'+p.text+'</div>'+(voice?voiceButton():'')+'<div class="district48-actions">'+b.join('')+'</div></section>';
}
function ksChoice50(type,k){
 if(S.onMap||S.enemy||!S.hp)return render();
 if(type==='ksMarket50'){
  const p=ksAt50('ks50-broker'),r=ksStock50(k);
  if(inTalk==='ks50-broker'&&p&&dist(S,p)<=1&&r?.left&&Economy43.debit(S,r.price)){
   (S.kurskMarket50??={})[k]={night:r.night,n:ksShop50[k][1]-r.left+1};get(k);say('Федот: куплено «'+items[k].name+'».');
  }
  return render();
 }
 if(type==='ksEvent50'){
  const r=KurskEvents50.choose(S,inTalk,k);
  if(r){say(r.log);if(r.xp)xp(r.xp);inTalk=false;}
  return render();
 }
 const r=KurskStory50.choose(S,inTalk,k);
 if(r){
  say(r.log);if(r.xp)xp(r.xp);
  for(const [item,n] of Object.entries(r.goods||{})){
   if(items[item])get(item,n);else if(item==='marks')questMoney43('ks50-'+k,n);else if(item==='parts')S.parts=(S.parts||0)+n;
  }
  if(r.quest){
   // The ending owns this line. Do not resume the same dialogue over the scene or after skipping it.
   inTalk=false;drawerOpen=false;NpcVoice.endScene();
   if(typeof KurskFilm50!=='undefined')KurskFilm50.queue(S,k);
   say('Накладная сведена. Курская запомнила, как ты решил дело.');
  }
 }
 return render();
}
function ksDraw50(renderers,heroX,heroY,act,now){
 for(const p of ksPoints50()){
  const [x,y]=iso(p.x,p.y);
  if(p.sprite){
   const h=p.height||102,art=p.art||p.sprite;
   renderers.push({y,draw:()=>drawNPC(actors[art]?.naturalWidth?art:'denis',p.x,p.y,h,p.tint||'#78816b',[heroX,heroY],act,now)});
  }else if(p.gearBox)renderers.push({y,draw:()=>drawProp({sprite:p.gearBox,x,y,h:p.a==='ks50-board'?34:28},act)});
 }
}
function ksShortcut50(){
 const p=World.gates[S.zone]?.find(q=>q.contract50);
 if(!p||S.zone!==KurskWorld50.hall||S.enemy||S.onMap||!S.hp||!ksQuest50().yardShortcutOpen||!inGate(p,S.x,S.y))return;
 S.minute+=1;
 enterZone(KurskWorld50.yard,'ks50-short-hall');
 say('Через отремонтированный проход ты вышел прямо к грузовой рампе.');
}
function ksPaintGate50(ctx,gate,cells,active){
 const xy=Gates23.middle(S.zone,cells);
 if(!xy)return;
 const [x,y]=xy, width=Math.max(42,Math.min(83,cells.length*9+17));
 const world=gate.kind==='world',hue=world?'#ecc080':gate.contract50?'#bef6e1':'#a0e2b4';
 // Soft directional pool on the threshold rather than a grid-shaped marker.
 ctx.save();ctx.translate(x,y+2);ctx.scale(1,.45);ctx.globalCompositeOperation='screen';
 const pool=ctx.createRadialGradient(0,-8,3,0,-8,width);
 pool.addColorStop(0,hue+(active?'b0':'78'));pool.addColorStop(.45,hue+(active?'78':'4b'));pool.addColorStop(1,hue+'00');
 ctx.fillStyle=pool;ctx.fillRect(-width,-width-8,width*2,width*2);ctx.restore();
}
