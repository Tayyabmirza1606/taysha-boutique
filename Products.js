/**
 * TAYSHA Product Catalog
 * Single source of truth for all product data — referenced by id from
 * products.html (display + add to cart) and cart.js (rendering cart lines).
 */
const PRODUCTS = [
    // --- Men: New Apparel ---
    { id: "p1", category: "men-new", title: "American Eagle Polo | New", price: 1300, image: "Images/blue shirt.jpg" },
    { id: "p2", category: "men-new", title: "Nike Hoodie | New", price: 4500, image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=700&q=85" },
    { id: "p3", category: "men-new", title: "Levi's Jeans | New", price: 3200, image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=700&q=85" },
    { id: "p4", category: "men-new", title: "Oxford Shirt | New", price: 2100, image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=700&q=85" },

    // --- Men: Pre-Loved Apparel ---
    { id: "p5", category: "men-used", title: "Polo Ralph Lauren | Used", price: 1200, image: "Images/pink shirt.jpg" },
    { id: "p6", category: "men-used", title: "Tommy Hilfiger Jacket | Used", price: 2800, image: "Images/brown jacket.jpg" },
    { id: "p7", category: "men-used", title: "Zara Chinos | Used", price: 1500, image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=700&q=85" },
    { id: "p8", category: "men-used", title: "Uniqlo Sweater | Used", price: 1000, image: "https://images.unsplash.com/photo-1611312449412-6cefac5dc3e4?auto=format&fit=crop&w=700&q=85" },

    // --- Men: Luxury Watches ---
    { id: "p9", category: "men-watches", title: "Seiko 5 Automatic", price: 22000, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=85" },
    { id: "p10", category: "men-watches", title: "Casio Edifice", price: 9500, image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=700&q=85" },
    { id: "p11", category: "men-watches", title: "Fossil Chronograph", price: 15000, image: "https://images.unsplash.com/photo-1533139502658-0198f920d8e8?auto=format&fit=crop&w=700&q=85" },
    { id: "p12", category: "men-watches", title: "Citizen Eco-Drive", price: 18000, image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=700&q=85" },

    // --- Women: New Apparel ---
    { id: "p13", category: "women-new", title: "ZARA Evening Dress | New", price: 8500, image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=700&q=85" },
    { id: "p14", category: "women-new", title: "H&M Blouse | New", price: 2400, image: "https://images.unsplash.com/photo-1564257577054-9e7f8d2f3f5f?auto=format&fit=crop&w=700&q=85" },
    { id: "p15", category: "women-new", title: "Mango Skirt | New", price: 3100, image: "https://images.unsplash.com/photo-1583496661160-fb5886a13d27?auto=format&fit=crop&w=700&q=85" },
    { id: "p16", category: "women-new", title: "Massimo Dutti Coat | New", price: 9900, image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=700&q=85" },
];

/** Look up a single product by id — used when rendering cart lines */
function getProductById(id) {
    return PRODUCTS.find(p => p.id === id) || null;
}