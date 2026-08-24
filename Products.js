/**
 * TAYSHA Product Catalog
 * Single source of truth for all product data — referenced by id from
 * products.html (display + add to cart) and cart.js (rendering cart lines).
 */
const PRODUCTS = [
    // --- Men: New Apparel ---
    { id: "p1", category: "men-new", title: "American Eagle Polo | New", price: 1300, image: "Images/blue shirt.jpg" },
    { id: "p2", category: "men-new", title: "Nike Hoodie | New", price: 4500, image: "https://via.placeholder.com/400x500?text=Nike+Hoodie" },
    { id: "p3", category: "men-new", title: "Levi's Jeans | New", price: 3200, image: "https://via.placeholder.com/400x500?text=Levi%27s+Jeans" },
    { id: "p4", category: "men-new", title: "Oxford Shirt | New", price: 2100, image: "https://via.placeholder.com/400x500?text=Oxford+Shirt" },

    // --- Men: Pre-Loved Apparel ---
    { id: "p5", category: "men-used", title: "Polo Ralph Lauren | Used", price: 1200, image: "Images/pink shirt.jpg" },
    { id: "p6", category: "men-used", title: "Tommy Hilfiger Jacket | Used", price: 2800, image: "https://via.placeholder.com/400x500?text=Tommy+Jacket" },
    { id: "p7", category: "men-used", title: "Zara Chinos | Used", price: 1500, image: "https://via.placeholder.com/400x500?text=Zara+Chinos" },
    { id: "p8", category: "men-used", title: "Uniqlo Sweater | Used", price: 1000, image: "https://via.placeholder.com/400x500?text=Uniqlo+Sweater" },

    // --- Men: Luxury Watches ---
    { id: "p9", category: "men-watches", title: "Seiko 5 Automatic", price: 22000, image: "https://via.placeholder.com/400x500?text=Seiko+5" },
    { id: "p10", category: "men-watches", title: "Casio Edifice", price: 9500, image: "https://via.placeholder.com/400x500?text=Casio+Edifice" },
    { id: "p11", category: "men-watches", title: "Fossil Chronograph", price: 15000, image: "https://via.placeholder.com/400x500?text=Fossil+Chronograph" },
    { id: "p12", category: "men-watches", title: "Citizen Eco-Drive", price: 18000, image: "https://via.placeholder.com/400x500?text=Citizen+Eco-Drive" },

    // --- Women: New Apparel ---
    { id: "p13", category: "women-new", title: "ZARA Evening Dress | New", price: 8500, image: "https://via.placeholder.com/400x500?text=ZARA+Dress" },
    { id: "p14", category: "women-new", title: "H&M Blouse | New", price: 2400, image: "https://via.placeholder.com/400x500?text=H%26M+Blouse" },
    { id: "p15", category: "women-new", title: "Mango Skirt | New", price: 3100, image: "https://via.placeholder.com/400x500?text=Mango+Skirt" },
    { id: "p16", category: "women-new", title: "Massimo Dutti Coat | New", price: 9900, image: "https://via.placeholder.com/400x500?text=Massimo+Dutti+Coat" },
];

/** Look up a single product by id — used when rendering cart lines */
function getProductById(id) {
    return PRODUCTS.find(p => p.id === id) || null;
}