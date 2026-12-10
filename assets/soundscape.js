'use strict';
// World audio is generated/decoded locally; channels and lifetime never depend on the save slot.
const HeroVoice=Object.freeze({use_vodka:{actor:'hero',text:'[Выдох]'}});
const MetroVoice=Object.freeze({
 metro_kitay48:{actor:'metro',text:'Станция «Китай-город».'},
 metro_rok45_market:{actor:'metro',text:'Станция «Бульвар Рокоссовского».'},
 metro_cherk44_platform:{actor:'metro',text:'Станция «Черкизовская».'},
 metro_east43_market:{actor:'metro',text:'Станция «Преображенская площадь».'},
 metro_sokol41:{actor:'metro',text:'Станция «Сокольники».'},
 metro_redgate:{actor:'metro',text:'Станция «Красные Ворота».'},
 metro_redvillage:{actor:'metro',text:'Станция «Красносельская».'},
 metro_turg34:{actor:'metro',text:'Станция «Тургеневская».'},
 metro_market34:{actor:'metro',text:'Станция «Чистые пруды».'},
 metro_sret34:{actor:'metro',text:'Станция «Сретенский бульвар».'},
 metro_sukharevskaya:{actor:'metro',text:'Станция «Сухаревская».'},
 metro_rizhskaya:{actor:'metro',text:'Станция «Рижская».'},
 metro_medvedkovo:{actor:'metro',text:'Станция «Медведково».'},
 metro_sviblovo:{actor:'metro',text:'Станция «Свиблово».'},
 metro_babushkinskaya:{actor:'metro',text:'Станция «Бабушкинская».'},
 metro_botanic:{actor:'metro',text:'Станция «Ботанический сад».'},
 metro_prospekt:{actor:'metro',text:'Станция «Проспект Мира».'},
 metro_komsomol:{actor:'metro',text:'Станция «Комсомольская».'},
 metro_vdnh:{actor:'metro',text:'Станция «ВДНХ».'}
});
const Soundscape=(()=>{
 const key='zero-line-world-audio-17', prefs={effects:true,ambience:true,music:true};
 try{const saved=JSON.parse(localStorage.getItem(key));for(const k of Object.keys(prefs))if(typeof saved?.[k]==='boolean')prefs[k]=saved[k];}catch{}
 const fixed={
  'rok45-street':['gravel','surface'],'rok45-market':['tile','station','station'],'rok45-loop':['metal','sortyard','service'],'rok45-clinic':['tile','station','service'],'rok45-pass':['metal','surface','service'],
  'cherk44-street':['gravel','surface'],'cherk44-platform':['tile','station','station'],'cherk44-relay':['metal','service','service'],
  'east43-street':['gravel','surface'],'east43-market':['tile','station','station'],'east43-yard':['metal','sortyard','service'],
  repair80:['metal','sortyard','service'],drydock80:['gravel','surface','service'],weigh79:['metal','sortyard','service'],cable79:['gravel','sortyard','service'],surfacesokol41:['tile','surface'],park41:['gravel','surface','surface'],yard41:['metal','sortyard','service'],sokol41:['tile','station','station'],
  surfaceredgate:['tile','surface'],surfaceredvillage:['tile','surface'],redgate:['tile','station','station'],redrelay:['metal','service','service'],redvillage:['tile','station','hubslow34'],
  surfaceprospekt:['gravel','surface'],surfacevdnh:['tile','surface'],surfacebotanic:['gravel','surface'],surfacesviblovo:['tile','surface'],surfacebabush:['tile','surface'],surfacemedved:['gravel','surface'],surfacerizh:['gravel','surface'],surfacesukha:['gravel','surface'],
  surfaceturg34:['gravel','surface'],turg34:['tile','station'],market34:['tile','sortyard','station'],
  sret34:['tile','station','hubslow34'],club34:['tile','station','hubslow34'],cistern34:['metal','service'],
  roadyard:['gravel','surface'],railtunnel:['metal','service'],draincache:['gravel','surface'],railcache:['gravel','surface'],raiderden:['gravel','surface'],
  sviblovo:['tile','sortyard','station'],babush:['metal','floodhall','service'],medved:['tile','sortyard','station'],rizh:['tile','station'],sukha:['tile','station'],
  'mir-passage':['tile','station','station'],'mir-orange':['tile','station','station'],'mir-garden':['gravel','surface','surface'],
  'kitay48-street':['gravel','surface','surface'],'kitay48-platform':['tile','station','station'],'kitay48-market':['tile','sortyard','station'],'kitay48-lantern':['tile','station','hubslow34'],
  'tag51-street':['gravel','surface','surface'],'tag51-hall':['tile','station','station'],'tag51-vent':['metal','service','service'],
  'kursk50-street':['gravel','surface','surface'],'kursk50-hall':['tile','station','station'],'kursk50-yard':['gravel','sortyard','station'],
  komvest:['tile','station','station'],komkazan:['tile','service','station'],
  square:['gravel','surface'],yard:['gravel','surface'],depot:['gravel','surface'],station:['tile','station'],prospekt:['tile','station'],vdnh:['tile','station'],botanic:['tile','station'],
  service:['metal','service'],relay:['metal','service'],post:['metal','service']
 };
 for(let i=1;i<=11;i++)fixed['house74-'+String(i).padStart(2,'0')]=['tile',i===3?'floodhall':'service','service'];
 const levels={effects:.43,ambience:.48,music:.42}, loopLayers=['ambience','music'];
 let ctx=null,buses={},scene=null,visible=!document.hidden,speaking=false,transit=null;
 const cache=new Map(), slots={ambience:{version:0},music:{version:0}}, bursts=new Set(),recent=new Map();
 function init(){
  if(ctx)return true;
  try{
   const WebAudio=window.AudioContext||window.webkitAudioContext;
   if(!WebAudio)return false;
   ctx=new WebAudio();
   for(const k of Object.keys(prefs)){
    const b=buses[k]=ctx.createGain();b.gain.value=0;b.connect(ctx.destination);
   }
   for(const k of Object.keys(prefs))level(k,true);
  }catch{ctx=null;return false;}
  return true;
 }
 function unlock(){
  if(!scene||!visible||!Object.values(prefs).some(Boolean)||!init())return;
  if(ctx.state==='suspended'||ctx.state==='interrupted')ctx.resume().catch(()=>{});
 }
 function level(k,instant=false){
  if(!ctx)return;
  const p=buses[k].gain,t=ctx.currentTime;
  const v=prefs[k]&&scene&&visible?levels[k]*(speaking?(k==='music'?.39:k==='ambience'?.69:1):1):0;
  p.cancelScheduledValues(t);
  if(instant)p.setValueAtTime(v,t);
  else p.setTargetAtTime(v,t,k==='effects'?.018:.10);
 }
 function clip(id){
  if(!cache.has(id)){
   const pending=fetch('media/sound/'+id+'.mp3').then(r=>{
    if(!r.ok)throw Error('Sound asset '+id);
    return r.arrayBuffer();
   }).then(data=>ctx.decodeAudioData(data)).catch(()=>{cache.delete(id);return null;});
   cache.set(id,pending);
  }
  return cache.get(id);
 }
 const common=['ui','crate','locker','paper','cloth','drink','bread','bandage','use_water','use_vodka','use_bread','use_med','valve','switch','radio','door','tunnel','arrival','starter80','starter_heavy80','alert','melee','slash','whiff','shot','creature','reload'];
 function preload(){
  if(!prefs.effects||!ctx)return;
  for(const id of common)clip(id);
  for(const k of ['gravel','metal','tile'])for(let i=1;i<=3;i++)clip('step_'+k+'_'+i);
 }
 function dispose(track){try{track.source.stop();}catch{}}
 function stopBursts(){
  for(const track of bursts)dispose(track);
  bursts.clear();recent.clear();
 }
 function track(k,id,immediate=false){
  const s=slots[k];
  if(s.id===id)return;
  s.id=id;const v=++s.version,prev=s.track;s.track=null;
  if(prev&&ctx){
   const t=ctx.currentTime;
   if(immediate)dispose(prev);
   else{
    prev.gain.gain.cancelScheduledValues(t);
    prev.gain.gain.setTargetAtTime(0,t,.17);
    try{prev.source.stop(t+.8)}catch{}
   }
  }
  if(!id||!ctx)return;
  clip(id).then(buffer=>{
   if(!buffer||s.version!==v||!visible||!scene){if(s.version===v)s.id=null;return;}
   const source=ctx.createBufferSource(), gain=ctx.createGain(),t=ctx.currentTime;
   source.buffer=buffer;source.loop=true;source.connect(gain);gain.connect(buses[k]);
   gain.gain.value=0;gain.gain.setTargetAtTime(1,t,.21);
   source.onended=()=>{source.disconnect();gain.disconnect();};
   s.track={source,gain};source.start();
  });
 }
 function sync(immediate=false){
  unlock();
  if(!ctx)return;
  const key=scene&&(scene.onMap?'surface':(fixed[scene.zone]||fixed.square)[1]);
  const bed=transit&&visible?'service':key;
  const score=scene&&!scene.onMap?(scene.record||((fixed[scene.zone]||fixed.square)[2]||key)):key;
  track('ambience',prefs.ambience&&visible&&bed?'air_'+bed:null,immediate);
  track('music',prefs.music&&visible&&key?'music_'+(scene.fight?'battle':score):null,immediate);
  Object.keys(prefs).forEach(k=>level(k,immediate));
 }
 function world(zone,onMap,fight){
  const record=typeof S!=='undefined'&&['sret34','club34'].includes(zone)?(S.hub34?.music==='fast'?'hubfast34':'hubslow34'):null;
  if(scene?.zone===zone&&scene.onMap===onMap&&scene.fight===fight&&scene.record===record)return;
  if(!scene||scene.zone!==zone||scene.onMap!==onMap)stopBursts();
  scene={zone,onMap,fight,record};
  sync();preload();
 }
 function emit(id,volume=1,pan=0,rate=1,delay=0,tag=''){
  if(!prefs.effects||!visible||!scene||!init())return;
  unlock();
  const token={id,tag,source:null}, when=performance.now()+delay*1000;
  bursts.add(token);
  clip(id).then(buffer=>{
   if(!bursts.has(token))return;
   if(!buffer||performance.now()-when>420){bursts.delete(token);return;}
   const t=ctx.currentTime, source=token.source=ctx.createBufferSource(),gain=ctx.createGain();
   source.buffer=buffer;source.playbackRate.value=rate;gain.gain.value=volume;
   source.connect(gain);let panner;
   if(pan&&ctx.createStereoPanner){panner=ctx.createStereoPanner();panner.pan.value=pan;gain.connect(panner);panner.connect(buses.effects);}
   else gain.connect(buses.effects);
   source.onended=()=>{bursts.delete(token);source.disconnect();gain.disconnect();panner?.disconnect();};
   source.start(t+Math.max(0,(when-performance.now())/1000));
  });
 }
 let stride=0;
 function step(zone,pace='walk',who='hero'){
  const now=performance.now();
  if(recent.has(who)&&now-recent.get(who)<60)return;
  recent.set(who,now);
  const surface=(fixed[zone]||fixed.square)[0], cycle=stride++%3;
  const rate=(pace==='run'?1.09:pace==='stalk'?.91:1)+cycle*.035;
  emit('step_'+surface+'_'+(cycle+1),who==='foe'?.44:pace==='run'?.91:pace==='stalk'?.50:.73,who==='foe'?.29:stride%2?.13:-.13,rate);
 }
 function action(id,kind){
  const f={kiosk:'crate',locker:'locker',yardcache:'crate',levcache:'crate',relaykit:'locker',bench:'paper',reserve:'locker',pump:'valve',
   radio:'radio',reply:'radio',silent:'switch',switchgear:'switch',power:'switch',catfeed:'paper',favor:'locker',gift:'drink',circuit:'paper',
   report:'cloth',knife:'locker',pistol:'reload',coat:'cloth',water:'use_water',vodka:'use_vodka',bread:'use_bread',rag:'use_med',repair:'locker'};
  const s=f[id]||({loot:'crate',inspect:'paper',give:'cloth',wear:'cloth',operate:'switch'}[kind]);
  if(s)emit(s,1,.10);
 }
 function battle(a){
  const s=a.grenade?'door':a.laser?'switch':a.ranged?'shot':a.type!=='hero'?'creature':a.shove?'melee':a.knife?'slash':a.hit?'melee':'whiff';
  emit(s,.94,a.type==='hero'?-.10:.14);
  if(a.hit&&(a.knife||a.ranged))emit('melee',a.ranged?.56:.71,a.type==='hero'?.16:-.12,.93,a.ranged?.08:.04);
 }
 function finishTransit(interrupted=false){
  if(!transit)return;
  if(interrupted){
   for(const b of bursts)if(b.tag==='transit'){dispose(b);bursts.delete(b);}
   NpcVoice.stopWorld('metro');
  }
  clearTimeout(transit.timer);clearTimeout(transit.done);transit=null;
  const node=document.getElementById('metro-arrival');if(node)node.hidden=true;
  sync();
 }
 function metro(zone,label,itinerary=null,mode=null){
  finishTransit(true);
  const node=document.getElementById('metro-arrival'), id=zone==='kitay48-platform'?'metro_kitay48':zone==='mir-orange'?'metro_prospekt':zone==='rok45-market'?'metro_rok45_market':zone==='cherk44-platform'?'metro_cherk44_platform':zone==='east43-market'?'metro_east43_market':['turg34','market34','sret34','redgate','redvillage','sokol41'].includes(zone)?'metro_'+zone:zone==='sukha'?'metro_sukharevskaya':zone==='rizh'?'metro_rizhskaya':zone==='medved'?'metro_medvedkovo':zone==='sviblovo'?'metro_sviblovo':zone==='babush'?'metro_babushkinskaya':zone==='botanic'?'metro_botanic':zone==='vdnh'?'metro_vdnh':zone==='prospekt'?'metro_prospekt':'metro_komsomol';
  if(!visible||!scene)return;
  transit={};
  if(node){node.querySelector('strong').textContent=label;node.querySelector('span').textContent=mode==='descent'?('СПУСК · '+(itinerary||'КОЛЬЦЕВАЯ')):itinerary?'ПЕШКОМ · '+itinerary:'КОЛЬЦЕВАЯ · ПЕШКОМ ПО ТОННЕЛЮ';node.hidden=false;}
  emit(mode==='descent'?'door':'tunnel',mode==='descent'?.68:.95,0,1,0,'transit');sync();
  transit.timer=setTimeout(()=>{
   if(!transit||!visible)return;
   if(node)node.querySelector('span').textContent=mode==='descent'?((itinerary||'КОЛЬЦЕВАЯ')+' · ПЛАТФОРМА'):itinerary?(Hub34.active(zone)||['redgate','redvillage','sokol41','east43-market','cherk44-platform','rok45-market','kitay48-platform','mir-orange'].includes(zone)?itinerary+' · СТАНЦИЯ':['sukha','rizh','medved','sviblovo','babush','botanic','vdnh'].includes(zone)?'КАЛУЖСКО-РИЖСКАЯ · СТАНЦИЯ':'ПРОСПЕКТ МИРА · ПЕРЕСАДОЧНЫЙ УЗЕЛ'):'КОЛЬЦЕВАЯ · СТАНЦИЯ';
   emit('arrival',.61,0,1,0,'transit');NpcVoice.world(id);
  },mode==='descent'?470:2350);
  transit.done=setTimeout(()=>finishTransit(),mode==='descent'?2840:4870);
 }
 function walkingMap(routeName){
  for(let i=0;i<4;i++)emit('step_gravel_'+(i%3+1),.59-i*.066,(i%2?.14:-.14),routeName==='verge'?1.05:.94,.06+i*.25);
 }
 function set(k,on){
  if(!(k in levels))return;
  prefs[k]=!!on;
  try{localStorage.setItem(key,JSON.stringify(prefs))}catch{}
  if(k==='effects'&&!prefs.effects)stopBursts();
  sync();preload();
 }
 function voice(active){if(speaking===active)return;speaking=active;for(const k of loopLayers)level(k);}
 function hide(active){
  if(active===visible)return;
  visible=active;
  if(!active){finishTransit(true);stopBursts();}
  sync(!active);
 }
 function leave(){scene=null;finishTransit(true);stopBursts();sync(true);}
 const labels={effects:'Эффекты',ambience:'Звуки окружения',music:'Фоновая музыка'};
 const markup=(attr,key,label,on)=>'<button '+attr+'="'+key+'" class="audio-toggle" aria-pressed="'+on+'"><span>'+label+'</span><b>'+(on?'Вкл':'Выкл')+'</b></button>';
 function controls(front=false){
  const attr=front?'data-front':'data-do';
  return '<div class="audio-switches" role="group" aria-label="Звук игры">'+markup(attr,front?'npcvoices':'voices','Голоса',NpcVoice.enabled())+
   Object.entries(labels).map(([k,label])=>markup(attr,k==='effects'?(front?'effect':'sound'):'audio:'+k,label,prefs[k])).join('')+'</div>';
 }
 return Object.freeze({world,emit,step,action,battle,metro,walkingMap,finishTransit,hide,leave,allow:unlock,voice,controls,set,on:k=>prefs[k]});
})();
