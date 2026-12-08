'use strict';
// Light is laid on the same isometric floor as the walkable exit tile.
const GateLight=(()=>{
 const local={beam:'#83cfaa',hi:'#c6f7d1',dim:'#76af8e',lens:'#d8ffe1'};
 const city={beam:'#c8833d',hi:'#ffd497',dim:'#c08c50',lens:'#ffe0ad'};
 const rail={beam:'#70a9c2',hi:'#bcf1ff',dim:'#699aac',lens:'#d5faff'};
 function at(gate){
  const axis=gate.axis||(gate.x===0||gate.x===7?'x':'y');
  const iso=(x,y)=>[518+(x-y)*49,277+(x+y)*22];
  const [baseX,baseY]=iso(gate.x,gate.y),x=gate.lx??baseX,y=gate.ly??baseY,outside=(axis==='x'?gate.x:gate.y)===0?-1:1;
  const dir=axis==='x'?outside:-outside,slant=outside;
  return {x,y,dir,slant,kind:gate.a==='map'?'city':gate.rail?'rail':'local'};
 }
 function shape(g,pts,fill,edge,width=.6){
  g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();
  if(fill){g.fillStyle=fill;g.fill();}
  if(edge){g.strokeStyle=edge;g.lineWidth=width;g.stroke();}
 }
 function paint(g,gate,now,selected=false,reduced=false){
  const a=at(gate),c=a.kind==='city'?city:a.kind==='rail'?rail:local,pulse=reduced?1:.92+.08*Math.sin(now/585+gate.x+gate.y);
  const sx=a.dir,sy=a.slant;
  const to=(u,v)=>[a.x+sx*(u*.96-v*.91),a.y+sy*(u*.43+v*.45)];
  const slab=(u0,u1,v0,v1,fill,edge,width)=>shape(g,[to(u0,v0),to(u1,v0),to(u1,v1),to(u0,v1)],fill,edge,width);
  g.save();
  // Spill is translucent and aligned with the floor, not a floating icon.
  Visuals.soft(g,a.x-sx*6,a.y-sy*4,50,24,c.beam+(selected?'72':'4c'));
  g.globalAlpha=pulse;
  slab(-38,6,-23,23,c.beam+'23');
  const ticks=[[-27,-23,16],[-16,-12,20],[-5,0,23]];
  for(const [u,v,w] of ticks)slab(u,v,-w,w,c.beam+(selected?'80':'5c'),c.hi+(selected?'f6':'b9'),selected?.9:.65);
  // Shallow flush light channels at the actual threshold.
  slab(6,12,-23,23,'#211f18e0',c.dim+'cf',.75);
  slab(7.5,9.5,-19,19,c.hi+'e5',c.lens+'c1',.5);
  for(const d of [-1,1])slab(4.5,13,d*22-1.6,d*22+1.6,c.lens+'d9');
  g.restore();
 }
 return Object.freeze({at,paint});
})();
