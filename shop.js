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
// The header cart icon: open Shopify's cart drawer, and show how many items are in it.
function openCart() {
  // Open a moment later: the same click would otherwise reach Shopify's "clicked outside the cart" check and close it at once.
  // ui.openCart() also creates the cart if the page hasn't made one yet.
  shopUI.then(ui => setTimeout(() => ui.openCart()));
}
function showCartCount(cart) {
  const n = cart.model ? cart.model.lineItems.reduce((sum, item) => sum + item.quantity, 0) : 0;
  for (const el of document.querySelectorAll(".cart-count")) { el.textContent = n; el.hidden = n === 0; }
}

// The cart drawer looks the same on every page. (Its floating button is hidden in style.css; the header icon replaces it.)
const cartOptions = {
  cart: {
    popup: false, styles: { button: pillButton }, text: { title: "Cart", button: "Checkout" },
    // Every time the cart redraws (item added, removed, quantity changed), update the number on the header icon.
    events: { afterRender: showCartCount }
  },
  toggle: { styles: { toggle: pillButton } }
};

const shopClient = ShopifyBuy.buildClient({ domain: SHOP_DOMAIN, storefrontAccessToken: STOREFRONT_TOKEN });
const shopUI = ShopifyBuy.UI.onReady(shopClient);
