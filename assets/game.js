'use strict';
const q=s=>document.querySelector(s), C=q('#board'), g=C.getContext('2d');
const KEY='zero-line-01-v1';
// Instrumentation is opt-in. The same renderer supplies both versions
// of the QA clip; the clean one merely hides the overlay.
if(new URLSearchParams(location.search).has('gaitProbe'))window.gaitProbe63={last:null,seq:0};
if(new URLSearchParams(location.search).has('rig62')){
 window.moscowRig62={on:true,freezeUpper:true,last:null,seq:0};
 window.addEventListener('keydown',e=>{if(e.code==='F8'){e.preventDefault();window.moscowRig62.on=!window.moscowRig62.on;requestPaint();}});
}

const sceneGates52=Object.fromEntries(Object.entries(World.gates).map(([z,p])=>[z,Navigation52.bind(z,p)]));
const zones={
 ...Hub34.info,
 ...Red40.info,
 ...Sokol41.info,
 ...Object.fromEntries(Entrances30.list.map(p=>[p.surface,{name:p.label+' · поверхность',tag:'МОСКВА 2041 / '+p.landmark.toUpperCase(),blurb:p.lead,actions:[]}])),
 ...East43.info,
 ...Cherk44.info,
 ...Rok45.info,
 ...StartRoute46.info,
 ...District48.info,
 ...KurskWorld50.info, ...TagWorld51.info, ...House74.info,
 ...Object.fromEntries(Secrets28.sites.map(o=>[o.zone,{name:o.label,tag:'ПОВЕРХНОСТЬ / ПОЛЕВАЯ НАХОДКА',blurb:o.lead,actions:[]}])),
 sviblovo:{name:'Свиблово',tag:'КАЛУЖСКО-РИЖСКАЯ / СУХАЯ СОРТИРОВОЧНАЯ',blurb:'Вокруг тюков и ящиков люди развесили жестяные номерки. Медный свет над прилавками прячет белую плитку. Дальняя створка заклинила.',actions:Field27.raw('sviblovo').map(p=>[p.a,p.n])},
 babush:{name:'Бабушкинская',tag:'КАЛУЖСКО-РИЖСКАЯ / ЗАТОПЛЕННАЯ СВАЛКА',blurb:'Холодная вода приняла старые шкафы, мусор и металл. На настиле цепочка свежих следов, под главным сводом ни голоса.',actions:Field27.raw('babush').map(p=>[p.a,p.n])},

 medved:{name:'Медведково',tag:Medved31.tag,blurb:'Между мраморными пилонами уцелел пункт выдачи. Жёлтый доставщик раз за разом привозит коробку, которую никто не может забрать.',actions:Medved31.locs.map(p=>[p.a,p.n])},
 rizh:{name:'Рижская',tag:Rizh32.tag,blurb:'Янтарная керамика ещё держит тепло. Ася делит последние ватты между медпунктом и архивной связью.',actions:Rizh32.locs.map(p=>[p.a,p.n])},
 sukha:{name:'Сухаревская',tag:Sukha33.tag,blurb:'В белом зале устроили перекличку. На одной стороне платформы ждут курьера, на другой ловят архивную запись Рижской.',actions:Sukha33.locs.map(p=>[p.a,p.n])},
 roadyard:{name:'Обочина у путей',tag:'ДОРОЖНАЯ ВСТРЕЧА / ПОВЕРХНОСТЬ',blurb:'Между стеной и заграждениями остаётся проход на дальнюю сторону дороги.',actions:[]},
 railtunnel:{name:'Служебное ответвление',tag:'ДОРОЖНАЯ ВСТРЕЧА / ПЕРЕГОН',blurb:'Зелёный проход выводит обратно к маршруту на следующую станцию.',actions:[]},
 botanic:{name:'Ботанический сад',tag:'КАЛУЖСКО-РИЖСКАЯ / УЗЕЛ ПРОВЕРОК',
  blurb:'Под бронзовыми листьями сохранились строки станционной ведомости. Инга укрылась у южных колонн. В дальнем пролёте что-то натягивает корни поперёк пола.',
  actions:[['gardencontact','Поговорить с Ингой'],['gardenpanel','Подойти к дальнему щиту']]},
 depot:{name:'Ремонтный двор ВДНХ',tag:'ВДНХ / СЛУЖЕБНЫЙ СЕКТОР',blurb:'С севера видны рёбра старой оранжереи, с востока темнеют двери ангара. Водоотвод огибает двор с юга. Сигнал повторяется из щитовой.',actions:[['depotcontact','Поговорить с Тимуром'],['depotrecord','Проверить журнал обхода'],['depotpanel','Осмотреть щитовую']]},

 vdnh:{name:'ВДНХ',tag:'КАЛУЖСКО-РИЖСКАЯ / ПЛАТФОРМА',blurb:'На пилонах поблёскивают бронзовые розетки. Старый динамик зовёт на поезд, которого нет. У выхода из тоннеля кто-то расставил фонари.',actions:[['vdnhcontact','Поговорить с Надей'],['vdnhrecord','Проверить журнал обхода'],['vdnhpanel','Осмотреть пульт']]},

 prospekt:{name:'Проспект Мира',tag:'КОЛЬЦЕВАЯ / УКРЫТИЕ',blurb:'На белых пилонах уцелели керамические медальоны. Под ними устроили лазарет. За занавесками слышно, как люди в темноте называют друг друга по именам.',actions:[['vera','Поговорить с Верой'],['denis','Поговорить с Денисом'],['frieze','Осмотреть медальон']]},
 post:{name:'Диспетчерская',tag:'ПРОСПЕКТ МИРА / СЛУЖЕБНАЯ',blurb:'На железном столе две кружки. Лампы над лазаретом и радио по очереди гаснут на секундном реле. В шкафу остались запчасти.',actions:[['reserve','Проверить технический шкаф'],['switchgear','Осмотреть пульт']]},
 
 yard:{name:'Грузовой двор',tag:'ПУТИ У ТРЁХ ВОКЗАЛОВ',blurb:'За брошенным вагоном сохранилась перевязь с эмблемой санитарного поезда. Что-то стерегёт вагон. Шагом вдоль северной стены можно обойти мутанта.',actions:[['yardcache','Осмотреть ящик'],['waybill','Проверить накладную']]},
 square:{name:'Площадь трёх вокзалов',tag:'ПОВЕРХНОСТЬ / ТРИ ВОКЗАЛА',blurb:'Казанская башня стоит, хотя её часы давно не идут. Между Ленинградским и Ярославским уцелел общий вход в метро. К Казанскому ведёт подуличная лестница.',actions:[['kiosk','Обыскать киоск'],['locker','Проверить караулку']]},
 station:{name:'Комсомольская',tag:'КОЛЬЦЕВАЯ / ПЛАТФОРМА',blurb:'Золотые мозаики проступают сквозь копоть. У решётки сидит дежурная Ира. За запертым переходом слышен чьими-то когтями выбитый ритм.',actions:[['ira','Поговорить с Ирой'],['bench','Обыскать скамью']]},
 service:{name:'Служебный коридор',tag:'КОМСОМОЛЬСКАЯ / УРОВЕНЬ −2',blurb:'Красная лампа над насосом ещё жива. Вода стучит в трубы. Между тобой и вентилем что-то скребётся.',actions:[['pump','Подойти к насосу']]},
 relay:{name:'Релейная',tag:'КОМСОМОЛЬСКАЯ / УРОВЕНЬ −3',blurb:'Пульт обуглился, но одна лампа мигает. На маркировке канала едва читается «Проспект Мира».',actions:[['radio','Включить рацию']]}
};
const items={
 houndfood:{name:'Пакет сухого корма',desc:'Еда для Шороха.'},
 moscowmap:{name:'Вся карта Москвы',desc:'Карта дежурной Иры. На ней остаются только разведанные районы и посещённые станции.',act:'Развернуть карту'},
 water:{name:'Бутылка воды',desc:'Еда и питьё · жажда −5, ОЗ +2',act:'Выпить'},
 bread:{name:'Зачерствевший хлеб',desc:'Еда и питьё · голод −4, ОЗ +4',act:'Съесть'},
 vodka:{name:'Водка',desc:'Расходник · ОЗ +4, жажда +2',act:'Выпить'},
 medkit:{name:'Аптечка обходчика',desc:'Медицина · ОЗ +14',act:'Оказать помощь'},
 rag:{name:'Чистая перевязь',desc:'Медицина · ОЗ +9',act:'Перевязаться'},
 knife:{name:'Складной нож',desc:'Рука · базовый урон 4–7, 3 ОД',act:'В руку',slot:'hand'},
 pistol:{name:'Пистолет «Кордон»',desc:'Дальний бой · 4 ОД · запас расходуется за каждый выстрел',act:'В руку',slot:'hand'},
 rounds:{name:'Патроны «Кордон»',desc:'Расходуются при перезарядке',stock:true},
 ...Arsenal22.items,
 raiderjacket:{name:'Кожаная куртка',desc:'Толстая кожа с усиленными швами. Поглощает 2 урона без бонусов.',act:'Надеть',slot:'body',armor:2},
 vest:{name:'Бронежилет обходчика',desc:'Базовая защита 3. Прикрывает корпус.',act:'Надеть',slot:'body',armor:3},
 rig49:{name:'Разведкомплект «Дозор»',desc:'Защита 4 без модификаторов. Разгрузка и лёгкие накладки.',act:'Надеть',slot:'body',armor:4},
 plate49:{name:'Штурмовой комплект «Заслон»',desc:'Защита 5 без модификаторов. Тяжёлые щитки, подсумки и защитный шлем.',act:'Надеть',slot:'body',armor:5},
 coat:{armor:1,name:'Рабочая куртка',desc:'Корпус · поглощает 1 урон',act:'Надеть',slot:'body'}
};
const defaults=()=>({zone:'square',hp:26,hunger:2,thirst:3,inventory:{},hand:null,body:null,flags:{},caches:{},minute:372,seen:{square:true},onMap:false,run:false,journey:null,x:2,y:4,ap:6,enemy:null,ending:null,xp:0,log:['Ты приходишь в себя у площади трёх вокзалов. Коснись киоска или караулки, чтобы подойти и обыскать.']});
let S;try{S=JSON.parse(localStorage.getItem(KEY))||defaults()}catch{S=defaults()}
function migrate(){Hound74.repair(S);Economy43.migrate(S);Hub34.migrate(S);Red40.migrate(S);Sokol41.migrate(S);East43.migrate(S);Cherk44.migrate(S);Rok45.migrate(S);Film42.migrate(S);Dispatch32.migrate(S);Moscow29.migrate(S);Loot27.arm(S.enemy);Loot27.restoreOld(S);Cache.migrate(S);Arsenal22.migrate(S);Gear49.migrate(S);Vehicles80.migrate(S);if(S.enemy)Loot27.seed(S,S.enemy);Campaign24.fromLegacy(S);if(S.enemy?.id==='watcher')S.enemy=Boss24.migrate(S.enemy);if(Apex33.spec(S.enemy?.id))S.enemy=Apex33.migrate(S.enemy);S.attributes=S.attributes?Attributes.clean(S.attributes):null;S.attrSpent??=0;S.skillEarned??=Progression.bank(S);S.origin??=null;S.perks??=[];S.parts??=0;S.salvaged??={};S.knifeUpgrade??=false;S.minute??=372;S.seen??={square:true,[S.zone]:true};S.onMap??=false;S.run??=false;S.journey??=null;S.mag=Math.max(0,Math.min(3,Number(S.mag)||0));S.stance=S.stance==='crouch'?'crouch':'stand';S.zoom=S.zoom===true?1:S.zoom===2?2:S.zoom===1?1:0;}
const handItem=k=>items[k]?.slot==='hand';
function readyState(){
 if(!('reserveHand' in S))S.reserveHand=['knife',...Object.keys(Arsenal22.guns)].find(k=>S.inventory[k]>0&&S.hand!==k)||null;
 if(!handItem(S.reserveHand)||!S.inventory[S.reserveHand]||S.reserveHand===S.hand)S.reserveHand=null;
 if(!S.inventory[S.body])S.body=null;if(!S.inventory[S.hand])S.hand=null;
}
migrate();readyState();
for(const k of Object.keys(Progression.skills))S[k]??=0;
if(S.enemy){S.enemy.max??=14;S.enemy.conditions??={};S.enemy.round??=1;}
let tab='story', inTalk=false, filter='',lineFilter='',packPick=null,packFilter='all',lootPick=null,compareKey=null;
let waypoint=null,queuedFoe=null,radio24=null,supportFx31=null;
let houndMotion74=null,houndFace74=1,houndActor74=null;
let houseFlight76=null,houseFeed76=null,houseRipples76=[],houseDrip76=-1;
const flightCurrent76=()=>houseFlight76?.actor===S&&houseFlight76.zone===S.zone&&!S.onMap&&!S.enemy&&S.hp;
function stairTick76(now){
 if(!houseFlight76)return false;
 if(!flightCurrent76()){houseFlight76=null;return false;}
 const f=houseFlight76,elapsed=now-f.at,calm=Visuals.reduced.matches;
 if(f.phase==='leave'&&(calm||elapsed>=HouseMotion76.stairMs.leave)){
  const from=S.zone;
  houseFlight76=calm?null:{...f,zone:f.to,phase:'enter',at:now};
  S.minute++;enterZone(f.to,from);queueMicrotask(render);return true;
 }
 if(f.phase==='enter'&&(calm||elapsed>=HouseMotion76.stairMs.enter))houseFlight76=null;
 return false;
}
function feedNow76(now){
 const f=houseFeed76;
 if(!f||f.actor!==S||f.zone!==S.zone||S.onMap||S.enemy||!S.hp||Visuals.reduced.matches||
    now-f.at>HouseMotion76.feedMs||motion){houseFeed76=null;return null;}
 return {...f,pose:HouseMotion76.feed(now-f.at)};
}
function wetStep76(tile,now){
 if(S.zone!==HouseMotion76.waterFloor||Visuals.reduced.matches)return;
 const [x,y]=iso(...tile),pool=HouseMotion76.wetAt(x,y);
 if(pool<0)return;
 houseRipples76.push({x,y,pool,at:now});if(houseRipples76.length>7)houseRipples76.shift();
}

let motion=null, target=null, intent=null, turnAnim=null, enemyAnim=null, aim=false, selected=null, trip=null, travelNotch=null,facing=1;
let heroFace57=null,faceOwner57=null,faceZone57='',heroMass61=null;
const enemyFace57=new WeakMap(),enemyMass61=new WeakMap();
const liveAxis58=(pose,side)=>Facing57.axis(pose?.wanted??pose?.a??(side<0?Math.PI-Facing57.ref:Facing57.ref));
function face57(previous,axis,now,side,run,calm){
 const old=previous||{a:side<0?Math.PI-Facing57.ref:Facing57.ref,side,now:now-16.7};
 const wanted=axis&&Math.hypot(...axis)>.01?Facing57.angle(axis):old.wanted??old.a;
 return {...Facing57.turn(old,wanted,now,run,calm),wanted};
}

let camera={z:1,x:0,y:0},panFocus=null,drag=null,drawerOpen=false,hudLog=false,lastTap=null;
const view={w:1040,h:620,d:1};
let cameraTime=0,cameraZone='',cameraMoving=false;
let survey=false,hoverWorld=null,footfalls=[],pendingMotion=null,pendingStash=null,useScene=null,heroLineUntil=0;
let gearChoice49=null;
let selectedPerk='critical',statDetail='strength',legacyDraft=null,talkNode='intro',talkReply='',talkVoice='',npcReply='',levBark=0,levBarked=false;
const el=(tag,cls)=>Object.assign(document.createElement(tag),{className:cls});
const actors={}, plates={}, propArt={}; 
for(const k of ['square','station','service','relay','yard','prospekt','post','vdnh','depot','botanic','roadyard','railtunnel','sviblovo','babush','medved','rizh','sukha',...Hub34.ids,...Red40.ids,...SiteScene28.ids,...East43.ids,...Cherk44.ids,...Rok45.ids,...StartRoute46.ids,...District48.ids,...KurskWorld50.ids,...TagWorld51.ids,...new Set([...Surface30.ids,...Sokol41.ids])]){const i=plates[k]=new Image();i.onload=()=>draw();const staged=['square','station','service'].includes(k)?k+'detail':k;i.onerror=()=>{i.onerror=null;if(staged!==k)i.src='art/'+k+'.webp';};i.src='art/'+staged+'.webp';}
for(const k of ['hero','walk','attack','hit','rat','ratattack','ira','vera','denis','cat','wanderer','wandererwalk','wandererstep','wandererstrike','coated','coatedwalk','coatedstep','coatedstrike','bodylean','bodymiddle','bodyheavy','bodycoat']){const i=actors[k]=new Image();i.onload=()=>draw();i.src='art/'+k+'.png'}
for(const k of ['wandererreach','wanderertalk','wandererflinch','coatedreach','coatedtalk','coatedflinch','ratready','ratlunge','ratfallen','supplyclosed','supplyhalf','supplyopen','levidle','levtalk','levfire','levhit','wandererfire','coatedfire','wanderercrouch','coatedcrouch','nadya','timur','mutantblind','mutantshell','inga','gardenwatcher','zoya','roadraider','marta','stationmerc','rover31','sentinel31','burrow31','medguide31','medrival31','asya32','apexelite33','apexalpha33','sukhacast33','redtower','redrenat','redsima','sokdog','eastcopper43']){const i=actors[k]=new Image();i.onload=()=>draw();i.src='art/'+k+'.webp';}
const carArt80=Object.fromEntries(Object.keys(Vehicles80.areas).map(z=>{const img=new Image();img.onload=()=>draw();img.src='art/'+z+'-parked.webp';return [z,img];}));
function carQueue80(renderers){
 const id=Vehicles80.visible(S,S.zone);if(!id)return;
 const [x,y]=iso(...Vehicles80.defs[id].body),i=carArt80[S.zone];
 if(!i?.complete||!i.naturalWidth)return;
 renderers.push({y:y+23,draw:()=>{
  function shadow(sx,sy,rx,ry,opacity){
   g.save();g.translate(sx,sy);g.rotate(.26);g.scale(rx,ry);
   const tone=g.createRadialGradient(0,0,.14,0,0,1);
   tone.addColorStop(0,'rgba(13,14,12,'+opacity+')');tone.addColorStop(1,'rgba(13,14,12,0)');
   g.fillStyle=tone;g.fillRect(-1,-1,2,2);g.restore();
  }
  shadow(x,y+1,85,32,.51);
  const base=Vehicles80.defs[id].body;
  for(const u of [-.762,.744])for(const v of (id==='bugay'?[-.521,.521]:[-.433,.433])){
   const [sx,sy]=iso(base[0]+u,base[1]+v);shadow(sx,sy,18,8,.64);
  }
  // Reduce the high-resolution raster once at the final canvas scale.
  g.save();g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
  g.drawImage(i,x-116,y-146,232,192);g.restore();
 }});
}
const houndPortrait74=new Image();houndPortrait74.onload=()=>draw();houndPortrait74.src='art/hound74.webp';actors.hound74=houndPortrait74;
const propKeys=['suitcase','puddle','sign','crates','valve','radiobox','dispatch','medkit'];
for(const k of propKeys){const i=propArt[k]=new Image();i.onload=()=>draw();i.src='art/prop'+k+'.webp';}
function detailItems(){return (Dressing[S.zone]||[]).filter(d=>d.id);}
function visualPoints(){
 return [...Story74.points(S),...d48points(),...ksPoints50(),...tgPoints51(),...Depots49.points(S),...rationPoints47(),...StartLocal46.points(S),...Rok45.points(S),...Cherk44.points(S),...East43.points(S),...Sokol41.points(S),...Red40.points(S),...Hub34.points(S),...POI[S.zone].filter(p=>p.a!=='roadtrade'||roadTrader()),...sceneGates52[S.zone],...Loot27.points(S),...cashBodyPoints43(),...Dispatch32.points(S),...detailItems().map(d=>({a:'detail:'+d.id,n:d.label,x:d.tx,y:d.ty,sx:d.x,sy:d.y-(d.mount||0)-d.h*.48,d,kind:'detail'}))];
}
const POI={
 ...Object.fromEntries([...Hub34.ids,...Red40.ids,...Sokol41.ids,...East43.ids,...Cherk44.ids,...Rok45.ids,...StartRoute46.ids,...District48.ids,...KurskWorld50.ids,...TagWorld51.ids,...House74.ids].map(z=>[z,[]])),
 ...Object.fromEntries(Surface30.ids.map(p=>[p,[]])),
 ...Object.fromEntries(SiteScene28.ids.map(id=>[id,SiteScene28.poi(id)])),
 sviblovo:Field27.raw('sviblovo'),babush:Field27.raw('babush'),medved:Medved31.locs,rizh:Rizh32.locs,sukha:Sukha33.locs,
 roadyard:[RoadScene25.trader],railtunnel:[RoadScene25.trader],
 botanic:Garden24.locs,
 depot:Depot22.locs,
 vdnh:[{a:'vdnhcontact',n:'Надя',x:5,y:2},{a:'vdnhrecord',n:'Журнал обхода',x:3,y:4,sx:467,sy:404},{a:'vdnhpanel',n:'Пульт связи',x:6,y:3,sx:691,sy:442}],

 square:[{a:'kiosk',n:'Киоск',x:0,y:6,sx:151,sy:483},{a:'locker',n:'Караулка',x:6,y:0,sx:898,sy:302},{a:'cat',n:'Дворовый кот',x:4,y:5},{a:'plaque',n:'Старая афиша',x:4,y:0,sx:668,sy:191}],
 station:[{a:'ira',n:'Ира',x:5,y:1},{a:'bench',n:'Скамья',x:0,y:6,sx:169,sy:472},{a:'mosaic',n:'Мозаика',x:2,y:0,sx:654,sy:102}],
 service:[{a:'pump',n:'Насос',x:6,y:1,sx:725,sy:227},{a:'ratwater',n:'Находка у насоса',x:6,y:3}],
 relay:[{a:'radio',n:'Рация',x:3,y:1,sx:424,sy:233},{a:'relaykit',n:'Шкаф путевого обходчика',x:4,y:3}],
 prospekt:[{a:'vera',n:'Вера',x:2,y:3},{a:'denis',n:'Денис',x:5,y:2},{a:'frieze',n:'Керамический медальон',x:3,y:0,sx:672,sy:207}],
 post:[{a:'reserve',n:'Шкаф',x:0,y:6,sx:133,sy:403},{a:'switchgear',n:'Пульт',x:6,y:1,sx:866,sy:298}],
 yard:[{a:'yardcache',n:'Ящик санпоезда',x:6,y:1},{a:'waybill',n:'Накладная',x:1,y:4},{a:'lev',n:'Лев • дозорный',x:6,y:2},{a:'levcache',n:'Склад под навесом',x:6,y:4}]
};
const blocked={
 ...Object.fromEntries([...Hub34.ids,...Red40.ids,...Sokol41.ids,...East43.ids,...Cherk44.ids,...Rok45.ids,...StartRoute46.ids,...District48.ids,...KurskWorld50.ids,...TagWorld51.ids,...House74.ids].map(z=>[z,[]])),
 ...Object.fromEntries(Surface30.ids.map(p=>[p,[]])),
 ...Object.fromEntries(SiteScene28.ids.map(id=>[id,[]])),sviblovo:[],babush:[],medved:[],rizh:[],sukha:[],roadyard:[],railtunnel:[],botanic:[],depot:Depot22.blocked,vdnh:[[0,0],[1,0],[2,0],[7,0],[7,6]],prospekt:[[0,0],[1,0],[2,0],[0,6],[7,6]],post:[[0,0],[1,0],[2,0],[7,0],[7,6]],square:[[0,0],[1,0],[7,6]],station:[[0,0],[1,0],[7,6]],service:[[0,0],[1,0],[7,6]],relay:[[0,0],[1,0],[7,6]],yard:[[0,0],[1,0],[2,0],[3,0],[7,0],[7,1],[7,5],[7,6],[1,6]]};
const meetLev=()=>S.zone==='yard'&&!!S.ending&&!!S.flags.yardrat;
const yardTerrain=Object.freeze([{x:4,y:3,kind:'solid'},{x:5,y:2,kind:'cover'},{x:4,y:5,kind:'cover'},{x:2,y:4,kind:'cover'}]);
const terrain=()=>House74.active(S.zone)?House74.obstacles[S.zone]:TagWorld51.active(S.zone)?TagWorld51.obstacles[S.zone]:KurskWorld50.active(S.zone)?KurskWorld50.obstacles[S.zone]:Rok45.active(S.zone)?Rok45.obstacles[S.zone]:Cherk44.active(S.zone)?Cherk44.obstacles[S.zone]:East43.active(S.zone)?East43.obstacles[S.zone]:Sokol41.active(S.zone)?Sokol41.obstacles[S.zone]:Red40.active(S.zone)?Red40.obstacles[S.zone]:S.zone==='sukha'?Sukha33.obstacles:S.zone==='rizh'?Rizh32.obstacles:S.zone==='medved'?Medved31.obstacles:Field27.active(S.zone)?Field27.obstacles[S.zone]:roadOn()?RoadScene25.terrain(S.zone):S.zone==='botanic'?Garden24.obstacles:S.zone==='depot'?Depot22.obstacles:meetLev()?yardTerrain:[];
const layout=()=>Depot22.layout(S.zone);
const rulesFloor52=(x,y)=>(House74.active(S.zone)?House74.floor(S.zone,x,y):TagWorld51.active(S.zone)?TagWorld51.floor(S.zone,x,y):KurskWorld50.active(S.zone)?KurskWorld50.floor(S.zone,x,y):District48.active(S.zone)?District48.floor(S.zone,x,y):StartRoute46.active(S.zone)?StartRoute46.floor(S.zone,x,y):Rok45.active(S.zone)?Rok45.floor(S.zone,x,y)&&!Rok45.blocked(S,x,y):Cherk44.active(S.zone)?Cherk44.floor(S.zone,x,y)&&!Cherk44.blocked(S,x,y):East43.active(S.zone)?East43.floor(S.zone,x,y)&&!East43.blocked(S,x,y):Sokol41.active(S.zone)?Sokol41.floor(S.zone,x,y)&&!Sokol41.blocked(S,x,y)&&!Sokol41.blockedFoe(S,x,y):Red40.active(S.zone)?Red40.floor(S.zone,x,y)&&!Red40.blocked(S,x,y):Hub34.active(S.zone)?Hub34.floor(x,y)&&!Hub34.blocked(S,x,y):S.zone==='sukha'?Sukha33.floor(x,y):S.zone==='rizh'?Rizh32.floor(x,y):S.zone==='medved'?Medved31.floor(x,y):Surface30.active(S.zone)?Surface30.floor(S.zone,x,y):Field27.active(S.zone)?Field27.floor(S.zone,x,y):RoadScene25.arena(S.zone)?RoadScene25.floor(S.zone,x,y):S.zone==='botanic'?Garden24.floor(x,y):((x>=0&&x<layout().cols&&y>=0&&y<layout().rows)||Walk23.allowed(S.zone,x,y)))&&!blocked[S.zone].some(p=>p[0]===x&&p[1]===y)
 &&!terrain().some(t=>t.x===x&&t.y===y)
 &&!(Vehicles80.areas[S.zone]&&Vehicles80.visible(S,S.zone)&&y===21&&x>=17&&x<=19)
 &&(!House74.active(S.zone)||S.enemy||!Story74.points(S).some(p=>['house74-dog','house74-foe'].includes(p.a)&&point(x,y,p)))
 &&!(S.zone==='sukha'&&point(x,y,Sukha33.points.contact))
 &&!(S.zone==='redrelay'&&!S.enemy&&!Red40.m(S).defeated&&point(x,y,Red40.tower))
 &&!(S.zone==='rizh'&&point(x,y,Rizh32.points.contact))
 &&!(S.zone==='medved'&&(point(x,y,S.enemy?.support31)||!S.enemy&&point(x,y,Medved31.points.contact)))
 &&!(meetLev()&&!S.enemy&&S.yardDeal!=='won'&&x===6&&y===2)
 &&!(S.zone==='babush'&&!S.flags.babushMercDefeated&&x===Field27.marks.babush.contact[0]&&y===Field27.marks.babush.contact[1])
 &&!(S.zone==='depot'&&x===4&&y===9)&&!(S.zone==='botanic'&&x===4&&y===8)&&!(roadTrader()&&point(x,y,RoadScene25.trader));
const inAuthoredPortal52=(x,y)=>(sceneGates52[S.zone]||[]).some(p=>p.portal52&&(point(x,y,p)||Gates23.contains(p.cells,x,y)));
// Two isolated leftovers between props are scenery, not standable pockets.
const noIslands52={'kursk50-yard':[[11,10]],medved:[[5,2]]};
const floor52=(x,y)=>!Gates23.contains(noIslands52[S.zone]||[],x,y)&&Navigation52.cell(S.zone,layout(),x,y)&&(rulesFloor52(x,y)||inAuthoredPortal52(x,y));
const locked52=p=>isGate(p)&&p.a.startsWith('go:')&&!gateOpen(p.a.slice(3));
const closedAt52=(x,y)=>(sceneGates52[S.zone]||[]).find(p=>isGate(p)&&p.a.startsWith('go:')&&(p.portal52?(point(x,y,p)||Gates23.contains(p.cells,x,y)):point(x,y,p))&&locked52(p));
const isTile=(x,y)=>floor52(x,y)&&!closedAt52(x,y);
const step52=(x,y,u,v)=>isTile(u,v)&&Navigation52.edge(S.zone,layout(),x,y,u,v);
const dirs=[[1,0],[-1,0],[0,1],[0,-1]], freeDirs=[...dirs,[1,1],[1,-1],[-1,1],[-1,-1]];
const point=(x,y,p)=>p&&x===p.x&&y===p.y;
const roadOn=()=>RoadScene25.arena(S.zone)&&S.road25?.arena===S.zone&&!S.road25.resolved;
const roadTrader=()=>roadOn()&&S.road25.type==='trader';
const roadEnemy=e=>['roadraider','roadbeast'].includes(e?.id)||!!Apex33.spec(e?.id);
const humanEnemy=e=>!!Loot27.specFor(e);
const roadTitle=r=>r?.fromCity30?'Пешком по Москве':r?.site28?SiteScene28.info(r.site28).label:r?.fromExplore28?'Свободный маршрут':r?.kind==='surface'?(World.nodes[r.to]?.label||'Дальше по дороге'):(zones[r?.to]?.name||'Следующая станция');
const roadBack33=()=>roadOn()&&S.road25.fromCity30&&!!Apex33.spec(S.enemy?.id);
const roadGate=(back=false)=>roadOn()?sceneGates52[S.zone].find(p=>p.a===(back?'roadback33':'roadexit')&&(!back||roadBack33())):null;
const roadGateAt=(x,y)=>{const q=[roadGate(),roadGate(true)];return q.find(p=>p&&inGate(p,x,y))||null;};

const isGate=p=>p?.kind==='local'||p?.kind==='world';
const gateCells=p=>Gates23.cells(S.zone,p,floor52);
const inGate=(p,x,y)=>Gates23.contains(gateCells(p),x,y);
const gateAt=(x,y)=>(sceneGates52[S.zone]||[]).find(p=>eligible(p)&&inGate(p,x,y));
function groundArrival52(){
 if(S.onMap)return;
 const valid=(x,y)=>isTile(x,y)&&!(S.enemy&&point(x,y,S.enemy));
 if(valid(S.x,S.y)&&!gateAt(S.x,S.y))return;
 const legal=(x,y)=>valid(x,y)&&!gateAt(x,y);
 const xy=Navigation52.nearest(S.x,S.y,bounds(),legal)||Navigation52.nearest(S.x,S.y,bounds(),valid);
 if(xy)[S.x,S.y]=xy;
}
const bounds=()=>House74.active(S.zone)?House74.bounds():TagWorld51.active(S.zone)?TagWorld51.bounds():KurskWorld50.active(S.zone)?KurskWorld50.bounds():District48.active(S.zone)?District48.bounds():StartRoute46.active(S.zone)?StartRoute46.bounds():Rok45.active(S.zone)?Rok45.bounds():Cherk44.active(S.zone)?Cherk44.bounds():East43.active(S.zone)?East43.bounds():Sokol41.active(S.zone)?Sokol41.bounds():Red40.active(S.zone)?Red40.bounds():Hub34.active(S.zone)?Hub34.bounds():['medved','rizh','sukha'].includes(S.zone)?{minX:-9,maxX:23,minY:-8,maxY:23}:Surface30.active(S.zone)?Surface30.bounds():Field27.active(S.zone)?Field27.bounds(S.zone):RoadScene25.arena(S.zone)?RoadScene25.bounds():Walk23.bounds(S.zone);
const viewBoxes={};
function fullView(){
 if(viewBoxes[S.zone])return viewBoxes[S.zone];
 const a=bounds(),l=layout(),xs=[],ys=[];
 for(let y=a.minY;y<=a.maxY;y++)for(let x=a.minX;x<=a.maxX;x++){
  if(House74.active(S.zone)?!House74.floor(S.zone,x,y):TagWorld51.active(S.zone)?!TagWorld51.floor(S.zone,x,y):KurskWorld50.active(S.zone)?!KurskWorld50.floor(S.zone,x,y):District48.active(S.zone)?!District48.floor(S.zone,x,y):StartRoute46.active(S.zone)?!StartRoute46.floor(S.zone,x,y):Rok45.active(S.zone)?!Rok45.floor(S.zone,x,y):Cherk44.active(S.zone)?!Cherk44.floor(S.zone,x,y):East43.active(S.zone)?!East43.floor(S.zone,x,y):Sokol41.active(S.zone)?!Sokol41.floor(S.zone,x,y):Red40.active(S.zone)?!Red40.floor(S.zone,x,y):Hub34.active(S.zone)?!Hub34.floor(x,y):S.zone==='sukha'?!Sukha33.floor(x,y):S.zone==='rizh'?!Rizh32.floor(x,y):S.zone==='medved'?!Medved31.floor(x,y):Surface30.active(S.zone)?!Surface30.floor(S.zone,x,y):Field27.active(S.zone)?!Field27.floor(S.zone,x,y):RoadScene25.arena(S.zone)?!RoadScene25.floor(S.zone,x,y):(!(x>=0&&y>=0&&x<l.cols&&y<l.rows)&&!Walk23.allowed(S.zone,x,y)))continue;
   if(!Navigation52.cell(S.zone,l,x,y))continue;
  const [u,v]=iso(x,y);xs.push(u);ys.push(v);
 }
 const x=Math.max(0,Math.min(...xs)-55),y=Math.max(0,Math.min(...ys)-27);
 return viewBoxes[S.zone]=[x,y,Math.min(l.w,Math.max(...xs)+55)-x,Math.min(l.h,Math.max(...ys)+27)-y];
}

const depotThreats=[{...Fauna22.entries.blind,x:8,y:4,flag:'depotBlind'},{...Fauna22.entries.shell,x:17,y:7,flag:'depotShell'}];
function idleThreats(includeInFight=false){
 if(roadOn())return []; // Hostile detours have already opened a tactical turn.
 if(S.enemy&&!includeInFight)return [];
 const list=S.zone==='botanic'?[{...Boss24.definition,x:10,y:5,flag:'watcher'}]:S.zone==='depot'?depotThreats:(World.threats[S.zone]?[World.threats[S.zone]]:[]);
 return list.filter(t=>!S.flags[t.flag]&&S.enemy?.id!==t.id);
}
const bodyArmor=()=>Gear49.armor(S);
const idleThreat=()=>idleThreats().sort((a,b)=>dist(S,a)-dist(S,b))[0]||null;
const gun=(k=S.hand)=>Arsenal22.get(k),mag=(k=S.hand)=>Arsenal22.count(S,k),stock=(k=S.hand)=>Arsenal22.reserve(S,k),reachGun=(k=S.hand)=>gun(k)?.range||Tactics.range;
function posDiscover(x,y,walking=false){
 if(House74.active(S.zone))House74.enter(S,S.zone);
 moveHound74();
 ksWalk50(x,y);tgWalk51(x,y);
 tickD48(x,y);
 if(StartEvents46.active(S.zone)&&!S.enemy&&!S.onMap&&S.hp){
  StartLocal46.arrival(S,isTile);
  const event=StartEvents46.tick(S,x,y);
  if(event){say(event.log);showDistrictNotice(event.log);save();}
 }
 for(const name of Depot22.discover(S,x,y))say('Обнаружено: '+name+'.');
 const east=East43.tick(S,x,y,walking)||Cherk44.tick(S,x,y,walking)||Rok45.tick(S,x,y,walking);if(east?.log){say(east.log);showDistrictNotice(east.log);save();}if(Cherk44.active(S.zone)&&walking)cherkClock44();if(Rok45.active(S.zone)&&walking)rokClock45();
 if(Sokol41.active(S.zone)&&!S.onMap&&!S.enemy&&S.hp){
  const v=Sokol41.m(S);
  if(walking){v.walk=(v.walk||0)+1;if(v.walk>=5){S.minute++;v.walk=0;}}
  const r=Sokol41.tick(S,x,y);
  if(r){say(r.log);if(r.noticed){Soundscape.emit('alert',.54);const b=q('#sok-alert41');if(b){b.hidden=false;b.textContent=r.log;sokBannerUntil41=performance.now()+4300;const due=sokBannerUntil41;setTimeout(()=>{if(sokBannerUntil41===due)b.hidden=true;},4350);}}save();}
 }
}
let sokBannerUntil41=0;
function showDistrictNotice(line){Soundscape.emit('alert',.54);const b=q('#sok-alert41');if(b){b.hidden=false;b.textContent=line;sokBannerUntil41=performance.now()+4300;const due=sokBannerUntil41;setTimeout(()=>{if(sokBannerUntil41===due)b.hidden=true;},4350);}}

