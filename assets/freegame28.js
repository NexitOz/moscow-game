'use strict';
// Open-region runtime. Named routes remain optional presets.
let freeClock28=null, freePreview28=null, freeHint28='';
const area28=()=>Expedition28.init(S);
const scout28=()=>Progression.value(S,'trail')*9+(Attributes.initiative(S)?18:0)+(Progression.has(S,'scout')?16:0);
const place28=id=>{const f=area28();f.j=null;f.pos=Expedition28.anchor(id)||f.pos;f.id=id;freePreview28=null;freeHint28='';freeClock28=null;};
const close28=(a,b)=>a&&b&&Expedition28.length(a,b)<4;
const terrainTitle28=t=>({road:'улица',street:'улица',rail:'насыпь',rubble:'завал и щебень',courtyard:'внутренние дворы',yard:'грузовой двор',open:'открытый проход',junction:'перекрёсток',alley:'переулок'}[t]||'пешеходный проход');
function observe28(point){
 const f=area28(),changed=Expedition28.vist(f,point);
 const found=Secrets28.reveal(S.secrets28,{x:point[0],y:point[1]},scout28());
 if(found.length){
  for(const s of found)say('Обнаружено: '+s.label+'. '+s.lead);
  q('#worldprogress')?.setAttribute('data-discovery',found.at(-1).id);
  Soundscape.emit('paper',.52);
  queueMicrotask(render);
 }
 if(changed){
  const paths=Expedition28.fog(f);
  q('#fog28-unknown')?.setAttribute('d',paths.unknown);
  q('#fog28-edge')?.setAttribute('d',paths.edge);
 }
 return found.length>0;
}
function knownHere28(id){return Expedition28.atAnchor(area28().pos,id);}
function startFree28(){
 const f=area28(), p=freePreview28;
 if(!S.onMap||S.journey||!p?.route?.points||f.j||!S.hp)return false;
 f.j={route:p.route,target:p.target||null,p:0,met:false,notice:null};
 if(p.target?.known)selected=p.target.known;
 freePreview28=null;freeHint28='';mapZoom26=false;
 resumeFree28();save();render();return true;
}
function resumeFree28(){
 const j=area28().j;
 if(!S.onMap||!j?.route?.points||j.notice){freeClock28=null;return;}
 const duration=Expedition28.duration(j.route);
 j.p=Math.max(0,Math.min(.999,Number(j.p)||0));
 freeClock28={start:performance.now()-j.p*duration,duration,lastSave:performance.now()};
 Soundscape.walkingMap(Overland28.terrain(area28().pos)==='rail'?'verge':'alley');requestPaint();
}
function updateMapTravel28(p,point){
 const d=q('#worlddot'),status=q('#worldprogress'),bar=q('#world-fill'),n=q('#world-travel-num'),drawn=q('#map26-covered');
 if(d)d.setAttribute('transform','translate('+point.join(' ')+')');
 if(drawn)drawn.setAttribute('stroke-dasharray',(p*100)+' 100');
 const value=Math.floor(p*100)+'%';
 if(status)status.textContent='В пути · '+value;
 if(n)n.textContent=value;
 if(bar)bar.style.width=value;
}
function fixedProgress28(point){const f=area28();f.pos=point;observe28(point);}
function stopHere28(){
 if(!S.onMap)return false;
 if(S.journey){
  const j=S.journey,r=World.routes[j.route],pct=trip?Math.min(.999,(performance.now()-trip.start)/trip.duration):j.p||0;
  const site=Cartography26.current(j.route,j.from,pct);
  fixedProgress28([site.x,site.y]);Expedition28.spend(S,area28(),Math.max(0,pct*r.mins),pct*150);
  S.journey=null;trip=null;travelNotch=null;
 }else if(!area28().j)return false;
 const f=area28();
 f.j=null;freeClock28=null;freePreview28=null;
 selected=Expedition28.knownAt(f.pos)||null;
 if(selected)S.mapAt=selected;
 freeHint28='';say('Остановился на маршруте. Теперь можно выбрать любое другое направление.');
 save();return true;
}
function chooseGround28(ev){
 if(!S.onMap||!S.hp)return;
 const svg=q('#worldscene .map26-art'),m=svg?.getScreenCTM();if(!m)return;
 const a=svg.createSVGPoint();a.x=ev.clientX;a.y=ev.clientY;
 const p=a.matrixTransform(m.inverse()),t=[Math.round(p.x*10)/10,Math.round(p.y*10)/10];
 if(Expedition28.usable(t))planAt28(t);
}
function planAt28(to,target=null){
 if(!S.onMap||!S.hp)return;
 if(S.journey||area28().j)stopHere28();
 const f=area28(),snap=Overland28.walkable(to)?to:Overland28.snap(to,14);
 if(!snap||!Expedition28.usable(snap)){
  freePreview28=null;freeHint28='Здесь прохода нет. Поставь метку на улице или в проходимом дворе.';
  selected=null;render();return;
 }
 if(close28(f.pos,snap)){
  freePreview28={point:snap,target,route:null,arrived:true};freeHint28='';
  if(target?.known&&knownHere28(target.known)){S.mapAt=target.known;selected=target.known;freePreview28=null;}
  else selected=null;
  render();return;
 }
 const route=Overland28.route(f.pos,snap);
 freePreview28={point:snap,target,route};
 freeHint28=route?(close28(snap,to)?'':'Метка у ближайшего открытого прохода.'):'Добраться сюда не получается. Попробуй другой проход.';
 selected=null;render();q('#panel').scrollTop=0;
}
function pickSite28(id){
 if(!S.onMap||!S.secrets28?.revealed?.[id])return;
 const point=Expedition28.sitePoint(id);if(!point)return;
 planAt28(point,{site:id});
}
function resumeNotice28(bypass){
 if(!S.onMap)return;
 const j=area28().j;if(!j?.notice)return;
 const event=j.notice;j.notice=null;j.met=true;
 if(bypass){
  S.minute+=2;say('Ты заметил движение первым и обошёл встречу.');
  resumeFree28();save();render();
 }else if(startDetour28(event))queueMicrotask(render);
}
function startDetour28(event){
 const f=area28(),j=f.j;if(!j||S.road25)return false;
 const leg={kind:'surface',route:'free',from:S.mapAt,to:'field',mins:0,fromExplore28:true};
 const snapshot={...j,met:true,p:j.p,notice:null};
 f.j=null;freeClock28=null;
 if(!beginRoad25(leg,{...event,at:snapshot.p},snapshot)){f.j=snapshot;resumeFree28();return false;}
 return true;
}
function tickFree28(){
 if(!freeClock28)return false;
 const f=area28(),j=f.j;
 if(!S.onMap||!j||j.notice){freeClock28=null;return false;}
 const now=performance.now(),p=Math.min(1,(now-freeClock28.start)/freeClock28.duration);
 const point=Overland28.position(j.route,p);
 if(!Expedition28.usable(point)){stopHere28();queueMicrotask(render);return false;}
 const old=f.pos,d=Expedition28.length(old,point);
 f.pos=point;let before=j.p;j.p=p;
 const timePaid=Expedition28.spend(S,f,Math.max(0,p-before)*j.route.cost/20,d);
 if(timePaid){syncLife47('urban');if(q('.route-status b'))q('.route-status b').textContent=clockLabel();}
 const found=observe28(point);updateMapTravel28(p,point);
 if(p<.96&&!j.met&&d>0&&Expedition28.exposure(f,d,Overland28.terrain(point))){
  const roll=Math.random(), type=roll<.22?'trader':roll<.63?'raider':'beast',event={type,arena:'roadyard'};
  j.met=true;
  if(type!=='trader'&&(Attributes.initiative(S)||Progression.has(S,'scout'))){
   j.notice=event;freeClock28=null;say('Ты вовремя замечаешь движение впереди. Можно обойти.');save();queueMicrotask(render);return true;
  }
  if(startDetour28(event)){queueMicrotask(render);return true;}
 }
 if(p>=1){
  f.j=null;freeClock28=null;
  const dest=j.target?.known;
  if(dest&&Expedition28.atAnchor(f.pos,dest)){S.mapAt=dest;selected=dest;freePreview28=null;}
  else {selected=Expedition28.knownAt(f.pos)||null;if(selected)S.mapAt=selected;freePreview28=j.target?.site?{point:f.pos,target:{site:j.target.site},arrived:true,route:null}:null;}
  Soundscape.emit('arrival',.38);say('Ты добрался до выбранного места.');
  save();queueMicrotask(render);return true;
 }
 if(found||now-freeClock28.lastSave>460){freeClock28.lastSave=now;save();}
 requestPaint();return true;
}
function openSite28(id){
 const site=SiteScene28.info(id),f=area28(),pos=Expedition28.sitePoint(id);
 if(!S.onMap||S.journey||f.j||S.road25||!S.hp||!site||!S.secrets28?.revealed?.[id]||!close28(f.pos,pos))return;
 const keep=f.sites[id]||{};
 const from=S.mapAt;
 S.road25={kind:'surface',from,to:'field',route:'free',site28:id,arena:site.zone,type:site.kind==='den'?'raider':'site',snapshot:[S.x,S.y],trade:{},cleared:!!keep.cleared,resolved:false};
 if(keep.corpse)S.road25.corpse=keep.corpse;
 if(keep.pose)S.road25.bodyPose27=keep.pose;
 delete S.caches?.['body-roadraider'];delete S.flags['body-roadraider'];
 if(keep.cache)(S.caches??={})['body-roadraider']=keep.cache;
 if(keep.bodyTaken)S.flags['body-roadraider']=true;
 freePreview28=null;
 enterZone(site.zone,'road');[S.x,S.y]=SiteScene28.spawn;
 say(site.label+'. '+site.lead);
 if(site.kind==='den'&&!S.road25.cleared)beginBattle('road',SiteScene28.foe);
 save();render();
}
function finishDetour28(r,escaped){
 const f=area28();
 S.zone=r.from;[S.x,S.y]=r.snapshot;S.stance='stand';S.onMap=true;S.mapAt=r.from;mapZoom26=false;
 selected=null;
 if(r.site28){
  f.sites[r.site28]={cleared:!!r.cleared,corpse:r.corpse,pose:r.bodyPose27,cache:S.caches?.['body-roadraider'],bodyTaken:!!S.flags['body-roadraider']};
  delete S.caches?.['body-roadraider'];delete S.flags['body-roadraider'];
  freePreview28={point:f.pos,target:{site:r.site28},arrived:true};
  say(escaped?'Ты оторвался и вернулся к месту на карте. Логово осталось на карте.':'Ты снова на карте района.');
 }else{
  f.j={...r.journey,met:true,p:r.progress,notice:null};
  freePreview28=null;resumeFree28();
  say(escaped?'Ты ушёл. Путь продолжается с места встречи.':'Ты снова идёшь к своей метке.');
 }
 save();queueMicrotask(render);return true;
}
function fogMarkup28(){
 const paths=Expedition28.fog(area28());
 return '<g aria-hidden="true" class="fog28"><path id="fog28-unknown" d="'+paths.unknown+'"/><path id="fog28-edge" d="'+paths.edge+'"/></g>';
}
function markers28(preview){
 return Secrets28.visible(S.secrets28).map(s=>{
  const [x,y]=Expedition28.sitePoint(s.id);
  const c=s.kind==='den'?'den':'stash',picked=freePreview28?.target?.site===s.id, taken=!!S.secrets28.claimed?.[s.id];
  return '<g class="free28-site '+c+(picked?' selected':'')+(taken?' done':'')+'" transform="translate('+x+' '+y+')" '+(preview?'aria-hidden="true"':'data-secret28="'+s.id+'" tabindex="0" role="button" aria-label="'+s.label+'"')+'><title>'+s.label+'</title><circle r="20" class="free28-hit"/><path class="free28-sign" d="M0 -12 12 0 0 12 -12 0Z"/><path class="free28-symbol" d="'+(c==='den'?'M-5 5 0-6 5 5ZM0 0v5':'M-5 -3H5V4H-5ZM-5 0H5m-6 0h2')+'"/><text y="25" text-anchor="middle">'+(c==='den'?'Логово':'Схрон')+'</text></g>';
 }).join('');
}
function routeMarkup28(){
 const j=area28().j,p=freePreview28, r=j?.route||p?.route;
 const track=r?Cartography26.path(r.points):null;
 const end=(p?.point||r?.points.at(-1));
 return (track?'<g class="map26-ink free28-ink'+(j?' active':'')+'"><path class="map26-under" d="'+track+'"/><path class="map26-track" d="'+track+'"/>'+(j?'<path id="map26-covered" d="'+track+'" pathLength="100" stroke-dasharray="'+j.p*100+' 100"/>':'')+'</g>':'')+
  (end&&Expedition28.usable(end)?'<g class="free28-way" transform="translate('+end.join(' ')+')"><circle r="8"/><path d="M-12 0h24M0-12v24"/></g>':'');
}
function secretIndex28(){
 const list=Secrets28.visible(S.secrets28);
 if(!list.length)return '<p class="free28-undiscovered">Неизведанное видно только по мере движения.</p>';
 return '<section class="free28-index" aria-label="Найденное"><div class="tag">НАЙДЕНО В РАЙОНЕ</div>'+list.map(s=>B(s.label+(S.secrets28.claimed?.[s.id]?'<small>Осмотрено</small>':''),'pickhidden:'+s.id,'')).join('')+'</section>';
}
function worldTravelPanel28(){
 const f=area28(),j=f.j,here=!j&&Secrets28.visible(S.secrets28).find(s=>close28(f.pos,Expedition28.sitePoint(s.id)));
 const p=freePreview28||(here?{point:f.pos,target:{site:here.id},arrived:true}:null),siteId=p?.target?.site,site=siteId&&SiteScene28.info(siteId);
 const hint='<p class="free28-undiscovered">'+(freeHint28||'Коснись любой проходимой точки. Известные места остаются на карте.')+'</p>';
 const back=B('К Трём вокзалам','select:square')+B('К Грузовому двору','select:yard');
 if(j){
  const pct=Math.floor((j.p||0)*100),target=j.target?.site?SiteScene28.info(j.target.site)?.label:World.nodes[j.target?.known]?.label||'Точка на карте';
  if(j.notice)return '<div class="tag">РАЗВЕДКА</div><h3>Впереди движение</h3><p>Ты заметил угрозу первым. Можно обойти и сохранить маршрут или проверить, кто там.</p>'+A([B('Обойти · +2 мин','avoiddetour','primary'),B('Проверить','confirmdetour')]);
  return '<div class="tag">СВОБОДНЫЙ МАРШРУТ</div><h3>'+target+'</h3><div class="world-progress-track"><i id="world-fill" style="width:'+pct+'%"></i></div><div class="map26-reading"><span>В ПУТИ</span><strong id="world-travel-num">'+pct+'%</strong></div>'+A([B('Остановиться здесь','freestop')])+'<p>Чтобы свернуть, коснись новой точки на карте.</p>';
 }
 if(!p&&!freeHint28&&Expedition28.knownAt(f.pos))return null;
 const lead=site?'<div class="map26-photo free28-photo"><img src="art/'+site.art+'.webp" alt=""></div>':'';
 let actions='';
 if(site&&p?.arrived&&close28(f.pos,Expedition28.sitePoint(site.id)))actions=A([B(site.kind==='den'?'Войти в логово':'Осмотреть место','entersite:'+site.id,'primary')]);
 else if(p?.route)actions=A([B('Идти сюда · '+Expedition28.minutes(p.route)+' мин','freestart','primary')]);
 return lead+'<div class="tag">'+(site?'ПОЛЕВАЯ НАХОДКА':p?'МЕТКА РАЗВЕДКИ':'СВОБОДНЫЙ МАРШРУТ')+'</div><h3>'+ (site?.label||World.nodes[p?.target?.known]?.label||(p?'Точка на карте':'Остановка'))+'</h3>'+
  (site?'<p>'+site.lead+'</p>':p?.point?'<p>Местность: '+terrainTitle28(Overland28.terrain(p.point))+'.</p>':'')+actions+hint+A([back])+secretIndex28();
}
function sitePanel28(){
 const site=SiteScene28.info(S.zone),r=S.road25,key=SiteScene28.cacheKey(site.id);
 const loot=Loot27.points(S).map(o=>B('Осмотреть · '+o.n,'act:'+o.a));
 return '<div class="tag">'+(site.kind==='den'?'В ЗАДВОРКАХ ДЕПО':'ТАЙНИК НА ПОВЕРХНОСТИ')+'</div><h3>'+site.label+'</h3><p>'+site.body+'</p>'+
 A([...(Cache.available(S,key)?[B(site.kind==='den'?'Осмотреть мешок':'Открыть схрон','act:'+key,'primary')]:[]),...loot,B('Вернуться на карту','roadexit')]);
}
