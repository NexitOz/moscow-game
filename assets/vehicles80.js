'use strict';
// Fictional transport. Cargo, parking and fuel are persistent, independent per vehicle.
const Vehicles80=(()=>{
 const defs=Object.freeze({
  kedr:{name:'Кедр',zone:'repair80',limit:30000,rate:.046,capacity:45,start:34,pace:1.8,buy:80,body:[18,21],door:[16,21]},
  bugay:{name:'Бугай',zone:'drydock80',limit:55000,rate:.0736,capacity:64,start:50,pace:1.6,buy:180,body:[18,21],door:[16,21]}
 });
 const docks=Object.freeze({repair80:[961.75,318.59],drydock80:[737.2,267.2]});
 const areas=Object.freeze({
  repair80:{id:'vehicle:repair80',zone:'repair80',kind:'garage',name:'Рембокс «Последняя смена»',detail:'За погрузочной рампой Грузового двора.',point:docks.repair80},
  drydock80:{id:'vehicle:drydock80',zone:'drydock80',kind:'garage',name:'Автобокс «Сухой док»',detail:'Площадка затопленного автобокса у Тушинской.',point:docks.drydock80}
 });
 const valid=(p)=>Array.isArray(p)&&p.length===2&&Number.isFinite(p[0])&&Number.isFinite(p[1])&&p[0]>=0&&p[0]<1500&&p[1]>=0&&p[1]<1008;
 const own=(o,k)=>Object.hasOwn(o,k);
 const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
 const num=(x,lo,hi)=>Number.isFinite(x)?Math.max(lo,Math.min(x,hi)):lo;
 const obj=(x)=>x&&typeof x==='object'&&!Array.isArray(x)?x:{};
 const w={water:550,bread:290,vodka:680,medkit:800,rag:110,houndfood:180,knife:260,pistol:1020,carbine:3700,scatter:3280,frost41:5500,stroke41:3930,glow41:1330,ray41:3850,
  rounds:14,cartridges:24,buckshot:36,cells41:40,grenade41:450,coat:1250,raiderjacket:2200,vest:4200,rig49:5600,plate49:13100};
 function state(s){
  const d=s.vehicles80=obj(s.vehicles80);
  d.cars=obj(d.cars);d.known=obj(d.known);d.job=obj(d.job);
  if(!own(defs,d.active)||!d.cars[d.active])d.active=null;
  return d;
 }
 function migrate(s){
  const d=state(s), seen=new Set(Object.values(s.gear49?.pool||{}).flatMap(a=>Array.isArray(a)?a.map(i=>i.id):[]));
  for(const id of Object.keys(d.cars)){
   if(!own(defs,id)||!d.cars[id]||d.cars[id].owned!==true){delete d.cars[id];continue;}
   const c=d.cars[id], spec=defs[id];c.fuel=num(c.fuel,0,spec.capacity);
   if(!valid(c.point)){c.point=docks[spec.zone].slice();c.local=spec.zone;}
   if(c.local!==spec.zone)c.local=null;
   c.stock=Object.fromEntries(Object.entries(obj(c.stock)).filter(([k,n])=>own(w,k)&&!gearType(k)&&Number.isSafeInteger(n)&&n>0&&n<=2000));
   c.gear=(Array.isArray(c.gear)?c.gear:[]).filter(i=>{
    if(!i||!gearType(i.base)||typeof i.id!=='string'||!/^[a-z0-9][a-z0-9-]{0,119}$/i.test(i.id)||seen.has(i.id))return false;
    seen.add(i.id);return true;
   });
   d.known[spec.zone]=true;
  }
  if(!d.cars[d.active])d.active=null;
  return d;
 }
 function gearType(k){return typeof Gear49!=='undefined'&&Gear49.isGear(k);}
 function list(s){const d=state(s);return Object.keys(areas).filter(z=>d.known[z]).map(z=>pin(areas[z]));}
 const pin=a=>({...a,x:a.point[0],y:a.point[1]});
 function parking(s){
  const d=state(s);
  return Object.entries(defs).flatMap(([id,sp])=>{
   const c=d.cars[id];
   return c&&d.active!==id?[pin({id:'park:'+id,kind:'park',point:c.point,name:'Парковка · '+sp.name,detail:'Здесь осталась машина. Подойди, чтобы сесть или открыть багажник.'})]:[];
  });
 }
 function find(s,id){return [...list(s),...parking(s)].find(p=>p.id===id)||null;}
 function discover(s,zone){const d=state(s);if(d.known[zone])return false;d.known[zone]=true;return true;}
 function claim(s,id){
  const d=state(s), sp=defs[id];if(!sp||d.cars[id])return false;
  d.known[sp.zone]=true;d.cars[id]={owned:true,point:docks[sp.zone].slice(),local:sp.zone,fuel:sp.start,stock:{},gear:[]};
  return true;
 }
 const current=s=>state(s).active;
 const available=(s,id,point)=>!!defs[id]&&!!state(s).cars[id]&&valid(point)&&dist(state(s).cars[id].point,point)<=2.2;
 function mount(s,id,p){
  const d=state(s);if(d.active||s.enemy||!s.hp||!available(s,id,p))return false;
  d.active=id;d.cars[id].local=null;
  return d.cars[id].point.slice();
 }
 function dismount(s){const d=state(s);d.active=null;return true;}
 function setTripPosition(s,id,p,distance){
  const d=state(s),c=d.cars[id];if(!c||!valid(p))return false;
  c.point=p.slice();c.local=null;c.fuel=Math.max(0,c.fuel-Math.max(0,Number(distance)||0)*defs[id].rate);return true;
 }
 function remaining(s,id){
  const c=state(s).cars[id];return c?c.fuel/defs[id].rate:0;
 }
 function roadProfile(id){
  const d=defs[id];if(!d)return null;
  return {pace:d.pace,rough:id==='bugay'};
 }
 function visible(s,z){
  const id=z==='repair80'?'kedr':z==='drydock80'?'bugay':null;
  if(!id)return null;
  const c=state(s).cars[id];
  return !c||c.local===z&&!current(s)?id:null;
 }
 function ownerAt(s,z){
  const id=z==='repair80'?'kedr':z==='drydock80'?'bugay':null;
  return id&&state(s).cars[id]?.local===z?id:null;
 }
 function weight(c){return Object.entries(c.stock).reduce((a,[k,n])=>a+(w[k]||0)*n,0)+c.gear.reduce((a,i)=>a+(w[i.base]||0),0);}
 function equipped(s,i){return (s.hand===i.base||s.body===i.base)&&Gear49.current(s,i.base)?.id===i.id;}
 function move(s,id,way,key,count=1){
  const c=state(s).cars[id];if(!c||!s.hp||s.enemy||!['in','out'].includes(way)||!Number.isSafeInteger(count)||count<=0)return false;
  const inv=s.inventory, into=way==='in', limit=defs[id].limit;
  if(!inv)return false;
  if(own(w,key)&&!gearType(key)){
   const a=into?inv:c.stock,b=into?c.stock:inv;
   if((a[key]||0)<count||(b[key]||0)+count>2000||into&&weight(c)+count*w[key]>limit)return false;
   a[key]-=count;if(!a[key])delete a[key];b[key]=(b[key]||0)+count;
   return true;
  }
  if(count!==1||typeof Gear49==='undefined')return false;
  const d=Gear49.sync(s);
  if(into){
   for(const base of Gear49.bases){
    const from=d.pool[base],j=from.findIndex(i=>i.id===key),i=from[j];
    if(!i)continue;
    if(!own(w,base)||equipped(s,i)||weight(c)+w[base]>limit||c.gear.some(x=>x.id===key))return false;
    from.splice(j,1);inv[base]--;c.gear.push(i);
    if(d.equipped[base]===key){if(from.length)d.equipped[base]=from[0].id;else delete d.equipped[base];}
    return true;
   }
   return false;
  }
  const i=c.gear.findIndex(v=>v.id===key),v=c.gear[i];
  if(!v||!gearType(v.base)||!own(w,v.base)||(inv[v.base]||0)>=2000||Object.values(d.pool).some(a=>a.some(x=>x.id===key)))return false;
  c.gear.splice(i,1);d.pool[v.base].push(v);inv[v.base]=(inv[v.base]||0)+1;
  if(!d.equipped[v.base])d.equipped[v.base]=v.id;
  return true;
 }
 function supply(s,id,p,pay){
  const d=state(s),c=d.cars[id],sp=defs[id];
  if(!c||s.enemy||!available(s,id,p)||!valid(p)||(!Object.values(docks).some(q=>dist(q,p)<=3)))return false;
  const n=Math.min(10,sp.capacity-c.fuel);if(n<=.01||!pay(Math.ceil(n*2)))return false;
  c.fuel+=n;return true;
 }
 // Cut the route at fuel exhaustion. Fractions continue to be weighted by time.
 function limitRoute(route,distance){
  if(route.length<=distance+.00001)return route;
  if(distance<=.02)return null;
  let left=distance,prev=route.points[0],at=0;
  const points=[prev],times=[0],slices=[];
  const samples=route.slices?.length?route.slices:route.points.slice(1).map((p,i)=>[...p,route.times[i+1]]);
  for(const sample of samples){
   const p=sample.slice(0,2),d=dist(prev,p),t=sample[2];if(!d)continue;
   if(left<=d){
    const f=left/d,q=prev.map((v,k)=>v+(p[k]-v)*f),cost=at+(t-at)*f;
    if(dist(prev,q)>.00001){points.push(q);times.push(cost);slices.push([...q,cost]);}
    return points.length>1?{points,times,slices,cost,length:distance,fuelStop:true}:null;
   }
   left-=d;prev=p;at=t;points.push(p);times.push(t);slices.push([...p,t]);
  }
  return route;
 }
 return Object.freeze({defs,docks,areas,state,migrate,find,list,parking,discover,claim,current,mount,dismount,setTripPosition,remaining,available,visible,ownerAt,weight,move,w,equipped,supply,roadProfile,limitRoute,dist});
})();
if(typeof module==='object'&&module.exports)module.exports=Vehicles80;
