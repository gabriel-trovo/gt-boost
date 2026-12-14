/* GT Boost — main.js (sem dependências) */
(function () {
  'use strict';

  var WHATSAPP = '5500000000000'; // número comercial (centralizado aqui)
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- Entrada da página ---------- */
  requestAnimationFrame(function () { document.documentElement.classList.add('is-loaded'); });

  var ano = $('#ano'); if (ano) ano.textContent = new Date().getFullYear();

  /* ---------- Header e menu ---------- */
  var top = $('#topo');
  var menuBtn = $('.menu-btn');
  var menu = $('#menu');
  function closeMenu() { menu.classList.remove('is-open'); menuBtn.setAttribute('aria-expanded', 'false'); menuBtn.setAttribute('aria-label', 'Abrir menu'); }
  menuBtn.addEventListener('click', function () {
    var open = menuBtn.getAttribute('aria-expanded') !== 'true';
    menu.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  });
  $$('#menu a').forEach(function (a) { a.addEventListener('click', closeMenu); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });

  /* ---------- Hero: o site se monta com o scroll ---------- */
  var hero = $('#hero');
  var ticking = false;
  var heroP = 0;
  var bar = $('.scrollbar');
  var badge = $('.spin-badge');
  var kin = $('.kinetic');
  var kinRows = $$('.kinetic__row');
  function heroFrame() {
    ticking = false;
    var y = window.scrollY;
    var vh = window.innerHeight;
    top.classList.toggle('is-scrolled', y > 20);
    var max = document.documentElement.scrollHeight - vh;
    if (bar) bar.style.setProperty('--sp', max > 0 ? (y / max).toFixed(4) : 0);
    if (reduce) return;
    if (badge) badge.style.setProperty('--rot', (y * 0.18).toFixed(1));
    if (kin) {
      var r = kin.getBoundingClientRect();
      if (r.bottom > 0 && r.top < vh) {
        var t = (vh - r.top) / (vh + r.height); // 0 → 1 enquanto a faixa cruza a tela
        kinRows.forEach(function (row) {
          var dir = +row.getAttribute('data-dir');
          var span = Math.min(900, window.innerWidth * 0.7);
          var x = dir < 0 ? -120 - t * span : -span - 120 + t * span;
          row.style.setProperty('--kx', x.toFixed(1) + 'px');
          row.style.setProperty('--kr', (t * 360).toFixed(1));
        });
      }
    }
    if (reduce || !hero) return;
    var mobile = window.innerWidth <= 960;
    var range = mobile ? window.innerHeight * 0.35 : Math.max(hero.offsetHeight - window.innerHeight, 1);
    var p = Math.min(1, Math.max(0, y / range));
    heroP = p;
    hero.style.setProperty('--p', p.toFixed(4));
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(heroFrame); } }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });

  // escala do modelo 3D acompanha a largura disponível
  var wrap = $('.model-wrap');
  function fit() { if (wrap) wrap.style.setProperty('--scale', (Math.min(1, wrap.clientWidth / 600) * (window.innerWidth <= 960 ? 0.84 : 1)).toFixed(3)); }
  if (wrap && 'ResizeObserver' in window) new ResizeObserver(fit).observe(wrap);
  fit();
  heroFrame();

  if (!reduce && hero && window.matchMedia('(pointer: fine)').matches) {
    var mx = 0, my = 0, tx = 0, ty = 0, raf = null;
    hero.addEventListener('pointermove', function (e) {
      tx = (e.clientX / window.innerWidth) * 2 - 1;
      ty = (e.clientY / window.innerHeight) * 2 - 1;
      if (!raf) raf = requestAnimationFrame(tilt);
    });
    function tilt() {
      mx += (tx - mx) * 0.12; my += (ty - my) * 0.12;
      hero.style.setProperty('--mx', mx.toFixed(3));
      hero.style.setProperty('--my', my.toFixed(3));
      raf = (Math.abs(tx - mx) > 0.002 || Math.abs(ty - my) > 0.002) ? requestAnimationFrame(tilt) : null;
    }
  }

  /* ---------- Etapas (tabs acessíveis) ---------- */
  var tabs = $$('.step-btn');
  function selectTab(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      $('#' + t.getAttribute('aria-controls')).hidden = !on;
    });
    if (focus) tab.focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { selectTab(t); });
    t.addEventListener('keydown', function (e) {
      var k = e.key, n = null;
      if (k === 'ArrowDown' || k === 'ArrowRight') n = tabs[(i + 1) % tabs.length];
      if (k === 'ArrowUp' || k === 'ArrowLeft') n = tabs[(i - 1 + tabs.length) % tabs.length];
      if (k === 'Home') n = tabs[0];
      if (k === 'End') n = tabs[tabs.length - 1];
      if (n) { e.preventDefault(); selectTab(n, true); }
    });
  });

  /* ---------- Portfólio: filtro e dispositivo ---------- */
  var works = $('#works');
  $$('[data-filter]').forEach(function (b) {
    b.addEventListener('click', function () {
      var f = b.getAttribute('data-filter');
      $$('[data-filter]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      $$('.work', works).forEach(function (w) { w.hidden = !(f === 'todos' || w.getAttribute('data-seg') === f); });
    });
  });
  $$('.devices [data-device]').forEach(function (b) {
    b.addEventListener('click', function () {
      $$('.devices [data-device]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      works.setAttribute('data-device', b.getAttribute('data-device'));
    });
  });

  /* ---------- Painel SEO ilustrativo ---------- */
  var series = { // dados fictícios, apenas para ilustrar o relatório
    trafego: [196, 186, 170, 150, 120, 92],
    palavras: [200, 178, 166, 132, 118, 70],
    conversoes: [204, 198, 182, 176, 150, 128]
  };
  var xs = [40, 134, 228, 322, 416, 510];
  function draw(key) {
    var pts = series[key].map(function (y, i) { return xs[i] + ' ' + y; });
    var line = 'M' + pts.join(' L');
    $('#chartLine').setAttribute('d', line);
    $('#chartArea').setAttribute('d', line + ' L510 210 L40 210 Z');
  }
  $$('[data-metric]').forEach(function (b) {
    b.addEventListener('click', function () {
      $$('[data-metric]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      draw(b.getAttribute('data-metric'));
    });
  });

  /* ---------- Consulta de domínio (RDAP público do Registro.br) ---------- */
  var dform = $('#domainForm'), dres = $('#domainResult'), dname = $('#dname'), dext = $('#dext');
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function normalize(v) {
    return v.toLowerCase().trim()
      .replace(/^https?:\/\//, '').replace(/^www\./, '')
      .replace(/\.(com|net|adv|med|odo|eng|arq|ind)\.br.*$/, '')
      .replace(/\s+/g, '');
  }
  function validLabel(v) {
    // regras do Registro.br: 2 a 26 caracteres, letras (incluindo acentuadas), números e hífen; sem hífen no início/fim; não só números
    return /^[a-z0-9àáâãçéêíóôõúü](?:[a-z0-9àáâãçéêíóôõúü-]{0,24}[a-z0-9àáâãçéêíóôõúü])?$/.test(v) && v.length >= 2 && !/^\d+$/.test(v) && v.indexOf('--') === -1;
  }
  function box(cls, title, text, actions) {
    dres.innerHTML = '<div class="box ' + cls + '"><b>' + title + '</b><p>' + text + '</p>' + (actions ? '<div class="row">' + actions + '</div>' : '') + '</div>';
  }
  var regLink = '<a class="btn btn--sm" href="https://registro.br/" target="_blank" rel="noopener">Abrir o Registro.br</a>';
  var helpLink = function (d) { return '<a class="btn btn--sm btn--ghost" href="https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent('Olá! Quero ajuda com o domínio ' + d + ' e um site profissional.') + '" target="_blank" rel="noopener">Pedir ajuda</a>'; };

  if (dform) dform.addEventListener('submit', function (e) {
    e.preventDefault();
    var label = normalize(dname.value);
    dname.value = label;
    if (!validLabel(label)) {
      box('taken', 'Esse nome não pode ser usado', 'Use de 2 a 26 caracteres: letras, números e hífen, sem começar ou terminar com hífen.');
      dname.focus();
      return;
    }
    var domain = label + dext.value;
    var safe = esc(domain);
    box('', 'Consultando ' + safe + '…', 'Buscando nos dados públicos do Registro.br.');
    var ctrl = 'AbortController' in window ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 8000);
    fetch('https://rdap.registro.br/domain/' + encodeURIComponent(domain), { headers: { Accept: 'application/rdap+json' }, signal: ctrl ? ctrl.signal : undefined })
      .then(function (r) {
        clearTimeout(timer);
        if (r.status === 404) {
          box('ok', safe + ' parece disponível', 'Não encontramos registro para esse nome. Registre no Registro.br, no seu CPF ou CNPJ, antes que outra pessoa registre.', regLink + helpLink(domain));
        } else if (r.ok) {
          box('taken', safe + ' já está registrado', 'Tente uma variação: acrescente sua cidade, sua especialidade ou outra extensão.', helpLink(domain));
        } else {
          throw new Error('status ' + r.status);
        }
      })
      .catch(function () {
        clearTimeout(timer);
        box('', 'Não foi possível consultar agora', 'O serviço de consulta não respondeu. Verifique ' + safe + ' diretamente no Registro.br.', regLink + helpLink(domain));
      });
  });

  /* ---------- Configurador → WhatsApp ---------- */
  var builder = $('#builder'), summary = $('#summary'), range = $('#paginas'), out = $('#pagOut');
  function readBuilder() {
    var fd = new FormData(builder);
    return {
      tipo: fd.get('tipo'),
      segmento: fd.get('segmento') || 'não informado',
      plano: fd.get('plano') || 'quero uma recomendação',
      paginas: fd.get('paginas'),
      extras: fd.getAll('extra'),
      nome: (fd.get('nome') || '').trim(),
      empresa: (fd.get('empresa') || '').trim()
    };
  }
  function message(d) {
    var l = ['Olá, GT Boost! Quero iniciar meu projeto.', ''];
    if (d.nome) l.push('Nome: ' + d.nome);
    if (d.empresa) l.push('Empresa: ' + d.empresa);
    l.push('Tipo de site: ' + d.tipo);
    l.push('Segmento: ' + d.segmento);
    l.push('Páginas: ' + d.paginas);
    l.push('Plano: ' + d.plano);
    l.push('Também preciso de: ' + (d.extras.length ? d.extras.join(', ') : 'nada além do site'));
    return l.join('\n');
  }
  function update() {
    out.textContent = range.value + (range.value === '15' ? '+' : '');
    var d = readBuilder();
    summary.textContent = message(d);
    renderLive(d);
  }
  if (builder) {
    builder.addEventListener('input', update);
    builder.addEventListener('change', update);
    builder.addEventListener('submit', function (e) {
      e.preventDefault();
      var url = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(message(readBuilder()));
      window.open(url, '_blank', 'noopener');
    });
    update();
  }

  // Segmento e plano escolhidos em outras seções preenchem o configurador
  function goBuilder() { $('#comecar').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); }
  $$('[data-pick]').forEach(function (b) {
    b.addEventListener('click', function () {
      $('#segmento').value = b.getAttribute('data-pick');
      update(); goBuilder();
    });
  });
  $$('[data-plan]').forEach(function (a) {
    a.addEventListener('click', function () {
      var p = a.getAttribute('data-plan');
      $('#plano').value = p;
      var tipo = { Start: 'Landing page', Pro: 'Site institucional', Prime: 'Site com blog', Custom: 'Projeto especial' }[p];
      var r = builder.querySelector('input[name="tipo"][value="' + tipo + '"]'); if (r) r.checked = true;
      update();
    });
  });


  /* =========================================================
     MOVIMENTO v0.2
     ========================================================= */

  /* Títulos revelados palavra por palavra */
  var reveals = $$('.reveal');
  reveals.forEach(function (h) {
    var i = 0;
    var walk = function (node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            var w = document.createElement('span'); w.className = 'w';
            var inner = document.createElement('span'); inner.textContent = part; inner.style.setProperty('--i', i++);
            w.appendChild(inner); frag.appendChild(w);
          });
          n.parentNode.replaceChild(frag, n);
        } else if (n.nodeType === 1) { walk(n); }
      });
    };
    walk(h);
  });
  function inView(els, cls, opts) {
    if (!('IntersectionObserver' in window) || reduce) { els.forEach(function (e) { e.classList.add(cls); }); return; }
    var o = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add(cls); o.unobserve(en.target); } });
    }, opts || { threshold: 0.35 });
    els.forEach(function (e) { o.observe(e); });
  }
  inView(reveals, 'is-in', { threshold: 0.2 });
  inView($$('.report'), 'is-in', { threshold: 0.45 });
  inView($$('.plans'), 'is-in', { threshold: 0.25 });

  /* Promessa decodificada como código */
  var scr = $('.scr');
  if (scr && !reduce) {
    var live = $('.scr__live', scr);
    var finalText = live.textContent;
    var glyphs = '01<>/{}[]#$%&*+=ABCDEFGHKMNPRSTXZ';
    setTimeout(function () {
      scr.classList.add('is-run');
      var start = performance.now(), dur = 1100;
      (function step(now) {
        var k = Math.min(1, (now - start) / dur);
        var fixed = Math.floor(finalText.length * k);
        var out = '';
        for (var i = 0; i < finalText.length; i++) {
          var ch = finalText[i];
          if (i < fixed || ch === ' ') out += ch.replace(/&/g, '&amp;');
          else out += '<i>' + glyphs[(Math.random() * glyphs.length) | 0].replace('<', '&lt;').replace('>', '&gt;') + '</i>';
        }
        live.innerHTML = out;
        if (k < 1) requestAnimationFrame(step); else scr.classList.remove('is-run');
      })(start);
    }, 650);
  }

  /* Campo de partículas conectadas (reage ao cursor) */
  var canvas = $('.hero__field');
  if (canvas && !reduce && canvas.getContext) {
    var ctx = canvas.getContext('2d');
    var dpr = Math.min(1.5, window.devicePixelRatio || 1);
    var W = 0, H = 0, pts = [], running = false, cx = -9999, cy = -9999;
    var sizeField = function () {
      W = canvas.clientWidth; H = canvas.clientHeight;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(Math.min(85, Math.max(28, (W * H) / 15000)));
      pts = [];
      for (var i = 0; i < n; i++) pts.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3 });
    };
    var draw = function () {
      if (!running) return;
      ctx.clearRect(0, 0, W, H);
      var p = heroP;
      var link = 120, link2 = link * link;
      for (var i = 0; i < pts.length; i++) {
        var a = pts[i];
        var dx = a.x - cx, dy = a.y - cy, d2 = dx * dx + dy * dy;
        if (d2 < 22000) { var f = (22000 - d2) / 22000 * 0.6; var d = Math.sqrt(d2) || 1; a.vx += dx / d * f; a.vy += dy / d * f; }
        a.vx *= 0.96; a.vy *= 0.96;
        a.vx += (Math.random() - 0.5) * 0.02; a.vy += (Math.random() - 0.5) * 0.02;
        a.x += a.vx + 0.12; a.y += a.vy - p * 0.4;
        if (a.x < -10) a.x = W + 10; if (a.x > W + 10) a.x = -10;
        if (a.y < -10) a.y = H + 10; if (a.y > H + 10) a.y = -10;
      }
      ctx.lineWidth = 1;
      for (i = 0; i < pts.length; i++) {
        for (var j = i + 1; j < pts.length; j++) {
          var ex = pts[i].x - pts[j].x, ey = pts[i].y - pts[j].y, e2 = ex * ex + ey * ey;
          if (e2 < link2) {
            ctx.strokeStyle = 'rgba(37,99,255,' + (0.28 * (1 - e2 / link2)).toFixed(3) + ')';
            ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y); ctx.stroke();
          }
        }
        var mx2 = pts[i].x - cx, my2 = pts[i].y - cy, m2 = mx2 * mx2 + my2 * my2;
        if (m2 < 32000) {
          ctx.strokeStyle = 'rgba(0,217,255,' + (0.45 * (1 - m2 / 32000)).toFixed(3) + ')';
          ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(cx, cy); ctx.stroke();
        }
      }
      for (i = 0; i < pts.length; i++) {
        ctx.fillStyle = i % 7 === 0 ? 'rgba(0,217,255,0.9)' : 'rgba(148,163,184,0.55)';
        ctx.fillRect(pts[i].x - 1, pts[i].y - 1, i % 7 === 0 ? 2.5 : 2, i % 7 === 0 ? 2.5 : 2);
      }
      requestAnimationFrame(draw);
    };
    var setRun = function (v) { if (v && !running) { running = true; requestAnimationFrame(draw); } else if (!v) running = false; };
    var startField = function () {
      sizeField();
      window.addEventListener('resize', sizeField, { passive: true });
      hero.addEventListener('pointermove', function (e) { var r = canvas.getBoundingClientRect(); cx = e.clientX - r.left; cy = e.clientY - r.top; });
      hero.addEventListener('pointerleave', function () { cx = cy = -9999; });
      var heroVisible = true;
      if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { heroVisible = en[0].isIntersecting; setRun(heroVisible && !document.hidden); }).observe(hero);
      document.addEventListener('visibilitychange', function () { setRun(heroVisible && !document.hidden); });
      setRun(true);
    };
    window.addEventListener('load', function () { (window.requestIdleCallback || setTimeout)(startField, { timeout: 1500 }); });
  }

  /* Spotlight que segue o cursor */
  if (window.matchMedia('(pointer: fine)').matches && !reduce) {
    $$('.spot').forEach(function (el) {
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        el.style.setProperty('--gx', (e.clientX - r.left) + 'px');
        el.style.setProperty('--gy', (e.clientY - r.top) + 'px');
      });
    });

    /* Tilt 3D nos dispositivos do portfólio */
    $$('.work__stage').forEach(function (st) {
      var dev = $('.device', st);
      st.addEventListener('pointermove', function (e) {
        var r = st.getBoundingClientRect();
        dev.style.setProperty('--tx', (((e.clientX - r.left) / r.width - 0.5) * 14).toFixed(2));
        dev.style.setProperty('--ty', (((e.clientY - r.top) / r.height - 0.5) * -10).toFixed(2));
      });
      st.addEventListener('pointerleave', function () { dev.style.setProperty('--tx', 0); dev.style.setProperty('--ty', 0); });
    });

    /* Botões magnéticos */
    $$('.magnet').forEach(function (b) {
      b.addEventListener('pointermove', function (e) {
        var r = b.getBoundingClientRect();
        b.style.setProperty('--bx', ((e.clientX - r.left - r.width / 2) * 0.22).toFixed(1) + 'px');
        b.style.setProperty('--by', ((e.clientY - r.top - r.height / 2) * 0.35).toFixed(1) + 'px');
      });
      b.addEventListener('pointerleave', function () { b.style.setProperty('--bx', '0px'); b.style.setProperty('--by', '0px'); });
    });
  }

  /* Placeholder do domínio digitando exemplos */
  if (dname && !reduce) {
    var samples = ['clinicaaurora', 'pradolins', 'brasacozinha', 'sorrisopleno', 'nomedasuaempresa'];
    var si = 0, ci = 0, del = false, typing = false, tmr = null;
    var tick = function () {
      if (!typing || document.activeElement === dname || dname.value) { tmr = setTimeout(tick, 600); return; }
      var w = samples[si];
      if (!del) { ci++; if (ci >= w.length) { del = true; tmr = setTimeout(tick, 1400); dname.placeholder = w; return; } }
      else { ci--; if (ci <= 0) { del = false; si = (si + 1) % samples.length; } }
      dname.placeholder = w.slice(0, ci) || ' ';
      tmr = setTimeout(tick, del ? 40 : 85);
    };
    if ('IntersectionObserver' in window) new IntersectionObserver(function (en) {
      typing = en[0].isIntersecting;
      if (typing && !tmr) tick();
      if (!typing) { clearTimeout(tmr); tmr = null; dname.placeholder = 'nomedasuaempresa'; }
    }).observe(dname);
  }


  /* =========================================================
     INTERATIVO v0.3
     ========================================================= */

  // realce de sintaxe simples para HTML
  function hl(src) {
    return esc(src)
      .replace(/(&lt;!--.*?--&gt;)/g, '<span class="c">$1</span>')
      .replace(/ ([a-z-]+)=&quot;(.*?)&quot;/g, ' <span class="a">$1</span>=<span class="s">&quot;$2&quot;</span>')
      .replace(/(&lt;\/?)([a-z0-9!-]+)/gi, '<span class="p">$1</span><span class="t">$2</span>')
      .replace(/(&gt;)/g, '<span class="p">$1</span>');
  }
  function slug(t) {
    return (t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/&/g, 'e').replace(/[^a-z0-9]+/g, '').slice(0, 26);
  }
  inView($$('#tPerf, .gauge, #tSec, #tDns, #tCode'), 'is-in', { threshold: 0.4 });

  /* Bento: responsivo com borda arrastável */
  (function () {
    var tile = $('#tResp'); if (!tile) return;
    var rz = $('.resizer', tile), frame = $('#rsFrame'), range = $('#rsRange'), outp = $('#rsOut'), dev = $('#rsDev'), handle = $('#rsHandle');
    function maxW() { return Math.floor(rz.clientWidth); }
    function apply() {
      var mw = maxW();
      range.max = mw;
      var w = Math.min(+range.value, mw);
      frame.style.width = w + 'px';
      outp.textContent = w + ' px';
      dev.textContent = w < 480 ? 'Celular' : w < 800 ? 'Tablet' : 'Desktop';
    }
    range.addEventListener('input', apply);
    if ('ResizeObserver' in window) new ResizeObserver(function () { if (+range.value > maxW() || !rz.dataset.touched) range.value = maxW(); apply(); }).observe(rz);
    handle.addEventListener('pointerdown', function (e) {
      e.preventDefault(); handle.setPointerCapture(e.pointerId); rz.classList.add('is-drag'); rz.dataset.touched = '1';
      var left = frame.getBoundingClientRect().left;
      function move(ev) { range.value = Math.max(320, Math.min(maxW(), Math.round(ev.clientX - left + 9))); apply(); }
      function up() { rz.classList.remove('is-drag'); handle.removeEventListener('pointermove', move); handle.removeEventListener('pointerup', up); }
      handle.addEventListener('pointermove', move); handle.addEventListener('pointerup', up);
    });
    range.addEventListener('change', function () { rz.dataset.touched = '1'; });
    // demonstração automática uma vez, quando o bloco aparece
    if (!reduce && 'IntersectionObserver' in window) {
      var o = new IntersectionObserver(function (en) {
        if (!en[0].isIntersecting) return; o.disconnect();
        if (rz.dataset.touched) return;
        var full = maxW(), t0 = performance.now();
        (function anim(now) {
          if (rz.dataset.touched) return;
          var k = Math.min(1, (now - t0) / 2600);
          var e = k < .5 ? k * 2 : (1 - k) * 2; // vai e volta
          e = e * e * (3 - 2 * e);
          range.value = Math.round(full - (full - 360) * e); apply();
          if (k < 1) requestAnimationFrame(anim);
        })(t0);
      }, { threshold: 0.6 });
      o.observe(tile);
    }
    apply();
  })();

  /* Bento: medidor de performance */
  $$('.gauge').forEach(function (g) {
    var sc = +g.getAttribute('data-score'), n = $('.gauge__n', g);
    g.style.setProperty('--g', sc);
    if (reduce || !('IntersectionObserver' in window)) return;
    n.textContent = '0';
    var o = new IntersectionObserver(function (en) {
      if (!en[0].isIntersecting) return; o.disconnect();
      var t0 = performance.now();
      (function step(now) { var k = Math.min(1, (now - t0) / 1600); n.textContent = Math.round(sc * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); })(t0);
    }, { threshold: 0.4 });
    o.observe(g);
  });

  /* Bento: segurança liga/desliga */
  (function () {
    var sw = $('#secSwitch'); if (!sw) return;
    var box = $('.secu'), items = $$('.secu__list li', box), proto = $('.secu__proto', box), flag = $('.secu__flag', box);
    var timers = [];
    function set(on) {
      timers.forEach(clearTimeout); timers = [];
      sw.setAttribute('aria-checked', String(on));
      sw.lastChild.textContent = on ? 'Desativar proteção' : 'Ativar proteção';
      box.setAttribute('data-on', String(on));
      proto.textContent = on ? 'https://' : 'http://';
      flag.textContent = on ? 'Conexão segura' : 'Não seguro';
      items.forEach(function (li, i) {
        if (!on) { li.classList.remove('is-on'); return; }
        timers.push(setTimeout(function () { li.classList.add('is-on'); }, reduce ? 0 : 140 * (i + 1)));
      });
    }
    sw.addEventListener('click', function () { sw.dataset.touched = '1'; set(sw.getAttribute('aria-checked') !== 'true'); });
    if ('IntersectionObserver' in window) {
      var o = new IntersectionObserver(function (en) {
        if (!en[0].isIntersecting) return; o.disconnect();
        setTimeout(function () { if (!sw.dataset.touched) set(true); }, reduce ? 0 : 900);
      }, { threshold: 0.6 });
      o.observe(sw);
    }
  })();

  /* Bento: prévia do Google */
  (function () {
    var t = $('#serpT'), d = $('#serpD'); if (!t) return;
    var to = $('#serpTo'), dout = $('#serpDo'), tc = $('#serpTc'), dc = $('#serpDc'), name = $('#serpName'), fav = $('.serp__fav'), urlEl = $('.serp__site small');
    function cut(s, n) { return s.length > n ? s.slice(0, n - 1).trimEnd() + '…' : s; }
    function upd() {
      var tv = t.value.trim() || 'Título da sua página', dv = d.value.trim() || 'A descrição aparece aqui.';
      to.textContent = cut(tv, 60); dout.textContent = cut(dv, 155);
      tc.textContent = t.value.length + ' de 60'; tc.classList.toggle('is-over', t.value.length > 60);
      dc.textContent = d.value.length + ' de 155'; dc.classList.toggle('is-over', d.value.length > 155);
      var brand = (tv.split('|')[0] || tv).trim();
      name.textContent = brand; fav.textContent = (brand[0] || 'S').toUpperCase();
      urlEl.textContent = 'https://' + (slug(brand) || 'seusite') + '.com.br';
    }
    t.addEventListener('input', upd); d.addEventListener('input', upd); upd();
  })();

  /* Bento: código digitado */
  (function () {
    var el = $('#codeType'); if (!el) return;
    var src = [
      '<!-- hero: o site que se monta -->',
      '<section class="hero" id="hero">',
      '  <h1 class="display">',
      '    Grandes negócios começam com',
      '    uma grande presença digital.',
      '  </h1>',
      '  <a class="btn" href="#comecar">Quero meu site</a>',
      '</section>',
      '<script src="/assets/js/main.js" defer></script>'
    ].join('\n');
    if (reduce || !('IntersectionObserver' in window)) { el.innerHTML = hl(src); return; }
    el.innerHTML = '<span class="cur"></span>';
    var o = new IntersectionObserver(function (en) {
      if (!en[0].isIntersecting) return; o.disconnect();
      var i = 0;
      (function type() {
        i = Math.min(src.length, i + 3);
        el.innerHTML = hl(src.slice(0, i)) + '<span class="cur"></span>';
        if (i < src.length) setTimeout(type, 16);
      })();
    }, { threshold: 0.5 });
    o.observe(el);
  })();

  /* Bento: caminho do DNS */
  (function () {
    var path = $('#dnsPath'), btn = $('#dnsRun'); if (!path) return;
    var items = $$('li', path), timers = [];
    function run() {
      timers.forEach(clearTimeout); timers = [];
      items.forEach(function (li) { li.classList.remove('is-on'); });
      path.style.setProperty('--dp', 0);
      items.forEach(function (li, i) {
        timers.push(setTimeout(function () {
          li.classList.add('is-on');
          path.style.setProperty('--dp', (i / (items.length - 1)).toFixed(3));
        }, reduce ? 0 : 150 + i * 520));
      });
      btn.textContent = 'Simular de novo';
    }
    btn.addEventListener('click', run);
    if ('IntersectionObserver' in window) {
      var o = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { o.disconnect(); run(); } }, { threshold: 0.6 });
      o.observe(path);
    }
  })();

  /* Consulta RDAP reutilizável */
  function rdap(domain) {
    var ctrl = 'AbortController' in window ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 8000);
    return fetch('https://rdap.registro.br/domain/' + encodeURIComponent(domain), { headers: { Accept: 'application/rdap+json' }, signal: ctrl ? ctrl.signal : undefined })
      .then(function (r) { clearTimeout(timer); if (r.status === 404) return 'free'; if (r.ok) return 'taken'; throw new Error(); })
      .catch(function () { clearTimeout(timer); return 'error'; });
  }

  /* Laboratório: terminal */
  (function () {
    var outEl = $('#termOut'), form = $('#termForm'), input = $('#termCmd'); if (!outEl) return;
    var hist = [], hi = 0, busy = false;
    function line(html, cls) { var p = document.createElement('p'); if (cls) p.className = cls; p.innerHTML = html; outEl.appendChild(p); outEl.scrollTop = outEl.scrollHeight; return p; }
    function block(html) { var d = document.createElement('div'); d.innerHTML = html; outEl.appendChild(d); outEl.scrollTop = outEl.scrollHeight; return d; }
    var wa = 'https://wa.me/' + WHATSAPP;
    var cmds = {
      help: function () {
        line('Comandos disponíveis:', 'hl');
        line('  audit <site>      testa velocidade, acessibilidade e SEO (Google PageSpeed)');
        line('  dominio <nome>    consulta se um domínio .com.br está livre (Registro.br)');
        line('  planos            mostra os planos de criação de sites');
        line('  seo               mostra os planos de SEO');
        line('  contato           fala com a GT Boost pelo WhatsApp');
        line('  clear             limpa o terminal');
      },
      planos: function () {
        line('Planos de criação de sites (pagamento único):', 'hl');
        line('  Start    R$ 2.200   landing page com até 6 seções');
        line('  Pro      R$ 4.400   site institucional com até 5 páginas');
        line('  Prime    R$ 8.100   até 10 páginas com blog');
        line('  Custom   sob orçamento   sistemas e projetos especiais');
        line('Pix, cartão ou boleto. <a href="#planos">Ver detalhes</a>', 'dim');
      },
      seo: function () {
        line('Planos de SEO (contrato mínimo de 6 meses):', 'hl');
        line('  Local      R$ 1.800/mês   Perfil da Empresa no Google e páginas locais');
        line('  Growth     R$ 2.900/mês   4 conteúdos por mês e até 50 palavras-chave');
        line('  Authority  R$ 7.000/mês   8 conteúdos por mês e até 150 palavras-chave');
        line('Não garantimos posições no Google: garantimos método e transparência.', 'dim');
      },
      contato: function () { line('Abra a conversa: <a href="' + wa + '" target="_blank" rel="noopener">wa.me/' + WHATSAPP + '</a>', 'ok'); },
      clear: function () { outEl.innerHTML = ''; },
      dominio: function (arg) {
        var label = (arg || '').toLowerCase().trim().replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\.(com|net)\.br.*$/, '').replace(/\s+/g, '');
        if (!/^[a-z0-9àáâãçéêíóôõúü](?:[a-z0-9àáâãçéêíóôõúü-]{0,24}[a-z0-9àáâãçéêíóôõúü])?$/.test(label) || label.length < 2) { line('Use: dominio nomedaempresa (2 a 26 letras, números ou hífen)', 'warn'); return Promise.resolve(); }
        var dom = label + '.com.br';
        line('Consultando ' + esc(dom) + ' no RDAP do Registro.br…', 'dim');
        return rdap(dom).then(function (r) {
          if (r === 'free') line('✓ ' + esc(dom) + ' parece disponível. Registre no seu CPF ou CNPJ em <a href="https://registro.br/" target="_blank" rel="noopener">registro.br</a>.', 'ok');
          else if (r === 'taken') line('✕ ' + esc(dom) + ' já está registrado. Tente outra variação.', 'err');
          else line('Não foi possível consultar agora. Tente direto em <a href="https://registro.br/" target="_blank" rel="noopener">registro.br</a>.', 'warn');
        });
      },
      audit: function (arg) {
        var raw = (arg || '').trim();
        if (!raw) { line('Use: audit seusite.com.br', 'warn'); return Promise.resolve(); }
        var u = /^https?:\/\//i.test(raw) ? raw : 'https://' + raw;
        var host;
        try { host = new URL(u).hostname; } catch (e) { host = ''; }
        if (!/^[a-z0-9.-]+\.[a-z]{2,}$/i.test(host)) { line('Endereço inválido. Exemplo: audit seusite.com.br', 'warn'); return Promise.resolve(); }
        var psi = 'https://pagespeed.web.dev/analysis?url=' + encodeURIComponent(u);
        line('Iniciando teste de ' + esc(u) + ' (celular)', 'hl');
        var steps = ['Enviando a página para o Google PageSpeed Insights…', 'Carregando o site em um celular simulado…', 'Medindo LCP, CLS e tempo de bloqueio…', 'Verificando acessibilidade e boas práticas…', 'Conferindo itens de SEO…', 'Ainda trabalhando, alguns sites demoram mais…'];
        var si = 0, spinChars = '⠋⠙⠹⠸⠼⠴⠦⠧⠇⠏', sp = 0;
        var status = line('', 'dim');
        var spin = setInterval(function () { status.textContent = spinChars[sp++ % spinChars.length] + ' ' + steps[Math.min(si, steps.length - 1)]; }, 90);
        var stepT = setInterval(function () { si++; }, 6000);
        var ctrl = 'AbortController' in window ? new AbortController() : null;
        var to = setTimeout(function () { if (ctrl) ctrl.abort(); }, 75000);
        function stop() { clearInterval(spin); clearInterval(stepT); clearTimeout(to); status.remove(); }
        return fetch('api/pagespeed.php?url=' + encodeURIComponent(u), { signal: ctrl ? ctrl.signal : undefined, headers: { Accept: 'application/json' } })
          .then(function (r) {
            var ct = r.headers.get('content-type') || '';
            if (ct.indexOf('json') === -1) throw { msg: 'O teste não está disponível neste servidor.' };
            return r.json().then(function (j) { if (!r.ok) throw { msg: j.error || 'O teste falhou.' }; return j; });
          })
          .then(function (j) {
            stop();
            var cats = [['Performance', j.scores.performance], ['Acessibilidade', j.scores.accessibility], ['Boas práticas', j.scores.bestPractices], ['SEO', j.scores.seo]];
            var html = '<div class="scores">' + cats.map(function (c) {
              var v = c[1] == null ? 0 : Math.round(c[1] * 100);
              var col = v >= 90 ? '#4ADE80' : v >= 50 ? '#FBBF24' : '#F87171';
              return '<div class="score" style="--v:' + v + ';--sc:' + col + '"><svg viewBox="0 0 70 70" aria-hidden="true"><circle class="bg" cx="35" cy="35" r="30" pathLength="100"/><circle class="fg" cx="35" cy="35" r="30" pathLength="100"/></svg><b>' + v + '</b><span>' + c[0] + '</span></div>';
            }).join('') + '</div>';
            var b = block(html);
            requestAnimationFrame(function () { requestAnimationFrame(function () { $$('.score', b).forEach(function (s) { s.classList.add('is-in'); }); }); });
            var m = j.metrics || {};
            line('LCP ' + esc(m.lcp || '–') + '   CLS ' + esc(m.cls || '–') + '   TBT ' + esc(m.tbt || '–') + '   FCP ' + esc(m.fcp || '–'), 'hl');
            if (j.opportunities && j.opportunities.length) {
              line('O que mais pesa no seu site:', 'warn');
              j.opportunities.slice(0, 3).forEach(function (o) { line('  • ' + esc(o.title) + (o.savings ? ' <span class="dim">(' + esc(o.savings) + ')</span>' : '')); });
            }
            var perf = Math.round((j.scores.performance || 0) * 100);
            line(perf >= 90 ? 'Ótima nota. Quer manter assim com SEO contínuo? Digite seo.' : 'Dá para melhorar. <a href="#comecar">Monte seu site novo</a> ou digite contato.', perf >= 90 ? 'ok' : 'warn');
            line('Relatório completo: <a href="' + psi + '" target="_blank" rel="noopener">pagespeed.web.dev</a>', 'dim');
          })
          .catch(function (e) {
            stop();
            line((e && e.msg) ? esc(e.msg) : 'O teste não respondeu a tempo.', 'err');
            line('Rode o mesmo teste direto no Google: <a href="' + psi + '" target="_blank" rel="noopener">pagespeed.web.dev</a>', 'dim');
          });
      }
    };
    function exec(raw) {
      var v = raw.trim(); if (!v) return;
      line(esc(v), 'cmd');
      hist.push(v); hi = hist.length;
      var parts = v.split(/\s+/), name = parts[0].toLowerCase(), arg = parts.slice(1).join(' ');
      var alias = { ajuda: 'help', '?': 'help', limpar: 'clear', domain: 'dominio', 'domínio': 'dominio', precos: 'planos', 'preços': 'planos', whatsapp: 'contato', teste: 'audit', test: 'audit' };
      name = alias[name] || name;
      var fn = cmds[name];
      if (!fn) { line('Comando não encontrado: ' + esc(name) + '. Digite help.', 'err'); return; }
      var r = fn(arg);
      if (r && r.then) { busy = true; input.disabled = true; r.then(function () { busy = false; input.disabled = false; input.focus({ preventScroll: true }); }); }
    }
    form.addEventListener('submit', function (e) { e.preventDefault(); if (busy) return; var v = input.value; input.value = ''; exec(v); });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowUp' && hi > 0) { hi--; input.value = hist[hi]; e.preventDefault(); }
      if (e.key === 'ArrowDown') { hi = Math.min(hist.length, hi + 1); input.value = hist[hi] || ''; e.preventDefault(); }
    });
    $$('[data-cmd]').forEach(function (b) {
      b.addEventListener('click', function () {
        if (busy) return;
        var c = b.getAttribute('data-cmd');
        if (b.getAttribute('data-focus')) { input.value = c; input.focus(); return; }
        exec(c);
      });
    });
    line('GT Boost terminal v1.0', 'hl');
    line('Digite help para ver os comandos, ou audit seusite.com.br para testar um site.', 'dim');
  })();

  /* Prévia ao vivo do configurador */
  var LV_PAL = {
    'Médicos': ['#F2F7F6', '#0E3B37', '#0F766E', '#DCEBE8', 'radial-gradient(60% 70% at 70% 30%,#5EEAD4,transparent 70%),linear-gradient(160deg,#99F6E4,#0F766E)'],
    'Clínicas': ['#F2F7F6', '#0E3B37', '#0F766E', '#DCEBE8', 'radial-gradient(60% 70% at 70% 30%,#5EEAD4,transparent 70%),linear-gradient(160deg,#99F6E4,#0F766E)'],
    'Dentistas': ['#F5F8FF', '#0C1D4A', '#2563EB', '#E2EAFB', 'linear-gradient(150deg,#BFDBFE,#60A5FA)'],
    'Advogados': ['#11161C', '#EDE7DD', '#C8A96A', '#1E252E', 'linear-gradient(135deg,#2B3440 0 50%,#1A2028 50%)'],
    'Corretores': ['#FFFFFF', '#1E293B', '#C2410C', '#F1F5F9', 'linear-gradient(180deg,#FDBA74 0 38%,#FB923C 38% 40%,#FFEDD5 40%)'],
    'Imobiliárias': ['#FFFFFF', '#1E293B', '#C2410C', '#F1F5F9', 'linear-gradient(180deg,#FDBA74 0 38%,#FB923C 38% 40%,#FFEDD5 40%)'],
    'Contadores': ['#EEF0FF', '#1E1B4B', '#4338CA', '#DDE0FB', 'repeating-linear-gradient(90deg,#C7D2FE 0 12%,#A5B4FC 12% 14%)'],
    'Restaurantes': ['#1C0F0A', '#FBE9D7', '#F97316', '#2A1810', 'radial-gradient(50% 50% at 50% 60%,#FDBA74,#EA580C 45%,#7C2D12 75%,#1C0F0A)'],
    'Academias': ['#0B0F0A', '#ECFCCB', '#A3E635', '#1A2414', 'linear-gradient(120deg,#365314,#A3E635)'],
    '': ['#F5F8FF', '#0B1120', '#2563FF', '#E2E8F0', 'radial-gradient(60% 70% at 70% 30%,#00D9FF,transparent 70%),linear-gradient(150deg,#93C5FD,#2563FF)']
  };
  var LV_HEAD = {
    'Médicos': 'Cuidado próximo, com hora marcada.', 'Clínicas': 'Especialistas e exames no mesmo lugar.', 'Dentistas': 'Seu sorriso em boas mãos.',
    'Advogados': 'Orientação jurídica clara e rápida.', 'Corretores': 'O imóvel certo para a sua família.', 'Imobiliárias': 'Encontre o seu próximo endereço.',
    'Contadores': 'Contabilidade sem papelada.', 'Restaurantes': 'Sabor que vale a reserva.', 'Academias': 'Treine com quem entende.',
    'Prestadores de serviços': 'Orçamento rápido, serviço bem feito.', 'Pequenas empresas': 'Sua empresa, pronta para ser encontrada.', 'Empreendedores': 'Sua ideia no ar, pronta para vender.'
  };
  var LV_CARDS = {
    'Médicos': ['Consultas', 'Exames', 'Convênios'], 'Clínicas': ['Especialidades', 'Corpo clínico', 'Unidades'], 'Dentistas': ['Implantes', 'Ortodontia', 'Clareamento'],
    'Advogados': ['Empresarial', 'Trabalhista', 'Contratos'], 'Corretores': ['Comprar', 'Alugar', 'Anunciar'], 'Imobiliárias': ['Casas', 'Apartamentos', 'Terrenos'],
    'Contadores': ['Abertura', 'MEI', 'Fiscal'], 'Restaurantes': ['Cardápio', 'Reservas', 'Delivery'], 'Academias': ['Musculação', 'Funcional', 'Aula grátis']
  };
  var CHIP = { 'Registro de domínio': 'Domínio .com.br', 'Hospedagem': 'Hospedagem ativa', 'SEO mensal': 'SEO mensal', 'Integrações': 'CRM conectado', 'Manutenção': 'Backup diário' };
  var lvMode = 'p';
  function lvModel(d) {
    var seg = d.segmento === 'não informado' ? '' : d.segmento;
    var pal = LV_PAL[seg] || LV_PAL[''];
    var name = d.empresa || 'Sua Empresa';
    var pages = +d.paginas || 1;
    var links = d.tipo === 'Landing page' ? ['Benefícios', 'Como funciona', 'Contato'] : ['Início', 'Sobre', 'Serviços', 'Equipe', 'Contato'].slice(0, Math.max(2, Math.min(5, pages)));
    if (d.tipo === 'Site com blog' && links.indexOf('Blog') === -1) links.splice(Math.max(1, links.length - 1), 0, 'Blog');
    var variant = { 'Landing page': 'landing', 'Site institucional': 'inst', 'Site com blog': 'blog', 'Projeto especial': 'special' }[d.tipo] || 'inst';
    var cards = d.tipo === 'Site com blog' ? ['Como escolher', 'Guia completo', 'Dúvidas comuns'] : (LV_CARDS[seg] || ['Serviços', 'Diferenciais', 'Contato']);
    return { pal: pal, name: name, head: LV_HEAD[seg] || 'Sua empresa, pronta para ser encontrada.', seg: seg, links: links, variant: variant, cards: cards, chips: d.extras.map(function (x) { return CHIP[x]; }).filter(Boolean), domain: (slug(d.empresa) || 'suaempresa') + '.com.br' };
  }
  function lvCode(m) {
    return [
      '<!doctype html>',
      '<html lang="pt-BR">',
      '<head>',
      '  <title>' + m.name + (m.seg ? ' | ' + m.seg : '') + '</title>',
      '  <meta name="description" content="' + m.head + '">',
      '  <link rel="canonical" href="https://' + m.domain + '/">',
      '</head>',
      '<body>',
      '  <header>',
      '    <a class="logo" href="/">' + m.name + '</a>',
      '    <nav>' + m.links.map(function (l) { return '<a href="#' + slug(l) + '">' + l + '</a>'; }).join('') + '</nav>',
      '  </header>',
      '  <main>',
      '    <section class="hero">',
      '      <h1>' + m.head + '</h1>',
      '      <a class="btn" href="https://wa.me/55...">Falar no WhatsApp</a>',
      '    </section>',
      m.variant === 'landing' ? '' : '    <section class="cards">' + m.cards.map(function (c) { return '<article>' + c + '</article>'; }).join('') + '</section>',
      '  </main>',
      '</body>',
      '</html>'
    ].filter(function (x) { return x !== ''; }).join('\n');
  }
  function renderLive(d) {
    var site = document.getElementById('lvSite'); if (!site || !LV_PAL) return;
    var m = lvModel(d), p = m.pal;
    var key = JSON.stringify(m);
    if (site.dataset.key === key) return;
    site.dataset.key = key;
    var art = m.variant === 'special' ? '<div class="lv__art"><i></i><i></i><i></i><i></i></div>' : '<div class="lv__art"></div>';
    site.innerHTML =
      '<div class="lv lv--' + m.variant + '" style="--bg:' + p[0] + ';--ink:' + p[1] + ';--acc:' + p[2] + ';--soft:' + p[3] + ';--art:' + p[4] + '">' +
        '<div class="lv__nav"><span class="lv__logo"><i></i>' + esc(m.name) + '</span><span class="lv__links">' + m.links.map(function (l) { return '<span>' + l + '</span>'; }).join('') + '</span><span class="lv__btn">Contato</span></div>' +
        '<div class="lv__hero"><div><b class="lv__h">' + esc(m.head) + '</b><p>' + (m.seg ? esc(m.seg) + ' · ' : '') + 'Atendimento rápido pelo WhatsApp.</p><span class="lv__btn">Falar agora</span></div>' + art + '</div>' +
        '<div class="lv__row">' + m.cards.map(function (c) { return '<div>' + esc(c) + '</div>'; }).join('') + '</div>' +
        (m.chips.length ? '<div class="lv__chips">' + m.chips.map(function (c) { return '<span>' + c + '</span>'; }).join('') + '</div>' : '') +
        '<span class="lv__wa"></span>' +
      '</div>';
    var url = document.getElementById('lvUrl');
    url.textContent = m.domain; url.classList.add('is-https');
    document.getElementById('lvCode').innerHTML = hl(lvCode(m));
  }
  (function () {
    var tP = $('#lvTabP'), tC = $('#lvTabC'); if (!tP) return;
    var tabsLv = [tP, tC];
    function sel(t, focus) {
      tabsLv.forEach(function (x) {
        var on = x === t; x.setAttribute('aria-selected', String(on)); x.tabIndex = on ? 0 : -1;
        $('#' + x.getAttribute('aria-controls')).hidden = !on;
      });
      if (focus) t.focus();
    }
    tabsLv.forEach(function (t, i) {
      t.addEventListener('click', function () { sel(t); });
      t.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); sel(tabsLv[1 - i], true); } });
    });
    if (builder) renderLive(readBuilder());
  })();



  /* Como funciona: passo ativo conforme a rolagem */
  (function () {
    var list = $('#flowSteps'); if (!list) return;
    var steps = $$('.flow__step', list), num = $('#flowNum'), bar = $('#flowBar'), box = num.parentNode, cur = -1;
    function set(i) {
      if (i === cur) return; cur = i;
      steps.forEach(function (s, k) { s.classList.toggle('is-on', k === i); });
      num.textContent = (i < 9 ? '0' : '') + (i + 1);
      box.classList.remove('is-flip'); void box.offsetWidth; box.classList.add('is-flip');
      bar.style.transform = 'scaleX(' + ((i + 1) / steps.length) + ')';
    }
    var tick = false;
    function onS() {
      tick = false;
      var mid = window.innerHeight * 0.5, best = 0, bd = Infinity;
      steps.forEach(function (s, k) { var r = s.getBoundingClientRect(); var d = Math.abs(r.top + r.height / 2 - mid); if (d < bd) { bd = d; best = k; } });
      set(best);
    }
    window.addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(onS); } }, { passive: true });
    set(0); onS();
  })();

  /* Projetos no ar: estúdio interativo */
  (function () {
    var studio = $('#studio'); if (!studio) return;
    var stage = $('#reelStage'), items = $$('.reel-item', studio);
    var word = $('.stage__word', stage), lapImg = $('.laptop__img', stage), phImg = $('.phone__img', stage), chips = $('.stage__chips', stage);
    var nameEl = $('#stName'), tagEl = $('#stTag'), link = $('#stLink'), stateEl = $('#stState');
    var area = $('#tlArea'), head = $('#tlPlayhead'), tc = $('#tlTc');
    var scenes = items.map(function (b) {
      return { slug: b.dataset.slug, name: b.dataset.name, word: b.dataset.word, tag: b.dataset.tag, url: b.dataset.url, c: b.dataset.c, ink: b.dataset.ink, chips: b.dataset.chips.split('|'), mobile: b.dataset.mobile === '1' };
    });
    var N = scenes.length, DUR = 3800, TOTAL = N * DUR;
    var t = 0, cur = -1, speed = 1, userPaused = reduce, visible = false, scrubbing = false, last = 0, raf = null, colorOverride = null;
    function src(sc, k) { return 'assets/img/sites/' + sc.slug + '-' + k + '.webp'; }
    function pad(n) { return (n < 10 ? '0' : '') + n; }
    function fmt(ms) { var s = Math.floor(ms / 1000), f = Math.floor((ms % 1000) / 1000 * 30); return pad(Math.floor(s / 60)) + ':' + pad(s % 60) + ':' + pad(f); }
    $('#tlTotal').textContent = fmt(TOTAL);
    area.setAttribute('aria-valuemax', Math.round(TOTAL / 1000));

    // trilhas da linha do tempo
    var ruler = $('#tlRuler'), vid = $('#tlVideo'), txt = $('#tlText'), wave = $('#tlWave');
    for (var sec = 0; sec <= TOTAL / 1000; sec += 10) { var sp = document.createElement('span'); sp.style.left = (sec * 1000 / TOTAL * 100) + '%'; sp.textContent = pad(Math.floor(sec / 60)) + ':' + pad(sec % 60); ruler.appendChild(sp); }
    vid.innerHTML = scenes.map(function (sc) { return '<div class="tl__clip" style="--c:' + sc.c + ';--th:url(' + new URL(src(sc, 'thumb'), location.href).href + ')"><span>' + esc(sc.name) + '</span></div>'; }).join('');
    txt.innerHTML = scenes.map(function (sc) { return '<div class="tl__text">' + esc(sc.word) + '</div>'; }).join('');
    var bars = '', seed = 7; for (var i = 0; i < 240; i++) { seed = (seed * 9301 + 49297) % 233280; var h = 4 + (seed / 233280) * 22 * (0.55 + 0.45 * Math.abs(Math.sin(i / 9))); bars += '<rect x="' + (i * 5) + '" y="' + (15 - h / 2) + '" width="3" height="' + h.toFixed(1) + '" rx="1"/>'; }
    wave.innerHTML = '<svg viewBox="0 0 1200 30" preserveAspectRatio="none">' + bars + '</svg>';
    var clips = $$('.tl__clip', vid);

    function applyColor(sc) {
      if (!sc) return;
      var c = colorOverride || sc.c, ink = colorOverride ? (colorOverride === '#F59E0B' ? '#0B1120' : '#FFFFFF') : sc.ink;
      stage.style.setProperty('--c', c); stage.style.setProperty('--ink', ink);
    }
    function scene(i, cut) {
      cur = i; var sc = scenes[i];
      applyColor(sc);
      word.textContent = sc.word;
      lapImg.src = src(sc, 'desktop');
      if (sc.mobile) phImg.src = src(sc, 'mobile');
      stage.classList.toggle('no-phone', !sc.mobile);
      chips.innerHTML = sc.chips.map(function (c) { return '<span>' + esc(c) + '</span>'; }).join('');
      nameEl.textContent = sc.name; tagEl.textContent = sc.tag;
      link.hidden = !sc.url; if (sc.url) link.href = sc.url;
      items.forEach(function (b, k) { if (k === i) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
      clips.forEach(function (c, k) { c.classList.toggle('is-on', k === i); });
      if (cut) { stage.classList.remove('is-cut'); void stage.offsetWidth; stage.classList.add('is-cut'); }
      var nx = scenes[(i + 1) % N]; var im = new Image(); im.src = src(nx, 'desktop');
    }
    function render() {
      if (!isFinite(t) || t < 0) t = 0;
      var i = Math.max(0, Math.min(N - 1, Math.floor(t / DUR))), local = (t - i * DUR) / DUR;
      if (i !== cur) scene(i, true);
      head.style.left = (t / TOTAL * 100) + '%';
      lapImg.style.transform = 'scale(' + (1.02 + 0.08 * local).toFixed(4) + ') translateY(' + (-2.5 * local).toFixed(3) + '%)';
      tc.textContent = fmt(t);
      area.setAttribute('aria-valuenow', Math.round(t / 1000));
      area.setAttribute('aria-valuetext', scenes[i].name + ', ' + Math.round(t / 1000) + ' segundos');
    }
    function running() { return visible && !userPaused && !scrubbing && !document.hidden; }
    function loop(now) {
      raf = null;
      if (!running()) return;
      var dt = Math.max(0, Math.min(100, (now || performance.now()) - last)); last = now || performance.now();
      t = (t + dt * speed) % TOTAL;
      render();
      raf = requestAnimationFrame(loop);
    }
    function kick() {
      studio.classList.toggle('is-paused', !running() && !scrubbing);
      stateEl.textContent = userPaused ? 'Pausado' : 'Reproduzindo';
      if (running() && !raf) { last = performance.now(); raf = requestAnimationFrame(loop); }
    }
    function seek(ms) { t = Math.max(0, Math.min(TOTAL - 1, ms)); render(); }
    function seekScene(i) { seek(((i % N) + N) % N * DUR); }
    var playBtn = $('[data-act="play"]', studio);
    function setPaused(p) {
      userPaused = p; playBtn.setAttribute('aria-pressed', String(p));
      playBtn.setAttribute('aria-label', p ? 'Reproduzir apresentação' : 'Pausar apresentação'); kick();
    }
    playBtn.addEventListener('click', function () { setPaused(!userPaused); });
    $('[data-act="next"]', studio).addEventListener('click', function () { seekScene(cur + 1); });
    $('[data-act="prev"]', studio).addEventListener('click', function () { seekScene(t - cur * DUR > 800 ? cur : cur - 1); });
    items.forEach(function (b, k) { b.addEventListener('click', function () { seekScene(k); }); });

    // arrastar a linha do tempo
    function xToT(x) { var r = area.getBoundingClientRect(); return Math.max(0, Math.min(1, (x - r.left) / r.width)) * TOTAL; }
    area.addEventListener('pointerdown', function (e) {
      scrubbing = true; studio.classList.add('is-scrub'); area.setPointerCapture(e.pointerId); seek(xToT(e.clientX)); kick();
    });
    area.addEventListener('pointermove', function (e) { if (scrubbing) seek(xToT(e.clientX)); });
    function endScrub() { if (!scrubbing) return; scrubbing = false; studio.classList.remove('is-scrub'); kick(); }
    area.addEventListener('pointerup', endScrub); area.addEventListener('pointercancel', endScrub);
    area.addEventListener('keydown', function (e) {
      var k = e.key, d = null;
      if (k === 'ArrowRight') d = t + 1000; if (k === 'ArrowLeft') d = t - 1000;
      if (k === 'PageDown') d = (cur + 1) * DUR; if (k === 'PageUp') d = (cur - 1) * DUR;
      if (k === 'Home') d = 0; if (k === 'End') d = TOTAL - 1;
      if (k === ' ') { e.preventDefault(); setPaused(!userPaused); return; }
      if (d !== null) { e.preventDefault(); seek((d + TOTAL) % TOTAL); }
    });

    // propriedades
    function group(sel, fn) {
      var bs = $$(sel, studio);
      bs.forEach(function (b) { b.addEventListener('click', function () { bs.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); fn(b); }); });
    }
    group('[data-dev]', function (b) { stage.classList.remove('dev-laptop', 'dev-phone'); if (b.dataset.dev !== 'both') stage.classList.add('dev-' + b.dataset.dev); });
    group('[data-col]', function (b) { colorOverride = b.dataset.col === 'auto' ? null : b.dataset.col; applyColor(scenes[Math.max(0, cur)]); });
    group('[data-speed]', function (b) { speed = parseFloat(b.dataset.speed); });
    $$('[data-layer]', studio).forEach(function (cb) { cb.addEventListener('change', function () { stage.classList.toggle('hide-' + cb.dataset.layer, !cb.checked); }); });

    document.addEventListener('visibilitychange', kick);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { visible = en[0].isIntersecting; kick(); }, { threshold: 0.35 }).observe(stage);
    } else { visible = true; }
    setPaused(userPaused);
    render();
  })();

  /* ---------- Link ativo no menu ---------- */
  if ('IntersectionObserver' in window) {
    var links = $$('.nav a[href^="#"]');
    var map = {};
    links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var a = map[en.target.id]; if (!a) return;
        if (en.isIntersecting) { links.forEach(function (x) { x.removeAttribute('aria-current'); }); a.setAttribute('aria-current', 'true'); }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) so.observe(s); });
  }
})();
