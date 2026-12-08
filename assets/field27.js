'use strict';
// Hand-calibrated passable ground on the two original background plates.
const Field27=Object.freeze((()=>{
 const dry=Object.freeze({cols:18,rows:13,w:1600,h:900,ox:652,oy:346,dx:50,dy:24,mini:[10,245,1580,645]});
 const wet=Babush27.layout;
 const layout=z=>z==='sviblovo'?dry:wet;
 const active=z=>z==='sviblovo'||z==='babush';
 const bounds=()=>({minX:-13,maxX:25,minY:-15,maxY:23});
 const wetPoly=[[45,600],[180,546],[468,490],[643,506],[835,382],[865,348],[1140,276],[1440,152],[1450,323],[1370,377],[1444,407],[1434,448],[1276,488],[1206,487],[1108,643],[1274,702],[1236,798],[1092,875],[563,875],[632,753],[335,757],[124,691]];
 const dryPoly=[[34,628],[267,553],[350,511],[452,500],[550,480],[682,454],[692,508],[808,511],[940,447],[1030,374],[1108,323],[1155,302],[1290,231],[1404,218],[1414,245],[1370,386],[1310,434],[1254,543],[1181,625],[1150,770],[1195,812],[1294,875],[405,877],[275,804],[162,728]];
 const marks={
  sviblovo:{marta:[1,8],ledger:[5,4],winch:[9,-3]},
  babush:{trace:[4,7],contact:[6,-3],bypass:[4,-1],archive:[8,-6]}
 };
 const gates={
  sviblovo:[{a:'go:botanic',x:2,y:11,n:'К Ботаническому саду',kind:'local',rail:true,cells:[[2,10],[1,11],[1,12],[2,12]]},{a:'go:babush',x:7,y:-7,n:'К Бабушкинской',kind:'local',rail:true,cells:[[7,-6],[8,-6],[8,-7],[6,-7]]}],
  babush:[{a:'go:sviblovo',x:2,y:10,n:'К Свиблову',kind:'local',rail:true,cells:[[2,9],[3,9],[3,10],[2,11]]}]
 };
 const spawn={'sviblovo:botanic':[3,11],'sviblovo:babush':[7,-4],'babush:sviblovo':[3,8],'botanic:sviblovo':[11,2]};
 const obstacles={
  sviblovo:[{x:6,y:6,kind:'cover'},{x:7,y:5,kind:'cover'}],
  babush:[{x:4,y:3,kind:'cover'},{x:5,y:2,kind:'solid'},{x:4,y:2,kind:'cover'},{x:7,y:-4,kind:'cover'}]
 };
 const invariant=(z,x,y)=>z==='sviblovo'?!(x===marks.sviblovo.marta[0]&&y===marks.sviblovo.marta[1]):true;
 function inPoly(x,y,p){
  let inside=false;
  for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,b]=p[i],[c,d]=p[j];if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)inside=!inside;}
  return inside;
 }
 function floor(z,x,y){
  const l=layout(z),px=l.ox+(x-y)*l.dx,py=l.oy+(x+y)*l.dy,p=z==='sviblovo'?dryPoly:wetPoly;
  return invariant(z,x,y)&&[[0,0],[11,0],[-11,0],[0,6],[0,-6]].every(([dx,dy])=>inPoly(px+dx,py+dy,p));
 }
 const raw=z=>z==='sviblovo'?Sviblovo27.locs(marks.sviblovo):Babush27.locate(marks.babush);
 const isIds=(z,id)=>z==='sviblovo'?Object.prototype.hasOwnProperty.call(Sviblovo27.actions,id):z==='babush'&&Babush27.ids.includes(id);
 const clean=z=>z==='sviblovo'?Sviblovo27:Babush27;
 return {active,layout,bounds,floor,marks,gates,spawn,obstacles,raw,isIds,clean};
})());
