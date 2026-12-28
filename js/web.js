/* Segunda Opinión Dental · L'Hospitalet
   1) Test «¿Te pasa alguna de estas cosas?»: lo que marca el paciente viaja en el mensaje de WhatsApp,
      junto con la página de origen, para que recepción sepa de dónde viene cada paciente.
   2) Medición sin cookies: cada clic en un enlace con data-evento (WhatsApp, llamar, cómo llegar…)
      se cuenta en GoatCounter si está activado (solo en el dominio real, no en vistas previas). */
/* Horario de la clínica (hora de Madrid). Días de fiesta: añadirlos en CERRADO como AAAA-MM-DD. */
window.horario = (function(){
  var CERRADO = ["2026-12-28","2026-12-29","2026-12-30","2026-12-31","2027-01-01","2027-01-04","2027-01-05","2027-01-06"];
  var L = [[540,780],[960,1200]], SEM = [[],L,L,L,L,[[540,900]],[]];
  var DIA = { es:["domingo","lunes","martes","miércoles","jueves","viernes","sábado"], ca:["diumenge","dilluns","dimarts","dimecres","dijous","divendres","dissabte"] };
  var MES = { es:["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"], ca:["de gener","de febrer","de març","d'abril","de maig","de juny","de juliol","d'agost","de setembre","d'octubre","de novembre","de desembre"] };
  function iso(d){ return d.toISOString().slice(0,10); }
  function turnos(d){ return CERRADO.indexOf(iso(d)) > -1 ? [] : SEM[d.getUTCDay()]; }
  return function(ca, ahora){
    var p = {}; new Intl.DateTimeFormat("en-GB", { timeZone:"Europe/Madrid", year:"numeric", month:"2-digit", day:"2-digit", hour:"2-digit", minute:"2-digit", hourCycle:"h23" }).formatToParts(ahora || new Date()).forEach(function(x){ p[x.type] = x.value; });
    var hoy = new Date(Date.UTC(+p.year, p.month - 1, +p.day)), m = p.hour * 60 + +p.minute, k = ca ? "ca" : "es";
    var r = { abierto:false, fiesta:CERRADO.indexOf(iso(hoy)) > -1, cuando:"" };
    for(var i = 0; i < 30; i++){
      var d = new Date(hoy.getTime() + i * 864e5), t = turnos(d);
      for(var j = 0; j < t.length; j++){
        if(i === 0 && m >= t[j][1]) continue;
        if(i === 0 && m >= t[j][0]){ r.abierto = true; return r; }
        var h = t[j][0] / 60 + ":00";
        var dia = i === 0 ? (j ? "" : (ca ? "avui " : "hoy ")) : i === 1 ? (ca ? "demà " : "mañana ") :
          (ca ? "" : "el ") + DIA[k][d.getUTCDay()] + (i > 6 ? " " + d.getUTCDate() + (ca ? " " : " de ") + MES[k][d.getUTCMonth()] : "") + " ";
        if(i > 3) r.fiesta = true; /* fin de semana dentro de unas fiestas */
        r.cuando = dia + (ca ? "a les " : "a las ") + h;
        return r;
      }
    }
    return r;
  };
})();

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
    var btn = f.querySelector(".wa"), cuenta = f.querySelector(".cuenta");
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
