/* Propuesta de portada: apariciones, fotos que se acercan, abanico de fichas, sobre que se abre, pasos y pie. */
(function(){
  var quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* 1 · aparecer al entrar en pantalla */
  var obs = "IntersectionObserver" in window ? new IntersectionObserver(function(es){
    es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add("in"); obs.unobserve(e.target); } });
  }, { threshold:.18, rootMargin:"0px 0px -6% 0px" }) : null;
  [].forEach.call(document.querySelectorAll(".rv,.blur-t,.card,.hero"), function(el){ obs ? obs.observe(el) : el.classList.add("in"); });
  requestAnimationFrame(function(){ document.querySelector(".hero").classList.add("in"); });

  /* 2 · fotos del equipo: empiezan separadas y se acercan al centro con el scroll (escritorio) */
  var caja = document.querySelector(".team-box"), fotos = [].slice.call(document.querySelectorAll(".ph"));
  var env = document.querySelector(".env"), giant = document.querySelector(".giant");
  function avance(el, ini, fin){
    var r = el.getBoundingClientRect(), h = innerHeight;
    var p = (h * ini - r.top) / (r.height + h * (ini - fin));
    return Math.max(0, Math.min(1, p));
  }
  function alScroll(){
    if(quieto) return;
    if(caja && innerWidth > 760){
      var p = avance(caja, 1, .25);
      fotos.forEach(function(f, i){
        var lado = f.className.match(/p[1-3]\b/) ? -1 : 1, k = 1 - p;
        f.style.transform = "translate(" + (lado * k * 140) + "px," + ((i % 2 ? 1 : -1) * k * 50) + "px) rotate(" + (lado * k * 9) + "deg) scale(" + (.86 + p * .14) + ")";
        f.style.opacity = .35 + p * .65;
      });
    }
    if(env){ var o = Math.min(1, avance(env, .95, .35) * 1.25); env.style.setProperty("--o", o.toFixed(3)); env.classList.toggle("abierto", o > .5); }
    if(giant){
      var falta = document.documentElement.scrollHeight - (scrollY + innerHeight);
      giant.style.setProperty("--b", Math.max(0, Math.min(1, falta / 500)).toFixed(3));
    }
  }
  var pend = false;
  addEventListener("scroll", function(){ if(!pend){ pend = true; requestAnimationFrame(function(){ pend = false; alScroll(); }); } }, { passive:true });
  addEventListener("resize", alScroll); alScroll();

  /* 3 · abanico de fichas «Tráenos lo que ya tienes»: gira solo */
  var fichas = [].slice.call(document.querySelectorAll(".fan .f")), cap = document.querySelector(".fan-cap");
  var textos = [
    ["El presupuesto", "El que te dieron, aunque sea a mano"],
    ["Tus radiografías", "En papel, en un CD o en el móvil"],
    ["Tu historia clínica", "Pídela a tu clínica: la primera copia es gratis"],
    ["Tus medicamentos", "La lista de lo que tomas"],
    ["Tu tarjeta de mutua", "Si tienes, tráela"],
    ["Fotos de tu boca", "Si te hicieron alguna, nos ayudan"]
  ];
  var actual = 0;
  function abanico(){
    var n = fichas.length, ancho = Math.min(innerWidth, 900), paso = Math.max(78, Math.min(150, ancho / 6.2));
    fichas.forEach(function(f, i){
      var d = ((i - actual) % n + n + Math.floor(n / 2)) % n - Math.floor(n / 2);
      var x = d * paso, y = Math.abs(d) * Math.abs(d) * 9, rot = d * 11, s = d === 0 ? 1.08 : .86;
      f.style.transform = "translate(" + x + "px," + y + "px) rotate(" + rot + "deg) scale(" + s + ")";
      f.style.zIndex = 10 - Math.abs(d); f.style.opacity = Math.abs(d) > 2 ? 0 : 1;
      f.classList.toggle("on", d === 0);
    });
    if(cap) cap.innerHTML = "<b>" + textos[actual][0] + "</b><span>" + textos[actual][1] + "</span>";
  }
  if(fichas.length){
    abanico(); addEventListener("resize", abanico);
    if(!quieto) setInterval(function(){ if(document.hidden) return; actual = (actual + 1) % fichas.length; abanico(); }, 2300);
  }

  /* 4 · pasos en abanico con flechas */
  var cartas = [].slice.call(document.querySelectorAll(".deck .s")), paso = 0;
  function mazo(){
    cartas.forEach(function(c, i){
      var d = i - paso, a = Math.abs(d);
      c.style.transform = "translateX(" + (d * Math.min(250, innerWidth * .32)) + "px) rotate(" + (d * 7) + "deg) scale(" + (d === 0 ? 1 : .88) + ")";
      c.style.opacity = a > 1 ? 0 : (d === 0 ? 1 : .55);
      c.style.filter = d === 0 ? "none" : "blur(1.5px)";
      c.style.zIndex = 10 - a;
      c.setAttribute("aria-hidden", d === 0 ? "false" : "true");
    });
  }
  if(cartas.length){
    mazo(); addEventListener("resize", mazo);
    document.querySelector(".deck-nav .prev").addEventListener("click", function(){ paso = (paso - 1 + cartas.length) % cartas.length; mazo(); });
    document.querySelector(".deck-nav .next").addEventListener("click", function(){ paso = (paso + 1) % cartas.length; mazo(); });
    cartas.forEach(function(c, i){ c.addEventListener("click", function(){ paso = i; mazo(); }); });
  }
})();
