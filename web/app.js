(() => {
  'use strict';
  const D = window.PORTFOLIO_DATA[window.I18N.lang], L = window.I18N.ui, U = window.U, reduce = U.reduce;
  const $ = s => document.querySelector(s);
  const COL = {
    ink: '#111111', paper: '#F7F6F1', white: '#FFFFFF', blue: '#1F3BFF', yellow: '#FFE24A',
    red: '#D7261E', grey: '#9A988F', muted: '#6B6A64'
  };
  const coarse = matchMedia('(pointer: coarse)').matches;
  const DISPLAY = '"Archivo", "Arial Narrow", sans-serif', MONO = '"Martian Mono", monospace';

  function loopWhileVisible(el, draw) {
    let raf = 0, on = false;
    const frame = t => { draw(t); if (on) raf = requestAnimationFrame(frame); };
    new IntersectionObserver(([e]) => {
      on = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (on) raf = requestAnimationFrame(frame);
    }).observe(el);
  }
  function fitCanvas(cv) {
    const DPR = Math.min(window.devicePixelRatio || 1, 2);
    const W = cv.clientWidth, H = cv.clientHeight;
    cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
    cv.getContext('2d').setTransform(DPR, 0, 0, DPR, 0, 0);
    return { W, H };
  }

  // Cada fuente de datos tiene su forma: cuadrado, círculo, triángulo, cruz, rombo.
  function shape(ctx, k, x, y, s, color) {
    const h = s / 2;
    ctx.fillStyle = color; ctx.strokeStyle = color;
    switch (k) {
      case 0: ctx.fillRect(x - h, y - h, s, s); break;
      case 1: ctx.beginPath(); ctx.arc(x, y, h, 0, 6.2832); ctx.fill(); break;
      case 2: ctx.beginPath(); ctx.moveTo(x, y - h * 1.1); ctx.lineTo(x + h * 1.1, y + h * .9); ctx.lineTo(x - h * 1.1, y + h * .9); ctx.closePath(); ctx.fill(); break;
      case 3: ctx.lineWidth = Math.max(1.2, s / 3.2); ctx.beginPath(); ctx.moveTo(x - h, y - h); ctx.lineTo(x + h, y + h); ctx.moveTo(x + h, y - h); ctx.lineTo(x - h, y + h); ctx.stroke(); break;
      default: ctx.beginPath(); ctx.moveTo(x, y - h * 1.2); ctx.lineTo(x + h * 1.2, y); ctx.lineTo(x, y + h * 1.2); ctx.lineTo(x - h * 1.2, y); ctx.closePath(); ctx.fill();
    }
  }

  /* =========================================================
     Contador de conexiones encontradas (cabecera)
     ========================================================= */
  const Found = (() => {
    const set = new Set(), el = $('#found'), box = el.parentElement;
    let extra = 0, shown = -1, bumpT = 0;
    const render = () => {
      const n = set.size + extra;
      if (n === shown) return;
      if (n > shown && shown >= 0) { box.classList.add('bump'); clearTimeout(bumpT); bumpT = setTimeout(() => box.classList.remove('bump'), 220); }
      shown = n; el.textContent = U.fmt(n);
    };
    return { add(k) { if (!set.has(k)) { set.add(k); render(); } }, extra(n) { if (n !== extra) { extra = n; render(); } }, render };
  })();
  Found.render();

  /* =========================================================
     Cielo de fondo y lente que sigue al cursor
     ========================================================= */
  function initSky() {
    const cv = $('#sky'), ctx = cv.getContext('2d'), lens = $('#lens');
    const R = U.rng(3);
    let W = 0, H = 0, dots = [], mx = -1e4, my = -1e4, raf = 0;
    function build() {
      ({ W, H } = fitCanvas(cv));
      dots = Array.from({ length: Math.round(W * H / 5200) }, () => ({ x: R() * W, y: R() * H, s: 1.6 + R() * 2.4, a: .12 + R() * .3, k: (R() * 5) | 0 }));
      req();
    }
    function draw() {
      raf = 0;
      ctx.clearRect(0, 0, W, H);
      const off = scrollY * .25, RL = 150, near = [];
      const pos = dots.map(d => ({ x: d.x, y: ((d.y - off) % H + H) % H }));
      const active = !coarse && !reduce && mx > -1e3 && !document.body.classList.contains('locked');
      if (active) pos.forEach((p, i) => { const dm = Math.hypot(p.x - mx, p.y - my); if (dm < RL) near.push([i, dm]); });
      ctx.lineWidth = 1;
      for (let u = 0; u < near.length; u++) for (let v = u + 1; v < near.length; v++) {
        const [i, di] = near[u], [j, dj] = near[v], A = pos[i], B = pos[j];
        if (Math.hypot(A.x - B.x, A.y - B.y) > 120) continue;
        ctx.strokeStyle = U.rgba(COL.ink, .5 * (1 - Math.max(di, dj) / RL));
        ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.stroke();
        Found.add(`s${Math.min(i, j)}-${Math.max(i, j)}`);
      }
      const hot = new Set(near.map(n => n[0]));
      dots.forEach((d, i) => {
        ctx.globalAlpha = hot.has(i) ? 1 : d.a;
        shape(ctx, d.k, pos[i].x, pos[i].y, hot.has(i) ? d.s + 1 : d.s, COL.ink);
      });
      ctx.globalAlpha = 1;
    }
    const req = () => { if (!raf) raf = requestAnimationFrame(draw); };
    build();
    let rt;
    addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(build, 150); });
    addEventListener('scroll', req, { passive: true });
    if (coarse || reduce) return;
    addEventListener('pointermove', e => {
      mx = e.clientX; my = e.clientY; req();
      lens.style.left = mx + 'px'; lens.style.top = my + 'px';
      lens.classList.add('on');
      lens.classList.toggle('hot', !!e.target.closest('a, button, #graph, tr[data-id], input'));
    }, { passive: true });
    document.addEventListener('pointerleave', () => { mx = my = -1e4; lens.classList.remove('on'); req(); });
  }

  /* =========================================================
     01 · Hero: un universo inconexo → conexiones → patrones → decisión
     ========================================================= */
  function initHero() {
    const sec = $('#hero'), cv = $('#hero-canvas'), ctx = cv.getContext('2d');
    const intro = $('#hero-intro'), outro = $('#hero-outro');
    const caps = [...sec.querySelectorAll('.caption')];
    if (reduce) sec.classList.add('is-static');
    if (coarse) $('.scroll-hint').textContent = L.hintTouch;

    // Patrones ficticios y genéricos: ningún dato real.
    const CL = [.3, .22, .18, .16, .14].map((w, i) => ({ name: L.clusters[i][0], short: L.clusters[i][1], w }));
    const CENTERS = [[.19, .33], [.47, .28], [.79, .34], [.32, .57], [.65, .56]];
    const BRIDGES = [[0, 1], [0, 3], [1, 2], [2, 4], [3, 4]];
    const TAGS = L.skyTags;

    let W = 0, H = 0, small = false, pts = [], edges = [], chart = {};
    const mouse = { x: -1e4, y: -1e4, in: false };

    function build() {
      ({ W, H } = fitCanvas(cv));
      if (!W || !H) return;
      small = W < 700;
      const R = U.rng(7), N = small ? 170 : 320, nNoise = Math.round(N * .14), nC = N - nNoise;
      const counts = CL.map(c => Math.round(c.w * nC));
      counts[0] += nC - counts.reduce((s, v) => s + v, 0);

      pts = [];
      CL.forEach((c, ci) => { for (let q = 0; q < counts[ci]; q++) pts.push({ cl: ci, q }); });
      for (let i = 0; i < nNoise; i++) pts.push({ cl: -1, q: 0 });
      pts.forEach((p, i) => {
        p.i = i; p.k = (R() * 5) | 0; p.ph = R() * 6.283;
        p.cx = W * (.03 + .94 * R()); p.cy = H * (.11 + .84 * R());
        p.mag = .3 + .7 * R(); p.sz = small ? 2.5 + R() * 3 : 3 + R() * 4;
      });

      // Constelaciones: cada patrón se agrupa en espiral alrededor de su centro.
      const s = small ? 5 : Math.min(7.5, H / 95);
      CL.forEach((c, ci) => { c.n = counts[ci]; c.x = W * CENTERS[ci][0]; c.y = H * CENTERS[ci][1]; c.r = s * Math.sqrt(c.n); });
      pts.forEach(p => {
        if (p.cl < 0) return;
        const c = CL[p.cl], th = p.q * 2.39996, r = s * Math.sqrt(p.q + .5);
        p.kx = c.x + Math.cos(th) * r; p.ky = c.y + Math.sin(th) * r;
      });

      // Conexiones ocultas: cada punto se une al más cercano de su patrón (un árbol por patrón).
      edges = [];
      CL.forEach((c, ci) => {
        const g = pts.filter(p => p.cl === ci);
        c.hub = g[0];
        for (let u = 1; u < g.length; u++) {
          let best = 0, bd = Infinity;
          for (let v = 0; v < u; v++) { const d = Math.hypot(g[u].kx - g[v].kx, g[u].ky - g[v].ky); if (d < bd) { bd = d; best = v; } }
          edges.push({ a: g[u], b: g[best], t: R() });
        }
      });

      // Análisis: cada patrón se convierte en una columna de puntos, de mayor a menor.
      const order = CL.map((c, i) => i).sort((x, y) => CL[y].n - CL[x].n);
      const k = small ? 3 : 4, chartW = Math.min(W * .8, 820), colW = chartW / CL.length;
      const base = H * .62, maxRows = Math.ceil(CL[order[0]].n / k);
      const d = Math.min(small ? 11 : 13, colW / (k + 1.4), (base - 160) / maxRows);
      const x0 = (W - chartW) / 2;
      order.forEach((ci, j) => {
        const c = CL[ci];
        c.rank = j; c.mid = x0 + j * colW + colW / 2; c.top = base - Math.ceil(c.n / k) * d;
        const colX = c.mid - k * d / 2;
        pts.filter(p => p.cl === ci).forEach(p => { p.gx = colX + (p.q % k + .5) * d; p.gy = base - (Math.floor(p.q / k) + .5) * d; });
      });
      chart = { x0, w: chartW, base, d, top: base - maxRows * d };

      // Etiquetas de fuentes y herramientas que flotan sueltas al principio.
      pts.forEach(p => { p.tag = null; });
      U.shuffle(pts.slice(), R).slice(0, small ? 8 : TAGS.length).forEach((p, i) => { p.tag = TAGS[i % TAGS.length]; });
      if (reduce) draw(0);
    }

    function progress() {
      if (reduce) return 1;
      const r = sec.getBoundingClientRect(), total = r.height - innerHeight;
      return total > 0 ? U.clamp(-r.top / total, 0, 1) : 1;
    }

    function label(text, x, y, font, color, bg, align = 'center') {
      ctx.font = font;
      const w = ctx.measureText(text).width;
      const lx = U.clamp(align === 'center' ? x - w / 2 : x, 8, W - w - 8);
      if (bg) { ctx.fillStyle = bg; ctx.fillRect(lx - 5, y - 12, w + 10, 18); }
      ctx.fillStyle = color; ctx.textAlign = 'left'; ctx.fillText(text, lx, y + 1);
      return { x: lx, w };
    }

    // Retícula de carta celeste, muy tenue
    function graticule(alpha) {
      if (alpha <= 0) return;
      ctx.strokeStyle = U.rgba(COL.ink, .07 * alpha); ctx.lineWidth = 1;
      const cx = W * .5, cy = H * 1.35;
      for (let r = H * .55; r < Math.hypot(W, H) * 1.4; r += H * .16) { ctx.beginPath(); ctx.arc(cx, cy, r, Math.PI, 2 * Math.PI); ctx.stroke(); }
      for (let a = 1; a < 12; a++) {
        const th = Math.PI + a * Math.PI / 12;
        ctx.beginPath(); ctx.moveTo(cx + Math.cos(th) * H * .55, cy + Math.sin(th) * H * .55); ctx.lineTo(cx + Math.cos(th) * W * 2, cy + Math.sin(th) * W * 2); ctx.stroke();
      }
    }

    function draw(t) {
      if (!W) return;
      const p = progress();
      const a = U.ease(U.seg(p, .04, .3)), b = U.ease(U.seg(p, .34, .6)), c = U.ease(U.seg(p, .64, .86));
      const s = t * .001, drift = (1 - b) * 7;
      ctx.clearRect(0, 0, W, H);
      graticule(1 - c * .7);

      // Posiciones del momento
      for (const q of pts) {
        const wx = q.cx + Math.sin(s * .6 + q.ph) * drift, wy = q.cy + Math.cos(s * .5 + q.ph * 1.3) * drift;
        q.hot = false;
        if (q.cl < 0) { q.x = wx; q.y = wy + a * 40; q.al = q.mag * (1 - a); }
        else {
          q.x = U.lerp(U.lerp(wx, q.kx, b), q.gx, c);
          q.y = U.lerp(U.lerp(wy, q.ky, b), q.gy, c);
          q.al = U.lerp(q.mag, 1, Math.max(a * .5, b));
        }
      }

      // Conexiones que se revelan al bajar
      const eAlpha = (.1 + .6 * b) * (1 - c);
      ctx.lineWidth = 1;
      for (const e of edges) {
        const f = U.clamp((a - e.t * .7) / .3, 0, 1);
        if (f <= 0 || eAlpha <= .01) continue;
        ctx.strokeStyle = U.rgba(COL.ink, eAlpha);
        ctx.beginPath(); ctx.moveTo(e.a.x, e.a.y); ctx.lineTo(U.lerp(e.a.x, e.b.x, f), U.lerp(e.a.y, e.b.y, f)); ctx.stroke();
      }

      // Puentes entre patrones: la conexión que nadie había visto
      const bA = b * (1 - c);
      if (bA > .01) {
        ctx.strokeStyle = U.rgba(COL.blue, bA); ctx.lineWidth = 1.5; ctx.setLineDash([5, 5]);
        BRIDGES.forEach(([i, j]) => { const A = CL[i].hub, B = CL[j].hub; ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.stroke(); });
        ctx.setLineDash([]);
      }

      // La lente: conexiones entre puntos cercanos del mismo patrón que caen bajo el cursor.
      // Solo mientras el universo sigue desordenado: ahí es donde cuesta verlas.
      if (mouse.in && b < .5 && !reduce) {
        const RL = small ? 110 : 150, near = [];
        for (const q of pts) if (q.cl >= 0 && q.al > .05) { const dm = Math.hypot(q.x - mouse.x, q.y - mouse.y); if (dm < RL) near.push([q, dm]); }
        ctx.lineWidth = 1.5;
        for (let u = 0; u < near.length; u++) for (let v = u + 1; v < near.length; v++) {
          const [A, da] = near[u], [B, db] = near[v];
          if (A.cl !== B.cl || Math.hypot(A.x - B.x, A.y - B.y) > RL * .8) continue;
          A.hot = B.hot = true;
          ctx.strokeStyle = U.rgba(COL.blue, .9 * (1 - Math.max(da, db) / RL) * (1 - 2 * b));
          ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.stroke();
          Found.add(`h${Math.min(A.i, B.i)}-${Math.max(A.i, B.i)}`);
        }
        ctx.strokeStyle = U.rgba(COL.ink, .35 * (1 - 2 * b)); ctx.lineWidth = 1; ctx.setLineDash([3, 5]);
        ctx.beginPath(); ctx.arc(mouse.x, mouse.y, RL, 0, 6.2832); ctx.stroke(); ctx.setLineDash([]);
      }

      // Puntos
      for (const q of pts) {
        if (q.al <= .01) continue;
        const top = q.cl >= 0 && CL[q.cl].rank === 0 && c > .3;
        const col = q.cl < 0 ? COL.red : (q.hot || top) ? COL.blue : COL.ink;
        ctx.globalAlpha = q.hot ? 1 : q.al;
        shape(ctx, q.k, q.x, q.y, U.lerp(q.sz, chart.d * .7, c) * (q.hot ? 1.3 : 1), col);
      }
      ctx.globalAlpha = 1;

      // Etiquetas sueltas de fuentes (se apagan al conectar)
      const tA = (1 - a) * (1 - b);
      if (tA > .01) {
        ctx.globalAlpha = tA;
        for (const q of pts) if (q.tag) label(q.tag, q.x + q.sz + 6, q.y + 3, `10px ${MONO}`, COL.muted, null, 'left');
        ctx.globalAlpha = 1;
      }

      // Nombre de cada patrón cuando se forma
      const lA = U.seg(b, .6, 1) * (1 - U.seg(c, 0, .3));
      if (lA > .01) {
        ctx.globalAlpha = lA;
        CL.forEach(cl => label(small ? cl.short : cl.name, cl.x, cl.y + cl.r + 18, `${small ? 10 : 11}px ${MONO}`, COL.ink, COL.paper));
        ctx.globalAlpha = 1;
      }

      // El análisis: dónde mirar primero
      const cA = U.seg(c, .55, 1);
      if (cA > .01) {
        ctx.globalAlpha = cA;
        ctx.strokeStyle = COL.ink; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(chart.x0, chart.base + 3); ctx.lineTo(chart.x0 + chart.w, chart.base + 3); ctx.stroke();
        const f = `${small ? 9 : 11}px ${MONO}`;
        CL.forEach(cl => {
          label(cl.short, cl.mid, chart.base + 22, f, COL.ink, null);
          label(String(cl.n), cl.mid, cl.top - 9, f, cl.rank === 0 ? COL.blue : COL.muted, null);
        });
        const first = CL.find(cl => cl.rank === 0);
        label(L.decideHere, first.mid, first.top - 34, `700 ${small ? 10 : 12}px ${MONO}`, COL.ink, COL.yellow);
        const ty = Math.max(80, chart.top - 92);
        ctx.font = `800 ${small ? 20 : 28}px ${DISPLAY}`;
        if ('fontStretch' in ctx) ctx.fontStretch = 'condensed';
        ctx.fillStyle = COL.ink; ctx.textAlign = 'left';
        ctx.fillText(L.whereFirst, chart.x0, ty);
        if ('fontStretch' in ctx) ctx.fontStretch = 'normal';
        label(small ? L.dotsSmall : L.dotsLarge, chart.x0, ty + 20, `${small ? 8 : 10}px ${MONO}`, COL.muted, null, 'left');
        ctx.globalAlpha = 1;
      }

      // Textos DOM por fase
      intro.style.opacity = 1 - U.seg(p, 0, .04);
      caps.forEach(el => {
        const on = p > +el.dataset.a + .015 && p < +el.dataset.b - .015;
        el.style.opacity = on ? 1 : 0;
        el.style.transform = `translateY(${on ? 0 : 10}px)`;
      });
      const oo = p > .9;
      outro.style.opacity = oo ? 1 : 0;
      outro.style.pointerEvents = oo ? 'auto' : 'none';
    }

    sec.addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; mouse.in = true; });
    sec.addEventListener('pointerleave', () => { mouse.in = false; });
    let rt;
    addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(build, 200); });
    const fontsReady = document.fonts ? Promise.all([document.fonts.load(`800 28px ${DISPLAY}`), document.fonts.load(`10px ${MONO}`)]).catch(() => {}) : Promise.resolve();
    fontsReady.then(() => {
      build();
      if (!reduce) loopWhileVisible(sec, draw);
    });
  }

  /* =========================================================
     Cifras que cuentan solas
     ========================================================= */
  function initCounters() {
    $('#stat-casos').dataset.count = D.casos.length;
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      const el = e.target, to = +el.dataset.count, from = el.dataset.from ? +el.dataset.from : 0, suf = el.dataset.suffix || '';
      if (to < 0) el.classList.add('neg');
      U.tween(from, to, 1800, v => { el.textContent = U.fmt(Math.round(v)) + suf; }, () => el.classList.add('done'));
    }), { threshold: 0.6 });
    document.querySelectorAll('[data-count]').forEach(el => io.observe(el));
  }

  /* =========================================================
     02 · Mapa de casos: estrellas unidas por herramientas
     ========================================================= */
  function initGraph() {
    const cv = $('#graph'), ctx = cv.getContext('2d'), tip = $('#tooltip'), wrap = $('#graph-wrap');
    const items = [...D.casos, ...D.notas];
    const skills = [...new Set(items.flatMap(x => x.etiquetas))];
    const nodes = [], links = [], byId = {};
    const add = n => { Object.assign(n, { x: 0, y: 0, vx: 0, vy: 0, nb: new Set() }); nodes.push(n); byId[n.id] = n; };
    D.casos.forEach(c => add({ id: c.id, kind: 'caso', r: c.destacado ? 10 : 7, color: D.tipos[c.tipo], label: c.corto, ref: c }));
    skills.forEach(s => add({ id: 's:' + s, kind: 'skill', r: 4.5, color: COL.ink, label: s }));
    D.notas.forEach(n => add({ id: n.id, kind: 'nota', r: 4, color: COL.red, label: n.titulo, ref: n }));
    items.forEach(it => it.etiquetas.forEach(s => {
      const a = byId[it.id], b = byId['s:' + s];
      links.push({ a, b, len: a.kind === 'caso' ? 160 : 70 });
      a.nb.add(b); b.nb.add(a);
    }));

    let W = 0, H = 0, hover = null, drag = null, filter = null, down = null;
    const R = U.rng(5);
    ({ W, H } = fitCanvas(cv));
    nodes.forEach(n => { n.x = W / 2 + (R() - 0.5) * W * 0.6; n.y = H / 2 + (R() - 0.5) * H * 0.6; });

    const matches = n => {
      if (!filter) return true;
      if (filter.startsWith('s:')) return n.id === filter || n.nb.has(byId[filter]);
      if (n.kind === 'caso') return n.ref.tipo === filter;
      if (n.kind === 'skill') return [...n.nb].some(m => m.kind === 'caso' && m.ref.tipo === filter);
      return false;
    };

    function tick(t) {
      // Escala por área: en un móvil alto y estrecho los nodos se reparten en vertical en lugar de amontonarse.
      const N = nodes.length, k = Math.min(1, Math.sqrt(W * H) / 720), small = W < 600;
      for (let i = 0; i < N; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < N; j++) {
          const b = nodes[j];
          let dx = a.x - b.x, dy = a.y - b.y, d2 = dx * dx + dy * dy;
          if (d2 < 1) { dx = R() - 0.5; dy = R() - 0.5; d2 = 1; }
          if (d2 > 250000) continue;
          // En pantallas pequeñas los casos se empujan más entre sí para que sus etiquetas no se monten.
          const boost = small && a.kind === 'caso' && b.kind === 'caso' ? 3 : 1;
          const d = Math.sqrt(d2), f = Math.min(6, 5200 * k * k * boost / d2);
          a.vx += dx / d * f; a.vy += dy / d * f; b.vx -= dx / d * f; b.vy -= dy / d * f;
        }
      }
      for (const l of links) {
        const dx = l.b.x - l.a.x, dy = l.b.y - l.a.y, d = Math.sqrt(dx * dx + dy * dy) || 1;
        const f = (d - l.len * k) * 0.012;
        l.a.vx += dx / d * f; l.a.vy += dy / d * f; l.b.vx -= dx / d * f; l.b.vy -= dy / d * f;
      }
      nodes.forEach((n, i) => {
        if (n === drag) { n.vx = n.vy = 0; return; }
        n.vx += (W / 2 - n.x) * 0.0012 + Math.sin(t * 0.0004 + i) * 0.015;
        n.vy += (H / 2 - n.y) * 0.002 + Math.cos(t * 0.0005 + i * 1.7) * 0.015;
        n.vx *= 0.86; n.vy *= 0.86;
        n.x = U.clamp(n.x + n.vx, 40, W - 40);
        n.y = U.clamp(n.y + n.vy, 30, H - 40);
      });
    }

    // Etiqueta a la derecha del nodo; si no cabe, a la izquierda (gap = distancia al centro).
    // placed: cajas de etiquetas ya dibujadas en este frame; si se pasa, la etiqueta se desplaza en vertical hasta no pisar ninguna.
    function label(text, x, y, font, color, bg, gap = 0, placed = null) {
      ctx.font = font; ctx.textAlign = 'left';
      const w = ctx.measureText(text).width;
      if (x + w > W - 10) x = x - 2 * gap - w;
      x = U.clamp(x, 8, W - w - 8);
      if (placed) {
        const hit = yy => placed.some(p => x < p.x + p.w + 6 && p.x < x + w + 6 && yy - 12 < p.y + 6 && p.y - 12 < yy + 6);
        const dy = [0, -18, 18, -36, 36, -54, 54].find(d => !hit(y + d));
        y += dy === undefined ? 0 : dy;
        placed.push({ x, y, w });
      }
      if (bg) { ctx.fillStyle = bg; ctx.fillRect(x - 4, y - 11, w + 8, 16); }
      ctx.fillStyle = color; ctx.fillText(text, x, y + 1);
      return w;
    }

    function graticule() {
      ctx.strokeStyle = U.rgba(COL.ink, .06); ctx.lineWidth = 1;
      const cx = W / 2, cy = H / 2, max = Math.hypot(W, H) / 2;
      for (let r = 90; r < max; r += 90) { ctx.beginPath(); ctx.arc(cx, cy, r, 0, 6.2832); ctx.stroke(); }
      for (let a = 0; a < 12; a++) {
        const th = a * Math.PI / 6;
        ctx.beginPath(); ctx.moveTo(cx + Math.cos(th) * 30, cy + Math.sin(th) * 30); ctx.lineTo(cx + Math.cos(th) * max, cy + Math.sin(th) * max); ctx.stroke();
      }
    }

    function draw(t) {
      tick(t);
      ctx.clearRect(0, 0, W, H);
      graticule();
      const hl = hover ? new Set([hover, ...hover.nb]) : null;
      const focus = hl || filter;
      for (const l of links) {
        const on = hl ? (l.a === hover || l.b === hover) : matches(l.a) && matches(l.b);
        ctx.strokeStyle = on && focus ? COL.blue : U.rgba(COL.ink, focus ? 0.06 : 0.22);
        ctx.lineWidth = on && focus ? 2 : 1;
        ctx.beginPath(); ctx.moveTo(l.a.x, l.a.y); ctx.lineTo(l.b.x, l.b.y); ctx.stroke();
      }
      const small = W < 600, placed = [];
      nodes.forEach((n, i) => {
        const dim = (hl && !hl.has(n)) || !matches(n);
        ctx.globalAlpha = dim ? 0.15 : 1;
        if (n.kind === 'caso') {
          const r = n === hover ? n.r * 1.3 : n.r;
          ctx.fillStyle = n.color; ctx.beginPath(); ctx.arc(n.x, n.y, r, 0, 6.2832); ctx.fill();
          ctx.strokeStyle = COL.ink; ctx.lineWidth = 1.5; ctx.stroke();
          ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(n.x, n.y, r + 5, 0, 6.2832); ctx.stroke();
          if (n === hover) {
            ctx.strokeStyle = COL.blue; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.arc(n.x, n.y, r + 10, 0, 6.2832); ctx.stroke();
            ctx.beginPath();
            [[0, -1], [0, 1], [-1, 0], [1, 0]].forEach(([dx, dy]) => { ctx.moveTo(n.x + dx * (r + 6), n.y + dy * (r + 6)); ctx.lineTo(n.x + dx * (r + 16), n.y + dy * (r + 16)); });
            ctx.stroke();
          }
          label(n.label, n.x + r + 12, n.y + 4, `800 ${small ? 13 : 16}px ${DISPLAY}`, COL.ink, n === hover ? COL.yellow : COL.white, r + 12, placed);
        } else if (n.kind === 'skill') {
          const on = n === hover || filter === n.id;
          ctx.fillStyle = on ? COL.blue : COL.white; ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, 6.2832); ctx.fill();
          ctx.strokeStyle = on ? COL.blue : COL.ink; ctx.lineWidth = 1.5; ctx.stroke();
          // En móvil las herramientas solo llevan nombre cuando están resaltadas: si no, tapan los casos.
          if (!small || on || (hl && hl.has(n))) label(n.label, n.x + n.r + 6, n.y + 3, `10px ${MONO}`, on ? COL.blue : COL.muted, null, n.r + 6);
        } else {
          const tw = 0.6 + 0.4 * Math.sin(t * 0.003 + i * 2.1);
          ctx.globalAlpha *= tw;
          ctx.fillStyle = COL.red; ctx.font = `700 ${n === hover ? 20 : 15}px ${MONO}`; ctx.textAlign = 'center';
          ctx.fillText('✱', n.x, n.y + 5);
          if (hl && hl.has(n) && n !== hover) { ctx.globalAlpha = 1; label(n.label, n.x + 10, n.y + 4, `11px ${MONO}`, COL.ink, COL.yellow, 10); }
        }
      });
      ctx.globalAlpha = 1;
    }

    function at(e) {
      const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      let best = null, bd = Infinity;
      for (const n of nodes) {
        const d = Math.hypot(n.x - x, n.y - y), hit = n.r + 9;
        if (d < hit && d < bd) { best = n; bd = d; }
      }
      return { n: best, x, y };
    }
    function showTip(n, x, y) {
      if (!n) { tip.classList.remove('on'); return; }
      let html;
      if (n.kind === 'caso') html = `<b>${U.esc(n.ref.titulo)}</b>${U.esc(n.ref.resumen)}`;
      else if (n.kind === 'nota') html = `<b>✱ ${U.esc(n.ref.titulo)}</b>${U.esc(n.ref.resumen)}`;
      else {
        const c = [...n.nb].filter(m => m.kind === 'caso').length, no = [...n.nb].filter(m => m.kind === 'nota').length;
        html = `<b>${U.esc(n.label)}</b><span class="mono">${L.skillTip(c, no)}</span>`;
      }
      tip.innerHTML = html;
      const tx = Math.min(x + 18, W - 290), ty = y + 18 > H - 100 ? y - 100 : y + 18;
      tip.style.left = Math.max(8, tx) + 'px'; tip.style.top = ty + 'px';
      tip.classList.add('on');
    }

    cv.addEventListener('pointermove', e => {
      const { n, x, y } = at(e);
      if (drag) { drag.x = x; drag.y = y; if (down && Math.hypot(x - down.x, y - down.y) > 4) down.moved = true; return; }
      hover = n; cv.style.cursor = n ? (n.kind === 'skill' ? 'pointer' : 'grab') : 'default';
      showTip(n, x, y);
    });
    cv.addEventListener('pointerleave', () => { if (!drag) { hover = null; showTip(null); } });
    cv.addEventListener('pointerdown', e => {
      const { n, x, y } = at(e);
      if (!n) return;
      drag = n; down = { x, y, moved: false }; hover = n;
      cv.setPointerCapture(e.pointerId); cv.style.cursor = 'grabbing';
    });
    cv.addEventListener('pointerup', () => {
      const n = drag, clicked = down && !down.moved;
      drag = null; down = null;
      if (!n || !clicked) return;
      if (n.kind === 'caso') openCase(n.id);
      else if (n.kind === 'nota') openNote(n.id);
      else setFilter(filter === n.id ? null : n.id);
    });

    // Filtros por tipo y vista de lista
    const fbox = $('#filters'), list = $('#case-list');
    fbox.innerHTML = `<button type="button" class="chip on" data-f="">${L.all}</button>` +
      Object.entries(D.tipos).filter(([t]) => D.casos.some(c => c.tipo === t))
        .map(([t, c]) => `<button type="button" class="chip" data-f="${U.esc(t)}"><i style="background:${c}"></i>${U.esc(t)}</button>`).join('') +
      `<button type="button" class="chip view" id="view-toggle">${L.asList}</button>`;
    function setFilter(f) {
      filter = f || null;
      fbox.querySelectorAll('[data-f]').forEach(b => b.classList.toggle('on', (b.dataset.f || null) === filter));
      renderList();
    }
    fbox.addEventListener('click', e => {
      const b = e.target.closest('.chip');
      if (!b) return;
      if (b.id === 'view-toggle') { showList(list.hidden); return; }
      setFilter(b.dataset.f);
    });
    function renderList() {
      const cs = D.casos.filter(c => !filter || (filter.startsWith('s:') ? c.etiquetas.includes(filter.slice(2)) : c.tipo === filter));
      list.innerHTML = `<table class="tbl"><thead><tr><th></th><th>${L.thCase}</th><th>${L.thType}</th><th>${L.thTools}</th><th>${L.thDemo}</th></tr></thead><tbody>` +
        cs.map((c, i) => `<tr data-id="${c.id}" tabindex="0">
          <td>${String(i + 1).padStart(2, '0')}</td>
          <td><strong>${U.esc(c.titulo)}</strong><small>${U.esc(c.resumen)}</small></td>
          <td><span class="t"><i style="background:${D.tipos[c.tipo]}"></i>${U.esc(c.tipo)}</span></td>
          <td class="mono" style="font-size:11px">${c.etiquetas.map(U.esc).join(' · ')}</td>
          <td class="mono">${c.demo ? '✓' : ''}</td></tr>`).join('') + '</tbody></table>';
    }
    list.addEventListener('click', e => { const r = e.target.closest('tr[data-id]'); if (r) openCase(r.dataset.id); });
    list.addEventListener('keydown', e => { const r = e.target.closest('tr[data-id]'); if (r && e.key === 'Enter') openCase(r.dataset.id); });
    renderList();

    // En el móvil la lista va primero: los nodos son pequeños para el dedo y el mapa queda como opción.
    function showList(on) {
      list.hidden = !on; wrap.hidden = on;
      $('#view-toggle').textContent = on ? L.asMap : L.asList;
      if (!on) refit();
    }
    function refit() {
      const oldW = W, oldH = H;
      ({ W, H } = fitCanvas(cv));
      if (!oldW || !oldH) nodes.forEach(n => { n.x = W / 2 + (R() - 0.5) * W * 0.6; n.y = H / 2 + (R() - 0.5) * H * 0.6; });
      else nodes.forEach(n => { n.x *= W / oldW; n.y *= H / oldH; });
    }
    if (matchMedia('(max-width: 560px)').matches) showList(true);

    let rt;
    addEventListener('resize', () => {
      clearTimeout(rt);
      rt = setTimeout(() => { if (!wrap.hidden) refit(); }, 150);
    });
    if (reduce) { for (let i = 0; i < 400; i++) tick(i * 16); draw(0); }
    else loopWhileVisible(wrap, draw);
  }

  /* =========================================================
     Notas en cinta
     ========================================================= */
  function initNotes() {
    const html = D.notas.map(n => `<button type="button" class="note" data-id="${n.id}">${U.esc(n.titulo)}</button>`).join('');
    const track = $('#notes-track');
    track.innerHTML = html + html.replace(/<button/g, '<button tabindex="-1" aria-hidden="true"');
    track.addEventListener('click', e => { const b = e.target.closest('.note'); if (b) openNote(b.dataset.id); });
  }

  /* =========================================================
     Ficha lateral: cada caso es una estrella con sus coordenadas
     ========================================================= */
  const drawer = $('#drawer'), body = $('#drawer-body'), overlay = $('#overlay'), dtab = $('#drawer-tab');
  let lastFocus = null;
  function coords(id) {
    let h = 7;
    for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    const ra = h % 24, m = (h >>> 5) % 60, dec = ((h >>> 11) % 170) - 85;
    return `α ${String(ra).padStart(2, '0')}h ${String(m).padStart(2, '0')}m · δ ${dec < 0 ? '−' : '+'}${Math.abs(dec)}°`;
  }
  function openDrawer(html, hash) {
    lastFocus = document.activeElement;
    body.innerHTML = html;
    dtab.textContent = `${L.card} · ${hash} · ${coords(hash)}`;
    drawer.scrollTop = 0;
    overlay.hidden = false;
    requestAnimationFrame(() => overlay.classList.add('on'));
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('locked');
    $('#drawer-close').focus({ preventScroll: true });
    history.replaceState(null, '', '#' + hash);
  }
  // keepHash: se cierra porque el enlace lleva a una sección, así que la URL ya es la buena.
  function closeDrawer(keepHash = false) {
    if (!drawer.classList.contains('open')) return false;
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    overlay.classList.remove('on');
    setTimeout(() => { overlay.hidden = true; body.innerHTML = ''; }, 350);
    document.body.classList.remove('locked');
    if (!keepHash) history.replaceState(null, '', location.pathname + location.search);
    if (lastFocus && !keepHash) lastFocus.focus({ preventScroll: true });
    return true;
  }
  // Texto oscuro sobre colores claros (amarillo, gris), blanco sobre el resto.
  function isLight(hex) {
    const n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    return 0.299 * r + 0.587 * g + 0.114 * b > 150;
  }
  function openCase(id) {
    const c = D.casos.find(x => x.id === id);
    if (!c) return;
    const sec = (t, v) => v ? `<div><dt>${t}</dt><dd>${v}</dd></div>` : '';
    const light = isLight(D.tipos[c.tipo]);
    openDrawer(`
      <p class="tag mono" style="background:${D.tipos[c.tipo]};color:${light ? '#111' : '#fff'}">${U.esc(c.tipo)} · ${L.caseTag}</p>
      <h2 id="drawer-title">${U.esc(c.titulo)}</h2>
      <p class="lead">${U.esc(c.resumen)}</p>
      <div class="tags">${c.etiquetas.map(t => `<span>${U.esc(t)}</span>`).join('')}</div>
      ${c.demo ? '<div class="demo" id="demo-root"></div>' : ''}
      <dl class="case-body">
        ${sec(L.sec.contexto, U.esc(c.contexto))}
        ${sec(L.sec.reto, U.esc(c.reto))}
        ${sec(L.sec.enfoque, `<ul>${c.enfoque.map(e => `<li>${U.esc(e)}</li>`).join('')}</ul>`)}
        ${sec(L.sec.resultado, U.esc(c.resultado))}
        ${sec(L.sec.validacion, U.esc(c.validacion))}
        ${sec(L.sec.aprendizaje, `<blockquote>${U.esc(c.aprendizaje)}</blockquote>`)}
      </dl>`, c.id);
    if (c.demo && window.DEMOS[c.demo]) window.DEMOS[c.demo]($('#demo-root'));
  }
  function openNote(id) {
    const n = D.notas.find(x => x.id === id);
    if (!n) return;
    openDrawer(`
      <p class="tag mono" style="background:var(--red)">${L.note}</p>
      <h2 id="drawer-title">${U.esc(n.titulo)}</h2>
      <p class="lead">${U.esc(n.resumen)}</p>
      <div class="tags">${n.etiquetas.map(t => `<span>${U.esc(t)}</span>`).join('')}</div>
      <p class="soon">${L.noteSoon}</p>`, n.id);
  }
  function openProject(id) {
    const p = D.proyectos.find(x => x.id === id);
    if (!p) return;
    const sec = (t, v) => v ? `<div><dt>${t}</dt><dd>${v}</dd></div>` : '';
    openDrawer(`
      <p class="tag mono" style="background:var(--blue)">${L.project} · ${U.esc(p.tipo)}</p>
      <h2 id="drawer-title">${U.esc(p.titulo)}</h2>
      <p class="lead">${U.esc(p.resumen)}</p>
      <div class="tags">${p.etiquetas.map(t => `<span>${U.esc(t)}</span>`).join('')}</div>
      ${p.imagen ? `<figure class="proj-fig"><img src="${p.imagen.src}" alt="${U.esc(p.imagen.alt)}"><figcaption class="mono">${U.esc(p.imagen.pie)}</figcaption></figure>` : ''}
      ${p.demo ? '<div class="demo" id="demo-root"></div>' : ''}
      <dl class="case-body">
        ${sec(L.sec.pregunta, U.esc(p.pregunta))}
        ${sec(L.sec.enfoque, `<ul>${p.enfoque.map(e => `<li>${U.esc(e)}</li>`).join('')}</ul>`)}
        ${sec(L.sec.resultado, U.esc(p.resultado))}
        ${sec(L.sec.hallazgo, U.esc(p.hallazgo))}
        ${sec(L.sec.validacion, U.esc(p.validacion))}
        ${sec(L.sec.limites, U.esc(p.limites))}
        ${sec(L.sec.aprendizaje, `<blockquote>${U.esc(p.aprendizaje)}</blockquote>`)}
      </dl>
      ${p.fuente ? `<p class="foot mono" style="margin-top:24px">${U.esc(p.fuente)}</p>` : ''}`, p.id);
    if (p.demo && window.DEMOS[p.demo]) window.DEMOS[p.demo]($('#demo-root'));
  }
  $('#drawer-close').addEventListener('click', () => closeDrawer());
  overlay.addEventListener('click', () => closeDrawer());
  addEventListener('keydown', e => { if (e.key === 'Escape') closeDrawer(); });

  /* =========================================================
     03 · Método: la estrella activa recorre la ruta
     ========================================================= */
  function initPipeline() {
    const steps = [...document.querySelectorAll('#pipeline li')];
    let i = 0, timer = 0;
    const go = () => { steps.forEach((s, j) => s.classList.toggle('active', j === i)); i = (i + 1) % steps.length; };
    new IntersectionObserver(([e]) => {
      clearInterval(timer);
      if (e.isIntersecting) { go(); if (!reduce) timer = setInterval(go, 1600); }
    }, { threshold: 0.3 }).observe($('#pipeline'));
  }

  /* =========================================================
     04 · Proyectos personales
     ========================================================= */
  function initProjects() {
    const grid = $('#proj-grid');
    grid.innerHTML = D.proyectos.map((p, i) => `
      <button type="button" class="proj${i === 0 ? ' wide' : ''}" data-id="${p.id}">
        ${p.portada ? `<img src="${p.portada}" alt="" loading="lazy">` : ''}
        <span class="proj-body">
          <span class="tag mono">${U.esc(p.tipo)}</span>
          <span class="proj-title">${U.esc(p.titulo)}</span>
          <span class="proj-q">${U.esc(p.pregunta)}</span>
          ${i === 0 ? `<span class="proj-sum">${U.esc(p.resumen)}</span>` : ''}
          <span class="proj-stats">${p.cifras.map(([v, l]) => `<span><b>${U.esc(v)}</b><small class="mono">${U.esc(l)}</small></span>`).join('')}</span>
          <span class="proj-foot mono"><span>${p.etiquetas.slice(0, 4).map(U.esc).join(' · ')}</span><span class="go">${L.openCard}</span></span>
        </span>
      </button>`).join('');
    grid.addEventListener('click', e => { const b = e.target.closest('.proj'); if (b) openProject(b.dataset.id); });
    $('#apps-list').innerHTML = D.apps.map(a => `
      <li><b>${U.esc(a.titulo)}</b><span>${U.esc(a.resumen)}</span><small class="mono">${U.esc(a.stack)}</small></li>`).join('');
  }

  function initNav() {
    const nav = $('.nav'), links = [...nav.querySelectorAll('a')];
    // En pantallas estrechas el menú se desplaza: difumina el borde si queda algo a la derecha
    // y mantiene visible el enlace de la sección actual.
    const hint = () => nav.classList.toggle('more', nav.scrollLeft + nav.clientWidth < nav.scrollWidth - 2);
    nav.addEventListener('scroll', hint, { passive: true });
    addEventListener('resize', hint);
    hint();
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      links.forEach(a => {
        const on = a.dataset.nav === e.target.dataset.nav;
        a.classList.toggle('on', on);
        if (on && nav.scrollWidth > nav.clientWidth) nav.scrollTo({ left: a.offsetLeft - (nav.clientWidth - a.offsetWidth) / 2, behavior: reduce ? 'auto' : 'smooth' });
      });
    }), { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main > section').forEach(s => io.observe(s));
  }

  const ph = $('.profile-head span:last-child');
  if (ph) ph.textContent = coords(D.autor.toLowerCase());

  initSky();
  initHero();
  initCounters();
  initGraph();
  initNotes();
  initPipeline();
  initProjects();
  initNav();

  // Enlaces directos a una ficha (#id): al cargar y también al seguir un enlace sin recargar.
  function route() {
    const h = decodeURIComponent(location.hash.slice(1));
    if (D.casos.some(c => c.id === h)) openCase(h);
    else if (D.notas.some(n => n.id === h)) openNote(h);
    else if (D.proyectos.some(p => p.id === h)) openProject(h);
    // Un enlace a una sección con una ficha abierta: se cierra y se va a la sección.
    else if (closeDrawer(true)) document.getElementById(h)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  }
  addEventListener('hashchange', route);
  route();
})();
