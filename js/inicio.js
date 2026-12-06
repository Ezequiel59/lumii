/* ==========================================================
   PÁGINA PRINCIPAL: dibuja las tarjetas de categorías
   ========================================================== */
document.addEventListener("DOMContentLoaded", () => {
  renderNavbar();
  renderFooter();

  document.getElementById("categorias").innerHTML = CATEGORIAS.map(c => `
    <div class="col-12 col-sm-6 col-lg-4">
      <a class="categoria-card" href="catalogo.html?categoria=${c.id}">
        <div class="categoria-img">
          <img src="${c.imagen}" alt="${c.nombre}"
               onerror="this.onerror=null;this.src='img/placeholder.svg'">
        </div>
        <h2>${c.nombre}</h2>
        <p>${c.descripcion}</p>
      </a>
    </div>`).join("");
});
