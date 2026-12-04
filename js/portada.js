/* PROPUESTA v2 · animaciones al hacer scroll, pasos fijos, vídeos y mensaje de WhatsApp con lo marcado */
(function(){
  var root = document.documentElement;
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var wide = matchMedia("(min-width: 901px)");
  if(!reduce) root.classList.add("anim");

  var bar = document.querySelector(".ink-progress span");
  var track = document.querySelector(".ribbon-track");
  var stepsSec = document.querySelector(".steps-sec");
  var stepItems = document.querySelectorAll(".steps li");
  var stepPics = document.querySelectorAll(".steps-photos picture");
  var stepBars = document.querySelectorAll(".steps-bar i");
  var reelWrap = document.querySelector(".team-sec");
  var reel = document.querySelector(".reel");
  var ticking = false;

  function clamp(v){ return Math.max(0, Math.min(1, v)); }
  function frame(){
    ticking = false;
    var h = root.scrollHeight - innerHeight;
    if(bar) bar.style.transform = "scaleX(" + (h > 0 ? clamp(scrollY / h) : 0) + ")";
    if(reduce) return;
    /* cinta: se desliza en horizontal mientras bajas */
    if(track){ track.style.transform = "translateX(" + (-scrollY * 0.35 % (track.scrollWidth / 2)) + "px)"; }
    /* pasos: la sección se queda fija y cada tramo de scroll enciende un paso */
    if(stepsSec && wide.matches){
      var r = stepsSec.getBoundingClientRect();
      var p = clamp(-r.top / (r.height - innerHeight));
      var idx = Math.min(3, Math.floor(p * 4));
      stepItems.forEach(function(li, i){ li.classList.toggle("is-on", i === idx); });
      stepPics.forEach(function(pi, i){ pi.classList.toggle("is-on", i === idx); });
      stepBars.forEach(function(b, i){ b.style.setProperty("--f", clamp(p * 4 - i)); });
    }
    /* equipo: la fila de vídeos avanza en horizontal con el scroll */
    if(reel && wide.matches){
      var rr = reelWrap.getBoundingClientRect();
      /* el director queda en el centro cuando la sección está a media pantalla */
      var q = clamp((innerHeight * 0.85 - rr.top) / (rr.height + innerHeight * 0.3));
      var max = Math.max(0, reel.scrollWidth - innerWidth);
      reel.style.transform = "translateX(" + (-q * max) + "px)";
    }
  }
  /* móvil: la fila empieza con el Dr. Ramón Vilà en el centro */
  var dir = document.querySelector(".reel .is-director");
  var rw = document.querySelector(".reel-wrap");
  if(dir && rw && !wide.matches){ rw.scrollLeft = dir.offsetLeft + dir.offsetWidth / 2 - rw.clientWidth / 2; }
  function onScroll(){ if(!ticking){ ticking = true; requestAnimationFrame(frame); } }
  addEventListener("scroll", onScroll, {passive:true});
  addEventListener("resize", onScroll);
  frame();

  /* lo que entra en pantalla aparece */
  var els = document.querySelectorAll(".reveal, .reveal-sheet, .reveal-img, .sheet-wrap, .sec h2");
  if(!reduce && "IntersectionObserver" in window){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); } });
    }, {rootMargin:"0px 0px -12% 0px", threshold:0.12});
    els.forEach(function(el){
      el.style.setProperty("--i", el.parentNode ? [].indexOf.call(el.parentNode.children, el) : 0);
      io.observe(el);
    });
    /* vídeos: solo se reproducen cuando se ven */
    var vio = new IntersectionObserver(function(entries){
      entries.forEach(function(e){ var v = e.target; if(e.isIntersecting){ v.preload = "auto"; var pr = v.play(); if(pr && pr.catch) pr.catch(function(){}); } else { v.pause(); } });
    }, {threshold:0.25});
    document.querySelectorAll(".reel video").forEach(function(v){ vio.observe(v); });
  } else {
    els.forEach(function(el){ el.classList.add("in"); });
  }

  /* situaciones marcadas → mensaje de WhatsApp */
  var btn = document.getElementById("builder-btn"), txtEl = document.getElementById("builder-text");
  var boxes = document.querySelectorAll(".sits input");
  function update(){
    var m = [].slice.call(boxes).filter(function(b){ return b.checked; }).map(function(b){ return b.value; });
    var t = "Hola, os he encontrado en la web de segunda opinión (portada).";
    if(m.length) t += " Me pasa esto:\n- " + m.join("\n- ") + "\n";
    t += " Quiero pedir mi valoración.";
    btn.href = "https://wa.me/34650341849?text=" + encodeURIComponent(t);
    txtEl.innerHTML = m.length
      ? "<b>" + (m.length === 1 ? "Has marcado 1 situación." : "Has marcado " + m.length + " situaciones.") + "</b> Van en tu mensaje."
      : "Puedes marcar varias, o escribirnos directamente.";
  }
  boxes.forEach(function(b){ b.addEventListener("change", update); });

  document.querySelectorAll(".copy").forEach(function(b){
    b.addEventListener("click", function(){
      var o = b.textContent;
      try{ navigator.clipboard.writeText(b.dataset.copy).then(function(){ b.textContent = "Copiado"; setTimeout(function(){ b.textContent = o; }, 1600); }); }catch(e){}
    });
  });
})();
