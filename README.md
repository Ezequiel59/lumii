# Lumi — Jabones, velas y exfoliantes

Sitio estático (HTML + Bootstrap 5 + JavaScript). No necesita servidor ni backend:
los botones redirigen a WhatsApp con el producto identificado (Instagram queda desactivado por ahora).

## Estructura

```
lumii/
├── index.html          Página principal (categorías)
├── catalogo.html       Catálogo con filtro por categoría
├── css/estilos.css     Estilos y paleta pastel (variables en :root)
├── js/
│   ├── config.js       Datos del negocio: teléfono, redes, mensaje
│   ├── productos.js    Categorías y productos  ← aquí agregas productos
│   ├── pedidos.js      Genera el mensaje y los enlaces de pedido
│   ├── componentes.js  Navbar, footer y tarjeta de producto
│   ├── inicio.js       Lógica de index.html
│   └── catalogo.js     Lógica de catalogo.html
└── img/                Fotos de productos (placeholder.svg si falta alguna)
```

## Cómo agregar un producto

1. Pon la foto en `img/` (ej. `jabon-lavanda.jpg`).
2. En `js/productos.js`, copia un bloque dentro de `PRODUCTOS` y cambia los datos:

```js
{
  id: "jabon-lavanda",          // único, sin espacios
  nombre: "Jabón de lavanda",
  categoria: "jabones",         // o "velas"
  descripcion: "Relajante.",
  precio: 3.5,                  // puedes omitirlo
  imagen: "img/jabon-lavanda.jpg",
}
```

## Cómo agregar una categoría nueva (ej. difusores) — se agrega sola al menú

Agrega una línea en `CATEGORIAS` de `js/productos.js` y usa su `id` en los productos.
El menú, los filtros y la página principal se actualizan solos.

## Cómo funciona el mensaje

`js/config.js` tiene `mensajeBase: "Hola, estoy interesado en comprar {producto}"`.
`{producto}` se reemplaza por el nombre de cada producto y viaja dentro del enlace
de WhatsApp (`wa.me/...?text=`), así que el mensaje llega prellenado.

Para activar Instagram más adelante: `botonesPedido: ["whatsapp", "instagram"]`.
(Instagram no permite prellenar mensajes: el botón copia el texto y abre el chat.)

## Cambios obligatorios antes de publicar

En `js/config.js`: tu número de WhatsApp (ahora es de ejemplo), Facebook y TikTok.

## Probarlo

Abre `index.html` con doble clic, o con la extensión Live Server de VS Code.
Para publicarlo gratis: GitHub Pages, Netlify o Vercel (sube la carpeta `lumii`).
