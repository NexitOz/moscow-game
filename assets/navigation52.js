'use strict';
// Local scenes are painted planes. Walkable feet, portal triggers and collision
// are resolved in the same authored ground coordinates before any camera crop.
const Navigation52=(()=>{
 const art=typeof NavGeometry52==='undefined'?require('./nav-geometry52.js'):NavGeometry52;
 const compiled=new Map(), steps=[[1,0],[-1,0],[0,1],[0,-1]];
 function line(a,x,fallback){
  if(!a)return fallback;
  if(x<=a[0])return a[1];
  for(let i=2;i<a.length;i+=2)if(x<=a[i])return a[i-1]+(a[i+1]-a[i-1])*(x-a[i-2])/(a[i]-a[i-2]);
  return a.at(-1);
 }
 function inside(a,x,y){
  let hit=false;
  for(let i=0,j=a.length-2;i<a.length;j=i,i+=2){
   const v=a[i+1],w=a[j+1];
   if((v>y)!==(w>y)&&x<(a[j]-a[i])*(y-v)/(w-v)+a[i])hit=!hit;
  }
  return hit;
 }
 function contains(zone,x,y){
  if(typeof House74!=='undefined'&&House74.active(zone))
   return House74.ground(zone,x*House74.layout.w/100,y*House74.layout.h/100);
  const edge=art.back[zone];if(!edge)return false;
  return x>=edge[0]&&x<=edge.at(-2)&&y>=line(edge,x,0)&&y<=line(art.front[zone],x,96.8)&&!(art.holes[zone]||[]).some(a=>inside(a,x,y));
 }
 function at(zone,d,x,y){
  const u=(d.ox+(x-y)*d.dx)/d.w*100,v=(d.oy+(x+y)*d.dy)/d.h*100;
  return contains(zone,u,v)&&contains(zone,u-.34,v)&&contains(zone,u+.34,v)&&contains(zone,u,v+.24)&&contains(zone,u,v-.24);
 }
 function cell(zone,d,x,y){
  if(!Number.isInteger(x)||!Number.isInteger(y))return false;
  if(!compiled.has(zone))compiled.set(zone,new Map());
  const m=compiled.get(zone),k=x+','+y;
  if(!m.has(k))m.set(k,at(zone,d,x,y));
  return m.get(k);
 }
 function edge(zone,d,x,y,u,v){
  if(Math.abs(x-u)>1||Math.abs(y-v)>1||!cell(zone,d,u,v))return false;
  // No cutting across a wall tip, fence corner or a gap between tiles.
  return [.25,.5,.75].every(f=>at(zone,d,x+(u-x)*f,y+(v-y)*f));
 }
 function bind(zone,ps){
  const p=art.portals[zone];if(!p)return ps;
  const [a,[x,y],ax,width,top,bottom]=p;
  return ps.map(o=>o.a!==a?o:{...o,x,y,cells:[[x+1,y],[x,y+1]],portal52:[ax,width,top,bottom],light46:true});
 }
 function clip(g,zone,d){
  if(typeof House74!=='undefined'&&House74.active(zone)){House74.trace(g,zone);g.clip();return;}
  const upper=art.back[zone];if(!upper)return;
  const min=upper[0],max=upper.at(-2),lower=art.front[zone],xgrid=[min,...Array.from({length:97},(_,i)=>i+1).filter(x=>x>min&&x<max),max];
  const plot=(x,y)=>g.lineTo(x*d.w/100,y*d.h/100);
  g.beginPath();g.moveTo(min*d.w/100,upper[1]*d.h/100);
  for(const x of xgrid)plot(x,line(upper,x,0));
  for(const x of xgrid.reverse())plot(x,line(lower,x,96.8));
  g.closePath();
  for(const a of art.holes[zone]||[]){
   g.moveTo(a[0]*d.w/100,a[1]*d.h/100);
   for(let i=2;i<a.length;i+=2)plot(a[i],a[i+1]);
   g.closePath();
  }
  g.clip('evenodd');
 }
 function light(g,d,zone,p,cells,active){
  if(!cells.length)return;
  const [x,y]=Gates23.middle(zone,cells);
  const w=Math.min(d.w*.11,d.dx*(cells.length>2?1.57:1.28));
  g.save();g.translate(x,y);g.scale(1,.4);g.globalCompositeOperation='screen';
  const pool=g.createRadialGradient(0,-3,w*.09,0,-3,w);
  pool.addColorStop(0,active?'#9ae6b0d1':'#93d9aba6');
  pool.addColorStop(.49,active?'#73c69699':'#63ab8874');
  pool.addColorStop(1,'#4e8d7300');g.fillStyle=pool;g.fillRect(-w,-w-3,w*2,w*2);g.restore();
 }
 function doorHit(d,p,x,y){
  if(!p.portal52)return false;
  const [u,w,top,bottom]=p.portal52,px=x/d.w*100,py=y/d.h*100;
  return Math.abs(px-u)<=w&&py>=top&&py<=bottom;
 }
 function nearest(x,y,b,accept){
  const sx=Number.isFinite(x)?x:2,sy=Number.isFinite(y)?y:4;
  let best=null,score=Infinity;
  for(let j=b.minY;j<=b.maxY;j++)for(let i=b.minX;i<=b.maxX;i++){
   const q=(i-sx)**2+(j-sy)**2;
   if(q<score&&accept(i,j)){best=[i,j];score=q;}
  }
  return best;
 }
 return Object.freeze({contains,at,cell,edge,bind,clip,light,doorHit,nearest,steps,zones:Object.keys(art.back),portals:art.portals});
})();
if(typeof module==='object'&&module.exports)module.exports=Navigation52;
