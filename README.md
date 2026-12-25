# ORDHANI

A browser-only storefront for the House of Indian Sarees. The six Stitch exports are preserved under design-reference. See [design and asset notes](DESIGN.md) and [screenshot evidence](qa/).

## Local development

Use Node 26 and npm as tested here. Install locked dependencies with `npm ci`, then run `npm run dev`. The default URL is http://127.0.0.1:5173. Run `npm run build` for type checking and production output in dist. Configure a static host to serve index.html for client routes. Serve only dist in production.

With the development server running, run `npx playwright install chromium --only-shell` once if required, then `npm test`. Set BASE_URL to exercise another running build. Test contexts use isolated storage and sample addresses. Screenshots are named by viewport width and route. Use `node scripts/assets.mjs` to regenerate local WebPs, reference sheets and inventory from the extracted originals.

## Implementation

1. Catalogue data and edit membership in src/catalog.ts feed product cards, search, details and related pieces.
2. src/store.tsx holds the local persistence service and shopping state. The ordhani.v1 key stores bag lines, wishlist, latest delivery profile, simulated order history and newsletter preference. Session storage limits the intro to one visit per tab.
3. src/Layout.tsx and src/dialog.tsx share navigation and native modal behavior. src/movement.ts manages route-scoped animation and scrolling. Design tokens live in src/style.css.
4. src/Orders.tsx handles delivery and payment options. Standard delivery is included. Express adds ₹750 and tailoring adds ₹1,500 per piece. Buy now includes the current bag. Stock caps apply per product across blouse options.
5. For production, replace local persistence and the catalogue with authenticated service calls and authoritative order pricing, inventory and fulfilment. Revalidate prices and availability server-side. Do not collect real customer details in this demo.

## Demo scope

The account is a local guest profile. No sign-in, payment, shipping, social feed or email service is connected. The delivery checker validates Indian PIN format and returns an illustrative window. Stock, pricing, editorial text and customer quotes are sample content. The gallery uses the supplied campaign images. Review rights and merchandising claims before publication. Use sample details only. Clear site storage to reset the demo.
# saree-shop-demo
