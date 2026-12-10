'use strict';
// Baked light/geometry for all floors with bounded decoded image residency.
// Tall obstacle silhouettes join the same depth queue as the hero and dog.
const HouseVisual75=(()=>{
 const entries=new Map();
 let current=null,props=null;
 const propKeys=['desk','frame','bottle','food','tools','bowl','med','radio','food-empty','med-empty'];
 function loadProps(){
  if(props)return;
  props=new Image();
  props.onload=()=>{if(typeof requestPaint==='function')requestPaint();};
  props.src='art/house75_props.webp';
 }
 function load(n){
  const id=String(n).padStart(2,'0'), metadata=HouseLayers75[id];
  if(!metadata)return null;
  let e=entries.get(n);
  if(e){entries.delete(n);entries.set(n,e);return e;}
  e={image:new Image(),atlas:new Image(),slices:metadata};
  entries.set(n,e);
  for(const image of [e.image,e.atlas])image.onload=()=>{if(typeof requestPaint==='function')requestPaint();};
  e.image.src='art/house75_'+id+'.webp';
  e.atlas.src='art/house75_'+id+'_layers.webp';
  while(entries.size>3)entries.delete(entries.keys().next().value);
  return e;
 }
 function enter(n){
  if(current===n)return;
  const previous=current;current=n;loadProps();
  if(n===0){load(1);return;}
  if(n<11&&(!previous||previous<=n))load(n+1);
  else if(n>1)load(n-1);
  load(n);
 }
 const forZone=z=>House74.floorNo(z);
 function draw(g,z){
  const n=forZone(z);
  if(!n)return false;
  enter(n);
  const image=entries.get(n)?.image;
  if(!image?.naturalWidth)return false;
  g.imageSmoothingEnabled=true;g.imageSmoothingQuality='medium';
  g.drawImage(image,0,0,House74.layout.w,House74.layout.h);
  return true;
 }
 function occlude(g,z,queue){
  const n=forZone(z),e=entries.get(n);
  if(!e?.image.naturalWidth||!e.atlas.naturalWidth)return;
  for(const [x,y,w,h,left,top,depth] of e.slices){
   queue.push({y:depth,draw:()=>g.drawImage(e.atlas,x,y,w,h,left,top,w,h)});
  }
 }
 function stairs(g,z,gate,cells,active){
  const f=forZone(z);
  if(!f||!entries.get(f)?.image.naturalWidth||!gate.stair74||!cells.length)return false;
  const polygon=Gates23.outline(z,cells);
  const [u,v]=House74.point(gate.x+(gate.stair74==='up'?.31:0),gate.y+(gate.stair74==='down'?.40:0));
  g.save();
  g.beginPath();polygon.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.clip();
  g.translate(u,v);g.rotate(gate.stair74==='up'?.32:-.32);g.scale(1,.51);
  const r=active?64:59,light=g.createRadialGradient(0,0,2,0,0,r);
  light.addColorStop(0,active?'#baed9ed8':'#a7d4919e');
  light.addColorStop(.42,active?'#98c99396':'#8cba7a53');
  light.addColorStop(1,'#73bc7600');
  g.fillStyle=light;g.fillRect(-r,-r,r*2,r*2);g.restore();
  return true;
 }
 function prop(g,z,p,taken){
  if(!forZone(z)||!props?.naturalWidth)return false;
  const k=p.prop??p.kind;
  if(taken&&k==='bottle')return true;
  const i=propKeys.indexOf(taken&&(k==='food'||k==='med')?k+'-empty':k);
  if(i<0)return false;
  const [u,v]=House74.point(p.x,p.y);
  const x=i%5*132,y=Math.floor(i/5)*148;
  Visuals.soft(g,u+2,v+2,k==='radio'?29:19,k==='radio'?8:5,'#14181398');
  g.drawImage(props,x,y,132,148,u-66,v-115,132,148);
  return true;
 }
 function ready(z){const e=entries.get(forZone(z));return !!(e?.image.naturalWidth&&e.atlas.naturalWidth);}
 return Object.freeze({draw,occlude,stairs,prop,ready,warm:()=>enter(0)});
})();
