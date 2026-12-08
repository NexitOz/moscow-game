'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const context=vm.createContext({Combat:{maxHP:()=>32},items:{water:{name:'Бутылка воды'},bread:{name:'Хлеб'},rag:{name:'Перевязь'},medkit:{name:'Аптечка'},rounds:{name:'Патроны'}}});
for(const f of ['encounters42.js','economy43.js','rok-events45.js','rok45.js'])vm.runInContext(fs.readFileSync('assets/'+f,'utf8'),context,{filename:f});
const [N,E,Ec]=vm.runInContext('[Rok45,RokEvents45,Economy43]',context);
const save=s=>JSON.parse(JSON.stringify(s)),fixture=(branch='lost')=>({zone:N.market,x:17,y:21,hp:24,parts:2,minute:505,flags:{},inventory:{medkit:1,bread:2,rag:2,water:3},hub34:{marks:36},cherk44:{relay:branch,done:true},rokEvents45:{seed:15}});
const g=(s,z,k)=>{
 s.zone=z;const id='r45-'+k,p=N.at(s,id);assert.ok(p,k);s.x=p.x-(p.sprite?1:0);s.y=p.y;return id;
};
const open=(s,z,k)=>N.interact(s,g(s,z,k));
const act=(s,z,k,a)=>N.resolve(s,g(s,z,k),a);
{
 const s=fixture();N.migrate(s);
 assert.ok(N.allowed(s,N.market));assert.equal(N.allowed(s,N.pass),false);
 assert.ok(open(s,N.market,'fore'));assert.equal(N.allowed(s,N.pass),false);
 assert.ok(act(s,N.loop,'keeper','escort'));assert.equal(s.minute,527);assert.ok(N.allowed(s,N.pass));
 assert.ok(open(s,N.pass,'route'));assert.equal(act(s,N.market,'fore','common'),null);
 assert.ok(act(s,N.market,'fore','crew').quest);assert.equal(Ec.wallet(s),50);
 assert.ok(open(s,N.pass,'cache'));assert.equal(s.parts,4);
 assert.equal(act(s,N.market,'fore','crew'),null);
}
{
 const s=fixture();N.migrate(s);open(s,N.market,'fore');
 act(s,N.market,'vendor','water-start');open(s,N.loop,'rationsbox');
 act(s,N.clinic,'doc','water-clinic');
 assert.equal(Ec.wallet(s),44);assert.equal(N.relations(s).common,2);
 assert.match(N.panel(s,'r45-vendor')?.text||'',/^$/); // Vendor belongs only to the platform.
 act(s,N.street,'courier','letter-start');open(s,N.clinic,'package');
 const got=act(s,N.market,'sister','letter-return');
 assert.ok(got.film.includes('given'));assert.equal(s.rok45.witness,true);
 assert.ok(N.allowed(s,N.pass));open(s,N.pass,'route');assert.equal(act(s,N.market,'fore','common').film,'common');
 assert.match(N.panel(s,'r45-vendor').opts[0].name,/3 новых рубля/);
 assert.equal(N.journal(s).filter(q=>q.status==='Завершено').length,2);
}
{
 const s=fixture('tape');N.migrate(s);open(s,N.market,'fore');
 act(s,N.loop,'mechanic','lights-start');open(s,N.street,'lampbox');assert.ok(act(s,N.loop,'mechanic','lights-finish'));
 assert.equal(s.parts,2);assert.ok(N.allowed(s,N.pass));assert.equal(s.minute,515);
 act(s,N.market,'registry','roster-start');open(s,N.clinic,'ledger');act(s,N.market,'registry','roster-seal');
 assert.equal(Ec.wallet(s),58);
 act(s,N.loop,'keeper','tram-start');open(s,N.pass,'tram-sign');act(s,N.loop,'keeper','tram-keep');
 assert.equal(N.at({...s,zone:N.pass},'r45-guide'),null);
 act(s,N.market,'board','shift');assert.equal(s.minute,1130);
 assert.ok(act(s,N.pass,'guide','shortcut'));assert.ok(N.allowed(s,N.market));
}
{
 let s=fixture();N.migrate(s);open(s,N.market,'fore');
 act(s,N.clinic,'doc','aid-start');s.minute+=24;
 assert.ok(act(s,N.street,'patient','aid-rag'));assert.equal(s.inventory.rag,1);assert.equal(s.hp,30);assert.equal(s.rok45.side.aid,'closed');
 s=fixture();N.migrate(s);
 act(s,N.clinic,'doc','aid-start');s=save(s);N.migrate(s);s.minute+=25;
 assert.match(N.tick(s,s.x,s.y).log,/просрочено/);assert.equal(s.rok45.side.aid,'failed');assert.equal(N.at(s,'r45-transferred').a,'r45-transferred');
 assert.equal(act(s,N.clinic,'doc','aid-start'),null);
}
{
 const s=fixture();N.migrate(s);open(s,N.market,'fore');
 act(s,N.street,'courier','letter-start');open(s,N.clinic,'package');assert.ok(act(s,N.market,'vendor','letter-sell').film.includes('sold'));
 assert.equal(Ec.wallet(s),48);assert.equal(act(s,N.market,'sister','letter-return'),null);
 act(s,N.loop,'keeper','escort');open(s,N.pass,'route');assert.equal(act(s,N.market,'fore','market').film,'market');assert.equal(Ec.wallet(s),48);
 const o=N.panel(s,'r45-vendor').opts.find(q=>q.action==='r45:buy/water');assert.match(o.name,/6 новых рублей/);
}
{
 // Pair of real local encounter leads opens a geographic gate and a council option.
 const find=(id,zone)=>{
  for(let seed=0;seed<8192;seed++){const s=fixture();s.zone=zone;s.rokEvents45.seed=seed;N.migrate(s);N.arrival(s);if(E.current(s)?.id===id){const [x,y]=E.current(s).site;N.tick(s,x,y);s.x=x-1;s.y=y;return s;}}throw Error(id);
 };
 const a=find('switch',N.loop);a.rok45.brief=true;assert.equal(N.allowed(a,N.pass),false);
 assert.equal(N.resolve(a,'rok45-event','fix').lead,'yardpass');assert.ok(N.allowed(a,N.pass));
 const b=find('observer',N.street);b.rok45.brief=true;b.rok45.escort=true;open(b,N.pass,'route');
 b.zone=N.street;const x=E.current(b).site;b.x=x[0]-1;b.y=x[1];assert.equal(N.resolve(b,'rok45-event','open').lead,'witness');
 assert.equal(act(b,N.market,'fore','common').film,'common');
}
console.log('PASS 0.45 rules: six independent side jobs, local pricing and map changes, all council outcomes, recipient and timer, no cash duplicates, both route leads, deterministic consequences.');