function route(a,b,avoid=null,free=false){
 let queue=[[a.x,a.y,[]]], seen=new Set([a.x+','+a.y]);
 const exclusions=[...(Array.isArray(avoid)?avoid:avoid?[avoid]:[]),...(S.zone==='depot'?idleThreats(true):[])];
 // Avoid other exits on the way to a normal target; a tap in the colored strip explicitly allows it.
 const goal=free&&!S.enemy?gateAt(b.x,b.y):null;
 if(free&&!S.enemy)for(const p of sceneGates52[S.zone])if(p!==goal&&eligible(p))
  for(const [x,y] of gateCells(p))exclusions.push({x,y});
 const excluded=(x,y)=>exclusions.some(p=>point(x,y,p));
 for(let i=0;i<queue.length;i++){let [x,y,steps]=queue[i];if(x===b.x&&y===b.y)return steps;
  for(let [dx,dy] of free?freeDirs:dirs){let xx=x+dx,yy=y+dy,k=xx+','+yy;
    if(seen.has(k)||excluded(xx,yy)||!step52(x,y,xx,yy))continue;
    if(dx&&dy&&(!step52(x,y,xx,y)||!step52(x,y,x,yy)||excluded(xx,y)||excluded(x,yy)))continue;
   seen.add(k);queue.push([xx,yy,[...steps,[xx,yy]]]);
  }
 }
 return null;
}
let pendingRoute52=null,restFeet62=null;
const stillFeet62=()=>restFeet62?.actor===S&&restFeet62?.zone===S.zone&&restFeet62.x===S.x&&restFeet62.y===S.y?restFeet62.pose:null;
function pinFeet62(pose){restFeet62={actor:S,zone:S.zone,x:S.x,y:S.y,pose};}
const pace53=()=>Survival47.status(S).weak?'tired':'walk';
const running53=()=>motion?.mode==='run'&&Survival47.status(S).canRun;
function hurry53(){
 if(!motion||!Survival47.status(S).canRun)return false;
 motion.mode='run';requestPaint();return true;
}
function stopMove(){motion=null;target=null;intent=null;pendingRoute52=null;}
function moveFree(x,y,action=null,mode=null,carry=null){
 if(S.onMap||S.enemy||!S.hp||useScene||flightCurrent76())return;
 if(pendingStash){pendingStash=null;Visuals.clear();}
 // Apply retaps from the next planted foot; never draw a chord through a corner.
 if(motion){
  // The first tap of a double-tap on the same distant goal must not
  // queue a route restart. The second can accelerate the existing run.
  if(target?.x===x&&target?.y===y&&(!action||action===intent)){pendingRoute52=null;return;}
  pendingRoute52=[x,y,action];return;
 }
 const path=route(S,{x,y},idleThreat(),true);if(!path)return;
 Soundscape.finishTransit(true);
 if(!action||inTalk&&action!==inTalk){compareKey=null;inTalk=false;drawerOpen=false;npcReply='';NpcVoice.sync('');}
 panFocus=null;
 if(!action)action=gateAt(x,y)?.a??null;
 const prev=[S.x,S.y];intent=action;target={x,y};
 if(!path.length){target=null;intent=null;if(action)tapAction(action);render();return;}
 houseFeed76=null;
 const seedPose=carry??stillFeet62();
 const side=seedPose?seedPose.feet.findIndex(f=>!f.planted):-1;
 const first=side<0?(seedPose?.support<.5?1:0):side;
 const phase=Number.isFinite(seedPose?.phase)?Math.max(first,Math.ceil((seedPose.phase-first)/2)*2+first):first;
 const seed=seedPose?{feet:seedPose.feet,active:carry?seedPose.active:0,run:carry?seedPose.run:0,
   distance:seedPose.distance??0,first,phase}:null;
 restFeet62=null;
 motion=Locomotion53.start(prev,path,iso,performance.now(),mode==='run'&&Survival47.status(S).canRun?'run':pace53(),liveAxis58(heroFace57,facing),seed);
 pendingMotion=null;requestPaint();
}
function moveToPOI(o){
 if(useScene)return;
 if(isGate(o)){
  // Atlas shortcuts and older modules may still pass the original World entry.
  // Route them to the same calibrated threshold as the canvas and the lights.
  o=(sceneGates52[S.zone]||[]).find(p=>p.a===o.a)||o;
  const cells=gateCells(o);
  if(locked52(o)){
   const away=cells.flatMap(([x,y])=>dirs.map(([dx,dy])=>({x:x+dx,y:y+dy}))).filter(p=>isTile(p.x,p.y)&&!gateAt(p.x,p.y));
   const paths=away.map(p=>({...p,path:route(S,p,idleThreat(),true)})).filter(p=>p.path).sort((a,b)=>a.path.length-b.path.length);
   if(paths.length)moveFree(paths[0].x,paths[0].y,'closed52:'+o.a);
   else tapAction('closed52:'+o.a);
   return;
  }
  const paths=cells.map(([x,y])=>({x,y,path:route(S,{x,y},idleThreat(),true)})).filter(p=>p.path).sort((a,b)=>a.path.length-b.path.length);
  if(paths.length)moveFree(paths[0].x,paths[0].y,o.a);
  return;
 }
 if(o.corpse&&point(S.x,S.y,o)){tapAction(o.a);render();return;}
 if(o.a.startsWith('house74-')||o.a==='hound74-waiting'||o.a.startsWith('tg51-')||o.a.startsWith('ks50-')||o.a.startsWith('depot49-')||d48owns(o.a)||rationAt47(o.a)||StartLocal46.owns(o.a)||Rok45.at(S,o.a)?.sprite||Cherk44.at(S,o.a)?.sprite||East43.at(S,o.a)?.sprite||Sokol41.at(S,o.a)?.sprite||Sokol41.at(S,o.a)?.event41||Red40.at(S,o.a)?.sprite||o.a.startsWith('hub34-')||o.corpse||['ira','vera','denis','lev','vdnhcontact','depotcontact','gardencontact','roadtrade','svibcontact','babushcontact','medvedcontact','rizhcontact','sukhacontact'].includes(o.a)||o.a.startsWith('body-')||!isTile(o.x,o.y)||gateAt(o.x,o.y)){
  const paths=dirs.map(([dx,dy])=>({x:o.x+dx,y:o.y+dy})).filter(p=>isTile(p.x,p.y)&&!gateAt(p.x,p.y)).map(p=>({...p,path:route(S,p,idleThreat(),true)})).filter(p=>p.path).sort((a,b)=>a.path.length-b.path.length);
  if(paths.length)moveFree(paths[0].x,paths[0].y,o.a);
 }else moveFree(o.x,o.y,o.a);
}
function moveToAction(a){
 if(inTalk===a&&['ira','vera','denis','cat','switchgear'].includes(a)){inTalk=false;return;}
 const o=visualPoints().find(p=>p.a===a);
 if(o&&(eligible(o)||locked52(o)))moveToPOI(o);
 else if(!o&&!a.startsWith('go:')&&!['map','pump','yardcache','waybill','lev','levcache','relaykit'].includes(a))sceneAction(a);
}
function houndContext74(){
 return {walkable:(x,y)=>isTile(x,y)&&!gateAt(x,y)&&!Story74.points(S).some(p=>p.a==='house74-dog'&&point(x,y,p)),
  step:(x,y,u,v)=>step52(x,y,u,v)};
}
function setHoundMotion74(from,to,attack=false,steps=[]){
 if(!to)return;
 const same=from?.zone===S.zone||from&&from.zone===undefined;
 const xy=same?[from.x,from.y]:[to.x,to.y],end=[to.x,to.y];
 const [u]=iso(...xy),[v]=iso(...end);
 if(Math.abs(v-u)>1)houndFace74=v>u?1:-1;
 if(same&&(attack||xy[0]!==end[0]||xy[1]!==end[1]))
  houndMotion74={tiles:[xy,...(steps.length?steps:[end])],zone:S.zone,actor:S,at:performance.now(),ms:110*Math.max(1,steps.length),attack};
}
function moveHound74(){
 if(houndActor74!==S){houndActor74=S;houndMotion74=null;houndFace74=facing;}
 if(!Hound74.active(S))return;
 let steps=[];
 const before=S.hound74.position,after=Hound74.follow(S,{...houndContext74(),onPath:path=>{steps=path;}});
 setHoundMotion74(before,after,false,steps);
}
function houndAssist74(e){
 if(!Hound74.active(S))return false;
 const ctx=houndContext74(),armor=Fauna22.entries[e.id]?.armor??0;
 const r=Hound74.assist(S,e,{...ctx,armor});
 if(!r.ok)return false;
 setHoundMotion74(r.from,r.to,true,r.steps);say(r.log);requestPaint();
 Soundscape.emit('hound74_bark',.48);
 if(e.hp>0)return false;
 if(!Sokol41.enemy(e))Corpse27.record(S,e,Math.sign(iso(e.x,e.y)[0]-iso(r.to.x,r.to.y)[0])||1);
 finishBattle(e);S.minute++;syncLife47();
 S.ap=Combat.maxAP(S);return true;
}
function interactHouse74(a){
 if(!S.hp||S.enemy||S.onMap||motion)return;
 const p=Story74.points(S).find(p=>p.a===a);if(!p||dist(S,p)>1)return;
 if(a==='hound74-waiting'){
  const r=Hound74.rejoin(S);if(r.log)say(r.log);
  if(r.ok){inTalk=false;moveHound74();save();}
  return;
 }
 if(a==='house74-dog'){
  const r=Hound74.approach(S);if(!r.ok)return;
  npcReply=r.log;if(r.code==='met'){say(r.log);Soundscape.emit('hound74_bark',.32);}
 }else{
  const r=House74.inspect(S,a);if(!r)return;
  npcReply=r.log;
  for(const [key,n] of Object.entries(r.supplies||{}))if(items[key]&&Number.isSafeInteger(n)&&n>0)get(key,n);
  if(r.quest==='jaw-lead')xp(5);
  if(r.log)say(r.log);
  if(r.supplies)sceneCue(a,'loot');
 }
 inTalk=a;tab='story';drawerOpen=false;q('#panel').scrollTop=0;save();
}
function housePanel74(a){
 const p=Story74.points(S).find(p=>p.a===a);if(!p)return '';
 const words=npcReply||p.log;
 const actions=[B('Отойти','act:dismiss')];
 if(a==='house74-dog')actions.unshift(B('Покормить Шороха','hound74:feed','primary',!S.inventory.houndfood));
 if(a==='house74-foe')actions.unshift(B('Вступить в бой','hound74:battle','danger'));
 return '<section class="hound74-card"><small class="tag">Эхо на лестнице</small><h3>'+p.n+'</h3><p>'+words+'</p>'+
  (a==='house74-dog'&&!S.inventory.houndfood?'<p>Сначала поищи пакет сухого корма на четвёртом этаже.</p>':'')+A(actions)+'</section>';
}
function commandHound74(k){
 if(S.enemy||!S.hp||S.onMap||motion)return;
 if(k==='profile'&&Hound74.inspect(S).mode!=='stray')return selectTab('crew');
 if(k==='rumor'&&S.zone==='sviblovo'&&inTalk==='svibcontact'){
  npcReply='house74-rumor';
  S.house74??={};
  if(!S.house74.rumor){S.house74.rumor=true;say('Марта рассказала про следы у дома на поверхности.');save();}
  return;
 }
 if(k==='feed'){
  const p=Story74.points(S).find(p=>p.a==='house74-dog');
  if(inTalk!=='house74-dog'||!p||dist(S,p)>1)return;
  const r=Hound74.feed(S);if(r.log)say(r.log);
  if(r.ok){
   xp(12);inTalk=false;npcReply='';
   const dog=iso(p.x,p.y),hero=iso(S.x,S.y);
   // Pick up from the existing footprint, not a freshly spawned point behind the player.
   S.hound74.position={x:p.x,y:p.y,zone:S.zone};
   houndFace74=hero[0]>=dog[0]?1:-1;
   houseFeed76=Visuals.reduced.matches?null:{actor:S,zone:S.zone,x:p.x,y:p.y,face:houndFace74,at:performance.now()};
   moveHound74();
   Soundscape.emit('hound74_bark',.42,0,1,houseFeed76?.95:0);
   say('Шорох теперь идёт рядом.');save();requestPaint();
  }
 }else if(k==='wait'||k==='equip'){
  const r=k==='wait'?Hound74.wait(S,houndContext74()):Hound74.equip(S);
  if(r.log)say(r.log);if(r.ok)save();
 }else if(k==='battle'&&inTalk==='house74-foe'){
  const t=Story74.foe(S);
  if(t&&dist(S,t)<=1){npcReply='';beginBattle('house74',t);save();}
 }
}
function queueHoundArt74(queue,now,fed76){
 const indoor=House74.active(S.zone),calm=Visuals.reduced.matches;
 const dogDraw=(u,v,opts,pose)=>{
  if(indoor&&opts.authored){
   if(pose?.grains)HouseMotion76.food(g,u,v,opts.face,pose);
   return Hound76Art.draw(g,u,v,opts.image,opts.face,pose??{head:0,tail:0},opts.electric);
  }
  return Hound74Art.draw(g,u,v,{...opts,now:calm?0:now});
 };
 const local=Story74.points(S);
 const img=actors.hound74?.naturalWidth?actors.hound74:actors.sokdog;
 for(const p of local){
  const [u,v]=iso(p.x,p.y);
  if(p.a==='house74-dog'||p.a==='hound74-waiting'){
   const face=iso(S.x,S.y)[0]>=u?1:-1,near=dist(S,p)<=2;
   const pose=calm?null:HouseMotion76.watch(now,near,inTalk===p.a,false);
   queue.push({y:v,draw:()=>dogDraw(u,v,{image:img,authored:img===actors.hound74,face,wait:true},pose)});
  }else if(p.a==='house74-foe'){
   if(S.enemy?.id!=='house-rat74')queue.push({y:v,draw:()=>sprite('ratready',u,v,49,()=>rat(u,v,false),u>iso(S.x,S.y)[0])});
  }else queue.push({y:v,draw:()=>{if(!HouseVisual75.prop(g,S.zone,p,!!S.house74?.read?.[p.a]))HouseArt74.prop(g,S.zone,p);}});
 }
 const h=S.hound74,p=h?.position;
 if(h?.mode!=='following'||p?.zone!==S.zone||!S.hp)return;
 const m=houndMotion74?.zone===S.zone&&houndMotion74?.actor===S?houndMotion74:null;
 const t=m?Math.max(0,Math.min(1,(now-m.at)/m.ms)):1;
 let [u,v]=iso(p.x,p.y);
 if(m&&t<1&&!Visuals.reduced.matches){
  const progress=t*(m.tiles.length-1),k=Math.min(m.tiles.length-2,Math.floor(progress)),r=Visuals.ease(progress-k);
  const [a,b]=iso(...m.tiles[k]),[x,y]=iso(...m.tiles[k+1]);
  u=a+(x-a)*r;v=b+(y-b)*r;requestPaint();
 }
 const feed=fed76&&p.x===fed76.x&&p.y===fed76.y?fed76:null;
 const pose=calm?null:feed?.pose??HouseMotion76.watch(now,dist(S,p)<=2,false,t<1);
 queue.push({y:v,draw:()=>dogDraw(u,v,{image:img,authored:img===actors.hound74,face:feed?.face??houndFace74,moving:t<1,electric:!!h.equipped},pose)});
}
function drawHouseEntry74(){
 const [x,y]=iso(House74.surfaceGate.x,House74.surfaceGate.y);
 g.save();g.translate(x+27,y-6);
 g.beginPath();g.ellipse(2,5,21,6,.12,0,Math.PI*2);g.fillStyle='#19201c74';g.fill();
 g.fillStyle='#554f43';g.fillRect(-2,-49,5,53);
 g.fillStyle='#534d3c';g.strokeStyle='#282c25';g.lineWidth=2;
 g.beginPath();g.moveTo(-26,-55);g.lineTo(22,-55);g.lineTo(31,-46);g.lineTo(22,-37);g.lineTo(-26,-37);g.closePath();g.fill();g.stroke();
 g.fillStyle='#cabb90';g.font='800 10px sans-serif';g.textAlign='center';g.fillText(Locale54.t('ДВОР'),0,-43);g.restore();
}
function tapAction(a){
 if(a.startsWith('closed52:')){
  const p=(sceneGates52[S.zone]||[]).find(v=>v.a===a.slice(9));
  if(!p)return;
  if(!locked52(p)){moveToPOI(p);return;}
  const line=p.portal52?'Вход закрыт. Спуститься пока нельзя.':'Проход закрыт.';
  say(line);showDistrictNotice(line);save();return;
 }
 if(a==='ks50-short-yard')return ksShortcut50();if(a.startsWith('go:'))travel(a.slice(3));else if(a==='roadexit'||a==='roadback33')exitRoad25();else if(a==='map')openWorld();else if(a==='citymap'){const k=Surface30.bySurface(S.zone);if(!S.enemy&&S.hp&&sceneGates52[S.zone].some(p=>p.a==='citymap'&&inGate(p,S.x,S.y))){if(Vehicles80.areas[S.zone]){if(!CityTravel30.setGarage(S.zone))say(Moscow29.status(S));}else if(k)CityTravel30.setSurface(k.id);}}else if(a==='engage'){const foe=queuedFoe;queuedFoe=null;beginBattle('player',foe);attack();}else if(a.startsWith('detail:')){tab='story';openDetail(a.slice(7));sceneCue(a,'inspect',{label:'Осмотр'});}else{tab='story';sceneAction(a)}}
// Small accessible supply boxes stand at the searched tiles, not in the painted backdrop.
const supplyBoxes={
 ...Object.fromEntries(SiteScene28.ids.map(id=>{const [x,y]=SiteScene28.point(...SiteScene28.stashAt(id));return [id,[{a:SiteScene28.cacheKey(id),x,y,size:38,skin:'wood'}]];})),
 botanic:[{a:'gardensupply',x:516,y:592,size:48}],
 depot:[['depotarm',16,2,47],['depotguard',4,2,46],['depotmed',12,12,43]].map(([a,i,j,size])=>{const [x,y]=Depot22.point('depot',i,j);return {a,x:x+12,y:y+8,size,skin:a==='depotmed'?'wood':undefined};}),
 service:[{a:'ratwater',x:680,y:482,size:27,skin:'wood'}],
 square:[{a:'kiosk',x:242,y:418,size:36,skin:'wood'},{a:'locker',x:837,y:417,size:43}],
 station:[{a:'bench',x:207,y:415,size:31,skin:'wood'}],yard:[{a:'yardcache',x:784,y:439,size:47},{a:'levcache',x:637,y:503,size:44,skin:'wood'}],relay:[{a:'relaykit',x:590,y:436,size:41}]
};
const boxAt=id=>supplyBoxes[S.zone]?.find(v=>v.a===id);
const cueItems={reserve:'spare',favor:'key',gift:'water',circuit:'plan',catfeed:'bread',report:'rag'};
const cueLabels={loot:'Припасы найдены',inspect:'Осмотр',pump:'Вентиль открыт',radio:'Частота найдена',power:'Линия переключена',reserve:'Резервный блок',circuit:'Схема получена',favor:'Ключ получен'};
const cueTarget={catfeed:'cat',favor:'ira',gift:'ira',circuit:'denis',report:'vera',power:'switchgear'};
function sceneCue(id,kind,extra={}){
 if(!kind)return;
 const targetId=cueTarget[id]||id;
 const pt=visualPoints().find(p=>p.a===targetId);
 const at=performance.now();
 const box=boxAt(id);
 const object=box?[box.x,box.y]:id==='pump'?[806,404]:pt?[marker(pt).x,marker(pt).y]:null;
 Soundscape.action(id,kind);
 Visuals.interact(id,kind,at,{actor:d48at(targetId)?.sprite||StartLocal46.find(S,targetId)?.sprite||Rok45.at(S,targetId)?.sprite||Cherk44.at(S,targetId)?.sprite||East43.at(S,targetId)?.sprite||(Red40.knows(targetId)?pt?.sprite||null:targetId==='sukhacontact'?'sukhacast33':targetId==='rizhcontact'?'asya32':targetId==='medvedcontact'?'medguide31':targetId==='svibcontact'?'marta':targetId==='babushcontact'?'stationmerc':targetId==='roadtrade'?'zoya':targetId==='gardencontact'?'inga':targetId==='depotcontact'?'timur':targetId==='vdnhcontact'?'nadya':['ira','vera','denis','cat','lev'].includes(targetId)?targetId:null),object,...extra});requestPaint();
}
const gardenIDs=new Set(['gardencontact','gardenprep','gardenpanel']);
const vdnhIDs=new Set(['vdnhcontact','vdnhrecord','vdnhpanel']), depotIDs=new Set(['depotcontact','depotrecord','depotpanel']);
function sceneAction(id){
 if(!S.hp||S.enemy)return;
 if(typeof id==='string'&&(id.startsWith('house74-')||id==='hound74-waiting'))return interactHouse74(id);
 if(id.startsWith('tg51-'))return tgInteract51(id);
 if(id.startsWith('ks50-'))return ksInteract50(id);
 if(id.startsWith('depot49-')){
  const p=Depots49.points(S).find(v=>v.a===id);if(!p||dist(S,p)>1||motion)return;
  if(p.kind==='cache'){openStash(id);return;}
  const r=Depots49.inspect(S,id);if(!r)return;
  if(r.log)say(r.log);inTalk=id;drawerOpen=false;tab='story';q('#panel').scrollTop=0;sceneCue(id,'inspect');return;
 }
 if(d48owns(id)){interactD48(id);return;}
 const supply=rationAt47(id);
 if(supply){if(!rationNear47(supply))return;inTalk=id;drawerOpen=false;tab='story';q('#panel').scrollTop=0;sceneCue(id,'inspect');return;}
 if(sleepAt47(id)){
  const p=visualPoints().find(v=>v.a===id);if(!p||dist(p,S)>1)return;
  inTalk='off47/'+id;drawerOpen=false;tab='story';q('#panel').scrollTop=0;return;
 }
 if(StartLocal46.owns(id)){
  const r=StartLocal46.interact(S,id);if(!r)return;
  if(r.log)say(r.log);
  const pt=StartLocal46.find(S,id);
  inTalk=r.talk||false;drawerOpen=false;tab='story';q('#panel').scrollTop=0;
  sceneCue(id,r.loot?'loot':pt?.sprite?'talk':'inspect');save();return;
 }
 if(Rok45.active(S.zone)&&(id.startsWith('r45-')||id==='rok45-event')){const r=Rok45.interact(S,id);if(!r)return;if(r.log)say(r.log);inTalk=r.closed?false:id;drawerOpen=false;tab='story';q('#panel').scrollTop=0;sceneCue(id,Rok45.at(S,id)?.sprite?'talk':'inspect');save();return;}
 if(Cherk44.active(S.zone)&&(id.startsWith('ch44-')||id==='east43-encounter')){const r=Cherk44.interact(S,id);if(!r)return;if(r.log)say(r.log);inTalk=id;drawerOpen=false;tab='story';q('#panel').scrollTop=0;sceneCue(id,Cherk44.at(S,id)?.sprite?'talk':'inspect');save();return;}
 if(East43.active(S.zone)&&id.startsWith('east43-')){const r=East43.interact(S,id);if(!r)return;if(r.log)say(r.log);inTalk=id;drawerOpen=false;tab='story';q('#panel').scrollTop=0;sceneCue(id,East43.at(S,id)?.sprite?'talk':'inspect');save();return;}
 if(Sokol41.active(S.zone)&&id.startsWith('sok-')){
  const r=Sokol41.interact(S,id);if(!r)return;
  if(r.cache){openStash(r.cache);return;}
  if(r.log)say(r.log);
  inTalk=id;drawerOpen=false;tab='story';q('#panel').scrollTop=0;sceneCue(id,Sokol41.at(S,id)?.sprite?'talk':'inspect');save();return;
 }
 if(id==='dispatch32'){
  const p=Dispatch32.board;
  if(S.zone!==p.zone||S.onMap||dist(S,p)>1)return;
  inTalk='dispatch32';drawerOpen=true;tab='story';q('#panel').scrollTop=0;sceneCue(id,'inspect');return;
 }
 if(id.startsWith('dispatch32-')){
  const r=Dispatch32.find(S,id);if(r.ok){say(r.log);sceneCue(id,'loot',{label:'Находка записана'});}return;
 }
 if(Red40.active(S.zone)&&Red40.knows(id)){
  const r=Red40.interact(S,id);if(!r)return;
  if(r.log)say(r.log);
  inTalk=r.close?false:r.talk;tab='story';q('#panel').scrollTop=0;sceneCue(id,Red40.at(S,id)?.sprite?'talk':'inspect');
  save();return;
 }
 if(Hub34.active(S.zone)&&id.startsWith('hub34-')){
  const p=Hub34.interact(S,id);if(!p)return;
  hubScreen34='';inTalk=id;drawerOpen=false;tab='story';q('#panel').scrollTop=0;sceneCue(id,p.sprite?'talk':'inspect');return;
 }
 if(S.zone==='sukha'&&Sukha33.ids.includes(id)){
  const r=Sukha33.interact(S,id);if(!r)return;
  if(r.log)say(r.log);
  inTalk=r.talk;tab='story';q('#panel').scrollTop=0;
  sceneCue(id,id==='sukhacontact'?'talk':id==='sukhavault'?'operate':'inspect');return;
 }
 if(S.zone==='rizh'&&Rizh32.ids.includes(id)){
  const r=Rizh32.interact(S,id);if(!r)return;
  if(r.log)say(r.log);
  inTalk=r.talk;tab='story';q('#panel').scrollTop=0;
  sceneCue(id,id==='rizhcontact'?'talk':id==='rizhpanel'?'operate':'inspect');return;
 }
 if(S.zone==='medved'&&Medved31.ids.includes(id)){
  if(!S.hp||S.enemy)return;
  const r=Medved31.interact(S,id);if(!r)return;
  if(r.log)say(r.log);
  if(r.encounter){beginBattle('player',r.encounter);return;}
  if(r.quest){Campaign24.recordQuest(S,Medved31.quest);xp(63);}
  inTalk=r.talk;tab='story';q('#panel').scrollTop=0;
  sceneCue(id,id==='medvedcontact'?'talk':id==='medvedpanel'?'operate':'inspect');return;
 }
 if(Field27.isIds(S.zone,id)){
  if(!S.hp||S.enemy)return;
  const r=Field27.clean(S.zone).interact(S,id);if(!r)return;
  if(r.log)say(r.log);
  if(r.encounter){
   const [x,y]=Field27.marks.babush.contact;
   beginBattle('player',{...r.encounter,x,y});
   return;
  }
  if(r.quest){Campaign24.recordQuest(S,Babush27.quest);xp(58);}
  inTalk=r.talk;tab='story';q('#panel').scrollTop=0;
  sceneCue(id,id.endsWith('contact')?'talk':id==='svibgate'?'operate':'inspect');return;
 }
 if(id==='roadtrade'||id==='roadbye'){
  if(!roadTrader()||S.enemy||!S.hp)return;
  inTalk=id;drawerOpen=true;tab='story';q('#panel').scrollTop=0;sceneCue('roadtrade','talk');return;
 }
 if(gardenIDs.has(id)){
  if(!S.hp||S.enemy)return;
  const r=Garden24.interact(S,id);if(!r)return;
  inTalk=r.talk;tab='story';q('#panel').scrollTop=0;
  if(r.log)say(r.log);
  if(r.quest){Campaign24.recordQuest(S,'botanic_seal');xp(39);}
  sceneCue(id,id==='gardenpanel'?'operate':'talk');
  return;
 }
 if(vdnhIDs.has(id)||depotIDs.has(id)){
  if(!S.hp||S.enemy)return;
  const r=(depotIDs.has(id)?Chapter22:Chapter21).interact(S,id);
  if(!r)return;
  inTalk=r.talk;tab='story';q('#panel').scrollTop=0;if(r.log)say(r.log);
  sceneCue(id,id.endsWith('contact')?'talk':id.endsWith('record')?'inspect':'operate');
  return;
 }
 if(Cache.definition(S,id))return openStash(id);
 const type=(id==='lev'?'talk':Visuals.interactKind(id)),prev=[inTalk,S.log[0],S.xp,S.flags.valve];
 interact(id);
 if(!type){if(prev[1]!==S.log[0]&&['reply','silent'].includes(id))Soundscape.action(id);return;}
 const changed=prev[0]!==inTalk||prev[1]!==S.log[0]||prev[2]!==S.xp;
 if(id==='pump'&&prev[3]===S.flags.valve)return;
 if(type==='talk'&&(!inTalk||inTalk!==id))return;
 if(changed)sceneCue(id,type,{item:cueItems[id],label:Cache.defs[id]?'Запасы осмотрены':cueLabels[id]||cueLabels[type]});
}
let paintPending=false;
function requestPaint(){if(paintPending)return;paintPending=true;requestAnimationFrame(()=>{paintPending=false;draw()});}
function smoothXY(){
 if(!motion)return [S.x,S.y];
 const m=motion,now=performance.now(),mode=running53()?'run':pace53(),sample=Locomotion53.advance(m,now,mode);
 let until=m.done;while(until<m.steps.length&&m.rail.ends[until+1]<=m.distance+1e-5)until++;
 const count=Locomotion53.countContacts(m.rail,m.distance);
 if(count>m.sounded){
  m.sounded=count;Soundscape.step(S.zone,mode==='run'?'run':'walk');
  wetStep76(sample.tile,now);
 }
 while(m.done<until){
   const [u,v]=m.steps[m.done];
   if(!step52(S.x,S.y,u,v)){stopMove();queueMicrotask(render);return [S.x,S.y];}
   [S.x,S.y]=m.steps[m.done++];
   const stepZone=S.zone,t=m.mode==='run';
   // District modules already clock their own animated steps. Elsewhere use four tiles per minute.
   if(!Sokol41.active(stepZone)&&!East43.active(stepZone)&&!Cherk44.active(stepZone)&&!Rok45.active(stepZone)){
    const o=S.survival47; o.localSteps=((o.localSteps||0)+1)%4;if(!o.localSteps)S.minute++;
   }
   posDiscover(S.x,S.y,true);syncLife47(terrain47());
   if(t&&!Survival47.status(S).canRun){m.mode=pace53();queueMicrotask(render);}
   const threat=idleThreats().sort((a,b)=>dist(S,a)-dist(S,b)).find(e=>{
    const f=Fauna22.entries[e.id];
    const radius=f?Fauna22.aggression(e.id,m.mode==='run'):e.id==='watcher'?Boss24.definition.sight:(m.mode==='run'||S.zone==='yard'&&S.yardAlerted?3:2);
    const notice=Math.max(1,radius-(m.mode!=='run'?Math.max(-2,Math.min(2,Gear49.bonus(S,'stealth'))):0));
    return dist(S,e)<=notice&&(e.id!=='watcher'||S.flags.gardenBrief)&&(!f&&e.id!=='watcher'||!Tactics.tile(S,e,terrain()).blocked);
   });
   if(threat&&!(intent==='engage'&&queuedFoe?.id===threat.id)){
     stopMove();queuedFoe=null;beginBattle('enemy',threat);queueMicrotask(render);return [S.x,S.y];
   }
   const exit=gateAt(S.x,S.y);
   if(exit){
    stopMove();tapAction(exit.a);queueMicrotask(render);return [S.x,S.y];
   }
   if(pendingRoute52){
    const [nx,ny,act,pace]=pendingRoute52;pendingRoute52=null;
    const valid=route(S,{x:nx,y:ny},idleThreat(),true);
    if(valid?.length){
     const carry=Locomotion53.stance(m.rail,m.rail.ends[m.done],m.mode,Visuals.reduced.matches,m.runMix);
     stopMove();moveFree(nx,ny,act,pace,carry);queueMicrotask(render);return [S.x,S.y];
    }
   }
 }
 if(until>=m.steps.length){
   const a=intent;pinFeet62(Locomotion53.stance(m.rail,m.rail.total,m.mode,Visuals.reduced.matches,m.runMix));pendingMotion={at:performance.now(),run:m.mode==='run'};stopMove();if(a){tapAction(a);queueMicrotask(render)}else{save();queueMicrotask(render);}
   return [S.x,S.y];
 }
 return m.draw=sample.tile;
}

