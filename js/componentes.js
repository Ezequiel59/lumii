/* ==========================================================
   COMPONENTES COMPARTIDOS: barra de navegación y pie de página.
   El menú se genera solo desde CATEGORIAS (productos.js).
   ========================================================== */

function renderNavbar() {
  const el = document.getElementById("navbar");
  if (!el) return;
  const enlaces = [
    `<li class="nav-item"><a class="nav-link" href="catalogo.html">Catálogo</a></li>`,
    ...CATEGORIAS.map(c =>
      `<li class="nav-item"><a class="nav-link" href="catalogo.html?categoria=${c.id}">${c.nombre}</a></li>`)
  ].join("");

  el.innerHTML = `
  <nav class="navbar navbar-expand-md lumii-nav">
    <div class="container">
      <a class="navbar-brand d-flex align-items-center gap-2" href="index.html">
        <img src="img/logo.png" alt="Logo ${CONFIG.nombre}" class="nav-logo" width="44" height="44">
        <span class="logo">${CONFIG.nombre}</span>
      </a>
      <button class="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#menu" aria-label="Menú">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse justify-content-end" id="menu">
        <ul class="navbar-nav gap-md-3">${enlaces}</ul>
      </div>
    </div>
  </nav>`;
}

function renderFooter() {
  const el = document.getElementById("footer");
  if (!el) return;
  el.innerHTML = `
  <footer class="lumii-footer">
    <div class="container">
      <div class="row gy-3 align-items-center text-center text-md-start">
        <div class="col-md-4">
          <h5 class="logo mb-1">${CONFIG.nombre}</h5>
          <small>${CONFIG.eslogan}</small>
        </div>
        <div class="col-md-4 text-md-center">
          <h6 class="mb-2">Contáctanos</h6>
          <a href="https://instagram.com/${CONFIG.instagramUsuario}" target="_blank" rel="noopener">Instagram</a> ·
          <a href="${CONFIG.facebookUrl}" target="_blank" rel="noopener">Facebook</a> ·
          <a href="${CONFIG.tiktokUrl}" target="_blank" rel="noopener">TikTok</a>
        </div>
        <div class="col-md-4 text-md-end">
          <a href="https://wa.me/${CONFIG.whatsapp}" target="_blank" rel="noopener">${CONFIG.telefonoVisible}</a>
        </div>
      </div>
      <p class="text-center small mt-4 mb-0">© ${new Date().getFullYear()} ${CONFIG.nombre}</p>
    </div>
  </footer>
  <div id="avisos" class="toast-container position-fixed bottom-0 end-0 p-3"></div>`;
}

// Tarjeta de producto (se usa en el catálogo)
function tarjetaProducto(p) {
  const botones = CONFIG.botonesPedido.map(tipo => {
    if (tipo === "whatsapp")
      return `<a class="btn btn-lumii" href="${enlaceWhatsApp(p)}" target="_blank" rel="noopener">Pedir por WhatsApp</a>`;
    if (tipo === "instagram")
      return `<button class="btn btn-lumii-outline" data-instagram="${p.id}">Pedir por Instagram</button>`;
    return "";
  }).join("");

  return `
  <div class="col-6 col-lg-4">
    <article class="card producto h-100">
      <div class="producto-img">
        <img src="${p.imagen}" alt="${p.nombre}" loading="lazy"
             onerror="this.onerror=null;this.src='img/placeholder.svg'">
      </div>
      <div class="card-body text-center d-flex flex-column">
        <h3 class="producto-nombre">${p.nombre}</h3>
        <p class="producto-desc">${p.descripcion || ""}</p>
        ${p.precio != null ? `<p class="producto-precio">$${p.precio.toFixed(2)}</p>` : ""}
        <div class="d-grid gap-2 mt-auto">${botones}</div>
      </div>
    </article>
  </div>`;
}
