/* PROPUESTA · animaciones al hacer scroll (el bolígrafo va escribiendo) + mensaje de WhatsApp con lo marcado */
(function(){
  var root = document.documentElement;
  var tema = (location.search.match(/tema=([abc])/) || [])[1] || "c"; if(tema) root.setAttribute("data-tema", tema);
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(!reduce) root.classList.add("anim");

  /* 1) Línea de tinta bajo la cabecera que avanza con el scroll */
  var bar = document.querySelector(".ink-progress span");
  /* 3) Línea discontinua de los pasos que se dibuja mientras pasas por la sección */
  var steps = document.querySelector(".steps");
  var ticking = false;
  function onScroll(){
    ticking = false;
    var h = document.documentElement.scrollHeight - innerHeight;
    if(bar) bar.style.transform = "scaleX(" + (h > 0 ? Math.min(1, scrollY / h) : 0) + ")";
    if(steps && !reduce){
      var r = steps.getBoundingClientRect();
      var p = (innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.3);
      steps.style.setProperty("--p", Math.max(0, Math.min(1, p)).toFixed(3));
    }
  }
  addEventListener("scroll", function(){ if(!ticking){ ticking = true; requestAnimationFrame(onScroll); } }, {passive:true});
  addEventListener("resize", onScroll);
  onScroll();

  /* 2) Lo que entra en pantalla se «escribe»: números de los pasos, marcas de las promesas, la hoja del informe */
  var els = document.querySelectorAll(".reveal, .reveal-sheet, .sec h2");
  if(!reduce && "IntersectionObserver" in window){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, {rootMargin:"0px 0px -12% 0px", threshold:0.15});
    els.forEach(function(el, i){
      var sib = el.parentNode ? [].indexOf.call(el.parentNode.children, el) : 0;
      el.style.setProperty("--i", sib);
      io.observe(el);
    });
  } else {
    els.forEach(function(el){ el.classList.add("in"); });
  }

  /* Situaciones marcadas → mensaje de WhatsApp */
  var btn = document.getElementById("builder-btn"), txtEl = document.getElementById("builder-text");
  var boxes = document.querySelectorAll(".check-grid input");
  function update(){
    var m = [].slice.call(boxes).filter(function(b){ return b.checked; }).map(function(b){ return b.value; });
    var t = "Hola, os he encontrado en la web de segunda opinión (portada).";
    if(m.length) t += " Me pasa esto:\n- " + m.join("\n- ") + "\n";
    t += " Quiero pedir mi valoración.";
    btn.href = "https://wa.me/34650341849?text=" + encodeURIComponent(t);
    txtEl.innerHTML = m.length
      ? "<b>" + (m.length === 1 ? "Has marcado 1 situación." : "Has marcado " + m.length + " situaciones.") + "</b> Van en tu mensaje; te respondemos en horario de clínica."
      : "<b>Aún no has marcado nada.</b> Puedes escribirnos igualmente y contarnos tu caso.";
  }
  boxes.forEach(function(b){ b.addEventListener("change", update); });

  /* Copiar números */
  document.querySelectorAll(".copy").forEach(function(b){
    b.addEventListener("click", function(){
      var o = b.textContent;
      try{ navigator.clipboard.writeText(b.dataset.copy).then(function(){ b.textContent = "Copiado"; setTimeout(function(){ b.textContent = o; }, 1600); }); }catch(e){}
    });
  });
})();
