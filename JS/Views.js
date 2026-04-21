// Lógica simple de contador por sesión/navegador
document.addEventListener("DOMContentLoaded", () => {
    let views = localStorage.getItem("page_views");

    if (views) {
        views = parseInt(views) + 1;
    } else {
        views = 1;
    }

    localStorage.setItem("page_views", views);
    
    // Rellenar con ceros
    document.getElementById("view-counter").innerHTML = views.toString().padStart(5, '0');
});