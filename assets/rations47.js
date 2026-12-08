(function(root,factory){
 const api=factory();
 if(typeof module==='object'&&module.exports)module.exports=api;else root.Rations47=api;
})(typeof globalThis==='object'?globalThis:this,function(){
 'use strict';
 const day=1440, stockCap=Object.freeze({water:2,bread:2});
 const breadKeys=Object.freeze(['bread','rusks','stew','crackers','canstew']);
 const waterKeys=Object.freeze(['water','tea','broth','compote']);
 const freezeSite=(id,label,zone,x,y,body,exit,items,shelter=true)=>Object.freeze({
  id,a:id,n:label,label,zone,x,y,body,exit:Object.freeze(exit),items:Object.freeze(items),shelter,restRadius:2
 });
 const sites=Object.freeze([
  freezeSite('ration-square','Сухой паёк под навесом','square',1,5,
   'За навесом оставляют запечатанную воду и сухие пайки для тех, кто пришёл без рюкзака.',{target:'komvest',label:'К северному входу'}, {water:1,bread:1},false),
  freezeSite('ration-ira','Стол дежурной Иры','station',4,1,
   'Тут выдаёт пайки станционная смена. Водой из системы поят только после того, как запустится насос.',{target:'komvest',label:'К северному вестибюлю'}, {water:2,bread:1}),
  freezeSite('ration-vera','Стол фельдшера Веры','prospekt',2,4,
   'Вера оставляет закрытые бутылки и хлеб на отдельной полке. Рядом тёплая лежанка, за ширмой не тянет сквозняком.',{target:'surfaceprospekt',label:'На поверхность'}, {water:2,bread:2}),
  freezeSite('ration-vdnh','Чайная дежурных','vdnh',4,3,
   'На скамье возле дежурных затихает гул старого «рейса». Здесь делят сухой паёк и воду из запечатанного бидона.',{target:'surfacevdnh',label:'К вестибюлю'}, {water:1,bread:2}),
  freezeSite('ration-botanic','Ниша обходчиков','botanic',3,8,
   'Фляги подписаны чужими именами; брать можно только из общего ящика. За знаком обходчиков разобрали сухой угол для отдыха.',{target:'surfacebotanic',label:'К вестибюлю'}, {water:2,bread:1}),
  freezeSite('ration-sukha','Полка при архиве','sukha',4,5,
   'Тамара оставляет на краю стола только общие пайки; коробки с именами не трогают.',{target:'surfacesukha',label:'К лестнице на площадь'}, {water:1,bread:2}),
  freezeSite('ration-kitay','Общая полка Китай-города','kitay48-market',2,12,
   'Сменный пост держит общий паёк и широкую скамью. Вход в клуб для этого не нужен.',{target:'kitay48-platform',label:'На платформу'}, {water:2,bread:2}),
  freezeSite('ration-mir','Тёплый угол у рассады','mir-garden',6,10,
   'Вода в общих запечатанных бутылках, хлеб закрыт брезентом. За перегородкой можно передохнуть.',{target:'mir-orange',label:'К спуску'}, {water:1,bread:1}),
  freezeSite('ration-market','Скамья у продуктовых рядов','market34',8,14,
   'На скамье коробка с сырой бумагой: бесплатная выдача не из торговых запасов Зины. Банки и отдельные продукты — за прилавком.',{target:'turg34',label:'К Тургеневской'}, {water:2,bread:2}),
  freezeSite('ration-rokclinic','Дежурный стол амбулатории','rok45-clinic',15,22,
   'Приходящих с улицы здесь сначала садят у тёплой стены. Вода и хлеб на отдельном табурете, не в шкафу с медициной.',{target:'rok45-market',label:'На платформу Рокоссовского'}, {water:2,bread:2})
 ]);
 const minute=s=>Number.isFinite(s?.minute)?Math.max(0,Math.floor(s.minute)):0;
 const known=(obj,key)=>typeof key==='string'&&Object.prototype.hasOwnProperty.call(obj,key);
 const siteBy=id=>sites.find(x=>x.id===id)||null;
 function noncombat(s){return !!(s&&!s.enemy&&(s.hp===undefined||s.hp>0));}
 function open(s,id){
  const f=s?.flags||{};
  if(id==='ration-vdnh')return ['lights','radio','paired'].includes(s?.vdnhOutcome);
  if(id==='ration-botanic')return f.gardenSeal===true&&f.watcher===true;
  if(id==='ration-sukha')return ['sealed','memorial'].includes(s?.sukhaOutcome);
  return true;
 }
 function init(s){
  const v=s.rations47;
  if(v&&typeof v==='object'&&!Array.isArray(v)&&v.issue&&typeof v.issue==='object')return v;
  const last=Number.isFinite(v?.recoverAt)?Math.max(0,Math.floor(v.recoverAt)):null;
  return s.rations47={issue:{},emergency:v?.emergency===true,recoverAt:last};
 }
 const mark=(s,v)=>Math.max(Math.floor(minute(s)/day), Number.isFinite(v?.issue?.day)?v.issue.day:0);
 const value=n=>Number.isFinite(n)?Math.max(0,Math.floor(n)):0;
 function close(s,site){
  return s?.zone===site?.zone&&!s.onMap&&Number.isInteger(s.x)&&Number.isInteger(s.y)
     &&Math.abs(s.x-site.x)+Math.abs(s.y-site.y)<=site.restRadius;
 }
 function resp(reason){return {reason};}
 function statusReason(s,site,key){
  if(!site)return 'Здесь нет выдачи припасов.';
  if(!open(s,site.id))return 'Укрытие ещё не безопасно для выдачи припасов.';
  if(key==='water'&&site.id==='ration-ira'&&!s?.flags?.valve)return 'Питьевую воду выдадут только после запуска насоса.';
  return null;
 }
 function locs(s,zone=s?.zone){
  return sites.filter(o=>o.zone===zone).map(o=>({...o}));
 }
 function stock(s,id){
  const site=siteBy(id);if(!site)return null;
  const v=s?.rations47, issue=v?.issue?.day===mark(s,v)?v.issue:{};
  const items={};
  for(const key of Object.keys(site.items)){
   const rem=Math.max(0,Math.min(site.items[key]-value(issue?.sites?.[id]?.[key]),stockCap[key]-value(issue?.total?.[key])));
   const reason=statusReason(s,site,key)||(!rem?'На сегодня дневная выдача уже разобрана.':null);
   items[key]={count:reason?0:rem,reason};
  }
  return {id,label:site.label,body:site.body,items,reason:statusReason(s,site),exit:site.exit,shelter:site.shelter};
 }
 function take(s,id,key){
  const site=siteBy(id),st=stock(s,id)?.items?.[key];
  if(!st||!known(stockCap,key))return resp('Этого припаса здесь нет.');
  if(!noncombat(s)||!close(s,site))return resp('Подойди к полке, когда рядом не будет боя.');
  if(st.reason)return resp(st.reason);
  const v=init(s),d=mark(s,v);
  if(v.issue.day!==d)v.issue={day:d,sites:{},total:{}};
  const sitesUsed=v.issue.sites??={}, used=sitesUsed[id]??={}, total=v.issue.total??={};
  used[key]=value(used[key])+1;total[key]=value(total[key])+1;
  return {goods:{[key]:1},log:key==='water'?'Взята питьевая вода.':'Взят сухой паёк.'};
 }
 function restSite(s){
  if(!noncombat(s))return null;
  return sites.find(o=>o.shelter&&open(s,o.id)&&close(s,o))||null;
 }
 function lacks(s,keys){return !keys.some(k=>value(s?.inventory?.[k])>0);}
 function emergencyReason(s,aliases={}){
  if(!noncombat(s)||!sites.some(o=>open(s,o.id)&&close(s,o)))return 'Запас находится у ближайшего стола выдачи.';
  if(s.rations47?.emergency)return 'Аварийный пакет уже выдавался.';
  if(!lacks(s,aliases.drinks||waterKeys)||!lacks(s,aliases.foods||breadKeys))return 'Аварийный пакет выдают только когда не осталось ни еды, ни питья.';
  return null;
 }
 const canEmergency=(s,aliases)=>!emergencyReason(s,aliases);
 function emergency(s,aliases){
  const reason=emergencyReason(s,aliases);if(reason)return resp(reason);
  init(s).emergency=true;
  const stationWaterPending=s.zone==='station'&&!s.flags?.valve;
  return {goods:stationWaterPending?{bread:1}:{water:1,bread:1},
   log:stationWaterPending?'Аварийный сухарь выдан. На Комсомольской питьевую воду не выдадут до запуска насоса.':'Взяты запечатанная бутылка воды и сухой паёк из аварийного запаса.'};
 }
 function recoverOffer(s,{hungerGate=7,thirstGate=7,foods=breadKeys,drinks=waterKeys,stationary=true}={}){
  if(!noncombat(s))return resp('В бою нельзя воспользоваться аварийным пайком.');
  if(!stationary||s.onMap&&(s.journey||s.city30?.trip))return resp('Остановись, прежде чем открывать аварийный запас.');
  const hunger=value(s.hunger)>=hungerGate&&lacks(s,foods);
  const thirst=value(s.thirst)>=thirstGate&&lacks(s,drinks);
  if(!hunger&&!thirst)return resp('Аварийный запас доступен только при сильной нужде без нужных припасов.');
  const last=s.rations47?.recoverAt;
  if(Number.isFinite(last)&&minute(s)-last<day)return resp('Предыдущая аварийная передышка была меньше суток назад.');
  return {relief:{hunger,thirst},
   log:'Ты достал из отдельного кармана аварийный запас на один приём. В основной рюкзак ничего не добавилось.'};
 }
 const canRecover=(s,opt)=>!recoverOffer(s,opt).reason;
 function recover(s,opt){
  const offer=recoverOffer(s,opt);
  if(!offer.reason)init(s).recoverAt=minute(s);
  return offer;
 }
 return Object.freeze({sites,siteBy,stockCap,init,locs,open,stock,take,restSite,canEmergency,emergency,canRecover,recoverOffer,recover});
});
