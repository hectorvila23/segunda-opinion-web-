(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hero = document.querySelector(".hero");
  setTimeout(function () { hero.classList.add("go"); }, reduce ? 0 : 120);

  /* Pasos en pestañas, que avanzan solos */
  var pasos = [
    { h: 'Nos escribes <em>por WhatsApp</em>', img: "/img/box-planta-800.webp", tag: "Paso 1",
      msgs: [["in", "Rocío · Recepción", "Hola, cuéntanos qué te pasa y te damos cita."], ["out", "", "Tengo un presupuesto de otra clínica y quiero una segunda opinión."]],
      d: "Por WhatsApp o por teléfono. Si tienes presupuesto o radiografías de tu clínica, tráelos.", l: ["/segunda-opinion/", "Ver los casos"] },
    { h: 'Te vemos <em>con calma</em>', img: "/img/valoracion-800.webp", tag: "Paso 2",
      msgs: [["in", "Dr. Héctor Vilà", "Te enseño en la pantalla lo que vemos en tu radiografía."]],
      d: "Un dentista te explora y te enseña en pantalla lo que ve. Unos 30 minutos.", l: ["/equipo.html", "Conoce al equipo"] },
    { h: 'Te lo damos <em>por escrito</em>', img: "/img/box-radiografia-800.webp", tag: "Paso 3",
      msgs: [["in", "Tu informe", "Qué tienes, tus opciones y el presupuesto, para leerlo en casa."]],
      d: "Te llevas tu caso explicado, tus opciones y el presupuesto, para leerlo con calma.", l: ["/segunda-opinion/presupuesto-dental.html", "Revisar mi presupuesto"] },
    { h: 'Decides <em>tú</em>', img: "/img/doctores-vila-logo-800.webp", tag: "Paso 4",
      msgs: [["out", "", "Me lo pienso y os digo algo."], ["in", "Rocío · Recepción", "Claro, sin prisa. Aquí estamos."]],
      d: "Cuando quieras y sin compromiso. Nadie te mete prisa ni te llama para insistir.", l: ["https://wa.me/34650341849?text=Hola%2C%20os%20he%20encontrado%20en%20la%20web%20de%20segunda%20opini%C3%B3n.%20Quiero%20pedir%20mi%20valoraci%C3%B3n.", "Escríbenos"] }
  ];
  var caras = { "Rocío · Recepción": "/img/retrato-rocio-400.webp", "Dr. Héctor Vilà": "/img/retrato-hector-400.webp", "Tu informe": "/img/logo-vila-v.svg" };
  var botones = [].slice.call(document.querySelectorAll(".words button"));
  var $ = function (id) { return document.getElementById(id); };
  var actual = 0, temp = null;
  function texto(el, t) { el.textContent = t; return el; }
  function poner(i) {
    actual = i; var p = pasos[i];
    botones.forEach(function (b, k) { b.setAttribute("aria-selected", k === i ? "true" : "false"); });
    $("tc-h").innerHTML = p.h;
    $("tc-img").src = p.img; $("tc-tag").textContent = p.tag;
    $("tc-desc").textContent = p.d;
    var l = $("tc-link"); l.href = p.l[0]; l.textContent = p.l[1];
    if (/^https:\/\/wa\.me/.test(p.l[0])) { l.target = "_blank"; l.rel = "noopener"; } else { l.removeAttribute("target"); }
    var box = $("tc-msgs"); box.textContent = "";
    p.msgs.forEach(function (m) {
      var q = document.createElement("p"); q.className = "m " + m[0];
      if (m[0] === "in") { var im = document.createElement("img"); im.src = caras[m[1]] || ""; im.alt = ""; q.appendChild(im); }
      var s = document.createElement("span");
      if (m[1]) s.appendChild(texto(document.createElement("b"), m[1]));
      s.appendChild(document.createTextNode(m[2]));
      q.appendChild(s); box.appendChild(q);
    });
  }
  function auto() { clearInterval(temp); if (!reduce) temp = setInterval(function () { poner((actual + 1) % pasos.length); }, 5000); }
  botones.forEach(function (b, k) { b.addEventListener("click", function () { poner(k); auto(); }); });
  var tabsEl = document.querySelector(".tabs");
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) auto(); else clearInterval(temp); }); }, { threshold: 0.3 }).observe(tabsEl);
  }

  /* Carruseles con flechas */
  document.querySelectorAll(".arr").forEach(function (b) {
    b.addEventListener("click", function () {
      var reel = document.getElementById(b.getAttribute("data-for") || "reel");
      reel.scrollBy({ left: parseInt(b.getAttribute("data-dir"), 10) * 320, behavior: reduce ? "auto" : "smooth" });
    });
  });

  /* Desplazamiento: fondo del héroe, fichas sueltas, franja y desenfoque final */
  var heroBg = document.querySelector(".hero-bg");
  var scatter = document.querySelector(".scatter");
  var band = document.querySelector(".band"), bandBg = document.querySelector(".band-bg");
  var last = document.querySelector(".last"), lastImg = document.querySelector(".last-bg img");
  function prog(el) { var r = el.getBoundingClientRect(), vh = window.innerHeight; return Math.max(-1, Math.min(1, (vh / 2 - (r.top + r.height / 2)) / (vh / 2 + r.height / 2))); }
  var pend = false;
  function alScroll() {
    pend = false;
    if (reduce) return;
    var y = window.scrollY;
    heroBg.style.transform = "translate3d(0," + (y * 0.25).toFixed(1) + "px,0)";
    scatter.style.setProperty("--p", prog(scatter).toFixed(3));
    bandBg.style.transform = "translate3d(0," + (prog(band) * 60).toFixed(1) + "px,0)";
    var pl = prog(last); lastImg.style.setProperty("--bl", Math.max(0, 18 - (pl + 0.6) * 22).toFixed(1) + "px");
  }
  window.addEventListener("scroll", function () { if (!pend) { pend = true; requestAnimationFrame(alScroll); } }, { passive: true });
  alScroll();

  /* Apariciones */
  var vivos = [].slice.call(document.querySelectorAll(".title, .chips, .tab-card, .tab-txt, .pc, .tc, .band-card, .faq details, .post, .last-t, .f-top"));
  vivos.forEach(function (el) {
    el.classList.add("rv");
    var idx = [].indexOf.call(el.parentNode.children, el);
    el.style.transitionDelay = ((idx % 4) * 80) + "ms";
  });
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.15 });
    vivos.forEach(function (el) { io.observe(el); });
  } else vivos.forEach(function (el) { el.classList.add("in"); });
})();
