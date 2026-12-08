'use strict';
const LootUI=(()=>{
 const pressed=(txt,act,on,off=false,cls='')=>'<button data-do="'+act+'" type="button" class="'+cls+'" aria-pressed="'+on+'" '+(off?'disabled':'')+'>'+txt+'</button>';
 function stock(title,s,d,id,pick,items,preview){
  const stash=s.caches[id],left=stash?.stock||{},pairs=Object.entries(left),entry=items[pick],n=left[pick]||0;
  const body=d.weapon?d:typeof Loot27==='undefined'?null:Loot27.definition(s,id);
  const rows=pairs.map(([k,count])=>pressed(FieldKit.icon(k)+'<span><b>'+items[k].name+'</b><small>В рюкзаке: '+(s.inventory[k]||0)+(body?.weapon===k?' · Заряжено: '+body.loaded:'')+'</small>'+(preview&&typeof GearUI49!=='undefined'?GearUI49.marker(preview(k)):'')+'</span><i>×'+count+'</i>','lootpick:'+k,pick===k,false,'loot-row')).join('');
  const equip=entry?.slot;
  const tally=Cache.sum(left);
  return '<header class="loot-title"><div><div class="tag">ОСМОТР / М-00</div><h3>'+title+'</h3></div><b>'+tally+' шт.</b></header>'+
   (tally?'<p class="loot-hint">'+d.hint+'</p>':'<p class="loot-hint">Ничего не осталось. Забранное уже в твоём рюкзаке.</p>')+
   (tally?'<div class="loot-stock"><div class="loot-list" aria-label="Найденное">'+rows+'</div><div class="loot-actions" aria-label="Действия с добычей">'+
    pressed('Взять '+(n>1?'1':'вещь'),'loottake:'+pick,false,!n,'primary')+
    (n>1?pressed('Взять ×'+n,'lootstack:'+pick,false):'')+
    (equip?pressed('Сравнить','compare:'+pick,false):'')+
    '</div></div>':'<div class="loot-empty"><b>Пусто</b><small>Эта добыча не пополняется при возвращении.</small></div>')+
    '<div class="loot-foot">'+pressed(tally?'Оставить остальное':'Закрыть','lootclose',false)+
     (tally?pressed('Забрать всё','loottake:all',false,false,'primary'):'')+'</div>';
 }
 function compare(k,s,items,inLine,allowWear,copy){
  if(typeof GearUI49!=='undefined')return GearUI49.compare(k,s,items,inLine,allowWear,copy);
  const candidate=items[k];
  if(!candidate?.slot)return '';
  const slot=candidate.slot,hand=slot==='hand',cur=s[slot],same=cur===k;
  const left=hand?(Combat.describe(s,'body',false,inLine)):null;
  const right=hand?(Combat.describe({...s,hand:k},'body',false,inLine)):null;
  const before=hand?left.w.label:cur?items[cur].name:'Без защиты',after=hand?right.w.label:candidate.name;
  const diff=(a,b,higher=true)=>a===b?'flat':(b>a)===higher?'up':'down';
  function live(a,key){
   if(!inLine)return '—';
   if(a.w.ranged){
    if(inLine.blocked)return 'Нет линии';
    if(inLine.distance>(a.w.range||Tactics.range))return 'Далеко';
    if(!(typeof Arsenal22==='undefined'?s.mag:Arsenal22.count(s,key)))return 'Пусто';
   }else if(inLine.distance!==1)return 'Не рядом';
   return a.chance+'%';
  }
  const lines=hand?[
   ['Базовый урон',left.w.lo+'–'+left.w.hi,right.w.lo+'–'+right.w.hi,diff(left.w.lo+left.w.hi,right.w.lo+right.w.hi)],
   ['Цена атаки',left.ap+' ОД',right.ap+' ОД',diff(left.ap,right.ap,false)],
   ['Дальность',left.w.ranged?(left.w.range||Tactics.range)+' кл.':'1 кл.',right.w.ranged?(right.w.range||Tactics.range)+' кл.':'1 кл.','flat'],
   inLine?['Шанс по цели',live(left,cur),live(right,k),'flat']:['Режим',left.w.ranged?'Дальний бой':'Ближний бой',right.w.ranged?'Дальний бой':'Ближний бой','flat']
  ]:[
   ['Поглощение удара',(items[cur]?.armor||0)+(items[cur]?.armor===1?' урон':' урона'),(items[k]?.armor||0)+(items[k]?.armor===1?' урон':' урона'),diff(items[cur]?.armor||0,items[k]?.armor||0)],
   ['Слот','Корпус','Корпус','flat']
  ];
  const have=!!s.inventory[k];
  const extra=hand&&(left.w.ranged||right.w.ranged)?'<p class="loot-hint">Выстрел расходует заряд. На меткость влияют расстояние и укрытие.</p>':'';
  const oldIcon=cur||hand?FieldKit.icon(cur||'fist'):'<span class="comp-missing" aria-hidden="true">⊘</span>';
  const apply=allowWear&&have&&!same?'<div class="loot-foot">'+pressed((hand?'В руку':'Надеть')+(s.enemy?' · 2 ОД':''),'comparewear:'+k,false,!s.hp||!!s.enemy&&s.ap<2,'primary')+'</div>':'';
  return '<header class="loot-title"><div><div class="tag">СНАРЯЖЕНИЕ / М-00</div><h3>Сравнение</h3></div>'+pressed('Назад','compareback',false,false,'compare-back')+'</header>'+
   '<div class="compare19"><div class="compare-head"><span>ПАРАМЕТР</span><div>'+oldIcon+'<small>СЕЙЧАС</small><b>'+before+'</b></div><div>'+FieldKit.icon(k)+'<small>'+(same?'ТО ЖЕ':'ВЫБРАНО')+'</small><b>'+after+'</b></div></div>'+
   lines.map(([name,a,b,c])=>'<div class="compare-row"><span>'+name+'</span><b>'+a+'</b><b class="'+c+'">'+b+'</b></div>').join('')+'</div>'+apply+extra;
 }
 return Object.freeze({stock,compare});
})();
