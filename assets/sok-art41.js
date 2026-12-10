'use strict';
// World simulation and presentation, independent from the club and from the older chapters.
function sokPanel41(){
 const p=Sokol41.panel(S,inTalk);if(!p)return '';
 const b=p.opts.map(x=>B(x.name,x.action,x.style,!!x.disabled));
 const terms=p.hold79?'<div class="loot-hint"><b>Людей в банде: '+p.hold79.count+'</b><br>Кошелёк: '+Economy43.money(p.hold79.wallet)+(p.hold79.short?'<br>Не хватает: '+Economy43.money(p.hold79.short):'')+'</div>':'';
 const attrs=p.voice?' data-speech="'+p.voice+'"':'';
 return '<section class="vdnh-brief"'+attrs+'><div class="tag">'+zones[S.zone].tag+'</div><h3>'+p.title+'</h3><p>'+p.text+'</p>'+(p.voice?'<small>«'+spoken(p.voice)+'»</small>' +voiceButton():'')+terms+'<div class="choice-lines">'+b.join('')+'</div></section>';
}
function paintSokol41(renderers,hero,fx,now){
 const z=S.zone,e=Sokol41.event(S),calm=!ambientOn;
 const pools={
  surfacesokol41:[[1190,685,270,'#ffd1912f'],[2210,930,186,'#92774d26']],
  sokol41:[[705,737,260,'#ddb46e40'],[1530,899,230,'#baa06a27']],
  park41:[[540,790,215,'#ac875b26'],[1520,970,230,'#5b929124']],
  yard41:[[1950,925,264,'#d7a3642f'],[512,836,190,'#b172492b']]
 };
 for(const [x,y,w,c] of (pools[z]||Gangs79.lights[z]||[]))lightPool(x,y,w,c);
 for(const [i,p] of Sokol41.points(S).entries()){
  if(p.event41||p.sokBody)continue;
  if(sleepAt47(p.a)){const [x,y]=iso(p.x,p.y);renderers.push({y,draw:()=>drawSleepingPlace47(p,x,y)});continue;}
  const phase=now/(1450+(i%4)*420)+i;
  const pace=ambientOn&&p.pace&&p.a!==inTalk&&p.a!==intent&&betweenSok(S,p)>2;
  const dx=pace?.33*Math.sin(phase):0,dy=pace?.12*Math.cos(phase):0,[x,y]=iso(p.x+dx,p.y+dy);
  if(p.prop)renderers.push({y,draw:()=>drawProp({sprite:p.prop,x,y,h:49},fx)});
  if(p.sprite)renderers.push({y,draw:()=>sprite(p.sprite,x,y,100+(i%3)*4,()=>person(x,y,'#80705b',false),p.a===inTalk?hero[0]<x:pace&&Math.cos(phase)<0,1,{angle:pace?.038*Math.sin(now/97+i):0,ys:1+(calm?0:.012*Math.sin(now/555+i))})});
 }
 const body=(x,y,k,dir,fall=1,kit={})=>renderers.push({y,draw:()=>sprite(k,x,y,95,undefined,dir<0,.92,{...Corpse27.humanPose(dir,fall),gear49:kit})});
 for(const o of Object.values(Sokol41.m(S).loot||{}))if(o.zone===z){
  const [x,y]=iso(o.x,o.y),clothing=o.clothing||Object.keys(o.stock).find(k=>items[k]?.slot==='body'),taken=k=>S.flags[o.id]||S.caches[o.id]&&!S.caches[o.id].stock[k];
  body(x,y,o.skin||'bodycoat',o.x%2?1:-1,1,bodyVisual49(taken(clothing)?null:clothing,o.weapon,!taken(o.weapon)));
 }
 if(e?.phase==='fight'){
  for(const a of Sokol41.other(S)){
   let [x,y]=iso(a.x,a.y);
   if(a.move41&&!calm){
    const t=Math.max(0,1-(now-a.move41.at)/310);
    if(t){const [u,v]=iso(...a.move41.from);x=x+(u-x)*t;y=y+(v-y)*t;}
   }
   renderers.push({y,draw:()=>{
    const h=a.id==='sokdog41'?64:100,k=a.skin||'roadraider';
    sprite(k,x,y,h,undefined,hero[0]<x,1,{angle:calm?0:Math.sin(now/575+a.slot41)*.011,gear49:bodyVisual49(Loot27.specFor(a)?.clothing,Loot27.specFor(a)?.weapon)});
    bar(x-20,y-h-10,40,4,'#191a14');bar(x-20,y-h-10,40*a.hp/a.max,4,'#c27c61');
    const f=now-(a.action41?.at||0);
    if(f<320&&f>=0&&a.action41?.ranged&&!calm){const tx=hero[0],ty=hero[1];g.save();g.globalAlpha=(1-f/320)*.45;g.strokeStyle='#e2b373';g.lineWidth=1.5;g.beginPath();g.moveTo(x,y-h*.51);g.lineTo(tx,ty-51);g.stroke();g.restore();}
   }});
  }
 }
 if(!e||e.kind==='hold79'||!['open','reward','fight'].includes(e.phase))return;
 const [cx,cy]=e.site,[x,y]=iso(cx,cy);
 if(e.kind==='rescue'){
  const tremble=calm?0:Math.sin(now/172)*1.6;
  renderers.push({y:y+4,draw:()=>{sprite('supplyclosed',x+34,y+4,43);sprite('zoya',x,y,e.phase==='reward'?97:87,undefined,hero[0]<x,1,{angle:e.phase==='reward'?0:-.12,dx:tremble});}});
 }else if(e.kind==='dogs'&&['open','fight'].includes(e.phase))body(x,y,'bodyheavy',1);
 else if(e.kind==='gang'&&e.phase!=='closed')lightPool(x+28,y-27,90,'#e1a1613d');
 if(e.phase!=='open')return;
 for(let i=0;i<e.count;i++){
  const t=calm?0:Math.sin(now/(820+125*i)+i)*.37;
  const [u,v]=iso(cx+[2,-1,3][i]+t,cy+[-1,-2,1][i]-t/2);
  const k=e.kind==='dogs'?'sokdog':e.kind==='gang'?i%2?'bodycoat':'medrival31':i%2?'stationmerc':'roadraider';
  const l=Loot27.specFor({id:e.kind==='gang'?'sokgang41':e.kind==='rescue'?'sokraider41':'dog',slot41:i});
  renderers.push({y:v,draw:()=>sprite(k,u,v,e.kind==='dogs'?62:101,undefined,u>x,1,{angle:t*.09,gear49:bodyVisual49(l?.clothing,l?.weapon)})});
 }
}
const betweenSok=(a,b)=>Math.abs(a.x-b.x)+Math.abs(a.y-b.y);
function sokSecondary41(e,guard){
 const other=Sokol41.other(S);
 let attacks=0;
 for(const f of other){
  if(f.conditions.staggerTurns||f.conditions.stagger){
   if(f.conditions.staggerTurns>1)f.conditions.staggerTurns--;
   else {delete f.conditions.staggerTurns;delete f.conditions.stagger;}
   continue;
  }
  const humane=f.id!=='sokdog41';if(humane)Loot27.seed(S,f);
  const bare=humane&&!f.loadout.loaded&&!f.loadout.reserve,reach=humane&&!bare?(f.id==='sokgang41'?3:4):1;
  let l=Tactics.tile(f,S,terrain());
  if(l.blocked||l.distance>reach){
   const paths=dirs.map(([dx,dy])=>route(f,{x:S.x+dx,y:S.y+dy},[S,e])).filter(p=>p?.length).sort((a,b)=>a.length-b.length);
   if(paths.length){f.move41={from:[f.x,f.y],at:performance.now()};[f.x,f.y]=paths[0][0];l=Tactics.tile(f,S,terrain());}
  }
  if(!attacks&&l.distance<=reach&&!l.blocked){
   attacks++;
   if(humane&&!bare){if(Loot27.reload(f)){say(f.name+' перезаряжает оружие.');continue;}if(!Loot27.fire(f))continue;}
   const hit=Math.random()*100<Math.max(14,72-guard*6-Attributes.dodge(S)-(l.cover?19:0)-(f.conditions.blind?23:0));
   f.action41={at:performance.now(),ranged:humane&&!bare};
   const damage=hit?Math.max(1,(humane?(bare?3:5):4)-bodyArmor()-(f.conditions.maul?2:0)):0;
   S.hp=Math.max(0,S.hp-damage);
   say(hit?f.name+' атакует сбоку: −'+damage+' ОЗ.':f.name+' не достаёт тебя с этой позиции.');
  }
 }
 if(attacks)Soundscape.emit('switch',.36);
 requestPaint();
}
function sokGrenade41(){
 const e=S.enemy,line=e&&lineTo(e);
 if(!e||!S.hp||!S.inventory.grenade41||S.ap<4||turnAnim||enemyAnim)return;
 if(line.blocked||line.distance>5)return say('Не получается бросить в эту точку. Подойди ближе или выйди на открытую линию.');
 S.inventory.grenade41--;S.ap-=4;aim=false;
 const damage=12+Math.floor(Math.random()*5), lethal=damage>=e.hp;
 for(const q of Sokol41.other(S))if(betweenSok(e,q)<=2)q.hp=Math.max(1,q.hp-7);
 if(betweenSok(S,e)<=2)S.hp=Math.max(0,S.hp-6);
 e.hp=Math.max(0,e.hp-damage);
 if(lethal&&!Sokol41.enemy(e))Corpse27.record(S,e,1);
 Visuals.battle('hero',performance.now(),e,S,{hit:true,damage,dead:lethal,ranged:true,grenade:true});
 Soundscape.emit('door',1);say('Граната: '+damage+' урона в выбранной точке'+(betweenSok(S,e)<=2?' · тебя задело на 6 ОЗ.':'.'));
 if(lethal)finishBattle(e);
 requestPaint();
}
