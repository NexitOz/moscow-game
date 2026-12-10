'use strict';
// Composited field equipment for the existing isometric sprite sheets. Anchors
// are measured in units of rendered actor height, before camera/pose mirroring.
const GearLook49=Object.freeze((()=>{
 const profiles={
  idle:[-.015,-.79,.215,.32,.153,-.515,.70],
  walk:[-.029,-.82,.22,.33,.213,-.51,.64],
  step:[-.016,-.81,.22,.34,.222,-.56,.84],
  strike:[-.062,-.85,.244,.33,.398,-.62,-.09],
  fire:[-.099,-.86,.206,.32,.251,-.834,-.08],
  crouch:[.001,-.78,.24,.31,.290,-.508,.65],
  reach:[-.057,-.77,.237,.33,.399,-.317,.46],
  flinch:[-.019,-.77,.218,.32,.14,-.50,.65],
  talk:[-.017,-.80,.211,.32,.17,-.55,.55],
  levidle:[-.032,-.80,.189,.35,.064,-.54,.9],
  levfire:[-.087,-.865,.193,.33,.187,-.836,-.076],
  levhit:[-.025,-.80,.193,.35,.096,-.53,.81],
  roadraider:[-.024,-.78,.20,.34,.092,-.46,.85],
  stationmerc:[-.034,-.79,.24,.33,.148,-.49,.79],
  eastcopper43:[-.02,-.78,.225,.33,.14,-.52,.68]
 };
 const coats={coat:['#29241b','#5b4931','#a08354'],raiderjacket:['#291c16','#603b29','#a87750'],vest:['#242720','#4f564a','#9b9b78'],rig49:['#262c22','#4c5440','#a4a480'],plate49:['#1b2122','#414b4a','#929687']};
 const arms={
  knife:['#30241d','#b0aa8d','#e3d6ae',.136],
  pistol:['#242324','#595650','#b5a689',.119],
  carbine:['#272a28','#606350','#c4b786',.258],
  scatter:['#35291f','#76604d','#b7a08a',.279],
  frost41:['#1b2b2e','#64838b','#a1d6db',.149],
  stroke41:['#342522','#8f5946','#e09d77',.138],
  glow41:['#252e27','#577261','#a9cd8c',.255],
  ray41:['#253036','#617787','#aaceeb',.244]
 };
 function poly(g,pts,color,edge='#211f1a',thick=.008){
  g.beginPath();g.moveTo(...pts[0]);for(let i=1;i<pts.length;i++)g.lineTo(...pts[i]);g.closePath();g.fillStyle=color;g.fill();
  if(edge){g.lineJoin='round';g.strokeStyle=edge;g.lineWidth=thick;g.stroke();}
 }
 function line(g,pts,color,width=.007){
  g.beginPath();g.moveTo(...pts[0]);for(let i=1;i<pts.length;i++)g.lineTo(...pts[i]);g.lineCap='round';g.lineJoin='round';g.strokeStyle=color;g.lineWidth=width;g.stroke();
 }
 function box(g,x,y,w,h,top,face,dark){
  poly(g,[[x,y],[x+w-.065,y+.025],[x+w,y+.10],[x+w-.016,y+h],[x+.035,y+h-.032],[x-.025,y+.075]],face,dark,.034);
  line(g,[[x+.022,y+.010],[x+w-.065,y+.039],[x+w-.025,y+.098]],top,.035);
  line(g,[[x+.04,y+h-.077],[x+w-.044,y+h-.05]],dark,.028);
 }
 // A small fixed wear pattern breaks up flat plates without shimmering per frame.
 function shade(g,a,b,c){
  const q=g.createLinearGradient(-.36,.06,.42,.90);q.addColorStop(0,c);q.addColorStop(.21,b);q.addColorStop(.73,b);q.addColorStop(1,a);return q;
 }
 function scratches(g,marks,c){
  for(const [x,y,a,l] of marks){
   line(g,[[x,y],[x+l,y+a]],c,.011);
   line(g,[[x,y+.016],[x+l*.69,y+a+.011]],'#211a1477',.011);
  }
 }
 function armour(g,id){
  const [ink,mid,top]=coats[id],heavy=id==='plate49',rig=id==='rig49',j=id==='raiderjacket',c=id==='coat';
  if(j||c){
   const b=c?.94:.87;
   poly(g,[[-.48,.06],[-.17,-.04],[.38,.11],[.55,.25],[.41,.63],[.42,b],[.19,c?1.26:1],[-.19,c?1.22:.97],[-.45,.85],[-.43,.57],[-.54,.26]],shade(g,ink,mid,top),ink,.047);
   poly(g,[[-.46,.17],[-.30,.043],[-.15,.12],[-.24,.35],[-.40,.47],[-.54,.30]],ink,ink,.028);
   poly(g,[[.28,.13],[.45,.18],[.55,.26],[.46,.44],[.36,.40]],mid,ink,.034);
   poly(g,[[-.27,.04],[-.05,.14],[.04,.38],[-.20,.23],[-.31,.27]],top,ink,.028);
   poly(g,[[.30,.12],[.18,.10],[.02,.36],[.18,.30],[.25,.32]],top,ink,.027);
   line(g,[[.033,.37],[.085,.61],[.077,b],[.13,c?1.24:.94]],ink,.055);
   line(g,[[.06,.39],[.111,.63],[.10,b]],top,.020);
   box(g,-.29,.57,.23,.17,top,mid,ink);
   box(g,.18,.60,.21,.17,top,mid,ink);
   line(g,[[-.40,.80],[.04,.855],[.42,.84]],ink,.054);
   scratches(g,[[-.29,.40,.02,.07],[.22,.47,.03,.08],[-.20,.69,.01,.05],[.16,.83,.03,.045]],top+'66');return;
  }
  const silhouette=[[-.42,.10],[-.21,.02],[-.10,.06],[-.08,.22],[.17,.28],[.29,.09],[.43,.14],[.51,.35],[.40,.55],[.40,.84],[.28,.94],[-.28,.91],[-.44,.78],[-.45,.48],[-.52,.34]];
  poly(g,silhouette,shade(g,ink,mid,top),ink,.050);
  poly(g,[[-.41,.14],[-.23,.049],[-.12,.10],[-.23,.47],[-.34,.62],[-.43,.51]],ink,ink,.029);
  poly(g,[[.29,.117],[.41,.15],[.45,.31],[.31,.48],[.20,.42]],top,ink,.032);
  if(heavy){
   poly(g,[[-.58,.11],[-.34,.06],[-.26,.16],[-.31,.42],[-.48,.49],[-.60,.37]],mid,ink,.054);
   poly(g,[[.33,.105],[.53,.15],[.64,.27],[.51,.51],[.38,.50],[.35,.35]],mid,ink,.054);
   line(g,[[-.56,.14],[-.35,.09],[-.30,.172]],top,.046);
   line(g,[[.37,.14],[.50,.18],[.59,.27]],top,.046);
   poly(g,[[-.21,.27],[.16,.27],[.37,.43],[.31,.75],[.08,.88],[-.27,.77],[-.34,.48]],'#85847a',ink,.048);
   poly(g,[[-.19,.30],[.15,.32],[.31,.45],[.25,.65],[.07,.77],[-.24,.67],[-.29,.48]],mid,'#b1aa8d',.026);
   line(g,[[-.27,.53],[.02,.59],[.28,.53]],ink,.033);
   line(g,[[-.14,.42],[.05,.45],[.22,.42]],'#ddbd72',.029);
   for(const [x,y] of [[-.25,.43],[.23,.43],[-.22,.69],[.20,.72]]){g.fillStyle='#cec8ab';g.fillRect(x,y,.031,.023);}
  }else if(rig){
   line(g,[[-.29,.16],[-.207,.44],[.056,.78]],'#b2a46f',.09);
   line(g,[[-.29,.16],[-.207,.44],[.056,.78]],ink,.035);
   line(g,[[.32,.19],[.24,.46],[.13,.77]],'#ada16b',.074);
   box(g,.098,.32,.31,.205,top,'#3b4c42',ink);
   poly(g,[[.235,.345],[.295,.35],[.301,.415],[.241,.411]],'#d59a58',null);
   for(let i=0;i<3;i++)box(g,-.37+i*.243,.59+i*.029,.21,.25,top,mid,ink);
   poly(g,[[.38,.56],[.51,.57],[.52,.89],[.37,.895]],'#6c6654',ink,.035);
  }else{
   poly(g,[[-.25,.30],[.27,.39],[.29,.54],[-.24,.48]],'#768070',ink,.033);
   poly(g,[[-.23,.49],[.30,.56],[.30,.67],[-.24,.62]],mid,ink,.036);
   for(let i=0;i<2;i++)box(g,-.30+i*.31,.68+i*.036,.28,.16,top,mid,ink);
   line(g,[[-.30,.29],[.03,.36],[.26,.397]],'#b5aa81',.021);
  }
  line(g,[[-.31,.87],[.23,.90],[.40,.82]],ink,.054);
  scratches(g,[[-.15,.42,.04,.09],[.15,.58,-.03,.12],[-.23,.66,.03,.05],[.27,.82,.018,.068]],top+'88');
 }
 function helmet(g,heavy){
  const edge='#222726',light=heavy?'#7b8278':'#969478',shade=heavy?'#303a3a':'#5a6149';
  poly(g,[[-.080,.017],[-.086,-.041],[-.058,-.079],[-.009,-.092],[.047,-.073],[.079,-.037],[.084,.005],[.069,.023],[.016,.031],[-.033,.026],[-.044,.048],[-.080,.043]],shade,edge,.009);
  poly(g,[[-.079,-.043],[-.056,-.071],[-.011,-.085],[.046,-.070],[.065,-.047],[.012,-.052],[-.037,-.039]],light,null);
  line(g,[[-.079,-.012],[-.046,-.028],[.008,-.031],[.058,-.021]],heavy?'#485052':'#727558',.009);
  if(heavy){
   poly(g,[[-.082,-.009],[-.038,-.012],[-.019,.011],[-.028,.051],[-.069,.060],[-.087,.039]],'#343b39',edge,.009);
   line(g,[[.019,.011],[.055,.006],[.092,.014],[.072,.028],[.023,.026]],'#202727',.014);
   line(g,[[.054,.015],[.077,.018]],'#68817e',.006);
  }else{
   poly(g,[[-.084,-.006],[-.051,-.017],[-.033,.004],[-.035,.037],[-.059,.047],[-.083,.029]],'#3e443c',edge,.006);
   line(g,[[-.055,.041],[-.029,.073],[-.012,.076]],'#494333',.009);
  }
 }
 function shoulderDetail(g,id){
  g.save();g.beginPath();g.moveTo(-.31,.23);g.lineTo(.29,.28);g.lineTo(.39,.55);g.lineTo(.30,.80);g.lineTo(-.29,.80);g.lineTo(-.37,.54);g.closePath();g.clip();
  // Fixed small worn marks: no per-frame random shimmer.
  for(let i=0;i<32;i++){
   const x=-.35+((i*73+11)%113)/145,y=.24+((i*43+17)%117)/202;
   g.fillStyle=i%3?'#ece7c326':'#140f1933';g.fillRect(x,y,.030+(i%3)*.008,.009);
  }
  g.restore();
 }
 function weapon(g,id){
  const [shadow,metal,glint,l]=arms[id],knife=id==='knife',long=l>.2,modern=id.endsWith('41');
  if(knife){
   poly(g,[[-.043,-.021],[.005,-.026],[.033,-.020],[.036,.025],[.002,.027],[-.044,.015]],'#6f5840',shadow,.008);
   poly(g,[[.024,-.017],[.075,-.025],[l,-.028],[.112,-.001],[.069,.016],[.029,.018]],metal,shadow,.008);
   line(g,[[.037,.014],[.072,.009],[.117,-.009]],glint,.007);
   line(g,[[.027,-.028],[.027,.023]],'#ae916e',.008);return;
  }
  const rear=long?-.093:-.047, woody=id==='scatter'||id==='carbine';
  if(long){
   poly(g,[[rear-.03,-.014],[rear,-.032],[.019,-.036],[.008,.008],[rear+.019,.039],[rear-.035,.039]],woody?'#64523e':metal,shadow,.009);
   line(g,[[rear-.023,-.010],[rear-.025,.032]],glint,.007);
  }
  poly(g,[[rear,.004],[rear+.016,-.038],[l*.49,-.041],[l*.69,-.028],[l*.87,-.026],[l*.87,.002],[l*.63,.009],[l*.55,.018],[.042,.016],[.022,.052],[-.017,.063],[-.029,.047],[-.016,.005]],metal,shadow,.009);
  poly(g,[[l*.69,-.026],[l,-.027],[l+.008,-.020],[l+.007,-.002],[l*.68,.003]],shadow,null);
  line(g,[[rear+.019,-.030],[l*.49,-.034],[l*.68,-.022],[l,-.021]],glint,.008);
  if(woody){
   poly(g,[[l*.37,-.010],[l*.76,-.015],[l*.77,.007],[l*.68,.019],[l*.40,.020]],'#7b6147',shadow,.006);
   line(g,[[l*.40,-.004],[l*.72,-.006]],'#c09c72',.007);
  }
  if(id==='carbine')poly(g,[[.031,.012],[.074,.015],[.082,.054],[.053,.066],[.032,.053]],'#44433a',shadow,.008);
  if(id==='scatter')line(g,[[l*.74,-.007],[l+.006,-.007]],'#9c8b6e',.008);
  if(modern){
   for(let j=0;j<(long?3:2);j++){g.fillStyle=glint;g.fillRect(l*.25+j*.023,-.022,.012,.017);}
   if(id==='ray41')poly(g,[[l*.54,-.055],[l*.78,-.056],[l*.86,-.034],[l*.54,-.035]],metal,shadow,.006);
   if(id==='frost41')line(g,[[l*.72,.010],[l*.96,.005]],glint,.007);
  }
 }
 function profile(key,pose){
  if(profiles[key])return profiles[key];
  const a=typeof pose==='string'?pose:key;
  if(a?.includes('fire'))return profiles.fire;
  for(const name of ['crouch','strike','flinch','walk','step','reach','talk'])if(a?.endsWith(name))return profiles[name];
  return profiles.idle;
 }
 // The back is a view of the same equipped coat/rig: same material, shoulder
 // volume and hardware, with the chest buckle and front pockets out of view.
 function back(g,id){
  const [ink,mid,top]=coats[id],coat=id==='coat',jacket=id==='raiderjacket',plate=id==='plate49',rig=id==='rig49';
  const hem=coat?1.26:jacket?1.0:.94;
  poly(g,[[-.51,.19],[-.32,.06],[-.15,.016],[.14,.051],[.36,.096],[.52,.23],[.41,.57],[.40,hem-.07],[.23,hem],[-.29,hem-.01],[-.43,hem-.14],[-.45,.54]],shade(g,ink,mid,top),ink,.042);
  line(g,[[-.34,.10],[-.11,.16],[.14,.18],[.35,.14]],top,.035);
  if(plate||rig||id==='vest'){
   line(g,[[-.35,.17],[-.28,.30],[-.22,.55],[-.26,.83]],ink,.085);
   line(g,[[.35,.17],[.24,.32],[.19,.56],[.25,.84]],ink,.085);
   poly(g,[[-.24,.23],[.17,.25],[.30,.42],[.25,.76],[.04,.85],[-.30,.74],[-.33,.43]],plate?'#555c56':mid,ink,.039);
   for(const a of [.43,.52,.62,.72]){
    line(g,[[-.24,a],[.01,a+.030],[.23,a+.007]],top+'a6',plate?.025:.02);
   }
   if(plate){poly(g,[[-.55,.18],[-.36,.09],[-.27,.13],[-.28,.40],[-.48,.49],[-.59,.34]],mid,ink,.04);poly(g,[[.36,.13],[.58,.22],[.55,.44],[.36,.45],[.30,.28]],mid,ink,.035);}
   if(rig){line(g,[[-.32,.30],[-.24,.74],[-.11,.90]],'#968965',.064);line(g,[[.31,.33],[.22,.74],[.11,.90]],'#968965',.064);}
  }else{
   line(g,[[-.36,.28],[-.12,.34],[.14,.35],[.36,.27]],ink,.029);
   line(g,[[.03,.37],[.016,.71],[-.017,hem-.05]],ink,.032);
   line(g,[[-.31,hem-.10],[.04,hem-.058],[.33,hem-.114]],top+'6c',.025);
  }
  scratches(g,[[-.29,.40,.02,.07],[.22,.47,.03,.08],[-.20,.69,.01,.05],[.16,.83,.03,.045]],top+'77');
 }
 function backHelmet(g,heavy){
  const ink=heavy?'#273135':'#4c513f',rim=heavy?'#606b64':'#888670';
  poly(g,[[-.083,.022],[-.087,-.038],[-.055,-.075],[-.003,-.089],[.054,-.070],[.082,-.022],[.080,.023],[.055,.046],[-.055,.058]],ink,'#202620',.008);
  line(g,[[-.082,-.018],[-.048,-.058],[-.001,-.07],[.051,-.052],[.075,-.020]],rim,.011);
  line(g,[[-.070,.036],[-.017,.043],[.054,.031]],rim,.010);
 }
 function draw(g,{x=0,y=0,h=109,w,key='',body,hand,dir=1,pose={},held=true,bearing57=null,motionHand59=null,armorScale77=1}={}){
  // These sheets already show the equipped coat (including its restored
  // flank and real buttons). The legacy vector layer would paint a second
  // coat over the same torso and hide both the sleeve seam and the cloth.
  const outer=coats[body]&&!(body==='coat'&&/^(?:coated|bodycoat)/.test(key));
  if(!g||!(h>0)||!(outer||held&&arms[hand]))return;
  const [bX,bY,bW,bH,hX,hY,angle]=profile(key,pose),p=typeof pose==='object'&&pose?pose:{};
  const wid=Number.isFinite(w)?Math.max(.85,Math.min(1.15,w/(h*(key.includes('fire')?.60:key.includes('strike')?.74:key.includes('walk')||key.includes('step')?.54:.38)))):1;
  g.save();g.translate(x+(p.dx||0),y-(p.lift||0));g.rotate(p.angle||0);g.scale(dir<0?-1:1,p.ys||1);g.translate(p.ax||0,0);g.scale(h,h);
  if(outer){
   g.save();g.translate(bearing57?.rear?bX*.45:bX,bY);g.scale(bW*wid*armorScale77,bH);if(bearing57?.rear)back(g,body);else armour(g,body);shoulderDetail(g,body);g.restore();
   if(body==='rig49'||body==='plate49'){
    g.save();
    const isIdle=key.startsWith('body'), xOff=key.endsWith('strike')?.043:key.endsWith('fire')?.080:key.endsWith('crouch')?.031:.028;
    g.translate(Number.isFinite(motionHand59?.headX)?(motionHand59.headX-x)/h:bX+xOff,bY-(key.endsWith('strike')?.065:isIdle?.112:.126));
    g.rotate((key.endsWith('fire')?-.12:key.endsWith('reach')?.13:0)+(motionHand59?.headAngle||0));if(bearing57?.rear)backHelmet(g,body==='plate49');else helmet(g,body==='plate49');g.restore();
   }
  }
  if(held&&arms[hand]){
   // Put the grip at the drawn hand, not at the actor feet. The transforms
   // mirror alongside the animated sprite even on attack and ragdoll frames.
   g.save();g.translate(hX*wid+(bearing57?.rear?.038:0)+(motionHand59?.dx||0),hY+(motionHand59?.dy||0));g.rotate(angle+(bearing57?.rear?.40:0)+(motionHand59?.angle||0));if(bearing57)g.scale(.76+.24*Math.abs(bearing57.u),1);weapon(g,hand);g.restore();
  }
  g.restore();
 }
 return {draw,hasBody:id=>Object.hasOwn(coats,id),hasHand:id=>Object.hasOwn(arms,id)};
})());
if(typeof module==='object'&&module.exports)module.exports=GearLook49;
