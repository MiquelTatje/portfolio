# Portfolio · Miquel — Data Analyst

> Borrador de contenido (v2, 16/12/2026). Base para la futura web.
> **Objetivo:** un espacio propio donde ir publicando los trabajos que hago, como casos de uso reales.
> **Regla de oro:** todo anónimo. Ni nombre de empresa, ni personas, ni clientes, ni proveedores, ni cifras de negocio. Se cuenta el **problema, el método y el aprendizaje**; los datos que se enseñen son **sintéticos**.

---

## 1. Concepto

No es un CV estático, es un **cuaderno de casos** que crece:

- Cada trabajo nuevo se convierte en una entrada con fecha y etiquetas.
- Dos formatos:
  - **Caso** (largo): problema → enfoque → resultado → aprendizaje, con un visual recreado.
  - **Nota** (corta): una técnica, un truco o un error que vale la pena contar (p. ej. "por qué BLANK ≤ TODAY() es verdadero en DAX").
- Una página fija "Cómo trabajo" con el método, que todos los casos enlazan.

**Titular propuesto**
> Convierto datos de ERP en decisiones que se pueden defender.

**Subtítulo**
> Data Analyst en el sector industrial. BI, analítica y previsión con un método apoyado en IA que planifica, implementa y valida cada cifra.

**Tres ideas que tiene que transmitir**
1. **Negocio primero.** Cada caso parte de una pregunta de alguien que tiene que decidir.
2. **Cifras que cuadran.** Conciliaciones a cero, backtests contra una referencia ingenua, comprobaciones antes/después.
3. **IA como método.** Un modelo planifica y revisa, otro implementa, y hay puntos de control humanos.

---

## 2. Reglas de anonimización (checklist para cada publicación)

Antes de publicar cualquier entrada, comprobar:

- [ ] **Empresa:** solo "empresa industrial" / "fabricante B2B". Sin sector concreto si, junto con otros datos, permite identificarla.
- [ ] **Sin nombres:** personas, clientes, proveedores, partners, plantas, sociedades, departamentos con nombre propio.
- [ ] **Sin cifras de negocio:** ni importes, ni volúmenes, ni nº de artículos, clientes, llamadas o empleados. Tampoco porcentajes que describan el negocio (márgenes, crecimiento, cuotas).
- [ ] **Cifras permitidas:** solo las que describen **mi trabajo**, no a la empresa: "−40 % de tamaño del modelo", "de 150 a 85 medidas", "10 errores corregidos", "conciliación a 0". En caso de duda, redondear o quitar.
- [ ] **Sin códigos internos:** nombres de tablas propias, campos personalizados, cuentas contables, códigos de artículo, IDs de workspaces.
- [ ] **Sin capturas reales.** Visuales recreados con un **dataset sintético** (empresa ficticia, ver §5).
- [ ] **Código:** solo fragmentos genéricos, con nombres de tablas y columnas neutros.
- [ ] **Herramientas:** se pueden nombrar las de mercado (Power BI, Python, SQL Server…). El ERP concreto y herramientas de terceros muy específicas, mejor genéricas ("ERP", "plataforma de facturación electrónica", "software de RR. HH.") para no facilitar la identificación.
- [ ] **Fechas:** solo mes y año de publicación, no fechas internas de cierres o entregas.

---

## 3. Casos iniciales (ya anonimizados)

Plantilla: **Contexto → Reto → Enfoque → Resultado → Cómo lo validé → Stack → Aprendizaje**.

### 3.1 Previsión de ventas anual por artículo ★
*Etiquetas: analítica predictiva · series temporales · Python*

