'use strict';
// An optional fictional blackout, with safe local visuals and no depiction of substance use.
const Dream41=(()=>{
 let pending=null,interval=0;
 const known=['porog','lampa','koridor'];
 const root=()=>document.getElementById('dream41');
 const active=()=>!!pending;
 function update(){
  const p=pending;if(!p||p.paused)return;
  p.t+=.10;p.h.dataset.beat=String(Math.min(3,Math.floor(p.t/2.1)));
  p.bar.value=p.t;
  if(p.t>=8.4)close(true);
 }
 function open(){
  const dream=Sokol41.m(S).dream,h=root();
  if(pending||!h||!Front.playing()||!dream||![2,3].includes(dream.days))return false;
  const reel=null;
  h.innerHTML='<header><div><div class="tag">ПРОВАЛ В ПАМЯТИ</div><h2 id="dream41-title">Рваные сутки</h2></div><button type="button" data-dream41="end">Пропустить</button></header>'+
   '<div class="dream41-body"><div class="dream41-panes"><div class="dream41-image"></div>'+
   (reel?'<div class="dream41-reel"><video muted playsinline disablepictureinpicture preload="none"></video></div>':'')+
   '</div><div class="dream41-copy"><span>Слышишь трамвай, но рельсы давно пустые.</span><span>Те же фонари. Совсем другой час.</span><span>На табличке уже другой день.</span><span>Просыпаешься. Горло пересохло.</span></div></div>'+
   '<footer><div><strong>Прошло '+dream.days+' игровых '+'дня'+'</strong><p>Усталость: −1 ОД на 12 игровых часов. Сама сцена длится несколько секунд.</p><progress value="0" max="8.4" aria-label="Ход сцены"></progress></div><button type="button" data-dream41="pause">Пауза</button></footer>';
  const video=h.querySelector('video');
  if(video){video.muted=true;video.src='media/meet39/'+reel+'.mp4';video.loop=true;video.play().catch(()=>{if(video.isConnected)video.parentNode.remove();});}
  const a=new Audio('media/sound/music_service.mp3');a.loop=true;a.volume=.26;
  const prev=document.activeElement;
  pending={t:0,paused:false,h,bar:h.querySelector('progress'),video,a,prev};h.dataset.beat='0';h.hidden=false;
  stopMove();NpcVoice.endScene();Soundscape.leave();document.querySelector('.shell').inert=true;
  if(Soundscape.on('music'))a.play().catch(()=>{});
  h.querySelector('[data-dream41=end]').focus();interval=setInterval(update,100);return true;
 }
 function visible(on){
  const p=pending;if(!p||on)return;
  p.paused=true;p.video?.pause();p.a.pause();p.h.querySelector('[data-dream41=pause]').textContent='Продолжить';
 }
 function close(consume=true){
  if(!pending)return false;
  const p=pending;pending=null;clearInterval(interval);p.video?.pause();p.a.pause();p.h.hidden=true;p.h.replaceChildren();
  document.querySelector('.shell').inert=false;
  if(consume){delete Sokol41.m(S).dream;save();render();if(p.prev?.isConnected)p.prev.focus({preventScroll:true});}
  return true;
 }
 document.addEventListener('visibilitychange',()=>visible(!document.hidden));
 document.addEventListener('click',ev=>{
  if(!pending||!pending.h.contains(ev.target))return;
  const act=ev.target.closest('[data-dream41]')?.dataset.dream41;
  if(!act)return;
  ev.preventDefault();ev.stopImmediatePropagation();
  if(act==='end')return close();
  const p=pending;p.paused=!p.paused;
  if(p.paused){p.video?.pause();p.a.pause();}else{p.video?.play().catch(()=>{});if(Soundscape.on('music'))p.a.play().catch(()=>{});}
  ev.target.textContent=p.paused?'Продолжить':'Пауза';
 },true);
 document.addEventListener('keydown',ev=>{
  if(!pending)return;
  if(ev.key==='Escape'){ev.preventDefault();ev.stopImmediatePropagation();close();}
  if(ev.key==='Tab'){
   const [first,last]=pending.h.querySelectorAll('button'),at=document.activeElement;
   if(at!==first&&at!==last||ev.shiftKey&&at===first||!ev.shiftKey&&at===last){ev.preventDefault();(ev.shiftKey?last:first).focus();}
  }
 },true);
 return {active,open,close,visible};
})();
