// Utilidades comunes y mini demos de cada caso. Todos los datos son ficticios y se generan con semilla fija.
(() => {
  'use strict';

  const U = window.U = {
    rng(seed) {
      let a = seed >>> 0;
      return () => {
        a = (a + 0x6D2B79F5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    },
    lerp: (a, b, t) => a + (b - a) * t,
    clamp: (v, a, b) => Math.max(a, Math.min(b, v)),
    seg: (p, a, b) => Math.max(0, Math.min(1, (p - a) / (b - a))),
    ease: t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
    easeOut: t => 1 - Math.pow(1 - t, 3),
    shuffle(arr, R) {
      for (let i = arr.length - 1; i > 0; i--) {
        const j = (R() * (i + 1)) | 0;
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      return arr;
    },
    rgba(hex, a) {
      const n = parseInt(hex.slice(1), 16);
      return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
    },
    mix(h1, h2, t) {
      const a = parseInt(h1.slice(1), 16), b = parseInt(h2.slice(1), 16);
      const c = s => Math.round(U.lerp((a >> s) & 255, (b >> s) & 255, t));
      return `rgb(${c(16)},${c(8)},${c(0)})`;
    },
    esc: s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])),
    fmt: (v, d = 0) => v.toLocaleString('es-ES', { minimumFractionDigits: d, maximumFractionDigits: d }).replace('-', '−'),
    reduce: matchMedia('(prefers-reduced-motion: reduce)').matches,
    // Anima un número de "from" a "to" y llama a cb con el valor en cada frame.
    tween(from, to, ms, cb, done) {
      if (U.reduce || ms <= 0) { cb(to); if (done) done(); return; }
      const t0 = performance.now();
      const step = t => {
        const k = U.clamp((t - t0) / ms, 0, 1);
        cb(U.lerp(from, to, U.easeOut(k)));
        if (k < 1) requestAnimationFrame(step); else if (done) done();
      };
      requestAnimationFrame(step);
    }
  };

  // Paleta de hoja de cálculo: tinta, azul de selección, rojo de negativos, amarillo de resaltado.
  const C = {
    signal: '#1F3BFF', violet: '#9A988F', noise: '#D7261E', amber: '#E0B400', pos: '#1F3BFF',
    text: '#111111', muted: '#6B6A64', line: '#E2E0D7', panel2: '#F7F6F1', yellow: '#FFE24A'
  };
  const MONO = 'font-family="Martian Mono, monospace"';
  const head = (t, tag = 'datos ficticios · interactivo') => `<div class="demo-head"><span>${t}</span><span class="live">${tag}</span></div>`;
  const poly = pts => pts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ');
  const mean = a => a.reduce((s, v) => s + v, 0) / a.length;

  /* ---------- Backtest: modelo frente a referencia ingenua ---------- */
  function backtest(root) {
    const R = U.rng(42), M = 48, act = [];
    for (let m = 0; m < M; m++) act.push(100 + 0.55 * m + 16 * Math.sin(2 * Math.PI * (m + 3) / 12) + (R() - 0.5) * 18);

    // Entrena con los meses 0..k-1 y prevé k..k+11.
    function forecast(k) {
      const last = act.slice(k - 12, k), prev = act.slice(k - 24, k - 12);
      const lvl = mean(last), tr = (lvl - mean(prev)) / 12;
      const idx = Array(12).fill(0), cnt = Array(12).fill(0);
      for (let s = k - 24; s < k; s += 12) {
        const blk = act.slice(s, s + 12), bm = mean(blk);
        blk.forEach((v, i) => { const moy = (s + i) % 12; idx[moy] += v / bm; cnt[moy]++; });
      }
      const naive = [], model = [];
      for (let h = 0; h < 12 && k + h < M; h++) {
        naive.push(act[k - 12 + h]);
        model.push((lvl + tr * (h + 6.5)) * idx[(k + h) % 12] / cnt[(k + h) % 12]);
      }
      return { naive, model };
    }
    const wape = (f, k) => {
      let e = 0, s = 0;
      f.forEach((v, h) => { e += Math.abs(act[k + h] - v); s += act[k + h]; });
      return e / s * 100;
    };

    root.innerHTML = head('Backtest · ¿bate el modelo a la referencia ingenua?') + `
      <svg viewBox="0 0 600 282" role="img" aria-label="Ventas reales y dos previsiones"></svg>
      <div class="demo-ctrl">
        <label class="mono">corte: mes <b class="k"></b>
          <input type="range" min="24" max="36" value="30" aria-label="Mes de corte del backtest"></label>
        <div class="score">
          <div><b class="e-naive" style="color:${C.violet}"></b><span>error ingenua</span></div>
          <div><b class="e-model" style="color:${C.signal}"></b><span>error modelo</span></div>
        </div>
      </div>
      <p class="verdict"></p>`;

    const svg = root.querySelector('svg'), inp = root.querySelector('input');
    const X0 = 40, X1 = 588, Y0 = 20, Y1 = 232;
    const lo = Math.min(...act) * 0.92, hi = Math.max(...act) * 1.04;
    const x = m => X0 + (X1 - X0) * m / (M - 1), y = v => Y1 - (Y1 - Y0) * (v - lo) / (hi - lo);
    let first = true;

    function render() {
      const k = +inp.value, { naive, model } = forecast(k);
      const en = wape(naive, k), em = wape(model, k);
      const anim = first ? 'draw' : '';
      let g = '';
      for (let i = 0; i <= 4; i++) {
        const v = lo + (hi - lo) * i / 4;
        g += `<line x1="${X0}" x2="${X1}" y1="${y(v)}" y2="${y(v)}" stroke="${C.line}"/>`;
        g += `<text x="${X0 - 8}" y="${y(v) + 4}" fill="${C.muted}" font-size="10" text-anchor="end" ${MONO}>${Math.round(v)}</text>`;
      }
      for (let m = 0; m < M; m += 6) g += `<text x="${x(m)}" y="${Y1 + 20}" fill="${C.muted}" font-size="10" text-anchor="middle" ${MONO}>M${m + 1}</text>`;
      g += `<rect x="${x(k)}" y="${Y0}" width="${x(k + 11) - x(k)}" height="${Y1 - Y0}" fill="${U.rgba(C.yellow, 0.35)}"/>`;
      g += `<line x1="${x(k)}" x2="${x(k)}" y1="${Y0}" y2="${Y1}" stroke="${C.signal}" stroke-dasharray="3 4"/>`;
      g += `<text x="${x(k) + 6}" y="${Y0 + 12}" fill="${C.signal}" font-size="11" ${MONO}>prueba →</text>`;
      g += `<text x="${x(k) - 6}" y="${Y0 + 12}" fill="${C.muted}" font-size="11" text-anchor="end" ${MONO}>← entrena</text>`;
      g += `<polyline class="${anim}" pathLength="1" fill="none" stroke="${C.text}" stroke-width="1.6" points="${poly(act.map((v, m) => [x(m), y(v)]))}"/>`;
      g += `<polyline class="${anim}" style="animation-delay:.5s" pathLength="1" fill="none" stroke="${C.violet}" stroke-width="2" points="${poly(naive.map((v, h) => [x(k + h), y(v)]))}"/>`;
      g += `<polyline class="${anim}" style="animation-delay:.8s" pathLength="1" fill="none" stroke="${C.signal}" stroke-width="2.6" points="${poly(model.map((v, h) => [x(k + h), y(v)]))}"/>`;
      g += `<g font-size="11" ${MONO}><text x="${X0}" y="${Y1 + 44}"><tspan fill="${C.text}">— real</tspan><tspan fill="${C.violet}" dx="12">— ingenua</tspan><tspan fill="${C.signal}" dx="12">— modelo</tspan></text></g>`;
      svg.innerHTML = g;
      first = false;

      root.querySelector('.k').textContent = k;
      root.querySelector('.e-naive').textContent = U.fmt(en, 1) + ' %';
      root.querySelector('.e-model').textContent = U.fmt(em, 1) + ' %';
      const v = root.querySelector('.verdict');
      if (em < en) { v.className = 'verdict ok'; v.textContent = `✓ El modelo gana por ${U.fmt(en - em, 1)} puntos: se usa.`; }
      else { v.className = 'verdict ko'; v.textContent = '✗ Gana la referencia ingenua: el modelo no se usa.'; }
    }
    inp.addEventListener('input', render);
    render();
  }

  /* ---------- Puente: del resultado de gestión al contable ---------- */
  function puente(root) {
    const base = [
      ['Gestión', 100, true], ['Ventas', -11], ['Coste', -46],
      ['Ingresos', 15], ['Gastos', -6], ['Contable', 52, true]
    ];
    let broken = false;
    root.innerHTML = head('Puente · del resultado de gestión al contable') + `
      <svg viewBox="0 0 600 270" role="img" aria-label="Gráfico de cascada del puente"></svg>
      <div class="demo-ctrl">
        <div class="check mono">comprobación <b class="chk">—</b><span class="msg"></span></div>
        <button class="chip brk" type="button">Romper un dato</button>
      </div>
      <p class="verdict">Gestión + ajustes − contable. Tiene que dar 0.</p>`;
    const svg = root.querySelector('svg'), chk = root.querySelector('.chk'), msg = root.querySelector('.msg');
    const btn = root.querySelector('.brk');

    function render() {
      const st = base.map(s => s.slice());
      if (broken) st[2][1] = -41;
      const X0 = 16, X1 = 592, Y0 = 26, Y1 = 226, n = st.length, gap = (X1 - X0) / n, bw = gap * 0.58;
      const y = v => Y1 - (Y1 - Y0) * v / 110;
      let cum = 0, g = '', prevEnd = null;
      st.forEach(([label, v, total], i) => {
        let a, b, col;
        if (total) { a = 0; b = v; col = C.text; }
        else { a = cum; b = cum + v; col = v < 0 ? C.noise : C.pos; }
        const level = total ? v : b;
        const xx = X0 + gap * i + (gap - bw) / 2, top = y(Math.max(a, b)), h = Math.max(1, Math.abs(y(a) - y(b)));
        if (prevEnd !== null) {
          g += `<line class="rise" style="animation-delay:${i * 0.22}s" x1="${prevEnd.x}" x2="${xx}" y1="${y(prevEnd.v)}" y2="${y(prevEnd.v)}" stroke="${C.muted}" stroke-dasharray="3 3"/>`;
        }
        const txt = total ? v : (v > 0 ? '+' : '−') + Math.abs(v);
        g += `<g class="rise" style="animation-delay:${i * 0.22}s">
          <rect x="${xx}" y="${top}" width="${bw}" height="${h}" fill="${col}" stroke="${C.text}" stroke-width="1.5"/>
          <text x="${xx + bw / 2}" y="${top - 8}" fill="${total ? C.text : col}" font-size="13" text-anchor="middle" ${MONO}>${txt}</text></g>`;
        g += `<text x="${xx + bw / 2}" y="${Y1 + 22}" fill="${C.muted}" font-size="12" text-anchor="middle">${label}</text>`;
        cum = level;
        prevEnd = { x: xx + bw, v: level };
      });
      // El último ajuste deja el acumulado en cum antes del total contable.
      const beforeTotal = st.slice(0, -1).reduce((s, [, v]) => s + v, 0);
      const diff = beforeTotal - st[st.length - 1][1];
      svg.innerHTML = g;
      msg.textContent = '';
      chk.className = 'chk';
      setTimeout(() => {
        U.tween(37, diff, 1100, v => { chk.textContent = U.fmt(v); }, () => {
          if (diff === 0) { chk.className = 'chk ok'; msg.className = 'msg ok'; msg.textContent = '✓ cuadra'; }
          else { chk.className = 'chk ko'; msg.className = 'msg ko'; msg.textContent = `✗ no cuadra: faltan ${diff} por explicar`; }
        });
      }, U.reduce ? 0 : 1300);
    }
    btn.addEventListener('click', () => {
      broken = !broken;
      btn.textContent = broken ? 'Arreglar el dato' : 'Romper un dato';
      render();
    });
    render();
  }

  /* ---------- Mapa de calor de llamadas ---------- */
  function heatmap(root) {
    // Horario genérico: franjas de media hora sin horas reales, igual para los cinco días.
    const days = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'], ab = ['L', 'M', 'X', 'J', 'V'];
    const prof = [4, 8, 10, 11, 11, 10, 8, 6, 7, 9, 9, 8, 6, 4, 2.6, 1.1];
    const dayF = [1.05, 1, 1, 0.97, 0.9], R = U.rng(9), S = prof.length;
    const val = days.map((_, d) => prof.map(p => p * dayF[d] * (0.85 + R() * 0.3)));
    const max = Math.max(...val.flat());
    const slot = s => s === S - 1 ? 'última media hora' : `franja ${s + 1} de ${S}`;

    root.innerHTML = head('Llamadas por media hora · media por día') + `
      <svg viewBox="0 0 600 236" role="img" aria-label="Mapa de calor de llamadas por día y franja"></svg>
      <p class="verdict info">Pasa el ratón por una celda.</p>`;
    const svg = root.querySelector('svg'), info = root.querySelector('.info');
    const X0 = 30, X1 = 592, Y0 = 34, cw = (X1 - X0) / S, ch = 30;
    let g = '';
    val.forEach((row, d) => {
      g += `<text x="${X0 - 10}" y="${Y0 + d * ch + ch / 2 + 4}" fill="${C.muted}" font-size="11" text-anchor="end" ${MONO}>${ab[d]}</text>`;
      row.forEach((v, s) => {
        const fill = U.mix('#FFFFFF', C.signal, Math.pow(v / max, 0.9));
        g += `<rect class="cell" style="animation-delay:${s * 30}ms" data-d="${d}" data-s="${s}" x="${X0 + s * cw}" y="${Y0 + d * ch}" width="${cw}" height="${ch}" fill="${fill}" stroke="${C.line}"/>`;
      });
    });
    [[0, 'start', 'apertura'], [S / 2, 'middle', 'mediodía'], [S, 'end', 'cierre']].forEach(([s, anchor, t]) => {
      g += `<text x="${X0 + s * cw}" y="${Y0 + 5 * ch + 18}" fill="${C.muted}" font-size="10" text-anchor="${anchor}" ${MONO}>${t}</text>`;
    });
    const xh = X0 + (S - 1) * cw;
    g += `<rect x="${xh - 1}" y="${Y0 - 1}" width="${cw + 2}" height="${5 * ch + 2}" fill="none" stroke="${C.text}" stroke-width="2" stroke-dasharray="5 3"><animate attributeName="stroke-dashoffset" from="0" to="16" dur=".6s" repeatCount="indefinite"/></rect>`;
    g += `<rect x="${xh + cw - 196}" y="${Y0 - 24}" width="196" height="18" fill="${C.yellow}" stroke="${C.text}"/>`;
    g += `<text x="${xh + cw - 6}" y="${Y0 - 11}" fill="${C.text}" font-size="10" text-anchor="end" ${MONO}>última media hora ¿cerrar?</text>`;
    svg.innerHTML = g;
    svg.addEventListener('mouseover', e => {
      const r = e.target.closest('rect.cell');
      if (!r) return;
      const d = +r.dataset.d, s = +r.dataset.s;
      info.className = 'verdict info' + (s === S - 1 ? ' ko' : '');
      info.textContent = `${days[d]} · ${slot(s)} · ${U.fmt(val[d][s], 1)} llamadas por día`;
    });
  }

  /* ---------- Telaraña de cumplimiento de objetivos ---------- */
  function telarana(root) {
    const ax = ['Llamadas', 'Ofertas', 'Pedidos', 'Seguimiento', 'Cobertura', 'Respuesta'];
    const sets = {
      'Media del equipo': [0.92, 0.97, 0.9, 1.02, 0.88, 0.95],
      'Persona A': [1.18, 0.78, 0.96, 1.22, 0.7, 1.05],
      'Persona B': [0.62, 1.15, 1.08, 0.74, 1.1, 0.83]
    };
    const keys = Object.keys(sets);
    root.innerHTML = head('Telaraña · cumplimiento de objetivos (1 = objetivo)') + `
      <div class="radar-wrap">
        <svg viewBox="0 0 380 320" role="img" aria-label="Gráfico de telaraña"></svg>
        <div class="seg-btns">${keys.map((k, i) => `<button type="button" class="chip${i ? '' : ' on'}" data-k="${k}">${k}</button>`).join('')}</div>
      </div>
      <p class="verdict info"></p>`;
    const svg = root.querySelector('svg'), info = root.querySelector('.info');
    const cx = 190, cy = 160, RM = 112, VM = 1.3, n = ax.length;
    const ang = i => -Math.PI / 2 + i * 2 * Math.PI / n;
    const pt = (i, v) => [cx + Math.cos(ang(i)) * RM * v / VM, cy + Math.sin(ang(i)) * RM * v / VM];
    let g = '';
    [0.5, 1, 1.3].forEach(r => {
      const ring = poly(ax.map((_, i) => pt(i, r)));
      g += r === 1
        ? `<polygon points="${ring}" fill="none" stroke="${C.text}" stroke-width="1.5" stroke-dasharray="4 4"/>`
        : `<polygon points="${ring}" fill="none" stroke="${C.line}"/>`;
    });
    ax.forEach((a, i) => {
      const [ex, ey] = pt(i, VM), [lx, ly] = pt(i, VM + 0.2);
      const anchor = Math.abs(Math.cos(ang(i))) < 0.2 ? 'middle' : Math.cos(ang(i)) > 0 ? 'start' : 'end';
      g += `<line x1="${cx}" y1="${cy}" x2="${ex}" y2="${ey}" stroke="${C.line}"/>`;
      g += `<text x="${lx}" y="${ly + 4}" fill="${C.muted}" font-size="12" text-anchor="${anchor}">${a}</text>`;
    });
    g += `<text x="${pt(0, 1)[0] + 8}" y="${pt(0, 1)[1] - 4}" fill="${C.text}" font-size="9" ${MONO}>objetivo = 1</text>`;
    g += `<polygon class="shape" fill="${U.rgba(C.signal, 0.16)}" stroke="${C.signal}" stroke-width="2.5"/>`;
    g += ax.map((_, i) => `<rect class="dot" data-i="${i}" width="9" height="9" fill="${C.text}" stroke="${C.text}"/>`).join('');
    svg.innerHTML = g;
    const shape = svg.querySelector('.shape'), dots = [...svg.querySelectorAll('.dot')];
    let cur = ax.map(() => 0);
    const draw = vals => {
      shape.setAttribute('points', poly(vals.map((v, i) => pt(i, v))));
      vals.forEach((v, i) => { const [px, py] = pt(i, v); dots[i].setAttribute('x', px - 4.5); dots[i].setAttribute('y', py - 4.5); dots[i].setAttribute('fill', v >= 1 ? C.signal : C.noise); });
    };
    function show(k) {
      const from = cur.slice(), to = sets[k];
      U.tween(0, 1, 700, t => { cur = from.map((v, i) => U.lerp(v, to[i], t)); draw(cur); });
      const up = ax.filter((_, i) => to[i] >= 1), down = ax.filter((_, i) => to[i] < 1);
      info.innerHTML = `<span class="ok">▲ ${up.join(', ') || '—'}</span> &nbsp; <span class="ko">▼ ${down.join(', ') || '—'}</span>`;
      root.querySelectorAll('.chip').forEach(b => b.classList.toggle('on', b.dataset.k === k));
    }
    root.querySelector('.seg-btns').addEventListener('click', e => { const b = e.target.closest('.chip'); if (b) show(b.dataset.k); });
    show(keys[0]);
  }

  /* ---------- Antes y después de una limpieza ---------- */
  function rediseno(root) {
    const rows = [['Memoria', 38], ['Tablas', 63], ['Columnas', 82], ['Medidas', 43]];
    root.innerHTML = head('Antes → después · el mismo informe, auditado') + `
      <div class="bars">${rows.map(([l, p]) => `
        <div class="row"><span>${l}</span>
          <div class="track2"><div class="before"></div><div class="after" data-p="${100 - p}"></div></div>
          <b data-p="${p}">0 %</b></div>`).join('')}</div>
      <div class="demo-ctrl"><span class="muted">Rayado = antes. Color = lo que queda después.</span>
        <button type="button" class="chip again">Repetir</button></div>`;
    function play() {
      root.querySelectorAll('.after').forEach(el => {
        el.style.transition = 'none'; el.style.width = '100%';
        void el.offsetWidth;
        el.style.transition = '';
        requestAnimationFrame(() => { el.style.width = el.dataset.p + '%'; });
      });
      root.querySelectorAll('b[data-p]').forEach(b => {
        U.tween(0, +b.dataset.p, 1600, v => { b.textContent = '−' + Math.round(v) + ' %'; });
      });
    }
    root.querySelector('.again').addEventListener('click', play);
    setTimeout(play, 250);
  }

  // Vuelve a dibujar cuando el ancho cruza el corte de pantalla estrecha (al abrir la ficha o girar el móvil).
  function onNarrowChange(root, render) {
    let narrow = root.clientWidth < 520;
    new ResizeObserver(() => {
      const n = root.clientWidth < 520;
      if (n !== narrow) { narrow = n; render(); }
    }).observe(root);
  }

  /* ---------- Reglas de calidad: filas afectadas frente a su umbral (datos públicos reales) ---------- */
  function reglas(root) {
    const R = [
      ['R01', 'Precio no positivo', 'rechazar', 0.582, 1.0],
      ['R02', 'Cantidad negativa sin ser abono', 'rechazar', 0.324, 1.0],
      ['R03', 'Línea duplicada exacta', 'rechazar', 3.217, 5.0],
      ['R05', 'Sin cliente', 'marcar', 22.767, 30.0],
      ['R06', 'Sin descripción', 'marcar', 0.411, 1.0],
      ['R07', 'Portes, comisiones y ajustes', 'marcar', 0.571, 2.0],
      ['R08', 'Factura de abono', 'informar', 1.826, null],
      ['R11', 'País sin especificar', 'marcar', 0.071, 1.0]
    ];
    const SEV = { rechazar: C.noise, marcar: C.signal, informar: C.violet };
    let sel = 'todas';
    root.innerHTML = head('Reglas de calidad · % de líneas afectadas y su umbral', 'datos públicos · interactivo') + `
      <div class="demo-ctrl" style="margin-top:0;margin-bottom:6px"><div class="seg-btns">${['todas', 'rechazar', 'marcar', 'informar'].map(k =>
        `<button type="button" class="chip" data-k="${k}"><i style="background:${SEV[k] || C.text}"></i>${k}</button>`).join('')}</div></div>
      <svg viewBox="0 0 600 300" role="img" aria-label="Barras de líneas afectadas por cada regla, con su umbral"></svg>
      <p class="verdict"></p>`;
    const svg = root.querySelector('svg'), verdict = root.querySelector('.verdict');
    // Escala con raíz cuadrada: «Sin cliente» (23 %) no aplasta las reglas de menos del 1 %.
    // En pantallas estrechas el nombre va encima de la barra para que el texto se lea.
    function render() {
      const narrow = root.clientWidth < 520, W = narrow ? 360 : 600;
      const X0 = narrow ? 0 : 230, X1 = narrow ? 290 : 525, x = v => X0 + (X1 - X0) * Math.sqrt(v / 30);
      const rows = R.filter(r => sel === 'todas' || r[2] === sel), rh = narrow ? 46 : 34, Y0 = 14, by = narrow ? 18 : 5;
      let g = [0, 1, 5, 30].map(v => `<line x1="${x(v)}" x2="${x(v)}" y1="${Y0 - 6}" y2="${Y0 + rh * rows.length}" stroke="${C.line}"/>
        <text x="${x(v)}" y="${Y0 + rh * rows.length + 16}" font-size="11" fill="${C.muted}" text-anchor="${v ? 'middle' : 'start'}" ${MONO}>${v} %</text>`).join('');
      rows.forEach(([id, name, sev, pct, thr], i) => {
        const y = Y0 + i * rh, col = SEV[sev];
        g += `<g class="rise" style="animation-delay:${i * 0.08}s">
          <text x="0" y="${y + (narrow ? 11 : 17)}" font-size="11" fill="${C.muted}" ${MONO}>${id}</text>
          <text x="38" y="${y + (narrow ? 11 : 17)}" font-size="13" fill="${C.text}">${name}</text>
          <rect x="${X0}" y="${y + by}" width="${Math.max(2, x(pct) - X0)}" height="16" fill="${col}" stroke="${C.text}" stroke-width="1"/>
          ${thr ? `<line x1="${x(thr)}" x2="${x(thr)}" y1="${y + by - 4}" y2="${y + by + 20}" stroke="${C.text}" stroke-width="2.5"/>` : ''}
          <text x="${Math.max(x(pct), thr ? x(thr) : 0) + 8}" y="${y + by + 12}" font-size="11" fill="${C.text}" ${MONO}>${U.fmt(pct, 1)} %</text></g>`;
      });
      svg.setAttribute('viewBox', `0 0 ${W} ${Y0 + rh * rows.length + 24}`);
      svg.innerHTML = g;
      root.querySelectorAll('[data-k]').forEach(b => b.classList.toggle('on', b.dataset.k === sel));
      verdict.textContent = sel === 'todas'
        ? 'La raya negra es el umbral de cada regla. Ninguna lo supera, así que la ejecución pasa.'
        : { rechazar: 'Estas líneas no llegan a la tabla limpia: van a la de rechazos con su motivo.',
            marcar: 'Estas líneas se cargan, pero llevan la marca de la regla para poder filtrarlas.',
            informar: 'Solo se cuentan: nunca hacen fallar la ejecución.' }[sel];
    }
    root.querySelectorAll('[data-k]').forEach(b => b.addEventListener('click', () => { sel = b.dataset.k; render(); }));
    render();
    onNarrowChange(root, render);
  }

  /* ---------- Calibración por decil y qué pasa si solo sigues las mejores ofertas (datos sintéticos) ---------- */
  function calibracion(root) {
    const D = [[0.138, 0.146], [0.192, 0.178], [0.230, 0.233], [0.265, 0.252], [0.300, 0.304],
      [0.336, 0.343], [0.376, 0.375], [0.420, 0.396], [0.479, 0.472], [0.589, 0.590]];
    const overall = D.reduce((s, d) => s + d[1], 0) / D.length;
    root.innerHTML = head('Calibración por decil · año de test', 'datos sintéticos · interactivo') + `
      <svg viewBox="0 0 600 300" role="img" aria-label="Probabilidad prevista frente a tasa de éxito real por decil"></svg>
      <div class="demo-ctrl">
        <label><span>Seguir solo el <b class="k mono">30&nbsp;%</b> mejor puntuado</span> <input type="range" min="1" max="10" value="3" aria-label="Porcentaje de ofertas mejor puntuadas"></label>
        <div class="score"><div><b class="top">—</b><span>éxito de esas ofertas</span></div><div><b>${Math.round(overall * 100)} %</b><span>éxito de todas</span></div></div>
      </div>
      <p class="verdict">Cada punto es un 10 % de las ofertas. Si caen sobre la diagonal, una probabilidad del 40 % significa de verdad 4 de cada 10.</p>`;
    const svg = root.querySelector('svg'), range = root.querySelector('input'), kLbl = root.querySelector('.k'), top = root.querySelector('.top');
    let first = true;
    function render() {
      // En pantallas estrechas el lienzo es más pequeño para que el texto no se encoja.
      const W = root.clientWidth < 520 ? 320 : 600, H = W === 600 ? 296 : 280;
      const X0 = 44, X1 = W - 16, Y0 = 14, Y1 = H - 42, sx = v => X0 + (X1 - X0) * v / 0.7, sy = v => Y1 - (Y1 - Y0) * v / 0.7;
      const k = +range.value, from = 10 - k;
      let g = [0, 0.2, 0.4, 0.6].map(v => `
        <line x1="${X0}" x2="${X1}" y1="${sy(v)}" y2="${sy(v)}" stroke="${C.line}"/>
        <text x="${X0 - 8}" y="${sy(v) + 4}" font-size="11" fill="${C.muted}" text-anchor="end" ${MONO}>${v * 100} %</text>
        <text x="${sx(v)}" y="${Y1 + 18}" font-size="11" fill="${C.muted}" text-anchor="middle" ${MONO}>${v * 100} %</text>`).join('');
      g += `<line x1="${sx(0)}" y1="${sy(0)}" x2="${sx(0.7)}" y2="${sy(0.7)}" stroke="${C.muted}" stroke-dasharray="4 4"/>
        <line x1="${X0 + 10}" x2="${X0 + 34}" y1="${Y0 + 6}" y2="${Y0 + 6}" stroke="${C.muted}" stroke-dasharray="4 4"/>
        <text x="${X0 + 42}" y="${Y0 + 10}" font-size="11" fill="${C.muted}">calibración perfecta</text>
        <circle cx="${X0 + 22}" cy="${Y0 + 26}" r="6" fill="${C.signal}" stroke="${C.text}" stroke-width="1.5"/>
        <text x="${X0 + 42}" y="${Y0 + 30}" font-size="11" fill="${C.muted}">ofertas que sigues</text>
        <polyline class="${first ? 'draw' : ''}" pathLength="1" points="${poly(D.map(d => [sx(d[0]), sy(d[1])]))}" fill="none" stroke="${C.text}" stroke-width="1.5"/>`;
      D.forEach((d, i) => {
        const on = i >= from;
        g += `<circle cx="${sx(d[0])}" cy="${sy(d[1])}" r="${on ? 7 : 5}" fill="${on ? C.signal : C.panel2}" stroke="${C.text}" stroke-width="1.5"/>`;
      });
      g += `<text x="${X1}" y="${Y1 + 36}" font-size="11" fill="${C.muted}" text-anchor="end">probabilidad prevista</text>`;
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      svg.innerHTML = g;
      const sel = D.slice(from), rate = sel.reduce((s, d) => s + d[1], 0) / sel.length;
      kLbl.textContent = k * 10 + '\u00a0%';
      top.textContent = Math.round(rate * 100) + ' %';
      first = false;
    }
    range.addEventListener('input', render);
    render();
    onNarrowChange(root, render);
  }

  window.DEMOS = { backtest, puente, heatmap, telarana, rediseno, reglas, calibracion };
})();
