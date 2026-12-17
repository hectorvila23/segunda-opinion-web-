/* Segunda Opinión Dental · L'Hospitalet
   Asistente de preguntas frecuentes (prueba, diciembre 2026).
   - Sin inteligencia artificial y sin servicios externos: todas las respuestas están escritas aquí.
   - Nunca da precios ni consejo médico: explica cómo trabajamos y lleva a WhatsApp o al teléfono.
   - No guarda nada de lo que escribe el paciente ni lo envía a ningún sitio; solo se cuenta en
     GoatCounter qué tema se abre (sin texto), igual que los demás botones de la web.
   - Castellano en las páginas en castellano y catalán en las páginas /ca/. */
(function(){
  if(window.__asistente) return; window.__asistente = true;

  var CA = (document.documentElement.lang || "").slice(0,2) === "ca";
  var TEL = "650341849", TEL_TXT = "650 34 18 49", FIJO = "934482568", FIJO_TXT = "934 48 25 68";
  var MAPS = "https://maps.google.com/?cid=4819400554617083822";
  var CASOS = CA ? "/ca/segona-opinio/" : "/segunda-opinion/";
  var C = function(es, ca){ return CA ? ca : es; };
  var medir = function(n){ try{ window.medir && window.medir(n); }catch(e){} };
  var pagina = location.pathname.replace(/^\/|\.html$/g, "").replace(/\/$/, "") || "portada";

  function wa(tema){
    var t = C("Hola, os he encontrado en la web de segunda opinión (asistente", "Hola, us he trobat al web de segona opinió (assistent") +
            " · " + pagina + (tema ? ": " + tema : "") + "). " + C("Quiero pedir mi valoración.", "Vull demanar la meva valoració.");
    return "https://wa.me/34" + TEL + "?text=" + encodeURIComponent(t);
  }

  /* ---------- respuestas preparadas ---------- */
  var TEMAS = [
    { id:"como", q:C("¿Cómo funciona la segunda opinión?","Com funciona la segona opinió?"),
      k:["funciona","segunda opinion","segona opinio","como va","com va","que es","què és","pasos","passos","valoracion","valoracio"],
      a:C(
        "<p>Es muy sencillo:</p><ol><li><b>Nos escribes</b> por WhatsApp o nos llamas.</li><li><b>Vienes a la visita</b> con lo que tengas de tu clínica anterior (presupuesto, radiografías).</li><li><b>El doctor revisa tu caso</b> y te explica con calma qué ve y qué opciones tienes.</li></ol><p>Tú decides después, sin prisa ni compromiso.</p>",
        "<p>És molt senzill:</p><ol><li><b>Ens escrius</b> per WhatsApp o ens truques.</li><li><b>Véns a la visita</b> amb el que tinguis de la teva clínica anterior (pressupost, radiografies).</li><li><b>El doctor revisa el teu cas</b> i t'explica amb calma què veu i quines opcions tens.</li></ol><p>Tu decideixes després, sense pressa ni compromís.</p>"),
      tema:C("cómo funciona","com funciona") },

    { id:"coste", q:C("¿Cuánto cuesta la valoración?","Quant costa la valoració?"),
      k:["cuesta","cuanto","precio","precios","gratis","coste","cost","preu","quant","pagar","tarifa","barato"],
      a:C(
        "<p>La <b>primera visita de valoración no tiene coste</b> si, al pedir cita, nos dices que nos has encontrado en esta web.</p><p>Solo si el doctor necesita hacer radiografías para valorar tu caso, te lo explica y te dice su coste antes de hacerlas. Si después decides hacer algún tratamiento, te damos antes el presupuesto por escrito.</p><p class=\"as-nota\">No damos precios de tratamientos por aquí: cada boca es distinta y primero hay que verla.</p>",
        "<p>La <b>primera visita de valoració no té cost</b> si, en demanar cita, ens dius que ens has trobat en aquest web.</p><p>Només si el doctor necessita fer radiografies per valorar el teu cas, t'ho explica i et diu el cost abans de fer-les. Si després decideixes fer algun tractament, et donem abans el pressupost per escrit.</p><p class=\"as-nota\">No donem preus de tractaments per aquí: cada boca és diferent i primer cal veure-la.</p>"),
      tema:C("primera visita","primera visita") },

    { id:"medias", q:C("Tengo un tratamiento a medias","Tinc un tractament a mitges"),
      k:["medias","mitges","empezado","començat","cerrado","tancat","cambiar","canviar","otra clinica","altra clinica","abandon","continuar","seguir"],
      a:C(
        "<p>Es justo lo que más vemos. Puedes cambiar de clínica cuando quieras.</p><p>Para valorar bien tu caso te ayuda pedir a tu clínica una <b>copia de tu historia clínica y tus radiografías</b>: tienes derecho a ella, la primera copia es gratuita y deben dártela en un mes como máximo.</p><p>En la visita te explicamos qué falta por hacer y cómo continuarlo.</p><p><a href=\"" + CASOS + "tratamiento-a-medias.html\">Leer más sobre tratamientos a medias</a></p>",
        "<p>És just el que més veiem. Pots canviar de clínica quan vulguis.</p><p>Per valorar bé el teu cas t'ajuda demanar a la teva clínica una <b>còpia de la teva història clínica i les radiografies</b>: hi tens dret, la primera còpia és gratuïta i te l'han de donar en un mes com a màxim.</p><p>A la visita t'expliquem què falta per fer i com continuar-ho.</p><p><a href=\"" + CASOS + "tractament-a-mitges.html\">Llegir més sobre tractaments a mitges</a></p>"),
      tema:C("tratamiento a medias","tractament a mitges") },

    { id:"dolor", q:C("Tengo dolor o es urgente","Tinc dolor o és urgent"),
      k:["dolor","duele","urgen","urgèn","fiebre","febre","hinchad","inflad","sangr","roto","trencat","caido","caigut","fa mal","mal de"],
      a:C(
        "<p><b>Escríbenos o llámanos</b>: intentamos darte cita el mismo día o el siguiente para quitarte el dolor.</p><p>Nuestro horario es de lunes a viernes, de 9:00 a 13:00 y de 16:00 a 20:00.</p><p class=\"as-aviso\">Si tienes fiebre alta, la cara muy hinchada o te cuesta tragar o respirar, no esperes: ve a urgencias o llama al 112.</p>",
        "<p><b>Escriu-nos o truca'ns</b>: intentem donar-te cita el mateix dia o l'endemà per treure't el dolor.</p><p>El nostre horari és de dilluns a divendres, de 9:00 a 13:00 i de 16:00 a 20:00.</p><p class=\"as-aviso\">Si tens febre alta, la cara molt inflada o et costa empassar o respirar, no esperis: ves a urgències o truca al 112.</p>"),
      tema:C("urgencia","urgència"), llamar:true },

    { id:"donde", q:C("¿Dónde estáis y qué horario tenéis?","On sou i quin horari teniu?"),
      k:["donde","dónde","on sou","direccion","adreça","adreca","horario","horari","horas","hores","abierto","obert","metro","llegar","arribar","calle","carrer","sabado","dissabte"],
      a:C(
        "<p><b>C/ Castellvell, 2</b><br>08905 L'Hospitalet de Llobregat (La Florida)</p><p>Metro: <b>Florida (L1)</b> y <b>Pubilla Cases (L5)</b>, a pocos minutos.</p><p>Horario: de lunes a viernes, de 9:00 a 13:00 y de 16:00 a 20:00.</p><p><a href=\"" + MAPS + "\" target=\"_blank\" rel=\"noopener\" data-evento=\"asistente-como-llegar\">Cómo llegar en Google Maps</a></p>",
        "<p><b>C/ Castellvell, 2</b><br>08905 L'Hospitalet de Llobregat (La Florida)</p><p>Metro: <b>Florida (L1)</b> i <b>Pubilla Cases (L5)</b>, a pocs minuts.</p><p>Horari: de dilluns a divendres, de 9:00 a 13:00 i de 16:00 a 20:00.</p><p><a href=\"" + MAPS + "\" target=\"_blank\" rel=\"noopener\" data-evento=\"asistente-como-llegar\">Com arribar-hi a Google Maps</a></p>"),
      tema:C("dirección y horario","adreça i horari") },

    { id:"traer", q:C("¿Qué tengo que traer?","Què he de portar?"),
      k:["traer","portar","llevar","documentos","documents","dni","mutua","radiograf","papeles","papers"],
      a:C(
        "<p>Trae tu <b>DNI</b>, la tarjeta de tu <b>mutua</b> si tienes y la <b>lista de medicamentos</b> que tomas.</p><p>Si los tienes, también el <b>presupuesto y las radiografías</b> de tu clínica anterior: nos ayudan mucho a valorar tu caso.</p>",
        "<p>Porta el teu <b>DNI</b>, la targeta de la teva <b>mútua</b> si en tens i la <b>llista de medicaments</b> que prens.</p><p>Si els tens, també el <b>pressupost i les radiografies</b> de la teva clínica anterior: ens ajuden molt a valorar el teu cas.</p>"),
      tema:C("qué traer","què portar") },

    { id:"trat", q:C("Implantes, ortodoncia, presupuestos…","Implants, ortodòncia, pressupostos…"),
      k:["implant","ortodon","bracket","invisible","alineador","presupuesto","pressupost","sacar","treure","extraer","muela","queixal","corona","empaste","endodoncia","nervio","niño","infantil","nens","limpieza","neteja","dientes fijos","dents fixes"],
      a:C(
        "<p>Revisamos casos de todo tipo. Estos son los más habituales:</p><ul class=\"as-links\"><li><a href=\"" + CASOS + "implantes.html\">Implantes</a></li><li><a href=\"" + CASOS + "ortodoncia.html\">Ortodoncia (brackets o invisible)</a></li><li><a href=\"" + CASOS + "presupuesto-dental.html\">Revisar un presupuesto</a></li><li><a href=\"" + CASOS + "sacar-un-diente.html\">Me quieren sacar un diente</a></li></ul><p>Cada caso es distinto: el doctor te dirá qué ve en tu boca en la visita.</p>",
        "<p>Revisem casos de tota mena. Aquests són els més habituals:</p><ul class=\"as-links\"><li><a href=\"" + CASOS + "implants.html\">Implants</a></li><li><a href=\"" + CASOS + "ortodoncia.html\">Ortodòncia (brackets o invisible)</a></li><li><a href=\"" + CASOS + "pressupost-dental.html\">Revisar un pressupost</a></li><li><a href=\"" + CASOS + "treure-una-dent.html\">Em volen treure una dent</a></li></ul><p>Cada cas és diferent: el doctor et dirà què veu a la teva boca a la visita.</p>"),
      tema:C("tratamientos","tractaments") },

    { id:"financ", q:C("Tengo una financiación firmada","Tinc un finançament signat"),
      k:["financ","finanç","prestamo","préstec","credito","crèdit","cuotas","quotes","contrato","contracte","banco","banc"],
      a:C(
        "<p>En la visita revisamos tu caso y te explicamos qué falta por hacer y cuánto costaría continuarlo.</p><p>Sobre el contrato de financiación, consulta las condiciones con tu entidad financiera o con una asociación de consumidores.</p>",
        "<p>A la visita revisem el teu cas i t'expliquem què falta per fer i quant costaria continuar-lo.</p><p>Sobre el contracte de finançament, consulta les condicions amb la teva entitat financera o amb una associació de consumidors.</p>"),
      tema:C("financiación","finançament") },

    { id:"quien", q:C("¿Quién me va a atender?","Qui m'atendrà?"),
      k:["quien","qui ","doctor","dentista","equipo","equip","vila","vilà","ramon","ramón","hector","héctor","eduard","idioma","catalan","català","english","français"],
      a:C(
        "<p>Te atienden los <b>doctores Ramón, Héctor y Eduard Vilà</b> y su equipo. La clínica está abierta en La Florida desde 1985.</p><p>Hablamos castellano y catalán (y también inglés y francés).</p><p><a href=\"/equipo.html\">Conoce al equipo</a></p>",
        "<p>T'atenen els <b>doctors Ramón, Héctor i Eduard Vilà</b> i el seu equip. La clínica és oberta a La Florida des del 1985.</p><p>Parlem català i castellà (i també anglès i francès).</p><p><a href=\"/equipo.html\">Coneix l'equip</a></p>"),
      tema:C("equipo","equip") }
  ];

  var T = {
    abrir: C("¿Dudas? Pregúntanos","Dubtes? Pregunta'ns"),
    titulo: C("Asistente de la clínica","Assistent de la clínica"),
    sub: C("Respuestas rápidas. Para tu caso, te atiende una persona por WhatsApp.","Respostes ràpides. Per al teu cas, t'atén una persona per WhatsApp."),
    hola: C("Hola 👋 Soy el asistente de la Clínica Dental Florida. ¿En qué te puedo ayudar?","Hola 👋 Sóc l'assistent de la Clínica Dental Florida. En què et puc ajudar?"),
    otra: C("Otra pregunta","Una altra pregunta"),
    cita: C("Pedir cita por WhatsApp","Demanar cita per WhatsApp"),
    llamar: C("Llamar al " + TEL_TXT,"Trucar al " + TEL_TXT),
    escribe: C("Escribe tu pregunta…","Escriu la teva pregunta…"),
    enviar: C("Enviar","Enviar"),
    nolose: C("Esa pregunta mejor te la contesta una persona del equipo. Pulsa el botón y te llega a nuestro WhatsApp con tu mensaje ya escrito:","Aquesta pregunta millor te la respon una persona de l'equip. Prem el botó i et arriba al nostre WhatsApp amb el teu missatge ja escrit:"),
    enviarWa: C("Enviar mi pregunta por WhatsApp","Enviar la meva pregunta per WhatsApp"),
    tambien: C("Quizá te sirve esto:","Potser et serveix això:"),
    aviso: C("Información general: no sustituye la valoración del doctor.","Informació general: no substitueix la valoració del doctor."),
    cerrar: C("Cerrar el asistente","Tancar l'assistent")
  };

  /* ---------- estilos (grafito y lavanda, como la web) ---------- */
  var css = "" +
  ".as-btn{position:fixed;right:max(18px,env(safe-area-inset-right,0px));bottom:calc(18px + var(--as-bajo,0px));z-index:60;display:flex;align-items:center;gap:10px;border:0;border-radius:999px;padding:12px 20px 12px 14px;background:#2B2D35;color:#fff;font:600 .98rem/1.1 'Archivo',system-ui,sans-serif;cursor:pointer;box-shadow:0 12px 30px -10px rgba(35,36,43,.55);transition:transform .2s ease,opacity .2s ease}" +
  ".as-btn:hover{transform:translateY(-2px)}" +
  ".as-btn .as-ico{width:34px;height:34px;border-radius:50%;background:#DCD3FF;color:#2B2D35;display:grid;place-items:center;flex:none}" +
  ".as-btn .as-ico svg{width:19px;height:19px}" +
  ".as-btn .as-dot{position:absolute;top:6px;left:38px;width:10px;height:10px;border-radius:50%;background:#11704F;border:2px solid #2B2D35}" +
  ".as-abierto .as-btn{opacity:0;pointer-events:none;transform:scale(.9)}" +
  ".as-panel{position:fixed;right:max(18px,env(safe-area-inset-right,0px));bottom:calc(18px + var(--as-bajo,0px));z-index:61;width:min(390px,calc(100vw - 24px));height:min(600px,calc(100vh - 110px - var(--as-bajo,0px)));height:min(600px,calc(100dvh - 110px - var(--as-bajo,0px)));display:flex;flex-direction:column;background:#fff;border-radius:22px;box-shadow:0 24px 60px -18px rgba(35,36,43,.45),0 0 0 1px rgba(43,45,53,.06);overflow:hidden;font:400 .97rem/1.5 'Archivo',system-ui,sans-serif;color:#2B2D35;opacity:0;transform:translateY(16px) scale(.98);transform-origin:bottom right;pointer-events:none;transition:opacity .22s ease,transform .22s ease}" +
  ".as-abierto .as-panel{opacity:1;transform:none;pointer-events:auto}" +
  ".as-head{display:flex;align-items:center;gap:12px;padding:16px 16px 14px 18px;background:#2B2D35;color:#fff}" +
  ".as-head .as-av{width:40px;height:40px;border-radius:50%;background:#DCD3FF;color:#2B2D35;display:grid;place-items:center;flex:none;font:500 1.15rem/1 'Bodoni Moda',Didot,Georgia,serif}" +
  ".as-head b{display:block;font:500 1.12rem/1.15 'Bodoni Moda',Didot,Georgia,serif}" +
  ".as-head small{display:block;color:#C9C6D6;font-size:.8rem;line-height:1.3;margin-top:3px}" +
  ".as-x{margin-left:auto;align-self:flex-start;border:0;background:rgba(255,255,255,.1);color:#fff;width:34px;height:34px;border-radius:50%;cursor:pointer;display:grid;place-items:center;flex:none}" +
  ".as-x:hover{background:rgba(255,255,255,.2)}.as-x svg{width:16px;height:16px}" +
  ".as-log{flex:1;overflow-y:auto;padding:18px 16px 8px;background:#F5F5F7;overscroll-behavior:contain;scroll-behavior:smooth}" +
  ".as-m{max-width:88%;margin:0 0 10px;padding:11px 14px;border-radius:18px;animation:as-in .25s ease both}" +
  ".as-m p{margin:0 0 .55em}.as-m p:last-child{margin-bottom:0}.as-m ol,.as-m ul{margin:.2em 0 .55em;padding-left:1.2em}.as-m li{margin:.15em 0}" +
  ".as-m a{color:#4B3FC4;text-decoration-thickness:1.5px;text-underline-offset:3px;font-weight:600}" +
  ".as-bot{background:#fff;border-bottom-left-radius:6px;box-shadow:0 1px 0 rgba(43,45,53,.05)}" +
  ".as-yo{margin-left:auto;background:#DCD3FF;border-bottom-right-radius:6px;font-weight:500}" +
  ".as-nota{color:#5D5F6B;font-size:.88rem}" +
  ".as-aviso{background:#FFF4E5;border-radius:10px;padding:8px 10px;font-size:.88rem}" +
  ".as-links{list-style:none;padding:0!important}.as-links li{margin:.3em 0}.as-links a::before{content:'→ ';color:#5D5F6B}" +
  ".as-opts{display:flex;flex-wrap:wrap;gap:8px;margin:4px 0 14px;animation:as-in .25s ease both}" +
  ".as-opts button,.as-opts a{font:500 .9rem/1.2 'Archivo',system-ui,sans-serif;border:1.5px solid #CFC8F0;background:#fff;color:#2B2D35;border-radius:999px;padding:8px 13px;cursor:pointer;text-decoration:none;text-align:left}" +
  ".as-opts button:hover{background:#ECEAF4;border-color:#4B3FC4}" +
  ".as-opts .as-wa{background:#11704F;border-color:#11704F;color:#fff;font-weight:600;display:inline-flex;align-items:center;gap:7px}" +
  ".as-opts .as-wa:hover{background:#0C5A3F}.as-opts .as-wa svg{width:17px;height:17px}" +
  ".as-opts .as-tel{border-color:#2B2D35;font-weight:600}" +
  ".as-form{display:flex;gap:8px;padding:10px 12px 6px;border-top:1px solid #DFDEE6;background:#fff}" +
  ".as-form input{flex:1;min-width:0;border:1.5px solid #DFDEE6;border-radius:999px;padding:10px 14px;font:400 16px/1.2 'Archivo',system-ui,sans-serif;color:#2B2D35;background:#F5F5F7}" +
  ".as-form input:focus{outline:none;border-color:#4B3FC4;background:#fff}" +
  ".as-form button{border:0;border-radius:50%;width:42px;height:42px;background:#4B3FC4;color:#fff;cursor:pointer;display:grid;place-items:center;flex:none}" +
  ".as-form button svg{width:18px;height:18px}" +
  ".as-pie{margin:0;padding:2px 16px 10px;background:#fff;color:#5D5F6B;font-size:.74rem;text-align:center}" +
  "@keyframes as-in{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}" +
  "@media (max-width:620px){.as-btn{padding:0;width:58px;height:58px;justify-content:center}.as-btn .as-txt{display:none}.as-btn .as-ico{width:58px;height:58px;background:#2B2D35;color:#DCD3FF}.as-btn .as-ico svg{width:26px;height:26px}.as-btn .as-dot{top:4px;left:auto;right:4px}" +
  ".as-panel{right:0;left:0;bottom:0;width:100%;height:min(88vh,640px);height:min(88dvh,640px);border-radius:22px 22px 0 0;padding-bottom:env(safe-area-inset-bottom,0px)}}" +
  "@media (prefers-reduced-motion:reduce){.as-btn,.as-panel,.as-m,.as-opts{transition:none!important;animation:none!important}}";

  var ICO_CHAT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.9A8 8 0 1 1 21 12z"/><path d="M8.5 10.5h7M8.5 13.8h4.5"/></svg>';
  var ICO_X = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  var ICO_SEND = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"/></svg>';
  var ICO_WA = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z"/></svg>';

  /* ---------- montaje ---------- */
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  var raiz = document.createElement("div"); raiz.className = "as-raiz";
  raiz.innerHTML =
    '<button class="as-btn" type="button" aria-haspopup="dialog" aria-expanded="false"><span class="as-ico">' + ICO_CHAT + '</span><span class="as-dot" aria-hidden="true"></span><span class="as-txt">' + T.abrir + '</span></button>' +
    '<section class="as-panel" role="dialog" aria-modal="false" aria-label="' + T.titulo + '" hidden>' +
      '<header class="as-head"><span class="as-av" aria-hidden="true">V</span><div><b>' + T.titulo + '</b><small>' + T.sub + '</small></div><button class="as-x" type="button" aria-label="' + T.cerrar + '">' + ICO_X + '</button></header>' +
      '<div class="as-log" aria-live="polite"></div>' +
      '<form class="as-form" autocomplete="off"><input type="text" name="q" maxlength="300" aria-label="' + T.escribe + '" placeholder="' + T.escribe + '"><button type="submit" aria-label="' + T.enviar + '">' + ICO_SEND + '</button></form>' +
      '<p class="as-pie">' + T.aviso + '</p>' +
    '</section>';
  document.body.appendChild(raiz);

  var btn = raiz.querySelector(".as-btn"), panel = raiz.querySelector(".as-panel"),
      log = raiz.querySelector(".as-log"), form = raiz.querySelector(".as-form"), input = form.querySelector("input");

  /* en móvil, por encima de la barra fija de WhatsApp/Llamar si la página la tiene */
  var mbar = document.querySelector(".mbar");
  function ajustar(){
    var h = (mbar && getComputedStyle(mbar).display !== "none") ? mbar.offsetHeight : 0;
    raiz.style.setProperty("--as-bajo", h + "px");
  }
  ajustar(); addEventListener("resize", ajustar);

  function burbuja(html, quien){
    var d = document.createElement("div"); d.className = "as-m " + (quien === "yo" ? "as-yo" : "as-bot");
    if(quien === "yo") d.textContent = html; else d.innerHTML = html;
    log.appendChild(d); return d;
  }
  function bajar(){ log.scrollTop = log.scrollHeight; }
  function opciones(lista){
    var o = document.createElement("div"); o.className = "as-opts";
    lista.forEach(function(x){ o.appendChild(x); });
    log.appendChild(o); bajar(); return o;
  }
  function boton(txt, fn){ var b = document.createElement("button"); b.type = "button"; b.textContent = txt; b.addEventListener("click", fn); return b; }
  function enlaceWa(tema, txt, evento, href){
    var a = document.createElement("a"); a.className = "as-wa"; a.target = "_blank"; a.rel = "noopener";
    a.href = href || wa(tema); a.setAttribute("data-evento", evento || "whatsapp-asistente");
    a.innerHTML = ICO_WA + " "; a.appendChild(document.createTextNode(txt || T.cita)); return a;
  }
  function enlaceTel(){
    var a = document.createElement("a"); a.className = "as-tel"; a.href = "tel:+34" + TEL;
    a.setAttribute("data-evento", "llamada-asistente"); a.textContent = T.llamar; return a;
  }
  function quitarOpciones(){ [].slice.call(log.querySelectorAll(".as-opts")).forEach(function(o){ o.remove(); }); }

  function menu(){
    opciones(TEMAS.map(function(t){ return boton(t.q, function(){ elegir(t, true); }); }));
  }
  function responder(t){
    burbuja(t.a, "bot");
    var lista = [enlaceWa(t.tema)];
    if(t.llamar) lista.push(enlaceTel());
    lista.push(boton(T.otra, function(){ quitarOpciones(); menu(); }));
    opciones(lista);
    medir("asistente-" + t.id);
  }
  function elegir(t, escribirPregunta){
    quitarOpciones();
    if(escribirPregunta) burbuja(t.q, "yo");
    setTimeout(function(){ responder(t); bajar(); }, 260);
    bajar();
  }

  function normal(s){ return (" " + s + " ").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }
  function buscar(texto){
    var n = normal(texto), mejor = null, puntos = 0;
    TEMAS.forEach(function(t){
      var p = 0; t.k.forEach(function(k){ if(n.indexOf(normal(k).trim()) !== -1) p++; });
      if(p > puntos){ puntos = p; mejor = t; }
    });
    return mejor;
  }

  form.addEventListener("submit", function(ev){
    ev.preventDefault();
    var q = input.value.trim(); if(!q) return;
    input.value = ""; quitarOpciones(); burbuja(q, "yo"); bajar();
    var t = buscar(q);
    setTimeout(function(){
      if(t){ responder(t); }
      else{
        burbuja("<p>" + T.nolose + "</p>", "bot");
        var msg = C("Hola, os he encontrado en la web de segunda opinión (asistente · " + pagina + "). Mi pregunta: ", "Hola, us he trobat al web de segona opinió (assistent · " + pagina + "). La meva pregunta: ") + q;
        opciones([enlaceWa(null, T.enviarWa, "whatsapp-asistente-pregunta", "https://wa.me/34" + TEL + "?text=" + encodeURIComponent(msg)), boton(T.otra, function(){ quitarOpciones(); menu(); })]);
        medir("asistente-sin-respuesta");
      }
      bajar();
    }, 260);
  });

  var empezado = false;
  function abrir(){
    panel.hidden = false;
    requestAnimationFrame(function(){ raiz.classList.add("as-abierto"); });
    btn.setAttribute("aria-expanded", "true");
    if(!empezado){ empezado = true; burbuja("<p>" + T.hola + "</p>", "bot"); menu(); log.scrollTop = 0; medir("asistente-abrir"); }
    setTimeout(function(){ if(matchMedia("(min-width:621px)").matches) input.focus(); }, 250);
  }
  function cerrar(){
    raiz.classList.remove("as-abierto"); btn.setAttribute("aria-expanded", "false");
    setTimeout(function(){ if(!raiz.classList.contains("as-abierto")) panel.hidden = true; }, 240);
    btn.focus();
  }
  btn.addEventListener("click", abrir);
  raiz.querySelector(".as-x").addEventListener("click", cerrar);
  document.addEventListener("keydown", function(ev){ if(ev.key === "Escape" && raiz.classList.contains("as-abierto")) cerrar(); });

  /* el asistente está escrito para la prueba; se puede abrir directo con #asistente */
  if(location.hash === "#asistente") abrir();
})();
