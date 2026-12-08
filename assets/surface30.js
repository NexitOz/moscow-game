'use strict';
// Each authored street exit has a real local floor followed by a separate station load.
const Surface30=Object.freeze((()=>{
 const standard=p=>p.surface==='surface'+p.zone;
 const ids=Entrances30.list.filter(standard).map(x=>x.surface);
 const active=z=>ids.includes(z);
 const layout=Object.freeze({w:1440,h:840,cols:13,rows:10,ox:652,oy:300,dx:49,dy:22});
 const topo={sokol41:[9,22],redgate:[6,12],redvillage:[7,11],prospekt:[2,6],vdnh:[2,6],botanic:[6,9],sviblovo:[5,9],babush:[4,10],medved:[3,8],rizh:[3,8],sukha:[3,8],turg34:[4,16]};
 const descents={
  surfacesokol41:[7,3],surfaceredgate:[5,4],surfaceredvillage:[5,3],surfaceprospekt:[7,2],surfacevdnh:[7,1],surfacebotanic:[5,0],surfacesviblovo:[7,2],surfacebabush:[7,0],surfacemedved:[8,2],surfacerizh:[7,-1],surfacesukha:[10,1],surfaceturg34:[10,1]
 };
 const spawnAt=[3,8],bounds=()=>({minX:-9,maxX:21,minY:-8,maxY:18});
 const point=(x,y)=>[layout.ox+(x-y)*layout.dx,layout.oy+(x+y)*layout.dy];
 function floor(zone,x,y){
  const [u,v]=point(x,y);
  const lip=zone==='surfacebotanic'?476-.13*u:zone==='surfacebabush'?475-.06*u:479-.075*u;
  return u>=36&&u<=1402&&v>=lip&&v<=806;
 }
 function gates(surface){
  const p=Entrances30.bySurface(surface),[x,y]=descents[surface];
  return [{a:'go:'+p.zone,x,y,n:'М • Спуститься',kind:'local',cells:[[x-1,y],[x,y+1],[x-1,y+1]]},
   {a:'citymap',x:2,y:9,n:'На карту Москвы',kind:'world',cells:[[2,8],[1,9],[2,10],[3,9],[3,10]]}];
 }
 function ascent(zone){
  const p=Entrances30.byZone(zone),v=topo[zone];
  if(!p||!v)return [];
  const [x,y]=v;
  return [{a:'go:'+p.surface,x,y,n:'На поверхность',kind:'local',cells:[[x-1,y],[x+1,y],[x,y-1]]}];
 }
 // Spawn beside the green descending strip, never inside it.
 const closer={sokol41:[11,22],redgate:[7,11],redvillage:[8,10],prospekt:[2,4],vdnh:[2,4],botanic:[6,7],sviblovo:[5,7],babush:[4,8],medved:[3,6],rizh:[3,6],sukha:[3,6],turg34:[5,15]};
 const spawns=Object.fromEntries(Entrances30.list.filter(standard).flatMap(p=>[[p.surface+':citymap',spawnAt],[p.surface+':'+p.zone,[6,5]],[p.zone+':'+p.surface,closer[p.zone]]]));
 const byZone=z=>Entrances30.byZone(z),bySurface=z=>Entrances30.bySurface(z);
 return {ids,active,layout,bounds,floor,gates,ascent,point,spawns,byZone,bySurface};
})());
