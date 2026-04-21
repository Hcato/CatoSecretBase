export const renderGallery = (images) => {
    const grid = document.querySelector('.grid-imagenes');
    const modal = document.getElementById("imageModal");
    const modalImg = document.getElementById("img01");
    const captionText = document.getElementById("caption");

    images.forEach(data => {
        // Crear el elemento de la galería
        const item = document.createElement('div');
        item.className = 'gallery-item';
        item.innerHTML = `
            <img src="${data.src}" alt="${data.title}" class="gallery-img">
            <p class="gallery-title">${data.title}</p>
        `;

        // Lógica del clic para abrir modal
        item.onclick = () => {
            modal.style.display = "block";
            modalImg.src = data.src;
            captionText.innerText = data.title;
        };

        grid.appendChild(item);
    });

    // Cerrar modal
    document.querySelector(".close-modal").onclick = () => modal.style.display = "none";
    modal.onclick = (e) => { if (e.target === modal) modal.style.display = "none"; };
};