'use strict';
const GearUI49=(()=>{
 const button=(txt,act,selected=false,disabled=false,cls='')=>'<button type="button" class="'+cls+'" data-do="'+act+'" aria-pressed="'+selected+'"'+(disabled?' disabled':'')+'>'+txt+'</button>';
 const signed=n=>(n>0?'+':n<0?'−':'')+Math.abs(n);
 const marker=i=>i?'<small class="gear-roll49 tier-'+i.tier+'">'+Gear49.describe(i)+'</small>':'';
 function copies(s,base,chosen){
  const list=Gear49.list(s,base);
  if(list.length<2)return '';
  const inUse=s.body===base||s.hand===base,active=Gear49.current(s,base)?.id;
  return '<div class="gear-copies49" role="group" aria-label="Экземпляры">'+list.map((i,n)=>button('<b>№ '+(n+1)+(inUse&&i.id===active?' · НА ГЕРОЕ':'')+'</b>'+marker(i),'gearcopy:'+base+'~'+i.id,i.id===chosen?.id,false,'gear-copy49')).join('')+'</div>';
 }
 function compare(k,s,items,line,allowWear,copy){
  const entry=items[k],slot=entry?.slot;if(!slot)return '';
  const cur=s[slot],held=Gear49.current(s,cur),same=cur===k&&held?.id===copy?.id;
  const hand=slot==='hand',candidate=copy?Gear49.preview(s,k,copy):{...s,[slot]:k};
  const lhs=Combat.describe(s,'body',false,line),rhs=Combat.describe(candidate,'body',false,line);
  const number=(l,r,label,unit='',more=true)=>[label,l+unit,r+unit,l===r?'flat':(r>l)===more?'up':'down'];
  const effective=(state,attr)=>Attributes.effective(state,attr);
  const distance=a=>a.w.ranged?a.w.range:1;
  const lines=hand?[
   ['Урон',lhs.w.lo+'–'+lhs.w.hi,rhs.w.lo+'–'+rhs.w.hi,lhs.w.lo+lhs.w.hi===rhs.w.lo+rhs.w.hi?'flat':rhs.w.lo+rhs.w.hi>lhs.w.lo+lhs.w.hi?'up':'down'],
   number(lhs.ap,rhs.ap,'Атака',' ОД',false),number(distance(lhs),distance(rhs),'Дальность',' кл.'),
   number(lhs.chance,rhs.chance,'Попадание','%'),number(lhs.crit,rhs.crit,'Крит после попадания','%'),
   ['В магазине',lhs.w.ranged?Arsenal22.count(s,cur)+'/'+lhs.w.capacity:'—',rhs.w.ranged?Arsenal22.count(candidate,k)+'/'+rhs.w.capacity:'—','flat']
  ]:[
   number(Gear49.armor(s),Gear49.armor(candidate),'Поглощение урона'),
   number(Combat.maxHP(s),Combat.maxHP(candidate),'Макс. здоровье',' ОЗ'),
   number(Combat.maxAP(s),Combat.maxAP(candidate),'ОД за ход'),
   number(lhs.chance,rhs.chance,'Попадание','%'),number(lhs.crit,rhs.crit,'Крит после попадания','%'),
   number(Attributes.dodge(s),Attributes.dodge(candidate),'Уклонение',' п.п.'),
   number(Gear49.bonus(s,'stealth'),Gear49.bonus(candidate,'stealth'),'Скрытность')
  ];
  if(!hand)for(const stat of ['strength','perception','endurance','agility','intuition','luck'])if(effective(s,stat)!==effective(candidate,stat))lines.push(number(effective(s,stat),effective(candidate,stat),Gear49.statNames[stat]));
  const show=(base,text,i,caption)=>'<div>'+FieldKit.icon(base||'fist')+'<small>'+caption+'</small><b>'+text+'</b>'+marker(i)+'</div>';
  const before=cur?items[cur].name:hand?'Кулаки':'Без защиты';
  const after=allowWear&&s.inventory[k]&&!same?'<div class="loot-foot">'+button((hand?'В руку':'Надеть')+(s.enemy?' · 2 ОД':''),'comparewear:'+k,false,!!s.enemy&&s.ap<2,'primary')+'</div>':'';
  return '<header class="loot-title"><div><div class="tag">СНАРЯЖЕНИЕ / М-00</div><h3>Сравнение</h3></div>'+button('Назад','compareback',false,false,'compare-back')+'</header>'+
   (after||'')+'<div class="compare19"><div class="compare-head"><span>ПАРАМЕТР</span>'+show(cur,before,held,'СЕЙЧАС')+show(k,entry.name,copy,same?'НАДЕТО':'ВЫБРАНО')+'</div>'+
   lines.map(([n,a,b,style])=>'<div class="compare-row"><span>'+n+'</span><b>'+a+'</b><b class="'+style+'">'+b+'</b></div>').join('')+'</div>'+
   (line?'<p class="loot-hint">Попадание рассчитано по текущей цели. Для стрельбы нужен заряд.</p>':'');
 }
 return {button,signed,marker,copies,compare};
})();
