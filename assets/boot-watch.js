(function(){
 'use strict';
 var pane=document.getElementById('boot-state');
 var detail=document.getElementById('boot-detail');
 var retry=document.getElementById('boot-retry');
 var ready=false;
 function fail(){
  if(ready)return;
  detail.textContent='Не удалось запустить игру. Сохранения не изменены.';
  retry.hidden=false;
 }
 var timer=setTimeout(fail,9000);
 retry.addEventListener('click',function(){window.location.reload();});
 window.addEventListener('error',function(event){
  if(event.target&&event.target.tagName==='SCRIPT'||event.filename)fail();
 },true);
 window.ZeroLineBoot={ready:function(){
  ready=true;
  clearTimeout(timer);
  pane.hidden=true;
  // Hide even if a stylesheet is missing.
  pane.style.display='none';
 }};
})();
