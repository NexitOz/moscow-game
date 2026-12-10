'use strict';
// The same original in-game canine silhouette in a smaller, distinct
// companion presentation. The collar is painted on the body, not a cursor.
const Hound74Art=(()=>{
 function draw(c,x,y,{image,authored=false,face=1,now=0,moving=false,wait=false,electric=false}={}){
  if(!image?.naturalWidth||!Number.isFinite(x)||!Number.isFinite(y))return false;
  const h=57, w=h*image.naturalWidth/image.naturalHeight, ox=-w*.49;
  const breath=Math.sin(now*.004)*.54,bob=moving?Math.abs(Math.sin(now*.013))*1.55:0;
  const lift=wait?-1:0;
  c.save();
  c.translate(x,y);
  c.beginPath();c.ellipse(0,0,w*.40,4,0,0,Math.PI*2);c.fillStyle='#18100c63';c.fill();
  c.scale(face>0?-1:1,1);
  c.translate(ox,-h-bob-lift);
  c.drawImage(image,0,0,w,h+breath);
  const local=(u,v)=>[u*w,v*h], poly=p=>{c.beginPath();c.moveTo(...local(...p[0]));for(const q of p.slice(1))c.lineTo(...local(...q));c.closePath();};
  if(!authored){
  poly([[.176,.532],[.234,.489],[.281,.394],[.329,.347],[.350,.364],[.304,.455],[.258,.534],[.220,.565]]);
  c.fillStyle='#192e29';c.fill();c.strokeStyle='#18221eb8';c.lineWidth=.85;c.stroke();
  poly([[.188,.538],[.245,.502],[.289,.409],[.327,.369],[.337,.383],[.299,.447],[.254,.533],[.219,.553]]);
  c.fillStyle='#507d6c';c.fill();
  poly([[.213,.539],[.249,.513],[.263,.548],[.240,.582],[.218,.573]]);
  c.fillStyle='#8c7654';c.fill();
  c.beginPath();c.ellipse(w*.238,h*.550,.55,.44,0,0,Math.PI*2);c.fillStyle='#e0c58c';c.fill();
  }
  if(electric){
   const pulse=.45+.13*Math.sin(now*.014);
   c.fillStyle='#70a9af';c.beginPath();c.ellipse(w*.073,h*.656,2.4,1.3,-.17,0,Math.PI*2);c.fill();
   c.globalAlpha=pulse;c.fillStyle='#b8e4de';c.beginPath();c.ellipse(w*.070,h*.664,3.8,1.6,-.17,0,Math.PI*2);c.fill();
  }
  c.restore();return true;
 }
 return Object.freeze({draw});
})();
