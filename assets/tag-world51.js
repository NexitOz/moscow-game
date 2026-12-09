'use strict';
// Fictional 2041 district geometry. Only the atlas pin is tied to the real
// station. Gates and corridors below are original game spaces, not real access.
const TagWorld51=(()=>{
 const street='tag51-street',hall='tag51-hall',vent='tag51-vent',kursk='kursk50-hall';
 const ids=Object.freeze([street,hall,vent]),active=z=>ids.includes(z);
 const info={
  [street]:{name:'Таганская площадь',tag:'ТАГАНСКАЯ / ПЛОЩАДЬ',blurb:'На площади слышно, как ветер шевелит старую афишу. У тёплого фонаря ждут вестей снизу.',actions:[]},
  [hall]:{name:'Таганская',tag:'КОЛЬЦЕВАЯ / 5.76',blurb:'Под кремовыми сводами дежурные прислушиваются к пустой частоте. У бокового прохода пахнет сыростью.',actions:[]},
  [vent]:{name:'Пост вентиляции',tag:'ТАГАНСКАЯ / ПОСТ',blurb:'Под ногами вода, над трубами гудит старая сменная линия. Центральный проход открыт; сбоку можно добраться до поста без боя.',actions:[]}
 };
 const portal=Object.freeze({id:'5.76',zone:hall,surface:street,art:street,label:'Таганская · Кольцевая',landmark:'Таганская площадь',lead:'У старой площади ищи освещённый вестибюль Кольцевой.',blocked:'Вестибюль Таганской закрыт.',lat:55.742396,lng:37.653334});
 const layout=Object.freeze({w:1920,h:1104,ox:960,oy:548,dx:48,dy:22,cols:24,rows:24});
 const bounds=()=>({minX:-10,maxX:26,minY:-10,maxY:26});
 const point=(x,y)=>[layout.ox+(x-y)*layout.dx,layout.oy+(x+y)*layout.dy];
 const gate=(a,x,y,n,cells,opts={})=>({a,x,y,n,kind:'local',light46:true,cells,...opts});
 const gates={
  [street]:[
   gate('citymap',1,13,'К карте Москвы',[[1,12],[2,13],[1,14]],{kind:'world'}),
   gate('go:'+hall,9,-2,'Спуск на Кольцевую',[[9,-1],[10,-2],[10,-1]])],
  [hall]:[
   gate('go:'+street,2,2,'На площадь',[[3,2],[2,3],[3,3]]),
   gate('go:'+kursk,0,12,'На Курскую',[[0,11],[1,12],[1,11]]),
   gate('go:'+vent,12,0,'Пост вентиляции',[[11,0],[12,1],[11,1]])],
  [vent]:[
   gate('go:'+hall,1,13,'На Таганскую',[[1,12],[2,13],[2,12]])]
 };
 const spawn={
  [street+':citymap']:[3,12], [street+':'+hall]:[8,1],
  [hall+':'+street]:[4,4], [hall+':'+kursk]:[2,10], [hall+':'+vent]:[10,2],
  [vent+':'+hall]:[3,11]
 };
 const locator=(a,x,y,n)=>({a,x,y,n});
 const points={
  [street]:[locator('tg51-notice',4,7,'Афиша смены'),locator('tg51-tags',10,7,'Сменные отметки'),locator('tg51-courier',6,8,'Рита, курьер')],
  [hall]:[locator('tg51-caretaker',7,6,'Зоя, архивист')],
  [vent]:[locator('tg51-mechanic',6,10,'Савва, механик'),locator('tg51-recorder',10,6,'Ведомость эфира'),locator('tg51-battery',4,9,'Чужой аккумулятор'),locator('tg51-hazard',9,3,'Глухой контур')]
 };
 const eventSites=Object.freeze({
  [street]:[[3,8],[6,4],[12,5]],
  [hall]:[[3,9],[7,4],[10,7]],
  [vent]:[[4,7],[7,9],[12,4]]
 });
 const locations=new Map(Object.entries(points).flatMap(([zone,loc])=>loc.map(p=>[p.a,{...p,zone}]))),at=id=>locations.get(id)||null;
 const cells=(p,kind='solid')=>p.map(([x,y])=>({x,y,kind}));
 const obstacles={
  [street]:[...cells([[1,4],[2,4],[12,2],[13,3]]),...cells([[7,11],[8,11]],'cover')],
  [hall]:[...cells([[0,7],[1,7],[8,1],[13,5]]),...cells([[5,11],[6,11]],'cover')],
  [vent]:[...cells([[0,8],[2,6],[12,6],[13,7]]),...cells([[4,12],[5,12],[9,4],[9,5]],'cover')]
 };
 const outlines={
  [street]:[[220,738],[366,651],[667,602],[1012,584],[1428,623],[1698,667],[1795,747],[1780,901],[1580,1004],[1205,1045],[589,1023],[253,960]],
  [hall]:[[321,712],[499,631],[745,599],[1055,582],[1380,622],[1548,677],[1695,763],[1655,925],[1474,1005],[551,1020],[368,943],[287,825]],
  [vent]:[[249,748],[436,652],[710,611],[1062,591],[1476,621],[1603,677],[1776,779],[1744,938],[1546,1017],[567,1040],[285,956]]
 };
 const foe=Object.freeze({x:11,y:1}),battleSpawn=Object.freeze([7,4]);
 function polygon(u,v,ring){
  let inside=false;
  for(let i=0,j=ring.length-1;i<ring.length;j=i++){
   const [x,y]=ring[i],[a,b]=ring[j];
   if((y>v)!==(b>v)&&u<(a-x)*(v-y)/(b-y)+x)inside=!inside;
  }
  return inside;
 }
 function floor(z,x,y){
  if(!active(z)||!Number.isInteger(x)||!Number.isInteger(y))return false;
  if(obstacles[z].some(o=>x===o.x&&y===o.y))return false;
  if(gates[z].some(g=>[[g.x,g.y],...g.cells].some(([a,b])=>x===a&&y===b)))return true;
  return polygon(...point(x,y),outlines[z]);
 }
 const allowed=(s,to)=>active(to)?true:null;
 const immediate=(a,b)=>a===kursk&&b===hall||!!gates[a]?.some(e=>e.a==='go:'+b);
 const regional=()=>false;
 return Object.freeze({ids,info,active,layout,bounds,floor,point,gates,spawn,obstacles,points,eventSites,at,allowed,regional,immediate,portal,street,hall,vent,kursk,outlines,foe,battleSpawn});
})();
if(typeof module==='object'&&module.exports)module.exports=TagWorld51;
