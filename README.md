# Portfolio · Miquel — Data Analyst

Web personal con casos de uso de BI, analítica y previsión. **Todo anonimizado**: sin empresa, personas, clientes ni cifras de negocio; los gráficos usan datos ficticios.

## Estructura

```
PORTFOLIO.md     Borrador de contenido, reglas de anonimización (§2) y decisiones pendientes
web/
  index.html     Estructura de la página
  styles.css     Estilo: universo de datos sobre papel (Archivo + Martian Mono)
  data.js        Contenido: casos, proyectos personales, apps y notas. Para publicar algo nuevo, añadir un objeto aquí
  img/           Imágenes de los proyectos personales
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

La web se publica en GitHub Pages con el workflow `.github/workflows/pages.yml`: cada push a `main` sube la carpeta `web/` tal cual.
Dirección: <https://miqueltatje.github.io/portfolio/>.

## Antes de publicar una entrada

Pasar la checklist de anonimización de `PORTFOLIO.md` §2. Ante la duda, quitar la cifra o el nombre.

## Pendiente

- Alojar las fuentes en el propio sitio (RGPD) en lugar de Google Fonts.
