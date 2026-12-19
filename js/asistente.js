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
  /* ---------- trato cercano: saludo según la hora, devolver el saludo, empatía ---------- */
  function franja(){ var h = new Date().getHours(); return h >= 6 && h < 13 ? "dia" : (h >= 13 && h < 21 ? "tarde" : "noche"); }
  var SALUDO_HORA = { dia:C("¡Buenos días!","Bon dia!"), tarde:C("¡Buenas tardes!","Bona tarda!"), noche:C("¡Buenas noches!","Bona nit!") };
  var DESPEDIDA_HORA = { dia:C("Que tengas un buen día.","Que tinguis un bon dia."), tarde:C("Que tengas una buena tarde.","Que tinguis una bona tarda."), noche:C("Que descanses.","Que descansis.") };
  var EMPATIA = {
    dolor:C("Vaya, siento mucho que tengas dolor. Te ayudo.","Vaja, sento molt que tinguis dolor. T'ajudo."),
    medicacion:C("Vaya, siento mucho que tengas dolor. Te cuento.","Vaja, sento molt que tinguis dolor. T'explico."),
    grave:C("Lo siento mucho. Esto conviene mirarlo pronto.","Ho sento molt. Això convé mirar-ho aviat."),
    roto:C("¡Vaya faena! No te preocupes, te ayudamos.","Quina mala sort! No pateixis, t'ajudem."),
    "implante-mal":C("Entiendo que te preocupe. Te ayudamos.","Entenc que et preocupi. T'ajudem."),
    medias:C("Entiendo lo incómodo que es quedarse a medias. Te explico.","Entenc que és molt incòmode quedar-se a mitges. T'explico."),
    miedo:C("Gracias por contárnoslo.","Gràcies per explicar-nos-ho."),
    salud:C("Gracias por decírnoslo, es importante.","Gràcies per dir-nos-ho, és important.")
  };

  var TEMAS = [
    { id:"como", q:C("¿Cómo funciona la segunda opinión?","Com funciona la segona opinió?"),
      a:C(
        "<p>Es muy sencillo:</p><ol><li><b>Nos escribes</b> por WhatsApp o nos llamas.</li><li><b>Vienes a la visita</b> con lo que tengas de tu clínica anterior (presupuesto, radiografías).</li><li><b>El doctor revisa tu caso</b> y te explica con calma qué ve y qué opciones tienes.</li></ol><p>Tú decides después, sin prisa ni compromiso.</p>",
        "<p>És molt senzill:</p><ol><li><b>Ens escrius</b> per WhatsApp o ens truques.</li><li><b>Véns a la visita</b> amb el que tinguis de la teva clínica anterior (pressupost, radiografies).</li><li><b>El doctor revisa el teu cas</b> i t'explica amb calma què veu i quines opcions tens.</li></ol><p>Tu decideixes després, sense pressa ni compromís.</p>"),
      tema:C("cómo funciona","com funciona") },

    { id:"coste", q:C("¿Cuánto cuesta la valoración?","Quant costa la valoració?"),
      a:C(
        "<p>La <b>primera visita de valoración no tiene coste</b> si, al pedir cita, nos dices que nos has encontrado en esta web.</p><p>Solo si el doctor necesita hacer radiografías para valorar tu caso, te lo explica y te dice su coste antes de hacerlas. Si después decides hacer algún tratamiento, te damos antes el presupuesto por escrito.</p><p class=\"as-nota\">No damos precios de tratamientos por aquí: cada boca es distinta y primero hay que verla.</p>",
        "<p>La <b>primera visita de valoració no té cost</b> si, en demanar cita, ens dius que ens has trobat en aquest web.</p><p>Només si el doctor necessita fer radiografies per valorar el teu cas, t'ho explica i et diu el cost abans de fer-les. Si després decideixes fer algun tractament, et donem abans el pressupost per escrit.</p><p class=\"as-nota\">No donem preus de tractaments per aquí: cada boca és diferent i primer cal veure-la.</p>"),
      tema:C("primera visita","primera visita") },

    { id:"medias", q:C("Tengo un tratamiento a medias","Tinc un tractament a mitges"),
      a:C(
        "<p>Es justo lo que más vemos. Puedes cambiar de clínica cuando quieras.</p><p>Para valorar bien tu caso te ayuda pedir a tu clínica una <b>copia de tu historia clínica y tus radiografías</b>: tienes derecho a ella, la primera copia es gratuita y deben dártela en un mes como máximo.</p><p>En la visita te explicamos qué falta por hacer y cómo continuarlo.</p><p><a href=\"" + CASOS + "tratamiento-a-medias.html\">Leer más sobre tratamientos a medias</a></p>",
        "<p>És just el que més veiem. Pots canviar de clínica quan vulguis.</p><p>Per valorar bé el teu cas t'ajuda demanar a la teva clínica una <b>còpia de la teva història clínica i les radiografies</b>: hi tens dret, la primera còpia és gratuïta i te l'han de donar en un mes com a màxim.</p><p>A la visita t'expliquem què falta per fer i com continuar-ho.</p><p><a href=\"" + CASOS + "tractament-a-mitges.html\">Llegir més sobre tractaments a mitges</a></p>"),
      tema:C("tratamiento a medias","tractament a mitges") },

    { id:"dolor", q:C("Tengo dolor o es urgente","Tinc dolor o és urgent"),
      a:C(
        "<p><b>Escríbenos o llámanos</b>: intentamos darte cita el mismo día o el siguiente para quitarte el dolor.</p><p>Nuestro horario es de lunes a viernes, de 9:00 a 13:00 y de 16:00 a 20:00.</p><p class=\"as-aviso\">Si tienes fiebre alta, la cara muy hinchada o te cuesta tragar o respirar, no esperes: ve a urgencias o llama al 112.</p>",
        "<p><b>Escriu-nos o truca'ns</b>: intentem donar-te cita el mateix dia o l'endemà per treure't el dolor.</p><p>El nostre horari és de dilluns a divendres, de 9:00 a 13:00 i de 16:00 a 20:00.</p><p class=\"as-aviso\">Si tens febre alta, la cara molt inflada o et costa empassar o respirar, no esperis: ves a urgències o truca al 112.</p>"),
      tema:C("urgencia","urgència"), llamar:true },

    { id:"donde", q:C("¿Dónde estáis y qué horario tenéis?","On sou i quin horari teniu?"),
      a:C(
        "<p><b>C/ Castellvell, 2</b><br>08905 L'Hospitalet de Llobregat (La Florida)</p><p>Metro: <b>Florida (L1)</b> y <b>Pubilla Cases (L5)</b>, a pocos minutos.</p><p>Horario: de lunes a viernes, de 9:00 a 13:00 y de 16:00 a 20:00.</p><p><a href=\"" + MAPS + "\" target=\"_blank\" rel=\"noopener\" data-evento=\"asistente-como-llegar\">Cómo llegar en Google Maps</a></p>",
        "<p><b>C/ Castellvell, 2</b><br>08905 L'Hospitalet de Llobregat (La Florida)</p><p>Metro: <b>Florida (L1)</b> i <b>Pubilla Cases (L5)</b>, a pocs minuts.</p><p>Horari: de dilluns a divendres, de 9:00 a 13:00 i de 16:00 a 20:00.</p><p><a href=\"" + MAPS + "\" target=\"_blank\" rel=\"noopener\" data-evento=\"asistente-como-llegar\">Com arribar-hi a Google Maps</a></p>"),
      tema:C("dirección y horario","adreça i horari") },

    { id:"traer", q:C("¿Qué tengo que traer?","Què he de portar?"),
      a:C(
        "<p>Trae tu <b>DNI</b>, la tarjeta de tu <b>mutua</b> si tienes y la <b>lista de medicamentos</b> que tomas.</p><p>Si los tienes, también el <b>presupuesto y las radiografías</b> de tu clínica anterior: nos ayudan mucho a valorar tu caso.</p>",
        "<p>Porta el teu <b>DNI</b>, la targeta de la teva <b>mútua</b> si en tens i la <b>llista de medicaments</b> que prens.</p><p>Si els tens, també el <b>pressupost i les radiografies</b> de la teva clínica anterior: ens ajuden molt a valorar el teu cas.</p>"),
      tema:C("qué traer","què portar") },

    { id:"trat", q:C("Implantes, ortodoncia, presupuestos…","Implants, ortodòncia, pressupostos…"),
      a:C(
        "<p>Revisamos casos de todo tipo. Estos son los más habituales:</p><ul class=\"as-links\"><li><a href=\"" + CASOS + "implantes.html\">Implantes</a></li><li><a href=\"" + CASOS + "ortodoncia.html\">Ortodoncia (brackets o invisible)</a></li><li><a href=\"" + CASOS + "presupuesto-dental.html\">Revisar un presupuesto</a></li><li><a href=\"" + CASOS + "sacar-un-diente.html\">Me quieren sacar un diente</a></li></ul><p>Cada caso es distinto: el doctor te dirá qué ve en tu boca en la visita.</p>",
        "<p>Revisem casos de tota mena. Aquests són els més habituals:</p><ul class=\"as-links\"><li><a href=\"" + CASOS + "implants.html\">Implants</a></li><li><a href=\"" + CASOS + "ortodoncia.html\">Ortodòncia (brackets o invisible)</a></li><li><a href=\"" + CASOS + "pressupost-dental.html\">Revisar un pressupost</a></li><li><a href=\"" + CASOS + "treure-una-dent.html\">Em volen treure una dent</a></li></ul><p>Cada cas és diferent: el doctor et dirà què veu a la teva boca a la visita.</p>"),
      tema:C("tratamientos","tractaments") },

    { id:"financ", q:C("Tengo una financiación firmada","Tinc un finançament signat"),
      a:C(
        "<p>En la visita revisamos tu caso y te explicamos qué falta por hacer y cuánto costaría continuarlo.</p><p>Sobre el contrato de financiación, consulta las condiciones con tu entidad financiera o con una asociación de consumidores.</p>",
        "<p>A la visita revisem el teu cas i t'expliquem què falta per fer i quant costaria continuar-lo.</p><p>Sobre el contracte de finançament, consulta les condicions amb la teva entitat financera o amb una associació de consumidors.</p>"),
      tema:C("financiación","finançament") },

    { id:"quien", q:C("¿Quién me va a atender?","Qui m'atendrà?"),
      a:C(
        "<p>Te atienden los <b>doctores Ramón, Héctor y Eduard Vilà</b> y su equipo. La clínica está abierta en La Florida desde 1985.</p><p>Hablamos castellano y catalán (y también inglés y francés).</p><p><a href=\"/equipo.html\">Conoce al equipo</a></p>",
        "<p>T'atenen els <b>doctors Ramón, Héctor i Eduard Vilà</b> i el seu equip. La clínica és oberta a La Florida des del 1985.</p><p>Parlem català i castellà (i també anglès i francès).</p><p><a href=\"/equipo.html\">Coneix l'equip</a></p>"),
      tema:C("equipo","equip") }
  ];

  var T = {
    abrir: C("¿Dudas? Pregúntanos","Dubtes? Pregunta'ns"),
    titulo: C("Asistente de la clínica","Assistent de la clínica"),
    sub: C("Respuestas rápidas. Para tu caso, te atiende una persona por WhatsApp.","Respostes ràpides. Per al teu cas, t'atén una persona per WhatsApp."),
    hola: C(" 👋 Soy el asistente de la Clínica Dental Florida, de los doctores Vilà. Estoy aquí para resolver tus dudas. ¿En qué te puedo ayudar?"," 👋 Sóc l'assistent de la Clínica Dental Florida, dels doctors Vilà. Sóc aquí per resoldre els teus dubtes. En què et puc ajudar?"),
    otra: C("Otra pregunta","Una altra pregunta"),
    cita: C("Pedir cita por WhatsApp","Demanar cita per WhatsApp"),
    llamar: C("Llamar al " + TEL_TXT,"Trucar al " + TEL_TXT),
    escribe: C("Escribe tu pregunta…","Escriu la teva pregunta…"),
    enviar: C("Enviar","Enviar"),
    nolose: C("No tengo una respuesta preparada para eso y prefiero no improvisar. Te contesta una persona del equipo: pulsa el botón y te llega a nuestro WhatsApp con tu pregunta ya escrita.","No tinc una resposta preparada per a això i prefereixo no improvisar. Et respon una persona de l'equip: prem el botó i et arriba al nostre WhatsApp amb la teva pregunta ja escrita."),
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
  ".as-esc{display:flex;gap:5px;align-items:center;width:62px;padding:14px 16px}.as-esc i{width:7px;height:7px;border-radius:50%;background:#9A97A8;animation:as-pt 1s infinite ease-in-out}.as-esc i:nth-child(2){animation-delay:.15s}.as-esc i:nth-child(3){animation-delay:.3s}" +
  "@keyframes as-pt{0%,80%,100%{opacity:.3;transform:none}40%{opacity:1;transform:translateY(-3px)}}" +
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
  /* «escribiendo…» un momento antes de contestar, como en un chat de verdad */
  function escribiendo(fn, ms){
    var d = document.createElement("div"); d.className = "as-m as-bot as-esc"; d.setAttribute("aria-label", C("Escribiendo","Escrivint"));
    d.innerHTML = "<i></i><i></i><i></i>"; log.appendChild(d); bajar();
    setTimeout(function(){ d.remove(); fn(); bajar(); }, ms || 650);
  }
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
  function responder(t, previo){
    burbuja((previo || "") + (EMPATIA[t.id] ? "<p><b>" + EMPATIA[t.id] + "</b></p>" : "") + t.a, "bot");
    var lista = [enlaceWa(t.tema)];
    if(t.llamar) lista.push(enlaceTel());
    lista.push(boton(T.otra, function(){ quitarOpciones(); menu(); }));
    opciones(lista);
    medir("asistente-" + t.id);
  }
  function elegir(t, escribirPregunta){
    quitarOpciones();
    if(escribirPregunta) burbuja(t.q, "yo");
    escribiendo(function(){ responder(t); });
    bajar();
  }

  /* ---------- preguntas escritas: intenciones por orden de prioridad ----------
     Se busca la PRIMERA intención cuyo patrón encaja (no la que suma más palabras).
     Lo delicado va primero (hinchazón, medicación, dolor). Si nada encaja con claridad,
     el asistente lo dice y ofrece mandar la pregunta por WhatsApp: mejor eso que inventar. */
  function normal(s){ return (" " + s + " ").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[¿?¡!.,;:()"«»]/g, " ").replace(/\s+/g, " "); }
  function tema(id){ for(var i = 0; i < TEMAS.length; i++) if(TEMAS[i].id === id) return TEMAS[i]; }
  var AVISO_GRAVE = C(
    "<p class=\"as-aviso\">Si la hinchazón crece deprisa, tienes fiebre alta o te cuesta tragar o respirar, no esperes: ve a urgencias de un hospital o llama al 112.</p>",
    "<p class=\"as-aviso\">Si la inflor creix de pressa, tens febre alta o et costa empassar o respirar, no esperis: ves a urgències d'un hospital o truca al 112.</p>");
  var NOCHE = C(
    "<p>Si estamos cerrados y el dolor no se calma, en Cataluña puedes llamar al <b>061 (Salut Respon)</b>: te orientan sobre si puedes esperar o a qué centro ir.</p>",
    "<p>Si som tancats i el dolor no es calma, a Catalunya pots trucar al <b>061 (Salut Respon)</b>: t'orienten sobre si pots esperar o a quin centre anar.</p>");
  var URG = "<p><a href=\"/blog/urgencia-dental-hospitalet.html\">" + C("Qué hacer si te duele una muela","Què fer si et fa mal un queixal (en castellà)") + "</a></p>";

  var INTENCIONES = [
    { id:"despedida", re:/ (adios|adeu|hasta luego|hasta pronto|hasta manana|nos vemos|chao|chau|bye|fins aviat|fins dema|a reveure) /,
      fn:function(){ return { id:"despedida", a:C("<p>¡Hasta pronto! 😊 ","<p>Fins aviat! 😊 ") + DESPEDIDA_HORA[franja()] + C(" Aquí estaré si te surge cualquier duda.</p>"," Seré aquí si et sorgeix qualsevol dubte.</p>"), corto:true }; } },
    { id:"gracias", re:/( (gracias|grac|merci|moltes gracies|mil gracies|thanks|thank you) |^ (vale|ok|okay|perfecto|perfecte|genial|de acuerdo|d acord|entendido|entesos) $)/,
      fn:function(){ return { id:"gracias", a:C("<p>¡A ti! 😊 Ha sido un placer. ","<p>A tu! 😊 Ha estat un plaer. ") + DESPEDIDA_HORA[franja()] + C(" Si te surge otra duda, aquí estoy.</p>"," Si et sorgeix un altre dubte, sóc aquí.</p>"), corto:true }; } },
    { id:"duele-trat", re:/((duele|dolera|duelen|fa mal|fara mal|es doloros[a-z]*) (ponerse|poner|hacerse|hacer|quitar|quitarse|sacar|sacarse|treure|posar|fer)( |$))|(anestesia)/,
      a:C("<p>Es una duda muy normal. En la visita el doctor te explica cómo es el tratamiento paso a paso, qué notarás y cómo lo hacemos para que estés cómodo. Si quieres, pregúntanoslo antes por WhatsApp.</p>",
          "<p>És un dubte molt normal. A la visita el doctor t'explica com és el tractament pas a pas, què notaràs i com ho fem perquè estiguis còmode. Si vols, pregunta'ns-ho abans per WhatsApp.</p>"),
      tema:C("dudas sobre el tratamiento","dubtes sobre el tractament"), preguntar:true },
    { id:"implante-mal", re:/(implant.{0,40}(mueve|mou|duel|dolor|fa mal|suelt|solt|cay|caig|infla|hinch))|((mueve|mou|duel|fa mal|suelt|solt).{0,40}implant)/,
      a:C("<p>Un implante que se mueve o duele hay que revisarlo pronto, aunque te lo pusieran en otra clínica. <b>Escríbenos o llámanos</b> y te buscamos hueco.</p><p><a href=\"/blog/me-duele-o-se-mueve-un-implante.html\">Me duele o se mueve un implante</a></p>" + AVISO_GRAVE,
          "<p>Un implant que es mou o fa mal s'ha de revisar aviat, encara que te'l posessin en una altra clínica. <b>Escriu-nos o truca'ns</b> i et busquem forat.</p><p><a href=\"/blog/me-duele-o-se-mueve-un-implante.html\">Em fa mal o es mou un implant (en castellà)</a></p>" + AVISO_GRAVE),
      tema:C("implante","implant"), llamar:true },
    { id:"grave", re:/(hinch|inflad|inflor|infla |flemon|fiebre|febre|no puedo (respirar|tragar)|me cuesta (respirar|tragar)|no puc (respirar|empassar)|em costa (respirar|empassar)|golpe|cop a la boca|accident)/,
      a:C(
        "<p><b>Llámanos cuanto antes</b> al " + TEL_TXT + ": la hinchazón o un golpe necesitan que te vea un dentista pronto. Intentamos darte cita el mismo día.</p>" + AVISO_GRAVE + NOCHE,
        "<p><b>Truca'ns com més aviat millor</b> al " + TEL_TXT + ": la inflor o un cop necessiten que et vegi un dentista aviat. Intentem donar-te cita el mateix dia.</p>" + AVISO_GRAVE + NOCHE),
      tema:C("urgencia","urgència"), llamar:true },
    { id:"salud", re:/(embaraz|embarassad|lactancia|diabet|anticoagul|sintrom|adiro|alergi|alergic|hipertens|tension alta|marcapasos|enfermedad|malaltia|quimio|bifosfon|tomo |estoy tomando|prenc )/,
      a:C("<p>Cuéntanoslo al pedir cita y en la visita: el doctor lo tiene en cuenta antes de cualquier tratamiento. Trae la <b>lista de los medicamentos</b> que tomas.</p><p>No dejes ni cambies ninguna medicación por tu cuenta: eso siempre con tu médico.</p>",
          "<p>Explica'ns-ho en demanar cita i a la visita: el doctor ho té en compte abans de qualsevol tractament. Porta la <b>llista dels medicaments</b> que prens.</p><p>No deixis ni canviïs cap medicació pel teu compte: això sempre amb el teu metge.</p>"),
      tema:C("salud","salut"), preguntar:true },
    { id:"medicacion", re:/(tomar|tornar|tomo |me tomo|prendre|prenc|que (me )?(puedo|puc) (hacer|fer) (para|per) el dolor|algo para el dolor|alguna cosa per al dolor|pastill|ibuprof|paracetamol|nolotil|enantyum|dexketo|aspirin|antibiot|amoxicil|analgesic|calmante|antiinflam|medicament|medicina|farmac|dosis)/,
      a:C(
        "<p>Por aquí no podemos decirte qué medicamento tomar: depende de tu salud, de tus alergias y de lo que ya tomes.</p><p>Si tomas algún analgésico habitualmente y sabes que te sienta bien, puedes tomarlo según su prospecto. Si tienes dudas, <b>pregunta en la farmacia</b>. No tomes antibióticos por tu cuenta ni pongas aspirinas sobre la encía.</p><p>Lo importante es quitar la causa del dolor: <b>escríbenos o llámanos</b> e intentamos darte cita el mismo día o el siguiente.</p>" + AVISO_GRAVE,
        "<p>Per aquí no et podem dir quin medicament prendre: depèn de la teva salut, de les teves al·lèrgies i del que ja prenguis.</p><p>Si prens algun analgèsic habitualment i saps que et va bé, pots prendre'l segons el prospecte. Si tens dubtes, <b>pregunta a la farmàcia</b>. No prenguis antibiòtics pel teu compte ni posis aspirines sobre la geniva.</p><p>El més important és treure la causa del dolor: <b>escriu-nos o truca'ns</b> i intentem donar-te cita el mateix dia o l'endemà.</p>" + AVISO_GRAVE),
      tema:C("dolor","dolor"), llamar:true },
    { id:"roto", re:/(roto|rota|partid|trencad|se me ha (caido|salido|roto|soltado)|se m ha (caigut|trencat)|caido|caigut|suelt|corona .*(cay|caig)|empaste .*(cay|caig))/,
      a:C(
        "<p><b>Escríbenos o llámanos</b> y te buscamos hueco pronto. Si se te ha caído una corona o un trozo, guárdalo y tráelo; no lo pegues con pegamentos de casa.</p><p>Si se te ha salido un diente entero por un golpe, llámanos ya: cuanto antes llegues, mejor.</p>" + URG,
        "<p><b>Escriu-nos o truca'ns</b> i et busquem forat aviat. Si t'ha caigut una corona o un tros, guarda'l i porta'l; no l'enganxis amb coles de casa.</p><p>Si t'ha sortit una dent sencera per un cop, truca'ns ja: com més aviat arribis, millor.</p>" + URG),
      tema:C("diente roto","dent trencada"), llamar:true },
    { id:"encias", re:/(sangr|sagn|encia|geniva|periodon|piorrea|se me mueve|se mou|mal aliento|mal ale|halitos)/,
      a:C("<p>Conviene que te lo mire el dentista o la higienista: así sabemos de dónde viene y qué necesitas. <b>Escríbenos y te damos cita.</b></p><p>Si además tienes dolor fuerte o hinchazón, dínoslo y te buscamos hueco antes.</p>",
          "<p>Convé que t'ho miri el dentista o la higienista: així sabem d'on ve i què necessites. <b>Escriu-nos i et donem cita.</b></p><p>Si a més tens dolor fort o inflor, digues-nos-ho i et busquem forat abans.</p>"),
      tema:C("encías","genives") },
    { id:"dolor", re:/(urgen|duel|doler|dolor|fa mal|fan mal|molest|sensib|muela del juicio|queixal del seny|punzad)/,
      a:C(
        "<p><b>Escríbenos o llámanos</b>: intentamos darte cita el mismo día o el siguiente para quitarte el dolor.</p><p>Atendemos de lunes a viernes, de 9:00 a 13:00 y de 16:00 a 20:00.</p>" + NOCHE + AVISO_GRAVE + URG,
        "<p><b>Escriu-nos o truca'ns</b>: intentem donar-te cita el mateix dia o l'endemà per treure't el dolor.</p><p>Atenem de dilluns a divendres, de 9:00 a 13:00 i de 16:00 a 20:00.</p>" + NOCHE + AVISO_GRAVE + URG),
      tema:C("dolor","dolor"), llamar:true },
    { id:"gestion-cita", re:/((cambiar|anular|cancelar|mover|aplazar|retrasar|adelantar|canviar|anul|cancel|ajornar).{0,25}cita)|(cita.{0,40}(cambiar|cambiarla|anular|anularla|cancelar|cancelarla|mover|moverla|canviar|anul))|(llego tarde|arribo tard)/,
      a:C("<p>Para cambiar o anular tu cita, <b>escríbenos por WhatsApp</b> o llámanos y recepción te lo gestiona.</p>",
          "<p>Per canviar o anul·lar la teva cita, <b>escriu-nos per WhatsApp</b> o truca'ns i recepció t'ho gestiona.</p>"),
      tema:C("cambiar mi cita","canviar la meva cita"), preguntar:true, llamar:true },
    { id:"tramites", re:/(enviar|mandar|enviais|envieu|por email|por correo|per correu|justificante|justificant|factura|certificado|certificat|trabajar con vosotros|treballar amb vosaltres|curriculum|empleo|feina)/,
      a:C("<p>Eso te lo gestiona directamente recepción. Pídelo por WhatsApp y te contestan en horario de clínica.</p>",
          "<p>Això t'ho gestiona directament recepció. Demana-ho per WhatsApp i et contesten en horari de clínica.</p>"),
      tema:"", preguntar:true },
    { id:"otra-clinica", re:/ (sois|sou|eres|es) (de )?(dentix|idental|vitaldent|caredent|dentalia|unidental)/,
      a:C("<p>No. Somos la <b>Clínica Dental Florida</b>, de los doctores Vilà, en La Florida desde 1985. Si te quedaste a medias en otra clínica, te ayudamos a continuar.</p>",
          "<p>No. Som la <b>Clínica Dental Florida</b>, dels doctors Vilà, a La Florida des del 1985. Si et vas quedar a mitges en una altra clínica, t'ajudem a continuar.</p>"),
      tema:C("otra clínica","altra clínica") },
    { id:"opiniones", re:/(opiniones|opinions|resenas|ressenyes|estrellas|estrelles|en google|recomendais|recomanen|que tal sois|que tal son|buena clinica|bona clinica|buenos dentistas|bons dentistes)/,
      a:C("<p>En Google tenemos <b>4,9 estrellas</b> con más de 200 opiniones de pacientes.</p><p><a href=\"" + MAPS + "\" target=\"_blank\" rel=\"noopener\" data-evento=\"asistente-opiniones\">Ver las opiniones en Google</a></p>",
          "<p>A Google tenim <b>4,9 estrelles</b> amb més de 200 opinions de pacients.</p><p><a href=\"" + MAPS + "\" target=\"_blank\" rel=\"noopener\" data-evento=\"asistente-opiniones\">Veure les opinions a Google</a></p>"),
      tema:"" },
    { id:"financ", re:/((tengo|firm|firme|tinc|signat).{0,25}(financ|finan[cs]|prestamo|credito|contrato))|((financ|finan[cs]).{0,25}(firmad|signat|banco|entidad|banc))/, tema:"financ" },
    { id:"plazos", re:/(plazos|a terminis|pagar a|formas de pago|forma de pago|tarjeta de credito|bizum|efectivo|financ|finan[cs])/,
      a:C("<p>Las formas de pago y las opciones de financiación te las explicamos en la clínica, junto con el presupuesto por escrito y antes de empezar nada.</p>",
          "<p>Les formes de pagament i les opcions de finançament te les expliquem a la clínica, juntament amb el pressupost per escrit i abans de començar res.</p>"),
      tema:C("formas de pago","formes de pagament"), preguntar:true },
    { id:"medias", re:/(a medias|a mitges|sin acabar|sense acabar|clinica.{0,25}(cerrad|tancad|desaparec|quiebra)|(ha cerrado|ha tancat|han cerrado|han tancat)|dentix|idental|cambiar de (dentista|clinica)|canviar de (dentista|clinica)|otra clinica|altra clinica|otro dentista|altre dentista|empezad|comencat|abandon)/, tema:"medias" },
    { id:"historia", re:/(historia clinica|historial|radiograf|informe|expedient)/,
      a:C("<p>Tienes derecho a pedir a tu clínica una <b>copia de tu historia clínica y tus radiografías</b>: la primera copia es gratuita y deben dártela en un mes como máximo. Tráela a la visita: nos ayuda mucho.</p><p><a href=\"/blog/como-pedir-tu-historia-clinica-dental.html\">Cómo pedirla, con texto modelo</a></p>",
          "<p>Tens dret a demanar a la teva clínica una <b>còpia de la teva història clínica i les radiografies</b>: la primera còpia és gratuïta i te l'han de donar en un mes com a màxim. Porta-la a la visita: ens ajuda molt.</p><p><a href=\"/blog/como-pedir-tu-historia-clinica-dental.html\">Com demanar-la, amb text model (en castellà)</a></p>"),
      tema:C("historia clínica","història clínica") },
    { id:"presupuesto", re:/(presupuesto|pressupost)/,
      a:C("<p>Tráenos el presupuesto que te han dado y lo revisamos contigo: te explicamos qué incluye, qué es necesario y qué alternativas tienes.</p><p><a href=\"" + CASOS + "presupuesto-dental.html\">Segunda opinión de presupuesto</a></p>",
          "<p>Porta'ns el pressupost que t'han donat i el revisem amb tu: t'expliquem què inclou, què és necessari i quines alternatives tens.</p><p><a href=\"" + CASOS + "pressupost-dental.html\">Segona opinió de pressupost</a></p>"),
      tema:C("presupuesto","pressupost") },
    { id:"aparcar", re:/(aparca|parking|parquing|coche|cotxe|silla de ruedas|cadira de rodes|ascensor|accesib|escaler)/,
      a:C("<p>Esa duda te la resuelve mejor recepción. Estamos en <b>C/ Castellvell, 2</b> (L'Hospitalet de Llobregat), muy cerca del metro Florida (L1) y Pubilla Cases (L5).</p>",
          "<p>Aquest dubte te'l resol millor recepció. Som a <b>C/ Castellvell, 2</b> (L'Hospitalet de Llobregat), molt a prop del metro Florida (L1) i Pubilla Cases (L5).</p>"),
      tema:C("cómo llegar","com arribar"), preguntar:true },
    { id:"precio", re:/(precio|preu|cuesta|costa |coste|cost |tarifa|barat| caro | car | gratis| gratuit|euros|(cuanto|quant) (vale|val|me cobr|cobrais|cobreu)|pagar)/,
      fn:function(n){
        if(/(visita|valorac|segunda opinion|segona opinio|consulta|revision|revisio|primera|gratis|gratuit)/.test(n) && !/(implant|ortodon|bracket|invisib|alinead|corona|empaste|endodon|limpieza|neteja|blanque|carilla|funda|protesis|dientes fijos|dents fixes|extracc|sacar|treure)/.test(n)) return tema("coste");
        return { id:"precio-trat", a:C(
          "<p>No damos precios de tratamientos por internet: cada boca es distinta y el doctor tiene que verla primero.</p><p>La <b>primera visita de valoración no tiene coste</b> si nos dices que nos has encontrado en esta web. Después, si decides tratarte, te damos el <b>presupuesto por escrito</b> antes de empezar.</p>",
          "<p>No donem preus de tractaments per internet: cada boca és diferent i el doctor l'ha de veure primer.</p><p>La <b>primera visita de valoració no té cost</b> si ens dius que ens has trobat en aquest web. Després, si decideixes tractar-te, et donem el <b>pressupost per escrit</b> abans de començar.</p>"),
          tema:C("presupuesto","pressupost") };
      } },
    { id:"mutua", re:/(mutua|seguro (dental|medico|privado)|mi seguro|tengo seguro|la meva asseguranca|asseguranca|asegurador|compania de seguros|sanitas|adeslas|dkv|asisa|mapfre|aegon|caser|cigna)/,
      a:C("<p>Para saber si trabajamos con tu mutua o seguro, pregúntalo a recepción por WhatsApp: te lo confirman enseguida. Si vienes, trae la tarjeta.</p>",
          "<p>Per saber si treballem amb la teva mútua o assegurança, pregunta-ho a recepció per WhatsApp: t'ho confirmen de seguida. Si véns, porta la targeta.</p>"),
      tema:C("mutua","mútua"), preguntar:true },
    { id:"horario", re:/(horario|horari|a que hora|quina hora|hasta que hora|fins a quina|abr[ie]s|abiert|obri|obert|cerr[ai]s|tanqu|sabad|dissabte|domingo|diumenge|fin de semana|cap de setmana|festiv|agosto|agost|navidad|nadal|vacaciones|vacances)/,
      a:C("<p>Abrimos <b>de lunes a viernes, de 9:00 a 13:00 y de 16:00 a 20:00</b>. Sábados y domingos, cerrado.</p><p>Para festivos y vacaciones, pregúntanos por WhatsApp. Los mensajes que llegan con la clínica cerrada los leemos al abrir.</p>",
          "<p>Obrim <b>de dilluns a divendres, de 9:00 a 13:00 i de 16:00 a 20:00</b>. Dissabtes i diumenges, tancat.</p><p>Per a festius i vacances, pregunta'ns per WhatsApp. Els missatges que arriben amb la clínica tancada els llegim en obrir.</p>"),
      tema:C("horario","horari") },
    { id:"donde", re:/(donde|on sou|on esteu|on es |direcc|adreca|ubicac|llegar|arribar|metro|autobus| bus |calle|carrer|mapa|maps)/, tema:"donde" },
    { id:"traer", re:/(traer|portar|llevar|dni|documentos|documents|papeles|papers|que necesito)/, tema:"traer" },
    { id:"implante-especial", re:/(zigom|pterig|injerto|empelt|elevacion de seno|elevacio de si|regenerac|dientes fijos|dents fixes|carga inmediata|carrega immediata|all on|en un dia)/,
      a:C("<p>Si es adecuado en tu caso depende de tu boca y de tu hueso: el doctor tiene que valorarte antes. Si te lo han propuesto en otra clínica, tráenos el presupuesto y las radiografías y lo revisamos contigo.</p><p><a href=\"/blog/dientes-fijos-en-un-dia-que-preguntar.html\">Dientes fijos en un día: qué preguntar</a></p>",
          "<p>Si és adequat en el teu cas depèn de la teva boca i del teu os: el doctor t'ha de valorar abans. Si t'ho han proposat en una altra clínica, porta'ns el pressupost i les radiografies i ho revisem amb tu.</p><p><a href=\"/blog/dientes-fijos-en-un-dia-que-preguntar.html\">Dents fixes en un dia (en castellà)</a></p>"),
      tema:C("implantes","implants"), preguntar:true },
    { id:"implantes", re:/(implant)/,
      a:C("<p><b>Sí.</b> Hacemos implantes y también revisamos implantes puestos en otra clínica. Si el tratamiento quedó a medias, en muchos casos se puede terminar, aunque el implante sea de otra marca.</p><ul class=\"as-links\"><li><a href=\"" + CASOS + "implantes.html\">Segunda opinión en implantes</a></li><li><a href=\"/blog/implante-de-otra-marca-se-puede-continuar.html\">Implante de otra marca</a></li></ul>",
          "<p><b>Sí.</b> Fem implants i també revisem implants posats en una altra clínica. Si el tractament va quedar a mitges, en molts casos es pot acabar, encara que l'implant sigui d'una altra marca.</p><ul class=\"as-links\"><li><a href=\"" + CASOS + "implants.html\">Segona opinió en implants</a></li></ul>"),
      tema:C("implantes","implants") },
    { id:"ortodoncia", re:/(ortodon|bracket|invisalign|invisible|alinead|dientes torcidos|dents tortes)/,
      a:C("<p><b>Sí.</b> La ortodoncia la lleva el <b>Dr. Eduard Vilà</b>, con brackets o alineadores invisibles. Si empezaste en otra clínica y quedó a medias, revisamos tu caso para ver cómo continuarla.</p><p><a href=\"" + CASOS + "ortodoncia.html\">Terminar la ortodoncia en otra clínica</a></p>",
          "<p><b>Sí.</b> L'ortodòncia la porta el <b>Dr. Eduard Vilà</b>, amb brackets o alineadors invisibles. Si vas començar en una altra clínica i va quedar a mitges, revisem el teu cas per veure com continuar-la.</p><p><a href=\"" + CASOS + "ortodoncia.html\">Acabar l'ortodòncia en una altra clínica</a></p>"),
      tema:C("ortodoncia","ortodòncia") },
    { id:"ninos", re:/(nino|nina|hijo|hija|crio|bebe|infantil|pediatr| nen | nena |fill |filla )/,
      a:C("<p><b>Sí.</b> El área infantil la lleva el <b>Dr. Eduard Vilà</b>. Escríbenos y te damos cita para tu hijo o hija.</p>",
          "<p><b>Sí.</b> L'àrea infantil la porta el <b>Dr. Eduard Vilà</b>. Escriu-nos i et donem cita per al teu fill o filla.</p>"),
      tema:C("niños","nens") },
    { id:"sacar", re:/(sacar|extraer|extracc|arrancar|treure|extreure)/,
      a:C("<p>Antes de sacar un diente vale la pena saber si se puede salvar. En la visita lo revisamos y te explicamos las opciones con calma.</p><p><a href=\"" + CASOS + "sacar-un-diente.html\">Me quieren sacar un diente</a></p>",
          "<p>Abans de treure una dent val la pena saber si es pot salvar. A la visita ho revisem i t'expliquem les opcions amb calma.</p><p><a href=\"" + CASOS + "treure-una-dent.html\">Em volen treure una dent</a></p>"),
      tema:C("sacar un diente","treure una dent") },
    { id:"miedo", re:/(miedo|panico|nervios|ansiedad|fobia|por al dentista|tinc por|em fa por|angoixa)/,
      a:C("<p>Es muy habitual y lo entendemos. Antes de hacer nada te explicamos qué vemos y qué haríamos, vamos a tu ritmo y <b>tú decides</b>. Dínoslo al pedir cita y lo tendremos en cuenta.</p>",
          "<p>És molt habitual i ho entenem. Abans de fer res t'expliquem què veiem i què faríem, anem al teu ritme i <b>tu decideixes</b>. Digues-nos-ho en demanar cita i ho tindrem en compte.</p>"),
      tema:C("miedo al dentista","por al dentista") },
    { id:"como", re:/(como funciona|com funciona|en que consiste|en que consisteix|segunda opinion|segona opinio)/, tema:"como" },
    { id:"otros-trat", re:/(limpieza|neteja|blanque|carilla|faceta|estetic|funda|corona|empaste|endodon|nervio|nervi|protesis|dentadura|encia|geniva|periodon|piorrea|bruxis|ferula de descarga|caries|tratamiento|tractament|haceis|feu |trabajais)/,
      a:C("<p>Hacemos odontología general para adultos y niños. Para saber cómo trataríamos tu caso concreto, el doctor tiene que verte; si quieres, pregúntanos primero por WhatsApp.</p><p><a href=\"" + CASOS + "\">Casos que revisamos</a></p>",
          "<p>Fem odontologia general per a adults i nens. Per saber com tractaríem el teu cas concret, el doctor t'ha de veure; si vols, pregunta'ns primer per WhatsApp.</p><p><a href=\"" + CASOS + "\">Casos que revisem</a></p>"),
      tema:C("tratamientos","tractaments"), preguntar:true },
    { id:"cita", re:/(cita|reserv|pedir hora|demanar hora|visita|consulta|valorac)/,
      a:C("<p>Lo más rápido es <b>escribirnos por WhatsApp</b>: dinos qué te pasa y te damos hora. Si lo prefieres, llámanos al " + TEL_TXT + " o al fijo " + FIJO_TXT + ".</p><p>La primera visita de valoración no tiene coste si nos dices que nos has encontrado en esta web.</p>",
          "<p>El més ràpid és <b>escriure'ns per WhatsApp</b>: digues-nos què et passa i et donem hora. Si ho prefereixes, truca'ns al " + TEL_TXT + " o al fix " + FIJO_TXT + ".</p><p>La primera visita de valoració no té cost si ens dius que ens has trobat en aquest web.</p>"),
      tema:C("cita","cita"), llamar:true },
    { id:"quien", re:/(quien|qui m|doctor|doctora|dentista|equipo|equip|vila|ramon|hector|eduard|idioma|catalan|catala|ingles|angles|english|frances|francais)/, tema:"quien" },
    { id:"telefono", re:/(telefon|llamar|llamais|trucar|numero|whatsapp|tardais|trigueu|respond|contestais)/,
      a:C("<p>Móvil y WhatsApp: <b>" + TEL_TXT + "</b>. Teléfono fijo: <b>" + FIJO_TXT + "</b>. Te respondemos en horario de clínica.</p>",
          "<p>Mòbil i WhatsApp: <b>" + TEL_TXT + "</b>. Telèfon fix: <b>" + FIJO_TXT + "</b>. Et responem en horari de clínica.</p>"),
      tema:C("contacto","contacte"), llamar:true }
  ];

  /* el botón «Tengo dolor» del menú da la misma respuesta completa que la pregunta escrita */
  INTENCIONES.forEach(function(it){ if(it.id === "dolor") tema("dolor").a = it.a; });

  function buscar(texto){
    var n = normal(texto);
    for(var i = 0; i < INTENCIONES.length; i++){
      var it = INTENCIONES[i];
      if(!it.re.test(n)) continue;
      if(it.fn) return it.fn(n);
      if(it.a) return it;
      return tema(it.tema);
    }
    return null;
  }
  /* si el paciente saluda, le devolvemos SU saludo y contestamos al resto del mensaje */
  function saludoDe(q){
    var n = normal(q);
    var m = n.match(/^ (hola|buenas noches|buenas tardes|buenos dias|buen dia|buenas|bon dia|bona tarda|bona nit|bones|hello|hi|hey|ei)( (doctor|doctora|doctores|a todos|equipo|que tal|com va|com estas|como estas|como esta))*( |$)/);
    if(!m) return null;
    var g = m[1], eco;
    if(/buenos dias|buen dia/.test(g)) eco = "¡Buenos días!";
    else if(/buenas tardes/.test(g)) eco = "¡Buenas tardes!";
    else if(/buenas noches/.test(g)) eco = "¡Buenas noches!";
    else if(g === "bon dia") eco = "Bon dia!";
    else if(g === "bona tarda") eco = "Bona tarda!";
    else if(g === "bona nit") eco = "Bona nit!";
    else if(g === "buenas") eco = "¡Buenas!";
    else eco = C("¡Hola!","Hola!");
    var resto = n.slice(m[0].length).replace(/^ *(como estas|que tal|com estas|com va)/, "");
    return { eco:eco, resto:resto, comoEstas:/(como estas|que tal|com estas|com va)/.test(n.slice(0, m[0].length + 14)) };
  }
  function enlacePregunta(q){
    var msg = C("Hola, os he encontrado en la web de segunda opinión (asistente · " + pagina + "). Mi pregunta: ", "Hola, us he trobat al web de segona opinió (assistent · " + pagina + "). La meva pregunta: ") + q;
    return enlaceWa(null, T.enviarWa, "whatsapp-asistente-pregunta", "https://wa.me/34" + TEL + "?text=" + encodeURIComponent(msg));
  }

  form.addEventListener("submit", function(ev){
    ev.preventDefault();
    var q = input.value.trim(); if(!q) return;
    input.value = ""; quitarOpciones(); burbuja(q, "yo"); bajar();
    var sal = saludoDe(q), resto = sal ? sal.resto : q;
    var t = resto.replace(/[\s¿?¡!.,;:]+/g, "") ? buscar(resto) : null;
    var previo = sal ? "<p>" + sal.eco + (sal.comoEstas ? C(" Muy bien, gracias por preguntar 😊"," Molt bé, gràcies per preguntar 😊") : "") + "</p>" : "";
    escribiendo(function(){
      if(sal && !t && !resto.replace(/[\s¿?¡!.,;:]+/g, "")){
        burbuja(previo.replace("</p>", (sal && sal.comoEstas) ? "</p>" : " 😊 Gracias por escribirnos.</p>") + C("<p>¿En qué te puedo ayudar? Escríbeme tu duda con tus palabras o elige una de estas:</p>","<p>En què et puc ajudar? Escriu-me el teu dubte amb les teves paraules o tria'n una d'aquestes:</p>"), "bot");
        menu(); medir("asistente-saludo"); return;
      }
      if(t && t.corto){
        burbuja(previo + t.a, "bot");
        opciones([enlaceWa(null), boton(T.otra, function(){ quitarOpciones(); menu(); })]);
        medir("asistente-" + t.id);
      }
      else if(t && t.preguntar){
        burbuja(previo + (EMPATIA[t.id] ? "<p><b>" + EMPATIA[t.id] + "</b></p>" : "") + t.a, "bot");
        opciones([enlacePregunta(q), boton(T.otra, function(){ quitarOpciones(); menu(); })]);
        medir("asistente-" + t.id);
      }
      else if(t){ responder(t, previo); }
      else{
        burbuja(previo + "<p>" + T.nolose + "</p>", "bot");
        opciones([enlacePregunta(q), boton(T.otra, function(){ quitarOpciones(); menu(); })]);
        medir("asistente-sin-respuesta");
      }
    });
  });

  var empezado = false;
  function abrir(){
    panel.hidden = false;
    requestAnimationFrame(function(){ raiz.classList.add("as-abierto"); });
    btn.setAttribute("aria-expanded", "true");
    if(!empezado){ empezado = true; burbuja("<p>" + SALUDO_HORA[franja()] + T.hola + "</p>", "bot"); menu(); log.scrollTop = 0; medir("asistente-abrir"); }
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
