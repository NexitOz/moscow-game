'use strict';
// Fictional grid-game abstractions. Values are tuning knobs, not real equipment data.
const Tactics=(()=>{
 const range=6;
 const modifiers=Object.freeze({cover:25,rangeStep:9,crouchAim:8,crouchDefense:10,minimum:8,maximum:95});
 const key=(x,y)=>x+','+y;
 const pairs=[[-1,0],[1,0],[0,-1],[0,1]];
 const point=p=>p&&Number.isInteger(p.x)&&Number.isInteger(p.y);
 const distance=(a,b)=>Math.abs(a.x-b.x)+Math.abs(a.y-b.y);
 function tile(from,to,terrain=[]){
  if(!point(from)||!point(to))return {distance:Infinity,blocked:true,cover:false};
  const cells=new Map();
  for(const t of terrain||[]){
   if(!point(t)||t.kind!=='solid'&&t.kind!=='cover')continue;
   const k=key(t.x,t.y);if(cells.get(k)!=='solid')cells.set(k,t.kind);
  }
  const solid=(x,y)=>cells.get(key(x,y))==='solid';
  const d=distance(from,to);
  if(solid(from.x,from.y)||solid(to.x,to.y))return {distance:d,blocked:true,cover:false};
  // Walk the exact line between tile centers. At a shared corner, one wall may
  // graze the line; two touching walls close it. The rule is symmetric.
  let {x,y}=from;
  const dx=to.x-x,dy=to.y-y,sx=Math.sign(dx),sy=Math.sign(dy),a=Math.abs(dx),b=Math.abs(dy);
  let i=0,j=0;
  while(i<a||j<b){
   const tx=i<a?(2*i+1)*b:Infinity,ty=j<b?(2*j+1)*a:Infinity;
   if(tx===ty){
    if(solid(x+sx,y)&&solid(x,y+sy))return {distance:d,blocked:true,cover:false};
    x+=sx;y+=sy;i++;j++;
   }else if(tx<ty){x+=sx;i++;}
   else{y+=sy;j++;}
   if(solid(x,y))return {distance:d,blocked:true,cover:false};
  }
  // An adjacent half-cover object on the facing side protects the defender.
  // Position behind them or to the side of a cardinal shot does not protect.
  const cover=d>1&&pairs.some(([u,v])=>
   (from.x-to.x)*u+(from.y-to.y)*v>0&&cells.get(key(to.x+u,to.y+v))==='cover');
  return {distance:d,blocked:false,cover};
 }
 function shot(base,line,stance='stand',defenderStance='stand'){
  if(!Number.isFinite(base)||base<=0||!line||line.blocked||!Number.isFinite(line.distance)||line.distance<1||line.distance>range)return 0;
  const m=modifiers;
  const n=base-Math.max(0,line.distance-1)*m.rangeStep-Number(!!line.cover)*m.cover
     +(stance==='crouch'?m.crouchAim:0)-(defenderStance==='crouch'?m.crouchDefense:0);
  return Math.max(m.minimum,Math.min(m.maximum,Math.round(n)));
 }
 function moveCost(stance){return stance==='crouch'?2:1;}
 function chooseStep(from,target,availableCells,terrain=[]){
  if(!point(from)||!point(target)||!Array.isArray(availableCells))return null;
  const blockedTiles=new Set((terrain||[]).filter(t=>point(t)&&t.kind==='solid').map(t=>key(t.x,t.y)));
  const score=p=>{
   const outgoing=tile(p,target,terrain), incoming=tile(target,p,terrain);
   // Prefer actionable shots, protection and a readable medium duel range.
   // Where no shot is possible, approach to try to find one on a later move.
   const chance=shot(73,outgoing);
   return (chance?70+chance*.7:0)+(incoming.cover?26:0)-(incoming.blocked?1:0)-Math.abs(outgoing.distance-(chance?3:2))*7;
  };
  const cur=score(from);
  const candidates=availableCells.map(v=>Array.isArray(v)?{x:v[0],y:v[1]}:v)
   .filter(v=>point(v)&&distance(from,v)===1&&distance(v,target)>0&&!blockedTiles.has(key(v.x,v.y)))
   .map(({x,y})=>({x,y,score:score({x,y})}))
   .sort((a,b)=>b.score-a.score||a.y-b.y||a.x-b.x);
  const best=candidates[0];
  return best&&best.score>cur?{x:best.x,y:best.y}:null;
 }
 return Object.freeze({range,modifiers,tile,shot,moveCost,chooseStep});
})();
