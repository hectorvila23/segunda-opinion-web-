/* Portada: presupuesto «traducido», abierto/cerrado y botón Dudas de la barra del móvil. */
(function(){
  var d=document, $=function(s){return d.querySelector(s);}, CA=d.documentElement.lang.indexOf('ca')===0;
  var sec=$('.trad'), lin=$('#lin'), obj=$('#obj'), b0=$('#b0'), b1=$('#b1'), tocado=false;
  function modo(claro){
    sec.classList.toggle('claro',claro); b0.setAttribute('aria-pressed',!claro); b1.setAttribute('aria-pressed',claro);
    lin.querySelectorAll('.j').forEach(function(e){e.setAttribute('aria-hidden',claro);});
    lin.querySelectorAll('.c').forEach(function(e){e.setAttribute('aria-hidden',!claro);});
  }
  b0.addEventListener('click',function(){tocado=true;modo(false);});
  b1.addEventListener('click',function(){tocado=true;modo(true);});
  lin.addEventListener('click',function(e){
    var b=e.target.closest('button'); if(!b) return; tocado=true; modo(true);
    lin.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-current',x===b);});
    obj.classList.add('sale'); setTimeout(function(){obj.src=b.dataset.img;obj.alt=b.dataset.alt;obj.classList.remove('sale');},230);
  });
  if('IntersectionObserver' in window){
    var ver=new IntersectionObserver(function(es){ if(!es[0].isIntersecting) return; ver.disconnect(); setTimeout(function(){if(!tocado) modo(true);},1800); },{threshold:.5});
    ver.observe(lin);
  }

  // Abierto o cerrado, hora de Madrid (lunes a viernes 9-13 y 16-20)
  var est=$('#est');
  function hora(){
    var p={}; new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Madrid',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).forEach(function(x){p[x.type]=x.value;});
    var t=p.hour*60+ +p.minute, ab=!/Sat|Sun/.test(p.weekday)&&((t>=540&&t<780)||(t>=960&&t<1200));
    est.textContent=ab?(CA?'Obert ara':'Abierto ahora'):(CA?'Ara tancat':'Ahora cerrado'); est.classList.toggle('on',ab);
  }
  hora(); setInterval(hora,30000);

  // «Dudas» abre el asistente; si aún no ha cargado, baja a las preguntas
  $('#dudas').addEventListener('click',function(){ var a=$('.as-btn'); if(a) a.click(); else $('#preguntas').scrollIntoView(); });
})();
