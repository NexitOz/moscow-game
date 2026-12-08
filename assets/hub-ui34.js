'use strict';
// Local UI lives in the same journal drawer as the rest of the RPG.
let hubScreen34='';
function hubPanel34(){
 const p=Hub34.person(S,inTalk);if(!p)return '';
 const m=Hub34.m(S),who=Hub34.nice(p.id), action=(name,key,val='',style='',off=false)=>B(name,'hub:'+key+(val?':'+val:''),style,off);
 const away=B('Отойти','act:dismiss'), back=action('Назад','panel','home'), title=(label,lead)=>'<div class="hub-kicker34">ТРИ СВОДА / '+Hub34.info[S.zone].name+'</div><h3>'+label+'</h3><p>'+lead+'</p>';
 const c=(s)=>'<b class="hub-cash34">'+s+'<strong>'+m.marks+' н₽</strong></b>';
 const buttonList=(actions)=>'<div class="hub-actions34">'+actions.join('')+'</div>';
 const poster=(who,small=false)=>'<img src="art/'+who.portrait+'.webp" alt="" class="hub-face34'+(small?' tiny':'')+'">';
 const card=who=>'<div class="hub-profile34">'+poster(who)+'<div><div class="tag">'+who.age+' лет · '+who.job+'</div><h3>'+who.name+'</h3><p>'+who.bio+'</p></div></div>';
 const speech=p.voice&&SpeechBank[p.voice]&&hubScreen34===''&&!(p.id==='madam'&&m.adultOptIn)?'<i data-speech="'+p.voice+'" hidden></i>':'';
 let line=p.text, body='', choices=[];
 if(hubScreen34==='fade'&&who){
  return '<div class="hub-fade34"><small>ПОЛЧАСА СПУСТЯ</small><p>'+m.visitNotice+'</p>'+buttonList([action('Вернуться в зал','panel','home'),away])+'</div>';
 }
 if(who){
  if(!m.adultOptIn)return title('Личная беседа','Роза знакомит гостей с сотрудницами. Приватные встречи можно полностью пропустить.')+buttonList([B('К Розе','act:hub34-madam'),away]);
  body=card(who);
  if(hubScreen34==='confirm'){
   body+='<p>Закрытая встреча по взаимному согласию. Ты увидишь, как она встречает героя. Дальше всё за кадром. Цена: <b>'+who.price+' н₽</b>, время в игре: полчаса.</p>';
   choices.push(action('Войти в комнату · '+who.price+' н₽','private','yes','primary',m.marks<who.price),back);
  }else if(hubScreen34==='story'){
   body+='<p class="hub-quote34">'+who.line+'</p>';choices.push(back);
  }else{
   body+=c('Твой кошелёк');choices.push(action('Поговорить','panel','story'));
   const show=Dance35.info(who.id);
   if(show)choices.push(action('Приватный танец · '+show.price+' н₽','show','open','primary',m.marks<show.price));
   // Private test-only material is not distributed in the public build.
  }
  return body+buttonList([...choices,away]);
 }
 if(p.id==='chief'){
  line=m.outcome==='public'?'«Канистры принесли. Теперь можешь пройти от койки до стены, не наступив на ведро».':m.outcome==='market'?'«Барахолка держит слово. Поставки идут, но за каждый ящик теперь расписываемся».':m.proof?'«Значит, запас всё это время лежал под пломбами. Открыть его жильцам сейчас или передать приёмщику, чтобы он обеспечил регулярные поставки?»':(S.sukhaOutcome==='sealed'?'«Тамара предупредила о закрытой папке. Оставь её у меня». ':'«На доске уже ищут двух человек с Сухаревской». ')+'«Теперь помоги с водой. Канистры исчезли прямо из жилого зала. Гоша у тележки видел пломбы, на барахолке есть журнал».';
  if(!m.outcome&&m.proof)choices.push(action('Вернуть людям · дешевле вода и еда','tri','public','primary'),action('Договор с рынком · больше новых рублей','tri','market'));
  if(!m.outcome&&!m.proof)choices.push(B('К носильщику','act:hub34-porter'));
 }else if(p.id==='medic'){
  line=m.outcome==='public'?'«Очередь рассосалась. До перевязочной снова можно дойти по прямой».':line;
  if(m.recordQuest==='found')line+=' «Пластинку Павла нашла за лекарствами. Забирай. А то я всё откладывала, не знала, куда её нести». ';
 }else if(p.id==='porter'&&!m.brief){
  line='«Сначала покажи пропуск Глебу. Он у самых часов».';
 }else if(p.id==='porter'){
  line='«Синие метки на канистрах. Тележку провели мимо приёмщика, вниз, в коллектор. Больше я её не видел».';
 }else if(p.id==='bookkeeper'){
  line=m.brief?'«В журнале шесть канистр, в кассе ни монеты. Их не продали. Смотри пломбы в нижнем коллекторе».':'«Если ты по поводу воды, сначала уточни у смотрителя номер накладной».';
 }else if(p.id==='list'){
  line=m.outcome==='public'?'Доска объявлений: «Питьевые баки у кухни. Вода по кружке. Половину канистр оставляем на завтра».':m.outcome==='market'?'Доска объявлений: «Забор воды на барахолке. Следующая тележка вечером».':'На доске дежурства, просьбы починить обувь и оборванный лист: «Вода закончилась до обеда».';
 }else if(p.id==='rest')choices.push(action(Hub34.late(S)?'Подождать до утра':'Подождать до вечерней смены','shift','next','primary'));
 else if(p.id==='stage'||p.id==='bar')choices.push(action('Тихая пластинка','music','slow'),action('Быстрая пластинка','music','fast'));
 if(p.id==='stage'){
  if(!m.recordQuest)choices.push(action('Спросить о пустом конверте','record','ask'));
  if(m.recordQuest==='asked')line+=' «Отдал любимую пластинку в лазарет. Не забыл, просто не хочу идти туда, где лежал. Спросишь Валю?»';
  if(m.recordQuest==='found'){
   line+=' «Вот она. Поставить здесь после закрытия или отдать копию на станционную связь?»';
   choices.push(action('Оставить для ночной смены','record','hall','primary'),action('Передать запись в эфир','record','air'));
  }
  if(['air','hall'].includes(m.recordQuest))line+=m.recordQuest==='air'?' «Дозор на другом конце сказал, что узнал мелодию».':' «После закрытия никого не выгоняю, пока не отыграет вторая сторона».';
 }
 if(Hub34.stock[p.id]){
  body+=c('Марки района');
  if(hubScreen34==='trade'){
   body+='<div class="hub-list34">'+Object.keys(Hub34.stock[p.id]).map(k=>{
    const v=Hub34.prices(S,p.id,k);
    return action('<span><b>'+items[k].name+'</b><small>'+(v.n?'Осталось: '+v.n:'Нет до следующего дня')+'</small></span><strong>'+v.price+' н₽</strong>','buy',k,'hub-stock34',!v.n||m.marks<v.price);
   }).join('')+'</div>';
   choices.push(back);
  }else choices.push(action('Посмотреть товары','panel','trade','primary'));
 }
 if(p.id==='runner'){
  body+=c('Марки района');
  const offers=Object.keys(Hub34.accepted).filter(k=>Hub34.sell(S,k));
  body+=offers.length?'<div class="hub-list34">'+offers.map(k=>action('<b>'+items[k].name+'</b><strong>+'+Hub34.sell(S,k)+' н₽</strong>','sell',k,'hub-stock34')).join('')+'</div>':'<p>Нет свободных вещей. Надетое и оружие в руке не продаются.</p>';
 }
 if(p.id==='dealer'){
  body+='<div class="hub-dice34"><span>ФИШКИ · <b>'+m.coins+'</b></span><strong>'+(m.dice?'Выпало '+m.dice:'Стол ждёт')+'</strong></div><p>Бросок стоит фишку. 7 или 11 возвращают три. Фишки нельзя купить, продать или обменять на вещи или новые рубли.</p>';
  choices.push(action('Бросить кубики · 1 фишка','dice','roll','primary',!m.coins));
 }
 if(p.id==='madam'){
  if(!m.adultOptIn){
   body+='<div class="hub-note34">18+ · Взрослые героини, без откровенных сцен. Это необязательное заведение, не связанное с прохождением.</div>';
   choices.push(action('Посмотреть, кто сегодня в зале','adult','yes','primary'),action('Поставить музыку','music','slow'));
  }else{
   line='Кого позвать к столику?';
   body+=c('Марки района')+'<div class="hub-roster34">'+Hub34.companions.map(w=>B(poster(w,true)+'<span><b>'+w.name+', '+w.age+'</b><small>'+w.job+'</small></span>','act:hub34-'+w.id,'hub-person34')).join('')+'</div>';
   choices.push(action('Только послушать музыку','music','slow'),action('Скрыть взрослые варианты','adult','no'));
  }
 }
 if(p.id==='barrels'&&m.proof)choices.push(B('Вернуться к смотрителю через рынок','go:market34','primary'));
 return speech+title(p.n,line)+body+buttonList([...choices,away]);
}
