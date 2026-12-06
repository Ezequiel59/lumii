/* ==========================================================
   PEDIDOS: genera el mensaje y el enlace de cada producto.
   ========================================================== */

function construirMensaje(producto) {
  return CONFIG.mensajeBase.replace("{producto}", producto.nombre);
}

// WhatsApp SÍ permite mensaje prellenado mediante enlace.
function enlaceWhatsApp(producto) {
  const texto = encodeURIComponent(construirMensaje(producto));
  return `https://wa.me/${CONFIG.whatsapp}?text=${texto}`;
}

// Instagram NO permite prellenar el mensaje por enlace.
// Solución: copiamos el mensaje al portapapeles y abrimos el chat;
// el cliente solo debe pegarlo (mantener presionado > Pegar).
function enlaceInstagram() {
  return `https://ig.me/m/${CONFIG.instagramUsuario}`;
}

async function pedirPorInstagram(producto) {
  const mensaje = construirMensaje(producto);
  try {
    await navigator.clipboard.writeText(mensaje);
    mostrarAviso("Mensaje copiado ✨ Pégalo en el chat de Instagram");
  } catch (e) {
    mostrarAviso("Escríbenos: " + mensaje);
  }
  // Pequeña pausa para que el cliente vea el aviso antes de salir
  setTimeout(() => window.open(enlaceInstagram(), "_blank", "noopener"), 900);
}

// Aviso flotante (toast de Bootstrap)
function mostrarAviso(texto) {
  const contenedor = document.getElementById("avisos");
  if (!contenedor) return;
  const el = document.createElement("div");
  el.className = "toast align-items-center text-bg-light border-0 shadow";
  el.setAttribute("role", "status");
  el.innerHTML = `<div class="d-flex"><div class="toast-body">${texto}</div>
    <button type="button" class="btn-close me-2 m-auto" data-bs-dismiss="toast" aria-label="Cerrar"></button></div>`;
  contenedor.appendChild(el);
  const toast = new bootstrap.Toast(el, { delay: 3500 });
  toast.show();
  el.addEventListener("hidden.bs.toast", () => el.remove());
}
