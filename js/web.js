/* Segunda Opinión Dental · L'Hospitalet
   1) Test «¿Te pasa alguna de estas cosas?»: lo que marca el paciente viaja en el mensaje de WhatsApp,
      junto con la página de origen, para que recepción sepa de dónde viene cada paciente.
   2) Medición sin cookies: cada clic en un enlace con data-evento (WhatsApp, llamar, cómo llegar…)
      se cuenta en GoatCounter si está activado (solo en el dominio real, no en vistas previas). */
(function(){
  var GC = location.hostname === "segundaopiniondentalhospitalet.es" ? "segundaopinionflorida" : "";
  function contar(nombre){
    if(!GC) return;
    var path = location.pathname.replace(/\/$/, "/index") + "#" + nombre;
    var url = "https://" + GC + ".goatcounter.com/count?e=true&p=" + encodeURIComponent(path) +
              "&t=" + encodeURIComponent(nombre) + "&r=" + encodeURIComponent(document.referrer) + "&rnd=" + Math.random().toString(36).slice(2);
    try{ if(navigator.sendBeacon && navigator.sendBeacon(url)) return; }catch(e){}
    var img = new Image(); img.src = url;
  }
  function visita(){
    if(!GC) return;
    var url = "https://" + GC + ".goatcounter.com/count?p=" + encodeURIComponent(location.pathname) +
              "&t=" + encodeURIComponent(document.title) + "&r=" + encodeURIComponent(document.referrer) + "&rnd=" + Math.random().toString(36).slice(2);
    var img = new Image(); img.src = url;
  }
  window.medir = contar;
  document.addEventListener("click", function(ev){
    var a = ev.target.closest && ev.target.closest("[data-evento]");
    if(a) contar(a.getAttribute("data-evento"));
  });
  visita();

  document.querySelectorAll("form.test").forEach(function(f){
    var ref = f.getAttribute("data-ref") || "web";
    var btn = f.querySelector(".btn-wa"), cuenta = f.querySelector(".cuenta");
    function update(){
      var marcadas = [].slice.call(f.querySelectorAll("input:checked")).map(function(i){ return i.value; });
      var txt = "Hola, os he encontrado en la web de segunda opinión (" + ref + ").";
      if(marcadas.length){ txt += " Me pasa esto:\n- " + marcadas.join("\n- ") + "\n"; }
      txt += " Quiero pedir mi valoración.";
      btn.href = "https://wa.me/34650341849?text=" + encodeURIComponent(txt);
      cuenta.textContent = marcadas.length
        ? (marcadas.length === 1 ? "Has marcado 1 cosa." : "Has marcado " + marcadas.length + " cosas.") + " Te respondemos en horario de clínica."
        : "Marca una o varias opciones.";
      f.classList.toggle("listo", marcadas.length > 0);
    }
    f.addEventListener("change", update);
  });

  /* 3) Asistente de preguntas frecuentes (respuestas preparadas, sin IA): js/asistente.js */
  var as = document.createElement("script"); as.src = "/js/asistente.js"; as.defer = true; document.head.appendChild(as);

  // «Dudas» (barra del móvil) abre el asistente; si aún no ha cargado, baja a las preguntas
  var dudas = document.getElementById("dudas");
  if(dudas) dudas.addEventListener("click", function(){
    var b = document.querySelector(".as-btn"), p = document.querySelector(".faq");
    if(b) b.click(); else if(p) p.scrollIntoView();
  });

  document.querySelectorAll("video.portrait").forEach(function(v){
    if(matchMedia("(prefers-reduced-motion: reduce)").matches){ v.removeAttribute("autoplay"); v.pause(); }
  });
})();
