'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs');
const H=require('./assets/house74.js'),N=require('./assets/navigation52.js');
const surfaceLayout={w:1440,h:840,ox:652,oy:300,dx:49,dy:22};
const standableSurface=[[10,0],[9,0],[10,1],H.spawn[H.street+':'+H.ids[0]]];
for(const p of standableSurface)assert(N.cell(H.street,surfaceLayout,...p), 'surface portal or return spawn blocked: '+p);
const existingSurfaceGate=new Set([[7,2],[6,2],[7,3],[6,3],[2,9],[2,8],[1,9],[2,10],[3,9],[3,10]].map(p=>p.join(',')));
assert(standableSurface.every(p=>!existingSurfaceGate.has(p.join(','))));
assert.equal(H.ids.length,11);assert.equal(new Set(H.ids).size,11);
const world=fs.readFileSync('./assets/world.js','utf8');
assert(world.includes("...Surface30.gates('surfacesviblovo'),House74.surfaceGate"));
assert(world.includes('...House74.gates,')&&world.includes('...House74.spawn,'));
const marked=new Set();
for(const [i,z] of H.ids.entries()){
 const s={zone:z};assert.equal(H.floorNo(z),i+1);
 assert.equal(H.gates[z].length,i===10?1:2);
 assert.equal(H.enter(s).first,true);assert.equal(H.enter(s).first,false);
 assert(H.en[H.info[z].name]&&H.en[H.info[z].blurb]);
 const obstacles=new Set(H.obstacles[z].map(p=>p.x+','+p.y));
 const stand=([x,y])=>H.floor(z,x,y)&&!obstacles.has(x+','+y);
 const visited=new Set(),access=(from,to)=>{
  const queue=[from],seen=new Set([from.join(',')]);
  for(let i=0;i<queue.length;i++){
   const [x,y]=queue[i];if(x===to[0]&&y===to[1])return true;
   for(const [u,v] of N.steps){
    const c=[x+u,y+v],sig=c.join(',');
    if(!seen.has(sig)&&stand(c)){seen.add(sig);queue.push(c);}
   }
  }
  return false;
 };
 const fromBelow=H.spawn[z+':'+(H.ids[i-1]??H.street)];
 const fromAbove=H.spawn[z+':'+H.ids[i+1]];
 assert(stand(fromBelow));
 if(fromAbove)assert(stand(fromAbove));
 for(const gate of H.gates[z]){
  assert(H.en[gate.n],'missing translated gate '+gate.n);
  assert(stand([gate.x,gate.y])&&gate.cells.every(stand));
  assert(access(fromBelow,[gate.x,gate.y]));
  if(fromAbove)assert(access(fromAbove,[gate.x,gate.y]));
  assert(![[gate.x,gate.y],...gate.cells].some(p=>p.join(',')===fromBelow.join(',')||p.join(',')===fromAbove?.join(',')),'recursive spawn-trigger');
 }
 const [poi]=H.points(s);
 assert(poi&&stand([poi.x,poi.y]));
 assert(access(fromBelow,[poi.x,poi.y]));
 if(fromAbove)assert(access(fromAbove,[poi.x,poi.y]));
 assert(!marked.has(poi.a));marked.add(poi.a);
 assert(H.en[poi.n]&&H.en[poi.log]);
 const north=H.point(0,0),outside=H.point(-.5,0);
 assert(H.ground(z,...north)&&!H.ground(z,...outside));
 const first=H.inspect(s,poi.a),second=H.inspect(s,poi.a);
 assert(first?.log&&first.en&&second?.log);
 if(first.supplies){assert(!second.supplies);const loaded=JSON.parse(JSON.stringify(s));assert(!H.inspect(loaded,poi.a).supplies);}
}
const food={zone:'house74-04'};
assert.deepEqual(H.inspect(food,'house74-food').supplies,{houndfood:1});
assert.deepEqual(H.points({zone:'house74-07',hound74:{recruited:true}}),[]);
assert.deepEqual(H.points({zone:'house74-09',house74:{foeDown:true}}),[]);
const late={zone:'house74-11'};
assert.equal(H.inspect(late,'house74-jaw-note').quest,'jaw-lead');assert(late.house74.jawLead);
assert.equal(H.inspect(late,'house74-jaw-note').supplies,undefined);
console.log('PASS: all 11 floors have interoperable bidirectional stairs, legal spawn positions, reachable unique translated interactions, persistent one-time loot, and only a future bio-jaw clue.');
