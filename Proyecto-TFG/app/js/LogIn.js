const form = document.querySelector("#clientForm form");

form.addEventListener("submit", function(e) {
    e.preventDefault(); 

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("clientPassword").value.trim();

    if (!email || !password) {
        alert("Por favor, completa todos los campos.");
        return;
    }

    if (!email.includes("@") || password.length < 4) {
        alert("Email o contraseña incorrectos.");
        return;
    }

    alert(`Bienvenido ${email}! Redirigiendo al catálogo...`);

    window.location.href = "catalogo.html";
});
