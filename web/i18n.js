// Idioma de la web (es / en). Carga antes que el resto.
// - El HTML está escrito en español: las claves "static" solo existen en inglés y se aplican con data-i18n.
// - Las claves "ui" las usan app.js y demos.js y existen en los dos idiomas.
// Prioridad: ?lang= en la URL > elección guardada > idioma del navegador (es/ca → es; el resto → en).
(() => {
  'use strict';
  const LANGS = ['es', 'en'];
  const store = {
    get() { try { return localStorage.getItem('lang'); } catch { return null; } },
    set(v) { try { localStorage.setItem('lang', v); } catch { /* modo privado */ } }
  };
  const q = new URLSearchParams(location.search).get('lang');
  const browser = (navigator.languages || [navigator.language || 'es']).some(l => /^(es|ca)\b/i.test(l)) ? 'es' : 'en';
  const lang = LANGS.includes(q) ? q : LANGS.includes(store.get()) ? store.get() : browser;
  if (LANGS.includes(q)) store.set(q);
  document.documentElement.lang = lang;

  const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

  const UI = {
    es: {
      hintTouch: '◎ mira cómo se conectan',
      openCaseOf: (p, t) => `${p}: abrir el caso «${t}»`,
      graphHintTouch: 'Las líneas son las herramientas que los unen. Toca una para ver dónde la he usado y toca un caso para abrirlo.',
      chartHint: '↑ clic en una columna: el caso real que hay detrás', chartHintTouch: '↑ toca una columna: el caso real que hay detrás',
      heroCtrl: 'Animación', heroPause: 'Pausar la animación', heroPlay: 'Reanudar la animación', heroReplay: 'Repetir la animación',
      heroChapters: ['Inicio', 'Observación 01', 'Observación 02', 'Observación 03'],
      skyTags: ['SQL', 'Python', 'Power BI', 'DAX', 'ERP', 'API', 'CSV', 'PDF', 'Excel', 'llamadas', 'ofertas', 'costes', 'ventas', 'stock', 'facturas', 'correo'],
      decideHere: '→ decidir aquí',
      whereFirst: '¿DÓNDE MIRAR PRIMERO?',
      dotsSmall: '1 punto = 1 registro · datos ficticios',
      dotsLarge: 'cada punto, un registro · agrupados por patrón · datos ficticios',
      skillTip: (c, n) => `conecta ${plural(c, 'caso', 'casos')} y ${plural(n, 'nota', 'notas')} · clic para filtrar`,
      all: 'Todos', asList: '☰ ver como lista', asMap: '✱ ver el mapa',
      thCase: 'Caso', thType: 'Tipo', thTools: 'Herramientas', thDemo: 'Demo',
      card: 'Ficha', caseTag: 'caso', note: '✱ Nota corta', noteSoon: '✱ Nota en preparación.',
      project: 'Proyecto personal', openCard: 'Abrir ficha →',
      sec: {
        contexto: 'Contexto', reto: 'Reto', enfoque: 'Enfoque', resultado: 'Resultado', validacion: 'Cómo lo validé',
        aprendizaje: 'Lo que aprendí', pregunta: 'Pregunta', hallazgo: 'Qué encontré', limites: 'Límites'
      },
      // Demos
      live: 'datos ficticios · interactivo', livePublic: 'datos públicos · interactivo', liveSynth: 'datos sintéticos · interactivo',
      btTitle: 'Backtest · ¿bate el modelo a la referencia ingenua?', btAria: 'Ventas reales y dos previsiones',
      btCut: 'corte: mes', btCutAria: 'Mes de corte del backtest', btErrNaive: 'error ingenua', btErrModel: 'error modelo',
      btTest: 'prueba →', btTrain: '← entrena', btMonth: 'M', btReal: 'real', btNaive: 'ingenua', btModel: 'modelo',
      btWin: d => `✓ El modelo gana por ${d} puntos: se usa.`, btLose: '✗ Gana la referencia ingenua: el modelo no se usa.',
      brTitle: 'Puente · del resultado de gestión al contable', brAria: 'Gráfico de cascada del puente',
      brSteps: ['Gestión', 'Ventas', 'Coste', 'Ingresos', 'Gastos', 'Contable'],
      brCheck: 'comprobación', brOk: '✓ cuadra', brKo: d => `✗ no cuadra: faltan ${d} por explicar`,
      brBreak: 'Romper un dato', brFix: 'Arreglar el dato', brNote: 'Gestión + ajustes − contable. Tiene que dar 0.',
      hmTitle: 'Llamadas por media hora · media por día', hmAria: 'Mapa de calor de llamadas por día y franja',
      hmDays: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'], hmAbbr: ['L', 'M', 'X', 'J', 'V'],
      hmOpen: 'apertura', hmNoon: 'mediodía', hmClose: 'cierre', hmLast: 'última media hora', hmSlot: (s, n) => `franja ${s} de ${n}`,
      hmTag: 'última media hora ¿cerrar?', hmTouch: 'Toca una celda.', hmHover: 'Pasa el ratón por una celda.', hmCalls: 'llamadas por día',
      rdTitle: 'Telaraña · cumplimiento de objetivos (1 = objetivo)', rdAria: 'Gráfico de telaraña',
      rdAxes: ['Llamadas', 'Ofertas', 'Pedidos', 'Seguimiento', 'Cobertura', 'Respuesta'],
      rdSets: ['Media del equipo', 'Persona A', 'Persona B'], rdTarget: 'objetivo = 1',
      rsTitle: 'Antes → después · el mismo informe, auditado', rsRows: ['Memoria', 'Tablas', 'Columnas', 'Medidas'],
      rsNote: 'Rayado = antes. Color = lo que queda después.', rsAgain: 'Repetir',
      dqTitle: 'Reglas de calidad · % de líneas afectadas y su umbral', dqAria: 'Barras de líneas afectadas por cada regla, con su umbral',
      dqRules: ['Precio no positivo', 'Cantidad negativa sin ser abono', 'Línea duplicada exacta', 'Sin cliente', 'Sin descripción', 'Portes, comisiones y ajustes', 'Factura de abono', 'País sin especificar'],
      dqSev: { todas: 'todas', rechazar: 'rechazar', marcar: 'marcar', informar: 'informar' },
      dqAll: 'La raya negra es el umbral de cada regla. Ninguna lo supera, así que la ejecución pasa.',
      dqRechazar: 'Estas líneas no llegan a la tabla limpia: van a la de rechazos con su motivo.',
      dqMarcar: 'Estas líneas se cargan, pero llevan la marca de la regla para poder filtrarlas.',
      dqInformar: 'Solo se cuentan: nunca hacen fallar la ejecución.',
      clTitle: 'Calibración por decil · año de test', clAria: 'Probabilidad prevista frente a tasa de éxito real por decil',
      clFollow: k => `Seguir solo el <b class="k mono">${k}</b> mejor puntuado`, clRangeAria: 'Porcentaje de ofertas mejor puntuadas',
      clTop: 'éxito de esas ofertas', clAllRate: 'éxito de todas', clPerfect: 'calibración perfecta', clFollowed: 'ofertas que sigues',
      clX: 'probabilidad prevista',
      clNote: 'Cada punto es un 10 % de las ofertas. Si caen sobre la diagonal, una probabilidad del 40 % significa de verdad 4 de cada 10.',
      prTitle: 'Margen recomendado · qué pasa si se oferta por debajo', prAria: 'Margen recomendado y margen real durante 36 meses',
      prDisc: 'descuento sobre el recomendado:', prDiscAria: 'Puntos de descuento sobre el margen recomendado', prPts: 'pts',
      prAnchor: 'Anclar la referencia', prFree: 'Volver a la base móvil', prEnd: 'recomendado en el mes 36',
      prRec: 'recomendado', prReal: 'margen real', prStart: 'inicio',
      prDrift: d => `✗ La referencia se va a la deriva: ${d} puntos menos en tres años, sin que nadie lo decida.`,
      prStable: '✓ Los ajustes compensan el descuento: la referencia se mantiene.',
      prRise: d => `↑ Sin descuento, la referencia sube sola: ${d} puntos más en tres años. El bucle funciona en los dos sentidos.`,
      prAnchored: d => `✓ Anclada, la referencia no se mueve y el descuento queda a la vista: ${d} puntos por oferta.`,
      prNote: 'Base = margen real medio de los 12 meses anteriores. Los ajustes suman 1 punto. Datos ficticios.',
      crmTitle: 'Ficha de prospecto · no avanza sin sus datos',
      crmStages: ['Prospecto', 'Oportunidad', 'Cliente'],
      crmFields: ['NIF', 'Dirección fiscal', 'País', 'Canal', 'Contacto principal', 'Comercial asignado'],
      crmReq: 'campos obligatorios', crmGo: 'Pasar a oportunidad →', crmReset: 'Empezar de nuevo',
      crmBlocked: f => `✗ No avanza. Falta: ${f}. Toca un campo para rellenarlo.`,
      crmSending: '→ Oportunidad: los datos viajan al ERP…',
      crmDone: '✓ Cliente dado de alta en el ERP. Desde ahora manda el ERP: la ficha baja al CRM y aquí ya no se edita.',
      crmSync: [['Clientes', 'ERP → CRM'], ['Prospectos', 'solo CRM'], ['Ofertas', 'ERP → CRM']],
      rlsTitle: 'Seguridad por filas · mismo informe, distinta persona',
      rlsUsers: ['Dirección', 'Resp. unidad B', 'ana@ejemplo.com', 'luis@ejemplo.com'],
      rlsZones: ['Norte', 'Sur', 'Este'], rlsCols: ['Unidad', 'Zona', 'Comercial', 'Ventas (k)'], rlsTotal: 'Total que ve',
      rlsStatic: 'rol fijo', rlsDyn: 'rol dinámico', rlsNoFilter: 'sin filtro: lo ve todo',
      rlsVerdict: (n, t) => `Ve ${n} de ${t} filas. El modelo y el informe son los mismos para todos: el filtro lo aplica el modelo, no el informe.`,
      clsTitle: 'Segmentación de clientes · ¿cuántos grupos?', clsAria: 'Clientes agrupados con K-Means y silueta según el número de grupos',
      clsKAria: 'Número de grupos', clsSil: 'silueta (más alta, mejor)', clsBars: 'silueta según k',
      clsX: 'volumen ofertado', clsY: 'tasa de éxito',
      clsNames: ['fieles: poca variedad, mucho éxito', 'variados, margen estable', 'grandes, margen irregular', 'pequeños, poco éxito'],
      clsBest: k => `✓ Con k = ${k} la silueta es la más alta: los grupos están bien separados.`,
      clsOther: (k, b) => `Con k = ${k} la silueta es más baja: hay grupos partidos o mezclados. Prueba k = ${b}.`
    },
    en: {
      hintTouch: '◎ watch them connect',
      openCaseOf: (p, t) => `${p}: open the case “${t}”`,
      graphHintTouch: 'The lines are the tools that connect them. Tap one to see where I used it and tap a case to open it.',
      chartHint: '↑ click a column: the real case behind it', chartHintTouch: '↑ tap a column: the real case behind it',
      heroCtrl: 'Animation', heroPause: 'Pause the animation', heroPlay: 'Resume the animation', heroReplay: 'Replay the animation',
      heroChapters: ['Start', 'Observation 01', 'Observation 02', 'Observation 03'],
      skyTags: ['SQL', 'Python', 'Power BI', 'DAX', 'ERP', 'API', 'CSV', 'PDF', 'Excel', 'calls', 'quotes', 'costs', 'sales', 'stock', 'invoices', 'email'],
      decideHere: '→ decide here',
      whereFirst: 'WHERE TO LOOK FIRST?',
      dotsSmall: '1 dot = 1 record · fictitious data',
      dotsLarge: 'each dot, one record · grouped by pattern · fictitious data',
      skillTip: (c, n) => `links ${plural(c, 'case', 'cases')} and ${plural(n, 'note', 'notes')} · click to filter`,
      all: 'All', asList: '☰ view as list', asMap: '✱ view the map',
      thCase: 'Case', thType: 'Type', thTools: 'Tools', thDemo: 'Demo',
      card: 'Card', caseTag: 'case', note: '✱ Short note', noteSoon: '✱ Note in progress.',
      project: 'Personal project', openCard: 'Open card →',
      sec: {
        contexto: 'Context', reto: 'Challenge', enfoque: 'Approach', resultado: 'Result', validacion: 'How I validated it',
        aprendizaje: 'What I learned', pregunta: 'Question', hallazgo: 'What I found', limites: 'Limits'
      },
      live: 'fictitious data · interactive', livePublic: 'public data · interactive', liveSynth: 'synthetic data · interactive',
      btTitle: 'Backtest · does the model beat the naive baseline?', btAria: 'Actual sales and two forecasts',
      btCut: 'cutoff: month', btCutAria: 'Backtest cutoff month', btErrNaive: 'naive error', btErrModel: 'model error',
      btTest: 'test →', btTrain: '← train', btMonth: 'M', btReal: 'actual', btNaive: 'naive', btModel: 'model',
      btWin: d => `✓ The model wins by ${d} points: it gets used.`, btLose: '✗ The naive baseline wins: the model is not used.',
      brTitle: 'Bridge · from management result to accounting result', brAria: 'Bridge waterfall chart',
      brSteps: ['Management', 'Sales', 'Cost', 'Income', 'Expenses', 'Accounting'],
      brStepsShort: ['Mgmt.', 'Sales', 'Cost', 'Income', 'Expenses', 'Account.'],
      brCheck: 'check', brOk: '✓ reconciles', brKo: d => `✗ does not reconcile: ${d} left to explain`,
      brBreak: 'Break a figure', brFix: 'Fix the figure', brNote: 'Management + adjustments − accounting. It has to equal 0.',
      hmTitle: 'Calls per half hour · daily average', hmAria: 'Heatmap of calls by day and time slot',
      hmDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], hmAbbr: ['M', 'T', 'W', 'T', 'F'],
      hmOpen: 'opening', hmNoon: 'midday', hmClose: 'closing', hmLast: 'last half hour', hmSlot: (s, n) => `slot ${s} of ${n}`,
      hmTag: 'last half hour: close?', hmTouch: 'Tap a cell.', hmHover: 'Hover over a cell.', hmCalls: 'calls per day',
      rdTitle: 'Radar · target achievement (1 = target)', rdAria: 'Radar chart',
      rdAxes: ['Calls', 'Quotes', 'Orders', 'Follow-up', 'Coverage', 'Response'],
      rdSets: ['Team average', 'Person A', 'Person B'], rdTarget: 'target = 1',
      rsTitle: 'Before → after · the same report, audited', rsRows: ['Memory', 'Tables', 'Columns', 'Measures'],
      rsNote: 'Hatched = before. Color = what is left after.', rsAgain: 'Replay',
      dqTitle: 'Quality rules · % of lines affected and their threshold', dqAria: 'Bars of lines affected by each rule, with its threshold',
      dqRules: ['Non-positive price', 'Negative quantity, not a credit', 'Exact duplicate line', 'No customer', 'No description', 'Shipping, fees and adjustments', 'Credit note', 'Unspecified country'],
      dqSev: { todas: 'all', rechazar: 'reject', marcar: 'flag', informar: 'report' },
      dqAll: 'The black mark is each rule\'s threshold. None is exceeded, so the run passes.',
      dqRechazar: 'These lines never reach the clean table: they go to the rejects table with their reason.',
      dqMarcar: 'These lines are loaded, but carry the rule\'s flag so they can be filtered out.',
      dqInformar: 'They are only counted: they never make the run fail.',
      clTitle: 'Calibration by decile · test year', clAria: 'Predicted probability versus actual success rate by decile',
      clFollow: k => `Follow only the top <b class="k mono">${k}</b> by score`, clRangeAria: 'Share of top-scored quotes',
      clTop: 'success of those quotes', clAllRate: 'success of all', clPerfect: 'perfect calibration', clFollowed: 'quotes you follow',
      clX: 'predicted probability',
      clNote: 'Each dot is 10% of the quotes. If they sit on the diagonal, a 40% probability really means 4 out of 10.',
      prTitle: 'Recommended margin · what happens when quotes go out below it', prAria: 'Recommended margin and actual margin over 36 months',
      prDisc: 'discount on the recommendation:', prDiscAria: 'Discount points on the recommended margin', prPts: 'pts',
      prAnchor: 'Anchor the reference', prFree: 'Back to the rolling base', prEnd: 'recommended in month 36',
      prRec: 'recommended', prReal: 'actual margin', prStart: 'start',
      prDrift: d => `✗ The reference drifts: ${d} points lower in three years, without anyone deciding it.`,
      prStable: '✓ The adjustments offset the discount: the reference holds.',
      prRise: d => `↑ With no discount, the reference climbs on its own: ${d} points higher in three years. The loop works both ways.`,
      prAnchored: d => `✓ Anchored, the reference stays put and the discount is out in the open: ${d} points per quote.`,
      prNote: 'Base = average actual margin of the previous 12 months. Adjustments add 1 point. Fictitious data.',
      crmTitle: 'Prospect record · it does not move on without its data',
      crmStages: ['Prospect', 'Opportunity', 'Customer'],
      crmFields: ['Tax ID', 'Billing address', 'Country', 'Channel', 'Main contact', 'Assigned salesperson'],
      crmReq: 'required fields', crmGo: 'Move to opportunity →', crmReset: 'Start over',
      crmBlocked: f => `✗ It does not move on. Missing: ${f}. Tap a field to fill it in.`,
      crmSending: '→ Opportunity: the data travels to the ERP…',
      crmDone: '✓ Customer created in the ERP. From now on the ERP owns it: the record flows down to the CRM and can no longer be edited here.',
      crmSync: [['Customers', 'ERP → CRM'], ['Prospects', 'CRM only'], ['Quotes', 'ERP → CRM']],
      rlsTitle: 'Row-level security · same report, different person',
      rlsUsers: ['Management', 'Unit B lead', 'ana@example.com', 'luis@example.com'],
      rlsZones: ['North', 'South', 'East'], rlsCols: ['Unit', 'Region', 'Salesperson', 'Sales (k)'], rlsTotal: 'Total they see',
      rlsStatic: 'fixed role', rlsDyn: 'dynamic role', rlsNoFilter: 'no filter: sees everything',
      rlsVerdict: (n, t) => `Sees ${n} of ${t} rows. The model and the report are the same for everyone: the model applies the filter, not the report.`,
      clsTitle: 'Customer segmentation · how many groups?', clsAria: 'Customers grouped with K-Means and silhouette by number of groups',
      clsKAria: 'Number of groups', clsSil: 'silhouette (higher is better)', clsBars: 'silhouette by k',
      clsX: 'quoted volume', clsY: 'success rate',
      clsNames: ['loyal: little variety, high success', 'varied, stable margin', 'large, irregular margin', 'small, low success'],
      clsBest: k => `✓ With k = ${k} the silhouette is highest: the groups are well separated.`,
      clsOther: (k, b) => `With k = ${k} the silhouette is lower: groups are split or mixed. Try k = ${b}.`
    }
  };

  // Textos fijos del HTML, solo en inglés (el HTML ya está en español). Clave = data-i18n.
  const STATIC_EN = {
    'meta.title': 'Miquel · Data → decisions',
    'meta.desc': 'Real BI, analytics and forecasting case studies. All anonymized, with fictitious data.',
    'meta.ogdesc': 'Real BI, analytics and forecasting cases, and personal projects with public and synthetic data.',
    'meta.ogalt': 'Pixel art portrait of Miquel Tatjé, Data Analyst',
    home: 'Home', sections: 'Sections',
    'nav.casos': 'Cases', 'nav.metodo': 'Method', 'nav.proyectos': 'Projects', 'nav.sobre': 'About', 'nav.contacto': 'Contact',
    'lang.label': 'Language',
    'found.title': 'Connections you have found: with the cursor, in the animation and by opening cases',
    found: '<b id="found">0</b> connections found',
    'hero.h1': 'Scattered data, disconnected. Miquel, Data Analyst: I find the connections that turn data into decisions.',
    'hero.lead': 'Scattered data.<br>Disconnected.',
    'hero.hint': '◎ hover to see connections',
    obs1: 'Observation 01', obs2: 'Observation 02', obs3: 'Observation 03',
    'cap1': 'Sales, calls, quotes, costs. <mark>Every piece in its place</mark> and <mark class="noise">a lot of noise</mark>.',
    'cap2': 'The connections were already there.<br>You just have to see them.',
    'cap3': 'Once sorted, they tell you<br>where to look first.',
    punch: 'I find the <mark>connections</mark> that turn data into decisions.',
    seeCases: 'See the cases →',
    figures: 'Figures',
    's1.l': 'Model memory', 's1.h': 'after ÷ before − 1',
    's2.l': 'Bridge residual', 's2.h': 'management + adjustments − accounting',
    's3.l': 'Errors found', 's3.h': 'in a single QA review',
    's4.l': 'Cases published', 's4.h': 'and counting',
    'stat.go': 'see the case →', 'stat.goAll': 'see them all →',
    'contacto.found': 'You have found <b class="found-n">0</b> connections in this portfolio. The next one is in your data.',
    'casos.tag': '02 · Cases', 'casos.h2': 'Every star is<br>a real project.',
    'casos.p': 'The lines are the tools that connect them. Hover over one to see where I used it, drag the dots and click a case to open it.',
    'casos.aria': 'Map of cases and tools',
    legend: '<i class="dot"></i> case &nbsp; <i class="dot out"></i> tool &nbsp; <span class="red">✱</span> note',
    'notas.aria': 'Short notes', 'notas.tag': 'Short notes · what I learn along the way',
    'metodo.tag': '03 · How I work', 'metodo.h2': 'AI speeds things up.<br>Validation decides.',
    'metodo.p': 'One AI model plans and reviews, another implements, and I validate at the checkpoints. No figure goes out until it reconciles.',
    'm1.h': 'Question', 'm1.p': 'What is being decided, who decides it and with what. Business questions, in writing.',
    'm2.h': 'Plan', 'm2.p': 'One model audits and writes a closed plan with acceptance criteria.',
    'm3.h': 'Build', 'm3.p': 'Another model carries it out in a clean session, with reproducible scripts.',
    'm4.h': 'Validation', 'm4.p': 'Reconciliations to 0, backtests, before-and-after inventories.',
    'm5.h': 'Checkpoint', 'm5.p': 'I review it myself in the real tool before moving on.',
    'm6.h': 'Delivery', 'm6.p': 'Something someone uses, with its limits explained.',
    'proy.tag': '04 · Personal projects', 'proy.h2': 'Outside work,<br>the same questions.',
    'proy.p': 'Projects with my own code and public, synthetic or personal data. Here I can show every figure.',
    'proy.apps': 'I also build tools for myself',
    'sobre.tag': '05 · About me', 'sobre.h2': 'I\'m Miquel.<br>Data Analyst.',
    'sobre.lead': 'I work with data at an industrial company. My day-to-day sits between the ERP, the BI models and the questions of the people who have to decide: sales, finance, operations and management.',
    'sobre.p1': 'I\'m an economist by training and joined the company in administration, reconciling bank accounts. From there I moved into data: I built from scratch the Power BI reporting system that every department uses today, with its ETL, its models and its documentation. Now I act as the bridge between business and technology.',
    'sobre.p2': 'What I do best is <mark>finding the thread</mark>: why two figures don\'t match, what pattern lies behind a drop, what data is missing to make a decision. And then explaining it so it makes sense without me in the room.',
    'sobre.p3': 'I use AI as a method, not a shortcut: one model plans, another implements, and I validate every figure before it goes out.',
    pr1: '<span class="mono">01</span><b>Business first.</b> Every piece of work starts with a question from someone who has to decide.',
    pr2: '<span class="mono">02</span><b>Figures that reconcile.</b> Reconciliations to zero, backtests against a naive baseline, before-and-after checks.',
    pr3: '<span class="mono">03</span><b>Explain without jargon.</b> If the person who decides doesn\'t understand it, the analysis isn\'t finished.',
    'pf.aria': 'Profile card', 'pf.head': 'Observer\'s card', 'pf.alt': 'Pixel art portrait of Miquel',
    'pf.sector': 'Sector', 'pf.sectorV': 'Industry · B2B',
    'pf.work': 'Focus', 'pf.workV': 'BI, analytics and forecasting, finance and controlling, ERP data quality, documentation',
    'pf.career': 'Career',
    'pf.c1': '<span class="mono">2026 – now</span>Data Analyst',
    'pf.c3': '<span class="mono">2022 – 2023</span>Administration and treasury',
    'pf.cNote': 'All three at the same industrial company.',
    'pf.edu': 'Education',
    'pf.e1': '<span class="mono">2026</span>AI and Innovation Program · Founderz',
    'pf.e2': '<span class="mono">2024</span>Postgraduate degree in Business Intelligence and Big Data Analytics · UOC',
    'pf.e3': '<span class="mono">2022</span>Bachelor\'s degree in Economics · UPF, with an Erasmus at the University of Edinburgh',
    'pf.cert': 'Certificates', 'pf.certV': 'Advanced Power BI · Power Apps and Power Automate · Advanced quantitative methods (UPF)',
    'pf.lang': 'Languages', 'pf.langV': 'Catalan and Spanish, native · English C1 (Cambridge CAE)',
    'pf.tools': 'Tools', 'pf.data': 'Data', 'pf.analytics': 'Analytics', 'pf.code': 'Code', 'pf.ai': 'AI',
    'pf.ts': 'Time series', 'pf.planner': 'Planner and implementer',
    'contacto.tag': '06 · Contact', 'contacto.h2': 'Let\'s connect<br>your data.',
    'contacto.foot': 'All cases are anonymized. Charts use fictitious data.',
    close: 'Close', card: 'Card', pctSuffix: '%'
  };

  const ui = UI[lang];
  const I18N = window.I18N = {
    lang,
    locale: lang === 'en' ? 'en-US' : 'es-ES',
    ui,
    // Porcentaje con el formato de cada idioma: "7,3 %" en español, "7.3%" en inglés.
    pct: (s) => lang === 'en' ? `${s}%` : `${s} %`
  };

  // Aplica los textos fijos en inglés. Avisa en consola si falta alguna clave para no publicar huecos.
  function applyStatic() {
    if (lang === 'es') return;
    const T = STATIC_EN, miss = k => { console.warn('[i18n] falta la clave', k); return null; };
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const v = T[el.dataset.i18n] ?? miss(el.dataset.i18n);
      if (v != null) el.innerHTML = v;
    });
    // data-i18n-attr="atributo:clave; atributo:clave"
    document.querySelectorAll('[data-i18n-attr]').forEach(el => {
      el.dataset.i18nAttr.split(';').forEach(pair => {
        const [attr, key] = pair.split(':').map(s => s.trim());
        const v = T[key] ?? miss(key);
        if (v != null) el.setAttribute(attr, v);
      });
    });
    document.title = T['meta.title'];
  }

  // Selector ES / EN: guarda la elección y recarga en el idioma pedido, conservando la sección (#hash).
  function initSwitch() {
    document.querySelectorAll('[data-lang]').forEach(a => {
      const l = a.dataset.lang;
      a.href = `?lang=${l}${location.hash}`;
      a.classList.toggle('on', l === lang);
      if (l === lang) a.setAttribute('aria-current', 'true');
      a.addEventListener('click', e => {
        e.preventDefault();
        if (l === lang) return;
        store.set(l);
        location.href = `${location.pathname}?lang=${l}${location.hash}`;
      });
    });
  }

  applyStatic();
  initSwitch();
})();
