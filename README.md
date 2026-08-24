# TAYSHA Boutique

TAYSHA Boutique is a responsive, static fashion marketplace for curated new and pre-loved clothing, accessories, and luxury items. Customers can browse products, add items to a cart, and submit an order through WhatsApp.

## Features

- Curated product catalog grouped by category
- New and pre-loved apparel sections
- Luxury watches and accessories sections
- Responsive product carousels
- Add-to-cart functionality
- Cart quantity controls and item removal
- Cart persistence with browser `localStorage`
- Pakistani Rupee price formatting
- WhatsApp order handoff with shipping details
- Instagram and WhatsApp contact links

## Pages

- `index.html` - Main landing page
- `Home.html` - Store home page
- `Products.html` - Product catalog and add-to-cart controls
- `Cart.html` - Shopping cart
- `Checkout.html` - Shipping form and WhatsApp checkout

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript
- Browser `localStorage`

No build tools, backend, or package installation are required.

## Run Locally

1. Clone the repository:

   ```bash
   git clone https://github.com/Tayyabmirza1606/taysha-boutique.git
   cd taysha-boutique
   ```

2. Open `Home.html` or `index.html` in a browser.

For the most reliable local experience, serve the folder with a local web server. For example, with VS Code, install the Live Server extension, right-click `Home.html`, and select **Open with Live Server**.

## Managing Products

Product data is stored in `Products.js` in the `PRODUCTS` array. Each product includes:

- `id` - Unique product identifier
- `category` - Category section identifier
- `title` - Product name
- `price` - Price in Pakistani Rupees
- `image` - Local image path or image URL

Add product images to the `Images/` folder and reference them from the catalog.

## Order Flow

1. A customer adds products from the shop page.
2. Cart contents are saved in browser `localStorage`.
3. The customer enters shipping information on the checkout page.
4. The site creates a pre-filled WhatsApp message and opens WhatsApp for confirmation.

## Current Limitations

- There is no database or user account system.
- There is no online payment gateway yet.
- Inventory is not updated automatically after an order.
- Cart data is stored per browser and device.
- Some catalog images currently use placeholder URLs.

## Contact

- Instagram: [@taysha_pk](https://instagram.com/taysha_pk)
- WhatsApp: [+92 306 5185144](https://wa.me/923065185144)

## License

This project is for TAYSHA Boutique. All product, brand, and image assets are subject to their respective ownership rights.
