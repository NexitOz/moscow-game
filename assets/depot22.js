'use strict';
// Fictional service grounds, deliberately wider than the original 8 by 7 scenes.
const Depot22=(()=>{
 const small={cols:8,rows:7,w:1040,h:620,ox:518,oy:277,dx:49,dy:22,mini:[160,247,765,347]};
 const big={cols:20,rows:14,w:1920,h:1150,ox:784,oy:301,dx:49,dy:22,mini:[99,276,1660,725]};
 const layout=zone=>typeof House74!=='undefined'&&House74.active(zone)?House74.layout:typeof TagWorld51!=='undefined'&&TagWorld51.active(zone)?TagWorld51.layout:typeof KurskWorld50!=='undefined'&&KurskWorld50.active(zone)?KurskWorld50.layout:District48.active(zone)?District48.layout:StartRoute46.active(zone)?StartRoute46.layout:Rok45.active(zone)?Rok45.layout:Cherk44.active(zone)?Cherk44.layout:East43.active(zone)?East43.layout:Sokol41.active(zone)?Sokol41.layout:Red40.active(zone)?Red40.layout:Hub34.active(zone)?Hub34.layout:Surface30.active(zone)?Surface30.layout:zone==='medved'?Medved31.layout:zone==='rizh'?Rizh32.layout:zone==='sukha'?Sukha33.layout:Field27.active(zone)?Field27.layout(zone):zone==='depot'?big:zone==='botanic'?Garden24.layout:RoadScene25.arena(zone)?RoadScene25.layout(zone):small;
 function point(zone,x,y){const a=layout(zone);return [a.ox+(x-y)*a.dx,a.oy+(x+y)*a.dy];}
 function tile(zone,x,y){const a=layout(zone),m=(x-a.ox)/a.dx,n=(y-a.oy)/a.dy;return [Math.round((m+n)/2),Math.round((n-m)/2)];}
 const obstacles=[
  // Sheet-metal partitions split the yard without blocking either long way around.
  {x:7,y:2,kind:'solid'},{x:7,y:3,kind:'solid'},{x:7,y:4,kind:'solid'},{x:7,y:5,kind:'solid'},{x:7,y:6,kind:'cover'},
  {x:11,y:7,kind:'solid'},{x:12,y:7,kind:'solid'},{x:12,y:8,kind:'cover'},
  {x:16,y:4,kind:'cover'},{x:17,y:4,kind:'cover'},{x:17,y:10,kind:'solid'},{x:7,y:11,kind:'cover'},
  {x:2,y:7,kind:'cover'},{x:10,y:11,kind:'cover'},{x:15,y:12,kind:'cover'}
 ];
 const blocked=[[0,0],[1,0],[0,1],[0,12],[0,13],[1,13],[18,0],[19,0],[19,1],[19,12],[19,13],[18,13]];
 const places=[
  {id:'south',x:3,y:9,title:'Южный вход'},
  {id:'glass',x:4,y:3,title:'Оранжерея'},
  {id:'dispatch',x:10,y:2,title:'Будка обходчика'},
  {id:'storage',x:16,y:2,title:'Ремонтный ангар'},
  {id:'drain',x:12,y:12,title:'Водоотвод'},
  {id:'relay',x:15,y:9,title:'Щитовая'}
 ];
 const locs=[
  {a:'depotcontact',n:'Тимур',x:4,y:9},
  {a:'depotrecord',n:'Журнал обхода',x:10,y:2,dx:15,dy:-42},
  {a:'depotpanel',n:'Щитовая',x:15,y:9,dx:16,dy:-42},
  {a:'depotarm',n:'Ящик ремонтного ангара',x:16,y:2},
  {a:'depotguard',n:'Ящик под навесом',x:4,y:2},
  {a:'depotmed',n:'Аварийный запас',x:12,y:12}
 ].map(o=>{
  if(!o.dx&&!o.dy)return o;const [x,y]=point('depot',o.x,o.y);return {...o,sx:x+o.dx,sy:y+o.dy};
 });
 const found=(s,id)=>!!s.depotFound?.[id];
 function discover(s,x,y){
  if(s.zone!=='depot')return [];
  s.depotFound??={};
  return places.filter(p=>!found(s,p.id)&&Math.abs(x-p.x)+Math.abs(y-p.y)<=2).map(p=>{s.depotFound[p.id]=true;return p.title;});
 }
 function barrier(g,x,y,kind,variant){
  const tarp=kind==='screen',dx=tarp?21:34,dy=tarp?10:13,h=tarp?65+3*(variant%2):40,d=tarp?9:17;
  const shape=(pts,fill,edge='#302a20')=>{
   g.beginPath();pts.forEach(([px,py],i)=>i?g.lineTo(px,py):g.moveTo(px,py));g.closePath();g.fillStyle=fill;g.fill();g.strokeStyle=edge;g.lineWidth=.85;g.stroke();
  };
  SceneCraft.contact(g,x,y+1,dx*1.35,8.5,true);
  shape([[x-dx,y-dy],[x+dx,y+dy],[x+dx+d,y+dy-5],[x-dx+d,y-dy-5]],'#5a503b');
  const fill=g.createLinearGradient(x,y-h,x+15,y);
  fill.addColorStop(0,tarp?'#77755a':'#837967');fill.addColorStop(.59,tarp?'#534f37':'#605747');fill.addColorStop(1,tarp?'#343729':'#443e31');
  shape([[x-dx,y-dy],[x+dx,y+dy],[x+dx,y+dy-h],[x-dx,y-dy-h]],fill);
  shape([[x+dx,y+dy],[x+dx+d,y+dy-5],[x+dx+d,y+dy-5-h],[x+dx,y+dy-h]],tarp?'#454738':'#49433a');
  shape([[x-dx,y-dy-h],[x+dx,y+dy-h],[x+dx+d,y+dy-5-h],[x-dx+d,y-dy-5-h]],tarp?'#92896a':'#9a8b73');
  if(tarp){
   for(let j=1;j<=7;j++){
    const t=j/8,xx=x-dx+2*dx*t,yy=y-dy+2*dy*t;
    g.beginPath();g.moveTo(xx,yy-3);g.lineTo(xx,yy-h+4);g.strokeStyle=j%2?'#b8a47a67':'#29291db5';g.lineWidth=j%3?1.1:2.6;g.stroke();
   }
   for(const a of [-1,1]){
    const xx=x+a*dx,yy=y+a*dy;
    shape([[xx-3,yy+5],[xx+2,yy+6],[xx+3,yy-h-4],[xx-2,yy-h-4]],'#585547');
   }
  }else{
   shape([[x-12,y+5],[x+5,y+12],[x+10,y-1],[x-8,y-9]],'#ad8150','#60472f');
   g.beginPath();g.moveTo(x-9,y+3);g.lineTo(x+7,y-3);g.strokeStyle='#4b4534';g.lineWidth=2;g.stroke();
  }
 }
 return Object.freeze({layout,point,tile,obstacles,blocked,places,locs,found,discover,barrier});
})();
