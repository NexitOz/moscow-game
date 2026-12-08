'use strict';
// Transaction is committed on the first successful PLAYING event, not on opening the dialogue.
const Dance35=(()=>{
 const ids=['lyra','rita','nora','taya','lida','vika','sonya','mira'];
 const labels=['Зелёный бархат','Дорога по огням','Синий свет','Шёпот на ленте','Тонкая нить','Шум на частоте','Медный закат','После третьего звонка'];
 const prices=[5,5,6,5,5,6,5,6],trks=['slow','fast','slow','fast','slow','fast','fast','slow'];
 const meetingKeys=['porog','lampa','koridor'];
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const shell=()=>document.getElementById('dance35');
 let state=null,frame=0,lastPaint=-100;
 function info(id){
  const i=ids.indexOf(id);
  const a=typeof Dance35Reels==='undefined'?null:Dance35Reels[id];
  if(i<0||!a||!Number.isFinite(a.seconds)||a.seconds<30||a.seconds>50||a.src!=='media/dance35/'+id+'.mp4')return null;
  return {i,id,label:labels[i],price:prices[i],track:trks[i],...a};
 }
 const active=()=>!!state;
 const owns=x=>state===x;
 function countMeets(m){return Number.isSafeInteger(m.meetCount39)&&m.meetCount39>0?Math.min(m.meetCount39,Number.MAX_SAFE_INTEGER-1):0;}
 function meetInfo(s,id){
  const i=ids.indexOf(id),who=Hub34.nice(id),m=s.hub34;
  if(i<0||!who||typeof Meet39Reels==='undefined'||!m)return null;
  let index=(countMeets(m)+i)%meetingKeys.length;
  if(m.lastMeetReel39===meetingKeys[index])index=(index+1)%meetingKeys.length;
  const a=Meet39Reels[index],key=meetingKeys[index];
  if(!a||a.src!=='media/meet39/'+key+'.mp4'||!Number.isFinite(a.seconds)||a.seconds<6||a.seconds>20)return null;
  return {...a,i,id,key,kind:'meet',track:'slow',price:who.price};
 }
 function canBook(s,id,talk,kind='show'){
  const offer=kind==='meet'?meetInfo(s,id):info(id);
  return s.zone==='club34'&&s.hub34?.adultOptIn===true
   &&talk==='hub34-'+id&&Hub34.enabled(s,talk)
   &&!!offer&&s.hub34.marks>=offer.price;
 }
 function prepare(h){
  const p=h.querySelector('button[data-dance="start"]');
  if(p)p.focus({preventScroll:true});
 }
 function rangeTime(t){return Math.max(0,Math.floor(t||0));}
 const stamp=t=>'0:'+String(rangeTime(t)).padStart(2,'0');
 function repaint(x,force=false){
  if(!owns(x))return;
  const t=Math.min(x.reel.seconds,x.v.currentTime||0);
  if(force||Math.abs(lastPaint-t)>=.033){
   (x.meet?Dance35Art.paintMeeting:Dance35Art.paint)(x.canvas,x.reel.i,t,x.reel.seconds,!reduce.matches);
   x.bar.value=t;x.clock.textContent=stamp(t)+' / '+stamp(x.reel.seconds);
   lastPaint=t;
  }
 }
 function update(x,msg){
  if(!owns(x))return;
  if(typeof msg==='string')x.status.textContent=msg;
  x.h.dataset.play=x.mode;
  const b=x.h.querySelector('[data-dance="start"]');
  b.innerText=x.mode==='loading'?'Запускается…':x.mode==='playing'?'Пауза':x.mode==='paused'?'Продолжить':x.mode==='done'?'Готово':x.mode==='error'?'Недоступно':'Начать · '+x.reel.price+' н₽';
  b.disabled=x.mode==='loading'||x.mode==='error';
  const skip=x.h.querySelector('[data-dance="exit"]');
  skip.textContent=x.paid?(x.mode==='done'?'Вернуться в зал':x.meet?'Пропустить сцену':'Закончить номер'):'Отмена';
  x.h.querySelector('[data-dance="mute"]').textContent=x.muted?'Музыка выкл.':'Музыка вкл.';
  x.h.querySelector('[data-dance="mute"]').setAttribute('aria-pressed',String(x.muted));
 }
 function guarded(x){
  if(!owns(x)||x.world!==S||!Front.playing())return false;
  return x.paid||canBook(S,x.reel.id,inTalk,x.meet?'meet':'show');
 }
 function commit(x){
  if(x.paid)return true;
  if(!guarded(x))return false;
  const m=Hub34.m(S);
  if(x.meet){
   if(hubScreen34!=='confirm'||Hub34.transact(S,inTalk,'private','yes')!=='fade')return false;
   m.meetCount39=countMeets(m)+1;m.lastMeetReel39=x.reel.key;
  }else{
   m.marks-=x.reel.price;
   const count=Number.isSafeInteger(m.showCount35)?m.showCount35:0;
   m.showCount35=count+1;m.lastShow35=x.reel.id;
   S.minute+=10;
  }
  x.paid=true;save();return true;
 }
 function showAudio(x){
  if(!owns(x))return;
  if(x.muted||x.mode!=='playing'||document.hidden){x.audio.pause();return;}
  if(x.audio.paused)x.audio.play().catch(()=>{});
 }
 function roomAudio(x){
  if(!x.fx)return;
  if(x.mode!=='playing'||document.hidden||!Soundscape.on('effects')){x.fx.pause();return;}
  if(x.fx.paused){
   x.fx.currentTime=x.v.currentTime||0;
   x.fx.play().catch(()=>{});
  }
 }
 function queueFrames(x){
  cancelAnimationFrame(frame);
  function paint(){
   if(!owns(x)||x.mode!=='playing')return;
   repaint(x);
   frame=requestAnimationFrame(paint);
  }
  frame=requestAnimationFrame(paint);
 }
 function pause(x,park=false){
  if(x.mode!=='playing'&&x.mode!=='loading')return false;
  x.mode='paused';x.v.pause();x.audio.pause();x.fx?.pause();
  cancelAnimationFrame(frame);repaint(x,true);update(x,park?'Свернули игру. Продолжи, когда будешь готов.':'Пауза');
  return true;
 }
 function finish(x){
  if(!owns(x)||x.mode==='done')return;
  x.mode='done';x.v.pause();x.audio.pause();x.fx?.pause();cancelAnimationFrame(frame);repaint(x,true);
  update(x,x.meet?'Полчаса спустя':'Номер окончен');
 }
 function fail(x){
  if(!owns(x)||x.mode==='error')return;
  x.mode='error';x.v.pause();x.audio.pause();x.fx?.pause();cancelAnimationFrame(frame);repaint(x,true);
  update(x,x.paid?'Катушка остановилась. Можно вернуться в зал.':'Не удалось запустить катушку. Марки не списаны.');
  x.h.querySelector('[data-dance="start"]').disabled=true;
 }
 function start(x){
  if(!guarded(x)){fail(x);return;}
  x.mode='loading';
  update(x,'Проверяем катушку…');
  const begin=()=>{if(owns(x)&&x.mode==='loading')x.v.play().catch(()=>{if(x.mode==='loading')fail(x);});};
  if(x.meet){Dance35Art.meetReady(x.reel.i).then(begin,()=>{if(x.mode==='loading')fail(x);});return;}
  begin();
 }
 function close(renderAgain=true){
  if(!state)return false;
  const x=state;state=null;cancelAnimationFrame(frame);x.v.pause();x.audio.pause();x.fx?.pause();
  x.v.removeAttribute('src');x.audio.removeAttribute('src');x.v.load();x.audio.load();
  if(x.fx){x.fx.removeAttribute('src');x.fx.load();}
  x.h.hidden=true;x.h.replaceChildren();
  const base=document.querySelector('.shell');if(base)base.inert=false;
  if(x.focus?.isConnected&&!renderAgain)x.focus.focus({preventScroll:true});
  if(renderAgain&&Front.playing()){
   if(x.paid&&x.meet){hubScreen34='fade';q('#panel').scrollTop=0;}
   else if(x.paid)say('«Тихий час»: номер «'+x.reel.label+'» завершён.');
   render();document.querySelector(x.meet?(x.paid?'[data-do="hub:panel:home"]':'[data-do="hub:private:yes"]'):'[data-do="hub:show:open"]')?.focus({preventScroll:true});
  }
  return true;
 }
 function textSet(h,cls,value){h.querySelector(cls).textContent=value;}
 function open(id,focus,kind='show'){
  const meet=kind==='meet';
  if(state||meet&&hubScreen34!=='confirm'||!canBook(S,id,inTalk,kind))return false;
  const reel=meet?meetInfo(S,id):info(id),who=Hub34.nice(id),h=shell();
  if(!h||!who)return false;
  h.innerHTML='<header class="dance-head35"><div><span class="dance-tag35">ТИХИЙ ЧАС · ПРИВАТНЫЙ ЗАЛ · 18+</span><h2 id="dance-title35"></h2></div><button data-dance="exit" type="button" class="dance-close35">Отмена</button></header>'+
   '<div class="dance-grid35"><figure class="dance-room35"><canvas width="702" height="526" aria-label="Герой сидит в кресле; выбранная героиня танцует рядом и обходит кресло"></canvas><figcaption></figcaption></figure>'+
   '<figure class="dance-arch35"><div class="dance-crt35"><video muted playsinline disablepictureinpicture disableremoteplayback preload="metadata"></video></div><figcaption><i></i><span></span></figcaption></figure></div>'+
   '<footer class="dance-deck35"><div><label class="dance-status35" role="status"></label><div class="dance-time35"><progress value="0" aria-label="Ход номера"></progress><span></span></div></div>'+
   '<button type="button" class="dance-mute35" data-dance="mute"></button><button type="button" class="dance-start35" data-dance="start"></button></footer>';
  textSet(h,'h2',meet?'Личная встреча: '+who.name:reel.label);
  if(meet){
   textSet(h,'.dance-tag35','ТИХИЙ ЧАС · ЗАКРЫТАЯ КОМНАТА · 18+');
   h.querySelector('canvas').setAttribute('aria-label','Герой входит в комнату. '+who.name+' идёт к нему навстречу.');
   h.querySelector('progress').setAttribute('aria-label','Ход сцены');
  }
  textSet(h,'.dance-room35 figcaption',who.name+(meet?' · за закрытой дверью':' · номер для одного'));
  h.dataset.reel=reel.kind||'archive';
  textSet(h,'.dance-arch35 figcaption span',meet?reel.label+' · видео из подборки':reel.provenance==='owner-video'?reel.performer+' · видео из подборки':(reel.kind==='studio'?reel.performer+' · студийный номер':(reel.performer||reel.title)+' · '+reel.year+' · архив'));
  const v=h.querySelector('video');v.muted=true;v.src=reel.src;
  const audio=new Audio('media/sound/music_hub'+reel.track+'34.mp3');audio.loop=true;audio.preload='none';audio.volume=meet?.31:.40;audio.playbackRate=meet?.94:Dance35Art.skins[reel.i][5]/(reel.track==='fast'?118:82);
  const fx=meet?new Audio('media/sound/meet_room39.mp3'):null;
  if(fx){fx.preload='auto';fx.volume=.56;}
  const x=state={h,v,audio,fx,meet,muted:!Soundscape.on('music'),world:S,mode:'ready',paid:false,focus,reel,canvas:h.querySelector('canvas'),status:h.querySelector('.dance-status35'),bar:h.querySelector('progress'),clock:h.querySelector('.dance-time35 span')};
  x.bar.max=reel.seconds;lastPaint=-100;
  const base=document.querySelector('.shell');if(base)base.inert=true;
  NpcVoice.endScene();Soundscape.leave();stopMove();
  h.hidden=false;update(x,meet?'Открыть дверь: '+reel.price+' н₽ · оплата при старте':'Подтверди номер: '+reel.price+' н₽ · '+stamp(reel.seconds)+' · новые рубли списываются при старте');
  repaint(x,true);prepare(h);
  v.addEventListener('loadeddata',()=>repaint(x,true));
  if(meet)Dance35Art.meetReady(reel.i).then(()=>repaint(x,true),()=>fail(x));
  v.addEventListener('playing',()=>{
   if(!owns(x))return;
   if(document.hidden||x.mode==='paused'){x.mode='playing';return pause(x,true);}
   if(!commit(x)){fail(x);return;}
   x.mode='playing';update(x,x.meet?'Комната за служебной дверью':'Идёт номер');showAudio(x);roomAudio(x);queueFrames(x);
  });
  v.addEventListener('waiting',()=>{if(!owns(x)||!x.paid||x.mode!=='playing')return;x.audio.pause();x.fx?.pause();x.status.textContent='Подождите, загружается…';});
  v.addEventListener('ended',()=>finish(x));
  v.addEventListener('error',()=>fail(x));
  if(v.error)fail(x);
  return true;
 }
 function visible(on){if(!on&&state)pause(state,true);}
 document.addEventListener('visibilitychange',()=>visible(!document.hidden));
 document.addEventListener('click',ev=>{
  const x=state;
  if(!x||!x.h.contains(ev.target))return;
  const b=ev.target.closest('[data-dance]');if(!b||b.disabled)return;
  ev.preventDefault();ev.stopImmediatePropagation();
  if(b.dataset.dance==='exit'||b.dataset.dance==='start'&&x.mode==='done'){close();return;}
  if(b.dataset.dance==='mute'){x.muted=!x.muted;update(x);showAudio(x);return;}
  if(b.dataset.dance==='start'){if(!pause(x))start(x);}
 },true);
 document.addEventListener('keydown',ev=>{
  const x=state;if(!x)return;
  if(ev.key==='Escape'){ev.preventDefault();ev.stopImmediatePropagation();close();return;}
  if(ev.key==='Tab'){
   const nodes=[...x.h.querySelectorAll('button:not(:disabled)')],now=nodes.indexOf(document.activeElement);
   if(now<0||(!ev.shiftKey&&now===nodes.length-1)||(ev.shiftKey&&now===0)){
    ev.preventDefault();nodes[ev.shiftKey?nodes.length-1:0]?.focus({preventScroll:true});
   }
  }
 },true);
 return {info,meetInfo,canBook,active,open,close,visible};
})();
