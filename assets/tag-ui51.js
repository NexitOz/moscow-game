'use strict';
const tagCast51={'tg51-caretaker':{sprite:'zoya',h:100,tint:'#9c896b'},'tg51-mechanic':{sprite:'timur',h:100,tint:'#899e9a'},'tg51-courier':{sprite:'asya32',h:97,tint:'#a89479'}};
const tagProps51={'tg51-notice':'dispatch','tg51-tags':'suitcase','tg51-battery':'crates','tg51-recorder':'radiobox','tg51-hazard':'radiobox'};
const tgQuest51=()=>TagStory51.effects(S);
function tgArrival51(){
 if(!TagWorld51.active(S.zone))return;
 TagStory51.migrate(S);TagRisk51.state(S);TagEvents51.arrival(S,TagWorld51.eventSites[S.zone]);
 if(S.zone===TagWorld51.hall&&!S.flags.tg51Chapter){S.flags.tg51Chapter=true;say('Глава «Глухой эфир». На Кольцевой Таганской жди Зою у стола.');}
}
function tgWalk51(x,y){
 if(!TagWorld51.active(S.zone)||S.enemy||S.onMap||!S.hp)return;
 const e=TagEvents51.tick(S,x,y);if(e){say(e.log);showDistrictNotice(e.log);save();}
}
function tgPoints51(){
 if(!TagWorld51.active(S.zone))return [];
 const p=(TagWorld51.points[S.zone]||[]).map(o=>({...o,...(tagCast51[o.a]||{kind:'tag51-object',prop:tagProps51[o.a]||'crates'})}));
 const q=TagEvents51.point(S);return q?[...p,q]:p;
}
const tgAt51=id=>tgPoints51().find(p=>p.a===id)||null;
function tgDraw51(renderers,heroX,heroY,act,now){
 for(const p of tgPoints51()){
  const [x,y]=iso(p.x,p.y);
  if(p.sprite)renderers.push({y,draw:()=>drawNPC(actors[p.sprite]?.naturalWidth?p.sprite:'denis',p.x,p.y,p.h||102,p.tint||'#78816b',[heroX,heroY],act,now)});
  else renderers.push({y,draw:()=>drawProp({sprite:p.prop,x,y,h:p.a==='tg51-hazard'?43:52},act)});
 }
}
function tgInteract51(id){
 const p=tgAt51(id);if(!p||S.enemy||!S.hp||dist(S,p)>1||motion)return;
 if(id==='tg51-recorder'&&!TagRisk51.state(S).resolved){
  say('Запись за сторожем. Сначала осмотри пульт рядом со служебным постом.');showDistrictNotice('Сначала осмотри пульт сторожа. У прохода есть обход.');return;
 }
 if(id!==TagRisk51.start){
  const r=id==='tg51-event'?TagEvents51.panel(S,id):TagStory51.inspect(S,id);if(!r)return;
  if(r.log)say(r.log);
 }
 inTalk=id;drawerOpen=false;tab='story';q('#panel').scrollTop=0;sceneCue(id,p.sprite?'talk':'inspect');
}
const tgStock51={water:4,rag:3};
function tgPrice51(k){
 const f=tgQuest51();return k==='water'?(f.openAir?4:6):(f.shiftSupply?4:8);
}
function tgMarket51(k){
 if(!Object.hasOwn(tgStock51,k))return null;
 const day=Math.floor(S.minute/1440),r=S.tagMarket51?.[k];
 return {day,price:tgPrice51(k),used:r?.day===day?Math.min(tgStock51[k],Math.max(0,r.n||0)):0};
}
function tgHint51(){
 if(S.zone===TagWorld51.street)return 'Найди доску на площади. Затем спустись на Кольцевую.';
 if(tgQuest51().completed)return 'Выбор изменил цены у Зои. Во дворе и у пульта ещё остались поручения.';
 if(TagRisk51.state(S).resolved)return 'Доступ к записи открыт. Сверь её с объявлением и поговори с Зоей.';
 return 'Поговори с Зоей. В релейной можно подготовиться, решить вопрос навыком или обойти сторожа.';
}
function tgPanel51(id){
 let p;
 if(id===TagRisk51.start){
  const t=TagRisk51.state(S);
  p={title:'Релейный сторож',tag:'ТАГАНСКАЯ / СЛУЖЕБНЫЙ ПОСТ',text:t.resolved?'Сторож больше не мешает. Запись можно осмотреть.':'Сторож закрывает подход к записи. Когда он подсветит клетки, смени позицию: броня корпуса раскрывается сразу после удара. Текущая защита: '+TagRisk51.armor(S)+'. Для прямой схватки лучше иметь защиту от 3. У пульта есть и безопасные варианты.',choices:t.resolved?[]:TagRisk51.offered(S).map(o=>({name:o.label,action:'tg51risk:'+o.id,disabled:o.disabled,style:o.id==='guided'?'':'primary'}))};
 }else p=id==='tg51-event'?TagEvents51.panel(S,id):TagStory51.panel(S,id);
 if(!p)return '';
 const b=(p.opts||p.choices||[]).map(v=>B(v.name,v.action,v.style||'',!!v.disabled));
 if(id==='tg51-caretaker')for(const [k,n] of Object.entries(tgStock51)){
  const s=tgMarket51(k);b.push(B(items[k].name+' · '+Economy43.money(s.price),'tg51market:'+k,'',s.used>=n||Economy43.wallet(S)<s.price));
 }
 if(!(p.opts||p.choices||[]).some(a=>a.action==='act:dismiss'))b.push(B('Отойти','act:dismiss'));
 return '<section class="district48-card"><span class="tag">'+(p.tag||'ТАГАНСКАЯ / ВСТРЕЧА')+'</span><h3>'+p.title+'</h3><div class="district48-body">'+p.text+'</div><div class="district48-actions">'+b.join('')+'</div></section>';
}
function tgTryFight51(){
 const at=TagWorld51.foe,from=TagWorld51.battleSpawn;
 if(!at||!from||!TagWorld51.floor(S.zone,at.x,at.y)||!TagWorld51.floor(S.zone,from[0],from[1]))return false;
 [S.x,S.y]=from;
 return beginBattle('tagrelay',{id:TagRisk51.foe,name:'Релейный сторож',x:at.x,y:at.y,flag:'tg51Cleared',hp:42});
}
function tgEvade51(){
 if(S.enemy?.id!==TagRisk51.foe||S.zone!==TagWorld51.vent||!S.hp||!World.spawn[S.zone+':'+TagWorld51.hall]||S.ap<2)return render();
 S.enemy=null;S.stance='stand';S.ap-=2;stopMove();turnAnim=null;enemyAnim=null;aim=false;Visuals.clear();cameraZone='';
 [S.x,S.y]=World.spawn[S.zone+':'+TagWorld51.hall];
 S.minute+=4;say('Ты вышел из зоны сторожа к началу релейной. Подготовься или вернись к обходу.');return render();
}
function tgChoose51(type,k){
 if(S.onMap||S.enemy||!S.hp||motion)return render();
 const p=tgAt51(inTalk);if(!p||dist(S,p)>1)return render();
 if(type==='tg51risk'){
  if(inTalk!==TagRisk51.start)return render();
  const r=TagRisk51.take(S,k);if(!r)return render();
  inTalk=false;drawerOpen=false;say(r.log);if(r.xp)xp(r.xp);if(r.fight)tgTryFight51();
  return render();
 }
 if(type==='tg51market'){
  if(inTalk!=='tg51-caretaker')return render();
  const s=tgMarket51(k);if(!s||s.used>=tgStock51[k]||!Economy43.debit(S,s.price))return render();
  (S.tagMarket51??={})[k]={day:s.day,n:s.used+1};get(k);say('Зоя: куплено «'+items[k].name+'».');return render();
 }
 if(type==='tg51event'&&inTalk!=='tg51-event')return render();
 const r=type==='tg51event'?TagEvents51.choose(S,inTalk,k):TagStory51.choose(S,inTalk,k);if(!r)return render();
 if(r.log)say(r.log);if(r.xp)xp(r.xp);
 for(const [k,n] of Object.entries(r.goods||{})){
  if(items[k])get(k,n);else if(k==='parts')S.parts=(S.parts||0)+n;else if(k==='marks')questMoney43('tg51-'+type+'-'+inTalk,n);
 }
 if(r.quest){say('Таганская вернула эфир. Выбор изменил выдачу у Зои.');inTalk=false;}
 if(type==='tg51event')inTalk=false;
 return render();
}
function tgVictory51(e){
 const r=TagRisk51.victory(S,e);if(!r)return;
 S.flags.tg51Cleared=true;S.parts=(S.parts||0)+r.parts;xp(r.xp);say(r.log);
}
