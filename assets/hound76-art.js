'use strict';
// Small anchored texture deformation across the approved Shorokh sprite.
// The original shoes/paws occupy the same image positions; only muzzle, ear and tail are deformed.
const Hound76Art=(()=>{
 const X=[0,.115,.22,.31,.40,.48,.60,.71,.83,.94,1];
 const Y=[0,.19,.28,.37,.45,.53,.62,.73,.85,.94,1];
 const smooth=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);};
 const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
 const poses=new Map();
 let source=null;
 const paws=[[.218,.957,2.4],[.422,.892,2.15],[.584,.656,1.64],[.765,.713,2.17]];
 function warp(u,v,n,t){
  const left=1-smooth(.25,.51,u);
  // Compress and extend the fur gradually between head and shoulders, never the paws.
  const pawSafe=1-smooth(.79,.873,v)*smooth(.28,.39,u);
  const neck=left*(1-smooth(.48,.925,v))*pawSafe;
  const drop=.250*n*neck;
  const chin=left*(1-smooth(.44,.80,v));
  const tail=smooth(.74,.97,u)*(1-smooth(.21,.30,v))*smooth(0,.041,v);
  return [u-.048*n*chin+.017*t*tail, v+drop+.094*t*tail];
 }
 function drawTri(g,i,sw,sh,s0,s1,s2,r0,r1,r2){
  const x=s1[0]-s0[0],y=s1[1]-s0[1],u=s2[0]-s0[0],v=s2[1]-s0[1],det=x*v-u*y;
  const rx=r1[0]-r0[0],ry=r1[1]-r0[1],ru=r2[0]-r0[0],rv=r2[1]-r0[1];
  const a=(rx*v-ru*y)/det,b=(ry*v-rv*y)/det,c=(ru*x-rx*u)/det,d=(rv*x-ry*u)/det;
  const e=r0[0]-a*s0[0]-c*s0[1],f=r0[1]-b*s0[0]-d*s0[1];
  const mid=[(r0[0]+r1[0]+r2[0])/3,(r0[1]+r1[1]+r2[1])/3];
  g.save();g.beginPath();[r0,r1,r2].forEach(([p,q],k)=>{
   const l=Math.hypot(p-mid[0],q-mid[1])||1, expand=.49/l;
   const qx=p+(p-mid[0])*expand,qy=q+(q-mid[1])*expand;
   if(k===0)g.moveTo(qx,qy);else g.lineTo(qx,qy);
  });g.closePath();g.clip();g.transform(a,b,c,d,e,f);g.drawImage(i,0,0,sw,sh);g.restore();
 }
 function sprite(image,head,tail){
  if(image!==source){poses.clear();source=image;}
  const a=clamp(Math.round(head*10),-2,10),b=clamp(Math.round(tail*9),-2,2);
  if(!a&&!b)return image;
  const key=a+':'+b;if(poses.has(key))return poses.get(key);
  const h=152,w=Math.round(h*image.naturalWidth/image.naturalHeight);
  const c=document.createElement('canvas');c.width=w;c.height=h;
  const g=c.getContext('2d');g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
  for(let j=0;j<Y.length-1;j++)for(let k=0;k<X.length-1;k++){
   const u=X[k],v=Y[j],x=X[k+1],y=Y[j+1];
   const coords=[[u,v],[x,v],[x,y],[u,y]];
   const s=coords.map(([i,l])=>[i*w,l*h]);
   const p=coords.map(([i,l])=>warp(i,l,a/10,b/9)).map(([i,l])=>[i*w,l*h]);
   if(s.every((q,i)=>Math.abs(q[0]-p[i][0])+Math.abs(q[1]-p[i][1])<.001)){
    g.drawImage(image,u*image.naturalWidth,v*image.naturalHeight,(x-u)*image.naturalWidth,(y-v)*image.naturalHeight,u*w,v*h,(x-u)*w+.37,(y-v)*h+.37);continue;
   }
   drawTri(g,image,w,h,s[0],s[1],s[2],p[0],p[1],p[2]);
   drawTri(g,image,w,h,s[0],s[2],s[3],p[0],p[2],p[3]);
  }
  poses.set(key,c);if(poses.size>48)poses.delete(poses.keys().next().value);
  return c;
 }
 function draw(g,x,y,image,face,pose,electric=false){
  if(!image?.naturalWidth)return false;
  const h=57,w=h*image.naturalWidth/image.naturalHeight, ox=-w*.49;
  g.save();
  g.translate(x,y);g.scale(face>0?-1:1,1);
  // Small penumbra under the body, tight contacts immediately below each paw.
  g.save();g.translate(1,-10);g.scale(w*.38,8.5);
  const shadow=g.createRadialGradient(0,0,.10,0,0,1);
  shadow.addColorStop(0,'#14151356');shadow.addColorStop(1,'#14151300');g.fillStyle=shadow;g.fillRect(-1,-1,2,2);g.restore();
  for(const [u,v,r] of paws){
   g.fillStyle='#15161150';g.beginPath();g.ellipse(ox+u*w,-h+2+v*h,r,r*.48,-.10,0,2*Math.PI);g.fill();
  }
  const i=sprite(image,pose.head,pose.tail);
  g.drawImage(i,ox,-h+1.5,w,h);
  if(electric){
   const t=warp(.161,.510,pose.head,pose.tail);g.fillStyle='#91ced0b5';
   g.beginPath();g.ellipse(ox+t[0]*w,-h+2+t[1]*h,2.6,.9,-.15,0,2*Math.PI);g.fill();
  }
  g.restore();return true;
 }
 return Object.freeze({draw,warp});
})();
if(typeof module==='object'&&module.exports)module.exports=Hound76Art;
