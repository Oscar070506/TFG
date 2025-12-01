const params = new URLSearchParams(window.location.search);
const nombre = params.get("nombre");

const categoriasPorJuego = {
  "super-mario-64": [
    "Any%", "120 Stars", "0 Star", "BLJ-less"
  ],
  "celeste": [
    "Any%", "All Chapters", "Farewell", "No Dash"
  ],
  "minecraft": [
    "Set Seed", "Random Seed", "Glitchless", "All Achievements"
  ],
};

const categorias = categoriasPorJuego[nombre];

if (categorias) {
  const contenedor = document.getElementById("categorias");
  categorias.forEach(cat => {
    const div = document.createElement("div");
    div.className = "categoria-card";
    div.textContent = cat;
    contenedor.appendChild(div);
  });
} else {
  document.getElementById("categorias").textContent = "No hay categorías disponibles para este juego.";
}