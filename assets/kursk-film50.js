(function(root,factory){
 const api=factory();
 if(typeof module==='object'&&module.exports)module.exports=api;else root.KurskFilm50=api;
})(typeof globalThis==='object'?globalThis:this,function(){
 'use strict';
 const scenes=Object.freeze({
  opening:Object.freeze({title:'Чужая подпись',voice:'ks50_radio_open',seconds:7.104,art:['kursk50-street','kursk50-yard'],text:'Курская на связи. Фильтры остались у грузового двора. Если идёшь за водой, не принимай любую подпись за обещание.'}),
  public:Object.freeze({title:'Общая выдача',voice:'ks50_nika_public',seconds:9.456,art:['kursk50-yard','kursk50-hall'],text:'Открываю общую выдачу. Кто пришёл без денег, тоже получит фильтр. Только в следующий раз нам придётся договариваться о ремонте с нуля.'}),
  contract:Object.freeze({title:'Подпись диспетчерской',voice:'ks50_nika_contract',seconds:10.344,art:['kursk50-hall','kursk50-yard'],text:'Диспетчерская получит свою долю и пришлёт ремонтника. Я оставляю очередь на доске, чтобы никто не вычеркнул людей, которые пришли первыми.'})
 });
 const known=k=>typeof k==='string'&&Object.hasOwn(scenes,k);
 const obj=x=>x&&typeof x==='object'&&!Array.isArray(x);
 function migrate(s){
  if(!obj(s))return {seen:{},pending:[]};
  const bag=obj(s.kurskFilm50)?s.kurskFilm50:{};
  const seen={};for(const k of Object.keys(scenes))if(bag.seen?.[k]===true)seen[k]=true;
  const pending=Array.isArray(bag.pending)?[...new Set(bag.pending.filter(k=>known(k)&&!seen[k]))]:[];
  return s.kurskFilm50={seen,pending};
 }
 function queue(s,key){
  if(!obj(s)||!known(key))return false;
  const m=migrate(s);
  if(m.seen[key]||m.pending.includes(key))return false;
  // A single saved result owns the branch. Don't roll a fresh ending for the same scene.
  const other=key==='public'?'contract':key==='contract'?'public':null;
  if(other&&(m.seen[other]||m.pending.includes(other)))return false;
  m.pending.push(key);return true;
 }
 function settle(s,key){
  if(!obj(s)||!known(key))return false;
  const m=migrate(s);
  if(m.seen[key]||!m.pending.includes(key))return false;
  m.seen[key]=true;m.pending=m.pending.filter(k=>k!==key);return true;
 }
 const safe=(hook,...args)=>{if(typeof hook!=='function')return;try{return hook(...args);}catch(err){console.warn('Kursk scene hook:',err);}};
 let state=null,allowed=true;
 const active=()=>!!state;
 const chooser=()=>typeof document==='object'?document.getElementById('film42'):null;
 const shell=()=>typeof document==='object'?document.querySelector('.shell'):null;
 function lineFor(config){
  const voice=typeof KurskLines50!=='undefined'?KurskLines50[config.voice]:null;
  const d=voice?.seconds??config.seconds;
  return {text:typeof voice?.text==='string'&&voice.text?voice.text:config.text,duration:Math.min(16,Math.max(3,Number.isFinite(d)?d+.24:8))};
 }
 function setFrame(p,frame){
  if(p.frame===frame)return;
  p.frame=frame;p.h.dataset.shot=String(frame+1);
  const old=p.layers[1-frame],next=p.layers[frame];
  const art=p.config.art[frame],file=safe(p.hooks.art,art,p.key,frame);
  if(typeof file==='string'&&/^[a-z0-9/_-]+\.webp$/i.test(file))next.style.backgroundImage='url("'+file+'")';
  else next.style.backgroundImage='url("art/'+art+'.webp")';
  next.style.setProperty('--shot42',Math.max(2.5,p.d*(frame===0?.45:.55))+'s');next.dataset.motion=frame===0?'wide':'near';
  old.classList.remove('live');next.classList.add('live');
  p.h.querySelector('footer span').textContent='КАДР '+(frame+1)+' / 2';
 }
 function audioOff(p){p.audio?.pause();}
 function audioOn(p){
  if(!p.audio?.paused||!allowed||document.hidden||p.paused)return;
  try{const task=p.audio.play();task?.catch(()=>{});}catch{}
 }
 function loop(p,now){
  if(state!==p||p.paused)return;
  p.elapsed=Math.max(0,(now-p.origin)/1000);
  p.bar.value=Math.min(p.d,p.elapsed);
  if(p.elapsed>=p.d)return close(true);
  setFrame(p,p.elapsed>=p.d*.45?1:0);
  p.raf=requestAnimationFrame(now=>loop(p,now));
 }
 function pause(p,on){
  if(state!==p||on===p.paused)return;
  p.paused=on;p.h.dataset.paused=String(on);
  p.h.querySelector('[data-kurskfilm50=pause]').textContent=on?'Продолжить':'Пауза';
  if(on){
   cancelAnimationFrame(p.raf);
   p.elapsed=Math.min(p.d,Math.max(0,(performance.now()-p.origin)/1000));audioOff(p);
  }else{
   p.origin=performance.now()-p.elapsed*1000;audioOn(p);
   p.raf=requestAnimationFrame(now=>loop(p,now));
  }
 }
 function close(complete=true){
  const p=state;if(!p)return false;state=null;cancelAnimationFrame(p.raf);audioOff(p);
  p.h.hidden=true;p.h.replaceChildren();if(p.shell)p.shell.inert=p.priorInert;
  for(const key of ['mode','scene','variant','paused','phase','fx','set','shot'])delete p.h.dataset[key];
  if(complete){
   settle(p.save,p.key);safe(p.hooks.save,p.save);
   safe(p.hooks.onEnd,p.key,p.save);
  }
  if(!state&&p.focus?.isConnected)p.focus.focus({preventScroll:true});
  else if(!state)p.shell?.querySelector('.console [data-tab="story"]')?.focus({preventScroll:true});
  return true;
 }
 const back=()=>close(true);
 const suspend=()=>close(false);
 function visible(on){
  allowed=!!on;
  const p=state;if(!p)return;
  const shown=allowed&&!document.hidden;
  if(!shown&&!p.paused){p.hiddenPause=true;pause(p,true);}
  if(shown&&p.hiddenPause){p.hiddenPause=false;pause(p,false);}
 }
 function showPending(s,hooks={}){
  if(state||!obj(s)||s.enemy||s.onMap||s.hp<=0||typeof document!=='object'||safe(hooks.canOpen,s)===false)return false;
  const key=migrate(s).pending[0];if(!key)return false;
  const h=chooser();if(!h||!h.hidden)return false;
  const sh=shell(),config=scenes[key],{text,duration:d}=lineFor(config);
  const paused=!allowed||document.hidden;
  const p=state={h,shell:sh,focus:document.activeElement,priorInert:!!sh?.inert,key,config,save:s,hooks,d,origin:performance.now(),elapsed:0,frame:-1,paused,hiddenPause:paused,raf:0};
  safe(hooks.onStart,key,s);
  h.dataset.mode='scene';h.dataset.scene='kursk50-'+key;h.dataset.variant=key;h.dataset.paused=String(paused);
  h.innerHTML='<header><div><div class="film42-kicker">МОСКВА 2041 / НОЧНАЯ СМЕНА</div><h2 id="film42-title"></h2></div><div class="film42-controls"><button data-kurskfilm50="pause">Пауза</button><button data-kurskfilm50="skip">Пропустить</button></div></header><div class="film42-screen"><div class="film42-art"></div><div class="film42-art"></div><div class="film42-shade"></div><div class="film42-location">КУРСКАЯ</div><div class="film42-captions"></div></div><footer><progress value="0" aria-label="Ход кат-сцены"></progress><span></span></footer>';
  h.querySelector('h2').textContent=config.title;
  h.querySelector('.film42-captions').textContent=text;
  p.bar=h.querySelector('progress');p.bar.max=d;
  p.layers=[...h.querySelectorAll('.film42-art')];h.hidden=false;if(sh)sh.inert=true;
  const pauseButton=h.querySelector('[data-kurskfilm50=pause]');
  if(paused)pauseButton.textContent='Продолжить';
  pauseButton.addEventListener('click',()=>{p.hiddenPause=false;pause(p,!p.paused);});
  const skip=h.querySelector('[data-kurskfilm50=skip]');
  skip.addEventListener('click',back);skip.focus({preventScroll:true});
  setFrame(p,0);
  if(safe(hooks.voice,s)!==false&&(typeof NpcVoice==='undefined'||NpcVoice.enabled())){
   try{p.audio=new Audio('media/voice/'+config.voice+'.mp3');p.audio.preload='auto';p.audio.volume=.87;audioOn(p);}catch{}
  }
  if(!paused)p.raf=requestAnimationFrame(now=>loop(p,now));
  return true;
 }
 if(typeof document==='object'){
  document.addEventListener('visibilitychange',()=>visible(!document.hidden));
  document.addEventListener('keydown',e=>{
   const p=state;if(!p)return;
   if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();back();return;}
   if(e.key==='Tab'){
    const buttons=[...p.h.querySelectorAll('[data-kurskfilm50]')],i=buttons.indexOf(document.activeElement);
    if(i<0||e.shiftKey&&i===0||!e.shiftKey&&i===buttons.length-1){e.preventDefault();buttons[e.shiftKey?buttons.length-1:0]?.focus();}
   }
  },true);
 }
 return Object.freeze({scenes,migrate,queue,settle,showPending,active,visible,back,suspend});
});
