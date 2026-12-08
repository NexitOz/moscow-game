'use strict';
// Diegetic station signs and grounded interactive objects, no decorative pointer rings.
function redPanel40(){
 const v=Red40.panel(S,inTalk);if(!v)return '';
 const b=v.opts.map(x=>B(x.name,x.action,x.style));
 if(v.voice&&['redrenat','redsima'].includes(v.actor))return '<section class="vdnh-brief">'+dialogue(v.actor,v.tag,'«'+spoken(v.voice)+'»',b,[v.voice])+'</section>';
 if(v.voice&&!v.actor)return radioUI(v.voice,v.tag,b);
 return '<section class="vdnh-brief"'+(v.voice?' data-speech="'+v.voice+'"':'')+'><div class="tag">'+v.tag+'</div><h3>'+v.title+'</h3><p>'+(v.voice?'«'+spoken(v.voice)+'»':v.text)+'</p>'+(v.voice?voiceButton():'')+'<div class="choice-lines">'+b.join('')+'</div></section>';
}
function paintRed40(renderers,hero,fx,now){
 const z=S.zone,r=Red40.m(S),[caption,px,py]=Red40.sign(S);
 const pools={redgate:[[360,536,167,'#cf88552b'],[952,609,187,'#ffa14529']],
  redrelay:[[995,557,195,r.isolated?'#4c764728':'#49bbb42b'],[542,533,205,'#f1bc5922']],
  redvillage:[[738,567,232,'#e1ba6929'],[1274,630,166,'#73bc9b2b']]};
 for(const [x,y,a,c] of pools[z])lightPool(x,y,a,c);
 g.save();g.font='800 16px system-ui';g.textAlign='center';const w=g.measureText(caption).width+29;
 g.fillStyle='#24261fba';g.fillRect(px-w/2,py-21,w,32);
 g.strokeStyle='#c2a47281';g.strokeRect(px-w/2,py-21,w,32);g.fillStyle='#dfcfac';g.fillText(caption,px,py);g.restore();
 for(const [i,p] of Red40.points(S).entries()){
  const dx=ambientOn&&p.pace&&p.a!==inTalk&&dist(S,p)>2?.23*Math.sin(now/1350+i):0;
  const [u,v]=iso(p.x+dx,p.y);
  if(p.sprite)renderers.push({y:v,draw:()=>drawNPC(p.sprite,p.x+dx,p.y,p.height||98,p.tint||'#867859',hero,fx,now)});
  if(p.prop)renderers.push({y:v,draw:()=>drawProp({sprite:p.prop,x:u,y:v,h:p.height||39},fx)});
 }
 if(z==='redrelay'&&!S.enemy&&!r.defeated){
  const [u,v]=iso(Red40.tower.x,Red40.tower.y);
  renderers.push({y:v,draw:()=>sprite('redtower',u,v,127)});
 }
 if(z==='redgate'&&r.outcome){
  const [u,v]=iso(13,13);lightPool(u+36,v-33,73,r.outcome==='public'?'#ffbf613d':'#78ce8c3d');
 }
}
