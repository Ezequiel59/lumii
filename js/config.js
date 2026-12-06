/* ==========================================================
   CONFIGURACIÓN GENERAL DE LUMI
   Aquí cambias datos del negocio sin tocar el resto del código.
   ========================================================== */
const CONFIG = {
  nombre: "Lumi",
  eslogan: "Brilla naturalmente",

  // Número en formato internacional, SIN "+" ni espacios (503 = El Salvador)
  whatsapp: "50366667777",
  telefonoVisible: "+503 6666 7777",

  // Redes (solo para mostrar en el pie de página)
  instagramUsuario: "lumi_7496",
  facebookUrl: "https://facebook.com/lumi",
  tiktokUrl: "https://tiktok.com/@lumi",

  // Mensaje automático. {producto} se reemplaza por el nombre del producto.
  mensajeBase: "Hola, estoy interesado en comprar {producto}",

  // Botones de pedido en cada producto. Por ahora solo WhatsApp.
  // Opciones: "whatsapp", "instagram" (ej. ["whatsapp", "instagram"])
  botonesPedido: ["whatsapp"],
};
