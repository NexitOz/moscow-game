'use strict';
// Connected strips in floor coordinates. The same cells paint, route and trigger each exit.
const Gates23=(()=>{
 const local={fill:'#62a375',edge:'#abd2a0',ink:'#d9efce'}, world={fill:'#b1793c',edge:'#efbd79',ink:'#ffe7bd'};
 const strips=Object.freeze({
  roadyard:{roadexit:[[12,4],[12,6],[13,5],[13,6]]},railtunnel:{roadexit:[[12,4],[12,6],[13,5],[13,6]]},
  botanic:{'go:vdnh':[[0,7],[0,9],[1,8],[1,9]]},
  square:{map:[[8,0],[8,1],[7,1]]},
  station:{'go:service':[[8,2],[8,3],[7,3]],'go:prospekt':[[8,0],[8,-1],[7,-1]]},
  service:{'go:station':[[-1,4],[-1,5],[0,5]],'go:relay':[[8,3],[8,4],[7,4]]},
  relay:{'go:service':[[-1,4],[-1,5],[0,5]]},
  yard:{map:[[-1,6],[-1,7],[0,7]]},
  prospekt:{'go:station':[[-1,5],[-1,6],[0,4]],'go:post':[[8,1],[8,0]],'go:vdnh':[[8,3],[8,4],[7,4]]},
  post:{'go:prospekt':[[-1,5],[-1,6],[-2,6]]},
  vdnh:{'go:botanic':[[7,-1],[6,-1],[7,-2]],'go:prospekt':[[-1,5],[-1,6],[0,6]],'go:depot':[[8,3],[8,4],[7,4]]},
  depot:{'go:vdnh':[[-1,10],[-2,10],[-1,9],[-2,9]]}
 });
 function cells(zone,gate,valid){
  const pool=[[gate.x,gate.y],...(gate.cells||strips[zone]?.[gate.a]||[])].filter(([x,y])=>valid(x,y));
  // Ignore disconnected outliers instead of showing an island through a blocked wall.
  const out=pool.splice(0,1);
  while(out.length){const i=pool.findIndex(([x,y])=>out.some(([a,b])=>Math.abs(a-x)+Math.abs(b-y)===1));
   if(i<0)break;out.push(...pool.splice(i,1));}
  return out;
 }
 function contains(cells,x,y){return cells.some(([a,b])=>a===x&&b===y);}
 function hull(cells){
  const edges=new Map(),key=p=>p.join(',');
  for(const [x,y] of cells){
   const verts=[[x-.5,y-.5],[x+.5,y-.5],[x+.5,y+.5],[x-.5,y+.5]];
   for(let i=0;i<4;i++){const a=verts[i],b=verts[(i+1)%4],inv=key(b)+'|'+key(a);
    if(edges.has(inv))edges.delete(inv);else edges.set(key(a)+'|'+key(b),[a,b]);}
  }
  const lines=Array.from(edges.values());if(!lines.length)return [];
  const first=lines.shift(),poly=[first[0]],end=key(first[0]);let tip=first[1];
  while(key(tip)!==end){
   const i=lines.findIndex(([s])=>key(s)===key(tip));if(i<0)break;
   poly.push(tip);tip=lines.splice(i,1)[0][1];
  }
  return poly;
 }
 function outline(zone,cells){return hull(cells).map(([x,y])=>Depot22.point(zone,x,y));}
 function middle(zone,cells){
  if(!cells.length)return null;
  let x=0,y=0;cells.forEach(p=>{x+=p[0];y+=p[1]});
  return Depot22.point(zone,x/cells.length,y/cells.length);
 }
 function rounded(g,poly){
  g.beginPath();
  const near=(a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.min(.23,8/Math.hypot(dx,dy));return [a[0]+dx*t,a[1]+dy*t];};
  for(let i=0;i<poly.length;i++){
   const a=poly[i],prev=poly[(i+poly.length-1)%poly.length],next=poly[(i+1)%poly.length];
   const p=near(a,prev),n=near(a,next);if(i===0)g.moveTo(...p);else g.lineTo(...p);g.quadraticCurveTo(...a,...n);
  }
  g.closePath();
 }
 function paint(g,zone,gate,cells,active=false){
  if(!cells.length)return;
  const poly=outline(zone,cells),xs=poly.map(p=>p[0]),ys=poly.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
  const c=gate.kind==='world'?world:local;
  g.save();rounded(g,poly);
  if(gate.light46){
   // Directional threshold light. Route cells still define the one clickable exit;
   // the outer mesh edge is not drawn as a board-game square.
   g.clip();
   const l=g.createLinearGradient(0,y0,0,y1);
   l.addColorStop(0,active?'#b9efabdc':'#8cc99a96');
   l.addColorStop(.58,active?'#9ee3a889':'#70ba8a62');
   l.addColorStop(1,'#55897400');
   g.fillStyle=l;g.fillRect(x0,y0,x1-x0,y1-y0);g.restore();return;
  }
  const gradient=g.createLinearGradient(x0,y0,x1,y1);
  gradient.addColorStop(0,c.fill+(active?'75':'56'));
  gradient.addColorStop(.58,c.fill+(active?'9f':'7a'));
  gradient.addColorStop(1,c.fill+(active?'be':'95'));
  g.fillStyle=gradient;g.fill();
  g.lineJoin='round';g.lineWidth=active?2.4:1.75;g.strokeStyle=c.edge+(active?'e5':'ae');g.stroke();
  g.clip();
  // Subtle ground grain, no separate tile edges.
  g.fillStyle=c.ink+'24';
  for(let j=0;j<45;j++){const u=(j*31%97)/97,v=(j*43%97)/97;g.fillRect(x0+(x1-x0)*u,y0+(y1-y0)*v,2+(j%4),.8+(j%2)*.5);}
  g.restore();
 }
 return Object.freeze({cells,contains,middle,outline,paint});
})();
