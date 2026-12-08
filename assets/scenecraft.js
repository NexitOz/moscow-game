'use strict';
// World art and animation only. All controls route to the original game rules.
const SceneCraft=(()=>{
 const clamp=(t,a=0,b=1)=>Math.max(a,Math.min(b,t));
 function smooth(a,b,t){const q=clamp((t-a)/(b-a));return q*q*(3-2*q);}
 function poly(g,points,fill,edge,width=.65){
  if(points.length<3)return;
  g.beginPath();points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();
  if(fill){g.fillStyle=fill;g.fill();}
  if(edge){g.strokeStyle=edge;g.lineWidth=width;g.lineJoin='round';g.stroke();}
 }
 function line(g,points,ink,width=1){
  g.beginPath();points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));
  g.strokeStyle=ink;g.lineWidth=width;g.lineCap='round';g.stroke();
 }
 const noise=(s)=>((Math.imul(s+21,2654435761)>>>0)%3037)/3037;
 function contact(g,x,y,w,h,inside=false){
  Visuals.soft(g,x+4,y+2,w*1.12,h*1.4,inside?'#090a0bd2':'#14130fe2');
  Visuals.soft(g,x-1,y+.3,w*.73,h*.73,inside?'#010404da':'#090b07da');
 }
 function corners(g,x,y,rx,ry,hot=false,ramp=1){
  const c=hot?'#e4bc85':'#c3d6c1',r=Math.max(2,Math.min(7,rx*.26)),h=Math.max(2,Math.min(5,ry*.44));
  g.save();g.globalAlpha=ramp;
  for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]]){
   const px=x+a*rx,py=y+b*ry,pts=[[px-a*r,py],[px,py],[px,py-b*h]];
   line(g,pts,'#1b201bea',2.8);line(g,pts,c,1.3);
  }
  g.restore();
 }
 const mount=(g,x,y,w,rise)=>{
  const hw=w*.36,fl=7;
  contact(g,x,y,w*.55,9,true);
  for(const [a,b] of [[-1,1],[1,1],[1,-1],[-1,-1]]){
   const px=x+a*hw,py=y+b*fl;
   poly(g,[[px-2,py],[px+2,py+1],[px+3,py-rise],[px-1,py-rise-1]],a>0?'#423e31':'#655744','#24231f',.7);
  }
  poly(g,[[x-hw-5,y-rise-3],[x+hw-3,y-rise-9],[x+hw+3,y-rise-1],[x-hw+6,y-rise+7]],'#665542','#332a21');
  line(g,[[x-hw-5,y-rise-1],[x-hw+6,y-rise+9],[x+hw+3,y-rise+1]],'#9c8058',1.3);
 };
 function pallet(g,x,y,w){
  contact(g,x,y+1,w*.62,8,true);
  const a=w*.58;
  for(const z of [-1,1])poly(g,[[x+a*z-4,y],[x+a*z+7,y-1],[x+a*z+7,y+3],[x+a*z-4,y+4]],'#483b2d','#26231a');
  poly(g,[[x-a,y-4],[x+5,y-14],[x+a,y-6],[x-3,y+5]],'#665844','#383024',.9);
  for(let i=1;i<5;i++){const t=i/5;line(g,[[x-a+(a+5)*t,y-4-10*t],[x-3+(a+3)*t,y+5-11*t]],'#ab9571',.7);}
  poly(g,[[x-a,y-4],[x-3,y+5],[x+a,y-6],[x+a,y-2],[x-3,y+9],[x-a,y]],'#544633','#372e22',.65);
 }
 function crate(g,x,y,scale,lid,skin,empty){
  g.save();const wood=skin==='wood';
  const w=.99,l=.66,h=.4,p=(u,v,z)=>[x+(u-v)*scale*.78,y+(u+v)*scale*.36-z*scale*.92];
  const quad=(coords,c,e='#211e17',n=.7)=>poly(g,coords.map(q=>p(...q)),c,e,n);
  const mark=(coords,c,n=.7)=>line(g,coords.map(q=>p(...q)),c,n);
  const A=[-w/2,-l/2,0],B=[w/2,-l/2,0],C=[w/2,l/2,0],D=[-w/2,l/2,0];
  const top=k=>[k[0],k[1],h];
  const [a,b,c,d]=[A,B,C,D].map(top);
  contact(g,x+1,y+5,scale*.49,scale*.13,true);
  quad([B,C,c,b],wood?'#46362a':'#454839');
  quad([D,C,c,d],wood?'#6c5034':'#626049');
  quad([a,b,c,d],'#25241b','#171813');
  // Slats and finish, clipped by the vertex interpolation.
  for(let i=0;i<5;i++){
   const z=.025+i*.073;
   mark([[-w/2,l/2,z],[w/2,l/2,z]],wood?'#32291eab':'#96927371',i===4?1.1:.65);
   mark([[w/2,-l/2,z],[w/2,l/2,z]],wood?'#87654e7d':'#7b816a62',.62);
  }
  for(const u of [-.39,.37]){
   quad([[u-.04,l/2,.01],[u+.04,l/2,.01],[u+.04,l/2,h],[u-.04,l/2,h]],wood?'#37362e':'#8c8260','#323126');
   mark([[u-.026,l/2,.035],[u-.026,l/2,h-.03]],'#c0a77781',.8);
  }
  mark([[D[0],D[1],.017],[C[0],C[1],.017]],'#201e16e8',1.45);
  mark([[D[0],D[1],h-.015],[C[0],C[1],h-.015]],'#c0ac767d',1.25);
  for(const u of [-.40,.38])for(const z of [.085,.29]){
   const [sx,sy]=p(u,l/2,z);
   g.fillStyle='#242219';g.fillRect(sx-1.6,sy-1.1,3.2,2.1);
   g.fillStyle='#b9a875';g.fillRect(sx-1.3,sy-1,1.3,.8);
  }
  for(let i=0;i<29;i++){
   const u=-.45+noise(i*13+2)*.88,z=.025+noise(i*17+10)*.35,j=.009+noise(i*11+45)*.059;
   mark([[u,l/2,z],[Math.min(.48,u+j),l/2,z-.007]],i%4?'#a8976852':'#27241c9c',.66);
  }
  if(lid>.075){
   const rim=(u,v,z)=>[u,v,z];
   quad([rim(-.41,-.24,h-.035),rim(.42,-.24,h-.035),rim(.42,.24,h-.035),rim(-.41,.24,h-.035)],'#332d21','#594b34');
   if(!empty){
    quad([[-.32,-.13,h-.025],[-.04,-.15,h-.025],[-.04,.04,h+.02],[-.33,.16,h+.02]],'#999383','#4b4d43');
    quad([[.04,-.07,h],[.33,-.12,h],[.31,.11,h+.055],[.03,.18,h+.055]],'#836441','#514432');
   }
  }
  const angle=lid*1.37,L=(u,v,z=0)=>[u,-l/2+v*Math.cos(angle),h+z+v*Math.sin(angle)];
  const p0=L(-w/2,-.022),p1=L(w/2,-.022),p2=L(w/2,l+.035),p3=L(-w/2,l+.035);
  const ay=p0[1],by=p3[1],gradient=g.createLinearGradient(p0[0],ay,p2[0]+7,by+.01);
  gradient.addColorStop(0,wood?'#695138':'#514c37');gradient.addColorStop(.52,wood?'#967a53':'#8c815d');gradient.addColorStop(1,wood?'#756143':'#686248');
  quad([p0,p1,p2,p3],gradient,'#352d22',.85);
  for(let i=1;i<=5;i++){
   const t=i*l/6;mark([L(-.48,t,.004),L(.48,t,.004)],wood?'#ad8e61aa':'#b0a27185',.75);
  }
  for(let i=0;i<20;i++){
   const u=-.44+noise(i*73+2)*.80,v=.024+noise(i*29+23)*.60;
   mark([L(u,v,.011),L(Math.min(.47,u+.03+noise(i+9)*.07),v+.012,.011)],i%3?'#3b362a7e':'#cab993a1',.58);
  }
  mark([p3,p2],lid>.3?'#d3b88c':'#ac9870',1.2);
  if(lid<.18){
   quad([[-.07,l/2,h-.19],[.075,l/2,h-.19],[.075,l/2,h-.055],[-.07,l/2,h-.055]],'#9c8b67','#3b3124');
   mark([[-.025,l/2,h-.16],[.029,l/2,h-.16]],'#24241d',1.05);
  }
  g.restore();
 }
 function lid(act,id,opened,reduced){
  if(!opened)return 0;
  if(reduced||act?.wasOpen||act?.id!==id||act?.kind!=='loot')return 1;
  const p=act.p;
  return clamp(smooth(.24,.62,p)+.033*Math.sin((p-.64)*28)*Math.max(0,1-smooth(.62,.95,p))*(p>.62));
 }
 // Pose envelopes share their clock with pathfinding and contact sounds.
 function gait(anim,now,run=false,calm=false){
  if(!anim)return {phase:0,frame:'',lift:0,stretch:1,lean:0};
  const travel=clamp((now-(anim.start??anim.at))/(anim.length||105),0,anim.steps.length);
  const index=Math.min(anim.steps.length-1,Math.floor(travel)), f=travel-index;
  const b=Math.sin(Math.PI*clamp(f)),load=smooth(0,.15,f)*(1-smooth(.17,.48,f)),edge=Math.min(smooth(0,.56,travel),smooth(0,.65,anim.steps.length-travel));
  return {phase:f,index,frame:!edge?'':f<.23||f>.78?'step':'walk',lift:calm?0:edge*Math.max(0,b-.21)*(run?3.9:1.75),
   stretch:calm?1:1-.027*load*edge,lean:calm?0:edge*(run?.076:.028)+.018*b*edge};
 }
 function beat(p,kind,calm){
  if(calm)return {lead:0,contact:0,carry:0};
  const lead=smooth(.03,.24,p)*(1-smooth(.37,.60,p)),contact=smooth(.24,.45,p)*(1-smooth(.56,.91,p));
  return {lead,contact,carry:smooth(.38,.57,p)*(1-smooth(.70,.97,p))*(kind==='loot'?.6:1)};
 }
 function lighting(g,zone){
  const air=zone==='square'||zone==='yard'?'#86a6ae0b':zone==='service'?'#6b8f8c13':'#73958d0f';
  g.save();g.globalCompositeOperation='screen';
  const sky=g.createLinearGradient(0,0,0,500);sky.addColorStop(0,air);sky.addColorStop(.58,air.slice(0,7)+'06');sky.addColorStop(1,air.slice(0,7)+'00');
  g.fillStyle=sky;g.fillRect(0,0,1040,620);g.restore();
 }
 function silhouette(g,i,sx,sy,sw,sh,x,y,w,h,light='#d3c59a'){
  g.save();g.shadowColor=light;g.shadowBlur=6;g.shadowOffsetX=0;g.shadowOffsetY=0;g.globalAlpha=.87;
  g.drawImage(i,sx,sy,sw,sh,x,y,w,h);g.restore();
 }
 return Object.freeze({contact,corners,mount,pallet,crate,lid,gait,beat,lighting,silhouette,smooth});
})();
