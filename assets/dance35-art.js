'use strict';
// 2.5D theatre shot: hand-painted full-body sprites on an articulated texture mesh.
const Dance35Art=(()=>{
 const WIDTH=540,HEIGHT=405, TAU=2*Math.PI;
 const sins=[87,104,76,112,68,116,96,80];
 const inks=['#8c8f76','#a65146','#617690','#a0785b','#9e8d86','#827399','#b97f69','#ac534d'];
 // The sound controller uses the original beat of each dancer in this slot.
 const skins=sins.map(n=>[null,null,null,null,null,n]);
 const clamp=(n,lo=0,hi=1)=>Math.min(hi,Math.max(lo,n));
 const lerp=(a,b,t)=>a+(b-a)*t;
 const mix=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t)];
 const smooth=t=>{t=clamp(t);return t*t*(3-2*t)};
 const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
 const add=(a,b)=>[a[0]+b[0],a[1]+b[1]];
 const subtract=(a,b)=>[a[0]-b[0],a[1]-b[1]];
 const mul=(a,n)=>[a[0]*n,a[1]*n];
 const centre=(a,b)=>mix(a,b,.5);
 const ready=i=>!!(i?.complete&&i.naturalWidth);
 const preload=(src)=>{const i=new Image();i.src=src;return i;};
 const room=preload('art/dance38-room.webp'),seat=preload('art/dance38-seat.webp');
 const figures=Array.from({length:8},(_,i)=>preload('art/dance38-actor'+i+'.webp'));
 const data=typeof Dance38RigData==='undefined'?[]:Dance38RigData;

 // Positions are choreographed relative to the chair (contact targets 1=armrest, 2=back).
 const tracks=[
  [[370,371,0],[325,382,1],[297,384,1],[284,350,2],[235,348,2],[300,378,1],[339,383,0]],
  [[365,382,0],[304,382,1],[285,351,2],[241,351,2],[257,370,0],[323,386,1],[354,378,0]],
  [[362,352,0],[322,350,2],[257,349,2],[303,380,1],[313,388,1],[352,372,0],[348,361,0]],
  [[365,382,0],[323,390,1],[295,382,1],[228,353,2],[259,348,2],[315,387,1],[352,387,0]],
  [[368,364,0],[337,351,2],[251,346,2],[270,362,0],[313,382,1],[304,382,1],[337,376,0]],
  [[368,370,0],[323,385,1],[307,377,1],[259,346,2],[235,349,2],[305,387,1],[349,377,0]],
  [[362,349,0],[316,347,2],[240,352,2],[262,368,0],[306,385,1],[318,382,1],[355,369,0]],
  [[367,379,0],[321,386,1],[297,380,1],[305,361,0],[255,348,2],[285,350,2],[347,382,0]]
 ];
 const keys=[0,.12,.27,.46,.59,.79,1];
 function block(i,t,dur){
  const u=clamp(t/Math.max(1,dur)),a=tracks[i];let j=0;
  while(j<keys.length-2&&u>keys[j+1])j++;
  const u1=clamp((u-keys[j])/(keys[j+1]-keys[j])),s=smooth(u1),x=lerp(a[j][0],a[j+1][0],s),y=lerp(a[j][1],a[j+1][1],s);
  const c=s<.5?a[j][2]:a[j+1][2],contactFade=a[j][2]===a[j+1][2]?1:Math.abs(1-2*s)**.7;
  return {x,y,contact:c,amount:contactFade,depth:(y-371)/18,phase:u};
 }

 const chains=[
  ['midhip','spine','torso'],['spine','neck','torso'],['neck','crown','head'],
  ['spine','ls','torso'],['spine','rs','torso'],
  ['ls','le','leftArm'],['le','lw','leftArm'],['lw','lf','leftArm'],
  ['rs','re','rightArm'],['re','rw','rightArm'],['rw','rf','rightArm'],
  ['midhip','lp','hip'],['midhip','rp','hip'],
  ['lp','lk','leftLeg'],['lk','la','leftLeg'],['la','lt','leftLeg'],
  ['rp','rk','rightLeg'],['rk','ra','rightLeg'],['ra','rt','rightLeg']
 ];
 function projectedDistance(p,a,b){
  const v=subtract(b,a),d=Math.max(.0000001,v[0]*v[0]+v[1]*v[1]),s=subtract(p,a);
  const k=clamp((s[0]*v[0]+s[1]*v[1])/d);
  return dist(p,add(a,mul(v,k)));
 }
 function makeMesh(i,im=figures[i],r=data[i]){
  if(!ready(im)||!r)return null;
  const iw=im.naturalWidth,ih=im.naturalHeight,ratio=iw/ih;
  const rest=Object.fromEntries(Object.entries(r.j).map(([k,[x,y]])=>[k,[x*ratio,y]]));
  rest.midhip=centre(rest.lp,rest.rp);
  rest.spine=mix(rest.midhip,rest.neck,.60);
  const mx=r.cols,my=r.rows,vertices=[];
  for(let y=0;y<=my;y++)for(let x=0;x<=mx;x++){
   const p=[x*ratio/mx,y/my], head=p[1]<rest.neck[1]-.018,tiny=[];
   if(head)tiny.push([2,1]);
   else{
    const side=p[0]<rest.midhip[0]?'left':'right';
    for(let b=0;b<chains.length;b++){
     const [a,z,type]=chains[b];
     if(p[1]>rest.midhip[1]+.065&&(type.endsWith('Arm')||b===2||type.endsWith('Leg')&&!type.startsWith(side)))continue;
     if(type.endsWith('Leg')&&p[1]<rest.midhip[1]-.03)continue;
     if(type.endsWith('Arm')&&p[1]>Math.max(rest.lf[1],rest.rf[1])+.073)continue;
     const d=projectedDistance(p,rest[a],rest[z]);
     const favour=type==='torso'&&p[1]<rest.midhip[1]-.02?1.32:1;
     tiny.push([b,favour/(.013+d)**3.6]);
    }
    tiny.sort((a,b)=>b[1]-a[1]);tiny.length=Math.min(3,tiny.length);
    const sum=tiny.reduce((acc,[,w])=>acc+w,0);for(const q of tiny)q[1]/=sum;
   }
   vertices.push({p,w:tiny,src:[p[0]*ih,p[1]*ih]});
  }
  const triangles=[];
  for(let y=0;y<my;y++)for(let x=0;x<mx;x++){
   if(r.mask&&!r.mask[y*mx+x])continue;
   const a=y*(mx+1)+x, b=a+1, c=a+mx+1, d=c+1;
   for(const v of [[a,b,c],[d,c,b]]){
    const [u,j,k]=v.map(h=>vertices[h].src), ax=j[0]-u[0],ay=j[1]-u[1],bx=k[0]-u[0],by=k[1]-u[1],den=ax*by-ay*bx;
    if(Math.abs(den)>.00001)triangles.push({v,u,inv:[by/den,-ay/den,-bx/den,ax/den]});
   }
  }
  return {im,rest,vertices,triangles,ratio};
 }
 const meshes=[];
 const mesh=i=>meshes[i]||(meshes[i]=makeMesh(i));
 function aim2(start,end,l1,l2,side){
  let [vx,vy]=subtract(end,start); const exact=Math.max(.000001,Math.hypot(vx,vy));
  vx/=exact;vy/=exact;
  const r=clamp(exact,Math.abs(l1-l2)+.001,(l1+l2)*.995);
  const reach=(l1*l1-l2*l2+r*r)/(2*r), outside=Math.sqrt(Math.max(0,l1*l1-reach*reach))*side;
  return [[start[0]+vx*reach-vy*outside,start[1]+vy*reach+vx*outside],[start[0]+vx*r,start[1]+vy*r]];
 }
 const hOf=p=>clamp(207+(p.y-371)*.77,188,223);
 function movePoint(p,a,angle,dx,dy,sx=1){
  const c=Math.cos(angle),s=Math.sin(angle),x=(p[0]-a[0])*sx,y=p[1]-a[1];
  return [a[0]+x*c-y*s+dx,a[1]+x*s+y*c+dy];
 }
 function pelvis(i,t,dur){
  const pos=block(i,t,dur), q=block(i,t+.12,dur);
  return {pos,vel:(dist([pos.x,pos.y],[q.x,q.y])/.12),beat:t*sins[i]/60};
 }
 function stance(i,mesh,t,dur,p){
  const {pos,vel,beat}=p,r=mesh.rest,h=hOf(pos),center=r.midhip[0],origin=[pos.x-center*h,pos.y-h];
  const move=clamp(vel/24), phase=beat*TAU, reach=pos.contact?pos.amount:0;
  // No involuntary sliding between steps: sample the floor target at the start of the hold.
  const settle=Math.sin(phase*.5+.4*i)*.011,shift=Math.sin(phase*.5)*(.012+move*.009);
  const shoulderLean=(Math.sin(phase*.5+.7*i)*3+reach*Math.sign(278-pos.x)*6)*Math.PI/180;
  const yb=-Math.sin(phase)*.007-Math.abs(Math.sin(phase*.5))*move*.009;
  const torso=k=>movePoint(r[k],r.midhip,shoulderLean,shift,yb,1-Math.abs(shoulderLean)*.18);
  const out=Object.fromEntries(Object.keys(r).map(k=>[k,torso(k)]));
  out.crown=movePoint(out.crown,out.neck,Math.sin(beat*1.95+i)*.047+reach*Math.sign(278-pos.x)*.04,0,0);
  for(const [side,sign,pi] of [['l',-1,0],['r',1,.5]]){
   const start=r[side+'p'],fore=r[side+'k'],ank=r[side+'a'],toe=r[side+'t'];
   const stepPeriod=.87+.044*(i%3),now=t/stepPeriod+pi, f=now-Math.floor(now),st=t-f*stepPeriod;
   const a=block(i,Math.max(0,st+.11),dur),b=block(i,Math.min(dur,st+stepPeriod+.11),dur);
   const swing=f>.56?smooth((f-.56)/.44):0, lifted=f>.56?Math.sin((f-.56)/.44*Math.PI)*.035*move:0;
   const floor=[lerp(a.x,b.x,swing),lerp(a.y,b.y,swing)];
   const offX=clamp((floor[0]-pos.x)*move,-25,25),offY=clamp((floor[1]-pos.y)*move,-15,15);
   const planted=[ank[0]+offX/h+sign*.007*move,ank[1]+offY/h-lifted+settle*.1];
   const bend=aim2(out[side+'p'],planted,dist(start,fore),dist(fore,ank),sign);
   out[side+'k']=bend[0];out[side+'a']=bend[1];out[side+'t']=add(bend[1],subtract(toe,ank));
   const aS=r[side+'s'],el=r[side+'e'],w=r[side+'w'],palm=r[side+'f'];
   // Let one arm be quiet as the other describes an arc. Offset each actor's phrasing.
   const phrase=beat/(6.7+(i%3)*.5)+i*.109+(side==='l'?.51:0),phase2=phrase-Math.floor(phrase);
   const accent=phase2>.18&&phase2<.73?Math.sin((phase2-.18)/.55*Math.PI)**1.35:0;
   const arc=Math.sin(phase2*Math.PI*2);
   let hand=add(torso(side+'w'),[sign*(.004+accent*(.028+arc*.023)),.007-accent*(side==='l'?.143:.213)]);
   const pin=pos.contact===1?[242,262]:[200,269], nearest=pos.x>pin[0]?-1:1;
   if(pos.contact&&sign===nearest){
    const d=Math.hypot((pin[0]-origin[0])/h-out[side+'s'][0],(pin[1]-origin[1])/h-out[side+'s'][1]);
    const q=reach*clamp((.41-d)/.15);
    hand=mix(hand,[(pin[0]-origin[0])/h,(pin[1]-origin[1])/h],q);
   }
   const fore0=subtract(w,aS),el0=subtract(el,aS),restBend=Math.sign(fore0[0]*el0[1]-fore0[1]*el0[0])||-sign;
   const arm=aim2(out[side+'s'],hand,dist(aS,el),dist(el,w),restBend);
   out[side+'e']=arm[0];out[side+'w']=arm[1];
   const forearm=subtract(arm[1],arm[0]),length=Math.max(.00001,Math.hypot(...forearm));
   const unit=mul(forearm,1/length),handLen=dist(w,palm);
   out[side+'f']=add(arm[1],mul([unit[0]*.97-sign*unit[1]*.23,unit[1]*.97+sign*unit[0]*.23],handLen));
  }
  const xforms=chains.map(([k,z])=>{
   const a=r[k],b=r[z],c=out[k],d=out[z],v=subtract(b,a),w=subtract(d,c);
   const den=Math.max(.0000001,v[0]*v[0]+v[1]*v[1]);
   return [a,c,(v[0]*w[0]+v[1]*w[1])/den,(v[0]*w[1]-v[1]*w[0])/den];
  });
  const targets=mesh.vertices.map(({p,w})=>{
   let x=0,y=0;
   for(const [k,q] of w){
    const [a,b,c,s]=xforms[k],dx=p[0]-a[0],dy=p[1]-a[1];
    x+=(b[0]+c*dx-s*dy)*q;y+=(b[1]+s*dx+c*dy)*q;
   }
   return [origin[0]+x*h,origin[1]+y*h];
  });
  return {targets,feet:[out.lt,out.rt].map(([x,y])=>[origin[0]+x*h,origin[1]+y*h])};
 }
 function drawMesh(g,m,targets){
  for(const {v,u,inv} of m.triangles){
   const a=targets[v[0]],b=targets[v[1]],c=targets[v[2]];
   const ax=b[0]-a[0],ay=b[1]-a[1],bx=c[0]-a[0],by=c[1]-a[1];
   const xx=ax*inv[0]+bx*inv[1],xy=ax*inv[2]+bx*inv[3],yx=ay*inv[0]+by*inv[1],yy=ay*inv[2]+by*inv[3];
   if(xx*yy-xy*yx<.02)continue;
   const ox=a[0]-u[0]*xx-u[1]*xy,oy=a[1]-u[0]*yx-u[1]*yy;
   const mx=(a[0]+b[0]+c[0])/3,my=(a[1]+b[1]+c[1])/3;
   // Overdraw a fraction of a pixel to keep WebView's antialiaser from showing mesh cracks.
   function outer(p){const dx=p[0]-mx,dy=p[1]-my,q=Math.max(2,Math.hypot(dx,dy));return [p[0]+.39*dx/q,p[1]+.39*dy/q];}
   g.save();g.beginPath();g.moveTo(...outer(a));g.lineTo(...outer(b));g.lineTo(...outer(c));g.closePath();g.clip();
   g.transform(xx,yx,xy,yy,ox,oy);g.drawImage(m.im,0,0);g.restore();
  }
 }
 function shadow(g,x,y,w,alpha){
  g.save();g.translate(x,y);g.scale(1,.24);const ra=g.createRadialGradient(0,0,Math.max(1,w*.14),0,0,w);
  ra.addColorStop(0,'rgba(9,3,7,'+alpha+')');ra.addColorStop(.59,'rgba(9,3,7,'+(alpha*.54)+')');ra.addColorStop(1,'#08020700');
  g.fillStyle=ra;g.fillRect(-w,-w,w*2,w*2);g.restore();
 }
 function stretchBackground(g){
  g.fillStyle='#21131b';g.fillRect(-16,-16,WIDTH+32,HEIGHT+32);
  if(!ready(room))return;
  const s=Math.max(WIDTH/room.naturalWidth,HEIGHT/room.naturalHeight),w=room.naturalWidth*s,h=room.naturalHeight*s;
  g.drawImage(room,(WIDTH-w)/2,(HEIGHT-h)/2,w,h);
 }
 function seated(g,t,motion){
  if(!ready(seat))return;
  const h=224,w=h*seat.naturalWidth/seat.naturalHeight,dx=motion?Math.sin(t*1.64)*.69:0;
  g.save();g.translate(241,425);
  g.rotate(dx*.0019);g.drawImage(seat,-w*.49+dx,-h,w,h);g.restore();
 }
 function paint(canvas,i,t,duration,motion){
  const g=canvas.getContext('2d'),nx=canvas.width/WIDTH,ny=canvas.height/HEIGHT;
  const time=motion?t:duration*.23,p=pelvis(i,time,duration),m=mesh(i);
  g.setTransform(nx,0,0,ny,0,0);g.imageSmoothingEnabled=true;g.imageSmoothingQuality='medium';
  const camera=1+smooth(time/18)*.085,tilt=motion?Math.sin(time*.7)*.30:0;
  g.save();g.translate(273+tilt,239);g.scale(camera,camera);g.translate(-273,-239);
  stretchBackground(g);
  const spot=g.createRadialGradient(308,224,19,308,224,176);spot.addColorStop(0,'#ffd7a72b');spot.addColorStop(1,'#ffd7a700');g.fillStyle=spot;g.fillRect(22,17,501,384);
  const floor=g.createRadialGradient(324,365,2,324,365,108);floor.addColorStop(0,'#bb6d5835');floor.addColorStop(1,'#bb6d5800');g.fillStyle=floor;g.fillRect(216,270,218,141);
  shadow(g,246,403,84,.67);shadow(g,p.pos.x,p.pos.y+1,46,.52);
  let pose=m?stance(i,m,time,duration,p):null;
  if(pose)for(const [x,y] of pose.feet)shadow(g,x,y-1,14,.60);
  const dancer=()=>{if(pose)drawMesh(g,m,pose.targets);else if(ready(figures[i]))g.drawImage(figures[i],p.pos.x-52,p.pos.y-186,104,186);};
  if(p.pos.y<371)dancer();seated(g,time,motion);if(p.pos.y>=371)dancer();
  // One soft color wash unifies the actor layers. Wide banding rather than fast flicker.
  const wash=g.createLinearGradient(0,51,512,260);wash.addColorStop(0,'#ed795319');wash.addColorStop(.61,'#79303905');wash.addColorStop(1,inks[i]+'19');g.fillStyle=wash;g.fillRect(0,0,WIDTH,HEIGHT);
  if(motion){
   g.save();g.globalCompositeOperation='screen';
   for(let j=0;j<13;j++){
    const x=(j*89+time*(1.9+(j%3)))%WIDTH,y=96+((j*37)%244)+Math.cos(time*.7+j)*6,a=.1+.045*Math.sin(j+time);
    g.fillStyle='rgba(232,178,134,'+a+')';g.fillRect(x,y,j%3===0?1.35:.65,.68);
   }
   g.restore();
  }
  const v=g.createRadialGradient(308,232,114,308,232,367);v.addColorStop(0,'#08030b00');v.addColorStop(1,'#0e061290');g.fillStyle=v;g.fillRect(0,0,WIDTH,HEIGHT);
  g.restore();
 }
 // Different blocking for the quiet meeting: a cold entrance, two walking beats, and a cut to black.
 let encounter=null,heroMesh=null;
 const getMeeting=()=>encounter||(encounter={room:preload('art/meet39-room.webp'),guy:preload('art/meet39-hero.webp')});
 const decoded=im=>ready(im)?Promise.resolve():typeof im.decode==='function'?im.decode():new Promise((resolve,reject)=>{
  if(im.complete)return reject(new Error('image did not load'));
  im.addEventListener('load',resolve,{once:true});im.addEventListener('error',reject,{once:true});
 });
 function meetReady(i){
  const a=getMeeting();
  return Promise.all([a.room,a.guy,figures[i]].map(decoded));
 }
 const guyRig={cols:10,rows:18,j:{
  crown:[.53,.036],neck:[.61,.14],ls:[.25,.224],le:[.115,.388],lw:[.063,.504],lf:[.10,.56],
  rs:[.685,.214],re:[.833,.365],rw:[.92,.478],rf:[.94,.546],
  lp:[.424,.56],lk:[.282,.73],la:[.174,.899],lt:[.288,.966],
  rp:[.605,.556],rk:[.646,.723],ra:[.706,.834],rt:[.866,.856]
 }};
 const keypaths=[
  {w:[390,352,317],y:[293,326,351],delay:.63}, {w:[397,363,324],y:[298,327,353],delay:.88},
  {w:[402,361,315],y:[295,318,348],delay:.72}, {w:[385,346,312],y:[300,327,351],delay:.91},
  {w:[394,359,325],y:[302,328,354],delay:1.04}, {w:[397,355,318],y:[295,321,352],delay:.77},
  {w:[390,359,322],y:[299,326,351],delay:.70}, {w:[401,365,324],y:[303,327,354],delay:.93}
 ];
 function meetingMarks(i,t){
  const k=keypaths[i],h=smooth((t-.05)/2.47),w=smooth((t-k.delay)/3.52);
  const arc=(a,b,c)=>lerp(lerp(a,b,w),lerp(b,c,w),w);
  return {hero:{x:lerp(40,203,h),y:lerp(339,385,h),h:lerp(177,228,h)},
   figure:{x:arc(...k.w),y:arc(...k.y),h:lerp(150,198,w)}};
 }
 function measuredWalk(m,t,at,who){
  const p=at(t),r=m.rest,centre=r.midhip,base=[p.x-centre[0]*p.h,p.y-p.h];
  const v=at(t+.075);
  const stride=clamp(dist([p.x,p.y],[v.x,v.y])/3.9);
  const phase=t*TAU/(who?.76:.85),sway=Math.sin(phase*.5)*.026*stride;
  const sink=Math.sin(phase*2)*.008*stride,living=Math.sin(t*2.35)*.0028;
  const torso=k=>movePoint(r[k],centre,sway,-sway*.19,sink+living);
  const out=Object.fromEntries(Object.keys(r).map(q=>[q,torso(q)]));
  out.crown=movePoint(out.crown,out.neck,Math.sin(t*1.52)*.042,-.006*smooth(t-1.6),0);
  for(const [side,sign] of [['l',-1],['r',1]]){
   const y=who?.965:r[side+'a'][1]-.005;
   const z=t/(who?.76:.85)+(sign+1)*.25,f=z-Math.floor(z),swing=Math.max(0,(f-.61)/.39);
   const lock=t-(f-.25)*(who?.76:.85),a=at(lock),b=at(lock+(who?.76:.85));
   const foot=[r[side+'a'][0]+clamp((lerp(a.x,b.x,smooth(swing))-p.x)/p.h,-.095,.095),
    y+clamp((lerp(a.y,b.y,smooth(swing))-p.y)/p.h,-.045,.045)-Math.sin(swing*Math.PI)*.06*stride];
   const leg=aim2(out[side+'p'],foot,dist(r[side+'p'],r[side+'k']),dist(r[side+'k'],r[side+'a']),who?sign:-1);
   out[side+'k']=leg[0];out[side+'a']=leg[1];out[side+'t']=add(leg[1],subtract(r[side+'t'],r[side+'a']));
   const shoulder=r[side+'s'],el=r[side+'e'],wrist=r[side+'w'],palm=r[side+'f'];
   const swingArm=Math.sin(phase+sign*Math.PI*.5)*stride;
   const tx=(who?.022:.039)*swingArm;
   const ty=-.027*swingArm +(who&&side==='r'?-.027*smooth((t-4)/.8):0);
   const wristTarget=add(torso(side+'w'),[who?-.013*sign+tx:tx,ty]);
   const v1=subtract(wrist,shoulder),v2=subtract(el,shoulder);
   const bend=Math.sign(v1[0]*v2[1]-v1[1]*v2[0])||-sign;
   const arm=aim2(out[side+'s'],wristTarget,dist(shoulder,el),dist(el,wrist),bend);
   out[side+'e']=arm[0];out[side+'w']=arm[1];out[side+'f']=add(arm[1],subtract(palm,wrist));
  }
  const xforms=chains.map(([k,z])=>{
   const a=r[k],b=r[z],c=out[k],d=out[z],v=subtract(b,a),w=subtract(d,c);
   const den=Math.max(.0000001,v[0]*v[0]+v[1]*v[1]);
   return [a,c,(v[0]*w[0]+v[1]*w[1])/den,(v[0]*w[1]-v[1]*w[0])/den];
  });
  const place=([x,y])=>[base[0]+p.h*x,base[1]+p.h*y];
  const targets=m.vertices.map(({p,w})=>{
   let x=0,y=0;
   for(const [k,q] of w){
    const [a,b,c,s]=xforms[k],dx=p[0]-a[0],dy=p[1]-a[1];
    x+=(b[0]+c*dx-s*dy)*q;y+=(b[1]+s*dx+c*dy)*q;
   }
   return place([x,y]);
  });
  return {targets,feet:[out.lt,out.rt].map(place)};
 }
 function paintMeeting(canvas,i,t,duration,motion){
  const {room,guy}=getMeeting(),g=canvas.getContext('2d'),time=motion?t:(t>0?duration*.53:0);
  g.setTransform(canvas.width/WIDTH,0,0,canvas.height/HEIGHT,0,0);
  g.imageSmoothingEnabled=true;g.imageSmoothingQuality='medium';
  g.fillStyle='#160f11';g.fillRect(0,0,WIDTH,HEIGHT);
  g.save();
  const drift=smooth(time/5.4)*.060;
  g.translate(257,253);g.scale(1+drift,1+drift);g.translate(-257,-253);
  if(ready(room))g.drawImage(room,0,0,WIDTH,HEIGHT);
  const tracks=meetingMarks(i,time),mr=mesh(i);
  const hr=heroMesh||(heroMesh=makeMesh(-1,guy,guyRig));
  for(const [m,track,npc] of [[mr,'figure',true],[hr,'hero',false]]){
   if(!m)continue;
   const p=tracks[track],pose=measuredWalk(m,time,u=>meetingMarks(i,u)[track],npc);
   shadow(g,p.x,p.y+1,npc?35:42,.52);
   for(const [x,y] of pose.feet)shadow(g,x,y,13,.44);
   g.save();
   if(!npc)g.globalAlpha=.35+.65*smooth(time/.75);
   drawMesh(g,m,pose.targets);g.restore();
  }
  const glow=g.createRadialGradient(139,287,8,139,287,178);glow.addColorStop(0,'#ffb26d37');glow.addColorStop(1,'#ffb26d00');
  g.fillStyle=glow;g.fillRect(0,33,343,374);
  const vignette=g.createRadialGradient(271,228,104,271,211,353);vignette.addColorStop(0,'#190b0e00');vignette.addColorStop(1,'#0e061490');
  g.fillStyle=vignette;g.fillRect(0,0,WIDTH,HEIGHT);g.restore();
  const fade=smooth((t-duration+.94)/.90);
  if(fade>0){g.fillStyle='rgba(12,9,11,'+fade+')';g.fillRect(0,0,WIDTH,HEIGHT);}
 }
 return Object.freeze({paint,paintMeeting,meetingMarks,meetReady,skins,block,assetReady:i=>!!mesh(i)&&ready(room)&&ready(seat)});
})();
