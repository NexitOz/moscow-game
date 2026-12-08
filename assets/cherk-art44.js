'use strict';
function cherkPanel44(){
 const p=Cherk44.panel(S,inTalk);if(!p)return '';
 const b=p.opts.map(x=>B(x.name,x.action,x.style,x.disabled));
 if(!p.opts.some(x=>x.action==='act:dismiss'))b.push(B('Отойти','act:dismiss'));
 const speech=p.voice?' data-speech="'+p.voice+'"':'',event=inTalk==='east43-encounter';
 return '<section class="vdnh-brief cherk-story44 '+(event?'enc43-scene':'')+'"'+speech+'><div class="tag">'+(event?'СЛУЧАЙ В ЧЕРКИЗОВЕ':zones[S.zone].tag)+'</div><h3>'+p.title+'</h3><p>'+p.text+'</p>'+
  (p.voice?'<small>«'+spoken(p.voice)+'»</small>'+voiceButton():'')+'<div class="choice-lines">'+b.join('')+'</div></section>';
}
function cherkClock44(){
 const m=q('#cherk-clock44');if(!m)return;
 m.hidden=!Cherk44.active(S.zone)||S.onMap||!S.hp||!!S.enemy;
 if(m.hidden)return;
 const r=Cherk44.m(S),items=[];
 if(r.medicine==='accepted')items.push(['АПТЕЧКА',r.medicineUntil-S.minute]);
 if(r.brief&&!r.relay)items.push(['ОКНО СВЯЗИ',r.until-S.minute]);
 if(r.relay==='lost'&&!r.done)items.push(['ЭФИР ПОГАС',null]);
 m.hidden=!items.length;
 if(!m.hidden)m.innerHTML=items.map(([t,m])=>'<span'+(m===null||m<=8?' class="urgent"':'')+'>'+t+(m===null?'':' · '+Math.max(0,m)+' мин')+'</span>').join('');
}
function paintCherk44(renderers,hero,fx,now){
 const z=S.zone,v=Cherk44.m(S);
 const pools={
  [Cherk44.street]:[[736,846,210,'#ffc98029'],[1912,950,245,'#91a7ca2b']],
  [Cherk44.hall]:[[706,893,242,'#e6a65830'],[1482,1004,194,v.medicine==='treated'?'#86a99a50':'#da916f34'],[1931,848,160,'#c9a67428']],
  [Cherk44.relay]:[[1753,893,242,v.relay==='lost'?'#bb61423b':'#d6a95730'],[715,935,211,'#60a8ab29']]
 };
 for(const [x,y,a,c] of pools[z])lightPool(x,y,a,c);
 const plates={
  [Cherk44.street]:['У СТАРОГО СТАДИОНА',1142,619],
  [Cherk44.hall]:['ЧЕРКИЗОВСКАЯ',1240,608],
  [Cherk44.relay]:['Ч‑155 · ВТОРОЙ КАНАЛ',1714,594]
 };
 const [name,px,py]=plates[z];g.save();g.font='800 24px system-ui';g.textAlign='center';
 const w=g.measureText(name).width+34;
 g.fillStyle='#242824cc';g.fillRect(px-w/2,py-24,w,38);g.strokeStyle='#c1ab7d78';g.strokeRect(px-w/2,py-24,w,38);g.fillStyle='#e7d9bd';g.fillText(name,px,py+4);g.restore();
 for(const [i,p] of Cherk44.points(S).entries()){
  if(sleepAt47(p.a)){const [x,y]=iso(p.x,p.y);renderers.push({y,draw:()=>drawSleepingPlace47(p,x,y)});continue;}
  const phase=now/(1320+(i%4)*287)+i;
  const pace=ambientOn&&p.pace&&p.a!==inTalk&&p.a!==intent&&dist(S,p)>2;
  const dx=pace?.32*Math.sin(phase):0,dy=pace?.11*Math.cos(phase):0,[x,y]=iso(p.x+dx,p.y+dy),main=p.main?111:100;
  const gesture=fx&&p.sprite&&fx.actor===p.sprite&&!Visuals.reduced.matches?Math.sin(fx.p*Math.PI):0;
  if(p.prop)renderers.push({y,draw:()=>drawProp({sprite:p.prop,x,y,h:p.a==='ch44-console'?58:45},fx)});
  if(p.sprite)renderers.push({y,draw:()=>sprite(readyArt(p.sprite,'stationmerc'),x,y,main,()=>person(x,y,'#80705b',false),p.a===inTalk?hero[0]<x:pace&&Math.cos(phase)<0,1,{angle:(pace?.035*Math.sin(now/102+i):0)+gesture*.035,dx:gesture*2,ys:1+(ambientOn?.012*Math.sin(now/555+i):0)})});
 }
 if(z===Cherk44.hall&&v.done){
  const [x,y]=iso(23,18),colors={tape:'#bcb07641',people:'#a5bc8a45',both:'#7ac4924d',lost:'#6e9fa852'};
  lightPool(x+28,y,155,colors[v.relay]);
 }
}
