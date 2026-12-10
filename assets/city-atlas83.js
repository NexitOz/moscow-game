'use strict';
// View-only atlas math. World coordinates, collision, saves and elapsed travel stay in CityTravel30.
const CityAtlas83=(()=>{
 const clamp=(n,lo,hi)=>Math.min(hi,Math.max(lo,n));
 const finite=(v,f)=>Number.isFinite(v)?v:f;
 const zoomDefault=5.1, zoomMin=2.2,zoomMax=10;
 function crop(world,screen,center=[world[0]/2,world[1]/2],zoom=zoomDefault){
  const [ww,wh]=world, ratio=clamp(screen[0]/screen[1]||1.5,.4,4);
  const height=Math.min(wh,ww/ratio,wh/clamp(finite(zoom,zoomDefault),1,zoomMax));
  const width=height*ratio;
  return [clamp(finite(center[0],ww/2)-width/2,0,Math.max(0,ww-width)),
   clamp(finite(center[1],wh/2)-height/2,0,Math.max(0,wh-height)),width,height];
 }
 function fit(world,screen,points,footer=0){
  if(!points?.length)return null;
  let left=Infinity,top=Infinity,right=-Infinity,bottom=-Infinity;
  for(const p of points){if(!Number.isFinite(p?.[0])||!Number.isFinite(p[1]))continue;
   left=Math.min(left,p[0]);right=Math.max(right,p[0]);top=Math.min(top,p[1]);bottom=Math.max(bottom,p[1]);}
  if(!Number.isFinite(left))return null;
  const ratio=clamp(screen[0]/screen[1]||1.5,.4,4),usable=1-clamp(footer/screen[1],0,.28);
  const height=Math.max(world[1]/zoomDefault,(bottom-top)*1.24/usable+20,((right-left)*1.24+28)/ratio);
  const center=[(left+right)/2,(top+bottom)/2+height*(1-usable)*.30];
  if(height>world[1]||height*ratio>world[0])return [0,0,...world];
  return crop(world,screen,center,world[1]/height);
 }
 function follow(box,pos){
  const [x,y,w,h]=box;
  const cx=x+w*.5,cy=y+h*.5,px=pos[0]-cx,py=pos[1]-cy;
  const sx=Math.max(0,Math.abs(px)-w*.155),sy=Math.max(0,Math.abs(py)-h*.13);
  if(sx<.02&&sy<.02)return null;
  return [cx+Math.sign(px)*sx*.38,cy+Math.sign(py)*sy*.38];
 }
 function metrics(box,screen){
  const z=Math.min(screen[0]/box[2],screen[1]/box[3])||1;
  return {z,toScreen:p=>[(p[0]-box[0])*z+(screen[0]-box[2]*z)/2,(p[1]-box[1])*z+(screen[1]-box[3]*z)/2]};
 }
 function hit(candidates,x,y,limit=20){
  let best=null, dist=limit;
  for(const p of candidates){
   if(!p||p.hidden)continue;
   const d=Math.hypot(p.x-x,p.y-y);
   if(d<dist-1e-8||(Math.abs(d-dist)<1e-8&&p.priority>(best?.priority??0)&&best)){
    best=p;dist=d;
   }
  }
  return best;
 }
 // Group only the zoomed-out entrance layer; grouping never modifies known places.
 function groups(records,z,radius=30){
  const pools=[],r=radius/Math.max(.0001,z);
  for(const item of records){
   const g=pools.find(g=>Math.hypot(g.x-item.x,g.y-item.y)<=r);
   if(g){g.Items.push(item);continue;}
   pools.push({x:item.x,y:item.y,Items:[item]});
  }
  return pools.map(g=>g.Items.length<2?g.Items[0]:{
   id:'cluster83:'+g.Items[0].id,kind:'cluster83',count:g.Items.length,
   x:g.Items.reduce((s,n)=>s+n.x,0)/g.Items.length,y:g.Items.reduce((s,n)=>s+n.y,0)/g.Items.length
  });
 }
 const clash=(a,b)=>a[0]<b[2]&&a[2]>b[0]&&a[1]<b[3]&&a[3]>b[1];
 function names(markers,screen,max=7,blocked=[]){
  const [w,h]=screen,taken=blocked.slice(),out=[];
  for(const p of markers.filter(p=>p.x>=14&&p.x<=w-14&&p.y>=15&&p.y<=h-15)
    .sort((a,b)=>b.priority-a.priority||a.order-b.order)){
   if(out.length>=max)break;
   const width=clamp(p.width||p.text.length*7.6,22,243)+10;
   // Put each label beside its pin with a small quiet margin and allow left/right/below.
   const alternatives=[[p.x+15,p.y-10],[p.x-width-15,p.y-10],[p.x-width*.5,p.y+15],[p.x-width*.5,p.y-37]];
   for(const [x,y] of alternatives){
    const area=[x-3,y-2,x+width+3,y+22];
    if(area[0]<3||area[1]<3||area[2]>w-3||area[3]>h-3||taken.some(b=>clash(area,b)))continue;
    taken.push(area);out.push({id:p.id,x,y,w:width});break;
   }
  }
  return out;
 }
 return Object.freeze({zoomDefault,zoomMin,zoomMax,crop,fit,follow,metrics,hit,names,groups});
})();
if(typeof module==='object'&&module.exports)module.exports=CityAtlas83;
