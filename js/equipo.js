/* Equipo: los siete en fila; al elegir a alguien, su vídeo se abre en grande con su descripción. */
(function(){
  var fila=document.querySelector('.team.fila'); if(!fila) return;
  var docs=[].slice.call(fila.querySelectorAll('.doc')), quieto=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var enCarril=matchMedia('(max-width:1080px)');
  function abrir(doc){
    fila.classList.toggle('hay',!!doc);
    docs.forEach(function(d){
      var si=d===doc, v=d.querySelector('video');
      d.classList.toggle('on',si); d.querySelector('.abre').setAttribute('aria-expanded',si);
      if(si||(!doc&&!quieto)){ if(si) v.currentTime=0; var p=v.play(); if(p) p.catch(function(){}); } else v.pause();
    });
    if(doc&&enCarril.matches) centrar(doc);
  }
  // En móvil la fila se desliza: la persona elegida queda centrada mientras crece
  function centrar(d){
    var fin=performance.now()+(quieto?0:650);
    (function paso(){
      fila.scrollLeft=d.offsetLeft-(fila.clientWidth-d.offsetWidth)/2;
      if(performance.now()<fin) requestAnimationFrame(paso);
    })();
  }
  docs.forEach(function(d,i){
    var b=d.querySelector('.abre');
    b.addEventListener('click',function(){ abrir(d.classList.contains('on')?null:d); });
    d.addEventListener('keydown',function(e){
      if(e.key==='Escape'){ abrir(null); b.focus(); return; }
      if(e.target!==b) return;
      var s=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0; if(!s) return;
      e.preventDefault(); var o=docs[(i+s+docs.length)%docs.length];
      o.querySelector('.abre').focus(); if(fila.classList.contains('hay')) abrir(o);
    });
  });
  // Los enlaces a una persona (por ejemplo, desde un artículo) la abren directamente
  function ancla(){ var d=location.hash&&document.getElementById(location.hash.slice(1)); if(d&&docs.indexOf(d)>-1) abrir(d); }
  addEventListener('hashchange',ancla); ancla();
})();
