'use strict';
// Transient presentation only: none of these states enter a save or affect combat odds.
const Visuals=(()=>{
 const ease=t=>1-(1-Math.max(0,Math.min(1,t)))**3, clamp=t=>Math.max(0,Math.min(1,t));
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const sceneKinds={
  kiosk:'loot',locker:'loot',bench:'loot',yardcache:'loot',reserve:'loot',
  plaque:'inspect',mosaic:'inspect',frieze:'inspect',waybill:'inspect',
  ira:'talk',vera:'talk',denis:'talk',cat:'talk',favor:'give',gift:'give',catfeed:'give',circuit:'give',
  pump:'operate',radio:'operate',switchgear:'operate',power:'operate',report:'give'
 };
 const colors={loot:'#dfb56d',inspect:'#ead6a4',talk:'#b8d7af',give:'#dfb56d',operate:'#f2b87b',use:'#b4cfe0',wear:'#b8d7af'};
 let act=null, battling=[], remains=[];
 const clear=()=>{act=null;battling=[];remains=[]};
 function interact(id,kind,now,extra={}){
  act={id,kind,at:now,ms:reduced.matches?260:kind==='talk'?1050:kind==='loot'?890:820,...extra};
  return act;
 }
 function battle(type,now,e,hero,outcome,delay=0){
  act=null;
  // Resolve rules instantly, but keep the wind-up, contact and recovery in visual order.
  const tail=battling.at(-1), minAt=tail?tail.at+tail.ms+32:now;
  if(battling.length>2){battling.splice(0,battling.length-1);}
  const at=Math.max(now+delay,minAt), ms=reduced.matches?170:outcome.ranged?465:type==='hero'?(outcome.knife?535:510):485;
  const e0={id:e.id,x:e.x,y:e.y,hp:e.hp,max:e.max,slot41:e.slot41};
  battling.push({type,at,ms,e:e0,hero:{x:hero.x,y:hero.y},...outcome});
  if(outcome.dead&&type==='hero')remains=[{...e0,at:at+(reduced.matches?0:ms*.52)}];
 }
 function sample(now){
  const fx=battling.find(b=>now<b.at+b.ms+350);
  // A queued swing has priority over the fade of the previous damage label.
  const active=battling.find(b=>now>=b.at&&now<b.at+b.ms)||fx;
  const waiting=battling.find(b=>now<b.at);
  const impact=!!(active&&!active.sounded&&now>=active.at+active.ms*(reduced.matches?0:.46));
  if(impact)active.sounded=true;
  battling=battling.filter(b=>now<b.at+b.ms+350);
  if(act&&now>=act.at+act.ms)act=null;
  return {act:act&&{...act,p:clamp((now-act.at)/act.ms)},strike:active&&{...active,p:clamp((now-active.at)/active.ms),age:now-active.at},remains,waiting,impact,
   moving:!!act||battling.length>0||remains.some(r=>now-r.at<550)};
 }
 function punch(p,peak=.48){
  if(p<0||p>=1)return 0;
  if(p<.19)return -.18*Math.sin(p/.19*Math.PI);
  if(p<peak)return ease((p-.19)/(peak-.19));
  return (1-clamp((p-peak)/(1-peak)))**2;
 }
 function soft(g,x,y,w,h,ink='#090b08a0'){
  g.save();g.translate(x,y);g.scale(w,h);
  const c=g.createRadialGradient(0,0,.06,0,0,1);c.addColorStop(0,ink);c.addColorStop(1,ink.slice(0,7)+'00');
  g.fillStyle=c;g.fillRect(-1,-1,2,2);g.restore();
 }
 function tinyItem(g,key,x,y,size,opacity=1){
  g.save();g.translate(x,y);g.scale(size/24,size/24);g.globalAlpha*=opacity;
  g.lineWidth=1;g.lineJoin='round';g.strokeStyle='#26221b';
  let metallic=g.createLinearGradient(-7,-8,8,7);
  metallic.addColorStop(0,'#e4d7ad');metallic.addColorStop(.52,'#9b9d8b');metallic.addColorStop(1,'#59564a');
  const obj=(pts,fill)=>{g.beginPath();for(let i=0;i<pts.length;i++)i?g.lineTo(...pts[i]):g.moveTo(...pts[i]);g.closePath();g.fillStyle=fill;g.fill();g.stroke()};
  if(key==='water'||key==='vodka'){
   const gradient=g.createLinearGradient(-6,0,6,0);
   gradient.addColorStop(0,'#416970');gradient.addColorStop(.41,'#a5cbce');gradient.addColorStop(1,'#325057');
   obj([[-3,-10],[3,-10],[3,-6],[5,-3],[5,10],[3,12],[-4,12],[-6,10],[-6,-3],[-3,-6]],gradient);
   g.fillStyle=key==='water'?'#cbcdb0':'#b99467';g.fillRect(-5,0,10,5);g.fillStyle='#ced7bf';g.fillRect(-3,-11,6,2);
  }else if(key==='bread'){
   obj([[-10,1],[-7,-6],[1,-9],[8,-6],[10,0],[6,7],[-5,9],[-9,6]],'#9c6337');
   obj([[-8,2],[-5,-4],[2,-6],[7,-3],[7,2],[4,6],[-5,7]],'#d6a86e');
   g.strokeStyle='#91623c';g.beginPath();g.moveTo(-2,-4);g.lineTo(-5,2);g.moveTo(3,-4);g.lineTo(0,2);g.stroke();
  }else if(key==='knife'){
   obj([[-11,8],[-1,-1],[9,-7],[12,-9],[8,0],[1,3],[-9,11]],metallic);
   obj([[-10,7],[-2,0],[2,3],[-8,11]],'#785243');g.fillStyle='#dfcea0';g.fillRect(-5,4,2,2);
  }else if(key==='rag'||key==='key'){
   obj([[-10,-5],[6,-8],[9,-4],[10,6],[-8,8],[-11,4]],'#c5bba0');
   if(key==='key'){g.strokeStyle='#816941';g.lineWidth=2;g.beginPath();g.arc(-3,-1,2.4,0,Math.PI*2);g.moveTo(0,-1);g.lineTo(7,-1);g.lineTo(7,3);g.stroke();}
   else {g.fillStyle='#965d4c';g.fillRect(-1,-4,3,10);g.fillRect(-5,-1,11,3);}
  }else if(key==='coat')obj([[-8,-7],[-4,-9],[3,-9],[7,-7],[10,0],[6,2],[5,10],[-6,10],[-6,2],[-11,-1]],'#7c8764');
  else {obj([[-9,-7],[8,-8],[10,6],[-8,8]],'#aa9c72');g.strokeStyle='#574d39';g.beginPath();g.moveTo(-5,-1);g.lineTo(0,2);g.lineTo(5,-3);g.stroke();}
  g.restore();
 }
 function label(g,text,x,y,vis,color,clip){
  g.save();g.globalAlpha=clamp(vis);g.font='800 16px system-ui, sans-serif';g.textAlign='center';g.textBaseline='middle';
  const rows=[''];
  for(const word of text.split(' ')){
   const i=rows.length-1, joined=rows[i]?rows[i]+' '+word:word;
   if(rows[i]&&g.measureText(joined).width>242&&rows.length<2)rows.push(word);
   else rows[i]=joined;
  }
  const w=Math.min(260,Math.max(...rows.map(row=>g.measureText(row).width))+18),h=rows.length*18+5;
  if(clip){x=Math.max(clip.left+w/2,Math.min(x,clip.right-w/2));y=Math.max(clip.top,y);}
  g.fillStyle='#121711ed';g.fillRect(x-w/2,y-h/2,w,h);
  g.fillStyle=color;g.fillRect(x-w/2,y-h/2,2,h);
  rows.forEach((row,i)=>g.fillText(row,x+1,y+18*(i-(rows.length-1)/2),w-9));g.restore();
 }
 function interactionFx(g,a,hero,object,dir,clip){
  if(!a||reduced.matches)return;
  // A contact shimmer stays on the hinge, valve or hand; no floating icons or rings.
  if(object&&['loot','operate'].includes(a.kind)&&a.p>.32&&a.p<.61){
   const [x,y]=object,t=(a.p-.32)/.29;
   soft(g,x,y-(a.kind==='loot'?12:4),4+5*t,2+2*t,'#d7c09827');
  }
 }
 function combatFx(g,b,from,to,clip){
  if(!b||b.age<0)return;
  const [x,y]=from,[tx,ty]=to, dir=Math.sign(tx-x)||1;
  const contact=reduced.matches?0:.46, p=b.p, hero=b.type==='hero';
  if(!reduced.matches&&p>.22&&p<.63&&hero&&b.knife){
   const q=clamp((p-.22)/.41), tipX=x+(tx-x)*.74;
   g.save();g.globalAlpha=.75*Math.sin(q*Math.PI);g.lineCap='round';g.strokeStyle='#f9d29d';g.lineWidth=b.critical?2.9:1.55;
   g.beginPath();g.moveTo(tipX-18*dir,ty-44);g.quadraticCurveTo(tipX+10*dir,ty-43,tipX+23*dir,ty-21);g.stroke();g.restore();
  }
  if(b.ranged&&!b.grenade&&!reduced.matches&&p>=contact-.08&&p<contact+.22){
   const q=clamp((p-contact+.08)/.30), ax=x+dir*27, ay=y-(b.crouched?56:69), bx=tx+(b.hit?0:dir*14), by=ty-(hero&&b.e.id!=='lev'?24:62);
   soft(g,ax,ay,23-9*q,19-7*q,b.laser?'#86e6cf90':'#f8c7798f');
   g.save();g.globalAlpha=(1-q)*.95;g.strokeStyle=b.laser?'#a1fbe2':'#ffdf9a';g.lineWidth=b.laser?2.45:1.6;
   g.beginPath();g.moveTo(ax,ay);g.lineTo(bx,by);g.stroke();g.restore();
  }
  if(b.grenade&&p>=contact&&p<.95&&!reduced.matches){
   const dt=(p-contact)/(.95-contact);soft(g,tx,ty-10,32+dt*56,15+dt*32,dt<.38?'#ffc78585':'#a0aa9359');
  }
  if(b.hit&&p>=contact&&p<.82&&!reduced.matches){
   const q=(p-contact)/(.82-contact), ix=tx-dir*(hero?10:17), iy=ty-(hero&&b.e.id!=='lev'?26:54);
   soft(g,ix,iy,23+10*q,21+9*q,b.critical?'#f8bc6f70':'#cd7e4f65');
   g.save();g.globalAlpha=1-q;g.strokeStyle='#f4bf80';g.fillStyle='#dc8f65';g.lineWidth=1.3;
   for(let j=0;j<(b.critical?8:5);j++){
    const a=1.7+j*.8, reach=(8+j%3*3)*q;
    g.beginPath();g.moveTo(ix+Math.cos(a)*reach,iy+Math.sin(a)*reach);g.lineTo(ix+Math.cos(a)*(reach+4),iy+Math.sin(a)*(reach+4));g.stroke();
   }g.restore();
  }
  const elapsed=b.age-contact*b.ms;
  if(elapsed>=0&&elapsed<590){
   const rawY=ty-(hero&&b.e.id!=='lev'?69:119)-Math.min(17,elapsed*.03);
   const cx=!hero&&rawY<clip.top?tx+dir*31:tx;
   label(g,b.shove?'ТОЛЧОК':b.hit?(b.critical?'КРИТ ':'')+'−'+b.damage:'ПРОМАХ',cx,rawY,Math.min(1,(590-elapsed)/145),b.hit?(b.critical?'#ffd18d':'#ff997e'):'#ddd2b1',clip);
  }
 }
 return Object.freeze({clear,interact,battle,sample,punch,label,soft,tinyItem,interactKind:id=>sceneKinds[id],interactionFx,combatFx,reduced,ease,clamp});
})();
