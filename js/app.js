// ===== Año actual en el pie de página =====
const anio = document.getElementById("anio");
if (anio) {
  anio.textContent = new Date().getFullYear();
}

// ===== Filtro de la carta =====
// Cada botón tiene un data-filtro (todo, cafe, cerveza, coctel, refresco)
// y cada producto un data-categoria. Ocultamos los que no coinciden.
const botones = document.querySelectorAll(".filtro");
const productos = document.querySelectorAll(".producto");

botones.forEach(function (boton) {
  boton.addEventListener("click", function () {
    const filtro = boton.dataset.filtro;

    botones.forEach(function (b) {
      b.classList.remove("activo");
    });
    boton.classList.add("activo");

    productos.forEach(function (producto) {
      const coincide = filtro === "todo" || producto.dataset.categoria === filtro;
      producto.classList.toggle("oculto", !coincide);
    });
  });
});

console.log("Néboa Chill Out cargado correctamente.");
