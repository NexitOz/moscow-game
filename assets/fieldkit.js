'use strict';
// Hand-drawn icons and screen templates. Game state and calculations stay in game.js/Combat.
const FieldKit=(()=>{
 const icons={
  moscowmap:'<path fill="#c6b786" d="M12 16l17-5 17 6 16-5v28l-16 5-17-6-17 5z"/><path fill="none" stroke="#766544" d="M29 12v26m17-21v27M17 31l9-10 12 11 6-7 11 4"/><circle cx="37" cy="27" r="3" fill="#806047"/>',
  fist:'<path fill="#9d7450" d="M10 28l9-15 12 3 3-5 5 1 4 5 6-1 5 5 6 1 4 8-8 9-16-2-8 5-12-5z"/><path d="M22 18l11 6-5 5 14 4M38 14l-2 7m13-3-3 7m12-3-4 6" fill="none" stroke="#e0b38b"/>',
  knife:'<path fill="#b9c3aa" d="M30 30l21-18 17-3-8 16-23 13z"/><path fill="#6e5140" d="M7 43l9-10 14-9 10 12-22 12z"/><path stroke="#e2ead7" d="M37 33l23-15"/><circle fill="#bda37d" cx="26" cy="35" r="2"/>',
  pistol:'<path fill="#929d8b" d="M12 12h52l5 8-7 6H42l-7 9h-8l-3 12H12L9 39l7-15-6-5z"/><path fill="#3c4234" d="M9 35l17-5-3 16H13zM29 27h10l-6 6h-5z"/><path fill="none" stroke="#d8d9c0" d="M15 16h48M42 20h19"/>',
  carbine:'<path fill="#8d8f6f" d="M5 31l11-12 11 2h13l5-3 15 1 11-2 2 4-23 4-11 4-9 13-7-3 3-10-11 9-10-2z"/><path fill="#614d37" d="M8 32l11-11 6 3-8 12H8zM35 32l7-1-2 8-7 3z"/><path fill="none" stroke="#d4d0ab" d="M27 24l21-2m4 0 15-2"/>',
  scatter:'<path fill="#727665" d="M10 26l23-8 22-1 16-2 1 8-15 3-21 2-8 9-16 5-7-7z"/><path fill="#9d7050" d="M10 26l23-6-4 9-10 10-7 1-5-5zM42 22l16-3 1 5-17 4z"/><path fill="none" stroke="#d8c09a" d="M35 20l22-2 13-1M38 26l27-5"/>',
  cartridges:'<path fill="#638176" d="M9 29l18-11 29-2 10 14-9 14-39 1z"/><path fill="#87a887" d="M10 29l17-10 29-2 8 11-32 6z"/><path stroke="#d6e0b0" d="M23 27l28-4m-20 8l19-3"/>',
  buckshot:'<path fill="#9e5745" d="M11 24l30-8 22 5 4 15-10 11-41-3-7-10z"/><path fill="#bc7f60" d="M11 24l30-8 22 5-7 11-40 3z"/><path fill="none" stroke="#e0b48b" d="M21 25l23-4m-11 9l22-3"/>',
  rounds:'<path fill="#a9844a" d="M11 22l37-5 19 10-7 19-43 1L7 36z"/><path fill="#d5aa66" d="M14 23l44-3 7 11-43 6L7 30z"/><path fill="#6c5134" d="M16 36l7 1 37-6v15l-44 1z"/><path fill="none" stroke="#efcf87" d="M20 26l32-2m-30 6 35-2"/>',
  water:'<path fill="#4a7580" d="M30 18l3-6h10l4 9 2 19-3 6H26l-3-5 2-17z"/><path fill="#648f93" d="M27 29h20l2 12-4 4H26l-2-5z"/><path fill="#a5bba4" d="M25 25h23v10H25z"/><path fill="#afbca9" d="M31 9h13v6H31z"/><path fill="none" stroke="#bdccbe" d="M28 34l1 7m2-18 2-4"/>',
  vodka:'<path fill="#949278" d="M31 10h10v13l7 8v15H23V32l8-10z"/><path fill="#ded6a9" d="M25 32h21v9H25z"/><path fill="#8a4637" d="M31 8h10v5H31zM29 37h13v2H29z"/><path stroke="#dad8b9" d="M26 32l5-8"/>',
  bread:'<path fill="#9e612e" d="M9 33l4-13 12-8 21-1 15 9 4 13-9 10-23 4-20-4z"/><path fill="#be8a4b" d="M10 30l6-12 16-7 17 2 11 8 4 10-15 5-25-1z"/><path fill="none" stroke="#e4b46c" d="M18 22l9-5m0 12 12-11m2 14 10-9"/><path stroke="#714b32" d="M22 41l23-1"/>',
  rag:'<path fill="#aeb49c" d="M13 21l17-9 27 3 5 20-12 12-32-3-7-10z"/><path fill="#d3ccb0" d="M13 21l28-1 10-7 7 15-11 13-27 4z"/><path fill="#9f5248" d="M34 22l6-1v6l7-1v5l-7 1v6h-6v-6h-7v-5l7-1z"/>',
  medkit:'<path fill="#9c7d67" d="M16 19h42l4 5v21H12V24z"/><path fill="none" stroke="#aab49b" d="M29 19v-7h14v7M13 25h48"/><path fill="#ced0a7" d="M33 26h8v5h6v7h-6v5h-8v-5h-7v-7h7z"/>',
  raiderjacket:'<path fill="#654437" d="M24 13l8-5h8l10 5 9 10 5 16-9 5-7-13 3 16H22l2-16-7 13-9-5 5-16z"/><path fill="none" stroke="#ba8d68" d="M26 14l9 13 13-13M35 28v18m6-14h7m-24 0h6"/>',
  vest:'<path fill="#626c59" stroke="#bfa678" stroke-width="2" d="M22 11l9-4 5 7 6-7 9 4 5 24-5 15H20l-4-15z"/><path fill="#2f4037" d="M26 18h20v17H26z"/><path stroke="#b8a47a" d="M24 39h24m-20 1v6m16-6v6"/><path fill="#9c7d52" d="M31 22h10v4H31z"/>',
  grenade41:'<path fill="#717d61" d="M27 21l8-5h10l9 8v17l-7 7H30l-7-8V27z"/><path fill="#a79164" d="M34 12h13v9H34z"/><circle cx="49" cy="12" r="4" fill="none" stroke="#bfa377"/><path d="M30 28h16m-17 8h16" stroke="#758969" fill="none"/>',
  cells41:'<path fill="#628984" d="M13 18h40l10 8v16H13z"/><path fill="#87c7b4" d="M18 22h28v14H18z"/><path fill="#c6dfbd" d="M33 24l-9 7h8l-1 6 8-9h-8z"/>',
  glow41:'<path fill="#608a81" d="M8 14l6-5h42l10 7v12H42l-8 19H17l-6-10 10-10H11z"/><path fill="#a2c2a6" d="M15 14h41v6H15z"/><path stroke="#b3efc9" d="M23 17h27"/>',
  ray41:'<path fill="#587c74" d="M7 32l14-17h39l9 2v10L44 31 37 44l-9-5 5-9-14 8H8z"/><path stroke="#b3f0c1" d="M27 20h35M32 25h23"/><path fill="#31484c" d="M39 11h18v6H39z"/>',
  frost41:'<path fill="#8e98a2" d="M4 35l12-15 17 2 17-3 19-1 4 5-22 5-11 1-13 11-7-5-6 7-10-2z"/><path fill="#514d5f" d="M28 12h22l4 4-6 4H29z"/><path stroke="#c1c6b8" d="M44 24l24-4"/>',
  stroke41:'<path fill="#847763" d="M4 29l13-10h31l13-4 9 2v6l-18 5-10 15-10-2-2-13-8 6-14 3z"/><path fill="#645043" d="M31 30l13-3-7 16h-9z"/><path stroke="#c6a978" d="M18 22h37"/>',
  rig49:'<path fill="#465f4e" d="M20 13L30 8l5 8 7-8 12 4 5 14-4 22H19l-4-22z"/><path stroke="#b1ae83" stroke-width="3" d="m22 13 9 23m18-23-8 21"/><path fill="#748778" d="M20 30h12v15H20zm13 3h12v13H33zm13-5h10v16H46z"/><path fill="#d0a967" d="M43 17h8v6h-8z"/>',
  plate49:'<path fill="#3c484b" d="M18 14l12-6h14l13 6 8 11-8 6-4 17H20l-4-17-8-6z"/><path fill="#7e8a82" d="M24 19l11-2 17 2 4 12-10 13H29L19 31z"/><path fill="#ad9d70" d="M28 22h19v4H28z"/><path fill="none" stroke="#bab19a" d="m12 23 10-7m33 0 7 9M24 36h27"/>',
  coat:'<path fill="#657754" d="M25 11l9-5 8 2 5 5 9 5 9 24-9 6-10-19 2 19H22l2-19-9 18-10-4 9-24z"/><path fill="none" stroke="#abb090" d="M25 12l9 10 13-9M35 21v26m-11-8 8-2m8 0 7 3"/><path fill="#b39a69" d="M24 28h7v4h-7zm15 0h8v4h-8z"/>'
 };
 const icon=(k,s='')=>'<svg class="gear-icon '+s+'" aria-hidden="true" viewBox="0 0 74 52" stroke="#272b21" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+(icons[k]||icons.fist)+'</svg>';
 const button=(html,action,on=false,disabled=false,cls='')=>'<button class="'+cls+'" data-do="'+action+'" aria-pressed="'+on+'" '+(disabled?'disabled':'')+'>'+html+'</button>';
 const filters={all:'Все',hand:'Оружие',food:'Еда и питьё',other:'Снаряжение'};
 const compact={moscowmap:'Карта Москвы',fist:'Кулаки',knife:'Складной нож',pistol:'«Кордон»',carbine:'«Сыч»',scatter:'«Раскат»',rounds:'Патроны',cartridges:'Зар. Сыча',buckshot:'Зар. Раската',water:'Вода',bread:'Хлеб',vodka:'Водка',rag:'Перевязь',medkit:'Аптечка',raiderjacket:'Кожаная куртка',coat:'Куртка',vest:'Бронежилет',rig49:'«Дозор»',plate49:'«Заслон»',grenade41:'Граната',cells41:'Ячейки',frost41:'«Иней»',stroke41:'«Штрих»',glow41:'«Светляк»',ray41:'«Луч»'};
 const tileLabels={...compact,knife:'Нож',pistol:'Кордон'};
 const type=k=>['pistol','knife','rounds','carbine','scatter','cartridges','buckshot','frost41','stroke41','glow41','ray41','cells41','grenade41'].includes(k)?'hand':['bread','water','vodka'].includes(k)?'food':'other';
 function weapon(k,{active,w,mag,reserve,available,empty=false,fighting=false}) {
  const meter=w.ranged?mag+'/'+w.capacity+' · '+reserve+' запас':w.lo+'–'+w.hi+' урон';
  const label=empty?'Свободно':w.short||w.label;
  const title=active?'Текущее оружие. Открыть инвентарь':empty?'Запасной слот пуст':'Сменить на '+w.label+(fighting?' за 2 ОД':'')+(available?'':' (недоступно)');
  return button((empty?'<span class="weap-empty" aria-hidden="true">⊘</span>':icon(k))+'<span class="weap-copy"><small class="weap-slotnum">'+(active?'01 · В РУКЕ':'02 · ЗАПАС')+'</small><b class="weaponname" title="'+title+'">'+label+'</b><small>'+ (empty?'Снаряжение':!active&&fighting?'2 ОД · смена':meter+' <i>'+w.ap+' ОД</i>')+'</small></span>',active?'ready:current':'ready:swap',active,!available,'weapon-card');
 }
 function armory(s,d,key,filter){
  const {items,weapon,armor,figure,stocks,heal}=d;
  const owned=Object.keys(items).filter(k=>stocks[k]>0), list=owned.filter(k=>filter==='all'||type(k)===filter);
  const selected=list.includes(key)?key:list[0], entry=items[selected];
  const current=typeof Gear49==='undefined'?null:Gear49.current(s,selected),copy=d.chosen?.(selected),same=!copy||current?.id===copy.id;
  const selectCopy=!!copy&&current?.id!==copy.id,actId=selectCopy?selected+'~'+copy.id:selected;
  const worn=(s.hand===selected||s.body===selected)&&same;
  const profile=copy&&typeof GearUI49!=='undefined'?GearUI49.marker(copy):'';
  const copies=copy&&typeof GearUI49!=='undefined'?GearUI49.copies(s,selected,copy):'';
  const useLabel=worn?'Снять':entry?.act;
  const restricted=!s.hp||!!s.enemy&&(selected==='moscowmap'||s.ap<(selected==='grenade41'?4:2));
  const gun=typeof Arsenal22==='undefined'?(selected==='pistol'?{capacity:3,ammo:'rounds'}:null):Arsenal22.get(selected);
  const loaded=copy?.loaded??(selected==='pistol'?s.mag||0:typeof Arsenal22==='undefined'?0:Arsenal22.count(s,selected));
  const select=Object.entries(filters).map(([k,t])=>button(t,'packfilter:'+k,k===filter,false,'kit-filter')).join('');
  const appraisal=typeof Economy43!=='undefined'&&Economy43.value(selected);
  const details=entry?'<div class="gear-detail"><div class="gear-description"><span class="tag">'+(worn?'ЭКИПИРОВАНО':s.reserveHand===selected?'БЫСТРЫЙ СЛОТ 02':'В РЮКЗАКЕ')+'</span><h3>'+entry.name+'</h3><p>'+(['rag','medkit'].includes(selected)?'Медицина · ОЗ +'+(heal+(selected==='medkit'?5:0)):selected==='knife'&&s.knifeUpgrade?'Нож усилен: +1 к минимуму и +2 к максимуму урона.':entry.desc)+'</p>'+profile+(gun&&copy?'<small class="gear-ammo49">Заряжено '+loaded+'/'+gun.capacity+' · запас '+(stocks[gun.ammo]||0)+'</small>':'')+(appraisal?'<small class="kit-appraise43">Оценка на рынке: '+Economy43.money(appraisal)+' за шт.</small>':'')+'</div><div class="gear-actions">'+
   (entry.slot?button('Сравнить','compare:'+selected,false,false,'gear-compare-btn'):'')+
   (entry.stock?'':button(useLabel+(s.enemy?(selected==='grenade41'?' · 4 ОД':' · 2 ОД'):''),(selectCopy?'gearwear:':'use:')+actId,false,restricted||selected==='grenade41'&&!s.enemy,'primary'))+
   (entry.slot==='hand'&&s.hand!==selected?button(s.reserveHand===selected&&same?'В запасе':'В запас 02',(selectCopy?'gearreserve:':'reserve:')+actId,s.reserveHand===selected&&same,!!s.enemy||s.reserveHand===selected&&same,'reserve-btn'):'')+
   (gun&&worn?button('Перезарядить · '+loaded+'/'+gun.capacity,'reload',false,restricted||loaded>=gun.capacity||!(stocks[gun.ammo]>0),'reload-btn'):'')+'</div></div>'+copies:'<p class="kit-empty">'+(owned.length?'В этой категории пусто.':'Рюкзак пуст. Начни с киоска или караулки.')+'</p>';
  const grid=list.map(k=>button(icon(k)+'<span class="gear-count">×'+stocks[k]+'</span><b>'+tileLabels[k]+'</b>'+(s.hand===k||s.body===k?'<i class="gear-state" title="Экипировано"></i>':s.reserveHand===k?'<i class="gear-state spare" title="Запасной слот"></i>':''),'packitem:'+k,k===selected,false,'gear-tile')).join('');
  return '<header class="kit-title"><div><div class="tag">ВЕДОМОСТЬ СНАРЯЖЕНИЯ / М-00</div><h3>Инвентарь</h3></div><span>ДЕТАЛИ <b>'+(s.parts||0)+'</b></span></header><nav class="kit-filters" aria-label="Категории вещей">'+select+'</nav>'+
   '<div class="kit-screen"><div><div class="kit-grid" aria-label="Рюкзак">'+grid+'</div>'+details+'</div><aside class="kit-doll"><div class="tag">ОБМУНДИРОВАНИЕ</div><div class="kit-avatar kit-avatar49"><canvas id="gear-doll49" width="220" height="227" role="img" aria-label="Вид героя в надетой экипировке"></canvas></div><div class="kit-meter"><span>ОЗ <b>'+s.hp+'/'+d.max+'</b></span><span>Броня <b>'+armor+'</b></span></div><div class="kit-equip"><small>01 / В РУКЕ</small><b>'+weapon+'</b><small>02 / ЗАПАС</small><b>'+(s.reserveHand?compact[s.reserveHand]:s.hand?'Кулаки':'Свободно')+'</b><small>КОРПУС</small><b>'+(s.body?items[s.body].name:'Без защиты')+'</b></div></aside></div>';
 }
 return Object.freeze({icon,weapon,armory,compact});
})();
