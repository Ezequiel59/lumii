/* ==========================================================
   PRODUCTOS DE LUMI
   Para agregar un producto: copia un bloque { ... } y cambia los datos.
   - categoria: debe existir en CATEGORIAS (abajo)
   - imagen: ruta dentro de la carpeta img/ (si no existe, se muestra un placeholder)
   ========================================================== */

// Para crear una categoría nueva, agrégala aquí (el orden es el del menú).
const CATEGORIAS = [
  { id: "jabones",     nombre: "Jabones",     imagen: "img/jabones.jpg",     descripcion: "Artesanales y suaves para tu piel" },
  { id: "velas",       nombre: "Velas",       imagen: "img/velas.jpg",       descripcion: "Aromas que transforman tu espacio" },
  { id: "exfoliantes", nombre: "Exfoliantes", imagen: "img/exfoliantes.jpg", descripcion: "Renueva y suaviza tu piel" },
];

const PRODUCTOS = [
  {
    id: "jabon-canela",
    nombre: "Jabón de canela",
    categoria: "jabones",
    descripcion: "Cálido y exfoliante suave.",
    precio: 3.5,
    imagen: "img/jabon-canela.jpg",
  },
  {
    id: "jabon-limon",
    nombre: "Jabón de limón",
    categoria: "jabones",
    descripcion: "Fresco y revitalizante.",
    precio: 3.5,
    imagen: "img/jabon-limon.jpg",
  },
  {
    id: "jabon-crema",
    nombre: "Jabón crema",
    categoria: "jabones",
    descripcion: "Hidratante para pieles sensibles.",
    precio: 4,
    imagen: "img/jabon-crema.jpg",
  },
  {
    id: "vela-canela-flor",
    nombre: "Vela de canela con flor de lilo",
    categoria: "velas",
    descripcion: "Aroma dulce y relajante.",
    precio: 6,
    imagen: "img/vela-canela.jpg",
  },
  {
    id: "exfoliante-cafe",
    nombre: "Exfoliante de café",
    categoria: "exfoliantes",
    descripcion: "Renueva y reafirma la piel.",
    precio: 5,
    imagen: "img/exfoliante-cafe.jpg",
  },
  {
    id: "exfoliante-azucar",
    nombre: "Exfoliante de azúcar",
    categoria: "exfoliantes",
    descripcion: "Suavidad profunda y aroma dulce.",
    precio: 5,
    imagen: "img/exfoliante-azucar.jpg",
  },
  // ➜ Copia el bloque de arriba para agregar más productos.
  //   (Los productos de arriba son de ejemplo: cámbialos por los reales.)
];
