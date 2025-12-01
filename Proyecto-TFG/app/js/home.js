window.addEventListener("load", () => {
        const logo = document.querySelector(".home-logo");
        const buttons = document.querySelectorAll(".home-button");
        setTimeout(() => {logo.classList.add("show");
    }, 300);

    buttons.forEach((btn, index) => {setTimeout(() => {btn.classList.add("show")}, 1000 + index * 500); 
    });
}); 