function save(){if(!Front.playing())return;Gear49.sync(S);syncLife47();try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}}
function say(x){S.log.unshift(x);S.log=S.log.slice(0,27)}
function get(k,n=1){S.inventory[k]=(S.inventory[k]||0)+n}
function wear(k,copy=null){
 const I=items[k];if(!S.inventory[k]||!I?.slot||!S.hp)return;
 if(copy&&!Gear49.list(S,k).some(i=>i.id===copy))return;
 if(S.enemy&&S.ap<2)return say('Для смены экипировки нужны 2 ОД.');
 if(S.enemy){S.ap-=2;aim=false;}
 const old=S[I.slot], prior=Gear49.current(S,k)?.id, next=old===k&&(!copy||copy===prior)?null:k;
 if(copy&&next){Gear49.select(S,k,copy);if(gun(k))Arsenal22.set(S,k,Gear49.getLoaded(S,k));}
 S[I.slot]=next;S.hp=Math.min(S.hp,Combat.maxHP(S));if(S.enemy)S.ap=Math.min(S.ap,Combat.maxAP(S));
 if(I.slot==='hand'&&(S.reserveHand===next||!S.reserveHand)&&old!==next)S.reserveHand=old||null;
 readyState();
 sceneCue(k,'wear',{item:k,label:next?'Экипировано':'Снято'});say(next?'Экипировано: '+I.name+'.':'Снято: '+I.name+'.');
}
function readySwap(){
 readyState();
 if(!S.hp||S.onMap||(!S.hand&&!S.reserveHand))return;
 if(S.enemy&&S.ap<2)return say('Для смены оружия нужны 2 ОД.');
 if(S.enemy){S.ap-=2;aim=false;}
 const old=S.hand;S.hand=S.reserveHand;S.reserveHand=old;readyState();
 const name=Combat.describe(S).w.label;
 Soundscape.action(S.hand||'coat','wear');say('Оружие в руке: '+name+'.');
}
function setReserve(k){
 if(!S.hp||S.enemy||!handItem(k)||!S.inventory[k]||k===S.hand)return;
 S.reserveHand=k;say('Готово к быстрой смене: '+items[k].name+'.');
}
const useTiming=Object.freeze({water:880,bread:960,vodka:850,rag:920,medkit:920});
const useEnd=1400, heroBark=HeroVoice.use_vodka.text;
function cancelUse(){
 useScene=null;heroLineUntil=0;const line=q('#hero-line');if(line)line.hidden=true;
}
function use(k){
 if(!items[k]||items[k].stock||!S.inventory[k]||S.hp<=0||S.onMap||useScene||S.enemy&&(turnAnim||enemyAnim))return;
 if(items[k].slot)return wear(k);
 if(k==='grenade41'){sokGrenade41();return;}
 if(!useTiming[k])return;
 if(S.enemy&&S.ap<2)return say('Не хватает ОД, чтобы использовать предмет.');
 cancelUse();stopMove();Soundscape.finishTransit(true);NpcVoice.stopWorld('hero');
 pendingMotion=null;pendingStash=null;drawerOpen=false;compareKey=null;inTalk=false;npcReply='';panFocus=null;
 turnAnim=null;enemyAnim=null;Visuals.clear();aim=false;clearFocus();
 useScene={k,at:performance.now(),owner:S,zone:S.zone,done:false,bark:false};
 Soundscape.action(k==='medkit'?'rag':k,'use');requestPaint();
}
function tickUse(now){
 const a=useScene,line=q('#hero-line');
 if(a&&(a.owner!==S||a.zone!==S.zone||!S.hp))cancelUse();
 if(a&&useScene){
  const elapsed=now-a.at,k=a.k;
  if(!a.done&&elapsed>=useTiming[k]){
   a.done=true;
   if(S.inventory[k]>0&&(!S.enemy||S.ap>=2)){
    if(S.enemy)S.ap-=2;S.inventory[k]--;
    S.hp=Math.min(Combat.maxHP(S),S.hp+(k==='medkit'?Progression.healing(S,'rag')+5:Progression.healing(S,k)));
    consumeLife47(k);
    say({water:'Ты выпил воды.',vodka:'Ты сделал два глотка.',bread:'Ты съел хлеб.',rag:'Ты перевязал рану.',medkit:'Ты обработал рану и наложил повязку.'}[k]);
    queueMicrotask(render);
   }
  }
  if(k==='vodka'&&a.done&&!a.bark&&elapsed>=1230){
   a.bark=true;heroLineUntil=now+1800;line.textContent=heroBark;line.hidden=false;NpcVoice.world('use_vodka');
  }
  if(elapsed>=useEnd){useScene=null;if(reopenPulse47&&!S.onMap){reopenPulse47=false;tab='survival';inTalk=false;drawerOpen=true;queueMicrotask(render);}}
 }
 if(heroLineUntil&&now>=heroLineUntil){heroLineUntil=0;line.hidden=true;}
}
function gateOpen(z){if(House74.active(z))return true;const tg=TagWorld51.allowed(S,z);if(tg!==null)return tg;const night=KurskWorld50.allowed(S,z);if(night!==null)return night;const chapter48=District48.allowed(S,z);if(chapter48!==null)return chapter48;const starting=StartRoute46.allowed(S,z);if(starting!==null)return starting;return StartRoute46.active(z)||(z===Rok45.street&&S.zone==='cherk44-street'?Rok45.permit(S):Rok45.allowed(S,z))||(z===Cherk44.street&&S.zone==='east43-yard'?Cherk44.permitted(S):Cherk44.allowed(S,z))||(z===East43.street&&S.zone==='yard41'?S.sokol41?.report===true:East43.allowed(S,z))||Sokol41.allowed(S,z)||Red40.allowed(S,z)||Hub34.allowed(S,z)||Surface30.active(z)||z==='yard'||z==='square'||z==='station'||z==='service'&&S.flags.ira||z==='relay'&&S.flags.valve||z==='prospekt'&&!!S.ending||z==='post'&&Chapter.ready(S)||z==='vdnh'&&Chapter21.canEnter(S)||z==='depot'&&Chapter22.canEnter(S)||z==='botanic'&&Garden24.canEnter(S)||z==='sviblovo'&&Sviblovo27.canEnter(S)||z==='babush'&&Babush27.canEnter(S)||z==='medved'&&Medved31.canEnter(S)||z==='rizh'&&Rizh32.canEnter(S)||z==='sukha'&&Sukha33.canEnter(S)}
function enterZone(z,from){
 supportFx31=null;houndMotion74=null;houseFeed76=null;houseRipples76=[];houseDrip76=-1;
 if(houseFlight76?.phase!=='enter'||houseFlight76.zone!==z)houseFlight76=null;
 cancelUse();reopenPulse47=false;pulseMap47=false;pulseCity47=false;pulseChoice47=null;paidScene48=null;lanternResult48='';lanternNode48='intro';lanternBarks48={};Soundscape.finishTransit(true);stopMove();NpcVoice.endScene();footfalls=[];pendingMotion=null;pendingStash=null;hoverWorld=null;compareKey=null;waypoint=null;queuedFoe=null;npcReply='';panFocus=null;lastTap=null;drawerOpen=false;levBark=0;levBarked=false;turnAnim=null;enemyAnim=null;Visuals.clear();cameraZone='';S.onMap=false;S.stance='stand';S.zone=z;S.seen[z]=true;Campaign24.trackArrival(S,z);Sokol41.arrival(S);East43.arrival(S);Cherk44.arrival(S);Rok45.arrival(S);sokBannerUntil41=0;const storyBanner=q('#sok-alert41');if(storyBanner)storyBanner.hidden=true;
 const door=(sceneGates52[z]||[]).find(p=>p.portal52&&p.a==='go:'+from);
 [S.x,S.y]=door?[door.x+2,door.y+2]:(World.spawn[z+':'+from]||[2,4]);hubScreen34='';inTalk=false;tab='story';ksArrival50();tgArrival51();groundArrival52();posDiscover(S.x,S.y);
 Soundscape.world(z,false,false);
 const radial=(['prospekt','mir-orange'].includes(from)&&z==='vdnh')||(from==='vdnh'&&['prospekt','mir-orange'].includes(z));
 const metro=(from==='station'&&z==='prospekt')||(from==='prospekt'&&z==='station');
 if(House74.active(z)||House74.active(from))Soundscape.emit('door',.48);
 else if(Surface30.active(z))Soundscape.emit('door',.68);
 else if(z==='station'&&StartRoute46.active(from))Soundscape.metro('station','Комсомольская','КОЛЬЦЕВАЯ ЛИНИЯ','descent');
 else if(z==='mir-orange'&&!radial)Soundscape.metro(z,zones[z].name,'КАЛУЖСКО-РИЖСКАЯ','descent');
 else if(z==='kitay48-platform'&&from!=='kitay48-market')Soundscape.metro(z,zones[z].name,'КАЛУЖСКО-РИЖСКАЯ',from==='kitay48-street'?'descent':null);
 else if(radial)Soundscape.metro(z,zones[z].name,z==='vdnh'?'РИЖСКАЯ → АЛЕКСЕЕВСКАЯ':'АЛЕКСЕЕВСКАЯ → РИЖСКАЯ');
 else if(z==='redgate'||z==='redvillage'||z==='sokol41'||z===East43.hall||z===Cherk44.hall||z===Rok45.market)Soundscape.metro(z,zones[z].name,'СОКОЛЬНИЧЕСКАЯ ЛИНИЯ');
 else if((Hub34.active(z)||Hub34.active(from))&&['turg34','market34','sret34'].includes(z)){Soundscape.metro(z,zones[z].name,Hub34.info[z].tag.split(' · ')[1]+' ЛИНИЯ');}
 else if(Surface30.active(from)&&!Surface30.active(z))Soundscape.metro(z,zones[z].name,Surface30.bySurface(from)?.zone==='prospekt'?'КОЛЬЦЕВАЯ ЛИНИЯ':'КАЛУЖСКО-РИЖСКАЯ ЛИНИЯ');
 else if(Field27.active(from)||Field27.active(z)||z==='medved'||from==='medved')Soundscape.metro(z,zones[z].name,'КАЛУЖСКО-РИЖСКАЯ ЛИНИЯ');
 else if(metro||z==='botanic'||from==='botanic')Soundscape.metro(z,zones[z].name);
 else if(from!=='world')Soundscape.emit('door',.68);
 say('Переход: '+zones[z].name+'.');
 if(z===Rok45.market&&!Rok45.m(S).visited){Rok45.m(S).visited=true;say('Глава «'+Rok45.title+'». На платформе дежурит Лида, а у светлых колонн доска поручений.');}
 if(z===Cherk44.hall&&!Cherk44.m(S).visited){Cherk44.m(S).visited=true;say('Глава «'+Cherk44.title+'». На платформе дежурит Руслан.');}
 if(z===East43.hall&&!East43.m(S).visited){East43.m(S).visited=true;say('Глава «'+East43.title+'». Найди Милу под зелёными колоннами.');}
 if(z==='vdnh'&&!S.flags.mir48Received&&Prospect48.effects(S).dispatch){
  S.flags.mir48Received=true;
  const mode=Prospect48.effects(S).dispatch;
  if(mode==='runners'){get('water');say('Проспект Мира: обходчик принёс Наде первую бумажную сводку. На посту делятся бутылкой воды.');}
  else {get('rag');say('Проспект Мира: Надя отвечает на живую перекличку. На посту оставили одну перевязь для следующей смены.');}
 }
 if(z==='prospekt'&&!S.flags.arrived){
  S.flags.arrived=true;
  say(S.ending==='Ответившие'?'Денис узнаёт частоту с Комсомольской и открывает заслон.':'На твою частоту никто не ответил. Вера замечает тебя у заслона и пропускает внутрь.');
 }
 if(Field27.active(z)&&!S.flags[z+'Arrived']){
  S.flags[z+'Arrived']=true;
  say(z==='sviblovo'?'Сухая сортировочная живёт по списку заказов. Найди Марту у прилавка.':'Провод над водой ещё шипит. На настиле видны свежие следы.');
 }
 if(z==='redgate'&&!S.flags.red40Arrived){S.flags.red40Arrived=true;say('Глава «Чужой позывной». Найди кассету под часами на Красных Воротах.');}
 if(z==='turg34'&&!S.flags.turg34Arrived){S.flags.turg34Arrived=true;say('«Три свода». Жилые залы, барахолка, ночной квартал. Спросить о воде можно у Глеба.');}
 if(z==='sukha'&&!S.flags.sukhaArrived){S.flags.sukhaArrived=true;say('Глава «Папка без имени». Найди, куда пришла отметка с Рижской.');}
 if(z==='rizh'&&!S.flags.rizhArrived){S.flags.rizhArrived=true;say('Глава «Янтарная смена». Покажи Асе контрольную копию М‑81.');}
 if(z==='medved'&&!S.flags.medvedArrived){S.flags.medvedArrived=true;say('Глава «Посылка без адреса». У выдачи кто-то всё ещё ждёт свою очередь.');}
 if(z==='botanic'&&!S.flags.gardenArrived){S.flags.gardenArrived=true;say('Глава «'+Garden24.title+'». На платформе ищи Ингу.');}
 if(z==='depot'&&!S.flags.depotArrived){S.flags.depotArrived=true;say('Глава «'+Chapter22.title+'». На ремонтном дворе снова ловится сигнал.');}
 if(z==='vdnh'&&!S.flags.vdnhArrived){
  S.flags.vdnhArrived=true;
  say('Глава «'+Chapter21.title+'». На ВДНХ снова слышно объявление о последнем рейсе.');
 }
 if(z==='yard'&&meetLev()&&!S.yardDeal)say('Под навесом дежурит Лев. Он заслоняет проход, но первым не нападает.');
 if(z==='yard'&&S.yardAlerted&&!S.flags.yardrat)say('Шум у путей насторожил мутанта. Он бросится с большего расстояния.');
}
function travel(z){
 if(S.enemy||!S.hp||S.onMap||S.zone===z||roadOn()||!gateOpen(z)||flightCurrent76())return;
 const gate=sceneGates52[S.zone].find(p=>p.a==='go:'+z&&inGate(p,S.x,S.y));
 if(!gate)return;
 syncLife47();
 if(House74.active(S.zone)||House74.active(z)){
  const from=S.zone;
  if(gate.stair74&&House74.active(z)&&!Visuals.reduced.matches){
   const at=performance.now();
   houseFlight76={actor:S,zone:from,to:z,phase:'leave',up:gate.stair74==='up',at};
   houseFeed76=null;drag=null;lastTap=null;
   Soundscape.step(from,'stalk','stair');requestPaint();return;
  }
  S.minute++;enterZone(z,from);return;
 }
 if(z==='kitay48-lantern'&&S.zone==='kitay48-market'){inTalk='l48entry';drawerOpen=false;tab='story';return;}
 if(TagWorld51.immediate(S.zone,z)){const from=S.zone;S.minute++;enterZone(z,from);if(z===TagWorld51.street)CityTravel30.onAscent('5.76');return;}
 if(KurskWorld50.immediate(S.zone,z)){const from=S.zone;S.minute++;enterZone(z,from);if(z===KurskWorld50.street)CityTravel30.onAscent('5.71');return;}
 if(District48.immediate(S.zone,z)){const from=S.zone;S.minute++;enterZone(z,from);if(z==='kitay48-street'||z==='surfaceprospekt')CityTravel30.onAscent(Surface30.bySurface(z).id);return;}
 if(StartRoute46.instant(S.zone,z)){const from=S.zone;S.minute++;enterZone(z,from);return;}
 if(Gangs79.active(z)||Gangs79.active(S.zone)||Rok45.active(z)||Rok45.active(S.zone)||Cherk44.active(z)||Cherk44.active(S.zone)||East43.active(z)||East43.active(S.zone)||Sokol41.active(z)&&Sokol41.active(S.zone)||Surface30.active(z)||Surface30.active(S.zone)||Hub34.active(z)&&Hub34.active(S.zone)){const from=S.zone;S.minute+=1;enterZone(z,from);if(Surface30.active(z)||z===East43.street||z===Cherk44.street||z===Rok45.street)CityTravel30.onAscent(Surface30.bySurface(z).id);return;}
 const leg={kind:'metro',route:'metro',from:S.zone,to:z,mins:(z==='vdnh'||S.zone==='vdnh')?18:Field27.active(z)||Field27.active(S.zone)||z==='medved'||S.zone==='medved'?9:3};
 const event=RoadScene25.metro(leg.from,z)?Road25.plan(leg):null;
 if(event){beginRoad25(leg,event);return;}
 S.minute+=leg.mins;enterZone(z,leg.from);
}
function beginRoad25(leg,event,journey=null){
 if(!RoadScene25.arena(event?.arena)||!RoadScene25.types[event.type]||S.road25||!S.hp)return false;
 const snapshot=[S.x,S.y];
 trip=null;travelNotch=null;S.journey=null;
 S.road25={...leg,arena:event.arena,type:event.type,event,progress:event.at,
  snapshot,journey,trade:{},cleared:false,resolved:false};
 enterZone(event.arena,'road');
 [S.x,S.y]=RoadScene25.spawn;groundArrival52();
 say('Дорожная встреча: '+RoadScene25.types[event.type].intro);
 const foe=RoadScene25.types[event.type].foe;
 if(foe){
  beginBattle('road',foe);
 }else{
  Soundscape.emit('door',.4);
 }
 save();
 return true;
}
function roadExitPath(back=false){
 const ex=roadGate(back);if(!ex)return null;
 return gateCells(ex).map(([x,y])=>route(S,{x,y},S.enemy,false))
  .filter(p=>p!==null).sort((a,b)=>a.length-b.length)[0]??null;
}
function approachRoadExit(back=false){
 if(!roadOn()||!S.hp||S.road25.exitPending||!roadGate(back))return;
 if(roadGateAt(S.x,S.y)){exitRoad25();return;}
 if(!S.enemy){moveToPOI(roadGate(back));return;}
 const path=roadExitPath(back),steps=Math.floor(S.ap/movementCost());
 if(!path?.length){say('Дорога к выходу перекрыта. Обойди противника.');return;}
 if(!steps){say('Нет ОД на отход. Закончи ход.');return;}
 const [x,y]=path[Math.min(steps,path.length)-1];walk(x,y);
}
function exitRoad25(){
 const r=S.road25,p=roadGateAt(S.x,S.y);
 if(!r||!p||!S.hp||r.resolved)return false;
 if(!Road25.canEscape({exit:{x:S.x,y:S.y,enabled:true},player:S,combat:S.enemy?{turn:'player'}:null,pathCost:0,resolved:r.resolved}))return false;
 const escaped=!!S.enemy,back=p.a==='roadback33';
 r.resolved=true;
 S.enemy=null;aim=false;inTalk=false;drawerOpen=false;compareKey=null;waypoint=null;
 stopMove();NpcVoice.endScene();Soundscape.finishTransit(true);Visuals.clear();turnAnim=null;enemyAnim=null;footfalls=[];panFocus=null;hoverWorld=null;cameraZone='';
 S.lastRoad25={type:r.type,kind:r.kind,outcome:escaped?(back?'retreated':'escaped'):r.cleared?'won':Object.keys(r.trade||{}).length?'traded':'passed',to:r.to};
 S.road25=null;
 if(r.fromCity30)return CityTravel30.finishDetour(r,escaped,back);
 if(r.site28||r.fromExplore28)return finishDetour28(r,escaped);
 if(r.kind==='surface'&&r.journey){
  S.zone=r.from;[S.x,S.y]=r.snapshot;S.stance='stand';groundArrival52();
  S.onMap=true;S.mapAt=r.from;selected=r.to;
  S.journey={...r.journey,encountered:true,p:r.progress};mapZoom26=false;
  const arrived=Cartography26.current(S.journey.route,S.journey.from,S.journey.p);fixedProgress28([arrived.x,arrived.y]);
  say(escaped?'Ты оторвался. Маршрут продолжается с места встречи.':'Ты снова в пути. Следующая остановка: '+roadTitle(r)+'.');
  resumeTrip();save();queueMicrotask(render);
 }else{
  S.minute+=r.mins;enterZone(r.to,r.from);
  if(escaped)say('Ты вышел из боя и продолжил путь через служебный проход.');
  save();queueMicrotask(render);
 }
 return true;
}

function openWorld(){
 if(S.enemy||!S.hp||!World.nodes[S.zone]?.entry||!sceneGates52[S.zone].some(p=>p.a==='map'&&inGate(p,S.x,S.y)))return;
 cancelUse();NpcVoice.stopWorld('hero');S.onMap=true;S.mapAt=S.zone;S.journey=null;selected=S.mapAt;mapZoom26=false;tab='story';stopMove();
 place28(S.mapAt);observe28(area28().pos);
 Soundscape.world(S.zone,true,false);Soundscape.emit('door',.52);
 say('Ты выходишь на карту района. Отметь место назначения.');
 CityTravel30.onRegionalExit();
}
function startTrip(key){
 if(!S.onMap||S.journey||area28().j||!knownHere28(S.mapAt)||!World.routes[key]||!World.nodes[selected]?.entry||selected===S.mapAt)return;
 mapZoom26=false;
 const leg={kind:'surface',from:S.mapAt,to:selected,route:key};
 S.journey={from:leg.from,to:leg.to,route:key,event:Road25.plan(leg),encountered:false,p:0};save();resumeTrip();
}
function resumeTrip(){
 if(!S.onMap||!S.journey)return;
 const j=S.journey,r=World.routes[j.route];
 if(!r||!World.nodes[j.to]?.entry){S.journey=null;return;}
 const duration=2300+r.mins*180,progress=Math.max(0,Math.min(.999,Number(j.p)||0));
 trip={start:performance.now()-duration*progress,duration,saveAt:progress};
 Soundscape.world(S.zone,true,false);Soundscape.walkingMap(j.route);
 requestPaint();
}
function tickTrip(){
 if(!trip)return;
 const f=Math.min(1,(performance.now()-trip.start)/trip.duration);
 const j=S.journey,{x,y}=Cartography26.current(j.route,j.from,f);
 fixedProgress28([x,y]);
 const dot=q('#worlddot'),status=q('#worldprogress'),bar=q('#world-fill'),meter=q('#world-travel-num'),drawn=q('#map26-covered');
 if(dot)dot.setAttribute('transform','translate('+x+' '+y+')');
 if(drawn)drawn.setAttribute('stroke-dasharray',(f*100)+' 100');
 if(status){const n=Math.min(100,Math.floor(100*f));if(n!==travelNotch){travelNotch=n;status.textContent='В пути · '+n+'%';if(bar)bar.style.width=n+'%';if(meter)meter.textContent=n+'%';}}
 const ev=Road25.encounterAt(j,f);
 if(ev){
  j.p=ev.at;j.encountered=true;
  const r={kind:'surface',from:j.from,to:j.to,route:j.route,mins:World.routes[j.route].mins};
  if(beginRoad25(r,ev,{...j})){queueMicrotask(render);return;}
 }
 if(f<1){
  if(f>trip.saveAt+.145){trip.saveAt=f;j.p=f;save();}
  requestPaint();return;
 }
 const r=World.routes[j.route];trip=null;travelNotch=null;
 S.mapAt=j.to;selected=j.to;S.journey=null;S.minute+=r.mins;place28(j.to);observe28(area28().pos);
 if(j.to==='yard')S.yardAlerted=j.route==='verge'&&!S.flags.yardrat;
 Soundscape.emit('arrival',.44);
 syncLife47('urban');say('Маршрут пройден: '+World.nodes[j.to].label+'. Выбери «Войти».');queueMicrotask(render);
}
function enterWorld(){if(S.onMap&&!S.journey&&!area28().j&&selected===S.mapAt&&knownHere28(S.mapAt)&&World.nodes[S.mapAt]?.entry)enterZone(S.mapAt,'world');}
function engage(choice=null){
 const threat=choice||idleThreat();if(!threat||S.onMap||S.enemy||!S.hp)return;
 if(threat.id==='watcher'&&!S.flags.gardenBrief){say('Сначала поговори с Ингой. Она знает, когда этот зверь готовится ударить.');return;}
 const w=gun();
 if(dist(S,threat)===1||(w&&mag()&&Arsenal22.shot(75,Tactics.tile(S,threat,terrain()),S.stance,'stand',w.range)>0)){beginBattle('player',threat);attack();return;}
 const paths=dirs.map(([dx,dy])=>route(S,{x:threat.x+dx,y:threat.y+dy},threat,true)).filter(p=>p?.length).sort((a,b)=>a.length-b.length);
 if(!paths.length)return say('Путь к цели перекрыт.');
 queuedFoe=threat;moveFree(...paths[0].at(-1),'engage');
}
function beginBattle(initiator,choice=null){
 const t=choice||idleThreat();if(!t||!S.hp||S.flags[t.flag]||t.id==='watcher'&&!S.flags.gardenBrief)return;S.stance='stand';
 stopMove();NpcVoice.endScene();compareKey=null;tab='story';inTalk=false;S.enemy=t.id==='watcher'?Boss24.create(t.x,t.y):Apex33.spec(t.id)?Apex33.create(t.id,t.x,t.y):{id:t.id,name:t.name,x:t.x,y:t.y,hp:t.hp,max:t.hp,conditions:{},round:1};if(Sokol41.enemy(t))S.enemy=t;Contacts31.init(S.enemy,t);Loot27.seed(S,S.enemy);S.ap=Combat.maxAP(S);aim=false;
 if(initiator==='enemy'){say(t.name+' нападает!');if(Attributes.initiative(S))say('Интуиция: ты замечаешь выпад и действуешь первым.');else enemyTurn(true);}
 else if(initiator==='tagrelay')say('Пошаговая схватка. После предупреждения уходи с красных клеток; корпус уязвим после удара.');
 else if(initiator==='sokol')say('В бою несколько целей. Коснись противника или выбери его в журнале.');
 else if(initiator==='east')say('Пошаговая схватка. Начинаешь ты.');
 else if(initiator==='house74')say(Hound74.active(S)?'Пошаговая схватка на площадке. Шорох поможет, если успеет подойти.':'Пошаговая схватка на площадке.');
 else if(initiator==='scene')say('Начался пошаговый бой. Следи за полом, когда Шлагбаум заряжает удар.');
 else if(initiator==='road')say(Apex33.spec(t.id)?'Сильный мутант. Ближний зелёный выход ведёт назад. Дальний — вперёд по маршруту.':'Пошаговая встреча. Веди бой или трать ОД, чтобы отойти к зелёному проходу.');
 else say('Ты нападаешь первым. Начался пошаговый бой.');
 const a=S.enemy?.support31;if(a)say(a.side==='ally'?a.name+' помогает тебе из укрытия.':a.name+' поддерживает противника.');
 Soundscape.emit('alert',.78);
}
const cashBodyPoints43=()=>Object.keys(Economy43.pockets).flatMap(e=>{
 const a='body-'+e,b=Loot27.definition(S,a);return b&&b.zone===S.zone&&S.flags[a]&&Economy43.pile(S,a,b)?[{a,n:b.title,x:b.x,y:b.y,corpse:true}]:[];
});
const cashPile43=id=>Economy43.pile(S,id,Loot27.definition(S,id));
const cashAvailable43=id=>Cache.available(S,id)||Cache.accessible(S,id)&&cashPile43(id)>0;
function questMoney43(id,n){const q=Economy43.award(S,id,n);if(q)say('Награда: '+Economy43.money(q)+'.');}
const lootAt=()=>typeof inTalk==='string'&&inTalk.startsWith('loot:')?inTalk.slice(5):null;
function inCacheRange(id){
 const p=POI[S.zone].find(o=>o.a===id)||Sokol41.at(S,id)||Depots49.points(S).find(o=>o.a===id)||Loot27.points(S).find(o=>o.a===id)||cashBodyPoints43().find(o=>o.a===id);
 return !!p&&(point(S.x,S.y,p)||(p.corpse||id.startsWith('depot49-')||!isTile(p.x,p.y))&&dist(S,p)===1)&&!motion;
}
function openStash(id){
 if(pendingStash?.id===id||!inCacheRange(id))return;
 const wasOpen=!!S.caches[id];
 const r=Cache.open(S,id);if(!S.hp||S.enemy||S.onMap||(!r&&!cashAvailable43(id)))return;
 if(r)Economy43.openCache(S,id,!wasOpen);
 tab='story';drawerOpen=false;compareKey=null;inTalk=false;
 lootPick=Object.keys(S.caches[id]?.stock||{})[0];
 sceneCue(id,'loot',{label:'Запасы осмотрены',wasOpen});
 if(Visuals.reduced.matches||Loot27.definition(S,id))inTalk='loot:'+id;
 else pendingStash={id,due:performance.now()+(wasOpen?250:575)};
}
function tickStash(now){
 if(!pendingStash||now<pendingStash.due)return;
 const {id}=pendingStash;pendingStash=null;
 if(S.enemy||S.onMap||!S.hp||!inCacheRange(id)||!cashAvailable43(id))return;
 inTalk='loot:'+id;queueMicrotask(render);
}
function takeStash(key,whole=false){
 const id=lootAt();
 if(compareKey||!id||!inCacheRange(id)||!S.hp||S.enemy||S.onMap||!Cache.accessible(S,id))return;
 let rub=0;if(key==='cash43'||key==='all')rub=Economy43.take(S,id,Loot27.definition(S,id));
 if(rub)say('В кошелёк: '+Economy43.money(rub)+'.');
 if(key==='cash43')return;
 const before={...S.caches[id]?.stock};
 const r=Cache.take(S,id,key,whole);
 if(r?.drained&&id.startsWith('stash28-'))Secrets28.claim(S.secrets28,id.slice(8),{defeated:S.road25?.cleared?['roadraider']:[]});
 if(!r)return;
 for(const [k,n] of Object.entries(r.got)){
  if(!Gear49.isGear(k)){get(k,n);continue;}
  Gear49.sync(S);
  for(let i=0;i<n;i++){
   const roll=sourceGear49(id,k,before[k]||n,i);
   get(k,1);
   if(!Gear49.receive(S,k,roll))S.inventory[k]--;
   if(gun(k))Arsenal22.set(S,k,Gear49.getLoaded(S,k));
  }
 }
 if(r.xp)xp(r.xp);
 if(!S.caches[id].stock[lootPick])lootPick=Object.keys(S.caches[id].stock)[0]||null;
 say('Забрано: '+Object.entries(r.got).map(([k,n])=>items[k].name+(n>1?' ×'+n:'')).join(', ')+'.');
 Soundscape.action('coat','wear');
}
function chooseComparison(k){
 if(!S.hp||S.onMap||!items[k]?.slot)return;
 const id=lootAt();
 if(id){
  if(!inCacheRange(id)||!S.caches[id]?.stock[k])return;
 }else if(tab!=='pack'||!S.inventory[k])return;
 compareKey=k;
}

