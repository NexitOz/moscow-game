(function(root,factory){
 const api=factory();
 if(typeof module==='object'&&module.exports)module.exports=api;else root.Economy43=api;
})(typeof globalThis==='object'?globalThis:this,function(){
 'use strict';
 const caches=Object.freeze({kiosk:[2,4],locker:[1,3],bench:[1,2],yardcache:[2,4],levcache:[2,4],relaykit:[1,3],depotarm:[2,5],depotguard:[1,4],gardensupply:[2,5]});
 // Approximate baseline per unit, not an offer; local stock and faction prices may differ.
 const appraisals=Object.freeze({water:4,bread:3,vodka:6,rag:5,medkit:11,knife:8,pistol:24,rounds:3,carbine:49,scatter:44,cartridges:4,buckshot:4,coat:10,raiderjacket:22,vest:39,rig49:128,plate49:166,
  grenade41:14,cells41:7,frost41:76,stroke41:86,glow41:62,ray41:104,parts:3});
 const value=(k,n=1)=>Object.prototype.hasOwnProperty.call(appraisals,k)&&Number.isSafeInteger(n)&&n>0?appraisals[k]*n:0;
 const pockets=Object.freeze({lev:[2,5],roadraider:[3,7],stationmerc:[5,9],eastcopper43:[8,14]});
 const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
 const count=n=>Number.isSafeInteger(n)&&n>=0?n:0;
 const valid=n=>Number.isSafeInteger(n)&&n>=0;
 const key=k=>typeof k==='string'&&/^[a-z0-9][a-z0-9-]{0,80}$/i.test(k)&&!['constructor','prototype'].includes(k);
 function migrate(s,random=Math.random){
  const legacy=s.hub34?.marks,plain=Object.getOwnPropertyDescriptor(s,'marks');
  if(!s.hub34||typeof s.hub34!=='object'||Array.isArray(s.hub34))s.hub34={};
  s.hub34.marks=valid(legacy)?legacy:count(plain?.value);
  if(!plain?.get)Object.defineProperty(s,'marks',{configurable:true,enumerable:false,get(){return count(this.hub34.marks);},set(n){this.hub34.marks=count(n);}});
  const r=s.economy43,seed=Number.isInteger(r?.seed)?r.seed>>>0:Math.floor(random()*0x100000000)>>>0;
  if(r?.seed===seed&&r.cache&&r.quest)return r;
  return s.economy43={seed,cache:r?.cache&&typeof r.cache==='object'&&!Array.isArray(r.cache)?r.cache:{},quest:r?.quest&&typeof r.quest==='object'&&!Array.isArray(r.quest)?r.quest:{}};
 }
 const wallet=s=>count(s?.hub34?.marks??s?.marks);
 function credit(s,n){
  if(!valid(n)||!n)return 0;
  migrate(s);const v=wallet(s)+n;if(!valid(v))return 0;
  s.marks=v;return n;
 }
 function debit(s,n){
  if(!valid(n)||wallet(s)<n)return false;
  migrate(s);s.marks=wallet(s)-n;return true;
 }
 function money(n){
  n=count(n);const d=n%10,h=n%100;
  return n+' '+(h>=11&&h<=14?'новых рублей':d===1?'новый рубль':d>=2&&d<=4?'новых рубля':'новых рублей');
 }
 function draw(seed,label,[a,b]){
  let x=(seed^2166136261)>>>0;
  for(let i=0;i<label.length;i++)x=Math.imul(x^label.charCodeAt(i),16777619)>>>0;
  x=Math.imul(x^(x>>>16),0x7feb352d);x=Math.imul(x^(x>>>15),0x846ca68b);
  return a+((x^(x>>>16))>>>0)%(b-a+1);
 }
 function openCache(s,id,fresh){
  if(!fresh||!key(id)||(!own(caches,id)&&!id.startsWith('stash28-')&&!id.startsWith('sok-cache-')))return 0;
  const r=migrate(s);
  if(!own(r.cache,id))r.cache[id]=draw(r.seed,'cache:'+id,caches[id]||(id.startsWith('sok-cache-')?[3,8]:[1,3]));
  return count(r.cache[id]);
 }
 function markBody(s,b){
  if(!b||!own(pockets,b.id)||own(b,'money43'))return 0;
  const r=migrate(s);
  const road=s.road25;
  b.money43=draw(r.seed,'pocket:'+b.id+':'+(b.id==='roadraider'?[road?.from,road?.to,s.minute].join('/'):'unique'),pockets[b.id]);
  return b.money43;
 }
 function pile(s,id,body){
  if(body)return count(body.money43);
  return key(id)?count(s?.economy43?.cache?.[id]):0;
 }
 function take(s,id,body){
  const n=pile(s,id,body);if(!n||!credit(s,n))return 0;
  if(body)body.money43=0;else s.economy43.cache[id]=0;
  return n;
 }
 function award(s,id,n){
  if(!key(id))return 0;
  const r=migrate(s);
  if(own(r.quest,id)||!credit(s,n))return 0;
  r.quest[id]=true;return n;
 }
 return Object.freeze({migrate,wallet,credit,debit,money,value,draw,openCache,markBody,pile,take,award,caches,pockets});
});
