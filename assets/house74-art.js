'use strict';
// Hand-built environments use the same feet plane as House74 navigation.
const HouseArt74=(()=>{
 const styles=[
  ['#534b40','#493f36','#716558','#c59b67'], ['#64594c','#5c513f','#746c5d','#db9d6c'],
  ['#425457','#364346','#576262','#9bc4c6'], ['#5b5143','#494032','#74604c','#d5a367'],
  ['#52544e','#3d433f','#626457','#d2a56d'], ['#5e554d','#4c4540','#777166','#d2a085'],
  ['#46535a','#33434b','#586773','#90bfd5'], ['#626f64','#484f4a','#858e79','#b4c8ac'],
  ['#5b5147','#413a35','#6c5a51','#dfab74'], ['#54504f','#454145','#716972','#daa887'],
  ['#4c575c','#3e4646','#68757d','#b5d3d9']
 ];
 const cache=new Map();
 const surfaceTexture=new Image();
 surfaceTexture.onload=()=>{cache.clear();if(typeof requestPaint==='function')requestPaint();};
 surfaceTexture.src='art/surfacesviblovo.webp';
 const q=House74.point;
 const lerp=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
 const shade=(g,p,fill,stroke=null)=>{
  if(p.length<2)return;g.beginPath();g.moveTo(...p[0]);for(const a of p.slice(1))g.lineTo(...a);g.closePath();
  if(fill){g.fillStyle=fill;g.fill();}if(stroke){g.strokeStyle=stroke;g.stroke();}
 };
 const seam=(g,c,width,p)=>{
  g.strokeStyle=c;g.lineWidth=width;g.beginPath();g.moveTo(...p[0]);for(const a of p.slice(1))g.lineTo(...a);g.stroke();
 };
 function ell(g,x,y,w,h,fill){
  g.fillStyle=fill;g.beginPath();g.ellipse(x,y,w,h,0,0,Math.PI*2);g.fill();
 }
 function light(g,x,y,rx,ry,c,a=.25){
  g.save();g.translate(x,y);g.scale(1,ry/rx);
  const rad=g.createRadialGradient(0,0,4,0,0,rx);rad.addColorStop(0,c);rad.addColorStop(1,'#0000');
  g.globalAlpha=a;g.fillStyle=rad;g.fillRect(-rx,-rx,2*rx,2*rx);g.restore();
 }
 function random(seed){
  let x=seed|0;
  return ()=>{x^=x<<13;x^=x>>>17;x^=x<<5;return (x>>>0)/4294967296;};
 }
 function wall(g,a,b,h,fill,level,side){
  const u=[a[0],a[1]-h],v=[b[0],b[1]-h],r=random(417+37*level+side*15);
  g.save();shade(g,[a,b,v,u],null);g.clip();
  const grad=g.createLinearGradient(0,Math.min(u[1],v[1]),0,Math.max(a[1],b[1]));
  grad.addColorStop(0,'#1c2322');grad.addColorStop(.21,fill);grad.addColorStop(.87,fill);grad.addColorStop(1,'#171b1b');
  g.fillStyle=grad;g.fillRect(0,0,1440,840);
  if(surfaceTexture.naturalWidth===1126){
   // Real material already used by the adjacent exterior. Project across
   // the wall plane once per room, below doors, scratches and fixtures.
   g.save();g.globalCompositeOperation='soft-light';g.globalAlpha=.47;
   g.setTransform(b[0]-a[0],b[1]-a[1],0,h,a[0],a[1]-h);
   g.drawImage(surfaceTexture,223+side*23,33,45,165,0,0,1,1);g.restore();
  }
  const band=p=>[p[0],p[1]-h*.33];
  shade(g,[a,b,band(b),band(a)],side?'#20231c4a':'#51492961');
  seam(g,'#1418148e',2.5,[band(a),band(b)]);
  seam(g,'#181b17bc',5,[a,b]);
  for(let i=0;i<1300;i++){
   const at=r(),base=lerp(a,b,at),k=r()*h,w=1+r()*8;
   g.fillStyle=r()<.53?'#c2af8d14':'#14171528';g.fillRect(base[0],base[1]-k,w,1+r()*1.8);
  }
  for(let i=0;i<31;i++){
   const at=r(),base=lerp(a,b,at),p=[base[0],base[1]-r()*.87*h];
   const tw=r()*41,th=7+r()*35;
   shade(g,[p,[p[0]+tw*.7,p[1]-th*.26],[p[0]+tw,p[1]+th*.22],[p[0]+tw*.62,p[1]+th*.72],[p[0]+tw*.17,p[1]+th*.61]],i%3?'#1f211e35':'#d0bfa237');
  }
  g.restore();
  seam(g,'#151817',6,[u,v]);seam(g,'#a8a9943b',1.8,[u,v]);
 }
 function opening(g,a,b,start,end,top,bottom,colours,windowed=false){
  const l=lerp(a,b,start),r=lerp(a,b,end),p=[l[0],l[1]-bottom],q=[r[0],r[1]-bottom],u=[l[0],l[1]-top],v=[r[0],r[1]-top];
  const [shade1,shade2,trim]=colours;
  shade(g,[p,q,v,u],shade1,trim);
  const inset=(A,B,t)=>lerp(A,B,t);
  const ll=inset(p,q,.07),rr=inset(p,q,.93),uu=inset(u,v,.07),vv=inset(u,v,.93);
  shade(g,[ll,rr,vv,uu],shade2,'#14191a');
  if(windowed){
   const h=lerp(ll,uu,.43),j=lerp(rr,vv,.43);
   seam(g,'#282e2d',3,[h,j]);seam(g,'#262d2c',3,[lerp(ll,rr,.52),lerp(uu,vv,.52)]);
   shade(g,[ll,lerp(ll,rr,.25),lerp(uu,vv,.16),uu],'#616d622f');
   seam(g,'#9fb5bc60',1,[lerp(ll,uu,.15),lerp(uu,vv,.39),lerp(ll,rr,.16)]);
  }else{
   const h=lerp(rr,vv,.43);ell(g,h[0]-7,h[1],3.7,2.4,'#a59a67');
   const floor=[...q];seam(g,'#1e2321bd',4,[p,floor]);
  }
 }
 function stairs(g,f,n,dir,tint){
  const [x,y]=q(f.x,f.y),up=dir==='up',p=[x,y],a=[x-59,y-24],b=[x+42,y-27],h=up?115:70;
  const v=[b[0],b[1]-h],u=[a[0],a[1]-h],base=[x+50,y+25],left=[x-50,y+22];
  shade(g,[a,b,v,u],'#131a1b','#8b8b7673');
  shade(g,[left,base,b,a],'#555449','#242a28');
  if(up){
   for(let j=0;j<7;j++){
    const cy=y-26-j*12,dx=j*1.7;
    shade(g,[[x-52+dx,cy],[x+42-dx,cy-5],[x+44-dx,cy-13],[x-49+dx,cy-8]],j%2?'#55554c':'#646158','#242724');
    seam(g,'#a6a18a70',1,[[x-49+dx,cy-7],[x+41-dx,cy-13]]);
   }
  }else{
   for(let j=0;j<5;j++){
    const cy=y-7-j*10,dx=j*2.7;
    shade(g,[[x-39+dx,cy],[x+37-dx,cy-4],[x+34-dx,cy-11],[x-37+dx,cy-7]],j%2?'#3e453e':'#545951','#252a25');
   }
  }
  seam(g,'#2d3230',4,[[x-52,y+13],[x-49,y-40],[x-41,y-(up?101:61)]]);
  seam(g,'#9c9780',2,[[x-52,y+13],[x-49,y-40],[x-41,y-(up?101:61)]]);
  ell(g,x+32,y-(h+7),5,4,tint);light(g,x+32,y-(h+4),31,24,tint,.22);
  g.font='900 14px sans-serif';g.textAlign='center';g.fillStyle='#cec9b4';
  g.fillText(up?'↑ '+(n+1):n>1?'↓ '+(n-1):'ВЫХОД',x,y-h-25);
 }
 function mat(g,x,y,k){
  if(k==='pool'){
   const ps=[[x-43,y+1],[x-17,y-15],[x+15,y-16],[x+39,y-4],[x+42,y+13],[x+8,y+18],[x-31,y+12]];
   shade(g,ps,'#45666a70','#a0b7a05f');seam(g,'#91beb070',1,[[x-26,y+1],[x-6,y-2],[x+12,y+1],[x+23,y-3]]);
  }else if(k==='rug'){
   shade(g,[[x-41,y-1],[x-2,y-19],[x+33,y-2],[x-5,y+18]],'#745648','#3a2f28');
   for(let j=0;j<6;j++)seam(g,j%3?'#b0926f55':'#332a25a0',1,[[x-36+j*6,y-2-j*2.4],[x-4+j*5.7,y+14-j*2.7]]);
  }
 }
 function box(g,x,y,w,h,d,cols){
  const [top,left,right]=cols;
  shade(g,[[x-w,y-d],[x,y],[x,y-h],[x-w,y-d-h]],left,'#252621');
  shade(g,[[x,y],[x+w,y-d],[x+w,y-d-h],[x,y-h]],right,'#252621');
  shade(g,[[x-w,y-d-h],[x,y-h],[x+w,y-d-h],[x,y-d*2-h]],top,'#22231e');
  seam(g,'#a997762f',1,[[x-w+2,y-d-h],[x,y-h+1],[x+w-2,y-d-h]]);
 }
 function prop(g,z,p){
  const i=House74.floorNo(z)-1;if(i<0)return false;
  const k=p.prop??p.kind;if(!k||k==='dog'||k==='foe'||k==='blue'||k==='pool'||k==='rug')return false;
  const [x,y]=q(p.x,p.y);g.save();
  light(g,x+4,y+2,57,17,'#171a17',.67);
  const wood=['#74634b','#504432','#3f392d'],steel=['#6c7774','#45534d','#354443'];
  if(k==='partition'||k==='sidedoor'||k==='curtain'||k==='mailboxes'){
   // Cutaway-height interior screen, applied to this exact obstruction cell.
   const h=k==='curtain'?63:k==='mailboxes'?74:98,w=63,d=30,rise=k==='curtain'?0:4;
   const shade1=k==='sidedoor'?'#345865':k==='curtain'?'#687a73':k==='mailboxes'?'#656552':styles[i][0];
   shade(g,[[x-w*.5,y+d*.5],[x+w*.5,y-d*.5],[x+w*.5,y-d*.5-h],[x-w*.5,y+d*.5-h]],shade1,'#282e2c');
   shade(g,[[x+w*.5,y-d*.5],[x+w*.5+8,y-d*.5+4],[x+w*.5+8,y-d*.5+4-h],[x+w*.5,y-d*.5-h]],'#323732','#252822');
   shade(g,[[x-w*.5,y+d*.5-h],[x-w*.5+8,y+d*.5-h+4],[x+w*.5+8,y-d*.5-h+4],[x+w*.5,y-d*.5-h]],'#797666','#3e4138');
   if(k==='sidedoor'){
    opening(g,[x-w*.5,y+d*.5],[x+w*.5,y-d*.5],.09,.92,h-7,1,['#324b56','#46768c','#192d33']);
    ell(g,x+15,y-42,2.1,2.3,'#b3a682');
   }else if(k==='mailboxes'){
    for(let j=0;j<4;j++)for(let t=0;t<3;t++){
     const px=x-26+t*17,py=y+(x-px)*.43-22-j*12;
     shade(g,[[px,py],[px+14,py-6],[px+14,py-16],[px,py-10]],j%2?'#736f5a':'#5f5e51','#333830');
     seam(g,'#90866a',1,[[px+4,py-8],[px+9,py-10]]);
    }
   }else if(k==='curtain'){
    for(let j=0;j<12;j++){const px=x-w*.49+j*5.2,py=y+(x-px)*.46;
     shade(g,[[px,py-4],[px+2,py-4],[px+2,py-h],[px,py-h]],j%2?'#283c3b66':'#b0a89939');}
   }else{
    seam(g,'#211f1a92',4,[[x-30,y+14-20],[x+30,y-14-20]]);
    seam(g,'#847e6f4a',2,[[x-28,y+12-h],[x+27,y-13-h]]);
   }
  }else if(k==='bed'||k==='sofa'){
   const couch=k==='sofa',h=couch?25:12,w=couch?44:38;
   box(g,x,y,w,h,18,couch?['#796356','#534640','#403b33']:['#8e8272','#61584c','#50493f']);
   if(couch)box(g,x-12,y-27,31,20,7,['#786955','#625445','#4d473a']);
   else{
    shade(g,[[x-31,y-32],[x-11,y-42],[x+6,y-34],[x-14,y-25]],'#a59c83','#615a4b');
    shade(g,[[x-2,y-22],[x+23,y-34],[x+39,y-30],[x+12,y-12]],'#626c64','#393d37');
   }
  }else if(k==='slab'){
   shade(g,[[x-54,y+9],[x-42,y-22],[x-21,y-68],[x+36,y-77],[x+51,y-45],[x+21,y+2]],'#727063','#3b3e36');
   shade(g,[[x-54,y+9],[x+21,y+2],[x+51,y-45],[x+46,y-33],[x+21,y+13],[x-47,y+20]],'#4d4d44','#383932');
   seam(g,'#3b3b33',2,[[x-21,y-66],[x-1,y-53],[x+9,y-56],[x+21,y-37],[x+16,y-29],[x+30,y-11]]);
   for(let j=0;j<4;j++)seam(g,'#4e4c40',1.8,[[x+28+j*4,y-56-j*2],[x+48+j*4,y-61-j*3]]);
  }else if(k==='antenna'){
   seam(g,'#322f27',4,[[x-7,y],[x,y-8],[x,y-115]]);
   seam(g,'#a9a28d94',1,[[x,y-113],[x-27,y-100],[x+25,y-89],[x+9,y-80]]);
   ell(g,x,y-114,2,2,'#aa7853');
  }else if(k==='pipe'){
   seam(g,'#313e41',11,[[x-10,y-4],[x-14,y-85],[x+30,y-99]]);
   seam(g,'#78978f68',2,[[x-11,y-6],[x-15,y-85],[x+30,y-99]]);
   seam(g,'#6086867f',1,[[x+26,y-94],[x+26,y-78]]);
  }else if(k==='rubble'){
   const r=random(p.x*109+p.y*23+1);
   for(let j=0;j<9;j++){const v=x+(r()-.53)*70,h=6+r()*18,t=y+(r()-.5)*24,w=6+r()*14;
    shade(g,[[v-w,t],[v-w*.35,t-h],[v+w*.3,t-h*.93],[v+w,t-3],[v,t+5]],j%3?'#5c564e':'#887867','#34362e');}
  }else if(k==='cabinet'||k==='shelves'){
   box(g,x,y,33,k==='shelves'?76:83,15,k==='shelves'?wood:steel);
   for(let j=0;j<3;j++){const k=j*19+15;seam(g,'#282e27ac',2,[[x-30,y-12-k],[x,y-k]]);ell(g,x-13,y-5-k,3,1.1,'#a58c64');}
  }else if(k==='bench'||k==='desk'){
   const h=k==='desk'?42:21;
   box(g,x,y-h+12,39,12,16,wood);
   seam(g,'#32352c',4,[[x-24,y-6],[x-24,y-30],[x-18,y-30]]);
   seam(g,'#32352c',4,[[x+22,y-8],[x+22,y-30],[x+17,y-30]]);
   if(k==='desk')shade(g,[[x-12,y-h+3],[x+7,y-h-4],[x+18,y-h+2],[x-2,y-h+9]],'#b1a48e');
  }else if(k==='crate'||k==='med'||k==='tools'){
   box(g,x,y,23,k==='crate'?22:11,11,k==='crate'?wood:k==='med'?['#818e77','#576a5b','#495b50']:steel);
   if(k==='med'){seam(g,'#e1d6be',2,[[x-8,y-18],[x+8,y-18]]);seam(g,'#e1d6be',2,[[x,y-22],[x,y-14]]);}
   if(k==='tools')ell(g,x,y-18,8,2,'#a88656');
  }else if(k==='radio'){
   box(g,x,y,20,16,10,steel);seam(g,'#a7a48a',1,[[x+9,y-23],[x+16,y-46]]);
   ell(g,x-5,y-10,2,2,'#bd8861');
  }else if(k==='food'){
   shade(g,[[x-15,y],[x-15,y-22],[x-10,y-28],[x+8,y-26],[x+12,y-11],[x+13,y-3],[x+1,y+3]],'#b38559','#56442e');ell(g,x-2,y-15,7,5,'#c4a277');
  }else if(k==='bottle'){
   shade(g,[[x-4,y],[x-7,y-16],[x-3,y-21],[x-3,y-26],[x+3,y-27],[x+3,y-20],[x+6,y-16],[x+5,y]],'#7a9a91','#465c5a');ell(g,x,y-26,3.8,1.5,'#bbab82');
  }else if(k==='bowl'){
   ell(g,x,y-3,13,7,'#78827a');ell(g,x,y-6,9,4,'#384b46');seam(g,'#bbb69b86',1,[[x-7,y-8],[x,y-9],[x+5,y-7]]);
  }else if(k==='frame'){
   shade(g,[[x-11,y-1],[x-13,y-20],[x+6,y-25],[x+8,y-5]],'#92805d','#383326');shade(g,[[x-8,y-5],[x-10,y-17],[x+3,y-21],[x+5,y-8]],'#51493b');
  }
  g.restore();return true;
 }
 function make(z){
  const n=House74.floorNo(z),theme=House74.floors[n-1].theme,[wallA,wallB,tile,tint]=styles[n-1];
  const c=document.createElement('canvas'),{w,h}=House74.layout;
  c.width=w;c.height=h;const g=c.getContext('2d',{alpha:false}),r=random(15719+n*931);
  const [a,b,e,d]=[[-.44,-.44],[8.44,-.44],[8.44,8.44],[-.44,8.44]].map(v=>q(...v));
  const bg=g.createRadialGradient(760,472,45,710,456,770);
  bg.addColorStop(0,'#414742');bg.addColorStop(.55,'#252928');bg.addColorStop(1,'#121817');
  g.fillStyle=bg;g.fillRect(0,0,w,h);
  shade(g,[[d[0]-14,d[1]+10],e,[b[0]+29,b[1]+17],[b[0]+29,b[1]+51],[e[0]+6,e[1]+39],[d[0]-13,d[1]+45]],'#2a2e2b','#373b32');
  wall(g,a,b,theme==='roof'?172:153,wallA,n,0);
  wall(g,a,d,theme==='roof'?172:153,wallB,n,1);
  opening(g,a,b,.33,.52,119,51,['#45575a','#718079','#a2a08a'],true);
  opening(g,a,b,.67,.86,118,0,['#332e28','#575244','#1f2421']);
  opening(g,a,d,.23,.44,119,52,['#4b5957',theme==='roof'?'#9caeab':'#657573','#a9a18b'],true);
  opening(g,a,d,.67,.88,118,0,['#373a34',theme==='blue'?'#32617c':'#4c5149','#232925']);
  g.save();House74.trace(g,z);g.clip();g.fillStyle=tile;g.fillRect(0,0,w,h);
  if(surfaceTexture.naturalWidth===1126){
   g.save();g.globalCompositeOperation='soft-light';g.globalAlpha=.44;
   g.drawImage(surfaceTexture,260+n*10,450,365,188,135,257,1170,535);g.restore();
  }
  for(let x=0;x<9;x++)for(let y=0;y<9;y++){
   const xu=x-.5,yu=y-.5,v=[[xu,yu],[xu+1,yu],[xu+1,yu+1],[xu,yu+1]].map(p=>q(...p));
   shade(g,v,'rgba(24,22,18,'+(r()*.12).toFixed(3)+')','#292b254e');
   if(r()<.37){const [tx,ty]=q(x+(r()-.5)*.8,y+(r()-.5)*.7);
    seam(g,'#25292578',1,[[tx-14,ty-3],[tx-5,ty-7],[tx+2,ty-4],[tx+8,ty-9]]);
   }
  }
  for(let j=0;j<4500;j++){
   const [x,y]=q(r()*9-.45,r()*9-.45);
   g.fillStyle=r()<.64?'#312f2922':'#c3ab8b20';g.fillRect(x,y,1+r()*4,1+r()*1.7);
  }
  for(let i=0;i<11;i++){const [x,y]=q(r()*8,r()*8);light(g,x,y,45+r()*64,17+r()*27,'#272d28',.2+r()*.21);}
  light(g,675,560,395,192,tint,theme==='roof'?.27:.16);
  light(g,809,369,207,95,tint,.22);
  if(['water','roof','blue'].includes(theme)){
   const s=g.createLinearGradient(665,338,617,639);s.addColorStop(0,tint+'5c');s.addColorStop(1,tint+'00');
   shade(g,[[648,358],[697,346],[865,654],[699,687]],s);if(theme==='water')mat(g,...q(4,4),'pool');
  }
  const rug=theme==='family'||theme==='nest'||theme==='blue';if(rug)mat(g,...q(7,4),'rug');
  for(const [x,y,k] of House74.floors[n-1].props)if(k==='rug'||k==='pool')mat(g,...q(x,y),k);
  // Muddy paired paw marks are part of the floor, without clickable circles.
  if(n<=7)for(let k=0;k<8;k++){
   const [x,y]=q(3.1+k*.34+(k%2)*.24,5-k*.4+(k%2)*.10);
   ell(g,x,y,4.2,2.25,'#232a2462');for(let j=0;j<3;j++)ell(g,x+(j-1)*3,y-3.7,1.2,1.25,'#232a244d');
  }
  if(theme==='family'){
   mat(g,...q(3,5),'rug');
   mat(g,...q(3.55,5),'rug');
  }
  if(theme==='work'||theme==='crack')for(let j=0;j<5;j++){
   const [x,y]=q(j*.8+1.25,4.7);
   seam(g,'#3f3c333a',1.9,[[x-13,y-8],[x+3,y-3],[x+16,y-3],[x+19,y+1]]);
  }
  g.restore();
  if(theme==='roof'){
   // A dim fictional skyline visible through a nearby window, not real coordinates.
   const p=lerp(a,d,.262),r=lerp(a,d,.417);
   for(let k=0;k<8;k++){
    const s=lerp(p,r,k*.115),h=7+(k*13+n*7)%27;
    shade(g,[[s[0],s[1]-56],[s[0]-5,s[1]-54],[s[0]-5,s[1]-54-h],[s[0],s[1]-57-h]],'#313f42bf');
   }
  }
  if(theme==='aid'){
   const [vx,vy]=lerp(a,d,.56);seam(g,'#dac7a298',4,[[vx-11,vy-91],[vx+5,vy-99]]);seam(g,'#dac7a298',4,[[vx-3,vy-105],[vx-3,vy-85]]);
  }
  for(const f of House74.gates[z])stairs(g,f,n,f.stair74,tint);
  g.font='bold 34px sans-serif';g.textAlign='left';g.fillStyle='#b8aa87af';
  const [tx,ty]=lerp(a,d,.555);g.fillText(String(n).padStart(2,'0'),tx,ty-91);
  for(const [x,y,k] of House74.floors[n-1].props)if(k!=='rug'&&k!=='pool'&&k!=='blue')prop(g,z,{x,y,prop:k});
  return c;
 }
 function draw(g,z){
  if(!House74.active(z))return false;
  let c=cache.get(z);if(c)cache.delete(z);else c=make(z);
  cache.set(z,c);
  if(cache.size>3)cache.delete(cache.keys().next().value);
  g.drawImage(c,0,0);return true;
 }
 return Object.freeze({draw,prop});
})();
