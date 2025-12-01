const params = new URLSearchParams(window.location.search);
let rawName = params.get("nombre");

if (!rawName) {
  document.getElementById("game-title").textContent = "Juego no especificado";
  const fallback = document.getElementById("list-categories");
  fallback.textContent = "No se seleccionó ningún juego. Vuelve al catálogo y elige uno.";
  throw new Error("Parámetro 'nombre' faltante en la URL");
}

const normalizeKey = name => name
  .toLowerCase()
  .replace(/%20/g, '-')             
  .replace(/\s+/g, '-')              
  .replace(/[^a-z0-9-:]/g, '')       
  .replace(/-+/g, '-')
  .replace(/^[-]+|[-]+$/g, '');      

const gameKey = normalizeKey(decodeURIComponent(rawName));

const prettyTitle = rawName
  .replace(/-/g, ' ')
  .replace(/\b\w/g, l => l.toUpperCase());

document.getElementById("game-title").textContent = prettyTitle;

const gameCategories = {
  "hollow-knight:-silksong": [
    { nombre: "Any%", portada: "/app/imgs/Cover-Silksong.jpg" },
    { nombre: "100%", portada: "/app/imgs/Cover-Silksong.jpg" },
    { nombre: "All Bosses", portada: "/app/imgs/Cover-Silksong.jpg" }
  ],
  "minecraft": [
    { nombre: "Any%", portada: "/app/imgs/Cover-Minecraft.jpeg" },
    { nombre: "Glitchless", portada: "/app/imgs/Cover-Minecraft.jpeg" },
    { nombre: "100%", portada: "/app/imgs/Cover-Minecraft.jpeg" }
  ],
};

const categories = gameCategories[gameKey] || [];

const container = document.getElementById("list-categories");
container.innerHTML = ""; 

if (categories.length === 0) {
  container.textContent = "No se han encontrado categorías para este juego.";
} else {
  categories.forEach(cat => {
    const div = document.createElement("div");
    div.className = "speedrun-card";
    div.innerHTML = `
      <div class="speedrun-cover" style="background-image: url('${cat.portada}');"></div>
      <div class="speedrun-info">
        <span class="speedrun-title">${cat.nombre}</span>
      </div>
    `;

    container.appendChild(div);
  });
}
