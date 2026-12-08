'use strict';
// Player registration for the Metro archive. Appearance data is visual only.
const Creator=(()=>{
 const faces={
  north:{name:'Север',art:'facewanderer'},
  stone:{name:'Камень',art:'facestone'},
  frost:{name:'Иней',art:'facefrost'},
  dusk:{name:'Сумрак',art:'facedusk'}
 };
 const bodies={
  lean:{name:'Сухощавый',art:'bodylean',factor:.86},
  middle:{name:'Средний',art:'bodymiddle',factor:1},
  heavy:{name:'Крепкий',art:'bodyheavy',factor:1.19}
 };
 const cleanName=v=>String(v||'').replace(/[^\p{L}\p{N} \-ʼ']/gu,'').replace(/\s+/g,' ').slice(0,22);
 const newDraft=()=>({name:'',face:'north',body:'middle',origin:'guard',tags:[],attributes:Attributes.neutral()});
 const sane=d=>{
  const v=d||{},known=Object.keys(Progression.skills),tags=Array.isArray(v.tags)?[...new Set(v.tags.filter(k=>known.includes(k)))].slice(0,3):[];
  return {name:cleanName(v.name).trim()||'Проводник',face:Object.hasOwn(faces,v.face)?v.face:'north',body:Object.hasOwn(bodies,v.body)?v.body:'middle',origin:Object.hasOwn(Progression.origins,v.origin)?v.origin:'guard',tags,attributes:Attributes.start(v.attributes)};
 };
 const ok=d=>sane(d).tags.length===3&&Attributes.left(sane(d).attributes)===0;
 const portrait=v=>v?.face&&Object.hasOwn(faces,v.face)?faces[v.face].art:'playerface';
 const bodyArt=(v,coat)=>v?.body&&Object.hasOwn(bodies,v.body)?coat?(v.body==='heavy'?'bodycoat':'coated'):bodies[v.body].art:coat?'coated':'wanderer';
 const scale=v=>v&&Object.hasOwn(bodies,v.body)?bodies[v.body].factor:1;
 return {faces,bodies,cleanName,newDraft,sane,ok,portrait,bodyArt,scale};
})();
