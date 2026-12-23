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
  function ahoraMadrid(){ try{ return new Date(new Date().toLocaleString("en-US", { timeZone:"Europe/Madrid" })); }catch(e){ return new Date(); } }
  function estadoAhora(){
    var d = ahoraMadrid(), dia = d.getDay(), m = d.getHours() * 60 + d.getMinutes();
    var laborable = dia >= 1 && dia <= 5;
    if(laborable && ((m >= 540 && m < 780) || (m >= 960 && m < 1200)))
      return C("<p class=\"as-estado\">Ahora mismo estamos abiertos: si lo prefieres, llámanos y te atendemos.</p>","<p class=\"as-estado\">Ara mateix som oberts: si ho prefereixes, truca'ns i t'atenem.</p>");
    var cuando;
    if(laborable && m < 540) cuando = C("hoy a las 9:00","avui a les 9:00");
    else if(laborable && m >= 780 && m < 960) cuando = C("a las 16:00","a les 16:00");
    else if(dia >= 1 && dia <= 4) cuando = C("mañana a las 9:00","demà a les 9:00");
    else cuando = C("el lunes a las 9:00","dilluns a les 9:00");
    return C("<p class=\"as-estado\">Ahora la clínica está cerrada: lo que nos mandes por WhatsApp lo leemos " + cuando + ".</p><p>Si el dolor no se calma mientras tanto, en Cataluña puedes llamar al <b>061 (Salut Respon)</b>: te orientan sobre si puedes esperar o a qué centro ir.</p>",
             "<p class=\"as-estado\">Ara la clínica és tancada: el que ens enviïs per WhatsApp ho llegim " + cuando + ".</p><p>Si el dolor no es calma mentrestant, a Catalunya pots trucar al <b>061 (Salut Respon)</b>: t'orienten sobre si pots esperar o a quin centre anar.</p>");
  }
  var URGENTES = { hoy:1, dolor:1, grave:1, roto:1, medicacion:1, "implante-mal":1, "post-trat":1, esperar:1 };

  var EMPATIA = {
    dolor:C("Vaya, siento mucho que tengas dolor. Te ayudo.","Vaja, sento molt que tinguis dolor. T'ajudo."),
    medicacion:C("Vaya, siento mucho que tengas dolor. Te ayudo.","Vaja, sento molt que tinguis dolor. T'ajudo."),
    grave:C("Lo siento mucho. Esto conviene mirarlo pronto.","Ho sento molt. Això convé mirar-ho aviat."),
    aparato:C("Vaya, qué rabia. Te cuento qué hacer.","Vaja, quina ràbia. T'explico què fer."),
    "aparato-quitar":C("Vaya, qué rabia. Te cuento qué hacer.","Vaja, quina ràbia. T'explico què fer."),
    roto:C("¡Vaya faena! No te preocupes, te ayudamos.","Quina mala sort! No pateixis, t'ajudem."),
    "implante-mal":C("Entiendo que te preocupe. Te ayudamos.","Entenc que et preocupi. T'ajudem."),
    medias:C("Entiendo lo incómodo que es quedarse a medias. Te explico.","Entenc que és molt incòmode quedar-se a mitges. T'explico."),
    miedo:C("Gracias por contárnoslo. Le pasa a muchísima gente.","Gràcies per explicar-nos-ho. Li passa a moltíssima gent."),
    "post-trat":C("Entiendo que te preocupe. Es una duda muy habitual después de un tratamiento.","Entenc que et preocupi. És un dubte molt habitual després d'un tractament."),
    esperar:C("Es una duda muy razonable.","És un dubte molt raonable."),
    salud:C("Gracias por decírnoslo, es importante.","Gràcies per dir-nos-ho, és important.")
  };

  var TEMAS = [
    { id:"como", q:C("¿Cómo funciona la segunda opinión?","Com funciona la segona opinió?"),
      a:C(
        "<p>Es muy sencillo:</p><ol><li><b>Nos escribes</b> por WhatsApp o nos llamas.</li><li><b>Vienes a la visita</b> con lo que tengas de tu clínica anterior (presupuesto, radiografías).</li><li><b>El doctor revisa tu caso</b> y te explica con calma qué ve y qué opciones tienes.</li></ol><p>Tú decides después, sin prisa ni compromiso. Y que sepas: pedir otra opinión no es desconfiar de nadie, es tu derecho.</p>",
        "<p>És molt senzill:</p><ol><li><b>Ens escrius</b> per WhatsApp o ens truques.</li><li><b>Véns a la visita</b> amb el que tinguis de la teva clínica anterior (pressupost, radiografies).</li><li><b>El doctor revisa el teu cas</b> i t'explica amb calma què veu i quines opcions tens.</li></ol><p>Tu decideixes després, sense pressa ni compromís. I que sàpigues: demanar una altra opinió no és desconfiar de ningú, és el teu dret.</p>"),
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
        "<p>Intentamos darte cita el mismo día o el siguiente para quitarte el dolor.</p><p>Nuestro horario es de lunes a viernes, de 9:00 a 13:00 y de 16:00 a 20:00.</p><p class=\"as-aviso\">Si tienes fiebre alta, la cara muy hinchada o te cuesta tragar o respirar, no esperes: ve a urgencias o llama al 112.</p>",
        "<p>Intentem donar-te cita el mateix dia o l'endemà per treure't el dolor.</p><p>El nostre horari és de dilluns a divendres, de 9:00 a 13:00 i de 16:00 a 20:00.</p><p class=\"as-aviso\">Si tens febre alta, la cara molt inflada o et costa empassar o respirar, no esperis: ves a urgències o truca al 112.</p>"),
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
    abrir: C("¿Dudas?","Dubtes?"),
    abrir2: C(" Pregúntanos"," Pregunta'ns"),
    tease1: C("¿Tienes alguna duda? 👋","Tens algun dubte? 👋"),
    tease2: C("Pregúntame aquí y te respondo al momento.","Pregunta'm aquí i et responc al moment."),
    cerrarTease: C("Ocultar mensaje","Amagar el missatge"),
    titulo: C("Asistente de la clínica","Assistent de la clínica"),
    sub: C("Te contesto al momento las dudas más habituales.","Et contesto al moment els dubtes més habituals."),
    hola: C(" 👋 Soy el asistente automático de la Clínica Dental Florida, de los doctores Vilà. Te ayudo con las dudas más habituales y, si lo prefieres, te paso con una persona del equipo. ¿En qué te puedo ayudar?"," 👋 Sóc l'assistent automàtic de la Clínica Dental Florida, dels doctors Vilà. T'ajudo amb els dubtes més habituals i, si ho prefereixes, et passo amb una persona de l'equip. En què et puc ajudar?"),
    otra: C("Otra pregunta","Una altra pregunta"),
    faq: C("Preguntas frecuentes","Preguntes freqüents"),
    cita: C("Pedir cita por WhatsApp","Demanar cita per WhatsApp"),
    llamar: C("Llamar al " + TEL_TXT,"Trucar al " + TEL_TXT),
    escribe: C("Escribe tu pregunta…","Escriu la teva pregunta…"),
    enviar: C("Enviar","Enviar"),
    nolose2: C("Tampoco tengo esto preparado, perdona. Lo mejor es que hables directamente con el equipo: por WhatsApp o por teléfono, como te vaya mejor.","Tampoc tinc això preparat, perdona. El millor és que parlis directament amb l'equip: per WhatsApp o per telèfon, com et vagi millor."),
    nolose: C("Esa no la tengo preparada y prefiero no contestarte cualquier cosa. Te la responde una persona del equipo: pulsa el botón y le llega por WhatsApp con tu pregunta ya escrita.","Aquesta no la tinc preparada i prefereixo no respondre qualsevol cosa. Te la respon una persona de l'equip: prem el botó i li arriba per WhatsApp amb la teva pregunta ja escrita."),
    enviarWa: C("Enviar mi pregunta por WhatsApp","Enviar la meva pregunta per WhatsApp"),
    tambien: C("Quizá te sirve esto:","Potser et serveix això:"),
    aviso: C("Información general: no sustituye la valoración del doctor.","Informació general: no substitueix la valoració del doctor."),
    cerrar: C("Cerrar el asistente","Tancar l'assistent")
  };

  /* ---------- estilos (grafito y lavanda, como la web) ---------- */
  var css = "" +
  ".as-btn{position:fixed;right:max(18px,env(safe-area-inset-right,0px));bottom:calc(18px + var(--as-bajo,0px));z-index:60;display:flex;align-items:center;gap:10px;border:0;border-radius:999px;padding:12px 20px 12px 14px;background:#2B2D35;color:#fff;font:600 .98rem/1.1 var(--f,'Archivo'),system-ui,sans-serif;cursor:pointer;box-shadow:0 12px 30px -10px rgba(35,36,43,.55);transition:transform .2s ease,opacity .2s ease}" +
  ".as-btn:hover{transform:translateY(-2px)}" +
  ".as-btn{padding:14px 24px 14px 14px;font-size:1.06rem;box-shadow:0 0 0 3px #DFE2E8,0 14px 34px -8px rgba(35,36,43,.6)}" +
  ".as-btn::before{content:'';position:absolute;inset:-3px;border-radius:inherit;border:3px solid #8B92A3;animation:as-onda 2.6s ease-out infinite;pointer-events:none}" +
  ".as-visto .as-btn::before{animation:none;opacity:0}" +
  "@keyframes as-onda{0%{transform:scale(1);opacity:.9}70%,100%{transform:scale(1.35);opacity:0}}" +
  ".as-tease{position:fixed;right:max(18px,env(safe-area-inset-right,0px));bottom:calc(92px + var(--as-bajo,0px));z-index:60;max-width:270px;background:#fff;color:#2B2D35;border-radius:18px 18px 4px 18px;padding:14px 38px 14px 16px;font:500 .98rem/1.4 var(--f,'Archivo'),system-ui,sans-serif;box-shadow:0 16px 40px -12px rgba(35,36,43,.45);border:1px solid #E3E5EA;cursor:pointer;animation:as-in .35s ease}" +
  ".as-tease[hidden]{display:none}" +
  ".as-tease b{display:block;font-weight:700;margin-bottom:2px}" +
  ".as-tease .as-tx{position:absolute;top:6px;right:6px;width:28px;height:28px;border:0;background:none;color:#6B6D78;border-radius:50%;cursor:pointer;display:grid;place-items:center;padding:0}" +
  ".as-tease .as-tx svg{width:16px;height:16px}" +
  ".as-abierto .as-tease{display:none}" +
  ".as-btn .as-ico{width:34px;height:34px;border-radius:50%;background:#DFE2E8;color:#2B2D35;display:grid;place-items:center;flex:none}" +
  ".as-btn .as-ico svg{width:19px;height:19px}" +
  ".as-btn .as-dot{position:absolute;top:6px;left:38px;width:10px;height:10px;border-radius:50%;background:#11704F;border:2px solid #2B2D35}" +
  ".as-abierto .as-btn{opacity:0;pointer-events:none;transform:scale(.9)}" +
  ".as-panel{position:fixed;right:max(18px,env(safe-area-inset-right,0px));bottom:calc(18px + var(--as-bajo,0px));z-index:61;width:min(390px,calc(100vw - 24px));height:min(600px,calc(100vh - 110px - var(--as-bajo,0px)));height:min(600px,calc(100dvh - 110px - var(--as-bajo,0px)));display:flex;flex-direction:column;background:#fff;border-radius:22px;box-shadow:0 24px 60px -18px rgba(35,36,43,.45),0 0 0 1px rgba(43,45,53,.06);overflow:hidden;font:400 .97rem/1.5 var(--f,'Archivo'),system-ui,sans-serif;color:#2B2D35;opacity:0;transform:translateY(16px) scale(.98);transform-origin:bottom right;pointer-events:none;transition:opacity .22s ease,transform .22s ease}" +
  ".as-abierto .as-panel{opacity:1;transform:none;pointer-events:auto}" +
  ".as-head{display:flex;align-items:center;gap:12px;padding:16px 16px 14px 18px;background:#2B2D35;color:#fff}" +
  ".as-head .as-av{width:40px;height:40px;border-radius:50%;background:#fff;display:grid;place-items:center;flex:none;overflow:hidden}" +
  ".as-head .as-av img{width:33px;height:33px;display:block}" +
  ".as-head b{display:block;font:500 1.12rem/1.15 'Bodoni Moda',Didot,Georgia,serif}" +
  ".as-head small{display:block;color:#C6C9D1;font-size:.8rem;line-height:1.3;margin-top:3px}" +
  ".as-x{margin-left:auto;align-self:flex-start;border:0;background:rgba(255,255,255,.1);color:#fff;width:34px;height:34px;border-radius:50%;cursor:pointer;display:grid;place-items:center;flex:none}" +
  ".as-x:hover{background:rgba(255,255,255,.2)}.as-x svg{width:16px;height:16px}" +
  ".as-log{flex:1;overflow-y:auto;padding:18px 16px 8px;background:#F5F5F7;overscroll-behavior:contain;scroll-behavior:smooth}" +
  ".as-m{max-width:88%;margin:0 0 10px;padding:11px 14px;border-radius:18px;animation:as-in .25s ease both}" +
  ".as-m p{margin:0 0 .55em}.as-m p:last-child{margin-bottom:0}.as-m ol,.as-m ul{margin:.2em 0 .55em;padding-left:1.2em}.as-m li{margin:.15em 0}" +
  ".as-m a{color:#363947;text-decoration-thickness:1.5px;text-underline-offset:3px;font-weight:600}" +
  ".as-bot{background:#fff;border-bottom-left-radius:6px;box-shadow:0 1px 0 rgba(43,45,53,.05)}" +
  ".as-yo{margin-left:auto;background:#DFE2E8;border-bottom-right-radius:6px;font-weight:500}" +
  ".as-esc{display:flex;gap:5px;align-items:center;width:62px;padding:14px 16px}.as-esc i{width:7px;height:7px;border-radius:50%;background:#9A97A8;animation:as-pt 1s infinite ease-in-out}.as-esc i:nth-child(2){animation-delay:.15s}.as-esc i:nth-child(3){animation-delay:.3s}" +
  "@keyframes as-pt{0%,80%,100%{opacity:.3;transform:none}40%{opacity:1;transform:translateY(-3px)}}" +
  ".as-nota{color:#5D5F6B;font-size:.88rem}" +
  ".as-aviso{background:#FFF4E5;border-radius:10px;padding:8px 10px;font-size:.88rem}" +
  ".as-links{list-style:none;padding:0!important}.as-links li{margin:.3em 0}.as-links a::before{content:'→ ';color:#5D5F6B}" +
  ".as-opts{display:flex;flex-wrap:wrap;gap:8px;margin:4px 0 14px;animation:as-in .25s ease both}" +
  ".as-opts button,.as-opts a{font:500 .9rem/1.2 var(--f,'Archivo'),system-ui,sans-serif;border:1.5px solid #C6CBD5;background:#fff;color:#2B2D35;border-radius:999px;padding:8px 13px;cursor:pointer;text-decoration:none;text-align:left}" +
  ".as-opts button:hover{background:#EDEEF1;border-color:#363947}" +
  ".as-opts .as-wa{background:#11704F;border-color:#11704F;color:#fff;font-weight:600;display:inline-flex;align-items:center;gap:7px}" +
  ".as-opts .as-wa:hover{background:#0C5A3F}.as-opts .as-wa svg{width:17px;height:17px}" +
  ".as-opts .as-tel{border-color:#2B2D35;font-weight:600}" +
  ".as-faq{width:100%}" +
  ".as-opts .as-faq-b{display:inline-flex;align-items:center;gap:8px;border-color:#363947;color:#363947;font-weight:600}" +
  ".as-faq-b span{display:inline-block;transition:transform .2s ease}" +
  ".as-faq-on .as-faq-b span{transform:rotate(180deg)}" +
  ".as-faq-l{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}" +
  ".as-faq-l[hidden]{display:none}" +
  ".as-form{display:flex;gap:8px;padding:10px 12px 6px;border-top:1px solid #DFDEE6;background:#fff}" +
  ".as-form input{flex:1;min-width:0;border:1.5px solid #DFDEE6;border-radius:999px;padding:10px 14px;font:400 16px/1.2 var(--f,'Archivo'),system-ui,sans-serif;color:#2B2D35;background:#F5F5F7}" +
  ".as-form input:focus{outline:none;border-color:#363947;background:#fff}" +
  ".as-form button{border:0;border-radius:50%;width:42px;height:42px;background:#363947;color:#fff;cursor:pointer;display:grid;place-items:center;flex:none}" +
  ".as-form button svg{width:18px;height:18px}" +
  ".as-pie{margin:0;padding:2px 16px 10px;background:#fff;color:#5D5F6B;font-size:.74rem;text-align:center}" +
  "@keyframes as-in{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}" +
  "@media (max-width:620px){.as-btn{padding:10px 18px 10px 10px;font-size:1rem}.as-btn .as-txt-l{display:none}.as-tease{bottom:calc(80px + var(--as-bajo,0px));max-width:min(270px,calc(100vw - 36px))}" +
  ".as-panel{right:0;left:0;bottom:0;width:100%;height:min(88vh,640px);height:min(88dvh,640px);border-radius:22px 22px 0 0;padding-bottom:env(safe-area-inset-bottom,0px)}}" +
  "@media (prefers-reduced-motion:reduce){.as-btn,.as-panel,.as-m,.as-opts{transition:none!important;animation:none!important}}";

  var LOGO = window.ASISTENTE_LOGO || "/img/logo-vila-v.svg";
  var ICO_CHAT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.9A8 8 0 1 1 21 12z"/><path d="M8.5 10.5h7M8.5 13.8h4.5"/></svg>';
  var ICO_X = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  var ICO_SEND = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"/></svg>';
  var ICO_WA = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z"/></svg>';

  /* ---------- montaje ---------- */
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  var raiz = document.createElement("div"); raiz.className = "as-raiz";
  raiz.innerHTML =
    '<button class="as-btn" type="button" aria-haspopup="dialog" aria-expanded="false"><span class="as-ico">' + ICO_CHAT + '</span><span class="as-dot" aria-hidden="true"></span><span class="as-txt">' + T.abrir + '<span class="as-txt-l">' + T.abrir2 + '</span></span></button>' +
    '<div class="as-tease" role="button" tabindex="0" hidden><b>' + T.tease1 + '</b>' + T.tease2 + '<button class="as-tx" type="button" aria-label="' + T.cerrarTease + '">' + ICO_X + '</button></div>' +
    '<section class="as-panel" role="dialog" aria-modal="false" aria-label="' + T.titulo + '" hidden>' +
      '<header class="as-head"><span class="as-av" aria-hidden="true"><img src="' + LOGO + '" alt="" width="40" height="40"></span><div><b>' + T.titulo + '</b><small>' + T.sub + '</small></div><button class="as-x" type="button" aria-label="' + T.cerrar + '">' + ICO_X + '</button></header>' +
      '<div class="as-log" aria-live="polite"></div>' +
      '<form class="as-form" autocomplete="off"><input type="text" name="q" maxlength="300" aria-label="' + T.escribe + '" placeholder="' + T.escribe + '"><button type="submit" aria-label="' + T.enviar + '">' + ICO_SEND + '</button></form>' +
      '<p class="as-pie">' + T.aviso + '</p>' +
    '</section>';
  document.body.appendChild(raiz);

  var btn = raiz.querySelector(".as-btn"), panel = raiz.querySelector(".as-panel"),
      log = raiz.querySelector(".as-log"), form = raiz.querySelector(".as-form"), input = form.querySelector("input");

  /* en móvil, por encima de la barra fija de WhatsApp/Llamar si la página la tiene */
  /* ...y también por encima de la etiqueta «Powered by Netlify», que Netlify pone abajo a la derecha
     y tapaba la burbuja (no deja pulsarla). */
  var mbar = document.querySelector(".mbar");
  function ajustar(){
    var h = (mbar && getComputedStyle(mbar).display !== "none") ? mbar.offsetHeight : 0;
    var nl = document.getElementById("nl-badge-frame");
    if(nl && getComputedStyle(nl).display !== "none") h = Math.max(h, nl.offsetHeight);
    raiz.style.setProperty("--as-bajo", h + "px");
  }
  ajustar(); addEventListener("resize", ajustar);
  try{
    var vigila = new MutationObserver(ajustar); vigila.observe(document.body, { childList:true });
    setTimeout(function(){ vigila.disconnect(); ajustar(); }, 15000);
  }catch(e){}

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
  /* Como en un chat de verdad: respuestas en mensajes cortos (una o dos ideas), con «escribiendo…»
     entre uno y otro y una pausa según lo largo que sea el texto. */
  function trocear(html){
    var tmp = document.createElement("div"); tmp.innerHTML = html;
    var trozos = [], actual = "", largo = 0;
    [].slice.call(tmp.children).forEach(function(el){
      var solo = el.classList.contains("as-aviso") || (el.tagName === "P" && el.children.length === 1 && el.firstElementChild.tagName === "B" && el.textContent === el.firstElementChild.textContent);
      var n = el.textContent.length;
      if(solo || (actual && largo >= 60 && largo + n > 260)){ if(actual) trocos(); }
      actual += el.outerHTML; largo += n;
      if(solo) trocos();
    });
    if(actual) trocos();
    function trocos(){ trozos.push(actual); actual = ""; largo = 0; }
    return trozos.length ? trozos : [html];
  }
  function hablar(html, despues, yaEscribiendo){
    var trozos = trocear(html), i = 0;
    (function siguiente(){
      var t = trozos[i++];
      var mostrar = function(){ burbuja(t, "bot"); bajar(); if(i < trozos.length) siguiente(); else if(despues) despues(); };
      if(i === 1 && yaEscribiendo) mostrar();
      else escribiendo(mostrar, Math.min(1400, 450 + t.replace(/<[^>]+>/g, "").length * 6));
    })();
  }
  function quitarOpciones(){ [].slice.call(log.querySelectorAll(".as-opts")).forEach(function(o){ o.remove(); }); }

  /* Las preguntas frecuentes van plegadas en un desplegable: así el saludo queda a la vista
     y el chat invita a escribir, no a leer una lista. Con «Otra pregunta» se abre ya desplegado. */
  function menu(abierto){
    var cont = document.createElement("div"); cont.className = "as-faq";
    var b = document.createElement("button"); b.type = "button"; b.className = "as-faq-b";
    b.innerHTML = T.faq + ' <span aria-hidden="true">▾</span>';
    var lista = document.createElement("div"); lista.className = "as-faq-l";
    TEMAS.forEach(function(t){ lista.appendChild(boton(t.q, function(){ elegir(t, true); })); });
    function poner(si){
      lista.hidden = !si; b.setAttribute("aria-expanded", si ? "true" : "false");
      cont.classList.toggle("as-faq-on", si);
    }
    b.addEventListener("click", function(){
      var si = lista.hidden; poner(si);
      if(si){ log.scrollTop += cont.getBoundingClientRect().top - log.getBoundingClientRect().top - 12; medir("asistente-frecuentes"); }
    });
    cont.appendChild(b); cont.appendChild(lista); poner(!!abierto);
    opciones([cont]);
  }
  var dicho = {};
  function sinRepetir(html){
    var tmp = document.createElement("div"); tmp.innerHTML = html;
    [].slice.call(tmp.children).forEach(function(el){
      var clave = el.classList.contains("as-estado") ? "estado" : el.textContent.replace(/\s+/g, " ").trim();
      if(el.hasAttribute("data-c")) return;
      if(dicho[clave]) el.remove(); else dicho[clave] = 1;
    });
    return tmp.innerHTML;
  }
  function textoDe(t, previo){
    var cuerpo = t.a, enlace = "", m = cuerpo.match(/(<p><a [^>]*>[^<]*<\/a><\/p>)$/);
    if(m && URGENTES[t.id]){ enlace = m[1]; cuerpo = cuerpo.slice(0, -enlace.length); }
    var clave = "cuerpo:" + cuerpo;
    if(dicho[clave]) return (previo || "") + C("<p>Como te comentaba, lo mejor es que lo vea alguien del equipo.</p>","<p>Com et deia, el millor és que ho vegi algú de l'equip.</p>");
    dicho[clave] = 1;
    var tmp = document.createElement("div"); tmp.innerHTML = cuerpo;
    var extras = sinRepetir((EMPATIA[t.id] ? "<p><b>" + EMPATIA[t.id] + "</b></p>" : "") + "<i data-c></i>" + (URGENTES[t.id] ? estadoAhora() : "") + enlace);
    [].slice.call(tmp.children).forEach(function(el){ dicho[el.textContent.replace(/\s+/g, " ").trim()] = 1; });
    return (previo || "") + extras.replace("<i data-c=\"\"></i>", cuerpo);
  }
  function responder(t, previo, yaEscribiendo){
    hablar(textoDe(t, previo), function(){
      var lista = [enlaceWa(t.tema)];
      if(t.llamar) lista.push(enlaceTel());
      lista.push(boton(T.otra, function(){ quitarOpciones(); menu(true); }));
      opciones(lista);
    }, yaEscribiendo);
    medir("asistente-" + t.id);
  }
  function elegir(t, escribirPregunta){
    quitarOpciones();
    if(escribirPregunta) burbuja(t.q, "yo");
    responder(t);
    bajar();
  }

  /* ---------- preguntas escritas: intenciones por orden de prioridad ----------
     Se busca la PRIMERA intención cuyo patrón encaja (no la que suma más palabras).
     Lo delicado va primero (hinchazón, medicación, dolor). Si nada encaja con claridad,
     el asistente lo dice y ofrece mandar la pregunta por WhatsApp: mejor eso que inventar. */
  function normal(s){
    var n = (" " + s + " ").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[¿?¡!.,;:()"«»]/g, " ").replace(/\s+/g, " ");
    for(var i = 0; i < 2; i++) n = n.replace(/ (q|k|ke|qe) /g, " que ").replace(/ (xq|pq|xk|porq) /g, " porque ").replace(/ x /g, " por ").replace(/ tb /g, " tambien ").replace(/ (porfa|xfa|plis|please) /g, " ");
    return n.replace(/(.)\1{2,}/g, "$1");
  }
  function tema(id){ for(var i = 0; i < TEMAS.length; i++) if(TEMAS[i].id === id) return TEMAS[i]; }
  var AVISO_GRAVE = C(
    "<p class=\"as-aviso\">Si la hinchazón crece deprisa, tienes fiebre alta o te cuesta tragar o respirar, no esperes: ve a urgencias de un hospital o llama al 112.</p>",
    "<p class=\"as-aviso\">Si la inflor creix de pressa, tens febre alta o et costa empassar o respirar, no esperis: ves a urgències d'un hospital o truca al 112.</p>");
  var URG = "<p><a href=\"/blog/urgencia-dental-hospitalet.html\">" + C("Qué hacer si te duele una muela","Què fer si et fa mal un queixal (en castellà)") + "</a></p>";

  var INTENCIONES = [
    { id:"despedida", re:/ (adios|adeu|hasta luego|hasta pronto|hasta manana|nos vemos|chao|chau|bye|fins aviat|fins dema|a reveure) /,
      fn:function(){ return { id:"despedida", a:C("<p>¡Hasta pronto! ","<p>Fins aviat! ") + DESPEDIDA_HORA[franja()] + C(" Aquí estaré si te surge cualquier duda.</p>"," Seré aquí si et sorgeix qualsevol dubte.</p>"), corto:true }; } },
    { id:"gracias", re:/( (gracias|grac|merci|moltes gracies|mil gracies|thanks|thank you) |^ (vale|ok|okay|perfecto|perfecte|genial|de acuerdo|d acord|entendido|entesos) $)/,
      fn:function(){ return { id:"gracias", a:C("<p>¡A ti! Ha sido un placer. ","<p>A tu! Ha estat un plaer. ") + DESPEDIDA_HORA[franja()] + C(" Si te surge otra duda, aquí estoy.</p>"," Si et sorgeix un altre dubte, sóc aquí.</p>"), corto:true }; } },
    { id:"hoy", re:/((puedo|se puede|podria|puc|es pot) (ir|venir|pasar|anar|venir-hi) (hoy|manana|ahora|esta tarde|ara|avui|dema))|(hueco|forat|hora para hoy|cita para hoy|cita (hoy|avui)|me podeis (ver|atender) (hoy|manana))/,
      a:C("<p>Para saber si hay hueco, lo más rápido es que nos llames o nos escribas por WhatsApp: en recepción miran la agenda al momento.</p><p>Si es por dolor, intentamos darte cita el mismo día o el siguiente.</p>",
          "<p>Per saber si hi ha forat, el més ràpid és que ens truquis o ens escriguis per WhatsApp: a recepció miren l'agenda al moment.</p><p>Si és per dolor, intentem donar-te cita el mateix dia o l'endemà.</p>"),
      tema:C("cita pronto","cita aviat"), llamar:true },
    { id:"duele-trat", re:/((duele|dolera|duelen|fa mal|fara mal|es doloros[a-z]*) (ponerse|poner|hacerse|hacer|quitar|quitarse|sacar|sacarse|treure|posar|fer)( |$))|(anestesia)|(dolera|va a doler|van a doler|me hara dano|fara mal|em fara mal|es doloros)/,
      a:C("<p>Es una duda muy normal. En la visita el doctor te explica cómo es el tratamiento paso a paso, qué notarás y cómo lo hacemos para que estés cómodo. Si quieres, pregúntanoslo antes por WhatsApp.</p>",
          "<p>És un dubte molt normal. A la visita el doctor t'explica com és el tractament pas a pas, què notaràs i com ho fem perquè estiguis còmode. Si vols, pregunta'ns-ho abans per WhatsApp.</p>"),
      tema:C("dudas sobre el tratamiento","dubtes sobre el tractament"), preguntar:true },
    { id:"implante-mal", re:/(implant.{0,40}(mueve|mou|duel|dolor|fa mal|suelt|solt|cay|caig|infla|hinch))|((mueve|mou|duel|fa mal|suelt|solt).{0,40}implant)/,
      a:C("<p>Un implante que se mueve o duele hay que revisarlo pronto, aunque te lo pusieran en otra clínica. Te buscamos hueco pronto.</p><p><a href=\"/blog/me-duele-o-se-mueve-un-implante.html\">Me duele o se mueve un implante</a></p>" + AVISO_GRAVE,
          "<p>Un implant que es mou o fa mal s'ha de revisar aviat, encara que te'l posessin en una altra clínica. Et busquem forat aviat.</p><p><a href=\"/blog/me-duele-o-se-mueve-un-implante.html\">Em fa mal o es mou un implant (en castellà)</a></p>" + AVISO_GRAVE),
      tema:C("implante","implant"), llamar:true },
    { id:"persona", re:/(hablar con (una persona|alguien|el doctor|la doctora|un humano|recepcion|el dentista)|persona real|eres (un |una )?(robot|bot|humano|persona|ia|maquina)|ets (un |una )?(robot|bot|huma|persona)|parlar amb (una persona|algu))/,
      a:C("<p>Soy un asistente automático: te ayudo con las dudas más habituales.</p><p>Si prefieres hablar con una persona del equipo, escríbenos por WhatsApp o llámanos y te atienden en horario de clínica.</p>",
          "<p>Sóc un assistent automàtic: t'ajudo amb els dubtes més habituals.</p><p>Si prefereixes parlar amb una persona de l'equip, escriu-nos per WhatsApp o truca'ns i t'atenen en horari de clínica.</p>"),
      tema:C("hablar con una persona","parlar amb una persona"), llamar:true },
    { id:"post-trat", re:/((me (hicieron|han hecho|hice|pusieron|han puesto|sacaron|han sacado|quitaron|han quitado|empastaron|rebajaron|dieron)|despues de|desde (el|la|que me)|tras (el|la)|em van (fer|posar|treure)|m han (fet|posat|tret)|despres de).{0,40}(empaste|relleno|endodon|conducto|corona|funda|extracc|muela|queixal|diente|dent |implante|implant|ferula|limpieza|neteja|ortodon|bracket|puente))/,
      a:C("<p>Sin verte no podemos decirte si lo que notas es lo esperable en tu caso, y no queremos tranquilizarte ni asustarte sin motivo.</p><p>Lo mejor es que te lo miremos, tanto si te lo hicimos nosotros como si fue en otra clínica. Y si las molestias van a más, hay hinchazón o fiebre, no lo dejes pasar.</p><p><a href=\"/blog/me-duele-una-corona-o-un-empaste-reciente.html\">Molestias después de un empaste o una corona</a></p>",
          "<p>Sense veure't no et podem dir si el que notes és l'esperable en el teu cas, i no et volem tranquil·litzar ni espantar sense motiu.</p><p>El millor és que t'ho mirem, tant si t'ho vam fer nosaltres com si va ser en una altra clínica. I si les molèsties van a més, hi ha inflor o febre, no ho deixis córrer.</p>"),
      tema:C("molestias después de un tratamiento","molèsties després d'un tractament"), llamar:true },
    { id:"esperar", re:/(puedo esperar|aguantar hasta|esperar (al|a la|hasta)|ya no (me )?duele|se me ha (pasado|quitado|calmado)|se (quita|pasa|cura) solo|puc esperar|ja no em fa mal|s ha passat)/,
      a:C("<p>Depende de lo que notes. Si hay hinchazón, fiebre o un dolor fuerte que no se calma, no esperes.</p><p>Si se ha roto un trozo y no duele, no suele ser una urgencia de noche, pero pide cita en pocos días para que no vaya a más.</p><p>Y ojo: que el dolor se calme no siempre quiere decir que el problema se haya resuelto. Mejor que te lo miremos.</p>",
          "<p>Depèn del que notis. Si hi ha inflor, febre o un dolor fort que no es calma, no esperis.</p><p>Si s'ha trencat un tros i no fa mal, no sol ser una urgència de nit, però demana cita en pocs dies perquè no vagi a més.</p><p>I compte: que el dolor es calmi no sempre vol dir que el problema s'hagi resolt. Millor que t'ho mirem.</p>"),
      tema:C("¿puedo esperar?","puc esperar?"), llamar:true },
    { id:"grave", re:/(hinch|inflad|inflor|infla |flemon|fiebre|febre|no puedo (respirar|tragar)|me cuesta (respirar|tragar)|no puc (respirar|empassar)|em costa (respirar|empassar)|golpe|cop a la boca|accident)/,
      a:C(
        "<p><b>Llámanos cuanto antes</b> al " + TEL_TXT + ": la hinchazón o un golpe necesitan que te vea un dentista pronto. Intentamos darte cita el mismo día.</p>" + AVISO_GRAVE,
        "<p><b>Truca'ns com més aviat millor</b> al " + TEL_TXT + ": la inflor o un cop necessiten que et vegi un dentista aviat. Intentem donar-te cita el mateix dia.</p>" + AVISO_GRAVE),
      tema:C("urgencia","urgència"), llamar:true },
    { id:"salud", re:/(embaraz|embarassad|lactancia|diabet|anticoagul|sintrom|adiro|alergi|alergic|hipertens|tension alta|marcapasos|enfermedad|malaltia|quimio|bifosfon|tomo |estoy tomando|prenc )/,
      a:C("<p>Cuéntanoslo al pedir cita y en la visita: el doctor lo tiene en cuenta antes de cualquier tratamiento. Trae la <b>lista de los medicamentos</b> que tomas.</p><p>No dejes ni cambies ninguna medicación por tu cuenta: eso siempre con tu médico.</p>",
          "<p>Explica'ns-ho en demanar cita i a la visita: el doctor ho té en compte abans de qualsevol tractament. Porta la <b>llista dels medicaments</b> que prens.</p><p>No deixis ni canviïs cap medicació pel teu compte: això sempre amb el teu metge.</p>"),
      tema:C("salud","salut"), preguntar:true },
    { id:"medicacion", re:/(tomar|tornar|tomo |me tomo|prendre|prenc|que (me )?(puedo|puc) (hacer|fer) (para|per) el dolor|algo para el dolor|alguna cosa per al dolor|pastill|ibuprof|paracetamol|nolotil|enantyum|dexketo|aspirin|antibiot|amoxicil|analgesic|calmante|antiinflam|medicament|medicina|farmac|dosis)/,
      a:C(
        "<p>Por aquí no podemos decirte qué medicamento tomar: depende de tu salud, de tus alergias y de lo que ya tomes.</p><p>Si tomas algún analgésico habitualmente y sabes que te sienta bien, puedes tomarlo según su prospecto. Si tienes dudas, <b>pregunta en la farmacia</b>. No tomes antibióticos por tu cuenta ni pongas aspirinas sobre la encía.</p><p>Lo importante es quitar la causa del dolor: intentamos darte cita el mismo día o el siguiente.</p>" + AVISO_GRAVE,
        "<p>Per aquí no et podem dir quin medicament prendre: depèn de la teva salut, de les teves al·lèrgies i del que ja prenguis.</p><p>Si prens algun analgèsic habitualment i saps que et va bé, pots prendre'l segons el prospecte. Si tens dubtes, <b>pregunta a la farmàcia</b>. No prenguis antibiòtics pel teu compte ni posis aspirines sobre la geniva.</p><p>El més important és treure la causa del dolor: intentem donar-te cita el mateix dia o l'endemà.</p>" + AVISO_GRAVE),
      tema:C("dolor","dolor"), llamar:true },
    { id:"aparato", re:/((bracket|braquet|alambre|arco|filferro|ortodon|aparato fijo|aparell fix).{0,40}(cay|cai|caig|despeg|desenganx|solt|suelt|rot|romp|trenc|pinch|punx|clav|perd|mueve|mou|molest|fa mal|duel))|((cay|cai|caig|despeg|desenganx|solt|suelt|rot|romp|trenc|pinch|punx|clav|perd|mueve|mou|molest|fa mal|duel).{0,40}(bracket|braquet|alambre|arco|filferro))/,
      a:C("<p>No suele ser una urgencia, pero conviene arreglarlo pronto para que la ortodoncia siga avanzando.</p><p>Si se te ha caído un bracket, guárdalo y tráelo. Si un alambre te pincha, puedes taparlo con cera de ortodoncia (la venden en farmacias) hasta que te veamos.</p><p>La ortodoncia la lleva el <b>Dr. Eduard Vilà</b>, y también te ayudamos si la empezaste en otra clínica.</p>",
          "<p>No sol ser una urgència, però convé arreglar-ho aviat perquè l'ortodòncia continuï avançant.</p><p>Si t'ha caigut un bracket, guarda'l i porta'l. Si un filferro et punxa, el pots tapar amb cera d'ortodòncia (la venen a les farmàcies) fins que et vegem.</p><p>L'ortodòncia la porta el <b>Dr. Eduard Vilà</b>, i també t'ajudem si la vas començar en una altra clínica.</p>"),
      tema:C("ortodoncia: bracket o alambre","ortodòncia: bracket o filferro") },
    { id:"aparato-quitar", re:/((retenedor|retenidor|ferula|alinead|invisalign|aparato|aparell|placa).{0,40}(cay|cai|caig|despeg|desenganx|solt|suelt|rot|romp|trenc|pinch|punx|clav|perd|mueve|mou|molest|fa mal|duel))|((cay|cai|caig|despeg|desenganx|solt|suelt|rot|romp|trenc|pinch|punx|clav|perd|mueve|mou|molest|fa mal|duel).{0,40}(retenedor|retenidor|ferula|alinead|invisalign|aparato|aparell|placa))/,
      a:C("<p>Tranquilo, tiene arreglo. Si se ha roto, guárdalo igualmente y tráelo.</p><p>Conviene que te veamos pronto para que los dientes no se muevan y no pierdas lo avanzado: dinos qué ha pasado al pedir cita y te buscamos hueco.</p>",
          "<p>Tranquil, té arreglo. Si s'ha trencat, guarda'l igualment i porta'l.</p><p>Convé que et vegem aviat perquè les dents no es moguin i no perdis el que has avançat: digues-nos què ha passat en demanar cita i et busquem forat.</p>"),
      tema:C("ortodoncia: retenedor o alineador","ortodòncia: retenidor o alineador") },
    { id:"roto", re:/(roto|rota|se me (ha )?(cayo|caido|roto|rompio|partio) (un |una |el |la )?(trozo|trocito|cacho|pedazo|diente|muela|empaste|corona)|trozo de (diente|muela)|trocito|partid|trencad|se me ha (caido|salido|roto|soltado)|se m ha (caigut|trencat)|caido|caigut|suelt|corona .*(cay|caig)|empaste .*(cay|caig))/,
      a:C(
        "<p>Te buscamos hueco pronto. Si se te ha caído una corona o un trozo, guárdalo y tráelo; no lo pegues con pegamentos de casa.</p><p>Si se te ha salido un diente entero por un golpe, no esperes: cuanto antes llegues, mejor.</p>" + URG,
        "<p>Et busquem forat aviat. Si t'ha caigut una corona o un tros, guarda'l i porta'l; no l'enganxis amb coles de casa.</p><p>Si t'ha sortit una dent sencera per un cop, no esperis: com més aviat arribis, millor.</p>" + URG),
      tema:C("diente roto","dent trencada"), llamar:true },
    { id:"encias", re:/(sangr|sagn|encia|geniva|periodon|piorrea|se me mueve|se mou|mal aliento|mal ale|halitos)/,
      a:C("<p>Conviene que te lo mire el dentista o la higienista: así sabemos de dónde viene y qué necesitas.</p><p>Si además tienes dolor fuerte o hinchazón, dínoslo al pedir cita y te buscamos hueco antes.</p>",
          "<p>Convé que t'ho miri el dentista o la higienista: així sabem d'on ve i què necessites.</p><p>Si a més tens dolor fort o inflor, digues-nos-ho en demanar cita i et busquem forat abans.</p>"),
      tema:C("encías","genives") },
    { id:"dolor", re:/(urgen|duel|doler|dolor|fa mal|fan mal|molest|sensib|muela del juicio|queixal del seny|punzad)/,
      a:C(
        "<p>Intentamos darte cita el mismo día o el siguiente para quitarte el dolor.</p>" + AVISO_GRAVE + URG,
        "<p>Intentem donar-te cita el mateix dia o l'endemà per treure't el dolor.</p>" + AVISO_GRAVE + URG),
      tema:C("dolor","dolor"), llamar:true },
    { id:"juicio", re:/(muela del juicio|muelas del juicio|cordal|queixal del seny|queixals del seny)/,
      a:C("<p>No siempre hay que sacarlas: depende de cómo estén y de si dan problemas, y eso se ve en la exploración y con una radiografía.</p><p>Si quieres, te las miramos y te explicamos con calma qué conviene en tu caso.</p>",
          "<p>No sempre cal treure'ls: depèn de com estiguin i de si donen problemes, i això es veu a l'exploració i amb una radiografia.</p><p>Si vols, te'ls mirem i t'expliquem amb calma què convé en el teu cas.</p>"),
      tema:C("muela del juicio","queixal del seny") },
    { id:"gestion-cita", re:/((cambiar|anular|cancelar|mover|aplazar|retrasar|adelantar|canviar|anul|cancel|ajornar).{0,25}cita)|(cita.{0,40}(cambiar|cambiarla|anular|anularla|cancelar|cancelarla|mover|moverla|canviar|anul))|(llego tarde|arribo tard)/,
      a:C("<p>Eso te lo gestiona recepción: con el botón de abajo le llega tu mensaje por WhatsApp.</p>",
          "<p>Això t'ho gestiona recepció: amb el botó de sota li arriba el teu missatge per WhatsApp.</p>"),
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
      a:C("<p><b>Sí.</b> El área infantil la lleva el <b>Dr. Eduard Vilà</b>. Cuando quieras, te damos cita para tu hijo o hija.</p>",
          "<p><b>Sí.</b> L'àrea infantil la porta el <b>Dr. Eduard Vilà</b>. Quan vulguis, et donem cita per al teu fill o filla.</p>"),
      tema:C("niños","nens") },
    { id:"sacar", re:/(sacar|extraer|extracc|arrancar|treure|extreure)/,
      a:C("<p>Antes de sacar un diente vale la pena saber si se puede salvar. En la visita lo revisamos y te explicamos las opciones con calma.</p><p><a href=\"" + CASOS + "sacar-un-diente.html\">Me quieren sacar un diente</a></p>",
          "<p>Abans de treure una dent val la pena saber si es pot salvar. A la visita ho revisem i t'expliquem les opcions amb calma.</p><p><a href=\"" + CASOS + "treure-una-dent.html\">Em volen treure una dent</a></p>"),
      tema:C("sacar un diente","treure una dent") },
    { id:"miedo", re:/(miedo|panico|nervios|ansiedad|fobia|por al dentista|tinc por|em fa por|angoixa|verguenza|vergonya|hace (mucho|anos|muchos anos) que no (voy|vengo|me miro)|fa anys que no|boca (fatal|destrozada|hecha polvo))/,
      a:C("<p>Nadie te va a juzgar, aunque lleves años sin ir: estamos acostumbrados y lo importante es que has dado el paso.</p><p>Puedes venir primero solo a hablar, sin hacer nada ese día. Te explicamos qué vemos, vamos a tu ritmo, puedes pedir parar cuando lo necesites y <b>tú decides</b>.</p><p>Dínoslo al pedir cita y lo tendremos en cuenta.</p>",
          "<p>Ningú no et jutjarà, encara que faci anys que no hi vas: hi estem acostumats i l'important és que has fet el pas.</p><p>Pots venir primer només a parlar, sense fer res aquell dia. T'expliquem què veiem, anem al teu ritme, pots demanar parar quan ho necessitis i <b>tu decideixes</b>.</p><p>Digues-nos-ho en demanar cita i ho tindrem en compte.</p>"),
      tema:C("miedo al dentista","por al dentista") },
    { id:"como", re:/(como funciona|com funciona|en que consiste|en que consisteix|segunda opinion|segona opinio)/, tema:"como" },
    { id:"es-normal", re:/( es normal | es normal$| sera normal| es grave| es malo| es preocupante| es normal que| es greu| es dolent)/,
      a:C("<p>Es una pregunta muy habitual, pero la respuesta depende de cada caso y sin verte no podemos saberlo.</p><p>Cuéntanos lo que notas y te decimos si conviene que vengas pronto.</p>",
          "<p>És una pregunta molt habitual, però la resposta depèn de cada cas i sense veure't no ho podem saber.</p><p>Explica'ns el que notes i et diem si convé que vinguis aviat.</p>"),
      tema:C("¿es normal?","és normal?"), preguntar:true },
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
    var g = m[1], eco, ini = n.slice(0, 40);
    var mas = ini.match(/(buenas noches|buenas tardes|buenos dias|buen dia|bon dia|bona tarda|bona nit)/); if(mas) g = mas[1];
    if(/buenos dias|buen dia/.test(g)) eco = "¡Buenos días!";
    else if(/buenas tardes/.test(g)) eco = "¡Buenas tardes!";
    else if(/buenas noches/.test(g)) eco = "¡Buenas noches!";
    else if(g === "bon dia") eco = "Bon dia!";
    else if(g === "bona tarda") eco = "Bona tarda!";
    else if(g === "bona nit") eco = "Bona nit!";
    else if(g === "buenas") eco = "¡Buenas!";
    else eco = C("¡Hola!","Hola!");
    var corte = mas ? Math.max(m[0].length, n.indexOf(mas[1]) + mas[1].length + 1) : m[0].length;
    var resto = n.slice(corte).replace(/^ *(como estas|que tal|com estas|com va)/, "");
    return { eco:eco, resto:resto, comoEstas:/(como estas|que tal|com estas|com va)/.test(n.slice(0, m[0].length + 14)) };
  }
  function enlacePregunta(q){
    var msg = C("Hola, os he encontrado en la web de segunda opinión (asistente · " + pagina + "). Mi pregunta: ", "Hola, us he trobat al web de segona opinió (assistent · " + pagina + "). La meva pregunta: ") + q;
    return enlaceWa(null, T.enviarWa, "whatsapp-asistente-pregunta", "https://wa.me/34" + TEL + "?text=" + encodeURIComponent(msg));
  }

  var fallos = 0;
  form.addEventListener("submit", function(ev){
    ev.preventDefault();
    var q = input.value.trim(); if(!q) return;
    input.value = ""; quitarOpciones(); burbuja(q, "yo"); bajar();
    var sal = saludoDe(q), resto = sal ? sal.resto : q;
    var t = resto.replace(/[\s¿?¡!.,;:]+/g, "") ? buscar(resto) : null;
    var previo = sal ? "<p>" + sal.eco + (sal.comoEstas ? C(" Muy bien, gracias por preguntar.", " Molt bé, gràcies per preguntar.") : "") + "</p>" : "";
    var otra = function(){ return boton(T.otra, function(){ quitarOpciones(); menu(true); }); };
    if(sal && !t && !resto.replace(/[\s¿?¡!.,;:]+/g, "")){
      hablar(previo.replace("</p>", (sal && sal.comoEstas) ? "</p>" : C(" Gracias por escribirnos.</p>"," Gràcies per escriure'ns.</p>")) + C("<p>¿En qué te puedo ayudar? Escríbeme tu duda con tus palabras.</p>","<p>En què et puc ajudar? Escriu-me el teu dubte amb les teves paraules.</p>"), menu);
      medir("asistente-saludo"); return;
    }
    if(t){ fallos = 0; }
    if(t && t.corto){
      hablar(previo + t.a, function(){ opciones([enlaceWa(null), otra()]); });
      medir("asistente-" + t.id);
    }
    else if(t && t.preguntar){
      hablar(textoDe(t, previo), function(){ opciones([enlacePregunta(q), otra()]); });
      medir("asistente-" + t.id);
    }
    else if(t){ responder(t, previo); }
    else{
      fallos++;
      var nolo = fallos === 1 ? T.nolose : T.nolose2;
      hablar(previo + "<p>" + nolo + "</p>", function(){ opciones(fallos === 1 ? [enlacePregunta(q), otra()] : [enlacePregunta(q), enlaceTel(), otra()]); });
      medir("asistente-sin-respuesta");
    }
  });

  var empezado = false;
  function abrir(){
    panel.hidden = false;
    requestAnimationFrame(function(){ raiz.classList.add("as-abierto"); });
    btn.setAttribute("aria-expanded", "true");
    marcarVisto();
    if(!empezado){ empezado = true; hablar("<p>" + SALUDO_HORA[franja()] + T.hola + "</p>", function(){ menu(); log.scrollTop = 0; }, true); medir("asistente-abrir"); }
    setTimeout(function(){ if(matchMedia("(min-width:621px)").matches) input.focus(); }, 250);
  }
  function cerrar(){
    raiz.classList.remove("as-abierto"); btn.setAttribute("aria-expanded", "false");
    setTimeout(function(){ if(!raiz.classList.contains("as-abierto")) panel.hidden = true; }, 240);
    btn.focus();
  }
  /* mensaje de bienvenida junto a la burbuja, para que se vea; si lo cierran no vuelve en esta visita */
  var tease = raiz.querySelector(".as-tease");
  function guardado(){ try{ return sessionStorage.getItem("as-visto") === "1"; }catch(e){ return false; } }
  function marcarVisto(){ raiz.classList.add("as-visto"); tease.hidden = true; try{ sessionStorage.setItem("as-visto","1"); }catch(e){} }
  if(guardado()) raiz.classList.add("as-visto");
  else setTimeout(function(){ if(!empezado && !guardado()) tease.hidden = false; }, 3500);
  tease.addEventListener("click", function(ev){ if(ev.target.closest(".as-tx")){ ev.stopPropagation(); marcarVisto(); return; } abrir(); });
  tease.addEventListener("keydown", function(ev){ if(ev.target === tease && (ev.key === "Enter" || ev.key === " ")){ ev.preventDefault(); abrir(); } });
  btn.addEventListener("click", abrir);
  raiz.querySelector(".as-x").addEventListener("click", cerrar);
  document.addEventListener("keydown", function(ev){ if(ev.key === "Escape" && raiz.classList.contains("as-abierto")) cerrar(); });

  /* el asistente está escrito para la prueba; se puede abrir directo con #asistente */
  if(location.hash === "#asistente") abrir();
})();
