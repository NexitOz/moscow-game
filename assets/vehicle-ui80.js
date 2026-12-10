'use strict';
// Same cargo view in the bay and at a parked car on the atlas.
const VehicleUI80=(()=>{
 let openId=null;
 const idOf=p=>p?.a?.startsWith('sok-car80-')?p.a.slice(10):null;
 const key=(a,b,c,n=1)=>[a,b,c,n].join('~');
 const mass=n=>(Math.round(n/10)/100).toLocaleString(Locale54.language()==='en'?'en':'ru')+' '+Locale54.t('кг');
 const safe=t=>String(t).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
 function onMap(id){
  const m=CityTravel30.data();
  return CityUI29.active()&&CityTravel30.canWalk()&&!m.trip&&!m.discovery&&Vehicles80.available(S,id,CityTravel30.current());
 }
 function local(id){
  const p=Sokol41.at(S,'sok-car80-'+id);
  return !!p&&!S.onMap&&!S.enemy&&S.hp&&!motion&&Vehicles80.ownerAt(S,S.zone)===id&&dist(S,p)===0&&inTalk===p.a;
 }
 const canFuel=id=>{
  const pt=Vehicles80.docks[S.zone],m=Vehicles80.state(S);
  if(!onMap(id)&&!local(id))return false;
  const pos=S.onMap?CityTravel30.current():pt;
  return !!pos&&(Vehicles80.dist(Vehicles80.docks.repair80,pos)<=2.2||!!m.job.dockDone&&Vehicles80.dist(Vehicles80.docks.drydock80,pos)<=2.2);
 };
 function button(n,action,style='',off=false,city=false){
  if(!city)return B(n,'car80:'+action,style,off);
  return '<button type="button" class="city-region29 '+style+'" data-city29="car80:'+action+'" '+(off?'disabled':'')+'>'+n+'</button>';
 }
 function panel(id,city){
  const defs=Vehicles80.defs[id],c=Vehicles80.state(S).cars[id];
  if(!c||!defs)return '';
  const kg=Vehicles80.weight(c),room=defs.limit-kg;
  const stock=(a,into)=>Object.entries(a).filter(([k,n])=>n>0&&Vehicles80.w[k]&&!Gear49.isGear(k)&&items[k])
   .map(([k,n])=>row(items[k].name,k,n,into?Math.min(n,Math.floor(room/Vehicles80.w[k])):n,into));
  const move=(label,into,k,n=1,off=false)=>button(label,key(id,into?'in':'out',k,n),'cargo80-small',off,city);
  function row(name,k,n,max,into){
   const quantity=max>1?' '+max:'';
   return '<div class="cargo80-row"><span>'+safe(name)+' <small>×'+n+'</small></span><div>'+move(into?'Положить':'Забрать',into,k,1,max<1)+
    (max>1?move((into?'Положить':'Забрать')+quantity,into,k,max):'')+'</div></div>';
  }
  function one(i,into){
   const title=items[i.base]?.name;if(!title)return '';
   const locked=into&&Vehicles80.equipped(S,i),limited=into&&Vehicles80.w[i.base]>room;
   return '<div class="cargo80-row"><span>'+safe(title)+'<small>'+safe(Gear49.describe(i))+(gun(i.base)?' · '+i.loaded+'/'+Gear49.capacities[i.base]:'')+'</small></span><div>'+
    move(locked?'Сначала сними':into?'Положить':'Забрать',into,i.id,1,locked||limited)+'</div></div>';
  }
  const cap=defs.capacity,fuel=Math.max(0,Math.floor(c.fuel*10)/10),topUp=Math.min(10,cap-c.fuel),cost=Math.ceil(topUp*2);
  const a=[...stock(S.inventory,true),...Gear49.bases.flatMap(k=>Gear49.list(S,k).map(i=>one(i,true)))].join(''),b=[...stock(c.stock,false),...c.gear.map(i=>one(i,false))].join('');
  return '<section class="cargo80"><h3>'+safe(defs.name)+' · '+Locale54.t('Багажник')+'</h3><div class="cargo80-meta"><span>'+mass(kg)+' / '+mass(defs.limit)+'</span><span>'+Locale54.t('Топливо')+' '+fuel+' / '+cap+' '+Locale54.t('л')+'</span></div>'+
   '<div class="cargo80-cols"><div><h4>Рюкзак</h4>'+(a||'<p>Пусто</p>')+'</div><div><h4>Багажник</h4>'+(b||'<p>Пусто</p>')+'</div></div>'+
   '<div class="cargo80-actions">'+(canFuel(id)?button(topUp>.01?'Заправить · '+Economy43.money(cost):'Бак полон',id+'~fuel','',topUp<=.01||Economy43.wallet(S)<cost,city):'')+
   (!Vehicles80.current(S)?button('Сесть за руль',id+'~mount','primary',!Moscow29.has(S),city):'')+
   (city?button('Закрыть багажник',id+'~close','',false,true):B('Отойти','act:dismiss'))+'</div>'+
   '<details class="cargo80-inspect"><summary>'+Locale54.t('Осмотреть кузов')+'</summary><img loading="lazy" decoding="async" width="1200" height="686" src="art/'+id+'-detail81.webp" alt="'+safe(Locale54.t(defs.name))+'">'+
   (typeof HTMLDialogElement!=='undefined'&&typeof HTMLDialogElement.prototype.showModal==='function'?'<button type="button" class="car82-enlarge" data-car82-detail="'+id+'">'+Locale54.t('На весь экран')+'</button>':'')+'</details>'+
   (!Moscow29.has(S)?'<p>Чтобы поехать, сначала возьми карту у Иры.</p>':'')+'</section>';
 }
 function action(value,city){
  const [id,cmd,v,n]=String(value||'').split('~');
  if(!Object.hasOwn(Vehicles80.defs,id)||!(city?onMap(id):local(id)))return false;
  if(cmd==='open'&&city){openId=id;CityUI29.refresh();return true;}
  if(cmd==='close'){openId=null;CityUI29.refresh();return true;}
  if(cmd==='mount'){
   openId=null;return CityTravel30.mountCar(id,!city);
  }
  if(cmd==='fuel'&&canFuel(id)){
   const r=Vehicles80.supply(S,id,city?CityTravel30.current():Vehicles80.docks[S.zone],n=>Economy43.debit(S,n));
   if(r){say('Бак пополнен.');Soundscape.emit('paper',.44);save();}
  }
  if(cmd==='in'||cmd==='out'){
   const r=Vehicles80.move(S,id,cmd,v,Number(n));
   if(r){Soundscape.emit('paper',.45);save();}
   else say('Перенос не выполнен. Проверь место и экипировку.');
  }
  if(city)CityUI29.refresh();else render();return true;
 }
 function mapPanel(){
  if(openId&&!onMap(openId))openId=null;
  return openId?panel(openId,true):'';
 }
 function controls(){
  const m=CityTravel30.data(),d=Vehicles80.state(S),p=CityTravel30.current(),id=d.active;
  if(!CityTravel30.canWalk()||m.trip||m.discovery)return '';
  if(id){
   const c=d.cars[id];
   return '<div class="cargo80-strip"><b>'+safe(Vehicles80.defs[id].name)+'</b><span>'+Locale54.t('Топливо')+' '+Math.floor(c.fuel*10)/10+' '+Locale54.t('л')+'</span>'+button('Багажник',id+'~open','',false,true)+
    '<button type="button" class="city-region29" data-city29="park80">Припарковаться и выйти</button></div>';
  }
  return Object.keys(d.cars).filter(id=>Vehicles80.available(S,id,p)).map(id=>'<div class="cargo80-strip"><b>'+safe(Vehicles80.defs[id].name)+'</b>'+
    button('Багажник',id+'~open','',false,true)+button('Сесть за руль',id+'~mount','',false,true)+'</div>').join('');
 }
 document.addEventListener('click',ev=>{
  const button=ev.target.closest?.('[data-car82-detail]');if(!button)return;
  const id=button.dataset.car82Detail;
  if(!Object.hasOwn(Vehicles80.defs,id)||!button.closest('.cargo80-inspect[open]')||document.querySelector('.car82-view'))return;
  const view=document.createElement('dialog');
  view.className='car82-view';view.setAttribute('aria-labelledby','car82-view-title');
  view.innerHTML='<header><b id="car82-view-title">'+safe(Locale54.t(Vehicles80.defs[id].name))+'</b><button type="button" autofocus>'+Locale54.t('Закрыть')+'</button></header>'+
   '<img width="1200" height="686" src="art/'+id+'-detail81.webp" alt="'+safe(Locale54.t(Vehicles80.defs[id].name))+'">';
  view.querySelector('button').addEventListener('click',()=>view.close());
  view.addEventListener('click',e=>{if(e.target===view){const r=view.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)view.close();}});
  view.addEventListener('close',()=>view.remove(),{once:true});
  document.body.append(view);view.showModal();
 });
 return {idOf,local,onMap,controls,action,mapPanel,localPanel:id=>local(id)?panel(id,false):'',close(){openId=null;}};
})();
