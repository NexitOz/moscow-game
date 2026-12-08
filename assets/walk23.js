'use strict';
// Hand-calibrated exposed floor in each scene's native art coordinates.
// These are the perimeters in the installed backgrounds, not a rescaled game grid.
const Walk23=(()=>{
 const floors={
  square:[[26,326],[119,273],[227,218],[323,168],[451,135],[590,140],[715,181],[797,210],[843,244],[895,260],[919,307],[969,352],[1013,397],[1013,551],[948,595],[248,600],[217,558],[205,486],[173,430],[107,400],[37,412]],
  station:[[24,290],[135,268],[226,243],[318,237],[406,244],[500,260],[597,266],[697,293],[789,303],[883,325],[971,349],[1015,367],[1015,551],[947,598],[200,600],[142,566],[73,519],[24,466]],
  service:[[25,358],[103,324],[179,266],[238,241],[322,211],[439,172],[550,151],[655,166],[757,182],[849,205],[929,259],[1016,306],[1014,593],[91,599],[29,556]],
  relay:[[22,382],[64,306],[175,265],[271,243],[391,196],[503,154],[621,138],[734,160],[812,190],[904,237],[1015,307],[1014,597],[214,600],[161,558],[89,528],[26,509]],
  yard:[[24,346],[91,306],[185,267],[260,230],[354,203],[448,188],[516,207],[579,238],[659,252],[731,274],[799,294],[893,330],[981,370],[1014,402],[1010,478],[962,513],[922,561],[861,597],[198,596],[146,569],[102,526],[70,469],[23,436]],
  prospekt:[[26,322],[108,295],[194,288],[263,284],[327,269],[396,246],[488,239],[575,223],[666,232],[749,247],[838,247],[916,263],[979,285],[1014,340],[1014,570],[968,599],[72,598],[26,558]],
  post:[[113,469],[145,361],[168,310],[252,273],[343,243],[434,220],[525,197],[618,187],[712,179],[778,235],[819,284],[908,313],[977,323],[990,456],[966,531],[911,574],[850,599],[47,598],[28,554]],
  vdnh:[[26,335],[103,314],[188,293],[267,289],[353,264],[441,240],[532,252],[618,251],[713,258],[807,243],[889,244],[961,253],[1011,276],[1013,582],[982,599],[54,599],[23,546]],
  depot:[[60,444],[118,392],[184,365],[280,344],[395,325],[503,303],[610,292],[706,279],[807,293],[934,325],[1063,352],[1199,368],[1326,396],[1454,418],[1580,440],[1718,467],[1822,515],[1874,556],[1894,653],[1870,700],[1801,746],[1750,809],[1721,900],[1740,970],[1780,1038],[1775,1103],[1672,1127],[354,1127],[274,1094],[239,1033],[201,969],[166,893],[147,834],[115,767],[75,683],[58,604]]
 };
 const cardinal=[[1,0],[-1,0],[0,1],[0,-1]];
 const samples=[[0,0],[13,0],[-13,0],[0,-7],[0,7]];
 const cache=new Map();
 function inside(px,py,poly){
  let on=false;
  for(let i=0,j=poly.length-1;i<poly.length;j=i++){
   const [x,y]=poly[i],[u,v]=poly[j];
   if((y>py)!==(v>py)&&px<(u-x)*(py-y)/(v-y)+x)on=!on;
  }
  return on;
 }
 const key=(x,y)=>x+','+y;
 function calibrated(zone){
  if(cache.has(zone))return cache.get(zone);
  const a=Depot22.layout(zone), poly=floors[zone];
  const b={minX:0,maxX:a.cols-1,minY:0,maxY:a.rows-1};
  const isLegacy=(x,y)=>x>=0&&y>=0&&x<a.cols&&y<a.rows;
  const outer=new Map();
  if(poly){
   // Invert the same live projection at all art corners to derive scan limits.
   const corners=[[0,0],[a.w,0],[0,a.h],[a.w,a.h]].map(([x,y])=>Depot22.tile(zone,x,y));
   const extrema=i=>corners.map(p=>p[i]);
   const spanX=extrema(0),spanY=extrema(1);
   const candidates=new Map(), queue=[];
   for(let y=Math.min(...spanY)-1;y<=Math.max(...spanY)+1;y++)
    for(let x=Math.min(...spanX)-1;x<=Math.max(...spanX)+1;x++){
     if(isLegacy(x,y))continue;
     const [px,py]=Depot22.point(zone,x,y);
     if(!samples.every(([dx,dy])=>inside(px+dx,py+dy,poly)))continue;
     candidates.set(key(x,y),[x,y]);
     if(cardinal.some(([dx,dy])=>isLegacy(x+dx,y+dy)))queue.push([x,y]);
    }
   // Reject freestanding patches of scenery with no cardinal connection.
   for(let n=0;n<queue.length;n++){
    const [x,y]=queue[n],k=key(x,y);if(outer.has(k))continue;
    outer.set(k,[x,y]);
    b.minX=Math.min(b.minX,x); b.maxX=Math.max(b.maxX,x);
    b.minY=Math.min(b.minY,y); b.maxY=Math.max(b.maxY,y);
    for(const [dx,dy] of cardinal){
     const u=key(x+dx,y+dy);
     if(candidates.has(u)&&!outer.has(u))queue.push(candidates.get(u));
    }
   }
  }
  const value={outer,bounds:Object.freeze(b)};
  cache.set(zone,value);
  return value;
 }
 const bounds=zone=>zone==='botanic'?{minX:-10,maxX:24,minY:-13,maxY:20}:calibrated(zone).bounds;
 const allowed=(zone,x,y)=>Number.isInteger(x)&&Number.isInteger(y)&&(zone==='botanic'?Garden24.floor(x,y):calibrated(zone).outer.has(key(x,y)));
 return Object.freeze({allowed,bounds});
})();
