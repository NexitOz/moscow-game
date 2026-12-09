'use strict';
// Stable, filled silhouettes rather than rotating/stretched crops from a
// standing sprite. The original upper body, coat, face and gear remain intact.
const StrideArt53=(()=>{
 const rigs={
  wanderer:[.623,'earth',1],coated:[.803,'earth',.98],
  bodylean:[.596,'earth',.88],bodymiddle:[.624,'earth',1],bodyheavy:[.616,'earth',1.14],bodycoat:[.842,'earth',1.04],
  levidle:[.624,'sage',1],levhit:[.613,'sage',1],levfire:[.613,'sage',1],
  roadraider:[.810,'earth',.99],stationmerc:[.628,'slate',1.06],eastcopper43:[.671,'sage',1.02],
  denis:[.617,'earth',.98],ira:[.795,'earth',.90]
 };
 const paint={
  earth:['#31271e','#554739','#756450','#2d251e','#4b3b31','#736054'],
  slate:['#202523','#363c34','#555c4b','#252724','#363a35','#585b51'],
  sage:['#25271e','#414638','#616253','#252722','#3d4136','#5b6150']
 };
 const clamp=(n,l,h)=>Math.max(l,Math.min(h,n));
 const mix=(a,b,t)=>a+(b-a)*t;
 function polygon(c,list){
  c.beginPath();c.moveTo(...list[0]);for(const p of list.slice(1))c.lineTo(...p);c.closePath();
 }
 // Rounded anatomical join with a limited forward knee arc. A fixed pelvis
 // height and short steps keep both segments within the authored proportions.
 function knee(hip,ankle,height,forward,bent){
  const [x,y]=hip,[u,v]=ankle,dx=u-x,dy=v-y,len=Math.max(1,Math.hypot(dx,dy));
  const top=height*.217,lower=height*.206;
  const mid=clamp((len*len+top*top-lower*lower)/(2*len),len*.45,len*.57);
  const fold=clamp(Math.sqrt(Math.max(0,top*top-mid*mid)),height*.009,height*(bent?.097:.052));
  return [x+dx*mid/len+forward*dy*fold/len,y+dy*mid/len-forward*dx*fold/len];
 }
 function garment(c,h,hip,k,ankle,wide,colors,far){
  const norm=(a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.max(1,Math.hypot(dx,dy));return [dy/l,-dx/l];};
  const u=norm(hip,k),v=norm(hip,ankle),w=norm(k,ankle);
  const p=(a,d,f)=>[a[0]+d[0]*f,a[1]+d[1]*f];
  const r=[wide*.54,wide*.46,wide*.365,wide*.282];
  const thigh=[mix(hip[0],k[0],.46),mix(hip[1],k[1],.46)],shin=[mix(k[0],ankle[0],.59),mix(k[1],ankle[1],.59)];
  polygon(c,[p(hip,u,-r[0]),p(hip,u,r[0]),p(thigh,u,r[1]),p(k,v,r[2]+.45),p(shin,w,r[3]+.50),p(ankle,w,r[3]),p(ankle,w,-r[3]),p(shin,w,-r[3]-.24),p(k,v,-r[2]),p(thigh,u,-r[1])]);
  const shade=c.createLinearGradient(hip[0]-wide,hip[1],hip[0]+wide,hip[1]+h*.08);
  shade.addColorStop(0,colors[0]);shade.addColorStop(.52,colors[1]);shade.addColorStop(1,far?colors[1]:colors[2]);
  c.fillStyle=shade;c.fill();c.strokeStyle=colors[0];c.lineWidth=h*.008;c.lineJoin='round';c.stroke();
  c.save();c.clip();c.lineCap='round';
  c.beginPath();c.moveTo(...p(hip,u,-r[0]*.63));c.quadraticCurveTo(...p(k,v,-r[2]*.59),...p(ankle,w,-r[3]*.71));
  c.strokeStyle=far?'#0c0d0e25':'#15110f56';c.lineWidth=h*.019;c.stroke();
  c.beginPath();c.moveTo(...p(thigh,u,r[1]*.36));c.lineTo(...p(k,v,r[2]*.50));c.lineTo(...p(shin,w,r[3]*.59));
  c.strokeStyle=far?'#e1c8a615':'#dfc99f34';c.lineWidth=h*.011;c.stroke();
  for(let i=0;i<5;i++){
   const t=.14+i*.152,a=t<.5?hip:k,b=t<.5?k:ankle,d=t<.5?u:w,t1=(t*2)%1;
   const cen=[mix(a[0],b[0],t1),mix(a[1],b[1],t1)];
   c.beginPath();c.moveTo(...p(cen,d,-wide*(.13+i%2*.06)));
   c.lineTo(...p([cen[0]+.5,cen[1]+h*.015],d,wide*.19));
   c.strokeStyle=i%2?'#19151061':'#c3af8544';c.lineWidth=h*.009;c.stroke();
  }
  if(far){c.fillStyle='#19222336';c.fillRect(Math.min(hip[0],k[0],ankle[0])-wide,hip[1]-4,
    Math.max(hip[0],k[0],ankle[0])-Math.min(hip[0],k[0],ankle[0])+2*wide,ankle[1]-hip[1]+8);}
  c.restore();
 }
 function boot(c,h,f,dir,p,far){
  const w=h*(far?.128:.143),l=h*(far?.113:.125);
  c.save();c.translate(f.x,f.y-f.lift);
  if(!f.planted)c.rotate(dir*.13*Math.sin(Math.PI*2*f.swing));
  c.scale(dir,1);
  polygon(c,[[-w*.36,-l*.92],[w*.105,-l*.98],[w*.23,-l*.56],[w*.50,-l*.32],[w*.65,-l*.17],[w*.62,-l*.025],[w*.34,0],[-w*.42,-l*.08],[-w*.46,-l*.27]]);
  const s=c.createLinearGradient(0,-l,0,0);s.addColorStop(0,p[5]);s.addColorStop(.65,p[4]);s.addColorStop(1,p[3]);
  c.fillStyle=s;c.fill();c.lineJoin='round';c.strokeStyle=p[3];c.lineWidth=h*.008;c.stroke();
  c.beginPath();c.moveTo(-w*.39,-l*.15);c.quadraticCurveTo(w*.27,l*.05,w*.59,-l*.08);c.strokeStyle='#160f0cbb';c.lineWidth=h*.015;c.stroke();
  c.beginPath();c.moveTo(-w*.23,-l*.75);c.lineTo(w*.08,-l*.64);c.lineTo(-w*.16,-l*.53);c.lineTo(w*.15,-l*.42);
  c.strokeStyle=far?'#9d876355':'#bfa57880';c.lineWidth=h*.009;c.stroke();c.restore();
 }
 function draw(c,{key,x,y,h,image,dir,pose,gear,ground}){
  if(!image?.naturalWidth)return false;
  const rig=rigs[key]||[.651,'slate',1],colors=paint[rig[1]];
  const w=h*image.naturalWidth/image.naturalHeight,body=rig[2],view=dir||1;
  const forward=Math.abs(pose.dir[0])>.16?Math.sign(pose.dir[0]):view;
  const torsoY=y+pose.dip+pose.crouch;
  const lean=pose.lean*forward+Math.sin(pose.phase*Math.PI)*pose.active*.007;
  const feet=pose.feet.map((f,i)=>{
   // The lane of a planted sole uses its own contact axis, not the current
   // facing or camera. Turning the torso can't shift this world-floor point.
   const sign=i===0?-1:1,axis=f.axis||pose.dir;
   const laneX=sign*h*(.061+.018*Math.abs(axis[1])),laneY=sign*h*-.026;
   const ax=f.ground[0]+laneX,ay=f.ground[1]+laneY;
   const valid=!ground||ground(ax,ay);
   return {...f,x:valid?ax:f.ground[0],y:valid?ay:f.ground[1]};
  });
  Visuals.soft(c,x,y+1,w*.54,4.9,'#17171062');
  for(const f of feet)Visuals.soft(c,f.x+1,f.y+1.5,h*.080,f.planted?2.45:3.0,f.planted?'#111511dc':'#1519154d');
  // Draw farther foot first, never cross-fade two full leg silhouettes.
  const ordered=[0,1].sort((a,b)=>feet[a].y-feet[b].y);
  for(const [j,i] of ordered.entries()){
   const f=feet[i],side=i===0?-1:1,far=j===0;
   const hip=[x+h*side*.051,torsoY-h*(far?.454:.437)];
   const ankle=[f.x-.019*h*view,f.y-f.lift-h*.088];
   garment(c,h,hip,knee(hip,ankle,h,forward,!f.planted||pose.crouch>0),ankle,h*.133*body*(far?.94:1),colors,far);
   boot(c,h,f,view,colors,far);
  }
  const pivot=.455*h,px=x-Math.sin(lean)*pivot,py=torsoY+pivot*(Math.cos(lean)-1);
  c.save();c.translate(px,py);c.rotate(lean);c.scale(view,1);
  c.beginPath();c.rect(-w*.53,-h-2,w*1.06,h*rig[0]+2);c.clip();c.drawImage(image,-w*.5,-h,w,h);c.restore();
  if(gear)GearLook49.draw(c,{x:px,y:py,h,w,key,dir:view,pose:{angle:lean},...gear});
  return true;
 }
 return Object.freeze({draw});
})();