- **Contexto.** Empresa industrial con miles de referencias y una cola larga enorme: la mayoría se venden poco y de forma irregular. Dirección comercial necesita decidir qué productos empujar, mantener, fabricar bajo pedido o retirar.
- **Reto.** Prever un año entero por artículo y mes, con cifras que se puedan explicar. El precio de la materia prima mueve los importes sin que cambie la demanda.
- **Enfoque.**
  - Prever **unidades físicas, no euros**, para aislar el efecto precio.
  - Serie mensual de 3 años, completada con ceros.
  - **Segmentación ABC-XYZ**: regulares, intermitentes, nuevos, especiales, cola larga.
  - Un método por segmento: suavizado exponencial (ETS), demanda intermitente (TSB), cola agregada (Holt), curva de productos nuevos.
  - Regla: **todo modelo se compara con una referencia ingenua** (repetir los últimos 12 meses). Si no la mejora, no se usa. En la mayor parte del volumen ganó el método sencillo.
- **Resultado.** Excel con una fila por artículo, **nivel de fiabilidad por fila**, reserva explícita para productos que aún no existen y una columna de **ajuste comercial** para lo que la estadística no puede saber.
- **Cómo lo validé.** Backtest con corte temporal estricto, cifras de control en cada paso, cada tarea revisada antes de aprobarse.
- **Stack.** SQL, Python (pandas, statsmodels), Excel.
- **Aprendizaje.** El modelo más sofisticado no siempre gana; demostrarlo con datos da más credibilidad que usarlo.

### 3.2 Consolidado de grupo y puente al resultado contable ★
*Etiquetas: BI financiero · DAX · controlling*

- **Contexto.** Informe de controlling por unidad de negocio (ventas, margen, gastos, resultado). Faltaba el consolidado de un grupo con varias sociedades y fuentes distintas (ERP y hojas de cálculo).
- **Reto.** Consolidar sin dobles conteos, eliminar el intragrupo y explicar por qué el resultado de gestión no coincide con el contable.
- **Enfoque.**
  - Auditoría de medidas: aparecieron errores reales (una cuenta contada dos veces, un filtro `A o B` siempre verdadero que no excluía nada, medidas que sumaban otra sociedad).
  - Consolidado con **eliminación intragrupo visible** y páginas de **conciliación** cuyo control debe dar 0 cada mes.
  - **Puente mes a mes** del resultado de gestión al contable: ajustes de ventas, coste de compras y existencias, ingresos y gastos fuera del perímetro.
  - Limpieza de un tercio de las medidas, que no se usaban.
- **Resultado.** Comprobaciones a 0 y puente que cuadra con el cierre oficial **sin residual**.
- **Cómo lo validé.** Copia antes de cada cambio, scripts con comprobaciones sobre el texto original, valores esperados calculados antes de abrir el informe.
- **Stack.** Power BI (PBIP), DAX.
- **Aprendizaje.** Un informe financiero gana confianza cuando enseña sus propias comprobaciones.

### 3.3 De un Excel manual a un PDF automático para dirección ★
*Etiquetas: reporting paginado · diseño para el lector*

- **Contexto.** Dirección recibía cada mes un Excel preparado a mano, impreso a una escala ilegible. Lectores poco tecnológicos.
- **Enfoque.** Informe paginado conectado al modelo validado. Una sola consulta para todas las entidades. El fichero del informe **lo genera un script** y se valida contra el esquema oficial. Diseño para leer: letra grande, una frase automática que resume cada tabla, ▲▼ con colores con significado.
- **Resultado.** El PDF se genera con un parámetro ("último mes cerrado") y reutiliza las cifras ya validadas.
- **Stack.** Power BI Report Builder, DAX, PowerShell.
- **Aprendizaje.** Diseñar para el lector real cambia decisiones técnicas: menos columnas, más frases.

### 3.4 Auditoría y rediseño de un informe heredado ★
*Etiquetas: BI · refactorización · UX*

