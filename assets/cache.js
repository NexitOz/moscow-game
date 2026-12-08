'use strict';
// Each cache is a fixed source. Saves only hold quantities remaining and how many were taken.
const Cache=(()=>{
 const defs=Object.freeze({
  kiosk:{zone:'square',title:'Касса киоска',hint:'За потрескавшимся стеклом уцелели припасы.',stock:{water:1,bread:1},xp:4},
  locker:{zone:'square',title:'Шкаф в караулке',hint:'Полки ещё не успели обшарить.',stock:{knife:1,coat:1},xp:4},
  bench:{zone:'station',title:'Под скамьёй',hint:'Бутылка и свёрток лежат у стены.',stock:{vodka:1,rag:1},xp:4},
  yardcache:{zone:'yard',title:'Ящик санпоезда',hint:'Под крышкой видна эмблема санитарного поезда.',stock:{water:1,rag:1},xp:4},
  levcache:{zone:'yard',title:'Запасы под навесом',hint:'После разговора или боя проход к складу свободен.',stock:{water:2,bread:1},xp:4,gate:s=>!!s.ending&&!!s.flags.yardrat&&!!s.yardDeal},
  relaykit:{zone:'relay',title:'Шкаф путевого обходчика',hint:'У «Кордона» три заряда в магазине. Запасные лежат отдельно.',stock:{pistol:1,rounds:5},gate:s=>!!s.ending},
  gardensupply:{zone:'botanic',title:'Ящик обходчиков',hint:'Внутри бронежилет, перевязи и патроны для оружия со знакомых станций.',stock:{vest:1,rag:3,water:1,rounds:8,cartridges:10,buckshot:6},xp:5},
  depotarm:{zone:'depot',title:'Ящик ремонтного ангара',hint:'В оружейном ящике запас за учётной биркой.',stock:{carbine:1,cartridges:9},xp:5},
  depotguard:{zone:'depot',title:'Ящик под навесом',hint:'Инструменты убрали. Под брезентом остались «Раскат» и его заряды.',stock:{scatter:1,buckshot:6},xp:5},
  depotmed:{zone:'depot',title:'Запас у водоотвода',hint:'Крышку придавило бетонным обломком, поэтому содержимое уцелело.',stock:{water:2,rag:2},xp:4},
  ratwater:{zone:'service',title:'Находка у насоса',hint:'Запечатанная бутылка осталась там, где прятался мутант.',stock:{water:1},gate:s=>!!s.flags.rat}
 });
 const sum=stock=>Object.values(stock||{}).reduce((a,b)=>a+b,0);
 function definition(s,k){return Object.prototype.hasOwnProperty.call(defs,k)?defs[k]:(typeof SiteScene28==='undefined'?null:SiteScene28.cache(s,k))||(typeof Loot27==='undefined'?null:Loot27.definition(s,k))||(typeof Sokol41==='undefined'?null:Sokol41.cache(s,k))||(typeof Depots49==='undefined'?null:Depots49.definition(s,k));}
 function migrate(s){
  if(!s.caches||typeof s.caches!=='object'||Array.isArray(s.caches)){
   // Earlier versions auto-awarded this water on defeating the service mutant.
   if(s.flags.rat)s.flags.ratwater=true;
   s.caches={};
  }
  for(const k of Object.keys(s.caches)){
   const d=definition(s,k);
   if(!d||!s.caches[k]||typeof s.caches[k]!=='object'){delete s.caches[k];continue;}
   const copy={};
   for(const [item,max] of Object.entries(d.stock)){
    const raw=s.caches[k].stock?.[item];
    // Missing keys in a saved cache mean depleted; never refill.
    const n=Number.isFinite(raw)?Math.min(max,Math.max(0,Math.floor(raw))):0;
    if(n)copy[item]=n;
   }
   const taken=sum(d.stock)-sum(copy);
   s.caches[k]={stock:copy,taken};
   if(!sum(copy))s.flags[k]=true;
  }
 }
 function accessible(s,k){const d=definition(s,k);return !!d&&s.zone===d.zone&&(!d.gate||d.gate(s));}
 function available(s,k){return accessible(s,k)&&!s.flags[k]&&(!s.caches[k]||sum(s.caches[k].stock)>0);}
 function open(s,k){
  if(!available(s,k)||!s.hp||s.enemy||s.onMap)return null;
  if(!s.caches[k])s.caches[k]={stock:{...definition(s,k).stock},taken:0};
  return s.caches[k];
 }
 function take(s,k,pick,whole=false){
  if(!available(s,k)||!s.hp||s.enemy||s.onMap||!s.caches[k])return null;
  const r=s.caches[k];
  const uses=pick==='all'?Object.keys(r.stock):[pick];
  const got={},first=!r.taken;
  for(const item of uses){
   if(!Object.prototype.hasOwnProperty.call(r.stock,item)||!r.stock[item])continue;
   const n=whole||pick==='all'?r.stock[item]:1;got[item]=n;r.stock[item]-=n;
   if(!r.stock[item])delete r.stock[item];
   r.taken+=n;
  }
  if(!sum(got))return null;
  const drained=!sum(r.stock);
  if(drained)s.flags[k]=true;
  return {got,drained,xp:first?(definition(s,k).xp||0):0};
 }
 return Object.freeze({defs,definition,migrate,open,available,accessible,take,sum});
})();
