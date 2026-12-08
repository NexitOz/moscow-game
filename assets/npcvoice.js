'use strict';
// Demand-loaded, offline performances. Text stays in SpeechBank even when audio is unavailable.
const NpcVoice=(()=>{
 const pref='zero-line-npc-voice-15';
 let enabled=true;
 try{enabled=localStorage.getItem(pref)!=='off'}catch{}
 let panelKey='',current=null,serial=0,hidden=false,resume=false,status='idle';
 const button=()=>document.querySelector('[data-do="voice-replay"]');
 function paint(){
  const b=button();if(!b)return;
  b.dataset.voiceState=enabled?status:'muted';b.disabled=!enabled;
  b.textContent=!enabled?'Голос выключен':status==='playing'?'↻ Сначала':status==='error'?'▶ Включить реплику':'▶ Повторить реплику';
  b.setAttribute('aria-label',status==='playing'?'Повторить реплику с начала':'Воспроизвести реплику');
 }
 function tidy(a){
  if(!a)return;
  a.pause();a.removeAttribute('src');a.load();
 }
 function stop(){
  serial++;const prev=current;current=null;resume=false;status='idle';
  tidy(prev?.audio);Soundscape.voice(false);paint();
 }
 function play(){
  const entry=current;if(!entry||!enabled||hidden)return;
  const audio=entry.audio;
  audio.play().catch(()=>{
   if(current!==entry||hidden||!enabled)return;
   status='error';Soundscape.voice(false);paint(); // Browser fallback: the player can use the replay button.
  });
 }
 function startClip(keys,idx,layer,token){
  if(token!==serial)return;
  const id=keys[idx];
  if(!id){current=null;resume=false;status='idle';Soundscape.voice(false);paint();return;}
  const definition=SpeechBank[id]||MetroVoice[id]||HeroVoice[id]||(typeof Chapter21==='undefined'?null:Chapter21.lines[id])||(typeof Chapter22==='undefined'?null:Chapter22.lines[id])||(typeof Garden24==='undefined'?null:Garden24.lines[id])||(typeof RoadScene25==='undefined'?null:RoadScene25.speech[id]);
  if(!definition){startClip(keys,idx+1,layer,token);return;}
  const audio=new Audio();
  current={audio,id,layer,actor:definition.actor};
  audio.preload='auto';audio.volume=.90;
  audio.addEventListener('playing',()=>{if(current?.audio===audio){status='playing';Soundscape.voice(true);paint();}});
  audio.addEventListener('ended',()=>{
   if(token!==serial||current?.audio!==audio)return;
   current=null;tidy(audio);startClip(keys,idx+1,layer,token);
  },{once:true});
  audio.addEventListener('error',()=>{
   if(current?.audio===audio){status='error';Soundscape.voice(false);paint();}
  },{once:true});
  audio.src='media/voice/'+id+'.mp3';
  status='loading';paint();
  if(hidden)resume=true;
  else play();
 }
 function launch(keys,layer){
  stop();
  if(!enabled)return;
  startClip(keys,0,layer,serial);
 }
 function sync(key){
  const k=key||'';
  if(k===panelKey){paint();return;}
  panelKey=k;
  if(k)launch(k.split(','),'panel');
  else if(current?.layer==='panel')stop();
  else paint();
 }
 function replay(){
  if(enabled&&panelKey)launch(panelKey.split(','),'panel');
 }
 function world(id){
  if(!enabled||hidden||panelKey||current?.id===id||!(SpeechBank[id]||MetroVoice[id]||HeroVoice[id]))return;
  launch([id],'world');
 }
 function endScene(){panelKey='';stop();}
 function stopWorld(actor){if(current?.layer==='world'&&current.actor===actor)stop();}
 function visibility(active){
  if(hidden===!active)return;
  hidden=!active;
  if(hidden){Soundscape.voice(false);resume=!!current&&(status==='playing'||status==='loading');current?.audio.pause();return;}
  if(resume&&current){resume=false;play();}
 }
 function setEnabled(on){
  enabled=!!on;
  try{localStorage.setItem(pref,enabled?'on':'off')}catch{}
  if(!enabled)stop();
  else if(panelKey)replay();
  else paint();
 }
 return Object.freeze({sync,replay,world,endScene,stopWorld,visibility,setEnabled,enabled:()=>enabled,
  speaking:actor=>!!current&&current.actor===actor&&status==='playing'&&!hidden,
  playing:()=>!!current&&status==='playing'&&!hidden});
})();
