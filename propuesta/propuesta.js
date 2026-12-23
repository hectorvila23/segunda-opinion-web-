/* Propuesta de portada: apariciones, fotos que se acercan, abanico de fichas, sobre que se abre, pasos y pie. */
(function(){
  var quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* 1 · aparecer al entrar en pantalla */
  var obs = "IntersectionObserver" in window ? new IntersectionObserver(function(es){
    es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add("in"); obs.unobserve(e.target); } });
  }, { threshold:.18, rootMargin:"0px 0px -6% 0px" }) : null;
  [].forEach.call(document.querySelectorAll(".rv,.blur-t,.card"), function(el){ obs ? obs.observe(el) : el.classList.add("in"); });
  /* 1b · héroe: las fotos salen del centro y se reparten como cartas; luego siguen al ratón y se abren con el scroll */
  var hero = document.querySelector(".hero"), stage = document.querySelector(".stage"), cartasH = [].slice.call(document.querySelectorAll(".hc"));
  //            x%   y%   ancho  giro profundidad
  var ESC = [ [15,27,300,-7,.6], [7,67,150,6,1], [27,83,250,4,.8], [31,13,128,-4,1.2],
              [85,28,290,7,.6], [69,13,132,5,1.2], [74,83,270,-5,.8], [93,67,150,-6,1] ];
  var MOV = [ [22,9,150,-9,.6], [7,22,82,-12,1], [50,6,120,2,.8], [36,23,90,-4,1.2],
              [78,9,150,9,.6], [64,23,90,5,1.2], [50,30,0,0,0], [93,22,82,12,1] ];
  var repartido = false, mx = 0, my = 0, esMovil = false;
  function colocar(){
    esMovil = innerWidth <= 760;
    var P = esMovil ? MOV : ESC, W = stage.clientWidth, H = esMovil ? 300 : stage.clientHeight;
    cartasH.forEach(function(c, i){
      var q = P[i], w = q[2] * (esMovil ? 1 : Math.min(1.15, Math.max(.75, W / 1366)));
      c.style.setProperty("--x", q[0] + "%"); c.style.setProperty("--y", esMovil ? (70 + q[1] * 3.2) + "px" : q[1] + "%");
      c.style.setProperty("--w", w + "px"); c.style.setProperty("--z", Math.round(q[4] * 10));
      c.style.display = w ? "" : "none";
      c.style.setProperty("--bd", (-i * 1.1) + "s");
      c._q = q; c._dx = (50 - q[0]) / 100 * W; c._dy = esMovil ? (H * .9 - (70 + q[1] * 3.2)) : (50 - q[1]) / 100 * H;
      if(!repartido){ c.style.setProperty("--tx", c._dx + "px"); c.style.setProperty("--ty", c._dy + "px"); c.style.setProperty("--r", ((i % 2 ? 1 : -1) * (8 + i * 3)) + "deg"); c.style.setProperty("--s", ".35"); }
      else c.style.setProperty("--r", q[3] + "deg");
    });
  }
  function repartir(){
    if(repartido) return; repartido = true;
    cartasH.forEach(function(c, i){
      c.classList.add("dealt");
      setTimeout(function(){
        c.style.setProperty("--tx", "0px"); c.style.setProperty("--ty", "0px");
        c.style.setProperty("--r", c._q[3] + "deg"); c.style.setProperty("--s", "1"); c.style.setProperty("--o", "1");
      }, 120 + i * 85);
      setTimeout(function(){ c.classList.remove("dealt"); c.classList.add("live"); }, 1600 + i * 85);
    });
    hero.classList.add("go");
  }
  function moverH(){
    if(!repartido || quieto) return;
    var r = hero.getBoundingClientRect(), p = Math.max(0, Math.min(1, -r.top / (r.height * .8)));
    cartasH.forEach(function(c){
      if(!c.classList.contains("live")) return;
      var d = c._q[4];
      c.style.setProperty("--px", (mx * d * 22 - c._dx * p * .5) + "px");
      c.style.setProperty("--py", (my * d * 16 - c._dy * p * .35 - p * 60 * d) + "px");
      c.style.setProperty("--o", (1 - p * .7).toFixed(3));
    });
  }
  if(stage){
    colocar(); addEventListener("resize", colocar);
    if(quieto){ repartido = true; cartasH.forEach(function(c){ c.style.setProperty("--tx","0px"); c.style.setProperty("--ty","0px"); c.style.setProperty("--s","1"); c.style.setProperty("--o","1"); c.style.setProperty("--r", c._q[3] + "deg"); }); hero.classList.add("go"); }
    else setTimeout(repartir, 250);
    hero.addEventListener("pointermove", function(e){ if(e.pointerType !== "mouse") return; mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; moverH(); });
    addEventListener("scroll", function(){ requestAnimationFrame(moverH); }, { passive:true });
  }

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
