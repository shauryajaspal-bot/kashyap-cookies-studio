# Kashyap Cookies Studio

A responsive cookie storefront with a filterable menu, persistent shopping bag and WhatsApp order enquiries.

## Run locally
Open index.html or serve this folder using `python3 -m http.server 8000`.

## Configure
- Edit the products and WHATSAPP constant in app.js. By default, WhatsApp opens its recipient picker. Set an approved public business number to route enquiries directly to the bakery.
- Prices, menu names, 3–5 day availability and the 10% eligible pre-order offer are inherited starter values. Confirm these before accepting orders.
- Replace remote Unsplash photos in app.js and style.css with actual product photos as available.
- Orders open WhatsApp for manual confirmation. No payment processing, inventory management or server-side order storage is included.

## Hosting
Publish the repository root using GitHub Pages (Settings → Pages → Deploy from a branch → main / root). All paths are relative for project-site hosting.
