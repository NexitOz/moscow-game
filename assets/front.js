'use strict';
const Front=(()=>{
 const SAVE='zero-line-01-v1', PREF='zero-line-prefs-09', MANUAL='zero-line-manual-09', PREV='zero-line-prev-09';
 const root=document.querySelector('#front'),shell=document.querySelector('.shell'),audio=new Audio();
 audio.preload='auto';audio.src='media/chronicle.mp3';
 const read=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}};
 const write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
 const pref={music:85,fx:false,subs:true,...(read(PREF)||{})};
 let page='menu',hooks=null,frame=-1,time=0,from=0,start=0,reading=false,soundTrack=false,raf=0,ticket=0,notice='',draft=null,statFocus='strength';
 let pausedByBackground=false, audioBlocked=false;
 const arch=window.CHRONICLE;
 const btn=(t,k,c='',off=false)=>'<button data-front="'+k+'" class="'+c+'" '+(off?'disabled':'')+'>'+t+'</button>';
 function languagePicker(){
  const code=Locale54.language();
  return '<fieldset class="front-language54"><legend>Язык игры</legend><div class="front-toggles" data-no-l10n>'+
   ['ru','en'].map(code2=>'<button type="button" class="'+(code2===code?'active':'')+'" aria-pressed="'+(code2===code)+'" data-front="lang:'+code2+'">'+(code2==='ru'?'Русский':'English')+'</button>').join('')+
   '</div><p>Интерфейс и субтитры. Озвучка остаётся русской.</p></fieldset>';
 }
 function introLanguage(){
  const en=Locale54.language()==='en';
  return '<button data-no-l10n class="archive-language54" data-front="lang:'+(en?'ru':'en')+'" aria-label="'+(en?'Переключить на русский':'Switch to English')+'">'+(en?'RU':'EN')+'</button>';
 }
 function auto(){const state=read(SAVE);return hooks?.valid(state)?{state}:null;}
 function slot(k){const item=k==='auto'?auto():read(k==='manual'?MANUAL:PREV);return hooks?.valid(item?.state)?item:null;}
 function menuLines(){
  return '<div class="front-copy"><span class="front-code">М–00 / ПОДЗЕМНЫЙ АРХИВ</span><p class="front-city">МОСКВА · 2041</p><h1>НУЛЕВАЯ<br>ЛИНИЯ</h1><p class="front-motto">На поверхности всё стихло. Под землёй ещё отвечают.</p><nav class="front-menu" aria-label="Главное меню">'+[
   ['Играть','play'],['Загрузить','load'],['Настройки','settings'],['История об игре','history'],['Выход','exit']
  ].map(([t,k],i)=>btn('<small>0'+(i+1)+'</small><span>'+t+'</span>',k,i===0?'primary':'',k==='load'&&!['auto','manual','prev'].some(slot))).join('')+'</nav><span class="front-edition">ВЕРСИЯ 0.54 / ОФЛАЙН</span></div>';
 }
 function card(title,body){return '<section class="front-card"><div class="front-card-head"><h2>'+title+'</h2>'+btn('Назад','menu')+'</div><div class="front-card-body">'+body+'</div></section>';}
 function illustrate(n){
  const valid=slot(n), xp=valid?.state?.xp||0;
  return valid?hooks.zone(valid.state)+' · уровень '+hooks.level(xp)+(valid.state.hp?'':' · персонаж погиб')+(valid.stamp?' · '+new Date(valid.stamp).toLocaleDateString(Locale54.locale()):''):'Нет сохранения';
 }
 function creatorMenu(){
  const profile=Creator.sane(draft), o=Progression.origins[profile.origin];
  const sample={xp:0,inventory:{},hand:null,body:null,origin:profile.origin,profile,attributes:profile.attributes,thirst:5,hunger:0};
  const hp=Combat.maxHP(sample),ap=Combat.maxAP(sample),hit=Combat.describe(sample), remaining=Attributes.left(profile.attributes);
  const bodyFile=Creator.bodies[profile.body].art;
  const pressed=(html,on)=>html.replace(' class=', ' aria-pressed="'+on+'" class=');
  const option=(kind,k,v)=>pressed(btn(v,'design:'+kind+':'+k,profile[kind]===k?'active':''),profile[kind]===k);
  const variants=Object.entries(Creator.faces).map(([k,f])=>option('face',k,'<img src="art/'+f.art+'.webp" alt=""><span>'+f.name+'</span>')).join('');
  const origins=Object.entries(Progression.origins).map(([k,f])=>'<option value="'+k+'" '+(profile.origin===k?'selected':'')+'>'+f.name+'</option>').join('');
  const skills=Object.entries(Progression.skills).map(([k,v])=>{
   const focus=profile.tags.includes(k),n=Progression.value(sample,k);
   return pressed(btn('<i aria-hidden="true">'+(focus?'✓':'+')+'</i><span><b>'+v.name+'</b><small>'+v.hint+'</small></span><strong>'+n+'</strong>','special:'+k,focus?'active':'',!focus&&profile.tags.length===3),focus);
  }).join('');
  const lines=Attributes.keys.map(k=>{
   const d=Attributes.defs[k],v=profile.attributes[k], active=k===statFocus;
   return '<div class="attr-line '+(active?'focused':'')+'">'+btn(d.name,'attrinfo:'+k,'attr-name')+btn('−','attr:'+k+':-1','attr-step',v<=Attributes.initialMin)+'<strong>'+v+'</strong>'+btn('+','attr:'+k+':1','attr-step',v>=Attributes.initialMax||!remaining)+'</div>';
  }).join('');
  const readout=[['Здоровье',hp],['ОД за ход',ap],['Попадание',hit.chance+'%'],['Крит при попадании',hit.crit+'%'],['Урон кулаков',hit.min+'–'+hit.max],['Очки навыков за ур.',Attributes.skillRate(sample)]].map(([n,v])=>'<span>'+n+' <b>'+v+'</b></span>').join('');
  const next=Attributes.change(profile.attributes,statFocus,1), nextSample={...sample,attributes:next};
  return '<section class="registration with-attributes" aria-label="Создание персонажа"><header class="creator-head"><div class="archive-stamp">М•00</div><div><span class="front-code">КАРТОТЕКА МОСКОВСКОГО МЕТРО</span><h2>Создание персонажа</h2></div><label class="name-field">Имя <input maxlength="22" id="creator-name" autocomplete="off" placeholder="Проводник" value="'+Creator.cleanName(draft.name).replace(/'/g,'&#39;')+'"></label></header><main class="creator-grid"><section class="creator-unit"><div class="plate-label">01 / ХАРАКТЕРИСТИКИ <b data-attr-left>+'+remaining+'</b></div><div class="attr-presets">'+Object.entries(Attributes.presets).map(([k,v])=>btn(v.name,'preset:'+k)).join('')+btn('Сброс','preset:reset')+'</div><div class="attr-list">'+lines+'</div><div class="attr-explain"><b>'+Attributes.defs[statFocus].name+'</b> · '+Attributes.effect(sample,statFocus)+(remaining&&next[statFocus]>profile.attributes[statFocus]?' → '+Attributes.effect(nextSample,statFocus):'')+'<small>'+Attributes.defs[statFocus].hint+'</small></div></section><section class="creator-unit"><div class="plate-label">02 / ДЕЛО И ВНЕШНОСТЬ</div><div class="appearance-pair"><div class="idphoto"><img id="face-preview" src="art/'+Creator.portrait(profile)+'.webp" alt="Лицо героя"></div><div class="bodyplate"><img id="body-preview" src="art/'+bodyFile+'.png" alt="Телосложение героя"></div></div><div class="face-list" aria-label="Лицо">'+variants+'</div><div class="build-list" aria-label="Телосложение">'+Object.entries(Creator.bodies).map(([k,v])=>option('body',k,v.name)).join('')+'</div><label class="origin-select">Происхождение <select id="creator-origin" title="'+o.desc+'">'+origins+'</select></label></section><section class="creator-unit"><div class="plate-label">03 / ГЛАВНЫЕ НАВЫКИ <b>'+profile.tags.length+'/3</b></div><div class="skill-picks">'+skills+'</div><div class="ready-stats">'+readout+'</div></section></main><footer class="creator-foot">'+btn('Назад','menu')+'<span>'+(notice||(remaining?'Распредели ещё '+remaining+' оч. характеристик и отметь 3 навыка.':'Характеристики заданы. Телосложение не влияет на бой.'))+'</span>'+btn('Готово','deploy','primary',!Creator.ok(draft))+'</footer></section>';
 }
 function render(){
  const playing=page==='game';shell.hidden=!playing;root.hidden=playing;
  document.body.classList.toggle('front-stage',!playing);
  if(playing)return;
  root.dataset.page=page;
  if(page==='intro'){
   root.innerHTML='<section class="archive"><div class="archive-art"></div><div class="archive-grain"></div><div class="archive-head"><span>М–00 / ДОСТУП К ХРОНИКЕ</span><span id="archive-label">ВОССТАНОВЛЕННАЯ КОПИЯ</span></div><div id="archive-ready"><span>ВОССТАНОВЛЕННАЯ ЗАПИСЬ / 01</span><h2>Как стих мир</h2><p>Хроника катастрофы</p></div><div id="archive-caption" hidden></div><div class="archive-bottom"><div id="archive-track" role="progressbar" aria-label="Хроника" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i></i></div><div class="archive-buttons">'+btn('Смотреть','toggle','primary')+btn(pref.music?'Звук':'Без звука','mute')+introLanguage()+btn('Пропустить','skip')+'</div></div></section>';
   showShot(0,false);return;
  }
  const blurb=notice?'<p class="front-notice" role="status">'+notice+'</p>':'';
  if(page==='menu'){root.innerHTML=menuLines();return;}
  if(page==='load'){
   const slots=[['auto','Автосохранение'],['manual','Ручное сохранение'],['prev','Предыдущая игра']];
   root.innerHTML=card('Загрузить игру',blurb+'<div class="save-list">'+slots.map(([k,t])=>btn('<b>'+t+'</b><small>'+illustrate(k)+'</small>','load:'+k,'save-slot',!slot(k))).join('')+'</div>');return;
  }
  if(page==='create'){root.innerHTML=creatorMenu();return;}
  if(page==='settings'){
   root.innerHTML=card('Настройки',languagePicker()+'<label class="volume-line" for="front-volume">Громкость хроники <output id="front-volume-out">'+pref.music+'%</output></label><input id="front-volume" aria-label="Громкость хроники" type="range" min="0" max="100" value="'+pref.music+'"><div class="front-toggles">'+btn('Субтитры хроники: '+(pref.subs?'вкл.':'выкл.'),'subtitles')+'</div><p>Звук игры</p>'+Soundscape.controls(true));return;
  }
  if(page==='credits'){
   root.innerHTML=card('Титры и данные','<p>Карта: © OpenStreetMap contributors. Данные ODbL 1.0, openstreetmap.org/copyright.</p><p>© ESA WorldCover project 2021 / Contains modified Copernicus Sentinel data (2021) processed by ESA WorldCover consortium. CC BY 4.0, esa-worldcover.org/en/data-access.</p>'+((typeof Dance35Reels!=='undefined'&&Object.keys(Dance35Reels).length)?'<p>«Тихий час»: видеонарезки из предоставленной подборки для частного теста. Человек в кадре не обозначает персонажа игры.</p>':'')+btn('К истории','history'));
   return;
  }
  if(page==='history'){
   root.innerHTML=card('История об игре','<span class="front-code">РАССЕКРЕЧЕНА / ХРОНИКА М–00</span><p>Искусственный интеллект принял учебную тревогу за настоящую. Ошибка закончилась ядерной катастрофой. Прежнего мира не стало. Под Москвой люди переждали первые недели в метро и теперь держатся за тепло, воду и связь.</p><p><strong>2041 год.</strong> Ты приходишь в себя у площади трёх вокзалов. Из глубины снова идёт сигнал.</p><p class="front-note">«Нулевая линия» — оригинальная постапокалиптическая RPG. События вымышлены.</p>'+btn('Смотреть хронику','replay','primary')+btn('Титры','credits'));return;
  }
  if(page==='closed')root.innerHTML=card('Сеанс завершён','<p>Сохранение осталось на устройстве.</p>'+btn('Вернуться в главное меню','menu','primary'));
 }
 function showShot(i,caption=true){
  frame=i;
  const f=arch.frames[i], b=root.querySelector('.archive-art');if(!b)return;
  b.style.backgroundImage='url("art/'+f.art+'.webp")';b.dataset.shot=String(i);
  b.classList.remove('moving');void b.offsetHeight;if(reading)b.classList.add('moving');
  root.querySelector('#archive-label').textContent=f.label;
  const t=root.querySelector('#archive-caption');t.textContent=f.text;t.hidden=!caption||!pref.subs;
 }
 function switchPage(next){halt(true);pausedByBackground=false;audioBlocked=false;page=next;notice='';render();}
 function halt(reset=false){
  ticket++;cancelAnimationFrame(raf);raf=0;reading=false;soundTrack=false;audio.pause();
  if(reset){try{audio.currentTime=0}catch{}time=0;frame=-1;}
 }
 function tick(){
  if(!reading||page!=='intro')return;
  const elapsed=from+(performance.now()-start)/1000;
  time=soundTrack&&!audio.paused&&!audio.ended?audio.currentTime:elapsed;
  let index=0;for(let i=1;i<arch.frames.length;i++)if(arch.frames[i].start<=time)index=i;
  if(index!==frame)showShot(Math.max(index,0));
  const pct=Math.min(100,time/arch.seconds*100);
  const indicator=root.querySelector('#archive-track');indicator.firstElementChild.style.width=pct+'%';indicator.setAttribute('aria-valuenow',String(Math.floor(pct)));
  if(time>=arch.seconds){finish();return;}
  raf=requestAnimationFrame(tick);
 }
 function paintVolume(){
  const m=root.querySelector('[data-front=mute]');if(!m)return;
  m.textContent=audioBlocked&&pref.music?'Включить звук':pref.music?'Звук':'Без звука';
 }
 function playSound(){
  const playingTicket=++ticket;
  audioBlocked=false;paintVolume();audio.volume=pref.music/100;
  const syncTime=time;try{audio.currentTime=syncTime;}catch{}
  audio.play().then(()=>{
   if(ticket!==playingTicket||!reading||page!=='intro')return;
   if(time-audio.currentTime>.14){try{audio.currentTime=time;}catch{}}
   soundTrack=true;
  }).catch(err=>{
   if(ticket!==playingTicket||!reading||page!=='intro')return;
   audioBlocked=err?.name==='NotAllowedError';paintVolume();
   // If a non-app browser blocks sound, the images and captions still run.
  });
 }
 function startPlayback(){
  if(page!=='intro'||reading)return;
  const p=root.querySelector('[data-front=toggle]');
  root.querySelector('#archive-ready').hidden=true;p.textContent='Пауза';
  reading=true;soundTrack=false;from=time;start=performance.now();
  if(!time)showShot(0);
  else{root.querySelector('.archive-art').style.animationPlayState='running';root.querySelector('#archive-caption').hidden=!pref.subs;}
  playSound();tick();
 }
 function pausePlayback(){
  if(!reading)return;
  halt();root.querySelector('[data-front=toggle]').textContent='Продолжить';
  root.querySelector('.archive-art').style.animationPlayState='paused';
 }
 function openIntro(){
  switchPage('intro');
  if(document.hidden)pausedByBackground=true;
  else startPlayback();
 }
 function visible(active){
  Soundscape.hide(active);NpcVoice.visibility(active);
  if(page==='intro'){
   if(!active&&reading){pausedByBackground=true;pausePlayback();}
   else if(active&&pausedByBackground){pausedByBackground=false;startPlayback();}
  }else if(!active&&page==='game')hooks.save();
 }
 function finish(){switchPage('menu');}
 audio.addEventListener('ended',()=>{if(page==='intro'&&reading&&audio.currentTime>=arch.seconds-.18)finish();});
 audio.addEventListener('error',()=>{
  if(page==='intro'&&reading&&soundTrack){soundTrack=false;from=time;start=performance.now();}
 });
 function enter(k){
  const pick=slot(k);if(!pick)return;
  // Preserve another candidate if the player changes active save.
  const prior=auto();
  if(k!=='auto'&&prior){if(!write(PREV,{...prior,stamp:Date.now()})){notice='Не удалось сохранить резервную копию. Сохранение не заменено.';render();return;}}
  page='game';render();hooks.load(pick.state);
 }
 function startCreator(){statFocus='strength';draft=Creator.newDraft();switchPage('create');}
 function newGame(){
  if(!Creator.ok(draft))return;
  const seed=auto();if(seed&&!write(PREV,{...seed,stamp:Date.now()})){notice='Не удалось сохранить резервную копию. Текущая игра не заменена.';render();return;}
  const profile=Creator.sane(draft);page='game';render();hooks.restart(profile);
 }
 function fromGame(){
  if(page!=='game')return;
  hooks.save();hooks.suspend();switchPage('menu');
 }
 function saveManual(){
  return page==='game'&&write(MANUAL,{state:hooks.snapshot(),stamp:Date.now()});
 }
 root.addEventListener('click',ev=>{
  const b=ev.target.closest('[data-front]');if(!b||b.disabled)return;
  const key=b.dataset.front;
  if(key==='toggle'){pausedByBackground=false;return reading?pausePlayback():startPlayback();}
  if(key==='skip')return finish();
  if(key==='mute'){
   if(audioBlocked&&pref.music&&reading)return playSound();
   pref.music=pref.music?0:85;audio.volume=pref.music/100;write(PREF,pref);paintVolume();return;
  }
  if(key==='npcvoices'){NpcVoice.setEnabled(!NpcVoice.enabled());render();return;}
  if(key==='effect'||key.startsWith('audio:')){const k=key==='effect'?'effects':key.slice(6);Soundscape.set(k,!Soundscape.on(k));render();return;}
  if(key.startsWith('lang:')){
   // Do not re-render or restart the introduction: keep the Russian audio clock.
   if(!Locale54.set(key.slice(5)))return;
   if(page==='intro'){b.outerHTML=introLanguage();return;}
   render();return;
  }
  if(key==='subtitles'){pref.subs=!pref.subs;write(PREF,pref);render();return;}
  if(key==='replay'){switchPage('intro');return startPlayback();}
  if(key==='play')return startCreator();
  if(key==='deploy')return newGame();
  if(page==='create'&&key.startsWith('attr:')){
   const [,k,dir]=key.split(':');if(Attributes.defs[k]){draft.attributes=Attributes.change(draft.attributes,k,Number(dir));statFocus=k;}
   return render();
  }
  if(page==='create'&&key.startsWith('attrinfo:')){const k=key.slice(9);if(Attributes.defs[k])statFocus=k;return render();}
  if(page==='create'&&key.startsWith('preset:')){draft.attributes=Attributes.preset(key.slice(7));return render();}
  if(page==='create'&&key.startsWith('design:')){
   const [,k,v]=key.split(':');if(k==='face'&&Creator.faces[v]||k==='body'&&Creator.bodies[v]||k==='origin'&&Progression.origins[v])draft[k]=v;
   return render();
  }
  if(page==='create'&&key.startsWith('special:')){
   const k=key.slice(8);if(!Progression.skills[k])return;
   if(draft.tags.includes(k))draft.tags=draft.tags.filter(v=>v!==k);
   else if(draft.tags.length<3)draft.tags.push(k);
   return render();
  }
  if(key.startsWith('load:'))return enter(key.slice(5));
  if(key==='exit'){if(typeof window.GameHost?.closeGame==='function')window.GameHost.closeGame();else switchPage('closed');return;}
  switchPage(key);
 });
 root.addEventListener('change',ev=>{if(ev.target.id==='creator-origin'&&draft&&Progression.origins[ev.target.value]){draft.origin=ev.target.value;render();}});
 root.addEventListener('input',ev=>{
  if(ev.target.id==='creator-name'&&draft){draft.name=Creator.cleanName(ev.target.value);if(ev.target.value!==draft.name)ev.target.value=draft.name;return;}
  if(ev.target.id!=='front-volume')return;
  pref.music=Number(ev.target.value);audio.volume=pref.music/100;write(PREF,pref);
  root.querySelector('#front-volume-out').value=pref.music+'%';
 });
 window.handleGameBack=()=>{
  if(page==='game'){hooks.back();return;}
  if(page==='intro'){finish();return;}
  if(page==='menu')return;
  switchPage('menu');
 };
 document.addEventListener('visibilitychange',()=>visible(!document.hidden));
 window.handleAppVisibility=on=>{visible(on);if(typeof Dance35!=='undefined')Dance35.visible(on);if(typeof Dream41!=='undefined')Dream41.visible(on);if(typeof Film42!=='undefined')Film42.visible(on);if(typeof KurskFilm50!=='undefined')KurskFilm50.visible(on);};
 window.addEventListener('keydown',e=>{if(e.key==='Escape'&&page!=='game'){e.preventDefault();window.handleGameBack();}});
 return {mount(adapter){hooks=adapter;openIntro();}, playing:()=>page==='game', fromGame, saveManual};
})();
