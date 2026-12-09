'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const L=require('./assets/locomotion53.js'),K=require('./assets/leg-rig62.js'),F=require('./assets/facing57.js');
const inert=()=>({drawImage(){}});
const document={createElement(){return {width:0,height:0,dataset:{},getContext:inert};}};
const ctx={document,HTMLImageElement:class {}};vm.createContext(ctx);
vm.runInContext(fs.readFileSync(process.env.UPPER_SOURCE||'assets/upper59.js','utf8')+';globalThis.U=Upper59;',ctx);
const U=ctx.U,arms=[
 {s:[30,78],e:[18,141],w:[24,193]},
 {s:[108,86],e:[116,126],w:[119,165]}
];
let cases=0;
for(let octant=0;octant<8;octant++){
 const yaw=octant*Math.PI/4+.19,bearing=F.view(yaw),front=[Math.cos(yaw),Math.sin(yaw)];
 const rail=L.path([0,0],[[front[0]*500,front[1]*500]],(x,y)=>[x,y*.56],'run');
 for(const d of [143,164,185,206]){
  const pose=L.stance(rail,d,'run',false,1);pose.speed=169;
  const root=L.sample(rail,d).xy;
  const m=K.solve({x:root[0],y:root[1],h:109,pose,heading:{a:yaw}});
  const nearLeg=m.feet.reduce((a,b)=>a.hip[1]>b.hip[1]?a:b).i;
  const nearSleeve=bearing.rear?1:0;
  const motion={physicalLegIndices:true,arms:[{angle:.23,bend:0,depthY:0},{angle:-.31,bend:0,depthY:0}]};
  const result=U.joints({arms,h:340},motion,bearing,bearing.direction);
  assert.ok(Math.abs(result[nearSleeve].angle-motion.arms[nearLeg].angle)<1e-10,
   `near sleeve is driven by the other leg: yaw=${yaw}, nearLeg=${nearLeg}, sleeve=${nearSleeve}`);
  cases++;
 }
}
const translations=[];
const paint={save(){},restore(){},translate(...v){translations.push(v);},rotate(){},scale(){},drawImage(){}};
const h=340,top=265;
const rig={w:128,h,top,arms:[null,null],mask:{},cores:new WeakMap()};
const motion={weight:{activity:1},arms:[],chest:.10,forward:.04,width:1,head:0,pelvisPivotY:h*.556};
U.paint(paint,rig,{width:128,height:h},{motion,bearing:F.view(.66),flip:1});
assert.equal(translations[0][1],h*.556,'torso rotates around the coat cut instead of the pelvis');
assert.notEqual(translations[0][1],top);
console.log(`PASS ${cases} visible sleeve/physical leg bindings in eight bearings; long-coat rotation uses the projected pelvis.`);
