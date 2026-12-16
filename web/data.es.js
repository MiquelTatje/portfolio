// Contenido del portfolio. TODO anónimo: sin empresa, personas, clientes ni cifras de negocio.
// Para publicar un caso o una nota nueva basta con añadir un objeto a estas listas.
window.PORTFOLIO_DATA = window.PORTFOLIO_DATA || {};
window.PORTFOLIO_DATA.es = {
  autor: 'Miquel',
  rol: 'Data Analyst',

  tipos: {
    'Analítica': '#1F3BFF',
    'BI': '#111111',
    'Finanzas': '#FFE24A',
    'Operaciones': '#12A150',
    'ERP · QA': '#D7261E',
    'Documentación': '#B9B6AA'
  },

  casos: [
    {
      id: 'prevision-anual',
      titulo: 'Previsión de ventas anual por artículo',
      corto: 'Previsión anual',
      tipo: 'Analítica',
      destacado: true,
      demo: 'backtest',
      etiquetas: ['Python', 'SQL', 'Series temporales', 'Excel', 'IA'],
      resumen: 'Prever un año entero, artículo a artículo, con cifras que dirección comercial pueda defender.',
      contexto: 'Empresa industrial con miles de referencias y una cola larga enorme: la mayoría se venden poco y de forma irregular. Dirección comercial tiene que decidir qué productos empujar, mantener, fabricar bajo pedido o retirar.',
      reto: 'Prever ventas por artículo y mes de forma explicable. El precio de la materia prima mueve los importes sin que cambie la demanda.',
      enfoque: [
        'Prever unidades físicas, no euros, para aislar el efecto precio.',
        'Serie mensual de 3 años, completada con ceros.',
        'Segmentación ABC-XYZ: regulares, intermitentes, nuevos, especiales y cola larga.',
        'Un método por segmento: ETS, demanda intermitente (TSB), cola agregada (Holt) y curva de productos nuevos.',
        'Todo modelo compite con una referencia ingenua (repetir los últimos 12 meses). Si no la bate, no se usa.'
      ],
      resultado: 'Excel con una fila por artículo, nivel de fiabilidad por fila, reserva para productos que aún no existen y una columna de ajuste comercial para lo que la estadística no puede saber.',
      validacion: 'Backtest con corte temporal estricto, cifras de control en cada paso y cada tarea revisada antes de aprobarse.',
      aprendizaje: 'El modelo más sofisticado no siempre gana. Demostrarlo con datos da más credibilidad que usarlo.'
    },
    {
      id: 'margen-recomendado',
      titulo: 'Sistema de margen recomendado para ofertas',
      corto: 'Pricing',
      tipo: 'Analítica',
      destacado: true,
      demo: 'pricing',
      etiquetas: ['SQL', 'Python', 'Estadística'],
      resumen: 'Un margen de referencia para cada línea de oferta, calculado con datos, y la medida honesta de lo que consigue.',
      contexto: 'Una empresa industrial con miles de artículos. Cada comercial fijaba el margen de cada oferta a su criterio, con mucha dispersión entre ofertas parecidas.',
      reto: 'Dar al comercial, en el momento de ofertar, un margen de referencia que ayude a cerrar más ofertas sin regalar margen, y que se pueda explicar.',
      enfoque: [
        'Margen de partida: el margen real de las entregas de los últimos 12 meses por familia técnica de producto, recalculado cada noche.',
        'Ajustes en puntos de margen según el cliente y la operación: zona, canal, país, rotación del artículo y tramo de cantidad.',
        'Coste ajustado por clase ABC-XYZ y características técnicas, para compensar la tendencia a bajar demasiado el precio.',
        'Análisis estadístico del catálogo y del historial de ofertas para proponer los coeficientes. La dirección comercial los valida.',
        'Un margen mínimo por familia que avisa, pero no bloquea: el comercial siempre decide.'
      ],
      resultado: 'El comercial ve el margen recomendado y un semáforo mientras prepara la oferta. Desde que se usa, la conversión de ofertas y el margen obtenido han mejorado, según la propia empresa.',
      validacion: 'Ahora mido su efecto con un modelo de conversión por línea de oferta. Comparar antes y después no basta: el mercado y la configuración cambian a la vez, así que esa comparación no demuestra la causa.',
      aprendizaje: 'Una recomendación que aprende de sus propios resultados puede ir a la deriva: si se oferta por debajo, la referencia baja con ella. El descuento hay que medirlo, no absorberlo.'
    },
    {
      id: 'implantacion-crm',
      titulo: 'Implantar un CRM conectado al ERP',
      corto: 'CRM + ERP',
      tipo: 'Operaciones',
      destacado: true,
      demo: 'crm',
      etiquetas: ['HubSpot', 'ERP', 'Calidad de datos'],
      resumen: 'Un proyecto parado que retomé: rediseñar la integración, decidir qué sistema manda en cada dato y conseguir que el equipo comercial lo use.',
      contexto: 'El CRM llevaba tiempo parado tras varias salidas de personal. La herramienta ya estaba elegida y la integración con el ERP, a medio definir y sin encajar con cómo trabaja la empresa. Lo retomé a principios de año.',
      reto: 'Conectar CRM y ERP sin duplicar datos ni crear conflictos, y que los comerciales lo adopten en su día a día.',
      enfoque: [
        'Descubrimiento con ventas, marketing y los dos partners, el del CRM y el del ERP, para entender capacidades y necesidades.',
        'Rediseño de la integración con un dueño por dato: los clientes nacen en el ERP y bajan al CRM, los prospectos nacen solo en el CRM y las ofertas se hacen en el ERP y suben al CRM.',
        'Pipelines y flujos de trabajo adaptados a cómo trabaja el equipo. La etapa de oportunidad es la que envía los datos al ERP.',
        'Calidad desde la entrada: campos obligatorios, desplegables y registros que no avanzan de etapa sin los datos completos. Propuse crear los datos maestros en el propio CRM y dirección lo validó.',
        'Carga inicial de datos y coordinación de los dos partners, que no conocían los campos propios de la empresa.',
        'Formación semanal que diseño a partir de lo que pide el equipo en cada sesión, con manuales de usuario.'
      ],
      resultado: 'El CRM está en producción e integrado con el ERP, con fichas de cliente más completas. Mido la adopción con las actividades que registran los comerciales: el objetivo es que registren sus visitas.',
      validacion: 'Una semana de pruebas de datos en los dos sentidos con los dos partners y, después, pruebas con cinco usuarios clave antes de formar al resto.',
      aprendizaje: 'Una integración se diseña decidiendo qué sistema manda en cada dato. La adopción, adaptando la herramienta a cómo trabaja la gente.'
    },
    {
      id: 'sistema-bi',
      titulo: 'Un sistema de BI desde cero para toda la empresa',
      corto: 'BI desde cero',
      tipo: 'BI',
      destacado: true,
      demo: 'rls',
      etiquetas: ['Power BI', 'DAX', 'ETL', 'SQL'],
      resumen: 'De cifras sueltas en hojas de cálculo a un sistema de BI que usan todas las áreas, con su ETL, sus modelos, su seguridad y su documentación.',
      contexto: 'Cuando empecé como analista no había BI corporativo. Cada área sacaba sus números del ERP y de hojas de cálculo, y otras sociedades del grupo trabajaban con ERPs distintos.',
      reto: 'Dar a cada área sus cifras sin rehacer el trabajo en cada informe, que el sistema se actualice solo y que cada persona vea solo lo que le corresponde.',
      enfoque: [
        'ETL desde el ERP y desde los Excel mensuales de las otras sociedades hasta una base de datos propia.',
        'Modelos semánticos por área que alimentan varios informes y permiten el autoservicio.',
        'Una quincena de informes hechos de principio a fin: modelo de datos, DAX y rendimiento.',
        'Seguridad por filas: roles fijos por grupo y, donde hace falta, dinámica según el usuario que inicia sesión.',
        'Si un KPI necesitaba datos que no existían, una pantalla en el ERP para que el usuario clave los introdujera y tablas propias para guardarlos.',
        'Administración de Power BI de toda la organización: flujos de datos, capacidad y actualizaciones.'
      ],
      resultado: 'Un sistema que usan todas las áreas, de dirección a compras, con un único origen para cada cifra. El informe de seguimiento del comité de dirección, que antes se preparaba a mano, ahora sale del mismo sistema.',
      validacion: 'Cada informe se contrasta con el ERP antes de publicarlo y cada modelo tiene su documentación.',
      aprendizaje: 'Un buen modelo por área vale más que muchos informes: cada informe nuevo parte de algo que ya está validado.'
    },
    {
      id: 'segmentacion-pricing',
      titulo: 'Segmentar clientes y artículos para afinar el pricing',
      corto: 'Segmentación',
      tipo: 'Analítica',
      destacado: true,
      demo: 'clusters',
      etiquetas: ['Python', 'SQL', 'scikit-learn', 'Power BI'],
      resumen: 'Mi trabajo de fin de máster: quería un modelo que recomendara el precio, vi que no había datos para hacerlo bien y lo convertí en una segmentación útil.',
      contexto: 'La empresa estrenaba una herramienta de pricing con coeficientes que la dirección comercial definía a partir de su conocimiento del mercado. Ajustarlos llevaba mucho tiempo.',
      reto: 'El objetivo inicial era un modelo de machine learning que recomendara el precio de cada oferta para ganar conversión y margen.',
      enfoque: [
        'Estudio previo: para recomendar precios hacían falta precios de la competencia y un histórico de los coeficientes. No había ninguno de los dos, porque la herramienta tenía pocos meses. Descarté el modelo.',
        'Nuevo objetivo: segmentar clientes y artículos para ver dónde la herramienta recomendaba bien y dónde sus coeficientes estaban desajustados.',
        'ETL desde SQL Server para limpiar y preparar los datos, y análisis exploratorio para elegir las variables: importe ofertado y entregado, tasa de éxito, margen y variedad de artículos.',
        'Cuatro algoritmos comparados (K-Means, K-Medians, K-Medoids y Fuzzy C-Means) con tres métricas: silueta, Davies-Bouldin y Calinski-Harabasz, como media de 500 ejecuciones.',
        'Resultados en Power BI para el equipo comercial.'
      ],
      resultado: 'Cuatro grupos de clientes bien separados, entre ellos los más valiosos (variedad, volumen, rentabilidad y éxito) y su contrario. Los artículos se agruparon peor, y la segmentación por provincias se descartó porque no separaba nada.',
      validacion: 'K-Means ganó en las tres métricas, tanto en clientes como en artículos. Cada grupo se interpretó variable a variable antes de darlo por bueno.',
      aprendizaje: 'Saber cuándo no hacer un modelo también es análisis. Sin los datos adecuados, un paso intermedio que se puede defender vale más que un modelo que no.'
    },
    {
      id: 'consolidado-grupo',
      titulo: 'Consolidado de grupo y puente al resultado contable',
      corto: 'Puente a contabilidad',
      tipo: 'Finanzas',
      destacado: true,
      demo: 'puente',
      etiquetas: ['Power BI', 'DAX', 'IA'],
      resumen: 'Por qué el resultado del BI no coincide con el de contabilidad, explicado línea a línea y sin residual.',
      contexto: 'Informe de controlling por unidad de negocio. Faltaba el consolidado de un grupo con varias sociedades y fuentes distintas (ERP y hojas de cálculo).',
      reto: 'Consolidar sin dobles conteos, eliminar el intragrupo y explicar la diferencia entre el resultado de gestión y el contable.',
      enfoque: [
        'Auditoría de medidas: una cuenta contada dos veces, un filtro «A o B» siempre verdadero, medidas que sumaban otra sociedad.',
        'Eliminación intragrupo visible y páginas de conciliación cuyo control debe dar 0 cada mes.',
        'Puente mes a mes: ajustes de ventas, coste de compras y existencias, ingresos y gastos fuera del perímetro.',
        'Limpieza de un tercio de las medidas, que no se usaban.'
      ],
      resultado: 'Comprobaciones a 0 y un puente que cuadra con el cierre oficial sin residual.',
      validacion: 'Copia antes de cada cambio, scripts con comprobaciones sobre el texto original y valores esperados calculados antes de abrir el informe.',
      aprendizaje: 'Un informe financiero gana confianza cuando enseña sus propias comprobaciones.'
    },
    {
      id: 'pdf-direccion',
      titulo: 'De un Excel manual a un PDF automático para dirección',
      corto: 'PDF para dirección',
      tipo: 'Finanzas',
      destacado: false,
      etiquetas: ['Report Builder', 'DAX', 'PowerShell'],
      resumen: 'Un informe mensual legible para lectores poco tecnológicos, generado con un parámetro.',
      contexto: 'Dirección recibía cada mes un Excel preparado a mano e impreso a una escala ilegible.',
      reto: 'Un PDF legible, automático y con las cifras ya validadas del modelo.',
      enfoque: [
        'Informe paginado conectado al modelo semántico. Una sola consulta para todas las entidades.',
        'El fichero del informe lo genera un script y se valida contra el esquema oficial.',
        'Diseño para leer: letra grande, una frase automática por tabla, ▲▼ con colores con significado.'
      ],
      resultado: 'El PDF se genera eligiendo el último mes cerrado y reutiliza las cifras validadas.',
      validacion: 'Cifras comparadas mes a mes con la consulta validada.',
      aprendizaje: 'Diseñar para el lector real cambia decisiones técnicas: menos columnas, más frases.'
    },
    {
      id: 'rediseno-informe',
      titulo: 'Auditoría y rediseño de un informe heredado',
      corto: 'Rediseño de informe',
      tipo: 'BI',
      destacado: true,
      demo: 'rediseno',
      etiquetas: ['Power BI', 'DAX', 'Node.js', 'TypeScript', 'IA'],
      resumen: 'Limpiar, corregir y rediseñar un informe crecido sin control sin perder nada por el camino.',
      contexto: 'Informe comercial de ofertas, pedidos y ventas, crecido durante años: decenas de páginas y cientos de visuales.',
      reto: 'Limpiarlo y corregirlo sin romper lo que la gente usa, y hacerlo comprensible para usuarios no expertos.',
      enfoque: [
        'Auditoría en solo lectura con inventario automático de tablas, columnas, medidas, visuales y marcadores.',
        'Limpieza con puntos de control: botones que no hacían nada, un ranking que ignoraba un filtro, dos bases para el mismo %.',
        'Rediseño a partir de una demo HTML aprobada antes de tocar el informe.',
        'Contrato de contenido: un script compara antes y después para no perder información sin permiso.'
      ],
      resultado: '10 errores corregidos, un modelo mucho más ligero y páginas en lenguaje llano.',
      validacion: 'Validadores automáticos contra el esquema oficial y consultas de control antes y después.',
      aprendizaje: 'Primero entender y limpiar; después cambiar.'
    },
    {
      id: 'productividad-equipos',
      titulo: 'Productividad de equipos comerciales',
      corto: 'Productividad',
      tipo: 'BI',
      destacado: true,
      demo: 'telarana',
      etiquetas: ['Power BI', 'DAX', 'TypeScript', 'ETL'],
      resumen: 'Un informe que no refrescaba, convertido en una ficha justa por persona.',
      contexto: 'Informe de actividad de equipos que superaba la capacidad de la licencia y no refrescaba.',
      reto: 'Que vuelva a funcionar y que mida con justicia: no es lo mismo un día de vacaciones que un día sin actividad.',
      enfoque: [
        'Optimización del modelo: columnas sin uso, fecha automática y consultas huérfanas fuera.',
        'Días realmente trabajados (vacaciones, teletrabajo) desde el software de RR. HH.',
        'Datos de la centralita para una página de atención telefónica.',
        'Visuales propios: telaraña de objetivos, mapa de calor, ficha por persona y calendario semanal.'
      ],
      resultado: 'El informe vuelve a refrescar y cada persona tiene una ficha con contexto.',
      validacion: 'Puntos de control en Power BI Desktop tras cada fase.',
      aprendizaje: 'En métricas de personas, el denominador importa tanto como el numerador.'
    },
    {
      id: 'cierre-media-hora',
      titulo: '¿Adelantamos el cierre media hora?',
      corto: '¿Cerrar antes?',
      tipo: 'Operaciones',
      destacado: true,
      demo: 'heatmap',
      etiquetas: ['Python', 'Excel'],
      resumen: 'Una decisión de horario respondida con el registro de la centralita, y con sus límites.',
      contexto: 'Un responsable de equipo quería adelantar media hora el cierre del servicio telefónico.',
      reto: 'Un registro de centralita con todas las filas duplicadas, rellamadas en segundos y extensiones mal formadas.',
      enfoque: [
        'Limpieza y llamadas lógicas: si el mismo número rellama en ≤ 60 s, es la misma llamada.',
        'Análisis de la franja: volumen, quién llama, si también llama en horario central, si vuelve a llamar.',
        'Escepticismo con el «experimento natural»: los días que ya cerraban antes tienen menos llamadas desde mucho antes.'
      ],
      resultado: 'Un Excel para explorar y un resumen ejecutivo de dos páginas: impacto bajo, pero hay que decidir quién atiende esas llamadas.',
      validacion: 'Cifras de control del fichero (duplicados, totales) comprobadas antes de cualquier análisis.',
      aprendizaje: 'Una buena respuesta incluye sus límites.'
    },
    {
      id: 'radar-oportunidades',
      titulo: 'Radar de oportunidades comerciales',
      corto: 'Radar de oportunidades',
      tipo: 'BI',
      destacado: false,
      etiquetas: ['Power BI', 'DAX', 'TypeScript'],
      resumen: 'Si empezáramos de cero, ¿cómo detectaríamos oportunidades con los datos que ya hay?',
      contexto: 'Había un informe de oportunidades que nadie sabía usar. Primero escribí su manual funcional.',
      reto: 'Diseñar desde cero un informe que lleve a acciones concretas.',
      enfoque: [
        'Producto antes que visuales: palancas comerciales, puente de variación, migración y cohortes de clientes.',
        'Tabla de acciones priorizada.',
        'Demo HTML antes de construir.'
      ],
      resultado: 'Informe nuevo con una docena de visuales propios y una identidad que se convirtió en la guía de estilo de los demás.',
      validacion: 'Revisión página a página con el usuario.',
      aprendizaje: 'Un sistema de diseño reutilizable acelera todo lo que viene después.'
    },
    {
      id: 'qa-erp',
      titulo: 'QA de un desarrollo en el ERP',
      corto: 'QA en el ERP',
      tipo: 'ERP · QA',
      destacado: false,
      etiquetas: ['SQL', 'QA'],
      resumen: 'Validar el código de un proveedor antes de producción, sin ejecutar nada contra el ERP.',
      contexto: 'En los presupuestos de venta el coste salía a 0 en ciertos casos de stock. Un proveedor externo desarrolló la corrección.',
      reto: 'Saber si el desarrollo cumple lo acordado antes de pasarlo a producción.',
      enfoque: [
        'Comparar el código de producción con el de preproducción.',
        'Revisar cada regla acordada: cumple, no cumple o no se puede saber.',
        'Batería mínima: solo pruebas que detectan un riesgo concreto, con resultado esperado calculado.',
        'SQL de solo lectura y preguntas abiertas para el proveedor.'
      ],
      resultado: 'Dudas resueltas leyendo el código y una contradicción de negocio detectada antes de producción.',
      validacion: 'Cada afirmación citada con su línea de código.',
      aprendizaje: 'Pocas pruebas con valor valen más que muchas de relleno.'
    },
    {
      id: 'manual-facturacion',
      titulo: 'Documentar un proceso que solo sabía hacer una persona',
      corto: 'Manual técnico',
      tipo: 'Documentación',
      destacado: false,
      etiquetas: ['ETL', 'SQL'],
      resumen: 'Un proceso de facturación electrónica crítico, convertido en un manual que cualquiera puede seguir.',
      contexto: 'Un proceso ETL genera ficheros para la plataforma de facturación electrónica; algunos se corrigen a mano antes de enviarlos.',
      reto: 'Explicar cómo funciona por dentro y cómo se opera, para no depender de una sola persona.',
      enfoque: [
        'Análisis del código del job.',
        'Grabación paso a paso del proceso, enriquecida con explicaciones técnicas.'
      ],
      resultado: 'Manual técnico de usuario listo para traspasar el proceso.',
      validacion: 'Revisión con quien ejecuta el proceso.',
      aprendizaje: 'Documentar también es reducir riesgo.'
    }
  ],

  // Proyectos personales: código propio, datos públicos o sintéticos. Las cifras son de mi trabajo, no de ninguna empresa.
  proyectos: [
    {
      id: 'tenis-vision',
      titulo: 'Análisis de la técnica de tenis con visión por computador',
      corto: 'Tenis · visión por computador',
      tipo: 'Visión por computador',
      pregunta: '¿Qué corrijo primero en mi derecha y mi revés, y cómo sé si he mejorado?',
      resumen: 'Un pipeline que convierte los vídeos del móvil en datos de cada golpe: esqueleto, golpes detectados, fases y medidas biomecánicas.',
      portada: 'img/tennis-impacto.jpg',
      imagen: { src: 'img/tennis-fases.jpg', alt: 'Tres fotogramas de una derecha con el esqueleto dibujado encima: fin del backswing, impacto y fin de la terminación.', pie: 'Una de mis derechas, separada en fases por el sistema: fin del backswing, impacto y terminación.' },
      cifras: [
        ['67 / 68', 'golpes detectados en desarrollo, con 1 falso positivo'],
        ['0,91 · 0,95', 'precisión y recall en vídeos nuevos, sin tocar el detector'],
        ['17', 'experimentos registrados, cada uno con su conclusión']
      ],
      etiquetas: ['Python', 'RTMPose', 'ONNX Runtime', 'Streamlit', 'pandas', 'pytest'],
      enfoque: [
        'Elegir el modelo de pose con un benchmark sobre mis propios vídeos: MediaPipe, RTMPose, ViTPose y YOLO. Ganó RTMPose, sin un solo cambio izquierda-derecha.',
        'Detectar golpes combinando pose y audio: el pico de la muñeca dice que hay un golpe; el sonido, cuándo se golpeó la bola.',
        'Distinguir derecha y revés con una regla física: la distancia entre muñecas justo antes del impacto.',
        'Separar cada golpe en fases y calcular 25 medidas, cada una solo desde las vistas de cámara donde se puede medir.',
        'Usar la checklist de la ITF como referencia: una persona valora y el sistema aporta la evidencia.',
        'App en Streamlit para revisar golpe a golpe y ver la evolución por sesión.'
      ],
      resultado: 'El pipeline funciona de principio a fin, del vídeo al informe: cada golpe con su imagen en cada fase y sus medidas frente a mis otros golpes.',
      hallazgo: 'Las medidas coinciden poco con las valoraciones humanas. Solo una separa los golpes buenos de forma consistente: la altura de las manos en el impacto. Por eso el sistema no dice «este golpe está mal por X», sino cuánto se aleja de mis golpes buenos, con la imagen del momento.',
      validacion: 'Anotaciones manuales hechas antes de mirar lo que detecta el sistema. Validación en sesiones nuevas sin retocar el detector. 63 tests automáticos.',
      limites: 'Una sola cámara, así que la pose es 2D. A 60 fps no se resuelven diferencias de menos de 33 ms. Desde atrás, el brazo tapado por el tronco no es fiable con ningún modelo.',
      aprendizaje: 'Una medida solo se queda si ayuda a decidir qué corregir. El esqueleto es evidencia, no un resultado.'
    },
    {
      id: 'etl-calidad',
      titulo: 'ETL con controles de calidad de datos automáticos',
      corto: 'ETL y calidad de datos',
      tipo: 'Ingeniería de datos',
      demo: 'reglas',
      pregunta: '¿Me puedo fiar de estos datos para hacer informes, y qué he tenido que quitar o marcar para llegar ahí?',
      resumen: 'Un pipeline que carga un millón de líneas de factura, aplica 12 reglas de calidad y separa lo limpio de lo rechazado, con su motivo.',
      cifras: [
        ['1,07 M', 'líneas de factura cargadas'],
        ['12', 'reglas de calidad escritas en SQL'],
        ['3,8 %', 'de líneas rechazadas, cada una con su regla']
      ],
      etiquetas: ['PostgreSQL', 'SQL', 'Python', 'Docker', 'pandas', 'pytest'],
      enfoque: [
        'Capas separadas: raw (tal como llega), staging (tipado), core (limpio y marcado) y dq (reglas, resultados y rechazos).',
        'Cada regla es un predicado SQL guardado en una tabla: añadir un control es añadir una fila, no cambiar código.',
        'Tres severidades: rechazar, marcar o solo informar. Cada regla tiene un umbral y la ejecución falla si lo supera.',
        'Un informe de excepciones por ejecución y el histórico de resultados en la base de datos.'
      ],
      resultado: 'Una tabla limpia, una de rechazos y un informe que dice qué se quitó y por qué. La ejecución devuelve error si alguna regla pasa de su umbral, así que se puede encadenar antes de los informes.',
      hallazgo: 'El mayor problema son los duplicados exactos: un 3,2 % de las líneas, que habrían contado dos veces un 2,2 % de la facturación. Además, casi una de cada cuatro líneas no tiene cliente, así que cualquier análisis por cliente cubre solo una parte de las ventas.',
      validacion: 'La ejecución se para si la entrada llega vacía y comprueba que filas limpias + rechazadas = filas cargadas. Tests con pytest sobre una base de datos aparte.',
      limites: 'Fijé los umbrales después de perfilar los datos; en un proyecto real se acuerdan antes con negocio. Sin un id de línea, tratar un duplicado exacto como error es una decisión, no una prueba.',
      aprendizaje: 'Un dato limpio se defiende mejor si enseñas lo que quitaste y por qué.',
      fuente: 'Datos públicos: Online Retail II (UCI Machine Learning Repository, CC BY 4.0).'
    },
    {
      id: 'exito-ofertas',
      titulo: 'Modelo de éxito de ofertas comerciales',
      corto: 'Éxito de ofertas',
      tipo: 'Modelización',
      demo: 'calibracion',
      pregunta: '¿Qué ofertas tienen más probabilidad de aceptarse y qué palancas la mueven: descuento, plazo o tipo de cliente?',
      resumen: 'Un modelo estadístico de éxito de ofertas, probado sobre datos sintéticos en los que conozco la respuesta correcta.',
      cifras: [
        ['59 % · 15 %', 'éxito del 10 % de ofertas mejor y peor puntuadas'],
        ['8 de 8', 'coeficientes reales dentro del intervalo del 95 %'],
        ['60.000', 'ofertas sintéticas, generadas con semilla fija']
      ],
      etiquetas: ['Python', 'statsmodels', 'scikit-learn', 'pandas', 'NumPy'],
      enfoque: [
        'Generar un conjunto sintético de artículos, clientes y ofertas con un proceso documentado, para saber qué tiene que encontrar el modelo.',
        'Validar las uniones de tablas: el script se para si hay ids duplicados, cruces sin pareja o descuentos fuera de rango.',
        'Regresión logística como modelo interpretable, comparada con un gradient boosting.',
        'Entrenar con 2023 y 2024 y evaluar con 2025: ofertas que el modelo no ha visto y que llegan después.'
      ],
      resultado: 'El descuento es la palanca más fuerte: en una oferta típica, 5 puntos más suben la probabilidad estimada del 31 % al 37 %. La regresión logística (AUC 0,668) iguala al gradient boosting (0,663) y está bien calibrada.',
      validacion: 'AUC y Brier en el año de test, calibración por decil y comprobación de que los coeficientes estimados recuperan los reales.',
      limites: 'Los datos salen de un proceso logístico, así que un modelo logístico juega con ventaja. Un AUC de 0,67 es modesto: ordena ofertas, no predice cada una. Y en datos reales el descuento no se asigna al azar: asociación no es causalidad.',
      aprendizaje: 'Con datos sintéticos conozco la respuesta, así que puedo comprobar si el método la encuentra.',
      fuente: 'Inspirado en el tipo de preguntas de mi trabajo, con otro enfoque y sin ningún dato de empresa.'
    }
  ],

  // Herramientas que construyo para mí, fuera del análisis de datos.
  apps: [
    { titulo: 'Rally', resumen: 'Diario de entrenamiento de tenis y pádel: un formulario guiado golpe a golpe en lugar de texto libre, y una carta de jugador que evoluciona con cada sesión.', stack: 'React Native · Expo · Supabase' },
    { titulo: 'Athlyst', resumen: 'Registro de entrenos de gimnasio pensado para usarse a las 6:30 de la mañana: cada acción, un solo toque. Instalable en el móvil.', stack: 'React · Vite · Supabase · PWA' }
  ],

  notas: [
    { id: 'nota-blank', titulo: 'BLANK ≤ TODAY() es verdadero en DAX', etiquetas: ['DAX'], resumen: 'Cómo un filtro de «meses visibles» acababa mostrando meses de más.' },
    { id: 'nota-coalesce', titulo: 'COALESCE en lugar de IF(ISBLANK())', etiquetas: ['DAX'], resumen: 'Mismo resultado, la mitad de cálculo.' },
    { id: 'nota-pbip', titulo: 'Power BI como código (PBIP)', etiquetas: ['Power BI', 'Node.js'], resumen: 'Editar informes con scripts reproducibles y validarlos contra el esquema oficial.' },
    { id: 'nota-tmdl', titulo: 'El orden importa en TMDL', etiquetas: ['Power BI'], resumen: 'Un fichero que pasa la validación pero Desktop no abre.' },
    { id: 'nota-dataflows', titulo: 'Refrescar mientras cargan los dataflows', etiquetas: ['Power BI', 'ETL'], resumen: 'Una tabla a medias y ningún error que lo avise.' },
    { id: 'nota-ingenua', titulo: 'La referencia ingenua como listón', etiquetas: ['Series temporales', 'Python'], resumen: 'Por qué todo modelo de previsión debe batirla antes de usarse.' },
    { id: 'nota-cdr', titulo: 'Llamadas lógicas: limpiar un registro de centralita', etiquetas: ['Python'], resumen: 'Duplicados, rellamadas y extensiones mal formadas.' },
    { id: 'nota-ia', titulo: 'Un modelo planifica, otro implementa', etiquetas: ['IA'], resumen: 'Cómo organizo un proyecto con dos modelos de IA y puntos de control humanos.' },
    { id: 'nota-rdl', titulo: 'Informes paginados que empujan el hueco', etiquetas: ['Report Builder'], resumen: 'Por qué una tabla saltaba de página en el PDF.' }
  ]
};
