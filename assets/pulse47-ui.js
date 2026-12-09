'use strict';
// Wrist terminal used from the game scene, the district map and the city atlas.
let pulseMap47=false, pulseCity47=false, pulseChoice47=null, reopenPulse47=false, fall47=0;
const pulseActions47=Object.freeze({
 wait30:'Ждать 30 мин',wait60:'Ждать 1 час',wait180:'Ждать 3 часа',dawn:'До рассвета',sleep120:'Спать 2 часа',sleep360:'Спать 6 часов'
});
const time47=m=>[Math.floor((m%1440)/60),m%60].map(n=>String(n).padStart(2,'0')).join(':');
function travelBusy47(){
 return !!(S.journey||S.explore28?.j||S.city30?.trip||S.city30?.discovery);
}
function surface47(){
 if(!S.onMap)return ['square','yard','depot','roadyard','draincache','railcache','raiderden','park41','yard41','rok45-street','rok45-loop','east43-street','cherk44-street','mir-garden','kitay48-street','kursk50-street','kursk50-yard','tag51-street'].includes(S.zone)||S.zone.startsWith('surface');
 return true;
}
function terrain47(){
 if(S.onMap&&S.city30?.open){
  const t=CityWalk30.terrain(CityTravel30.current());
  if(t)return t;
 }
 return surface47()?'urban':'metro';
}
function lifeWarnings47(r){
 if(!r?.warnings.length)return;
 r.warnings.forEach(line=>say(line));
 if(Front.playing()&&!S.onMap)showDistrictNotice(r.warnings.at(-1));
}
function syncLife47(terrain=terrain47()){
 const r=Survival47.sync(S,{terrain});lifeWarnings47(r);
 if(!Survival47.status(S).canRun)S.run=false;
 return r;
}
function restGuard47(){
 if(S.enemy||!S.hp)return 'Сейчас нельзя отдыхать.';
 if(useScene||motion||turnAnim)return 'Сначала остановись.';
 if(S.onMap&&travelBusy47())return 'Сначала остановись и закончи текущее событие на маршруте.';
 if(roadOn()||idleThreats().some(p=>dist(p,S)<=5))return 'Рядом опасность. Уйди в безопасное место.';
 return '';
}
function rationPoints47(){
 return !S.onMap&&!S.enemy&&S.hp?Rations47.locs(S).map(p=>({...p,a:p.a||p.id,n:p.n||p.label,prop:p.prop||'crates',kind:'ration47'})):[];
}
const rationAt47=id=>rationPoints47().find(p=>p.a===id)||null;
const rationNear47=p=>!!p&&Math.abs(p.x-S.x)+Math.abs(p.y-S.y)<=1;
function shelter47(){return S.onMap?null:Rations47.restSite(S);}
function pulsePreview47(k){
 return Survival47.forecast(S,k,{safe:!!shelter47(),terrain:terrain47(),maxHP:Combat.maxHP(S)});
}
function pulsePanel47(city=false){
 const s=Survival47.status(S),d=Daylight47.conditions(S),bed=shelter47(),guard=restGuard47();
 const stat=(n,v,max)=>'<div class="p47-track'+(v>=max*.77?' p47-high':'')+'"><label>'+n+' <b>'+v+'/'+max+'</b></label><meter min="0" max="'+max+'" value="'+v+'"></meter></div>';
 const rations=Object.entries({water:'Пить воду',bread:'Съесть хлеб'}).map(([k,n])=>B(n+' · '+(S.inventory[k]||0),'p47:eat-'+k,'',!S.inventory[k]||!!useScene||(S.onMap&&travelBusy47())||!!S.enemy&&S.ap<2));
 const help=Rations47.canRecover(S);
 const ration=help?B('Использовать аварийный запас','p47:recover','p47-amber',S.onMap&&travelBusy47()):'';
 const nearest=!S.onMap&&!S.enemy&&rationPoints47().sort((a,b)=>dist(S,a)-dist(S,b))[0];
 const route=nearest?B('К припасам · '+nearest.n,'p47:find',''):'';
 const forecast=pulseChoice47&&pulsePreview47(pulseChoice47);
 const kursk=S.zone.startsWith('kursk50-')&&!S.onMap?KurskStory50.effects(S):null;
 const timed=!!(S.cherk44?.brief&&!S.cherk44?.relay&&S.zone.startsWith('cherk44')||S.rok45?.side?.aid==='accepted'&&S.zone.startsWith('rok45')||kursk?.deadline!==null&&kursk?.deadline!==undefined&&!kursk.expired);
 const manifest=kursk?.expired?'<p class="p47-warn">Курская: накладная просрочена. Свежий оттиск ждёт у ведомости во дворе.</p>':Number.isFinite(kursk?.deadline)?'<p class="p47-note">Курская: накладная действительна до '+time47(kursk.deadline)+'.</p>':'';
 const preview=forecast?.allowed?'<div class="p47-preview"><strong>'+time47(forecast.before.minute)+' → '+time47(forecast.after.minute)+'</strong><p>Усталость '+forecast.before.fatigue+' → '+forecast.after.fatigue+' · ОЗ '+forecast.before.hp+' → '+forecast.after.hp+'</p><p>Голод '+forecast.before.hunger+' → '+forecast.after.hunger+' · Жажда '+forecast.before.thirst+' → '+forecast.after.thirst+'</p><small>'+forecast.reason+'</small>'+(timed?'<p class="p47-warn">Активное поручение ограничено по времени. Ожидание может изменить его исход.</p>':'')+B('Подтвердить '+(pulseChoice47.startsWith('sleep')?'сон':'ожидание'),'p47:commit','primary',!!guard||!forecast.minutes)+'</div>':'';
 const sleep=bed?'Место для сна: '+(bed.label||bed.n||'укрытие'):S.onMap?'На карте можно переждать, но не устроиться на ночлег.':'Сон доступен у лежанки. На Комсомольской ищи стол Иры, на Проспекте Мира — приёмную Веры.';
 return '<section class="pulse47" data-phase47="'+d.phase+'" aria-label="Наручный терминал Пульс"><header><div class="p47-wrist" aria-hidden="true"><div><i></i><i></i><i></i></div></div><div><span>ПОЛЕВОЙ ТЕРМИНАЛ • 04</span><h3>ПУЛЬС</h3></div><div class="p47-clock"><b>'+time47(S.minute)+'</b><small>'+d.label+' · день '+(1+Math.floor(S.minute/1440))+'</small></div></header>'+
 '<div class="p47-grid">'+stat('Голод',s.hunger,9)+stat('Жажда',s.thirst,9)+stat('Усталость',s.fatigue,12)+'</div>'+
 '<p class="'+(s.weak?'p47-warn':'p47-note')+'">'+(s.weak?'Бег недоступен: '+s.reason+'. ОД за ход: '+Combat.maxAP(S)+(s.apPenalty?' (−'+s.apPenalty+')':'')+'.':'Нагрузку переносишь нормально.')+'</p>'+
 '<small class="p47-note">'+d.caption+'</small>'+manifest+'<div class="p47-actions">'+rations.join('')+ration+route+'</div>'+
 '<div class="p47-block"><h4>ОТДЫХ И ВРЕМЯ</h4><p>'+ (guard||sleep)+'</p><div class="p47-actions">'+Object.entries(pulseActions47).map(([k,n])=>B(n,'p47:'+k,pulseChoice47===k?'active':'',!!guard||k.startsWith('sleep')&&!bed)).join('')+'</div>'+preview+'</div>'+
 B('Закрыть терминал','p47:close','p47-close')+'</section>';
}
function pulseButton47(){
 const v=Survival47.status(S);
 return B(v.weak?'Пульс !':'Пульс','p47:show',v.weak?'p47-danger':'' ,!S.hp);
}
function takeRation47(id,k){
 const p=rationAt47(id);
 if(!rationNear47(p))return;
 const r=k==='kit'?Rations47.emergency(S):Rations47.take(S,id,k);
 if(r?.log)say(r.log);else if(r?.reason)say(r.reason);
 for(const [a,n] of Object.entries(r?.goods||{}))get(a,n);
 if(r?.goods)Soundscape.emit('crate',.45);
}
function rationPanel47(id){
 const p=rationAt47(id),r=Rations47.stock(S,id);
 if(!p||!r)return '';
 const b=(k,n)=>B(n+' · '+(r.items[k]?.count||0),'ration47:'+k,'primary',!r.items[k]?.count);
 const note=[r.body,...[...new Set(Object.values(r.items).map(i=>i.reason).filter(Boolean))]].filter(Boolean).join(' ');
 const rescue=Rations47.canEmergency(S)?B('Взять аварийный пакет','ration47:kit','p47-amber'):'';
 return '<section class="pulse47 p47-ration"><h3>'+p.n+'</h3><p>'+(note||'Выдают по мере пополнения запаса. Можно вернуться в другой день.')+'</p><div class="p47-actions">'+b('water','Взять воду')+b('bread','Взять хлеб')+rescue+B('Открыть «Пульс»','p47:show')+B('Отойти','act:dismiss')+'</div></section>';
}
function handlePulse47(k,city=false){
 if(!S.hp)return;
 const repaint=()=>{if(city&&CityUI29.active()){save();CityUI29.refresh();}else render();};
 if(k==='show'){
  pulseChoice47=null;
  if(city){pulseCity47=true;return repaint();}
  if(S.onMap){pulseMap47=true;return repaint();}
  if(motion)stopMove();tab='survival';inTalk=false;drawerOpen=true;compareKey=null;aim=false;q('#panel').scrollTop=0;return repaint();
 }
 if(k==='close'){
  pulseChoice47=null;
  if(city)pulseCity47=false;else if(S.onMap)pulseMap47=false;else return closeDrawer();
  return repaint();
 }
 if(k==='find'){
  const loc=rationPoints47().sort((a,b)=>dist(S,a)-dist(S,b))[0];if(loc&&!S.enemy){inTalk=false;drawerOpen=false;tab='story';moveToPOI(loc);}return repaint();
 }
 if(k==='recover'){
  if(S.enemy||S.onMap&&travelBusy47())return;
  const r=Rations47.recover(S),t=r?.relief;if(t){
   S.thirst=Math.max(0,S.thirst-(t.thirst?4:0));S.hunger=Math.max(0,S.hunger-(t.hunger?4:0));
   if(r.log)say(r.log);
   Soundscape.emit('drink',.54);
  }else if(r?.reason)say(r.reason);
  return repaint();
 }
 if(k==='eat-water'||k==='eat-bread'){
  const key=k.slice(4);
  if(!S.inventory[key]||useScene)return;
  if(!S.onMap){reopenPulse47=true;use(key);if(!useScene)reopenPulse47=false;return repaint();}
  if(travelBusy47())return;
  --S.inventory[key];consumeLife47(key);Soundscape.emit(key==='water'?'use_water':'use_bread',.75);
  return repaint();
 }
 if(k==='commit'){
  if(!pulseChoice47||restGuard47())return repaint();
  const choice=pulseChoice47;const r=Survival47.rest(S,choice,{safe:!!shelter47(),terrain:terrain47(),maxHP:Combat.maxHP(S)});
  pulseChoice47=null;
  if(r.allowed&&r.minutes){lifeWarnings47(r);say((choice.startsWith('sleep')?'Отдых закончен.':'Ожидание закончилось.')+' '+Daylight47.conditions(S).label+', '+time47(S.minute)+'.');fall47=0;Soundscape.emit(choice.startsWith('sleep')?'cloth':'paper',.52);if(!S.onMap)posDiscover(S.x,S.y);}
  return repaint();
 }
 if(Object.hasOwn(pulseActions47,k)&&!restGuard47()){const r=pulsePreview47(k);if(r.allowed)pulseChoice47=k;}
 repaint();
}
function consumeLife47(k){
 if(k==='water')S.thirst=Math.max(0,S.thirst-6);
 if(k==='bread')S.hunger=Math.max(0,S.hunger-5);
 if(k==='vodka')S.thirst=Math.min(9,S.thirst+2);
}
function sleepAt47(id){const p=Daylight47.schedule(S,id);return p.available?null:p;}
function sleepPanel47(id){
 const p=sleepAt47(id);
 return '<section class="pulse47 p47-ration"><h3>Не на смене</h3><p>'+(p?.note||'Человек вернулся на свой пост.')+'</p><div class="p47-actions">'+B('Открыть «Пульс»','p47:show','primary')+B('Отойти','act:dismiss')+'</div></section>';
}
function stopForExhaustion47(){
 if(S.enemy||!Survival47.acknowledgeStumble(S))return false;
 fall47=performance.now()+1180;S.run=false;stopMove();
 say('Ноги подкашиваются. Открой «Пульс», чтобы передохнуть.');
 queueMicrotask(render);return true;
}
function paintDaylight47(){
 const c=Daylight47.conditions(S),L=layout();
 if(c.phase==='day'&&c.environment==='lit')return;
 g.save();g.fillStyle=c.tint;g.fillRect(0,0,L.w,L.h);
 const shade=g.createLinearGradient(0,0,0,L.h);
 shade.addColorStop(0,c.layer);shade.addColorStop(.64,'#141b2500');shade.addColorStop(1,c.shadow);
 g.fillStyle=shade;g.fillRect(0,0,L.w,L.h);
 if(c.phase!=='day'&&c.environment!=='outdoor'){
  const lamp=g.createRadialGradient(L.w*.51,L.h*.34,5,L.w*.51,L.h*.36,L.w*.48);
  lamp.addColorStop(0,c.lamp);lamp.addColorStop(1,'#f8c27600');g.fillStyle=lamp;g.fillRect(0,0,L.w,L.h);
 }
 g.restore();
}
function drawSleepingPlace47(p,x,y){
 const v=sleepAt47(p.a);if(!v)return;
 // Smaller than the talk sprite, leaving a grounded clue where the NPC works.
 if(v.visual==='bunk'){
  SceneCraft.contact(g,x,y,32,7,true);
  g.save();g.fillStyle='#594d3b';g.fillRect(x-25,y-14,50,12);g.fillStyle='#92939b';g.fillRect(x-24,y-17,48,9);g.fillStyle='#e2d6be';g.fillRect(x-23,y-19,13,9);g.lineWidth=1.5;g.strokeStyle='#31302a';g.strokeRect(x-24,y-17,48,13);g.restore();
 }else drawProp({sprite:v.visual==='stall'?'crates':'suitcase',x,y,h:30},null);
}
