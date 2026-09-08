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

function initRevealAnimations() {
    const revealItems = document.querySelectorAll('.category-block, .category-preview-grid, .luxury-sell-banner, .about-container');
    if (!revealItems.length || !('IntersectionObserver' in window)) {
        revealItems.forEach(item => item.classList.add('is-visible'));
        return;
    }

    const observer = new IntersectionObserver((entries, currentObserver) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-visible');
            currentObserver.unobserve(entry.target);
        });
    }, { threshold: 0.12 });

    revealItems.forEach(item => observer.observe(item));
}

function initLandingCartButtons() {
    document.querySelectorAll('.landing-add').forEach(button => {
        button.addEventListener('click', () => {
            const productCard = button.closest('.product-card');
            const productId = productCard && productCard.dataset.productId;
            if (!productId || typeof addToCart !== 'function') return;

            addToCart(productId, 1, button);
            button.textContent = 'Added';
            button.disabled = true;
            setTimeout(() => {
                button.textContent = 'Add to Cart';
                button.disabled = false;
            }, 1200);
        });
    });
}

function initBannerParallax() {
    const banners = document.querySelectorAll('.luxury-sell-banner');
    if (!banners.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let frameRequested = false;
    const updateBanners = () => {
        banners.forEach(banner => {
            const distanceFromCenter = banner.getBoundingClientRect().top - window.innerHeight / 2;
            const shift = Math.max(-28, Math.min(28, distanceFromCenter * -0.08));
            banner.style.setProperty('--banner-shift', `${shift}px`);
        });
        frameRequested = false;
    };

    window.addEventListener('scroll', () => {
        if (frameRequested) return;
        frameRequested = true;
        window.requestAnimationFrame(updateBanners);
    }, { passive: true });
    updateBanners();
}

function initActiveNavigation() {
    const currentPage = window.location.pathname.split('/').pop().toLowerCase() || 'index.html';
    document.querySelectorAll('.nav-links a').forEach(link => {
        const href = link.getAttribute('href') || '';
        const linkedPage = href.split('#')[0].split('/').pop().toLowerCase();
        if (linkedPage && linkedPage === currentPage) link.classList.add('active');
    });
}

function initLogoHoverAnimation() {
    document.querySelectorAll('.hero-section .full-width-logo').forEach(logo => {
        const updateHoverZone = event => {
            const bounds = logo.getBoundingClientRect();
            const centerX = bounds.left + bounds.width / 2;
            const centerY = bounds.top + bounds.height / 2;
            const horizontalDistance = (event.clientX - centerX) / (bounds.width * .34);
            const verticalDistance = (event.clientY - centerY) / (bounds.height * .38);
            const isOverLogo = horizontalDistance ** 2 + verticalDistance ** 2 <= 1;
            logo.classList.toggle('logo-hover', isOverLogo);
        };

        logo.addEventListener('pointermove', updateHoverZone);
        logo.addEventListener('pointerleave', () => logo.classList.remove('logo-hover'));
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initRevealAnimations();
    initLandingCartButtons();
    initBannerParallax();
    initActiveNavigation();
    initLogoHoverAnimation();
});