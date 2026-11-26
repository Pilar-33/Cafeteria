# Tierra & Tueste - Cafetería

## Propósito del sitio
Este sitio web fue creado para la cafetería **Tierra & Tueste**. Su objetivo es mostrar
nuestros productos artesanales, permitir que los clientes conozcan nuestra ubicación,
puedan contactarnos fácilmente y leer las reseñas de otras personas que ya nos visitaron.

## Páginas del sitio
- **Inicio**: Presentación de la cafetería con un video y botón para ir a productos.
- **Productos**: Catálogo de cafés generado dinámicamente desde `data/productos.json`.
- **Reseñas**: Opiniones de clientes (se encuentra dentro de la página de productos).
- **Contacto**: Formulario para enviar mensajes y mapa con la ubicación.
- **Carrito**: Productos elegidos, subtotales, total y opción de vaciar.

## Estructura del proyecto
```
cafeteria/
├── index.html
├── pages/
│   ├── productos.html
│   ├── carrito.html
│   ├── contacto.html
│   └── gracias.html
├── css/styles.css
├── data/productos.json
├── js/
│   ├── script.js              # entry point único: elige el módulo según la página
│   ├── config.js              # rutas, clave de localStorage y formato de precio
│   ├── servicioProductos.js   # Fetch API + response.json()
│   ├── carrito.js             # agregar, eliminar, vaciar, totales y localStorage
│   ├── modal.js               # confirmación modal y avisos sutiles (toast)
│   ├── contador.js            # actualización del contador en todas las páginas
│   ├── tarjetas.js            # render dinámico con createElement/appendChild
│   ├── paginaProductos.js     # entrada de la página de productos
│   ├── paginaCarrito.js       # entrada de la página del carrito
│   ├── paginaComun.js         # entrada de las páginas que solo usan el contador
│   ├── formulario.js          # validación del formulario de contacto
│   └── gracias.js             # mensaje de agradecimiento según el origen
├── img/
└── videos/
```

## Funcionalidades
- Los productos se obtienen con `fetch()` desde una **API REST simulada**: `data/productos.json`
  se sirve por HTTP desde el mismo servidor y se convierte con `response.json()`. No se usó una
  API pública externa para conservar el catálogo de cafés de la cafetería.
- Las tarjetas se crean con DOM (`createElement` / `appendChild`); agregar un producto al JSON
  lo hace aparecer automáticamente, sin tocar el HTML.
- Carrito con cantidades editables (+/−), subtotales, total general, eliminación individual con tachito y vaciado con confirmación modal.
- Avisos sutiles (toast) para producto agregado, eliminado y carrito vaciado; sin `alert()` ni `confirm()` nativos.
- Persistencia en `localStorage` y contador sincronizado en Inicio, Productos, Carrito, Contacto y Gracias.
- Estados de carga y error, diseño responsive y rutas relativas compatibles con GitHub Pages y Netlify.
- Metaetiquetas de SEO (description, keywords, author, Open Graph y Twitter Card) en todas las páginas.
- Formulario de contacto enviado con Formspree y validado por JavaScript (campos requeridos y formato de email).
- Compra simulada: "Finalizar compra" confirma con modal, vacía el carrito y redirige a `gracias.html?compra=1`.

## Ejecutar el proyecto localmente
Los módulos ES y `fetch()` necesitan un servidor HTTP (abrir el HTML con doble clic no funciona):

```bash
python3 -m http.server 50874
```

Luego visitar `http://localhost:50874/`.

## Publicar el proyecto
- **GitHub Pages**: subir el repositorio, ir a *Settings → Pages → Deploy from a branch*, elegir
  `main` / `root` y guardar. La URL será `https://<usuario>.github.io/<nombre-del-repo>/`.
- **Netlify**: *New site from Git*, sin comando de build y con directorio de publicación igual a la
  raíz del proyecto.

No hace falta cambiar rutas: los recursos se resuelven desde la ubicación de los módulos
(`import.meta.url`) y los enlaces HTML son relativos.

## Tecnologías utilizadas
HTML5, CSS3 (Flexbox, Grid y Media Queries), JavaScript ES6+ con módulos, Fetch API, JSON,
DOM, localStorage y Google Fonts (Playfair Display y Plus Jakarta Sans).

## Autor
Pilar - Talento Tech 2026
