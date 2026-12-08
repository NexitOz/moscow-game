'use strict';
// Bridges the new authored content to the existing journal, world points and inventory.
let lanternNode48='intro', lanternResult48='', paidScene48=null, lanternBarks48={};
const plazaParts48={mirraya:'asya32',mirgrach:'stationmerc','l48-manager':'marta','l48-mira':'nadya','l48-lada':'redsima','l48-seva':'timur'};
const mirZones48=z=>z==='prospekt'||District48.mir.includes(z);
const mirSites48={prospekt:[[4,4],[2,5],[2,2]],'mir-passage':[[0,9],[7,4],[10,4]],'mir-orange':[[1,8],[6,9],[11,4]],'mir-garden':[[0,8],[6,9],[10,5]]};
const mirPost48={a:'mirstock48',n:'Полка дневной выдачи',x:10,y:6,prop:'crates'};
const marketCast48={
 'kitay48-platform':[
  {a:'k48-guard',n:'Прохор · дозорный',x:4,y:7,sprite:'denis',note:'«Если идёшь к Тургеневской, держи в руке бумажку с адресом. Здесь их читают, а не отбирают». Проход бесплатный.'},
  {a:'k48-arrivals',n:'Нина с чемоданом',x:9,y:5,sprite:'asya32',note:'«Я второй день жду мужа. Каждый прибывший смотрит на списки, а я смотрю на руки. У него два пальца не сгибаются». Она не просит денег.'}],
 'kitay48-market':[
  {a:'k48-food',n:'Оксана · продукты',x:4,y:8,sprite:'zoya'},
  {a:'k48-fix',n:'Аркадий · починка',x:11,y:7,sprite:'timur',note:'«Чиню людям крышки и замки. Прошлой ночью сказали: “не разговаривай с ревизоршей”. С тех пор дважды приходили проверить, не разговариваю ли». Он кивает к дальним воротам.'},
  {a:'k48-shade',n:'Серый · посредник',x:7,y:10,sprite:'stationmerc',note:'«Хочешь, оформлю быстрый пропуск в квартал?» Он протягивает бумажку без подписи. Проход на самом деле свободный; даже касса клуба ничего не берёт за вход.'},
  {a:'k48-carrier',n:'Гуля · носильщица',x:2,y:10,sprite:'vera',note:'«Мне бы смену закончить. Как услышу оттуда две песни подряд, значит, я стою тут уже лишний час». Она придерживает ход ногой, чтобы не зажать тележку.'}],
 'kitay48-street':[{a:'k48-pub',n:'Дорофей · обходчик',x:6,y:7,sprite:'denis',note:'«Красные фонари не означают, что весь Китай-город платный. От платформы ищи ограду с оранжевой эмалью». На улице свободно.'}],
 'kitay48-lantern':[]
};
function d48points(){
 if(S.onMap||!S.hp)return [];
 const mir=Prospect48.locs(S,S.zone,{mirgate:{x:12,y:-3}}).map(p=>({...p,sprite:plazaParts48[p.actor],prop:p.actor?null:p.a==='mirgate'?'crates':'dispatch'}));
 const prop=MirEvents48.point(S),free=S.zone==='mir-garden'&&Prospect48.effects(S).stock==='public'&&!S.flags.mir48PublicRation?[mirPost48]:[];
 const noct=Lantern48.isDistrict(S.zone)?Lantern48.peopleAt(S,S.zone).map(p=>({...p,a:p.id,n:p.name,sprite:plazaParts48[p.id]||'marta'})):[];
 const clues=Lantern48.isDistrict(S.zone)?Object.values(Lantern48.clues||{}).filter(p=>p.zone===S.zone).map(p=>({...p,a:p.a||p.id,n:p.n||p.label||p.name||'Ведомость расчётов',prop:'dispatch'})):[];
 return [...mir,...free,...(prop?[prop]:[]),...(marketCast48[S.zone]||[]),...noct,...clues];
}
const d48at=id=>d48points().find(p=>p.a===id)||null;
const d48adj=p=>p&&Math.abs(S.x-p.x)+Math.abs(S.y-p.y)<=1&&!S.onMap&&!S.enemy&&S.hp;
const d48owns=id=>typeof id==='string'&&(id==='mir48-event'||id==='mirstock48'||id.startsWith('k48-')||id.startsWith('l48-')||Object.hasOwn(Prospect48.actions,id));
function tickD48(x,y){
 if(S.onMap||S.enemy||!S.hp)return;
 if(mirZones48(S.zone)&&mirSites48[S.zone]){
  MirEvents48.arrival(S,mirSites48[S.zone].filter(v=>isTile(...v)));
  const e=MirEvents48.tick(S,x,y);if(e){say(e.log);showDistrictNotice(e.log);save();}
 }
 if(S.zone==='kitay48-lantern'){
  for(const p of Lantern48.peopleAt(S,S.zone))if(Math.abs(p.x-x)+Math.abs(p.y-y)<=3&&S.minute>=(lanternBarks48[p.id]||0)&&!inTalk){
   const b=Lantern48.bark(S,p.id);if(b){const s=typeof b==='string'?b:b.text;if(!s)continue;lanternBarks48[p.id]=S.minute+60;showDistrictNotice(p.name+': '+s);break;}
  }
 }
}
function interactD48(id){
 const p=d48at(id);if(!d48adj(p))return false;
 if(p.a==='mirstock48'){
  S.flags.mir48PublicRation=true;get('water');get('bread');say('У полки — одна бутылка и хлеб из общей выдачи. Грач больше не назначает цену.');
  sceneCue(id,'loot');save();return true;
 }
 if(Object.hasOwn(Prospect48.actions,id)){const r=Prospect48.interact(S,id);if(r?.log)say(r.log);}
 else if(p.prop&&id.startsWith('l48-')){const r=Lantern48.inspect(S,id);if(r?.text)say(r.text);lanternResult48=r?.text||'Этот лист можно сверить, если согласишься помочь с ведомостью.';}
 else lanternResult48='';
 if(p.sprite||p.prop)sceneCue(id,p.sprite?'talk':'inspect');
 lanternNode48='intro';inTalk=id;drawerOpen=false;tab='story';q('#panel').scrollTop=0;save();return true;
}
const wrapD48=(tag,title,body,buttons,voice=null)=>{
 const line=voice&&SpeechBank[voice]?.text;
 return '<section class="district48-card"'+(line?' data-speech="'+voice+'"':'')+'><span class="tag">'+tag+'</span><h3>'+title+'</h3><div class="district48-body">'+body+'</div>'+(line?'<small>«'+line+'»</small>'+voiceButton():'')+'<div class="district48-actions">'+buttons.join('')+'</div></section>';
};
function districtJournal48(){
 const stacks=Prospect48.goals(S).map(j=>'<li><b>'+j.title+'</b> · '+(j.done?'Готово':j.started?'В работе':'Можно найти')+'<br>'+j.text+'</li>').join('');
 const route=MirEvents48.route(S);
 const leads=Object.entries({supply:'У двора теперь можно подтвердить выдачу через независимую отметку.',platform:'Появилась запись о проверке старого табло.',gardener:'Дежурный показал отметку на плане дворовой двери.'}).filter(([id])=>route.leads[id]).map(([,t])=>'<li>'+t+'</li>').join('');
 return wrapD48('ПРОСПЕКТ МИРА','Соседние дворы','<ul>'+stacks+'</ul>'+(leads?'<b>Из разговоров</b><ul>'+leads+'</ul>':''),[B('Истории района','enc42:journal'),B('Закрыть','act:dismiss')]);
}
function market48Stock(k){
 const spec={water:[5,3],bread:[4,3],rag:[9,2]}[k];if(!spec)return null;
 S.district48??={stock:{}};S.district48.stock??={};const day=Math.floor(S.minute/1440),v=S.district48.stock[k];
 const n=v?.day===day?v.n||0:0, fair=['publish'].includes(S.lantern48?.docket?.result);
 return {price:spec[0]-(fair?1:0),left:Math.max(0,spec[1]-n),day,n};
}
function market48Panel(){
 const t=['water','bread','rag'].map(k=>{const r=market48Stock(k);return B(items[k].name+' · '+Economy43.money(r.price)+' <small>осталось '+r.left+'</small>','market48:'+k,'',!r.left||Economy43.wallet(S)<r.price);});
 return wrapD48('РЫНОЧНЫЕ ВОРОТА','Оксана · продукты','«Сдача есть. На табличке цена за одну штуку. Если хочешь передохнуть, не стой в проходе».<br>Кошелёк: '+Economy43.money(Economy43.wallet(S)),[...t,B('Отойти','act:dismiss')],'k48_oksana');
}
function lanternEntry48(){
 const v=Lantern48.entry(S);
 const choice=Array.isArray(v)?v:v?.choices;
 const opts=choice?.map(c=>B((c.label||c.name)+(c.hint?'<small>'+c.hint+'</small>':''),c.id==='cancel'?'act:dismiss':'l48entry:'+c.id,c.id==='enter-offers'?'primary':'',c.disabled))
  ||[B('Войти без предложений','l48entry:enter'),B('Войти и разрешить предложения','l48entry:enter-offers','primary')];
 return wrapD48('ОТДЕЛЬНЫЙ ВХОД · 18+',v?.name||v?.title||'Фонари',v?.line||v?.text||'Необязательный клуб. Вход бесплатный, предложения можно выключить. Покупки требуют подтверждения.',[...opts,B('Остаться на рынке','act:dismiss')]);
}
function showPaid48(){
 if(!paidScene48)return '';
 const q=paidScene48,raw=typeof q.scene==='string'?q.scene:q.scene?.kind||q.scene?.id||'';
 const dance=raw==='dance',label=dance?'Танец':raw==='company'?'Разговор за столиком':'Приватная встреча',figure=dance?'<img src="art/'+(q.scene?.actor==='l48-seva'?'timur':'nadya')+'.webp" alt="" loading="eager">':'';
 return '<article class="district48-card district48-interlude" data-kind="'+(dance?'dance':'private')+'"><div class="district48-stage" aria-hidden="true"><i></i><i></i><i></i>'+figure+'</div><div class="tag">ФОНАРИ / '+label.toUpperCase()+'</div><h3>'+q.name+'</h3><p>'+(q.scene?.lines?.join(' ')||q.text||(dance?'Музыка затихает.':'Свет за дверью гаснет. Сцена остаётся за кадром.'))+'</p>'+B('Пропустить · в зал','l48:scene-close','primary')+'</article>';
}
function d48panel(id){
 if(id==='d48journal')return districtJournal48();
 if(id==='l48entry')return lanternEntry48();
 if(id==='l48scene')return showPaid48();
 if(id==='k48-food')return market48Panel();
 if(Object.hasOwn(Prospect48.actions,id)||id==='mir48-event'){
  const p=id==='mir48-event'?MirEvents48.panel(S,id):Prospect48.screen(S,id);
  if(!p)return '';
  const opts=(p.choices||p.opts).map(v=>B(v.name,v.action,v.style||'',v.disabled));
  const lead=mirLeadChoice48(id);
  if(lead)opts.unshift(B(lead[1],'mirlead48:'+lead[0],'primary'));
  return wrapD48(p.tag||'СОСЕДНИЕ ДВОРЫ',p.title,p.text,opts,{mirguard:'mir48_raya',mirvendor:'mir48_grach',mirdispatch:'mir48_dispatch'}[id]);
 }
 const p=d48at(id);if(!p)return '';
 if(Lantern48.person(id)){
  const v=Lantern48.read(S,id,lanternNode48);if(!v)return '';
  return wrapD48('ФОНАРИ / СМЕНА',v.name||p.n,(lanternResult48?lanternResult48+'<br>':'')+v.line,(v.choices||[]).map(c=>B(c.label+(c.hint?'<small>'+c.hint+'</small>':''),'l48:'+c.id,'',c.disabled)) .concat(B('Отойти','act:dismiss')),lanternNode48==='intro'&&!lanternResult48?({'l48-manager':'k48_valentina','l48-mira':'k48_mira','l48-lada':'k48_lada','l48-seva':'k48_seva'})[id]:null);
 }
 return wrapD48('КИТАЙ-ГОРОД',p.n,p.note||lanternResult48||'Местный житель даёт пройти.',[B('Отойти','act:dismiss')]);
}
function mirLeadChoice48(id){
 const d=S.prospect48?.flags||{},l=MirEvents48.route(S).leads;
 if(id==='mirguard'&&l.gardener&&!d.trace)return ['gardener','Сверить замеры по пометке садовника'];
 if(id==='mirvendor'&&l.supply&&!d.ledger)return ['supply','Приложить независимую расписку к ведомости'];
 if(id==='mirdispatch'&&l.platform&&!d.sample)return ['platform','Показать копию контрольной записи'];
 return null;
}
function handleDistrict48(type,k){
 if(!S.hp||S.enemy||S.onMap)return render();
 if(type==='d48journal'){if(mirZones48(S.zone)){inTalk='d48journal';tab='story';drawerOpen=true;}return render();}
 if(type==='l48entry'){
  const p=World.gates[S.zone]?.find(p=>p.a==='go:kitay48-lantern');
  if(S.zone==='kitay48-market'&&inTalk==='l48entry'&&p&&inGate(p,S.x,S.y)){
   const r=Lantern48.enter(S,k);if(r){if(r.text)say(r.text);enterZone('kitay48-lantern',S.zone);}
  }
  return render();
 }
 if(type==='l48'&&k==='scene-close'){paidScene48=null;inTalk=false;return render();}
 const p=d48at(inTalk);if(!d48adj(p))return render();
 if(type==='mirresolve'&&Prospect48.screen(S,inTalk)?.choices.some(v=>v.action==='mirresolve:'+k)){
  const r=Prospect48.resolve(S,k);if(r){say(r.log);xp(r.xp);for(const [a,n] of Object.entries(r.goods))get(a,n);sceneCue(inTalk,'operate');}
 }
 if(type==='mirlead48'&&mirLeadChoice48(inTalk)?.[0]===k){
  const id={gardener:'trace',supply:'ledger',platform:'sample'}[k];
  Prospect48.init(S).flags[id]=true;say('Сведения из встречи подтвердили часть поручения.');
 }
 if(type==='mirEvent48'&&inTalk==='mir48-event'){
  const r=MirEvents48.resolve(S,inTalk,k);if(r){if(r.log)say(r.log);if(r.xp)xp(r.xp);if(r.closed)inTalk=false;drawerOpen=true;}
 }
 if(type==='market48'&&inTalk==='k48-food'){
  const t=market48Stock(k);if(t&&t.left&&Economy43.wallet(S)>=t.price){Economy43.debit(S,t.price);S.district48.stock[k]={day:t.day,n:t.n+1};get(k);say('Куплено: '+items[k].name+'.');}
 }
 if(type==='l48'&&Lantern48.person(inTalk)){
  const r=Lantern48.choose(S,inTalk,lanternNode48,k);
  if(r){
   if(r.text){say(r.text);lanternResult48=r.text;}
   if(r.scene){paidScene48={scene:r.scene,name:p.n,text:r.text};inTalk='l48scene';if(!Visuals.reduced.matches)Soundscape.emit('paper',.36);}
   else if(r.close){inTalk=false;lanternNode48='intro';}
   else if(r.next)lanternNode48=r.next;
  }
 }
 return render();
}
function drawD48(renderers,x,y,act,now){
 for(const p of d48points()){
  const [u,v]=iso(p.x,p.y);renderers.push({y:v,draw:()=>{if(p.sprite)drawNPC(p.sprite,p.x,p.y,98,'#a78d65',[x,y],act,now);else if(p.prop)drawProp({sprite:p.prop,x:u,y:v,h:46},act);}});
 }
}
