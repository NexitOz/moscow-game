'use strict';
// The hidden places open real, separate walkable scenes, not inventory pop-ups.
const SiteScene28=Object.freeze((()=>{
 const ids=Secrets28.sites.map(s=>s.id);
 const layout=Object.freeze({cols:13,rows:10,w:1440,h:840,ox:627,oy:286,dx:49,dy:22});
 const bounds=()=>({minX:-8,maxX:21,minY:-7,maxY:18});
 const spawn=Object.freeze([3,8]), stashAt=id=>({draincache:[2,5],railcache:[5,2],raiderden:[6,2]}[id]);
 const zone=id=>ids.includes(id);
 const info=id=>Secrets28.sites.find(s=>s.id===id);
 const block=Object.freeze({
  draincache:[{x:6,y:6,kind:'cover'}],
  railcache:[{x:5,y:3,kind:'cover'}],
  raiderden:[{x:7,y:6,kind:'cover'},{x:8,y:5,kind:'cover'},{x:9,y:7,kind:'solid'},{x:8,y:8,kind:'cover'}]
 });
 const floor=(z,x,y)=>{
  const u=layout.ox+(x-y)*layout.dx,v=layout.oy+(x+y)*layout.dy;
  return u>=31&&u<=1408&&v<=809&&v>=(z==='draincache'?459-.08*u:z==='railcache'?462-.09*u:487-.10*u);
 };
 const foe=Object.freeze({id:'roadraider',name:'Мародёр у логова',x:8,y:4,hp:28,skin:'roadraider',xp:19});
 const gate=()=>[{a:'roadexit',x:2,y:9,n:'Вернуться на карту',kind:'local',cells:[[1,9],[2,8],[2,10],[3,9],[3,10]]}];
 const point=(x,y)=>[layout.ox+(x-y)*layout.dx,layout.oy+(x+y)*layout.dy];
 const cacheKey=id=>'stash28-'+id;
 const poi=id=>[{a:cacheKey(id),n:info(id)?.kind==='den'?'Осмотреть мешок':'Осмотреть схрон',x:stashAt(id)[0],y:stashAt(id)[1]}];
 function cache(s,id){
  const key=info(s.zone);
  if(!id.startsWith('stash28-'))return null;
  const site=info(id.slice(8));
  if(!site)return null;
  return {zone:site.zone,title:site.label,hint:site.body,stock:site.goods,xp:site.kind==='den'?7:5,gate:()=>key?.id===site.id&&(site.kind!=='den'||s.road25?.cleared)};
 }
 return {ids,zone,info,layout,bounds,floor,spawn,stashAt,block,foe,gate,point,cacheKey,poi,cache};
})());