- **Contexto.** Informe comercial (ofertas, pedidos, ventas) crecido sin control durante años: decenas de páginas, cientos de visuales.
- **Enfoque.**
  1. **Auditoría en solo lectura** con inventario automático de tablas, columnas, medidas, visuales y marcadores.
  2. **Limpieza y correcciones** con puntos de control: botones que no hacían nada, un ranking que ignoraba un filtro, dos bases distintas para el mismo %, periodo parcial comparado con periodo completo.
  3. **Rediseño** a partir de una demo HTML aprobada antes de tocar el informe.
  4. **Contrato de contenido**: un script compara antes y después para que no se pierda información sin permiso.
- **Resultado.** Modelo **−38 %** de memoria, **−60 % de tablas**, **−80 % de columnas**, **−40 % de medidas**, 10 errores corregidos, páginas en lenguaje llano.
- **Stack.** Power BI (PBIP), DAX, Node.js, visuales propios en TypeScript.
- **Aprendizaje.** Primero entender y limpiar; después cambiar.

### 3.5 Productividad de equipos comerciales ★
*Etiquetas: BI · modelo de datos · visuales a medida*

- **Contexto.** Informe de actividad de equipos que superaba la capacidad de la licencia y **no refrescaba**.
- **Enfoque.**
  - Optimización del modelo (**−44 %** de tamaño): columnas sin uso, fecha automática, consultas huérfanas.
  - Días realmente trabajados (vacaciones, teletrabajo) desde el software de RR. HH., para que las métricas por día sean justas.
  - Datos de la centralita para una página de atención telefónica.
  - Visuales propios: telaraña de objetivos, mapa de calor, ficha por persona, calendario semanal.
- **Resultado.** El informe vuelve a refrescar y cada persona tiene una ficha con contexto.
- **Stack.** Power BI, DAX, Power Query, TypeScript, Node.js, ETL a PostgreSQL.
- **Aprendizaje.** En métricas de personas, el denominador (qué días cuentan) importa tanto como el numerador.

### 3.6 ¿Adelantamos el cierre media hora? ★
*Etiquetas: analítica para una decisión · Python*

- **Contexto.** Un responsable de equipo quería adelantar media hora el cierre del servicio telefónico.
- **Reto.** Registro de centralita con todas las filas duplicadas, rellamadas en segundos y extensiones mal formadas.
- **Enfoque.**
  - Limpieza y **llamadas lógicas** (rellamada del mismo número en ≤ 60 s = una sola llamada).
  - Análisis de la franja: volumen, quién llama, si también llama en horario central, si vuelve a llamar al día siguiente.
  - Escepticismo con el "experimento natural": los días que ya cerraban antes tienen menos llamadas desde mucho antes, así que **no sirven** como prueba.
- **Resultado.** Excel para explorar (no solo para mirar) y resumen ejecutivo de dos páginas: impacto bajo, pero hay que decidir quién atiende esas llamadas, porque casi nadie vuelve a llamar.
- **Stack.** Python (pandas, openpyxl), Excel.
- **Aprendizaje.** Una buena respuesta incluye sus límites.

### 3.7 Radar de oportunidades comerciales
*Etiquetas: BI desde cero · diseño de producto*

- **Contexto.** Había un informe de oportunidades que nadie sabía usar. Primero escribí su **manual funcional**; después la pregunta fue cómo detectar oportunidades si empezáramos de cero.
- **Enfoque.** Producto antes que visuales: palancas comerciales, puente de variación, migración y cohortes de clientes, tabla de acciones. Demo HTML antes de construir.
- **Resultado.** Informe nuevo con una docena de visuales propios y una identidad visual que se convirtió en la **guía de estilo** de los demás informes.
- **Stack.** Power BI, DAX, TypeScript.
- **Aprendizaje.** Un sistema de diseño reutilizable acelera todo lo que viene después.

### 3.8 QA de un desarrollo en el ERP
*Etiquetas: QA · revisión de código · ERP*

