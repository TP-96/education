/* Shared site bar. Include right after <body>:
   <script src="ROOT/assets/site.js" data-root="ROOT/" data-course="3c03" data-title="Concept quiz"></script> */
(function(){
  var s=document.currentScript, root=s.getAttribute('data-root')||'/', course=s.getAttribute('data-course')||'', title=s.getAttribute('data-title')||'';
  var C={'3c03':['3C03','MECHENG 3C03 Manufacturing'],'2d03':['2D03','MECHENG 2D03 Design Elements'],'2z03':['2Z03','MATH 2Z03 Engineering Math III'],'2q04':['2Q04','MECHENG 2Q04']};
  var order=['3c03','2d03','2z03','2q04'];
  function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  var h='<div class="sb-in"><nav class="sb-crumbs" aria-label="Breadcrumb"><a class="home" href="'+root+'">Education</a>';
  if(course&&C[course]){h+='<span class="sep">/</span><a href="'+root+'courses/'+course+'/"><span class="long">'+C[course][1]+'</span><span class="short">'+C[course][0]+'</span></a>';}
  if(title){h+='<span class="sep here-sep">/</span><span class="here">'+esc(title)+'</span>';}
  h+='</nav><nav class="sb-courses" aria-label="Courses">';
  order.forEach(function(k){h+='<a href="'+root+'courses/'+k+'/"'+(k===course?' class="on"':'')+'>'+C[k][0]+'</a>';});
  h+='</nav><button class="sb-theme" type="button"></button></div>';
  var bar=document.createElement('header');bar.className='sb';bar.innerHTML=h;
  s.parentNode.insertBefore(bar,s);
  var de=document.documentElement;
  if(!de.dataset.theme){var t=null;try{t=localStorage.getItem('theme');}catch(e){}if(!t)t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';de.dataset.theme=t;}
  var btn=bar.querySelector('.sb-theme');
  function lab(){btn.textContent=de.dataset.theme==='dark'?'Light mode':'Dark mode';}
  btn.addEventListener('click',function(){var n=de.dataset.theme==='dark'?'light':'dark';de.dataset.theme=n;try{localStorage.setItem('theme',n);}catch(e){}lab();
    document.querySelectorAll('.theme-toggle').forEach(function(x){x.textContent=n==='dark'?'Light mode':'Dark mode';});});
  lab();
})();
