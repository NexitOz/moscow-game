/* Consumable performance, drawn over the standing hero. Distances are relative
   to its rendered height; the default skin looks towards the right. */
(function(root){
 'use strict';
 const duration=1400, contactAt=450, finishAt=1030;
 const known=new Set(['water','vodka','bread','rag','medkit']);
 const mix=(a,b,t)=>a+(b-a)*t, tau=Math.PI*2;
 const clamp=x=>Math.max(0,Math.min(1,x));
 const ease=x=>{x=clamp(x);return x*x*(3-2*x)};
 function sample(item,t){
  if(!known.has(item)||!Number.isFinite(t)||t<0||t>=duration)return null;
  const drink=item==='water'||item==='vodka', medicine=item==='rag'||item==='medkit';
  const raise=ease((t-145)/305)*(1-ease((t-finishAt)/320));
  const open=ease((t-35)/75)*(1-ease((t-124)/95));
  const press=ease((t-contactAt)/90)*(1-ease((t-930)/100));
  const swallow=drink?press*(.85*Math.exp(-(((t-(item==='water'?478:500))/63)**2))+Math.exp(-(((t-(item==='water'?668:758))/65)**2))+(item==='water'?Math.exp(-(((t-870)/67)**2)):0)):0;
  const chew=item==='bread'?press*Math.sin((t-600)/85*tau):0;
  const visible=ease(t/65)*(1-ease((t-1285)/105));
  return {drink,medicine,raise,open,press,swallow,chew,visible,
   wristX:mix(.151,medicine?.052:drink?.151:.100,raise)+.025*open-(medicine?.014:0)*press, 
   wristY:mix(-.495,medicine?-.687:drink?-.826:-.84,raise)-.012*open-.006*swallow-.006*chew, 
   turn:drink?mix(.09,-1.06,raise)-.15*swallow+.18*open:medicine?.12*press:.15*chew};
 }
 function pose(item,t,mirror){
  const a=sample(item,t),dir=mirror?-1:1;
  return {dx:0,lift:0,angle:a?dir*((a.medicine?.024:-.024)*a.raise-.014*a.swallow+.006*a.chew):0,
   ys:a?1-.028*a.medicine*a.press+.008*a.swallow:1,activity:!!a};
 }
 function stroke(g,pts,color,w){
  g.beginPath();g.moveTo(pts[0],pts[1]);g.lineTo(pts[2],pts[3]);if(pts.length>4)g.lineTo(pts[4],pts[5]);
  g.strokeStyle=color;g.lineWidth=w;g.stroke();
 }
 function shape(g,pts,fill,edge='#201a14',w=.011){
  g.beginPath();g.moveTo(pts[0][0],pts[0][1]);for(const p of pts.slice(1))g.lineTo(p[0],p[1]);g.closePath();
  g.fillStyle=fill;g.fill();g.strokeStyle=edge;g.lineWidth=w;g.stroke();
 }
 function oval(g,x,y,w,h,fill){
  g.beginPath();g.ellipse(x,y,w,h,0,0,tau);g.fillStyle=fill;g.fill();
 }
 function rect(g,x,y,w,h,fill){g.fillStyle=fill;g.fillRect(x,y,w,h)}
 function bottle(g,water,open,press,time){
  const pale=water?'#b8e3df':'#f0d7a2';
  shape(g,[[-.033,.055],[-.038,-.038],[-.021,-.063],[-.014,-.079],[-.014,-.105],[.013,-.105],[.013,-.077],[.023,-.063],[.035,-.038],[.031,.055]],water?'#41677a':'#777453');
  shape(g,[[-.029,.046],[-.03,-.008],[.028,-.016+.014*press],[.025,.046]],water?'#6aabc0':'#b0a378','#494a3b',.004);
  rect(g,-.033,-.027,.065,.037,pale);
  rect(g,-.029,-.02,.058,.012,water?'#39778b':'#973f39');
  stroke(g,[.020,-.063,.026,.032],water?'#ddf8ef':'#fff2cb',.006);
  if(time<118||time>1200)rect(g,-.019,-.108,.038,.015,water?'#e1e9d8':'#942d28');
  else if(time<214&&open>.35)rect(g,.013+.023*open,-.113-.010*open,.029,.012,water?'#ccd9c5':'#972e29');
 }
 function bread(g,bitten){
  shape(g,[[-.047,.042],[-.055,.005],[-.05,-.036],[-.024,-.056],[-.005,-.054],...(bitten?[[-.009,-.036],[.008,-.026],[.033,-.034]]:[[.032,-.049]]),[.049,-.025],[.053,.034],[.031,.05],[-.019,.051]],'#aa6033','#4c281d');
  shape(g,[[-.036,.025],[-.043,-.012],[-.034,-.035],[-.018,-.042],[.004,bitten?-.023:-.041],[.031,-.032],[.038,.017],[.026,.035],[-.022,.035]],'#e5bb78','#b47845',.005);
  oval(g,-.018,.006,.008,.004,'#976337');oval(g,.012,-.007,.007,.004,'#b67d45');
 }
 function medicine(g,rag,press){
  const top=rag?'#c3b9a2':'#d7ccb0';
  if(rag){
   shape(g,[[-.061,-.046],[.042,-.047],[.06,-.031],[.058,.032],[.038,.047],[-.061,.043]],top);
   stroke(g,[-.032,-.032,-.031,.031],'#948672',.006);stroke(g,[-.005,-.034,.001,.031],'#9c8b73',.006);stroke(g,[.026,-.036,.029,.032],'#948672',.006);
   if(press>.2)shape(g,[[.036,-.02],[.104,-.041],[.12,-.026],[.071,.009],[.057,.017]],top,'#6e6454',.006);
  }else{
   shape(g,[[-.064,-.048],[.061,-.048],[.068,-.035],[.068,.036],[.050,.047],[-.063,.047]],top);
   stroke(g,[-.057,.025,.060,.025],'#94784c',.005);rect(g,-.026,-.011,.052,.016,'#a44035');rect(g,-.008,-.030,.016,.051,'#a44035');
  }
 }
 function draw(g,x,y,h,item,t,mirror,p){
  const a=sample(item,t);if(!a||a.visible<.002||!Number.isFinite(h)||h<=0)return false;
  p=p||pose(item,t,mirror);
  g.save();g.translate(x+(p.dx||0),y-(p.lift||0));g.rotate(p.angle||0);g.scale(mirror?-h:h,h*(p.ys||1));
  g.globalAlpha*=a.visible;g.lineCap='round';g.lineJoin='round';
  const sx=.108,sy=-.793,ex=mix(.145,.195,a.raise),ey=mix(-.628,-.698,a.raise);
  const ax=a.wristX,ay=a.wristY;
  // Far arm. A shadow below the cuff visually joins the shoulder and makes the silhouette readable.
  stroke(g,[sx+.011,sy+.015,ex+.008,ey+.012,ax+.006,ay+.015],'rgba(24,18,15,.55)',.074);
  stroke(g,[sx,sy,ex,ey,ax,ay],'#291f18',.061);
  stroke(g,[sx,sy,ex,ey,ax,ay],'#6f5237',.048);
  stroke(g,[sx+.004,sy-.009,ex+.008,ey-.008,ax+.007,ay-.005],'#9d7852',.013);
  const vx=ex-ax,vy=ey-ay,len=Math.hypot(vx,vy)||1,cx=ax+vx*.31,cy=ay+vy*.31;
  stroke(g,[cx-vy/len*.026,cy+vx/len*.026,cx+vy/len*.025,cy-vx/len*.025],'#382b20',.010);
  if(a.medicine&&a.press>.05){ // free hand braces the forearm during the dressing
   const f=a.press;
   stroke(g,[-.115,-.71,-.09,-.609,-.039+.069*f,-.589-.061*f],'#413020',.054);
   oval(g,-.028+.067*f,-.586-.063*f,.023,.020,'#b98b60');
  }
  g.save();g.translate(ax,ay+(a.drink?-.008:-.016));g.rotate(a.turn);
  if(a.drink)bottle(g,item==='water',a.open,a.press,t);
  else if(item==='bread')bread(g,t>665);
  else medicine(g,item==='rag',a.press);
  g.restore();
  oval(g,ax-.012,ay+.007,.026,.022,'#573723');
  oval(g,ax-.011,ay+.003,.020,.016,'#c19267');
  stroke(g,[ax-.020,ay,ax+.002,ay-.004],'#edc49a',.005);
  if(item==='bread'&&t>=635&&t<802){
   const b=ease((t-635)/160);
   g.globalAlpha*=1-b;
   for(let i=0;i<3;i++)oval(g,.071+.017*i+.014*b,-.844+.012*i+b*(.053+.008*i),.008-i*.0015,.007-i*.001,'#dda96c');
  }
  g.restore();return true;
 }
 const api={draw,pose,sample,duration,contactAt,finishAt};
 if(typeof module==='object'&&module.exports)module.exports=api;
 root.Consume23=api;
})(typeof globalThis==='object'?globalThis:window);
