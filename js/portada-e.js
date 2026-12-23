(function(){
  var d=document, root=d.documentElement, CA=(root.lang||'').indexOf('ca')===0;
  var TX=CA?{op:'Obert',cl:'Tancat',eo:'Ara som oberts: et responem de seguida.',ec:'Ara som tancats. Escriu-nos i et responem quan obrim.',menu:'Menú'}:{op:'Abierto',cl:'Cerrado',eo:'Ahora estamos abiertos: te contestamos enseguida.',ec:'Ahora estamos cerrados. Escríbenos y te contestamos al abrir.',menu:'Menú'};
  requestAnimationFrame(function(){ d.body.classList.add('go'); });

  // Reloj y estado abierto/cerrado (hora de Madrid; lunes a viernes 9-13 y 16-20)
  var clock=d.getElementById('clock'), estado=d.getElementById('estado');
  function tick(){
    var p={}; new Intl.DateTimeFormat('es-ES',{timeZone:'Europe/Madrid',hour:'2-digit',minute:'2-digit',weekday:'short',hourCycle:'h23'}).formatToParts(new Date()).forEach(function(x){p[x.type]=x.value;});
    var h=+p.hour, m=+p.minute, wd=p.weekday.replace('.','').toLowerCase(), t=h*60+m;
    var lab=['sáb','dom'].indexOf(wd)<0 && ((t>=540&&t<780)||(t>=960&&t<1200));
    clock.textContent=''; clock.append("L'Hospitalet ");
    var b=d.createElement('b'); b.textContent=p.hour+':'+p.minute; clock.append(b);
    var s=d.createElement('span'); s.className='st'+(lab?' on':''); s.textContent=lab?TX.op:TX.cl; clock.append(s);
    if(estado) estado.textContent=lab?TX.eo:TX.ec;
  }
  tick(); setInterval(tick,20000);

  // Menú
  var mb=d.getElementById('menu-b'), menu=d.getElementById('menu');
  var fb=d.createElement('button'); fb.className='fixb'; fb.setAttribute('aria-label','Menú'); fb.innerHTML='<i></i><i></i>'; d.body.append(fb);
  function toggle(){ var o=menu.classList.toggle('open'); mb.setAttribute('aria-expanded',o); }
  mb.addEventListener('click',toggle); fb.addEventListener('click',toggle);
  menu.addEventListener('click',function(e){ if(e.target.tagName==='A'){ menu.classList.remove('open'); mb.setAttribute('aria-expanded',false);} });

  // Apariciones y contadores
  var io=new IntersectionObserver(function(es){ es.forEach(function(e){ if(!e.isIntersecting) return; e.target.classList.add('in'); io.unobserve(e.target);
    var n=e.target.querySelector('.n'); if(n) count(n); }); },{threshold:.2});
  d.querySelectorAll('.rv').forEach(function(el){ io.observe(el); });
  function count(n){ var to=+n.dataset.to, dec=+(n.dataset.dec||0), pre=n.dataset.pre||'', t0=performance.now(), dur=1400;
    (function f(t){ var k=Math.min(1,(t-t0)/dur), v=to*(1-Math.pow(1-k,3)); n.textContent=pre+(dec?v.toFixed(dec).replace('.',','):Math.round(v)); if(k<1) requestAnimationFrame(f); })(t0); }

  // Pasos y equipo: al pasar o tocar cambia la foto
  function chooser(list, img){ var items=list.querySelectorAll('li');
    items.forEach(function(li){ function on(){ items.forEach(function(x){x.classList.toggle('on',x===li);}); if(img.getAttribute('src')!==li.dataset.img){ img.style.opacity=0; setTimeout(function(){ img.src=li.dataset.img; img.style.opacity=1; },180);} }
      li.addEventListener('mouseenter',on); li.addEventListener('click',on); }); }
  chooser(d.getElementById('steps'), d.getElementById('how-img'));
  chooser(d.getElementById('tlist'), d.getElementById('tmini'));

  // Parallax suave
  var mq=d.querySelector('.mq-grid'), big=d.querySelector('.big'), bigImg=d.querySelector('.big-img');
  var still=matchMedia('(prefers-reduced-motion:reduce)').matches;
  function onScroll(){ var y=scrollY, vh=innerHeight;
    d.body.classList.toggle('scrolled', y>200);
    if(still) return;
    if(mq){ var r=mq.getBoundingClientRect(); mq.style.setProperty('--p', Math.max(0,Math.min(1400,vh-r.top))); }
    if(big){ var rb=big.getBoundingClientRect(); bigImg.style.setProperty('--p', Math.max(-50,Math.min(50,(rb.top+rb.height/2-vh/2)*-.08)).toFixed(1)); }
  }
  addEventListener('scroll',onScroll,{passive:true}); onScroll();
})();
