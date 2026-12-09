'use strict';
// Touch-first smoke & regression against assets extracted from the candidate APK.
const assert=require('node:assert/strict'),fs=require('node:fs');
const {chromium,devices}=require('playwright');
const {host,serve,instrumentation}=require('./test-v17.cjs');
const PROOF=process.env.PROOF||'build/kursk50-ui',ROOT=process.env.ASSET_ROOT||'assets';
const STREET='kursk50-street',HALL='kursk50-hall',YARD='kursk50-yard';
(async()=>{
 fs.mkdirSync(PROOF,{recursive:true});
 const browser=await chromium.launch({executablePath:process.env.CHROME||undefined,args:['--no-sandbox','--autoplay-policy=no-user-gesture-required']});
 let p;
 try{
  p=await browser.newPage({...devices['Pixel 7'],deviceScaleFactor:1,viewport:{width:915,height:412},screen:{width:915,height:412}});
  p.setDefaultTimeout(15500);
  const errors=[],bad=[];
  p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400)bad.push(r.url())});
  await p.addInitScript(instrumentation);await serve(p,()=>ROOT);
  const front=k=>p.locator('[data-front="'+k+'"]:visible').tap();
  const key=k=>p.locator('[data-do="'+k+'"]:visible').first(),tap=k=>key(k).tap();
  const wait=(fn,arg)=>p.waitForFunction(fn,arg);const story=()=>p.locator('.console [data-tab="story"]').tap();
  const snap=()=>p.evaluate(()=>structuredClone(S));const shot=n=>p.screenshot({path:PROOF+'/'+n+'.png',scale:'css'});
  const region=z=>wait(id=>S.zone===id&&!S.onMap&&!motion,z);
  const go=async z=>{await tap('go:'+z);await region(z);};
  const action=async k=>{if(!(await key(k).isVisible()))await story();await tap(k);};
  const talk=async k=>{await action('act:'+k);await wait(k=>(inTalk===k||inTalk==='loot:'+k)&&!motion,k);};
  const bye=()=>tap('act:dismiss');const maybeBye=async()=>{if(await key('act:dismiss').isVisible())await bye();};
  const movie=k=>p.locator('#film42[data-scene="kursk50-'+k+'"]:visible');
  const played=id=>wait(id=>__voice.some(a=>a.id===id&&!a.a.paused&&a.a.currentTime>.06),id);
  const openVoice=async k=>{await movie(k).waitFor();await played(K[k]);};
  const K={opening:'ks50_radio_open',public:'ks50_nika_public',contract:'ks50_nika_contract'};
  const skip=()=>p.locator('[data-kurskfilm50=skip]:visible').tap();
  const hide=on=>p.evaluate(shown=>{window.handleAppVisibility(shown);},on);
  async function load(seed){
   await p.evaluate(s=>{if(Front.playing())Front.fromGame();localStorage.setItem('zero-line-01-v1',JSON.stringify(s));},seed);
   await reopen();
  }
  async function reopen(){
   await p.reload();assert.equal(await p.locator('#front').getAttribute('data-page'),'intro');
   await front('skip');await front('load');await front('load:auto');
   await wait(()=>Front.playing()&&Object.values(plates).every(i=>i.complete&&i.naturalWidth));
  }
  async function fromMap(s){
   await load(s);await wait(()=>CityUI29.active()&&CityTravel30.active());
   await p.locator('#moscow29 [data-city29="enter:portal:5.71"]').tap();await region(STREET);
   const v=(await snap()).campaign24.stations;
   assert.equal(v['5.71'],undefined,'Finding a surface entrance is not a station visit');
   assert.equal(v['3.70'],undefined,'The neighboring line is not this portal');
  }
  async function waitByPulse(k){
   await tap('p47:'+k);assert.match(await p.locator('.p47-preview').innerText(),/Ожидание может изменить его исход/);
   await tap('p47:commit');
  }
  async function approachEvent(){
   await wait(()=>!!KurskEvents50.current(S));
   for(let walk=0;walk<8&&await p.evaluate(()=>KurskEvents50.current(S).phase==='idle');walk++){
    const step=await p.evaluate(()=>{
     const e=KurskEvents50.current(S),r=C.getBoundingClientRect();
     const [a,b]=e.site,dist=(x,y)=>Math.abs(x-a)+Math.abs(y-b);
     const cs=[];
     for(let dx=-3;dx<=3;dx++)for(let dy=-3;dy<=3;dy++){
      const end={x:a+dx,y:b+dy};if(Math.abs(dx)+Math.abs(dy)>3)continue;
      const path=route(S,end,null,true);if(!path?.length)continue;
      for(const [x,y] of path){
       if(gateAt(x,y)||dist(x,y)>=dist(S.x,S.y))continue;
       const [u,v]=iso(x,y),sx=r.left+(u*camera.z+camera.x)*r.width/view.w,sy=r.top+(v*camera.z+camera.y)*r.height/view.h;
       if(sx<10||sx>innerWidth-15||sy<45||sy>r.bottom-16||document.elementFromPoint(sx,sy)!==C||hitPoint(u,v))continue;
       cs.push({x,y,sx,sy,score:dist(x,y)});
      }
     }
     return cs.sort((a,b)=>a.score-b.score)[0];
    });
    assert.ok(step,'A reachable event-area route must accept a real canvas touch');
    await p.touchscreen.tap(step.sx,step.sy);
    await wait(([x,y])=>S.x===x&&S.y===y&&!motion,[step.x,step.y]);
   }
   await wait(()=>KurskEvents50.current(S)?.phase==='open'&&!motion);
   await talk('ks50-event');
   return p.evaluate(()=>structuredClone(KurskEvents50.current(S)));
  }
  const nightSeed=base=>p.evaluate(b=>{
   const pick=(s,z)=>KurskEvents50.arrival({...s,zone:z,onMap:false},KurskWorld50.eventSites[z]);
   for(let i=0;i<4096;i++){
    const s={...b,kurskEvents50:{seed:i}};
    const carry=structuredClone(s);
    // Three genuine entries, not pinned in-game cards.
    const a=pick(carry,KurskWorld50.street);
    const y=pick(carry,KurskWorld50.yard);
    if(a?.id==='cups'&&y?.id==='gate')return s;
   }
   return null;
  },base);
  await p.goto(host+'/index.html');assert.equal(await p.locator('#front').getAttribute('data-page'),'intro');await front('skip');
  const old=await p.evaluate(()=>({...defaults(),origin:'guard',run:true}));
  await load(old);await region('square');assert.match(await p.locator('#place').innerText(),/вокзалов/i);
  await talk('kiosk');
  if(await key('loottake:all').isVisible())await tap('loottake:all');
  await wait(()=>S.inventory.water>0&&!motion);
  const base=await p.evaluate(()=>{
   const raw=Moscow29.coords(KurskWorld50.portal.lat,KurskWorld50.portal.lng);
   const point=CityWalk30.walkable(raw)?raw:CityWalk30.snap(raw,28);
   return {...defaults(),origin:'guard',run:true,hp:26,hunger:0,thirst:0,minute:1270,inventory:{moscowmap:1,water:3,bread:3,rag:1},flags:{ira:true},hub34:{marks:40},onMap:true,mapAt:'square',city30:{open:true,pos:point,seen:{},entrances:{'5.71':true},trip:null}};
  });
  const fixtures=await nightSeed(base);assert.ok(fixtures);
  await fromMap(fixtures);
  assert.equal(await p.evaluate(()=>Daylight47.environment(S)),'outdoor');
  assert.equal(await p.evaluate(()=>terrain47()),'urban');
  console.log('night street encounter and persistence');
  const friendly=await approachEvent();assert.ok(friendly.night);assert.equal(friendly.id,'cups');
  await shot('01-friendly');await tap('ksEvent50:carry');
  assert.equal((await snap()).kurskEvents50.leads.clinicTip,true);
  await talk('ks50-board');await bye();
  const evidence=(await snap()).kurskStory50;assert.ok(evidence.deadline);
  await go(YARD);
  assert.equal(await p.evaluate(()=>Daylight47.environment(S)),'outdoor');
  const danger=await approachEvent();assert.ok(danger.night);assert.equal(danger.id,'gate');
  await shot('02-retreat');const before=(await snap()).minute;await tap('ksEvent50:retreat');
  assert.equal((await snap()).minute,before+9);assert.equal((await snap()).enemy,null);
  await talk('ks50-ledger');await bye();
  await talk('ks50-tags');await bye();await talk('ks50-loader');await tap('ks50choose:quietLabels');await bye();
  await p.locator('#pulse47-btn').tap();
  assert.match(await p.locator('.pulse47').innerText(),/накладная действительна до/);
  await waitByPulse('wait180');await waitByPulse('wait60');
  assert.match(await p.locator('.pulse47').innerText(),/накладная просрочена/);
  await shot('03-deadline');await tap('p47:close');
  assert.ok((await snap()).minute>evidence.deadline);
  assert.equal((await snap()).kurskStory50.expired,true);
  assert.equal((await snap()).log.filter(x=>x.startsWith('Накладная просрочена.')).length,1);
  console.log('opening film resumes after background, no manual skip');
  await go(HALL);assert.equal(await p.evaluate(()=>Daylight47.environment(S)),'lit');await openVoice('opening');
  await wait(()=>+document.querySelector('#film42 progress').value>.4);
  await hide(false);assert.equal(await movie('opening').getAttribute('data-paused'),'true');
  const time=()=>p.locator('#film42 progress').evaluate(e=>e.value);
  const pausedTime=await time();await p.waitForTimeout(500);assert.ok(Math.abs((await time())-pausedTime)<.03);
  assert.ok(await p.evaluate(id=>__voice.filter(a=>a.id===id).every(a=>a.a.paused),K.opening));
  await hide(true);await openVoice('opening');assert.equal(await movie('opening').getAttribute('data-paused'),'false');
  await wait(()=>document.querySelector('#film42').dataset.shot==='2');await shot('03-film-resumed');
  await movie('opening').waitFor({state:'hidden'});assert.equal((await snap()).kurskFilm50.seen.opening,true);
  assert.equal(await p.locator('.shell').evaluate(e=>e.inert),false);
  assert.equal((await snap()).campaign24.stations['5.71'],true);
  assert.equal((await snap()).campaign24.stations['3.70'],undefined);
  await talk('ks50-cabinet');await bye();await talk('ks50-medic');
  assert.match(await key('ks50choose:nightBox').innerText(),/ночную смену/);
  const oldRags=(await snap()).inventory.rag||0;await tap('ks50choose:nightBox');
  assert.equal((await snap()).inventory.rag,oldRags+1);
  assert.equal(await key('ks50choose:nightBox').count(),0);await bye();
  await talk('ks50-dispatcher');await played('ks50_nika_expired');
  assert.equal(await key('ks50choose:contract').count(),0);await bye();
  await go(YARD);await talk('ks50-ledger');await tap('ks50choose:renew');await bye();
  await go(HALL);await talk('ks50-dispatcher');assert.ok(await key('ks50choose:public').isVisible());
  console.log('contract ending and reload');
  await tap('ks50choose:contract');await openVoice('contract');await skip();
  await p.waitForTimeout(300);
  assert.equal(await p.evaluate(()=>inTalk),false);
  assert.ok(await p.evaluate(id=>__voice.filter(a=>a.id===id).every(a=>a.a.paused),K.contract),'The skipped line must not start a second time in its dialogue');
  await maybeBye();await reopen();await region(HALL);
  assert.equal(await p.locator('#film42').isVisible(),false);
  const result=await snap();assert.equal(result.kurskStory50.main,'contract');assert.equal(result.kurskStory50.renewed,true);
  assert.equal(result.kurskStory50.sides.labels,'quietLabels');assert.equal(result.kurskEvents50.leads.clinicTip,true);
  assert.equal(result.kurskStory50.sides.medicine,'nightBox');
  assert.ok(result.sokol41.enc42.entries.some(e=>e.code===friendly.code));assert.ok(result.sokol41.enc42.entries.some(e=>e.code===danger.code&&e.outcome==='retreated'));
  await action('enc42:journal');assert.match(await p.locator('#enc42-dialog').innerText(),new RegExp(danger.code));await p.locator('#enc42-close').tap();
  assert.equal(await key('ks50-short-yard').isEnabled(),true);await tap('ks50-short-yard');await region(YARD);
  assert.equal((await snap()).kurskEvents50.zones[YARD].code,danger.code);
  await go(STREET);await action('citymap');await wait(()=>CityUI29.active()&&CityTravel30.active());
  console.log('public branch, remaining side jobs, actual market price');
  await fromMap({...base,minute:695});
  await talk('ks50-board');await bye();await talk('ks50-lamps');await bye();await talk('ks50-broker');
  await tap('ks50choose:marked');await bye();
  await go(YARD);await talk('ks50-ledger');await bye();await go(HALL);await openVoice('opening');await skip();
  await talk('ks50-cabinet');await bye();await talk('ks50-medic');assert.equal(await key('ks50choose:nightBox').count(),0);await tap('ks50choose:fieldBox');await bye();
  await talk('ks50-dispatcher');await tap('ks50choose:public');await openVoice('public');await skip();await maybeBye();
  assert.equal((await snap()).kurskStory50.sides.medicine,'fieldBox');
  assert.ok(await key('ks50-short-yard').isDisabled());await talk('ks50-queue');await bye();await go(STREET);await talk('ks50-broker');
  assert.match(await key('ksMarket50:water').innerText(),/4 новых рубля/);const budget=(await snap()).hub34.marks;
  await tap('ksMarket50:water');assert.equal((await snap()).hub34.marks,budget-4);
  assert.deepEqual(errors,[]);assert.deepEqual(bad,[]);
  console.log('PASS mobile APK: original start, physical atlas entrance, night event selection and one-time rewards, Pulse-driven expiration and recovery, complete/resumed sound scene, both split endings, three side quests, post-reload control & equipment compatibility covered separately.');
 }catch(e){if(p){await p.screenshot({path:PROOF+'/failed.png'}).catch(()=>{});console.error(await p.evaluate(()=>typeof S==='undefined'?null:({zone:S.zone,xy:[S.x,S.y],minute:S.minute,inTalk,ks:S.kurskStory50,event:KurskEvents50.current(S),log:S.log.slice(0,6)})).catch(()=>null));}throw e;}
 finally{await browser.close();}
})().catch(err=>{console.error(err);process.exit(1);});
