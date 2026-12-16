// English content. Mirrors data.es.js: same ids, same order, same demos and images.
// Same anonymization rules: no company, people, clients or business figures.
window.PORTFOLIO_DATA = window.PORTFOLIO_DATA || {};
window.PORTFOLIO_DATA.en = {
  autor: 'Miquel',
  rol: 'Data Analyst',

  tipos: {
    'Analytics': '#1F3BFF',
    'BI': '#111111',
    'Finance': '#FFE24A',
    'Operations': '#12A150',
    'ERP · QA': '#D7261E',
    'Documentation': '#B9B6AA'
  },

  casos: [
    {
      id: 'prevision-anual',
      titulo: 'Annual sales forecast by item',
      corto: 'Annual forecast',
      tipo: 'Analytics',
      destacado: true,
      demo: 'backtest',
      etiquetas: ['Python', 'SQL', 'Time series', 'Excel', 'AI'],
      resumen: 'Forecasting a full year, item by item, with figures the sales leadership can stand behind.',
      contexto: 'An industrial company with thousands of items and a huge long tail: most of them sell little and irregularly. Sales leadership has to decide which products to push, keep, make to order or discontinue.',
      reto: 'Forecast sales by item and month in an explainable way. Raw material prices move the amounts without any change in demand.',
      enfoque: [
        'Forecast physical units, not euros, to isolate the price effect.',
        'Three years of monthly history per item, with the gaps filled with zeros.',
        'ABC-XYZ segmentation: regular, intermittent, new, special and long tail.',
        'One method per segment: ETS, intermittent demand (TSB), aggregated tail (Holt) and a new-product curve.',
        'Every model competes against a naive baseline (repeat the last 12 months). If it does not beat it, it is not used.'
      ],
      resultado: 'An Excel file with one row per item, a reliability level per row, a reserve for products that do not exist yet and a sales adjustment column for what statistics cannot know.',
      validacion: 'Backtest with a strict time cutoff, control figures at every step and every task reviewed before approval.',
      aprendizaje: 'The most sophisticated model does not always win. Proving it with data earns more credibility than using it.'
    },
    {
      id: 'margen-recomendado',
      titulo: 'Recommended margin system for sales quotes',
      corto: 'Pricing',
      tipo: 'Analytics',
      destacado: true,
      demo: 'pricing',
      etiquetas: ['SQL', 'Python', 'Statistics'],
      resumen: 'A reference margin for every quote line, calculated from data, and an honest measure of what it achieves.',
      contexto: 'An industrial company with thousands of items. Each salesperson set the margin of every quote at their own discretion, with a lot of spread between similar quotes.',
      reto: 'Give salespeople, at the moment of quoting, a reference margin that helps win more quotes without giving margin away, and that can be explained.',
      enfoque: [
        'Starting margin: the actual margin of the last 12 months of deliveries by technical product family, recalculated every night.',
        'Adjustments in margin points by customer and deal: region, channel, country, item turnover and quantity tier.',
        'Cost adjusted by ABC-XYZ class and technical features, to offset the tendency to cut the price too far.',
        'Statistical analysis of the catalog and the quote history to propose the coefficients. Sales management signs them off.',
        'A minimum margin per family that warns but does not block: the salesperson always decides.'
      ],
      resultado: 'Salespeople see the recommended margin and a traffic light while they prepare the quote. Since it has been in use, quote conversion and the margin obtained have improved, according to the company itself.',
      validacion: 'I now measure its effect with a conversion model per quote line. Comparing before and after is not enough: the market and the configuration change at the same time, so that comparison does not prove the cause.',
      aprendizaje: 'A recommendation that learns from its own results can drift: if quotes go out below it, the reference drops with them. Discounts have to be measured, not absorbed.'
    },
    {
      id: 'implantacion-crm',
      titulo: 'Rolling out a CRM connected to the ERP',
      corto: 'CRM + ERP',
      tipo: 'Operations',
      destacado: true,
      demo: 'crm',
      etiquetas: ['HubSpot', 'ERP', 'Data quality'],
      resumen: 'A stalled project I picked up: redesign the integration, decide which system owns each piece of data and get the sales team to use it.',
      contexto: 'The CRM had been stalled for a while after several people left. The tool was already chosen and the ERP integration was half-defined and did not fit how the company works. I picked it up at the start of the year.',
      reto: 'Connect CRM and ERP without duplicating data or creating conflicts, and get salespeople to adopt it in their daily work.',
      enfoque: [
        'Discovery with sales, marketing and both partners, the CRM one and the ERP one, to understand capabilities and needs.',
        'Integration redesigned with one owner per piece of data: customers are born in the ERP and flow down to the CRM, prospects are born only in the CRM, and quotes are made in the ERP and flow up to the CRM.',
        'Pipelines and workflows adapted to how the team works. The opportunity stage is the one that sends the data to the ERP.',
        'Quality at the point of entry: required fields, dropdowns and records that cannot move to the next stage until the data is complete. I proposed creating the master data in the CRM itself and management signed it off.',
        'Initial data load and coordination of both partners, who did not know the company\'s own fields.',
        'Weekly training that I design from what the team asks for in each session, with user manuals.'
      ],
      resultado: 'The CRM is in production and integrated with the ERP, with more complete customer records. I measure adoption through the activities salespeople log: the goal is for them to log their visits.',
      validacion: 'A week of data tests in both directions with both partners and then tests with five key users before training everyone else.',
      aprendizaje: 'An integration is designed by deciding which system owns each piece of data. Adoption, by adapting the tool to how people work.'
    },
    {
      id: 'sistema-bi',
      titulo: 'A company-wide BI system built from scratch',
      corto: 'BI from scratch',
      tipo: 'BI',
      destacado: true,
      demo: 'rls',
      etiquetas: ['Power BI', 'DAX', 'ETL', 'SQL'],
      resumen: 'From scattered figures in spreadsheets to a BI system every department uses, with its ETL, its models, its security and its documentation.',
      contexto: 'When I started as an analyst there was no corporate BI. Each department pulled its numbers from the ERP and from spreadsheets, and other companies in the group ran different ERPs.',
      reto: 'Give each department its figures without redoing the work for every report, keep the system refreshing on its own and make sure each person only sees what they should.',
      enfoque: [
        'ETL from the ERP and from the other companies\' monthly Excel files into a database of our own.',
        'Semantic models per department that feed several reports and enable self-service.',
        'About fifteen reports built end to end: data model, DAX and performance.',
        'Row-level security: fixed roles per group and, where needed, dynamic security based on the signed-in user.',
        'When a KPI needed data that did not exist, an ERP input screen for the key user to enter it and custom tables to store it.',
        'Organization-wide Power BI administration: dataflows, capacity and refreshes.'
      ],
      resultado: 'A system every department uses, from management to purchasing, with a single source for each figure. The executive committee\'s tracking report, which used to be prepared by hand, now comes out of the same system.',
      validacion: 'Every report is checked against the ERP before it is published, and every model has its documentation.',
      aprendizaje: 'One good model per department is worth more than many reports: every new report starts from something already validated.'
    },
    {
      id: 'segmentacion-pricing',
      titulo: 'Segmenting customers and items to fine-tune pricing',
      corto: 'Segmentation',
      tipo: 'Analytics',
      destacado: true,
      demo: 'clusters',
      etiquetas: ['Python', 'SQL', 'scikit-learn', 'Power BI'],
      resumen: 'My master\'s thesis: I wanted a model that recommended the price, saw there was no data to do it properly and turned it into a useful segmentation.',
      contexto: 'The company was launching a pricing tool with coefficients that sales management set from its knowledge of the market. Tuning them took a lot of time.',
      reto: 'The original goal was a machine learning model that recommended the price of each quote to gain conversion and margin.',
      enfoque: [
        'Preliminary study: recommending prices needed competitor prices and a history of the coefficients. Neither existed, because the tool was only a few months old. I dropped the model.',
        'New goal: segment customers and items to see where the tool recommended well and where its coefficients were off.',
        'ETL from SQL Server to clean and prepare the data, and exploratory analysis to choose the variables: quoted and delivered amounts, success rate, margin and variety of items.',
        'Four algorithms compared (K-Means, K-Medians, K-Medoids and Fuzzy C-Means) on three metrics: silhouette, Davies-Bouldin and Calinski-Harabasz, averaged over 500 runs.',
        'Results in Power BI for the sales team.'
      ],
      resultado: 'Four well-separated customer groups, among them the most valuable (variety, volume, profitability and success) and their opposite. Items grouped less cleanly, and a segmentation by province was dropped because it separated nothing.',
      validacion: 'K-Means won on all three metrics, for both customers and items. Each group was interpreted variable by variable before accepting it.',
      aprendizaje: 'Knowing when not to build a model is analysis too. Without the right data, an intermediate step you can defend is worth more than a model you cannot.'
    },
    {
      id: 'consolidado-grupo',
      titulo: 'Group consolidation and bridge to the accounting result',
      corto: 'Bridge to accounting',
      tipo: 'Finance',
      destacado: true,
      demo: 'puente',
      etiquetas: ['Power BI', 'DAX', 'AI'],
      resumen: 'Why the BI result does not match the accounting one, explained line by line with no residual.',
      contexto: 'A controlling report by business unit. It was missing the consolidation of a group with several companies and different sources (ERP and spreadsheets).',
      reto: 'Consolidate without double counting, eliminate intercompany items and explain the gap between the management result and the accounting result.',
      enfoque: [
        'Measure audit: an account counted twice, an "A or B" filter that was always true, measures that added in another company.',
        'Visible intercompany elimination and reconciliation pages whose check must equal 0 every month.',
        'Month-by-month bridge: sales adjustments, purchase cost and inventory, income and expenses outside the perimeter.',
        'A third of the measures removed: nobody used them.'
      ],
      resultado: 'Checks at 0 and a bridge that reconciles with the official close with no residual.',
      validacion: 'A backup before every change, scripts that check against the original text and expected values calculated before opening the report.',
      aprendizaje: 'A financial report earns trust when it shows its own checks.'
    },
    {
      id: 'pdf-direccion',
      titulo: 'From a manual Excel to an automatic PDF for management',
      corto: 'PDF for management',
      tipo: 'Finance',
      destacado: false,
      etiquetas: ['Report Builder', 'DAX', 'PowerShell'],
      resumen: 'A monthly report that non-technical readers can follow, generated from a single parameter.',
      contexto: 'Every month management received an Excel file prepared by hand and printed at an unreadable scale.',
      reto: 'A readable, automatic PDF that uses the model\'s already validated figures.',
      enfoque: [
        'Paginated report connected to the semantic model. One single query covers every entity.',
        'The report file is generated by a script and validated against the official schema.',
        'Designed for reading: large type, one automatic sentence per table, ▲▼ with meaningful colors.'
      ],
      resultado: 'Pick the last closed month and the PDF is generated, reusing the validated figures.',
      validacion: 'Figures compared month by month against the validated query.',
      aprendizaje: 'Designing for the real reader changes technical decisions: fewer columns, more sentences.'
    },
    {
      id: 'rediseno-informe',
      titulo: 'Audit and redesign of an inherited report',
      corto: 'Report redesign',
      tipo: 'BI',
      destacado: true,
      demo: 'rediseno',
      etiquetas: ['Power BI', 'DAX', 'Node.js', 'TypeScript', 'AI'],
      resumen: 'Cleaning up, fixing and redesigning a report that grew out of control, without losing anything along the way.',
      contexto: 'A sales report on quotes, orders and sales that had grown for years: dozens of pages and hundreds of visuals.',
      reto: 'Clean it up and fix it without breaking what people use, and make it understandable for non-expert users.',
      enfoque: [
        'Read-only audit with an automatic inventory of tables, columns, measures, visuals and bookmarks.',
        'Cleanup with checkpoints: buttons that did nothing, a ranking that ignored a filter, two bases for the same %.',
        'Redesign based on an HTML demo approved before touching the report.',
        'Content contract: a script compares before and after so no information is lost without permission.'
      ],
      resultado: '10 errors fixed, a much lighter model and pages in plain language.',
      validacion: 'Automatic validators against the official schema and control queries before and after.',
      aprendizaje: 'Understand and clean up first; change second.'
    },
    {
      id: 'productividad-equipos',
      titulo: 'Sales team productivity',
      corto: 'Productivity',
      tipo: 'BI',
      destacado: true,
      demo: 'telarana',
      etiquetas: ['Power BI', 'DAX', 'TypeScript', 'ETL'],
      resumen: 'A report that would not refresh, turned into a fair scorecard per person.',
      contexto: 'A team activity report that exceeded the license capacity and would not refresh.',
      reto: 'Make it work again and measure fairly: a day of vacation is not the same as a day with no activity.',
      enfoque: [
        'Model optimization: unused columns, auto date tables and orphan queries removed.',
        'Days actually worked (vacation, remote work) taken from the HR software.',
        'Phone system data for a phone support page.',
        'Custom visuals: target radar chart, heatmap, per-person scorecard and weekly calendar.'
      ],
      resultado: 'The report refreshes again and every person has a scorecard with context.',
      validacion: 'Checkpoints in Power BI Desktop after every phase.',
      aprendizaje: 'In people metrics, the denominator matters as much as the numerator.'
    },
    {
      id: 'cierre-media-hora',
      titulo: 'Should we close half an hour earlier?',
      corto: 'Close earlier?',
      tipo: 'Operations',
      destacado: true,
      demo: 'heatmap',
      etiquetas: ['Python', 'Excel'],
      resumen: 'A scheduling decision answered with the phone system log, limits included.',
      contexto: 'A team lead wanted to close the phone service half an hour earlier.',
      reto: 'A phone system log with every row duplicated, callbacks within seconds and badly formatted extensions.',
      enfoque: [
        'Cleanup and logical calls: if the same number calls back within 60 s, it is the same call.',
        'Analysis of the time slot: volume, who calls, whether they also call during core hours, whether they call back.',
        'Skepticism about the "natural experiment": the days that already closed earlier had fewer calls long before closing time.'
      ],
      resultado: 'An Excel file to explore and a two-page executive summary: low impact, but someone has to decide who takes those calls.',
      validacion: 'Control figures for the file (duplicates, totals) checked before any analysis.',
      aprendizaje: 'A good answer includes its limits.'
    },
    {
      id: 'radar-oportunidades',
      titulo: 'Sales opportunity radar',
      corto: 'Opportunity radar',
      tipo: 'BI',
      destacado: false,
      etiquetas: ['Power BI', 'DAX', 'TypeScript'],
      resumen: 'If we started from scratch, how would we spot opportunities with the data we already have?',
      contexto: 'There was an opportunities report nobody knew how to use. First I wrote its functional manual.',
      reto: 'Design from scratch a report that leads to concrete actions.',
      enfoque: [
        'Product before visuals: sales levers, variance bridge, customer migration and cohorts.',
        'A prioritized action table.',
        'An HTML demo before building.'
      ],
      resultado: 'A new report with a dozen custom visuals and an identity that became the style guide for the others.',
      validacion: 'Page-by-page review with the user.',
      aprendizaje: 'A reusable design system speeds up everything that comes after.'
    },
    {
      id: 'qa-erp',
      titulo: 'QA of an ERP development',
      corto: 'ERP QA',
      tipo: 'ERP · QA',
      destacado: false,
      etiquetas: ['SQL', 'QA'],
      resumen: 'Validating a vendor\'s code before production, without running anything against the ERP.',
      contexto: 'In sales quotes the cost came out as 0 in certain stock cases. An external vendor developed the fix.',
      reto: 'Know whether the development meets what was agreed before moving it to production.',
      enfoque: [
        'Compare the production code with the pre-production code.',
        'Review every agreed rule: met, not met or impossible to tell.',
        'A minimal test suite: only tests that catch a specific risk, each with a calculated expected result.',
        'Read-only SQL and open questions for the vendor.'
      ],
      resultado: 'Questions answered by reading the code and a business contradiction caught before production.',
      validacion: 'Every statement cited with its line of code.',
      aprendizaje: 'A few valuable tests are worth more than many filler ones.'
    },
    {
      id: 'manual-facturacion',
      titulo: 'Documenting a process only one person knew how to run',
      corto: 'Technical manual',
      tipo: 'Documentation',
      destacado: false,
      etiquetas: ['ETL', 'SQL'],
      resumen: 'A critical e-invoicing process, turned into a manual anyone can follow.',
      contexto: 'An ETL process generates files for the e-invoicing platform; some are fixed by hand before they are sent.',
      reto: 'Explain how it works inside and how it is operated, so it does not depend on a single person.',
      enfoque: [
        'Analysis of the job\'s code.',
        'Step-by-step recording of the process, enriched with technical explanations.'
      ],
      resultado: 'A technical user manual ready to hand the process over.',
      validacion: 'Reviewed with the person who runs the process.',
      aprendizaje: 'Documenting is also a way to reduce risk.'
    }
  ],

  // Personal projects: my own code, public or synthetic data. The figures are from my work, not from any company.
  proyectos: [
    {
      id: 'tenis-vision',
      titulo: 'Tennis technique analysis with computer vision',
      corto: 'Tennis · computer vision',
      tipo: 'Computer vision',
      pregunta: 'What should I fix first in my forehand and backhand, and how do I know if I have improved?',
      resumen: 'A pipeline that turns phone videos into data for every shot: skeleton, detected shots, phases and biomechanical measures.',
      portada: 'img/tennis-impacto.jpg',
      imagen: { src: 'img/tennis-fases.en.jpg', alt: 'Three frames of a forehand with the skeleton drawn on top: end of backswing, impact and end of follow-through.', pie: 'One of my forehands, split into phases by the system: end of backswing, impact and follow-through.' },
      cifras: [
        ['67 / 68', 'shots detected in development, with 1 false positive'],
        ['0.91 · 0.95', 'precision and recall on new videos, without touching the detector'],
        ['17', 'logged experiments, each with its conclusion']
      ],
      etiquetas: ['Python', 'RTMPose', 'ONNX Runtime', 'Streamlit', 'pandas', 'pytest'],
      enfoque: [
        'Choose the pose model with a benchmark on my own videos: MediaPipe, RTMPose, ViTPose and YOLO. RTMPose won, without a single left-right swap.',
        'Detect shots by combining pose and audio: the wrist peak says there is a shot; the sound, when the ball was hit.',
        'Tell forehand from backhand with a physical rule: the distance between the wrists just before impact.',
        'Split every shot into phases and compute 25 measures, each one only from the camera views where it can be measured.',
        'Use the ITF checklist as a reference: a person rates and the system provides the evidence.',
        'A Streamlit app to review shot by shot and follow progress by session.'
      ],
      resultado: 'The pipeline works end to end, from video to report: every shot with its image at each phase and its measures compared with my other shots.',
      hallazgo: 'The measures barely agree with human ratings. Only one consistently separates the good shots: hand height at impact. That is why the system does not say "this shot is wrong because of X", but how far it is from my good shots, with the image of the moment.',
      validacion: 'Manual annotations made before looking at what the system detects. Validation on new sessions without retuning the detector. 63 automated tests.',
      limites: 'A single camera, so the pose is 2D. At 60 fps, differences under 33 ms cannot be resolved. From behind, the arm hidden by the torso is not reliable with any model.',
      aprendizaje: 'A measure only stays if it helps decide what to fix. The skeleton is evidence, not a result.'
    },
    {
      id: 'etl-calidad',
      titulo: 'ETL with automatic data quality checks',
      corto: 'ETL and data quality',
      tipo: 'Data engineering',
      demo: 'reglas',
      pregunta: 'Can I trust this data for reporting, and what did I have to remove or flag to get there?',
      resumen: 'A pipeline that loads a million invoice lines, applies 12 quality rules and separates clean data from rejected data, with the reason.',
      cifras: [
        ['1.07M', 'invoice lines loaded'],
        ['12', 'quality rules written in SQL'],
        ['3.8%', 'of lines rejected, each with its rule']
      ],
      etiquetas: ['PostgreSQL', 'SQL', 'Python', 'Docker', 'pandas', 'pytest'],
      enfoque: [
        'Separate layers: raw (as it arrives), staging (typed), core (clean and flagged) and dq (rules, results and rejects).',
        'Each rule is a SQL predicate stored in a table: adding a check means adding a row, not changing code.',
        'Three severities: reject, flag or report only. Each rule has a threshold and the run fails if it is exceeded.',
        'An exceptions report per run and the history of results in the database.'
      ],
      resultado: 'A clean table, a rejects table and a report that says what was removed and why. The run returns an error if any rule exceeds its threshold, so it can be chained before the reports.',
      hallazgo: 'The biggest problem is exact duplicates: 3.2% of lines, which would have double counted 2.2% of revenue. On top of that, almost one line in four has no customer, so any analysis by customer covers only part of the sales.',
      validacion: 'The run stops if the input arrives empty and checks that clean rows + rejected rows = loaded rows. pytest tests on a separate database.',
      limites: 'I set the thresholds after profiling the data; in a real project they are agreed with the business beforehand. Without a line id, treating an exact duplicate as an error is a decision, not a proof.',
      aprendizaje: 'Clean data is easier to defend if you show what you removed and why.',
      fuente: 'Public data: Online Retail II (UCI Machine Learning Repository, CC BY 4.0).'
    },
    {
      id: 'exito-ofertas',
      titulo: 'Sales quote success model',
      corto: 'Quote success',
      tipo: 'Modeling',
      demo: 'calibracion',
      pregunta: 'Which quotes are most likely to be accepted, and which levers move that: discount, lead time or customer type?',
      resumen: 'A statistical model of quote success, tested on synthetic data where I know the right answer.',
      cifras: [
        ['59% · 15%', 'success of the top and bottom 10% of scored quotes'],
        ['8 of 8', 'true coefficients inside the 95% interval'],
        ['60,000', 'synthetic quotes, generated with a fixed seed']
      ],
      etiquetas: ['Python', 'statsmodels', 'scikit-learn', 'pandas', 'NumPy'],
      enfoque: [
        'Generate a synthetic set of items, customers and quotes with a documented process, so I know what the model has to find.',
        'Validate the table joins: the script stops on duplicate ids, unmatched joins or discounts out of range.',
        'Logistic regression as the interpretable model, compared with gradient boosting.',
        'Train on 2023 and 2024 and evaluate on 2025: quotes the model has not seen and that come later.'
      ],
      resultado: 'Discount is the strongest lever: on a typical quote, 5 more points raise the estimated probability from 31% to 37%. Logistic regression (AUC 0.668) matches gradient boosting (0.663) and is well calibrated.',
      validacion: 'AUC and Brier score on the test year, calibration by decile and a check that the estimated coefficients recover the true ones.',
      limites: 'The data comes from a logistic process, so a logistic model has an advantage. An AUC of 0.67 is modest: it ranks quotes, it does not predict each one. And in real data the discount is not assigned at random: association is not causation.',
      aprendizaje: 'With synthetic data I know the answer, so I can check whether the method finds it.',
      fuente: 'Inspired by the kind of questions in my job, with a different approach and no company data at all.'
    }
  ],

  // Tools I build for myself, outside data analysis.
  apps: [
    { titulo: 'Rally', resumen: 'A tennis and padel training log: a guided form shot by shot instead of free text, and a player card that evolves with every session.', stack: 'React Native · Expo · Supabase' },
    { titulo: 'Athlyst', resumen: 'A gym workout log designed to be used at 6:30 in the morning: every action, a single tap. Installable on your phone.', stack: 'React · Vite · Supabase · PWA' }
  ],

  notas: [
    { id: 'nota-blank', titulo: 'BLANK ≤ TODAY() is true in DAX', etiquetas: ['DAX'], resumen: 'How a "visible months" filter ended up showing extra months.' },
    { id: 'nota-coalesce', titulo: 'COALESCE instead of IF(ISBLANK())', etiquetas: ['DAX'], resumen: 'Same result, half the computation.' },
    { id: 'nota-pbip', titulo: 'Power BI as code (PBIP)', etiquetas: ['Power BI', 'Node.js'], resumen: 'Editing reports with reproducible scripts and validating them against the official schema.' },
    { id: 'nota-tmdl', titulo: 'Order matters in TMDL', etiquetas: ['Power BI'], resumen: 'A file that passes validation but Desktop will not open.' },
    { id: 'nota-dataflows', titulo: 'Refreshing while dataflows are loading', etiquetas: ['Power BI', 'ETL'], resumen: 'A half-loaded table and no error to warn you.' },
    { id: 'nota-ingenua', titulo: 'The naive baseline as the bar', etiquetas: ['Time series', 'Python'], resumen: 'Why every forecasting model has to beat it before it is used.' },
    { id: 'nota-cdr', titulo: 'Logical calls: cleaning a phone system log', etiquetas: ['Python'], resumen: 'Duplicates, callbacks and badly formatted extensions.' },
    { id: 'nota-ia', titulo: 'One model plans, another implements', etiquetas: ['AI'], resumen: 'How I run a project with two AI models and human checkpoints.' },
    { id: 'nota-rdl', titulo: 'Paginated reports: the page break nobody asked for', etiquetas: ['Report Builder'], resumen: 'Why a table jumped to the next page in the PDF.' }
  ]
};
