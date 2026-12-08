const Trade25=(()=>{
 const greeting='Зоя: Меняю, не продаю. Смотри, что в ящике. Что забрали, того сегодня больше нет.';
 const farewell='Зоя: Ну, бывай. Если обратно пойдёшь, махни издалека. Тут шаги не всегда человеческие.';
 const make=(id,g,q,r,n)=>Object.freeze({id,give:Object.freeze({key:g,qty:q}),receive:Object.freeze({key:r,qty:n})});
 const offers=Object.freeze([
  make('water','bread',1,'water',1),
  make('bread','rounds',2,'bread',1),
  make('rag','vodka',1,'rag',1),
  make('cartridges','water',1,'cartridges',2),
  make('buckshot','rag',1,'buckshot',2)
 ]);
 const count=(inv,k)=>Number.isSafeInteger(inv?.[k])&&inv[k]>0?inv[k]:0;
 function quote(s,id){
  const offer=offers.find(o=>o.id===id)||null;
  const reason=!offer?'unknown':!s?.inventory||!s.road25?'unavailable':
   s.road25.trade?.[id]===true?'sold':
   count(s.inventory,offer.give.key)<offer.give.qty?'short':
   !Number.isSafeInteger(count(s.inventory,offer.receive.key)+offer.receive.qty)?'unavailable':null;
  return {ok:reason===null,reason,offer};
 }
 function exchange(s,id){
  const result=quote(s,id);
  if(!result.ok)return result;
  const {give,receive}=result.offer, inv=s.inventory;
  const next={...s.road25.trade,[id]:true};
  inv[give.key]-=give.qty;
  inv[receive.key]=count(inv,receive.key)+receive.qty;
  s.road25.trade=next;
  return result;
 }
 const safe=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
 const names={water:'Бутылка воды',bread:'Зачерствевший хлеб',rag:'Чистая перевязь',vodka:'Водка',rounds:'Патроны «Кордон»',cartridges:'Патроны «Сыч»',buckshot:'Патроны «Раскат»'};
 const screen=(s,items={})=>'<section aria-label="Обмен у Зои"><p>'+safe(greeting)+'</p>'+offers.map(o=>{
  const q=quote(s,o.id), name=k=>safe(items[k]?.name||names[k]);
  const have=count(s?.inventory,o.give.key);
  const label=q.ok?'Обменять':q.reason==='sold'?'Лот забрали':q.reason==='short'?'Не хватает':'Недоступно';
  const ref=q.offer&&typeof Economy43!=='undefined'?'<small class="kit-appraise43">Оценка вещей: '+Economy43.money(Economy43.value(o.give.key,o.give.qty))+' → '+Economy43.money(Economy43.value(o.receive.key,o.receive.qty))+'</small>':'';
  return '<p>Отдаёшь: <strong>'+name(o.give.key)+' ×'+o.give.qty+'</strong> (у тебя '+have+') · Получаешь: <strong>'+name(o.receive.key)+' ×'+o.receive.qty+'</strong>'+ref+'<br><button type="button" data-trade-id="'+o.id+'"'+(q.ok?'':' disabled')+'>'+label+'</button></p>';
 }).join('')+'</section>';
 return Object.freeze({offers,quote,exchange,screen,greeting,farewell});
})();
if(typeof module!=='undefined'&&module.exports)module.exports=Trade25;
