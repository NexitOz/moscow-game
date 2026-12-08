'use strict';
function rokPanel45(){
 const p=Rok45.panel(S,inTalk);if(!p)return '';
 const b=p.opts.map(x=>B(x.name,x.action,x.style,x.disabled));
 if(!p.opts.some(x=>x.action==='act:dismiss'))b.push(B('Отойти','act:dismiss'));
 const speech=p.voice?' data-speech="'+p.voice+'"':'',event=inTalk==='rok45-event';
 return '<section class="vdnh-brief rok-story45 '+(event?'enc43-scene':'')+'"'+speech+'><div class="tag">'+(event?'СЛУЧАЙ НА БУЛЬВАРЕ':zones[S.zone].tag)+'</div><h3>'+p.title+'</h3><p>'+p.text+'</p>'+
  (p.voice?'<small>«'+spoken(p.voice)+'»</small>'+voiceButton():'')+'<div class="choice-lines">'+b.join('')+'</div></section>';
}
function rokJournal45(){
 const r=Rok45.relations(S), label=n=>n>0?'+'+n:String(n);
 return '<section class="rok-journal45"><div class="tag">БУЛЬВАР РОКОССОВСКОГО</div><h3>Поручения района</h3><p>Община '+label(r.common)+' · ремонтная смена '+label(r.crew)+' · торговцы '+label(r.market)+'</p>'+
  Rok45.journal(S).map(x=>'<article><div><b>'+x.name+'</b><span>'+x.status+'</span></div><small>'+x.giver+'</small><p>'+x.step+'</p></article>').join('')+
  B('Закрыть','act:dismiss')+'</section>';
}
function rokClock45(){
 const el=q('#rok-clock45');if(!el)return;
 const r=Rok45.m(S),visible=Rok45.active(S.zone)&&!S.onMap&&!S.enemy&&S.hp&&r.side?.aid==='active';
 el.hidden=!visible;
 if(visible){const left=Math.max(0,r.aidUntil-S.minute);el.textContent='ПОМОЧЬ МАРАТУ · '+left+' мин';el.classList.toggle('urgent',left<=8);}
}
function paintRok45(renderers,hero,fx,now){
 const z=S.zone,r=Rok45.m(S);
 const pools={
  [Rok45.street]:[[736,846,210,'#ffc98029'],[1912,950,245,'#91a7ca2b']],
  [Rok45.market]:[[706,893,242,'#e6a65830'],[1482,1004,194,r.outcome==='common'?'#86a99a50':'#da916f34'],[1931,848,160,'#c9a67428']],
  [Rok45.loop]:[[1753,893,242,r.lights?'#f4b65d50':'#a9754d2a'],[715,935,211,'#60a8ab29']],
  [Rok45.clinic]:[[1753,893,215,'#d7c29229'],[715,935,211,r.side.aid==='closed'?'#87c2953e':'#60a8ab2b']],
  [Rok45.pass]:[[1753,893,250,r.outcome?'#b4ce8d40':'#d6a95730'],[715,935,211,'#60a8ab29']]
 };
 for(const [x,y,a,c] of pools[z])lightPool(x,y,a,c);
 const plates={
  [Rok45.street]:['ОТКРЫТОЕ ШОССЕ',1142,619],[Rok45.market]:['БУЛЬВАР РОКОССОВСКОГО',1240,608],
  [Rok45.loop]:['ПОСЛЕДНЯЯ ПЕТЛЯ',1714,594],[Rok45.clinic]:['НОЧНАЯ АМБУЛАТОРИЯ',1714,594],[Rok45.pass]:['КОЛЬЦЕВОЙ ПЕРЕХОД',1540,586],
 };
 const [name,px,py]=plates[z];g.save();g.font='800 24px system-ui';g.textAlign='center';
 const w=g.measureText(name).width+34;
 g.fillStyle='#242824cc';g.fillRect(px-w/2,py-24,w,38);g.strokeStyle='#c1ab7d78';g.strokeRect(px-w/2,py-24,w,38);g.fillStyle='#e7d9bd';g.fillText(name,px,py+4);g.restore();
 for(const [i,p] of Rok45.points(S).entries()){
  if(sleepAt47(p.a)){const [x,y]=iso(p.x,p.y);renderers.push({y,draw:()=>drawSleepingPlace47(p,x,y)});continue;}
  const phase=now/(1320+(i%4)*287)+i;
  const pace=ambientOn&&p.pace&&p.a!==inTalk&&p.a!==intent&&dist(S,p)>2;
  const dx=pace?.32*Math.sin(phase):0,dy=pace?.11*Math.cos(phase):0,[x,y]=iso(p.x+dx,p.y+dy),main=p.main?111:100;
  const gesture=fx&&p.sprite&&fx.actor===p.sprite&&!Visuals.reduced.matches?Math.sin(fx.p*Math.PI):0;
  if(p.prop)renderers.push({y,draw:()=>drawProp({sprite:p.prop,x,y,h:p.a==='r45-route'?58:45},fx)});
  if(p.sprite)renderers.push({y,draw:()=>sprite(readyArt(p.sprite,'stationmerc'),x,y,main,()=>person(x,y,'#80705b',false),p.a===inTalk?hero[0]<x:pace&&Math.cos(phase)<0,1,{angle:(pace?.035*Math.sin(now/102+i):0)+gesture*.035,dx:gesture*2,ys:1+(ambientOn?.012*Math.sin(now/555+i):0)})});
 }
 if(r.outcome){
  const [x,y]=iso(23,18),colors={common:'#7ac4924d',crew:'#a5bc8a45',market:'#d9af7141'};
  lightPool(x+28,y,155,colors[r.outcome]);
 }
}
