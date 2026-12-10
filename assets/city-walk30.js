'use strict';
// Strategic, fictional travel time on Moscow29's EPSG:4326 art projection.
const CityWalk30=(()=>{
 const a=typeof CityTerrain30!=='undefined'?CityTerrain30:require('./city-terrain30.js');
 const w=a.w,h=a.h,r=w/a.cols,step=6,cols=w/step,rows=h/step,size=cols*rows;
 const labels=['water','field','forest','urban','road','bridge'];
 const costs=Object.freeze({field:1.26,forest:1.68,urban:1.24,road:.80,bridge:.90});
 const risks=Object.freeze({field:.67,forest:.83,urban:1.20,road:1,bridge:1.12});
 const pace=[0,...labels.slice(1).map(k=>costs[k])],hazard=[0,...labels.slice(1).map(k=>risks[k])];
 const min=costs.road,eps=1e-8;
 let data=null;
 function load(){
  if(data)return data;
  const bytes=typeof atob==='function'?atob(a.rle):Buffer.from(a.rle,'base64').toString('latin1');
  const grid=new Uint8Array(a.cols*a.rows);
  let p=0;
  for(let i=0;i<bytes.length;i++){
   const k=bytes.charCodeAt(i), n=(k>>3)+1;
   grid.fill(k&7,p,p+n);p+=n;
  }
  if(p!==grid.length)throw Error('Invalid Moscow terrain raster');
  return data=grid;
 }
 const well=p=>Array.isArray(p)&&Number.isFinite(p[0])&&Number.isFinite(p[1]);
 const inbounds=p=>well(p)&&p[0]>=0&&p[0]<w&&p[1]>=0&&p[1]<h;
 const code=(x,y)=>x>=0&&x<a.cols&&y>=0&&y<a.rows?data[y*a.cols+x]:0;
 const raw=p=>inbounds(p)?code(Math.floor(p[0]/r),Math.floor(p[1]/r)):0;
 function terrain(p){load();return inbounds(p)?labels[raw(p)]:'blocked';}
 const magnitude=(u,v)=>Math.hypot(u[0]-v[0],u[1]-v[1]);
 const point=i=>[(i%cols+.5)*step,(Math.floor(i/cols)+.5)*step];
 const node=(x,y)=>y*cols+x;
 // Traverse every fine landcover sample intersected, including strict handling
 // of a corner between two water cells. Roads cannot override open water.
 function authoredRough(x,y){
  // Fictional washed-out service connection, not a bypass across open water.
  const a=[742,269],b=[722,265],u=x-a[0],v=y-a[1],d=b[0]-a[0],e=b[1]-a[1];
  const t=Math.max(0,Math.min(1,(u*d+v*e)/(d*d+e*e)));
  return Math.hypot(u-d*t,v-e*t)<=4;
 }
 function allowed(c,x,y,vehicle){
  return c>0&&(!vehicle||c===4||c===5||vehicle.rough&&(c===1||c===3)&&authoredRough((x+.5)*r,(y+.5)*r));
 }
 function atTerrain(p,vehicle){return inbounds(p)&&allowed(raw(p),Math.floor(p[0]/r),Math.floor(p[1]/r),vehicle);}
 function trace(u,v,add,vehicle){
  if(!atTerrain(u,vehicle)||!atTerrain(v,vehicle))return null;
  const dx=v[0]-u[0],dy=v[1]-u[1],len=Math.hypot(dx,dy),sx=Math.sign(dx),sy=Math.sign(dy);
  if(len<eps)return [0,0];
  let x=Math.floor(u[0]/r),y=Math.floor(u[1]/r),at=0,cost=0,risk=0;
  let tx=sx?((x+(sx>0?1:0))*r-u[0])/dx:Infinity;
  let ty=sy?((y+(sy>0?1:0))*r-u[1])/dy:Infinity;
  const ix=sx?r/Math.abs(dx):Infinity,iy=sy?r/Math.abs(dy):Infinity;
  while(at<1-eps){
   const end=Math.min(tx,ty,1);
   if(end-at>eps){
    const c=code(x,y);if(!allowed(c,x,y,vehicle))return null;
    const d=(end-at)*len,q=pace[c]*d/(vehicle?(c===4||c===5?vehicle.pace:1.25):1),s=hazard[c]*d;cost+=q;risk+=s;
    if(add)add(u[0]+dx*end,u[1]+dy*end,q,s,d);
   }
   if(end>=1-eps)break;
   if(Math.abs(tx-ty)<eps){
    if(end>eps&&(!allowed(code(x+sx,y),x+sx,y,vehicle)||!allowed(code(x,y+sy),x,y+sy,vehicle)))return null;
    x+=sx;y+=sy;tx+=ix;ty+=iy;
   }else if(tx<ty){x+=sx;tx+=ix;}
   else{y+=sy;ty+=iy;}
   at=end;
  }
  return [cost,risk];
 }
 const offsets=[[1,0],[0,1],[-1,0],[0,-1],[1,1],[-1,1],[-1,-1],[1,-1]];
 const caches=new Map();
 function edge(n,i,vehicle,cache){
  const k=n*8+i;
  if(cache[k])return cache[k];
  const [dx,dy]=offsets[i], x=n%cols,y=Math.floor(n/cols),xx=x+dx,yy=y+dy;
  if(xx<0||xx>=cols||yy<0||yy>=rows)return cache[k]=-1;
  const m=node(xx,yy),u=point(n),v=point(m);
  if(i>=4){
   const ex=node(xx,y),ey=node(x,yy),h=dx>0?0:2,k=dy>0?1:3;
   if(edge(n,h,vehicle,cache)<0||edge(n,k,vehicle,cache)<0||edge(ex,k,vehicle,cache)<0||edge(ey,h,vehicle,cache)<0)return cache[n*8+i]=-1;
  }
  return cache[k]=trace(u,v,null,vehicle)?.[0]??-1;
 }
 function startup(vehicle){load();const key=vehicle?(vehicle.rough?'heavy':'light'):'foot';
  if(!caches.has(key))caches.set(key,new Float32Array(size*8));
  return caches.get(key);
 }
 function links(p,max=19,vehicle){
  if(!atTerrain(p,vehicle))return [];
  const out=[], x=Math.floor(p[0]/step),y=Math.floor(p[1]/step),d=Math.ceil(max/step);
  for(let j=Math.max(0,y-d);j<=Math.min(rows-1,y+d);j++)for(let i=Math.max(0,x-d);i<=Math.min(cols-1,x+d);i++){
   const k=node(i,j),q=point(k),l=magnitude(p,q);
   if(l>max)continue;
   const hit=trace(p,q,null,vehicle);
   if(hit)out.push([k,hit[0],l]);
  }
  return out.sort((x,y)=>x[2]-y[2]||x[0]-y[0]).slice(0,12);
 }
 function walkable(p){startup();return raw(p)>0&&links(p,13).length>0;}
 function driveable(p,vehicle){startup(vehicle);return atTerrain(p,vehicle)&&links(p,14,vehicle).length>0;}
 function snap(p,radius=18){
  if(!well(p)||!Number.isFinite(radius)||radius<0)return null;
  startup();
  if(walkable(p))return [p[0],p[1]];
  const lim=Math.min(100,radius),x=Math.floor(p[0]/r),y=Math.floor(p[1]/r),d=Math.ceil(lim/r),near=[];
  for(let j=Math.max(0,y-d);j<=Math.min(a.rows-1,y+d);j++)for(let i=Math.max(0,x-d);i<=Math.min(a.cols-1,x+d);i++){
   if(!code(i,j))continue;
   const q=[(i+.5)*r,(j+.5)*r],l=magnitude(p,q);
   if(l<=lim)near.push({q,l});
  }
  near.sort((o,p)=>o.l-p.l||o.q[1]-p.q[1]||o.q[0]-p.q[0]);
  return near.find(p=>walkable(p.q))?.q||null;
 }
 class Heap{
  constructor(){this.a=[];}
  get size(){return this.a.length;}
  push(i,f){
   const a=this.a,p={i,f};let n=a.length;a.push(p);
   while(n){const k=(n-1)>>1;if(a[k].f<=f)break;a[n]=a[k];n=k;}
   a[n]=p;
  }
  pop(){
   const a=this.a,p=a[0],q=a.pop();if(!a.length)return p;let n=0;
   while(true){
    let j=n*2+1;if(j>=a.length)break;
    if(j+1<a.length&&a[j+1].f<a[j].f)j++;
    if(a[j].f>=q.f)break;a[n]=a[j];n=j;
   }
   a[n]=q;return p;
  }
 }
 function route(from,to,vehicle){
  const cache=startup(vehicle);
  if(!atTerrain(from,vehicle)||!atTerrain(to,vehicle))return null;
  from=from.slice(0,2);to=to.slice(0,2);
  if(magnitude(from,to)<eps)return {points:[from],cost:0,length:0,risk:0,times:[0],slices:[]};
  const froms=links(from,19,vehicle),tos=links(to,19,vehicle),direct=trace(from,to,null,vehicle);
  if(!direct&&(!froms.length||!tos.length))return null;
  const end=new Map(tos.map(a=>[a[0],a[1]])), f=new Float64Array(size),closed=new Uint8Array(size);
  const pred=new Int32Array(size);
  pred.fill(-1);f.fill(Infinity);
  const h=i=>magnitude(point(i),to)*min/(vehicle?.pace||1),p=new Heap();
  for(const [id,n] of froms){f[id]=n;p.push(id,n+h(id));}
  let best=direct?.[0]??Infinity,last=-1;
  while(p.size){
   const {i,f:lower}=p.pop();
   if(lower>=best-1e-7)break;
   if(closed[i])continue;
   closed[i]=1;
   const c=f[i];
   if(end.has(i)&&c+end.get(i)<best){best=c+end.get(i);last=i;}
   const x=i%cols,y=Math.floor(i/cols);
   for(let j=0;j<offsets.length;j++){
    const [u,v]=offsets[j],t=node(x+u,y+v),price=edge(i,j,vehicle,cache);
    if(price<0||closed[t]||c+price+1e-7>=f[t])continue;
    const m=c+price;
    f[t]=m;pred[t]=i;p.push(t,m+h(t));
   }
  }
  let points=[from,to];
  if(last>=0){
   const a=[];for(let i=last;i>=0;i=pred[i])a.push(point(i));
   const b=[from,...a.reverse(),to].filter((v,i,q)=>!i||magnitude(v,q[i-1])>eps);
   points=[b[0]];
   for(let i=0;i<b.length-1;){
    let j=i+1,cost=0,best=j;
    for(;j<b.length&&j<=i+12;j++){
     cost+=trace(b[j-1],b[j],null,vehicle)[0];if(j===i+1)continue;
     const test=trace(b[i],b[j],null,vehicle);
     if(test&&test[0]<=cost+.07)best=j;
    }
    points.push(b[best]);i=best;
   }
  }else if(!direct)return null;
  const slices=[],times=[0];
  let cost=0,length=0,risk=0;
  for(let i=1;i<points.length;i++){
   trace(points[i-1],points[i],(x,y,p,q,l)=>{
    cost+=p;risk+=q;length+=l;slices.push([x,y,cost]);
   },vehicle);
   times.push(cost);
  }
  return {points,cost,length,risk:length?risk/length:0,times,slices};
 }
 function position(path,fraction){
  if(!path?.points?.length)return null;
  const t=Math.max(0,Math.min(1,Number(fraction)||0)),first=path.points[0];
  if(t===0||!path.cost)return first.slice();
  if(t===1)return path.points.at(-1).slice();
  const ss=path.slices?.length?path.slices:path.points.slice(1).map((p,i)=>[...p,path.times[i+1]]);
  const x=path.cost*t;let lo=0,hi=ss.length-1;
  while(lo<hi){const m=(lo+hi)>>1;if(ss[m][2]<x)lo=m+1;else hi=m;}
  const a=lo?ss[lo-1]:[...first,0],b=ss[lo],v=(x-a[2])/(b[2]-a[2]||1);
  return [a[0]+(b[0]-a[0])*v,a[1]+(b[1]-a[1])*v];
 }
 return Object.freeze({width:w,height:h,step,route,position,terrain,walkable,driveable,snap,costs,risks});
})();
if(typeof module==='object'&&module.exports)module.exports=CityWalk30;
