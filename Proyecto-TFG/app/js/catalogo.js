const catalogo = document.getElementById("catalogo");

const items = [
    { titulo: "Hollow Knight: SilkSong", portada: "/app/imgs/Cover-SilkSong.jpg" },
    { titulo: "UltraKill", portada: "/app/imgs/Cover-UltraKill.webp" },
    { titulo: "Grannys: Legacy", portada: "/app/imgs/Cover-GrannyLegacy.jpg" },
    { titulo: "Super Mario 64", portada: "/app/imgs/Cover-Mario64.webp" },
    { titulo: "Celeste", portada: "/app/imgs/Cover-Celeste.png" },
    { titulo: "Subway Surfers", portada: "/app/imgs/Cover-SubwaySurfers.avif" },
    { titulo: "Roblox: Grace", portada: "/app/imgs/Cover-RobloxGrace.webp" },
    { titulo: "Minecraft", portada: "/app/imgs/Cover-Minecraft.jpeg" },
    { titulo: "Speedrun J", portada: "" },
    { titulo: "Speedrun K", portada: "" },
    { titulo: "Speedrun L", portada: "" },
    { titulo: "Speedrun M", portada: "" },
    { titulo: "Speedrun N", portada: "" },
    { titulo: "Speedrun O", portada: "" },
];

items.forEach(item => {
    const card = document.createElement("div");
    card.className = "speedrun-card";

    card.innerHTML = `
        <img src='${item.portada}' class="speedrun-cover"></img>
        <div class="speedrun-title">
            ${item.titulo}
            <p class="speedrun-active-players">Jugadores Activos:</p>
        </div>
    `;

    card.addEventListener("click", () => {
        const nombreJuego = item.titulo.replace(/\s+/g, '-').toLowerCase();
        window.location.href = `juego.html?nombre=${nombreJuego}`;
    });

    catalogo.appendChild(card);
});