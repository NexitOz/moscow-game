'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const context=vm.createContext({Combat:{maxHP:()=>32}});
for(const file of ['encounters42.js','economy43.js','encounters43.js','cherk44.js'])vm.runInContext(fs.readFileSync('assets/'+file,'utf8'),context,{filename:file});
const [N,E,Ec]=vm.runInContext('[Cherk44,Encounters43,Economy43]',context);
const save=s=>JSON.parse(JSON.stringify(s)),fixture=(branch='work')=>({zone:N.hall,x:17,y:21,hp:31,minute:505,flags:{},parts:2,inventory:{medkit:1,bread:2,rag:1},hub34:{marks:36},east43:{outcome:branch},enc43:{seed:15}});
const locate=(s,z,k)=>{
 s.zone=z;const p=N.at(s,k);assert.ok(p,k);s.x=p.x-(p.sprite?1:0);s.y=p.y;return s;
};
for(const [branch,price] of [['pay',3],['work',5],['fight',5],['audit',5]]){
 const s=fixture(branch);N.migrate(s);
 const text=N.panel(s,'ch44-rus').text;assert.ok(text.length>24);
 locate(s,N.hall,'ch44-selim');assert.ok(N.resolve(s,'ch44-selim','buywater'));assert.equal(Ec.wallet(s),36-price);
 assert.equal(N.resolve(s,'ch44-selim','buywater'),null);
 if(branch==='work'){assert.ok(N.resolve(s,'ch44-selim','claim'));assert.equal(s.parts,3);assert.equal(N.resolve(s,'ch44-selim','claim'),null);}
 assert.ok(N.allowed(s,N.hall));
}
{
 let s=fixture();N.migrate(s);locate(s,N.hall,'ch44-doc');assert.ok(N.resolve(s,'ch44-doc','medicine'));s.minute+=21;
 locate(s,N.street,'ch44-patient');assert.ok(N.resolve(s,'ch44-patient','treat').film.includes('onTime'));
 assert.equal(s.inventory.medkit,0);assert.equal(Ec.wallet(s),48);assert.equal(s.cherk44.witness,true);
 locate(s,N.hall,'ch44-rus');assert.ok(N.resolve(s,'ch44-rus','start').film.includes('listen'));
 locate(s,N.relay,'ch44-console');assert.equal(N.resolve(s,'ch44-console','both'),null);
 locate(s,N.relay,'ch44-reserve');assert.ok(N.resolve(s,'ch44-reserve','fit'));assert.equal(s.parts,0);
 locate(s,N.relay,'ch44-console');assert.ok(N.resolve(s,'ch44-console','both'));
 assert.equal(N.resolve(s,'ch44-console','tape'),null);
 locate(s,N.hall,'ch44-rus');assert.ok(N.resolve(s,'ch44-rus','report').film.includes('both'));
 assert.equal(Ec.wallet(s),80);s=save(s);N.migrate(s);assert.equal(N.resolve(s,'ch44-rus','report'),null);
 assert.equal(Ec.wallet(s),80);assert.equal(s.cherk44.done,true);
}
{
 let s=fixture('fight');N.migrate(s);locate(s,N.hall,'ch44-doc');N.resolve(s,'ch44-doc','medicine');
 locate(s,N.hall,'ch44-rus');N.resolve(s,'ch44-rus','start');s.minute+=48;
 s=save(s);N.migrate(s);const u=N.tick(s,s.x,s.y);assert.match(u.log,/Олега перевели/);assert.match(u.log,/закрылось/);
 assert.equal(N.at(s,'ch44-oleghall').a,'ch44-oleghall');assert.equal(N.resolve(s,'ch44-rus','report'),null);
 locate(s,N.hall,'ch44-doc');assert.ok(N.resolve(s,'ch44-doc','acklate').film.includes('late'));
 locate(s,N.street,'ch44-sketch');assert.ok(N.interact(s,'ch44-sketch').log.includes('Блокнот'));
 locate(s,N.hall,'ch44-rus');assert.ok(N.resolve(s,'ch44-rus','report').film.includes('lost'));assert.equal(Ec.wallet(s),36);
 assert.equal(s.cherk44.done,true);
}
for(const outcome of ['people','tape']){
 const s=fixture('audit');N.migrate(s);
 locate(s,N.hall,'ch44-rus');N.resolve(s,'ch44-rus','start');
 locate(s,N.relay,'ch44-console');assert.ok(N.resolve(s,'ch44-console',outcome));
 locate(s,N.hall,'ch44-rus');assert.ok(N.resolve(s,'ch44-rus','report').film.includes(outcome));
 assert.equal(!!N.at(s,'ch44-ref'),outcome==='people');
 assert.equal(Ec.wallet(s),outcome==='tape'?54:58);
}
let titles=new Set(),positions=new Set();
for(let i=0;i<512;i++){
 const a=fixture(i%2?'work':'audit');a.zone=i%4?N.street:N.hall;a.enc43.seed=i;
 const c=save(a);N.migrate(a);N.migrate(c);N.arrival(a);N.arrival(c);
 assert.equal(JSON.stringify(E.current(a)),JSON.stringify(E.current(c)));
 const e=E.current(a);titles.add(e.id);positions.add(e.site.join());
 assert.match(e.id,/^ch44/);
 [a.x,a.y]=e.site;N.tick(a,a.x,a.y);const p=E.point(a);assert.ok(p);
 const r=N.resolve(a,p.a,'pass');assert.ok(r?.closed);assert.equal(N.resolve(a,p.a,'pass'),null);
}
assert.equal(titles.size,6);assert.ok(positions.size>=5);
console.log('PASS 0.44 rules: 512 consistent seeds, 6 local encounters, previous faction outcomes, protected wallet, two clocks, 4 distinct endings, alternative recovery, once-only rewards.');
