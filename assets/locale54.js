'use strict';
// Localize presentation only. The Russian scenario, audio IDs, saves, quests and data-* keys are unchanged.
const Locale54=(()=>{
 const key='zero-line-language-54',ru=/[А-Яа-яЁё]/u,word=/[\p{L}\p{N}_]/u,firstWord=/[А-Яа-яЁё]{2,}/u,slot=/QZX(\d\d)XZQ/g;
 const normalized=s=>s.replace(/\s+/gu,' ').trim();
 const escapes=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
 let language='ru';try{if(localStorage.getItem(key)==='en')language='en';}catch{}
 const cached=new Map(),templates=new Map(),segments=new Map(),missing=new Map();
 const textRaw=new WeakMap(),attrRaw=new WeakMap(),attrs=['title','alt','placeholder','aria-label','aria-description','aria-valuetext','label'];
 let prepared=false,watch=null;
 function prepare(){
  if(prepared)return;prepared=true;
  for(const [src,en] of Object.entries(EN54)){
   const marks=[...src.matchAll(slot)];
   if(marks.length){
    const fixed=src.replace(slot,'').trim(),w=firstWord.exec(fixed);
    if(!w||fixed.length<4||marks.length>8)continue;
    let pattern='',end=0;
    for(const m of marks){pattern+=escapes(src.slice(end,m.index))+'(.*?)';end=m.index+m[0].length;}
    const matcher=new RegExp('^'+pattern+escapes(src.slice(end))+'$','iu');
    const k=w[0].toLowerCase(),a=templates.get(k)||[];
    a.push({matcher,marks:marks.map(m=>m[1]),en,weight:fixed.length});templates.set(k,a);
   }else if(src.length>=2&&src.length<60){
    const k=src[0].toLowerCase(),a=segments.get(k)||[];
    a.push([src.toLowerCase(),en]);segments.set(k,a);
   }
  }
  for(const a of segments.values())a.sort((x,y)=>y[0].length-x[0].length);
  for(const a of templates.values())a.sort((x,y)=>y.weight-x.weight);
 }
 function casing(s,value){
  if(ru.test(s)&&s===s.toUpperCase())return value.toUpperCase();
  if(s[0]?.toLowerCase()===s[0]&&s.toLowerCase()===s&&value[0]?.toUpperCase()===value[0]&&!/^([A-Z-]{2,}|I\b)/.test(value))return value[0].toLowerCase()+value.slice(1);
  return value;
 }
 function fallback(s){
  const low=s.toLowerCase();let out='';
  for(let i=0;i<s.length;){
   const a=segments.get(low[i]);
   const hit=a&&(!i||!word.test(s[i-1])||!word.test(s[i]))&&a.find(([u])=>low.startsWith(u,i)&&(!word.test(u.at(-1))||!s[i+u.length]||!word.test(s[i+u.length])));
   if(!hit){out+=s[i++];continue;}
   out+=casing(s.slice(i,i+hit[0].length),hit[1]);i+=hit[0].length;
  }
  return out;
 }
 function inner(s,depth=0){
  if(!ru.test(s)||depth>3)return s;
  if(typeof Story74!=='undefined'){const extra=Story74.translation(s);if(extra)return extra;}
  if(Object.hasOwn(EN54,s))return EN54[s];
  if(s[0]==='«'&&s.endsWith('»'))return '“'+inner(s.slice(1,-1),depth+1)+'”';
  const prefix=/^([›▸→•·] +)(.*)$/u.exec(s);
  if(prefix)return prefix[1]+inner(prefix[2],depth+1);
  if(s.includes(' → '))return s.split(' → ').map(part=>inner(part,depth+1)).join(' → ');

  if(cached.has(s))return cached.get(s);
  prepare();let value;
  const k=s.toLowerCase(),clean=k.replace(/[^а-яё]+/gu,' ').trim(),tokens=[...new Set(clean.split(' '))].slice(0,20);
  if(s.length<700){
   let best=0;
   for(const token of tokens)for(const p of templates.get(token)||[]){
    if(p.weight<=best)break;
    const m=p.matcher.exec(s);if(!m)continue;
    const args=Object.create(null);
    p.marks.forEach((v,i)=>{const a=m[i+1];args[v]=a===s?fallback(a):inner(a,depth+1);});
    const v=p.en.replace(slot,(_,i)=>args[i]??'');
    if(v){value=casing(s,v);best=p.weight;}
   }
  }
  if(!value)value=fallback(s);
  if(ru.test(value)&&!missing.has(s)&&missing.size<300)missing.set(s,value);
  if(cached.size>2400)cached.clear();
  cached.set(s,value);return value;
 }
 function t(raw){
  if(language!=='en'||typeof raw!=='string'||!ru.test(raw))return raw;
  const s=normalized(raw);return raw.match(/^\s*/u)[0]+inner(s)+raw.match(/\s*$/u)[0];
 }
 function skip(el){return !!el?.closest?.('script,style,textarea,[data-no-l10n]');}
 function node(n,restore){
  const v=n.nodeValue,orig=textRaw.get(n);
  if(restore){
   if(orig&&orig.en===v)n.nodeValue=orig.ru;
   textRaw.delete(n);return;
  }
  if(!v||!ru.test(v)||skip(n.parentElement)||orig?.en===v)return;
  const en=t(v);
  if(en!==v){textRaw.set(n,{ru:v,en});n.nodeValue=en;}
 }
 function element(el,restore){
  if(skip(el))return;
  let previous=attrRaw.get(el);if(!previous){if(restore)return;previous={};}
  for(const a of attrs){
   const v=el.getAttribute(a),p=previous[a];
   if(restore){if(p&&p.en===v)el.setAttribute(a,p.ru);continue;}
   if(!v||!ru.test(v)||p?.en===v)continue;
   const en=t(v);if(en!==v){previous[a]={ru:v,en};el.setAttribute(a,en);}
  }
  if(restore)attrRaw.delete(el);else if(Object.keys(previous).length)attrRaw.set(el,previous);
 }
 function scan(n,restore=false){
  if(n.nodeType===3){node(n,restore);return;}
  if(n.nodeType!==1||skip(n))return;
  element(n,restore);
  for(const c of n.childNodes)scan(c,restore);
 }
 function sync(){
  document.documentElement.lang=language;
  if(language==='ru'){
   watch?.disconnect();scan(document.documentElement,true);
   return;
  }
  prepare();scan(document.documentElement);
  if(!watch)watch=new MutationObserver(records=>{
   for(const r of records){
    if(r.type==='characterData'){node(r.target,false);continue;}
    if(r.type==='attributes'){element(r.target,false);continue;}
    for(const n of r.addedNodes)scan(n);
   }
  });
  watch.observe(document.documentElement,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:attrs});
 }
 function set(next){
  const v=next==='en'?'en':'ru';if(language===v)return false;
  language=v;try{localStorage.setItem(key,v);}catch{}
  sync();document.dispatchEvent(new CustomEvent('game-locale54',{detail:v}));return true;
 }
 function start(){
  // Canvas marks and SVG DOM labels both localize; background art and audio do not.
  for(const k of ['fillText','strokeText']){
   const p=globalThis.CanvasRenderingContext2D?.prototype,old=p?.[k];
   if(old)p[k]=function(label,...rest){return old.call(this,t(label),...rest);};
  }
  sync();
 }
 return Object.freeze({language:()=>language,locale:()=>language==='en'?'en-US':'ru-RU',t,set,start,missing:()=>Array.from(missing)});
})();
Locale54.start();
