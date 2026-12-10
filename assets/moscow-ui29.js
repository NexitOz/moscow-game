'use strict';
// Strategic map: geography, persistent observations, route controls, and local entrances.
const CityUI29=(()=>{
 let active=false, focus='district:trivokzala',magnify=CityAtlas83.zoomDefault,center=null,drag=null,dragged=false,opener=null,wasWalking=false,showThreat=true;
 let cameraMode='near',tracking=true,shownPins=[],markLabel='',frameKey='',gestureAt=-999;
 const atlasWorld=[Moscow29.w,Moscow29.h];
 const cityText=t=>Locale54.t(t);
 const root=document.getElementById('moscow29');
 const surface=()=>Moscow29.start.id;
 const all=()=>[...Moscow29.known(S,window.METRO),...CityTravel30.list(),...Vehicles80.list(S),...Vehicles80.parking(S)];
 const cap=(n,lo,hi)=>Math.min(hi,Math.max(lo,n));
 const safe=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function screen(){
  const m=root.querySelector('.city-plate29')?.getBoundingClientRect();
  return m?.width>1&&m.height>1?[m.width,m.height]:[Math.max(310,innerWidth*.7),Math.max(160,innerHeight-65)];
 }
 const routeState=()=>CityTravel30.data().trip||CityTravel30.infoPreview().preview;
 function box(size=screen()){
  if(cameraMode==='global')return [0,0,...atlasWorld];
  if(cameraMode==='route'){
   const f=CityAtlas83.fit(atlasWorld,size,routeState()?.route?.points,48);if(f)return f;
  }
  return CityAtlas83.crop(atlasWorld,size,center||CityTravel30.current(),magnify);
 }
 const currentPoint=points=>points.find(p=>p.id===focus)||points[0];
 function applyFrame(force=false){
  const svg=root.querySelector('#city-svg29');if(!svg)return;
  const size=screen(),v=box(size),key=[...v,...size,cameraMode].map(x=>typeof x==='number'?x.toFixed(2):x).join(':');
  if(!force&&key===frameKey)return;
  frameKey=key;svg.setAttribute('viewBox',v.join(' '));
  const {z,toScreen}=CityAtlas83.metrics(v,size),factor=1/z,marks=[];
  for(const rec of shownPins){
   const el=rec.el||(rec.el=svg.querySelector('[data-city-pin29="'+rec.id+'"]'));if(!el)continue;
   const off=rec.dy||0,horiz=rec.dx||0;
   if(force||rec.lastFactor!==factor){
    el.setAttribute('transform','translate('+rec.x+' '+rec.y+') scale('+factor+') translate('+horiz+' '+off+')');
    rec.lastFactor=factor;
   }
   const [x,y]=toScreen([rec.x+horiz*factor,rec.y+off*factor]);
   if(x<-22||x>size[0]+22||y<-22||y>size[1]+22){el.setAttribute('tabindex','-1');continue;}
   el.setAttribute('tabindex','0');
   marks.push({...rec,x,y});
  }
  const pos=CityTravel30.current();
  svg.querySelector('#city-player30')?.setAttribute('transform','translate('+pos.join(' ')+') scale('+factor+')');
  const goal=svg.querySelector('.city-goal30'),dest=routeState()?.point;
  if(goal&&dest)goal.setAttribute('transform','translate('+dest.join(' ')+') scale('+factor+')');
  const obstruction=[[0,0,160,40],[size[0]-151,0,size[0],45],[0,size[1]-57,size[0],size[1]]];
  const [px,py]=toScreen(pos);
  if(CityTravel30.canWalk())obstruction.push([px-16,py-15,px+17,py+16]);
  const names=CityAtlas83.names(marks.filter(p=>p.kind!=='cluster83'),size,cameraMode==='global'?5:8,obstruction);
  const layer=svg.querySelector('.city-labels83');
  if(layer){
   const origin=toScreen([0,0]);
   layer.setAttribute('transform','translate('+(-origin[0]*factor)+' '+(-origin[1]*factor)+') scale('+factor+')');
   layer.innerHTML=names.map(l=>{
    const a=marks.find(i=>i.id===l.id),selected=a.id===focus;
    return '<g class="city-label83 '+(selected?'active':'')+'" transform="translate('+l.x+' '+l.y+')"><rect width="'+l.w+'" height="20" rx="4"/><text x="5" y="14">'+safe(a.text)+'</text></g>';
   }).join('');
  }
 }
 function setMode(next){
  if(next==='route'&&!routeState()?.route)return;
  cameraMode=next;tracking=next==='near';
  if(next==='near'){magnify=CityAtlas83.zoomDefault;center=CityTravel30.current().slice();}
  draw();
 }
 function canOpen(){
  return !!(Moscow29.has(S)&&S.hp&&!S.enemy&&!S.journey&&!S.explore28?.j);
 }
 function open(reuse=false){
  if(!canOpen()){
   if(!Moscow29.has(S)){say(Moscow29.status(S)+'.');render();}
   return false;
  }
  if(active){preferWalkingView();draw();return true;}
  if(!S.onMap)stopMove();
  opener=document.activeElement;active=true;focus=surface();markLabel='';
  if(!reuse){cameraMode='near';tracking=true;magnify=CityAtlas83.zoomDefault;center=null;CityTravel30.syncOpen();}
  wasWalking=false;preferWalkingView();
  const pending=CityTravel30.discovery();if(pending?.portal)revealEntrance(pending.portal.id);
  drag=null;dragged=false;root.hidden=false;draw();
  root.querySelector('[data-city29=close]')?.focus();return true;
 }
 function preferWalkingView(){
  const walking=CityTravel30.canWalk();
  if(walking&&!wasWalking){cameraMode='near';tracking=true;magnify=CityAtlas83.zoomDefault;center=CityTravel30.current().slice();}
  if(!center)center=CityTravel30.current().slice();
  wasWalking=walking;
 }
 function hide(){
  if(!active)return false;
  VehicleUI80.close();active=false;root.hidden=true;pulseCity47=false;pulseChoice47=null;drag=null;dragged=false;
  if(opener?.isConnected)opener.focus();
  return true;
 }
 function close(){
  if(!active)return false;
  if(CityTravel30.active()&&!CityTravel30.localRegion()){hide();Front.fromGame();return true;}
  hide();return true;
 }
 function progressText(n){
  if(Locale54.language()==='en')return n+' '+(n===1?'station':'stations');
  const singular=n%10===1&&n%100!==11, few=n%10>=2&&n%10<=4&&(n%100<12||n%100>14);
  return n+' '+(singular?'станция':few?'станции':'станций');
 }
 const control=(name,id,active=true)=>'<button type="button" class="city-region29" data-city29="'+id+'" '+(active?'':'disabled')+'>'+name+'</button>';
 function speedButtons(speed){
  return '<div class="city-speed31" aria-label="Скорость пути"><span>ТЕМП</span>'+[1,2,4].map(n=>
   '<button type="button" class="'+(n===speed?'selected':'')+'" data-city29="speed:'+n+'" aria-pressed="'+(n===speed)+'" aria-label="Скорость ×'+n+'">×'+n+'</button>'
  ).join('')+'</div>';
 }
 function quickList(points){
  const pp=points.filter(n=>n.kind==='portal');
  if(!pp.length)return '';
  return '<label class="city-quick31">Быстрый выбор входа<select data-city29="quick" aria-label="Быстрый выбор входа"><option value="">Известные входы · '+pp.length+'</option>'+
   pp.map(n=>'<option value="'+safe(n.id)+'" '+(focus===n.id?'selected':'')+'>'+safe(n.label)+'</option>').join('')+'</select></label>';
 }
 function discoveryPanel(d){
  const p=d.portal,inspect=d.stage==='inspect';
  return '<section class="city-discovery31" role="status" aria-label="Станция обнаружена"><div class="city-discoverytag31"><b aria-hidden="true">↓</b> СТАНЦИЯ ОБНАРУЖЕНА</div><h3>'+safe(p.label)+'</h3>'+
   '<p><strong>'+safe(p.landmark)+'</strong></p>'+(inspect?'<p>'+safe(p.detail)+'</p><p class="city-hint30">Вход с поверхности. Подземная станция отмечается после спуска.</p>':'<p class="city-hint30">Путь приостановлен. Вход уже отмечен на карте.</p>')+
   '<div class="city-discoveryactions31">'+(inspect?control(CityTravel30.near(p)?'Выйти к вестибюлю':'Свернуть к входу','foundapproach'):control('Осмотреть вход','foundinspect'))+
   control('Продолжить','foundcontinue')+'</div></section>';
 }
 function riskSummary(route){
  if(!route)return '';
  const {total}=Threat33.analyze(route.points),distance=Object.values(total).reduce((a,b)=>a+b,0);
  return '<div class="city-route-threat33" aria-label="Угроза по участкам маршрута">'+Object.entries(Threat33.kinds)
   .filter(([id])=>total[id]>1e-4).map(([id,k])=>'<span class="'+id+'">'+safe(k.name)+' · '+(total[id]/distance<.01?'&lt;1':Math.round(total[id]*100/distance))+'%</span>').join('')+'</div>';
 }
 function riskLayer(){
  if(!showThreat)return '';
  return '<g pointer-events="none" aria-hidden="true">'+Threat33.areas.map(a=>'<polygon class="city-area33 '+a.id+'" points="'+
   a.points.map(p=>p.join(',')).join(' ')+'"/>').join('')+'</g>';
 }
 function riskButton(area){
  return '<div class="city-risk33"><button type="button" class="city-risktoggle33" data-city29="threat" aria-pressed="'+showThreat+'" aria-label="Слой угроз">'+
   (showThreat?'Угрозы: вкл.':'Угрозы: выкл.')+'</button>'+(showThreat?'<span class="west">Опасная зона</span><span class="northwest">Очень опасная зона</span>':'')+'</div>'+
   (area?'<div class="city-areanow33" id="city-area-now33" data-level="'+area+'">'+safe(Threat33.kinds[area].name)+'</div>':'');
 }
 function navPanel(points,chosen){
  const m=CityTravel30.data(),j=m.trip,p=CityTravel30.infoPreview(),travel=CityTravel30.canWalk();
  const mounted=Vehicles80.current(S), garage=chosen.kind==='garage'&&CityTravel30.near(chosen)?chosen:null;
  const near=chosen.kind==='portal'&&CityTravel30.near(chosen)?chosen:CityTravel30.nearest();
  let ui='';
  if(travel){
   const cargo=VehicleUI80.mapPanel();if(cargo)return cargo;
   ui+=VehicleUI80.controls();
   if(j){
    const percent=Math.floor(j.p*100),target=all().find(n=>n.id===j.target);
    ui+='<div class="city-travel30"><strong>'+(target?safe(target.name):j.car?Vehicles80.defs[j.car].name:'Пеший маршрут')+'</strong><span id="city-progress30">'+percent+'%</span></div><div class="city-progress-bar30" aria-hidden="true"><i id="city-progress-fill30" style="width:'+percent+'%"></i></div>'+riskSummary(j.route);
    if(j.notice)ui+='<p>'+ (j.notice.type==='apex33'?'Впереди следы особо опасной твари.':j.notice.type==='elite33'?'Впереди следы крупного мутанта.':'Движение впереди. Тихий обход или проверить?')+'</p><div class="city-options30">'+control('Обойти · +4 мин','avoid')+control('Проверить','confirm')+'</div>';
    else ui+=control('Остановиться здесь','stop')+'<p class="city-hint30">Для поворота коснись новой точки.</p>';
   }else if(p.preview?.route){
    ui+='<div class="city-travel30"><strong>'+safe(p.preview.terrain)+'</strong><span>'+p.preview.minutes+' мин'+(p.preview.car?' · '+p.preview.fuel.toFixed(1)+' л':'')+'</span></div>'+riskSummary(p.preview.route)+control(p.preview.car?(p.preview.route.fuelStop?'Ехать до конца топлива':'Ехать сюда'):'Идти сюда','walk');
   }else{
    if(garage)ui+=control('Войти в автобокс','garage80:'+garage.id);
    if(near)ui+=control('Осмотреть вход: '+safe(near.label),'enter:'+near.id);
    if(!CityTravel30.active()||CityTravel30.townNear())ui+=control('Карта Трёх вокзалов','region');
    ui+='<p class="city-hint30">'+(cameraMode==='global'?'Коснись кружка с числом, чтобы открыть участок.':mounted?'Выбери дорогу и сравни время и расход.':'Коснись любой проходимой точки или отметки. Входы ищутся с улицы.')+'</p>';
   }
  }else{
   ui=control('Подойти к выходу','street',!S.enemy)+'<p class="city-hint30">Сейчас это обзор. Для путешествия доберись до выхода на поверхность.</p>';
  }
  if(p.designation)ui+='<p id="city-msg30" class="city-hint30" role="status">'+safe(p.designation)+'</p>';
  return ui;
 }
 function draw(){
  if(!active)return;
  const points=all(),chosen=currentPoint(points),found=CityTravel30.discovery();
  if(!chosen){hide();return;}
  const travel=CityTravel30.canWalk(), pos=CityTravel30.current(),m=CityTravel30.data(),j=m.trip;
  if(cameraMode==='route'&&!routeState()?.route){cameraMode='near';center=pos.slice();tracking=true;}
  const selectedWay=j||CityTravel30.infoPreview().preview;
  const d=selectedWay?.route?Cartography26.path(selectedWay.route.points):null;
  const goalPos=selectedWay?.point;
  const cloudHoles=points.map(n=>'<circle cx="'+n.x+'" cy="'+n.y+'" r="'+(n.kind==='park'?0:n.kind==='garage'?0:n.kind==='surface'?63:n.kind==='portal'?32:39)+'" fill="url(#city-clear29)"/>').join('');
  shownPins=[];
  const nearPoints=cameraMode==='global'?[
   ...points.filter(n=>n.kind!=='portal'||n.id===focus),
   ...CityAtlas83.groups(points.filter(n=>n.kind==='portal'&&n.id!==focus),CityAtlas83.metrics([0,0,...atlasWorld],screen()).z)
  ]:points;
  const marks=nearPoints.map((n,order)=>{
   const selected=n.id===focus;
   const stationHasEntry=n.kind==='station'&&points.some(p=>p.stationID===n.id);
   if(!selected&&n.kind==='station'&&(cameraMode==='global'||stationHasEntry))return '';
   const dy=stationHasEntry?16:n.kind==='surface'?-16:0,dx=n.kind==='surface'?-17:0;
   const text=cityText(n.kind==='cluster83'?'Входы на участке · '+n.count:n.kind==='portal'?(n.label||n.name):n.name);
   const pin={id:n.id,kind:n.kind,x:n.x,y:n.y,dx,dy,text,order,priority:selected?10:n.kind==='portal'?6:n.kind==='surface'?5:n.kind==='garage'?4:n.kind==='park'?3:1,width:Math.min(239,Array.from(text).reduce((a,c)=>a+(/[ MWМШЩЖ]/.test(c)?9.4:/[il! .]/.test(c)?4.5:7.3),0))};
   shownPins.push(pin);
   const icon=n.kind==='surface'?'<path d="M-11 0-7-8h14l4 8-4 8H-7Z"/><path d="M-5 3V-2l5-3 5 3v5M-2 3V0h4v3"/>':
    n.kind==='cluster83'?'<circle class="city-cluster-outline83" r="13"/><text class="city-cluster-number83" x="0" y="4" text-anchor="middle">'+n.count+'</text>':
    n.kind==='garage'?'<path d="M-9 7V-4l9-5 9 5V7ZM-5 7V0H5V7Z"/>':
    n.kind==='park'?'<path d="M-9 4V0l3-4H5l4 4v4Z"/><circle cx="-5" cy="5" r="2"/><circle cx="5" cy="5" r="2"/>':
    n.kind==='portal'?'<path d="M0 -10 10 0 0 10 -10 0Z"/><path d="M-4 -1 0 3 4 -1M0-5v7"/>':'<circle r="8"/><path d="M-4 3l2-6 2 3 2-3 2 6"/>';
   return '<g class="city-pin29 '+n.kind+(selected?' selected':'')+'" role="button" aria-label="'+safe(text)+'" tabindex="0" data-city-pin29="'+safe(n.id)+'"><circle class="city-hit29" r="21"/>'+(selected?'<circle class="city-selecthalo83" r="15"/>':'')+icon+'</g>';
  }).join('');
  const track=(d?'<g class="city-track30"><path class="city-roadbase30" d="'+d+'"/><path class="city-roadhint30'+(selectedWay.car?' city-road80':'')+'" d="'+d+'"/>'+
     (showThreat?Threat33.analyze(selectedWay.route.points).runs.filter(r=>r.key!=='mixed').map(r=>'<path class="city-riskline33 '+r.key+'" d="'+Cartography26.path(r.points)+'"/>').join(''):'')+
     (j?'<path class="city-traveled30" id="city-trackdone30" d="'+traveled(j,pos)+'"/>':'')+'</g>':'')+
    (goalPos?'<g class="city-goal30"><path d="M0-9 9 0 0 9-9 0Z"/></g>':'');
  const car=Vehicles80.current(S);
  const player=travel?'<g id="city-player30" class="city-player30 '+(car?'vehicle80':'')+'">'+
   (car?'<path d="M-13 5v-6l5-6H6l7 6v6Z"/><circle cx="-6" cy="4" r="3"/><circle cx="8" cy="4" r="3"/>':'<circle r="11"/><circle r="4"/>')+'</g>':'';
  const base='<image width="'+Moscow29.w+'" height="'+Moscow29.h+'" href="art/moscowworld.webp" preserveAspectRatio="none"';
  const map='<svg id="city-svg29" viewBox="'+box().join(' ')+'" preserveAspectRatio="xMidYMid meet" role="group" aria-label="Географическая карта Москвы и разведанных мест" xmlns="http://www.w3.org/2000/svg"><defs>'+
   '<radialGradient id="city-clear29"><stop offset="0" stop-color="white"/><stop offset=".50" stop-color="white"/><stop offset=".75" stop-color="white" stop-opacity=".62"/><stop offset="1" stop-color="white" stop-opacity="0"/></radialGradient>'+
   '<mask id="city-fog-mask29" maskUnits="userSpaceOnUse" x="0" y="0" width="'+Moscow29.w+'" height="'+Moscow29.h+'">'+cloudHoles+'<g id="city-travel-reveal30">'+CityTravel30.fog()+'</g></mask>'+
   '<pattern id="city-print29" width="95" height="95" patternUnits="userSpaceOnUse"><path d="M95 0H0V95" fill="none" stroke="#adb29a" stroke-opacity=".14" stroke-width="1"/></pattern></defs>'+
   base+'/>'+
   '<rect class="city-fog29" width="'+Moscow29.w+'" height="'+Moscow29.h+'" fill="#0e1917" fill-opacity=".51" pointer-events="none"/>'+
   base+' data-world-fog29 mask="url(#city-fog-mask29)" pointer-events="none"/>'+riskLayer()+
   '<rect width="'+Moscow29.w+'" height="'+Moscow29.h+'" fill="url(#city-print29)" pointer-events="none"/>'+track+marks+player+'<g class="city-labels83" pointer-events="none" aria-hidden="true"></g></svg>';
  const records=[...points].sort((a,b)=>a.id===focus?-1:b.id===focus?1:Math.hypot(a.x-pos[0],a.y-pos[1])-Math.hypot(b.x-pos[0],b.y-pos[1]));
  const items=records.map(n=>'<button type="button" class="city-record29 '+(n.id===focus?'active':'')+'" data-city-record29="'+safe(n.id)+'"><span>'+(n.kind==='surface'?'◇':n.kind==='portal'?'↓':'М')+'</span><b>'+safe(n.name)+'</b></button>').join('');
  const sideScroll=root.querySelector('.city-read29')?.scrollTop||0;
  const seenStations=points.filter(p=>p.kind==='station').length,seenPortals=points.filter(p=>p.kind==='portal').length;
  const home=CityTravel30.active()&&!CityTravel30.townNear(), exitName=home?'Меню':'Закрыть карту';
  const viewButtons='<nav class="city-modes83" aria-label="Вид карты">'+[['near','Рядом'],['route','Маршрут'],['global','Вся Москва']].map(([key,title])=>
   '<button type="button" data-city29="'+(key==='global'?'reset':'mode:'+key)+'" aria-pressed="'+(cameraMode===key)+'" '+(key==='route'&&!routeState()?.route?'disabled':'')+'>'+title+'</button>').join('')+'</nav>';
  const followButton=travel?'<button type="button" class="city-locate83" data-city29="center" aria-label="К герою">⌖ <span>К герою</span></button>':'';
  const sectionName=markLabel||chosen.name;
  const phase=Daylight47.phase(S);
  root.dataset.view83=cameraMode;
  root.innerHTML='<header class="city-heading29"><div><div class="city-kicker29">'+(travel?(car?'ЗА РУЛЁМ':'ПЕШКОМ ПО МОСКВЕ'):'ПОЛЕВОЙ АТЛАС')+' / '+(travel?clockLabel():'МОСКВА 2041')+'</div><h2 id="city-title29">Карта Москвы</h2></div>'+viewButtons+'<button type="button" class="city-close29" data-city29="close" aria-label="'+exitName+'">'+(home?'≡':'×')+'</button></header>'+
   '<div class="city-body29"><main class="city-plate29" data-phase47="'+phase+'">'+map+(travel?'<div class="city-mapstatus31">'+speedButtons(m.speed)+'</div>':'')+riskButton(travel?Threat33.classify(pos):null)+'<div class="city-bearing29" aria-hidden="true">С <i></i></div><div class="city-tools29" aria-label="Масштаб карты">'+
   '<button type="button" data-city29="minus" aria-label="Отдалить" '+(cameraMode==='global'?'disabled':'')+'>−</button><button type="button" data-city29="plus" aria-label="Приблизить" '+(cameraMode==='near'&&magnify===CityAtlas83.zoomMax?'disabled':'')+'>+</button>'+followButton+
   '</div><div class="city-key29"><span>◇ Район</span><span>↓ Вход</span><span>М Посещённая</span><span class="city-routekey31">━ Путь / ··· впереди</span><strong>'+(cameraMode==='near'?'Детальный вид':cameraMode==='route'?'Весь маршрут':'Общий вид')+'</strong></div></main>'+
   '<aside class="city-read29">'+(pulseCity47?pulsePanel47(true):found?.portal?discoveryPanel(found):
   '<section class="city-active83"><div class="city-recordhead29"><p>'+(travel?(j?'В ПУТИ':'ПУТЕВАЯ ТОЧКА'):'КАРТА ДЕЖУРНОЙ ИРЫ')+'</p><h3>'+safe(sectionName)+'</h3>'+(!j&&!markLabel?'<span>'+safe(chosen.detail)+'</span>':'')+'</div>'+
   (chosen.kind==='surface'&&!travel?'<button type="button" class="city-region29 city-secondary30" data-city29="region">Карта района</button>':'')+
   '<div class="city-controls30">'+navPanel(points,chosen)+'</div></section>'+
   (!j||j.notice?'<div class="city-atlasrecords83"><div class="city-count29"><span>Разведано</span><strong>'+progressText(seenStations)+' · '+(Locale54.language()==='en'?seenPortals+' '+(seenPortals===1?'entrance':'entrances'):'входов '+seenPortals)+'</strong></div>'+quickList(points)+
   control('Пульс · '+Survival47.status(S).thirst+'/9 жажда','pulse47')+
   '<details class="city-list83" '+(root.querySelector('.city-list83')?.open!==false?'open':'')+'><summary>Известные места</summary><div class="city-records29" aria-label="Разведанные места">'+items+'</div></details></div>':''))+'</aside></div>';
  if(!found){const side=root.querySelector('.city-read29');if(side)side.scrollTop=sideScroll;}
  applyFrame(true);
 }
 function traveled(j,pos){
  const r=j.route,d=r.cost*j.p,b=[];
  for(let i=0;i<r.points.length&&r.times[i]<d-1e-8;i++)b.push(r.points[i]);
  b.push(pos);
  if(b.length<2)b.unshift(r.points[0]);
  return Cartography26.path(b);
 }
 function revealEntrance(id){
  const p=all().find(n=>n.id===id);if(!p)return;
  focus=id;markLabel='';cameraMode='near';magnify=CityAtlas83.zoomDefault;center=[p.x,p.y];tracking=true;
 }
 function progress(){
  if(!active)return;
  const plate=root.querySelector('.city-plate29');if(plate)plate.dataset.phase47=Daylight47.phase(S);
  const m=CityTravel30.data(),j=m.trip,perc=Math.floor((j?.p||0)*100),size=screen();
  if(j&&!drag&&tracking&&cameraMode==='near'&&!CityTravel30.discovery()){
   const next=CityAtlas83.follow(box(size),m.pos);
   if(next){center=next;applyFrame();}
  }
  const factor=1/CityAtlas83.metrics(box(size),size).z;
  root.querySelector('#city-player30')?.setAttribute('transform','translate('+m.pos.join(' ')+') scale('+factor+')');
  const now=root.querySelector('#city-area-now33'),area=Threat33.classify(m.pos);
  if(now&&now.dataset.level!==area){now.dataset.level=area;now.textContent=Threat33.kinds[area].name;}
  const a=root.querySelector('#city-progress30');if(a)a.textContent=perc+'%';
  const f=root.querySelector('#city-progress-fill30');if(f)f.style.width=perc+'%';
  if(j)root.querySelector('#city-trackdone30')?.setAttribute('d',traveled(j,m.pos));
 }
 function choose(id){
  if(!active||CityTravel30.discovery()||CityTravel30.data().trip?.notice)return;
  const group=shownPins.find(p=>p.id===id&&p.kind==='cluster83');
  if(group){
   cameraMode='near';tracking=false;magnify=CityAtlas83.zoomDefault;center=[group.x,group.y];draw();return;
  }
  const n=all().find(p=>p.id===id);if(!n)return;
  VehicleUI80.close();focus=n.id;markLabel='';
  if(cameraMode==='near'){
   const [x,y,w,h]=box();
   if(n.x<x+w*.10||n.x>x+w*.90||n.y<y+h*.10||n.y>y+h*.86){center=[n.x,n.y];tracking=false;}
  }
  if(CityTravel30.canWalk())CityTravel30.plan([n.x,n.y],n.id);
  draw();
  const aside=root.querySelector('.city-read29');
  if(aside)aside.scrollTop=0;
 }
 let mapTapAt=-999;
 function tapGround(ev){
  if(CityTravel30.discovery())return;
  const svg=root.querySelector('#city-svg29'),m=svg?.getScreenCTM();if(!m)return;
  const a=svg.createSVGPoint();a.x=ev.clientX;a.y=ev.clientY;
  const p=a.matrixTransform(m.inverse());
  if(p.x<0||p.y<0||p.x>Moscow29.w||p.y>Moscow29.h)return;
  // Android may retarget a synthesized click to the nearest label. Select only from the actual touch point.
  const screenBox=svg.getBoundingClientRect();
  if(ev.clientX<screenBox.left||ev.clientX>screenBox.right||ev.clientY<screenBox.top||ev.clientY>screenBox.bottom)return;
  const markers=[...svg.querySelectorAll('[data-city-pin29]')].map(g=>{
   const matrix=g.getScreenCTM(),i=shownPins.find(i=>i.id===g.dataset.cityPin29);
   return matrix?{id:g.dataset.cityPin29,x:matrix.e,y:matrix.f,priority:i?.priority??0,
    hidden:matrix.e<screenBox.left||matrix.e>screenBox.right||matrix.f<screenBox.top||matrix.f>screenBox.bottom}:null;
  });
  const found=CityAtlas83.hit(markers,ev.clientX,ev.clientY,21);
  if(found)return choose(found.id);
  if(!CityTravel30.canWalk())return;
  VehicleUI80.close();markLabel='Точка на карте';
  CityTravel30.plan([Math.round(p.x*10)/10,Math.round(p.y*10)/10]);draw();
  const aside=root.querySelector('.city-read29');if(aside)aside.scrollTop=0;
 }
 function zoom(mult){
  if(mult<1&&cameraMode==='near'&&magnify<=CityAtlas83.zoomMin)return setMode('global');
  if(cameraMode!=='near'){
   const f=box();center=cameraMode==='global'?CityTravel30.current().slice():[f[0]+f[2]/2,f[1]+f[3]/2];
   cameraMode='near';magnify=CityAtlas83.zoomDefault;tracking=true;draw();return;
  }
  const b=box();center=[b[0]+b[2]/2,b[1]+b[3]/2];
  magnify=cap(magnify*mult,CityAtlas83.zoomMin,CityAtlas83.zoomMax);draw();
 }
 function toRegion(){
  if(!active)return;
  if(CityTravel30.active()){CityTravel30.localRegion();return;}
  hide();
  if(S.onMap){render();return;}
  if(tab==='region'&&drawerOpen){render();return;}
  selectTab('region');
 }
 root.addEventListener('click',ev=>{
  if(dragged&&ev.target.closest('#city-svg29')){dragged=false;return;}
  if(ev.target.closest('#city-svg29')){
   if(performance.now()-Math.max(mapTapAt,gestureAt)>550)tapGround(ev);
   return;
  }
  const area=ev.target.closest('[data-city-record29]');
  if(area)return choose(area.dataset.cityRecord29);
  const a=ev.target.closest('[data-city29]')?.dataset.city29;
  if(a==='close')return close();
  if(a==='pulse47')return handlePulse47('show',true);
  const term=ev.target.closest('[data-do^="p47:"]');if(term&&!term.disabled)return handlePulse47(term.dataset.do.slice(4),true);
  if(a==='threat'){showThreat=!showThreat;draw();return;}
  if(a==='plus')return zoom(1.48);
  if(a==='minus')return zoom(1/1.48);
  if(a==='reset')return setMode('global');
  if(a?.startsWith('mode:'))return setMode(a.slice(5));
  if(a==='center')return setMode('near');
  if(a?.startsWith('speed:'))return CityTravel30.speedTo(Number(a.slice(6)));
  if(a?.startsWith('found'))return CityTravel30.settleFound(a.slice(5));
  if(a==='region')return toRegion();
  if(a==='street')return CityTravel30.toStreet();
  if(a?.startsWith('car80:'))return VehicleUI80.action(a.slice(6),true);
  if(a==='park80'){VehicleUI80.close();return CityTravel30.parkCar();}
  if(a?.startsWith('garage80:'))return CityTravel30.enterGarage(a.slice(9));
  if(a==='walk'){
   if(cameraMode!=='near'||!tracking){cameraMode='near';center=CityTravel30.current().slice();magnify=CityAtlas83.zoomDefault;tracking=true;}
   return CityTravel30.start();
  }
  if(a==='stop')return CityTravel30.stop();
  if(a==='avoid'||a==='confirm')return CityTravel30.proceed(a==='avoid');
  if(a?.startsWith('enter:'))return CityTravel30.enter(a.slice(6));
  if(ev.target.closest('#city-svg29'))tapGround(ev);
 });
 root.addEventListener('change',ev=>{if(ev.target.matches('[data-city29=quick]')&&ev.target.value)choose(ev.target.value);});
 root.addEventListener('pointerdown',ev=>{
  const svg=ev.target.closest('#city-svg29');
  if(!active||!svg||cameraMode!=='near'||!ev.isPrimary||ev.button!==0)return;
  const a=box(),matrix=svg.getScreenCTM();if(!matrix?.a)return;
  dragged=false;drag={id:ev.pointerId,start:[ev.clientX,ev.clientY],origin:[a[0]+a[2]/2,a[1]+a[3]/2],ratio:matrix.a};
  svg.setPointerCapture?.(ev.pointerId);
 });
 root.addEventListener('pointermove',ev=>{
  if(!drag||drag.id!==ev.pointerId)return;
  const dx=ev.clientX-drag.start[0],dy=ev.clientY-drag.start[1];
  if(!dragged&&Math.abs(dx)+Math.abs(dy)<5)return;
  dragged=true;tracking=false;center=[drag.origin[0]-dx/drag.ratio,drag.origin[1]-dy/drag.ratio];
  applyFrame();
 });
 function endDrag(ev){if(drag?.id===ev.pointerId){drag=null;if(dragged){gestureAt=performance.now();dragged=false;}}}
 root.addEventListener('pointerup',ev=>{
  if(active&&ev.isPrimary&&!dragged&&ev.target.closest('#city-svg29')){
   mapTapAt=performance.now();endDrag(ev);tapGround(ev);return;
  }
  endDrag(ev);
 });
 root.addEventListener('pointercancel',endDrag);
 root.addEventListener('keydown',ev=>{
  if(!active||!['Enter',' '].includes(ev.key))return;
  const pin=ev.target.closest('[data-city-pin29]');
  if(pin){ev.preventDefault();choose(pin.dataset.cityPin29);}
 });
 window.addEventListener('resize',()=>{if(active)applyFrame(true);});
 document.addEventListener('keydown',ev=>{
  if(active&&ev.key==='Escape'){ev.preventDefault();ev.stopImmediatePropagation();close();}
 },true);
 return {open,close,hide,canOpen,active:()=>active,box,refresh:draw,progress,revealEntrance,atEntrance(id){focus=id;markLabel='';}};
})();
