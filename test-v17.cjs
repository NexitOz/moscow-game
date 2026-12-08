const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {chromium,devices}=require('playwright');
const host='https://zeroline.invalid';
const target=process.env.ASSET_ROOT||'build/apk17/assets';
const mime={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'application/javascript','.png':'image/png','.webp':'image/webp','.mp3':'audio/mpeg','.mp4':'video/mp4'};

async function serve(p,root=()=>target){
 await p.route(host+'/**',async r=>{
  const f=path.resolve(root(),new URL(r.request().url()).pathname.slice(1));
  if(!fs.existsSync(f))return r.fulfill({status:404,body:'Missing'});
  const type=mime[path.extname(f)];
  const range=r.request().headers().range;
  if(range&&['audio/mpeg','video/mp4'].includes(type)){
   const [lo,hi]=range.slice(6).split('-'),bytes=fs.readFileSync(f),start=Number(lo),end=hi?Math.min(Number(hi),bytes.length-1):bytes.length-1;
   return r.fulfill({status:206,contentType:type,headers:{'accept-ranges':'bytes','content-range':`bytes ${start}-${end}/${bytes.length}`},body:bytes.subarray(start,end+1)});
  }
  return r.fulfill({path:f,contentType:type});
 });
}
function instrumentation(){
 const buffers=new WeakMap(),ids=new WeakMap(),meters=[];
 const Native=AudioContext, nativeFetch=fetch, play=HTMLMediaElement.prototype.play, audio=new WeakMap();
 window.__sound=[];window.__voice=[];
 window.fetch=async(...a)=>{
  const response=await nativeFetch(...a), arr=response.arrayBuffer.bind(response), id=String(a[0]).split('/').pop().split('.')[0];
  response.arrayBuffer=async()=>{const array=await arr();buffers.set(array,id);return array;};return response;
 };
 window.AudioContext=class extends Native{
  constructor(...a){super(...a);window.__audio=this;this.__record=this.createMediaStreamDestination();}
  createGain(){
   const gain=super.createGain(), connect=gain.connect.bind(gain);
   gain.connect=(dest,...args)=>{
    if(dest===this.destination){
     const m=this.createAnalyser();m.fftSize=1024;
     connect(m);connect(this.__record);meters.push(m);
    }
    return connect(dest,...args);
   };
   return gain;
  }
  decodeAudioData(data){return super.decodeAudioData(data).then(buffer=>{ids.set(buffer,buffers.get(data));return buffer;});}
  createBufferSource(){
   const src=super.createBufferSource(),start=src.start.bind(src),stop=src.stop.bind(src);
   src.start=(...a)=>{const entry={id:ids.get(src.buffer),loop:src.loop,start:performance.now(),when:a[0]??this.currentTime,rate:src.playbackRate.value,source:src,rms:0,ends:0};
    const pcm=src.buffer.getChannelData(0), stride=13;
    for(let i=0;i<pcm.length;i+=stride)entry.rms+=pcm[i]**2;
    entry.rms=Math.sqrt(entry.rms/Math.ceil(pcm.length/stride));
    __sound.push(entry);
    src.addEventListener('ended',()=>entry.ends=performance.now(),{once:true});
    return start(...a);};
   src.stop=(...a)=>{const entry=__sound.findLast(e=>e.source===src);if(entry)entry.stop=a[0]??0;return stop(...a);};
   return src;
  }
 };
 HTMLMediaElement.prototype.play=function(...args){
  if(this.src.includes('/media/voice/')){
   const mic=window.__audio;
   if(mic&&!audio.has(this)){const source=mic.createMediaElementSource(this);source.connect(mic.destination);source.connect(mic.__record);audio.set(this,source);}
   __voice.push({id:this.src.split('/').pop().split('.')[0],a:this});
  }
  return play.apply(this,args);
 };
 window.__rms=k=>{const m=meters[k];if(!m)return 0;const a=new Float32Array(m.fftSize);m.getFloatTimeDomainData(a);return Math.sqrt(a.reduce((sum,z)=>sum+z*z,0)/a.length);};
}
async function run(){
 const browser=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/chromium',headless:true,args:['--no-sandbox','--autoplay-policy=no-user-gesture-required']});
 let root='build/apk16/assets';
 try{
  const p=await browser.newPage({...devices['Pixel 7'],viewport:{width:915,height:412},screen:{width:915,height:412}});
  p.setDefaultTimeout(7500);
  const errors=[],failed=[];
  p.on('pageerror',err=>errors.push(err.message));
  p.on('response',r=>{if(r.status()>=400&&r.url().includes('/media/'))failed.push(r.url());});
  await p.addInitScript(instrumentation);
  await serve(p,()=>root);
  const front=k=>p.locator('[data-front="'+k+'"]:visible').tap();
  const act=k=>p.locator('[data-do="'+k+'"]:visible').first().tap();
  const tab=k=>p.locator('.console [data-tab="'+k+'"]').tap();
  await p.goto(host+'/index.html');await front('skip');
  const base=await p.evaluate(()=>({...defaults(),x:2,y:4,origin:'rail',ending:'Ответившие',flags:{ira:true,rat:true,valve:true},inventory:{water:1,rag:1,bread:1},xp:34,seen:{square:true}}));
  root=target;
  async function load(state){
   await p.evaluate(s=>{if(Front.playing())Front.fromGame();localStorage.setItem('zero-line-01-v1',JSON.stringify(s));},state);
   await p.reload();await front('skip');await front('load');await front('load:auto');
   await p.waitForFunction(()=>Front.playing()&&__audio?.state==='running');
  }
  const saw=(id,n=0)=>p.waitForFunction(([test,n])=>__sound.slice(n).some(s=>s.id?.startsWith(test)&&s.rms>.005),[id,n]);
  const no=()=>p.evaluate(()=>__sound.length);
  const signal=k=>p.waitForFunction(k=>__rms(k)>.001,k);
  const quiet=k=>p.waitForFunction(k=>__rms(k)<.0002,k);
  const voice=id=>p.waitForFunction(id=>__voice.some(v=>v.id===id&&!v.a.paused&&v.a.currentTime>.045),id);
  await load(base);
  await saw('air_surface');await saw('music_surface');await signal(1);await signal(2);
  await tab('story');await act('act:kiosk');await saw('step_gravel');await saw('crate');if(await p.evaluate(()=>typeof LootUI!=='undefined'))await act('loottake:all');await p.waitForFunction(()=>S.flags.kiosk&&S.inventory.water===2);
  await tab('pack');await act('use:water');await saw(await p.evaluate(()=>typeof useTiming==='object'?'use_water':'drink'));
  await p.waitForFunction(()=>typeof useScene==='undefined'||!useScene);
  await act('go:station');await saw('air_station');await saw('music_station');await saw('door');
  await tab('story');await act('act:ira');
  const musicLevel=await p.evaluate(()=>__sound.filter(x=>x.id==='music_station').length);
  await voice('ira_water');await p.waitForFunction(()=>NpcVoice.playing());
  assert.equal(await p.evaluate(()=>__sound.filter(x=>x.id==='music_station').length),musicLevel,'duck, do not restart');

  let cut=await no();
  await act('go:prospekt');await saw('tunnel',cut);await saw('air_service',cut);await saw('step_tile',cut);
  await p.locator('#metro-arrival:visible').getByText('Проспект Мира',{exact:true}).waitFor();
  await saw('arrival',cut);await voice('metro_prospekt');
  await p.locator('#metro-arrival').waitFor({state:'hidden'});
  cut=await no();
  await act('go:station');await saw('tunnel',cut);await voice('metro_komsomol');
  await p.locator('#metro-arrival').waitFor({state:'hidden'});

  await tab('settings');
  const pressed=k=>p.locator('[data-do="'+k+'"]:visible').first().getAttribute('aria-pressed');
  await act('audio:music');assert.equal(await pressed('audio:music'),'false');await quiet(2);await signal(1);
  cut=await no();await act('audio:music');await saw('music_station',cut);await signal(2);
  await act('audio:ambience');await quiet(1);await signal(2);
  cut=await no();await act('audio:ambience');await saw('air_station',cut);await signal(1);
  await act('sound');assert.equal(await pressed('sound'),'false');await quiet(0);
  cut=await no();await act('go:prospekt');await voice('metro_prospekt');
  assert.equal(await p.evaluate(n=>__sound.slice(n).some(s=>s.id==='tunnel'||s.id?.startsWith('step_')),cut),false,'voices are not effects');
  await p.locator('#metro-arrival').waitFor({state:'hidden'});
  await tab('settings');await act('voices');await act('audio:music');
  await act('title');await quiet(1);await quiet(2);
  await front('settings');
  for(const [key,value] of [['audio:music','false'],['audio:ambience','true'],['npcvoices','false'],['effect','false']]){
   assert.equal(await p.locator('[data-front="'+key+'"]:visible').getAttribute('aria-pressed'),value,key);
  }
  await p.reload();await front('skip');await front('load');await front('load:auto');
  await saw('air_station');await quiet(2);assert.equal(await p.evaluate(()=>NpcVoice.enabled()),false);
  await tab('settings');await act('sound');await act('voices');await act('audio:music');await signal(2);
  cut=await no();await act('go:station');await saw('tunnel',cut);await voice('metro_komsomol');
  await p.evaluate(()=>window.handleAppVisibility(false));await quiet(0);await quiet(1);await quiet(2);
  assert.ok(await p.evaluate(()=>__voice.at(-1).a.paused));await p.evaluate(()=>window.handleAppVisibility(true));await signal(1);await signal(2);
  assert.deepEqual(errors,[]);assert.deepEqual(failed,[]);
  console.log('PASS 0.17: decoded sound and live output, object/footstep/metro and both spoken stations, complete passage, crossfade, independence + persistent controls (both menus), background suspend and resume, old save.');
 }finally{await browser.close();}
}
if(require.main===module)run().catch(e=>{console.error(e);process.exit(1);});
module.exports={serve,instrumentation,host,target};
