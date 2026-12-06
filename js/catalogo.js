/* ==========================================================
   LÓGICA DEL CATÁLOGO: filtra por categoría (?categoria=velas)
   ========================================================== */

function categoriaActual() {
  return new URLSearchParams(window.location.search).get("categoria") || "todos";
}

function renderFiltros(activa) {
  const todas = [{ id: "todos", nombre: "Todos" }, ...CATEGORIAS];
  document.getElementById("filtros").innerHTML = todas.map(c => `
    <a class="filtro ${c.id === activa ? "activo" : ""}"
       href="catalogo.html${c.id === "todos" ? "" : "?categoria=" + c.id}">${c.nombre}</a>`).join("");
}

function renderProductos(activa) {
  const lista = activa === "todos" ? PRODUCTOS : PRODUCTOS.filter(p => p.categoria === activa);
  const cont = document.getElementById("productos");
  cont.innerHTML = lista.length
    ? lista.map(tarjetaProducto).join("")
    : `<p class="text-center text-muted">Pronto tendremos productos en esta categoría 🌸</p>`;

  // Botones de Instagram
  cont.querySelectorAll("[data-instagram]").forEach(btn => {
    btn.addEventListener("click", () => {
      const prod = PRODUCTOS.find(p => p.id === btn.dataset.instagram);
      pedirPorInstagram(prod);
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderNavbar();
  renderFooter();
  const activa = categoriaActual();
  renderFiltros(activa);
  renderProductos(activa);
});
