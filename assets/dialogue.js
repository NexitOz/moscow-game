'use strict';
// Dialogue and rules only. The caller commits inventory, encounter and quest changes.
const YardTalk=(()=>{
 const tag='ГРУЗОВОЙ ДВОР / КАРАУЛ',name='Караульный Лев';
 const spoken=k=>SpeechBank[k].text;
 const outcomes={
  document:{outcome:'document',line:spoken('lev_document'),voice:'lev_document',
   log:'Лев сверил накладную и разрешил забрать воду.'},
  trade:{outcome:'trade',cost:'rag',line:spoken('lev_trade'),voice:'lev_trade',
   log:'Ты отдал Льву перевязь. Он разрешил забрать воду.'},
  retreat:{outcome:'retreat',log:'Ты отошёл от вагона. Лев остался у ящика.'},
  fight:{outcome:'fight',log:'Ты решил отобрать ящик. Лев больше не ведёт переговоры.'}
 };
 const barks={
  watch:spoken('lev_bark_watch'),
  document:spoken('lev_bark_doc'),
  trade:spoken('lev_bark_trade'),
  won:'У вагона тихо. Слышно, как вода плещется в ящике.'
 };
 const revisit={
  document:spoken('lev_return_doc'),
  trade:spoken('lev_return_trade'),
  won:'Караулка пуста. На гвозде у двери висит нарукавник с выцветшими буквами «ЛЕВ».'
 };
 const option=(id,label,hint='',disabled=false)=>({id,label,hint,disabled:!!disabled});
 const retreat=()=>option('retreat','Отойти','Можно вернуться позже.');
 const available=s=>s?.zone==='yard'&&!!s.ending&&s.hp!==0&&!(s.hp<0)&&!s.enemy;
 const getDeal=s=>Object.hasOwn(revisit,s?.yardDeal)?s.yardDeal:null;
 function bark(s){
  if(!available(s))return '';
  return barks[getDeal(s)||'watch'];
 }
 function describe(s,node='intro'){
  if(!available(s))return {tag,name,line:'',choices:[],bark:''};
  const b=bark(s), deal=getDeal(s);
  if(deal)return {tag,name:deal==='won'?'Пустая караулка':name,line:revisit[deal],voice:deal==='document'?'lev_return_doc':deal==='trade'?'lev_return_trade':null,choices:[retreat()],bark:b};
  if(node==='cache'){
   const doc=!!s.flags?.waybill, rag=Number.isFinite(s.inventory?.rag)&&s.inventory.rag>=1;
   return {tag,name,line:spoken('lev_cache'),voice:'lev_cache',
    bark:b,choices:[
     option('document','Показать накладную',doc?'Лев сможет сверить печать.':'Нужна накладная с грузового двора.',!doc),
     option('trade','Предложить перевязь',rag?'Отдать одну перевязь за доступ к запасу.':'В рюкзаке нет перевязи.',!rag),
     option('fight','Отобрать ящик','Начнётся пошаговый бой.'),
     retreat()
    ]};
  }
  if(node!=='intro')return {tag,name,line:'',choices:[],bark:b};
  return {tag,name,line:spoken('lev_intro'),voice:'lev_intro',
   bark:b,choices:[option('ask','Спросить, что он охраняет'),retreat()]};
 }
 function choose(s,node,choice){
  if(!available(s)||typeof choice!=='string')return null;
  const offered=describe(s,node).choices.find(x=>x.id===choice&&!x.disabled);
  if(!offered)return null;
  if(choice==='ask')return {next:'cache'};
  return Object.hasOwn(outcomes,choice)?{...outcomes[choice]}:null;
 }
 function barkVoice(s){
  if(!available(s)||getDeal(s)==='won')return null;
  return {document:'lev_bark_doc',trade:'lev_bark_trade'}[getDeal(s)]||'lev_bark_watch';
 }
 return Object.freeze({describe,choose,bark,barkVoice});
})();
