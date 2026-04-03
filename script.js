/**
 * TAYSHA Multi-Grid Logic
 */
function moveSlide(gridId, direction) {
    const grid = document.getElementById(gridId);
    if (!grid) return;
    
    const scrollAmount = grid.clientWidth / 2;
    grid.scrollBy({
        left: scrollAmount * direction,
        behavior: 'smooth'
    });
}

function openWhatsApp() {
    window.open('https://wa.me/923065185144', '_blank');
}