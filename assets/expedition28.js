'use strict';
const Expedition28=Object.freeze((()=>{
 const tile=32,cols=23,rows=15;
 const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
 const usable=p=>Array.isArray(p)&&p.length===2&&Number.isFinite(p[0])&&Number.isFinite(p[1])&&p[0]>=0&&p[0]<=720&&p[1]>=0&&p[1]<=480;
 const length=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
 const sitePoint=id=>{const p=Secrets28.points[id];return p?[p.x,p.y]:null;};
 const anchor=id=>{const n=Cartography26.nodes[id];return n?.entry?[n.x,n.y]:null;};
 const atAnchor=(p,id)=>!!anchor(id)&&length(p,anchor(id))<=3;
 const knownAt=p=>['square','yard'].find(id=>atAnchor(p,id));
 const siteAt=(p,id)=>!!sitePoint(id)&&length(p,sitePoint(id))<=4;
 function init(s){
  const possible=anchor(s.mapAt)||anchor(s.zone)||anchor('square');
  if(!s.explore28||typeof s.explore28!=='object'||Array.isArray(s.explore28))s.explore28={pos:possible,seen:{},time:0,walked:0,alert:0,sites:{},j:null};
  const f=s.explore28;
  if(!usable(f.pos))f.pos=possible;
  if(!f.seen||typeof f.seen!=='object')f.seen={};
  if(!f.sites||typeof f.sites!=='object')f.sites={};
  f.time=clamp(Number(f.time)||0,0,.999);
  f.walked=clamp(Number(f.walked)||0,0,500);
  f.alert=clamp(Number(f.alert)||0,0,500);
  if(!s.secrets28?.revealed||!s.secrets28?.claimed)Secrets28.init(s);
  return f;
 }
 const col=x=>clamp(Math.floor(x/tile),0,cols-1),row=y=>clamp(Math.floor(y/tile),0,rows-1),key=(i,j)=>i+','+j;
 function vist(f,point){
  const cx=col(point[0]),cy=row(point[1]);let changed=false;
  for(let i=cx-1;i<=cx+1;i++)for(let j=cy-1;j<=cy+1;j++){
   if(i<0||j<0||i>=cols||j>=rows)continue;
   const k=key(i,j),v=i===cx&&j===cy?2:1;
   if((f.seen[k]||0)<v){f.seen[k]=v;changed=true;}
  }
  return changed;
 }
 function fog(f,seenBefore=0){
  let unknown='',edge='';
  for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){
   const k=key(x,y),v=f.seen[k]||0;
   if(v<2) {
    const d='M'+(x*tile)+' '+(y*tile)+'h'+tile+'v'+tile+'h-'+tile+'z';
    if(v===0)unknown+=d;else edge+=d;
   }
  }
  return {unknown,edge,seenBefore};
 }
 // Dwell time is accounted for along the actual walked distance, never by tapping targets.
 function spend(s,f,units,distance){
  f.time+=Math.max(0,units);const n=Math.floor(f.time);
  if(n>0){s.minute+=n;f.time-=n;}
  f.walked+=Math.max(0,distance);
  if(f.walked>=146){
   const strides=Math.floor(f.walked/146);f.walked%=146;
   if(typeof Survival47!=='undefined')Survival47.exert(s,{tiles:strides*16});
   else{s.hunger=Math.min(9,s.hunger+strides);s.thirst=Math.min(9,s.thirst+strides);}
  }
  return n;
 }
 function exposure(f,d,terrain){
  if(!Number.isFinite(f.limit)||f.limit<=0)f.limit=175+Math.random()*200;
  const risk=terrain==='rail'?1.5:terrain==='rubble'?1.21:terrain==='yard'||terrain==='courtyard'?.81:.61;
  f.alert+=Math.max(0,d)*risk;
  if(f.alert<f.limit)return false;
  f.alert=0;f.limit=175+Math.random()*200;return true;
 }
 function minutes(route){return Math.max(1,Math.ceil(route.cost/20));}
 function duration(route){return clamp(1150+route.cost*15,1650,10600);}
 return {init,tile,cols,rows,usable,length,sitePoint,anchor,atAnchor,knownAt,siteAt,vist,fog,spend,exposure,minutes,duration};
})());