- **Contexto.** En los presupuestos de venta el coste salía a 0 en ciertos casos de stock. Un proveedor externo desarrolló la corrección.
- **Enfoque.** Comparar el código de producción con el de preproducción, revisar cada regla acordada (cumple / no cumple / no se puede saber), batería de pruebas mínima (solo pruebas que detectan un riesgo concreto, con resultado esperado calculado), SQL de solo lectura y preguntas abiertas para el proveedor.
- **Resultado.** Dudas resueltas leyendo el código y una contradicción de negocio detectada antes de producción.
- **Aprendizaje.** Pocas pruebas con valor > muchas de relleno.

### 3.9 Documentar un proceso que solo sabía hacer una persona
*Etiquetas: documentación · ETL*

- **Contexto.** Un proceso ETL genera ficheros para la plataforma de facturación electrónica; algunos se corrigen a mano antes de enviarlos.
- **Qué hice.** Analizar el código del job y combinarlo con la grabación paso a paso en un manual técnico.
- **Aprendizaje.** Documentar también es reducir riesgo.

### 3.10 Sistema de margen recomendado para ofertas ★
*Etiquetas: analítica · SQL · Python · estadística · demo: deriva del margen*

- **Contexto.** Cada comercial fijaba el margen de cada oferta a su criterio, con mucha dispersión.
- **Qué hice.** Diseñar la lógica (margen real de 12 meses por familia técnica más ajustes por cliente y operación, coste ajustado, margen mínimo que avisa) y el análisis estadístico que propone los coeficientes.
  Ahora mido su efecto con un modelo de conversión por línea de oferta.
- **No incluir.** Cifras de conversión, margen o ingresos (son del negocio), nombres de tablas o campos del ERP, y que lo programé en el ERP (no lo hice yo).
- **Aprendizaje.** Una recomendación que aprende de sus propios resultados puede ir a la deriva.

### 3.11 Implantar un CRM conectado al ERP ★
*Etiquetas: operaciones · HubSpot · ERP · calidad de datos · demo: ficha que no avanza sin sus datos*

- **Contexto.** Proyecto parado que retomé, con la herramienta ya elegida y la integración mal encaminada.
- **Qué hice.** Rediseño de la integración (un sistema dueño por dato), pipelines y flujos, controles de calidad, carga inicial, coordinación de los dos partners, pruebas y formación semanal.
- **No incluir.** La integración técnica (la construyeron los partners por API), la elección de la herramienta, cifras de adopción o de completitud, y el nombre del ERP.
- **Aprendizaje.** Una integración se diseña decidiendo qué sistema manda en cada dato.

### 3.12 Un sistema de BI desde cero para toda la empresa ★
*Etiquetas: BI · Power BI · DAX · ETL · SQL · demo: seguridad por filas*

- **Contexto.** No había BI corporativo; cada área sacaba sus números del ERP y de hojas de cálculo.
- **Qué hice.** ETL a una base de datos propia, modelos semánticos por área, una quincena de informes de principio a fin, seguridad por filas fija y dinámica, pantalla y tablas propias en el ERP para KPI sin datos, y administración de Power BI.
- **No incluir.** Número de usuarios ni de empleados, nombres de áreas con nombre propio ni de las sociedades del grupo.
- **Aprendizaje.** Un buen modelo por área vale más que muchos informes.

### 3.13 Segmentar clientes y artículos para afinar el pricing ★
*Etiquetas: analítica · Python · SQL · scikit-learn · Power BI · demo: elegir k con la silueta (K-Means en el navegador)*

- **Contexto.** Trabajo de fin de máster (UOC) con datos reales de la empresa, sobre la herramienta de pricing recién implantada.
- **Qué hice.** Descartar el modelo de precio por falta de datos (competencia e histórico de coeficientes), ETL desde SQL Server, análisis exploratorio, comparar cuatro algoritmos de clustering con tres métricas y presentar los grupos en Power BI.
- **No incluir.** Cifras de clientes, artículos, importes o tasas reales, ni capturas de la memoria (son datos de la empresa).
- **Aprendizaje.** Saber cuándo no hacer un modelo también es análisis.

