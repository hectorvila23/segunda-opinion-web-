(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Selector de letra para la prueba: ?letra=a|b|c */
  var letra = (new URLSearchParams(location.search).get("letra") || "a").toLowerCase();
  if (letra === "b" || letra === "c") document.body.classList.add("l" + letra);
  function ponerLetra(l) {
    document.body.classList.remove("lb", "lc");
    if (l === "b" || l === "c") document.body.classList.add("l" + l);
    document.querySelectorAll(".fx a").forEach(function (x) { x.classList.toggle("on", x.getAttribute("data-l") === (l === "b" || l === "c" ? l : "a")); });
  }
  ponerLetra(letra);
  document.querySelectorAll(".fx a").forEach(function (x) {
    x.addEventListener("click", function (e) { e.preventDefault(); ponerLetra(x.getAttribute("data-l")); });
  });

  /* Titulares que aparecen palabra a palabra */
  function partir(el) {
    var palabras = el.textContent.trim().split(/\s+/);
    el.setAttribute("aria-label", el.textContent.trim());
    el.textContent = "";
    palabras.forEach(function (p, i) {
      var w = document.createElement("span");
      w.className = "w";
      w.setAttribute("aria-hidden", "true");
      var s = document.createElement("span");
      s.textContent = p;
      s.style.transitionDelay = (i * 70) + "ms";
      w.appendChild(s);
      el.appendChild(w);
      if (i < palabras.length - 1) el.appendChild(document.createTextNode(" "));
    });
  }
  document.querySelectorAll(".split").forEach(partir);

  /* Frase que se colorea al bajar: cada palabra es un span */
  var frase = document.querySelector(".reveal");
  var palabrasFrase = [];
  if (frase) {
    Array.prototype.slice.call(frase.childNodes).forEach(function (n) {
      if (n.nodeType === 3) {
        var frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(function (t) {
          if (!t) return;
          if (/^\s+$/.test(t)) { frag.appendChild(document.createTextNode(t)); return; }
          var s = document.createElement("span");
          s.className = "w";
          s.setAttribute("aria-hidden", "true");
          s.textContent = t;
          frag.appendChild(s);
          palabrasFrase.push(s);
        });
        frase.replaceChild(frag, n);
      } else {
        n.setAttribute("aria-hidden", "true");
      }
    });
  }

  /* Entrada del héroe */
  var hero = document.querySelector(".hero");
  var h1 = hero.querySelector("h1");
  var t0 = null;
  function arrancar() {
    hero.classList.add("go");
    h1.classList.add("go");
    t0 = performance.now();
  }
  if (reduce) arrancar();
  else if (document.fonts && document.fonts.ready) {
    Promise.race([document.fonts.ready, new Promise(function (r) { setTimeout(r, 600); })]).then(function () { setTimeout(arrancar, 120); });
  } else setTimeout(arrancar, 200);

  /* Órbita: fichas que giran alrededor de la V */
  var orbit = hero.querySelector(".orbit");
  var fichas = Array.prototype.slice.call(orbit.querySelectorAll(".tile"));
  var n = fichas.length;
  var mx = 0, my = 0, tmx = 0, tmy = 0;
  window.addEventListener("pointermove", function (e) {
    tmx = (e.clientX / window.innerWidth - 0.5) * 2;
    tmy = (e.clientY / window.innerHeight - 0.5) * 2;
  }, { passive: true });

  function easeBack(x) { var c = 1.4; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); }

  function pintar(ahora) {
    var w = orbit.clientWidth, h = orbit.clientHeight;
    var rx = w < 600 ? w * 0.36 : Math.min(w * 0.42, 520), ry = Math.min(h * 0.36, 225);
    var r = hero.getBoundingClientRect();
    var sal = Math.min(1, Math.max(0, -r.top / (r.height * 0.8)));
    mx += (tmx - mx) * 0.06; my += (tmy - my) * 0.06;
    var giro = reduce ? 0 : (ahora / 1000) * 0.12;
    fichas.forEach(function (f, i) {
      var e = 1;
      if (!reduce) {
        var t = t0 === null ? 0 : (ahora - t0 - 250 - i * 90) / 1100;
        t = Math.max(0, Math.min(1, t));
        e = t === 0 ? 0 : easeBack(t);
      }
      var a = (i / n) * Math.PI * 2 + giro - Math.PI / 2;
      var prof = (Math.sin(a) + 1) / 2;
      var esc = 0.78 + prof * 0.32;
      var abre = 1 + sal * 0.7;
      var x = Math.cos(a) * rx * e * abre + mx * (10 + prof * 22);
      var y = Math.sin(a) * ry * e * abre + my * (8 + prof * 16) + (reduce ? 0 : Math.sin(ahora / 900 + i * 1.7) * 6);
      f.style.transform = "translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px) scale(" + (esc * (0.4 + 0.6 * Math.min(e, 1))).toFixed(3) + ") rotate(" + ((Math.cos(a) * -6) * (1 - prof * 0.5)).toFixed(1) + "deg)";
      f.style.opacity = (Math.min(1, e * 1.4) * (1 - sal * 0.8)).toFixed(3);
      f.style.zIndex = prof > 0.55 ? 6 : 4;
      f.style.filter = prof < 0.3 ? "saturate(.85) brightness(.96)" : "";
    });
  }

  /* Frase, cierre y apariciones */
  var endCard = document.querySelector(".end-card");
  var giant = document.querySelector(".end-photo");
  var endH = document.querySelector(".end h2");
  function alScroll() {
    var vh = window.innerHeight;
    if (frase && palabrasFrase.length) {
      var fr = frase.getBoundingClientRect();
      var p = (vh * 0.82 - fr.top) / (fr.height + vh * 0.35);
      p = Math.max(0, Math.min(1, p));
      var k = reduce ? palabrasFrase.length : Math.round(p * palabrasFrase.length);
      palabrasFrase.forEach(function (s, i) { s.classList.toggle("on", i < k); });
    }
    if (giant) {
      var er = endCard.getBoundingClientRect();
      var g = (vh - er.top) / er.height;
      g = Math.max(0, Math.min(1, (g - 0.35) / 0.6));
      giant.style.setProperty("--g", reduce ? 1 : g.toFixed(3));
    }
  }

  var vivos = [].slice.call(document.querySelectorAll(".head, .card, .step, .team figure, .rate, .faq details, .more"));
  vivos.forEach(function (el, i) {
    el.classList.add("rv");
    var hermanos = el.parentNode.children;
    var idx = Array.prototype.indexOf.call(hermanos, el);
    el.style.transitionDelay = ((idx % 4) * 80) + "ms";
  });
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.18, rootMargin: "0px 0px -5% 0px" });
    vivos.forEach(function (el) { io.observe(el); });
    var io2 = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("go"); io2.unobserve(e.target); } });
    }, { threshold: 0.4 });
    if (endH) io2.observe(endH);
  } else {
    vivos.forEach(function (el) { el.classList.add("in"); });
    if (endH) endH.classList.add("go");
  }

  window.addEventListener("scroll", alScroll, { passive: true });
  window.addEventListener("resize", alScroll);
  alScroll();

  function bucle(ahora) {
    pintar(ahora);
    if (!reduce) requestAnimationFrame(bucle);
  }
  requestAnimationFrame(bucle);
  if (reduce) window.addEventListener("resize", function () { pintar(0); });
})();
