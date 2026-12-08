'use strict';
// Player-facing cinematics. Choices belong to the save; the viewing album is local to this device.
const Film42=(()=>{
 const key='zero-line-film-album-42';
 const menu=[['wake','Площадь молчит'],['relay','Первый ответ'],['sokol','Последняя запись в журнале'],['east','Цена прохода'],['cherkintro','Станция слушает'],['aid','Свет у стадиона'],['cherkfinal','Не вычёркивай имена'],['rokletter','Письмо без фамилии'],['rokfinal','Ключи на столе']];
 const sceneTitle=Object.fromEntries(menu);
 const version={wake:{answer:'Отозваться',quiet:'Не выдавать себя'},relay:{answer:'Ответившие',quiet:'Тишина'},sokol:{answer:'Открытый эфир',quiet:'Из рук в руки'},east:{pay:'Через кассу',work:'Подпись курьера',fight:'Тихий насос',audit:'Открытая книга'},cherkintro:{listen:'Открыть окно'},aid:{onTime:'Фонарь не погас',late:'Койка под витражом'},cherkfinal:{tape:'Архив',people:'Три имени',both:'Два канала',lost:'Адрес без эфира'},rokletter:{given:'Письмо дошло',sold:'Цена письма'},rokfinal:{common:'Ключи у двух дворов',crew:'Ночной караул',market:'Свет за плату'}};
 const known=Object.fromEntries(menu.flatMap(([id])=>Object.keys(version[id]).map(v=>[id+':'+v,true])));
 const cut=(art,voice,fx,cue,level=1)=>({art,voice,fx,cue,level});
 const table={
  wake:{lead:[
   cut('film42plaza','film42_dawn','wide','wind'),
   cut('film42radio','film42_knock','near','signal')
  ],answer:[cut('film42lamp','film42_open_answer','rise','door')],quiet:[cut('film42silence','film42_open_quiet','deep','hush')]},
  relay:{lead:[cut('film42relay','film42_relay_open','wide','relay')],answer:[cut('film42lamp','film42_relay_answer','rise','signal')],quiet:[cut('film42silence','film42_relay_quiet','deep','hush')]},
  rokletter:{lead:[],given:[cut('rok45-clinic','rok45_film_letter','rise','paper')],sold:[cut('rok45-street','rok45_film_sold','deep','hush')]},
  rokfinal:{lead:[cut('rok45-vote','rok45_film_lead','near','paper')],common:[cut('rok45-market','rok45_film_common','wide','paper')],crew:[cut('rok45-loop','rok45_film_crew','rise','relay')],market:[cut('rok45-pass','rok45_film_market','deep','door')]},
  cherkintro:{lead:[cut('cherk44-platform','ch44_intro1','wide','paper')],listen:[cut('cherk44-cutrelay','ch44_intro2','near','signal')]},
  aid:{lead:[],onTime:[cut('cherk44-street','ch44_aidon','rise','door')],late:[cut('cherk44-cut','ch44_aidlate','deep','hush')]},
  cherkfinal:{lead:[cut('cherk44-cutrelay','ch44_final0','near','paper')],tape:[cut('cherk44-relay','ch44_final_tape','deep','hush')],people:[cut('cherk44-cut','ch44_final_people','rise','signal')],both:[cut('cherk44-platform','ch44_final_both','wide','relay')],lost:[cut('cherk44-street','ch44_final_lost','deep','hush')]},
  east:{lead:[cut('east43-ledger-cut','east43_film_lead','near','paper')],pay:[cut('east43-market','east43_film_pay','rise','door')],work:[cut('east43-yard','east43_film_work','wide','paper')],fight:[cut('east43-street','east43_film_fight','deep','hush')],audit:[cut('east43-audit-cut','east43_film_audit','rise','signal')]},
  sokol:{lead:[cut('sokol41',null,'wide','paper',1.8)],answer:[cut('yard41','film42_sokol_open','rise','relay')],quiet:[cut('park41','film42_sokol_quiet','deep','hush')]}
 };
 const effects={wind:'step_gravel_1',signal:'radio',door:'door',hush:'cloth',relay:'switch',paper:'paper'};
 const m=s=>s.film42??={seen:{}};
 function migrate(s){
  if(!s.film42||typeof s.film42!=='object'||Array.isArray(s.film42))s.film42={seen:{}};
  const f=m(s);
  if(!f.seen||typeof f.seen!=='object'||Array.isArray(f.seen))f.seen={};
  if(!['answer','quiet'].includes(f.opening))delete f.opening;
  const p=f.pending,stamp=p?.id+':'+p?.branch;
  if(p&&(!Object.hasOwn(table,p.id)||p.id==='wake'&&(p.branch||null)!==(f.opening||null)||p.id!=='wake'&&!Object.hasOwn(known,stamp)||f.seen[stamp]===true))delete f.pending;
  if(f.queue!==undefined){
   const picked=new Set(f.pending?[stamp]:[]);
   f.queue=Array.isArray(f.queue)?f.queue.filter(q=>{
    const k=q?.id+':'+q?.branch;
    if(!q||q.id==='wake'||!Object.hasOwn(known,k)||f.seen[k]===true||picked.has(k))return false;
    picked.add(k);return true;
   }).slice(0,8):[];
  }
 }
 function fresh(s){m(s).pending={id:'wake'};}
 function checkpoint(s,id,branch){
  if(!Object.hasOwn(known,id+':'+branch)||id==='wake')return;
  const f=m(s);
  if(f.seen[id+':'+branch]||f.pending?.id===id&&f.pending?.branch===branch)return;
  if(!f.pending)f.pending={id,branch};
  else{const q=f.queue??=[];if(q.length<8&&!q.some(p=>p.id===id&&p.branch===branch))q.push({id,branch});}
 }
 function ira(s){
  const f=m(s);
  if(f.firstIra||!['answer','quiet'].includes(f.opening))return null;
  f.firstIra=true;
  const item=f.opening==='answer'?'rag':'water';
  s.inventory[item]=(s.inventory[item]||0)+1;
  return {voice:'film42_ira_'+f.opening,item,log:f.opening==='answer'?'Ира узнаёт тебя по радио и протягивает чистую перевязь.':'Ира вспоминает тишину в эфире и отдаёт бутылку воды.'};
 }
 let tempAlbum={}, state=null,raf=0,appVisible=true;
 const shell=()=>document.querySelector('.shell'),root=()=>document.getElementById('film42');
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const active=()=>!!state;
 const owns=x=>state===x;
 function album(){
  let stored;try{stored=JSON.parse(localStorage.getItem(key));}catch{}
  return {...stored,...tempAlbum};
 }
 function record(s,id,branch){
  const k=id+':'+branch;if(!Object.hasOwn(known,k))return;
  m(s).seen[k]=true;
  tempAlbum[k]=true;
  try{localStorage.setItem(key,JSON.stringify(album()));}catch{}
 }
 const checkedArt=new Set(Object.values(table).flatMap(a=>Object.values(a).flat().map(c=>c.art)));
 function scope(id){
  const h=root();if(!h)return null;
  const prev=document.activeElement;
  h.dataset.mode=id;h.hidden=false;shell().inert=true;
  return {h,prev,world:S,mode:id};
 }
 function stopAudio(p){
  p.voice?.pause();p.score?.pause();p.amb?.pause();p.cue?.pause();
 }
 function detach(p){
  if(!owns(p))return false;
  state=null;cancelAnimationFrame(raf);stopAudio(p);
  p.h.hidden=true;p.h.replaceChildren();shell().inert=false;
  return true;
 }
 function closeGallery(){
  if(!state||state.mode!=='album')return false;
  const p=state;detach(p);
  if(p.prev?.isConnected)p.prev.focus({preventScroll:true});
  return true;
 }
 function gallery(s){
  if(active()||!Front.playing()||s!==S||s.enemy||s.onMap)return false;
  const p=state=scope('album'); if(!p)return false;
  const seen={...album(),...m(s).seen};
  p.h.innerHTML='<header><div><div class="film42-kicker">МОСКВА 2041</div><h2 id="film42-title">Киноархив</h2></div><button data-film42="album-back">Закрыть</button></header>'+
   '<div class="film42-gallery"><p>Здесь остаются увиденные версии, в том числе из других прохождений на этом устройстве. Просмотр не меняет сюжет.</p>'+
   menu.map(([id,n])=>'<section aria-label="'+n+'"><h3>'+n+'</h3>'+Object.entries(version[id]).map(([v,b])=>{
    const k=id+':'+v,on=seen[k]===true;
    return '<button '+(!on?'disabled':'')+' data-film42="replay:'+k+'">'+(on?'▶ '+b:'🔒 Другой вариант')+'</button>';
   }).join('')+'</section>').join('')+'</div>';
  p.h.querySelector('[data-film42=album-back]').focus();return true;
 }
 function makeAudio(dir,id,vol,loop=false){
  const a=new Audio('media/'+dir+'/'+id+'.mp3');a.volume=vol;a.loop=loop;a.preload='auto';return a;
 }
 function startAudio(p){
  if(!owns(p)||p.paused||!appVisible||document.hidden)return;
  if(p.phase!=='choose'&&p.voice?.paused&&NpcVoice.enabled())p.voice.play().catch(()=>{});
  if(p.score?.paused&&Soundscape.on('music'))p.score.play().catch(()=>{});
  if(p.amb?.paused&&Soundscape.on('ambience'))p.amb.play().catch(()=>{});
 }
 function markup(p){
  p.h.dataset.scene=p.id;p.h.dataset.variant=p.branch||'unseen';p.h.dataset.paused=String(p.paused);
  p.h.innerHTML='<header><div><div class="film42-kicker">МОСКВА: НУЛЕВАЯ ЛИНИЯ · СЦЕНА</div><h2 id="film42-title"></h2></div><div class="film42-controls"><button data-film42="pause">Пауза</button><button data-film42="skip"></button></div></header>'+
   '<div class="film42-screen"><div class="film42-art"></div><div class="film42-art"></div><div class="film42-atmos" aria-hidden="true"><i></i><i></i><i></i></div><div class="film42-shade"></div><div class="film42-location"></div><div class="film42-captions"></div>'+
   '<div class="film42-decision" hidden><div class="film42-kicker">ПЕРВЫЙ ВЫБОР</div><h3>Голос услышит тебя?</h3><div><button data-film42="pick:answer">Ответить по рации</button><button data-film42="pick:quiet">Не выдавать себя</button></div></div></div>'+
   '<footer><progress value="0" max="1" aria-label="Ход кат-сцены"></progress><span></span></footer>';
  p.h.querySelector('h2').textContent=sceneTitle[p.id];
  p.h.querySelector('[data-film42=skip]').textContent=p.id==='wake'&&!p.branch?'К выбору':'Пропустить';
  if(p.paused)p.h.querySelector('[data-film42=pause]').textContent='Продолжить';
  p.h.querySelector('[data-film42=skip]').focus({preventScroll:true});
  p.layers=[...p.h.querySelectorAll('.film42-art')];p.bar=p.h.querySelector('progress');p.cap=p.h.querySelector('.film42-captions');
 }
 function placeText(id){return {wake:'ПЛОЩАДЬ ТРЁХ ВОКЗАЛОВ  /  06:12',relay:'КОМСОМОЛЬСКАЯ  /  УРОВЕНЬ −3',sokol:'СОКОЛЬНИКИ  /  МАРШРУТНЫЙ ЖУРНАЛ',east:'ПРЕОБРАЖЕНСКАЯ ПЛОЩАДЬ  /  СЛЕДУЮЩАЯ СМЕНА',cherkintro:'ЧЕРКИЗОВСКАЯ  /  ПЕРЕКЛИЧКА',aid:'ЧЕРКИЗОВСКАЯ  /  НОЧНОЙ МЕДПУНКТ',cherkfinal:'ЧЕРКИЗОВСКАЯ  /  ПОСЛЕДНИЙ ВЫЗОВ',rokletter:'ОТКРЫТОЕ ШОССЕ  /  РАЗНОС ПИСЕМ',rokfinal:'БУЛЬВАР РОКОССОВСКОГО  /  КОНЕЦ СМЕНЫ'}[id];}
 function shot(p,idx){
  if(!owns(p)||!p.list[idx])return finish(p);
  const a=p.list[idx], voice=(typeof Film42Lines==='undefined'?null:Film42Lines[a.voice])||(typeof East43Lines==='undefined'?null:East43Lines[a.voice])||(typeof Cherk44Lines==='undefined'?null:Cherk44Lines[a.voice])||(typeof Rok45Lines==='undefined'?null:Rok45Lines[a.voice]),prev=p.layers[p.layer];p.layer=1-p.layer;
  p.index=idx;p.elapsed=0;p.t0=performance.now();
  p.duration=a.level!==1?a.level:Math.max(3,(voice?.seconds||3)+.50);
  p.h.dataset.phase=p.phase;p.h.dataset.shot=String(idx+1);p.h.dataset.fx=a.fx;p.h.dataset.set=a.art;
  const layer=p.layers[p.layer];
  if(checkedArt.has(a.art))layer.style.backgroundImage='url("art/'+a.art+'.webp")';
  layer.style.setProperty('--shot42',p.duration+'s');layer.dataset.motion=a.fx;
  prev.classList.remove('live');layer.classList.remove('live');void layer.offsetWidth;layer.classList.add('live');
  p.h.querySelector('.film42-location').textContent=idx===0?placeText(p.id):'';
  p.h.querySelector('footer span').textContent='КАДР '+(idx+1)+' / '+p.list.length;
  p.cap.textContent=voice?.text||'';
  p.bar.max=p.list.length;p.bar.value=idx;
  p.voice?.pause();p.voice=voice?makeAudio('voice',a.voice,.88):null;
  p.cue?.pause();p.cue=a.cue?makeAudio('sound',effects[a.cue],a.cue==='signal'?.30:.19):null;
  if(p.cue&&Soundscape.on('effects')&&!p.paused&&appVisible&&!document.hidden)p.cue.play().catch(()=>{});
  startAudio(p);schedule();
 }
 function schedule(){
  cancelAnimationFrame(raf);
  if(state?.mode==='scene'&&!state.paused&&state.phase!=='choose')raf=requestAnimationFrame(tick);
 }
 function tick(now){
  const p=state;if(!p||p.mode!=='scene'||p.paused||p.phase==='choose')return;
  const t=(now-p.t0)/1000+p.elapsed;
  p.bar.value=p.index+Math.min(1,t/p.duration);
  if(t>=p.duration){
   if(p.index+1<p.list.length)return shot(p,p.index+1);
   if(p.id==='wake'&&!p.branch)return decision(p);
   return finish(p);
  }
  schedule();
 }
 function decision(p){
  if(!owns(p)||p.id!=='wake'||p.branch)return false;
  p.phase='choose';p.paused=false;p.h.dataset.phase='choose';p.h.dataset.paused='false';cancelAnimationFrame(raf);
  if(p.list[p.index]?.art!=='film42radio'){
   p.layers[p.layer].style.backgroundImage='url("art/film42radio.webp")';
  }
  p.voice?.pause();p.cue?.pause();p.cap.textContent='';
  p.h.querySelector('.film42-decision').hidden=false;p.h.querySelector('[data-film42=skip]').hidden=true;
  const pp=p.h.querySelector('[data-film42=pause]');pp.hidden=true;pp.textContent='Пауза';
  p.h.querySelector('footer span').textContent='РЕШЕНИЕ ИЗМЕНИТ ВСТРЕЧУ С ИРОЙ';
  p.h.querySelector('[data-film42="pick:answer"]').focus();
  return true;
 }
 function choose(p,branch){
  if(!owns(p)||p.phase!=='choose'||p.playback||!Object.hasOwn(version.wake,branch))return false;
  const f=m(S);
  p.branch=branch;p.phase='end';p.paused=false;f.opening=branch;f.pending={id:'wake',branch};save();
  p.list=table.wake[branch];p.h.dataset.variant=branch;
  p.h.querySelector('.film42-decision').hidden=true;p.h.querySelector('[data-film42=skip]').hidden=false;
  p.h.querySelector('[data-film42=skip]').textContent='Пропустить';p.h.querySelector('[data-film42=pause]').hidden=false;
  p.h.querySelector('[data-film42=skip]').focus();shot(p,0);return true;
 }
 function open(id,branch,playback=false,continuation=false){
  if(active()||!Object.hasOwn(table,id)||!Front.playing())return false;
  const base=scope('scene');if(!base)return false;
  const paused=!appVisible||document.hidden;
  const p=state={...base,id,branch,playback,layer:0,phase:continuation?'end':'lead',paused,backgroundPause:paused,elapsed:0};
  p.list=continuation?table[id][branch]:[...table[id].lead,...(branch?table[id][branch]:[])];
  if(!p.list?.length){detach(p);return false;}
  stopMove();NpcVoice.endScene();Soundscape.leave();
  p.score=makeAudio('sound',branch==='quiet'?'music_service':'music_surface',.25,true);
  p.amb=makeAudio('sound',id==='wake'?'air_surface':'air_service',.18,true);
  markup(p);shot(p,0);return true;
 }
 function resumePending(s){
  if(!Front.playing()||s!==S||!s.hp||s.enemy||s.onMap||active())return false;
  const f=m(s);if(!f.pending&&f.queue?.length){f.pending=f.queue.shift();save();}
  const a=f.pending;if(!a)return false;
  return open(a.id,a.branch||null,false,a.id==='wake'&&!!a.branch);
 }
 function finish(p){
  if(!owns(p))return false;
  if(p.id==='wake'&&!p.branch&&!p.playback)return decision(p);
  const playback=p.playback,oldFocus=p.prev;detach(p);
  if(playback){render();gallery(S);return true;}
  if(p.world===S){
   record(S,p.id,p.branch);delete m(S).pending;
   if(p.id==='wake')say(p.branch==='answer'?'Голос ответил. Найди лампу у спуска, когда будешь готов.':'Ты сохранил тишину. Найди спуск, когда будешь готов.');
   save();
  }
  render();
  if(oldFocus?.isConnected)oldFocus.focus({preventScroll:true});
  else document.querySelector('.console [data-tab="story"]')?.focus({preventScroll:true});
  return true;
 }
 function pause(p,on){
  if(!owns(p)||p.mode!=='scene'||p.phase==='choose'||p.paused===on)return;
  if(on){p.elapsed+=(performance.now()-p.t0)/1000;p.paused=true;stopAudio(p);cancelAnimationFrame(raf);}
  else{p.t0=performance.now();p.paused=false;startAudio(p);schedule();}
  p.h.dataset.paused=String(on);p.h.querySelector('[data-film42=pause]').textContent=on?'Продолжить':'Пауза';
 }
 function visible(on){
  appVisible=!!on;
  const p=state;if(!p||p.mode!=='scene')return;
  const shown=appVisible&&!document.hidden;
  if(p.phase==='choose'){
   p.h.dataset.paused=String(!shown);
   if(shown)startAudio(p);else stopAudio(p);
   return;
  }
  if(!shown&&!p.paused){p.backgroundPause=true;pause(p,true);}
  else if(shown&&p.backgroundPause){p.backgroundPause=false;pause(p,false);}
 }
 function back(){
  const p=state;if(!p)return false;
  if(p.mode==='album')return closeGallery();
  if(p.phase==='choose')return true;
  return finish(p);
 }
 function suspend(){if(state)detach(state);}
 document.addEventListener('visibilitychange',()=>visible(!document.hidden));
 document.addEventListener('click',ev=>{
  const p=state;if(!p||!p.h.contains(ev.target))return;
  const action=ev.target.closest('[data-film42]')?.dataset.film42;if(!action)return;
  ev.preventDefault();ev.stopImmediatePropagation();
  if(action==='album-back')return closeGallery();
  if(action==='skip')return back();
  if(action==='pause'){p.backgroundPause=false;return pause(p,!p.paused);}
  if(action.startsWith('pick:'))return choose(p,action.split(':')[1]);
  if(action.startsWith('replay:')&&p.mode==='album'){
   const [,id,branch]=action.split(':'),k=id+':'+branch;
   if(Object.hasOwn(known,k)&&(album()[k]===true||m(S).seen[k]===true)){detach(p);open(id,branch,true);}
  }
 },true);
 document.addEventListener('keydown',ev=>{
  const p=state;if(!p)return;
  if(ev.key==='Escape'){ev.preventDefault();ev.stopImmediatePropagation();back();}
  if(ev.key==='Tab'){
   const choices=[...p.h.querySelectorAll('button:not(:disabled)')].filter(el=>el.getClientRects().length);
   const i=choices.indexOf(document.activeElement);
   if(i<0||ev.shiftKey&&i===0||!ev.shiftKey&&i===choices.length-1){ev.preventDefault();choices[ev.shiftKey?choices.length-1:0]?.focus();}
  }
 },true);
 return {m,migrate,fresh,checkpoint,ira,active,visible,back,suspend,gallery,resumePending};
})();
