(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hero = document.querySelector(".hero");

  setTimeout(function () { hero.classList.add("go"); }, reduce ? 0 : 150);

  /* Objetos 3D: flotan, siguen al ratón y se apartan al bajar */
  var objs = [].slice.call(document.querySelectorAll(".o")).map(function (el, i) {
    return { el: el, z: parseFloat(el.getAttribute("data-z")) || 1, side: el.getBoundingClientRect().left < window.innerWidth / 2 ? -1 : 1, ph: i * 1.3, rot: (i % 2 ? 1 : -1) * (8 + i * 3) };
  });
  var extra = [].slice.call(document.querySelectorAll(".fu, .nchip, .eo")).map(function (el, i) {
    return { el: el, k: (i % 2 ? 1 : -1) * (0.05 + (i % 3) * 0.03) };
  });
  var mx = 0, my = 0, tx = 0, ty = 0;
  window.addEventListener("pointermove", function (e) {
    tx = e.clientX / window.innerWidth - 0.5; ty = e.clientY / window.innerHeight - 0.5;
  }, { passive: true });

  /* Frase: cada palabra o pieza se oscurece al bajar */
  var frase = document.querySelector(".reveal");
  var piezas = [];
  if (frase) {
    frase.setAttribute("aria-label", frase.textContent.replace(/\s+/g, " ").trim());
    [].slice.call(frase.childNodes).forEach(function (n) {
      if (n.nodeType === 3) {
        var frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(function (t) {
          if (!t) return;
          if (/^\s+$/.test(t)) { frag.appendChild(document.createTextNode(t)); return; }
          var s = document.createElement("span"); s.className = "w"; s.setAttribute("aria-hidden", "true"); s.textContent = t;
          frag.appendChild(s); piezas.push(s);
        });
        frase.replaceChild(frag, n);
      } else { n.setAttribute("aria-hidden", "true"); }
    });
  }

  function pintar(t) {
    mx += (tx - mx) * 0.06; my += (ty - my) * 0.06;
    var sy = window.scrollY, vh = window.innerHeight;
    var sal = Math.min(1, sy / (hero.offsetHeight || 1));
    objs.forEach(function (o, i) {
      var f = reduce ? 0 : Math.sin(t / 1400 + o.ph) * 10 * o.z;
      var x = mx * 50 * o.z + o.side * sal * 160 * o.z;
      var y = my * 36 * o.z + f - sal * 120 * o.z;
      var r = o.rot * (reduce ? 0 : Math.sin(t / 2600 + o.ph)) * 0.4 + sal * o.side * 20;
      o.el.style.transform = "translate3d(" + x.toFixed(1) + "px," + y.toFixed(1) + "px,0) rotate(" + r.toFixed(1) + "deg)";
    });
    extra.forEach(function (e) {
      var r = e.el.parentNode.getBoundingClientRect();
      var c = (r.top + r.height / 2 - vh / 2);
      e.el.style.translate = "0 " + (reduce ? 0 : (c * e.k)).toFixed(1) + "px";
    });
    if (piezas.length) {
      var fr = frase.getBoundingClientRect();
      var p = Math.max(0, Math.min(1, (vh * 0.8 - fr.top) / (fr.height + vh * 0.3)));
      var k = reduce ? piezas.length : Math.round(p * piezas.length);
      piezas.forEach(function (s, i) { s.classList.toggle("on", i < k); });
    }
    if (!reduce) requestAnimationFrame(pintar);
  }
  requestAnimationFrame(pintar);
  if (reduce) window.addEventListener("scroll", function () { pintar(0); }, { passive: true });

  /* Apariciones y contadores */
  var vivos = [].slice.call(document.querySelectorAll(".head, .cell, .list li, .stats div, .nums h2, .team li, .faq details, .posts li"));
  vivos.forEach(function (el) {
    el.classList.add("rv");
    var idx = [].indexOf.call(el.parentNode.children, el);
    el.style.transitionDelay = ((idx % 3) * 90) + "ms";
  });
  function contar(el) {
    var fin = parseFloat(el.getAttribute("data-n")), dec = parseInt(el.getAttribute("data-d") || "0", 10), pre = el.getAttribute("data-p") || "";
    var desde = fin > 1000 ? fin - 40 : 0, t0 = performance.now();
    (function paso(t) {
      var q = Math.min(1, (t - t0) / 1400); q = 1 - Math.pow(1 - q, 3);
      el.textContent = pre + (desde + (fin - desde) * q).toFixed(dec).replace(".", ",");
      if (q < 1) requestAnimationFrame(paso);
    })(t0);
  }
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add("in"); io.unobserve(e.target);
        var n = e.target.querySelector("[data-n]"); if (n) contar(n);
      });
    }, { threshold: 0.2 });
    vivos.forEach(function (el) { io.observe(el); });
  } else vivos.forEach(function (el) { el.classList.add("in"); });
})();
