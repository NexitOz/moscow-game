'use strict';
// Fictional neighborhood layouts, all transitions on foot.
const District48=(()=>{
 const mir=['mir-passage','mir-orange','mir-garden'],kit=['kitay48-street','kitay48-platform','kitay48-market','kitay48-lantern'];
 const ids=Object.freeze([...mir,...kit]),active=z=>ids.includes(z);
 const info={
  'mir-passage':{name:'Пересадка Проспекта Мира',tag:'КОЛЬЦЕВАЯ → КАЛУЖСКО-РИЖСКАЯ',blurb:'Коричневые указатели остались за спиной. У поста сверяют накладные носильщиков, но пассажирский проход между линиями открыт.',actions:[]},
  'mir-orange':{name:'Проспект Мира',tag:'КАЛУЖСКО-РИЖСКАЯ / ПЛАТФОРМА',blurb:'У старого табло два списка: кто ушёл на север и кто вернулся. Диспетчер оставляет возле них чистое место для следующего имени.',actions:[]},
  'mir-garden':{name:'Двор у Аптекарского огорода',tag:'ПРОСПЕКТ МИРА / ПОВЕРХНОСТЬ',blurb:'За мутными стёклами оранжереи ещё зеленеет рассада. У ворот снова спорят, кому выдавать общие запасы.',actions:[]},
  'kitay48-street':{name:'Солянский подход',tag:'КИТАЙ-ГОРОД / ПОВЕРХНОСТЬ',blurb:'Солянка в дымке. Снизу доносятся голоса рынка, а у входа до сих пор два цвета линий.',actions:[]},
  'kitay48-platform':{name:'Китай-город',tag:'КАЛУЖСКО-РИЖСКАЯ / СЕВЕРНЫЙ ЗАЛ',blurb:'Пилоны, похожие на гармошки, напоминают, что здесь всегда встречались две линии. Рабочий ход ведёт к Тургеневской, людской — к Рыночным воротам.',actions:[]},
  'kitay48-market':{name:'Рыночные ворота',tag:'КИТАЙ-ГОРОД / ОБЩИЙ КОНКОРС',blurb:'Пахнет хлебом и металлом. Проход вдоль ряда свободен. За отдельной аркой горят красные фонари.',actions:[]},
  'kitay48-lantern':{name:'Фонари',tag:'КИТАЙ-ГОРОД / НОЧНОЙ КВАРТАЛ 18+',blurb:'Клуб живёт по своей смене. Здесь никто не обязан покупать стол, танец или приватную встречу; в общий конкорс можно выйти когда угодно.',actions:[]}
 };
 const layout=Object.freeze({w:1920,h:1104,ox:850,oy:438,dx:49,dy:22,cols:21,rows:18});
 const bounds=()=>({minX:-10,maxX:27,minY:-10,maxY:28});
 const point=(x,y)=>[layout.ox+(x-y)*layout.dx,layout.oy+(x+y)*layout.dy];
 const g=(a,x,y,n,options={})=>({a,x,y,n,kind:'local',light46:true,cells:[[x+1,y],[x,y+1],[x+1,y+1]],...options});
 const gates={
  'mir-passage':[g('go:prospekt',-3,9,'На Кольцевую'),g('go:mir-orange',12,-4,'На оранжевую линию')],
  'mir-orange':[g('go:mir-passage',0,13,'В переход на Кольцевую'),g('go:mir-garden',12,-6,'Выход к огороду'),g('go:vdnh',7,4,'Перегон к ВДНХ',{rail:true})],
  'mir-garden':[g('go:mir-orange',-4,10,'Спуск на оранжевую'),g('go:surfaceprospekt',13,-5,'К уличному вестибюлю')],
  'kitay48-street':[g('citymap',-3,9,'На карту Москвы',{kind:'world',light46:false}),g('go:kitay48-platform',12,-4,'М · Спуститься к платформе')],
  'kitay48-platform':[g('go:turg34',8,5,'Перегон к Тургеневской',{rail:true}),g('go:kitay48-street',-4,10,'Выход к Солянке'),g('go:kitay48-market',13,-4,'К Рыночным воротам')],
  'kitay48-market':[g('go:kitay48-platform',-4,10,'На платформу'),g('go:kitay48-lantern',13,-4,'«Фонари» · отдельный вход')],
  'kitay48-lantern':[g('go:kitay48-market',-4,9,'В общий конкорс')]
 };
 const ringGate=g('go:mir-passage',7,3,'На оранжевую',{cells:[[8,3],[8,4],[7,4]]});
 const surfaceGate=g('go:mir-garden',9,0,'Во двор огорода',{cells:[[9,1],[10,0],[10,1]]});
 const turgGate=g('go:kitay48-platform',16,6,'Перегон · Китай-город',{rail:true,cells:[[16,7],[17,6],[17,7]]});
 const spawn={
  'mir-passage:prospekt':[-1,11],'prospekt:mir-passage':[6,2],'mir-passage:mir-orange':[12,-2],
  'mir-orange:mir-passage':[1,12],'mir-orange:mir-garden':[12,-3],'mir-orange:vdnh':[8,7],'vdnh:mir-orange':[1,5],
  'mir-garden:mir-orange':[-2,11],'mir-garden:surfaceprospekt':[13,-2],'surfaceprospekt:mir-garden':[8,2],
  'kitay48-street:citymap':[1,11],'kitay48-street:kitay48-platform':[12,-2],
  'kitay48-platform:kitay48-street':[-2,11],'kitay48-platform:turg34':[7,7],'turg34:kitay48-platform':[15,8],
  'kitay48-platform:kitay48-market':[13,-2],'kitay48-market:kitay48-platform':[-2,11],
  'kitay48-lantern:kitay48-market':[-1,11],'kitay48-market:kitay48-lantern':[13,-2]
 };
 function floor(z,x,y){
  if(!active(z))return false;
  const [u,v]=point(x,y),door=gates[z].some(p=>[[p.x,p.y],...(p.cells||[])].some(([a,b])=>x===a&&y===b));
  return u>=79&&u<=1856&&v<=1049&&(v>=547+(Math.abs(u-965)>690?19:0)||door);
 }
 function allowed(s,to){
  if((s.zone==='surfaceprospekt'&&to==='mir-garden')||(s.zone==='mir-garden'&&to==='surfaceprospekt'))return !!Prospect48.effects(s).shortcutOpen;
  if(to==='mir-passage'||to==='mir-orange'||to==='mir-garden')return !!s.ending;
  if(to==='kitay48-street'||to==='kitay48-platform'||to==='kitay48-market'||to==='kitay48-lantern')return to==='kitay48-street'||!!s.ending;
  return null;
 }
 const regional=(a,b)=>a==='mir-orange'&&b==='vdnh'||b==='mir-orange'&&a==='vdnh'||a==='turg34'&&b==='kitay48-platform'||b==='turg34'&&a==='kitay48-platform';
 const immediate=(a,b)=>(active(a)||active(b))&&!regional(a,b);
 return Object.freeze({ids,mir,kit,active,info,layout,bounds,point,gates,spawn,floor,ringGate,surfaceGate,turgGate,allowed,regional,immediate});
})();
