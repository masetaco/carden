// Shared Shopify setup for every page (index.html and product.html).
// Both values come from Shopify's Buy Button channel; products must be published to Buy Button to show.
// The token is meant to be public: it can only read products and make carts.
const SHOP_DOMAIN = "t0qbhh-0n.myshopify.com";
const STOREFRONT_TOKEN = "f8119398d112c7d30e5122280e4aed85";
// The collection promoted on the home page. To promote a different one, paste its ID here (the number at the end of its Shopify admin URL).
const COLLECTION_ID = "334088700041"; // "Starter Pack"

// Shopify draws products inside its own boxes, so their look is set here, not in style.css.
const font = { "font-family": "Helvetica, Arial, sans-serif" };
const pillButton = {
  ...font, "background-color": "#121212", "border-radius": "999px", "font-size": "12px",
  ":hover": { "background-color": "#555" }
};
// The cart drawer and its floating button look the same on every page.
const cartOptions = {
  cart: { popup: false, styles: { button: pillButton }, text: { title: "Cart", button: "Checkout" } },
  toggle: { styles: { toggle: pillButton } }
};

const shopClient = ShopifyBuy.buildClient({ domain: SHOP_DOMAIN, storefrontAccessToken: STOREFRONT_TOKEN });
const shopUI = ShopifyBuy.UI.onReady(shopClient);
