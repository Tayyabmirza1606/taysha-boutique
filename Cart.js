/**
 * TAYSHA Cart Logic
 * Cart is persisted in localStorage as { [productId]: quantity }
 * so it survives navigation between home/products/cart/checkout pages.
 */

const CART_STORAGE_KEY = "taysha_cart";

function getCart() {
    try {
        const raw = localStorage.getItem(CART_STORAGE_KEY);
        return raw ? JSON.parse(raw) : {};
    } catch (e) {
        console.error("Failed to read cart from storage:", e);
        return {};
    }
}

function saveCart(cart) {
    try {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (e) {
        console.error("Failed to save cart to storage:", e);
    }
}

function addToCart(productId, qty = 1, sourceElement = null) {
    const cart = getCart();
    cart[productId] = (cart[productId] || 0) + qty;
    saveCart(cart);
    updateCartBadge();
    animateCartAddition(productId, sourceElement);
}

function animateCartAddition(productId, sourceElement) {
    const badge = document.getElementById("cart-badge");
    const card = sourceElement?.closest(".product-card") || document.querySelector(`.product-card[data-product-id="${productId}"]`);
    const image = card?.querySelector(".image-box img");
    if (!badge || !image || !document.body.animate) return;

    const start = image.getBoundingClientRect();
    const end = badge.getBoundingClientRect();
    const flyer = image.cloneNode();
    flyer.className = "cart-flyer";
    flyer.style.left = `${start.left + start.width / 2 - 32}px`;
    flyer.style.top = `${start.top + start.height / 2 - 32}px`;
    document.body.appendChild(flyer);

    const animation = flyer.animate([
        { transform: "translate(0, 0) scale(1)", opacity: 1 },
        { transform: `translate(${end.left + end.width / 2 - start.left - start.width / 2}px, ${end.top + end.height / 2 - start.top - start.height / 2}px) scale(.18)`, opacity: .35 }
    ], { duration: 750, easing: "cubic-bezier(.2,.8,.3,1)" });

    animation.onfinish = () => {
        flyer.remove();
        badge.classList.remove("cart-bump");
        void badge.offsetWidth;
        badge.classList.add("cart-bump");
    };
}

function updateCartQuantity(productId, qty) {
    const cart = getCart();
    if (qty <= 0) {
        delete cart[productId];
    } else {
        cart[productId] = qty;
    }
    saveCart(cart);
    updateCartBadge();
}

function removeFromCart(productId) {
    const cart = getCart();
    delete cart[productId];
    saveCart(cart);
    updateCartBadge();
}

function getCartItemCount() {
    const cart = getCart();
    return Object.values(cart).reduce((sum, qty) => sum + qty, 0);
}

function getCartTotal() {
    const cart = getCart();
    let total = 0;
    for (const [id, qty] of Object.entries(cart)) {
        const product = getProductById(id);
        if (product) total += product.price * qty;
    }
    return total;
}

/** Updates the little cart count bubble in the nav, on every page */
function updateCartBadge() {
    const badge = document.getElementById("cart-badge");
    if (!badge) return;
    const count = getCartItemCount();
    badge.textContent = count;
    badge.style.display = count > 0 ? "inline-flex" : "none";
}

/** Formats a number as Pakistani Rupees, e.g. 1300 -> "Rs.1,300" */
function formatPKR(amount) {
    return "Rs." + amount.toLocaleString("en-PK");
}

// Run on every page load
document.addEventListener("DOMContentLoaded", updateCartBadge);