/* Portada: presupuesto «traducido» y abierto/cerrado. */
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

  // Abierto o cerrado: el horario y las fiestas están en js/web.js
  var est=$('#est'), hs=est.nextElementSibling, normal=hs.textContent;
  function hora(){
    var h=window.horario(CA);
    est.textContent=h.abierto?(CA?'Obert ara':'Abierto ahora'):h.fiesta?(CA?'Tancat per festes':'Cerrado por fiestas'):(CA?'Ara tancat':'Ahora cerrado');
    est.classList.toggle('on',h.abierto);
    hs.textContent=h.fiesta?(CA?'Tornem ':'Volvemos ')+h.cuando:normal;
  }
  hora(); setInterval(hora,30000);
})();
