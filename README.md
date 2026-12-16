# Portfolio · Miquel — Data Analyst

Web personal con casos de uso de BI, analítica y previsión. **Todo anonimizado**: sin empresa, personas, clientes ni cifras de negocio; los gráficos usan datos ficticios.

## Estructura

```
PORTFOLIO.md     Borrador de contenido, reglas de anonimización (§2) y decisiones pendientes
web/
  index.html     Estructura de la página
  styles.css     Estilo: universo de datos sobre papel (Archivo + Martian Mono)
  i18n.js        Idioma (es / en), textos de la interfaz y de las demos, y textos fijos del HTML en inglés
  data.es.js     Contenido en español: casos, proyectos personales, apps y notas
  data.en.js     El mismo contenido en inglés, con los mismos ids y en el mismo orden
  img/           Avatar, imagen para compartir (og.png) e imágenes de los proyectos personales (*.en.jpg: versión con textos en inglés)
  fonts/         Archivo y Martian Mono alojadas aquí (sin Google Fonts), con su licencia OFL
  demos.js       Mini demos interactivas de los casos y proyectos (SVG)
  app.js         Animaciones: cielo, portada, mapa de casos, ficha lateral
```

Sin dependencias ni compilación: HTML, CSS y JavaScript puros.

## Verla en local

Desde la carpeta del repositorio, con cualquier Python 3:

```powershell
python -m http.server 8765 --directory web
```

Y abrir <http://localhost:8765>. (Abrir `index.html` con doble clic también funciona, pero las fuentes y algunas animaciones van mejor con servidor.)

## Publicación

La web se publica en GitHub Pages con el workflow `.github/workflows/pages.yml`: cada push a `main` sube la carpeta `web/`.
Antes, el workflow cambia `?v=dev` por el commit en los CSS y JS de `index.html`, para que los navegadores no mezclen archivos viejos y nuevos.
Un CSS o JS nuevo en `index.html` debe llevar `?v=dev` y el recuento esperado del workflow se actualiza.
Dirección: <https://miqueltatje.github.io/portfolio/>.

## Idiomas

La web está en español y en inglés, con un selector ES / EN en la barra superior.
El idioma sale de `?lang=es|en` en la dirección, después de la última elección guardada y, si no hay, del idioma del navegador (español o catalán → español; el resto → inglés).
El HTML está escrito en español; cada texto fijo lleva `data-i18n` y su versión inglesa está en `i18n.js`.
Si falta una clave, la consola lo avisa con `[i18n] falta la clave`.

## Antes de publicar una entrada

Pasar la checklist de anonimización de `PORTFOLIO.md` §2. Ante la duda, quitar la cifra o el nombre.
Añadir la entrada en `data.es.js` y en `data.en.js`, con el mismo id.

## Pendiente

- Enlazar los repositorios de los proyectos personales cuando sean públicos.