function interact(a){
 if(S.hp<=0||S.enemy)return;
 if(Cache.definition(S,a))return openStash(a);
 switch(a){
  case 'plaque':if(!S.flags.plaque){S.flags.plaque=true;xp(3);say('На афише три последних рейса перечёркнуты. Рукой вписали: «Уходите вниз, не к путям».')}return;
  case 'mosaic':if(!S.flags.mosaic){S.flags.mosaic=true;xp(3);say('Под отбитой мозаикой мелом отмечено: «Вода → служебные». След живого человека.')}return;
  case 'cat':if(S.flags.cat)return say('Кот забрался выше по балкам, но больше не шипит.');if(!S.inventory.bread)return say('Кот пятится на ржавую балку. Возможно, его стоит приманить хлебом.');inTalk='cat';return;
  case 'catfeed':if(!S.flags.cat&&S.inventory.bread){S.inventory.bread--;S.flags.cat=true;get('water');xp(8);say('Кот отступает к краю платформы. Под доской, теперь открытой, лежит ещё одна бутылка воды.')}inTalk=false;return;
  case 'catback':inTalk=false;return;
  case 'vera':
   if(S.zone!=='prospekt')return;
   if(!S.flags.veraBrief)say('Вера просит сохранить тепло в лазарете.');
   S.flags.veraBrief=true;inTalk='vera';npcReply='';return;
  case 'denis':
   if(S.zone!=='prospekt')return;
   if(!S.flags.denisBrief)say('Денис ждёт троих путников и просит не выключать эфир.');
   S.flags.denisBrief=true;inTalk='denis';npcReply='';return;
  case 'dismiss':inTalk=false;npcReply='';return;
  case 'circuit':
   if(S.zone!=='prospekt'||!S.flags.denisBrief||S.flags.circuit)return;
   S.flags.circuit=true;inTalk='denis';npcReply='denis_circuit';say('Денис отдаёт схему резервного блока. Её можно сверить с пультом.');return;
  case 'frieze':
   if(S.zone==='prospekt'&&!S.flags.frieze){S.flags.frieze=true;xp(3);say('Под фризом с керамическими листьями углём написано: «Лазарет. Заходи, если замёрз».');}return;
  case 'reserve':
   if(S.zone==='post'&&!S.flags.reserve){S.flags.reserve=true;xp(4);say('В глубине шкафа нашёлся целый резервный блок. Маркировку почти стёрло.');}return;
  case 'switchgear':
   if(S.zone==='post'&&Chapter.ready(S)){inTalk='switchgear';say('На пульте два индикатора: лазарет и связь.');}return;
  case 'ira':
   inTalk=inTalk==='ira'?false:'ira';npcReply='';
   if(inTalk==='ira'&&S.zone==='station'&&Moscow29.give(S)){
    npcReply='ira_moscowmap';say('Ира отдаёт «Всю карту Москвы». Разведан только наш район, дальше сам.');
   }
   if(inTalk==='ira'&&S.zone==='station'&&!S.flags.valve){
    const first=Film42.ira(S);if(first){npcReply=first.voice;say(first.log);}
   }
   return;
  case 'favor':S.flags.ira=true;inTalk='ira';npcReply='ira_key';say('Ира отдала ключ от служебного коридора: «Если вода пойдёт, спустятся дети».');return;
  case 'gift':if(S.inventory.water>0&&!S.flags.gift){S.inventory.water--;S.flags.gift=true;S.flags.ira=true;get('rag',2);xp(10);say('Ты делишься водой. Ира даёт ключ и две перевязи.');inTalk='ira';npcReply='ira_gift'}return;
  case 'lev':
  if(meetLev()&&S.yardDeal!=='won'){talkNode='intro';talkReply='';talkVoice='';inTalk='lev';}return;
  case 'waybill':if(!S.flags.waybill){S.flags.waybill=true;xp(3);say('В накладной: «Поезд отменён. Обратный путь к площади через западные ворота».');}return;
  case 'pump':if(S.flags.rat){if(!S.flags.valve){S.flags.valve=true;xp(15);say('Вентиль поддаётся. Вода снова идёт к вестибюлю. Включилась релейная.');}return}
   return say('Крыса перекрывает доступ к вентилю.');
  case 'radio':S.flags.radio=true;inTalk='radio';say('Из динамика: «'+SpeechBank.radio_prospekt.text.replace(/\.$/,'')+'».');return;
  case 'reply':if(S.zone!=='relay'||!S.flags.radio||S.ending)return;S.ending='Ответившие';inTalk=false;say('Ты передаёшь частоту Ире. Станции теперь знают друг о друге.');Film42.checkpoint(S,'relay','answer');return;
  case 'silent':if(S.zone!=='relay'||!S.flags.radio||S.ending)return;S.ending='Тишина';inTalk=false;say('Ты записываешь частоту, но оставляешь эфир пустым. Пока.');Film42.checkpoint(S,'relay','quiet');return;
 }
}
const dist=(a,b)=>Math.abs(a.x-b.x)+Math.abs(a.y-b.y);
const lineTo=e=>e?Tactics.tile(S,e,terrain()):null;
const currentAttack=(key='body',aimed=false)=>Combat.describe(S,key,aimed,lineTo(S.enemy));
const movementCost=()=>Tactics.moveCost(S.stance);
function chooseYard(k){
 if(!meetLev()||inTalk!=='lev'||S.enemy||!S.hp||dist(S,{x:6,y:2})!==1)return;
 const r=YardTalk.choose(S,talkNode,k);
 if(!r)return;
 if(r.next){talkNode=r.next;talkReply='';talkVoice='';sceneCue('lev','talk');return;}
 if(r.log)say(r.log);
 if(r.outcome==='retreat'){inTalk=false;drawerOpen=false;return;}
 if(r.outcome==='fight'){
  stopMove();NpcVoice.endScene();inTalk=false;drawerOpen=false;aim=false;tab='story';S.stance='stand';
  S.enemy=Loot27.seed(S,{id:'lev',name:'Дозорный Лев',x:6,y:2,hp:21,max:21,conditions:{},round:1,stance:'stand'});
  S.ap=Combat.maxAP(S);
  Soundscape.emit('alert',.78);say('Начался пошаговый бой. Дозорный использует дистанцию и укрытия.');return;
 }
 if(r.outcome==='document'||r.outcome==='trade'){
  if(r.cost)S.inventory[r.cost]--;
  S.yardDeal=r.outcome;talkNode='intro';talkReply=r.line||'';talkVoice=r.voice||'';xp(12);sceneCue('lev',r.cost?'give':'talk',r.cost?{item:r.cost,label:'Перевязь передана'}:{label:'Дозорный отходит'});
 }
}
function reloadPistol(){
 const w=gun();if(!w||!S.hp||mag()>=w.capacity||!stock())return;
 if(S.enemy&&S.ap<2)return say('Для перезарядки нужны 2 ОД.');
 const loaded=Arsenal22.reload(S);if(!loaded)return;
 if(S.enemy)S.ap-=2;
 sceneCue('pistol','use',{item:w.ammo,label:'Перезарядка'});
 say('Перезарядка: '+mag()+'/'+w.capacity+', в запасе '+stock()+'.');
}
function changeStance(){
 if(!humanEnemy(S.enemy)||S.ap<1)return;
 S.ap--;S.stance=S.stance==='crouch'?'stand':'crouch';aim=false;
 say(S.stance==='crouch'?'Низкая стойка: точнее выстрел и труднее попасть по тебе. Шаг стоит 2 ОД.':'Стоя: шаг снова стоит 1 ОД.');
 requestPaint();
}
function shove(){
 const e=S.enemy;
 if(!e||!S.hp||S.ap<2||dist(S,e)!==1||e.conditions.offBalance)return;
 const p={x:e.x+(e.x-S.x),y:e.y+(e.y-S.y)},at=performance.now();
 const travelDelay=turnAnim?Math.max(0,turnAnim.at+(turnAnim.ms||105*turnAnim.steps.length)-at):0;
 S.ap-=2;e.conditions.offBalance=true;aim=false;
 Visuals.battle('hero',at,e,S,{hit:true,shove:true},travelDelay);
 if(step52(e.x,e.y,p.x,p.y)){enemyAnim={from:[e.x,e.y],steps:[[p.x,p.y]],at:at+travelDelay+175};e.x=p.x;e.y=p.y;say('Толчок: противник отступает на клетку и теряет равновесие.');}
 else say('Толчок: противник упирается в препятствие и теряет равновесие.');
 requestPaint();
}
function walk(x,y){if(S.hp<=0||!isTile(x,y)||S.road25?.exitPending||S.enemy&&turnAnim)return;if(!S.enemy){moveFree(x,y);return}
 if(x===S.enemy.x&&y===S.enemy.y){toggleAim();return;}
 let path=route(S,{x,y},S.enemy);
 if(!path?.length)return;
 const exit=roadOn()?path.findIndex(([i,j])=>!!roadGateAt(i,j)):-1;
 if(exit>=0){path=path.slice(0,exit+1);[x,y]=path.at(-1);}
 const cost=path.length*movementCost();if(cost>S.ap)return say('До клетки '+cost+' ОД. Осталось '+S.ap+'.');
 const from=[S.x,S.y];S.x=x;S.y=y;S.ap-=cost;aim=false;
 const mode=S.stance==='crouch'?'crouch':'tactical',rail=Locomotion53.path(from,path,iso,mode,liveAxis58(heroFace57,facing));
 turnAnim={from,steps:path,at:performance.now(),rail,mode,ms:rail.total/Locomotion53.speeds[mode]*1000};
 if(exit>=0)S.road25.exitPending=true;requestPaint();
}
function approach(){
 if(!S.enemy||S.ap<movementCost())return;const e=S.enemy;
 if(dist(e,S)===1)return;
 const paths=dirs.map(([dx,dy])=>route(S,{x:e.x+dx,y:e.y+dy},e)).filter(p=>p?.length).sort((a,b)=>a.length-b.length);
 if(!paths.length)return say('Нет свободного пути.');
 const [x,y]=paths[0][0];walk(x,y);
}
function toggleAim(){
 if(!S.enemy||S.hp<=0)return;
 if(aim){aim=false;return;}
 const a=currentAttack('body',true),line=lineTo(S.enemy);
 if(a.w.ranged?(!a.chance||!mag()):dist(S,S.enemy)>1)return say(a.w.ranged?(!mag()?'Сначала перезаряди оружие.':line.blocked?'Цель за сплошным препятствием.':'Цель вне дальности.'):'Для удара нужно подойти на одну клетку.');
 if(S.ap<a.ap)return say('Для прицельного удара не хватает ОД.');
 tab='story';aim=true;drawerOpen=true;
}
const effectText={maul:'Укус слабеет',limp:'Крыса хромает',stagger:'Крыса оглушена',blind:'Точность крысы падает',staggerTurns:'Противник оглушён',offBalance:'Нарушено равновесие'};
function xp(n){
 const before=Combat.level(S.xp),oldHP=Combat.maxHP(S),fund=Progression.bank(S);
 S.xp+=n;
 const after=Combat.level(S.xp);
 if(after>before){
  Progression.grant(S,fund,before,after);
  const added=Combat.maxHP(S)-oldHP,gained=Progression.bank(S)-fund,attrs=Attributes.milestones(after)-Attributes.milestones(before);
  S.hp=Math.min(Combat.maxHP(S),S.hp+added);
  S.lastGain={lv:after,hp:added,skills:gained,perks:after-before,attrs};
  S.levelNotice=after;
  say('Уровень '+after+'! +'+added+' ОЗ, +'+gained+' очк. навыков, +'+(after-before)+' жетон'+(attrs?', +'+attrs+' очк. характеристик':'')+'. Открой «Герой».');
 }
}
function attack(zone='body',aimed=false){
 const e=S.enemy;if(!e||S.hp<=0||aimed&&!aim)return;
 const weapon=gun(),range=!!weapon,line=lineTo(e),ammo=range&&weapon.burst&&!aimed?weapon.burst:1;
 if(range){
  if(mag()<ammo)return say(weapon.burst?'Для очереди не хватает зарядов. Перезаряди или сделай прицельный одиночный выстрел.':'Нет зарядов. Перезаряди оружие.');
  if(line.blocked)return say('Линию огня перекрывает препятствие.');
  if(line.distance>reachGun())return say('Цель за пределами дальности.');
 }else if(dist(S,e)>1)return say('Подойди вплотную: удар действует на одну клетку.');
 const r=Combat.strike(S,zone,aimed,Math.random,line);
 if(!r)return say('Для атаки не хватает ОД.');
 aim=false;S.ap-=r.ap;if(range)Arsenal22.set(S,S.hand,mag()-ammo);
 const at=performance.now(), delay=turnAnim?Math.max(0,turnAnim.at+(turnAnim.ms||105*turnAnim.steps.length)-at):0;
 const lethal=r.hit&&r.damage>=e.hp;
 if(lethal&&!Sokol41.enemy(e))Corpse27.record(S,e,Math.sign(iso(e.x,e.y)[0]-iso(S.x,S.y)[0])||((e.x+e.y)%2?-1:1));
 Visuals.battle('hero',at,e,S,{hit:r.hit,damage:r.damage,critical:r.critical,dead:lethal,knife:S.hand==='knife',ranged:range,laser:!!weapon?.laser,crouched:S.stance==='crouch'},delay);requestPaint();
 if(!r.hit)return say((range?'Выстрел':aimed?'Прицельный удар':'Быстрый удар')+': промах.');
 const beforePhase=e.id==='watcher'?Boss24.phase(e).id:null;
 const stable40=e.id==='redtower40'&&e.hp>Math.ceil(e.max/2);
 e.hp=Math.max(0,e.hp-r.damage);
 if(stable40&&e.hp&&e.hp<=Math.ceil(e.max/2))say('Блок Шлагбаума треснул. Теперь он быстрее и метит соседние клетки.');
 if(beforePhase===1&&e.hp&&Boss24.phase(e).id===2)say('Кора треснула. Садовник стал быстрее, шов открыт.');
 const dropped=!range&&e.hp>0&&Progression.knockout(S,e);
 if(dropped)e.conditions.staggerTurns=2;
 if(r.effect==='stagger'){if(!e.conditions.staggerTurns)e.conditions.stagger=true;}
 else if(r.effect)e.conditions[r.effect]=true;
 say((aimed?r.t.label+': ':range?'Выстрел: ':'Быстрый удар: ')+r.damage+' урона'+(r.critical?' · критический удар':'')+(r.effect?' · '+(humanEnemy(e)||Fauna22.entries[e.id]||Contacts31.entry(e.id)||Apex33.spec(e.id)?({maul:'ослаблена атака',limp:'ограничено движение',stagger:'пропустит ход',blind:'снижена точность'}[r.effect]):effectText[r.effect]):'')+'.');
 if(dropped)say('Силач: противник оглушён на два своих хода.');
 if(!e.hp)finishBattle(e);
}
function finishBattle(e){
 if(!e.hp){S.enemy=null;S.stance='stand';
  if(e.id==='house-rat74'){S.house74??={};if(!S.house74.foeDown){S.house74.foeDown=true;S.flags.house74FoeDown=true;xp(12);say('Крыса больше не шевелится. Лестница свободна.');}return;}
  if(e.id===TagRisk51.foe){tgVictory51(e);return;}
  if(Sokol41.enemy(e)){const r=Sokol41.defeat(S,e);if(r){if(r.next)S.enemy=Loot27.seed(S,r.next);if(r.xp)xp(r.xp);say(r.log);}return;}
  if(e.id==='redtower40'){
   const v=Red40.victory(S,e);if(v){Campaign24.recordBoss(S,v.boss);xp(v.xp);say(v.log);}return;
  }
  if(Contacts31.entry(e.id)){const v=Medved31.victory(S,e);if(v){xp(v.xp);say(v.log);if(Contacts31.machine(e.id)){S.parts+=e.id==='sentinel31'?2:1;say('Сняты рабочие детали с повреждённого корпуса.');}}return;}
  const bodyLoot=Loot27.record(S,e);if(bodyLoot){Economy43.markBody(S,Loot27.definition(S,bodyLoot));say('С поверженного противника можно снять снаряжение.');}
  if(e.id==='eastcopper43'){const r=East43.victory(S,e);if(r){xp(r.xp);say(r.log);}return;}
  if(e.id==='stationmerc'){const v=Babush27.victory(S,e);if(v){xp(v.xp);say(v.log);}return;}
  if(roadOn()&&roadEnemy(e)){
   if(!S.road25.cleared){
    S.road25.cleared=true;
    const foe=RoadScene25.types[S.road25.type].foe;
    xp(foe.xp);
    say(Apex33.spec(e.id)?foe.name+' повержен. Теперь можно идти дальше.':e.id==='roadraider'?'Мародёр повержен. Можно осмотреть его снаряжение или продолжить путь.':'Слепень повержен. Теперь можно идти дальше.');
   }
   return;
  }
  if(e.id==='watcher'){
   if(!S.flags.watcher){S.flags.watcher=true;Campaign24.recordBoss(S,'watcher');xp(Boss24.definition.xp);say('Садовник повержен. Теперь можно забрать ведомость из дальнего щита.');}
   return;
  }
  if(e.id==='lev'){S.yardDeal='won';xp(12);say('Дозорный роняет оружие; проход к складу открыт.');return;}
  const custom=depotThreats.find(t=>t.id===e.id);if(custom){S.flags[custom.flag]=true;xp(custom.xp);say(custom.name+' повержен. Теперь эта часть двора безопаснее.');return;}
  const yard=e.id==='yard';S.flags[yard?'yardrat':'rat']=true;if(!yard)Campaign24.recordBoss(S,'pump');xp(yard?14:22);say(yard?(S.ending?'Шум стих. Из-за вагона выходит дозорный: с ним можно поговорить.':'Во дворе снова тихо.'):'Крыса повержена. У насоса нашлась запечатанная бутылка. Теперь можно открыть вентиль.');}
}
function enemyTurn(opening=false){
 const e=S.enemy;if(!e||S.hp<=0||S.road25?.exitPending||roadOn()&&turnAnim)return;
 aim=false;
 if(!opening&&houndAssist74(e))return;
 const guard=opening?0:S.ap, human=humanEnemy(e), off=!!e.conditions.offBalance;
 delete e.conditions.offBalance;if(e.support31)delete e.support31.brace;
 const stopped33=()=>{if(e.apex?.warning){e.apex.warning=null;e.apex.stage='recover';e.apex.remaining=1;}};
 if(e.conditions.staggerTurns>0){stopped33();delete e.warning31;e.conditions.staggerTurns--;if(!e.conditions.staggerTurns)delete e.conditions.staggerTurns;say('Противник оглушён и пропускает ход.');}
 else if(e.conditions.stagger){stopped33();delete e.warning31;delete e.conditions.stagger;say('Противник оглушён и пропускает ход.');}
 else if(e.id==='watcher')gardenBossTurn(e);
 else if(Apex33.spec(e.id))apexTurn33(e,off);
 else if(Contacts31.entry(e.id))nearContactTurn31(e,guard,off);
 else if(human){
  const label=e.id==='roadraider'?'Мародёр':e.id==='lev'?'Лев':e.name;
  Loot27.seed(S,e);const profile=e.loadout.gear49?.[e.loadout.weapon];
  const w=Arsenal22.get(e.loadout.weapon),empty=!e.loadout.loaded&&!e.loadout.reserve,reach=empty?1:w.range;
  const before=Tactics.tile(e,S,terrain()),options=dirs.map(([dx,dy])=>({x:e.x+dx,y:e.y+dy})).filter(p=>step52(e.x,e.y,p.x,p.y)&&!point(p.x,p.y,S));
  const next=(!before.blocked&&before.distance<=reach&&(!before.cover&&before.distance>1||e.conditions.limp||off))?null:Tactics.chooseStep(e,S,options,terrain());
  const at=performance.now();
  let moveMs=0;
  if(next){
   const from=[e.x,e.y],steps=[[next.x,next.y]];
   const mode=e.conditions.limp||off?'tired':empty&&before.distance>2?'run':e.stance==='crouch'?'crouch':'tactical';
   const rail=Locomotion53.path(from,steps,iso,mode,liveAxis58(enemyFace57.get(e),Math.sign(iso(S.x,S.y)[0]-iso(...from)[0])||1));
   moveMs=rail.total/Locomotion53.speeds[mode]*1000;
   enemyAnim={from,steps,at,rail,mode,ms:moveMs};e.x=next.x;e.y=next.y;
   say(label+' меняет позицию'+(before.blocked?': мешает преграда.':'.'));
  }
  const line=Tactics.tile(e,S,terrain()),accuracy=Arsenal22.shot(76-guard*3-Attributes.dodge(S)-(off?20:0)+(profile?.accuracy||0)-(e.conditions.blind?30:0)+Daylight47.ranged(S,line.distance),line,e.stance,S.stance,reach);
  if(Loot27.reload(e))say(label+' тратит ход на перезарядку.');
  else if(empty&&line.distance===1){
   const dmg=Math.max(1,3-bodyArmor());S.hp=Math.max(0,S.hp-dmg);
   say(label+' бьёт прикладом: −'+dmg+' ОЗ.');
   Visuals.battle('rat',at,e,S,{hit:true,damage:dmg,dead:!S.hp},moveMs);requestPaint();
  }else if(accuracy&&Loot27.fire(e)){
   const hit=Math.random()*100<accuracy, damage=hit?Math.max(1,(e.id==='roadraider'?6:5)+Math.max(-1,Math.min(profile?.damage||0,3))-bodyArmor()-(e.conditions.maul?2:0)):0;
   S.hp=Math.max(0,S.hp-damage);
   say(hit?label+' попадает: −'+damage+' ОЗ.':line.cover?label+' промахивается. Укрытие снижает точность.':'Выстрел проходит мимо.');
   Visuals.battle('rat',at,e,S,{hit,damage,dead:!S.hp,ranged:true},moveMs);requestPaint();
  }else if(!next)say(label+' не видит цели и остаётся за укрытием.');
 }else{
  const path=dirs.map(([dx,dy])=>route(e,{x:S.x+dx,y:S.y+dy},S)).filter(p=>p!==null).sort((a,b)=>a.length-b.length)[0];
  const fauna=e.id==='roadbeast'?RoadScene25.types.beast.foe:Fauna22.entries[e.id];
  if(dist(e,S)>1&&path?.length){const steps=path.slice(0,e.conditions.limp?1:(fauna?.speed||2));enemyAnim={from:[e.x,e.y],steps,at:performance.now()};[e.x,e.y]=steps.at(-1);}
  if(dist(e,S)===1){
   const accuracy=Math.min(95,Math.max(10,(fauna?.accuracy||82)-guard*6-(off?20:0)-(e.conditions.blind?36:0)-Progression.value(S,'grit')*3-Attributes.dodge(S)));
   const at=performance.now(), delay=enemyAnim?Math.max(0,enemyAnim.at+105*enemyAnim.steps.length-at):0;
   if(Math.random()*100<accuracy){
    const hit=Math.max(1,(fauna?.damage||4)+Math.floor(Math.random()*2)-bodyArmor()-(e.conditions.maul?2:0)-Progression.value(S,'grit'));
    S.hp=Math.max(0,S.hp-hit);say((fauna?fauna.name+' задевает тебя':'Крыса кусает тебя')+': −'+hit+' ОЗ.');
    Visuals.battle('rat',at,e,S,{hit:true,damage:hit,dead:!S.hp},delay);
   }else{say((fauna?fauna.name+' не попал.':'Крыса промахнулась.')+(guard?' Неиспользованные ОД помогают уклониться.':''));Visuals.battle('rat',at,e,S,{hit:false},delay);}
   requestPaint();
  }else say((fauna?.name||'Крыса')+' сокращает дистанцию.');
 }
 if(!opening&&S.hp&&e.support31){
  const before=e.hp;
  const r=Contacts31.aid(e,S,(a,b)=>Tactics.tile(a,b,terrain()));
  if(r){
   supportFx31={actor:r.actor,enemy:{x:e.x,y:e.y},zone:S.zone,at:performance.now()};
   Soundscape.emit('switch',.63);say(r.log);
   if(before&&!e.hp){Corpse27.record(S,e,Math.sign(iso(e.x,e.y)[0]-iso(r.actor.x,r.actor.y)[0])||1);finishBattle(e);}
   requestPaint();
  }
 }
 if(!opening&&S.hp&&Sokol41.enemy(e))sokSecondary41(e,guard);
 if(!opening){e.round++;S.minute+=1;syncLife47();}if(S.hp<=0)say('Ты падаешь. Можно начать пролог заново.');else S.ap=Combat.maxAP(S);
}
function apexTurn33(e,off){
 const sight=Tactics.tile(e,S,terrain()),at=performance.now();
 const r=Apex33.step(e,S,{covered:sight.blocked});e.apex=r.enemy.apex;
 if(r.event==='warning'){say(e.name+' готовит тяжёлый удар. Уйди с отмеченных клеток.');Soundscape.emit('alert',.62);}
 else if(r.event==='recover')say(e.name+' приходит в себя. Броня корпуса раскрыта.');
 else if(r.event==='dodged')say('Ты ушёл из-под тяжёлого удара.');
 else if(r.event==='blocked')say('Сплошная преграда приняла удар.');
 else if(r.event==='slam'||r.event==='strike'){
  const dmg=e.id===TagRisk51.foe?TagRisk51.hit(S,r.damage):Math.max(1,r.damage-bodyArmor()-Progression.value(S,'grit'));
  S.hp=Math.max(0,S.hp-dmg);say(e.name+' '+(r.event==='slam'?'обрушивает тяжёлый удар':'атакует')+': −'+dmg+' ОЗ.');
  Visuals.battle('rat',at,e,S,{hit:true,damage:dmg,dead:!S.hp});
 }else if(r.speed>0){
  const paths=dirs.map(([dx,dy])=>route(e,{x:S.x+dx,y:S.y+dy},S)).filter(s=>s?.length).sort((a,b)=>a.length-b.length);
  if(paths.length){const steps=paths[0].slice(0,off?1:r.speed);enemyAnim={from:[e.x,e.y],steps,at};[e.x,e.y]=steps.at(-1);say(e.name+' приближается.');}
 }
 requestPaint();
}
function nearContactTurn31(e,guard,off){
 const at=performance.now(),from=[e.x,e.y];
 const r=Contacts31.turn(e,S,{line:(a,b)=>Tactics.tile(a,b,terrain()),
  path:(a,p)=>dirs.map(([dx,dy])=>route(a,{x:p.x+dx,y:p.y+dy},p)).filter(s=>s?.length).sort((a,b)=>a.length-b.length)[0]||[],
  random:Math.random,guard,off,dodge:Attributes.dodge(S),armor:bodyArmor()+Progression.value(S,'grit')});
 if(r.steps?.length)enemyAnim={from,steps:r.steps,at};
 if(r.kind==='warning'){Soundscape.emit('alert',.53);say(e.name+' готовит атаку. Уйди с подсвеченных клеток.');}
 if(r.kind==='evaded')say('Атака '+(e.id==='redtower40'?'Шлагбаума':e.id==='rover31'?'доставщика':'сторожа')+' пришлась в пустоту.');
 if(r.kind==='advance')say(e.name+' сокращает дистанцию.');
 if(r.kind==='wait')say(e.name+' не может обойти преграду.');
 if(r.kind==='attack'){
  S.hp=Math.max(0,S.hp-(r.damage||0));
  say(r.hit?e.name+' попадает: −'+r.damage+' ОЗ.':e.name+' промахивается.');
  Visuals.battle('rat',at,e,S,{hit:r.hit,damage:r.damage||0,dead:!S.hp,ranged:r.ranged},r.steps?.length*105||0);
 }
 requestPaint();
}
function gardenBossTurn(e){
 const w=e.watcher?.warning,line=Tactics.tile(e,S,terrain());
 const covered=!!w&&!point(S.x,S.y,w)&&line.blocked;
 const r=Boss24.step(e,S,{covered}),at=performance.now();
 Object.assign(e,r.enemy);
 if(r.event==='warning'){say('Садовник натянул корни. До конца хода уйди с красных клеток.');Soundscape.emit('alert',.62);requestPaint();}
 if(r.event==='recover')say('Садовник вытаскивает корни из плит. Есть ход для ответа.');
 if(r.event==='dodged'||r.event==='blocked'){say(r.event==='dodged'?'Корни пробили пустые плиты. Ты вышел из зоны удара.':'Удар остановила преграда.');Soundscape.emit('valve',.81);requestPaint();}
 if(r.event==='slam'||r.event==='strike'){
  const dmg=Math.max(1,r.damage-bodyArmor()-Progression.value(S,'grit'));
  S.hp=Math.max(0,S.hp-dmg);
  say((r.event==='slam'?'Тяжёлый удар Садовника':'Садовник цепляет корнем')+': −'+dmg+' ОЗ.');
  Visuals.battle('rat',at,e,S,{hit:true,damage:dmg,dead:!S.hp});
  requestPaint();
 }
 if(r.event==='advance'){
  const paths=dirs.map(([dx,dy])=>route(e,{x:S.x+dx,y:S.y+dy},S)).filter(p=>p?.length).sort((a,b)=>a.length-b.length);
  if(paths.length){
   const steps=paths[0].slice(0,r.speed);
   enemyAnim={from:[e.x,e.y],steps,at};[e.x,e.y]=steps.at(-1);
   say('Садовник меняет позицию между колоннами.');
  }else say('Садовник выжидает за преградой.');
  requestPaint();
 }
}
function upgrade(k){
 if(S.enemy||!Progression.canTrain(S,k))return;
 S[k]=(S[k]||0)+1;
 say('Навык повышен: '+Progression.skills[k].name+'.');
}
function pickOrigin(k){
 if(S.origin||S.enemy||!S.hp||!Progression.origins[k])return;
 S.origin=k;S.ap=Combat.maxAP(S);tab='stats';say('Выбрано происхождение: '+Progression.origins[k].name+'. Вложенные очки сохранены.');
}
function takePerk(k){
 if(S.enemy||!S.hp||!Progression.canPerk(S,k))return;
 S.perks??=[];S.perks.push(k);
 if(k==='hardy')S.hp=Math.min(Combat.maxHP(S),S.hp+4);
 if(k==='quick')S.ap=Combat.maxAP(S);
 say('Получен перк: '+Progression.perks[k].name+'.');
}
function improveKnife(){
 if(S.enemy||!S.hp||!Progression.canImprove(S))return;
 S.parts-=2;S.knifeUpgrade=true;Soundscape.action('repair');say('Складной нож улучшен: +1 к минимуму, +2 к максимуму урона.');
}
function resolveChapter(key){
 if(S.zone!=='post'||S.enemy||S.chapterResolution||inTalk!=='switchgear'||!Chapter.ready(S)||!Chapter.choices[key]||key==='both'&&!Chapter.pair(S))return;
 S.chapterResolution=key;const ending=Chapter.choices[key];sceneCue('power','operate',{label:cueLabels.power});say(ending.log);xp(ending.xp);
}
function reportChapter(){
 if(S.zone!=='prospekt'||!S.chapterResolution||S.flags.chapterReport||inTalk!=='vera')return;
 S.flags.chapterReport=true;npcReply='vera_reward';for(const k of Chapter.choices[S.chapterResolution].reward)get(k);
 sceneCue('report','give',{item:'rag',label:'Припасы получены'});say('Вера отдаёт часть припасов из лазарета. Глава «Два огня» завершена.');questMoney43('two-lights',8);
}
function chapterGoal(){
 if(S.flags.chapterReport)return S.vdnhOutcome?'Глава «'+Chapter21.title+'» завершена.':'Глава «Два огня» завершена. Иди к проходу на Калужско-Рижскую, дальше на ВДНХ.';
 if(S.chapterResolution)return 'Вернись к Вере и узнай, чем всё закончилось.';
 if(!Chapter.ready(S))return 'Выслушай Веру и Дениса.';
 return 'Проверь, как распределить питание в диспетчерской.';
}
function startGuide46(){
 const z=S.zone;if(!StartRoute46.local(z)||S.onMap)return '';
 const gates=World.gates[z].filter(p=>p.a==='go:komvest'||p.a==='go:komkazan');
 const notice=z==='komkazan'&&!StartRoute46.returnAllowed(S)?'<p>Боковой переход закрыт. Через северный вестибюль пройти можно.</p>':'';
 return '<aside class="start46-guide"><b>КАК ПРОЙТИ</b><p>'+StartRoute46.overview[z]+'</p>'+notice+(gates.length?A(gates.map(p=>B(p.n,p.a,'exit-local',!eligible(p)))):'')+'</aside>';
}
function startJournal46(){
 const status=q=>q.done?'Готово':q.started?'В работе':'Можно взять';
 const jobs=StartJobs46.goals(S).map(q=>'<div class="start46-job'+(q.done?' done':'')+'"><small>'+status(q)+'</small><b>'+q.title+'</b><p>'+q.text+'</p></div>').join('');
 const leads=Object.entries(StartJobs46.leads).filter(([id])=>S.startJobs46?.leads[id]).map(([,line])=>'<p>› '+line+'</p>').join('');
 return '<section class="start46-card"><span class="tag">РАЙОН ТРЁХ ВОКЗАЛОВ</span><h3>Первые поручения</h3><p>Все три истории можно оставить на потом. Ни одна не закрывает основной спуск.</p>'+jobs+(leads?'<b>Из разговоров</b>'+leads:'')+'</section>'+A([B('К цели','act:dismiss'),B('Истории дороги','enc42:journal')]);
}
function startPanel46(id){
 const p=StartLocal46.screen(S,id);if(!p)return '';
 const voice=id==='start46-event'?'start46_evt_'+StartEvents46.current(S)?.id:id==='startclaim'?(StartJobs46.effects(S).baggage==='rack'?'start46_nina_rack':StartJobs46.effects(S).baggage==='returned'?'start46_nina_home':'start46_nina'):id==='startira'?(S.startJobs46?.flags.medicine?'start46_ira_med':'start46_ira'):id==='startvera'&&S.startJobs46?.flags.medicine?'start46_vera':null;
 const line=voice&&SpeechBank[voice]?.text;
 return '<section class="start46-card"'+(line?' data-speech="'+voice+'"':'')+'><span class="tag">'+p.tag+'</span><h3>'+p.title+'</h3><p>'+p.text+'</p>'+(line?'<small>«'+line+'»</small>':'')+'</section>'+(line?voiceButton():'')+A(p.choices.map(o=>B(o.name,o.action,o.style||'')));
}
function goal(){
 if(House74.active(S.zone))return Story74.goal(S);
 if(TagWorld51.active(S.zone))return tgHint51();
 if(KurskWorld50.active(S.zone))return ksQuest50().completed?'Курская запомнила твой выбор. Осмотри двор и поговори с жителями.':'Сверь доску на площади и ведомость во дворе. Ника ждёт на Кольцевой.';
 if(S.zone==='mir-passage')return 'Пройди к оранжевой платформе. Пассажирский переход открыт.';
 if(S.zone==='mir-orange')return Chapter21.canEnter(S)?'На север ведёт перегон через Рижскую и Алексеевскую. На поверхность можно выйти через садовый двор.':'Перегон на ВДНХ откроется после отчёта дежурным на Кольцевой. Садовый двор доступен.';
 if(S.zone==='mir-garden')return Prospect48.effects(S).shortcutOpen?'Открыта короткая дверь к вестибюлю.':'Осмотрись во дворе. Главный спуск на оранжевую линию открыт.';
 if(S.zone==='kitay48-street')return 'Спустись по лестнице у двух цветных полос.';
 if(S.zone==='kitay48-platform')return 'Иди к Рыночным воротам или возвращайся к Тургеневской.';
 if(S.zone==='kitay48-market')return 'Торговый ряд открыт. Ночной квартал за отдельной дверью.';
 if(S.zone==='kitay48-lantern')return 'Здесь всё по желанию. Выход в Рыночные ворота всегда открыт.';
 if(S.zone==='komvest')return 'Спустись по северному эскалатору на Кольцевую.';if(S.zone==='komkazan')return StartRoute46.returnAllowed(S)?'Открыт боковой переход к Кольцевой.':'Боковой проход закрыт. В метро можно попасть через общий вестибюль.';if(Rok45.active(S.zone))return Rok45.goal(S);if(Cherk44.active(S.zone))return Cherk44.goal(S);if(East43.active(S.zone))return East43.goal(S);if(Sokol41.active(S.zone))return Sokol41.goal(S);if(Red40.active(S.zone))return Red40.objective(S);if(Hub34.active(S.zone))return Hub34.tip(S);if(S.zone==='sukha')return Sukha33.goal(S)||'Найди хранительницу зала.';if(S.zone==='rizh')return Rizh32.goal(S)||'Проверь, кто дежурит на станции.';if(S.zone==='medved')return Medved31.goal(S);if(Surface30.active(S.zone)){const p=Surface30.bySurface(S.zone);return gateOpen(p.zone)?'Найди зелёный спуск или вернись на карту Москвы.':p.blocked;}if(Field27.active(S.zone))return Field27.clean(S.zone).goal(S);if(S.zone==='botanic')return Garden24.goal(S);if(S.zone==='depot')return S.depotOutcome?'Вернись на ВДНХ. Оттуда открыт путь к Ботаническому саду.':Chapter22.goal(S)||'Вернись к ВДНХ.';if(S.zone==='vdnh')return S.depotOutcome?'Открылся проход к Ботаническому саду.':S.vdnhOutcome&&!S.depotOutcome?'Найди выход в ремонтный двор ВДНХ.':Chapter21.goal(S)||'Найди выход к Проспекту Мира.';if(meetLev())return S.yardDeal?(S.flags.levcache?'Ты разобрался с запасом санпоезда.':'Осмотри склад под навесом.'):'Поговори с дежурным у вагона или обойди двор.';if(Chapter.sector(S.zone))return chapterGoal();if(S.ending)return S.flags.chapterReport?'Глава «Два огня» завершена.':'Следуй на Проспект Мира через Комсомольскую.';if(S.flags.radio)return 'Реши, отвечать ли на сигнал.';if(S.flags.valve)return 'Проверь, откуда идёт сигнал из релейной.';if(S.flags.rat)return 'Открой вентиль насоса.';if(S.flags.ira)return 'Верни воду в вестибюль.';return S.zone==='station'?'Поговори с дежурной Ирой.':'Найди припасы и зайди в общий вестибюль между вокзалами.'}
