'use strict';
// Sprite-sheet-independent cartography of the fictional 2041 district.
const Cartography26=Object.freeze((()=>{
 const w=720,h=480;
 const nodes={
  square:{x:172,y:280,label:'Три вокзала',entry:'Площадь трёх вокзалов',detail:'Ленинградский, Ярославский и Казанский. С площади есть спуск на Комсомольскую.',type:'plaza',section:'ПЛОЩАДЬ / ВХОД В МЕТРО',art:'square.webp',side:'below'},
  yard:{x:619,y:105,label:'Грузовой двор',entry:'Западные ворота',detail:'Старые депо у железной дороги. Два подхода: открытая обочина и дворы под укрытием.',type:'rail',section:'ГРУЗОВОЙ СЕКТОР / РАЗВЕДКА',art:'yard.webp',side:'above',labelX:-20},
  peace:{x:102,y:124,label:'Проспект Мира',detail:'Наземный спуск завален. Рабочий путь — под землёй через Комсомольскую.',type:'metro',section:'МЕТРО / ЗАВАЛЕННЫЙ ВХОД',art:'prospekt.webp',side:'right'},
  gates:{x:115,y:402,label:'Красные Ворота',detail:'Городской ориентир за завалом. Проход с поверхности пока закрыт.',type:'ruin',section:'МЕТРО / ЗАВАЛ',side:'right'}
 };
 const routes={
  verge:{name:'Вдоль путей',mins:14,tone:'amber',tag:'ВСТРЕЧИ ЧАЩЕ',points:[[172,280],[206,273],[237,270],[268,263],[301,258],[320,245],[343,225],[373,209],[403,198],[434,185],[464,169],[495,154],[522,142],[550,129],[580,116],[602,107],[619,105]]},
  alley:{name:'Через переулки',mins:23,tone:'jade',tag:'ВСТРЕЧИ РЕЖЕ',points:[[172,280],[206,273],[237,270],[268,263],[294,266],[308,281],[312,305],[319,328],[333,347],[353,348],[393,335],[422,327],[454,321],[491,316],[528,311],[561,302],[582,286],[593,254],[600,226],[613,191],[628,159],[642,139],[646,117],[634,107],[619,105]]}
 };
 const icons={
  plaza:'<path d="M1 7h14L8 2 1 7Zm2 2v5m4-5v5m2-5v5m4-5v5M1 14h14"/>',
  rail:'<path d="M4 2h8l1 2v6l-2 2H5l-2-2V4l1-2Zm0 6h8m-6 4-2 3m6-3 2 3M5 5h6"/>',
  metro:'<path d="M2 13 5 4l3 5 3-5 3 9M1 13h4m6 0h4"/>',
  ruin:'<path d="M1 14h14M3 14V8h4V4h3v3h3v7M2 5l2 1M9 10h2m-6 1h2"/>',
  camp:'<path d="M2 12 8 3l6 9H2Zm6-9v9m-3 0 3-4 3 4"/>'
 };
 const landmarks=[
  {x:123,y:202,title:'ЛЕНИНГРАДСКИЙ',angle:-14},
  {x:275,y:186,title:'ЯРОСЛАВСКИЙ',angle:0},
  {x:220,y:366,title:'КАЗАНСКИЙ',angle:-16},
  {x:450,y:126,title:'ЖЕЛЕЗНОДОРОЖНАЯ НАСЫПЬ',angle:-21},
  {x:464,y:278,title:'УЦЕЛЕВШИЕ ДВОРЫ',angle:0}
 ];
 const icon=(k,cl='')=>'<svg class="map26-icon '+cl+'" viewBox="0 0 16 16" aria-hidden="true">'+icons[k]+'</svg>';
 function path(points){return points.map((p,i)=>(i?'L':'M')+p.join(' ')).join(' ');}
 function dir(k,from){const points=routes[k].points;return from==='square'?points:[...points].reverse();}
 function current(k,from,f){
  const ps=dir(k,from),ls=ps.slice(1).map((b,i)=>Math.hypot(b[0]-ps[i][0],b[1]-ps[i][1]));
  let d=Math.min(1,Math.max(0,Number(f)||0))*ls.reduce((a,b)=>a+b,0),i=0;
  while(i<ls.length-1&&d>ls[i]) d-=ls[i++];
  const a=ps[i],b=ps[i+1],t=d/ls[i];
  return {x:a[0]+(b[0]-a[0])*t,y:a[1]+(b[1]-a[1])*t};
 }
 return {w,h,nodes,routes,landmarks,icon,icons,current,path,dir};
})());
