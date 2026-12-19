# Clothing brand site

How it works: **GitHub Pages** hosts these files for free. **Shopify** stores your products,
runs the cart and handles checkout and payments. The page asks Shopify for the products
when someone opens it, so you add/edit clothes in Shopify and never touch code.

Files:
- `index.html` — the home page (text, sections, and the shop grid)
- `product.html` — one page for every product: `product.html?p=<handle>` loads that product from Shopify
- `shop.js` — the Shopify connection (store domain, token, collection ID), shared by both pages
- `style.css` — colours, fonts, spacing

## 1. Shopify side
1. Create a store at shopify.com (any paid plan, including Starter, can do this).
2. Add your products, then put them in a collection: **Products → Collections → Create**.
   Open the collection; the number at the end of the page URL is your **COLLECTION_ID**.
3. **Sales channels → Buy Button** (add it from the Shopify App Store if missing). Create a
   collection button once. In the code it gives you, copy `domain` (**SHOP_DOMAIN**) and
   `storefrontAccessToken` (**STOREFRONT_TOKEN**).
4. Paste all three into the top of `shop.js`.

## 2. GitHub side
1. Create a new public repo on github.com (e.g. `brand-site`) and upload these files
   (**Add file → Upload files**), or from this folder run:
   ```
   git init
   git add .
   git commit -m "First version"
   gh repo create brand-site --public --source . --push
   ```
2. In the repo: **Settings → Pages → Source: Deploy from a branch → main / (root) → Save**.
3. After a minute your site is live at `https://YOUR-USERNAME.github.io/brand-site/`.
   Every time you push a change, it updates.

## 3. Optional: your own domain
Buy a domain, then in **Settings → Pages → Custom domain** enter it and follow GitHub's DNS steps.
