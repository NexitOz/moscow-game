'use strict';
// Coordinates are in the 720 × 480 gameplay projection of district26.webp.
// Off-road building blocks are deliberately closed unless their floor is traced here.
const Overland28=(()=>{
 const width=720,height=480,step=12,cols=width/step,rows=height/step;
 const anchors=Object.freeze({
  square:Object.freeze([172,280]),yard:Object.freeze([619,105]),
  alley:Object.freeze([390,310]),bank:Object.freeze([279,165]),depotBack:Object.freeze([643,169]),
 });
 // Times are traversal cost per map pixel, risk is an abstract encounter weight.
 const costs=Object.freeze({plaza:1,road:.80,rail:.67,yard:1.39});
 const risks=Object.freeze({plaza:.60,road:1,rail:1.60,yard:.76});
 // The hand-authored eastern two branches follow the district's 0.26 verge/alley
 // routes where the image shows ground. The last eastern arc bends around the
 // depot shed instead of following the approximate 0.26 marker line over it.
 const corridors=[
  ['rail',16,[[15,348],[45,325],[69,314],[83,295],[93,269]]],
  ['rail',18,[[21,231],[55,214],[84,198],[114,185],[139,170],[180,156],[213,155],[248,142],[279,135],[316,123],[355,110],[401,89],[441,70],[477,55],[529,45],[572,32],[625,19],[684,10],[709,7]]],
  ['rail',19,[[218,185],[247,175],[279,165],[317,150],[345,136],[379,124],[416,114],[447,95],[480,83],[518,73],[549,64],[579,57],[622,45],[669,28],[708,19]]],
  ['rail',19,[[301,258],[320,245],[343,225],[373,209],[403,198],[434,185],[464,169],[495,154],[522,142],[550,129],[580,116],[602,107],[619,105]]],
  ['rail',15,[[331,212],[334,189],[350,171],[358,147],[368,130]]],
  ['rail',15,[[483,150],[497,135],[506,112],[518,94],[527,77]]],
  ['rail',15,[[532,146],[555,149],[572,151],[588,145],[596,136],[594,118],[607,105],[619,105]]],
  ['road',14,[[172,280],[206,273],[237,270],[268,263],[294,266],[308,281],[312,305],[319,328],[333,347],[353,348],[393,335],[422,327],[454,321],[491,316],[528,311],[561,302],[582,286],[593,254],[600,226],[613,191],[628,159],[642,139],[664,126],[685,115],[707,100]]],
  ['road',14,[[315,270],[329,250],[347,234],[374,216],[401,208],[430,199],[460,190],[494,186],[522,181],[552,173],[588,162],[611,153],[630,151]]],
  ['road',13,[[118,330],[105,350],[92,374],[100,405],[109,440],[129,472]]],
  ['road',12,[[45,459],[62,434],[69,405],[60,383],[41,377],[22,394],[7,414]]],
  ['road',12,[[92,374],[115,377],[144,377],[175,370],[207,361],[243,350],[279,339],[311,331]]],
  ['road',12,[[322,346],[320,368],[333,389],[347,411],[364,436],[386,455],[406,473]]],
  ['road',12,[[593,263],[605,277],[630,290],[650,300],[674,299],[704,285]]],
  ['road',12,[[617,191],[637,180],[649,173],[663,184],[684,197],[706,203]]],
  ['road',11,[[206,160],[204,132],[202,106],[201,80],[205,58],[215,36],[218,12]]],
  ['road',11,[[146,176],[139,153],[133,132],[127,111],[120,90],[107,69],[104,43],[109,13]]],
  ['road',11,[[139,153],[122,156],[102,153],[84,139],[74,115],[71,96]]],
  ['road',11,[[435,325],[440,346],[454,366],[470,387],[490,409],[508,432],[531,457],[538,473]]],
  ['road',11,[[545,308],[545,331],[557,353],[572,376],[593,395],[614,411],[635,424],[664,433],[697,442],[713,449]]],
  ['yard',14,[[378,344],[383,332],[390,321],[390,310],[389,296],[386,280],[386,262],[377,247],[371,224]]],
  ['yard',13,[[615,190],[631,182],[646,172],[647,151],[656,146],[681,138],[705,124]]],
  ['yard',12,[[93,370],[112,387],[115,402],[111,417],[104,427]]],
  ['yard',13,[[124,206],[115,185],[111,168],[103,147],[102,124],[96,110]]],
  ['yard',11,[[588,286],[610,314],[618,338],[611,359],[595,380]]],
  ['yard',15,[[508,432],[476,443],[460,459],[444,470]]],
 ];
 const regions={
  plaza:[
   [[60,280],[102,273],[158,253],[205,242],[222,248],[264,253],[307,255],[323,271],[309,287],[286,300],[249,305],[218,297],[193,309],[162,332],[137,351],[116,368],[94,369],[84,345],[58,324],[43,313]],
   [[88,345],[114,348],[126,369],[121,380],[91,399],[80,376]],
  ],
  yard:[
   [[366,346],[382,329],[381,311],[379,289],[382,271],[378,251],[390,254],[399,279],[399,318],[403,335],[393,353]],
   [[605,156],[621,142],[646,133],[654,149],[650,173],[662,181],[650,201],[620,207],[603,193],[594,174]],
   [[530,152],[560,139],[579,136],[598,148],[597,165],[575,171],[548,173],[537,170]],
   [[261,168],[275,153],[294,146],[313,149],[317,162],[305,173],[279,185],[270,177]],
   [[73,416],[86,411],[110,411],[123,426],[136,444],[128,465],[106,468],[89,453]],
   [[625,303],[644,293],[663,308],[669,327],[663,343],[644,347],[629,333]],
  ]
 };
 const solids=[
  // The three station buildings and the lower-left rail-country shed.
  [[23,271],[46,244],[66,237],[85,255],[78,278],[58,295],[35,293]],
  [[58,221],[157,175],[173,172],[197,203],[218,194],[224,231],[209,244],[166,253],[119,270],[81,273],[66,250]],
  [[213,197],[265,184],[300,174],[325,183],[332,205],[320,232],[310,250],[290,256],[248,249],[224,239],[212,220]],
  [[129,361],[149,339],[175,329],[193,303],[234,303],[250,305],[284,295],[307,311],[310,329],[297,342],[252,356],[210,364],[165,375],[135,377]],
  // Major apartment blocks surrounding the pass-through. Their open gap is
  // a narrow playable course; roofs and the cross facade are not.
  [[335,280],[349,272],[364,274],[377,297],[379,315],[373,338],[353,341],[340,327],[334,307]],
  [[395,254],[425,240],[458,229],[491,221],[501,247],[493,259],[457,265],[421,279],[407,290],[396,282]],
  [[401,301],[439,285],[466,286],[491,284],[503,293],[508,311],[493,316],[444,328],[418,338],[405,331]],
  [[507,223],[552,207],[566,212],[580,225],[578,248],[570,259],[573,278],[580,288],[559,298],[519,308],[511,296],[505,270]],
  [[644,106],[686,88],[702,94],[688,119],[670,130],[641,146],[610,142],[599,131],[604,113],[632,104]],
  [[642,173],[670,153],[688,143],[703,150],[703,167],[689,183],[673,191],[661,187]],
  [[647,218],[668,197],[693,204],[709,214],[716,240],[706,256],[674,269],[658,256],[645,243]],
  [[601,304],[619,292],[637,295],[652,318],[651,335],[636,349],[624,350],[610,334]],
  [[381,371],[406,359],[437,361],[458,381],[465,416],[453,427],[426,422],[408,402],[388,394]],
  [[343,411],[366,397],[385,416],[398,442],[410,464],[399,479],[360,479],[345,468],[329,448]],
  [[464,342],[494,328],[520,338],[534,363],[542,393],[526,423],[504,414],[485,394]],
  [[537,405],[558,388],[587,392],[608,422],[620,444],[618,478],[565,478],[549,450]],
  [[169,397],[196,383],[224,381],[248,396],[273,425],[275,477],[225,478],[217,461],[201,437],[172,423]],
  [[153,102],[178,111],[190,127],[190,140],[163,150],[148,143],[146,120]],
  [[220,97],[247,107],[248,123],[238,143],[216,145],[211,128]],
  [[102,29],[122,26],[135,53],[144,76],[141,96],[130,96],[113,72],[104,57]],
  [[136,40],[154,38],[171,53],[176,71],[162,94],[152,87],[145,69]],
  [[21,103],[45,94],[63,103],[75,124],[78,139],[65,153],[51,142],[39,122]],
 ];
 const sq=(a,b)=>a*a+b*b, d2=(a,b)=>sq(a[0]-b[0],a[1]-b[1]), dist=(a,b)=>Math.sqrt(d2(a,b));
 const validInput=p=>Array.isArray(p)&&p.length>=2&&Number.isFinite(p[0])&&Number.isFinite(p[1]);
 const within=p=>validInput(p)&&p[0]>=6&&p[0]<=width-6&&p[1]>=6&&p[1]<=height-6;
 function inside([x,y],ps){
  let on=false;
  for(let i=0,j=ps.length-1;i<ps.length;j=i++){const [a,b]=ps[i],[u,v]=ps[j];if((b>y)!==(v>y)&&x<(u-a)*(y-b)/(v-b)+a)on=!on;}
  return on;
 }
 function near(p,a,b){
  const u=b[0]-a[0],v=b[1]-a[1],t=Math.min(1,Math.max(0,((p[0]-a[0])*u+(p[1]-a[1])*v)/sq(u,v)));
  return sq(p[0]-a[0]-u*t,p[1]-a[1]-v*t);
 }
 function nearPath(p,ps,r){for(let i=1;i<ps.length;i++)if(near(p,ps[i-1],ps[i])<=r*r)return true;return false;}
 function ground(p){
  if(!within(p))return 'blocked';
  // Gate icon is an existing location marker, not a waypoint on the roof:
  // a single narrow arrival apron is kept clear immediately to its north-west.
  if(p[0]>=611&&p[0]<=622&&p[1]>=99&&p[1]<=108)return 'rail';
  if(solids.some(ps=>inside(p,ps)))return 'blocked';
  if(regions.plaza.some(ps=>inside(p,ps)))return 'plaza';
  for(const [kind,r,ps] of corridors)if(kind==='rail'&&nearPath(p,ps,r))return kind;
  for(const [kind,r,ps] of corridors)if(kind==='road'&&nearPath(p,ps,r))return kind;
  if(regions.yard.some(ps=>inside(p,ps)))return 'yard';
  for(const [kind,r,ps] of corridors)if(kind==='yard'&&nearPath(p,ps,r))return kind;
  return 'blocked';
 }
 // A compact 2px clearance raster keeps planning predictable across devices.
 const maskStep=2, mw=width/maskStep,mh=height/maskStep;
 const labels=['blocked','plaza','road','rail','yard'],mask=new Uint8Array(mw*mh);
 function raw(p){
  if(!within(p))return 'blocked';
  return labels[mask[Math.floor(p[0]/maskStep)+mw*Math.floor(p[1]/maskStep)]];
 }
 function segment(a,b){
  const dx=b[0]-a[0],dy=b[1]-a[1];
  if(Math.abs(dx)>1e-8&&Math.abs(dy)>1e-8){
   // The direct/simplified path observes the same shared-corner rule as A*.
   // Crossing a lattice corner is only permitted if both orthogonal tiles
   // just to the sides are themselves clear; touching a single corner isn't a tunnel.
   const sx=Math.sign(dx)*step/2,sy=Math.sign(dy)*step/2;
   for(let x=step*Math.ceil(Math.min(a[0],b[0])/step);x<Math.max(a[0],b[0]);x+=step){
    const t=(x-a[0])/dx;
    if(t<=1e-8||t>=1-1e-8)continue;
    const y=a[1]+dy*t,v=Math.round(y/step)*step;
    if(Math.abs(y-v)<1e-7&&(raw([x+sx,v-sy])==='blocked'||raw([x-sx,v+sy])==='blocked'))return null;
   }
  }
  const l=dist(a,b), pieces=Math.max(1,Math.ceil(l/2)), q=l/pieces;
  let cost=0, risk=0;
  if(raw(a)==='blocked'||raw(b)==='blocked')return null;
  let last=a;
  for(let i=1;i<=pieces;i++){
   const t=i/pieces,p=[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],m=[(p[0]+last[0])/2,(p[1]+last[1])/2];
   const k=raw(m);
   if(k==='blocked'||raw(p)==='blocked')return null;
   // At an exact grazing corner retain wall clearance of one pixel on both sides.
   if(Math.abs(p[0]-last[0])>.01&&Math.abs(p[1]-last[1])>.01&&
       (raw([m[0]+1,m[1]])==='blocked'&&raw([m[0],m[1]+1])==='blocked'||
        raw([m[0]-1,m[1]])==='blocked'&&raw([m[0],m[1]-1])==='blocked'))return null;
   cost+=q*costs[k];risk+=q*risks[k];last=p;
  }
  return {length:l,cost,risk};
 }
 const coords=id=>[(id%cols+.5)*step,(Math.floor(id/cols)+.5)*step];
 const idx=(c,r)=>r*cols+c;
 let nav=null;
 function initialize(){
  if(nav)return;
  for(let y=0;y<mh;y++)for(let x=0;x<mw;x++)mask[x+y*mw]=labels.indexOf(ground([x*maskStep+1,y*maskStep+1]));
  const valid=new Uint8Array(cols*rows), links=Array.from({length:cols*rows},()=>[]);
  for(let i=0;i<valid.length;i++)valid[i]=Number(raw(coords(i))!=='blocked');
  const offsets=[[1,0],[0,1],[1,1],[-1,1]];
  for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){
   const i=idx(c,r);if(!valid[i])continue;
   for(const [u,v] of offsets){
    if(c+u<0||c+u>=cols||r+v>=rows)continue;
    const j=idx(c+u,r+v);if(!valid[j])continue;
    if(u&&v){
     const x=idx(c+u,r),y=idx(c,r+v);
     if(!valid[x]||!valid[y]||!segment(coords(i),coords(x))||!segment(coords(i),coords(y))||
        !segment(coords(j),coords(x))||!segment(coords(j),coords(y)))continue;
    }
    const edge=segment(coords(i),coords(j));if(edge){links[i].push({id:j,...edge});links[j].push({id:i,...edge});}
   }
  }
  let seed=-1,score=Infinity;
  for(let i=0;i<valid.length;i++)if(valid[i]&&d2(coords(i),anchors.square)<score&&segment(anchors.square,coords(i))){seed=i;score=d2(coords(i),anchors.square);}
  const used=new Uint8Array(valid.length),todo=seed<0?[]:[seed];
  if(seed>=0)used[seed]=1;
  for(let n=0;n<todo.length;n++)for(const p of links[todo[n]])if(!used[p.id]){used[p.id]=1;todo.push(p.id);}
  nav={links,used,todo};
 }
 function connectors(p,limit=25){
  initialize();
  if(raw(p)==='blocked')return [];
  const c=Math.floor(p[0]/step),r=Math.floor(p[1]/step),n=Math.ceil(limit/step),hits=[];
  for(let y=Math.max(0,r-n);y<=Math.min(rows-1,r+n);y++)for(let x=Math.max(0,c-n);x<=Math.min(cols-1,c+n);x++){
   const id=idx(x,y),q=coords(id);if(!nav.used[id]||d2(p,q)>limit*limit)continue;
   const hit=segment(p,q);if(hit)hits.push({id,...hit});
  }
  return hits.sort((a,b)=>a.length-b.length||a.id-b.id);
 }
 function walkable(p){return validInput(p)&&connectors(p).length>0;}
 const terrain=p=>walkable(p)?raw(p):'blocked';
 function snap(p,maxDistance=18){
  if(!validInput(p)||!Number.isFinite(maxDistance)||maxDistance<0)return null;
  if(walkable(p))return p.slice(0,2);
  initialize();
  const max=Math.min(maxDistance,96),max2=max*max,c=Math.floor(p[0]/maskStep),r=Math.floor(p[1]/maskStep),n=Math.ceil(max/maskStep);
  const hits=[];
  for(let y=Math.max(0,r-n);y<=Math.min(mh-1,r+n);y++)for(let x=Math.max(0,c-n);x<=Math.min(mw-1,c+n);x++){
   if(!mask[x+y*mw])continue;
   const q=[x*maskStep+1,y*maskStep+1],d=d2(p,q);if(d<=max2)hits.push({q,d});
  }
  hits.sort((a,b)=>a.d-b.d||a.q[1]-b.q[1]||a.q[0]-b.q[0]);
  return hits.find(h=>walkable(h.q))?.q||null;
 }
 function route(from,to){
  if(!validInput(from)||!validInput(to))return null;
  from=from.slice(0,2);to=to.slice(0,2);
  const starts=connectors(from),ends=connectors(to);
  if(!starts.length||!ends.length)return null;
  if(d2(from,to)===0)return {points:[from],cost:0,length:0,risk:0,times:[0]};
  const direct=segment(from,to);
  let score=direct?.cost??Infinity,last=-1,estart=-1;
  const g=new Float64Array(cols*rows);g.fill(Infinity);
  const prev=new Int32Array(cols*rows);prev.fill(-1);
  const end=new Map(ends.map(x=>[x.id,x])),agenda=[];
  const h=id=>dist(coords(id),to)*costs.rail;
  const closed=new Uint8Array(cols*rows);
  for(const x of starts){g[x.id]=x.cost;agenda.push({id:x.id,f:x.cost+h(x.id)});}
  while(agenda.length){
   // Compact local map: a deterministic priority list is sufficient here.
   agenda.sort((a,b)=>b.f-a.f||b.id-a.id);
   const v=agenda.pop();
   if(v.f>=score)break;
   if(closed[v.id])continue;
   closed[v.id]=1;
   const hit=end.get(v.id);
   if(hit&&g[v.id]+hit.cost<score){score=g[v.id]+hit.cost;last=v.id;}
   for(const e of nav.links[v.id]){
    if(closed[e.id])continue;
    const n=g[v.id]+e.cost;
    if(n+1e-8<g[e.id]){g[e.id]=n;prev[e.id]=v.id;agenda.push({id:e.id,f:n+h(e.id)});}
   }
  }
  let points=[from,to];
  if(last>=0){
   const steps=[];
   for(let id=last;id>=0;id=prev[id]){steps.push(coords(id));estart=id;}
   points=[from,...steps.reverse(),to].filter((p,i,q)=>!i||d2(p,q[i-1])>1e-8);
  }else if(!direct)return null;
  // Only simplify if the straight segment stays on the terrain and preserves
  // the time-optimal decision; network detours remain visible to the player.
  if(estart>=0){
   const neat=[points[0]];let i=0;
   while(i<points.length-1){
    let j=i+1,cost=0,best=j;
    for(;j<points.length;j++){
     cost+=segment(points[j-1],points[j]).cost;
     if(j===i+1)continue;
     const test=segment(points[i],points[j]);
     if(test&&test.cost<=cost+1e-6)best=j;
    }
    neat.push(points[best]);i=best;
   }
   points=neat;
  }
  let cost=0,length=0,risk=0;
  const times=[0],slices=[];
  for(let i=1;i<points.length;i++){
   const a=points[i-1],b=points[i],n=Math.max(1,Math.ceil(dist(a,b)/2)),l=dist(a,b)/n;
   // Store per-subsegment times so even one straight segment changes visual
   // speed when crossing from pavement to rubble.
   for(let j=1;j<=n;j++){
    const t=j/n,m=(j-.5)/n,p=[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],mid=[a[0]+(b[0]-a[0])*m,a[1]+(b[1]-a[1])*m],k=raw(mid);
    cost+=l*costs[k];risk+=l*risks[k];length+=l;slices.push([p[0],p[1],cost]);
   }
   times.push(cost);
  }
  return {points,cost,length,risk:length?risk/length:0,times,slices};
 }
 function position(path,fraction){
  if(!path?.points?.length)return null;
  const t=Math.max(0,Math.min(1,Number(fraction)||0));
  const first=path.points[0];
  if(t===0||!path.cost)return first.slice();
  if(t===1)return path.points.at(-1).slice();
  const samples=path.slices?.length?path.slices:path.points.slice(1).map((p,i)=>[...p,path.times[i+1]]);
  const target=path.cost*t;
  let lo=0,hi=samples.length-1;
  while(lo<hi){const mid=(lo+hi)>>1;if(samples[mid][2]<target)lo=mid+1;else hi=mid;}
  const a=lo?samples[lo-1]:[...first,0],b=samples[lo];
  const u=(target-a[2])/(b[2]-a[2]||1);
  return [a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u];
 }
 return Object.freeze({width,height,step,anchors,costs,risks,route,position,terrain,walkable,snap});
})();
if(typeof module!=='undefined'&&module.exports)module.exports=Overland28;