---

## 4. Notas cortas candidatas (sacadas de los proyectos)

Ideas para entradas breves, sin ningún dato de empresa:

1. **BLANK ≤ TODAY() es verdadero en DAX**: cómo un filtro de "meses visibles" mostraba meses de más.
2. **`IF(ISBLANK(X), 0, X)` → `COALESCE(X, 0)`**: mismo resultado, la mitad de cálculo.
3. **Editar Power BI como código (PBIP)**: TMDL y PBIR, scripts reproducibles y validación contra el esquema oficial.
4. **El orden importa en TMDL**: un fichero que valida pero Desktop no abre.
5. **Refrescar mientras se cargan los dataflows** deja una tabla a medias sin dar error.
6. **La referencia ingenua como listón**: por qué todo modelo de previsión debe batirla.
7. **Rellamadas y llamadas lógicas**: limpiar un registro de centralita.
8. **Opus planifica, Sonnet implementa**: cómo organizo un proyecto con dos modelos de IA.
9. **Los informes paginados empujan el hueco**: por qué una tabla saltaba de página en el PDF.

---

## 5. Datos de demostración

Para enseñar visuales sin datos reales: **una empresa ficticia** y un dataset sintético que sirva para todos los casos.

- Empresa inventada (nombre propio de la web, p. ej. "Acme Industrial").
- Tablas: artículos, clientes, ventas mensuales (con estacionalidad, intermitencia y cola larga), ofertas, pedidos, presupuesto, llamadas.
- Generado con un script de Python con semilla fija, publicado en la web para que se pueda reproducir.
- Sirve para recrear: previsión con backtest, puente de resultado, mancuernas real vs año anterior, telaraña, mapa de calor de llamadas.

---

## 6. Cómo trabajo (página fija)

1. **Pregunta de negocio y decisiones por escrito.** Qué se mide, para quién y qué se decide. Las dudas de negocio las resuelve negocio.
2. **Planificador y ejecutor.** Un modelo de IA audita y escribe un plan cerrado con criterios de aceptación; otro lo implementa en una sesión limpia; el primero revisa antes de aprobar.
3. **Puntos de control humanos** en los momentos clave.
4. **Validar siempre.** Conciliaciones a 0, backtests, inventarios antes/después, validadores automáticos.
5. **BI como código**, con copia antes de cada cambio.
6. **Documentar** decisiones y pendientes.

---

## 7. Stack

| Área | Herramientas |
|---|---|
| Datos | SQL Server, PostgreSQL, ETL (Pentaho, Talend), dataflows |
| BI | Power BI (DAX, Power Query, PBIP, Report Builder), visuales custom en TypeScript |
| Analítica | Python (pandas, statsmodels), series temporales, segmentación ABC-XYZ, backtesting |
| Automatización | Node.js, PowerShell |
| IA | Claude Code (planificador/implementador, sesiones en paralelo) |

---

## 8. Estructura de la web

```
Inicio        Titular, 3 ideas, últimas entradas, casos destacados
Casos y notas Listado por fecha, filtrable por etiqueta (BI, Analítica, Finanzas, Operaciones, QA, Documentación, IA)
  /entrada    Plantilla de caso o de nota
Cómo trabajo  Método con diagrama
Sobre mí      Trayectoria breve (sin nombrar la empresa actual si se quiere), contacto
```

Requisito clave por ser un espacio vivo: **publicar una entrada nueva tiene que ser fácil** (escribir un Markdown y subirlo), no editar HTML a mano.

---

## 9. Pendiente de decidir

1. Idioma: español, inglés o ambos.
2. Firma: con tu nombre completo y LinkedIn, o con seudónimo.
3. Peso de la IA: protagonista o herramienta en segundo plano.
4. Si añadimos proyectos de fuera de Claude Code (anteriores, formación).
