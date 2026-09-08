/**
 * Renders each category's product grid on products.html from the shared
 * PRODUCTS catalog (products.js), so product data only has to live in one place.
 */

function renderProductCard(product) {
    return `
        <div class="product-card">
            <div class="image-box"><img src="${product.image}" alt="${product.title}" loading="lazy"></div>
            <div class="product-details">
                <p class="brand-title">${product.title}</p>
                <span class="new-price">${formatPKR(product.price)}</span>
                <button class="add-to-cart-btn" data-product-id="${product.id}">Add to Cart</button>
            </div>
        </div>
    `;
}

function renderCategoryGrid(gridId, category) {
    const grid = document.getElementById(gridId);
    if (!grid) return;

    const items = PRODUCTS.filter(p => p.category === category);
    grid.innerHTML = items.map(renderProductCard).join("");
}

function initAddToCartButtons() {
    document.querySelectorAll(".add-to-cart-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const productId = btn.getAttribute("data-product-id");
            addToCart(productId, 1, btn);

            const originalText = btn.textContent;
            btn.textContent = "Added ✓";
            btn.disabled = true;
            setTimeout(() => {
                btn.textContent = originalText;
                btn.disabled = false;
            }, 1200);
        });
    });
}

document.addEventListener("DOMContentLoaded", () => {
    renderCategoryGrid("menNewGrid", "men-new");
    renderCategoryGrid("menUsedGrid", "men-used");
    renderCategoryGrid("menWatchGrid", "men-watches");
    renderCategoryGrid("womenNewGrid", "women-new");

    initAddToCartButtons();
});