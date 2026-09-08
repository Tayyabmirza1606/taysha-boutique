/**
 * Renders the cart page from localStorage cart data + the shared PRODUCTS catalog.
 */

function renderCartPage() {
    const cart = getCart();
    const container = document.getElementById("cart-items");
    const emptyMsg = document.getElementById("cart-empty");
    const summary = document.getElementById("cart-summary");

    const entries = Object.entries(cart);

    if (entries.length === 0) {
        container.innerHTML = "";
        emptyMsg.style.display = "block";
        summary.style.display = "none";
        return;
    }

    emptyMsg.style.display = "none";
    summary.style.display = "block";

    container.innerHTML = entries.map(([id, qty]) => {
        const product = getProductById(id);
        if (!product) return "";
        const lineTotal = product.price * qty;
        return `
            <div class="cart-row" data-product-id="${id}">
                <img src="${product.image}" alt="${product.title}" class="cart-row-img">
                <div class="cart-row-details">
                    <p class="brand-title">${product.title}</p>
                    <span class="new-price">${formatPKR(product.price)}</span>
                </div>
                <div class="cart-row-qty">
                    <button class="qty-btn" data-action="decrease" aria-label="Decrease quantity">-</button>
                    <span class="qty-value">${qty}</span>
                    <button class="qty-btn" data-action="increase" aria-label="Increase quantity">+</button>
                </div>
                <div class="cart-row-total">${formatPKR(lineTotal)}</div>
                <button class="remove-btn" data-action="remove" aria-label="Remove item" title="Remove item">
                    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                        <path d="M5 7h14M10 4h4l1 3H9l1-3ZM8 7l.8 12h6.4L16 7M10 10v6M14 10v6" />
                    </svg>
                </button>
            </div>
        `;
    }).join("");

    document.getElementById("cart-total").textContent = formatPKR(getCartTotal());
}

let pendingRemovalId = null;

function openRemoveModal(productId) {
    const modal = document.getElementById("remove-modal");
    const message = document.getElementById("remove-modal-message");
    const product = getProductById(productId);
    if (!modal || !message) return;

    pendingRemovalId = productId;
    message.textContent = `${product ? product.title : "This item"} will be removed from your cart.`;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.getElementById("remove-modal-confirm")?.focus();
}

function closeRemoveModal() {
    const modal = document.getElementById("remove-modal");
    if (!modal) return;
    pendingRemovalId = null;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
}

function confirmItemRemoval() {
    if (!pendingRemovalId) return;
    removeFromCart(pendingRemovalId);
    closeRemoveModal();
    renderCartPage();
}

function handleCartRowClick(e) {
    const row = e.target.closest(".cart-row");
    if (!row) return;

    const productId = row.getAttribute("data-product-id");
    const actionButton = e.target.closest("[data-action]");
    const action = actionButton?.getAttribute("data-action");
    if (!action) return;

    const cart = getCart();
    const currentQty = cart[productId] || 0;

    if (action === "increase") {
        updateCartQuantity(productId, currentQty + 1);
    } else if (action === "decrease") {
        updateCartQuantity(productId, currentQty - 1);
    } else if (action === "remove") {
        openRemoveModal(productId);
        return;
    }

    renderCartPage();
}

document.addEventListener("DOMContentLoaded", () => {
    renderCartPage();
    const container = document.getElementById("cart-items");
    if (container) {
        container.addEventListener("click", handleCartRowClick);
    }

    document.querySelectorAll("[data-modal-close]").forEach(element => {
        element.addEventListener("click", closeRemoveModal);
    });
    document.getElementById("remove-modal-cancel")?.addEventListener("click", closeRemoveModal);
    document.getElementById("remove-modal-confirm")?.addEventListener("click", confirmItemRemoval);
    document.addEventListener("keydown", event => {
        if (event.key === "Escape") closeRemoveModal();
    });
});