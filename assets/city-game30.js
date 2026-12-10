'use strict';
const CityTravel30=Object.freeze((()=>{
 const hub=()=>Moscow29.coords(Moscow29.start.lat,Moscow29.start.lng), length=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
 let cachedGates=null;
 const gateRecords=()=>{
  if(cachedGates)return cachedGates;
  const values=(window.METRO||[]).flatMap(l=>l.stations);
  return cachedGates=Entrances30.list.map(p=>{
   const atlas=values.find(x=>x.station===p.id);if(!atlas&&!Number.isFinite(p.lat))return null;
   const pixel=Moscow29.coords(p.lat??atlas.lat,p.lng??atlas.lng);
   const v=CityWalk30.walkable(pixel)?pixel:CityWalk30.snap(pixel,28);
   return v&&{...p,kind:'portal',id:'portal:'+p.id,stationID:p.id,name:p.label+' · вход',x:v[0],y:v[1],point:v,detail:p.lead};
  }).filter(Boolean);
 };
 const usable=p=>Array.isArray(p)&&p.length===2&&Number.isFinite(p[0])&&Number.isFinite(p[1])&&p[0]>=0&&p[1]>=0&&p[0]<=Moscow29.w&&p[1]<=Moscow29.h;
 const base=()=>hub();
 function districtStart(){
  const q=S.explore28?.pos||(S.mapAt==='yard'?[619,105]:[172,280]),a=hub();
  const pos=[a[0]+(q[0]-172)*.023,a[1]+(q[1]-280)*.023];
  return CityWalk30.walkable(pos)?pos:CityWalk30.snap(pos,15)||a;
 }
 let clock=null,preview=null,designation='',wanted=false;
 function data(){
  if(!S.city30||typeof S.city30!=='object'||Array.isArray(S.city30))S.city30={pos:base(),seen:{},entrances:{},trip:null,open:false,spent:0,risk:0};
  const m=S.city30;
  if(!usable(m.pos))m.pos=base();
  if(!m.seen||typeof m.seen!=='object')m.seen={};
  if(!m.entrances||typeof m.entrances!=='object')m.entrances={};
  // The traveled starting entrance is already on Ira's atlas, including old saves.
  if(Moscow29.has(S)&&S.campaign24?.stations?.['5.55'])m.entrances['5.55']=true;
  if(![1,2,4].includes(m.speed))m.speed=1;
  if(m.discovery&&!gateRecords().some(p=>p.stationID===m.discovery.id))m.discovery=null;
  return m;
 }
 const current=()=>data().pos;
 const active=()=>!!S.city30?.open&&S.onMap;
 const canWalk=()=>Moscow29.has(S)&&S.hp&&!S.enemy&&S.onMap&&!S.journey&&!S.explore28?.j;
 const townNear=()=>length(current(),base())<=13;
 const list=()=>gateRecords().filter(p=>data().entrances[p.stationID]===true);
 const near=p=>!!p&&length(current(),p.point)<=7;
 function nearest(){return list().filter(near).sort((a,b)=>length(current(),a.point)-length(current(),b.point))[0]||null;}
 const nameTerrain=p=>({road:'улицы',urban:'разрушенная застройка',forest:'лес или парк',field:'открытая местность',bridge:'мост',water:'вода',blocked:'нет прохода'}[CityWalk30.terrain(p)]||'поверхность');
 function infoPreview(){return {preview,designation};}
 const radius=()=>Progression.has(S,'scout')?16:10;
 const discovery=()=>{
  const d=data().discovery;
  return d?{...d,portal:gateRecords().find(p=>p.stationID===d.id)}:null;
 };
 const findGate=point=>gateRecords().filter(p=>!data().entrances[p.stationID]&&length(p.point,point)<=radius())
  .sort((a,b)=>length(a.point,point)-length(b.point,point))[0];
 function noticeGarage(point){
  if(Vehicles80.dist(point,Vehicles80.docks.drydock80)>10||!Vehicles80.discover(S,'drydock80'))return false;
  const m=data();m.trip=null;clock=null;preview=null;designation='Найден «Сухой док». На карте появилась метка автобокса.';
  say(designation);save();queueMicrotask(()=>{focusVehicle('vehicle:drydock80');CityUI29.refresh();});
  return true;
 }
 function focusVehicle(id){CityUI29.atEntrance(id);}
 function markFound(gate){
  const m=data();
  if(!gate||m.discovery||m.entrances[gate.stationID])return false;
  m.entrances[gate.stationID]=true;m.discovery={id:gate.stationID,stage:'notice'};clock=null;
  say('Станция обнаружена: '+gate.label+'. '+gate.landmark+'.');
  Soundscape.emit('paper',.53);save();
  queueMicrotask(()=>{CityUI29.revealEntrance(gate.id);CityUI29.refresh();});
  return true;
 }
 function settleFound(action){
  const m=data(),d=discovery();if(!d?.portal)return false;
  if(action==='inspect'){m.discovery.stage='inspect';save();CityUI29.revealEntrance(d.portal.id);CityUI29.refresh();return true;}
  if(action==='continue'){
   m.discovery=null;
   // A second entrance can overlap the position of this survey. It gets an
   // independent prompt rather than silently being marked as understood.
   if(!m.trip&&markFound(findGate(m.pos)))return true;
   resume();save();CityUI29.refresh();return true;
  }
  if(action==='approach'&&m.discovery.stage==='inspect'){
   const old=m.trip;m.discovery=null;clock=null;
   if(near(d.portal)){m.trip=null;if(enter(d.portal.id))return true;}
   else{
    m.trip=null;
    if(Vehicles80.current(S)&&!CityWalk30.driveable(d.portal.point,Vehicles80.roadProfile(Vehicles80.current(S))))Vehicles80.dismount(S);
    if(plan(d.portal.point,d.portal.id)&&start())return true;
   }
   m.discovery={id:d.id,stage:'inspect'};m.trip=old?.car&&old.car!==Vehicles80.current(S)?null:old;save();CityUI29.refresh();
  }
  return false;
 }
 function speedTo(mult){
  if(![1,2,4].includes(mult))return false;
  if(clock)tick();
  data().speed=mult;resume();save();CityUI29.refresh();return true;
 }
 function syncOpen(){
  if(!active()&&canWalk()){
   data().pos=districtStart();
   observe(data().pos);
  }
 }
 function updateFog(){
  const v=document.getElementById('city-travel-reveal30');
  if(v)v.innerHTML=fog();
 }
 function markFog(point){
  const m=data(), k=Math.round(point[0]/12)+','+Math.round(point[1]/12);
  if(m.seen[k])return false;
  m.seen[k]=true;return true;
 }
 function observe(point){
  if(markFog(point))updateFog();
  return active()&&(markFound(findGate(point))||noticeGarage(point));
 }
 // Consume the polyline (including all sub-segments skipped by a slow frame).
 // Return exact fraction of its weighted time at the first event.
 function pieces(route,from,to){
  if(!(to>from))return [];
  const ss=route.slices?.length?route.slices:route.points.slice(1).map((p,i)=>[...p,route.times[i+1]]);
  if(!ss.length)return [];
  const lo=from*route.cost,hi=to*route.cost, out=[];
  let i=0,k=ss.length-1;
  while(i<k){const n=(i+k)>>1;if(ss[n][2]<=lo+1e-8)i=n+1;else k=n;}
  let x=CityWalk30.position(route,from),a=from;
  for(;i<ss.length;i++){
   const p=ss[i], b=p[2]/route.cost;
   if(b<=a+1e-9)continue;
   if(b>=to-1e-9){out.push({x,y:CityWalk30.position(route,to),a,b:to});break;}
   const y=p.slice(0,2);out.push({x,y,a,b});x=y;a=b;
  }
  return out;
 }
 function cross(seg,p,r){
  const [a,b]=seg.x,[x,y]=seg.y,d=x-a,e=y-b,u=a-p[0],v=b-p[1];
  const c=u*u+v*v-r*r;
  if(c<=1e-8)return 0;
  const s=d*d+e*e, f=u*d+v*e,disc=f*f-s*c;
  if(!s||disc<0)return Infinity;
  const t=(-f-Math.sqrt(disc))/s;
  return t>=-1e-8&&t<=1+1e-8?Math.max(0,Math.min(1,t)):Infinity;
 }
 function firstStop(j,p){
  const m=data(), unknown=gateRecords().filter(g=>!m.entrances[g.stationID]),r=radius();
  let risk=Number(m.risk)||0;
  if(!j.met&&(!Number.isFinite(m.riskLimit)||m.riskLimit<=0))m.riskLimit=72+Math.random()*79;
  for(const seg of pieces(j.route,j.p,p)){
   let t=1+1e-7,kind=null,gate=null;
   for(const g of unknown){
    const c=cross(seg,g.point,r);
    if(c<t){t=c;kind='discovery';gate=g;}
   }
   if(!Vehicles80.state(S).known.drydock80){
    const c=cross(seg,Vehicles80.docks.drydock80,9.98);
    if(c<t){t=c;kind='garage';gate=null;}
   }
   const l=length(seg.x,seg.y), mid=seg.x.map((v,i)=>(v+seg.y[i])/2),kindTerrain=CityWalk30.terrain(mid);
   const factor=kindTerrain==='urban'?1.5:kindTerrain==='road'?1.0:kindTerrain==='forest'?.61:.82;
   const eligible=j.met||seg.a>=.95?0:Math.min(1,(.95-seg.a)/(seg.b-seg.a));
   const added=l*factor;
   if(eligible>0&&added>0){
    const when=Math.max(0,(m.riskLimit-risk)/added);
    if(when<=eligible+1e-9&&when<t-1e-8){t=Math.min(1,when);kind='event';gate=null;}
   }
   risk+=added*Math.min(eligible,kind?Math.min(1,t):1);
   if(kind)return {p:seg.a+(seg.b-seg.a)*t,risk,kind,gate};
  }
  return {p,risk,kind:null};
 }
 function fog(){
  const seen=data().seen;
  return Object.keys(seen).map(k=>{
   const [x,y]=k.split(',').map(Number);
   return Number.isFinite(x+y)?'<circle fill="url(#city-clear29)" cx="'+x*12+'" cy="'+y*12+'" r="26"/>':'';
  }).join('');
 }
 function plan(to,id=null){
  if(data().discovery||data().trip?.notice)return false;
  preview=null;designation='';
  if(!canWalk()){
   designation='Сначала выйди на поверхность. Оттуда можно отправиться к выбранной точке.';
   return false;
  }
  if(data().trip)stop(false);
  if(!usable(to))return false;
  const car=Vehicles80.current(S), profile=Vehicles80.roadProfile(car);
  if(car&&!CityWalk30.driveable(to,profile)){
   designation='Сюда машина не проедет. Выбери дорогу или припаркуйся и иди пешком.';
   return false;
  }
  const path=CityWalk30.walkable(to)?to:CityWalk30.snap(to,13);
  if(!path){designation='Здесь пешком не пройти. Ищи сушу, улицу или мост.';return false;}
  if(length(path,to)>4)designation='Метка перенесена к ближайшему проходу.';
  if(length(path,current())<1){
   preview={point:path,target:id,arrived:true,route:null,minutes:0};
   return true;
  }
  const rawRoute=CityWalk30.route(current(),path,profile);
  const route=car&&rawRoute?Vehicles80.limitRoute(rawRoute,Vehicles80.remaining(S,car)):rawRoute;
  if(car&&!route){designation=rawRoute?'Бак пуст. Можно выйти и продолжить пешком.':'Проезда нет. Припаркуйся или выбери другую дорогу.';return false;}
  if(route?.fuelStop)designation='Топлива не хватит. Маршрут заканчивается на месте вынужденной парковки.';
  if(route?.points?.length<2||!route){designation='Дороги сюда нет. Поищи другой подход.';return false;}
  const p=route.points.at(-1);
  preview={point:p,route,car, fuel:car?route.length*Vehicles80.defs[car].rate:0,target:route.fuelStop?null:id,minutes:Math.max(1,Math.ceil(route.cost*.91)),terrain:nameTerrain(p)};
  return true;
 }
 function setSurface(id){
  const m=data(),p=gateRecords().find(x=>x.stationID===id);
  m.open=true;m.pos=p?p.point.slice():districtStart();m.trip=null;m.discovery=null;
  preview=null;designation='';clock=null;
  if(p)m.entrances[p.stationID]=true;
  S.onMap=true;observe(m.pos);save();render();CityUI29.open(true);
 }
 function prepareWalk(){
  if(!canWalk())return false;
  data().open=true;S.onMap=true;return true;
 }
 function start(){
  const m=data(),q=preview;
  if(q?.car!==undefined&&q.car!==Vehicles80.current(S))return false;
  if(!q?.route||m.discovery||!prepareWalk()||m.trip)return false;
  m.trip={...q,p:0,met:false,notice:null};
  preview=null;designation='';
  resume();save();CityUI29.refresh();return true;
 }
 function resume(){
  const j=data().trip;
  if(!active()||!j?.route?.points||j.notice||data().discovery){clock=null;return;}
  const duration=Math.max(1180,Math.min(18000,650+j.route.cost*31))/data().speed;
  clock={at:performance.now()-duration*j.p,duration,lastSave:performance.now()};
  Soundscape.walkingMap('alley');requestPaint();
 }
 function stop(refresh=true){
  if(!data().trip||data().discovery||data().trip.notice)return false;
  data().trip=null;clock=null;preview=null;designation='Ты остановился. Можно выбрать другое направление.';
  save();if(refresh)CityUI29.refresh();
  return true;
 }
 function suspend(){clock=null;wanted=false;preview=null;designation='';}
 function event(j){
  const roll=Math.random();
  // The hero is already placed at the exact risk-threshold crossing by tick().
  const area=Threat33.classify(current()),type=Threat33.choose(current(),roll),q={type,arena:'roadyard',area};
  if(type==='elite33'||type==='apex33')say(Threat33.kinds[area].name+': рядом следы крупного мутанта.');
  j.met=true;
  if(type!=='trader'&&(Attributes.initiative(S)||Progression.has(S,'scout'))){
   j.notice=q;clock=null;say('Впереди движение. Можно обойти встречу.');
   save();CityUI29.refresh();return true;
  }
  return detour(q);
 }
 function detour(q){
  const m=data(),j=m.trip;if(!j||S.road25)return false;
  const keep={...j,met:true,notice:null};
  const r={kind:'city',route:'city',from:S.zone,to:'city',mins:0,fromCity30:true};
  m.trip=null;m.open=false;clock=null;CityUI29.hide();
  if(!beginRoad25(r,{...q,at:keep.p},keep)){m.trip=keep;m.open=true;CityUI29.open(true);resume();return false;}
  queueMicrotask(render);return true;
 }
 function proceed(avoid){
  const j=data().trip;
  if(!j?.notice)return;
  const e=j.notice;j.notice=null;
  if(!avoid){detour(e);return;}
  S.minute+=4;designation='Встреча обойдена.';
  resume();save();CityUI29.refresh();
 }
 function finishDetour(r,escaped,back=false){
  const m=data();m.open=true;S.onMap=true;S.zone=r.from;[S.x,S.y]=r.snapshot;
  if(back){
   const route=r.journey?.route,delta=route?.cost>0?14/route.cost:0;
   const before=route?CityWalk30.position(route,Math.max(0,r.progress-delta)):m.pos;
   if(usable(before))m.pos=before;
   if(r.journey?.car)Vehicles80.dismount(S);
   m.trip=null;m.risk=0;m.riskLimit=72+Math.random()*79;
   preview=null;designation='Ты отступил. Отметь другой путь.';
   say(designation);save();queueMicrotask(()=>{render();CityUI29.open(true);});
   return true;
  }
  m.trip={...r.journey,p:r.progress,met:true,notice:null};
  say(escaped?'Ты оторвался. Путь по городу продолжается.':'Ты снова вышел на свой маршрут.');
  save();queueMicrotask(()=>{render();CityUI29.open(true);resume();});return true;
 }
 function tick(){
  if(!clock)return;
  const m=data(),j=m.trip;
  if(!active()||!j||j.notice||m.discovery){clock=null;return;}
  const now=performance.now(),goal=Math.max(j.p,Math.min(1,(now-clock.at)/clock.duration));
  const result=firstStop(j,goal),p=result.p,next=CityWalk30.position(j.route,p);
  if(!usable(next)){stop();return;}
  let fogged=false,moved=0;
  for(const seg of pieces(j.route,j.p,p)){
   const l=length(seg.x,seg.y);moved+=l;
   // Reveal the actual traveled polyline, even when a tap advances seconds.
   const n=Math.max(1,Math.ceil(l/7));
   for(let q=1;q<=n;q++){
    const xy=[seg.x[0]+(seg.y[0]-seg.x[0])*q/n,seg.x[1]+(seg.y[1]-seg.x[1])*q/n];
    if(markFog(xy))fogged=true;
   }
  }
  const elapsed=Math.max(0,p-j.p)*j.route.cost*.91;
  if(j.car)Vehicles80.setTripPosition(S,j.car,next,moved);
  m.pos=next;j.p=p;m.risk=result.risk;
  m.spent=(Number(m.spent)||0)+elapsed;
  const mints=Math.floor(m.spent);if(mints){S.minute+=mints;m.spent-=mints;syncLife47(CityWalk30.terrain(next)||'urban');}
  if(fogged)updateFog();
  CityUI29.progress();
  if(result.kind==='discovery'&&markFound(result.gate))return;
  if(result.kind==='garage'&&noticeGarage(next))return;
  if(result.kind==='event'){
   m.risk=0;m.riskLimit=72+Math.random()*79;
   if(event(j))return;
  }
  if(p>=1){
   m.trip=null;clock=null;
   preview={point:next,target:j.target,route:null,arrived:true};
   const doorstep=nearest();if(doorstep)CityUI29.atEntrance(doorstep.id);
   if(j.route.fuelStop){Vehicles80.dismount(S);designation='Топливо кончилось. Машина отмечена на карте; можно идти пешком.';}
   else designation='Ты на месте.';
   Soundscape.emit('arrival',.38);save();CityUI29.refresh();return;
  }
  if(clock&&now-clock.lastSave>440){clock.lastSave=now;save();}
  requestPaint();
 }
 function getLocalGate(){
  const list=World.gates[S.zone]||[],p=Surface30.byZone(S.zone);
  if(Vehicles80.areas[S.zone])return list.find(g=>g.a==='citymap');
  if(S.zone==='square'||S.zone==='yard')return list.find(g=>g.a==='map');
  if(S.zone==='station')return list.find(g=>g.a==='go:komvest');
  if(StartRoute46.active(S.zone))return list.find(g=>g.a==='go:square');
  if(S.zone==='tag51-street')return list.find(g=>g.a==='citymap');
  if(S.zone==='tag51-hall')return list.find(g=>g.a==='go:tag51-street');
  if(S.zone==='tag51-vent')return list.find(g=>g.a==='go:tag51-hall');
  if(S.zone==='kursk50-street')return list.find(g=>g.a==='citymap');
  if(S.zone==='kursk50-hall'||S.zone==='kursk50-yard')return list.find(g=>g.a==='go:kursk50-street');
  if(S.zone==='kitay48-street')return list.find(g=>g.a==='citymap');
  if(S.zone==='kitay48-platform')return list.find(g=>g.a==='go:kitay48-street');
  if(S.zone==='kitay48-market')return list.find(g=>g.a==='go:kitay48-platform');
  if(S.zone==='kitay48-lantern')return list.find(g=>g.a==='go:kitay48-market');
  if(S.zone==='mir-passage')return list.find(g=>g.a==='go:prospekt');
  if(S.zone==='mir-orange')return list.find(g=>g.a==='go:mir-garden');
  if(S.zone==='mir-garden')return list.find(g=>g.a===(Prospect48.effects(S).shortcutOpen?'go:surfaceprospekt':'go:mir-orange'));
  if(p)return list.find(g=>g.a==='go:'+p.surface);
  if(Surface30.active(S.zone)||S.zone===East43.street||S.zone===Cherk44.street||S.zone===Rok45.street)return list.find(g=>g.a==='citymap');
  const more={park41:'surfacesokol41',yard41:'surfacesokol41','east43-yard':'east43-street','cherk44-relay':'cherk44-platform','rok45-loop':'rok45-street','rok45-clinic':'rok45-market','rok45-pass':'rok45-loop',redrelay:'redgate',service:'station',relay:'service',post:'prospekt',depot:'vdnh'}[S.zone];
  return more?list.find(g=>g.a==='go:'+more):null;
 }
 function toStreet(){
  if(S.onMap||S.enemy)return false;
  const p=getLocalGate();if(!p||!eligible(p))return false;
  wanted=S.zone==='station'||S.zone==='square'||S.zone==='yard'||p.a==='citymap'||!!Surface30.byZone(S.zone);
  CityUI29.hide();moveToPOI(p);render();return true;
 }
 function onRegionalExit(){
  if(!wanted)return false;
  wanted=false;setSurface();return true;
 }
 function onAscent(id){
  if(!wanted)return;
  // Actual arrival at the surface. Keep options there, no second automatic transition.
  wanted=false;inTalk=false;
  say('Ты на поверхности. Выбери выход в город у края локации.');
 }
 function enter(id){
  const m=data(),p=list().find(x=>x.id===id);
  if(!canWalk()||!p||m.trip||m.discovery||!near(p))return false;
  Vehicles80.dismount(S);
  m.open=false;clock=null;preview=null;designation='';
  CityUI29.hide();enterZone(p.surface,'citymap');save();render();
  return true;
 }
 function setGarage(z){
  const pt=Vehicles80.docks[z];if(!pt||!Moscow29.has(S)||S.enemy||!S.hp)return false;
  Vehicles80.discover(S,z);
  const m=data();m.open=true;m.pos=pt.slice();m.trip=null;m.discovery=null;
  preview=null;designation='';clock=null;
  S.onMap=true;observe(m.pos);save();render();CityUI29.open(true);return true;
 }
 function mountCar(id,local=false){
  if(S.enemy||!S.hp||data().trip||data().discovery||!Moscow29.has(S))return false;
  const d=Vehicles80.defs[id];if(!d)return false;
  const p=local?Vehicles80.ownerAt(S,S.zone)===id&&Vehicles80.docks[S.zone]:canWalk()&&current();
  if(!p)return false;
  const dest=Vehicles80.mount(S,id,p);if(!dest)return false;
  const m=data();m.open=true;m.pos=dest;m.trip=null;
  S.onMap=true;
  preview=null;designation='';clock=null;inTalk=false;drawerOpen=false;
  Soundscape.emit(id==='kedr'?'starter80':'starter_heavy80',.55);
  save();render();if(!CityUI29.active())CityUI29.open(true);else CityUI29.refresh();return true;
 }
 function parkCar(){
  if(!canWalk()||data().trip||data().discovery||!Vehicles80.current(S))return false;
  Vehicles80.dismount(S);preview=null;designation='Машина припаркована. Место отмечено на карте.';
  save();CityUI29.refresh();return true;
 }
 function enterGarage(id){
  const m=data(),p=Vehicles80.find(S,id);
  if(!canWalk()||!p||p.kind!=='garage'||m.trip||m.discovery||!near(p))return false;
  const mounted=Vehicles80.current(S),c=Vehicles80.state(S).cars[mounted];
  if(c&&Vehicles80.defs[mounted].zone===p.zone&&Vehicles80.available(S,mounted,p.point)){
   c.local=p.zone;c.point=p.point.slice();
  }
  Vehicles80.dismount(S);
  m.open=false;clock=null;preview=null;designation='';
  CityUI29.hide();enterZone(p.zone,'citymap');save();render();
  return true;
 }
 function localRegion(){
  if(!active())return false;
  if(!townNear()||data().trip||data().discovery)return false;
  data().open=false;clock=null;preview=null;designation='';
  Vehicles80.dismount(S);
  const a=hub(),p=data().pos,candidate=[172+(p[0]-a[0])/.023,280+(p[1]-a[1])/.023];
  const landing=Overland28.walkable(candidate)?candidate:Overland28.snap(candidate,72);
  CityUI29.hide();S.onMap=true;S.mapAt='square';S.zone='square';[S.x,S.y]=World.spawn['square:world']||[6,0];selected='square';
  place28('square');
  if(landing&&Expedition28.usable(landing)){area28().pos=landing;const here=Expedition28.knownAt(landing);if(here){S.mapAt=here;selected=here;}else selected=null;}
  observe28(area28().pos);
  save();render();return true;
 }
 return {data,current,active,canWalk,townNear,list,near,nearest,nameTerrain,infoPreview,syncOpen,plan,setSurface,start,resume,stop,suspend,proceed,discovery,settleFound,speedTo,finishDetour,tick,observe,setGarage,mountCar,parkCar,enterGarage,fog,toStreet,onRegionalExit,onAscent,enter,localRegion};
})());
