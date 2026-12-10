'use strict';
const assert=require('node:assert/strict');
const Atlas=require('./assets/city-atlas83.js');
const world=[1500,1008];
for(const screen of [[445,290],[650,347],[870,330],[330,500]]){
 const crop=Atlas.crop(world,screen,[960,319]);
 assert.ok(crop[2]<762&&crop[3]<260);
 assert.ok(Math.abs(crop[2]/crop[3]-screen[0]/screen[1])<1e-8);
 const [x,y,w,h]=Atlas.crop(world,screen,[1499,1007],Atlas.zoomMax);
 assert.ok(x>=0&&y>=0&&Math.abs(x+w-world[0])<1e-8&&Math.abs(y+h-world[1])<1e-8);
 const paths=[[[939,132],[963,318],[740,270]],[[0,0],[1499,1007]],[[941,313],[964,347]],[[1300,958],[1435,999]]];
 for(const p of paths){
  const fit=Atlas.fit(world,screen,p,48);
  for(const [x,y] of p)assert.ok(x>=fit[0]&&x<=fit[0]+fit[2]&&y>=fit[1]&&y<=fit[1]+fit[3]);
  const {toScreen,z}=Atlas.metrics(fit,screen);assert.ok(z>0);
  for(const xy of p)assert.ok(toScreen(xy).every((at,i)=>at>=-1e-8&&at<=screen[i]+1e-8));
 }
 const center=[crop[0]+crop[2]/2,crop[1]+crop[3]/2];
 assert.equal(Atlas.follow(crop,center),null);
 assert.ok(Atlas.follow(crop,[crop[0]+crop[2]*.74,center[1]])[0]>center[0]);
}
const pts=[
 {id:'hidden',x:10,y:15,priority:100,hidden:true},
 {id:'a',x:13,y:14,priority:1},
 {id:'b',x:13,y:14,priority:3}
];
assert.equal(Atlas.hit(pts,10,15).id,'b');
assert.equal(Atlas.hit(pts,10,40),null);
const tests=[{id:'p1',x:100,y:140,priority:10,order:0,text:'Медведково'},{id:'p2',x:104,y:165,priority:3,order:1,text:'ВДНХ'},{id:'p3',x:237,y:48,priority:4,order:2,text:'Комсомольская'}];
const labels=Atlas.names(tests,[300,200],3,[[0,0,180,69]]);
assert.equal(labels[0].id,'p1');assert.ok(labels.every(v=>v.y>=0&&v.x+v.w<=302));
assert.notEqual(labels[0].y,labels[1].y);
console.log('PASS adaptive atlas extent, route fit, screen pixels, edge bounds, following and label priority');
