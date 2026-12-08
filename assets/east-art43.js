'use strict';
function eastPanel43(){
 const p=East43.panel(S,inTalk);if(!p)return '';
 const b=p.opts.map(x=>B(x.name,x.action,x.style,x.disabled));
 if(!p.opts.some(x=>x.action==='act:dismiss'))b.push(B('Отойти','act:dismiss'));
 const speech=p.voice?' data-speech="'+p.voice+'"':'',event=inTalk==='east43-encounter';
 const title=event?'СЛУЧАЙ НА ВОСТОКЕ':zones[S.zone].tag;
 const v=East43.m(S), branch=({pay:'Пропуск оплачен',work:'Договор · 75% курьеру',fight:'Пост без Медного',audit:'Открытая смета'})[v.branch];
 return '<section class="vdnh-brief east-story43 '+(event?'enc43-scene':'')+'"'+speech+'><div class="tag">'+title+'</div><h3>'+p.title+'</h3>'+
  (branch?'<div class="east-status43">'+branch+'</div>':'')+'<p>'+p.text+'</p>'+
  (p.voice?'<small>«'+spoken(p.voice)+'»</small>'+voiceButton():'')+'<div class="choice-lines">'+b.join('')+'</div></section>';
}
function paintEast43(renderers,hero,fx,now){
 const z=S.zone,v=East43.m(S);
 const pools={
  [East43.street]:[[736,846,210,'#ffc98029'],[1912,950,245,'#91a7ca2b']],
  [East43.hall]:[[706,893,242,'#e6a65830'],[1482,1004,194,v.outcome==='audit'?'#88c39a47':'#da916f34'],[1931,848,160,'#c9a67428']],
  [East43.yard]:[[1753,893,242,'#e4a95730'],[715,935,211,'#60a8ab29']]
 };
 for(const [x,y,a,c] of pools[z])lightPool(x,y,a,c);
 const plates={
  [East43.street]:['ПРЕОБРАЖЕНСКИЙ ВАЛ',1142,619],
  [East43.hall]:['ПРЕОБРАЖЕНСКАЯ ПЛОЩАДЬ',1240,608],
  [East43.yard]:['СЛУЖЕБНЫЙ ДВОР · ВОСТОК',1714,594]
 };
 const [name,px,py]=plates[z];g.save();g.font='800 24px system-ui';g.textAlign='center';
 const w=g.measureText(name).width+34;
 g.fillStyle='#242824cc';g.fillRect(px-w/2,py-24,w,38);g.strokeStyle='#c1ab7d78';g.strokeRect(px-w/2,py-24,w,38);g.fillStyle='#e7d9bd';g.fillText(name,px,py+4);g.restore();
 for(const [i,p] of East43.points(S).entries()){
  if(sleepAt47(p.a)){const [x,y]=iso(p.x,p.y);renderers.push({y,draw:()=>drawSleepingPlace47(p,x,y)});continue;}
  const phase=now/(1320+(i%4)*287)+i;
  const pace=ambientOn&&p.pace&&p.a!==inTalk&&p.a!==intent&&dist(S,p)>2;
  const dx=pace?.32*Math.sin(phase):0,dy=pace?.11*Math.cos(phase):0,[x,y]=iso(p.x+dx,p.y+dy),main=p.main?111:100;
  const gesture=fx&&p.sprite&&fx.actor===p.sprite&&!Visuals.reduced.matches?Math.sin(fx.p*Math.PI):0;
  if(p.prop)renderers.push({y,draw:()=>drawProp({sprite:p.prop,x,y,h:p.a==='east43-log'?52:43},fx)});
  if(p.sprite)renderers.push({y,draw:()=>sprite(readyArt(p.sprite,'stationmerc'),x,y,main,()=>person(x,y,'#80705b',false),p.a===inTalk?hero[0]<x:pace&&Math.cos(phase)<0,1,{angle:(pace?.035*Math.sin(now/102+i):0)+gesture*.035,dx:gesture*2,ys:1+(ambientOn?.012*Math.sin(now/555+i):0)})});
 }
 if(z===East43.hall){
  const [x,y]=iso(23,18),colors={pay:'#ca9e5142',work:'#9fb96948',fight:'#6e9fa852',audit:'#7ac4924d'};
  if(v.branch)lightPool(x+28,y,155,colors[v.branch]);
  for(const [p,k] of [[[24,19],'suitcase'],[[20,18],'crates'],[[18,15],'valve']]){
   const [u,w]=iso(...p);renderers.push({y:w,draw:()=>drawProp({sprite:k,x:u,y:w,h:42},fx)});
  }
 }
}
