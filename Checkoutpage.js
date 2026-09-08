/**
 * Checkout page: shows a read-only order summary pulled from the cart,
 * collects shipping details, then sends the order to the store's WhatsApp
 * as a pre-filled message (no payment gateway exists yet, so this is the
 * realistic order-placement flow for a small resale business).
 */

const STORE_WHATSAPP_NUMBER = "923065185144";

function renderOrderSummary() {
    const cart = getCart();
    const container = document.getElementById("order-summary-items");
    const entries = Object.entries(cart);

    if (entries.length === 0) {
        document.getElementById("checkout-page").innerHTML =
            '<p class="cart-empty-msg">Your cart is empty. <a href="Products.html">Continue shopping →</a></p>';
        return;
    }

    container.innerHTML = entries.map(([id, qty]) => {
        const product = getProductById(id);
        if (!product) return "";
        return `
            <div class="order-summary-row">
                <span>${product.title} &times; ${qty}</span>
                <span>${formatPKR(product.price * qty)}</span>
            </div>
        `;
    }).join("");

    document.getElementById("order-summary-total").textContent = formatPKR(getCartTotal());
}

function buildWhatsAppOrderMessage(formData) {
    const cart = getCart();
    const lines = Object.entries(cart).map(([id, qty]) => {
        const product = getProductById(id);
        return product ? `- ${product.title} x${qty} — ${formatPKR(product.price * qty)}` : "";
    }).filter(Boolean);

    const message = [
        "New Order — TAYSHA",
        "",
        "Items:",
        ...lines,
        "",
        `Subtotal: ${formatPKR(getCartTotal())}`,
        "",
        "Shipping Details:",
        `Name: ${formData.name}`,
        `Phone: ${formData.phone}`,
        `Address: ${formData.address}`,
        `City: ${formData.city}`,
    ].join("\n");

    return message;
}

function handleCheckoutSubmit(e) {
    e.preventDefault();

    const formData = {
        name: document.getElementById("checkout-name").value.trim(),
        phone: document.getElementById("checkout-phone").value.trim(),
        address: document.getElementById("checkout-address").value.trim(),
        city: document.getElementById("checkout-city").value.trim(),
    };

    if (!formData.name || !formData.phone || !formData.address || !formData.city) {
        alert("Please fill in all shipping details before placing your order.");
        return;
    }

    const message = buildWhatsAppOrderMessage(formData);
    const encodedMessage = encodeURIComponent(message);

    // Clear the cart now that the order has been handed off
    saveCart({});
    updateCartBadge();

    window.open(`https://wa.me/${STORE_WHATSAPP_NUMBER}?text=${encodedMessage}`, "_blank");

    document.getElementById("checkout-form-section").style.display = "none";
    document.getElementById("checkout-confirmation").style.display = "block";
}

document.addEventListener("DOMContentLoaded", () => {
    renderOrderSummary();
    const form = document.getElementById("checkout-form");
    if (form) {
        form.addEventListener("submit", handleCheckoutSubmit);
    }
});