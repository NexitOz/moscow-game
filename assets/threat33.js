'use strict';
// Fictional risk borders, independent of administrative boundaries and terrain.
const Threat33=Object.freeze((()=>{
 const atlas=typeof Moscow29==='object'?Moscow29:require('./moscow29.js');
 const kinds=Object.freeze({
  mixed:Object.freeze({name:'Смешанная угроза',region:'Остальная Москва',color:'#d9c897'}),
  west:Object.freeze({name:'Опасная зона',region:'Запад Москвы',color:'#f4b65d'}),
  northwest:Object.freeze({name:'Очень опасная зона',region:'Северо-запад Москвы',color:'#ef7566'})
 });
 const shared=[[55.790,37.546],[55.782,37.462],[55.789,37.381],[55.801,37.283],[55.796,37.160]];
 const areas=Object.freeze([
  {id:'west',geo:[[55.728,37.160],[55.684,37.247],[55.679,37.390],[55.725,37.517],...shared]},
  {id:'northwest',geo:[...shared.slice().reverse(),[55.830,37.557],[55.927,37.476],[55.968,37.344],[55.927,37.160],[55.862,37.144]]}
 ].map(a=>Object.freeze({id:a.id,points:Object.freeze(a.geo.map(pair=>Object.freeze(atlas.coords(...pair))))})));
 function inside([x,y],ps){
  let odd=false;
  for(let i=0,j=ps.length-1;i<ps.length;j=i++){
   const [a,b]=ps[j],[c,d]=ps[i];
   if(Math.abs((x-a)*(d-b)-(y-b)*(c-a))<1e-7&&x>=Math.min(a,c)-1e-7&&x<=Math.max(a,c)+1e-7&&y>=Math.min(b,d)-1e-7&&y<=Math.max(b,d)+1e-7)return true;
   if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)odd=!odd;
  }
  return odd;
 }
 function classify(p){
  if(!Array.isArray(p)||p.length!==2||!p.every(Number.isFinite))return 'mixed';
  for(let i=areas.length-1;i>=0;i--)if(inside(p,areas[i].points))return areas[i].id;
  return 'mixed';
 }
 function choose(p,roll){
  const u=Math.max(0,Math.min(1,Number.isFinite(roll)?roll:.5)),zone=classify(p);
  if(zone==='northwest')return u<.05?'trader':u<.21?'raider':u<.35?'beast':u<.55?'elite33':'apex33';
  if(zone==='west')return u<.10?'trader':u<.43?'raider':u<.68?'beast':'elite33';
  return u<.20?'trader':u<.64?'raider':u<.97?'beast':'elite33';
 }
 const lerp=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
 function analyze(points){
  const runs=[],total={mixed:0,west:0,northwest:0};
  for(let i=1;i<(points?.length||0);i++){
   const a=points[i-1],b=points[i],x=b[0]-a[0],y=b[1]-a[1],length=Math.hypot(x,y);
   if(!length)continue;
   const cuts=[0,1];
   for(const area of areas)for(let k=0;k<area.points.length;k++){
    const c=area.points[k],d=area.points[(k+1)%area.points.length],u=d[0]-c[0],v=d[1]-c[1],w=x*v-y*u;
    if(Math.abs(w)<1e-9)continue;
    const rx=c[0]-a[0],ry=c[1]-a[1],t=(rx*v-ry*u)/w,s=(rx*y-ry*x)/w;
    if(t>0&&t<1&&s>=0&&s<=1)cuts.push(t);
   }
   cuts.sort((x,y)=>x-y);
   for(let j=1;j<cuts.length;j++){
    const A=cuts[j-1],B=cuts[j];if(B-A<1e-9)continue;
    const key=classify(lerp(a,b,(A+B)/2)),dx=length*(B-A),end=lerp(a,b,B),run=runs.at(-1);
    total[key]+=dx;
    if(run?.key===key){run.length+=dx;run.points.push(end);}
    else runs.push({key,length:dx,points:[lerp(a,b,A),end]});
   }
  }
  return {runs,total};
 }
 return {classify,choose,analyze,kinds,areas};
})());
if(typeof module==='object'&&module.exports)module.exports=Threat33;
