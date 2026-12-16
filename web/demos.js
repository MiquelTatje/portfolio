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
    fmt: (v, d = 0) => v.toLocaleString((window.I18N && window.I18N.locale) || 'es-ES', { minimumFractionDigits: d, maximumFractionDigits: d }).replace('-', '−'),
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
  // Textos de las demos en el idioma activo (i18n.js) y porcentaje con su formato.
  const L = window.I18N.ui, pct = window.I18N.pct;
  const head = (t, tag = L.live) => `<div class="demo-head"><span>${t}</span><span class="live">${tag}</span></div>`;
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

    root.innerHTML = head(L.btTitle) + `
      <svg viewBox="0 0 600 282" role="img" aria-label="${L.btAria}"></svg>
      <div class="demo-ctrl">
        <label class="mono">${L.btCut} <b class="k"></b>
          <input type="range" min="24" max="36" value="30" aria-label="${L.btCutAria}"></label>
        <div class="score">
          <div><b class="e-naive" style="color:${C.violet}"></b><span>${L.btErrNaive}</span></div>
          <div><b class="e-model" style="color:${C.signal}"></b><span>${L.btErrModel}</span></div>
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
      for (let m = 0; m < M; m += 6) g += `<text x="${x(m)}" y="${Y1 + 20}" fill="${C.muted}" font-size="10" text-anchor="middle" ${MONO}>${L.btMonth}${m + 1}</text>`;
      g += `<rect x="${x(k)}" y="${Y0}" width="${x(k + 11) - x(k)}" height="${Y1 - Y0}" fill="${U.rgba(C.yellow, 0.35)}"/>`;
      g += `<line x1="${x(k)}" x2="${x(k)}" y1="${Y0}" y2="${Y1}" stroke="${C.signal}" stroke-dasharray="3 4"/>`;
      g += `<text x="${x(k) + 6}" y="${Y0 + 12}" fill="${C.signal}" font-size="11" ${MONO}>${L.btTest}</text>`;
      g += `<text x="${x(k) - 6}" y="${Y0 + 12}" fill="${C.muted}" font-size="11" text-anchor="end" ${MONO}>${L.btTrain}</text>`;
      g += `<polyline class="${anim}" pathLength="1" fill="none" stroke="${C.text}" stroke-width="1.6" points="${poly(act.map((v, m) => [x(m), y(v)]))}"/>`;
      g += `<polyline class="${anim}" style="animation-delay:.5s" pathLength="1" fill="none" stroke="${C.violet}" stroke-width="2" points="${poly(naive.map((v, h) => [x(k + h), y(v)]))}"/>`;
      g += `<polyline class="${anim}" style="animation-delay:.8s" pathLength="1" fill="none" stroke="${C.signal}" stroke-width="2.6" points="${poly(model.map((v, h) => [x(k + h), y(v)]))}"/>`;
      g += `<g font-size="11" ${MONO}><text x="${X0}" y="${Y1 + 44}"><tspan fill="${C.text}">— ${L.btReal}</tspan><tspan fill="${C.violet}" dx="12">— ${L.btNaive}</tspan><tspan fill="${C.signal}" dx="12">— ${L.btModel}</tspan></text></g>`;
      svg.innerHTML = g;
      first = false;

      root.querySelector('.k').textContent = k;
      root.querySelector('.e-naive').textContent = pct(U.fmt(en, 1));
      root.querySelector('.e-model').textContent = pct(U.fmt(em, 1));
      const v = root.querySelector('.verdict');
      if (em < en) { v.className = 'verdict ok'; v.textContent = L.btWin(U.fmt(en - em, 1)); }
      else { v.className = 'verdict ko'; v.textContent = L.btLose; }
    }
    inp.addEventListener('input', render);
    render();
  }

  /* ---------- Puente: del resultado de gestión al contable ---------- */
  function puente(root) {
    const base = [
      [L.brSteps[0], 100, true], [L.brSteps[1], -11], [L.brSteps[2], -46],
      [L.brSteps[3], 15], [L.brSteps[4], -6], [L.brSteps[5], 52, true]
    ];
    let broken = false;
    root.innerHTML = head(L.brTitle) + `
      <svg role="img" aria-label="${L.brAria}"></svg>
      <div class="demo-ctrl">
        <div class="check mono">${L.brCheck} <b class="chk">—</b><span class="msg"></span></div>
        <button class="chip brk" type="button">${L.brBreak}</button>
      </div>
      <p class="verdict">${L.brNote}</p>`;
    const svg = root.querySelector('svg'), chk = root.querySelector('.chk'), msg = root.querySelector('.msg');
    const btn = root.querySelector('.brk');

    function render() {
      const st = base.map(s => s.slice());
      if (broken) st[2][1] = -41;
      // En móvil el lienzo es más estrecho para que barras y textos no se queden diminutos.
      const narrow = root.clientWidth < 520, W = narrow ? 360 : 600, fs = narrow ? 11 : 12;
      const names = narrow && L.brStepsShort ? L.brStepsShort : L.brSteps;
      svg.setAttribute('viewBox', `0 0 ${W} 270`);
      const X0 = narrow ? 4 : 16, X1 = W - (narrow ? 4 : 8), Y0 = 26, Y1 = 226, n = st.length, gap = (X1 - X0) / n, bw = gap * (narrow ? 0.66 : 0.58);
      const y = v => Y1 - (Y1 - Y0) * v / 110;
      let cum = 0, g = '', prevEnd = null;
      st.forEach(([, v, total], i) => {
        const label = names[i];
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
        g += `<text x="${xx + bw / 2}" y="${Y1 + 22}" fill="${C.muted}" font-size="${fs}" text-anchor="middle">${label}</text>`;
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
          if (diff === 0) { chk.className = 'chk ok'; msg.className = 'msg ok'; msg.textContent = L.brOk; }
          else { chk.className = 'chk ko'; msg.className = 'msg ko'; msg.textContent = L.brKo(diff); }
        });
      }, U.reduce ? 0 : 1300);
    }
    btn.addEventListener('click', () => {
      broken = !broken;
      btn.textContent = broken ? L.brFix : L.brBreak;
      render();
    });
    render();
    onNarrowChange(root, render);
  }

  /* ---------- Mapa de calor de llamadas ---------- */
  function heatmap(root) {
    // Horario genérico: franjas de media hora sin horas reales, igual para los cinco días.
    const days = L.hmDays, ab = L.hmAbbr;
    const prof = [4, 8, 10, 11, 11, 10, 8, 6, 7, 9, 9, 8, 6, 4, 2.6, 1.1];
    const dayF = [1.05, 1, 1, 0.97, 0.9], R = U.rng(9), S = prof.length;
    const val = days.map((_, d) => prof.map(p => p * dayF[d] * (0.85 + R() * 0.3)));
    const max = Math.max(...val.flat());
    const slot = s => s === S - 1 ? L.hmLast : L.hmSlot(s + 1, S);

    const touch = matchMedia('(pointer: coarse)').matches;
    root.innerHTML = head(L.hmTitle) + `
      <svg role="img" aria-label="${L.hmAria}"></svg>
      <p class="verdict info">${touch ? L.hmTouch : L.hmHover}</p>`;
    const svg = root.querySelector('svg'), info = root.querySelector('.info');
    const cell = (d, s, x, y, w, h) => {
      const fill = U.mix('#FFFFFF', C.signal, Math.pow(val[d][s] / max, 0.9));
      return `<rect class="cell" style="animation-delay:${s * 30}ms" data-d="${d}" data-s="${s}" x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${C.line}"/>`;
    };
    const ants = (x, y, w, h) => `<rect x="${x - 1}" y="${y - 1}" width="${w + 2}" height="${h + 2}" fill="none" stroke="${C.text}" stroke-width="2" stroke-dasharray="5 3"><animate attributeName="stroke-dashoffset" from="0" to="16" dur=".6s" repeatCount="indefinite"/></rect>`;
    const tag = (xr, y) => `<rect x="${xr - 196}" y="${y}" width="196" height="18" fill="${C.yellow}" stroke="${C.text}"/>
      <text x="${xr - 6}" y="${y + 13}" fill="${C.text}" font-size="10" text-anchor="end" ${MONO}>${L.hmTag}</text>`;

    function render() {
      let g = '';
      if (root.clientWidth < 520) {
        // Móvil: la jornada en vertical (una fila por franja) y los días en columnas, para que las celdas se puedan tocar.
        const X0 = 74, X1 = 352, Y0 = 26, cw = (X1 - X0) / days.length, ch = 17, yEnd = Y0 + S * ch;
        svg.setAttribute('viewBox', `0 0 360 ${yEnd + 34}`);
        ab.forEach((a, d) => { g += `<text x="${X0 + d * cw + cw / 2}" y="${Y0 - 9}" fill="${C.muted}" font-size="11" text-anchor="middle" ${MONO}>${a}</text>`; });
        val.forEach((row, d) => row.forEach((_, s) => { g += cell(d, s, X0 + d * cw, Y0 + s * ch, cw, ch); }));
        [[0, L.hmOpen], [S / 2 - 0.5, L.hmNoon], [S - 1, L.hmClose]].forEach(([s, t]) => {
          g += `<text x="${X0 - 10}" y="${Y0 + s * ch + ch / 2 + 4}" fill="${C.muted}" font-size="10" text-anchor="end" ${MONO}>${t}</text>`;
        });
        g += ants(X0, Y0 + (S - 1) * ch, X1 - X0, ch) + tag(X1, yEnd + 10);
      } else {
        const X0 = 30, X1 = 592, Y0 = 34, cw = (X1 - X0) / S, ch = 30;
        svg.setAttribute('viewBox', '0 0 600 236');
        val.forEach((row, d) => {
          g += `<text x="${X0 - 10}" y="${Y0 + d * ch + ch / 2 + 4}" fill="${C.muted}" font-size="11" text-anchor="end" ${MONO}>${ab[d]}</text>`;
          row.forEach((_, s) => { g += cell(d, s, X0 + s * cw, Y0 + d * ch, cw, ch); });
        });
        [[0, 'start', L.hmOpen], [S / 2, 'middle', L.hmNoon], [S, 'end', L.hmClose]].forEach(([s, anchor, t]) => {
          g += `<text x="${X0 + s * cw}" y="${Y0 + 5 * ch + 18}" fill="${C.muted}" font-size="10" text-anchor="${anchor}" ${MONO}>${t}</text>`;
        });
        const xh = X0 + (S - 1) * cw;
        g += ants(xh, Y0, cw, 5 * ch) + tag(xh + cw, Y0 - 24);
      }
      svg.innerHTML = g;
    }
    // pointerover cubre ratón y dedo; en táctil el toque también dispara pointerdown.
    const pick = e => {
      const r = e.target.closest('rect.cell');
      if (!r) return;
      svg.querySelectorAll('.cell.sel').forEach(c => c.classList.remove('sel'));
      r.classList.add('sel');
      const d = +r.dataset.d, s = +r.dataset.s;
      info.className = 'verdict info' + (s === S - 1 ? ' ko' : '');
      info.textContent = `${days[d]} · ${slot(s)} · ${U.fmt(val[d][s], 1)} ${L.hmCalls}`;
    };
    svg.addEventListener('pointerover', pick);
    svg.addEventListener('pointerdown', pick);
    render();
    onNarrowChange(root, render);
  }

  /* ---------- Telaraña de cumplimiento de objetivos ---------- */
  function telarana(root) {
    const ax = L.rdAxes;
    const vals = [
      [0.92, 0.97, 0.9, 1.02, 0.88, 0.95],
      [1.18, 0.78, 0.96, 1.22, 0.7, 1.05],
      [0.62, 1.15, 1.08, 0.74, 1.1, 0.83]
    ];
    const sets = Object.fromEntries(L.rdSets.map((k, i) => [k, vals[i]]));
    const keys = Object.keys(sets);
    root.innerHTML = head(L.rdTitle) + `
      <div class="radar-wrap">
        <svg viewBox="0 0 380 320" role="img" aria-label="${L.rdAria}"></svg>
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
    g += `<text x="${pt(0, 1)[0] + 8}" y="${pt(0, 1)[1] - 4}" fill="${C.text}" font-size="9" ${MONO}>${L.rdTarget}</text>`;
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
    const rows = [38, 63, 82, 43].map((p, i) => [L.rsRows[i], p]);
    root.innerHTML = head(L.rsTitle) + `
      <div class="bars">${rows.map(([l, p]) => `
        <div class="row"><span>${l}</span>
          <div class="track2"><div class="before"></div><div class="after" data-p="${100 - p}"></div></div>
          <b data-p="${p}">${pct(0)}</b></div>`).join('')}</div>
      <div class="demo-ctrl"><span class="muted">${L.rsNote}</span>
        <button type="button" class="chip again">${L.rsAgain}</button></div>`;
    function play() {
      root.querySelectorAll('.after').forEach(el => {
        el.style.transition = 'none'; el.style.width = '100%';
        void el.offsetWidth;
        el.style.transition = '';
        requestAnimationFrame(() => { el.style.width = el.dataset.p + '%'; });
      });
      root.querySelectorAll('b[data-p]').forEach(b => {
        U.tween(0, +b.dataset.p, 1600, v => { b.textContent = '−' + pct(Math.round(v)); });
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
      ['R01', 'rechazar', 0.582, 1.0], ['R02', 'rechazar', 0.324, 1.0], ['R03', 'rechazar', 3.217, 5.0],
      ['R05', 'marcar', 22.767, 30.0], ['R06', 'marcar', 0.411, 1.0], ['R07', 'marcar', 0.571, 2.0],
      ['R08', 'informar', 1.826, null], ['R11', 'marcar', 0.071, 1.0]
    ].map(([id, sev, p, thr], i) => [id, L.dqRules[i], sev, p, thr]);
    const SEV = { rechazar: C.noise, marcar: C.signal, informar: C.violet };
    let sel = 'todas';
    root.innerHTML = head(L.dqTitle, L.livePublic) + `
      <div class="demo-ctrl" style="margin-top:0;margin-bottom:6px"><div class="seg-btns">${['todas', 'rechazar', 'marcar', 'informar'].map(k =>
        `<button type="button" class="chip" data-k="${k}"><i style="background:${SEV[k] || C.text}"></i>${L.dqSev[k]}</button>`).join('')}</div></div>
      <svg viewBox="0 0 600 300" role="img" aria-label="${L.dqAria}"></svg>
      <p class="verdict"></p>`;
    const svg = root.querySelector('svg'), verdict = root.querySelector('.verdict');
    // Escala con raíz cuadrada: «Sin cliente» (23 %) no aplasta las reglas de menos del 1 %.
    // En pantallas estrechas el nombre va encima de la barra para que el texto se lea.
    function render() {
      const narrow = root.clientWidth < 520, W = narrow ? 360 : 600;
      const X0 = narrow ? 0 : 230, X1 = narrow ? 290 : 525, x = v => X0 + (X1 - X0) * Math.sqrt(v / 30);
      const rows = R.filter(r => sel === 'todas' || r[2] === sel), rh = narrow ? 46 : 34, Y0 = 14, by = narrow ? 18 : 5;
      let g = [0, 1, 5, 30].map(v => `<line x1="${x(v)}" x2="${x(v)}" y1="${Y0 - 6}" y2="${Y0 + rh * rows.length}" stroke="${C.line}"/>
        <text x="${x(v)}" y="${Y0 + rh * rows.length + 16}" font-size="11" fill="${C.muted}" text-anchor="${v ? 'middle' : 'start'}" ${MONO}>${pct(v)}</text>`).join('');
      rows.forEach(([id, name, sev, share, thr], i) => {
        const y = Y0 + i * rh, col = SEV[sev];
        g += `<g class="rise" style="animation-delay:${i * 0.08}s">
          <text x="0" y="${y + (narrow ? 11 : 17)}" font-size="11" fill="${C.muted}" ${MONO}>${id}</text>
          <text x="38" y="${y + (narrow ? 11 : 17)}" font-size="13" fill="${C.text}">${name}</text>
          <rect x="${X0}" y="${y + by}" width="${Math.max(2, x(share) - X0)}" height="16" fill="${col}" stroke="${C.text}" stroke-width="1"/>
          ${thr ? `<line x1="${x(thr)}" x2="${x(thr)}" y1="${y + by - 4}" y2="${y + by + 20}" stroke="${C.text}" stroke-width="2.5"/>` : ''}
          <text x="${Math.max(x(share), thr ? x(thr) : 0) + 8}" y="${y + by + 12}" font-size="11" fill="${C.text}" ${MONO}>${pct(U.fmt(share, 1))}</text></g>`;
      });
      svg.setAttribute('viewBox', `0 0 ${W} ${Y0 + rh * rows.length + 24}`);
      svg.innerHTML = g;
      root.querySelectorAll('[data-k]').forEach(b => b.classList.toggle('on', b.dataset.k === sel));
      verdict.textContent = sel === 'todas'
        ? L.dqAll
        : { rechazar: L.dqRechazar, marcar: L.dqMarcar, informar: L.dqInformar }[sel];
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
    root.innerHTML = head(L.clTitle, L.liveSynth) + `
      <svg viewBox="0 0 600 300" role="img" aria-label="${L.clAria}"></svg>
      <div class="demo-ctrl">
        <label><span>${L.clFollow(pct(30).replace(' ', '&nbsp;'))}</span> <input type="range" min="1" max="10" value="3" aria-label="${L.clRangeAria}"></label>
        <div class="score"><div><b class="top">—</b><span>${L.clTop}</span></div><div><b>${pct(Math.round(overall * 100))}</b><span>${L.clAllRate}</span></div></div>
      </div>
      <p class="verdict">${L.clNote}</p>`;
    const svg = root.querySelector('svg'), range = root.querySelector('input'), kLbl = root.querySelector('.k'), top = root.querySelector('.top');
    let first = true;
    function render() {
      // En pantallas estrechas el lienzo es más pequeño para que el texto no se encoja.
      const W = root.clientWidth < 520 ? 320 : 600, H = W === 600 ? 296 : 280;
      const X0 = 44, X1 = W - 16, Y0 = 14, Y1 = H - 42, sx = v => X0 + (X1 - X0) * v / 0.7, sy = v => Y1 - (Y1 - Y0) * v / 0.7;
      const k = +range.value, from = 10 - k;
      let g = [0, 0.2, 0.4, 0.6].map(v => `
        <line x1="${X0}" x2="${X1}" y1="${sy(v)}" y2="${sy(v)}" stroke="${C.line}"/>
        <text x="${X0 - 8}" y="${sy(v) + 4}" font-size="11" fill="${C.muted}" text-anchor="end" ${MONO}>${pct(v * 100)}</text>
        <text x="${sx(v)}" y="${Y1 + 18}" font-size="11" fill="${C.muted}" text-anchor="middle" ${MONO}>${pct(v * 100)}</text>`).join('');
      g += `<line x1="${sx(0)}" y1="${sy(0)}" x2="${sx(0.7)}" y2="${sy(0.7)}" stroke="${C.muted}" stroke-dasharray="4 4"/>
        <line x1="${X0 + 10}" x2="${X0 + 34}" y1="${Y0 + 6}" y2="${Y0 + 6}" stroke="${C.muted}" stroke-dasharray="4 4"/>
        <text x="${X0 + 42}" y="${Y0 + 10}" font-size="11" fill="${C.muted}">${L.clPerfect}</text>
        <circle cx="${X0 + 22}" cy="${Y0 + 26}" r="6" fill="${C.signal}" stroke="${C.text}" stroke-width="1.5"/>
        <text x="${X0 + 42}" y="${Y0 + 30}" font-size="11" fill="${C.muted}">${L.clFollowed}</text>
        <polyline class="${first ? 'draw' : ''}" pathLength="1" points="${poly(D.map(d => [sx(d[0]), sy(d[1])]))}" fill="none" stroke="${C.text}" stroke-width="1.5"/>`;
      D.forEach((d, i) => {
        const on = i >= from;
        g += `<circle cx="${sx(d[0])}" cy="${sy(d[1])}" r="${on ? 7 : 5}" fill="${on ? C.signal : C.panel2}" stroke="${C.text}" stroke-width="1.5"/>`;
      });
      g += `<text x="${X1}" y="${Y1 + 36}" font-size="11" fill="${C.muted}" text-anchor="end">${L.clX}</text>`;
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      svg.innerHTML = g;
      const sel = D.slice(from), rate = sel.reduce((s, d) => s + d[1], 0) / sel.length;
      kLbl.textContent = pct(k * 10).replace(' ', '\u00a0');
      top.textContent = pct(Math.round(rate * 100));
      first = false;
    }
    range.addEventListener('input', render);
    render();
    onNarrowChange(root, render);
  }

  /* ---------- Margen recomendado: la base móvil se come el descuento (datos ficticios) ---------- */
  function pricing(root) {
    // Base = margen real medio de los 12 meses anteriores. Recomendado = base + ajustes (1 punto).
    // El comercial oferta "d" puntos por debajo y ese margen real alimenta la base de los meses siguientes.
    const M = 36, START = 30, ADJ = 1, noise = (() => { const R = U.rng(7); return Array.from({ length: M }, () => (R() - 0.5) * 0.6); })();
    let anchored = false;
    function simulate(d) {
      const real = Array(12).fill(START), rec = [];
      for (let t = 0; t < M; t++) {
        const base = anchored ? START : mean(real.slice(-12));
        rec.push(base + ADJ);
        real.push(base + ADJ - d + noise[t]);
      }
      return { rec, real: real.slice(12) };
    }
    root.innerHTML = head(L.prTitle) + `
      <svg role="img" aria-label="${L.prAria}"></svg>
      <div class="demo-ctrl">
        <label class="mono full">${L.prDisc} <b class="k"></b>
          <input type="range" min="0" max="4" step="0.5" value="2.5" aria-label="${L.prDiscAria}"></label>
        <button class="chip anc" type="button">${L.prAnchor}</button>
        <div class="score"><div><b class="end"></b><span>${L.prEnd}</span></div></div>
      </div>
      <p class="verdict"></p>
      <p class="demo-note mono">${L.prNote}</p>`;
    const svg = root.querySelector('svg'), inp = root.querySelector('input'), btn = root.querySelector('.anc');
    let first = true;
    function render() {
      const d = +inp.value, { rec, real } = simulate(d);
      const narrow = root.clientWidth < 520, W = narrow ? 360 : 600, H = 270;
      const X0 = 34, X1 = W - 10, Y0 = 16, Y1 = H - 52, lo = 14, hi = 38;
      const x = m => X0 + (X1 - X0) * m / (M - 1), y = v => Y1 - (Y1 - Y0) * (U.clamp(v, lo, hi) - lo) / (hi - lo);
      const anim = first ? 'draw' : '';
      let g = '';
      for (let v = lo; v <= hi; v += 4) {
        g += `<line x1="${X0}" x2="${X1}" y1="${y(v)}" y2="${y(v)}" stroke="${C.line}"/>`;
        g += `<text x="${X0 - 6}" y="${y(v) + 4}" fill="${C.muted}" font-size="10" text-anchor="end" ${MONO}>${v}</text>`;
      }
      for (let m = 0; m < M; m += narrow ? 12 : 6) g += `<text x="${x(m)}" y="${Y1 + 18}" fill="${C.muted}" font-size="10" text-anchor="middle" ${MONO}>${L.btMonth}${m + 1}</text>`;
      g += `<line x1="${X0}" x2="${X1}" y1="${y(START + ADJ)}" y2="${y(START + ADJ)}" stroke="${C.muted}" stroke-dasharray="4 4"/>`;
      // Hueco entre recomendado y real: el descuento que se ve en cada oferta.
      g += `<polygon fill="${U.rgba(C.yellow, 0.45)}" points="${poly(rec.map((v, m) => [x(m), y(v)]).concat(real.map((v, m) => [x(m), y(v)]).reverse()))}"/>`;
      g += `<polyline class="${anim}" pathLength="1" fill="none" stroke="${C.text}" stroke-width="1.6" points="${poly(real.map((v, m) => [x(m), y(v)]))}"/>`;
      g += `<polyline class="${anim}" style="animation-delay:.3s" pathLength="1" fill="none" stroke="${C.signal}" stroke-width="2.6" points="${poly(rec.map((v, m) => [x(m), y(v)]))}"/>`;
      g += `<g font-size="11" ${MONO}><text x="${X0}" y="${Y1 + 40}"><tspan fill="${C.signal}">— ${L.prRec}</tspan><tspan fill="${C.text}" dx="12">— ${L.prReal}</tspan><tspan fill="${C.muted}" dx="12">-- ${L.prStart}</tspan></text></g>`;
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      svg.innerHTML = g;
      first = false;

      const drift = rec[M - 1] - rec[0];
      root.querySelector('.k').textContent = `${U.fmt(d, 1)} ${L.prPts}`;
      root.querySelector('.end').textContent = pct(U.fmt(rec[M - 1], 1));
      const v = root.querySelector('.verdict');
      if (anchored) { v.className = 'verdict ok'; v.textContent = L.prAnchored(U.fmt(d, 1)); }
      else if (drift < -0.5) { v.className = 'verdict ko'; v.textContent = L.prDrift(U.fmt(-drift, 1)); }
      else if (drift > 0.5) { v.className = 'verdict'; v.textContent = L.prRise(U.fmt(drift, 1)); }
      else { v.className = 'verdict ok'; v.textContent = L.prStable; }
    }
    inp.addEventListener('input', render);
    btn.addEventListener('click', () => {
      anchored = !anchored;
      btn.textContent = anchored ? L.prFree : L.prAnchor;
      btn.classList.toggle('on', anchored);
      render();
    });
    render();
    onNarrowChange(root, render);
  }

  /* ---------- CRM: un registro no avanza de etapa sin sus datos, y cada dato tiene un sistema dueño ---------- */
  function crm(root) {
    const START = [false, false, true, false, true, false];
    let filled = START.slice(), stage = 0, timer = null;
    root.innerHTML = head(L.crmTitle) + `
      <div class="crm">
        <ol class="crm-stages mono"></ol>
        <div class="crm-fields"></div>
        <div class="demo-ctrl" style="margin-left:0;margin-right:0">
          <button class="chip go" type="button"></button>
          <div class="score"><div><b class="cnt"></b><span>${L.crmReq}</span></div></div>
        </div>
        <p class="verdict" aria-live="polite" style="margin-left:0;margin-right:0"></p>
        <table class="crm-sync mono"><tbody>${L.crmSync.map(([what, flow]) => `<tr><td>${what}</td><td>${flow}</td></tr>`).join('')}</tbody></table>
      </div>`;
    const stages = root.querySelector('.crm-stages'), fields = root.querySelector('.crm-fields');
    const go = root.querySelector('.go'), verdict = root.querySelector('.verdict'), rows = root.querySelectorAll('.crm-sync tr');
    function render() {
      stages.innerHTML = L.crmStages.map((s, i) => `<li class="${i === stage ? 'now' : i < stage ? 'done' : ''}">${s}</li>`).join('');
      fields.innerHTML = L.crmFields.map((f, i) => `<button type="button" class="crm-f${filled[i] ? ' on' : ''}" data-i="${i}" aria-pressed="${filled[i]}"${stage ? ' disabled' : ''}>
        <span class="mono">${filled[i] ? '✓' : '·'}</span>${f}</button>`).join('');
      fields.querySelectorAll('[data-i]').forEach(b => b.addEventListener('click', () => {
        filled[+b.dataset.i] = !filled[+b.dataset.i];
        verdict.className = 'verdict'; verdict.textContent = '';
        render();
      }));
      root.querySelector('.cnt').textContent = `${filled.filter(Boolean).length}/${filled.length}`;
      go.textContent = stage === 2 ? L.crmReset : L.crmGo;
      go.disabled = stage === 1;
      // Fila de sincronización que aplica en cada etapa: prospecto (solo CRM) y cliente (manda el ERP).
      rows.forEach((r, i) => r.classList.toggle('hot', (stage === 0 && i === 1) || (stage === 2 && i === 0)));
    }
    go.addEventListener('click', () => {
      if (stage === 2) {
        filled = START.slice(); stage = 0;
        verdict.className = 'verdict'; verdict.textContent = '';
        render(); return;
      }
      const missing = L.crmFields.filter((f, i) => !filled[i]);
      if (missing.length) { verdict.className = 'verdict ko'; verdict.textContent = L.crmBlocked(missing.join(', ')); return; }
      stage = 1; verdict.className = 'verdict'; verdict.textContent = L.crmSending; render();
      clearTimeout(timer);
      timer = setTimeout(() => { stage = 2; verdict.className = 'verdict ok'; verdict.textContent = L.crmDone; render(); }, U.reduce ? 0 : 1100);
    });
    render();
  }

  /* ---------- Seguridad por filas: el mismo informe, cada persona ve sus filas (datos ficticios) ---------- */
  function rls(root) {
    // [unidad, zona, comercial, ventas en miles]
    const ROWS = [['A', L.rlsZones[0], 'Ana', 184], ['A', L.rlsZones[1], 'Luis', 96], ['B', L.rlsZones[0], 'Ana', 142],
      ['B', L.rlsZones[2], 'Marta', 211], ['B', L.rlsZones[1], 'Luis', 77], ['C', L.rlsZones[2], 'Marta', 128],
      ['C', L.rlsZones[0], 'Luis', 65], ['A', L.rlsZones[2], 'Ana', 119]];
    // Quién mira: rol fijo (dirección, responsable de unidad) o regla dinámica por el usuario que inicia sesión.
    const USERS = [
      { rule: null, see: () => true },
      { rule: `[${L.rlsCols[0]}] = "B"`, see: r => r[0] === 'B' },
      { rule: '[Email] = USERPRINCIPALNAME()', see: r => r[2] === 'Ana', dyn: true },
      { rule: '[Email] = USERPRINCIPALNAME()', see: r => r[2] === 'Luis', dyn: true }
    ];
    let sel = 0;
    root.innerHTML = head(L.rlsTitle) + `
      <div class="demo-ctrl" style="margin-top:0;margin-bottom:10px"><div class="seg-btns">${L.rlsUsers.map((u, i) =>
        `<button type="button" class="chip" data-u="${i}">${u}</button>`).join('')}</div></div>
      <div class="rls">
        <p class="rls-rule mono"></p>
        <table class="rls-tbl"><thead><tr>${L.rlsCols.map((c, i) => `<th${i === 3 ? ' class="n"' : ''}>${c}</th>`).join('')}</tr></thead><tbody></tbody>
          <tfoot><tr><td colspan="3">${L.rlsTotal}</td><td class="n tot"></td></tr></tfoot></table>
      </div>
      <p class="verdict"></p>`;
    const tbody = root.querySelector('tbody'), rule = root.querySelector('.rls-rule');
    function render() {
      const u = USERS[sel], vis = ROWS.map(u.see), n = vis.filter(Boolean).length;
      root.querySelectorAll('[data-u]').forEach(b => b.classList.toggle('on', +b.dataset.u === sel));
      rule.innerHTML = u.rule
        ? `<span class="tag">${u.dyn ? L.rlsDyn : L.rlsStatic}</span> <code>${U.esc(u.rule)}</code>`
        : `<span class="tag">${L.rlsStatic}</span> ${L.rlsNoFilter}`;
      tbody.innerHTML = ROWS.map((r, i) => `<tr class="${vis[i] ? '' : 'off'}"><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td class="n">${vis[i] ? U.fmt(r[3]) : '·'}</td></tr>`).join('');
      root.querySelector('.tot').textContent = U.fmt(ROWS.reduce((s, r, i) => s + (vis[i] ? r[3] : 0), 0));
      root.querySelector('.verdict').textContent = L.rlsVerdict(n, ROWS.length);
    }
    root.querySelectorAll('[data-u]').forEach(b => b.addEventListener('click', () => { sel = +b.dataset.u; render(); }));
    render();
  }

  /* ---------- Segmentación: elegir k con la silueta (K-Means en el navegador, datos sintéticos) ---------- */
  function clusters(root) {
    const R = U.rng(11), gauss = () => { let u = 0; while (!u) u = R(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * R()); };
    // Cuatro tipos de cliente: x = volumen ofertado (relativo), y = tasa de éxito.
    const P = [];
    [[0.25, 0.72, 0.06, 0.07, 55], [0.55, 0.45, 0.08, 0.07, 60], [0.82, 0.32, 0.07, 0.08, 45], [0.28, 0.22, 0.08, 0.07, 70]].forEach(([x, y, sx, sy, n]) => {
      for (let i = 0; i < n; i++) P.push([U.clamp(x + sx * gauss(), 0.02, 0.98), U.clamp(y + sy * gauss(), 0.02, 0.98)]);
    });
    const d2 = (a, b) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2;
    function kmeans(k) {
      const r = U.rng(5), c = [P[(r() * P.length) | 0]];
      while (c.length < k) { // k-means++: cada centro nuevo, lejos de los anteriores.
        const w = P.map(p => Math.min(...c.map(q => d2(p, q))));
        let t = r() * w.reduce((a, b) => a + b), i = 0;
        while ((t -= w[i]) > 0) i++;
        c.push(P[i]);
      }
      let lab = [];
      for (let it = 0; it < 50; it++) {
        lab = P.map(p => c.reduce((b, q, j) => (d2(p, q) < d2(p, c[b]) ? j : b), 0));
        c.forEach((q, j) => {
          const m = P.filter((_, i) => lab[i] === j);
          if (m.length) c[j] = [mean(m.map(p => p[0])), mean(m.map(p => p[1]))];
        });
      }
      return { c, lab };
    }
    function silhouette(lab, k) {
      let s = 0;
      P.forEach((p, i) => {
        const sum = Array(k).fill(0), n = Array(k).fill(0);
        P.forEach((q, j) => { if (i !== j) { sum[lab[j]] += Math.sqrt(d2(p, q)); n[lab[j]]++; } });
        const a = n[lab[i]] ? sum[lab[i]] / n[lab[i]] : 0;
        let b = Infinity;
        for (let j = 0; j < k; j++) if (j !== lab[i] && n[j]) b = Math.min(b, sum[j] / n[j]);
        s += (b - a) / Math.max(a, b);
      });
      return s / P.length;
    }
    const RES = {};
    for (let k = 2; k <= 6; k++) { const r = kmeans(k); RES[k] = { ...r, s: silhouette(r.lab, k) }; }
    const best = +Object.keys(RES).reduce((a, b) => (RES[b].s > RES[a].s ? b : a));
    const COLS = [C.signal, C.noise, '#12A150', C.amber, C.text, C.violet];

    root.innerHTML = head(L.clsTitle, L.liveSynth) + `
      <svg role="img" aria-label="${L.clsAria}"></svg>
      <div class="demo-ctrl">
        <label class="mono">k = <b class="k"></b>
          <input type="range" min="2" max="6" value="3" aria-label="${L.clsKAria}"></label>
        <div class="score"><div><b class="sil"></b><span>${L.clsSil}</span></div></div>
      </div>
      <p class="verdict"></p>`;
    const svg = root.querySelector('svg'), inp = root.querySelector('input');
    function render() {
      const k = +inp.value, { c, lab, s } = RES[k];
      const narrow = root.clientWidth < 520, W = narrow ? 360 : 600, H = narrow ? 380 : 300;
      // Gráfico de dispersión a la izquierda (arriba en móvil) y silueta por k al lado (debajo en móvil).
      const S = narrow ? { x0: 34, x1: W - 8, y0: 10, y1: 236 } : { x0: 40, x1: 400, y0: 10, y1: 262 };
      const B = narrow ? { x0: 34, x1: W - 8, y0: 292, y1: 352 } : { x0: 440, x1: W - 8, y0: 40, y1: 262 };
      const sx = v => S.x0 + (S.x1 - S.x0) * v, sy = v => S.y1 - (S.y1 - S.y0) * v;
      let g = `<rect x="${S.x0}" y="${S.y0}" width="${S.x1 - S.x0}" height="${S.y1 - S.y0}" fill="none" stroke="${C.line}"/>`;
      g += `<text x="${S.x1}" y="${S.y1 + 16}" font-size="10" fill="${C.muted}" text-anchor="end" ${MONO}>${L.clsX} →</text>`;
      g += `<text x="${S.x0 - 8}" y="${S.y0 + 4}" font-size="10" fill="${C.muted}" text-anchor="end" transform="rotate(-90 ${S.x0 - 8} ${S.y0 + 4})" ${MONO}>← ${L.clsY}</text>`;
      P.forEach((p, i) => { g += `<circle cx="${sx(p[0]).toFixed(1)}" cy="${sy(p[1]).toFixed(1)}" r="3.2" fill="${U.rgba(COLS[lab[i]], 0.75)}"/>`; });
      c.forEach((q, j) => { g += `<g transform="translate(${sx(q[0]).toFixed(1)} ${sy(q[1]).toFixed(1)})"><circle r="8" fill="${C.yellow}" stroke="${C.text}" stroke-width="1.5"/><text y="4" font-size="10" text-anchor="middle" fill="${C.text}" ${MONO}>${j + 1}</text></g>`; });
      // Barras de silueta por k.
      const bw = (B.x1 - B.x0) / 5, top = 0.7, by = v => B.y1 - (B.y1 - B.y0) * v / top;
      g += `<text x="${B.x0}" y="${B.y0 - 12}" font-size="10" fill="${C.muted}" ${MONO}>${L.clsBars}</text>`;
      for (let kk = 2; kk <= 6; kk++) {
        const x = B.x0 + bw * (kk - 2) + bw * 0.18, on = kk === k, v = RES[kk].s;
        g += `<rect x="${x}" y="${by(v)}" width="${bw * 0.64}" height="${B.y1 - by(v)}" fill="${on ? C.signal : C.panel2}" stroke="${C.text}" stroke-width="1"/>`;
        g += `<text x="${x + bw * 0.32}" y="${by(v) - 5}" font-size="10" text-anchor="middle" fill="${on ? C.signal : C.muted}" ${MONO}>${U.fmt(v, 2)}</text>`;
        g += `<text x="${x + bw * 0.32}" y="${B.y1 + 14}" font-size="10" text-anchor="middle" fill="${C.muted}" ${MONO}>k=${kk}</text>`;
      }
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      svg.innerHTML = g;
      root.querySelector('.k').textContent = k;
      root.querySelector('.sil').textContent = U.fmt(s, 2);
      const v = root.querySelector('.verdict');
      if (k === best) {
        // Nombre de cada grupo según dónde cae su centro.
        const idx = c.map((q, j) => j), hiY = idx.reduce((a, b) => (c[b][1] > c[a][1] ? b : a));
        const hiX = idx.reduce((a, b) => (c[b][0] > c[a][0] ? b : a)), lo = idx.reduce((a, b) => (c[b][0] + c[b][1] < c[a][0] + c[a][1] ? b : a));
        const name = j => (j === hiY ? L.clsNames[0] : j === hiX ? L.clsNames[2] : j === lo ? L.clsNames[3] : L.clsNames[1]);
        v.className = 'verdict ok';
        v.innerHTML = `${L.clsBest(k)}<br>${idx.map(j => `${j + 1} · ${name(j)}`).join('<br>')}`;
      } else { v.className = 'verdict'; v.textContent = L.clsOther(k, best); }
    }
    inp.addEventListener('input', render);
    render();
    onNarrowChange(root, render);
  }

  window.DEMOS = { backtest, puente, heatmap, telarana, rediseno, reglas, calibracion, pricing, crm, rls, clusters };
})();
