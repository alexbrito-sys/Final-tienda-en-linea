// Efecto suave al pasar el mouse sobre las imágenes
const imagenes = document.querySelectorAll("article img");

imagenes.forEach(img => {
    img.addEventListener("mouseenter", () => {
        img.style.transform = "scale(1.05)";
        img.style.transition = "0.3s";
    });

    img.addEventListener("mouseleave", () => {
        img.style.transform = "scale(1)";
    });
});

// Efecto para botones: cambio de color y pequeño rebote
const botones = document.querySelectorAll("button");

botones.forEach(btn => {
    btn.addEventListener("mouseenter", () => {
        btn.style.transform = "scale(1.1)";
        btn.style.transition = "0.2s";
    });

    btn.addEventListener("mouseleave", () => {
        btn.style.transform = "scale(1)";
    });

    btn.addEventListener("click", () => {
        btn.style.transform = "scale(0.95)";
        setTimeout(() => {
            btn.style.transform = "scale(1)";
        }, 150);
    });
});

// Efecto suave en los artículos (tarjetas)
const tarjetas = document.querySelectorAll("article");

tarjetas.forEach(card => {
    card.addEventListener("mouseenter", () => {
        card.style.boxShadow = "0 4px 12px rgba(0,0,0,0.2)";
    });

    card.addEventListener("mouseleave", () => {
        card.style.boxShadow = "0 2px 5px rgba(0,0,0,0.1)";
    });
});
