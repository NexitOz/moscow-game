'use strict';
const assert=require('node:assert/strict');
const W=require(require('node:path').resolve(process.env.ASSET_ROOT||'assets','kursk-world50.js'));
const key=(x,y)=>x+','+y, dirs=[[1,0],[-1,0],[0,1],[0,-1]];
const radius=(p)=>dirs.map(([a,b])=>[p.x+a,p.y+b]);
function search(zone,start,blocked){
 const q=[start],seen=new Set(q.map(p=>key(...p)));
 for(let i=0;i<q.length;i++)for(const [a,b] of dirs){
  const u=q[i][0]+a,v=q[i][1]+b,k=key(u,v);
  if(seen.has(k)||blocked.has(k)||!W.floor(zone,u,v))continue;
  seen.add(k);q.push([u,v]);
 }return seen;
}
assert.equal(W.portal.id,'5.71');assert.equal(W.portal.surface,W.street);
for(const z of W.ids){
 const gates=W.gates[z], people=W.points[z].filter(p=>['ks50-broker','ks50-dispatcher','ks50-medic','ks50-loader'].includes(p.a));
 const blockingPeople=new Set(people.map(p=>key(p.x,p.y)));
 const mappedGates=gates.map(g=>[[g.x,g.y],...g.cells]);
 for(let i=0;i<gates.length;i++){
  const g=gates[i],cs=mappedGates[i];
  assert.ok(g.light46&&cs.length>=3, 'physical strip lights');
  for(const xy of cs){assert.ok(W.floor(z,...xy),z+' gate tile');assert.ok(!blockingPeople.has(key(...xy)));}
  if(g.a.startsWith('go:')){
   const dest=g.a.slice(3);
   const destWorld=W.active(dest)?W:require(require('node:path').resolve(process.env.ASSET_ROOT||'assets','tag-world51.js'));
   assert.ok(destWorld.gates[dest].some(v=>v.a==='go:'+z),'paired physical portals');
   assert.ok(destWorld.floor(dest,...destWorld.spawn[dest+':'+z]));
  }
 }
 for(const [id,p] of Object.entries(W.spawn)){
  if(!id.startsWith(z+':'))continue;
  assert.ok(W.floor(z,...p));assert.ok(!mappedGates.flat().some(a=>key(...a)===key(...p)),'spawn not on exit');
  for(let i=0;i<gates.length;i++){
   // In free movement the navigation agent avoids unrelated exits.
   const blocked=new Set([...blockingPeople,...mappedGates.filter((_,idx)=>idx!==i).flat().map(xy=>key(...xy))]);
   assert.ok(mappedGates[i].some(xy=>search(z,p,blocked).has(key(...xy))),id+' physically reaches '+gates[i].a);
  }
  const unseen=new Set([...blockingPeople,...mappedGates.flat().map(xy=>key(...xy))]),reachable=search(z,p,unseen);
  assert.ok(reachable.size>=155,z+' broad connected floor, n='+reachable.size);
  for(const o of W.points[z]){
   assert.ok(W.floor(z,o.x,o.y),o.a+' sits on floor');
   assert.ok(radius(o).some(xy=>reachable.has(key(...xy))),o.a+' reachable for interaction');
   assert.equal(W.at(o.a).zone,z);
  }
  for(const xy of W.eventSites[z]){
   assert.ok(!unseen.has(key(...xy))&&W.floor(z,...xy));
   assert.ok(radius({x:xy[0],y:xy[1]}).some(a=>reachable.has(key(...a))));
   assert.ok(!W.points[z].some(p=>key(p.x,p.y)===key(...xy)));
  }
 }
 for(const o of W.obstacles[z])assert.ok(!W.floor(z,o.x,o.y),'no walking through '+o.kind);
 assert.ok(!W.floor(z,-5,-5)&&!W.floor(z,29,25));
}
assert.deepEqual(W.point(-1,12),[336,790]);
console.log('PASS KurskWorld50: three large connected floors, art projection, blocking scenery, traversable physical gates, reciprocal spawns, interchapter transfer, NPCs and night-event spots.');
