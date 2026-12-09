'use strict';
// Fictional 2041 ground plan. Real anchor: Kursk rail terminal at Zemlyanoy Val
// and brown-circle Kurskaya 5.71; these paths do not depict actual access.
const KurskWorld50=(()=>{
 const street='kursk50-street', hall='kursk50-hall', yard='kursk50-yard';
 const ids=Object.freeze([street,hall,yard]),active=z=>ids.includes(z);
 const info={
  [street]:{name:'Курский вокзал',tag:'КУРСКАЯ / ВОКЗАЛ',blurb:'За переходом у Земляного Вала темнеет фасад Курского вокзала. У навеса ещё принимают раненых; справа горит свет грузового двора.',actions:[]},
  [hall]:{name:'Курская',tag:'КОЛЬЦЕВАЯ / 5.71',blurb:'Под пилонами дежурный стол. За коричневыми указателями сверяют ночные списки, пока площадь сверху засыпает.',actions:[]},
  [yard]:{name:'Грузовой двор',tag:'КУРСКАЯ / ДВОР',blurb:'Под длинным навесом двое грузчиков наспех перекладывают ящики. Между площадью и служебным выходом ещё ходят люди.',actions:[]}
 };
 const portal=Object.freeze({id:'5.71',zone:hall,surface:street,art:street,label:'Курская · Кольцевая',landmark:'Курский вокзал и Земляной Вал',lead:'Ищи старый вокзал на Земляном Валу и коричневое кольцо над спуском.',blocked:'Вестибюль Курской закрыт.',lat:55.758631,lng:37.661059});
 const layout=Object.freeze({w:1920,h:1104,ox:960,oy:548,dx:48,dy:22,cols:24,rows:24});
 const bounds=()=>({minX:-10,maxX:26,minY:-10,maxY:26});
 const point=(x,y)=>[layout.ox+(x-y)*layout.dx,layout.oy+(x+y)*layout.dy];
 const gate=(a,x,y,n,cells,opts={})=>({a,x,y,n,kind:'local',light46:true,cells,...opts});
 const gates={
  [street]:[
   gate('citymap',1,14,'К карте Москвы',[[1,13],[2,14],[2,15]],{kind:'world'}),
   gate('go:'+hall,7,2,'Спуск на Курскую',[[8,2],[8,3],[7,3]]),
   gate('go:'+yard,15,-1,'Грузовой двор',[[16,-1],[16,0],[15,0]])],
  [hall]:[
   gate('go:'+street,-4,7,'На вокзал',[[-3,7],[-3,8],[-4,8]]),
   gate('go:'+yard,8,-4,'Лестница во двор',[[8,-3],[9,-3],[9,-4]]),
   gate('go:tag51-hall',1,12,'Перегон на Таганскую',[[1,11],[1,12],[2,11]]),
   gate('ks50-short-yard',2,2,'За постом',[[2,3],[3,3]],{contract50:true})],
  [yard]:[
   gate('go:'+hall,-3,12,'На Кольцевую',[[-2,12],[-2,11],[-3,11]]),
   gate('go:'+street,10,-6,'На площадь',[[10,-5],[11,-5],[10,-4],[11,-4],[10,-3]])]
 };
 const spawn={
  [street+':citymap']:[2,12], [street+':'+hall]:[7,4], [street+':'+yard]:[14,0],
  [hall+':'+street]:[-2,8], [hall+':tag51-hall']:[2,10], [hall+':'+yard]:[8,-2],
  [yard+':'+hall]:[-1,11], [yard+':'+street]:[10,-2], [yard+':ks50-short-hall']:[4,0]
 };
 const locator=(a,x,y,n)=>({a,x,y,n});
 const points={
  [street]:[locator('ks50-broker',4,4,'Посредник с площади'),locator('ks50-board',1,8,'Доска ночной смены'),locator('ks50-lamps',7,6,'Фонари у вестибюля')],
  [hall]:[locator('ks50-dispatcher',5,4,'Диспетчер Курской'),locator('ks50-medic',2,9,'Фельдшер'),locator('ks50-cabinet',9,3,'Шкаф ночной смены')],
  [yard]:[locator('ks50-loader',5,10,'Грузчик'),locator('ks50-ledger',9,4,'Грузовая ведомость'),locator('ks50-tags',6,3,'Бирки на ящиках')]
 };
 const eventSites=Object.freeze({
  [street]:[[3,10],[11,4],[12,7]],
  [hall]:[[1,8],[6,7],[11,8]],
  [yard]:[[2,10],[8,6],[12,8]]
 });
 const locations=new Map(Object.entries(points).flatMap(([zone,loc])=>loc.map(p=>[p.a,{...p,zone}]))),at=id=>locations.get(id)||null;
 // These footprints are floor, not walls: engine uses them for movement, and
 // can render low cover only where a depicted crate/booth actually stands.
 const cells=(p,kind='solid')=>p.map(([x,y])=>({x,y,kind}));
 const obstacles={
  [street]:[
   ...cells([[2,2],[2,3],[3,2]]), ...cells([[13,5],[14,5],[14,6]]),...cells([[5,12],[6,12]],'cover')],
  [hall]:[
   ...cells([[1,4],[4,1],[9,4],[11,7],[7,11],[4,10]]),...cells([[5,5],[6,5]],'cover')],
  [yard]:[
   ...cells([[3,4],[4,4],[4,5],[12,3],[12,4],[13,4],[10,9],[10,10],[11,9]]),
   ...cells([[6,7],[7,7],[5,11],[6,11]],'cover')]
 };
 const outlines={
  [street]:[[188,682],[338,607],[642,575],[1050,583],[1323,623],[1618,674],[1797,743],[1780,919],[1586,1017],[1170,1048],[607,1027],[235,944]],
  [hall]:[[353,671],[560,603],[953,598],[1300,603],[1525,641],[1690,779],[1650,918],[1429,1018],[506,1018],[347,902],[294,807]],
  [yard]:[[233,745],[420,633],[676,606],[1130,591],[1472,615],[1691,702],[1791,878],[1612,1018],[560,1039],[269,950]]
 };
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
  const wall=obstacles[z].some(o=>x===o.x&&y===o.y);
  if(wall)return false;
  if(gates[z].some(o=>[[o.x,o.y],...o.cells].some(([a,b])=>x===a&&y===b)))return true;
  return polygon(...point(x,y),outlines[z]);
 }
 const allowed=(s,to)=>active(to)?true:null;
 const immediate=(a,b)=>active(a)&&active(b);
 const regional=()=>false;
 return Object.freeze({ids,info,active,layout,bounds,floor,point,gates,spawn,obstacles,points,eventSites,at,allowed,regional,immediate,portal,street,hall,yard,outlines});
})();
if(typeof module==='object'&&module.exports)module.exports=KurskWorld50;
