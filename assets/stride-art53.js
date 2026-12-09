'use strict';
// Original character textures, overlaid on a two-bone leg rig. The torso is
// clipped at the garment hem; its bob and lean never move the planted boots.
const StrideArt53=(()=>{
 // [front fabric x/y/w/h, back fabric x/y/w/h, front boot box, back boot box, hem y]
 const robes={
  wanderer:[[.23,.67,.145,.143],[.58,.65,.13,.143],[.16,.83,.33,.173],[.53,.765,.43,.183],.62],
  coated:[[.23,.67,.145,.143],[.58,.65,.13,.143],[.14,.837,.32,.166],[.52,.789,.43,.16],.802,'wanderer'],
  bodylean:[[.21,.66,.145,.149],[.61,.632,.13,.122],[.15,.815,.29,.19],[.59,.738,.41,.168],.59],
  bodymiddle:[[.23,.685,.155,.14],[.60,.642,.135,.15],[.155,.82,.32,.185],[.59,.75,.41,.16],.62],
  bodyheavy:[[.21,.65,.16,.17],[.63,.65,.14,.12],[.15,.811,.325,.194],[.55,.755,.435,.169],.613],
  bodycoat:[[.23,.685,.155,.14],[.60,.642,.135,.15],[.21,.865,.31,.14],[.57,.79,.38,.136],.842,'bodymiddle']
 };
 const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
 function polygon(c,p){c.beginPath();c.moveTo(...p[0]);for(const q of p.slice(1))c.lineTo(...q);c.closePath();}
 function texture(c,i,src,x,y,w,h){
  if(!i?.naturalWidth)return;
  const [a,b,u,v]=src;
  c.drawImage(i,a*i.naturalWidth,b*i.naturalHeight,u*i.naturalWidth,Math.min(1-b,v)*i.naturalHeight,x,y,w,h);
 }
 function segment(c,i,tex,a,b,w1,w2,far,under=false){
  const dx=b[0]-a[0],dy=b[1]-a[1],n=Math.max(2,Math.hypot(dx,dy));
  c.save();c.translate(...a);c.rotate(Math.atan2(dy,dx)-Math.PI/2);
  polygon(c,[[-w1*.48,-2.2],[w1*.40,-2.2],[w1*.53,n*.19],[w2*.51,n-2.7],[w2*.34,n+2.7],[-w2*.41,n+2.9],[-w2*.53,n*.81],[-w1*.53,n*.22]]);
  c.fillStyle=far?'#403928':'#564937';c.fill();
  c.save();c.clip();texture(c,i,tex,-w1*.68,-3,w1*1.35,n+7);c.restore();
  c.strokeStyle=far?'#1818129c':'#262114bd';c.lineJoin='round';c.lineWidth=under?.85:1.05;c.stroke();
  if(far){c.globalCompositeOperation='source-atop';c.fillStyle='#24282c36';c.fill();}c.restore();
 }
 function draw(c,{key,x,y,h,image,images,dir,pose,gear,ground}){
  const rig=robes[key];if(!rig||!image?.naturalWidth)return false;
  const w=h*image.naturalWidth/image.naturalHeight,body=Math.max(.88,Math.min(1.16,w/(h*.399)));
  const straight=dir||1; // authored art faces right; it is mirrored at the waist.
  const dx=pose.dir[0], viewDir=Math.abs(dx)<.1?straight:Math.sign(dx),gy=pose.dir[1];
  const measure=pose.crouch, torsoY=y+pose.dip+measure, lean=pose.lean*viewDir;
  const fabric=images[rig[5]]||image;
  const feet=pose.feet.map((f,i)=>{
   const u=(i===0?-.086:.098)*h,v=(i===0?0:-.062)*h;
   const gx=f.ground[0]+u*straight,fy=f.ground[1]+v;
   const valid=!ground||ground(gx,fy);
   return {x:valid?gx:f.ground[0],y:valid?fy:f.ground[1],lift:f.lift,planted:f.planted,swing:f.swing};
  });
  // Contact follows each sole; motion does not lift the shadow of the planted shoe.
  Visuals.soft(c,x,y+1,w*.56,5.8,'#11141448');
  for(const f of feet){
   const strength=f.planted?'#111511dc':'#1519154d';
   Visuals.soft(c,f.x+1,f.y+1.5,Math.max(4,w*.20),f.planted?2.8:3.4,strength);
  }
  function leg(i){
   const f=feet[i],near=i===0,k=near?-1:1;
   const bootW=h*(near?.121:.136)*(pose.run?1.035:1),bootH=h*(near?.156:.126);
   const ankle=[f.x-.013*h*viewDir,f.y-f.lift-bootH*.60];
   const hip=[x+(k*.049*body+.035)*h*straight,torsoY-h*(near?.443:.461)+(gy*.021*h)];
   // Project the knee forward between the hip and ankle. The support leg only bends
   // slightly; the raised leg folds visibly in both diagonal and straight travel.
   const lift=f.lift/h,fold=clamp(.024+lift*.62+(f.planted?0:.024),.023,.124);
   const knee=[(hip[0]+ankle[0])*.5+viewDir*h*fold,(hip[1]+ankle[1])*.5-h*(f.planted?.012:.031)];
   const a=rig[i],width=h*(near?.129:.111)*body,middle=h*(near?.107:.095)*body,end=h*.077*body;
   segment(c,fabric,a,hip,knee,width,middle,!near,true);
   const shin=[a[0],Math.min(a[1]+.077,.784),a[2]*.94,Math.min(.105,.826-(a[1]+.077))];
   segment(c,fabric,shin[3]>.025?shin:a,knee,ankle,middle,end,!near);
   c.save();c.translate(f.x,f.y-f.lift);
   if(!f.planted)c.rotate(viewDir*.18*Math.sin(Math.PI*2*f.swing));
   c.scale(straight,1);texture(c,image,rig[i+2],-bootW*.54,-bootH*.98,bootW,bootH);c.restore();
  }
  leg(1);leg(0);
  // Lean around the hips, not around the soles. Keep the equipped weapon and
  // armour on the same transform as the existing torso art.
  const pivot=.405*h,offsetX=-Math.sin(lean)*pivot,offsetY=pivot*(Math.cos(lean)-1);
  const px=x+offsetX,py=torsoY+offsetY;
  c.save();c.translate(px,py);c.rotate(lean);c.scale(straight,1);
  c.beginPath();c.rect(-w*.54,-h-2,w*1.08,h*rig[4]+2);c.clip();c.drawImage(image,-w*.5,-h,w,h);c.restore();
  GearLook49.draw(c,{x:px,y:py,h,w,key,dir:straight,pose:{angle:lean},...gear});
  return true;
 }
 return Object.freeze({draw});
})();