const B=(txt,act,cl='',disabled=false)=>'<button data-do="'+act+'" class="'+cl+'" '+(disabled?'disabled':'')+'>'+txt+'</button>';
const A=(arr)=>'<div class="actions">'+arr.join('')+'</div>';
const story42=()=>[B('Киноархив','film42:archive'),B('Истории района','enc42:journal')];
function combatPanel(){
 const e=S.enemy, near=dist(S,e)===1, human=humanEnemy(e), line=lineTo(e),w=currentAttack();
 const effects=human||e.id==='watcher'||e.id==='roadbeast'||Fauna22.entries[e.id]||Contacts31.entry(e.id)||Apex33.spec(e.id)?{...effectText,maul:'Ослаблена атака',limp:'Ограничено движение',stagger:'Оглушён',blind:'Снижена точность'}:effectText;
 const conditions=Object.keys(e.conditions).map(k=>k==='staggerTurns'?'Оглушён: '+e.conditions.staggerTurns+' х.':effects[k]).filter(Boolean);
 let fragment='<div class="targethead"><div class="tag">КОНТАКТ / ХОД '+e.round+'</div><h3>'+(e.name||Fauna22.entries[e.id]?.name||(human?'Дозорный Лев':World.threats[S.zone]?.name)||'Противник')+' <span>'+e.hp+'/'+e.max+' ОЗ</span></h3><div class="enemy-meter"><i style="width:'+Math.max(0,100*e.hp/e.max)+'%"></i></div></div>';
 const big33=Apex33.spec(e.id);
 if(big33){
  fragment+='<p class="boss-period"><b>'+(e.id==='apex33'?'ОЧЕНЬ ОПАСНЫЙ МУТАНТ':'СИЛЬНЫЙ МУТАНТ')+'</b> · '+big33.tells+'</p>';
  if(e.apex.warning)fragment+='<p class="boss-danger">ТЯЖЁЛЫЙ УДАР · УЙДИ С КРАСНЫХ КЛЕТОК.</p>';
  if(e.apex.stage==='recover')fragment+='<p>Мутант восстанавливается. Броня корпуса слабее, лапы открыты.</p>';
 }
 if(e.id==='watcher'){
  fragment+='<p class="boss-period"><b>Фаза '+Boss24.phase(e).id+' · '+Boss24.phase(e).name+'</b> · '+Boss24.definition.tells+'</p>';
  if(e.watcher?.warning)fragment+='<p class="boss-danger">КОРНИ НАТЯНУТЫ · Уйди с красных клеток до конца хода.</p>';
 }
 const contact31=Contacts31.entry(e.id);
 if(contact31)fragment+='<p>'+contact31.tell+'</p>';
 if(Sokol41.enemy(e))fragment+='<div class="sok-targets41">'+Sokol41.living(S).map(t=>B(t.name+' · '+t.hp+' ОЗ','soktarget:'+t.slot41,'',e.slot41===t.slot41)).join('')+'</div>';
 if(e.warning31)fragment+='<p class="boss-danger">АТАКА ГОТОВИТСЯ · Уйди с оранжевых клеток.</p>';
 if(Hound74.active(S))fragment+='<div class="tac-support31 ally"><b>Шорох</b><p>В бою Шорох слушает тебя, но до цели ему нужен проход.</p></div>';
 if(e.support31){const a=e.support31;fragment+='<div class="tac-support31 '+a.side+'"><b>'+(a.side==='ally'?'На твоей стороне':'На стороне врага')+' · '+a.name+'</b><small>'+(a.charges?'Поддержка: '+a.charges+' / 3':'Больше не может помогать')+'</small></div>';}
 if(Fauna22.entries[e.id])fragment+='<p>'+Fauna22.entries[e.id].tells+'</p>';
 if(conditions.length)fragment+='<div class="conditions">'+conditions.map(t=>'<span>'+t+'</span>').join('')+'</div>';
 if(human||w.w.ranged){
  const incoming=Tactics.tile(e,S,terrain());
  fragment+='<section class="field-read"><span><small>ДИСТАНЦИЯ</small><b>'+line.distance+' кл.</b></span><span><small>ЛИНИЯ ОГНЯ</small><b>'+(line.blocked?'Перекрыта':line.distance>reachGun()?'Вне дальности':line.cover?'Цель в укрытии':'Открыта')+'</b></span><span><small>ТВОЯ ПОЗИЦИЯ</small><b>'+(incoming.blocked?'За преградой':incoming.cover?'За ящиками':S.stance==='crouch'?'Низкая стойка':'Открыта')+'</b></span></section>';
 }
 if(!aim&&roadOn())fragment+='<p class="road-guide">'+(big33?'Ближняя зелёная полоса — отступить назад. Дальняя — продолжить путь.':'Уйти можно пошагово: доберись до зелёной полосы. Перемещение тратит ОД.')+'</p>';
 if(!aim&&e.id==='watcher')return fragment+'<p>Тяжёлый удар не зависит от удачи. Уходи с отмеченного участка, затем бей в открытый шов, пока Садовник приходит в себя.</p>';
 if(!aim)return fragment+'<p>'+ (w.w.ranged?'Укрытие снижает шанс выстрела, сплошное препятствие перекрывает его. Прицел и низкая стойка повышают точность.':near?'Быстрый удар экономит ОД. Толчок отбрасывает или сбивает равновесие. Прицельный удар может ослабить противника.':'Коснись клетки, чтобы пройти до неё. Шаг стоит '+movementCost()+' ОД.')+' Оставшиеся ОД помогают уклониться.</p>';
 const list=Object.entries(Combat.targetList(e));
 return fragment+'<div class="aimgrid"><div class="aimscope" aria-hidden="true"><img src="art/'+(human?(e.id==='roadraider'?'roadraider.webp':e.id==='stationmerc'?'stationmerc.webp':'levidle.webp'):e.id==='watcher'?'gardenwatcher.webp':big33?big33.skin+'.webp':contact31?(e.skin||contact31.skin)+'.webp':'rat.png')+'" alt="">'+list.map(([k,t],i)=>{const [x,y]=t.mark||[50,42];return '<i style="left:'+x+'%;top:'+y+'%" class="marker-'+k+'">'+(i+1)+'</i>'}).join('')+'</div><div class="aimchoices">'+list.map(([k,t],i)=>{
  const a=currentAttack(k,true);return B('<span class="aimrow"><small>'+(i+1)+'</small><b>'+t.label+'</b><strong>'+a.chance+'%</strong></span><span class="aiminfo">'+a.min+'–'+a.max+' урона · '+a.crit+'% крит. при попадании</span><span class="aimhint">'+t.info+'</span>','target:'+k,'targetbutton',(a.w.ranged?(!mag()||!a.chance):!near)||S.ap<a.ap);
 }).join('')+'</div></div>'+B('Закрыть прицел','aim','cancel-aim');
}
function openDetail(k){
 const d=detailItems().find(v=>v.id===k);if(!d||S.enemy||S.onMap)return;
 S.notes??={};
 if(!S.notes[k]){S.notes[k]=true;say('Заметка: '+d.label+'.');}
 if(['yardpack','dispatch','logbook'].includes(k)){
  S.salvaged??={};
  if(!S.salvaged[k]){S.salvaged[k]=true;S.parts=(S.parts||0)+1;say('Найдена деталь для снаряжения.');}
 }
 inTalk='detail:'+k;
}
function detailButtons(){
 if(S.enemy||!S.hp)return '';
 return '<div class="detail-links">'+detailItems().map(d=>B((S.notes?.[d.id]?'◇ ':'◆ ')+d.label,'inspect:'+d.id,'detail-link')).join('')+'</div>';
}
const heroLook=()=>S.body==='coat'?'coated':'wanderer';
const photo=()=>Creator.portrait(S.profile);
const sheetBody=()=>Creator.bodyArt(S.profile,S.body==='coat');
const mapTabs=()=>'<nav class="map-switch">'+[['maps','Локальная'],['region','Район'],['moscow','Москва'],['metro','Метро'],['campaign','Бункер']].map(([k,t])=>'<button data-tab="'+k+'" class="'+(tab===k?'active':'')+'">'+t+'</button>').join('')+'</nav>';
const white=(x,y)=>'<circle class="minime" cx="'+x+'" cy="'+y+'" r="13" fill="#e1edaf" stroke="#293c1c" stroke-width="4"/>';
function localDiagram(small=false){
 let floor='';
 const big=S.zone==='depot',fog=big&&!small,{minX,maxX,minY,maxY}=bounds();
 for(let x=minX;x<=maxX;x++)for(let y=minY;y<=maxY;y++){
  if(!isTile(x,y))continue;
  const [a,b]=iso(x,y);
  floor+='<polygon points="'+[[a,b-22],[a+49,b],[a,b+22],[a-49,b]].map(k=>k.join(',')).join(' ')+'" fill="#284030" stroke="#304839" stroke-width="'+(small?1:1.55)+'"/>';
 }
 const gates=sceneGates52[S.zone].filter(eligible).map(p=>'<polygon class="map-exit" data-gate="'+p.a+'" points="'+Gates23.outline(S.zone,gateCells(p)).map(k=>k.join(',')).join(' ')+'" fill="'+(p.kind==='world'?'#b7804b':'#75a676')+'"><title>'+p.n+'</title></polygon>').join('');
 const enemies=(S.enemy?[S.enemy]:idleThreats()).filter(e=>!big||dist(S,e)<=(Fauna22.entries[e.id]?.sight||2)+2);
 const hostile=enemies.map(e=>{const [x,y]=iso(e.x,e.y);return '<circle class="minifo" cx="'+x+'" cy="'+y+'" r="'+(big?12:10)+'" fill="#c77750"/>';}).join('');
 const labels=fog?Depot22.places.filter(p=>Depot22.found(S,p.id)).map(p=>{const [x,y]=iso(p.x,p.y);return '<g class="depot-minilabel" transform="translate('+x+' '+y+')"><rect x="-12" y="-10" width="24" height="20" rx="3"/><text y="-15" text-anchor="middle" paint-order="stroke">'+p.title+'</text></g>';}).join(''):'';
 const [x,y]=iso(S.x,S.y),cameraBox=small?'<rect class="minicam" fill="none" stroke="#dac283" stroke-width="'+(big?8:4)+'" opacity="0"/>':'';
 const pin=!small&&waypoint?'<rect transform="translate('+iso(waypoint.x,waypoint.y).join(' ')+') rotate(45)" x="-16" y="-16" width="32" height="32" stroke="#f8d69e" stroke-width="5" fill="#bd663d"/>':'';
 return '<svg data-localmap="'+(small?'mini':'full')+'" viewBox="'+fullView().join(' ')+'" role="img" aria-label="Локальная карта"><g>'+floor+'</g>'+gates+labels+cameraBox+hostile+white(x,y)+pin+'</svg>';
}
function updateMiniMarker(sx,sy){
 if(S.onMap||hudLog)return;
 const rect=q('#minimap .minicam'),big=S.zone==='depot',[bx,by,bw,bh]=fullView();
 if(rect){
  const [a,b]=[Math.max(bx,-camera.x/camera.z),Math.max(by,-camera.y/camera.z)], w=Math.max(0,Math.min(bx+bw,(view.w-camera.x)/camera.z)-a), h=Math.max(0,Math.min(by+bh,(view.h-camera.y)/camera.z)-b);
  for(const [k,v] of Object.entries({x:a,y:b,width:w,height:h,opacity:(S.zoom||big)&&w>0&&h>0?.85:0}))rect.setAttribute(k,v);
 }
 const [x,y]=iso(sx,sy);
 const m=q('#minimap .minime');if(m){m.setAttribute('cx',x);m.setAttribute('cy',y);}
 const e=S.enemy||(!big&&idleThreat()), em=q('#minimap .minifo');
 if(em&&e){const [a,b]=iso(e.x,e.y);em.setAttribute('cx',a);em.setAttribute('cy',b);}
}
const characterTabs=()=>'<nav class="map-switch character-tabs">'+[['stats','Навыки'],['attributes','Статы'],['perks','Перки'],['crew','Команда'],['origin','Происхождение']].map(([k,t])=>'<button data-tab="'+k+'" class="'+(tab===k?'active':'')+'">'+t+'</button>').join('')+'</nav>';
const shortSkills=(base)=>Object.entries(base).map(([k,n])=>Progression.skills[k].name+' '+n).join(' · ');
function originSheet(){
 const old=Progression.origins[S.origin];
 let head=old?'<h3>'+old.name+'</h3><p>Происхождение уже выбрано. Базовые навыки не расходуют очки прокачки.</p>':'<h3>Кем ты был до катастрофы?</h3><p>Выбери один раз вне боя. Уже вложенные очки, вещи и сюжет сохранятся.</p>';
 return characterTabs()+head+'<div class="origin-choices">'+Object.entries(Progression.origins).map(([k,o])=>B('<b>'+o.name+'</b><small>'+shortSkills(o.base)+'</small><small>'+o.desc+'</small>','origin:'+k,S.origin===k?'primary':'',!!S.origin||!!S.enemy)).join('')+'</div>';
}
function perkSheet(){
 const k=selectedPerk,p=Progression.perks[k],tokens=Progression.tokens(S),lv=Progression.level(S.xp);
 const skillGate=Object.entries(p.req||{}).map(([key,n])=>Progression.skills[key].name+' '+n).join(', '), altGate=Object.entries(p.alt||{}).map(([key,n])=>Attributes.defs[key].name+' '+n).join(', ');
 const rationale='Уровень '+p.level+(altGate?' · ('+skillGate+' или '+altGate+')':skillGate?' · '+skillGate:'');
 const available=Progression.canPerk(S,k)&&!S.enemy;
 const owned=Progression.has(S,k);
 const reason=owned?'Уже действует':S.enemy?'Выбирать можно вне боя':!Progression.meets(S,k)?'Условия ещё не выполнены':!tokens?'Нет свободного жетона':'Можно взять';
 return characterTabs()+'<div class="perk-head"><span>Жетоны <b>'+tokens+'</b></span><span>Уровень <b>'+lv+'</b></span><span>Детали <b>'+(S.parts||0)+'</b></span></div><div class="perk-layout"><div class="perk-grid">'+Object.entries(Progression.perks).map(([key,v])=>B('<img src="art/perk'+v.icon+'.webp" alt=""><span>'+v.name+'</span>'+(Progression.has(S,key)?'<i>✓</i>':''),'perkview:'+key,'perkcard '+(key===k?'active':''))).join('')+'</div><div class="perk-description"><div class="tag">'+reason+'</div><h3>'+p.name+'</h3><p>'+p.text+'</p><small>'+rationale+'</small>'+A([B(owned?'Активен':'Взять за 1 жетон','perk:'+k,'primary',!available),...(k==='maker'&&owned?[B(S.knifeUpgrade?'Нож улучшен':'Улучшить нож · 2 детали','craft','',!Progression.canImprove(S)||!!S.enemy)]:[])])+'</div></div>';
}
function crewSheet(){
 return characterTabs()+Story74.crew(S,B,A)+'<h3>Будущие роли в отряде</h3><p>Профили героев пока для будущих глав.</p><div class="crew-cards">'+Object.entries(Progression.crew).map(([k,v])=>'<article><img src="art/'+k+'face.webp" alt=""><div><h4>'+v.name+'</h4><small>'+v.role+'</small><p>'+shortSkills(v.base)+'</p><small>Перк по роли: '+v.potential+'</small></div></article>').join('')+'</div>';
}
function changePlayerAttribute(k,dir){
 if(S.enemy||!S.hp||!Attributes.defs[k])return;
 statDetail=k;
 if(!S.attributes){
  legacyDraft=Attributes.change(legacyDraft||Attributes.neutral(),k,dir);
  return;
 }
 if(dir!==1||!Progression.attributePoints(S)||Attributes.value(S,k)>=Attributes.max)return;
 const oldHP=Combat.maxHP(S);
 S.attributes=Attributes.clean(S.attributes);
 S.attributes[k]++;
 S.attrSpent=(S.attrSpent||0)+1;
 const delta=Combat.maxHP(S)-oldHP;
 S.hp=Math.max(1,Math.min(Combat.maxHP(S),S.hp+delta));S.ap=Combat.maxAP(S);
 say('Характеристика «'+Attributes.defs[k].name+'»: '+S.attributes[k]+'. '+Attributes.effect(S,k)+'.');
}
function commitLegacyBuild(){
 if(S.attributes||S.enemy||!S.hp||!legacyDraft||Attributes.left(legacyDraft)!==0)return;
 const oldHP=Combat.maxHP(S);
 S.attributes=Attributes.start(legacyDraft);legacyDraft=null;
 S.hp=Math.max(1,Math.min(Combat.maxHP(S),S.hp+Combat.maxHP(S)-oldHP));S.ap=Combat.maxAP(S);
 say('Стартовые характеристики заданы. Опыт, вещи и перки сохранены.');
}
function attributeSheet(){
 const legacy=!S.attributes, draft=legacyDraft||Attributes.neutral(), state=legacy?{...S,attributes:draft}:S;
 const remain=legacy?Attributes.left(draft):Progression.attributePoints(S),lv=Progression.level(S.xp), v=Attributes.value(state,statDetail);
 const newState={...state,attributes:{...Attributes.clean(state.attributes),[statDetail]:v+1}};
 const now=Combat.describe(state),nxt=Combat.describe(newState);
 function diff(a,b){return a===b?String(a):a+' → '+b;}
 const details='<div class="attr-explain"><b>'+Attributes.defs[statDetail].name+' · '+v+'</b><small>'+Attributes.defs[statDetail].hint+'</small>'+(!legacy&&v<Attributes.max?'<small>Следующее очко: '+Attributes.effect(state,statDetail)+' → '+Attributes.effect(newState,statDetail)+'</small>':'')+'</div>';
 const perksNext=lv+1;
 const guide='<div class="training-road"><b>До уровня '+perksNext+': '+Math.max(0,Progression.threshold(perksNext)-S.xp)+' опыта</b><span>+3 ОЗ · +'+Attributes.skillRate(S)+' очк. навыков · +1 жетон'+(perksNext%2===0?' · +1 характеристика':'')+'</span><span>Характеристики: уровни 2, 4, 6 и далее. Интеллект влияет только на будущие награды.</span></div>';
 const list=Attributes.keys.map(k=>{
  const n=Attributes.value(state,k);
  return '<div class="attr-line '+(statDetail===k?'focused':'')+'">'+B(Attributes.defs[k].name,'focusstat:'+k,'attr-name')+(legacy?B('−','trainstat:'+k+',-1','attr-step',!!S.enemy||n<=Attributes.initialMin):'<span></span>')+'<strong>'+n+(Gear49.bonus(state,k)?'<small class="gear-attr49">'+Attributes.signed(Gear49.bonus(state,k))+'</small>':'')+'</strong>'+B('+','trainstat:'+k+',1','attr-step',!!S.enemy||!remain||n>=(legacy?Attributes.initialMax:Attributes.max))+'</div>';
 }).join('');
 const compare=!legacy&&v<Attributes.max?'<div class="attr-compare"><span>ОЗ <b>'+diff(Combat.maxHP(state),Combat.maxHP(newState))+'</b></span><span>ОД <b>'+diff(Combat.maxAP(state),Combat.maxAP(newState))+'</b></span><span>Меткость <b>'+diff(now.chance,nxt.chance)+'%</b></span><span>Крит <b>'+diff(now.crit,nxt.crit)+'%</b></span></div>':'';
 return characterTabs()+'<div class="plate-label">'+(legacy?'СТАРТОВАЯ НАСТРОЙКА':'ХАРАКТЕРИСТИКИ')+' <b data-growth-left>'+remain+'</b></div>'+(legacy?'<p>Старое сохранение: один раз распредели 5 стартовых очков. Уровень и прокачка не изменятся.</p>':'')+'<div class="growth-grid"><div class="attr-list">'+list+'</div><div>'+details+compare+(legacy?A([B('Сохранить стартовые характеристики','commitstats','primary',remain!==0||!!S.enemy)]):'')+guide+'</div></div>';
}
function fieldSheet(){
 const lv=Combat.level(S.xp), free=Combat.unspent(S), w=Combat.describe(S);
 const vals=[['Уровень',lv],['Опыт',S.xp+' / '+Progression.threshold(lv+1)],['Здоровье',S.hp+' / '+Combat.maxHP(S)],['ОД за ход',Combat.maxAP(S)],['Защита',bodyArmor()+Progression.value(S,'grit')],['Шанс удара',w.chance+'%'],['Крит',w.crit+'%'],['Уклонение',Attributes.signed(Attributes.dodge(S))+' п.п.'],['Скрытность',Attributes.signed(Gear49.bonus(S,'stealth'))],['Голод',S.hunger+'/9'],['Жажда',S.thirst+'/9']];
 return characterTabs()+'<div class="character-sheet"><img class="character-img" src="art/'+photo()+'.webp" alt=""><div><div class="tag">ЛИЧНОЕ ДЕЛО / М-00</div><h3>'+(S.profile?Creator.cleanName(S.profile.name):'Полевой профиль')+'</h3><div class="character-metrics">'+vals.map(([k,v])=>'<span>'+k+' <b>'+v+'</b></span>').join('')+'</div><div class="xpbar"><i style="width:'+(S.xp-Progression.threshold(lv))/(Progression.threshold(lv+1)-Progression.threshold(lv))*100+'%"></i></div></div></div><p>Очки навыков: <b>'+free+'</b> · жетоны перков: <b>'+Progression.tokens(S)+'</b> · характеристики: <b>'+Progression.attributePoints(S)+'</b>'+(S.origin?' · '+Progression.origins[S.origin].name:' · происхождение не выбрано')+'</p>'+(S.profile?.tags?.length?'<p class="main-traits">Основные: '+S.profile.tags.map(k=>Progression.skills[k]?.name||'').filter(Boolean).join(' · ')+'</p>':'')+'<div class="skills">'+Object.entries(Progression.skills).map(([k,v])=>'<div class="item"><div><b>'+v.name+' · '+Progression.value(S,k)+'</b><small>'+v.hint+'</small></div>'+B('+1','skill:'+k,'',!Progression.canTrain(S,k)||!!S.enemy)+'</div>').join('')+'</div>';
}
function selectTab(k){
 if(k==='moscow'&&Moscow29.has(S)&&CityUI29.canOpen())return CityUI29.open();
 if(S.onMap)return;
 pendingStash=null;compareKey=null;
 if(k==='pack'&&tab!=='pack'){packPick=null;packFilter='all';gearChoice49=null;}
 if(k==='stats'||k==='attributes')S.levelNotice=null;
 if(drawerOpen&&tab===k&&!inTalk&&!aim){drawerOpen=false;}
 else{drawerOpen=true;tab=k;inTalk=false;aim=false;}
 if(drawerOpen&&k==='maps')q('#panel').scrollTop=0;
 render();
}
function closeDrawer(){pendingStash=null;compareKey=null;drawerOpen=false;inTalk=false;npcReply='';aim=false;render();}
function vdnhPanel(){
 const view=(S.zone==='depot'?Chapter22:Chapter21).screen(S,inTalk);
 if(!view)return '';
 const buttons=view.choices.map(ch=>B(ch.label+(ch.hint?'<small>'+ch.hint+'</small>':''),ch.action,ch.action.includes('resolve:')?'speech-choice':'',!!ch.disabled));
 if(view.actor)return '<section class="vdnh-brief">'+dialogue(view.actor,view.tag,'«'+view.text+'»',buttons,[view.id],view.stage)+'</section>';
 return '<section class="vdnh-brief"><div class="tag">'+view.tag+'</div><h3>'+view.title+'</h3><p>'+view.text+'</p>'+
  (view.stage?'<p class="wall-sign21">'+view.stage+'</p>':'')+'<div class="choice-lines">'+buttons.join('')+'</div></section>';
}
function expeditionPanel(){
 const st=Campaign24.status(S), counts=[['Посещено станций',st.stations],['Сюжетные задания',st.quests],['Обязательные победы',st.bosses]];
 const routes=st.lines.map(l=>'<span><i style="--c:#'+window.METRO.find(x=>x.id===l.id).color+'"></i>'+window.METRO.find(x=>x.id===l.id).name+' <b>'+l.done+'/'+l.total+'</b></span>').join('');
 return mapTabs()+'<section class="campaign-board"><div class="tag">ГЛАВНАЯ ЦЕЛЬ</div><h3>Поиск главного бункера</h3>'+
 '<p>'+(st.signalSent?Campaign24.signal:'Адрес неизвестен. Радио сообщит его только после посещения всех станций, завершения сюжета и побед над обязательными боссами.')+'</p>'+
 '<div class="expedition-counts">'+counts.map(([name,v])=>'<div><span>'+name+'</span><b>'+v.done+' / '+v.total+'</b><progress value="'+v.done+'" max="'+v.total+'"></progress></div>').join('')+'</div>'+
 '<small>Считается вход на станцию, не просмотр атласа и не проезд мимо. МЦК вне задания. В этой сборке доступны '+Object.keys(Campaign24.zones).length+' станций; остальной маршрут ещё не открывается.</small>'+
 '<div class="expedition-lines">'+routes+'</div></section>';
}
function gardenPanel(){
 const v=Garden24.screen(S,inTalk);if(!v)return '';
 const b=v.choices.map(ch=>B(ch.name,ch.action,ch.style,ch.action==='act:gardensupply'&&!Cache.available(S,'gardensupply')));
 return v.id?'<section class="vdnh-brief">'+dialogue('inga',v.tag,'«'+v.text+'»',b,[v.id])+'</section>'
  :'<section class="vdnh-brief"><div class="tag">'+v.tag+'</div><h3>'+v.title+'</h3><p>'+v.text+'</p>'+A(b)+'</section>';
}
function sukhaPanel33(){
 const v=Sukha33.screen(S,inTalk);if(!v)return '';
 const b=v.choices.map(ch=>B(ch.name,ch.action,ch.style));
 if(inTalk==='sukhacontact'&&S.flags.sukhaBrief&&!S.sukhaOutcome)return '<section class="vdnh-brief">'+dialogue('sukhacast33',v.tag,'«'+spoken('tamara_cards')+'»',b,['tamara_cards'])+'</section>';
 return '<section class="vdnh-brief"><div class="tag">'+v.tag+'</div><h3>'+v.title+'</h3><p>'+v.text+'</p><div class="choice-lines">'+b.join('')+'</div></section>';
}
function rizhPanel32(){
 const v=Rizh32.screen(S,inTalk);if(!v)return '';
 const b=v.choices.map(ch=>B(ch.name,ch.action,ch.style));
 if(inTalk==='rizhcontact'&&!S.rizhOutcome)return '<section class="vdnh-brief">'+dialogue('asya32',v.tag,'«'+spoken('asya_explain')+'»',b,['asya_explain'])+'</section>';
 return '<section class="vdnh-brief"><div class="tag">'+v.tag+'</div><h3>'+v.title+'</h3><p>'+v.text+'</p><div class="choice-lines">'+b.join('')+'</div></section>';
}
function medvedPanel31(){
 const v=Medved31.screen(S,inTalk);if(!v)return '';
 const b=v.choices.map(ch=>B(ch.name,ch.action,ch.style));
 if(inTalk==='medvedcontact')return '<section class="vdnh-brief">'+dialogue('medguide31',v.tag,'«'+spoken('nina_issue')+'»',b,['nina_issue'])+'</section>';
 return '<section class="vdnh-brief"><div class="tag">'+v.tag+'</div><h3>'+v.title+'</h3><p>'+v.text+'</p><div class="choice-lines">'+b.join('')+'</div></section>';
}
function fieldPanel27(){
 const v=Field27.clean(S.zone).screen(S,inTalk);if(!v)return '';
 const b=v.choices.map(ch=>B(ch.name+(ch.hint?'<small>'+ch.hint+'</small>':''),ch.action,ch.style));
 const marta=S.zone==='sviblovo'&&inTalk==='svibcontact';
 if(marta&&npcReply!=='house74-rumor')b.unshift(B('Спросить о доме наверху','hound74:rumor'));
 const words=marta&&npcReply==='house74-rumor'?'С улицы сверни направо от спуска. Старый дом легко узнать: у входа до сих пор кто-то отряхивает пыль с коврика. Только это не человек.':v.text;
 return v.actor==='marta'||v.face?'<section class="vdnh-brief">'+dialogue(v.actor||'stationmerc',v.tag,'«'+words+'»',b)+'</section>'
  :'<section class="vdnh-brief"><div class="tag">'+v.tag+'</div><h3>'+v.title+'</h3><p>'+v.text+'</p><div class="choice-lines">'+b.join('')+'</div></section>';
}
function roadPanel(){
 const r=S.road25;
 if(roadTrader()&&inTalk==='roadtrade'){
  const bye=B('Попрощаться','act:roadbye');
  const leave=B('К проходу','roadexit','primary');
  return dialogue('zoya','ПОПУТНЫЙ ОБМЕН','«'+RoadScene25.speech.road_hello.text+'»',[bye,leave],['road_hello'])+
   '<div class="road-trade-list">'+Trade25.screen(S,items)+'</div>';
 }
 if(roadTrader()&&inTalk==='roadbye')return dialogue('zoya','НА ПРОЩАНИЕ','«'+RoadScene25.speech.road_bye.text+'»',[B('К проходу','roadexit','primary'),B('Остаться','act:dismiss')],['road_bye']);
 return '<div class="tag">ВСТРЕЧА В ПУТИ · '+roadTitle(r)+'</div><h3>'+RoadScene25.types[r.type].label+'</h3><p>'+
  (r.cleared?'Опасность позади. Дойди до зеленой полосы, чтобы продолжить путь.':RoadScene25.types[r.type].intro)+'</p>'+
  A([...(roadTrader()?[B('Поговорить с Зоей','act:roadtrade','primary')]:[]),...[...Loot27.points(S),...cashBodyPoints43()].map(o=>B('Осмотреть · '+o.n,'act:'+o.a,'primary')),B('К проходу','roadexit',roadTrader()?'':'primary')]);
}
function sourceGear49(id,k,remaining=S.caches[id]?.stock[k],offset=0){
 if(!Gear49.isGear(k))return null;
 const d=Cache.definition(S,id);if(!d)return null;
 const i=Math.max(0,(d.stock[k]||0)-(remaining||0))+offset;
 const real=i===0&&d.gear49?.[k];
 const tier=id==='depot49-yard'?'rare':id.startsWith('depot49-')?'elite':null;
 const roll=real||Gear49.roll(S,k,id,i,tier||undefined);
 const cap=gun(k)?.capacity||0;
 return {...roll,loaded:Math.min(cap,d.weapon===k?(d.loaded||0):cap)};
}
function chosenGear49(base){
 return Gear49.list(S,base).find(i=>gearChoice49?.base===base&&gearChoice49.id===i.id)||Gear49.current(S,base);
}
function panel(){
 if(!S.onMap&&!S.enemy&&S.hp&&typeof inTalk==='string'&&(inTalk.startsWith('house74-')||inTalk==='hound74-waiting'))return housePanel74(inTalk);
 if(S.onMap)return pulseMap47?pulsePanel47():worldPanel()+pulseButton47();
 if(tab==='survival'&&S.hp)return pulsePanel47();
 if(!S.enemy&&S.hp&&tgAt51(inTalk))return tgPanel51(inTalk);
 if(!S.enemy&&S.hp&&ksAt50(inTalk))return ksPanel50(inTalk);
 if(!S.enemy&&S.hp&&(d48at(inTalk)||['d48journal','l48entry','l48scene'].includes(inTalk)))return d48panel(inTalk);
 if(typeof inTalk==='string'&&inTalk.startsWith('depot49-')){
  const r=Depots49.inspect(S,inTalk);if(r)return '<div class="tag">БЕЛЫЙ СТЕЖОК / ПУТЕВАЯ СМЕНА</div><h3>'+r.title+'</h3><p>'+r.text+'</p>'+B('Убрать запись','lootclose');
 }
 if(rationAt47(inTalk))return rationPanel47(inTalk);
 if(typeof inTalk==='string'&&inTalk.startsWith('off47/')&&!S.enemy&&S.hp)return sleepPanel47(inTalk.slice(6));
 const stash=lootAt();
 if(compareKey&&S.hp&&(stash||tab==='pack'))return LootUI.compare(compareKey,S,items,lineTo(S.enemy),!stash,stash?sourceGear49(stash,compareKey):chosenGear49(compareKey));
 const stashDef=stash&&Cache.definition(S,stash);
 if(stashDef&&S.hp&&!S.enemy){
  const n=cashPile43(stash), cash=n?'<section class="loot-hint"><b>Наличные · '+Economy43.money(n)+'</b> '+B('Забрать монеты','loottake:cash43','primary')+'</section>':'';
  if(n&&!Cache.sum(S.caches[stash]?.stock))return '<h3>'+stashDef.title+'</h3>'+cash+A([B('Закрыть','lootclose')]);
  return cash+LootUI.stock(stashDef.title,S,stashDef,stash,lootPick,items,k=>sourceGear49(stash,k));
 }
 if(tab==='bestiary'){
  const cards=Object.values(Fauna22.entries).map(c=>'<div class="depot-fauna"><img src="art/'+c.skin+'.webp" alt=""><div><h3>'+c.name+'</h3><p>'+c.tells+'</p></div></div>').join('');
  return '<div class="tag">НАБЛЮДЕНИЯ ДЕЖУРНЫХ</div><h3>Мутанты ремонтного двора</h3>'+cards;
 }
 if(tab==='metro')return mapTabs()+metro();
 if(tab==='moscow')return mapTabs()+'<h3>Вся карта Москвы</h3><p>'+Moscow29.status(S)+'.</p>'+(Moscow29.has(S)?A([B('Открыть карту Москвы','cityopen','primary',!CityUI29.canOpen())]):'');
 if(tab==='campaign')return expeditionPanel();
 if(tab==='maps'){
  const depot=S.zone==='depot',travel=B('Идти к метке','depot-walk','primary',!waypoint||!!S.enemy);
  const guide='<span>Тап: поставить метку</span>'+(depot?'<span>'+Depot22.places.filter(p=>Depot22.found(S,p.id)).length+'/'+Depot22.places.length+' мест открыто</span>':'');
  return mapTabs()+'<div class="localread"><header class="depot-map-head"><h3>'+zones[S.zone].name+'</h3>'+travel+'</header>'+localDiagram()+'<div class="locallegend"><span>● Герой</span><span>Зелёный: проход</span><span>Охра: в город</span><span>● Угроза</span>'+guide+'</div>'+A(sceneGates52[S.zone].map(p=>B(p.n,p.a,'exit-'+p.kind,!eligible(p)||!!S.enemy)))+'</div>';
 }
 if(tab==='region')return mapTabs()+'<div class="preview-region">'+mapView(true)+'</div><p>Карта района. Чтобы отправиться в путь, подойди к охристому выходу «В город».</p>';
 if(tab==='settings')return '<h3>Звук игры</h3>'+Soundscape.controls()+A([B('Сохранить в ручной слот','save-slot'),B('Главное меню','title','primary')]);
 if(tab==='stats')return (S.lastGain?'<div class="gain-card"><b>Уровень '+S.lastGain.lv+'</b> · +'+S.lastGain.hp+' ОЗ · +'+S.lastGain.skills+' очк. навыков · +'+S.lastGain.perks+' жетон'+(S.lastGain.attrs?' · +'+S.lastGain.attrs+' очк. характеристик':'')+'</div>':'')+fieldSheet();
 if(tab==='attributes')return attributeSheet();
 if(tab==='origin')return originSheet();
 if(tab==='perks')return perkSheet();
 if(tab==='crew')return crewSheet();
 if(tab==='pack')return '<p class="loot-hint"><b>Кошелёк · '+Economy43.money(Economy43.wallet(S))+'</b></p>'+FieldKit.armory(S,{items,figure:sheetBody(),weapon:Combat.describe(S).w.label,armor:bodyArmor()?'−'+bodyArmor()+' урон':'0',max:Combat.maxHP(S),stocks:S.inventory,heal:Progression.healing(S,'rag'),chosen:chosenGear49},packPick,packFilter);
 if(!S.hp)return '<h3 class="warn">Ты не выжил</h3><p>Запас воды и экипировка помогают выдержать схватку. Начни заново, чтобы попробовать другой путь.</p>'+A([B('Начать заново','restart','primary')]);
 if(S.enemy)return combatPanel();
 if(inTalk==='start46-journal'&&StartRoute46.local(S.zone))return startJournal46();
 if(StartLocal46.owns(inTalk)&&StartLocal46.find(S,inTalk))return startPanel46(inTalk);
 if(roadOn()&&tab==='story')return S.road25.site28?sitePanel28():roadPanel();
 if(S.zone==='botanic'&&gardenIDs.has(inTalk))return gardenPanel();
 if(Rok45.active(S.zone)&&inTalk==='rok45-board')return rokJournal45();
 if(Rok45.active(S.zone)&&Rok45.at(S,inTalk))return rokPanel45();
 if(Cherk44.active(S.zone)&&Cherk44.at(S,inTalk))return cherkPanel44();
 if(East43.active(S.zone)&&East43.at(S,inTalk))return eastPanel43();
 if(inTalk?.startsWith?.('sok-car80-'))return VehicleUI80.localPanel(inTalk.slice(10));
 if(Sokol41.active(S.zone)&&Sokol41.at(S,inTalk))return sokPanel41();
 if(Red40.active(S.zone)&&Red40.at(S,inTalk))return redPanel40();
 if(Hub34.active(S.zone)&&Hub34.person(S,inTalk))return hubPanel34();
 if(S.zone==='sukha'&&Sukha33.ids.includes(inTalk))return sukhaPanel33();
 if(inTalk==='dispatch32'&&S.zone==='rizh')return Dispatch32.screen(S);
 if(S.zone==='rizh'&&Rizh32.ids.includes(inTalk))return rizhPanel32();
 if(S.zone==='medved'&&Medved31.ids.includes(inTalk))return medvedPanel31();
 if(Field27.isIds(S.zone,inTalk))return fieldPanel27();
 if(S.zone==='vdnh'&&vdnhIDs.has(inTalk)||S.zone==='depot'&&depotIDs.has(inTalk))return vdnhPanel();
 if(typeof inTalk==='string'&&inTalk.startsWith('detail:')){
  const d=detailItems().find(v=>v.id===inTalk.slice(7));
  if(d)return '<section class="detail-card"><div class="detail-image"><img src="art/prop'+d.sprite+'.webp" alt=""></div><div><div class="tag">ПОЛЕВАЯ ЗАМЕТКА</div><h3>'+d.label+'</h3><p>'+(d.flag&&S.flags[d.flag]?d.after:d.note)+'</p></div></section>'+A([B('Закрыть','act:dismiss')]);
 }

 if(S.ending&&S.zone==='relay')return '<h3>'+S.ending+'</h3><p>'+(S.ending==='Ответившие'?'Дети спускаются за водой. Из «Проспекта Мира» отвечают тремя короткими щелчками. Ты впервые понимаешь: под Москвой ещё кто-то живёт.':'Вода вернулась, но сигнал остаётся твоей тайной. На стене кто-то уже выцарапал: «Не верь голосам из тёмной ветки».')+'</p><small>ПРОЛОГ ПРОЙДЕН · ВЫХОД НА ПРОСПЕКТ МИРА С КОМСОМОЛЬСКОЙ</small>'+A([B(S.flags.relaykit?'Шкаф осмотрен':'Осмотреть шкаф путевого обходчика','act:relaykit','primary',S.flags.relaykit),...story42()])+detailButtons();
 if(inTalk==='lev'){
  const d=YardTalk.describe(S,talkNode);
  return '<div class="yard-dialogue">'+dialogue('lev',d.tag,'«'+(talkReply||d.line)+'»',d.choices.map(ch=>B(ch.label+(ch.hint?'<small>'+ch.hint+'</small>':''),'lev:'+ch.id,ch.id==='fight'?'danger speech-choice':'speech-choice',ch.disabled)),[talkVoice||d.voice])+'</div>';
 }
 if(inTalk==='cat')return '<h3>Кот под навесом</h3><p>Худой, с надорванным ухом. Обычный кот, только не моргает и не боится голоса. Следит за твоим рюкзаком.</p>'+A([B('Оставить хлеб','act:catfeed','primary',!S.inventory.bread),B('Отойти','act:catback')]);
 if(inTalk==='radio'||S.zone==='relay'&&S.flags.radio&&!S.ending&&tab==='story')return radioUI('radio_prospekt','ЭФИР / ПРОСПЕКТ МИРА',S.ending?[B('Отойти','act:dismiss')]:[B('Ответить','act:reply','primary'),B('Оставить эфир пустым','act:silent')]);
 if(inTalk==='ira'){
  const id=npcReply|| (S.flags.valve?'ira_water':'ira_pump'), closing=!!npcReply&&!['ira_moscowmap','film42_ira_answer','film42_ira_quiet'].includes(npcReply)||S.flags.valve;
  const choices=closing?[B('Отойти','act:dismiss')]:[B('Взять ключ','act:favor','primary'),B('Поделиться водой','act:gift','',!S.inventory.water||S.flags.gift),B('Отойти','act:ira')];
  if(Moscow29.has(S))choices.unshift(B('Открыть карту Москвы','cityopen',id==='ira_moscowmap'?'primary':''));
  return dialogue('ira','КОМСОМОЛЬСКАЯ / ДЕЖУРНАЯ','«'+spoken(id)+'»',choices,[id],id==='ira_pump'?'Ира показывает ключ на ремешке.':id==='ira_moscowmap'?'В рюкзаке: «Вся карта Москвы».':id==='film42_ira_answer'?'В рюкзаке: перевязь.':id==='film42_ira_quiet'?'В рюкзаке: бутылка воды.':'');
 }
 if(inTalk==='vera'){
  const r=S.chapterResolution,id=npcReply||(r?'vera_'+r:'vera_intro');
  const key=id==='vera_both'?[id,'radio_vdnh']:[id];
  const words=id==='vera_both'?'«'+spoken(id)+'»<br><small>ВДНХ, по рации:</small> «'+spoken('radio_vdnh')+'»':'«'+spoken(id)+'»';
  return dialogue('vera','ПРОСПЕКТ МИРА / ЛАЗАРЕТ',words,[
   ...(r&&!S.flags.chapterReport?[B('Подвести итог','report','primary')]:[]),B('Отойти','act:dismiss')
  ],key);
 }
 if(inTalk==='denis'){
  const r=S.chapterResolution,id=npcReply||(r?'denis_'+r:S.ending==='Ответившие'?'denis_answered':'denis_silent');
  return dialogue('denis','ПРОСПЕКТ МИРА / СВЯЗЬ','«'+spoken(id)+'»',[
   ...(!r&&!S.flags.circuit?[B('Спросить про резервное питание','act:circuit','primary')]:[]),B('Отойти','act:dismiss')
  ],[id]);
 }
 if(inTalk==='switchgear'){
  const r=S.chapterResolution;
  if(r==='both')return '<div class="chapter-result"><h3>'+Chapter.titles[r]+'</h3><p>'+spoken('vera_both')+'</p></div>'+radioUI('radio_vdnh','ЭФИР / ВДНХ',[B('Закрыть пульт','act:dismiss')]);
  if(r)return '<div class="chapter-result"><h3>'+Chapter.titles[r]+'</h3><p>'+Chapter.choices[r].result+'</p></div>'+A([B('Закрыть пульт','act:dismiss')]);
  return '<span class="chapter-stamp">ГЛАВА 1 / ДВА ОГНЯ</span><h3>Один источник, две линии</h3><p>Выбери, что будет работать этой ночью. Резервный блок может убрать ограничение.</p><div class="choice-lines">'+Object.entries(Chapter.choices).map(([k,c])=>B(c.name+'<small>'+c.hint+'</small>','power:'+k,k==='both'&&Chapter.pair(S)?'primary':'',k==='both'&&!Chapter.pair(S))).join('')+B('Вернуться к поискам','act:dismiss')+'</div>';
 }
 const z=zones[S.zone], extra32=Dispatch32.points(S), actions=House74.active(S.zone)?Story74.points(S).map(p=>[p.a,p.n]):Rok45.active(S.zone)?Rok45.points(S).map(p=>[p.a,p.n]):Cherk44.active(S.zone)?Cherk44.points(S).map(p=>[p.a,p.n]):East43.active(S.zone)?East43.points(S).map(p=>[p.a,p.n]):Sokol41.active(S.zone)?Sokol41.points(S).map(p=>[p.a,p.n]):Red40.active(S.zone)?Red40.points(S).map(p=>[p.a,p.n]):Hub34.active(S.zone)?Hub34.primary(S).map(p=>[p.a,p.n]):S.zone==='sukha'?Sukha33.visibleLocs(S).map(p=>[p.a,p.n]):z.actions;
 let xs=[...story42(),...(mirZones48(S.zone)?[B('Соседние дворы','d48journal','primary')]:[]),...d48points().map(p=>B(p.n,'act:'+p.a,p.a==='mir48-event'?'primary':'')),...tgPoints51().map(p=>B(p.n,'act:'+p.a,p.a==='tg51-hazard'?'primary':'')),...ksPoints50().map(p=>B(p.n,'act:'+p.a,p.a==='ks50-event'?'primary':'')),...Depots49.points(S).filter(p=>p.kind==='cache'||dist(S,p)<=5).map(p=>B(p.n,'act:'+p.a,p.kind==='cache'?'primary':'')),...rationPoints47().map(p=>B(p.n,'act:'+p.a)),...(StartRoute46.local(S.zone)?[B('Первые поручения','start46journal','primary'),...StartLocal46.points(S).map(p=>B(p.n,'act:'+p.a,p.startEvent46?'primary':''))]:[]),...(Rok45.active(S.zone)?[B('Поручения района','r45board','primary')]:[]),...[...Loot27.points(S),...cashBodyPoints43()].map(o=>B('Осмотреть · '+o.n,'act:'+o.a,'primary'))].concat(actions.map(([k,label])=>B(k==='pump'&&S.flags.rat?'Открыть вентиль':label,'act:'+k,k==='pump'?'primary':'',!eligible({a:k}))));
 for(const p of extra32)xs.push(B(p.a==='dispatch32'?'Доска вылазок · '+Dispatch32.claim(S).energy+'/'+Dispatch32.max+' энергии':p.n,'act:'+p.a,p.a==='dispatch32'?'':'primary'));
 if(S.dispatch32?.active&&!S.onMap){const j=Dispatch32.jobs.find(j=>j.id===S.dispatch32.active.id);if(j)xs.push('<p class="dispatch-thread32"><b>Вылазка · '+j.title+'</b><br>'+(S.dispatch32.active.found?'Отнеси находку на Рижскую.':'Цель: '+j.site+'.')+'</p>');}
 if(S.zone==='service'&&Cache.available(S,'ratwater'))xs.push(B('Осмотреть находку у насоса','act:ratwater'));
 if(meetLev()){
  if(S.yardDeal!=='won')xs.push(B('Поговорить с Львом','act:lev','primary'));
  if(S.yardDeal)xs.push(B('Осмотреть склад','act:levcache','',S.flags.levcache));
 }
 if(S.zone==='depot'){
  for(const a of ['depotarm','depotguard','depotmed']){
   const p=POI.depot.find(p=>p.a===a);
   if(Depot22.places.some(l=>Depot22.found(S,l.id)&&dist(l,p)<=1)&&cashAvailable43(a))xs.push(B('Осмотреть · '+p.n,'act:'+a));
  }
  xs.push(B('Схема двора · '+Depot22.places.filter(p=>Depot22.found(S,p.id)).length+'/'+Depot22.places.length,'depot-map'),B('Полевой справочник','bestiary'));
 }
 if(S.zone==='botanic'){
  if(cashAvailable43('gardensupply'))xs.push(B('Осмотреть ящик обходчиков','act:gardensupply'));
  xs.push(B('Маршрут к бункеру','campaign'));
 }
 if(S.zone==='vdnh'&&S.depotOutcome)xs.push(B('К Ботаническому саду','go:botanic','primary'));
 const nearby=idleThreat();if(nearby&&(S.zone!=='botanic'||S.flags.gardenBrief&&dist(S,nearby)<=6)&&(S.zone!=='depot'||dist(S,nearby)<=6))xs.push(B('Атаковать первым','engage','danger'));
 if(S.flags.radio&&!S.ending&&S.zone==='relay')xs=[B('Ответить','act:reply','primary'),B('Оставить эфир пустым','act:silent')];
 return (Rok45.active(S.zone)?'<span class="chapter-stamp">У КОГО КЛЮЧИ</span>':Cherk44.active(S.zone)?'<span class="chapter-stamp">ПОКА ГОРИТ ОКНО</span>':East43.active(S.zone)?'<span class="chapter-stamp">ЧУЖАЯ СДАЧА</span>':Sokol41.active(S.zone)?'<span class="chapter-stamp">ГОНЕЦ НА РЕЛЬСАХ</span>':Red40.active(S.zone)?'<span class="chapter-stamp">'+Red40.title.toUpperCase()+'</span>':S.zone==='botanic'?'<span class="chapter-stamp">ГЛАВА 4 / '+Garden24.title.toUpperCase()+'</span>':S.zone==='depot'?'<span class="chapter-stamp">ГЛАВА 3 / '+Chapter22.title.toUpperCase()+'</span>':S.zone==='vdnh'?'<span class="chapter-stamp">ГЛАВА 2 / '+Chapter21.title.toUpperCase()+'</span>':Chapter.sector(S.zone)?'<span class="chapter-stamp">ГЛАВА 1 / ДВА ОГНЯ</span>':'<div class="tag">ТЕКУЩАЯ ЦЕЛЬ</div>')+'<h3>'+goal()+'</h3><p>'+z.blurb+'</p>'+(House74.active(S.zone)?'<small class="tag">Этажи: '+Object.keys(S.house74?.seen||{}).length+' из 11</small>':'')+startGuide46()+A(xs)+detailButtons();
}
const all=(window.METRO||[]).flatMap(l=>l.stations.map(s=>({...s,ln:l.name,c:l.color,id:l.id})));
function listStations(){let f=filter.toLowerCase().replaceAll('ё','е').trim();return all.filter(s=>(!lineFilter||lineFilter===s.id)&&(!f||s.name.toLowerCase().replaceAll('ё','е').includes(f))).map(s=>'<div class="station"><i style="--c:#'+s.c+'"></i>'+s.name+'<em>'+(s.future?'Будущая':s.id==='95'?'МЦК · справочно':S.campaign24?.stations[s.station]?'Посещена · '+s.ln:Object.values(Campaign24.zones).includes(s.station)?'Игровая · '+s.ln:'Атлас · '+s.ln)+'</em></div>').join('')}
function diagram(){
 const lines=(window.METRO||[]).filter(l=>!lineFilter||lineFilter===l.id), pts=lines.flatMap(l=>l.stations).filter(s=>!s.future&&s.lat&&s.lng);
 if(!pts.length)return '';
 const ext=(k)=>[Math.min(...pts.map(s=>s[k])),Math.max(...pts.map(s=>s[k]))];
 const [lo,hi]=ext('lng'),[sl,sh]=ext('lat'), f=s=>[14+292*(s.lng-lo)/(hi-lo||1),10+173*(sh-s.lat)/(sh-sl||1)];
 function path(ss,l,ring=false){let p=ss.filter(s=>!s.future&&s.lat&&s.lng).map(f);if(ring&&p.length)p.push(p[0]);return '<polyline points="'+p.map(a=>a.map(v=>v.toFixed(1)).join(',')).join(' ')+'" fill="none" stroke="#'+l.color+'" stroke-width="'+(lineFilter?3.5:2)+'" stroke-linejoin="round"/>'}
 let inner=lines.map(l=>l.id==='4'?path(l.stations.slice(0,11),l)+path([l.stations[7],...l.stations.slice(11)],l):path(l.stations,l,l.ring)).join('');
 inner+=pts.map(s=>{let [x,y]=f(s);let special=s.name==='Комсомольская'||s.name==='Проспект Мира';return '<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+(special?3.3:lineFilter?2.55:1.55)+'" fill="'+(special?'#f8eabd':'#1f251d')+'" stroke="#b1ae92" stroke-width=".65"><title>'+s.name+'</title></circle>'}).join('');
 return '<svg class="route-map" viewBox="0 0 320 195" role="img" aria-label="Схема линий по координатам">'+inner+'</svg>';
}
function metro(){return '<h3>Атлас метро</h3><p>'+all.filter(s=>!s.future).length+' станционных записей метро и МЦК. Два будущих узла отмечены отдельно. Доступные локации отмечены как игровые. Засчитывается только физический вход на платформу.</p><input id="station-search" placeholder="Найти станцию" aria-label="Поиск станции"><select id="line" aria-label="Линия"><option value="">Все линии</option>'+(window.METRO||[]).map(l=>'<option value="'+l.id+'">'+l.name+'</option>').join('')+'</select><div id="route-map">'+diagram()+'</div><div id="stations" class="stations">'+listStations()+'</div>'}
const clockLabel=()=>[Math.floor(S.minute/60)%24,S.minute%60].map(n=>String(n).padStart(2,'0')).join(':');
let mapZoom26=false;
function mapView(preview=false){
 const model=Cartography26, free=preview?null:area28(),j=preview?null:S.journey,traveling=!!(j||free?.j), current=preview?(S.zone==='yard'?'yard':(['prospekt','post'].includes(S.zone)?'peace':['square','komvest','komkazan','station','service','relay'].includes(S.zone)?'square':null)):S.mapAt;
 const picked=preview?current:selected, fpoint=freePreview28?.point||free?.pos, focus=(fpoint?{x:fpoint[0],y:fpoint[1]}:model.nodes[picked])||model.nodes.square, initial=j?model.current(j.route,j.from,j.p):free?{x:free.pos[0],y:free.pos[1]}:model.nodes[current];
 const vbox=preview||!mapZoom26 ? [0,0,model.w,model.h] : [Math.min(model.w-500,Math.max(0,focus.x-250)),Math.min(model.h-342,Math.max(0,focus.y-171)),500,342];
 const routeInk=!preview&&(j||!free?.j&&!freePreview28&&picked&&picked!==current&&model.nodes[picked]?.entry&&knownHere28(current))?Object.entries(model.routes).map(([k,v])=>{
  const active=j?.route===k,d=model.path(active?model.dir(k,j.from):v.points);
  if(j&&!active)return '';
  return '<g data-ink="'+k+'" class="map26-ink '+v.tone+(active?' active':'')+'"><path class="map26-under" d="'+d+'"/><path class="map26-track" d="'+d+'"/>'+(active?'<path id="map26-covered" d="'+d+'" pathLength="100" stroke-dasharray="'+(100*(j.p||0))+' 100"/>':'')+'</g>';
 }).join(''):'';
 const nodes=Object.entries(model.nodes).map(([k,n])=>{
  const isLocked=!n.entry,isSelected=k===picked, attrs=preview?'aria-hidden="true"':'data-node="'+k+'" role="button" aria-label="'+n.label+(isLocked?' — с поверхности закрыто':'')+'" aria-pressed="'+isSelected+'" tabindex="'+(j?'-1':'0')+'"';
  const signed=n.side==='left'?-1:1, vertical=n.side==='above'||n.side==='below', anchor=vertical?'middle':signed<0?'end':'start';
  return '<g transform="translate('+n.x+' '+n.y+')" class="region-node map26-poi map26-type-'+n.type+(isLocked?' sealed':'')+(isSelected?' selected':'')+'" '+attrs+'><title>'+n.label+'</title><circle class="map26-hit" r="'+(preview?25:28)+'"/><circle class="pin" r="13"/><svg width="20" height="20" x="-10" y="-10" viewBox="0 0 16 16" aria-hidden="true">'+model.icons[n.type]+'</svg><text x="'+(vertical?(n.labelX||0):signed*19)+'" y="'+(n.side==='above'?-23:n.side==='below'?29:4)+'" text-anchor="'+anchor+'">'+n.label+'</text></g>';
 }).join('');
 const landmarks=preview?'':model.landmarks.map(l=>'<text class="map26-landmark" x="'+l.x+'" y="'+l.y+'" text-anchor="middle" transform="rotate('+l.angle+' '+l.x+' '+l.y+')">'+l.title+'</text>').join('');
 const pos=initial?'<g '+(preview?'':'id="worlddot"')+' class="map26-here'+(traveling?' moving':'')+'" transform="translate('+initial.x+' '+initial.y+')"><circle class="map26-pulse" r="'+(traveling?9:17)+'"/>'+(traveling?'<path d="M0 -7 7 0 0 7 -7 0Z"/>':'<circle r="3" cx="11" cy="-11"/>')+'</g>':'';
 const map='<svg class="map26-art" viewBox="'+vbox.join(' ')+'" preserveAspectRatio="xMidYMid '+(preview?'slice':'meet')+'" role="'+(preview?'img':'group')+'" aria-label="Карта района Трёх вокзалов"><image href="art/district26.webp" x="0" y="0" width="720" height="480" preserveAspectRatio="none"/>'+(preview?'':fogMarkup28())+'<g class="map26-roofs" aria-hidden="true">'+landmarks+'</g>'+routeInk+(preview?'':routeMarkup28())+nodes+markers28(preview)+pos+'</svg>';
 if(preview)return map;
 const compass='<div class="map26-compass" aria-hidden="true"><span>С</span><svg viewBox="0 0 22 22"><path d="M11 1 17 20 11 15 5 20Z"/><path d="M11 1v14"/></svg></div>';
 const route=arrayMarker(), label=traveling?'В пути · '+Math.floor(((j||free.j).p||0)*100)+'%':'Коснись места на карте';
 return '<div class="map26-frame'+(traveling?' enroute':'')+'" '+(j?'data-route="'+j.route+'"':'')+'>'+map+'<div class="map26-heading"><div>ПОЛЕВОЙ АТЛАС <span>01 / ПОВЕРХНОСТЬ</span></div><h2>Москва · Три вокзала</h2></div>'+compass+
 (!traveling?'<div class="map26-tools">'+B(mapZoom26?'−':'+','mapzoom','map26-zoom').replace('<button','<button aria-label="'+(mapZoom26?'Отдалить карту':'Приблизить карту')+'" aria-pressed="'+mapZoom26+'"')+'</div>':'')+
 (!traveling?B('Вся Москва','cityopen','map29-city-shortcut',!Moscow29.has(S))+(!Moscow29.has(S)?'<span class="atlas-hint79">'+Moscow29.status(S)+'</span>':''):'')+
 '<div class="map26-foot"><span><i></i> Твоя позиция</span>'+route+'<strong id="worldprogress">'+label+'</strong></div></div>';
 function arrayMarker(){
  if(j) return '<span class="map26-leg-live '+model.routes[j.route].tone+'"><i></i> '+model.routes[j.route].name+'</span>';
  if(free?.j||freePreview28?.route)return '<span class="map26-leg-live jade"><i></i> Свободный путь</span>';
  if(routeInk) return '<span class="map26-leg-live amber"><i></i> Вдоль путей</span><span class="map26-leg-live jade"><i></i> Через переулки</span>';
  return '<span class="map26-legend-ruin">'+model.icon('ruin')+' Вход завален</span>';
 }
}
function worldPanel(){
 if(!S.journey){const branch=worldTravelPanel28();if(branch)return branch;}
 const key=S.journey?.to||selected||S.mapAt,n=World.nodes[key]||World.nodes.square,j=S.journey;
 const status=k=>k===S.mapAt?'ВЫ ЗДЕСЬ':k==='peace'?(S.ending?'ДОСТУП ЧЕРЕЗ МЕТРО':'ЗАКРЫТ С ПОВЕРХНОСТИ'):k==='gates'?'ЗАВАЛ':S.seen[k]?'ПОСЕЩЁН':'МОЖНО ДОЙТИ';
 const lead=(tag,detail,coming=false)=>'<div class="map26-photo '+n.type+'">'+(n.art&&(!coming||key!=='peace')&&(key!=='peace'||S.seen.prospekt)?'<img src="art/'+n.art+'" alt="">':'')+
  '<span>'+n.section+'</span></div><div class="map26-sheet-title"><div class="tag">'+Cartography26.icon(n.type)+' '+tag+'</div><h3>'+n.label+'</h3><p>'+detail+'</p></div>';
 if(j){
  const route=World.routes[j.route],pct=Math.floor((j.p||0)*100);
  return lead('В ПУТИ / '+route.name.toUpperCase(),'Старт: '+World.nodes[j.from].label+' · '+route.mins+' мин',true)+
   '<div class="map26-reading"><span>ПРОГРЕСС МАРШРУТА</span><strong id="world-travel-num">'+pct+'%</strong></div><div class="world-progress-track" aria-hidden="true"><i id="world-fill" style="width:'+pct+'%"></i></div><p class="map26-travel-note">Коснись карты для нового направления.</p>'+A([B('Остановиться здесь','freestop')]);
 }
 const tabs='<div class="map26-index" aria-label="Узлы района">'+Object.entries(World.nodes).map(([k,v])=>B(Cartography26.icon(v.type)+'<span><b>'+v.label+'</b><small>'+status(k)+'</small></span>','select:'+k,selected===k?'active':'')).join('')+'</div>';
 if(!n.entry)return lead(status(key),n.detail)+tabs+secretIndex28();
 if(key===S.mapAt)return lead(status(key),n.detail)+A([B('Войти: '+n.entry,'enter','primary map26-enter')])+tabs+secretIndex28();
 const risk=k=>key==='yard'&&!S.flags.yardrat?(k==='verge'?'Открытый подход':'Дворы под укрытием'):'';
 return lead(status(key),n.detail)+'<div class="tag map26-route-title">СТАРТ: '+World.nodes[S.mapAt].label.toUpperCase()+'</div><div class="world-travel-advice map26-choices">'+Object.entries(World.routes).map(([k,v])=>B('<span><i></i>'+v.name+'</span><strong>'+v.mins+' мин</strong><small>'+v.tag+'</small>'+(risk(k)?'<small class="map26-risk">'+risk(k)+'</small>':'')+'<small>Голод +1 · жажда +'+Progression.thirst(S,k)+'</small>','trip:'+k,'map26-route '+v.tone)).join('')+'</div>'+tabs+secretIndex28();
}
function selectNode(k){
 if(!S.onMap||!World.nodes[k])return;
 const f=area28(),n=World.nodes[k];
 if(S.journey||f.j)stopHere28();
 if(n.entry&&!Expedition28.knownAt(f.pos))return planAt28([n.x,n.y],{known:k});
 if(!n.entry&&!Expedition28.knownAt(f.pos))return planAt28([n.x,n.y]);
 freePreview28=null;freeHint28='';selected=k;render();q('#panel').scrollTop=0;
}
function chapterMeters(){
 const r=S.chapterResolution;
 if(!Chapter.sector(S.zone)||!r)return '';
 return '<span class="power-read" title="Питание лазарета">Лазарет <i class="'+(r!=='air'?'powered':'')+'"></i></span><span class="power-read" title="Питание связи">Связь <i class="'+(r!=='warm'?'powered':'')+'"></i></span>';
}
function render(){
 Gear49.sync(S);readyState();syncLife47();
 if(S.enemy)S.ap=Math.min(S.ap,Combat.maxAP(S));
 cherkClock44();rokClock45();
 if(Front.playing()&&!Dance35.active()&&!Dream41.active()&&!Film42.active()&&!KurskFilm50.active()&&!Encounters42.active())Soundscape.world(S.zone,S.onMap,!!S.enemy);
 if(!Front.playing())return;
 Campaign24.fromLegacy(S);
 if(S.hp&&!S.enemy&&!S.onMap){
  const words=Campaign24.checkSignal(S);
  if(words){radio24=words;say('Рация: '+words);Soundscape.emit('radio',.9);}
 }
 const radio=q('#campaign-notice');
 if(radio){radio.hidden=!radio24||!!S.enemy||S.onMap;if(radio24)radio.querySelector('strong').textContent=radio24;}
 C.hidden=S.onMap;
 q('#worldscene').hidden=!S.onMap;
 const surveyKey=q('#survey');surveyKey.hidden=!!S.onMap||!!S.enemy||!S.hp;surveyKey.setAttribute('aria-pressed',String(survey));
 const zv=q('#zoom');zv.hidden=S.onMap;zv.textContent=['＋','2×','−'][S.zoom];zv.setAttribute('aria-pressed',String(!!S.zoom));zv.setAttribute('aria-label',['Приблизить камеру','Максимальное приближение','Отдалить камеру'][S.zoom]);zv.title=['Приближение 1/3','Приближение 2/3','Общий план'][S.zoom];
 const panelShown=!!(S.onMap||!S.hp||inTalk||aim||drawerOpen);
 q('#drawer').hidden=!panelShown;
 q('.shell').classList.toggle('has-terminal',panelShown);
 q('#drawer-close').hidden=S.onMap||!S.hp;
 q('#drawer-title').textContent=S.onMap?'МАРШРУТНЫЙ ЛИСТ':compareKey?'СРАВНЕНИЕ':lootAt()?'ДОБЫЧА':({story:'ЖУРНАЛ',pack:'СНАРЯЖЕНИЕ',stats:'ПЕРСОНАЖ',maps:'КАРТЫ',region:'КАРТЫ',moscow:'КАРТЫ',metro:'КАРТЫ',settings:'МЕНЮ',attributes:'ХАРАКТЕРИСТИКИ',perks:'ПЕРКИ',crew:'ПРОФИЛИ КОМАНДЫ',bestiary:'ПОЛЕВОЙ СПРАВОЧНИК',origin:'ПРОИСХОЖДЕНИЕ',survival:'НАРУЧНЫЙ ТЕРМИНАЛ'}[tab]);
 q('.shell').classList.toggle('onmap',S.onMap);
 q('.shell').classList.toggle('chapter-local',Chapter.sector(S.zone));
 if(S.onMap){
  if(!freePreview28&&Expedition28.knownAt(area28().pos))selected??=S.journey?.to??S.mapAt;
  q('#worldscene').innerHTML=mapView();
 }
 q('#place').textContent=S.onMap?'Карта района':zones[S.zone].name;
 q('#district').textContent=zones[S.zone].tag;
 const hd=q('#hound74-profile');if(hd){hd.hidden=!!S.onMap||!S.hp||Hound74.inspect(S).mode==='stray';hd.disabled=!!S.enemy;}
 
 q('.shell').classList.toggle('fighting',!!S.enemy&&!!S.hp);
 const roadHud=q('#road-hud');if(roadHud){roadHud.hidden=!roadOn()||!S.hp;if(roadOn())roadHud.textContent=(S.enemy?(Apex33.spec(S.enemy.id)?.name.toUpperCase()||(S.enemy.id==='roadraider'?'МАРОДЁР':'СЛЕПЕНЬ'))+' · ОТХОД К ЗЕЛЁНОЙ ЗОНЕ':'МАРШРУТ: '+roadTitle(S.road25));}
 const life=Survival47.status(S),dPhase=Daylight47.conditions(S);
 q('#state').dataset.phase47=dPhase.phase;
 q('#state').textContent=!S.hp?'СВЯЗЬ ПОТЕРЯНА':S.enemy?'ВАШ ХОД / '+S.enemy.round:(life.weak?'СЛАБОСТЬ':running53()?'БЕГ':'ШАГ')+' / '+clockLabel()+' · '+dPhase.label.toUpperCase();
 const pb=q('#pulse47-btn');pb.classList.toggle('p47-danger',life.weak);pb.textContent=life.weak?'Пульс !':'Пульс';pb.disabled=!S.hp;
 const maxHP=Combat.maxHP(S),maxAP=Combat.maxAP(S),wd=currentAttack();readyState();
 const metric=(k,v,urgent=false)=>'<span class="metric'+(urgent?' p47-high':'')+'">'+k+' <b>'+v+'</b></span>';
 q('.console [data-tab=stats]').textContent=S.levelNotice?'Герой ↑':'Герой';
 q('.console [data-tab=stats]').classList.toggle('has-growth',!!S.levelNotice);
 q('#avatar').innerHTML='<img src="art/'+photo()+'.webp" alt="">';
 q('#meters').innerHTML=metric('ОЗ',S.hp+'/'+maxHP)+'<meter aria-label="Здоровье" value="'+S.hp+'" max="'+maxHP+'"></meter>'+metric(S.enemy?'ОД':'УРОВЕНЬ',S.enemy?S.ap+'/'+maxAP:Combat.level(S.xp))+metric('ГОЛ',S.hunger+'/9',life.hunger>=7)+metric('ЖАЖ',S.thirst+'/9',life.thirst>=7);
 const apString=Array.from({length:maxAP},(_,i)=>'<i'+(i<(S.enemy?S.ap:maxAP)?' class="lit"':'')+'></i>').join('');
 const ready=k=>({mag:mag(k),reserve:stock(k),fighting:!!S.enemy});
 const spare=Combat.describe({...S,hand:S.reserveHand}).w;
 q('#weapon-slot').innerHTML=FieldKit.weapon(S.hand||'fist',{...ready(S.hand),w:wd.w,active:true,available:!!S.hp&&!S.onMap})+
 FieldKit.weapon(S.reserveHand||'fist',{...ready(S.reserveHand),w:spare,active:false,empty:!S.hand&&!S.reserveHand,available:!!S.hp&&!S.onMap&&!!(S.hand||S.reserveHand)&&(!S.enemy||S.ap>=2)})+
 '<span class="apdots" title="'+(S.enemy?'Очки действия':'Очки действия за ход')+'" aria-label="Очки действия">'+apString+'</span>';
 q('#minimap').innerHTML=S.onMap?'<span>РАЙОН</span>':localDiagram(true);
 q('#minimap').hidden=hudLog;
 q('#log').hidden=!hudLog;
 q('#scope-map').setAttribute('aria-pressed',String(!hudLog));
 q('#scope-log').setAttribute('aria-pressed',String(hudLog));
 const dock=q('#combatbar');dock.hidden=!S.enemy||!S.hp;
 if(!dock.hidden){
  const e=S.enemy,human=humanEnemy(e),near=dist(S,e)===1,w=wd,wR=w.w.ranged,ac=w.ap+1,line=lineTo(e),mc=movementCost();
  const canAim=wR?!!(w.chance&&mag()):near, canHit=canAim&&(!w.w.burst||mag()>=w.w.burst);
  const actionWord=wR?(w.w.burst?'Очередь':w.w.laser?'Импульс':'Выстрел'):'Удар';
  const unavailable=wR?(line.blocked?'Нет линии':line.distance>reachGun()?'Далеко':!mag()?'Пусто':w.w.burst&&mag()<w.w.burst?'Мало зарядов':''):(!near?'Сблизиться':'');
  let extra=B('Толчок <small>2 ОД</small>','shove','',!near||S.ap<2||e.conditions.offBalance);
  if(human)extra+=B((S.stance==='crouch'?'Встать':'Присесть')+' <small>1 ОД</small>','stance',S.stance==='crouch'?'active':'',S.ap<1);
  if(e.id===TagRisk51.foe)extra+=B('Отойти <small>2 ОД</small>','tg51evade','road-exit-btn',S.ap<2);
  if(roadOn())extra+=B(roadBack33()?'Вперёд':'К выходу','roadexit','road-exit-btn',S.ap<mc&&!roadGateAt(S.x,S.y));
  if(roadBack33())extra+=B('Отступить','roadback33','road-exit-btn',S.ap<mc&&!roadGateAt(S.x,S.y));
  if(Sokol41.enemy(e))extra+=B((Gangs79.active(S.zone)?'Отступить у выхода':'Оторваться')+' <small>2 ОД</small>','sokretreat','',!Sokol41.canRetreat(S));
  if(S.inventory.grenade41>0)extra+=B('Граната ×'+S.inventory.grenade41+' <small>4 ОД</small>','use:grenade41','',S.ap<4||line.blocked||line.distance>5);
  if(wR)extra+=B('Перезарядка <small>2 ОД</small>','reload','',S.ap<2||mag()>=w.w.capacity||!stock());
  const contact=S.enemy?.warning31||S.enemy?.apex?.warning?'СМЕНИ ПОЗИЦИЮ':wR?(line.blocked?'ПРЕГРАДА':line.cover?'ЦЕЛЬ В УКРЫТИИ':line.distance>reachGun()?'ВНЕ ДАЛЬНОСТИ':Daylight47.ranged(S,line.distance)<0?'СЛАБЫЙ СВЕТ':'ЛИНИЯ ОТКРЫТА'):(human?'ЧЕЛОВЕК':'БЛИЖНИЙ БОЙ');
  dock.innerHTML='<div class="combatactions">'+B('Шаг <small>'+mc+' ОД</small>','close','',near||S.ap<mc)+B(actionWord+' <small>'+(unavailable||w.ap+' ОД · '+w.chance+'%')+'</small>','attack','',!canHit||S.ap<w.ap)+B('Прицел <small>'+ac+' ОД</small>','aim',aim?'active':'',!aim&&(!canAim||S.ap<ac))+B('Конец хода <small>↵</small>','turn','primary')+'</div><div class="tac-row">'+extra+'<span class="tac-status">'+contact+'</span></div>';
 }
 q('#spots').hidden=!!S.enemy||!S.hp;
 q('#spots').innerHTML=S.onMap?'<span class="route-status">ВНЕШНИЙ КОНТУР <b>'+clockLabel()+'</b></span>':(B(!life.canRun?'Бег недоступен':running53()?'Бег':'Двойной тап · бег','pace',running53()?'active':'',!life.canRun)+sceneGates52[S.zone].map(p=>B(p.n,p.a,'exit-'+p.kind,!eligible(p))).join(''));
 document.querySelectorAll('.console [data-tab]').forEach(x=>x.classList.toggle('active',panelShown&&(x.dataset.tab===tab||(x.closest('.console')&&x.dataset.tab==='stats'&&['perks','origin','crew','attributes'].includes(tab))||(x.dataset.tab==='maps'&&['metro','region','campaign','moscow'].includes(tab)))));
 q('#panel').innerHTML=panel();
 if(panelShown&&tab==='pack'&&!compareKey&&!lootAt())paintGearPreview49();
 if((S.enemy&&!useScene&&!heroLineUntil)||S.onMap||!S.hp)NpcVoice.endScene();
 else NpcVoice.sync(panelShown?q('#panel [data-speech]')?.dataset.speech:'');
 if(tab==='metro'&&!S.onMap){q('#station-search').value=filter;q('#line').value=lineFilter}
 q('#log').innerHTML=S.log.slice(0,8).map(x=>'<div>› '+x+'</div>').join('');
 draw();save();
 if(!Dance35.active()&&!Dream41.active()&&!Film42.active()&&!KurskFilm50.active()&&!Encounters42.active()&&!CityUI29.active()){
  if(!Film42.resumePending(S)&&!KurskFilm50.showPending(S,{
   canOpen:()=>KurskWorld50.active(S.zone)&&Front.playing(),
   onStart:()=>{stopMove();Soundscape.leave();NpcVoice.endScene();},
   onEnd:()=>{if(Front.playing())render();},
   save
  })&&Sokol41.m(S).dream)Dream41.open();
 }
}
document.addEventListener('pointerup',ev=>{
 // Mobile browsers retarget synthetic clicks to nearby labels; use the actual release position.
 if(!Front.playing()||useScene||S.onMap||!ev.isPrimary||ev.button!==0)return;
 const local=ev.target.closest?.('svg[data-localmap=full]');if(!local)return;
 const pt=local.createSVGPoint(),matrix=local.getScreenCTM();if(!matrix)return;
 pt.x=ev.clientX;pt.y=ev.clientY;const p=pt.matrixTransform(matrix.inverse());
 const [x,y]=Depot22.tile(S.zone,p.x,p.y);
 if(isTile(x,y)&&!S.enemy){waypoint={x,y};render();}
 else if(S.enemy){panFocus=[p.x,p.y];closeDrawer();}
});
document.addEventListener('click',ev=>{
 if(!Front.playing()||Dance35.active()||Dream41.active()||Film42.active()||KurskFilm50.active()||Encounters42.active()||useScene||flightCurrent76()||CityUI29.active()||S.road25?.exitPending||ev.target.closest?.('svg[data-localmap=full]'))return;
 const offer=ev.target.closest?.('[data-trade-id]');
 if(offer){
  if(!offer.disabled&&roadTrader()&&inTalk==='roadtrade'&&!S.enemy&&S.hp){
   const r=Trade25.exchange(S,offer.dataset.tradeId);
   if(r.ok){Soundscape.emit('paper',.62);say('Обмен: получено '+items[r.offer.receive.key].name.toLowerCase()+'.');}
   render();
  }
  return;
 }
 const node=ev.target.closest('[data-node]');if(node)return selectNode(node.dataset.node);
 const hiddenSite=ev.target.closest('[data-secret28]');if(hiddenSite)return pickSite28(hiddenSite.dataset.secret28);
 if(S.onMap&&ev.target.closest('#worldscene .map26-art'))return chooseGround28(ev);
 let b=ev.target.closest('button');if(!b||b.disabled)return;
 if(b.id==='zoom'){if(!S.onMap){S.zoom=(S.zoom+1)%3;panFocus=null;render();}return;}
 if(b.id==='locate'){panFocus=null;render();return;}
 if(b.id==='survey'){survey=!survey;render();return;}
 if(b.id==='world-action'){
  const item=visualPoints().find(v=>v.a===b.dataset.action);
  if(item&&eligible(item)&&!S.enemy&&!S.onMap)moveToPOI(item);
  return;
 }
 if(b.id==='avatar')return selectTab('stats');
 if(b.id==='minimap')return selectTab('maps');
 if(b.id==='drawer-close')return closeDrawer();
 if(b.id==='scope-map'||b.id==='scope-log'){hudLog=b.id==='scope-log';return render();}
 if(b.dataset.tab)return selectTab(b.dataset.tab);
 let a=b.dataset.do;if(!a)return;let [type,k]=a.split(':');
 if(type!=='sound'&&type!=='audio')Soundscape.emit('ui',.55);
 if(type==='car80')return VehicleUI80.action(k,false);
 if(type==='hound74'){commandHound74(k);return render();}
 if(type==='reset'){if(!window.confirm('Начать новую игру? Текущий прогресс будет удалён.'))return;return restart();}
 if(type==='cityopen'||type==='use'&&k==='moscowmap')return CityUI29.open();
 if(type==='roadexit'||type==='roadback33'){approachRoadExit(type==='roadback33');return render();}
 if(type==='freestart')return startFree28();
 if(type==='freestop'){stopHere28();return render();}
 if(type==='pickhidden')return pickSite28(k);
 if(type==='entersite')return openSite28(k);
 if(type==='avoiddetour'||type==='confirmdetour')return resumeNotice28(type==='avoiddetour');
 if(type==='campaign'){radio24=null;return selectTab('campaign');}
 if(type==='radio24-hide'){radio24=null;return render();}
 if(type==='mapzoom'&&S.onMap&&!S.journey){mapZoom26=!mapZoom26;render();q('[data-do=mapzoom]')?.focus();return;}
 if(type==='depot-map')return selectTab('maps');
 if(type==='bestiary')return selectTab('bestiary');
 if(type==='depot-walk'){
  if(waypoint&&!S.enemy){const p=waypoint;waypoint=null;closeDrawer();moveFree(p.x,p.y);}
  return;
 }
 if(type==='depotresolve'){
  if(inTalk==='depotpanel'&&S.hp&&!S.enemy&&!S.onMap){
   const r=Chapter22.resolve(S,k);if(r){q('#panel').scrollTop=0;say(r.log);xp(r.xp);sceneCue('depotpanel','operate');}
  }
  return render();
 }
 if(type==='vdnhresolve'){
  if(inTalk==='vdnhpanel'&&S.hp&&!S.enemy&&!S.onMap){
   const r=Chapter21.resolve(S,k);
   if(r){q('#panel').scrollTop=0;say(r.log);xp(r.xp);sceneCue('vdnhpanel','operate');}
  }
  return render();
 }
 if(type==='hub'){
  if(!Hub34.enabled(S,inTalk))return;
  const val=a.split(':')[2],p=Hub34.person(S,inTalk),cashBefore=Economy43.wallet(S);
  if(k==='show'&&val==='open'){if(Dance35.open(p.id,b))return;return render();}
  if(k==='panel'){if(!['home','trade','confirm','story'].includes(val))return;hubScreen34=val==='home'?'':val;q('#panel').scrollTop=0;return render();}
  if(k==='private'){if(val==='yes'&&hubScreen34==='confirm'&&Dance35.open(p.id,b,'meet'))return;return render();}
  const r=Hub34.transact(S,inTalk,k,val);
  if(r==='resolved'){Campaign24.recordQuest(S,'tri_water');xp(85);say(val==='public'?'Канистры вернулись в жилой зал. Здесь стало свободнее, а вода на рынке подешевела.':'Рынок наладил подвоз воды. Получено 22 новых рубля наличными.');}
  if(r==='bought'||r==='sold'){
   if(r==='sold'&&gun(val)&&!S.inventory[val]){const n=Arsenal22.count(S,val);if(n)get(gun(val).ammo,n);Arsenal22.set(S,val,0);}
   Soundscape.emit('paper',.62);say((r==='bought'?'Куплено: ':'Продано: ')+items[val].name+' · '+Economy43.money(Math.abs(Economy43.wallet(S)-cashBefore))+'.');
  }
  if(r==='recordAsked')say('«Последняя пластинка»: спроси Валю в жилом зале Тургеневской.');
  if(r==='recordDone'){xp(25);say(val==='air'?'Ночная смена пустила пластинку в эфир. Павел отдал тебе 6 новых рублей.':'Пластинку оставили клубу. Павел отдал тебе 6 новых рублей.');}
  if(r==='music')Soundscape.world(S.zone,false,false);
  if(r==='waited')say(Hub34.late(S)?'Зажглись вечерние лампы. Вышла новая смена.':'Утро. Торговцы поднимают створки.');
  if(r==='opted')q('#panel').scrollTop=0;
  return render();
 }
 if(type==='enc42'&&k==='journal'&&!S.enemy&&!S.onMap)return Encounters42.show(S);
 if(type==='film42'&&k==='archive'&&!S.enemy&&!S.onMap)return Film42.gallery(S);
 if(type==='sokretreat'){if(Sokol41.retreat(S)){turnAnim=null;enemyAnim=null;aim=false;say('За ближайшим поворотом ты оторвался.');}return render();}
 if(type==='soktarget'){if(Sokol41.focus(S,k)){Loot27.seed(S,S.enemy);aim=false;enemyAnim=null;}return render();}
 if(type==='p47')return handlePulse47(k);
 if(type==='tg51evade')return tgEvade51();
 if(['tg51choose','tg51event','tg51risk','tg51market'].includes(type))return tgChoose51(type,k);
 if(['ks50choose','ksEvent50','ksMarket50'].includes(type))return ksChoice50(type,k);
 if(['d48journal','l48entry','l48','mirresolve','mirlead48','mirEvent48','market48'].includes(type))return handleDistrict48(type,k);
 if(type==='ration47'){takeRation47(inTalk,k);return render();}
 if(type==='start46journal'&&StartRoute46.local(S.zone)&&!S.enemy&&!S.onMap){
  inTalk='start46-journal';drawerOpen=true;tab='story';q('#panel').scrollTop=0;return render();
 }
 if(type==='startresolve'){
  const p=StartLocal46.find(S,inTalk),allowed=StartLocal46.adjacent(S,p);
  const r=allowed&&StartJobs46.screen(S,inTalk)?.choices.some(v=>v.action==='startresolve:'+k)?StartJobs46.resolve(S,k):null;
  if(r){say(r.log);if(r.xp)xp(r.xp);for(const [id,n] of Object.entries(r.goods))get(id,n);sceneCue(inTalk,'operate');save();}
  return render();
 }
 if(type==='startEvent46'){
  const r=StartEvents46.resolve(S,inTalk,k);
  if(r){say(r.log);if(r.xp)xp(r.xp);const note=r.lead&&StartJobs46.hear(S,r.lead==='safePassage'?'safe':r.lead);if(note)say(note);inTalk=false;drawerOpen=true;save();}
  return render();
 }
 if(type==='r45board'&&Rok45.active(S.zone)&&!S.enemy&&!S.onMap){inTalk='rok45-board';drawerOpen=true;tab='story';q('#panel').scrollTop=0;return render();}
 if(type==='r45'||type==='rokEvent45'&&Rok45.active(S.zone)){
  const r=Rok45.resolve(S,inTalk,k);if(r){if(r.log)say(r.log);if(r.xp)xp(r.xp);if(r.quest)Campaign24.recordQuest(S,r.quest);if(r.film){const p=typeof r.film==='string'?['rokfinal',r.film]:r.film;Film42.checkpoint(S,...p);}if(!r.closed)sceneCue(inTalk,'operate');if(r.closed){inTalk=false;drawerOpen=false;}save();}return render();
 }
 if(type==='ch44'||type==='enc43'&&Cherk44.active(S.zone)){
  const r=Cherk44.resolve(S,inTalk,k);if(r){if(r.log)say(r.log);if(r.xp)xp(r.xp);if(r.quest)Campaign24.recordQuest(S,r.quest);if(r.film)Film42.checkpoint(S,...r.film);if(!r.closed)sceneCue(inTalk,'operate');if(r.closed){inTalk=false;drawerOpen=false;}save();}return render();
 }
 if(type==='east43'||type==='enc43'){
  const r=East43.resolve(S,inTalk,k);if(r){if(r.log)say(r.log);if(r.xp)xp(r.xp);if(r.quest)Campaign24.recordQuest(S,r.quest);if(r.film)Film42.checkpoint(S,'east',r.film);if(r.foe)beginBattle('east',r.foe);else if(!r.closed)sceneCue(inTalk,'operate');if(r.closed){inTalk=false;drawerOpen=false;}save();}return render();
 }
 if(type==='sok41'){
  const r=Sokol41.resolve(S,inTalk,k);
  if(r){
   say(r.log);if(r.xp)xp(r.xp);
   if(r.goods)for(const [name,count] of Object.entries(r.goods))get(name,count);
   if(k==='report'&&inTalk==='sok-sokol')Film42.checkpoint(S,'sokol',S.red40?.outcome==='quiet'?'quiet':'answer');
   if(r.foe){const flag=q('#sok-alert41');if(flag)flag.hidden=true;sokBannerUntil41=0;beginBattle('sokol',r.foe);}
   if(r.dream||r.gift||r.closed){inTalk=false;drawerOpen=false;}
   save();
  }
  return render();
 }
 if(type==='red40'){
  const r=Red40.resolve(S,inTalk,k);
  if(r){
   say(r.log);if(r.quest)Campaign24.recordQuest(S,r.quest);if(r.xp)xp(r.xp);
   if(r.enemy)beginBattle('scene',r.enemy);else sceneCue(inTalk,'operate');
   save();
  }
  return render();
 }
 if(type==='sukharesolve'){
  const r=inTalk==='sukhavault'&&!S.onMap&&!S.enemy&&S.hp?Sukha33.resolve(S,k):null;
  if(r){say(r.log);Campaign24.recordQuest(S,r.quest);xp(r.xp);sceneCue('sukhavault','operate');}
  return render();
 }
 if(type==='rizhresolve'){
  const r=inTalk==='rizhpanel'&&!S.onMap&&!S.enemy&&S.hp?Rizh32.resolve(S,k):null;
  if(r){say(r.log);Campaign24.recordQuest(S,r.quest);xp(r.xp);sceneCue('rizhpanel','operate');}
  return render();
 }
 if(type==='dispatchaccept'||type==='dispatchturnin'){
  if(inTalk==='dispatch32'&&S.hp&&!S.enemy&&!S.onMap){
   const r=(type==='dispatchaccept'?Dispatch32.accept:Dispatch32.turnIn)(S,k);
   if(r.ok){say(r.log);if(type==='dispatchturnin'){const n=Economy43.credit(S,r.job.cost+1);if(n)say('Расчёт за вылазку: '+Economy43.money(n)+'.');}sceneCue('dispatch32',type==='dispatchaccept'?'inspect':'give');}
  }
  return render();
 }
 if(type==='svibresolve'){
  if(inTalk==='svibgate'&&S.hp&&!S.enemy&&!S.onMap){const r=Sviblovo27.resolve(S,k);if(r){Campaign24.recordQuest(S,r.quest);xp(r.xp);say(r.log);sceneCue('svibgate','operate');}}
  return render();
 }
 if(type==='voice-replay'){NpcVoice.replay();return;}
 if(type==='lootpick'){const id=lootAt();if(id&&S.caches[id]?.stock[k])lootPick=k;return render();}
 if(type==='loottake'||type==='lootstack'){takeStash(k,type==='lootstack');return render();}
 if(type==='lootclose')return closeDrawer();
 if(type==='compare'){chooseComparison(k);return render();}
 if(type==='compareback'){compareKey=null;return render();}
 if(type==='comparewear'){
  if(!lootAt()&&compareKey===k&&items[k]?.slot&&S.inventory[k]&&(S[items[k].slot]!==k||chosenGear49(k)?.id!==Gear49.current(S,k)?.id)&&S.hp&&(!S.enemy||S.ap>=2)){
   wear(k,chosenGear49(k)?.id);compareKey=null;
  }
  return render();
 }
 if(type==='ready'){
  if(k==='current'){compareKey=null;packPick=S.hand;packFilter='hand';tab='pack';drawerOpen=true;aim=false;inTalk=false;}
  else if(k==='swap')readySwap();
  return render();
 }
 if(type==='packfilter'){compareKey=null;packFilter=k;packPick=null;gearChoice49=null;return render();}
 if(type==='packitem'){if(S.inventory[k]>0){packPick=k;gearChoice49=null;}return render();}
 if(type==='gearcopy'){const [base,id]=k.split('~');if(tab==='pack'&&!lootAt()&&Gear49.list(S,base).some(i=>i.id===id)){packPick=base;gearChoice49={base,id};}return render();}
 if(type==='gearwear'){const [base,id]=k.split('~');if(tab==='pack'&&!lootAt()&&items[base]?.slot){wear(base,id);compareKey=null;}return render();}
 if(type==='gearreserve'){const [base,id]=k.split('~');if(tab==='pack'&&!lootAt()&&!S.enemy&&base!==S.hand&&handItem(base)&&Gear49.select(S,base,id)){setReserve(base);if(gun(base))Arsenal22.set(S,base,Gear49.getLoaded(S,base));}return render();}

 if(type==='reserve'){setReserve(k);return render();}

 if(type==='voices'){NpcVoice.setEnabled(!NpcVoice.enabled());return render();}
 if(type==='sound'||type==='audio'){const channel=type==='sound'?'effects':k;Soundscape.set(channel,!Soundscape.on(channel));return render();}
 if(type==='title')return Front.fromGame();
 if(type==='save-slot'){save();say(Front.saveManual()?'Ручное сохранение записано.':'Не удалось записать ручное сохранение.');return render();}
 if(type==='go'||type==='ks50-short-yard')moveToAction(a);else if(type==='act')moveToAction(k);else if(type==='inspect')moveToAction('detail:'+k);else if(type==='map')moveToAction('map');else if(type==='citymap')moveToAction('citymap');else if(type==='pace'){if(!hurry53()&&Survival47.status(S).canRun){const note='Коснись земли один раз, чтобы идти. Два раза подряд, чтобы бежать.';say(note);showDistrictNotice(note);}}
 else if(type==='engage')engage();else if(type==='select')return selectNode(k);else if(type==='trip')startTrip(k);else if(type==='enter')enterWorld();
 else if(type==='use')use(k);else if(type==='lev')chooseYard(k);else if(type==='reload')reloadPistol();else if(type==='stance')changeStance();else if(type==='shove')shove();else if(type==='turn')enemyTurn();else if(type==='attack')attack();else if(type==='aim')toggleAim();else if(type==='target')attack(k,true);else if(type==='power')resolveChapter(k);else if(type==='report')reportChapter();else if(type==='skill')upgrade(k);else if(type==='focusstat'&&Attributes.defs[k])statDetail=k;else if(type==='trainstat'){const [a,d]=k.split(',');changePlayerAttribute(a,Number(d));}else if(type==='commitstats')commitLegacyBuild();else if(type==='origin')pickOrigin(k);else if(type==='perkview')selectedPerk=k;else if(type==='perk')takePerk(k);else if(type==='craft')improveKnife();else if(type==='close')approach();else if(type==='restart')return Front.fromGame();
 render();
});
function restart(profile){reopenPulse47=false;pulseMap47=false;pulseCity47=false;pulseChoice47=null;paidScene48=null;lanternResult48='';lanternNode48='intro';lanternBarks48={};radio24=null;supportFx31=null;cancelUse();Soundscape.leave();NpcVoice.endScene();npcReply='';S=defaults();migrate();readyState();packPick=null;packFilter='all';compareKey=null;lootPick=null;pendingStash=null;if(profile){S.profile=Creator.sane(profile);S.origin=S.profile.origin;S.attributes=Attributes.start(S.profile.attributes);S.hp=Combat.maxHP(S);S.ap=Combat.maxAP(S);Film42.fresh(S);}drawerOpen=!profile;legacyDraft=null;levBark=0;levBarked=false;panFocus=null;tab=profile?'story':'origin';inTalk=false;stopMove();trip=null;selected=null;aim=false;turnAnim=null;enemyAnim=null;Visuals.clear();cameraZone='';render()}
document.addEventListener('keydown',e=>{if(!Front.playing())return;if((e.key==='Enter'||e.key===' ')&&e.target.matches('[data-node]')){e.preventDefault();return selectNode(e.target.dataset.node);}if((e.key==='Enter'||e.key===' ')&&e.target.matches('[data-secret28]')){e.preventDefault();return pickSite28(e.target.dataset.secret28);}if(e.key==='Escape'&&!S.onMap)closeDrawer();if(e.key==='Enter'&&S.enemy&&!e.repeat&&e.target===document.body){enemyTurn();render()}});
document.addEventListener('input',e=>{if(e.target.id!=='station-search')return;filter=e.target.value;q('#stations').innerHTML=listStations()});
document.addEventListener('change',e=>{if(e.target.id!=='line')return;lineFilter=e.target.value;q('#route-map').innerHTML=diagram();q('#stations').innerHTML=listStations()});
const iso=(x,y)=>Depot22.point(S.zone,x,y);
function eligible(p){if(p.a.startsWith('house74-')||p.a==='hound74-waiting')return Story74.points(S).some(q=>q.a===p.a);if(p.a.startsWith('tg51-'))return !!tgAt51(p.a);if(p.contract50)return ksQuest50().yardShortcutOpen;if(p.a.startsWith('ks50-'))return !!ksAt50(p.a);if(p.a.startsWith('depot49-'))return true;if(d48owns(p.a))return !!d48at(p.a);if(p.a.startsWith('ration-'))return !!rationAt47(p.a);if(StartLocal46.owns(p.a))return !!StartLocal46.find(S,p.a);if(Rok45.active(S.zone)&&(p.a.startsWith('r45-')||p.a==='rok45-event'))return !!Rok45.at(S,p.a);if(Cherk44.active(S.zone)&&(p.a.startsWith('ch44-')||p.a==='east43-encounter'))return !!Cherk44.at(S,p.a);if(East43.active(S.zone)&&p.a.startsWith('east43-'))return !!East43.at(S,p.a);if(Sokol41.active(S.zone)&&p.a.startsWith('sok-'))return !!Sokol41.at(S,p.a);if(Red40.active(S.zone)&&Red40.knows(p.a))return !!Red40.at(S,p.a);if(Hub34.active(S.zone)&&p.a.startsWith('hub34-'))return !!Hub34.person(S,p.a);if(p.a==='roadback33')return !!roadBack33();if(S.zone==='sukha'&&Sukha33.ids.includes(p.a))return Sukha33.visibleLocs(S).some(q=>q.a===p.a);if(p.a==='roadexit')return roadOn();if(p.a==='roadtrade')return roadTrader();if(p.a.startsWith('go:'))return gateOpen(p.a.slice(3));if(p.a==='lev')return meetLev()&&S.yardDeal!=='won';
 if(Cache.definition(S,p.a))return cashAvailable43(p.a);
 if(['ira','vera','denis','switchgear'].includes(p.a))return true;return !(S.flags[p.a]||(p.a==='pump'&&S.flags.valve))}
const castNames=new Set(['ira','vera','denis','lev','cat','vdnhcontact','depotcontact','gardencontact','roadtrade','svibcontact','babushcontact','medvedcontact','rizhcontact','sukhacontact']);
function marker(p){
 if(p.kind==='local'||p.kind==='world'){
  const [x,y]=Gates23.middle(S.zone,gateCells(p))||iso(p.x,p.y);return {x,y,w:50,h:25,floor:y,shape:'gate'};
 }
 const box=boxAt(p.a);
 if(box)return {x:box.x,y:box.y-box.size*.33,w:box.size*.50,h:box.size*.37,floor:box.y,shape:'box'};
 if(p.d){const d=p.d,i=propArt[d.sprite],w=i?.naturalWidth?d.h*i.naturalWidth/i.naturalHeight:d.h;return {
  x:d.x,y:d.y-(d.mount||0)-d.h*.46,w:Math.max(14,w*.48),h:Math.max(13,d.h*.52),floor:d.y,shape:'prop'};
 }
 const [gx,gy]=iso(p.x,p.y);
 if(p.a==='house74-dog'||p.a==='hound74-waiting'||p.a==='house74-foe')return {x:gx,y:gy-16,w:32,h:23,floor:gy,shape:'actor'};
 if(p.a.startsWith('sok-car80-')){const [cx,cy]=iso(...Vehicles80.defs[p.a.slice(10)].body);return {x:cx,y:cy-45,w:65,h:44,floor:cy+20,shape:'set'};}
 if(p.a.startsWith('depot49-'))return {x:gx,y:gy-p.h*.44,w:22,h:p.h*.48,floor:gy,shape:'set'};
 if(p.sokBody)return {x:gx,y:gy-16,w:49,h:20,floor:gy,shape:'body'};
 if(p.a.startsWith('body-')){
  const id=p.a.slice(5),pose=Corpse27.bodies(S).find(r=>r.id===id),dir=pose?.dir||(id==='lev'?-1:1);
  return {x:gx+dir*27,y:gy-2,w:49,h:20,floor:gy,shape:'body'};
 }
 if(p.kind==='ration47'||sleepAt47(p.a))return {x:gx,y:gy-16,w:38,h:21,floor:gy,shape:'set'};
 if(p.prop==='sign')return {x:gx,y:gy-48,w:62,h:25,floor:gy,shape:'set'};
 if(p.sprite||castNames.has(p.a))return {x:gx,y:gy-(p.a==='cat'?13:53),w:p.a==='cat'?20:24,h:p.a==='cat'?16:48,floor:gy,shape:'actor'};
 const x=p.sx??gx,y=p.sy??gy-13;
 return {x,y,w:p.kind?33:30,h:p.kind?28:31,floor:(p.sy??gy)+9,shape:p.kind?'gate':'set'};
}
function hitPoint(x,y){
 let pick=null,best=2.1;
 for(const p of visualPoints())if(eligible(p)||locked52(p)){
  if(isGate(p)){const [i,j]=Depot22.tile(S.zone,x,y);if(inGate(p,i,j)||Navigation52.doorHit(layout(),p,x,y))return p;continue;}
  const m=marker(p), rx=Math.max(m.w,25),ry=Math.max(m.h,20);
  // Hit tests use the same prop placement as rendering, with gentle touch padding.
  const k=((x-m.x)/rx)**2+((y-m.y)/ry)**2;
  if(k<=1.28&&k<best){best=k;pick=p;}
 }
 return pick;
}
const boardCoords=e=>{
 const r=C.getBoundingClientRect();return [((e.clientX-r.left)*view.w/r.width-camera.x)/camera.z,((e.clientY-r.top)*view.h/r.height-camera.y)/camera.z];
};
function currentFocus(sx,sy){
 if(useScene||pendingStash||S.onMap||S.enemy||!S.hp||inTalk||drawerOpen||aim)return null;
 const points=visualPoints().filter(eligible);
 if(intent&&motion)return points.find(p=>p.a===intent)||null;
 if(hoverWorld&&!motion&&hoverWorld.zone===S.zone){
  const found=points.find(p=>p.a===hoverWorld.a);if(found)return found;
 }
 let pick=null,best=10;
 if(motion)return null;
 for(const p of points){
  const m=marker(p),cx=m.x*camera.z+camera.x,cy=m.y*camera.z+camera.y;
  if(cx<20||cx>view.w-16||cy<28||cy>view.h-16)continue;
  const dd=isGate(p)?Math.min(...gateCells(p).map(([x,y])=>Math.abs(sx-x)+Math.abs(sy-y))):Math.abs(sx-p.x)+Math.abs(sy-p.y),cost=dd+(p.kind?.28:0)+Math.abs(m.x-iso(sx,sy)[0])*.0027;
  if(dd<=1&&cost<best){pick=p;best=cost;}
 }
 return pick;
}
function clearFocus(){
 const b=q('#world-action');if(b){b.hidden=true;delete b.dataset.action;}
}
function activePrompt(p){
 const b=q('#world-action');
 if(!p||motion){if(!b.hidden)clearFocus();return;}
 const shift=sleepAt47(p.a),text=shift?p.n+' · '+shift.label:p.kind==='detail'?'Осмотреть · '+p.n:(p.sprite||castNames.has(p.a))&&p.a!=='cat'?'Поговорить · '+p.n:p.kind?p.n:'Осмотреть · '+p.n;
 if(b.dataset.action!==p.a||b.hidden){
  b.dataset.action=p.a;b.querySelector('strong').textContent=text;b.hidden=false;
 }
}
C.addEventListener('pointerdown',e=>{if(S.onMap||useScene||!e.isPrimary)return;drag={id:e.pointerId,x:e.clientX,y:e.clientY,moved:false};C.setPointerCapture?.(e.pointerId);});
C.addEventListener('pointermove',e=>{
 if(!drag||drag.id!==e.pointerId){
  if(e.pointerType==='mouse'&&!S.enemy&&!S.onMap){
   const f=hitPoint(...boardCoords(e)),a=f?.a||null;
   if(a!==hoverWorld?.a){hoverWorld=a?{a,zone:S.zone}:null;requestPaint();}
  }
  return;
 }
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(!drag.moved&&Math.hypot(dx,dy)<8)return;
 const r=C.getBoundingClientRect();if(!panFocus)panFocus=[(view.w*.5-camera.x)/camera.z,(view.h*.66-camera.y)/camera.z];
 panFocus=[Math.max(0,Math.min(layout().w,panFocus[0]-dx*view.w/(r.width*camera.z))),Math.max(0,Math.min(layout().h,panFocus[1]-dy*view.h/(r.height*camera.z)))];
 drag.x=e.clientX;drag.y=e.clientY;drag.moved=true;hoverWorld=null;requestPaint();
});
C.addEventListener('pointercancel',()=>{drag=null;hoverWorld=null;requestPaint();});
C.addEventListener('pointerleave',()=>{hoverWorld=null;requestPaint();});
C.addEventListener('pointerup',e=>{if(!e.isPrimary||e.button>0)return;if(drag?.moved){drag=null;lastTap=null;return;}drag=null;const [x,y]=boardCoords(e);
 if(S.hp<=0||S.onMap||useScene||flightCurrent76()||S.road25?.exitPending)return;
 if(!S.enemy){
 const t=idleThreats().find(t=>{const [tx,ty]=iso(t.x,t.y);return Math.hypot(tx-x,ty-22-y)<36;});
 if(t){engage(t);render();return;}
 const pick=hitPoint(x,y),[tx,ty]=Depot22.tile(S.zone,x,y);
 const tap={zone:S.zone,at:performance.now(),x:e.clientX,y:e.clientY,key:pick?.a??[tx,ty].join(',')};
 if(motion&&Locomotion53.changed(lastTap,tap)){
  lastTap=null;
  // Severe hunger or thirst may veto the sprint, but must not redirect or rewind the walk.
  if(pendingRoute52)pendingRoute52[3]=Survival47.status(S).canRun?'run':null;else hurry53();
  render();return;
 }
 lastTap=pick||isTile(tx,ty)?tap:null;
 if(pick){moveToPOI(pick);return;}
 walk(tx,ty);render();return;}
 if(Sokol41.enemy(S.enemy)){
  const f=Sokol41.other(S).find(v=>{const [u,w]=iso(v.x,v.y);return Math.hypot(u-x,w-y-(v.id==='sokdog41'?22:52))<35;});
  if(f&&Sokol41.focus(S,f.slot41)){Loot27.seed(S,S.enemy);aim=false;enemyAnim=null;render();return;}
 }
 if(S.enemy){let [ex,ey]=iso(S.enemy.x,S.enemy.y);if(Math.hypot(ex-x,ey-(S.enemy.id==='lev'?48:23)-y)<(S.enemy.id==='lev'?50:36)){toggleAim();render();return}}
 const [tx,ty]=Depot22.tile(S.zone,x,y);walk(tx,ty);
 render();
});
function poly(p,c,stroke){g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fillStyle=c;g.fill();if(stroke){g.strokeStyle=stroke;g.lineWidth=1;g.stroke()}}
function bar(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
function oval(x,y,rx,ry,c){g.beginPath();g.ellipse(x,y,rx,ry,0,0,Math.PI*2);g.fillStyle=c;g.fill()}
function arch(x,y,w,h,c){g.fillStyle=c;g.beginPath();g.moveTo(x,y);g.lineTo(x,y-h+w/2);g.arc(x+w/2,y-h+w/2,w/2,Math.PI,0);g.lineTo(x+w,y);g.fill()}
function rnd(s){return ((Math.imul(s+37,2654435761)>>>0)%1777)/1777}
function block(x,y,w,d,h,side='#49463a',front='#655944',roof='#74644a'){
 poly([[x,y],[x+w,y+d],[x+w,y+d+h],[x,y+h]],front);poly([[x+w,y+d],[x+w+34,y+d-17],[x+w+34,y+d+h-17],[x+w,y+d+h]],side);poly([[x,y],[x+34,y-17],[x+w+34,y+d-17],[x+w,y+d]],roof);
}
function surface(){
 const a=g.createLinearGradient(0,0,0,380);a.addColorStop(0,'#2b3432');a.addColorStop(.52,'#825840');a.addColorStop(1,'#393b30');g.fillStyle=a;g.fillRect(0,0,1040,620);
 oval(770,79,53,53,'#bf8455');for(let i=0;i<36;i++){let x=i*31,y=120+rnd(i)*88;bar(x,y,23,260-y,'#3b3b32');if(i%3===0)bar(x+8,y-17,4,22,'#37362e')}
 poly([[0,264],[1040,254],[1040,620],[0,620]],'#31362b');
 // Leningradsky clock facade; Kazansky tower and Yaroslavsky gable anchor the skyline.
 block(48,157,286,16,134,'#3b3f36','#514e40','#6d6750');for(let i=0;i<7;i++){arch(67+i*37,266+i*2,18,57,'#202821');bar(65+i*37,200+i*2,22,3,'#81775c')}
 block(128,123,81,4,115,'#333a31','#686257','#807458');oval(166,151,21,21,'#37372b');oval(166,151,16,16,'#ba9b69');g.strokeStyle='#4b4534';g.beginPath();g.moveTo(166,151);g.lineTo(159,141);g.moveTo(166,151);g.lineTo(179,149);g.stroke();
 block(715,164,218,14,137,'#554031','#705540','#775e47');for(let i=0;i<5;i++)arch(737+36*i,270+i*2,19,40,'#232a23');block(795,100,64,3,121,'#4e3e32','#725444','#886954');
 poly([[779,117],[873,122],[856,98],[842,91],[836,75],[819,68],[812,43],[800,78],[788,92]],'#695243');poly([[816,39],[811,80],[822,78]],'#b49a62');
 block(398,153,220,8,121,'#393c34','#605747','#64614d');poly([[381,160],[443,104],[491,147],[526,112],[616,157],[606,172],[391,169]],'#414e41');for(let i=0;i<5;i++)arch(422+35*i,241+i,18,52,'#232723');
 for(let i=0;i<55;i++){let x=rnd(i*7)*1040,y=157+rnd(i*3)*112;bar(x,y,9+rnd(i*8)*11,2,'#2c3028')}
 g.font='bold 14px monospace';g.fillStyle='#c1aa79';g.fillText('ЛЕНИНГРАДСКИЙ',68,190);g.fillText('ЯРОСЛАВСКИЙ',435,181);g.fillText('КАЗАНСКИЙ',766,182);
}
function underground(){
 const gr=g.createLinearGradient(0,0,0,440);
 gr.addColorStop(0,'#191e19');gr.addColorStop(.53,S.zone==='station'?'#514630':S.zone==='relay'?'#293931':'#362c25');gr.addColorStop(1,'#101710');g.fillStyle=gr;g.fillRect(0,0,1040,620);
 if(S.zone==='station'){
  for(let i=0;i<6;i++){let x=10+i*174;arch(x,290,161,205,'#827452');arch(x+10,290,141,179,'#685d43');arch(x+25,290,111,164,'#282d24');oval(x+79,169,26,34,'#7f6339');oval(x+79,169,18,27,'#a2844a');bar(x+79,150,9,38,'#b39960');bar(x+1,258,14,35,'#9b8760')}
 }else{
  for(let i=0;i<7;i++)arch(20+i*150,297,138,178,S.zone==='relay'?'#3e4d3e':'#50453a');
  for(let i=0;i<7;i++)arch(29+i*150,296,120,158,'#282d26');
  bar(0,124,1040,9,'#171c17');bar(0,138,1040,4,'#84654b');bar(0,154,1040,8,'#383d31');
  for(let i=0;i<18;i++)bar(i*64,122,4,45,'#8c7861');
 }
 poly([[0,275],[1040,275],[1040,620],[0,620]],'#292e25');
}
function kiosk(x,y){block(x-82,y-87,128,14,71,'#292a21','#514738','#80644b');bar(x-55,y-68,72,29,'#222821');bar(x-58,y-38,79,5,'#8f6344');g.font='bold 14px monospace';g.fillStyle='#d3b67d';g.fillText('КИОСК',x-48,y-73)}
function pump(x,y){block(x-51,y-78,96,10,75,'#344739','#58634a','#67664b');oval(x,y-37,23,23,'#24362c');oval(x,y-37,15,15,'#875849');bar(x-2,y-54,4,34,'#392b23');bar(x-17,y-39,34,4,'#392b23');bar(x+50,y-32,105,14,'#63533f');bar(x+50,y-32,105,4,'#827057');oval(x+124,y-94,17,17,'#6b3429');oval(x+124,y-94,6,6,'#ef7a51')}
function consoleBox(x,y){block(x-90,y-84,161,14,74,'#29453b','#486456','#6d7152');bar(x-69,y-64,82,38,'#171d17');bar(x-57,y-54,58,18,'#8db177');bar(x+22,y-45,35,6,'#bc9c63');for(let i=0;i<5;i++)oval(x+22+i*8,y-34,2,2,i===1?'#e7b075':'#ae5e49')}
function person(x,y,c,flash){oval(x+5,y+2,24,9,'#0007');poly([[x-12,y-27],[x+10,y-26],[x+15,y-4],[x+4,y],[x-3,y-17],[x-8,y],[x-19,y-2]],'#263024');poly([[x-12,y-51],[x+11,y-49],[x+16,y-26],[x-1,y-20],[x-16,y-29]],flash?'#ff8b67':c);bar(x-12,y-47,5,17,'#a38d5e');bar(x+8,y-46,8,16,'#242923');oval(x,y-59,11,12,'#b39871');poly([[x-14,y-58],[x-12,y-66],[x-3,y-72],[x+9,y-67],[x+13,y-60]],'#3c4b35');bar(x+3,y-58,9,2,'#3f342a')}
function rat(x,y,flash){oval(x,y+3,33,10,'#0007');g.beginPath();g.moveTo(x-16,y-9);g.bezierCurveTo(x-51,y-12,x-52,y+13,x-63,y+7);g.strokeStyle='#9b6b56';g.lineWidth=4;g.stroke();oval(x-8,y-17,28,18,flash?'#ff9870':'#6d5645');oval(x+18,y-12,16,10,'#987663');oval(x+6,y-25,7,9,'#ac816c');oval(x+21,y-17,2,2,'#ffd092');oval(x+33,y-11,4,3,'#2a2119');bar(x-16,y-4,9,4,'#b39173');bar(x+13,y-4,9,4,'#b39173')}
function sprite(k,x,y,h,fallback,flip=false,widthScale=1,pose={}){
 const i=actors[k]||(k.startsWith('prop')?propArt[k.slice(4)]:null);if(!i?.complete||!i.naturalWidth){fallback?.();return;}
 const w=h*i.naturalWidth/i.naturalHeight*widthScale;
 SceneCraft.contact(g,x,y,Math.min(w*.47,31),7,S.zone!=='square'&&S.zone!=='yard');
 g.save();g.translate(x+(pose.dx||0),y-(pose.lift||0));g.rotate(pose.angle||0);g.scale(flip?-1:1,pose.ys||1);
 g.imageSmoothingEnabled=true;g.imageSmoothingQuality='medium';
 g.drawImage(i,-w/2+(pose.ax||0),-h,w,h);
 g.restore();
 if(pose.gear49)GearLook49.draw(g,{x,y,h,w,key:k,pose,dir:flip?-1:1,...pose.gear49});
}
function paintFocus(p,active=false){
 const m=marker(p),x=m.x,y=m.y,sx=x*camera.z+camera.x,sy=y*camera.z+camera.y;
 if(sx<10||sx>view.w-10||sy<31||sy>view.h-12)return;
 if(m.shape==='actor'&&!active)return;
 SceneCraft.corners(g,x,y,m.w+3,m.h+3,active,active?.91:.58);
}
let reachCache={stamp:'',tiles:new Map()};
function battleRange(){
 if(!S.enemy||!S.ap)return null;
 const e=S.enemy,mc=movementCost(),steps=Math.floor(S.ap/mc),stamp=[S.zone,S.x,S.y,e.x,e.y,S.ap,mc].join(',');
 if(stamp!==reachCache.stamp){
  const tiles=new Map([[S.x+','+S.y,0]]), queue=[[S.x,S.y,0]];
  for(let i=0;i<queue.length;i++){
   const [x,y,d]=queue[i];if(d===steps)continue;
   for(const [dx,dy] of dirs){const nx=x+dx,ny=y+dy,k=nx+','+ny;if(step52(x,y,nx,ny)&&!(nx===e.x&&ny===e.y)&&!tiles.has(k)){tiles.set(k,d+1);queue.push([nx,ny,d+1]);}}
  }
  reachCache={stamp,tiles};
 }
 return reachCache.tiles;
}
const artisanalLight={
 sviblovo:[[487,376,188,'#efac6d18'],[1214,469,220,'#e1a35525']],
 babush:[[718,442,207,'#7cd4c522'],[1439,345,112,'#bd574631']],
 botanic:[[170,407,238,'#e3b57133'],[1166,515,212,'#95c5a025'],[1014,615,264,'#a4a15f16']],
 depot:[[416,505,205,'#b5c3a21b'],[1130,550,207,'#e1b06d1a'],[1457,657,225,'#a7826829'],[811,871,244,'#a3bccf26']],
 square:[[184,415,170,'#a2b9ae18'],[672,278,230,'#efc89215']],
 yard:[[730,315,230,'#b0c4b619']],
 service:[[180,98,133,'#ff785225'],[730,345,210,'#a8b69312']],
 relay:[[425,228,128,'#bb6f4720']],
 station:[[265,88,103,'#efb76d1a'],[609,163,115,'#dfac6420'],[838,159,108,'#e1b57220'],[1000,228,125,'#9cced324']],
 prospekt:[[350,345,240,'#e1a35525'],[790,310,230,'#81aab827']],
 vdnh:[[281,319,166,'#e5b46d29'],[694,438,175,'#5babab26'],[850,234,140,'#8eacbf20']],
 post:[[748,344,217,'#e09d4b28'],[279,257,156,'#83adc01f']]
};
function lightPool(x,y,r,ink){
 const pool=g.createRadialGradient(x,y,0,x,y,r);pool.addColorStop(0,ink);pool.addColorStop(1,ink.slice(0,7)+'00');
 g.fillStyle=pool;g.fillRect(x-r,y-r,2*r,2*r);
}
function drawStartSign46(p,x,y){
 const fixed=StartJobs46.effects(S).signCorrected,kazan=p.a==='start-kazan-sign',open=StartRoute46.returnAllowed(S);
 const tall=49,label=kazan?(open?'К КОЛЬЦЕВОЙ':'ПРОХОД ЗАКРЫТ'):(fixed?'→ КОЛЬЦЕВАЯ':'← ГРУЗОВОЙ ДВОР'),width=kazan?122:128;
 g.save();SceneCraft.contact(g,x,y,40,9,true);
 g.lineWidth=4;g.strokeStyle='#403b2e';g.beginPath();g.moveTo(x-23,y);g.lineTo(x-23,y-tall);g.moveTo(x+23,y);g.lineTo(x+23,y-tall);g.stroke();
 g.fillStyle=kazan&&!open?'#504137':'#3e4e41';g.fillRect(x-width/2,y-tall-18,width,25);
 g.strokeStyle=kazan&&!open?'#c2976a':'#a0b49a';g.lineWidth=1;g.strokeRect(x-width/2+.5,y-tall-17.5,width-1,24);
 g.font='bold 11px sans-serif';g.textAlign='center';g.fillStyle='#efe5ba';g.fillText(label,x,y-tall-2);g.restore();
}
function drawNPC(k,tx,ty,height,tint,hero,fx,now){
 const [x,y]=iso(tx,ty),dir=Math.sign(hero[0]-x)||1,active=fx?.actor===k;
 const gest=Visuals.reduced.matches?0:active?Math.sin(fx.p*Math.PI):NpcVoice.speaking(k)?(.16+.13*Math.sin(now/190)):0;
 const talking=active||inTalk===k||k==='nadya'&&NpcVoice.speaking('nadya'),breath=ambientOn?Math.sin(now/585+tx)*.008:0;
 sprite(k,x,y,height,()=>person(x,y,tint,false),talking&&dir<0,1,{dx:dir*gest*4,angle:dir*gest*.07,ys:1+breath+gest*.022,ink:talking?'#a1c88a38':null,...(Loot27.spec(k)?{gear49:bodyVisual49(Loot27.spec(k).clothing,Loot27.spec(k).weapon)}:{})});

}
const spoken=key=>(SpeechBank[key]||Chapter21.lines[key]||Chapter22.lines[key]||Garden24.lines[key]||RoadScene25.speech[key])?.text||'';
const voiceButton=()=>B('▶ Повторить реплику','voice-replay','voice-replay');
function dialogue(who,job,words,choices,ids=[],stage=''){
 const name={ira:'Дежурная Ира',vera:'Фельдшер Вера',denis:'Связист Денис',lev:'Караульный Лев',nadya:'Дежурная Надя',timur:'Механик Тимур',inga:'Смотрительница Инга',zoya:'Торговка Зоя',marta:'Марта, приёмщица',medguide31:'Нина, сотрудница пункта выдачи',asya32:'Ася, диспетчер Рижской',sukhacast33:'Тамара, хранительница',redrenat:'Ренат, связист',redsima:'Сима, диспетчер',stationmerc:'Наёмник'}[who];
 const key=ids.filter(id=>SpeechBank[id]||Chapter21.lines[id]||Chapter22.lines[id]||Garden24.lines[id]||RoadScene25.speech[id]).join(',');
 return '<section class="dialogue-frame"'+(key?' data-speech="'+key+'"':'')+'><img class="dialogue-face" src="art/'+who+'face.webp" alt=""><div class="dialogue-body"><div class="tag">'+job+'</div><h3>'+name+'</h3><p>'+words+'</p>'+(stage?'<small class="dialogue-stage">'+stage+'</small>':'')+'</div></section>'+(key?voiceButton():'')+A(choices);
}
function radioUI(id,channel,choices=[]){
 return '<section class="radio-voice" data-speech="'+id+'"><div class="tag">'+channel+'</div><p>«'+spoken(id)+'»</p></section>'+voiceButton()+A(choices);
}
function frameCamera(sx,sy){
 const blend=!!(inTalk&&S.zoom&&!panFocus), who=inTalk&&(ksAt50(inTalk)||d48at(inTalk)||StartLocal46.find(S,inTalk)||Rok45.at(S,inTalk)||Cherk44.at(S,inTalk)||East43.at(S,inTalk)||Sokol41.at(S,inTalk)||Red40.at(S,inTalk)||POI[S.zone].find(p=>p.a===inTalk));
 let [px,py]=panFocus||iso(sx,sy);
 if(blend&&who){const wp=iso(who.x,who.y);px=(px+wp[0])/2;py=(py+wp[1])/2;}
 const z=Math.max(view.h/layout().h,Math.min([TagWorld51.active(S.zone)||KurskWorld50.active(S.zone)||District48.active(S.zone)||StartRoute46.active(S.zone)||Rok45.active(S.zone)||Cherk44.active(S.zone)||East43.active(S.zone) ? (S.enemy ? .84 : inTalk ? .78 : .62) : Sokol41.active(S.zone)||Red40.active(S.zone)||Hub34.active(S.zone)||S.zone==='sukha'||S.zone==='rizh'||S.zone==='medved'||S.zone==='botanic'||Field27.active(S.zone)||roadOn()?.86:1,1.56,2.18][S.zoom]||1,Math.max(1,(view.h-38)/114)));
 const axis=(v,extent,world)=>world*z<=extent?(extent-world*z)/2:Math.min(0,Math.max(v,extent-world*z));
 const floor=Math.min(view.h-19,Math.max(view.h*(blend?.75:TagWorld51.active(S.zone)||KurskWorld50.active(S.zone)||District48.active(S.zone)||StartRoute46.active(S.zone)||Rok45.active(S.zone)||Cherk44.active(S.zone)||East43.active(S.zone)||Sokol41.active(S.zone)||Red40.active(S.zone)||Hub34.active(S.zone)||S.zone==='sukha'||S.zone==='rizh'||S.zone==='medved'||S.zone==='botanic'||Field27.active(S.zone)||roadOn()?.76:.70),z*115+11));
 return {z,x:axis(view.w*(blend?.34:.5)-px*z,view.w,layout().w),y:axis(floor-py*z,view.h,layout().h)};
}
function sizeScene(){
 const rect=C.parentElement.getBoundingClientRect();
 if(rect.width<=0||rect.height<=0)return;
 const d=Math.min(2,window.devicePixelRatio||1,1920/rect.width,1040/rect.height),w=Math.round(rect.width*d),h=Math.round(rect.height*d);
 if(C.width!==w||C.height!==h){C.width=w;C.height=h;cameraZone='';}
 view.h=1040*h/w;view.d=w/1040;
}
function updateCamera(sx,sy,now){
 const next=frameCamera(sx,sy), prior=camera;
 const t=Visuals.reduced.matches||S.zone!==cameraZone||drag?.moved?1:1-Math.exp(-Math.max(3,Math.min(50,now-cameraTime))/57);
 cameraTime=now;cameraZone=S.zone;
 const lerp=k=>Math.abs(next[k]-prior[k])<(k==='z'?.0008:.34)?next[k]:prior[k]+(next[k]-prior[k])*t;
 camera={z:lerp('z'),x:lerp('x'),y:lerp('y')};
 cameraMoving=camera.z!==next.z||camera.x!==next.x||camera.y!==next.y;
}
function drawProp(d,act){
 const i=propArt[d.sprite];if(!i?.complete||!i.naturalWidth)return;
 const w=d.h*i.naturalWidth/i.naturalHeight, y=d.y-(d.mount||0)-(d.pallet?5:0);
 if(d.mount)SceneCraft.mount(g,d.x,d.y,w,d.mount);
 else if(d.pallet)SceneCraft.pallet(g,d.x,d.y,w);
 else if(!d.flat)SceneCraft.contact(g,d.x,d.y-1,Math.min(w*.59,52),Math.min(12,w*.145),S.zone!=='square'&&S.zone!=='yard');
 g.drawImage(i,d.x-w/2,y-d.h+1,w,d.h);
 if(d.sprite==='valve'&&act?.id==='pump'&&!Visuals.reduced.matches){
  const turn=Visuals.ease(Math.max(0,(act.p-.18)/.68))*Math.PI*2;
  g.save();g.translate(d.x+w*.006,d.y-d.h*.919);g.scale(1,.49);
  const rad=w*.139;
  g.fillStyle='#322219';g.beginPath();g.arc(0,0,rad,0,Math.PI*2);g.fill();
  g.rotate(turn);g.lineWidth=1.04;g.strokeStyle='#ae695a';
  for(let n=0;n<3;n++){g.rotate(Math.PI*2/3);g.beginPath();g.moveTo(0,0);g.lineTo(rad-.4,0);g.stroke();}
  g.fillStyle='#bf9b65';g.beginPath();g.arc(0,0,rad*.25,0,Math.PI*2);g.fill();g.restore();
 }
}
function drawSupply(box,act){
 const opened=!!(S.flags[box.a]||S.caches[box.a]),open=SceneCraft.lid(act,box.a,opened,Visuals.reduced.matches);
 SceneCraft.crate(g,box.x,box.y,box.size,open,box.skin,!!S.flags[box.a]);
}
function paintFootfalls(now){
 footfalls=footfalls.filter(d=>now-d.at<420);
 if(Visuals.reduced.matches)return;
 const outdoor=['square','yard','depot','sviblovo'].includes(S.zone),wet=S.zone==='service'||S.zone==='babush';
 if(!outdoor&&!wet)return;
 for(const d of footfalls){
  const p=Math.max(0,now-d.at)/420;
  for(let n=0;n<(d.fast?6:3);n++){
   const k=(n%2?1:-1)*(2.4+n*1.9);
   Visuals.soft(g,d.x+k*(.8+p),d.y+Math.cos(n*4.4)*p*7-p*3.5,2.1+p*2.7,.8+p*1.0,
    (outdoor?'#c2af8d':'#9abaad')+Math.round((1-p)**2*(d.fast?65:41)).toString(16).padStart(2,'0'));
  }
 }
}
let ambientOn=!matchMedia('(prefers-reduced-motion: reduce)').matches;
function atmosphere(ms){
 if(!ambientOn)return;
 const t=ms/1000;
 if(S.zone==='babush'){
  for(const [x,y,j] of [[443,445,0],[602,414,1.8],[1360,565,2.1],[1488,747,3.8],[1385,644,6.1]]){
   const f=(t*.42+j*.23)%1;
   g.beginPath();g.ellipse(x,y,3+f*26,1+f*6.8,-.05,0,Math.PI*2);
   g.strokeStyle='rgba(155,218,206,'+(.34*(1-f)**2)+')';g.lineWidth=.9;g.stroke();
   if(f<.21)Visuals.soft(g,x,y,10+f*16,2+f*6,'#adede52e');
  }
  lightPool(1515,184,100,'#e077541c');return;
 }
 if(S.zone==='sviblovo'){
  for(let i=0;i<15;i++){
   const x=(116+rnd(i*61)*1455+t*(10+i%3*3))%1560,y=360+rnd(i*77)*380+Math.sin(.65*t+i)*7;
   oval(x,y,i%4?.70:1.40,.55,'#dbad724d');
  }
  return;
 }
 if(S.zone==='station'||S.zone==='prospekt'){
  const warm=S.zone==='station'?[[255,89,29],[609,168,34],[841,167,28]]:[[244,190,75],[710,215,100]];
  for(const [x,y,r] of warm)lightPool(x,y,r,'#ffd08c'+Math.round(19+6*Math.sin(t*1.1+x)).toString(16).padStart(2,'0'));
 }
 if(S.zone==='square'||S.zone==='yard'||S.zone==='depot'||S.zone==='roadyard'){
  // Fine drifting grit; keep the foreground read and interface untouched.
  const {w,h}=layout(),wide=S.zone==='depot';
  for(let i=0;i<(wide?30:16);i++){
   const x=(rnd(i*61)*w+t*(13+i%3*4))%w,y=h*(.25+rnd(i*77)*.51)+6*Math.sin(t*.8+i);
   oval(x,y,i%4?.86:1.55,.65,'#d3ae7e62');
  }
  if(wide){
   for(const [x,y,j] of [[637,939,0],[837,797,1],[1240,878,2]]){
    const u=(t*.35+j*.21)%1;
    g.beginPath();g.ellipse(x,y,3+u*15,1+u*3.1,-.12,0,Math.PI*2);g.strokeStyle='rgba(185,198,168,'+(.34*(1-u))+')';g.lineWidth=.9;g.stroke();
   }
   for(let i=0;i<4;i++){const u=(t*.19+i/4)%1;Visuals.soft(g,1710-u*38,644-u*31,9+u*18,3+u*10,'#c5b89e'+Math.round(25*Math.sin(Math.PI*u)).toString(16).padStart(2,'0'));}
  }
 }else if(S.zone==='service'){
  // The valve changes the rhythm of the small pooled reflections.
  const rate=S.flags.valve?.51:.85;
  for(let i=0;i<3;i++){
   const phase=(t*rate+.26*i)%1;
   g.strokeStyle='rgba(195,182,154,'+(.34*(1-phase))+')';g.lineWidth=.85;
   g.beginPath();g.ellipse(361,478,3+31*phase,1+8*phase,0,0,Math.PI*2);g.stroke();
  }
 }else{
  for(let i=0;i<17;i++){
   const x=(rnd(i*93)*1040+t*(3+i%4))%1040,y=83+rnd(i*23)*303+5*Math.sin(t*.5+i);
   const vis=.12+.21*Math.max(0,Math.sin(t*.45+i*2));oval(x,y,1+i%3*.35,1,'rgba(226,198,147,'+vis+')');
  }
  if(S.zone==='relay')lightPool(423,231,43,S.flags.radio?'#bdde8752':'#bb6f4720');
  if(S.zone==='post'&&S.chapterResolution){
   if(S.chapterResolution!=='air')lightPool(729,370,54,'#e5bf6848');
   if(S.chapterResolution!=='warm')lightPool(483,375,49,'#9ac29c46');
  }
 }
}
const animMs53=anim=>anim?.ms??105*(anim?.steps.length||0);
function rate59(anim,now){
 if(!anim?.rail)return 0;
 const t=Math.max(0,Math.min(1,(now-anim.at)/(animMs53(anim)||1)));
 return Math.min(Locomotion53.speeds[anim.mode]||95,anim.rail.total/(animMs53(anim)||1)*1000*(1-.52*Math.cos(2*Math.PI*t)));
}
function animDistance53(anim,now){
 const t=Math.max(0,Math.min(1,(now-anim.at)/(animMs53(anim)||1)));
 // Smooth acceleration and braking without delaying the gameplay turn clock.
 return anim.rail.total*(t-.52*Math.sin(2*Math.PI*t)/(2*Math.PI));
}
const animatePose=(anim,fallback,now=performance.now())=>{
 if(!anim)return fallback;
 if(anim.rail)return Locomotion53.sample(anim.rail,animDistance53(anim,now)).tile;
 const f=Math.max(0,(now-anim.at)/105),n=Math.floor(f);
 if(n>=anim.steps.length)return fallback;
 const from=anim.steps[n-1]||anim.from,to=anim.steps[n],t=f%1;
 return [from[0]+(to[0]-from[0])*t,from[1]+(to[1]-from[1])*t];
};
function drawHeroFigure(k,x,y,scale,knife,dir,pose){
 const h=scale||109, bodyScale=k.startsWith('body')?1:Creator.scale(S.profile);
 sprite(k,x,y,h,()=>person(x,y,S.body?'#80936a':'#a4784e',false),dir<0,bodyScale,{...pose,gear49:{body:S.body,hand:S.hand,held:!useScene}});

}
function paintGearPreview49(){
 const box=q('#gear-doll49');if(!box)return;
 const ctx=box.getContext('2d'),k=sheetBody(),i=actors[k],h=197;
 function show(){if(!box.isConnected||!i?.naturalWidth)return;const w=h*i.naturalWidth/i.naturalHeight;ctx.clearRect(0,0,box.width,box.height);ctx.imageSmoothingQuality='high';ctx.drawImage(i,110-w/2,218-h,w,h);GearLook49.draw(ctx,{x:110,y:218,h,w,key:k,dir:1,body:S.body,hand:S.hand});}
 if(i?.complete)show();else i?.addEventListener('load',show,{once:true});
}
function bodyVisual49(body,hand,held=true){return {body,hand,held};}
const readyArt=(key,old)=>actors[key]?.naturalWidth?key:old;
function draw(){
 if(!Front.playing()||Dance35.active()||Dream41.active()||Film42.active()||KurskFilm50.active()||Encounters42.active())return;
 if(roadOn()&&S.road25.exitPending&&(!turnAnim||performance.now()>=turnAnim.at+(turnAnim.ms||105*turnAnim.steps.length))){
  if(exitRoad25())return;
  delete S.road25.exitPending;
 }
 const banner=q('#boss-warning-hud');if(banner){const w=!!S.enemy?.warning31,a=!!S.enemy?.apex?.warning;banner.hidden=!((w||a||S.enemy?.id==='watcher'&&S.enemy.watcher?.warning)&&S.hp);banner.textContent=a?'ТЯЖЁЛЫЙ УДАР · УЙДИ С КРАСНЫХ КЛЕТОК':w?'РОБОТ ГОТОВИТ АТАКУ · СМЕНИ КЛЕТКУ':'САДОВНИК ГОТОВИТ УДАР · УЙДИ С КРАСНЫХ КЛЕТОК';}
 if(S.onMap){clearFocus();if(CityTravel30.active())CityTravel30.tick();else if(!tickFree28())tickTrip();return;}
 if(stairTick76(performance.now()))return;
 const zoneBefore=S.zone,[nextX,nextY]=smoothXY();if(zoneBefore!==S.zone||S.onMap)return;
 const [camX,camY]=animatePose(turnAnim,[nextX,nextY]);
 const now=performance.now(), effects=Visuals.sample(now);tickStash(now);tickUse(now);
 const flight=flightCurrent76()?HouseMotion76.stair(houseFlight76.phase,now-houseFlight76.at,houseFlight76.up):null;
 const feed=feedNow76(now);
 for(const [anim,who] of [[turnAnim,'hero'],[enemyAnim,'foe']]){
  if(!anim)continue;
  const count=anim.rail?Locomotion53.countContacts(anim.rail,animDistance53(anim,now)):Math.min(anim.steps.length,Math.floor((now-anim.at+42)/105));
  if(count>(anim.sounded||0)){anim.sounded=count;Soundscape.step(S.zone,anim.mode==='run'?'run':anim.mode==='crouch'?'stalk':'walk',who);}
 }
 sizeScene();updateCamera(camX,camY,now);updateMiniMarker(camX,camY);
 const d=view.d;
 g.setTransform(d,0,0,d,0,0);g.fillStyle='#14150f';g.fillRect(0,0,view.w,view.h);
 g.save();
 const z76=flight?.scale??1;
 g.setTransform(d*camera.z*z76,0,0,d*camera.z*z76,
  d*(camera.x*z76+(1-z76)*view.w*.5+(flight?.dx??0)),d*(camera.y*z76+(1-z76)*view.h*.49+(flight?.dy??0)));
 const img=plates[S.zone],house=House74.active(S.zone);const art=house||img?.complete&&img.naturalWidth;
 if(house){
  const baked=HouseVisual75.draw(g,S.zone);
  if(!baked)HouseArt74.draw(g,S.zone);
  else if(!Visuals.reduced.matches){
   if(S.zone===HouseMotion76.waterFloor){
    if(houseRipples76.length)houseRipples76=houseRipples76.filter(p=>now-p.at<960);
    HouseMotion76.water(g,now,houseRipples76);
    const cycle=Math.floor((now+280-360)/1660);
    if(cycle!==houseDrip76){
     if(houseDrip76>=0&&Math.hypot(camX-.82,camY-3.015)<4.4)Soundscape.emit('house76_drip',.28,-.09);
     houseDrip76=cycle;
    }
   }
   HouseMotion76.light(g,S.zone,now,!!feed);
  }
 }
 else if(art){g.imageSmoothingEnabled=true;g.imageSmoothingQuality='medium';g.drawImage(img,0,0,layout().w,layout().h);paintDaylight47();
  const sceneLights=artisanalLight[S.zone]||[], outcome=S.chapterResolution;
  sceneLights.forEach(([x,y,r,ink],i)=>{if(Chapter.sector(S.zone)&&outcome&&outcome!=='both'&&(outcome==='warm'?i===1:i===0))return;lightPool(x,y,r,ink);});
  if(Chapter.sector(S.zone)&&outcome==='both')lightPool(550,278,245,'#e1c28718');SceneCraft.lighting(g,S.zone);}
 else if(S.zone==='square'||S.zone==='yard')surface();else underground();
 if(S.zone===House74.street){HouseVisual75.warm();drawHouseEntry74();}
 for(const d of (Dressing[S.zone]||[]).filter(v=>v.flat))drawProp(d);
 const reach=battleRange();
 const area=bounds();
 if(!art||S.enemy)for(let y=area.minY;y<=area.maxY;y++)for(let x=area.minX;x<=area.maxX;x++){if(!isTile(x,y))continue;const [px,py]=iso(x,y);
  const toEnemy=S.enemy&&x===S.enemy.x&&y===S.enemy.y;
  const on=(reach?.get(x+','+y)||0)>0;
  if(!art||on||toEnemy){
    let fill=art?(toEnemy?'#a3453c38':on?'#9baf5820':'#1017121d'):(on?'#59674a':(x+y)%3===0?'#414334':'#353b2f');
    poly([[px,py-22],[px+49,py],[px,py+22],[px-49,py]],fill,art?(on?'#b8bca239':'#b8bca214'):'#262b22');
  }
  if(S.enemy&&hitsTile(x,y))poly([[px,py-19],[px+43,py],[px,py+19],[px-43,py]],'#c5d99820','#bdc9877d');
 }
 if(!art&&S.zone==='square'){kiosk(218,326);block(795,313,129,20,66)}
 if(!art&&S.zone==='service')pump(765,315);
 if(!art&&S.zone==='relay')consoleBox(726,322);
 let [sx,sy]=[nextX,nextY];
 if(turnAnim&&performance.now()-turnAnim.at>=(turnAnim.ms||105*turnAnim.steps.length))turnAnim=null;
 if(enemyAnim&&now-enemyAnim.at>=animMs53(enemyAnim))enemyAnim=null;
 if(turnAnim)[sx,sy]=animatePose(turnAnim,[sx,sy],now);

 if(S.zone==='vdnh'){
  // Final power choice is visible in the scene, not only in the journal.
  const signals=S.vdnhOutcome==='lights'?[[374,386],[427,404]]:S.vdnhOutcome==='radio'?[[691,464]]:S.vdnhOutcome==='paired'?[[374,386],[427,404],[691,464]]:[];
  for(const [lx,ly] of signals){
   const type=lx>650?'#82d5bf':'#ecb96f';
   Visuals.soft(g,lx,ly,33,12,type+'48');Visuals.soft(g,lx,ly-1.6,4.7,2.4,type+'cd');
  }
 }
 if(S.zone==='depot'&&S.depotOutcome){
  const [x,y]=iso(15,9);
  const c=S.depotOutcome==='beacon'?'#86b4e8':'#e6bb77';
  Visuals.soft(g,x+14,y-37,34,17,c+'53');Visuals.soft(g,x+14,y-39,5.4,3,c+'da');
 }
 if(S.zone==='botanic'){
  if(S.flags.gardenSeal){const [lx,ly]=iso(13,4);Visuals.soft(g,lx,ly-24,67,23,'#9ddd9a36');}
  if(S.enemy?.id==='watcher'){
   for(const {x,y} of Boss24.warningCells(S.enemy))if(isTile(x,y)){
    const [u,v]=iso(x,y);poly([[u,v-21],[u+47,v],[u,v+21],[u-47,v]],'#aa4436ad','#ffd099');
   }
  }
 }
 if(S.enemy?.warning31&&Contacts31.entry(S.enemy.id))for(const {x,y} of Contacts31.warning(S.enemy))if(isTile(x,y)){
  const [u,v]=iso(x,y);poly([[u,v-23],[u+48,v],[u,v+23],[u-48,v]],'#b06a31be','#ffce83');
 }
 if(S.enemy?.apex?.warning)for(const {x,y} of Apex33.warningCells(S.enemy))if(isTile(x,y)){
  const [u,v]=iso(x,y);poly([[u,v-23],[u+48,v],[u,v+23],[u-48,v]],'#b43a2cb0','#ffb085');
 }
 if(S.hp&&(!S.enemy||roadOn())){
  g.save();Navigation52.clip(g,S.zone,layout());
  for(const p of sceneGates52[S.zone]){
   if(eligible(p)&&(!S.enemy||p.a==='roadexit'||p.a==='roadback33')){
    const c=gateCells(p).filter(([x,y])=>isTile(x,y)),active=intent===p.a||hoverWorld?.a===p.a;
    if(house&&HouseVisual75.stairs(g,S.zone,p,c,active))continue;
    if(p.portal52)Navigation52.light(g,layout(),S.zone,p,c,active);
    else if(KurskWorld50.active(S.zone)||TagWorld51.active(S.zone))ksPaintGate50(g,p,c,active);else Gates23.paint(g,S.zone,p,c,active);
   }
  }
  g.restore();
 }
 paintFootfalls(now);
 const [x,y]=iso(sx,sy);
 const shot=effects.strike, act=effects.act, calm=Visuals.reduced.matches, base=heroLook(), walking=motion||turnAnim;
 const distance53=motion?motion.distance:turnAnim?.rail?animDistance53(turnAnim,now):0;
 const stride53=walking?.rail?{...Locomotion53.stance(walking.rail,distance53,walking.mode,calm,motion?.runMix),
  speed:motion?.speed??rate59(turnAnim,now),calm}:null;
 if(faceOwner57!==S||faceZone57!==S.zone){faceOwner57=S;faceZone57=S.zone;heroFace57=null;heroMass61=null;if(restFeet62?.actor!==S||restFeet62?.zone!==S.zone)restFeet62=null;}
 const feedTarget=feed?iso(feed.x,feed.y):null;
 const lookAt57=act?.object??(feedTarget?[x+Math.sign(feedTarget[0]-x||facing)*60,y]:null)??(S.enemy?iso(S.enemy.x,S.enemy.y):null);
 const axis57=stride53?.dir??(lookAt57?[lookAt57[0]-x,lookAt57[1]-y]:null);
 heroFace57=face57(heroFace57,axis57,now,facing,stride53?.run||0,calm);facing=heroFace57.side;
 // Use measured velocity and preserve upper-body inertia when a finished
 // route no longer owns the actor. Map entry and gear/action changes do not
 // carry momentum over from another scene.
 heroMass61=heroFace57?Mass61.step(heroMass61,stride53?.speed||0,heroFace57.a,now,!!stride53,calm):null;
 if(stride53)stride53.mass=heroMass61?.pose;

 const settle=calm||walking||!pendingMotion?0:Math.max(0,1-(now-pendingMotion.at)/122)*(pendingMotion.run?.038:.021);
 const moment=act?SceneCraft.beat(act.p,act.kind,calm):{lead:0,contact:0,carry:0};
 const actionBump=Math.max(moment.contact,(feed?.pose.reach??0)*.82), beat=shot?.age>=0?shot.p:-1;
 const attacking=shot?.type==='hero'&&beat>=0&&beat<1, receiving=shot?.type==='rat'&&beat>=0&&beat<1;
 const victim=shot?iso(shot.e.x,shot.e.y):S.enemy?iso(S.enemy.x,S.enemy.y):null;
 if(act?.object&&Math.abs(act.object[0]-x)>5)facing=Math.sign(act.object[0]-x);
 if(feedTarget&&Math.abs(feedTarget[0]-x)>5)facing=Math.sign(feedTarget[0]-x);
 if((attacking||receiving)&&victim&&Math.abs(victim[0]-x)>4)facing=Math.sign(victim[0]-x);
 const wind=attacking&&!calm?Visuals.punch(beat):0,ranged=attacking&&!!shot.ranged;
 const recoil=receiving&&!calm&&beat>.43?Math.sin(Math.PI*(beat-.43)/.57):0;
 const fallen=!S.hp&&(!receiving||beat>.49);
 const breathing=ambientOn&&!walking?Math.sin(now/510)*.009:0;
 const foodBend=feed?.pose.reach??0, feedingHero=foodBend>.012;
 const isReach=['loot','give','operate','inspect'].includes(act?.kind), reaching=feedingHero?foodBend>=.49:actionBump>.24&&isReach;
 const isTalk=act?.kind==='talk'||act?.kind==='use'||act?.kind==='wear';
 // Match heights across the two feeding silhouettes at the planted pivot.
 const foodPose=feedingHero?{angle:facing*foodBend*.036,dx:facing*foodBend*1.2,
  ys:reaching?1.065-(foodBend-.49)*.13:1-foodBend*.27,lift:-foodBend*2.7}:null;
 const pose=fallen?{angle:facing*1.25,dx:-facing*17,ys:.8,ax:-18}:foodPose??{
   dx:(victim?(ranged?-facing*wind*4:(victim[0]-x)*wind*.31):0)-facing*recoil*(shot?.hit?12:19)+facing*actionBump*(isReach?4:1),
   lift:(victim&&!ranged?(y-victim[1])*wind*.30:0)+moment.carry*.85,
   ys:1+breathing+recoil*.025-settle+actionBump*(isReach?-.067:.016),
   angle:facing*(wind*.12-recoil*.16+settle+actionBump*(isReach?.108:.028)-moment.lead*.023)
 };
 const heroSprite=ranged?base+'fire':attacking&&beat>.25&&beat<.73?base+'strike':receiving&&beat>.34&&beat<.84?base+'flinch':
  reaching?base+'reach':isTalk&&actionBump>.24?base+'talk':S.stance==='crouch'&&S.enemy?base+'crouch':sheetBody();
 const heroArt=useScene?sheetBody():actors[heroSprite]?.naturalWidth?heroSprite:(ranged?base+'talk':attacking?base+'strike':reaching?base+'step':sheetBody());
 const u=useScene,elapsed=u?now-u.at:0;
 const heroH=heroArt.endsWith('strike')?98:heroArt.endsWith('reach')?89:heroArt.endsWith('crouch')?79:heroArt.endsWith('fire')&&S.stance==='crouch'?85:109;
 // Accessibility preserves a stable, legible held-item pose instead of rapid motion.
 const useAt=calm?Math.max(500,Math.min(915,elapsed)):elapsed;
 const usePose=u?Consume23.pose(u.k,useAt,facing<0):null;
 let renderers=[{y,draw:()=>{
  const k=sheetBody(),h=109,d=layout();
  const rest61=heroMass61?.pose?.activity>0?heroMass61.pose:null, contacts62=stillFeet62();
  const directed=stride53||(heroFace57&&(heroArt===k||S.stance==='crouch'&&S.enemy)?{...Facing57.idle(x,y,heroFace57.wanted,S.stance==='crouch'&&!!S.enemy),...(contacts62?{feet:contacts62.feet,phase:contacts62.phase,distance:contacts62.distance}:{}),mass:rest61,calm}:null);
  const animated=directed&&!u&&!fallen&&!attacking&&!receiving&&!reaching&&!feedingHero&&StrideArt53.draw(g,{
   key:k,x,y,h,image:actors[k],dir:facing,pose:directed,heading:heroFace57,debugActor:true,actorToken:S,stamp:now,widthScale:k.startsWith('body')?1:Creator.scale(S.profile),
   trouserArt:k==='coated'?{key:'wanderer',image:actors.wanderer}:k==='bodycoat'?{key:'bodymiddle',image:actors.bodymiddle}:null,
   ground:(u,v)=>Navigation52.contains(S.zone,u/d.w*100,v/d.h*100),
   gear:{body:S.body,hand:S.hand,held:true}
  });
  if(!animated)drawHeroFigure(heroArt,x,y,heroH,attacking&&shot.knife,facing,usePose||pose);
  if(u)Consume23.draw(g,x,y,heroArt.startsWith('body')?heroH:heroH*Creator.scale(S.profile),u.k,useAt,facing<0,usePose);
 }}];
 queueHoundArt74(renderers,now,feed);carQueue80(renderers);
 if(house)HouseVisual75.occlude(g,S.zone,renderers);
 for(const d of (Dressing[S.zone]||[]).filter(v=>!v.flat))renderers.push({y:d.y,draw:()=>drawProp(d,act)});
 for(const t of terrain()){
  if(House74.active(S.zone))break;
  if((KurskWorld50.active(S.zone)||TagWorld51.active(S.zone))&&!S.enemy)continue;
  const [tx,ty]=iso(t.x,t.y), tall=t.kind==='solid';
  renderers.push({y:ty,draw:()=>{
   if(S.zone==='depot'&&tall)Depot22.barrier(g,tx,ty,t.x===7?'screen':'concrete',t.y);
   else if(Gangs79.active(S.zone)||Rok45.active(S.zone)||Cherk44.active(S.zone)||East43.active(S.zone)){
    const index=Math.abs(t.x*7+t.y)%5;
    if(tall&&index===0)Depot22.barrier(g,tx,ty,'screen',t.y);
    else drawProp({sprite:tall?(index%2?'crates':'dispatch'):['suitcase','crates','radiobox','valve','crates'][index],x:tx,y:ty,h:tall?74:47},act);
   }else drawProp({sprite:S.zone==='depot'&&((t.x+t.y)%3===1)?'radiobox':'crates',x:tx,y:ty,h:tall?92:53},act);
   if(S.enemy){g.save();g.strokeStyle=tall?'#d2a27aa6':'#bbcd8fbb';g.lineWidth=1.5;
    g.beginPath();g.moveTo(tx-27,ty+1);g.lineTo(tx,ty+14);g.lineTo(tx+27,ty+1);g.stroke();g.restore();}
  }});
 }
 if(S.zone==='square'){
  const fed=!!S.flags.cat,t=act?.id==='catfeed'?Visuals.ease(act.p):1;
  let [xx,yy]=iso(4,5);if(fed){xx+=22*t;yy-=10*t;}
  renderers.push({y:yy,draw:()=>sprite('cat',xx,yy,31,undefined,fed,1,{ys:1+(ambientOn?Math.sin(now/470)*.025:0),angle:fed?-.055*Math.sin(t*Math.PI):0})});
 }
 for(const box of supplyBoxes[S.zone]||[])renderers.push({y:box.y,draw:()=>drawSupply(box,act)});
 for(const p of Depots49.points(S)){
  const [u,v]=iso(p.x,p.y);renderers.push({y:v,draw:()=>sprite(p.kind==='cache'&&pendingStash?.id===p.a?'supplyhalf':p.sprite,u,v,p.h)});
 }
 drawD48(renderers,x,y,act,now);
 ksDraw50(renderers,x,y,act,now);tgDraw51(renderers,x,y,act,now);
 for(const p of [...rationPoints47(),...StartLocal46.points(S)]){
  const [u,v]=iso(p.x,p.y);
  renderers.push({y:v,draw:()=>{if(sleepAt47(p.a))drawSleepingPlace47(p,u,v);else if(p.sprite)drawNPC(p.sprite,p.x,p.y,98,'#a78d65',[x,y],act,now);else if(p.prop==='sign')drawStartSign46(p,u,v);else if(p.prop)drawProp({sprite:p.prop,x:u,y:v,h:40},act);}});
 }
 if(Rok45.active(S.zone))paintRok45(renderers,[x,y],act,now);
 if(Cherk44.active(S.zone))paintCherk44(renderers,[x,y],act,now);
 if(East43.active(S.zone))paintEast43(renderers,[x,y],act,now);
 if(Sokol41.active(S.zone))paintSokol41(renderers,[x,y],act,now);
 if(Red40.active(S.zone))paintRed40(renderers,[x,y],act,now);
 if(Hub34.active(S.zone))paintHub34(renderers,[x,y],act,now);
 const npcs={sukha:[['sukhacast33',Sukha33.points.contact.x,Sukha33.points.contact.y,99,'#8e9282']],rizh:[['asya32',Rizh32.points.contact.x,Rizh32.points.contact.y,99,'#8e9282']],sviblovo:[['marta',...Field27.marks.sviblovo.marta,105,'#a77857']],botanic:[['inga',4,8,105,'#987154']],depot:[['timur',4,9,104,'#7a624b']],station:[['ira',5,1,100,'#8f6e45']],prospekt:[['vera',2,3,111,'#bdad82'],['denis',5,2,108,'#6e8492']],vdnh:[['nadya',5,2,105,'#64776a']]};
 if(meetLev()&&S.yardDeal!=='won'&&S.enemy?.id!=='lev'){
  const [lx,ly]=iso(6,2),cue=act?.actor==='lev', who=cue&&act.p>.18&&act.p<.82||NpcVoice.speaking('lev')?'levtalk':'levidle';
  if(!levBarked&&!inTalk&&S.hp&&dist(S,{x:6,y:2})<=3){levBark=now+4350;levBarked=true;NpcVoice.world(YardTalk.barkVoice(S));}
  renderers.push({y:ly,draw:()=>sprite(readyArt(who,'denis'),lx,ly,108,()=>person(lx,ly,'#737e83',false),x<lx,1,{angle:cue?Math.sin(act.p*Math.PI)*.035:0,ink:inTalk==='lev'?'#a1c88a38':null,gear49:bodyVisual49('coat','pistol')})});
 }
 for(const [k,nx,ny,h,tint] of npcs[S.zone]||[])renderers.push({y:iso(nx,ny)[1],draw:()=>drawNPC(k,nx,ny,h,tint,[x,y],act,now)});

 if(S.zone==='sukha'){
  const r=Sukha33.effects(S);
  if(!r.received){
   // Highlights are fixed to the modeled desk lamp or the receiver dial, never to the hero.
   if(r.receiver)Visuals.soft(g,945,276,12,10,'#ffc47199');
   else if(r.courier)Visuals.soft(g,166,416,42,19,'#ffecb659');
  }
  if(r.sealed||r.memorial){
   g.save();g.translate(1432,245);g.transform(1,-.12,-.07,1,0,0);
   g.fillStyle='#584838';g.fillRect(0,0,111,58);
   g.strokeStyle='#ad8860';g.strokeRect(0,0,111,58);
   if(r.memorial){for(let i=0;i<4;i++){const x=9+i*24,y=9+(i%2)*2;g.fillStyle='#ead8a8';g.fillRect(x,y,18,38);g.fillStyle='#73614a';for(let j=0;j<4;j++)g.fillRect(x+3,y+8+j*6,12,1);}}
   else{g.fillStyle='#ead8a8';g.font='800 24px system-ui';g.fillText('4',13,39);g.font='800 15px system-ui';g.fillText('СЕМЬИ',36,37);}
   g.restore();
  }
 }
 if(S.zone==='rizh'){
  const r=Rizh32.effects(S), p=r.clinicLit?Rizh32.points.clinic:r.registryLit?Rizh32.points.registry:null;
  if(p){
   const [u,v]=iso(p.x,p.y),color=r.clinicLit?'#f8cb83':'#97dfcf';
   Visuals.soft(g,u,v-21,100,54,color+'5b');
   Visuals.soft(g,u,v-35,12,8,color+'b5');
  }
  if(r.courier){
   const [u,v]=iso(8,7);
   renderers.push({y:v,draw:()=>drawNPC('medrival31',8,7,90,'#977854',[x,y],null,now)});
  }
 }
 for(const p of Dispatch32.points(S)){
  const [u,v]=iso(p.x,p.y);renderers.push({y:v,draw:()=>{sprite(p.a==='dispatch32'?'propdispatch':'supplyclosed',u,v,p.a==='dispatch32'?37:27);if(p.a==='dispatch32'){g.save();g.font='800 16px system-ui';g.fillStyle='#eee1b1';g.textAlign='center';g.fillText('ВЫЛАЗКИ',u,v-39);g.restore();}}});
 }
 if(S.zone==='medved'){
  const p=Medved31.points.contact,a=S.enemy?.support31,t=Medved31.encounters.robot;
  if(!a||a.sprite!=='medguide31')renderers.push({y:iso(p.x,p.y)[1],draw:()=>drawNPC('medguide31',p.x,p.y,98,'#a18248',[x,y],act,now)});
  if(!S.enemy&&!S.flags.medvedRoute){
   const [u,v]=iso(t.x,t.y);renderers.push({y:v,draw:()=>sprite('rover31',u,v,49)});
  }
  if(a){
   const [u,v]=iso(a.x,a.y);
   renderers.push({y:v,draw:()=>{
    drawNPC(a.sprite,a.x,a.y,97,a.side==='ally'?'#a18248':'#866454',[x,y],act,now);
    Visuals.soft(g,u,v,26,10,a.side==='ally'?'#a7dca26c':'#f097686c');
   }});
  }
 }
 if(S.zone==='babush'&&!S.flags.babushMercDefeated&&S.enemy?.id!=='stationmerc'){
  const [nx,ny]=Field27.marks.babush.contact;
  renderers.push({y:iso(nx,ny)[1],draw:()=>drawNPC('stationmerc',nx,ny,105,'#64776a',[x,y],act,now)});
 }
 if(roadTrader()){
  const [u,v]=iso(RoadScene25.trader.x,RoadScene25.trader.y);
  renderers.push({y:v,draw:()=>drawNPC('zoya',RoadScene25.trader.x,RoadScene25.trader.y,103,'#53687d',[x,y],act,now)});
  renderers.push({y:v+15,draw:()=>sprite('supplyopen',u+30,v+15,39,undefined)});
 }
 if(roadOn())for(const [i,t] of RoadScene25.terrain(S.zone).entries()){
  const [u,v]=iso(t.x,t.y);renderers.push({y:v,draw:()=>Depot22.barrier(g,u,v,t.kind==='solid'?'screen':'cover',i)});
 }
 if(S.zone==='botanic')for(const [i,t] of Garden24.obstacles.entries()){
  const [u,v]=iso(t.x,t.y);renderers.push({y:v,draw:()=>Depot22.barrier(g,u,v,t.kind==='solid'?'screen':'cover',i)});
 }
 if(S.zone==='vdnh'&&S.vdnhOutcome){
  // Visible aftermath. These passengers are rescued civilians, not party members.
  for(const [key,nx,ny,height] of [['bodyheavy',3,1,86],['bodycoat',4,1,87],['bodylean',5,1,83]]){
   const [px,py]=iso(nx,ny);
   renderers.push({y:py,draw:()=>sprite(key,px,py,height,undefined,nx%2===0,1,{ys:1+(ambientOn?Math.sin(now/640+nx)*.005:0)})});
  }
 }

 for(const idle of idleThreats()){
  const [ix,iy]=iso(idle.x,idle.y),kind=idle.id==='watcher'?Boss24.definition:Fauna22.entries[idle.id],art=kind?.skin||'ratready';
  if(ix*camera.z+camera.x<-100||ix*camera.z+camera.x>view.w+100||iy*camera.z+camera.y<-25||iy*camera.z+camera.y>view.h+125)continue;
  renderers.push({y:iy,draw:()=>sprite(readyArt(art,'rat'),ix,iy,kind?(idle.id==='watcher'?118:idle.id==='shell'?82:65):51,()=>rat(ix,iy,false),ix>x&&!!kind,1,{ys:1+(ambientOn?Math.sin(now/340)*.026:0)})});
 }
 const lethalBody=effects.remains.find(r=>r.id===shot?.e?.id);
 const enemy=S.enemy||(!S.enemy&&lethalBody&&now<lethalBody.at&&(attacking||effects.waiting)?(attacking?shot.e:effects.waiting.e):null);
 if(enemy){
  const [ex,ey]=iso(...animatePose(enemyAnim,[enemy.x,enemy.y],now)),dir=Math.sign(x-ex)||1;
  const human=humanEnemy(enemy),creature=enemy.id==='watcher'?Boss24.definition:enemy.id==='roadbeast'?RoadScene25.types.beast.foe:(Apex33.spec(enemy.id)||Contacts31.entry(enemy.id)||Fauna22.entries[enemy.id]),lunge=receiving&&!calm&&!shot.ranged?Math.max(0,Visuals.punch(beat,.45)):0;
  const same41=!Sokol41.enemy(enemy)||shot?.e?.slot41===enemy.slot41;
  const hitMotion=attacking&&same41&&shot.hit&&!calm&&beat>.46?Math.sin(Math.PI*(beat-.46)/.54):0;
  const shownHP=attacking&&same41?(beat<.46?shot.e.hp:shot.dead?0:enemy.hp):enemy.hp;
  renderers.push({y:ey,draw:()=>{if(aim)Visuals.soft(g,ex,ey,42,16,'#d081538c');
   if(human){
    const pose=enemy.id==='roadraider'?'roadraider':enemy.id==='stationmerc'?'stationmerc':enemy.id==='eastcopper43'?'eastcopper43':enemy.skin|| (receiving&&shot.ranged?'levfire':hitMotion>.12?'levhit':'levidle');
    const key=readyArt(pose,'denis'),spec=Loot27.specFor(enemy),gear=bodyVisual49(enemy.loadout?.clothing??spec.clothing,enemy.loadout?.weapon??spec.weapon);
    const step=enemy.hp>0&&enemyAnim?.rail&&!hitMotion&&now>=enemyAnim.at
      ?{...Locomotion53.stance(enemyAnim.rail,animDistance53(enemyAnim,now),enemyAnim.mode,calm),speed:rate59(enemyAnim,now),calm}:null;
    const old=enemyFace57.get(enemy),axis=step?.dir??[x-ex,y-ey];
    const heading=face57(old,axis,now,dir,step?.run||0,calm);
    enemyFace57.set(enemy,heading);
    const d=layout(),reacting=(!step&&receiving&&shot.ranged)||hitMotion>.12;
    const trace=enemy.hp>0&&!reacting?Mass61.step(enemyMass61.get(enemy),step?.speed||0,heading.a,now,!!step,calm):null;
    if(trace)enemyMass61.set(enemy,trace);else enemyMass61.delete(enemy);
    if(trace?.settling&&!calm)requestPaint();
    const directed=enemy.hp>0&&!reacting?{...(step??Facing57.idle(ex,ey,heading.wanted)),mass:trace?.pose,calm}:null;
    if(!(directed&&StrideArt53.draw(g,{key,x:ex,y:ey,h:108,image:actors[key],dir:heading.side,pose:directed,heading,gear,actorToken:enemy,stamp:now,
      ground:(u,v)=>Navigation52.contains(S.zone,u/d.w*100,v/d.h*100)})))
     sprite(key,ex,ey,108,()=>person(ex,ey,'#858877',false),dir<0,1,{dx:-dir*hitMotion*8,angle:-dir*hitMotion*.15,gear49:gear});
   }else{
    const h=(Apex33.spec(enemy.id)?enemy.id==='apex33'?125:96:0)||Contacts31.entry(enemy.id)?.height||(creature?(enemy.id==='watcher'?121:enemy.id==='shell'?82:66):54),art=creature?readyArt(enemy.skin||creature.skin,'rat'):lunge>.3?readyArt('ratlunge','ratattack'):readyArt('ratready','rat');
    sprite(art,ex,ey,h,()=>rat(ex,ey,false),creature?dir<0:dir>0,1,{dx:(x-ex)*lunge*.44-dir*hitMotion*13,lift:(enemy.id==='shell'?6:14)*lunge+(ey-y)*lunge*.4,ys:1+.16*lunge-.16*hitMotion,angle:-dir*(lunge*.08+hitMotion*.2)});
   }
   const hpY=ey-(Apex33.spec(enemy.id)?enemy.id==='apex33'?137:108:Contacts31.entry(enemy.id)?Contacts31.entry(enemy.id).height+10:enemy.id==='watcher'?127:human?111:creature?(enemy.id==='shell'?91:75):63);
   bar(ex-24,hpY,48,4,'#191a14');bar(ex-24,hpY,48*Math.max(0,shownHP)/enemy.max,4,'#d57f69');
  }});
 }
 const freshBodies=effects.remains;
 const bodyPoses=Corpse27.bodies(S);
 // Migrate display of humans killed by an older build when the saved loot has a position.
 for(const id of ['lev','roadraider','stationmerc','eastcopper43']){
  if(bodyPoses.some(p=>p.id===id))continue;
  const saved=Loot27.definition(S,'body-'+id);
  if(saved&&saved.zone===S.zone)bodyPoses.push(Corpse27.make({...saved,id},id==='lev'?-1:1));
 }
 for(const r of bodyPoses){
  const fresh=freshBodies.find(m=>m.id===r.id&&m.x===r.x&&m.y===r.y);
  if(fresh&&now<fresh.at)continue;
  const [rx,ry]=iso(r.x,r.y),fall=calm||!fresh?1:Visuals.ease((now-fresh.at)/330),dir=r.dir===-1?-1:1;
  if(humanEnemy(r)){
   const art=r.id==='roadraider'?'roadraider':r.id==='stationmerc'?'stationmerc':r.id==='eastcopper43'?'eastcopper43':'levhit';
   const spec=Loot27.spec(r.id),loot=Loot27.definition(S,'body-'+r.id),taken=k=>!!loot&&(S.flags['body-'+r.id]||S.caches['body-'+r.id]&&!S.caches['body-'+r.id].stock[k]);
   renderers.push({y:ry,draw:()=>sprite(readyArt(art,'denis'),rx,ry,101,undefined,dir<0,1,{...Corpse27.humanPose(dir,fall),gear49:bodyVisual49(taken(spec.clothing)?null:spec.clothing,spec.weapon,!taken(spec.weapon))})});
  }else if(Apex33.spec(r.id)){
   const d=Apex33.spec(r.id);
   renderers.push({y:ry,draw:()=>sprite(d.skin,rx,ry,r.id==='apex33'?117:89,undefined,dir<0,.92,{angle:dir*fall*.58,dx:dir*fall*12,ys:1-.49*fall})});
  }else if(Contacts31.entry(r.id)){
   const d=Contacts31.entry(r.id),m=Contacts31.machine(r.id);
   renderers.push({y:ry,draw:()=>sprite(d.skin,rx,ry,d.height,undefined,dir<0,.84,{angle:dir*fall*(m?.42:.74),dx:dir*fall*8,ys:1-(m?.42:.61)*fall})});
  }else if(r.id==='watcher')renderers.push({y:ry,draw:()=>sprite(readyArt('gardenwatcher','rat'),rx,ry,108,undefined,dir<0,1,{angle:dir*fall*.74,dx:dir*fall*15,ys:1-.63*fall})});
  else if(Fauna22.entries[r.id]||r.id==='roadbeast')renderers.push({y:ry,draw:()=>sprite(readyArt((Fauna22.entries[r.id]||RoadScene25.types.beast.foe).skin,'rat'),rx,ry,r.id==='shell'?71:58,undefined,dir<0,1,{angle:dir*fall*.52,dx:dir*fall*11,ys:1-.47*fall})});
  else renderers.push({y:ry,draw:()=>sprite(fall>.27?readyArt('ratfallen','rat'):readyArt('ratready','rat'),rx,ry,44-10*fall,undefined,dir>0,1,{angle:dir*.17*(1-fall),dx:dir*9*fall,ys:1-.12*fall})});
 }
 renderers.sort((a,b)=>a.y-b.y).forEach(o=>o.draw());
 const pulse=supportFx31;
 if(pulse&&pulse.zone===S.zone&&now-pulse.at>=0&&now-pulse.at<480){
  const t=(now-pulse.at)/480,[u,v]=iso(pulse.actor.x,pulse.actor.y),[i,j]=iso(pulse.enemy.x,pulse.enemy.y);
  if(!calm){g.save();g.globalAlpha=(1-t)*.78;g.strokeStyle=pulse.actor.side==='ally'?'#f2d594':'#96cddd';g.lineWidth=2;g.setLineDash([6,9]);g.beginPath();g.moveTo(u,v-51);g.lineTo(i,j-25);g.stroke();g.restore();}
  Visuals.soft(g,i,j-24,29,25,pulse.actor.side==='ally'?'#efc47790':'#91d5cf91');
  requestPaint();
 }

 atmosphere(now);
 const l=layout(),cx=l.w*.50,cy=l.h*.49;
 const v=g.createRadialGradient(cx,cy,l.w*.27,cx,cy,l.w*.60);v.addColorStop(0,'#0c0e0b00');v.addColorStop(1,'#0c0e0b48');g.fillStyle=v;g.fillRect(0,0,l.w,l.h);
 const focus=currentFocus(sx,sy);
 if(survey&&!S.enemy&&!inTalk&&!drawerOpen)for(const p of visualPoints().filter(eligible))if(p.a!==focus?.a&&p.kind!=='local'&&p.kind!=='world')paintFocus(p);
 if(focus&&focus.kind!=='local'&&focus.kind!=='world'&&(survey||hoverWorld?.a===focus.a||motion))paintFocus(focus,true);
 activePrompt(focus);
 const clip={top:(42-camera.y)/camera.z,left:(9-camera.x)/camera.z,right:(view.w-9-camera.x)/camera.z};
 if(levBark>now&&!inTalk&&!S.enemy&&meetLev()&&S.yardDeal!=='won'){
  const [lx,ly]=iso(6,2);Visuals.label(g,YardTalk.bark(S),lx,ly-121,Math.min(1,(levBark-now)/500),'#e8d7a4',clip);
 }
 if(aim&&gun()&&S.enemy){
  const p=lineTo(S.enemy),q=iso(S.enemy.x,S.enemy.y);g.save();g.strokeStyle=p.blocked?'#e08a69aa':p.cover?'#f0c77da8':'#d0e6a8b8';g.lineWidth=1.5;g.setLineDash([5,6]);
  g.beginPath();g.moveTo(x,y-48);g.lineTo(q[0],q[1]-(S.enemy.id==='lev'?51:21));g.stroke();g.restore();
 }
 if(S.enemy&&S.hp){
  const foe=S.enemy,[fx,fy]=iso(...animatePose(enemyAnim,[foe.x,foe.y],now));
  const a=currentAttack(),l=lineTo(foe),far=l.distance>reachGun(),close=dist(S,foe)===1;
  const msg=a.w.ranged?(l.blocked?'НЕТ ЛИНИИ':far?'ДАЛЕКО':!mag()?'НЕТ ЗАРЯДОВ':S.ap<a.ap?'МАЛО ОД':a.chance+'% · '+a.ap+' ОД'):(close?(S.ap<a.ap?'МАЛО ОД':a.chance+'% · '+a.ap+' ОД'):'ПОДОЙДИ');
  if(aim)SceneCraft.corners(g,fx,fy-12,humanEnemy(foe)?26:29,10,true);
  if(!aim&&!(shot&&shot.age>=0&&shot.age<shot.ms))Visuals.label(g,msg,fx,fy-(foe.id==='watcher'?132:Apex33.spec(foe.id)?foe.id==='apex33'?147:118:humanEnemy(foe)?116:foe.id==='shell'?96:foe.id==='blind'?80:65),.98,'#e7b67c',clip);
 }
 if(act)Visuals.interactionFx(g,act,[x,y],act.object,facing,clip);
 if(shot&&shot.age>=0){
  if(effects.impact)Soundscape.battle(shot);
  const attacker=shot.type==='hero'?iso(shot.hero.x,shot.hero.y):victim, receiver=shot.type==='hero'?victim:iso(shot.hero.x,shot.hero.y);
  if(attacker&&receiver)Visuals.combatFx(g,shot,attacker,receiver,clip);
 }
 g.restore();
 if(flight)HouseMotion76.veil(g,view.w,view.h,flight);
 if(flight||feed||useScene||heroLineUntil||motion||turnAnim||enemyAnim||effects.moving||cameraMoving||footfalls.length||pendingStash||(!calm&&heroMass61?.settling)||pendingMotion&&now-pendingMotion.at<125)requestPaint();
}
function hitsTile(x,y){return x===S.x&&y===S.y}
window.addEventListener('resize',()=>requestPaint());
document.addEventListener('pointerdown',Soundscape.allow,{capture:true,passive:true});
document.addEventListener('keydown',Soundscape.allow,true);
Front.mount({
 valid:s=>!!(s&&zones[s.zone]&&s.flags&&s.inventory&&Array.isArray(s.log)),
 zone:s=>zones[s.zone].name,
 level:Progression.level,
 snapshot:()=>S,
 save,
 suspend(){KurskFilm50.suspend();Film42.suspend();Encounters42.close();Dream41.close(false);Dance35.close(false);cancelUse();survey=false;hoverWorld=null;pendingMotion=null;pendingStash=null;footfalls=[];clearFocus();Soundscape.leave();NpcVoice.endScene();stopMove();trip=null;freeClock28=null;freePreview28=null;CityUI29.hide();CityTravel30.suspend();aim=false;drag=null;Visuals.clear();cameraZone='';},
 restart(profile){restart(profile);},
 load(state){
  reopenPulse47=false;pulseMap47=false;pulseCity47=false;pulseChoice47=null;paidScene48=null;lanternResult48='';lanternNode48='intro';lanternBarks48={};radio24=null;supportFx31=null;cancelUse();Soundscape.leave();NpcVoice.endScene();npcReply='';S=state;migrate();readyState();packPick=null;packFilter='all';compareKey=null;lootPick=null;pendingStash=null;legacyDraft=null;levBark=0;levBarked=false;
  for(const k of Object.keys(Progression.skills))S[k]??=0;
  if(S.enemy){S.enemy.max??=14;S.enemy.conditions??={};S.enemy.round??=1;}
  stopMove();trip=null;panFocus=null;selected=null;inTalk=false;aim=false;drag=null;
  turnAnim=null;enemyAnim=null;Visuals.clear();cameraZone='';
  tab=!S.origin&&!S.enemy&&!S.onMap&&!S.xp&&S.zone==='square'&&!Object.keys(S.inventory).length?'origin':'story';
  drawerOpen=tab==='origin';waypoint=null;queuedFoe=null;Sokol41.arrival(S);East43.arrival(S);Cherk44.arrival(S);Rok45.arrival(S);if(TagWorld51.active(S.zone)){TagStory51.migrate(S);TagRisk51.state(S);if(!TagEvents51.current(S))tgArrival51();}groundArrival52();posDiscover(S.x,S.y);
  if(roadOn()&&S.road25.exitPending&&exitRoad25())return;
  freePreview28=null;freeHint28='';if(CityTravel30.active()){render();CityUI29.open(true);CityTravel30.resume();return;}resumeFree28();resumeTrip();render();
 },
 back(){if(KurskFilm50.back())return;if(Film42.back())return;if(Encounters42.close())return;if(Dream41.close())return;if(Dance35.close())return;if(CityUI29.close())return;if((drawerOpen||inTalk||aim)&&!S.onMap)closeDrawer();else Front.fromGame();}
});
window.ZeroLineBoot.ready();
Visuals.reduced.addEventListener?.('change',()=>{ambientOn=!Visuals.reduced.matches;requestPaint();});
setInterval(()=>{if(Front.playing()&&ambientOn&&!document.hidden&&!S.onMap&&!paintPending&&!motion&&!turnAnim&&!enemyAnim)requestPaint();},48);
