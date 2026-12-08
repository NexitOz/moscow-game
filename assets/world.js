'use strict';
// Fictional 2041 route schematic, not real street navigation.
const World=Object.freeze({
 nodes:Cartography26.nodes,
 routes:Cartography26.routes,
 gates:{
  ...Object.fromEntries(Surface30.ids.map(id=>[id,Surface30.gates(id)])),
  ...Object.fromEntries(SiteScene28.ids.map(id=>[id,SiteScene28.gate()])),
  ...Field27.gates,
  sviblovo:[...Surface30.ascent('sviblovo'),...Field27.gates.sviblovo],
  babush:[...Surface30.ascent('babush'),...Field27.gates.babush,{a:'go:medved',x:13,y:2,n:'К Медведкову',kind:'local',rail:true,cells:[[12,2],[13,3],[14,2]]}],
  medved:[...Surface30.ascent('medved'),{a:'go:babush',x:1,y:8,n:'К Бабушкинской',kind:'local',rail:true,cells:[[0,8],[1,9],[0,9]]}],
  rizh:[...Surface30.ascent('rizh')],
  ...Hub34.gates,
  ...Red40.gates,
  ...Sokol41.gates,
  ...East43.gates,
  ...Cherk44.gates,
  ...Rok45.gates,
  'cherk44-street':[...Cherk44.gates['cherk44-street'],Rok45.chGate],
  'east43-yard':[...East43.gates['east43-yard'],Cherk44.eastGate],
  yard41:[...Sokol41.gates.yard41,East43.sokGate],
  market34:[...Hub34.gates.market34,Red40.marketGate],
  sukha:[...Surface30.ascent('sukha')],
  roadyard:RoadScene25.gate(true),railtunnel:RoadScene25.gate(),
  square:[{a:'go:station',x:3,y:0,sx:479,sy:189,n:'М • Спуск',kind:'local'},{a:'map',x:7,y:0,sx:900,sy:402,n:'В город',kind:'world'}],
  station:[{a:'go:square',x:0,y:5,n:'На площадь',kind:'local'},{a:'go:service',x:7,y:2,sx:901,sy:278,n:'Служебная дверь',kind:'local'},{a:'go:prospekt',x:7,y:0,sx:893,sy:396,n:'К Проспекту Мира',kind:'local'}],
  service:[{a:'go:station',x:0,y:4,n:'К Ире',kind:'local'},{a:'go:relay',x:7,y:3,sx:899,sy:345,n:'В релейную',kind:'local'}],
  relay:[{a:'go:service',x:0,y:4,n:'К насосу',kind:'local'}],
  vdnh:[...Surface30.ascent('vdnh'),{a:'go:prospekt',x:0,y:5,n:'К Проспекту Мира',kind:'local',rail:true},{a:'go:depot',x:7,y:3,lx:748,ly:462,n:'В ремонтный двор',kind:'local'},{a:'go:botanic',x:6,y:0,n:'К Ботаническому саду',kind:'local',rail:true}],
  botanic:[...Surface30.ascent('botanic'),{a:'go:vdnh',x:0,y:8,n:'К ВДНХ',kind:'local',rail:true},{a:'go:sviblovo',x:12,y:0,n:'К Свиблову',kind:'local',rail:true,cells:[[11,0],[11,1],[12,1],[13,0]]}],
  depot:[{a:'go:vdnh',x:0,y:10,lx:315,ly:521,axis:'x',n:'К ВДНХ',kind:'local'}],
  prospekt:[...Surface30.ascent('prospekt'),{a:'go:station',x:0,y:5,lx:212,ly:397,n:'Комсомольская',kind:'local'},{a:'go:post',x:7,y:1,lx:857,ly:435,n:'Диспетчерская',kind:'local'},{a:'go:vdnh',x:7,y:3,lx:762,ly:474,n:'К ВДНХ',kind:'local',rail:true}],
  post:[{a:'go:prospekt',x:0,y:5,n:'В зал станции',kind:'local'}],
  yard:[{a:'map',x:0,y:6,n:'В город',kind:'world'}]
 },
 spawn:{...Surface30.spawns,...Hub34.spawn,...Red40.spawn,...Sokol41.spawn,...East43.spawn,...Cherk44.spawn,...Rok45.spawn,...Field27.spawn,"babush:medved":[12,3],"medved:babush":[2,8],'square:station':[3,1],'station:square':[1,5],'station:service':[6,2],'service:station':[1,4],'service:relay':[6,3],'relay:service':[1,4],'square:world':[6,0],'yard:world':[0,5],'prospekt:station':[1,5],'station:prospekt':[6,0],'post:prospekt':[1,5],'prospekt:post':[6,1],'vdnh:prospekt':[1,5],'prospekt:vdnh':[6,3],'depot:vdnh':[1,10],'vdnh:depot':[6,3],'botanic:vdnh':[2,8],'vdnh:botanic':[5,1]},
 threats:{service:{id:'pump',flag:'rat',x:5,y:2,hp:18,name:'Мутировавшая крыса'},yard:{id:'yard',flag:'yardrat',x:5,y:3,hp:14,name:'Мутант из вагона'}}
});
